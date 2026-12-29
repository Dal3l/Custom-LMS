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
  table,
  text,
  tip,
  trueFalse,
  write,
} from "../../kit";

// 12.4 Final revision — the last lesson of English C1 (as in the programme): review of the grammar and vocabulary of the whole course; the final project "My English story" (a 4–5 minute talk or video about the student's path in English and their plans); an optional final debate ("This house would make learning two foreign languages compulsory at school"). Main format: "where are they now?" match (the C1 characters) + a big grammar and vocabulary review + a long listening (the last episode of Zarina's podcast: messages from Leo, Asel, Ruslan, Dana, Laura, Saltanat and Kenji, ~3:45) + the final debate (optional) + the final project. No new facts.
// Characters (consistent with the whole course): Leo — said no to a big label contract (12.1); Daniyar — staying in Seoul for two years to lead a project, then coming home (12.1); Asel — less dependent on one supplier, the Aport tart (11.1); Ruslan — learned to delegate after his budget was cut (10.2); Dana — learned that "a little difficult" can mean "no" (11.3); Laura — learning Kazakh, the "tired soup" (12.3); Kenji — no meetings after two (12.3); Saltanat — the campaign to save the trees on Abay Street (10.1); Zarina — podcaster.
// Warm-up format: match (where are they now?) — after a quiz in 12.3.
export default lesson("c1-12.4", "Final revision", () => [
  section("Warm-up: Where are they now?", [
    box(
      "Today you will…",
      "- say goodbye to the characters of English C1 👋\n- review the grammar and vocabulary of the whole course 🧠\n- present your final project: “My English story” 🎤",
    ),
    match("Remember the characters? Match each one with their story. 👥", [
      ["Leo", "said no to a big contract to keep the Kazakh chorus"],
      ["Daniyar", "is staying in Seoul for two years to lead a project"],
      ["Asel", "created a tart with a famous local apple"],
      ["Ruslan", "learned to delegate after his budget was cut"],
      ["Saltanat", "started a campaign to save old trees"],
      ["Laura", "once told her neighbor that her soup was tired"],
    ]),
    text(
      "Talk to your teacher.",
      "- Which character's story did you like most? Why?\n- Which lesson of English C1 will you remember longest?\n- What can you do in English now that you couldn't do at the start of C1? 🎉",
    ),
    suggested("**Sample answers:**\n- *Asel's story — from the bank to the bakery.*\n- *The debate lessons — I'll use those skills at work.*\n- *I can lead a discussion and adapt my register.* 🎉"),
    tip("Celebrate! If you have the entry test results (lesson 0), look at them together — the difference is usually impressive. Today is review plus the final project; the debate is optional."),
  ]),

  section("Grammar review: modules 1–6", [
    choose(
      "Choose. (Modules 1–6)",
      "1. By the time I moved to Almaty, I [*had been learning/have been learning/has been learning] English for years. (1)\n2. She [*will keep/is keeping/keeps interrupt] interrupting — it's so annoying! (1)\n3. [*Had I known/If I knew/If had I known] about the risk, I wouldn't have gone. (2)\n4. It's high time we [*made/make/will make] a decision. (2)\n5. It [*would appear/appears to be seem/would appearing] that the data is wrong. (3)\n6. The president [*is to visit/is visiting to/is to visiting] Almaty next week. (4)\n7. The committee recommends that he [*be/is being/being] promoted. (5)\n8. [*However hard/How hard however/Hard however] I try, I can't remember. (5)",
    ),
    gaps(
      "Say it differently. Use the word in brackets and 2–5 words.",
      "1. If you should need help, call me. (should) → [Should you need] help, call me.\n2. I wish I hadn't said that. (only) → [If only I hadn't] said that.\n3. It's likely that prices will rise. (bound) → Prices [are bound to rise].\n4. Although I'd like to help, I can't. (much) → [Much as I'd like] to help, I can't.\n5. The number of tourists fell sharply. (sharp) → There was [a sharp fall in] the number of tourists.\n6. It seems that the report was written quickly. (appears) → The report [appears to have been] written quickly.",
    ),
  ]),

  section("Grammar review: modules 7–12", [
    choose(
      "Choose. (Modules 7–12)",
      "1. [*What I loved/That I loved/Which I loved] was the silence before the music. (7)\n2. So beautiful [*was the view/the view was/the view did] that we forgot the cold. (7)\n3. He [*can't have been told/mustn't have told/can't been told] — he looked surprised. (8)\n4. [*Dare we/Do we dare to/Dare we to] hope for change? (8)\n5. Is it going to rain? — I hope [*not/no/don't]. (9)\n6. The mayor is understood [*to have resigned/to resign/having resigned] yesterday. (10)\n7. [*Having lived/Lived/Have lived] in three countries, she adapts easily. (11)\n8. It worked, [*albeit/although/despite] slowly. (12)",
    ),
    sort("Which grammar? Sort the sentences. 🧩", {
      "🎯 emphasis (clefts, fronting, inversion)": [
        "What matters most is honesty.",
        "Never have I seen such a crowd.",
        "It was Saule who chose the restaurant.",
        "Such was the noise that we left.",
      ],
      "🗞️ distance and formality (passive, hedging, causatives)": [
        "It is believed that the plan failed.",
        "We had the report checked.",
        "The data would seem to suggest a change.",
        "She is said to have left the city.",
      ],
    }),
    gaps(
      "Say it differently. Use the word in brackets and 2–5 words.",
      "1. I only understood it later. (until) → It [wasn't until later that] I understood it.\n2. People say the band rejected the contract. (said) → The band [is said to have rejected] the contract.\n3. A specialist repaired our roof. (had) → We [had our roof repaired].\n4. Because she didn't know the rules, she made a gaffe. (knowing) → [Not knowing the rules], she made a gaffe.\n5. This city is much less expensive than Seoul. (near) → This city is [nowhere near as expensive] as Seoul.\n6. Despite the delay, the project succeeded. (notwithstanding) → [Notwithstanding the delay], the project succeeded.",
    ),
  ]),

  section("Vocabulary review", [
    match("Match the words and the meanings. (The whole course)", [
      ["serendipity", "a lucky discovery by accident"],
      ["a backlash", "a strong negative reaction"],
      ["micromanage", "control every small detail"],
      ["ubiquitous", "found everywhere"],
      ["misconstrue", "understand wrongly"],
      ["ambivalent", "having mixed feelings"],
      ["evasive", "avoiding a direct answer"],
      ["a straw man", "a weak version of the other side's argument"],
    ]),
    quiz("Collocations from the whole course. Choose.", [
      { q: "The concert got a standing ___.", options: ["*ovation", "applause", "clap"] },
      { q: "We need to strike the right ___.", options: ["*tone", "voice", "sound"] },
      { q: "Her last example tipped the ___.", options: ["*balance", "scale", "weight"] },
      { q: "Don't burn your ___ — you may need them later.", options: ["*bridges", "boats", "books"] },
    ]),
    sort("Which module's topic? Sort the words. 🧩", {
      "🏛️ power, society and the world (10–11)": ["grassroots", "the status quo", "social mobility", "a supply chain", "the haves and have-nots"],
      "🗣️ language, people and choices (9, 12)": ["a slip of the tongue", "a lingua franca", "a curveball", "core values", "soul-searching"],
    }),
  ]),

  section("Listening: One year later", [
    tip("A long listening — about 3 minutes 45 seconds. The last episode of Zarina's podcast this year: she has asked seven people from the course to send a short voice message about what the year has taught them. First listen: *What is each person's main lesson?* Second listen: the tasks."),
    ...listening(
      "Listen to the last episode of Zarina's podcast.",
      "**Zarina:** Hello, and welcome to the last episode of the year. I asked six friends of the show one question: what has this year taught you? Here are their answers. First, Leo.\n\n**Leo:** Hi, Zarina. What this year taught me is that saying no can be the most creative decision you make. We turned down the contract, we had a very lean year, and then a film director in Seoul used our song. Be that as it may, I still check our bank account at three in the morning. Some habits never change.\n\n**Zarina:** Thank you, Leo. Next, Asel.\n\n**Asel:** Hello! My lesson is about dependence. For years, I relied on one supplier for everything, and when one ship got stuck on the other side of the world, I felt it in Almaty. Now we buy from three suppliers, and we use what grows here. The Aport tart sells out every day. Having learned that the hard way, I'd say: know where your things come from.\n\n**Zarina:** Ruslan, you're next.\n\n**Ruslan:** Hi, everyone. My lesson: the best leaders ask, and then they listen. When our budget was cut, I had to let other people run things, and they did it better than I would have. I used to think delegating was a sign of weakness. Now I think it's the opposite. And Erlan, if you're listening — you were right about the anchor.\n\n**Zarina:** Dana.\n\n**Dana:** Hi, Zarina. This year, I learned to ask one more question before I decide what someone meant. A Japanese agent wrote that our project was \"a little difficult\". Kenji explained it was a polite no. So I didn't push; I sent a warm message and waited. Last month, the agent wrote again. They want to talk. Patience, it turns out, translates into every language.\n\n**Zarina:** Laura, our favorite teacher.\n\n**Laura:** Hello! My lesson came from being a student again. I'm still learning Kazakh, fifteen minutes a day, on the bus. I'm nowhere near fluent, but last week my neighbor Gulsim and I argued about politics for an hour — in Kazakh. Albeit with mistakes. What I've learned is that embarrassment is cheap, and giving up is expensive.\n\n**Zarina:** Saltanat, from Abay Street.\n\n**Saltanat:** Hello! The new bus lane opened in September, and the trees are still there. Even Marat, who called your colleague's radio show to complain, now takes the bus twice a week. He says it's faster. He also says he still doesn't like it. My lesson? Ordinary people can be heard — if they keep saying the same thing, politely, for long enough.\n\n**Zarina:** And finally, Kenji.\n\n**Kenji:** Hello, Zarina. My lesson is short, which suits my style. Aliya has been a team lead for a year now. Last week, she canceled a meeting because, and I quote, \"it could have been an email\". I have never been prouder. The shape of a working day is a choice. So is the shape of a life.\n\n**Zarina:** Seven messages, seven lessons. And mine? This year I've learned to let silences last a little longer. My guests fill them with better answers than any question I could ask. So, before we finish, here's a silence for you. … What did you think about just then? Whatever it was, I hope it was about something you want to do next year. Daniyar is staying in Seoul for two more years and promises to fly home for New Year. Saltanat's trees are still standing on Abay Street. And all of you, wherever you are, have spent a year learning to say exactly what you mean — in a language that isn't your first. That's not a small thing. Thank you for listening. Be curious, be brave, and keep asking good questions. See you next year.",
    ),
    quiz("Who says it? Choose.", [
      { q: "Saying no can be the most creative decision.", options: ["*Leo", "Kenji", "Asel"] },
      { q: "Know where your things come from.", options: ["*Asel", "Dana", "Ruslan"] },
      { q: "Delegating isn't a sign of weakness.", options: ["*Ruslan", "Kenji", "Laura"] },
      { q: "Patience translates into every language.", options: ["*Dana", "Laura", "Zarina"] },
      { q: "Embarrassment is cheap, and giving up is expensive.", options: ["*Laura", "Leo", "Dana"] },
      { q: "The shape of a working day is a choice.", options: ["*Kenji", "Ruslan", "Asel"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["A film director in Seoul used Leo's song.", true],
      ["Asel still relies on one supplier.", false],
      ["The Japanese agent has written to Dana again.", true],
      ["Laura argued with Gulsim in Kazakh for an hour.", true],
      ["Aliya canceled a meeting because it could have been an email.", true],
      ["Daniyar is moving back to Almaty next month.", false],
    ]),
    gaps(
      "Complete the sentences from the podcast.",
      "1. [What] this year taught me is that saying no can be the most creative decision.\n2. Be that as it [may], I still check our bank account at three in the morning.\n3. [Having] learned that the hard way, I'd say: know where your things come from.\n4. I'm [nowhere] near fluent.\n5. [Albeit] with mistakes.\n6. Be curious, be brave, and keep [asking] good questions.",
    ),
    text("Talk about the listening.", "- What have Leo, Asel and Ruslan learned this year?\n- Which lesson do you find most useful for your own life?\n- What has this course taught you? What's your next step? 🎉"),
    suggested("**Answers:** *Leo: saying no can be creative — they turned down the contract and a film director used their song. Asel: know where your things come from — three suppliers and local produce. Ruslan: the best leaders ask and listen; delegating isn't weakness.*\n\n**Sample opinion:** *Ruslan's — I need to delegate more. Next step: C1 Advanced!*"),
  ]),

  section("Final debate (optional)", [
    tip("TEACHER NOTES — the final debate of the course (optional, as in the programme). Use the full format from 11.4 if you have time. Motion: “This house would make learning two foreign languages compulsory at school.” A fitting ending: the student argues about the value of what they've spent years doing. Coin toss for sides; first vote; reply speeches; second vote. If there's no time, go straight to the final project — it's the main task today."),
    table("reply-speech"),
    sort("Which side does each argument support? Sort. 🧩", {
      "✅ for: two compulsory foreign languages": [
        "Languages open doors to jobs and study abroad.",
        "Learning languages trains memory and attention.",
        "It builds respect for other cultures.",
        "Children learn languages more easily when young.",
      ],
      "❌ against": [
        "Schools already have too many subjects.",
        "AI translation reduces the practical need.",
        "Forced learning can kill motivation.",
        "Good language teachers are hard to find for every school.",
      ],
    }),
  ]),

  section("Final project: My English story", [
    box(
      "🎤 Final project: My English story",
      "Prepare a **4–5 minute talk** (or record a video) about your path in English and your plans.\n\n**Include:**\n- 🪝 a hook: a short story, a mistake you'll never forget, a surprising moment\n- 🔙 where you started and the turning points on the way (*It wasn't until… that I…*)\n- 🧗 a difficulty and how you dealt with it (*Granted, … Be that as it may, …*)\n- 🌍 what English has given you — people, places, ideas, work\n- 🔮 your plans: an exam (C1 Advanced? C2 Proficiency?), study, work, travel, a new language (*By this time next year, I'll have…*)\n- 💥 a memorable ending — an inversion, a cleft sentence or a single powerful line\n\nUse everything from C1: emphasis, hedging, linkers, the passive, participle clauses.",
    ),
    order(
      "Put the parts of your talk in order.",
      [[
        "A hook: a short story or a surprising moment from your English journey.",
        "Where you started and the turning points along the way.",
        "A difficulty and how you dealt with it.",
        "What English has given you.",
        "Your plans for the future.",
        "One memorable final line — and a pause before it.",
      ].join("\n")],
      "lines",
    ),
    choose(
      "Make it memorable. Choose the strongest option for your talk.",
      "1. Opening: [*The first English sentence I ever said to a real person was a mistake.../Hello, today I will talk about my English./My name is… and I am a student.]\n2. Turning point: [*It wasn't until I failed my first exam that I started to really learn./Then I studied more./Then something happened.]\n3. Difficulty: [*Granted, I wanted to give up more than once. Be that as it may, …/It was difficult./Bad. Hard. Difficult.]\n4. Value: [*What English has given me, above all, is friends I'd never have met./English is good and useful./English good.]\n5. Plans: [*By this time next year, I'll have taken C1 Advanced./Maybe I will do an exam./I don't know my plans.]\n6. Ending: [*Never did I imagine that a language could change my life. ‖ It did./That's all, thank you./OK. Bye.]",
    ),
    text(
      "📝 Notes for “My English story”",
      "Write short notes (not full sentences!) for each part:\n\n- 🪝 **Hook:** …\n- 🔙 **Start and turning points:** It wasn't until… that…\n- 🧗 **A difficulty:** Granted, … Be that as it may, …\n- 🌍 **What English gave me:** What I value most is…\n- 🔮 **Plans:** By this time next year, I'll have… / I'm to…\n- 💥 **Final line:** Never have I… / What I've learned is…\n\nThen give your talk to your teacher. Look at your notes, not a script. Pause before the final line. ⏸️",
    ),
    suggested("**Sample notes:**\n- *Hook: \"The first English sentence I ever said to a real person was a mistake.\"*\n- *Turning point: failed first exam → started really learning*\n- *Difficulty: granted, wanted to give up; be that as it may…*\n- *Value: friends I'd never have met*\n- *Plans: C1 Advanced by next year*\n- *Ending: \"Never did I imagine that a language could change my life.\"*\n\n**Tip:** key words only; practice the first minute together."),
    tip("Give 10–15 minutes to prepare in class (or do it at home and present at the end). Record it if possible — a lovely “before and after” with the entry test. Feedback: celebrate first, then one thing to keep working on (for C2, or simply to keep the level)."),
  ]),

  section("Your C1 result", [
    trueFalse("Check yourself. Can you do it? True or false? ✅", [
      ["I can use emphasis — clefts, fronting and inversion — naturally.", true],
      ["I can hedge, distance myself and report opinions carefully.", true],
      ["I can lead a discussion, take part in an Oxford-style debate and give a reply speech.", true],
      ["I can write C1 essays, proposals, reports, reviews and formal letters.", true],
      ["I can read long, complex texts and follow natural, fast speech.", true],
      ["I know the format of C1 Advanced and my plan for the exam.", true],
    ]),
    box(
      "🎓 Congratulations — you've finished English C1!",
      "You've read about Dylan at Newport and Queen at Live Aid, quiet leaders and tough interviews, vanilla crises and untranslatable words. You've chaired discussions, debated with Points of Information, written like an examiner and spoken like yourself. 🎉\n\n**What's next?** Keep English in your daily life: read long articles, listen to podcasts, write, argue, joke. If you want a new challenge — C2 Proficiency is the next step. Or learn another language and feel, once again, what it's like to begin.\n\n*What we hope you'll keep is not every rule, but the confidence to say exactly what you mean — in a language that isn't your first.* 💬",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- say goodbye to the characters of English C1 👋\n- review the grammar and vocabulary of the whole course 🧠\n- present your final project: “My English story” 🎤\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      write("Final project (written version): “My English story” (220–260 words). Describe where you started, the turning points, a difficulty, what English has given you and your plans. Use at least six structures from C1 (a cleft sentence, an inversion, a participle clause, a reporting passive, a linker of concession, a precise comparison…).", 220),
      record("Final project: record your 4–5 minute talk “My English story”. 🎤", 300),
    ],
    "Homework: Final project",
  ),
  homework(
    [
      choose(
        "Final review. Choose.",
        "1. Not until I moved abroad [*did I understand/I understood/I did understand] how much I'd learned.\n2. It [*was my teacher who/was my teacher which/was my teacher whom] encouraged me.\n3. I [*needn't have worried/didn't need worry/needn't worried] — the exam went well.\n4. The course is said [*to be/being/having been] one of the hardest.\n5. [*Having finished/Finished/Have finished] the course, I feel ready for anything.\n6. It was hard, [*albeit/although/despite] worth it.",
      ),
      gaps(
        "Complete with one word.",
        "1. [What] I've learned most is to say exactly what I mean.\n2. Never [have] I enjoyed learning so much.\n3. Such [was] my progress that my friends noticed.\n4. I had my essays [checked] by a native speaker.\n5. Be that as it [may], I still make mistakes.\n6. My English is now every [bit] as useful as my first language at work.",
      ),
      order("Make sentences.", [
        "What I value most is the confidence.",
        "Rarely have I worked so hard.",
        "Having passed the test, she celebrated.",
        "It was a success, albeit a small one.",
        "The plan is said to have worked.",
      ]),
    ],
    "Homework: Final review",
  ),
]);
