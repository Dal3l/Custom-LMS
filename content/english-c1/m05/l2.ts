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

// 5.2 Whatever happens… — G: whatever / whoever / wherever / whenever, however + adjective, no matter what / how, much as…, try as I might, adjective + as / though + clause, even so / all the same / nevertheless. V: psychology and resilience (weather the storm, come to terms with, running on empty, at breaking point…). S: support someone in a difficult situation. Main format: rank life events by stress (the Holmes–Rahe scale) + a long reading (Madina on burnout and resilience, ~770 words) + a long listening (Daniyar and Lucas support Ji-woo, ~3:45) + Kelly McGonigal's TED talk at home.
// Facts checked: Holmes & Rahe, Social Readjustment Rating Scale (1967) — divorce 73, personal injury or illness 53, marriage 50, dismissal from work 47, change to a different line of work 36, change in residence 20, vacation 13. Emmy Werner and Ruth Smith — the Kauai longitudinal study: 698 children born on the Hawaiian island of Kauai in 1955, followed for about 40 years; about a third of the children considered at high risk grew into competent, caring adults; a key factor was at least one stable, caring adult in their lives. WHO, ICD-11 (2019) — burnout is described as an "occupational phenomenon" resulting from chronic workplace stress that has not been successfully managed, not as a medical condition. Kelly McGonigal, TED (2013) "How to make stress your friend".
// Warm-up format: order (lines) — ranking life events — after true / false in 5.1. Characters: Madina (her studio; she nearly burned out when she had too many projects — see 1.1), Daniyar, Ji-woo, Lucas (Seoul).
export default lesson("c1-5.2", "Whatever happens…", () => [
  section("Warm-up: How stressful is it?", [
    box(
      "Today you will…",
      "- find out which life events stress us most — and how some people bounce back 🌱\n- say that something doesn't change the result: *Whatever happens… However hard I try… Tired as she was…* 💪\n- support someone who's going through a hard time 🤝",
    ),
    order(
      "In 1967, two psychiatrists gave stress scores to life events. Put these events in order: from the most stressful (top) to the least (bottom). Guess!",
      [[
        "Divorce",
        "A serious injury or illness",
        "Getting married",
        "Losing your job",
        "Changing to a different type of work",
        "Moving house",
        "Going on holiday",
      ].join("\n")],
      "lines",
    ),
    text(
      "Talk to your teacher.",
      "- Which place in the list surprised you most? Why might getting married or going on holiday be stressful?\n- The scale is from 1967. What would you add for today's world?\n- What do you usually do when you feel stressed?",
    ),
    suggested("**Sample answers:**\n- *Holidays — planning, money, family expectations.*\n- *Social media, job insecurity, information overload.*\n- *I go for a walk or call a friend.*"),
    tip("The Holmes–Rahe scale (1967): divorce 73, injury or illness 53, marriage 50, losing your job 47, a different line of work 36, moving house 20, a holiday 13. The point: even happy changes cause stress. Students may suggest modern additions — social media, a phone breaking, exams."),
  ]),

  section("Vocabulary: Stress and resilience", [
    words("Psychology and resilience", [
      ["weather the storm", "⛈️ get through a difficult period successfully", "Small businesses that weathered the storm came back stronger."],
      ["pick up the pieces", "🧩 return to normal life after a bad experience"],
      ["come to terms with", "🤝 slowly accept something sad or difficult"],
      ["running on empty", "⛽ continuing to work with no energy left"],
      ["at breaking point", "🪢 so stressed that you can't cope any more"],
      ["a rough patch", "🪨 a difficult period in your life"],
      ["a coping strategy", "🧰 something you do to deal with stress"],
      ["take its toll on", "💸 have a bad effect on, over time"],
      ["vulnerable", "🫧 easily hurt, physically or emotionally"],
      ["a support network", "🕸️ people who help you when you need it"],
      ["recharge your batteries", "🔋 rest to get your energy back"],
      ["keep things in perspective", "🔭 remember what is really important"],
    ]),
    match("Match the situations and the phrases.", [
      ["“After the divorce, she slowly rebuilt her life.”", "pick up the pieces"],
      ["“I have 200 emails, three deadlines and a sick child — I can't take any more.”", "at breaking point"],
      ["“Years of night shifts have damaged his health.”", "take its toll on"],
      ["“My friends and family are always there for me.”", "a support network"],
      ["“I go for a long walk every time I feel anxious.”", "a coping strategy"],
      ["“It's only one bad grade — it's not the end of the world.”", "keep things in perspective"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. After months of 70-hour weeks, she was running on [empty].\n2. A week by the sea helped me to recharge my [batteries].\n3. Every marriage goes through a rough [patch] now and then.\n4. It took him years to come to [terms] with his father's death.\n5. People are most [vulnerable] to illness when they're exhausted.\n6. The company weathered the [storm] and is now growing again.",
    ),
    text("Use the new words. 🗣️", "- What's your coping strategy when you're running on empty?\n- Who's in your support network?\n- Tell about a rough patch you weathered. What helped?"),
    suggested("**Sample answers:**\n- *A long walk and an early night.*\n- *My partner, two old friends and my sister.*\n- *When I lost my job, my friends helped me pick up the pieces.*"),
  ]),

  section("Coping strategies", [
    sort("Helpful or unhelpful? Sort the ways people cope with stress. 🧩", {
      "✅ usually helpful": ["talking to a friend", "going for a walk", "getting enough sleep", "breaking a task into small steps", "asking for help"],
      "❌ usually unhelpful": ["working even longer hours", "scrolling on your phone all night", "keeping everything to yourself", "skipping meals", "pretending nothing is wrong"],
    }),
  ]),

  section("Grammar: No matter what", [
    quiz("Notice the rule 🔍 Look: “Whatever happens, I'll support you.” · “However hard I tried, I couldn't sleep.” · “Tired as she was, she finished the race.”", [
      { q: "“Whatever happens” means…", options: ["*It doesn't matter what happens.", "What is happening?", "Something will happen."] },
      { q: "“However hard I tried” means…", options: ["*It didn't matter how hard I tried.", "How did I try?", "I didn't try."] },
      { q: "“Tired as she was” means…", options: ["*Although she was tired", "Because she was tired", "As tired as before"] },
    ]),
    table("concession"),
    choose(
      "Choose the correct option.",
      "1. [*Whatever/However/No matter] you decide, I'll support you.\n2. [*However/Whatever/Whenever] busy she is, she always calls her grandmother.\n3. [*Wherever/Whatever/Whoever] you go in the city, you can see the mountains.\n4. [*No matter how/No matter what/No matter] hard I try, I can't remember his name.\n5. [*Much as/As much/Much] I'd like to come, I have to work.\n6. [*Try as I might/Try as I may to/Try as might I], I couldn't open the jar.\n7. [*Strange as it may seem/As strange it may seem/Strange as may it seem], I enjoy exams.\n8. The plan was risky. [*Even so/Even though/Even], we decided to try.",
    ),
    gaps(
      "Rewrite the sentences. Start with the words given.",
      "1. Although she was exhausted, she kept going. → Exhausted [as/though] she was, she kept going.\n2. It doesn't matter what people say — I'm proud of you. → [Whatever] people say, I'm proud of you.\n3. I tried very hard, but I couldn't relax. → Try as I [might], I couldn't relax.\n4. I'd really like to help, but I can't. → [Much] as I'd like to help, I can't.\n5. It doesn't matter how difficult it is — don't give up. → [However/No matter how] difficult it is, don't give up.\n6. Call me at any time you need me. → Call me [whenever] you need me.",
    ),
    drag(
      "Complete the message with the words.",
      "Hi Ji-woo,\n\nI heard about the results. I'm so sorry. [Whatever] anyone says, you worked harder than anyone I know. [Much] as I'd like to fix this, I can't — but I can bring you dumplings. [However] bad you feel today, it won't last forever. Tired [as] you must be, try to sleep tonight. Call me [whenever] you want to talk. [No] matter what happens next, we're here for you.\n\nDaniyar",
      ["Whoever", "Although", "since"],
    ),
    tip("Say it right: *-ever* words are stressed: *WhatEVer happens… HowEVer hard…* In *Tired as she was*, stress the adjective and pause after the clause: *TIRED as she was, ‖ she finished.*"),
  ]),

  section("Reading: The year I hit the wall", [
    tip("A long text (~770 words). First reading — 7 minutes: *What helped Madina recover? What does research say about resilience?* Then the tasks. Ask the student to find four examples of concession or -ever words."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Madina noticed her burnout immediately.", false],
        ["The WHO describes burnout as a medical condition.", false],
        ["The Kauai study followed the children for about forty years.", true],
        ["All the children at high risk had difficult adult lives.", false],
        ["A caring adult was an important factor for resilient children.", true],
        ["Madina believes resilience means never feeling weak.", false],
      ],
      {
        read: [
          "## 🔋 The year I hit the wall",
          "*by Madina, a designer in Almaty*",
          "A year after I opened my studio, I stopped being able to draw. Not literally — my hands still worked — but every time I opened a new project, my mind went blank. I would stare at the screen for an hour, then answer emails instead, because at least emails had a clear end. I was working fourteen hours a day and producing less than when I worked eight. Strange as it may sound, I didn't notice. I thought I was just tired.",
          "It was my grandmother who saw it first. She came to the studio one evening with soup, looked at me for a long time and said, \"You look like the lamp in my kitchen just before the bulb goes.\" Whatever I said in reply, she didn't believe it. A week later, I couldn't get out of bed.",
          "The word for what happened to me is *burnout*. Interestingly, the World Health Organization doesn't describe it as a medical condition. In its classification of diseases, updated in 2019, burnout is called an \"occupational phenomenon\": the result of chronic workplace stress that hasn't been successfully managed. It has three main features — exhaustion, a growing mental distance from your work, and the feeling that you are no longer good at it. I had all three. However much I loved my studio, I had begun to dread it.",
          "Recovering took months, and it taught me a lot about a word I used to find annoying: *resilience*. I had always imagined resilient people as unbreakable — the kind who never cry and always smile in photographs. Research suggests something quite different.",
          "One of the most famous studies of resilience began on the Hawaiian island of Kauai in 1955. The psychologist Emmy Werner and her colleagues followed all 698 children born on the island that year for about four decades. Many of them grew up in poverty, in families affected by illness, alcohol or conflict. The researchers expected these children to struggle, and many did. But about a third of the children considered at high risk grew into competent, caring adults — with jobs, stable relationships and good health. Werner wanted to know why.",
          "The answer wasn't superhuman strength. The resilient children had experienced pain just like the others. What many of them had in common was at least one stable, caring adult — a grandparent, a teacher, an aunt, a neighbor — who believed in them. They also tended to have a sense that they could influence their own lives, and some activity or hobby that gave them pride. Resilience, in other words, wasn't something they were born with. It was built, slowly, through relationships.",
          "Reading about Kauai changed the way I thought about my own recovery. I had been trying to fix myself alone, as if asking for help were a sign of weakness. Try as I might, it didn't work. What finally helped was other people. My grandmother, who brought soup and asked no questions. My brother, who called from Seoul every Sunday and made me laugh. Two designers from university, who joined the studio and took half of the projects I had been hiding from. And a counselor, whom I resisted seeing for months and now recommend to everyone.",
          "I also had to accept some uncomfortable truths. No matter how much I enjoy my work, I can't do it fourteen hours a day. Whatever my clients say, not every email is urgent. And however strong I want to appear, I am allowed to say \"I can't do this right now.\" These sound obvious. They were not obvious to me. I also started to notice my own early warning signs: answering emails in bed, forgetting to eat lunch, feeling irritated by questions from people I liked. Now, when two of those appear in the same week, I treat it as a red light, not as a sign of dedication.",
          "Today the studio is busier than ever, and I work fewer hours. We have rules: nobody answers messages after eight, and everyone takes a real holiday every year. When one of my designers looks tired, I don't wait for the bulb to go. I ask.",
          "If you're reading this and recognize yourself, please don't wait as long as I did. Resilience doesn't mean you never break. It means you have people around you who help you put the pieces back — and that you let them. 🌱",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What does Madina's grandmother compare her to?", options: ["*a lamp just before the bulb goes", "a car without fuel", "a tired horse"] },
      { q: "Which is NOT one of the three features of burnout in the article?", options: ["*physical pain", "exhaustion", "the feeling that you're no longer good at your work"] },
      { q: "What did many resilient children in the Kauai study have in common?", options: ["*at least one stable, caring adult", "rich parents", "excellent school grades"] },
      { q: "What was Madina's mistake at first?", options: ["*trying to recover alone", "working too little", "leaving the studio"] },
      { q: "What is Madina's definition of resilience at the end?", options: ["*having people who help you recover, and letting them help", "never breaking", "working harder than others"] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. look at something for a long time: [stare]\n2. related to work or a job: [occupational]\n3. feel very worried about something in the future: [dread]\n4. impossible to break: [unbreakable]\n5. a trained person who helps people with personal problems: a [counselor/counsellor]\n6. (of the mind) suddenly empty, unable to think: went [blank]",
    ),
    text("Talk about the text.", "- What were the signs of Madina's burnout? Why didn't she notice them?\n- Why do people often see burnout in others before they see it in themselves?\n- A colleague is working fourteen-hour days and producing less. How do you raise it with them?"),
    suggested("**Sample answers:**\n- *Her mind went blank, she answered emails instead of drawing, worked fourteen hours and produced less. She thought she was just tired.*\n- *From the inside, exhaustion feels normal; from outside, the change is obvious.*\n- *Privately and gently — like her grandmother: bring soup, describe what you see, don't lecture.*"),
  ]),

  section("Listening: After the results", [
    tip("A long listening — about 3 minutes 45 seconds. In Seoul, Ji-woo has just found out that she didn't get into the master's program she wanted. Daniyar and Lucas come to see her. First listen: *How do they try to help?* Second listen: the tasks. Ask the student to note -ever words and concession."),
    ...listening(
      "Listen to Daniyar and Lucas talking to Ji-woo.",
      "**Daniyar:** Ji-woo? It's us. We brought food. Lucas made feijoada, and I brought dumplings, because whatever happens, dumplings help.\n\n**Ji-woo:** Come in. Sorry about the mess. And my face.\n\n**Lucas:** Your face is fine. How are you feeling?\n\n**Ji-woo:** Honestly? Stupid. I've been preparing for this for two years. Every weekend, every evening. And the letter was three lines long. \"We regret to inform you…\" That's it.\n\n**Daniyar:** Three lines? After two years? That's brutal.\n\n**Ji-woo:** The worst part is that I told everyone. My parents, my grandmother, my old teachers. Now I have to tell them all that I failed.\n\n**Lucas:** You didn't fail. You didn't get in. That's different.\n\n**Ji-woo:** Is it?\n\n**Lucas:** Yes. When I applied to universities in Brazil, I was rejected by four of them. Four. Try as I might, I couldn't get into the one my father had gone to. I thought my life was over. If I'd got in, I wouldn't be here in Seoul now, eating dumplings with you two.\n\n**Ji-woo:** That's sweet, but it doesn't really help today.\n\n**Lucas:** Fair enough. Today you're allowed to feel terrible.\n\n**Daniyar:** Can I say something? Much as I'd like to tell you it doesn't matter, I know it does. You wanted it. It's OK to be upset.\n\n**Ji-woo:** Thank you. Everyone keeps telling me it's not a big deal. It is a big deal.\n\n**Lucas:** Who's everyone?\n\n**Ji-woo:** My cousin, mostly. She sent me a list of other programs ten minutes after I told her. Ten minutes! However kind she was trying to be, it felt like she was saying, \"Next!\"\n\n**Daniyar:** Some people fix things when they're worried. It's how they show love.\n\n**Ji-woo:** I know. I'll thank her tomorrow. Maybe the day after.\n\n**Daniyar:** It is. But you know what my grandmother says? \"However dark the night, the morning comes anyway.\" She said it to me in my first year here, when I was so homesick I wanted to fly home.\n\n**Ji-woo:** Your grandmother has a saying for everything.\n\n**Daniyar:** She does. They're annoyingly accurate.\n\n**Ji-woo:** What do I do now, though? I had a plan, and the plan was this program. I don't have a plan B.\n\n**Lucas:** You don't need a plan B tonight. Tonight you need food and a terrible film.\n\n**Daniyar:** But when you're ready — not today — maybe you could ask them for feedback. Some programs tell you why they said no. Then, whatever you decide, you decide it with information, not just with feelings.\n\n**Ji-woo:** That's very engineering of you.\n\n**Daniyar:** You've said that before.\n\n**Ji-woo:** Because it's always true. But… it's a good idea. My professor did say I should apply again next year. She said my research proposal was strong, but the program only takes six people.\n\n**Lucas:** Six people! From how many?\n\n**Ji-woo:** About two hundred.\n\n**Lucas:** Ji-woo. Strange as it may sound, that's almost a compliment. You were probably in the top twenty.\n\n**Ji-woo:** You don't know that.\n\n**Lucas:** No. But I know that however many people applied, very few of them work as hard as you.\n\n**Ji-woo:** OK, stop, or I'll cry again.\n\n**Daniyar:** Crying is allowed. It's in the rules.\n\n**Ji-woo:** What rules?\n\n**Daniyar:** The rules of tonight. Rule one: no talking about plan B. Rule two: crying is allowed. Rule three: Lucas chooses the film, because whenever I choose, everyone falls asleep.\n\n**Lucas:** That's true. He chose a documentary about bridges.\n\n**Ji-woo:** It was a good documentary.\n\n**Daniyar:** Thank you, Ji-woo.\n\n**Ji-woo:** Thank you both. Really. Whatever happens next year, I'm glad you came tonight.\n\n**Lucas:** We'll always come. Wherever you end up studying, we'll bring feijoada.\n\n**Daniyar:** And dumplings.",
    ),
    quiz("Listen and choose.", [
      { q: "What happened to Ji-woo?", options: ["*She wasn't accepted into a master's program.", "She failed an exam.", "She lost her job."] },
      { q: "What does Lucas say about failing and not getting in?", options: ["*They're different things.", "They're the same.", "Failing is worse."] },
      { q: "What does Daniyar suggest Ji-woo do when she's ready?", options: ["*ask the program for feedback", "apply to a different country", "start working immediately"] },
      { q: "What did Ji-woo's professor tell her?", options: ["*Her proposal was strong, and she should apply again.", "She should change her subject.", "She was the best applicant."] },
      { q: "What are “the rules of tonight”?", options: ["*no plan B, crying is allowed, Lucas chooses the film", "no food, no crying, no films", "talk only about plan B"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Ji-woo had been preparing for two years.", true],
      ["Lucas was accepted by every university he applied to in Brazil.", false],
      ["Daniyar says it's OK for Ji-woo to be upset.", true],
      ["The program takes about two hundred people.", false],
      ["Daniyar once chose a documentary about bridges.", true],
      ["Ji-woo asks them to leave early.", false],
    ]),
    gaps(
      "Complete the sentences from the conversation.",
      "1. [Whatever] happens, dumplings help.\n2. [Try] as I might, I couldn't get into the one my father had gone to.\n3. [Much] as I'd like to tell you it doesn't matter, I know it does.\n4. [However] dark the night, the morning comes anyway.\n5. [Strange] as it may sound, that's almost a compliment.\n6. [Wherever] you end up studying, we'll bring feijoada.",
    ),
    text("Talk about the listening.", "- Why does Ji-woo feel stupid? What's the worst part for her?\n- How do Lucas and Daniyar support her?\n- What's the best thing someone has said to you after a failure?"),
    suggested("**Answers:** *She'd prepared for two years and got a three-line rejection; she'd told everyone. Lucas: \"You didn't fail, you didn't get in\" — he was rejected by four universities, and that's why he's in Seoul. Daniyar admits it matters and that it's OK to be upset; they brought food.*\n\n**Sample opinion:** *\"Today you can feel terrible — tomorrow we'll make a plan.\"*"),
  ]),

  section("Let's talk: Be there for someone", [
    text(
      "Support a friend 🤝",
      "Your teacher plays a friend in a difficult situation. Listen, show empathy, and offer support — **without** fixing everything immediately.\n\n1. A friend has just been made redundant.\n2. A friend's start-up has failed after two years.\n3. A friend didn't get into the national team.\n4. A friend feels completely overwhelmed by work and family.\n\nUseful: *Whatever happens, … / However hard it feels right now, … / Much as I'd like to help with…, … / No matter what, … / It's OK to… / When you're ready, maybe…*\n\nThen discuss: **Is it better to give advice or simply to listen?**",
    ),
    suggested("**Your lines (the friend):** *I can't believe it — they just let me go after five years. I don't know what to do now.*\n\n**Sample student lines:** *That must be really hard. However you feel right now, it's completely normal. Much as I'd like to fix it, I just want to listen — what happened? Whatever you decide, I'm here. Do you want to talk about it or just go for a walk?*\n\n**Feedback:** empathy first, advice later."),
    tip("Model the difference between empathy (*That sounds really hard*) and advice (*You should…*). Encourage the student to ask before advising: *Do you want ideas, or do you just want to talk?* In a group: pairs role-play, then swap; one observer notes useful phrases."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "___ hard I try, I can't wake up early.", options: ["*However", "Whatever", "Whenever"] },
      { q: "___ as I'd like to stay, I have to go.", options: ["*Much", "Many", "So"] },
      { q: "Tired ___ she was, she kept working.", options: ["*as", "so", "although"] },
      { q: "She lost her job but quickly bounced ___.", options: ["*back", "off", "up"] },
    ]),
    box(
      "Phrase of the day: this too shall pass",
      "⏳ An old saying: bad times, like good ones, don't last forever. Daniyar's grandmother has her own version: *However dark the night, the morning comes anyway.*\n\n*What helps you get through a hard time?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out which life events stress us most — and how some people bounce back 🌱\n- say that something doesn't change the result: *Whatever happens… However hard I try… Tired as she was…* 💪\n- support someone who's going through a hard time 🤝\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: Kelly McGonigal — How to make stress your friend (TED).", "RcGyVTAoXEU"),
      choose(
        "Choose.",
        "1. [*Whoever/Whatever/However] calls, tell them I'm busy.\n2. [*However/Whatever/Whenever] tired you are, finish your homework.\n3. You can sit [*wherever/whatever/whoever] you like.\n4. [*No matter what/No matter how/No matter] people think, I'm going.\n5. [*Much as/As much as/Much] I love him, he can be annoying.\n6. [*Hard as/As hard/As hard as was] it was, we finished on time.\n7. It was expensive. [*All the same/Even if/All same], it was worth it.\n8. [*Try as she might/Try as might she/Try she as might], she couldn't win.",
      ),
      gaps(
        "Complete with one word.",
        "1. [Whatever] you do, don't give up.\n2. [However] long it takes, I'll wait.\n3. Much [as] I'd love to help, I can't.\n4. Try as I [might], I couldn't sleep.\n5. You can call me [whenever] you need to.\n6. No [matter] how busy she is, she always smiles.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["weather the storm", "get through a difficult period"],
        ["running on empty", "working with no energy left"],
        ["at breaking point", "unable to cope any more"],
        ["a rough patch", "a difficult period"],
        ["vulnerable", "easily hurt"],
        ["come to terms with", "slowly accept something sad"],
      ]),
      write(
        "Article (220–260 words) for a student website: “What makes people resilient?” Use ideas from Madina's article, the TED talk and your own experience. Use at least four -ever words or concession structures.",
        220,
        { read: "*Useful:* However difficult… / Whatever happens… / Much as… / Strange as it may seem… / Research suggests that… / In my experience…" },
      ),
      record("Record a 1–2 minute voice message to a friend who is going through a hard time. Show empathy and offer support. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
