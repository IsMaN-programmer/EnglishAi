// ─── Алфавит (все 26 букв по порядку) ────────────────────────────────────────
export const alphabet = [
  { letter: "Aa", transcription: "/eɪ/", example: "name", audioText: "A, name" },
  { letter: "Bb", transcription: "/biː/", example: "book", audioText: "B, book" },
  { letter: "Cc", transcription: "/siː/", example: "cat", audioText: "C, cat" },
  { letter: "Dd", transcription: "/diː/", example: "dog", audioText: "D, dog" },
  { letter: "Ee", transcription: "/iː/", example: "even", audioText: "E, even" },
  { letter: "Ff", transcription: "/ef/", example: "fish", audioText: "F, fish" },
  { letter: "Gg", transcription: "/dʒiː/", example: "go", audioText: "G, go" },
  { letter: "Hh", transcription: "/eɪtʃ/", example: "hat", audioText: "H, hat" },
  { letter: "Ii", transcription: "/aɪ/", example: "ice", audioText: "I, ice" },
  { letter: "Jj", transcription: "/dʒeɪ/", example: "jam", audioText: "J, jam" },
  { letter: "Kk", transcription: "/keɪ/", example: "key", audioText: "K, key" },
  { letter: "Ll", transcription: "/el/", example: "lamp", audioText: "L, lamp" },
  { letter: "Mm", transcription: "/em/", example: "map", audioText: "M, map" },
  { letter: "Nn", transcription: "/en/", example: "net", audioText: "N, net" },
  { letter: "Oo", transcription: "/əʊ/", example: "open", audioText: "O, open" },
  { letter: "Pp", transcription: "/piː/", example: "pen", audioText: "P, pen" },
  { letter: "Qq", transcription: "/kjuː/", example: "queen", audioText: "Q, queen" },
  { letter: "Rr", transcription: "/ɑː/", example: "red", audioText: "R, red" },
  { letter: "Ss", transcription: "/es/", example: "sun", audioText: "S, sun" },
  { letter: "Tt", transcription: "/tiː/", example: "top", audioText: "T, top" },
  { letter: "Uu", transcription: "/juː/", example: "use", audioText: "U, use" },
  { letter: "Vv", transcription: "/viː/", example: "van", audioText: "V, van" },
  { letter: "Ww", transcription: "/ˈdʌbljuː/", example: "way", audioText: "W, way" },
  { letter: "Xx", transcription: "/eks/", example: "box", audioText: "X, box" },
  { letter: "Yy", transcription: "/waɪ/", example: "yes", audioText: "Y, yes" },
  { letter: "Zz", transcription: "/zed/", example: "zoo", audioText: "Z, zoo" },
];

