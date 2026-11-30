// redox/bounty-board.js — Dual Totality far side. Public walk board. No save, no Lo-Fi. (<100L)
(function () {
  if (window.GaiaBounty) return;
  const TASKS = [
    ['lock', '1. One rock. Does the large body stay while the sun walks?'],
    ['venge', '2. The Venge by day, then by night'],
    ['leviathan', '3. Leviathan Coast, the living great beasts'],
    ['fog', '4. Fog Islands, then the open sea'],
    ['sea', 'Walk until the sea is in view'],
    ['water', 'Stand in the first water that is not the sea']
  ];
  const CARD = {
    lock: 'Stand on one rock. Watch the large body and the sun. Earth spins, so it is not locked. The Moon is the locked body: one face toward Earth, and it still has day and night. If Kenshi matches that, planet01 stays put and the sun still walks.',
    venge: 'Go in daylight, then stay for night. Beams by day and a dark sky at night are the sun walking. No pin until a squad writes a coast.',
    leviathan: 'The beasts are alive on land. Standing on that coast is the dig. The higher sea is still only a hint.',
    fog: 'Stand in the islands, then in the open sea, and say which ground you are on. Sea is blue and not the index.',
    sea: 'The cage has not written a coast. This walk locks a zone to the blue field. Leave the cage and go toward the water.',
    water: 'If the road to the sea crosses water, stand in it before you turn back. First water that is not the sea = lakes.'
  };
  function mount(el) {
    if (!el || el.dataset.bound) return;
    el.dataset.bound = '1';
    el.innerHTML = '<h1>Bounty board</h1><p>One pot: the world this squad has not walked. The board is the enzyme. Posting a walk does not use it up. An order here does not move a body in the game.</p><h2>Tasks for the squad</h2><div id="sn-bounty-btns"></div><p id="sn-bounty-card"></p><h2>The cage</h2><p>Kenshi is a moon of Jupiter. The four great moons are the room. Io 1.8 · Europa 3.6 · Ganymede 7.2 · Callisto 16.7 Earth days. North is the top. The Great Desert is that pole.</p><p><a class="grx-vbtn" href="https://hud.primals.eco/senses">HUD GIS ↗</a></p>';
    const host = el.querySelector('#sn-bounty-btns');
    const card = el.querySelector('#sn-bounty-card');
    TASKS.forEach(function (t) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'grx-vbtn'; b.textContent = t[1];
      b.addEventListener('click', function () {
        host.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        if (card) card.textContent = CARD[t[0]] || '';
        if (window.GaiaPlates) window.GaiaPlates.set('kenshi');
      });
      host.appendChild(b);
    });
    if (card) card.textContent = CARD.lock;
  }
  function boot() {
    let el = document.getElementById('sn-bounty');
    if (!el && (document.documentElement.getAttribute('data-face') || '') === 'gis') {
      const split = document.getElementById('hud-klein-split');
      if (split) { el = document.createElement('aside'); el.id = 'sn-bounty'; split.appendChild(el); }
    }
    if (el) mount(el);
  }
  window.GaiaBounty = { mount: mount, boot: boot };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
