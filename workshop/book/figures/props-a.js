//== eu-01
const FIGURE = EUCLID({ n: 1, title: { en: 'An equilateral triangle', 'es-MX': 'Un triángulo equilátero' }, h: 226,
  free: { B: { at: [190, 118], x: [150, 194], y: [98, 128] } },
  points: ({ B }) => { const A = [104, 116]; const r = far(A, B); return { A, B, C: apex(A, B), D: polar(A, 180, r), E: polar(B, 0, r) }; },
  steps: [['given', 'AB'], ['draw', 'o:AB', '.D'], ['draw', 'o:BA', '.E'], ['draw', 'CA', 'CB'], ['so', 'AC=AB', 'BC=BA'], ['so', 'CA=AB=BC', '△ABC']],
  scene: [0, 3, 5] });
//== eu-02
const FIGURE = EUCLID({ n: 2, title: { en: 'A line carried to a point', 'es-MX': 'Una recta llevada a un punto' }, h: 238,
  free: { C: { at: [200, 128], x: [184, 208], y: [108, 146] } },
  points: ({ C }) => { const [A, B] = [[120, 128], [158, 146]]; const D = apex(A, B); const G = along(D, B, far(D, B) + far(B, C)); const L = along(D, A, far(D, G)); return { A, B, C, D, G, L, E: along(D, A, 128), F: along(D, B, 126), H: polar(B, -40, far(B, C)), K: polar(D, 118, far(D, G)) }; },
  steps: [['given', '.A', 'BC'], ['draw', 'AB', '△DAB'], ['draw', 'DE', 'DF'], ['draw', 'o:BC', '.G', '.H'], ['draw', 'o:DG', '.K', '.L'], ['so', 'BC=BG'], ['so', 'DL=DG', 'DA=DB'], ['so', 'AL=BG=BC']],
  sayPoints: true, scene: [0, 4, 7] });
//== eu-03
const FIGURE = EUCLID({ n: 3, title: { en: 'The less cut from the greater', 'es-MX': 'La menor quitada de la mayor' }, h: 196,
  free: { C: { min: 46, max: 78, at: 64, says: { en: 'Length of C', 'es-MX': 'Longitud de C' } }, B: { at: [262, 112], x: [200, 270] } }, names: { C: 'cd' },
  points: ({ C, B }) => { const A = [104, 112]; return { A, B, c: [186, 26], d: [186 + C, 26], D: polar(A, 118, C), E: polar(A, 0, C), F: polar(A, -108, C) }; },
  steps: [['given', 'AB', 'C'], ['draw', 'AD=C'], ['draw', 'o:AD', '.E', '.F'], ['so', 'AE=AD'], ['so', 'AE=C']], scene: [0, 4] });
//== eu-04
const FIGURE = EUCLID({ n: 4, title: { en: 'Two sides and the angle between', 'es-MX': 'Dos lados y el ángulo que forman' }, h: 160,
  free: { A: { at: [62, 30], x: [30, 112], y: [24, 70] } },
  points: ({ A }) => { const [B, C] = [[18, 134], [124, 134]]; const go = (q) => add(q, [158, 0]); return { A, B, C, D: go(A), E: go(B), F: go(C) }; },
  steps: [['given', 'AB=DE', 'AC=DF', '∠BAC=∠EDF', '△ABC', '△DEF'], ['laid', '△ABC', '△DEF'], ['so', 'BC=EF'], ['so', '△ABC=△DEF'], ['so', '∠ABC=∠DEF', '∠ACB=∠DFE']], scene: [0, 1, 2, 4] });
//== eu-05
const FIGURE = EUCLID({ n: 5, title: { en: 'The angles at the base', 'es-MX': 'Los ángulos de la base' }, h: 236,
  free: { A: { at: [150, 26], y: [22, 62] } },
  points: ({ A }) => { const [B, C] = [[108, 120], [192, 120]]; const on = (q, k) => mix(A, q, k); return { A, B, C, F: on(B, 1.62), G: on(C, 1.62), D: on(B, 2), E: on(C, 2) }; },
  steps: [['given', 'AB=AC', 'BC'], ['draw', 'BD', 'CE'], ['take', '.F', 'AG=AF'], ['draw', 'FC', 'GB'], ['so', 'FC=GB', '∠ACF=∠ABG', '∠AFC=∠AGB'], ['so', 'BF=CG'], ['so', '∠FBC=∠GCB', '∠BCF=∠CBG'], ['so', '∠ABC=∠ACB']], scene: [1, 3, 4, 6, 7] });