// ─── Звуки (полный набор IPA) ─────────────────────────────────────────────────
export const sounds = {
  vowels: [
    // Монофтонги долгие
    { symbol: "/iː/",  word: "see",   rule: "Долгий передний — ee, ea, ie", audioText: "see" },
    { symbol: "/ɑː/",  word: "car",   rule: "Долгий задний — ar, a+r", audioText: "car" },
    { symbol: "/ɔː/",  word: "door",  rule: "Долгий округлённый — or, oor, aw", audioText: "door" },
    { symbol: "/uː/",  word: "food",  rule: "Долгий задний огублённый — oo, ue, ew", audioText: "food" },
    { symbol: "/ɜː/",  word: "bird",  rule: "Долгий средний — ir, er, ur", audioText: "bird" },
    // Монофтонги краткие
    { symbol: "/ɪ/",   word: "sit",   rule: "Краткий передний — i в закрытом слоге", audioText: "sit" },
    { symbol: "/e/",   word: "pen",   rule: "Краткий передний — e в закрытом слоге", audioText: "pen" },
    { symbol: "/æ/",   word: "cat",   rule: "Широкий звук — a в закрытом слоге", audioText: "cat" },
    { symbol: "/ʌ/",   word: "cup",   rule: "Краткий центральный — u, o в закрытом слоге", audioText: "cup" },
    { symbol: "/ɒ/",   word: "hot",   rule: "Краткий задний — o в закрытом слоге (брит.)", audioText: "hot" },
    { symbol: "/ʊ/",   word: "book",  rule: "Краткий задний огублённый — oo, u", audioText: "book" },
    { symbol: "/ə/",   word: "about", rule: "Шва — безударный гласный", audioText: "about" },
    // Дифтонги
    { symbol: "/eɪ/",  word: "name",  rule: "Дифтонг — a+e, ay, ai", audioText: "name" },
    { symbol: "/aɪ/",  word: "time",  rule: "Дифтонг — i+e, igh, y", audioText: "time" },
    { symbol: "/ɔɪ/",  word: "boy",   rule: "Дифтонг — oy, oi", audioText: "boy" },
    { symbol: "/əʊ/",  word: "home",  rule: "Дифтонг — o+e, ow, oa", audioText: "home" },
    { symbol: "/aʊ/",  word: "now",   rule: "Дифтонг — ow, ou", audioText: "now" },
    { symbol: "/ɪə/",  word: "here",  rule: "Дифтонг — ear, eer, ere", audioText: "here" },
    { symbol: "/eə/",  word: "hair",  rule: "Дифтонг — are, air, ear", audioText: "hair" },
    { symbol: "/ʊə/",  word: "tour",  rule: "Дифтонг — ure, our", audioText: "tour" },
  ],
  consonants: [
    // Взрывные
    { symbol: "/p/",  word: "pen",   rule: "Взрывной глухой губно-губной", audioText: "pen" },
    { symbol: "/b/",  word: "back",  rule: "Взрывной звонкий губно-губной", audioText: "back" },
    { symbol: "/t/",  word: "top",   rule: "Взрывной глухой переднеязычный", audioText: "top" },
    { symbol: "/d/",  word: "dog",   rule: "Взрывной звонкий переднеязычный", audioText: "dog" },
    { symbol: "/k/",  word: "cat",   rule: "Взрывной глухой заднеязычный", audioText: "cat" },
    { symbol: "/g/",  word: "go",    rule: "Взрывной звонкий заднеязычный", audioText: "go" },
    // Аффрикаты
    { symbol: "/tʃ/", word: "chip",  rule: "Аффриката глухая — ch, tch", audioText: "chip" },
    { symbol: "/dʒ/", word: "jump",  rule: "Аффриката звонкая — j, ge, dge", audioText: "jump" },
    // Фрикативные
    { symbol: "/f/",  word: "fish",  rule: "Щелевой глухой губно-зубной", audioText: "fish" },
    { symbol: "/v/",  word: "van",   rule: "Щелевой звонкий губно-зубной", audioText: "van" },
    { symbol: "/θ/",  word: "think", rule: "Межзубный глухой — th в think, thin", audioText: "think" },
    { symbol: "/ð/",  word: "this",  rule: "Межзубный звонкий — th в this, the", audioText: "this" },
    { symbol: "/s/",  word: "sun",   rule: "Щелевой глухой переднеязычный", audioText: "sun" },
    { symbol: "/z/",  word: "zoo",   rule: "Щелевой звонкий переднеязычный", audioText: "zoo" },
    { symbol: "/ʃ/",  word: "ship",  rule: "Мягкий шипящий глухой — sh, ti, ci", audioText: "ship" },
    { symbol: "/ʒ/",  word: "vision",rule: "Мягкий шипящий звонкий — si, ge, s", audioText: "vision" },
    { symbol: "/h/",  word: "hat",   rule: "Гортанный щелевой — h", audioText: "hat" },
    // Носовые
    { symbol: "/m/",  word: "map",   rule: "Носовой губно-губной", audioText: "map" },
    { symbol: "/n/",  word: "net",   rule: "Носовой переднеязычный", audioText: "net" },
    { symbol: "/ŋ/",  word: "sing",  rule: "Носовой заднеязычный — ng, nk", audioText: "sing" },
    // Боковые и дрожащие
    { symbol: "/l/",  word: "lamp",  rule: "Боковой переднеязычный", audioText: "lamp" },
    { symbol: "/r/",  word: "red",   rule: "Аппроксимант — r (английский, без вибрации)", audioText: "red" },
    // Аппроксиманты
    { symbol: "/w/",  word: "way",   rule: "Лабиовелярный аппроксимант — w, wh", audioText: "way" },
    { symbol: "/j/",  word: "yes",   rule: "Палатальный аппроксимант — y, u в 'use'", audioText: "yes" },
  ],
};

