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

// 11.2 Little by little — G: advanced comparison (by far, considerably, nowhere near as, not nearly as, every bit as, on a par with, twice as… as, three times the size of, the more… the less) and quantity (the vast majority of, a significant proportion of, a fraction of, a handful of, one in five). V: society and inequality (disparity, affluent, underprivileged, marginalized, social mobility, the poverty line, redistribute, widen the gap, the haves and have-nots, disposable income, a meritocracy, privilege). S: compare two countries at C1. Main format: a Rosling-style quiz + a long reading (Laura: the world is getting better — so why does it feel worse?, ~790 words) + Richard Wilkinson's TED talk + a long listening (Zarina's podcast: Ji-woo and Madina compare Korea and Kazakhstan, ~3:30).
// Facts checked: the share of the world's population in extreme poverty roughly halved in the twenty years before Hans Rosling's "Factfulness" (2018) and is now below 10%; global life expectancy is about 73 years; about 87% of adults worldwide can read and write; Rosling joked that chimpanzees choosing at random would beat most people on his quiz. Branko Milanovic's "elephant curve" (1988–2008): the biggest income gains went to the global middle class, largely in Asia, and to the richest 1%, while the lower middle classes of rich countries gained little. Wilkinson & Pickett, "The Spirit Level" (2009): among rich countries, more unequal ones tend to have more health and social problems (a correlation, still debated). South Korea's fertility rate (0.72 in 2023) is the lowest in the world; about half of South Korea's population lives in the Seoul Capital Area; Korean working hours are among the longest in the OECD; Kazakhstan has about 20 million people, South Korea about 51 million.
// Vocabulary checked against A1–B2 and C1 modules 1–11.1: no repeats ("a safety net", "deprived" avoided — used before).
// Warm-up format: quiz (how much do you know about the world?) — after a sort in 11.1. Characters: Laura (the column; from Manchester, teaches in Almaty, was 8 in 1985), Zarina (podcast host), Ji-woo (a researcher in Seoul), Madina (Almaty).
export default lesson("c1-11.2", "Little by little", () => [
  section("Warm-up: How well do you know the world?", [
    box(
      "Today you will…",
      "- test your picture of the world — and probably find it's too gloomy 🌍\n- compare precisely: *nowhere near as, every bit as, a fraction of, the vast majority* 📏\n- compare two countries like a C1 speaker 🇰🇿🇰🇷",
    ),
    quiz("How well do you know the world? Choose. 🌍", [
      { q: "In the last twenty years or so, the share of the world's population living in extreme poverty has…", options: ["*almost halved", "stayed about the same", "almost doubled"] },
      { q: "What is the average life expectancy in the world today?", options: ["*about 73 years", "about 50 years", "about 60 years"] },
      { q: "Roughly what share of adults in the world can read and write?", options: ["*more than 80%", "about 50%", "about 30%"] },
      { q: "The statistician Hans Rosling joked that, on questions like these, most people would do worse than…", options: ["*chimpanzees choosing at random", "small children", "computers"] },
    ]),
    text(
      "Talk to your teacher.",
      "- How many did you get right? Were your guesses too optimistic or too pessimistic?\n- Why do you think most people believe the world is getting worse?\n- What has improved in your country in your lifetime? What has got worse?",
    ),
    suggested("**Sample answers:**\n- *I got three right — I was too pessimistic.*\n- *Bad news gets more attention — and slow improvements aren't news.*\n- *Improved: the internet, roads, travel. Worse: housing prices.*"),
    tip("Rosling found that most people — including experts — score worse than random on these questions, because they systematically overestimate how bad things are. It doesn't mean there are no problems: progress and inequality can grow at the same time. That's today's topic."),
  ]),

  section("Vocabulary: Society and inequality", [
    words("Inequality", [
      ["a disparity", "📊 a large, often unfair difference", "There's a huge disparity between rural and urban incomes."],
      ["affluent", "💎 rich and comfortable"],
      ["underprivileged", "🧺 having less money and fewer opportunities than most people"],
      ["marginalized", "↘️ pushed to the edge of society, with little power"],
      ["social mobility", "🪜 the ability to move to a different social or economic position"],
      ["the poverty line", "📉 the minimum income needed for basic needs"],
      ["redistribute", "🔁 share money or resources more fairly, e.g. through taxes"],
      ["widen the gap", "↔️ make the difference between two groups bigger"],
      ["the haves and have-nots", "⚖️ rich people and poor people"],
      ["disposable income", "💳 money left after paying taxes and basic bills"],
      ["a meritocracy", "🏆 a system where people succeed because of ability and effort"],
      ["privilege", "🎟️ an advantage that only some people have"],
    ]),
    match("Match the situations and the words.", [
      ["After rent and bills, she has about $200 a month left to spend.", "disposable income"],
      ["A taxi driver's son becomes a surgeon.", "social mobility"],
      ["Children who can't afford books or a quiet place to study.", "underprivileged"],
      ["The richest district has three times as many doctors as the poorest.", "a disparity"],
      ["Promotion depends only on results, not on family connections.", "a meritocracy"],
      ["A group that has no voice in politics and is often ignored.", "marginalized"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Millions of people still live below the poverty [line].\n2. The new tax will [redistribute] wealth from the richest to the poorest.\n3. Expensive private tutors only [widen] the gap between rich and poor students.\n4. The city is divided into the haves and the [have-nots].\n5. She grew up in an [affluent] suburb with excellent schools.\n6. Going to university abroad is still a [privilege] for most young people.",
    ),
    tip("Pronunciation: *disPARity, AFfluent, underPRIVileged, MARginalized, meriTOCracy, PRIVilege*. Collocations: *a growing disparity, an affluent area, social mobility is falling, live below the poverty line, a gap widens / narrows*."),
    text("Use the new words. 🗣️", "- Is social mobility easier or harder in your country than a generation ago?\n- What disparity worries you most: income, education or health?\n- What's one practical way to help underprivileged students?"),
    suggested("**Sample answers:**\n- *Easier through education, harder because of housing costs.*\n- *Education — it decides everything else.*\n- *Free tutoring and laptops.*"),
  ]),

  section("Reading: Better and worse at the same time", [
    tip("A long text (~790 words). First reading — 7 minutes: *How can the world be getting better and feel worse at the same time, according to Laura?* Then the tasks. Ask the student to underline every comparative or quantity expression."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Laura's students were more pessimistic about the world than the facts justify.", true],
        ["Rosling believed that the world had no serious problems left.", false],
        ["According to the elephant curve, the richest 1% gained very little.", false],
        ["Workers in rich countries' lower middle classes saw relatively small gains.", true],
        ["Wilkinson and Pickett's findings are accepted by everyone.", false],
        ["Some of Laura's school friends have done better than their parents ever imagined.", true],
      ],
      {
        read: [
          "## 📊 Better and worse at the same time",
          "*by Laura, an English teacher in Almaty*",
          "Every year I give my advanced students the same short quiz. How has extreme poverty changed in the last twenty years? What is the average life expectancy in the world? What share of adults can read? And every year, the vast majority choose the most pessimistic answer. They think poverty has stayed the same or got worse. In fact, the share of people in extreme poverty has almost halved, and it is now below ten percent. Life expectancy is around seventy-three years. More than eight in ten adults can read.",
          "I stole the idea from the Swedish doctor and statistician Hans Rosling, who spent the last years of his life asking audiences these questions. His book *Factfulness*, published in 2018, the year after his death, argued that our picture of the world is decades out of date. He liked to joke that chimpanzees, choosing answers at random, would score considerably better than university professors. The problem, he said, is not that we know too little. It's that we \"know\" things that are no longer true.",
          "But Rosling never claimed that everything is fine. \"Things can be both bad and better,\" he wrote. That sentence has become a kind of motto in my classroom, because it explains something that puzzles my students. If the world is getting richer, why do so many people feel left behind?",
          "Part of the answer is in a famous graph by the economist Branko Milanovic, nicknamed the \"elephant curve\" because of its shape. Looking at the period from 1988 to 2008, he showed who had gained most from globalization. The biggest winners, by far, were two very different groups: the new global middle class, mostly in Asia, whose incomes grew enormously, and the richest one percent in the world. The group that gained least was the lower middle class in rich countries — factory workers in places like the north of England. Their incomes grew only a fraction as fast. In other words, the gap between countries narrowed, while the gap within many countries widened.",
          "I grew up in Manchester in the 1980s, so this is not just a graph to me. I was eight in 1985, and I remember the closed factories, the empty shops and the adults who had lost jobs they'd expected to keep for life. Many of them never found anything every bit as secure again. Manchester today is far more cosmopolitan and, in many ways, far more successful: new universities, new businesses, people from all over the world. But the benefits were not shared equally. Some of my school friends have done better than their parents ever imagined. Others are doing nowhere near as well.",
          "Does inequality itself matter, if most people are getting richer? Two British researchers, Richard Wilkinson and Kate Pickett, argued in their 2009 book *The Spirit Level* that it does. Comparing rich countries, they found that the more unequal a society was, the more health and social problems it tended to have — from mental illness to violence to low trust. Their critics pointed out that correlation is not causation, and that some of the data could be read differently. The debate is still going on. But the idea that people judge their lives by comparison with those around them, not with the global average, feels true to me. A factory worker in Manchester doesn't compare himself with a farmer in Bangladesh. He compares himself with the bankers in the new glass towers downtown.",
          "So when my students ask whether the world is getting better or worse, I now give them a slightly annoying answer: both, and it depends who you're asking. Globally, the haves and have-nots are less far apart than they were. Locally, the gap can feel wider than ever, especially in cities where a handful of districts become very affluent while others stay the same.",
          "What can teachers do with this? Not much, perhaps, except insist on precision. \"Things are getting worse\" is rarely a useful sentence. Worse for whom? Compared with when? By how much? I make my students replace vague phrases with exact ones: not \"many people\" but \"one in five\", not \"much richer\" but \"three times as rich\". It's an English lesson, but it's also a thinking lesson.",
          "Little by little, they get better at it. And little by little, as Rosling would say, so does the world — just not for everyone, and not at the same speed. 📈",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What was Rosling's main point?", options: ["*Our picture of the world is out of date and too gloomy.", "The world has no problems.", "Statistics are useless."] },
      { q: "Who gained least, according to the elephant curve?", options: ["*the lower middle class in rich countries", "the richest 1%", "the new middle class in Asia"] },
      { q: "What did critics say about The Spirit Level?", options: ["*Correlation doesn't prove causation.", "The book was too short.", "Inequality doesn't exist."] },
      { q: "What does Laura ask her students to do?", options: ["*replace vague phrases with precise ones", "stop reading the news", "memorize statistics"] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. no longer correct or modern (three words): out of [date]\n2. a short phrase that expresses a belief: a [motto]\n3. makes someone confused: [puzzles]\n4. given a funny name (past participle): [nicknamed]\n5. a connection between two things that change together: a [correlation]\n6. not clear or exact: [vague]",
    ),
    text("Talk about the text.", "- What does Laura's quiz reveal about her students' views of the world?\n- Why do we assume things are getting worse, even when data shows progress?\n- Name one way the world is better and one way it's worse than twenty years ago."),
    suggested("**Sample answers:**\n- *Most pick the most pessimistic answers, though extreme poverty has nearly halved and literacy is above 80%.*\n- *News focuses on disasters; slow progress isn't news.*\n- *Better: child mortality. Worse: climate change.*"),
  ]),

  section("Grammar: Comparing and quantifying at C1", [
    quiz("Notice the rule 🔍 Look: “The biggest winners, by far, were…” · “Others are doing nowhere near as well.” · “The more unequal a society was, the more problems it had.”", [
      { q: "“nowhere near as well” means…", options: ["*much less well", "a little less well", "equally well"] },
      { q: "“every bit as secure” means…", options: ["*exactly as secure", "much more secure", "not at all secure"] },
      { q: "In “the more unequal…, the more problems…” the two parts show…", options: ["*that one change causes or matches another", "two unrelated facts", "a contrast"] },
    ]),
    table("advanced-comparison"),
    choose(
      "Choose the correct option.",
      "1. Seoul is [*by far/far by/by farther] the largest city in Korea.\n2. Rent in Almaty is [*nowhere near/nowhere/nowhere near of] as high as in Seoul.\n3. The new school is [*every bit as/every as/every bit] good as the private one.\n4. Korea's population is more than [*twice/two times as/double of] the size of Kazakhstan's.\n5. [*The more/More/Most] you earn, the more tax you pay.\n6. [*The vast majority/A vast majority of the/The vast majorities] of people agreed.\n7. Only [*a handful/a hand/a handfully] of families own most of the land.\n8. The new phone costs [*a fraction of/a fraction/a fraction off] the price of the old one.",
    ),
    gaps(
      "Rewrite the sentences. Use two to four words.",
      "1. Our town is much less expensive than the capital. (near) → Our town is [nowhere near as expensive] as the capital.\n2. This university is just as good as that one. (bit) → This university is [every bit as good] as that one.\n3. When you practice more, you get better. (the) → [The more you practice], the better you get.\n4. Almost everyone voted for the plan. (vast) → [The vast majority of] people voted for the plan.\n5. The house costs 3 million; the flat costs 1 million. (times) → The house costs [three times as much] as the flat.\n6. Her salary is much higher than anyone else's. (far) → Her salary is [by far the highest].",
    ),
    sort("Big difference or small difference? Sort. 🧩", {
      "📏 big difference": [
        "by far the cheapest",
        "nowhere near as safe",
        "considerably higher",
        "not nearly as popular",
        "significantly more",
      ],
      "🤏 small difference": [
        "marginally lower",
        "slightly more expensive",
        "not quite as fast",
        "almost as good",
        "a little further",
      ],
    }),
    drag(
      "Complete the report with the words.",
      "Incomes in the capital are [considerably] higher than in rural areas — almost [twice] as high on average. However, rent costs [the] vast majority of young people half their salary. Only a [handful] of new graduates can afford to buy a flat. Rural areas are [nowhere] near as expensive, but jobs are scarce. The [more] people move to the capital, the higher prices rise.",
      ["consider", "double", "most"],
    ),
    tip("Say it right: in comparisons, stress the intensifier, not the adjective: *It's NOWhere near as expensive. It's by FAR the best. It's EVery bit as good.* In *the more… the less…*, both *the* are weak /ðə/."),
  ]),

  section("Video: How economic inequality harms societies", [
    video("Watch: Richard Wilkinson — How economic inequality harms societies (TED, ~17 minutes).", "cZ7LzE3u7Bw"),
    quiz("Watch and choose.", [
      { q: "What does Wilkinson compare?", options: ["*rich countries with different levels of inequality", "rich and poor countries", "cities and villages"] },
      { q: "What does he find in more unequal rich countries?", options: ["*more health and social problems", "fewer problems", "no difference"] },
      { q: "According to him, what matters most for these problems among rich countries?", options: ["*how income is distributed, not average income", "average income", "the size of the country"] },
      { q: "How does this connect to Laura's column?", options: ["*People judge their lives by comparison with those around them.", "The world is getting worse everywhere.", "Statistics can't be trusted."] },
    ]),
    text(
      "After the video: talk about it.",
      "- Are you convinced by Wilkinson's argument? What would a critic say?\n- Is inequality in your country growing or shrinking? How do you know?\n- Which is more important: making everyone richer, or making the gap smaller?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Partly — more equal societies seem healthier; a critic would say correlation isn't causation.*\n- *I'd say it's growing — prices in big cities have risen much faster than salaries.*\n- *Both — but reducing the gap builds trust.*"),
    tip("The talk is about 17 minutes. If time is short, watch the first 8–9 minutes (the main graphs). Ask the student to describe one graph using today's language: *Countries like X have nowhere near as many problems as… The more unequal…, the more…*"),
  ]),

  section("Listening: Two countries, one table", [
    tip("A long listening — about 3 minutes 30 seconds. On Zarina's podcast, Ji-woo (from Seoul) and Madina (from Almaty) compare life for young people in South Korea and Kazakhstan. First listen: *What surprises each of them about the other's country?* Second listen: the tasks. Ask the student to note comparison phrases."),
    ...listening(
      "Listen to Zarina's podcast with Ji-woo and Madina.",
      "**Zarina:** Welcome back. Today, two countries, one table. Ji-woo is in Seoul, Madina is here with me in Almaty. Let's start with the obvious difference. Ji-woo, Korea has about fifty-one million people; Kazakhstan has about twenty million, in a country more than twenty-five times the size. What does that feel like?\n\n**Ji-woo:** Crowded! About half of all Koreans live in or around Seoul. So when people say \"Korea\", they often really mean one enormous city. Everything happens here — jobs, universities, culture. The rest of the country is getting older and quieter.\n\n**Madina:** That's interesting, because it's a bit similar here, but on a smaller scale. Almaty and Astana pull young people from everywhere. My cousins from the regions all want to move to one of the two. But Almaty is nowhere near as big as Seoul — about two million people.\n\n**Zarina:** What about money? If you're twenty-five, which country is easier?\n\n**Ji-woo:** Salaries in Seoul are considerably higher, I'm sure. But so is everything else. Rent is the big problem. Many young people spend a huge share of their income on housing, and buying a flat in Seoul is, for most of my friends, a fantasy.\n\n**Madina:** Here, rent in Almaty has gone up a lot, too — some say it's almost doubled in a few years. But it's still a fraction of Seoul prices. The difference is salaries. Outside a few sectors, they're not nearly as high. So disposable income can be just as tight.\n\n**Zarina:** And work? Korea is famous for long hours.\n\n**Ji-woo:** It's true. Our working hours are among the longest in the developed world. It's better than it was — there are more rules now — but the pressure is still there. And there's huge competition for a handful of jobs at the biggest companies. Students start preparing for exams when they're tiny.\n\n**Madina:** That's the part that surprises me most. Here, competition exists, of course, but it's every bit as much about who you know as what you know. Connections matter. Korea sounds like more of a meritocracy — but a very stressful one.\n\n**Ji-woo:** I'm not sure it's as meritocratic as it looks. Families with money pay for private tutors from primary school. So the children of affluent families have a huge advantage. Some people say the exam system actually widens the gap.\n\n**Zarina:** That leads us to family. Ji-woo, Korea now has the lowest birth rate in the world. Why?\n\n**Ji-woo:** The most common answer I hear is: the more expensive life becomes, the fewer children people feel they can afford. Housing, education, long hours — it all adds up. Many of my friends say they'd love children, but not in these conditions.\n\n**Madina:** Here it's really different. Big families are still normal, especially outside the cities. My grandmother has eleven grandchildren, and she thinks that's a small number!\n\n**Zarina:** Last question. What would each of you borrow from the other country?\n\n**Ji-woo:** From Kazakhstan — the space! And the way families stay close. When I visited Almaty, I was invited to three dinners in one week by people I'd just met.\n\n**Madina:** From Korea — public transport, definitely. And the internet speed. And maybe the idea that if you work hard, you can change your life, even if it's not completely true.\n\n**Ji-woo:** It's partly true. Little by little.\n\n**Zarina:** Little by little. That's a good place to stop. Thank you both.",
    ),
    quiz("Listen and choose.", [
      { q: "What does Ji-woo say about Seoul?", options: ["*About half of Koreans live in or around it.", "It is getting smaller.", "Most young people want to leave it."] },
      { q: "How does Madina compare rent in Almaty and Seoul?", options: ["*Almaty is still a fraction of Seoul's prices.", "They are about the same.", "Almaty is more expensive."] },
      { q: "Why does Ji-woo doubt that Korea is a true meritocracy?", options: ["*Rich families pay for private tutors from an early age.", "Exams are too easy.", "Jobs are given to relatives."] },
      { q: "What reason for Korea's low birth rate does Ji-woo mention?", options: ["*Life is too expensive and stressful.", "People don't like children.", "There are no schools."] },
      { q: "What would Madina borrow from Korea?", options: ["*public transport and fast internet", "the exam system", "the climate"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Kazakhstan is more than twenty-five times the size of South Korea.", true],
      ["Almaty has about the same population as Seoul.", false],
      ["Madina says rent in Almaty has almost doubled in a few years.", true],
      ["Ji-woo says Korean working hours are now among the shortest.", false],
      ["Madina's grandmother thinks eleven grandchildren is a small number.", true],
      ["Ji-woo was invited to three dinners in one week in Almaty.", true],
    ]),
    gaps(
      "Complete the phrases from the podcast.",
      "1. Almaty is [nowhere] near as big as Seoul.\n2. Salaries in Seoul are [considerably] higher.\n3. It's still a [fraction] of Seoul prices.\n4. There's huge competition for a [handful] of jobs.\n5. It's every [bit] as much about who you know as what you know.\n6. The more expensive life becomes, the [fewer] children people feel they can afford.",
    ),
    text("Talk about the listening.", "- How are Korea and Kazakhstan similar and different?\n- What's the problem with money and housing for young people?\n- Which country would be easier for you at 25? Why?"),
    suggested("**Answers:** *Korea: ~51 million, half around Seoul; Kazakhstan: ~20 million in a country 25+ times bigger — young people move to Almaty and Astana, but Almaty (~2 million) is nowhere near as big as Seoul. Salaries in Seoul are considerably higher, but rent takes a huge share of income; buying a flat is a fantasy; rent in Almaty has also risen.*\n\n**Sample opinion:** *Kazakhstan — family support and lower costs.*"),
  ]),

  section("Let's talk: Compare two countries", [
    text(
      "Compare like a C1 speaker 🗺️",
      "Choose two countries you know (yours and one you've visited, lived in or read about). Compare them for 2–3 minutes on:\n\n- 🏠 housing and the cost of living\n- 💼 work and working hours\n- 🎓 education and social mobility\n- 👨‍👩‍👧 family life\n- 🚌 cities, transport and public services\n\nThen answer your teacher's follow-up: *Where would you rather be twenty-five — and why?*\n\nUse: *by far, considerably, nowhere near as, every bit as, twice as… as, a fraction of, the vast majority of, a handful of, the more… the more*",
    ),
    suggested("**Sample comparison (Kazakhstan / Germany):** *Housing in Almaty is nowhere near as expensive as in Munich, although salaries are considerably lower. Germans work by far fewer hours per year. Education in Germany is free at university, whereas here a significant proportion of students pay. Family life here is much closer — the vast majority of young people live with their parents until they marry.*\n\n**Check:** advanced comparison and quantity expressions."),
    tip("Correct vague comparisons: push from *much cheaper* to *a fraction of the price*, from *a lot of people* to *the vast majority* or *one in three*. Remind the student to hedge facts they're not sure of (*I believe…, roughly…, as far as I know…*). In a group: pairs compare different countries, then present the most surprising difference."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "This flat is ___ near as big as the old one.", options: ["*nowhere", "nothing", "nobody"] },
      { q: "The new model is every ___ as reliable.", options: ["*bit", "piece", "part"] },
      { q: "Money left after taxes and bills: ___ income.", options: ["*disposable", "disparity", "affluent"] },
      { q: "The ability to move to a higher social position: social ___.", options: ["*mobility", "motion", "movement up"] },
    ]),
    box(
      "Phrase of the day: both bad and better",
      "📈 Rosling's idea: things can be bad and getting better at the same time — just not for everyone, and not at the same speed.\n\n*What in your country is “bad but better”?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- test your picture of the world — and probably find it's too gloomy 🌍\n- compare precisely: *nowhere near as, every bit as, a fraction of, the vast majority* 📏\n- compare two countries like a C1 speaker 🇰🇿🇰🇷\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — The… the… comparatives (English In A Minute).", "DfFd39RkWIs"),
      choose(
        "Choose the correct option.",
        "1. The train is [*considerably/considerable/consider] faster than the bus.\n2. Prices here are [*nowhere near/not near/nowhere near of] as high as in the capital.\n3. [*The sooner/Sooner/Soonest], the better.\n4. Only [*a handful of/a hand of/a handfully of] students passed.\n5. She earns [*three times/three time/three times more] as much as I do.\n6. The vast majority of people [*are/is/be] in favor.",
      ),
      gaps(
        "Complete with one word.",
        "1. Millions still live below the poverty [line].\n2. The rich get richer, and the gap [widens].\n3. She grew up in an [affluent] family.\n4. A [meritocracy] rewards ability, not connections.\n5. The policy aims to help [underprivileged] children.\n6. Social [mobility] has fallen in many countries.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["a disparity", "a large, unfair difference"],
        ["marginalized", "pushed to the edge of society"],
        ["redistribute", "share resources more fairly"],
        ["the haves and have-nots", "rich and poor people"],
        ["privilege", "an advantage only some people have"],
        ["disposable income", "money left after taxes and bills"],
      ]),
      write(
        "Write a report (220–260 words) for an international student website comparing life for young people in two countries: cost of living, work, education and quality of life. Use headings and at least six precise comparison or quantity expressions.",
        220,
        { read: "*Useful:* The aim of this report is to compare… · Housing is considerably more expensive in… · …is nowhere near as… · The vast majority of… · In conclusion, …" },
      ),
      record("Record a 1–2 minute comparison of your city or town now and ten years ago. What has improved? What has got worse? Be precise. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
