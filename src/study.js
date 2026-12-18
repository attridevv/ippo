// Lessons (learn new things), reviews (SRS) and the grammar library.
import * as store from './store.js';
import { grade, learn, dueIds } from './srs.js';
import { lesson, item, grammar, GRAMMAR, LESSONS, isDone, nextLessons } from './content.js';
import { romajiToKana, finishKana, toHira } from './kana.js';
import { esc, $, $$, ICON, toast, speakBtn } from './ui.js';
import { speak } from './speech.js';

const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const auto = (t) => { if (store.get().prefs.autoplay) speak(t); };
const sayable = (x) => x.type === 'kana' ? (x.ch === 'ー' ? 'アー' : x.ch) : x.type === 'vocab' ? x.jp : x.type === 'kanji' ? (x.words?.[0]?.jp || x.k) : '';

export function askSensei(text) { sessionStorage.setItem('ippo-ask', text); location.hash = '#/sensei/ask'; }

// ── cards (shared by lessons and reviews) ───────────────────────────
function teachCard(x) {
  const R = store.get().prefs.romaji;
  if (x.type === 'kana') return `
    <div class="teach">
      <div class="glyph" lang="ja">${esc(x.ch)}</div>
      <p class="reading">${esc(x.romaji[0])}${x.romaji.length > 1 ? `<small> (also ${esc(x.romaji.slice(1).join(', '))})</small>` : ''}</p>
      ${speakBtn(sayable(x))}
      <p class="muted small">${x.script === 'hira' ? 'Hiragana' : 'Katakana'}. Say it out loud, then write it 5 times on paper.</p>
    </div>`;
  if (x.type === 'vocab') return `
    <div class="teach">
      <div class="glyph word" lang="ja">${esc(x.jp)}</div>
      ${x.jp !== x.kana ? `<p class="reading" lang="ja">${esc(x.kana)}</p>` : ''}
      ${R ? `<p class="mono small muted">${esc(toRomaji(x.kana))}</p>` : ''}
      <p class="meaning">${esc(x.en)} <span class="tag">${esc(posLabel(x.pos))}</span></p>
      ${speakBtn(x.jp)}
      ${x.ex ? `<div class="example"><p class="jp" lang="ja">${esc(x.ex.jp)} ${speakBtn(x.ex.jp, 'Play sentence')}</p><p class="muted small">${esc(x.ex.kana)}</p><p class="small">${esc(x.ex.en)}</p></div>` : ''}
    </div>`;
  if (x.type === 'kanji') return `
    <div class="teach">
      <div class="glyph" lang="ja">${esc(x.k)}</div>
      <p class="meaning">${esc(x.en)}</p>
      <p class="readings"><span><i>on</i> <b lang="ja">${esc((x.on || []).join('・') || '–')}</b></span><span><i>kun</i> <b lang="ja">${esc((x.kun || []).join('・') || '–')}</b></span><span><i>strokes</i> <b>${x.strokes}</b></span></p>
      ${x.hint ? `<p class="hint">${esc(x.hint)}</p>` : ''}
      <ul class="words">${(x.words || []).map((w) => `<li>${speakBtn(w.jp)}<b lang="ja">${esc(w.jp)}</b><span lang="ja">${esc(w.kana)}</span><span>${esc(w.en)}</span></li>`).join('')}</ul>
    </div>`;
  return '';
}

const POS = { noun: 'noun', 'verb-u': 'う-verb', 'verb-ru': 'る-verb', 'verb-irr': 'irregular verb', 'adj-i': 'い-adjective', 'adj-na': 'な-adjective', adv: 'adverb', pron: 'pronoun', expr: 'expression', counter: 'counter', particle: 'particle', q: 'question word', num: 'number' };
const posLabel = (p) => POS[p] || p || '';

