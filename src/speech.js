// Japanese text-to-speech through the browser's own voices.
import { get } from './store.js';

let voice = null;
function pick() {
  const vs = speechSynthesis.getVoices().filter((v) => /^ja/i.test(v.lang));
  // Prefer the higher quality voices where they exist.
  voice = vs.find((v) => /premium|enhanced|kyoko|o-ren|google/i.test(v.name)) || vs[0] || null;
}
if ('speechSynthesis' in window) {
  pick();
  speechSynthesis.addEventListener?.('voiceschanged', pick);
}

export const canSpeak = () => 'speechSynthesis' in window;
export const hasJapaneseVoice = () => Boolean(voice);

export function speak(text, rate) {
  if (!canSpeak() || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  if (voice) u.voice = voice;
  u.rate = rate ?? get().prefs.rate ?? 0.9;
  speechSynthesis.speak(u);
}
