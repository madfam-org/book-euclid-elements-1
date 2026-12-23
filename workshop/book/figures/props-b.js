//== eu-25
const FIGURE = EUCLID({ n: 25, title: { en: 'The longer the base, the wider the angle', 'es-MX': 'A mayor base, mayor ángulo' }, h: 164,
  free: { F: { min: 24, max: 46, at: 34, says: { en: 'Angle EDF', 'es-MX': 'Ángulo EDF' } } },
  points: ({ F: w }) => { const [A, D] = [[66, 26], [214, 26]]; const [ab, ac] = [104, 118]; return { A, B: polar(A, 248, ab), C: polar(A, 308, ac), D, E: polar(D, 248, ab), F: polar(D, 248 + w, ac) }; },
  steps: [['given', '△ABC', '△DEF', 'AB=DE', 'AC=DF', 'BC>EF'], ['suppose', '∠BAC=∠EDF'], ['suppose', '∠BAC<∠EDF'], ['so', '∠BAC>∠EDF']], scene: [0, 3] });
//== eu-26
const FIGURE = EUCLID({ n: 26, title: { en: 'Two angles and one side', 'es-MX': 'Dos ángulos y un lado' }, h: 164,
  free: { A: { at: [58, 30], x: [36, 100], y: [24, 62] } },
  points: ({ A }) => { const [B, C] = [[18, 138], [122, 138]]; const go = (q) => add(q, [158, 0]); return { A, B, C, D: go(A), E: go(B), F: go(C), G: mix(A, B, 0.28), H: mix(B, C, 0.7) }; },
  steps: [['given', '△ABC', '△DEF', '∠ABC=∠DEF', '∠BCA=∠EFD', 'BC=EF'], ['suppose', 'BG=DE', 'GC'], ['so', 'AB=DE', 'AC=DF', '∠BAC=∠EDF', '!GC', '!BG=DE', '!.G'], ['given', 'AB=DE', '!BC=EF', '!∠BAC=∠EDF', '!AC=DF', '!∠BAC', '!∠EDF'], ['suppose', 'BH=EF', 'AH'], ['so', 'BC=EF', 'AC=DF', '∠BAC=∠EDF', '!AH', '!BH=EF', '!.H']], scene: [0, 2, 3, 5] });
//== eu-27
const FIGURE = EUCLID({ n: 27, title: { en: 'Alternate angles equal', 'es-MX': 'Ángulos alternos iguales' }, h: 164,
  free: { E: { at: [92, 46], x: [50, 160] } },
  points: ({ E }) => { const F = [126, 118]; return { A: [16, 46], B: [206, 46], C: [16, 118], D: [206, 118], E, F, e: mix(F, E, 1.36), f: mix(E, F, 1.36), G: [280, 82] }; },
  steps: [['given', 'AB', 'CD', 'ef', 'EF', '∠AEF=∠EFD'], ['suppose', 'BG', 'DG'], ['suppose', '∠AEF>∠EFG'], ['so', 'AB∥CD', '!BG', '!DG', '!.G', '!∠EFG', '!∠AEF>∠EFG']], scene: [0, 2, 3] });
//== eu-28
const FIGURE = EUCLID({ n: 28, title: { en: 'An outside angle equal to the inside one', 'es-MX': 'Un ángulo de fuera igual al de dentro' }, h: 186,
  free: { G: { at: [132, 64], x: [104, 200] } },
  points: ({ G }) => { const H = [164, 126]; return { A: [18, 64], B: [282, 64], C: [18, 126], D: [282, 126], G, H, E: mix(H, G, 1.62), F: mix(G, H, 1.62) }; },
  steps: [['given', 'AB', 'CD', 'EF', '∠EGB=∠GHD', '.G', '.H'], ['so', '∠AGH=∠EGB'], ['so', '∠AGH=∠GHD', 'AB∥CD'], ['given', '∠BGH+∠GHD=2'], ['so', '∠AGH+∠BGH=2'], ['so', '∠AGH=∠GHD', 'AB∥CD']], scene: [0, 2, 5] });
//== eu-29
const FIGURE = EUCLID({ n: 29, title: { en: 'What parallels do to a line across them', 'es-MX': 'Lo que hacen las paralelas con la recta que las cruza' }, h: 186,
  free: { G: { at: [132, 64], x: [104, 200] } },
  points: ({ G }) => { const H = [164, 126]; return { A: [18, 64], B: [282, 64], C: [18, 126], D: [282, 126], G, H, E: mix(H, G, 1.62), F: mix(G, H, 1.62) }; },
  steps: [['given', 'AB∥CD', 'EF', '.G', '.H'], ['suppose', '∠AGH>∠GHD'], ['so', '∠AGH=∠GHD'], ['so', '∠EGB=∠GHD'], ['so', '∠BGH+∠GHD=2']], scene: [0, 4] });
