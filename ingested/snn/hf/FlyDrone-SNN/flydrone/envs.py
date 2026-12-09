"""Batched gym-pybullet-drones environment with a PID teacher.

Uses HoverAviary (single Crazyflie CF2X, target hover position) and the
DSLPIDControl controller from gym-pybullet-drones as a teacher for
supervised (imitation) e-prop, plus a 3D city obstacle-avoidance task with
a forward-facing depth / event camera.

Observations:
    hover (city=False, 12 dims):
        pos_err (3), rpy (3), vel (3), angv (3) -> encoded to 25 channels
    city depth / event (city=True, sensor='depth'|'event'|'depth_event'):
        rpy (3), vel (3), angv (3), raw agl (1), depth/event pixels ->
        encoded to 20 + C_vis * (depth_res ** 2) channels (276 for 16x16 depth)

Actions (normalised in [-1, 1]):
    'rpm'       : 4 motor commands, rpm = HOVER_RPM * (1 + rpm_scale * a)
    'one_d_rpm' : 1 collective command applied to all motors
"""
from __future__ import annotations

import pkgutil
import sys

import numpy as np

OBS_SCALE = np.array([1, 1, 1, np.pi / 4, np.pi / 4, np.pi, 2, 2, 2, 2 * np.pi, 2 * np.pi, 2 * np.pi],
                     dtype=np.float32)
OBS_SCALE_IMU = OBS_SCALE[3:12]

N_RAYS = 16
RAY_MAX = 25.0
N_INPUTS = 25
DEPTH_RES = 16
DEPTH_RENDER_RES = 64
N_IMU_DEPTH = 20  # 1 bias + 9 pos IMU + 9 neg IMU + 1 scaled raw AGL
N_INPUTS_DEPTH = N_IMU_DEPTH + DEPTH_RES * DEPTH_RES
N_INPUTS_CITY = N_INPUTS_DEPTH

VALID_SENSORS = ('depth', 'event', 'depth_event')

STREET_SPAWNS = [
    (0.0, -45.0, 0.33),
    (-10.0, -40.0, 0.49),
    (-15.0, -35.0, 0.61),
    (-25.0, -30.0, 0.76),
    (10.0, -50.0, 0.20),
    (-30.0, -20.0, 1.09),
    (-40.0, -30.0, 0.67),
    (-35.0, -25.0, 0.89),
]

# Empirically validated unseen street coordinates (>= 20 m from STREET_SPAWNS,
# >= 4 m clearance, 0 teacher crashes across 15 s).
HELD_OUT_SPAWNS = [
    (-70.0, -60.0, 0.13),
    (-70.0, -50.0, 0.46),
    (-70.0, 60.0, 0.46),
    (-60.0, -50.0, 0.29),
    (-60.0, -40.0, 0.64),
    (-50.0, 40.0, 0.41),
    (-40.0, 50.0, 0.24),
    (-30.0, 0.0, 1.52),
    (-30.0, 50.0, 0.23),
    (-20.0, 0.0, 1.65),
    (-10.0, 60.0, 1.20),
]


def num_inputs(city: bool = False, sensor: str = 'depth', depth_res: int = DEPTH_RES) -> int:
    """Return encoded SNN input channel count C for the given task & sensor."""
    if not city:
        return N_INPUTS
    n_pix = int(depth_res) * int(depth_res)
    if sensor == 'depth':
        return N_IMU_DEPTH + n_pix
    if sensor == 'event':
        return N_IMU_DEPTH + 2 * n_pix
    if sensor == 'depth_event':
        return N_IMU_DEPTH + 3 * n_pix
    raise ValueError(f'Unknown sensor {sensor!r}; expected one of {VALID_SENSORS}')


