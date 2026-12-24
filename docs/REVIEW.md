# Checking the Marathi: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Marathi: *तुम्ही* with strangers, *तू* with friends, and the English words people really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*माझं नाव* → *maadzha naav*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `nice-to-meet` | *तुम्हाला भेटून आनंद झाला*: natural when meeting someone? |
| `goodbye` | *येतो* / *येते*, answered *या हं*: still what people say on leaving? |
| `excuse-me` | *ऐका ना!* to a stranger in the street: polite enough? |
| `where-from` | *तुम्ही कुठले?* to a woman as well? |
| `card` | *कार्ड चालेल का?* |
| `keep-change` | *सुटे राहू द्या*: what you would say to a driver? |
| `exit` | *बाहेर जायचा रस्ता कुठे आहे?* |
| `not-working`, `fan-not-working` | *चालत नाही* for machines |
| `promise` | *मी वचन देतो*: too solemn between friends? |
| `super` | *भारी!*: fine for a beginner to say? |
| `come-on`, `coming` | *चल, जाऊया*; *आलो!* for I'm coming |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *देवाची इच्छा असेल तर*, *देव तुमचं भलं करो*, *देवाची कृपा!* Is it fair to everyone, and is it what believers say? |
| `story-over` | *साठा उत्तराची कहाणी सुफळ संपूर्ण*: explained rightly? |
| *च*, *ज* and *झ* in the guide | *ts* or *ch*, *dz* or *j* for every word: any wrong? See the list `SOFT` in app/lang.js. |
| `paus`, `adgula` (songs) | The rhymes: the words as children sing them? There are several versions. |
| `vrukshavalli` (song) | The two lines of Tukaram, as they are printed? |
| `psalm23` | Psalm 23:1–2 was written from memory: please check it against a printed Marathi Bible. |