//== eu-30
const FIGURE = EUCLID({ n: 30, title: { en: 'Parallel to the same line', 'es-MX': 'Paralelas a la misma recta' }, h: 190,
  free: { G: { at: [122, 42], x: [90, 210] } },
  points: ({ G }) => { const K = [178, 150]; return { A: [18, 42], B: [282, 42], E: [18, 96], F: [282, 96], C: [18, 150], D: [282, 150], G, K, H: mix(G, K, 0.5), g: mix(K, G, 1.2), k: mix(G, K, 1.2) }; },
  steps: [['given', 'AB∥EF', 'CD∥EF'], ['draw', 'gk', '.G', '.H', '.K'], ['so', '∠AGH=∠GHF'], ['so', '∠GHF=∠GKD'], ['so', '∠AGK=∠GKD', 'AB∥CD']], sayPoints: true, scene: [0, 2, 4] });
//== eu-31
const FIGURE = EUCLID({ n: 31, title: { en: 'A parallel through a point', 'es-MX': 'Una paralela por un punto' }, h: 152,
  free: { A: { at: [168, 38], x: [70, 232], y: [28, 70] } },
  points: ({ A }) => ({ A, B: [18, 126], C: [282, 126], D: [112, 126], E: [18, A[1]], F: [282, A[1]] }),
  steps: [['given', '.A', 'BC'], ['draw', 'AD'], ['draw', 'AE', '∠DAE=∠ADC'], ['draw', 'AF'], ['so', 'EF∥BC']], sayPoints: true, scene: [0, 3, 4] });
//== eu-32
const FIGURE = EUCLID({ n: 32, title: { en: 'The three angles of a triangle', 'es-MX': 'Los tres ángulos de un triángulo' }, h: 170,
  free: { A: { at: [98, 34], x: [40, 158], y: [26, 80] } },
  points: ({ A }) => { const [B, C, D] = [[20, 144], [176, 144], [284, 144]]; return { A, B, C, D, E: add(C, sub(A, B), 0.74) }; },
  steps: [['given', '△ABC'], ['draw', 'CD'], ['draw', 'CE∥AB'], ['so', '∠BAC=∠ACE'], ['so', '∠ECD=∠ABC'], ['so', '∠ACD=∠CAB+∠ABC'], ['so', '∠ABC+∠BCA+∠CAB=2']], scene: [1, 3, 6] });
//== eu-32-inner
const FIGURE = EUCLID({ n: 32, what: { en: 'The first corollary of Proposition 32', 'es-MX': 'El primer corolario de la proposición 32' }, title: { en: 'The angles within any figure', 'es-MX': 'Los ángulos interiores de cualquier figura' }, h: 210,
  free: { F: { at: [146, 108], x: [118, 184], y: [84, 136] } },
  points: ({ F }) => ({ A: [146, 20], B: [48, 86], C: [84, 188], D: [214, 188], E: [252, 82], F }),
  steps: [['given', '⬠ABCDE'], ['take', '.F'], ['draw', 'FA', 'FB', 'FC', 'FD', 'FE'], ['so', '∠AFB+∠BFC+∠CFD+∠DFE+∠EFA=4'], ['so', '∠EAB+∠ABC+∠BCD+∠CDE+∠DEA=6']], scene: [4] });
//== eu-32-outer
const FIGURE = EUCLID({ n: 32, what: { en: 'The second corollary of Proposition 32', 'es-MX': 'El segundo corolario de la proposición 32' }, title: { en: 'The angles around any figure', 'es-MX': 'Los ángulos exteriores de cualquier figura' }, h: 216,
  free: { S: { min: 4, max: 100, at: 100, step: 4, says: { en: 'Size of the figure', 'es-MX': 'Tamaño de la figura' } } },
  points: ({ S }) => { const m = [150, 108]; const k = S / 100; const set = { A: [150, 34], E: [84, 84], G: [104, 168], H: [196, 170], C: [220, 88] }; const q = Object.fromEntries(Object.entries(set).map(([n, v]) => [n, mix(m, v, k)])); const out = (from, to) => along(q[to], q[from], far(q[from], q[to]) + 34); const beyond = (from, by) => { const d = far(set[from], set[by]); return add(q[by], sub(set[by], set[from]), 34 / d); }; void out; return { ...q, B: q.C, C: q.A, D: beyond('A', 'C'), A: q.H, e: beyond('C', 'H'), g: beyond('H', 'G'), h: beyond('G', 'E'), j: beyond('E', 'A') }; },
  steps: [['given', '⬠CBAGE'], ['draw', 'BD', 'Ae', 'Gg', 'Eh', 'Cj'], ['so', '∠ABC+∠ABD=2'], ['so', '∠ABD+∠GAe+∠EGg+∠CEh+∠BCj=4']], scene: [3] });