def encode_obs(obs: np.ndarray, sensor: str = 'depth') -> np.ndarray:
    """Encode raw batch observations (B, D) -> non-negative SNN input (C, B)."""
    if sensor == 'hover':
        o = np.clip(obs[:, :12] / OBS_SCALE, -3, 3)
        parts = [np.ones((o.shape[0], 1), dtype=np.float32), np.maximum(o, 0.0), np.maximum(-o, 0.0)]
        return np.concatenate(parts, axis=1).T.astype(np.float32)
    if sensor in VALID_SENSORS:
        imu = np.clip(obs[:, :9] / OBS_SCALE_IMU, -3.0, 3.0)
        agl = np.clip(obs[:, 9:10] / 2.0, 0.0, 3.0)
        vis = np.clip(obs[:, 10:], 0.0, 3.0)
        parts = [
            np.ones((imu.shape[0], 1), dtype=np.float32),
            np.maximum(imu, 0.0),
            np.maximum(-imu, 0.0),
            agl,
            vis,
        ]
        return np.concatenate(parts, axis=1).T.astype(np.float32)
    raise ValueError(f'Unknown sensor {sensor!r}; expected one of {VALID_SENSORS} or "hover"')


def _depth_ray_dirs_local(res: int, fov_deg: float) -> np.ndarray:
    """Precompute local pinhole pixel rays in drone frame (+x forward, +y left, +z up)."""
    half_tan = float(np.tan(np.deg2rad(fov_deg) * 0.5))
    u = (((np.arange(res, dtype=np.float32) + 0.5) / res) * 2.0 - 1.0) * half_tan
    v = (1.0 - ((np.arange(res, dtype=np.float32) + 0.5) / res) * 2.0) * half_tan
    uu, vv = np.meshgrid(u, v)
    return np.stack([np.ones_like(uu), -uu, vv], axis=-1).reshape(-1, 3).astype(np.float32)


def _check_city_done(t_step: int, max_steps: int, rpy: np.ndarray, agl: float, min_ray: float):
    """Unified city termination & crash reason (identical in headless and GUI modes)."""
    wall_hit = t_step > 25 and min_ray < 0.25
    ground = agl < 0.02
    too_high = agl > 6.0
    tilt = abs(float(rpy[0])) > 0.65 or abs(float(rpy[1])) > 0.65
    timeout = t_step >= max_steps
    if wall_hit:
        return True, True, 'wall_hit'
    if ground:
        return True, True, 'ground'
    if too_high:
        return True, True, 'too_high'
    if tilt:
        return True, True, 'tilt'
    if timeout:
        return True, False, 'timeout'
    return False, False, 'ok'


