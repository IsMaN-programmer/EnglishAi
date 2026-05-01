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
  {
    type: "Звук → транскрипция",
    prompt: "Прослушайте звук: think",
    audioText: "think",
    question: "Какая транскрипция у первого звука?",
    answers: ["/s/", "/t/", "/θ/", "/ð/"],
    correct: "/θ/",
  },
  {
    type: "Транскрипция → аудио",
    prompt: "Найдите звук /ʃ/",
    audioText: "ship",
    question: "Какой вариант соответствует /ʃ/?",
    answers: ["ship", "sing", "thin", "this"],
    correct: "ship",
  },
  {
    type: "Слово → транскрипция",
    prompt: "Слово: table",
    audioText: "table",
    question: "Выберите верную транскрипцию",
    answers: ["/ˈteɪbl/", "/ˈtæbl/", "/ˈtɑːbl/", "/ˈtʃeɪbl/"],
    correct: "/ˈteɪbl/",
  },
  {
    type: "Транскрипция → слово",
    prompt: "Транскрипция: /raʊnd ˈteɪbl/",
    audioText: "round table",
    question: "Выберите правильное словосочетание",
    answers: ["wooden house", "round table", "red apple", "wide road"],
    correct: "round table",
  },
];

// ─── ИИ-тренажёр (с уровнями сложности) ──────────────────────────────────────
export const AI_LEVELS = ["Начальный", "Средний", "Продвинутый"];

export const aiItems = {
  Звуки: {
    Начальный: [
      "think", "this", "ship", "fish", "cat", "dog", "pen", "sun",
      "hat", "net", "map", "red", "van", "top", "go", "key",
      "bus", "run", "cup", "sit", "big", "win", "hot", "box"
    ],
    Средний: [
      "sing", "ring", "king", "bath", "path", "thin", "that",
      "chip", "jump", "lamp", "yes", "way", "zoo", "vision",
      "bird", "food", "door", "book", "about", "name", "time"
    ],
    Продвинутый: [
      "father", "mother", "brother", "weather", "together",
      "measure", "treasure", "pleasure", "daughter", "thought",
      "through", "thorough", "although", "enough", "cough",
      "rough", "comfortable", "vegetable", "interesting", "temperature"
    ]
  },
  Буквы: {
    Начальный: [
      "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
      "K", "L", "M", "N", "O", "P"
    ],
    Средний: [
      "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
      "A, B, C", "X, Y, Z", "L, M, N", "P, Q, R"
    ],
    Продвинутый: [
      "A, E, I, O, U", "B, C, D, F, G", "H, J, K, L, M",
      "N, P, Q, R, S", "T, V, W, X, Y, Z",
      "The English alphabet has twenty-six letters"
    ]
  },
  Слова: {
    Начальный: [
      "table", "cat", "door", "book", "pen", "sun", "dog",
      "fish", "tree", "ball", "hand", "milk", "egg", "cup",
      "bed", "car", "bus", "hat", "box", "bag", "key", "map",
      "tea", "water", "bread", "chair", "house", "apple"
    ],
    Средний: [
      "picture", "computer", "telephone", "beautiful", "elephant",
      "mountain", "adventure", "education", "community", "business",
      "morning", "evening", "afternoon", "weather", "winter",
      "summer", "student", "teacher", "kitchen", "garden",
      "library", "hospital", "restaurant", "umbrella", "chocolate"
    ],
    Продвинутый: [
      "absolutely", "government", "experience", "development",
      "environment", "pronunciation", "communication", "unfortunately",
      "extraordinary", "sophisticated", "archaeological", "philosophical",
      "simultaneously", "enthusiastically", "characteristics",
      "autobiography", "determination", "misunderstanding",
      "representative", "responsibility"
    ]
  },
  Словосочетания: {
    Начальный: [
      "red apple", "big house", "small cat", "blue sky",
      "good morning", "good night", "hot tea", "cold water",
      "old friend", "new book", "green tree", "white snow",
      "black cat", "fast car", "slow walk"
    ],
    Средний: [
      "round table", "bright light", "beautiful day",
      "interesting story", "important decision", "easy question",
      "difficult problem", "simple solution", "clear answer",
      "right choice", "wrong direction", "terrible weather",
      "wonderful person", "heavy rain", "strong wind",
      "fresh air", "deep water", "high mountain"
    ],
    Продвинутый: [
      "take care of yourself", "see you later today",
      "make up your mind", "look forward to meeting",
      "break the ice gently", "keep an eye on it",
      "give someone a hand", "run out of time quickly",
      "come up with an idea", "figure out the solution",
      "pay attention to details", "get rid of problems"
    ]
  },
  Предложения: {
    Начальный: [
      "This is a cat.", "I like tea.", "She is happy.",
      "He has a dog.", "We go to school.", "They play football.",
      "It is sunny today.", "I can swim.", "My name is Alex.",
      "I am a student.", "Do you like music?", "Where is the bus?"
    ],
    Средний: [
      "What is your name?", "Where do you live?",
      "How are you today?", "I like English pronunciation.",
      "This book is very interesting.", "The weather is beautiful today.",
      "Do you speak English?", "I understand everything perfectly.",
      "Could you speak more slowly?", "I am learning English hard.",
      "Please repeat that again.", "Thank you very much indeed."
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
      "Tomorrow you will be better than you were today."
    ]
  }
};

