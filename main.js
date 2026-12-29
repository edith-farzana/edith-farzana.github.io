const $ = s => document.querySelector(s);
const poster = $('#poster'), base = $('#base'), well = $('#well'), story = $('#story'), tilesBox = $('#tiles');
const ALL = Object.fromEntries([HOME, ...TOPICS].map(t => [t.id, t]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let current = 'home', geo;
const MARK = { Python: 'python', Gemini: 'gemini', TensorFlow: 'tensorflow', PyTorch: 'pytorch', 'Scikit-learn': 'sklearn', FastAPI: 'fastapi', React: 'react', TypeScript: 'typescript', Android: 'android', OpenCV: 'opencv', Java: 'java', 'C/C++': 'cpp', Git: 'git', GitHub: 'github', LinkedIn: 'linkedin', Flutter: 'flutter', JavaScript: 'javascript' };

document.body.insertAdjacentHTML('afterbegin', DEFS);

// ---------- the oval ----------
function measure() {
  const W = poster.clientWidth, vh = innerHeight, compact = W < 1184, s = W / 1440;
  const g = compact
    ? { strip: W < 640 ? 16 : 22, R: (Math.min(W - 8, 880) - (W < 640 ? 32 : 44)) / 2, band: Math.min(120, Math.max(54, W * .15)), top: 72, len: 320 }
    : { strip: 30, R: 498 * s, band: 196 * s, top: 180, len: Math.max(300, 314 * s) };
  g.W = W; g.compact = compact; g.cx = W / 2; g.r = g.R - g.band; g.RO = g.R + g.strip; g.vh = vh;
  g.sideTop = g.top + g.R; g.sideEnd = g.sideTop + 7 * g.len; g.bottom = g.sideEnd + g.R;
  g.figW = compact ? Math.min(2 * g.r + g.band * .7, 400) : Math.min(420 * s, (vh - 72) * 472 / 899);
  g.figH = g.figW * 899 / 472;
  g.figTop = g.bottom - g.figH - (compact ? g.band * .25 : g.band * .2);
  g.H = g.bottom + (compact ? (W < 640 ? 364 : 256) : 48);
  return g;
}

function segment(i, g) {                       // outline, centre, outward normal and lean of tile i
  const { cx, R, r, sideTop, top, len } = g;
  if (i < 7) {
    const cy = top + R, step = Math.PI / 7, a0 = -Math.PI / 2 + i * step, a1 = a0 + step, m = (a0 + a1) / 2;
    const p = (q, a) => [cx + q * Math.sin(a), cy - q * Math.cos(a)];
    const [A, B, C, D] = [p(R, a0), p(R, a1), p(r, a1), p(r, a0)], c = p((R + r) / 2, m);
    return { d: `M${A}A${R} ${R} 0 0 1 ${B}L${C}A${r} ${r} 0 0 0 ${D}Z`, pts: [A, B, C, D, p(R, m), p(r, m)], c, n: [Math.sin(m), -Math.cos(m)], a: m * 180 / Math.PI, arc: true };
  }
  const right = i >= 14, y = sideTop + (i % 7) * len, x = right ? cx + r : cx - R, w = R - r;
  return { d: `M${x} ${y}h${w}v${len}h${-w}Z`, pts: [[x, y], [x + w, y + len]], c: [x + w / 2, y + len / 2], n: [right ? 1 : -1, 0], a: 0, right };
}

function build() {
  geo = measure(); const g = geo;
  poster.style.height = g.H + 'px';
  // black foot of the oval; the figure stands on it
  let svg = `<path fill="${INK}" d="M${g.cx - g.RO} ${g.sideEnd - 1}A${g.RO} ${g.R} 0 0 0 ${g.cx + g.RO} ${g.sideEnd - 1}H${g.cx + g.r}A${g.r} ${g.r} 0 0 1 ${g.cx - g.r} ${g.sideEnd - 1}Z"/>`;
  svg += edge(g);
  let html = '', labels = '';
  const order = [0, 1, 2, 3, 4, 5, 6]; for (let k = 0; k < 7; k++) order.push(7 + k, 14 + k);   // tab order follows the eye
  for (const i of order) {
    const t = TOPICS[i], q = segment(i, g), xs = q.pts.map(p => p[0]), ys = q.pts.map(p => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    const k = g.band / 200 * (g.compact ? 1.08 : 1), art = ART[t.blank ? 'blank' : t.id];
    let my = q.c[1], mx = q.c[0], cap = '';
    if (g.compact) {
      const size = g.band < 80 ? 11.5 : 14, tw = t.short.length * size * .58 + 12, off = q.arc ? g.band / 2 - 9 : 0;
      if (q.arc) { mx -= q.n[0] * 7; my -= q.n[1] * 7; } else my -= 40;
      const tx = q.arc ? q.c[0] + q.n[0] * off : q.c[0], ty = q.arc ? q.c[1] + q.n[1] * off : q.c[1] + 70;
      const rot = q.arc ? q.a : q.right ? 90 : -90;
      cap = `<g transform="translate(${tx} ${ty}) rotate(${rot})"><rect x="${-tw / 2}" y="-9" width="${tw}" height="18" fill="${INK}" stroke="${PAPER}" stroke-width="1.5"/><text class="cap" y="4" text-anchor="middle" style="font-size:${size}px">${t.short}</text></g>`;
    }
    const fill = t.blank
      ? `<path d="${q.d}" fill="#e3dac7"/><path d="${q.d}" fill="none" stroke="#8b7f6d" stroke-width="2" stroke-dasharray="7 7"/>`
      : `<g clip-path="url(#c${i})"><g transform="translate(${mx} ${my}) rotate(${q.a}) scale(${Math.max(k, .8)})">${art[0]}</g><g transform="translate(${mx} ${my}) rotate(${q.a * .4}) scale(${k * (q.arc ? .92 : 1)})">${art[1]}</g>${badges(t, q, g, k)}</g>`;
    html += `<button class="tile" data-open="${t.id}" aria-label="${CATS[t.cat].name}: ${t.label}. ${t.blurb}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--nx:${q.n[0].toFixed(3)};--ny:${q.n[1].toFixed(3)}"><svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true"><clipPath id="c${i}"><path d="${q.d}"/></clipPath><path class="shade" d="${q.d}" fill="${INK}" style="filter:drop-shadow(0 8px 10px rgba(23,19,15,.5))"/>${fill}${cap}<path class="rim" d="${q.d}"/><path class="hit" d="${q.d}" fill="transparent"/>${pops(t, i, q, g, k)}</svg></button>`;
    if (!g.compact) { const L = label(i, t, q, g); labels += L.html; svg += L.arrow; }
  }
  base.innerHTML = svg; tilesBox.innerHTML = html + labels;
  place(g); mark(); fitStory();
}

// the coloured edge that groups pictures into sections
function edge(g) {
  const { cx, R, RO, strip, sideTop, top, len } = g, cy = top + R, step = Math.PI / 7, fs = g.compact ? (g.W < 640 ? 12 : 15) : 18, gap = 2 / R; let s = '', n = 0;
  for (const [from, to] of [[0, 7], [7, 14], [14, 21]]) for (let i = from; i < to;) {
    let j = i; while (j < to && TOPICS[j].cat === TOPICS[i].cat) j++;
    const c = CATS[TOPICS[i].cat], txt = `font-size="${fs}" fill="${c.ink}" text-anchor="middle"`;
    if (from === 0) {
      const a = -Math.PI / 2 + i * step + (i ? gap : 0), b = -Math.PI / 2 + j * step - (j < 7 ? gap : 0), at = (q, z) => `${cx + q * Math.sin(z)} ${cy - q * Math.cos(z)}`, m = R + strip / 2 - fs * .34;
      s += `<path fill="${c.color}" d="M${at(RO, a)}A${RO} ${RO} 0 0 1 ${at(RO, b)}L${at(R - 1, b)}A${R - 1} ${R - 1} 0 0 0 ${at(R - 1, a)}Z"/><path id="e${++n}" fill="none" d="M${at(m, a)}A${m} ${m} 0 0 1 ${at(m, b)}"/><text class="edge" ${txt}><textPath href="#e${n}" startOffset="50%">${c.name}</textPath></text>`;
    } else {
      const right = from === 14, x = right ? cx + R - 1 : cx - RO, y0 = sideTop + (i - from) * len + (i > from ? 2 : 0), y1 = sideTop + (j - from) * len - (j < to ? 2 : 0);
      s += `<rect class="strip" x="${x}" y="${y0}" width="${strip + 1}" height="${y1 - y0}" fill="${c.color}"/>`;
      for (let k = i; k < j; k += 2) s += `<text class="edge side" data-y="${sideTop + (k - from + .5) * len}" ${txt} transform="translate(${x + (strip + 1) / 2} ${sideTop + (k - from + .5) * len}) rotate(${right ? 90 : -90})" y="${fs * .35}">${c.name}</text>`;
    }
    i = j;
  }
  return s;
}

function pops(t, i, q, g, k) {                  // stickers wait behind the picture's centre and jump to two corners
  if (!POPS[t.id]) return '';
  const inset = g.compact ? 8 : 6, step = Math.PI / 7, size = g.compact ? Math.max(.4, k * .92) : .82 * Math.max(k, .8);
  const at = q.arc
    ? [[g.R - (g.compact ? inset : 36), q.a * Math.PI / 180 - step * .4], [g.r + inset * 2, q.a * Math.PI / 180 + step * .36]].map(([m, a]) => [g.cx + m * Math.sin(a), g.top + g.R - m * Math.cos(a)])
    : [[q.c[0] + q.n[0] * (g.band / 2 - inset), q.c[1] - g.len * .37], [q.c[0] - q.n[0] * (g.band / 2 - inset * 2), q.c[1] + g.len * .36]];
  return POPS[t.id].map((id, n) => `<g transform="translate(${at[n]})"><g class="pop" style="--fx:${f(q.c[0] - at[n][0])}px;--fy:${f(q.c[1] - at[n][1])}px;--r:${n ? 9 : -9}deg;--s:${size.toFixed(2)};--w:${n * 50}ms">${cut(STICKER[id])}</g></g>`).join('');
}

function badges(t, q, g, k) {                   // small logo stickers in the outer corners of the arc
  if (!q.arc || g.compact || !BADGE[t.id]) return '';
  return BADGE[t.id].map((id, i) => `<g transform="translate(${q.c}) rotate(${q.a}) scale(${k}) translate(${i ? 80 : -80} -66) rotate(${-q.a * .6})">${cut(`<circle r="20" fill="${PAPER}"/>` + logo(id, 0, 0, 27))}</g>`).join('');
}

const arrow = (from, mid, to, id = '', i = 0) => {  // tip pulls back and pushes toward what it points at
  const a = Math.atan2(to[1] - mid[1], to[0] - mid[0]), h = z => [to[0] - 10 * Math.cos(a + z), to[1] - 10 * Math.sin(a + z)];
  return `<g class="arrow" data-for="${id}" style="--ax:${Math.cos(a).toFixed(2)};--ay:${Math.sin(a).toFixed(2)};animation-delay:${-(i * 230) % 1600}ms"><path class="shaft" pathLength="1" d="M${from}Q${mid} ${to}"/><path class="head" d="M${h(.5)}L${to}L${h(-.5)}"/></g>`;
};

function label(i, t, q, g) {
  const gutter = g.cx - g.RO, pad = Math.max(16, 20 * g.W / 1440); let x, y, w, cls, from, to, bend;
  if (q.arc) {
    // titles fan out around the arc; the edge point is where the arrow lands
    const edge = [g.cx + (g.RO + 5) * q.n[0], g.top + g.R + (g.RO + 5) * q.n[1]], side = Math.sign(Math.round(q.n[0] * 10));
    w = Math.min(196, gutter + 20); const far = [0, 1, 2, 3, 4, 5, 6][i];
    if (far === 3) { w = 240; x = g.cx - w / 2; y = edge[1] - 128; cls = 'c'; from = [g.cx + 26, edge[1] - 48]; to = [edge[0], edge[1]]; bend = 14; }
    else {
      const steep = far === 0 || far === 6;
      if (steep) w = Math.max(132, gutter - pad + 8);
      x = side < 0 ? edge[0] - w - (steep ? -34 : 26) : edge[0] + (steep ? -34 : 26);
      x = Math.max(pad, Math.min(g.W - pad - w, x));
      y = edge[1] - (steep ? 172 : 104);
      cls = side < 0 ? 'l' : 'r';
      from = [side < 0 ? x + w * .62 : x + w * .3, y + (steep ? 104 : 84)]; to = edge; bend = side * -14;
    }
  } else {
    w = gutter - pad - 14; x = q.right ? g.cx + g.RO + 18 : pad; y = q.c[1] - 72; cls = q.right ? 'r' : 'l';
    from = [q.right ? x + 40 : x + w - 40, y + 90]; to = [q.right ? g.cx + g.RO + 5 : g.cx - g.RO - 5, y + 118]; bend = q.right ? 16 : -16;
    if (!q.right) from[0] = Math.min(from[0], to[0] - 34);
  }
  const mid = [(from[0] + to[0]) / 2 + (q.arc ? bend : 0), (from[1] + to[1]) / 2 + (q.arc ? 0 : 14)];
  return {
    html: `<div class="label ${cls}" data-open="${t.id}" data-quiet style="left:${x}px;top:${y}px;width:${w}px"><b>«${t.label}»</b>${t.blurb}</div>`,
    arrow: arrow(from, mid, to, t.id, i)
  };
}

function place(g) {
  const put = (el, o) => { el.style.cssText = Object.entries(o).map(([k, v]) => `${k}:${typeof v === 'number' ? v + 'px' : v}`).join(';'); };
  const k = g.figW / 472, figL = g.cx - g.figW / 2, zone = g.compact ? 208 : 240;
  const padX = g.compact ? 10 : 26, innerTop = g.top + g.band + (g.compact ? g.r * .5 : g.r * .4);
  put(well, { left: g.cx - g.r + padX, width: 2 * (g.r - padX), top: innerTop, height: g.figTop - zone - innerTop });
  put($('#me'), { left: figL, top: g.figTop, width: g.figW, height: g.figH });
  put($('.star'), { left: (167 - 204) * k, top: (250 - 85) * k, width: 636 * k, height: 640 * k });
  const bw = 248 * k; let bl = (592 - 204) * k; if (g.compact) bl = Math.min(bl, g.W - 8 - bw - figL);
  put($('.bubbles'), { left: bl, top: (g.compact ? 40 : 165) * k, width: bw });
  const inL = g.cx - g.r + (g.compact ? 10 : 24), inR = g.cx + g.r - (g.compact ? 10 : 24);
  if (g.compact && g.W < 640) {
    put($('#about'), { left: inL, width: inR - inL, top: g.figTop - zone + 8 });
    $('#figure98').style.cssText = 'display:none';
  } else {
    put($('#about'), { left: inL, width: (inR - inL) * .54, top: g.figTop - zone + 36 });
    put($('#figure98'), { left: inL + (inR - inL) * .64, width: (inR - inL) * .36, top: g.figTop - zone + 44 });
  }
  if (g.compact) {
    put($('#tapme'), { left: 20, width: g.W - 40, top: g.bottom + 12, 'text-align': 'center' });
    base.insertAdjacentHTML('beforeend', arrow([g.cx + 92, g.bottom + 42], [g.cx + 112, g.bottom + 26], [g.cx + 92, g.bottom + 6]));
    put($('#cornerL'), { left: 20, top: g.bottom + 80 });
    put($('#cornerR'), g.W < 640 ? { left: 20, top: g.bottom + 176 } : { right: 20, top: g.bottom + 72 });
  } else {
    const tx = g.cx - g.r + 24, ty = g.figTop + g.figH * .14, ax = figL + g.figW * .1, ay = g.figTop + g.figH * .47;
    put($('#tapme'), { left: tx, width: Math.max(96, figL - tx - 4), top: ty });
    base.insertAdjacentHTML('beforeend', arrow([tx + 34, ay - 62], [tx + 40, ay - 8], [ax - 6, ay]));
    put($('#cornerL'), { left: 48, top: g.bottom - 72 });
    put($('#cornerR'), { right: 48, top: g.bottom - 92 });
  }
}

// ---------- the story in the middle ----------
function fill(t) {
  story.querySelector('.stand').textContent = t.stand;
  story.querySelector('.by').innerHTML = t.by + (t.tech ? `<span class="tech">${t.tech.map(n => `<span>${LOGO[MARK[n]] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${LOGO[MARK[n]]}</svg>` : ''}${n}</span>`).join('')}</span>` : '');
  story.querySelector('.cols').innerHTML = t.cols.map(([h, p, links = [], out]) => `<section${p.length > 90 ? ' class="long"' : ''}><h3>${h}</h3><p>${p}</p>${links.length || out ? `<div class="links">${links.map(id => `<button data-open="${id}">${ALL[id].short}</button>`).join('')}${out ? `<a href="${out[1]}"${/^http/.test(out[1]) ? ' target="_blank" rel="noopener"' : /pdf$/.test(out[1]) ? ' download' : ''}>${out[0]}</a>` : ''}</div>` : ''}</section>`).join('');
  const w = story.clientWidth, big = story.querySelector('.big'), tube = story.querySelector('.tube');
  big.textContent = t.big; big.style.fontSize = '100px';
  const cap = geo.compact ? 76 : Math.min(156, geo.vh * .19);
  const size = Math.min(cap, 100 * w * .98 / big.offsetWidth); big.style.fontSize = size + 'px';
  // one bent-steel line, built from four strokes of the same script
  tube.innerHTML = [['#2b2640', 9], ['#6f6993', 6.4], ['#b3aed0', 3.4], ['#f3f1fa', .6]].map(([c, sw], i) => `<text x="0" y="0" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" transform="translate(${i > 1 ? -.7 : 0} ${i > 1 ? -1 : 0})">${t.script}</text>`).join('');
  const b = tube.querySelector('text').getBBox(), th = geo.compact ? 58 : Math.min(108, geo.vh * .125), tw = Math.min(w * .94, b.width * th / 88);
  tube.setAttribute('viewBox', `${b.x - 8} -72 ${b.width + 16} 104`); tube.style.width = tw + 'px'; tube.style.height = tw * 104 / (b.width + 16) + 'px';
  tube.style.marginTop = -size * .13 + 'px';
}

function fitStory() {                           // one fixed height for every topic, always inside the window
  story.style.minHeight = story.style.maxHeight = ''; story.classList.remove('scroll');
  const foot = geo.compact ? 76 : 0, view = geo.vh - foot, room = Math.min(view - (geo.compact ? 16 : 40), 860); let h = 0;
  // short screens drop the big title so the heading and the text always fit
  sizes: for (const tight of geo.compact ? [false, true] : [false]) for (let fs = geo.compact ? 15 : 17; fs >= (geo.compact && !tight ? 14 : 13); fs -= .5) {
    story.classList.toggle('tight', tight); story.style.setProperty('--fs', fs + 'px'); h = 0;
    for (const id in ALL) { fill(ALL[id]); h = Math.max(h, story.offsetHeight); }
    if (h <= room) break sizes;
  }
  if (geo.compact && h > view - 8) { h = view - 12; story.style.maxHeight = h + 'px'; story.classList.add('scroll'); }   // tiny phones
  story.style.minHeight = h + 'px';
  story.style.top = (h > view - 8 ? view - h - 4 : (view - h) / 2) + 'px';
  fill(ALL[current]);
}

function mark() { document.querySelectorAll('#tiles [data-open]').forEach(el => { const on = el.dataset.open === current; el.classList.toggle('on', on); if (el.matches('.tile')) el.setAttribute('aria-pressed', on); });
  const t = ALL[current], i = TOPICS.indexOf(t);
  $('#bar span').textContent = i < 0 ? `${TOPICS.length} stories` : `${CATS[t.cat].name}, ${i + 1} of ${TOPICS.length}`;
  $('#bar b').textContent = i < 0 ? 'Tap a picture to begin' : t.label;
}

function open(id) {
  if (!ALL[id]) return;
  current = id; mark(); history.replaceState(null, '', id === 'home' ? location.pathname : '#' + id);
  story.classList.add('swap'); clearTimeout(open.t);
  open.t = setTimeout(() => { fill(ALL[id]); story.scrollTop = 0; story.classList.remove('swap'); }, calm.matches ? 0 : 160);
  // bring the middle into view only if it is not already there
  const y0 = poster.offsetTop + well.offsetTop, stick = parseFloat(story.style.top), lo = y0 - stick, hi = lo + well.offsetHeight - story.offsetHeight;
  const to = Math.max(lo, Math.min(Math.max(lo, hi), scrollY));
  if (Math.abs(to - scrollY) > 4) scrollTo({ top: to });
}

document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open); });
if (matchMedia('(hover:hover)').matches) for (const [type, on] of [['mouseover', true], ['mouseout', false]]) tilesBox.addEventListener(type, e => { const el = e.target.closest('[data-open]'); if (el) tilesBox.querySelectorAll(`[data-open="${el.dataset.open}"]`).forEach(x => x.classList.toggle('hot', on)), base.querySelectorAll(`[data-for="${el.dataset.open}"]`).forEach(x => x.classList.toggle('hot', on)); });
$('#me').addEventListener('click', () => {
  scrollTo({ top: 0 }); const c = $('#contact'); c.focus({ preventScroll: true });
  const lit = () => { c.classList.remove('lit'); void c.offsetWidth; c.classList.add('lit'); };
  if (calm.matches || scrollY < 4) lit(); else { const go = () => { if (scrollY < 40) { removeEventListener('scroll', go); lit(); } }; addEventListener('scroll', go, { passive: true }); }
});

