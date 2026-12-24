import * as store from './store.js';
import { dueIds, forecast, maturity } from './srs.js';
import { STAGES, LESSONS, isDone, nextLessons, currentStage, stageProgress, item, GRAMMAR } from './content.js';
import { esc, $, $$, ICON, toast, speakBtn } from './ui.js';
import { speak } from './speech.js';
import { renderLesson, renderReview, renderGrammarList, renderGrammar } from './study.js';
import { renderSensei } from './sensei.js';
import { renderTest } from './test.js';

const main = $('#main');
const NAV = [
  ['today', 'Today', ICON.today], ['path', 'Path', ICON.path], ['review', 'Review', ICON.review],
  ['sensei', 'Sensei', ICON.sensei], ['grammar', 'Grammar', ICON.grammar], ['test', 'Mock test', ICON.test],
  ['stats', 'Stats', ICON.stats], ['settings', 'Settings', ICON.settings],
];
const TABS = ['today', 'review', 'sensei', 'path', 'more'];

// ── shell ────────────────────────────────────────────────────────────
function shell(route) {
  const due = dueIds().length;
  $('#rail').innerHTML = `
    <a class="brand" href="#/today"><span class="brand-mark">一歩</span><span class="brand-name">Ippo</span></a>
    <nav>${NAV.map(([id, label, icon]) => `<a href="#/${id}" class="${route === id ? 'on' : ''}">${icon}<span>${label}</span>${id === 'review' && due ? `<b class="pill">${due}</b>` : ''}</a>`).join('')}</nav>
    <div class="rail-foot"><span class="streak">${ICON.flame}${store.streak()} day streak</span><span id="mins">${store.minutesOn(store.dayKey())} min today</span></div>`;
  const tabMeta = { today: ['Today', ICON.today], review: ['Review', ICON.review], sensei: ['Sensei', ICON.sensei], path: ['Path', ICON.path], more: ['More', ICON.more] };
  const moreRoutes = ['grammar', 'test', 'stats', 'settings', 'more'];
  $('#tabs').innerHTML = TABS.map((id) => {
    const on = route === id || (id === 'more' && moreRoutes.includes(route));
    return `<a href="#/${id}" class="${on ? 'on' : ''}">${tabMeta[id][1]}<span>${tabMeta[id][0]}</span>${id === 'review' && due ? `<b class="pill">${due}</b>` : ''}</a>`;
  }).join('');
}

addEventListener('ippo:tick', () => { const m = $('#mins'); if (m) m.textContent = `${store.minutesOn(store.dayKey())} min today`; });

// ── router ───────────────────────────────────────────────────────────
export function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

