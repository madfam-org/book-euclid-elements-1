// node euclid/figures/glide.mjs [ids…]: draws, says and measures every figure between its steps too, as a glide or a scene does.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(here, f), 'utf8');
const only = process.argv.slice(2);
const parts = ['props-a.js', 'props-b.js'].flatMap((f) => read(f).split(/^\/\/== /m).slice(1)).map((p) => [p.slice(0, p.indexOf('\n')).trim(), p.slice(p.indexOf('\n') + 1)]);
let n = 0; let bad = 0;
for (const [id, code] of parts) {
  if (only.length && !only.includes(id)) continue;
  const F = vm.runInNewContext(`${read('../../figkit/helpers.js')}\n${read('compass.js')}\n${code}\nFIGURE`, { console });
  const seen = new Set();
  const grid = F.params.reduce((list, [k, a, b, d]) => list.flatMap((s) => [a, d, b].map((v) => ({ ...s, [k]: v }))), [{}]);
  for (const s of grid) for (let i = 0; i <= F.last * 10; i += 1) for (const what of ['draw', 'say', 'rows']) {
    n += 1;
    const state = { ...s, step: i / 10 };
    try { const out = what === 'draw' ? F.draw(state) : F[what](state, F.text.en); if (/NaN|undefined/.test(JSON.stringify(out))) throw new Error('a value is missing'); }
    catch (e) { bad += 1; const key = `${what} ${e.message}`; if (!seen.has(key)) { seen.add(key); console.log(id, JSON.stringify(state), what, e.message, e.stack.split('\n').slice(1, 4).map((l) => l.trim()).join(' < ')); } }
  }
}
console.log(`${n} calls, ${bad} fail`);