//== eu-06
const FIGURE = EUCLID({ n: 6, title: { en: 'Equal angles, equal sides', 'es-MX': 'Ángulos iguales, lados iguales' }, h: 184,
  free: { A: { at: [150, 26], y: [22, 90] } },
  points: ({ A }) => { const [B, C] = [[84, 158], [216, 158]]; return { A, B, C, D: mix(A, B, 0.3) }; },
  steps: [['given', '∠ABC=∠ACB', 'AB', 'AC', 'BC'], ['suppose', 'DB=AC', 'DC'], ['so', 'AB=AC', '!DC', '!DB=AC', '!.D']], scene: [0, 1, 2] });
//== eu-07
const FIGURE = EUCLID({ n: 7, title: { en: 'Only one such triangle', 'es-MX': 'Sólo un triángulo así' }, h: 184,
  free: { D: { at: [196, 46], x: [160, 232], y: [32, 92] } },
  points: ({ D }, k) => { const [A, B, C] = [[56, 158], [244, 158], [132, 34]]; const d = k < 4 ? D : [150 + (D[0] - 196) / 4, 84 + (D[1] - 46) / 4]; return { A, B, C, D: d, E: mix(A, C, 1.22), F: mix(A, d, k < 4 ? 1.02 : 1.42) }; },
  steps: [['given', 'AB', 'AC', 'BC'], ['suppose', 'AC=AD', 'BC=BD'], ['draw', 'CD'], ['suppose', '∠ACD=∠ADC', '∠BCD=∠BDC'], ['suppose', 'AC=AD', 'BC=BD', 'CE', 'DF', '!∠ACD', '!∠ADC', '!∠BCD', '!∠BDC'], ['suppose', '∠ECD=∠FDC', '∠BCD=∠BDC']], scene: [1, 3, 5] });
//== eu-08
const FIGURE = EUCLID({ n: 8, title: { en: 'Three sides equal', 'es-MX': 'Tres lados iguales' }, h: 160,
  free: { A: { at: [70, 30], x: [34, 104], y: [26, 70] } },
  points: ({ A }) => { const [B, C] = [[18, 134], [124, 134]]; const go = (q) => add(q, [158, 0]); return { A, B, C, D: go(A), E: go(B), F: go(C), G: add(go(A), [32, 12]) }; },
  steps: [['given', 'AB=DE', 'AC=DF', 'BC=EF', '△ABC', '△DEF'], ['laid', '△ABC', '△DEF'], ['suppose', 'EG', 'FG'], ['so', '∠BAC=∠EDF', '!EG', '!FG', '!.G']], scene: [0, 2, 3] });
//== eu-09
const FIGURE = EUCLID({ n: 9, title: { en: 'An angle halved', 'es-MX': 'Un ángulo en dos mitades' }, h: 206,
  free: { B: { at: [70, 186], x: [44, 120] } },
  points: ({ B }) => { const [A, C] = [[150, 24], [236, 186]]; const [D, E] = [along(A, B, 92), along(A, C, 92)]; return { A, B, C, D, E, F: apex(D, E, -1) }; },
  steps: [['given', 'AB', 'AC', '∠BAC'], ['take', 'AE=AD'], ['draw', '△DEF'], ['draw', 'AF'], ['so', 'DF=EF'], ['so', '∠DAF=∠EAF', '!∠BAC']], scene: [0, 3, 5] });
//== eu-10
const FIGURE = EUCLID({ n: 10, title: { en: 'A line halved', 'es-MX': 'Una recta en dos mitades' }, h: 178,
  free: { B: { at: [216, 154], x: [170, 224], y: [130, 160] } },
  points: ({ B }) => { const A = [76, 154]; return { A, B, C: apex(A, B), D: mix(A, B, 0.5) }; },
  steps: [['given', 'AB'], ['draw', '△ABC'], ['draw', 'CD', '∠ACD=∠BCD'], ['so', 'AC=CB'], ['so', 'AD=DB']], scene: [0, 2, 4] });