// ─── Правила чтения букв ──────────────────────────────────────────────────────
export const letterRules = {
  vowels: [
    {
      letter: "Aa",
      rows: [
        { rule: "Открытый слог", transcription: "/eɪ/", words: ["name", "cake", "late", "fate"] },
        { rule: "Закрытый слог", transcription: "/æ/",  words: ["cat", "map", "plan", "hat"] },
        { rule: "Перед r",       transcription: "/ɑː/", words: ["car", "park", "start", "hard"] },
        { rule: "Перед ll / lm", transcription: "/ɔː/", words: ["all", "ball", "call", "walk"] },
        { rule: "wa-",           transcription: "/ɒ/",  words: ["want", "wash", "watch"] },
      ],
    },
    {
      letter: "Ee",
      rows: [
        { rule: "Открытый слог", transcription: "/iː/", words: ["he", "me", "even", "scene"] },
        { rule: "Закрытый слог", transcription: "/e/",  words: ["pen", "red", "desk", "best"] },
        { rule: "Перед r",       transcription: "/ɜː/", words: ["her", "verb", "serve"] },
        { rule: "Безударная",    transcription: "/ə/",  words: ["open", "garden", "system"] },
      ],
    },
    {
      letter: "Ii",
      rows: [
        { rule: "Открытый слог", transcription: "/aɪ/", words: ["time", "fine", "bike", "kite"] },
        { rule: "Закрытый слог", transcription: "/ɪ/",  words: ["sit", "big", "fish", "win"] },
        { rule: "Перед r",       transcription: "/ɜː/", words: ["bird", "girl", "first"] },
      ],
    },
    {
      letter: "Oo",
      rows: [
        { rule: "Открытый слог", transcription: "/əʊ/", words: ["home", "note", "stone", "open"] },
        { rule: "Закрытый слог", transcription: "/ɒ/",  words: ["hot", "box", "top", "dog"] },
        { rule: "Перед r",       transcription: "/ɔː/", words: ["for", "born", "sort", "door"] },
        { rule: "oo — долгое",   transcription: "/uː/", words: ["food", "moon", "soon", "pool"] },
        { rule: "oo — краткое",  transcription: "/ʊ/",  words: ["book", "cook", "look", "good"] },
        { rule: "ou / ow",       transcription: "/aʊ/", words: ["out", "now", "town", "sound"] },
        { rule: "oy / oi",       transcription: "/ɔɪ/", words: ["boy", "toy", "oil", "join"] },
      ],
    },
    {
      letter: "Uu",
      rows: [
        { rule: "Открытый слог", transcription: "/juː/", words: ["use", "cute", "tune", "huge"] },
        { rule: "Закрытый слог", transcription: "/ʌ/",   words: ["cup", "bus", "sun", "run"] },
        { rule: "Перед r",       transcription: "/ɜː/",  words: ["burn", "turn", "hurt", "fur"] },
        { rule: "Перед ll",      transcription: "/ʊ/",   words: ["bull", "full", "pull", "push"] },
      ],
    },
  ],
  consonants: [
    {
      letter: "Cc",
      rows: [
        { rule: "Перед e, i, y", transcription: "/s/", words: ["city", "cent", "cycle", "peace"] },
        { rule: "Перед a, o, u", transcription: "/k/", words: ["cat", "coat", "cup", "class"] },
        { rule: "ch",            transcription: "/tʃ/",words: ["chip", "church", "chair", "much"] },
        { rule: "ch (греч.)",    transcription: "/k/", words: ["school", "chorus", "echo", "character"] },
      ],
    },
    {
      letter: "Gg",
      rows: [
        { rule: "Перед e, i, y", transcription: "/dʒ/", words: ["giant", "gem", "gym", "age"] },
        { rule: "Перед a, o, u", transcription: "/g/",  words: ["game", "go", "gum", "flag"] },
        { rule: "gh (нем.)",     transcription: "—",    words: ["night", "light", "right", "daughter"] },
      ],
    },
    {
      letter: "Ss",
      rows: [
        { rule: "Начало слова",  transcription: "/s/", words: ["sun", "sea", "soft", "sky"] },
        { rule: "Между гласными",transcription: "/z/", words: ["rose", "nose", "please", "music"] },
        { rule: "sh",            transcription: "/ʃ/", words: ["ship", "shop", "show", "fish"] },
        { rule: "si / su",       transcription: "/ʒ/", words: ["vision", "measure", "treasure"] },
      ],
    },
    {
      letter: "Tt",
      rows: [
        { rule: "Обычно",        transcription: "/t/",  words: ["top", "ten", "test", "stop"] },
        { rule: "th — глухое",   transcription: "/θ/",  words: ["think", "thin", "bath", "path"] },
        { rule: "th — звонкое",  transcription: "/ð/",  words: ["this", "the", "that", "mother"] },
        { rule: "ti / tu",       transcription: "/ʃ/",  words: ["nation", "station", "picture"] },
      ],
    },
    {
      letter: "Ww",
      rows: [
        { rule: "Обычно",        transcription: "/w/",  words: ["way", "win", "work", "swim"] },
        { rule: "wh-",           transcription: "/w/",  words: ["what", "when", "where", "while"] },
        { rule: "wr- (нем.)",    transcription: "— r",  words: ["write", "wrong", "wrap", "wrist"] },
      ],
    },
    {
      letter: "Xx",
      rows: [
        { rule: "В конце / середине", transcription: "/ks/", words: ["box", "fox", "mix", "extra"] },
        { rule: "Перед гласной",      transcription: "/gz/", words: ["exam", "exact", "example"] },
        { rule: "В начале слова",      transcription: "/z/",  words: ["xylophone", "xenon"] },
      ],
    },
    {
      letter: "Yy",
      rows: [
        { rule: "Начало слова (согл.)",  transcription: "/j/",  words: ["yes", "yet", "year", "yellow"] },
        { rule: "Конец слова (краткое)", transcription: "/ɪ/",  words: ["happy", "funny", "city", "baby"] },
        { rule: "Конец слова (долгое)",  transcription: "/aɪ/", words: ["fly", "sky", "dry", "my"] },
      ],
    },
  ],
};