// ---------- the story bar on phones and tablets ----------
$('#bar').addEventListener('click', e => {
  const b = e.target.closest('[data-step]'); if (!b) return;
  const n = TOPICS.length, i = TOPICS.indexOf(ALL[current]);
  open(TOPICS[i < 0 ? (b.dataset.step > 0 ? 0 : n - 1) : (i + +b.dataset.step + n) % n].id);
});
const showBar = () => { const r = well.getBoundingClientRect(); $('#bar').classList.toggle('show', r.top < innerHeight * .55 && r.bottom > innerHeight * .6); };
addEventListener('scroll', showBar, { passive: true });

// ---------- the masthead ----------
function fitName() {
  const box = $('.name'), w = box.clientWidth - parseFloat(getComputedStyle(box).paddingLeft), lines = [...box.querySelectorAll('.line')];
  const size = lines.map(l => { l.style.fontSize = '100px'; return 100 * w / l.offsetWidth; });
  const tall = (size[0] + size[1]) * .8, room = innerWidth < 640 ? 1e4 : innerWidth < 1200 ? innerHeight * .42 : innerHeight - 300, k = Math.min(1, room / tall);
  lines.forEach((l, i) => { l.style.fontSize = size[i] * k + 'px'; });
  // loose stickers on the name
  const m = $('.mast').getBoundingClientRect(), wide = Math.max(46, Math.min(104, box.clientWidth * .13));
  $('#loose').innerHTML = LOOSE.map(([s, id, line, x, y, r]) => { const b = lines[line].getBoundingClientRect(); return `<button data-open="${id}" aria-label="${ALL[id].label}" style="left:${Math.max(6, Math.min(m.width - wide - 6, b.left - m.left + b.width * x - wide / 2))}px;top:${b.top - m.top + b.height * y - wide / 2}px;width:${wide}px;height:${wide}px;--r:${r}deg"><svg viewBox="-50 -50 100 100" aria-hidden="true">${cut(STICKER[s])}</svg></button>`; }).join('');
}

const start = () => { document.documentElement.classList.remove('sd'); fitName(); build(); showBar(); dispatchEvent(new Event('built')); };
if (ALL[location.hash.slice(1)]) current = location.hash.slice(1);
start(); document.fonts.ready.then(start); document.fonts.addEventListener?.('loadingdone', start);
let rw = innerWidth, rh = innerHeight, rt;
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => {
  if (innerWidth === rw && (innerWidth < 1200 && Math.abs(innerHeight - rh) < 140)) return;   // phone address bar
  rw = innerWidth; rh = innerHeight; start(); }, 120); });
