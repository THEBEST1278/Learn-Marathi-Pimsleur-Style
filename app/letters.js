// Devanagari, the script of Marathi (also called बाळबोध baaLbodh, what a child can understand), for the Letters
// tab. It is written left to right, hanging from a line along the top. Each consonant letter carries a short a
// (क is ka); any other vowel after a consonant is a sign around it: का kaa, कि ki, की kee, कु ku. A vowel at the
// start of a word or syllable has its own letter (आ, इ, ई…). Marathi uses the same letters as Hindi, plus ळ.
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Marathi voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'breath', 'curl', 'dot', 'join' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels1", title: "Letters 1 · a, i, u: short and long",
        items: [
          S("vowel", "अ", "अ", "a", "अ is a short a, the a of about. Every consonant letter already carries it, so after a consonant it has no sign", ex("अडचण", "a problem")),
          S("vowel", "आ ा", "आ", "aa", "आ is a long aa, as in father. After a consonant it is the sign ा, a standing line: का kaa", ex("आई", "mum")),
          S("vowel", "इ ि", "इ", "i", "इ is i, as in bit. Its sign ि is written before the consonant but said after it: कि ki", ex("दिवस", "a day")),
          S("vowel", "ई ी", "ई", "ee", "ई is a long ee, as in see. Its sign ी comes after the consonant: की kee", ex("पाणी", "water")),
          S("vowel", "उ ु", "उ", "u", "उ is u, as in put. Its sign ु hangs below: कु ku", ex("उद्या", "tomorrow")),
          S("vowel", "ऊ ू", "ऊ", "oo", "ऊ is a long oo, as in moon. Its sign ू hangs below, open the other way: कू koo", ex("दूध", "milk")),
        ],
      },
      {
        key: "vowels2", title: "Letters 2 · e, ai, o, au and the dot",
        items: [
          S("vowel", "ए े", "ए", "e", "ए is a long e, like the a of late without the glide to y. Its sign े sits on top: के ke", ex("एक", "one")),
          S("vowel", "ऐ ै", "ऐ", "ai", "ऐ is ai, as in aisle. Its sign ै has two strokes on top: कै kai", ex("पैसे", "money")),
          S("vowel", "ओ ो", "ओ", "o", "ओ is a long o, as in go without the glide to w. Its sign ो is the aa line with a stroke on top: को ko", ex("दोन", "two")),
          S("vowel", "औ ौ", "औ", "au", "औ is au, as in cow. Its sign ौ is the aa line with two strokes: कौ kau", ex("औषध", "medicine")),
          S("mark", "ं", "अनुस्वार", "n, or a", "The dot ं has two jobs. In the middle of a word it is the n or m of the next consonant: अंडं begins anD, an egg. At the end of a word it says: say this a, long and clear. माझं is maadzha, my", ex("नाव माझं", "my name")),
          S("vowel", "ऋ ृ", "ऋ", "ru", "ऋ is said ru. It is found in words from Sanskrit: कृपा krupaa, grace", ex("कृपा", "grace")),
          S("vowel", "ॅ ॉ", "ॲ", "æ, aw", "Two signs for English vowels. The little moon ॅ is the a of cat: बॅग bæg, a bag. On the aa line, ॉ is the o of coffee: कॉफी kawfee", ex("बॅग", "a bag")),
        ],
      },
      {
        key: "cons1", title: "Letters 3 · First consonants",
        items: [
          S("cons", "क", "क", "k", "क is k, without the puff of air English puts after it. On its own it is ka", ex("काम", "work")),
          S("cons", "ग", "ग", "g", "ग is g, as in go", ex("गाडी", "a car")),
          S("cons", "त", "त", "t", "त is t with the tongue against the back of the top teeth, softer than English t", ex("तीन", "three")),
          S("cons", "द", "द", "d", "द is d with the tongue against the back of the top teeth", ex("दहा", "ten")),
          S("cons", "न", "न", "n", "न is n", ex("नाव", "a name")),
          S("cons", "म", "म", "m", "म is m", ex("मदत", "help")),
          S("cons", "प", "प", "p", "प is p, without a puff of air", ex("पाऊस", "rain")),
          S("cons", "ब", "ब", "b", "ब is b. Don't mix it up with व, which has no line through it", ex("बस", "a bus; enough")),
        ],
      },
      {
        key: "cons2", title: "Letters 4 · More consonants",
        items: [
          S("cons", "च", "च", "ts", "च has two sounds. Before a, o and u, and at the end of a word, it is mostly ts, as in cats: पाच paats, five. Before i, e and y it is ch, as in church; and in some everyday words too: चहा chahaa, tea", ex("चूक", "a mistake")),
          S("cons", "ज", "ज", "dz", "ज has two sounds as well. Before a, o and u, and at the end of a word, it is mostly dz, as in adze: आज aadz, today. Before i, e and y it is j, as in jam: जेवण jevaN, a meal", ex("जागा", "a place")),
          S("cons", "य", "य", "y", "य is y, as in yes", ex("या", "come!")),
          S("cons", "र", "र", "r", "र is r, a quick tap of the tongue tip, as in Spanish pero. Its vowel signs sit beside it: रु ru, रू roo", ex("रात्र", "night")),
          S("cons", "ल", "ल", "l", "ल is l, with the tongue tip forward, as in leaf. In Marathi books it has two round loops", ex("लाल", "red")),
          S("cons", "व", "व", "v", "व is between v and w, with the lips nearly touching", ex("वेळ", "time")),
          S("cons", "स", "स", "s", "स is s", ex("सात", "seven")),
          S("cons", "श ष", "श", "sh", "श is sh, as in shop. ष is said the same; it is found in words from Sanskrit", ex("शहर", "a city")),
          S("cons", "ह", "ह", "h", "ह is h, said a little breathier than in English", ex("हळू", "slowly")),
        ],
      },
      {
        key: "breath", title: "Letters 5 · With a puff of air",
        items: [
          S("breath", "ख", "ख", "kh", "ख is k with a puff of air: kh. Not the ch of loch", ex("खूप", "very, a lot")),
          S("breath", "घ", "घ", "gh", "घ is g with a breathy puff: gh", ex("घर", "a house, home")),
          S("breath", "छ", "छ", "chh", "छ is ch with a puff of air: chh", ex("छान", "nice, lovely")),
          S("breath", "झ", "झ", "dzh", "झ is ज with a breathy puff: dzh before a, o and u, jh before i, e and y. Many people say a plain z", ex("झोप", "sleep")),
          S("breath", "थ", "थ", "th", "थ is the soft t with a puff of air: th. Never the th of think", ex("थंड", "cold")),
          S("breath", "ध", "ध", "dh", "ध is the soft d with a breathy puff: dh. Never the th of this", ex("धन्यवाद", "thank you")),
          S("breath", "फ", "फ", "f", "फ is p with a puff of air, but most people today simply say f, and the guide writes f", ex("फळ", "a fruit")),
          S("breath", "भ", "भ", "bh", "भ is b with a breathy puff: bh", ex("भाऊ", "a brother")),
        ],
      },
      {
        key: "curl", title: "Letters 6 · Tongue curled back",
        items: [
          S("curl", "ट", "ट", "T", "ट is t with the tongue tip curled back to the roof of the mouth. The guide writes it T", ex("वाट", "a path; waiting")),
          S("curl", "ठ", "ठ", "Th", "ठ is the curled-back T with a puff of air: Th", ex("ठीक", "fine, all right")),
          S("curl", "ड", "ड", "D", "ड is d with the tongue tip curled back: D. Between vowels it is a quick flap", ex("साडी", "a saree")),
          S("curl", "ढ", "ढ", "Dh", "ढ is the curled-back D with a breathy puff: Dh", ex("ढग", "a cloud")),
          S("curl", "ण", "ण", "N", "ण is n with the tongue curled back: N. Marathi uses it all the time", ex("कोण", "who")),
          S("curl", "ळ", "ळ", "L", "ळ is l with the tongue curled back: L. It is the letter Marathi is proud of; Hindi doesn't have it", ex("काळा", "black")),
        ],
      },
      {
        key: "join", title: "Letters 7 · Letters that join",
        items: [
          S("mark", "्", "हलंत", "no a", "The sign ् under a letter takes its a away, so it joins the next letter. Most often a letter simply loses its upright stroke and leans on the next: स्त st, न्य ny", ex("नमस्कार", "hello")),
          S("join", "क्ष", "क्ष", "ksh", "क्ष is k and sh joined: ksh", ex("शिक्षक", "a teacher")),
          S("join", "त्र", "त्र", "tr", "त्र is t and r joined: tr. An r after a letter is a small slanting stroke at its foot", ex("मित्र", "a friend")),
          S("join", "ज्ञ", "ज्ञ", "dny", "ज्ञ is said dny in Marathi (Hindi says gy): ज्ञान dnyaan, knowledge", ex("ज्ञान", "knowledge")),
          S("join", "श्र", "श्र", "shr", "श्र is sh and r joined: shr", ex("श्रीमंत", "rich")),
          S("join", "र्", "र्", "r", "An r before another letter is a little hook on top of that letter: सर्दी sardee, a cold", ex("सर्दी", "a cold")),
          S("join", "र्‍या", "र्‍या", "ryaa", "Before y, that r can also be a small sickle on the left, a shape only Marathi has: दुसर्‍या dusryaa, of the other", ex("दुसर्‍या", "(of) the other")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