// ─── Тесты ────────────────────────────────────────────────────────────────────
export const practiceTests = [
  { type: "Звук → транскрипция", prompt: "Прослушайте звук: think", audioText: "think", question: "Какая транскрипция у первого звука?", answers: ["/s/", "/t/", "/θ/", "/ð/"], correct: "/θ/" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /ʃ/", audioText: "ship", question: "Какой вариант соответствует /ʃ/?", answers: ["ship", "sing", "thin", "this"], correct: "ship" },
  { type: "Слово → транскрипция", prompt: "Слово: table", audioText: "table", question: "Выберите верную транскрипцию", answers: ["/ˈteɪbl/", "/ˈtæbl/", "/ˈtɑːbl/", "/ˈtʃeɪbl/"], correct: "/ˈteɪbl/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /raʊnd ˈteɪbl/", audioText: "round table", question: "Выберите правильное словосочетание", answers: ["wooden house", "round table", "red apple", "wide road"], correct: "round table" },
  { type: "Звук → транскрипция", prompt: "Прослушайте звук: ship", audioText: "ship", question: "Какая транскрипция у первого звука?", answers: ["/s/", "/ʃ/", "/tʃ/", "/z/"], correct: "/ʃ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте звук: this", audioText: "this", question: "Какой звук стоит первым?", answers: ["/t/", "/s/", "/ð/", "/θ/"], correct: "/ð/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте звук: bird", audioText: "bird", question: "Какой гласный звук в слове?", answers: ["/ɪ/", "/ɜː/", "/aɪ/", "/iː/"], correct: "/ɜː/" },
  { type: "Слово → транскрипция", prompt: "Слово: school", audioText: "school", question: "Выберите верную транскрипцию", answers: ["/skuːl/", "/ʃuːl/", "/skɒl/", "/stʃuːl/"], correct: "/skuːl/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈpɪktʃə/", audioText: "picture", question: "Какое слово соответствует?", answers: ["pitcher", "picture", "pizza", "picker"], correct: "picture" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /θɪŋk/", audioText: "think", question: "Какое слово соответствует?", answers: ["sink", "thing", "think", "drink"], correct: "think" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: name", audioText: "name", question: "Какой гласный звук в слове name?", answers: ["/æ/", "/eɪ/", "/aɪ/", "/e/"], correct: "/eɪ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: cat", audioText: "cat", question: "Какой гласный звук в слове cat?", answers: ["/æ/", "/eɪ/", "/ɑː/", "/e/"], correct: "/æ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: see", audioText: "see", question: "Какой гласный звук в слове see?", answers: ["/ɪ/", "/iː/", "/e/", "/eɪ/"], correct: "/iː/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: food", audioText: "food", question: "Какой гласный звук в слове food?", answers: ["/ʊ/", "/uː/", "/ɒ/", "/ɔː/"], correct: "/uː/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: book", audioText: "book", question: "Какой гласный звук в слове book?", answers: ["/uː/", "/ʊ/", "/ɒ/", "/ɔː/"], correct: "/ʊ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: cup", audioText: "cup", question: "Какой гласный звук в слове cup?", answers: ["/ʌ/", "/æ/", "/ɑː/", "/ʊ/"], correct: "/ʌ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: car", audioText: "car", question: "Какой гласный звук в слове car?", answers: ["/æ/", "/ɑː/", "/eɪ/", "/ɔː/"], correct: "/ɑː/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: door", audioText: "door", question: "Какой гласный звук в слове door?", answers: ["/ɒ/", "/ɔː/", "/uː/", "/ʊ/"], correct: "/ɔː/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: boy", audioText: "boy", question: "Какой дифтонг в слове boy?", answers: ["/aɪ/", "/ɔɪ/", "/eɪ/", "/aʊ/"], correct: "/ɔɪ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: time", audioText: "time", question: "Какой дифтонг в слове time?", answers: ["/eɪ/", "/aɪ/", "/ɔɪ/", "/aʊ/"], correct: "/aɪ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: now", audioText: "now", question: "Какой дифтонг в слове now?", answers: ["/əʊ/", "/aʊ/", "/eɪ/", "/ɔɪ/"], correct: "/aʊ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: home", audioText: "home", question: "Какой дифтонг в слове home?", answers: ["/əʊ/", "/aʊ/", "/eɪ/", "/ɔɪ/"], correct: "/əʊ/" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /tʃ/", audioText: "chip", question: "Какой вариант соответствует /tʃ/?", answers: ["chip", "ship", "tip", "zip"], correct: "chip" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /dʒ/", audioText: "jump", question: "Какой вариант соответствует /dʒ/?", answers: ["dump", "jump", "bump", "pump"], correct: "jump" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /ŋ/", audioText: "sing", question: "Какой вариант соответствует /ŋ/?", answers: ["sin", "sing", "thing", "thin"], correct: "sing" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /ʒ/", audioText: "vision", question: "Какой вариант соответствует /ʒ/?", answers: ["vision", "fishing", "missing", "wishing"], correct: "vision" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /w/", audioText: "way", question: "Какой вариант соответствует /w/?", answers: ["ray", "way", "say", "day"], correct: "way" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /j/", audioText: "yes", question: "Какой вариант соответствует /j/?", answers: ["yes", "less", "mess", "guess"], correct: "yes" },
  { type: "Слово → транскрипция", prompt: "Слово: beautiful", audioText: "beautiful", question: "Выберите верную транскрипцию", answers: ["/ˈbjuːtɪfl/", "/ˈbiːtɪfl/", "/ˈbɒtɪfl/", "/ˈbuːtɪfl/"], correct: "/ˈbjuːtɪfl/" },
  { type: "Слово → транскрипция", prompt: "Слово: computer", audioText: "computer", question: "Выберите верную транскрипцию", answers: ["/kəmˈpjuːtə/", "/ˈkɒmpjuːtə/", "/kɒmˈpuːtə/", "/kəmˈpɒtə/"], correct: "/kəmˈpjuːtə/" },
  { type: "Слово → транскрипция", prompt: "Слово: water", audioText: "water", question: "Выберите верную транскрипцию", answers: ["/ˈwɔːtə/", "/ˈwætə/", "/ˈwɒtə/", "/ˈwiːtə/"], correct: "/ˈwɔːtə/" },
  { type: "Слово → транскрипция", prompt: "Слово: about", audioText: "about", question: "Выберите верную транскрипцию", answers: ["/əˈbaʊt/", "/ˈæbaʊt/", "/əˈbuːt/", "/ˈeɪbaʊt/"], correct: "/əˈbaʊt/" },
  { type: "Слово → транскрипция", prompt: "Слово: pronunciation", audioText: "pronunciation", question: "Выберите верную транскрипцию", answers: ["/prəˌnʌnsiˈeɪʃn/", "/ˌprɒnʌnˈsiːʃn/", "/prəˌnuːnsiˈeɪʃn/", "/ˌprɒnəˈseɪʃn/"], correct: "/prəˌnʌnsiˈeɪʃn/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈæpl/", audioText: "apple", question: "Какое слово соответствует?", answers: ["apple", "ample", "ankle", "angle"], correct: "apple" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈelɪfənt/", audioText: "elephant", question: "Какое слово соответствует?", answers: ["elegant", "elephant", "element", "elevator"], correct: "elephant" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈtʃɒklət/", audioText: "chocolate", question: "Какое слово соответствует?", answers: ["chicken", "chocolate", "chapter", "children"], correct: "chocolate" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈmʌnɪ/", audioText: "money", question: "Какое слово соответствует?", answers: ["monkey", "money", "honey", "funny"], correct: "money" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈkʌmftəbl/", audioText: "comfortable", question: "Какое слово соответствует?", answers: ["comfortable", "comparable", "compatible", "considerable"], correct: "comfortable" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: fish", audioText: "fish", question: "Какой первый согласный звук?", answers: ["/f/", "/v/", "/θ/", "/s/"], correct: "/f/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: van", audioText: "van", question: "Какой первый согласный звук?", answers: ["/f/", "/v/", "/w/", "/b/"], correct: "/v/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: zoo", audioText: "zoo", question: "Какой первый звук?", answers: ["/s/", "/z/", "/ʃ/", "/ʒ/"], correct: "/z/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: church", audioText: "church", question: "Какой первый звук?", answers: ["/k/", "/ʃ/", "/tʃ/", "/dʒ/"], correct: "/tʃ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: gem", audioText: "gem", question: "Какой первый звук?", answers: ["/g/", "/dʒ/", "/tʃ/", "/k/"], correct: "/dʒ/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: here", audioText: "here", question: "Какой дифтонг в слове here?", answers: ["/eə/", "/ɪə/", "/ʊə/", "/aɪ/"], correct: "/ɪə/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: hair", audioText: "hair", question: "Какой дифтонг в слове hair?", answers: ["/eə/", "/ɪə/", "/ʊə/", "/əʊ/"], correct: "/eə/" },
  { type: "Слово → транскрипция", prompt: "Слово: night", audioText: "night", question: "Выберите верную транскрипцию", answers: ["/naɪt/", "/nɪt/", "/niːt/", "/neɪt/"], correct: "/naɪt/" },
  { type: "Слово → транскрипция", prompt: "Слово: daughter", audioText: "daughter", question: "Выберите верную транскрипцию", answers: ["/ˈdɔːtə/", "/ˈdaʊtə/", "/ˈdæftə/", "/ˈdʌtə/"], correct: "/ˈdɔːtə/" },
  { type: "Слово → транскрипция", prompt: "Слово: through", audioText: "through", question: "Выберите верную транскрипцию", answers: ["/θruː/", "/trʌf/", "/θrɒf/", "/truː/"], correct: "/θruː/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈwɪntə/", audioText: "winter", question: "Какое слово соответствует?", answers: ["winner", "winter", "window", "wonder"], correct: "winter" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈsʌmə/", audioText: "summer", question: "Какое слово соответствует?", answers: ["summer", "supper", "suffer", "super"], correct: "summer" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: mother", audioText: "mother", question: "Какой гласный звук в слове?", answers: ["/ʌ/", "/ɒ/", "/æ/", "/ə/"], correct: "/ʌ/" },
  { type: "Слово → транскрипция", prompt: "Слово: business", audioText: "business", question: "Выберите верную транскрипцию", answers: ["/ˈbɪznəs/", "/ˈbʌzɪnəs/", "/ˈbuːznɪs/", "/ˈbɪzɪnɪs/"], correct: "/ˈbɪznəs/" },
  { type: "Транскрипция → аудио", prompt: "Найдите звук /eə/", audioText: "hair", question: "Какой вариант соответствует /eə/?", answers: ["here", "hair", "her", "hear"], correct: "hair" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈnɒlɪdʒ/", audioText: "knowledge", question: "Какое слово соответствует?", answers: ["knowledge", "college", "village", "courage"], correct: "knowledge" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: rough", audioText: "rough", question: "Какой гласный звук в слове?", answers: ["/ʌ/", "/ɒ/", "/uː/", "/aʊ/"], correct: "/ʌ/" },
  { type: "Слово → транскрипция", prompt: "Слово: science", audioText: "science", question: "Выберите верную транскрипцию", answers: ["/ˈsaɪəns/", "/ˈsɪəns/", "/ˈskaɪəns/", "/ˈsaɪns/"], correct: "/ˈsaɪəns/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈaɪlənd/", audioText: "island", question: "Какое слово соответствует?", answers: ["island", "inland", "ireland", "iceland"], correct: "island" },
  { type: "Слово → транскрипция", prompt: "Слово: laugh", audioText: "laugh", question: "Какой последний согласный звук?", answers: ["/f/", "/gh/", "/h/", "/v/"], correct: "/f/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /kəˈmjuːnɪti/", audioText: "community", question: "Какое слово соответствует?", answers: ["committee", "community", "commodity", "communion"], correct: "community" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: world", audioText: "world", question: "Какой гласный звук?", answers: ["/ɜː/", "/ɒ/", "/ɔː/", "/ə/"], correct: "/ɜː/" },
  { type: "Слово → транскрипция", prompt: "Слово: recipe", audioText: "recipe", question: "Выберите верную транскрипцию", answers: ["/ˈresɪpi/", "/rɪˈsiːp/", "/ˈresɪp/", "/rɪˈsaɪp/"], correct: "/ˈresɪpi/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: language", audioText: "language", question: "Какой звук обозначает буквосочетание ng?", answers: ["/ŋg/", "/n/", "/ŋ/", "/nj/"], correct: "/ŋg/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈskedʒuːl/", audioText: "schedule", question: "Какое слово соответствует? (US)", answers: ["schedule", "school", "scheme", "scholar"], correct: "schedule" },
  { type: "Слово → транскрипция", prompt: "Слово: queue", audioText: "queue", question: "Выберите верную транскрипцию", answers: ["/kjuː/", "/kwiː/", "/kweɪ/", "/kuː/"], correct: "/kjuː/" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: height", audioText: "height", question: "Какой дифтонг в слове?", answers: ["/aɪ/", "/eɪ/", "/iː/", "/ɪ/"], correct: "/aɪ/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈdʒenjʊɪn/", audioText: "genuine", question: "Какое слово соответствует?", answers: ["genuine", "genius", "gender", "general"], correct: "genuine" },
  { type: "Звук → транскрипция", prompt: "Прослушайте: tough", audioText: "tough", question: "Какой гласный звук?", answers: ["/ʌ/", "/uː/", "/ɒ/", "/əʊ/"], correct: "/ʌ/" },
  { type: "Слово → транскрипция", prompt: "Слово: bury", audioText: "bury", question: "Выберите верную транскрипцию", answers: ["/ˈberi/", "/ˈbɜːri/", "/ˈbʌri/", "/ˈbjʊəri/"], correct: "/ˈberi/" },
  { type: "Транскрипция → слово", prompt: "Транскрипция: /ˈwɪmɪn/", audioText: "women", question: "Какое слово соответствует?", answers: ["women", "woman", "winning", "swimming"], correct: "women" },
  { type: "Слово → транскрипция", prompt: "Слово: salmon", audioText: "salmon", question: "Выберите верную транскрипцию", answers: ["/ˈsæmən/", "/ˈsælmən/", "/ˈsɑːmən/", "/sælˈmɒn/"], correct: "/ˈsæmən/" }
];

// ─── ИИ-тренажёр (с уровнями сложности) ──────────────────────────────────────
export const AI_LEVELS = ["Начальный", "Средний", "Продвинутый"];

export const aiItems = {
  Звуки: {
    Начальный: [
      "think", "this", "ship", "fish", "cat", "dog", "pen", "sun",
      "hat", "net", "map", "red", "van", "top", "go", "key",
      "bus", "run", "cup", "sit", "big", "win", "hot", "box",
      "leg", "bed", "wet", "fun", "lip", "gum", "nut", "jam",
      "pig", "mud", "fog", "tap", "tin", "zip", "log", "pin"
    ],
    Средний: [
      "sing", "ring", "king", "bath", "path", "thin", "that",
      "chip", "jump", "lamp", "yes", "way", "zoo", "vision",
      "bird", "food", "door", "book", "about", "name", "time",
      "chair", "church", "judge", "voice", "noise", "south",
      "north", "earth", "world", "learn", "heart", "teeth",
      "month", "smooth", "rough", "cough", "laugh", "dream"
    ],
    Продвинутый: [
      "father", "mother", "brother", "weather", "together",
      "measure", "treasure", "pleasure", "daughter", "thought",
      "through", "thorough", "although", "enough", "cough",
      "rough", "comfortable", "vegetable", "interesting", "temperature",
      "schedule", "architecture", "choir", "entrepreneur", "psychology",
      "receipt", "subtle", "colonel", "isthmus", "phenomenon",
      "onomatopoeia", "mischievous", "hyperbole", "epitome", "quinoa"
    ]
  },
  Буквы: {
    Начальный: [
      "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
      "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
      "U", "V", "W", "X", "Y", "Z"
    ],
    Средний: [
      "A, B, C", "D, E, F", "G, H, I", "J, K, L", "M, N, O",
      "P, Q, R", "S, T, U", "V, W, X", "Y, Z, A",
      "X, Y, Z", "L, M, N", "P, Q, R", "B, D, G", "F, S, H"
    ],
    Продвинутый: [
      "A, E, I, O, U", "B, C, D, F, G", "H, J, K, L, M",
      "N, P, Q, R, S", "T, V, W, X, Y, Z",
      "The English alphabet has twenty-six letters",
      "The vowels are A, E, I, O, and U",
      "The remaining twenty-one letters are consonants"
    ]
  },
  Слова: {
    Начальный: [
      "table", "cat", "door", "book", "pen", "sun", "dog",
      "fish", "tree", "ball", "hand", "milk", "egg", "cup",
      "bed", "car", "bus", "hat", "box", "bag", "key", "map",
      "tea", "water", "bread", "chair", "house", "apple",
      "shoe", "cake", "rice", "soup", "meat", "nose", "eye",
      "ear", "arm", "foot", "star", "moon", "rain", "snow",
      "pen", "bag", "leg", "sad", "mad", "run", "hop", "mop", "dad", "mom", "sister", "brother", "clock", "watch", "wall", "floor", "door", "window", "street", "city", "town", "village", "park", "tree", "flower", "grass", "bird", "cat", "dog", "fish", "mouse", "horse", "cow", "pig", "sheep", "goat", "duck", "hen", "egg", "milk"
    ],
    Средний: [
      "picture", "computer", "telephone", "beautiful", "elephant",
      "mountain", "adventure", "education", "community", "business",
      "morning", "evening", "afternoon", "weather", "winter",
      "summer", "student", "teacher", "kitchen", "garden",
      "library", "hospital", "restaurant", "umbrella", "chocolate",
      "language", "favorite", "calendar", "magazine", "birthday",
      "sandwich", "vacation", "volunteer", "dinosaur", "butterfly",
      "museum", "library", "factory", "station", "airport", "suitcase", "passport", "ticket", "journey", "holiday", "friendship", "relationship", "marriage", "wedding", "anniversary", "celebration", "festival", "tradition", "culture", "society", "government", "president", "election", "campaign", "candidate", "policy", "economy", "industry", "agriculture", "technology"
    ],
    Продвинутый: [
      "absolutely", "government", "experience", "development",
      "environment", "pronunciation", "communication", "unfortunately",
      "extraordinary", "sophisticated", "archaeological", "philosophical",
      "simultaneously", "enthusiastically", "characteristics",
      "autobiography", "determination", "misunderstanding",
      "representative", "responsibility", "congratulations",
      "photographer", "refrigerator", "Mediterranean", "investigation",
      "ubiquitous", "ephemeral", "surreptitious", "magnanimous", "fastidious", "eloquent", "lucid", "obfuscate", "pragmatic", "esoteric", "sycophant", "cacophony", "idiosyncrasy", "anomaly", "dichotomy", "paradox", "oxymoron", "euphemism", "metaphor", "hyperbole", "rhetoric", "aesthetics", "epistemology", "ontology", "existentialism", "nihilism", "solipsism", "determinism", "relativism", "utilitarianism"
    ]
  },
  Словосочетания: {
    Начальный: [
      "red apple", "big house", "small cat", "blue sky",
      "good morning", "good night", "hot tea", "cold water",
      "old friend", "new book", "green tree", "white snow",
      "black cat", "fast car", "slow walk", "happy day",
      "nice weather", "great idea", "long road", "short trip",
      "best friend", "dark room", "loud music", "soft pillow",
      "say hello", "say goodbye", "please wait", "thank you", "excuse me", "I am sorry", "yes please", "no thanks", "how much", "how many", "what time", "what day", "this week", "next month", "last year", "my family", "your house", "his car", "her book", "our school", "their dog", "big apple", "small cat", "hot coffee", "cold juice"
    ],
    Средний: [
      "round table", "bright light", "beautiful day",
      "interesting story", "important decision", "easy question",
      "difficult problem", "simple solution", "clear answer",
      "right choice", "wrong direction", "terrible weather",
      "wonderful person", "heavy rain", "strong wind",
      "fresh air", "deep water", "high mountain",
      "busy street", "quiet place", "perfect timing",
      "sudden change", "ancient history", "modern technology",
      "make a decision", "take a break", "have a look", "give advice", "get ready", "go ahead", "come back", "look forward", "watch out", "pay attention", "save money", "spend time", "waste energy", "earn a living", "build a career", "start a business", "run a company", "manage a team", "solve a problem", "reach a goal", "achieve success", "overcome obstacles", "face challenges", "take a risk", "make a mistake"
    ],
    Продвинутый: [
      "take care of yourself", "see you later today",
      "make up your mind", "look forward to meeting",
      "break the ice gently", "keep an eye on it",
      "give someone a hand", "run out of time quickly",
      "come up with an idea", "figure out the solution",
      "pay attention to details", "get rid of problems",
      "once in a blue moon", "actions speak louder than words",
      "better late than never", "the more the merrier",
      "every cloud has a silver lining", "practice makes perfect",
      "take it for granted", "beat around the bush", "bite the bullet", "cut corners", "get out of hand", "wrap your head around", "pull someone's leg", "speak of the devil", "the best of both worlds", "under the weather", "a blessing in disguise", "a piece of cake", "let the cat out of the bag", "kill two birds with one stone", "cost an arm and a leg", "break a leg", "hit the nail on the head", "piece of cake", "spill the beans", "bite off more than you can chew"
    ]
  },
  Предложения: {
    Начальный: [
      "This is a cat.", "I like tea.", "She is happy.",
      "He has a dog.", "We go to school.", "They play football.",
      "It is sunny today.", "I can swim.", "My name is Alex.",
      "I am a student.", "Do you like music?", "Where is the bus?",
      "I love pizza.", "She reads books.", "He runs fast.",
      "We are friends.", "The sky is blue.", "I need help.",
      "The cat is black.", "The dog is big.", "I have a book.", "She has a pen.", "He is a boy.", "She is a girl.", "We are happy.", "They are sad.", "It is a hot day.", "It is a cold night.", "I see a bird.", "You hear a sound.", "He eats an apple.", "She drinks water.", "We walk to school.", "They run in the park.", "I like my teacher.", "You play a game."
    ],
    Средний: [
      "What is your name?", "Where do you live?",
      "How are you today?", "I like English pronunciation.",
      "This book is very interesting.", "The weather is beautiful today.",
      "Do you speak English?", "I understand everything perfectly.",
      "Could you speak more slowly?", "I am learning English hard.",
      "Please repeat that again.", "Thank you very much indeed.",
      "I have been studying for two hours.", "She always arrives on time.",
      "We should leave before it rains.", "Can you help me with this?",
      "I usually wake up at seven o'clock.", "She works in a big office downtown.", "They are planning a trip to Europe.", "We need to finish this project today.", "He enjoys reading science fiction novels.", "Could you please pass the salt?", "I would like to order a pizza.", "What time does the movie start?", "How long does it take to get there?", "I am looking forward to the weekend.", "She has been studying English for years.", "They have already eaten lunch.", "We will meet you at the station.", "He was watching TV when I called.", "If it rains, we will stay home."
    ],
    Продвинутый: [
      "The pronunciation is quite difficult to master.",
      "Practice makes perfect when you study consistently.",
      "Never give up your dreams no matter what happens.",
      "Learning languages opens doors to new opportunities.",
      "Phonetics helps you improve your speaking significantly.",
      "This trainer uses artificial intelligence technology.",
      "Technology makes learning more enjoyable and efficient.",
      "Every day brings new opportunities for growth.",
      "Success comes from hard work and determination.",
      "Tomorrow you will be better than you were today.",
      "The more you practice the better you become.",
      "Knowledge is power but enthusiasm pulls the switch.",
      "Communication is the key to understanding each other.",
      "The rapid development of artificial intelligence presents both unprecedented opportunities and significant challenges for society.", "Effective communication is paramount in any successful professional relationship or collaborative endeavor.", "Despite the overwhelming evidence to the contrary, he persisted in his idiosyncratic beliefs.", "The intricacies of the human mind continue to baffle neuroscientists and psychologists alike.", "In an increasingly interconnected global economy, cultural adaptability has become an indispensable skill.", "The subtle nuances of her performance added a profound layer of depth to the character.", "We must strive to achieve a harmonious balance between economic growth and environmental sustainability.", "The meticulous research methodology ensured the validity and reliability of the study's findings.", "His eloquent speech resonated deeply with the audience, inspiring them to take immediate action.", "The paradoxical nature of the situation left everyone perplexed and searching for answers."
    ]
  }
};

// ─── Database Getters ────────────────────────────────────────────────────────

export function getPracticeTests() {
  const customStr = localStorage.getItem("custom_practice_tests");
  let custom = [];
  if (customStr) {
    try { custom = JSON.parse(customStr); } catch (e) {}
  }
  return [...practiceTests, ...custom];
}

export function getAiItems() {
  const customStr = localStorage.getItem("custom_ai_items");
  let custom = {};
  if (customStr) {
    try { custom = JSON.parse(customStr); } catch (e) {}
  }

  const merged = JSON.parse(JSON.stringify(aiItems));

  for (const cat of Object.keys(custom)) {
    if (!merged[cat]) merged[cat] = {};
    for (const lvl of Object.keys(custom[cat])) {
      if (!merged[cat][lvl]) merged[cat][lvl] = [];
      merged[cat][lvl] = [...merged[cat][lvl], ...custom[cat][lvl]];
    }
  }
  return merged;
}
