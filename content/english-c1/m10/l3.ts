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
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 10.3 The quiet leaders — skills lesson: no new grammar; review of the passive at C1 (10.1) and causatives (10.2). V: quiet influence (an introvert, soft-spoken, low-key, assertive, humility, unflappable, influential, steer, rally behind, behind the scenes, command respect, shun the limelight) + word building (lead, decide, authority, humble, influence, assert). S: "Who can be called a real leader?" Main format: true / false (quiet leaders) + a long reading (Zarina on quiet leadership, ~800 words) + BBC Ideas video in class + a long listening (Saule tells Madina about her late husband, a school director, ~3:30) + BBC Ideas video at home.
// Facts checked: Rosa Parks was arrested on 1 December 1955 in Montgomery, Alabama, for refusing to give up her bus seat; the bus boycott that followed lasted 381 days; she was often described as quiet and soft-spoken, and was already an experienced activist (secretary of the local NAACP branch). Grant, Gino & Hofmann (2011): in a pizza chain, stores with extraverted managers did better when employees were passive, but worse when employees were proactive; in a lab study, teams of proactive members folded more T-shirts under a less extraverted leader. Jim Collins, "Good to Great" (2001): "Level 5" leaders combine personal humility with intense professional will (e.g. Darwin Smith of Kimberly-Clark).
// Vocabulary checked against A1–B2 and C1 modules 1–10.2: no repeats ("self-effacing", "unassuming", "charisma" avoided — used before).
// Warm-up format: true / false (quiet leaders) — after a quiz in 10.2. Characters: Zarina (podcaster — the article), Saule and Madina (grandmother and granddaughter); Saule's late husband Bolat, a school director (new detail).
export default lesson("c1-10.3", "The quiet leaders", () => [
  section("Warm-up: Loud or quiet?", [
    box(
      "Today you will…",
      "- discover why some of the most influential people in history were quiet 🤫\n- read and listen about leaders who never shouted 📖🎧\n- decide who can really be called a leader — and build words from *lead, decide, humble* 🧱",
    ),
    trueFalse(
      "Quiet leaders: true or false? 🤫",
      [
        ["Rosa Parks, whose arrest started the Montgomery bus boycott, was often described as quiet and soft-spoken.", true],
        ["The Montgomery bus boycott lasted about a week.", false],
        ["Rosa Parks had no experience of activism before her arrest.", false],
        ["A study found that teams of proactive people sometimes did better with a quieter leader.", true],
        ["The business writer Jim Collins found that the best long-term leaders combined humility with strong will.", true],
      ],
    ),
    text(
      "Talk to your teacher.",
      "- Which answer surprised you? Why do we often imagine leaders as loud and confident?\n- Think of a quiet person who influenced you. What did they do?\n- Are you more of an introvert or an extrovert? Does it change in English?",
    ),
    suggested("**Sample answers:**\n- *That introverts can be just as effective leaders — we imagine leaders as loud from films.*\n- *My grandfather — he never shouted, but everyone listened.*\n- *An introvert — in English, even more so.*"),
    tip("The boycott lasted 381 days. Parks had been secretary of the local NAACP branch for years — her refusal was a quiet act, but not an accident. Use this to start the theme: quiet doesn't mean passive."),
  ]),

  section("Vocabulary: Quiet influence", [
    words("Quiet leadership", [
      ["an introvert", "🔋 a person who gets energy from being alone or with a few people", "As an introvert, she prepares carefully before big meetings."],
      ["soft-spoken", "🤫 speaking in a quiet, gentle voice"],
      ["low-key", "🎚️ quiet and not trying to attract attention"],
      ["assertive", "🗣️ confident and direct in saying what you want"],
      ["humility", "🙇 not thinking you're better than others"],
      ["unflappable", "🧊 always calm, even in a crisis"],
      ["influential", "🌊 having a strong effect on people or events"],
      ["steer", "🧭 guide something or someone in a direction"],
      ["rally behind", "📣 come together to support a person or idea"],
      ["behind the scenes", "🎭 secretly or without being seen by the public"],
      ["command respect", "🏅 make people respect you naturally"],
      ["shun the limelight", "🔦 avoid public attention"],
    ]),
    match("Match the descriptions and the words.", [
      ["“The plane lost an engine, and the captain didn't even raise her voice.”", "unflappable"],
      ["“He never gives interviews or goes to award ceremonies.”", "shun the limelight"],
      ["“She doesn't shout, but when she speaks, everyone listens.”", "command respect"],
      ["“The whole village supported the teacher when she was criticized.”", "rally behind"],
      ["“The real work was done by people the public never saw.”", "behind the scenes"],
      ["“He says clearly what he needs, without being rude.”", "assertive"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Being quiet isn't the same as being shy: many [introverts] are excellent speakers.\n2. Her [humility] was surprising for someone so successful.\n3. The meeting was [low-key]: no speeches, no photos.\n4. He was a [soft-spoken] man who rarely raised his voice.\n5. She gently [steered] the conversation back to the main topic.\n6. Her book was hugely [influential] — it changed how schools teach reading.",
    ),
    quiz("Collocations. Choose the word that fits.", [
      { q: "She ___ the company through the crisis.", options: ["*steered", "drove up", "walked"] },
      { q: "The staff ___ behind their manager when she was criticized.", options: ["*rallied", "rolled", "ran"] },
      { q: "A good captain remains ___ when things go wrong.", options: ["*unflappable", "unflattering", "unfailing"] },
      { q: "He has a quiet authority that ___ respect.", options: ["*commands", "orders", "demands up"] },
    ]),
    tip("Pronunciation: *INtrovert, asSERtive, huMILity, unFLAPpable, influENtial*. Collocations: *deeply influential, remain unflappable, a low-key wedding, work behind the scenes, steer a company through a crisis*."),
  ]),

  section("Reading: The case for quiet leaders", [
    tip("A long text (~800 words). First reading — 7 minutes: *What can quiet leaders do better than loud ones, according to Zarina?* Then the tasks. Ask the student to find three passive and two causative structures."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Zarina says she used to believe that good leaders had to be loud.", true],
        ["Rosa Parks's refusal was a completely spontaneous act by someone with no experience.", false],
        ["In the pizza study, extraverted managers always got the best results.", false],
        ["Quieter leaders seemed to do better when their teams were full of ideas.", true],
        ["Collins's best leaders were usually famous celebrities.", false],
        ["Zarina thinks quiet leaders can also make mistakes.", true],
      ],
      {
        read: [
          "## 🤫 The case for quiet leaders",
          "*by Zarina, podcaster*",
          "For years, I assumed that leaders were born loud. The people I saw in charge — at school, at work, on television — seemed to share the same qualities: they spoke first, spoke longest and never looked unsure. When I started my podcast, I tried to copy them. I filled every silence. I had guests interrupted when they paused too long. It took a listener's email to make me realize that the best moments in my episodes were the ones where I said almost nothing.",
          "That email sent me looking for quiet leaders, and they were everywhere once I started looking. The most famous may be Rosa Parks. On 1 December 1955, in Montgomery, Alabama, she was arrested for refusing to give up her seat on a bus to a white passenger. She was often described as quiet, soft-spoken and polite. But it would be wrong to see her as a shy woman who simply happened to be tired that day. Parks had been working behind the scenes for years as secretary of the local branch of the civil rights organization NAACP. Her refusal was low-key, but it was not an accident. The community rallied behind her, and the bus boycott that followed lasted 381 days.",
          "What interests me about stories like this is that quiet people are rarely seen as leaders until afterwards. Research suggests the problem lies partly with us. In many studies, people who talk more in a group are judged to be more competent, even when what they say is no better. Confidence is easily mistaken for ability. As a result, extroverts are more often chosen for leadership roles — but are they actually better at them?",
          "A study published in 2011 by the psychologists Adam Grant, Francesca Gino and David Hofmann offers an interesting answer: it depends on the team. They looked first at a chain of pizza restaurants. When employees were fairly passive, stores run by extraverted managers made more money. But when employees were proactive — full of suggestions and keen to change things — the stores with extraverted managers actually did worse. The researchers then tested the idea in a lab, where small teams were asked to fold T-shirts. When some team members suggested a faster method, quieter leaders were more likely to listen and let them try it. Their teams folded more shirts. More assertive leaders, it seems, were likely to feel threatened by new ideas and ignored them.",
          "The business writer Jim Collins came to a similar conclusion from a different direction. In his book *Good to Great*, published in 2001, his team studied companies that had moved from average results to outstanding ones and stayed there for at least fifteen years. To their surprise, the leaders of these companies were not the celebrity bosses who appeared on magazine covers. They combined deep personal humility with what Collins called intense professional will. One of them, Darwin Smith of the paper company Kimberly-Clark, was described as shy and awkward. He shunned the limelight completely. Yet he steered the company through some very bold decisions, including selling its traditional paper mills.",
          "None of this means that quiet people are automatically good leaders. Introverts can be indecisive, distant or so careful that opportunities are missed. Some situations really do need a loud voice: a fire, a crisis, a team that has lost all its energy. The point is not that we should replace loud leaders with quiet ones, but that we should stop treating volume as evidence of quality.",
          "So what do quiet leaders do well? From the research and from my own interviews, three things stand out. First, they listen — not as a technique, but because they're genuinely curious. People feel heard, and so they share ideas earlier. Second, they tend to give credit away. When things go well, they praise the team; when things go badly, they take responsibility. That is what Collins meant by humility, and it commands respect in a way that self-promotion never does. Third, they are often unflappable. Because they don't need to perform confidence, they're less likely to panic in public.",
          "I've had several quiet leaders on my podcast this year: a hospital manager, a conductor, a teenager who organized a recycling system for her whole district. None of them would describe themselves as influential. All of them had people do extraordinary things — mostly by asking good questions and then getting out of the way.",
          "As for me, I now let silences last a little longer. My guests fill them with better answers than any question I could have asked. 🎙️",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What made Zarina change her style?", options: ["*a listener's email", "a bad review", "a book by Collins"] },
      { q: "Why does Zarina say Rosa Parks's refusal was “not an accident”?", options: ["*She had been working for civil rights for years.", "She had planned to be arrested that day with friends.", "She was too tired to stand."] },
      { q: "What did Grant, Gino and Hofmann find?", options: ["*Quieter leaders did better with proactive teams.", "Extraverted leaders were always better.", "Teams didn't need leaders."] },
      { q: "Which of these is NOT one of the three things quiet leaders do well?", options: ["*They avoid all difficult decisions.", "They listen.", "They give credit to the team."] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. able to do something well: [competent]\n2. taking action and suggesting ideas yourself: [proactive]\n3. extremely good, excellent: [outstanding]\n4. unable to make decisions quickly: [indecisive]\n5. praise someone for what they did (two words): give [credit]\n6. telling everyone how good you are: [self-promotion]",
    ),
    text("Talk about the text.", "- What made Zarina rethink her idea of leadership?\n- What can quiet leaders do that loud ones can't?\n- In your experience, are quiet people overlooked for leadership? What could change that?"),
    suggested("**Sample answers:**\n- *A listener's email — the best moments in her episodes were when she said almost nothing.*\n- *Listen, notice what's unsaid and let others shine.*\n- *Yes — interviews and meetings reward talking; written input and structured turns would help.*"),
  ]),

  section("Word building: Lead, decide, humble", [
    sort("Sort the words: person, quality / idea, or adjective? 🧩", {
      "👤 a person": ["a leader", "an authority", "an influencer", "a decision-maker"],
      "💡 a quality or idea": ["leadership", "humility", "assertiveness", "decisiveness"],
      "🎨 an adjective": ["misleading", "authoritarian", "influential", "indecisive"],
    }),
    gaps(
      "Complete with the correct form of the word in brackets.",
      "1. Good [leadership] is about people, not titles. (lead)\n2. The advertisement was [misleading]: the price didn't include tax. (lead)\n3. A crisis needs a [decisive] leader. (decide)\n4. She spoke with great [humility] about her success. (humble)\n5. The general ran the country in an [authoritarian] way: no dissent was allowed. (authority)\n6. Learning to say no is part of [assertiveness] training. (assert)\n7. Her parents were very [influential] in her choice of career. (influence)\n8. He's so [indecisive] that it takes him an hour to choose a coffee. (decide)",
    ),
    quiz("Choose the correct word.", [
      { q: "a ___ source of information (reliable, respected)", options: ["*an authoritative", "an authoritarian", "an authorized"] },
      { q: "a ___ regime (controlling people strictly)", options: ["*an authoritarian", "an authoritative", "an authoring"] },
      { q: "She was ___ by the success: she stayed exactly the same.", options: ["*humbled", "humiliated", "humble"] },
      { q: "He felt ___ when the boss shouted at him in front of everyone.", options: ["*humiliated", "humbled", "humble"] },
    ]),
    tip("Watch the false friends: *authoritative* (respected, reliable) vs *authoritarian* (strict, controlling); *humbled* (made modest, often positive) vs *humiliated* (made to feel ashamed). These pairs are common in C1 Use of English Part 3."),
  ]),

  section("Video: The power of quiet leadership", [
    video("Watch: BBC Ideas — The power of quiet leadership (~3.5 minutes).", "cdvjGh4S9DA"),
    text(
      "After the video: talk about it.",
      "- What is the main argument of the video? Do you agree?\n- Which idea from the video connects to Zarina's article?\n- Can loud and quiet people lead well together? How?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Quiet leaders listen more, so proactive teams perform better under them.*\n- *Darwin Smith — humble but determined, like the leaders in Zarina's article.*\n- *Yes — one inspires, the other listens and plans.*"),
    tip("The video is short — watch it twice: first for the main idea, then for two examples or arguments. Ask the student to summarize it in 30 seconds using the passive: *It is argued that… Quiet leaders are said to…*"),
  ]),

  section("Listening: Grandpa Bolat", [
    tip("A long listening — about 3 minutes 30 seconds. Madina is recording family stories for an archive. She asks her grandmother Saule about her late husband, Bolat, who was the director of a school in Talgar for many years. First listen: *What kind of leader was Bolat?* Second listen: the tasks."),
    ...listening(
      "Listen to Saule telling Madina about her husband.",
      "**Madina:** OK, it's recording. Grandma, tell me about Grandpa. Not the family story — the school.\n\n**Saule:** The school. Well, he was made director in 1988, when he was only thirty-six. Everyone was surprised. He wasn't the most experienced teacher, and he certainly wasn't the loudest.\n\n**Madina:** So why was he chosen?\n\n**Saule:** It's said that the old director recommended him because he was the only teacher who never complained in meetings. He listened. Then, afterwards, he quietly fixed whatever everyone had been complaining about.\n\n**Madina:** That sounds like him.\n\n**Saule:** In his first meeting as director, he didn't make a speech. He asked each teacher one question: \"What would you change if this were your school?\" Then he wrote down every answer in a little green notebook. Some of the older teachers laughed at him. A year later, half of their ideas had been done.\n\n**Madina:** What kind of ideas?\n\n**Saule:** Small things, mostly. The chemistry teacher wanted a proper lab, so he had the old storeroom turned into one. The parents did the work on Saturdays. He got them to bring paint, wood, even a sink from somebody's dacha. He worked with them, in old clothes. People rally behind someone who carries the wood himself.\n\n**Madina:** And the nineties? Mum says those years were terrible.\n\n**Saule:** They were. For months, teachers weren't paid at all. Some left to sell things at the bazaar. I don't blame them. Bolat couldn't pay them either, but he went to every farmer in the district and got them to bring food to the school. Potatoes, milk, apples. Every Friday, each teacher was given a bag of food. He never told anyone how he arranged it. I only found out years later.\n\n**Madina:** Did he ever lose his temper?\n\n**Saule:** Once, that I know of. A boy was being bullied, and a teacher said it was \"just boys being boys\". Bolat didn't shout. He spoke very, very quietly. That was worse. The teacher apologized to the boy's family the next morning.\n\n**Madina:** Was he offered other jobs?\n\n**Saule:** Several. In 1999 he was offered a position at the ministry in the capital. More money, a car, an office. He turned it down.\n\n**Madina:** Why?\n\n**Saule:** He said, \"In an office, I'd be making decisions about children I'd never meet.\" He didn't like the limelight. When the newspaper wanted to write about the school, he had them interview the teachers instead. There's a photo somewhere — twelve teachers, smiling, and him at the very edge, half cut off.\n\n**Madina:** I've seen it! I never knew that was why.\n\n**Saule:** He wasn't perfect, you know. He was terribly slow to decide some things. It took him two years to agree to a school website. And he was stubborn — the most stubborn quiet man I've ever met. Once he believed something was right, nothing could move him.\n\n**Madina:** Grandma, what do you think made people respect him?\n\n**Saule:** He remembered everything about people. Names, children, illnesses. And he never took credit. If something went well, it was \"the teachers did it\". If something went wrong, it was \"I should have seen it\".\n\n**Madina:** At the funeral, there were so many people I didn't know.\n\n**Saule:** Former students. Hundreds. One of them flew from Germany. He told me Bolat once had him stay after class — not to punish him, but to ask why he looked so sad. Nobody had asked him that before. He said that one question changed his life.\n\n**Madina:** I think that's the end of the recording.\n\n**Saule:** Turn it off, then. And put the kettle on. Talking about him makes me thirsty.",
    ),
    quiz("Listen and choose.", [
      { q: "Why was Bolat recommended as director, according to the story?", options: ["*He listened and quietly fixed problems.", "He was the most experienced teacher.", "He gave the best speeches."] },
      { q: "What did he do in his first meeting as director?", options: ["*He asked each teacher what they would change.", "He made a long speech.", "He changed the timetable."] },
      { q: "How did he help teachers in the 1990s?", options: ["*He got local farmers to bring food for them.", "He paid them from his own salary.", "He found them jobs at the bazaar."] },
      { q: "Why did he turn down the job at the ministry?", options: ["*He wanted to stay close to the children he made decisions about.", "The salary was too low.", "He didn't want to move to the capital with Saule."] },
      { q: "What does Saule say was one of his weaknesses?", options: ["*He was slow to decide some things.", "He shouted a lot.", "He forgot people's names."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Bolat became director when he was thirty-six.", true],
      ["Parents helped turn the storeroom into a chemistry lab.", true],
      ["Saule knew from the start how Bolat got the food.", false],
      ["When a boy was being bullied, Bolat shouted at the teacher.", false],
      ["Bolat had journalists interview the teachers instead of him.", true],
      ["A former student flew from Germany for the funeral.", true],
    ]),
    gaps(
      "Complete the phrases from the recording.",
      "1. He was [made] director in 1988.\n2. It's [said] that the old director recommended him.\n3. He had the old storeroom [turned] into a lab.\n4. Each teacher was [given] a bag of food.\n5. In 1999, he was [offered] a position at the ministry.\n6. He had them [interview] the teachers instead.",
    ),
    text("Talk about the listening.", "- Why was Bolat chosen as director?\n- What did he do at his first meeting? What happened a year later?\n- Do you know a quiet leader like Bolat?"),
    suggested("**Answers:** *He never complained in meetings — he listened and then quietly fixed problems. He asked each teacher what they would change and wrote it in a green notebook; a year later half the ideas were done — e.g. a storeroom turned into a chemistry lab with parents' help.*\n\n**Sample opinion:** *Yes — my first coach never shouted, but everyone respected him.*"),
  ]),

  section("Let's talk: Who is a real leader?", [
    text(
      "Discuss and decide 🗣️",
      "1. **Who can be called a real leader?** Give your own definition in one sentence. Then defend it.\n2. Rank these leaders from 1 to 5 and explain your order: Rosa Parks, Darwin Smith, Grandpa Bolat, Ruslan (10.2), a famous loud leader of your choice.\n3. Is leadership a talent you're born with, or a skill you can learn?\n4. What can extroverts learn from introverts — and the other way round?\n5. Tell a story about a quiet person who influenced you.\n\nUse: *X is often said to… · It could be argued that… · He had people… · She got everyone to… · What commands respect is… · Behind the scenes, …*",
    ),
    suggested("**Sample answers:**\n1. *A real leader is someone people choose to follow, not someone they have to obey.*\n2. *1 — Rosa Parks (one quiet act changed history), 2 — Grandpa Bolat, 3 — Ruslan, 4 — Darwin Smith, 5 — the loud leader.*\n3. *Mostly learned — through experience and mistakes.*\n\n**Your role:** challenge the ranking: *Why is Rosa Parks above Ruslan?*"),
    tip("Aim for 2–3 minutes of connected speech per question (Speaking Part 4 style). Push the student to give examples from the reading and listening, and to disagree with you. In a group: each student argues for one leader in the ranking, then the group agrees on a final order."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Always calm, even in a crisis: ___.", options: ["*unflappable", "assertive", "influential"] },
      { q: "Avoid public attention: shun the ___.", options: ["*limelight", "spotlight team", "headlight"] },
      { q: "Strict, allowing no dissent: ___.", options: ["*authoritarian", "authoritative", "authorized"] },
      { q: "Bolat had the parents ___ the lab.", options: ["*build", "to build", "built"] },
    ]),
    box(
      "Phrase of the day: one good question",
      "❓ Bolat changed a student's life by asking one question: *Why do you look so sad?* Quiet leaders often lead with questions, not answers.\n\n*What question would you like someone to ask you?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- discover why some of the most influential people in history were quiet 🤫\n- read and listen about leaders who never shouted 📖🎧\n- decide who can really be called a leader — and build words from *lead, decide, humble* 🧱\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Ideas — The quiet power of introverts (~4 minutes).", "o1Y4Z0oh1GE"),
      choose(
        "Module 10 review: choose the correct option.",
        "1. Rosa Parks is said [*to have been/to be/having been] an experienced activist before 1955.\n2. It [*was felt/felt/was feeling] that the director was too quiet.\n3. Bolat had the parents [*paint/to paint/painting] the walls.\n4. He got the farmers [*to bring/bring/bringing] food.\n5. [*Having been offered/Having offered/Having been offer] a job in the capital, he refused it.\n6. Quiet leaders are thought [*to listen/listening/to listening] more carefully.",
      ),
      gaps(
        "Word building. Complete with the correct form of the word in brackets.",
        "1. Her [leadership] style is calm and low-key. (lead)\n2. Being [indecisive] in a crisis is dangerous. (decide)\n3. He accepted the prize with real [humility]. (humble)\n4. An [authoritative] report was published by the university. (authority)\n5. Learn to be [assertive] without being rude. (assert)\n6. She is one of the most [influential] writers of her generation. (influence)",
      ),
    ],
    "Homework: Language",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["soft-spoken", "speaking in a quiet, gentle voice"],
        ["low-key", "not trying to attract attention"],
        ["steer", "guide in a direction"],
        ["rally behind", "come together to support"],
        ["command respect", "make people respect you naturally"],
        ["behind the scenes", "without being seen by the public"],
      ]),
      write(
        "Write an essay (220–260 words): “Quiet people make better leaders.” Discuss both sides, give examples (from the lesson or your own life) and state your own opinion clearly in the conclusion.",
        220,
        { read: "*Useful:* It is often assumed that… · Research suggests that… · On the other hand, … · A striking example is… · It could be argued that… · All things considered, …" },
      ),
      record("Record a 1–2 minute story about a quiet person who influenced you — a teacher, a relative, a coach. What did they have you do? What did they say? 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