//== eu-33
const FIGURE = EUCLID({ n: 33, title: { en: 'The ends of equal parallels', 'es-MX': 'Los extremos de paralelas iguales' }, h: 156,
  free: { C: { at: [88, 128], x: [24, 124] } },
  points: ({ C }) => ({ A: [46, 32], B: [204, 32], C, D: add(C, [158, 0]) }),
  steps: [['given', 'AB=CD', 'AB∥CD'], ['draw', 'AC', 'BD'], ['draw', 'BC'], ['so', '∠ABC=∠BCD'], ['so', 'AC=BD', '∠ACB=∠CBD'], ['so', 'AC∥BD']], scene: [1, 5] });
//== eu-34
const FIGURE = EUCLID({ n: 34, title: { en: 'Parallelograms', 'es-MX': 'Los paralelogramos' }, h: 156,
  free: { C: { at: [82, 128], x: [24, 120] } }, alias: { '▱ACDB': 'ACDB' },
  points: ({ C }) => ({ A: [44, 32], B: [206, 32], C, D: add(C, [162, 0]) }),
  steps: [['given', '▱ACDB', 'BC'], ['so', '∠ABC=∠BCD'], ['so', '∠ACB=∠CBD'], ['so', 'AB=CD', 'AC=BD', '∠BAC=∠BDC'], ['so', '∠ABD=∠ACD'], ['so', '△ABC=△BCD']], scene: [0, 3, 5] });
//== eu-35
const FIGURE = EUCLID({ n: 35, title: { en: 'Same base, same parallels', 'es-MX': 'La misma base y las mismas paralelas' }, h: 156,
  free: { E: { at: [168, 32], x: [40, 204] } },
  points: ({ E }, k) => { const [A, D, B, C] = [[24, 32], [104, 32], [58, 128], [138, 128]]; const e = k === 1 ? D : E; return { A, B, C, D, E: e, F: add(e, [80, 0]) }; },
  steps: [['given', '▱ABCD', '▱EBCF', 'AF∥BC'], ['so', '▱ABCD=2△DBC', '▱EBCF=2△DBC'], ['so', 'AD=BC=EF', '!△DBC'], ['so', 'AE=DF', 'AB=DC'], ['so', '△EAB=△FDC', '∠FDC=∠EAB'], ['so', '▱ABCD=▱EBCF', '!△EAB', '!△FDC']], scene: [0, 1, 5] });
//== eu-36
const FIGURE = EUCLID({ n: 36, title: { en: 'Equal bases, same parallels', 'es-MX': 'Bases iguales y las mismas paralelas' }, h: 156,
  free: { E: { at: [170, 32], x: [124, 210] } },
  points: ({ E }) => ({ A: [34, 32], D: [104, 32], B: [18, 128], C: [88, 128], F: [146, 128], G: [216, 128], E, H: add(E, [70, 0]) }),
  steps: [['given', '▱ABCD', '▱EFGH', 'BC=FG', 'AH∥BG'], ['draw', 'BE', 'CH'], ['so', 'BC=EH', 'EB∥CH'], ['so', '▱EBCH=▱ABCD'], ['so', '▱EFGH=▱EBCH'], ['so', '▱ABCD=▱EFGH', '!▱EBCH']], scene: [0, 3, 5] });
//== eu-37
const FIGURE = EUCLID({ n: 37, title: { en: 'Triangles on the same base', 'es-MX': 'Triángulos sobre la misma base' }, h: 156,
  free: { D: { at: [176, 32], x: [134, 194] } },
  points: ({ D }) => { const [A, B, C] = [[112, 32], [94, 128], [184, 128]]; return { A, B, C, D, E: add(B, sub(A, C)), F: add(C, sub(D, B)) }; },
  steps: [['given', '△ABC', '△DBC', 'AD∥BC'], ['draw', 'AE', 'DF'], ['draw', 'BE∥CA', 'CF∥BD'], ['so', '▱EBCA=▱DBCF'], ['so', '▱EBCA=2△ABC', '▱DBCF=2△DBC'], ['so', '△ABC=△DBC', '!▱EBCA', '!▱DBCF']], scene: [0, 2, 5] });
