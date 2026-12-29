import {
  box,
  choose,
  drag,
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
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 9.3 Do we think in words? — skills lesson: no new grammar; review of ellipsis / substitution (9.1) and register (9.2). V: language and thought (mother tongue, untranslatable, a loanword, a dialect, linguistic relativity, perceive, code-switch, cognitive, a worldview, grammatical gender, a lingua franca, connotation). S: "Do I change when I speak another language?" Main format: untranslatable words (true / false) + a long reading (does language shape thought?, ~800 words) + Lera Boroditsky's TED talk + a long listening (Zarina's podcast with Lucas and Dana, ~3:25) + BBC Ideas video at home.
// Facts checked: "hygge" (Danish — a cozy, comfortable feeling), "tsundoku" (Japanese — buying books and leaving them unread), "Schadenfreude" (German — pleasure at someone else's misfortune), "saudade" (Portuguese — a deep longing for someone or something absent), "lagom" (Swedish — just the right amount). The Kuuk Thaayorre people of Pormpuraaw (Australia) describe space with cardinal directions (north, south…) rather than left and right (Lera Boroditsky's work); Winawer et al. (PNAS, 2007) — Russian speakers, who have separate basic words for light blue (goluboy) and dark blue (siniy), were faster at telling apart shades across that boundary; studies of grammatical gender and description (e.g. "bridge" — feminine in German, masculine in Spanish) are famous but later attempts to replicate some of them failed; Keysar, Hayakawa & An (Psychological Science, 2012) — the "foreign language effect": people made less biased decisions when problems were presented in a foreign language; the strong form of the Sapir–Whorf idea (language determines thought) is generally rejected, while the weak form (language influences thought) has support. Lera Boroditsky, TED (2017) "How language shapes the way we think".
// Vocabulary checked against A1–B2 and C1 modules 1–9.2: no repeats ("bilingual", "fluent", "native speaker" avoided — used before).
// Warm-up format: true / false (untranslatable words) — after a match in 9.2. Characters: Zarina (her podcast), Lucas (from Brazil, lives in Seoul), Dana (works for a publisher in Barcelona, lives in Almaty; grew up with Russian, learning Kazakh — see 3.4).
export default lesson("c1-9.3", "Do we think in words?", () => [
  section("Warm-up: Untranslatable", [
    box(
      "Today you will…",
      "- explore words that other languages don't have 🌍\n- find out what science says about language and thought 🧠\n- discuss: *Do I change when I speak another language?* 🎭",
    ),
    trueFalse("Words that are hard to translate: true or false? 🤔", [
      ["“Hygge” is a Danish word for a cozy, comfortable feeling — candles, blankets, friends.", true],
      ["“Tsundoku” is a Japanese word for reading very quickly.", false],
      ["“Schadenfreude” is German for feeling pleasure when something bad happens to someone else.", true],
      ["“Saudade” is a Portuguese word for a kind of soup.", false],
      ["“Lagom” is Swedish for “not too much, not too little — just right”.", true],
    ]),
    text(
      "Talk to your teacher.",
      "- “Tsundoku” really means buying books and not reading them. Are you guilty? 📚\n- “Saudade” means a deep longing for someone or something that is absent. Is there a similar word in your language?\n- Think of a word in Kazakh or Russian that is hard to translate into English. How would you explain it?",
    ),
    suggested("**Sample answers:**\n- *Guilty! I have a whole shelf of unread books.* 📚\n- *Yes — \"тоска\" in Russian is close to it.*\n- *\"Сағыныш\" in Kazakh — missing someone so much it hurts.*"),
    tip("Let the student enjoy explaining a word from their own language — it's the perfect lead-in to the question of the lesson: if a language has a word for something, do its speakers notice it more?"),
  ]),

  section("Vocabulary: Language and thought", [
    words("Language and thought", [
      ["mother tongue", "🏠 the first language you learned as a child", "Her mother tongue is Kazakh, but she dreams in English."],
      ["untranslatable", "🚫 impossible to translate exactly"],
      ["a loanword", "📦 a word taken from another language"],
      ["a dialect", "🗺️ a regional form of a language"],
      ["a lingua franca", "🌐 a language used between people with different first languages"],
      ["code-switch", "🔀 move between languages or ways of speaking"],
      ["perceive", "👁️ notice or understand something in a particular way"],
      ["cognitive", "🧠 connected with thinking and mental processes"],
      ["a worldview", "🌍 a way of seeing and understanding the world"],
      ["grammatical gender", "⚧ masculine, feminine or neuter forms of nouns"],
      ["connotation", "🎨 a feeling or idea a word suggests beyond its basic meaning"],
      ["linguistic relativity", "🔭 the idea that language influences how we think"],
    ]),
    match("Match the sentences and the words.", [
      ["“In Almaty, we often start a sentence in Russian and finish it in Kazakh.”", "code-switch"],
      ["“English is used between pilots from different countries.”", "a lingua franca"],
      ["“‘Café’ came into English from French.”", "a loanword"],
      ["“‘Cheap’ suggests low quality; ‘inexpensive’ doesn't.”", "connotation"],
      ["“In German, ‘sun’ is feminine and ‘moon’ is masculine.”", "grammatical gender"],
      ["“People in the north of the country pronounce it differently.”", "a dialect"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Some researchers argue that we [perceive] colors differently depending on our language.\n2. Learning a language has many [cognitive] benefits, including better memory.\n3. Kazakh is my mother [tongue], but I studied in Russian.\n4. Travel changed her [worldview] completely.\n5. Some feelings are almost [untranslatable].\n6. The idea of linguistic [relativity] is often linked to the names Sapir and Whorf.",
    ),
    text("Use the new words. 🗣️", "- Give an untranslatable word from your language and explain it.\n- Which loanwords from English does your language use most?\n- Does your dialect or accent change how people perceive you?"),
    suggested("**Sample answers:**\n- *\"Kudalyk\" — the relationship between the families of a married couple.*\n- *Deadline, meeting, feedback.*\n- *Yes — people guess where I'm from straight away.*"),
  ]),

  section("Reading: Do we think in words?", [
    tip("A long text (~800 words). First reading — 7 minutes: *Does language shape thought, according to the article? How strongly?* Then the tasks. Ask the student to find two hedging expressions and two examples of substitution or ellipsis."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["The strong version of the Sapir–Whorf idea is widely accepted today.", false],
        ["The Kuuk Thaayorre people describe positions using north, south, east and west.", true],
        ["Russian speakers were faster at telling apart blues across the light/dark boundary.", true],
        ["All studies on grammatical gender have been successfully replicated.", false],
        ["In some studies, people made less biased decisions in a foreign language.", true],
        ["The writer concludes that language completely controls our thoughts.", false],
      ],
      {
        read: [
          "## 🧠 Do we think in words?",
          "Anyone who speaks more than one language has probably wondered about it. Do I think differently in English than in Russian, or Kazakh, or Korean? Am I a slightly different person when I switch? The question is old, and for most of the twentieth century it was surrounded by bold claims and little evidence. In recent decades, researchers have finally begun to test it carefully — and the answers are more interesting than either side expected.",
          "The idea that language shapes thought is often linked to the American linguists Edward Sapir and Benjamin Lee Whorf, who wrote in the first half of the twentieth century. In its strong form, sometimes called linguistic determinism, the idea says that language controls thought: if your language has no word for something, you cannot think about it. This version has been largely rejected. People can obviously think about things they have no word for — otherwise no one would ever invent a new word. A weaker version, *linguistic relativity*, suggests something more modest: that the language we speak influences how we pay attention to the world, what we notice and remember. This version has a surprising amount of support.",
          "Some of the most striking evidence comes from space — not outer space, but the way we describe where things are. Speakers of English say \"the cup is to the left of the plate\". But speakers of Kuuk Thaayorre, an Aboriginal language spoken in Pormpuraaw, in northern Australia, don't use \"left\" and \"right\" in this way at all. They use cardinal directions: the cup is to the north-west of the plate; there's an ant on your south-east leg. The cognitive psychologist Lera Boroditsky has described how even young children in the community can point in the right direction, indoors, without hesitating. To speak the language, you have to stay oriented all the time — and so, it seems, people do.",
          "Color offers another example. English has one basic word for \"blue\". Russian has two: *goluboy* for light blue and *siniy* for dark blue, treated as different colors in the way that English treats red and pink. In 2007, a team led by Jonathan Winawer showed Russian and English speakers squares in many shades of blue and asked them to say which two matched. Russian speakers were faster when the shades fell on different sides of the light/dark boundary. English speakers showed no such advantage. The difference was small — milliseconds — but it suggested that a word can sharpen perception.",
          "Not every famous finding has survived. One well-known line of research looked at grammatical gender: the word for \"bridge\" is feminine in German and masculine in Spanish, and early studies reported that German speakers described bridges with words like \"elegant\" and \"beautiful\", while Spanish speakers chose \"strong\" and \"sturdy\". It is a lovely story. Unfortunately, several later attempts to replicate such results failed, and many researchers now treat them with caution. It's a useful reminder that a good story isn't the same as good evidence.",
          "Perhaps the most practical findings concern people who speak more than one language. In 2012, the psychologists Boaz Keysar, Sayuri Hayakawa and Sun Gyu An gave people classic decision-making problems in their mother tongue or in a foreign language they knew well. In the foreign language, people were less influenced by the way the problem was framed — whether options were described as gains or losses — and made more consistent choices. The researchers suggested that a foreign language creates a little emotional distance, which helps people think more coolly. This is sometimes called the *foreign language effect*.",
          "Many people who code-switch every day will recognize something like this. They feel more polite in one language, funnier in another, more direct in a third. Some of this is simply about culture and the situations in which each language was learned: if you learned English at work and Kazakh at home, it's no surprise that you feel more professional in one and more emotional in the other. Whether the language itself is changing your thoughts, or simply the memories and habits that come with it, is harder to say.",
          "So, do we think in words? Partly. Much of our thinking — about faces, music, space, movement — doesn't seem to need words at all. But language gives us tools: categories that make some differences easier to notice, habits of attention, and a store of connotations and stories. A language isn't a prison for the mind. It's more like a pair of glasses: it doesn't decide what's out there, but it does affect what comes into focus.",
          "Which, for anyone learning a new language, is rather encouraging. Every new language is, in a small way, a new pair of glasses. 👓",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why has the strong version of the idea been rejected?", options: ["*People can think about things they have no word for.", "Nobody speaks two languages.", "Sapir and Whorf withdrew it."] },
      { q: "What does the Kuuk Thaayorre example show?", options: ["*Speakers of a language may stay oriented in space all the time.", "Children can't learn directions.", "Left and right are universal."] },
      { q: "What was found about the grammatical gender studies?", options: ["*Some failed to replicate and are treated with caution.", "They were all confirmed.", "They were never published."] },
      { q: "What is the “foreign language effect”?", options: ["*People make more consistent decisions in a foreign language.", "People forget their mother tongue.", "People become more emotional in a foreign language."] },
      { q: "What is the writer's final image for language?", options: ["*a pair of glasses", "a prison", "a mirror"] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. very confident, perhaps too confident (about claims): [bold]\n2. not large or extreme: [modest]\n3. knowing where you are and which direction you face: [oriented]\n4. strong and solid: [sturdy]\n5. presented in a particular way: [framed]\n6. giving hope or confidence: [encouraging]",
    ),
    text("Talk about the text.", "- What is the strong version of the Sapir–Whorf idea? What does recent research suggest instead?\n- Do you feel you think differently in different languages? Give an example.\n- Is there a word in your language that you wish English had? What does it capture?"),
    suggested("**Sample answers:**\n- *That language determines thought; recent research suggests it influences some kinds of thinking rather than determining it.*\n- *In English I'm more direct; in Russian I soften more.*\n- *\"Uyat\" — a social kind of shame that \"shame\" doesn't quite capture.*"),
  ]),

  section("Video: How language shapes the way we think", [
    video("Watch: Lera Boroditsky — How language shapes the way we think (TED). Watch the first 5 minutes.", "RKK7wGAYP6k"),
    text(
      "After the video: talk about it.",
      "- Which example from the first minutes is also in the article? Was anything new?\n- Which example impressed you most? Do you find it convincing?\n- The article says some findings failed to replicate. Should Boroditsky have mentioned that? Why / why not?\n- Has learning English changed the way you notice anything?",
    ),
    suggested("**Help (answers depend on the video):**\n- *The Aboriginal community that uses north / south / east / west instead of left / right; grammatical gender changing descriptions of objects.*\n- *The direction example — it's very convincing.*\n- *Yes — it would be more honest to mention failed replications.*\n- *Yes — I notice articles and the difference between \"house\" and \"home\" now.*"),
    tip("Encourage critical reception with hedging: *The talk seems to suggest… However, the article points out that…* This is a good moment to connect with module 8 (replication)."),
  ]),

  section("Listening: Two languages, two people?", [
    tip("A long listening — about 3 minutes 25 seconds. Zarina's podcast: Lucas (from Brazil, living in Seoul) and Dana (an editor working in Spanish, living in Almaty) discuss whether they change when they switch languages. First listen: *Do they feel like different people?* Second listen: the tasks."),
    ...listening(
      "Listen to Zarina's podcast with Lucas and Dana.",
      "**Zarina:** Today's question comes from a listener: \"Am I a different person when I speak a different language?\" My guests use several languages every day. Lucas, you first. How many?\n\n**Lucas:** Portuguese is my mother tongue, I use English at university, and my Korean is getting better — slowly. So three, on a good day.\n\n**Zarina:** And are you a different person in each?\n\n**Lucas:** Honestly? Yes, a bit. In Portuguese I'm loud, I touch people's arms when I talk, I make jokes all the time. In English I'm more… organized. In Korean I'm very polite, because I learned it in situations where I had to be — with professors, in shops, with older people. My friends say Korean Lucas is the nicest Lucas.\n\n**Dana:** I know exactly what you mean. I grew up speaking Russian, I learned English at school and Spanish at university, and now I'm learning Kazakh. When I edit books in Spanish, I feel almost like an actress playing a role. More dramatic, more passionate. In Russian I'm more ironic. My sister says I'm sarcastic in Russian and sweet in Spanish.\n\n**Zarina:** Is that the language changing you, or just habits?\n\n**Dana:** I think mostly habits — and memories. I learned Spanish when I was twenty, living in Barcelona, in love with everything. So of course Spanish Dana is romantic. If I'd learned it at a tax office, she'd be very different.\n\n**Lucas:** That's a good point. My English comes from textbooks and lectures, so it feels formal. Mind you, after a year in Seoul, my English has become much more casual, because that's the language I use with friends from everywhere. It's our lingua franca.\n\n**Zarina:** Have you noticed any differences in how you think, not just how you behave?\n\n**Dana:** One thing. In Kazakh, my teacher insists that I use the respectful form, \"siz\", with older people. It's built into the grammar, so you're always aware of who is older and who deserves respect. In English, \"you\" is the same for everyone, and when I speak English with my older neighbors, it somehow feels a little flat. I can say it, of course. But it doesn't feel the same.\n\n**Lucas:** For me, it's decisions. I read about research saying people decide more calmly in a foreign language. I think it's true. When I argue with my mother in Portuguese, it's all emotion. If we switch to English — which we sometimes do, as a joke — we suddenly become very reasonable.\n\n**Zarina:** That's the foreign language effect. Swearing works the same way, apparently. It feels much less strong in a foreign language.\n\n**Lucas:** Absolutely. I can say terrible things in Korean and feel nothing. In Portuguese, my grandmother would hear me from Brazil.\n\n**Zarina:** Dana, do you ever think in Spanish?\n\n**Dana:** When I've been working on a Spanish book all day, yes. I've even dreamed in Spanish. But my inner voice — the one that worries at three in the morning — is always Russian.\n\n**Lucas:** Mine's Portuguese. Worrying is a mother-tongue activity.\n\n**Zarina:** That's going on a T-shirt. Last question: would you recommend learning a language to change who you are?\n\n**Dana:** Not to change who you are. To discover more of who you are. Every language I've learned has shown me a side of myself I didn't know.\n\n**Lucas:** And to make friends. You can't really know someone until you've laughed with them in their language.\n\n**Zarina:** Dana, Lucas, thank you both. Or, as we say in Kazakh — rakhmet!",
    ),
    quiz("Listen and choose.", [
      { q: "How does Lucas describe himself in Korean?", options: ["*very polite", "loud and funny", "sarcastic"] },
      { q: "Why does Dana think “Spanish Dana” is romantic?", options: ["*She learned Spanish as a happy young woman in Barcelona.", "Spanish grammar is romantic.", "She reads love stories."] },
      { q: "What does Dana miss when she speaks to older people in English?", options: ["*the respectful form built into Kazakh grammar", "a word for grandmother", "the right accent"] },
      { q: "What happens when Lucas and his mother switch to English?", options: ["*They become much more reasonable.", "They argue more.", "They stop talking."] },
      { q: "Why does Dana recommend learning languages?", options: ["*to discover more of who you are", "to change completely", "to get a better job"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Lucas's mother tongue is Spanish.", false],
      ["Lucas's friends say Korean Lucas is the nicest Lucas.", true],
      ["Dana learned Spanish at school.", false],
      ["Lucas says English is the lingua franca among his friends in Seoul.", true],
      ["Dana has dreamed in Spanish.", true],
      ["Dana's inner worrying voice is in English.", false],
    ]),
    gaps(
      "Complete the sentences from the podcast.",
      "1. Portuguese is my mother [tongue].\n2. I learned it in situations where I had [to] be.\n3. If I'd learned it at a tax office, she'd be very [different].\n4. [Mind] you, after a year in Seoul, my English has become much more casual.\n5. It's our lingua [franca].\n6. Worrying is a mother-tongue [activity].",
    ),
    text("Talk about the listening.", "- How is Lucas different in Portuguese, English and Korean?\n- How does Dana explain her \"different selves\"?\n- Which speaker's experience is closer to yours? Why?"),
    suggested("**Answers:** *Loud and joking in Portuguese, organized in English, very polite in Korean (\"Korean Lucas is the nicest\"). Dana is ironic in Russian and more dramatic in Spanish; she thinks it's mostly habits and memories — she learned Spanish in Barcelona at twenty.*\n\n**Sample opinion:** *Lucas's — like him, I'm far more organized and direct in English than in my first language.*"),
  ]),

  section("Word building: language", [
    gaps(
      "Complete with the right form of the word in brackets.",
      "1. Children have an amazing ability to [acquire] languages. (acquisition)\n2. The [translation] lost the joke completely. (translate)\n3. Her [pronunciation] is almost perfect. (pronounce)\n4. Some words are [untranslatable]. (translate)\n5. The meaning of the sentence was [ambiguous]. (ambiguity)\n6. He spoke with great [precision]. (precise)",
    ),
  ]),

  section("Module review: ellipsis and register", [
    choose(
      "Choose.",
      "1. Will Dana come? — [*I expect so./I expect it./I expect.]\n2. Do you want to try Korean food? — [*I'd love to./I'd love./I'd love it to.]\n3. I prefer the old dictionary to the new [*one/it/ones].\n4. Formal: [*We regret to inform you/Bad news, I'm afraid/LOL, sorry,] that the course is full.\n5. The flat is tiny. [*Mind you/Mind it/Minding you], it's very central.\n6. I'd like to live abroad. [*Then again/Again then/Then again of], I'd miss my family.\n7. Is it going to rain? — [*I hope not./I don't hope so./I hope no.]\n8. He's a poet, [*so to speak/so speaking/so to speaking] — he writes a lot of messages.",
    ),
    drag(
      "Complete the message with the words.",
      "Hi Lucas! Are you coming to the language café tonight? Hope [so]! Ji-woo can't, I'm [afraid] — she's working. Bring your Korean books if you want [to]. The new ones are better than the old [ones]. [Mind] you, they're very heavy. Then [again], you need the exercise! 😄",
      ["it", "it's", "too"],
    ),
  ]),

  section("Let's talk: Am I different in English?", [
    sort("Language or culture? Sort the reasons why people may feel different in another language — a common view. 🧩", {
      "🔤 the language itself": ["a word that exists in one language but not another", "respectful forms built into the grammar", "different words for colors", "describing space with north and south"],
      "🌍 culture and experience": ["where and when you learned the language", "the people you speak it with", "jokes and humor of the culture", "feeling less confident in a new language"],
    }),
    text(
      "Discuss 🗣️",
      "- Do you feel like a different person in English? In what way?\n- Which language do you count in? Swear in? Worry in? Dream in?\n- Is there a feeling you can express better in one language than another?\n- Should children learn two languages from birth? What are the advantages — and the challenges?\n\nUse short, natural replies where you can (*I think so / Not really / I'd rather not say!*) and the vocabulary of the lesson.",
    ),
    suggested("**Sample answers:**\n- *Yes — in English I'm more direct and more relaxed.*\n- *I count in Russian, worry in Kazakh and dream in a mix!*\n- *I can express emotions better in my first language — English feels more neutral.*\n- *Yes, if parents can keep it up — the challenge is consistency.*"),
    tip("This is a personal discussion: share your own experience as a teacher too. Listen for extended answers with examples and for natural ellipsis. In a group: students interview each other in pairs, then report the most surprising answer."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "A word taken from another language is a ___.", options: ["*loanword", "dialect", "connotation"] },
      { q: "A language used between people with different first languages is a ___.", options: ["*lingua franca", "mother tongue", "dialect"] },
      { q: "Russian has two basic words for ___.", options: ["*blue", "green", "red"] },
      { q: "Moving between languages is to ___.", options: ["*code-switch", "translate up", "loan"] },
    ]),
    box(
      "Phrase of the day: to have another language is to possess a second soul",
      "🦋 A saying often attributed to Charlemagne — though, like many famous quotes, nobody can prove he said it. Dana would agree with the idea anyway.\n\n*What has English given you that your other languages don't?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- explore words that other languages don't have 🌍\n- find out what science says about language and thought 🧠\n- discuss: *Do I change when I speak another language?* 🎭\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Ideas — Do we think differently in different languages?", "XINQvKbqzq0"),
      gaps(
        "Module 9 review: complete with one word.",
        "1. Is the café open? — I think [so].\n2. Can you come? — I'm afraid [not].\n3. Would you like to join us? — I'd love [to].\n4. I don't like this pen. Can I have the blue [one]?\n5. Formal: Please do not [hesitate] to contact me.\n6. It's expensive. [Mind] you, it's worth it.\n7. I'd like a dog. Then [again], who would walk it?\n8. He's the boss, so to [speak], of the whole family.",
      ),
      match("Match the words and the meanings.", [
        ["mother tongue", "your first language"],
        ["untranslatable", "impossible to translate exactly"],
        ["connotation", "a feeling a word suggests"],
        ["perceive", "notice or understand in a certain way"],
        ["a worldview", "a way of seeing the world"],
        ["a dialect", "a regional form of a language"],
      ]),
    ],
    "Homework: Module review",
  ),
  homework(
    [
      write(
        "Essay (220–260 words): “Learning a new language changes the way you think.” Discuss, using evidence from the article, the TED talk and your own experience. Be careful to separate strong claims from weaker, better-supported ones.",
        220,
        { read: "*Plan:* introduction · what the evidence supports · what it doesn't (or is debated) · your experience · conclusion. Useful: *It would appear that… / Research suggests… / However, some findings have failed to… / In my experience…*" },
      ),
      record("Record a 1–2 minute answer: “A word from my language that English doesn't have — and why I love it.” 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
