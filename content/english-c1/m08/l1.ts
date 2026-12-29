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
  suggested,
  table,
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 8.1 They might have been working on… — G: modals with perfect continuous and perfect passive (might have been doing, can't have been told, must have been waiting), needn't have done vs didn't need to, would have had to, should have been doing. V: science and research (peer review, replicate, a hypothesis, a control group, rigorous, inconclusive, retract, serendipity, a fluke…). S: build a hypothesis about the past. Main format: accidental discoveries (quiz) + a long reading (Dr. Hart on the replication crisis, ~780 words) + TED-Ed video in class + a long listening (a mystery in Daniyar's lab, ~3:15) + BBC Learning English at home.
// Facts checked: Alexander Fleming noticed in 1928 that mold on a culture plate had killed bacteria (penicillin); Percy Spencer (Raytheon) noticed in the mid-1940s that a chocolate bar in his pocket had melted near a radar magnetron (the microwave oven); Wilhelm Röntgen discovered X-rays in 1895; Spencer Silver at 3M created a weak adhesive in 1968, and his colleague Art Fry later used it for a bookmark (the Post-it note). Open Science Collaboration (Science, 2015) — tried to replicate 100 psychology studies: 97% of the originals had reported significant results, but only about 36% of the replications did; Begley & Ellis (Nature, 2012) — scientists at the company Amgen could confirm the findings of only 6 of 53 "landmark" cancer studies; Daryl Bem's 2011 paper claiming evidence of precognition, and the failed attempts to replicate it, added to the debate; pre-registration — researchers publish their plan before collecting data.
// Vocabulary checked against A1–B2 and C1 modules 1–7: no repeats ("breakthrough", "bias", "groundbreaking" avoided — used before).
// Warm-up format: quiz (accidental discoveries) — after a sort in 7.4. Characters: Dr. Hart (a memory researcher, see 1.3 — the column), Daniyar, Ji-woo, Lucas (Seoul).
export default lesson("c1-8.1", "They might have been working on…", () => [
  section("Warm-up: Happy accidents", [
    box(
      "Today you will…",
      "- discover how some great inventions began as accidents 🧪\n- guess and judge what happened in the past: *They might have been working on… It can't have been checked… We needn't have…* 🔍\n- solve a mystery in a university lab 🕵️",
    ),
    quiz("How did it happen? Choose. 🔬", [
      { q: "In 1928, Alexander Fleming discovered penicillin when…", options: ["*mold on a forgotten dish killed the bacteria around it", "he spilled coffee on his notes", "a patient recovered by chance"] },
      { q: "In the 1940s, Percy Spencer got the idea for the microwave oven when…", options: ["*a chocolate bar in his pocket melted near radar equipment", "his kitchen caught fire", "he was trying to make popcorn"] },
      { q: "In 1895, Wilhelm Röntgen discovered…", options: ["*X-rays", "electricity", "radio"] },
      { q: "The Post-it note began with a glue that was…", options: ["*too weak — it didn't stick properly", "too strong", "poisonous"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Which story surprised you most? Why do you think “happy accidents” happen to some people and not others?\n- Have you ever discovered something useful by accident?\n- Do you trust scientific studies you read about in the news? Why / why not?",
    ),
    suggested("**Sample answers:**\n- *Penicillin — Fleming came back from holiday and noticed mold killing bacteria. Happy accidents happen to people who notice.*\n- *Yes — I burned some bread once and discovered it made great croutons!* 😄\n- *Only partly — one study is never enough.*"),
    tip("There's a lovely word for this: *serendipity* (it's in the vocabulary). Louis Pasteur's famous line fits too: *chance favors the prepared mind*. Keep the last question for the reading — it's about studies that couldn't be repeated."),
  ]),

  section("Vocabulary: Science and research", [
    words("Science and research", [
      ["a hypothesis", "💡 an idea that can be tested", "Their hypothesis was that sleep improves memory."],
      ["replicate", "🔁 repeat a study and get the same result"],
      ["peer review", "👥 checking of research by other experts before publication"],
      ["a control group", "⚖️ people in a study who don't get the treatment, for comparison"],
      ["rigorous", "📏 very careful and thorough"],
      ["flawed", "🧩 having a mistake or weakness"],
      ["inconclusive", "❔ not giving a clear result"],
      ["an anomaly", "📍 something different from what is normal or expected"],
      ["retract (a paper)", "↩️ officially withdraw it because it's wrong"],
      ["empirical", "🔬 based on observation or experiment, not theory"],
      ["serendipity", "🍀 finding something good by chance"],
      ["a fluke", "🎲 something that happens by luck, not skill"],
    ]),
    match("Match the sentences and the words.", [
      ["“Another lab did the same experiment and got the same result.”", "replicate"],
      ["“The journal withdrew the article after the data was found to be fake.”", "retract"],
      ["“One mouse behaved completely differently from all the others.”", "an anomaly"],
      ["“Half the volunteers received nothing, so we could compare.”", "a control group"],
      ["“We won once, but it was pure luck.”", "a fluke"],
      ["“The results don't prove anything either way.”", "inconclusive"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Before publication, every article goes through [peer] review.\n2. The method was [flawed]: the sample was far too small.\n3. Her research is famous for being careful and [rigorous].\n4. The discovery wasn't planned — it was pure [serendipity].\n5. We need [empirical] evidence, not just a good theory.\n6. Scientists test a [hypothesis] by trying to prove it wrong.",
    ),
    text("Use the new words. 🗣️", "- Have you ever believed a study that later turned out to be flawed?\n- What would you do with an anomaly in your own results?\n- Why is empirical evidence more convincing than expert opinion?"),
    suggested("**Sample answers:**\n- *Yes — the one about red wine being healthy.*\n- *Check my method, then report it honestly.*\n- *Because it can be tested and repeated.*"),
  ]),

  section("Reading: When science can't repeat itself", [
    tip("A long text (~780 words). First reading — 7 minutes: *What is the “replication crisis”, and what is being done about it?* Then the tasks. Ask the student to find five past modals and say whether each one is a guess, a criticism or a necessity."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["In the 2015 project, most of the original studies had reported significant results.", true],
        ["Most of the 100 psychology studies were successfully replicated.", false],
        ["Scientists at Amgen confirmed most of the 53 cancer studies they checked.", false],
        ["Dr. Hart thinks most researchers who published weak results were dishonest.", false],
        ["Pre-registration means publishing a study's plan before collecting data.", true],
        ["Dr. Hart believes the crisis has made science weaker overall.", false],
      ],
      {
        read: [
          "## 🔁 When science can't repeat itself",
          "*by Dr. Hart, a psychologist who studies memory*",
          "One of the first things I learned as a young researcher was that a single study proves very little. A result only becomes knowledge when other scientists, in other laboratories, can repeat the experiment and get the same answer. This is called *replication*, and it is one of the foundations of science. For a long time, most of us simply assumed it was happening. It turns out we needn't have been so confident.",
          "In 2015, a large group of researchers known as the Open Science Collaboration published the results of an ambitious project in the journal *Science*. They had tried to repeat 100 studies published in respected psychology journals, following the original methods as closely as possible. Almost all of the original studies — 97 percent — had reported significant results. In the repeated studies, only about 36 percent did. Many of the effects were much smaller than originally claimed, and some seemed to disappear altogether.",
          "Psychology was not alone. A few years earlier, in 2012, two scientists from the biotechnology company Amgen, Glenn Begley and Lee Ellis, described in *Nature* how their team had tried to confirm 53 \"landmark\" studies in cancer research before building new drugs on them. They could confirm the findings of only six. Similar worries have since been raised in medicine, economics and other fields. The phrase *replication crisis* entered the vocabulary of science.",
          "How could this have happened? It would be easy to blame fraud, and a small number of cases have indeed involved fake data, leading to papers being retracted. But in my experience, most researchers whose results could not be replicated weren't cheating. They must have been working under pressures that quietly pushed them in the wrong direction. Journals have long preferred exciting, positive results; a study that finds nothing is rarely published. Careers depend on publications. And researchers have a great deal of freedom in how they analyze their data: which participants to include, which measures to report, when to stop collecting. Each choice can seem reasonable on its own. Together, they can turn a fluke into what looks like a discovery.",
          "Many of those studies, in other words, can't have been designed to deceive anyone. They may have been rigorous by the standards of their time. But the samples were often small, the analyses flexible, and the reviewers — myself included, I'm sure — should have been asking harder questions. Peer review is valuable, but it was never designed to detect every problem. A reviewer reads a finished paper; they don't see the dozen analyses that were tried and quietly abandoned.",
          "Part of the wake-up call came from an unusual source. In 2011, the respected psychologist Daryl Bem published a paper in a major journal that appeared to show evidence of precognition — people sensing future events. The methods looked standard. The statistics looked normal. That was exactly what alarmed many scientists: if ordinary methods could \"prove\" something so unlikely, what else might they have been proving? Later attempts to replicate the findings failed.",
          "The good news is that science has responded, and in a very scientific way. One important change is *pre-registration*: researchers publish their hypothesis and their plan for analysis before they collect any data, so they can't quietly change it afterwards. Many journals now accept studies on the basis of their design, before the results are known, so that a careful study which finds nothing is just as publishable as one that finds something exciting. Researchers increasingly share their data and materials openly, so that anyone can check their work. And large teams now run the same experiment in many laboratories at once.",
          "When I explain all this to my students, some of them are disappointed. \"So we can't trust psychology?\" one asked me last year. My answer is the opposite. The replication crisis didn't reveal that science is broken; it revealed that science can correct itself. No other way of understanding the world has been so willing to check its own homework in public, admit its mistakes and change its methods.",
          "I sometimes think about my own early studies. Would they have survived today's standards? Some, probably not. That is uncomfortable. But I'd rather work in a field that asks that question openly than one that pretends it doesn't need to. 🔬",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why is replication important, according to Dr. Hart?", options: ["*A result only becomes knowledge when others can repeat it.", "It makes studies cheaper.", "Journals require two identical studies."] },
      { q: "What does Dr. Hart think was the main cause of the crisis?", options: ["*pressures and flexible choices, not usually fraud", "widespread cheating", "lazy students"] },
      { q: "Why did Bem's 2011 paper alarm many scientists?", options: ["*Ordinary methods seemed to “prove” something very unlikely.", "It was retracted immediately.", "It used fake data."] },
      { q: "What is one way journals have changed?", options: ["*They accept some studies based on their design, before the results.", "They publish only positive results.", "They stopped peer review."] },
      { q: "What is Dr. Hart's final view?", options: ["*The crisis shows that science can correct itself.", "Psychology can't be trusted.", "Science is broken."] },
    ]),
    gaps(
      "Find words in the column.",
      "1. the basic ideas something is built on: [foundations]\n2. very important, marking a turning point (adjective, in quotes): [landmark]\n3. make someone believe something false: [deceive]\n4. stopped doing, given up: [abandoned]\n5. knowing about future events before they happen: [precognition]\n6. something that makes people realize a problem: a wake-up [call]",
    ),
    text("Talk about the text.", "- What did the Open Science Collaboration try to do, and what does Dr. Hart mean by \"we needn't have been so confident\"?\n- Why might published studies fail to replicate?\n- How should ordinary readers treat a headline that says \"Scientists prove…\"?"),
    suggested("**Sample answers:**\n- *They tried to repeat 100 published psychology studies — many results didn't hold up.*\n- *Small samples, pressure to publish surprising findings, and chance.*\n- *As one study, not a fact — wait for it to be repeated.*"),
  ]),

  section("Video: Is there a reproducibility crisis?", [
    video("Watch: TED-Ed — Is there a reproducibility crisis in science? (Matt Anticole).", "FpCrY7x5nEE"),
    text(
      "After the video: talk about it.",
      "- What reasons for the crisis does the video give? Are they the same as Dr. Hart's?\n- What does the video say about p-values and “p-hacking”? Explain in simple words.\n- What solutions are mentioned?\n- Will this change the way you read science news? How?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Pressure to publish, small samples, journals preferring exciting results.*\n- *A p-value shows how likely a result is by chance; p-hacking means trying many analyses until something looks \"significant\".*\n- *Pre-registering studies, sharing data, repeating experiments.*\n- *Yes — I'll ask \"Has it been replicated?\"*"),
    tip("Ask the student to summarize the video using past modals: *The researchers might have been… The data can't have been… They should have been…*"),
  ]),

  section("Grammar: Modals in the past — advanced", [
    quiz("Notice the rule 🔍 Look: “They must have been working under pressure.” · “Many studies can't have been designed to deceive.” · “We needn't have been so confident.”", [
      { q: "“must have been working” is about…", options: ["*an action in progress in the past — a confident guess", "a rule in the past", "a future plan"] },
      { q: "“can't have been designed” is…", options: ["*passive: it's impossible that someone designed them that way", "active: they couldn't design", "a criticism"] },
      { q: "“We needn't have been so confident” means…", options: ["*We were confident, but it wasn't necessary / justified.", "We weren't confident.", "We must be confident."] },
    ]),
    table("complex-modals"),
    choose(
      "Choose the correct option.",
      "1. The lights were on all night. Someone [*must have been working/must work/must working] late.\n2. The file [*can't have been deleted/can't have deleted/can't been deleted] — it's still in the folder.\n3. We [*needn't have bought/didn't need buy/needn't bought] so much equipment — half of it is still in boxes.\n4. Without the grant, the lab [*would have had to close/would have to closed/will have had to close].\n5. You [*should have been wearing/should wear/should been wearing] goggles during the experiment!\n6. She [*might have been told/might have told/might been told] about the change — check with her.\n7. They [*didn't need to/needn't to/didn't needed to] book — the room was free.\n8. He looked exhausted. He [*must have been studying/must be studied/must been studying] all night.",
    ),
    gaps(
      "Complete with the right form of the verb in brackets.",
      "1. The samples [must have been left/must've been left] outside the fridge — they're warm. (must / leave — passive)\n2. You [needn't have waited/need not have waited] for me — I had my keys. (needn't / wait)\n3. The guard [can't have been sleeping/cannot have been sleeping] — he saw everything. (can't / sleep — continuous)\n4. If the test had failed, we [would have had to start] again. (would / have to / start)\n5. The data [might have been changed] by mistake. (might / change — passive)\n6. You [should have been taking/should've been taking] notes during the lecture! (should / take — continuous)",
    ),
    drag(
      "Complete the lab report with the words.",
      "The results were unexpected. The samples [must] have been contaminated, because the temperature was too high. Someone [might] have been using the room for another experiment. The fridge [can't] have been closed properly. We [needn't] have repeated the first test — it was fine. In future, staff [should] have been told about the new rules. Without the backup, we would have [had] to start again.",
      ["mustn't", "needs", "has"],
    ),
    tip("Say it right: in fast speech these forms are very reduced: *must've been working* /ˈmʌstəvbɪnˈwɜːkɪŋ/, *can't've been told*. Stress the main verb and the modal: *She MUST have been WAITing.*"),
  ]),

  section("Listening: The ruined experiment", [
    tip("A long listening — about 3 minutes 15 seconds. In Seoul, Daniyar's experiment has been ruined overnight. He, Ji-woo and Lucas try to work out what happened. First listen: *What do they finally discover?* Second listen: the tasks. Ask the student to note past modals."),
    ...listening(
      "Listen to Daniyar, Ji-woo and Lucas trying to solve a mystery in the lab.",
      "**Daniyar:** I don't believe this. Three weeks of work, and every sample is ruined.\n\n**Ji-woo:** What happened?\n\n**Daniyar:** That's the problem — I don't know. I left everything at nine last night, sealed, in the cold room. This morning the temperature log shows it went up to twenty-five degrees at about two a.m. and stayed there for four hours.\n\n**Lucas:** Could the cooling system have failed?\n\n**Daniyar:** It can't have failed completely, because by six it was working again. And the technicians say there was no alarm.\n\n**Ji-woo:** Then someone must have switched it off. Or opened the door.\n\n**Daniyar:** At two in the morning?\n\n**Lucas:** Some people work at two in the morning. Minho from the next lab does — he's always here at strange hours.\n\n**Daniyar:** Minho can't have been here last night. He's at a conference in Busan.\n\n**Ji-woo:** OK, let's be scientific about this. What do we know for certain?\n\n**Daniyar:** The temperature went up at two. The door log shows nobody used a card to enter between ten p.m. and seven a.m.\n\n**Lucas:** So nobody came in.\n\n**Ji-woo:** Or somebody came in who didn't need a card. The cleaners have keys, don't they?\n\n**Daniyar:** They do, but they're not supposed to enter the cold room. They clean the corridor.\n\n**Ji-woo:** \"Not supposed to\" isn't the same as \"didn't\".\n\n**Daniyar:** True. But they've worked here for years, and nothing like this has ever happened. If they'd been opening the cold room, we would have noticed problems long before now.\n\n**Ji-woo:** Unless they'd never had a reason to open it before. Maybe the light was left on, or there was a strange noise.\n\n**Daniyar:** You've been watching too many detective series.\n\n**Lucas:** Wait. Was there any work being done in the building last night? Electricians, anything like that?\n\n**Daniyar:** Actually… there was an email last week. Something about maintenance on the power supply. I didn't read it properly.\n\n**Ji-woo:** Daniyar!\n\n**Daniyar:** I know, I know. I should have been paying more attention. Let me find it… Here. \"Planned power maintenance, night of the fourteenth, between two and six a.m. Cold rooms will run on backup power.\"\n\n**Lucas:** So they must have been working on the power at exactly the time the temperature went up.\n\n**Ji-woo:** But it says the cold rooms run on backup power.\n\n**Daniyar:** Unless the backup didn't work for every room. Mine's the old one at the end of the corridor. It might have been forgotten.\n\n**Lucas:** Or it might never have been connected to the backup at all. It's a very old room.\n\n**Daniyar:** If that's true, then I needn't have spent the last hour suspecting the cleaners.\n\n**Ji-woo:** You did suspect them a bit.\n\n**Daniyar:** A tiny bit. I'm sorry, cleaners.\n\n**Lucas:** So what now?\n\n**Daniyar:** I'll email the technicians and ask whether my room was on the backup. If it wasn't, someone should have warned us. If I'd known, I would have had to move the samples to another room, but at least they'd be safe.\n\n**Ji-woo:** And the experiment?\n\n**Daniyar:** I'll have to start again. Three weeks.\n\n**Lucas:** Look on the bright side. At least you've got a perfect control group: samples that were definitely kept at twenty-five degrees for four hours.\n\n**Daniyar:** That's… actually not a terrible idea. If I compare them with the new samples, I might be able to see exactly what heat does to them.\n\n**Ji-woo:** Serendipity!\n\n**Daniyar:** Let's not call it serendipity until I've slept. Coffee first. Then emails. Then a very long, very boring reading of every email the department sends me.",
    ),
    quiz("Listen and choose.", [
      { q: "What happened to Daniyar's samples?", options: ["*The temperature in the cold room rose for four hours at night.", "Someone stole them.", "They were thrown away by the cleaners."] },
      { q: "Why can't it have been Minho?", options: ["*He was at a conference in Busan.", "He doesn't have a key.", "He never works at night."] },
      { q: "What did Daniyar ignore last week?", options: ["*an email about planned power maintenance", "a message from his professor", "an alarm"] },
      { q: "What is their final explanation?", options: ["*The old cold room might not have been on backup power.", "The cleaners opened the door.", "Daniyar left the door open."] },
      { q: "What is Lucas's idea?", options: ["*Use the ruined samples for comparison.", "Throw everything away.", "Ask for a new lab."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Daniyar had been working on the experiment for three weeks.", true],
      ["The door log shows several people entering at night.", false],
      ["The cleaners are supposed to clean inside the cold room.", false],
      ["The maintenance was planned between two and six a.m.", true],
      ["Daniyar admits he suspected the cleaners a little.", true],
      ["Daniyar decides not to repeat the experiment.", false],
    ]),
    gaps(
      "Complete the sentences from the conversation.",
      "1. It [can't] have failed completely, because by six it was working again.\n2. Then someone [must] have switched it off.\n3. I should have been [paying] more attention.\n4. They must have been [working] on the power at exactly the time the temperature went up.\n5. I [needn't] have spent the last hour suspecting the cleaners.\n6. If I'd known, I would have [had] to move the samples.",
    ),
    text("Talk about the listening.", "- What happened to Daniyar's samples?\n- Why can't it have been Minho? Who else might have entered?\n- What's your theory?"),
    suggested("**Answers:** *The cold room temperature went up to 25° at about 2 a.m. for four hours; nobody used a card. Minho was at a conference in Busan. The cleaners have keys, though they're not supposed to enter the cold room.*\n\n**Sample theory:** *A cleaner must have opened the door to unplug something — or the system might have been restarted for maintenance.*"),
  ]),

  section("Let's talk: What happened?", [
    text(
      "Build a hypothesis 🕵️",
      "Read the situations. Suggest at least **three** explanations for each, from most to least likely. Use advanced past modals.\n\n1. A famous study is retracted ten years after publication.\n2. Your neighbor's car has been parked in the same place for a month, covered in leaves.\n3. You arrive at the office, and all the plants have died over the weekend.\n4. A scientist's results are perfect — every experiment works exactly as predicted.\n5. A whole class gets 100% on a very difficult test.\n\nUse: *must have been -ing / can't have been + V3 / might have been told / would have had to / needn't have…*\n\nThen your teacher gives a “secret answer” for one situation — whose hypothesis was closest?",
    ),
    suggested("**Sample answers:**\n1. *The data must have been faked. / The researchers might have made an honest mistake. / Other scientists can't have been able to repeat the results.*\n2. *The neighbor might have gone abroad. / He must have been taken to hospital. / The car could have broken down.*\n\n**Check:** advanced past modals: *must have been -ing, can't have been + past participle, might have had to…*"),
    tip("Situation 4 is a good link to the reading — perfect results are often a warning sign. Encourage the student to rank hypotheses by probability (*must > might > can't*) and to use the continuous and passive forms, not only *must have done*. In a group: teams compete for the most creative and the most likely explanation."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "He must have been ___ all night — he looks exhausted.", options: ["*working", "worked", "work"] },
      { q: "The letter can't have been ___ — it's still on the desk.", options: ["*sent", "sending", "send"] },
      { q: "Finding something good by chance is ___.", options: ["*serendipity", "a hypothesis", "peer review"] },
      { q: "Repeating a study to get the same result is to ___ it.", options: ["*replicate", "retract", "review"] },
    ]),
    box(
      "Phrase of the day: chance favors the prepared mind",
      "🍀 Louis Pasteur's famous idea: lucky discoveries happen to people who are ready to notice them. Fleming noticed the mold; Daniyar noticed his ruined samples could be useful.\n\n*When did luck help you — because you were prepared?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- discover how some great inventions began as accidents 🧪\n- guess and judge what happened in the past: *They might have been working on… It can't have been checked… We needn't have…* 🔍\n- solve a mystery in a university lab 🕵️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — How to use modals of deduction and speculation (6 Minute Grammar).", "TWw8We_ElLo"),
      choose(
        "Choose.",
        "1. The road is wet. It [*must have been raining/must rain/must been raining] during the night.\n2. The results [*can't have been checked/can't have checked/can't been checked] — there are obvious mistakes.\n3. We [*needn't have taken/didn't need take/needn't took] a taxi — the hotel was next door.\n4. She [*might have been sleeping/might sleep/might been sleeping] when you called.\n5. Without help, I [*would have had to/would had to/will have had to] do everything myself.\n6. You [*should have been listening/should listen/should been listening] instead of talking!\n7. The window [*must have been left/must have left/must been left] open by the cleaners.\n8. I [*didn't need to/needn't to/didn't needed to] wake up early — it was Sunday.",
      ),
      gaps(
        "Rewrite the sentences. Use the words in brackets.",
        "1. I'm sure he was lying. (must) → He [must have been lying].\n2. It's impossible that they were told about the change. (can't) → They [can't have been told] about the change.\n3. We brought umbrellas, but it didn't rain. (needn't) → We [needn't have brought] umbrellas.\n4. Perhaps she was working from home. (might) → She [might have been working] from home.\n5. It was necessary for them to cancel the trip, but they didn't. (should) → They [should have canceled/should've canceled] the trip.\n6. If the bus hadn't come, walking would have been necessary. (had to) → We would [have had to walk].",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["replicate", "repeat and get the same result"],
        ["rigorous", "very careful and thorough"],
        ["flawed", "having a weakness or mistake"],
        ["inconclusive", "not giving a clear result"],
        ["an anomaly", "something different from normal"],
        ["retract", "officially withdraw"],
      ]),
      write(
        "Write an article (220–260 words) for a student science magazine: “Can we trust what we read about science?” Use ideas from Dr. Hart's column and the video. Give practical advice to readers and use at least four advanced past modals.",
        220,
        { read: "*Useful:* Researchers might have been… · The results can't have been… · Journals should have been… · Before you share a study, ask… · It would be wise to…" },
      ),
      record("Record a 1–2 minute story: a small mystery from your life and your best explanation of what must have happened. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
