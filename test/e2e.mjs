// End-to-end walk through Ippo. Usage: node test/e2e.mjs <outdir> [baseUrl]
import { createRequire } from 'module';
import { mkdirSync } from 'fs';
const require = createRequire('/Users/devattri/max-workspace/package.json');
const { chromium } = require('playwright');

const out = process.argv[2] || '/tmp/ippo-shots';
const base = process.argv[3] || 'http://localhost:4895/';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const errors = [], fails = [];
const check = (name, ok, msg = '') => { if (!ok) fails.push(`${name}: ${msg}`); console.log(`${ok ? '✓' : '✗'} ${name}${msg ? ': ' + msg : ''}`); };
const ROM = { あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o' };

for (const [vpName, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport: vp });
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(`${vpName}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${vpName}: ${e.message}`));
  const shot = (n) => page.screenshot({ path: `${out}/${vpName}-${n}.png`, fullPage: false });
  const T = (n) => `${vpName} ${n}`;

  await page.goto(base);
  await page.evaluate(() => localStorage.clear());
  await page.goto(base);
  await page.waitForSelector('#onb');
  await shot('01-onboarding');
  await page.fill('input[name=name]', 'Dev');
  await page.click('#onb button');
  await page.waitForSelector('.plan');
  check(T('today plan'), (await page.$$('.block')).length >= 5, `${(await page.$$('.block')).length} blocks`);
  await shot('02-today');

  // first lesson: vowels
  await page.click('.block .btn.primary');
  await page.waitForSelector('.teach');
  for (let i = 0; i < 5; i++) await page.click('#next');
  for (let i = 0; i < 5; i++) {
    await page.waitForSelector('#ans');
    if (i === 0) await shot('03-check');
    const ch = (await page.textContent('.prompt .glyph')).trim();
    await page.fill('#ans', ROM[ch]);
    await page.press('#ans', 'Enter');
    await page.waitForSelector('#cont');
    await page.click('#cont');
  }
  await page.waitForSelector('.done-screen');
  check(T('lesson complete'), (await page.textContent('h1')).includes('done'));
  const deck = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('ippo-v1')).srs).length);
  check(T('cards added'), deck === 5, `${deck} cards`);

  // make everything due and also seed a vocab + kanji + grammar card, then review
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('ippo-v1'));
    const card = () => ({ due: 0, ivl: 2, ease: 2.5, reps: 1, lapses: 0, step: 0, added: 0, seen: 1, right: 1 });
    for (const id of Object.keys(s.srs)) s.srs[id].due = 0;
    s.srs['v-greet-01'] = card();
    localStorage.setItem('ippo-v1', JSON.stringify(s));
  });
  const firstKanji = await page.evaluate(async () => (await import('/src/data/kanji.js')).KANJI[0].id);
  const firstVocabKanji = await page.evaluate(async () => (await import('/src/data/vocab.js')).VOCAB_SETS.flatMap((s) => s.items).find((v) => v.jp !== v.kana).id);
  const firstG = await page.evaluate(async () => (await import('/src/data/grammar.js')).GRAMMAR[0].id);
  await page.evaluate(([a, b, c]) => {
    const s = JSON.parse(localStorage.getItem('ippo-v1'));
    for (const id of [a, b, `gq:${c}:0`]) s.srs[id] = { due: 0, ivl: 2, ease: 2.5, reps: 1, lapses: 0, step: 0, added: 0, seen: 1, right: 1 };
    localStorage.setItem('ippo-v1', JSON.stringify(s));
  }, [firstKanji, firstVocabKanji, firstG]);
  await page.goto(base + '#/review');
  await page.reload();
  let reviewed = 0, sawTyping = false;
  for (let guard = 0; guard < 30; guard++) {
    if (await page.$('.done-screen')) break;
    await page.waitForSelector('.study #ans, .study #reveal, .study .choice', { timeout: 5000 });
    if (guard === 0) await shot('04-review');
    if (await page.$('#reveal')) { await page.click('#reveal'); await page.click('[data-g="3"]'); }
    else if (await page.$('.choice:not([disabled])')) { await page.click('.choice'); await page.click('#cont, [data-g="3"]'); }
    else {
      const ch = (await page.textContent('.prompt .glyph')).trim();
      const isKana = ROM[ch];
      if (!isKana) { sawTyping = true; await page.type('#ans', 'gakkou'); const v = await page.inputValue('#ans'); check(T('romaji→kana live'), v === 'がっこう', v); }
      else await page.fill('#ans', ROM[ch]);
      await page.press('#ans', 'Enter');
      await page.click('#cont, [data-g="3"]');
    }
    reviewed++;
  }
  check(T('review session'), !!(await page.$('.done-screen')), `${reviewed} answered`);
  check(T('reading typed'), sawTyping);

  // path, grammar, test, stats, settings, sensei, listen
  await page.goto(base + '#/path'); await page.waitForSelector('.stage');
  check(T('path stages'), (await page.$$('.stage')).length === 6);
  await shot('05-path');
  await page.goto(base + '#/grammar'); await page.waitForSelector('.glist');
  await page.click('.glist a'); await page.waitForSelector('.gram');
  await shot('06-grammar');
  await page.click('#gq');
  for (let i = 0; i < 6 && await page.$('.choice'); i++) {
    await page.click('.choice.right, .choice >> nth=0').catch(() => {});
    const c = await page.$('#cont'); if (c) await c.click();
  }
  await page.goto(base + '#/listen'); await page.waitForSelector('.kana-wall');
  await page.goto(base + '#/test'); await page.waitForSelector('#start');
  await page.click('#start');
  for (let i = 0; i < 25; i++) { await page.waitForSelector('.choice'); if (i === 10) await shot('07-test'); await page.click('.choice >> nth=0'); }
  await page.waitForSelector('.done-screen');
  check(T('mock test scored'), /\d+\/25/.test(await page.textContent('h1')));
  await page.goto(base + '#/stats'); await page.waitForSelector('.heat');
  await shot('08-stats');
  await page.goto(base + '#/settings'); await page.waitForSelector('#ai-status');
  await page.waitForFunction(() => !/Checking/.test(document.querySelector('#ai-status').textContent));
  console.log(`  ${vpName} sensei status: ${await page.textContent('#ai-status')}`);
  if (process.env.IPPO_PASSCODE) await page.evaluate((code) => { const s = JSON.parse(localStorage.getItem('ippo-v1')); s.prefs.passcode = code; localStorage.setItem('ippo-v1', JSON.stringify(s)); }, process.env.IPPO_PASSCODE);
  await page.goto(base + '#/sensei/talk'); await page.reload(); await page.waitForSelector('.chat');
  await page.click('#kana'); await page.type('#msg', 'konnichiha');
  check(T('chat kana input'), (await page.inputValue('#msg')) === 'こんにちは', await page.inputValue('#msg'));
  await shot('09-sensei');
  if (process.env.LIVE_AI) {
    await page.press('#msg', 'Enter');
    await page.waitForFunction(() => document.querySelectorAll('.msg.assistant').length && !document.querySelector('.dots') && document.querySelector('.msg.assistant .text').textContent.length > 10, null, { timeout: 90_000 });
    console.log(`  sensei said: ${(await page.textContent('.msg.assistant .text')).slice(0, 200)}`);
    await shot('10-sensei-reply');
  }
  await page.goto(base + '#/today'); await page.waitForSelector('.plan');
  await shot('11-today-after');
  await page.close();
}
await browser.close();
console.log(errors.length ? `console errors:\n${errors.join('\n')}` : 'no console errors');
if (fails.length || errors.length) { console.log(`FAILED: ${fails.length} checks, ${errors.length} errors`); process.exit(1); }
console.log('all checks passed');
