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
  suggested,
  table,
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 6.2 Not only… but… — G: cohesion: reference (this / these / such + noun, the former / the latter, as such), in turn; formal cause and result (owing to, due to, hence, thus, thereby + -ing); not only… but also (with inversion). V: cities, energy and transport (gridlock, a commuter belt, traffic calming, a low-emission zone, walkable, mixed-use…). S: argue with figures. Main format: put a paragraph in order (cohesion) + a long reading (cities that put people first: Seoul, Pontevedra, Paris, ~770 words) + a long listening (a radio discussion: Timur and Dana on transport in Almaty, ~3:50) + BBC 6 Minute English at home.
// Facts checked: Seoul — the Cheonggyecheon stream was covered over in the mid-20th century and an elevated highway was built above it; under mayor Lee Myung-bak the highway was removed and about 5.8 km of the stream restored (2003–2005); some studies measured air temperatures several degrees cooler along the stream on hot days than in nearby streets. Pontevedra (Galicia, Spain) — from 1999, under mayor Miguel Anxo Fernández Lores, the historic center was made almost car-free; traffic deaths and injuries fell sharply, and the city kept or gained residents while many towns in the region lost them. Paris — the "15-minute city" idea of Carlos Moreno; mayor Anne Hidalgo made it part of her 2020 re-election campaign. Almaty — the first metro line opened in December 2011.
// Warm-up format: order (lines) — a paragraph — after a quiz in 6.1. Characters: Timur (a city planner, see English B2), Dana (lives in Almaty near Asel's bakery), a radio host.
export default lesson("c1-6.2", "Not only… but…", () => [
  section("Warm-up: Put the story together", [
    box(
      "Today you will…",
      "- find out how some cities took space back from cars 🚲\n- link ideas across sentences: *the former / the latter, this decision, owing to, hence, thereby* 🔗\n- argue for a change in your city — with figures 📊",
    ),
    order(
      "Put the sentences in the right order to make a paragraph. Look for the words that point back: this road, the decision, these fears.",
      [[
        "In the 1950s and 1960s, Seoul's Cheonggyecheon stream was covered over and later hidden under an elevated highway.",
        "This road carried a huge amount of traffic through the center of the city for decades.",
        "In 2003, however, the city decided to remove it and restore the stream.",
        "The decision was controversial, as many people feared that traffic would become impossible.",
        "These fears turned out to be largely unfounded, and the stream reopened in 2005.",
        "Today it is one of the most popular public spaces in the city.",
      ].join("\n")],
      "lines",
    ),
    text(
      "Talk to your teacher.",
      "- Which words helped you find the right order?\n- Would you like a car-free center in your city? What would you gain — and lose?\n- How do you usually get around your city? Why?",
    ),
    suggested("**Sample answers:**\n- *\"The former\", \"hence\", \"as such\" — they connect to the sentence before.*\n- *Yes — cleaner air and safer streets; but deliveries would be harder.*\n- *By bus — it's cheap, though slow.*"),
    tip("The order is fixed by cohesion: *This road* needs a road before it, *The decision* needs a decision, *These fears* need fears. That's the topic of today's grammar. Ji-woo and Daniyar from our course live in Seoul — the stream is a real place you can find on a map."),
  ]),

  section("Vocabulary: Cities, energy and transport", [
    words("Cities and transport", [
      ["congestion", "🚗 too much traffic", "Congestion costs the city millions every year."],
      ["traffic calming", "🐢 ways to slow cars down, e.g. speed bumps and narrow roads"],
      ["a low-emission zone", "🚫 an area that polluting vehicles may not enter"],
      ["a commuter belt", "🏘️ towns around a city where people live and travel in to work"],
      ["gridlock", "🧱 traffic so heavy that nothing can move"],
      ["infrastructure", "🏗️ roads, pipes, cables and public systems"],
      ["energy-efficient", "💡 using little energy"],
      ["a heat island", "🌡️ a city area much hotter than its surroundings"],
      ["walkable", "🚶 easy and pleasant to get around on foot"],
      ["car-dependent", "🔑 designed so that people need a car"],
      ["mixed-use", "🏬 combining homes, shops and offices in one area"],
      ["high-density", "🏙️ with many people or buildings in a small area"],
    ]),
    match("Match the problems and the solutions.", [
      ["congestion in the center", "a congestion charge for cars"],
      ["a heat island", "more trees and parks"],
      ["gridlock every evening at six", "more jobs and shops in every neighborhood"],
      ["dirty air from old diesel cars", "a low-emission zone"],
      ["cars speeding past a school", "traffic calming: speed bumps and narrower roads"],
      ["a commuter belt that keeps growing", "high-density, mixed-use housing near metro stations"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Many old buildings are not energy-[efficient] — they lose a lot of heat.\n2. Speed bumps are a simple form of traffic [calming].\n3. Most suburbs are [car-dependent]: there's no bus and no shop nearby.\n4. Investing in [infrastructure] creates jobs.\n5. The bridge was closed, and the whole city was in [gridlock].\n6. A [walkable] neighborhood has shops, schools and parks within ten minutes on foot.",
    ),
    text("Use the new words. 🗣️", "- Is your city car-dependent? What would change that?\n- Would a low-emission zone work in your city center?\n- What infrastructure is missing where you live?"),
    suggested("**Sample answers:**\n- *Very — better buses and bike lanes would help.*\n- *Yes, if public transport improved first.*\n- *Safe cycle lanes and more pedestrian crossings.*"),
  ]),

  section("Word building: cities", [
    gaps(
      "Complete with the right form of the word in brackets.",
      "1. The rapid [urbanization/urbanisation] of Asia has created huge cities. (urban)\n2. Many streets are not safe for [pedestrians]. (pedestrianize)\n3. The city is investing in [electric] buses. (electricity)\n4. Better insulation can cut energy [consumption] by a third. (consume)\n5. The [reliability] of public transport matters more than its speed. (rely)\n6. Traffic noise is a major source of [annoyance] for residents. (annoy)",
    ),
  ]),

  section("Grammar: Cohesion", [
    quiz("Notice the rule 🔍 Look: “Paris and Seoul took different paths. The former focused on neighborhoods, the latter on a river.” · “Fewer cars meant cleaner air, which in turn improved health.” · “Owing to heavy traffic, the bus was late.”", [
      { q: "“The former” refers to…", options: ["*Paris (the first of the two)", "Seoul (the second)", "both cities"] },
      { q: "“in turn” shows…", options: ["*a chain: one result causes another", "a contrast", "a time order"] },
      { q: "“Owing to” is followed by…", options: ["*a noun (heavy traffic)", "a full clause (the traffic was heavy)", "an infinitive"] },
    ]),
    table("cohesion"),
    choose(
      "Choose the correct option.",
      "1. The city offered free bikes and cheaper buses. [*The former/The latter/The formerly] was more popular with students — they love cycling.\n2. [*Owing to/Owing that/Owing] the strike, the metro was closed.\n3. Prices rose sharply; [*hence/thereby/thereof] the protests.\n4. The new lane cut traffic, [*thereby reducing/thereby reduced/thereby reduce] pollution.\n5. Trees cool the streets, which [*in turn/on turn/at turn] reduces the need for air conditioning.\n6. It is only a pilot project and, as [*such/so/so much], it may change.\n7. Not only [*did the air improve/the air improved/the air did improve], but shops also gained customers.\n8. Many people opposed the plan. [*Such/So/Such a] opposition is common at first.",
    ),
    gaps(
      "Rewrite the sentences. Use the word in brackets.",
      "1. Because of the heavy rain, the match was postponed. (owing) → [Owing to] the heavy rain, the match was postponed.\n2. The road was closed. The result was huge traffic jams. (hence) → The road was closed; [hence] the huge traffic jams.\n3. The city planted trees and so reduced temperatures. (thereby) → The city planted trees, [thereby reducing] temperatures.\n4. The air improved, and shops also gained customers. (not only) → Not only [did the air improve], but shops also gained customers.\n5. Seoul restored a river; Paris built bike lanes. The second city… (latter) → [The latter] built bike lanes.\n6. Lower traffic improved air quality, and this improved health. (turn) → Lower traffic improved air quality, which [in turn] improved health.",
    ),
    drag(
      "Complete the paragraph with the words.",
      "Many cities have tried to reduce traffic. [Such] measures are often unpopular at first. Pontevedra and Paris are two famous examples: [the] former closed its center to cars, while the latter focused on cycling. [Owing] to these changes, air quality improved, which in [turn] made the streets more attractive. [Not] only did residents stay, but new ones also arrived. Traffic fell, [thereby] reducing noise.",
      ["So", "Because", "hence"],
    ),
    tip("Say it right: in speech, *the former* and *the latter* need clear stress and a small pause: *The FORmer ‖ chose bikes; the LATter ‖ a river.* In everyday conversation it's often more natural to repeat the name: *Paris chose bikes, Seoul a river.*"),
  ]),

  section("Reading: Cities that put people first", [
    tip("A long text (~770 words). First reading — 7 minutes: *What do Seoul, Pontevedra and Paris have in common?* Then the tasks. Ask the student to find five cohesion devices and say what each one refers to."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Before 2003, the Cheonggyecheon stream was hidden under a highway.", true],
        ["The restoration of the stream was popular with everyone from the start.", false],
        ["Pontevedra closed its center to cars in the late 1990s.", true],
        ["After the changes, Pontevedra lost many residents.", false],
        ["The 15-minute city means everything you need is within a short walk or bike ride.", true],
        ["The writer thinks these models can simply be copied anywhere.", false],
      ],
      {
        read: [
          "## 🚲 Cities that put people first",
          "For most of the twentieth century, cities were redesigned around a single machine: the car. Streets were widened, rivers were covered, and neighborhoods were cut in half by highways. This approach was seen as modern and inevitable. In recent decades, however, a growing number of cities have begun to question it — and some have done something that once seemed unthinkable: they have given the space back to people.",
          "One of the most dramatic examples is in Seoul. In the middle of the twentieth century, the Cheonggyecheon, a stream running through the city center, was covered over, and an elevated highway was later built on top of it. By the 1990s, the area was noisy, polluted and in decline. In 2003, the city government, led by mayor Lee Myung-bak, decided to remove the highway and restore the stream. The decision was highly controversial. Shop owners feared a loss of customers, and drivers predicted traffic chaos.",
          "Neither fear proved entirely accurate. The project, completed in 2005, created a green corridor of about 5.8 kilometers through the heart of the city. Some studies found that, on hot summer days, the air along the stream was several degrees cooler than in nearby streets, thereby reducing the heat island effect. The stream quickly became one of Seoul's most popular public spaces, attracting both residents and tourists. Traffic did not disappear, but many drivers changed their routes or switched to public transport. The project also had its critics: some former street traders had to move, and its cost was considerable. Such concerns are common in projects of this size.",
          "A very different but equally striking case is Pontevedra, a small city in Galicia, in the north-west of Spain. In 1999, its newly elected mayor, Miguel Anxo Fernández Lores, began to close the historic center to most private cars. Delivery vans and emergency vehicles were still allowed, but parking spaces were replaced by wider pavements, benches and trees. Such measures were unpopular with some residents at first. Over the following years, however, traffic deaths and injuries fell sharply, and the center, which had been losing population, began to attract families again. Not only did Pontevedra keep its residents, but it also became an example studied by city planners across Europe.",
          "Paris has taken yet another approach. Rather than focusing on a single street or district, the city has promoted the idea of the \"15-minute city\", developed by the researcher Carlos Moreno. The concept is simple: residents should be able to reach most of their daily needs — work, school, shops, doctors, parks — within fifteen minutes on foot or by bike. Mayor Anne Hidalgo made it a central part of her re-election campaign in 2020. Since then, the city has added cycle lanes, reduced space for cars and turned some school streets into car-free zones.",
          "The three cities differ in size, culture and climate. The first is a megacity, the second a small regional town, and the third a historic European capital. What they share is a willingness to challenge the assumption that cars must come first. In each case, the change was controversial, and in each case, many of the predicted disasters did not happen. This pattern is sometimes explained by a phenomenon known as *traffic evaporation*: when road space is reduced, some of the traffic does not simply move elsewhere — it disappears, as people change how, when or whether they travel.",
          "It would be naive, though, to assume that these models can be copied everywhere. Cities with cold winters, long distances or weak public transport face real difficulties. Car-free zones work best when there are good alternatives; without them, the result may simply be frustration. Critics also point out that attractive, walkable neighborhoods can become more expensive, thus pushing out the very residents the changes were meant to help. The former problem can be addressed through investment; the latter requires careful housing policy.",
          "None of this means that every street should be closed to cars tomorrow. It does suggest, however, that the shape of a city is a choice rather than a fate. As such, it can be changed — slowly, imperfectly, and usually in the face of loud opposition. Seoul's stream, Pontevedra's quiet squares and Paris's new cycle lanes were all once described as impossible. 🌳",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What did shop owners in Seoul fear?", options: ["*a loss of customers", "higher taxes", "more tourists"] },
      { q: "What happened in Pontevedra after the changes?", options: ["*Traffic deaths fell and families returned to the center.", "The city lost most of its residents.", "Shops closed down."] },
      { q: "What is “traffic evaporation”?", options: ["*Some traffic disappears when road space is reduced.", "Cars produce steam in hot weather.", "Traffic moves to other cities."] },
      { q: "What is one criticism of walkable neighborhoods?", options: ["*They can become expensive and push out residents.", "They are too noisy.", "They have too many cars."] },
      { q: "What does the writer mean by “a choice rather than a fate”?", options: ["*Cities can decide to change their shape.", "Cities can't be changed.", "Only mayors decide everything."] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. certain to happen; impossible to avoid: [inevitable]\n2. causing a lot of disagreement: [controversial]\n3. a long, narrow area (e.g. of green space): a [corridor]\n4. a strong desire to do something; readiness: [willingness]\n5. too trusting, not realistic: [naive]\n6. something you think is true without proof: an [assumption]",
    ),
    text("Talk about the text.", "- What did Seoul do with the Cheonggyecheon? Why did it once seem unthinkable?\n- What would your city gain — and lose — by giving space back to people?\n- If you were mayor for a year, which one street would you transform, and how?"),
    suggested("**Sample answers:**\n- *It removed an elevated highway and uncovered the stream — once, highways seemed modern and inevitable.*\n- *Cleaner air and street life; drivers would lose time at first.*\n- *A central avenue: wider pavements, trees and a protected bike lane.*"),
  ]),

  section("Listening: Almaty on the move", [
    tip("A long listening — about 3 minutes 50 seconds. A radio discussion about transport in Almaty. The guests are Timur, a city planner, and Dana, who lives in the center and doesn't own a car. First listen: *What does each of them propose?* Second listen: the tasks. Ask the student to note cohesion devices and figures."),
    ...listening(
      "Listen to a radio discussion about transport in Almaty.",
      "**Host:** Good evening. Tonight we're talking about traffic — something everyone in Almaty has an opinion about. With me are Timur, a city planner, and Dana, an editor who lives in the center and doesn't own a car. Timur, let's start with you. How bad is the problem?\n\n**Timur:** It's serious, but it's not unique. Like many growing cities, Almaty has spread outwards for decades. New neighborhoods were built far from jobs and schools, and many of them were designed around the car. Hence the traffic jams every morning on the roads into the center.\n\n**Host:** Dana, you don't drive. Why not?\n\n**Dana:** Mostly because I don't need to. I live near the center, I work from home, and my favorite bakery is round the corner. When I do need to cross the city, I take the metro or a bus. But I know that's a privilege. Not only do I live close to everything, but I also don't have to take children to school across the city at eight in the morning.\n\n**Host:** That's a fair point. Timur, can a city really change this?\n\n**Timur:** It can, but slowly. There are two main approaches. The first is to improve public transport; the second is to make it less convenient to drive. The former is popular; the latter, as you can imagine, is not. In my experience, you need both. If you only build bus lanes, people still drive. If you only make driving harder, people get angry, and rightly so.\n\n**Dana:** I'd add a third approach: bring things closer to people. If every neighborhood had a good school, a clinic, shops and a park, a lot of journeys simply wouldn't happen.\n\n**Timur:** That's the fifteen-minute idea from Paris. It's attractive, and in some parts of Almaty it already works. But it takes decades, because it means building schools and clinics, not just painting lines on roads.\n\n**Host:** Let's talk about something concrete. Some people want to close parts of the center to cars. Would that work here?\n\n**Timur:** In some streets, yes. Several cities have closed central streets, and the predicted chaos often didn't happen, owing to an effect we call traffic evaporation. When you take road space away, some trips just disappear — people combine them, change the time or take the metro. But I'd be careful. Our winters are cold, distances are long, and the mountains mean some neighborhoods are steep. A solution that works in a small Spanish town won't automatically work here.\n\n**Dana:** I agree with that, but I'd start small. Close one or two streets on summer weekends, see what happens, and measure it. If shops lose money, stop. If they gain customers, which is what happened in many places, extend it.\n\n**Timur:** That's actually how the best projects start — as a pilot. And as such, nobody has to promise that it's permanent.\n\n**Host:** What about the air? In winter, the smog is a big topic.\n\n**Timur:** It is, and here we have to be honest: in winter, cars are only part of the problem. Heating is another big part, especially where houses still burn coal. So switching heating to gas or electricity would improve the air more than any car ban — and that, in turn, would make walking and cycling far more attractive.\n\n**Dana:** Which is why I don't cycle in January. I'd like to keep my lungs.\n\n**Host:** Final question. If you had one thing to change tomorrow, what would it be?\n\n**Timur:** More buses with their own lanes, so they're faster than cars. If the bus is quicker, people will take it — not because they're told to, but because it makes sense.\n\n**Dana:** Trees. Lots of trees. They make the streets cooler in summer, thereby making walking more pleasant, and they make the city look like a place for people. And nobody has ever protested against a tree.\n\n**Timur:** You'd be surprised, Dana. You'd be surprised.",
    ),
    quiz("Listen and choose.", [
      { q: "Why are there traffic jams every morning, according to Timur?", options: ["*Many new neighborhoods were built far from jobs and schools.", "The metro is closed in the mornings.", "There are too many tourists."] },
      { q: "Why does Dana say not driving is “a privilege” for her?", options: ["*She lives near everything and doesn't have to take children across the city.", "She can't afford a car.", "She has a driver."] },
      { q: "What does Timur say about only making driving harder?", options: ["*People get angry, and rightly so.", "It always works.", "It's the cheapest solution."] },
      { q: "What does Timur say about winter air pollution?", options: ["*Heating, especially coal, is a big part of the problem.", "It's caused only by cars.", "It's not a serious problem."] },
      { q: "What would Timur change tomorrow?", options: ["*more buses with their own lanes", "close the whole center to cars", "plant trees"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Dana works from home.", true],
      ["Timur thinks improving public transport alone is enough.", false],
      ["Dana suggests starting with a small pilot on summer weekends.", true],
      ["Timur says solutions from a small Spanish town will automatically work in Almaty.", false],
      ["Dana cycles every day in January.", false],
      ["Dana's idea is to plant more trees.", true],
    ]),
    gaps(
      "Complete the sentences from the discussion.",
      "1. [Hence] the traffic jams every morning on the roads into the center.\n2. [Not] only do I live close to everything, but I also don't have to take children to school.\n3. The [former] is popular; the latter, as you can imagine, is not.\n4. The predicted chaos often didn't happen, [owing] to an effect we call traffic evaporation.\n5. That, in [turn], would make walking and cycling far more attractive.\n6. They make the streets cooler in summer, [thereby] making walking more pleasant.",
    ),
    text("Talk about the listening.", "- Why is traffic in Almaty so bad, according to Timur?\n- Why doesn't Dana drive? Why does she call it a privilege?\n- Which approach would work better in your city?"),
    suggested("**Answers:** *The city has spread outwards; new neighborhoods were built far from jobs and around the car. She lives near the center and works from home — not everyone can, especially parents driving kids across the city. Improve public transport (popular) or make driving less convenient (unpopular).*\n\n**Sample opinion:** *Better public transport first — then limits on cars.*"),
  ]),

  section("Let's talk: Make your case", [
    text(
      "Argue for one change in your city 🏙️",
      "Choose **one** change for your city or town: a car-free street, more buses, protected cycle lanes, more trees and parks, a congestion charge, cleaner heating, more homes near the metro…\n\nPresent it in **2 minutes** to the “city council” (your teacher):\n\n1. The problem — with a figure or an example (*Owing to…, hence…*)\n2. Your proposal — and a city that has tried something similar\n3. The benefits — a chain of results (*which in turn…, thereby…*)\n4. One possible objection — and your answer (*Admittedly… Such concerns…*)\n\nThe council asks two tough questions. Answer them!",
    ),
    suggested("**Sample case (protected cycle lanes):** *The problem: only 2% of trips in our city are by bike, largely owing to unsafe roads. The proposal: 50 km of protected lanes, thereby making cycling safer. The evidence: in Paris, cycling doubled after similar lanes were built. Admittedly, it will reduce space for cars; however, fewer cars will in turn reduce pollution.*\n\n**Your questions (the council):** *How much will it cost? What about winter?*"),
    tip("Play a skeptical council member: *Who will pay? What about people with children? What happened in that city in winter?* Note cohesion devices and accurate figures; correct *owing to the traffic was* → *owing to the traffic / because the traffic was*. In a group: several proposals, then a vote."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Rome and Oslo: the ___ is in Italy, the latter in Norway.", options: ["*former", "first one", "before"] },
      { q: "___ to the snow, the flight was delayed.", options: ["*Owing", "Hence", "Thereby"] },
      { q: "The tax was raised; ___ the protests.", options: ["*hence", "thereby", "owing to"] },
      { q: "Not only ___ cheaper, but it's also faster.", options: ["*is it", "it is", "it"] },
    ]),
    box(
      "Phrase of the day: cities are for people",
      "🏙️ A simple idea behind Seoul's stream, Pontevedra's squares and Paris's cycle lanes.\n\n*Who is your city designed for — people or cars?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out how some cities took space back from cars 🚲\n- link ideas across sentences: *the former / the latter, this decision, owing to, hence, thereby* 🔗\n- argue for a change in your city — with figures 📊\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — In a warming world, is air conditioning all positive? (6 Minute English).", "npka43vhwNo"),
      choose(
        "Choose.",
        "1. Tea and coffee are both popular; [*the latter/the later/the lately] contains more caffeine.\n2. [*Owing to/Owing/Owing that] a technical problem, the train stopped.\n3. Fuel became expensive; [*hence/thereby/thereof] the rise in bus fares.\n4. The city banned old cars, [*thereby improving/thereby improved/thereby improve] air quality.\n5. Better buses attract more passengers, which [*in turn/as such/on turn] reduces traffic.\n6. [*Such/So/Such a] changes take time.\n7. Not only [*did they build/they built/they did build] a metro, but they also added bus lanes.\n8. It's an experiment and, [*as such/such as/so such], it may fail.",
      ),
      gaps(
        "Complete with one word.",
        "1. Paris and Seoul are both famous examples. The [former] is in Europe, the latter in Asia.\n2. Prices doubled; [hence] the complaints.\n3. [Owing] to the storm, the bridge was closed.\n4. The trees cooled the street, [thereby] reducing energy use.\n5. Lower traffic means cleaner air, which in [turn] improves health.\n6. Not [only] is the metro faster, but it's also cheaper.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["congestion", "too much traffic"],
        ["a commuter belt", "towns where people live and travel in to work"],
        ["mixed-use", "combining homes, shops and offices"],
        ["a heat island", "a city area much hotter than its surroundings"],
        ["car-dependent", "designed so that people need a car"],
        ["infrastructure", "roads, pipes and public systems"],
      ]),
      write(
        "Write an opinion article (220–260 words) for a city website: “One change that would make our city better”. Describe the problem, your proposal, an example from another city, and answer one objection. Use at least five cohesion devices from the lesson.",
        220,
        { read: "*Useful:* Owing to… · hence… · thereby… · which in turn… · the former / the latter · Such measures… · Not only…, but also…" },
      ),
      record("Record a 1–2 minute answer: “How do you get around your city, and what would make it easier?” 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