function route() {
  speechSynthesis?.cancel?.();
  const [name = 'today', ...rest] = location.hash.replace(/^#\/?/, '').split('/');
  const arg = decodeURIComponent(rest.join('/'));
  if (!store.get().profile) { shell(''); return onboarding(); }
  shell(name);
  main.scrollTo?.(0, 0); scrollTo(0, 0);
  const views = {
    today, path, stats, settings, more, listen,
    review: () => renderReview(main),
    learn: () => renderLesson(main, arg),
    grammar: () => (arg ? renderGrammar(main, arg) : renderGrammarList(main)),
    sensei: () => renderSensei(main, arg),
    test: () => renderTest(main),
  };
  (views[name] || today)();
  document.title = `${(NAV.find(([id]) => id === name) || [])[1] || 'Ippo'} · Ippo`;
}
addEventListener('hashchange', route);

// global delegated actions
document.addEventListener('click', (e) => {
  const sp = e.target.closest('[data-speak]');
  if (sp) { e.preventDefault(); speak(sp.dataset.speak); }
});

// ── onboarding ───────────────────────────────────────────────────────
function onboarding() {
  main.innerHTML = `
  <section class="onb">
    <p class="kicker">一歩 · ippo · "one step"</p>
    <h1>Japanese, one step a day.</h1>
    <p class="lede">A path from your first あ to fluency: a daily plan, spaced repetition, JLPT-style tests, and a sensei you can talk to in Japanese at your own level.</p>
    <form id="onb" class="card form">
      <label>What should Sensei call you?<input name="name" required maxlength="30" autocomplete="given-name" placeholder="Dev"></label>
      <label>Daily study time
        <select name="minutes">
          <option value="30">30 minutes</option><option value="60">1 hour</option>
          <option value="90" selected>1.5 hours</option><option value="120">2 hours</option>
        </select></label>
      <label>Where are you starting?
        <select name="start">
          <option value="zero" selected>From zero (can't read kana yet)</option>
          <option value="hira">I can read hiragana</option>
          <option value="kana">I can read hiragana and katakana</option>
        </select></label>
      <button class="btn primary big">Take the first step ${ICON.arrow}</button>
    </form>
  </section>`;
  $('#onb').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    store.update((s) => {
      s.profile = { name: f.get('name').trim(), minutes: +f.get('minutes'), start: store.dayKey(), goal: 'fluency' };
      const skip = f.get('start');
      const now = store.dayKey();
      for (const l of LESSONS) {
        if ((skip === 'hira' || skip === 'kana') && l.stage === 'hira') s.lessons[l.id] = now;
        if (skip === 'kana' && l.stage === 'kata') s.lessons[l.id] = now;
      }
    });
    go('#/today');
  });
}

// ── today ────────────────────────────────────────────────────────────
const lessonsToday = () => Object.values(store.get().lessons).filter((d) => d === store.dayKey()).length;

function buildPlan() {
  const { profile } = store.get();
  const M = profile.minutes;
  const due = dueIds().length;
  const stage = currentStage();
  const t = store.today();
  const kanaStage = stage.id === 'hira' || stage.id === 'kata';
  const target = M >= 60 ? 2 : 1;
  const newCount = due > 150 ? 0 : due > 80 ? 1 : target;
  const next = nextLessons(Math.max(newCount, 1));
  const blocks = [];

  blocks.push({ id: 'review', min: Math.max(5, Math.min(30, Math.ceil(due * 9 / 60))), title: due ? `Review ${due} card${due === 1 ? '' : 's'}` : 'Reviews: all clear',
    sub: due ? 'Always first. Old memories before new ones.' : 'Nothing due. New cards from today\'s lesson will show up here.',
    href: due ? '#/review' : '', done: due === 0, auto: true });

  const ld = lessonsToday();
  blocks.push({ id: 'learn', min: 15 * newCount || 10, title: newCount ? `Learn ${newCount} new lesson${newCount > 1 ? 's' : ''}` : 'No new lessons today',
    sub: newCount ? next.slice(0, newCount).map((l) => l.title).join(' · ') : `${due} reviews waiting. Clear the pile first, then learn.`,
    href: next[0] ? `#/learn/${encodeURIComponent(next[0].id)}` : '#/path', done: newCount ? ld >= newCount : true, auto: true, progress: newCount ? `${Math.min(ld, newCount)}/${newCount}` : '' });

  blocks.push({ id: 'write', min: kanaStage ? 15 : 10, title: kanaStage ? 'Write each new kana 10× by hand' : 'Handwriting: today\'s kanji & words',
    sub: 'Pen and paper. Say each one out loud as you write it. Writing is what makes the shapes stick.', done: !!t.plan.write });

  blocks.push({ id: 'listen', min: 10, title: 'Listen & shadow', sub: kanaStage ? 'Hear every kana you\'ve learned and repeat it out loud.' : 'Play sentences you know and repeat them right after the voice.', href: '#/listen', done: !!t.plan.listen });

  if (M >= 30) blocks.push({ id: 'sensei', min: kanaStage ? 10 : 15, title: kanaStage ? 'Ask Sensei' : 'Conversation with Sensei',
    sub: kanaStage ? 'Ask about anything confusing: pronunciation, similar-looking kana, how Japanese works.' : 'A short chat in Japanese, using only words you know. Sensei corrects you as you go.',
    href: kanaStage ? '#/sensei/ask' : '#/sensei/talk', done: (t.chat || 0) >= 4, auto: true, progress: `${Math.min(t.chat || 0, 4)}/4 messages` });

  if (!kanaStage && M >= 60) blocks.push({ id: 'read', min: 15, title: 'Reading practice', sub: 'Sensei writes a short passage from your words, then asks you questions about it.', href: '#/sensei/read', done: !!t.plan.read });

  if (M >= 90) blocks.push({ id: 'immerse', min: Math.max(10, M - blocks.reduce((a, b) => a + b.min, 0)), title: 'Immersion',
    sub: kanaStage ? 'Comprehensible Japanese (YouTube, "complete beginner" playlist). Don\'t try to understand everything; get used to the sound.'
      : stage.id === 'n5' ? 'Nihongo con Teppei for Beginners (podcast) or Comprehensible Japanese. Just listen.'
      : 'NHK News Web Easy, a graded reader, or an anime episode with Japanese subtitles.', done: !!t.plan.immerse });
  return blocks;
}