//== eu-11
const FIGURE = EUCLID({ n: 11, title: { en: 'A right angle from a point on the line', 'es-MX': 'Un ángulo recto desde un punto de la recta' }, h: 170,
  free: { C: { at: [150, 146], x: [96, 204] } },
  points: ({ C }) => { const [A, B, D, E] = [[18, 146], [282, 146], add(C, [-62, 0]), add(C, [62, 0])]; return { A, B, C, D, E, F: apex(D, E) }; },
  steps: [['given', 'AB', '.C'], ['take', '.D', 'CE=CD'], ['draw', '△DFE'], ['draw', 'FC'], ['so', 'DF=EF'], ['so', '∠DCF=∠ECF=1']], sayPoints: true, scene: [0, 3, 5] });
//== eu-11-cor
const FIGURE = EUCLID({ n: 11, what: { en: 'The corollary of Proposition 11', 'es-MX': 'El corolario de la proposición 11' }, title: { en: 'No common segment', 'es-MX': 'Ningún tramo común' }, h: 140,
  free: { D: { at: [268, 72], x: [240, 276], y: [44, 96] } },
  points: ({ D }) => ({ A: [26, 116], B: [146, 116], C: [276, 116], D, E: [146, 24] }),
  steps: [['given', 'AB', 'BC'], ['suppose', 'BD'], ['draw', 'BE', '∠CBE=∠EBA'], ['suppose', '∠DBE=∠EBA']] });
//== eu-12
const FIGURE = EUCLID({ n: 12, title: { en: 'A perpendicular from a point off the line', 'es-MX': 'Una perpendicular desde un punto fuera de la recta' }, h: 186,
  free: { C: { at: [150, 34], x: [122, 178], y: [26, 58] } }, arcs: { 'o:CD': [198, 342] },
  points: ({ C }) => { const [A, B] = [[12, 112], [288, 112]]; const D = add(C, [52, 100]); const r = far(C, D); const half = Math.sqrt(r * r - (112 - C[1]) ** 2); return { A, B, C, D, F: [C[0] - half, 112], G: [C[0] + half, 112], H: [C[0], 112], E: polar(C, 246, r) }; },
  steps: [['given', 'AB', '.C'], ['take', '.D'], ['draw', 'o:CD', '.E', '.F', '.G'], ['draw', 'CF', 'CH', 'CG', 'FH=HG'], ['so', 'CF=CG'], ['so', '∠CHF=∠CHG=1']], sayPoints: true, scene: [0, 3, 5] });
//== eu-13
const FIGURE = EUCLID({ n: 13, title: { en: 'Two angles on a line', 'es-MX': 'Dos ángulos sobre una recta' }, h: 158,
  free: { A: { at: [232, 44], x: [176, 262], y: [30, 84] } },
  points: ({ A }) => ({ A, B: [140, 134], C: [282, 134], D: [18, 134], E: [140, 26] }),
  steps: [['given', 'DC', 'AB', '∠CBA', '∠ABD'], ['draw', 'BE', '∠CBE=∠EBD=1'], ['so', '∠CBE=∠CBA+∠ABE'], ['so', '∠DBA=∠DBE+∠EBA'], ['so', '∠CBA+∠ABD=2']], scene: [0, 2, 4] });
//== eu-14
const FIGURE = EUCLID({ n: 14, title: { en: 'When two lines are one', 'es-MX': 'Cuando dos rectas son una' }, h: 158,
  free: { A: { at: [112, 28], x: [60, 220], y: [24, 70] } },
  points: ({ A }) => ({ A, B: [150, 124], C: [18, 124], D: [282, 124], E: [274, 86] }),
  steps: [['given', 'AB', 'BC', 'BD', '∠ABC+∠ABD=2'], ['suppose', 'BE', '∠CBA+∠ABE=2'], ['so', '∠CBD=2', '!BE', '!.E', '!∠ABE', '!∠CBA+∠ABE=2']], scene: [0, 1, 2] });