// hiragana/katakana → romaji, for beginner hints
const RMAP = (() => {
  const m = {};
  const add = (k, v) => { m[k] = v; m[k.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))] = v; };
  const base = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo';
  for (const t of base.split(' ')) add(t[0], t.slice(1));
  for (const [k, v] of Object.entries({ きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', しゃ: 'sha', しゅ: 'shu', しょ: 'sho', ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo', ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo', みゃ: 'mya', みゅ: 'myu', みょ: 'myo', りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo', じゃ: 'ja', じゅ: 'ju', じょ: 'jo', びゃ: 'bya', びゅ: 'byu', びょ: 'byo', ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo' })) add(k, v);
  Object.assign(m, { ファ: 'fa', フィ: 'fi', フェ: 'fe', フォ: 'fo', ティ: 'ti', ディ: 'di', ウィ: 'wi', ウェ: 'we', チェ: 'che', シェ: 'she', ジェ: 'je' });
  return m;
})();
export function toRomaji(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (RMAP[two]) { out += RMAP[two]; i++; continue; }
    const c = s[i];
    if (c === 'っ' || c === 'ッ') { const nx = RMAP[s.slice(i + 1, i + 3)] || RMAP[s[i + 1]] || ''; out += nx[0] || ''; continue; }
    if (c === 'ー') { out += out.slice(-1); continue; }
    out += RMAP[c] ?? c;
  }
  return out;
}

// ── lesson runner ────────────────────────────────────────────────────
export function renderLesson(main, id) {
  const L = lesson(id);
  if (!L) { main.innerHTML = `<div class="card empty"><p>Lesson not found.</p><a class="btn" href="#/path">Back to the path</a></div>`; return; }
  if (L.kind === 'grammar') return renderGrammar(main, L.gid, L);
  const xs = L.ids.map(item).filter(Boolean);
  let i = 0;
  const intro = () => {
    const x = xs[i];
    main.innerHTML = `
    <div class="study">
      <div class="study-top"><a href="#/path" class="muted small">← ${esc(L.title)}</a><span class="mono small">learn ${i + 1}/${xs.length}</span></div>
      <div class="meter thin"><i style="width:${((i + 1) / (xs.length * 2)) * 100}%"></i></div>
      ${teachCard(x)}
      <div class="row center">
        ${i > 0 ? '<button class="btn" id="prev">Back</button>' : ''}
        <button class="btn primary" id="next">${i < xs.length - 1 ? 'Next' : 'Quick check'} ${ICON.arrow}</button>
      </div>
      <p class="kbd-hint">Enter / → next · Space to listen</p>
    </div>`;
    auto(sayable(x));
    $('#next').onclick = () => { if (i < xs.length - 1) { i++; intro(); } else check(); };
    $('#prev')?.addEventListener('click', () => { i--; intro(); });
  };
  // quick check: each item once (wrong ones come back)
  const check = () => {
    const queue = shuffle(xs);
    let n = 0;
    const total = queue.length;
    const ask = () => {
      if (!queue.length) return finish();
      const x = queue.shift();
      quiz(main, x, { label: `check ${Math.min(++n, total)}/${total}`, back: L.title, progress: (total + n) / (total * 2), pool: xs }, (ok) => { if (!ok) { queue.push(x); n--; } ask(); });
    };
    ask();
  };
  const finish = () => {
    const first = !isDone(L);
    learn(L.ids);
    store.update((s) => { s.lessons[L.id] = store.dayKey(); });
    const nx = nextLessons(1)[0];
    main.innerHTML = `
    <div class="study done-screen">
      <p class="stamp" lang="ja">済</p>
      <h1>${esc(L.title)}: done.</h1>
      <p class="muted">${xs.length} new card${xs.length > 1 ? 's' : ''} ${first ? 'added to' : 'already in'} your reviews. You'll see them again in about 10 minutes, then tomorrow.</p>
      <div class="row center">${nx ? `<a class="btn" href="#/learn/${encodeURIComponent(nx.id)}">Next: ${esc(nx.title)}</a>` : ''}<a class="btn primary" href="#/today">Back to today</a></div>
    </div>`;
  };
  intro();
}

