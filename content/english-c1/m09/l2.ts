import {
  box,
  choose,
  gaps,
  homework,
  lesson,
  listening,
  match,
  quiz,
  record,
  section,
  sort,
  suggested,
  table,
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 9.2 As it were… — G: register: formal ↔ neutral ↔ informal (the same message three ways); hedging fillers (as it were, so to speak, if you like, sort of, kind of); spoken linkers (mind you, then again, still). V: politeness and tone (condescending, curt, patronizing, deferential, stilted, colloquial, passive-aggressive, a faux pas, come across as, strike the right tone…). S: tell the same news to different people. Main format: match messages and readers + a long reading (Kenji on email tone, ~760 words) + BBC Learning English video in class + a long listening (Aliya tells the same bad news three times, ~3:15).
// Facts checked: Kruger, Epley, Parker & Ng, "Egocentrism over e-mail" (Journal of Personality and Social Psychology, 2005) — people who wrote messages expected about 78% of readers to recognize their tone (for example sarcasm or seriousness), but only about 56% did — close to chance.
// Vocabulary checked against A1–B2 and C1 modules 1–9.1: no repeats ("tactful", "blunt", "register", "jargon" avoided — used before).
// Warm-up format: match (message and reader) — after a quiz in 9.1. Characters: Kenji (the column), Aliya, Dana, Mrs. Omarova (new — a client).
export default lesson("c1-9.2", "As it were…", () => [
  section("Warm-up: Who is it for?", [
    box(
      "Today you will…",
      "- find out why emails are so often misunderstood 📧\n- move between formal, neutral and informal English — and soften what you say: *as it were, mind you, then again* 🎚️\n- tell the same news to three very different people 🗣️",
    ),
    match("Match the messages and the people they were written for. ✉️", [
      ["“We regret to inform you that your application has been unsuccessful.”", "a job applicant"],
      ["“Any chance you could grab some milk on the way home?”", "a flatmate"],
      ["“I would be grateful if you could confirm the date at your earliest convenience.”", "a client"],
      ["“Can we move our call to 3? Something came up.”", "a colleague you know well"],
      ["“Dear Professor Hart, I am writing to ask whether you might be willing to…”", "a university teacher you've never met"],
      ["“Miss you! Call me when you land ❤️”", "a family member"],
    ]),
    text(
      "Talk to your teacher.",
      "- Which messages sound the most formal? Which words make them formal?\n- Have you ever sent a message in the wrong tone — too formal, too casual, too short?\n- In your language, how do you show respect in writing? Is it different in English?",
    ),
    suggested("**Sample answers:**\n- *\"We regret to inform you…\" — very formal: \"regret\", \"inform\", passives.*\n- *Yes — I wrote \"Hey!\" to my boss's boss. Embarrassing.*\n- *In Russian we use \"Вы\" and full names; English uses \"Dear…\" and more indirect phrases.*"),
    tip("Point out formal markers: *regret to inform, I would be grateful, at your earliest convenience, whether you might be willing*; and informal ones: *any chance, grab, came up, Miss you!* The table in the grammar section organizes them."),
  ]),

  section("Vocabulary: Politeness and tone", [
    words("Tone and politeness", [
      ["come across as", "🪞 seem to other people", "His email came across as rude, though he didn't mean it."],
      ["strike the right tone", "🎯 speak or write in a way that suits the situation"],
      ["condescending", "🧐 behaving as if you are better or more intelligent than others"],
      ["patronizing", "👶 talking to someone as if they were a child"],
      ["curt", "✂️ rudely short (about a reply)"],
      ["passive-aggressive", "😶‍🌫️ showing anger indirectly, not openly"],
      ["deferential", "🙇 showing a lot of respect, often too much"],
      ["overfamiliar", "🤝 too friendly in a situation that needs distance"],
      ["stilted", "🪵 too formal and unnatural"],
      ["colloquial", "💬 used in informal conversation"],
      ["a faux pas", "🙊 a socially embarrassing mistake"],
      ["tongue-in-cheek", "😏 said as a joke, not seriously"],
    ]),
    match("Match the messages and the words.", [
      ["“Fine.” (reply to a long, friendly email)", "curt"],
      ["“As I already explained in my previous email…”", "passive-aggressive"],
      ["“Let me explain it slowly, so you understand.”", "patronizing"],
      ["“Hey babe, send me those figures x” (to a new client)", "overfamiliar"],
      ["“It would be my greatest honor to humbly request a moment of your valuable time.”", "deferential"],
      ["“Calling your boss by the wrong name at a dinner party.”", "a faux pas"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Writing to a new client, it's hard to strike the right [tone].\n2. His reply was [tongue-in-cheek] — he didn't really mean that we're all fired.\n3. The textbook dialogue sounded [stilted]; nobody talks like that.\n4. “Gonna” and “wanna” are [colloquial] — fine in chat, not in an essay.\n5. She didn't mean to [come] across as rude; she was just tired.\n6. He explained the idea in a [condescending] way, as if we were all stupid.",
    ),
    text("Use the new words. 🗣️", "- Tell about a faux pas you made abroad or in a new workplace.\n- How do you strike the right tone in an email to a new client?\n- When does friendly become overfamiliar?"),
    suggested("**Sample answers:**\n- *I used a first name with a senior manager on day one.*\n- *Polite but warm, mirroring their style.*\n- *When you joke about personal things too early.*"),
  ]),

  section("Reading: The email that started a war", [
    tip("A long text (~760 words). First reading — 7 minutes: *Why are emails so often misunderstood, according to Kenji?* Then the tasks. Ask the student to find examples of formal, neutral and informal language in the column — and in the emails Kenji quotes."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Kenji's colleague meant the word “Noted.” to be friendly.", true],
        ["In the 2005 study, writers expected most readers to understand their tone.", true],
        ["Readers understood the writers' tone in almost every case.", false],
        ["Kenji thinks emojis are always unprofessional.", false],
        ["Kenji suggests reading important emails aloud before sending them.", true],
        ["Kenji believes difficult news is best delivered by email.", false],
      ],
      {
        read: [
          "## 📧 The email that started a war",
          "*by Kenji, a team leader at a tech company in Almaty*",
          "The worst conflict in my team's history started with one word. A client had sent a long, slightly anxious email listing changes they wanted to the design. One of my most careful developers read it, agreed with every point and replied: \"Noted.\" Then he went back to work, pleased that he had been efficient.",
          "The client read \"Noted.\" very differently. To them, it came across as curt, even passive-aggressive — the reply of someone who was annoyed and couldn't be bothered to say more. They wrote to my boss. My boss wrote to me. By the end of the day, three people were upset, and the developer had no idea why. \"I said I'd noted it,\" he told me. \"What else was I supposed to say?\"",
          "It turns out we are all much worse at conveying tone in writing than we think. In 2005, the psychologists Justin Kruger, Nicholas Epley and their colleagues asked people to write short messages that were, for example, sarcastic or serious, and then to predict whether readers would understand which was which. The writers were confident: they expected about 78 percent of readers to get it right. In fact, only about 56 percent did — not much better than guessing. The writers could \"hear\" their own tone of voice as they wrote, so it seemed obvious to them. The readers had only the words.",
          "In speech, we rely on far more than words. Tone of voice, facial expressions and timing all tell the listener how to interpret what we say. A friend who says \"Great idea\" with a smile and a friend who says it with rolled eyes are saying opposite things. Writing removes all of that. What is left is register: the choices of vocabulary, grammar and length that make a message sound formal, neutral or informal, warm or cold.",
          "The problem is that people read the same register differently. A short reply that feels efficient to one person feels rude to another. A long, formal email that feels respectful to someone from one culture can feel stilted or even condescending to someone from another. My Kazakh colleagues often find my Japanese-style politeness slightly over the top; my English friends find my Kazakh colleagues' directness refreshing, if a little alarming. Then again, I've received emails from London so full of polite softeners — \"I just wondered if, perhaps, when you have a moment…\" — that I couldn't work out what was actually being asked.",
          "So what have I learned? First, length sends a message, as it were. A one-word reply to a long, emotional email will almost always feel cold, however friendly you intend it to be. \"Thanks — that's all clear, and we'll start on the changes today\" takes ten seconds longer to write and prevents a war.",
          "Second, match the register of the person you're writing to, at least at first. If a new client writes \"Dear Mr. Tanaka\", I don't reply \"Hey!\". If they start using first names and shorter emails, I follow. It's a bit like a dance: someone has to lead, and it usually isn't the person who knows the other least.",
          "Third, emojis are not the enemy. A small smile can tell the reader that a message is tongue-in-cheek or friendly, which words alone may fail to do. Mind you, I'd still think twice before sending a laughing face to a bank.",
          "Fourth, read important emails aloud before you send them — ideally in the voice of the person who will receive them. If it sounds patronizing, curt or passive-aggressive in their voice, it probably is. Phrases like \"As I mentioned before\" and \"Just to clarify, again\" are particularly dangerous.",
          "Finally, know when not to write at all. Bad news, criticism and anything emotional are almost always better delivered by phone or face to face, where your voice can do the work that words can't. An email can follow, to confirm the details.",
          "As for my developer, he and the client are now on excellent terms. He replies to every email with at least two sentences. And he has, so to speak, retired the word \"Noted.\" 😊",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why did the client get upset?", options: ["*The one-word reply seemed curt and passive-aggressive.", "The developer refused the changes.", "The email had mistakes."] },
      { q: "Why were the writers in the 2005 study so confident?", options: ["*They could “hear” their own tone in their heads.", "They were professional writers.", "They used emojis."] },
      { q: "What does Kenji say about different cultures?", options: ["*People read the same register differently.", "Everyone prefers formal emails.", "Japanese emails are the clearest."] },
      { q: "What is Kenji's advice about register?", options: ["*Match the other person's register, at least at first.", "Always be informal.", "Always be very formal."] },
      { q: "When should you avoid email, according to Kenji?", options: ["*for bad news, criticism and emotional topics", "for meetings", "for clients"] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. worried and nervous: [anxious]\n2. explain the meaning of something: [interpret]\n3. too much, excessive (four words): over the [top]\n4. pleasantly new and different: [refreshing]\n5. on very good terms: excellent [terms]\n6. stopped using (about a word, jokingly): [retired]",
    ),
    text("Talk about the text.", "- Why did \"Noted.\" cause such a problem?\n- Is it the writer's or the reader's responsibility to avoid misunderstandings in short messages?\n- Rewrite \"Noted.\" so that the client feels heard — in one or two sentences."),
    suggested("**Sample answers:**\n- *The developer meant \"efficient\"; the client read it as curt, even passive-aggressive.*\n- *Mostly the writer's — tone is invisible in text, so we need to add warmth.*\n- *\"Thanks for the detailed list — all clear. We'll have the changes ready by Thursday.\"*"),
  ]),

  section("Video: Formal and informal English", [
    video("Watch: BBC Learning English — Formal English and informal English (English Masterclass).", "hdKYl8Tg_FQ"),
    text(
      "After the video: talk about it.",
      "- What features of formal and informal English does the video mention?\n- Which examples were new to you?\n- Rewrite one of Kenji's quoted emails in two different registers.",
    ),
    suggested("**Help (answers depend on the video):**\n- *Formal: longer words of Latin origin, passives, no contractions. Informal: phrasal verbs, contractions, short sentences.*\n- *\"Kindly\", \"furthermore\" — new for me.*\n- *Formal: \"I would be grateful if you could send the contract.\" Informal: \"Any chance you could send the contract?\"*"),
    tip("Ask the student to explain the difference using today's markers: *Formal English tends to… whereas informal English, mind you, …*"),
  ]),

  section("Grammar: Register and tone", [
    quiz("Notice the rule 🔍 Look: “Length sends a message, as it were.” · “Mind you, I'd still think twice before sending a laughing face to a bank.” · “Then again, I've received emails so full of softeners…”", [
      { q: "“as it were” shows that the writer…", options: ["*is using an expression loosely or not quite literally", "is giving an order", "is quoting someone"] },
      { q: "“Mind you” introduces…", options: ["*a point that limits or contrasts with what was just said", "a new topic", "a conclusion"] },
      { q: "“Then again” means…", options: ["*but on the other hand", "again and again", "after that"] },
    ]),
    table("register-markers"),
    sort("Formal or informal? Sort. 🧩", {
      "🎩 formal": ["We regret to inform you…", "I would be grateful if…", "Please do not hesitate to…", "at your earliest convenience", "Nevertheless"],
      "👕 informal": ["Bad news, I'm afraid…", "Any chance you could…?", "Give me a shout", "ASAP", "Mind you"],
    }),
    choose(
      "Choose the best option for the situation.",
      "1. To a new client: [*I would be grateful if you could send the contract./Send me the contract, yeah?/Oi, contract. Now.]\n2. To a close friend: [*Any chance you could pick me up?/I would be grateful if you could collect me./Dear Sir or Madam, kindly collect me.]\n3. Softening: He's a genius, [*so to speak/as a speak/so speaking] — at least in his own opinion.\n4. Contrast: The hotel was expensive. [*Mind you/Mind it/Minding you], the breakfast was amazing.\n5. Other side: I'd love to live in London. [*Then again/Again then/Then again of], the rent is crazy.\n6. Formal letter ending: [*I look forward to hearing from you./Talk soon!/Bye bye, kisses!]",
    ),
    gaps(
      "Rewrite in the register given. Complete.",
      "1. Formal → neutral: We regret to inform you that the event has been canceled. → I'm [sorry] to tell you that the event has been canceled.\n2. Informal → formal: Give me a shout if you need anything. → Please do not [hesitate] to contact me if you need anything.\n3. Neutral → informal: Could you send it, please? → Any [chance] you could send it?\n4. Neutral → formal: Let me know as soon as possible. → Please let me know at your earliest [convenience].\n5. Formal → informal: The meeting has been postponed. → The meeting's [off] for now.\n6. Neutral → formal: Can you help me? → I would be [grateful] if you could help me.",
    ),
    tip("Say it right: *as it were* and *so to speak* are said quickly, almost in brackets, with a lower voice: *He's the boss — (as it were) — of the kitchen.* *Mind you* and *Then again* start a new idea and get a small pause after them."),
  ]),

  section("Listening: Three ways to say it", [
    tip("A long listening — about 3 minutes 15 seconds. The launch of a client's app has to be delayed by two weeks. Aliya gives the same news three times: to the client, Mrs. Omarova, to Kenji, and to her friend Dana. First listen: *How does Aliya's language change?* Second listen: the tasks."),
    ...listening(
      "Listen to Aliya giving the same news to three different people.",
      "**Aliya:** Good afternoon, Mrs. Omarova. Thank you for taking my call. I'm afraid I have some news about the launch that I wanted to share with you personally.\n\n**Mrs. Omarova:** Go ahead.\n\n**Aliya:** During our final tests, we discovered a problem with how the app handles payments on some older phones. It's not a large problem, but it could affect a number of your customers. In order to fix it properly, we would like to postpone the launch by two weeks, to the twentieth.\n\n**Mrs. Omarova:** Two weeks. That's disappointing, I must say. We've already announced the date.\n\n**Aliya:** I completely understand, and I apologize for the inconvenience. We considered launching on time and fixing the problem afterwards. However, we felt it would be unwise to risk payments failing for real customers on the first day. We'd rather lose two weeks than your customers' trust.\n\n**Mrs. Omarova:** Hmm. That's a fair point. What do I tell my team?\n\n**Aliya:** I'll send you a short written summary this afternoon that you're welcome to share. It will include the new timeline and what has been fixed. And should you have any questions, please don't hesitate to call me directly.\n\n**Mrs. Omarova:** Very well. Thank you for telling me yourself, rather than by email.\n\n**Kenji:** So? How did she take it?\n\n**Aliya:** Better than I expected. She wasn't happy, but she understood. I explained it was about payments on older phones, and that we'd rather delay than risk it. She actually thanked me for calling instead of emailing.\n\n**Kenji:** Good. That was the right call — literally. Did you give her a new date?\n\n**Aliya:** The twentieth. And I promised her a written summary today.\n\n**Kenji:** Can we really make the twentieth?\n\n**Aliya:** I think so. Dias has already found the cause. Mind you, if anything else comes up during testing, it'll be tight.\n\n**Kenji:** Then let's not promise anything else for now. And send me the summary before it goes out — not because I don't trust you, but because she'll forward it to her boss.\n\n**Aliya:** Will do. Should I mention that the bug was in code from the old version?\n\n**Kenji:** I'd leave that out. It sounds like we're blaming someone else. Just say what happened, what we've done and what happens next. Short, clear, no excuses.\n\n**Aliya:** Short, clear, no excuses. Got it.\n\n**Dana:** Hello?\n\n**Aliya:** Hey, it's me. Are you busy?\n\n**Dana:** Never too busy for you. What's up? You sound exhausted.\n\n**Aliya:** I am. Remember that app I told you about? The one for the shops?\n\n**Dana:** The one that's launching next week?\n\n**Aliya:** Was launching. We found a bug yesterday — payments go wrong on old phones — so we've pushed it back two weeks. I had to ring the client and tell her. I was so nervous I wrote the whole thing down first, like a speech.\n\n**Dana:** And?\n\n**Aliya:** She took it pretty well, actually. Kind of grumpy at first, but fine in the end. Then again, I did grovel a bit.\n\n**Dana:** You? Grovel? Never.\n\n**Aliya:** Professionally grovel. There's a difference. Anyway — I need wine and someone to complain to. Tonight?\n\n**Dana:** I'll bring the wine. You bring the complaints.\n\n**Aliya:** Deal. Usual place, eight-ish?\n\n**Dana:** See you there. And well done, by the way. Telling people bad news is the worst bit of any job.\n\n**Aliya:** Tell me about it.",
    ),
    quiz("Listen and choose.", [
      { q: "Why is the launch delayed?", options: ["*There's a problem with payments on some older phones.", "The client changed the design.", "Aliya is ill."] },
      { q: "Why didn't the team launch on time and fix it later?", options: ["*They didn't want payments to fail for real customers.", "It was impossible to launch.", "The client asked them to wait."] },
      { q: "What did Mrs. Omarova appreciate?", options: ["*that Aliya told her by phone, personally", "that the delay was short", "the discount"] },
      { q: "Why does Kenji want to see the summary first?", options: ["*The client will forward it to her boss.", "He doesn't trust Aliya.", "He wants to change the date."] },
      { q: "How does Aliya describe the client's reaction to Dana?", options: ["*grumpy at first, but fine in the end", "furious", "delighted"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The new launch date is the twentieth.", true],
      ["Mrs. Omarova had not announced the launch date yet.", false],
      ["Dias has already found the cause of the problem.", true],
      ["Kenji thinks it's fine to promise more things to the client.", false],
      ["Aliya wrote down what she wanted to say before calling.", true],
      ["Aliya and Dana will meet at about eight.", true],
    ]),
    gaps(
      "Complete the phrases. Then say who Aliya was talking to.",
      "1. I'm afraid I have some news that I wanted to share with you [personally]. (the client)\n2. I apologize for the [inconvenience]. (the client)\n3. Should you have any questions, please don't [hesitate] to call me. (the client)\n4. [Mind] you, if anything else comes up, it'll be tight. (Kenji)\n5. We've pushed it [back] two weeks. (Dana)\n6. Kind of grumpy at first, but fine in the end. Then [again], I did grovel a bit. (Dana)",
    ),
    text("Talk about the listening.", "- What's the news? How does Aliya explain the decision to the client?\n- How does her language change for the other two people?\n- Which register is hardest for you? Why?"),
    suggested("**Answers:** *A payment problem on older phones means postponing the launch by two weeks, to the 20th. To Mrs. Omarova: formal, apologetic, with reasons (\"We'd rather lose two weeks than your customers' trust\") and a written summary. With colleagues and friends she becomes more direct and informal.*\n\n**Sample opinion:** *Formal phone calls — I'm afraid of sounding rude.*"),
  ]),

  section("Let's talk: Same news, three people", [
    text(
      "Tell it three ways 🗣️",
      "Choose a piece of news (or use your own):\n\n- You can't finish an important project on time.\n- You're leaving your job / school / course.\n- An event you organized has to be canceled.\n- You've broken something you borrowed.\n\nTell it to **three people**, one after another (your teacher plays each):\n\n1. 🎩 someone senior you don't know well (formal)\n2. 👔 a colleague or classmate (neutral)\n3. 👕 a close friend (informal)\n\nUse: *I'm afraid… / I regret… / as it were / mind you / then again / any chance… / give me a shout*\n\nThen discuss: **Which version was hardest for you? Why?**",
    ),
    suggested("**Sample (can't finish the project):**\n- *To the boss: \"I'm afraid the project won't be completed by Friday. I would be grateful if we could discuss a new deadline.\"*\n- *To a colleague: \"Bad news — we're not going to make Friday. Could you help me with the data?\"*\n- *To a friend: \"Ugh, the project's a mess — no way I'm finishing by Friday!\"*\n\n**Your roles:** react in each register."),
    tip("Listen for consistent register within each version — mixing *I regret to inform you* with *gonna* is a typical C1 problem. Give feedback on one strong phrase and one phrase that was in the wrong register. In a group: each student takes one register; the class guesses who the listener was."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "A rudely short reply is ___.", options: ["*curt", "colloquial", "deferential"] },
      { q: "Talking to someone as if they were a child is ___.", options: ["*patronizing", "overfamiliar", "tongue-in-cheek"] },
      { q: "It was expensive. ___ you, it was worth it.", options: ["*Mind", "Notice", "Remember"] },
      { q: "A socially embarrassing mistake is a ___.", options: ["*faux pas", "figure of speech", "slip"] },
    ]),
    box(
      "Phrase of the day: it's not what you say, it's how you say it",
      "🎚️ The same words can sound kind, cold or rude — depending on tone and register. Kenji's developer learned this with one word: *Noted.*\n\n*Have you ever been misunderstood because of how you said something?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out why emails are so often misunderstood 📧\n- move between formal, neutral and informal English — and soften what you say: *as it were, mind you, then again* 🎚️\n- tell the same news to three very different people 🗣️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose the best option.",
        "1. Formal: [*We regret to inform you/Sorry to say/Ha, bad luck,] that the course is full.\n2. Informal: [*Give me a shout/Please contact me/Kindly contact the undersigned] if you need anything.\n3. The film was long. [*Mind you/Mind it/Minding you], the ending was brilliant.\n4. I'd love a bigger flat. [*Then again/Again then/Then again of], I'd have to clean it.\n5. He's the king of the office, [*so to speak/so speaking/so to speaking].\n6. Formal: I look forward to [*hearing/hear/heard] from you.\n7. Neutral: [*Could you send it, please?/I would be most grateful should you send it./Send it now!]\n8. Informal: [*Any chance you could/Would it be possible for you to/I hereby request that you] lend me your charger?",
      ),
      gaps(
        "Rewrite in a formal register. Complete with one word.",
        "1. Sorry, but we can't help you. → We [regret] that we are unable to assist you.\n2. Let me know ASAP. → Please let me know at your earliest [convenience].\n3. Thanks for your email. → Thank you for your email. I am [writing] in reply to…\n4. Can you send me the file? → I would be [grateful] if you could send me the file.\n5. Give me a shout if you have questions. → Please do not [hesitate] to contact me.\n6. The meeting's off. → The meeting has been [canceled/cancelled/postponed].",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["condescending", "acting as if you're better than others"],
        ["curt", "rudely short"],
        ["stilted", "too formal and unnatural"],
        ["colloquial", "used in informal conversation"],
        ["passive-aggressive", "showing anger indirectly"],
        ["tongue-in-cheek", "said as a joke"],
      ]),
      write(
        "Write two emails about the same situation (220–260 words in total): your English course has been canceled for a month. Email 1 (formal): to the director of the school, asking for a refund or another option. Email 2 (informal): to a friend from the course, telling them the news and making a plan.",
        220,
        { read: "*Useful — formal:* I am writing to… · I would be grateful if… · I look forward to hearing from you. *Informal:* Guess what… · Any chance… · Mind you… · Give me a shout." },
      ),
      record("Record the same piece of news twice (1 minute each): as a formal voice message to your boss, and as an informal one to a friend. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
