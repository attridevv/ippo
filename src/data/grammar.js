// Grammar lessons: N5 (beginner) then N4.
// kana = the same sentence with no kanji. Quiz answers = index into choices.

export const GRAMMAR = [
  // ───────────────────────────── N5 ─────────────────────────────
  {
    id: "g-n5-01", level: "N5", title: "XはYです", meaning: "X is Y",
    form: "Noun は Noun です",
    explain: [
      "は (written は, said 'wa') marks the topic: what you are talking about.",
      "です makes the sentence polite. It works like 'is / am / are'.",
      "The verb part always comes at the end of a Japanese sentence.",
    ],
    examples: [
      { jp: "私は学生です。", kana: "わたしはがくせいです。", en: "I am a student." },
      { jp: "田中さんは先生です。", kana: "たなかさんはせんせいです。", en: "Mr./Ms. Tanaka is a teacher." },
      { jp: "今日は日曜日です。", kana: "きょうはにちようびです。", en: "Today is Sunday." },
    ],
    notes: "Never use さん with your own name. It is only for other people.",
    quiz: [
      { q: "わたし（　）がくせいです。", choices: ["は", "を", "に", "で"], answer: 0, en: "I am a student." },
      { q: "たなかさんはせんせい（　）。", choices: ["へ", "を", "です", "に"], answer: 2, en: "Mr. Tanaka is a teacher." },
    ],
  },
  {
    id: "g-n5-02", level: "N5", title: "じゃないです", meaning: "X is not Y",
    form: "Noun は Noun じゃないです / ではありません",
    explain: [
      "To say 'is not', replace です with じゃないです.",
      "ではありません means the same thing but sounds more formal. You will see it in writing and on the JLPT.",
    ],
    examples: [
      { jp: "私は先生じゃないです。", kana: "わたしはせんせいじゃないです。", en: "I am not a teacher." },
      { jp: "今日は休みじゃないです。", kana: "きょうはやすみじゃないです。", en: "Today is not a day off." },
      { jp: "山田さんは日本人ではありません。", kana: "やまださんはにほんじんではありません。", en: "Mr. Yamada is not Japanese." },
    ],
    notes: "じゃ is the spoken short form of では.",
    quiz: [
      { q: "わたしはせんせい（　）です。", choices: ["ない", "じゃない", "では", "を"], answer: 1, en: "I am not a teacher." },
      { q: "やまださんはにほんじん（　）ありません。", choices: ["を", "に", "へ", "では"], answer: 3, en: "Mr. Yamada is not Japanese." },
    ],
  },
  {
    id: "g-n5-03", level: "N5", title: "〜ですか", meaning: "Questions with か",
    form: "Sentence + か",
    explain: [
      "Add か to the end of a sentence to make it a question. No change in word order is needed.",
      "Answer with はい、そうです (yes, that's right) or いいえ、ちがいます (no, that's wrong).",
      "With question words like なん (what), the question word goes where the answer will go.",
    ],
    examples: [
      { jp: "あなたは学生ですか。", kana: "あなたはがくせいですか。", en: "Are you a student?" },
      { jp: "お名前は何ですか。", kana: "おなまえはなんですか。", en: "What is your name?" },
      { jp: "田中さんは先生ですか。はい、そうです。", kana: "たなかさんはせんせいですか。はい、そうです。", en: "Is Mr. Tanaka a teacher? Yes, he is." },
    ],
    notes: "Japanese writing uses 。 even for questions; ？ is common only in casual writing.",
    quiz: [
      { q: "あなたはがくせいです（　）。", choices: ["を", "は", "に", "か"], answer: 3, en: "Are you a student?" },
      { q: "おなまえは（　）ですか。", choices: ["どこ", "なん", "いつ", "だれ"], answer: 1, en: "What is your name?" },
    ],
  },
  {
    id: "g-n5-04", level: "N5", title: "Noun の Noun", meaning: "'s / of (linking nouns)",
    form: "Noun の Noun",
    explain: [
      "の links two nouns. The first noun describes or owns the second.",
      "わたしの ほん = my book. にほんごの せんせい = a Japanese-language teacher.",
      "You can chain several: わたしの ともだちの くるま = my friend's car.",
    ],
    examples: [
      { jp: "私の本です。", kana: "わたしのほんです。", en: "It's my book." },
      { jp: "田中さんは日本語の先生です。", kana: "たなかさんはにほんごのせんせいです。", en: "Mr. Tanaka is a Japanese teacher." },
      { jp: "私の友だちの車です。", kana: "わたしのともだちのくるまです。", en: "It's my friend's car." },
    ],
    notes: "The order is the reverse of English 'of': 'teacher of Japanese' = にほんごの せんせい.",
    quiz: [
      { q: "わたし（　）ほんです。", choices: ["で", "を", "の", "へ"], answer: 2, en: "It's my book." },
      { q: "たなかさんはにほんご（　）せんせいです。", choices: ["が", "の", "を", "へ"], answer: 1, en: "Mr. Tanaka is a Japanese teacher." },
    ],
  },
  {
    id: "g-n5-05", level: "N5", title: "これ・それ・あれ", meaning: "this one / that one / that one over there",
    form: "これ / それ / あれ / どれ は …",
    explain: [
      "これ = this thing (near me). それ = that thing (near you). あれ = that thing over there (far from both of us).",
      "どれ = which one (out of three or more).",
      "These words stand alone, like a noun. Do not put another noun after them.",
    ],
    examples: [
      { jp: "これは私のかばんです。", kana: "これはわたしのかばんです。", en: "This is my bag." },
      { jp: "それは何ですか。", kana: "それはなんですか。", en: "What is that (near you)?" },
      { jp: "あれは学校です。", kana: "あれはがっこうです。", en: "That (over there) is a school." },
    ],
    notes: "If someone asks about それ (near you), you answer with これ.",
    quiz: [
      { q: "（　）はわたしのかばんです。", choices: ["この", "ここ", "これ", "どの"], answer: 2, en: "This is my bag." },
      { q: "A：（　）はなんですか。 B：それはほんです。", choices: ["これ", "あの", "それ", "ここ"], answer: 0, en: "A: What is this? B: That is a book." },
    ],
  },
  {
    id: "g-n5-06", level: "N5", title: "この・その・あの + Noun", meaning: "this ~ / that ~ / that ~ over there",
    form: "この / その / あの / どの + Noun",
    explain: [
      "この, その, あの work like これ, それ, あれ, but they must be followed by a noun.",
      "この ほん = this book. あの ひと = that person over there. どの = which ~.",
    ],
    examples: [
      { jp: "この本は私のです。", kana: "このほんはわたしのです。", en: "This book is mine." },
      { jp: "その人はだれですか。", kana: "そのひとはだれですか。", en: "Who is that person?" },
      { jp: "あの店はパン屋です。", kana: "あのみせはパンやです。", en: "That shop over there is a bakery." },
    ],
    notes: "これ stands alone; この needs a noun. これほん is wrong — say このほん.",
    quiz: [
      { q: "（　）ほんはわたしのです。", choices: ["これ", "この", "ここ", "こちら"], answer: 1, en: "This book is mine." },
      { q: "（　）ひとはだれですか。", choices: ["あれ", "あそこ", "あちら", "あの"], answer: 3, en: "Who is that person over there?" },
    ],
  },
  {
    id: "g-n5-07", level: "N5", title: "ここ・そこ・あそこ", meaning: "here / there / over there",
    form: "ここ / そこ / あそこ / どこ",
    explain: [
      "ここ = here (near me), そこ = there (near you), あそこ = over there (far from both).",
      "どこ = where. Place + は + どこですか asks where something is.",
    ],
    examples: [
      { jp: "ここは教室です。", kana: "ここはきょうしつです。", en: "This (place) is the classroom." },
      { jp: "トイレはあそこです。", kana: "トイレはあそこです。", en: "The toilet is over there." },
      { jp: "駅はどこですか。", kana: "えきはどこですか。", en: "Where is the station?" },
    ],
    notes: "こちら・そちら・あちら・どちら are the polite versions (used in shops and hotels).",
    quiz: [
      { q: "トイレは（　）ですか。", choices: ["いつ", "どこ", "どの", "だれ"], answer: 1, en: "Where is the toilet?" },
      { q: "トイレは（　）です。", choices: ["この", "あの", "その", "そこ"], answer: 3, en: "The toilet is there." },
    ],
  },
  {
    id: "g-n5-08", level: "N5", title: "も", meaning: "also / too",
    form: "Noun も …",
    explain: [
      "も means 'also' or 'too'. It replaces は (or が / を).",
      "わたしも がくせいです = I am a student too.",
    ],
    examples: [
      { jp: "私も学生です。", kana: "わたしもがくせいです。", en: "I am a student too." },
      { jp: "田中さんも日本人です。", kana: "たなかさんもにほんじんです。", en: "Mr. Tanaka is Japanese too." },
      { jp: "これも私のです。", kana: "これもわたしのです。", en: "This is mine too." },
    ],
    notes: "Don't say はも. も takes the place of は.",
    quiz: [
      { q: "A：わたしはがくせいです。 B：わたし（　）がくせいです。", choices: ["を", "も", "で", "へ"], answer: 1, en: "A: I am a student. B: I am a student too." },
      { q: "たなかさんはせんせいです。やまださん（　）せんせいです。", choices: ["を", "に", "も", "へ"], answer: 2, en: "Mr. Tanaka is a teacher. Mr. Yamada is a teacher too." },
    ],
  },
  {
    id: "g-n5-09", level: "N5", title: "Verb + ます", meaning: "polite verbs (present / future)",
    form: "Verb stem + ます",
    explain: [
      "In polite speech, verbs end in ます. The same form covers habits ('I study every day') and the future ('I will come tomorrow').",
      "Ru-verbs: drop る and add ます (たべる → たべます). U-verbs: change the last u-sound to i and add ます (いく → いきます, のむ → のみます).",
      "The two irregular verbs: する → します, くる → きます.",
    ],
    examples: [
      { jp: "私は毎日勉強します。", kana: "わたしはまいにちべんきょうします。", en: "I study every day." },
      { jp: "明日来ます。", kana: "あしたきます。", en: "I will come tomorrow." },
      { jp: "田中さんはよく寝ます。", kana: "たなかさんはよくねます。", en: "Mr. Tanaka sleeps a lot." },
    ],
    notes: "Japanese often drops 'I' when it is obvious. あした きます alone is a full sentence.",
    quiz: [
      { q: "わたしはまいにちべんきょう（　）。", choices: ["です", "します", "あります", "います"], answer: 1, en: "I study every day." },
      { q: "あした（　）。", choices: ["きます", "きました", "です", "でした"], answer: 0, en: "I will come tomorrow." },
    ],
  },
  {
    id: "g-n5-10", level: "N5", title: "Verb + ません", meaning: "do not / will not",
    form: "Verb stem + ません",
    explain: [
      "To make a polite verb negative, change ます to ません.",
      "たべます → たべません (don't eat / won't eat). いきます → いきません.",
    ],
    examples: [
      { jp: "私はお酒を飲みません。", kana: "わたしはおさけをのみません。", en: "I don't drink alcohol." },
      { jp: "日曜日は働きません。", kana: "にちようびははたらきません。", en: "I don't work on Sundays." },
      { jp: "肉を食べません。", kana: "にくをたべません。", en: "I don't eat meat." },
    ],
    quiz: [
      { q: "にちようびははたらき（　）。", choices: ["ます", "ません", "ました", "です"], answer: 1, en: "I don't work on Sundays." },
      { q: "わたしはにくをたべ（　）。", choices: ["ます", "ましょう", "たい", "ません"], answer: 3, en: "I don't eat meat." },
    ],
  },
  {
    id: "g-n5-11", level: "N5", title: "ました・ませんでした", meaning: "did / did not (polite past)",
    form: "Verb stem + ました / ませんでした",
    explain: [
      "Past: change ます to ました. たべます → たべました (ate).",
      "Past negative: change ます to ませんでした. たべます → たべませんでした (didn't eat).",
    ],
    examples: [
      { jp: "きのう映画を見ました。", kana: "きのうえいがをみました。", en: "I watched a movie yesterday." },
      { jp: "朝ご飯を食べませんでした。", kana: "あさごはんをたべませんでした。", en: "I didn't eat breakfast." },
      { jp: "先週、京都に行きました。", kana: "せんしゅう、きょうとにいきました。", en: "I went to Kyoto last week." },
    ],
    quiz: [
      { q: "きのうえいがをみ（　）。", choices: ["ます", "ません", "ました", "ましょう"], answer: 2, en: "I watched a movie yesterday." },
      { q: "けさ、あさごはんをたべ（　）。", choices: ["ませんでした", "ました", "ません", "ます"], answer: 0, en: "I didn't eat breakfast this morning." },
    ],
  },
  {
    id: "g-n5-12", level: "N5", title: "を", meaning: "object marker",
    form: "Noun を Verb",
    explain: [
      "を (written を, said 'o') marks the thing an action is done to: what you eat, read, buy, study.",
      "Word order: (who は) + what を + verb.",
    ],
    examples: [
      { jp: "水を飲みます。", kana: "みずをのみます。", en: "I drink water." },
      { jp: "本を読みます。", kana: "ほんをよみます。", en: "I read a book." },
      { jp: "日本語を勉強します。", kana: "にほんごをべんきょうします。", en: "I study Japanese." },
    ],
    notes: "を is almost only ever used as this particle, so it is easy to spot.",
    quiz: [
      { q: "みず（　）のみます。", choices: ["が", "へ", "を", "に"], answer: 2, en: "I drink water." },
      { q: "にほんご（　）べんきょうします。", choices: ["に", "を", "へ", "と"], answer: 1, en: "I study Japanese." },
    ],
  },
  {
    id: "g-n5-13", level: "N5", title: "Place へ / に いきます", meaning: "go / come / return to a place",
    form: "Place へ (or に) いきます / きます / かえります",
    explain: [
      "へ (written へ, said 'e') shows direction: where you are going.",
      "に can be used the same way with movement verbs. Both are correct.",
      "Common verbs: いきます (go), きます (come), かえります (go home / return).",
    ],
    examples: [
      { jp: "学校へ行きます。", kana: "がっこうへいきます。", en: "I go to school." },
      { jp: "日本に来ました。", kana: "にほんにきました。", en: "I came to Japan." },
      { jp: "うちへ帰ります。", kana: "うちへかえります。", en: "I'm going home." },
    ],
    quiz: [
      { q: "がっこう（　）いきます。", choices: ["を", "へ", "が", "の"], answer: 1, en: "I go to school." },
      { q: "らいねん、にほん（　）いきます。", choices: ["で", "を", "に", "が"], answer: 2, en: "I will go to Japan next year." },
    ],
  },
  {
    id: "g-n5-14", level: "N5", title: "Time に", meaning: "at / on (a specific time)",
    form: "Time に Verb",
    explain: [
      "Put に after clock times, days of the week and dates: しちじに (at 7), にちようびに (on Sunday).",
      "Relative time words take no に: きょう, あした, きのう, まいにち, いま.",
    ],
    examples: [
      { jp: "七時に起きます。", kana: "しちじにおきます。", en: "I get up at seven." },
      { jp: "日曜日にテニスをします。", kana: "にちようびにテニスをします。", en: "I play tennis on Sunday." },
      { jp: "毎日日本語を勉強します。", kana: "まいにちにほんごをべんきょうします。", en: "I study Japanese every day. (no に)" },
    ],
    notes: "あしたに is wrong. Just say あした.",
    quiz: [
      { q: "しちじ（　）おきます。", choices: ["で", "を", "に", "へ"], answer: 2, en: "I get up at seven." },
      { q: "くじ（　）ねます。", choices: ["に", "で", "を", "が"], answer: 0, en: "I go to bed at nine." },
    ],
  },
  {
    id: "g-n5-15", level: "N5", title: "Place で", meaning: "at / in (where an action happens)",
    form: "Place で Verb",
    explain: [
      "で marks the place where an action happens: study at the library, eat at a restaurant.",
      "Compare: に is for where something exists or where you go; で is for where you do something.",
    ],
    examples: [
      { jp: "図書館で勉強します。", kana: "としょかんでべんきょうします。", en: "I study at the library." },
      { jp: "レストランで昼ご飯を食べました。", kana: "レストランでひるごはんをたべました。", en: "I ate lunch at a restaurant." },
      { jp: "公園で遊びます。", kana: "こうえんであそびます。", en: "I play in the park." },
    ],
    quiz: [
      { q: "としょかん（　）べんきょうします。", choices: ["に", "で", "を", "へ"], answer: 1, en: "I study at the library." },
      { q: "うち（　）ひるごはんをたべます。", choices: ["を", "に", "が", "で"], answer: 3, en: "I eat lunch at home." },
    ],
  },
  {
    id: "g-n5-16", level: "N5", title: "Means で", meaning: "by / with / in (tool or method)",
    form: "Tool / transport / language で Verb",
    explain: [
      "で also marks the tool or method you use: by bus, with chopsticks, in Japanese.",
      "Walking is the exception: あるいて いきます (I go on foot), not あしで.",
    ],
    examples: [
      { jp: "バスで学校へ行きます。", kana: "バスでがっこうへいきます。", en: "I go to school by bus." },
      { jp: "はしで食べます。", kana: "はしでたべます。", en: "I eat with chopsticks." },
      { jp: "日本語で話します。", kana: "にほんごではなします。", en: "I speak in Japanese." },
    ],
    quiz: [
      { q: "バス（　）がっこうへいきます。", choices: ["で", "に", "を", "へ"], answer: 0, en: "I go to school by bus." },
      { q: "はし（　）たべます。", choices: ["に", "へ", "で", "が"], answer: 2, en: "I eat with chopsticks." },
    ],
  },
  {
    id: "g-n5-17", level: "N5", title: "と", meaning: "and / with",
    form: "Noun と Noun / Person と Verb",
    explain: [
      "と joins nouns: パンと たまご = bread and eggs. It is only for nouns, not for joining sentences.",
      "Person + と = with that person: ともだちと いきます = I go with a friend.",
    ],
    examples: [
      { jp: "友だちと映画を見ました。", kana: "ともだちとえいがをみました。", en: "I watched a movie with a friend." },
      { jp: "パンと卵を買いました。", kana: "パンとたまごをかいました。", en: "I bought bread and eggs." },
      { jp: "母と話しました。", kana: "ははとはなしました。", en: "I talked with my mother." },
    ],
    notes: "To say 'alone', use ひとりで.",
    quiz: [
      { q: "ともだち（　）えいがをみました。", choices: ["へ", "と", "を", "に"], answer: 1, en: "I watched a movie with a friend." },
      { q: "パン（　）たまごをかいました。", choices: ["を", "へ", "で", "と"], answer: 3, en: "I bought bread and eggs." },
    ],
  },
  {
    id: "g-n5-18", level: "N5", title: "から・まで", meaning: "from … until / to …",
    form: "Time / Place から  Time / Place まで",
    explain: [
      "から = from (a starting time or place). まで = until / as far as (an end point).",
      "You can use them together or alone: くじから (from nine), ごじまで (until five).",
    ],
    examples: [
      { jp: "九時から五時まで働きます。", kana: "くじからごじまではたらきます。", en: "I work from nine to five." },
      { jp: "駅から家まで歩きます。", kana: "えきからいえまであるきます。", en: "I walk from the station to my house." },
      { jp: "学校は八時半からです。", kana: "がっこうははちじはんからです。", en: "School starts at 8:30." },
    ],
    quiz: [
      { q: "くじ（　）ごじまではたらきます。", choices: ["から", "まで", "に", "で"], answer: 0, en: "I work from nine to five." },
      { q: "えきからいえ（　）あるきます。", choices: ["から", "を", "まで", "で"], answer: 2, en: "I walk from the station to my house." },
    ],
  },
  {
    id: "g-n5-19", level: "N5", title: "があります・がいます", meaning: "there is / I have",
    form: "Place に Noun が あります (things) / います (people, animals)",
    explain: [
      "あります is for things and plants that don't move by themselves. います is for people and animals.",
      "Place に marks where it is: へやに テレビが あります = there is a TV in the room.",
      "あります also means 'have': じかんが ありません = I don't have time.",
    ],
    examples: [
      { jp: "部屋にテレビがあります。", kana: "へやにテレビがあります。", en: "There is a TV in the room." },
      { jp: "公園に子どもがいます。", kana: "こうえんにこどもがいます。", en: "There are children in the park." },
      { jp: "時間がありません。", kana: "じかんがありません。", en: "I don't have time." },
    ],
    notes: "Use で for actions but に for existence: こうえんに います, こうえんで あそびます.",
    quiz: [
      { q: "こうえんにいぬが（　）。", choices: ["あります", "います", "です", "します"], answer: 1, en: "There is a dog in the park." },
      { q: "つくえのうえにほんが（　）。", choices: ["います", "いきます", "あります", "します"], answer: 2, en: "There is a book on the desk." },
    ],
  },
  {
    id: "g-n5-20", level: "N5", title: "Position words (うえ・した・なか…)", meaning: "on / under / in / in front of",
    form: "Noun の うえ / した / なか / まえ / うしろ / となり に",
    explain: [
      "To say where something is, use: Noun + の + position word + に.",
      "うえ = on / above, した = under, なか = inside, まえ = in front of, うしろ = behind, となり = next to.",
    ],
    examples: [
      { jp: "猫はつくえの下にいます。", kana: "ねこはつくえのしたにいます。", en: "The cat is under the desk." },
      { jp: "かばんの中に本があります。", kana: "かばんのなかにほんがあります。", en: "There is a book in the bag." },
      { jp: "銀行は駅の前にあります。", kana: "ぎんこうはえきのまえにあります。", en: "The bank is in front of the station." },
    ],
    quiz: [
      { q: "ぎんこうはえきのまえ（　）あります。", choices: ["を", "で", "に", "へ"], answer: 2, en: "The bank is in front of the station." },
      { q: "ねこはつくえの（　）にいます。", choices: ["うえ", "から", "まで", "より"], answer: 0, en: "The cat is on the desk." },
    ],
  },
  {
    id: "g-n5-21", level: "N5", title: "〜ましょう・〜ましょうか", meaning: "let's ~ / shall I ~?",
    form: "Verb stem + ましょう / ましょうか",
    explain: [
      "ましょう = let's do it. たべましょう = let's eat.",
      "ましょうか = shall we / shall I? It is used to suggest something or to offer help.",
    ],
    examples: [
      { jp: "いっしょに昼ご飯を食べましょう。", kana: "いっしょにひるごはんをたべましょう。", en: "Let's eat lunch together." },
      { jp: "少し休みましょう。", kana: "すこしやすみましょう。", en: "Let's take a short break." },
      { jp: "荷物を持ちましょうか。", kana: "にもつをもちましょうか。", en: "Shall I carry your bags?" },
    ],
    quiz: [
      { q: "いっしょにたべ（　）。", choices: ["ました", "ましょう", "ません", "たい"], answer: 1, en: "Let's eat together." },
      { q: "まどをあけ（　）か。", choices: ["ます", "ました", "ましょう", "ません"], answer: 2, en: "Shall I open the window?" },
    ],
  },
  {
    id: "g-n5-22", level: "N5", title: "〜ませんか", meaning: "won't you ~? / would you like to ~?",
    form: "Verb stem + ませんか",
    explain: [
      "Asking in the negative ('won't you…?') is a polite way to invite someone.",
      "To accept, say ええ、〜ましょう (yes, let's). To refuse politely, say ちょっと… (that's a bit…).",
    ],
    examples: [
      { jp: "いっしょに映画を見ませんか。", kana: "いっしょにえいがをみませんか。", en: "Would you like to watch a movie together?" },
      { jp: "土曜日、テニスをしませんか。", kana: "どようび、テニスをしませんか。", en: "Would you like to play tennis on Saturday?" },
      { jp: "コーヒーを飲みませんか。", kana: "コーヒーをのみませんか。", en: "Would you like some coffee?" },
    ],
    notes: "ませんか is softer than ましょうか because it leaves room to say no.",
    quiz: [
      { q: "いっしょにえいがをみ（　）か。", choices: ["ました", "て", "ません", "たく"], answer: 2, en: "Would you like to watch a movie together?" },
      { q: "A：コーヒーをのみませんか。 B：ええ、（　）。", choices: ["のみましょう", "のみません", "のみませんでした", "のみました"], answer: 0, en: "A: Would you like some coffee? B: Yes, let's have some." },
    ],
  },
  {
    id: "g-n5-23", level: "N5", title: "〜たいです", meaning: "want to ~",
    form: "Verb stem + たいです",
    explain: [
      "Replace ます with たいです to say what you want to do: いきます → いきたいです.",
      "たい changes like an い-adjective: たくないです (don't want to), たかったです (wanted to).",
      "The object can take を or が: みずが のみたいです.",
    ],
    examples: [
      { jp: "日本へ行きたいです。", kana: "にほんへいきたいです。", en: "I want to go to Japan." },
      { jp: "水が飲みたいです。", kana: "みずがのみたいです。", en: "I want to drink water." },
      { jp: "今日は何もしたくないです。", kana: "きょうはなにもしたくないです。", en: "I don't want to do anything today." },
    ],
    notes: "Use たい for your own wishes. For other people it sounds odd to state their wants directly.",
    quiz: [
      { q: "にほんへいき（　）です。", choices: ["ます", "ました", "たい", "ません"], answer: 2, en: "I want to go to Japan." },
      { q: "きょうはなにもし（　）です。", choices: ["たい", "ません", "ます", "たくない"], answer: 3, en: "I don't want to do anything today." },
    ],
  },
  {
    id: "g-n5-24", level: "N5", title: "い-adjectives (present)", meaning: "is ~ / is not ~",
    form: "い-adj です / い-adj (drop い) + くないです",
    explain: [
      "い-adjectives end in い: たかい (expensive), さむい (cold), おもしろい (interesting).",
      "Positive: just add です. Negative: drop the last い and add くないです: さむい → さむくないです.",
      "The one irregular: いい (good) → よくないです.",
    ],
    examples: [
      { jp: "この本はおもしろいです。", kana: "このほんはおもしろいです。", en: "This book is interesting." },
      { jp: "今日は寒くないです。", kana: "きょうはさむくないです。", en: "It's not cold today." },
      { jp: "このカレーはからいです。", kana: "このカレーはからいです。", en: "This curry is spicy." },
    ],
    quiz: [
      { q: "きょうはさむ（　）です。", choices: ["い", "くない", "かった", "じゃない"], answer: 1, en: "It's not cold today." },
      { q: "このえいがは（　）です。", choices: ["いくない", "よくない", "いいない", "いいじゃない"], answer: 1, en: "This movie is not good." },
    ],
  },
  {
    id: "g-n5-25", level: "N5", title: "い-adjectives (past)", meaning: "was ~ / was not ~",
    form: "い-adj (drop い) + かったです / くなかったです",
    explain: [
      "Past: drop the last い and add かったです: あつい → あつかったです (was hot).",
      "Past negative: drop い and add くなかったです: あつくなかったです (wasn't hot).",
      "いい becomes よかったです / よくなかったです.",
    ],
    examples: [
      { jp: "きのうは暑かったです。", kana: "きのうはあつかったです。", en: "It was hot yesterday." },
      { jp: "テストはむずかしくなかったです。", kana: "テストはむずかしくなかったです。", en: "The test wasn't difficult." },
      { jp: "旅行はとても楽しかったです。", kana: "りょこうはとてもたのしかったです。", en: "The trip was a lot of fun." },
    ],
    notes: "あついでした is a common mistake. The past is inside the adjective: あつかったです.",
    quiz: [
      { q: "きのうはあつ（　）です。", choices: ["い", "かった", "くない", "でした"], answer: 1, en: "It was hot yesterday." },
      { q: "パーティーは（　）です。", choices: ["いいでした", "いかった", "よいかった", "よかった"], answer: 3, en: "The party was good." },
    ],
  },
  {
    id: "g-n5-26", level: "N5", title: "な-adjectives", meaning: "is / is not / was ~",
    form: "な-adj です / じゃないです / でした / じゃなかったです",
    explain: [
      "な-adjectives act like nouns: しずか (quiet), げんき (well), ひま (free), きれい (pretty / clean).",
      "They change with です just like nouns: しずかです, しずかじゃないです, しずかでした, しずかじゃなかったです.",
    ],
    examples: [
      { jp: "この町は静かです。", kana: "このまちはしずかです。", en: "This town is quiet." },
      { jp: "私はひまじゃないです。", kana: "わたしはひまじゃないです。", en: "I'm not free." },
      { jp: "先週はひまでした。", kana: "せんしゅうはひまでした。", en: "I was free last week." },
    ],
    notes: "きれい and きらい end in い but are な-adjectives: きれいじゃないです, not きれくないです.",
    quiz: [
      { q: "このまちはしずか（　）。", choices: ["かったです", "です", "くないです", "いです"], answer: 1, en: "This town is quiet." },
      { q: "へやはきれい（　）。", choices: ["くなかったです", "かったです", "じゃなかったです", "でした"], answer: 2, en: "The room was not clean." },
    ],
  },
  {
    id: "g-n5-27", level: "N5", title: "Adjective + Noun", meaning: "a ~ thing (describing nouns)",
    form: "い-adj + Noun / な-adj + な + Noun",
    explain: [
      "い-adjectives go straight before a noun: たかい やま (a tall mountain).",
      "な-adjectives need な before a noun: しずかな へや (a quiet room). This is where they get their name.",
    ],
    examples: [
      { jp: "高い山ですね。", kana: "たかいやまですね。", en: "It's a tall mountain, isn't it?" },
      { jp: "静かな部屋がいいです。", kana: "しずかなへやがいいです。", en: "I'd like a quiet room." },
      { jp: "東京は大きい町です。", kana: "とうきょうはおおきいまちです。", en: "Tokyo is a big city." },
    ],
    quiz: [
      { q: "しずか（　）へやがいいです。", choices: ["の", "い", "な", "に"], answer: 2, en: "I'd like a quiet room." },
      { q: "これは（　）とけいです。", choices: ["たかい", "たかいな", "たかく", "たかいの"], answer: 0, en: "This is an expensive watch." },
    ],
  },
  {
    id: "g-n5-28", level: "N5", title: "〜がすきです・きらいです", meaning: "like / dislike",
    form: "Noun が すきです / きらいです",
    explain: [
      "Things you like or dislike are marked with が, not を.",
      "だいすき = really like / love. だいきらい = really hate.",
      "Ask with どんな: どんな おんがくが すきですか (what kind of music do you like?).",
    ],
    examples: [
      { jp: "私は猫が好きです。", kana: "わたしはねこがすきです。", en: "I like cats." },
      { jp: "野菜がきらいです。", kana: "やさいがきらいです。", en: "I dislike vegetables." },
      { jp: "どんな音楽が好きですか。", kana: "どんなおんがくがすきですか。", en: "What kind of music do you like?" },
    ],
    notes: "きらいです is strong. People often soften it: あまり すきじゃないです (I don't really like it).",
    quiz: [
      { q: "わたしはねこ（　）すきです。", choices: ["を", "が", "に", "で"], answer: 1, en: "I like cats." },
      { q: "やさいが（　）です。", choices: ["すき", "じょうず", "きらい", "へた"], answer: 2, en: "I dislike vegetables." },
    ],
  },
  {
    id: "g-n5-29", level: "N5", title: "〜がじょうずです・へたです", meaning: "good at / bad at",
    form: "Noun が じょうずです / へたです",
    explain: [
      "Like すき, skills are marked with が: うたが じょうずです (good at singing).",
      "じょうず (上手) = skilled. へた (下手) = unskilled. Both are な-adjectives.",
    ],
    examples: [
      { jp: "田中さんは歌が上手です。", kana: "たなかさんはうたがじょうずです。", en: "Mr. Tanaka is good at singing." },
      { jp: "私は料理が下手です。", kana: "わたしはりょうりがへたです。", en: "I'm bad at cooking." },
      { jp: "マリアさんは日本語がとても上手です。", kana: "マリアさんはにほんごがとてもじょうずです。", en: "Maria is very good at Japanese." },
    ],
    notes: "じょうず is a compliment, so don't use it about yourself. When praised, say いいえ、まだまだです.",
    quiz: [
      { q: "たなかさんはうた（　）じょうずです。", choices: ["を", "で", "が", "へ"], answer: 2, en: "Mr. Tanaka is good at singing." },
      { q: "わたしはりょうりが（　）です。", choices: ["へた", "じょうず", "すき", "たかい"], answer: 0, en: "I am bad at cooking." },
    ],
  },
  {
    id: "g-n5-30", level: "N5", title: "Counters (つ・人・枚・本)", meaning: "counting things and people",
    form: "Noun が / を + Number + Counter + Verb",
    explain: [
      "Japanese counts with counters. For general things up to 10: ひとつ, ふたつ, みっつ, よっつ, いつつ…",
      "People: ひとり, ふたり, さんにん, よにん. Flat things (paper, tickets): いちまい, にまい. Long things (pens, bottles): いっぽん, にほん, さんぼん.",
      "The number usually comes after the particle, right before the verb: りんごを みっつ かいました.",
    ],
    examples: [
      { jp: "りんごを三つ買いました。", kana: "りんごをみっつかいました。", en: "I bought three apples." },
      { jp: "家族は四人です。", kana: "かぞくはよにんです。", en: "There are four people in my family." },
      { jp: "切手を二枚ください。", kana: "きってをにまいください。", en: "Two stamps, please." },
    ],
    notes: "1 and 2 people are irregular: ひとり, ふたり (not いちにん, ににん).",
    quiz: [
      { q: "きょうだいが（　）います。", choices: ["ふたつ", "ふたり", "ににん", "にほん"], answer: 1, en: "I have two siblings." },
      { q: "りんごを（　）かいました。", choices: ["さんにん", "さんまい", "みっつ", "さんじ"], answer: 2, en: "I bought three apples." },
    ],
  },
  {
    id: "g-n5-31", level: "N5", title: "〜から (because)", meaning: "because ~, so ~",
    form: "Reason + から、Result",
    explain: [
      "から after a sentence means 'because'. The reason comes first, then the result.",
      "あめですから、いえに います = It's raining, so I'll stay home.",
      "To answer a どうして (why) question, end with から: つかれましたから (because I'm tired).",
    ],
    examples: [
      { jp: "雨ですから、家にいます。", kana: "あめですから、いえにいます。", en: "It's raining, so I'll stay home." },
      { jp: "おなかがすきましたから、何か食べましょう。", kana: "おなかがすきましたから、なにかたべましょう。", en: "I'm hungry, so let's eat something." },
      { jp: "時間がありませんから、タクシーで行きます。", kana: "じかんがありませんから、タクシーでいきます。", en: "I don't have time, so I'll go by taxi." },
    ],
    quiz: [
      { q: "あめです（　）、いえにいます。", choices: ["まで", "を", "から", "に"], answer: 2, en: "It's raining, so I'll stay home." },
      { q: "じかんがありません（　）、タクシーでいきます。", choices: ["から", "を", "に", "へ"], answer: 0, en: "I don't have time, so I'll go by taxi." },
    ],
  },
  {
    id: "g-n5-32", level: "N5", title: "〜が (but)", meaning: "~, but ~",
    form: "Sentence 1 + が、Sentence 2",
    explain: [
      "が between two sentences means 'but'.",
      "To start a new sentence with 'but', use でも: でも、たかいです.",
    ],
    examples: [
      { jp: "日本語はむずかしいですが、おもしろいです。", kana: "にほんごはむずかしいですが、おもしろいです。", en: "Japanese is difficult, but interesting." },
      { jp: "肉は好きですが、魚はきらいです。", kana: "にくはすきですが、さかなはきらいです。", en: "I like meat, but I dislike fish." },
      { jp: "行きたいですが、時間がありません。", kana: "いきたいですが、じかんがありません。", en: "I want to go, but I don't have time." },
    ],
    quiz: [
      { q: "にほんごはむずかしいです（　）、おもしろいです。", choices: ["から", "が", "を", "も"], answer: 1, en: "Japanese is difficult, but interesting." },
      { q: "いきたいです（　）、じかんがありません。", choices: ["から", "と", "に", "が"], answer: 3, en: "I want to go, but I don't have time." },
    ],
  },
  {
    id: "g-n5-33", level: "N5", title: "より・ほうが", meaning: "comparing two things",
    form: "A は B より Adj です / A と B と どちらが Adj ですか / A のほうが Adj です",
    explain: [
      "A は B より たかいです = A is more expensive than B. より means 'than'.",
      "To ask which of two: A と B と どちらが 〜ですか.",
      "Answer with のほうが: A のほうが 〜です (A is more ~).",
    ],
    examples: [
      { jp: "東京は大阪より大きいです。", kana: "とうきょうはおおさかよりおおきいです。", en: "Tokyo is bigger than Osaka." },
      { jp: "犬と猫とどちらが好きですか。", kana: "いぬとねことどちらがすきですか。", en: "Which do you like more, dogs or cats?" },
      { jp: "猫のほうが好きです。", kana: "ねこのほうがすきです。", en: "I like cats more." },
    ],
    quiz: [
      { q: "とうきょうはおおさか（　）おおきいです。", choices: ["ほう", "より", "から", "まで"], answer: 1, en: "Tokyo is bigger than Osaka." },
      { q: "A：いぬとねことどちらがすきですか。 B：ねこの（　）がすきです。", choices: ["より", "もの", "ほど", "ほう"], answer: 3, en: "A: Which do you like more, dogs or cats? B: I like cats more." },
    ],
  },
  {
    id: "g-n5-34", level: "N5", title: "いちばん", meaning: "the most / number one",
    form: "(Group の なかで) X が いちばん Adj です",
    explain: [
      "いちばん before an adjective means 'the most'.",
      "Use 〜の なかで (among ~) or Place + で to set the group: くだものの なかで, にほんで.",
      "Ask with なに / だれ / どこ / いつ + が いちばん 〜ですか.",
    ],
    examples: [
      { jp: "果物の中でりんごがいちばん好きです。", kana: "くだもののなかでりんごがいちばんすきです。", en: "Of all fruit, I like apples the most." },
      { jp: "日本でいちばん高い山は富士山です。", kana: "にほんでいちばんたかいやまはふじさんです。", en: "The tallest mountain in Japan is Mt. Fuji." },
      { jp: "クラスでだれがいちばん背が高いですか。", kana: "クラスでだれがいちばんせがたかいですか。", en: "Who is the tallest in the class?" },
    ],
    quiz: [
      { q: "くだもののなかでりんごが（　）すきです。", choices: ["いちばん", "より", "ほう", "どちら"], answer: 0, en: "Of all fruit, I like apples the most." },
      { q: "スポーツのなかで（　）がいちばんすきですか。", choices: ["どこ", "いつ", "だれ", "なに"], answer: 3, en: "Of all sports, which do you like the most?" },
    ],
  },
  {
    id: "g-n5-35", level: "N5", title: "て-form", meaning: "the connecting form of verbs",
    form: "る-verbs: drop る + て · u-verbs: う/つ/る→って, む/ぶ/ぬ→んで, く→いて, ぐ→いで, す→して · する→して, くる→きて, いく→いって",
    explain: [
      "The て-form joins actions in order ('do A and then B') and is used in many patterns that follow.",
      "る-verbs (たべる, みる, おきる): drop る and add て → たべて, みて, おきて.",
      "u-verbs change by their last sound: かう→かって, まつ→まって, かえる→かえって; のむ→のんで, あそぶ→あそんで, しぬ→しんで; かく→かいて; いそぐ→いそいで; はなす→はなして.",
      "Irregular: する→して, くる→きて, and いく→いって (not いいて).",
    ],
    examples: [
      { jp: "朝起きて、シャワーを浴びます。", kana: "あさおきて、シャワーをあびます。", en: "I get up in the morning and take a shower." },
      { jp: "手を洗って、ご飯を食べます。", kana: "てをあらって、ごはんをたべます。", en: "I wash my hands and eat." },
      { jp: "デパートへ行って、くつを買いました。", kana: "デパートへいって、くつをかいました。", en: "I went to the department store and bought shoes." },
    ],
    notes: "The tense comes from the last verb: いって、かいました = went and bought.",
    quiz: [
      { q: "てがみを（　）、だしました。", choices: ["かくて", "かいて", "かきて", "かいで"], answer: 1, en: "I wrote a letter and sent it." },
      { q: "デパートへ（　）、くつをかいました。", choices: ["いきて", "いいて", "いって", "いくて"], answer: 2, en: "I went to the department store and bought shoes." },
    ],
  },
  {
    id: "g-n5-36", level: "N5", title: "〜てください", meaning: "please do ~",
    form: "Verb て-form + ください",
    explain: [
      "て-form + ください is a polite request: まってください = please wait.",
      "Add ちょっと or すみませんが before it to sound softer.",
    ],
    examples: [
      { jp: "ここに名前を書いてください。", kana: "ここになまえをかいてください。", en: "Please write your name here." },
      { jp: "ちょっと待ってください。", kana: "ちょっとまってください。", en: "Please wait a moment." },
      { jp: "もう一度言ってください。", kana: "もういちどいってください。", en: "Please say it once more." },
    ],
    notes: "Noun + を + ください means 'please give me': みずを ください.",
    quiz: [
      { q: "ちょっと（　）ください。", choices: ["まちて", "まって", "まつて", "まんで"], answer: 1, en: "Please wait a moment." },
      { q: "ゆっくり（　）ください。", choices: ["はなして", "はなしって", "はなすて", "はなした"], answer: 0, en: "Please speak slowly." },
    ],
  },
  {
    id: "g-n5-37", level: "N5", title: "〜ています", meaning: "is doing ~ / state",
    form: "Verb て-form + います",
    explain: [
      "て-form + います shows an action in progress: たべています = is eating.",
      "It also shows a continuing state: すんでいます (live in), しっています (know), けっこんしています (am married).",
    ],
    examples: [
      { jp: "今、雨が降っています。", kana: "いま、あめがふっています。", en: "It's raining now." },
      { jp: "弟はテレビを見ています。", kana: "おとうとはテレビをみています。", en: "My younger brother is watching TV." },
      { jp: "私は東京に住んでいます。", kana: "わたしはとうきょうにすんでいます。", en: "I live in Tokyo." },
    ],
    notes: "'I don't know' is しりません, not しっていません.",
    quiz: [
      { q: "いま、あめがふって（　）。", choices: ["あります", "です", "います", "ください"], answer: 2, en: "It's raining now." },
      { q: "わたしはとうきょうに（　）います。", choices: ["すんで", "すみて", "すって", "すむて"], answer: 0, en: "I live in Tokyo." },
    ],
  },
  {
    id: "g-n5-38", level: "N5", title: "〜てもいいです", meaning: "may / it's OK to ~",
    form: "Verb て-form + もいいです(か)",
    explain: [
      "て-form + も いいです = it's OK to do it. Add か to ask for permission.",
      "Reply はい、どうぞ (yes, go ahead) or すみません、ちょっと… (sorry, I'd rather you didn't).",
    ],
    examples: [
      { jp: "ここで写真を撮ってもいいですか。", kana: "ここでしゃしんをとってもいいですか。", en: "May I take photos here?" },
      { jp: "窓を開けてもいいですか。", kana: "まどをあけてもいいですか。", en: "May I open the window?" },
      { jp: "鉛筆で書いてもいいです。", kana: "えんぴつでかいてもいいです。", en: "You may write in pencil." },
    ],
    quiz: [
      { q: "ここでしゃしんをとって（　）いいですか。", choices: ["は", "も", "を", "が"], answer: 1, en: "May I take photos here?" },
      { q: "まどを（　）もいいですか。", choices: ["あける", "あいて", "あけって", "あけて"], answer: 3, en: "May I open the window?" },
    ],
  },
  {
    id: "g-n5-39", level: "N5", title: "〜てはいけません", meaning: "must not ~",
    form: "Verb て-form + はいけません",
    explain: [
      "て-form + は いけません = you must not do it. It is a strong rule, like a sign.",
      "It is the opposite of てもいいです.",
    ],
    examples: [
      { jp: "ここでたばこを吸ってはいけません。", kana: "ここでたばこをすってはいけません。", en: "You must not smoke here." },
      { jp: "教室で食べてはいけません。", kana: "きょうしつでたべてはいけません。", en: "You must not eat in the classroom." },
      { jp: "図書館で話してはいけません。", kana: "としょかんではなしてはいけません。", en: "You must not talk in the library." },
    ],
    notes: "To a senior person, this sounds too strong. Use ないでください instead.",
    quiz: [
      { q: "ここでたばこをすって（　）いけません。", choices: ["に", "が", "は", "を"], answer: 2, en: "You must not smoke here." },
      { q: "きょうしつでたべては（　）。", choices: ["いいです", "いけません", "ください", "います"], answer: 1, en: "You must not eat in the classroom." },
    ],
  },
  {
    id: "g-n5-40", level: "N5", title: "ない-form", meaning: "plain negative (don't ~)",
    form: "u-verbs: last u→a + ない · る-verbs: drop る + ない · する→しない, くる→こない",
    explain: [
      "The ない-form is the casual 'don't'. Add です to make it polite: のまないです.",
      "u-verbs: change the last sound to its 'a' sound + ない: のむ→のまない, かく→かかない. Verbs ending in う use わ: かう→かわない.",
      "る-verbs: drop る + ない: たべる→たべない. Irregular: する→しない, くる→こない, and ある→ない.",
    ],
    examples: [
      { jp: "今日は学校に行かない。", kana: "きょうはがっこうにいかない。", en: "I'm not going to school today." },
      { jp: "肉は食べない。", kana: "にくはたべない。", en: "I don't eat meat." },
      { jp: "田中さんはお酒を飲まないです。", kana: "たなかさんはおさけをのまないです。", en: "Mr. Tanaka doesn't drink alcohol." },
    ],
    quiz: [
      { q: "わたしはおさけを（　）。", choices: ["のみない", "のむない", "のまない", "のまくない"], answer: 2, en: "I don't drink alcohol." },
      { q: "あしたは（　）。", choices: ["こない", "きない", "くない", "かない"], answer: 0, en: "I won't come tomorrow." },
    ],
  },
  {
    id: "g-n5-41", level: "N5", title: "〜ないでください", meaning: "please don't ~",
    form: "Verb ない-form + でください",
    explain: [
      "ない-form + で ください is a polite 'please don't'.",
      "It is softer than てはいけません.",
    ],
    examples: [
      { jp: "ここに車を止めないでください。", kana: "ここにくるまをとめないでください。", en: "Please don't park your car here." },
      { jp: "心配しないでください。", kana: "しんぱいしないでください。", en: "Please don't worry." },
      { jp: "写真を撮らないでください。", kana: "しゃしんをとらないでください。", en: "Please don't take photos." },
    ],
    quiz: [
      { q: "しんぱいし（　）ください。", choices: ["て", "ない", "ないで", "なくて"], answer: 2, en: "Please don't worry." },
      { q: "しゃしんを（　）でください。", choices: ["とらない", "とりない", "とるない", "とない"], answer: 0, en: "Please don't take photos." },
    ],
  },
  {
    id: "g-n5-42", level: "N5", title: "た-form ・ 〜たことがあります", meaning: "plain past / have done ~ before",
    form: "Verb た-form + ことがあります",
    explain: [
      "The た-form is the casual past. Make it like the て-form, but with た / だ: たべて→たべた, のんで→のんだ, いって→いった.",
      "た-form + ことが あります = 'I have done it before' (experience).",
      "ことが ありません = I have never done it.",
    ],
    examples: [
      { jp: "日本へ行ったことがあります。", kana: "にほんへいったことがあります。", en: "I have been to Japan." },
      { jp: "すしを食べたことがありますか。", kana: "すしをたべたことがありますか。", en: "Have you ever eaten sushi?" },
      { jp: "富士山に登ったことがありません。", kana: "ふじさんにのぼったことがありません。", en: "I have never climbed Mt. Fuji." },
    ],
    notes: "Not for very recent or everyday things: きのう すしを たべたことが あります sounds wrong.",
    quiz: [
      { q: "にほんへ（　）ことがあります。", choices: ["いきます", "いって", "いった", "いきた"], answer: 2, en: "I have been to Japan." },
      { q: "すしをたべた（　）がありますか。", choices: ["を", "こと", "に", "から"], answer: 1, en: "Have you ever eaten sushi?" },
    ],
  },
  {
    id: "g-n5-43", level: "N5", title: "〜たり〜たりします", meaning: "do things like A and B",
    form: "Verb た-form + り、Verb た-form + り します",
    explain: [
      "Add り to the た-form of two (or more) verbs, then end with します.",
      "It gives examples from a longer list: 'I do things like A and B'.",
      "The tense goes on the final します: 〜たり〜たり しました (did things like…).",
    ],
    examples: [
      { jp: "週末は本を読んだり、映画を見たりします。", kana: "しゅうまつはほんをよんだり、えいがをみたりします。", en: "On weekends I do things like reading books and watching movies." },
      { jp: "きのうは買い物をしたり、友だちに会ったりしました。", kana: "きのうはかいものをしたり、ともだちにあったりしました。", en: "Yesterday I did things like shopping and meeting friends." },
      { jp: "休みの日は掃除をしたり、洗濯をしたりします。", kana: "やすみのひはそうじをしたり、せんたくをしたりします。", en: "On my days off I do things like cleaning and laundry." },
    ],
    quiz: [
      { q: "ほんをよんだり、えいがをみ（　）します。", choices: ["て", "たい", "ます", "たり"], answer: 3, en: "I do things like reading books and watching movies." },
      { q: "きのうはかいものを（　）、ともだちにあったりしました。", choices: ["すたり", "したり", "しったり", "しりたり"], answer: 1, en: "Yesterday I did things like shopping and meeting friends." },
    ],
  },
  {
    id: "g-n5-44", level: "N5", title: "〜まえに・〜たあとで", meaning: "before ~ / after ~",
    form: "Verb (dictionary) + まえに / Noun の まえに · Verb た-form + あとで / Noun の あとで",
    explain: [
      "まえに = before. Use the dictionary form, even if the sentence is in the past: ねる まえに.",
      "あとで = after. Use the た-form: たべた あとで.",
      "With nouns, add の: しょくじの まえに (before meals), じゅぎょうの あとで (after class).",
    ],
    examples: [
      { jp: "寝る前に歯をみがきます。", kana: "ねるまえにはをみがきます。", en: "I brush my teeth before going to bed." },
      { jp: "食事の前に手を洗います。", kana: "しょくじのまえにてをあらいます。", en: "I wash my hands before meals." },
      { jp: "宿題をした後で、テレビを見ます。", kana: "しゅくだいをしたあとで、テレビをみます。", en: "After doing my homework, I watch TV." },
    ],
    quiz: [
      { q: "（　）まえに、はをみがきます。", choices: ["ねた", "ねる", "ねて", "ねない"], answer: 1, en: "I brush my teeth before going to bed." },
      { q: "しゅくだいを（　）あとで、テレビをみます。", choices: ["する", "して", "しない", "した"], answer: 3, en: "After doing my homework, I watch TV." },
    ],
  },
  {
    id: "g-n5-45", level: "N5", title: "〜つもりです", meaning: "plan to / intend to ~",
    form: "Verb (dictionary) + つもりです / Verb ない-form + つもりです",
    explain: [
      "Dictionary form + つもりです = I plan to do it.",
      "ない-form + つもりです = I plan not to do it.",
      "It shows a fairly firm plan you have already decided on.",
    ],
    examples: [
      { jp: "来年、日本へ行くつもりです。", kana: "らいねん、にほんへいくつもりです。", en: "I plan to go to Japan next year." },
      { jp: "もうたばこを吸わないつもりです。", kana: "もうたばこをすわないつもりです。", en: "I intend not to smoke anymore." },
      { jp: "夏休みに何をするつもりですか。", kana: "なつやすみになにをするつもりですか。", en: "What are you planning to do over summer vacation?" },
    ],
    notes: "Asking a senior person about their つもり can sound direct; it is fine with friends.",
    quiz: [
      { q: "らいねん、にほんへ（　）つもりです。", choices: ["いき", "いって", "いく", "いきます"], answer: 2, en: "I plan to go to Japan next year." },
      { q: "なつやすみになにをする（　）ですか。", choices: ["つもり", "ほう", "こと", "まえ"], answer: 0, en: "What are you planning to do over summer vacation?" },
    ],
  },

  // ───────────────────────────── N4 ─────────────────────────────
  {
    id: "g-n4-01", level: "N4", title: "Plain (casual) form", meaning: "casual speech: る / ない / た / なかった",
    form: "Verb: たべる / たべない / たべた / たべなかった · Noun, な-adj: だ / じゃない / だった / じゃなかった",
    explain: [
      "With friends and family, Japanese uses plain forms instead of です / ます.",
      "Verbs: dictionary form, ない-form, た-form, and なかった (past negative): たべなかった.",
      "Nouns and な-adjectives use だ, じゃない, だった, じゃなかった. い-adjectives just drop です: さむい, さむかった.",
      "Many N4 patterns are built on plain forms, so learn these well.",
    ],
    examples: [
      { jp: "明日、映画を見る？", kana: "あした、えいがをみる？", en: "Are you going to watch a movie tomorrow?" },
      { jp: "きのうは何もしなかった。", kana: "きのうはなにもしなかった。", en: "I didn't do anything yesterday." },
      { jp: "今日はいい天気だね。", kana: "きょうはいいてんきだね。", en: "It's nice weather today, isn't it?" },
    ],
    notes: "Casual questions usually drop か and just rise in tone: みる？",
    quiz: [
      { q: "きのうはなにもし（　）。", choices: ["た", "なかった", "ない", "ます"], answer: 1, en: "I didn't do anything yesterday." },
      { q: "きょうはいいてんき（　）ね。", choices: ["だ", "い", "な", "の"], answer: 0, en: "It's nice weather today, isn't it?" },
    ],
  },
  {
    id: "g-n4-02", level: "N4", title: "Potential form", meaning: "can ~",
    form: "u-verbs: last u→e + る · る-verbs: drop る + られる · する→できる, くる→こられる",
    explain: [
      "u-verbs: change the last sound to its 'e' sound + る: はなす→はなせる, よむ→よめる.",
      "る-verbs: drop る + られる: たべる→たべられる, おきる→おきられる.",
      "The result is a る-verb, so the polite form is はなせます, はなせません.",
      "The thing you can do is usually marked with が: にほんごが はなせます.",
    ],
    examples: [
      { jp: "私は日本語が少し話せます。", kana: "わたしはにほんごがすこしはなせます。", en: "I can speak a little Japanese." },
      { jp: "朝早く起きられません。", kana: "あさはやくおきられません。", en: "I can't get up early in the morning." },
      { jp: "ここで泳げますか。", kana: "ここでおよげますか。", en: "Can you swim here?" },
    ],
    quiz: [
      { q: "わたしはかんじがすこし（　）。", choices: ["よまれます", "よみます", "よめます", "よめられます"], answer: 2, en: "I can read a little kanji." },
      { q: "あしたのパーティーに（　）か。", choices: ["きれます", "こられます", "くられます", "きられます"], answer: 1, en: "Can you come to tomorrow's party?" },
    ],
  },
  {
    id: "g-n4-03", level: "N4", title: "〜ことができます", meaning: "can ~ / be able to ~",
    form: "Verb (dictionary) + ことができます / Noun + ができます",
    explain: [
      "Dictionary form + ことが できます means 'can do'. It means the same as the potential form but sounds a little more formal.",
      "With a noun you can just use が できます: テニスが できます (I can play tennis).",
    ],
    examples: [
      { jp: "私はピアノをひくことができます。", kana: "わたしはピアノをひくことができます。", en: "I can play the piano." },
      { jp: "ここでお金をかえることができますか。", kana: "ここでおかねをかえることができますか。", en: "Can I exchange money here?" },
      { jp: "マリアさんは日本語ができます。", kana: "マリアさんはにほんごができます。", en: "Maria can speak Japanese." },
    ],
    quiz: [
      { q: "わたしはピアノをひく（　）ができます。", choices: ["もの", "の", "こと", "ところ"], answer: 2, en: "I can play the piano." },
      { q: "マリアさんはにほんご（　）できます。", choices: ["を", "が", "に", "へ"], answer: 1, en: "Maria can speak Japanese." },
    ],
  },
  {
    id: "g-n4-04", level: "N4", title: "Volitional form (〜よう)", meaning: "let's ~ (casual) / I think I'll ~",
    form: "u-verbs: last u→o + う · る-verbs: drop る + よう · する→しよう, くる→こよう",
    explain: [
      "This is the casual version of ましょう: いこう = let's go.",
      "u-verbs: change the last sound to its 'o' sound + う: かえる→かえろう, のむ→のもう. る-verbs: drop る + よう: たべよう.",
      "Volitional + と おもっています = I'm thinking of doing it.",
    ],
    examples: [
      { jp: "もう遅いから、帰ろう。", kana: "もうおそいから、かえろう。", en: "It's late, so let's go home." },
      { jp: "週末、いっしょに出かけよう。", kana: "しゅうまつ、いっしょにでかけよう。", en: "Let's go out together this weekend." },
      { jp: "来年、日本で働こうと思っています。", kana: "らいねん、にほんではたらこうとおもっています。", en: "I'm thinking of working in Japan next year." },
    ],
    notes: "かえる (go home) is a u-verb, so it becomes かえろう, not かえよう.",
    quiz: [
      { q: "もうおそいから、（　）。", choices: ["かえよう", "かえろう", "かえりよう", "かえるう"], answer: 1, en: "It's late, so let's go home." },
      { q: "いっしょにひるごはんを（　）。", choices: ["たべろう", "たべおう", "たべりょう", "たべよう"], answer: 3, en: "Let's eat lunch together." },
    ],
  },
  {
    id: "g-n4-05", level: "N4", title: "〜とおもいます", meaning: "I think that ~",
    form: "Plain form + とおもいます (Noun / な-adj + だ + とおもいます)",
    explain: [
      "Put your opinion in plain form, then add と おもいます.",
      "Nouns and な-adjectives need だ: がくせいだと おもいます.",
      "To say 'I don't think…', Japanese usually makes the inner part negative: こないと おもいます.",
    ],
    examples: [
      { jp: "明日は雨が降ると思います。", kana: "あしたはあめがふるとおもいます。", en: "I think it will rain tomorrow." },
      { jp: "この映画はおもしろいと思います。", kana: "このえいがはおもしろいとおもいます。", en: "I think this movie is interesting." },
      { jp: "田中さんは来ないと思います。", kana: "たなかさんはこないとおもいます。", en: "I don't think Mr. Tanaka will come." },
    ],
    quiz: [
      { q: "あしたはあめがふる（　）おもいます。", choices: ["を", "と", "に", "が"], answer: 1, en: "I think it will rain tomorrow." },
      { q: "あのひとはがくせい（　）とおもいます。", choices: ["な", "の", "だ", "です"], answer: 2, en: "I think that person is a student." },
    ],
  },
  {
    id: "g-n4-06", level: "N4", title: "〜といいます", meaning: "say that ~ / called ~",
    form: "「Quote」と いいました / Plain form + と いっていました",
    explain: [
      "Use と before いう to report speech. Direct quotes go in 「」.",
      "To pass on what someone said, use plain form + と いっていました.",
      "なんと いいますか = what do you call it? / what is it called?",
    ],
    examples: [
      { jp: "先生は「明日テストがあります」と言いました。", kana: "せんせいは「あしたテストがあります」といいました。", en: "The teacher said, 'There is a test tomorrow.'" },
      { jp: "田中さんは少し遅れると言っていました。", kana: "たなかさんはすこしおくれるといっていました。", en: "Mr. Tanaka said he would be a little late." },
      { jp: "これは日本語で何と言いますか。", kana: "これはにほんごでなんといいますか。", en: "What do you call this in Japanese?" },
    ],
    quiz: [
      { q: "これはにほんごでなん（　）いいますか。", choices: ["を", "が", "で", "と"], answer: 3, en: "What do you call this in Japanese?" },
      { q: "たなかさんはすこしおくれる（　）いっていました。", choices: ["と", "を", "に", "が"], answer: 0, en: "Mr. Tanaka said he would be a little late." },
    ],
  },
  {
    id: "g-n4-07", level: "N4", title: "〜ば (conditional)", meaning: "if ~",
    form: "u-verbs: last u→e + ば · る-verbs: drop る + れば · する→すれば, くる→くれば · い-adj: drop い + ければ · ない→なければ",
    explain: [
      "ば makes a general 'if' condition: if you do A, B happens.",
      "いそぐ→いそげば, たべる→たべれば, やすい→やすければ, いい→よければ.",
      "It is common in advice: どう すれば いいですか = what should I do?",
    ],
    examples: [
      { jp: "安ければ買います。", kana: "やすければかいます。", en: "If it's cheap, I'll buy it." },
      { jp: "毎日練習すれば、上手になります。", kana: "まいにちれんしゅうすれば、じょうずになります。", en: "If you practice every day, you'll get better." },
      { jp: "急げば、間に合います。", kana: "いそげば、まにあいます。", en: "If you hurry, you'll make it in time." },
    ],
    quiz: [
      { q: "まいにちれんしゅう（　）、じょうずになります。", choices: ["しれば", "するば", "すれば", "されば"], answer: 2, en: "If you practice every day, you'll get better." },
      { q: "やす（　）かいます。", choices: ["いば", "ければ", "くば", "いれば"], answer: 1, en: "If it's cheap, I'll buy it." },
    ],
  },
  {
    id: "g-n4-08", level: "N4", title: "〜たら", meaning: "if ~ / when ~ (after)",
    form: "た-form + ら (いったら, たべたら, やすかったら, あめだったら)",
    explain: [
      "Add ら to any past plain form: ふった→ふったら.",
      "It can mean 'if' or 'when / after A happens'.",
      "It is the most flexible conditional: the second half can be a request, a wish or a plan.",
    ],
    examples: [
      { jp: "雨が降ったら、出かけません。", kana: "あめがふったら、でかけません。", en: "If it rains, I won't go out." },
      { jp: "駅に着いたら、電話してください。", kana: "えきについたら、でんわしてください。", en: "Please call me when you arrive at the station." },
      { jp: "お金があったら、旅行したいです。", kana: "おかねがあったら、りょこうしたいです。", en: "If I had money, I'd like to travel." },
    ],
    notes: "When unsure which 'if' to use, たら is usually the safest choice.",
    quiz: [
      { q: "えきに（　）、でんわしてください。", choices: ["つくたら", "ついたら", "ついだら", "つきたら"], answer: 1, en: "Please call me when you arrive at the station." },
      { q: "あめが（　）、でかけません。", choices: ["ふるたら", "ふりたら", "ふったら", "ふんだら"], answer: 2, en: "If it rains, I won't go out." },
    ],
  },
  {
    id: "g-n4-09", level: "N4", title: "〜と (conditional)", meaning: "when ~ / whenever ~ (always)",
    form: "Verb (dictionary) + と、Result",
    explain: [
      "Dictionary form + と means 'whenever A happens, B always happens'. It is for natural results, machines and directions.",
      "The second half cannot be a request or a wish. For those, use たら.",
    ],
    examples: [
      { jp: "春になると、桜がさきます。", kana: "はるになると、さくらがさきます。", en: "When spring comes, the cherry blossoms bloom." },
      { jp: "このボタンを押すと、水が出ます。", kana: "このボタンをおすと、みずがでます。", en: "If you press this button, water comes out." },
      { jp: "右に曲がると、駅があります。", kana: "みぎにまがると、えきがあります。", en: "If you turn right, you'll see the station." },
    ],
    quiz: [
      { q: "このボタンをおす（　）、みずがでます。", choices: ["を", "が", "と", "に"], answer: 2, en: "If you press this button, water comes out." },
      { q: "はるに（　）と、さくらがさきます。", choices: ["なる", "なった", "なり", "なって"], answer: 0, en: "When spring comes, the cherry blossoms bloom." },
    ],
  },
  {
    id: "g-n4-10", level: "N4", title: "〜なら", meaning: "if it's ~ (that you mean)",
    form: "Noun / plain form + なら",
    explain: [
      "なら picks up something the other person just said: 'if it's X (that you're talking about), then…'.",
      "It is very common for advice and recommendations.",
    ],
    examples: [
      { jp: "すしなら、あの店がおいしいですよ。", kana: "すしなら、あのみせがおいしいですよ。", en: "If it's sushi you want, that shop is good." },
      { jp: "京都へ行くなら、秋がいいですよ。", kana: "きょうとへいくなら、あきがいいですよ。", en: "If you're going to Kyoto, autumn is a good time." },
      { jp: "時間がないなら、タクシーで行ったほうがいいです。", kana: "じかんがないなら、タクシーでいったほうがいいです。", en: "If you don't have time, you'd better go by taxi." },
    ],
    quiz: [
      { q: "A：にほんごのじしょがほしいです。 B：じしょ（　）、このほんやがいいですよ。", choices: ["たら", "ば", "と", "なら"], answer: 3, en: "A: I want a Japanese dictionary. B: If it's a dictionary, this bookshop is good." },
      { q: "きょうとへ（　）なら、あきがいいですよ。", choices: ["いき", "いく", "いって", "いけ"], answer: 1, en: "If you're going to Kyoto, autumn is a good time." },
    ],
  },
  {
    id: "g-n4-11", level: "N4", title: "〜てしまう", meaning: "finish ~ completely / do ~ by accident (regret)",
    form: "Verb て-form + しまいます / しまいました",
    explain: [
      "て-form + しまう has two meanings: (1) finish something completely, (2) something happened that you regret.",
      "In casual speech it shortens: 〜てしまう → 〜ちゃう, 〜でしまう → 〜じゃう.",
    ],
    examples: [
      { jp: "宿題を全部やってしまいました。", kana: "しゅくだいをぜんぶやってしまいました。", en: "I finished all my homework." },
      { jp: "電車にかさを忘れてしまいました。", kana: "でんしゃにかさをわすれてしまいました。", en: "I left my umbrella on the train (oops)." },
      { jp: "ケーキを全部食べちゃった。", kana: "ケーキをぜんぶたべちゃった。", en: "I ate the whole cake (oops)." },
    ],
    quiz: [
      { q: "でんしゃにかさをわすれて（　）。", choices: ["おきました", "みました", "しまいました", "あげました"], answer: 2, en: "I left my umbrella on the train (unfortunately)." },
      { q: "さいふをなくして（　）。", choices: ["おきました", "しまいました", "みました", "あります"], answer: 1, en: "I lost my wallet (unfortunately)." },
    ],
  },
  {
    id: "g-n4-12", level: "N4", title: "〜ておく", meaning: "do ~ in advance / leave as is",
    form: "Verb て-form + おきます",
    explain: [
      "て-form + おく = do something ahead of time, to be ready.",
      "It can also mean 'leave something in that state': あけて おいて ください = please leave it open.",
      "Casual: 〜ておく → 〜とく (やっとく).",
    ],
    examples: [
      { jp: "旅行の前にホテルを予約しておきます。", kana: "りょこうのまえにホテルをよやくしておきます。", en: "I'll book a hotel before the trip." },
      { jp: "パーティーの飲み物を買っておきました。", kana: "パーティーののみものをかっておきました。", en: "I bought the drinks for the party in advance." },
      { jp: "窓を開けておいてください。", kana: "まどをあけておいてください。", en: "Please leave the window open." },
    ],
    quiz: [
      { q: "りょこうのまえにホテルをよやくして（　）。", choices: ["みます", "おきます", "あります", "ください"], answer: 1, en: "I'll book a hotel in advance, before the trip." },
      { q: "まどをあけて（　）ください。", choices: ["しまって", "あって", "みて", "おいて"], answer: 3, en: "Please leave the window open." },
    ],
  },
  {
    id: "g-n4-13", level: "N4", title: "〜てみる", meaning: "try doing ~ (to see)",
    form: "Verb て-form + みます",
    explain: [
      "て-form + みる = try something to see what it's like.",
      "てみたい = want to try. てみてください = please try it.",
    ],
    examples: [
      { jp: "この服を着てみてもいいですか。", kana: "このふくをきてみてもいいですか。", en: "May I try on these clothes?" },
      { jp: "日本の料理を作ってみました。", kana: "にほんのりょうりをつくってみました。", en: "I tried making Japanese food." },
      { jp: "一度、富士山に登ってみたいです。", kana: "いちど、ふじさんにのぼってみたいです。", en: "I'd like to try climbing Mt. Fuji once." },
    ],
    quiz: [
      { q: "このふくをきて（　）もいいですか。", choices: ["おいて", "しまって", "みて", "あげて"], answer: 2, en: "May I try on these clothes?" },
      { q: "にほんのりょうりをつくって（　）。", choices: ["みました", "おきました", "しまいました", "ありました"], answer: 0, en: "I tried making Japanese food." },
    ],
  },
  {
    id: "g-n4-14", level: "N4", title: "〜そうだ (looks like)", meaning: "looks ~ / seems about to ~",
    form: "Verb stem + そうです · い-adj (drop い) + そうです · な-adj + そうです",
    explain: [
      "Use this when you judge from what you see: 'it looks delicious', 'it looks like it will rain'.",
      "Verb stem: ふります→ふりそうです. い-adj: drop い: おいしい→おいしそう. な-adj: げんきそう.",
      "Irregular: いい→よさそう, ない→なさそう.",
    ],
    examples: [
      { jp: "このケーキはおいしそうです。", kana: "このケーキはおいしそうです。", en: "This cake looks delicious." },
      { jp: "雨が降りそうです。", kana: "あめがふりそうです。", en: "It looks like it's going to rain." },
      { jp: "田中さんは元気そうですね。", kana: "たなかさんはげんきそうですね。", en: "Mr. Tanaka looks well." },
    ],
    notes: "Don't use it for things that are obvious at a glance: きれいそう is wrong for a person who is clearly pretty.",
    quiz: [
      { q: "このケーキはおいし（　）です。", choices: ["みたい", "そう", "よう", "らしい"], answer: 1, en: "This cake looks delicious." },
      { q: "あのレストランは（　）そうですね。", choices: ["よく", "よ", "よさ", "いさ"], answer: 2, en: "That restaurant looks good." },
    ],
  },
  {
    id: "g-n4-15", level: "N4", title: "〜そうだ (hearsay)", meaning: "I hear that ~",
    form: "Plain form + そうです",
    explain: [
      "Plain form + そうです = 'I heard that…'. It passes on information from someone else.",
      "Give the source with 〜によると (according to ~).",
      "Compare: ふりそうです (looks like rain) vs ふるそうです (I hear it will rain).",
    ],
    examples: [
      { jp: "天気予報によると、明日は雨が降るそうです。", kana: "てんきよほうによると、あしたはあめがふるそうです。", en: "According to the weather forecast, it will rain tomorrow." },
      { jp: "田中さんは来月結婚するそうです。", kana: "たなかさんはらいげつけっこんするそうです。", en: "I hear Mr. Tanaka is getting married next month." },
      { jp: "あの店のラーメンはおいしいそうです。", kana: "あのみせのラーメンはおいしいそうです。", en: "I hear the ramen at that shop is delicious." },
    ],
    quiz: [
      { q: "たなかさんはらいげつけっこん（　）そうです。", choices: ["し", "して", "すれ", "する"], answer: 3, en: "I hear Mr. Tanaka is getting married next month." },
      { q: "あのみせのラーメンは（　）そうです。", choices: ["おいし", "おいしい", "おいしく", "おいしさ"], answer: 1, en: "I hear the ramen at that shop is delicious." },
    ],
  },
  {
    id: "g-n4-16", level: "N4", title: "〜ようだ・〜みたいだ", meaning: "it seems ~ / like ~",
    form: "Plain form + ようです (Noun の / な-adj な + ようです) · Plain form + みたいです (Noun / な-adj + みたい)",
    explain: [
      "ようです = 'it seems' based on what you notice. みたいです means the same but is more casual.",
      "Before ようです, nouns take の and な-adjectives take な: やすみのようです. Before みたい, nothing is added: やすみみたい.",
      "Both also mean 'like / similar to': ゆめの ようです / ゆめみたいです (it's like a dream).",
    ],
    examples: [
      { jp: "だれもいないようです。", kana: "だれもいないようです。", en: "It seems nobody is here." },
      { jp: "外は寒いみたいです。", kana: "そとはさむいみたいです。", en: "It seems cold outside." },
      { jp: "田中さんは今日休みのようです。", kana: "たなかさんはきょうやすみのようです。", en: "It seems Mr. Tanaka is off today." },
    ],
    quiz: [
      { q: "たなかさんはきょうやすみ（　）ようです。", choices: ["な", "だ", "の", "が"], answer: 2, en: "It seems Mr. Tanaka is off today." },
      { q: "まるでゆめ（　）です。", choices: ["のみたい", "みたい", "なみたい", "だみたい"], answer: 1, en: "It's just like a dream." },
    ],
  },
  {
    id: "g-n4-17", level: "N4", title: "あげる・くれる・もらう", meaning: "give / give (to me) / receive",
    form: "A は B に Noun を あげる · A が わたしに Noun を くれる · わたしは A に Noun を もらう",
    explain: [
      "あげる = give, from me (or someone) outward to another person.",
      "くれる = someone gives to me or to my family / group.",
      "もらう = receive. The giver is marked with に (or から).",
    ],
    examples: [
      { jp: "私は友だちに本をあげました。", kana: "わたしはともだちにほんをあげました。", en: "I gave my friend a book." },
      { jp: "母が私にセーターをくれました。", kana: "ははがわたしにセーターをくれました。", en: "My mother gave me a sweater." },
      { jp: "私は先生に辞書をもらいました。", kana: "わたしはせんせいにじしょをもらいました。", en: "I got a dictionary from my teacher." },
    ],
    notes: "Never say 'someone あげました to me'. When the receiver is you, it must be くれました.",
    quiz: [
      { q: "ははがわたしにセーターを（　）。", choices: ["あげました", "くれました", "もらいました", "やりました"], answer: 1, en: "My mother gave me a sweater." },
      { q: "わたしはせんせい（　）じしょをもらいました。", choices: ["を", "が", "に", "へ"], answer: 2, en: "I got a dictionary from my teacher." },
    ],
  },
  {
    id: "g-n4-18", level: "N4", title: "〜てあげる・〜てくれる・〜てもらう", meaning: "do ~ for someone / someone does ~ for me",
    form: "Verb て-form + あげる / くれる / もらう",
    explain: [
      "Add あげる / くれる / もらう to a て-form to show who did a favour for whom.",
      "てくれる = someone did it for me (I'm grateful). てもらう = I had someone do it for me (doer marked with に).",
      "てあげる = I did it for someone.",
    ],
    examples: [
      { jp: "私は妹に宿題を教えてあげました。", kana: "わたしはいもうとにしゅくだいをおしえてあげました。", en: "I helped my little sister with her homework." },
      { jp: "友だちが駅まで送ってくれました。", kana: "ともだちがえきまでおくってくれました。", en: "My friend took me to the station." },
      { jp: "田中さんに写真を撮ってもらいました。", kana: "たなかさんにしゃしんをとってもらいました。", en: "I had Mr. Tanaka take a photo for me." },
    ],
    notes: "Saying てあげる to a senior person can sound condescending. Offer with 〜ましょうか instead.",
    quiz: [
      { q: "ともだちがえきまでおくって（　）。", choices: ["あげました", "くれました", "もらいました", "おきました"], answer: 1, en: "My friend took me to the station." },
      { q: "わたしはたなかさん（　）しゃしんをとってもらいました。", choices: ["が", "を", "で", "に"], answer: 3, en: "I had Mr. Tanaka take a photo for me." },
    ],
  },
  {
    id: "g-n4-19", level: "N4", title: "Passive (〜られる)", meaning: "be ~ed (by someone)",
    form: "u-verbs: last u→a + れる · る-verbs: drop る + られる · する→される, くる→こられる",
    explain: [
      "u-verbs: 'a' sound + れる: よむ→よまれる, いう→いわれる. る-verbs: drop る + られる: ほめる→ほめられる.",
      "The person who did the action is marked with に.",
      "Japanese also uses the passive when something annoying happens to you: おとうとに ケーキを たべられた (my brother ate my cake, and I'm upset).",
    ],
    examples: [
      { jp: "私は先生にほめられました。", kana: "わたしはせんせいにほめられました。", en: "I was praised by the teacher." },
      { jp: "弟にケーキを食べられました。", kana: "おとうとにケーキをたべられました。", en: "My little brother ate my cake (on me)." },
      { jp: "この本は多くの人に読まれています。", kana: "このほんはおおくのひとによまれています。", en: "This book is read by many people." },
    ],
    notes: "For る-verbs, the passive looks the same as the potential (たべられる). Context tells you which.",
    quiz: [
      { q: "わたしはせんせい（　）ほめられました。", choices: ["を", "が", "に", "で"], answer: 2, en: "I was praised by the teacher." },
      { q: "でんしゃでだれかにあしを（　）。", choices: ["ふみました", "ふまれました", "ふませました", "ふめました"], answer: 1, en: "Someone stepped on my foot on the train." },
    ],
  },
  {
    id: "g-n4-20", level: "N4", title: "Causative (〜させる)", meaning: "make / let someone ~",
    form: "u-verbs: last u→a + せる · る-verbs: drop る + させる · する→させる, くる→こさせる",
    explain: [
      "u-verbs: 'a' sound + せる: いく→いかせる, まつ→またせる. る-verbs: drop る + させる: たべる→たべさせる.",
      "It means 'make someone do' or 'let someone do'. The person made to act is marked with に (or を if the verb has no object).",
      "〜させてください = please let me ~.",
    ],
    examples: [
      { jp: "母は弟に野菜を食べさせました。", kana: "はははおとうとにやさいをたべさせました。", en: "My mother made my little brother eat vegetables." },
      { jp: "先生は学生を立たせました。", kana: "せんせいはがくせいをたたせました。", en: "The teacher made the student stand up." },
      { jp: "少し休ませてください。", kana: "すこしやすませてください。", en: "Please let me rest a little." },
    ],
    quiz: [
      { q: "はははおとうとにやさいを（　）。", choices: ["たべられました", "たべました", "たべさせられました", "たべさせました"], answer: 3, en: "My mother made my little brother eat vegetables." },
      { q: "すこし（　）ください。", choices: ["やすさせて", "やすませて", "やすまれて", "やすみて"], answer: 1, en: "Please let me rest a little." },
    ],
  },
  {
    id: "g-n4-21", level: "N4", title: "〜ながら", meaning: "while doing ~",
    form: "Verb stem + ながら",
    explain: [
      "Verb stem (the ます-form without ます) + ながら = while doing.",
      "Both actions are done by the same person. The main action goes at the end.",
    ],
    examples: [
      { jp: "音楽を聞きながら勉強します。", kana: "おんがくをききながらべんきょうします。", en: "I study while listening to music." },
      { jp: "歩きながら電話で話さないでください。", kana: "あるきながらでんわではなさないでください。", en: "Please don't talk on the phone while walking." },
      { jp: "コーヒーを飲みながら話しましょう。", kana: "コーヒーをのみながらはなしましょう。", en: "Let's talk over coffee." },
    ],
    quiz: [
      { q: "おんがくを（　）ながらべんきょうします。", choices: ["きく", "きいて", "きき", "きか"], answer: 2, en: "I study while listening to music." },
      { q: "コーヒーをのみ（　）はなしましょう。", choices: ["ながら", "たり", "たい", "そう"], answer: 0, en: "Let's talk over coffee." },
    ],
  },
  {
    id: "g-n4-22", level: "N4", title: "〜のに", meaning: "even though ~ (surprise, regret)",
    form: "Plain form + のに (Noun / な-adj + なのに)",
    explain: [
      "のに = 'even though', with a feeling of surprise, disappointment or complaint.",
      "Nouns and な-adjectives take な: にちようびなのに.",
    ],
    examples: [
      { jp: "たくさん勉強したのに、テストに落ちました。", kana: "たくさんべんきょうしたのに、テストにおちました。", en: "Even though I studied a lot, I failed the test." },
      { jp: "日曜日なのに、会社へ行かなければなりません。", kana: "にちようびなのに、かいしゃへいかなければなりません。", en: "Even though it's Sunday, I have to go to work." },
      { jp: "薬を飲んだのに、まだ頭が痛いです。", kana: "くすりをのんだのに、まだあたまがいたいです。", en: "Even though I took medicine, my head still hurts." },
    ],
    quiz: [
      { q: "たくさんべんきょうした（　）、テストにおちました。", choices: ["ので", "のに", "から", "ために"], answer: 1, en: "Even though I studied a lot, I failed the test." },
      { q: "にちようび（　）、かいしゃへいかなければなりません。", choices: ["のに", "ののに", "でのに", "なのに"], answer: 3, en: "Even though it's Sunday, I have to go to work." },
    ],
  },
  {
    id: "g-n4-23", level: "N4", title: "〜ので", meaning: "because / since ~ (soft)",
    form: "Plain form + ので (Noun / な-adj + なので)",
    explain: [
      "ので = 'because', like から, but softer and more polite. It is good for explaining reasons and excuses.",
      "Nouns and な-adjectives take な: やすみなので.",
    ],
    examples: [
      { jp: "雨が降っているので、タクシーで行きます。", kana: "あめがふっているので、タクシーでいきます。", en: "Since it's raining, I'll go by taxi." },
      { jp: "今日は熱があるので、休みます。", kana: "きょうはねつがあるので、やすみます。", en: "I have a fever today, so I'll take the day off." },
      { jp: "明日は休みなので、ゆっくり寝ます。", kana: "あしたはやすみなので、ゆっくりねます。", en: "Tomorrow is a day off, so I'll sleep in." },
    ],
    quiz: [
      { q: "あしたはやすみ（　）ので、ゆっくりねます。", choices: ["だ", "の", "な", "に"], answer: 2, en: "Tomorrow is a day off, so I'll sleep in." },
      { q: "ねつがある（　）、やすみます。", choices: ["のに", "ので", "けど", "が"], answer: 1, en: "I have a fever, so I'll take the day off." },
    ],
  },
  {
    id: "g-n4-24", level: "N4", title: "〜し、〜し", meaning: "and also ~ (listing reasons)",
    form: "Plain form + し、Plain form + し、…",
    explain: [
      "し lists several reasons or points: 'it's cheap, and it's tasty, so…'.",
      "Nouns and な-adjectives take だ: あめだし.",
      "Often used with も: あたまも いいし (smart too).",
    ],
    examples: [
      { jp: "この店は安いし、おいしいし、よく来ます。", kana: "このみせはやすいし、おいしいし、よくきます。", en: "This shop is cheap and the food is good, so I come here often." },
      { jp: "今日は雨だし、寒いし、出かけたくないです。", kana: "きょうはあめだし、さむいし、でかけたくないです。", en: "It's raining and cold today, so I don't want to go out." },
      { jp: "彼は頭もいいし、やさしいし、人気があります。", kana: "かれはあたまもいいし、やさしいし、にんきがあります。", en: "He's smart and kind, so he's popular." },
    ],
    quiz: [
      { q: "このみせはやすい（　）、おいしいし、よくきます。", choices: ["のに", "ても", "が", "し"], answer: 3, en: "This shop is cheap and tasty, so I come here often." },
      { q: "きょうはあめ（　）し、さむいし、でかけたくないです。", choices: ["だ", "な", "の", "で"], answer: 0, en: "It's raining and cold today, so I don't want to go out." },
    ],
  },
  {
    id: "g-n4-25", level: "N4", title: "〜ために", meaning: "in order to ~ / for ~",
    form: "Verb (dictionary) + ために / Noun の ために",
    explain: [
      "Dictionary form + ために = in order to (a goal you control).",
      "Noun + の ために = for the sake of: かぞくの ために (for my family).",
    ],
    examples: [
      { jp: "日本で働くために、日本語を勉強しています。", kana: "にほんではたらくために、にほんごをべんきょうしています。", en: "I'm studying Japanese in order to work in Japan." },
      { jp: "家族のために、毎日働いています。", kana: "かぞくのために、まいにちはたらいています。", en: "I work every day for my family." },
      { jp: "健康のために、毎朝走っています。", kana: "けんこうのために、まいあさはしっています。", en: "I run every morning for my health." },
    ],
    quiz: [
      { q: "かぞく（　）ために、はたらいています。", choices: ["な", "の", "に", "を"], answer: 1, en: "I work for my family." },
      { q: "にほんで（　）ために、にほんごをべんきょうしています。", choices: ["はたらいて", "はたらき", "はたらく", "はたらいた"], answer: 2, en: "I'm studying Japanese in order to work in Japan." },
    ],
  },
  {
    id: "g-n4-26", level: "N4", title: "〜なければなりません", meaning: "must / have to ~",
    form: "Verb ない-form (drop い) + ければなりません",
    explain: [
      "Take the ない-form, drop い, add ければ なりません: いかない → いかなければ なりません.",
      "Literally 'if I don't, it won't do'. ならない / いけない at the end also work.",
      "Casual speech shortens it to なきゃ or なくちゃ: かえらなきゃ.",
    ],
    examples: [
      { jp: "明日は早く起きなければなりません。", kana: "あしたははやくおきなければなりません。", en: "I have to get up early tomorrow." },
      { jp: "薬を飲まなければなりません。", kana: "くすりをのまなければなりません。", en: "I have to take my medicine." },
      { jp: "もう帰らなきゃ。", kana: "もうかえらなきゃ。", en: "I have to go home now." },
    ],
    quiz: [
      { q: "あしたははやくおき（　）なりません。", choices: ["なくて", "ては", "なければ", "ないで"], answer: 2, en: "I have to get up early tomorrow." },
      { q: "くすりを（　）なければなりません。", choices: ["のま", "のみ", "のむ", "のめ"], answer: 0, en: "I have to take my medicine." },
    ],
  },
  {
    id: "g-n4-27", level: "N4", title: "〜なくてもいいです", meaning: "don't have to ~",
    form: "Verb ない-form (drop い) + くてもいいです",
    explain: [
      "Take the ない-form, drop い, add くても いいです: こない → こなくても いいです.",
      "It means 'it's fine even if you don't' — you don't have to.",
      "It is the opposite of なければなりません.",
    ],
    examples: [
      { jp: "明日は来なくてもいいです。", kana: "あしたはこなくてもいいです。", en: "You don't have to come tomorrow." },
      { jp: "くつをぬがなくてもいいですよ。", kana: "くつをぬがなくてもいいですよ。", en: "You don't have to take off your shoes." },
      { jp: "全部食べなくてもいいです。", kana: "ぜんぶたべなくてもいいです。", en: "You don't have to eat it all." },
    ],
    quiz: [
      { q: "あしたは（　）もいいです。", choices: ["きなくて", "こなくて", "こなければ", "くなくて"], answer: 1, en: "You don't have to come tomorrow." },
      { q: "ぜんぶたべなくても（　）です。", choices: ["いけない", "だめ", "ない", "いい"], answer: 3, en: "You don't have to eat it all." },
    ],
  },
];
