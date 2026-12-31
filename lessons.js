// Word-by-word breakdowns for each phrase, shown on the page (index.html).
// Each lesson has:
//   parts - the phrase split into pieces, each with its meaning
//   note  - how the pieces work, in English (the rule you can reuse elsewhere)
//   hi    - the same explanation in Hindi
// Keys must match the "roman" text in phrases.js exactly.

const LESSONS = {};
function add(roman, parts, note, hi) { LESSONS[roman] = { parts, note, hi }; }

// Greetings
add("Subhodayam", [["Subhodayam", "good morning"]],
  "Subha (auspicious) + udayam (dawn). Telugu greets by the time of day, like Hindi 'Shubh prabhat'.",
  "शुभ + उदय, यानी सुबह की शुभकामना, जैसे 'शुभ प्रभात'।");
add("Shubharaatri", [["Shubha", "auspicious"], ["raatri", "night"]],
  "Same pattern as Subhodayam: 'shubha' + a time word. 'Raatri' is the same word as Hindi 'raatri'.",
  "हिंदी 'शुभ रात्रि' जैसा ही है।");
add("Ela unnaru?", [["Ela", "how"], ["unnaru", "are (respectful 'you')"]],
  "'-aru' is the respectful 'you' form. Use 'unnav' with friends and children. Same as Hindi 'aap' vs 'tum'.",
  "'आप कैसे हैं?' — 'unnaru' आप के लिए, 'unnav' तुम के लिए।");
add("Ela unnav?", [["Ela", "how"], ["unnav", "are (casual 'you')"]],
  "'-av' is the casual 'you' form. Use it with close friends and your husband.",
  "'तुम कैसे हो?' जैसा।");
add("Nenu bagunnaanu, nuvvu?", [["Nenu", "I"], ["bagunnaanu", "am fine"], ["nuvvu", "and you?"]],
  "'bagu' (good) + 'unnaanu' (I am). Add 'nuvvu?' to turn the question back to them.",
  "'मैं ठीक हूँ, तुम?' — 'bagunnaanu' = 'मैं ठीक हूँ'।");
add("Jaagratha", [["Jaagratha", "take care (be alert)"]],
  "A single word, from 'jaagrattaga' (carefully). Said when someone is leaving.",
  "'ध्यान रखना' या 'सावधान रहना' जैसा।");
add("Veltunnaanu", [["Vel", "go"], ["tunnaanu", "I am (doing)"]],
  "'-tunnaanu' = 'I am doing it right now'. Use it for anything in progress.",
  "'जा रहा हूँ' — '-tunnaanu' = 'रहा हूँ'।");
add("Vachesta", [["Vach", "come"], ["esta", "I will"]],
  "'-esta' = 'I will' (a woman speaking). Men say '-estaanu'.",
  "'वापस आऊँगी' जैसा।");
add("Malli kaludaam", [["Malli", "again"], ["kalu", "meet"], ["daam", "let's"]],
  "'-daam' = 'let's' (we). 'Velladaam' = let's go. Learn '-daam' once and you can use it everywhere.",
  "'फिर मिलते हैं' जैसा। '-daam' = 'चलो हम ...'।");

// Daily chat
add("Em chesthunnav?", [["Em", "what"], ["chesthunnav", "are you doing?"]],
  "'chesthunnav' = 'chey' (do) + '-tunnav' (you are doing, casual). Use 'chesthunnaru?' with elders.",
  "'क्या कर रहे हो?' — 'chey' = करना।");
add("Thinnaava?", [["Thinn", "ate (root: tinu)"], ["aava", "did you?"]],
  "Telugu makes a question by adding '-aa' to the verb. 'Tinnaava?' = 'did you eat?'.",
  "'खाया?' जैसा — क्रिया के अंत में '-आ' से सवाल।");
add("Inka tinaledu", [["Inka", "yet"], ["tina", "eat"], ["ledu", "did not"]],
  "'-ledu' = 'did not' (past negative). Same pattern: 'raledu' (did not come), 'vachaledu'.",
  "'अभी तक नहीं खाया' — 'ledu' = 'नहीं'।");
add("Aakaligaa undi", [["Aakali", "hunger"], ["gaa", "in a way"], ["undi", "is"]],
  "Telugu says 'hunger is (there)'. Add 'naaku' in front to make it 'I am hungry'.",
  "'भूख लगी है' — 'naaku aakali undi' = 'मुझे भूख है'।");
add("Nidra vasthondi", [["Nidra", "sleep"], ["vasthondi", "is coming"]],
  "'Sleep is coming'. '-tondi' = 'is doing' for things. Add 'naaku' to make it 'to me'.",
  "'नींद आ रही है' जैसा।");
add("Ippudu vasthaanu", [["Ippudu", "now"], ["vasthaanu", "I will come"]],
  "'vas' (come) + '-thaanu' (I will). 'Ippude' (with -e) means 'right this second'.",
  "'अभी आती हूँ' जैसा।");
add("Ekkada unnav?", [["Ekkada", "where"], ["unnav", "are you (casual)"]],
  "'ekkada' = where. Use 'unnaru' with elders. Same as Hindi 'kahaan ho?'.",
  "'कहाँ हो?' — 'unnav' = 'तुम हो'।");
add("Eppudu vasthav?", [["Eppudu", "when"], ["vasthav", "will you come?"]],
  "'-av' at the end asks the question casually.",
  "'कब आओगे?' जैसा।");
add("Pani ayipoindi", [["Pani", "work"], ["ayipoindi", "is finished"]],
  "'poindi' adds a sense of completion, like Hindi 'ho gaya'.",
  "'काम हो गया' — 'poindi' = पूरा हो जाना।");
add("Ayyo Rama!", [["Ayyo", "oh no"], ["Rama", "Rama (god's name)"]],
  "An exclamation, like Hindi 'Hey Ram!'. People say it in surprise or worry.",
  "'हे राम!' जैसा।");
add("Abbabba!", [["Abbabba", "phew"]],
  "A tired sigh after hard work.",
  "'उफ़्फ़!' या 'हाय!' जैसा थकान का शब्द।");
add("Enti sangathi?", [["Enti", "what"], ["sangathi", "news / matter"]],
  "'Sangathi' = news or matter. A common greeting between friends.",
  "'क्या खबर है?' जैसा।");
add("Em tinaalani undi?", [["Em", "what"], ["tinaalani", "to eat"], ["undi", "is there?"]],
  "'tinaalani' = 'to be eaten' (what to eat). 'undi' = 'is there'.",
  "'क्या खाना है?' — 'tinaalani' = 'खाने के लिए'।");

// Food
add("Kaaram ekkuva", [["Kaaram", "chilli / spice"], ["ekkuva", "too much"]],
  "'ekkuva' = more / too much. Its opposite 'takkuva' = less. Works for anything: 'uppu ekkuva' (too much salt).",
  "'ekkuva' = 'ज़्यादा', 'takkuva' = 'कम'।");
add("Chaala bagundi", [["Chaala", "very"], ["bagundi", "is good"]],
  "'-undi' = 'it is' (for things). For people, use 'unnaru'. 'Bagundi' = good.",
  "'बहुत अच्छा है' — 'bagundi' = 'अच्छा है' (चीज़ों के लिए)।");
add("Inkonchem", [["Inkon", "more"], ["chem", "a little"]],
  "A short form of 'inka konchem' (a little more). Use it when asking for a bit more food.",
  "'थोड़ा और' — 'inka' = और, 'konchem' = थोड़ा।");
add("Chaalu", [["Chaalu", "enough"]],
  "'Chaalu' also means 'stop'. Say it kindly at the table.",
  "'बस, काफ़ी है' जैसा।");
add("Annam tinnaava?", [["Annam", "rice / meal"], ["tinnaava", "did you eat?"]],
  "'Annam' (cooked rice) often means 'a meal' in Telugu homes. Same as Hindi 'khaana khaaya?'.",
  "'खाना खाया?' — 'annam' = 'खाना / चावल'।");
add("Perugu kaavali", [["Perugu", "curd"], ["kaavali", "I want"]],
  "'X kaavali' = 'I want X'. Add 'naaku' in front for 'to me'.",
  "'मुझे दही चाहिए' — 'kaavali' = 'चाहिए'।");
add("Tea kaavali", [["Tea", "tea"], ["kaavali", "I want"]],
  "Same pattern: 'X kaavali' = 'I want X'.",
  "'मुझे चाय चाहिए'।");
add("Kaapi ivvandi", [["Kaapi", "coffee"], ["ivvandi", "please give"]],
  "'ivvu' = give. '-andi' = polite command. Use 'ivvu' with friends.",
  "'कृपया कॉफ़ी दीजिए' — '-andi' = विनम्र आदेश।");
add("Pachadi bagundi", [["Pachadi", "chutney"], ["bagundi", "is good"]],
  "Same as 'Chaala bagundi': 'bagundi' for things.",
  "'चटनी अच्छी है'।");
add("Pappu, annam, pachadi", [["Pappu", "dal"], ["annam", "rice"], ["pachadi", "chutney"]],
  "Telugu lists items with commas and no 'and'. Hindi does this too.",
  "'दाल, चावल, चटनी' — सूची में 'और' की ज़रूरत नहीं।");

// Home and family
add("Maa intiki raa", [["Maa", "our"], ["inti", "home"], ["ki", "to"], ["raa", "come"]],
  "'-ki' = 'to' (direction). 'raa' = come (casual). Use 'randi' with elders.",
  "'हमारे घर आओ' — 'ki' = 'के पास / की ओर'।");
add("Maa amma", [["Maa", "our"], ["amma", "mother"]],
  "Telugu says 'our' (maa) for family, not 'my' (naa). Say 'maa' for parents and siblings.",
  "तेलुगु में परिवार के लिए 'मा' (हमारी) बोलते हैं, 'मेरी' नहीं।");
add("Maa nanna", [["Maa", "our"], ["nanna", "father"]],
  "Same as 'maa amma': family words use 'maa'.",
  "'हमारे पिताजी' — परिवार के लिए 'मा'।");
add("Nenu intlone unnaanu", [["Nenu", "I"], ["intlone", "right at home"], ["unnaanu", "am"]],
  "'-ne' = 'only / right' (emphasis). 'Intlo' = at home; 'intlone' = right at home.",
  "'मैं घर पर ही हूँ' — '-ने' = 'ही'।");
add("Intlo unnaara?", [["Intlo", "at home"], ["unnaara", "are you (respectful)?"]],
  "'-lo' = 'in / at'. Use 'unnav' for casual, 'unnaara' for respectful.",
  "'घर पर हो?' — '-लो' = 'में'।");
add("Pillalu ela unnaru?", [["Pillalu", "children"], ["ela", "how"], ["unnaru", "are"]],
  "'-lu' makes a plural: 'pilla' (child) becomes 'pillalu' (children).",
  "'बच्चे कैसे हैं?' — '-लु' = बहुवचन।");
add("Maa intlo andaru bagunnaaru", [["Maa", "our"], ["intlo", "in home"], ["andaru", "everyone"], ["bagunnaaru", "are fine"]],
  "'andaru' = everyone. '-aaru' = 'are' for people (plural).",
  "'घर में सब ठीक हैं' — 'andaru' = सब।");
add("Nee peru emiti?", [["Nee", "your"], ["peru", "name"], ["emiti", "what"]],
  "'nee' = your (casual). Respectful: 'mee'. 'Emiti' = what.",
  "'आपका नाम क्या है?' — 'nee' तुम के लिए, 'mee' आप के लिए।");
add("Naa peru ___", [["Naa", "my"], ["peru", "name"], ["___", "your name"]],
  "'naa' = my (casual). Fill in your name in the blank.",
  "'मेरा नाम ___ है'।");

// Out and about
add("Ee dhara entha?", [["Ee", "this"], ["dhara", "price"], ["entha", "how much"]],
  "'ee' = this; 'aa' = that. 'Entha' = how much.",
  "'इसका दाम कितना है?' — 'ee' = यह।");
add("Takkuva cheyyandi", [["Takkuva", "less"], ["cheyyandi", "please do"]],
  "'cheyyandi' = please do (polite). 'Takkuva cheyyandi' = please make it less.",
  "'कम कीजिए' — 'cheyyandi' = 'कीजिए'।");
add("Idi tiskondi", [["Idi", "this"], ["tiskondi", "please take (for yourself)"]],
  "'-kondi' = please, do it for yourself. Compare 'chaduvuko' (casual) and 'chaduvukondi' (polite).",
  "'इसे ले लीजिए' — '-कोंडी' = 'ले लीजिए'।");
add("Auto vastaara?", [["Auto", "auto-rickshaw"], ["vastaara", "will it come?"]],
  "'-aara' = polite question form ('will it come?').",
  "'ऑटो आएगा?' — '-आरा' = विनम्र प्रश्न।");
add("Ikkada aapandi", [["Ikkada", "here"], ["aapandi", "please stop"]],
  "'aapu' = stop. '-andi' = polite.",
  "'यहाँ रोकिए' — 'aapandi' = 'रोकिए'।");
add("Ikkada kurchondi", [["Ikkada", "here"], ["kurchondi", "please sit (for yourself)"]],
  "'kurchu' = sit. '-kondi' = please, for yourself.",
  "'यहाँ बैठ जाइए' — 'kurchondi' = 'बैठ जाइए'।");
add("Ekkada undi?", [["Ekkada", "where"], ["undi", "is it?"]],
  "'undi' = 'is' for things. For people, use 'unnaru'.",
  "'कहाँ है?' — 'undi' चीज़ों के लिए।");
add("Entha dooram?", [["Entha", "how"], ["dooram", "far"]],
  "'Dooram' = distance. 'Entha dooram?' = how far?",
  "'कितनी दूर है?'।");
add("Bus stop ekkada?", [["Bus", "bus"], ["stop", "stop"], ["ekkada", "where"]],
  "English words like 'bus stop' are used in everyday Telugu, as in Hindi.",
  "'बस स्टॉप कहाँ है?' — अंग्रेज़ी शब्द आम हैं।");
add("Sare, velladaam", [["Sare, ", "okay"], ["vella", "go (root: vellu)"], ["daam", "let's"]],
  "'-daam' = let's. Same pattern: 'cheddaam' (let's do), 'chudaam' (let's see).",
  "'ठीक है, चलते हैं' — '-दाम' = 'चलो हम'।");

// Weather
add("Vaana padutondi", [["Vaana", "rain"], ["padutondi", "is falling"]],
  "'padu' = fall. '-tondi' = 'is doing' (for things).",
  "'बारिश हो रही है' — 'padutondi' = 'गिर रही है'।");
add("Chaala vedi", [["Chaala", "very"], ["vedi", "heat"]],
  "'vedi' = heat. Add 'undi' to say 'it is hot'.",
  "'बहुत गर्मी है' — 'vedi' = गर्मी।");
add("Chali ga undi", [["Chali", "cold"], ["ga", "in a way"], ["undi", "is"]],
  "'-ga' turns a word into a feeling: 'chali ga' = 'feels cold'.",
  "'ठंड लग रही है' — '-गा' एहसास बताता है।");
add("Gaali ekkuva", [["Gaali", "wind"], ["ekkuva", "a lot"]],
  "'ekkuva' = a lot. Short for 'there is a lot of wind'.",
  "'हवा बहुत है'।");
add("Ee roju chaala bagundi", [["Ee", "this"], ["roju", "day"], ["chaala", "very"], ["bagundi", "is good"]],
  "'Roju' = day. 'Ee roju' = today.",
  "'आज का दिन बहुत अच्छा है' — 'roju' = दिन।");
add("Manchu padutondi", [["Manchu", "fog / dew"], ["padutondi", "is falling"]],
  "'Manchu' = fog or dew. The same 'padutondi' as rain.",
  "'कोहरा पड़ रहा है'।");

// Reactions
add("Avunu", [["Avunu", "yes"]],
  "The usual 'yes'. Casual. Also used as 'it is so'.",
  "'हाँ' जैसा।");
add("Kaadu", [["Kaadu", "no"]],
  "The usual 'no'. Also used as a tag: 'Kaadu?' = 'isn't it?'.",
  "'नहीं'।");
add("Sare", [["Sare", "okay"]],
  "A quick 'okay', same as Hindi 'theek hai'.",
  "'ठीक है'।");
add("Nijamaa?", [["Nijamaa", "really?"]],
  "'-aa' makes it a question, like 'Tinnaava?'.",
  "'सच में?' — '-आ' सवाल बनाता है।");
add("Anthe", [["Anthe", "exactly"]],
  "A strong agreement, like 'exactly'.",
  "'बिल्कुल'।");
add("Manchidi", [["Manchi", "good"], ["di", "it is"]],
  "'-di' = 'it is' (for a thing). 'Manchi' = good.",
  "'अच्छा है'।");
add("Baagundi", [["Baagundi", "it's nice"]],
  "A spelling variant of 'bagundi' (good). Use it for things you like.",
  "'अच्छा लगा'।");
add("Parvaledu", [["Parvaledu", "no problem"]],
  "'Parvaa' = worry, 'ledu' = not. 'Parvaa ledu' = 'no worries'.",
  "'कोई बात नहीं'।");
add("Hammayya", [["Hammayya", "phew"]],
  "A relief word, like Hindi 'Uff, bach gaye!'.",
  "'उफ़, बच गए!'।");
add("Ayyo", [["Ayyo", "oh no"]],
  "A word for surprise or trouble, like Hindi 'Arre!'.",
  "'अरे!'।");
add("Oho!", [["Oho", "oh!"]],
  "Surprise or interest, like Hindi 'Oho!'.",
  "'ओहो!'।");
add("Adi nijam", [["Adi", "that"], ["nijam", "truth"]],
  "'Adi' = that; 'idi' = this. 'Nijam' = truth.",
  "'वह सच है' — 'adi' = वह।");

// Feelings
add("Naaku nachindi", [["Naaku", "to me"], ["nachindi", "liked"]],
  "For likes and dislikes, Telugu says 'to me, it appealed'. Hindi 'mujhe achha laga' works the same way.",
  "'मुझे अच्छा लगा' — बिल्कुल यही बनावट।");
add("Naaku nachaledu", [["Naaku", "to me"], ["nachaledu", "did not appeal"]],
  "Same pattern: 'naaku' + 'nachaledu'.",
  "'मुझे अच्छा नहीं लगा'।");
add("Ninnu miss avuthunnaanu", [["Ninnu", "you"], ["miss", "miss"], ["avuthunnaanu", "I am becoming"]],
  "'ninnu' = you (object form). 'nuvvu' = you (subject form). 'Miss avuthunnaanu' = 'I am missing'.",
  "'मैं तुम्हें याद कर रहा हूँ' — 'ninnu' = तुम्हें।");
add("Nuvvu naaku chaala ishtam", [["Nuvvu", "you"], ["naaku", "to me"], ["chaala", "very"], ["ishtam", "liked"]],
  "'Naaku ishtam' = 'I like'. Telugu says 'you are liked to me'.",
  "'मुझे तुम बहुत पसंद हो' — यही बनावट।");
add("Ninnu premisthunnaanu", [["Ninnu", "you"], ["premisthunnaanu", "I am loving"]],
  "'-isthunnaanu' = 'I am doing'. 'Prema' = love.",
  "'मैं तुमसे प्यार करता हूँ' — 'ninnu' = तुम्हें।");
add("Nenu unnaanu", [["Nenu", "I"], ["unnaanu", "am here"]],
  "'Unnaanu' = I am (here). A comforting line, like Hindi 'main hoon'.",
  "'मैं हूँ' — सांत्वना के लिए।");
add("Bhayapadaku", [["Bhaya", "fear"], ["padaku", "don't"]],
  "'-padaku' = don't (polite). 'Bhaya' = fear.",
  "'डरो मत' — 'padaku' = मत।");
add("Chaala santhosham", [["Chaala", "very"], ["santhosham", "happiness"]],
  "'Santhosham' = happiness. 'Santhoshanga undi' = 'I feel happy'.",
  "'बहुत खुशी हुई'।");
add("Nenu busy ga unnaanu", [["Nenu", "I"], ["busy", "busy"], ["ga", "in a way"], ["unnaanu", "am"]],
  "'Busy' is an English word used in Telugu. '-ga' = 'in a state of'.",
  "'मैं व्यस्त हूँ' — 'busy' अंग्रेज़ी शब्द है।");

// Asking
add("Enti?", [["Enti", "what"]],
  "The basic 'what?'. Also used to answer a call: 'enti?' = 'what is it?'.",
  "'क्या?'।");
add("Enduku?", [["Enduku", "why"]],
  "The basic 'why?'.",
  "'क्यों?'।");
add("Evaru?", [["Evaru", "who"]],
  "The basic 'who?'.",
  "'कौन?'।");
add("Eppudu jarigindi?", [["Eppudu", "when"], ["jarigindi", "happened"]],
  "'Jarigindi' = happened (for events and things).",
  "'कब हुआ?'।");
add("Emaindi?", [["Em", "what"], ["aindi", "happened"]],
  "'Aindi' = became / happened. 'Emaindi?' = 'what happened?'.",
  "'क्या हुआ?' — 'aindi' = हुआ।");
add("Malli cheppava?", [["Malli", "again"], ["cheppava", "will you say?"]],
  "'-ava' = casual question ending.",
  "'फिर से बोलोगे?'।");
add("Telugulo cheppu", [["Telugu", "Telugu"], ["lo", "in"], ["cheppu", "say"]],
  "'-lo' = 'in'. 'Cheppu' = say (casual). 'Cheppandi' is polite.",
  "'तेलुगु में बोलो' — '-लो' = 'में'।");
add("Ardham ayyinda?", [["Ardham", "meaning"], ["ayyinda", "did it become?"]],
  "'Ardham ayyinda?' = 'did it become clear?' (literally, 'did the meaning happen?').",
  "'समझ आया?' — 'ardham' = अर्थ।");
add("Entha time ayindi?", [["Entha", "how"], ["time", "time"], ["ayindi", "has it become?"]],
  "Asks the time: 'Entha time ayindi?' = 'what time is it?'.",
  "'कितने बजे हैं?'।");

// Requests
add("Naaku neellu kaavali", [["Naaku", "to me"], ["neellu", "water"], ["kaavali", "I need"]],
  "'Neellu' is the everyday word for water. 'Naaku ... kaavali' = 'I need'.",
  "'मुझे पानी चाहिए' — यही बनावट।");
add("Vaddu", [["Vaddu", "no thanks"]],
  "A polite refusal, like Hindi 'nahi, shukriya'.",
  "'नहीं, शुक्रिया'।");
add("Aagu", [["Aagu", "wait"]],
  "A short 'stop' or 'wait'.",
  "'रुको'।");
add("Kasepu aagu", [["Kasepu", "a moment"], ["aagu", "wait"]],
  "'Kasepu' = a moment. Softer than 'aagu'.",
  "'ज़रा रुको'।");
add("Raa", [["Raa", "come"]],
  "Casual 'come'. Use 'randi' for polite and plural.",
  "'आओ' — 'randi' = 'आइए'।");
add("Cheppu", [["Cheppu", "tell"]],
  "Casual command. The pattern: '-u' = casual, '-andi' = polite ('cheppandi').",
  "'बोलो' — '-उ' = बोलो, '-अंडी' = बोलिए।");
add("Kshaminchu", [["Kshaminchu", "forgive"]],
  "A polite apology: 'please forgive me'.",
  "'माफ़ करो'।");
add("Dhanyavaadaalu", [["Dhanya", "blessed"], ["vaadaalu", "thanks (respectful)"]],
  "'-aalu' makes it respectful. Same root as Hindi 'dhanyavaad'.",
  "'धन्यवाद' — वही जड़।");
add("Marchipoyaanu", [["Marchi", "forget"], ["poyaanu", "have gone"]],
  "'Poyaanu' shows the forgetting is complete, like Hindi 'bhool gaya'.",
  "'भूल गया' — 'poyaanu' = पूरी तरह।");
add("Konchem sahayam cheyyava?", [["Konchem", "a little"], ["sahayam", "help"], ["cheyyava", "can you do?"]],
  "'Cheyyava?' = 'can you do?' Ask it casually.",
  "'थोड़ी मदद करोगे?'।");

// Compliments
add("Nuvvu chala andanga unnav", [["Nuvvu", "you"], ["chala", "very"], ["andanga", "beautifully"], ["unnav", "look"]],
  "'Andam' = beauty. 'Andanga' = beautifully.",
  "'तुम बहुत सुंदर लग रहे हो'।");
add("Super ga unnav", [["Super", "super"], ["ga", "in a way"], ["unnav", "you are"]],
  "'Super ga unnav' = 'you look super'.",
  "'तुम बहुत बढ़िया लग रहे हो'।");
add("Nuvvu bangaaram", [["Nuvvu", "you"], ["bangaaram", "gold"]],
  "'Bangaaram' = gold. Calling someone gold means 'precious'.",
  "'तुम सोना हो' — वही भाव।");
add("Chala baagunnav", [["Chala", "very"], ["baagunnav", "you are good"]],
  "'Baagunnav' = you are doing well.",
  "'तुम बहुत अच्छा कर रहे हो'।");
add("Nee vantalu chala bagunnayi", [["Nee", "your"], ["vantalu", "cooking"], ["chala", "very"], ["bagunnayi", "are good"]],
  "'-ayi' is the plural for things: 'bagunnayi' (are good).",
  "'तुम्हारा खाना बहुत अच्छा है' — '-अयी' = 'चीज़ें'।");
add("Manchi pani chesaavu", [["Manchi", "good"], ["pani", "work"], ["chesaavu", "you did"]],
  "'Chesaavu' = you did (casual). Polite: 'chesaaru'.",
  "'अच्छा काम किया'।");

// Fun
add("Chaala ekkuva", [["Chaala", "very"], ["ekkuva", "too much"]],
  "A playful exaggeration. Works for any 'too much'.",
  "'बहुत ज़्यादा!'।");
add("Bhale!", [["Bhale", "wow"]],
  "A cheerful 'great!' for anything impressive.",
  "'वाह!' जैसा।");
add("Ayyo Rama Rama", [["Ayyo", "oh"], ["Rama Rama", "god's name, said twice"]],
  "Said twice for drama. A playful exclamation.",
  "'हे राम, हे राम!' जैसा नाटकीय भाव।");
add("Naaku oka doubt undi", [["Naaku", "to me"], ["oka", "a"], ["doubt", "doubt"], ["undi", "there is"]],
  "'Oka' = a / one. Telugu says 'to me there is a doubt'.",
  "'मुझे एक शक है' — 'oka' = एक।");
add("Naaku chala kopam ga undi", [["Naaku", "to me"], ["chala", "very"], ["kopam", "anger"], ["ga", "in a way"], ["undi", "there is"]],
  "Feelings use 'naaku' + the feeling + 'undi'.",
  "'मुझे बहुत गुस्सा आ रहा है'।");
add("Chala bore kottindi", [["Chala", "very"], ["bore", "boring"], ["kottindi", "struck"]],
  "'Kottu' = hit. 'Bore kottindi' = 'it struck as boring', i.e. 'felt boring'.",
  "'बहुत बोरिंग लगा' — 'kottindi' = लगा।");

// Work and study
add("Naaku office ki time ayyindi", [["Naaku", "to me"], ["office", "office"], ["ki", "to"], ["time", "time"], ["ayyindi", "has become"]],
  "'Ki' = to. 'Time ayyindi' = 'it has become time (to go)'.",
  "'ऑफ़िस जाने का वक़्त हो गया' — '-की' = 'के लिए'।");
add("Pani ekkuva undi", [["Pani", "work"], ["ekkuva", "a lot"], ["undi", "there is"]],
  "'Ekkuva' = a lot.",
  "'काम बहुत है'।");
add("Naaku exam undi", [["Naaku", "to me"], ["exam", "exam"], ["undi", "there is"]],
  "Telugu says 'to me there is an exam'. Hindi 'mera exam hai' has the same idea.",
  "'मेरा exam है' — तेलुगु में 'मेरे पास exam है'।");
add("Chaduvukuntunnaanu", [["Chaduvu", "study"], ["kuntunnaanu", "I am doing (for myself)"]],
  "'-kuntunnaanu' = 'I am doing it (for myself)'. Compare 'chaduvuko' and 'chaduvukondi': the 'ko' part also means 'for yourself'. Swap the verb to reuse it: 'tinesukuntunnaanu'.",
  "'पढ़ रहा हूँ' — '-कुंटु' = लगातार कर रहा हूँ।");
add("Naaku meeting undi", [["Naaku", "to me"], ["meeting", "meeting"], ["undi", "there is"]],
  "Same pattern as 'Naaku exam undi'.",
  "'मेरी meeting है'।");
add("Chala kashtam undi", [["Chala", "very"], ["kashtam", "difficulty"], ["undi", "there is"]],
  "'Kashtam' = difficulty. 'Kashtam undi' = 'it is difficult'.",
  "'बहुत मुश्किल है'।");
add("Ippude chestaanu", [["Ippude", "right now"], ["chestaanu", "I will do"]],
  "'-e' makes 'ippudu' into 'ippude' = 'right this second'.",
  "'अभी करती हूँ' — '-ए' = अभी ही।");
add("Ippudu time ledu", [["Ippudu", "now"], ["time", "time"], ["ledu", "there isn't"]],
  "'Ledu' = there isn't / not. 'Undi' and 'ledu' are opposites.",
  "'अभी समय नहीं है'।");
add("Sahayam kaavali", [["Sahayam", "help"], ["kaavali", "I need"]],
  "'X kaavali' again = 'I need X'.",
  "'मदद चाहिए'।");
add("Nenu sahayam chesta", [["Nenu", "I"], ["sahayam", "help"], ["chesta", "will do"]],
  "'Chesta' = 'I will do', said by a woman. Men say 'chestaanu'.",
  "'मैं मदद करूँगी' — 'chesta' = करूँगी।");
add("Office lo andaru manchi vaallu", [["Office", "office"], ["lo", "in"], ["andaru", "everyone"], ["manchi", "good"], ["vaallu", "people"]],
  "'Vaallu' = people (plural). 'Lo' = in.",
  "'ऑफ़िस में सब अच्छे लोग हैं'।");
add("Repu kaludaam", [["Repu", "tomorrow"], ["kalu", "meet"], ["daam", "let's"]],
  "Same '-daam' = let's.",
  "'कल मिलते हैं'।");

// Health
add("Naaku thala noppi ga undi", [["Naaku", "to me"], ["thala", "head"], ["noppi", "pain"], ["ga", "in a way"], ["undi", "is"]],
  "'Thala noppi' = head pain. Telugu says 'to me there is head-pain'.",
  "'मेरे सिर में दर्द है' — 'thala' = सिर, 'noppi' = दर्द।");
add("Naaku jwaram ga undi", [["Naaku", "to me"], ["jwaram", "fever"], ["ga", "in a way"], ["undi", "is"]],
  "Same 'naaku ... undi' pattern.",
  "'मुझे बुखार है'।");
add("Kadupu noppi ga undi", [["Kadupu", "stomach"], ["noppi", "pain"], ["ga", "in a way"], ["undi", "is"]],
  "'Kadupu' = stomach. 'Noppi' = pain.",
  "'पेट में दर्द है'।");
add("Mandu tesukuni raa", [["Mandu", "medicine"], ["tesukuni", "taking"], ["raa", "come"]],
  "'Tesukuni' = taking (and bringing). 'Raa' = come.",
  "'दवाई लेकर आओ'।");
add("Doctor ni pilavandi", [["Doctor", "doctor"], ["ni", "to"], ["pilavandi", "please call"]],
  "'-ni' marks the person being called, like Hindi 'ko'. 'Pilavandi' = please call (polite).",
  "'डॉक्टर को बुलाइए' — '-नि' = 'को'।");
add("Nidra sarigga patledu", [["Nidra", "sleep"], ["sarigga", "properly"], ["patledu", "did not come"]],
  "'Pattu' = catch. 'Patledu' = (sleep) did not come.",
  "'ठीक से नींद नहीं आई'।");
add("Vyayamam cheyyali", [["Vyayamam", "exercise"], ["cheyyali", "should do"]],
  "'-ali' = should / must.",
  "'व्यायाम करना चाहिए' — '-अली' = चाहिए।");
add("Nadavadam manchidi", [["Nadavadam", "walking"], ["manchidi", "is good"]],
  "'Nadavadam' = walking. '-di' for things.",
  "'टहलना अच्छा है'।");
add("Neeru ekkuva tagu", [["Neeru", "water"], ["ekkuva", "more"], ["tagu", "drink"]],
  "'Tagu' = drink (casual). Polite: 'tagandi'.",
  "'ज़्यादा पानी पियो'।");
add("Bagaa tinu", [["Bagaa", "well"], ["tinu", "eat"]],
  "'Tinu' = eat (casual). '-u' = casual command.",
  "'अच्छे से खाओ'।");

// Shopping and money
add("Ee dhara ekkuva", [["Ee", "this"], ["dhara", "price"], ["ekkuva", "high"]],
  "'Dhara' = price. 'Ekkuva' = high / more.",
  "'इसका दाम ज़्यादा है'।");
add("Ee dhara takkuva", [["Ee", "this"], ["dhara", "price"], ["takkuva", "low"]],
  "'Takkuva' = low / less.",
  "'इसका दाम कम है'।");
add("Chillara undaa?", [["Chillara", "change"], ["undaa", "do you have?"]],
  "'Undaa?' = do you have? ('-aa' question).",
  "'छुट्टे हैं?'।");
add("Card tho chellistaanu", [["Card", "card"], ["tho", "with"], ["chellistaanu", "I will pay"]],
  "'Tho' = with. 'Chellistaanu' = I will pay.",
  "'कार्ड से दूँगी' — 'tho' = से।");
add("Bill ivvandi", [["Bill", "bill"], ["ivvandi", "please give"]],
  "A polite request: 'ivvandi' = please give.",
  "'बिल दीजिए'।");
add("Ee vastuvu ekkada dorukutundi?", [["Ee", "this"], ["vastuvu", "item"], ["ekkada", "where"], ["dorukutundi", "is available"]],
  "'Dorukutundi' = is found / available.",
  "'यह सामान कहाँ मिलेगा?'।");
add("Naaku ee size kaavali", [["Naaku", "to me"], ["ee", "this"], ["size", "size"], ["kaavali", "I need"]],
  "'Ee size' = this size. 'Kaavali' = need.",
  "'मुझे यह साइज़ चाहिए'।");
add("Adi kaavali", [["Adi", "that"], ["kaavali", "I want"]],
  "'Adi' = that. Use 'idi' for this.",
  "'वह चाहिए'।");
add("Inka undaa?", [["Inka", "more"], ["undaa", "is there?"]],
  "'Inka' = more / still.",
  "'और है?'।");
add("Konnanu", [["Konnanu", "I bought"]],
  "'Konu' = buy. 'Kondi' (please take) comes from the same root.",
  "'खरीदा' — 'konu' = खरीदना।");

// Travel
add("Railway station ekkada undi?", [["Railway", "railway"], ["station", "station"], ["ekkada", "where"], ["undi", "is it?"]],
  "English words like 'railway station' are common in Telugu.",
  "'रेलवे स्टेशन कहाँ है?'।");
add("Train eppudu vastundi?", [["Train", "train"], ["eppudu", "when"], ["vastundi", "will come"]],
  "'Vastundi' = will come (for things).",
  "'ट्रेन कब आएगी?'।");
add("Platform entha?", [["Platform", "platform"], ["entha", "which"]],
  "Here 'entha' means 'which'.",
  "'कौन सा प्लेटफ़ॉर्म?'।");
add("Tickets konnaara?", [["Tickets", "tickets"], ["konnaara", "did you buy?"]],
  "'Konnaara?' = did (you) buy? Polite form.",
  "'टिकट लिए?'।");
add("Naaku daari teliyadu", [["Naaku", "to me"], ["daari", "way"], ["teliyadu", "not known"]],
  "'Teliyu' = know. 'Teliyadu' = do not know.",
  "'मुझे रास्ता नहीं पता' — 'teliyadu' = नहीं पता।");
add("Daari cheppandi", [["Daari", "way"], ["cheppandi", "please tell"]],
  "A polite request.",
  "'रास्ता बताइए'।");
add("Ikkada left ki tirugu", [["Ikkada", "here"], ["left", "left"], ["ki", "to"], ["tirugu", "turn"]],
  "'Tirugu' = turn. 'Ki' = to.",
  "'यहाँ बाएँ मुड़ो'।");
add("Ikkada right ki tirugu", [["Ikkada", "here"], ["right", "right"], ["ki", "to"], ["tirugu", "turn"]],
  "Same as left: change the direction word.",
  "'यहाँ दाएँ मुड़ो'।");
add("Nemmadiga nadapandi", [["Nemmadiga", "slowly"], ["nadapandi", "please drive"]],
  "'Nemmadiga' = calmly / slowly. 'Nadapandi' = please go / drive.",
  "'धीरे चलाइए'।");
add("Helmet pettukondi", [["Helmet", "helmet"], ["pettukondi", "please wear (for yourself)"]],
  "'Pettukondi' = please wear, for yourself.",
  "'हेलमेट पहनिए'।");
add("Seat belt pettukondi", [["Seat", "seat"], ["belt", "belt"], ["pettukondi", "please wear"]],
  "Same as helmet.",
  "'सीट बेल्ट लगाइए'।");

// Time and plans
add("Aadivaaram", [["Aadi", "sun"], ["vaaram", "day"]],
  "'Vaaram' = weekday. Telugu names weekdays after planets, like Hindi.",
  "'रविवार' — 'आदि' = सूर्य (रवि)।");
add("Somavaaram", [["Soma", "moon"], ["vaaram", "day"]],
  "Named after the moon.",
  "'सोमवार' जैसा।");
add("Mangalavaaram", [["Mangala", "Mars"], ["vaaram", "day"]],
  "Named after Mars.",
  "'मंगलवार' जैसा।");
add("Budhavaaram", [["Budha", "Mercury"], ["vaaram", "day"]],
  "Named after Mercury.",
  "'बुधवार' जैसा।");
add("Guruvaaram", [["Guru", "Jupiter"], ["vaaram", "day"]],
  "Named after Jupiter.",
  "'गुरुवार' जैसा।");
add("Shukravaaram", [["Shukra", "Venus"], ["vaaram", "day"]],
  "Named after Venus.",
  "'शुक्रवार' जैसा।");
add("Shanivaaram", [["Shani", "Saturn"], ["vaaram", "day"]],
  "Named after Saturn.",
  "'शनिवार' जैसा।");
add("Ee udayam", [["Ee", "this"], ["udayam", "morning"]],
  "'Ee' = this. 'Udayam' = morning.",
  "'आज सुबह'।");
add("Ee saayantram", [["Ee", "this"], ["saayantram", "evening"]],
  "'Saayantram' = evening.",
  "'आज शाम'।");
add("Ee raatri", [["Ee", "this"], ["raatri", "night"]],
  "'Raatri' = night.",
  "'आज रात'।");
add("Ippudu kaadu, tarvaata", [["Ippudu", "now"], ["kaadu", "not"], ["tarvaata", "later"]],
  "'Kaadu' = not. 'Tarvaata' = later.",
  "'अभी नहीं, बाद में'।");
add("Chaala late ayyindi", [["Chaala", "very"], ["late", "late"], ["ayyindi", "has become"]],
  "'Late ayyindi' = 'it became late'.",
  "'बहुत देर हो गई'।");
add("Samayaniki vastaanu", [["Samayaniki", "on time"], ["vastaanu", "I will come"]],
  "'Samayaniki' = to the time. '-ki' = to.",
  "'समय पर आऊँगी' — 'samayaniki' = समय के लिए।");
add("Ekkada kalustaam?", [["Ekkada", "where"], ["kalustaam", "shall we meet?"]],
  "'-taam' = let's / shall we. Same family as '-daam'.",
  "'कहाँ मिलें?'।");

// Festivals and wishes
add("Sankranti shubhakankshalu", [["Sankranti", "harvest festival"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "'Kankshalu' = wishes (plural). 'Shubhakankshalu' = good wishes.",
  "'संक्रांति की शुभकामनाएँ'।");
add("Ugadi shubhakankshalu", [["Ugadi", "Telugu new year"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "'Ugadi' = Telugu New Year.",
  "'उगादि की शुभकामनाएँ' — तेलुगु नव वर्ष।");
add("Deepavali shubhakankshalu", [["Deepavali", "Diwali"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "Same as Hindi 'Diwali ki shubhkamnaayein'.",
  "'दीपावली की शुभकामनाएँ'।");
add("Nuthana samvatsara shubhakankshalu", [["Nuthana", "new"], ["samvatsara", "year"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "'Samvatsara' = year, the same root as Hindi 'samvat'.",
  "'नववर्ष की शुभकामनाएँ' — 'samvatsara' = वर्ष।");
add("Puttinaroju shubhakankshalu", [["Puttina", "born"], ["roju", "day"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "'Puttina roju' = birthday (the day of birth).",
  "'जन्मदिन की शुभकामनाएँ' — 'puttina roju' = जन्म का दिन।");
add("Pelli shubhakankshalu", [["Pelli", "wedding"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "'Pelli' = wedding.",
  "'शादी की शुभकामनाएँ'।");
add("Grihapravesham shubhakankshalu", [["Griha", "home"], ["pravesham", "entry"], ["shubha", "auspicious"], ["kankshalu", "wishes"]],
  "'Griha pravesham' = housewarming.",
  "'गृह प्रवेश की शुभकामनाएँ'।");
add("Abhinandanalu", [["Abhinandanalu", "congratulations"]],
  "A warm, slightly formal 'congratulations'.",
  "'बधाई हो'।");
add("Anni manchi jaragaali", [["Anni", "all"], ["manchi", "good"], ["jaragaali", "should happen"]],
  "'Jaragaali' = should happen. A wish.",
  "'सब अच्छा हो'।");
add("Pandaga chaala bagundi", [["Pandaga", "festival"], ["chaala", "very"], ["bagundi", "is nice"]],
  "'Pandaga' = festival.",
  "'त्योहार बहुत अच्छा है'।");
add("Pelliki raa", [["Pelliki", "to the wedding"], ["raa", "come"]],
  "'Pelli' + '-ki' = 'to the wedding'.",
  "'शादी में आओ' — '-की' = 'के लिए'।");

// Kitchen and home
add("Uppu takkuva undi", [["Uppu", "salt"], ["takkuva", "less"], ["undi", "there is"]],
  "'Uppu takkuva' = too little salt.",
  "'नमक कम है'।");
add("Uppu ekkuva undi", [["Uppu", "salt"], ["ekkuva", "more"], ["undi", "there is"]],
  "The opposite of the line before.",
  "'नमक ज़्यादा है'।");
add("Pulusu bagundi", [["Pulusu", "tamarind stew"], ["bagundi", "is good"]],
  "'Pulusu' is a tamarind stew, a bit like Hindi 'kadhi'.",
  "'पुलुसु अच्छा है'।");
add("Nune vesuko", [["Nune", "ghee"], ["vesuko", "add (for yourself)"]],
  "'Vesuko' = add for yourself (casual). 'Vesukondi' is polite.",
  "'घी डाल लो'।");
add("Vanta ayyindi", [["Vanta", "cooking"], ["ayyindi", "is ready"]],
  "'Vanta' = cooking / food. 'Ayyindi' = has become (ready).",
  "'खाना बन गया'।");
add("Paalu techhaava?", [["Paalu", "milk"], ["techhaava", "did you bring?"]],
  "'Techhaava?' = did you bring? ('-aava' question).",
  "'दूध लाए?'।");
add("Illu shubhram ga undi", [["Illu", "house"], ["shubhram", "clean"], ["ga", "in a way"], ["undi", "is"]],
  "'Illu' = house. 'Shubhram' = clean.",
  "'घर साफ़ है'।");
add("Kitiki teeyi", [["Kitiki", "window"], ["teeyi", "open"]],
  "'Teeyi' = open (casual command). 'Teeyandi' is polite.",
  "'खिड़की खोलो'।");
add("Light veyyi", [["Light", "light"], ["veyyi", "put on"]],
  "'Veyyi' = switch on (casual). 'Veyyandi' is polite.",
  "'लाइट जलाओ'।");
add("Light aapu", [["Light", "light"], ["aapu", "switch off"]],
  "'Aapu' = stop / switch off.",
  "'लाइट बंद करो'।");
add("Fan veyyi", [["Fan", "fan"], ["veyyi", "switch on"]],
  "Same as the light: 'veyyi' = switch on.",
  "'पंखा चलाओ'।");
add("Fan aapu", [["Fan", "fan"], ["aapu", "switch off"]],
  "Same as the light: 'aapu' = switch off.",
  "'पंखा बंद करो'।");
add("TV pettu", [["TV", "TV"], ["pettu", "put on"]],
  "'Pettu' = put / keep. For a TV it means 'switch on'.",
  "'टीवी लगाओ'।");
add("Tiffin ayyindi", [["Tiffin", "breakfast"], ["ayyindi", "is ready"]],
  "'Tiffin' = a light breakfast or snack.",
  "'नाश्ता तैयार है' — 'tiffin' = नाश्ता।");

// Chores and kids
add("Bhattalu kadugu", [["Bhattalu", "dishes"], ["kadugu", "wash"]],
  "'Bhattalu' = vessels (plural). 'Kadugu' = wash (casual).",
  "'बर्तन धो दो'।");
add("Techi pettu", [["Techi", "bring"], ["pettu", "keep"]],
  "'Techi' = bring. 'Pettu' = keep.",
  "'लाकर रख दो'।");
add("Pillalu raarandi", [["Pillalu", "children"], ["raarandi", "please come"]],
  "'Raarandi' = please come (polite or plural).",
  "'बच्चों, आइए'।");
add("Chaduvukondi", [["Chaduvu", "study"], ["kondi", "please, for yourself"]],
  "'-kondi' = polite, for yourself. The casual version is '-ko' ('chaduvuko'). Use '-kondi' with elders or several people. The same pattern as 'Idi tiskondi' and 'Ikkada kurchondi'.",
  "'पढ़ लीजिए' — '-कोंडी' = 'आप अपने लिए कर लीजिए'। '-को' = 'पढ़ लो' (अनौपचारिक)।");
add("Aata aadukondi", [["Aata", "game"], ["aadukondi", "please play"]],
  "'Aata' = game. 'Aadu' = play. '-kondi' = polite, for yourself.",
  "'खेल लो' — 'aadukondi' = खेल लीजिए।");
add("Nidra poyyi", [["Nidra", "sleep"], ["poyyi", "go"]],
  "'Poyyi' = go (casual command). Here it means 'go to sleep'.",
  "'सो जाओ'।");
add("Lechi raa, time ayyindi", [["Lechi", "get up"], ["raa", "come"], ["time", "time"], ["ayyindi", "has become"]],
  "'Lechi' = get up.",
  "'उठो, समय हो गया'।");
add("Snaanam cheyyali", [["Snaanam", "bath"], ["cheyyali", "should do"]],
  "'Snaanam cheyyali' = should bathe.",
  "'नहाना चाहिए'।");
add("Naaku snaanam ayyindi", [["Naaku", "to me"], ["snaanam", "bath"], ["ayyindi", "has happened"]],
  "Telugu says 'bath has happened to me'.",
  "'मेरा नहाना हो गया'।");
add("Tayaaru avvu", [["Tayaaru", "ready"], ["avvu", "become"]],
  "'Avvu' = become (casual). 'Avvandi' is polite.",
  "'तैयार हो जाओ'।");
add("Istri cheyyi", [["Istri", "iron"], ["cheyyi", "do"]],
  "'Cheyyi' = do (casual command). 'Istri' = iron.",
  "'प्रेस करो'।");

// Feelings and friends
add("Nenu nee paksham", [["Nenu", "I"], ["nee", "your"], ["paksham", "side"]],
  "'Paksham' = side. 'Nee paksham' = on your side.",
  "'मैं तुम्हारे साथ हूँ' — 'paksham' = पक्ष।");
add("Nuvvu naa friend", [["Nuvvu", "you"], ["naa", "my"], ["friend", "friend"]],
  "'Naa' = my (casual). Use 'maa' for family.",
  "'तुम मेरे दोस्त हो' — 'naa' = मेरा।");
add("Ninnu chusthe santhosham", [["Ninnu", "you"], ["chusthe", "when I see"], ["santhosham", "happiness"]],
  "'Chusthe' = when (I) see.",
  "'तुम्हें देखकर खुशी होती है'।");
add("Maa kosam aagu", [["Maa", "our"], ["kosam", "for"], ["aagu", "wait"]],
  "'Kosam' = for. 'Maa kosam' = for us.",
  "'हमारे लिए रुको'।");
add("Naa thappu undi", [["Naa", "my"], ["thappu", "mistake"], ["undi", "is"]],
  "'Thappu' = mistake.",
  "'मेरी गलती है'।");
add("Chinna pani", [["Chinna", "small"], ["pani", "matter"]],
  "'Chinna' = small. Here 'pani' means 'matter'.",
  "'छोटी सी बात'।");
add("Tension ga undi", [["Tension", "tension"], ["ga", "in a way"], ["undi", "is"]],
  "'Tension' is an English word used in Telugu.",
  "'टेंशन हो रही है'।");
add("Bagunnava?", [["Bagu", "good"], ["nnava", "are you?"]],
  "Casual 'are you okay?'. Respectful: 'bagunnara?'.",
  "'ठीक हो?'।");
add("Bhayapadaku, nenu unnaanu", [["Bhaya", "fear"], ["padaku", "don't"], ["nenu", "I"], ["unnaanu", "am here"]],
  "The same 'bhayapadaku' plus 'I am here'.",
  "'डरो मत, मैं हूँ'।");
add("Naaku bhayam ledu", [["Naaku", "to me"], ["bhayam", "fear"], ["ledu", "not"]],
  "'Naaku bhayam ledu' = 'I am not afraid'.",
  "'मुझे डर नहीं है'।");

// Weather and nature
add("Vaana vachindi", [["Vaana", "rain"], ["vachindi", "came"]],
  "'Vachindi' = came (for things).",
  "'बारिश आई'।");
add("Ee chettu pacha", [["Ee", "this"], ["chettu", "tree"], ["pacha", "green"]],
  "'Pacha' = green.",
  "'यह पेड़ हरा है'।");
add("Poolu chaala andanga unnayi", [["Poolu", "flowers"], ["chaala", "very"], ["andanga", "beautifully"], ["unnayi", "are"]],
  "'-ayi' is the plural for things.",
  "'फूल बहुत सुंदर हैं'।");
add("Nela andanga undi", [["Nela", "moon"], ["andanga", "beautifully"], ["undi", "is"]],
  "'Nela' also means 'month', a different word spelled the same.",
  "'चाँद सुंदर है'।");
add("Ee roju vaathavaranam bagundi", [["Ee", "this"], ["roju", "day"], ["vaathavaranam", "weather"], ["bagundi", "is good"]],
  "'Vaathavaranam' = weather.",
  "'आज का मौसम अच्छा है'।");

// Music and TV
add("Ee paata chaala bagundi", [["Ee", "this"], ["paata", "song"], ["chaala", "very"], ["bagundi", "is good"]],
  "'Paata' = song.",
  "'यह गाना बहुत अच्छा है'।");
add("Movie chustaam raa", [["Movie", "movie"], ["chustaam", "let's watch"], ["raa", "come"]],
  "'-taam' = let's.",
  "'चलो, मूवी देखते हैं'।");
add("Serial chustunnaanu, disturb cheyyaku", [["Serial", "serial"], ["chustunnaanu", "I am watching"], ["disturb", "disturb"], ["cheyyaku", "don't do"]],
  "'Cheyyaku' = don't do (casual). '-aku' turns a command into a 'don't'.",
  "'सीरियल देख रही हूँ, डिस्टर्ब मत करो' — '-आकु' = मत।");
add("Paata padu", [["Paata", "song"], ["padu", "sing"]],
  "'Padu' = sing (casual).",
  "'गाना गाओ'।");
add("Music vinu", [["Music", "music"], ["vinu", "listen"]],
  "'Vinu' = listen (casual).",
  "'संगीत सुनो'।");
add("Dance cheddam raa!", [["Dance", "dance"], ["cheddam", "let's do"], ["raa", "come"]],
  "'Cheddam' = let's do. '-daam' or '-taam' = let's.",
  "'डांस करते हैं!'।");

// Family members
add("Maa anna", [["Maa", "our"], ["anna", "elder brother"]],
  "'Anna' = elder brother. Also used for any older man you respect.",
  "'हमारे बड़े भैया' — परिवार के लिए 'मा'।");
add("Maa akka", [["Maa", "our"], ["akka", "elder sister"]],
  "'Akka' = elder sister.",
  "'हमारी बड़ी दीदी'।");
add("Maa thammudu", [["Maa", "our"], ["thammudu", "younger brother"]],
  "'Thammudu' = younger brother.",
  "'हमारे छोटे भाई'।");
add("Maa chelli", [["Maa", "our"], ["chelli", "younger sister"]],
  "'Chelli' = younger sister.",
  "'हमारी छोटी बहन'।");
add("Maa thatha", [["Maa", "our"], ["thatha", "grandfather"]],
  "'Thatha' = grandfather.",
  "'हमारे दादा / नाना'।");
add("Maa ammamma", [["Maa", "our"], ["ammamma", "grandmother (mother's side)"]],
  "'Ammamma' = mother's mother. Father's mother is 'nanamma'.",
  "'हमारी नानी' — 'ammamma' = माँ की माँ।");
add("Maa attha", [["Maa", "our"], ["attha", "aunt"]],
  "A relative term for an aunt. Telugu has different words for each side of the family.",
  "'हमारी बुआ / मौसी' — रिश्ते के हिसाब से।");
add("Maa mama", [["Maa", "our"], ["mama", "uncle"]],
  "'Mama' = mother's brother (maternal uncle).",
  "'हमारे मामा'।");

// Clothes and looks
add("Ee dress chaala bagundi", [["Ee", "this"], ["dress", "dress"], ["chaala", "very"], ["bagundi", "is nice"]],
  "Same 'bagundi' for things.",
  "'यह ड्रेस बहुत अच्छी है'।");
add("Ee saree chaala andanga undi", [["Ee", "this"], ["saree", "saree"], ["chaala", "very"], ["andanga", "beautifully"], ["undi", "is"]],
  "'Andanga' = beautifully, for things.",
  "'यह साड़ी बहुत सुंदर है'।");
add("Naaku ee color nachindi", [["Naaku", "to me"], ["ee", "this"], ["color", "colour"], ["nachindi", "appealed"]],
  "Same as 'Naaku nachindi': 'to me it appealed'.",
  "'मुझे यह रंग पसंद है'।");
add("Chakkaga tayaaru avvu", [["Chakkaga", "nicely"], ["tayaaru", "ready"], ["avvu", "become"]],
  "'Chakkaga' = nicely / properly.",
  "'अच्छे से तैयार हो जाओ'।");
add("Mukham kadugu", [["Mukham", "face"], ["kadugu", "wash"]],
  "'Mukham' = face.",
  "'मुँह धो लो'।");
add("Doma kuttindi", [["Doma", "mosquito"], ["kuttindi", "bit"]],
  "'Kuttindi' = bit (from 'kottu' = hit / bite).",
  "'मच्छर ने काटा' — 'kuttindi' = काटा।");

// News talk
add("Idhi chusava?", [["Idhi", "this"], ["chusava", "did you see?"]],
  "'Chusava?' = did you see? (casual).",
  "'यह देखा?'।");
add("Ee vaartha vinnava?", [["Ee", "this"], ["vaartha", "news"], ["vinnava", "did you hear?"]],
  "'Vaartha' = news.",
  "'यह खबर सुनी?'।");
add("Idhi nijamaa?", [["Idhi", "this"], ["nijamaa", "really?"]],
  "'Nijamaa?' = really? The '-aa' ending makes it a question.",
  "'क्या यह सच है?'।");
add("Idhi eppudu jarigindi?", [["Idhi", "this"], ["eppudu", "when"], ["jarigindi", "happened"]],
  "Use the same question for any event.",
  "'यह कब हुआ?'।");
add("Chedu vaartha", [["Chedu", "bad"], ["vaartha", "news"]],
  "'Chedu' = bad.",
  "'बुरी खबर'।");
add("Manchi vaartha", [["Manchi", "good"], ["vaartha", "news"]],
  "'Manchi' = good.",
  "'अच्छी खबर'।");
add("Naaku ee vishayam telusu", [["Naaku", "to me"], ["ee", "this"], ["vishayam", "matter"], ["telusu", "known"]],
  "'Telusu' = known. 'Naaku telusu' = I know.",
  "'मुझे यह बात पता है'।");
add("Naaku telidu", [["Naaku", "to me"], ["telidu", "not known"]],
  "'Telidu' = I don't know (short form).",
  "'मुझे नहीं पता'।");
add("Nee abhiprayam emiti?", [["Nee", "your"], ["abhiprayam", "opinion"], ["emiti", "what"]],
  "'Abhiprayam' = opinion (also used in Hindi).",
  "'तुम्हारी राय क्या है?'।");
add("Ilanti vaartalu bhayapettaayi", [["Ilanti", "such"], ["vaartalu", "news"], ["bhayapettaayi", "frightened"]],
  "'Bhaya pettu' = make afraid.",
  "'ऐसी खबरें डराती हैं'।");
add("Ee vishayam chaala mukhyam", [["Ee", "this"], ["vishayam", "matter"], ["chaala", "very"], ["mukhyam", "important"]],
  "'Mukhyam' = important (also used in Hindi).",
  "'यह बात बहुत ज़रूरी है'।");
add("Nenu kooda vinnaanu", [["Nenu", "I"], ["kooda", "also"], ["vinnaanu", "heard"]],
  "'Kooda' = also / too.",
  "'मैंने भी सुना'।");

// More lessons (added in bulk)
add("Daggutunnaanu", [["Daggu","to cough"],["tunnaanu","I am (doing it now)"]],
  "'-tunnaanu' is the 'I am doing it right now' ending, added to a verb root that ends in a vowel. Use it for any action in progress, like 'Vanta chesthunnaanu' (I am cooking).",
  "'-तुन्नानु' = मैं अभी कर रही हूँ, जैसे हिंदी में 'रही हूँ' लगता है। यह क्रिया के मूल में जुड़ता है।");
add("Ruchigaa undi", [["Ruchi","taste"],["gaa","-ly, in a way"],["undi","is"]],
  "'Ruchi' is taste. Add '-gaa undi' to a word to say how something is, as in 'aakaligaa undi' (I'm hungry). Swap in other quality words to describe anything.",
  "'रुचि' = स्वाद। किसी शब्द के बाद '-gaa undi' लगाकर बताते हैं कि चीज़ कैसी है, जैसे 'ruchigaa undi' = स्वादिष्ट है।");
add("Idi entha?", [["Idi","this"],["entha","how much"]],
  "'Entha' = how much, and it works with any noun: 'idi entha?', 'adi entha?'. 'Idi' = this (near you), 'adi' = that (far from you).",
  "'यह कितने का है?' — 'entha' = कितना, 'idi' = यह। किसी भी चीज़ की ओर इशारा करके पूछ सकते हैं।");
add("Maa baava", [["Maa","our"],["baava","sister's husband / elder male in-law"]],
  "'Baava' is the sister's husband or an older male relative on that side; add 'gaaru' (baava gaaru) to be extra respectful. Telugu has a separate word for each in-law instead of one 'brother-in-law'.",
  "'बावा' बहन का पति (बहनोई/जीजा) होता है। इज़्ज़त के लिए 'baava gaaru' कहते हैं।");
add("Bus vachchindaa?", [["Bus","bus"],["vachchind","came (it)"],["aa","yes/no question"]],
  "Add '-aa' to the end of a statement to make it a yes/no question: 'vachchindi' (it came) becomes 'vachchindaa?' (did it come?). Works the same with 'ayyindaa?' and 'dorikindaa?'.",
  "वाक्य के अंत में '-आ' जोड़ने से हाँ/ना वाला सवाल बनता है: 'vachchindi' (आ गई) → 'vachchindaa?' (आ गई क्या?)। हिंदी के 'क्या' की जगह यहाँ सिर्फ आख़िरी आवाज़ बदलती है।");
add("Namaskaaram andi", [["Namaskaaram","hello, respectful greeting"],["andi","polite word of respect"]],
  "'Andi' makes any phrase respectful. Add it for elders, strangers and shopkeepers, and drop it with close friends and family.",
  "'अंडी' आदर का शब्द है, जैसे हिंदी में 'जी'। बड़ों और अनजान लोगों से बात करते समय इसे जोड़ें।");
add("Ippudu moodu gantalu", [["Ippudu","now"],["moodu","three"],["gantalu","hours / o'clock"]],
  "Telugu gives clock time as a count of hours: number + 'gantalu'. 'Edu gantalu' is seven o'clock, 'padi gantalu' is ten o'clock. No 'baje' word is needed.",
  "हिंदी में 'तीन बजे' कहते हैं, तेलुगु में 'moodu gantalu' यानी 'तीन घंटे' की गिनती से समय बताते हैं।");
add("Nee navvu chaala bagundi", [["Nee","your"],["navvu","smile"],["chaala","very"],["bagundi","is nice"]],
  "'Nee' means 'your' and sits before the noun it describes, as in 'nee saree' (your saree). Anything you admire can follow the same 'nee + noun + bagundi' pattern.",
  "'नी' का अर्थ 'तुम्हारा' है और यह संज्ञा से पहले आता है, जैसे 'तुम्हारी मुस्कान'। 'बगुंदी' का मतलब 'अच्छी है' है।");
add("Naaku jalubu ga undi", [["Naaku","to me"],["jalubu","cold"],["ga undi","is (in this state)"]],
  "'X ga undi' describes a state or condition, so 'jalubu ga undi' means 'there is a cold'. The person comes first with 'naaku', then the condition, like 'Naaku tension ga undi'.",
  "'मुझे जुकाम है' जैसी बनावट। तेलुगु में 'naaku' (मुझे) पहले आता है और फिर बीमारी के साथ 'ga undi' (है)।");
add("Ee kura ruchigaa undi", [["Ee","this"],["kura","curry, side dish"],["ruchi","taste"],["gaa","-ly"],["undi","is"]],
  "'Ee' = this, and it sits before the noun: 'ee kura', 'ee pandu', 'ee tiffin'. 'Kura' is any cooked curry or side dish.",
  "'ee' = यह, और यह संज्ञा से पहले आता है: 'ee kura' = यह सब्ज़ी। 'kura' = कोई भी पकी हुई सब्ज़ी या करी।");
add("Adi entha?", [["Adi","that"],["entha","how much"]],
  "'Adi' points to something away from you, 'idi' to something close. Swap them and the question stays the same.",
  "'वह कितने का है?' — 'adi' = वह (दूर की चीज़), 'idi' = यह (पास की चीज़)।");
add("Maa vadina", [["Maa","our"],["vadina","elder brother's wife"]],
  "'Vadina' is specifically the wife of an elder brother, like Hindi 'bhabhi'. Wives of younger brothers have a different word, so learn each relation as its own word.",
  "'vadina' = बड़े भाई की पत्नी, यानी हिंदी की 'भाभी'।");
add("Auto dorikindaa?", [["Auto","auto rickshaw"],["dorikind","was found"],["aa","question"]],
  "'Dorukutundi' / 'dorikindi' means 'is found / got found'. Telugu often says 'the auto got found' instead of 'did you find the auto'. Use it for seats, tickets, rooms, tiffin too.",
  "'dorikindi' = मिल गया। तेलुगु में 'क्या आपको ऑटो मिला?' की जगह 'क्या ऑटो मिल गया?' कहते हैं। सीट, टिकट, कमरे के लिए भी यही चलता है।");
add("Velli raa", [["Velli","having gone"],["raa","come (casual)"]],
  "'Velli' means 'having gone', so 'velli raa' is 'go and come back'. For elders, say 'velli randi'.",
  "'वेल्लि' = जाकर, 'रा' = आओ। यानी 'जाकर आओ'। बड़ों के लिए 'वेल्लि रंडि' कहें।");
add("Aidu gantalaku vastaanu", [["Aidu","five"],["gantala","hours'"],["ku","at / to"],["vastaanu","I will come"]],
  "'-ku' on a clock time means 'at'. 'Gantalu' drops to 'gantala' before '-ku'. Use it for any appointment: 'aaru gantalaku', 'edu gantalaku'.",
  "'पाँच बजे आऊँगी' — 'gantala' + '-ku' = 'बजे'। '-ku' का मतलब यहाँ 'को/पर' है।");
add("Chaala navvu vachindi", [["Chaala","a lot"],["navvu","laughter"],["vachindi","came"]],
  "'Vachindi' (came) is used for things that arrive on their own, such as laughter, a thought, or a feeling. The feeling comes first and 'vachindi' ends the sentence.",
  "'वचिंदी' का मतलब 'आ गया' है, जैसे हिंदी में 'हँसी आ गई'। अपने-आप आने वाली भावना के साथ यही शब्द लगता है।");
add("Naa kallu noppi ga unnayi", [["Naa","my"],["kallu","eyes"],["noppi ga unnayi","are hurting"]],
  "Telugu matches the verb to the number of the thing. 'Kallu' (eyes) and 'kaalu' (legs) are plural, so they take 'unnayi', while one thing takes 'undi' as in 'Naaku thala noppi ga undi'.",
  "'मेरी आँखें दुख रही हैं' — 'kallu' बहुवचन है, इसलिए 'unnayi' (हैं) आता है। एक चीज़ के लिए 'undi' (है) होता है।");
add("Teepi ekkuva undi", [["Teepi","sweet"],["ekkuva","too much"],["undi","is"]],
  "Taste word + 'ekkuva undi' means too much of that taste. 'Teepi' = sweet, 'pulupu' = sour, 'kaaram' = spicy. 'Takkuva' = too little.",
  "स्वाद का शब्द + 'ekkuva undi' = उतना ज़्यादा है। 'teepi' = मीठा, 'pulupu' = खट्टा, 'kaaram' = तीखा।");
add("Kilo entha?", [["Kilo","kilo"],["entha","how much"]],
  "Put the unit before 'entha': 'kilo entha?', 'dozen entha?', 'litre entha?'. No verb is needed in this short question.",
  "'किलो कितने का?' — यूनिट को 'entha' से पहले रखिए: litre entha? dozen entha?");
add("Maa peddamma", [["Maa","our"],["pedd","elder (pedda)"],["amma","mother"]],
  "'Pedda' (elder, big) + amma = a big mother. Put 'pedda' before a relation to mean the elder one: peddananna, pedda abbayi. 'Chinna' is the younger one.",
  "'pedda' = बड़ा, 'amma' = माँ; यानी मौसी (माँ की बड़ी बहन)। 'pedda' लगाने से बड़ा रिश्तेदार बनता है।");
add("Ee bus ekkadiki veltundi?", [["Ee","this"],["bus","bus"],["ekkadiki","to where (ekkada + ki)"],["veltundi","goes"]],
  "'Ekkada' (where) + '-ki' (to) = 'ekkadiki' (to where). '-ki' marks the destination, just like in 'ooru ki' or 'office ki'. 'Veltundi' is 'it goes' for things like buses and trains.",
  "'ekkada' (कहाँ) + '-ki' (को/तक) = 'ekkadiki' (कहाँ को)। '-ki' मंज़िल बताता है। 'veltundi' = (वह) जाती है, बस/ट्रेन के लिए।");
add("Baagunnaara?", [["Baag","good"],["unnaara?","are you? (polite)"]],
  "'-aara' ends a polite yes/no question about 'you'. The casual version is '-ava', as in 'Bagunnava?'.",
  "'आप ठीक हैं?' के लिए '-आरा?' आदर वाला अंत है। अनौपचारिक में '-अवा?' आता है।");
add("Aaru gantalaku lechaanu", [["Aaru","six"],["gantala","hours'"],["ku","at"],["lech","get up"],["aanu","I did"]],
  "'-aanu' after a verb root makes 'I did it': lech-aanu, vach-aanu, ches-aanu. Same ending for most past-tense 'I' sentences.",
  "'मैं छह बजे उठी' — क्रिया की जड़ + '-aanu' = 'मैंने किया/मैं ... गई'।");
add("Navvu aagaledu", [["Navvu","laughter"],["aagaledu","could not stop"]],
  "'-aledu' is the 'could not' ending, used for ability. Put it after the verb root, as in 'cheyyaledu' (could not do it), and use '-ledu' alone for a plain 'did not'.",
  "'आगलेदु' का मतलब 'रुक नहीं पाई' है। '-लेदु' 'नहीं कर पाई' वाला रूप है, जैसे 'चेय्यलेदु' = 'कर नहीं पाई'।");
add("Naaku thala tirugutondi", [["Naaku","to me"],["thala","head"],["tirugutondi","is spinning"]],
  "'-tondi' describes something happening on its own, like 'vaana padutondi' (rain is falling) and 'thala tirugutondi' (head is spinning). It is not a command or a question.",
  "'सिर घूम रहा है' — 'tirugutondi' = घूम रहा है। '-tondi' वाला रूप चल रही क्रिया बताता है।");
add("Idi pulupuga undi", [["Idi","this thing"],["pulupu","sour"],["ga","-ly"],["undi","is"]],
  "'Idi' = this thing (pointing at it), while 'ee' = this + noun. Use 'idi' when the thing is in your hand or on your plate.",
  "'idi' = यह (चीज़ की ओर इशारा करके), जबकि 'ee' के बाद संज्ञा आती है। 'pulupu' = खट्टा।");
add("Oka kilo ivvandi", [["Oka","one"],["kilo","kilo"],["ivv","give"],["andi","polite ending"]],
  "'Ivv-' = give, and '-andi' makes it a polite request. 'Oka' + noun = one of something: 'oka kilo', 'oka packet'.",
  "'एक किलो दीजिए' — 'ivv' = देना, '-andi' = आदरसूचक अंत। 'oka' = एक।");
add("Maa chinnamma", [["Maa","our"],["chinn","small, younger (chinna)"],["amma","mother"]],
  "'Chinna' (small, younger) + amma is the opposite of peddamma. The same 'chinna' works for chinna abbayi (younger son) and chinnanna (father's younger brother).",
  "'chinna' = छोटा + 'amma' = माँ; यानी माँ की छोटी बहन (मौसी)।");
add("Train time ki vastundaa?", [["Train","train"],["time","time"],["ki","at"],["vastund","will come (it)"],["aa","question"]],
  "'Time ki' means 'on time' or 'at the time'. '-ki' also attaches to clock times, as in 'ayidu gantalaku'. 'Vastundi' is the future/habitual 'it will come'.",
  "'time ki' = समय पर। '-ki' घड़ी के समय के साथ भी लगता है। 'vastundi' = वह आएगी (भविष्य)।");
add("Chaala rojulaindi", [["Chaala","very, many"],["rojula","days"],["indi","has become"]],
  "'Indi' (it has become) shows how time has built up. You can reuse it with other time words, like 'gantalaindi' (hours have passed).",
  "'बहुत दिन हो गए' = 'चाला रोजुलइंदि'। 'इंदि' = हो गया।");
add("Edu gantalaku tiffin cheddaam", [["Edu","seven"],["gantala","hours'"],["ku","at"],["tiffin","breakfast"],["ched","do"],["daam","let's"]],
  "'-daam' on a verb root means 'let's'. Cheyyi becomes 'ched-daam', 'vel-daam', 'kalu-daam'. 'Tiffin cheyyi' is the everyday way to say 'have breakfast'.",
  "'-daam' = 'चलो ... करें'। 'ched' + 'daam' = 'चलो करें', 'vel' + 'daam' = 'चलो चलें'।");
add("Oka joke cheppu", [["Oka","one"],["joke","joke"],["cheppu","tell"]],
  "'Oka' means 'one' or 'a', and it comes before the noun, as in 'oka saree' (a saree) or 'oka roju' (one day). Use 'oka' whenever you need 'a' or 'one' with a noun.",
  "'ओका' का मतलब 'एक' है और यह संज्ञा से पहले आता है। जैसे हिंदी में 'एक चुटकुला' कहते हैं, वैसे ही यहाँ 'ओका जोक' कहा जाता है।");
add("Naaku oka tablet ivvandi", [["Naaku","to me"],["oka","one"],["tablet","tablet"],["ivvandi","please give"]],
  "Telugu puts 'naaku' (to me) first and the request verb last, so 'Naaku oka ... ivvandi' works for any item in a shop. 'Oka' (one) goes before the noun.",
  "'मुझे एक गोली दीजिए' — तेलुगु में 'naaku' (मुझे) पहले आता है और 'ivvandi' (दीजिए) अंत में। 'oka' (एक) संज्ञा से पहले आता है।");
add("Mamidi pandlu ante ishtam", [["Mamidi","mango"],["pandlu","fruits"],["ante","as for, speaking of"],["ishtam","liking"]],
  "'X ante ishtam' means 'as for X, it is my liking'. 'Ante' literally means 'if you say', and it lets you name a favourite thing first. It works with any noun.",
  "'X ante ishtam' = X तो मुझे पसंद है। 'ante' = 'कहो तो / के बारे में'। पहले चीज़ का नाम, फिर 'ante ishtam'।");
add("Rendu kilolu ivvandi", [["Rendu","two"],["kilo","kilo"],["lu","plural"],["ivv","give"],["andi","polite ending"]],
  "Add '-lu' to make a plural: kilo to kilolu, pandu to pandlu. After 'rendu' (two) or any number above one, the noun usually takes '-lu'.",
  "'दो किलो दीजिए' — बहुवचन के लिए अंत में '-lu' लगता है, जैसे kilo से kilolu।");
add("Maa peddananna", [["Maa","our"],["pedda","elder"],["nanna","father"]],
  "Pedda + nanna (father) = the elder 'father', i.e. father's elder brother. The word is just the two pieces glued together, so you can build other relations the same way.",
  "'pedda' = बड़ा + 'nanna' = पिता; यानी ताऊजी (पिता के बड़े भाई)।");
add("Window seat kaavali", [["Window seat","window seat"],["kaavali","is wanted / need"]],
  "Telugu says 'X kaavali' for 'I want X': the thing comes first, 'kaavali' last, with no 'I' needed. Use the same frame for 'neellu kaavali' or 'room kaavali'.",
  "'X kaavali' = मुझे X चाहिए। चीज़ पहले, 'kaavali' आख़िर में, 'मैं' कहने की ज़रूरत नहीं। 'चाहिए' की तरह ही।");
add("Mee peru emiti?", [["Mee","your (polite)"],["peru","name"],["emiti?","what is it?"]],
  "'Mee' is the polite 'your' and 'nee' is the casual one. Switch between them in any question about a person.",
  "'मी' आदर वाला 'आपका' है और 'नी' अनौपचारिक 'तुम्हारा'। 'मी पेरु' = आपका नाम।");
add("Enni gantalaku vastaaru?", [["Enni","how many"],["gantala","hours'"],["ku","at"],["vast","come"],["aaru","you (polite) will"]],
  "'Enni' (how many) + 'gantalaku' asks the clock time. '-aaru' is the polite 'you' ending; the casual one would be 'vastaav'.",
  "'आप कितने बजे आएँगे?' — 'enni' = कितने, '-aaru' = आप वाला आदरपूर्ण रूप।");
add("Naaku cricket ante ishtam", [["Naaku","to me"],["cricket","cricket"],["ante","when it comes to"],["ishtam","liked"]],
  "'Ante' here means 'when it comes to', so you name a topic and then say how you feel about it. Use the same pattern for 'movies ante' or 'sweets ante'.",
  "'अंटे' यहाँ 'की बात हो तो' जैसा है। 'क्रिकेट की बात हो तो मुझे पसंद है', इसी तरह कोई भी विषय पहले आता है।");
add("Mandu tinnava?", [["Mandu","medicine"],["tinnava?","did you take it? (casual)"]],
  "Adding '-va' to a verb makes a casual yes-or-no question about the past: 'tinnava' (did you take or eat), 'vachava' (did you come). For elders, use '-aara' instead, as in 'tinnaara?'.",
  "'क्या तुमने दवा ली?' — 'tinnava?' = क्या तुमने लिया? '-va' अनौपचारिक प्रश्न है, आदरपूर्वक '-aara' लगता है।");
add("Naaku pani puri ante pichi", [["Naaku","to me"],["pani puri","pani puri"],["ante","as for"],["pichi","madness"]],
  "'Pichi' means mad, so 'X ante pichi' is 'I'm mad about X', stronger than 'ishtam'. Use it for snacks, songs or people you adore.",
  "'pichi' = पागलपन, तो 'X ante pichi' = मैं X की दीवानी हूँ। 'ishtam' से ज़्यादा ज़ोरदार।");
add("Ara kilo ivvandi", [["Ara","half"],["kilo","kilo"],["ivv","give"],["andi","polite ending"]],
  "'Ara' = half, placed before the unit: 'ara kilo', 'ara litre'. Everything else stays the same as 'oka kilo ivvandi'.",
  "'आधा किलो दीजिए' — 'ara' = आधा, यूनिट से पहले लगता है।");
add("Maa babai", [["Maa","our"],["babai","father's younger brother"]],
  "'Babai' is the father's younger brother and 'mama' is the mother's brother, so Telugu keeps the two sides of the family apart. Add 'gaaru' for respect.",
  "'babai' = पिता का छोटा भाई (चाचा), जबकि 'mama' = माँ का भाई (मामा)।");
add("Ticket book chesaanu", [["Ticket","ticket"],["book","book"],["ches","do"],["aanu","I did"]],
  "'Book chesaanu' = 'I did booking'. English words plus 'chey' (do) form most everyday Telugu verbs. '-aanu' is the 'I did' ending: 'chesaanu', 'vachchaanu', 'raasaanu'.",
  "अंग्रेज़ी शब्द + 'chey' (करना) = तेलुगु क्रिया, जैसे 'book chesaanu' = बुक किया। '-aanu' = मैंने (भूतकाल)।");
add("Parichayam chestaanu", [["Parichayam","introduction"],["chestaanu","I will do"]],
  "Many Telugu actions are 'noun + chestaanu': 'parichayam chestaanu', 'phone chestaanu', 'help chestaanu'.",
  "'परिचय करवाती हूँ' = 'परिचयम चेस्तानु'। संज्ञा के बाद 'चेस्तानु' लगाकर काम बताया जाता है।");
add("Padi nimishaalu aagandi", [["Padi","ten"],["nimishaalu","minutes"],["aag","wait"],["andi","please (polite)"]],
  "'-andi' added to a verb root makes a polite request: aag-andi, ivv-andi, chepp-andi. The casual form is just 'aagu'. 'Nimishaalu' is minutes.",
  "'दस मिनट रुकिए' — '-andi' = 'कीजिए' वाला आदर रूप।");
add("Cricket chustunnava?", [["Cricket","cricket"],["chus","watch"],["tunnava","are you (doing)"]],
  "'-tunnava' is the 'are you doing right now' ending, from the same family as 'Em chesthunnav?'. The verb root ('chus', watch) comes first, then the ending.",
  "'चुस्तुन्नावा' का मतलब 'देख रही हो?' है। 'चुस' धातु 'देखना' है और '-तुन्नावा' 'रही हो' जैसा है।");
add("Bhojanam tarvaata mandu tiskondi", [["Bhojanam","meal"],["tarvaata","after"],["mandu","medicine"],["tiskondi","please take (for yourself)"]],
  "Time words like 'tarvaata' (after) and 'mundu' (before) come after the noun: 'bhojanam tarvaata' (after the meal) and 'bhojanam mundu' (before the meal). Use the same order for 'pani tarvaata' (after work).",
  "'खाने के बाद दवा ले लीजिए' — तेलुगु में 'tarvaata' (बाद में) संज्ञा के बाद आता है, जैसे हिंदी में 'के बाद'।");
add("Arati pandu tinu", [["Arati","banana"],["pandu","ripe fruit"],["tinu","eat"]],
  "'Pandu' is any ripe fruit (plural 'pandlu'). A bare verb root like 'tinu' is a casual command. For polite, say 'tinandi'.",
  "'pandu' = पका फल (बहुवचन 'pandlu')। क्रिया की जड़ 'tinu' = खा (अनौपचारिक)। आदर के लिए 'tinandi'।");
add("Oka litre paalu ivvandi", [["Oka","one"],["litre","litre"],["paalu","milk"],["ivv","give"],["andi","polite ending"]],
  "The order is amount, then item, then 'ivvandi'. Use the same frame for 'oka packet perugu ivvandi' or 'oka katta aaku ivvandi'.",
  "'एक लीटर दूध दीजिए' — क्रम: मात्रा, चीज़, फिर 'ivvandi'।");
add("Maa kodalu", [["Maa","our"],["kodalu","daughter-in-law (son's wife)"]],
  "'Kodalu' is a son's wife, and 'alludu' is a daughter's husband. Both are used with 'maa' because they belong to the family.",
  "'kodalu' = बेटे की पत्नी, यानी बहू।");
add("Ticket teesukunnaanu", [["Ticket","ticket"],["teesuku","take (for myself)"],["nnaanu","I have"]],
  "'Teesuko' = take for yourself, and '-unnaanu' after it gives 'I have taken'. Often used for buying tickets, taking leave or taking a photo.",
  "'teesuko' = अपने लिए लेना। '-unnaanu' जोड़ने से 'मैंने ले लिया है'। टिकट, छुट्टी, फ़ोटो सबके लिए चलता है।");
add("Meeru ekkadi vaaru?", [["Meeru","you (polite)"],["ekkadi","from where"],["vaaru","person (polite)"]],
  "'Ekkadi' means 'of which place'. 'Vaaru' is a respectful 'person', so the phrase asks 'what place's person are you?'.",
  "'आप कहाँ के हैं?' = 'मीरु एक्कडि वारु'। 'वारु' = व्यक्ति (आदर से)।");
add("Ardha ganthalo vastaanu", [["Ardha","half"],["gantha","hour"],["lo","within / in"],["vastaanu","I will come"]],
  "'-lo' with a time span means 'within'. 'Gantha' is one hour; add '-lo' for 'in an hour', 'nimisham-lo' for 'in a minute'.",
  "'आधे घंटे में आऊँगी' — '-lo' = 'में'। 'ardha' = आधा।");
add("Roju walk ki veltaanu", [["Roju","every day"],["walk","walk"],["ki","for"],["vel","go"],["taanu","I do (habit)"]],
  "'Ki' means 'to' or 'for' after a noun, so 'X ki veltaanu' means 'I go for X'. The ending '-taanu' marks a regular habit, while '-tunnaanu' (as in 'Veltunnaanu') means 'I'm going right now'.",
  "'की' का मतलब 'के लिए' है, जैसे हिंदी में 'वॉक के लिए जाती हूँ'। '-तानु' रोज़ की आदत बताता है, जबकि '-तुन्नानु' अभी जाने की बात है।");
add("Doctor garu cheppinattu cheyyandi", [["Doctor","doctor"],["garu","respected Sir or Madam"],["cheppi","said"],["nattu","as, in the way that"],["cheyyandi","please do"]],
  "'Garu' is a respect word that comes after a name or title, like 'Amma garu'. '-nattu' (as) comes after the past stem of a verb: 'cheppinattu' (as said) and 'chesinattu' (as done).",
  "'डॉक्टर साहब ने जैसा बताया वैसा करिए' — 'cheppinattu' = जैसा कहा गया। 'nattu' हिंदी के 'जैसे' जैसा काम करता है।");
add("Roju oka pandu tinu", [["Roju","every day"],["oka","one"],["pandu","fruit"],["tinu","eat"]],
  "'Roju' = every day, and 'oka' = one (a/an). 'Oka' goes before any noun: 'oka pandu', 'oka glass', 'oka laddu'.",
  "'roju' = रोज़, 'oka' = एक। 'oka' संज्ञा से पहले लगता है: 'oka pandu' = एक फल।");
add("Konchem ekkuva ivvandi", [["Konchem","a little"],["ekkuva","more"],["ivv","give"],["andi","polite ending"]],
  "'Konchem' softens any request, like 'a little'. 'Ekkuva' = more or too much, 'takkuva' = less.",
  "'थोड़ा ज़्यादा दीजिए' — 'konchem' = थोड़ा, 'ekkuva' = ज़्यादा, 'takkuva' = कम।");
add("Maa alludu", [["Maa","our"],["alludu","son-in-law (daughter's husband)"]],
  "'Alludu' ends in -du like many male words (abbayi, vaadu); 'kodalu' is the female partner word. Learn them as a pair.",
  "'alludu' = बेटी का पति, यानी दामाद।");
add("Ikkada digutaanu", [["Ikkada","here"],["dig","get down"],["utaanu","I will"]],
  "'-utaanu' / '-taanu' is 'I will'. Root 'digu' (get down) plus '-utaanu' gives 'I will get down'. Compare 'vastaanu' (I will come) and 'chestaanu' (I will do).",
  "'-taanu/-utaanu' = मैं ... करूँगा/करूँगी। 'digu' (उतरना) + '-utaanu' = 'मैं यहाँ उतरूँगी'।");
add("Nenu Hyderabad nundi vachaanu", [["Nenu","I"],["Hyderabad","place"],["nundi","from"],["vachaanu","I came"]],
  "'Nundi' means 'from' and sits after the place. Swap any town in front of it, or a time: 'ninna nundi' (since yesterday).",
  "'मैं हैदराबाद से आई हूँ'। 'नुंडि' = से, और यह जगह के बाद आता है।");
add("Oka gantha pattindi", [["Oka","one / a"],["gantha","hour"],["pattindi","it took"]],
  "For how long something takes, Telugu says 'pattindi' (it held/took). Use it with any duration: 'rendu gantalu pattindi', 'chaala sepu pattindi'.",
  "'एक घंटा लगा' — 'pattindi' = 'लगा' (समय लगना)।");
add("Nenu Telugu nerchukuntunnaanu", [["Nenu","I"],["Telugu","Telugu"],["nerchuku","learn"],["ntunnaanu","I am (doing)"]],
  "A verb ending in '-u', like 'nerchuku' (to learn for yourself), takes an extra 'n' before '-tunnaanu', as in 'chaduvukuntunnaanu'. So you say 'nerchukuntunnaanu', not 'nerchukutunnaanu'.",
  "'नेर्चुकुन्तुन्नानु' का मतलब 'मैं सीख रही हूँ' है। '-उ' पर खत्म होने वाली क्रिया के बाद 'न' जुड़ता है, जैसे 'चदुवुकुन्तुन्नानु' में।");
add("Vyayamam cheddaam raa", [["Vyayamam","exercise"],["cheddaam","let's do it together"],["raa","come"]],
  "'-daam' means 'let's do it together', like 'velladaam' (let's go) and 'malli kaludaam' (let's meet). Adding 'raa' (come) turns it into a friendly invitation.",
  "'चलो, कसरत करते हैं' — '-दाम' = 'चलो मिलकर' का भाव। 'raa' = आओ।");
add("Ee pandu baaga pandindi", [["Ee","this"],["pandu","fruit"],["baaga","well"],["pandindi","ripened"]],
  "'Pandu' is both the noun 'ripe fruit' and a verb 'to ripen': 'pandindi' = it ripened. 'Baaga' = well, used before many verbs.",
  "'pandu' संज्ञा भी है (पका फल) और क्रिया भी (पकना): 'pandindi' = पक गया। 'baaga' = अच्छे से।");
add("Konchem takkuva ivvandi", [["Konchem","a little"],["takkuva","less"],["ivv","give"],["andi","polite ending"]],
  "Opposite of 'ekkuva'. 'Takkuva' also means cheap or low, as in 'takkuva dhara' (low price).",
  "'थोड़ा कम दीजिए' — 'takkuva' = कम, और 'सस्ता' के अर्थ में भी चलता है।");
add("Maa maamagaaru", [["Maa","our"],["maama","father-in-law / uncle"],["gaaru","respectful title"]],
  "'-gaaru' is a respect marker added after a name or relation, like Hindi '-ji'. Never say a father-in-law's name without it.",
  "'gaaru' हिंदी के 'जी' जैसा सम्मान सूचक है; 'maamagaaru' = ससुर जी।");
add("Konchem mundu aapandi", [["Konchem","a little"],["mundu","ahead / front"],["aap","stop"],["andi","please (polite)"]],
  "'Mundu' means front or ahead, and 'venaka' means behind. '-andi' politely commands a driver or elder: 'aapandi', 'cheppandi'. 'Konchem' softens it.",
  "'mundu' = आगे, 'venaka' = पीछे। '-andi' = कृपया/आप (आदरपूर्वक आदेश)। 'konchem' से बात नरम हो जाती है।");
add("Mimmalni kalavadam santhosham", [["Mimmalni","you (polite, object)"],["kalavadam","meeting"],["santhosham","happiness"]],
  "'-vadam' turns a verb into a noun: 'kalavadam' is 'meeting'. The same trick gives 'cheyyadam' (doing).",
  "'आपसे मिलकर खुशी हुई'। '-वडम' क्रिया को संज्ञा बनाता है, जैसे हिंदी 'मिलना'।");
add("Inka entha sepu?", [["Inka","still / more"],["entha","how much"],["sepu","while / time"]],
  "'Entha sepu' asks how long (in time). 'Inka' adds 'still'. 'Kasepu' (a little while) comes from the same 'sepu'.",
  "'और कितनी देर?' — 'sepu' = देर/समय। 'kasepu' = थोड़ी देर।");
add("Carrom aadudaam raa", [["Carrom","carrom"],["aadu","play"],["daam","let's"],["raa","come on"]],
  "'-daam' means 'let's'; the verb root comes before it, as in 'Sare, velladaam' (okay, let's go). 'Raa' at the end makes it a friendly call, like 'come on'.",
  "'आडुदाम' का मतलब 'चलो खेलें' है। '-दाम' 'चलो' वाला रूप है, जैसे हिंदी 'चलो खेलते हैं'।");
add("Nenu morning walk ki veltunnaanu", [["Nenu","I"],["morning walk","morning walk"],["ki","to"],["veltunnaanu","I am going"]],
  "Spoken Telugu adds '-ki' (to) to English words too, like 'shop ki' (to the shop) and 'office ki' (to the office). Put it right after the noun and before the verb.",
  "'मैं मॉर्निंग वॉक पर जा रही हूँ' — 'ki' = की ओर या के लिए। तेलुगु में अंग्रेज़ी शब्द के बाद भी 'ki' लगता है।");
add("Idi inka kaaya", [["Idi","this"],["inka","still"],["kaaya","unripe, raw"]],
  "'Kaaya' = unripe or raw fruit, and veggies are 'kooragaayalu'. 'Inka' = still or more, so 'inka kaaya' = not ripe yet.",
  "'kaaya' = कच्चा फल। 'inka' = अभी भी। 'inka kaaya' = अभी कच्चा है।");
add("Inkonchem veyyandi", [["Inkonchem","a little more"],["veyy","put/add"],["andi","polite ending"]],
  "'Veyy-' = put or add, used for serving food and adding things. 'Inkonchem' = a bit more. With '-andi' it is polite.",
  "'थोड़ा और डालिए' — 'veyy' = डालना/रखना, '-andi' से आदर।");
add("Maa abbayi", [["Maa","our"],["abbayi","boy, son"]],
  "'Abbayi' = boy and 'ammayi' = girl. Mothers say 'maa' even for one child because 'maa' is the warm family 'our'.",
  "'abbayi' = लड़का/बेटा। माँ भी अपने बेटे के लिए 'maa' (हमारा) कहती है।");
add("Signal daggara aapandi", [["Signal","signal"],["daggara","near"],["aap","stop"],["andi","please"]],
  "'Daggara' goes after the place: 'signal daggara', 'bank daggara'. It means near or at. The opposite is 'dooram' (far).",
  "'daggara' जगह के बाद आता है: 'signal daggara' = सिग्नल के पास। उल्टा 'dooram' = दूर।");
add("Raa, kurcho", [["Raa","come"],["kurcho","sit down (casual)"]],
  "'Kurcho' is the casual '-ko' command, and the polite one is 'kurchondi'. Use it with friends and kids.",
  "'आ, बैठ' = 'रा, कुर्चो'। बड़ों से 'कुर्चोंडि' कहें।");
add("Chaala sepu ayindi", [["Chaala","very / a lot"],["sepu","while"],["ayindi","has become"]],
  "'Ayindi' means 'it has become'. Time-since sentences use it: 'chaala sepu ayindi', 'iravai ellu ayindi'.",
  "'बहुत देर हो गई' — 'ayindi' = 'हो गया/हो गई'।");
add("Ee sari nene gelustaanu", [["Ee","this"],["sari","time"],["nene","I myself"],["gelustaanu","will win"]],
  "'Ee sari' means 'this time'. 'Nene' means 'I myself' and adds emphasis to 'nenu', while 'gelustaanu' is the future 'I will win'.",
  "'नेने' का मतलब 'मैं ही' है, जो 'नेनु' पर ज़ोर देता है। 'गेलुस्तानु' भविष्य का रूप है, जैसे हिंदी 'मैं ही जीतूँगी'।");
add("Ninna raatri nidra raledu", [["Ninna","yesterday"],["raatri","night"],["nidra","sleep"],["raledu","did not come"]],
  "Telugu says 'sleep did not come' where English says 'I did not sleep'. The '-ledu' ending makes the verb a 'did not' form, and the thing that did not happen becomes the subject.",
  "'कल रात नींद नहीं आई' — तेलुगु में 'नींद' कर्ता बनती है और 'raledu' = नहीं आई।");
add("Jaama pandu techhaanu", [["Jaama pandu","guava"],["techh","bring (past stem)"],["aanu","I (past)"]],
  "'-aanu' ends a past action by 'I': 'techhaanu' (I brought), 'tinnaanu' (I ate). Change '-aanu' to '-aava?' for a casual question, as in 'techhaava?'.",
  "'-aanu' = मैंने (भूतकाल): 'techhaanu' = मैं लाई/लाया। '-aava?' लगाने पर सवाल बनता है, जैसे 'techhaava?'।");
add("Ekkuva veyyakandi", [["Ekkuva","too much"],["veyy","put"],["akandi","please don't"]],
  "'-akandi' on a verb root = polite 'please don't'. The casual version is '-aku': 'veyyaku'. Same with 'cheyyakandi', 'cheppakandi'.",
  "'ज़्यादा मत डालिए' — '-akandi' = कृपया मत करिए, '-aku' = मत करो।");
add("Maa ammayi", [["Maa","our"],["ammayi","girl, daughter"]],
  "'Ammayi' is the girl partner of 'abbayi'. Telugu uses the same word for a daughter and any young girl, so you can say it about a neighbour's daughter too.",
  "'ammayi' = लड़की/बेटी, जो 'abbayi' का जोड़ीदार शब्द है।");
add("Seedhaga vellandi", [["Seedhaga","straight"],["vell","go"],["andi","please"]],
  "Add '-ga' to a word to turn it into 'how': 'seedhaga' (straight), 'nemmadiga' (slowly). 'Vellandi' is the polite 'please go'.",
  "शब्द में '-ga' लगने से 'कैसे' बनता है: 'seedhaga' = सीधे, 'nemmadiga' = धीरे। 'vellandi' = जाइए।");
add("Sare, veltaanu mari", [["Sare","OK"],["veltaanu","I'll go"],["mari","then"]],
  "'Mari' is a soft 'then' and a common filler. Use it after a promise to sound natural, such as 'repu kaludaam mari'.",
  "'ठीक है, तो मैं चलती हूँ'। 'मरि' = 'तो', बातचीत में नरमी लाता है।");
add("Oka nimisham", [["Oka","one / a"],["nimisham","minute"]],
  "'Oka' is 'a/one' before a noun. 'Okati' is the stand-alone number. So 'oka nimisham' but 'naaku okati kaavali'.",
  "'एक मिनट' — noun से पहले 'oka', अकेली गिनती में 'okati'।");
add("Nenu paata paadutaanu", [["Nenu","I"],["paata","song"],["paadu","sing"],["taanu","I do (regularly)"]],
  "In Telugu the object ('paata', song) comes before the verb ('paadu', sing), and '-taanu' after the verb shows a regular habit. Use this order for any activity you do often.",
  "'पाटा' यानी गाना क्रिया से पहले आता है, जैसे हिंदी 'गाना गाती हूँ'। '-तानु' नियमित आदत बताता है।");
add("Konchem vishramam theesukuntaanu", [["Konchem","a little"],["vishramam","rest"],["theesu","take"],["kuntaanu","I will (for myself)"]],
  "'-kuntaanu' after a verb means you do the action for yourself, like 'chesukuntaanu' (I will do it myself). It is a good way to say you are taking your own time.",
  "'थोड़ा आराम कर लूँगी' — '-kuntaanu' अपने लिए करने का भाव देता है, जैसे हिंदी में 'ले लूँगी'।");
add("Dhraksha teepiga unnayi", [["Dhraksha","grapes"],["teepi","sweet"],["ga","-ly"],["unnayi","are"]],
  "'Unnayi' is the plural 'are' for things, while 'undi' is the singular 'is'. Fruits and veggies in numbers take 'unnayi'.",
  "'unnayi' = हैं (वस्तुओं के लिए बहुवचन) और 'undi' = है (एकवचन)। कई फल हों तो 'unnayi'।");
add("Ivi taaja ga unnaayaa?", [["Ivi","these"],["taaja","fresh"],["ga","in a way"],["unnaay","are"],["aa","question"]],
  "'Ivi' = these, 'avi' = those; they are the plural of idi/adi. Adding '-aa' at the end turns a statement into a yes/no question.",
  "'क्या ये ताज़ा हैं?' — 'ivi' = ये (बहुवचन), अंत का '-aa' = क्या?");
add("Maa pakkinti aunty", [["Maa","our"],["pakk","side, next"],["inti","of the house"],["aunty","aunty"]],
  "'Pakka' (next to) + inti (house) = 'pakkinti' means next-door. The ending 'inti' is the house form, as in 'maa inti' (our house).",
  "'pakka' = बगल, 'inti' = घर का; यानी बगल वाले घर की आंटी।");
add("Edama vaipu tirugandi", [["Edama","left"],["vaipu","side"],["tirug","turn"],["andi","please"]],
  "'Vaipu' is 'side' or 'direction', so 'edama vaipu' = left side. Existing phrases use 'left ki'; here the Telugu word 'edama' is used. Pair it with 'kudi' (right).",
  "'edama' = बायाँ, 'vaipu' = तरफ़। 'tirugandi' = मुड़िए। दाएँ के लिए 'kudi'।");
add("Thaathaki bye cheppu", [["Thaatha","grandfather"],["ki","to"],["bye","bye"],["cheppu","say"]],
  "'Cheppu' means 'say' or 'tell', and '-ki' marks who gets it. 'Bye cheppu', 'thanks cheppu' and 'sorry cheppu' all work.",
  "'दादाजी को बाय बोलो'। 'चेप्पु' = बोलो, '-कि' = को।");
add("Rendu nimishaalu aagu", [["Rendu","two"],["nimishaalu","minutes"],["aagu","wait"]],
  "A bare verb root like 'aagu' is the casual command. Add '-andi' for polite: 'aagandi'. The number comes before the thing counted.",
  "'दो मिनट रुको' — सिर्फ़ क्रिया 'aagu' अनौपचारिक आदेश है, 'aagandi' आदरपूर्ण।");
add("Mass ga undi", [["Mass","cool, massy"],["ga","in a way"],["undi","is"]],
  "'Ga' attaches to an English word such as 'mass' to describe how something feels or looks. Use the same 'word + ga + undi' pattern with any loanword you like.",
  "'मास' यानी जबरदस्त। '-गा' शब्द के बाद लगकर 'कैसा है' बताता है, जैसे हिंदी 'मस्त है'।");
add("Mee aarogyam ela undi?", [["Mee","your (polite)"],["aarogyam","health"],["ela","how"],["undi","is"]],
  "The possessive goes before the noun: 'mee aarogyam' (your health), 'nee peru' (your name), 'naa intlo' (in my house). Use 'mee' with elders and 'nee' with your husband or children.",
  "'आपका स्वास्थ्य कैसा है?' — 'mee' = आपका, 'nee' = तुम्हारा। तेलुगु में अधिकारवाचक शब्द संज्ञा से पहले आता है।");
add("Pandlu kadigi tinu", [["Pandlu","fruits"],["kadig","wash (stem)"],["i","and then"],["tinu","eat"]],
  "Ending a verb in '-i' chains actions: 'kadigi tinu' = wash and then eat. The same trick works in 'techhi pettu' and 'kurchoni tinu'.",
  "क्रिया के अंत में '-i' लगाने पर 'करके' का अर्थ आता है: 'kadigi tinu' = धोकर खा।");
add("Manchivi chusi ivvandi", [["Manchi","good"],["vi","ones"],["chusi","having looked"],["ivv","give"],["andi","polite ending"]],
  "'-vi' on an adjective means 'ones': manchivi = good ones, chinnavi = small ones. '-i' on a verb root means 'having done': chusi = after looking.",
  "'अच्छे वाले देखकर दीजिए' — '-i' = करके (chusi = देखकर), '-vi' = वाले।");
add("Attha gaaru vachaaru", [["Attha","mother-in-law"],["gaaru","respect word"],["vach","come"],["aaru","they (respect), did"]],
  "'-aaru' on the verb shows respect for one elder person: vachaaru, unnaaru, chepparu. Casual friends get '-aadu' (he) or '-indi' (she/it).",
  "बड़ों के लिए क्रिया में '-aaru' लगता है, जैसे हिंदी 'आए हैं'। 'attha' = सास।");
add("Kudi vaipu tirugandi", [["Kudi","right"],["vaipu","side"],["tirug","turn"],["andi","please"]],
  "'Kudi' = right, 'edama' = left. Swap them freely in the same sentence frame '... vaipu tirugandi'. Switch '-andi' to '-u' for a casual command: 'tirugu'.",
  "'kudi' = दायाँ, 'edama' = बायाँ। वही ढाँचा '... vaipu tirugandi'। अनौपचारिक में 'tirugu' (मुड़ो)।");
add("Jaagratha ga vellu", [["Jaagratha","care"],["ga","-ly"],["vellu","go (casual)"]],
  "'-ga' turns a noun into 'in that way': 'jaagratha ga' is 'carefully'. For elders say 'vellandi'.",
  "'सावधानी से जाना'। 'गा' = 'से' या '-पूर्वक'। बड़ों के लिए 'वेल्लंडि'।");
add("Ninna raatri", [["Ninna","yesterday"],["raatri","night"]],
  "'Ninna' (yesterday) joins any time word: 'ninna raatri', 'ninna udayam', 'ninna saayantram'.",
  "'कल रात' — 'ninna' = कल (बीता हुआ), 'raatri' = रात।");
add("Nuvvu cheyyagalav", [["Nuvvu","you"],["cheyya","do"],["galav","can"]],
  "'-galav' means 'can' for ability and comes after the verb, as in 'cheyyagalav' (you can do it). For polite speech use '-galaru', as in 'cheyyagalaru'.",
  "'चेय्यगलव' का मतलब 'तुम कर सकती हो' है। '-गलव' 'सकना' बताता है, जैसे हिंदी 'कर सकती हो'।");
add("Ippudu noppi takkuva ga undi", [["Ippudu","now"],["noppi","pain"],["takkuva","less"],["ga undi","is"]],
  "'Takkuva' (less) and 'ekkuva' (more) sit before the noun, and 'ga undi' makes the whole thing a state: 'noppi takkuva ga undi' means the pain is less. Use 'chaala' (very) in front of them to add force.",
  "'अब दर्द कम है' — 'takkuva' = कम। तेलुगु में यह संज्ञा से पहले आता है।");
add("Kobbari neellu tagudaam", [["Kobbari","coconut"],["neellu","water"],["tagu","drink"],["daam","let's"]],
  "Verb root + '-daam' means 'let's': 'tagudaam', 'velladaam', 'kaludaam'. Telugu uses 'tagu' for drinking, not a separate word for each drink.",
  "क्रिया की जड़ + '-daam' = 'चलो ...ें': 'tagudaam' = चलो पीते हैं। हर पेय के लिए 'tagu' ही चलता है।");
add("Idi vaddu, adi ivvandi", [["Idi","this"],["vaddu","not wanted"],["adi","that"],["ivv","give"],["andi","polite ending"]],
  "'Vaddu' = I don't want it / no need. Put 'idi' and 'adi' side by side to contrast two things.",
  "'यह नहीं, वह दीजिए' — 'vaddu' = नहीं चाहिए।");
add("Maamagaaru ela unnaaru?", [["Maama","father-in-law"],["gaaru","respect word"],["ela","how"],["unn","be"],["aaru","(respectful) is"]],
  "You can ask 'ela unnaaru?' about any respected person by putting their name or relation first. Use 'ela unnadu?' only for a younger man.",
  "किसी बड़े की खैरियत पूछने के लिए नाम/रिश्ता + 'ela unnaaru?' कहें।");
add("Daggaralone undi", [["Daggara","near"],["lo","in"],["ne","just / only"],["undi","is"]],
  "'-ne' adds 'just' or 'only': 'daggaralone' = just in the near area. You can also say 'ikkadene undi' (it is right here).",
  "'-ne' = ही। 'daggaralone undi' = पास में ही है। 'ikkadene undi' = यहीं है।");
add("Reach ayyaaka cheppu", [["Reach","reach"],["ayyaaka","after becoming"],["cheppu","tell"]],
  "'-aaka' after a verb means 'after doing it': 'tinnaaka' (after eating), 'vachaaka' (after coming).",
  "'पहुँचने के बाद बताना'। '-आका' = 'के बाद', जैसे 'खाने के बाद'।");
add("Ninna em chesaav?", [["Ninna","yesterday"],["em","what"],["ches","do"],["aav","you (casual) did"]],
  "'-aav' is the casual 'you did' ending: ches-aav, vach-aav, tinn-aav. For polite use '-aaru'.",
  "'तुमने कल क्या किया?' — '-aav' = 'तुमने/तुम ने किया'।");
add("Nuvvu sarigga chesthunnav", [["Nuvvu","you"],["sarigga","properly"],["ches","do"],["thunnav","are doing"]],
  "'Sarigga' means 'properly' or 'correctly' and goes before the verb. '-thunnav' is the 'you are doing' ending; the polite form is '-thunnaru'.",
  "'सरिग्गा' का मतलब 'ठीक से' है और यह क्रिया से पहले आता है। '-थुन्नाव' 'कर रही हो' बताता है।");
add("Doctor daggara veldaam", [["Doctor","doctor"],["daggara","near"],["veldaam","let's go"]],
  "Place words like 'daggara' (near), 'mundu' (in front of) and 'venaka' (behind) come after the noun, with no 'ki' or 'lo'. So 'Doctor daggara' means 'near the doctor'.",
  "'डॉक्टर के पास चलते हैं' — 'daggara' शब्द संज्ञा के बाद आता है, जैसे हिंदी में 'के पास'।");
add("Majjiga tagutaava?", [["Majjiga","buttermilk"],["tagu","drink"],["taava","will you? (casual)"]],
  "'-taava?' asks 'will you ...?' to a friend or family. The polite form is '-taaraa?', so 'tagutaaraa?' is for elders.",
  "'-taava?' = क्या तुम ...ोगे/ोगी? (अनौपचारिक)। बड़ों के लिए '-taaraa?' लगाते हैं।");
add("Kothimeera katta ivvandi", [["Kothimeera","coriander"],["katta","bunch"],["ivv","give"],["andi","polite ending"]],
  "'Katta' = bunch or bundle, used for leafy things like 'kothimeera katta' and 'aaku katta'. Ask 'katta entha?' for the price.",
  "'धनिया का एक गुच्छा दीजिए' — 'katta' = गठ्ठी/गुच्छा।");
add("Chuttaalu vachaaru", [["Chuttaa","relative (chuttam)"],["lu","plural ending"],["vach","come"],["aaru","they did (respect)"]],
  "'-lu' makes plurals of people and things: pillalu, battalu, chuttaalu. Groups of people take the respectful '-aaru' verb.",
  "'-lu' बहुवचन बनाता है। रिश्तेदार = chuttaalu, और आए = vachaaru।");
add("Nadichi vellochchu", [["Nadichi","having walked"],["vell","go"],["ochchu","can / may"]],
  "'-ochchu' means 'can' or 'it's okay to': 'vellochchu', 'tinochchu'. 'Nadichi' (having walked) shows how you go.",
  "'-ochchu' = सकते हैं/चलेगा। 'nadichi' = पैदल चलकर। 'vellochchu' = जा सकते हैं।");
add("Mee ooru ekkada?", [["Mee","your"],["ooru","town, hometown"],["ekkada","where"]],
  "Telugu questions drop 'is': 'Mee ooru ekkada?' means 'Your town where?'. Make others the same way: 'Mee illu ekkada?'.",
  "'आपका गाँव कहाँ है?'। तेलुगु में 'है' नहीं लगता: 'मी ऊरु एक्कडा?'।");
add("Repu udayam vastaanu", [["Repu","tomorrow"],["udayam","morning"],["vastaanu","I will come"]],
  "Time words stack in order: day then part of day. 'Repu saayantram' is tomorrow evening, 'repu raatri' tomorrow night.",
  "'कल सुबह आऊँगी' — पहले दिन, फिर समय: repu + udayam।");
add("Konchem vishranti theesuko", [["Konchem","a little"],["vishranti","rest"],["theesuko","take for yourself"]],
  "A verb ending in '-ko' ('theesuko') asks someone to do the action for their own benefit, in the casual way. Use '-ko' with close friends and family, and '-kondi' with elders or strangers.",
  "'थीसुको' यानी 'अपने लिए ले लो'। करीबी लोगों से '-को' और बड़ों से '-कोंडी' कहा जाता है, जैसे हिंदी में 'तुम' और 'आप' का फर्क होता है।");
add("Enni rojulu tiskovaali?", [["Enni","how many"],["rojulu","days"],["tiskovaali?","should (I) take it?"]],
  "'Enni' (how many) goes before a countable noun, like 'enni rojulu' (how many days) or 'enni gantalu' (how many hours). For amounts, use 'entha' (how much), as in 'entha dooram' (how far).",
  "'कितने दिन लेने हैं?' — 'enni' = कितने (गिनती वाली चीज़ों के लिए), 'entha' = कितना (मात्रा के लिए)।");
add("Challani neellu kaavali", [["Challani","cool, cold"],["neellu","water"],["kaavali","needed"]],
  "'Challani' = cool and 'vedi' = hot. Adjectives like these go before the noun, as in 'challani neellu'. 'Kaavali' says what you need.",
  "'challani' = ठंडा, 'vedi' = गरम। विशेषण संज्ञा से पहले आता है। 'kaavali' = चाहिए।");
add("Oka sanchi ivvandi", [["Oka","one"],["sanchi","bag"],["ivv","give"],["andi","polite ending"]],
  "'Sanchi' = a cloth or carry bag. The frame 'oka ___ ivvandi' works for any single item you need.",
  "'एक थैला दीजिए' — 'sanchi' = थैला। 'oka ___ ivvandi' किसी भी चीज़ के लिए।");
add("Aayana intlo unnaaru", [["Aayana","he (respectful)"],["int","house (inti)"],["lo","in"],["unn","be"],["aaru","is (respect)"]],
  "'-lo' means 'in' or 'at' (intlo, ooru lo). 'Aayana' is the polite 'he' and 'aavida' is the polite 'she'.",
  "'-lo' = में; 'aayana' = वे (पुरुष, आदरपूर्वक)। 'intlo' = घर में।");
add("Traffic ekkuva undi", [["Traffic","traffic"],["ekkuva","a lot"],["undi","is"]],
  "'Ekkuva' (a lot) and 'takkuva' (less) are opposites you can use with anything: 'pani ekkuva', 'neellu takkuva'. 'Undi' = is there.",
  "'ekkuva' = ज़्यादा, 'takkuva' = कम। किसी भी चीज़ के साथ: 'traffic ekkuva undi' = ट्रैफ़िक बहुत है।");
add("Konchem aagandi", [["Konchem","a little"],["aag","wait"],["andi","please (polite)"]],
  "The polite command is the verb root + 'andi': 'aag-andi', 'chepp-andi', 'chuudandi'. For friends, use the bare root, like 'aagu'.",
  "'थोड़ा रुकिए'। क्रिया की जड़ के साथ '-अंडी' लगाने से आदर वाला आदेश बनता है।");
add("Ellundi veldaam", [["Ellundi","day after tomorrow"],["vel","go"],["daam","let's"]],
  "Telugu has one word each for the days around today: monna (day before yesterday), ninna, repu, ellundi (day after tomorrow).",
  "'परसों चलें' — 'ellundi' = परसों। तेलुगु में कल/परसों के लिए अलग-अलग शब्द हैं।");
add("Naaku siggu vesindi", [["Naaku","to me"],["siggu","shyness"],["vesindi","came over"]],
  "Feelings that happen to you take 'Naaku' plus a verb such as 'vesindi' (came over) or 'vachindi' (came). Say what you feel first, then add the verb.",
  "'नाकु' का मतलब 'मुझे' है और 'वेसिंदी' का मतलब 'आ गई'। हिंदी 'मुझे शर्म आ गई' जैसा ही ढाँचा है।");
add("Naaku bharam taggaali", [["Naaku","to me"],["bharam","weight"],["taggaali","should go down"]],
  "'Naaku' plus a verb ending in '-aali' means 'I need to': 'Naaku bharam taggaali' (weight should reduce for me) or 'Naaku tinaali' (I need to eat). Telugu frames the need as something that must happen to you.",
  "'मुझे वज़न कम करना है' — 'taggaali' = कम होना चाहिए। 'Naaku' + '-aali' = मुझे ... करना है।");
add("Vedi neellu ivvu", [["Vedi","hot"],["neellu","water"],["iv","give (stem)"],["vu","you (casual command)"]],
  "'Ivvu' is the casual 'give', and 'ivvandi' is the polite one. The same swap works for 'cheppu / cheppandi' and 'raa / raandi'.",
  "'ivvu' = दे (अनौपचारिक), 'ivvandi' = दीजिए। यही बदलाव 'cheppu / cheppandi' में भी होता है।");
add("Santhaku veldaam", [["Santha","weekly market"],["ku","to"],["vel","go"],["daam","let's"]],
  "'-ku' (or '-ki') = to, a place suffix. '-daam' on a root = 'let's': veldaam, chuddaam, tinnaam. Same as 'Sare, velladaam'.",
  "'चलो हाट चलें' — '-ku/-ki' = को/में, '-daam' = चलो/आइए करें।");
add("Maa aayana office ki vellaaru", [["Maa","my/our"],["aayana","he (husband)"],["office","office"],["ki","to"],["vell","go"],["aaru","did (respect)"]],
  "A wife often calls her husband 'maa aayana' (our he) in polite company. '-ki' means 'to' a place: office ki, school ki, intiki.",
  "पत्नी अपने पति को 'maa aayana' कहती है। '-ki' = को/तक (जगह की ओर)।");
add("Traffic lo chikkukunnaanu", [["Traffic","traffic"],["lo","in"],["chikkuku","get stuck"],["nnaanu","I am"]],
  "'Chikkuku' = get stuck; '-unnaanu' = I am in that state. '-lo' means 'in' as in 'traffic lo', 'bus lo', 'ooru lo'.",
  "'chikkuku' = फँसना, '-unnaanu' = मैं ... हूँ। 'traffic lo' = ट्रैफ़िक में।");
add("Konchem cheppandi", [["Konchem","a little"],["chepp","tell"],["andi","please (polite)"]],
  "'Konchem' softens any request: 'konchem cheppandi', 'konchem aagandi'.",
  "'ज़रा बताइए'। 'कोंचेम' अनुरोध को नरम बनाता है, जैसे हिंदी 'ज़रा'।");
add("Monna vachaanu", [["Monna","day before yesterday"],["vach","come"],["aanu","I did"]],
  "'Monna' = the day before yesterday. It pairs with 'ellundi' (day after tomorrow) to make the five-day set around today.",
  "'परसों (बीते) आई थी' — 'monna' = बीता परसों।");
add("Kopamga unnava?", [["Kopam","anger"],["ga","in a state of"],["unnava","are you"]],
  "'Ga' after a noun describes a state: 'kopam-ga' (in anger), 'santhosham-ga' (happy). Swap in another noun to ask 'X ga unnava?' about how someone feels.",
  "'कोपमगा' का मतलब 'गुस्से में' है और 'उन्नावा' 'हो?' के लिए है। हिंदी 'गुस्से में हो?' जैसा सवाल है।");
add("Oopiri theesukondi", [["Oopiri","breath"],["theesu","take"],["kondi","please (for yourself)"]],
  "'Theesu' means take, draw or bring in, and it works for many things: 'oopiri theesu' (take a breath), 'photo theesu' (take a photo), 'vishramam theesu' (take a rest).",
  "'गहरी सांस लीजिए' — 'theesu' = लेना या खींचना। 'oopiri theesu' = सांस लेना, 'photo theesu' = फोटो खींचना।");
add("Nimmakaaya sharbat chestaanu", [["Nimmakaaya","lemon"],["sharbat","sharbat"],["ches","make, do (future stem)"],["taanu","I will"]],
  "'-taanu' is 'I will' for a future plan, as in 'vasthaanu'. Use 'chestaanu' to say 'I'll do/make' anything.",
  "'-taanu' = मैं ...ूँगा/ूँगी (भविष्य)। 'chestaanu' = मैं करूँगी / बनाऊँगी।");
add("Shopping ki veldaam", [["Shopping","shopping"],["ki","to"],["vel","go"],["daam","let's"]],
  "'-ki' after a word that ends in a consonant sound, '-ku' after a vowel, both mean 'to'. 'Vel-' + '-daam' = let's go.",
  "'चलो शॉपिंग चलें' — 'vel' = जाना, '-daam' = चलें।");
add("Mee abbayi ela unnadu?", [["Mee","your (respect)"],["abbayi","boy, son"],["ela","how"],["unn","be"],["adu","he is"]],
  "'Mee' is the polite 'your' (naa/nee are casual). The verb ending changes with the person: '-adu' he, '-indi' she, '-aaru' respected person.",
  "'mee' = आपका, 'unnadu' = वह है (लड़का)। लड़की के लिए 'undi' कहें।");
add("Entha time padutundi?", [["Entha","how much"],["time","time"],["padutundi","it takes"]],
  "'Entha' means how much, and 'padutundi' (it falls/takes) is how Telugu says time is taken. 'Entha time pattindi?' asks the same about the past.",
  "'entha' = कितना, 'padutundi' = लगता है। 'कितना समय लगेगा?' इसी तरह बनता है।");
add("Ikkada sign cheyyandi", [["Ikkada","here"],["sign","sign"],["cheyy","do"],["andi","please (polite)"]],
  "English nouns plus 'cheyyi/cheyyandi' make easy new verbs: 'sign cheyyandi', 'call cheyyandi', 'check cheyyandi'.",
  "'यहाँ दस्तखत कीजिए'। अंग्रेज़ी शब्द के साथ 'चेय्यंडि' जोड़कर नई क्रिया बनती है।");
add("Ee roju em plan?", [["Ee","this"],["roju","day"],["em","what"],["plan","plan"]],
  "'Ee roju' = today (this day). 'Em' (what) goes before the noun it asks about: 'em plan', 'em pani', 'em vishesham'.",
  "'आज क्या प्लान है?' — 'ee roju' = आज, 'em' = क्या।");
add("Entha bagundo!", [["Entha","how"],["bagundo","how nice!"]],
  "'Entha' (how) before an adjective ending in '-o' makes an exclamation, like 'Entha andanga undo!' (how beautiful it is!). Use it for quick admiration instead of a full sentence.",
  "'एंथा बगुंदो' का मतलब 'कितना अच्छा है!' है, जैसे हिंदी 'कितना सुंदर!'। '-ओ' से वाक्य तुरंत भावुक प्रतिक्रिया बन जाता है।");
add("Konchem padukuntaanu", [["Konchem","a little"],["padu","lie down"],["kuntaanu","I will (for myself)"]],
  "'Padu' means to lie down, and at home it often means resting in bed. The polite command is 'padukondi' (please lie down), which you can use with a child who is tired.",
  "'थोड़ी देर लेटती हूँ' — 'padu' = लेटना। 'padukondi' = आप लेट जाइए।");
add("Cheruku rasam tagudaam", [["Cheruku","sugarcane"],["rasam","juice"],["tagu","drink"],["daam","let's"]],
  "'Rasam' also means juice, so fruit juices are often 'X rasam'. Add '-daam' to any verb root to suggest it.",
  "'rasam' का अर्थ रस भी है, इसलिए जूस अक्सर 'X rasam' कहलाते हैं। किसी भी क्रिया में '-daam' जोड़ें।");
add("Market ki veltunnaanu", [["Market","market"],["ki","to"],["vel","go"],["tunnaanu","I am (doing)"]],
  "'-tunnaanu' = I am doing it right now. It also works for other verbs: chestunnaanu, vastunnaanu, chustunnaanu.",
  "'मैं बाज़ार जा रही हूँ' — '-tunnaanu' = रहा/रही हूँ।");
add("Maa ammayi chaduvukuntondi", [["Maa","our"],["ammayi","girl, daughter"],["chaduvu","study"],["kuntondi","is doing (for herself)"]],
  "'-kuntondi' is 'she/it is doing' with the reflexive '-ku' inside. Change it to '-kuntunnaanu' for 'I am doing' or '-kuntunnaadu' for 'he is doing'.",
  "'-kuntondi' = वह कर रही है (अपने लिए)। 'मैं' के लिए '-kuntunnaanu' होता है।");
add("Oka ganta pattindi", [["Oka","one"],["ganta","hour"],["pattindi","it took"]],
  "'Pattindi' = it took (past), a partner of 'padutundi' (it takes). Swap 'oka ganta' for 'rendu gantalu' or 'ardha ganta'.",
  "'pattindi' = लगा (भूतकाल), 'padutundi' = लगता है का साथी। 'oka ganta' = एक घंटा।");
add("Malli okasaari cheppandi", [["Malli","again"],["oka","one"],["saari","time"],["chepp","tell"],["andi","please"]],
  "'Oka saari' is 'one time', and 'rendu saarlu' is 'two times'. Use it for 'once more' in other requests too.",
  "'एक बार फिर बोलिए'। 'ओका सारि' = एक बार।");
add("Prathi roju walk chestaanu", [["Prathi","every"],["roju","day"],["walk","walk"],["ches","do"],["taanu","I (habit/will)"]],
  "'-taanu' after a root gives a habit or promise: 'chestaanu', 'veltaanu'. 'Prathi' (every) works with any noun: prathi vaaram, prathi nela.",
  "'मैं हर रोज़ टहलती हूँ' — 'prathi' = हर, '-taanu' = आदत/भविष्य।");
add("Nuvvu chaala busy aipoyav", [["Nuvvu","you"],["chaala","very"],["busy","busy"],["aipoyav","have become"]],
  "'-aipoyav' (have become, completely) shows a change that has already happened. It often carries a light tease, and the 'ayi' part is the same root you see in 'Pani ayipoindi'.",
  "'आइपोयावु' का मतलब 'हो गई हो' है, यानी पूरी तरह बदल गई हो। हिंदी 'तुम तो बड़ी बिज़ी हो गई हो' जैसा हल्का ताना।");
add("Nidra bagaa vachindaa?", [["Nidra","sleep"],["bagaa","well"],["vachindaa?","did it come? (question)"]],
  "Adding '-aa' to a past verb turns a statement into a question: 'vachindi' (it came) becomes 'vachindaa?' (did it come?). The same question ending works for other past verbs.",
  "'नींद अच्छी आई?' — 'vachindaa?' = आई क्या? 'vachindi' = आई; '-aa' प्रश्न बनाता है।");
add("Kaapi lo chakkera takkuva", [["Kaapi","coffee"],["lo","in"],["chakkera","sugar"],["takkuva","less"]],
  "'-lo' means 'in': 'kaapi lo', 'intlo', 'bag lo'. Spoken Telugu often drops 'undi' in short orders like this.",
  "'-lo' = में: 'kaapi lo' = कॉफ़ी में। छोटे वाक्यों में 'undi' अक्सर छूट जाता है।");
add("Daggarlo dukaanam undaa?", [["Daggar","near"],["lo","in"],["dukaanam","shop"],["undaa","is there?"]],
  "'-lo' = in or at: daggarlo (nearby), intlo (at home), shop lo. 'Undaa?' = is there?",
  "'पास में दुकान है क्या?' — '-lo' = में, 'undaa' = है क्या?");
add("Naaku oka akka undi", [["Naaku","to me"],["oka","one, a"],["akka","elder sister"],["undi","there is"]],
  "Telugu says 'to me there is' for 'I have': Naaku ... undi. It works for people and things: Naaku oka doubt undi.",
  "'Naaku ... undi' = मेरे पास/मेरी ... है। 'oka' = एक।");
add("Reach ayyaanu", [["Reach","reach"],["ayy","become"],["aanu","I did"]],
  "'Ayyaanu' (I became) with an English word is a quick verb: 'reach ayyaanu', 'ready ayyaanu', 'free ayyaanu'. The '-aanu' ending is 'I did'.",
  "'ayyaanu' = हो गया। अंग्रेज़ी शब्द + 'ayyaanu' से आसानी से क्रिया बनती है: 'reach ayyaanu' = पहुँच गई।");
add("Nemmadiga cheppandi", [["Nemmadiga","slowly"],["chepp","tell"],["andi","please"]],
  "'Nemmadiga' (slowly) goes before the verb. Also try it with 'nadapandi' (walk) or 'maatlaadandi' (speak).",
  "'धीरे बोलिए'। 'नेम्मदिगा' = धीरे-धीरे, और यह क्रिया से पहले आता है।");
add("Ee vaaram chaala busy", [["Ee","this"],["vaaram","week"],["chaala","very"],["busy","busy"]],
  "'Vaaram' means both 'week' and 'weekday' (aadi-vaaram). 'Ee' = this, 'vache' = coming/next, 'poyina' = gone/last.",
  "'इस हफ़्ते बहुत व्यस्त हूँ' — 'vaaram' = हफ़्ता और वार दोनों।");
add("Ee blouse ni ekkada kuttinchav?", [["Ee","this"],["blouse","blouse"],["ni","(object marker)"],["ekkada","where"],["kuttinchav","had it stitched"]],
  "'Ni' marks the thing being acted on, so 'ee blouse ni' is 'this blouse' as the object. '-inchu' means you had someone else do the action, as in 'kuttinchu' (get stitched).",
  "'नि' वस्तु को चिह्नित करता है, जैसे हिंदी में 'को'। '-इंचु' का मतलब किसी और से करवाना है, जैसे हिंदी 'सिलवाना'।");
add("Gontu noppi ga undi", [["Gontu","throat"],["noppi","pain"],["ga undi","is (in this state)"]],
  "In Telugu a body part and 'noppi' (pain) join into 'ache' phrases: 'gontu noppi' (sore throat), 'pallu noppi' (toothache), 'thala noppi' (headache). Reuse the same pair with any body part.",
  "'गला दर्द कर रहा है' — शरीर का अंग + 'noppi' (दर्द) मिलकर 'गले का दर्द' बनता है। यही ढाँचा हर अंग के साथ चलता है।");
add("Tea lo allam veyyi", [["Tea","tea"],["lo","in"],["allam","ginger"],["veyyi","put (casual)"]],
  "'Veyyi' is 'put/add' for things going into something. Pair it with '-lo' to say where: 'tea lo allam veyyi'.",
  "'veyyi' = डाल। 'lo' के साथ बताते हैं कहाँ: 'tea lo allam veyyi' = चाय में अदरक डाल।");
add("Ikkada ammutaaraa?", [["Ikkada","here"],["ammu","sell"],["taaraa","do (they)?"]],
  "'Ammu' = sell, 'konu' = buy. '-taaraa' makes a polite 'will/do they ...?' question. Compare 'Auto vastaara?'.",
  "'क्या यहाँ बिकता है?' — 'ammu' = बेचना, '-taaraa' = क्या वे ...?");
add("Naaku iddaru pillalu", [["Naaku","to me"],["iddaru","two (people)"],["pillalu","children"]],
  "'Iddaru' is 'two people'; things use 'rendu'. 'Undi' (have) is understood without being said.",
  "'iddaru' = दो (लोग); चीज़ों के लिए 'rendu'। 'है' अलग से नहीं बोलते।");
add("Bike meeda veltunnaanu", [["Bike","bike"],["meeda","on"],["velt","go"],["unnaanu","I am"]],
  "'Meeda' = on top of. It is used for vehicles in Telugu: 'bike meeda', 'cycle meeda'. For inside, use '-lo' as in 'car lo'.",
  "'meeda' = पर। बाइक/साइकिल 'पर' जाते हैं तो 'meeda'; कार/बस 'में' हो तो 'lo'।");
add("Naaku oka pani cheyyagalaraa?", [["Naaku","to me"],["oka","one"],["pani","work"],["cheyya","do"],["galaraa?","are you able? (polite)"]],
  "'-galaru' means 'can' in a polite way. It is a smoother way to ask than a command.",
  "'क्या आप मेरा एक काम कर सकते हैं?'। '-गलारा?' = सकते हैं क्या (आदर वाला)।");
add("Vache vaaram kaludaam", [["Vache","coming / next"],["vaaram","week"],["kalu","meet"],["daam","let's"]],
  "'Vache' (the coming) makes 'next': vache vaaram, vache nela. Same '-daam' as in 'veldaam'.",
  "'अगले हफ़्ते मिलते हैं' — 'vache' = आने वाला/अगला।");
add("Nee kallu chaala andanga unnayi", [["Nee","your"],["kallu","eyes"],["chaala","very"],["andanga","beautifully"],["unnayi","are (things)"]],
  "'Unnayi' means 'are' for plural things like kallu (eyes) or poolu (flowers), while one thing takes 'undi'. People take 'unnav' (you) or 'unnaru' (polite).",
  "'उन्नायि' बहुवचन चीज़ों के लिए 'हैं' है, जैसे आँखें। एक चीज़ के लिए 'उंदि' और इंसान के लिए 'उन्नाव/उन्नारु' आता है।");
add("Naaku pallu noppi ga undi", [["Naaku","to me"],["pallu","teeth"],["noppi","pain"],["ga undi","is"]],
  "'Pallu' is the plural 'teeth', and it is also what you brush. When you name a body part that hurts, 'naaku' (to me) comes first, as in 'Naaku kadupu noppi ga undi'.",
  "'मेरे दाँत में दर्द है' — 'pallu' = दाँत। शुरुआत में 'naaku' (मुझे) आता है।");
add("Vaanalo bajji tindaam", [["Vaana","rain"],["lo","in"],["bajji","fritters"],["tin","eat"],["daam","let's"]],
  "'Vaana' + '-lo' = in the rain. '-lo' also works for place and time, such as 'chalilo' (in the cold).",
  "'vaana' + '-lo' = बारिश में। '-lo' जगह और मौसम दोनों के लिए चलता है।");
add("Naaku kaavalsindi idi kaadu", [["Naaku","to me"],["kaavalsindi","what is needed"],["idi","this"],["kaadu","is not"]],
  "'Kaavalsindi' = what is needed. 'Kaadu' = is not (for things and nouns), unlike 'ledu' = is absent.",
  "'मुझे जो चाहिए वह यह नहीं है' — 'kaadu' = नहीं है (वस्तु का), 'ledu' = मौजूद नहीं।");
add("Mee intlo entha mandi unnaaru?", [["Mee","your"],["int","house"],["lo","in"],["entha","how many"],["mandi","people"],["unn","be"],["aaru","are"]],
  "'Mandi' counts people: iddaru mandi, naalugu mandi. Use 'enni' to count things.",
  "'mandi' = लोग (गिनती में), जैसे 'चार लोग'। चीज़ों के लिए 'enni' चलता है।");
add("Car lo veldaam", [["Car","car"],["lo","in"],["vel","go"],["daam","let's"]],
  "'-daam' means 'let's'. 'Veldaam' = let's go. Same pattern: 'chuddaam' (let's see), 'kaludaam' (let's meet).",
  "'-daam' = चलो/आओ हम ... करें। 'veldaam' = चलें। 'chuddaam' = देखें।");
add("Door teeyandi", [["Door","door"],["teey","open, remove"],["andi","please"]],
  "'Teeyi' means to open, pull off or take away. Context decides: 'door teeyi' (open), 'chaadar teeyi' (pull off the sheet).",
  "'दरवाज़ा खोलिए'। 'तीयि' = खोलना या हटाना।");
add("Poyina aadivaaram vachaanu", [["Poyina","gone / last"],["aadi","sun"],["vaaram","day"],["vach","come"],["aanu","I did"]],
  "'Poyina' (the gone) makes 'last': poyina vaaram, poyina nela. 'Vache' is next, 'poyina' is last.",
  "'पिछले रविवार आई थी' — 'poyina' = बीता हुआ/पिछला।");
add("Nee jutlu chaala baagunnayi", [["Nee","your"],["jutlu","hair"],["chaala","very"],["baagu","good"],["nnayi","are (things)"]],
  "'Jutlu' is already plural (hair), so it takes 'baagunnayi'. The word 'baagu' (good) plus 'unnayi' joins into one smooth word.",
  "'जुट्लु' बहुवचन है, इसलिए 'बागुन्नायि' (अच्छे हैं) लगता है। 'बागु' यानी अच्छा।");
add("Naa kaallu noppi ga unnayi", [["Naa","my"],["kaallu","legs"],["noppi ga","painful"],["unnayi","are"]],
  "'Kaallu' means legs or feet and is always plural in speech, so the verb is 'unnayi' (are), not 'undi' (is). Things you have two of, like eyes and hands, behave the same way.",
  "'मेरे पैर दर्द कर रहे हैं' — 'kaallu' बहुवचन है, इसलिए 'unnayi' (हैं) लगता है, 'undi' (है) नहीं।");
add("Inko laddu ivvu", [["Inko","another one"],["laddu","laddu"],["iv","give (stem)"],["vu","(casual command)"]],
  "'Inko' = another/one more, and it goes before the noun: 'inko laddu', 'inko cup'.",
  "'inko' = एक और, संज्ञा से पहले: 'inko laddu' = एक और लड्डू।");
add("Em konaali?", [["Em","what"],["kon","buy"],["aali","must/should"]],
  "'-aali' = must or should: konaali, cheyyaali, vellaali. 'Em' = what.",
  "'क्या ख़रीदना है?' — '-aali' = चाहिए/करना है।");
add("Maa cousin vachaaru", [["Maa","our"],["cousin","cousin"],["vach","come"],["aaru","did (respect)"]],
  "English words like 'cousin' drop straight into Telugu sentences. Telugu also has exact words for each cousin, but 'cousin' is widely understood.",
  "'cousin' अंग्रेज़ी शब्द है जो तेलुगु में आम चलता है। क्रिया 'vachaaru' आदर के लिए है।");
add("Petrol takkuvaga undi", [["Petrol","petrol"],["takkuva","less"],["ga","-ly"],["undi","is"]],
  "'Takkuva' (less) + '-ga' = 'on the low side'. 'X takkuvaga undi' fits battery, water, money and time.",
  "'takkuva' = कम। 'petrol takkuvaga undi' = पेट्रोल कम है। बैटरी, पानी के लिए भी चलता है।");
add("Door veyyandi", [["Door","door"],["veyy","put, shut"],["andi","please"]],
  "'Veyyi' is 'put or place', and it also means to shut, as in 'Light veyyi'. Telugu uses one verb for many 'putting' actions.",
  "'दरवाज़ा बंद कीजिए'। 'वेय्यि' = रखना या लगाना।");
add("Vache nelalo pelli undi", [["Vache","coming / next"],["nela","month"],["lo","in"],["pelli","wedding"],["undi","there is"]],
  "'Nela' is a month, 'lo' puts the event in it. 'Undi' (there is) is the all-purpose 'has/is there' word.",
  "'अगले महीने शादी है' — 'nela' = महीना, 'lo' = में।");
add("Nee gonthu chaala madhuramga undi", [["Nee","your"],["gonthu","voice"],["chaala","very"],["madhuram","sweet"],["ga","-ly"],["undi","is"]],
  "Add 'ga' to an adjective-like word to make it an adverb: 'madhuram' (sweet) becomes 'madhuramga' (sweetly). The same trick gives 'andanga' and 'nemmadiga'.",
  "'मधुरम' में 'गा' जोड़ने से 'मधुरमगा' (मीठे ढंग से) बनता है। हिंदी में 'सुंदर' से 'सुंदरता से' जैसा।");
add("Naa mokaallu noppi ga unnayi", [["Naa","my"],["mokaallu","knees"],["noppi ga","painful"],["unnayi","are"]],
  "Knees ('mokaallu') are plural in Telugu, like 'kaallu' (legs), so they take 'unnayi'. Swap in 'chetulu' (hands) or 'kallu' (eyes) to describe other aches.",
  "'मेरे घुटनों में दर्द है' — 'mokaallu' = घुटने। बहुवचन होने से 'unnayi' लगता है।");
add("Teepi tinaalani undi", [["Teepi","something sweet"],["tin","eat (stem)"],["aalani undi","I feel like"]],
  "Verb stem + '-aalani undi' says 'I feel like doing it'. 'Teepi' alone can mean 'something sweet'. Try it with 'chudaalani undi' (I feel like watching).",
  "क्रिया की जड़ + '-aalani undi' = ...ने का मन है। 'teepi' अकेला भी 'कुछ मीठा' का काम करता है।");
add("Inka em kaavali?", [["Inka","still/more"],["em","what"],["kaavali","needed"]],
  "'Inka' = still, more, yet. 'Kaavali' = needed. Pair them to ask for anything else.",
  "'और क्या चाहिए?' — 'inka' = और/अभी भी।");
add("Cousins tho aadukunnaanu", [["Cousins","cousins"],["tho","with"],["aadu","play"],["kunnaanu","I did (for myself)"]],
  "'-tho' means 'with': friends tho, amma tho. '-kunnaanu' is the 'I did' form of the reflexive verb.",
  "'-tho' = के साथ। 'aadukunnaanu' = मैं खेली/खेला।");
add("Tyre puncture ayyindi", [["Tyre","tyre"],["puncture","puncture"],["ayyindi","became"]],
  "'Ayyindi' (it became) turns a noun into a state: 'puncture ayyindi', 'late ayyindi', 'time ayyindi'. It is for things, not people.",
  "'ayyindi' = हो गया (वस्तु के लिए)। 'puncture ayyindi' = पंक्चर हो गया। 'late ayyindi' = देर हो गई।");
add("Konchem daari ivvandi", [["Konchem","a little"],["daari","way"],["ivv","give"],["andi","please"]],
  "'Ivvu' (give) comes with many nouns: 'daari ivvu' (let me pass), 'time ivvu' (give time).",
  "'ज़रा रास्ता दीजिए'। 'इव्वु' = देना।");
add("Ee roju date entha?", [["Ee","this"],["roju","day"],["date","date"],["entha","how much / what"]],
  "'Entha' (how much) is used for numbers of all kinds: price, date, time, age. 'Ee roju date entha?' is the natural everyday way.",
  "'आज तारीख़ क्या है?' — संख्या पूछने पर 'entha' आता है।");
add("Nuvvu chaala manchi manishivi", [["Nuvvu","you"],["chaala","very"],["manchi","good"],["manishi","person"],["vi","you are"]],
  "A noun plus '-vi' means 'you are that', so no separate 'is/are' word is needed. Telugu often drops the verb 'to be' when a noun can carry it.",
  "संज्ञा के बाद '-वि' जोड़ने से 'तुम ... हो' बन जाता है, अलग 'हो' शब्द की ज़रूरत नहीं।");
add("Naa chetulu noppi ga unnayi", [["Naa","my"],["chetulu","hands"],["noppi ga","painful"],["unnayi","are"]],
  "'Cheyyi' is one hand and 'chetulu' is hands. The singular and plural change the verb: 'undi' for one, 'unnayi' for many.",
  "'मेरे हाथ दर्द कर रहे हैं' — 'cheyyi' = एक हाथ, 'chetulu' = हाथ (बहुवचन)।");
add("Vedi vedi ga tinu", [["Vedi","hot"],["vedi","hot"],["ga","-ly"],["tinu","eat"]],
  "Saying a word twice, as in 'vedi vedi', makes it stronger: piping hot. The same works for 'chaala chaala' or 'kaasepu kaasepu'.",
  "शब्द को दो बार बोलने से अर्थ गहरा हो जाता है: 'vedi vedi' = गरमा-गरम।");
add("Anni ivvandi", [["Anni","all (things)"],["ivv","give"],["andi","polite ending"]],
  "'Anni' = all things, 'andaru' = all people. Both start with 'an-' for 'all'.",
  "'सब दे दीजिए' — 'anni' = सब (वस्तुएँ), 'andaru' = सब लोग।");
add("Maa peddamma ooru nunchi vachaaru", [["Maa","our"],["pedd","elder"],["amma","mother"],["ooru","town, village"],["nunchi","from"],["vach","come"],["aaru","did (respect)"]],
  "'nunchi' means 'from' a place: ooru nunchi, office nunchi, school nunchi. Telugu puts it after the noun, like a suffix.",
  "'nunchi' = से (जगह से)। हिंदी में 'से' शब्द के बाद आता है, वैसे ही यहाँ भी।");
add("Cab book chestaanu", [["Cab","cab"],["book","book"],["ches","do"],["taanu","I will"]],
  "'Ches' + '-taanu' = 'I'll do'. The same ending makes 'I will' from any root: 'chestaanu', 'pampistaanu', 'cheptaanu'.",
  "'-taanu' = मैं ... करूँगी। 'book chestaanu' = मैं बुक कर दूँगी। भविष्य का रूप।");
add("Konchem neellu ivvandi", [["Konchem","a little"],["neellu","water"],["ivv","give"],["andi","please"]],
  "The thing you want comes first and the verb last: 'konchem neellu ivvandi'. Swap the noun for anything else.",
  "'थोड़ा पानी दीजिए'। चीज़ पहले, क्रिया अंत में, जैसे हिंदी में।");
add("Ee roju em vaaram?", [["Ee","this"],["roju","day"],["em","what"],["vaaram","weekday"]],
  "'Em vaaram' = which weekday. Answer with 'Aadivaaram', 'Somavaaram' and the rest.",
  "'आज कौन सा वार है?' — जवाब में 'Somavaaram' आदि।");
add("Nee chethi vanta amrutham", [["Nee","your"],["chethi","hand's"],["vanta","cooking"],["amrutham","nectar"]],
  "Telugu praises cooking as 'hand's cooking' (chethi vanta), meaning the cook's own touch. 'Amrutham' is a handy word for anything delicious.",
  "तेलुगु में खाने की तारीफ़ 'हाथ की रसोई' कहकर की जाती है, हिंदी 'हाथ का स्वाद' जैसा। 'अमृतम' मतलब अमृत।");
add("Naaku nadumu noppi ga undi", [["Naaku","to me"],["nadumu","back or waist"],["noppi","pain"],["ga undi","is"]],
  "'Nadumu' is the lower back or waist, and it is the usual word for back pain at home. It follows the same 'body part + noppi' pattern.",
  "'मेरी कमर में दर्द है' — 'nadumu' = कमर। 'noppi' = दर्द।");
add("Bellam tho chesaanu", [["Bellam","jaggery"],["tho","with"],["ches","made (stem)"],["aanu","I (past)"]],
  "'-tho' means 'with' or 'using': 'bellam tho' (with jaggery), 'chethi tho' (with the hand). It names the ingredient or tool.",
  "'-tho' = के साथ / से: 'bellam tho' = गुड़ से। सामग्री या औज़ार बताने में काम आता है।");
add("Andariki kaavali", [["Andari","everyone"],["ki","for"],["kaavali","needed"]],
  "'-ki' = for or to a person: andariki (for all), naaku (for me), neeku (for you). 'Kaavali' = needed.",
  "'सबके लिए चाहिए' — '-ki' = के लिए/को।");
add("Chinnamma ki phone chestunnaanu", [["Chinn","younger (chinna)"],["amma","aunt"],["ki","to"],["phone","phone"],["ches","do"],["tunnaanu","I am doing"]],
  "'phone cheyyi' = call. 'Chinnamma ki' = to aunty. '-tunnaanu' is the 'I am doing it now' ending for all verbs.",
  "'phone cheyyadam' = फोन करना। 'ki' = को; '-tunnaanu' = रही/रहा हूँ।");
add("Flight late ayyindi", [["Flight","flight"],["late","late"],["ayyindi","became"]],
  "'Late ayyindi' covers both 'is late' and 'got late'. For people use '-aanu': 'late ayyaanu' (I'm late). Compare with existing 'Chaala late ayyindi'.",
  "'late ayyindi' = देर हो गई (चीज़ के लिए)। अपने लिए 'late ayyaanu' = मुझे देर हो गई।");
add("Konchem pen ivvava?", [["Konchem","a little"],["pen","pen"],["ivv","give"],["ava?","will you? (casual)"]],
  "'-ava?' makes a casual request question. The polite form is '-aara?', so 'ivvaraa?'.",
  "'क्या तुम पेन दोगे?'। '-अवा?' अनौपचारिक अनुरोध है।");
add("Repu selavu", [["Repu","tomorrow"],["selavu","holiday / leave"]],
  "No verb needed: noun + noun makes a full sentence. 'Selavu' is both a holiday and leave from work.",
  "'कल छुट्टी है' — तेलुगु में 'है' लगाना ज़रूरी नहीं।");
add("Neelo chaala talent undi", [["Nee","you"],["lo","in"],["chaala","a lot of"],["talent","talent"],["undi","is"]],
  "'-lo' means 'in', so 'neelo' is 'in you'. The same ending is in 'intlo' (in the house) and 'office lo'.",
  "'-लो' का मतलब 'में' है, इसलिए 'नीलो' = 'तुम में'। 'इंट्लो' = 'घर में' भी यही।");
add("Bhujam noppi ga undi", [["Bhujam","shoulder"],["noppi","pain"],["ga undi","is"]],
  "You can drop 'naaku' when the speaker is obvious, since 'Bhujam noppi ga undi' is understood as 'my shoulder'. Spoken Telugu often leaves out words that are clear from the situation.",
  "'कंधे में दर्द है' — बोलचाल में 'naaku' (मुझे) छोड़ भी सकते हैं, जैसे हिंदी में कभी 'मेरे' छोड़ देते हैं।");
add("Nei vesthe baguntundi", [["Nei","ghee"],["ves","put (stem)"],["the","if"],["baguntundi","will be good"]],
  "'-the' / '-te' on a verb stem means 'if'. 'Baguntundi' is the 'will be good' future of 'baagundi'. Together they give advice: if you do X, it will be good.",
  "क्रिया की जड़ के बाद '-te' = अगर। 'baguntundi' = अच्छा होगा। 'nei vesthe' = घी डालो तो।");
add("Okati, rendu, moodu", [["Okati","one"],["rendu","two"],["moodu","three"]],
  "Telugu counting starts okati, rendu, moodu, naalugu, aidu. Say the numbers out loud as you count things.",
  "'एक, दो, तीन' — okati, rendu, moodu। गिनते समय बोलकर अभ्यास करें।");
add("Pakkinti aunty vachaaru", [["Pakk","next"],["inti","of the house"],["aunty","aunty"],["vach","come"],["aaru","did (respect)"]],
  "'Pakkinti' works like an adjective: pakkinti vaallu = the neighbours. Elders are always followed by '-aaru'.",
  "'pakkinti' = बगल के घर की। बड़ों के लिए '-aaru' लगाते हैं।");
add("Gate ekkada?", [["Gate","gate"],["ekkada","where"]],
  "'X ekkada?' needs no verb: just the thing plus 'ekkada'. It works for 'lift ekkada?', 'parking ekkada?' and 'toilet ekkada?'.",
  "'X ekkada?' = X कहाँ है? क्रिया की ज़रूरत नहीं। 'gate ekkada?' = गेट कहाँ है?");
add("Naaku help cheyyi", [["Naaku","to me"],["help","help"],["cheyyi","do (casual command)"]],
  "'Cheyyi' is the casual command, and 'cheyyandi' is polite. 'Help cheyyi' sounds natural with family.",
  "'मेरी मदद करो'। 'चेय्यि' = करो।");
add("Poddunne lechaanu", [["Poddunne","early in the morning"],["lech","get up"],["aanu","I did"]],
  "'Poddu' is the early morning; '-nne' stresses it. 'Poddunne' is the natural 'at the crack of dawn'.",
  "'सुबह-सुबह उठी' — 'poddunne' = सुबह तड़के।");
add("Neeku chaala telivi undi", [["Neeku","to you"],["chaala","a lot"],["telivi","intelligence"],["undi","is"]],
  "'X ku Y undi' is how Telugu says 'X has Y', literally 'to X, Y is'. It matches 'Naaku oka doubt undi' and works for any quality or thing a person has.",
  "'X-कु Y उंदि' का मतलब 'X के पास Y है'। 'नीकु' = 'तुम्हारे पास', जैसे हिंदी 'तुम में समझ है'।");
add("Chevi noppi ga undi", [["Chevi","ear"],["noppi","pain"],["ga undi","is"]],
  "'Chevi' (ear) is singular here, so the verb is 'undi'. Add '-aa' to the end of 'undi' to turn it into a question: 'undaa?' (is it?).",
  "'कान में दर्द है' — 'chevi' = कान। अंत में '-aa' लगाने पर 'undaa?' = है क्या?");
add("Kaakarakaaya aarogyaaniki manchidi", [["Kaakarakaaya","bitter gourd"],["aarogyaaniki","for health"],["manchidi","is good"]],
  "'-ki' means 'for' or 'to', and 'aarogyam' (health) becomes 'aarogyaaniki' (for health). 'Aarogyaaniki manchidi' = good for health, so use it for any healthy food.",
  "'-ki' = के लिए: 'aarogyaaniki' = सेहत के लिए। 'manchidi' = अच्छा है।");
add("Naalugu, aidu, aaru", [["Naalugu","four"],["aidu","five"],["aaru","six"]],
  "'Aaru' = six, and 'edu' = seven. Practise these out loud while you count.",
  "'चार, पाँच, छह' — naalugu, aidu, aaru।");
add("Pakkinti vaallaki sweet ivvu", [["Pakk","next"],["inti","of the house"],["vaalla","of those people"],["ki","to"],["sweet","sweet"],["ivvu","give"]],
  "'vaallu' means those people; 'vaallaki' means 'to them'. Add '-ki' to any noun to say 'to' someone.",
  "'vaallu' = वे लोग; 'vaallaki' = उन्हें। '-ki' = को।");
add("Boarding ayyindaa?", [["Boarding","boarding"],["ayyind","happened"],["aa","question"]],
  "'Ayyindaa?' = 'has it happened?'. Use it as a quick question for 'meeting ayyindaa?', 'pani ayyindaa?', 'snaanam ayyindaa?'.",
  "'ayyindaa?' = हो गया क्या? 'meeting ayyindaa?', 'pani ayyindaa?' जैसे सवालों में भी।");
add("Vinandi", [["Vin","listen"],["andi","please"]],
  "Wives often say 'vinandi' to get a husband's attention, just like Hindi 'sunte ho'. For others, 'vinu' is the casual form.",
  "'सुनिए'। हिंदी के 'सुनिए जी' की तरह यह ध्यान खींचने के लिए है।");
add("Madhyaanam kaludaam", [["Madhyaanam","afternoon"],["kalu","meet"],["daam","let's"]],
  "Day parts: udayam (morning), madhyaanam (afternoon), saayantram (evening), raatri (night). They all fit before a verb with no extra words.",
  "'दोपहर में मिलते हैं' — madhyaanam = दोपहर।");
add("Nee gurinchi garvam ga undi", [["Nee","you"],["gurinchi","about"],["garvam","pride"],["ga","in a way"],["undi","is"]],
  "'Gurinchi' means 'about', so 'nee gurinchi' is 'about you'. It also works in 'Telugu gurinchi cheppu' (tell me about Telugu).",
  "'गुरिंची' = 'के बारे में'। 'नी गुरिंची' = 'तुम्हारे बारे में', और 'गर्वम' = गर्व।");
add("Naa kallu mandutunnayi", [["Naa","my"],["kallu","eyes"],["mandu","burn"],["tunnayi","are (doing it now)"]],
  "'-tunnayi' is the 'are doing right now' ending for plural things, as '-tunnaanu' is for 'I'. 'Mandu' as a verb root means to burn or sting.",
  "'मेरी आँखें जल रही हैं' — '-tunnayi' = रही हैं (वर्तमान, बहुवचन)।");
add("Palakura pappu naaku ishtam", [["Palakura","spinach"],["pappu","dal"],["naaku","to me"],["ishtam","liking"]],
  "Here the thing comes first and 'naaku ishtam' last, which is the other way round from 'Naaku nachindi'. Both are natural, so put the topic first when you want to stress it.",
  "यहाँ चीज़ पहले आई और 'naaku ishtam' बाद में। क्रम बदलने से भी वाक्य सही रहता है, ज़ोर बदल जाता है।");
add("Edu, enimidi, tommidi, padi", [["Edu","seven"],["enimidi","eight"],["tommidi","nine"],["padi","ten"]],
  "'Padi' = ten and the base for teens like 'padakondu' (eleven). Memorise 1 to 10 first.",
  "'सात, आठ, नौ, दस' — edu, enimidi, tommidi, padi।");
add("Aa papa chaala muddugaa undi", [["Aa","that"],["papa","baby girl"],["chaala","very"],["muddu","cuteness"],["gaa","-ly"],["undi","is"]],
  "'-gaa' turns a noun into an adjective-like phrase: muddugaa undi (is cute), andangaa undi. 'Papa' is a baby girl; 'babu' is a baby boy.",
  "'muddu' = प्यारापन, '-gaa undi' = है। 'papa' = बच्ची, 'babu' = बच्चा।");
add("Passport marchipokandi", [["Passport","passport"],["marchip","forget"],["okandi","please don't"]],
  "'-okandi' makes a polite negative command ('please don't'): 'marchipokandi'. Casual form is '-oku': 'marchipoku'. Use with 'aalasyam cheyyakandi' too.",
  "'-okandi' = कृपया ... मत कीजिए। अनौपचारिक में '-oku': 'marchipoku' (मत भूलना)।");
add("Daya chesi cheppandi", [["Daya","kindness"],["chesi","having done"],["chepp","tell"],["andi","please"]],
  "'Chesi' means 'having done'. 'Daya chesi' is 'having shown kindness', the polite 'kindly'.",
  "'कृपया बताइए'। 'चेसि' = करके, यानी 'दया करके'।");
add("Repu naaku appointment undi", [["Repu","tomorrow"],["naaku","to me"],["appointment","appointment"],["undi","there is"]],
  "Possession is 'naaku ... undi' (to me there is). The same frame gives 'naaku exam undi', 'naaku time undi'.",
  "'मेरे पास/मुझे कल अपॉइंटमेंट है' — 'naaku ... undi' = 'मेरे पास ... है'।");
add("Chaala baaga cheppav", [["Chaala","very"],["baaga","well"],["cheppav","you said"]],
  "'Baaga' is 'well' (the adverb), while 'baagundi' is 'is good'. The ending '-av' on a past verb means 'you did it'.",
  "'बागा' = 'अच्छे से' और 'बागुंदी' = 'अच्छा है'। भूतकाल में '-अव' = 'तुमने किया'।");
add("Naaku kaallu laagutunnayi", [["Naaku","to me"],["kaallu","legs"],["laagu","pull"],["tunnayi","are (doing it now)"]],
  "'Laagu' means to pull or drag, and 'kaallu laagutunnayi' is the home way to say your legs are cramping. Telugu often describes pain with a plain action word.",
  "'मेरे पैर खिंच रहे हैं' — 'laagu' = खींचना। मांसपेशियों के खिंचाव के लिए यही रोज़ की बोली है।");
add("Avakaya chaala kaaram", [["Avakaya","mango pickle"],["chaala","very"],["kaaram","spicy"]],
  "Telugu often drops 'undi' in quick remarks: 'chaala kaaram', 'chaala vedi'. 'Chaala' = very, placed right before the word it strengthens.",
  "छोटे वाक्यों में 'undi' छोड़ देते हैं: 'chaala kaaram' = बहुत तीखा। 'chaala' = बहुत।");
add("Padi, iravai, muppai", [["Padi","ten"],["iravai","twenty"],["muppai","thirty"]],
  "Tens: padi (10), iravai (20), muppai (30), nalabhai (40), yabhai (50). Use them in prices.",
  "'दस, बीस, तीस' — padi, iravai, muppai। दाम बताने में काम आते हैं।");
add("Attha gaariki kaapi ivvu", [["Attha","mother-in-law"],["gaari","respectful (of gaaru)"],["ki","to"],["kaapi","coffee"],["ivvu","give"]],
  "'gaaru' becomes 'gaari' before '-ki'. Without 'ivvu' you can say 'ivvandi' (polite) to an elder.",
  "'gaaru' + 'ki' = 'gaariki', यानी सास जी को। बड़ों से 'ivvandi' कहें।");
add("Luggage vachchindaa?", [["Luggage","luggage"],["vachchind","came"],["aa","question"]],
  "'Vachchindi' means 'it came' for any single thing. Use it for luggage, auto, parcel or rain: 'vaana vachchindi'. Add '-aa' to ask.",
  "'vachchindi' = आ गया/आ गई। सामान, पार्सल, बारिश सबके लिए। '-aa' जोड़कर सवाल।");
add("Evaru vachaaru?", [["Evaru","who"],["vach","come"],["aaru","they (polite)"]],
  "'-aaru' is the polite 'he/she/they' ending in the past: 'vachaaru', 'cheppaaru'. For one casual person it is '-aadu'.",
  "'कौन आया?' आदर से। '-आरु' आदर वाला भूतकाल है।");
add("Aadivaaram sinema ki veldaam", [["Aadivaaram","Sunday"],["sinema","movie"],["ki","to"],["vel","go"],["daam","let's"]],
  "'-ki' marks the place you go to: sinema-ki, gudi-ki, intiki. The day goes first with no extra word.",
  "'रविवार को फ़िल्म चलें' — 'ki' = को/तक, दिन के लिए अलग प्रत्यय नहीं।");
add("Nuvvu naa hero", [["Nuvvu","you"],["naa","my"],["hero","hero"]],
  "Telugu needs no 'is' between a pronoun and a noun: 'Nuvvu naa friend', 'Nuvvu naa hero'. 'Naa' (my) and 'nee' (your) come before the noun.",
  "तेलुगु में 'तुम मेरे हीरो' कहने के लिए 'है/हो' की ज़रूरत नहीं होती। 'ना' = मेरा, 'नी' = तुम्हारा।");
add("Roju paalu tagandi", [["Roju","daily"],["paalu","milk"],["tagandi","please drink"]],
  "The polite -andi ending on the verb root tagu gives tagandi, which also works for neellu tagandi (drink water). Put the drink first and the verb last.",
  "रोज़ दूध पीजिए — tagandi = पीजिए, आदरपूर्वक अनुरोध।");
add("Pachi mirchi ekkuva veyyaku", [["Pachi","green, raw"],["mirchi","chilli"],["ekkuva","too many"],["veyy","put (stem)"],["aku","don't"]],
  "Verb stem + '-aku' is a casual 'don't'. 'Veyyaku' = don't add. For polite, say 'veyyakandi'.",
  "क्रिया की जड़ + '-aku' = मत (अनौपचारिक)। 'veyyaku' = मत डाल। आदर से 'veyyakandi'।");
add("Padi rupayalu ivvandi", [["Padi","ten"],["rupaya","rupee"],["lu","plural"],["ivv","give"],["andi","polite ending"]],
  "'Rupayalu' is the plural of 'rupaayi'. Say the number first: 'padi rupayalu', 'iravai rupayalu'.",
  "'दस रुपये दीजिए' — संख्या पहले, फिर 'rupayalu'।");
add("Amma ki cheppu", [["Amma","mother"],["ki","to"],["cheppu","tell"]],
  "'-ki' marks who receives the message: amma ki, nanna ki, teacher ki. 'Cheppu' is the casual command; 'cheppandi' is polite.",
  "'ki' = को; 'cheppu' = बताओ। बड़ों से 'cheppandi' कहें।");
add("Auto charge entha avutundi?", [["Auto","auto"],["charge","fare"],["entha","how much"],["avutundi","it becomes"]],
  "'Avutundi' (it becomes) is used for totals and results: 'entha avutundi?' = what does it come to? Also used for 'bill entha avutundi?'.",
  "'avutundi' = बनता है/होता है। 'entha avutundi?' = कितना होगा? बिल या किराए के लिए।");
add("Idi evaridi?", [["Idi","this"],["evari","whose"],["di","one belonging to"]],
  "'-di' means 'the one that belongs to', so 'naadi' is mine, 'needi' is yours and 'evaridi' is whose.",
  "'यह किसका है?'। '-दि' = 'का वाला', जैसे 'नादि' = मेरा।");
add("Time unte vastaanu", [["Time","time"],["un","be"],["te","if"],["vastaanu","I will come"]],
  "'-te' on a verb root means 'if': un-te (if there is), kudirithe, vas-te. The conditional comes first, the result after.",
  "'समय हुआ तो आऊँगी' — '-te' = 'अगर/तो'।");
add("Neeku evaru saati leru", [["Neeku","for you"],["evaru","anyone"],["saati","equal"],["leru","are not there"]],
  "'Leru' means 'are not there' for people, while 'ledu' is for one thing. 'Evaru' plus 'leru' says 'nobody'.",
  "'लेरु' = इंसानों के लिए 'नहीं हैं', 'लेदु' = एक चीज़ के लिए 'नहीं है'। 'एवरु ... लेरु' = 'कोई नहीं'।");
add("Naaku vaanthi vastondi", [["Naaku","to me"],["vaanthi","vomit"],["vastondi","is coming"]],
  "Telugu says things 'come' to you: 'vaanthi vastondi' (vomit is coming), 'nidra vastondi' (sleep is coming), 'kopam vastondi' (anger is coming). Use 'vastondi' for any feeling that arrives.",
  "'मुझे उल्टी आ रही है' — हिंदी की तरह 'आना' क्रिया: 'vastondi' = आ रही है। 'नींद आ रही है' भी यही।");
add("Ee roju em vanta?", [["Ee roju","today"],["em","what"],["vanta","cooking, dish"]],
  "'Vanta' is cooking and also the dish that is cooked. 'Em' = what. Short noun questions like this skip the verb altogether.",
  "'vanta' = खाना बनाना और बना हुआ खाना। 'em' = क्या। इस तरह के सवाल में क्रिया नहीं लगती।");
add("Iravai rupayalu chaalu", [["Iravai","twenty"],["rupaya","rupee"],["lu","plural"],["chaalu","enough"]],
  "'Chaalu' = enough. 'Amount + chaalu' means that amount is enough.",
  "'बीस रुपये काफ़ी हैं' — 'chaalu' = बस/काफ़ी।");
add("Intlo evaru levu", [["Int","house"],["lo","in"],["evaru","anyone"],["levu","are not"]],
  "'levu' is the plural of 'ledu': it means 'are not'. 'Evaru' + 'levu' = no one is there, and 'evaru ledu' also works.",
  "'levu' = नहीं हैं (बहुवचन), 'ledu' का बहुवचन। 'evaru levu' = कोई नहीं है।");
add("Train late ga vastundi", [["Train","train"],["late","late"],["ga","-ly"],["vastundi","comes / is coming"]],
  "English words take '-ga' too: 'late ga', 'fast ga', 'slow ga'. 'Vastundi' is used for what is coming or will come.",
  "अंग्रेज़ी शब्दों में भी '-ga' लगता है: 'late ga', 'fast ga' = देर से, तेज़ी से। 'vastundi' = आती है/आ रही है।");
add("Ekkadiki veltunnav?", [["Ekkadi","which place"],["ki","to"],["veltunn","are going"],["av","you (casual)"]],
  "'-ki' means 'to', so 'ekkadiki' is 'to where'. Compare 'ekkadi nundi' (from where).",
  "'तुम कहाँ जा रहे हो?'। 'एक्कडिकि' = कहाँ को।");
add("Plan maarchaam", [["Plan","plan"],["maarch","change"],["aam","we did"]],
  "'-aam' after a root means 'we did': maarch-aam, ves-aam, pett-aam. 'Maarchu' works for plans, times and clothes.",
  "'प्लान बदल दिया' — '-aam' = 'हमने किया'।");
add("Nuvvu eppudu andanga untav", [["Nuvvu","you"],["eppudu","always"],["andanga","beautifully"],["untav","you are (habit)"]],
  "'Untav' (from undu, to be) shows what is usually true of you, unlike 'unnav' (right now). Use 'eppudu' with it for 'always'.",
  "'उंटाव' आदत वाला 'तुम रहती हो' है, 'उन्नाव' अभी का है। 'एप्पुडु' = हमेशा।");
add("Naaku tummulu vastunnayi", [["Naaku","to me"],["tummulu","sneezes"],["vastunnayi","are coming"]],
  "'Tummu' is one sneeze and 'tummulu' is many, so the verb is plural 'vastunnayi'. This 'come' pattern also works for 'daggulu' (coughs) and 'aavalintalu' (yawns).",
  "'मुझे छींकें आ रही हैं' — 'tummulu' = छींकें (बहुवचन), इसलिए 'vastunnayi' लगता है।");
add("Raatriki em vandutunnaav?", [["Raatri","night"],["ki","for"],["em","what"],["vandu","cook"],["tunnaav","you are (doing)"]],
  "'-ki' after a time word means 'for': 'raatriki' (for tonight), 'udayaaniki'. '-tunnaav' is 'you are doing', and '-tunnaanu' is 'I am doing'.",
  "समय के शब्द के बाद '-ki' = के लिए: 'raatriki' = रात के लिए। '-tunnaav' = तुम कर रहे हो।");
add("Vanda rupayalu ivvandi", [["Vanda","hundred"],["rupaya","rupee"],["lu","plural"],["ivv","give"],["andi","polite ending"]],
  "'Vanda' = hundred. For larger round numbers use 'rendu vandalu' (200), 'aidu vandalu' (500).",
  "'सौ रुपये दीजिए' — 'vanda' = सौ।");
add("Inti pani chesaanu", [["Inti","of the house"],["pani","work"],["ches","do"],["aanu","I did"]],
  "'-aanu' marks 'I did' for many verbs: chesaanu, vachaanu, chuusaanu. 'Inti pani' is just 'house work'.",
  "'-aanu' = मैंने किया। 'inti pani' = घर का काम।");
add("Train ekkesaanu", [["Train","train"],["ekk","board"],["esaanu","I have (completely)"]],
  "'-esaanu' shows an action is done and finished: 'ekkesaanu' (I've boarded), 'vachchesaanu' (I've come). Great for progress updates.",
  "'-esaanu' = कर लिया/हो गया। 'ekkesaanu' = चढ़ चुकी हूँ। प्रगति बताने में काम आता है।");
add("Ekkadi nundi vachaav?", [["Ekkadi","which place"],["nundi","from"],["vach","come"],["aav","you did (casual)"]],
  "'Nundi' is 'from', and '-aav' is the casual 'you' in the past, like 'chesaav' (you did).",
  "'तुम कहाँ से आए?'। '-आव' = तुमने (भूतकाल)।");
add("Kalisi veldaam", [["Kalisi","together"],["vel","go"],["daam","let's"]],
  "'Kalisi' (having met) = together. It fits with any action: kalisi tinnaam, kalisi chuddaam.",
  "'साथ चलें' — 'kalisi' = साथ-साथ।");
add("Nuvvu chaala cute ga unnav", [["Nuvvu","you"],["chaala","very"],["cute","cute"],["ga","in a way"],["unnav","you are"]],
  "English describing words fit easily before 'ga unnav' (you look): 'smart ga unnav', 'fresh ga unnav'. 'Ga' makes the feeling or look.",
  "अंग्रेज़ी शब्द के बाद 'गा उन्नाव' लगाने से 'तुम ... दिख रही हो' बन जाता है।");
add("Mukku kaarutondi", [["Mukku","nose"],["kaaru","drip"],["tondi","is doing"]],
  "'Kaaru' means to drip, so 'mukku kaarutondi' is a runny nose. The same verb is used for a leaking tap: 'Tap kaarutondi'.",
  "'नाक बह रही है' — 'kaaru' = टपकना। नल टपकने के लिए भी यही क्रिया है।");
add("Annam vandaanu", [["Annam","cooked rice"],["vand","cook (stem)"],["aanu","I (past)"]],
  "'Vandu' is the verb 'to cook' and 'annam' means cooked rice. With '-aanu' it is past: I cooked.",
  "'vandu' = पकाना, 'annam' = पका हुआ चावल। '-aanu' लगाने पर भूतकाल: मैंने पकाया।");
add("Aidu vandalu ivvandi", [["Aidu","five"],["vanda","hundred"],["lu","plural"],["ivv","give"],["andi","polite ending"]],
  "Number + 'vandalu' = hundreds: rendu vandalu (200), moodu vandalu (300). Add '-lu' when more than one.",
  "'पाँच सौ दीजिए' — संख्या + 'vandalu' = सैकड़े।");
add("Inti pani andaram cheddaam", [["Inti","of the house"],["pani","work"],["andaram","all of us"],["ched","do"],["daam","let's"]],
  "'-aram' means 'we': andaram (all of us). '-daam' makes 'let's' and 'cheddaam' is 'let's do'.",
  "'andaram' = हम सब। '-daam' = 'चलो ...' जैसा।");
add("Bike start kaavatledu", [["Bike","bike"],["start","start"],["kaav","happen"],["atledu","is not (right now)"]],
  "'-atledu' says something is not happening right now: 'kaavatledu', 'raavatledu', 'cheyyatledu'. 'Kaavu' means to become/happen.",
  "'-atledu' = अभी नहीं हो रहा। 'start kaavatledu' = स्टार्ट नहीं हो रही। 'raavatledu' = नहीं आ रहा।");
add("Neeku edi kaavali?", [["Neeku","to you"],["edi","which"],["kaavali","is needed"]],
  "'Edi' is 'which one' and 'emi' is 'what'. 'Kaavali' covers both 'want' and 'need', with 'neeku' or 'naaku' in front.",
  "'तुम्हें कौन-सा चाहिए?'। 'एदि' = कौन-सा।");
add("Konchem late avutundi", [["Konchem","a little"],["late","late"],["avu","become"],["tundi","it will"]],
  "'Avu' (become) + '-tundi' makes 'it will be'. Telugu loves borrowing English words and using 'avu' with them: late avu, busy avu.",
  "'थोड़ी देर हो जाएगी' — 'avu' = 'होना', '-tundi' = 'होगा'।");
add("Nee style chaala bagundi", [["Nee","your"],["style","style"],["chaala","very"],["bagundi","is nice"]],
  "'Bagundi' is 'baagu' (good) plus 'undi' (is). Put any noun before it for a quick compliment.",
  "'बगुंदी' = 'बागु' + 'उंदि' = 'अच्छा है'। इससे पहले कोई भी संज्ञा रख सकते हैं।");
add("Naaku chemata pattindi", [["Naaku","to me"],["chemata","sweat"],["pattindi","caught or came"]],
  "'Patti' (from 'pattu', to catch) is used for things that grip you, like 'chemata pattindi' (sweat caught me). Use it for hiccups too: 'Naaku vikkulu pattaayi'.",
  "'मुझे पसीना आ गया' — 'pattindi' = पकड़ लिया। हिंदी में 'हिचकी पकड़ना' जैसा भाव।");
add("Kooragaayalu kosi ivvu", [["Kooragaayalu","vegetables"],["kos","cut (stem)"],["i","and"],["ivvu","give"]],
  "'Kosi ivvu' is cut-and-give. The '-i' chain plus 'ivvu' means 'do it for me', and it works with 'techhi ivvu' (bring and give) too.",
  "'kosi ivvu' = काटकर दे। '-i' + 'ivvu' = मेरे लिए करके दे।");
add("Okkate chaalu", [["Okkate","only one"],["chaalu","enough"]],
  "'Okkate' = only one, from 'okati' (one). 'Chaalu' = enough. A fine reply to 'inka kaavala?'.",
  "'सिर्फ़ एक काफ़ी है' — 'okkate' = सिर्फ़ एक।");
add("Ee roju intlone untaanu", [["Ee roju","today"],["int","house"],["lo","in"],["ne","only"],["un","be"],["taanu","I will"]],
  "'-ne' means 'only' or 'itself': intlone = right at home. '-taanu' marks 'I will' (future).",
  "'-ne' = ही; 'intlone' = घर में ही। '-taanu' = मैं करूँगा/करूँगी।");
add("Helmet pettukunnaava?", [["Helmet","helmet"],["pettukunn","put on (for self)"],["aava","did you? (casual)"]],
  "'-aava?' asks 'did you?' to one casual person. For elders use '-aaraa?': 'pettukunnaaraa?'. '-ukoo' forms show you do it for yourself.",
  "'-aava?' = क्या तुमने ... किया? बड़ों के लिए '-aaraa?'। 'pettukunnaava?' = पहन लिया क्या?");
add("Repu ye roju?", [["Repu","tomorrow"],["ye","which"],["roju","day"]],
  "'Ye' means 'which' and goes in front of a noun: 'ye roju', 'ye color', 'ye time'.",
  "'कल कौन-सा दिन है?'। 'ये' = कौन-सा।");
add("Mana plan emiti?", [["Mana","our (including you)"],["plan","plan"],["emiti","what is"]],
  "'Mana' means our, including the listener. 'Maa' means our but excluding the listener. Use 'mana' for plans made together.",
  "'हमारा प्लान क्या है?' — 'mana' = हम सब (आपके साथ), 'maa' = हम (आपके बिना)।");
add("Mee vanta chaala bagundi", [["Mee","your (polite)"],["vanta","cooking"],["chaala","very"],["bagundi","is good"]],
  "'Mee' is the polite or plural 'your', while 'nee' is casual. Use 'mee' with elders and 'nee' with close friends and kids.",
  "'मी' = आपका (आदर), 'नी' = तुम्हारा (अनौपचारिक)। बड़ों से 'मी' कहें।");
add("Jwaram vachindi", [["Jwaram","fever"],["vachindi","came"]],
  "Telugu often makes an illness the subject: 'jwaram vachindi' (fever came). The 'came' form 'vachindi' also gives 'Vaana vachindi' (rain came).",
  "'बुखार आ गया' — हिंदी की तरह बुखार 'आता' है: 'vachindi' = आया।");
add("Ullipaayalu kosthunnaanu", [["Ullipaayalu","onions"],["kos","cut (stem)"],["thunnaanu","I am (doing)"]],
  "'-thunnaanu' / '-tunnaanu' = I am doing it right now, as in 'veltunnaanu'. Put the doing-word at the end of the sentence.",
  "'-tunnaanu' = मैं ... रही/रहा हूँ (अभी): 'kosthunnaanu' = काट रही हूँ। क्रिया वाक्य के अंत में।");
add("Entha mandi vastunnaaru?", [["Entha","how many"],["mandi","people"],["vastunnaaru","are coming"]],
  "'Mandi' is the counter for people: 'iddaru mandi', 'naalugu mandi'. 'Vastunnaaru' = are coming (polite).",
  "'कितने लोग आ रहे हैं?' — 'mandi' = लोग गिनने का शब्द।");
add("Kaasepu relax avudaam", [["Kaasepu","for a while"],["relax","relax"],["avu","become"],["daam","let's"]],
  "'avu' (become) is used with English words: relax avvu, ready avvu. Add '-daam' to say 'let's'.",
  "'avu' = होना; 'relax avudaam' = आराम करें। '-daam' = चलें ...।");
add("Oka ganta lo vastaanu", [["Oka","one"],["ganta","hour"],["lo","within"],["vastaanu","I will come"]],
  "'-lo' after a time word means 'within': 'oka ganta lo', 'rendu rojullo'. 'Vastaanu' = I will come.",
  "समय के बाद '-lo' = के अंदर: 'oka ganta lo' = एक घंटे में। 'vastaanu' = मैं आऊँगी।");
add("Enni gantalaki vastav?", [["Enni","how many"],["gantala","hours"],["ki","at"],["vastav","will you come"]],
  "'Enni' is 'how many' for counted things. The time 'at' is -ki, so 'aidu gantalaki' is 'at five'.",
  "'तुम कितने बजे आओगे?'। 'एन्नि' = कितने।");
add("Taruvaata kalustaanu", [["Taruvaata","later / after"],["kalus","meet"],["taanu","I will"]],
  "'Taruvaata' (afterwards) works alone or after a time: 'bhojanam taruvaata' (after the meal). Spoken short form: 'tarvaata'.",
  "'बाद में मिलूँगी' — 'taruvaata' = बाद में।");
add("Meeru chaala manchivaaru", [["Meeru","you (polite)"],["chaala","very"],["manchi","good"],["vaaru","person"]],
  "'-vaaru' makes a polite 'person who is ...', as in 'manchivaaru'. It pairs with the polite 'meeru', and the casual match is 'manchivaadivi'.",
  "'-वारु' आदर के साथ 'ऐसे व्यक्ति' बनाता है, जैसे 'अच्छे इंसान'। 'मीरु' = आप।");
add("Jwaram taggindi", [["Jwaram","fever"],["taggindi","went down"]],
  "'Taggu' means decrease or come down, so 'jwaram taggindi' (fever came down). It opposes 'perigindi' (increased).",
  "'बुखार उतर गया' — 'taggu' = कम होना, उतरना।");
add("Ullipaaya kosthe kanneellu vastaayi", [["Ullipaaya","onion"],["kos","cut (stem)"],["the","if, when"],["kanneellu","tears"],["vastaayi","will come"]],
  "'-the' on a stem gives 'if or when', and 'vastaayi' is 'they will come' for things. Use the pair for general truths like 'if you do X, Y happens'.",
  "'-the' = अगर / जब। 'vastaayi' = आएँगे (वस्तुओं के लिए)। सामान्य सच बताने के लिए यही जोड़ी।");
add("Enni unnaayi?", [["Enni","how many (things)"],["unnaay","are there"],["i","ending"]],
  "'Enni' asks for a count of things, 'entha mandi' for people. 'Unnaayi' = there are (for things).",
  "'कितने हैं?' — 'enni' = कितने (चीज़ें)।");
add("Raatri andaru kalisi tindaam", [["Raatri","night"],["andaru","everyone"],["kalisi","together"],["tin","eat"],["daam","let's"]],
  "'Kalisi' is 'together' (from kalavu, to meet). Put it before a verb to say 'together'.",
  "'kalisi' = मिलकर/साथ में। 'tindaam' = खाएँ।");
add("Late cheyyakandi", [["Late","late"],["cheyy","do"],["akandi","please don't"]],
  "'-akandi' after a root means 'please don't': 'late cheyyakandi'. Casual: '-aku' ('late cheyyaku'). Don't mix with '-andi' (do).",
  "'-akandi' = कृपया ... न करें। अनौपचारिक '-aku': 'late cheyyaku' = देर मत करना।");
add("Ee roju em vishesham?", [["Ee","this"],["roju","day"],["em","what"],["vishesham","special / news"]],
  "'Em vishesham?' is also the friendly 'what news?'. 'Vishesham' means something special or noteworthy.",
  "'आज क्या ख़ास है?' — 'vishesham' = ख़ास बात/समाचार।");
add("Mee abbayi chaala muddhuga unnaadu", [["Mee","your"],["abbayi","boy"],["chaala","very"],["muddhuga","cutely"],["unnaadu","he is"]],
  "'Abbayi' is a boy and 'ammayi' a girl. A boy or man takes '-unnaadu', a girl or thing takes 'undi'.",
  "'अब्बायि' = लड़का, 'अम्मायि' = लड़की। लड़के के साथ 'उन्नाडु', लड़की या चीज़ के साथ 'उंदि'।");
add("Temperature chuddaam", [["Temperature","temperature"],["chuddaam","let's see"]],
  "'Chuddaam' (let's see) is the '-daam' form of 'chuudu' (see). It is used for 'let's check' as well as 'let's watch', as in 'Movie chuddaam'.",
  "'तापमान देखते हैं' — 'chuddaam' = देखें, '-daam' = चलो मिलकर।");
add("Biyyam kadugu", [["Biyyam","raw rice"],["kadugu","wash"]],
  "'Biyyam' is uncooked rice and 'annam' is cooked rice. 'Kadugu' is the same wash as in 'bhattalu kadugu'; any raw item can follow it.",
  "'biyyam' = कच्चा चावल और 'annam' = पका चावल। 'kadugu' = धो, जैसे 'bhattalu kadugu' में।");
add("Enni kaavali?", [["Enni","how many"],["kaavali","needed"]],
  "'Enni' + 'kaavali' = how many are needed. 'Entha' is used for amounts that aren't counted.",
  "'कितने चाहिए?' — 'enni' = कितने।");
add("Aavida vachaaru", [["Aavida","she (respectful)"],["vach","come"],["aaru","did (respect)"]],
  "'Aavida' (she) and 'aayana' (he) are the polite pronouns. The verb is always '-aaru'.",
  "'aavida' = वे (स्त्री, आदर)। 'aayana' = वे (पुरुष)।");
add("Trip ki veldaam", [["Trip","trip"],["ki","to / for"],["vel","go"],["daam","let's"]],
  "'-ki' marks purpose or destination: 'trip ki', 'shopping ki', 'lunch ki'. Add '-daam' for 'let's go'.",
  "'-ki' = के लिए/को। 'trip ki veldaam' = चलो ट्रिप पर चलें।");
add("Idi ela chestaaru?", [["Idi","this"],["ela","how"],["chestaaru","do you do (polite)"]],
  "'Ela' = 'how'. Combine it with any verb: 'ela vellaali?', 'ela undi?'.",
  "'यह कैसे करते हैं?'। 'एला' = कैसे।");
add("Inka moodu rojulu", [["Inka","still / more"],["moodu","three"],["rojulu","days"]],
  "'Inka' + number + noun gives 'only n more'. 'Rojulu' is the plural of 'roju'.",
  "'बस तीन दिन और' — 'inka' = और/अभी भी।");
add("Mee ammayi chaala muddhuga undi", [["Mee","your"],["ammayi","girl"],["chaala","very"],["muddhuga","cutely"],["undi","is"]],
  "With a girl or woman, the verb ends in 'undi' (she is). With a man it would be 'unnaadu'.",
  "लड़की या औरत के साथ क्रिया 'उंदि' (वह है) आती है, लड़के के साथ 'उन्नाडु'।");
add("Naaku allergy undi", [["Naaku","to me"],["allergy","allergy"],["undi","there is"]],
  "'Naaku ... undi' means 'I have ...', used for things you own or conditions you have: 'Naaku meeting undi', 'Naaku allergy undi'. Telugu says 'to me there is'.",
  "'मुझे एलर्जी है' — 'naaku ... undi' = मेरे पास/मुझे ... है। हिंदी जैसा ही ढाँचा।");
add("Pappu kalupu", [["Pappu","dal"],["kalupu","mix, stir"]],
  "'Kalupu' is mix or stir. Add '-ko' and it becomes 'kalupukoni tinu', mix it yourself and eat.",
  "'kalupu' = मिला, चला। 'kalupukoni tinu' = ख़ुद मिलाकर खा।");
add("Konni ivvandi", [["Konni","a few"],["ivv","give"],["andi","polite ending"]],
  "'Konni' = a few or some (countable things). 'Konchem' = a little (uncountable).",
  "'कुछ दीजिए' — 'konni' = कुछ/थोड़े से (गिनती वाली चीज़ें)।");
add("Maa kodalu chaala manchidi", [["Maa","our"],["kodalu","daughter-in-law"],["chaala","very"],["manchi","good"],["di","she/it is"]],
  "'manchi' + '-di' = 'good one'. For a boy it is 'manchivaadu'. '-di' makes a noun from an adjective.",
  "'manchi' = अच्छा, '-di' = वह है (स्त्री/वस्तु)। बहू की तारीफ़ के लिए।");
add("Bags pack chesaava?", [["Bags","bags"],["pack","pack"],["ches","do"],["aava","did you"]],
  "'Ches' + '-aava' = 'did you do?'. Same casual question ending as 'thinnaava?' and 'vachchaava?'.",
  "'ches' + '-aava' = क्या तुमने किया? 'thinnaava?' जैसा ही रूप। 'pack chesaava?' = पैक किया क्या?");
add("Akkadiki ela vellaali?", [["Akkadi","that place"],["ki","to"],["ela","how"],["vell","go"],["aali","must"]],
  "'-aali' means 'must/should'. With 'ela' it asks 'how should I ...?'.",
  "'वहाँ कैसे जाना चाहिए?'। '-आली' = चाहिए/होगा।");
add("Pandaga eppudu?", [["Pandaga","festival"],["eppudu","when"]],
  "'Eppudu' = when. One word plus a noun makes a question: 'pelli eppudu?', 'train eppudu?'.",
  "'त्योहार कब है?' — 'eppudu' = कब।");
add("Shabash raa", [["Shabash","well done"],["raa","(friendly call)"]],
  "'Shabash' is a cheer, and 'raa' added after it makes it warm and friendly. Use it for kids or close friends only.",
  "'शाबाश' वही शब्द है जो हिंदी में है। 'रा' जोड़ने से यह दोस्ताना हो जाता है।");
add("Naaku debba tagilindi", [["Naaku","to me"],["debba","blow"],["tagilindi","touched or hit"]],
  "'Debba' is a blow, and 'tagulu' means to touch or strike, so a knock is 'debba tagilindi' (a blow hit). Use it for any bump or minor injury.",
  "'मुझे चोट लग गई' — 'debba tagilindi' = चोट लगी। हिंदी का 'लगना' जैसा।");
add("Nune kaagindi", [["Nune","oil"],["kaag","heat up (stem)"],["indi","it (past)"]],
  "'-indi' is the past of things and animals: 'kaagindi' (it heated up), 'vachindi' (it came). Use it for any object-as-subject.",
  "'-indi' = (वस्तु का) भूतकाल: 'kaagindi' = गरम हो गया। वस्तु के लिए यही रूप चलता है।");
add("Rendu kante ekkuva", [["Rendu","two"],["kante","than"],["ekkuva","more"]],
  "'-kante' = than. Put it after the thing you compare to: 'idi adi kante bagundi' = this is better than that.",
  "'दो से ज़्यादा' — '-kante' = से (तुलना में)।");
add("Mee amma gaaru ela unnaaru?", [["Mee","your"],["amma","mother"],["gaaru","respect word"],["ela","how"],["unn","be"],["aaru","is (respect)"]],
  "Add 'gaaru' after amma, nanna or any relation of the person you speak to, to show respect. It is the polite way to ask about someone's parents.",
  "'gaaru' जोड़ने से आदर मिलता है, जैसे 'आपकी माताजी कैसी हैं?'।");
add("Passport teesukunnaava?", [["Passport","passport"],["teesuku","take"],["nnaava","did you / have you"]],
  "'Teesukunnaava?' = have you taken? Use it for keys, phone, wallet. The '-unnaava' ending checks present results.",
  "'teesukunnaava?' = क्या तुमने ले लिया? चाबी, फ़ोन, पर्स के लिए भी यही पूछ सकते हैं।");
add("Enduku raaledu?", [["Enduku","why"],["raa","come"],["ledu","did not"]],
  "A past negative is the root plus '-ledu': 'raaledu', 'cheppaledu'. It is the same for all people.",
  "'क्यों नहीं आए?'। जड़ + '-लेदु' से नकारात्मक भूतकाल बनता है।");
add("Naalugu rojulu selavu", [["Naalugu","four"],["rojulu","days"],["selavu","holiday"]],
  "Numbers go straight before the noun with no plural fuss on the number: naalugu rojulu, aidu rojulu.",
  "'चार दिन की छुट्टी' — गिनती सीधे संज्ञा से पहले आती है।");
add("Bhale chesaav", [["Bhale","great"],["ches","do"],["aav","you did"]],
  "'Ches' is the past stem of 'cheyyi' (do). With '-aav' it becomes 'you did'; the polite form is 'chesaaru'.",
  "'चेस' 'करना' का भूतकाल का रूप है। '-आव' = 'तुमने'।");
add("Chetiki gaayam ayyindi", [["Chetiki","to the hand"],["gaayam","wound"],["ayyindi","has happened"]],
  "'-ki' appears here as part of 'chetiki' (to the hand). Telugu says the wound 'happened to the hand' and 'ayyindi' means 'has become'. The same word works for 'Pani ayyindi'.",
  "'हाथ में चोट लग गई' — 'chetiki' = हाथ को। 'ayyindi' = हो गया।");
add("Manta takkuva pettu", [["Manta","flame"],["takkuva","low, less"],["pettu","keep"]],
  "'Pettu' = keep or put, as in 'TV pettu'. 'Takkuva pettu' sets something to less. Swap for 'ekkuva pettu' to turn it up.",
  "'pettu' = रख, जैसे 'TV pettu' में। 'takkuva pettu' = कम रख। 'ekkuva pettu' = ज़्यादा कर।");
add("Idi adi kante chavaka", [["Idi","this"],["adi","that"],["kante","than"],["chavaka","cheap"]],
  "'Chavaka' = cheap. Swap with 'kharidu' (costly) to say the opposite. '-kante' = than.",
  "'यह उससे सस्ता है' — 'chavaka' = सस्ता, 'kharidu' = महँगा।");
add("Nanna gaaru pooja lo unnaaru", [["Nanna","father"],["gaaru","respect word"],["pooja","puja"],["lo","in"],["unn","be"],["aaru","is (respect)"]],
  "'-lo' also means 'in the middle of' an activity: pooja lo, pani lo, meeting lo.",
  "'-lo' का मतलब किसी काम में लगे होना भी है: 'पूजा में हैं'।");
add("Ee roju veltunnaam", [["Ee","this"],["roju","day"],["velt","go"],["unnaam","we are"]],
  "'-unnaam' means 'we are'. The singular is '-unnaanu'. With 'ee roju' it becomes 'today'. Compare 'veltunnaamu' (the fuller form).",
  "'-unnaam' = हम ... रहे हैं। एकवचन '-unnaanu' = मैं। 'ee roju' = आज।");
add("Eppudu cheppaavu?", [["Eppudu","when"],["chepp","say"],["aavu","you did (casual)"]],
  "'-aavu' is 'you did' (casual); with elders use '-aaru'. It works for any past verb.",
  "'तुमने कब बताया?'। '-आवु' = तुमने (भूतकाल)।");
add("Endakaalam vachindi", [["Enda","sun"],["kaalam","season"],["vachindi","has come"]],
  "'Enda' (sun) + 'kaalam' (season) = summer. 'Vaana-kaalam' is the rainy season and 'chali-kaalam' is winter.",
  "'गर्मी आ गई' — 'enda' = धूप, 'kaalam' = मौसम।");
add("Baaga chesaaru", [["Baaga","well"],["ches","do"],["aaru","you did (polite)"]],
  "'-aaru' on a past verb is the polite 'you did' and also 'they did'. Compare casual '-aav'.",
  "'-आरु' आदर वाला 'आपने किया' है। अनौपचारिक '-आव' से तुलना कीजिए।");
add("Plaster veyyi", [["Plaster","plaster"],["veyyi","put (casual)"]],
  "'Veyyi' (put) is the casual command of 'veyyu', like 'Light veyyi' and 'Fan veyyi'. For elders use 'veyandi' (please put).",
  "'प्लास्टर लगा दो' — 'veyyi' = डाल दो, लगा दो (अनौपचारिक)। आदरपूर्वक 'veyandi'।");
add("Popu veyyi", [["Popu","tempering"],["veyyi","add"]],
  "'Popu' (also called 'taalimpu') is mustard, cumin and curry leaves fried in oil. 'Veyyi' adds it to the dish.",
  "'popu' (तड़का) में राई, जीरा और करी पत्ते तेल में तले जाते हैं। 'veyyi' = डाल।");
add("Okati konte okati free", [["Okati","one"],["kon","buy"],["te","if"],["okati","one"],["free","free"]],
  "'-te' on a verb root = if: konte (if you buy), vaste (if you come). Offers use the same frame.",
  "'एक ख़रीदो तो एक मुफ़्त' — '-te' = अगर/तो।");
add("Peddavaallaki namaskaaram cheyyi", [["Pedda","elder"],["vaalla","of those people"],["ki","to"],["namaskaaram","greeting"],["cheyyi","do"]],
  "'peddavaallu' means elders. The pattern '<word> + vaallu' means the people of that kind: chinnavaallu (youngsters).",
  "'peddavaallu' = बड़े लोग। 'vaallu' = वे लोग जो ...।");
add("Early gaa veldaam", [["Early","early"],["gaa","-ly"],["vel","go"],["daam","let's"]],
  "'-gaa' turns an English word into 'how': 'early gaa', 'slow gaa'. Add '-daam' for let's.",
  "'-gaa' = 'ढंग' बताता है: 'early gaa' = जल्दी। 'veldaam' = चलें।");
add("Evariki cheppaav?", [["Evari","whose, whom"],["ki","to"],["chepp","tell"],["aav","you did"]],
  "'-ki' marks the receiver, so 'evariki' is 'to whom'. Others: 'naaku', 'neeku', 'mamma ki'.",
  "'तुमने किसे बताया?'। '-कि' = को।");
add("Vaanakaalam naaku ishtam", [["Vaana","rain"],["kaalam","season"],["naaku","to me"],["ishtam","liking"]],
  "'Naaku ... ishtam' = I like. Put any noun before it: 'naaku chali kaalam ishtam', 'naaku mallepoolu ishtam'.",
  "'मुझे बरसात पसंद है' — 'naaku ... ishtam' = 'मुझे ... पसंद'।");
add("Baboi, entha pedda!", [["Baboi","wow"],["entha","how"],["pedda","big"]],
  "'Entha' plus an adjective makes an exclamation: 'entha pedda', 'entha andam'. 'Pedda' is big and 'chinna' is small.",
  "'एंथा' + विशेषण = विस्मय, जैसे 'कितना बड़ा!'। 'पेद्दा' = बड़ा, 'चिन्ना' = छोटा।");
add("Medical shop ekkada undi?", [["Medical shop","pharmacy"],["ekkada","where"],["undi","is"]],
  "'Ekkada' (where) sits right after the thing you are looking for. The same frame works with 'Bus stop ekkada?' and 'Railway station ekkada undi?'.",
  "'दवाई की दुकान कहाँ है?' — 'ekkada' = कहाँ। चीज़ का नाम पहले, फिर 'ekkada undi?'।");
add("Pasupu konchem veyyi", [["Pasupu","turmeric"],["konchem","a little"],["veyyi","add"]],
  "'Konchem' = a little and goes right before the verb or before the item: 'konchem veyyi', 'konchem uppu'. It softens commands.",
  "'konchem' = थोड़ा, क्रिया या वस्तु से पहले। आदेश को नरम बनाता है।");
add("Rendu teesukunte entha?", [["Rendu","two"],["teesukun","take"],["te","if"],["entha","how much"]],
  "'Teesukun-' = take for yourself, '-te' = if. The same frame asks 'moodu konte entha?'.",
  "'दो लूँ तो कितना?' — '-te' = अगर।");
add("Aashirvadam teesuko", [["Aashirvadam","blessing"],["teesu","take"],["ko","for yourself"]],
  "'-ko' is the casual 'for yourself' ending; its polite twin is '-kondi'. 'Teesuko' = take, as in 'teesukondi'.",
  "'-ko' = अपने लिए (अनौपचारिक); विनम्र रूप '-kondi'।");
add("Selfie teesukundaam", [["Selfie","selfie"],["teesuk","take"],["undaam","let's (for ourselves)"]],
  "'Teesuko' (take for yourself) + '-daam' gives 'teesukundaam'. Works for photos, food, rest: 'break teesukundaam'.",
  "'teesukundaam' = लेते हैं (अपने लिए)। फ़ोटो, ब्रेक, कुछ भी लेने के लिए।");
add("Ye color kaavali?", [["Ye","which"],["color","colour"],["kaavali","is wanted"]],
  "'Ye' lets you choose among options. Use 'ye pustakam', 'ye bus', or 'ye roju'.",
  "'कौन-सा रंग चाहिए?'। 'ये' = कौन-सा।");
add("Chali kaalamlo kaapi bagundi", [["Chali","cold"],["kaalam","season"],["lo","in"],["kaapi","coffee"],["bagundi","is good"]],
  "'-lo' on a season or place means 'in': kaalam-lo, intlo, gudilo. 'Bagundi' (is good) is a full sentence by itself.",
  "'सर्दियों में कॉफ़ी अच्छी लगती है' — '-lo' = 'में'।");
add("Ammo, bhayam vesindi", [["Ammo","oh my"],["bhayam","fear"],["vesindi","struck"]],
  "'Vesindi' (literally 'it put on') is used for sudden feelings or conditions: 'bhayam vesindi', 'chali vesindi' (felt cold).",
  "'वेसिंदी' अचानक आई भावना या हालत के लिए है, जैसे 'डर लग गया' या 'ठंड लग गई'।");
add("Naaku doctor appointment undi", [["Naaku","to me"],["doctor appointment","doctor appointment"],["undi","there is"]],
  "This is the same 'Naaku ... undi' pattern as 'Naaku exam undi' and 'Naaku meeting undi'. Put any plan or event in the middle.",
  "'मुझे डॉक्टर के पास अपॉइंटमेंट है' — 'naaku ... undi' = मुझे ... है।");
add("Cooker whistle vachindi", [["Cooker","pressure cooker"],["whistle","whistle"],["vach","come (stem)"],["indi","it (past)"]],
  "'Vachindi' = it came, so 'whistle vachindi' means the whistle came. The same verb works for 'vaana vachindi' (rain came).",
  "'vachindi' = आ गया। 'whistle vachindi' = सीटी आ गई। 'vaana vachindi' में भी यही क्रिया।");
add("Konchem taggandi", [["Konchem","a little"],["tagg","reduce"],["andi","polite ending"]],
  "'Tagg-' = reduce or come down. '-andi' = polite. Use with 'rate' or 'dhara'.",
  "'थोड़ा कम कीजिए' — 'tagg' = कम होना/करना।");
add("Illu oodchu", [["Illu","house"],["oodchu","sweep"]],
  "The plain verb root is a casual command: oodchu, kadugu, cheppu. Add '-andi' for the polite form (oodchandi).",
  "क्रिया की जड़ ही अनौपचारिक आदेश है: 'oodchu' = झाड़ू लगाओ।");
add("Memu tirigi vachchaamu", [["Memu","we (not including you)"],["tirigi","back / having returned"],["vachch","come"],["aamu","we did"]],
  "'Memu' = we (not you); 'manam' = we including you. '-aamu' = we did. 'Tirigi vachchaamu' = we came back.",
  "'memu' = हम (आपके बिना), 'manam' = हम (आपके साथ)। '-aamu' = हमने। 'tirigi vachchaamu' = लौट आए।");
add("Ante emiti?", [["Ante","that is to say"],["emiti?","what?"]],
  "'Ante' (meaning 'that is') is formed from the verb 'anu' (say). 'X ante emiti?' asks 'what does X mean?'.",
  "'मतलब क्या है?'। 'अंते' = यानी, और 'एमिटि' = क्या।");
add("Ee kaalamlo mamidi pandlu dorukutaayi", [["Ee","this"],["kaalam","season"],["lo","in"],["mamidi","mango"],["pandlu","fruits"],["doruku","be found"],["taayi","they (things) will"]],
  "'-taayi' is the 'things in general do this' ending: dorukutaayi, vastaayi, untaayi. 'Doruku' means to be found or obtainable.",
  "'इस मौसम में आम मिलते हैं' — '-taayi' = चीज़ों के लिए 'होते हैं/मिलते हैं'।");
add("Adirindi!", [["Adirindi","awesome (slang)"]],
  "'Adirindi' is youth slang for 'superb'. Say it to friends and kids, but not to elders.",
  "'अदिरिंदी' युवाओं का शब्द है, यानी 'ज़बरदस्त'। बड़ों के लिए नहीं।");
add("Naaku appointment kaavali", [["Naaku","to me"],["appointment","appointment"],["kaavali","is needed"]],
  "'Naaku ... kaavali' means 'I need/want ...' for things, like 'Naaku neellu kaavali'. 'Kaavali' is for nouns, and '-aali' is for verbs.",
  "'मुझे अपॉइंटमेंट चाहिए' — 'kaavali' = चाहिए। चीज़ों के लिए 'kaavali'।");
add("Gas aapu", [["Gas","gas stove"],["aapu","stop, turn off"]],
  "'Aapu' = stop or switch off, as in 'Light aapu' and 'Fan aapu'. Any appliance can come before it.",
  "'aapu' = बंद कर, जैसे 'Light aapu', 'Fan aapu'। किसी भी उपकरण का नाम पहले रखें।");
add("Inka konchem taggandi", [["Inka","still more"],["konchem","a little"],["tagg","reduce"],["andi","polite ending"]],
  "'Inka' = still, one more. You can stack it before almost any request: 'inka konchem veyyandi'.",
  "'और थोड़ा कम कीजिए' — 'inka' = और।");
add("Illu oodchaanu", [["Illu","house"],["oodch","sweep"],["aanu","I did"]],
  "Root + '-aanu' = I did it: oodchaanu, chesaanu, vachaanu. The sound of the root can shift slightly, so learn each one as you hear it.",
  "जड़ + '-aanu' = मैंने किया: 'oodchaanu' = मैंने झाड़ू लगाई।");
add("Beach ki veldaama?", [["Beach","beach"],["ki","to"],["vel","go"],["daama","shall we?"]],
  "'-daam' (let's) + question 'aa' = '-daama?' meaning 'shall we?'. It invites agreement. Use it with 'ee roju' or any plan.",
  "'-daam' + सवाल = '-daama?' = चलें क्या? इससे सुझाव सवाल बन जाता है।");
add("Ela undi?", [["Ela","how"],["undi","is it"]],
  "'Undi' means 'is'. 'Ela undi?' can be used for food, weather or a person.",
  "'कैसा है?'। 'एला' = कैसे, 'उंदि' = है।");
add("Aakasham mabbuga undi", [["Aakasham","sky"],["mabbu","cloud"],["ga","like / -ly"],["undi","is"]],
  "'-ga' + 'undi' describes how something is: mabbu-ga undi, endaga undi, andanga undi. Same frame for any weather.",
  "'आसमान में बादल हैं' — noun + 'ga undi' = 'जैसा है'।");
add("Ayyo paapam", [["Ayyo","oh no"],["paapam","poor thing"]],
  "Here 'paapam' shows sympathy, like 'poor thing'. Use it for children, pets and anyone having a small hard time.",
  "यहाँ 'पापम' का मतलब 'बेचारा' है। बच्चों या किसी की छोटी परेशानी पर इस्तेमाल करें।");
add("Blood test cheyyali", [["Blood test","blood test"],["cheyyali","must be done"]],
  "'Cheyyali' (must do) turns a noun into a task: 'Blood test cheyyali', 'Snaanam cheyyali'. The one who must do it is left unnamed.",
  "'ब्लड टेस्ट कराना है' — 'cheyyali' = करना है/होना चाहिए, करने वाला स्पष्ट नहीं।");
add("Paalu pongutunnayi", [["Paalu","milk"],["pongu","boil over, rise"],["tunnayi","are (doing)"]],
  "'-tunnayi' is 'are doing now' for things, the object version of '-tunnaanu'. Use it for 'neellu maragutunnayi' (water is boiling).",
  "'-tunnayi' = रहे हैं (वस्तुओं के लिए)। 'paalu pongutunnayi' = दूध उफन रहा है।");
add("Chivari dhara entha?", [["Chivari","last"],["dhara","price"],["entha","how much"]],
  "'Chivari' = last or final. 'Dhara' = price. Together: your best price.",
  "'आख़िरी दाम क्या है?' — 'chivari' = आख़िरी।");
add("Nela tudavandi", [["Nela","floor"],["tudava","wipe"],["ndi","please"]],
  "'-andi' / '-ndi' makes a polite request: tudavandi, raandi, kurchondi. It sounds like adding 'please'.",
  "'-ndi' विनम्र अनुरोध है, जैसे 'पोंछिए'। 'nela' = फ़र्श।");
add("Gudi ki veltunnaamu", [["Gudi","temple"],["ki","to"],["velt","go"],["unnaamu","we are"]],
  "'Gudi' = temple, 'ooru' = town or village. Combine with '-ki' (to) for places: 'gudi ki', 'ooru ki'.",
  "'gudi' = मंदिर, 'ooru' = शहर/गाँव। '-ki' = को: 'gudi ki' = मंदिर को।");
add("Em visheshalu?", [["Em","what"],["visheshalu","special things, news"]],
  "'Vishesham' means 'something special', so 'visheshalu' is plural. It is the usual friendly 'what's up?'.",
  "'क्या ख़बर है?'। 'विशेषालु' = ख़ास बातें।");
add("Endaga undi", [["Enda","sun"],["ga","-ly"],["undi","is"]],
  "Add '-ga undi' to a weather noun: enda-ga, mabbu-ga, chali-ga. It means 'it is sunny, cloudy, cold'.",
  "'धूप खिली है' — 'enda' + 'ga undi'।");
add("Avunaa?", [["Avun","yes (avunu)"],["aa","question ending"]],
  "'-aa' on the end of a word turns it into a question: avunu becomes avunaa, nijam becomes nijamaa, and thinnaava follows too.",
  "शब्द के अंत में '-आ' लगाने से सवाल बनता है: 'अवुनु' से 'अवुना?'।");
add("Injection ante bhayam", [["Injection","injection"],["ante","if one says / as for"],["bhayam","fear"]],
  "'Ante' (literally 'if you say') means 'as for' or 'when it comes to': 'Injection ante bhayam' (as for injections, fear). Use it for any topic: 'Kaaram ante ishtam'.",
  "'इंजेक्शन से डर लगता है' — 'ante' = कहें तो/की बात करें तो। हिंदी के 'तो' जैसा।");
add("Annam challaarindi", [["Annam","rice"],["challaar","cool down (stem)"],["indi","it (past)"]],
  "'Challaaru' is to cool down. The ending '-indi' marks it done. Use it for tea, curry or anything that went cold.",
  "'challaaru' = ठंडा होना। '-indi' = हो गया। चाय या सब्ज़ी जो ठंडी हो गई, उसके लिए भी।");
add("Chaala ekkuva cheptunnaaru", [["Chaala","very"],["ekkuva","high"],["chep","say"],["tunnaaru","you are (doing)"]],
  "'-tunnaaru' = polite 'you are doing'. Here 'cheptunnaaru' = you are saying (the price).",
  "'आप बहुत ज़्यादा बता रहे हैं' — '-tunnaaru' = आप रहे हैं।");
add("Battalu aarabettu", [["Battalu","clothes"],["aara","to dry"],["bettu","put (pettu)"]],
  "'pettu' (put) often becomes 'bettu' after another word. 'aara bettu' = put out to dry.",
  "'aara' = सूखने के लिए, 'pettu' = रखो। 'battalu' = कपड़े।");
add("Ooru ki veltunnaanu", [["Ooru","town / hometown"],["ki","to"],["velt","go"],["unnaanu","I am"]],
  "'Ooru' means your own town or village. 'Ooru ki veltunnaanu' is how people say they're going home. 'Ooru nunchi' means from home.",
  "'ooru' = अपना गाँव/शहर। 'ooru ki veltunnaanu' = मैं अपने शहर जा रही हूँ।");
add("Em jarigindi?", [["Em","what"],["jarigindi","happened"]],
  "'Jarugu' is 'to happen'. Its past 'jarigindi' works for events.",
  "'क्या हुआ?'। 'जरिगिंदि' = हुआ।");
add("Jallu padutondi", [["Jallu","shower / drizzle"],["pad","fall"],["utondi","is (doing)"]],
  "'Padu' (fall) is used for rain, snow and dew: vaana padutondi, jallu padutondi. '-utondi' is 'is happening now'.",
  "'बूँदा-बाँदी हो रही है' — 'padu' = गिरना, बारिश भी गिरती है।");
add("Ela jarigindi?", [["Ela","how"],["jarigindi","happened"]],
  "'Ela' means 'how', as in 'Ela unnav?'. Ask 'Ela jarigindi?' for how, and 'Eppudu jarigindi?' for when.",
  "'एला' = कैसे। 'एला जरिगिंदी?' = 'कैसे हुआ?', 'एप्पुडु' = कब।");
add("Doctor emannaru?", [["Doctor","doctor"],["em","what"],["annaru","said (respectful)"]],
  "'Annaru' is the polite past of 'anu' (say), used for elders and doctors. The casual form is 'annadu' (he said), and 'annaadu' for a younger person.",
  "'डॉक्टर ने क्या कहा?' — 'annaru' = कहा (आदर वाला रूप)।");
add("Kura kaalipoyindi", [["Kura","curry"],["kaali","burn (stem)"],["poyindi","went, got"]],
  "A verb + 'poyindi' (went) shows a result that happened by itself: 'kaalipoyindi' (got burnt), 'ayipoyindi' (got finished).",
  "क्रिया + 'poyindi' = अपने-आप हो गया: 'kaalipoyindi' = जल गया, 'ayipoyindi' = ख़त्म हो गया।");
add("Padi rupayalu takkuva cheyyandi", [["Padi","ten"],["rupaya","rupee"],["lu","plural"],["takkuva","less"],["cheyy","do/make"],["andi","polite ending"]],
  "'Takkuva cheyyandi' = make it less. Add any amount before it.",
  "'दस रुपये कम कीजिए' — 'takkuva cheyyandi' = कम कर दीजिए।");
add("Battalu madata pettu", [["Battalu","clothes"],["madata","fold"],["pettu","put"]],
  "'madata pettu' = fold (literally 'put a fold'). Many Telugu actions use 'pettu' or 'veyyi' with a noun.",
  "'madata pettu' = तह करो। 'pettu' कई क्रियाओं के साथ आता है।");
add("Ooru nunchi vachchaanu", [["Ooru","town"],["nunchi","from"],["vachch","come"],["aanu","I did"]],
  "'-nunchi' = from. It follows a place: 'ooru nunchi', 'office nunchi', 'ikkada nunchi'.",
  "'-nunchi' = से। 'ooru nunchi' = अपने शहर से। जगह के बाद लगता है।");
add("Evaritho vachaav?", [["Evari","whose, whom"],["tho","with"],["vach","come"],["aav","you did"]],
  "'-tho' means 'with'. So 'naatho' is 'with me' and 'meetho' is 'with you'.",
  "'तुम किसके साथ आए?'। '-थो' = के साथ।");
add("Vaana aagindi", [["Vaana","rain"],["aag","stop"],["indi","it did"]],
  "'Aagu' (stop, wait) works for rain, a bus or a person. '-indi' is the 'it did' ending for things.",
  "'बारिश रुक गई' — 'aagu' = रुकना।");
add("Arey, enti idi?", [["Arey","hey"],["enti","what"],["idi","this"]],
  "'Arey' is a casual 'hey' for kids and close friends, like Hindi 'arre'. 'Idi' (this) and 'adi' (that) are the thing-words.",
  "'अरे' हिंदी वाला ही है। 'इदि' = यह, 'अदि' = वह।");
add("Parvaledu annaru", [["Parvaledu","no problem"],["annaru","they said"]],
  "Quoting someone in Telugu uses 'ani' or the verb 'annaru' straight after the words. 'Parvaledu annaru' needs no extra word for 'that'.",
  "'कोई बात नहीं, ऐसा कहा' — बात के बाद सीधे 'annaru' (कहा) लगा दीजिए।");
add("Pappu lo uppu veyyaledu", [["Pappu","dal"],["lo","in"],["uppu","salt"],["veyya","put (stem)"],["ledu","did not"]],
  "'-ledu' after a stem says 'did not' for past, like 'tinaledu'. The same ending says 'there is not' after a noun.",
  "क्रिया के बाद '-ledu' = नहीं किया, जैसे 'tinaledu'। संज्ञा के बाद 'नहीं है'।");
add("Iravai ki istaaraa?", [["Iravai","twenty"],["ki","for"],["is","give"],["taaraa","will you (polite)"]],
  "'-ki' after a price = for that price: iravai ki, padi ki. 'Istaaraa?' = will you give?",
  "'बीस में देंगे?' — '-ki' = में/के लिए।");
add("Washing machine veyyi", [["Washing machine","washing machine"],["veyyi","put on"]],
  "'veyyi' (put, cast) is used for starting machines: fan veyyi, AC veyyi, washing machine veyyi.",
  "'veyyi' = लगाओ/चालू करो। मशीन के साथ बोला जाता है।");
add("Holiday ki ekkadiki veldaam?", [["Holiday","holiday"],["ki","for"],["ekkadiki","to where (ekkada + ki)"],["vel","go"],["daam","let's"]],
  "'-ki' appears twice: 'holiday ki' (for the holiday) and 'ekkadiki' (to where). It marks both purpose and destination.",
  "'-ki' दो बार: 'holiday ki' (छुट्टी के लिए) और 'ekkadiki' (कहाँ को)। 'veldaam' = चलें।");
add("Ee roju em chesaav?", [["Ee","this"],["roju","day"],["em","what"],["ches","do"],["aav","you did"]],
  "'Ee roju' is 'today'. '-aav' makes it 'you did', a casual past.",
  "'आज तुमने क्या किया?'। 'ईरोजु' = आज।");
add("Godugu teesuko", [["Godugu","umbrella"],["teesu","take"],["ko","for yourself (casual)"]],
  "'-ko' is the casual 'for yourself'; the polite is '-kondi' as in 'teesukondi'. Same rule as 'chaduvuko' and 'chaduvukondi'.",
  "'छाता ले लो' — '-ko' = अपने लिए (अनौपचारिक), '-kondi' = आदरपूर्ण।");
add("Chaala shock ayyanu", [["Chaala","very"],["shock","shock"],["ayyanu","I became"]],
  "An English noun plus 'ayyanu' (I became) makes a feeling verb: 'busy ayyanu', 'confuse ayyanu'. With 'you' it is 'ayyav'.",
  "अंग्रेज़ी संज्ञा + 'अय्यानु' = 'मैं ... हो गई'। 'तुम' के लिए 'अय्याव'।");
add("Reports normal ga unnayi", [["Reports","reports"],["normal ga","normal"],["unnayi","are"]],
  "'Reports' is plural, so it takes 'unnayi', not 'undi'. Any English word plus 'ga unnayi' describes how things are.",
  "'रिपोर्ट्स नॉर्मल हैं' — 'reports' बहुवचन है, इसलिए 'unnayi' (हैं)।");
add("Nune ekkuva vesaavu", [["Nune","oil"],["ekkuva","too much"],["ves","put (stem)"],["aavu","you (past)"]],
  "'-aavu' is 'you did it' for one person you call 'nuvvu'. 'Vesaavu' = you put. Compare '-aanu' (I) and '-aaru' (polite you).",
  "'-aavu' = तुमने किया (अनौपचारिक)। 'vesaavu' = तुमने डाला। '-aanu' = मैंने, '-aaru' = आपने।");
add("Takkuva ki istaaraa?", [["Takkuva","less"],["ki","for"],["is","give"],["taaraa","will you (polite)"]],
  "'-taaraa' is a polite question ending for 'will you do ...?'. 'Takkuva' = less or cheap.",
  "'कम में देंगे?' — '-taaraa' = क्या आप देंगे?");
add("Chettha bayata veyyi", [["Chettha","garbage"],["bayata","outside"],["veyyi","throw"]],
  "'bayata' means outside; the opposite is 'lopala' (inside). 'veyyi' also means throw.",
  "'bayata' = बाहर, 'veyyi' = डालो/फेंको। 'chettha' = कूड़ा।");
add("Ikkada aapu", [["Ikkada","here"],["aap","stop"],["u","(casual command)"]],
  "Root + '-u' is the casual command: 'aapu', 'cheppu', 'raayi'. For elders or drivers, swap to '-andi': 'aapandi'.",
  "धातु + '-u' = अनौपचारिक आदेश: 'aapu' (रोको)। बड़ों के लिए '-andi': 'aapandi'।");
add("Evaru cheppaaru?", [["Evaru","who"],["chepp","say"],["aaru","he/she (polite)"]],
  "With 'evaru' the verb takes the matching ending, such as '-aaru' (polite) or '-aadu' (he).",
  "'किसने कहा?'। क्रिया का अंत वक्ता के आदर के अनुसार बदलता है।");
add("Nenu tadisipoyaanu", [["Nenu","I"],["tadisi","having got wet"],["poyaanu","I went (ended up)"]],
  "'-i' + 'poyaanu' means 'ended up completely ...': tadisi-poyaanu, marchi-poyaanu (forgot). The verb 'poyi' adds the sense of 'gone, done'.",
  "'मैं भीग गई' — 'tadisi' + 'poyaanu' = 'भीग गई', जैसे 'भूल गई'।");
add("Saradaga annanu", [["Sarada","for fun"],["ga","in a way"],["annanu","I said"]],
  "'Anu' is 'say' and 'annanu' is 'I said'. Use it to soften a joke: 'Saradaga annanu'.",
  "'अनु' = कहना, 'अन्नानु' = मैंने कहा। मज़ाक नरम करने के लिए 'सरदागा अन्नानु'।");
add("Roju rendu saarlu tiskondi", [["Roju","daily"],["rendu","two"],["saarlu","times"],["tiskondi","please take"]],
  "'Saarlu' counts how many times: 'oka saari' (once), 'rendu saarlu' (twice), 'moodu saarlu' (three times). 'Roju' in front makes it 'per day'.",
  "'रोज़ दो बार लीजिए' — 'saarlu' = बार। 'roju' = रोज़/प्रतिदिन।");
add("Chapati chestaanu", [["Chapati","chapati"],["ches","make (stem)"],["taanu","I will"]],
  "'Chey' is the root of 'cheyyi' (do) and 'chesaanu' (did). '-taanu' gives the future 'I will'.",
  "'chey' = करना; इसी से 'cheyyi' और 'chesaanu'। '-taanu' = मैं करूँगी।");
add("Sare, teesukuntaanu", [["Sare","okay"],["teesuku","take for self"],["ntaanu","I will"]],
  "'-ntaanu' = I will, here on the root 'teesuku-' (take for yourself). Same family: chustaanu, istaanu, vastaanu.",
  "'ठीक है, मैं ले लूँगी' — '-ntaanu/-taanu' = मैं ... गी।");
add("Bhattalu kadigesaanu", [["Bhattalu","dishes"],["kadig","wash"],["esaanu","I finished doing"]],
  "'-esaanu' adds 'completely, finished' to a verb: kadigesaanu, chadivesaanu. It is stronger than a simple past.",
  "'-esaanu' = पूरा कर दिया। 'kadigesaanu' = धो डाले।");
add("Meter vestaaraa?", [["Meter","meter"],["ves","put"],["taaraa","will you? (polite)"]],
  "'-taaraa?' is the polite future question: 'Will you do...?'. Compare existing 'Auto vastaara?'. It is respectful to strangers.",
  "'-taaraa?' = क्या आप ... करेंगे? आदरपूर्वक सवाल। 'meter vestaaraa?' = मीटर डालेंगे?");
add("Meeru em chestaaru?", [["Meeru","you (polite)"],["em","what"],["chestaaru","do (habitual)"]],
  "The '-staaru' form is for habits and jobs. It means 'do (regularly)'.",
  "'आप क्या काम करते हैं?'। '-स्तारु' आदत या पेशे के लिए है।");
add("Battalu endalo pettu", [["Battalu","clothes"],["enda","sun"],["lo","in"],["pettu","put"]],
  "'Pettu' (put) goes with many things: poolu pettu, bottu pettu. '-lo' tells where: endalo, intlo, gudilo.",
  "'कपड़े धूप में डाल दो' — 'pettu' = रखना/डालना।");
add("Pattinchukoku", [["Pattinchuko","mind"],["ku","don't"]],
  "'-ku' after a verb stem means 'don't', as in 'bhayapadaku' and 'disturb cheyyaku'. Here the stem is 'pattinchuko' (take notice).",
  "क्रिया के बाद '-कु' = 'मत'। 'पट्टिंचुको' = ध्यान देना।");
add("Khaali kadupulo tiskondi", [["Khaali","empty"],["kadupu","stomach"],["lo","in"],["tiskondi","please take"]],
  "'-lo' means 'in' or 'on', like 'intlo' (at home) and 'khaali kadupulo' (on an empty stomach). It joins the noun without a gap, and 'kadupu' becomes 'kadupulo'.",
  "'खाली पेट लीजिए' — '-lo' = में। 'kadupulo' = पेट में।");
add("Repu dosalu vesukundaam", [["Repu","tomorrow"],["dosalu","dosas"],["ves","make (stem)"],["ukundaam","let's do (for ourselves)"]],
  "'Repu' = tomorrow. '-ukundaam' is 'let's do it for ourselves' and fits household plans: 'vandukundaam' (let's cook), 'chusukundaam'.",
  "'repu' = कल। '-ukundaam' = चलो अपने लिए करते हैं। घर की योजनाओं के लिए अच्छा रूप।");
add("Inka konchem chustaanu", [["Inka","more"],["konchem","a little"],["chus","see"],["taanu","I will"]],
  "'Chus-' + '-taanu' = I will see. The '-taanu' ending is for 'I will' with many verbs.",
  "'थोड़ा और देखूँगी' — 'chustaanu' = देखूँगी।");
add("Kitchen shubhram cheyyi", [["Kitchen","kitchen"],["shubhram","clean"],["cheyyi","do"]],
  "'shubhram cheyyi' = clean. 'Shubhram' also appears in 'illu shubhram ga undi' (the house is clean).",
  "'shubhram' = साफ़, 'cheyyi' = करो। यानी रसोई साफ़ करो।");
add("Daari tappipoyaanu", [["Daari","way"],["tappi","missing"],["poyaanu","went"]],
  "'Poyaanu' (I went / I've gone) after a verb shows a thing happening by accident or fully: 'tappipoyaanu', 'marchipoyaanu'.",
  "'poyaanu' क्रिया के बाद = ग़लती से हो गया: 'tappipoyaanu' = रास्ता भटक गई, 'marchipoyaanu' = भूल गई।");
add("Gurthu undi", [["Gurthu","memory"],["undi","there is"]],
  "'Gurthu' (memory) plus 'undi' (there is) means 'I remember'. The opposite is 'gurthu ledu'.",
  "'याद है' = 'गुर्तुंदि'। 'गुर्तु' = याद, 'उंदि' = है।");
add("Gaali veestondi", [["Gaali","wind"],["vees","blow"],["tondi","is (doing)"]],
  "'-tondi' is the short spoken 'is doing' for things (veestondi, padutondi, vastondi). The longer form is '-tunnadi'.",
  "'हवा चल रही है' — 'veestondi' = चल रही है।");
add("Kopam padaku", [["Kopam","anger"],["padaku","don't feel"]],
  "'Padu' (feel, fall into) joins many feelings: kopam padu, bhayapadu, kashta padu. Add '-ku' for 'don't'.",
  "'पडु' भावनाओं से जुड़ता है: कोपम पडु, भयपडु। '-कु' = 'मत'।");
add("Neellatho tiskondi", [["Neella","of water"],["tho","with"],["tiskondi","please take"]],
  "'-tho' means 'with', like 'ammatho' (with mother). 'Neellu' (water) changes to 'neella' before the suffix.",
  "'पानी के साथ लीजिए' — '-tho' = के साथ। 'neellu' से 'neella' बन जाता है।");
add("Dosa veyyana?", [["Dosa","dosa"],["veyy","put (stem)"],["ana?","shall I?"]],
  "Verb stem + '-ana?' means 'shall I ...?', offering to do something. Telugu uses 'veyyi' for dosa because the batter is put on the pan.",
  "क्रिया की जड़ + '-ana?' = क्या मैं ...ूँ? प्रस्ताव के लिए। डोसा 'veyyi' क्योंकि घोल तवे पर डालते हैं।");
add("Malli vastaanu", [["Malli","again"],["vas","come"],["taanu","I will"]],
  "'Malli' = again, as in 'Malli kaludaam'. '-taanu' on a verb root = 'I will': vastaanu, chustaanu, istaanu. The polite form is '-taaru'.",
  "'फिर आऊँगी' — 'malli' = फिर। '-taanu' = मैं ... गी, जैसे vastaanu = आऊँगी।");
add("Talupu veyyi", [["Talupu","door"],["veyyi","put/close"]],
  "'veyyi' also closes things: talupu veyyi (close the door), taalam veyyi (lock).",
  "'talupu veyyi' = दरवाज़ा बंद करो।");
add("Maps lo chuddaam", [["Maps","maps"],["lo","in"],["chud","see"],["daam","let's"]],
  "'-lo' = in, so 'maps lo' is in the map app. '-daam' = let's.",
  "'-lo' = में, '-daam' = चलो। 'maps lo chuddaam' = मैप में देखते हैं।");
add("Gurthu ledu", [["Gurthu","memory"],["ledu","there is not"]],
  "'Ledu' = 'there is no'. Many Telugu negatives are simply 'noun + ledu'.",
  "'याद नहीं है'। 'लेदु' = नहीं है।");
add("Ukkapotaga undi", [["Ukkapota","muggy heat"],["ga","-ly"],["undi","is"]],
  "'Ukkapota' is a special word for heat without a breeze. Telugu has precise weather words like this one.",
  "'उमस हो रही है' — 'ukkapota' = उमस, हवा के बिना गर्मी।");
add("Chinta enduku?", [["Chinta","worry"],["enduku","why"]],
  "Put a noun before 'enduku' for 'why X?': 'Bhayam enduku?' (why fear), 'Hadavidi enduku?'. It sounds comforting.",
  "संज्ञा के बाद 'एंदुकु' = 'X क्यों?'। जैसे 'भयम एंदुकु?' = 'डर क्यों?'।");
add("Vechchani neellu tagandi", [["Vechchani","warm"],["neellu","water"],["tagandi","please drink"]],
  "'Tagu' (drink) takes '-andi' for a polite request, which makes 'tagandi'. Other 'please' forms with '-andi' are 'cheppandi' and 'ivvandi'.",
  "'गुनगुना पानी पीजिए' — '-andi' = आदरपूर्वक अनुरोध। 'tagandi' = पीजिए।");
add("Bendakaaya fry cheyyana?", [["Bendakaaya","okra"],["fry","fry"],["chey","do, make"],["yana?","shall I?"]],
  "'Fry cheyyi' is the easy way to say any fried dish. Use 'X cheyyi' with English-origin words like 'fry', 'mix' and 'cut'.",
  "'fry cheyyi' = तल दे। अंग्रेज़ी शब्दों के साथ 'cheyyi' जोड़कर आसानी से क्रिया बनती है।");
add("Nijam cheppandi", [["Nijam","truth"],["chepp","tell"],["andi","polite ending"]],
  "'Chepp-' = tell. Add '-andi' for polite, '-u' for casual: 'cheppu'.",
  "'सच बताइए' — 'nijam' = सच, 'cheppandi' = बताइए।");
add("Talupu teeyi", [["Talupu","door"],["teeyi","open, take"]],
  "'teeyi' means open or take; it is the opposite of 'veyyi' with doors and windows.",
  "'teeyi' = खोलो, 'veyyi' का उल्टा।");
add("Ee daari ekkadiki veltundi?", [["Ee","this"],["daari","road"],["ekkadiki","to where (ekkada + ki)"],["veltundi","goes"]],
  "'Daari' = road or way. 'Veltundi' = goes (about a thing). The question frame 'X ekkadiki veltundi?' works for any road, bus or train.",
  "'daari' = रास्ता, 'veltundi' = जाता है। 'ee daari ekkadiki veltundi?' = यह रास्ता कहाँ जाता है?");
add("Avvochchu", [["Avv","happen, become"],["ochchu","may"]],
  "'-ochchu' means 'it may/can'. With 'avvu' it means 'maybe'.",
  "'हो सकता है'। '-ओच्चु' = सकता है।");
add("Merupulu merustunnayi", [["Merupulu","lightning flashes"],["merus","shine"],["tunnayi","they (things) are doing"]],
  "'-tunnayi' is the 'things are doing now' ending for plurals: tintunnayi, merustunnayi. Singular is '-tondi'.",
  "'बिजली चमक रही है' — '-tunnayi' = बहुवचन चीज़ों के लिए 'रहे हैं'।");
add("Anni manchiga avuthayi", [["Anni","all"],["manchiga","well"],["avu","become"],["thayi","will (they)"]],
  "'Avu' means 'become', and '-thayi' is the future for things or many. So 'avuthayi' is 'will become'.",
  "'अवु' = होना, '-तायि' = भविष्य। 'अवुतायि' = 'हो जाएँगे'।");
add("Chakkera takkuva tinu", [["Chakkera","sugar"],["takkuva","less"],["tinu","eat (casual)"]],
  "'Tinu' (eat) is the casual command, used with husband or kids. Add 'ekkuva' or 'takkuva' before it to say 'more' or 'less'.",
  "'चीनी कम खाओ' — 'tinu' = खाओ (अनौपचारिक)। 'takkuva' = कम।");
add("Ee roju vankaya kura", [["Ee roju","today"],["vankaya","brinjal"],["kura","curry"]],
  "A bare noun phrase works as a menu announcement. 'Ee roju' = today, and you can change the veg: 'bendakaaya', 'tomato'.",
  "सिर्फ़ संज्ञा से भी मेन्यू बताया जा सकता है। 'ee roju' = आज; सब्ज़ी बदलते जाइए।");
add("Discount istaaraa?", [["Discount","discount"],["is","give"],["taaraa","will you (polite)"]],
  "English words slot into Telugu easily; keep the Telugu ending. 'Istaaraa?' = will you give?",
  "'डिस्काउंट देंगे?' — अंग्रेज़ी शब्द के साथ तेलुगु अंत लगाइए।");
add("Evaro talupu kottaaru", [["Evaro","someone"],["talupu","door"],["kott","hit, knock"],["aaru","did (respect)"]],
  "'Evaro' (someone) uses the '-o' ending, like 'em o' (whatever). The knock is literally 'hit the door'.",
  "'Evaro' = कोई। 'talupu kottaaru' = दरवाज़ा खटखटाया।");
add("Bank eduruga undi", [["Bank","bank"],["eduruga","opposite"],["undi","is"]],
  "'Eduruga' = opposite or in front. Other place words: 'pakkana' (beside), 'venaka' (behind), 'mundu' (ahead).",
  "'eduruga' = सामने। अन्य: 'pakkana' (बगल में), 'venaka' (पीछे), 'mundu' (आगे)।");
add("Adigi cheptaanu", [["Adigi","having asked"],["cheptaanu","I will tell"]],
  "'-i' links two actions: 'adigi cheptaanu' is 'ask then tell'. Compare 'chusi cheptaanu'.",
  "'पूछकर बताऊँगी'। '-इ' हिंदी के '-कर' जैसा है।");
add("Chaliki sweater vesuko", [["Chali","cold"],["ki","for"],["sweater","sweater"],["vesu","put on"],["ko","yourself (casual)"]],
  "'-ki' here means 'for': chaliki (for the cold), pillalaku. 'Vesuko' is put on, used for clothes you slip on.",
  "'ठंड के लिए स्वेटर पहन लो' — '-ki' = 'के लिए'।");
add("Dhairyam ga undu", [["Dhairyam","courage"],["ga","in a way"],["undu","stay"]],
  "'Undu' is the command 'stay' or 'be'. Use 'santhosham ga undu' (be happy) and 'jagratha ga undu' in the same way.",
  "'उंडु' = 'रहो'। 'धैर्यम गा उंडु' = 'हिम्मत से रहो', 'संतोषम गा उंडु' = 'खुश रहो'।");
add("Junk food vaddu", [["Junk food","junk food"],["vaddu","not wanted"]],
  "'Vaddu' (don't want) goes right after the noun to say 'no to this', as in 'Kaaram vaddu'. It needs no verb.",
  "'जंक फूड नहीं चाहिए' — 'vaddu' = मत/नहीं चाहिए, वस्तु के बाद लगाइए।");
add("Tomato pappu chesaanu", [["Tomato","tomato"],["pappu","dal"],["ches","made (stem)"],["aanu","I (past)"]],
  "Telugu names a dish by its main item first: 'tomato pappu', 'palakura pappu'. Then add the verb at the end, as in 'chesaanu'.",
  "तेलुगु में व्यंजन का नाम मुख्य सामग्री से बनता है: 'tomato pappu'। क्रिया अंत में आती है।");
add("Offer undaa?", [["Offer","offer"],["undaa","is there?"]],
  "'Undaa?' = is there? Works for 'chillara undaa?', 'size undaa?' and more.",
  "'कोई ऑफ़र है?' — 'undaa' = है क्या?");
add("Saamaanu sardutunnaanu", [["Saamaanu","things"],["sardu","arrange"],["tunnaanu","I am doing"]],
  "'-tunnaanu' = I am doing: sardutunnaanu, veltunnaanu. You can use it on any root.",
  "'-tunnaanu' = रहा/रही हूँ। 'sardu' = ठीक से रखना।");
add("ATM pakkane undi", [["ATM","ATM"],["pakkan","beside"],["e","just"],["undi","is"]],
  "'Pakkana' (beside) + 'e' (just) gives 'pakkane'. Adding '-e' for 'just' works on many words: 'ikkade', 'ippude'.",
  "'pakkana' = बगल में, + 'e' = बिल्कुल बगल में। 'ikkade' = यहीं, 'ippude' = अभी।");
add("Naaku vachu", [["Naaku","to me"],["vachu","comes"]],
  "'Vachu' (comes) shows a skill, like Hindi 'mujhe aata hai'. Say 'naaku raadu' for the negative.",
  "'मुझे आता है'। नकारात्मक रूप 'नाकु राडु' है।");
add("Indradhanassu chudu", [["Indradhanassu","rainbow"],["chudu","look"]],
  "'Chudu' (look) is the bare casual command; 'chudandi' is polite. 'Indra's bow' is the literal meaning of rainbow, like Hindi 'indradhanush'.",
  "'इंद्रधनुष देखो' — हिंदी 'इंद्रधनुष' जैसा ही शब्द।");
add("Nenu nee venta unnaanu", [["Nenu","I"],["nee","you"],["venta","with, behind"],["unnaanu","am"]],
  "'Venta' means 'behind' or 'with', and it follows the person: 'nee venta'. Use 'unnaanu' for 'I am'.",
  "'वेंता' = पीछे या साथ। 'नी वेंता उन्नानु' = 'मैं तुम्हारे साथ हूँ'।");
add("Bangaala dumpa fry kaavali", [["Bangaala dumpa","potato"],["fry","fry"],["kaavali","needed"]],
  "'Kaavali' is the easy request: item + 'kaavali'. It also fits 'perugu kaavali' and 'neellu kaavali'.",
  "'kaavali' = चाहिए। चीज़ का नाम + 'kaavali' सबसे आसान माँग है।");
add("Sale eppudu modalavutundi?", [["Sale","sale"],["eppudu","when"],["modal","start"],["avutundi","will happen"]],
  "'Modalu' = start. 'Avutundi' = becomes or happens. 'Eppudu' = when.",
  "'सेल कब शुरू होगी?' — 'modalu' = शुरू, 'avutundi' = होगा।");
add("Almaara sardaanu", [["Almaara","cupboard"],["sard","arrange"],["aanu","I did"]],
  "'Sardu' loses its final -u before '-aanu': sard+aanu. Many roots do this.",
  "'sardu' से 'sardaanu' बनता है, यानी मैंने ठीक से रख दिया।");
add("Dukaanam terichaaraa?", [["Dukaanam","shop"],["terich","open"],["aaraa","have they? (polite)"]],
  "'-aaraa?' asks 'did they?' in the polite form. 'Terichaaru' = they opened. For closed: 'moosesaaru'.",
  "'-aaraa?' = क्या उन्होंने ... किया? आदर वाला सवाल। 'terichaaru' = खोल दिया, 'moosesaaru' = बंद कर दिया।");
add("Naaku ardham kaaledu", [["Naaku","to me"],["ardham","meaning"],["kaaledu","didn't become"]],
  "'Kaaledu' is the past negative of 'avvu', and 'ardham kaaledu' means 'it did not make sense'. Use 'ardham ayyindi' for 'I got it'.",
  "'मुझे समझ नहीं आया'। 'कालेदु' = नहीं हुआ।");
add("Aakaashamlo chukkalu andanga unnayi", [["Aakaasham","sky"],["lo","in"],["chukkalu","stars"],["andanga","beautifully"],["unnayi","are (things)"]],
  "'Unnayi' is 'are' for plural things; 'undi' is for one thing. 'Andanga' (beautifully) comes from 'andam' (beauty).",
  "'आसमान में तारे सुंदर दिख रहे हैं' — 'unnayi' = बहुवचन 'हैं'।");
add("Nuvvu thappakunda gelustav", [["Nuvvu","you"],["thappakunda","without fail"],["gelus","win"],["tav","you will"]],
  "'-tav' is 'you will', so 'gelustav' is 'you will win'. 'Thappakunda' means 'without fail' and works with any plan.",
  "'-ताव' = 'तुम करोगी'। 'थप्पकुंडा' = 'ज़रूर'।");
add("Kooralu tinu", [["Kooralu","vegetables"],["tinu","eat"]],
  "'Kooralu' means vegetables in cooked form, and 'kooragaayalu' means raw vegetables. Telugu uses the same word for a vegetable curry.",
  "'सब्ज़ियाँ खाओ' — 'kooralu' = सब्ज़ियाँ, पकी हुई।");
add("Mixie lo veyyi", [["Mixie","mixer grinder"],["lo","in"],["veyyi","put"]],
  "'-lo' marks the container where something goes. 'Mixie lo veyyi' means 'put it in the mixie', and 'fridge lo pettu' works the same way.",
  "'-lo' = में; वह चीज़ जिसमें कुछ रखना है। 'mixie lo veyyi' = मिक्सी में डाल।");
add("Idi chaala kharidu", [["Idi","this"],["chaala","very"],["kharidu","costly"]],
  "'Kharidu' = costly; the opposite is 'chavaka'. 'Chaala' goes before any adjective: chaala kharidu, chaala bagundi.",
  "'यह बहुत महँगा है' — 'kharidu' = महँगा, 'chavaka' = सस्ता।");
add("Bedsheet maarchu", [["Bedsheet","bedsheet"],["maarchu","change"]],
  "'maarchu' means change or replace. It also works for clothes: battalu maarchuko (change your clothes).",
  "'maarchu' = बदलो। 'bedsheet maarchu' = चादर बदलो।");
add("Dukaanam moosesaaru", [["Dukaanam","shop"],["moos","close"],["esaaru","they have"]],
  "'-esaaru' is 'they have done (it)', the polite plural of '-esaanu'. 'Moosu' = close.",
  "'-esaaru' = उन्होंने कर दिया। 'moosu' = बंद करना। 'dukaanam moosesaaru' = दुकान बंद कर दी।");
add("Naaku ardham ayyindi", [["Naaku","to me"],["ardham","meaning"],["ayyindi","became"]],
  "'Ayyindi' (it became) is the positive twin of 'kaaledu'. Use it with other words: 'pani ayyindi'.",
  "'मुझे समझ आ गया'। 'अय्यिंदि' = हो गया।");
add("Vaana vaste pakodi chestaanu", [["Vaana","rain"],["vas","come"],["te","if"],["pakodi","pakodi"],["ches","make"],["taanu","I will"]],
  "'-te' = if/when, like 'unte' earlier. It chains 'if' sentences: vaste, ayite, tinte, chuste.",
  "'बारिश आई तो पकौड़े बनाऊँगी' — '-te' = 'अगर/तो'।");
add("Malli try cheyyi", [["Malli","again"],["try","try"],["cheyyi","do"]],
  "English verbs go before 'cheyyi' (do), as in 'try cheyyi'. 'Cheyyi' is casual, 'cheyyandi' is polite.",
  "अंग्रेज़ी क्रिया के बाद 'चेय्यि' (करो) लगता है। 'चेय्यि' अनौपचारिक, 'चेय्यंडि' आदर वाला।");
add("Perugu annam tinu", [["Perugu","curd"],["annam","rice"],["tinu","eat"]],
  "Two nouns side by side form one dish: 'perugu annam' (curd rice), 'pappu annam' (dal rice). No 'and' is needed.",
  "'दही चावल खाओ' — दो संज्ञाएँ साथ आकर एक व्यंजन बनाती हैं।");
add("Aadivaaram biryani vandudaam", [["Aadivaaram","Sunday"],["biryani","biryani"],["vandu","cook"],["daam","let's"]],
  "A day name needs no 'on' in Telugu: 'Aadivaaram biryani vandudaam'. Any weekday, such as 'Somavaaram', fits.",
  "वार का नाम सीधे आता है, 'on' जैसा शब्द नहीं लगता। 'Aadivaaram' = रविवार।");
add("Idi chaala chavaka", [["Idi","this"],["chaala","very"],["chavaka","cheap"]],
  "'Chavaka' = cheap or inexpensive. 'Chaala' = very, placed before the adjective.",
  "'यह बहुत सस्ता है' — 'chavaka' = सस्ता।");
add("Phone ni charge lo pettu", [["Phone","phone"],["ni","(object)"],["charge","charge"],["lo","in"],["pettu","put"]],
  "'-ni' marks the thing being acted on; it is optional in speech. '-lo' (in) = 'on charge'.",
  "'-ni' कर्म सूचक है। 'charge lo' = चार्ज पर।");
add("Bank ki veltunnaanu", [["Bank","bank"],["ki","to"],["velt","go"],["unnaanu","I am"]],
  "'Velt' + '-unnaanu' = I'm going. Swap the place: 'office ki', 'school ki', 'market ki'.",
  "'velt' + '-unnaanu' = मैं जा रही हूँ। जगह बदलें: 'office ki', 'school ki'।");
add("Telusukuntaanu", [["Telusu","know"],["kuntaanu","I will, for myself"]],
  "'-kuntaanu' is a 'for myself' ending, as in 'chaduvukuntaanu' (I'll study). 'Telusukuntaanu' means 'I'll learn it'.",
  "'मैं पता कर लूँगी'। '-कुंतानु' = 'मैं खुद के लिए करूँगी'।");
add("Chukkalu lekka pettu", [["Chukkalu","stars"],["lekka","count"],["pettu","put / make"]],
  "'Lekka pettu' (put a count) means count or calculate. 'Pettu' builds many verb phrases.",
  "'तारे गिनो' — 'lekka pettu' = गिनना।");
add("Prayatnam chesthe saadhyam", [["Prayatnam","effort"],["chesthe","if you do"],["saadhyam","possible"]],
  "'-the' on a verb is 'if': chesthe (if you do), vasthe (if you come). It builds a quick 'if...then' sentence.",
  "क्रिया पर '-थे' = 'अगर'। 'चेस्थे' = 'अगर करोगे'।");
add("Ganji tagandi", [["Ganji","rice porridge"],["tagandi","please drink"]],
  "Telugu uses 'tagu' (drink) for thin liquids like ganji, neellu and paalu, not 'tinu' (eat). 'Tagandi' is the polite form.",
  "'गंजी पीजिए' — पतली चीज़ के लिए 'tagu' (पीना) लगता है, 'tinu' नहीं।");
add("Kalisi vandudaam", [["Kalisi","together"],["vandu","cook"],["daam","let's"]],
  "'Kalisi' = together and it comes before the verb: 'kalisi tindaam', 'kalisi velladaam'. Handy for any shared plan.",
  "'kalisi' = साथ मिलकर, क्रिया से पहले: 'kalisi tindaam' = साथ खाएँगे।");
add("Idi naa budget lo ledu", [["Idi","this"],["naa","my"],["budget","budget"],["lo","in"],["ledu","is not"]],
  "'Naa' = my. '-lo' = in. 'Ledu' = is not there. A frame: 'naa ___ lo ledu'.",
  "'यह मेरे बजट में नहीं है' — 'naa' = मेरा, 'ledu' = नहीं है।");
add("Cheppulu bayata vidavandi", [["Cheppulu","slippers"],["bayata","outside"],["vidava","leave"],["ndi","please"]],
  "'-ndi' is please. Telugu homes remove shoes at the door, so this is a handy polite line.",
  "'-ndi' = कृपया। 'cheppulu' = चप्पलें।");
add("Bank ki velli vastaanu", [["Bank","bank"],["ki","to"],["velli","having gone"],["vastaanu","I will come"]],
  "'Velli' (having gone) links two actions: 'velli vastaanu' = go and come back. Same with 'chusi' (having seen), 'techi' (having brought).",
  "'velli' = जाकर। 'velli vastaanu' = जाकर आती हूँ। दो कामों को जोड़ने का तरीक़ा।");
add("Naaku telisindi", [["Naaku","to me"],["telis","become known"],["indi","it did"]],
  "'Telusu' is 'I know', and its past 'telisindi' is 'I came to know'.",
  "'मुझे पता चला'। 'तेलिसिंदि' = पता चल गया।");
add("Indradhanassulo edu rangulu", [["Indradhanassu","rainbow"],["lo","in"],["edu","seven"],["rangulu","colours"]],
  "'-lo' means 'in' or 'inside'. Number + noun: edu rangulu. Plural nouns end in '-lu'.",
  "'इंद्रधनुष में सात रंग हैं' — 'edu' = सात, 'rangulu' = रंग।");
add("Exam baaga raayi", [["Exam","exam"],["baaga","well"],["raayi","write"]],
  "'Raayi' is the casual 'write'. The polite form is 'raayandi'.",
  "'रायि' = लिखो (अनौपचारिक), 'रायंडि' = आदर वाला।");
add("Nimmakaaya neellu tagu", [["Nimmakaaya","lemon"],["neellu","water"],["tagu","drink"]],
  "'Neellu' (water) joins other nouns to name drinks: 'nimmakaaya neellu' (lemon water), 'kobbari neellu' (coconut water).",
  "'नींबू पानी पीओ' — 'neellu' = पानी, नाम के बाद जुड़ता है।");
add("Amma chese avakaya chaala ruchi", [["Amma","mother"],["chese","that makes"],["avakaya","mango pickle"],["chaala","very"],["ruchi","tasty"]],
  "'Chese' = who makes/does, a habit phrase placed before the noun: 'amma chese avakaya' = the pickle mother makes. This is how Telugu says 'the X that Y makes'.",
  "'chese' = जो बनाती है। संज्ञा से पहले आता है: 'amma chese avakaya' = माँ का बनाया अचार।");
add("Naa daggara dabbulu levu", [["Naa","my"],["daggara","with/near"],["dabbulu","money"],["levu","are not"]],
  "'Daggara' = with or near. 'Levu' is the plural of 'ledu'; 'dabbulu' is plural.",
  "'मेरे पास पैसे नहीं हैं' — 'daggara' = पास, 'levu' = नहीं हैं (बहुवचन)।");
add("Pooja gadi shubhram cheyyi", [["Pooja","puja"],["gadi","room"],["shubhram","clean"],["cheyyi","do"]],
  "'gadi' is a room: pooja gadi, vanta gadi (kitchen), nidra gadi (bedroom). Keep this pattern.",
  "'gadi' = कमरा। 'pooja gadi' = पूजा का कमरा।");
add("Courier vachchindi", [["Courier","courier"],["vachchindi","came"]],
  "'Vachchindi' = it came, for any delivery or event. Use it for courier, bus, call or rain.",
  "'vachchindi' = आ गया। कूरियर, बस, फ़ोन, बारिश सबके लिए।");
add("Naaku telisaaka cheptaanu", [["Naaku","to me"],["telis","become known"],["aaka","after"],["cheptaanu","I will tell"]],
  "'-aaka' gives 'after': 'telisaaka' is 'after I know'. This is useful for promises.",
  "'पता चलने के बाद बताऊँगी'। '-आका' = के बाद।");
add("Mokkalaku neellu posaava?", [["Mokkala","plants'"],["ku","to / for"],["neellu","water"],["pos","pour"],["aava","did you (casual)?"]],
  "'-aava?' is the casual yes/no question for past actions: pos-aava, tinn-aava, vach-aava. Polite is '-aara?'.",
  "'पौधों को पानी दिया?' — '-aava?' = 'क्या तुमने ... किया?'।");
add("Nee kosam prarthisthaanu", [["Nee","you"],["kosam","for"],["prarthis","pray"],["thaanu","I will"]],
  "'Kosam' means 'for the sake of'. The same word appears in 'Maa kosam aagu'.",
  "'कोसम' = 'के लिए'। 'नी कोसम' = 'तुम्हारे लिए'।");
add("Kobbari neellu tagandi", [["Kobbari","coconut"],["neellu","water"],["tagandi","please drink"]],
  "'Kobbari neellu' is coconut water, the same pattern as 'nimmakaaya neellu'. Use the polite 'tagandi' with elders.",
  "'नारियल पानी पीजिए' — 'kobbari' = नारियल।");
add("Nuvvu chese kaapi bagundi", [["Nuvvu","you"],["chese","that makes"],["kaapi","coffee"],["bagundi","is good"]],
  "Same 'chese' pattern: 'nuvvu chese kaapi' = the coffee you make. Change the first word to 'nenu chese' or 'amma chese'.",
  "वही 'chese' रूप: 'nuvvu chese kaapi' = तुम्हारी बनाई कॉफ़ी। 'nenu chese' = मेरी बनाई।");
add("Naa daggara chillara ledu", [["Naa","my"],["daggara","with"],["chillara","change"],["ledu","is not"]],
  "'Ledu' = not there (singular). 'Levu' for plural nouns like 'dabbulu'.",
  "'मेरे पास खुले पैसे नहीं हैं' — 'ledu' = नहीं है (एकवचन)।");
add("Lights aapesaanu", [["Lights","lights"],["aap","stop"],["esaanu","I finished doing"]],
  "'aapu' means stop, so 'aapesaanu' = I stopped it, i.e. switched off. '-esaanu' = finished.",
  "'aapu' = बंद, '-esaanu' = पूरा कर दिया। यानी लाइटें बंद कर दीं।");
add("Current bill kattaali", [["Current","electricity"],["bill","bill"],["katt","pay"],["aali","must"]],
  "'-aali' means must or should: 'kattaali', 'cheyyaali', 'veltaali'. 'Current' means electricity in everyday Telugu.",
  "'-aali' = चाहिए/करना होगा। 'current bill kattaali' = बिजली का बिल भरना है। 'current' = बिजली।");
add("Naaku ishtame", [["Naaku","to me"],["ishtam","liking"],["e","indeed"]],
  "'-e' stresses a word: 'ishtame' means 'I'm fine with it'. Also 'nijame', 'sare'.",
  "'मुझे मंज़ूर है'। '-ए' ज़ोर देता है, जैसे हिंदी '-ही'।");
add("Mokkalu perugutunnayi", [["Mokkalu","plants"],["perugu","grow"],["tunnayi","they are doing"]],
  "'Perugu' means grow and also curd (perugu), the words sound alike. '-tunnayi' is the plural 'are doing' for things.",
  "'पौधे बढ़ रहे हैं' — 'perugu' = बढ़ना (दही भी 'perugu')।");
add("Ekkuva aalochinchaku", [["Ekkuva","too much"],["aalochinch","think"],["aku","don't"]],
  "For verbs ending in '-u' ('aalochinchu'), drop the 'u' and add '-aku' for 'don't'. Same as 'cheyyaku'.",
  "'-उ' पर खत्म होने वाली क्रिया में 'उ' हटाकर '-अकु' जोड़ें: 'आलोचिंचकु'।");
add("Pasupu paalu tagandi", [["Pasupu","turmeric"],["paalu","milk"],["tagandi","please drink"]],
  "'Paalu' is milk and 'pasupu' is turmeric. Telugu homes use turmeric milk as a cold remedy.",
  "'हल्दी वाला दूध पीजिए' — 'pasupu' = हल्दी, 'paalu' = दूध।");
add("Idi ela chesaavu?", [["Idi","this"],["ela","how"],["ches","did (stem)"],["aavu","you (past)"]],
  "'Ela' = how, as in 'Ela unnav?'. Add a past verb to ask how something was done. Polite: 'Ela chesaaru?'.",
  "'ela' = कैसे। 'Ela unnav?' में भी यही। आदर से: 'Ela chesaaru?'।");
add("Dabbulu ayipoyaayi", [["Dabbulu","money"],["ayi","become"],["poyaayi","went"]],
  "'-ayipo-' = completely finished. 'Poyaayi' = they went. Compare 'pani ayipoindi'.",
  "'पैसे ख़त्म हो गए' — 'ayipoyaayi' = पूरी तरह ख़त्म।");
add("Mokkalaku neellu poyyi", [["Mokkala","of the plants"],["ku","to"],["neellu","water"],["poyyi","pour"]],
  "'-ku' is the same as '-ki' after a vowel -a/-u: mokkalaku, ammaku. 'poyyi' = pour.",
  "'-ku' = को। 'mokkalu' = पौधे, 'poyyi' = डालो।");
add("Recharge cheyyali", [["Recharge","recharge"],["cheyy","do"],["ali","must"]],
  "'Cheyyali' is a quick way to say 'need to do': add it to any English word, such as 'recharge cheyyali' or 'call cheyyali'.",
  "'cheyyali' = करना है। अंग्रेज़ी शब्द के साथ: 'recharge cheyyali' = रिचार्ज करना है।");
add("Nenu oppukonu", [["Nenu","I"],["oppuko","accept"],["nu","I won't"]],
  "'-nu' on a verb root means 'I won't': 'oppukonu', 'cheyyanu', 'vellanu'.",
  "'मैं नहीं मानूँगी'। '-नु' = मैं नहीं करूँगी।");
add("Gulabi puvvu poosindi", [["Gulabi","rose"],["puvvu","flower"],["poo","bloom"],["sindi","it did"]],
  "'Puvvu' is one flower and 'poolu' is many. 'Poosindi' (bloomed) is the same root as 'poolu'.",
  "'गुलाब खिला' — 'puvvu' = फूल, 'poo' = खिलना।");
add("Edavaku", [["Edav","cry"],["aku","don't"]],
  "The stem 'edav' (cry) plus '-aku' says 'don't cry'. It sounds gentle and warm.",
  "'एडव' = रोना, '-अकु' = 'मत'। 'एडवकु' = 'मत रो'।");
add("Kashayam tagu, jalubu taggutundi", [["Kashayam","herbal brew"],["tagu","drink"],["jalubu","cold"],["taggu","ease"],["tundi","will"]],
  "'-tundi' is the 'it will' ending, so 'taggutundi' means 'it will go down'. Use it for any prediction about a thing: 'Vaana padutundi'.",
  "'काढ़ा पीओ, ज़ुकाम कम हो जाएगा' — '-tundi' = होगा (भविष्य)।");
add("Ee recipe cheppava?", [["Ee","this"],["recipe","recipe"],["chepp","tell (stem)"],["ava?","will you?"]],
  "'Cheppava?' asks 'will you tell?', a soft request like 'Malli cheppava?'. Add '-ava?' to a verb stem to ask 'will you ...?' in a casual tone.",
  "'cheppava?' = क्या बताओगे? नरम अनुरोध, जैसे 'Malli cheppava?'। क्रिया में '-ava?' जोड़ें।");
add("Konchem dabbulu ivvava?", [["Konchem","some"],["dabbulu","money"],["ivv","give"],["ava","will you (casual)"]],
  "Casual question: '-ava?' with a friend or husband, '-aaraa' with elders. So 'ivvava?' vs 'istaaraa?'.",
  "'थोड़े पैसे दोगे?' — '-ava' = अनौपचारिक, '-aaraa' = आदरसूचक।");
add("Homework chesaava?", [["Homework","homework"],["chesaav","you did"],["a","?"]],
  "'-aav' is 'you did' (casual). Add '-a' for a question. Elders get '-aaraa' (chesaaraa?).",
  "'-aav' = तुमने किया; '-a' से सवाल बनता है।");
add("Form ekkada istaaru?", [["Form","form"],["ekkada","where"],["ist","give"],["aaru","they (polite)"]],
  "'Istaaru' = they give. The polite 'they' is used to ask about an unknown office worker. 'Ivvu' (give) becomes 'istaanu' (I'll give).",
  "'istaaru' = वे देते हैं। अनजान स्टाफ़ के लिए आदरपूर्वक 'वे'। 'ivvu' (दो) → 'istaanu' (दूँगी)।");
add("Nuvvu cheppindi nijame", [["Nuvvu","you"],["cheppindi","what you said"],["nijame","is true indeed"]],
  "A verb with '-indi' becomes 'the thing that was said': 'cheppindi'. It works for 'chesindi' (what was done).",
  "'तुमने जो कहा वह सच है'। 'चेप्पिंदि' = जो कहा।");
add("Malle poolu pettuko", [["Malle","jasmine"],["poolu","flowers"],["pettu","put"],["ko","on yourself (casual)"]],
  "'Pettuko' is put on yourself. '-ko' is casual and '-kondi' polite: pettukondi. Telugu women wear 'poolu' in the hair.",
  "'चमेली के फूल लगा लो' — '-ko' = अपने ऊपर लगाओ।");
add("Naaku edupu vasthondi", [["Naaku","to me"],["edupu","crying"],["vasthondi","is coming"]],
  "Feelings 'come' in Telugu: nidra vasthondi (sleep), navvu vasthondi (laughter), edupu vasthondi (tears).",
  "तेलुगु में भावनाएँ 'आती' हैं: नींद आ रही है, हँसी आ रही है, रोना आ रहा है।");
add("Tulasi aakulu tinu", [["Tulasi","holy basil"],["aakulu","leaves"],["tinu","eat"]],
  "'Aaku' is one leaf and 'aakulu' is leaves. Many home remedies are 'plant + aakulu', like 'vepa aakulu' (neem leaves).",
  "'तुलसी के पत्ते खाओ' — 'aaku' = पत्ता, 'aakulu' = पत्ते।");
add("Chaala baaga vandaavu", [["Chaala","very"],["baaga","well"],["vand","cook (stem)"],["aavu","you (past)"]],
  "'Baaga' = well and stacks with 'chaala': chaala baaga. Put it before a verb to praise how it was done.",
  "'baaga' = अच्छे से; 'chaala' के साथ: 'chaala baaga' = बहुत अच्छे से। क्रिया से पहले लगाएँ।");
add("Dabbulu ikkada pettu", [["Dabbulu","money"],["ikkada","here"],["pettu","put (casual)"]],
  "'Pettu' = put (casual command). Polite: 'pettandi'. Use with your husband or child.",
  "'पैसे यहाँ रखो' — 'pettu' = रखो, 'pettandi' = रखिए।");
add("Bag sardu", [["Bag","bag"],["sardu","arrange"]],
  "'sardu' = arrange or pack. A short noun + root is a very common command.",
  "'sardu' = ठीक से रखना। 'Bag sardu' = बस्ता लगा लो।");
add("Ee roju konni panulu unnaayi", [["Ee","this"],["roju","day"],["konni","some"],["panulu","tasks"],["unnaayi","there are"]],
  "Plural things take 'unnaayi' (there are), singular 'undi'. 'Pani' (task) becomes 'panulu' (tasks). 'Konni' = some.",
  "बहुवचन के लिए 'unnaayi' (हैं), एकवचन 'undi' (है)। 'pani' → 'panulu' = काम (बहुत)। 'konni' = कुछ।");
add("Naaku ala anipinchaledu", [["Naaku","to me"],["ala","like that"],["anipincha","seem"],["ledu","did not"]],
  "'Naaku ... anipinchindi' means 'it seemed to me'. Add 'ledu' for the negative.",
  "'मुझे ऐसा नहीं लगा'। 'अनिपिंचा' = लगना।");
add("Mamidi pandlu teepiga unnayi", [["Mamidi","mango"],["pandlu","fruits"],["teepi","sweet"],["ga","-ly"],["unnayi","are"]],
  "'Teepi' = sweet, 'pulupu' = sour, 'kaaram' = spicy. Add '-ga unnayi' for plural things, '-ga undi' for one.",
  "'आम मीठे हैं' — 'teepi' = मीठा।");
add("Naaku chaala aanandam ga undi", [["Naaku","to me"],["chaala","very"],["aanandam","joy"],["ga","in a way"],["undi","is"]],
  "'Aanandam' is joy; 'santhosham' is happiness. Both fit 'Naaku ... ga undi'.",
  "'आनंदम' = आनंद, 'संतोषम' = खुशी। दोनों 'नाकु ... गा उंदि' में आते हैं।");
add("Allam tea ivvandi", [["Allam","ginger"],["tea","tea"],["ivvandi","please give"]],
  "'Ivvandi' (please give) is the polite form of 'ivvu'. Put the thing you want just before it, like 'Kaapi ivvandi'.",
  "'अदरक वाली चाय दीजिए' — 'allam' = अदरक। 'ivvandi' = दीजिए।");
add("Tinte telustundi", [["Tin","eat (stem)"],["te","if"],["telustundi","it will be known"]],
  "'-te' = if, and 'telustundi' = it will be known, so you can say 'only then you'll know'. 'Chuste telustundi' (you'll know when you see) is the same.",
  "'-te' = अगर, 'telustundi' = पता चलेगा। 'tinte telustundi' = खाओगे तो पता चलेगा।");
add("Ippude dabbulu pampistaanu", [["Ippude","right now"],["dabbulu","money"],["pampistaanu","I will send"]],
  "'-e' adds 'only' or 'right': ippude = right now. 'Pampistaanu' = I will send.",
  "'अभी पैसे भेज देती हूँ' — '-e' = ही, 'ippude' = अभी।");
add("Lunch box pettaanu", [["Lunch box","lunch box"],["pett","put"],["aanu","I did"]],
  "'pettu' also means pack or serve: lunch box pettaanu, annam pettu.",
  "'pettu' = रखना/परोसना। 'pettaanu' = मैंने रखा।");
add("Line lo unnaanu", [["Line","line / queue"],["lo","in"],["unnaanu","I am"]],
  "'Unnaanu' = I am (here). Pair it with 'lo' for places: 'office lo', 'line lo'. It also means 'I exist / I'm okay'.",
  "'unnaanu' = मैं हूँ। '-lo' = में। 'line lo unnaanu' = मैं लाइन में हूँ।");
add("Nee maata nijam", [["Nee","your"],["maata","word"],["nijam","true"]],
  "Telugu needs no 'is': 'Nee maata nijam'. 'Maata' (word) is useful in 'maata ivvu' (promise).",
  "'तुम्हारी बात सच है'। 'माटा' = बात।");
add("Entha pedda chettu!", [["Entha","how"],["pedda","big"],["chettu","tree"]],
  "'Entha' before an adjective means 'how ...!': entha pedda, entha andam. Pair it with any noun for an exclamation.",
  "'कितना बड़ा पेड़!' — 'entha' = कितना।");
add("Naaku manasu baagaledu", [["Naaku","to me"],["manasu","mind, heart"],["baaga","good"],["ledu","is not"]],
  "'Baaga ledu' means 'is not good'. 'Manasu' is the mind or heart, while 'Naaku baagaledu' alone is often about health.",
  "'बागा लेदु' = 'ठीक नहीं है'। 'मनसु' = मन।");
add("Paalu tagithe nidra vastundi", [["Paalu","milk"],["tagithe","if you drink"],["nidra","sleep"],["vastundi","will come"]],
  "'-te' or '-ithe' on a verb means 'if' or 'when': 'tagithe' (if you drink), 'veltey' (if you go). The result follows after it.",
  "'दूध पीओगे तो नींद आएगी' — '-ithe/-te' = अगर/तो।");
add("Konchem ruchi chudu", [["Konchem","a little"],["ruchi","taste"],["chudu","see, look"]],
  "'Ruchi chudu' = see the taste, meaning taste it. Telugu uses 'chudu' (see) for trying things: 'try chudu'.",
  "'ruchi chudu' = स्वाद देख, यानी चख। तेलुगु में चखने के लिए भी 'chudu' (देख)।");
add("UPI tho kadataanu", [["UPI","UPI"],["tho","with"],["kadataanu","I will pay"]],
  "'-tho' = with. 'Kattu' = pay, and its future is 'kadataanu'. Compare 'Card tho chellistaanu'.",
  "'UPI से भरूँगी' — '-tho' = से (साधन), 'kattu' = भरना।");
add("School bus vachindi", [["School bus","school bus"],["vach","come"],["indi","it did"]],
  "'-indi' is 'it/she did': vachindi, ayyindi. People who are not elders also take '-indi'.",
  "'-indi' = उसने/यह किया। 'vachindi' = आ गई।");
add("Saamaan teesukuni vastaanu", [["Saamaan","things"],["teesukuni","having taken"],["vastaanu","I will come"]],
  "'-kuni' = having taken (for self). 'Teesukuni vastaanu' = I'll bring. Use 'techi' (having brought) for the same.",
  "'teesukuni' = लेकर। 'teesukuni vastaanu' = लेकर आऊँगी।");
add("Naaku ishtam ledu", [["Naaku","to me"],["ishtam","liking"],["ledu","there isn't"]],
  "'Ishtam ledu' is a soft 'I don't like it'. 'Ishtam undi' says 'I like it'.",
  "'मुझे पसंद नहीं है'। 'इष्टम लेदु' = पसंद नहीं।");
add("Needalo aagudaam", [["Needa","shade"],["lo","in"],["aagu","wait"],["daam","let's"]],
  "'Needa' is shade and also shadow. '-daam' gives 'let's': aagudaam, kurchundaam.",
  "'छाँव में रुकते हैं' — 'needa' = छाँव/परछाईं।");
add("Mood off ga undi", [["Mood","mood"],["off","off"],["ga","in a way"],["undi","is"]],
  "English feeling words work with 'ga undi' too: 'mood off ga undi', 'tension ga undi'.",
  "अंग्रेज़ी शब्द भी 'गा उंदि' के साथ आते हैं: 'मूड ऑफ गा उंदि'।");
add("Noppi unte cheppu", [["Noppi","pain"],["unte","if there is"],["cheppu","tell"]],
  "'Unte' (if there is) comes from 'undi' with '-te'. Use 'X unte' for any condition: 'Time unte raa' (come if you have time).",
  "'दर्द हो तो बताओ' — 'unte' = हो तो, 'undi' का '-te' रूप।");
add("Uppu sarigga undaa?", [["Uppu","salt"],["sarigga","properly, right"],["undaa?","is it?"]],
  "'-aa?' at the end makes a question: 'undaa?' (is it?), 'nijamaa?' (really?). Add 'sarigga' to ask if something is right.",
  "अंत में '-aa?' = सवाल: 'undaa?' = क्या है? 'sarigga' = ठीक से।");
add("QR code scan cheyyandi", [["QR","QR"],["code","code"],["scan","scan"],["cheyy","do"],["andi","polite ending"]],
  "'___ cheyyandi' works with any English word: scan cheyyandi, call cheyyandi.",
  "'QR कोड स्कैन कीजिए' — अंग्रेज़ी शब्द + 'cheyyandi'।");
add("Paalu taagu", [["Paalu","milk"],["taagu","drink"]],
  "'taagu' is drink: neellu taagu, kaapi taagu. 'Tinu' is eat.",
  "'taagu' = पियो। 'paalu' = दूध।");
add("Room khaaleega undaa?", [["Room","room"],["khaalee","empty"],["ga","-ly"],["und","is"],["aa","question"]],
  "'Khaalee' = empty or free. '-ga' + 'undaa?' = is it available? Use it for seats, tables, rooms.",
  "'khaalee' = ख़ाली। 'khaaleega undaa?' = ख़ाली है क्या? कमरे, सीट, टेबल के लिए।");
add("Nenu ala anukoledu", [["Nenu","I"],["ala","like that"],["anuko","think"],["ledu","did not"]],
  "'Anukovadam' is 'to think'. With '-ledu' it means 'I didn't think'.",
  "'मैंने ऐसा नहीं सोचा'। 'अनुको' = सोचना।");
add("Pilli paalu taagindi", [["Pilli","cat"],["paalu","milk"],["taag","drink"],["indi","it did"]],
  "'Taagu' = drink (water, milk, tea). Never use it for 'eat'. The ending '-indi' is for things and animals.",
  "'बिल्ली ने दूध पी लिया' — 'taagu' = पीना।");
add("Naaku konchem alasata ga undi", [["Naaku","to me"],["konchem","a little"],["alasata","tiredness"],["ga","in a way"],["undi","is"]],
  "'Konchem' (a little) softens any feeling: 'konchem bhayam', 'konchem kopam'.",
  "'कोंचेम' = थोड़ा। यह किसी भी भावना को हल्का करता है।");
add("Naa chermam podiga undi", [["Naa","my"],["chermam","skin"],["podi","dry"],["ga undi","is"]],
  "Adjectives like 'podi' (dry) take 'ga undi' to say how something is. Swap in 'chermam' with 'juttu' (hair) or 'gontu' (throat) to describe other dry things.",
  "'मेरी त्वचा रूखी है' — 'podi' = सूखा, 'ga undi' = है।");
add("Inka uppu kaavaala?", [["Inka","more, still"],["uppu","salt"],["kaavaala?","is it needed?"]],
  "'Kaavaala?' = is it needed? It asks whether something should be added. Pair it with 'inka' for 'more'.",
  "'kaavaala?' = चाहिए क्या? 'inka' = और। 'inka uppu kaavaala?' = और नमक चाहिए?");
add("Cash ledu, UPI undi", [["Cash","cash"],["ledu","is not"],["UPI","UPI"],["undi","is"]],
  "'Ledu' = is not there; 'undi' = is there. A common pair.",
  "'कैश नहीं है, UPI है' — 'ledu' = नहीं है, 'undi' = है।");
add("Pallu tomuko", [["Pallu","teeth"],["tomu","scrub"],["ko","for yourself"]],
  "'-ko' = for yourself. Self-care actions use '-ko': pallu tomuko, thala duvvuko.",
  "'-ko' = अपने लिए। 'pallu tomuko' = दाँत माँजो।");
add("Oka room kaavali", [["Oka","one / a"],["room","room"],["kaavali","wanted"]],
  "'Oka' means 'one' or 'a'. 'Rendu' = two. 'Oka room kaavali' is the basic request frame for rooms, tickets or help.",
  "'oka' = एक। 'oka room kaavali' = एक कमरा चाहिए। 'rendu' = दो।");
add("Ala kaadu", [["Ala","like that"],["kaadu","is not"]],
  "'Kaadu' is 'is not'. 'Ala kaadu' = 'not that way'. 'Ila' = 'like this'.",
  "'ऐसे नहीं'। 'अला' = वैसे, 'कादु' = नहीं।");
add("Aavu paalu istundi", [["Aavu","cow"],["paalu","milk"],["istundi","gives"]],
  "'Istundi' is 'she/it gives' and the plain 'ivvu' (give) in a habit form. Cows and animals take 'it' endings.",
  "'गाय दूध देती है' — 'istundi' = देती है।");
add("Gurthu vasthunnav", [["Gurthu","memory"],["vasthunnav","you are coming"]],
  "The remembered person is the subject: 'Nuvvu gurthu vasthunnav' (you come to memory). Add 'naaku' for 'I remember you'.",
  "जिसे याद किया जाए वह कर्ता होता है: 'तुम याद आ रही हो'।");
add("Juttu raalipotondi", [["Juttu","hair"],["raali","falling"],["potondi","is going"]],
  "'Potondi' (is going) added to a verb stem shows something going away on its own: 'raalipotondi' (falling off), 'ayipotondi' (running out). Compare 'ayipoindi' for finished.",
  "'बाल झड़ रहे हैं' — 'raali' + 'potondi' = झड़ते जा रहे हैं।");
add("Idli pindi undaa?", [["Idli","idli"],["pindi","batter, flour"],["undaa?","is there?"]],
  "'Pindi' means flour or batter. 'Undaa?' asks 'is there any?', the question form of 'undi'.",
  "'pindi' = आटा या घोल। 'undaa?' = क्या है? 'undi' का सवाल वाला रूप।");
add("Payment ayyindi", [["Payment","payment"],["ayyindi","happened"]],
  "'Ayyindi' = it is done. Works for 'pani ayyindi', 'bill ayyindi'.",
  "'पेमेंट हो गया' — 'ayyindi' = हो गया।");
add("Chethulu kadukko", [["Chethulu","hands"],["kadu","wash"],["kko","for yourself"]],
  "'kadugu' + '-ko' joins to 'kadukko' with a doubled k. Reflexive '-ko' is used for washing, bathing and combing.",
  "'-ko' जुड़ने से 'kadukko' बनता है, यानी हाथ धो लो।");
add("Rendu raatrulaku room kaavali", [["Rendu","two"],["raatrula","nights'"],["ku","for"],["room","room"],["kaavali","need"]],
  "'-ku' means 'for' with time: 'raatrulaku' (for nights), 'rendu rojulaku' (for two days). The plural 'raatri' → 'raatrulu'.",
  "'-ku' = के लिए। 'raatrulaku' = रातों के लिए। 'raatri' → 'raatrulu' (बहुवचन)।");
add("Ila cheyyi", [["Ila","like this"],["cheyyi","do"]],
  "'Ila' is 'this way' and 'ala' is 'that way'. They partner with any verb.",
  "'ऐसे करो'। 'इला' = ऐसे, 'अला' = वैसे।");
add("Chiluka maatladutondi", [["Chiluka","parrot"],["maatlad","speak"],["utondi","is (doing)"]],
  "'Maatlaadu' = speak and 'maata' is a word. 'Chiluka palukulu' (parrot's words) is a Telugu saying for repeating.",
  "'तोता बोल रहा है' — 'maatlaadu' = बोलना।");
add("Aa roju gurthu vasthundi", [["Aa","that"],["roju","day"],["gurthu","memory"],["vasthundi","comes"]],
  "'Aa' means 'that' (far), and 'ee' means 'this' (near). Use 'aa roju' for a day in the past.",
  "'आ' = वह (दूर), 'ई' = यह (पास)। 'आ रोजु' = उस दिन।");
add("Juttuki nune raasuko", [["Juttu","hair"],["ki","to"],["nune","oil"],["raasuko","apply (for yourself, casual)"]],
  "'-ko' is the casual form of '-kondi', so 'raasuko' is for friends and kids, and 'raasukondi' is for elders. Both mean doing it for yourself.",
  "'बालों में तेल लगा लो' — '-ko' अनौपचारिक है और '-kondi' आदरपूर्वक।");
add("Pulihora chesaanu", [["Pulihora","tamarind rice"],["ches","made (stem)"],["aanu","I (past)"]],
  "'Puli' means sour, so 'pulihora' is sour rice. Many Telugu dishes explain themselves like this: 'perugannam' is curd rice.",
  "'puli' = खट्टा, इसलिए 'pulihora' = खट्टा चावल। 'perugannam' = दही-चावल, नाम में ही अर्थ है।");
add("Receipt ivvandi", [["Receipt","receipt"],["ivv","give"],["andi","polite ending"]],
  "Frame: 'item + ivvandi'. Works for 'bill ivvandi', 'card ivvandi'.",
  "'रसीद दीजिए' — 'ivvandi' = दीजिए।");
add("Jada vesta, raa", [["Jada","braid"],["vesta","I will put"],["raa","come"]],
  "'jada veyyi' = braid. 'vesta' = I will do (woman speaking).",
  "'jada' = चोटी, 'vesta' = मैं करूँगी। यानी चोटी बना दूँगी।");
add("Breakfast untundaa?", [["Breakfast","breakfast"],["untund","will be"],["aa","question"]],
  "'Untundi' = will be / usually is. It asks about regular offerings: 'breakfast untundaa?' = is breakfast there?",
  "'untundi' = होता है/होगा। 'breakfast untundaa?' = नाश्ता मिलता है क्या?");
add("Alaa cheyyaku", [["Alaa","like that"],["cheyy","do"],["aku","don't"]],
  "'-aku' is a casual 'don't'. Use 'bhayapadaku' or 'marchipoku' the same way.",
  "'ऐसा मत करो'। '-अकु' = मत।");
add("Nemali dance chestondi", [["Nemali","peacock"],["dance","dance"],["ches","do"],["tondi","is (doing)"]],
  "'Dance cheyyi', 'walk cheyyi', 'work cheyyi': English noun + 'cheyyi' makes most modern verbs.",
  "'मोर नाच रहा है' — अंग्रेज़ी शब्द + 'cheyyi' से क्रिया बनती है।");
add("Naaku chaala hayiga undi", [["Naaku","to me"],["chaala","very"],["hayi","comfort"],["ga","in a way"],["undi","is"]],
  "'Hayi' means comfort and 'hayiga' means comfortably. Use it for a nice seat or a cool breeze.",
  "'हायि' = आराम, 'हायिगा' = आराम से।");
add("Roju rendu litres neellu tagu", [["Roju","daily"],["rendu","two"],["litres","litres"],["neellu","water"],["tagu","drink"]],
  "A number goes straight before the unit word with no 'of': 'rendu litres' (two litres), 'moodu glasses' (three glasses). Then the thing being measured follows.",
  "'रोज़ दो लीटर पानी पीओ' — संख्या सीधे इकाई से पहले आती है।");
add("Payasam chesaanu", [["Payasam","payasam, sweet pudding"],["ches","made (stem)"],["aanu","I (past)"]],
  "'Chesaanu' goes after any dish name. Keep this pattern for festival sweets: 'bobbatlu chesaanu', 'laddu chesaanu'.",
  "किसी भी व्यंजन के बाद 'chesaanu' लगाएँ: 'laddu chesaanu' = मैंने लड्डू बनाए।");
add("Migilina dabbulu ivvandi", [["Migil","remain"],["ina","that (adjective)"],["dabbulu","money"],["ivv","give"],["andi","polite ending"]],
  "'-ina' turns a verb into an adjective: migilina = that remained, vachchina = that came.",
  "'बचे हुए पैसे दीजिए' — '-ina' = हुआ (विशेषण)।");
add("Buddhiga undu", [["Buddhi","sense"],["ga","-ly"],["undu","be"]],
  "'-ga' makes a manner word: buddhiga (obediently), nemmadiga (slowly).",
  "'buddhiga' = समझदारी से। 'undu' = रहो।");
add("Checkout eppudu?", [["Checkout","checkout"],["eppudu","when"]],
  "'Eppudu' = when. 'X eppudu?' works for 'train eppudu?', 'meeting eppudu?', 'exam eppudu?'.",
  "'eppudu' = कब। 'X eppudu?' = X कब है? ट्रेन, मीटिंग, परीक्षा सबके लिए।");
add("Alaa cheyyakandi", [["Alaa","like that"],["cheyy","do"],["akandi","please don't"]],
  "'-akandi' is the polite 'don't', and '-aku' is casual. Use '-akandi' for elders.",
  "'कृपया ऐसा मत कीजिए'। '-अकंडी' = मत कीजिए (आदर)।");
add("Pichukalu ginjalu tintunnayi", [["Pichukalu","sparrows"],["ginjalu","seeds / grains"],["tin","eat"],["tunnayi","they are doing"]],
  "'Tinu' = eat. '-tunnayi' after a root is the plural 'are doing': tin-tunnayi.",
  "'गौरैया दाने खा रही हैं' — 'tinu' = खाना।");
add("Nenu chaala excited ga unnaanu", [["Nenu","I"],["chaala","very"],["excited","excited"],["ga","in a way"],["unnaanu","am"]],
  "'Unnaanu' means 'I am', 'unnav' means 'you are', and 'unnaadu' means 'he is'.",
  "'उन्नानु' = मैं हूँ, 'उन्नाव' = तुम हो, 'उन्नाडु' = वह है।");
add("Daaham vestondi", [["Daaham","thirst"],["vestondi","is coming over (me)"]],
  "'Vestondi' is used for thirst and for sweat or cold, as in 'chali vestondi' (feeling cold). The feeling comes over you, so the person needs no word here.",
  "'प्यास लग रही है' — 'daaham vestondi' = प्यास लग रही है (प्यास लगना)।");
add("Rasam annam tinaalani undi", [["Rasam","rasam"],["annam","rice"],["tin","eat (stem)"],["aalani undi","I feel like"]],
  "'Rasam annam' is the pair 'rasam and rice'. '-aalani undi' is 'I feel like', used for any craving.",
  "'rasam annam' = रसम-चावल। '-aalani undi' = ...ने का मन है, किसी भी तलब के लिए।");
add("Lekka sarigga undaa?", [["Lekka","calculation"],["sarigga","properly"],["undaa","is it?"]],
  "'Sarigga' = properly. '-ga' makes it an adverb. 'Undaa?' asks 'is it?'.",
  "'हिसाब सही है क्या?' — 'lekka' = हिसाब, 'sarigga' = सही से।");
add("Key ivvandi", [["Key","key"],["ivv","give"],["andi","please"]],
  "'Ivvu' (give) + '-andi' = 'please give'. The casual form is 'ivvu'. It's also used for requests like 'pen ivvu'.",
  "'ivvu' (दो) + '-andi' = दीजिए। अनौपचारिक 'ivvu' = दो।");
add("Marchipoku", [["Marchipo","forget"],["ku","don't"]],
  "'Marchipo' is 'forget', and '-ku' makes 'don't'. 'Marchipoyaanu' means 'I forgot'.",
  "'भूलना मत'। 'मर्चिपो' = भूल जाना।");
add("Pakshulaku neellu pettu", [["Pakshula","birds'"],["ku","for"],["neellu","water"],["pettu","put"]],
  "'Pakshi' = bird, plural 'pakshulu'. '-ku' for the receiver: pakshulaku, pillalaku, mokkalaku.",
  "'पक्षियों के लिए पानी रखो' — '-ku' = 'के लिए/को'।");
add("Naaku nidra raavatledu", [["Naaku","to me"],["nidra","sleep"],["raava","come"],["tledu","is not"]],
  "'-tledu' means 'is not happening right now', such as 'raavatledu' (not coming) or 'cheyyatledu'.",
  "'-ट्लेदु' = 'अभी नहीं हो रहा'। 'रावट्लेदु' = 'आ नहीं रही'।");
add("Naaku aakali ledu", [["Naaku","to me"],["aakali","hunger"],["ledu","is not there"]],
  "'Ledu' means 'there is not', so 'Naaku X ledu' is 'I have no X': 'Naaku time ledu', 'Naaku aakali ledu'. It is the opposite of 'Naaku X undi'.",
  "'मुझे भूख नहीं है' — 'ledu' = नहीं है। 'naaku ... ledu' = मेरे पास/मुझे ... नहीं है।");
add("Pesarattu vesthaanu", [["Pesarattu","green gram dosa"],["ves","make, put (stem)"],["thaanu","I will"]],
  "Pesarattu is made like a dosa, so it takes 'veyyi' too. '-thaanu' = I will, the same as '-taanu'.",
  "पेसरट्टू भी डोसे जैसा बनता है, इसलिए 'veyyi'। '-thaanu' = मैं करूँगी।");
add("Ee nela kharchu ekkuva ayyindi", [["Ee","this"],["nela","month"],["kharchu","expense"],["ekkuva","more"],["ayyindi","became"]],
  "'Ayyindi' = became. 'Ekkuva ayyindi' = it went up. Compare 'takkuva ayyindi'.",
  "'इस महीने ख़र्च ज़्यादा हो गया' — 'ayyindi' = हो गया।");
add("WiFi password enti?", [["WiFi","WiFi"],["password","password"],["enti","what is it"]],
  "'Enti?' = what is it? 'X enti?' asks for any name or detail: 'peru enti?', 'number enti?'.",
  "'enti?' = क्या है? 'X enti?' = X क्या है? नाम, नंबर, पासवर्ड सबके लिए।");
add("Pothe poniyyi", [["Pothe","if it goes"],["poniyyi","let it go"]],
  "'Poniyyi' means 'let it go'. Add '-niyyi' to a verb root to mean 'let it happen'.",
  "'जाने दो'। 'पोनिय्यि' = जाने दो।");
add("Enugu chaala pedda ga undi", [["Enugu","elephant"],["chaala","very"],["pedda","big"],["ga","-ly"],["undi","is"]],
  "'Chaala' (very) goes before the adjective. 'Pedda' is big and 'chinna' is small.",
  "'हाथी बहुत बड़ा है' — 'chaala' = बहुत।");
add("Naaku intlo undaalani undi", [["Naaku","to me"],["intlo","in the house"],["und","stay"],["aalani undi","feel like"]],
  "'-aalani undi' means 'I feel like doing', as in 'Em tinaalani undi?'. Put the verb stem before it.",
  "'-आलनि उंदि' = 'करने का मन है'। क्रिया का मूल रूप पहले आता है।");
add("Nirasam ga undi", [["Nirasam","weakness"],["ga undi","is"]],
  "'Nirasam' and 'alasata' both describe low energy. You can name feelings by putting any such word before 'ga undi'.",
  "'कमज़ोरी लग रही है' — 'nirasam' = कमज़ोरी। 'ga undi' = लग रही है।");
add("Vantintlo sahayam cheyyana?", [["Vanti","kitchen (vanta + inti)"],["ntlo","in"],["sahayam","help"],["cheyyana?","shall I do?"]],
  "'Vantinti' is kitchen, from 'vanta' (cooking) and 'inti' (house). After a word, 'intlo' is often shortened to 'ntlo', so 'vantintlo' = in the kitchen.",
  "'vantinti' = रसोई, 'vanta' (पकाना) + 'inti' (घर)। बोलचाल में 'intlo' का 'ntlo' हो जाता है: 'vantintlo' = रसोई में। 'sahayam cheyyana?' = क्या मदद करूँ?");
add("Dabbulu daachukovaali", [["Dabbulu","money"],["daachu","save/keep"],["kovaali","should (for self)"]],
  "'-kovaali' = should do for oneself. Compare '-kondi'.",
  "'पैसे बचाने चाहिए' — '-kovaali' = अपने लिए करना चाहिए।");
add("Papa nidra poyindi", [["Papa","baby girl"],["nidra","sleep"],["poyindi","went"]],
  "'nidra poyindi' = fell asleep. 'poyindi' (went) is also used for 'ran out'.",
  "'nidra poyindi' = सो गई। 'poyindi' = चली गई।");
add("Room lo neellu levu", [["Room","room"],["lo","in"],["neellu","water"],["levu","there are none"]],
  "'Ledu' is for one thing, 'levu' for several. 'Neellu' is plural, so 'neellu levu'. 'Lights levu' works too.",
  "'ledu' = एक के लिए नहीं है, 'levu' = कई के लिए। 'neellu' बहुवचन है, इसलिए 'levu'।");
add("Oppukuntunnaanu", [["Oppu","agreement"],["kuntunnaanu","I am doing for myself"]],
  "'-tunnaanu' means 'I am doing now'. It's also in 'veltunnaanu'.",
  "'मैं मान रही हूँ'। '-तुन्नानु' = रहा हूँ।");
add("Kothulu chettu ekkutunnayi", [["Kothulu","monkeys"],["chettu","tree"],["ekku","climb"],["tunnayi","they are doing"]],
  "'Ekku' means climb, get on: bus ekku, chettu ekku. No 'on' word needed; the object stands alone.",
  "'बंदर पेड़ पर चढ़ रहे हैं' — 'ekku' = चढ़ना।");
add("Naaku pani cheyyalani ledu", [["Naaku","to me"],["pani","work"],["cheyy","do"],["alani ledu","don't feel like"]],
  "'-alani ledu' is the opposite of '-aalani undi'. It means 'I don't feel like doing it'.",
  "'-अलनि लेदु' = 'करने का मन नहीं'। यह '-आलनि उंदि' का उल्टा है।");
add("Alasata ga undi", [["Alasata","tiredness"],["ga undi","is"]],
  "'Alasata' is tiredness after effort, and it follows the 'X ga undi' mould. Add 'chaala' (very) in front to make it stronger.",
  "'थकान लग रही है' — 'alasata' = थकान।");
add("Vantintlo sahayam cheyyi", [["Vanti","kitchen"],["ntlo","in"],["sahayam","help"],["cheyyi","do"]],
  "'Cheyyi' is the casual command 'do'. Many nouns pair with it: 'sahayam cheyyi', 'pani cheyyi'. Polite is 'cheyyandi'.",
  "'cheyyi' = कर (अनौपचारिक)। 'sahayam cheyyi' = मदद कर। आदर से 'cheyyandi'।");
add("Dabbulu ekkada pettaav?", [["Dabbulu","money"],["ekkada","where"],["pettaav","did you put"]],
  "'-aav' = you did (casual). 'Pettaav' = you put. Polite: 'pettaaru'.",
  "'पैसे कहाँ रखे?' — '-aav' = तुमने किया, '-aaru' = आपने।");
add("Babu edustunnadu", [["Babu","baby boy"],["edus","cry"],["tunnadu","he is doing"]],
  "'-tunnadu' = he is doing. '-tunnaanu' = I am. The endings stay the same across verbs.",
  "'-tunnadu' = वह कर रहा है। 'babu' = बच्चा।");
add("Vedi neellu raavatledu", [["Vedi","hot"],["neellu","water"],["raav","come"],["atledu","is not now"]],
  "'-atledu' = not happening right now. 'Raav' = come. Use it for any appliance: 'AC pani cheyyatledu'.",
  "'-atledu' = अभी नहीं हो रहा। 'raavatledu' = नहीं आ रहा। 'vedi neellu' = गरम पानी।");
add("Nenu cheyyanaa?", [["Nenu","I"],["cheyya","do"],["naa?","shall I?"]],
  "'-naa?' after the root means 'shall I ...?'. Use it with any verb: 'raanaa?', 'veyyanaa?'.",
  "'क्या मैं करूँ?'। '-ना?' = 'क्या मैं ...?'।");
add("Ee kukka pilla muddugaa undi", [["Ee","this"],["kukka","dog"],["pilla","child / young one"],["muddu","cuteness"],["gaa","-ly"],["undi","is"]],
  "'Pilla' is a young one: kukka-pilla (puppy), pilli-pilla (kitten). 'Muddu' means cute or darling.",
  "'यह पिल्ला प्यारा है' — 'pilla' = बच्चा, 'muddu' = प्यारा।");
add("Naaku gaabaraa ga undi", [["Naaku","to me"],["gaabaraa","flustered"],["ga","in a way"],["undi","is"]],
  "'Gaabaraa' is the same word as Hindi 'ghabrahat'. Telugu adds 'ga undi' to say how you feel.",
  "'गाबरा' हिंदी 'घबराहट' जैसा है। 'गा उंदि' से बताते हैं कि कैसा लग रहा है।");
add("Kasepu kunuku teeddaam", [["Kasepu","for a while"],["kunuku","nap"],["teeddaam","let's take"]],
  "'Teeyyi' is take or pull, and '-daam' makes 'teeddaam' (let's take). 'Kunuku teeyyu' is the idiom for a quick nap.",
  "'थोड़ी देर झपकी ले लें' — 'kunuku teeyyu' = झपकी लेना।");
add("Fridge lo perugu ledu", [["Fridge","fridge"],["lo","in"],["perugu","curd"],["ledu","there is not"]],
  "'Ledu' after a noun means 'there isn't any'. It is the opposite of 'undi'. Use it for any shortage: 'uppu ledu', 'paalu ledu'.",
  "संज्ञा के बाद 'ledu' = नहीं है, 'undi' का उलटा। हर कमी के लिए: 'uppu ledu'।");
add("Balance entha undi?", [["Balance","balance"],["entha","how much"],["undi","is there"]],
  "'Entha undi?' = how much is there? Works for 'petrol entha undi?'.",
  "'बैलेंस कितना है?' — 'entha undi' = कितना है?");
add("Papanu ettuko", [["Papa","baby"],["nu","(object)"],["ettu","lift"],["ko","for yourself"]],
  "'-nu' marks an object after a word ending in 'a'. 'ettuko' = pick up (to yourself).",
  "'-nu' कर्म चिन्ह है। 'ettuko' = उठा लो।");
add("AC pani cheyyatledu", [["AC","AC"],["pani","work"],["cheyy","do"],["atledu","is not doing"]],
  "'Pani cheyyatledu' = isn't working (literally 'isn't doing work'). 'Pani' is both 'work' and 'task'.",
  "'pani cheyyatledu' = काम नहीं कर रहा। 'pani' = काम।");
add("Nenu raanaa?", [["Nenu","I"],["raa","come"],["naa?","shall I?"]],
  "Same '-naa?' for offering: 'raanaa?' (shall I come?). Use 'veltaanaa?' for 'shall I go?'.",
  "'क्या मैं आऊँ?'। '-ना?' प्रस्ताव के लिए है।");
add("Akkada paamu undi", [["Akkada","there"],["paamu","snake"],["undi","there is"]],
  "'Ikkada' = here, 'akkada' = there, 'ekkada' = where. One vowel changes the meaning.",
  "'वहाँ साँप है' — ikkada, akkada, ekkada = यहाँ, वहाँ, कहाँ।");
add("Raatri tondaraga padukondi", [["Raatri","tonight"],["tondaraga","early"],["padukondi","please lie down"]],
  "'Tondara' means quick or early, and '-ga' makes it an adverb: 'tondaraga' (early, quickly). Use 'tondaraga raa' to say 'come quickly'.",
  "'आज रात जल्दी सो जाइए' — 'tondaraga' = जल्दी।");
add("Fridge lo pettu", [["Fridge","fridge"],["lo","in"],["pettu","put, keep"]],
  "'Pettu' = put or keep. '-lo' names the place it goes. Together they cover 'bag lo pettu' (put it in the bag) too.",
  "'pettu' = रख; '-lo' जगह बताता है। 'bag lo pettu' = बैग में रख।");
add("Bank lo pani undi", [["Bank","bank"],["lo","in"],["pani","work"],["undi","is"]],
  "'___ lo pani undi' = I have work at ___. Works for office, hospital.",
  "'बैंक में काम है' — 'pani undi' = काम है।");
add("Jola paata paadu", [["Jola","lullaby"],["paata","song"],["paadu","sing"]],
  "'paadu' = sing. 'Paata' = song. 'paata paadu' appears in many requests.",
  "'jola paata' = लोरी, 'paadu' = गाओ।");
add("Inko towel kaavali", [["Inko","another"],["towel","towel"],["kaavali","need"]],
  "'Inko' (or 'inkoka') = another. 'Inko cup', 'inko chair'. Add 'kaavali' to ask for it.",
  "'inko' = एक और। 'inko towel kaavali' = एक और तौलिया चाहिए।");
add("Nenu techchi istaanu", [["Nenu","I"],["techchi","having brought"],["istaanu","will give"]],
  "'Techchi' (having brought) plus 'istaanu' (I'll give) is a handy pair for serving.",
  "'मैं लाकर दूँगी'। 'तेच्चि' = लाकर।");
add("Aa pakshi peru enti?", [["Aa","that"],["pakshi","bird"],["peru","name"],["enti","what is"]],
  "'Peru' = name: nee peru, aa pakshi peru. The thing named goes first, then 'peru'.",
  "'उस पक्षी का नाम क्या है?' — 'peru' = नाम।");
add("Nee meeda naaku kopam ledu", [["Nee","you"],["meeda","on, towards"],["naaku","to me"],["kopam","anger"],["ledu","is not"]],
  "'Meeda' means 'on'. Before a person's name it shows who the feeling is for: 'nee meeda prema'.",
  "'मीदा' = 'पर'। भावना किस पर है यह बताने के लिए इस्तेमाल होता है।");
add("Udayam tondaraga lechaanu", [["Udayam","morning"],["tondaraga","early"],["lech","get up"],["aanu","I did"]],
  "'-aanu' after a verb root gives 'I did it' (past): 'lechaanu' (I got up), 'vachaanu' (I came). The polite and casual forms differ only in the person.",
  "'मैं सुबह जल्दी उठ गई' — '-aanu' = मैंने किया (भूतकाल)।");
add("Fridge lo em unnayi?", [["Fridge","fridge"],["lo","in"],["em","what"],["unnayi?","are there?"]],
  "'Em unnayi?' asks 'what things are there?' with plural 'unnayi'. For one item use 'em undi?'.",
  "'em unnayi?' = क्या-क्या हैं? बहुवचन। एक चीज़ के लिए 'em undi?'।");
add("ATM ekkada undi?", [["ATM","ATM"],["ekkada","where"],["undi","is"]],
  "'___ ekkada undi?' = where is ___? Works for any place.",
  "'ATM कहाँ है?' — 'ekkada undi' = कहाँ है?");
add("Pillalu aadukuntunnaaru", [["Pillalu","children"],["aadu","play"],["kuntunnaaru","are doing"]],
  "'-kuntunnaaru' = they are doing (for themselves). 'aadu' = play.",
  "'-kuntunnaaru' = वे कर रहे हैं। 'pillalu' = बच्चे।");
add("Room maarchandi", [["Room","room"],["maarch","change"],["andi","please"]],
  "'Maarchu' = change or swap. '-andi' = polite command. Use it for 'seat maarchandi', 'plan maarchandi'.",
  "'maarchu' = बदलना। '-andi' = कृपया। 'room maarchandi' = कमरा बदल दीजिए।");
add("Meeku emaina kaavalaa?", [["Meeku","to you (polite)"],["emaina","anything"],["kaavalaa?","is it wanted?"]],
  "'-aina' means 'any': 'emaina', 'evaraina', 'ekkadaina'. Add it to a question word to broaden it.",
  "'आपको कुछ चाहिए?'। '-ऐना' = कोई भी।");
add("Thotaki veldaam", [["Thota","garden"],["ki","to"],["vel","go"],["daam","let's"]],
  "'-ki' after a place means 'to': thotaki, gudiki, intiki. Words ending in -a often take '-ki' straight on.",
  "'बग़ीचे चलते हैं' — '-ki' = को/में जाना।");
add("Nuvvu naa pranam", [["Nuvvu","you"],["naa","my"],["pranam","life"]],
  "'Pranam' means life or breath. The same 'noun + noun' pattern gives 'Nuvvu naa lokam'.",
  "'प्राणम' = जीवन। 'नुव्वु ना प्राणम' = 'तुम मेरी जान हो'।");
add("Ninna chaala nadichaanu", [["Ninna","yesterday"],["chaala","a lot"],["nadich","walk"],["aanu","I did"]],
  "'Nadavu' (walk) turns into 'nadich-' before the past ending, so 'nadichaanu' means 'I walked'. Add -aanu to other roots too, like lech- for lechaanu (I got up).",
  "'मैं कल बहुत चली' — 'nadichaanu' = मैं चली।");
add("Perugu ayipoindi", [["Perugu","curd"],["ayipoindi","got finished"]],
  "'Ayipoindi' = got used up or finished. It is the same 'ayipoindi' as in 'Pani ayipoindi' (work is done). Swap the noun.",
  "'ayipoindi' = ख़त्म हो गया, जैसे 'Pani ayipoindi' में। संज्ञा बदलकर इस्तेमाल करें।");
add("ATM nunchi dabbulu teesukovaali", [["ATM","ATM"],["nunchi","from"],["dabbulu","money"],["teesuko","take"],["vaali","must"]],
  "'-nunchi' = from. 'Teesuko-' = take for yourself.",
  "'ATM से पैसे निकालने हैं' — '-nunchi' = से।");
add("Pillalu nidra poyaaru", [["Pillalu","children"],["nidra","sleep"],["poyaaru","went"]],
  "'-aaru' is the plural past. 'poyaaru' = they went.",
  "'-aaru' = उन्होंने/वे किया। 'poyaaru' = चले गए।");
add("Early check-in avutundaa?", [["Early","early"],["check-in","check-in"],["avutund","will it be possible"],["aa","question"]],
  "'Avutundaa?' asks 'is it possible / will it work?'. 'Avutundi' = it becomes. Use for permission: 'ippudu avutundaa?'.",
  "'avutundaa?' = हो सकेगा क्या? अनुमति या संभावना पूछने के लिए।");
add("Inkonchem veyyanaa?", [["Inkonchem","a little more"],["veyya","put, serve"],["naa?","shall I?"]],
  "'Veyyi' is also 'serve' for food, and '-naa?' offers. Together they are used at every table.",
  "'थोड़ा और परोसूँ?'। 'वेय्यि' = परोसना भी।");
add("Bhogi mantalu vesaam", [["Bhogi","Bhogi"],["mantalu","bonfires"],["ves","put / light"],["aam","we did"]],
  "'Veyyi' (put) is used for lighting a fire, drawing rangoli and switching on a light. 'Ves-aam' is we did.",
  "'हमने भोगी की आग जलाई' — 'veyyi' = डालना/जलाना।");
add("Nuvvu lekunda undalenu", [["Nuvvu","you"],["lekunda","without"],["und","stay"],["alenu","I cannot"]],
  "'-alenu' means 'I cannot', and 'lekunda' means 'without'. Remember 'cheyyagalav' for 'you can'.",
  "'-अलेनु' = 'मैं नहीं कर सकती'। 'लेकुंडा' = 'बिना'।");
add("Roju padi nimishaalu nadavandi", [["Roju","daily"],["padi","ten"],["nimishaalu","minutes"],["nadavandi","please walk"]],
  "'Padi' is ten. In compounds Telugu keeps the number before the unit: 'padi nimishaalu' (ten minutes), 'padi rupaayalu' (ten rupees).",
  "'रोज़ दस मिनट चलिए' — 'padi' = दस।");
add("Paalu ayipoyaayi", [["Paalu","milk"],["ayipoyaayi","got finished (plural)"]],
  "'Ayipoyaayi' is the plural of 'ayipoindi', for words like 'paalu' that end in plural '-lu'. Match the verb to the noun's number.",
  "'ayipoyaayi' = 'ayipoindi' का बहुवचन, 'paalu' जैसे '-lu' वाले शब्दों के लिए।");
add("Account lo dabbulu veyyali", [["Account","account"],["lo","in"],["dabbulu","money"],["veyy","put"],["ali","must"]],
  "'Veyy-' = put, drop in or add, so it works for depositing money and for adding salt. '-ali' on a verb root = must or need to: veyyali, cheyyali, vellaali.",
  "'खाते में पैसे डालने हैं' — 'veyy' = डालना। '-ali' = करना है/चाहिए।");
add("Homework ayyaaka aadukovachu", [["Homework","homework"],["ayyaaka","after"],["aadu","play"],["ko","for yourself"],["vachu","may"]],
  "'-vachu' = may/can: aadukovachu, tinavachu. '-aaka' = after.",
  "'-vachu' = सकते हो। '-aaka' = के बाद।");
add("Taxi pilavandi", [["Taxi","taxi"],["pilav","call"],["andi","please"]],
  "'Pilavandi' is the polite 'please call'. The casual is 'pilu'. Both work for people and vehicles.",
  "'pilu' = बुलाना। 'pilavandi' = बुलाइए। अनौपचारिक 'pilu'।");
add("Konchem teesuko", [["Konchem","a little"],["teesuko","take for yourself"]],
  "'Teesuko' is the casual command to take for yourself. The polite form is 'teesukondi'.",
  "'थोड़ा ले लो'। 'तीसुको' = ले लो।");
add("Muggu veyyi", [["Muggu","rangoli"],["veyyi","put / draw"]],
  "The rangoli is 'muggu', and it is 'put' (veyyi) not 'made'. The same verb works for 'light veyyi'.",
  "'रंगोली बनाओ' — 'muggu' = रंगोली, 'veyyi' = बनाना/डालना।");
add("Nuvvu naa kosam enno chesav", [["Nuvvu","you"],["naa","my"],["kosam","for"],["enno","so many"],["ches","do"],["av","you did"]],
  "'Enno' means 'so many'. 'Kosam' marks the person you did it for.",
  "'एन्नो' = 'कितने सारे'। 'कोसम' = 'के लिए'।");
add("Udayam yoga chesthaanu", [["Udayam","morning"],["yoga","yoga"],["chesthaanu","I will do"]],
  "'-thaanu' is the 'I will' ending. 'Chesthaanu' is 'I will do', 'vasthaanu' is 'I will come'. It is also how Telugu speakers promise something.",
  "'सुबह योग करूँगी' — '-thaanu' = मैं करूँगी (भविष्य)।");
add("Biyyam ayipoindi", [["Biyyam","raw rice"],["ayipoindi","got finished"]],
  "Singular uncountable stuff like 'biyyam' uses 'ayipoindi'. Plural things like 'kooragaayalu' use 'ayipoyaayi'.",
  "एकवचन चीज़ें जैसे 'biyyam' के साथ 'ayipoindi'; बहुवचन के साथ 'ayipoyaayi'।");
add("Form nimpandi", [["Form","form"],["nimp","fill"],["andi","polite ending"]],
  "'Nimpu' = fill (a form, a glass, a tank). Drop the final -u and add '-andi' for a polite request: nimpandi, ivvandi, cheppandi.",
  "'फ़ॉर्म भरिए' — 'nimpu' = भरना। आदर के लिए '-u' हटाकर '-andi' जोड़ें।");
add("Chocolate ivvanu", [["Chocolate","chocolate"],["ivv","give"],["anu","I won't"]],
  "'-anu' = I won't: ivvanu, raanu. It is the negative of 'I will'.",
  "'-anu' = मैं नहीं ...ूँगी। 'ivvanu' = नहीं दूँगी।");
add("Room ki neellu pampandi", [["Room","room"],["ki","to"],["neellu","water"],["pamp","send"],["andi","please"]],
  "'Pampu' = send. '-ki' marks where it goes. 'Pampandi' is the polite command.",
  "'pampu' = भेजना। '-ki' = को। 'room ki neellu pampandi' = कमरे में पानी भिजवाइए।");
add("Naatho raa", [["Naa","my"],["tho","with"],["raa","come"]],
  "'-tho' joins 'naa' to mean 'with me'. 'Neetho' is 'with you'.",
  "'मेरे साथ आओ'। '-थो' = के साथ।");
add("Gaali patam egura veyyi", [["Gaali","wind"],["patam","kite"],["egura","up / flying"],["veyyi","put (send up)"]],
  "'Gaali patam' (wind picture) is a kite, flown with 'egura veyyi' (send it up). 'Egura' means flying upward.",
  "'पतंग उड़ाओ' — 'gaali patam' = पतंग।");
add("Nuvvu chaala allari", [["Nuvvu","you"],["chaala","very"],["allari","mischief"]],
  "A noun can describe someone straight: 'Nuvvu allari' (you are mischief). Telugu skips 'is' here.",
  "संज्ञा सीधे विशेषण का काम करती है: 'तुम शरारत हो'।");
add("Stretching chesukondi", [["Stretching","stretching"],["chesu","do"],["kondi","please (for yourself)"]],
  "'Chesukondi' is 'please do it for yourself', the same '-kondi' you saw in 'Chaduvukondi'. It works with any English word plus 'chesu'.",
  "'थोड़ी स्ट्रेचिंग कर लीजिए' — '-कोंडी' = अपने लिए कर लीजिए।");
add("Plate lo annam pettu", [["Plate","plate"],["lo","in, on"],["annam","rice"],["pettu","put, serve"]],
  "'Annam pettu' is the everyday way to serve rice, because 'pettu' means put. Say 'plate lo' for where.",
  "'annam pettu' = खाना परोसना, क्योंकि 'pettu' = रखना। 'plate lo' = थाली में।");
add("Nuvvu manchi pillavi", [["Nuvvu","you"],["manchi","good"],["pilla","girl"],["vi","you are"]],
  "'-vi' = you are (casual) when the noun ends with 'a'. 'manchi' = good.",
  "'-vi' = तुम हो। 'pilla' = बच्ची।");
add("Hotel chaala baagundi", [["Hotel","hotel"],["chaala","very"],["baagundi","is good (baagu + undi)"]],
  "'Baagundi' = 'is good' (baagu + undi). Use 'chaala' for very. Compliment anything: 'food chaala baagundi'.",
  "'baagundi' = अच्छा है। 'chaala' = बहुत। 'hotel chaala baagundi' = होटल बहुत अच्छा है।");
add("Evaraina unnaaraa?", [["Evaraina","anyone"],["unnaaraa?","are there? (polite)"]],
  "'Evaraina' means 'anyone', and '-aaraa?' is polite.",
  "'कोई है?'। 'एवरैना' = कोई भी।");
add("Ariselu chesaanu", [["Ariselu","ariselu (sweet)"],["ches","make"],["aanu","I did"]],
  "'Cheyyi' means do and make: vanta cheyyi, ariselu cheyyi. In past it becomes 'ches-aanu'.",
  "'मैंने अरिसेलु बनाए' — 'cheyyi' = करना/बनाना।");
add("Allari pilladu", [["Allari","mischief"],["pilladu","boy"]],
  "'Pilla' is a girl or child and 'pilladu' is a boy. Use 'allari pilla' for a naughty girl.",
  "'पिल्ला' = लड़की या बच्चा, 'पिल्लडु' = लड़का।");
add("Neellu tagaledu", [["Neellu","water"],["tag","drink"],["aledu","did not"]],
  "'-aledu' turns a root into 'did not': 'tagaledu' (did not drink), 'chudaledu' (did not see). Same ending as 'tinaledu'.",
  "'पानी नहीं पिया' — '-aledu' = नहीं किया।");
add("Naa glass ekkada undi?", [["Naa","my"],["glass","glass"],["ekkada","where"],["undi?","is it?"]],
  "'Naa' = my, 'nee' = your, 'maa' = our. Use them before a noun: 'naa glass', 'nee plate', 'maa intlo'.",
  "'naa' = मेरा, 'nee' = तेरा, 'maa' = हमारा। संज्ञा से पहले।");
add("Aadhaar card kaavali", [["Aadhaar","Aadhaar"],["card","card"],["kaavali","needed"]],
  "'Kaavali' = needed, wanted, and you put the thing before it: 'perugu kaavali', 'Aadhaar card kaavali'. The person who needs it takes 'naaku' (to me).",
  "'आधार कार्ड चाहिए' — 'kaavali' = चाहिए, चीज़ का नाम उससे पहले आता है।");
add("Gattiga pattuko", [["Gatti","tight"],["ga","-ly"],["pattu","hold"],["ko","for yourself"]],
  "'-ga' makes 'tightly'. 'pattuko' = hold.",
  "'gattiga' = कसकर, 'pattuko' = पकड़ लो।");
add("Ikkada tiffin dorukutundaa?", [["Ikkada","here"],["tiffin","breakfast"],["doruku","be found"],["tundaa","is it?"]],
  "'Dorukutundi' = is available / gets found. 'Tiffin' means a light breakfast or snack.",
  "'dorukutundi' = मिलता है। 'tiffin' = नाश्ता। 'ikkada tiffin dorukutundaa?' = यहाँ नाश्ता मिलता है?");
add("Nenu chestaanu", [["Nenu","I"],["chestaanu","will do"]],
  "The '-staanu' ending is 'I will'. The root stays the same for all.",
  "'मैं कर दूँगी'। '-स्तानु' = मैं करूँगी।");
add("Pongali chestaanu", [["Pongali","pongali (rice dish)"],["ches","make"],["taanu","I will"]],
  "'-taanu' = I will: ches-taanu, vel-taanu. Past is '-aanu', future is '-taanu'.",
  "'मैं पोंगली बनाऊँगी' — '-taanu' = भविष्य, '-aanu' = भूतकाल।");
add("Nuvvu naatakalu aaduthunnav", [["Nuvvu","you"],["naatakalu","dramas"],["aadu","play"],["thunnav","are doing"]],
  "Telugu 'plays' acts with 'aadu': naatakam aadu. '-thunnav' means 'you are doing'.",
  "तेलुगु में नाटक 'खेला' जाता है: 'नाटकम आडु'। '-थुन्नाव' = 'कर रहे हो'।");
add("Aarogyame mahaabhagyam", [["Aarogyam","health"],["e","only"],["mahaa","great"],["bhagyam","fortune"]],
  "'-e' on a word adds emphasis, like 'itself' or 'only'. 'Aarogyame' means 'health alone'. You can say 'Nuvve' (you alone) too.",
  "'स्वास्थ्य ही महाभाग्य है' — '-e' = ही, ज़ोर देने के लिए।");
add("Spoon ivvu", [["Spoon","spoon"],["ivvu","give"]],
  "'X ivvu' is the shortest request: item + 'ivvu'. Polite is 'X ivvandi'. Use it with any item you need.",
  "'X ivvu' = मुझे X दे। आदर से 'X ivvandi'।");
add("PIN marchipoyaanu", [["PIN","PIN"],["march","forget"],["ipoyaanu","I completely did"]],
  "'-ipoyaanu' on a root means 'I have completely done it', often with a feeling of 'oops': marchipoyaanu (I forgot), ayipoyaanu. Compare 'Marchipoyaanu' alone.",
  "'PIN भूल गई' — '-ipoyaanu' = पूरी तरह हो गया, अक्सर 'अरे!' वाले भाव में।");
add("Jaagrattaga aadu", [["Jaagratta","care"],["ga","-ly"],["aadu","play"]],
  "'jaagrattaga' = carefully; ties with the earlier 'Jaagratha'.",
  "'jaagrattaga' = सावधानी से। 'aadu' = खेलो।");
add("Office nunchi vachchesaanu", [["Office","office"],["nunchi","from"],["vachch","come"],["esaanu","I have (done)"]],
  "'-esaanu' = 'I've done it (finished)'. 'Vachchesaanu' = I've arrived. '-nunchi' marks the starting place.",
  "'-esaanu' = कर चुकी। 'vachchesaanu' = आ चुकी हूँ। '-nunchi' = से।");
add("Nenu vellavachchaa?", [["Nenu","I"],["vella","go"],["vachchaa?","is it allowed?"]],
  "'-vachchaa?' asks permission. Add it to any root: 'cheyyavachchaa?'.",
  "'क्या मैं जा सकती हूँ?'। '-वच्चा?' = सकता हूँ क्या।");
add("Kanuma roju pashuvulaku pooja", [["Kanuma","Kanuma"],["roju","day"],["pashuvula","cattle's"],["ku","to / for"],["pooja","puja"]],
  "Noun + noun + '-ku' makes a short sentence with no verb: 'cattle get puja'. Telugu often drops 'is/are'.",
  "'कनुमा के दिन पशुओं की पूजा होती है' — बिना क्रिया का वाक्य।");
add("Nuvvu navvithe chaalu", [["Nuvvu","you"],["navvi","smile"],["the","if"],["chaalu","enough"]],
  "The stem 'navvi' plus '-the' means 'if you smile'. 'Chaalu' completes the phrase: 'that's enough'.",
  "'नव्वि' + '-थे' = 'अगर हँसो'। 'चालु' = बस।");
add("Manasu prashantam ga undi", [["Manasu","mind"],["prashantam","calm"],["ga undi","is"]],
  "'Manasu' (mind) stands for how you feel inside, as in 'Manasu bagoledu'. Use 'prashantam' for calm and peaceful moods.",
  "'मन शांत है' — 'manasu' = मन, 'prashantam' = शांत।");
add("Plates kadugu", [["Plates","plates"],["kadugu","wash"]],
  "'Kadugu' is wash, whether it's rice, hands or plates. Add the thing you want washed before it.",
  "'kadugu' = धो; चाहे चावल हो, हाथ हों या थालियाँ। पहले चीज़ का नाम लगाएँ।");
add("OTP vachindi", [["OTP","OTP"],["vach","come"],["indi","it did"]],
  "'Vachindi' = came. 'Vach-' + '-indi' = it came.",
  "'OTP आ गया' — 'vachindi' = आ गया।");
add("Thala duvvuko", [["Thala","head"],["duvvu","comb"],["ko","for yourself"]],
  "'-ko' once more: self-care. 'thala' = head or hair.",
  "'duvvu' = कंघी करो। '-ko' = अपने लिए।");
add("Inka pani ayipoledu", [["Inka","still / yet"],["pani","work"],["ayipo","finish"],["ledu","has not"]],
  "'Ayipo' = finish; '-ledu' = hasn't. 'Inka ... ledu' = not yet: 'inka raaledu'.",
  "'ayipo' = ख़त्म होना। '-ledu' = नहीं। 'inka ... ledu' = अभी तक नहीं।");
add("Ikkada kurchovachchaa?", [["Ikkada","here"],["kurcho","sit"],["vachchaa?","may I?"]],
  "After the casual root form 'kurcho', '-vachchaa?' asks 'may I?'.",
  "'क्या मैं यहाँ बैठ सकती हूँ?'।");
add("Ugadi pachadi tinnaava?", [["Ugadi","Ugadi"],["pachadi","chutney"],["tinn","eat"],["aava","did you (casual)?"]],
  "'Tinn-aava?' is the casual 'did you eat?'. The polite one is 'tinnaara?'. Ugadi pachadi has six tastes.",
  "'उगादि पचड़ी खाई?' — '-aava?' = तुमने ... किया?");
add("Oka muddu ivvu", [["Oka","one"],["muddu","kiss"],["ivvu","give"]],
  "'Ivvu' means 'give'. Indirect objects like 'naaku' (to me) can come before it.",
  "'इव्वु' = दो। 'नाकु इव्वु' = 'मुझे दो'।");
add("Naaku baagaaledu", [["Naaku","to me"],["baagaa","well"],["ledu","is not"]],
  "'Ledu' also negates an adjective, so 'baagaaledu' means 'not well'. Compare the positive 'Bagunnaanu' (I'm well).",
  "'मेरी तबीयत ठीक नहीं है' — 'baagaaledu' = ठीक नहीं।");
add("Tiffin box lo pettaanu", [["Tiffin box","lunch box"],["lo","in"],["pett","put (stem)"],["aanu","I (past)"]],
  "'Pettaanu' = I put, built from 'pettu'. The '-aanu' ending gives 'I did it', as in 'techhaanu'.",
  "'pettaanu' = मैंने रखा, 'pettu' से बना। '-aanu' = मैंने किया।");
add("OTP cheppandi", [["OTP","OTP"],["chepp","tell"],["andi","polite ending"]],
  "'Cheppu' = tell or say. With '-andi' it is a polite request, with no ending ('cheppu') it is casual. Same for 'raandi'/'raa'.",
  "'OTP बताइए' — 'cheppu' = बताओ, 'cheppandi' = बताइए (आदर)।");
add("Gorlu teeyali", [["Gorlu","nails"],["teeyali","must remove"]],
  "'-ali' = must/should: teeyali, cheyyali. 'teeyi' = remove.",
  "'-ali' = चाहिए। 'gorlu' = नाखून।");
add("Pani ayipoyindi", [["Pani","work"],["ayipo","finish"],["yindi","it did"]],
  "'Ayipoyindi' = it's finished. Opposite 'ayipoledu'. Used for bills, food, charge, tasks.",
  "'ayipoyindi' = ख़त्म हो गया। उल्टा 'ayipoledu'। काम, खाना, चार्ज सबके लिए।");
add("Nuvvu vellochchu", [["Nuvvu","you"],["vell","go"],["ochchu","may"]],
  "'-ochchu' gives permission: 'vellochchu', 'tinochchu', 'cheyyochchu'.",
  "'तुम जा सकते हो'। '-ओच्चु' = सकते हो।");
add("Ugadi pachadilo aaru ruchulu", [["Ugadi","Ugadi"],["pachadi","chutney"],["lo","in"],["aaru","six"],["ruchulu","tastes"]],
  "'Ruchi' = taste, 'ruchulu' = tastes. The six are teepi, pulupu, uppu, kaaram, chedu and vagaru.",
  "'उगादि पचड़ी में छह स्वाद होते हैं' — 'ruchi' = स्वाद।");
add("Nannu gamaninchaava?", [["Nannu","me"],["gamaninch","notice"],["aava","did you?"]],
  "'-aava?' is past 'did you?': 'thinnaava?', 'gamaninchaava?'. 'Nannu' is 'me' as the object.",
  "'-आवा?' = 'क्या तुमने ...?'। 'नन्नु' = मुझे।");
add("Meditation chesthunnaanu, disturb cheyyaku", [["Meditation","meditation"],["chesthunnaanu","I am doing"],["disturb","disturb"],["cheyyaku","don't do"]],
  "'-aku' after a verb root is a casual 'don't': 'cheyyaku' (don't do), 'cheppaku' (don't say). Polite elders get 'cheyyakandi'.",
  "'ध्यान कर रही हूँ, परेशान मत करो' — '-aku' = मत करो।");
add("Tava vedi ga undi", [["Tava","griddle, pan"],["vedi","hot"],["ga","-ly"],["undi","is"]],
  "'Vedi' = hot. 'Vedi ga undi' is 'is hot', and a warning when someone's near the stove.",
  "'vedi' = गरम। 'vedi ga undi' = गरम है; चूल्हे के पास चेतावनी के लिए।");
add("Vaddi entha?", [["Vaddi","interest"],["entha","how much"]],
  "'Entha' follows any noun to ask for an amount: vaddi entha? dhara entha? fee entha? 'Vaddi' = interest on money.",
  "'ब्याज कितना?' — 'entha' किसी भी संज्ञा के बाद लगाकर मात्रा पूछी जा सकती है।");
add("Phone ekkuva choodaku", [["Phone","phone"],["ekkuva","too much"],["chood","see"],["aku","don't"]],
  "'ekkuva' = too much. '-aku' = don't: choodaku.",
  "'ekkuva' = ज़्यादा। '-aku' = मत।");
add("Ee roju leave teesukunnaanu", [["Ee","this"],["roju","day"],["leave","leave"],["teesuku","take"],["nnaanu","I have"]],
  "'Teesukunnaanu' = I've taken. Used for leave, tickets, photos. 'Ee roju' = today.",
  "'teesukunnaanu' = मैंने ले लिया है। 'ee roju' = आज। छुट्टी, टिकट, फ़ोटो के लिए।");
add("Alaa cheyyakoodadu", [["Alaa","like that"],["cheyya","do"],["koodadu","should not"]],
  "'-koodadu' means 'should not'. It expresses a rule or a moral.",
  "'ऐसा नहीं करना चाहिए'। '-कूडदु' = नहीं चाहिए।");
add("Bobbatlu chestunnaanu", [["Bobbatlu","sweet flatbreads"],["ches","make"],["tunnaanu","I am (doing)"]],
  "'-tunnaanu' = I am doing it now: ches-tunnaanu, tin-tunnaanu. For 'we are', use '-tunnaamu'.",
  "'मैं बोब्बट्लु बना रही हूँ' — '-tunnaanu' = रही हूँ।");
add("Ee saree lo nenu ela unnaanu?", [["Ee","this"],["saree","saree"],["lo","in"],["nenu","I"],["ela","how"],["unnaanu","am"]],
  "Use 'X lo' for 'in X' and 'ela' for 'how'. 'Ela unnaanu' means 'how am I' or 'how do I look'.",
  "'X लो' = 'X में', 'एला' = कैसे।");
add("Chinta padaku", [["Chinta","worry"],["padaku","don't take"]],
  "Telugu says 'chinta padu' (take worry) as Hindi does 'chinta karna'. The verb 'padu' means to undergo or experience, so 'bhayapadu' (be afraid) works the same way.",
  "'चिंता मत करो' — 'padu' = करना/होना, 'padaku' = मत करो।");
add("Stove meeda paalu unnayi", [["Stove","stove"],["meeda","on"],["paalu","milk"],["unnayi","are"]],
  "'Meeda' = on top of, a word that follows its noun: 'stove meeda', 'table meeda'. 'Lo' = in, 'meeda' = on.",
  "'meeda' = के ऊपर, संज्ञा के बाद: 'stove meeda'। 'lo' = में, 'meeda' = पर।");
add("EMI entha kattaali?", [["EMI","EMI"],["entha","how much"],["katt","pay"],["aali","must"]],
  "'Kattu' = tie, but also pay in money matters: kattaali = must pay. Compare 'cheyyaali' (must do) and 'konaali' (must buy).",
  "'EMI कितनी भरनी है?' — 'kattu' = बाँधना, और पैसे के संदर्भ में भरना।");
add("Tvaraga raa", [["Tvara","speed"],["ga","-ly"],["raa","come"]],
  "'tvaraga' = quickly. 'raa' = come (casual).",
  "'tvaraga' = जल्दी। 'raa' = आओ।");
add("Repu leave pettaanu", [["Repu","tomorrow"],["leave","leave"],["pett","put"],["aanu","I did"]],
  "'Pettu' (put) is used for applying: 'leave pettaanu', 'application pettaanu'. 'Repu' = tomorrow.",
  "'pettu' = लगाना। 'leave pettaanu' = छुट्टी की अर्ज़ी लगा दी। 'repu' = कल।");
add("Avasaram ledu", [["Avasaram","need"],["ledu","there is no"]],
  "'Avasaram ledu' means 'no need'. Add 'naaku' in front for 'I don't need'.",
  "'ज़रूरत नहीं है'।");
add("Bommala koluvu pettaam", [["Bommala","dolls'"],["koluvu","display / court"],["pett","put / set"],["aam","we did"]],
  "'Pettu' (put) also means 'set up': koluvu pettu, deepam pettu. '-aam' is 'we did'.",
  "'हमने गुड़ियों की सजावट रखी' — 'pettu' = रखना/लगाना।");
add("Naa chethi vanta ela undi?", [["Naa","my"],["chethi","hand's"],["vanta","cooking"],["ela","how"],["undi","is"]],
  "'Ela undi?' is the all-purpose question for 'how is it?'. Use it for food, movies or news.",
  "'एला उंदि?' = 'कैसा है?'। यह हर चीज़ के लिए चलता है।");
add("Oththidi ekkuva ga undi", [["Oththidi","pressure"],["ekkuva","a lot"],["ga undi","is"]],
  "'Oththidi' means pressure, and 'ekkuva' means a lot. Together they say 'too much pressure'. You can use 'ekkuva' with any noun.",
  "'दबाव बहुत है' — 'oththidi' = दबाव, 'ekkuva' = बहुत ज़्यादा।");
add("Chetulu kadugukoni raa", [["Chetulu","hands"],["kadugu","wash"],["koni","for yourself and then"],["raa","come"]],
  "'-koni' is a chain for 'having done it for yourself, then...'. 'Kadugukoni raa' = wash and come, the same as 'techhukoni raa'.",
  "'-koni' = अपने लिए करके फिर...। 'kadugukoni raa' = हाथ धोकर आ।");
add("Prati nela kattaali", [["Prati","every"],["nela","month"],["katt","pay"],["aali","must"]],
  "'Prati' = every, and it goes before a time word: prati nela, prati roju, prati vaaram. '-aali' = must.",
  "'हर महीने भरना है' — 'prati' = हर: prati roju (हर दिन), prati vaaram (हर हफ़्ते)।");
add("Naaku oka muddu ivvu", [["Naaku","to me"],["oka","one"],["muddu","kiss"],["ivvu","give"]],
  "'Naaku ... ivvu' = give me. 'muddu' = kiss or cuteness.",
  "'naaku ivvu' = मुझे दो। 'muddu' = चुम्बन।");
add("Boss pilichaaru", [["Boss","boss"],["pilich","call"],["aaru","they did (polite)"]],
  "'-aaru' is polite 'he/she did': 'pilichaaru', 'cheppaaru'. Use it for elders, bosses, teachers.",
  "'-aaru' = उन्होंने किया (आदर)। 'pilichaaru' = बुलाया। बॉस, टीचर के लिए।");
add("Naaku vellaali", [["Naaku","to me"],["vell","go"],["aali","must"]],
  "'-aali' means 'must': 'vellaali', 'tinaali', 'cheyyaali'.",
  "'मुझे जाना है'। '-आली' = होगा।");
add("Dasara shubhakankshalu", [["Dasara","Dasara"],["shubha","auspicious"],["kankshalu","wishes"]],
  "Any festival name + 'shubhakankshalu' makes a greeting: Ugadi, Dasara, Deepavali, Sankranti.",
  "'दशहरा की शुभकामनाएँ' — त्योहार का नाम + 'shubhakankshalu'।");
add("Nannu kooda teesukelli", [["Nannu","me"],["kooda","also"],["teesukelli","take along"]],
  "'Kooda' means 'also' or 'too'. 'Nenu kooda' means 'me too'.",
  "'कूडा' = भी। 'नेनु कूडा' = 'मैं भी'।");
add("Konchem relax avvu", [["Konchem","a little"],["relax","relax"],["avvu","become"]],
  "'Avvu' (become) joins English words into Telugu verbs: 'relax avvu', 'ready avvu', 'free avvu'. It is a good way to use English you know.",
  "'थोड़ा रिलैक्स हो जाओ' — 'avvu' = हो जाना।");
add("Tinadaaniki raa", [["Tin","eat (stem)"],["adaaniki","in order to"],["raa","come"]],
  "'-adaaniki' on a stem means 'in order to': 'tinadaaniki' (to eat), 'chudadaaniki' (to see). Add it before 'raa' to invite someone.",
  "'-adaaniki' = ...ने के लिए: 'tinadaaniki' = खाने के लिए। इसके साथ 'raa' जोड़कर बुलाएँ।");
add("Dabbulu transfer ayyaayaa?", [["Dabbulu","money"],["transfer","transfer"],["ayyaay","became (they)"],["aa","question"]],
  "'Ayyaayi' = they became or happened; add '-aa' to turn it into a question. 'X ayyaayaa?' asks if things (plural) are done.",
  "'पैसे ट्रांसफ़र हो गए क्या?' — '-aa' = क्या? 'ayyaayi' = हो गए (बहुवचन)।");
add("Ekkadiki vellaavu?", [["Ekkadi","where"],["ki","to"],["vell","go"],["aavu","you did"]],
  "'ekkadiki' = to where. '-aavu' = you did (casual).",
  "'ekkadiki' = कहाँ को। '-aavu' = तुमने किया।");
add("Meeting ayyindaa?", [["Meeting","meeting"],["ayyind","got over"],["aa","question"]],
  "'Ayyindaa?' = is it done? 'Meeting ayyindaa?', 'class ayyindaa?'.",
  "'ayyindaa?' = हो गया? 'meeting ayyindaa?' = मीटिंग हो गई?");
add("Repu poddunne levaali", [["Repu","tomorrow"],["poddunne","early in the morning"],["lev","get up"],["aali","must"]],
  "'Poddunne' means 'first thing in the morning'. 'Lev' is 'get up'.",
  "'कल सुबह जल्दी उठना है'।");
add("Vijayadasami shubhakankshalu", [["Vijayadasami","Vijayadasami"],["shubha","auspicious"],["kankshalu","wishes"]],
  "'Vijaya' means victory, so 'Vijayadasami' is the day of victory. Vijaya also appears in many names.",
  "'विजयादशमी की शुभकामनाएँ' — 'vijaya' = विजय।");
add("Jabardast ga undi", [["Jabardast","superb"],["ga","in a way"],["undi","is"]],
  "'Jabardast' is common Hindi/Urdu slang in Telugu homes. 'Ga undi' is the usual ending.",
  "'जबरदस्त' हिंदी जैसा है। तेलुगु में 'गा उंदि' जुड़ता है।");
add("Manchi nidra kaavali", [["Manchi","good"],["nidra","sleep"],["kaavali","is needed"]],
  "'Kaavali' means 'needed': 'Manchi nidra kaavali' (good sleep is needed). Adding 'naaku' before it makes it personal.",
  "'अच्छी नींद चाहिए' — 'kaavali' = चाहिए।");
add("Bhojanaaniki raandi", [["Bhojana","meal (stem)"],["aniki","to, for"],["raandi","please come"]],
  "'Bhojanam' is the polite word for a meal. Before '-aniki' it becomes 'bhojana', and 'raandi' is the polite 'come'. Use them for elders and guests, and 'tinadaaniki raa' for family.",
  "'bhojanam' = आदर वाला शब्द भोजन। 'raandi' = आइए। बड़ों व मेहमानों के लिए।");
add("Loan kosam vachaanu", [["Loan","loan"],["kosam","for"],["vachaanu","I came"]],
  "'Kosam' = for the purpose of, after a noun: loan kosam, meeting kosam. '-aanu' on a past root = I did: vachaanu (I came), chesaanu (I did).",
  "'लोन के लिए आई हूँ' — 'kosam' = के लिए, '-aanu' = मैंने/मैं ... (भूतकाल)।");
add("Ammaku help cheyyi", [["Amma","mother"],["ku","to"],["help","help"],["cheyyi","do"]],
  "'-ku' = to someone. 'help cheyyi' = help.",
  "'-ku' = को। 'help cheyyi' = मदद करो।");
add("Meeting ayyaka cheptaanu", [["Meeting","meeting"],["ayy","be done"],["aka","after"],["cheptaanu","I'll tell"]],
  "'-aka' = after doing: 'ayyaka', 'tinnaka', 'chesaaka'. It joins two events in order.",
  "'-aka' = के बाद: 'ayyaka' = होने के बाद। 'cheptaanu' = बताऊँगी।");
add("Meeru raavaali", [["Meeru","you (polite)"],["raa","come"],["vaali","must"]],
  "'-vaali' follows a vowel root and means 'must', same as '-aali'.",
  "'आपको आना ही होगा'।");
add("Bathukamma aadudaam", [["Bathukamma","Bathukamma"],["aadu","play"],["daam","let's"]],
  "Telugu 'plays' (aadu) a festival, a game and a role. 'Aadu' + '-daam' = aadudaam. Women gather and sing around the flower stack.",
  "'बतुकम्मा खेलें' — 'aadu' = खेलना, त्योहार भी 'खेला' जाता है।");
add("Kirrak ga undi", [["Kirrak","awesome (slang)"],["ga","in a way"],["undi","is"]],
  "'Kirrak' is Telugu slang, like 'kick' or 'super'. Say it for movies, songs and food.",
  "'किर्रक' युवाओं की बोली है, यानी 'मस्त'।");
add("Kallu moosuko", [["Kallu","eyes"],["moosu","close"],["ko","for yourself (casual)"]],
  "'-ko' (casual) and '-kondi' (polite) both mean 'for yourself'. 'Moosuko' is for kids, and 'moosukondi' is for elders.",
  "'आँखें बंद कर लो' — '-ko' = अपने लिए (अनौपचारिक)।");
add("Tinadaaniki mundu chetulu kadugu", [["Tin","eat (stem)"],["adaaniki","before, for"],["mundu","before"],["chetulu","hands"],["kadugu","wash"]],
  "'Mundu' = before, and 'tarvaata' = after. '-adaaniki mundu' means 'before doing it', handy for routines.",
  "'mundu' = पहले, 'tarvaata' = बाद में। '-adaaniki mundu' = ...ने से पहले।");
add("Current bill entha vachindi?", [["Current","electricity"],["bill","bill"],["entha","how much"],["vachindi","came"]],
  "In spoken Telugu 'current' means electricity. 'Entha vachindi?' = how much did it come to? 'Vachindi' (it came) also covers amounts and bills.",
  "बोलचाल में 'current' = बिजली। 'entha vachindi?' = कितना आया? बिल के लिए 'आना' ही चलता है।");
add("Nijam cheppu", [["Nijam","truth"],["cheppu","tell"]],
  "'nijam' = truth. 'Adi nijam' means that is true.",
  "'nijam' = सच। 'cheppu' = बताओ।");
add("Lunch ki raa", [["Lunch","lunch"],["ki","for"],["raa","come"]],
  "'Raa' = come (casual). '-ki' with a meal means 'for'. For polite: 'raandi'.",
  "'raa' = आओ। '-ki' = के लिए। आदरपूर्वक 'raandi' = आइए।");
add("Jaagratha ga undaali", [["Jaagratha","care"],["ga","-ly"],["und","be"],["aali","must"]],
  "'Und' (be) plus '-aali' gives 'must be'. Pair with 'ga' words.",
  "'सावधान रहना चाहिए'।");
add("Bathukammaku poolu techaanu", [["Bathukamma","Bathukamma"],["ku","for"],["poolu","flowers"],["tech","bring"],["aanu","I did"]],
  "'Tecchu' = bring and 'tech-aanu' = I brought. '-ku' for the purpose: Bathukammaku.",
  "'बतुकम्मा के लिए फूल लाई' — '-ku' = के लिए।");
add("Mind blow ayyindi", [["Mind","mind"],["blow","blow"],["ayyindi","became"]],
  "'Ayyindi' means 'it became' or 'it happened'. English words fit before it.",
  "'अय्यिंदी' = 'हो गया'। इससे पहले अंग्रेज़ी शब्द भी लग सकते हैं।");
add("Noru teravandi", [["Noru","mouth"],["terav","open"],["andi","please"]],
  "'-andi' after a verb root is the polite 'please': 'teravandi', 'kurchondi', 'cheppandi'. Doctors and dentists use it a lot.",
  "'मुँह खोलिए' — '-andi' = आदरपूर्वक अनुरोध।");
add("Tinna tarvaata neellu tagu", [["Tinna","having eaten"],["tarvaata","after"],["neellu","water"],["tagu","drink"]],
  "A past form 'tinna' + 'tarvaata' means 'after eating'. Do the same with 'chesina tarvaata' (after doing).",
  "'tinna' + 'tarvaata' = खाने के बाद। 'chesina tarvaata' = करने के बाद।");
add("Phone bill kattaava?", [["Phone","phone"],["bill","bill"],["kattaava","did you pay"]],
  "'-aava?' on a past root asks 'did you ...?' in the casual form: kattaava, tinnaava, chesaava. Polite is '-aaraa'.",
  "'फ़ोन बिल भरा?' — '-aava' = क्या तुमने ... किया? आदर के लिए '-aaraa'।");
add("Allari cheyyaku", [["Allari","mischief"],["cheyy","do"],["aku","don't"]],
  "'allari cheyyi' = be naughty. '-aku' = don't.",
  "'allari' = शरारत। '-aku' = मत।");
add("Email pampaanu", [["Email","email"],["pamp","send"],["aanu","I did"]],
  "'Pampu' (send) + '-aanu' = I sent. 'Pampistaanu' = I will send. Past and future from one root.",
  "'pampu' = भेजना। 'pampaanu' = भेजा। 'pampistaanu' = भेजूँगी।");
add("Nuvvu vasthe, nenu kooda vastaanu", [["Nuvvu","you"],["vasthe,","if come"],["nenu","I"],["kooda","also"],["vastaanu","will come"]],
  "'-te' on a verb gives 'if': 'vasthe' is 'if (you) come'. Main clause follows.",
  "'अगर तुम आओगी तो मैं भी आऊँगी'। '-ते' = अगर।");
add("Bathukamma paata paaddaam", [["Bathukamma","Bathukamma"],["paata","song"],["paad","sing"],["daam","let's"]],
  "'Paata' (song) and 'paadu' (sing) come from the same root. 'Paaddaam' = let's sing.",
  "'बतुकम्मा का गीत गाएँ' — 'paata' = गीत, 'paadu' = गाना।");
add("Ekkada pettaavu?", [["Ekkada","where"],["pettaavu","you put"]],
  "'Pettu' means 'put'. 'Pettaavu' is 'you put', as in 'TV pettu'.",
  "'पेट्टु' = रखना। 'पेट्टावु' = 'तुमने रखा'।");
add("Naaluka bayataku pettandi", [["Naaluka","tongue"],["bayata","outside"],["ku","to"],["pettandi","please put"]],
  "'-ku' on 'bayata' (outside) is the same 'to' as '-ki'. 'Pettu' (put) works here, as in 'Helmet pettukondi'.",
  "'जीभ बाहर निकालिए' — 'bayataku' = बाहर की ओर।");
add("Tintunnappudu maatladaku", [["Tintunnappudu","while eating"],["maatla","talk (stem)"],["daku","don't"]],
  "'-tunnappudu' = while doing: 'tintunnappudu' (while eating). '-aku' says 'don't' casually.",
  "'-tunnappudu' = ...ते समय: 'tintunnappudu' = खाते समय। '-aku' = मत।");
add("Repu bill kattaali", [["Repu","tomorrow"],["bill","bill"],["katt","pay"],["aali","must"]],
  "'Repu' = tomorrow, and the time word goes first: 'repu vastaanu', 'repu bill kattaali'. '-aali' = must.",
  "'कल बिल भरना है' — 'repu' = कल, समय का शब्द वाक्य की शुरुआत में।");
add("Maa pillalu chaala allari", [["Maa","our"],["pillalu","children"],["chaala","very"],["allari","naughty"]],
  "In Telugu the adjective can stand alone: allari = naughty. No verb needed.",
  "'allari' = शरारती। 'hai' अलग से नहीं बोलते।");
add("File ippude pampistaanu", [["File","file"],["ippude","right now"],["pamp","send"],["istaanu","I will give"]],
  "'Ippude' = 'ippudu' + 'e' (right now). '-istaanu' = I will give/do. A promise ending.",
  "'ippude' = अभी। '-istaanu' = दूँगी। 'pampistaanu' = भेज दूँगी।");
add("Time unte, vastaanu", [["Time","time"],["unte,","if there is"],["vastaanu","I'll come"]],
  "'Unte' is 'if there is'. Also 'ledante' means 'if there isn't'.",
  "'समय मिला तो आऊँगी'। 'उंते' = अगर है।");
add("Vinayaka chavithi shubhakankshalu", [["Vinayaka","Ganesha"],["chavithi","fourth day"],["shubha","auspicious"],["kankshalu","wishes"]],
  "'Chavithi' is the fourth day of the lunar fortnight, the day of Ganesha's festival. Same wish pattern.",
  "'विनायक चतुर्थी की शुभकामनाएँ' — 'chavithi' = चतुर्थी।");
add("BP check cheyyandi", [["BP","blood pressure"],["check","check"],["cheyyandi","please do"]],
  "'Cheyyandi' is the polite 'please do'. Add it to English words for easy requests: 'check cheyyandi', 'call cheyyandi'.",
  "'बीपी चेक कीजिए' — 'cheyyandi' = कीजिए।");
add("Kurchoni tinu", [["Kurchoni","having sat"],["tinu","eat"]],
  "'Kurchoni' is 'having sat' (sit, then). Join it with another verb: 'kurchoni tinu', 'kurchoni chaduvu'.",
  "'kurchoni' = बैठकर। दूसरी क्रिया के साथ जोड़ें: 'kurchoni tinu' = बैठकर खा।");
add("Gas ayipoyindi", [["Gas","gas"],["ayi","become"],["poyindi","went"]],
  "'Ayipoyindi' = it has finished or run out. The same word works for milk, rice, money, petrol: 'paalu ayipoyaayi' (plural: -aayi).",
  "'गैस ख़त्म हो गई' — 'ayipoyindi' = ख़त्म हो गई, बहुवचन में 'ayipoyaayi'।");
add("Bujji kanna, ikkada raa", [["Bujji","little, dear"],["kanna","darling"],["ikkada","here"],["raa","come"]],
  "'bujji kanna' is a pet name. Use 'ikkada raa' for any child.",
  "'bujji kanna' = प्यारा बच्चा।");
add("Report ready ayyindaa?", [["Report","report"],["ready","ready"],["ayyind","became"],["aa","question"]],
  "'Ready ayyindaa?' = has it become ready? Works with any noun.",
  "'ready ayyindaa?' = तैयार हो गया क्या? किसी के भी साथ।");
add("Neeku ishtam aithe, cheyyi", [["Neeku","to you"],["ishtam","liking"],["aithe,","if it is"],["cheyyi","do"]],
  "'Aithe' means 'if it is'. It follows a noun in an 'if' clause.",
  "'तुम्हें पसंद हो तो करो'।");
add("Vinayakudiki kudumulu chestunnaanu", [["Vinayakudi","Ganesha's"],["ki","for"],["kudumulu","steamed dumplings"],["ches","make"],["tunnaanu","I am (doing)"]],
  "'Vinayakudu' + '-ki' = 'for Vinayaka'. The '-udu' ending (boy/man) turns to '-udi' before '-ki'.",
  "'विनायक के लिए कुडुमुलु बना रही हूँ' — 'ki' = के लिए।");
add("Idi chaala funny ga undi", [["Idi","this"],["chaala","very"],["funny","funny"],["ga","in a way"],["undi","is"]],
  "'Idi' points to something near. Use 'adi' for something far.",
  "'इदि' = यह (पास), 'अदि' = वह (दूर)।");
add("Sugar level entha undi?", [["Sugar level","sugar level"],["entha","how much"],["undi","is"]],
  "'Entha undi?' asks for any amount: 'Ee dhara entha?', 'Sugar level entha undi?'. Use it with numbers you can measure.",
  "'शुगर लेवल कितना है?' — 'entha' = कितना।");
add("Tondara raa, annam challaarutundi", [["Tondara","quickly"],["raa","come"],["annam","rice"],["challaar","cool down (stem)"],["utundi","it will"]],
  "'-utundi' means 'it will' for things, so 'challaarutundi' = it will go cold. A comma links a request and its reason.",
  "'-utundi' = (वस्तु) ...ेगा/ेगी: 'challaarutundi' = ठंडा हो जाएगा। कारण वाक्य को कॉमा से जोड़ें।");
add("Gas cylinder book cheyyali", [["Gas","gas"],["cylinder","cylinder"],["book","book"],["cheyy","do"],["ali","must"]],
  "'cheyyali' is 'must do' (root cheyy + -ali). Put any English verb before it: book cheyyali, pay cheyyali, call cheyyali.",
  "'गैस सिलेंडर बुक करना है' — अंग्रेज़ी शब्द + 'cheyyali' = ... करना है।");
add("Cheppina maata vinu", [["Chepp","tell"],["ina","which was"],["maata","word"],["vinu","listen"]],
  "'-ina' on a verb makes 'that which was ...': cheppina, chesina, vachina.",
  "'-ina' = जो ...ा। 'cheppina maata' = कही हुई बात।");
add("Ivaala late varaku pani chestaanu", [["Ivaala","today"],["late","late"],["varaku","until"],["pani","work"],["ches","do"],["taanu","I will"]],
  "'Varaku' = until. 'Ivaala' is another way to say today. 'Pani chestaanu' = I will work.",
  "'varaku' = तक। 'ivaala' = आज। 'pani chestaanu' = काम करूँगी।");
add("Pani ayithe, cheppu", [["Pani","work"],["ayithe,","if it is done"],["cheppu","tell"]],
  "'Ayithe' = 'if it is done'. 'Pani ayyindi' (work done) is its past.",
  "'काम हो जाए तो बताना'।");
add("Vinayakudiki dandam pettu", [["Vinayakudi","Ganesha's"],["ki","to"],["dandam","bow"],["pettu","put / offer"]],
  "'Dandam pettu' (put a bow) is how one salutes a god or elder. 'Devudiki dandam pettu' uses the same pattern.",
  "'विनायक को प्रणाम करो' — 'dandam pettu' = प्रणाम करना।");
add("Naaku oka idea vachindi", [["Naaku","to me"],["oka","one"],["idea","idea"],["vachindi","came"]],
  "Ideas, thoughts and feelings 'come' with 'naaku ... vachindi'. It is the same pattern as 'navvu vachindi'.",
  "विचार और भावनाएँ 'आती' हैं: 'नाकु ... वचिंदी'।");
add("Naaku sugar undi", [["Naaku","to me"],["sugar","diabetes"],["undi","there is"]],
  "In Telugu homes 'sugar' also means diabetes. The pattern 'Naaku X undi' covers 'Naaku BP undi' and 'Naaku allergy undi'.",
  "'मुझे शुगर है' — भारतीय बोलचाल में 'sugar' = मधुमेह।");
add("Annam pettana?", [["Annam","rice"],["pett","serve (stem)"],["ana?","shall I?"]],
  "'-ana?' = shall I? so 'pettana?' = shall I put/serve? It is the offer form: 'cheyyana?', 'veyyana?'.",
  "'-ana?' = क्या मैं ...ूँ? 'pettana?' = क्या परोसूँ? प्रस्ताव का रूप।");
add("Gurthu pettuko", [["Gurthu","memory"],["pettu","put"],["ko","for yourself"]],
  "'gurthu pettuko' = keep in mind. 'gurthu undi' = I remember.",
  "'gurthu' = याद। 'pettuko' = रख लो।");
add("Home nunchi pani chesthunnaanu", [["Home","home"],["nunchi","from"],["pani","work"],["ches","do"],["thunnaanu","I am"]],
  "'-thunnaanu' = I am doing. 'Home nunchi' = from home.",
  "'-thunnaanu' = कर रही हूँ। 'home nunchi' = घर से।");
add("Evaraina vasthe, cheppu", [["Evaraina","anyone"],["vasthe,","if comes"],["cheppu","tell"]],
  "Pair 'evaraina' with 'vasthe' for 'if anyone comes'.",
  "'कोई आए तो बताना'।");
add("Deepaalu pettaam", [["Deepaalu","lamps"],["pett","put / light"],["aam","we did"]],
  "'Deepam pettu' (put a lamp) = light a lamp. 'Deepaalu' is plural. 'Deepavali' is a row of lamps.",
  "'हमने दीये जलाए' — 'deepam pettu' = दीया जलाना।");
add("Thappakunda cheddaam", [["Thappakunda","without fail"],["ched","do"],["daam","let's"]],
  "'Cheddaam' is 'let's do', from 'chey' plus 'daam'. 'Thappakunda' makes it a promise.",
  "'चेद्दाम' = 'चलो करें', 'थप्पकुंडा' = 'ज़रूर'।");
add("Gundelo noppi ga undi", [["Gunde","heart or chest"],["lo","in"],["noppi","pain"],["ga undi","is"]],
  "'-lo' means 'in', and after a word ending in -e it joins directly: 'gunde' becomes 'gundelo'. It is an emergency phrase, so take action.",
  "'सीने में दर्द है' — 'gundelo' = दिल/सीने में।");
add("Perugu veyyana?", [["Perugu","curd"],["veyy","put (stem)"],["ana?","shall I?"]],
  "Telugu says 'put curd' (perugu veyyi), not 'give'. '-ana?' makes the offer.",
  "दही डालना = 'perugu veyyi', 'give' नहीं। '-ana?' से प्रस्ताव बनता है।");
add("Late fee padutundi", [["Late","late"],["fee","fee"],["pad","fall"],["utundi","will"]],
  "'Padu' means fall, and Telugu says a fee or fine 'falls': fee padutundi. The ending '-utundi' = it will or does happen.",
  "'लेट फ़ीस लगेगी' — 'padu' = गिरना, पर जुर्माना 'लगता' के अर्थ में 'padutundi' बोलते हैं।");
add("Ee roju school ledu", [["Ee roju","today"],["school","school"],["ledu","is not"]],
  "'ledu' = there is not. Any noun + ledu works.",
  "'ledu' = नहीं है।");
add("Salary vachchindi", [["Salary","salary"],["vachchindi","came"]],
  "'Vachchindi' = it came. For money, bills and deliveries. 'Jeetham' is the Telugu word for salary.",
  "'vachchindi' = आ गया। 'jeetham' = वेतन।");
add("Cheppakapothe teliyadu", [["Cheppa","tell"],["kapothe","if not"],["teliyadu","won't know"]],
  "'-kapothe' means 'if not'. 'Teliyadu' is 'won't/doesn't know'.",
  "'नहीं बताओगे तो पता नहीं चलेगा'। '-कपोथे' = अगर नहीं।");
add("Deepavaliki kotta battalu konnaanu", [["Deepavali","Diwali"],["ki","for"],["kotta","new"],["battalu","clothes"],["konn","buy"],["aanu","I did"]],
  "'Kotta' = new. It goes before the noun: kotta battalu, kotta illu. 'Konnaanu' = I bought.",
  "'दीवाली के लिए नए कपड़े ख़रीदे' — 'kotta' = नया।");
add("Poti pettudaam", [["Poti","contest"],["pett","put, hold"],["udaam","let's"]],
  "'Poti pettu' means to hold a contest, from 'pettu' (put). '-daam' is 'let's'.",
  "'पोटी पेट्टु' = 'मुकाबला रखना'। '-दाम' = 'चलो'।");
add("Ambulance ki phone cheyyandi", [["Ambulance","ambulance"],["ki","to"],["phone","phone"],["cheyyandi","please do"]],
  "'X ki phone cheyyi' means 'call X'. It works with any person or place: 'Amma ki phone cheyyi', 'Doctor ki phone cheyyandi'.",
  "'एम्बुलेंस को फोन कीजिए' — '-ki' = को।");
add("Meeru kurchondi, nenu vaddistaanu", [["Meeru","you (polite)"],["kurch","sit (stem)"],["ondi","please"],["nenu","I"],["vaddistaanu","I will serve"]],
  "'Meeru' is polite 'you', and '-ondi' / '-andi' is please. 'Vaddistaanu' = I'll serve; it is the formal word for serving food.",
  "'meeru' = आप, '-ondi' = कृपया। 'vaddistaanu' = मैं परोसूँगी; खाना परोसने का औपचारिक शब्द।");
add("Online lo kattochu", [["Online","online"],["lo","in"],["katt","pay"],["ochu","can"]],
  "'-ochu' on a root = 'it is okay to / can': kattochu, tinochu, veyochu. It gives permission or possibility.",
  "'ऑनलाइन भर सकते हैं' — '-ochu' = सकते हैं/चलता है।");
add("Vaadu inka lechaledu", [["Vaadu","he"],["inka","still"],["lech","get up"],["aledu","did not"]],
  "'-aledu' = did not: lechaledu, tinaledu. 'inka' = still/yet.",
  "'-aledu' = नहीं किया। 'inka' = अभी भी।");
add("Mee pani chaala baagundi", [["Mee","your (polite)"],["pani","work"],["chaala","very"],["baagundi","is good (baagu + undi)"]],
  "'Mee' = your (polite), 'nee' = your (casual). 'Baagundi' = it's good.",
  "'mee' = आपका, 'nee' = तुम्हारा। 'baagundi' = अच्छा है।");
add("Nuvvu unte chaalu", [["Nuvvu","you"],["unte","if there"],["chaalu","enough"]],
  "'X unte chaalu' means 'it's enough if X is there'.",
  "'तुम हो तो बस है'।");
add("Lakshmi pooja chestaam", [["Lakshmi","Lakshmi"],["pooja","puja"],["ches","do"],["taam","we will"]],
  "'-taam' = we will: ches-taam, vel-taam. 'Pooja cheyyi' = do puja.",
  "'हम लक्ष्मी पूजा करेंगे' — '-taam' = हम करेंगे।");
add("Ee paata malli veyyi", [["Ee","this"],["paata","song"],["malli","again"],["veyyi","put on"]],
  "'Veyyi' means to put on, as in 'Light veyyi'. 'Malli' means again.",
  "'वेय्यि' = लगाओ। 'मल्ली' = फिर से।");
add("Pillalaki vaccine veyinchaali", [["Pillala","children's"],["ki","to"],["vaccine","vaccine"],["veyinchaali","must get done"]],
  "'-inchu' makes someone else do something: 'veyinchu' (get it put). '-aali' then means 'must'. Use it for arranging things for others.",
  "'बच्चों को टीका लगवाना है' — '-inchu' = करवाना।");
add("Vaddinchana?", [["Vaddinch","serve (stem)"],["ana?","shall I?"]],
  "'Vaddinchu' is to serve food to others. Add '-ana?' to offer it. For serving yourself, use 'vesukondi'.",
  "'vaddinchu' = दूसरों को परोसना। '-ana?' = क्या मैं ...ूँ? ख़ुद लेने के लिए 'vesukondi'।");
add("Ee nela rent ivvaali", [["Ee","this"],["nela","month"],["rent","rent"],["ivv","give"],["aali","must"]],
  "'Ivvu' = give, and 'ivvaali' = must give. 'Ee' = this, so ee nela (this month), ee roju (today), ee vaaram (this week).",
  "'इस महीने किराया देना है' — 'ee' = यह: ee nela, ee roju।");
add("Udayam lechaanu", [["Udayam","morning"],["lech","get up"],["aanu","I did"]],
  "'udayam' = morning. '-aanu' = I did.",
  "'-aanu' = मैंने। 'udayam' = सुबह।");
add("Meeting kosam ready ayyaanu", [["Meeting","meeting"],["kosam","for"],["ready","ready"],["ayy","become"],["aanu","I did"]],
  "'Kosam' = for the sake of: 'meeting kosam', 'meekosam' (for you). 'Ready ayyaanu' = I got ready.",
  "'kosam' = के लिए। 'ready ayyaanu' = तैयार हो गई।");
add("Vaana vasthe, intlone untaanu", [["Vaana","rain"],["vasthe,","if it comes"],["intlone","at home only"],["untaanu","I'll be"]],
  "'-lone' = 'in only'. '-lo' is 'in', '-e' stresses it.",
  "'बारिश हुई तो घर पर ही रहूँगी'।");
add("Mithaayi teesukondi", [["Mithaayi","sweets"],["teesu","take"],["kondi","please (polite, for yourself)"]],
  "'-kondi' is the polite 'take for yourself': teesukondi, kurchondi. Used for offering something to a guest.",
  "'मिठाई लीजिए' — '-kondi' = 'लीजिए'।");
add("Volume konchem penchu", [["Volume","volume"],["konchem","a little"],["penchu","increase"]],
  "'Penchu' means increase. Its opposite is 'taggu' (decrease).",
  "'पेंचु' = बढ़ाओ, 'तग्गु' = घटाओ।");
add("Papaki jwaram ga undi", [["Papa","baby girl"],["ki","to"],["jwaram","fever"],["ga undi","is"]],
  "'-ki' shows who has the illness: 'Papaki jwaram' (to the baby, fever). It is the same as 'Naaku' for me.",
  "'बच्ची को बुखार है' — '-ki' = को।");
add("Konchem vesukondi", [["Konchem","a little"],["ves","put (stem)"],["ukondi","please for yourself"]],
  "'-ukondi' = please do it for yourself, so 'vesukondi' = please serve yourself. The casual form is 'vesuko'.",
  "'-ukondi' = आप अपने लिए ...ें: 'vesukondi' = आप ख़ुद ले लीजिए। अनौपचारिक: 'vesuko'।");
add("Wifi pani cheyyatledu", [["Wifi","wifi"],["pani","work"],["cheyya","do"],["tledu","is not (happening)"]],
  "'-tledu' on a root = is not doing right now: cheyyatledu, raavatledu. It is the negative of '-tunnaadu'.",
  "'वाईफ़ाई काम नहीं कर रहा' — '-tledu' = नहीं रहा, '-tunnaanu' का नकारात्मक रूप।");
add("Roju aaru ki lestaanu", [["Roju","every day"],["aaru","six"],["ki","at"],["les","get up"],["taanu","I will"]],
  "'-ki' also means 'at' a time: aaru ki. '-taanu' = I will or I usually.",
  "'-ki' = बजे। '-taanu' = मैं करूँगी/करती हूँ।");
add("Colleague tho maatladaanu", [["Colleague","colleague"],["tho","with"],["maatlad","speak"],["aanu","I did"]],
  "'-tho' = with: 'colleague tho', 'friend tho'. 'Maatladu' = speak.",
  "'-tho' = के साथ/से। 'maatladaanu' = बात की।");
add("Ayithe, nenu vastaanu", [["Ayithe,","in that case"],["nenu","I"],["vastaanu","will come"]],
  "'Ayithe' at the start means 'in that case'. It links a new plan.",
  "'तो फिर मैं आऊँगी'।");
add("Pandaga ki em chestunnaaru?", [["Pandaga","festival"],["ki","for"],["em","what"],["ches","do"],["tunnaaru","you (polite) are"]],
  "'-tunnaaru' = you (polite) are doing, or they are. Casual 'you' is '-tunnav'.",
  "'त्योहार पर आप क्या कर रहे हैं?' — '-tunnaaru' = आप कर रहे हैं।");
add("Volume konchem tagginchu", [["Volume","volume"],["konchem","a little"],["tagg","reduce"],["inchu","cause to"]],
  "'-inchu' means to cause something. 'Tagginchu' is to cause a decrease.",
  "'-इंचु' = कराना। 'तग्गिंचु' = कम कराना।");
add("Paapa baaga nidra potondi", [["Paapa","baby"],["baaga","well"],["nidra","sleep"],["potondi","is going"]],
  "'Nidra povu' means to go to sleep, and 'potondi' is its 'is going' form. 'Baaga' (well) goes before the action.",
  "'बच्ची अच्छे से सो रही है' — 'nidra povu' = सो जाना।");
add("Meeru em tintaaru?", [["Meeru","you (polite)"],["em","what"],["tin","eat (stem)"],["taaru","you will (polite)"]],
  "'-taaru' is the polite 'you will', and '-taav' is the casual one. 'Meeru' goes with '-aru' endings.",
  "'-taaru' = आप ...ेंगे (आदर), '-taav' = तुम ...ोगे। 'meeru' के साथ '-aru'।");
add("Trial room ekkada undi?", [["Trial","trial"],["room","room"],["ekkada","where"],["undi","is"]],
  "'Ekkada undi?' asks where something is, for places and things alike. Replace the noun: toilet ekkada undi? bank ekkada undi?",
  "'ट्रायल रूम कहाँ है?' — 'ekkada undi' = कहाँ है, किसी भी जगह के नाम के साथ।");
add("Deepam pettaanu", [["Deepam","lamp"],["pett","put"],["aanu","I did"]],
  "'pettu' = put; with a lamp it means light.",
  "'deepam' = दीया। 'pettaanu' = जलाया।");
add("Idi evaru chesaaru?", [["Idi","this"],["evaru","who"],["ches","do"],["aaru","they (polite)"]],
  "'Evaru' = who. '-aaru' = polite they did. Casual is 'evaru chesaadu?'.",
  "'evaru' = कौन। '-aaru' = उन्होंने किया। 'idi evaru chesaaru?' = यह किसने किया?");
add("Ekkadaina chaalu", [["Ekkad","where (ekkada)"],["aina","any"],["chaalu","enough"]],
  "'-aina' makes 'any': 'ekkadaina' (anywhere).",
  "'कहीं भी चलेगा'।");
add("Sri Rama Navami shubhakankshalu", [["Sri","Sri"],["Rama","Rama"],["Navami","ninth day"],["shubha","auspicious"],["kankshalu","wishes"]],
  "'Navami' is the ninth day. Telugu festival names are often a god's name plus a day name.",
  "'श्री राम नवमी की शुभकामनाएँ' — 'navami' = नवमी।");
add("Channel maarchu", [["Channel","channel"],["maarchu","change"]],
  "'Maarchu' means to change something, while 'maaru' means to change by itself.",
  "'मार्चु' = बदलना।");
add("Naa gontu aaripoyindi", [["Naa","my"],["gontu","throat"],["aaripoyindi","has dried up"]],
  "'-poyindi' after a verb stem means 'has gone (completely)': 'aaripoyindi' (dried up), 'ayipoyindi' (finished). It shows something has run its full course.",
  "'मेरा गला सूख गया' — '-poyindi' = जाना (पूरा हो जाना), जैसे 'सूख गया'।");
add("Em tagutaav?", [["Em","what"],["tagu","drink"],["taav","you will (casual)"]],
  "'-taav' is 'you will' to a friend; '-taaru' is polite. The vowel on 'em' stays short.",
  "'-taav' = तुम ...ोगे। आदर से '-taaru'।");
add("Idi try chesi chustaanu", [["Idi","this"],["try","try"],["chesi","having done"],["chus","see"],["taanu","I will"]],
  "'-i' on a root means 'having done': chesi (having done). 'X chesi chustaanu' = I will do X and see. Useful for trying things.",
  "'यह पहनकर देखूँगी' — '-i' = करके, 'chesi chustaanu' = करके देखूँगी।");
add("Pooja chesukunnaanu", [["Pooja","puja"],["chesu","do"],["kunnaanu","I did (for myself)"]],
  "'-kunnaanu' = I did, for myself.",
  "'-kunnaanu' = मैंने अपने लिए किया।");
add("Konchem time kaavali", [["Konchem","a little"],["time","time"],["kaavali","need"]],
  "'Konchem' = a little. 'Kaavali' = needed. Use for 'konchem neellu kaavali', 'konchem sahayam kaavali'.",
  "'konchem' = थोड़ा। 'kaavali' = चाहिए। 'konchem time kaavali' = थोड़ा समय चाहिए।");
add("Evaru maatlaadutunnaaru?", [["Evaru","who"],["maatlaadu","speak"],["tunnaaru","are (polite)"]],
  "'-tunnaaru' marks present continuous for polite 'they/you'.",
  "'कौन बोल रहा है?'।");
add("Shivaratri ki jaagaram chestaanu", [["Shivaratri","Shivaratri"],["ki","for / on"],["jaagaram","night vigil"],["ches","do"],["taanu","I will"]],
  "'Jaagaram cheyyi' = stay awake through the night. Fixed phrases like this use 'cheyyi' to turn a noun into an action.",
  "'शिवरात्रि पर जागरण करूँगी' — noun + 'cheyyi' = क्रिया।");
add("Remote ekkada undi?", [["Remote","remote"],["ekkada","where"],["undi","is"]],
  "Put any noun before 'ekkada undi?' to ask where it is.",
  "किसी भी संज्ञा के बाद 'एक्कडा उंदि?' = 'कहाँ है?'।");
add("Naaku kadupulo gudagudaga undi", [["Naaku","to me"],["kadupu","stomach"],["lo","in"],["gudagudaga","rumbling"],["undi","is"]],
  "Telugu loves sound-words: 'gudagudaga' (rumbling), 'chinuku chinuku' (drizzle). Add 'ga undi' to use them as a description.",
  "'पेट गुड़गुड़ कर रहा है' — आवाज़ वाले शब्द 'ga undi' के साथ आते हैं।");
add("Aakali ledu", [["Aakali","hunger"],["ledu","there is not"]],
  "'Aakali' = hunger, so 'aakali ledu' = no hunger. Compare 'aakaligaa undi'. Swap 'daaham ledu' for thirst.",
  "'aakali' = भूख, 'aakali ledu' = भूख नहीं है। 'aakaligaa undi' का उलटा।");
add("Pedda size undaa?", [["Pedda","big"],["size","size"],["undaa","is there?"]],
  "'Pedda' = big and 'chinna' = small. Put them before the noun: pedda size, chinna size, pedda dukaanam.",
  "'बड़ा साइज़ है क्या?' — 'pedda' = बड़ा, 'chinna' = छोटा, संज्ञा से पहले।");
add("Kaasepu padukuntaanu", [["Kaasepu","for a while"],["padu","lie"],["kuntaanu","I will (for myself)"]],
  "'-kuntaanu' = I will (for myself).",
  "'kaasepu' = थोड़ी देर। 'padukuntaanu' = लेटूँगी।");
add("Ee pani repu chestaanu", [["Ee","this"],["pani","work"],["repu","tomorrow"],["ches","do"],["taanu","I will"]],
  "'Repu' = tomorrow, 'ninna' = yesterday, 'ivaala' = today. Place the time word before the verb.",
  "'repu' = कल (आने वाला), 'ninna' = कल (बीता)। समय शब्द क्रिया से पहले।");
add("Tarvaata phone cheyyandi", [["Tarvaata","later"],["phone","phone"],["cheyy","do"],["andi","please"]],
  "'Tarvaata' means 'later' or 'afterwards'.",
  "'बाद में फ़ोन कीजिए'।");
add("Varalakshmi vratam chesaanu", [["Varalakshmi","Varalakshmi"],["vratam","vow / ritual"],["ches","do"],["aanu","I did"]],
  "'Vratam' is a religious vow. 'Vratam cheyyi' = observe a vow. Past: 'ches-aanu'.",
  "'मैंने वरलक्ष्मी व्रत किया' — 'vratam' = व्रत।");
add("Ee serial lo emaindi?", [["Ee","this"],["serial","serial"],["lo","in"],["em","what"],["aindi","happened"]],
  "'Emaindi' is 'em' plus 'aindi' (what happened).",
  "'एमैंदी' = 'क्या हुआ'।");
add("Ajeernam ga undi", [["Ajeernam","indigestion"],["ga undi","is"]],
  "'Ajeernam' is the home word for indigestion, and the 'X ga undi' pattern names the problem. 'Ekkuva tinaanu' (I ate a lot) explains why.",
  "'अपच है' — 'ajeernam' = अपच, 'ga undi' = है।");
add("Kadupu nindipoindi", [["Kadupu","stomach"],["nindi","fill (stem)"],["poindi","got"]],
  "'Kadupu nindipoindi' = stomach filled up. 'Nindu' means fill; 'poindi' shows the change happened.",
  "'kadupu' = पेट, 'nindu' = भरना। 'kadupu nindipoindi' = पेट भर गया।");
add("Chinna size undaa?", [["Chinna","small"],["size","size"],["undaa","is there?"]],
  "'Chinna' = small, little. Also used for 'younger': chinna chelli (younger sister). '-aa' makes the question.",
  "'छोटा साइज़ है क्या?' — 'chinna' = छोटा, 'undaa' = है क्या?");
add("Udayam kaapi taagutaanu", [["Udayam","morning"],["kaapi","coffee"],["taagu","drink"],["taanu","I do"]],
  "'-taanu' = I usually do or I will.",
  "'-taanu' = मैं ...ती हूँ।");
add("Sign cheyyandi", [["Sign","signature"],["cheyy","do"],["andi","please"]],
  "'Cheyyandi' = please do. Combine with any English noun: 'sign cheyyandi', 'call cheyyandi'.",
  "'cheyyandi' = कीजिए। अंग्रेज़ी संज्ञा के साथ: 'sign cheyyandi' = हस्ताक्षर कीजिए।");
add("Nenu malli phone chesthaanu", [["Nenu","I"],["malli","again"],["phone","phone"],["chesthaanu","will do"]],
  "'Malli' means 'again'.",
  "'मैं फिर फ़ोन करूँगी'।");
add("Karthika maasamlo deepam pettaam", [["Karthika","Karthika"],["maasam","month"],["lo","in"],["deepam","lamp"],["pett","put"],["aam","we did"]],
  "'Maasam' is a month in the Telugu calendar and 'nela' is the everyday word. '-lo' = in.",
  "'कार्तिक मास में दीप जलाते हैं' — 'maasam' = मास/महीना।");
add("Ee cinema malli chustaanu", [["Ee","this"],["cinema","cinema"],["malli","again"],["chus","see"],["taanu","I will"]],
  "'Chustaanu' means 'I will see'.",
  "'चुस्तानु' = मैं देखूँगी।");
add("Gyaas ga undi", [["Gyaas","gas"],["ga undi","is"]],
  "English words like 'gyaas' blend into Telugu with 'ga undi'. You can use 'tension ga undi' and 'gyaas ga undi' in the same way.",
  "'गैस हो रही है' — अंग्रेज़ी शब्द के साथ 'ga undi' लगाइए।");
add("Daaham ga undi", [["Daaham","thirst"],["ga","-ly"],["undi","is"]],
  "'Daaham' = thirst. 'Daaham ga undi' follows 'aakaligaa undi'. Use 'X ga undi' for any bodily feeling.",
  "'daaham' = प्यास। 'daaham ga undi' = प्यास लगी है। 'aakaligaa undi' जैसा रूप।");
add("Idi chaala tight ga undi", [["Idi","this"],["chaala","very"],["tight","tight"],["ga","in a way"],["undi","is"]],
  "'-ga undi' after an adjective says how it is: tight ga undi, loose ga undi, chaala bagundi. English adjectives fit easily.",
  "'यह बहुत टाइट है' — 'ga undi' = ... है, विशेषण के बाद।");
add("Pillalni school ki teesukelthaanu", [["Pillal","children"],["ni","(object)"],["school","school"],["ki","to"],["teesukel","take"],["thaanu","I will"]],
  "'-ni' = object. 'teesukelu' = take along.",
  "'-ni' = को। 'teesukel' = ले जाना।");
add("Form fill cheyyandi", [["Form","form"],["fill","fill"],["cheyy","do"],["andi","please"]],
  "English verb + 'cheyyandi' is a quick polite instruction. 'Fill cheyyandi', 'check cheyyandi'.",
  "अंग्रेज़ी क्रिया + 'cheyyandi' = आदरपूर्वक निर्देश। 'fill cheyyandi' = भर दीजिए।");
add("Phone ettaledu", [["Phone","phone"],["ett","lift"],["aledu","did not"]],
  "'-aledu' is the past negative: 'ettaledu'.",
  "'फ़ोन नहीं उठाया'।");
add("Sankranti ki ooru veltunnaamu", [["Sankranti","Sankranti"],["ki","for"],["ooru","hometown"],["vel","go"],["tunnaamu","we are"]],
  "'Ooru' means village, town or hometown. '-tunnaamu' = we are doing; casual 'we' also 'veltunnaam'.",
  "'संक्रांति पर अपने गाँव जा रहे हैं' — 'ooru' = गाँव/शहर।");
add("Hero chaala baagunnaadu", [["Hero","hero"],["chaala","very"],["baagu","good"],["nnaadu","he is"]],
  "'-nnaadu' is for he, '-ndi' for she or it, and '-nnaaru' for polite.",
  "'-न्नाडु' = वह, '-न्दि' = वह (स्त्री/चीज़), '-न्नारु' = आदर।");
add("Malabaddakam undi", [["Malabaddakam","constipation"],["undi","there is"]],
  "'Undi' (there is) can name a health condition directly: 'Malabaddakam undi'. It says there is such a problem.",
  "'कब्ज़ है' — 'malabaddakam' = कब्ज़।");
add("Ippude tinnaanu", [["Ippude","just now"],["tinn","ate (stem)"],["aanu","I (past)"]],
  "'Ippude' = just now, from 'ippudu' + '-e'. '-e' adds 'only/just' to any word.",
  "'ippude' = अभी-अभी, 'ippudu' + '-e'। '-e' का अर्थ 'ही'।");
add("Inko color undaa?", [["Inko","another"],["color","color"],["undaa","is there?"]],
  "'Inko' = one more or another, short for 'inkoka'. Try 'inko size', 'inko okati'.",
  "'दूसरा रंग है क्या?' — 'inko' = एक और।");
add("Lopaliki randi", [["Lopali","inside"],["ki","to"],["ra","come"],["ndi","please"]],
  "'randi' = please come. 'lopaliki' = to the inside.",
  "'randi' = आइए। 'lopaliki' = अंदर।");
add("School ki time ayyindi", [["School","school"],["ki","for"],["time","time"],["ayyindi","has become"]],
  "'X ki time ayyindi' = it's time for X. Existing 'office ki time ayyindi' follows the same pattern.",
  "'X ki time ayyindi' = X का समय हो गया। 'school ki' = स्कूल का।");
add("Network ledu", [["Network","network"],["ledu","there is none"]],
  "'Ledu' pairs with English nouns easily.",
  "'नेटवर्क नहीं है'।");
add("Pattu cheera kattuko", [["Pattu","silk"],["cheera","saree"],["kattu","tie / wear"],["ko","yourself (casual)"]],
  "A saree is 'tied' on (kattu), not 'worn'. Shirts and sweaters are 'vesuko' instead.",
  "'रेशमी साड़ी पहन लो' — साड़ी 'kattu' (बाँधना) से पहनी जाती है।");
add("Ee scene malli chuddaam", [["Ee","this"],["scene","scene"],["malli","again"],["chud","see"],["daam","let's"]],
  "'Chuddaam' is 'let's see'.",
  "'चुद्दाम' = 'चलो देखें'।");
add("Virechanalu avutunnayi", [["Virechanalu","loose motions"],["avutunnayi","are happening"]],
  "'Avutunnayi' (are happening) fits plural things in progress. It is the plural of 'avutondi'.",
  "'दस्त हो रहे हैं' — 'avutunnayi' = हो रहे हैं।");
add("Inka kaapi tagaledu", [["Inka","yet, still"],["kaapi","coffee"],["taga","drink (stem)"],["ledu","have not"]],
  "'Inka' + a '-ledu' verb = not yet. Same shape as 'Inka tinaledu'. Change the item for your own sentence.",
  "'inka' + '-ledu' = अभी तक नहीं। 'inka tinaledu' जैसा। अपनी चीज़ बदलकर बोलें।");
add("Vere design chupinchandi", [["Vere","other"],["design","design"],["chupinch","show"],["andi","polite ending"]],
  "'Vere' = other, different: vere roju (another day), vere vaallu (other people). 'Chupinchu' = show, + '-andi' for polite.",
  "'दूसरा डिज़ाइन दिखाइए' — 'vere' = दूसरा, 'chupinchu' = दिखाना।");
add("Kaapi taagutaaraa?", [["Kaapi","coffee"],["taagu","drink"],["taaraa","will you (polite)?"]],
  "'-taaraa?' = will you (polite). Casual is '-taavaa?'.",
  "'-taaraa' = क्या आप ...ेंगे?");
add("Konchem gattiga maatlaadandi", [["Konchem","a little"],["gattiga","loudly"],["maatlaad","speak"],["andi","please"]],
  "'Gattiga' = 'loudly'.",
  "'ज़रा ज़ोर से बोलिए'।");
add("Anniversary shubhakankshalu", [["Anniversary","anniversary"],["shubha","auspicious"],["kankshalu","wishes"]],
  "English words fit freely before 'shubhakankshalu': Anniversary, Birthday, Christmas.",
  "'वर्षगाँठ की शुभकामनाएँ' — अंग्रेज़ी शब्द भी चलता है।");
add("Evaru paadaaru ee paata?", [["Evaru","who"],["paad","sing"],["aaru","they did"],["ee","this"],["paata","song"]],
  "'-aaru' is the polite past for third persons. 'Paadaaru' means 'he/she sang'.",
  "'-आरु' = आदर वाला भूतकाल।");
add("ORS tagandi", [["ORS","ORS"],["tagandi","please drink"]],
  "'Tagandi' is the polite form of 'tagu' (drink), and you can say it with any drink: 'neellu tagandi'.",
  "'ओआरएस पीजिए' — 'tagandi' = पीजिए।");
add("Tinadaaniki em undi?", [["Tin","eat (stem)"],["adaaniki","for"],["em","what"],["undi?","is there?"]],
  "'-adaaniki' = for doing. 'Tinadaaniki em undi?' = what is there for eating. Also 'tagadaaniki em undi?' for drinks.",
  "'-adaaniki' = ...ने के लिए। 'tinadaaniki em undi?' = खाने को क्या है?");
add("Idi chupinchandi", [["Idi","this"],["chupinch","show"],["andi","polite ending"]],
  "'Chupinchu' = to show; 'chuchu' = to see. The extra '-inch' makes it 'cause to see'. '-andi' = polite.",
  "'यह दिखाइए' — 'chupinchu' = दिखाना, 'chusu' = देखना।");
add("Bhojanam chesi vellandi", [["Bhojanam","meal"],["ches","do"],["i","having"],["vell","go"],["andi","please"]],
  "'-i' on a verb = having done. 'chesi vellandi' = after doing, go.",
  "'-i' = करके। 'vellandi' = जाइए।");
add("Homework ayipoyindi", [["Homework","homework"],["ayipo","finish"],["yindi","it did"]],
  "'Ayipoyindi' = finished. The same frame as 'pani ayipoyindi'.",
  "'ayipoyindi' = ख़त्म हो गया। 'homework ayipoyindi' = होमवर्क हो गया।");
add("Naaku vinipinchatam ledu", [["Naaku","to me"],["vinipincha","be heard"],["tam","-ing"],["ledu","isn't"]],
  "'Vinipinchu' is 'to be heard'. '-tam' makes -ing.",
  "'मुझे सुनाई नहीं दे रहा'।");
add("Christmas shubhakankshalu", [["Christmas","Christmas"],["shubha","auspicious"],["kankshalu","wishes"]],
  "The same 'shubhakankshalu' wishes work for every festival, whichever religion.",
  "'क्रिसमस की शुभकामनाएँ' — हर त्योहार पर यही वाक्य चलता है।");
add("Naaku ee step nerpisthaava?", [["Naaku","to me"],["ee","this"],["step","step"],["nerpisth","will teach"],["aava","will you?"]],
  "'Nerpu' is 'teach' and 'nerchuko' is 'learn'. '-aava?' makes it a question.",
  "'नेर्पु' = सिखाना, 'नेर्चुको' = सीखना।");
add("Chali jwaram vachindi", [["Chali","chill"],["jwaram","fever"],["vachindi","came"]],
  "Two nouns can join to give one name: 'chali jwaram' (chill fever). This is the same idea as 'perugu annam'.",
  "'ठंड लगकर बुखार आया' — दो संज्ञाएँ मिलकर एक नाम बनाती हैं।");
add("Tagadaaniki neellu kaavali", [["Taga","drink (stem)"],["daaniki","for"],["neellu","water"],["kaavali","needed"]],
  "'-daaniki' after a stem gives purpose: 'tagadaaniki' (for drinking). It shows why you need something.",
  "'-daaniki' = ...ने के लिए। 'tagadaaniki neellu kaavali' = पीने के लिए पानी चाहिए।");
add("Naaku saree konaali", [["Naaku","to me"],["saree","saree"],["kon","buy"],["aali","must"]],
  "'Naaku ... konaali' = I need to buy. 'Naaku' = to me, so it's the same frame as 'Naaku ee size kaavali'.",
  "'मुझे साड़ी ख़रीदनी है' — 'konu' = ख़रीदना, 'naaku ... konaali'।");
add("Neellu teesukondi", [["Neellu","water"],["teesu","take"],["kondi","please, for yourself"]],
  "'-kondi' = please, for yourself.",
  "'-kondi' = अपने लिए लीजिए।");
add("Pustakam teeyi", [["Pustakam","book"],["teeyi","take out"]],
  "'Teeyi' = take out. The same 'teeyi' appears in 'teesukunnaanu' (taken).",
  "'teeyi' = निकालो। 'pustakam' = किताब।");
add("Sare, pettestaanu", [["Sare","OK"],["pettes","put away"],["taanu","I will"]],
  "'Pettestaanu' is used when ending calls.",
  "'ठीक है, रखती हूँ'।");
add("Pelli koothuru chaala andanga undi", [["Pelli","wedding"],["koothuru","daughter / girl"],["chaala","very"],["andanga","beautifully"],["undi","is"]],
  "'Pelli koothuru' = wedding girl = bride; 'pelli koduku' = groom. 'Andanga undi' praises looks.",
  "'दुल्हन बहुत सुंदर लग रही है' — 'pelli koothuru' = दुल्हन।");
add("TV lo cricket vastundi", [["TV","TV"],["lo","on"],["cricket","cricket"],["vastundi","comes"]],
  "'Vastundi' means 'comes' and is used for programmes on TV.",
  "'वस्तुंदी' = आता है।");
add("Naaku dagguthoo jwaram undi", [["Naaku","to me"],["daggu","cough"],["thoo","with"],["jwaram","fever"],["undi","is"]],
  "'-thoo' (with) joins two problems: 'daggu thoo jwaram'. Use it for anything you want to add together.",
  "'मुझे खाँसी के साथ बुखार है' — '-thoo' = के साथ।");
add("Kalisi tindaam", [["Kalisi","together"],["tin","eat (stem)"],["daam","let's"]],
  "'Kalisi' = together, 'tindaam' = let's eat. Together they invite shared meals, a big thing in Telugu homes.",
  "'kalisi' = साथ, 'tindaam' = चलो खाते हैं। साथ भोजन की सुंदर परंपरा।");
add("Cotton lo undaa?", [["Cotton","cotton"],["lo","in"],["undaa","is there?"]],
  "'-lo' = in, and it also means 'in this material or variety': cotton lo, silk lo, red lo. 'Undaa?' = is it there?",
  "'कॉटन में है क्या?' — '-lo' = में, कपड़े/रंग/साइज़ के साथ भी।");
add("Appudappudu randi", [["Appud","then"],["appudu","then"],["randi","please come"]],
  "Repeating a word gives 'now and then'.",
  "शब्द दोहराने से 'कभी-कभी' बनता है।");
add("Pustakam teravandi", [["Pustakam","book"],["terav","open"],["andi","please"]],
  "'Teravandi' = please open. 'Tera' = open. 'Moosey' = close.",
  "'tera' = खोलना। 'teravandi' = खोलिए।");
add("Missed call vachindi", [["Missed","missed"],["call","call"],["vachindi","came"]],
  "'Vachindi' (came) is used for calls and messages.",
  "'मिस्ड कॉल आया'।");
add("Pelli koduku evaru?", [["Pelli","wedding"],["koduku","son / boy"],["evaru","who"]],
  "'Koduku' = son and 'koothuru' = daughter. 'Evaru' = who, for people.",
  "'दूल्हा कौन है?' — 'koduku' = बेटा, 'evaru' = कौन।");
add("Naaku patha paatalu ishtam", [["Naaku","to me"],["patha","old"],["paatalu","songs"],["ishtam","liked"]],
  "'Patha' is old, 'kottha' is new.",
  "'पाथ' = पुराना, 'कोत्थ' = नया।");
add("Eppati nunchi undi?", [["Eppati","of when"],["nunchi","from"],["undi","is (there)"]],
  "'Nunchi' (from) joins time and place words: 'ninna nunchi' (since yesterday), 'ikkada nunchi' (from here). It is a very handy suffix.",
  "'कब से है?' — 'nunchi' = से।");
add("Oka mudda tinu", [["Oka","one"],["mudda","morsel"],["tinu","eat"]],
  "'Mudda' is a mouthful of rice. 'Oka mudda' = one bite. Parents say it to coax children.",
  "'mudda' = कौर। 'oka mudda tinu' = एक कौर खा। बच्चों को मनाने के लिए।");
add("Ee saree entha ki konnaav?", [["Ee","this"],["saree","saree"],["entha","how much"],["ki","for"],["konnaav","you bought"]],
  "'-ki' after a price = for that price. 'Konnaav' = you bought (casual); polite is 'konnaaru'.",
  "'यह साड़ी कितने में ख़रीदी?' — 'konnaav' = तुमने ख़रीदी, 'konnaaru' = आपने।");
add("Malli randi", [["Malli","again"],["ra","come"],["ndi","please"]],
  "'malli' = again.",
  "'malli' = फिर।");
add("Pen ivvu", [["Pen","pen"],["ivvu","give"]],
  "'Ivvu' = give (casual). With '-andi' becomes polite: 'ivvandi'.",
  "'ivvu' = दो। 'ivvandi' = दीजिए।");
add("Message chesaanu", [["Message","message"],["chesaanu","I did"]],
  "'Message chesaanu' follows the pattern of English noun + 'chesaanu'.",
  "'मैंने मैसेज किया'।");
add("Muhurtham enni gantalaku?", [["Muhurtham","auspicious time"],["enni","how many"],["gantala","hours'"],["ku","at"]],
  "'Enni gantalaku' asks 'at what o'clock?'. It also works for trains, meetings and films.",
  "'मुहूर्त कितने बजे है?' — 'enni gantalaku' = कितने बजे।");
add("Score entha?", [["Score","score"],["entha","how much"]],
  "'Entha' means how much.",
  "'एंथा' = कितना।");
add("Ninna nunchi undi", [["Ninna","yesterday"],["nunchi","from"],["undi","is"]],
  "'Nunchi' links to times: 'ninna nunchi', 'poddu nunchi' (since morning). It gives you 'since' in one step.",
  "'कल से है' — 'nunchi' = से।");
add("Chetitho tinu", [["Cheti","hand (with)"],["tho","with"],["tinu","eat"]],
  "'Cheyyi' is hand, and with '-tho' it becomes 'chetitho'. Telugu changes the end of some nouns before suffixes.",
  "'cheyyi' = हाथ; '-tho' से पहले यह 'cheti' बन जाता है: 'chetitho' = हाथ से।");
add("Ee chokka chaala bagundi", [["Ee","this"],["chokka","shirt"],["chaala","very"],["bagundi","is nice"]],
  "'Chokka' = shirt. 'Chaala bagundi' = very nice, a compliment that fits any clothes or thing.",
  "'यह शर्ट बहुत अच्छी है' — 'chokka' = कमीज़, 'chaala bagundi' = बहुत अच्छा है।");
add("Ee roju guests vastunnaaru", [["Ee roju","today"],["guests","guests"],["vas","come"],["tunnaaru","are doing"]],
  "'-tunnaaru' = they are doing.",
  "'-tunnaaru' = वे कर रहे हैं।");
add("Notes ivvava?", [["Notes","notes"],["iv","give"],["vava","can you?"]],
  "'-ava?' asks 'can you?' casually. 'Ivvava?' = can you give?",
  "'-ava?' = क्या तुम ... सकते हो? 'ivvava?' = दोगे क्या?");
add("Naaku phone cheyyi", [["Naaku","to me"],["phone","phone"],["cheyyi","do"]],
  "'Naaku' means 'to me'. Add the casual 'cheyyi'.",
  "'मुझे फ़ोन करो'।");
add("Akshintalu veyyandi", [["Akshintalu","blessing rice"],["veyy","put"],["andi","please"]],
  "'Veyyandi' is veyyi + '-andi' (polite). Same root as 'muggu veyyi' and 'light veyyi'.",
  "'अक्षत डालिए' — 'veyyi' = डालना।");
add("Evaru gelichaaru?", [["Evaru","who"],["gelich","win"],["aaru","they did"]],
  "'Gelichaaru' is the past of win.",
  "'गेलिचारु' = जीते।");
add("Rendu rojula nunchi daggu undi", [["Rendu","two"],["rojula","days'"],["nunchi","from"],["daggu","cough"],["undi","is"]],
  "'Rojulu' (days) drops to 'rojula' before 'nunchi'. The number goes first: 'moodu rojula nunchi' (for three days).",
  "'दो दिनों से खाँसी है' — 'rojula nunchi' = दिनों से।");
add("Udayam tiffin emiti?", [["Udayam","morning"],["tiffin","breakfast"],["emiti?","what is it?"]],
  "'Emiti?' = what is it? for naming something. 'Em' is shorter and goes before a verb.",
  "'emiti?' = क्या है? किसी चीज़ का नाम पूछने के लिए। 'em' क्रिया से पहले।");
add("Idi maarchi ivvandi", [["Idi","this"],["maarchi","having changed"],["ivv","give"],["andi","polite ending"]],
  "'Maarchi' = having changed. 'X + root-i + ivvandi' = please do X for me: maarchi ivvandi, chesi ivvandi, raasi ivvandi.",
  "'यह बदलकर दीजिए' — 'maarchi ivvandi' = बदलकर दीजिए, '-i' = करके।");
add("Sofa lo kurchondi", [["Sofa","sofa"],["lo","in"],["kurcho","sit"],["ndi","please"]],
  "'-lo' = in or on.",
  "'-lo' = में। 'kurchondi' = बैठिए।");
add("Class ki veltunnaanu", [["Class","class"],["ki","to"],["velt","go"],["unnaanu","I am"]],
  "Same 'X ki veltunnaanu' pattern. Replace X with class, gym, market.",
  "'X ki veltunnaanu' = मैं X को जा रही हूँ।");
add("Nenu vellaanu", [["Nenu","I"],["vell","go"],["aanu","I did"]],
  "'-aanu' marks 'I' in the past.",
  "'मैं गई'।");
add("Pelli bhojanam chaala bagundi", [["Pelli","wedding"],["bhojanam","meal"],["chaala","very"],["bagundi","is good"]],
  "'Bhojanam' is the formal meal; at home people say 'annam' or 'vanta'. 'Pelli' + noun gives wedding things.",
  "'शादी का खाना बहुत अच्छा है' — 'bhojanam' = भोजन।");
add("Six kottaadu!", [["Six","six"],["kott","hit"],["aadu","he did"]],
  "'Kottu' means hit.",
  "'कोट्टु' = मारना।");
add("Doctor ni kalavaali", [["Doctor","doctor"],["ni","(object marker)"],["kalavaali","need to meet"]],
  "'-ni' marks the person you do something to: 'Doctor ni kalavaali', 'Ninnu chusthe santhosham'. Use it after people and things you act on.",
  "'डॉक्टर से मिलना है' — '-ni' = को, कर्म का चिह्न।");
add("Lunch ki em undi?", [["Lunch","lunch"],["ki","for"],["em","what"],["undi?","is there?"]],
  "'-ki' after a meal name means 'for': 'lunch ki', 'raatriki', 'udayaaniki'.",
  "भोजन के नाम के बाद '-ki' = के लिए: 'lunch ki' = लंच में।");
add("Return teesukuntaaraa?", [["Return","return"],["teesukun","take"],["taaraa","will you"]],
  "'Teesuko-' = take for yourself, and '-taaraa?' asks politely 'will you ...?': teesukuntaaraa? istaaraa? vastaaraa?",
  "'रिटर्न लेते हैं क्या?' — '-taaraa' = क्या आप ... गे?");
add("Vaddinchanaa?", [["Vaddinch","serve"],["anaa","shall I?"]],
  "'-anaa' = shall I.",
  "'-anaa' = क्या मैं ...?");
add("Exam baagaa raasaanu", [["Exam","exam"],["baagaa","well"],["raas","write"],["aanu","I did"]],
  "'Raayu' = write. 'Baagaa' = well. 'Raasaanu' = I wrote.",
  "'raayu' = लिखना। 'baagaa' = अच्छे से। 'raasaanu' = लिखा।");
add("Nenu veltaanu", [["Nenu","I"],["vel","go"],["taanu","I will"]],
  "'-taanu' marks 'I will'.",
  "'मैं जाऊँगी'।");
add("Pasupu kumkuma ivvandi", [["Pasupu","turmeric"],["kumkuma","kumkum"],["ivv","give"],["andi","please"]],
  "'Ivvu' = give, polite 'ivvandi'. It builds requests: 'bill ivvandi', 'kaapi ivvandi'.",
  "'हल्दी-कुमकुम दीजिए' — 'ivvu' = देना।");
add("Out ayyaadu", [["Out","out"],["ayy","become"],["aadu","he did"]],
  "'-aadu' is he, '-aanu' is I, '-aav' is you.",
  "'-आडु' वह, '-आनु' मैं, '-आव' तुम।");
add("Hospital ki veldaam", [["Hospital","hospital"],["ki","to"],["veldaam","let's go"]],
  "'Ki' + 'veldaam' is a standard trip phrase: 'Market ki veldaam', 'Hospital ki veldaam'. Use '-ki' for every destination.",
  "'अस्पताल चलते हैं' — '-ki' = को।");
add("Idli ki sambar veyyi", [["Idli","idli"],["ki","to, on"],["sambar","sambar"],["veyyi","put"]],
  "'-ki' also means 'to, onto': 'idli ki sambar veyyi' = pour sambar on the idli.",
  "'-ki' = पर / को: 'idli ki sambar veyyi' = इडली पर सांभर डाल।");
add("Idi alter cheyyandi", [["Idi","this"],["alter","alter"],["cheyy","do"],["andi","polite ending"]],
  "Frame: English word + cheyyandi. Here 'alter' = adjust. Use it with the tailor: 'alter cheyyandi', 'fit cheyyandi'.",
  "'इसे ऑल्टर कीजिए' — अंग्रेज़ी शब्द + 'cheyyandi'।");
add("Fan veyyanaa?", [["Fan","fan"],["veyy","put on"],["anaa","shall I?"]],
  "'-anaa' = shall I.",
  "'-anaa' = क्या मैं ...?");
add("Marks baagaa vachchaayi", [["Marks","marks"],["baagaa","well"],["vachch","come"],["aayi","they did"]],
  "'Vachchaayi' = they came (things, plural). Marks, results, guests (things).",
  "'vachchaayi' = आए (वस्तुएँ बहुवचन)। 'marks vachchaayi' = अंक आए।");
add("Nenu vellanu", [["Nenu","I"],["vella","go"],["nu","I won't"]],
  "'-nu' marks 'I won't'.",
  "'मैं नहीं जाऊँगी'।");
add("Nee puttinaroju eppudu?", [["Nee","your"],["puttina","born"],["roju","day"],["eppudu","when"]],
  "'Puttina roju' = the day born. 'Puttu' = to be born. 'Nee' (your, casual) and 'mee' (polite).",
  "'तुम्हारा जन्मदिन कब है?' — 'puttina roju' = जन्मदिन।");
add("Veganga parigettu", [["Veganga","fast"],["parigettu","run"]],
  "'Veganga' means fast.",
  "'वेगंगा' = तेज़।");
add("Nenu todu vastaanu", [["Nenu","I"],["todu","along"],["vastaanu","will come"]],
  "'Todu' (along, with) is a word on its own: 'todu vachchu' (come along). It differs from '-thoo', which is attached to a name.",
  "'मैं साथ आऊँगी' — 'todu' = साथ में।");
add("Naaku rendu idlilu chaalu", [["Naaku","to me"],["rendu","two"],["idlilu","idlis"],["chaalu","enough"]],
  "'Chaalu' = enough, placed last. 'Rendu' = two. Numbers go before the noun: 'rendu idlilu'.",
  "'chaalu' = बस, अंत में। 'rendu' = दो, संख्या संज्ञा से पहले।");
add("Naa blouse ready ayyindaa?", [["Naa","my"],["blouse","blouse"],["ready","ready"],["ayyind","became"],["aa","question"]],
  "'Ayyindi' = it became or is done, and '-aa' makes it a question: ready ayyindaa? pani ayyindaa? 'Naa' = my.",
  "'मेरा ब्लाउज़ तैयार हो गया क्या?' — 'ayyindi' = हो गया, '-aa' = क्या?");
add("Neellu kaavaalaa?", [["Neellu","water"],["kaavaal","needed"],["aa","?"]],
  "'kaavali' = needed.",
  "'kaavaali' = चाहिए।");
add("Nuvvu first vachchaav", [["Nuvvu","you"],["first","first"],["vachch","come"],["aav","you did"]],
  "'-aav' = you did (casual). 'Vachchaav' = you came. Polite: 'vachchaaru'.",
  "'-aav' = तुमने किया। 'vachchaav' = तुम आए। आदर में 'vachchaaru'।");
add("Nuvvu vellaava?", [["Nuvvu","you"],["vell","go"],["aava?","did you?"]],
  "'-aava?' is the casual past question for 'you'.",
  "'क्या तुम गए?'।");
add("Naa puttinaroju repu", [["Naa","my"],["puttina","born"],["roju","day"],["repu","tomorrow"]],
  "'Naa' = my, 'nee' = your. Noun + time word is a complete sentence with no verb.",
  "'मेरा जन्मदिन कल है' — 'naa' = मेरा।");
add("Nuvvu baaga aadaav", [["Nuvvu","you"],["baaga","well"],["aad","play"],["aav","you did"]],
  "'Aadu' is play.",
  "'आडु' = खेलना।");
add("Waiting room lo kurchondi", [["Waiting room","waiting room"],["lo","in"],["kurchondi","please sit"]],
  "'Kurchondi' is the polite form of 'kurcho' (sit), which you saw in 'Ikkada kurchondi'. '-lo' says where.",
  "'वेटिंग रूम में बैठिए' — '-lo' = में।");
add("Pesarattu tinaalani undi", [["Pesarattu","green gram dosa"],["tin","eat (stem)"],["aalani undi","I feel like"]],
  "'-aalani undi' fits any craving, with the item first. Try 'iskreem tinaalani undi'.",
  "'-aalani undi' = ...ने का मन है। पहले चीज़ का नाम रखें।");
add("Tailor ki ivvaali", [["Tailor","tailor"],["ki","to"],["ivv","give"],["aali","must"]],
  "'-ki' = to someone: tailor ki, amma ki, andariki. '-aali' = must. Use it for tasks like 'tailor ki ivvaali'.",
  "'दर्ज़ी को देना है' — '-ki' = को, '-aali' = ... ना है।");
add("Tappakunda randi", [["Tappakunda","definitely"],["ra","come"],["ndi","please"]],
  "'tappakunda' = definitely.",
  "'tappakunda' = ज़रूर।");
add("Teacher cheppaaru", [["Teacher","teacher"],["chepp","say"],["aaru","they did"]],
  "'Cheppaaru' = they said (polite). Use for elders and teachers.",
  "'cheppaaru' = उन्होंने कहा (आदर)। 'teacher cheppaaru' = टीचर ने कहा।");
add("Nenu vellaledu", [["Nenu","I"],["vell","go"],["aledu","did not"]],
  "'-aledu' is the past negative.",
  "'मैं नहीं गई'।");
add("Cake kosaam", [["Cake","cake"],["kos","cut"],["aam","we did"]],
  "'Kosu' = to cut (fruit, cake, vegetables). 'Kos-aam' = we cut it.",
  "'हमने केक काटा' — 'kosu' = काटना।");
add("Nuvvu cheating chesthunnav", [["Nuvvu","you"],["cheating","cheating"],["ches","do"],["thunnav","are doing"]],
  "English noun plus chesthunnav.",
  "अंग्रेज़ी संज्ञा + 'चेस्थुन्नाव'।");
add("Mee number enti?", [["Mee","your"],["number","number"],["enti","what is"]],
  "'Enti' = 'what is it?' is short for 'emiti'. 'Mee number enti?' asks for a number politely.",
  "'आपका नंबर क्या है?' — 'enti' = क्या है।");
add("Rendu chapatilu chaalu", [["Rendu","two"],["chapatilu","chapatis"],["chaalu","enough"]],
  "Plural of English-origin or Telugu nouns usually adds '-lu': 'chapatilu', 'idlilu', 'dosalu'.",
  "बहुवचन अक्सर '-lu' जोड़ने से बनता है: 'chapatilu', 'idlilu'।");
add("Ee chappalu tight ga unnayi", [["Ee","these"],["chappalu","sandals"],["tight","tight"],["ga","in a way"],["unnayi","are"]],
  "Plural things take 'unnayi' (they are) instead of 'undi'. Chappalu (sandals) is plural, so 'unnayi'.",
  "'ये चप्पलें टाइट हैं' — बहुवचन में 'unnayi', एकवचन में 'undi'।");
add("Konchem sepu undandi", [["Konchem","a little"],["sepu","time"],["und","stay"],["andi","please"]],
  "'undu' = stay or be.",
  "'undu' = रहना।");
add("Telugu lo raayi", [["Telugu","Telugu"],["lo","in"],["raayi","write"]],
  "'-lo' = in (language). 'Telugu lo', 'English lo'. 'Raayi' = write (casual).",
  "'-lo' = में। 'Telugu lo' = तेलुगु में। 'raayi' = लिखो।");
add("Nenu vachaanu", [["Nenu","I"],["vach","come"],["aanu","I did"]],
  "'Vachu' is 'come', the past is 'vachaanu'.",
  "'मैं आई'।");
add("Candles aarpu", [["Candles","candles"],["aarpu","put out"]],
  "'Aarpu' = put out a flame or light. 'Light aapu' (switch off) uses a different verb: aapu = stop.",
  "'मोमबत्तियाँ बुझाओ' — 'aarpu' = बुझाना।");
add("Nenu gelichaanu!", [["Nenu","I"],["gelich","win"],["aanu","I did"]],
  "'-aanu' is I did.",
  "'-आनु' = मैंने किया।");
add("Prescription ivvandi", [["Prescription","prescription"],["ivvandi","please give"]],
  "'Ivvandi' is a flexible request, as in 'Bill ivvandi'. Put any object in front.",
  "'पर्चा दीजिए' — 'ivvandi' = दीजिए।");
add("Kaaram vaddu", [["Kaaram","spice"],["vaddu","not wanted"]],
  "'Vaddu' = I don't want. Place any item before it: 'kaaram vaddu', 'teepi vaddu', 'neellu vaddu'.",
  "'vaddu' = नहीं चाहिए। पहले चीज़: 'kaaram vaddu' = तीखा नहीं चाहिए।");
add("Online lo order chesaanu", [["Online","online"],["lo","in"],["order","order"],["chesaanu","I did"]],
  "'Order chesaanu' = I ordered. '-aanu' = I did, '-aav' = you did, '-aaru' = you (polite). All sit on the root: ches-.",
  "'ऑनलाइन ऑर्डर किया' — '-aanu' = मैंने किया।");
add("Mee aatithyam chaala bagundi", [["Mee","your"],["aatithyam","hospitality"],["chaala","very"],["bagundi","is good"]],
  "'bagundi' = is good.",
  "'aatithyam' = मेहमाननवाज़ी।");
add("English lo ela antaaru?", [["English","English"],["lo","in"],["ela","how"],["ant","say"],["aaru","they (people)"]],
  "'Antaaru' = they say; Telugu uses 'they' for 'one says'. 'Ela' = how.",
  "'antaaru' = (लोग) कहते हैं। 'ela' = कैसे।");
add("Vaallu vachaaru", [["Vaallu","they"],["vach","come"],["aaru","they did"]],
  "'-aaru' is 'they did'.",
  "'वे आए'।");
add("Nuvvu noorellu bratakaali", [["Nuvvu","you"],["noor","hundred"],["ellu","years"],["bratak","live"],["aali","should / may"]],
  "'-aali' on a root = should/may: bratak-aali, cheyy-aali. This is the standard Telugu birthday blessing.",
  "'तुम सौ साल जियो' — '-aali' = 'चाहिए/हो'।");
add("Nuvvu odipoyav", [["Nuvvu","you"],["odi","lose"],["poyav","went"]],
  "'-poyav' shows completion.",
  "'-पोयाव' = पूरा हो गया।");
add("Ee mandu entha?", [["Ee","this"],["mandu","medicine"],["entha","how much"]],
  "'Ee' (this) and 'aa' (that) go before the noun: 'ee mandu', 'aa shop'. 'Entha' asks for a price.",
  "'यह दवा कितने की है?' — 'ee' = यह, 'entha' = कितना।");
add("Chakkera veyyaku", [["Chakkera","sugar"],["veyy","put (stem)"],["aku","don't"]],
  "'-aku' = don't. For polite requests say 'chakkera veyyakandi'.",
  "'-aku' = मत। आदर से 'chakkera veyyakandi' = चीनी मत डालिए।");
add("Naa order ekkada undi?", [["Naa","my"],["order","order"],["ekkada","where"],["undi","is"]],
  "'Naa' = my, so 'naa order', 'naa phone', 'naa bag'. 'Ekkada undi?' = where is it?",
  "'मेरा ऑर्डर कहाँ है?' — 'naa' = मेरा।");
add("Intiki velladaam", [["Inti","house"],["ki","to"],["vella","go"],["daam","let's"]],
  "'-daam' = let's.",
  "'-daam' = चलो।");
add("Ee maata ardham enti?", [["Ee","this"],["maata","word"],["ardham","meaning"],["enti","what"]],
  "'Maata' = word or speech. 'Ardham' = meaning. 'Enti?' = what is it?",
  "'maata' = शब्द/बात। 'ardham' = अर्थ। 'enti?' = क्या है?");
add("Atanu raaledu", [["Atanu","he"],["raa","come"],["ledu","did not"]],
  "'Raaledu' is the past negative of 'raa'.",
  "'वह नहीं आया'।");
add("Gift techaanu", [["Gift","gift"],["tech","bring"],["aanu","I did"]],
  "'Tecchu' = bring: gift techaanu, paalu techaanu. 'Techaava?' = did you bring?",
  "'मैं उपहार लाई' — 'tecchu' = लाना।");
add("Malli okasari aadudaam", [["Malli","again"],["okasari","once"],["aadu","play"],["daam","let's"]],
  "'Okasari' is once.",
  "'ओकसारि' = एक बार।");
add("Idi enduku tiskovaali?", [["Idi","this"],["enduku","why"],["tiskovaali","should take"]],
  "'Enduku' (why) goes before the verb in Telugu: 'Enduku vachchaav?'. Add it to any request to ask for a reason.",
  "'यह क्यों लेना है?' — 'enduku' = क्यों।");
add("Bayata tindaam", [["Bayata","outside"],["tin","eat (stem)"],["daam","let's"]],
  "'Bayata' = outside, and 'tindaam' = let's eat. Say it for restaurants, street stalls or picnics.",
  "'bayata' = बाहर। 'bayata tindaam' = चलो बाहर खाते हैं।");
add("Order eppudu vastundi?", [["Order","order"],["eppudu","when"],["vastundi","will come"]],
  "'Vastundi' = it will come (it, not a person). Compare 'vastaanu' (I will come). Eppudu = when.",
  "'ऑर्डर कब आएगा?' — 'vastundi' = (वह) आएगा, 'vastaanu' = मैं आऊँगी।");
add("Pandaga ki maa intiki randi", [["Pandaga","festival"],["ki","for"],["maa","our"],["inti","house"],["ki","to"],["ra","come"],["ndi","please"]],
  "'-ki' = for or to.",
  "'-ki' = के लिए/को।");
add("Inkosaari cheppandi", [["Inko","another"],["saari","time"],["chepp","say"],["andi","please"]],
  "'Inko saari' = one more time. 'Saari' = time (occasion).",
  "'inko saari' = एक बार और। 'cheppandi' = कहिए।");
add("Nenu tinnaanu", [["Nenu","I"],["tinn","eat"],["aanu","I did"]],
  "'Tinnaanu' is the past of 'tinu'.",
  "'मैंने खाया'।");
add("Paapaki moodu ellu", [["Paapa","baby girl"],["ki","to"],["moodu","three"],["ellu","years"]],
  "Age is 'to X, N years'. 'Vaadiki aidu ellu' = he is five. 'Ellu' = years.",
  "'बच्ची तीन साल की है' — 'paapaki moodu ellu' = बच्ची को तीन साल।");
add("Chess aadataava?", [["Chess","chess"],["aada","play"],["taava","do you"]],
  "'-taava?' is habitual question.",
  "'-ताव?' = क्या तुम करती हो?");
add("Side effects emaina unnaayaa?", [["Side effects","side effects"],["emaina","any"],["unnaayaa","are there?"]],
  "'Emaina' (any) goes before the word it describes. '-aa' at the end makes the question: 'unnaayaa?' (are there?).",
  "'कोई साइड इफेक्ट हैं क्या?' — 'emaina' = कोई, '-aa' = क्या।");
add("Hotel ki velladaam", [["Hotel","restaurant"],["ki","to"],["vella","go (stem)"],["daam","let's"]],
  "In Telugu homes 'hotel' often means a restaurant. '-ki' = to, a place name + 'ki velladaam' = let's go there.",
  "तेलुगु में 'hotel' का अर्थ अक्सर रेस्तराँ होता है। '-ki' = को/तक।");
add("Delivery charge entha?", [["Delivery","delivery"],["charge","charge"],["entha","how much"]],
  "Short question frame: noun + entha? It needs no verb. Use it for fee entha? price entha?",
  "'डिलीवरी चार्ज कितना?' — संज्ञा + 'entha?' काफ़ी है।");
add("Prasadam teesukondi", [["Prasadam","prasadam"],["teesu","take"],["kondi","please"]],
  "'teesukondi' = please take.",
  "'teesukondi' = लीजिए।");
add("Pillalaku tuition undi", [["Pilla","child"],["la","plural"],["ku","to"],["tuition","tuition"],["undi","is"]],
  "'Pillalu' = kids. '-ku' = to: 'pillalaku' = to the kids.",
  "'pillalu' = बच्चे। '-ku' = को। 'pillalaku' = बच्चों को।");
add("Nenu tintaanu", [["Nenu","I"],["tin","eat"],["taanu","I will"]],
  "'Tintaanu' is the future.",
  "'मैं खाऊँगी'।");
add("Gudiki veldaam", [["Gudi","temple"],["ki","to"],["vel","go"],["daam","let's"]],
  "'Gudi' = temple, 'devaalayam' is the formal word. '-ki' = to: gudiki, intiki.",
  "'मंदिर चलें' — 'gudi' = मंदिर।");
add("Naaku vanta cheyyadam ishtam", [["Naaku","to me"],["vanta","cooking"],["cheyya","do"],["dam","-ing"],["ishtam","liked"]],
  "'-dam' makes a verb a noun.",
  "'-दम' क्रिया को संज्ञा बनाता है।");
add("Marala raavaali", [["Marala","again"],["raavaali","must come"]],
  "'Marala' (again) is a common alternative to 'malli'. 'Raavaali' is 'must come', from 'raa' with '-vaali'.",
  "'फिर आना होगा' — 'marala' = फिर से।");
add("Iddariki table kaavali", [["Iddar","two people"],["iki","for"],["table","table"],["kaavali","needed"]],
  "'Iddaru' = two people. '-ki' = for. 'Iddariki' = for two. Use 'mugguriki' for three.",
  "'iddaru' = दो लोग। 'iddariki' = दो के लिए। तीन के लिए 'mugguriki'।");
add("Parcel vachindi", [["Parcel","parcel"],["vach","come"],["indi","it did"]],
  "'Vachindi' = it came. Notice the ending '-indi' for things in the past: vachindi, ayyindi, poyindi.",
  "'पार्सल आ गया' — '-indi' = वस्तु के लिए भूतकाल।");
add("Pooja ki randi", [["Pooja","puja"],["ki","for"],["ra","come"],["ndi","please"]],
  "'-ki' = for.",
  "'-ki' = के लिए।");
add("Repu exam undi", [["Repu","tomorrow"],["exam","exam"],["undi","is"]],
  "'Repu ... undi' = tomorrow there is. 'Repu meeting undi'.",
  "'repu ... undi' = कल ... है।");
add("Nenu tintunnaanu", [["Nenu","I"],["tin","eat"],["tunnaanu","I am"]],
  "'-tunnaanu' is the present continuous.",
  "'मैं खा रही हूँ'।");
add("Gudilo prasaantham ga undi", [["Gudi","temple"],["lo","in"],["prasaantham","peace"],["ga","-ly"],["undi","is"]],
  "'Prasaantham' = calm. Add '-ga undi' to describe the feeling of a place.",
  "'मंदिर में शांति है' — 'prasaantham' = शांति।");
add("Naaku paatalu vinadam ishtam", [["Naaku","to me"],["paatalu","songs"],["vina","listen"],["dam","-ing"],["ishtam","liked"]],
  "'-lu' is plural.",
  "'-लु' बहुवचन।");
add("Vaaram taruvaata raandi", [["Vaaram","week"],["taruvaata","after"],["raandi","please come"]],
  "'Taruvaata' (after) comes after the time: 'vaaram taruvaata' (after a week). 'Raandi' is the polite 'please come'.",
  "'एक हफ्ते बाद आइए' — 'taruvaata' = बाद।");
add("Menu ivvandi", [["Menu","menu"],["ivvandi","please give"]],
  "'Ivvandi' is the polite 'give' for a waiter. Add 'konchem' to soften it.",
  "'ivvandi' = कृपया दीजिए। वेटर से आदर से माँगें।");
add("Parcel teesukunnaava?", [["Parcel","parcel"],["teesukunn","took"],["aava","did you (casual)"]],
  "'Teesukunnaava?' = did you take it? Root 'teesuk-' + '-unnaava' (casual). Polite: 'teesukunnaara?'.",
  "'पार्सल ले लिया?' — 'teesukunnaava' = तुमने लिया? आदर: 'teesukunnaara'।");
add("Kurchoni maatlaadudaam", [["Kurchoni","having sat"],["maatlaad","talk"],["udaam","let's"]],
  "'-udaam' = let's.",
  "'-udaam' = चलो।");
add("Phone chesthaanu", [["Phone","phone"],["ches","do"],["thaanu","I will"]],
  "'Phone chesthaanu' = I'll call. 'Phone chesaanu' = I called.",
  "'phone chesthaanu' = फ़ोन करूँगी। 'phone chesaanu' = फ़ोन किया।");
add("Nuvvu tintaava?", [["Nuvvu","you"],["tin","eat"],["taava?","will you?"]],
  "'-taava?' asks 'will you?'.",
  "'क्या तुम खाओगे?'।");
add("Devudiki dandam pettu", [["Devudi","God's"],["ki","to"],["dandam","bow"],["pettu","put / offer"]],
  "'Devudu' = God. '-udu' becomes '-udi' before '-ki': devudiki, Vinayakudiki.",
  "'भगवान को प्रणाम करो' — 'devudu' = भगवान।");
add("Nenu muggulu vestaanu", [["Nenu","I"],["muggulu","rangoli"],["ves","put"],["taanu","I do"]],
  "'Veyyi' becomes 'ves-'.",
  "'वेय्यि' का 'वेस-' हो जाता है।");
add("Rest teesukondi", [["Rest","rest"],["teesu","take"],["kondi","please (for yourself)"]],
  "'Teesukondi' means 'please take for yourself'. It works with 'rest', 'photo' and 'breath'.",
  "'आराम कीजिए' — 'teesukondi' = ले लीजिए।");
add("Special emiti?", [["Special","special"],["emiti?","what is it?"]],
  "'Emiti?' = what is it? Put any noun before it.",
  "'emiti?' = क्या है? पहले कोई भी संज्ञा लगाएँ।");
add("Order cancel cheyyandi", [["Order","order"],["cancel","cancel"],["cheyy","do"],["andi","polite ending"]],
  "English word + 'cheyyandi' = please do it: cancel, scan, sign. Replace 'cheyyandi' with 'cheyyi' for casual.",
  "'ऑर्डर रद्द कीजिए' — 'cheyyandi' = कीजिए, 'cheyyi' = करो।");
add("Em kaavaalo cheppandi", [["Em","what"],["kaavaal","needed"],["o","whatever"],["chepp","tell"],["andi","please"]],
  "'-o' = whatever.",
  "'-o' = जो भी।");
add("Phone ettu", [["Phone","phone"],["ettu","lift"]],
  "'Ettu' = lift. 'Phone ettu' = answer. Polite 'ettandi'.",
  "'ettu' = उठाओ। 'phone ettu' = फ़ोन उठाओ।");
add("Nenu chustaanu", [["Nenu","I"],["chus","see"],["taanu","I will"]],
  "'Chustaanu' is the future of 'chudu'.",
  "'मैं देखूँगी'।");
add("Prasaadam teesukondi", [["Prasaadam","prasadam"],["teesu","take"],["kondi","please (polite)"]],
  "'-kondi' = polite request for yourself. 'Teesuko' is the casual form.",
  "'प्रसाद लीजिए' — '-kondi' = 'लीजिए'।");
add("Mokkalaku neellu posthaanu", [["Mokkala","plants'"],["ku","to"],["neellu","water"],["pos","pour"],["thaanu","I do"]],
  "'-ku' means to.",
  "'-कु' = को।");
add("Ee roju leave teesukuntaanu", [["Ee","this"],["roju","day"],["leave","leave"],["teesu","take"],["kuntaanu","I will (for myself)"]],
  "'Ee roju' is 'today' (this day). 'Teesukuntaanu' means 'I will take it for myself'.",
  "'आज छुट्टी लूँगी' — 'ee roju' = आज।");
add("Oka plate biryani ivvandi", [["Oka","one"],["plate","plate"],["biryani","biryani"],["ivvandi","please give"]],
  "Order pattern: number + 'plate' + dish + 'ivvandi'. Change the number and dish.",
  "ऑर्डर का ढाँचा: संख्या + 'plate' + व्यंजन + 'ivvandi'।");
add("Vere vastuvu vachindi", [["Vere","other"],["vastuvu","item"],["vach","come"],["indi","it did"]],
  "'Vastuvu' = item or thing. 'Vere' = different. Together they report a wrong item.",
  "'दूसरी चीज़ आ गई' — 'vastuvu' = चीज़, 'vere' = दूसरा।");
add("Tinnaaraa?", [["Tinnaar","you ate (polite)"],["aa","?"]],
  "Polite of 'thinnaava'.",
  "विनम्र रूप।");
add("Nenu chustunnaanu", [["Nenu","I"],["chus","see"],["tunnaanu","I am"]],
  "'-tunnaanu' = present continuous.",
  "'मैं देख रही हूँ'।");
add("Kobbari kaaya kottaanu", [["Kobbari","coconut"],["kaaya","fruit / nut"],["kott","strike"],["aanu","I did"]],
  "'Kottu' = hit or break. 'Kobbari kaaya kottu' is the offering. '-aanu' = I did.",
  "'मैंने नारियल फोड़ा' — 'kottu' = मारना/फोड़ना।");
add("Nenu thota pani chestaanu", [["Nenu","I"],["thota","garden"],["pani","work"],["ches","do"],["taanu","I will"]],
  "Noun + pani.",
  "संज्ञा + पनि।");
add("Jalubu taggindaa?", [["Jalubu","cold"],["taggindaa","has it reduced?"]],
  "Add '-aa' to a past verb for a question: 'taggindaa?' (has it reduced?). Use it for any 'has it happened?' question.",
  "'जुकाम कम हुआ?' — '-aa' = क्या।");
add("Rendu idlilu ivvandi", [["Rendu","two"],["idlilu","idlis"],["ivvandi","please give"]],
  "Numbers before the noun and the polite 'ivvandi' at the end: that's all you need to order.",
  "संख्या संज्ञा से पहले और अंत में 'ivvandi'; ऑर्डर के लिए इतना काफ़ी।");
add("Idi pagilipoyindi", [["Idi","this"],["pagili","break"],["poyindi","went"]],
  "'-ipoyindi' = completely happened, with a sense of finality: pagilipoyindi (broke), ayipoyindi (finished).",
  "'यह टूट गया' — '-ipoyindi' = पूरी तरह हो गया।");
add("Appude veltunnaaraa?", [["Appude","already"],["vel","go"],["tunnaaraa","are you doing?"]],
  "'appude' = already.",
  "'appude' = अभी से।");
add("Kaasepu tarvaata call chesthaanu", [["Kaasepu","a while"],["tarvaata","after"],["call","call"],["ches","do"],["thaanu","I will"]],
  "'Tarvaata' = after. 'Kaasepu' = a short while.",
  "'tarvaata' = बाद में। 'kaasepu' = थोड़ी देर।");
add("Chudandi", [["Chud","see"],["andi","please"]],
  "'-andi' makes a polite command.",
  "'देखिए'।");
add("Harathi ivvandi", [["Harathi","harathi"],["ivv","give"],["andi","please"]],
  "'Ivvu' = give. '-andi' makes it polite. Used with elders, priests or guests.",
  "'आरती दीजिए' — 'ivvandi' = दीजिए।");
add("Saayantram park ki veldaam", [["Saayantram","evening"],["park","park"],["ki","to"],["vel","go"],["daam","let's"]],
  "'-ki' means 'to' after a place, so 'park ki' is 'to the park'. Add '-daam' to a verb root like 'vel' (go) for 'let's go'.",
  "'-कि' = को।");
add("Baagaa unnaavaa?", [["Baagaa","well"],["unnaavaa","are you? (casual)"]],
  "'Unnaavaa?' is the casual 'are you?', and 'unnaaraa?' is the polite one. Use it with 'baagaa' for 'well'.",
  "'ठीक हो?' — 'unnaavaa' = क्या हो?");
add("Kaaram takkuva ga cheyyandi", [["Kaaram","spice"],["takkuva","less"],["ga","-ly"],["cheyyandi","please do"]],
  "'Takkuva ga cheyyandi' = please make it less. '-ga' turns a word into 'in a way'.",
  "'takkuva ga cheyyandi' = कम करके बनाइए। '-ga' = ... तरह से।");
add("Refund eppudu vastundi?", [["Refund","refund"],["eppudu","when"],["vastundi","will come"]],
  "Ask when with 'eppudu': refund eppudu vastundi? bus eppudu vastundi? Keep the verb at the end.",
  "'रिफ़ंड कब आएगा?' — 'eppudu' = कब।");
add("Maa intlo kukka undi", [["Maa","our"],["int","house"],["lo","in"],["kukka","dog"],["undi","is"]],
  "'kukka' = dog.",
  "'kukka' = कुत्ता।");
add("Nenu maatladutunnaanu", [["Nenu","I"],["maatladu","speak"],["tunnaanu","I am"]],
  "'Nenu' = I. 'Maatladu' = speak.",
  "'nenu' = मैं। 'maatladu' = बोलना।");
add("Nenu cheptaanu", [["Nenu","I"],["chep","tell"],["taanu","I will"]],
  "'Cheptaanu' is the future of 'cheppu'.",
  "'मैं बताऊँगी'।");
add("Pujari garu ekkada?", [["Pujari","priest"],["garu","(respect)"],["ekkada","where"]],
  "'-garu' after a name or title adds respect: pujari garu, amma garu. A short sentence needs no verb.",
  "'पुजारी जी कहाँ हैं?' — 'garu' = 'जी'।");
add("Naaku eeta raadu", [["Naaku","to me"],["eeta","swimming"],["raadu","not known"]],
  "'Raadu' negative.",
  "'राडु' = नहीं आता।");
add("Ippudu ela undi?", [["Ippudu","now"],["ela","how"],["undi","is"]],
  "'Ela undi?' asks 'how is it?'. Put 'ippudu' before to ask about now.",
  "'अब कैसा है?' — 'ela undi' = कैसा है।");
add("Kaaram lekunda cheyyandi", [["Kaaram","spice"],["lekunda","without"],["cheyyandi","please make"]],
  "'-lekunda' = without. 'Uppu lekunda' = without salt. A helpful word for dietary needs.",
  "'lekunda' = बिना। 'uppu lekunda' = बिना नमक के।");
add("Maa address idi", [["Maa","our"],["address","address"],["idi","this is"]],
  "'Maa' = our (not including the listener) and 'naa' = my. So maa address, maa intiki.",
  "'यह हमारा पता है' — 'maa' = हमारा।");
add("Kukkani walk ki teesukelta", [["Kukka","dog"],["ni","(object)"],["walk","walk"],["ki","to"],["teesukelta","I will take"]],
  "'-ni' = object.",
  "'-ni' = को।");
add("Voice sarigga raavatledu", [["Voice","voice"],["sarigga","properly"],["raav","come"],["atledu","is not now"]],
  "'Sarigga' = properly. 'Raavatledu' = isn't coming.",
  "'sarigga' = ठीक से। 'raavatledu' = नहीं आ रहा।");
add("Cheppakandi", [["Cheppa","tell"],["kandi","please don't"]],
  "'-kandi' means 'please don't'.",
  "'मत बताइए'।");
add("Gantalu mogutunnayi", [["Gantalu","bells"],["mogu","ring"],["tunnayi","they are doing"]],
  "'Gantalu' also means hours (the word is the same: ghanta). Context tells you which.",
  "'घंटियाँ बज रही हैं' — 'ganta' = घंटा/घंटी।");
add("Friends tho cinema ki veltaanu", [["Friends","friends"],["tho","with"],["cinema","movie"],["ki","to"],["vel","go"],["taanu","I do"]],
  "'-tho' with.",
  "'-थो' = के साथ।");
add("Konchem tagginattu undi", [["Konchem","a little"],["taggi","reduced"],["nattu","as if"],["undi","is"]],
  "'-nattu undi' means 'it seems like': 'tagginattu undi' (seems reduced). Use it with any verb to show a guess.",
  "'थोड़ा कम हुआ लगता है' — '-nattu undi' = ऐसा लगता है।");
add("Parcel cheyyandi", [["Parcel","takeaway pack"],["cheyyandi","please do"]],
  "'Parcel' is the common word for takeaway, with 'cheyyandi' to ask for it. English words + 'cheyyi' is a handy trick.",
  "'parcel' = टेकअवे, 'cheyyandi' = कर दीजिए। अंग्रेज़ी शब्द + 'cheyyi' आसान तरीका।");
add("Gate daggara pettandi", [["Gate","gate"],["daggara","near"],["pett","put"],["andi","polite ending"]],
  "'Daggara' = near or beside, comes after the noun: gate daggara, intlo daggara. 'Pettandi' = please put.",
  "'गेट के पास रख दीजिए' — 'daggara' = के पास, संज्ञा के बाद आता है।");
add("Signal ledu", [["Signal","signal"],["ledu","there isn't"]],
  "'X ledu' = there is no X. 'Net ledu', 'neellu ledu'.",
  "'ledu' = नहीं है। 'signal ledu' = सिग्नल नहीं है।");
add("Nenu istaanu", [["Nenu","I"],["istaanu","will give"]],
  "'Istaanu' is the future of 'ivvu'.",
  "'मैं दूँगी'।");
add("Moodu pradakshinalu chesaanu", [["Moodu","three"],["pradakshinalu","rounds"],["ches","do"],["aanu","I did"]],
  "Number + plural noun + verb: moodu pradakshinalu chesaanu. 'Pradakshina' = walking around the deity.",
  "'मैंने तीन परिक्रमाएँ कीं' — गिनती + संज्ञा + क्रिया।");
add("Nenu kottha recipe try chesthaanu", [["Nenu","I"],["kottha","new"],["recipe","recipe"],["try","try"],["ches","do"],["thaanu","I will"]],
  "English plus ches.",
  "अंग्रेज़ी + चेस।");
add("Naaku spa ki vellaali", [["Naaku","to me"],["spa","spa"],["ki","to"],["vellaali","need to go"]],
  "'Vellaali' = need to go; it goes with '-ki' for any place. The plan appears with 'naaku' first.",
  "'मुझे स्पा जाना है' — 'vellaali' = जाना है।");
add("Neellu ivvandi", [["Neellu","water"],["ivvandi","please give"]],
  "'Neellu' is plural-looking but means water. Short polite requests: item + 'ivvandi'.",
  "'neellu' = पानी। छोटा विनम्र अनुरोध: चीज़ + 'ivvandi'।");
add("Vachaaka phone cheyyandi", [["Vachaaka","after coming"],["phone","phone"],["cheyy","do"],["andi","polite ending"]],
  "'-aaka' on a root = after doing: vachaaka (after arriving), tinnaaka (after eating).",
  "'आने के बाद फ़ोन कीजिए' — '-aaka' = के बाद।");
add("Kukka arustondi", [["Kukka","dog"],["arus","bark"],["tondi","is doing"]],
  "'-tondi' = it is doing.",
  "'-tondi' = रहा है।");
add("Net slow ga undi", [["Net","net"],["slow","slow"],["ga","-ly"],["undi","is"]],
  "English word + '-ga undi' = it is that way.",
  "'-ga undi' = ... है। 'slow ga undi' = धीमा है।");
add("Nenu ivvanu", [["Nenu","I"],["ivva","give"],["nu","I won't"]],
  "'-nu' = 'I won't'.",
  "'मैं नहीं दूँगी'।");
add("Darshanam ayyindi", [["Darshanam","darshan"],["ayyindi","it happened"]],
  "'Ayyindi' = it happened/done. 'Darshanam ayyindi' is the way to say you got to see the god.",
  "'दर्शन हो गए' — 'ayyindi' = 'हो गया'।");
add("Ee color neeku baaga suit avuthundi", [["Ee","this"],["color","colour"],["neeku","to you"],["baaga","well"],["suit","suit"],["avuthundi","becomes"]],
  "'Suit avu' suits.",
  "'सूट अवु' = जँचना।");
add("Naaku massage kaavali", [["Naaku","to me"],["massage","massage"],["kaavali","needed"]],
  "'Naaku X kaavali' is the plain 'I want X'. 'Kaavali' is used for nouns.",
  "'मुझे मालिश चाहिए' — 'kaavali' = चाहिए।");
add("Bill nenu istaanu", [["Bill","bill"],["nenu","I"],["is","give (stem)"],["taanu","I will"]],
  "'Istaanu' = I'll give. Payment is 'giving' in Telugu. 'Nenu' = I.",
  "'istaanu' = मैं दूँगी। 'nenu' = मैं।");
add("Door bell kottandi", [["Door","door"],["bell","bell"],["kott","hit"],["andi","polite ending"]],
  "'Kottu' = hit or strike; for bells it means ring. Polite form: kottandi. Also 'tala kottu'.",
  "'घंटी बजाइए' — 'kottu' = मारना, घंटी के लिए बजाना।");
add("Kukka ki annam pettu", [["Kukka","dog"],["ki","to"],["annam","rice"],["pettu","put"]],
  "'pettu' = serve.",
  "'pettu' = डालो।");
add("WiFi connect cheyyi", [["WiFi","WiFi"],["connect","connect"],["cheyyi","do"]],
  "'Cheyyi' = do (casual). English verb + 'cheyyi'.",
  "'cheyyi' = करो। अंग्रेज़ी क्रिया + 'cheyyi'।");
add("Nenu ichaanu", [["Nenu","I"],["ich","give"],["aanu","I did"]],
  "The past of 'ivvu' is 'ichaanu'.",
  "'मैंने दिया'।");
add("Darshanam ki line pedda ga undi", [["Darshanam","darshan"],["ki","for"],["line","queue"],["pedda","big"],["ga","-ly"],["undi","is"]],
  "'Pedda' = big or long. 'Line pedda ga undi' means a long queue.",
  "'दर्शन की कतार लंबी है' — 'pedda' = बड़ा/लंबा।");
add("Ee bottu chaala andanga undi", [["Ee","this"],["bottu","bindi"],["chaala","very"],["andanga","prettily"],["undi","is"]],
  "'Bottu' is bindi.",
  "'बोट्टु' = बिंदी।");
add("Thala massage cheyyava?", [["Thala","head"],["massage","massage"],["cheyyava","shall I do?"]],
  "'-ava?' at the end of a root asks 'shall I?': 'cheyyava?', 'techchava?'. It is a lovely offer form.",
  "'सिर की मालिश कर दूँ?' — '-ava?' = क्या मैं करूँ।");
add("Ee roju treat naadi", [["Ee roju","today"],["treat","treat"],["naadi","mine"]],
  "'Naadi' = mine. 'Needi' = yours. A neat way to claim or offer.",
  "'naadi' = मेरा। 'needi' = तेरा।");
add("Intlo evaru ledu", [["Intlo","at home"],["evaru","anyone"],["ledu","is not"]],
  "'Evaru ledu' = no one is there. 'Evaru' = who or anyone. Works for 'intlo evaru ledu'.",
  "'घर में कोई नहीं है' — 'evaru ledu' = कोई नहीं।");
add("Phone charge ayipoyindi", [["Phone","phone"],["charge","charge"],["ayipo","finish"],["yindi","it did"]],
  "'Ayipoyindi' = got finished. Same as 'pani ayipoyindi'.",
  "'ayipoyindi' = ख़त्म हो गया। चार्ज ख़त्म हो गया।");
add("Nenu teesukunnaanu", [["Nenu","I"],["teesukunn","take"],["aanu","I did"]],
  "'Teesukovadam' is 'to take'.",
  "'मैंने ले लिया'।");
add("Mokku theerchukunnaanu", [["Mokku","vow"],["theerchu","fulfil"],["kunnaanu","I did (for myself)"]],
  "'-kunnaanu' = I did it for myself: theerchu-kunnaanu, chadu-vukunnaanu. Compare '-kondi'.",
  "'मैंने मन्नत पूरी की' — '-kunnaanu' = अपने लिए किया।");
add("Ee gaajulu chaala baagunnayi", [["Ee","these"],["gaajulu","bangles"],["chaala","very"],["baagu","good"],["nnayi","are"]],
  "'Ee' this/these.",
  "'ई' = यह/ये।");
add("Nenu kaallu ottutaanu", [["Nenu","I"],["kaallu","legs or feet"],["ottu","press"],["taanu","I will"]],
  "'Ottu' means press or squeeze. 'Kaallu ottu' is the common way to say 'massage the feet'.",
  "'मैं पैर दबा दूँगी' — 'ottu' = दबाना।");
add("Idi em kura?", [["Idi","this"],["em","what"],["kura","curry"]],
  "'Em kura?' = what curry? 'Em' before a noun asks 'what kind of'.",
  "'em kura?' = कौन सी सब्ज़ी? 'em' संज्ञा से पहले = कैसा/कौन सा।");
add("Repu vachi ivvandi", [["Repu","tomorrow"],["vachi","having come"],["ivv","give"],["andi","polite ending"]],
  "Chaining: root-i + another verb: vachi ivvandi (come and give), chusi cheppandi (see and tell).",
  "'कल आकर दीजिए' — '-i' = करके, दो क्रियाएँ जोड़ने के लिए।");
add("Kaakulu vachaayi", [["Kaakulu","crows"],["vach","come"],["aayi","they did"]],
  "'-aayi' = they (things) did.",
  "'kaakulu' = कौवे।");
add("Charger ekkada undi?", [["Charger","charger"],["ekkada","where"],["undi","is"]],
  "'X ekkada undi?' = where is X?",
  "'X ekkada undi?' = X कहाँ है?");
add("Idi teesukoni vellu", [["Idi","this"],["teesukoni","having taken"],["vellu","go"]],
  "'-koni' means 'and then'.",
  "'इसे लेकर जाओ'।");
add("Devudu chusukuntaadu", [["Devudu","God"],["chusu","see / look after"],["kuntaadu","he will (for us)"]],
  "'Chusukuntaadu' = he will look after (for us). Telugu uses 'see' (chuchu) for caring.",
  "'भगवान देख लेंगे' — 'chusukuntaadu' = ध्यान रखेंगे।");
add("Ee haircut neeku baagundi", [["Ee","this"],["haircut","haircut"],["neeku","on you"],["baagundi","is good"]],
  "'Neeku' on you.",
  "'नीकु' = तुम पर।");
add("Face pack veskunnaanu", [["Face pack","face pack"],["vesku","put on myself"],["nnaanu","I have"]],
  "'Veskunnaanu' means 'I have put on'. It uses 'vesku-' (for yourself) and the 'have done' ending.",
  "'मैंने फेस पैक लगाया है' — 'veskunnaanu' = लगा लिया है।");
add("Konchem ikkadiki raandi", [["Konchem","a little"],["ikkadiki","to here"],["raandi","please come"]],
  "'Ikkadiki' = to here. '-ki' marks movement towards.",
  "'ikkadiki' = यहाँ। '-ki' = की ओर।");
add("Order lo okati takkuva undi", [["Order","order"],["lo","in"],["okati","one"],["takkuva","less"],["undi","is"]],
  "'Takkuva undi' = there is less. Say 'okati takkuva' for 'one less'. Compare 'ekkuva undi'.",
  "'ऑर्डर में एक कम है' — 'takkuva' = कम।");
add("Chilaka maatlaadutondi", [["Chilaka","parrot"],["maatlaad","talk"],["utondi","is doing"]],
  "'-utondi' = it is doing.",
  "'chilaka' = तोता।");
add("Charging pettu", [["Charging","charging"],["pettu","put"]],
  "'Pettu' = put. 'Charging pettu' = put on charge.",
  "'pettu' = लगाओ। 'charging pettu' = चार्ज पर लगाओ।");
add("Nenu chesaanu", [["Nenu","I"],["ches","do"],["aanu","I did"]],
  "'Chesaanu' is the past of 'cheyyi'.",
  "'मैंने किया'।");
add("Pooja ayyindaa?", [["Pooja","puja"],["ayyind","has happened"],["aa","? (question)"]],
  "'-aa' at the end turns a sentence into a yes/no question: ayyindaa?, undaa?, vastaavaa?",
  "'पूजा हो गई?' — 'aa' = क्या (प्रश्न)।");
add("Ee roju enti special?", [["Ee","this"],["roju","day"],["enti","what"],["special","special"]],
  "'Enti' what.",
  "'एंटि' = क्या।");
add("Sunscreen raasukondi", [["Sunscreen","sunscreen"],["raasu","apply"],["kondi","please (for yourself)"]],
  "'Raasu' means to apply or smear, and also to write. It takes '-kondi' when you apply to yourself.",
  "'सनस्क्रीन लगा लीजिए' — 'raasu' = लगाना।");
add("Maa order inka raaledu", [["Maa","our"],["order","order"],["inka","yet"],["raa","come (stem)"],["ledu","has not"]],
  "'Raaledu' = has not come. '-ledu' after a stem = hasn't happened.",
  "'raaledu' = नहीं आया। क्रिया के बाद '-ledu' = नहीं हुआ।");
add("Cash on delivery undaa?", [["Cash","cash"],["on","on"],["delivery","delivery"],["undaa","is there?"]],
  "'Undaa?' = is there? An easy way to ask about services and options.",
  "'कैश ऑन डिलीवरी है क्या?' — 'undaa' = है क्या?");
add("Pilli nidra potondi", [["Pilli","cat"],["nidra","sleep"],["po","go"],["tondi","is doing"]],
  "'nidra po' = sleep.",
  "'nidra po' = सो रही।");
add("Battery takkuva undi", [["Battery","battery"],["takkuva","less"],["undi","is"]],
  "'Takkuva' = less. 'Ekkuva' = more.",
  "'takkuva' = कम। 'ekkuva' = ज़्यादा।");
add("Nenu cheyyanu", [["Nenu","I"],["cheyya","do"],["nu","I won't"]],
  "'-nu' = 'I won't'.",
  "'मैं नहीं करूँगी'।");
add("Tulasi kota daggara deepam pettu", [["Tulasi","tulasi"],["kota","platform"],["daggara","near"],["deepam","lamp"],["pettu","put"]],
  "'Daggara' = near, 'daggara unnaanu' = I am near. 'Kota' is a raised platform or fort.",
  "'तुलसी चौरे के पास दीया रखो' — 'daggara' = पास।");
add("Kottha chappulu konnanu", [["Kottha","new"],["chappulu","slippers"],["konnanu","I bought"]],
  "'Kottha' new.",
  "'कोत्थ' = नया।");
add("Poddunne lechi yoga cheddaam", [["Poddunne","early in the morning"],["lechi","after getting up"],["yoga","yoga"],["cheddaam","let's do"]],
  "'Lechi' (having got up) joins two actions: 'lechi yoga cheddaam'. The '-i' form of a verb means 'and then'.",
  "'सुबह उठकर योग करें' — 'lechi' = उठकर।");
add("Current poyindi", [["Current","electricity"],["poyindi","went"]],
  "'Poyindi' = went. Electricity 'went' = power cut. Compare 'dabbulu poyaayi'.",
  "'बिजली चली गई' — 'poyindi' = चली गई।");
add("Fan pani cheyyatledu", [["Fan","fan"],["pani","work"],["cheyy","do"],["atledu","not doing"]],
  "'-atledu' = is not doing.",
  "'-atledu' = नहीं कर रहा।");
add("Message pettu", [["Message","message"],["pettu","put"]],
  "'Message pettu' = leave a message. 'Pettu' also means 'put'.",
  "'pettu' = डालो। 'message pettu' = मैसेज भेजो।");
add("Nenu cheyyalenu", [["Nenu","I"],["cheyya","do"],["lenu","can't"]],
  "'-lenu' = 'I can't'.",
  "'मैं नहीं कर सकती'।");
add("Nenu jada vesukuntaanu", [["Nenu","I"],["jada","braid"],["vesuku","put on"],["ntaanu","I will"]],
  "'-ku' for oneself.",
  "'-कु' = अपने लिए।");
add("Dhyaanam chesthe manasu prashantam", [["Dhyaanam","meditation"],["chesthe","if you do"],["manasu","mind"],["prashantam","calm"]],
  "'Chesthe' = 'if you do'. This 'if/when' form is made by adding '-te' to the verb root.",
  "'ध्यान करने से मन शांत' — 'chesthe' = करने पर।");
add("Anni ruchigaa unnayi", [["Anni","all"],["ruchi","taste"],["gaa","-ly"],["unnayi","are"]],
  "'Anni' = all things. 'Unnayi' = are. Plural agreement.",
  "'anni' = सब चीज़ें। 'unnayi' = हैं।");
add("Bulb kaalipoyindi", [["Bulb","bulb"],["kaali","burn"],["poyindi","went"]],
  "'-poyindi' = went (finished).",
  "'poyindi' = हो गया।");
add("WhatsApp lo pettandi", [["WhatsApp","WhatsApp"],["lo","in"],["pett","put"],["andi","please"]],
  "'Lo' = in. 'WhatsApp lo' = on WhatsApp.",
  "'lo' = में। 'WhatsApp lo' = व्हाट्सऐप पर।");
add("Nenu cheyyaledu", [["Nenu","I"],["cheyya","do"],["ledu","did not"]],
  "'-ledu' for past negative.",
  "'मैंने नहीं किया'।");
add("Subha saayantram", [["Subha","auspicious"],["saayantram","evening"]],
  "'Subha' + any time of day: subha udayam, subha saayantram, subha raatri. Same pattern as 'Subhodayam'.",
  "'शुभ संध्या' — 'subha' = शुभ।");
add("Eppudu ready avuthav?", [["Eppudu","when"],["ready","ready"],["avu","become"],["thav","you will"]],
  "'Avu' become.",
  "'अवु' = होना।");
add("Naaku oka brake kaavali", [["Naaku","to me"],["oka","one"],["brake","break"],["kaavali","needed"]],
  "'Oka' means 'one' and also 'a'. 'Oka brake' is 'a break', and 'kaavali' states the need.",
  "'मुझे एक ब्रेक चाहिए' — 'oka' = एक।");
add("Bill entha ayyindi?", [["Bill","bill"],["entha","how much"],["ayyindi?","has it become?"]],
  "'Entha ayyindi?' = how much has it become? Used for totals.",
  "'entha ayyindi?' = कितना हुआ? कुल रकम पूछने के लिए।");
add("Neellu raavatledu", [["Neellu","water"],["raa","come"],["vatledu","is not (happening)"]],
  "'Raa' = come, + '-vatledu' = is not coming. Used for water, power, network. Plural subject, but same ending.",
  "'पानी नहीं आ रहा' — 'raavatledu' = नहीं आ रहा।");
add("Tap kaarutondi", [["Tap","tap"],["kaaru","leak"],["tondi","is doing"]],
  "'kaaru' = leak.",
  "'kaaru' = टपकना।");
add("Location pampandi", [["Location","location"],["pamp","send"],["andi","please"]],
  "'Pampu' = send. 'Pampandi' = polite.",
  "'pampu' = भेजना। 'pampandi' = भेजिए।");
add("Neeku telusaa?", [["Neeku","to you"],["telusaa?","is it known?"]],
  "'-aa?' makes a yes/no question.",
  "'क्या तुम्हें पता है?'।");
add("Aashirvadinchandi", [["Aashirvadinch","bless"],["andi","please"]],
  "Telugu turns 'aashirvaadam' (a blessing) into a verb: aashirvadinchu. '-andi' makes it a polite ask.",
  "'आशीर्वाद दीजिए' — '-andi' = कीजिए।");
add("Ee saree kattukuntaanu", [["Ee","this"],["saree","saree"],["kattuku","tie on"],["ntaanu","I will"]],
  "'Kattu' tie.",
  "'कट्टु' = बाँधना।");
add("Nenu inka lesthaanu", [["Nenu","I"],["inka","still or soon"],["lesthaanu","will get up"]],
  "'Inka' means 'still' or 'soon' by context. 'Lesthaanu' (I will get up) comes from 'lechu'.",
  "'मैं अभी उठूँगी' — 'inka' = अभी/और।");
add("Ice cream tindaamaa?", [["Ice cream","ice cream"],["tin","eat (stem)"],["daam","let's"],["aa?","shall we?"]],
  "'-daam' + 'aa?' turns 'let's' into 'shall we?'.",
  "'-daam' + 'aa?' = चलें? 'let's' से 'shall we?' बन जाता है।");
add("Plumber ki phone cheyyi", [["Plumber","plumber"],["ki","to"],["phone","phone"],["cheyyi","do (casual)"]],
  "'Cheyyi' = do (casual command). 'X ki phone cheyyi' = call X. Polite: cheyyandi.",
  "'प्लंबर को फ़ोन करो' — 'cheyyi' = करो, 'cheyyandi' = कीजिए।");
add("Electrician ki phone cheyyi", [["Electrician","electrician"],["ki","to"],["phone","phone"],["cheyyi","do"]],
  "'-ki' = to.",
  "'phone cheyyi' = फोन करो।");
add("Mee number ivvandi", [["Mee","your (polite)"],["number","number"],["iv","give"],["vandi","please"]],
  "'Mee' = your (polite). 'Ivvandi' = please give.",
  "'mee' = आपका। 'ivvandi' = दीजिए।");
add("Naaku vellalani undi", [["Naaku","to me"],["vella","go"],["lani","wish to"],["undi","there is"]],
  "'-lani undi' means 'feel like'.",
  "'मेरा जाने का मन है'।");
add("Naaku okati kaavali", [["Naaku","to me"],["okati","one"],["kaavali","is needed"]],
  "'Naaku ... kaavali' = I need. The number stands alone as okati, rendu, moodu.",
  "'मुझे एक चाहिए' — 'naaku ... kaavali' = मुझे ... चाहिए।");
add("Nenu nee gurinche aalochisthunnaanu", [["Nenu","I"],["nee","you"],["gurinch","about"],["e","only"],["aalochis","think"],["thunnaanu","am doing"]],
  "'-e' only.",
  "'-ए' = ही।");
add("Roju oka gantha nadustaanu", [["Roju","daily"],["oka","one"],["gantha","hour"],["nadustaanu","I walk"]],
  "The '-taanu' ending also states habits: 'nadustaanu' (I walk, regularly). It does double duty as 'will' and 'usually'.",
  "'रोज़ एक घंटा चलती हूँ' — '-taanu' = आदत और भविष्य।");
add("Nenu order chestaanu", [["Nenu","I"],["order","order"],["ches","do (stem)"],["taanu","I will"]],
  "'Order chestaanu' = I'll order. English noun + 'chestaanu'.",
  "'order chestaanu' = मैं ऑर्डर करूँगी। अंग्रेज़ी शब्द + 'chestaanu'।");
add("Idi repair cheyyagalaraa?", [["Idi","this"],["repair","repair"],["cheyya","do"],["galaraa","can you?"]],
  "'-galaraa?' = can you? polite. Casual: '-galavaa?'. Use it for any request about ability.",
  "'क्या आप इसे ठीक कर सकते हैं?' — '-galaraa' = क्या आप सकते हैं?");
add("Idi repair cheyyali", [["Idi","this"],["repair","repair"],["cheyy","do"],["ali","must"]],
  "'-ali' = must.",
  "'-ali' = चाहिए।");
add("Number save chesaanu", [["Number","number"],["save","save"],["ches","do"],["aanu","I did"]],
  "'Chesaanu' = I did. English + 'chesaanu'.",
  "'chesaanu' = मैंने किया। 'save chesaanu' = सेव कर लिया।");
add("Naaku tinalani ledu", [["Naaku","to me"],["tina","eat"],["lani","wish to"],["ledu","there isn't"]],
  "'-lani ledu' is the opposite.",
  "'खाने का मन नहीं है'।");
add("Naaku rendu kaavali", [["Naaku","to me"],["rendu","two"],["kaavali","is needed"]],
  "'Rendu' = two. Replace it with any number to ask for that many.",
  "'मुझे दो चाहिए' — 'rendu' = दो।");
add("Naaku nee gurinchi chaala chinta", [["Naaku","to me"],["nee","you"],["gurinchi","about"],["chaala","a lot"],["chinta","worry"]],
  "'Chinta' worry.",
  "'चिंता' = चिंता।");
add("Naaku early ga nidra vastundi", [["Naaku","to me"],["early ga","early"],["nidra","sleep"],["vastundi","comes"]],
  "'-ga' makes a word into an adverb: 'early ga' (early), 'baagaa' (well). It joins Telugu and English words.",
  "'मुझे जल्दी नींद आती है' — '-ga' = क्रिया-विशेषण।");
add("Plate ni kadugu", [["Plate","plate"],["ni","(marks the thing acted on)"],["kadugu","wash"]],
  "'-ni' goes after the thing an action is done to: 'plate ni kadugu' (wash the plate), 'annam ni tinu' (eat the rice). It is like Hindi 'ko' in 'plate ko dho'.",
  "'-ni' उस चीज़ के बाद लगता है जिस पर काम हो, हिंदी के 'को' जैसा: 'plate ni kadugu' = प्लेट को धो।");
add("Repair ki entha avutundi?", [["Repair","repair"],["ki","for"],["entha","how much"],["avutundi","will be"]],
  "'Entha avutundi?' = how much will it come to? Use it for costs and totals.",
  "'रिपेयर में कितना लगेगा?' — 'entha avutundi' = कितना होगा।");
add("Taalam veyyi", [["Taalam","lock"],["veyyi","put"]],
  "'taalam' = lock.",
  "'taalam' = ताला।");
add("Naaku call vachchindi", [["Naaku","to me"],["call","call"],["vachchindi","came"]],
  "'Naaku ... vachchindi' = I received. 'Naaku message vachchindi'.",
  "'naaku ... vachchindi' = मुझे ... आया।");
add("Neeku kaavalaa?", [["Neeku","to you"],["kaavalaa?","is it needed?"]],
  "'Kaavala?' asks about need.",
  "'तुम्हें चाहिए?'।");
add("Moodu mukkalu ivvu", [["Moodu","three"],["mukkalu","pieces"],["ivvu","give"]],
  "'Mukka' = piece, 'mukkalu' = pieces. Number + noun + ivvu.",
  "'तीन टुकड़े दो' — 'mukka' = टुकड़ा।");
add("Entha goppa maata!", [["Entha","how"],["goppa","great"],["maata","word"]],
  "'Goppa' great.",
  "'गोप्पा' = महान।");
add("Nidra poledu", [["Nidra","sleep"],["poledu","did not go"]],
  "'Nidra povu' is 'to go to sleep', and '-ledu' makes it 'didn't'. The pattern gives 'nidra poledu'.",
  "'नींद नहीं आई' — 'poledu' = नहीं गई।");
add("Tinakunda raa", [["Tina","eat (stem)"],["kunda","without"],["raa","come"]],
  "'-kunda' after a verb stem means 'without doing it': 'tinakunda' (without eating), 'chudakunda' (without seeing). For nouns the same idea uses '-lekunda', as in 'uppu lekunda'.",
  "क्रिया की जड़ + '-kunda' = बिना ...े: 'tinakunda' = बिना खाए। संज्ञा के लिए '-lekunda', जैसे 'uppu lekunda'।");
add("Moodu rojullo ayipotundi", [["Moodu","three"],["rojul","days"],["lo","in"],["ayipotundi","will be done"]],
  "'-lo' after a time period = within: moodu rojullo, aidu nimishaalalo. 'Ayipotundi' = will get done.",
  "'तीन दिन में हो जाएगा' — '-lo' = में।");
add("Taalam veyyadam marchipoku", [["Taalam","lock"],["veyyadam","putting"],["marchipo","forget"],["ku","don't"]],
  "'-adam' = noun form.",
  "'-adam' = क्रिया संज्ञा।");
add("Missed call undi", [["Missed","missed"],["call","call"],["undi","is"]],
  "'Undi' = is there.",
  "'undi' = है। 'missed call undi' = मिस्ड कॉल है।");
add("Baagundi kadaa?", [["Baagundi","it is good"],["kadaa?","isn't it?"]],
  "'Kadaa?' is a tag question.",
  "'अच्छा है ना?'।");
add("Aidu roopaayalu ivvu", [["Aidu","five"],["roopaayalu","rupees"],["ivvu","give"]],
  "'Roopaayi' is a rupee; plural 'roopaayalu'. Amounts go before the word.",
  "'पाँच रुपये दो' — 'roopaayalu' = रुपये।");
add("Adi chaala goppa vishayam", [["Adi","that"],["chaala","very"],["goppa","great"],["vishayam","matter"]],
  "'Vishayam' matter.",
  "'विषयम' = बात।");
add("Raatri chaala late ga padukunnaanu", [["Raatri","at night"],["chaala","very"],["late ga","late"],["padukunnaanu","I lay down"]],
  "'Padukunnaanu' = 'I lay down', from 'padu' + '-kunnaanu' (I did for myself).",
  "'रात को बहुत देर से सोयी' — 'padukunnaanu' = लेट गई।");
add("Ee mamidi pandu chaala teepi", [["Ee","this"],["mamidi pandu","mango"],["chaala","very"],["teepi","sweet"]],
  "A sentence can end on the description without 'undi': 'chaala teepi' is complete. Use the same shape for other items, as in 'ee kura chaala kaaram'.",
  "वाक्य 'undi' के बिना भी पूरा हो सकता है: 'chaala teepi' = बहुत मीठा। यही ढाँचा किसी भी चीज़ पर लगता है।");
add("Battery maarchali", [["Battery","battery"],["maarch","change"],["ali","must"]],
  "'Maarchu' = change or replace. '-ali' = must. Also 'bulb maarchali'.",
  "'बैटरी बदलनी है' — 'maarchu' = बदलना।");
add("Keys ekkada pettaavu?", [["Keys","keys"],["ekkada","where"],["pett","put"],["aavu","you did"]],
  "'-aavu' = you did.",
  "'-aavu' = तुमने।");
add("Phone ekkado pettesaanu", [["Phone","phone"],["ekkado","somewhere"],["pett","put"],["esaanu","I have"]],
  "'Ekkado' = somewhere. 'Evaro' = someone.",
  "'ekkado' = कहीं। 'evaro' = कोई।");
add("Avunu kadaa?", [["Avunu","yes"],["kadaa?","isn't it?"]],
  "'Kadaa' asks for agreement.",
  "'हाँ ना?'।");
add("Aaru pandlu techaanu", [["Aaru","six"],["pandlu","fruits"],["tech","bring"],["aanu","I did"]],
  "Count then name: aaru pandlu. 'Pandu' is one fruit, 'pandlu' many.",
  "'छह फल लाई' — 'pandu' = फल।");
add("Nannu em anukunnav?", [["Nannu","me"],["em","what"],["anukunn","think"],["av","you did"]],
  "'Anukonu' think.",
  "'अनुकोनु' = सोचना।");
add("Naaku moodu gantala nidra chaalu", [["Naaku","to me"],["moodu","three"],["gantala","hours'"],["nidra","sleep"],["chaalu","enough"]],
  "'Chaalu' = enough. 'Gantala' is the 'of hours' form. Use 'moodu gantala' for 'three hours'.",
  "'मेरे लिए तीन घंटे की नींद काफी है' — 'chaalu' = काफ़ी।");
add("Kobbari bonda tinaalani undi", [["Kobbari bonda","coconut fritter"],["tin","eat (stem)"],["aalani undi","I feel like"]],
  "'Bonda' is a fried snack, like 'bajji'. '-aalani undi' after any stem says you feel like doing it, the same as 'Teepi tinaalani undi'.",
  "'bonda' एक तला हुआ नाश्ता है, जैसे 'bajji'। '-aalani undi' = ...ने का मन है।");
add("Screen pagilindi", [["Screen","screen"],["pagil","break"],["indi","it did"]],
  "'Pagilindi' = it broke or cracked. '-indi' for a thing in the past.",
  "'स्क्रीन टूट गई' — 'pagilindi' = टूट गई।");
add("Godaku paint veyyali", [["Goda","wall"],["ku","to"],["paint","paint"],["veyy","put"],["ali","must"]],
  "'goda' = wall.",
  "'goda' = दीवार।");
add("Naa phone choosaava?", [["Naa","my"],["phone","phone"],["choos","see"],["aava","did you"]],
  "'Naa' = my. 'Choosaava?' = did you see?",
  "'naa' = मेरा। 'choosaava?' = क्या तुमने देखा?");
add("Chesaavu kadaa?", [["Chesaavu","you did"],["kadaa?","right?"]],
  "'Kadaa' checks past actions.",
  "'तुमने किया ना?'।");
add("Enimidi gantalaku bus vastundi", [["Enimidi","eight"],["gantala","hours'"],["ku","at"],["bus","bus"],["vastundi","comes"]],
  "'Vastundi' = it comes. Times take '-ku'.",
  "'बस आठ बजे आती है' — 'vastundi' = आती है।");
add("Nannu nammu", [["Nannu","me"],["nammu","trust"]],
  "'Nammu' trust.",
  "'नम्मु' = भरोसा।");
add("Kaasepu kallu moosukuntaanu", [["Kaasepu","for a while"],["kallu","eyes"],["moosu","close"],["kuntaanu","I will (for myself)"]],
  "'-kuntaanu' is 'I will do for myself'. 'Kaasepu' is 'for a while'.",
  "'थोड़ी देर आँखें बंद करूँगी' — '-kuntaanu' = अपने लिए करूँगी।");
add("Teepi kaavali, uppu kaadu", [["Teepi","sweet"],["kaavali","want"],["uppu","salt"],["kaadu","not"]],
  "'Kaadu' means 'is not' after a noun, the opposite of 'undi'. 'Uppu kaadu' = not salt. Use 'ledu' for 'there is none' and '-aku' for 'don't'.",
  "'kaadu' = नहीं है (संज्ञा के बाद), 'undi' का उलटा। 'ledu' = कुछ नहीं है, '-aku' = मत।");
add("Warranty undaa?", [["Warranty","warranty"],["undaa","is there?"]],
  "'Undaa?' asks 'is there?'. Handy: offer undaa? warranty undaa? parking undaa?",
  "'वारंटी है क्या?' — 'undaa' = है क्या?");
add("Dhooli ekkuva undi", [["Dhooli","dust"],["ekkuva","a lot"],["undi","is"]],
  "'ekkuva' = a lot.",
  "'dhooli' = धूल।");
add("Ee link click cheyyaku", [["Ee","this"],["link","link"],["click","click"],["cheyy","do"],["aku","don't"]],
  "'-aku' = don't (casual).",
  "'-aku' = मत करो।");
add("Raaledaa?", [["Raa","come"],["ledaa?","didn't you?"]],
  "'-ledaa?' is a negative question.",
  "'क्या नहीं आए?'।");
add("Tommidi gantalaku office ki veltaanu", [["Tommidi","nine"],["gantala","hours'"],["ku","at"],["office","office"],["ki","to"],["vel","go"],["taanu","I will"]],
  "Two '-ku/-ki': time and place both use it. 'Veltaanu' = I will go.",
  "'नौ बजे ऑफ़िस जाऊँगी' — 'ki' = को।");
add("Cheppakunda vellipoyav", [["Cheppakunda","without telling"],["velli","go"],["poyav","you did"]],
  "'-akunda' without.",
  "'-अकुंडा' = बिना।");
add("Pillalaku mandu istunnaanu", [["Pillalaku","to the kids"],["mandu","medicine"],["istunnaanu","I am giving"]],
  "'-ku' (to) after 'pillalu' gives 'pillalaku'. 'Istunnaanu' = I am giving.",
  "'बच्चों को दवा दे रही हूँ' — '-ku' = को।");
add("Ee sweet ekkada konnaaru?", [["Ee","this"],["sweet","sweet"],["ekkada","where"],["konnaaru?","did you buy? (polite)"]],
  "'Konnaaru?' is the polite 'did you buy?', and the casual question is 'konnaava?'. Use '-aaru' for elders and guests, and '-aava?' for friends and family.",
  "'konnaaru?' = आपने ख़रीदा? (आदर)। दोस्तों से अनौपचारिक प्रश्न: 'konnaava?'। बड़ों के लिए '-aaru', दोस्तों-परिवार के लिए '-aava?'।");
add("Ee roje cheyyandi", [["Ee","this"],["roj","day"],["e","itself"],["cheyy","do"],["andi","polite ending"]],
  "'-e' stresses 'itself/only': ee roje (today itself), ippude (right now), ikkade (right here).",
  "'आज ही कीजिए' — '-e' = ही।");
add("OTP vachchindaa?", [["OTP","OTP"],["vachchind","came"],["aa","question"]],
  "'Vachchindaa?' = has it come?",
  "'vachchindaa?' = आ गया क्या?");
add("Nuvvu tinaledaa?", [["Nuvvu","you"],["tin","eat"],["aledaa?","didn't?"]],
  "Negative question.",
  "'क्या तुमने नहीं खाया?'।");
add("Padi mandi vachaaru", [["Padi","ten"],["mandi","people"],["vach","come"],["aaru","they did"]],
  "'Mandi' counts people. 'Padi mandi' = ten people.",
  "'दस लोग आए' — 'mandi' = लोग।");
add("Vaddu ra baabu", [["Vaddu","no"],["ra","(friendly)"],["baabu","dear"]],
  "'Baabu' dear.",
  "'बाबू' = प्यारे।");
add("Mandu tinipinchaanu", [["Mandu","medicine"],["tinipinch","made eat"],["aanu","I did"]],
  "'-pinchu' makes someone do something: 'tinipinchu' (feed), 'chaduvipinchu' (make read).",
  "'दवा खिला दी' — '-pinchu' = कराना।");
add("Ikkada biryani chaala famous", [["Ikkada","here"],["biryani","biryani"],["chaala","very"],["famous","famous"]],
  "English words like 'famous' are used as they are in spoken Telugu, with 'chaala' before them. Place words such as 'ikkada' (here) and 'akkada' (there) go before the item.",
  "'famous' जैसे अंग्रेज़ी शब्द बोलचाल में जस के तस चलते हैं, उनसे पहले 'chaala' लगाएँ। 'ikkada' = यहाँ, 'akkada' = वहाँ।");
add("Pani ayyaaka dabbulu istaanu", [["Pani","work"],["ayyaaka","after it's done"],["dabbulu","money"],["istaanu","I will give"]],
  "'-aaka' = after. 'Istaanu' = I will give. So 'X ayyaaka Y istaanu' = after X I will give Y.",
  "'काम होने के बाद पैसे दूँगी' — '-aaka' = के बाद।");
add("Current vachindi", [["Current","power"],["vach","come"],["indi","it did"]],
  "'vachindi' = came.",
  "'vachindi' = आ गई।");
add("Password marchipoyaanu", [["Password","password"],["marchipo","forget"],["yaanu","I did"]],
  "'Marchipoyaanu' = I forgot.",
  "'marchipoyaanu' = भूल गई।");
add("Nuvvu vastav kadaa?", [["Nuvvu","you"],["vastav","will come"],["kadaa?","right?"]],
  "'Kadaa' asks agreement.",
  "'तुम आओगे ना?'।");
add("Maaku iddaru pillalu", [["Maa","our"],["ku","to"],["iddaru","two people"],["pillalu","children"]],
  "'Iddaru' is for two people. 'Mugguru' three, 'naluguru' four.",
  "'हमारे दो बच्चे हैं' — 'iddaru' = दो लोग।");
add("Em chestaam?", [["Em","what"],["ches","do"],["taam","we will"]],
  "'-taam' we.",
  "'-ताम' = हम।");
add("Kaaram takkuva tinandi", [["Kaaram","spice"],["takkuva","less"],["tinandi","please eat"]],
  "'Tinandi' is the polite 'please eat', formed with '-andi' on 'tinu'. Add 'kaaram' for the thing.",
  "'कम मिर्च खाइए' — 'tinandi' = खाइए।");
add("Ee hotel lo tiffin baagundi", [["Ee","this"],["hotel","restaurant"],["lo","at"],["tiffin","tiffin, snacks"],["baagundi","is good"]],
  "'-lo' after a place name means 'at' that place: 'ee hotel lo' (at this restaurant). Compliments are easy to build as 'X lo Y baagundi'.",
  "स्थान के बाद '-lo' = वहाँ पर: 'ee hotel lo' = इस होटल में। 'X lo Y baagundi' से तारीफ़ आसानी से होती है।");
add("Chaala baagaa chesaaru", [["Chaala","very"],["baagaa","well"],["chesaaru","you did"]],
  "'Baagaa' = well, adverb of 'bagundi'. '-aaru' = you did (polite). Great for thanking workers.",
  "'आपने बहुत अच्छा किया' — 'baagaa' = अच्छे से, '-aaru' = आपने।");
add("Video call cheddaam", [["Video","video"],["call","call"],["ched","do"],["daam","let's"]],
  "'Cheddaam' = let's do.",
  "'cheddaam' = करें।");
add("Nenu cheppaanu kadaa?", [["Nenu","I"],["cheppaanu","told"],["kadaa?","didn't I?"]],
  "'Kadaa' checks memory.",
  "'मैंने बताया था ना?'।");
add("Mugguru vachaaru", [["Mugguru","three people"],["vach","come"],["aaru","they did"]],
  "'Mugguru' = three people. Different from 'moodu', used for things.",
  "'तीन लोग आए' — 'mugguru' = तीन लोग।");
add("Phone cheyyaledu enduku?", [["Phone","phone"],["cheyya","do"],["ledu","did not"],["enduku","why"]],
  "'-ledu' did not.",
  "'-लेदु' = नहीं किया।");
add("Neellu baagaa tagandi", [["Neellu","water"],["baagaa","plenty"],["tagandi","please drink"]],
  "'Baagaa' can mean 'well' or 'plenty'. Here it shows lots of water.",
  "'खूब पानी पीजिए' — 'baagaa' = अच्छे से, खूब।");
add("Annam ki nei kaavali", [["Annam","rice"],["ki","for"],["nei","ghee"],["kaavali","needed"]],
  "'-ki' also ties one item to another that goes with it: 'annam ki nei' (ghee for the rice), 'dosa ki chutney' (chutney for dosa). Read it as 'for'.",
  "'-ki' एक चीज़ को दूसरी के साथ जोड़ता है: 'annam ki nei' = चावल के लिए घी।");
add("Aidu vandalaki petrol veyyandi", [["Aidu","five"],["vandala","of hundreds"],["ki","for"],["petrol","petrol"],["veyy","put"],["andi","polite ending"]],
  "'-ki' after an amount = for that amount: aidu vandalaki. 'Veyyandi' = put in, used for petrol and food alike.",
  "'पाँच सौ का पेट्रोल डालिए' — '-ki' = के लिए।");
add("Motor veyyi", [["Motor","pump"],["veyyi","put on"]],
  "'veyyi' = switch on.",
  "'motor' = पंप।");
add("Sound penchu", [["Sound","sound"],["pench","increase"],["u","(casual)"]],
  "'Penchu' = increase. 'Tagginchu' = reduce.",
  "'penchu' = बढ़ाओ। 'tagginchu' = घटाओ।");
add("Intiki randi", [["Inti","house"],["ki","to"],["randi","please come"]],
  "'-ki' is 'to'.",
  "'घर आइए'।");
add("Naluguru unnaamu", [["Naluguru","four people"],["unn","be"],["aamu","we are"]],
  "'Naluguru' for four people. '-aamu' = we are.",
  "'हम चार हैं' — 'naluguru' = चार लोग।");
add("Nee kosam eduru chusthunnaanu", [["Nee","you"],["kosam","for"],["eduru","ahead"],["chus","see"],["thunnaanu","am doing"]],
  "'Eduru chudu' wait.",
  "'एदुरु चुडु' = इंतज़ार।");
add("Naaku BP ekkuva ga undi", [["Naaku","to me"],["BP","blood pressure"],["ekkuva","high"],["ga undi","is"]],
  "'Ekkuva' means more or high, and 'takkuva' means less or low. Use them with numbers, like BP and sugar.",
  "'मेरा बीपी ज़्यादा है' — 'ekkuva' = ज़्यादा।");
add("Kaaram takkuva chestaanu", [["Kaaram","spice"],["takkuva","less"],["ches","make (stem)"],["taanu","I will"]],
  "'Takkuva' before a verb means 'less': 'takkuva chestaanu' = I'll make less. Put the amount word before the verb, as in 'konchem veyyi'.",
  "क्रिया से पहले 'takkuva' = कम: 'takkuva chestaanu' = कम कर दूँगी। 'konchem veyyi' की तरह।");
add("Chillara ivvandi", [["Chillara","small change"],["ivv","give"],["andi","polite ending"]],
  "Frame: thing + 'ivvandi'. You already know 'Chillara undaa?' (do you have change?); this one is the request itself.",
  "'खुले पैसे दीजिए' — 'chillara' = खुले पैसे, 'ivvandi' = दीजिए।");
add("Tank nindindi", [["Tank","tank"],["nind","fill"],["indi","it did"]],
  "'nindu' = fill.",
  "'nindu' = भरना।");
add("Naaku appointment undi", [["Naaku","to me"],["appointment","appointment"],["undi","is"]],
  "'Naaku ... undi' = I have.",
  "'naaku ... undi' = मेरे पास ... है।");
add("Muppai nimishaalu pattindi", [["Muppai","thirty"],["nimishaalu","minutes"],["pattindi","it took"]],
  "'Muppai' = thirty. The tens: iravai, muppai, nalabhai, yabhai.",
  "'तीस मिनट लगे' — 'muppai' = तीस।");
add("Neetho matladadam naaku ishtam", [["Nee","you"],["tho","with"],["matlada","talk"],["dam","-ing"],["naaku","to me"],["ishtam","liked"]],
  "'-tho' with.",
  "'-थो' = के साथ।");
add("Naaku BP takkuva ga undi", [["Naaku","to me"],["BP","blood pressure"],["takkuva","low"],["ga undi","is"]],
  "'Takkuva' (less/low) is the opposite of 'ekkuva' (more/high). Swap them to change the meaning.",
  "'मेरा बीपी कम है' — 'takkuva' = कम।");
add("Laddu teesukondi", [["Laddu","laddu"],["tees","take (stem)"],["ukondi","please, for yourself"]],
  "'Teesu' = take, and '-ukondi' makes it 'please take it for yourself'. The casual form is 'teesuko', as in 'vesuko'.",
  "'teesu' = ले, '-ukondi' = आप अपने लिए ले लीजिए। अनौपचारिक: 'teesuko'।");
add("Gadiyaaram aagipoyindi", [["Gadiyaaram","clock"],["aagi","stop"],["poyindi","went"]],
  "'aagi' = stopping.",
  "'aagu' = रुकना।");
add("Appointment repu undi", [["Appointment","appointment"],["repu","tomorrow"],["undi","is"]],
  "Time words go before 'undi'.",
  "समय शब्द 'undi' से पहले।");
add("Lunch ki randi", [["Lunch","lunch"],["ki","for"],["randi","please come"]],
  "'-ki' means 'for'.",
  "'खाने पर आइए'।");
add("Naa daggara nooru roopaayalu unnayi", [["Naa","my"],["daggara","near"],["nooru","hundred"],["roopaayalu","rupees"],["unnayi","are"]],
  "'Naa daggara' = with me. 'Nooru' = hundred.",
  "'मेरे पास सौ रुपये हैं' — 'daggara' = पास।");
add("Manam kalisi chesthaam", [["Manam","we"],["kalisi","together"],["ches","do"],["thaam","will"]],
  "'Manam' we.",
  "'मनम' = हम।");
add("Sugar test cheyinchukunnaanu", [["Sugar test","sugar test"],["cheyinchukunnaanu","I got done"]],
  "'-inchukunnaanu' means 'I got it done for myself'. It joins '-inchu' (cause) and '-kunnaanu' (for myself).",
  "'मैंने शुगर टेस्ट करवाया' — 'cheyinchukunnaanu' = करवा लिया।");
add("Ee table khaali undaa?", [["Ee","this"],["table","table"],["khaali","empty (Hindi word)"],["undaa?","is it?"]],
  "'Khaali' comes from Hindi and is used widely in Telugu for 'empty'. 'Undaa?' is the question form of 'undi', so 'undaa?' asks 'is there?'.",
  "'khaali' हिंदी से आया शब्द है और तेलुगु में भी 'खाली' के अर्थ में चलता है। 'undaa?' = है क्या?");
add("Repu vastaaru ani cheppaaru", [["Repu","tomorrow"],["vas","come"],["taaru","they will"],["ani","that"],["chepp","say"],["aaru","they did"]],
  "'ani' = that (quote).",
  "'ani' = कि।");
add("Tondaraga raa", [["Tondara","hurry"],["ga","-ly"],["raa","come"]],
  "'Tondara' = hurry.",
  "'tondara' = जल्दी।");
add("Aadivaaram maa intiki randi", [["Aadivaaram","Sunday"],["maa","our"],["inti","house"],["ki","to"],["randi","please come"]],
  "Day first, verb last.",
  "'रविवार को हमारे घर आइए'।");
add("Iravai ellu ayindi", [["Iravai","twenty"],["ellu","years"],["ayindi","has become"]],
  "'Iravai' = twenty. Add 'ellu' for years.",
  "'बीस साल हो गए' — 'iravai' = बीस।");
add("Idi pedda vishayam kaadu", [["Idi","this"],["pedda","big"],["vishayam","matter"],["kaadu","is not"]],
  "'Kaadu' is not.",
  "'काडु' = नहीं है।");
add("Naaku kallajodu kaavali", [["Naaku","to me"],["kallajodu","spectacles"],["kaavali","needed"]],
  "'Kallajodu' = glasses, from 'kallu' (eyes) and 'jodu' (pair). Telugu has many such compound words.",
  "'मुझे चश्मा चाहिए' — 'kallajodu' = चश्मा।");
add("Pillaku tiffin pettaanu", [["Pillaku","to the child"],["tiffin","tiffin"],["pettaanu","I packed"]],
  "'-ku' (or '-ki') after a person means 'to': 'pillaku' (to the child), 'naaku' (to me), 'nannaku' (to father). It marks who receives the action.",
  "व्यक्ति के बाद '-ku' = को: 'pillaku' = बच्चे को, 'naaku' = मुझे। जिसे कुछ दिया जाए, उसके लिए।");
add("Bulb maarchali", [["Bulb","bulb"],["maarch","change"],["ali","must"]],
  "'-ali' = must.",
  "'maarchu' = बदलना।");
add("Tondara ledu", [["Tondara","hurry"],["ledu","no"]],
  "'Ledu' = no.",
  "'ledu' = नहीं है।");
add("Manam kalisi velladaam", [["Manam","we"],["kalisi","together"],["vell","go"],["adaam","let's"]],
  "'-adaam' = 'let's'.",
  "'हम साथ चलें'।");
add("Nuvvu thappu cheyyaledu", [["Nuvvu","you"],["thappu","mistake"],["cheyya","do"],["ledu","did not"]],
  "'-ledu' did not.",
  "'-लेदु' = नहीं किया।");
add("Chupu sarigga kanapadatledu", [["Chupu","vision"],["sarigga","properly"],["kanapadatledu","is not showing"]],
  "'-tledu' means 'is not (now)': 'kanapadatledu' (not visible now). It is the negative of '-tondi'.",
  "'ठीक से दिखाई नहीं दे रहा' — '-tledu' = नहीं रहा।");
add("Dosa crispy ga vesthaanu", [["Dosa","dosa"],["crispy","crispy"],["ga","-ly"],["ves","make (stem)"],["thaanu","I will"]],
  "English adjectives such as 'crispy' take '-ga' to describe how something is done: 'crispy ga', 'soft ga', 'spicy ga'.",
  "'crispy' जैसे अंग्रेज़ी विशेषणों के आगे '-ga' लगाकर बताते हैं कि काम कैसे होगा: 'crispy ga' = कुरकुरा ढंग से। 'vesthaanu' = मैं बनाऊँगी।");
add("Repair cheyyadaniki entha avutundi?", [["Repair","repair"],["cheyyada","to do"],["niki","for"],["entha","how much"],["avu","become"],["tundi","it will"]],
  "'-niki' = for doing.",
  "'entha' = कितना।");
add("Aalasyam avutundi", [["Aalasyam","delay"],["avutundi","is becoming"]],
  "'Aalasyam' = delay.",
  "'aalasyam' = देरी।");
add("Naatho vastaava?", [["Naa","my"],["tho","with"],["vastaava?","will you come?"]],
  "'-tho' is 'with'.",
  "'मेरे साथ आओगे?'।");
add("Padi varaku lekka pettu", [["Padi","ten"],["varaku","until"],["lekka","count"],["pettu","put / do"]],
  "'Varaku' = until. 'Padi varaku' = up to ten.",
  "'दस तक गिनो' — 'varaku' = तक।");
add("Sorry, nenu thappu chesaanu", [["Sorry","sorry"],["nenu","I"],["thappu","mistake"],["ches","do"],["aanu","I did"]],
  "'-aanu' I did.",
  "'-आनु' = मैंने।");
add("Vinapadatledu", [["Vinapadatledu","not audible"]],
  "'Vinapadu' means to be audible, and '-tledu' means 'not now'.",
  "'सुनाई नहीं दे रहा' — '-tledu' = नहीं रहा।");
add("Dhanyavaadaalu, bhojanam baagundi", [["Dhanyavaadaalu","thank you"],["bhojanam","meal"],["baagundi","is good"]],
  "Two short sentences can sit side by side with a comma, with the thanks first. 'Baagundi' is used for the meal even after it is over.",
  "दो छोटे वाक्य कॉमा से जुड़ सकते हैं, पहले धन्यवाद। खाना ख़त्म होने के बाद भी 'baagundi' चलता है।");
add("Nela tadi ga undi", [["Nela","floor"],["tadi","wet"],["ga","-ly"],["undi","is"]],
  "'tadi' = wet.",
  "'tadi' = गीला।");
add("Oka nimisham aagandi", [["Oka","one"],["nimisham","minute"],["aag","wait"],["andi","please"]],
  "'Aagu' = wait/stop.",
  "'aagu' = रुकना।");
add("Tappakunda vastaanu", [["Tappakunda","without fail"],["vastaanu","will come"]],
  "A firm promise.",
  "'ज़रूर आऊँगी'।");
add("Rendu saarlu cheppu", [["Rendu","two"],["saarlu","times"],["cheppu","say"]],
  "'Saari' = time (occasion). 'Okka saari' = once.",
  "'दो बार कहो' — 'saari' = बार।");
add("Naa meeda kopam vaddu", [["Naa","my"],["meeda","on"],["kopam","anger"],["vaddu","don't want"]],
  "'Vaddu' no.",
  "'वद्दु' = नहीं चाहिए।");
add("Mukku moosukupoyindi", [["Mukku","nose"],["moosukupoyindi","got blocked"]],
  "'-kupoyindi' = got (self) closed. 'Moosu' = close.",
  "'नाक बंद हो गई' — 'moosukupoyindi' = बंद हो गई।");
add("Seethaphalam tinu", [["Seetha","custard apple (first part)"],["phalam","fruit"],["tinu","eat"]],
  "'Phalam' means fruit, as in 'seethaphalam' (custard apple). 'Pandu' is the everyday word for a ripe fruit, so both words come up in the market.",
  "'phalam' = फल, 'seethaphalam' = शरीफ़ा। रोज़मर्रा में पके फल के लिए 'pandu' शब्द चलता है।");
add("Battalu aarayi", [["Battalu","clothes"],["aar","dry"],["ayi","they did"]],
  "'aaru' = dry.",
  "'aaru' = सूखना।");
add("Padi gantalaku kaludaam", [["Padi","ten"],["gantala","hours'"],["ku","at"],["kal","meet"],["udaam","let's"]],
  "'Gantalaku' = at (the hour).",
  "'gantalaku' = बजे।");
add("Meeku chaala thanks", [["Meeku","to you"],["chaala","a lot"],["thanks","thanks"]],
  "'Meeku' is polite.",
  "'आपका बहुत धन्यवाद'।");
add("Okka saari cheppu", [["Okka","just one"],["saari","time"],["cheppu","say"]],
  "'Okka' = just one, emphatic. 'Oka' = a/one.",
  "'एक बार कहो' — 'okka' = सिर्फ़ एक।");
add("Nuvvu navvuthu undu", [["Nuvvu","you"],["navvu","laugh"],["thu","while"],["undu","stay"]],
  "'-thu undu' keep.",
  "'-थु उंडु' = करते रहो।");
add("Aavi pattukondi", [["Aavi","steam"],["pattu","hold"],["kondi","please"]],
  "'Aavi pattu' = take steam. 'Pattu' = hold or catch.",
  "'भाप लीजिए' — 'pattu' = पकड़ना, लेना।");
add("Meeru dosa chaala bagaa chesthaaru", [["Meeru","you (polite)"],["dosa","dosa"],["chaala","very"],["bagaa","well"],["ches","make (stem)"],["thaaru","you do (polite)"]],
  "'-thaaru' is the polite present for 'you do' or 'they do'. The casual version is '-thav' ('chesthav'), so match the ending to the person you're talking to.",
  "'-thaaru' = आप करते हैं (आदर वाला वर्तमान)। अनौपचारिक: '-thav' ('chesthav')। सामने वाले के अनुसार अंत बदलें।");
add("Dustbin nindipoyindi", [["Dustbin","bin"],["nindi","fill"],["poyindi","went"]],
  "'nindipo' = become full.",
  "'nindipo' = भर जाना।");
add("Ee weekend plan enti?", [["Ee","this"],["weekend","weekend"],["plan","plan"],["enti","what"]],
  "'Enti?' = what.",
  "'enti?' = क्या है?");
add("Mee sahayaniki thanks", [["Mee","your"],["sahaya","help"],["niki","for"],["thanks","thanks"]],
  "Nouns in -m become -niki.",
  "'आपकी मदद के लिए धन्यवाद'।");
add("Idi modati saari", [["Idi","this"],["modati","first"],["saari","time"]],
  "'Modati' = first. 'Chivari' = last.",
  "'यह पहली बार है' — 'modati' = पहला।");
add("Nuvvu ela feel avuthunnav?", [["Nuvvu","you"],["ela","how"],["feel","feel"],["avu","become"],["thunnav","are"]],
  "'Avu' become.",
  "'अवु' = होना।");

if (typeof module !== "undefined") module.exports = { LESSONS };