/** One question about one item. Calls done(correct). */
function quiz(main, x, ctx, done) {
  currentReview = Boolean(ctx.reviewing);
  const head = `<div class="study-top"><a href="#/${ctx.reviewing ? 'today' : 'path'}" class="muted small">← ${esc(ctx.back)}</a><span class="mono small">${esc(ctx.label)}</span></div>
    <div class="meter thin"><i style="width:${Math.min(1, ctx.progress) * 100}%"></i></div>`;
  // kana → type romaji
  if (x.type === 'kana') {
    main.innerHTML = `<div class="study">${head}
      <div class="prompt"><div class="glyph" lang="ja">${esc(x.ch)}</div><p class="muted small">Type the sound in romaji</p></div>
      <form class="answer"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. ka"><button class="btn primary">Check</button></form>
      <div id="fb"></div></div>`;
    const inp = $('#ans'); inp.focus();
    $('.answer', main).onsubmit = (e) => {
      e.preventDefault();
      const v = inp.value.trim().toLowerCase();
      if (!v) return;
      const ok = x.romaji.includes(v) || (x.ch === 'ー' && /^-|ー|—$/.test(v));
      inp.disabled = true;
      speak(sayable(x));
      feedback(ok, `<b lang="ja">${esc(x.ch)}</b> = ${esc(x.romaji[0])}`, x, done);
    };
    return;
  }
  // vocab with a kanji form → type the reading
  if (x.type === 'vocab' && x.jp !== x.kana && ctx.reviewing) {
    main.innerHTML = `<div class="study">${head}
      <div class="prompt"><div class="glyph word" lang="ja">${esc(x.jp)}</div><p class="muted small">Type the reading (romaji turns into kana)</p></div>
      <form class="answer"><input id="ans" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="よみかた"><button class="btn primary">Check</button></form>
      <div id="fb"></div></div>`;
    const inp = $('#ans'); inp.focus();
    inp.oninput = () => { inp.value = romajiToKana(inp.value); };
    $('.answer', main).onsubmit = (e) => {
      e.preventDefault();
      const v = toHira(finishKana(inp.value.trim()));
      if (!v) return;
      inp.value = v; inp.disabled = true;
      const ok = v === toHira(x.kana);
      speak(x.jp);
      feedback(ok, `<b lang="ja">${esc(x.jp)}</b> <span lang="ja">${esc(x.kana)}</span> · ${esc(x.en)}${x.ex ? `<p class="small muted" lang="ja">${esc(x.ex.jp)} ${speakBtn(x.ex.jp)}</p><p class="small muted">${esc(x.ex.en)}</p>` : ''}`, x, done, ok);
    };
    return;
  }
  // grammar quiz → multiple choice from the item itself
  if (x.type === 'gquiz') {
    const order = shuffle(x.choices.map((c, k) => k));
    main.innerHTML = `<div class="study">${head}
      <div class="prompt"><p class="kicker">${esc(x.title)}</p><p class="glyph sentence" lang="ja">${esc(x.q)}</p><p class="muted small">${esc(x.en)}</p></div>
      <div class="choices">${order.map((k, n) => `<button class="choice" data-k="${k}" lang="ja"><span class="mono">${n + 1}</span>${esc(x.choices[k])}</button>`).join('')}</div>
      <div id="fb"></div></div>`;
    pickChoice(main, (k) => {
      const ok = k === x.answer;
      const full = x.q.replace(/（\s*）|\(\s*\)/, x.choices[x.answer]);
      speak(full);
      feedback(ok, `<span lang="ja">${esc(full)}</span> ${speakBtn(full)}<br><span class="small">${esc(x.en)}</span>`, x, done);
    }, x.answer);
    return;
  }
  // vocab / kanji in lessons → choose the meaning; in reviews → recall, then self-grade
  if (!ctx.reviewing) {
    const pool = (ctx.pool || []).filter((y) => y.id !== x.id);
    const opts = shuffle([x, ...shuffle(pool).slice(0, 3)]);
    main.innerHTML = `<div class="study">${head}
      <div class="prompt"><div class="glyph ${x.type === 'vocab' ? 'word' : ''}" lang="ja">${esc(x.jp || x.k)}</div><p class="muted small">What does it mean?</p></div>
      <div class="choices">${opts.map((o, n) => `<button class="choice" data-k="${n}"><span class="mono">${n + 1}</span>${esc(o.en)}</button>`).join('')}</div>
      <div id="fb"></div></div>`;
    pickChoice(main, (n) => {
      const ok = opts[n].id === x.id;
      speak(sayable(x));
      feedback(ok, `<b lang="ja">${esc(x.jp || x.k)}</b> ${x.kana ? `<span lang="ja">${esc(x.kana)}</span>` : ''} = ${esc(x.en)}`, x, done);
    }, opts.findIndex((o) => o.id === x.id));
    return;
  }
  main.innerHTML = `<div class="study">${head}
    <div class="prompt"><div class="glyph ${x.type === 'vocab' ? 'word' : ''}" lang="ja">${esc(x.jp || x.k)}</div><p class="muted small">Say the ${x.type === 'kanji' ? 'meaning and a reading' : 'meaning'} out loud, then reveal</p></div>
    <div class="row center"><button class="btn primary" id="reveal">Reveal</button></div><div id="fb"></div></div>`;
  $('#reveal').onclick = () => {
    $('#reveal').remove();
    speak(sayable(x));
    $('#fb').innerHTML = `<div class="reveal">${teachCard(x)}</div>${gradeRow(true)}`;
    bindGrades(x, done);
  };
}

