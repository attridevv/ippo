// All progress lives in localStorage under one key.
const KEY = 'ippo-v1';

const blank = () => ({
  v: 1,
  profile: null,            // { name, minutes, start, goal }
  srs: {},                  // itemId → card
  lessons: {},              // lessonId → ISO date completed
  log: {},                  // 'YYYY-MM-DD' → { sec, reviews, correct, learned, plan: {blockId: true}, manual }
  chats: {},                // mode → [{ role, content }]
  tests: [],                // [{ at, score, total, sections }]
  prefs: { autoplay: true, rate: 0.9, romaji: true },
});

let state = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && raw.v === 1) return { ...blank(), ...raw, prefs: { ...blank().prefs, ...raw.prefs } };
  } catch { /* fall through */ }
  return blank();
}

export const get = () => state;
export function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
export function update(fn) { fn(state); save(); }
export function reset() { state = blank(); save(); }
export function replace(next) { state = { ...blank(), ...next }; save(); }

/** Local calendar day, YYYY-MM-DD. */
export function dayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function today() {
  const k = dayKey();
  state.log[k] ??= { sec: 0, reviews: 0, correct: 0, learned: 0, plan: {}, manual: 0 };
  return state.log[k];
}

export const minutesOn = (k) => { const l = state.log[k]; return l ? Math.round((l.sec + (l.manual || 0) * 60) / 60) : 0; };

/** Consecutive days (ending today or yesterday) with at least 10 minutes. */
export function streak() {
  let n = 0;
  const d = new Date();
  if (minutesOn(dayKey(d)) < 10) d.setDate(d.getDate() - 1);
  while (minutesOn(dayKey(d)) >= 10) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ── active study time: counts while the tab is visible and you touched it in the last 2 minutes
let lastInput = Date.now();
for (const ev of ['pointerdown', 'keydown', 'scroll', 'touchstart']) addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true });
setInterval(() => {
  if (document.visibilityState !== 'visible' || !state.profile) return;
  if (Date.now() - lastInput > 120_000) return;
  today().sec += 15;
  save();
  dispatchEvent(new CustomEvent('ippo:tick'));
}, 15_000);