//== eu-15
const FIGURE = EUCLID({ n: 15, title: { en: 'Opposite angles where lines cross', 'es-MX': 'Ángulos opuestos donde se cruzan dos rectas' }, h: 176,
  free: { A: { at: [30, 64], x: [22, 60], y: [24, 130] } },
  points: ({ A }) => { const [C, D] = [[96, 160], [204, 16]]; const E = [150, 88]; return { A, C, D, E, B: mix(A, E, 2) }; },
  steps: [['given', 'AB', 'CD', '.E'], ['so', '∠CEA+∠AED=2'], ['so', '∠AED+∠DEB=2'], ['so', '∠CEA=∠DEB'], ['so', '∠CEB=∠AED']], sayPoints: true, scene: [0, 1, 2, 3, 4] });
//== eu-16
const FIGURE = EUCLID({ n: 16, title: { en: 'The angle outside', 'es-MX': 'El ángulo de fuera' }, h: 216,
  free: { A: { at: [104, 32], x: [60, 138], y: [24, 62] } },
  points: ({ A }) => { const [B, C, D] = [[24, 138], [164, 138], [286, 138]]; const E = mix(A, C, 0.5); return { A, B, C, D, E, F: mix(B, E, 2), G: mix(A, C, 1.5) }; },
  steps: [['given', 'AB', 'AC', 'BC', 'CD'], ['draw', 'BE', 'EF', 'AE=EC', 'BE=EF'], ['draw', 'FC', 'CG'], ['so', '∠AEB=∠CEF'], ['so', 'AB=CF', '∠BAE=∠ECF'], ['so', '∠ACD>∠BAC'], ['so', '∠BCG=∠ACD', '∠ACD>∠ABC']], scene: [0, 2, 5, 6] });
//== eu-17
const FIGURE = EUCLID({ n: 17, title: { en: 'Any two angles of a triangle', 'es-MX': 'Dos ángulos cualesquiera de un triángulo' }, h: 158,
  free: { A: { at: [116, 28], x: [30, 200], y: [24, 80] } },
  points: ({ A }) => ({ A, B: [24, 132], C: [186, 132], D: [284, 132] }),
  steps: [['given', '△ABC'], ['draw', 'CD'], ['so', '∠ACD>∠ABC'], ['so', '∠ACD+∠ACB=2'], ['so', '∠ABC+∠BCA<2']], scene: [0, 4] });
//== eu-18
const FIGURE = EUCLID({ n: 18, title: { en: 'The greater side', 'es-MX': 'El lado mayor' }, h: 164,
  free: { A: { at: [96, 30], x: [60, 122], y: [24, 64] } },
  points: ({ A }) => { const [B, C] = [[34, 140], [272, 140]]; return { A, B, C, D: along(A, C, far(A, B)) }; },
  steps: [['given', '△ABC', 'AC>AB'], ['draw', 'AD=AB', 'BD'], ['so', '∠ADB>∠DCB'], ['so', '∠ABD=∠ADB'], ['so', '∠ABC>∠ACB']], scene: [0, 4] });
//== eu-19
const FIGURE = EUCLID({ n: 19, title: { en: 'The greater angle', 'es-MX': 'El ángulo mayor' }, h: 164,
  free: { A: { at: [96, 30], x: [40, 130], y: [24, 64] } },
  points: ({ A }) => ({ A, B: [34, 140], C: [272, 140] }),
  steps: [['given', '△ABC', '∠ABC>∠BCA'], ['suppose', 'AC=AB'], ['suppose', 'AC<AB'], ['so', 'AC>AB', '!AC=AB', '!AC<AB']], scene: [0, 3] });
//== eu-20
const FIGURE = EUCLID({ n: 20, title: { en: 'The straight way is the shortest', 'es-MX': 'El camino recto es el más corto' }, h: 214,
  free: { A: { at: [120, 126], x: [106, 150], y: [124, 146] } },
  points: ({ A }) => { const [B, C] = [[38, 192], [232, 192]]; return { A, B, C, D: along(B, A, far(B, A) + far(A, C)) }; },
  steps: [['given', '△ABC'], ['draw', 'AD=AC'], ['draw', 'DC'], ['so', '∠ADC=∠ACD'], ['so', '∠BCD>∠BDC'], ['so', 'DB>BC'], ['so', 'BA+AC>BC']], scene: [0, 2, 6] });