//== eu-38
const FIGURE = EUCLID({ n: 38, title: { en: 'Triangles on equal bases', 'es-MX': 'Triángulos sobre bases iguales' }, h: 156,
  free: { D: { at: [196, 32], x: [168, 214] } },
  points: ({ D }) => { const [A, B, C, E, F] = [[92, 32], [76, 128], [138, 128], [164, 128], [226, 128]]; return { A, B, C, D, E, F, G: add(B, sub(A, C)), H: add(F, sub(D, E)) }; },
  steps: [['given', '△ABC', '△DEF', 'BC=EF', 'AD∥BF'], ['draw', 'AG', 'DH'], ['draw', 'BG∥CA', 'FH∥ED'], ['so', '▱GBCA=▱DEFH'], ['so', '▱GBCA=2△ABC', '▱DEFH=2△DEF'], ['so', '△ABC=△DEF', '!▱GBCA', '!▱DEFH']], scene: [0, 2, 5] });
//== eu-39
const FIGURE = EUCLID({ n: 39, title: { en: 'Equal triangles on the same base', 'es-MX': 'Triángulos iguales sobre la misma base' }, h: 156,
  free: { D: { at: [204, 32], x: [140, 262] } },
  points: ({ D }) => { const [A, B, C] = [[88, 32], [46, 128], [218, 128]]; return { A, B, C, D, E: mix(D, B, 0.28) }; },
  steps: [['given', '△ABC', '△DBC', '△ABC=△DBC'], ['draw', 'AD'], ['suppose', 'AE', 'EC', '△EBC'], ['so', 'AD∥BC', '!AE', '!EC', '!△EBC', '!.E']], scene: [0, 2, 3] });
//== eu-40
const FIGURE = EUCLID({ n: 40, title: { en: 'Equal triangles on equal bases', 'es-MX': 'Triángulos iguales sobre bases iguales' }, h: 156,
  free: { D: { at: [204, 32], x: [140, 262] } },
  points: ({ D }) => { const [A, B, C, E, F] = [[72, 32], [22, 128], [118, 128], [172, 128], [268, 128]]; return { A, B, C, D, E, F, G: mix(D, E, 0.28) }; },
  steps: [['given', '△ABC=△DEF', '△ABC', '△DEF', 'BC=EF', 'BF'], ['draw', 'AD'], ['suppose', 'AG', 'GF', '△GEF'], ['so', 'AD∥BF', '!AG', '!GF', '!△GEF', '!.G']], scene: [0, 2, 3] });
//== eu-41
const FIGURE = EUCLID({ n: 41, title: { en: 'Twice the triangle', 'es-MX': 'El doble del triángulo' }, h: 156,
  free: { E: { at: [216, 32], x: [150, 276] } },
  points: ({ E }) => ({ A: [32, 32], D: [134, 32], B: [68, 128], C: [170, 128], E }),
  steps: [['given', '▱ABCD', '△EBC', 'AE∥BC'], ['draw', 'AC'], ['so', '△ABC=△EBC'], ['so', '▱ABCD=2△ABC'], ['so', '▱ABCD=2△EBC', '!△ABC']], scene: [0, 4] });
//== eu-42
const FIGURE = EUCLID({ n: 42, title: { en: 'A parallelogram equal to a triangle', 'es-MX': 'Un paralelogramo igual a un triángulo' }, h: 180,
  free: { A: { at: [72, 34], x: [30, 112] }, W: { min: 52, max: 112, at: 68, step: 2, says: { en: 'Angle D', 'es-MX': 'Ángulo D' } } }, names: { D: '∠pqr' },
  points: ({ A, W }) => { const [B, C] = [[18, 154], [178, 154]]; const E = mix(B, C, 0.5); const F = add(E, [120 / Math.tan((W * Math.PI) / 180), -120]); return { A, B, C, E, F, G: add(F, sub(C, E)), q: [236, 154], r: [284, 154], p: polar([236, 154], W, 44) }; },
  steps: [['given', '△ABC', 'D', 'qr', 'qp'], ['draw', 'AE', 'BE=EC'], ['draw', 'EF', '∠CEF=D'], ['draw', 'AG∥EC', 'CG∥EF'], ['so', '△ABE=△AEC'], ['so', '△ABC=2△AEC'], ['so', '▱FECG=2△AEC'], ['so', '▱FECG=△ABC', '!△AEC', '!△ABE']], scene: [0, 3, 5, 7] });