function today() {
  const s = store.get();
  const plan = buildPlan();
  const total = plan.reduce((a, b) => a + b.min, 0);
  const doneN = plan.filter((b) => b.done).length;
  const stage = currentStage();
  const sp = stageProgress(stage.id);
  const mins = store.minutesOn(store.dayKey());
  const goal = s.profile.minutes;
  const hr = new Date().getHours();
  const hello = hr < 11 ? 'おはよう' : hr < 18 ? 'こんにちは' : 'こんばんは';
  const ring = Math.min(1, mins / goal);
  main.innerHTML = `
  <header class="page-head">
    <div>
      <p class="kicker">${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h1><span class="jp" lang="ja">${hello}</span>, ${esc(s.profile.name)}.</h1>
      <p class="muted">${stage.title} · lesson ${Math.min(sp.done + 1, sp.total)} of ${sp.total} · ${doneN}/${plan.length} done today</p>
    </div>
    <div class="ring" style="--p:${ring}" title="${mins} of ${goal} minutes">
      <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" class="ring-bg"/><circle cx="18" cy="18" r="15.9" class="ring-fg" pathLength="100" stroke-dasharray="${ring * 100} 100"/></svg>
      <span><b>${mins}</b>/${goal} min</span>
    </div>
  </header>
  <div class="today-grid">
    <ol class="plan">${plan.map((b, i) => `
      <li class="block ${b.done ? 'done' : ''}">
        <button class="tick" data-tick="${b.id}" ${b.auto ? 'disabled title="Ticks itself when you finish"' : 'title="Mark done"'} aria-label="Mark ${esc(b.title)} done">${b.done ? ICON.check : `<span>${i + 1}</span>`}</button>
        <div class="block-body">
          <div class="block-top"><h3>${esc(b.title)}</h3><span class="mono">${b.progress ? esc(b.progress) + ' · ' : ''}${b.min} min</span></div>
          <p>${esc(b.sub)}</p>
        </div>
        ${b.href ? `<a class="btn ${i === plan.findIndex((x) => !x.done) ? 'primary' : ''}" href="${b.href}">${b.done ? 'Again' : 'Start'}</a>` : ''}
      </li>`).join('')}
    </ol>
    <aside class="side">
      <div class="card">
        <p class="kicker">Plan total</p>
        <p class="big-num">${total}<small> min</small></p>
        <p class="muted small">Tuned for ${goal} min a day. Change it in Settings.</p>
        <hr>
        <p class="kicker">Studied away from the app?</p>
        <div class="row"><button class="btn sm" data-add="10">+10 min</button><button class="btn sm" data-add="30">+30 min</button></div>
      </div>
      <div class="card">
        <p class="kicker">Next 7 days of reviews</p>
        ${bars(forecast(7), ['Today', ...Array.from({ length: 6 }, (_, i) => new Date(Date.now() + (i + 1) * 864e5).toLocaleDateString('en-GB', { weekday: 'short' }))])}
      </div>
      ${wordOfDay()}
    </aside>
  </div>`;
  $$('[data-tick]', main).forEach((b) => b.addEventListener('click', () => {
    store.update(() => { const t = store.today(); t.plan[b.dataset.tick] = !t.plan[b.dataset.tick]; });
    today();
  }));
  $$('[data-add]', main).forEach((b) => b.addEventListener('click', () => {
    store.update(() => { store.today().manual += +b.dataset.add; });
    toast(`Added ${b.dataset.add} minutes`); today(); shell('today');
  }));
}

