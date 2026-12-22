import {
  box,
  choose,
  drag,
  gaps,
  homework,
  lesson,
  listening,
  match,
  order,
  quiz,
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

// 12.2 Writing at C1 — writing skills for C1 Advanced (as in the programme): the five text types (essay, proposal, report, review, letter / email), planning, paragraphs, cohesion, register, "strong" phrasing; two sample essays with an examiner's comments; the four assessment criteria (Content, Communicative Achievement, Organisation, Language). Review of the language of the course (linkers, inversion, clefts, nominalization, participle clauses) as "C1 language". Main format: which text type? (match) + a long reading (the same essay task answered twice, with an examiner's comments, ~800 words) + a video on essay structure + a long listening (an examiner on Zarina's podcast, ~3:30) + a workshop.
// Facts checked: C1 Advanced Writing has two parts, 1 hour 30 minutes in total; Part 1 is a compulsory essay (220–260 words) based on notes, discussing two of three points; Part 2 is a choice of one task (email / letter, proposal, report or review), 220–260 words; each task is marked on four scales — Content, Communicative Achievement, Organisation and Language — from 0 to 5.
// Vocabulary checked against A1–B2 and C1 modules 1–12.1: no repeats ("a topic sentence", "proofread", "the word count", "repetitive", "succinct", "a rhetorical question" avoided — used before).
// Warm-up format: match (text extracts and types) — after true / false in 12.1. Characters: Zarina (podcast host), Ms. Lee (an experienced writing examiner — new, invented for this lesson).
export default lesson("c1-12.2", "Writing at C1", () => [
  section("Warm-up: Which text is it?", [
    box(
      "Today you will…",
      "- recognize the five C1 Advanced text types in seconds ✉️📊💡⭐📝\n- compare two essays and see exactly what makes one a top score 🔍\n- upgrade your own writing: plan, paragraphs, register, strong phrases ✍️",
    ),
    match("Match the extracts and the text types. 🧩", [
      ["“This report examines the facilities at our sports center and recommends improvements.”", "a report"],
      ["“What sets this novel apart is its quiet, almost painful honesty.”", "a review"],
      ["“I am writing with regard to the advertisement for volunteer guides.”", "a formal letter"],
      ["“The aim of this proposal is to suggest how the library could attract more teenagers.”", "a proposal"],
      ["“Of the two approaches, education is arguably more effective in the long term.”", "an essay"],
      ["“Hi Dana! Guess what — I've finally booked my flights!”", "an informal email"],
    ]),
    text(
      "Talk to your teacher.",
      "- Which text type do you find easiest to write? Which is hardest? Why?\n- What do you usually do before you start writing: plan, or just begin?\n- What's the best piece of writing advice you've ever received?",
    ),
    suggested("**Sample answers:**\n- *Emails are easiest; essays are hardest because of the structure.*\n- *I make a quick plan with key words.*\n- *\"Write for your reader, not for the examiner.\"*"),
    tip("In the exam, Part 1 is always an essay (compulsory); in Part 2 the student chooses one of three tasks — email / letter, proposal, report or review. Encourage the student to pick a favorite Part 2 type now and practice it until it's automatic."),
  ]),

  section("Vocabulary: Talking about writing", [
    words("Writing at C1", [
      ["coherent", "🧩 clear and logical, easy to follow", "Her argument was coherent from start to finish."],
      ["cohesive", "🔗 well connected, with ideas linked smoothly"],
      ["a counterargument", "↔️ an argument against your own position"],
      ["concise", "✂️ giving information clearly in few words"],
      ["elaborate on", "➕ explain something in more detail"],
      ["substantiate", "🧱 support a claim with evidence"],
      ["a thesis statement", "🎯 a sentence that states your main argument"],
      ["paraphrase", "🔁 express the same idea in different words"],
      ["signpost", "🪧 show the reader where the text is going"],
      ["tone down", "🔉 make language less strong or extreme"],
      ["a cliché", "🥱 a phrase used so often that it has lost its power"],
      ["padding", "🧸 extra words that add length but no meaning"],
    ]),
    match("Match the examiner's comments and the words.", [
      ["“Your claim that ‘everyone hates taxes’ needs evidence.”", "substantiate"],
      ["“‘In today's modern world of nowadays’ — this adds nothing.”", "padding"],
      ["“You copied the task word for word. Use your own words.”", "paraphrase"],
      ["“‘At the end of the day’ — we've heard it a million times.”", "a cliché"],
      ["“‘Firstly… Turning to… Finally…’ — the reader always knows where they are.”", "signpost"],
      ["“You mention that some people disagree but don't say why.”", "a counterargument"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Your second paragraph is excellent, but could you [elaborate] on the example?\n2. A good essay presents a [coherent] argument, not a list of random ideas.\n3. “The government is completely stupid” is too strong — [tone] it down.\n4. Your [thesis] statement should appear at the end of the introduction.\n5. Linking words make a text more [cohesive].\n6. Keep your summary [concise]: two or three sentences.",
    ),
    tip("Pronunciation: *coHERent, coHEsive, COUNterargument, conCISE, eLABorate (verb: /ɪˈlæbəreɪt/), subSTANtiate, PARaphrase, CLIché*. *Coherent* is about logic; *cohesive* is about the links between sentences — a text can be one without the other."),
    text("Use the new words. 🗣️", "- What's the difference between coherent and cohesive writing?\n- When should you tone down your language in writing?\n- Elaborate on one idea you hold strongly — in three concise sentences."),
    suggested("**Sample answers:**\n- *Coherent: the ideas make sense together; cohesive: the sentences are linked.*\n- *In formal emails and complaints.*\n- *Cities should be built for people. Cars take space. People make cities alive.*"),
  ]),

  section("Reading: One task, two essays", [
    tip("A long text (~800 words): one exam task, two essays and the examiner's comments. First reading — 8 minutes: *Which essay is stronger, and what are the three biggest differences?* Then the tasks."),
    trueFalse(
      "Read the task, the essays and the comments. True or false?",
      [
        ["Essay A discusses all three methods from the notes.", true],
        ["The task asks candidates to discuss only two of the methods.", true],
        ["Essay B states which method is more effective and explains why.", true],
        ["The examiner praises Essay A for its varied linking words.", false],
        ["Essay B acknowledges a counterargument.", true],
        ["The examiner says Essay A has no clear structure at all.", false],
      ],
      {
        read: [
          "## 📝 The task",
          "*Your class has attended a panel discussion on how governments could encourage people to lead healthier lives. You made the notes below.*\n\n**Methods:** taxes on unhealthy food and drinks · free sports facilities · public health campaigns\n\n*Write an essay discussing **two** of the methods in your notes. You should **explain which method is more effective**, giving reasons in support of your answer. (220–260 words)*",
          "## Essay A",
          "In today's modern world, health is very important. Nowadays many people are unhealthy and governments must do something about it. In this essay I will talk about taxes, sports facilities and campaigns.",
          "Firstly, taxes on unhealthy food are a good idea. If burgers and fizzy drinks are expensive, people will buy less of them. Also, the government will get money. Also, it is fair because unhealthy people cost a lot for hospitals. However, some people will be angry because they like burgers.",
          "Secondly, free sports facilities are also a good idea. If gyms and swimming pools are free, more people will do sport. Also, young people will spend time in sport instead of on their phones. However, it is expensive for the government.",
          "Thirdly, campaigns on TV and the internet can teach people about health. Also they are cheap. However, people don't always listen to adverts.",
          "In conclusion, all these methods are good and the government should use all of them. At the end of the day, health is the most important thing in life. (175 words)",
          "## Essay B",
          "Few would dispute that unhealthy lifestyles place a heavy burden on individuals and health systems alike. The question is not whether governments should intervene, but how. Of the methods discussed, taxes on unhealthy food and free sports facilities are perhaps the most widely debated.",
          "The case for taxation is straightforward: raise the price of sugary drinks and processed snacks, and consumption falls. Several countries have introduced such taxes, and manufacturers have in some cases reduced sugar to avoid them. That said, critics argue that these taxes hit low-income families hardest, since they spend a larger share of their income on food. A tax, in other words, may change behavior, albeit at a cost to those least able to pay.",
          "Free sports facilities, by contrast, reward healthy choices rather than punish unhealthy ones. Not only do they remove a financial barrier, but they also create spaces where communities meet. Admittedly, they require considerable public investment, and there is no guarantee that those who need them most will use them.",
          "On balance, I would argue that taxation is the more effective of the two, at least in the short term. Its impact is immediate and measurable, and the revenue it generates could, crucially, be used to fund the very facilities that make healthy living accessible to all. Rather than choosing between the two, then, governments might use one to pay for the other. (232 words)",
          "## 🧑‍⚖️ The examiner's comments",
          "**Essay A** answers the question, but only partly. It is also well below the minimum length (175 words instead of 220–260), which usually means that ideas haven't been developed. The task asks for **two** methods; the writer discusses three, so none is developed fully, and the essay never explains which method is more effective — a key part of the task. The language is generally accurate but limited for C1: *also* appears five times, and the opening and closing sentences are clichés that add nothing (*In today's modern world… At the end of the day…*). The structure is clear, with paragraphs and signposting, but the linking is mechanical. **Likely: Content 2, Communicative Achievement 2, Organisation 3, Language 2.**",
          "**Essay B** fully addresses the task. The introduction paraphrases the question rather than copying it and ends with a clear focus. Each method is developed with a reason, an example and a counterargument, and the conclusion gives a substantiated opinion with an original final idea. The register is consistently neutral to formal and appropriate for a teacher. Organisation is excellent: ideas are linked by meaning (*by contrast, that said, in other words*) rather than by a list of numbers. Language shows a wide C1 range — inversion (*Not only do they…*), concession (*albeit, admittedly*), nominalization (*consumption, investment*) — used naturally, not for decoration. **Likely: 5 on all four scales.**",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What is the main Content problem in Essay A?", options: ["*It discusses three methods and never says which is more effective.", "It's too short.", "It's written in the wrong register."] },
      { q: "How does Essay B's introduction begin?", options: ["*It paraphrases the topic and states the real question.", "It copies the task.", "It starts with a cliché."] },
      { q: "What makes Essay B's conclusion strong?", options: ["*a clear opinion with reasons and an original final idea", "a summary of every paragraph", "a famous quotation"] },
      { q: "What does the examiner say about Essay B's advanced language?", options: ["*It is used naturally, not for decoration.", "There is too much of it.", "It is often incorrect."] },
    ]),
    sort("Essay A or Essay B? Sort the phrases. 🧩", {
      "🅰️ Essay A": ["In today's modern world", "Also, the government will get money.", "Thirdly, campaigns…", "At the end of the day", "all these methods are good"],
      "🅱️ Essay B": ["Few would dispute that…", "That said, critics argue that…", "albeit at a cost to…", "Not only do they remove…", "On balance, I would argue that…"],
    }),
    text("Talk about the text.", "- Which essay answers the task better? Give three specific reasons.\n- What exactly would you change in the weaker essay's introduction?\n- Which of the two methods do you find more effective, and why?"),
    suggested("**Sample answers:**\n- *Essay B: it discusses only two methods as asked, takes a clear position and supports it with reasons.*\n- *Cut \"In today's modern world\" and state which method is more effective.*\n- *Free sports facilities — they remove barriers rather than punishing choices.*"),
  ]),

  section("Language: The examiner's toolkit", [
    table("c1-writing"),
    choose(
      "Upgrade the phrase. Choose the best C1 option.",
      "1. [*Few would dispute that/Everybody knows that/Obviously everyone, like, knows] exercise improves health.\n2. [*There are several reasons for this./This is because of many things./Reasons are many and stuff.]\n3. [*It could be argued that/I think maybe/Honestly, like,] taxes are unfair.\n4. [*By contrast,/Also, but/Plus also,] sports facilities reward healthy choices.\n5. [*On balance, I would argue that/In conclusion, all methods are good and/To finish, whatever, I guess] education is key.\n6. [*This would enable residents to/This will make people can/This makes residents can to] exercise for free.",
    ),
    gaps(
      "Paraphrase the task. Complete with one word.",
      "1. Task: “Governments should encourage healthy lifestyles.” → Intro: Few would [dispute] that the state has a role in promoting healthier lives.\n2. Task: “Which method is more effective?” → Intro: The question is which approach is likely to have the greater [impact].\n3. Task: “Many people are unhealthy.” → Intro: Unhealthy lifestyles place a heavy [burden] on health systems.\n4. Task: “Explain your answer.” → Conclusion: On [balance], I would argue that…\n5. Task: “young people” → Essay: the younger [generation]\n6. Task: “costs money” → Essay: requires considerable public [investment]",
    ),
    order(
      "Put the parts of a C1 proposal in the right order.",
      [[
        "Title and introduction: The aim of this proposal is to…",
        "Heading 1 — the current situation: At present, …",
        "Heading 2 — suggestions, with reasons: I would recommend that…",
        "Heading 3 — benefits and possible problems: This would enable… Admittedly, …",
        "Conclusion: a clear, persuasive final recommendation",
      ].join("\n")],
      "lines",
    ),
    drag(
      "Improve the paragraph: complete with the words.",
      "Free sports facilities, by [contrast], reward healthy choices. Not only [do] they remove a financial barrier, but they also bring communities together. [Admittedly], they require considerable investment. [That] said, the long-term savings for hospitals could be significant. It is [precisely] this balance of cost and benefit that makes them [worth] considering.",
      ["comparison", "does", "Admitted"],
    ),
    tip("Teach the 4-step paragraph: **point → reason → example → counterpoint / link**. Warn against “decorating” with advanced grammar: one natural inversion is better than three forced ones. Ban list for the exam: *In today's modern world, nowadays (at the start), at the end of the day, last but not least, in a nutshell*."),
  ]),

  section("Video: How to structure a C1 Advanced essay", [
    video("Watch: SMASH English — How to structure your C1 Advanced (CAE) essay Watch the first 5 minutes.", "WfVTpv4OpA8"),
    text(
      "After the video: talk about it.",
      "- What structure does the video recommend? How many paragraphs?\n- Which tip was new for you? Which do you already use?\n- Compare the video's advice with Essay B. Does Essay B follow it?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Four or five paragraphs: introduction, two main paragraphs, conclusion.*\n- *Paraphrasing the question in the introduction was new for me.*\n- *Yes — Essay B develops each point with an example and a counterpoint.*"),
    tip("Ask the student to write a four-line plan for the task from the reading using the video's structure, before the listening. Use it later in the workshop."),
  ]),

  section("Listening: What examiners really notice", [
    tip("A long listening — about 3 minutes 30 seconds. On Zarina's podcast, Ms. Lee, who has marked exam writing for many years, explains what examiners notice. First listen: *What are her three most important tips?* Second listen: the tasks."),
    ...listening(
      "Listen to Zarina's podcast with Ms. Lee.",
      "**Zarina:** My guest today has read, she estimates, more than twenty thousand exam essays. Ms. Lee, welcome. How do you survive?\n\n**Ms. Lee:** Coffee, mostly. And the occasional brilliant essay that reminds me why I do it.\n\n**Zarina:** Let's start with the basics. How is C1 writing marked?\n\n**Ms. Lee:** On four scales, each from zero to five. Content: did you do everything the task asked? Communicative Achievement: is the text right for the reader — the right register, the right effect? Organisation: is it logical and well linked? And Language: range and accuracy.\n\n**Zarina:** Which one do candidates lose the most marks on?\n\n**Ms. Lee:** Surprisingly, Content. Very good students write beautiful essays that don't answer the question. The task says \"discuss two of the methods\", and they discuss three. It says \"explain which is more effective\", and they forget. You can have perfect grammar and still score badly if you ignore half the task.\n\n**Zarina:** So tip number one?\n\n**Ms. Lee:** Read the task twice and underline every instruction. Then, when you've finished, check your essay against those underlined words. It takes two minutes, and it's the best two minutes you'll spend.\n\n**Zarina:** What about Communicative Achievement? That sounds abstract.\n\n**Ms. Lee:** It's actually very simple. Imagine the real reader. A proposal goes to a manager who's busy; she wants headings, clear recommendations and no jokes. A review goes to a magazine reader who wants to be entertained and to know whether to buy the book. If you write a review in the style of a report, every sentence can be correct, and it still won't work.\n\n**Zarina:** And Organisation?\n\n**Ms. Lee:** Here's what I notice: weak writers link with numbers — firstly, secondly, thirdly. Strong writers link with meaning — by contrast, as a result, that said. The reader should feel led through an argument, not marched through a list.\n\n**Zarina:** Language is the one everyone worries about. Do you need lots of complex grammar?\n\n**Ms. Lee:** You need range, yes. But I can always tell when someone has memorized advanced structures and is forcing them in. \"Not only did I wake up, but also I had breakfast.\" Please, no. One natural inversion is worth more than five decorative ones. And precise vocabulary beats long words. \"Consumption fell\" is better than \"the amount of things which people were consuming became less.\"\n\n**Zarina:** What about clichés?\n\n**Ms. Lee:** Ah. If I never read \"In today's modern world\" again, I'll be a happy woman. Or \"At the end of the day\". They're padding. They tell me the writer is filling space. Start with something specific instead — a fact, a question, a short, confident statement.\n\n**Zarina:** Word count. Is it true you lose marks for writing too much?\n\n**Ms. Lee:** Not automatically. But if you write four hundred words, you've probably included things that aren't relevant, or you've run out of time to check. Aim for the range and use the time to proofread.\n\n**Zarina:** Final tip?\n\n**Ms. Lee:** Practice planning, not just writing. Five minutes of planning saves fifteen minutes of confused writing. Students who plan write shorter paragraphs, clearer conclusions and — honestly — better English, because they're not trying to think and write at the same time.\n\n**Zarina:** Thank you, Ms. Lee. Now go and have a coffee.\n\n**Ms. Lee:** I already am.",
    ),
    quiz("Listen and choose.", [
      { q: "On which scale do candidates lose the most marks, according to Ms. Lee?", options: ["*Content", "Language", "Organisation"] },
      { q: "What is her first tip?", options: ["*Underline every instruction and check your essay against them.", "Learn advanced grammar by heart.", "Write as much as possible."] },
      { q: "What does Communicative Achievement mean in practice?", options: ["*writing in the right way for the real reader", "using difficult words", "writing without mistakes"] },
      { q: "What does she say about advanced grammar?", options: ["*One natural inversion is worth more than five forced ones.", "Use as much as possible.", "Avoid it completely."] },
      { q: "Why does she recommend practicing planning?", options: ["*It leads to clearer paragraphs and better English.", "Examiners mark the plan.", "It makes the essay longer."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Ms. Lee has read more than twenty thousand exam essays.", true],
      ["Each scale is marked from zero to ten.", false],
      ["A proposal for a busy manager should include headings and clear recommendations.", true],
      ["Strong writers mainly link ideas with “firstly, secondly, thirdly”.", false],
      ["Writing too many words automatically loses marks.", false],
      ["Ms. Lee recommends five minutes of planning.", true],
    ]),
    gaps(
      "Complete the phrases from the podcast.",
      "1. Did you do everything the [task] asked?\n2. Read the task twice and [underline] every instruction.\n3. Weak writers link with numbers; strong writers link with [meaning].\n4. One natural inversion is worth more than five [decorative] ones.\n5. They're [padding]. They tell me the writer is filling space.\n6. Five minutes of [planning] saves fifteen minutes of confused writing.",
    ),
    text("Talk about the listening.", "- What are the four scales for C1 writing?\n- Where do candidates lose most marks? Why?\n- What's Ms. Lee's tip number one? Will you use it?"),
    suggested("**Answers:** *Content, Communicative Achievement, Organisation, Language — each 0–5. Content — good students write beautiful essays that don't answer the question (three methods instead of two, forgetting \"which is more effective\"). Read the task twice and underline every instruction, then check your essay against it.*"),
  ]),

  section("Workshop: Make it better", [
    text(
      "Rewrite Essay A 🛠️",
      "Work with your teacher. Take **Essay A** and turn it into a 4–5 band essay:\n\n1. **Cut** one method — choose two.\n2. **Rewrite the introduction:** paraphrase the topic, no clichés, end with the question you'll answer.\n3. **Develop** each method: point → reason → example → counterpoint.\n4. **Replace** every *also* and *firstly / secondly* with linking by meaning.\n5. **Write a conclusion** that says which method is more effective — and why.\n6. **Check** against the four scales.",
    ),
    suggested("**Sample rewrite (introduction):** *Encouraging people to lead healthier lives is a challenge for any government. This essay considers whether financial incentives or better public facilities would have the greater impact.*\n\n**Sample body sentence:** *Few would dispute that taxes on sugary drinks reduce consumption. By contrast, free sports facilities reward healthy choices rather than punishing unhealthy ones.*\n\n**Your role:** check the four criteria and suggest one more C1 structure."),
    tip("Do it on the board or in a shared document, paragraph by paragraph. Let the student write first, then improve together. Celebrate one excellent sentence per paragraph. Time limit: 25 minutes — exam conditions matter."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Support a claim with evidence: ___.", options: ["*substantiate", "paraphrase", "elaborate"] },
      { q: "Extra words that add length but no meaning: ___.", options: ["*padding", "a thesis", "a signpost"] },
      { q: "In Part 1, the essay discusses ___ of the three points.", options: ["*two", "one", "all three"] },
      { q: "“Communicative Achievement” is about…", options: ["*the right effect on the real reader", "the number of words", "spelling"] },
    ]),
    box(
      "Phrase of the day: write for a real reader",
      "✍️ Ms. Lee's secret: imagine who will read it — a busy manager, a teacher, a magazine reader — and write for them.\n\n*Who is the real reader of the next text you'll write in English?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- recognize the five C1 Advanced text types in seconds ✉️📊💡⭐📝\n- compare two essays and see exactly what makes one a top score 🔍\n- upgrade your own writing: plan, paragraphs, register, strong phrases ✍️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      write(
        "Writing Part 1 (essay): your class has discussed how cities could reduce traffic. Notes: higher parking fees · better public transport · cycle lanes. Write an essay discussing TWO of the methods, explaining which is more effective (220–260 words). Time yourself: 45 minutes.",
        220,
        { read: "*Checklist:* two methods only · paraphrased introduction · point → reason → example → counterpoint · linking by meaning · a clear, substantiated conclusion · no clichés · check the four scales." },
      ),
      gaps(
        "Upgrade the phrases. Complete with one word.",
        "1. Everybody knows → Few would [dispute] that…\n2. I think → It could be [argued] that…\n3. Also → [Furthermore] / In addition\n4. But → That [said], …\n5. In conclusion, all are good → On [balance], I would argue that…\n6. Because of this → As a [result], …",
      ),
    ],
    "Homework: Essay",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["coherent", "clear and logical"],
        ["cohesive", "well connected"],
        ["concise", "clear, in few words"],
        ["elaborate on", "explain in more detail"],
        ["signpost", "show where the text is going"],
        ["tone down", "make language less extreme"],
      ]),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      write(
        "Writing Part 2: choose ONE (220–260 words). A) a proposal for your school or company director on improving a space used by students or staff; B) a review of an app that helped you learn something; C) a report for a city council on how young people spend their free time; D) a formal letter to a museum suggesting a new exhibition.",
        220,
        { read: "*Remember:* the real reader · the right register · headings for proposals and reports · a recommendation at the end of a review." },
      ),
      sort("Which text type? Sort the phrases. 🧩", {
        "💡 proposal / 📊 report": ["The aim of this proposal is to…", "It was found that…", "I would recommend that…", "In light of the above, …"],
        "⭐ review / ✉️ letter": ["What sets it apart is…", "Where it falls short is…", "I am writing with regard to…", "I look forward to hearing from you."],
      }),
    ],
    "Homework: Part 2",
  ),
]);
