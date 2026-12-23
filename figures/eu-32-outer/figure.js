// The second corollary of Proposition 32, drawn step by step. Change its measures: what the text proves stays true.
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

  // ---- Shared by the figures of the Elements: a drawing is told as points and steps, and the rest is made from them. ----
  // A step is [kind, ...items]. An item is a thing to draw, or something said of things already drawn:
  //   'AB' line   'o:AB' circle, centre A, through B   '∠ABC' angle   '△ABC' '▱ABCD' '□ABCD' '⬠ABCDE' figures   '.D' a point   '!AB' taken away
  //   '~AB' drawn and not said
  //   'AB=CD'  '∠ABC>∠ACB'  'BA+AC>BC'  '▱ABCD=2△EBC'  '∠ABC+∠CBD=2' (two right angles)  'AB∥CD'  'AB²+AC²=BC²'
  // A small letter is a point with no name. `names` gives one letter to a line, an angle or a figure.

  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const turn = (v, deg) => { const r = (deg * Math.PI) / 180; return [v[0] * Math.cos(r) - v[1] * Math.sin(r), v[0] * Math.sin(r) + v[1] * Math.cos(r)]; };
  /** The point at distance `d` from `a`, on the way to `b`. */
  const along = (a, b, d) => mix(a, b, d / far(a, b));
  /** The third corner of the equilateral triangle on `a b`: to the left of the way from `a` to `b` on the screen, or to the right with side −1. */
  const apex = (a, b, side = 1) => add(a, turn(sub(b, a), -60 * side));
  /** Where the line a b meets the line c d. */
  const cross = (a, b, c, d) => { const [u, v, w] = [sub(b, a), sub(d, c), sub(c, a)]; return add(a, u, (w[0] * v[1] - w[1] * v[0]) / (u[0] * v[1] - u[1] * v[0])); };
  /** Where two circles meet: the crossing to the left of the way from one centre to the other, or to the right with side −1. */
  const meet = (c, r, d, q, side = 1) => { const m = far(c, d); const x = (m * m + r * r - q * q) / (2 * m); const y = Math.sqrt(Math.max(0, r * r - x * x)); const u = mix([0, 0], sub(d, c), 1 / m); return add(add(c, u, x), [u[1], -u[0]], y * side); };
  /** From here to there, for a polar step on the screen: 0 looks right, 90 looks up. */
  const polar = (from, deg, d) => add(from, turn([d, 0], -deg));

  const NOUN = {
    en: { '∠': 'angle', '△': 'triangle', '▱': 'parallelogram', '□': 'square', '⬠': 'figure', '-': 'line', 1: 'a right angle', 2: 'two right angles', 4: 'four right angles', 6: 'six right angles', squared: 'square of', circle: (c, d) => `circle with centre ${c}, at the distance ${d}`, point: 'point' },
    'es-MX': { '∠': 'ángulo', '△': 'triángulo', '▱': 'paralelogramo', '□': 'cuadrado', '⬠': 'figura', '-': 'recta', 1: 'un recto', 2: 'dos rectos', 4: 'cuatro rectos', 6: 'seis rectos', squared: 'cuadrado de', circle: (c, d) => `círculo de centro ${c} y distancia ${d}`, point: 'punto' },
  };
  const VERB = {
    en: { given: 'Given', take: 'Taken', draw: 'Drawn', so: 'Then', suppose: 'Supposed, and it cannot be', laid: (a, b) => `The ${a} is laid on the ${b}.` },
    'es-MX': { given: 'Se da', take: 'Se toma', draw: 'Se traza', so: 'Entonces', suppose: 'Se supone, y no puede ser', laid: (a, b) => `El ${a} se pone sobre el ${b}.` },
  };
  const SAYS = { '=': { en: '=', 'es-MX': '=' }, '>': { en: '>', 'es-MX': '>' }, '<': { en: '<', 'es-MX': '<' }, '∥': { en: 'parallel to', 'es-MX': 'paralela a' } };

  function EUCLID(spec) {
    const names = spec.names ?? {};
    const alias = spec.alias ?? {};
    const free = spec.free ?? {};
    const last = spec.steps.length - 1;
    const claims = (item) => /[=><∥]/.test(item);
    const terms = (claim) => claim.split(/[=><∥]/).map((side) => side.split('+'));
    const bare = (term) => term.replace(/^\d(?=.)/, '').replace(/²$/, '');
    const under = (thing) => names[thing] ?? thing;
    const isLine = (thing) => /^[A-Za-z]{2}$/.test(thing);
    const corners = (thing) => [...under(thing).replace(/^(o:|[∠△▱□⬠.])/, '')];
    /** The things an item puts on the paper. */
    const things = (item) => (item[0] === '~' ? things(item.slice(1)) : claims(item) ? terms(item).flat().map(bare).filter((q) => !/^\d$/.test(q)) : [item]);

    // ---- The reader's values, and the points they give. ----
    const params = Object.entries(free).flatMap(([p, f]) => (f.min !== undefined ? [[`${p.toLowerCase()}Size`, f.min, f.max, f.at, f.step ?? 1]] : [...(f.x ? [[`${p.toLowerCase()}X`, ...f.x, f.at[0], 1]] : []), ...(f.y ? [[`${p.toLowerCase()}Y`, ...f.y, f.at[1], 1]] : [])]));
    const freed = (s) => Object.fromEntries(Object.entries(free).map(([p, f]) => [p, f.min !== undefined ? s[`${p.toLowerCase()}Size`] : [f.x ? s[`${p.toLowerCase()}X`] : f.at[0], f.y ? s[`${p.toLowerCase()}Y`] : f.at[1]]]));
    function place(s) {
      const f = freed(s);
      const [low, high] = [Math.floor(s.step), Math.ceil(s.step)];
      const [a, b] = [spec.points(f, low), spec.points(f, high)];
      return low === high ? a : Object.fromEntries(Object.keys(b).map((k) => [k, mix(a[k], b[k], s.step - low)]));
    }

    // ---- Measures. Lines in tenths of the drawing's unit, angles in degrees, figures in their squares. ----
    const angleAt = (p, [a, b, c]) => { const [u, v] = [sub(p[a], p[b]), sub(p[c], p[b])]; return (Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]) * 180) / Math.PI; };
    function measure(p, thing) {
      const t = under(thing);
      const c = corners(thing);
      if (t[0] === '∠') return Math.abs(angleAt(p, c));
      if (isLine(t)) return far(p[c[0]], p[c[1]]) / 10;
      return Math.abs(c.reduce((sum, q, i) => { const [a, b] = [p[q], p[c[(i + 1) % c.length]]]; return sum + a[0] * b[1] - a[1] * b[0]; }, 0)) / 200;
    }
    const worth = (p, term) => {
      if (/^\d$/.test(term)) return Number(term) * 90;
      const m = measure(p, bare(term));
      return term.endsWith('²') ? m * m : m * (/^\d/.test(term) ? Number(term[0]) : 1);
    };
    /** Whether what a claim says is so in the drawing. */
    function holds(p, claim) {
      const sign = claim.match(/[=><∥]/)[0];
      if (sign === '∥') { const [u, v] = terms(claim).map(([t]) => { const [a, b] = corners(t); return sub(p[b], p[a]); }); return Math.abs(u[0] * v[1] - u[1] * v[0]) / Math.hypot(...u) / Math.hypot(...v) < 1e-3; }
      const sides = terms(claim).map((side) => side.reduce((q, term) => q + worth(p, term), 0));
      return sides.slice(1).every((v, i) => (sign === '=' ? Math.abs(v - sides[i]) < 0.005 * Math.max(1, v) : sign === '>' ? sides[i] > v + 0.05 : sides[i] < v - 0.05));
    }

    // ---- Words. ----
    const spoken = (thing, lang) => {
      const n = NOUN[lang];
      const t = under(thing);
      if (thing.startsWith('o:')) return n.circle(thing[2], thing.slice(2));
      if (thing[0] === '.') return `${n.point} ${thing[1]}`;
      if (names[thing]) return `${n[isLine(t) ? '-' : t[0]]} ${thing}`;
      if (isLine(thing)) return thing;
      // An angle with an arm that has no name is told by its corner.
      if (thing[0] === '∠' && /[a-z]/.test(thing)) return lang === 'en' ? `outer angle at ${thing[2]}` : `ángulo exterior en ${thing[2]}`;
      return `${n[thing[0]]} ${alias[thing] ?? thing.slice(1)}`;
    };
    const termSaid = (term, lang) => (/^\d$/.test(term) ? NOUN[lang][term] : term.endsWith('²') ? `${NOUN[lang].squared} ${bare(term)}` : /^\d/.test(term) ? `${term[0]} × ${spoken(bare(term), lang)}` : spoken(term, lang));
    const said = (item, lang) => (claims(item) ? terms(item).map((side) => side.map((q) => termSaid(q, lang)).join(' + ')).join(` ${SAYS[item.match(/[=><∥]/)[0]][lang]} `) : spoken(item, lang));
    // What has a corner with no name is drawn and not said; so is a point given beside the lines through it.
    const silent = (kind, item) => '!~'.includes(item[0]) || (item[0] === '.' && kind !== 'take' && !(kind === 'given' && spec.steps[0].includes(item) && spec.sayPoints)) || (!claims(item) && !names[item] && /[a-z]/.test(item.replace(/^o:/, '')));
    function sentence(k, lang) {
      const [kind, ...items] = spec.steps[k];
      if (kind === 'laid') return VERB[lang].laid(...items.map((i) => spoken(i, lang)));
      return `${VERB[lang][kind]}: ${items.filter((i) => !silent(kind, i)).map((i) => said(i, lang)).join(', ')}.`;
    }

    // ---- Drawing. ----
    const W = spec.w ?? 300;
    const H = spec.h;
    /** Sorts what is said to be equal, or parallel, into families, each with its own mark. */
    function families(k, sign, fits) {
      const list = [];
      spec.steps.slice(0, k + 1).forEach(([kind, ...items]) => { if (kind !== 'suppose') items.filter((i) => i.includes(sign)).forEach((claim) => {
        const sides = terms(claim);
        if (sides.some((s) => s.length > 1)) return;
        const members = sides.flat().filter((q) => fits(q));
        const same = (a, b) => [...under(a)].sort().join('') === [...under(b)].sort().join('') && (under(a)[0] !== '∠' || under(a)[2] === under(b)[2]);
        if (members.length < 2) return;
        const touching = list.filter((f) => f.some((m) => members.some((q) => same(m, q))));
        const merged = [...new Set([...touching.flat(), ...members])];
        const spot = touching.length ? list.indexOf(touching[0]) : list.length;
        touching.forEach((f) => list.splice(list.indexOf(f), 1));
        list.splice(spot, 0, merged);
      }); });
      return list;
    }
    const strokes = (now, guess) => ({ 'stroke-width': now ? 2.5 : 1.2, ...(guess ? { 'stroke-dasharray': '5 4' } : {}) });

    /** What an earlier step put on the paper and a later one, up to step k, took away again. */
    function away(k) {
      const gone = new Set();
      spec.steps.slice(0, k + 1).forEach(([, ...items]) => items.forEach((i) => { if (i[0] === '!') gone.add(i.slice(1)); else [i, ...things(i), ...things(i).flatMap((q) => corners(q).map((c) => `.${c}`))].forEach((q) => gone.delete(q)); }));
      return gone;
    }

    function drawAll(s) {
      const p = place(s);
      const k = Math.ceil(s.step);
      const part = s.step === k ? 1 : s.step - (k - 1);
      const out = { fill: [], line: [], mark: [], point: [] };
      const gone = away(k);
      const drawn = new Set();
      const angles = [];
      const known = new Map();
      const segment = (a, b, o, grow) => { const e = grow < 1 ? mix(p[a], p[b], grow) : p[b]; out.line.push(line(...p[a], ...e, { 'stroke-linecap': 'round', ...o })); };
      for (let i = 0; i <= k; i += 1) {
        const [kind, ...items] = spec.steps[i];
        const now = i === k && k > 0;
        const grow = i === k ? part : 1;
        if (kind === 'laid') {
          const [from, to] = items.map(corners);
          const spots = from.map((q, n) => mix(p[q], p[to[n]], grow));
          out.fill.push(poly(spots, { fill: 'currentColor', 'fill-opacity': now ? 0.22 : 0.08, 'stroke-width': now ? 2.5 : 1.2, 'stroke-linejoin': 'round' }));
          continue;
        }
        const guess = kind === 'suppose';
        items.filter((it) => it[0] !== '!').forEach((item) => things(item).forEach((thing) => {
          if (gone.has(thing) || gone.has(item)) return;
          const t = under(thing);
          const c = corners(thing);
          if (!names[thing]) c.forEach((q) => { if (/[A-Z]/.test(q) && !known.has(q) && !gone.has(`.${q}`)) known.set(q, i); });
          else known.set(thing, i);
          if (t[0] === '.') return;
          if (t.startsWith('o:')) {
            const r = far(p[c[0]], p[c[1]]);
            const [a, b] = spec.arcs?.[t] ?? [0, 360];
            const start = spec.arcs?.[t] ? a : (-Math.atan2(p[c[1]][1] - p[c[0]][1], p[c[1]][0] - p[c[0]][0]) * 180) / Math.PI;
            const sweep = (b - a) * grow;
            if (sweep >= 359.9) out.line.push(circle(...p[c[0]], r, strokes(now, guess)));
            else { const [u, v] = [polar(p[c[0]], start, r), polar(p[c[0]], start + sweep, r)]; out.line.push(path(`M ${at(u[0])} ${at(u[1])} A ${at(r)} ${at(r)} 0 ${sweep > 180 ? 1 : 0} 0 ${at(v[0])} ${at(v[1])}`, strokes(now, guess))); }
            return;
          }
          if (t[0] === '∠') { const had = angles.find((q) => q.key === [c[1], ...[c[0], c[2]].sort()].join('')); if (had) { had.now ||= now; if (now) had.grow = 1; } else angles.push({ c, now, grow, key: [c[1], ...[c[0], c[2]].sort()].join('') }); return; }
          if (isLine(t)) {
            const key = [...t].sort().join('');
            if (drawn.has(key) && !now) return;
            drawn.add(key);
            segment(c[0], c[1], strokes(now, guess), claims(item) ? 1 : grow);
            return;
          }
          const edge = kind === 'given' || kind === 'draw' || kind === 'suppose';
          out.fill.push(poly(c.map((q) => p[q]), { fill: 'currentColor', 'fill-opacity': (now ? 0.2 : 0.07) * grow, stroke: false, 'stroke-width': false }));
          c.forEach((q, n) => { const key = [q, c[(n + 1) % c.length]].sort().join(''); if (edge && (!drawn.has(key) || now)) { drawn.add(key); segment(q, c[(n + 1) % c.length], strokes(now, guess), grow); } });
        }));
      }

      // Marks: as many strokes across a line, or arcs in an angle, as its family has in the order of the proof.
      families(k, '=', (q) => isLine(under(q))).forEach((f, n) => f.forEach((q) => {
        const [a, b] = corners(q).map((c) => p[c]);
        const d = sub(b, a); const m = far(a, b); if (m < 6) return;
        const u = [d[0] / m, d[1] / m];
        for (let i = 0; i <= n % 4; i += 1) { const c = add(mix(a, b, 0.5), u, (i - (n % 4) / 2) * 4); out.mark.push(line(c[0] - u[1] * 5, c[1] + u[0] * 5, c[0] + u[1] * 5, c[1] - u[0] * 5, { 'stroke-width': 1.3 })); }
      }));
      families(k, '∥', () => true).forEach((f, n) => f.forEach((q) => {
        const [a, b] = corners(q).map((c) => p[c]);
        const m = far(a, b); let u = mix([0, 0], sub(b, a), 1 / m);
        if (u[0] < -0.01 || (Math.abs(u[0]) <= 0.01 && u[1] > 0)) u = [-u[0], -u[1]];
        for (let i = 0; i <= n % 3; i += 1) { const c = add(mix(a, b, 0.64), u, i * 5); const wing = (side) => add(c, add(mix([0, 0], u, -6), [-u[1] * 4.5 * side, u[0] * 4.5 * side])); out.mark.push(path(`M ${wing(1).map(at).join(' ')} L ${c.map(at).join(' ')} L ${wing(-1).map(at).join(' ')}`, { 'stroke-width': 1.3 })); }
      }));
      const sorted = families(k, '=', (q) => under(q)[0] === '∠').map((f) => f.map((q) => { const c = corners(q); return [c[1], ...[c[0], c[2]].sort()].join(''); }));
      const at0 = {};
      angles.forEach((g) => {
        const size = angleAt(p, g.c);
        const v = p[g.c[1]];
        const start = (Math.atan2(p[g.c[0]][1] - v[1], p[g.c[0]][0] - v[0]) * 180) / Math.PI;
        const ray = (deg, r) => add(v, turn([r, 0], deg));
        const r0 = 15 + 6 * (at0[g.c[1]] = (at0[g.c[1]] ?? -1) + 1);
        if (Math.abs(Math.abs(size) - 90) < 0.06) {
          const [a, b] = [ray(start, 10), ray(start + size, 10)];
          out.mark.push(path(`M ${a.map(at).join(' ')} L ${add(a, sub(b, v)).map(at).join(' ')} L ${b.map(at).join(' ')}`, { 'stroke-width': g.now ? 2 : 1.2, opacity: g.grow }));
          return;
        }
        const n = sorted.findIndex((f) => f.includes(g.key));
        const arc = (r) => { const [a, b] = [ray(start, r), ray(start + size * g.grow, r)]; return `M ${a.map(at).join(' ')} A ${at(r)} ${at(r)} 0 0 ${size > 0 ? 1 : 0} ${b.map(at).join(' ')}`; };
        if (g.now) out.fill.push(path(`${arc(r0)} L ${v.map(at).join(' ')} Z`, { fill: 'currentColor', 'fill-opacity': 0.28, stroke: false, 'stroke-width': false }));
        for (let i = 0; i <= Math.max(0, n) % 4; i += 1) out.mark.push(path(arc(r0 + i * 2.8), { 'stroke-width': g.now ? 1.6 : 1, opacity: g.now || k === 0 ? undefined : 0.5 }));
      });

      // Letters: each in the widest opening around its point, reckoned with every line of the whole drawing, so none moves as the steps go by.
      const all = spec.steps.flatMap(([kind, ...items]) => (kind === 'laid' ? [] : items.filter((i) => i[0] !== '!').flatMap(things))).filter((q) => !gone.has(q)).map(under);
      const lines = all.flatMap((t) => { const c = corners(t); return isLine(t) ? [c] : /^[△▱□⬠]/.test(t) ? c.map((q, i) => [q, c[(i + 1) % c.length]]) : t[0] === '∠' ? [[c[1], c[0]], [c[1], c[2]]] : []; });
      const rounds = all.filter((t) => t.startsWith('o:')).map((t) => corners(t));
      const set = [];
      const placed = [];
      const toLine = (c, A, B) => { const [dx, dy] = [B[0] - A[0], B[1] - A[1]]; const u = Math.min(1, Math.max(0, ((c[0] - A[0]) * dx + (c[1] - A[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(c[0] - A[0] - dx * u, c[1] - A[1] - dy * u); };
      const ends = [...new Set(lines.map((q) => [...q].sort().join('')))].map(([a, b]) => [p[a], p[b]]);
      // The openings that hold an angle's mark, at any step: a letter there would be under it.
      const wedges = all.filter((t) => t[0] === '∠').map((t) => { const c = corners(t); const size = angleAt(p, c); const from = (Math.atan2(p[c[0]][1] - p[c[1]][1], p[c[0]][0] - p[c[1]][0]) * 180) / Math.PI; return { v: c[1], has: (deg) => { const d = ((((deg - from) * Math.sign(size)) % 360) + 360) % 360; return d < Math.abs(size) + 12 || d > 348; } }; });
      known.forEach((_, q) => {
        if (names[q]) { const c = corners(q); const m = c.reduce((sum, n) => add(sum, p[n], 1 / c.length), [0, 0]); const t = under(q); const spot = spec.labels?.[q] ?? (isLine(t) ? add(p[c[0]], [-11, 0]) : t[0] === '∠' ? add(p[c[1]], [-9, 5]) : m); out.point.push(text(spot[0], spot[1] + 5, q, { 'font-family': SERIF, 'font-style': 'italic', 'font-size': 17, 'text-anchor': 'middle' })); return; }
        const v = p[q];
        if (set.some((o) => far(p[o], v) < 3)) return;
        set.push(q);
        // Every way out of the point is tried: the letter goes where it keeps clearest of the lines, of the letters already set and of the edge.
        const off = spec.nudge?.[q] ?? [0, 0];
        const gapTo = (c) => Math.min(20, ...near.map(([A, B]) => toLine(c, A, B)), ...rounds.map(([o, d]) => Math.abs(far(p[o], c) - far(p[o], p[d]))));
        const near = ends.filter(([A, B]) => toLine(v, A, B) < 45);
        let spot = v; let best = -Infinity;
        for (let deg = 0; deg < 360; deg += 15) for (const r of [11.5, 14, 17, 30]) {
          const c = add(polar(v, deg, r), off);
          const out0 = c[0] < 8 || c[0] > W - 8 || c[1] < 8 || c[1] > H - 8;
          const score = Math.min(10.5, gapTo(c)) * 3 - (r - 11.5) * 0.55 - wedges.reduce((sum, w) => sum + (w.v === q && r < 30 && w.has(-deg) ? 14 : 0), 0) + Math.sin((deg * Math.PI) / 180) * 0.8 - (out0 ? 60 : 0) - placed.reduce((sum, o) => sum + Math.max(0, 15 - far(o, c)) * 4, 0) - Object.keys(p).reduce((sum, o) => sum + (o !== q && /[A-Z]/.test(o) ? Math.max(0, 9 - far(p[o], c)) * 2 : 0), 0);
          if (score > best) { best = score; spot = c; }
        }
        placed.push(spot);
        const shown = known.get(q) === k ? Math.min(1, part * 2) : 1;
        out.point.push(circle(...v, 2.1, { fill: 'currentColor', stroke: 'none', opacity: shown }));
        out.point.push(text(spot[0], spot[1] + 5.4, q, { 'font-family': SERIF, 'font-style': 'italic', 'font-size': 17, 'text-anchor': 'middle', opacity: shown, 'data-spot': false }));
        spec.seen?.(q, spot, v);
      });
      Object.entries(free).forEach(([q, f]) => { if (f.at instanceof Array && known.has(q)) out.point.push(tag('g', { class: 'grab', 'data-grab': q, opacity: 0 }, circle(...p[q], 6, { 'stroke-width': 1.2 }) + circle(...p[q], 20, { fill: 'transparent', stroke: 'none' }))); });
      return [...out.fill, ...out.line, ...out.mark, ...out.point].join('');
    }

    // ---- What the page is told. ----
    const movers = Object.keys(free).filter((q) => free[q].at instanceof Array);
    const steps = { en: { back: 'Back', next: 'Next', run: 'Run', stop: 'Stop', again: 'From the start', count: (a, b) => `${a + 1} of ${b + 1}` }, 'es-MX': { back: 'Atrás', next: 'Siguiente', run: 'Correr', stop: 'Detener', again: 'Desde el principio', count: (a, b) => `${a + 1} de ${b + 1}` } };
    const lang = (l) => ({ title: spec.title[l], lang: l, steps: steps[l], row: l === 'en' ? ['What is measured', 'Measure'] : ['Lo que se mide', 'Medida'] });
    const num = (v, l) => (Math.round(v * 10) / 10).toLocaleString(l, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const words = { en: { x: (q) => `${q}, to the sides`, y: (q) => `${q}, up and down`, step: (a, b) => `Step ${a} of ${b}.` }, 'es-MX': { x: (q) => `${q}, a los lados`, y: (q) => `${q}, arriba y abajo`, step: (a, b) => `Paso ${a} de ${b}.` } };
    const caption = { en: `${spec.what?.en ?? `Proposition ${spec.n}`}, drawn step by step.${movers.length ? ` Move ${movers.join(', ')}: what the text proves stays true.` : params.length ? ' Change its measures: what the text proves stays true.' : ''}`, 'es-MX': `${spec.what?.['es-MX'] ?? `Proposición ${spec.n}`}, trazada paso a paso.${movers.length ? ` Al mover ${movers.join(', ')}, lo que el texto demuestra sigue siendo cierto.` : params.length ? ' Al cambiar sus medidas, lo que el texto demuestra sigue siendo cierto.' : ''}` };
    const shown = [...new Set(spec.scene ?? [last, 0])];
    const wideHigh = (W / H);
    const minHeightPx = Math.ceil(Math.max(280 / wideHigh + 48 + 92 + 44 * params.length, 335 / wideHigh + 48 + 48 + 44 * params.length) + 14);
    return {
      about: `${caption.en}`, spec, holds, place, last, params,
      size: [W, H], minHeightPx, says: true, glide: ['step'], glideMs: 800,
      defaults: { step: 0, ...Object.fromEntries(params.map(([k, , , d]) => [k, d])) },
      parameters: { step: { type: 'number', min: 0, max: last, default: 0, step: 1 }, ...Object.fromEntries(params.map(([k, min, max, d, step]) => [k, { type: 'number', min, max, default: d, step }])) },
      max: { step: () => last },
      text: { en: lang('en'), 'es-MX': lang('es-MX') },
      draw: (s) => drawAll(s),
      say: (s, t) => sentence(Math.round(s.step), t.lang),
      rows(s, t) {
        const k = Math.round(s.step);
        const p = place({ ...s, step: k });
        const list = new Map();
        const off = away(k);
        const here = (i) => spec.steps[i].slice(1).filter((item) => item[0] !== '!' && !off.has(item) && !things(item).some((q) => off.has(q) || corners(q).some((c) => off.has(`.${c}`))));
        const put = (q) => { if (/^\d$/.test(q)) return; const key = termSaid(q, t.lang); if (!list.has(key)) list.set(key, `${num(worth(p, q), t.lang)}${under(bare(q))[0] === '∠' ? '°' : ''}`); };
        for (let i = k; i >= 0 && list.size < 12; i -= 1) here(i).forEach((item) => { if (spec.steps[i][0] === 'laid') return; if (claims(item)) terms(item).flat().forEach(put); });
        if (list.size === 0) for (let i = k; i >= 0; i -= 1) here(i).filter((q) => !/^[.~o]/.test(q) && !silent('draw', q)).forEach(put);
        return [...list].map(([a, b]) => ({ [t.row[0]]: a, [t.row[1]]: b }));
      },
      controls: [
        { type: 'steps', key: 'step', everyMs: 1900, words: (t) => t.steps },
        ...Object.entries(free).flatMap(([q, f]) => (f.min !== undefined
          ? [{ type: 'range', key: `${q.toLowerCase()}Size`, min: f.min, max: f.max, step: f.step ?? 1, label: (t) => f.says[t.lang] }]
          : ['x', 'y'].filter((d) => f[d]).map((d) => ({ type: 'range', key: `${q.toLowerCase()}${d.toUpperCase()}`, min: f[d][0], max: f[d][1], step: 1, label: (t) => words[t.lang][d](q) })))),
      ],
      wire({ drawing, state, stop, show, report }) {
        let held = null;
        const spot = (e) => { const m = drawing.getScreenCTM().inverse(); return [e.clientX * m.a + e.clientY * m.c + m.e, e.clientX * m.b + e.clientY * m.d + m.f]; };
        const end = () => { if (held) { held = null; report(); } };
        drawing.addEventListener('pointerdown', (e) => { const g = e.target.closest('[data-grab]'); if (!g) return; held = g.dataset.grab; stop(); drawing.setPointerCapture(e.pointerId); e.preventDefault(); });
        drawing.addEventListener('pointermove', (e) => {
          if (!held) return;
          const f = free[held];
          spot(e).forEach((v, i) => { const d = 'xy'[i]; if (f[d]) state[`${held.toLowerCase()}${d.toUpperCase()}`] = Math.round(Math.min(f[d][1], Math.max(f[d][0], v))); });
          show();
        });
        drawing.addEventListener('pointerup', end);
        drawing.addEventListener('pointercancel', end);
      },
      summary: caption,
      plates: shown.map((k) => ({ id: `step-${k + 1}`, params: { step: k }, label: { en: `${words.en.step(k + 1, last + 1)} ${sentence(k, 'en')}`, 'es-MX': `${words['es-MX'].step(k + 1, last + 1)} ${sentence(k, 'es-MX')}` } })),
    };
  }

  const FIGURE = EUCLID({ n: 32, what: { en: 'The second corollary of Proposition 32', 'es-MX': 'El segundo corolario de la proposición 32' }, title: { en: 'The angles around any figure', 'es-MX': 'Los ángulos exteriores de cualquier figura' }, h: 216,
    free: { S: { min: 4, max: 100, at: 100, step: 4, says: { en: 'Size of the figure', 'es-MX': 'Tamaño de la figura' } } },
    points: ({ S }) => { const m = [150, 108]; const k = S / 100; const set = { A: [150, 34], E: [84, 84], G: [104, 168], H: [196, 170], C: [220, 88] }; const q = Object.fromEntries(Object.entries(set).map(([n, v]) => [n, mix(m, v, k)])); const out = (from, to) => along(q[to], q[from], far(q[from], q[to]) + 34); const beyond = (from, by) => { const d = far(set[from], set[by]); return add(q[by], sub(set[by], set[from]), 34 / d); }; void out; return { ...q, B: q.C, C: q.A, D: beyond('A', 'C'), A: q.H, e: beyond('C', 'H'), g: beyond('H', 'G'), h: beyond('G', 'E'), j: beyond('E', 'A') }; },
    steps: [['given', '⬠CBAGE'], ['draw', 'BD', 'Ae', 'Gg', 'Eh', 'Cj'], ['so', '∠ABC+∠ABD=2'], ['so', '∠ABD+∠GAe+∠EGg+∠CEh+∠BCj=4']], scene: [3] });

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
