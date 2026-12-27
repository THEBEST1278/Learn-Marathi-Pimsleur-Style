# Learn Marathi by Ear

*ऐकत ऐकत मराठी शिका*

A free, audio-first course in **spoken Marathi**, the everyday language of Mumbai, Pune and all of Maharashtra,
learned **by listening and speaking, with no reading required at the start**. **Every phrase comes with a
pronunciation guide in English letters**: *माझं नाव* is *maadzha naav*. Long vowels are doubled (*aa*, *ee*, *oo*), and
capitals are said with the tongue curled back (*T*, *D*, *N*, *L*).

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Marathi.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Devanagari script, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Devanagari by `app/lang.js`, so there is nothing to keep in step by
  hand. The rules know the silent *a* (*करतो* karto), the dot that brings it back (*माझं* maadzha), the two sounds of
  *च* and *ज* (*पाच* paats, *मिरची* mirchee), and dots that are only written (*लोकांना* lokaanaa). Words that break the
  rules are listed in `SAID`, and words that keep *ch* and *j* (*चार*, *चहा*) in `SOFT`.
- **Long and short vowels** matter: *मन* man is the mind, *मान* maan the neck. **Letters › Long and short** shows which
  syllable is long, pairs one length apart, and the sounds that surprise a beginner; **Listen › Long or short**
  trains the ear for it.
- **Letters** ([app/letters.js](app/letters.js)): 51 cards in 7 groups: the vowels with their signs, the
  consonants, the ones with a puff of air, the curled-back ones, and letters that join. **Read** shows phrases you
  know by ear in Devanagari.
- **Listen › Tricky sounds:** 12 pairs one sound apart: a puff of air or none (*दार* / *धार*), *t n* or *T N* (*वात* /
  *वाट*), *l* or *L* (*वेल* / *वेळ*), *s* or *ts* (*पास* / *पाच*), short or long (*कर* / *कार*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Marathi → English) and *How do you say…?* (English → Marathi).
- **Polite and friendly.** With people you don't know, *तुम्ही*; with friends and children, *तू*. Each meaning says
  which one a phrase is.
- **A man and a woman** say many things differently (*मी दमलो*, *मी दमले*). You learn the forms of the voice you pick,
  and hear both.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): *वार*, a day of the week, in the days named for the moon, the sun
  and the planets; *आळा*, a season, in *पावसाळा* and *उन्हाळा*; *घर*, a house, in *स्वयंपाकघर*, a kitchen.
- **Songs:** a short-and-long vowel chant, the rain rhyme *ये रे ये रे पावसा*, the baby rhyme *अडगुलं मडगुलं*, two lines of
  Tukaram (17th century), and Psalm 23:1–2 in the old Marathi Bible.

### The voices

Microsoft's Marathi neural voices, Manohar (called Rohan here) and Aarohi (Meera), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 523 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 51 letter cards, 12 sound pairs, 40 word stories and 9 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Marathi the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Letters tab
app/tones.js            long and short vowels, the sound cards and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/mr.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', 'I want tea', 'मला चहा हवा आहे.', 'Literally: to me, tea is wanted.'),
I('im-fine', "I'm fine", 'मी {बरा|बरी} आहे.'),   // a man | a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