function wordOfDay() {
  const known = Object.keys(store.get().srs).map(item).filter((x) => x && x.type === 'vocab' && x.ex);
  if (!known.length) return `<div class="card quote"><p class="kicker">Words to live by</p><p class="jp big" lang="ja">千里の道も一歩から</p><p class="muted small">せんりのみちもいっぽから · A journey of a thousand miles begins with one step.</p></div>`;
  const d = Math.floor(Date.now() / 864e5);
  const w = known[d % known.length];
  return `<div class="card quote"><p class="kicker">From your words</p><p class="jp big" lang="ja">${esc(w.ex.jp)} ${speakBtn(w.ex.jp)}</p><p class="muted small">${esc(w.ex.kana)}<br>${esc(w.ex.en)}</p></div>`;
}

export function bars(vals, labels) {
  const max = Math.max(1, ...vals);
  return `<div class="bars">${vals.map((v, i) => `<div class="bar"><span class="bar-v">${v || ''}</span><i style="height:${(v / max) * 100}%"></i><span class="bar-l">${esc(labels[i])}</span></div>`).join('')}</div>`;
}

// ── listen & shadow ──────────────────────────────────────────────────
function listen() {
  const s = store.get();
  const known = Object.keys(s.srs).map(item).filter(Boolean);
  const kana = known.filter((x) => x.type === 'kana');
  let lines = [];
  for (const x of known) if (x.type === 'vocab' && x.ex) lines.push({ jp: x.ex.jp, kana: x.ex.kana, en: x.ex.en });
  for (const g of GRAMMAR) if (s.lessons[`L:g:${g.id}`]) for (const e of g.examples) lines.push(e);
  lines = lines.sort(() => Math.random() - 0.5).slice(0, 12);
  main.innerHTML = `
  <header class="page-head"><div><p class="kicker">Listen & shadow</p><h1>Hear it. Say it.</h1>
  <p class="muted">Play a line, then repeat it out loud straight away, copying the rhythm and pitch. Do each one 3 times.</p></div></header>
  ${lines.length ? `<div class="row"><button class="btn primary" id="playall">${ICON.speak} Play all with pauses</button></div>
  <ol class="lines">${lines.map((l) => `<li>${speakBtn(l.jp)}<div><p class="jp" lang="ja">${esc(l.jp)}</p><p class="muted small">${esc(l.kana)} · ${esc(l.en)}</p></div></li>`).join('')}</ol>` : ''}
  ${kana.length ? `<h2 class="h2">Your kana</h2><div class="kana-wall">${kana.map((k) => `<button class="kana-tile" data-speak="${esc(k.ch === 'ー' ? 'アー' : k.ch)}" lang="ja">${esc(k.ch)}<small>${esc(k.romaji[0])}</small></button>`).join('')}</div>` : ''}
  ${!lines.length && !kana.length ? `<div class="card empty"><p>Nothing to listen to yet. Do your first lesson and come back.</p><a class="btn primary" href="#/today">Back to today</a></div>` : ''}
  <div class="row end"><button class="btn primary" id="lis-done">${ICON.check} Done shadowing</button></div>`;
  $('#lis-done').addEventListener('click', () => { store.update(() => { store.today().plan.listen = true; }); toast('Nice. Listening logged.'); go('#/today'); });
  $('#playall')?.addEventListener('click', async () => {
    for (const l of lines) {
      if (!location.hash.startsWith('#/listen')) break;
      speak(l.jp);
      await new Promise((r) => setTimeout(r, 1500 + l.jp.length * 380));
    }
  });
}