class DroneBatch:
    def __init__(self, n_envs=8, act='rpm', ctrl_freq=50, pyb_freq=250, rpm_scale=0.3,
                 init_pos_noise=0.0, init_rpy_noise=0.0, episode_sec=8, seed=0, gui=False,
                 city=False, city_urdf='Assets/city_pack_2.urdf',
                 sensor='depth', depth_res=DEPTH_RES, depth_render_res=DEPTH_RENDER_RES,
                 depth_fov=90.0, depth_renderer='auto', camera_every=1,
                 spawns='train', spawn_height_range=None, spawn_yaw_random=False,
                 depth_noise_std=0.0, depth_dropout=0.0, wind_std=0.0,
                 mass_rand=0.0, motor_rand=0.0, imu_noise_std=0.0,
                 event_scale=0.25, teacher_speed=1.0, auto_reset=True):
        import pybullet as p
        from gym_pybullet_drones.envs.HoverAviary import HoverAviary
        from gym_pybullet_drones.utils.enums import ObservationType, ActionType, DroneModel, Physics
        from gym_pybullet_drones.control.DSLPIDControl import DSLPIDControl

        if city and sensor not in VALID_SENSORS:
            raise ValueError(f'Unknown sensor {sensor!r}; expected one of {VALID_SENSORS}')
        if depth_render_res < depth_res or depth_render_res % depth_res != 0:
            raise ValueError(f'depth_render_res ({depth_render_res}) must be divisible by depth_res ({depth_res})')
        if spawns not in ('train', 'held_out', 'all'):
            raise ValueError(f'Unknown spawns {spawns!r}')
        if depth_renderer not in ('auto', 'tiny', 'egl', 'raycast'):
            raise ValueError(f'Unknown depth_renderer {depth_renderer!r}')
        if teacher_speed < 0.0:
            raise ValueError(f'teacher_speed must be >= 0, got {teacher_speed}')

        self._p = p
        self.city = bool(city)
        self.city_urdf = city_urdf
        self.gui = bool(gui)
        self.sensor = str(sensor) if self.city else 'hover'
        self.depth_res = int(depth_res)
        self.depth_render_res = int(depth_render_res)
        self.depth_fov = float(depth_fov)
        self.depth_renderer = str(depth_renderer)
        self.camera_every = max(1, int(camera_every))
        self.spawns = str(spawns)
        self.spawn_height_range = tuple(spawn_height_range) if spawn_height_range is not None else (0.10, 0.20)
        self.spawn_yaw_random = bool(spawn_yaw_random)
        self.depth_noise_std = float(depth_noise_std)
        self.depth_dropout = float(depth_dropout)
        self.wind_std = float(wind_std)
        self.mass_rand = float(mass_rand)
        self.motor_rand = float(motor_rand)
        self.imu_noise_std = float(imu_noise_std)
        self.event_scale = float(event_scale)
        self.teacher_speed = float(teacher_speed)
        self.auto_reset = bool(auto_reset)
        scale = rpm_scale
        in_city = self.city

        class _Aviary(HoverAviary):
            EPISODE_LEN_SEC = episode_sec

            def __init__(self, *args, **kwargs):
                self._ext_force = None
                self._motor_gain = np.ones((1, 4), dtype=np.float64)
                super().__init__(*args, **kwargs)
                self._base_mass = float(self.M)
                self.EPISODE_LEN_SEC = episode_sec

            def _preprocessAction(self, action):
                a = np.clip(np.asarray(action, dtype=np.float64).reshape(1, -1), -1, 1)
                if a.shape[1] == 1:
                    a = np.repeat(a, 4, axis=1)
                return self.HOVER_RPM * (1 + scale * a) * self._motor_gain

            def _physics(self, rpm, nth_drone):
                super()._physics(rpm, nth_drone)
                if self._ext_force is not None:
                    p.applyExternalForce(
                        self.DRONE_IDS[nth_drone], -1, self._ext_force,
                        self.pos[nth_drone].tolist(), flags=p.WORLD_FRAME, physicsClientId=self.CLIENT)

            def _computeTerminated(self):
                return False if in_city else super()._computeTerminated()

            def _computeTruncated(self):
                return False if in_city else super()._computeTruncated()

        self.act = act
        self.n_actions = 4 if act == 'rpm' else 1
        self.rpm_scale = rpm_scale
        self.rng = np.random.default_rng(seed)
        self.init_pos_noise = float(init_pos_noise)
        self.init_rpy_noise = float(init_rpy_noise)
        a_type = ActionType.RPM if act == 'rpm' else ActionType.ONE_D_RPM
        self.envs = [_Aviary(drone_model=DroneModel.CF2X, physics=Physics.PYB, pyb_freq=pyb_freq,
                             ctrl_freq=ctrl_freq, gui=(gui and k == 0), record=False,
                             obs=ObservationType.KIN, act=a_type) for k in range(n_envs)]
        self.ctrls = [DSLPIDControl(drone_model=DroneModel.CF2X) for _ in range(n_envs)]
        self._egl_plugins = []
        self.active_depth_renderer = None

        if self.city:
            self.city_ids = [p.loadURDF(city_urdf, useFixedBase=True, physicsClientId=e.CLIENT)
                             for e in self.envs]
            self.ground_z = np.zeros(n_envs, np.float32)
            self.ray_dists = np.full((n_envs, N_RAYS), RAY_MAX, np.float32)
            self.agl = np.zeros(n_envs, np.float32)
            self.v_des = np.zeros((n_envs, 2), np.float32)
            self._rel_angles = np.linspace(0, 2 * np.pi, N_RAYS, endpoint=False)
            self._spawn_list = (
                STREET_SPAWNS if self.spawns == 'train'
                else HELD_OUT_SPAWNS if self.spawns == 'held_out'
                else STREET_SPAWNS + HELD_OUT_SPAWNS
            )
            self._init_depth_camera(n_envs)

        self.target = np.asarray(self.envs[0].TARGET_POS, dtype=np.float64)
        self.ctrl_dt = 1.0 / ctrl_freq
        self.n = n_envs
        self.t = np.zeros(n_envs, int)
        self.wind_acc = np.zeros((n_envs, 3), np.float32)
        self.last_crash = np.zeros(n_envs, bool)
        self.last_done_reason = ['ok'] * n_envs
        self.finished_lengths = []
        self.max_steps = int(episode_sec * ctrl_freq)

    def _init_depth_camera(self, n_envs: int):
        p = self._p
        n_pix = self.depth_res * self.depth_res
        self.depth_m = np.full((n_envs, self.depth_res, self.depth_res), RAY_MAX, np.float32)
        self.depth_prox = np.zeros((n_envs, n_pix), np.float32)
        self.prev_log_depth = np.zeros((n_envs, self.depth_res, self.depth_res), np.float32)
        self.event_on = np.zeros((n_envs, n_pix), np.float32)
        self.event_off = np.zeros((n_envs, n_pix), np.float32)
        self._cam_near = 0.05
        self._cam_far = float(RAY_MAX)
        self._proj_mat = p.computeProjectionMatrixFOV(
            fov=self.depth_fov, aspect=1.0, nearVal=self._cam_near, farVal=self._cam_far)
        self._local_rays = _depth_ray_dirs_local(self.depth_res, self.depth_fov)

        if self.depth_renderer in ('auto', 'egl'):
            loaded = []
            egl_ok = (not self.gui) and sys.platform.startswith('linux') if self.depth_renderer == 'auto' else True
            if egl_ok:
                try:
                    egl = pkgutil.get_loader('eglRenderer')
                    if egl is not None:
                        for e in self.envs:
                            pid = p.loadPlugin(egl.get_filename(), '_eglRendererPlugin', physicsClientId=e.CLIENT)
                            if pid >= 0:
                                loaded.append((e.CLIENT, pid))
                        if len(loaded) == len(self.envs):
                            self._egl_plugins = loaded
                            self.active_depth_renderer = 'egl'
                            return
                except Exception:
                    pass
                for cid, pid in loaded:
                    try:
                        p.unloadPlugin(pid, physicsClientId=cid)
                    except Exception:
                        pass
            if self.depth_renderer == 'egl':
                raise RuntimeError('EGL renderer requested but eglRenderer plugin could not be loaded')
            self.active_depth_renderer = 'raycast'
        else:
            self.active_depth_renderer = self.depth_renderer

    # -- helpers -------------------------------------------------------------
    def _state(self, i):
        return self.envs[i]._getDroneStateVector(0)

    def _render_depth(self, i: int):
        s = self._state(i)
        pos = s[0:3].astype(np.float64)
        rpy = s[7:10].astype(np.float64)
        quat = self._p.getQuaternionFromEuler(rpy.tolist())
        rot = np.array(self._p.getMatrixFromQuaternion(quat), dtype=np.float64).reshape(3, 3)
        fwd, up = rot[:, 0], rot[:, 2]
        eye = pos + 0.07 * fwd

        if self.active_depth_renderer == 'raycast':
            ray_world = (self._local_rays @ rot.T) * self._cam_far
            froms = np.repeat(eye[None, :], len(ray_world), axis=0).tolist()
            tos = (eye[None, :] + ray_world).tolist()
            res = self._p.rayTestBatch(froms, tos, physicsClientId=self.envs[i].CLIENT)
            depth_m = np.array([r[2] * self._cam_far for r in res], dtype=np.float32).reshape(
                self.depth_res, self.depth_res)
        else:
            renderer = (self._p.ER_BULLET_HARDWARE_OPENGL if self.active_depth_renderer == 'egl'
                        else self._p.ER_TINY_RENDERER)
            view = self._p.computeViewMatrix(eye.tolist(), (eye + fwd).tolist(), up.tolist())
            res_px = self.depth_render_res
            img = self._p.getCameraImage(
                res_px, res_px, view, self._proj_mat, shadow=0,
                renderer=renderer, flags=self._p.ER_NO_SEGMENTATION_MASK,
                physicsClientId=self.envs[i].CLIENT)
            dbuf = np.reshape(img[3], (res_px, res_px)).astype(np.float32)
            near, far = self._cam_near, self._cam_far
            denom = np.maximum(far - (far - near) * dbuf, 1e-6)
            depth_hi = np.clip(far * near / denom, 0.0, far).astype(np.float32)
            if res_px != self.depth_res:
                b = res_px // self.depth_res
                depth_m = depth_hi.reshape(self.depth_res, b, self.depth_res, b).mean(axis=(1, 3))
            else:
                depth_m = depth_hi

        depth_m = np.clip(depth_m, 0.0, RAY_MAX).astype(np.float32)
        self.depth_m[i] = depth_m

        depth_noisy = depth_m
        if self.depth_noise_std > 0.0:
            depth_noisy = np.clip(
                depth_noisy + self.rng.normal(0.0, self.depth_noise_std, size=depth_noisy.shape).astype(np.float32),
                0.0, RAY_MAX)

        prox = np.clip(1.0 - depth_noisy / RAY_MAX, 0.0, 1.0).reshape(-1).astype(np.float32)
        if self.depth_dropout > 0.0:
            keep = (self.rng.random(prox.shape) >= self.depth_dropout).astype(np.float32)
            prox = prox * keep
        self.depth_prox[i] = prox

        if self.sensor in ('event', 'depth_event'):
            log_d = np.log(np.clip(depth_noisy, 0.05, RAY_MAX)).astype(np.float32)
            if self.t[i] == 0:
                dlog = np.zeros_like(log_d)
            else:
                dlog = log_d - self.prev_log_depth[i]
            self.prev_log_depth[i] = log_d
            # Approaching obstacle decreases depth -> negative dlog -> ON event.
            self.event_on[i] = np.clip(np.maximum(-dlog / self.event_scale, 0.0), 0.0, 3.0).reshape(-1)
            self.event_off[i] = np.clip(np.maximum(dlog / self.event_scale, 0.0), 0.0, 3.0).reshape(-1)

    def _scan_city(self, i):
        s = self._state(i)
        pos, rpy = s[0:3], s[7:10]
        angles = rpy[2] + self._rel_angles
        dirs = np.stack([np.cos(angles), np.sin(angles), np.zeros_like(angles)], axis=1)
        froms = np.vstack([np.repeat(pos[None, :], N_RAYS, axis=0), [pos]])
        tos = np.vstack([pos[None, :] + RAY_MAX * dirs, [[pos[0], pos[1], pos[2] - 20.0]]])
        res = self._p.rayTestBatch(froms.tolist(), tos.tolist(), physicsClientId=self.envs[i].CLIENT)
        dists = np.array([r[2] * RAY_MAX for r in res[:N_RAYS]], dtype=np.float32)
        self.ray_dists[i] = dists
        if res[N_RAYS][0] == self.city_ids[i]:
            self.ground_z[i] = float(pos[2] - res[N_RAYS][2] * 20.0)
        self.agl[i] = float(pos[2] - self.ground_z[i])

        # Privileged teacher reference from lidar rays (never fed to _obs in depth/event modes).
        prox = np.clip((1.0 - dists / RAY_MAX) * 3.0, 0.0, 3.0)
        u = dirs[:, :2]
        t_vec = np.stack([-u[:, 1], u[:, 0]], axis=1)
        yaw = float(rpy[2])
        d0 = self.teacher_speed * 0.28 * np.array([np.cos(yaw), np.sin(yaw)], dtype=np.float32)
        d_rep = self.teacher_speed * (prox[:, None] * (-0.075 * u - 0.025 * t_vec)).sum(axis=0)
        ramp = float(np.clip((self.agl[i] - 1.0) / 0.8, 0.0, 1.0))
        d_ref = np.clip(ramp * (d0 + d_rep), -0.25, 0.25)
        self.v_des[i] = 2.0 * d_ref

        if self.t[i] == 0 or (self.t[i] % self.camera_every == 0):
            self._render_depth(i)

    def _obs(self, i):
        s = self._state(i)
        pos, rpy, vel, angv = s[0:3], s[7:10], s[10:13], s[13:16]
        if not self.city:
            return np.concatenate([pos - self.target, rpy, vel, angv]).astype(np.float32)
        if self.imu_noise_std > 0.0:
            rpy = rpy + self.rng.normal(0.0, self.imu_noise_std, size=3)
            vel = vel + self.rng.normal(0.0, self.imu_noise_std * 2.0, size=3)
            angv = angv + self.rng.normal(0.0, self.imu_noise_std * 4.0, size=3)
        agl_raw = np.array([self.agl[i]], dtype=np.float32)
        if self.sensor == 'depth':
            return np.concatenate([rpy, vel, angv, agl_raw, self.depth_prox[i]]).astype(np.float32)
        if self.sensor == 'event':
            return np.concatenate([rpy, vel, angv, agl_raw, self.event_on[i], self.event_off[i]]).astype(np.float32)
        if self.sensor == 'depth_event':
            return np.concatenate([rpy, vel, angv, agl_raw, self.depth_prox[i], self.event_on[i], self.event_off[i]]).astype(np.float32)
        raise ValueError(self.sensor)

    def _reset_one(self, i):
        e = self.envs[i]
        self.wind_acc[i] = 0.0
        e._ext_force = None
        if self.mass_rand > 0.0:
            m_scale = float(self.rng.uniform(1.0 - self.mass_rand, 1.0 + self.mass_rand))
            self._p.changeDynamics(e.DRONE_IDS[0], -1, mass=e._base_mass * m_scale, physicsClientId=e.CLIENT)
        else:
            self._p.changeDynamics(e.DRONE_IDS[0], -1, mass=e._base_mass, physicsClientId=e.CLIENT)
        if self.motor_rand > 0.0:
            e._motor_gain = self.rng.uniform(1.0 - self.motor_rand, 1.0 + self.motor_rand, size=(1, 4))
        else:
            e._motor_gain = np.ones((1, 4), dtype=np.float64)
        if self.city:
            sx, sy, sz = self._spawn_list[int(self.rng.integers(0, len(self._spawn_list)))]
            sx += float(self.rng.uniform(-0.5, 0.5))
            sy += float(self.rng.uniform(-0.5, 0.5))
            z_lo, z_hi = self.spawn_height_range
            z0 = sz + float(self.rng.uniform(z_lo, z_hi))
            roll0, pitch0 = 0.0, 0.0
            yaw0 = float(self.rng.uniform(-np.pi, np.pi)) if self.spawn_yaw_random else 0.0
            if self.init_pos_noise > 0.0:
                sx += float(self.rng.normal(0.0, self.init_pos_noise))
                sy += float(self.rng.normal(0.0, self.init_pos_noise))
                z0 = max(sz + 0.08, z0 + float(self.rng.normal(0.0, self.init_pos_noise * 0.5)))
            if self.init_rpy_noise > 0.0:
                roll0 = float(np.clip(self.rng.normal(0.0, self.init_rpy_noise), -0.45, 0.45))
                pitch0 = float(np.clip(self.rng.normal(0.0, self.init_rpy_noise), -0.45, 0.45))
                yaw0 += float(self.rng.normal(0.0, self.init_rpy_noise))
            quat0 = self._p.getQuaternionFromEuler([roll0, pitch0, yaw0])
            self._p.resetBasePositionAndOrientation(
                e.DRONE_IDS[0], [sx, sy, z0], quat0, physicsClientId=e.CLIENT)
            self._p.resetBaseVelocity(
                e.DRONE_IDS[0], [0.0, 0.0, 0.0], [0.0, 0.0, 0.0], physicsClientId=e.CLIENT)
            e.step_counter = 0
            e.last_clipped_action = np.zeros((1, 4))
            e._updateAndStoreKinematicInformation()
            self.ground_z[i] = sz
            self.ctrls[i].reset()
            self.t[i] = 0
            self._scan_city(i)
            return
        xy = self.target[:2] + self.rng.uniform(-0.1, 0.1, 2)
        z = self.rng.uniform(0.05, 0.15)
        if self.init_pos_noise > 0.0:
            xy = xy + self.rng.normal(0.0, self.init_pos_noise, 2)
            z = max(0.05, float(z + self.rng.normal(0.0, self.init_pos_noise * 0.3)))
        rpy0 = np.zeros((1, 3))
        if self.init_rpy_noise > 0.0:
            rpy0[0, :2] = np.clip(self.rng.normal(0.0, self.init_rpy_noise, 2), -0.45, 0.45)
            rpy0[0, 2] = float(self.rng.normal(0.0, self.init_rpy_noise))
        e.INIT_XYZS = np.array([[xy[0], xy[1], z]], dtype=np.float64)
        e.INIT_RPYS = rpy0
        e.reset()
        self.ctrls[i].reset()
        self.t[i] = 0

    # -- API -----------------------------------------------------------------
    def reset(self):
        for i in range(self.n):
            self._reset_one(i)
        self.last_crash[:] = False
        self.last_done_reason = ['ok'] * self.n
        return self.observe()

    def observe(self):
        return np.stack([self._obs(i) for i in range(self.n)])

    def teacher(self):
        """PID teacher action, normalised to the action space. (B, A)"""
        out = []
        for i in range(self.n):
            s = self._state(i)
            t_rpy = np.zeros(3)
            if self.city:
                pos = s[0:3]
                d_ref = 0.5 * self.v_des[i]
                t_pos = np.array([pos[0] + d_ref[0], pos[1] + d_ref[1], self.ground_z[i] + 2.0])
                self.ctrls[i].integral_pos_e[:2] = 0.0
                cur_yaw = float(s[9])
                if float(np.linalg.norm(self.v_des[i])) > 0.08:
                    des_yaw = float(np.arctan2(self.v_des[i, 1], self.v_des[i, 0]))
                    dyaw = float((des_yaw - cur_yaw + np.pi) % (2 * np.pi) - np.pi)
                    target_yaw = cur_yaw + float(np.clip(dyaw, -0.4, 0.4))
                else:
                    target_yaw = cur_yaw
                t_rpy = np.array([0.0, 0.0, target_yaw])
            else:
                t_pos = self.target
            rpm, _, _ = self.ctrls[i].computeControlFromState(
                control_timestep=self.ctrl_dt, state=s, target_pos=t_pos, target_rpy=t_rpy)
            a = (rpm / self.envs[i].HOVER_RPM - 1.0) / self.rpm_scale
            out.append(a if self.act == 'rpm' else a.mean(keepdims=True))
        return np.clip(np.asarray(out, np.float32), -1, 1)

    def step(self, actions):
        """actions (B, A). Returns obs, reward (B,), done (B,), dist (B,) and optionally auto-resets."""
        rew = np.zeros(self.n, np.float32)
        done = np.zeros(self.n, bool)
        dist = np.zeros(self.n, np.float32)
        self.last_crash[:] = False
        for i, e in enumerate(self.envs):
            if self.wind_std > 0.0:
                self.wind_acc[i] = 0.9 * self.wind_acc[i] + (
                    np.sqrt(1.0 - 0.81) * self.wind_std * self.rng.normal(0.0, 1.0, 3)
                ).astype(np.float32)
                self.wind_acc[i, 2] *= 0.3
                e._ext_force = (float(e.M) * self.wind_acc[i]).tolist()
            else:
                e._ext_force = None

            _, r, term, trunc, _ = e.step(actions[i].reshape(1, -1))
            self.t[i] += 1
            if self.city:
                self._scan_city(i)
                s = self._state(i)
                rpy, vel = s[7:10], s[10:13]
                dist[i] = float(np.hypot(self.agl[i] - 2.0, np.linalg.norm(vel[:2] - self.v_des[i]) * 0.5))
                d_i, crashed_i, reason_i = _check_city_done(
                    int(self.t[i]), self.max_steps, rpy, float(self.agl[i]), float(self.ray_dists[i].min()))
                done[i] = d_i
                self.last_crash[i] = crashed_i
                self.last_done_reason[i] = reason_i

                yaw = float(rpy[2])
                fwd_spd = float(vel[0] * np.cos(yaw) + vel[1] * np.sin(yaw))
                min_r = float(self.ray_dists[i].min())
                rew[i] = float(
                    0.5
                    + 0.8 * np.clip(fwd_spd, -0.2, 0.8)
                    + 0.1 * min(min_r, 3.0)
                    - 0.3 * abs(self.agl[i] - 2.0)
                    - 0.4 * (abs(rpy[0]) + abs(rpy[1]))
                    - (10.0 if crashed_i else 0.0)
                )
            else:
                s = self._state(i)
                oob = (
                    abs(float(s[0])) > 1.5 or abs(float(s[1])) > 1.5 or float(s[2]) > 2.0
                    or abs(float(s[7])) > 0.4 or abs(float(s[8])) > 0.4
                )
                crashed_i = bool(oob)
                done[i] = bool(term or trunc or self.t[i] >= self.max_steps)
                self.last_crash[i] = crashed_i
                if crashed_i:
                    self.last_done_reason[i] = 'tilt' if (abs(float(s[7])) > 0.4 or abs(float(s[8])) > 0.4) else 'oob'
                elif done[i]:
                    self.last_done_reason[i] = 'timeout'
                else:
                    self.last_done_reason[i] = 'ok'
                rew[i] = float(r)
        if not self.city:
            dist = np.linalg.norm(self.observe()[:, :3], axis=1)
        if self.auto_reset:
            for i in np.where(done)[0]:
                self.finished_lengths.append(int(self.t[i]))
                self._reset_one(i)
        return self.observe(), rew, done, dist

    def pop_finished(self):
        out, self.finished_lengths = self.finished_lengths, []
        return out

    def close(self):
        for cid, pid in getattr(self, '_egl_plugins', []):
            try:
                self._p.unloadPlugin(pid, physicsClientId=cid)
            except Exception:
                pass
        self._egl_plugins = []
        for e in self.envs:
            e.close()


