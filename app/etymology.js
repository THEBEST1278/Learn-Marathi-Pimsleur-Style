// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Marathi builds words from pieces, many of them from Sanskrit, and borrows freely from Persian, Arabic,
// Portuguese and English: धन्य, blessed, and वाद, saying, give धन्यवाद, thank you; डाक, the post, and घर,
// a house, give डाकघर, a post office. Once you know the pieces, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Marathi or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Marathi teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "नमस्कार": { en: "hello", parts: [["नमः", null, "Sanskrit: a bow"], ["कार", null, "a doing, a making"]], note: "The making of a bow. चमत्कार, a miracle, is a making of wonder." },
  "धन्यवाद": { en: "thank you", parts: [["धन्य", null, "blessed, fortunate"], ["वाद", null, "a saying"]], note: "A saying of blessing." },
  "आनंद": { en: "joy", parts: [["आ", null, "fully"], ["नंद", null, "to be glad (Sanskrit)"]], note: "नंदन, a son, is one who brings gladness." },
  "मुंबई": { en: "Mumbai", parts: [["मुंबा", null, "the goddess Mumba"], ["आई", null, "mother"]], note: "Mother Mumba, the goddess of the fishing people who lived on the islands first. Her temple still stands in the middle of the city." },
  "महाराष्ट्र": { en: "Maharashtra", parts: [["महा", null, "great"], ["राष्ट्र", null, "a country, a nation"]], note: "The great country." },
  "सोमवार": { en: "Monday", parts: [["सोम", null, "the moon (Sanskrit)"], ["वार", null, "a day of the week"]], note: "Moon-day, like English Monday." },
  "मंगळवार": { en: "Tuesday", parts: [["मंगळ", null, "Mars"], ["वार", null, "a day of the week"]], note: "Mars-day, as French mardi is." },
  "बुधवार": { en: "Wednesday", parts: [["बुध", null, "Mercury"], ["वार", null, "a day of the week"]], note: "Mercury-day, as French mercredi is." },
  "गुरुवार": { en: "Thursday", parts: [["गुरु", null, "Jupiter; also: a teacher"], ["वार", null, "a day of the week"]], note: "Jupiter-day, as French jeudi is. Jupiter is the teacher of the gods." },
  "शुक्रवार": { en: "Friday", parts: [["शुक्र", null, "Venus"], ["वार", null, "a day of the week"]], note: "Venus-day, as French vendredi is." },
  "शनिवार": { en: "Saturday", parts: [["शनि", null, "Saturn"], ["वार", null, "a day of the week"]], note: "Saturn-day, like English Saturday." },
  "रविवार": { en: "Sunday", parts: [["रवि", null, "the sun"], ["वार", null, "a day of the week"]], note: "Sun-day, like the English." },
  "साडेतीन": { en: "half past three; three and a half", parts: [["साडे", null, "and a half"], ["तीन", null, "three"]], note: "Works with every number from three up: साडेचार, four and a half. One and a half and two and a half have words of their own: दीड and अडीच." },
  "सव्वादोन": { en: "quarter past two; two and a quarter", parts: [["सव्वा", null, "and a quarter"], ["दोन", null, "two"]] },
  "पावणेचार": { en: "quarter to four; three and three quarters", parts: [["पावणे", null, "less a quarter"], ["चार", null, "four"]] },
  "शाकाहारी": { en: "vegetarian", parts: [["शाक", null, "greens, vegetables"], ["आहार", null, "food, a diet"], ["-ई", null, "(one who)"]], note: "One whose food is greens. मांसाहारी, one whose food is meat, is a meat eater." },
  "संग्रहालय": { en: "a museum", parts: [["संग्रह", null, "a collection"], ["आलय", null, "a house, a home"]], note: "A house of collections. आलय is in हिमालय, the house of snow, and विद्यालय, the house of learning, a school." },
  "स्वयंपाक": { en: "cooking", parts: [["स्वयं", null, "oneself"], ["पाक", null, "cooking (Sanskrit)"]], note: "Cooking done with one's own hands." },
  "स्वयंपाकघर": { en: "a kitchen", parts: [["स्वयंपाक", null, "cooking"], ["घर", null, "a house"]], note: "The cooking house." },
  "विद्यार्थी": { en: "a student (a man)", parts: [["विद्या", null, "learning"], ["अर्थी", null, "one who seeks"]], note: "One who seeks learning. A woman is विद्यार्थिनी." },
  "समुद्रकिनारा": { en: "a beach", parts: [["समुद्र", null, "the sea"], ["किनारा", null, "an edge, a shore (Persian)"]], note: "The edge of the sea." },
  "वडापाव": { en: "vada pav", parts: [["वडा", null, "a fried ball of potato"], ["पाव", null, "bread"]], note: "पाव came with the Portuguese, whose word for bread is pão." },
  "पुरणपोळी": { en: "puran poli", parts: [["पुरण", null, "a sweet filling, a stuffing"], ["पोळी", null, "a thin flat bread"]], note: "पोळी is also the everyday word for a chapati." },
  "पावसाळा": { en: "the rainy season", parts: [["पाऊस", null, "rain"], ["-आळा", null, "a season"]], note: "The same ending makes हिवाळा, winter, and उन्हाळा, summer." },
  "उन्हाळा": { en: "summer", parts: [["ऊन", null, "sunshine"], ["-आळा", null, "a season"]], note: "Sunshine-season." },
  "शुभेच्छा": { en: "good wishes", parts: [["शुभ", null, "good, lucky"], ["इच्छा", null, "a wish"]], note: "शुभ रात्री, good night, begins the same way." },
  "नाताळ": { en: "Christmas", parts: [["natal", null, "Portuguese: Christmas"]], note: "Portugal held the coast near Mumbai and Goa for centuries, and left Marathi नाताळ, पाव, bread, and चावी, a key." },
  "चावी": { en: "a key", parts: [["chave", null, "Portuguese: a key"]], note: "From the Portuguese on the coast. The old Marathi word is किल्ली." },
  "बटाटा": { en: "a potato", parts: [["batata", null, "Portuguese: a potato"]], note: "Potatoes came to India with the Portuguese, from America, and so did their name." },
  "गणपती": { en: "Ganpati, Ganesh", parts: [["गण", null, "a crowd, a people"], ["पती", null, "a lord, a husband"]], note: "Lord of the people." },
  "गुढीपाडवा": { en: "Gudhi Padwa, the Marathi New Year", parts: [["गुढी", null, "a flag, a banner"], ["पाडवा", null, "the first day after the new moon"]], note: "The day of the banner." },
  "दिवाळी": { en: "Diwali", parts: [["दिवा", null, "a lamp"], ["आळी", null, "a row"]], note: "A row of lamps." },
  "महत्त्वाचं": { en: "important", parts: [["महत्त्व", null, "greatness, importance"], ["-चं", null, "of"]], note: "Of importance. The ending -चं makes 'of' in every such phrase: मुंबईचं, of Mumbai." },
  "शेंगदाणे": { en: "peanuts", parts: [["शेंग", null, "a pod"], ["दाणा", null, "a seed, a grain"]], note: "Pod-seeds." },
  "उजवीकडे": { en: "to the right", parts: [["उजवा", null, "right"], ["-कडे", null, "towards"]], note: "डावीकडे, to the left, is made the same way." },
  "हरकत": { en: "an objection", parts: [["haraka", null, "Arabic: a movement"]], note: "It came through Persian. In Arabic it is still a movement." },
  "पाकीट": { en: "a wallet, a packet", parts: [["packet", null, "English: packet"]] },
  "खोकला": { en: "a cough", parts: [["खो खो", null, "the sound of coughing"]], note: "The word is the sound itself." },
  "भारी": { en: "great! (slang); heavy", parts: [["भार", null, "a load, a weight"], ["-ई", null, "(having it)"]], note: "An expensive saree is भारी too." },
  "किल्ला": { en: "a fort", parts: [["qal'a", null, "Arabic: a fort"]], note: "From Arabic through Persian: Alcalá in Spain is the same word." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "वार", en: "a day of the week", words: [["सोमवार", null, "Monday"], ["मंगळवार", null, "Tuesday"], ["शुक्रवार", null, "Friday"], ["रविवार", null, "Sunday"]] },
  { root: "-कडे", en: "towards", words: [["उजवीकडे", null, "to the right"], ["डावीकडे", null, "to the left"], ["माझ्याकडे", null, "with me, to me"], ["इकडे", null, "this way"]] },
  { root: "घर", en: "a house", words: [["स्वयंपाकघर", null, "a kitchen: cooking house"], ["देवघर", null, "the prayer corner: god's house"], ["घरी", null, "at home"], ["घरून", null, "from home"]] },
  { root: "साडे", en: "and a half", words: [["साडेतीन", null, "three and a half"], ["साडेचार", null, "four and a half"], ["साडेसहा", null, "six and a half"]] },
  { root: "आळा", en: "a season", words: [["पावसाळा", null, "the rainy season"], ["उन्हाळा", null, "summer"], ["हिवाळा", null, "winter"]] },
  { root: "अर्थी", en: "one who seeks", words: [["विद्यार्थी", null, "a student: seeks learning"], ["विद्यार्थिनी", null, "a student (a woman)"], ["स्वार्थी", null, "selfish: seeks for oneself"]] },
  { root: "आलय", en: "a house of", words: [["संग्रहालय", null, "a museum"], ["विद्यालय", null, "a school: a house of learning"], ["हिमालय", null, "the Himalaya: the house of snow"]] },
  { root: "शुभ", en: "good, lucky", words: [["शुभ रात्री", null, "good night"], ["शुभेच्छा", null, "good wishes"], ["शुभ सकाळ", null, "good morning"]] },
  { root: "महा", en: "great", words: [["महाराष्ट्र", null, "Maharashtra: the great country"], ["महाराज", null, "a great king"], ["महासागर", null, "an ocean: a great sea"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
