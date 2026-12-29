// Scroll-driven micro animations. Every one is tied to the scroll position, runs backwards
// when you scroll up, and ends exactly on the still layout. Off for reduced motion.
(() => {
  const root = document.documentElement, clamp = v => Math.max(0, Math.min(1, v)), ease = p => 1 - (1 - p) ** 3;
  let items = [], rows = [], frame = 0, last = 0;

  // y: where the element sits on the page. It starts at `from` and is settled at `to` (fractions of the window height)
  const add = (o, max) => {
    const vh = innerHeight;
    if (o.y < vh) return;                                      // on the opening screen: leave it finished
    o.b = Math.min(o.b ?? o.y - vh * o.to, max - 24);          // always done before the page runs out
    o.a = Math.min(o.a ?? o.y - vh * o.from, o.b - 120);
    o.p = -1; items.push(o);
  };
  const vars = (el, v) => { for (const k in v) el.style.setProperty(k, v[k]); };

  function setup() {
    items = []; rows = [];
    document.querySelectorAll('.peek').forEach(x => x.classList.remove('peek'));
    $('#figure98 b').textContent = '98%';
    root.classList.toggle('sd', !calm.matches);
    $('.farzana').style.cssText = '';
    if (calm.matches) return;
    const g = geo, py = poster.offsetTop, vh = innerHeight, max = root.scrollHeight - vh, push = g.compact ? 20 : 44;

    // the name slides apart and its stickers roll as you leave the first screen
    const mast = $('.mast');
    items.push({ a: 0, b: mast.offsetHeight, p: -1, raw: true, run: p => mast.style.setProperty('--out', p.toFixed(4)) });

    // pictures get pasted into the ring, then their arrow is drawn and the title slides out
    const byRow = new Map();
    TOPICS.forEach((t, i) => {
      const q = segment(i, g), top = py + Math.min(...q.pts.map(p => p[1])), cy = py + q.c[1];
      const tile = tilesBox.querySelector(`.tile[data-open="${t.id}"]`), label = tilesBox.querySelector(`.label[data-open="${t.id}"]`), arr = base.querySelector(`.arrow[data-for="${t.id}"]`);
      const lean = (i % 2 ? 1 : -1) * (q.arc ? 5 : 3), key = Math.round(cy);
      if (!byRow.has(key)) byRow.set(key, { cy, tiles: [] });
      byRow.get(key).tiles.push(tile);
      add({ y: top, a: cy - vh * 1.08, b: cy - vh * .68, run: p => { const k = 1 - p; vars(tile, { translate: `${(q.n[0] * push * k).toFixed(1)}px ${(q.n[1] * push * k).toFixed(1)}px`, rotate: (lean * k).toFixed(2) + 'deg' }); } }, max);
      if (label) add({ y: py + label.offsetTop, from: .9, to: .66, run: p => vars(label, { opacity: p.toFixed(3), translate: `${((q.arc ? Math.sign(Math.round(q.n[0] * 10)) : q.n[0]) * 20 * (1 - p)).toFixed(1)}px 0` }) }, max);
      if (arr) add({ y: py + label.offsetTop, from: .84, to: .6, run: p => arr.style.setProperty('--draw', p.toFixed(3)) }, max);
    });
    rows = [...byRow.values()].filter(r => !g.compact || r.cy > py + g.sideTop);   // on the small arc stickers would hide the picture names

    // section colours are painted down the sides
    base.querySelectorAll('.strip').forEach(r => { const y = py + +r.getAttribute('y'), h = +r.getAttribute('height'); add({ y, a: y - vh * .98, b: y + h - vh * .86, raw: true, run: p => r.style.scale = `1 ${p.toFixed(4)}` }, max); });
    base.querySelectorAll('.side').forEach(t => add({ y: py + +t.dataset.y, from: .8, to: .64, run: p => t.style.opacity = p.toFixed(3) }, max));

    // the script word is written as the story settles into the middle
    const tube = $('.tube'), stop = py + well.offsetTop - parseFloat(story.style.top);
    add({ y: py + well.offsetTop, a: stop - vh * .3, b: stop + vh * .04, raw: true, run: p => tube.style.setProperty('--cut', (105 - 115 * p).toFixed(1) + '%') }, max);

    // the last scene
    const about = $('#about'), n98 = $('#figure98'), me = $('#me'), star = $('.star'), fig = $('.farzana'), bub = $('.bubbles'), tap = $('#tapme');
    add({ y: py + about.offsetTop, from: .96, to: .66, run: p => vars(about, { translate: `0 ${(28 * (1 - p)).toFixed(1)}px`, rotate: (-3 * (1 - p)).toFixed(2) + 'deg' }) }, max);
    if (n98.offsetHeight) add({ y: py + n98.offsetTop, from: .96, to: .58, run: p => $('#figure98 b').textContent = Math.round(98 * p) + '%' }, max);
    const my = py + me.offsetTop, scene = { y: my, from: .85, to: .3 };
    add({ ...scene, run: p => vars(star, { rotate: (-70 * (1 - p)).toFixed(1) + 'deg', scale: (.55 + .45 * p).toFixed(3) }) }, max);
    // three small steps in from the right, clear of the "That’s me" note
    add({ ...scene, raw: true, run: p => vars(fig, { translate: `${((g.compact ? 40 : 72) * (1 - p)).toFixed(1)}px ${(-7 * Math.abs(Math.sin(p * 3 * Math.PI))).toFixed(1)}px`, rotate: (2.2 * Math.sin(p * 3 * Math.PI)).toFixed(2) + 'deg' }) }, max);
    add({ y: my, from: .5, to: .22, run: p => vars(bub, { scale: p.toFixed(3), opacity: clamp(p * 3).toFixed(2) }) }, max);
    add({ y: py + tap.offsetTop, from: .9, to: .6, run: p => tap.style.opacity = p.toFixed(3) }, max);
    base.querySelectorAll('.arrow[data-for=""]').forEach(a => add({ y: py + tap.offsetTop, from: .8, to: .5, run: p => a.style.setProperty('--draw', p.toFixed(3)) }, max));
    draw(true);
  }

  // soft follow, so mouse-wheel steps do not look like jumps
  function draw(now) {
    const dt = last && now !== true ? now - last : 16, soft = 1 - Math.exp(-dt / 65);   // same speed at any frame rate
    frame = 0; let busy = false; const y = scrollY, vh = innerHeight;
    for (const o of items) {
      const to = clamp((y - o.a) / (o.b - o.a));
      if (o.p === to) continue;
      o.p = now === true || o.p < 0 || Math.abs(to - o.p) < .002 ? to : o.p + (to - o.p) * soft;
      if (o.p !== to) busy = true;
      o.run(o.raw ? o.p : ease(o.p));
    }
    // the row crossing the middle of the window shows its stickers
    let best = null, d = vh * .2;
    for (const r of rows) { const e = Math.abs(r.cy - y - vh / 2); if (e < d) { d = e; best = r; } }
    for (const r of rows) if (r.on !== (r === best)) { r.on = r === best; r.tiles.forEach(t => t.classList.toggle('peek', r.on)); }
    last = busy && now !== true ? now : 0;
    if (busy) frame = requestAnimationFrame(draw);
  }
  addEventListener('scroll', () => { if (!calm.matches && !frame) frame = requestAnimationFrame(draw); }, { passive: true });
  addEventListener('built', setup);
  calm.addEventListener('change', start);
  setup();
})();
