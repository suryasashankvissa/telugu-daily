// Telugu phrases (Roman script, everyday spoken Telugu).
// You do not need to edit this file; the list runs for months. To add phrases, copy an entry. Each has:
//   cat     - category (shown as a filter on the page)
//   roman   - the Telugu phrase written in English letters
//   en      - what it means in English
//   mission - a fun, specific thing to do with it today
// Keep the curly brackets { }, the quotation marks, and the comma after each entry.

const PHRASES = [
  // Greetings
  { cat: "Greetings", roman: "Subhodayam", en: "Good morning", mission: "Tomorrow morning, say this to your husband before he says it to you. Bonus points if you catch him by surprise!" },
  { cat: "Greetings", roman: "Shubharaatri", en: "Good night", mission: "Say it to your husband as you switch off the light tonight." },
  { cat: "Greetings", roman: "Ela unnaru?", en: "How are you? (polite)", mission: "Ask an elder or a neighbour this today. Use 'unnaru' (not 'unnav') to show respect." },
  { cat: "Greetings", roman: "Ela unnav?", en: "How are you? (casual)", mission: "Ask your husband this as soon as he walks through the door today." },
  { cat: "Greetings", roman: "Nenu bagunnaanu, nuvvu?", en: "I'm fine, and you?", mission: "Answer the first person who asks how you are with this, and add 'nuvvu?' at the end." },
  { cat: "Greetings", roman: "Jaagratha", en: "Take care", mission: "Say it to your husband before he leaves for work." },
  { cat: "Greetings", roman: "Veltunnaanu", en: "I'm going", mission: "Say it before you step out, even if it's just to the terrace." },
  { cat: "Greetings", roman: "Vachesta", en: "I'll come back", mission: "Say it when you pop out for a quick errand, so everyone knows you'll be back." },
  { cat: "Greetings", roman: "Malli kaludaam", en: "Let's meet again", mission: "End a phone call with a friend using this line." },

  // Daily chat
  { cat: "Daily chat", roman: "Em chesthunnav?", en: "What are you doing?", mission: "Ask your husband this when you find him on the sofa with his phone." },
  { cat: "Daily chat", roman: "Thinnaava?", en: "Did you eat?", mission: "At dinner tonight, ask your husband this before you start eating. The most caring question in Telugu homes!" },
  { cat: "Daily chat", roman: "Inka tinaledu", en: "I haven't eaten yet", mission: "When your husband asks 'Thinnaava?', answer with this, then eat together." },
  { cat: "Daily chat", roman: "Aakaligaa undi", en: "I'm hungry", mission: "Tell your husband this when you feel hungry before lunch." },
  { cat: "Daily chat", roman: "Nidra vasthondi", en: "I'm sleepy", mission: "Say it before you lie down for a nap, so the house knows." },
  { cat: "Daily chat", roman: "Ippudu vasthaanu", en: "I'll come right now", mission: "When your husband calls you from another room, reply with this." },
  { cat: "Daily chat", roman: "Ekkada unnav?", en: "Where are you?", mission: "Call this out when you can't find your husband in the house." },
  { cat: "Daily chat", roman: "Eppudu vasthav?", en: "When will you come back?", mission: "Ask your husband this when he steps out." },
  { cat: "Daily chat", roman: "Pani ayipoindi", en: "The work is done", mission: "Say it after finishing the dishes or any chore, then take a break." },
  { cat: "Daily chat", roman: "Ayyo Rama!", en: "Oh my God!", mission: "Say it when you see something surprising on TV or in the news." },
  { cat: "Daily chat", roman: "Abbabba!", en: "Phew! / Oof!", mission: "Say it out loud after a long, tiring day, and watch the whole house smile." },
  { cat: "Daily chat", roman: "Enti sangathi?", en: "What's up? / What's the news?", mission: "Ask a friend 'Enti sangathi?' the next time you meet them." },
  { cat: "Daily chat", roman: "Em tinaalani undi?", en: "What should we eat?", mission: "Ask your husband this at lunch, and decide together." },

  // Food
  { cat: "Food", roman: "Kaaram ekkuva", en: "It's too spicy", mission: "At lunch, say this after the first bite of a fiery curry. Drink some water right after!" },
  { cat: "Food", roman: "Chaala bagundi", en: "It's very tasty", mission: "Compliment the cook today. Even if it's you!" },
  { cat: "Food", roman: "Inkonchem", en: "A little more", mission: "Ask for a little more rice at dinner, just like at a Telugu home." },
  { cat: "Food", roman: "Chaalu", en: "That's enough", mission: "Say it when you're full, and turn down dessert politely." },
  { cat: "Food", roman: "Annam tinnaava?", en: "Did you eat rice?", mission: "Ask your husband this at dinner. It's the classic Telugu dinner question." },
  { cat: "Food", roman: "Perugu kaavali", en: "I want curd", mission: "Ask for curd with your rice at lunch today." },
  { cat: "Food", roman: "Tea kaavali", en: "I want tea", mission: "Ask your husband for a cup of tea in the morning." },
  { cat: "Food", roman: "Kaapi ivvandi", en: "Please give me coffee", mission: "Say it politely with your morning coffee order, and see how he responds." },
  { cat: "Food", roman: "Pachadi bagundi", en: "The chutney is good", mission: "Praise the chutney at the next meal, even if the cook is your husband." },
  { cat: "Food", roman: "Pappu, annam, pachadi", en: "Dal, rice, chutney", mission: "Name your lunch in Telugu, one word per dish. It's the classic Telugu meal!" },

  // Home and family
  { cat: "Home and family", roman: "Maa intiki raa", en: "Come to our home", mission: "Invite a friend over this week using this line." },
  { cat: "Home and family", roman: "Maa amma", en: "My mother", mission: "Show someone a photo of your mother and say 'Maa amma'." },
  { cat: "Home and family", roman: "Maa nanna", en: "My father", mission: "Tell a friend about your father, starting with 'Maa nanna'." },
  { cat: "Home and family", roman: "Nenu intlone unnaanu", en: "I'm at home", mission: "Tell your husband 'Nenu intlone unnaanu' when he calls from office." },
  { cat: "Home and family", roman: "Intlo unnaara?", en: "Are you at home?", mission: "Ask a friend this before you visit them." },
  { cat: "Home and family", roman: "Pillalu ela unnaru?", en: "How are the kids?", mission: "Ask a friend with children this the next time you talk." },
  { cat: "Home and family", roman: "Maa intlo andaru bagunnaaru", en: "Everyone at our home is fine", mission: "Tell a relative this when they ask about your family." },
  { cat: "Home and family", roman: "Nee peru emiti?", en: "What's your name?", mission: "Ask a new neighbour or someone you meet today this." },
  { cat: "Home and family", roman: "Naa peru ___", en: "My name is ___", mission: "Introduce yourself to someone new today: 'Naa peru' and then your name." },

  // Out and about
  { cat: "Out and about", roman: "Ee dhara entha?", en: "What's the price?", mission: "Ask the vegetable seller this at the market today." },
  { cat: "Out and about", roman: "Takkuva cheyyandi", en: "Please reduce the price", mission: "Bargain politely for one item. Smile while you do it!" },
  { cat: "Out and about", roman: "Idi tiskondi", en: "Please take this", mission: "Hand your husband a small snack and say 'Idi tiskondi!'" },
  { cat: "Out and about", roman: "Auto vastaara?", en: "Will the auto come?", mission: "Ask an auto driver this when you're waiting on the road." },
  { cat: "Out and about", roman: "Ikkada aapandi", en: "Please stop here", mission: "Tell the auto driver this when you reach your stop." },
  { cat: "Out and about", roman: "Ikkada kurchondi", en: "Please sit here", mission: "Offer someone a seat with this, in a waiting room or on a bus." },
  { cat: "Out and about", roman: "Ekkada undi?", en: "Where is it?", mission: "Ask a shopkeeper where an item is, using this line." },
  { cat: "Out and about", roman: "Entha dooram?", en: "How far is it?", mission: "Ask a friend how far their house is from yours." },
  { cat: "Out and about", roman: "Bus stop ekkada?", en: "Where is the bus stop?", mission: "Ask a stranger this on a walk, then thank them with 'Dhanyavaadaalu'." },
  { cat: "Out and about", roman: "Sare, velladaam", en: "Okay, let's go", mission: "Say it when your husband is ready to head out." },

  // Weather
  { cat: "Weather", roman: "Vaana padutondi", en: "It's raining", mission: "Say it to your husband the moment it starts raining." },
  { cat: "Weather", roman: "Chaala vedi", en: "It's very hot", mission: "Say it at lunch when the afternoon sun is strong." },
  { cat: "Weather", roman: "Chali ga undi", en: "It's very cold", mission: "Say it in the morning when you step out into the cold." },
  { cat: "Weather", roman: "Gaali ekkuva", en: "It's very windy", mission: "Say it when the wind blows your hair all over your face." },
  { cat: "Weather", roman: "Ee roju chaala bagundi", en: "Today's weather is very nice", mission: "Say it to the first person you meet this morning." },
  { cat: "Weather", roman: "Manchu padutondi", en: "It's foggy", mission: "Say it on a foggy morning and see if your husband agrees." },

  // Reactions
  { cat: "Reactions", roman: "Avunu", en: "Yes", mission: "Answer every yes-or-no question today with 'Avunu' at least once." },
  { cat: "Reactions", roman: "Kaadu", en: "No", mission: "Use it politely today to turn down one request, like a second dessert." },
  { cat: "Reactions", roman: "Sare", en: "Okay", mission: "Say it when your husband suggests a plan and you agree." },
  { cat: "Reactions", roman: "Nijamaa?", en: "Really?", mission: "React like a film star when your husband tells you some news. Use a dramatic face!" },
  { cat: "Reactions", roman: "Anthe", en: "Exactly", mission: "Agree with your husband once in a conversation today." },
  { cat: "Reactions", roman: "Manchidi", en: "That's good", mission: "Say it when your husband tells you good news." },
  { cat: "Reactions", roman: "Baagundi", en: "It's nice", mission: "Say it about the next thing you see that you like: a dress, a dish or a film." },
  { cat: "Reactions", roman: "Parvaledu", en: "It's okay / No problem", mission: "Reply to 'Sorry' with this the next time someone apologises." },
  { cat: "Reactions", roman: "Hammayya", en: "Phew, what a relief!", mission: "Say it when something stressful finally ends, like the bus arriving." },
  { cat: "Reactions", roman: "Ayyo", en: "Oh no!", mission: "Say it when you drop something today, then laugh about it." },
  { cat: "Reactions", roman: "Oho!", en: "Oh! / Ooh!", mission: "Say it when your husband reveals a surprise." },
  { cat: "Reactions", roman: "Adi nijam", en: "That's true", mission: "Agree with something your husband says that you know is true." },

  // Feelings
  { cat: "Feelings", roman: "Naaku nachindi", en: "I liked it", mission: "Tell your husband about one thing you liked today: a dish, a film or a song." },
  { cat: "Feelings", roman: "Naaku nachaledu", en: "I didn't like it", mission: "Say it gently about one thing, then say what you did like." },
  { cat: "Feelings", roman: "Ninnu miss avuthunnaanu", en: "I miss you", mission: "If your husband is away tonight, tell him this on the phone." },
  { cat: "Feelings", roman: "Nuvvu naaku chaala ishtam", en: "I like you a lot", mission: "Say it to your husband before you sleep tonight." },
  { cat: "Feelings", roman: "Ninnu premisthunnaanu", en: "I love you", mission: "Say it to your husband tonight. Yes, really!" },
  { cat: "Feelings", roman: "Nenu unnaanu", en: "I'm here", mission: "Say it to a friend who is worried about something." },
  { cat: "Feelings", roman: "Bhayapadaku", en: "Don't be scared", mission: "Say it to someone who looks scared, even a pet!" },
  { cat: "Feelings", roman: "Chaala santhosham", en: "I'm very happy", mission: "Say it the next time something good happens, however small." },
  { cat: "Feelings", roman: "Nenu busy ga unnaanu", en: "I'm busy right now", mission: "Say it when your husband asks you to help with chores, and smile." },

  // Asking
  { cat: "Asking", roman: "Enti?", en: "What?", mission: "Ask 'Enti?' the next time someone calls you from another room." },
  { cat: "Asking", roman: "Enduku?", en: "Why?", mission: "Ask your husband 'Enduku?' once today, about something he does." },
  { cat: "Asking", roman: "Evaru?", en: "Who?", mission: "Ask 'Evaru?' when someone knocks on the door." },
  { cat: "Asking", roman: "Eppudu jarigindi?", en: "When did it happen?", mission: "Ask about something that happened today." },
  { cat: "Asking", roman: "Emaindi?", en: "What happened?", mission: "Ask 'Emaindi?' when your husband looks upset." },
  { cat: "Asking", roman: "Malli cheppava?", en: "Can you say that again?", mission: "Use it the next time you don't catch what someone said." },
  { cat: "Asking", roman: "Telugulo cheppu", en: "Say it in Telugu", mission: "Ask your husband to switch to Telugu for one sentence." },
  { cat: "Asking", roman: "Ardham ayyinda?", en: "Did you understand?", mission: "Ask your husband this after you say a new phrase." },
  { cat: "Asking", roman: "Entha time ayindi?", en: "What time is it?", mission: "Ask your husband the time, and answer him back in Telugu." },

  // Requests
  { cat: "Requests", roman: "Naaku neellu kaavali", en: "I need water", mission: "Ask for water in Telugu at lunch today." },
  { cat: "Requests", roman: "Vaddu", en: "No thanks", mission: "Use it to decline a second helping politely." },
  { cat: "Requests", roman: "Aagu", en: "Wait", mission: "Ask your husband to wait for you at the door." },
  { cat: "Requests", roman: "Kasepu aagu", en: "Wait a little", mission: "Use this softer version when someone is in a hurry." },
  { cat: "Requests", roman: "Raa", en: "Come", mission: "Call your husband to the kitchen with 'Raa!'. Use 'Randi' with elders." },
  { cat: "Requests", roman: "Cheppu", en: "Tell me", mission: "Ask your husband 'Cheppu' when you want to hear his news." },
  { cat: "Requests", roman: "Kshaminchu", en: "Sorry, forgive me", mission: "Say it sincerely if you forget something today." },
  { cat: "Requests", roman: "Dhanyavaadaalu", en: "Thank you", mission: "Thank the vegetable seller or your husband with this today." },
  { cat: "Requests", roman: "Marchipoyaanu", en: "I forgot", mission: "Say it when you forget to buy something, and laugh about it." },
  { cat: "Requests", roman: "Konchem sahayam cheyyava?", en: "Can you help a little?", mission: "Ask your husband this when you need help with something small." },

  // Compliments
  { cat: "Compliments", roman: "Nuvvu chala andanga unnav", en: "You look very beautiful", mission: "Say it to your husband when he wears a new shirt." },
  { cat: "Compliments", roman: "Super ga unnav", en: "You look super", mission: "Say it to someone who has made an effort with their outfit." },
  { cat: "Compliments", roman: "Nuvvu bangaaram", en: "You're gold (you're precious)", mission: "Say it to your husband, but only if you really mean it!" },
  { cat: "Compliments", roman: "Chala baagunnav", en: "You're doing very well", mission: "Say it to someone who is doing a good job, like your husband with the chores." },
  { cat: "Compliments", roman: "Nee vantalu chala bagunnayi", en: "Your cooking is very good", mission: "Tell whoever cooked today." },
  { cat: "Compliments", roman: "Manchi pani chesaavu", en: "You did a good job", mission: "Say it to your husband after he finishes a task." },

  // Fun
  { cat: "Fun", roman: "Chaala ekkuva", en: "Too much!", mission: "Say it when your husband brings home too many sweets." },
  { cat: "Fun", roman: "Bhale!", en: "Wow, great!", mission: "Say it when your husband does something impressive." },
  { cat: "Fun", roman: "Ayyo Rama Rama", en: "Oh my God, Rama Rama!", mission: "Say it when something dramatic happens on TV." },
  { cat: "Fun", roman: "Naaku oka doubt undi", en: "I have a doubt", mission: "Ask your husband a silly question starting with this." },
  { cat: "Fun", roman: "Naaku chala kopam ga undi", en: "I'm very angry", mission: "Say it playfully (no real anger!) when your husband takes the last piece of cake." },
  { cat: "Fun", roman: "Chala bore kottindi", en: "It was very boring", mission: "Say it about a film or a meeting you didn't enjoy." },

  // Work and study
  { cat: "Work and study", roman: "Naaku office ki time ayyindi", en: "I'm late for office", mission: "Say it when you're hurrying out of the house in the morning." },
  { cat: "Work and study", roman: "Pani ekkuva undi", en: "There is a lot of work", mission: "Say it when your to-do list looks long, then tackle just one item." },
  { cat: "Work and study", roman: "Naaku exam undi", en: "I have an exam", mission: "Tell your husband this when you need a quiet evening to study." },
  { cat: "Work and study", roman: "Chaduvukuntunnaanu", en: "I'm studying", mission: "Say it when you sit down with a book, so the family knows not to disturb you." },
  { cat: "Work and study", roman: "Naaku meeting undi", en: "I have a meeting", mission: "Tell your husband this when he asks why you're busy this afternoon." },
  { cat: "Work and study", roman: "Chala kashtam undi", en: "It's very difficult", mission: "Say it about a hard task, then ask someone to help you." },
  { cat: "Work and study", roman: "Ippude chestaanu", en: "I'll do it right now", mission: "Say it when your husband asks you to do something, then do it!" },
  { cat: "Work and study", roman: "Ippudu time ledu", en: "I don't have time right now", mission: "Say it kindly when someone interrupts your work." },
  { cat: "Work and study", roman: "Sahayam kaavali", en: "I need help", mission: "Ask for help today, even for something small." },
  { cat: "Work and study", roman: "Nenu sahayam chesta", en: "I'll help you", mission: "Offer help to someone today with this line." },
  { cat: "Work and study", roman: "Office lo andaru manchi vaallu", en: "Everyone at the office is good people", mission: "Say it when a friend asks how your colleagues are." },
  { cat: "Work and study", roman: "Repu kaludaam", en: "Let's meet tomorrow", mission: "Make a plan for tomorrow with a friend, using this line." },

  // Health
  { cat: "Health", roman: "Naaku thala noppi ga undi", en: "I have a headache", mission: "Say it when you need rest, then ask someone for a cup of tea." },
  { cat: "Health", roman: "Naaku jwaram ga undi", en: "I have a fever", mission: "Tell your husband this and ask him to check on you." },
  { cat: "Health", roman: "Kadupu noppi ga undi", en: "My stomach hurts", mission: "Say it to a doctor, or to your husband, so he knows how you feel." },
  { cat: "Health", roman: "Mandu tesukuni raa", en: "Go and get the medicine", mission: "Ask your husband this when you feel unwell." },
  { cat: "Health", roman: "Doctor ni pilavandi", en: "Please call the doctor", mission: "Say it to your husband if you feel unwell and need help." },
  { cat: "Health", roman: "Nidra sarigga patledu", en: "I didn't sleep well", mission: "Tell your husband this in the morning, and ask for a light day." },
  { cat: "Health", roman: "Vyayamam cheyyali", en: "I should exercise", mission: "Go for a 10-minute walk today and say this on the way." },
  { cat: "Health", roman: "Nadavadam manchidi", en: "Walking is good", mission: "Tell a friend this after your evening walk." },
  { cat: "Health", roman: "Neeru ekkuva tagu", en: "Drink more water", mission: "Say it to your husband when he's been working all day." },
  { cat: "Health", roman: "Bagaa tinu", en: "Eat well", mission: "Say it to someone who skipped a meal today." },

  // Shopping and money
  { cat: "Shopping and money", roman: "Ee dhara ekkuva", en: "This price is high", mission: "Say it at the shop when something costs more than you expected." },
  { cat: "Shopping and money", roman: "Ee dhara takkuva", en: "This price is low", mission: "Say it when you find a bargain." },
  { cat: "Shopping and money", roman: "Chillara undaa?", en: "Do you have change?", mission: "Ask a shopkeeper this when you pay with a big note." },
  { cat: "Shopping and money", roman: "Card tho chellistaanu", en: "I'll pay by card", mission: "Say it at the counter, then check the bill." },
  { cat: "Shopping and money", roman: "Bill ivvandi", en: "Please give the bill", mission: "Say it at the end of a meal in a restaurant." },
  { cat: "Shopping and money", roman: "Ee vastuvu ekkada dorukutundi?", en: "Where can I find this item?", mission: "Ask a shopkeeper this when you can't find something." },
  { cat: "Shopping and money", roman: "Naaku ee size kaavali", en: "I need this size", mission: "Ask for a size in a clothing shop today." },
  { cat: "Shopping and money", roman: "Adi kaavali", en: "I want that", mission: "Point at something you like and say this." },
  { cat: "Shopping and money", roman: "Inka undaa?", en: "Is there more?", mission: "Ask this when a shopkeeper shows you one item." },
  { cat: "Shopping and money", roman: "Konnanu", en: "I bought it", mission: "Tell your husband what you bought today." },

  // Travel
  { cat: "Travel", roman: "Railway station ekkada undi?", en: "Where is the railway station?", mission: "Ask a stranger this in a new city." },
  { cat: "Travel", roman: "Train eppudu vastundi?", en: "When does the train come?", mission: "Ask a station staff member this before your next journey." },
  { cat: "Travel", roman: "Platform entha?", en: "Which platform?", mission: "Ask this at the station to find your train quickly." },
  { cat: "Travel", roman: "Tickets konnaara?", en: "Did you buy the tickets?", mission: "Ask your husband this before you leave for a trip." },
  { cat: "Travel", roman: "Naaku daari teliyadu", en: "I don't know the way", mission: "Say it if you get lost, then ask someone for directions." },
  { cat: "Travel", roman: "Daari cheppandi", en: "Please tell me the way", mission: "Ask a local this in a new place." },
  { cat: "Travel", roman: "Ikkada left ki tirugu", en: "Turn left here", mission: "Say it to your husband when he's driving." },
  { cat: "Travel", roman: "Ikkada right ki tirugu", en: "Turn right here", mission: "Say it to your husband when he's driving." },
  { cat: "Travel", roman: "Nemmadiga nadapandi", en: "Please drive slowly", mission: "Say it to the auto driver when the road is bumpy." },
  { cat: "Travel", roman: "Helmet pettukondi", en: "Please wear your helmet", mission: "Remind your husband before he rides his bike." },
  { cat: "Travel", roman: "Seat belt pettukondi", en: "Please wear your seat belt", mission: "Say it before the car starts moving." },

  // Time and plans
  { cat: "Time and plans", roman: "Aadivaaram", en: "Sunday", mission: "Ask your husband what he's planning for Sunday." },
  { cat: "Time and plans", roman: "Somavaaram", en: "Monday", mission: "Say it when it's Monday and the week begins." },
  { cat: "Time and plans", roman: "Mangalavaaram", en: "Tuesday", mission: "Say the weekdays in order out loud, starting today." },
  { cat: "Time and plans", roman: "Budhavaaram", en: "Wednesday", mission: "Mention Wednesday in a plan you make this week." },
  { cat: "Time and plans", roman: "Guruvaaram", en: "Thursday", mission: "Say it when you're planning a visit for Thursday." },
  { cat: "Time and plans", roman: "Shukravaaram", en: "Friday", mission: "Say it when Friday evening is near." },
  { cat: "Time and plans", roman: "Shanivaaram", en: "Saturday", mission: "Say it when you're planning a weekend outing." },
  { cat: "Time and plans", roman: "Ee udayam", en: "This morning", mission: "Tell your husband what you did this morning." },
  { cat: "Time and plans", roman: "Ee saayantram", en: "This evening", mission: "Ask your husband if he's free this evening." },
  { cat: "Time and plans", roman: "Ee raatri", en: "Tonight", mission: "Use 'Ee raatri' when you plan dinner with your husband." },
  { cat: "Time and plans", roman: "Ippudu kaadu, tarvaata", en: "Not now, later", mission: "Say it kindly when someone wants your attention at a busy time." },
  { cat: "Time and plans", roman: "Chaala late ayyindi", en: "It's very late", mission: "Say it when the clock shows a late hour and it's time to sleep." },
  { cat: "Time and plans", roman: "Samayaniki vastaanu", en: "I'll come on time", mission: "Say it when you promise to be punctual." },
  { cat: "Time and plans", roman: "Ekkada kalustaam?", en: "Where shall we meet?", mission: "Ask a friend this when you plan a meetup." },

  // Festivals and wishes
  { cat: "Festivals and wishes", roman: "Sankranti shubhakankshalu", en: "Wishes for Sankranti", mission: "Send this wish to a friend during Sankranti." },
  { cat: "Festivals and wishes", roman: "Ugadi shubhakankshalu", en: "Wishes for Ugadi", mission: "Say it to family on Ugadi, the Telugu New Year." },
  { cat: "Festivals and wishes", roman: "Deepavali shubhakankshalu", en: "Wishes for Diwali", mission: "Say it to neighbours during Diwali." },
  { cat: "Festivals and wishes", roman: "Nuthana samvatsara shubhakankshalu", en: "New year wishes", mission: "Say it to your husband on January 1st or on Ugadi." },
  { cat: "Festivals and wishes", roman: "Puttinaroju shubhakankshalu", en: "Happy birthday", mission: "Say it to a friend on their birthday, with a smile." },
  { cat: "Festivals and wishes", roman: "Pelli shubhakankshalu", en: "Wedding wishes", mission: "Say it to a newly married couple you know." },
  { cat: "Festivals and wishes", roman: "Grihapravesham shubhakankshalu", en: "Wishes for a housewarming", mission: "Say it to a friend who has moved into a new home." },
  { cat: "Festivals and wishes", roman: "Abhinandanalu", en: "Congratulations", mission: "Say it to someone who has achieved something today." },
  { cat: "Festivals and wishes", roman: "Anni manchi jaragaali", en: "May everything go well", mission: "Say it to a friend before they start something new." },
  { cat: "Festivals and wishes", roman: "Pandaga chaala bagundi", en: "The festival is very nice", mission: "Say it during any festival or celebration." },
  { cat: "Festivals and wishes", roman: "Pelliki raa", en: "Come to the wedding", mission: "Invite a friend to a family function using this line." },

  // Kitchen and home
  { cat: "Kitchen and home", roman: "Uppu takkuva undi", en: "There is too little salt", mission: "Say it to the cook at lunch, then add a pinch of salt yourself." },
  { cat: "Kitchen and home", roman: "Uppu ekkuva undi", en: "There is too much salt", mission: "Say it when the food is too salty, then drink some water." },
  { cat: "Kitchen and home", roman: "Pulusu bagundi", en: "The tamarind stew is good", mission: "Praise the pulusu at your next meal." },
  { cat: "Kitchen and home", roman: "Nune vesuko", en: "Add some ghee", mission: "Say it at a meal to make the rice more tasty." },
  { cat: "Kitchen and home", roman: "Vanta ayyindi", en: "The cooking is done", mission: "Call the family to eat with this line." },
  { cat: "Kitchen and home", roman: "Paalu techhaava?", en: "Did you bring the milk?", mission: "Ask your husband this when he returns from the shop." },
  { cat: "Kitchen and home", roman: "Illu shubhram ga undi", en: "The house is clean", mission: "Say it after a good cleaning session, then sit back and enjoy." },
  { cat: "Kitchen and home", roman: "Kitiki teeyi", en: "Open the window", mission: "Ask your husband to open the window when the room is hot." },
  { cat: "Kitchen and home", roman: "Light veyyi", en: "Turn on the light", mission: "Say it when the room is dark." },
  { cat: "Kitchen and home", roman: "Light aapu", en: "Turn off the light", mission: "Say it when you leave a room, to save electricity." },
  { cat: "Kitchen and home", roman: "Fan veyyi", en: "Turn on the fan", mission: "Say it on a hot afternoon." },
  { cat: "Kitchen and home", roman: "Fan aapu", en: "Turn off the fan", mission: "Say it when you leave the room." },
  { cat: "Kitchen and home", roman: "TV pettu", en: "Turn on the TV", mission: "Ask your husband to turn on the TV for the evening news." },
  { cat: "Kitchen and home", roman: "Tiffin ayyindi", en: "Breakfast is ready", mission: "Call the family to breakfast with this line." },

  // Chores and kids
  { cat: "Chores and kids", roman: "Bhattalu kadugu", en: "Wash the dishes", mission: "Ask your husband this after a meal, and split the work." },
  { cat: "Chores and kids", roman: "Techi pettu", en: "Bring it and keep it", mission: "Ask someone to bring something and put it away." },
  { cat: "Chores and kids", roman: "Pillalu raarandi", en: "Children, come here", mission: "Call the children to dinner with this line." },
  { cat: "Chores and kids", roman: "Chaduvukondi", en: "Go and study", mission: "Say it to a child before they start homework." },
  { cat: "Chores and kids", roman: "Aata aadukondi", en: "Go and play", mission: "Say it to the children after they finish their homework." },
  { cat: "Chores and kids", roman: "Nidra poyyi", en: "Go to sleep", mission: "Say it to a child at bedtime." },
  { cat: "Chores and kids", roman: "Lechi raa, time ayyindi", en: "Get up, it's late", mission: "Say it to your husband or a child in the morning." },
  { cat: "Chores and kids", roman: "Snaanam cheyyali", en: "I need to bathe", mission: "Say it before you head to the bathroom." },
  { cat: "Chores and kids", roman: "Naaku snaanam ayyindi", en: "I've had my bath", mission: "Say it when you come out fresh after a shower." },
  { cat: "Chores and kids", roman: "Tayaaru avvu", en: "Get ready", mission: "Say it to your husband when it's time to leave." },
  { cat: "Chores and kids", roman: "Istri cheyyi", en: "Iron it", mission: "Ask your husband to iron his shirt for the day." },

  // Feelings and friends
  { cat: "Feelings and friends", roman: "Nenu nee paksham", en: "I'm on your side", mission: "Say it to a friend who is going through a tough time." },
  { cat: "Feelings and friends", roman: "Nuvvu naa friend", en: "You are my friend", mission: "Tell a friend this today." },
  { cat: "Feelings and friends", roman: "Ninnu chusthe santhosham", en: "Seeing you makes me happy", mission: "Say it to your husband when he comes home." },
  { cat: "Feelings and friends", roman: "Maa kosam aagu", en: "Wait for us", mission: "Ask a friend to wait for you when you're running late." },
  { cat: "Feelings and friends", roman: "Naa thappu undi", en: "It's my fault", mission: "Say it honestly when you make a mistake today." },
  { cat: "Feelings and friends", roman: "Chinna pani", en: "It's a small matter", mission: "Say it to calm down someone who is worried over something small." },
  { cat: "Feelings and friends", roman: "Tension ga undi", en: "I'm stressed", mission: "Say it to your husband when you need a break, and take a short walk." },
  { cat: "Feelings and friends", roman: "Bagunnava?", en: "Are you okay?", mission: "Ask a friend this when they look sad." },
  { cat: "Feelings and friends", roman: "Bhayapadaku, nenu unnaanu", en: "Don't worry, I'm here", mission: "Say it to a child or friend who is scared." },
  { cat: "Feelings and friends", roman: "Naaku bhayam ledu", en: "I'm not scared", mission: "Say it when you face something new, like a driving lesson." },

  // Weather and nature
  { cat: "Weather and nature", roman: "Vaana vachindi", en: "It rained", mission: "Say it to your husband after the first rain of the season." },
  { cat: "Weather and nature", roman: "Ee chettu pacha", en: "This tree is green", mission: "Point at a green tree on your walk and say this." },
  { cat: "Weather and nature", roman: "Poolu chaala andanga unnayi", en: "The flowers are very beautiful", mission: "Say it while you look at a garden or a pot of flowers." },
  { cat: "Weather and nature", roman: "Nela andanga undi", en: "The moon is beautiful", mission: "Say it tonight if you see the moon." },
  { cat: "Weather and nature", roman: "Ee roju vaathavaranam bagundi", en: "The weather is good today", mission: "Say it on a pleasant day, to anyone you meet." },

  // Music and TV
  { cat: "Music and TV", roman: "Ee paata chaala bagundi", en: "This song is very good", mission: "Say it when a song you like plays on the radio." },
  { cat: "Music and TV", roman: "Movie chustaam raa", en: "Let's watch a movie", mission: "Pick a Telugu movie to watch with your husband this weekend." },
  { cat: "Music and TV", roman: "Serial chustunnaanu, disturb cheyyaku", en: "I'm watching a serial, don't disturb me", mission: "Say it playfully when your husband talks during your favourite show." },
  { cat: "Music and TV", roman: "Paata padu", en: "Sing a song", mission: "Ask your husband to sing a line of his favourite song." },
  { cat: "Music and TV", roman: "Music vinu", en: "Listen to music", mission: "Put on a song and listen with your husband." },
  { cat: "Music and TV", roman: "Dance cheddam raa!", en: "Let's dance!", mission: "Dance around the house with your husband for one song." },

  // Family members
  { cat: "Family members", roman: "Maa anna", en: "My elder brother", mission: "Tell someone about your elder brother, starting with 'Maa anna'." },
  { cat: "Family members", roman: "Maa akka", en: "My elder sister", mission: "Tell someone about your elder sister, starting with 'Maa akka'." },
  { cat: "Family members", roman: "Maa thammudu", en: "My younger brother", mission: "Tell someone about your younger brother, starting with 'Maa thammudu'." },
  { cat: "Family members", roman: "Maa chelli", en: "My younger sister", mission: "Tell someone about your younger sister, starting with 'Maa chelli'." },
  { cat: "Family members", roman: "Maa thatha", en: "My grandfather", mission: "Tell a child about your grandfather, starting with 'Maa thatha'." },
  { cat: "Family members", roman: "Maa ammamma", en: "My grandmother", mission: "Tell a child about your grandmother, starting with 'Maa ammamma'." },
  { cat: "Family members", roman: "Maa attha", en: "My aunt", mission: "Tell someone about your aunt, starting with 'Maa attha'." },
  { cat: "Family members", roman: "Maa mama", en: "My uncle", mission: "Tell someone about your uncle, starting with 'Maa mama'." },

  // Clothes and looks
  { cat: "Clothes and looks", roman: "Ee dress chaala bagundi", en: "This dress is very nice", mission: "Say it to a friend wearing a new dress." },
  { cat: "Clothes and looks", roman: "Ee saree chaala andanga undi", en: "This saree looks very beautiful", mission: "Say it to a woman in a new saree, or to yourself!" },
  { cat: "Clothes and looks", roman: "Naaku ee color nachindi", en: "I like this colour", mission: "Say it when you see a colour you like." },
  { cat: "Clothes and looks", roman: "Chakkaga tayaaru avvu", en: "Get ready nicely", mission: "Say it to your husband before a family function." },
  { cat: "Clothes and looks", roman: "Mukham kadugu", en: "Wash your face", mission: "Say it to a child or yourself in the morning." },
  { cat: "Clothes and looks", roman: "Doma kuttindi", en: "A mosquito bit me", mission: "Say it when a mosquito bites you, and swat it!" },

  // News talk: paired with the day's headline in the notification and on the page
  { cat: "News talk", roman: "Idhi chusava?", en: "Did you see this?", mission: "Show your husband today's headline and ask this at dinner." },
  { cat: "News talk", roman: "Ee vaartha vinnava?", en: "Did you hear this news?", mission: "Ask your husband this about today's headline." },
  { cat: "News talk", roman: "Idhi nijamaa?", en: "Is this true?", mission: "Ask this when you read a headline you doubt." },
  { cat: "News talk", roman: "Idhi eppudu jarigindi?", en: "When did this happen?", mission: "Ask this about today's headline." },
  { cat: "News talk", roman: "Chedu vaartha", en: "Bad news", mission: "Say it when the headline is bad news, and sigh together." },
  { cat: "News talk", roman: "Manchi vaartha", en: "Good news", mission: "Say it when the headline is good news, and celebrate with a cup of tea." },
  { cat: "News talk", roman: "Naaku ee vishayam telusu", en: "I know about this", mission: "Tell someone you already knew about one of today's headlines." },
  { cat: "News talk", roman: "Naaku telidu", en: "I don't know", mission: "Use it when someone asks about a headline you haven't read." },
  { cat: "News talk", roman: "Nee abhiprayam emiti?", en: "What's your opinion?", mission: "Ask your husband this about today's news." },
  { cat: "News talk", roman: "Ilanti vaartalu bhayapettaayi", en: "Such news is scary", mission: "Say it when a headline worries you." },
  { cat: "News talk", roman: "Ee vishayam chaala mukhyam", en: "This matter is very important", mission: "Say it about the most important headline of the day." },
  { cat: "News talk", roman: "Nenu kooda vinnaanu", en: "I heard it too", mission: "Say it when your husband mentions a headline you already know." }
];


