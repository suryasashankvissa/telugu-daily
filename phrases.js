// Telugu phrases. Edit this file to add or change phrases.
// Each entry: cat (category), te (Telugu script), roman, en (English), use (when to say it).
const PHRASES = [
  {
    "cat": "Greetings",
    "te": "శుభోదయం",
    "roman": "Subhodayam",
    "en": "Good morning",
    "use": "Say it in the morning, until about 11 am."
  },
  {
    "cat": "Greetings",
    "te": "శుభరాత్రి",
    "roman": "Shubharaatri",
    "en": "Good night",
    "use": "Say it before sleeping."
  },
  {
    "cat": "Greetings",
    "te": "ఎలా ఉన్నావ్?",
    "roman": "Ela unnav?",
    "en": "How are you?",
    "use": "Casual, to one person. Polite form for elders or strangers: Ela unnaaru?"
  },
  {
    "cat": "Greetings",
    "te": "బాగున్నాను",
    "roman": "Bagunnaanu",
    "en": "I'm fine",
    "use": "The answer to 'Ela unnav?'"
  },
  {
    "cat": "Greetings",
    "te": "నేను బాగున్నాను, నువ్వు?",
    "roman": "Nenu bagunnaanu, nuvvu?",
    "en": "I'm fine, and you?",
    "use": "Add 'nuvvu?' at the end to ask back."
  },
  {
    "cat": "Greetings",
    "te": "వెళ్తాను",
    "roman": "Veltaanu",
    "en": "I'm going / I'll be off",
    "use": "Say it when you leave the house."
  },
  {
    "cat": "Greetings",
    "te": "జాగ్రత్త",
    "roman": "Jaagratha",
    "en": "Take care",
    "use": "Said when someone leaves, or when someone is unwell."
  },
  {
    "cat": "Greetings",
    "te": "జాగ్రత్తగా వెళ్ళు",
    "roman": "Jaagrathaga vellu",
    "en": "Go carefully",
    "use": "Said to someone who is leaving."
  },
  {
    "cat": "Daily chat",
    "te": "ఏం చేస్తున్నావ్?",
    "roman": "Em chesthunnav?",
    "en": "What are you doing?",
    "use": "The everyday question. Answer with 'Em ledu' (nothing much)."
  },
  {
    "cat": "Daily chat",
    "te": "తిన్నావా?",
    "roman": "Thinnaava?",
    "en": "Did you eat?",
    "use": "The most caring question in Telugu homes. Ask it often!"
  },
  {
    "cat": "Daily chat",
    "te": "ఇంకా తినలేదు",
    "roman": "Inka tinaledu",
    "en": "I haven't eaten yet",
    "use": "Answer to 'Thinnaava?'"
  },
  {
    "cat": "Daily chat",
    "te": "ఆకలిగా ఉంది",
    "roman": "Aakaligaa undi",
    "en": "I'm hungry",
    "use": "Say it when you want food."
  },
  {
    "cat": "Daily chat",
    "te": "నిద్ర వస్తోంది",
    "roman": "Nidra vasthondi",
    "en": "I'm sleepy",
    "use": "Say it when you are tired."
  },
  {
    "cat": "Daily chat",
    "te": "ఇప్పుడు వస్తాను",
    "roman": "Ippudu vasthaanu",
    "en": "I'll come right now",
    "use": "When someone calls you from another room."
  },
  {
    "cat": "Daily chat",
    "te": "ఎక్కడ ఉన్నావ్?",
    "roman": "Ekkada unnav?",
    "en": "Where are you?",
    "use": "Asking where someone is."
  },
  {
    "cat": "Daily chat",
    "te": "ఎప్పుడు వస్తావ్?",
    "roman": "Eppudu vasthav?",
    "en": "When will you come?",
    "use": "Asking when someone will be back."
  },
  {
    "cat": "Daily chat",
    "te": "పని అయిపోయింది",
    "roman": "Pani ayipoindi",
    "en": "The work is done",
    "use": "Say it when you finish a task."
  },
  {
    "cat": "Time",
    "te": "ఈరోజు",
    "roman": "Eeroju",
    "en": "Today",
    "use": "In everyday speech people often say 'Ivala' instead."
  },
  {
    "cat": "Time",
    "te": "రేపు",
    "roman": "Repu",
    "en": "Tomorrow",
    "use": "Also means 'the day after'."
  },
  {
    "cat": "Time",
    "te": "నిన్న",
    "roman": "Ninna",
    "en": "Yesterday",
    "use": "Use with 'ninna' in sentences about the past."
  },
  {
    "cat": "Time",
    "te": "ఇప్పుడు",
    "roman": "Ippudu",
    "en": "Now",
    "use": "Also used as 'right now'."
  },
  {
    "cat": "Reactions",
    "te": "అవును",
    "roman": "Avunu",
    "en": "Yes",
    "use": "The simplest 'yes'."
  },
  {
    "cat": "Reactions",
    "te": "కాదు",
    "roman": "Kaadu",
    "en": "No",
    "use": "The simplest 'no'."
  },
  {
    "cat": "Reactions",
    "te": "సరే",
    "roman": "Sare",
    "en": "Okay",
    "use": "Agreeing or accepting a plan."
  },
  {
    "cat": "Reactions",
    "te": "నిజమా?",
    "roman": "Nijamaa?",
    "en": "Really?",
    "use": "Surprised by news."
  },
  {
    "cat": "Reactions",
    "te": "అంతే",
    "roman": "Anthe",
    "en": "That's it / Exactly",
    "use": "Agreeing with what was said."
  },
  {
    "cat": "Reactions",
    "te": "మంచిది",
    "roman": "Manchidi",
    "en": "That's good",
    "use": "Reply to good news."
  },
  {
    "cat": "Reactions",
    "te": "బాగుంది",
    "roman": "Baagundi",
    "en": "It's nice / It's good",
    "use": "About food, a dress, a place..."
  },
  {
    "cat": "Reactions",
    "te": "చాలా బాగుంది",
    "roman": "Chaala baagundi",
    "en": "It's very nice",
    "use": "Stronger praise."
  },
  {
    "cat": "Reactions",
    "te": "పర్వాలేదు",
    "roman": "Parvaaledu",
    "en": "It's okay / No problem",
    "use": "Used to reply to 'sorry' too."
  },
  {
    "cat": "Reactions",
    "te": "హమ్మయ్య",
    "roman": "Hammayya",
    "en": "Phew, what a relief!",
    "use": "When a worry goes away."
  },
  {
    "cat": "Reactions",
    "te": "అయ్యో",
    "roman": "Ayyo",
    "en": "Oh no!",
    "use": "Sympathy or shock."
  },
  {
    "cat": "Reactions",
    "te": "అబ్బా",
    "roman": "Abbaa",
    "en": "Ugh / Oh (tired or surprised)",
    "use": "Very common in everyday speech."
  },
  {
    "cat": "Asking",
    "te": "ఏంటి?",
    "roman": "Enti?",
    "en": "What?",
    "use": "Short for 'Emiti?'. Very common."
  },
  {
    "cat": "Asking",
    "te": "ఎందుకు?",
    "roman": "Enduku?",
    "en": "Why?",
    "use": "Asking the reason."
  },
  {
    "cat": "Asking",
    "te": "ఎవరు?",
    "roman": "Evaru?",
    "en": "Who?",
    "use": "Asking who someone is."
  },
  {
    "cat": "Asking",
    "te": "ఎంత?",
    "roman": "Enta?",
    "en": "How much?",
    "use": "Asking the price or amount."
  },
  {
    "cat": "Asking",
    "te": "ఏమైంది?",
    "roman": "Emaindi?",
    "en": "What happened?",
    "use": "When someone looks upset."
  },
  {
    "cat": "Asking",
    "te": "మళ్ళీ చెప్పవా?",
    "roman": "Malli cheppava?",
    "en": "Can you say it again?",
    "use": "When you did not catch what was said."
  },
  {
    "cat": "Asking",
    "te": "తెలుగులో చెప్పు",
    "roman": "Telugulo cheppu",
    "en": "Say it in Telugu",
    "use": "Ask your husband to switch to Telugu."
  },
  {
    "cat": "Requests",
    "te": "నాకు కావాలి",
    "roman": "Naaku kaavali",
    "en": "I want it / I need it",
    "use": "Say what you need."
  },
  {
    "cat": "Requests",
    "te": "వద్దు",
    "roman": "Vaddu",
    "en": "Don't / No, I don't want it",
    "use": "Refusing politely in daily life."
  },
  {
    "cat": "Requests",
    "te": "ఇంకొంచెం",
    "roman": "Inkonchem",
    "en": "A little more",
    "use": "Asking for more food or time."
  },
  {
    "cat": "Requests",
    "te": "చాలు",
    "roman": "Chaalu",
    "en": "Enough",
    "use": "When you are full or have had enough."
  },
  {
    "cat": "Requests",
    "te": "ఆగు",
    "roman": "Aagu",
    "en": "Wait / Stop",
    "use": "Asking someone to wait."
  },
  {
    "cat": "Requests",
    "te": "కాసేపు ఆగు",
    "roman": "Kaasepu aagu",
    "en": "Wait a little while",
    "use": "A softer way to ask someone to wait."
  },
  {
    "cat": "Requests",
    "te": "రా",
    "roman": "Raa",
    "en": "Come",
    "use": "Informal. Use 'Randi' with elders."
  },
  {
    "cat": "Requests",
    "te": "చెప్పు",
    "roman": "Cheppu",
    "en": "Tell me",
    "use": "Asking someone to speak up or tell you something."
  },
  {
    "cat": "Requests",
    "te": "క్షమించు",
    "roman": "Kshaminchu",
    "en": "Sorry / Forgive me",
    "use": "Informal apology."
  },
  {
    "cat": "Requests",
    "te": "ధన్యవాదాలు",
    "roman": "Dhanyavaadaalu",
    "en": "Thank you",
    "use": "Formal. Casually people also say 'Thanks'."
  },
  {
    "cat": "Requests",
    "te": "మర్చిపోయాను",
    "roman": "Marchipoyaanu",
    "en": "I forgot",
    "use": "Owning up to a mistake."
  },
  {
    "cat": "Learning",
    "te": "నాకు తెలియదు",
    "roman": "Naaku teliyadu",
    "en": "I don't know",
    "use": "Honest answer when you are unsure."
  },
  {
    "cat": "Learning",
    "te": "నాకు అర్థం కాలేదు",
    "roman": "Naaku ardham kaaledu",
    "en": "I didn't understand",
    "use": "Say this when a word is unclear."
  },
  {
    "cat": "Learning",
    "te": "నేను తెలుగు నేర్చుకుంటున్నాను",
    "roman": "Nenu Telugu nerchukuntunnaanu",
    "en": "I'm learning Telugu",
    "use": "A great sentence to say to family."
  },
  {
    "cat": "Learning",
    "te": "నాకు తెలుగు కొంచెం వచ్చు",
    "roman": "Naaku Telugu konchem vachu",
    "en": "I know a little Telugu",
    "use": "Good to say when you start speaking."
  },
  {
    "cat": "Feelings",
    "te": "నాకు నచ్చింది",
    "roman": "Naaku nachindi",
    "en": "I liked it",
    "use": "About food, a movie, a gift..."
  },
  {
    "cat": "Feelings",
    "te": "నాకు నచ్చలేదు",
    "roman": "Naaku nachaledu",
    "en": "I didn't like it",
    "use": "Gently giving an opinion."
  },
  {
    "cat": "Feelings",
    "te": "నిన్ను మిస్ అవుతున్నాను",
    "roman": "Ninnu miss avuthunnaanu",
    "en": "I miss you",
    "use": "Say it when you are apart."
  },
  {
    "cat": "Feelings",
    "te": "నువ్వు నాకు చాలా ఇష్టం",
    "roman": "Nuvvu naaku chaala ishtam",
    "en": "I like you a lot",
    "use": "Sweet and simple."
  },
  {
    "cat": "Feelings",
    "te": "నిన్ను ప్రేమిస్తున్నాను",
    "roman": "Ninnu premisthunnaanu",
    "en": "I love you",
    "use": "Casually people say 'Ninnu premisthunna'."
  }
];

if (typeof module !== "undefined") module.exports = PHRASES;
