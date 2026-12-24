// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Marathi, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["नमस्कार! तू {>बरा|बरी} आहेस का?", "Hello! Are you well?"], ["माझं नाव सुरेश आहे.", "My name is Suresh."], ["धन्यवाद, मी {बरा|बरी} आहे.", "Thank you, I'm fine."], ["शुभ रात्री, आई.", "Good night, mum."]),
  S("getting-by", ["मला इंग्रजी येतं.", "I know English."], ["मला मराठी येत नाही.", "I don't know Marathi."], ["हळू हळू पुन्हा सांगा.", "Please say it again slowly."], ["समजलं का?", "Do you understand?"]),
  S("numbers", ["मी वीस {वर्षांचा|वर्षांची} आहे.", "I'm twenty."], ["किती? पाच?", "How many? Five?"], ["तीन आणि चार सात.", "Three and four is seven."], ["एकशे एक.", "A hundred and one."]),
  S("money", ["हे खूप स्वस्त आहे.", "This is very cheap."], ["माझ्याकडे कार्ड नाही.", "I don't have a card."], ["पन्नास रुपये द्या.", "Give me fifty rupees, please."], ["ते कितीला आहे?", "How much is that?"]),
  S("want-have-can", ["मला कॉफी नको.", "I don't want coffee."], ["तुला वेळ आहे का?", "Do you have time?"], ["मला आता जायला हवं.", "I have to go now."], ["मला चहा आवडतो.", "I like tea."]),
  S("question-words", ["तो कुठे आहे?", "Where is he?"], ["ते काय आहे?", "What is that?"], ["तू का {>चाललास|चाललीस}?", "Why are you going?"], ["तू कधी येणार?", "When are you coming?"]),
  S("cafe", ["दोन कॉफी द्या.", "Two coffees, please."], ["कॉफी थंड आहे.", "The coffee is cold."], ["साखर नको, धन्यवाद.", "No sugar, thank you."], ["चहा खूप छान आहे.", "The tea is very good."]),
  S("food", ["मी भात खात नाही.", "I don't eat rice."], ["मासे खूप छान आहेत.", "The fish is very good."], ["अजून थोडं वरण द्या.", "A little more dal, please."], ["मला मिठाई आवडते.", "I like sweets."]),
  S("market", ["टोमॅटो कितीला आहेत?", "How much are the tomatoes?"], ["लाल रंग आहे का?", "Do you have the colour red?"], ["मी ते {घेतो|घेते}.", "I'll take that one."], ["उद्या दुकान उघडं आहे का?", "Is the shop open tomorrow?"]),
  S("directions", ["देऊळ जवळच आहे.", "The temple is nearby."], ["उजवीकडे वळा, मग सरळ जा.", "Turn right, then go straight."], ["स्टेशन खूप लांब आहे.", "The station is very far."], ["तिथे नाही, इथे.", "Not there: here."]),
  S("transport", ["ही बस पुण्याला जाते का?", "Does this bus go to Pune?"], ["ट्रेन कधी येणार?", "When will the train come?"], ["रिक्षाने दहा मिनिटं.", "Ten minutes by auto."], ["तिथे थांबा, दादा.", "Stop there, please, brother."]),
  S("airport", ["माझी फ्लाइट उद्या आहे.", "My flight is tomorrow."], ["मी इथे एक आठवडा असेन.", "I'll be here a week."], ["माझी बॅग कुठे आहे?", "Where is my bag?"], ["मी कामासाठी {आलो|आले} नाही.", "I haven't come for work."]),
  S("hotel", ["रूम खूप लहान आहे.", "The room is very small."], ["चावी कुठे आहे?", "Where is the key?"], ["गरम पाणी आहे का?", "Is there hot water?"], ["दोन रात्रींसाठी रूम हवी आहे.", "I want a room for two nights."]),
  S("about-you", ["मी मुंबईत {राहतो|राहते}.", "I live in Mumbai."], ["तू {>विद्यार्थी|विद्यार्थिनी} आहेस का?", "Are you a student?"], ["मला मराठी खूप आवडतं.", "I like Marathi very much."], ["तुमचं लग्न झालं आहे का?", "Are you married?"]),
  S("family", ["माझे बाबा डॉक्टर आहेत.", "My dad is a doctor."], ["मला बहीण नाही.", "I don't have a sister."], ["हा माझा लहान भाऊ.", "This is my younger brother."], ["आजी कुठे आहे?", "Where is grandma?"]),
  S("free-time", ["मी रोज फिरायला {जातो|जाते}.", "I go for a walk every day."], ["तुला पोहता येतं का?", "Do you know how to swim?"], ["मला क्रिकेट आवडत नाही.", "I don't like cricket."], ["गाणी ऐकूया का?", "Shall we listen to some songs?"]),
  S("days", ["आज शुक्रवार आहे.", "Today is Friday."], ["उद्या सुट्टी नाही.", "Tomorrow isn't a holiday."], ["मी सकाळी काम {करतो|करते}.", "I work in the morning."], ["परवा भेटू.", "See you the day after tomorrow."]),
  S("telling-time", ["आता दोन वाजले.", "It's two o'clock now."], ["ट्रेन साडेचार वाजता आहे.", "The train is at half past four."], ["मी दहा मिनिटांत {येतो|येते}.", "I'm coming in ten minutes."], ["उशीर झाला, चला.", "It's late, let's go."]),
  S("weather", ["काल खूप थंडी होती.", "It was very cold yesterday."], ["उद्या पाऊस पडेल.", "It will rain tomorrow."], ["आता ऊन नाही.", "There's no sun now."], ["मला पाऊस आवडतो.", "I like the rain."]),
  S("feelings", ["तू {>दमलास|दमलीस} का?", "Are you tired?"], ["आज मी कामात नाही.", "I'm not busy today."], ["मला खूप भीती वाटतेय.", "I'm very scared."], ["आईला झोप येतेय.", "Mum is sleepy."]),
  S("health", ["माझं पोट दुखत नाही.", "My stomach doesn't hurt."], ["डॉक्टर कुठे आहेत?", "Where is the doctor?"], ["मला हॉस्पिटलला जायचं आहे.", "I want to go to the hospital."], ["तुला ताप आहे का?", "Do you have a fever?"]),
  S("phone", ["माझा फोन नंबर लिहा.", "Write down my phone number."], ["मी नंतर मेसेज {पाठवतो|पाठवते}.", "I'll send a message later."], ["तुमचं बोलणं ऐकू येत नाही.", "I can't hear what you're saying."], ["कोण आहे? सुरेश?", "Who is it? Suresh?"]),
  S("city", ["देऊळ कुठे आहे?", "Where is the temple?"], ["मुंबई खूप सुंदर शहर आहे.", "Mumbai is a very beautiful city."], ["बाजार जवळच आहे.", "The market is nearby."], ["इथे फोटो काढू नका.", "Please don't take photos here."]),
  S("faith", ["आईचा देवावर विश्वास आहे.", "Mum believes in God."], ["उद्या नाताळ आहे.", "Tomorrow is Christmas."], ["हे देऊळ खूप सुंदर आहे.", "This temple is very beautiful."], ["आम्ही चर्चला चाललोय.", "We're going to church."]),
  S("reactions", ["खरंच? भारी!", "Really? Super!"], ["असं नाही.", "It's not like that."], ["अरे देवा, काय झालं?", "Oh no, what happened?"], ["कदाचित उद्या.", "Maybe it's tomorrow."]),
  S("home", ["स्वयंपाकघर कुठे आहे?", "Where is the kitchen?"], ["जेवण खूप छान आहे.", "The food is very good."], ["माझं घर लहान आहे.", "My house is small."], ["कॉफी तयार आहे!", "The coffee is ready!"]),
  S("problems", ["माझी बॅग हरवली.", "My bag is lost."], ["पोलिसांना बोलवा!", "Call the police!"], ["फोन चालत नाही.", "The phone isn't working."], ["इथे लाइट नाही.", "There's no power here."]),
  S("opinions", ["मला ते आवडलं नाही.", "I didn't like that."], ["मराठी अवघड नाही.", "Marathi isn't difficult."], ["तुमचं चुकलं.", "You're wrong."], ["हे खूप महत्त्वाचं आहे.", "This is very important."]),
  S("work", ["काम आठ वाजता सुरू होतं.", "Work starts at eight."], ["आज काम नाही.", "There's no work today."], ["दोन वाजता मीटिंग आहे.", "There's a meeting at two."], ["माझे बॉस खूप चांगले आहेत.", "My boss is very nice."]),
  S("describing", ["ही रूम खूप मोठी आहे.", "This room is very big."], ["माझी गाडी जुनी आहे.", "My car is old."], ["पाणी थंड आहे.", "The water is cold."], ["घर स्वच्छ आहे.", "The house is clean."]),
  S("past", ["काल मी बाजारात {गेलो|गेले}.", "Yesterday I went to the market."], ["आम्ही मासे खाल्ले.", "We ate fish."], ["तू कुठे {>होतास|होतीस}?", "Where were you?"], ["मी एक पुस्तक वाचलं.", "I read a book."]),
  S("future", ["मी उद्या फोन {करतो|करते}.", "I'll call tomorrow."], ["शनिवारी जाऊया.", "Let's go on Saturday."], ["तू येणार नाहीस का?", "Won't you come?"], ["पुढच्या वर्षी मी मुंबईत असेन.", "Next year I'll be in Mumbai."]),
  S("doing-now", ["आई काय करतेय?", "What is mum doing?"], ["मी गाणी {ऐकतोय|ऐकतेय}.", "I'm listening to songs."], ["मुलं खेळतायत.", "The children are playing."], ["तो झोपलाय.", "He's sleeping."]),
  S("comparing", ["हे त्यापेक्षा स्वस्त आहे.", "This is cheaper than that."], ["मुंबई मोठी आहे.", "Mumbai is big."], ["माझा भाऊ माझ्यापेक्षा उंच आहे.", "My brother is taller than me."], ["दोन्ही सारखेच आहेत.", "The two are the same."]),
  S("connectors", ["मी {दमलो|दमले}, पण खूश आहे.", "I'm tired, but I'm happy."], ["पाऊस पडतोय, म्हणून मी घरी आहे.", "It's raining, so I'm at home."], ["वेळ असेल तर सिनेमा बघूया.", "If there's time, let's see a film."], ["ते पण येणार आहेत.", "They're coming too."]),
  S("story", ["एके दिवशी एक मुलगा दुकानात गेला.", "One day a boy went to the shop."], ["अचानक लाइट गेली.", "Suddenly the power went."], ["शेवटी सगळं छान झालं.", "In the end everything was fine."], ["मग तो घरी आला.", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
