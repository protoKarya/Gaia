/**
 * chipmunk-bigband-ga.js
 * Rapping Chipmunk & The Sovereign Big Band — Core HUD Entry Engine
 *
 * 1. West-Coast Bounce + 6-VPS Big Band Web Audio Synthesizer (zero external deps)
 * 2. Real-time Genetic Algorithm Chromosome Sorter (music + lyric rhyme/cadence fitness)
 * 3. Beat & Breath Monotonic RFC 4226 HOTP Regenerator (CSPRNG + HKDF-SHA256 whitened; NO wall-clock TOTP)
 */
(function (global) {
  'use strict';

  var C2_HZ = 65.40639;
  var BOUNCE_SEMITONES = [0, 2, 3, 5, 7, 8, 10, 12]; // C minor bounce + octave

  var DEFAULT_CHAIRS = [
    { id: 'northgate-hud', chair: 'Lead Rapping Chipmunk', provider: 'NorthGate HUD', icon: '🐿️', color: '#56d364', duty: 'Membrane sort & GA conductor', stem: '/audio/tracks/track-02-self_chipmunk.wav' },
    { id: 'hetzner-chipmunk', chair: 'West-Coast 808 Bass', provider: 'Hetzner VPS', icon: '🎸', color: '#ff8844', duty: 'WireGuard heartbeat & 808 glide', stem: '/audio/tracks/track-04-bass_beardog.wav' },
    { id: 'digitalocean-chipmunk', chair: 'Big Band Brass', provider: 'DigitalOcean VPS', icon: '🎺', color: '#f0c648', duty: 'Edge scrub & horn stabs', stem: '/audio/tracks/track-00-hype_man.wav' },
    { id: 'vultr-chipmunk', chair: 'Songbird π-Harmony', provider: 'Vultr VPS', icon: '🐦', color: '#bc8cff', duty: 'SweetGrass braid & π-fifths', stem: '/audio/tracks/track-03-harmony_songbird.wav' },
    { id: 'ovh-chipmunk', chair: 'Bounce Claps & Kit', provider: 'OVHcloud VPS', icon: '🥁', color: '#39d3f5', duty: 'Replay guard & 2-and-4 clap', stem: '/audio/tracks/track-05-chorus.wav' },
    { id: 'gaia-lung-core', chair: 'Willis Breath Pad', provider: 'Blind Librarian', icon: '🫀', color: '#f778ba', duty: 'riboCipher & breath OTP gate', stem: '/audio/tracks/track-06-background_willis_hum.wav' }
  ];

  var DEFAULT_LYRIC_POOL = [
    { text: "Keys in the blind vault, cloud can't see the lock", rhyme: 'lock', syllables: 11 },
    { text: 'Chipmunks on the VPS, Big Band on the clock', rhyme: 'lock', syllables: 11 },
    { text: 'Passkey and BearDog, guard every block', rhyme: 'lock', syllables: 10 },
    { text: 'Plaintext never lands, solid as a rock', rhyme: 'lock', syllables: 10 },
    { text: 'Beats and breaths turn keys, throw away the time', rhyme: 'pulse', syllables: 10 },
    { text: 'Every lung inhale mints a fresh prime', rhyme: 'pulse', syllables: 10 },
    { text: 'Heartbeat steps the counter, sovereign by design', rhyme: 'pulse', syllables: 11 },
    { text: 'No NTP drift, pulse is on the line', rhyme: 'pulse', syllables: 10 },
    { text: 'RiboCipher sealed, zero bytes in the clear', rhyme: 'clear', syllables: 11 },
    { text: 'Hetzner to Vultr, brass section in your ear', rhyme: 'clear', syllables: 11 },
    { text: 'Songbird carries ciphertext far and near', rhyme: 'clear', syllables: 10 },
    { text: 'Cloud rent-seekers panic when the chipmunk steers', rhyme: 'clear', syllables: 11 },
    { text: 'They rent their whole mind — nah, they not like us', rhyme: 'band', syllables: 10 },
    { text: 'Six sovereign stewards riding on the Big Band bus', rhyme: 'band', syllables: 12 },
    { text: 'Genetic sort picks the cleanest chorus truss', rhyme: 'band', syllables: 11 },
    { text: 'Anti-secret shining, zero cloud to trust', rhyme: 'band', syllables: 10 }
  ];

  function csprngU32() {
    var buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] >>> 0;
  }

  function popcount16(x) {
    x = x & 0xffff;
    var c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  }

  function degreeToHz(deg) {
    var semi = BOUNCE_SEMITONES[deg & 7] || 0;
    return +(C2_HZ * Math.pow(2, semi / 12)).toFixed(2);
  }

  function randomChromosome(lyricPool) {
    var nLyrics = lyricPool.length;
    var bass = [];
    for (var i = 0; i < 8; i++) bass.push(csprngU32() & 7);
    return {
      id: (csprngU32() & 0xfffff).toString(16).padStart(5, '0'),
      kickMask: csprngU32() & 0xffff,
      clapMask: csprngU32() & 0xffff,
      brassMask: csprngU32() & 0xffff,
      bassDegrees: bass,
      lyricIdx: [
        csprngU32() % nLyrics,
        csprngU32() % nLyrics,
        csprngU32() % nLyrics,
        csprngU32() % nLyrics
      ],
      voicesMask: 0x21 | (csprngU32() & 0x3f),
      bpm: 96 + (csprngU32() % 17),
      fitness: 0
    };
  }

  function scoreChromosome(ch, lyricPool) {
    var score = 0;
    var backbeat = (1 << 4) | (1 << 12);
    if ((ch.clapMask & backbeat) === backbeat) score += 220;
    var extraClaps = popcount16(ch.clapMask & ~backbeat);
    if (extraClaps <= 2) score += 60;
    else score -= extraClaps * 12;

    if (ch.kickMask & 1) score += 120;
    if (ch.kickMask & ((1 << 3) | (1 << 6) | (1 << 10))) score += 90;
    var kicks = popcount16(ch.kickMask);
    if (kicks >= 4 && kicks <= 7) score += 80;
    else score -= Math.abs(kicks - 5) * 14;

    if (ch.bassDegrees[0] === 0) score += 90;
    var octaves = 0;
    var distinct = {};
    for (var i = 0; i < 8; i++) {
      if (ch.bassDegrees[i] === 7) octaves++;
      distinct[ch.bassDegrees[i]] = true;
    }
    if (octaves >= 1 && octaves <= 3) score += 65;
    if (Object.keys(distinct).length >= 3) score += 50;

    var brassHits = popcount16(ch.brassMask);
    if (brassHits >= 2 && brassHits <= 5) score += 70;
    if ((ch.brassMask & ((1 << 7) | (1 << 14) | (1 << 15))) !== 0) score += 55;

    var lines = ch.lyricIdx.map(function (idx) { return lyricPool[idx % lyricPool.length]; });
    var seen = {};
    lines.forEach(function (l, k) {
      seen[ch.lyricIdx[k]] = true;
      if (l.syllables >= 9 && l.syllables <= 12) score += 25;
    });
    if (Object.keys(seen).length === 4) score += 90;
    var aabb = lines[0].rhyme === lines[1].rhyme && lines[2].rhyme === lines[3].rhyme;
    var abab = lines[0].rhyme === lines[2].rhyme && lines[1].rhyme === lines[3].rhyme;
    if (aabb || abab) score += 140;

    score += popcount16(ch.voicesMask & 0x3f) * 18;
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
    var pool = (lyricPool && lyricPool.length >= 4) ? lyricPool : DEFAULT_LYRIC_POOL;
    var popSize = 16;
    var generation = 0;
    var population = [];
    for (var i = 0; i < popSize; i++) {
      var c = randomChromosome(pool);
      c.fitness = scoreChromosome(c, pool);
      population.push(c);
    }
    population.sort(function (a, b) { return b.fitness - a.fitness; });

    function tournamentPick() {
      var best = population[csprngU32() % population.length];
      for (var k = 0; k < 2; k++) {
        var cand = population[csprngU32() % population.length];
        if (cand.fitness > best.fitness) best = cand;
      }
      return best;
    }

    function stepGeneration() {
      population.forEach(function (c) { c.fitness = scoreChromosome(c, pool); });
      population.sort(function (a, b) { return b.fitness - a.fitness; });
      var next = [cloneChromosome(population[0]), cloneChromosome(population[1])];

      while (next.length < popSize) {
        var p1 = tournamentPick();
        var p2 = tournamentPick();
        var split = csprngU32() & 0xffff;
        var child = {
          id: (csprngU32() & 0xfffff).toString(16).padStart(5, '0'),
          kickMask: (p1.kickMask & split) | (p2.kickMask & (~split & 0xffff)),
          clapMask: (p1.clapMask & split) | (p2.clapMask & (~split & 0xffff)),
          brassMask: (p1.brassMask & split) | (p2.brassMask & (~split & 0xffff)),
          bassDegrees: [
            p1.bassDegrees[0], p1.bassDegrees[1], p1.bassDegrees[2], p1.bassDegrees[3],
            p2.bassDegrees[4], p2.bassDegrees[5], p2.bassDegrees[6], p2.bassDegrees[7]
          ],
          lyricIdx: [p1.lyricIdx[0], p1.lyricIdx[1], p2.lyricIdx[2], p2.lyricIdx[3]],
          voicesMask: (p1.voicesMask | p2.voicesMask) & 0x3f,
          bpm: (csprngU32() & 1) ? p1.bpm : p2.bpm,
          fitness: 0
        };
        var mut = csprngU32();
        if ((mut & 3) === 0) child.kickMask ^= (1 << ((mut >>> 4) & 15));
        if (((mut >>> 8) & 3) === 0) child.clapMask ^= (1 << ((mut >>> 12) & 15));
        if (((mut >>> 16) & 3) === 0) child.brassMask ^= (1 << ((mut >>> 20) & 15));
        if (((mut >>> 24) & 3) === 0) {
          child.bassDegrees[(mut >>> 26) & 7] = csprngU32() & 7;
        }
        if ((csprngU32() & 3) === 0) {
          child.lyricIdx[csprngU32() & 3] = csprngU32() % pool.length;
        }
        child.voicesMask |= 0x21;
        if ((csprngU32() & 3) === 0) {
          child.voicesMask |= (1 << (csprngU32() % 6));
        }
        child.fitness = scoreChromosome(child, pool);
        next.push(child);
      }

      next.sort(function (a, b) { return b.fitness - a.fitness; });
      population = next;
      generation += 1;
      return snapshot();
    }

    function snapshot() {
      var winner = population[0];
      return {
        generation: generation,
        winner: winner,
        topFitness: winner.fitness,
        medianFitness: population[population.length >> 1].fitness,
        leaderboard: population.slice(0, 5),
        lyrics: winner.lyricIdx.map(function (idx) { return pool[idx % pool.length]; }),
        bassHz: winner.bassDegrees.map(degreeToHz)
      };
    }

    for (var g = 0; g < 6; g++) stepGeneration();

    return {
      stepGeneration: stepGeneration,
      snapshot: snapshot
    };
  }

  function createBeatBreathHotpEngine() {
    var ikm = new Uint8Array(32);
    var salt = new Uint8Array(32);
    crypto.getRandomValues(ikm);
    crypto.getRandomValues(salt);

    var BEATS_PER_STEP = 16;
    var BREATHS_PER_STEP = 4;
    var lastStep = -1;
    var currentCode = '------';
    var currentSeedFingerprint = 'whitening...';

    function epochStep(totalBeats, totalBreaths) {
      return Math.floor(totalBeats / BEATS_PER_STEP) + Math.floor(totalBreaths / BREATHS_PER_STEP);
    }

    async function deriveWhitenedHotpKey(auxText) {
      var enc = new TextEncoder();
      var baseKey = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
      var infoBytes = enc.encode('gaia.chipmunk-bigband.hotp-seed.v1|' + auxText);
      var bits = await crypto.subtle.deriveBits(
        { name: 'HKDF', hash: 'SHA-256', salt: salt, info: infoBytes },
        baseKey,
        160
      );
      return new Uint8Array(bits);
    }

    async function computeRfc4226Hotp(secretBytes, counter) {
      var counterBuf = new ArrayBuffer(8);
      var view = new DataView(counterBuf);
      var hi = Math.floor(counter / 0x100000000);
      var lo = counter >>> 0;
      view.setUint32(0, hi, false);
      view.setUint32(4, lo, false);

      var hmacKey = await crypto.subtle.importKey(
        'raw',
        secretBytes,
        { name: 'HMAC', hash: 'SHA-1' },
        false,
        ['sign']
      );
      var mac = new Uint8Array(await crypto.subtle.sign('HMAC', hmacKey, new Uint8Array(counterBuf)));
      var offset = mac[19] & 0x0f;
      var binCode =
        ((mac[offset] & 0x7f) << 24) |
        ((mac[offset + 1] & 0xff) << 16) |
        ((mac[offset + 2] & 0xff) << 8) |
        (mac[offset + 3] & 0xff);
      var otp = (binCode >>> 0) % 1000000;
      return String(otp).padStart(6, '0');
    }

    async function updateForPulse(totalBeats, totalBreaths, arrangementId, forceReseed) {
      if (forceReseed) {
        crypto.getRandomValues(ikm);
        crypto.getRandomValues(salt);
        lastStep = -1;
      }
      var step = epochStep(totalBeats, totalBreaths);
      if (step !== lastStep || currentCode === '------') {
        lastStep = step;
        var secret = await deriveWhitenedHotpKey(arrangementId || 'genesis');
        currentCode = await computeRfc4226Hotp(secret, step);
        currentSeedFingerprint = Array.from(secret.slice(0, 4))
          .map(function (b) { return b.toString(16).padStart(2, '0'); })
          .join('');
      }
      var beatsIntoStep = totalBeats % BEATS_PER_STEP;
      var breathsIntoStep = totalBreaths % BREATHS_PER_STEP;
      return {
        code: currentCode,
        step: step,
        totalBeats: totalBeats,
        totalBreaths: totalBreaths,
        beatsUntilNext: BEATS_PER_STEP - beatsIntoStep,
        breathsUntilNext: BREATHS_PER_STEP - breathsIntoStep,
        fingerprint: currentSeedFingerprint
      };
    }

    return {
      epochStep: epochStep,
      updateForPulse: updateForPulse
    };
  }


  global.__GaiaChipCore = {
    DEFAULT_CHAIRS: DEFAULT_CHAIRS,
    DEFAULT_LYRIC_POOL: DEFAULT_LYRIC_POOL,
    degreeToHz: degreeToHz,
    createGeneticBandSorter: createGeneticBandSorter,
    createBeatBreathHotpEngine: createBeatBreathHotpEngine
  };
})(window);
