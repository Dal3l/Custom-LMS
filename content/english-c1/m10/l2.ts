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

// 10.2 We had them redo it — G: causatives at C1: have + person + base verb (we had them redo it), get + person + to-infinitive, have / get + thing + past participle (service), have + thing + past participle (experience: he had his budget cut), have + person + -ing (she had everyone talking), make / let / be made to (review). V: leadership and management (delegate, micromanage, accountable, hands-off, empower, a pushover, lead by example, take ownership, a bottleneck, buy-in, call the shots, the chain of command). S: describe a leadership style. Main format: leadership facts (quiz) + a long reading (Ruslan on what the mountains taught him about leading, ~780 words) + Simon Sinek's TED talk + a long listening (Kenji coaches Aliya, a new team lead, ~3:45).
// Facts checked: Google's Project Oxygen (from 2008) — in its first list of eight behaviors of good managers, technical skills came last; Google's Project Aristotle (2012–2015) — psychological safety was the most important factor in effective teams; Amy Edmondson's hospital research (1990s) — better-led units reported more errors, apparently because people felt safe to admit them; she introduced "team psychological safety" in 1999; Gallup (2015) — managers account for at least 70% of the variance in employee engagement.
// Vocabulary checked against A1–B2 and C1 modules 1–10.1: no repeats ("hands-on", "charisma" avoided — used before).
// Warm-up format: quiz (leadership facts) — after an order in 10.1. Characters: Ruslan (mountain rescuer, runs a safety center — the column), Kenji Tanaka and Aliya (his team; Aliya has just become a team lead; Dias is in her team).
export default lesson("c1-10.2", "We had them redo it", () => [
  section("Warm-up: What makes a good boss?", [
    box(
      "Today you will…",
      "- test what you know about bosses, teams and research 🧑‍💼\n- talk about getting things done through other people: *We had them redo it. I got him to delegate.* 🛠️\n- describe your own leadership style — honestly 🪞",
    ),
    quiz("Leadership facts: choose. 📊", [
      { q: "Google studied what its best managers do. Where did technical skills come in its first list of eight behaviors?", options: ["*last", "first", "second"] },
      { q: "Google's research on teams found the most important factor was…", options: ["*psychological safety — feeling safe to speak up and make mistakes", "having the smartest people", "working in the same office"] },
      { q: "In Amy Edmondson's hospital research, the better-led units…", options: ["*reported more errors", "reported no errors", "had more staff"] },
      { q: "According to Gallup, how much of the difference in how engaged employees are is down to their manager?", options: ["*at least 70%", "about 10%", "about 30%"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Which fact surprised you most? Why might better teams report more mistakes?\n- Think of the best boss or teacher you've ever had. What did they actually do?\n- Would you rather be a leader or a valued member of a team? Why?",
    ),
    suggested("**Sample answers:**\n- *That better teams report more mistakes — because people feel safe to admit them.*\n- *She listened, gave us responsibility and took the blame when things went wrong.*\n- *A valued team member — I like supporting more than leading.*"),
    tip("Edmondson first expected the best units to make fewer mistakes. The data showed the opposite — until she realized people in those units simply felt safe to admit errors. It's a good way into today's topic: leadership is less about control and more about what people feel able to say."),
  ]),

  section("Vocabulary: Leading people", [
    words("Leadership and management", [
      ["delegate", "📤 give part of your work or power to someone else", "A good manager delegates instead of doing everything alone."],
      ["micromanage", "🔬 control every small detail of other people's work"],
      ["accountable", "📋 responsible and expected to explain your decisions"],
      ["hands-off", "🙌 letting people work without much control"],
      ["empower", "💪 give people the confidence and authority to act"],
      ["a pushover", "🪶 someone who is easy to persuade or control"],
      ["lead by example", "👣 show others how to behave by doing it yourself"],
      ["take ownership (of)", "🔑 accept full responsibility for something"],
      ["a bottleneck", "🍾 a point where work slows down because everything waits"],
      ["buy-in", "🤝 agreement and support from the people involved"],
      ["call the shots", "🎯 be the person who makes the decisions"],
      ["the chain of command", "⛓️ the order of authority, from top to bottom"],
    ]),
    match("Match the descriptions and the words.", [
      ["“She checks every email I write before I send it.”", "micromanage"],
      ["“Every decision waits for his signature, so nothing moves.”", "a bottleneck"],
      ["“He agrees to anything if you ask nicely.”", "a pushover"],
      ["“She stays late on deadline nights — just like the rest of us.”", "lead by example"],
      ["“We were never asked, so nobody really supports the plan.”", "buy-in"],
      ["“In the end, it's the owner who decides.”", "call the shots"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. If you want to grow, you need to [delegate] some of your tasks.\n2. Leaders must be held [accountable] for their decisions.\n3. Our new manager is very hands-[off]: she trusts us to organize our own time.\n4. The training aims to [empower] young staff to make decisions.\n5. Don't blame the team — take [ownership] of the mistake.\n6. In an emergency, everyone must follow the chain of [command].",
    ),
    tip("Pronunciation: *DELegate* (verb: /ˈdelɪɡeɪt/, noun: /ˈdelɪɡət/), *microMANage, acCOUNTable, emPOWer, BOTTleneck*. Collocations: *delegate tasks / authority, be held accountable, a major bottleneck, get buy-in from, take full ownership of*."),
    text("Use the new words. 🗣️", "- Do you prefer a hands-off manager or one who checks everything?\n- How can a leader get buy-in for an unpopular change?\n- How can you be kind without being a pushover?"),
    suggested("**Sample answers:**\n- *Hands-off, as long as they're available.*\n- *Involve people early and explain the why.*\n- *Be warm with people and firm with standards.*"),
  ]),

  section("Reading: What the mountains taught me about leading", [
    tip("A long text (~780 words). First reading — 7 minutes: *What changed in the way Ruslan leads his team, and why?* Then the tasks. Ask the student to underline every causative structure (have / get someone do / something done)."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["As a young team leader, Ruslan made almost all the decisions himself.", true],
        ["The incident in the gorge happened because of bad weather.", false],
        ["A young rescuer had noticed the problem but didn't say anything.", true],
        ["Ruslan now has the newest team member speak first in debriefings.", true],
        ["Ruslan believes rescue teams should vote on every decision in an emergency.", false],
        ["The safety center had its budget cut, which forced Ruslan to delegate more.", true],
      ],
      {
        read: [
          "## 🏔️ What the mountains taught me about leading",
          "*by Ruslan, mountain rescuer and head of a safety center near Almaty*",
          "When I was first made team leader, I was twenty-eight and very proud of myself. I knew the mountains well, I was the fastest climber in the group, and I believed that a good leader was the one who knew best. So I called all the shots. I checked every rope, I planned every route, and when someone did something differently, I had them redo it my way. I thought I was being responsible. In fact, I was the biggest bottleneck in the team.",
          "The lesson came on an ordinary rescue in a gorge. A hiker had broken his leg, the weather was fine, and we had done the route a hundred times. Halfway down, one of the anchors I had set myself started to slip. Nobody was hurt — we got the stretcher to safety in time — but it was closer than I like to remember. Afterwards, in the car, the youngest member of the team, Erlan, told me quietly that he had noticed the anchor looked wrong before we started. \"Why didn't you say anything?\" I asked. He looked at me as if the answer was obvious. \"You never ask.\"",
          "That sentence stayed with me for months. I had built a team where people did exactly what I told them, and therefore a team where nobody told me anything. They weren't lazy or afraid of the mountains. They were afraid of me — or, more precisely, of contradicting me. Years later, I read about the work of Amy Edmondson, a Harvard professor who studied hospital teams. She expected that the best-led units would make the fewest mistakes. Instead, they reported more. The reason, she concluded, was that in those units people felt safe enough to admit errors, so problems were found early. She called it psychological safety. I had never heard the term, but I knew exactly what its absence looked like.",
          "So I started to change things — slowly, and not always successfully. The first thing I did was have the newest person speak first in every debriefing. If the most experienced people speak first, everyone else just agrees. Now the newest rescuer tells us what went wrong before I say a word. It was awkward at the beginning. People looked at me, waiting for permission. Gradually, they stopped waiting.",
          "The second change was harder: I had to learn to delegate. It's one thing to say, \"I trust you\"; it's another to stand at the bottom of a cliff and watch someone set up a system differently from how you would do it. My instinct was still to micromanage. What helped was a simple rule: unless something is actually dangerous, I don't interfere. If it's just different, I keep quiet and ask about it afterwards. More often than I'd like to admit, their way turns out to be better.",
          "None of this means that a rescue team should be a democracy. In an emergency, there has to be a clear chain of command, and someone has to be accountable. You can't hold a vote while a storm is coming in. But the decisions are better when the person making them has heard everything first. The calm, boring hours before and after a rescue are where you build the trust that you need in the dangerous minutes.",
          "Funnily enough, it was money that finally completed my education. Two years ago, we had our budget cut by almost a third. I couldn't be everywhere anymore, so I had to get other people to run training courses, organize equipment and talk to the city. I was worried things would fall apart. Instead, people took ownership of them in ways I could never have planned. One of our volunteers had the whole equipment system redesigned in a month. Another got three local companies to sponsor a new rescue vehicle. Those things happened because I wasn't in the way.",
          "I still make mistakes. Last winter I caught myself rewriting a report that someone else had already done perfectly well. Old habits. But I've learned that leading by example doesn't mean doing everything yourself. It means showing people how you want them to behave — including how to say, \"I was wrong.\"",
          "Erlan leads his own team now. The first thing he told his new rescuers, I'm told, was: \"If you see something, say it. Especially to me.\" 🏔️",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What did Ruslan believe about leadership at first?", options: ["*A good leader is the one who knows best and decides everything.", "A good leader should be popular.", "A leader shouldn't climb."] },
      { q: "Why hadn't Erlan spoken up about the anchor?", options: ["*Ruslan never asked people for their opinions.", "He didn't notice it.", "He wanted Ruslan to fail."] },
      { q: "What is Ruslan's rule about delegating?", options: ["*He only interferes if something is actually dangerous.", "He checks everything twice.", "He never interferes."] },
      { q: "How did the budget cut help?", options: ["*It forced him to let others take responsibility.", "It gave him more free time.", "It made the team smaller and faster."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. a deep, narrow valley between mountains: a [gorge]\n2. a kind of bed for carrying an injured person: a [stretcher]\n3. say that someone is wrong: [contradicting]\n4. a meeting after an event to discuss what happened: a [debriefing]\n5. get involved when you're not wanted: [interfere]\n6. stop working or collapse (three words): fall [apart]",
    ),
    text("Talk about the text.", "- What kind of leader was Ruslan at first? Why was he \"the biggest bottleneck\"?\n- Is it harder to lead people who know more than you or less than you?\n- Describe a leader you've worked or studied with. What did they do that you'd copy — and avoid?"),
    suggested("**Sample answers:**\n- *He called all the shots and had people redo things his way, so everything depended on him.*\n- *More than you — you have to trust instead of control.*\n- *My coach: she delegated well, but avoided difficult conversations.*"),
  ]),

  section("Grammar: Causatives at C1", [
    quiz("Notice the rule 🔍 Look: “I had them redo it my way.” · “I had to get other people to run training courses.” · “We had our budget cut.”", [
      { q: "“I had them redo it” means…", options: ["*I told them to redo it, and they did.", "They forced me to redo it.", "I redid it myself."] },
      { q: "Which needs to before the verb?", options: ["*get someone (to) do", "have someone (to) do", "make someone (to) do — in the active"] },
      { q: "“We had our budget cut” means…", options: ["*Someone cut our budget — it happened to us.", "We asked someone to cut our budget.", "We cut someone's budget."] },
    ]),
    table("causative-c1"),
    choose(
      "Choose the correct option.",
      "1. The director had us [*rewrite/to rewrite/rewriting] the whole plan.\n2. It took weeks, but I finally got my boss [*to agree/agree/agreeing] to the change.\n3. We're having the office [*painted/paint/painting] next week.\n4. He had his car [*stolen/steal/stealing] outside the station.\n5. Within a month, she had the whole team [*working/work/worked] on weekends — happily.\n6. As children, we were made [*to practice/practice/practicing] every day.\n7. Our manager lets us [*choose/to choose/choosing] our own projects.\n8. You should get that contract [*checked/check/checking] by a lawyer.",
    ),
    gaps(
      "Rewrite the sentences with a causative. Use two to four words.",
      "1. A designer redesigned our website for us. → We [had our website redesigned].\n2. I persuaded Dias to present the report. → I [got Dias to present] the report.\n3. The manager told the team to repeat the test. → The manager [had the team repeat] the test.\n4. Someone hacked her account last week. → She [had her account hacked] last week.\n5. They forced us to sign a new contract. → We [were made to sign] a new contract.\n6. Our boss allows us to work from home. → Our boss [lets us work] from home.",
    ),
    sort("Service or experience? Sort. 🧩", {
      "🛠️ a service (I arranged it)": [
        "We had the roof repaired.",
        "She's having her hair cut.",
        "I got my documents translated.",
        "They had the report printed.",
      ],
      "⚡ an experience (it happened to me)": [
        "We had the roof damaged by a storm.",
        "He had his wallet stolen.",
        "She had her flight canceled.",
        "They had their budget cut.",
      ],
    }),
    drag(
      "Complete Aliya's message to Kenji with the words.",
      "Quick update: I had Dias [check] the figures again — they're fine now. I've also got the client [to] approve the new timeline. We're having the slides [designed] by an agency, and I've had the meeting [moved] to Thursday. Bad news: we had our budget [cut] again. But the team is great — I had everyone [laughing] at 8 a.m. on Monday, which is a record!",
      ["checked", "for", "laugh"],
    ),
    tip("Say it right: in *have + thing + past participle*, stress the participle: *We had the office PAINTed.* In the experience meaning, stress often moves to the thing: *He had his WALLet stolen.* Common error to correct: ~~I had him to check it~~ → *I had him check it*."),
  ]),

  section("Video: Why good leaders make you feel safe", [
    video("Watch: Simon Sinek — Why good leaders make you feel safe (TED, ~12 minutes).", "lmyZMtPVodo"),
    quiz("Watch and choose.", [
      { q: "What story does Sinek start with?", options: ["*a soldier who risked his life to save others", "a CEO who fired everyone", "a sports team that lost"] },
      { q: "According to Sinek, what do good leaders create?", options: ["*a circle of safety, so people trust each other", "competition between employees", "strict rules"] },
      { q: "How does Sinek describe good leaders?", options: ["*They sacrifice their own interests for their people.", "They always protect themselves first.", "They avoid difficult decisions."] },
      { q: "Which idea from Ruslan's column is closest to Sinek's talk?", options: ["*People speak up only when they feel safe.", "Rescue teams should vote.", "Budgets should be cut."] },
    ]),
    text(
      "After the video: talk about it.",
      "- Do you agree that leaders must sacrifice something for their people? What exactly?\n- Have you ever been in a team where you didn't feel safe to speak? What happened?\n- What could a teacher do to make a class feel safe?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Yes — they should put their people's safety and growth before their own interests.*\n- *Yes — in my first job nobody questioned the boss, and a big mistake happened.*\n- *Praise effort, react calmly to mistakes, ask quiet students first.*"),
    tip("The talk is about 12 minutes. If time is short, watch the first 6 minutes in class and the rest at home. The talk has a quick pace and US military vocabulary — pre-teach *Medal of Honor, a convoy, layoffs*."),
  ]),

  section("Listening: The new team lead", [
    tip("A long listening — about 3 minutes 45 seconds. Aliya has just been made team lead. After two weeks, she asks Kenji for advice over coffee. First listen: *What is Aliya's problem, and what does Kenji suggest?* Second listen: the tasks."),
    ...listening(
      "Listen to Kenji and Aliya talking about Aliya's first weeks as team lead.",
      "**Kenji:** So, two weeks as team lead. How does it feel?\n\n**Aliya:** Honestly? Exhausting. I'm working until nine every night, and I feel like the team is working less than before.\n\n**Kenji:** That's interesting. What are you doing until nine?\n\n**Aliya:** Fixing things. Yesterday, Dias sent me the client presentation. It was… fine. But the structure was wrong, so I had him redo it. Then the second version still wasn't right, so I just rewrote it myself.\n\n**Kenji:** How many times did you have him redo it?\n\n**Aliya:** Three. Maybe four.\n\n**Kenji:** And how do you think Dias feels about that?\n\n**Aliya:** I don't know. He's very quiet these days.\n\n**Kenji:** Quiet. Hmm. Aliya, may I tell you something I did wrong when I first became a manager?\n\n**Aliya:** Please.\n\n**Kenji:** In Tokyo, my first team had a designer called Haruto. Very talented. I had him change every design he made. Colors, fonts, everything — always small things. After six months, he stopped making suggestions. He just waited for me to tell him what I wanted. And then he left. In his exit interview, he said he had felt like my hands, not like a designer.\n\n**Aliya:** That's… a bit painful to hear.\n\n**Kenji:** It was painful to read. The problem wasn't that I had high standards. The problem was that I made myself the only person who could decide anything. I was the bottleneck.\n\n**Aliya:** But if I don't check everything, mistakes reach the client. And then I'm accountable, not Dias.\n\n**Kenji:** That's true. You are accountable. But there's a difference between being accountable and doing everything yourself. Let me ask you: when Dias's presentation was wrong, was it wrong, or was it just different from how you would do it?\n\n**Aliya:** … Partly different, I suppose. The content was good. I just like a different order.\n\n**Kenji:** Then try this. Next time, before he starts, agree on what \"good\" looks like. Get him to write down the three things the client must understand. Then let him build it his way. Afterwards, give feedback once — not four times.\n\n**Aliya:** And if it's really not good enough?\n\n**Kenji:** Then you say so, clearly, and explain why. That's not micromanaging. That's your job. Micromanaging is changing things because you'd have done them differently.\n\n**Aliya:** OK. What else?\n\n**Kenji:** Delegate something you enjoy. Not only the boring tasks. If you keep all the interesting work for yourself, people notice.\n\n**Aliya:** I do keep the client calls for myself. I like them.\n\n**Kenji:** Have Dias lead the next one. You join, but you don't speak unless he asks for help.\n\n**Aliya:** That will be very hard for me.\n\n**Kenji:** I know. It was hard for me too. One more thing. After Haruto left, I made a rule: in every meeting, I asked, \"What am I getting wrong?\" At first nobody answered. After a month, they told me — politely, but honestly.\n\n**Aliya:** And you didn't get angry?\n\n**Kenji:** Sometimes inside. Never outside. If you want people to tell you the truth, you have to make it safe.\n\n**Aliya:** I think I've been trying to prove that I deserve the job.\n\n**Kenji:** Everybody does that at first. But your job isn't to be the best at everything anymore. It's to have the team doing their best work — without you working until nine.\n\n**Aliya:** That sounds wonderful. And completely impossible.\n\n**Kenji:** Not impossible. It takes about six months. And a lot of coffee. Shall I get us another one?\n\n**Aliya:** Yes, please. And Kenji — thank you. I'm going to have Dias present on Thursday.\n\n**Kenji:** Good. And don't rewrite his slides on Wednesday night.\n\n**Aliya:** I won't. Probably.",
    ),
    quiz("Listen and choose.", [
      { q: "What is Aliya's main problem?", options: ["*She works very long hours fixing her team's work.", "Her team is lazy.", "The client is unhappy."] },
      { q: "What happened to Kenji's designer, Haruto?", options: ["*He stopped making suggestions and then left.", "He was promoted.", "He became Kenji's boss."] },
      { q: "According to Kenji, what is micromanaging?", options: ["*changing things just because you'd have done them differently", "giving clear feedback", "being accountable"] },
      { q: "What does Kenji suggest about the client calls?", options: ["*Let Dias lead the next one.", "Keep doing them alone.", "Cancel them."] },
      { q: "What question did Kenji ask in every meeting?", options: ["*What am I getting wrong?", "Who made this mistake?", "Why is this late?"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Aliya had Dias redo the presentation three or four times.", true],
      ["Aliya thinks the content of the presentation was bad.", false],
      ["Haruto said he felt like Kenji's hands, not a designer.", true],
      ["Kenji says Aliya isn't accountable for the team's work.", false],
      ["Kenji advises delegating some tasks Aliya enjoys.", true],
      ["Kenji says the change will take about six months.", true],
    ]),
    gaps(
      "Complete the phrases from the conversation.",
      "1. The structure was wrong, so I had him [redo] it.\n2. I had him [change] every design he made.\n3. Get him [to] write down the three things the client must understand.\n4. Have Dias [lead] the next one.\n5. Your job is to have the team [doing] their best work.\n6. I'm going to have Dias [present] on Thursday.",
    ),
    text("Talk about the listening.", "- Why is Aliya exhausted after two weeks as team lead?\n- What mistake did Kenji make with Haruto?\n- What should Aliya do differently?"),
    suggested("**Answers:** *She works until nine, fixing things — she had Dias redo a presentation three or four times, then rewrote it herself; he's gone quiet. Kenji had Haruto change every design until he stopped suggesting ideas and left — \"I felt like your hands, not like a designer.\"*\n\n**Sample opinion:** *Give clear feedback once, then let Dias own the work.*"),
  ]),

  section("Let's talk: Your leadership style", [
    text(
      "Describe a leadership style 🧭",
      "1. Describe the best and the worst leader you've worked or studied with. What did they have people do — and how did it feel?\n2. Are you more hands-on or hands-off? Give a real example.\n3. What would you have your team do differently if you were in charge tomorrow?\n4. When is it right to call the shots alone, and when do you need buy-in?\n5. Role play: your teacher is a team member who keeps making the same mistake. Give feedback without micromanaging.\n\nUse: *I'd have everyone… · I'd get people to… · I had my work checked… · We were made to… · She let us… · lead by example · take ownership*",
    ),
    suggested("**Sample answers:**\n1. *The best boss had us present our own ideas to clients — scary but empowering. The worst had us redo everything his way.*\n2. *Hands-off — I trust people, though sometimes I should check more.*\n3. *I'd have the team set their own deadlines.*\n4. *When people's safety is at risk — then someone must decide quickly.*\n\n**Check:** causatives: *have someone do / get someone to do / have something done*."),
    tip("Encourage real examples (work, university, sport, family). Listen for causatives and correct *~~have someone to do~~*. In the role play, reward clear, specific feedback that keeps the team member in control. In a group: a quick survey — who's hands-on, who's hands-off — then debate which is better for a new team."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "The boss had us ___ the report again.", options: ["*write", "to write", "written"] },
      { q: "I finally got him ___ the problem.", options: ["*to admit", "admit", "admitted"] },
      { q: "She had her phone ___ on the bus.", options: ["*stolen", "steal", "stealing"] },
      { q: "Controlling every small detail is to ___.", options: ["*micromanage", "delegate", "empower"] },
    ]),
    box(
      "Phrase of the day: “You never ask.”",
      "🏔️ Three words changed how Ruslan leads. People tell leaders the truth only when it feels safe.\n\n*Who would you like to ask: “What am I getting wrong?”*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- test what you know about bosses, teams and research 🧑‍💼\n- talk about getting things done through other people: *We had them redo it. I got him to delegate.* 🛠️\n- describe your own leadership style — honestly 🪞\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Have something done: the causative (BBC English Class).", "tY8ch2SdTw8"),
      choose(
        "Choose the correct option.",
        "1. We need to get the heating [*fixed/fix/fixing] before winter.\n2. She had the interns [*prepare/to prepare/prepared] the coffee — and the reports.\n3. I couldn't get the printer [*to work/work/worked].\n4. He had his salary [*reduced/reduce/reducing] without warning.\n5. The coach made us [*run/to run/running] ten kilometers.\n6. We were made [*to wait/wait/waiting] for two hours.",
      ),
      gaps(
        "Complete with one word.",
        "1. A good manager knows how to [delegate].\n2. If you micromanage everyone, you become a [bottleneck].\n3. Without buy-[in] from the team, the plan will fail.\n4. She's too kind — everyone thinks she's a [pushover].\n5. Leaders should lead by [example].\n6. Who calls the [shots] in your family?",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["delegate", "give part of your work to someone else"],
        ["accountable", "responsible for explaining your decisions"],
        ["empower", "give people confidence and authority"],
        ["hands-off", "letting people work without much control"],
        ["take ownership", "accept full responsibility"],
        ["the chain of command", "the order of authority"],
      ]),
      write(
        "Write a proposal (220–260 words) to your manager, director or head teacher: “How we could improve the way our team works”. Describe one problem (e.g. a bottleneck or too much micromanaging), suggest two or three changes, and explain the benefits. Use at least four causatives.",
        220,
        { read: "*Useful:* The aim of this proposal is to… · At present, … · I would suggest that we have… · We could get each team member to… · This would allow us to… · In conclusion, …" },
      ),
      record("Record a 1–2 minute description of the best leader you know. What did they have people do? How did they make people feel? 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
