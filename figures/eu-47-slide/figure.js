// The squares on the two shorter sides become the two parts of the square on the longest one.
// No dependency: the figure's folder is all it needs. Made from its source by the edition's figure kit.
(() => {
  'use strict';

  // ---- Drawing: each function returns a piece of SVG, as text. The live figure and its still plates use the same ones. ----

  const SANS = "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', sans-serif";
  const SERIF = "Charter, 'Bitstream Charter', 'Sitka Text', Cambria, 'Iowan Old Style', Georgia, serif";
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const at = (v) => String(Math.round(v * 100) / 100);
  const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== false).map(([k, v]) => ` ${k}="${esc(typeof v === 'number' ? at(v) : v)}"`).join('');
  const tag = (name, o, inside) => `<${name}${attrs(o)}${inside === undefined ? ' /' : ''}>${inside === undefined ? '' : `${inside}</${name}>`}`;
  const line = (x1, y1, x2, y2, o = {}) => tag('line', { x1, y1, x2, y2, stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const circle = (cx, cy, r, o = {}) => tag('circle', { cx, cy, r, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const path = (d, o = {}) => tag('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const poly = (points, o = {}) => path(`M ${points.map(([x, y]) => `${at(x)} ${at(y)}`).join(' L ')} Z`, o);
  /** `s` is marked-up text already: plain words go through `esc` first. */
  const text = (x, y, s, o = {}) => tag('text', { x, y, 'font-family': SANS, 'font-size': 14, fill: 'currentColor', ...o }, s);
  const QUIET = '#5d6470';

  // ---- The figure: each small square slides and turns into its part of the great one, and never changes its area. ----

  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const by = (a, k) => [a[0] * k, a[1] * k];
  const turnAbout = (c, p, deg) => { const r = (deg * Math.PI) / 180; const [x, y] = sub(p, c); return add(c, [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]); };
  const area = (q) => Math.abs(q.reduce((sum, [x, y], i) => { const [u, v] = q[(i + 1) % q.length]; return sum + x * v - u * y; }, 0)) / 2;
  function points(T) {
    const [B, C, D, E] = [[98, 152], [202, 152], [98, 256], [202, 256]];
    const long = 104 * Math.cos((T * Math.PI) / 180);
    const A = [B[0] + long * Math.cos((T * Math.PI) / 180), B[1] - long * Math.sin((T * Math.PI) / 180)];
    return { A, B, C, D, E, F: turnAbout(B, A, -90), G: turnAbout(A, B, 90), H: turnAbout(A, C, -90), K: turnAbout(C, A, 90), L: [A[0], 256], m: [A[0], 152] };
  }
  /** Where the four corners of a square are, `u` of the way: 0 to 1 it slides, 1 to 2 it turns about its corner, 2 to 3 it slides again. */
  function way(p, u, [near, far, own, top, end, turn]) {
    const [N, A, F, G, D] = [p[near], p.A, p[own], p[top], p[end]];
    const slide = by(sub(p[far], A), Math.min(1, u));
    let q = [F, N, add(A, slide), add(G, slide)];
    if (u > 1) q = q.map((v) => turnAbout(N, v, turn * Math.min(1, u - 1)));
    if (u > 2) { const down = by(sub(p.m, A), u - 2); q = [add(q[0], down), q[1], q[2], add(q[3], down)]; }
    void D;
    return q;
  }
  const LEFT = ['B', 'C', 'F', 'G', 'D', 90];
  const RIGHT = ['C', 'B', 'K', 'H', 'E', -90];
  const STAGES = [0, 1, 2, 3];

  const FIGURE = {
    about: 'The squares on the two shorter sides become the two parts of the square on the longest one.',
    size: [300, 270],
    minHeightPx: 470,
    says: true,
    defaults: { u: 0, angle: 38 },
    parameters: { u: { type: 'number', min: 0, max: 3, default: 0 }, angle: { type: 'number', min: 26, max: 58, default: 38 } },
    glide: ['u'],
    glideMs: 1300,
    text: {
      en: { title: 'The proof in motion', T: 'Angle ABC', steps: { back: 'Back', next: 'Next', again: 'From the start', run: 'Play', stop: 'Stop', count: (n, of) => `${Math.round(n) + 1} of ${of + 1}` }, row: ['Part', 'Area'], names: ['From the square GB', 'From the square HC', 'Both', 'The square BE'],
        stages: ['The squares GB and HC stand on the two shorter sides.', 'Each slides between its parallels. Its base and its height stay, so its area stays.', 'Each turns a quarter about its corner, B or C.', 'Each slides down along AL. Together they fill the square BE.'], between: 'The two areas do not change on the way.' },
      'es-MX': { title: 'La demostración en movimiento', T: 'Ángulo ABC', steps: { back: 'Atrás', next: 'Sigue', again: 'Desde el principio', run: 'Ver seguido', stop: 'Alto', count: (n, of) => `${Math.round(n) + 1} de ${of + 1}` }, row: ['Parte', 'Área'], names: ['Del cuadrado GB', 'Del cuadrado HC', 'Los dos', 'El cuadrado BE'],
        stages: ['Los cuadrados GB y HC están sobre los dos lados menores.', 'Cada uno se desliza entre sus paralelas. Conserva la base y la altura, y por eso conserva el área.', 'Cada uno gira un cuarto de vuelta sobre su esquina, B o C.', 'Cada uno baja a lo largo de AL. Juntos llenan el cuadrado BE.'], between: 'Las dos áreas no cambian en el camino.' },
    },
    draw(s) {
      const p = points(s.angle);
      const u = s.u;
      const thin = { 'stroke-width': 0.8, stroke: QUIET };
      const dash = { ...thin, 'stroke-dasharray': '2 3' };
      const letter = (q, dx, dy) => text(p[q][0] + dx, p[q][1] + dy, q, { 'text-anchor': 'middle', 'font-family': SERIF, 'font-style': 'italic', 'font-size': 15 });
      const far = (a, b, k) => add(a, by(sub(b, a), k));
      // The parallels that each square slides between: first the line of the other side, then AL.
      const guides = u <= 1 ? [line(...p.G, ...far(p.A, p.C, 1), dash), line(...p.H, ...far(p.A, p.B, 1), dash)] : u > 2 ? [line(...p.A, ...p.L, dash)] : [];
      return [
        poly(way(p, u, LEFT), { fill: 'currentColor', 'fill-opacity': 0.24, 'stroke-width': 2, 'stroke-linejoin': 'round' }),
        poly(way(p, u, RIGHT), { fill: 'currentColor', 'fill-opacity': 0.09, 'stroke-width': 2, 'stroke-linejoin': 'round' }),
        ...guides,
        poly([p.F, p.B, p.A, p.G], thin), poly([p.A, p.C, p.K, p.H], thin), poly([p.B, p.C, p.E, p.D], thin),
        poly([p.A, p.B, p.C], { 'stroke-width': 1.6, 'stroke-linejoin': 'round' }),
        letter('A', 0, -9), letter('B', -11, 5), letter('C', 11, 5), letter('D', -11, 6), letter('E', 11, 6), letter('F', -10, 4), letter('G', -4, -7), letter('H', 5, -7), letter('K', 10, 4), u >= 2 ? letter('L', 0, 14) : '',
      ].join('');
    },
    say(s, t) { return Number.isInteger(s.u) ? t.stages[s.u] : t.between; },
    rows(s, t) {
      const p = points(s.angle);
      const whole = area([p.B, p.C, p.E, p.D]);
      const parts = [LEFT, RIGHT].map((w) => (area(way(p, s.u, w)) / whole) * 100);
      return [parts[0], parts[1], parts[0] + parts[1], 100].map((v, i) => ({ [t.row[0]]: t.names[i], [t.row[1]]: Math.round(v * 10) / 10 }));
    },
    controls: [
      { type: 'steps', key: 'u', max: 3, everyMs: 2300, words: (t) => t.steps },
      { type: 'range', key: 'angle', min: 26, max: 58, step: 1, label: (t) => t.T, value: (t, s) => `${s.angle}°` },
    ],
    summary: {
      en: 'A right angled triangle with a square on each side. The two smaller squares slide, turn and slide again until they cover the largest, and their areas stay the same all the way.',
      'es-MX': 'Un triángulo rectángulo con un cuadrado en cada lado. Los dos cuadrados menores se deslizan, giran y vuelven a deslizarse hasta cubrir el mayor, y sus áreas no cambian en todo el camino.',
    },
    plates: STAGES.map((u) => ({ id: ['two-squares', 'slid-between-parallels', 'turned', 'the-great-square'][u], params: { u }, label: { en: ['The squares on the two shorter sides', 'Each has slid between its parallels', 'Each has turned a quarter', 'Together they fill the square on the longest side'][u], 'es-MX': ['Los cuadrados sobre los dos lados menores', 'Cada uno se ha deslizado entre sus paralelas', 'Cada uno ha girado un cuarto de vuelta', 'Juntos llenan el cuadrado del lado mayor'][u] } })),
  };

  // ---- The channel. The same shape as `acceptFigureChannel` in the figure kit, in plain JavaScript. ----

  function acceptFigureChannel(scope, handlers) {
    const listener = (event) => {
      const { data, source, ports } = event;
      if (source !== scope.parent || ports.length !== 1) return;
      if (data?.type !== 'nauta-press:figure-channel' || data.protocol !== 1) return;
      scope.removeEventListener('message', listener);
      const port = ports[0];
      const send = (method, params) => port.postMessage({ jsonrpc: '2.0', method, params });
      const channel = {
        resize: (params) => send('host:resize', params),
        stateChanged: (params) => send('figure:stateChanged', params),
        captureReady: (params) => send('figure:captureReady', params),
        navigateRef: (params) => send('host:navigateRef', params),
      };
      port.onmessage = ({ data: message }) => {
        if (message?.jsonrpc !== '2.0') return;
        if (message.method === 'figure:init') handlers.onInit(message.params, channel);
        else if (message.method === 'figure:setState') handlers.onSetState(message.params, channel);
      };
    };
    scope.addEventListener('message', listener);
  }

  // ---- What every figure of these editions shares: controls, steps, motion and the report to the page. ----

  const root = document.documentElement;
  const drawing = document.getElementById('drawing');
  const controls = document.getElementById('controls');
  // What the figure says of its state, in the reader's language. A plate serves every language, so it carries letters and no words.
  const said = document.createElement('p');
  said.id = 'said';
  if (FIGURE.says) drawing.after(said);
  const state = { ...FIGURE.defaults };
  let lang = root.lang in FIGURE.text ? root.lang : Object.keys(FIGURE.text)[0];
  let t = FIGURE.text[lang];
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let capturing = false;
  let channel = null;
  let playing = 0;
  let frame = 0;
  const widgets = [];

  const top = (key) => (FIGURE.max?.[key] ? FIGURE.max[key](state) : Infinity);
  function settle() {
    for (const key of Object.keys(FIGURE.max ?? {})) state[key] = Math.min(state[key], top(key));
  }

  function draw(seen = state, phase = 1) {
    drawing.innerHTML = FIGURE.draw(seen, t, phase, FIGURE.from);
    drawing.setAttribute('aria-label', FIGURE.say(state, t));
    if (FIGURE.says) said.textContent = FIGURE.say(state, t);
  }

  function show() {
    draw();
    for (const w of widgets) w();
  }

  function report(announce) {
    channel?.stateChanged({
      params: { ...state },
      tableRows: FIGURE.rows(state, t),
      ...(announce ? { liveAnnouncement: FIGURE.say(state, t) } : {}),
    });
  }

  /** Moves to a new state: at once, or drawing what lies between when the reader has not asked for stillness. */
  function go(changes, announce = true) {
    const before = { ...state };
    Object.assign(state, changes);
    settle();
    cancelAnimationFrame(frame);
    const glide = (FIGURE.glide ?? []).filter((k) => typeof state[k] === 'number' && before[k] !== state[k]);
    if (still || capturing || glide.length === 0) show();
    else {
      for (const w of widgets) w();
      const start = performance.now();
      const long = FIGURE.glideMs ?? 700;
      const tick = (now) => {
        // The first frame can carry a time from just before the start: a motion never goes back beyond where it began.
        const p = Math.min(1, Math.max(0, now - start) / long);
        const e = 1 - (1 - p) ** 3;
        const seen = { ...state };
        for (const k of glide) seen[k] = before[k] + (state[k] - before[k]) * e;
        draw(p < 1 ? seen : state, p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    report(announce);
  }

  function stop() {
    clearInterval(playing);
    playing = 0;
  }

  const el = (name, props = {}, ...inside) => {
    const e = Object.assign(document.createElement(name), props);
    e.append(...inside);
    return e;
  };

  const MAKE = {
    range(c) {
      const words = el('span');
      const input = el('input', { type: 'range', min: String(c.min), step: String(c.step ?? 1) });
      input.oninput = () => { stop(); cancelAnimationFrame(frame); state[c.key] = Number(input.value); settle(); show(); report(false); };
      input.onchange = () => report(true);
      widgets.push(() => {
        input.max = String(Math.min(c.max ?? Infinity, top(c.key)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t, state);
        input.setAttribute('aria-valuetext', c.value ? c.value(t, state) : String(state[c.key]));
      });
      return el('label', { className: 'range' }, words, input);
    },
    select(c) {
      const words = el('span');
      const input = el('select');
      input.onchange = () => { stop(); go({ [c.key]: input.value, ...(c.also ?? {}) }); };
      widgets.push(() => {
        const list = c.options(t);
        if (input.options.length !== list.length || input.options[0].textContent !== list[0][1]) input.replaceChildren(...list.map(([value, label]) => el('option', { value }, label)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t);
      });
      return el('label', {}, words, input);
    },
    check(c) {
      const words = el('span');
      const input = el('input', { type: 'checkbox' });
      input.onchange = () => { stop(); go({ [c.key]: input.checked }); };
      widgets.push(() => { input.checked = state[c.key]; words.textContent = c.label(t); });
      return el('label', {}, input, words);
    },
    steps(c) {
      const back = el('button', { type: 'button' });
      const next = el('button', { type: 'button' });
      const run = el('button', { type: 'button' });
      const count = el('span', { className: 'count' });
      const last = () => Math.min(c.max ?? Infinity, top(c.key));
      back.onclick = () => { stop(); if (state[c.key] > 0) go({ [c.key]: Math.ceil(state[c.key]) - 1 }); };
      next.onclick = () => { stop(); go({ [c.key]: state[c.key] >= last() ? 0 : Math.floor(state[c.key]) + 1 }); };
      run.onclick = () => {
        if (playing) { stop(); show(); report(true); return; }
        const forward = () => {
          if (state[c.key] >= last()) { stop(); show(); report(true); return; }
          go({ [c.key]: Math.floor(state[c.key]) + 1 }, false);
        };
        if (state[c.key] >= last()) go({ [c.key]: 0 }, false);
        playing = setInterval(forward, c.everyMs ?? 1100);
        forward();
      };
      widgets.push(() => {
        back.textContent = c.words(t).back;
        next.textContent = state[c.key] >= last() ? c.words(t).again : c.words(t).next;
        run.textContent = playing ? c.words(t).stop : c.words(t).run;
        back.setAttribute('aria-disabled', String(state[c.key] <= 0));
        run.hidden = still;
        count.textContent = c.words(t).count(state[c.key], last());
      });
      return el('div', { className: 'steps' }, back, next, run, count);
    },
    goto(c) {
      const b = el('button', { type: 'button' });
      b.onclick = () => { const to = c.to(state); if (to) channel?.navigateRef({ targetNodeId: to }); };
      widgets.push(() => { b.hidden = !channel || !c.to(state); b.textContent = c.label(t, state); });
      return b;
    },
  };

  function write() {
    document.title = t.title;
    root.lang = lang;
  }

  controls.append(...FIGURE.controls.map((c) => MAKE[c.type](c)));
  FIGURE.wire?.({ drawing, state, go, stop, show, report: () => report(true), still: () => still });
  write();
  show();

  acceptFigureChannel(window, {
    onInit(params, opened) {
      channel = opened;
      lang = params.locale;
      t = FIGURE.text[lang];
      capturing = params.mode === 'capture';
      still = still || params.reducedMotion === true;
      root.dataset.theme = params.theme;
      Object.assign(state, params.initialParams);
      settle();
      write();
      show();
      channel.resize({ heightPx: document.querySelector('main').scrollHeight });
      report(false);
    },
    onSetState(params) {
      stop();
      go(params.params, !capturing);
      if (capturing && params.stepId) channel.captureReady({ plateId: params.stepId, svgMarkup: new XMLSerializer().serializeToString(drawing) });
    },
  });

})();
