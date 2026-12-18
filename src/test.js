// JLPT-style mock test built from the app's own content.
import * as store from './store.js';
import { item, VOCAB_SETS, GRAMMAR } from './content.js';
import { esc, $, $$, ICON, speakBtn } from './ui.js';
import { speak } from './speech.js';

const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);

const SECTIONS = {
  reading: { jp: '漢字読み', en: 'Kanji reading', how: 'Choose the reading of the underlined word.' },
  writing: { jp: '表記', en: 'Orthography', how: 'Choose how the word is written.' },
  context: { jp: '文脈規定', en: 'Vocabulary in context', how: 'Choose the word that fits the blank.' },
  grammar: { jp: '文法', en: 'Grammar', how: 'Choose the word that fits the blank.' },
  listening: { jp: '聴解', en: 'Listening', how: 'Listen, then choose what it means.' },
};

function build(level, learnedOnly) {
  const s = store.get();
  const allVocab = VOCAB_SETS.flatMap((x) => x.items.map((v) => item(v.id)));
  const vocab = learnedOnly ? allVocab.filter((v) => s.srs[v.id]) : allVocab;
  const kanjiWords = vocab.filter((v) => v.jp !== v.kana);
  const others = (x, key) => pickN(allVocab.filter((v) => v.id !== x.id && v[key] !== x[key] && (key !== 'jp' || v.jp !== v.kana)), 3).map((v) => v[key]);
  const qs = [];
  for (const x of pickN(kanjiWords, 5)) qs.push({ sec: 'reading', prompt: `<u>${esc(x.jp)}</u>`, choices: shuffle([x.kana, ...others(x, 'kana')]), answer: x.kana, explain: `${x.jp} (${x.kana}) = ${x.en}` });
  for (const x of pickN(kanjiWords, 5)) qs.push({ sec: 'writing', prompt: `<u>${esc(x.kana)}</u>`, choices: shuffle([x.jp, ...others(x, 'jp')]), answer: x.jp, explain: `${x.kana} is written ${x.jp} (${x.en})` });
  const inCtx = vocab.filter((v) => v.ex && v.ex.jp.includes(v.jp) && v.jp.length > 1);
  for (const x of pickN(inCtx, 5)) {
    const same = allVocab.filter((v) => v.pos === x.pos && v.id !== x.id && v.jp !== x.jp);
    qs.push({ sec: 'context', prompt: esc(x.ex.jp.replace(x.jp, '（　　）')), choices: shuffle([x.jp, ...pickN(same, 3).map((v) => v.jp)]), answer: x.jp, explain: `${x.ex.jp} ${x.ex.en}` });
  }
  const gram = GRAMMAR.filter((g) => (level === 'N4' ? true : g.level === 'N5') && (!learnedOnly || s.lessons[`L:g:${g.id}`]));
  for (const q of pickN(gram.flatMap((g) => g.quiz), 5)) qs.push({ sec: 'grammar', prompt: `${esc(q.q)}<br><small class="muted" lang="en">${esc(q.en)}</small>`, choices: shuffle(q.choices), answer: q.choices[q.answer], explain: `${q.q.replace(/（\s*）/, q.choices[q.answer])} ${q.en}` });
  const sentences = [...vocab.filter((v) => v.ex).map((v) => v.ex), ...gram.flatMap((g) => g.examples)];
  const allEn = [...allVocab.filter((v) => v.ex).map((v) => v.ex.en), ...GRAMMAR.flatMap((g) => g.examples.map((e) => e.en))];
  for (const e of pickN(sentences, 5)) qs.push({ sec: 'listening', audio: e.jp, prompt: '', choices: shuffle([e.en, ...pickN(allEn.filter((t) => t !== e.en), 3)]), answer: e.en, explain: `${e.jp} ${e.kana}` });
  return qs;
}

export function renderTest(main) {
  const s = store.get();
  const learnedVocab = Object.keys(s.srs).filter((id) => id.startsWith('v-')).length;
  const enough = learnedVocab >= 40;
  const last = s.tests.at(-1);
  main.innerHTML = `
  <header class="page-head"><div><p class="kicker">Mock test · 模擬試験</p><h1>Practise the real thing.</h1>
  <p class="muted">25 questions in the JLPT's own question styles: ${Object.values(SECTIONS).map((x) => x.en).join(', ')}. Pass mark for practice: 60%.</p></div></header>
  <div class="card form">
    <label>Level<select id="lvl"><option>N5</option><option>N4</option></select></label>
    <label class="check"><input type="checkbox" id="learned" ${enough ? 'checked' : 'disabled'}> Only things I've learned ${enough ? '' : `<small class="muted">(unlocks at 40 words; you have ${learnedVocab})</small>`}</label>
    <button class="btn primary big" id="start">Start test ${ICON.arrow}</button>
    ${!enough ? '<p class="muted small">Until then the test draws from the whole N5 syllabus: a preview of where you\'re heading. Expect to miss a lot, and that\'s fine.</p>' : ''}
    ${last ? `<p class="muted small">Last time: ${Math.round((last.score / last.total) * 100)}% (${esc(last.level)}, ${new Date(last.at).toLocaleDateString('en-GB')}).</p>` : ''}
  </div>`;
  $('#start').onclick = () => run(main, $('#lvl').value, $('#learned').checked);
}

