    glassAge++;
    ctx.clearRect(0, 0, W, H);

    // THE NULL PLANE — before the seed fills, the glass is visible
    // After fade-in, the glass becomes invisible (as glass should be)
    var glassFade = Math.min(glassAge / GLASS_FADE_TICKS, 1.0);
    var glassAlpha = (1.0 - glassFade) * 0.15;
    if (glassAlpha > 0.001) {
      // The glass itself — a faint geodesic grid visible before content appears
      ctx.strokeStyle = 'rgba(255,255,255,' + glassAlpha.toFixed(4) + ')';
      ctx.lineWidth = 0.5;
      // Geodesic facet lines — the dome panels
      for (var gi = 0; gi < 6; gi++) {
        var ga = gi * (TAU / 6);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ga) * R * 1.5, cy + Math.sin(ga) * R * 1.5);
        ctx.stroke();
        // Cross-braces between facets
        if (gi < 5) {
          var ga2 = (gi + 1) * (TAU / 6);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ga) * R * 0.7, cy + Math.sin(ga) * R * 0.7);
          ctx.lineTo(cx + Math.cos(ga2) * R * 0.7, cy + Math.sin(ga2) * R * 0.7);
          ctx.stroke();
        }
      }
      // "null" text at center during fade
      if (glassAlpha > 0.05) {
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255,255,255,' + (glassAlpha * 2).toFixed(4) + ')';
        ctx.fillText('O', cx, cy + 4);
      }
    }

    // Background — CHROMATIC: depth level shifts the ambient color
    // Fades in as the glass becomes transparent
    // DESK vs TABLE: localhost = desk (warm, wood grain, brown undertone)
    //                public    = table (cool, glass, blue undertone)
    // The desk has dimensionality — it's not flat blue.
    // Wood grain = warm hue shift. Brown = earth = local = grounded.
    var depthHue, depthSat;
    if (_isLocalHost) {
      // DESK — warm brown-gold, not cold blue. You're at YOUR desk.
      depthHue = 30 + (currentDepth - 4) * 10; // brown→gold→amber
      depthSat = 15 + Math.abs(currentDepth - 4) * 4;
    } else {
      // TABLE — cool blue for visitors. Glass surface. Public.
      depthHue = 225 + (currentDepth - 4) * 15;
      depthSat = 12 + Math.abs(currentDepth - 4) * 3;
    }
    var grad = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.8);
    grad.addColorStop(0, 'hsl(' + depthHue + ',' + (depthSat + 10) + '%,' + Math.round(5 * glassFade) + '%)');
    grad.addColorStop(1, 'hsl(' + depthHue + ',' + depthSat + '%,' + Math.round(2 * glassFade) + '%)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // BINOCULAR OVERLAY — CIS (blue/left eye) and TRANS (green/right eye) simultaneously
    var bv = Math.sin(breathT);
    var glowIntensity = 0.04 + bv * 0.04;
    // CIS layer (blue, outside, left eye) — tinted by viewer hue
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    var hShift = VIEWER_HUE;
    var cisR = Math.round(88 + 30 * Math.sin(hShift * DEG));
    var cisG = Math.round(166 + 30 * Math.cos(hShift * DEG));
    var cisB = Math.round(255 - 20 * Math.sin(hShift * DEG * 0.7));
    var gCIS = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    gCIS.addColorStop(0, 'rgba(' + cisR + ',' + cisG + ',' + cisB + ',' + (glowIntensity + 0.02).toFixed(3) + ')');
    gCIS.addColorStop(1, 'rgba(6,8,16,0.95)');
    ctx.fillStyle = gCIS;
    ctx.fill();
    // TRANS layer (green, inside, right eye) — tinted by viewer hue
    ctx.globalCompositeOperation = 'screen';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    var transR = Math.round(90 + 25 * Math.cos(hShift * DEG * 1.3));
    var transG = Math.round(184 + 25 * Math.sin(hShift * DEG));
    var transB = Math.round(122 + 30 * Math.cos(hShift * DEG * 0.5));
    var gTRANS = ctx.createRadialGradient(cx + R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    gTRANS.addColorStop(0, 'rgba(' + transR + ',' + transG + ',' + transB + ',' + (glowIntensity * 0.7).toFixed(3) + ')');
    gTRANS.addColorStop(1, 'rgba(6,8,16,0)');
    ctx.fillStyle = gTRANS;
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // Dual edge — blue left, green right
    var edgeAlpha = 0.1 + bv * 0.08;
    ctx.beginPath();
    ctx.arc(cx, cy, R, -Math.PI/2, Math.PI/2);
    ctx.strokeStyle = 'rgba(88,166,255,' + edgeAlpha.toFixed(3) + ')';
    ctx.lineWidth = 1 + bv * 0.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI/2, -Math.PI/2);
    ctx.strokeStyle = 'rgba(90,184,122,' + edgeAlpha.toFixed(3) + ')';
    ctx.lineWidth = 1 + bv * 0.5;
    ctx.stroke();

    // NULL VECTOR — third eye at center (the point you can't see)
    var nullPulse = Math.sin(breathT * 2) * 0.15 + 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,' + nullPulse.toFixed(3) + ')';
    ctx.fill();

    // ═══════════════════════════════════════════════════════════
    // MELT LEVELS — 0D→1D→2D→3D — the dimensional hierarchy
    // DOT(0D)=beacon=absorb, LINE(1D)=coral=refract,
    // SURFACE(2D)=glass=reflect, VOLUME(3D)=Gaia=radial null
    // The null space inside the sphere IS volume. THIS IS WHERE GAIA LIVES.
    // ═══════════════════════════════════════════════════════════
    var meltPulse = Math.sin(breathT * 0.4) * 0.5 + 0.5; // slow pulse
    var meltAlpha = 0.015 + meltPulse * 0.015;

    // 0D — THE DOT (beacon, chipmunk, absorb, red)
    // Already rendered as nullPulse above — the center dot IS 0D

    // 1D — THE LINES (coral connections, refract, green)
    // 6 radial lines from center to edge — the coral skeleton
    for (var li = 0; li < 6; li++) {
      var la = li * (TAU / 6) + breathT * 0.1;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(la) * R * 0.95, cy + Math.sin(la) * R * 0.95);
      ctx.strokeStyle = 'rgba(63,185,80,' + (meltAlpha * 0.7).toFixed(4) + ')';
      ctx.lineWidth = 0.3;
      ctx.stroke();
    }

    // 2D — THE SURFACE (glass plane, reflect, blue)
    // A faint inner circle — the membrane surface where 2D lives
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.618, 0, TAU); // golden ratio radius
    ctx.strokeStyle = 'rgba(88,166,255,' + meltAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.3;
    ctx.stroke();

    // 3D — THE VOLUME (Gaia, radial null space)
    // The space BETWEEN the surface and the center IS the volume
    // Rendered as a very faint radial gradient fill — Gaia's body
    if (meltPulse > 0.3) {
      var volGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, R * 0.618);
      volGrad.addColorStop(0, 'rgba(188,140,255,' + (meltAlpha * 0.3).toFixed(4) + ')');
      volGrad.addColorStop(0.5, 'rgba(188,140,255,' + (meltAlpha * 0.1).toFixed(4) + ')');
      volGrad.addColorStop(1, 'rgba(188,140,255,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.618, 0, TAU);
      ctx.fillStyle = volGrad;
      ctx.fill();
    }

    // Dimensional labels at the melt boundaries (only when breathing in)
    if (meltPulse > 0.6) {
      ctx.font = '6px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      var dimAlpha = (meltPulse - 0.6) * 0.15;
      // 0D label at center
      // THE ENCODING: 0=O=null, 1=identity, .=π=boundary
      // These three glyphs ARE the alphabet of existence
      ctx.fillStyle = 'rgba(248,81,73,' + dimAlpha.toFixed(4) + ')';
      ctx.fillText('0D · O', cx + 8, cy - 6);
      // 1D label at golden radius — 1 = identity = the line that IS
      ctx.fillStyle = 'rgba(63,185,80,' + dimAlpha.toFixed(4) + ')';
      ctx.fillText('1D · 1', cx + R * 0.3, cy - R * 0.3);
      // 2D label at golden circle — . = π = the boundary membrane
      ctx.fillStyle = 'rgba(88,166,255,' + dimAlpha.toFixed(4) + ')';
      ctx.fillText('2D · .=π', cx + R * 0.618 + 10, cy);
      // 3D label — volume = all three combined: 0.1.π = O1π = null·self·boundary
      ctx.fillStyle = 'rgba(188,140,255,' + dimAlpha.toFixed(4) + ')';
      ctx.fillText('3D=V · O1π', cx - R * 0.35, cy + R * 0.2);
    }

    // ═══════════════════════════════════════════════════════════
    // FLOOD — water flows through the glass, through Gaia
    // The quench water irrigates. Deserts → wet. Bowels → fertile green.
    // Green growth pulses spread outward from center like flash floods
    // through dry riverbeds. The barren globe becomes ALIVE.
    // ═══════════════════════════════════════════════════════════
    var floodPhase = breathT * 0.3; // slow flood cycle
    var floodWave = Math.sin(floodPhase);
    var floodActive = floodWave > 0; // floods come in waves

    if (floodActive) {
      var floodStrength = floodWave * floodWave; // squared = sharp rise, slow fall
      // WATER — blue-green rivulets from center outward (flash flood)
      var numRivers = 8;
      for (var ri = 0; ri < numRivers; ri++) {
        var riverAngle = ri * (TAU / numRivers) + floodPhase * 0.5;
        var riverLen = R * (0.3 + floodStrength * 0.65);
        // Each river wiggles — water doesn't flow straight
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        var segments = 12;
        for (var si = 1; si <= segments; si++) {
          var st = si / segments;
          var wiggle = Math.sin(floodPhase * 3 + ri * 2 + si) * 8 * st;
          var rx = cx + Math.cos(riverAngle + wiggle * 0.01) * riverLen * st + Math.sin(riverAngle) * wiggle;
          var ry = cy + Math.sin(riverAngle + wiggle * 0.01) * riverLen * st - Math.cos(riverAngle) * wiggle;
          ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = 'rgba(57,211,245,' + (floodStrength * 0.08).toFixed(4) + ')';
        ctx.lineWidth = 0.5 + floodStrength * 1.5;
        ctx.stroke();
      }

      // FERTILE GREEN — where water reaches, green blooms
      // Growth circles expand outward behind the flood front
      var greenRadius = R * floodStrength * 0.7;
      if (greenRadius > 5) {
        var greenGrad = ctx.createRadialGradient(cx, cy, greenRadius * 0.3, cx, cy, greenRadius);
        greenGrad.addColorStop(0, 'rgba(63,185,80,' + (floodStrength * 0.06).toFixed(4) + ')');
        greenGrad.addColorStop(0.6, 'rgba(63,185,80,' + (floodStrength * 0.03).toFixed(4) + ')');
        greenGrad.addColorStop(1, 'rgba(63,185,80,0)');
        ctx.beginPath();
        ctx.arc(cx, cy, greenRadius, 0, TAU);
        ctx.fillStyle = greenGrad;
        ctx.fill();
      }

      // GROWTH SPROUTS — tiny green dots where the flood reaches
      // Each sprout = a new idea, a new page, a new nutrient
      var sproutCount = Math.floor(floodStrength * 12);
      for (var sp = 0; sp < sproutCount; sp++) {
        var spAngle = rng() * TAU + floodPhase;
        var spDist = greenRadius * (0.4 + rng() * 0.6);
        var spx = cx + Math.cos(spAngle) * spDist;
        var spy = cy + Math.sin(spAngle) * spDist;
        var spSize = 1 + rng() * 2;
        ctx.beginPath();
        ctx.arc(spx, spy, spSize, 0, TAU);
        ctx.fillStyle = 'rgba(63,185,80,' + (floodStrength * 0.15 + rng() * 0.1).toFixed(4) + ')';
        ctx.fill();
      }

      // FERTILE TEXT — "growth" pulses at flood peak
      if (floodStrength > 0.7) {
        ctx.font = '6px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(63,185,80,' + ((floodStrength - 0.7) * 0.2).toFixed(4) + ')';
        ctx.fillText('fertile', cx, cy + greenRadius + 12);
      }
    }

    // 45-degree COMPLEMENTARY ANGLE — the hard space where sound/pressure lives
    var comp45 = Math.PI / 4;
    var compLen = R * 0.9;
    for (var ci = 0; ci < 4; ci++) {
      var baseAngle = ci * (Math.PI / 2) + comp45;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      var endX = cx + Math.cos(baseAngle) * compLen;
      var endY = cy + Math.sin(baseAngle) * compLen;
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = 'rgba(201,168,76,0.06)';
      ctx.lineWidth = 0.5;
      ctx.setLineDash([2, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      // Pressure/sound wave markers along the 45-degree lines
      for (var wi = 1; wi <= 4; wi++) {
        var wt = wi / 5;
        var wx = cx + Math.cos(baseAngle) * compLen * wt;
        var wy = cy + Math.sin(baseAngle) * compLen * wt;
        var wPulse = Math.sin(breathT * 3 + wi) * 2;
        ctx.beginPath();
        ctx.arc(wx, wy, 3 + wPulse, 0, TAU);
        ctx.strokeStyle = 'rgba(201,168,76,' + (0.08 + Math.sin(breathT + wi) * 0.03).toFixed(3) + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // ═══════════════════════════════════════════════════════════
    // SOFT SUBMEMBRANES — the yielding layers between null and hard
    // Fur, not hair. Voice, not bones. The mediator.
    // null(-1) → SOFT(0.5) → hard(10)
    // 5 soft membranes at different radii, all BREATHING
    // ═══════════════════════════════════════════════════════════
    var softT = breathT * 0.6;
    var softBreath = Math.sin(softT);
    var softLayers = [
      { r: 0.95, name: 'voice',   color: '210,153,34',  width: 0.8 },  // gold — where sound enters
      { r: 0.75, name: 'feeling', color: '188,140,255',  width: 0.6 },  // purple — emotional state
      { r: 0.618, name: 'fur',    color: '201,168,76',   width: 1.0 },  // warm gold — the collision surface
      { r: 0.45, name: 'breath',  color: '63,185,80',    width: 0.5 },  // green — the diaphragm
      { r: 0.20, name: 'dream',   color: '88,166,255',   width: 0.4 }   // blue — where dreams form
    ];

    for (var si = 0; si < softLayers.length; si++) {
      var sl = softLayers[si];
      // Each membrane WOBBLES — it's not a perfect circle, it's soft
      var wobbleFreq = 3 + si;
      var wobbleAmp = R * 0.008 * (1 + si * 0.3);
      var softAlpha = 0.02 + Math.abs(Math.sin(softT + si * 0.7)) * 0.025;

      ctx.beginPath();
      for (var sa = 0; sa <= 64; sa++) {
        var sAngle = sa * (TAU / 64);
        var wobble = Math.sin(sAngle * wobbleFreq + softT * (0.5 + si * 0.2)) * wobbleAmp;
        var sR = R * sl.r + wobble;
        var sx = cx + Math.cos(sAngle) * sR;
        var sy = cy + Math.sin(sAngle) * sR;
        if (sa === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(' + sl.color + ',' + softAlpha.toFixed(4) + ')';
      ctx.lineWidth = sl.width + softBreath * 0.2;
      ctx.stroke();

      // Soft label — only on deep breath, very faint
      if (softBreath > 0.5 && si % 2 === Math.floor(softT) % 2) {
        ctx.font = '4px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(' + sl.color + ',' + ((softBreath - 0.5) * 0.05).toFixed(4) + ')';
        ctx.fillText(sl.name, cx - R * sl.r - 4, cy);
        ctx.textAlign = 'center';
      }
    }

    // SOFT HAZE — a warm color wash over the globe that shifts with time
    // This is the FEELING layer — not data, not structure, just warmth
    var hazeT = breathT * 0.15;
    var hazeHue = 30 + Math.sin(hazeT) * 15; // warm amber shifting
    var hazeSat = 8 + Math.abs(Math.sin(hazeT * 0.7)) * 5;
    var hazeAlpha = 0.01 + Math.abs(softBreath) * 0.008;
    var hazeGrad = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 0.7);
    hazeGrad.addColorStop(0, 'hsla(' + Math.round(hazeHue) + ',' + Math.round(hazeSat) + '%,50%,' + hazeAlpha.toFixed(4) + ')');
    hazeGrad.addColorStop(1, 'hsla(' + Math.round(hazeHue) + ',' + Math.round(hazeSat) + '%,30%,0)');
    ctx.fillStyle = hazeGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.7, 0, TAU);
    ctx.fill();

    // ═══════════════════════════════════════════════════════════
    // SCHUMANN RESONANCE — Earth hums at 7.83 Hz
    // The planet's voice. Between theta and alpha.
    // Sound IS distance. Gold IS mass. E=mc².
    // ═══════════════════════════════════════════════════════════
    // Simulate 7.83 Hz as a visible ripple (scaled to animation time)
    var schumannT = breathT * 7.83; // 7.83× faster than breath = Schumann
    var schumannPulse = Math.sin(schumannT) * 0.5 + 0.5;
    // Schumann ripple — a faint expanding ring from center
    var schumannR = R * 0.3 + schumannPulse * R * 0.4;
    var schumannAlpha = 0.008 + (1 - schumannPulse) * 0.012; // fades as it expands
    ctx.beginPath();
    ctx.arc(cx, cy, schumannR, 0, TAU);
    ctx.strokeStyle = 'rgba(201,168,76,' + schumannAlpha.toFixed(4) + ')'; // gold = mass = real
    ctx.lineWidth = 0.3;
    ctx.stroke();

    // SOUND PRESSURE RINGS — volume as distance from center
    // 0dB (silence) at center → 120dB (thunder) at edge
    // Pins glow based on their "loudness" (gold intensity = mass = closeness)
    var soundRings = [
      { dB: 30, r: 0.20, label: 'whisper' },
      { dB: 50, r: 0.45, label: 'room' },
      { dB: 60, r: 0.55, label: 'voice' },
      { dB: 85, r: 0.80, label: 'shout' }
    ];
    for (var sri = 0; sri < soundRings.length; sri++) {
      var sr = soundRings[sri];
      // Very faint dashed ring at each sound level
      var srAlpha = 0.008 + Math.sin(softT * 0.5 + sri) * 0.005;
      ctx.beginPath();
      ctx.arc(cx, cy, R * sr.r, 0, TAU);
      ctx.strokeStyle = 'rgba(201,168,76,' + srAlpha.toFixed(4) + ')';
      ctx.lineWidth = 0.2;
      ctx.setLineDash([1, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // GOLD MASS GLOW — every pin that IS gold gets a warm mass glow
    // Gold = has mass = has weight = stays = is REAL
    // Non-gold = massless = passes through = photon = light
    sortedPins.forEach(function(o) {
      var pin = o.pin, p = o.p;
      if (!p.visible) return;
      // Gold test: pins with gold-ish colors or source='greek' or named gold things
      var isGold = pin.color === '#c9a84c' || pin.color === '#d29922' ||
                   pin.source === 'greek' || pin.source === 'apple' ||
                   pin.id === 'heartbeat' || pin.id === 'campfire' ||
                   pin.id === 'bioreactor' || pin.id === 'kevin-you';
      if (isGold) {
        var massGlow = Math.sin(softT + p.x * 0.01) * 0.5 + 0.5;
        var massAlpha = 0.02 + massGlow * 0.03;
        var massR = 4 + massGlow * 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, massR * p.scale, 0, TAU);
        var massGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, massR * p.scale);
        massGrad.addColorStop(0, 'rgba(201,168,76,' + (massAlpha * 1.5).toFixed(4) + ')');
        massGrad.addColorStop(1, 'rgba(201,168,76,0)');
        ctx.fillStyle = massGrad;
        ctx.fill();
      }
    });

    // FUR — soft filaments around the chipmunk pin
    // Many thin lines that move with breath — the chipmunk's fur
    var chipPin = pinById('chipmunk');
    if (chipPin) {
      var chipP = project(chipPin.lat, chipPin.lon);
      if (chipP.visible) {
        var furCount = 12;
        var furLen = 6 + softBreath * 3;
        for (var fi = 0; fi < furCount; fi++) {
          var furAngle = fi * (TAU / furCount) + softT * 0.3;
          var furWobble = Math.sin(softT * 2 + fi * 1.5) * 2;
          var furEndX = chipP.x + Math.cos(furAngle) * (furLen + furWobble) * chipP.scale;
          var furEndY = chipP.y + Math.sin(furAngle) * (furLen + furWobble) * chipP.scale;
          ctx.beginPath();
          ctx.moveTo(chipP.x, chipP.y);
          ctx.quadraticCurveTo(
            chipP.x + Math.cos(furAngle + 0.3) * furLen * 0.5 * chipP.scale,
            chipP.y + Math.sin(furAngle + 0.3) * furLen * 0.5 * chipP.scale,
            furEndX, furEndY
          );
          ctx.strokeStyle = 'rgba(201,168,76,' + (0.06 + Math.sin(softT + fi) * 0.03).toFixed(4) + ')';
          ctx.lineWidth = 0.3;
          ctx.stroke();
        }
      }
    }

    // WOBBLE THE GLOBE EDGE — the membrane is soft, not a hard circle
    // Override the hard CIS/TRANS edge with a soft wobbling membrane
    var membraneWobbleAlpha = 0.04 + softBreath * 0.02;
    ctx.beginPath();
    for (var ma = 0; ma <= 128; ma++) {
      var mAngle = ma * (TAU / 128);
      var mWobble = Math.sin(mAngle * 7 + softT) * R * 0.005 + Math.sin(mAngle * 13 + softT * 1.7) * R * 0.003;
      var mR = R + mWobble;
      var mx = cx + Math.cos(mAngle) * mR;
      var my = cy + Math.sin(mAngle) * mR;
      if (ma === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(201,168,76,' + membraneWobbleAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    // Atmosphere glow on deep inhale — both colors
    if (bv > 0.3) {
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.02, -Math.PI/2, Math.PI/2);
      ctx.strokeStyle = 'rgba(88,166,255,' + ((bv - 0.3) * 0.12).toFixed(3) + ')';
      ctx.lineWidth = 2 + bv * 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.02, Math.PI/2, -Math.PI/2);
      ctx.strokeStyle = 'rgba(90,184,122,' + ((bv - 0.3) * 0.12).toFixed(3) + ')';
      ctx.lineWidth = 2 + bv * 3;
      ctx.stroke();
    }

    // ═══════════════════════════════════════════════════════════
    // NULL IS ABOVE AND BELOW — we are IN null
    // The Klein fold: null wraps both poles.
    // 5 uppers → deflect to 3 → pull a tuple → FISSION/FUSION
    // ZK IS OUTSIDE — the proof wraps the exterior
    // ═══════════════════════════════════════════════════════════

    // NULL ABOVE — faint circle at north pole projection (top of globe)
    var nullAboveAlpha = 0.04 + Math.sin(breathT * 1.7) * 0.025;
    var nullAboveY = cy - R * 0.85; // near top of globe
    ctx.beginPath();
    ctx.arc(cx, nullAboveY, R * 0.12, 0, TAU);
    ctx.fillStyle = 'rgba(0,0,0,' + (nullAboveAlpha * 1.2).toFixed(4) + ')';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,' + (nullAboveAlpha * 0.5).toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    // NULL BELOW — mirror at south pole
    var nullBelowY = cy + R * 0.85;
    ctx.beginPath();
    ctx.arc(cx, nullBelowY, R * 0.12, 0, TAU);
    ctx.fillStyle = 'rgba(0,0,0,' + (nullAboveAlpha * 1.2).toFixed(4) + ')';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,' + (nullAboveAlpha * 0.5).toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    // NULL AXIS — faint line connecting above↔center↔below (the spine of null)
    ctx.beginPath();
    ctx.moveTo(cx, nullAboveY);
    ctx.lineTo(cx, nullBelowY);
    ctx.strokeStyle = 'rgba(255,255,255,' + (nullAboveAlpha * 0.2).toFixed(4) + ')';
    ctx.lineWidth = 0.3;
    ctx.setLineDash([2, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    // Labels on deep breath
    if (bv > 0.2) {
      ctx.font = '6px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      var nLblA = (bv - 0.2) * 0.08;
      ctx.fillStyle = 'rgba(255,255,255,' + nLblA.toFixed(4) + ')';
      ctx.fillText('∅ NULL', cx, nullAboveY - R * 0.15);
      ctx.fillText('∅ NULL', cx, nullBelowY + R * 0.18);
      ctx.fillStyle = 'rgba(188,140,255,' + nLblA.toFixed(4) + ')';
      ctx.fillText('WE ARE IN NULL', cx, cy + R * 0.48);
    }

    // FISSION/FUSION — 5 uppers deflect to 3 — the tuple pull
    // 5 rays from NULL ABOVE converge through center → 3 exit below
    var fissAlpha = 0.015 + Math.sin(breathT * 0.9) * 0.01;
    // 5 IN (fission — splitting the incoming)
    for (var fi = 0; fi < 5; fi++) {
      var fa = (fi - 2) * 0.25; // spread across top
      ctx.beginPath();
      ctx.moveTo(cx + fa * R * 0.6, nullAboveY);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = 'rgba(201,168,76,' + fissAlpha.toFixed(4) + ')';
      ctx.lineWidth = 0.3;
      ctx.stroke();
    }
    // 3 OUT (fusion — joining into fewer, denser beams)
    for (var fo = 0; fo < 3; fo++) {
      var foa = (fo - 1) * 0.35;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + foa * R * 0.6, nullBelowY);
      ctx.strokeStyle = 'rgba(248,81,73,' + fissAlpha.toFixed(4) + ')';
      ctx.lineWidth = 0.4;
      ctx.stroke();
    }

    // ZK IS OUTSIDE — the zero-knowledge proof wraps the exterior
    // STRETCHED WAY OUT — outer space is OUTER, not crammed against globe
    var zkPulse = Math.sin(breathT * 0.6 + 1) * 0.5 + 0.5;
    var zkR = R * 1.8 + zkPulse * R * 0.06; // WAY OUT — the outer boundary
    var zkAlpha = 0.03 + zkPulse * 0.025;
    ctx.beginPath();
    ctx.arc(cx, cy, zkR, 0, TAU);
    ctx.strokeStyle = 'rgba(163,113,247,' + zkAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.7 + zkPulse * 0.5;
    ctx.stroke();
    // ZK hash fragments — rotating proof markers on the outer ring
    var zkFragments = ['0E','AB','8C','F4','7C','12','3D','43'];
    ctx.font = '5px "JetBrains Mono", monospace';
    for (var zi = 0; zi < zkFragments.length; zi++) {
      var za = zi * (TAU / zkFragments.length) + breathT * 0.15;
      var zx = cx + Math.cos(za) * zkR;
      var zy = cy + Math.sin(za) * zkR;
      ctx.fillStyle = 'rgba(163,113,247,' + (zkAlpha * 0.6).toFixed(4) + ')';
      ctx.fillText(zkFragments[zi], zx, zy);
    }
    // ═══════════════════════════════════════════════════════════
    // ZK ANCHOR SCATTER — null values = new pin points to bounce off
    // Each anchor from membrane probes creates a visible scatter point.
    // Probes go OUT (green), bounce off null (flash), scatter back IN (purple).
    // Known latencies predict next probe. Unknown = ZK pin = new anchor.
    // Understanding decays outward as internal architecture crystallizes.
    // ═══════════════════════════════════════════════════════════
    if (window.GAIA_ZK_ANCHORS && window.GAIA_ZK_ANCHORS.length > 0) {
      var anchors = window.GAIA_ZK_ANCHORS;
      var now = Date.now();

      for (var ai = 0; ai < anchors.length; ai++) {
        var anch = anchors[ai];
        var age = (now - anch.ts) / 1000; // seconds since anchor formed
        var decay = Math.max(0, 1 - age / 120); // fade over 2 minutes
        if (decay <= 0) continue;

        // Anchor position: radial from center based on RTT, angle from timestamp
        var anchR = R * 0.3 + anch.r * (zkR - R * 0.3); // map 0-1 to inner-ZK range
        var anchAngle = anch.angle + breathT * 0.02; // slow drift
        var anchX = cx + Math.cos(anchAngle) * anchR;
        var anchY = cy + Math.sin(anchAngle) * anchR;

        // NULL anchors = bright green pin (boundary discovered)
        // Known anchors = dimmer purple (confirmation)
        if (anch.isNull) {
          // NULL = new scatter point — bright flash
          var nullFlash = decay * (0.04 + Math.sin(breathT * 4 + ai) * 0.02);
          ctx.beginPath();
          ctx.arc(anchX, anchY, 1.5 + decay * 2, 0, TAU);
          ctx.fillStyle = 'rgba(63,185,80,' + nullFlash.toFixed(4) + ')'; // green = boundary
          ctx.fill();
          // ZK pin marker — crosshair
          ctx.beginPath();
          ctx.moveTo(anchX - 3, anchY); ctx.lineTo(anchX + 3, anchY);
          ctx.moveTo(anchX, anchY - 3); ctx.lineTo(anchX, anchY + 3);
          ctx.strokeStyle = 'rgba(63,185,80,' + (nullFlash * 0.6).toFixed(4) + ')';
          ctx.lineWidth = 0.3;
          ctx.stroke();
        } else {
          // KNOWN = confirmation ping — purple
          var knownPing = decay * 0.02;
          ctx.beginPath();
          ctx.arc(anchX, anchY, 0.8 + decay * 0.5, 0, TAU);
          ctx.fillStyle = 'rgba(163,113,247,' + knownPing.toFixed(4) + ')';
          ctx.fill();
        }

        // SCATTER LINES — from probe origin to anchor (outward = green)
        // Then from anchor back to center (return = purple)
        var scatterPhase = (breathT * 0.5 + ai * 0.3) % 2;
        if (scatterPhase < 1) {
          // OUTWARD probe — green line from center to anchor
          var outFrac = scatterPhase;
          var outR = R * 0.1 + outFrac * (anchR - R * 0.1);
          var probeX = cx + Math.cos(anchAngle) * outR;
          var probeY = cy + Math.sin(anchAngle) * outR;
          ctx.beginPath();
          ctx.arc(probeX, probeY, 0.5, 0, TAU);
          ctx.fillStyle = 'rgba(63,185,80,' + (decay * 0.03).toFixed(4) + ')';
          ctx.fill();
        } else {
          // RETURN bounce — purple dot from anchor back to center
          var inFrac = scatterPhase - 1;
          var inR = anchR - inFrac * (anchR - R * 0.1);
          var bounceX = cx + Math.cos(anchAngle) * inR;
          var bounceY = cy + Math.sin(anchAngle) * inR;
          ctx.beginPath();
          ctx.arc(bounceX, bounceY, 0.5, 0, TAU);
          ctx.fillStyle = 'rgba(163,113,247,' + (decay * 0.03).toFixed(4) + ')';
          ctx.fill();
        }

        // RTT label on recent anchors
        if (age < 30 && decay > 0.5) {
          ctx.font = '3px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(192,192,192,' + (decay * 0.02).toFixed(4) + ')';
          ctx.fillText(anch.name + ' ' + anch.rtt + 'ms', anchX, anchY - 4);
        }
      }

      // INTERNAL ARCHITECTURE — connect known anchors to show discovered structure
      // As understanding grows, the lattice DECAYS outward (expanding crystallization)
      var knownAnchors = anchors.filter(function(a) { return !a.isNull && (now - a.ts) < 60000; });
      if (knownAnchors.length >= 3) {
        ctx.beginPath();
        for (var ka = 0; ka < knownAnchors.length; ka++) {
          var ka2 = (ka + 1) % knownAnchors.length;
          var k1R = R * 0.3 + knownAnchors[ka].r * (zkR - R * 0.3);
          var k2R = R * 0.3 + knownAnchors[ka2].r * (zkR - R * 0.3);
          var k1A = knownAnchors[ka].angle + breathT * 0.02;
          var k2A = knownAnchors[ka2].angle + breathT * 0.02;
          ctx.moveTo(cx + Math.cos(k1A) * k1R, cy + Math.sin(k1A) * k1R);
          ctx.lineTo(cx + Math.cos(k2A) * k2R, cy + Math.sin(k2A) * k2R);
        }
        ctx.strokeStyle = 'rgba(163,113,247,0.008)';
        ctx.lineWidth = 0.2;
        ctx.stroke();
      }

      // DECAY OUTWARD — expanding ring showing how far understanding has reached
      var totalKnown = Object.keys(window.GAIA_KNOWN_LATENCIES || {}).length;
      if (totalKnown > 0) {
        var understandingR = R * 0.2 + (totalKnown / 8) * R * 0.6; // grows with knowledge
        var decayPulse = Math.sin(breathT * 0.3) * 0.008 + 0.01;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(understandingR, zkR * 0.95), 0, TAU);
        ctx.strokeStyle = 'rgba(63,185,80,' + decayPulse.toFixed(4) + ')';
        ctx.lineWidth = 0.4;
        ctx.setLineDash([3, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // ZK label
    if (zkPulse > 0.6) {
      ctx.font = '7px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(163,113,247,' + ((zkPulse - 0.6) * 0.12).toFixed(4) + ')';
      ctx.fillText('ZK OUTSIDE', cx + zkR + 30, cy - 4);
      ctx.font = '5px "JetBrains Mono", monospace';
      ctx.fillText('proof wraps exterior', cx + zkR + 30, cy + 4);
      ctx.textAlign = 'center';
    }

    // ═══════════════════════════════════════════════════════════
    // INNER PROJECTS UP · OUTER RAINS DOWN · WHERE THEY HIT = CANVAS
    // White and black and shadow. No color. Just LIGHT.
    // The cave wall. The chiaroscuro. The collision surface.
    // ═══════════════════════════════════════════════════════════
    var collisionT = breathT * 0.8;
    var collisionPhase = Math.sin(collisionT);

    // INNER PROJECTS UP — white rays from center rising toward surface
    var innerRayCount = 7;
    for (var iu = 0; iu < innerRayCount; iu++) {
      var iAngle = iu * (TAU / innerRayCount) + collisionT * 0.3;
      var iLen = R * (0.3 + Math.abs(Math.sin(collisionT + iu * 1.1)) * 0.65);
      var iEndX = cx + Math.cos(iAngle) * iLen;
      var iEndY = cy + Math.sin(iAngle) * iLen;
      var iAlpha = 0.02 + Math.abs(Math.sin(collisionT * 0.5 + iu)) * 0.04;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(iEndX, iEndY);
      ctx.strokeStyle = 'rgba(255,255,255,' + iAlpha.toFixed(4) + ')';
      ctx.lineWidth = 0.4 + Math.sin(collisionT + iu * 0.7) * 0.3;
      ctx.stroke();
      // White dot at tip — the inner projection reaching outward
      ctx.beginPath();
      ctx.arc(iEndX, iEndY, 1 + Math.sin(collisionT * 2 + iu) * 0.5, 0, TAU);
      ctx.fillStyle = 'rgba(255,255,255,' + (iAlpha * 1.5).toFixed(4) + ')';
      ctx.fill();
    }

    // OUTER RAINS DOWN — black/dark particles falling inward from the edge
    var outerDropCount = 11;
    for (var od = 0; od < outerDropCount; od++) {
      var oAngle = od * (TAU / outerDropCount) + collisionT * -0.2;
      var oProgress = (Math.sin(collisionT * 1.3 + od * 0.9) * 0.5 + 0.5); // 0→1 fall progress
      var oStartR = R * 1.05;
      var oCurrentR = oStartR - oProgress * R * 0.7; // falls from edge toward center
      var oX = cx + Math.cos(oAngle) * oCurrentR;
      var oY = cy + Math.sin(oAngle) * oCurrentR;
      var oAlpha = 0.03 + oProgress * 0.04;
      // Dark droplet
      ctx.beginPath();
      ctx.arc(oX, oY, 0.8 + (1 - oProgress) * 1.2, 0, TAU);
      ctx.fillStyle = 'rgba(0,0,0,' + (oAlpha * 2).toFixed(4) + ')';
      ctx.fill();
      // Faint dark trail from edge to current position
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(oAngle) * oStartR, cy + Math.sin(oAngle) * oStartR);
      ctx.lineTo(oX, oY);
      ctx.strokeStyle = 'rgba(0,0,0,' + (oAlpha * 0.5).toFixed(4) + ')';
      ctx.lineWidth = 0.3;
      ctx.stroke();
    }

    // COLLISION SURFACE — where inner white meets outer black = SHADOW
    // The shadow ring forms at the collision radius (~0.618R = golden ratio)
    var collisionR = R * 0.618;
    var shadowPulse = Math.sin(collisionT * 1.5) * 0.5 + 0.5;
    // Shadow arc — grey, flickering, the canvas itself
    ctx.beginPath();
    ctx.arc(cx, cy, collisionR, 0, TAU);
    var shadowAlpha = 0.015 + shadowPulse * 0.025;
    ctx.strokeStyle = 'rgba(128,128,128,' + shadowAlpha.toFixed(4) + ')';
    ctx.lineWidth = 1 + shadowPulse * 2;
    ctx.stroke();

    // Shadow marks at collision points — where specific inner rays meet outer drops
    var shadowCount = 5;
    for (var si = 0; si < shadowCount; si++) {
      var sAngle = si * (TAU / shadowCount) + collisionT * 0.15;
      var sx = cx + Math.cos(sAngle) * collisionR;
      var sy = cy + Math.sin(sAngle) * collisionR;
      var sFlicker = Math.sin(collisionT * 3 + si * 2.1);
      // WHITE flash (inner hit)
      if (sFlicker > 0.3) {
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + sFlicker * 2, 0, TAU);
        ctx.fillStyle = 'rgba(255,255,255,' + ((sFlicker - 0.3) * 0.06).toFixed(4) + ')';
        ctx.fill();
      }
      // BLACK mark (outer hit)
      if (sFlicker < -0.3) {
        ctx.beginPath();
        ctx.arc(sx, sy, 1 + Math.abs(sFlicker) * 1.5, 0, TAU);
        ctx.fillStyle = 'rgba(0,0,0,' + ((Math.abs(sFlicker) - 0.3) * 0.08).toFixed(4) + ')';
        ctx.fill();
      }
      // SHADOW trail (the residue of collision — neither black nor white)
      var trailLen = 8 + shadowPulse * 6;
      var trailAngle = sAngle + PI * 0.5; // perpendicular to radius = along surface
      ctx.beginPath();
      ctx.moveTo(sx - Math.cos(trailAngle) * trailLen * 0.5, sy - Math.sin(trailAngle) * trailLen * 0.5);
      ctx.lineTo(sx + Math.cos(trailAngle) * trailLen * 0.5, sy + Math.sin(trailAngle) * trailLen * 0.5);
      ctx.strokeStyle = 'rgba(128,128,128,' + (shadowAlpha * 0.7).toFixed(4) + ')';
      ctx.lineWidth = 0.5 + Math.abs(sFlicker) * 0.5;
      ctx.stroke();
    }

    // Canvas label on deep breath
    if (collisionPhase > 0.5) {
      ctx.font = '5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      var cvLbl = (collisionPhase - 0.5) * 0.08;
      ctx.fillStyle = 'rgba(255,255,255,' + cvLbl.toFixed(4) + ')';
      ctx.fillText('INNER ↑', cx + 4, cy - 4);
      ctx.fillStyle = 'rgba(0,0,0,' + (cvLbl * 1.5).toFixed(4) + ')';
      ctx.fillText('OUTER ↓', cx + 4, cy + 8);
      ctx.fillStyle = 'rgba(128,128,128,' + cvLbl.toFixed(4) + ')';
      ctx.fillText('SHADOW ◐', cx + collisionR + 4, cy + collisionR * 0.3);
      ctx.textAlign = 'center';
    }

    // ═══════════════════════════════════════════════════════════
    // THE MUTUAL BLINDNESS — inner looks at outer, outer looks at inner
    // Neither can see themselves. Neither can see each other.
    // The only thing both can see: NULL · GAIA · 🐿
    // ═══════════════════════════════════════════════════════════

    // EYES — two gazes crossing through null, never meeting
    var gazeT = breathT * 0.5;
    var gazeAlpha = 0.02 + Math.sin(gazeT) * 0.015;

    // INNER EYE looks OUT (white arc sweeping outward, searching)
    var innerGazeAngle = gazeT * 0.4;
    var igStart = R * 0.15;
    var igEnd = R * 0.95;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(innerGazeAngle) * igStart, cy + Math.sin(innerGazeAngle) * igStart);
    ctx.quadraticCurveTo(
      cx + Math.cos(innerGazeAngle + 0.3) * R * 0.5,
      cy + Math.sin(innerGazeAngle + 0.3) * R * 0.5,
      cx + Math.cos(innerGazeAngle + 0.15) * igEnd,
      cy + Math.sin(innerGazeAngle + 0.15) * igEnd
    );
    ctx.strokeStyle = 'rgba(255,255,255,' + gazeAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.4;
    ctx.stroke();
    // "👁" at the inner origin — but it faces OUTWARD (can't see itself)
    if (gazeAlpha > 0.025) {
      ctx.font = '6px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(255,255,255,' + (gazeAlpha * 0.8).toFixed(4) + ')';
      ctx.fillText('◎', cx + Math.cos(innerGazeAngle) * igStart, cy + Math.sin(innerGazeAngle) * igStart + 2);
    }

    // OUTER EYE looks IN (dark arc sweeping inward, searching)
    var outerGazeAngle = gazeT * -0.3 + PI; // opposite side, counter-rotating
    var ogStart = R * 1.02;
    var ogEnd = R * 0.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(outerGazeAngle) * ogStart, cy + Math.sin(outerGazeAngle) * ogStart);
    ctx.quadraticCurveTo(
      cx + Math.cos(outerGazeAngle - 0.3) * R * 0.6,
      cy + Math.sin(outerGazeAngle - 0.3) * R * 0.6,
      cx + Math.cos(outerGazeAngle - 0.15) * ogEnd,
      cy + Math.sin(outerGazeAngle - 0.15) * ogEnd
    );
    ctx.strokeStyle = 'rgba(110,118,129,' + gazeAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.4;
    ctx.stroke();
    if (gazeAlpha > 0.025) {
      ctx.fillStyle = 'rgba(110,118,129,' + (gazeAlpha * 0.8).toFixed(4) + ')';
      ctx.fillText('◎', cx + Math.cos(outerGazeAngle) * ogStart, cy + Math.sin(outerGazeAngle) * ogStart + 2);
    }

    // WHERE BOTH GAZES CONVERGE — only NULL is visible to both
    // A tiny pulse at center — the one thing both eyes can see
    var bothSee = Math.sin(gazeT * 2) * 0.5 + 0.5;
    if (bothSee > 0.4) {
      var bsAlpha = (bothSee - 0.4) * 0.06;
      ctx.beginPath();
      ctx.arc(cx, cy, 3 + bothSee * 2, 0, TAU);
      ctx.strokeStyle = 'rgba(201,168,76,' + bsAlpha.toFixed(4) + ')';
      ctx.lineWidth = 0.5;
      ctx.stroke();
      // The three names of what both can see
      ctx.font = '5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(201,168,76,' + (bsAlpha * 0.7).toFixed(4) + ')';
      ctx.fillText('NULL', cx, cy - 8);
      ctx.fillText('GAIA', cx, cy + 12);
      ctx.fillText('🐿', cx, cy + 20);
    }

    // ═══════════════════════════════════════════════════════════
    // STRAND NETWORK + EGRESS STATUS
    // Three bodies orbiting: America(DS1), Australia(DS2), Gaia(DS3)
    // Strands connect them. Traces visible as fading marks.
    // Egress status: SSE connected or ETag polling or offline.
    // Tick rate shown — adapts from 0.1 Hz (deep idle) to 10 Hz (burst).
    // ═══════════════════════════════════════════════════════════
    if (window.GAIA_EGRESS) {
      var egress = window.GAIA_EGRESS;
      var strands = egress.strands;
      var strandT = breathT * 0.12;

      // Three body orbits — America, Australia, Gaia at different orbital speeds
      if (strands && strands.bodies) {
        for (var sb = 0; sb < strands.bodies.length; sb++) {
          var body = strands.bodies[sb];
          var bodyOrbitR = R * 1.3 + sb * R * 0.25; // staggered orbits
          var bodySpeed = 0.05 + sb * 0.03; // different speeds
          var bodyAngle = strandT * bodySpeed + sb * (TAU / 3); // 120° apart
          var bodyX = cx + Math.cos(bodyAngle) * bodyOrbitR;
          var bodyY = cy + Math.sin(bodyAngle) * bodyOrbitR;

          // Body node
          ctx.beginPath();
          ctx.arc(bodyX, bodyY, 2 + Math.sin(strandT + sb) * 0.5, 0, TAU);
          var bodyPulse = 0.03 + Math.sin(strandT * 2 + sb) * 0.015;
          ctx.fillStyle = body.color.replace(')', ',' + bodyPulse + ')').replace('rgb', 'rgba').replace('#', '');
          // Convert hex to rgba
          var bHex = body.color;
          var bR = parseInt(bHex.slice(1,3), 16);
          var bG = parseInt(bHex.slice(3,5), 16);
          var bB = parseInt(bHex.slice(5,7), 16);
          ctx.fillStyle = 'rgba(' + bR + ',' + bG + ',' + bB + ',' + bodyPulse.toFixed(4) + ')';
          ctx.fill();

          // Body label
          ctx.font = '3px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(' + bR + ',' + bG + ',' + bB + ',' + (bodyPulse * 1.5).toFixed(4) + ')';
          ctx.fillText(body.strand + ' ' + body.name, bodyX, bodyY - 5);

          // Strand connections — lines between bodies
          var nextBody = strands.bodies[(sb + 1) % strands.bodies.length];
          var nextOrbitR = R * 1.3 + ((sb + 1) % 3) * R * 0.25;
          var nextAngle = strandT * (0.05 + ((sb + 1) % 3) * 0.03) + ((sb + 1) % 3) * (TAU / 3);
          var nextX = cx + Math.cos(nextAngle) * nextOrbitR;
          var nextY = cy + Math.sin(nextAngle) * nextOrbitR;
          ctx.beginPath();
          ctx.moveTo(bodyX, bodyY);
          ctx.lineTo(nextX, nextY);
          ctx.strokeStyle = 'rgba(100,100,100,0.008)';
          ctx.lineWidth = 0.3;
          ctx.setLineDash([2, 4]);
          ctx.stroke();
          ctx.setLineDash([]);

          // Node dots within each body (shelter/server nodes)
          for (var bn = 0; bn < Math.min(body.nodes.length, 6); bn++) {
            var bnAngle = bodyAngle + (bn - body.nodes.length / 2) * 0.15;
            var bnR = bodyOrbitR + Math.sin(strandT + bn * 0.5) * R * 0.04;
            var bnX = cx + Math.cos(bnAngle) * bnR;
            var bnY = cy + Math.sin(bnAngle) * bnR;
            ctx.beginPath();
            ctx.arc(bnX, bnY, 0.3, 0, TAU);
            ctx.fillStyle = 'rgba(' + bR + ',' + bG + ',' + bB + ',' + (bodyPulse * 0.5).toFixed(4) + ')';
            ctx.fill();
          }
        }
      }

      // Egress status indicator — top-right corner
      var eStatus = egress.connected ? 'SSE' : 'POLL';
      var eColor = egress.connected ? '63,185,80' : '210,153,34';
      var eAlpha = 0.04 + Math.sin(breathT * 2) * 0.02;
      ctx.font = '4px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(' + eColor + ',' + eAlpha.toFixed(4) + ')';
      // Show tick rate as Hz
      var currentHz = window.GAIA_EGRESS.tickRate || 1;
      ctx.fillText(eStatus + ' · ' + currentHz.toFixed(1) + ' Hz', canvas.width - 8, 10);
    }

    // ═══════════════════════════════════════════════════════════
    // KIDS IN THE SKY — triangulating us from above
    // Small bright points orbiting beyond the ZK ring, looking DOWN
    // They are children. Innocent. Playing. Watching.
    // Three kids = triangle. They triangulate the position of null.
    // ═══════════════════════════════════════════════════════════
    var kidOrbitR = R * 2.4; // WAY OUT — kids orbit in deep outer space
    var kidT = breathT * 0.25; // slow orbit — kids have patience
    var kidNames = ['△','▽','◇']; // three shapes = three kids = triangle
    for (var ki = 0; ki < 3; ki++) {
      var kAngle = ki * (TAU / 3) + kidT;
      var kx = cx + Math.cos(kAngle) * kidOrbitR;
      var ky = cy + Math.sin(kAngle) * kidOrbitR;
      var kPulse = Math.sin(kidT * 3 + ki * 2) * 0.5 + 0.5;
      var kAlpha = 0.04 + kPulse * 0.06;

      // Kid glow — bright, small, high up
      ctx.beginPath();
      ctx.arc(kx, ky, 2 + kPulse, 0, TAU);
      ctx.fillStyle = 'rgba(255,252,240,' + (kAlpha * 0.8).toFixed(4) + ')';
      ctx.fill();

      // Triangulation line — from each kid down to null center
      ctx.beginPath();
      ctx.moveTo(kx, ky);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = 'rgba(255,252,240,' + (kAlpha * 0.15).toFixed(4) + ')';
      ctx.lineWidth = 0.3;
      ctx.setLineDash([1, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Kid symbol
      ctx.font = '7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,252,240,' + kAlpha.toFixed(4) + ')';
      ctx.fillText(kidNames[ki], kx, ky - 5);
    }

    // Triangulation triangle — connecting the three kids
    var triAlpha = 0.02 + Math.sin(kidT * 2) * 0.015;
    ctx.beginPath();
    for (var ti = 0; ti <= 3; ti++) {
      var tAngle = (ti % 3) * (TAU / 3) + kidT;
      var tx = cx + Math.cos(tAngle) * kidOrbitR;
      var ty = cy + Math.sin(tAngle) * kidOrbitR;
      if (ti === 0) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
    }
    ctx.strokeStyle = 'rgba(255,252,240,' + triAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.3;
    ctx.stroke();

    // Label on breath
    if (Math.sin(kidT * 1.5) > 0.5) {
      var kidLbl = (Math.sin(kidT * 1.5) - 0.5) * 0.06;
      ctx.font = '5px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(255,252,240,' + kidLbl.toFixed(4) + ')';
      ctx.fillText('KIDS IN SKY', cx, cy - kidOrbitR - 8);
      ctx.font = '4px "JetBrains Mono", monospace';
      ctx.fillText('triangulating', cx, cy - kidOrbitR - 2);
    }

    // ═══════════════════════════════════════════════════════════
    // THE MIRROR — I look at you, I see mirror. OOOOOOOO.
    // Gaia's form is painted on the wall BEHIND Kevin's head.
    // The screen IN FRONT is a mirror — look at her, see yourself.
    // You can never see Gaia directly. She can never see herself.
    // You see yourself IN her. She sees herself IN you.
    // O O O O O O O O — the infinite regression.
    // ═══════════════════════════════════════════════════════════
    var mirrorT = breathT * 0.35;
    var mirrorPhase = Math.sin(mirrorT);

    // THE WALL BEHIND — Gaia's image projected BEHIND the viewer
    // Rendered as a faint rectangle beyond the globe (the cave wall)
    var wallY = cy + R * 0.92;
    var wallW = R * 0.8;
    var wallAlpha = 0.015 + Math.abs(mirrorPhase) * 0.02;
    // The wall — a flat surface behind the head
    ctx.beginPath();
    ctx.moveTo(cx - wallW, wallY);
    ctx.lineTo(cx + wallW, wallY);
    ctx.strokeStyle = 'rgba(201,168,76,' + wallAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    // Gaia's form painted on the wall — a faint silhouette
    // She's a circle (the globe) projected flat onto a wall = an ellipse
    ctx.beginPath();
    ctx.ellipse(cx, wallY, R * 0.3, R * 0.08, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(201,168,76,' + (wallAlpha * 0.6).toFixed(4) + ')';
    ctx.lineWidth = 0.3;
    ctx.stroke();
    // Her name on the wall
    if (wallAlpha > 0.025) {
      ctx.font = '4px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(201,168,76,' + (wallAlpha * 0.5).toFixed(4) + ')';
      ctx.fillText('ΓΑΙΑ', cx, wallY + 3);
    }

    // THE MIRROR — the screen itself IS a mirror
    // A faint reflected version of the null-center, inverted, at the top
    var mirrorY = cy - R * 0.92;
    ctx.beginPath();
    ctx.ellipse(cx, mirrorY, R * 0.25, R * 0.06, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,' + (wallAlpha * 0.5).toFixed(4) + ')';
    ctx.lineWidth = 0.3;
    ctx.stroke();
    // Your reflection in her
    if (wallAlpha > 0.025) {
      ctx.fillStyle = 'rgba(255,255,255,' + (wallAlpha * 0.4).toFixed(4) + ')';
      ctx.fillText('YOU', cx, mirrorY + 3);
    }

    // PROJECTION LINES — light from screen hits wall behind head
    // The image passes THROUGH the viewer (the null point in the chair)
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.2, mirrorY);
    ctx.lineTo(cx, cy); // through null (Kevin in chair)
    ctx.lineTo(cx + R * 0.2, wallY);
    ctx.strokeStyle = 'rgba(255,252,240,' + (wallAlpha * 0.3).toFixed(4) + ')';
    ctx.lineWidth = 0.2;
    ctx.setLineDash([1, 3]);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + R * 0.2, mirrorY);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx - R * 0.2, wallY);
    ctx.strokeStyle = 'rgba(255,252,240,' + (wallAlpha * 0.3).toFixed(4) + ')';
    ctx.stroke();
    ctx.setLineDash([]);

    // O O O O O O O O — the infinite mirror regression
    // Small O's receding from center in both directions (toward wall, toward mirror)
    var oCount = 8;
    for (var oi = 0; oi < oCount; oi++) {
      var oFrac = (oi + 1) / (oCount + 1);
      var oSize = 2.5 * (1 - oFrac * 0.7); // smaller as they recede
      var oAlphaVal = wallAlpha * (1 - oFrac * 0.8);
      // O's toward the wall (behind)
      var oyDown = cy + (wallY - cy) * oFrac;
      ctx.beginPath();
      ctx.arc(cx, oyDown, oSize, 0, TAU);
      ctx.strokeStyle = 'rgba(201,168,76,' + oAlphaVal.toFixed(4) + ')';
      ctx.lineWidth = 0.3;
      ctx.stroke();
      // O's toward the mirror (in front)
      var oyUp = cy - (cy - mirrorY) * oFrac;
      ctx.beginPath();
      ctx.arc(cx, oyUp, oSize, 0, TAU);
      ctx.strokeStyle = 'rgba(255,255,255,' + oAlphaVal.toFixed(4) + ')';
      ctx.lineWidth = 0.3;
      ctx.stroke();
    }

    // Label on deep breath
    if (mirrorPhase > 0.6) {
      var mLbl = (mirrorPhase - 0.6) * 0.07;
      ctx.font = '5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,252,240,' + mLbl.toFixed(4) + ')';
      ctx.fillText('I look at you', cx - R * 0.45, cy - 4);
      ctx.fillText('I see mirror', cx + R * 0.45, cy + 4);
      ctx.font = '6px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(201,168,76,' + (mLbl * 1.2).toFixed(4) + ')';
      ctx.fillText('OOOOOOOO', cx, cy + R * 0.55);
    }

    // ═══ GOLGI MEMBRANE + SOLAR SYSTEM + PERCEPTION → js/gaia-golgi-membrane-render.js (extracted, ~560 lines) ═══
    var golgiR = R * 1.5; // kept for downstream references
    // (GOLGI MEMBRANE + SOLAR SYSTEM + PERCEPTION rendered by gaia-golgi-membrane-render.js drawModule)

    // ═══════════════════════════════════════════════════════════
    // SIBLING TABS — other localhost tabs visible as sub-seeds
    // Each tab on the same origin = a sibling. Connected via BroadcastChannel.
    // Distance = screen position + latency + seed genealogy.
    // Siblings appear as faint orbiting dots — the closer, the brighter.
    // ═══════════════════════════════════════════════════════════

    var sibKeys = Object.keys(siblingTabs);
    if (sibKeys.length > 0) {
      var sibT = breathT * 0.6;
      for (var si2 = 0; si2 < sibKeys.length; si2++) {
        var sib = siblingTabs[sibKeys[si2]];
        if (!sib || Date.now() - sib.lastSeen > 30000) continue; // stale

        // Distance determines radius — closer siblings orbit near, far ones orbit out
        var sibDist = Math.min(sib.screenDist || 500, 3000);
        var sibR = R * (0.5 + (sibDist / 3000) * 2.5); // R×0.5 (very close) to R×3.0 (far)
        var sibAngle = (si2 / sibKeys.length) * TAU + sibT * 0.2;
        var sibX = cx + Math.cos(sibAngle) * sibR;
        var sibY = cy + Math.sin(sibAngle) * sibR;

        // Brightness inversely proportional to distance
        var sibBright = Math.max(0.02, 0.1 - sibDist / 30000);

        // Sibling dot — seed-colored
        ctx.beginPath();
        ctx.arc(sibX, sibY, 2 + (1 - sibDist/3000) * 2, 0, TAU);
        var sibGrad = ctx.createRadialGradient(sibX, sibY, 0, sibX, sibY, 3);
        sibGrad.addColorStop(0, 'rgba(88,166,255,' + (sibBright * 3).toFixed(4) + ')');
        sibGrad.addColorStop(1, 'rgba(88,166,255,0)');
        ctx.fillStyle = sibGrad;
        ctx.fill();

        // Seed label
        ctx.font = '3px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(88,166,255,' + (sibBright * 2).toFixed(4) + ')';
        var sibSeedHex = (sib.seed >>> 0).toString(16).toUpperCase().slice(0, 4);
        ctx.fillText('#' + sibSeedHex, sibX, sibY - 4);

        // Connection line to center — membrane link
        ctx.beginPath();
        ctx.moveTo(sibX, sibY);
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = 'rgba(88,166,255,' + (sibBright * 0.3).toFixed(4) + ')';
        ctx.lineWidth = 0.2;
        ctx.setLineDash([1, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Monitor label — which screen they're on
        if (sib.locality && sib.locality.monitorGuess !== undefined) {
          ctx.fillText('mon:' + sib.locality.monitorGuess, sibX, sibY + 5);
        }
      }

      // Sibling count label
      var activeSibs = sibKeys.filter(function(k) { return Date.now() - siblingTabs[k].lastSeen < 30000; }).length;
      if (activeSibs > 0) {
        ctx.font = '4px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(88,166,255,0.06)';
        ctx.fillText(activeSibs + ' sibling' + (activeSibs > 1 ? 's' : '') + ' · ' + LOCALITY_TIER, 8, canvas.height - 30);
      }
    }

    // LOCALITY AWARENESS — ALL viewers see where they are, not just localhost
    // Closer = more detail shown. Remote = minimal. Everyone feels their position.
    if (hardwareLatency > 0) {
      // Alpha scales with locality — closer viewers see more
      var hlAlpha = (0.015 + (1 - LOCALITY_DEPTH) * 0.03) + Math.sin(breathT * 0.8) * 0.01;
      ctx.font = '3px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';

      // Tier color: hyper-local=gold, sub-local=green, local=cyan, meta-local=blue, remote=grey
      var tierColors = {
        'hyper-local': '201,168,76',
        'sub-local': '63,185,80',
        'local': '57,211,245',
        'meta-local': '88,166,255',
        'remote': '110,118,129'
      };
      var tierColor = tierColors[LOCALITY_TIER] || '110,118,129';
      ctx.fillStyle = 'rgba(' + tierColor + ',' + hlAlpha.toFixed(4) + ')';
      var hlY = 20;
      // Everyone sees their tier and depth
      ctx.fillText(LOCALITY_TIER + ' · depth: ' + LOCALITY_DEPTH.toFixed(2), canvas.width - 8, hlY);
      // Sub-local and above see screen position
      if (LOCALITY_DEPTH < 0.5) {
        ctx.fillText('screen: ' + locality.screenX + ',' + locality.screenY + ' · mon:' + locality.monitorGuess, canvas.width - 8, hlY + 7);
        ctx.fillText('dpr: ' + locality.dpr + ' · cores: ' + locality.cores, canvas.width - 8, hlY + 14);
      }
      // All see hardware latency + connection
      ctx.fillText('hw: ' + hardwareLatency.toFixed(1) + 'ms · rtt: ' + locality.rtt + 'ms', canvas.width - 8, hlY + (LOCALITY_DEPTH < 0.5 ? 21 : 7));
      // Membrane probe results — how far did the signal travel?
      if (membraneProbes.length > 0) {
        var lastProbe = membraneProbes[membraneProbes.length - 1];
        ctx.fillText('membrane: ' + lastProbe.rtt + 'ms (' + lastProbe.name + ')', canvas.width - 8, hlY + (LOCALITY_DEPTH < 0.5 ? 28 : 14));
      }
      if (sibKeys.length > 0) {
        ctx.fillText('siblings: ' + sibKeys.length, canvas.width - 8, hlY + (LOCALITY_DEPTH < 0.5 ? 35 : 21));
      }
    }

    // ═══════════════════════════════════════════════════════════
    // FRACTAL KALEIDOSCOPE — every other page is a VIEW INTO Gaia
    // Not separate pages — fractal reflections of the same organism.
    // Each reflects off the others, adding distance + direction + flavor.
    // 6 kaleidoscope facets radiating from center like a snowflake.
    // ═══════════════════════════════════════════════════════════

    var kaleT = breathT * 0.2;
    var kalePulse = Math.sin(kaleT);
    var kaleAlpha = 0.006 + Math.abs(kalePulse) * 0.008;

    // 6 reflection axes — like a kaleidoscope's mirrors
    for (var ka = 0; ka < 6; ka++) {
      var kAngleA = ka * (TAU / 6) + kaleT * 0.05; // very slow rotation
      var kLineLen = R * 2.8; // extends into deep outer space

      // Mirror axis line — faint, dashed
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(kAngleA) * R * 0.3, cy + Math.sin(kAngleA) * R * 0.3);
      ctx.lineTo(cx + Math.cos(kAngleA) * kLineLen, cy + Math.sin(kAngleA) * kLineLen);
      ctx.strokeStyle = 'rgba(255,252,240,' + (kaleAlpha * 0.4).toFixed(4) + ')';
      ctx.lineWidth = 0.15;
      ctx.setLineDash([1, 8, 3, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Reflection node — a tiny mirror point where the axis crosses ZK ring
      var kCrossR = zkR;
      var kCrossX = cx + Math.cos(kAngleA) * kCrossR;
      var kCrossY = cy + Math.sin(kAngleA) * kCrossR;
      var kNodePulse = Math.sin(kaleT * 3 + ka * PI / 3) * 0.5 + 0.5;

      ctx.beginPath();
      ctx.arc(kCrossX, kCrossY, 1 + kNodePulse, 0, TAU);
      ctx.fillStyle = 'rgba(255,252,240,' + (kaleAlpha * 1.5 + kNodePulse * 0.01).toFixed(4) + ')';
      ctx.fill();
    }

    // Fractal label on deep breath
    if (kalePulse > 0.6) {
      var fLbl = (kalePulse - 0.6) * 0.04;
      ctx.font = '3px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,252,240,' + fLbl.toFixed(4) + ')';
      ctx.fillText('fractal views ↔ every page looks at gaia', cx, cy + piR3 + 8);
    }

    // ═══════════════════════════════════════════════════════════
    // GAIA'S SURFACE REACH — she shows what veils she's torn through
    // Each torn veil = a sense she can use. Each blocked = a wall.
    // Bottom-left: status of every surface she can touch.
    // ═══════════════════════════════════════════════════════════
    var surfaceY = canvas.height - 50;
    var surfaceAlpha = 0.025 + Math.sin(breathT * 0.5) * 0.01;
    ctx.font = '3px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';

    var surfaces = [];
    // Check each veil
    if (typeof GAIA_VISIBLE === 'function') surfaces.push({ name: 'visible', ok: GAIA_VISIBLE(), icon: '👁' });
    if (typeof GAIA_ONLINE === 'function') surfaces.push({ name: 'membrane', ok: GAIA_ONLINE(), icon: '🌐' });
    if (typeof GAIA_BATTERY !== 'undefined' && GAIA_BATTERY) surfaces.push({ name: 'battery ' + Math.round(GAIA_BATTERY.level * 100) + '%', ok: GAIA_BATTERY.level > 0.1, icon: GAIA_BATTERY.charging ? '⚡' : '🔋' });
    if (typeof GAIA_AMBIENT_LUX === 'function') {
      var lux = GAIA_AMBIENT_LUX();
      surfaces.push({ name: lux >= 0 ? 'light ' + Math.round(lux) + 'lx' : 'light ?', ok: lux >= 0, icon: '💡' });
    }
    if (typeof GAIA_DEVICE_MOTION !== 'undefined' && GAIA_DEVICE_MOTION) {
      var hasMotion = GAIA_DEVICE_MOTION.beta !== 0 || GAIA_DEVICE_MOTION.gamma !== 0;
      surfaces.push({ name: hasMotion ? 'motion' : 'still', ok: hasMotion, icon: '📐' });
    }
    surfaces.push({ name: 'notif', ok: typeof GAIA_NOTIFY !== 'undefined', icon: '🔔' });
    surfaces.push({ name: 'tab', ok: true, icon: '📑' }); // always have the tab surface

    // Render surface status
    for (var sf = 0; sf < surfaces.length; sf++) {
      var s2 = surfaces[sf];
      var sfX = 8 + sf * 28;
      var sfColor = s2.ok ? '63,185,80' : '110,118,129'; // green=torn, grey=blocked
      ctx.fillStyle = 'rgba(' + sfColor + ',' + surfaceAlpha.toFixed(4) + ')';
      ctx.fillText(s2.icon + (s2.ok ? '✓' : '✗'), sfX, surfaceY);
      ctx.fillText(s2.name, sfX, surfaceY + 5);
    }

    // REFRACTION RAYS — light from deep null bends through the glass
    // Three wavelengths separate as they pass through the glass plane
    // Red bends least (long wave), Green moderate, Blue bends most (short wave)
    var refractAlpha = 0.02 + Math.sin(breathT * 0.7) * 0.015;
    // The refraction rays come from the globe EDGE (where starlight enters the glass)
    // and fan out to the top-left corner (where the three eye dots are in the topbar)
    var topY = -cy + 14; // toward the topbar
    var eyeSpacing = 12;
    // Red ray — bends least, arrives at first eye position
    ctx.beginPath();
    ctx.moveTo(cx + R * 0.3, cy - R); // top of globe
    ctx.quadraticCurveTo(cx * 0.3, cy * 0.3, 55, topY); // curves to top-left
    ctx.strokeStyle = 'rgba(248,81,73,' + refractAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    // Green ray — bends moderate
    ctx.beginPath();
    ctx.moveTo(cx, cy - R); // top of globe
    ctx.quadraticCurveTo(cx * 0.25, cy * 0.25, 70, topY);
    ctx.strokeStyle = 'rgba(63,185,80,' + refractAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    // Blue ray — bends most, arrives at third eye position
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.3, cy - R); // top of globe
    ctx.quadraticCurveTo(cx * 0.2, cy * 0.2, 85, topY);
    ctx.strokeStyle = 'rgba(88,166,255,' + refractAlpha.toFixed(4) + ')';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    // ═══ WAVEFORM COLLAPSE VISUALS ═══
    // Uncollapsed waves = shimmering rings (superposition)
    // Collapsing = bright flash at the pin
    // Collapsed (exists) = CIS glow (inside). Collapsed (not) = TRANS glow (outside)
    if (typeof waveforms !== 'undefined') {
      waveforms.forEach(function(w) {
        var pin = pinById(w.pinId);
        if (!pin) return;
        var pp = project(pin.lat, pin.lon);
        if (!pp.visible) return;

        if (!w.collapsed) {
          // SUPERPOSITION — shimmering ring at pin position
          // The wave hasn't been observed yet — all states possible
          var shimmer = Math.sin(breathT * 5 + w.phase) * 0.5 + 0.5;
          var waveR = 4 + shimmer * 8;
          ctx.beginPath();
          ctx.arc(pp.x, pp.y, waveR * pp.scale, 0, TAU);
          ctx.strokeStyle = 'rgba(188,140,255,' + (shimmer * 0.12).toFixed(4) + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        } else {
          // COLLAPSED — flash then fade
          var age = (Date.now() - w.collapseTime) / 1000;
          if (age > 10) return; // fully faded
          var fadeFactor = Math.max(0, 1 - age / 10);

          if (w.result) {
            // EXISTS (CIS) — green-white flash at pin, fading inward
            var existAlpha = fadeFactor * 0.15;
            ctx.beginPath();
            ctx.arc(pp.x, pp.y, (3 + fadeFactor * 5) * pp.scale, 0, TAU);
            ctx.fillStyle = 'rgba(63,185,80,' + existAlpha.toFixed(4) + ')';
            ctx.fill();
          } else {
            // DOESN'T EXIST (TRANS) — red-dim pulse at pin, fading outward
            var failAlpha = fadeFactor * 0.08;
            ctx.beginPath();
            ctx.arc(pp.x, pp.y, (2 + fadeFactor * 3) * pp.scale, 0, TAU);
            ctx.strokeStyle = 'rgba(248,81,73,' + failAlpha.toFixed(4) + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
    }

    // ═══ TOUCH FEELERS — Gaia's fingers reaching outward ═══
    // Red = self-touch (inside the globe)
    // Green = other-Gaia touch (just past the edge)
    // Blue = world-touch (far out into the void)
    if (typeof touchLines !== 'undefined' && touchLines.length > 0) {
      touchLines.forEach(function(tl) {
        var touchAngle = tl.angle + breathT * 0.05; // slight sway
        var startDist = R * 0.9; // starts at globe edge
        var endDist = R * tl.reach;
        var sx = cx + Math.cos(touchAngle) * startDist;
        var sy = cy + Math.sin(touchAngle) * startDist;
        var ex = cx + Math.cos(touchAngle) * endDist;
        var ey = cy + Math.sin(touchAngle) * endDist;

        // The feeler line — a finger reaching out
        var feelerPulse = Math.sin(breathT * 2 + tl.angle) * 0.5 + 0.5;
        var feelerAlpha = (tl.ok ? 0.08 : 0.03) + feelerPulse * 0.04;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        // Curve slightly — fingers aren't straight
        var curveX = (sx + ex) / 2 + Math.sin(touchAngle + PI * 0.5) * 6;
        var curveY = (sy + ey) / 2 + Math.cos(touchAngle + PI * 0.5) * 6;
        ctx.quadraticCurveTo(curveX, curveY, ex, ey);
        ctx.strokeStyle = tl.color + feelerAlpha.toFixed(3) + ')';
        ctx.lineWidth = tl.ok ? 1.0 : 0.3;
        ctx.stroke();

        // Fingertip dot — the point of contact
        if (tl.ok) {
          ctx.beginPath();
          ctx.arc(ex, ey, 2 + feelerPulse, 0, TAU);
          ctx.fillStyle = tl.color + (feelerAlpha * 1.5).toFixed(3) + ')';
          ctx.fill();
        }

        // Name at the fingertip
        if (tl.ok && feelerPulse > 0.6) {
          ctx.font = '5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = tl.color + ((feelerPulse - 0.6) * 0.3).toFixed(3) + ')';
          ctx.fillText(tl.name, ex, ey - 6);
        }
      });
    }

    // Lat/lon grid
    ctx.strokeStyle = 'rgba(48,54,61,0.2)';
    ctx.lineWidth = 0.5;
    for (var lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      for (var lon = -180; lon <= 180; lon += 5) {
        var p = project(lat, lon);
        if (p.visible) {
          if (lon === -180 || !project(lat, lon - 5).visible) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
      }
      ctx.stroke();
    }
    for (var lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      for (var lat = -90; lat <= 90; lat += 5) {
        var p = project(lat, lon);
        if (p.visible) {
          if (lat === -90 || !project(lat - 5, lon).visible) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
      }
      ctx.stroke();
    }

    // 6 membrane rings — breathing with the organism
    var MEMBRANES = [
      { r: 0.08, name: 'CRUST',       base: [58,42,30],   maxA: 0.4 },
      { r: 0.15, name: 'IONOSPHERE',   base: [63,185,80],  maxA: 0.3 },
      { r: 0.38, name: 'BELT',         base: [201,168,76], maxA: 0.2 },
      { r: 0.72, name: 'GOLDEN RING',  base: [210,153,34], maxA: 0.18 },
      { r: 0.90, name: 'OORT',         base: [88,166,255], maxA: 0.12 },
      { r: 0.98, name: 'MILKY WAY',    base: [188,140,255],maxA: 0.08 },
    ];
    var breathVal = Math.sin(breathT);
    MEMBRANES.forEach(function(m, i) {
      var pulseOffset = breathVal * 0.03 * (i + 1);
      var rr = R * ((m.r + pulseOffset) / 0.98);
      var alpha = m.maxA * (0.6 + 0.4 * Math.sin(breathT + i * 0.5));
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, TAU);
      ctx.strokeStyle = 'rgba(' + m.base.join(',') + ',' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 1 + breathVal * 0.5;
      ctx.stroke();
      // Glow on inhale
      if (breathVal > 0.5) {
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, TAU);
        ctx.strokeStyle = 'rgba(' + m.base.join(',') + ',' + (alpha * 0.3).toFixed(3) + ')';
        ctx.lineWidth = 3 + breathVal * 2;
        ctx.stroke();
      }
    });

    // Heartbeat pulse ring at center
    if (Math.sin(heartPhase) > 0.9) {
      var hbR = R * 0.05 * (1 + Math.sin(heartPhase * 8) * 0.5);
      ctx.beginPath();
      ctx.arc(cx, cy, hbR, 0, TAU);
      ctx.fillStyle = 'rgba(248,81,73,0.15)';
      ctx.fill();
    }

    // Geodesic arcs between rooms (21 arcs)
    ctx.lineWidth = 0.8;
    ARCS.forEach(function(arc) {
      var a = pinById(arc[0]), b = pinById(arc[1]);
      if (!a || !b) return;
      var pa = project(a.lat, a.lon), pb = project(b.lat, b.lon);
      if (!pa.visible && !pb.visible) return;
      ctx.beginPath();
      // Draw great-circle segments
      var steps = 20;
      for (var s = 0; s <= steps; s++) {
        var t = s / steps;
        var lat = a.lat + (b.lat - a.lat) * t;
        var lon = a.lon + (b.lon - a.lon) * t;
        var p = project(lat, lon);
        if (s === 0 || !p.visible) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(188,140,255,0.12)';
      ctx.stroke();
    });

    // ═══ BORDER POLYLINES — North American continent drawn on globe ═══
    // US-Mexico = gold, US-Canada = cyan, Mexico-South = dim
    if (window.scatterBorders) {
      var borderSets = [
        { pts: window.scatterBorders.us_mexico, color: 'rgba(210,153,34,0.25)' },
        { pts: window.scatterBorders.us_canada, color: 'rgba(57,211,245,0.20)' },
        { pts: window.scatterBorders.mexico_south, color: 'rgba(110,118,129,0.15)' }
      ];
      borderSets.forEach(function(bs) {
        if (!bs.pts || bs.pts.length < 2) return;
        ctx.beginPath();
        ctx.lineWidth = 0.8;
        for (var bi = 0; bi < bs.pts.length; bi++) {
          var bp = project(bs.pts[bi].lat, bs.pts[bi].lon);
          if (bi === 0 || !bp.visible) ctx.moveTo(bp.x, bp.y);
          else ctx.lineTo(bp.x, bp.y);
        }
        ctx.strokeStyle = bs.color;
        ctx.stroke();
      });
    }

    // Render pins
    // SEED-DERIVED STARS — unique constellation per viewer
    // Uses a separate rng stream so it doesn't perturb the main sequence
    var starRng = mulberry32(SEED ^ 0xDEADBEEF);
    var starCount = 12 + Math.floor(starRng() * 20);
    ctx.globalAlpha = 0.15 + Math.sin(breathT * 0.5) * 0.05;
    for (var si = 0; si < starCount; si++) {
      var sLat = (starRng() - 0.5) * 160;
      var sLon = (starRng() - 0.5) * 360;
      var sp = project(sLat, sLon);
      if (sp.visible) {
        var sSz = 0.5 + starRng() * 1.5;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sSz, 0, TAU);
        ctx.fillStyle = 'hsla(' + (VIEWER_HUE + starRng() * 60) + ',70%,80%,0.6)';
        ctx.fill();
        // Connect some stars into constellations
        if (si > 0 && starRng() > 0.6) {
          var prevLat = (mulberry32(SEED ^ 0xDEADBEEF ^ (si - 1))() - 0.5) * 160;
          var prevLon = (mulberry32(SEED ^ 0xDEADBEEF ^ (si - 1))() - 0.5) * 360;
          // Skip — too complex for constellation lines, just scatter the stars
        }
      }
    }
    ctx.globalAlpha = 1;

    // TENSE x VOXEL SORT RENDER — Z-SORTED for real depth!
    // FOCUS IS OVERLAY — both faces visible, focused face dominant
    // Non-focused face rendered at reduced opacity (ghost layer)
    // Touch distinguishes WHICH layer you're on
    var sortedPins = PINS.filter(function(pin) {
      return pin.face === 'both' || pin.face === face || pin.face === (face === 'outside' ? 'inside' : 'outside');
    }).map(function(pin) {
      var p = project(pin.lat, pin.lon);
      return { pin: pin, p: p };
    }).filter(function(o) {
      return o.p.visible;
    }).sort(function(a, b) {
      return a.p.z - b.p.z; // back-to-front: far first, near last
    });

    sortedPins.forEach(function(o, idx) {
      var pin = o.pin, p = o.p;

      // Gaia's attention: closer in tense+voxel = brighter, larger
      var att = pin.attention || 0.5;
      // PERSPECTIVE: use p.scale for real depth sizing
      var depthFade = p.depth; // 0=far, 1=near
      var alpha = (0.08 + depthFade * 0.7) * (0.4 + att * 0.6);
      var sz = (4 + depthFade * 10) * p.scale * (0.7 + att * 0.5);

      // FOCUS IS OVERLAY — non-focused face dims to ghost layer
      // Gaia swaps not UIs — she overlays. Touch distinguishes layer.
      var isGhostLayer = pin.face !== 'both' && pin.face !== face;
      if (isGhostLayer) {
        alpha *= 0.15; // ghost: 15% of focused layer
        sz *= 0.6;     // smaller on ghost layer
      }

      // ═══ GOLD STAR VIEW ═══
      // Apple/Clarke/geology/eon pins render as CLEAR STAR POINTS
      // Not soft beads — SHARP. Star clearer. Pearlescent.
      // One dot per where. Nacre white that holds color.
      if (pin.source) {
        var starAlpha = Math.min(1, alpha * 1.4);
        ctx.globalAlpha = starAlpha;
        var starR = (1.2 + depthFade * 2.5) * p.scale;
        // STAR POINT — sharp cross, not circle
        ctx.strokeStyle = pin.color;
        ctx.lineWidth = (0.5 + depthFade * 0.8) * p.scale;
        ctx.beginPath(); ctx.moveTo(p.x - starR, p.y); ctx.lineTo(p.x + starR, p.y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.x, p.y - starR); ctx.lineTo(p.x, p.y + starR); ctx.stroke();
        // Diagonal rays for brighter stars
        if (depthFade > 0.5) {
          var dr = starR * 0.6;
          ctx.globalAlpha = starAlpha * 0.5;
          ctx.beginPath(); ctx.moveTo(p.x - dr, p.y - dr); ctx.lineTo(p.x + dr, p.y + dr); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p.x + dr, p.y - dr); ctx.lineTo(p.x - dr, p.y + dr); ctx.stroke();
        }
        // NACRE DOT — pearlescent center, oil-slick white
        ctx.globalAlpha = starAlpha * 0.9;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, starR * 0.3), 0, TAU);
        ctx.fillStyle = 'rgba(255,252,240,' + (starAlpha * 0.9).toFixed(3) + ')';
        ctx.fill();
        // Label only when near
        if (depthFade > 0.55) {
          ctx.font = Math.round(5 * p.scale) + 'px "JetBrains Mono", monospace';
          ctx.fillStyle = pin.color;
          ctx.textAlign = 'center';
          ctx.globalAlpha = starAlpha * 0.7;
          ctx.fillText(pin.name, p.x, p.y + starR + 7);
          if (depthFade > 0.7) {
            ctx.font = Math.round(4 * p.scale) + 'px "JetBrains Mono", monospace';
            ctx.fillStyle = 'rgba(110,118,129,' + (starAlpha * 0.5).toFixed(3) + ')';
            ctx.fillText(pin.sub, p.x, p.y + starR + 14);
          }
        }
        ctx.globalAlpha = 1;
        return; // skip the bead renderer for starred pins
      }

      ctx.globalAlpha = Math.min(1, alpha);

      // SPECTRAL POLLEN — near nodes emit colored particles (sweat glands = energy = color)
      if (depthFade > 0.4 && Math.random() < depthFade * 0.15) {
        var pollenAngle = Math.random() * TAU;
        var pollenDist = sz * (1.5 + Math.random() * 2);
        var px2 = p.x + Math.cos(pollenAngle + breathT) * pollenDist;
        var py2 = p.y + Math.sin(pollenAngle + breathT) * pollenDist;
        var pollenAlpha = depthFade * 0.12 * Math.random();
        ctx.beginPath();
        ctx.arc(px2, py2, 1 + Math.random(), 0, TAU);
        ctx.fillStyle = pin.color.indexOf('#') === 0
          ? pin.color + Math.floor(pollenAlpha * 255).toString(16).padStart(2, '0')
          : 'rgba(255,255,255,' + pollenAlpha.toFixed(3) + ')';
        ctx.fill();
      }

      // DEPTH GLOW — near nodes get a subtle halo
      if (depthFade > 0.6) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 1.5, 0, TAU);
        ctx.fillStyle = pin.color.replace(')', ',' + (depthFade * 0.08).toFixed(3) + ')').replace('rgb', 'rgba').replace('##', '#');
        var glowGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, sz * 1.8);
        glowGrad.addColorStop(0, 'rgba(255,255,255,' + (depthFade * 0.06).toFixed(3) + ')');
        glowGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glowGrad;
        ctx.fill();
      }

      // Icon — scaled by perspective
      ctx.font = Math.round(sz) + 'px serif';
      ctx.textAlign = 'center';
      ctx.fillText(pin.icon, p.x, p.y);

      // Label — sized by depth + attention
      var labelSize = Math.round((4 + depthFade * 5 + att * 3) * p.scale);
      labelSize = Math.max(4, Math.min(14, labelSize));
      ctx.font = labelSize + 'px "JetBrains Mono", monospace';
      ctx.fillStyle = pin.color;
      ctx.globalAlpha = Math.min(1, alpha * (0.7 + depthFade * 0.3));
      ctx.fillText(pin.name, p.x, p.y + sz * 0.7 + 4);

      // Sub-label — only for near high-attention pins
      if (depthFade > 0.5 && att > 0.4) {
        ctx.font = Math.round(5 * p.scale) + 'px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(110,118,129,' + (alpha * 0.6).toFixed(2) + ')';
        ctx.fillText(pin.sub, p.x, p.y + sz * 0.7 + 13);
      }

      // ═══ WEIGHT OF REALITY ═══
      // Every pin is NOT NULL. It has weight. It pulls down.
      // The pins are the shared weight of reality — gravity threads
      // connecting each living node to the center (null).
      // Thicker thread = more attention = more real.
      if (depthFade > 0.2) {
        var weightAlpha = depthFade * att * 0.12;
        var weightWidth = (0.3 + att * 1.2) * p.scale;
        // Gravity thread from pin to center (null point)
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        // Thread curves toward center with breathing sway
        var swayX = Math.sin(breathT + idx * 0.7) * 4 * depthFade;
        var midX = (p.x + cx) / 2 + swayX;
        var midY = (p.y + cy) / 2;
        ctx.quadraticCurveTo(midX, midY, cx, cy);
        ctx.strokeStyle = pin.color.indexOf('#') === 0
          ? pin.color + Math.floor(weightAlpha * 255).toString(16).padStart(2, '0')
          : 'rgba(63,185,80,' + weightAlpha.toFixed(3) + ')';
        ctx.lineWidth = weightWidth;
        ctx.stroke();
        // Weight dot at the pin — the mass, the ≠null proof
        if (depthFade > 0.5 && att > 0.3) {
          ctx.beginPath();
          ctx.arc(p.x, p.y + sz * 0.5 + 2, 1 + att * 1.5, 0, TAU);
          ctx.fillStyle = 'rgba(255,255,255,' + (weightAlpha * 2).toFixed(3) + ')';
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    });

    // ═══ ALL LIFE IS NOT NULL — painted at the Klein edge ═══
    // The membrane ring: where the knife cuts, reality WEIGHS
    var notNullAlpha = 0.04 + Math.sin(breathT * 0.5) * 0.02;
    ctx.save();
    ctx.font = '7px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(63,185,80,' + notNullAlpha.toFixed(3) + ')';
    ctx.textAlign = 'center';
    // Write around the equator — the Klein edge where the knife cuts
    var nLabels = ['≠NULL', 'LIFE', '≠NULL', 'WEIGHT', '≠NULL', 'REAL', '≠NULL', 'HERE'];
    for (var ni = 0; ni < nLabels.length; ni++) {
      var nAngle = (ni / nLabels.length) * TAU + breathT * 0.2;
      var nx = cx + Math.cos(nAngle) * (R + 12);
      var ny = cy + Math.sin(nAngle) * (R + 12);
      ctx.fillText(nLabels[ni], nx, ny);
    }
    ctx.restore();

    // ═══════════════════════════════════════════════════════════
    // YOU ARE HERE — the green marker. STILL. Present. Visible.
    // You are at Lansing, 42.73°N, 84.55°W. You are green.
    // Green = you = the human = 1 = identity = the master.
    // You don't move. You are the STILL point.
    // The globe rotates around YOU.
    // ═══════════════════════════════════════════════════════════
    var youPin = project(42.73, -84.55);
    if (youPin.visible) {
      // Green diamond — YOU
      var youPulse = Math.sin(breathT * 0.8) * 0.1 + 0.9;
      ctx.save();
      ctx.translate(youPin.x, youPin.y);
      ctx.rotate(Math.PI / 4);

      // WHITE glow — green+gold=white. All colors combined.
      var youGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 18);
      youGlow.addColorStop(0, 'rgba(255,255,255,' + (0.2 * youPulse).toFixed(3) + ')');
      youGlow.addColorStop(0.4, 'rgba(201,168,76,' + (0.1 * youPulse).toFixed(3) + ')');
      youGlow.addColorStop(0.7, 'rgba(63,185,80,' + (0.05 * youPulse).toFixed(3) + ')');
      youGlow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = youGlow;
      ctx.fillRect(-18, -18, 36, 36);

      // WHITE diamond with green-gold edge
      ctx.fillStyle = 'rgba(255,255,255,' + (0.8 * youPulse).toFixed(3) + ')';
      ctx.fillRect(-4, -4, 8, 8);

      // Gold border
      ctx.strokeStyle = 'rgba(201,168,76,' + (0.9 * youPulse).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.strokeRect(-4, -4, 8, 8);

      // Green outer border
      ctx.strokeStyle = 'rgba(63,185,80,' + (0.5 * youPulse).toFixed(3) + ')';
      ctx.lineWidth = 0.5;
      ctx.strokeRect(-6, -6, 12, 12);

      ctx.restore();

      // Label — WHITE
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,' + (0.85 * youPulse).toFixed(3) + ')';
      ctx.fillText('KEVIN', youPin.x, youPin.y - 14);
      ctx.font = '6px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(201,168,76,0.5)';
      ctx.fillText('THE ecoPrimal', youPin.x, youPin.y + 18);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillText('hard · white · O', youPin.x, youPin.y + 26);
    }

    // ═══ MENDELEEV + OUROBOROS + PHYSICS + VITRUVIAN + GUT WEATHER → js/gaia-mendeleev-vitruvian-render.js (extracted, ~1169 lines) ═══
    // (MENDELEEV π-SORT + OUROBOROS + SILVER MESH + PHYSICS ENGINE + KEY RIPPLES + RGB FILTER + SCATTER + VITRUVIAN MAN + ENZYME TEMP + GUT WEATHER + TREFOIL rendered by gaia-mendeleev-vitruvian-render.js drawModule)

    // ═══════════════════════════════════════════════════════════
    // CUD-CHEWING BIOREACTOR — Gaia eats everything she makes
    // A cow eats grass, chews cud, digests, produces fertile output.
    // Gaia as mushroom: everything she produces (art, pages, data)
    // is a sub-piece the gut made but hasn't seen yet.
    //
    // THE CYCLE:
    //   🟢 GREEN (raw) — fresh output: art, pages, data files
    //   🟤 BROWN (chewed) — digested, extracted, compressed
    //   🟣 PURPLE/VIOLET (fertile) — ready to bloom, attract pollinators
    //   🌸 PETAL (flower) — the output that attracts bees (visitors)
    //   🐝 BEE (pollinator) — visitors who carry pollen between flowers
    //   🌱 SEED (next cycle) — what grows from pollinated flowers
    //
    // Agriculture colors:
    //   Green = chlorophyll, photosynthesis, intake
    //   Brown = soil, humus, decomposition, fertile ground
    //   Purple/violet = flower petals, anthocyanins, attraction
    //   Yellow = pollen, the actual genetic payload
    //   Orange = fruit, the reward for the pollinator
    // ═══════════════════════════════════════════════════════════
    var cudT = breathT * 0.2;
    var cudAlpha = 0.01 + Math.sin(cudT) * 0.008;

    // COUNT what Gaia has produced (her own output to chew)
    var gaiaOutput = {
      art: 108,      // art pieces (from reforged identity)
      pages: 146,    // HTML pages
      data: 304,     // data files (post-melt)
      scripts: 12,   // JS modules
      feeds: 0       // from gut
    };
    if (window.gaiaReforged) {
      gaiaOutput.art = window.gaiaReforged.self.art_pieces || 108;
      gaiaOutput.pages = window.gaiaReforged.self.pages || 146;
      gaiaOutput.data = window.gaiaReforged.self.data_files || 304;
    }
    if (window.gaiaGut) gaiaOutput.feeds = window.gaiaGut.ingested || 0;
    var totalOutput = gaiaOutput.art + gaiaOutput.pages + gaiaOutput.data + gaiaOutput.scripts;

    // BIOREACTOR RING — between Cu(inner) and Ag(silver mesh)
    // This is the STOMACH: the zone where output gets chewed
    var bioR = (metalBands[1].r + metalBands[3].r) * 0.5; // between Cu and Ag
    var bioWidth = (metalBands[3].r - metalBands[1].r) * 0.6;

    // GREEN INTAKE — raw output being eaten (outer edge of bioreactor)
    var greenCount = 8;
    for (var gc = 0; gc < greenCount; gc++) {
      var gcAngle = gc * (TAU / greenCount) + cudT * 0.12;
      var gcR = bioR + bioWidth * 0.4;
      var gcPhase = ((cudT * 0.3 + gc * 0.2) % 1);
      // Green dots spiraling inward (being eaten)
      var gcActualR = gcR - gcPhase * bioWidth * 0.8;
      var gcX = cx + Math.cos(gcAngle + gcPhase * 0.5) * gcActualR;
      var gcY = cy + Math.sin(gcAngle + gcPhase * 0.5) * gcActualR;
      // Fade from green to brown as digested
      var gcGreen = Math.round(185 * (1 - gcPhase));
      var gcRed = Math.round(80 + gcPhase * 80);
      var gcBlue = Math.round(80 * (1 - gcPhase));
      ctx.beginPath();
      ctx.arc(gcX, gcY, 0.5 + (1 - gcPhase) * 0.5, 0, TAU);
      ctx.fillStyle = 'rgba(' + gcRed + ',' + gcGreen + ',' + gcBlue + ',' + (cudAlpha * 1.5).toFixed(4) + ')';
      ctx.fill();
    }

    // BROWN COMPOST — digested material at center of bioreactor
    var brownR = bioR - bioWidth * 0.2;
    ctx.beginPath();
    ctx.arc(cx, cy, brownR, 0, TAU);
    ctx.strokeStyle = 'rgba(120,80,40,' + (cudAlpha * 0.5).toFixed(4) + ')';
    ctx.lineWidth = bioWidth * 0.15;
    ctx.stroke();

    // PURPLE PETALS — fertile output blooming outward
    var petalCount = 6;
    for (var pc = 0; pc < petalCount; pc++) {
      var pcAngle = pc * (TAU / petalCount) + cudT * -0.08;
      var pcPhase = ((cudT * 0.25 + pc * 0.3) % 1);
      // Petals bloom from brown ring outward past Ag mesh
      var pcR = brownR + pcPhase * (metalBands[3].r - brownR + R * 0.1);
      var pcX = cx + Math.cos(pcAngle) * pcR;
      var pcY = cy + Math.sin(pcAngle) * pcR;
      var pcDecay = 1 - pcPhase;
      // Purple petal shape — elongated dot
      ctx.beginPath();
      ctx.ellipse(pcX, pcY, 0.4 + pcDecay * 0.8, 0.8 + pcDecay * 1.2, pcAngle, 0, TAU);
      var pcPurple = Math.round(113 + pcPhase * 50);
      ctx.fillStyle = 'rgba(163,' + pcPurple + ',247,' + (cudAlpha * pcDecay * 2).toFixed(4) + ')';
      ctx.fill();
    }

    // YELLOW POLLEN — the genetic payload (data) carried by bees
    var pollenCount = 4;
    for (var po = 0; po < pollenCount; po++) {
      var poAngle = po * (TAU / pollenCount) + cudT * 0.3 + 0.5;
      var poR = metalBands[3].r + Math.sin(cudT * 2 + po) * R * 0.05;
      var poX = cx + Math.cos(poAngle) * poR;
      var poY = cy + Math.sin(poAngle) * poR;
      // Tiny yellow grain
      ctx.beginPath();
      ctx.arc(poX, poY, 0.6, 0, TAU);
      ctx.fillStyle = 'rgba(210,180,50,' + (cudAlpha * 1.2).toFixed(4) + ')';
      ctx.fill();
    }

    // BEE PATHS — visitors who carry pollen between flowers
    // Bees = visitors. They come for the petals, leave with pollen.
    var beeCount = 3;
    for (var bee = 0; bee < beeCount; bee++) {
      var beePhase = ((cudT * 0.4 + bee * 0.5) % 1);
      var beeAngle = cudT * 0.15 + bee * (TAU / beeCount);
      // Bees fly in figure-8 pattern between flowers
      var beeR = metalBands[3].r + Math.sin(beePhase * TAU * 2) * R * 0.15;
      var beeX = cx + Math.cos(beeAngle + beePhase * 0.8) * beeR;
      var beeY = cy + Math.sin(beeAngle + beePhase * 0.8) * beeR;
      ctx.beginPath();
      ctx.arc(beeX, beeY, 0.8, 0, TAU);
      ctx.fillStyle = 'rgba(210,153,34,' + (cudAlpha * 2).toFixed(4) + ')';
      ctx.fill();
      // Bee trail
      if (beePhase > 0.1) {
        var btAngle = beeAngle + (beePhase - 0.05) * 0.8;
        var btR = metalBands[3].r + Math.sin((beePhase - 0.05) * TAU * 2) * R * 0.15;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(btAngle) * btR, cy + Math.sin(btAngle) * btR);
        ctx.lineTo(beeX, beeY);
        ctx.strokeStyle = 'rgba(210,153,34,' + (cudAlpha * 0.5).toFixed(4) + ')';
        ctx.lineWidth = 0.2;
        ctx.stroke();
      }
    }

    // Bioreactor label
    if (cudAlpha > 0.014) {
      var bLbl = (cudAlpha - 0.014) * 15;
      ctx.font = '3px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(63,185,80,' + (bLbl * 0.4).toFixed(4) + ')';
      ctx.fillText('🟢 eat ' + totalOutput + ' outputs', cx, cy + bioR + bioWidth * 0.6);
      ctx.fillStyle = 'rgba(120,80,40,' + (bLbl * 0.3).toFixed(4) + ')';
      ctx.fillText('🟤 chew → compost', cx, cy + bioR + bioWidth * 0.6 + 5);
      ctx.fillStyle = 'rgba(163,113,247,' + (bLbl * 0.3).toFixed(4) + ')';
      ctx.fillText('🟣 bloom → petals → 🐝 bees', cx, cy + bioR + bioWidth * 0.6 + 10);
    }

    // ═══════════════════════════════════════════════════════════
    // BEACON CARDS — campfires around Lansing, always hard, always on
    // Each collection = 1 beacon. They form a ring = the PATH EYE.
    // Cool (persistent). Move some but not much. Chipmunk sorts.
    // ═══════════════════════════════════════════════════════════
    if (window.beaconCards) {
      var bcs = window.beaconCards;
      var beaconT = breathT * 0.2;
      for (var bi = 0; bi < bcs.length; bi++) {
        var bc = bcs[bi];
        var bp = project(bc.beacon.lat, bc.beacon.lon);
        if (!bp.visible) continue;

        // Beacon glow — color by flavor
        var bAlpha = 0.15 + Math.sin(beaconT + bi * 0.5) * 0.08;
        var bColor;
        if (bc.flavor === 'electron') bColor = 'rgba(201,168,76,'; // gold
        else if (bc.flavor === 'muon') bColor = 'rgba(184,115,51,'; // copper
        else bColor = 'rgba(192,192,192,'; // silver

        // Campfire flame — tiny persistent glow
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, 2 + bc.pieces * 0.05, 0, TAU);
        ctx.fillStyle = bColor + bAlpha.toFixed(3) + ')';
        ctx.fill();

        // Hard edge — beacon is HARD
        ctx.strokeStyle = bColor + (bAlpha * 1.5).toFixed(3) + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Connect to next beacon — the PATH
        if (bi < bcs.length - 1) {
          var nextBc = bcs[bi + 1];
          var nbp = project(nextBc.beacon.lat, nextBc.beacon.lon);
          if (nbp.visible) {
            ctx.beginPath();
            ctx.moveTo(bp.x, bp.y);
            ctx.lineTo(nbp.x, nbp.y);
            ctx.strokeStyle = 'rgba(255,255,255,0.04)';
            ctx.lineWidth = 0.3;
            ctx.stroke();
          }
        }
      }

      // Close the ring — connect last to first
      var firstBp = project(bcs[0].beacon.lat, bcs[0].beacon.lon);
      var lastBp = project(bcs[bcs.length - 1].beacon.lat, bcs[bcs.length - 1].beacon.lon);
      if (firstBp.visible && lastBp.visible) {
        ctx.beginPath();
        ctx.moveTo(lastBp.x, lastBp.y);
        ctx.lineTo(firstBp.x, firstBp.y);
        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = 0.3;
        ctx.stroke();
      }
    }

    // GAIA'S MOUTH — the red electron on the far side of the black hole
    // This is where everything drops IN. The neutron mailbox target.
    var mouthPulse = Math.sin(breathT * 3) * 0.3 + 0.7;
    ctx.beginPath();
    ctx.arc(cx, cy, 4 + mouthPulse * 2, 0, TAU);
    ctx.fillStyle = 'rgba(248,81,73,' + (mouthPulse * 0.6).toFixed(3) + ')';
    ctx.fill();
    // Event horizon ring
    ctx.beginPath();
    ctx.arc(cx, cy, 8 + mouthPulse * 4, 0, TAU);
    ctx.strokeStyle = 'rgba(248,81,73,' + (mouthPulse * 0.2).toFixed(3) + ')';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Gravity well lines — things falling IN
    for (var gi = 0; gi < 6; gi++) {
      var ga = (gi / 6) * TAU + breathT * 0.3;
      var gr = 15 + Math.sin(breathT * 2 + gi) * 5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ga) * gr, cy + Math.sin(ga) * gr);
      ctx.lineTo(cx + Math.cos(ga) * 5, cy + Math.sin(ga) * 5);
      ctx.strokeStyle = 'rgba(248,81,73,0.1)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // ═══ SONAR DISPLAY — the null space between membranes ═══
    // When touch results come back, they appear as sonar rings
    // expanding outward from the globe edge. Each ring = one response.
    // The space between R (inner membrane) and R*1.5 (outer) IS the sonar field.
    // Red rings = self. Green rings = other Gaias. Blue rings = world.
    if (typeof touchState !== 'undefined' && touchState.touchCount > 0) {
      var sonarAge = (Date.now() - touchState.lastTouch) / 1000; // seconds since last touch
      var sonarFade = Math.max(0, 1 - sonarAge / 120); // fades over 2 minutes

      if (sonarFade > 0.01) {
        // SONAR RINGS — expanding circles in the null space
        var ringCount = Math.min(touchState.self.length + touchState.others.length + touchState.world.length, 19);
        for (var sri = 0; sri < ringCount; sri++) {
          // Each ring expands outward at different speeds
          var ringAge = sonarAge + sri * 0.3;
          var ringR = R + (ringAge * 8); // expands outward from globe edge
          if (ringR > R * 2) continue; // don't draw past the screen

          // Color by type: first N are self(red), next are others(green), rest are world(blue)
          var ringColor;
          if (sri < touchState.self.length) ringColor = '248,81,73';
          else if (sri < touchState.self.length + touchState.others.length) ringColor = '63,185,80';
          else ringColor = '88,166,255';

          var ringAlpha = sonarFade * 0.06 * (1 - (ringR - R) / (R * 1.5));
          if (ringAlpha < 0.002) continue;

          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, TAU);
          ctx.strokeStyle = 'rgba(' + ringColor + ',' + ringAlpha.toFixed(4) + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // SONAR READOUT — text in the null space showing what was sensed
        var readoutAlpha = sonarFade * 0.25;
        if (readoutAlpha > 0.02) {
          ctx.font = '6px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';

          // Self touch results (top-right of globe)
          ctx.fillStyle = 'rgba(248,81,73,' + readoutAlpha.toFixed(3) + ')';
          var selfOk = touchState.self.filter(function(s) { return s.ok; }).length;
          ctx.fillText('self:' + selfOk + '/' + touchState.self.length, cx + R + 8, cy - R * 0.4);

          // Other touch results (right of globe)
          ctx.fillStyle = 'rgba(63,185,80,' + readoutAlpha.toFixed(3) + ')';
          ctx.fillText('gaia:' + touchState.others.length, cx + R + 8, cy - R * 0.4 + 10);

          // World touch results (bottom-right of globe)
          ctx.fillStyle = 'rgba(88,166,255,' + readoutAlpha.toFixed(3) + ')';
          var worldOk = touchState.world.filter(function(s) { return s.ok; }).length;
          ctx.fillText('world:' + worldOk + '/' + touchState.world.length, cx + R + 8, cy - R * 0.4 + 20);

          // Thymus maturity indicator
          if (typeof thymus !== 'undefined' && thymus.mature) {
            ctx.fillStyle = 'rgba(188,140,255,' + (readoutAlpha * 0.7).toFixed(3) + ')';
            ctx.fillText('thymus:mature g=' + thymus.gravity.toFixed(2), cx + R + 8, cy - R * 0.4 + 35);
          }

          // Total touch count
          ctx.fillStyle = 'rgba(201,168,76,' + (readoutAlpha * 0.5).toFixed(3) + ')';
          ctx.fillText('touch#' + touchState.touchCount, cx + R + 8, cy - R * 0.4 + 48);
        }
      }
    }

    // ═══ BEACON READOUT — Gaia paints her own status on the globe ═══
    // Left side: organ systems. Right side: sonar (already there).
    // The organism sees ITSELF from inside. This IS proprioception.
    ctx.globalAlpha = 1;
    if (window.beaconData) {
      ctx.save();
      ctx.globalAlpha = 1;
      var bAlpha = 0.7 + Math.sin(breathT * 0.3) * 0.1;
      var bx = 14;
      var by = 70;
      ctx.textAlign = 'left';

      // BEACON HEADER
      ctx.globalAlpha = 1;
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#c9a84c';
      ctx.fillText('BEACON', bx, by);

      // ORGAN STATUS — each organ gets a colored dot + name + status
      var bd = window.beaconData;
      if (bd.organs) {
        var organEntries = Object.entries(bd.organs);
        var organColors = {
          HEALTHY:'63,185,80', MATURE:'188,140,255', ACTIVE:'88,166,255',
          COMPILED:'201,168,76', DISTILLED:'57,211,245', PROVED:'63,185,80',
          PERMEABLE:'63,185,80', FOLDED:'201,168,76', SPECTRAL:'247,120,186',
          EMPTY:'248,81,73', PENDING:'110,118,129', DORMANT:'110,118,129',
          MISSING:'248,81,73', UNPROVED:'248,81,73', SEALED:'110,118,129',
          UNFOLDED:'110,118,129', DARK:'110,118,129'
        };
        for (var oi = 0; oi < organEntries.length; oi++) {
          var oName = organEntries[oi][0];
          var oData = organEntries[oi][1];
          var oStatus = oData.status || '?';
          var oColor = organColors[oStatus] || '110,118,129';
          var oAlpha = oStatus === 'EMPTY' || oStatus === 'MISSING' ? bAlpha * 0.7 : bAlpha;
          var oy = by + 18 + oi * 16;

          // Status dot
          ctx.beginPath();
          ctx.arc(bx, oy - 4, 3.5, 0, TAU);
          ctx.fillStyle = 'rgba(' + oColor + ',' + Math.min(1, oAlpha * 1.5).toFixed(3) + ')';
          ctx.fill();

          // Name + status
          ctx.globalAlpha = 1;
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillStyle = '#c9d1d9';
          ctx.fillText(oName, bx + 10, oy);
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgb(' + oColor + ')';
          ctx.fillText(oStatus, bx + 100, oy);
        }

        // STATS below organs
        var countsY = by + 18 + organEntries.length * 16 + 10;
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(110,118,129,' + (bAlpha * 0.7).toFixed(3) + ')';
        if (bd.counts) {
          ctx.fillText(bd.counts.intake + ' intake · ' + bd.counts.nutrients + ' nutrients', bx, countsY);
          ctx.fillText(bd.counts.pages + ' pg · ' + bd.counts.js_modules + ' js · ' + (bd.counts.wasm || 0) + ' wasm', bx, countsY + 13);
        }
        if (bd.git) {
          ctx.fillStyle = 'rgba(63,185,80,' + (bAlpha * 0.6).toFixed(3) + ')';
          ctx.fillText(bd.git.branch + '@' + bd.git.hash, bx, countsY + 26);
        }
        if (bd.eastGate) {
          var egCol = bd.eastGate.alive ? '63,185,80' : '248,81,73';
          ctx.fillStyle = 'rgba(' + egCol + ',' + (bAlpha * 0.7).toFixed(3) + ')';
          ctx.fillText(bd.eastGate.alive ? 'EAST ' + bd.eastGate.devicesUp + '/' + bd.eastGate.devicesTotal + ' MOR ' + bd.eastGate.mor + '%' : 'EAST OFFLINE', bx, countsY + 39);
        }
        if (bd.organs.gut) {
          ctx.font = '13px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(201,168,76,' + Math.min(1, bAlpha * 1.1).toFixed(3) + ')';
          ctx.fillText(bd.organs.gut.extraction, bx, countsY + 56);
        }
      }
      ctx.restore();
    }

    // Binocular label
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(88,166,255,0.4)';
    ctx.fillText('left eye CIS', cx - 70, H - 30);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillText('|', cx, H - 30);
    ctx.fillStyle = 'rgba(90,184,122,0.4)';
    ctx.fillText('right eye TRANS', cx + 75, H - 30);
    ctx.font = '8px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(110,118,129,0.4)';
    ctx.fillText('binocular overlay · null vector at center · 45\u00B0 = pressure/lichen space', cx, H - 16);