// ── path ─────────────────────────────────────────────────────────────
function jlptSittings(from) {
  const out = [];
  for (let y = from.getFullYear(); y < from.getFullYear() + 4; y++) for (const m of [6, 11]) {
    const d = new Date(y, m, 1); while (d.getDay() !== 0) d.setDate(d.getDate() + 1);
    if (d > from) out.push(d);
  }
  return out;
}

function path() {
  const s = store.get();
  const perDay = s.profile.minutes >= 60 ? 2 : 1;
  const cur = currentStage();
  let remaining = 0;
  const fmt = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  main.innerHTML = `
  <header class="page-head"><div><p class="kicker">The path · 道</p><h1>From あ to fluent.</h1>
  <p class="muted">Each stage builds on the last. Dates are estimates at your pace (${perDay} lesson${perDay > 1 ? 's' : ''} a day plus reviews). JLPT runs on the first Sunday of July and December.</p></div></header>
  <ol class="stages">${STAGES.map((st) => {
    const ls = LESSONS.filter((l) => l.stage === st.id);
    const done = ls.filter(isDone).length;
    remaining += ls.length - done;
    // N3/N2 have no built-in lessons: estimate months of immersion + Sensei instead
        const eta = new Date(Date.now() + (remaining / perDay) * 1.25 * 864e5 + (st.open ? (st.id === 'n3' ? 270 : 670) * 864e5 : 0));
    const sit = st.exam ? jlptSittings(new Date(eta.getTime() + 21 * 864e5))[0] : null;
    const state = st.id === cur.id ? 'now' : ls.length && done === ls.length ? 'done' : '';
    const nextL = ls.find((l) => !isDone(l));
    return `<li class="stage ${state}">
      <div class="stage-mark" lang="ja">${esc(st.jp)}</div>
      <div class="stage-body">
        <div class="block-top"><h2>${esc(st.title)}</h2><span class="mono">${esc(st.weeks)}</span></div>
        <p>${esc(st.blurb)}</p>
        ${ls.length ? `<div class="meter"><i style="width:${(done / ls.length) * 100}%"></i></div><p class="mono small">${done}/${ls.length} lessons</p>` : `<p class="mono small">Built on Sensei: reading, conversation and writing practice at your level.</p>`}
        ${sit ? `<p class="small exam">${state === 'done' ? 'Ready to sit' : 'Ready around'} ${state === 'done' ? '' : esc(fmt(eta)) + ' → '}JLPT ${st.exam} on <b>${esc(fmt(sit))}</b></p>` : ''}
        ${ls.length ? `<details ${state === 'now' ? 'open' : ''}><summary>Lessons</summary><ol class="lesson-list">${ls.map((l) => `
          <li class="${isDone(l) ? 'done' : l === nextL ? 'next' : ''}"><a href="#/learn/${encodeURIComponent(l.id)}"><span class="lk">${l.kind}</span><span class="lt">${esc(l.title)}</span><span class="lp" lang="ja">${esc(l.preview || '')}</span>${isDone(l) ? ICON.check : ''}</a></li>`).join('')}</ol></details>` : ''}
      </div></li>`;
  }).join('')}</ol>`;
}

