/*
 * Collection page: quiet drone / missile animation over the sketch background.
 *
 * - Draws into an SVG that shares the sketch's 1743x902 coordinate system, so
 *   flight paths and impact points are plain coordinates on the drawing.
 * - Needs no libraries. requestAnimationFrame runs only while a craft is in
 *   flight; the rest of the time the page is idle.
 * - Pauses when the tab is hidden or the Monowheelers video is open, shows a
 *   single still drone under prefers-reduced-motion, and never takes pointer
 *   events (the layer sits under the wheel and is pointer-events:none).
 *
 * URL switches for review:  ?fx=off  (background only)   ?fx=debug  (show routes,
 * expose window.__fx for stepping through frames).
 */
(() => {
  'use strict';

  const stage = document.querySelector('.sketch-stage');
  if (!stage) return;
  const mode = new URLSearchParams(location.search).get('fx');
  if (mode === 'off') return;

  const W = 1743, H = 902;
  const LOOP_MS = 80000;
  const NS = 'http://www.w3.org/2000/svg';
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  /* Routes, in sketch coordinates. Craft enter and leave beyond the picture. */
  const ROUTES = {
    // high, slow drone crossing the whole sky
    pass:    'M1920 120 C1580 70 1190 170 880 150 S270 95 -200 160',
    // drone that drifts across the sky, then noses over and drops into the river by the bridge
    strike:  'M1920 140 C1500 120 900 230 640 606',
    // ballistic missile, steep terminal descent onto the hillside right of the bridge
    missile: 'M1860 -760 C1700 -420 1420 -40 1180 522',
    // low drone skimming the water
    low:     'M-220 612 C300 590 700 622 1000 604 S1600 586 1960 618'
  };

  /* One loop of the timeline (ms from loop start). Mirrored on alternate loops. */
  const SORTIES = [
    { route: 'pass',    craft: 'drone',   at: 3000,  dur: 19000 },
    { route: 'strike',  craft: 'drone',   at: 12000, dur: 14500, hit: 'splash' },
    { route: 'missile', craft: 'missile', at: 38000, dur: 3400,  hit: 'strike', ease: 1.3, trail: true },
    { route: 'low',     craft: 'drone',   at: 56000, dur: 17000 }
  ];

  /* ---------- artwork ---------- */

  // Fan of short pen strokes for the impact burst (angles in degrees, y up is negative).
  function burst(n, a0, a1) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (a0 + (a1 - a0) * (i / (n - 1))) * Math.PI / 180;
      const r0 = 8 + (i % 2) * 3, r1 = i % 2 ? 24 : 42;
      s += `<line x1="${(Math.cos(a) * r0).toFixed(1)}" y1="${(Math.sin(a) * r0).toFixed(1)}" ` +
           `x2="${(Math.cos(a) * r1).toFixed(1)}" y2="${(Math.sin(a) * r1).toFixed(1)}"/>`;
    }
    return s;
  }

  const MARKUP = `
<svg class="sketch-fx" viewBox="0 0 ${W} ${H}" focusable="false" aria-hidden="true">
  <defs>
    <!-- Shahed-type delta-wing drone, seen from below and ahead. Nose points +x, ~70 units long. -->
    <g id="fx-drone">
      <path class="fx-fill" d="M16 -3 L-25 -10 L-27 -3 Z"/>
      <path class="fx-fill" d="M-25 -10 L-28 -10 L-29 -15 L-26 -14 Z"/>
      <path class="fx-fill" d="M-27 -2.6 L-31 0 L-27 2.6 L24 3.4 C31 3.4 35 2 38 0 C35 -2 31 -3.4 24 -3.4 Z"/>
      <path class="fx-fill" d="M-24 -4.6 L-31 -4.6 L-31 -2.6 L-24 -2.6 Z"/>
      <path class="fx-fill" d="M18 3.2 L-24 15 L-28 3 Z"/>
      <path class="fx-fill" d="M-24 15 L-27.5 15 L-30 22 L-25.5 21 Z"/>
      <path class="fx-hatch" d="M-22 4.5 L-25 12 M-15 4.5 L-19 12.5 M-8 4.5 L-13 11 M-1 4.6 L-7 9.5 M6 4.6 L1 8"/>
      <g class="fx-prop"><path class="fx-solid" d="M-33 -8 L-33.8 0 L-33 8 L-32.2 0 Z"/></g>
    </g>

    <!-- Ballistic missile, nose +x, ~97 units long. -->
    <g id="fx-missile">
      <path class="fx-fill" d="M-30 -4.2 L-42 -11 L-46 -11 L-44 -4.2 Z"/>
      <path class="fx-fill" d="M-30 4.2 L-42 11 L-46 11 L-44 4.2 Z"/>
      <path class="fx-fill" d="M-44 -3 L-49 -4 L-49 4 L-44 3 Z"/>
      <path class="fx-fill" d="M48 0 C42 -2 32 -4.2 20 -4.2 L-44 -4.2 L-44 4.2 L20 4.2 C32 4.2 42 2 48 0 Z"/>
      <path class="fx-hatch" d="M20 -4.2 V4.2 M-18 -4.2 V4.2 M-30 -4.2 V4.2"/>
      <path class="fx-hatch" d="M34 2.2 L32 3.6 M28 1.2 L26 4 M22 1.2 L20 4 M12 1.2 L10 4 M6 1.2 L4 4 M0 1.2 L-2 4 M-6 1.2 L-8 4 M-12 1.2 L-14 4 M-24 1.2 L-26 4 M-36 1.2 L-38 4"/>
    </g>

    <!-- Impact on ground: pen-stroke burst, a little scorch hatching, three thin smoke curls. -->
    <g id="fx-strike">
      <circle class="fx-flash" cy="-6" r="24"/>
      <g class="fx-scorch"><path class="fx-hatch" d="M-22 1.5 H22 M-16 4.5 H16 M-9 7.5 H9"/></g>
      <g class="fx-burst">${burst(11, -172, -8)}</g>
      <g class="fx-smoke">
        <path d="M-2 -2 C-10 -20 6 -36 -4 -60 S5 -92 -2 -118"/>
        <path d="M8 -2 C0 -16 13 -30 6 -48 S12 -68 7 -84"/>
        <path d="M-12 -2 C-18 -12 -8 -22 -13 -38"/>
      </g>
    </g>

    <!-- Impact on water: flattened rings like the sketch's water hatching, a short spray. -->
    <g id="fx-splash">
      <ellipse class="fx-ring" rx="1" ry=".22"/>
      <ellipse class="fx-ring" rx="1" ry=".22"/>
      <ellipse class="fx-ring" rx="1" ry=".22"/>
      <g class="fx-spray">
        <line x1="-5" y1="0" x2="-6" y2="-9"/><line x1="0" y1="0" x2="0" y2="-17"/>
        <line x1="5" y1="0" x2="6" y2="-11"/><line x1="-2" y1="0" x2="-2.5" y2="-6"/>
      </g>
      <g class="fx-scorch"><path class="fx-hatch" d="M-22 5 h14 M-4 8 h18 M10 4 h12"/></g>
    </g>
  </defs>
  <g class="fx-routes">${Object.keys(ROUTES).map(k => `<path id="fx-r-${k}" d="${ROUTES[k]}"/>`).join('')}</g>
  <g class="fx-layer"></g>
</svg>`;

  stage.insertAdjacentHTML('beforeend', MARKUP);
  const svg = stage.querySelector('.sketch-fx');
  const layer = svg.querySelector('.fx-layer');
  if (mode === 'debug') svg.classList.add('is-debug');

  const routes = {};
  Object.keys(ROUTES).forEach(k => {
    const el = svg.querySelector('#fx-r-' + k);
    routes[k] = { el, len: el.getTotalLength() };
  });

  /* ---------- scale: keep craft legible on small screens ---------- */
  let K = 1;
  function measure() {
    const ppu = (svg.getBoundingClientRect().width || W) / W;   // screen px per sketch unit
    const target = clamp(innerWidth * 0.04, 38, 80);             // desired on-screen drone length
    K = target / (70 * ppu);
  }

  /* ---------- craft, flights, impacts ---------- */
  const el = (tag, cls) => { const n = document.createElementNS(NS, tag); if (cls) n.setAttribute('class', cls); return n; };
  function clone(id) { const c = svg.querySelector('#' + id).cloneNode(true); c.removeAttribute('id'); return c; }

  const pos = (f, L) => {
    const p = f.r.el.getPointAtLength(clamp(L, 0, f.r.len));
    return [f.mirrored ? W - p.x : p.x, p.y];
  };

  function place(f, t) {
    const L = f.r.len * Math.pow(t, f.ease || 1);
    const [x, y] = pos(f, L), [x0, y0] = pos(f, L - 3), [x1, y1] = pos(f, L + 3);
    const dx = x1 - x0, dy = y1 - y0;
    const ang = Math.atan2(dy, dx) * 180 / Math.PI;
    const flip = dx < 0 ? -1 : 1;                 // keep the craft right way up when heading left
    f.craft.setAttribute('transform',
      `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${K.toFixed(3)} ${(flip * K).toFixed(3)})`);
    f.craft.removeAttribute('visibility');
    if (f.trail) {
      const end = L - 50 * K, from = Math.max(0, end - 560);
      if (end - from > 12) {
        const n = 18, step = (end - from) / n;
        let d = '';
        for (let i = 0; i <= n; i++) {
          const p = pos(f, from + step * i);
          d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
        }
        f.trail.setAttribute('d', d);
      }
    }
    return [x, y];
  }

  function spawn(type, x, y) {
    const wrap = el('g');
    wrap.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${K.toFixed(3)})`);
    wrap.appendChild(clone('fx-' + type));
    layer.appendChild(wrap);
    setTimeout(() => wrap.remove(), 6500);
  }

  function makeFlight(s, mirrored) {
    const f = { s, r: routes[s.route], mirrored, ease: s.ease || 1, dur: s.dur };
    if (s.trail) { f.trail = el('path', 'fx-trail'); layer.appendChild(f.trail); }
    f.craft = el('g', 'fx-craft'); f.craft.setAttribute('visibility', 'hidden');
    f.craft.appendChild(clone('fx-' + s.craft));
    layer.appendChild(f.craft);
    return f;
  }

  let flights = [], raf = 0;

  function tick(now) {
    raf = 0;
    for (let i = flights.length - 1; i >= 0; i--) {
      const f = flights[i];
      const t = Math.min(1, (now - f.t0) / f.dur);
      const [x, y] = place(f, t);
      if (t >= 1) {
        flights.splice(i, 1);
        f.craft.remove();
        if (f.trail) { const tr = f.trail; tr.classList.add('is-fading'); setTimeout(() => tr.remove(), 900); }
        if (f.s.hit) spawn(f.s.hit, x, y);
      }
    }
    if (flights.length) raf = requestAnimationFrame(tick);
  }

  function launch(s, mirrored) {
    const f = makeFlight(s, mirrored);
    f.t0 = performance.now();
    flights.push(f);
    if (!raf) raf = requestAnimationFrame(tick);
  }

  /* ---------- timeline ---------- */
  let timers = [], loopN = 0, running = false;

  function playLoop() {
    const mirrored = loopN % 2 === 1;
    SORTIES.forEach(s => {
      const jitter = (Math.random() - .5) * 1600;
      timers.push(setTimeout(() => launch(s, mirrored), Math.max(500, s.at + jitter)));
    });
    timers.push(setTimeout(() => { loopN++; playLoop(); }, LOOP_MS));
  }

  function start() {
    if (running) return;
    running = true;
    playLoop();
  }

  function stop() {
    running = false;
    timers.forEach(clearTimeout); timers = [];
    if (raf) cancelAnimationFrame(raf); raf = 0;
    flights = [];
    layer.textContent = '';
  }

  /* ---------- reduced motion: one still drone, nothing moves ---------- */
  let still = null;
  function showStill() {
    clearStill();
    const f = { r: routes.pass, mirrored: false, ease: 1 };
    f.craft = el('g', 'fx-craft'); f.craft.appendChild(clone('fx-drone'));
    layer.appendChild(f.craft);
    place(f, .66);
    still = f;
  }
  function clearStill() { if (still) { still.craft.remove(); still = null; } }

  /* ---------- guards ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const reel = document.getElementById('reel');

  function sync() {
    if (reduce.matches) { stop(); showStill(); return; }
    clearStill();
    const blocked = document.hidden || (reel && reel.classList.contains('on'));
    if (blocked) stop(); else start();
  }

  measure();
  if (window.ResizeObserver) new ResizeObserver(() => { measure(); if (still) showStill(); }).observe(stage);
  else addEventListener('resize', () => { measure(); if (still) showStill(); });

  document.addEventListener('visibilitychange', sync);
  if (reduce.addEventListener) reduce.addEventListener('change', sync); else reduce.addListener(sync);
  if (reel && window.MutationObserver) new MutationObserver(sync).observe(reel, { attributes: true, attributeFilter: ['class'] });

  if (mode === 'debug') {
    window.__fx = {
      routes, SORTIES, start, stop, launch: (name, mirrored) => launch(SORTIES.find(s => s.route === name), !!mirrored),
      // freeze a craft at progress t on a route (for screenshots)
      at(name, t, craft, mirrored) {
        const f = { r: routes[name], mirrored: !!mirrored, ease: 1, craft: el('g', 'fx-craft') };
        f.craft.appendChild(clone('fx-' + (craft || 'drone'))); layer.appendChild(f.craft);
        return place(f, t);
      },
      hit: (type, x, y) => spawn(type, x, y),
      get scale() { return K; }
    };
  }

  // Let the page settle before anything moves.
  const begin = () => setTimeout(sync, 600);
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin, { once: true });
})();