function pickChoice(main, onPick, correctIdx) {
  const btns = $$('.choice', main);
  const pick = (b) => {
    if (btns[0].disabled) return;
    btns.forEach((c) => { c.disabled = true; });
    const k = +b.dataset.k;
    b.classList.add(k === correctIdx ? 'right' : 'wrong');
    btns.find((c) => +c.dataset.k === correctIdx)?.classList.add('right');
    onPick(k);
  };
  btns.forEach((b) => { b.onclick = () => pick(b); });
  keyHandler = (e) => { const n = +e.key; if (n >= 1 && n <= btns.length && !btns[0].disabled) pick(btns[n - 1]); };
}

/** Show right/wrong and move on. In reviews the result becomes an SRS grade. */
function feedback(ok, html, x, done) {
  const reviewing = currentReview;
  $('#fb').innerHTML = `
    <div class="fb ${ok ? 'ok' : 'bad'}"><p class="fb-title">${ok ? 'Correct' : 'Not quite'}</p><div>${html}</div>
    <div class="row">${!ok ? `<button class="btn ghost sm" data-ask>Ask Sensei why</button>` : ''}${!ok && x.type !== 'gquiz' ? '<button class="btn ghost sm" id="override">I was right (typo)</button>' : ''}</div></div>
    ${reviewing && ok ? gradeRow(false) : `<div class="row center"><button class="btn primary" id="cont">Continue ${ICON.arrow}</button></div>`}`;
  $('[data-ask]')?.addEventListener('click', () => askSensei(explainPrompt(x)));
  $('#override')?.addEventListener('click', () => { if (reviewing) { grade(x.id, 3); done(true, true); } else done(true); });
  if (reviewing && ok) bindGrades(x, done);
  else $('#cont').onclick = () => { if (reviewing) grade(x.id, 1); done(ok); };
  setTimeout(() => ($('#cont') || $('[data-g="3"]'))?.focus(), 0);
}