// ── stats ────────────────────────────────────────────────────────────
function stats() {
  const s = store.get();
  const cards = Object.entries(s.srs);
  const types = { kana: 'Kana', vocab: 'Words', kanji: 'Kanji', gquiz: 'Grammar' };
  const counts = {};
  for (const [id, c] of cards) {
    const t = item(id)?.type; if (!t) continue;
    counts[t] ??= { learning: 0, young: 0, mature: 0 };
    counts[t][maturity(c)]++;
  }
  const days = Object.keys(s.log).sort();
  const total = days.reduce((a, k) => a + store.minutesOn(k), 0);
  const last30 = days.filter((k) => k >= store.dayKey(new Date(Date.now() - 30 * 864e5)));
  const rev = last30.reduce((a, k) => a + s.log[k].reviews, 0);
  const cor = last30.reduce((a, k) => a + s.log[k].correct, 0);
  // heatmap: 20 weeks ending this week
  const end = new Date(); end.setHours(0, 0, 0, 0);
  const start = new Date(end); start.setDate(start.getDate() - (7 * 19 + ((end.getDay() + 6) % 7)));
  const cells = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const m = store.minutesOn(store.dayKey(d));
    const lvl = m === 0 ? 0 : m < 20 ? 1 : m < 45 ? 2 : m < 90 ? 3 : 4;
    cells.push(`<i class="hm${lvl}" title="${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}: ${m} min"></i>`);
  }
  const last14 = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5); return [store.minutesOn(store.dayKey(d)), d.toLocaleDateString('en-GB', { day: 'numeric' })]; });
  main.innerHTML = `
  <header class="page-head"><div><p class="kicker">Stats · 記録</p><h1>Your record.</h1></div></header>
  <div class="tiles">
    <div class="tile"><span>Streak</span><b>${store.streak()}</b><small>days ≥ 10 min</small></div>
    <div class="tile"><span>Total time</span><b>${(total / 60).toFixed(1)}</b><small>hours</small></div>
    <div class="tile"><span>Items learned</span><b>${cards.length}</b><small>in your deck</small></div>
    <div class="tile"><span>Accuracy</span><b>${rev ? Math.round((cor / rev) * 100) : '–'}${rev ? '<small>%</small>' : ''}</b><small>last 30 days · ${rev} reviews</small></div>
  </div>
  <div class="card"><p class="kicker">Minutes per day · last 20 weeks</p><div class="heat">${cells.join('')}</div>
    <p class="legend small muted">less <i class="hm0"></i><i class="hm1"></i><i class="hm2"></i><i class="hm3"></i><i class="hm4"></i> more</p></div>
  <div class="two">
    <div class="card"><p class="kicker">Last 14 days (minutes)</p>${bars(last14.map((x) => x[0]), last14.map((x) => x[1]))}</div>
    <div class="card"><p class="kicker">Deck by strength</p>
      <table class="tbl"><thead><tr><th></th><th>Learning</th><th>Young</th><th>Mature</th></tr></thead><tbody>
      ${Object.entries(types).map(([t, label]) => { const c = counts[t] || { learning: 0, young: 0, mature: 0 }; return `<tr><td>${label}</td><td>${c.learning}</td><td>${c.young}</td><td>${c.mature}</td></tr>`; }).join('')}
      </tbody></table>
      <p class="muted small">Young: seen again within 3 weeks. Mature: remembered 3+ weeks later. Mature cards are what you actually know.</p></div>
  </div>
  ${s.tests.length ? `<div class="card"><p class="kicker">Mock tests</p><ol class="lines">${s.tests.slice(-8).reverse().map((t) => `<li><b class="mono">${Math.round((t.score / t.total) * 100)}%</b><div><p>${esc(t.level)} mock · ${t.score}/${t.total}</p><p class="muted small">${new Date(t.at).toLocaleDateString('en-GB')} · ${Object.entries(t.sections).map(([k, v]) => `${k} ${v[0]}/${v[1]}`).join(' · ')}</p></div></li>`).join('')}</ol></div>` : ''}`;
}

