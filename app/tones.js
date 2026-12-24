// Long and short vowels and the tricky sounds of Marathi, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Marathi has a short a and a long aa, and the difference makes the word: मन man is the mind, मान maan the
// neck. e, o, ai and au are long; i and u are written short or long (ee, oo), and said long at the end of a
// word. The pages here draw a word syllable by syllable with its long vowels raised; a word with exactly one
// long vowel goes into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0900-\u0963\u0970-\u097F]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('वादळ', null, 'a storm'), W('आनंद', null, 'joy')], 2: [W('दुकान', null, 'a shop'), W('बहीण', null, 'a sister')], 3: [] },
      '3 syllables': { 1: [], 2: [W('अचानक', null, 'suddenly'), W('मुबारक', null, 'blessed, happy (a feast)')], 3: [W('रविवार', null, 'Sunday'), W('शनिवार', null, 'Saturday')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'man', title: 'मन, मान', note: 'man, short: the mind. maan, long: the neck. Hold the long one about twice as long.', words: [W('मन', null, 'the mind, the heart'), W('मान', null, 'the neck')] },
    { key: 'dar', title: 'दर, दार', note: 'dar, a rate; daar, a door.', words: [W('दर', null, 'a rate'), W('दार', null, 'a door')] },
    { key: 'kar', title: 'कर, कार', note: 'kar, do!; kaar, a car.', words: [W('कर', null, 'do! (to a friend)'), W('कार', null, 'a car')] },
    { key: 'tar', title: 'तर, तार', note: 'tar, then; taar, a wire.', words: [W('तर', null, 'then, so'), W('तार', null, 'a wire')] },
    { key: 'var', title: 'वर, वार', note: 'var, up; vaar, a day of the week, as in सोमवार.', words: [W('वर', null, 'up, above'), W('वार', null, 'a day of the week')] },
    { key: 'gar', title: 'गळ, गाळ', note: 'gaL, a hook; gaaL, mud. The L is curled back in both.', words: [W('गळ', null, 'a fishing hook'), W('गाळ', null, 'mud, silt')] },
    { key: 'din', title: 'दिन, दीन', note: 'din, a day, as in महाराष्ट्र दिन, Maharashtra Day: a short i, as in bit. deen, poor: a long ee, as in seen.', words: [W('दिन', null, 'a day (in formal words)'), W('दीन', null, 'poor, humble')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'end-a', title: 'No a at the end', note: 'Every consonant letter carries a short a, but at the end of a word it is not said: घर is ghar, not ghara; नाव is naav.',
      words: [W('घर', null, 'a house, home'), W('नाव', null, 'a name'), W('आज', null, 'today'), W('पाऊस', null, 'rain')] },
    { key: 'dot-a', title: '…unless there is a dot', note: 'A dot at the end of a word says: do say this a, long and clear. माझ would be maadzh; माझं is maadzha, my. Nearly every Marathi sentence has one. (Books write माझे for the same word.)',
      words: [W('माझं', null, 'my'), W('हवं', null, 'wanted'), W('केलं', null, 'did'), W('थोडं', null, 'a little')] },
    { key: 'mid-a', title: 'No a in the middle, either', note: 'In the middle of a word the short a drops too, when a vowel and a consonant come before it and a consonant and a vowel after: करतो is karto, आवडतं aavaDta.',
      words: [W('करतो', null, 'I do (a man)'), W('नवरा', null, 'a husband'), W('आवडतं', null, 'I like it'), W('पावसाळा', null, 'the rainy season')] },
    { key: 'ts', title: 'च is ts, or ch', note: 'Before a, o and u, and at the end of a word, च is mostly ts, as in cats: पाच paats, चूक tsook. Before i, e and y it is ch, as in church: मिरची mirchee. Some common words have ch anyway: चार chaar, चहा chahaa, चावी chaavee.',
      words: [W('पाच', null, 'five'), W('चला', null, 'let\'s go'), W('मिरची', null, 'chilli'), W('चार', null, 'four'), W('चहा', null, 'tea')] },
    { key: 'dz', title: 'ज is dz, or j', note: 'In the same way ज is mostly dz, as in adze, before a, o and u and at the end: आज aadz, जा dzaa. Before i, e and y it is j, as in jam: जेवण jevaN. With a puff of air, झ is dzh: झोप dzhop. Many people say z for both.',
      words: [W('आज', null, 'today'), W('जवळ', null, 'near'), W('जेवण', null, 'a meal'), W('झोप', null, 'sleep'), W('रोज', null, 'every day')] },
    { key: 'l', title: 'ळ: the curled-back l', note: 'Curl the tongue back and flap it forward: ळ, written L in the guide. वेल vel is a vine, वेळ veL is time.',
      words: [W('वेळ', null, 'time'), W('काळा', null, 'black'), W('मंगळवार', null, 'Tuesday'), W('बाळ', null, 'a baby')] },
    { key: 'puff', title: 'h after a letter is a puff of air', note: 'kh, gh, chh, th, dh and bh are single sounds with a puff of breath: hold your hand in front of your mouth and feel it. th is never the th of think. फ is written with the same puff, but most people say a plain f.',
      words: [W('खूप', null, 'very, a lot'), W('घर', null, 'a house'), W('थोडं', null, 'a little'), W('भाऊ', null, 'a brother'), W('फोन', null, 'a phone')] },
    { key: 'curl', title: 'Two kinds of t, d and n', note: 'त, द and न (t, d, n) touch the back of the top teeth. ट, ड and ण (T, D, N) curl the tongue back to the roof of the mouth: the guide writes them as capitals.',
      words: [W('तीन', null, 'three'), W('वाट', null, 'a path'), W('दार', null, 'a door'), W('डावीकडे', null, 'to the left'), W('कोण', null, 'who')] },
    { key: 'ae', title: 'Two vowels from English', note: 'The little moon ॅ is the a of cat, and ॉ the o of coffee: बॅग bæg, कॉफी kawfee. They are only in borrowed words.',
      words: [W('बॅग', null, 'a bag'), W('कॉफी', null, 'coffee'), W('डॉक्टर', null, 'a doctor'), W('मॅप', null, 'a map')] },
    { key: 'hidden', title: 'Dots that are only written', note: 'Before endings like -ना, -साठी and -त, a dot shows that there are many, and is not said: लोकांना is lokaanaa, to people; मिनिटांत miniTaat, in minutes.',
      words: [W('लोकांना', null, 'to people'), W('मिनिटांत', null, 'in (a few) minutes'), W('दोघांसाठी', null, 'for two people')] },
    { key: 'v', title: 'व is between v and w', note: 'Marathi has one sound for English v and w, said with the lips nearly touching: वेळ veL, time; स्वागत svaagat, welcome.',
      words: [W('वेळ', null, 'time'), W('स्वागत', null, 'welcome'), W('हवा', null, 'the air, the weather'), W('वीस', null, 'twenty')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'jaad', kind: 'breath', title: 'जाड or झाड', words: [W('जाड', null, 'thick, fat'), W('झाड', null, 'a tree')] },
    { key: 'daar', kind: 'breath', title: 'दार or धार', words: [W('दार', null, 'a door'), W('धार', null, 'an edge, a blade')] },
    { key: 'gaar', kind: 'breath', title: 'गार or घार', words: [W('गार', null, 'cool, cold'), W('घार', null, 'a kite (the bird)')] },
    { key: 'kaar', kind: 'breath', title: 'कार or खार', words: [W('कार', null, 'a car'), W('खार', null, 'a squirrel')] },
    { key: 'vaat', kind: 'curl', title: 'वात or वाट', words: [W('वात', null, 'the wick of a lamp'), W('वाट', null, 'a path')] },
    { key: 'man', kind: 'curl', title: 'मन or मण', words: [W('मन', null, 'the mind'), W('मण', null, 'a maund (an old weight)')] },
    { key: 'vel', kind: 'lat', title: 'वेल or वेळ', words: [W('वेल', null, 'a vine'), W('वेळ', null, 'time')] },
    { key: 'kaal', kind: 'lat', title: 'काल or काळ', words: [W('काल', null, 'yesterday'), W('काळ', null, 'time, an age')] },
    { key: 'paach', kind: 'ts', title: 'पास or पाच', words: [W('पास', null, 'a pass; passed'), W('पाच', null, 'five')] },
    { key: 'chaal', kind: 'ts', title: 'साल or चाल', words: [W('साल', null, 'a peel; a year'), W('चाल', null, 'a way of walking; a tune')] },
    { key: 'kar', kind: 'len', title: 'कर or कार', words: [W('कर', null, 'do!'), W('कार', null, 'a car')] },
    { key: 'mal', kind: 'len', title: 'मळ or माळ', words: [W('मळ', null, 'dirt'), W('माळ', null, 'a garland')] },
  ];
  const KINDS = { breath: 'puff or no puff', curl: 't n or T N', lat: 'l or L', ts: 's or ts', len: 'short or long' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
