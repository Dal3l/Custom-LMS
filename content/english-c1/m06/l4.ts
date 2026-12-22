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
  text,
  tip,
  trueFalse,
  video,
  write,
} from "../../kit";

// 6.4 Revision 5–6 — points for every task, in the format of Cambridge C1 Advanced: Use of English Parts 1–4, Reading Part 7 (gapped text: six paragraphs removed, one extra), Listening Part 3 (an interview, six multiple-choice questions, ~3:30); grammar and vocabulary of modules 5–6; Speaking Part 4. Project: a report "Environmental problems in our city and their solutions" (220–260 words). Homework video: BBC Learning English, climate and extreme weather.
// Characters: Saltanat (new — a garden designer in Almaty, interviewed on the radio). The Reading Part 7 text is a first-person magazine article by an invented writer.
// Warm-up format: quiz about modules 5–6 — after true / false in 6.3.
export default lesson("c1-6.4", "Revision 5–6", () => [
  section("Warm-up: How much do you remember?", [
    box(
      "Today you will…",
      "- check what you've learned in modules 5 and 6 ✅\n- try all four **Use of English** parts, Reading Part 7 and Listening Part 3 for points 🎓\n- plan your project: a **report** on your city's environment ✍️",
    ),
    quiz("Modules 5–6: how much do you remember? 🧠", [
      { q: "What is the “teach-back” method?", options: ["*The patient explains the plan in their own words.", "The doctor teaches the patient twice.", "Patients teach each other."] },
      { q: "What did the Kauai study find about resilient children?", options: ["*Many had at least one stable, caring adult.", "They were all rich.", "They never felt stress."] },
      { q: "What did the Kokaral dam do?", options: ["*kept the Syr Darya's water in the North Aral Sea", "filled the whole Aral Sea", "produced electricity for Almaty"] },
      { q: "Which city restored a stream by removing a highway?", options: ["*Seoul", "Pontevedra", "Paris"] },
      { q: "What happened to the saiga's status in 2023?", options: ["*It moved from Critically Endangered to Near Threatened.", "It became extinct in the wild.", "Nothing changed."] },
    ]),
    text(
      "Talk to your teacher.",
      "- Which lesson of modules 5–6 made you think most?\n- Which grammar is still tricky: the subjunctive, -ever words, nominalization or cohesion?\n- Have you used any of the new phrases outside our lessons? 😊",
    ),
    suggested("**Sample answers:**\n- *The rewilding lesson — I'd never heard of trophic cascades.*\n- *The subjunctive — it sounds strange without \"-s\".*\n- *\"Hence\" — in an email at work!* 😊"),
    tip("Every task gives points. Don't help during the tasks; check after each part and explain the exam tip. Score guide: 80%+ excellent; 65–80% good — review the weak topics in the next warm-ups; under 65% — go back to the grammar sections of modules 5–6."),
  ]),

  section("Use of English Part 1: Multiple-choice cloze", [
    tip("Exam tip: think about collocations and fixed phrases (*pose a threat, take into account, at risk*), and about the word that follows the gap."),
    choose(
      "Read the text and choose the best word for each gap.",
      "Green roofs 🌿\n\nIn many cities, rooftops [*represent/stand/mean/show] a huge unused area. Covering them with plants can bring a [*wide/broad/large/big] range of benefits. Green roofs absorb rainwater, thereby reducing the [*risk/danger/chance/threat] of flooding during heavy storms. They also help to [*keep/hold/stay/remain] buildings cool in summer, which in turn cuts energy use. Critics point out that such roofs are expensive to install and must be [*taken/put/made/given] into account at the design stage, since not every building can support the extra weight. Nevertheless, a growing [*number/amount/deal/quantity] of cities now offer financial incentives to owners who are [*willing/wishing/eager/keen] to try them. The results so far suggest that the idea is far from a passing [*fashion/mode/style/trend].",
    ),
  ]),

  section("Use of English Part 2: Open cloze", [
    tip("Exam tip: many gaps test fixed phrases and linking words (*owing TO, in TURN, AS such, NOT only*). Read the sentence after the gap too."),
    gaps(
      "Read the text and write ONE word in each gap.",
      "The power of a walk 🚶\n\nDoctors have long recommended [that] patients take regular exercise, but new research suggests that even a short daily walk can make a difference. [Not] only does walking strengthen the heart, but it also appears to reduce stress. However busy we [may/might] be, most of us can find twenty minutes. [Owing] to the rise of desk jobs, many people now sit for most of the day, [which] in turn increases the risk of illness. It is essential that a walk [be] part of the daily routine rather than an occasional event. [As] for the best time of day, experts disagree, but most agree that the important thing is simply [to] start.",
    ),
  ]),

  section("Use of English Part 3: Word formation", [
    tip("Exam tip: check the part of speech, then whether the word needs a negative prefix or a plural. Nominalizations from module 6 are typical (*reduce → reduction*)."),
    gaps(
      "Read the text. Use the word in brackets to form a word that fits the gap.",
      "Saving water 💧\n\nThe [consumption] of water in many cities has risen sharply. (consume) In dry regions, this creates a [shortage] that affects farmers first. (short) Experts warn that some of the damage may be [irreversible]. (reverse) The [introduction] of water meters has helped in some places. (introduce) Another [solution] is to repair old pipes, which lose huge amounts of water. (solve) Public [awareness] campaigns also play a part. (aware) Such measures are not [necessarily] expensive. (necessary) Their [effectiveness], however, depends on long-term commitment. (effective)",
    ),
  ]),

  section("Use of English Part 4: Key word transformations", [
    tip("Exam tip: use 3–6 words including the word given. Typical C1 tests: the subjunctive, -ever / however, owing to, not only, the reporting passive."),
    gaps(
      "Complete the second sentence so that it means the same as the first. Use the word in brackets.",
      "1. “You should rest,” the doctor told him. (suggested) → The doctor [suggested that he rest/suggested he rest].\n2. It doesn't matter how hard I try, I can't sleep. (however) → [However hard I try], I can't sleep.\n3. Although I'd like to help, I'm too busy. (much) → [Much as I'd like/Much as I would like] to help, I'm too busy.\n4. The match was canceled because of the storm. (owing) → The match was canceled [owing to the storm].\n5. The air improved, and the shops also gained customers. (only) → Not [only did the air improve], but the shops also gained customers.\n6. People believe that the sea was once much larger. (believed) → The sea [is believed to have been] much larger.",
    ),
  ]),

  section("Reading Part 7: Gapped text", [
    tip("Exam tip: six paragraphs have been removed from the article. Choose from paragraphs A–G the one which fits each gap. There is one extra paragraph. Look for links: pronouns (*this, such*), linking words (*however, as a result*), and repeated ideas. 12 minutes."),
    quiz(
      "Read the article and the paragraphs A–G. Choose the paragraph that fits each gap.",
      [
        { q: "Gap 1", options: ["*C", "A", "B", "D", "E", "F", "G"] },
        { q: "Gap 2", options: ["*F", "A", "B", "C", "D", "E", "G"] },
        { q: "Gap 3", options: ["*A", "B", "C", "D", "E", "F", "G"] },
        { q: "Gap 4", options: ["*G", "A", "B", "C", "D", "E", "F"] },
        { q: "Gap 5", options: ["*D", "A", "B", "C", "E", "F", "G"] },
        { q: "Gap 6", options: ["*B", "A", "C", "D", "E", "F", "G"] },
      ],
      {
        read: [
          "## 👕 My year without new clothes",
          "Last January, after counting the clothes in my wardrobe — 143 items, of which I regularly wore perhaps thirty — I made a decision that my friends found either admirable or slightly mad. For twelve months, I would not buy a single new piece of clothing.",
          "**[ GAP 1 ]**",
          "The first two months were surprisingly easy. I had more than enough to wear, and the novelty of the challenge kept me going. I even felt a little smug when colleagues came back from the January sales with bags full of things they admitted they didn't need.",
          "**[ GAP 2 ]**",
          "That was when I discovered the second-hand market — which, according to my rules, was allowed. At first, I felt awkward walking into charity shops. I expected tired, smelly clothes and a slightly depressing atmosphere. What I found instead was a well-organized shop staffed by cheerful volunteers, and a coat that fitted perfectly.",
          "**[ GAP 3 ]**",
          "This became a pattern. Over the year, I learned to sew on buttons, repair a hem and even replace a zip, skills my grandmother had taken for granted but which nobody had ever taught me. Each small repair gave me a strange sense of pride.",
          "**[ GAP 4 ]**",
          "The hardest moment came in the summer, when I was invited to a friend's wedding. My first instinct was to rush out and buy something new; it seemed unthinkable to wear an outfit people had already seen. In the end, I borrowed a dress from my sister, who was delighted to see it worn again.",
          "**[ GAP 5 ]**",
          "By December, I had spent less than a quarter of what I usually spend on clothes, and most of that on repairs and second-hand items. More importantly, my relationship with clothes had changed. I no longer saw shopping as entertainment, or a bad day as a reason to buy something.",
          "**[ GAP 6 ]**",
          "### Paragraphs",
          "**A.** It cost less than a cinema ticket. Encouraged, I started looking at my own wardrobe differently: not as a collection of things I was tired of, but as something that could be repaired, altered and combined in new ways.",
          "**B.** Will I continue? Not strictly — I'm not sure that's necessary. But I suspect I'll never again buy clothes in quite the same way. The experiment didn't make me a minimalist. It made me notice what I actually wear, and why.",
          "**C.** My reasons were partly financial and partly environmental. I had read that the fashion industry is responsible for a significant share of the world's water use and waste, and I wanted to see whether I could make even a tiny difference — and whether I would miss anything.",
          "**D.** Nobody noticed, of course. Or rather, the only comment I received was a compliment. It was a useful reminder that the pressure to look new is mostly in our own heads.",
          "**E.** My family, however, thought the whole idea was ridiculous, and my father bought me a jumper for my birthday as a joke. I gave it to a friend.",
          "**F.** In March, however, things became more difficult. The zip on my favorite winter coat broke, and the weather was still freezing. For the first time, I felt the real inconvenience of my promise.",
          "**G.** There were failures too. My attempt to turn an old pair of jeans into shorts ended with one leg noticeably shorter than the other. Even so, I wore them — mostly at home.",
        ].join("\n\n"),
      },
    ),
    gaps(
      "Find words and phrases in the text.",
      "1. too pleased with yourself: [smug]\n2. the quality of being new and interesting: [novelty]\n3. shops that sell donated things for a good cause: [charity] shops\n4. change clothes so they fit better: [alter]\n5. a set of clothes worn together: an [outfit]\n6. someone who owns and wants very few things: a [minimalist]",
    ),
  ]),

  section("Listening Part 3: An interview", [
    tip("Exam tip: in Part 3 you hear an interview of about four minutes and answer six questions with four options. The questions follow the order of the recording. Listen for opinions and attitudes, not just facts — and beware of options that repeat words from the recording but change the meaning."),
    ...listening(
      "Listen to a radio interview with Saltanat, a garden designer. Choose the best answer for each question.",
      "**Host:** My guest today is Saltanat, a garden designer who specializes in what she calls climate-ready gardens. Saltanat, welcome. What exactly is a climate-ready garden?\n\n**Saltanat:** Thank you. It's simply a garden designed for the weather we're actually going to have, not the weather we used to have. Here in Almaty, that means hotter, drier summers and less predictable winters. Many gardens are still planted as if it were 1980. The lawns need watering every day, and some of the plants are struggling.\n\n**Host:** You trained as an architect originally. How did you end up in gardens?\n\n**Saltanat:** By accident, really. I was designing an apartment building, and the client asked for a courtyard garden. I assumed it would be the easy part. It wasn't. The landscape designer I worked with kept asking questions I'd never considered — where the shade falls in July, where the water goes in a storm. I realized that buildings are fixed, but gardens are alive and changing. I found that far more interesting.\n\n**Host:** What's the biggest mistake people make?\n\n**Saltanat:** Choosing plants because they look nice in a photo. People see a beautiful garden in England and want the same thing here. But a plant that thrives in a cool, wet climate will suffer in our summers, however much you water it. My first question is never \"What do you like?\" It's \"How much time and water are you willing to give this garden?\"\n\n**Host:** And the lawn — is it really the enemy?\n\n**Saltanat:** Not the enemy, but often an expensive habit. A traditional lawn needs a lot of water and constant attention. I usually suggest keeping a small area for children to play on and replacing the rest with drought-tolerant plants, gravel paths or wildflower meadows. Clients are sometimes nervous at first; they worry it will look untidy. Then the butterflies arrive, and they change their minds.\n\n**Host:** Some people say that individual gardens make no real difference to climate change.\n\n**Saltanat:** In terms of global emissions, they're right — one garden won't change the planet. But that's not really the point. A well-designed garden can cool a house by several degrees, reduce water bills and give insects and birds a place to live. And when neighbors see it working, they copy it. That's how change spreads in a city — not through lectures, but through example.\n\n**Host:** What's been your most satisfying project?\n\n**Saltanat:** A school garden, two years ago. It was an empty, sunny yard where nothing grew and the children were too hot to play in May. We planted trees for shade, built a small rain garden to collect water from the roof, and let the children choose some of the plants. Now they look after it themselves. One boy told me it was the first time anyone had asked his opinion about anything at school. That meant more to me than any award.\n\n**Host:** Finally, any advice for listeners with just a balcony?\n\n**Saltanat:** Start small and observe. Notice where the sun falls and how windy it is. Choose a few tough plants, use a deep pot so the soil doesn't dry out, and water in the evening, not at midday. And don't be discouraged if something dies. Every gardener kills plants. The good ones learn why.\n\n**Host:** Saltanat, thank you.",
    ),
    quiz("Choose the best answer.", [
      { q: "1. What does Saltanat say about many gardens in Almaty?", options: ["*They are designed for a climate that no longer exists.", "They are too modern.", "They have too few lawns.", "They are too expensive to build."] },
      { q: "2. Why did Saltanat move from architecture to gardens?", options: ["*She found living, changing spaces more interesting.", "She lost her job as an architect.", "A client asked her to stop designing buildings.", "Gardens were easier to design."] },
      { q: "3. What is her first question to clients?", options: ["*how much time and water they can give the garden", "which plants they like most", "how big the garden is", "which country they want it to look like"] },
      { q: "4. How do clients usually react to replacing lawns?", options: ["*They're nervous at first but change their minds.", "They refuse immediately.", "They are enthusiastic from the start.", "They ask for more lawn."] },
      { q: "5. What does Saltanat say about individual gardens and climate change?", options: ["*They matter mainly because they set an example and improve local conditions.", "They have a big effect on global emissions.", "They make no difference at all.", "They are more important than government policy."] },
      { q: "6. Why was the school project so satisfying for her?", options: ["*A child felt that his opinion mattered for the first time.", "It won an important award.", "It was her biggest project.", "The school paid very well."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Saltanat trained as an architect.", true],
      ["She thinks plants from cool, wet climates do well in Almaty if watered enough.", false],
      ["She suggests keeping a small lawn for children.", true],
      ["The school garden includes a rain garden.", true],
      ["She advises watering balcony plants at midday.", false],
    ]),
    gaps(
      "Complete the phrases from the interview.",
      "1. … a garden designed for the weather we're [actually] going to have.\n2. A plant that thrives in a cool, wet climate will suffer in our summers, [however] much you water it.\n3. … replacing the rest with [drought-tolerant] plants, gravel paths or wildflower meadows.\n4. One garden won't change the planet. But that's not really the [point].\n5. That's how change spreads in a city — not through lectures, but through [example].\n6. Every gardener kills plants. The good ones learn [why].",
    ),
    text("Talk about the listening.", "- What is a climate-ready garden?\n- How did Saltanat move from architecture to gardens?\n- What's the biggest mistake people make? Is there a garden you love?"),
    suggested("**Answers:** *A garden designed for the weather we're going to have — hotter, drier summers. A client asked for a courtyard garden, and a landscape designer's questions about shade and water made her realize gardens are alive and changing. Choosing plants because they look nice in a photo.*\n\n**Sample opinion:** *My grandmother's garden — full of apples.*"),
  ]),

  section("Grammar and vocabulary check", [
    choose(
      "Choose the correct option.",
      "1. The coach insisted that every player [*arrive/arrives/arriving] early.\n2. [*However/Whatever/No matter] you choose, choose carefully.\n3. Tired [*as/so/very] he was, he finished the report.\n4. The [*reduction/reducing of/reduce] waste is our main aim.\n5. Seoul and Paris: [*the former/the formerly/the formal] is in Asia.\n6. The new law cut emissions, [*thereby/hence/therefore of] improving air quality.\n7. It's vital that she [*not be/isn't/not being] disturbed.\n8. [*Owing to/Owing that/Owing] the strike, flights were canceled.",
    ),
    gaps(
      "Complete with one word.",
      "1. It's vital that the patient [be] told the truth.\n2. Try as I [might], I couldn't finish on time.\n3. [Strange/Odd] as it may seem, I enjoy cold weather.\n4. Prices rose; [hence] the complaints.\n5. There has been a dramatic [increase/rise] in the number of cyclists.\n6. The trees cool the street, which in [turn] reduces energy use.",
    ),
    quiz("Choose the word that completes the collocation.", [
      { q: "Rising seas ___ a serious threat to coastal cities.", options: ["*pose", "make", "do"] },
      { q: "The project must take local needs into ___.", options: ["*account", "consideration of", "mind"] },
      { q: "She made a full ___ after the operation.", options: ["*recovery", "recover", "recovering"] },
      { q: "Sales ___ at 9,000 in December.", options: ["*peaked", "topped up", "reached up"] },
    ]),
    match("Match the words and the meanings.", [
      ["alleviate", "make pain less severe"],
      ["resilient", "able to recover quickly"],
      ["a placebo", "a pill with no active ingredient"],
      ["sustainable", "able to continue without damage"],
      ["congestion", "too much traffic"],
      ["poaching", "illegal hunting"],
      ["irreversible", "impossible to undo"],
      ["a breakdown", "details divided into parts"],
    ]),
    sort("Which module? Sort the words and phrases. 🧩", {
      "🧠 Module 5: mind and body": ["side effects", "bounce back", "burnout", "presenteeism", "peak at"],
      "🌍 Module 6: our planet": ["carbon footprint", "urban sprawl", "a heat island", "a keystone species", "irrigation"],
    }),
  ]),

  section("Speaking Part 4: Discussion", [
    text(
      "Discuss with your teacher 🗣️",
      "Answer in 1–2 minutes each, giving reasons and examples:\n\n- Should governments force people to live more sustainably, or is it a personal choice?\n- Is it fair to ask poorer countries to cut emissions as quickly as richer ones?\n- Some people say that worrying about the climate is bad for young people's mental health. What do you think?\n- Which matters more for a healthy life: the city you live in or the choices you make?",
    ),
    suggested("**Sample answers:**\n- *Governments should set the rules — individual choices alone aren't enough.*\n- *Not entirely — richer countries polluted for longer, so they should move first and help others.*\n- *Some worry is useful, but too much can paralyze people; it's better to focus on action.*\n\n**Tip:** opinion → reason → example → other side."),
    tip("About 4 minutes. In the exam, Part 4 rewards developed opinions: give a view, a reason, an example, and consider the other side (*Admittedly… However…*). Feedback on range: subjunctive, concession, nominalization, cohesion."),
  ]),

  section("Writing: plan your report", [
    order(
      "Put the parts of a C1 report in the right order.",
      [[
        "Title and introduction: the aim of the report and how the information was gathered",
        "Section 1 with a heading: the main problems, with brief evidence",
        "Section 2 with a heading: what has already been done, and how effective it has been",
        "Section 3 with a heading: recommendations, with reasons",
        "Conclusion: a short summary and the most important recommendation",
      ].join("\n")],
      "lines",
    ),
    tip("A report is written for someone who needs information to make a decision — a city council, a school director. It uses headings, an impersonal tone (nominalization helps), and recommendations (the subjunctive helps: *It is essential that the council invest…*)."),
  ]),

  section("Your result and the project", [
    trueFalse("Check yourself. Can you do it? True or false? ✅", [
      ["I can give formal recommendations with the subjunctive.", true],
      ["I can use -ever words and concession: however hard, much as, tired as she was.", true],
      ["I can describe trends and present data.", true],
      ["I can write in academic style with nominalization.", true],
      ["I can link ideas with the former / the latter, in turn, owing to, thereby.", true],
      ["I can take part in an Oxford-style debate on a social topic.", true],
    ]),
    tip("This list is for reflection: if the student wants to say “false”, talk about it and plan review. Count the points from today's tasks together."),
    box(
      "✍️ Project: Environmental problems in our city — and solutions",
      "Write a **report** (220–260 words) for your city council.\n\n**Include:**\n- a title and headings\n- two or three main problems, with evidence\n- what has already been done\n- recommendations with the subjunctive (*It is essential that…*)\n- nominalization and cohesion (*the reduction of…, owing to…, thereby…*)\n\n🎧 Option: present it as a 3-minute talk to the council.",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- check what you've learned in modules 5 and 6 ✅\n- try all four **Use of English** parts, Reading Part 7 and Listening Part 3 for points 🎓\n- plan your project: a **report** on your city's environment ✍️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Climate and extreme weather (6 Minute English).", "pEO9-iPZQWA"),
      choose(
        "Choose.",
        "1. I recommend that he [*see/sees/seeing] a specialist.\n2. [*Whatever/However/Whenever] happens, keep calm.\n3. [*Much as/As much/Much] I like the idea, it's too expensive.\n4. There was a sharp [*rise in/rise of/rising] prices.\n5. Fewer cars mean cleaner air, which [*in turn/in return/on turn] improves health.\n6. The dam kept the water in the north, [*thereby saving/thereby saved/thereby save] the fishing industry.",
      ),
      gaps(
        "Word formation. Complete with the right form of the word in brackets.",
        "1. The [destruction] of forests threatens many species. (destroy)\n2. Her [resilience] impressed everyone. (resilient)\n3. The medicine has few [unpleasant] side effects. (pleasant)\n4. Good public transport reduces [dependence] on cars. (depend)\n5. The project aims at the [restoration] of wetlands. (restore)\n6. The results were [encouraging]. (courage)",
      ),
      order("Make sentences.", [
        "It is essential that the council invest in public transport.",
        "However hard it may be, we must reduce waste.",
        "Owing to the drought, many crops failed.",
        "The former is cheaper, the latter faster.",
        "The reduction of emissions is our main priority.",
      ]),
    ],
    "Homework: Review",
  ),
  homework(
    [
      write("Project: write your report “Environmental problems in our city — and solutions” (220–260 words).", 220),
      record("Project (option): present your report to the city council as a 3-minute talk. 🎧", 180),
    ],
    "Homework: Project",
  ),
]);
