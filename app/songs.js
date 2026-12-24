// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Marathi), en (meaning), gloss: [English, Marathi] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "length",
    title: "मन, मान",
    titleEn: "The short a and long aa chant",
    artist: "A chant · written for this app",
    source: '',
    video: '',
    about: "Marathi's short a is the quick a of about; the long aa is the a of father, held twice as long. Clap once for the short one and twice for the long one.",
    sections: [
      { name: "Chant", lines: [
        { th: "मन, मान", en: "mind, neck", gloss: [["mind", "मन"], ["neck", "मान"]] },
        { th: "दर, दार", en: "rate, door", gloss: [["rate", "दर"], ["door", "दार"]] },
        { th: "पण, पान", en: "but, leaf", gloss: [["but", "पण"], ["leaf", "पान"]] },
        { th: "बस, बास", en: "enough, smell", gloss: [["enough", "बस"], ["smell", "बास"]] },
      ] },
    ],
    words: [
      { id: "song-daar", en: "a door", th: "दार" },
      { id: "song-paan", en: "a leaf", th: "पान" },
    ],
  },
  {
    id: "paus",
    title: "ये रे ये रे पावसा",
    titleEn: "Come, rain, come",
    artist: "Nursery rhyme · traditional",
    source: yt("ये रे ये रे पावसा मराठी बालगीत"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Every child in Maharashtra sings it when the first clouds of June come up. The rain is offered a coin; the coin turns out to be a bad one, and the rain comes anyway, hard.",
    sections: [
      { name: "Verse", lines: [
        { th: "ये रे ये रे पावसा,", en: "Come, come, oh rain,", gloss: [["Come", "ये"], ["rain", "पावसा"]] },
        { th: "तुला देतो पैसा.", en: "I'll give you a coin.", gloss: [["I'll give", "देतो"], ["you", "तुला"], ["a coin", "पैसा"]] },
        { th: "पैसा झाला खोटा,", en: "The coin turned out bad,", gloss: [["The coin", "पैसा"], ["turned out", "झाला"], ["bad", "खोटा"]] },
        { th: "पाऊस आला मोठा!", en: "the rain came down big!", gloss: [["the rain", "पाऊस"], ["came", "आला"], ["big", "मोठा"]] },
      ] },
    ],
    words: [
      { id: "song-ye-re", en: "come! (to a boy or a man you know)", th: "ये रे!" },
      { id: "song-coin", en: "a coin", th: "पैसा" },
      { id: "song-false", en: "false, bad", th: "खोटा" },
    ],
  },
  {
    id: "adgula",
    title: "अडगुलं मडगुलं",
    titleEn: "Adgula, madgula",
    artist: "Baby rhyme · traditional",
    source: yt("अडगुलं मडगुलं मराठी बडबड गीत"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A rhyme for bathing and dressing a baby. The first words mean nothing: they are only there to make the baby laugh. The tit is the little black dot that keeps a child from the evil eye.",
    sections: [
      { name: "Verse", lines: [
        { th: "अडगुलं मडगुलं,", en: "Adgula, madgula,", gloss: [["Adgula", "अडगुलं"], ["madgula", "मडगुलं"]] },
        { th: "सोन्याचं कडगुलं,", en: "a little bangle of gold,", gloss: [["of gold", "सोन्याचं"], ["bangle", "कडगुलं"]] },
        { th: "रुप्याचा वाळा,", en: "an anklet of silver,", gloss: [["of silver", "रुप्याचा"], ["anklet", "वाळा"]] },
        { th: "तान्ह्या बाळा, तीट लावा!", en: "for the little baby: put on a dot!", gloss: [["the little", "तान्ह्या"], ["baby", "बाळा"], ["dot", "तीट"], ["put on", "लावा"]] },
      ] },
    ],
    words: [
      { id: "song-gold", en: "gold", th: "सोनं" },
      { id: "song-silver", en: "silver", th: "चांदी" },
    ],
  },
  {
    id: "vrukshavalli",
    title: "वृक्षवल्ली आम्हां सोयरे",
    titleEn: "Trees and vines are our kin",
    artist: "Tukaram · 17th century",
    source: yt("वृक्षवल्ली आम्हां सोयरे वनचरे तुकाराम"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "An abhang of Tukaram, the grocer from Dehu who became Maharashtra's best-loved poet. He sings that in the forest he is among family. Pilgrims still sing his verses on the long walk to Pandharpur every summer.",
    sections: [
      { name: "Verse", lines: [
        { th: "वृक्षवल्ली आम्हां सोयरे वनचरे", en: "Trees and vines are our kin, and the creatures of the forest;", gloss: [["Trees and vines", "वृक्षवल्ली"], ["our", "आम्हां"], ["kin", "सोयरे"], ["creatures of the forest", "वनचरे"]] },
        { th: "पक्षी ही सुस्वरे आळविती", en: "the birds too call out in sweet voices.", gloss: [["the birds", "पक्षी"], ["too", "ही"], ["in sweet voices", "सुस्वरे"], ["call out", "आळविती"]] },
      ] },
    ],
    words: [
      { id: "song-tree", en: "a tree", th: "झाड" },
      { id: "song-bird", en: "a bird", th: "पक्षी" },
    ],
  },
  {
    id: "psalm23",
    title: "परमेश्वर माझा मेंढपाळ आहे",
    titleEn: "The Lord is my shepherd (Psalm 23)",
    artist: "From the old Marathi Bible",
    source: yt("स्तोत्र 23 मराठी परमेश्वर माझा मेंढपाळ आहे"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first two verses of the Psalm, close to the wording Marathi churches have used for over a hundred years.",
    sections: [
      { name: "Verse", lines: [
        { th: "परमेश्वर माझा मेंढपाळ आहे,", en: "The Lord is my shepherd,", gloss: [["The Lord", "परमेश्वर"], ["is", "आहे"], ["my", "माझा"], ["shepherd", "मेंढपाळ"]] },
        { th: "मला काही उणे पडणार नाही.", en: "I shall not want for anything.", gloss: [["shall", "पडणार"], ["not", "नाही"], ["want", "उणे"], ["anything", "काही"]] },
        { th: "तो मला हिरव्या कुरणात बसवतो,", en: "He makes me lie down in green pastures,", gloss: [["He", "तो"], ["me", "मला"], ["green", "हिरव्या"], ["pastures", "कुरणात"]] },
        { th: "तो मला संथ पाण्यावर नेतो.", en: "he leads me beside still waters.", gloss: [["leads", "नेतो"], ["still", "संथ"], ["waters", "पाण्यावर"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "परमेश्वर" },
      { id: "song-shepherd", en: "a shepherd", th: "मेंढपाळ" },
      { id: "song-green", en: "green pastures", th: "हिरवी कुरणं" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