// ── more (mobile) ────────────────────────────────────────────────────
function more() {
  main.innerHTML = `<header class="page-head"><div><h1>More</h1></div></header>
  <div class="more-list">${NAV.filter(([id]) => !['today', 'review', 'sensei', 'path'].includes(id)).map(([id, label, icon]) => `<a class="card" href="#/${id}">${icon}<span>${label}</span></a>`).join('')}</div>`;
}

// ── settings ─────────────────────────────────────────────────────────
async function settings() {
  const s = store.get();
  main.innerHTML = `
  <header class="page-head"><div><p class="kicker">Settings · 設定</p><h1>Settings</h1></div></header>
  <form id="set" class="card form">
    <label>Name<input name="name" value="${esc(s.profile.name)}" maxlength="30"></label>
    <label>Daily study time<select name="minutes">${[30, 60, 90, 120].map((m) => `<option value="${m}" ${s.profile.minutes === m ? 'selected' : ''}>${m} minutes</option>`).join('')}</select></label>
    <label>Voice speed<select name="rate">${[[0.7, 'Slow'], [0.9, 'Natural, a bit slow'], [1, 'Native']].map(([v, l]) => `<option value="${v}" ${s.prefs.rate === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="check"><input type="checkbox" name="autoplay" ${s.prefs.autoplay ? 'checked' : ''}> Play audio automatically on cards</label>
    <label>Sensei passcode <small class="muted">(only if your server sets SENSEI_PASSCODE)</small><input name="passcode" type="password" value="${esc(s.prefs.passcode || '')}" autocomplete="off"></label>
    <label class="check"><input type="checkbox" name="romaji" ${s.prefs.romaji ? 'checked' : ''}> Show romaji hints in lessons</label>
    <button class="btn primary">Save</button>
  </form>
  <div class="card"><p class="kicker">Sensei</p><p id="ai-status" class="muted">Checking…</p></div>
  <div class="card"><p class="kicker">Your data</p><p class="muted small">Everything is stored in this browser. Export a backup now and then.</p>
    <div class="row"><button class="btn" id="exp">Export backup</button><label class="btn">Import backup<input type="file" id="imp" accept="application/json" hidden></label><button class="btn danger" id="rst">Reset everything</button></div></div>`;
  $('#set').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    store.update((st) => {
      st.profile.name = f.get('name').trim() || st.profile.name;
      st.profile.minutes = +f.get('minutes');
      st.prefs.rate = +f.get('rate');
      st.prefs.autoplay = f.get('autoplay') === 'on';
      st.prefs.romaji = f.get('romaji') === 'on';
      st.prefs.passcode = String(f.get('passcode') || '');
    });
    toast('Saved');
  });
  $('#exp').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(store.get(), null, 1)], { type: 'application/json' }));
    a.download = `ippo-backup-${store.dayKey()}.json`; a.click();
  });
  $('#imp').addEventListener('change', async (e) => {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (data.v !== 1 || !data.profile) throw new Error();
      store.replace(data); toast('Backup restored'); go('#/today');
    } catch { toast('That file is not an Ippo backup'); }
  });
  $('#rst').addEventListener('click', () => {
    if (confirm('Delete all progress in this browser? This cannot be undone.')) { store.reset(); go('#/today'); }
  });
  try {
    const r = await fetch('/api/sensei', { headers: { 'x-ippo-key': s.prefs.passcode || '' } });
    const j = await r.json();
    $('#ai-status').textContent = !j.ai ? 'Not connected: the server has no ANTHROPIC_API_KEY yet. Everything else works.' : j.locked ? 'Connected, but the passcode is missing or wrong.' : j.backend === 'claude-code' ? 'Connected. Sensei runs on Claude through Claude Code (your Claude plan, no API credit).' : 'Connected. Sensei runs on Claude (API).';
  } catch { $('#ai-status').textContent = 'Web version: Sensei chat needs the Ippo server, so it only works when you run Ippo locally (npm run dev). Everything else works here.'; }
}

route();
