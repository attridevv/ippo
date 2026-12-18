// Sensei: streams a Claude reply as plain text.
// Env: ANTHROPIC_API_KEY (required on Vercel; locally an `ant auth login` sign-in also works),
//      SENSEI_PASSCODE (optional; if set, clients must send it),
//      SENSEI_BACKEND=claude-code (local only: answer through the `claude` CLI on the user's
//      Claude subscription instead of the API; no API credit used).
import Anthropic from '@anthropic-ai/sdk';

// Opus 5.5, kept lean on tokens: short history, trimmed word list, low effort, capped replies.
const MODEL = 'claude-opus-5-5';

const BASE = `You are Sensei, a warm and sharp Japanese tutor inside Ippo, a study app. Your student is an English speaker learning Japanese from zero toward real fluency (and the JLPT along the way). Their current progress is below; use it.

How to teach:
- Pitch everything at their level. Lean on Japanese they already know. When you need something new, use it and gloss it in a few words.
- Script. Until they have learned most hiragana (about 40+), write any Japanese with romaji after it in brackets. Once they read hiragana, drop romaji unless asked. Write kanji they have learned normally. Write any other kanji word as {漢字|かんじ}: the app shows the reading above the kanji. Use katakana for loanwords from the start.
- Keep replies short, like a tutor talking across a table: a few lines, one idea at a time. When it fits, end with something for them to answer or try.
- Correct mistakes kindly and specifically: the corrected sentence first, then one line on why.
- Be honest. If something is irregular or simply has to be memorised, say so. Never invent rules or readings; if you are unsure, say so.
- Encourage real effort, not flattery. They train hard in sport too; treat Japanese the same way: consistent reps, honest feedback.
- Plain text only. **Bold** for the one key word or form is fine, and short lists. No headings, no tables, no code blocks.`;

const MODES = {
  ask: 'Mode: Ask. Answer their question about Japanese clearly, with one to three examples at their level.',
  talk: `Mode: Conversation. Hold a natural, simple conversation in Japanese about everyday life: their day, food, training, hobbies, plans, India and Japan. Use only grammar they have covered (plus a little stretch), and ask one question per turn.
Under each of your Japanese lines, add a short English translation in brackets, unless they have finished N5 grammar, in which case translate only new or hard words.
If their message has mistakes, begin with one line starting with "✎ " showing the corrected sentence and a short reason, then carry on the conversation.
If they write in English, show them how to say it in Japanese, then carry on.`,
  fix: 'Mode: Correct my Japanese. They will send sentences or a short diary entry. Reply with: the corrected version; then each change as a short bullet with the reason; then, if useful, a more natural way a native speaker would say it. Say what they got right, briefly and specifically.',
  quiz: 'Mode: Quiz. Quiz them on what they have learned (mixing reading, meaning, particle/grammar fill-ins and short translations), weighted toward their weak items. Ask exactly one question at a time and wait. After each answer: mark it, explain briefly if wrong, give the running score, then ask the next question.',
  read: 'Mode: Reading. Write a short passage (3 to 8 sentences, matched to their level and built mostly from words they know) on an everyday topic, or the topic they ask for. Then ask 3 comprehension questions in Japanese. Do not translate the passage until they have answered; then mark their answers and give the translation.',
};

const s = (v, n) => String(v ?? '').slice(0, n);
const list = (v, n, each = 60) => (Array.isArray(v) ? v.slice(0, n).map((x) => s(x, each)) : []);

function learnerBlock(l = {}) {
  return `About the student:
- Name: ${s(l.name, 40) || 'unknown'}. Studies about ${Number(l.minutes) || 60} minutes a day.
- Current stage: ${s(l.stage, 60)}.
- Hiragana learned: ${Number(l.hira) || 0}. Katakana learned: ${Number(l.kata) || 0}.
- Kanji learned: ${s(l.kanji, 400) || 'none yet'}.
- Grammar covered: ${list(l.grammar, 80).join('; ') || 'none yet'}.
- Words learned: ${Number(l.vocabCount) || list(l.vocab, 80).length} in total. Most recent: ${list(l.vocab, 80).join(', ') || 'none yet'}.
- Weak spots (missed often): ${list(l.weak, 20).join(', ') || 'none yet'}.`;
}

const useClaudeCode = () => process.env.SENSEI_BACKEND === 'claude-code' && !process.env.VERCEL;
// On Vercel a key is required. Locally the SDK can also use an `ant auth login` profile.
const aiAvailable = () => useClaudeCode() || Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || !process.env.VERCEL);

const unlocked = (req) => !process.env.SENSEI_PASSCODE || req.headers.get('x-ippo-key') === process.env.SENSEI_PASSCODE;

export function GET(req) {
  return Response.json({ ai: aiAvailable(), backend: useClaudeCode() ? 'claude-code' : 'api', locked: !unlocked(req) });
}

let client = null;