const gradeRow = (withAgain) => `<div class="grades">${withAgain ? '<button class="g1" data-g="1"><b>Again</b><small>forgot</small></button>' : ''}<button class="g2" data-g="2"><b>Hard</b><small>slow</small></button><button class="g3" data-g="3"><b>Good</b><small>Enter</small></button><button class="g4" data-g="4"><b>Easy</b><small>instant</small></button></div>`;
function bindGrades(x, done) {
  $$('[data-g]').forEach((b) => { b.onclick = () => { const g = +b.dataset.g; grade(x.id, g); done(g > 1, true); }; });
  setTimeout(() => $('[data-g="3"]')?.focus(), 0);
}

function explainPrompt(x) {
  if (x.type === 'kana') return `I keep mixing up the kana ${x.ch} (${x.romaji[0]}). Can you give me a memory trick and tell me which kana it looks like?`;
  if (x.type === 'vocab') return `Help me remember ${x.jp} (${x.kana}, "${x.en}"). Break it down, give a memory trick and 2 more simple example sentences.`;
  if (x.type === 'kanji') return `Help me remember the kanji ${x.k} ("${x.en}"). Explain its parts, when to use which reading, and give a memory trick.`;
  if (x.type === 'gquiz') return `In "${x.q}" the answer is ${x.choices[x.answer]}. Why is that right and why are the others wrong? (Grammar point: ${x.title})`;
  return '';
}

