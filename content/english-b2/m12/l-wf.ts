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
  table,
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 12.3 Word formation — exam skills for B2 First Reading and Use of English Part 3 (word formation): noun endings (-tion, -ment, -ness, -ity,
// -ance / -ence, -ship / -hood, people: -er / -or / -ist / -ant / -ee), adjective endings (-ful / -less, -ous, -ive, -able / -ible, -al / -ic, -y), adverbs
// (-ly), negative and other prefixes (un-, in- / im- / il- / ir-, dis-, mis-, over- / under-, re-), two changes in one word; spelling. V: talking about words
// (a root, a prefix, a suffix, a word family, coin a word, a blend, a compound). S: inventing new words. Main format: a word-family race + two Part 3 texts + a podcast.
// Facts checked: B2 First Part 3 — one text with 8 gaps, one word in each, formed from the word in capitals; spelling must be correct.
// Dictionaries (Oxford, Merriam-Webster, Cambridge) add new words every year; "brunch" (breakfast + lunch) and "smog" (smoke + fog) are blends from around 1900;
// "staycation" and "doomscrolling" are 21st-century words; Shakespeare is the earliest known writer to use words such as "lonely" and "eyeball" in print.
// Characters: Madina (designer, podcast host here), Asel (bakeries) — consistent with the course.
export default lesson("b2-12.wf", "Word formation", () => [
  section("Warm-up: Word family race", [
    box(
      "Today you will…",
      "- build word families: *create → creative → creativity → creator* 🌳\n- use endings and prefixes like a native speaker\n- learn a step-by-step plan for B2 First Part 3 🎯\n- invent your own English word 💡",
    ),
    text(
      "Race! ⏱️",
      "You have 60 seconds for each word. How many words of the same family can you make?\n\n- **create** (creative, creativity, creation, creator, recreate…)\n- **decide**\n- **employ**\n- **success**\n\nYour teacher plays too. Who has more words? 🏆",
    ),
    suggested("**Sample answers:**\n- *decide: decision, decisive, indecisive, decisively, undecided*\n- *employ: employer, employee, employment, unemployed, unemployment*\n- *success: succeed, successful, unsuccessful, successfully, succession*\n\n🏆 *Count only real words — check the spelling!*"),
    quiz("Which word fits? Choose.", [
      { q: "Her ___ surprised everyone. (HONEST)", options: ["*honesty", "honestly", "honest"] },
      { q: "The plan was completely ___. (SUCCESS)", options: ["*unsuccessful", "successfully", "success"] },
      { q: "We need a ___ to this problem. (SOLVE)", options: ["*solution", "solving", "solvable"] },
      { q: "He ___ forgot his passport. (FORTUNATE)", options: ["*unfortunately", "unfortunate", "fortune"] },
    ]),
    tip("In the race, accept any real word of the family — even with prefixes (*unemployed, misdecide* ✗ is not a word — check!). Write all the words on the board in two columns: noun / adjective / verb / adverb. You'll use them later."),
  ]),

  section("Vocabulary: Talking about words", [
    words("Talking about words", [
      ["a root", "🌱 the main part of a word: employ in unemployment"],
      ["a prefix — a suffix", "⬅️ added before (un-) — ➡️ added after (-ment)"],
      ["a word family", "🌳 words from the same root: act, active, action, actor"],
      ["a part of speech", "🏷️ noun, verb, adjective, adverb…"],
      ["coin a word", "🪙 invent a new word that people start using"],
      ["a blend", "🍹 two words mixed into one: brunch = breakfast + lunch"],
      ["a compound", "🔗 two words joined: smartphone, laptop, homework"],
      ["a neologism", "🆕 a new word or expression"],
      ["catch on", "📈 become popular", "The word caught on very quickly."],
      ["be derived from", "🧬 come from", "“Hangry” is derived from hungry + angry."],
    ]),
    match("Match the terms and the examples.", [
      ["a prefix", "dis- in disagree"],
      ["a suffix", "-ness in kindness"],
      ["a compound", "a laptop"],
      ["a blend", "smog = smoke + fog"],
      ["a word family", "act, action, active, actor"],
      ["a root", "friend in friendship"],
    ]),
    text("Use the new words. 🗣️", "- Find a word family in today's lesson: a noun, a verb and an adjective from one root.\n- What English neologism do you use in your own language?\n- Which word in your language is derived from English or another language?"),
    suggested("**Sample answers:**\n- *Create — creation — creative.*\n- *\"To google\" — we say it in Russian too.*\n- *\"Kompyuter\" comes from English.*"),
  ]),

  section("Grammar: Making nouns", [
    table("wf-nouns"),
    sort("Which ending? Sort the nouns. 🧩", {
      "-tion / -sion": ["invitation", "decision", "explanation", "permission"],
      "-ment / -ness": ["agreement", "development", "awareness", "happiness"],
      "-ity / -ance / -ence": ["ability", "popularity", "performance", "confidence"],
      "people": ["employer", "investor", "scientist", "assistant"],
    }),
    gaps(
      "Make nouns from the words in brackets.",
      "1. Thanks for the [invitation] to your party! (INVITE)\n2. The [development] of the new app took two years. (DEVELOP)\n3. Kindness and [honesty] matter more than money. (HONEST)\n4. Her [performance] in the final was amazing. (PERFORM)\n5. There's a real [possibility] that the shop will close. (POSSIBLE)\n6. Asel's bakery now has twelve [employees]. (EMPLOY)\n7. Our [friendship] started at university. (FRIEND)\n8. Thank you for your [kindness]. (KIND)",
    ),
  ]),

  section("Grammar: Adjectives, adverbs and prefixes", [
    table("wf-adjectives"),
    table("wf-prefixes"),
    choose(
      "Choose the correct form.",
      "1. This old map is completely [*useless/useful/usefully] — half the streets don't exist any more!\n2. It's a very [*ambitious/ambitional/ambition] project.\n3. Is the museum [*accessible/accessable/access] by wheelchair?\n4. Sadly, the story is [*unbelievable/inbelievable/disbelievable] — but true.\n5. Parking here is [*illegal/unlegal/dislegal].\n6. I think you [*misunderstood/disunderstood/ununderstood] me.\n7. The metro is always [*overcrowded/undercrowded/overcrowd] at 8 a.m.\n8. She answered very [*politely/polite/politeness].",
    ),
    gaps(
      "Two changes! Make the word from the CAPITALS.",
      "1. Youth [unemployment] is a big problem in many countries. (EMPLOY)\n2. The test was [unexpectedly] easy. (EXPECT)\n3. Don't be [impatient] — the results come tomorrow. (PATIENT)\n4. People with a [disability] should have equal access to jobs. (ABLE)\n5. The film was badly made and [unbelievably] long. (BELIEVE)\n6. That's [irresponsible] — you can't leave a child alone! (RESPONSIBLE)",
    ),
    tip("Say it right: the stress often moves! *PHOtograph — phoTOgraphy — photoGRAPHic · ECOnomy — ecoNOMic · POssible — possiBIlity*. Say each family aloud with the student."),
  ]),

  section("Exam practice: B2 First Part 3", [
    table("wf-part3"),
    gaps(
      "Read the text. Use the word in CAPITALS to form a word that fits each gap.",
      "😴 Sleep: the forgotten superpower\n\nMost people seriously underestimate the [importance] (IMPORT) of sleep. Scientists have found that a lack of sleep reduces our [ability] (ABLE) to concentrate and makes us more [emotional] (EMOTION) than usual. Surprisingly, even a short nap in the afternoon can have a [significant] (SIGNIFY) effect on our [performance] (PERFORM) at work or school. However, many teenagers are [unaware] (AWARE) of the risks: they stay up late scrolling on their phones, which is [harmful] (HARM) in the long term. The good news is that [healthier] (HEALTH) habits are surprisingly easy to learn.",
    ),
    tip("Do the text together, step by step (the table). For each gap, the student says first: *noun, adjective or adverb? positive or negative? singular or plural?* — and only then writes the word. Check spelling letter by letter: *signi**f**icant, harm**ful** (one l)*."),
    video("Watch: SMASH English — how to do B2 First Use of English Part 3.", "e1x0_45m4ow"),
  ]),

  section("Listening: How new words are born", [
    ...listening(
      "Listen to the podcast. Madina talks to a linguist, Dr. Kate Moore.",
      "**Madina:** Welcome to “Words Matter”. Kate, how are new English words actually born?\n\n**Kate:** In lots of ways! The oldest trick is the compound: you simply join two words — smart and phone, lap and top. Then there are blends, where you mix two words into one. Brunch, breakfast plus lunch, and smog, smoke plus fog, are both more than a hundred years old.\n\n**Madina:** And newer blends?\n\n**Kate:** Staycation — a holiday you spend at home. Or hangry — hungry and angry at the same time. Everybody understands it immediately, which is why it caught on.\n\n**Madina:** What about suffixes?\n\n**Kate:** They're incredibly productive. Take “-ish”. It used to go on adjectives — reddish, childish. Now people say “See you at seven-ish” or even just “Ish!” as a whole answer.\n\n**Madina:** And words can change their part of speech too, right?\n\n**Kate:** Exactly. Google was a company name, and now we google things. Text was a noun, and now we text each other.\n\n**Madina:** Who decides when a word is “real”?\n\n**Kate:** Nobody, really! Dictionaries just watch how people speak and write. If a word is used widely for a few years, it gets in. Every year, the big dictionaries add hundreds of new words — doomscrolling was one of them.\n\n**Madina:** So any of us could coin a word?\n\n**Kate:** Absolutely. Shakespeare is the first writer we know who used “lonely” in print. Your word might be next!",
    ),
    quiz("Listen and choose.", [
      { q: "“Brunch” and “smog” are examples of…", options: ["*blends", "compounds", "suffixes"] },
      { q: "Why did “hangry” catch on?", options: ["*Everybody understands it immediately.", "A dictionary invented it.", "It's a very old word."] },
      { q: "What's new about “-ish”?", options: ["*People use it with times and even alone.", "It's a new prefix.", "It only goes on colors."] },
      { q: "Who decides that a word is “real”, according to Kate?", options: ["*Nobody — dictionaries follow how people use words.", "Language teachers.", "The government."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["“Laptop” is a compound.", true],
      ["Brunch is a new word from the 2010s.", false],
      ["“Google” changed from a name to a verb.", true],
      ["Dictionaries add only a few new words every ten years.", false],
      ["Kate thinks ordinary people can create words too.", true],
    ]),
    text("Talk about the listening.", "- What are compounds and blends? Give examples from the podcast.\n- How do words change their part of speech?\n- Who decides when a word is \"real\"? What word would you add to the dictionary?"),
    suggested("**Answers:** *Compounds join two words (smartphone, laptop); blends mix them (brunch, smog, staycation, hangry). Google and text became verbs. Nobody — dictionaries watch how people use words; if a word is used widely for a few years, it gets in.*\n\n**Sample opinion:** *\"Hangry\" — I use it every day!*"),
  ]),

  section("Let's talk: Coin a word", [
    text(
      "Coin a word! 🪙",
      "Invent a new English word for something that doesn't have a name yet. Use a blend, a compound, a prefix or a suffix.\n\n*Example: **phonesia** (phone + amnesia) — the feeling when you forget why you picked up your phone. 📱🤔*\n\nExplain your word: What does it mean? How did you make it? Use it in two sentences. Would it catch on?",
    ),
    suggested("**Sample words:**\n- *\"Hangry\" (hungry + angry) — already exists!*\n- *\"Scrollnight\" — the time you lose scrolling before sleep. I lost two hours to scrollnight yesterday.*\n- *\"Unfollowable\" — a person you can't stop following.*\n\n**Your questions:** *How did you make it? Would people use it? Is it a blend or a compound?*"),
    text(
      "Talk to your teacher.",
      "- Which new English words do you use in your language? 🗣️\n- Do you like it when new words appear — or does it annoy you?\n- Which English word do you find the most difficult to spell? Why? 😅\n- How do you learn word families — lists, apps, reading?",
    ),
    suggested("**Sample answers:**\n- *\"Deadline\", \"chill\", \"cringe\".* 🗣️\n- *I like it — language should change.*\n- *\"Necessary\" — one c, two s!* 😅\n- *Reading — I notice the families in texts.*"),
    tip("*If you have time:* a quick-fire game — you say a root (*nation, act, comfort, depend, care*), the student gives the noun, adjective and adverb in 10 seconds: *nation — national — nationally — nationality*."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "HAPPY → noun:", options: ["*happiness", "happyness", "happiment"] },
      { q: "LEGAL → negative:", options: ["*illegal", "unlegal", "inlegal"] },
      { q: "A blend of breakfast + lunch:", options: ["*brunch", "lunchfast", "breaklunch"] },
      { q: "ARGUE → noun:", options: ["*argument", "arguement", "arguation"] },
    ]),
    box("Word of the day: unputdownable 📚", "**unputdownable** = (a book) so exciting that you can't stop reading it — a great example of word formation: **un** + **put down** + **able**!\n\n*Her new thriller is absolutely unputdownable.*"),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- build word families: *create → creative → creativity → creator* 🌳\n- use endings and prefixes like a native speaker\n- learn a step-by-step plan for B2 First Part 3 🎯\n- invent your own English word 💡\n\nWhich phrase from today will you actually use this week? Use it in a sentence about your own life. 🗣️"),
  ]),

  homework(
    [
      sort("Noun, adjective or adverb? Sort. 🏷️", {
        "noun": ["creativity", "awareness", "solution", "childhood"],
        "adjective": ["affordable", "dangerous", "scientific", "hopeless"],
        "adverb": ["unfortunately", "carefully", "basically", "truly"],
      }),
      drag(
        "Complete the email with the right form.",
        "Hi Madina! Thanks for your [advice] about the new studio — it was really [helpful]. The [location] is perfect, and the rent is quite [reasonable]. [Unfortunately], the walls need painting, but that's a small [problem]. See you soon!",
        ["advise", "helpless", "locate", "Fortunate"],
      ),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      gaps(
        "B2 First Part 3. Use the word in CAPITALS to form a word that fits each gap.",
        "🏠 Working from home: the new normal?\n\nSince 2020, millions of [employees] (EMPLOY) around the world have worked from home. Many enjoy the [flexibility] (FLEXIBLE) — they can start and finish when they like. Some studies suggest that people are even more [productive] (PRODUCT) at home. However, problems appear [unexpectedly] (EXPECT): working alone every day can lead to [loneliness] (LONELY), and it's hard to separate work and free time. A popular [solution] (SOLVE) is the hybrid model — two or three days in the office. Experts say this is the most [realistic] (REAL) way to keep both sides happy and make the change [successful] (SUCCESS).",
      ),
      video("Watch again or watch another part: SMASH English — B2 First Use of English Part 3.", "e1x0_45m4ow"),
    ],
    "Homework: Exam practice",
  ),
  homework(
    [
      write(
        "Write a short review (120–150 words) of a book, film or app you love. Use at least 8 words with prefixes or suffixes from today (unputdownable, unforgettable, disappointing, creativity, effectively…) — and underline them.",
        120,
      ),
      record("Record your answer: Present the word you coined in class (or a new one). What does it mean, how did you make it, and why should it catch on? (1–2 minutes)", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
