// node euclid/figures/build.mjs [only…]: makes every figure of the Elements, and checks that all that is claimed is so for many places of its points.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
const jobs = [];
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
const here = dirname(fileURLToPath(import.meta.url));
// In the book's own repository the figures are at its root; in the run folder, under manuscripts/.
const out = existsSync(join(here, '../../../work.yaml')) ? join(here, '../../../figures') : join(here, '../../../manuscripts/euclid-elements-1/figures');
const src = join(here, 'made'); mkdirSync(src, { recursive: true }); mkdirSync(out, { recursive: true });
const only = process.argv.slice(2);
const helpers = readFileSync(join(here, '../../figkit/helpers.js'), 'utf8');
const compass = readFileSync(join(here, 'compass.js'), 'utf8');
const parts = ['props-a.js', 'props-b.js'].flatMap((f) => readFileSync(join(here, f), 'utf8').split(/^\/\/== /m).slice(1)).map((p) => [p.slice(0, p.indexOf('\n')).trim(), p.slice(p.indexOf('\n') + 1)]);
const scenes = {}; let claims = 0; let bad = 0; let states = 0;
const told = new Map();
const say = (id, step, s, ...what) => { bad += 1; const key = [id, ...what.filter((w) => typeof w !== 'number' && !Array.isArray(w))].join(' '); if (!told.has(key)) told.set(key, [0, step, s, ...what]); told.get(key)[0] += 1; };
for (const [id, code] of parts) {
  if (only.length && !only.includes(id)) continue;
  const F = vm.runInNewContext(`${helpers}\n${compass}\n${code}\nFIGURE`, { console });
  scenes[id] = { plates: F.plates.map((q) => q.id), scene: Boolean(F.spec.scene) };
  const grid = F.params.reduce((list, [k, a, b, d]) => list.flatMap((s) => (F.params.length > 1 ? [a, d, b] : [a, (a + d) / 2, d, (b + d) / 2, b]).map((v) => ({ ...s, [k]: v }))), [{}]);
  for (const s of grid) for (let step = 0; step <= F.last; step += 1) {
    states += 1;
    const p = F.place({ ...s, step });
    const named = Object.values(F.spec.names ?? {}).join('');
    for (const [q, v] of Object.entries(p)) if (/[A-Z]/.test(q) && (v[0] < 5 || v[0] > F.size[0] - 5 || v[1] < 5 || v[1] > F.size[1] - 3 || v.some(Number.isNaN))) say(id, step, JSON.stringify(s), 'point', q, v.map(Math.round), named);
    const [kind, ...items] = F.spec.steps[step];
    if (kind !== 'suppose' && kind !== 'laid') for (const c of items.filter((i) => i[0] !== '!' && /[=><∥]/.test(i))) { claims += 1; if (!F.holds(p, c)) say(id, step, JSON.stringify(s), 'is not so:', c); }
    const spots = []; F.spec.seen = (q, spot) => spots.push([q, spot]);
    const svg = F.draw({ ...s, step }); if (/NaN|undefined/.test(svg)) say(id, step, '', 'a value is missing');
    for (const [q, [x, y]] of spots) if (x < 6 || x > F.size[0] - 6 || y < 7 || y > F.size[1] - 6) say(id, step, JSON.stringify(s), 'letter', q, Math.round(x), Math.round(y));
    spots.forEach(([q, a], i) => spots.slice(i + 1).forEach(([r, b]) => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 9) say(id, step, JSON.stringify(s), 'letters meet', q, r); }));
  }
  F.spec.seen = undefined;
  const file = join(src, `${id}.js`); writeFileSync(file, code);
  jobs.push(file);
}
await Promise.all([0, 1].map(async () => { for (let f = jobs.shift(); f; f = jobs.shift()) await run('node', [join(here, '../../figkit/make.mjs'), f, out, join(here, 'compass.js')]); }));
if (!only.length) writeFileSync(join(here, 'scenes.json'), JSON.stringify(scenes, null, 1));
for (const [k, v] of told) console.log('!!', k, '|', ...v.flat());
console.log(`${Object.keys(scenes).length} figures; ${claims} claims measured in ${states} states; ${bad} problems`);
