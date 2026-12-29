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

// 6.1 The reduction of emissions — G: nominalization (reduce → the reduction of), complex noun phrases (a widely held belief, a long-term solution), academic style. V: the environment at C1 (carbon-neutral, offset, greenwashing, decarbonize, desertification…). S: rewrite "everyday" into "academic". Main format: climate facts (quiz) + a long reading (the Aral Sea, ~790 words) + BBC News video in class + a long listening (Dana helps Ruslan rewrite a grant application, ~3:20).
// Facts checked: the Paris Agreement (2015) — to keep global warming well below 2°C and to pursue efforts to limit it to 1.5°C; Copernicus (January 2025) — 2024 was the first calendar year in which the global average temperature was more than 1.5°C above the pre-industrial level; the Aral Sea — once one of the four largest lakes in the world, fed by the Amu Darya and the Syr Darya; from the 1960s, much of the rivers' water was diverted to irrigate cotton and other crops; by the late 1980s the sea had split into the North (Small) Aral and the South (Large) Aral; the eastern basin of the South Aral dried up completely in 2014 (NASA satellite images); the dry seabed (the Aralkum desert) produces salty dust storms; Kazakhstan built the Kokaral dam (completed in 2005, with World Bank support): the level of the North Aral rose, salinity fell, fish returned and fishing restarted around Aralsk.
// Warm-up format: quiz (climate facts) — after a match in 5.4. Characters: Ruslan (mountain safety center, "Clean Mountains" project), Dana (an editor).
export default lesson("c1-6.1", "The reduction of emissions", () => [
  section("Warm-up: Planet facts", [
    box(
      "Today you will…",
      "- find out what happened to the Aral Sea — and how part of it came back 🌊\n- write and speak in academic style: *the reduction of emissions, a widely held belief, a long-term solution* 📚\n- turn everyday sentences into “scientific” ones — and back again 🔄",
    ),
    quiz("How much do you know? Choose. 🌍", [
      { q: "The Paris Agreement (2015) aims to keep global warming…", options: ["*well below 2°C, ideally 1.5°C", "below 5°C", "exactly at today's level"] },
      { q: "According to Copernicus, which was the first calendar year more than 1.5°C warmer than the pre-industrial level?", options: ["*2024", "2000", "1990"] },
      { q: "The Aral Sea was once…", options: ["*one of the four largest lakes in the world", "the smallest sea in Asia", "a man-made reservoir"] },
      { q: "What did Kazakhstan build in 2005 to save the northern part of the Aral Sea?", options: ["*a dam", "a canal from the Caspian Sea", "a desalination plant"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Which environmental problem do you notice most where you live: air, water, waste, heat, something else?\n- What have you changed in your own life for environmental reasons — if anything?\n- Who should do the most: governments, companies or individuals?",
    ),
    suggested("**Sample answers:**\n- *Air pollution in winter — the smog is terrible.*\n- *I've stopped buying bottled water and I take the metro.*\n- *Governments and companies — individuals can only do so much.*"),
    tip("The answers come from the reading and the video. Note how the student talks about the topic now — probably with verbs (*we should reduce…*). The grammar section shows how academic English uses nouns instead (*the reduction of…*)."),
  ]),

  section("Vocabulary: The environment", [
    words("The environment", [
      ["carbon-neutral", "⚖️ adding no extra CO₂ to the atmosphere overall", "The company aims to be carbon-neutral by 2035."],
      ["offset", "🌳 balance something bad with something good, e.g. emissions with planting trees"],
      ["greenwashing", "🎭 making a company look more eco-friendly than it really is"],
      ["decarbonize", "🔌 reduce or remove the CO₂ that something produces"],
      ["a net-zero target", "🎯 a goal to add no more greenhouse gases than you remove"],
      ["deplete", "📉 use up a resource"],
      ["irrigation", "💧 bringing water to fields through channels"],
      ["desertification", "🏜️ the process of fertile land turning into desert"],
      ["biodiversity", "🦋 the variety of plants and animals in a place"],
      ["water scarcity", "🚱 not having enough clean water for everyone's needs"],
      ["stave off", "🛡️ prevent something bad from happening, at least for a while"],
      ["irreversible", "🔒 impossible to change back"],
    ]),
    match("Match the sentences and the words.", [
      ["“Year by year, the fields around the old sea are turning into sand.”", "desertification"],
      ["“Farmers bring river water to their fields through canals.”", "irrigation"],
      ["“The airline's ads are full of leaves and blue skies, but it hasn't cut its emissions at all.”", "greenwashing"],
      ["“Some of the damage can never be undone.”", "irreversible"],
      ["“I fly to Seoul twice a year, so I pay to plant trees to balance it.”", "offset"],
      ["“This forest is home to 300 species of birds.”", "biodiversity"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Many countries have set a net-[zero] target for 2050.\n2. Steel is one of the hardest industries to [decarbonize].\n3. Overfishing has [depleted] the fish stocks in many seas.\n4. In some regions, water [scarcity] is already a daily problem.\n5. New dams helped to stave [off] the crisis for a few years.\n6. The festival claims to be carbon-[neutral], but it's hard to check.",
    ),
    text("Use the new words. 🗣️", "- Give an example of greenwashing you've noticed.\n- Is it possible for a city like yours to become carbon-neutral? What would it take?\n- Which environmental damage is irreversible, and which can still be repaired?"),
    suggested("**Sample answers:**\n- *A \"green\" bottle that's still single-use plastic.*\n- *Clean heating instead of coal, and better transport.*\n- *Extinct species are lost; rivers and seas can partly recover.*"),
  ]),

  section("Reading: The sea that came back — partly", [
    tip("A long text (~790 words). First reading — 7 minutes: *What caused the disaster, and what has been saved?* Then the tasks. Ask the student to find six nominalizations (nouns made from verbs or adjectives)."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["The Aral Sea is fed by two large rivers.", true],
        ["The sea shrank mainly because of a natural drought.", false],
        ["By the late 1980s, the sea had split into a northern and a southern part.", true],
        ["The eastern basin of the southern sea dried up completely in 2014.", true],
        ["The dam saved the whole Aral Sea.", false],
        ["Fishing has restarted in the northern part.", true],
        ["The writer thinks the recovery of the North Aral solves the problem completely.", false],
      ],
      {
        read: [
          "## 🌊 The sea that came back — partly",
          "Few environmental disasters are as visible as the disappearance of the Aral Sea. Photographs of rusting fishing boats lying in the sand, kilometers from the nearest water, have become one of the best-known images of the damage that human activity can cause. Yet the story of the Aral Sea is not only a story of loss. In its northern part, it is also one of the most remarkable examples of environmental recovery in the world.",
          "Until the middle of the twentieth century, the Aral Sea, which lies on the border between Kazakhstan and Uzbekistan, was one of the four largest lakes on Earth. It was fed by two great rivers, the Amu Darya and the Syr Darya, which carry water from the mountains of Central Asia across the desert. The sea supported a large fishing industry, and towns such as Aralsk in Kazakhstan and Moynaq in Uzbekistan depended on it.",
          "The decline began in the 1960s. As part of a large-scale plan for the expansion of agriculture, Soviet planners diverted much of the water of both rivers into irrigation canals, mainly for the cultivation of cotton. The canals were often unlined, so a significant proportion of the water was lost before it reached the fields. With the reduction in the flow of the rivers, the sea began to shrink. By the late 1980s, it had split into two separate bodies of water: the small North Aral Sea in Kazakhstan and the much larger South Aral Sea, most of which lies in Uzbekistan.",
          "The consequences of this shrinkage were severe. As the water retreated, its salinity increased, and most of the native fish species disappeared. The fishing industry collapsed, and with it the economic basis of entire communities. The exposed seabed, now often called the Aralkum desert, became a source of dust storms carrying salt and the residues of agricultural chemicals across the region. The local population has reported serious health problems, which many researchers link to the deterioration of the environment. In 2014, satellite images showed that the eastern basin of the South Aral Sea had dried up completely.",
          "The northern sea, however, followed a different path. In the 1990s, local attempts to separate it from the southern part with a simple earth dam failed when the dam collapsed. The turning point came in 2005, when Kazakhstan completed the Kokaral dam, a solid structure built with the support of the World Bank. Its purpose was simple: to prevent the water of the Syr Darya from flowing south into the larger, dying sea and to keep it in the north instead.",
          "The results exceeded many expectations. The water level of the North Aral rose, the shoreline moved closer to some abandoned villages, and the salinity of the water fell. Freshwater fish species gradually returned, and commercial fishing, which had almost ceased, restarted in the area around Aralsk. For a region associated for decades with environmental catastrophe, the revival of fishing represented not only an economic improvement but also a significant source of hope.",
          "It would be misleading, however, to describe this as a complete recovery. The North Aral is only a small fraction of the original sea, and the Kokaral dam, by its very nature, means the abandonment of the southern basin. The South Aral continues to shrink, and the problems of dust, salt and health in the wider region remain unresolved. Moreover, the recovery of the north depends entirely on the continued availability of water from the Syr Darya — water which is also needed by farms and cities upstream, and which may become scarcer as a result of climate change and the gradual loss of mountain glaciers.",
          "Experts draw two main lessons from the story. The first concerns the speed of destruction compared with the slowness of repair: decades of careless water management created a disaster that may never be fully reversed. The second is more encouraging. The northern recovery demonstrates that targeted, well-designed intervention can produce real improvement within a relatively short period — in this case, a few years rather than generations. The implementation of a solution, rather than the mere discussion of one, made the difference.",
          "Visitors to Aralsk today can still see the rusting ships of the old fleet. But a few kilometers further on, if the water level is high enough, they may also see something that seemed impossible thirty years ago: fishermen bringing in their nets. 🎣",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why did the Aral Sea begin to shrink?", options: ["*River water was diverted for irrigation, mainly for cotton.", "There was a long natural drought.", "The rivers changed direction by themselves."] },
      { q: "What was one consequence of the shrinkage?", options: ["*Salty dust storms from the dry seabed", "More fish in the sea", "Lower salinity"] },
      { q: "What was the purpose of the Kokaral dam?", options: ["*to keep the Syr Darya's water in the northern sea", "to produce electricity", "to save the southern sea"] },
      { q: "Why is the recovery “partial”?", options: ["*The south continues to shrink, and the north depends on river water that may become scarcer.", "The dam collapsed again.", "Fishing never restarted."] },
      { q: "What is the more encouraging lesson?", options: ["*Well-designed action can bring real improvement quickly.", "Disasters always reverse themselves.", "Agriculture should be stopped."] },
    ]),
    gaps(
      "Find nouns in the article. Write the noun form.",
      "1. disappear → the [disappearance] of the Aral Sea\n2. expand → the [expansion] of agriculture\n3. cultivate → the [cultivation] of cotton\n4. deteriorate → the [deterioration] of the environment\n5. abandon → the [abandonment] of the southern basin\n6. implement → the [implementation] of a solution",
    ),
    text("Talk about the text.", "- What happened to the Aral Sea, and what has been achieved in its northern part?\n- Why is the recovery only partial?\n- Who should pay for repairing environmental damage done decades ago?"),
    suggested("**Sample answers:**\n- *It shrank dramatically after its rivers were diverted; in the north, water levels and fishing have recovered.*\n- *Because the southern part still receives too little water.*\n- *Governments together — the damage crossed borders, so the solution must too.*"),
  ]),

  section("Video: Aral Sea — a man-made disaster", [
    video("Watch: BBC News — Aral Sea: Man-made environmental disaster.", "FzvEW1FHc60"),
    text(
      "After the video: talk about it.",
      "- What do the images show that the article can't?\n- Which details from the video match the article? Is anything different?\n- Retell the story of the Aral Sea in 1 minute — first in everyday English, then in academic style (*The diversion of water for irrigation led to…*).\n- Is there an environmental problem in your region that could be “partly reversed” like the North Aral?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Ships lying in the desert, the size of the dried sea, dust storms.*\n- *Both describe the diversion of rivers for cotton; numbers may differ slightly.*\n- *Everyday: \"They took the river water for cotton, and the sea dried up.\" Academic: \"The diversion of water for irrigation led to the gradual disappearance of the sea.\"*\n- *The air pollution in Almaty / the shrinking of Lake Balkhash.*"),
    tip("The two versions of the retelling are the point of the lesson. Note good nominalizations and help the student turn verbs into nouns: *the sea shrank → the shrinking of the sea; people left → the departure of the population*."),
  ]),

  section("Grammar: Nominalization", [
    quiz("Notice the rule 🔍 Look: “With the reduction in the flow of the rivers, the sea began to shrink.” · “The implementation of a solution made the difference.” · “a large-scale plan”", [
      { q: "“The reduction in the flow” is based on which verb?", options: ["*reduce", "reach", "produce"] },
      { q: "Why do academic texts use nouns like “the implementation of”?", options: ["*They sound objective and pack a lot of information into one phrase.", "They are shorter in every case.", "They are more emotional."] },
      { q: "“A large-scale plan” means…", options: ["*a plan on a large scale", "a plan about fish", "a very old plan"] },
    ]),
    table("nominalization"),
    choose(
      "Choose the correct option.",
      "1. The [*reduction/reducing of/reduce] emissions is a priority.\n2. There has been a significant [*increase in/increase of/increasing] temperatures.\n3. The [*destruction/destroyment/destroying of] of forests threatens biodiversity.\n4. The government announced the [*introduction/introducing/introduce] of a new tax.\n5. A [*lack of/lack in/lack on] investment has slowed progress.\n6. This is a [*widely held/wide held/widely holding] belief.\n7. We need a [*long-term/long-terms/longly-term] solution.\n8. The [*failure/fail/failing of] of the first dam was a disappointment.",
    ),
    gaps(
      "Rewrite in academic style. Complete with a noun phrase.",
      "1. Cities are growing quickly. → The [rapid growth] of cities…\n2. People are not aware of the problem. → A [lack of awareness] of the problem…\n3. The factory closed, so many people lost their jobs. → The [closure] of the factory led to job losses.\n4. We must protect wetlands. → The [protection] of wetlands is essential.\n5. Temperatures rose dramatically. → There was a [dramatic rise/dramatic increase] in temperatures.\n6. It is important that we act now. → The [importance] of immediate action cannot be overstated.",
    ),
    drag(
      "Complete the abstract of a research paper with the words.",
      "This study examines the [impact] of glacier loss on water supply in the region. Our [analysis] shows a steady [decline] in the volume of glaciers since the 1950s. The [consequences] for agriculture are likely to be significant. We recommend the [introduction] of water-saving technologies and the [development] of a long-term adaptation plan.",
      ["impacts on", "analyze", "declined"],
    ),
    tip("Say it right: in noun phrases the stress usually falls on the main noun or the last important word: *the reDUCtion of eMISsions, a LONG-term soLUtion*. Read the abstract above aloud, slowly and clearly, like a scientist at a conference."),
  ]),

  section("Listening: The grant application", [
    tip("A long listening — about 3 minutes 20 seconds. Ruslan wants money from an environmental fund for his Clean Mountains project. Dana, an editor, helps him rewrite his application in the right style. First listen: *What's wrong with Ruslan's first version?* Second listen: the tasks. Note examples of nominalization."),
    ...listening(
      "Listen to Dana helping Ruslan with his grant application.",
      "**Ruslan:** Thanks for helping, Dana. The deadline's on Friday, and the foundation says applications must be \"clear, evidence-based and professional\". Mine is… enthusiastic.\n\n**Dana:** Read me the first paragraph.\n\n**Ruslan:** OK. \"Every summer, we take groups of teenagers into the mountains and we pick up loads of rubbish, like really loads. Last year we got more than two tonnes. The kids love it and they learn a lot. We want more money so we can do it more.\"\n\n**Dana:** It's honest. I like the teenagers. But it sounds like a message to a friend, not a document for a committee.\n\n**Ruslan:** That's what I was afraid of. How do I fix it?\n\n**Dana:** Let's start with the facts, and turn some of your verbs into nouns. Instead of \"we pick up rubbish\", we say \"the project focuses on the collection of waste\". Instead of \"we got more than two tonnes\", we say \"the collection of over two tonnes of waste in a single season\".\n\n**Ruslan:** \"The collection of\". It sounds very serious.\n\n**Dana:** It's supposed to. Committees read hundreds of these. Nouns make it sound objective — as if it's not just your opinion. Now, \"the kids love it and they learn a lot\". What exactly do they learn?\n\n**Ruslan:** How to read a map. What to pack. How to stay safe. And they start caring about the mountains.\n\n**Dana:** So: \"Participants develop practical navigation and safety skills, as well as a greater awareness of environmental issues.\"\n\n**Ruslan:** \"A greater awareness of environmental issues.\" That's exactly what I meant, but I'd never say it like that.\n\n**Dana:** You don't have to say it. You have to write it. Next: why does the project matter? Give them the bigger picture.\n\n**Ruslan:** Well, the glaciers near the city are getting smaller every year. You can see it with your own eyes. And there are more tourists every summer, so there's more rubbish, and the paths are getting damaged.\n\n**Dana:** Good. In academic style: \"The region faces increasing pressure owing to the continued retreat of mountain glaciers and a significant rise in the number of visitors.\"\n\n**Ruslan:** Wait, is \"the continued retreat of glaciers\" accurate? I don't have the exact figures.\n\n**Dana:** Then we don't invent them. We say \"a well-documented retreat\" and refer to published research. Never put a number in an application that you can't prove. That's the fastest way to lose a committee's trust.\n\n**Ruslan:** Agreed. And the money?\n\n**Dana:** Not \"we want more money so we can do it more\". Say exactly what the money is for. How many groups? How many teenagers?\n\n**Ruslan:** Right now, eight groups a summer, about a hundred teenagers. With the grant, we could do fifteen groups and buy proper equipment.\n\n**Dana:** So: \"The requested funding will enable the expansion of the program from eight to fifteen groups per season and the purchase of essential safety equipment.\"\n\n**Ruslan:** It's very good. But it doesn't sound like me any more.\n\n**Dana:** That's fine for the application. But here's my advice: keep one sentence that sounds like you. Committees are human too. Put it at the end.\n\n**Ruslan:** Such as?\n\n**Dana:** The thing you said to me last year. About why you do it.\n\n**Ruslan:** \"The mountains saved my life once. This is how I say thank you.\"\n\n**Dana:** That one. Exactly as you said it. After three pages of nominalizations, it'll be the sentence they remember.\n\n**Ruslan:** Dana, you're brilliant.\n\n**Dana:** I know. Coffee's on you. And send me the second draft by Wednesday.",
    ),
    quiz("Listen and choose.", [
      { q: "What is wrong with Ruslan's first version?", options: ["*It sounds like a message to a friend, not a professional document.", "It's too short.", "It has too many numbers."] },
      { q: "Why does Dana turn verbs into nouns?", options: ["*Nouns make the text sound objective.", "Nouns are easier to spell.", "The foundation asked for nouns."] },
      { q: "What does Dana say about the glacier figures?", options: ["*Never use a number you can't prove; refer to published research.", "Invent approximate figures.", "Remove the glaciers from the application."] },
      { q: "What would the grant pay for?", options: ["*more groups and safety equipment", "a new office", "Ruslan's salary"] },
      { q: "What is Dana's final advice?", options: ["*Keep one personal sentence at the end.", "Make everything formal.", "Write the application in Kazakh."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The deadline is on Friday.", true],
      ["Last year, the project collected more than two tonnes of waste.", true],
      ["Ruslan has exact figures for the glacier retreat.", false],
      ["The project currently runs fifteen groups a summer.", false],
      ["Dana thinks committees are not influenced by personal stories.", false],
      ["Ruslan has to send the second draft by Wednesday.", true],
    ]),
    gaps(
      "Complete the phrases from the conversation.",
      "1. The project focuses on the [collection] of waste.\n2. Participants develop a greater [awareness] of environmental issues.\n3. The region faces increasing pressure owing to the continued [retreat] of mountain glaciers.\n4. … and a significant [rise] in the number of visitors.\n5. The requested funding will enable the [expansion] of the program.\n6. … and the [purchase] of essential safety equipment.",
    ),
    text("Talk about the listening.", "- What's wrong with Ruslan's first paragraph?\n- How does Dana make it sound more professional?\n- Rewrite one sentence about your own work in academic style."),
    suggested("**Answers:** *It sounds like a message to a friend, not a document for a committee. She turns verbs into nouns (\"the collection of over two tonnes of waste\") and asks for precise facts instead of \"they learn a lot\" — nouns sound objective.*\n\n**Sample:** *\"We help students\" → \"The program focuses on the support of students…\"*"),
  ]),

  section("Let's talk: Two styles", [
    text(
      "Everyday ↔ academic 🔄",
      "**1. Make it academic.** Rewrite these sentences aloud, then compare with your teacher's version:\n\n- *People throw away too much plastic, so the sea is getting dirty.*\n- *The city built more bike lanes and now fewer people drive.*\n- *If we don't save water now, farmers will have big problems.*\n\n**2. Make it human.** Now do the opposite — explain to a 12-year-old:\n\n- *The implementation of stricter regulations resulted in a substantial reduction in emissions.*\n- *A lack of investment in public transport has contributed to the deterioration of air quality.*\n\n**3. Discuss:** Which environmental change in your region would you choose for a grant application? Describe it in 1 minute — in academic style.",
    ),
    suggested("**Possible academic versions:**\n- *Excessive plastic consumption has led to the pollution of the oceans.*\n- *The expansion of cycle lanes has resulted in a reduction in car use.*\n- *A failure to conserve water now will lead to serious problems for agriculture.*\n\n**Check:** nominalization (*reduction, expansion, failure*) and formal linkers."),
    tip("Model one example first. The aim is flexibility: C1 speakers can move between registers. Point out the danger of too much nominalization — clear academic writing still needs verbs. In a group: pairs take turns translating “up” and “down”."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "reduce → the ___ of emissions", options: ["*reduction", "reducing", "reduce"] },
      { q: "A belief that many people hold is a ___ belief.", options: ["*widely held", "wide holding", "widely holding"] },
      { q: "Pretending to be more eco-friendly than you are is ___.", options: ["*greenwashing", "whitewashing", "brainwashing"] },
      { q: "Damage that can never be undone is ___.", options: ["*irreversible", "carbon-neutral", "renewable"] },
    ]),
    box(
      "Phrase of the day: think globally, act locally",
      "🌍 Consider the whole planet, but do something in your own community. The Kokaral dam and Ruslan's teenagers are both examples.\n\n*What could you do locally this month?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out what happened to the Aral Sea — and how part of it came back 🌊\n- write and speak in academic style: *the reduction of emissions, a widely held belief, a long-term solution* 📚\n- turn everyday sentences into “scientific” ones — and back again 🔄\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose.",
        "1. There has been a sharp [*decline in/decline of/declining] the number of fish.\n2. The [*development/develop/developing of] of renewable energy is accelerating.\n3. The report highlights the [*importance/important/importantly] of education.\n4. A [*lack of/lack/lacking] rain has caused crop failures.\n5. The [*expansion/expanding of/expand] the airport was canceled.\n6. We need a [*short-term/short-terms/shortly-term] plan as well.\n7. The [*disappearance/disappear/disappearing of] of the sea was a disaster.\n8. This is a [*well-documented/well-documenting/well-document] problem.",
      ),
      gaps(
        "Write the noun form.",
        "1. pollute → [pollution]\n2. consume → [consumption]\n3. protect → [protection]\n4. emit → [emission/emissions]\n5. sustainable → [sustainability]\n6. aware → [awareness]",
      ),
      trueFalse("Correct or not?", [
        ["The reduction of emissions is essential.", true],
        ["There was an increase of temperatures.", false],
        ["A lack of investment slowed the project.", true],
        ["This is a wide held belief.", false],
        ["The implementation of the plan took two years.", true],
      ]),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["offset", "balance something bad with something good"],
        ["stave off", "prevent something bad for a while"],
        ["deplete", "use up"],
        ["irrigation", "bringing water to fields"],
        ["biodiversity", "the variety of living things"],
        ["irreversible", "impossible to undo"],
      ]),
      write(
        "Write a short grant application (220–260 words) for an environmental project in your town or region: describe the problem, the project's aims, what the money will be used for, and the expected results. Use academic style — and keep one personal sentence at the end!",
        220,
        { read: "*Useful:* The project focuses on… · owing to the increasing… · Participants will develop… · The requested funding will enable… · The expected outcomes include…" },
      ),
      record("Record a 1–2 minute explanation of an environmental problem for a 12-year-old — no academic words allowed! 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
