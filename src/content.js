// The curriculum: every learnable item and the ordered path of lessons.
import { HIRAGANA, KATAKANA } from './kana.js';
import { VOCAB_SETS } from './data/vocab.js';
import { KANJI } from './data/kanji.js';
import { GRAMMAR } from './data/grammar.js';
import { get } from './store.js';

const items = new Map();

for (const row of [...HIRAGANA, ...KATAKANA]) for (const it of row.items) items.set(it.id, it);
for (const set of VOCAB_SETS) for (const v of set.items) items.set(v.id, { ...v, type: 'vocab', set: set.id });
for (const k of KANJI) items.set(k.id, { ...k, type: 'kanji' });
for (const g of GRAMMAR) g.quiz.forEach((q, i) => items.set(`gq:${g.id}:${i}`, { ...q, id: `gq:${g.id}:${i}`, type: 'gquiz', gid: g.id, title: g.title }));

export const item = (id) => items.get(id);
export const grammar = (id) => GRAMMAR.find((g) => g.id === id);
export { GRAMMAR, KANJI, VOCAB_SETS };

// ── stages ───────────────────────────────────────────────────────────
export const STAGES = [
  { id: 'hira', title: 'Hiragana', jp: 'ひらがな', weeks: '~1 week',
    blurb: 'The 46 basic sounds, plus their voiced and combined forms. Every word can be written with these.' },
  { id: 'kata', title: 'Katakana', jp: 'カタカナ', weeks: '~1 week',
    blurb: 'The same sounds in a second script, used for foreign words: コーヒー, テレビ, インド.' },
  { id: 'n5', title: 'Foundations · N5', jp: '基礎', weeks: '~3–4 months', exam: 'N5',
    blurb: 'About 300 core words, ~100 kanji and the basic grammar. You can introduce yourself, shop, ask directions, talk about your day.' },
  { id: 'n4', title: 'Everyday Japanese · N4', jp: '日常', weeks: '~4–5 months', exam: 'N4',
    blurb: 'Verb forms that unlock real conversation: can/want/if/try/seem, giving and receiving. Start reading simple native material.' },
  { id: 'n3', title: 'Bridge · N3', jp: '中級', weeks: '~8–10 months', exam: 'N3', open: true,
    blurb: 'The jump to native content: graded readers, NHK News Web Easy, anime with Japanese subtitles. Sensei becomes your main teacher here.' },
  { id: 'n2', title: 'Fluency · N2', jp: '流暢', weeks: '~1 year+', exam: 'N2', open: true,
    blurb: 'Newspapers, novels, work-level conversation. N2 is what Japanese employers ask for.' },
];

// ── lessons ──────────────────────────────────────────────────────────
const lessons = [];
for (const row of HIRAGANA) lessons.push({ id: `L:${row.id}`, stage: 'hira', kind: 'kana', title: row.title, ids: row.items.map((i) => i.id), preview: row.items.map((i) => i.ch).join(' ') });
for (const row of KATAKANA) lessons.push({ id: `L:${row.id}`, stage: 'kata', kind: 'kana', title: row.title, ids: row.items.map((i) => i.id), preview: row.items.map((i) => i.ch).join(' ') });

// N5: weave vocab sets, kanji batches and grammar so no day is all one thing.
const vocabL = VOCAB_SETS.map((s) => ({ id: `L:v:${s.id}`, stage: 'n5', kind: 'vocab', title: s.title, ids: s.items.map((v) => v.id), preview: s.items.slice(0, 5).map((v) => v.jp).join('・') }));
const kanjiL = [];
for (let i = 0; i < KANJI.length; i += 6) {
  const batch = KANJI.slice(i, i + 6);
  kanjiL.push({ id: `L:kj:${i / 6 + 1}`, stage: 'n5', kind: 'kanji', title: `Kanji ${i / 6 + 1}`, ids: batch.map((k) => k.id), preview: batch.map((k) => k.k).join(' ') });
}
const gramL = (lvl) => GRAMMAR.filter((g) => g.level === lvl).map((g) => ({ id: `L:g:${g.id}`, stage: lvl.toLowerCase(), kind: 'grammar', gid: g.id, title: g.title, sub: g.meaning, ids: g.quiz.map((_, i) => `gq:${g.id}:${i}`), preview: g.form }));
const g5 = gramL('N5');
const queues = [vocabL, g5, kanjiL, g5];
const pos = [0, 0, 0];
const qi = (q) => (q === kanjiL ? 2 : q === vocabL ? 0 : 1);
while (pos[0] < vocabL.length || pos[1] < g5.length || pos[2] < kanjiL.length) {
  for (const q of queues) { const k = qi(q); if (pos[k] < q.length) lessons.push(q[pos[k]++]); }
}
lessons.push(...gramL('N4'));

export const LESSONS = lessons;
export const lesson = (id) => lessons.find((l) => l.id === id);

export const isDone = (l) => Boolean(get().lessons[l.id]);
export const nextLessons = (n = 3) => lessons.filter((l) => !isDone(l)).slice(0, n);

/** Where the learner is: the stage of their next lesson (or the last one). */
export function currentStage() {
  const next = lessons.find((l) => !isDone(l));
  return STAGES.find((s) => s.id === (next ? next.stage : 'n3'));
}

export function stageProgress(stageId) {
  const ls = lessons.filter((l) => l.stage === stageId);
  return { done: ls.filter(isDone).length, total: ls.length };
}

/** Everything the learner has started, for Sensei's context. */
export function knownSummary() {
  const s = get();
  const ids = Object.keys(s.srs);
  const byType = (t) => ids.map(item).filter((x) => x && x.type === t);
  const weak = Object.entries(s.srs)
    .filter(([, c]) => c.lapses >= 2 || (c.seen >= 3 && c.right / c.seen < 0.6))
    .map(([id]) => item(id)).filter(Boolean).slice(0, 15);
  const label = (x) => x.type === 'kana' ? x.ch : x.type === 'vocab' ? `${x.jp}(${x.kana})=${x.en}` : x.type === 'kanji' ? `${x.k}=${x.en}` : x.title;
  return {
    stage: currentStage(),
    hira: byType('kana').filter((k) => k.script === 'hira').length,
    kata: byType('kana').filter((k) => k.script === 'kata').length,
    vocab: byType('vocab').map(label),
    kanji: byType('kanji').map((k) => k.k).join(''),
    grammar: GRAMMAR.filter((g) => s.lessons[`L:g:${g.id}`]).map((g) => g.title),
    weak: weak.map(label),
  };
}
