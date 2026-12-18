// Spaced repetition: a small SM-2 variant with learning steps.
import { get, update, today } from './store.js';

const MIN = 60_000, DAY = 86_400_000;

export function newCard(now = Date.now()) {
  return { due: now, ivl: 0, ease: 2.5, reps: 0, lapses: 0, step: 0, added: now, seen: 0, right: 0 };
}

/** grade: 1 again · 2 hard · 3 good · 4 easy */
export function grade(id, g, now = Date.now()) {
  update((s) => {
    const c = s.srs[id] ?? (s.srs[id] = newCard(now));
    c.seen++;
    if (g >= 3) c.right++;
    const learning = c.ivl < 1;
    if (g === 1) {
      if (!learning) { c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); }
      c.ivl = 0; c.step = 0; c.due = now + MIN;
    } else if (learning) {
      if (g === 4) { c.ivl = 4; c.due = now + 4 * DAY; }
      else if (g === 3 && c.step >= 1) { c.ivl = 1; c.due = now + DAY; }
      else if (g === 3) { c.step = 1; c.due = now + 10 * MIN; }
      else { c.due = now + 6 * MIN; }
    } else {
      const mult = g === 2 ? 1.2 : g === 3 ? c.ease : c.ease * 1.3;
      if (g === 2) c.ease = Math.max(1.3, c.ease - 0.15);
      if (g === 4) c.ease += 0.15;
      c.ivl = Math.min(365, Math.max(c.ivl + 1, Math.round(c.ivl * mult)));
      // a little fuzz so cards learned together don't stay together
      c.due = now + c.ivl * DAY * (0.95 + Math.random() * 0.1);
    }
    c.reps++;
    const t = today();
    t.reviews++;
    if (g >= 3) t.correct++;
  });
}

export function learn(ids) {
  update((s) => {
    const now = Date.now();
    for (const id of ids) if (!s.srs[id]) s.srs[id] = newCard(now);
    today().learned += ids.length;
  });
}

export function dueIds(now = Date.now()) {
  return Object.entries(get().srs).filter(([, c]) => c.due <= now).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
}

export const maturity = (c) => (!c ? 'new' : c.ivl < 1 ? 'learning' : c.ivl < 21 ? 'young' : 'mature');

/** Reviews due on each of the next n days (index 0 = today). */
export function forecast(n = 7) {
  const out = Array(n).fill(0);
  const start = new Date(); start.setHours(0, 0, 0, 0);
  for (const c of Object.values(get().srs)) {
    const d = Math.max(0, Math.floor((c.due - start) / DAY));
    if (d < n) out[d]++;
  }
  return out;
}
