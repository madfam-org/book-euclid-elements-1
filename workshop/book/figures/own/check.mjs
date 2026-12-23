// The two own figures: the slide never changes an area and ends exactly on BDLm and CELm. node check.mjs
import vm from 'node:vm'; import { readFileSync } from 'node:fs';
const h = readFileSync('../../../figkit/helpers.js', 'utf8'); const code = readFileSync('eu-47-slide.js', 'utf8');
const { points, way, area, LEFT, RIGHT } = vm.runInNewContext(`${h}\n${code}\n({points,way,area,LEFT,RIGHT})`);
let worst = 0, end = 0, corner = 0;
for (let T = 26; T <= 58; T += 1) { const p = points(T); const sq = [area([p.F, p.B, p.A, p.G]), area([p.A, p.C, p.K, p.H])];
  if (Math.abs(sq[0] + sq[1] - 104 * 104) > 1e-6) console.log('sum', T);
  for (let u = 0; u <= 3; u += 0.05) [LEFT, RIGHT].forEach((w, i) => { worst = Math.max(worst, Math.abs(area(way(p, u, w)) - sq[i])); way(p, u, w).forEach(([x, y]) => { if (x < 3 || x > 297 || y < 3 || y > 268) corner += 1; }); });
  const near = (q, set) => Math.max(...q.map((v) => Math.min(...set.map((s) => Math.hypot(v[0] - s[0], v[1] - s[1])))));
  end = Math.max(end, near(way(p, 3, LEFT), [p.B, p.D, p.L, p.m]), near(way(p, 3, RIGHT), [p.C, p.E, p.L, p.m])); }
console.log('area drift', worst, 'end off by', end, 'outside', corner);