class FakeDroneBatch:
    """Dependency-free stand-in with the DroneBatch API (1-D altitude dynamics,
    PD teacher). Only for smoke tests of the training loop."""

    def __init__(self, n_envs=2, act='one_d_rpm', ctrl_freq=50, episode_sec=2, seed=0, **_):
        self.n, self.act = n_envs, act
        self.n_actions = 4 if act == 'rpm' else 1
        self.dt = 1.0 / ctrl_freq
        self.max_steps = int(episode_sec * ctrl_freq)
        self.rng = np.random.default_rng(seed)
        self.z = np.zeros(n_envs); self.v = np.zeros(n_envs)
        self.t = np.zeros(n_envs, int); self.finished_lengths = []
        self.last_crash = np.zeros(n_envs, bool)
        self.last_done_reason = ['ok'] * n_envs

    def _reset_one(self, i):
        self.z[i], self.v[i], self.t[i] = self.rng.uniform(-0.3, 0.3), 0.0, 0
        self.last_crash[i] = False
        self.last_done_reason[i] = 'ok'

    def reset(self):
        for i in range(self.n):
            self._reset_one(i)
        return self.observe()

    def observe(self):
        o = np.zeros((self.n, 12), np.float32)
        o[:, 2], o[:, 8] = self.z, self.v
        return o

    def teacher(self):
        a = np.clip(-2.0 * self.z - 1.0 * self.v, -1, 1)
        return np.repeat(a[:, None], self.n_actions, 1).astype(np.float32)

    def step(self, actions):
        acc = 10.0 * np.asarray(actions).mean(1)
        self.v += acc * self.dt; self.z += self.v * self.dt; self.t += 1
        oob = np.abs(self.z) > 1.5
        done = oob | (self.t >= self.max_steps)
        self.last_crash = oob.copy()
        self.last_done_reason = ['oob' if oob[i] else ('timeout' if done[i] else 'ok') for i in range(self.n)]
        dist = np.abs(self.z).copy()
        for i in np.where(done)[0]:
            self.finished_lengths.append(int(self.t[i])); self._reset_one(i)
        return self.observe(), -dist, done, dist

    def pop_finished(self):
        out, self.finished_lengths = self.finished_lengths, []
        return out

    def close(self):
        pass