// keyboard: Enter continues, Space speaks, number keys pick choices, 1-4 grade
let keyHandler = null;
let currentReview = false;
document.addEventListener('keydown', (e) => {
  if (!location.hash.match(/^#\/(learn|review|grammar)/)) return;
  const inInput = e.target.matches('input, textarea');
  const grades = $$('[data-g]');
  if (grades.length && !inInput && ['1', '2', '3', '4'].includes(e.key)) { $(`[data-g="${e.key}"]`)?.click(); e.preventDefault(); return; }
  if (keyHandler && !inInput) keyHandler(e);
  if (inInput) return;
  if (e.key === 'Enter' || e.key === 'ArrowRight') {
    const b = $('#cont') || $('#next') || $('#reveal') || $('[data-g="3"]');
    if (b && document.activeElement !== b) { b.click(); e.preventDefault(); }
  } else if (e.key === 'ArrowLeft') $('#prev')?.click();
  else if (e.key === ' ') { const s = $('.study [data-speak]'); if (s) { e.preventDefault(); s.click(); } }
});

// ── reviews ──────────────────────────────────────────────────────────
export function renderReview(main) {
  const ids = dueIds().filter((id) => item(id));
  if (!ids.length) {
    currentReview = false;
    const soon = Object.values(store.get().srs).map((c) => c.due).sort((a, b) => a - b)[0];
    main.innerHTML = `<div class="study done-screen"><p class="stamp" lang="ja">空</p><h1>Nothing to review.</h1>
      <p class="muted">${soon ? `Next card is due ${new Date(soon).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}.` : 'Learn a lesson and its cards will show up here.'}</p>
      <div class="row center"><a class="btn primary" href="#/today">Back to today</a></div></div>`;
    return;
  }
  currentReview = true;
  const queue = shuffle(ids.slice(0, 120));
  const total = queue.length;
  let n = 0, right = 0;
  const retry = new Set();
  const next = () => {
    keyHandler = null;
    if (!queue.length || !location.hash.startsWith('#/review')) return finish();
    const id = queue.shift();
    n++;
    quiz(main, item(id), { reviewing: true, label: `${Math.min(n, total)}/${total}`, back: 'Reviews', progress: n / total }, (ok) => {
      if (ok && !retry.has(id)) right++;
      // a missed card comes back once more in this session
      if (!ok && !retry.has(id)) { retry.add(id); queue.splice(Math.min(queue.length, 4 + Math.floor(Math.random() * 4)), 0, id); n--; }
      next();
    });
  };
  const finish = () => {
    currentReview = false;
    if (!location.hash.startsWith('#/review')) return;
    main.innerHTML = `<div class="study done-screen"><p class="stamp" lang="ja">済</p><h1>${total} reviewed.</h1>
      <p class="muted">${right} remembered first time (${Math.round((right / total) * 100)}%). The ones you missed will come back sooner.</p>
      <div class="row center"><a class="btn primary" href="#/today">Back to today</a></div></div>`;
  };
  next();
}

// ── grammar ──────────────────────────────────────────────────────────
export function renderGrammarList(main) {
  const s = store.get();
  const levels = ['N5', 'N4'];
  main.innerHTML = `<header class="page-head"><div><p class="kicker">Grammar · 文法</p><h1>Grammar library</h1>
    <p class="muted">Every point in the path, in order. Points unlock as you reach them, but you can read ahead any time.</p></div></header>
    ${levels.map((lv) => `<h2 class="h2">${lv}</h2><ol class="glist">${GRAMMAR.filter((g) => g.level === lv).map((g) => {
      const done = s.lessons[`L:g:${g.id}`];
      return `<li class="${done ? 'done' : ''}"><a href="#/grammar/${g.id}"><b lang="ja">${esc(g.title)}</b><span>${esc(g.meaning)}</span>${done ? ICON.check : ''}</a></li>`;
    }).join('')}</ol>`).join('')}`;
}

export function renderGrammar(main, gid, L) {
  const g = grammar(gid);
  if (!g) { main.innerHTML = `<div class="card empty"><p>Grammar point not found.</p><a class="btn" href="#/grammar">Back</a></div>`; return; }
  const lessonObj = L || LESSONS.find((l) => l.gid === gid);
  const done = lessonObj && isDone(lessonObj);
  main.innerHTML = `
  <article class="gram">
    <a href="#/${L ? 'path' : 'grammar'}" class="muted small">← ${L ? 'Path' : 'Grammar'}</a>
    <p class="kicker">${g.level} grammar</p>
    <h1 lang="ja">${esc(g.title)}</h1>
    <p class="lede">${esc(g.meaning)}</p>
    <div class="form-box"><span class="kicker">Form</span><p lang="ja">${esc(g.form)}</p></div>
    ${g.explain.map((p) => `<p>${esc(p)}</p>`).join('')}
    <h2 class="h2">Examples</h2>
    <ol class="lines">${g.examples.map((e) => `<li>${speakBtn(e.jp)}<div><p class="jp" lang="ja">${esc(e.jp)}</p><p class="muted small" lang="ja">${esc(e.kana)}</p><p class="small">${esc(e.en)}</p></div></li>`).join('')}</ol>
    ${g.notes ? `<p class="hint">${esc(g.notes)}</p>` : ''}
    <div class="row">
      <button class="btn primary" id="gq">${done ? 'Practise the questions' : 'Check & add to reviews'} ${ICON.arrow}</button>
      <button class="btn" id="gs">Practise with Sensei</button>
    </div>
  </article>`;
  $('#gs').onclick = () => askSensei(`Let's practise "${g.title}" (${g.meaning}). Give me 5 short English sentences to translate into Japanese one at a time, using only words I know. Correct each answer before giving the next.`);
  $('#gq').onclick = () => {
    const xs = g.quiz.map((_, i) => item(`gq:${g.id}:${i}`));
    const queue = [...xs];
    let n = 0;
    const ask = () => {
      keyHandler = null;
      if (!queue.length) {
        if (lessonObj) { learn(lessonObj.ids); store.update((s) => { s.lessons[lessonObj.id] ??= store.dayKey(); }); }
        toast(done ? 'Nice.' : `${g.title} added to your reviews`);
        location.hash = L ? '#/today' : '#/grammar';
        return;
      }
      const x = queue.shift();
      quiz(main, x, { label: `${++n}/${xs.length}`, back: g.title, progress: n / xs.length }, (ok) => { if (!ok) { queue.push(x); } ask(); });
    };
    ask();
  };
}
