import {
  box,
  choose,
  gaps,
  homework,
  lesson,
  listening,
  match,
  order,
  quiz,
  record,
  section,
  sort,
  suggested,
  text,
  tip,
  trueFalse,
  video,
  write,
} from "../../kit";

// 12.3 C1 Advanced practice — a mini mock exam (as in the programme): all four papers in the C1 Advanced format with tips for each: Reading & Use of English (Use of English Parts 1–4, short versions; Reading Part 5, ~600 words, six questions), Listening Part 2 (sentence completion: a talk by Laura about learning a language as an adult, ~3:30), Speaking (official Cambridge English sample video + Parts 1–4 practice), Writing (Part 1 essay + Part 2 choice — written at home).
// Facts checked: C1 Advanced has four papers — Reading and Use of English (8 parts, 1 hour 30 minutes), Writing (2 parts, 1 hour 30 minutes), Listening (4 parts, about 40 minutes), Speaking (4 parts, about 15 minutes, usually two candidates); results are reported on the Cambridge English Scale: 180–199 is a C1 pass (grades C and B), 200–210 is grade A, and the certificate then states C2 level. Research cited in Laura's talk: Hartshorne, Tenenbaum & Pinker (2018) — the ability to learn grammar to a native-like level declines after about age 17–18, but adults can still learn a language to a high level.
// Warm-up format: quiz (know your exam) — after a match in 12.2. The text in Reading Part 5 is a column by Kenji; the talk in Listening Part 2 is by Laura.
export default lesson("c1-12.3", "C1 Advanced practice", () => [
  section("Warm-up: Know your exam", [
    box(
      "Today you will…",
      "- check what you know about the C1 Advanced exam 🎓\n- try every paper: Reading and Use of English, Listening, Speaking — and plan your Writing 📝🎧🗣️\n- find your strongest and weakest part — and make a plan 🎯",
    ),
    quiz("C1 Advanced: choose. 🎓", [
      { q: "How long is the Reading and Use of English paper?", options: ["*1 hour 30 minutes (8 parts)", "45 minutes (4 parts)", "3 hours (10 parts)"] },
      { q: "How many tasks do you write in the Writing paper?", options: ["*two: a compulsory essay and one task from a choice", "one long essay", "four short texts"] },
      { q: "How long is the Speaking test?", options: ["*about 15 minutes, usually with another candidate", "about 5 minutes, alone", "about 1 hour"] },
      { q: "On the Cambridge English Scale, what score do you need to pass at C1?", options: ["*180", "150", "200"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Are you planning to take C1 Advanced or another exam (IELTS, TOEFL)? When?\n- Which paper do you expect to find hardest? Why?\n- How do you usually deal with exam stress?",
    ),
    suggested("**Sample answers:**\n- *C1 Advanced next spring.*\n- *Use of English — the tricky word formation.*\n- *I go for a run and remind myself I've prepared.*"),
    tip("Score guide: 180–199 = C1 (grade C or B); 200–210 = grade A, and the certificate states C2 level. Today is a mini mock — short versions of each part. Give points for each task and note the weakest part for the final plan."),
  ]),

  section("Use of English Parts 1–2", [
    tip("Exam tip — Part 1: read the whole sentence; many answers are collocations (*raise awareness, meet a deadline*). Part 2: one word only; look for fixed phrases, prepositions, articles and parts of structures."),
    choose(
      "Part 1. Read the text and choose the best word for each gap.",
      "The four-day week 🗓️\n\nSeveral companies have recently [*trialed/tasted/tested out/tried on] a four-day working week. The results have [*drawn/taken/made/held] considerable attention. Many employers reported that productivity remained [*stable/still/fixed/firm], while staff said they felt less [*burned/burnt up/broken/fired] out. Critics, however, [*point/show/indicate/direct] out that not every job can be organized this way. Hospitals and schools, for example, cannot simply [*close/finish/stop/end] one day a week. Even so, the idea has [*gained/won/earned/reached] ground in several countries. Whether it will become the [*norm/habit/custom/fashion] remains to be seen.",
    ),
    gaps(
      "Part 2. Read the text and write ONE word in each gap.",
      "The night I almost gave up 🎤\n\nIt was [not] until my third concert that I realized how nervous I was. [Had] I known how hard it would be, I might never have started. Little [did] I know that the audience was just as nervous as I was. What helped most [was] a simple piece of advice from my teacher. \"Whatever happens, keep going,\" she said, \"[even] if you make a mistake.\" And so I did, albeit [with] shaking hands. [By] the end of the evening, I had forgotten my fear completely. Such [was] the relief that I laughed out loud on stage.",
    ),
  ]),

  section("Use of English Parts 3–4", [
    tip("Exam tip — Part 3: decide the part of speech first, then check for negative prefixes and plurals. Part 4: three to six words, including the word given; don't change it, and keep exactly the same meaning."),
    gaps(
      "Part 3. Use the word in brackets to form a word that fits the gap.",
      "Learning later in life 🧠\n\nIt is a common [misconception] that adults cannot learn languages well. (conceive) Research suggests that, although children often reach a more [native-like] accent, adults learn grammar and vocabulary faster at first. (native) Their [motivation] is often stronger, too. (motivate) Many adults find that their [reluctance] to speak disappears with practice. (reluctant) [Undoubtedly], it takes time and effort. (doubt) Yet the [rewards] are considerable. (reward) A second language can broaden your [understanding] of other cultures. (understand) It also makes travel far more [enjoyable]. (enjoy)",
    ),
    gaps(
      "Part 4. Complete the second sentence so that it means the same as the first. Use the word in brackets.",
      "1. I didn't realize how difficult the exam would be. (little) → [Little did I realize] how difficult the exam would be.\n2. People say that the author wrote the book in a month. (said) → The author [is said to have written] the book in a month.\n3. I persuaded my brother to help me. (got) → I [got my brother to help] me.\n4. It was only when I read it again that I understood. (until) → It [wasn't until I read it] again that I understood.\n5. Although it was a small success, it mattered. (albeit) → It was a success, [albeit a small one], and it mattered.\n6. If I had known, I would have come. (had) → [Had I known], I would have come.",
    ),
  ]),

  section("Reading Part 5: Multiple choice", [
    tip("Exam tip: read the whole text quickly first. Then read each question and find the part of the text it refers to — questions follow the order of the text. Watch out for options that use the same words as the text but mean something different. 12 minutes."),
    quiz(
      "Read Kenji's column and choose the best answer (A, B, C or D).",
      [
        { q: "1. Why did Kenji first stop working after two o'clock in the afternoon?", options: ["*He noticed his best work happened in the morning.", "His doctor told him to.", "His team asked him to.", "He wanted to spend time with family."] },
        { q: "2. What does Kenji say about his colleagues' first reaction?", options: ["*They assumed it was a temporary experiment.", "They were openly hostile.", "They immediately copied him.", "They complained to his manager."] },
        { q: "3. The word “cherished” in paragraph 3 suggests that meetings were…", options: ["*valued highly, perhaps more than they deserved", "hated by everyone", "rarely held", "very short"] },
        { q: "4. What surprised Kenji most?", options: ["*Other people's results improved too.", "His own results got worse.", "Nobody noticed the change.", "Meetings became longer."] },
        { q: "5. What is Kenji's attitude to his rule now?", options: ["*He sees it as useful but not something everyone must follow.", "He thinks every company should adopt it.", "He regrets introducing it.", "He has abandoned it."] },
        { q: "6. What is the main purpose of the column?", options: ["*to reflect on what a small change taught him about work", "to criticize meetings in general", "to advertise his company", "to explain how to become a manager"] },
      ],
      {
        read: [
          "## ⏰ The afternoon I took back",
          "*by Kenji Tanaka*",
          "Six years ago, I made a rule that my colleagues still tease me about: no meetings after two o'clock. It began not as a philosophy but as an observation. Looking back over a month of notes, I realized that every useful idea I'd had — every solution, every decent paragraph — had appeared before lunch. My afternoons, meanwhile, disappeared into meetings that could have been emails, and emails that could have been nothing at all.",
          "My colleagues were polite about it, which in our office meant they ignored it. Most of them, I suspect, assumed it was a phase, like the standing desk I'd bought and abandoned the year before. Invitations kept arriving for three-thirty. I declined them, one by one, with a short explanation and an offer of a morning slot. It felt awkward. Once or twice it felt rude.",
          "What I hadn't anticipated was how attached people were to their meetings. A meeting is visible proof that work is happening. It is social, reassuring, and — crucially — it allows decisions to be shared, so that no one has to take responsibility alone. In many offices, I have since learned, meetings are cherished in a way that has little to do with what they actually achieve.",
          "The first surprise was that nothing collapsed. The second was more interesting. Within a few months, two members of my team, Aliya and Dias, had quietly adopted the same rule. Their reports were finished earlier and, by their own account, with fewer mistakes. When the afternoons were protected, people did the slow, careful work that is always postponed when the calendar is full. I had expected to gain a few hours for myself; I hadn't expected the whole team to benefit.",
          "I am wary, though, of turning this into a gospel. My rule works because of the kind of work we do — long documents, careful analysis, a lot of thinking alone. A hospital, a restaurant or a customer service team could not, and should not, organize itself around my preferences. And there are afternoons when a conversation simply cannot wait. Rules, like contracts, need exceptions written into them.",
          "What the experiment taught me is something broader: that the shape of a working day is a choice, even when it doesn't feel like one. Most of us inherit our routines from whoever was there before us. Asking \"Why do we do it this way?\" is uncomfortable, and occasionally the answer is a good one. More often, I've found, it's simply: \"Because we always have.\" That, at least, is worth an afternoon of reflection — preferably before two o'clock.",
        ].join("\n\n"),
      },
    ),
    gaps(
      "Find words and phrases in the column.",
      "1. laugh at someone in a friendly way: [tease]\n2. expected (synonym of “predicted”): [anticipated]\n3. making people feel less worried: [reassuring]\n4. delayed until later: [postponed]\n5. careful because of possible problems: [wary]\n6. received from people before you: [inherit]",
    ),
  ]),

  section("Listening Part 2: Sentence completion", [
    tip("Exam tip: you hear a talk by one speaker and complete eight sentences with a word or short phrase you hear. Read the sentences before you listen and predict the type of word (a number? a noun? an adjective?). Spelling must be correct. About 3 minutes 30 seconds."),
    ...listening(
      "Listen to Laura giving a talk about learning a language as an adult.",
      "**Laura:** Good evening, everyone, and thank you for coming. I'm Laura, I'm an English teacher, and for the last two years I've been a very bad student of Kazakh. So tonight I'm speaking from both sides of the classroom.\n\nLet me start with the question every adult learner asks me: \"Is it too late?\" It's a fair question. In 2018, a team of researchers in the United States analyzed an online grammar quiz taken by more than half a million people. Their results suggested that the ability to learn grammar to a fully native-like level begins to decline at around seventeen or eighteen. That sounds depressing. But read the study carefully and you'll see what it does not say. It doesn't say adults can't learn. It says that reaching perfect, native-like grammar is very hard if you start late. Most of us don't need perfection. We need to be understood, to understand, and to enjoy it.\n\nAnd adults have real advantages. We already know how languages work. We can use a dictionary, take notes, notice patterns. Above all, we usually know why we're learning. My own reason was simple: my neighbor, an elderly woman called Gulsim, kept inviting me in for tea, and after a year I was embarrassed that we could only talk about the weather.\n\nSo what have I learned as a student? Three things.\n\nThe first is that consistency matters more than intensity. I tried, at the beginning, to study for three hours every Sunday. It didn't work. What worked was fifteen minutes a day, every day, usually on the bus. Small, boring, regular — that's the secret, and it's not a very exciting one.\n\nThe second is that you have to accept sounding foolish. As a teacher, I'm used to being the person who knows. As a student, I made mistakes in front of my neighbor that a six-year-old wouldn't make. Once, I meant to say that her soup was delicious, and instead I said something closer to \"Your soup is tired.\" She laughed for about five minutes. But she also corrected me, and I've never made that mistake again. Embarrassment, I've decided, is the price of learning, and it's surprisingly cheap.\n\nThe third lesson is about listening. Adults tend to rush to speaking, because speaking feels like progress. But for the first few months, the biggest change came from listening — to the radio, to Gulsim, to people on the bus. My ear had to learn the language before my mouth could.\n\nPeople sometimes ask me whether apps are enough. They're useful — I use one every morning — but an app never laughed at my soup. Real conversations, with real people who care whether you understand them, are what turn knowledge into language. If you can, find your own Gulsim.\n\nWhere am I now? Honestly, somewhere around a confident A2, maybe a weak B1. I can follow a simple conversation, tell a story slowly, and argue with Gulsim about politics, which she enjoys more than I do. It's nowhere near as good as my students' English. But it has changed my life in this city. Shopkeepers smile differently. Gulsim introduces me as \"my friend who speaks Kazakh\", which is generous.\n\nAnd it has changed my teaching. When a student tells me they're too old, too busy or too shy, I don't give them statistics. I tell them about the tired soup. Then I ask them to promise me fifteen minutes a day. Thank you.",
    ),
    gaps(
      "Complete the sentences with a word or short phrase from the talk.",
      "1. Laura describes herself as a bad student of [Kazakh].\n2. The 2018 study analyzed an online grammar quiz taken by more than half a [million] people.\n3. The ability to reach native-like grammar starts to decline at around [seventeen/17] or eighteen.\n4. Laura started learning because her [neighbor/neighbour] kept inviting her in for tea.\n5. Laura says [consistency] matters more than intensity.\n6. She now studies for fifteen minutes a day, usually on the [bus].\n7. Laura once accidentally said that the soup was [tired].\n8. In the first months, the biggest change came from [listening].",
    ),
    quiz("Listen again. Choose.", [
      { q: "What is Laura's view of the 2018 study?", options: ["*People often misread it: it's about native-like grammar, not about learning in general.", "It proves adults can't learn languages.", "It is completely wrong."] },
      { q: "Which advantage of adult learners does she mention?", options: ["*They usually know why they're learning.", "They have better accents.", "They have more free time."] },
      { q: "How does Laura feel about her mistake with the soup?", options: ["*She sees it as a cheap and useful lesson.", "She's still deeply embarrassed.", "She thinks Gulsim was rude."] },
      { q: "What does she say about apps?", options: ["*They're useful, but real conversations matter more.", "They're useless.", "They're all you need."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The study says adults can't learn languages.", false],
      ["Studying three hours every Sunday worked well for Laura.", false],
      ["Laura thinks embarrassment is a small price to pay for learning.", true],
      ["Laura estimates her level at around A2–B1.", true],
      ["Gulsim enjoys arguing about politics more than Laura does.", true],
    ]),
    text("Talk about the listening.", "- What did the 2018 study really show?\n- What advantages do adult learners have?\n- Why is Laura learning Kazakh? Why are you learning English?"),
    suggested("**Answers:** *The ability to reach fully native-like grammar declines from about 17–18 — not that adults can't learn. Adults know how languages work, use dictionaries, notice patterns and know why they're learning. Her neighbor Gulsim kept inviting her for tea, and they could only talk about the weather.*\n\n**Sample opinion:** *For my career — and to travel.*"),
  ]),

  section("Speaking: Watch and practice", [
    video("Watch: Cambridge English — C1 Advanced Speaking test (Raphael and Maude). Watch one part (about 3–4 minutes).", "5nGESyDgmdw"),
    sort("What do strong C1 candidates do in the Speaking test? Sort. 🧩", {
      "👍 do": [
        "develop answers with reasons, examples and qualifications",
        "respond to and build on the partner's ideas",
        "speculate in Part 2: they might be…, it looks as if…",
        "negotiate a decision in Part 3",
        "use the full minute in Part 2",
      ],
      "👎 don't": [
        "recite long, memorized answers",
        "dominate the conversation in Part 3",
        "describe every detail of the pictures",
        "agree with everything the partner says",
        "stop after two sentences in Part 4",
      ],
    }),
    choose(
      "Speaking language. Choose the best option for C1.",
      "1. Part 2: [*They might have been training for months./They are training. They are happy./Training. Happy. People.]\n2. Part 2: [*It looks as if he's completely absorbed in the music./He is playing music./Man. Music. Yes.]\n3. Part 3: [*That's a good point — and building on that, …/Yes. Next one./Whatever you say.]\n4. Part 3: [*Shall we go for financial security, then?/I choose money./Money. Done.]\n5. Part 4: [*I'd go along with that up to a point, but…/No, you're wrong./Totally wrong, sorry.]\n6. Part 4: [*It depends to some extent on the person's age./It depends./Depends on stuff.]",
    ),
    text(
      "🗣️ Speaking practice (about 15 minutes)",
      "**Part 1 (2 min):** *What do you enjoy most about the place where you live? How do you think English will be useful to you in the future? If you could learn any new skill, what would it be?*\n\n**Part 2 (1 min + 30 sec):** Imagine three photos: **A** — a team celebrating at work; **B** — a musician practicing alone at night; **C** — an old man teaching a child to fish. *Choose two. Why might the people be doing these things? How might they be feeling?* Then your teacher asks a question about the photos.\n\n**Part 3 (2 min + 1 min):** *How important are these things for a happy life?* — 💼 a fulfilling job · 👨‍👩‍👧 family · 🌍 travel · 💰 financial security · 🎨 a creative hobby. Then decide: *Which ONE should young people focus on first?*\n\n**Part 4 (5 min):** *Is it better to have one career for life or several? Why do some people find it hard to make decisions? Does success always require sacrifice? Should schools teach students how to fail?*",
    ),
    suggested("**Sample answers:**\n- *Part 1: What I enjoy most about Almaty is the mountains — you can be hiking within an hour.*\n- *Part 2: The team celebrating must have just finished a big project — they look relieved; the musician seems completely absorbed in the music.*\n- *Part 3: That's a good point — and building on that… Shall we go for…?*\n- *Part 4: I'd go along with that up to a point, but it depends to some extent on the person's age.*"),
    tip("Time each part exactly. Play the partner in Part 3 and interrupt once politely. Feedback with the four Speaking criteria: Grammatical Resource, Lexical Resource, Discourse Management, Pronunciation, Interactive Communication — and a holistic Global Achievement mark from the interlocutor."),
  ]),

  section("Writing: the tasks", [
    box(
      "✍️ Writing tasks (homework, 90 minutes in total)",
      "**Part 1 (compulsory) — Essay (220–260 words):** Your class has attended a panel discussion on what makes a city a good place for young people. Notes: *affordable housing · cultural life · job opportunities.* Write an essay discussing **two** of these and explain which is more important, giving reasons.\n\n**Part 2 — choose ONE (220–260 words):**\n- **Proposal:** your college wants to improve the support it gives to students preparing for international exams. Write a proposal.\n- **Review:** a podcast, YouTube channel or book that helped you learn something important.\n- **Report:** for an international organization — how young people in your country use technology to learn.\n- **Letter:** to a local newspaper about a change in your city that you welcome or regret.",
    ),
    order(
      "Put your exam-day plan for Writing in order.",
      [[
        "Read both parts; underline every instruction; choose Part 2 quickly.",
        "Plan the essay for about five minutes: two points, a clear opinion.",
        "Write the essay in about 35 minutes.",
        "Plan and write Part 2 in about 40 minutes, thinking about the real reader.",
        "Use the last ten minutes to check content, register and accuracy.",
      ].join("\n")],
      "lines",
    ),
  ]),

  section("Your exam toolkit", [
    match("Match the part and the best tip.", [
      ["Use of English Part 1", "Check the words after the gap for collocations."],
      ["Use of English Part 4", "Use three to six words and don't change the word given."],
      ["Reading Part 5", "Questions follow the order of the text."],
      ["Listening Part 2", "Predict the type of word before you listen."],
      ["Writing Part 2", "Write for the real reader in the right register."],
      ["Speaking Part 3", "Build on your partner's ideas and reach a decision."],
    ]),
    choose(
      "Grammar of the whole course. Choose.",
      "1. By next June, I [*will have been studying/will study/will be study] English for ten years.\n2. [*Had I known/If I knew/If had I known] about the exam earlier, I'd have prepared more.\n3. Not until the results came [*did I relax/I relaxed/I did relax].\n4. What surprised me most [*was/were/being] the listening.\n5. She is thought [*to have passed/to pass/having passed] with a grade A.\n6. [*Having finished/Finished/Have finished] the exam, we celebrated.\n7. I had my essay [*checked/check/checking] by a friend.\n8. The result was good, [*albeit/although/despite] not perfect.",
    ),
    trueFalse("Check yourself. Can you do it? True or false? ✅", [
      ["I know what happens in each part of the four papers.", true],
      ["I know how long I have for each paper and how to divide the time.", true],
      ["I can plan and write a C1 essay in about 40 minutes.", true],
      ["I can speak for one minute in Part 2, comparing and speculating.", true],
      ["I know my weakest part and how to practice it.", true],
    ]),
    tip("Count the points from today. Compare results across parts and agree on a practice plan for the weakest one. If the student is planning to take the real exam, recommend official Cambridge practice tests and timed practice under exam conditions."),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- check what you know about the C1 Advanced exam 🎓\n- try every paper: Reading and Use of English, Listening, Speaking — and plan your Writing 📝🎧🗣️\n- find your strongest and weakest part — and make a plan 🎯\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      write("Writing Part 1 (essay): what makes a city a good place for young people? Discuss TWO of: affordable housing, cultural life, job opportunities. Explain which is more important (220–260 words). Time yourself: 45 minutes.", 220),
      write("Writing Part 2: choose ONE task from the lesson (proposal, review, report or letter), 220–260 words. Time yourself: 45 minutes.", 220),
      record("Speaking Part 2 practice: choose two of the photos from the lesson and talk for exactly one minute. Why might the people be doing these things? How might they be feeling? 🎙️⏱️", 75),
    ],
    "Homework: Writing and speaking (exam practice)",
  ),
  homework(
    [
      choose(
        "Use of English Part 1 practice. Choose.",
        "1. The campaign aims to [*raise/rise/arise] awareness of the problem.\n2. We worked all night to [*meet/reach up/do] the deadline.\n3. Her speech [*struck/hit up/made] a chord with the audience.\n4. The decision [*came/went/arrived] as a complete surprise.\n5. He [*paid/gave/made] tribute to his teachers.\n6. Let's [*bear/carry/take] in mind that time is limited.",
      ),
      gaps(
        "Use of English Part 4 practice.",
        "1. I regret not studying harder. (wish) → I [wish I had studied] harder.\n2. They made us wait outside. (made) → We [were made to wait] outside.\n3. It's possible that she missed the train. (might) → She [might have missed] the train.\n4. The trip was a success, but only just. (albeit) → The trip was a success, [albeit only just].\n5. People believe the castle was built in 1300. (believed) → The castle [is believed to have been] built in 1300.\n6. We had our car repaired. (got) → We [got our car repaired].",
      ),
    ],
    "Homework: Use of English practice",
  ),
]);
