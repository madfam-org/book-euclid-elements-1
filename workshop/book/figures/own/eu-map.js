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