//== eu-43
const FIGURE = EUCLID({ n: 43, title: { en: 'The complements', 'es-MX': 'Los complementos' }, h: 184,
  free: { U: { min: 20, max: 80, at: 38, step: 2, says: { en: 'Place of K', 'es-MX': 'Lugar de K' } } }, alias: { '▱EBGK': 'BK', '▱HKFD': 'KD' },
  points: ({ U }) => { const [A, B, C, D] = [[58, 28], [22, 158], [242, 158], [278, 28]]; const u = U / 100; return { A, B, C, D, K: mix(A, C, u), E: mix(A, B, u), H: mix(A, D, u), G: mix(B, C, u), F: mix(D, C, u) }; },
  steps: [['given', '▱ABCD', 'AC', '~AB', '~BC', '~CD', '~DA', 'EF', 'HG', '.K'], ['so', '△ABC=△ADC'], ['so', '△AEK=△AHK'], ['so', '△KGC=△KFC'], ['so', '▱EBGK=▱HKFD', '!△ABC', '!△ADC', '!△AEK', '!△AHK', '!△KGC', '!△KFC', '!▱ABCD']], scene: [0, 1, 3, 4], keep: true });
//== eu-44
const FIGURE = EUCLID({ n: 44, title: { en: 'A parallelogram on a given line', 'es-MX': 'Un paralelogramo sobre una recta dada' }, h: 240,
  free: { A: { at: [58, 174], x: [40, 84] } }, names: { C: '△cde', D: '∠pqr' }, alias: { '▱ALMB': 'LB', '▱BEFG': 'BF' }, labels: { C: [62, 58] },
  points: ({ A }) => { const [B, E, G] = [[150, 174], [206, 174], [164, 122]]; const F = add(E, sub(G, B)); const H = add(A, sub(G, B)); const K = cross(H, B, F, E); return { A, B, E, G, F, H, K, L: cross(H, A, K, add(K, [1, 0])), M: cross(G, B, K, add(K, [1, 0])), c: [24, 86], d: [108, 86], e: [56, 86 - (56 * 52 * 2) / 84], q: [182, 86], r: [236, 86], p: add([182, 86], sub(G, B), 0.86) }; },
  steps: [['given', 'AB', 'C', 'D', 'qp', 'qr', 'cd', 'de', 'ec'], ['draw', '▱BEFG=C', '∠EBG=D', '~BE', '~EF', '~FG', '~GB'], ['draw', 'GH', 'AH', 'HB'], ['so', '∠BHF+∠HFE<2'], ['draw', 'BK', 'EK'], ['draw', 'KL∥EA', 'AL', 'BM'], ['so', '▱ALMB=▱BEFG'], ['so', '▱ALMB=C'], ['so', '∠ABM=D']], scene: [0, 2, 5, 7, 8] });
//== eu-45
const FIGURE = EUCLID({ n: 45, title: { en: 'A parallelogram equal to any figure', 'es-MX': 'Un paralelogramo igual a cualquier figura' }, h: 232,
  free: { C: { at: [132, 88], x: [116, 150], y: [72, 100] } }, names: { E: '∠pqr' },
  points: ({ C }) => { const [A, B, D] = [[36, 26], [22, 96], [104, 22]]; const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; const [high, lean] = [78, 78 / Math.tan((66 * Math.PI) / 180)]; const K = [124, 208]; const H = add(K, [area(A, D, B) / high, 0]); const M = add(H, [area(D, B, C) / high, 0]); const up = [lean, -high]; return { A, B, C, D, K, H, M, F: add(K, up), G: add(H, up), L: add(M, up), q: [216, 80], r: [270, 80], p: polar([216, 80], 66, 50) }; },
  steps: [['given', '⬠ABCD', 'E', 'qp', 'qr'], ['draw', 'DB'], ['draw', '▱FKHG=△ADB', '∠HKF=E', '~FK', '~KH', '~HG', '~GF'], ['draw', '▱GHML=△DBC', '∠GHM=E', '~HM', '~ML', '~LG'], ['so', '∠FKH+∠KHG=2', '∠KHG+∠GHM=2'], ['so', '∠KHM=2', '∠MHG=∠HGF'], ['so', '∠HGF+∠HGL=2', '!∠KHM'], ['so', '▱FKML=⬠ABCD', '!▱FKHG', '!▱GHML', '!△ADB', '!△DBC']], scene: [0, 5, 6, 7] });
