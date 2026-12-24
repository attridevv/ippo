// Sensei: a Claude-powered tutor that knows what you've learned.
import * as store from './store.js';
import { knownSummary } from './content.js';
import { romajiToKana, finishKana } from './kana.js';
import { esc, $, $$, ICON, toast } from './ui.js';
import { speak } from './speech.js';

export const MODES = {
  ask: { label: 'Ask', jp: '質問', hint: 'Ask anything about Japanese: why, how, what\'s the difference…', starters: ['What\'s the difference between は and が?', 'How do I remember which kana is which?', 'Why is は read "wa" sometimes?'] },
  talk: { label: 'Talk', jp: '会話', hint: 'A simple conversation in Japanese. Sensei corrects you as you go.', starters: ['こんにちは！', 'Let\'s talk about food.', 'Ask me about my day.'] },
  fix: { label: 'Fix my Japanese', jp: '添削', hint: 'Paste sentences or a short diary entry. Sensei corrects and explains.', starters: ['わたしはがくせいです。まいにち にほんごを べんきょうします。'] },
  quiz: { label: 'Quiz me', jp: '練習', hint: 'One question at a time on what you\'ve learned, weak spots first.', starters: ['Quiz me on my words.', 'Quiz me on particles.', 'Quiz me on kana I get wrong.'] },
  read: { label: 'Reading', jp: '読解', hint: 'A short passage made from your words, with questions.', starters: ['Give me a reading passage.', 'A short story about a morning run, please.'] },
};

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/** Format a Sensei reply: {漢字|かんじ} → ruby, **bold**, line breaks. */
function fmt(text) {
  return esc(text)
    .replace(/\{([^{}|]+)\|([^{}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>');
}
/** Only the Japanese in a reply, for text-to-speech. */
const jpOnly = (text) => text.replace(/\{([^{}|]+)\|[^{}]+\}/g, '$1').split('\n')
  .map((l) => l.replace(/\([^)]*[a-z][^)]*\)/gi, '').replace(/[A-Za-z][A-Za-z0-9 ,.'"!?;:\-/]*/g, ' ').trim())
  .filter((l) => /[\u3040-\u30ff\u4e00-\u9faf]/.test(l)).join('。');

export function renderSensei(main, modeArg) {
  const mode = MODES[modeArg] ? modeArg : 'talk';
  const s = store.get();
  s.chats[mode] ??= [];
  const msgs = s.chats[mode];
  const prefill = sessionStorage.getItem('ippo-ask');
  sessionStorage.removeItem('ippo-ask');
  let kanaInput = Boolean(s.prefs.kanaInput);

  main.innerHTML = `
  <div class="chat">
    <header class="chat-head">
      <div><p class="kicker">Sensei · 先生</p><h1>${esc(MODES[mode].label)} <span class="jp muted" lang="ja">${MODES[mode].jp}</span></h1></div>
      <nav class="modes">${Object.entries(MODES).map(([k, m]) => `<a href="#/sensei/${k}" class="${k === mode ? 'on' : ''}">${esc(m.label)}</a>`).join('')}</nav>
    </header>
    <div class="log" id="log"></div>
    <form class="composer" id="comp">
      <div class="starters" id="starters"></div>
      <div class="comp-row">
        <button type="button" class="icon-btn toggle ${kanaInput ? 'on' : ''}" id="kana" title="Type romaji, get kana">かな</button>
        ${SR ? `<button type="button" class="icon-btn" id="mic" title="Speak Japanese">${micIcon}</button>` : ''}
        <textarea id="msg" rows="1" lang="ja" placeholder="${esc(MODES[mode].hint)}"></textarea>
        <button class="btn primary" id="send" aria-label="Send">${ICON.arrow}</button>
      </div>
      <div class="comp-foot"><span class="muted small">Enter to send · Shift+Enter for a new line</span><button type="button" class="link small" id="clear">New conversation</button></div>
    </form>
  </div>`;

  const log = $('#log'), ta = $('#msg');
  const paint = () => {
    log.innerHTML = msgs.length ? msgs.map((m, i) => bubble(m, i)).join('') : `<div class="chat-empty"><p class="jp big" lang="ja">先生</p><p class="muted">${esc(MODES[mode].hint)}</p></div>`;
    $('#starters').innerHTML = msgs.length ? '' : MODES[mode].starters.map((t) => `<button type="button" class="chip" lang="ja">${esc(t)}</button>`).join('');
    $$('#starters .chip').forEach((c) => { c.onclick = () => send(c.textContent); });
    log.scrollTop = log.scrollHeight;
  };
  const bubble = (m, i) => `<div class="msg ${m.role}">${m.role === 'assistant' ? `<div class="who" lang="ja">先</div>` : ''}<div class="text" lang="ja">${fmt(m.content)}${m.role === 'assistant' && jpOnly(m.content) ? `<button class="say" data-say="${i}" title="Listen">${ICON.speak}</button>` : ''}</div></div>`;
  log.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(jpOnly(msgs[+b.dataset.say].content)); });

  const keep = () => { if (msgs.length > 40) msgs.splice(0, msgs.length - 40); store.save(); };
  let busy = false;
  async function send(text) {
    text = (kanaInput ? finishKana(text) : text).trim();
    if (!text || busy) return;
    busy = true;
    msgs.push({ role: 'user', content: text.slice(0, 4000) });
    store.update(() => { store.today().chat = (store.today().chat || 0) + 1; });
    ta.value = ''; autosize();
    paint();
    const reply = { role: 'assistant', content: '' };
    msgs.push(reply);
    paint();
    const el = log.lastElementChild.querySelector('.text');
    el.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    try {
      const k = knownSummary();
      const res = await fetch('/api/sensei', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-ippo-key': s.prefs.passcode || '' },
        body: JSON.stringify({
          mode,
          messages: msgs.slice(0, -1).slice(-12),
          learner: { name: s.profile.name, minutes: s.profile.minutes, stage: k.stage.title, hira: k.hira, kata: k.kata, vocab: k.vocab.slice(-80), vocabCount: k.vocab.length, kanji: k.kanji, grammar: k.grammar, weak: k.weak },
        }),
      });
      if (res.status === 404 || (res.headers.get('content-type') || '').includes('text/html')) throw new Error('Sensei needs the Ippo server, and this web version has none. Run Ippo locally (npm run dev) to chat. Everything else works here.');
      if (!res.ok || !res.body) throw new Error((await res.text().catch(() => '')) || `HTTP ${res.status}`);
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply.content += dec.decode(value, { stream: true });
        el.innerHTML = fmt(reply.content);
        log.scrollTop = log.scrollHeight;
      }
      if (!reply.content.trim()) throw new Error('Sensei went quiet. Try again.');
      keep();
      paint();
      if (mode === 'talk' && s.prefs.autoplay) speak(jpOnly(reply.content.split('\n').filter((l) => !/^✎/.test(l)).join('\n')));
      if (mode === 'read') store.update(() => { store.today().plan.read = true; });
    } catch (err) {
      msgs.pop(); msgs.pop();
      keep();
      paint();
      ta.value = text;
      toast(/no ANTHROPIC|503/.test(String(err.message)) ? 'Sensei isn\'t connected yet (no API key on the server).' : /401|passcode/i.test(err.message) ? 'Sensei needs the passcode (Settings).' : `Sensei couldn't answer: ${String(err.message).slice(0, 120)}`);
    } finally { busy = false; }
  }

  const autosize = () => { ta.style.height = 'auto'; ta.style.height = Math.min(160, ta.scrollHeight) + 'px'; };
  ta.addEventListener('input', () => {
    if (kanaInput) { const v = romajiToKana(ta.value); if (v !== ta.value) ta.value = v; }
    autosize();
  });
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(ta.value); } });
  $('#comp').addEventListener('submit', (e) => { e.preventDefault(); send(ta.value); });
  $('#kana').onclick = () => { kanaInput = !kanaInput; store.update((st) => { st.prefs.kanaInput = kanaInput; }); $('#kana').classList.toggle('on', kanaInput); ta.focus(); };
  $('#clear').onclick = () => { msgs.length = 0; store.update((st) => { st.chats[mode] = []; }); paint(); };
  if (SR) {
    let rec = null;
    $('#mic').onclick = () => {
      if (rec) { rec.stop(); return; }
      rec = new SR(); rec.lang = 'ja-JP'; rec.interimResults = true;
      $('#mic').classList.add('on');
      rec.onresult = (e) => { ta.value = [...e.results].map((r) => r[0].transcript).join(''); autosize(); };
      rec.onend = () => { rec = null; $('#mic')?.classList.remove('on'); ta.focus(); };
      rec.onerror = () => toast('Couldn\'t hear that. Check microphone permission.');
      rec.start();
    };
  }
  paint();
  if (prefill) send(prefill); else ta.focus();
}

const micIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
