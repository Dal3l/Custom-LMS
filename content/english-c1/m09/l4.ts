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

// 9.4 Practical: The tough interview — functional language for difficult questions: buying time, clarifying, talking about weaknesses honestly, giving evidence (STAR), handling a gap or a failure, asking questions back. Role play "a tough interview". Main format: good answer or red flag? (sort) + Asel's column (~760 words) + a long listening (Daniyar's tough interview in Seoul, ~3:10) + role play; BBC Learning English video at home.
// Facts checked: Laszlo Bock, then head of people operations at Google, told The New York Times in 2013 that brainteaser interview questions were "a complete waste of time"; Schmidt & Hunter (1998), a large review of research — structured interviews (the same planned questions for every candidate) predict job performance better than unstructured ones; the STAR method (Situation, Task, Action, Result) for answering behavioral questions.
// Vocabulary checked against A1–B2 and C1 modules 1–9.3: no repeats.
// Warm-up format: sort (good answer or red flag?) — after true / false in 9.3. Characters: Asel (she has hired many bakers — the column), Daniyar (interview for a full-time job in Seoul), an interviewer.
export default lesson("c1-9.4", "Practical: The tough interview", () => [
  section("Warm-up: Good answer or red flag?", [
    box(
      "Today you will…",
      "- find out what interviewers really listen for 👂\n- buy time, admit weaknesses honestly and turn tricky questions around: *That's a good question — let me think…* 🎯\n- survive a tough interview — with your teacher as the toughest interviewer 😈",
    ),
    sort("The question is: “Tell me about a weakness.” Good answer or red flag? Sort. 🧩", {
      "👍 good answer": [
        "“I used to avoid public speaking, so I joined a debate club.”",
        "“I sometimes take on too much, so now I plan my week every Monday.”",
        "“My Excel skills were weak, so I took an online course last spring.”",
        "“I find it hard to say no — I'm learning to agree priorities with my manager.”",
        "“I get impatient with long meetings, so I prepare clear agendas.”",
      ],
      "🚩 red flag": [
        "“I don't really have any weaknesses.”",
        "“I'm a perfectionist. I just work too hard.”",
        "“I hate working in teams.”",
        "“My last boss was the problem, not me.”",
        "“I'm always late, but that's just who I am.”",
      ],
    }),
    text(
      "Talk to your teacher.",
      "- What's the toughest question you've ever been asked — in an interview, an exam, or by your family?\n- How do you usually react when you don't know the answer?\n- Should candidates always be completely honest in interviews? Where's the line?",
    ),
    suggested("**Sample answers:**\n- *\"Why should we hire you rather than someone with more experience?\"*\n- *I buy time — \"That's a good question, let me think.\"*\n- *Honest, yes — but you can choose what to emphasize.*"),
    tip("“I'm a perfectionist” is a famous red flag — interviewers hear it so often that it sounds rehearsed and evasive. Good answers name a real weakness and show what the candidate is doing about it."),
  ]),

  section("Vocabulary: Interviews", [
    words("Tough interviews", [
      ["put someone on the spot", "🎯 force someone to answer a difficult question immediately", "The question about salary really put me on the spot."],
      ["a curveball", "⚾ an unexpected, difficult question"],
      ["a trick question", "🪤 a question designed to catch you out"],
      ["think on your feet", "🦶 react quickly and well without preparation"],
      ["stall for time", "⏳ delay answering to give yourself time to think"],
      ["compose yourself", "🧘 become calm again after being upset or surprised"],
      ["evasive", "🫥 avoiding giving a direct answer"],
      ["sell yourself", "💼 present your strengths persuasively"],
      ["a red flag", "🚩 a sign of a possible problem"],
      ["transferable skills", "🔁 skills that are useful in many different jobs"],
      ["overqualified", "🎓 having more education or experience than a job needs"],
      ["a gap in your résumé", "🕳️ a period when you weren't working or studying"],
    ]),
    match("Match the situations and the phrases.", [
      ["“Why should we hire you instead of the other twenty candidates?” — asked suddenly.", "put someone on the spot"],
      ["“How many tennis balls fit in this room?”", "a curveball"],
      ["“You have a PhD, and this is a junior job. Why?”", "overqualified"],
      ["“From 2022 to 2023 I wasn't working — I was caring for my father.”", "a gap in your résumé"],
      ["“Negotiation, teamwork and writing — useful anywhere.”", "transferable skills"],
      ["“He answered every question with another question.”", "evasive"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. A good interviewer can tell when you're trying to stall for [time].\n2. Take a breath and [compose] yourself before you answer.\n3. Teachers have to think on their [feet] every day.\n4. Don't be shy — this is your chance to [sell] yourself.\n5. Criticizing your last employer is a big red [flag].\n6. “Is your glass half full or half empty?” sounds like a [trick] question.",
    ),

    quiz("Collocations. Choose the word that fits.", [
      { q: "Don't panic — just ___ yourself and answer slowly.", options: ["*compose", "compare", "complete"] },
      { q: "The question caught me ___ guard.", options: ["*off", "out", "under"] },
      { q: "She ___ a difficult question very well.", options: ["*fielded", "fished", "fixed"] },
      { q: "He gave a ___ answer that said nothing at all.", options: ["*vague", "vivid", "vast"] },
    ]),
  ]),

  section("Reading: What I listen for", [
    tip("A column (~760 words). First reading — 6 minutes: *What does Asel value most in a candidate?* Then the tasks."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Asel learned to interview people at the bank.", true],
        ["Asel thinks brainteaser questions are very useful.", false],
        ["A Google manager once described brainteasers as a waste of time.", true],
        ["Asel asks every candidate for the same job the same core questions.", true],
        ["Asel never hires anyone with a gap in their résumé.", false],
        ["Asel is impressed when candidates ask her questions.", true],
      ],
      {
        read: [
          "## 👂 What I listen for",
          "*by Asel, owner of Asel's Bakery*",
          "Before I opened my bakeries, I spent eight years at a bank, and part of my job was interviewing people. Since then, I've interviewed dozens of bakers, cashiers and managers. I've also, I should admit, given some terrible interviews myself. So here is what I've learned from both sides of the table.",
          "First, the trick questions. At the bank, a few managers loved them: \"How many windows are there in Almaty?\" \"If you were an animal, which would you be?\" The idea was to see how candidates think on their feet. I was never convinced, and it turns out I wasn't alone. In 2013, Laszlo Bock, who was then in charge of hiring at Google, told *The New York Times* that the company's famous brainteasers were \"a complete waste of time\". They mainly made the interviewer feel clever. I stopped using them long ago.",
          "What I use instead is structure. For every job, I prepare the same core questions for every candidate, and I write down the answers. It sounds boring, but research supports it: a large review of studies by Frank Schmidt and John Hunter, published in 1998, found that structured interviews predict how well people will actually do the job far better than relaxed, unplanned conversations. Unplanned interviews mostly measure whether the interviewer liked you.",
          "My favorite questions are about real past situations. \"Tell me about a time when an order went wrong.\" \"Describe a moment when you disagreed with a colleague.\" The best answers follow a simple shape, sometimes called STAR: the situation, the task, the action you took, and the result. I don't need a perfect story. I need a real one. When someone says, \"Well, I would probably…\", I gently ask again: \"But what did you actually do?\"",
          "Then there's the question everyone fears: weaknesses. I've heard \"I'm a perfectionist\" so many times that I could print it on our cake boxes. It's evasive, and it tells me nothing. What I'm listening for is honesty plus progress: a real weakness, and what you're doing about it. One of my best managers told me, \"I find it hard to give negative feedback, so I've started writing down what I want to say before difficult conversations.\" I hired her on the spot.",
          "Gaps in a résumé don't frighten me either. People take time off to care for parents, raise children, recover from illness or simply rethink their lives. What matters is how you talk about it. \"I was caring for my father, and I learned to organize everything — doctors, money, medicines — under pressure\" is a strong answer. Trying to hide the gap is a red flag. Explaining it calmly is not.",
          "Some questions will still put you on the spot. That's fine. It's perfectly acceptable to stall for time — politely. \"That's a good question; let me think for a moment\" is far better than rushing into an answer you'll regret. If you don't understand the question, ask: \"Do you mean in my last job, or in general?\" Interviewers don't expect instant perfection. They do notice panic.",
          "Finally, ask me something. At the end of almost every interview, I say, \"Do you have any questions for me?\" The candidates who say \"No, I think everything's clear\" are usually polite and forgettable. The ones I remember ask things like, \"What would success look like in the first three months?\" or \"What's the hardest part of working here in December?\" Those questions tell me they're already imagining themselves in the job.",
          "I also try to remember what it feels like on the other side. Years ago, at my own interview for the bank, I was asked why I had left a well-paid job after only a year. I froze, then said something vague about \"new challenges\". It was evasive, and the interviewer knew it. The honest answer — that I had been bored and wanted to learn more about money — would have been far better.",
          "Sometimes, of course, the candidate isn't right for the role — perhaps they're overqualified, or they want something the job can't offer. A good interview makes that clear for both sides, and that's a success too. An interview isn't an exam with one right answer. It's two people trying to find out whether they'd work well together.",
          "And if you're nervous, remember: so is the person across the table, more often than you think. I still get butterflies before interviewing someone. Then the candidate walks in, I offer them a croissant, and we both relax. 🥐",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why did Asel stop using trick questions?", options: ["*They mainly made the interviewer feel clever and told her little.", "Candidates complained.", "They took too long."] },
      { q: "What did Schmidt and Hunter's review suggest?", options: ["*Structured interviews predict job performance better.", "Relaxed conversations work best.", "Interviews are useless."] },
      { q: "What does Asel want to hear about weaknesses?", options: ["*a real weakness and what you're doing about it", "that you have none", "that you're a perfectionist"] },
      { q: "How does Asel feel about gaps in a résumé?", options: ["*They're fine if explained calmly and honestly.", "They're always a red flag.", "She ignores them."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. puzzles that test clever thinking: [brainteasers]\n2. say what will happen in the future: [predict]\n3. immediately (three words): on the [spot]\n4. easy to forget: [forgettable]\n5. a nervous feeling in your stomach: [butterflies]\n6. think again about something in order to change it: [rethink]",
    ),
    text("Talk about the text.", "- Why was Asel never convinced by trick questions? What did Google find?\n- What does a candidate's answer to \"Why did you leave your last job?\" reveal?\n- Ask your teacher one interview question you think actually reveals something useful — then explain why."),
    suggested("**Sample answers:**\n- *They test performance under pressure more than ability — Google found brainteasers predicted nothing.*\n- *Whether they take responsibility or blame everyone else.*\n- *\"Tell me about a mistake and what you changed afterwards\" — it shows honesty and learning.*"),
  ]),

  section("Language: Handling tough questions", [
    table("tough-questions"),
    choose(
      "Choose the best response.",
      "1. A question you weren't expecting: [*That's a good question — let me think for a second./Er… next question, please./That question is stupid.]\n2. You're not sure what they mean: [*Could I just check what you mean by “leadership”?/What?/Speak normally, please.]\n3. A weakness: [*Something I've been working on is my public speaking./I'm too perfect./Weaknesses? None.]\n4. A gap in your résumé: [*To be honest, that year taught me a lot about…/I'd rather not talk about it./That's private, next.]\n5. A failure: [*Looking back, I'd do it differently — I'd ask for help earlier./It wasn't my fault./I never fail.]\n6. The end of the interview: [*Could I ask what the biggest challenge for the team is right now?/No questions, thanks./How much is the salary? That's all.]",
    ),
    order(
      "Put the parts of a STAR answer in order.",
      [[
        "Last year our biggest client was unhappy with a delay.",
        "My task was to keep the client and finish on time.",
        "What I did was call them every day with a short update.",
        "As a result, they renewed their contract for two years.",
        "Looking back, I learned that honest updates build trust.",
      ].join("\n")],
      "lines",
    ),
    gaps(
      "Complete the phrases with one word.",
      "1. That's a good question — let me [think] about that for a second.\n2. Do you [mean] in my current job, or in general?\n3. Something I've been working [on] is delegating tasks.\n4. I used to panic before deadlines, so now I make a [point] of planning early.\n5. Looking [back], I'd handle it differently.\n6. Could I ask what success would look [like] in the first six months?",
    ),
    tip("Say it right: stalling phrases should sound calm and thoughtful, not panicked — slow down, smile slightly: *That's a GOOD question… ‖ let me THINK for a second.* A short pause is fine; filling it with nervous noise is not."),
  ]),

  section("Listening: The final interview", [
    tip("A long listening — about 3 minutes 10 seconds. Daniyar's internship company in Seoul is offering a few full-time jobs. This is his final interview — and the interviewer is tough. First listen: *How does Daniyar handle the hardest questions?* Second listen: the tasks."),
    ...listening(
      "Listen to Daniyar's final interview for a full-time job.",
      "**Interviewer:** Daniyar, thank you for coming. You've been with us as an intern, so I'll skip the easy questions. Let me start with this: we have about forty applicants for three jobs. Many of them are Korean graduates with excellent qualifications. Why should we choose you?\n\n**Daniyar:** That's a fair question. I think I can offer three things. First, I already know your systems — I've worked on the testing team for almost a year. Second, I speak Russian and Kazakh, and your company has started working with clients in Central Asia. And third, my Korean is good enough to work in, though I'm still improving it.\n\n**Interviewer:** \"Good enough\". That's an interesting choice of words. Is it a weakness?\n\n**Daniyar:** Honestly, yes, in some situations. In technical meetings I'm fine, but when people speak very fast in informal discussions, I sometimes miss jokes or details. So I've started asking colleagues to summarize decisions in writing after meetings, and I take a Korean class twice a week.\n\n**Interviewer:** All right. Tell me about a time something went wrong in your work.\n\n**Daniyar:** In my first month, an experiment I'd been running for three weeks was ruined overnight because of a power problem in an old cold room. My task was to find out what had happened and save what I could. What I did was check the logs, talk to the technicians and discover that the room wasn't on backup power. I reported it, and the department has since connected all the old rooms to backup. And I used the damaged samples as a comparison group, which actually improved my final report.\n\n**Interviewer:** Very neat. Perhaps too neat. Was any of it your fault?\n\n**Daniyar:** Partly, yes. There had been an email about the maintenance, and I hadn't read it properly. Since then, I read every department email — even the boring ones.\n\n**Interviewer:** Good. Here's a curveball. If we offered you the job tomorrow, and the next day your family asked you to come home to Kazakhstan, what would you do?\n\n**Daniyar:** That's… a difficult question. Can I take a moment?\n\n**Interviewer:** Of course.\n\n**Daniyar:** I'd be honest with you about it, first of all. I wouldn't simply disappear. But I've talked with my family about this already. My grandmother told me to stay as long as I'm learning something. So if I accepted the job, I'd commit to it. I'd want at least two or three years here.\n\n**Interviewer:** Thank you for not giving me a perfect answer. Last question from me: where do you see yourself in five years?\n\n**Daniyar:** Ideally, leading small projects that connect your company with Central Asia. But I'd rather be honest: I don't know exactly. Five years ago, I didn't know I'd be in Seoul.\n\n**Interviewer:** Fair enough. Do you have any questions for me?\n\n**Daniyar:** Yes, two, if that's all right. What would success look like in the first six months? And what's the biggest challenge the team is facing right now?\n\n**Interviewer:** Good questions. Success would be taking full responsibility for one testing project. The biggest challenge, honestly, is communication between our offices in different countries. Which, I suspect, is where someone who speaks four languages might be useful.\n\n**Daniyar:** Then I hope I'll have the chance to help. And thank you — this was the hardest interview I've had, but also the most interesting.\n\n**Interviewer:** We'll let you know by Friday. Thank you, Daniyar.",
    ),
    quiz("Listen and choose.", [
      { q: "Why does Daniyar think he should be chosen?", options: ["*He knows the systems, speaks Russian and Kazakh, and works in Korean.", "He has the best grades.", "He is the oldest candidate."] },
      { q: "How does Daniyar deal with his weakness in Korean?", options: ["*He asks for written summaries and takes classes.", "He avoids meetings.", "He only speaks English."] },
      { q: "What did Daniyar admit about the ruined experiment?", options: ["*He hadn't read the email about maintenance properly.", "He broke the cold room.", "He lost the samples."] },
      { q: "How does Daniyar react to the curveball?", options: ["*He asks for a moment, then answers honestly.", "He refuses to answer.", "He changes the subject."] },
      { q: "What does the interviewer say is the team's biggest challenge?", options: ["*communication between offices in different countries", "money", "old equipment"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["There are about forty applicants for three jobs.", true],
      ["Daniyar has worked on the testing team for almost a year.", true],
      ["Daniyar says his Korean is perfect.", false],
      ["The interviewer thought Daniyar's first story was perhaps too neat.", true],
      ["Daniyar says he would leave without telling the company if his family called him home.", false],
      ["The company will give its answer by Monday.", false],
    ]),
    gaps(
      "Complete the phrases from the interview.",
      "1. That's a [fair] question.\n2. So I've [started] asking colleagues to summarize decisions in writing.\n3. What I [did] was check the logs.\n4. That's… a difficult question. Can I take a [moment]?\n5. I'd [rather] be honest: I don't know exactly.\n6. What would success look [like] in the first six months?",
    ),
    text("Talk about the listening.", "- Why should the company choose Daniyar?\n- How does he describe his weakness? What is he doing about it?\n- What did you think of his answers? What would you have said?"),
    suggested("**Answers:** *He already knows their systems (almost a year in testing), speaks Russian and Kazakh for Central Asian clients, and his Korean is good enough to work in. He sometimes misses jokes and details in fast informal talk — he asks for written summaries and takes Korean classes twice a week. His failure story: three weeks of samples ruined overnight.*\n\n**Sample opinion:** *Honest and specific — very convincing.*"),
  ]),

  section("Role play: The tough interview", [
    text(
      "Survive the interview 😈",
      "Choose a job you'd really like (or a university place, or a scholarship). Your teacher is a tough interviewer and will ask:\n\n1. Why should we choose you rather than the other candidates?\n2. Tell me about a weakness.\n3. Tell me about a time something went wrong. (STAR!)\n4. There's a gap in your résumé / you seem overqualified — explain.\n5. 🎲 A curveball (you won't know it in advance!)\n6. Where do you see yourself in five years?\n7. Do you have any questions for us?\n\nUse: *That's a good question — let me think… / Do you mean…? / Something I've been working on is… / What I did was… / Looking back… / Could I ask…?*",
    ),
    suggested("**Your questions (tough interviewer):** *Why should we choose you rather than the other candidates? Tell me about a weakness. Tell me about a time something went wrong. There's a gap in your CV — what happened? Where do you see yourself in five years? Any questions for us?*\n\n**Sample student lines:** *That's a good question — let me think for a second. Something I've been working on is my public speaking… Looking back, I'd do it differently — I'd ask for help earlier. To be honest, that year taught me a lot about… Could I ask what the biggest challenge for the team is right now?*"),
    drag(
      "Complete the candidate's answers with the words.",
      "That's a good [question] — let me think for a second. Something I've been [working] on is my time management. In my last job, the [task] was to launch a website in a month. What I [did] was split the work into weekly goals. As a [result], we finished early. Could I [ask] what the team's biggest challenge is right now?",
      ["problem", "making", "consequence"],
    ),
    tip("Be genuinely tough but fair: follow up on vague answers (*But what did you actually do?*), and throw one curveball (e.g. *What would your worst enemy say about you?*). Feedback: STAR structure, honesty about weaknesses, calm stalling, questions at the end. In a group: rotate interviewer, candidate and observer with a checklist."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "An unexpected, difficult question is a ___.", options: ["*curveball", "red flag", "trick shot"] },
      { q: "Delay answering to think is to stall for ___.", options: ["*time", "space", "a minute up"] },
      { q: "S-T-A-R stands for situation, task, action and…", options: ["*result", "reason", "risk"] },
      { q: "Having more experience than a job needs: ___.", options: ["*overqualified", "evasive", "transferable"] },
    ]),
    box(
      "Phrase of the day: honesty is disarming",
      "🕊️ An honest answer can make a tough questioner relax. Daniyar's best moment was admitting he hadn't read the email.\n\n*When did honesty help you in a difficult conversation?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out what interviewers really listen for 👂\n- buy time, admit weaknesses honestly and turn tricky questions around: *That's a good question — let me think…* 🎯\n- survive a tough interview — with your teacher as the toughest interviewer 😈\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Answering interview questions (English at Work).", "sj-dX3fZmq0"),
      choose(
        "Choose the best response.",
        "1. To buy time: [*Let me think about that for a moment./I don't know./Next question.]\n2. To clarify: [*Do you mean in my studies or at work?/Say again./What do you want from me?]\n3. A weakness: [*I used to… so now I…/I have no weaknesses./I'm perfect.]\n4. A failure: [*Looking back, I'd…/It was my colleague's fault./I never make mistakes.]\n5. To ask back: [*Could I ask what a typical day looks like?/When do I get paid?/How many holidays do I get?]\n6. To finish: [*Thank you for your time — I really enjoyed our conversation./Bye./OK, finished. Bye.]",
      ),
      match("Match the words and the meanings.", [
        ["put someone on the spot", "force an immediate answer"],
        ["think on your feet", "react quickly without preparation"],
        ["evasive", "avoiding a direct answer"],
        ["compose yourself", "become calm again"],
        ["transferable skills", "skills useful in many jobs"],
        ["a red flag", "a warning sign"],
      ]),
    ],
    "Homework: Language",
  ),
  homework(
    [
      write(
        "Write a cover letter (220–260 words) for a job, a university place or a scholarship you would really like. Explain why you're a strong candidate, give one STAR example, mention one weakness or gap honestly, and end with a confident sentence.",
        220,
        { read: "*Useful:* I am writing to apply for… · In my current role, … · For example, when… What I did was… As a result, … · Something I have been developing is… · I would welcome the opportunity to…" },
      ),
      record("Record your answer to the toughest question from the role play (1–2 minutes) — the best version you can. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