function run(main, level, learnedOnly) {
  const qs = build(level, learnedOnly);
  const answers = [];
  const t0 = Date.now();
  let i = 0;
  const show = () => {
    if (!location.hash.startsWith('#/test')) return;
    if (i >= qs.length) return results();
    const q = qs[i];
    const sec = SECTIONS[q.sec];
    main.innerHTML = `
    <div class="study">
      <div class="study-top"><span class="muted small">${level} mock · <span lang="ja">${sec.jp}</span> ${sec.en}</span><span class="mono small">${i + 1}/${qs.length}</span></div>
      <div class="meter thin"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <p class="muted small">${sec.how}</p>
      <div class="prompt">${q.audio ? `<button class="btn big" id="play">${ICON.speak} Play</button>` : `<p class="glyph sentence" lang="ja">${q.prompt}</p>`}</div>
      <div class="choices">${q.choices.map((c, n) => `<button class="choice" data-n="${n}" ${q.sec === 'listening' ? '' : 'lang="ja"'}><span class="mono">${n + 1}</span>${esc(c)}</button>`).join('')}</div>
    </div>`;
    if (q.audio) { const p = () => speak(q.audio, 0.85); $('#play').onclick = p; setTimeout(p, 300); }
    const pick = (n) => { answers[i] = q.choices[n]; i++; show(); };
    $$('.choice', main).forEach((b) => { b.onclick = () => pick(+b.dataset.n); });
    onkey = (e) => { const n = +e.key; if (n >= 1 && n <= q.choices.length) pick(n - 1); };
  };
  const results = () => {
    onkey = null;
    const sections = {};
    let score = 0;
    qs.forEach((q, k) => { sections[q.sec] ??= [0, 0]; sections[q.sec][1]++; if (answers[k] === q.answer) { sections[q.sec][0]++; score++; } });
    store.update((s) => { s.tests.push({ at: Date.now(), level, score, total: qs.length, sections, learnedOnly, sec: Math.round((Date.now() - t0) / 1000) }); });
    const pct = Math.round((score / qs.length) * 100);
    const wrong = qs.map((q, k) => ({ q, a: answers[k] })).filter((x) => x.a !== x.q.answer);
    main.innerHTML = `
    <div class="study done-screen">
      <p class="stamp ${pct >= 60 ? '' : 'fail'}" lang="ja">${pct >= 60 ? '合格' : '再挑戦'}</p>
      <h1>${score}/${qs.length} · ${pct}%</h1>
      <p class="muted">${pct >= 60 ? 'Pass. Keep this up across a few tests and you\'re ready for the real one.' : 'Not a pass yet. Every miss below is a card worth reviewing.'} Time: ${Math.round((Date.now() - t0) / 60000)} min.</p>
      <table class="tbl"><tbody>${Object.entries(sections).map(([k, [a, b]]) => `<tr><td lang="ja">${SECTIONS[k].jp}</td><td>${SECTIONS[k].en}</td><td class="mono">${a}/${b}</td></tr>`).join('')}</tbody></table>
    </div>
    ${wrong.length ? `<h2 class="h2">Review your misses</h2><ol class="lines">${wrong.map(({ q, a }) => `<li>${q.audio ? speakBtn(q.audio) : ''}<div><p lang="ja">${q.audio ? '' : q.prompt + ' → '}<b>${esc(q.answer)}</b></p><p class="muted small">You chose: ${esc(a ?? '–')} · ${esc(q.explain)}</p></div></li>`).join('')}</ol>` : ''}
    <div class="row center"><a class="btn" href="#/stats">See all results</a><button class="btn primary" id="again">Another test</button></div>`;
    $('#again').onclick = () => renderTest(main);
  };
  show();
}

let onkey = null;
document.addEventListener('keydown', (e) => { if (onkey && location.hash.startsWith('#/test') && !e.target.matches('input, select, textarea')) onkey(e); });