// Day logic shared by the phone page and the notifications, so they always agree.
// Teaching phrases are everything except "News talk" (those pair with the day's headline).
// Four messages a day, at 8 AM, 2 PM, 8 PM and 2 AM India time. Each message has a new phrase.
// On every 7th day, the 8 AM message is a review of a phrase from the past week.
const TEACH = PHRASES.filter(p => p.cat !== "News talk");
const TALK = PHRASES.filter(p => p.cat === "News talk");
const SLOT_HOURS = [2, 8, 14, 20]; // India-time hours of the four messages
const SLOTS = SLOT_HOURS.length;

function todayDayNumber() {
  const ymd = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const [y, m, d] = ymd.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function istHour() {
  const h = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23" }).format(new Date());
  return Number(h) % 24;
}

// The most recent message at a given India-time day and hour: { day, slot }.
function latestMessage(day, hour) {
  if (hour < SLOT_HOURS[0]) return { day: day - 1, slot: SLOTS - 1 };
  return { day, slot: SLOT_HOURS.filter(h => h <= hour).length - 1 };
}

// What a message shows: { phrase, review, talk }.
// Message number m counts every message since day 0. Review messages are m = 28j
// (the 8 AM message of every 7th day), so they don't use up a new phrase.
function pickForMessage(day, slot) {
  const N = TEACH.length;
  const m = day * SLOTS + slot;
  const isReview = day % 7 === 0 && slot === 0;
  const newIdx = m - Math.ceil(m / 28); // how many new phrases came before this message
  let phrase;
  if (isReview) {
    // Repeat one of the last ~18 new phrases (about the past six days).
    const j = day / 7;
    phrase = TEACH[((newIdx - 1 - (j % 18)) % N + N) % N];
  } else {
    phrase = TEACH[newIdx % N];
  }
  return { phrase, review: isReview, talk: TALK[m % TALK.length] };
}

if (typeof module !== "undefined") module.exports = { PHRASES, TEACH, TALK, SLOT_HOURS, pickForMessage, latestMessage, todayDayNumber, istHour };
