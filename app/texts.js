// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Marathi, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["उघडं आहे", null, "Open"],
    ["आज बंद आहे", null, "Closed today"],
    ["बाहेर जायचा रस्ता", null, "Exit"],
    ["टॉयलेट", null, "Toilet"],
    ["मेडिकल", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Meera introduces herself", kind: "An introduction", lines: [
    ["नमस्कार! माझं नाव मीरा आहे.", null, "Hello! My name is Meera."],
    ["मी मुंबईत राहते.", null, "I live in Mumbai."],
    ["मी तीस वर्षांची आहे, आणि मी शिक्षिका आहे.", null, "I'm thirty, and I'm a teacher."],
    ["माझं लग्न झालं आहे, आणि मला दोन मुलं आहेत.", null, "I'm married and I have two children."],
    ["मला संगीत आवडतं.", null, "I like music."],
  ], questions: [
    ["How old is Meera?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["नमस्कार! माफ कर, उशीर झाला.", null, "Hi! Sorry, I'm late."],
    ["खूप पाऊस पडतोय.", null, "It's raining a lot."],
    ["मी बसमध्ये आहे.", null, "I'm on the bus."],
    ["मी दहा मिनिटांत कॅफेमध्ये येतोय.", null, "I'll be at the café in ten minutes."],
    ["मला खूप भूक लागली आहे! नंतर भेटू!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["बाजारात जा, प्लीज.", null, "Please go to the market."],
    ["आपल्याला ब्रेड, दूध आणि अंडी हवी आहेत.", null, "We need bread, milk and eggs."],
    ["आणि एक किलो टोमॅटो.", null, "And a kilo of tomatoes."],
    ["मासे घेऊ नको, खूप महाग आहेत.", null, "Don't buy fish: it's too expensive."],
    ["धन्यवाद! संध्याकाळी भेटू.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Pune", kind: "A message", lines: [
    ["नमस्कार! मी आता पुण्यात आहे.", null, "Hi! I'm in Pune now."],
    ["मी पहिल्यांदाच इथे आले, खूप सुंदर आहे.", null, "This is my first time here, and it's very beautiful."],
    ["काल मी संग्रहालयात गेले.", null, "Yesterday I went to the museum."],
    ["जेवण खूप छान आहे, आणि स्वस्त आहे.", null, "The food is very good, and it's cheap."],
    ["उद्या पाऊस पडेल, म्हणून मी हॉटेलमध्ये राहणार.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["मला तुझी आठवण येते!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["नमस्कार, बाळा! आज {>कसा|कशी} आहेस?", null, "Hello, my dear! How are you today?"],
    ["आई म्हणते, तुला ताप आहे.", null, "Your mum says you have a fever."],
    ["चहा पी आणि खूप झोप.", null, "Drink tea and sleep a lot."],
    ["उद्या कामाला जाऊ नको.", null, "Don't go to work tomorrow."],
    ["मी तुझ्यासाठी प्रार्थना करते.", null, "I'm praying for you."],
    ["लवकर {>बरा|बरी} हो! देव तुझं भलं करो!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["एके दिवशी राधा बाजारात गेली.", null, "One day Radha went to the market."],
    ["अचानक ती म्हणाली: \"माझं पाकीट कुठे आहे?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["तिला खूप काळजी वाटली.", null, "She was very worried."],
    ["एक माणूस म्हणाला: \"हे तुमचं पाकीट आहे का?\"", null, "A man said: “Is this your wallet?”"],
    ["\"हो! धन्यवाद!\" राधा म्हणाली.", null, "“Yes! Thank you!” said Radha."],
    ["शेवटी ती खूश झाली. \"देवाची कृपा!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Radha go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
