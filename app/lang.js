// The language this app teaches. Everything the engine (app.js) needs to know about Marathi is here.
//
// The pronunciation guide is made here from the Devanagari, so there is nothing to keep in step by hand:
//   long vowels are doubled: aa, ee, oo (e, ai, o and au are long too); a short a is the a of about;
//   h after a consonant is a puff of air: kh, gh, chh, th, dh, bh (th is never the th of think);
//   a capital is said with the tongue curled back: T, Th, D, Dh, N, L;
//   च and ज have two sounds each: ts and dz before a, o and u or at the end of a word (पाच paats, जा dzaa),
//   ch and j before i, e and y (किंचित, जेवण jevaN), and in some words anyway (चार chaar): the list SOFT;
//   æ is the a of cat, aw the o of coffee, both in words from English.
// The short a that every consonant carries is not said at the end of a word, nor in the middle of one
// between a vowel-consonant and a consonant-vowel (the "silent a"): आवडतं is aavaDta. A final a in the guide
// is therefore always the spoken one, written with a dot: हवं hava, माझं maadzha. A few words break the
// rules; they are in SAID.
(function () {
  const VIRAMA = '\u094D', NUKTA = '\u093C', ANUSVARA = '\u0902', CANDRA = '\u0901', VISARGA = '\u0903';
  // Consonants: the guide, and whether it is a labial (an anusvara before it is m).
  const CONS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
    'ट': 'T', 'ठ': 'Th', 'ड': 'D', 'ढ': 'Dh', 'ण': 'N',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'f', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h', 'ळ': 'L',
  };
  // With a nukta (the dot below): sounds from Persian, Arabic and English, and the flapped ड़ ढ़.
  const NUKTA_CONS = { 'क': 'q', 'ख': 'kh', 'ग': 'gh', 'ज': 'z', 'फ': 'f', 'ड': 'R', 'ढ': 'Rh', 'य': 'y' };
  const LABIAL = new Set(['प', 'फ', 'ब', 'भ', 'म']);
  // Vowels: the letter on its own, and the mark (matra) it is after a consonant.
  const VOWEL = { 'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ru', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऑ': 'aw', 'ऍ': 'æ', 'ॲ': 'æ' };
  const MATRA = { 'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ru', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'aw', 'ॅ': 'æ' };
  const LONG = new Set(['aa', 'ee', 'oo', 'e', 'ai', 'o', 'au', 'aw']);
  // Words not said the way the rule says, written as said (key: the word; value: the guide).
  const SAID = {
    'एटीएम': 'e-Tee-em', 'एसी': 'e-see', 'गणपती': 'gaNpatee', 'गणपतीला': 'gaNpateelaa', 'शेंगदाण्यांची': 'shengdaaNyaachee',
    'शेंगदाणे': 'shengdaaNe', 'फक्त': 'fakta', 'अर्थ': 'artha', 'स्वस्त': 'svasta', 'ख्रिस्त': 'khrista', 'साहेब': 'saaheb',
    'माहीत': 'maaheet', 'दुःख': 'dukkha', 'सरळ': 'saraL', 'महत्त्व': 'mahattva', 'शब्द': 'shabda', 'फास्ट': 'faasT', 'मुंबई': 'mumba-ee',
    'आमेन': 'aamen', 'सिंह': 'sinha', 'मांजर': 'maandzar', 'बँक': 'bænk', 'बँकेच्या': 'bænkechyaa', 'राँग': 'rawng', 'साडेसहा': 'saaDesahaa',
    'पावणेचार': 'paavNechaar', 'डॉक्टरकडे': 'DawkTarkaDe', 'डॉक्टरकडं': 'DawkTarkaDa',
  };
  // Words where च and ज stay ch and j before a, o and u: a word that starts with one of these.
  const SOFT = /^(चार|चहा|चावी|चर्च|राजा|राजे|राज्य|मेसेज|महाराज|मॅनेज|कॉलेज|जानेवारी|जुलै|जून|जन्म|जीव|चॉकलेट|चार्ज|जग|शिवाजी|चौकोन)/;
  const NFD = s => s.normalize('NFD');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Devanagari it comes from.
  //   { t: 'C', r: 'k', src } · { t: 'V', r: 'a', inherent, nasal, src }
  function segments(w) {
    const soft = SOFT.test(NFD(w)), out = [];
    // The dot at the end of a word (हवं), before the last य or च (वाटतंय, एवढंच) and before the endings of
    // many people or things (लोकांना, मिनिटांत) is written but not said: it marks an a that is said.
    const ch = [...NFD(w).replace(/([क-हळ])ं(?=$|य$)/g, '$1\u0001').replace(/([क-हळ].*[क-हळ])ं(?=च$)/, '$1\u0001')
      .replace(/(?<=[क-हळ][ािीुूेो])ं(?=(ना|साठी|चा|ची|चं|चे|च्या|पूर्वी|त|शी|नी|पेक्षा|मध्ये)?$)/, '')];
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        let r = CONS[c], src = c;
        if (ch[i + 1] === NUKTA) { r = NUKTA_CONS[c] || r; src += NUKTA; i++; }
        out.push({ t: 'C', r, src, base: c });
        const n = ch[i + 1];
        if (n === VIRAMA) { out[out.length - 1].src += VIRAMA; i++; }
        else if (n in MATRA) { out.push({ t: 'V', r: MATRA[n], src: n }); i++; }
        else if (n === '\u0001') { out.push({ t: 'V', r: 'a', src: 'ं' }); i++; }
        else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === ANUSVARA || c === CANDRA) {
        const v = [...out].reverse().find(s => s.t === 'V');
        if (v) { v.nasal = c; v.src += c; }
      } else if (c === VISARGA) out.push({ t: 'C', r: 'h', src: c });
      else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    // An anusvara before a consonant is that consonant's n (or m before p, b, m); elsewhere the vowel is nasal.
    out.forEach((s, i) => {
      if (s.t !== 'V' || !s.nasal) return;
      const next = out[i + 1], solid = next && next.t === 'C';
      s.ncons = s.nasal === ANUSVARA && solid;
      s.r2 = s.r + (s.nasal === ANUSVARA && solid ? (LABIAL.has(next.base) ? 'm' : 'n') : 'ⁿ');
    });
    // च and ज: ts and dz, but ch and j before i, e and y. झ goes with ज.
    if (!soft) out.forEach((s, i) => {
      if (s.t !== 'C' || !/^(ch|j|jh)$/.test(s.r)) return;
      const n = out[i + 1];
      if (n && (/^(i|ee|e|ai|y|æ|ny|j|ch|chh)$/.test(n.r))) return;
      s.r = { ch: 'ts', j: 'dz', jh: 'dzh' }[s.r];
    });
    // The silent a. At the end of a word of two vowels or more (kept after a cluster ending in r, y, v, n or m:
    // मित्र mitra, लग्न lagna, प्रश्न prashna), then from the right, wherever it stands between a vowel and a consonant
    // on one side and a consonant and a vowel on the other.
    const V = out.filter(s => s.t === 'V');
    const last = out[out.length - 1];
    if (last && last.inherent && !last.nasal && V.length > 1) {
      const c1 = out[out.length - 2], c0 = out[out.length - 3];
      const cluster = c0 && c0.t === 'C' && c1 && c1.t === 'C';
      if (!(cluster && /^[yrvnm]$/.test(c1.r))) last.gone = true;
    }
    const live = s => s && s.t === 'V' && !s.gone;
    for (let i = out.length - 2; i >= 2; i--) {
      const s = out[i];
      if (!s.inherent || s.gone || s.nasal) continue;
      // (a y after the consonant makes no difference: तुमच्या tumchyaa)
      const j = out[i + 2]?.r === 'y' ? i + 3 : i + 2;
      if (out[i - 1].t === 'C' && live(out[i - 2]) && !out[i - 2].ncons && out[i + 1]?.t === 'C' && live(out[j])) s.gone = true;
    }
    return out;
  }
  const said = s => (s.t === 'V' ? (s.gone ? '' : s.r2 || s.r) : s.r);

  // One word in the guide's letters.
  function word(w) {
    const key = NFD(w);
    if (SAID[key] != null) return SAID[key];
    // each part of a joined word on its own: कौन-सा kaun-saa
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const seg = segments(key);
    let out = '';
    seg.forEach((s, i) => {
      let r = said(s);
      // two vowels side by side are said one after the other: आई aa-ee, पाऊस paa-oos
      if (s.t === 'V' && s.initial && i > 0 && r !== 'i') r = '-' + r;
      out += r;
    });
    return out;
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Devanagari, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const sounds = seg.filter(s => s.t === 'C' || !s.gone);
    const vi = sounds.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    sounds.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(s); return; }
      const run = nextV - prevV - 1, pos = i - prevV; // 1-based place in the run of consonants
      if (pos === run) groups[k].push(s); else groups[k - 1].push(s);
    });
    // The Devanagari of each syllable: each sound's own letters; the gone a's have none.
    const srcOf = new Map();
    seg.forEach(s => srcOf.set(s, s.src));
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => srcOf.get(s)).join(''), text: g.map(said).join(''), long: !!v && (LONG.has(v.r) || !!v.nasal && LONG.has(v.r)) };
    });
  }

  const LETTER = '\u0900-\u0963\u0970-\u097F';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'mr',
    bcp47: 'mr-IN',
    name: 'Marathi',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Manohar and Aarohi, until native
    // recordings replace them).
    speakers: { male: 'Rohan', female: 'Meera' },
    testPhrase: 'नमस्कार! तुम्ही कसे आहात?',
    // Anything that is not part of a word: Devanagari letters and marks are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without the dot below, the moon-dot, punctuation or spaces.
    speechNorm: s => NFD(s).replace(/\u093C/g, '').replace(/\u0901/g, '\u0902').replace(/[\s.,!?…'"“”:;()—–।-]/g, ''),
    syncUrl: 'https://learn-marathi-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (आ ा: the letter and its vowel mark).
    part(it, text) {
      const t = [...NFD(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFD(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFD(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          // a consonant card does not light a consonant with a dot below (ज is not ज़), nor the dot alone
          if (f.length === 1 && isCons(f[0]) && t[i + 1] === NUKTA) continue;
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: Devanagari.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', matra: 'vowel sign', cons: 'letter', breath: 'letter', curl: 'letter', dot: 'letter', join: 'letter group', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Devanagari letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFD(text).replace(WORD, word).replace(/।/g, '.').replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Devanagari has no capitals).
    wordKey(text, from, to) {
      return NFD(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // Marathi changes for who is speaking and who is spoken to: मी दमलो / मी दमले (a man / a woman says
    // "I'm tired"), तू कसा आहेस? / तू कशी आहेस? (how are you, to a man / to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
