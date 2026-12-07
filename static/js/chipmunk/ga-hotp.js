/* MEITOU protein · emitted from RNA petals/ga-hotp.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/ga-hotp.ts
  var boot = () => {
  };
  (function() {
    let C2_HZ = 65.40639;
    let BOUNCE_SEMITONES = [0, 2, 3, 5, 7, 8, 10, 12];
    let DEFAULT_CHAIRS = [
      { id: "northgate-hud", chair: "Lead Rapping Chipmunk", provider: "NorthGate HUD", icon: "\u{1F43F}\uFE0F", color: "#56d364", duty: "Membrane sort & GA conductor", stem: "/audio/tracks/track-02-self_chipmunk.wav" },
      { id: "hetzner-chipmunk", chair: "West-Coast 808 Bass", provider: "Hetzner VPS", icon: "\u{1F3B8}", color: "#ff8844", duty: "WireGuard heartbeat & 808 glide", stem: "/audio/tracks/track-04-bass_beardog.wav" },
      { id: "digitalocean-chipmunk", chair: "Big Band Brass", provider: "DigitalOcean VPS", icon: "\u{1F3BA}", color: "#f0c648", duty: "Edge scrub & horn stabs", stem: "/audio/tracks/track-00-hype_man.wav" },
      { id: "vultr-chipmunk", chair: "Songbird \u03C0-Harmony", provider: "Vultr VPS", icon: "\u{1F426}", color: "#bc8cff", duty: "SweetGrass braid & \u03C0-fifths", stem: "/audio/tracks/track-03-harmony_songbird.wav" },
      { id: "ovh-chipmunk", chair: "Bounce Claps & Kit", provider: "OVHcloud VPS", icon: "\u{1F941}", color: "#39d3f5", duty: "Replay guard & 2-and-4 clap", stem: "/audio/tracks/track-05-chorus.wav" },
      { id: "gaia-lung-core", chair: "Willis Breath Pad", provider: "Blind Librarian", icon: "\u{1FAC0}", color: "#f778ba", duty: "riboCipher & breath OTP gate", stem: "/audio/tracks/track-06-background_willis_hum.wav" }
    ];
    let DEFAULT_LYRIC_POOL = [
      { text: "Keys in the blind vault, cloud can't see the lock", rhyme: "lock", syllables: 11 },
      { text: "Chipmunks on the VPS, Big Band on the clock", rhyme: "lock", syllables: 11 },
      { text: "Passkey and BearDog, guard every block", rhyme: "lock", syllables: 10 },
      { text: "Plaintext never lands, solid as a rock", rhyme: "lock", syllables: 10 },
      { text: "Beats and breaths turn keys, throw away the time", rhyme: "pulse", syllables: 10 },
      { text: "Every lung inhale mints a fresh prime", rhyme: "pulse", syllables: 10 },
      { text: "Heartbeat steps the counter, sovereign by design", rhyme: "pulse", syllables: 11 },
      { text: "No NTP drift, pulse is on the line", rhyme: "pulse", syllables: 10 },
      { text: "RiboCipher sealed, zero bytes in the clear", rhyme: "clear", syllables: 11 },
      { text: "Hetzner to Vultr, brass section in your ear", rhyme: "clear", syllables: 11 },
      { text: "Songbird carries ciphertext far and near", rhyme: "clear", syllables: 10 },
      { text: "Cloud rent-seekers panic when the chipmunk steers", rhyme: "clear", syllables: 11 },
      { text: "They rent their whole mind \u2014 nah, they not like us", rhyme: "band", syllables: 10 },
      { text: "Six sovereign stewards riding on the Big Band bus", rhyme: "band", syllables: 12 },
      { text: "Genetic sort picks the cleanest chorus truss", rhyme: "band", syllables: 11 },
      { text: "Anti-secret shining, zero cloud to trust", rhyme: "band", syllables: 10 }
    ];
    function csprngU32() {
      let buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return buf[0] >>> 0;
    }
    function popcount16(x) {
      x = x & 65535;
      let c = 0;
      while (x) {
        x &= x - 1;
        c++;
      }
      return c;
    }
    function degreeToHz(deg) {
      let semi = BOUNCE_SEMITONES[deg & 7] || 0;
      return +(C2_HZ * Math.pow(2, semi / 12)).toFixed(2);
    }
    function randomChromosome(lyricPool) {
      let nLyrics = lyricPool.length;
      let bass = [];
      for (let i = 0; i < 8; i++) bass.push(csprngU32() & 7);
      return {
        id: (csprngU32() & 1048575).toString(16).padStart(5, "0"),
        kickMask: csprngU32() & 65535,
        clapMask: csprngU32() & 65535,
        brassMask: csprngU32() & 65535,
        bassDegrees: bass,
        lyricIdx: [
          csprngU32() % nLyrics,
          csprngU32() % nLyrics,
          csprngU32() % nLyrics,
          csprngU32() % nLyrics
        ],
        voicesMask: 33 | csprngU32() & 63,
        bpm: 96 + csprngU32() % 17,
        fitness: 0
      };
    }
    function scoreChromosome(ch, lyricPool) {
      let score = 0;
      let backbeat = 1 << 4 | 1 << 12;
      if ((ch.clapMask & backbeat) === backbeat) score += 220;
      let extraClaps = popcount16(ch.clapMask & ~backbeat);
      if (extraClaps <= 2) score += 60;
      else score -= extraClaps * 12;
      if (ch.kickMask & 1) score += 120;
      if (ch.kickMask & (1 << 3 | 1 << 6 | 1 << 10)) score += 90;
      let kicks = popcount16(ch.kickMask);
      if (kicks >= 4 && kicks <= 7) score += 80;
      else score -= Math.abs(kicks - 5) * 14;
      if (ch.bassDegrees[0] === 0) score += 90;
      let octaves = 0;
      let distinct = {};
      for (let i = 0; i < 8; i++) {
        if (ch.bassDegrees[i] === 7) octaves++;
        distinct[ch.bassDegrees[i]] = true;
      }
      if (octaves >= 1 && octaves <= 3) score += 65;
      if (Object.keys(distinct).length >= 3) score += 50;
      let brassHits = popcount16(ch.brassMask);
      if (brassHits >= 2 && brassHits <= 5) score += 70;
      if ((ch.brassMask & (1 << 7 | 1 << 14 | 1 << 15)) !== 0) score += 55;
      let lines = ch.lyricIdx.map(function(idx) {
        return lyricPool[idx % lyricPool.length];
      });
      let seen = {};
      lines.forEach(function(l, k) {
        seen[ch.lyricIdx[k]] = true;
        if (l.syllables >= 9 && l.syllables <= 12) score += 25;
      });
      if (Object.keys(seen).length === 4) score += 90;
      let aabb = lines[0].rhyme === lines[1].rhyme && lines[2].rhyme === lines[3].rhyme;
      let abab = lines[0].rhyme === lines[2].rhyme && lines[1].rhyme === lines[3].rhyme;
      if (aabb || abab) score += 140;
      score += popcount16(ch.voicesMask & 63) * 18;
      if (ch.bpm >= 100 && ch.bpm <= 106) score += 45;
      return Math.max(0, score);
    }
    function cloneChromosome(c) {
      return {
        id: c.id,
        kickMask: c.kickMask,
        clapMask: c.clapMask,
        brassMask: c.brassMask,
        bassDegrees: c.bassDegrees.slice(),
        lyricIdx: c.lyricIdx.slice(),
        voicesMask: c.voicesMask,
        bpm: c.bpm,
        fitness: c.fitness
      };
    }
    function createGeneticBandSorter(lyricPool) {
      let pool = lyricPool && lyricPool.length >= 4 ? lyricPool : DEFAULT_LYRIC_POOL;
      let popSize = 16;
      let generation = 0;
      let population = [];
      for (let i = 0; i < popSize; i++) {
        let c = randomChromosome(pool);
        c.fitness = scoreChromosome(c, pool);
        population.push(c);
      }
      population.sort(function(a, b) {
        return b.fitness - a.fitness;
      });
      function tournamentPick() {
        let best = population[csprngU32() % population.length];
        for (let k = 0; k < 2; k++) {
          let cand = population[csprngU32() % population.length];
          if (cand.fitness > best.fitness) best = cand;
        }
        return best;
      }
      function stepGeneration() {
        population.forEach(function(c) {
          c.fitness = scoreChromosome(c, pool);
        });
        population.sort(function(a, b) {
          return b.fitness - a.fitness;
        });
        let next = [cloneChromosome(population[0]), cloneChromosome(population[1])];
        while (next.length < popSize) {
          let p1 = tournamentPick();
          let p2 = tournamentPick();
          let split = csprngU32() & 65535;
          let child = {
            id: (csprngU32() & 1048575).toString(16).padStart(5, "0"),
            kickMask: p1.kickMask & split | p2.kickMask & (~split & 65535),
            clapMask: p1.clapMask & split | p2.clapMask & (~split & 65535),
            brassMask: p1.brassMask & split | p2.brassMask & (~split & 65535),
            bassDegrees: [
              p1.bassDegrees[0],
              p1.bassDegrees[1],
              p1.bassDegrees[2],
              p1.bassDegrees[3],
              p2.bassDegrees[4],
              p2.bassDegrees[5],
              p2.bassDegrees[6],
              p2.bassDegrees[7]
            ],
            lyricIdx: [p1.lyricIdx[0], p1.lyricIdx[1], p2.lyricIdx[2], p2.lyricIdx[3]],
            voicesMask: (p1.voicesMask | p2.voicesMask) & 63,
            bpm: csprngU32() & 1 ? p1.bpm : p2.bpm,
            fitness: 0
          };
          let mut = csprngU32();
          if ((mut & 3) === 0) child.kickMask ^= 1 << (mut >>> 4 & 15);
          if ((mut >>> 8 & 3) === 0) child.clapMask ^= 1 << (mut >>> 12 & 15);
          if ((mut >>> 16 & 3) === 0) child.brassMask ^= 1 << (mut >>> 20 & 15);
          if ((mut >>> 24 & 3) === 0) {
            child.bassDegrees[mut >>> 26 & 7] = csprngU32() & 7;
          }
          if ((csprngU32() & 3) === 0) {
            child.lyricIdx[csprngU32() & 3] = csprngU32() % pool.length;
          }
          child.voicesMask |= 33;
          if ((csprngU32() & 3) === 0) {
            child.voicesMask |= 1 << csprngU32() % 6;
          }
          child.fitness = scoreChromosome(child, pool);
          next.push(child);
        }
        next.sort(function(a, b) {
          return b.fitness - a.fitness;
        });
        population = next;
        generation += 1;
        return snapshot();
      }
      function snapshot() {
        let winner = population[0];
        return {
          generation,
          winner,
          topFitness: winner.fitness,
          medianFitness: population[population.length >> 1].fitness,
          leaderboard: population.slice(0, 5),
          lyrics: winner.lyricIdx.map(function(idx) {
            return pool[idx % pool.length];
          }),
          bassHz: winner.bassDegrees.map(degreeToHz)
        };
      }
      for (let g = 0; g < 6; g++) stepGeneration();
      return {
        stepGeneration,
        snapshot
      };
    }
    function createBeatBreathHotpEngine() {
      let ikm = new Uint8Array(32);
      let salt = new Uint8Array(32);
      crypto.getRandomValues(ikm);
      crypto.getRandomValues(salt);
      let BEATS_PER_STEP = 16;
      let BREATHS_PER_STEP = 4;
      let lastStep = -1;
      let currentCode = "------";
      let currentSeedFingerprint = "whitening...";
      function epochStep(totalBeats, totalBreaths) {
        return Math.floor(totalBeats / BEATS_PER_STEP) + Math.floor(totalBreaths / BREATHS_PER_STEP);
      }
      async function deriveWhitenedHotpKey(auxText) {
        let enc = new TextEncoder();
        let baseKey = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
        let infoBytes = enc.encode("gaia.chipmunk-bigband.hotp-seed.v1|" + auxText);
        let bits = await crypto.subtle.deriveBits(
          { name: "HKDF", hash: "SHA-256", salt, info: infoBytes },
          baseKey,
          160
        );
        return new Uint8Array(bits);
      }
      async function computeRfc4226Hotp(secretBytes, counter) {
        let counterBuf = new ArrayBuffer(8);
        let view = new DataView(counterBuf);
        let hi = Math.floor(counter / 4294967296);
        let lo = counter >>> 0;
        view.setUint32(0, hi, false);
        view.setUint32(4, lo, false);
        let hmacKey = await crypto.subtle.importKey(
          "raw",
          secretBytes,
          { name: "HMAC", hash: "SHA-1" },
          false,
          ["sign"]
        );
        let mac = new Uint8Array(await crypto.subtle.sign("HMAC", hmacKey, new Uint8Array(counterBuf)));
        let offset = mac[19] & 15;
        let binCode = (mac[offset] & 127) << 24 | (mac[offset + 1] & 255) << 16 | (mac[offset + 2] & 255) << 8 | mac[offset + 3] & 255;
        let otp = (binCode >>> 0) % 1e6;
        return String(otp).padStart(6, "0");
      }
      async function updateForPulse(totalBeats, totalBreaths, arrangementId, forceReseed) {
        if (forceReseed) {
          crypto.getRandomValues(ikm);
          crypto.getRandomValues(salt);
          lastStep = -1;
        }
        let step = epochStep(totalBeats, totalBreaths);
        if (step !== lastStep || currentCode === "------") {
          lastStep = step;
          let secret = await deriveWhitenedHotpKey(arrangementId || "genesis");
          currentCode = await computeRfc4226Hotp(secret, step);
          currentSeedFingerprint = Array.from(secret.slice(0, 4)).map(function(b) {
            return b.toString(16).padStart(2, "0");
          }).join("");
        }
        let beatsIntoStep = totalBeats % BEATS_PER_STEP;
        let breathsIntoStep = totalBreaths % BREATHS_PER_STEP;
        return {
          code: currentCode,
          step,
          totalBeats,
          totalBreaths,
          beatsUntilNext: BEATS_PER_STEP - beatsIntoStep,
          breathsUntilNext: BREATHS_PER_STEP - breathsIntoStep,
          fingerprint: currentSeedFingerprint
        };
      }
      return {
        epochStep,
        updateForPulse
      };
    }
    global.__GaiaChipCore = {
      DEFAULT_CHAIRS,
      DEFAULT_LYRIC_POOL,
      degreeToHz,
      createGeneticBandSorter,
      createBeatBreathHotpEngine
    };
    if (typeof init === "function") boot = init;
    else if (typeof set === "function") boot = set;
  })();
  var api = { v: 2, rna: true, boot: () => {
    try {
      boot();
    } catch (e) {
    }
  }, stack: STACK_LAW };
  register("ga-hotp", api);
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
    else api.boot();
  }
})();
