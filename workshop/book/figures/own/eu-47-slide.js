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