//== eu-46
const FIGURE = EUCLID({ n: 46, title: { en: 'A square', 'es-MX': 'Un cuadrado' }, h: 190,
  free: { B: { at: [206, 168], x: [170, 214] } },
  points: ({ B }) => { const A = [88, 168]; const s = far(A, B); return { A, B, C: [88, 22], D: [88, 168 - s], E: [88 + s, 168 - s] }; },
  steps: [['given', 'AB'], ['draw', 'AC', '∠BAC=1'], ['draw', 'AD=AB'], ['draw', 'DE∥AB', 'BE∥AD'], ['so', 'AB=DE', 'AD=BE'], ['so', 'BA=AD=DE=EB'], ['so', '∠BAD+∠ADE=2'], ['so', '∠ADE=∠ABE=∠BED=1', '□ADEB']], scene: [0, 4, 7] });
//== eu-47
const FIGURE = EUCLID({ n: 47, title: { en: 'The square on the longest side', 'es-MX': 'El cuadrado sobre el lado mayor' }, h: 278,
  free: { T: { min: 26, max: 58, at: 38, says: { en: 'Angle ABC', 'es-MX': 'Ángulo ABC' } } }, alias: { '▱BDLm': 'BL', '▱CELm': 'CL', '□ABFG': 'GB', '□ACKH': 'HC' }, nudge: { L: [0, 1] },
  points: ({ T }) => { const [B, C] = [[98, 152], [202, 152]]; const A = polar(B, T, 104 * Math.cos((T * Math.PI) / 180)); const out = (a, b) => turn(sub(b, a), 90); const g = out(B, A).map((v) => -v); const h = out(A, C).map((v) => -v); const [D, E] = [[98, 256], [202, 256]]; void D; return { A, B, C, D, E, F: add(B, g), G: add(A, g), H: add(A, h), K: add(C, h), L: [A[0], 256], m: [A[0], 152] }; },
  steps: [['given', '△ABC', '∠BAC=1'], ['draw', '□BDEC'], ['draw', '□ABFG', '□ACKH'], ['draw', 'AL', 'AD', 'FC'], ['so', '∠DBA=∠FBC'], ['so', '△ABD=△FBC', 'AB=FB', 'BD=BC'], ['so', '▱BDLm=2△ABD', '□ABFG=2△FBC'], ['so', '▱BDLm=□ABFG', '!△ABD', '!△FBC', '!∠DBA', '!∠FBC'], ['so', '▱CELm=□ACKH', 'AE', 'BK'], ['so', '□BDEC=□ABFG+□ACKH', '!▱BDLm', '!▱CELm']], scene: [0, 5, 7, 8, 9] });
//== eu-48
const FIGURE = EUCLID({ n: 48, title: { en: 'The way back', 'es-MX': 'El camino de regreso' }, h: 164,
  free: { B: { at: [64, 138], x: [30, 104] } },
  points: ({ B }) => { const [A, C] = [[150, 138], [150, 28]]; return { A, B, C, D: [300 - B[0], 138] }; },
  steps: [['given', '△ABC', 'BA²+AC²=BC²'], ['draw', 'AD=BA', '∠DAC=1'], ['draw', 'DC'], ['so', 'DA²+AC²=DC²'], ['so', 'DC=BC'], ['so', '∠DAC=∠BAC']], scene: [0, 4, 5] });
//== eu-angles
const FIGURE = EUCLID({ n: 0, what: { en: 'The names of angles', 'es-MX': 'Los nombres de los ángulos' }, title: { en: 'Three letters for an angle', 'es-MX': 'Tres letras para un ángulo' }, h: 150,
  free: { D: { at: [140, 62], x: [110, 160], y: [36, 100] } },
  points: ({ D }) => ({ A: [92, 22], B: [30, 126], C: [168, 126], D, E: [212, 126], g: [282, 126], f: [262, 44] }),
  steps: [['given', 'AB', 'CB', 'DB', 'Eg', 'Ef'], ['take', '∠ABC'], ['take', '∠ABD', '!∠ABC'], ['take', '∠DBC', '!∠ABD'], ['take', '∠gEf', '!∠DBC']], scene: [1, 2, 3] });
