// Sanity checks for the study content. Run: npm run check
import { VOCAB_SETS } from '../src/data/vocab.js';
import { KANJI } from '../src/data/kanji.js';
import { GRAMMAR } from '../src/data/grammar.js';

const KANJI_RE = /[\u4e00-\u9faf\u3400-\u4dbf]/;
const errs = [];
const ids = new Set();
const uniq = (id) => { if (ids.has(id)) errs.push(`duplicate id ${id}`); ids.add(id); };
const POS = new Set(['noun', 'verb-u', 'verb-ru', 'verb-irr', 'adj-i', 'adj-na', 'adv', 'pron', 'expr', 'counter', 'particle', 'q', 'num']);

for (const set of VOCAB_SETS) {
  if (!set.id || !set.title || !set.items?.length) errs.push(`bad set ${set.id}`);
  for (const v of set.items) {
    uniq(v.id);
    for (const k of ['jp', 'kana', 'en', 'pos']) if (!v[k]) errs.push(`${v.id}: missing ${k}`);
    if (KANJI_RE.test(v.kana)) errs.push(`${v.id}: kanji in kana "${v.kana}"`);
    if (!POS.has(v.pos)) errs.push(`${v.id}: unknown pos ${v.pos}`);
    if (v.ex && (!v.ex.jp || !v.ex.kana || !v.ex.en || KANJI_RE.test(v.ex.kana))) errs.push(`${v.id}: bad example`);
  }
}
for (const k of KANJI) {
  uniq(k.id);
  if (!k.k || !k.en || !Number.isInteger(k.strokes) || !k.words?.length) errs.push(`${k.id}: incomplete`);
  for (const w of k.words || []) { if (KANJI_RE.test(w.kana)) errs.push(`${k.id}: kanji in word reading ${w.kana}`); if (!w.jp.includes(k.k)) errs.push(`${k.id}: word ${w.jp} lacks ${k.k}`); }
  for (const r of k.on || []) if (/[\u3041-\u3096]/.test(r)) errs.push(`${k.id}: on reading in hiragana ${r}`);
}
for (const g of GRAMMAR) {
  uniq(g.id);
  if (!g.title || !g.meaning || !g.form || !g.explain?.length || g.examples?.length < 2) errs.push(`${g.id}: incomplete`);
  for (const e of g.examples) if (KANJI_RE.test(e.kana)) errs.push(`${g.id}: kanji in example kana`);
  for (const q of g.quiz) {
    if (q.choices.length !== 4 || !(q.answer >= 0 && q.answer < 4) || new Set(q.choices).size !== 4) errs.push(`${g.id}: bad quiz`);
    if (!/（\s*）/.test(q.q)) errs.push(`${g.id}: quiz without blank`);
  }
}
const words = VOCAB_SETS.flatMap((s) => s.items).length;
console.log(`${VOCAB_SETS.length} vocab sets · ${words} words · ${KANJI.length} kanji · ${GRAMMAR.length} grammar points`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('content OK');