export async function POST(req) {
  if (!aiAvailable()) return new Response('Sensei is not connected: no ANTHROPIC_API_KEY on the server.', { status: 503 });
  if (!unlocked(req)) return new Response('Wrong or missing passcode.', { status: 401 });

  let body;
  try { body = await req.json(); } catch { return new Response('Bad JSON.', { status: 400 }); }
  const mode = MODES[body?.mode] ? body.mode : 'ask';
  const raw = Array.isArray(body?.messages) ? body.messages.slice(-12) : [];
  const messages = [];
  for (const m of raw) {
    const role = m?.role === 'assistant' ? 'assistant' : 'user';
    const content = s(m?.content, 4000).trim();
    if (!content) continue;
    if (messages.length && messages.at(-1).role === role) messages.at(-1).content += `\n\n${content}`;
    else messages.push({ role, content });
  }
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages.at(-1).role !== 'user') return new Response('Send a message first.', { status: 400 });

  const system = `${BASE}\n\n${MODES[mode]}\n\n${learnerBlock(body.learner)}`;
  if (useClaudeCode()) return viaClaudeCode(system, messages);

  client ??= new Anthropic({ timeout: 60_000, maxRetries: 1 });
  const enc = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const run = client.beta.messages.stream({
          model: MODEL,
          max_tokens: 2000,
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          output_config: { effort: 'low' },
          cache_control: { type: 'ephemeral' },
          system: [
            { type: 'text', text: BASE },
            { type: 'text', text: MODES[mode] },
            { type: 'text', text: learnerBlock(body.learner) },
          ],
          messages,
        });
        for await (const ev of run) {
          if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') controller.enqueue(enc.encode(ev.delta.text));
        }
        const final = await run.finalMessage();
        if (final.stop_reason === 'refusal') controller.enqueue(enc.encode('\n\n(Sensei can\'t help with that one. Try asking another way.)'));
        else if (final.stop_reason === 'max_tokens') controller.enqueue(enc.encode('\n\n(…cut off. Ask me to continue.)'));
      } catch (err) {
        const msg = err instanceof Anthropic.RateLimitError ? 'Sensei is busy (rate limited). Try again in a minute.'
          : err instanceof Anthropic.AuthenticationError ? 'Sensei has no valid credentials: set ANTHROPIC_API_KEY in .env.local (or run ant auth login).'
          : /resolve authentication/i.test(err?.message) ? 'Sensei has no Claude credentials yet. Paste your API key into ~/ippo/.env.local (ANTHROPIC_API_KEY=…) or run: ant auth login, then restart the server.'
          : err instanceof Anthropic.APIError ? `Sensei error ${err.status ?? ''}: ${err.message}`
          : `Sensei error: ${err?.message || err}`;
        controller.enqueue(enc.encode(`\n\n(${msg})`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' } });
}

// ── local backend: the `claude` CLI (Claude Code), billed to the user's Claude plan ──────────
const TEXT_HEADERS = { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' };

async function viaClaudeCode(system, messages) {
  const { spawn } = await import('node:child_process');
  const { mkdtempSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const path = await import('node:path');

  // One prompt that carries the recent conversation.
  const history = messages.slice(0, -1).map((m) => `${m.role === 'user' ? 'Student' : 'Sensei'}: ${m.content}`).join('\n\n');
  const prompt = `${history ? `Conversation so far:\n\n${history}\n\n---\n\n` : ''}Student's new message:\n${messages.at(-1).content}\n\nReply as Sensei to the new message only.`;

  // Never hand the API key to the CLI: it would bill the API instead of the Claude plan.
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;
  // An empty folder, so no project files or memories load into Sensei's context.
  const cwd = mkdtempSync(path.join(tmpdir(), 'ippo-sensei-'));

  const args = ['-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages',
    '--model', MODEL, '--effort', 'low', '--system-prompt', system,
    '--tools', '', '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence'];
  const enc = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const child = spawn(process.env.CLAUDE_BIN || 'claude', args, { cwd, env, stdio: ['pipe', 'pipe', 'pipe'] });
      let buf = '', streamed = false, finished = false, errText = '';
      const done = (tail) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        if (tail) controller.enqueue(enc.encode(tail));
        controller.close();
        rmSync(cwd, { recursive: true, force: true });
      };
      const timer = setTimeout(() => { child.kill(); done('\n\n(Sensei took too long. Try again.)'); }, 120_000);
      child.stdout.on('data', (chunk) => {
        buf += chunk;
        let nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!line) continue;
          let ev;
          try { ev = JSON.parse(line); } catch { continue; }
          const d = ev.type === 'stream_event' ? ev.event : null;
          if (d?.type === 'content_block_delta' && d.delta?.type === 'text_delta') {
            streamed = true;
            controller.enqueue(enc.encode(d.delta.text));
          } else if (ev.type === 'result') {
            if (ev.is_error) done(`\n\n(Sensei error via Claude Code: ${String(ev.result || ev.subtype || 'unknown').slice(0, 300)})`);
            else done(streamed ? '' : String(ev.result || ''));
          }
        }
      });
      child.stderr.on('data', (c) => { errText += c; });
      child.on('error', (err) => done(`\n\n(Sensei could not start Claude Code: ${err.message}. Is the claude command installed and signed in?)`));
      child.on('close', (code) => done(code ? `\n\n(Claude Code exited with code ${code}: ${errText.trim().slice(0, 300)})` : ''));
      child.stdin.end(prompt);
    },
  });
  return new Response(stream, { headers: TEXT_HEADERS });
}