//== eu-21
const FIGURE = EUCLID({ n: 21, title: { en: 'A triangle within a triangle', 'es-MX': 'Un triángulo dentro de otro' }, h: 192,
  free: { D: { at: [146, 104], x: [116, 170], y: [84, 134] } },
  points: ({ D }) => { const [A, B, C] = [[126, 24], [26, 168], [274, 168]]; return { A, B, C, D, E: cross(B, D, A, C) }; },
  steps: [['given', 'BA', 'AC', 'BC', 'BD', 'CD'], ['draw', 'DE'], ['so', 'BA+AE>BE'], ['so', 'CE+ED>CD'], ['so', 'BA+AC>BD+DC'], ['so', '∠BDC>∠CED', '∠CEB>∠BAC'], ['so', '∠BDC>∠BAC']], scene: [0, 4, 6] });
//== eu-22
const FIGURE = EUCLID({ n: 22, title: { en: 'A triangle from three lines', 'es-MX': 'Un triángulo con tres rectas' }, h: 228,
  free: { B: { min: 44, max: 104, at: 84, says: { en: 'Length of B', 'es-MX': 'Longitud de B' } } }, names: { A: 'ab', B: 'cd', C: 'ef' },
  points: ({ B: b }) => { const [a, c] = [60, 68]; const D = [14, 160]; const F = add(D, [a, 0]); const G = add(F, [b, 0]); const H = add(G, [c, 0]); return { a: [40, 16], b: [40 + a, 16], c: [40, 34], d: [40 + b, 34], e: [40, 52], f: [40 + c, 52], D, E: [288, 160], F, G, H, K: meet(F, a, G, c), L: meet(F, a, G, c, -1) }; },
  steps: [['given', 'A', 'B', 'C'], ['draw', 'DE'], ['take', 'DF=A', 'FG=B', 'GH=C'], ['draw', 'o:FD', 'o:GH', '.K', '.L'], ['draw', 'KF', 'KG'], ['so', 'FK=A', 'GK=C'], ['so', '△KFG', 'KF=A', 'FG=B', 'GK=C']], scene: [0, 4, 6] });
//== eu-23
const FIGURE = EUCLID({ n: 23, title: { en: 'An angle carried to a point', 'es-MX': 'Un ángulo llevado a un punto' }, h: 160,
  free: { D: { at: [96, 40], x: [54, 116], y: [28, 92] } },
  points: ({ D }) => { const [C, E, A, B] = [[20, 134], [112, 134], [166, 134], [286, 134]]; return { A, B, C, D, E, F: add(A, sub(D, C)), G: add(A, sub(E, C)) }; },
  steps: [['given', 'AB', 'CD', 'CE', '∠DCE'], ['draw', 'DE'], ['draw', 'AF=CD', 'AG=CE', 'FG=DE'], ['so', '∠DCE=∠FAG']], scene: [0, 3] });
//== eu-24
const FIGURE = EUCLID({ n: 24, title: { en: 'The wider the angle, the longer the base', 'es-MX': 'A mayor ángulo, mayor base' }, h: 176,
  free: { F: { min: 24, max: 46, at: 36, says: { en: 'Angle EDF', 'es-MX': 'Ángulo EDF' } } },
  points: ({ F: w }) => { const [A, D] = [[66, 26], [206, 26]]; const [ab, ac] = [104, 118]; const from = (q, d, r) => polar(q, d, r); return { A, B: from(A, 248, ab), C: from(A, 308, ac), D, E: from(D, 248, ab), F: from(D, 248 + w, ac), G: from(D, 308, ac) }; },
  steps: [['given', '△ABC', '△DEF', 'AB=DE', 'AC=DF', '∠BAC>∠EDF'], ['draw', '∠EDG=∠BAC', 'DG=AC'], ['draw', 'EG', 'GF'], ['so', 'BC=EG'], ['so', '∠DFG=∠DGF'], ['so', '∠EFG>∠EGF'], ['so', 'EG>EF'], ['so', 'BC>EF']], scene: [0, 2, 7] });
