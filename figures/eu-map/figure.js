// The propositions of Book I, with a line from each to the ones that its proof cites.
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

  // What each proposition cites, as the margins of the two prints give it, and where it stands in the drawing.
  const NEEDS = {"1": [], "2": [1], "3": [2], "4": [], "5": [3, 4], "6": [3, 4], "7": [5], "8": [7], "9": [1, 3, 8], "10": [1, 4, 9], "11": [1, 3, 8], "12": [8, 10], "13": [11], "14": [13], "15": [13], "16": [4, 10, 15], "17": [13, 16], "18": [3, 5, 16], "19": [5, 18], "20": [3, 5, 19], "21": [16, 20], "22": [3, 20], "23": [8, 22], "24": [3, 4, 5, 19, 23], "25": [4, 24], "26": [4, 16], "27": [16], "28": [13, 15, 27], "29": [13, 15], "30": [27, 29], "31": [23, 27], "32": [13, 15, 29, 31], "33": [4, 27, 29], "34": [4, 26, 29], "35": [4, 29, 34], "36": [33, 34, 35], "37": [31, 34, 35], "38": [31, 34, 36], "39": [31, 37], "40": [31, 38], "41": [34, 37], "42": [10, 23, 31, 38, 41], "43": [34], "44": [15, 29, 31, 42, 43], "45": [14, 29, 30, 42, 44], "46": [3, 11, 29, 31, 34], "47": [4, 14, 31, 41, 46], "48": [8, 11, 47]};
  const SPOT = {"1": [222.7, 386.0], "2": [264.2, 367.4], "3": [160.4, 348.8], "4": [118.8, 386.0], "5": [264.2, 330.2], "6": [56.5, 330.2], "7": [285.0, 311.6], "8": [222.7, 293.0], "9": [285.0, 274.4], "10": [160.4, 255.8], "11": [98.1, 274.4], "12": [285.0, 237.2], "13": [77.3, 255.8], "14": [15.0, 237.2], "15": [56.5, 237.2], "16": [181.2, 218.6], "17": [285.0, 200.0], "18": [222.7, 200.0], "19": [243.5, 181.4], "20": [264.2, 162.8], "21": [264.2, 144.2], "22": [222.7, 144.2], "23": [181.2, 125.6], "24": [243.5, 107.0], "25": [264.2, 88.4], "26": [15.0, 200.0], "27": [181.2, 200.0], "28": [56.5, 181.4], "29": [77.3, 218.6], "30": [181.2, 181.4], "31": [98.1, 107.0], "32": [118.8, 88.4], "33": [139.6, 181.4], "34": [15.0, 181.4], "35": [118.8, 162.8], "36": [118.8, 144.2], "37": [35.8, 88.4], "38": [201.9, 88.4], "39": [15.0, 69.8], "40": [222.7, 69.8], "41": [56.5, 69.8], "42": [139.6, 51.2], "43": [15.0, 162.8], "44": [98.1, 32.6], "45": [139.6, 14.0], "46": [77.3, 88.4], "47": [77.3, 51.2], "48": [181.2, 32.6]};
  const TITLES = {"1": ["An equilateral triangle", "Un triángulo equilátero"], "2": ["A line carried to a point", "Una recta llevada a un punto"], "3": ["The less cut from the greater", "La menor quitada de la mayor"], "4": ["Two sides and the angle between", "Dos lados y el ángulo que forman"], "5": ["The angles at the base", "Los ángulos de la base"], "6": ["Equal angles, equal sides", "Ángulos iguales, lados iguales"], "7": ["Only one such triangle", "Sólo un triángulo así"], "8": ["Three sides equal", "Tres lados iguales"], "9": ["An angle halved", "Un ángulo en dos mitades"], "10": ["A line halved", "Una recta en dos mitades"], "11": ["A right angle from a point on the line", "Un ángulo recto desde un punto de la recta"], "12": ["A perpendicular from a point off the line", "Una perpendicular desde un punto fuera de la recta"], "13": ["Two angles on a line", "Dos ángulos sobre una recta"], "14": ["When two lines are one", "Cuando dos rectas son una"], "15": ["Opposite angles where lines cross", "Ángulos opuestos donde se cruzan dos rectas"], "16": ["The angle outside", "El ángulo de fuera"], "17": ["Any two angles of a triangle", "Dos ángulos cualesquiera de un triángulo"], "18": ["The greater side", "El lado mayor"], "19": ["The greater angle", "El ángulo mayor"], "20": ["The straight way is the shortest", "El camino recto es el más corto"], "21": ["A triangle within a triangle", "Un triángulo dentro de otro"], "22": ["A triangle from three lines", "Un triángulo con tres rectas"], "23": ["An angle carried to a point", "Un ángulo llevado a un punto"], "24": ["The wider the angle, the longer the base", "A mayor ángulo, mayor base"], "25": ["The longer the base, the wider the angle", "A mayor base, mayor ángulo"], "26": ["Two angles and one side", "Dos ángulos y un lado"], "27": ["Alternate angles equal", "Ángulos alternos iguales"], "28": ["An outside angle equal to the inside one", "Un ángulo de fuera igual al de dentro"], "29": ["What parallels do to a line across them", "Lo que hacen las paralelas con la recta que las cruza"], "30": ["Parallel to the same line", "Paralelas a la misma recta"], "31": ["A parallel through a point", "Una paralela por un punto"], "32": ["The three angles of a triangle", "Los tres ángulos de un triángulo"], "33": ["The ends of equal parallels", "Los extremos de dos paralelas iguales"], "34": ["Parallelograms", "Los paralelogramos"], "35": ["Same base, same parallels", "La misma base, las mismas paralelas"], "36": ["Equal bases, same parallels", "Bases iguales, las mismas paralelas"], "37": ["Triangles on the same base", "Triángulos sobre la misma base"], "38": ["Triangles on equal bases", "Triángulos sobre bases iguales"], "39": ["Equal triangles on the same base", "Triángulos iguales sobre la misma base"], "40": ["Equal triangles on equal bases", "Triángulos iguales sobre bases iguales"], "41": ["Twice the triangle", "El doble del triángulo"], "42": ["A parallelogram equal to a triangle", "Un paralelogramo igual a un triángulo"], "43": ["The complements", "Los complementos"], "44": ["A parallelogram on a given line", "Un paralelogramo sobre una recta dada"], "45": ["A parallelogram equal to any figure", "Un paralelogramo igual a cualquiera figura"], "46": ["A square", "Un cuadrado"], "47": ["The square on the longest side", "El cuadrado del lado mayor"], "48": ["The way back", "El camino de vuelta"]};

  // ---- The figure: which propositions a proposition needs, down to the ones that need none. ----

  const ALL = Object.keys(NEEDS).map(Number);
  const USED = Object.fromEntries(ALL.map((n) => [n, ALL.filter((k) => NEEDS[k].includes(n))]));
  /** All that is reached from a proposition, step by step, along one way of the citations. */
  function reach(n, look) {
    const by = look === 'down' ? NEEDS : USED;
    const seen = new Set();
    const visit = (k) => by[k].forEach((q) => { if (!seen.has(q)) { seen.add(q); visit(q); } });
    visit(n);
    return seen;
  }
  const listed = (list, and) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} ${and} ${list.at(-1)}`);

  const FIGURE = {
    about: 'The propositions of Book I, with a line from each to the ones that its proof cites.',
    size: [300, 402],
    minHeightPx: 640,
    says: true,
    defaults: { n: 47, look: 'down' },
    parameters: { n: { type: 'number', min: 1, max: 48, default: 47 }, look: { type: 'enum', values: ['down', 'up'], default: 'down' } },
    text: {
      en: {
        title: 'What rests on what', at: 0, n: (n) => `Proposition ${n}`, look: 'Show', looks: { down: 'what it rests on', up: 'what rests on it' }, go: (n) => `Read proposition ${n}`, row: ['Proposition', 'Title', 'Cites'],
        none: { down: (n) => `Proposition ${n} cites no other: the definitions, postulates and axioms are enough.`, up: (n) => `No other proposition of this book needs proposition ${n}.` },
        some: { down: (n, all, near) => `Proposition ${n} rests on ${all} other${all === 1 ? '' : 's'}. Its proof cites ${listed(near, 'and')}.`, up: (n, all, near) => `${all} proposition${all === 1 ? ' rests' : 's rest'} on proposition ${n}. It is cited in ${listed(near, 'and')}.` },
      },
      'es-MX': {
        title: 'Qué descansa en qué', at: 1, n: (n) => `Proposición ${n}`, look: 'Ver', looks: { down: 'en qué descansa', up: 'qué descansa en ella' }, go: (n) => `Leer la proposición ${n}`, row: ['Proposición', 'Título', 'Cita'],
        none: { down: (n) => `La proposición ${n} no cita ninguna otra: le bastan las definiciones, los postulados y los axiomas.`, up: (n) => `Ninguna otra proposición de este libro necesita la ${n}.` },
        some: { down: (n, all, near) => `La proposición ${n} descansa en otra${all === 1 ? '' : 's'} ${all}. Su demostración cita la${near.length === 1 ? '' : 's'} ${listed(near, 'y')}.`, up: (n, all, near) => `En la proposición ${n} descansa${all === 1 ? '' : 'n'} ${all} más. La cita${near.length === 1 ? '' : 'n'} la${near.length === 1 ? '' : 's'} ${listed(near, 'y')}.` },
      },
    },
    draw(s) {
      const n = Math.round(s.n);
      const cone = reach(n, s.look).add(n);
      const lines = ALL.filter((k) => cone.has(k)).flatMap((k) => NEEDS[k].filter((q) => cone.has(q)).map((q) => {
        const [a, b] = [SPOT[k], SPOT[q]];
        const d = [b[0] - a[0], b[1] - a[1]];
        const long = Math.hypot(...d);
        const [u, v] = [d[0] / long, d[1] / long];
        const near = k === n || q === n;
        return line(a[0] + u * 9, a[1] + v * 8, b[0] - u * 9, b[1] - v * 8, near ? { 'stroke-width': 2 } : { 'stroke-width': 0.8, stroke: QUIET });
      }));
      const names = ALL.map((k) => {
        const [x, y] = SPOT[k];
        const mine = k === n;
        return tag('g', { 'data-n': k, cursor: 'pointer' }, tag('rect', { x: x - 11, y: y - 9, width: 22, height: 18, fill: 'transparent' })
          + text(x, y + (mine ? 6 : 4), k, { 'text-anchor': 'middle', 'font-size': mine ? 18 : cone.has(k) ? 14 : 11.5, 'font-weight': mine ? 700 : cone.has(k) ? 600 : 400, fill: cone.has(k) ? 'currentColor' : QUIET }));
      });
      return [...lines, ...names].join('');
    },
    say(s, t) {
      const n = Math.round(s.n);
      const all = reach(n, s.look).size;
      return all === 0 ? t.none[s.look](n) : t.some[s.look](n, all, (s.look === 'down' ? NEEDS : USED)[n]);
    },
    rows(s, t) {
      const n = Math.round(s.n);
      return [n, ...[...reach(n, s.look)].sort((a, b) => (s.look === 'down' ? b - a : a - b))].map((k) => ({ [t.row[0]]: k, [t.row[1]]: TITLES[k][t.at], [t.row[2]]: NEEDS[k].join(', ') || '–' }));
    },
    controls: [
      { type: 'range', key: 'n', min: 1, max: 48, step: 1, label: (t, s) => t.n(Math.round(s.n)), value: (t, s) => `${t.n(Math.round(s.n))}. ${TITLES[Math.round(s.n)][t.at]}` },
      { type: 'select', key: 'look', label: (t) => t.look, options: (t) => Object.entries(t.looks) },
      { type: 'goto', to: (s) => `eu-4${String(Math.round(s.n)).padStart(2, '0')}`, label: (t, s) => t.go(Math.round(s.n)) },
    ],
    wire({ drawing, go }) { drawing.addEventListener('click', (e) => { const g = e.target.closest('[data-n]'); if (g) go({ n: Number(g.dataset.n) }); }); },
    summary: {
      en: 'The 48 propositions in rows. The lowest rows cite nothing before them; every other stands above all that its proof cites. Lines lead from the chosen proposition to all it rests on.',
      'es-MX': 'Las 48 proposiciones en filas. Las de abajo no citan nada anterior; cada una de las demás está encima de todo lo que cita su demostración. De la proposición elegida salen líneas hacia todas aquellas en las que descansa.',
    },
    plates: [
      { id: 'proposition-1', params: { n: 1, look: 'up' }, label: { en: 'What rests on proposition 1', 'es-MX': 'Lo que descansa en la proposición 1' } },
      { id: 'proposition-4', params: { n: 4, look: 'up' }, label: { en: 'What rests on proposition 4', 'es-MX': 'Lo que descansa en la proposición 4' } },
      { id: 'proposition-16', params: { n: 16, look: 'down' }, label: { en: 'What proposition 16 rests on', 'es-MX': 'En qué descansa la proposición 16' } },
      { id: 'proposition-47', params: { n: 47, look: 'down' }, label: { en: 'What proposition 47 rests on', 'es-MX': 'En qué descansa la proposición 47' } },
    ],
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
