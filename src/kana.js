// Kana tables, lesson groups and a small romaji → kana converter.

// [hiragana, romaji, ...alternative romaji]
const ROWS = [
  ['h-vowels', 'Vowels', [['あ','a'],['い','i'],['う','u'],['え','e'],['お','o']]],
  ['h-k', 'K row', [['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko']]],
  ['h-s', 'S row', [['さ','sa'],['し','shi','si'],['す','su'],['せ','se'],['そ','so']]],
  ['h-t', 'T row', [['た','ta'],['ち','chi','ti'],['つ','tsu','tu'],['て','te'],['と','to']]],
  ['h-n', 'N row', [['な','na'],['に','ni'],['ぬ','nu'],['ね','ne'],['の','no']]],
  ['h-h', 'H row', [['は','ha'],['ひ','hi'],['ふ','fu','hu'],['へ','he'],['ほ','ho']]],
  ['h-m', 'M row', [['ま','ma'],['み','mi'],['む','mu'],['め','me'],['も','mo']]],
  ['h-yr', 'Y & R rows', [['や','ya'],['ゆ','yu'],['よ','yo'],['ら','ra'],['り','ri'],['る','ru'],['れ','re'],['ろ','ro']]],
  ['h-wn', 'W row & ん', [['わ','wa'],['を','wo','o'],['ん','n','nn']]],
  ['h-gz', 'Dakuten: G & Z', [['が','ga'],['ぎ','gi'],['ぐ','gu'],['げ','ge'],['ご','go'],['ざ','za'],['じ','ji','zi'],['ず','zu'],['ぜ','ze'],['ぞ','zo']]],
  ['h-dbp', 'Dakuten: D, B & P', [['だ','da'],['ぢ','ji','di'],['づ','zu','du'],['で','de'],['ど','do'],['ば','ba'],['び','bi'],['ぶ','bu'],['べ','be'],['ぼ','bo'],['ぱ','pa'],['ぴ','pi'],['ぷ','pu'],['ぺ','pe'],['ぽ','po']]],
  ['h-yoon1', 'Combos: きゃ to ちゃ', [['きゃ','kya'],['きゅ','kyu'],['きょ','kyo'],['しゃ','sha','sya'],['しゅ','shu','syu'],['しょ','sho','syo'],['ちゃ','cha','tya'],['ちゅ','chu','tyu'],['ちょ','cho','tyo']]],
  ['h-yoon2', 'Combos: にゃ to りゃ', [['にゃ','nya'],['にゅ','nyu'],['にょ','nyo'],['ひゃ','hya'],['ひゅ','hyu'],['ひょ','hyo'],['みゃ','mya'],['みゅ','myu'],['みょ','myo'],['りゃ','rya'],['りゅ','ryu'],['りょ','ryo']]],
  ['h-yoon3', 'Combos with dakuten', [['ぎゃ','gya'],['ぎゅ','gyu'],['ぎょ','gyo'],['じゃ','ja','zya','jya'],['じゅ','ju','zyu','jyu'],['じょ','jo','zyo','jyo'],['びゃ','bya'],['びゅ','byu'],['びょ','byo'],['ぴゃ','pya'],['ぴゅ','pyu'],['ぴょ','pyo']]],
];

const KATA_EXTRA = [
  ['k-ext', 'Katakana extras', [['ー','-','—'],['ファ','fa'],['フィ','fi'],['フェ','fe'],['フォ','fo'],['ティ','ti','thi'],['ディ','di','dhi'],['ウィ','wi'],['ウェ','we'],['ヴァ','va'],['チェ','che'],['シェ','she'],['ジェ','je']]],
];

export const toKata = (s) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const toHira = (s) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

function build(script) {
  const rows = ROWS.map(([id, title, list]) => ({
    id: script === 'kata' ? id.replace(/^h-/, 'k-') : id,
    title,
    script,
    items: list.map(([h, ...rom]) => {
      const ch = script === 'kata' ? toKata(h) : h;
      return { id: `${script === 'kata' ? 'k' : 'h'}:${ch}`, type: 'kana', script, ch, romaji: rom };
    }),
  }));
  if (script === 'kata') {
    for (const [id, title, list] of KATA_EXTRA) {
      rows.push({ id, title, script, items: list.map(([ch, ...rom]) => ({ id: `k:${ch}`, type: 'kana', script, ch, romaji: rom })) });
    }
  }
  return rows;
}

export const HIRAGANA = build('hira');
export const KATAKANA = build('kata');

// ── romaji → hiragana (enough for typing readings) ──────────────────
const MAP = {};
for (const [, , list] of ROWS) for (const [h, ...rom] of list) for (const r of rom) MAP[r] ??= h;
Object.assign(MAP, {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お', wo: 'を', n: 'ん', nn: 'ん', "n'": 'ん',
  la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ',
  ltu: 'っ', xtu: 'っ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', ti: 'ち', di: 'ぢ', du: 'づ', tu: 'つ', si: 'し', zi: 'じ', hu: 'ふ',
  je: 'じぇ', che: 'ちぇ', she: 'しぇ', '-': 'ー',
});
const KEYS = Object.keys(MAP).sort((a, b) => b.length - a.length);

/** Convert typed romaji to hiragana. Leaves an unfinished tail (e.g. "k") as-is. */
export function romajiToKana(input, final = false) {
  const s = input.toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    // small っ for doubled consonants (kk, tt, ss, pp…; not nn)
    if (i + 1 < s.length && c === s[i + 1] && /[bcdfghjkmpqrstvwxyz]/.test(c)) { out += 'っ'; i++; continue; }
    if (c === 't' && s[i + 1] === 'c' && s[i + 2] === 'h') { out += 'っ'; i++; continue; }
    // "nn" + vowel/y: the first n is ん, the second starts the next kana (konnichiha → こんにちは)
    if (c === 'n' && s[i + 1] === 'n' && /[aiueoy]/.test(s[i + 2] ?? '')) { out += 'ん'; i++; continue; }
    // n before a consonant (not y) or at a word end handled below
    if (c === 'n' && i + 1 < s.length && !/[aiueoy n']/.test(s[i + 1])) { out += 'ん'; i++; continue; }
    let hit = null;
    for (const k of KEYS) if (s.startsWith(k, i)) { hit = k; break; }
    // while typing, a trailing n / nn waits for the next key (n+a → な, nn+i → んい… or ん+に)
    if (!final && (hit === 'n' || hit === 'nn') && i + hit.length === s.length) { out += s.slice(i); break; }
    if (hit && !(hit === 'n' && i + 1 === s.length)) { out += MAP[hit]; i += hit.length; continue; }
    if (/[\u3040-\u30ff]/.test(c) || !/[a-z]/.test(c)) { out += c; i++; continue; }
    out += c; i++;
  }
  return out;
}

/** Final conversion when the user presses Enter: a trailing n becomes ん. */
export const finishKana = (input) => romajiToKana(input.replace(/(^|[^n])n$/i, '$1nn'), true);
