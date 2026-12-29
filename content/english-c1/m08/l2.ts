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

// 8.2 Dare we ask…? — G: need and dare as modals (needn't, Need we…?, daren't, Dare we…?, How dare…!) vs regular need to / dare to; ought (not) to / Ought we to…?; had better (not); be (not) supposed to (review). V: bioethics and technology (gene editing, a designer baby, play God, unintended consequences, tamper with, a safeguard, oversight, a moral dilemma…). S: discuss an ethical dilemma. Main format: gene-editing facts (true / false) + a long reading (gene editing: cures and limits, ~770 words) + a long listening (Kenji's team and an "emotion-reading" app, ~3:30) + TED-Ed video at home.
// Facts checked: CRISPR-Cas9 as a gene-editing tool — Jennifer Doudna and Emmanuelle Charpentier (2012), Nobel Prize in Chemistry 2020; the Asilomar conference (1975) — scientists agreed voluntary safety rules for recombinant DNA research; the first International Summit on Human Gene Editing (Washington, 2015) said it would be irresponsible to edit the human germline for reproduction until safety issues were resolved and there was broad agreement in society; He Jiankui announced in November 2018 the birth of twin girls whose embryos he had edited; he was widely condemned and sentenced in December 2019 to three years in prison; Casgevy — the first approved CRISPR-based therapy (UK, November 2023; US, December 2023), for sickle cell disease and beta thalassemia; it edits a patient's own blood stem cells, so the changes are not passed on to children.
// Vocabulary checked against A1–B2 and C1 modules 1–8.1: no repeats ("consent", "a slippery slope", "irreversible" avoided — used before).
// Warm-up format: true / false (gene editing) — after a quiz in 8.1. Characters: Kenji, Aliya, Dias (Kenji's team).
export default lesson("c1-8.2", "Dare we ask…?", () => [
  section("Warm-up: Editing life", [
    box(
      "Today you will…",
      "- learn how scientists can now edit DNA — and why many of them are nervous 🧬\n- ask bold, formal questions: *Dare we…? Need we…? Ought we to…?* ⚖️\n- discuss real ethical dilemmas in science and technology 🤔",
    ),
    trueFalse("Gene editing: true or false? 🤔", [
      ["Two scientists received the Nobel Prize in Chemistry in 2020 for developing a gene-editing tool.", true],
      ["In 2018, a scientist announced the birth of twin girls whose embryos he had edited.", true],
      ["That scientist was celebrated and given a major prize.", false],
      ["A gene-editing therapy for sickle cell disease has been approved for patients.", true],
      ["Gene editing can only be used on plants.", false],
    ]),
    text(
      "Talk to your teacher.",
      "- Would you agree to have your DNA edited to cure a serious disease? What about to prevent one?\n- Should parents be allowed to choose their children's characteristics — eye color, height, intelligence?\n- Who should decide what scientists are allowed to do: scientists, governments, or the public?",
    ),
    suggested("**Sample answers:**\n- *To cure a disease — yes. To prevent one — probably, if it's safe.*\n- *No — it could lead to \"designer babies\" and new inequality.*\n- *All three — scientists advise, governments regulate, the public debates.*"),
    tip("Statement 3: the scientist, He Jiankui, was widely condemned and sentenced to three years in prison. The reading explains the difference between editing a patient's own cells (not inherited) and editing embryos (passed on to future generations)."),
  ]),

  section("Vocabulary: Science and ethics", [
    words("Bioethics and technology", [
      ["gene editing", "🧬 changing parts of the DNA of a living thing", "Gene editing could cure some inherited diseases."],
      ["a designer baby", "👶 a baby whose genes were chosen or changed before birth"],
      ["play God", "⚡ make decisions about life that some feel humans shouldn't make"],
      ["unintended consequences", "🎯 results that nobody planned or expected"],
      ["tamper with", "🔧 change something in a way that may cause damage"],
      ["a safeguard", "🛡️ a rule or measure that protects against harm"],
      ["oversight", "👀 official supervision to make sure rules are followed"],
      ["a moral dilemma", "⚖️ a situation where every choice seems partly wrong"],
      ["the greater good", "🌍 what is best for most people"],
      ["ethically dubious", "🤨 morally questionable"],
      ["a loophole", "🕳️ a gap in a rule that lets people avoid it"],
      ["proceed with caution", "🐢 continue, but very carefully"],
    ]),
    match("Match the sentences and the phrases.", [
      ["“The law doesn't mention embryos created abroad, so it doesn't apply.”", "a loophole"],
      ["“The new crop killed the pests — and the bees too.”", "unintended consequences"],
      ["“An independent committee must approve every experiment.”", "oversight"],
      ["“Save five people by sacrificing one? There's no good answer.”", "a moral dilemma"],
      ["“Who are we to decide which children should be born?”", "play God"],
      ["“Somebody had changed the results in the database.”", "tamper with"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Many scientists believe we should [proceed] with caution.\n2. Strict [safeguards] are needed before any new treatment is used on patients.\n3. Paying people to sell their data is ethically [dubious].\n4. Some argue that we must sometimes accept risks for the greater [good].\n5. Critics fear a future of [designer] babies for the rich.\n6. [Gene] editing has already been used to treat some blood diseases.",
    ),
  ]),

  section("Grammar: need, dare and ought", [
    quiz("Notice the rule 🔍 Look: “Dare we edit the human embryo?” · “Patients needn't worry.” · “Ought we to allow it?” · “Nobody dared to object.”", [
      { q: "In “Dare we edit…?”, dare works like…", options: ["*a modal verb (no do, no to)", "a regular verb", "a noun"] },
      { q: "“Patients needn't worry” means…", options: ["*It isn't necessary for patients to worry.", "Patients mustn't worry.", "Patients didn't worry."] },
      { q: "“Nobody dared to object” uses dare as…", options: ["*a regular verb (dared + to)", "a modal verb", "a mistake"] },
    ]),
    table("need-dare"),
    choose(
      "Choose the correct option.",
      "1. You [*needn't/don't need/needn't to] come if you're busy.\n2. [*Dare we/Do we dare/Dare we to] ask what the long-term effects might be?\n3. She [*daren't/daren't to/doesn't dare] tell her parents about the test results.\n4. [*Need we/Do we need/Need we to] remind you that the deadline is tomorrow?\n5. Yesterday nobody [*dared to/dares to/dares] question the director's decision.\n6. [*Ought we to/Should we to/Ought we] allow companies to sell genetic data?\n7. We[*'d better not/'d not better/'d better not to] publish until we're sure.\n8. Researchers [*are supposed to/suppose to/are suppose to] get approval before starting.",
    ),
    gaps(
      "Rewrite the sentences. Use the word in brackets.",
      "1. It isn't necessary for you to sign today. (needn't) → You [needn't sign] today.\n2. Is it necessary for us to tell the patients? (need) → [Need we tell] the patients?\n3. He was too afraid to say no. (daren't / dare not) → He [daren't say/dare not say/dared not say] no.\n4. Should we really allow this? (ought) → [Ought we to] really allow this?\n5. It would be wise not to rush the trial. (better) → We [had better not rush/'d better not rush] the trial.\n6. The rule says that everyone must wear gloves. (supposed) → Everyone [is supposed to wear] gloves.",
    ),
    drag(
      "Complete the opinion piece with the words.",
      "Gene editing offers enormous hope. But [dare] we ignore the risks? Patients with serious diseases [needn't] be denied a cure. However, we [ought] to think carefully before editing embryos. Scientists are [supposed] to get approval first, and they had [better] respect the rules. [How] dare anyone experiment on children without oversight?",
      ["dares", "needs", "must"],
    ),
    tip("Say it right: *needn't* /ˈniːdnt/ and *daren't* /deənt/ — the t is often almost silent. *Dare we…?* and *How dare you!* sound dramatic and formal; in everyday speech people say *Should we…?* and *Do we really need to…?*"),
  ]),

  section("Reading: Dare we edit ourselves?", [
    tip("A long text (~770 words). First reading — 7 minutes: *Where does the writer draw the line between acceptable and unacceptable gene editing?* Then the tasks. Ask the student to find four examples of need, dare or ought."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["At the Asilomar conference, scientists agreed rules for their own research.", true],
        ["The 2015 summit encouraged scientists to start editing embryos for pregnancies.", false],
        ["He Jiankui's work was approved by an international committee.", false],
        ["Changes made by the approved sickle cell therapy are passed on to the patient's children.", false],
        ["The writer thinks the debate should include ordinary people, not only experts.", true],
        ["The writer believes gene editing should be banned completely.", false],
      ],
      {
        read: [
          "## 🧬 Dare we edit ourselves?",
          "Every few decades, science gives humanity a new power and, with it, an old question: just because we can do something, ought we to do it? With gene editing, that question has become unusually urgent. For the first time, scientists have a relatively cheap and precise tool for changing the DNA of living things — including, potentially, our own.",
          "The tool is called CRISPR-Cas9. Based on a system that bacteria use to defend themselves against viruses, it was turned into a gene-editing technique in 2012 by a team led by Jennifer Doudna and Emmanuelle Charpentier, who later received the Nobel Prize in Chemistry. Since then, it has spread to laboratories all over the world, used on plants, animals and human cells. What once took years and enormous budgets can now be done in weeks.",
          "Scientists have been here before. In 1975, at a conference center in Asilomar, California, researchers met to discuss the risks of a new technology that allowed them to combine DNA from different organisms. Rather than wait for governments to act, they agreed on safety rules for their own work. Asilomar is often held up as an example of scientists taking responsibility for their discoveries — though critics note that the public had little say in the discussion.",
          "Forty years later, in 2015, a similar meeting was held in Washington about human gene editing. Its conclusion was cautious. Editing the cells of a patient to treat a disease could go ahead, with the usual safeguards. But editing embryos in order to start a pregnancy — changes that would be passed on to every future generation — would be irresponsible, the organizers said, until the safety problems were solved and there was broad agreement in society.",
          "Not everyone listened. In November 2018, the Chinese scientist He Jiankui announced that twin girls had been born from embryos he had edited, supposedly to protect them against HIV. The reaction was immediate and almost universally hostile. Scientists pointed out that the girls had faced no serious risk that couldn't have been managed in other ways, that the edits might have unintended consequences nobody could predict, and that the parents had not been properly informed. In 2019, He was sentenced to three years in prison. Dare anyone try the same again? The episode showed how easily a single person could tamper with something that affects all of us — and how weak the oversight had been.",
          "Yet it would be a mistake to see gene editing only as a threat. In late 2023, regulators in the United Kingdom and the United States approved the first CRISPR-based therapy, for sickle cell disease and beta thalassemia, serious inherited blood disorders. The treatment edits a patient's own blood stem cells outside the body and then returns them. Crucially, these changes are not passed on to the patient's children. For people who have suffered painful crises all their lives, it offers something close to a cure. Patients with such diseases needn't fear that ethical debates will block this kind of treatment; most ethicists support it.",
          "The real moral dilemma lies elsewhere — in the space between curing disease and \"improving\" healthy people. Need we draw a line between preventing a deadly illness and choosing a child's height or intelligence? Most people instinctively feel that we should, but the line is hard to define. Is poor eyesight a disease? Is a high risk of heart disease? Critics fear that the technology could create a world of designer babies, available only to the rich, deepening inequalities that already exist. Others argue that refusing safe treatments that could prevent suffering would itself be ethically dubious.",
          "There is no simple answer, and that is precisely why the decision ought not to be left to scientists alone, however brilliant. Questions about what kind of humans we want to be belong to everyone: patients and their families, religious communities, philosophers, people with disabilities, and ordinary citizens. That makes the debate slower and messier. But on a question this important, speed is not a virtue.",
          "Perhaps the best approach is the one the Washington summit recommended: proceed with caution, keep the debate open, and be honest about what we don't know. We had better not wait until the technology has already decided for us. 🧭",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why is Asilomar often mentioned?", options: ["*as an example of scientists setting rules for themselves", "because it banned gene editing", "because the public decided everything"] },
      { q: "What did the 2015 summit say about editing embryos for pregnancies?", options: ["*It would be irresponsible until safety and broad agreement existed.", "It should start immediately.", "It was already common."] },
      { q: "Why was He Jiankui's work criticized?", options: ["*The risks were unknown, the girls weren't in serious danger, and parents weren't properly informed.", "It was too expensive.", "It was published too late."] },
      { q: "Why is the sickle cell therapy widely supported?", options: ["*It treats a serious disease, and its changes aren't inherited.", "It's cheap.", "It edits embryos."] },
      { q: "Who should decide about the future of gene editing, according to the writer?", options: ["*everyone, not only scientists", "only scientists", "only governments"] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. needing to be dealt with immediately: [urgent]\n2. exact and accurate: [precise]\n3. presented as a model: held [up] as an example\n4. unfriendly, showing strong opposition: [hostile]\n5. extremely important (adverb): [crucially]\n6. a good quality: a [virtue]",
    ),
    text("Talk about the text.", "- What is CRISPR, and why has it made the old ethical question so urgent?\n- Where would you draw the line: curing disease, preventing disease, enhancement?\n- If you could edit one gene in your future child to prevent a serious illness, would you? What about to make them taller?"),
    suggested("**Sample answers:**\n- *A cheap, precise tool for editing DNA — so the \"can we\" has suddenly become \"should we\".*\n- *Curing serious disease, yes; enhancement, no.*\n- *To prevent an illness, probably yes. Height — definitely not.*"),
  ]),

  section("Listening: The emotion app", [
    tip("A long listening — about 3 minutes 30 seconds. A client wants Kenji's team to build an app that “reads” employees' emotions through their webcams. Kenji, Aliya and Dias discuss whether they should. First listen: *What do they decide?* Second listen: the tasks. Ask the student to note need, dare, ought and had better."),
    ...listening(
      "Listen to Kenji, Aliya and Dias discussing a difficult project.",
      "**Kenji:** OK, thanks for staying. I need your honest opinion on something before I reply to a client. They want us to build an app that uses employees' webcams to measure their emotions during the working day. Happy, bored, stressed — a score every ten minutes, sent to their managers.\n\n**Aliya:** Every ten minutes?\n\n**Kenji:** Every ten minutes. They say it's about wellbeing. If someone looks stressed, the manager can offer support.\n\n**Dias:** Technically, it's possible. There are systems that try to recognize facial expressions. They're not very accurate, though.\n\n**Aliya:** That's my first problem. Do we really need to build something we know doesn't work properly? A person might look tired because they slept badly, or because they're concentrating. The app would turn that into \"low engagement\" and send it to their boss.\n\n**Kenji:** That's a fair point. Unintended consequences.\n\n**Aliya:** And a moral dilemma for the employee. Dare you show that you're stressed, if your boss is watching the numbers?\n\n**Dias:** Can I play devil's advocate? Some people do suffer at work in silence. If this helped one person get help earlier, wouldn't that be for the greater good?\n\n**Aliya:** In theory, yes. In practice, I think people would learn to smile at their screens.\n\n**Kenji:** I'm afraid she's right. People adapt to being watched. Then the data is useless — but it still exists.\n\n**Dias:** Who would own the data?\n\n**Kenji:** The client, according to the proposal. And that's my second concern. Need we remind ourselves what happens when companies collect sensitive data? It gets shared, sold, hacked.\n\n**Aliya:** Are employees even asked? Or is it just switched on?\n\n**Kenji:** The proposal says employees \"are supposed to be informed\". That's all.\n\n**Aliya:** \"Supposed to be informed\" isn't the same as agreeing.\n\n**Dias:** What about the managers, though? Wouldn't they find it useful?\n\n**Kenji:** Some would. But think about what a manager actually does with a score that says \"stress: 72\". Do they call the person in? Do they write it in a performance review? The proposal doesn't say. That's the loophole that worries me most — nobody has thought about what happens after the number appears.\n\n**Aliya:** And once the data exists, someone will find a use for it that nobody intended.\n\n**Dias:** OK, I'm convinced it's ethically dubious. But it's a big contract. If we say no, another company will just build it.\n\n**Kenji:** That's what people always say. Maybe it's true. But that's their decision. Ours is whether our name is on it.\n\n**Aliya:** And whether we'd want it used on us.\n\n**Kenji:** Exactly. I wouldn't.\n\n**Dias:** Neither would I, honestly.\n\n**Kenji:** So here's what I'm thinking. We needn't simply refuse. We could offer something different: an anonymous, voluntary wellbeing survey, results only shown for whole teams, never individuals. That gives managers useful information without watching anyone's face.\n\n**Dias:** And if the client says no?\n\n**Kenji:** Then we'd better walk away politely. I'd rather lose one contract than spend a year building something I'm ashamed of.\n\n**Aliya:** I'll draft the alternative proposal tonight.\n\n**Kenji:** Thank you. And Dias — you were right to argue the other side. Somebody ought to, in every meeting like this.\n\n**Dias:** Does that mean I get the next interesting project?\n\n**Kenji:** It means you get to present our alternative to the client. On Monday.\n\n**Dias:** I should have stayed quiet.",
    ),
    quiz("Listen and choose.", [
      { q: "What does the client want?", options: ["*an app that measures employees' emotions through webcams", "a wellbeing survey", "a video-call system"] },
      { q: "What is Aliya's first problem with the app?", options: ["*The technology isn't accurate enough.", "It's too expensive.", "It's too slow."] },
      { q: "Why does Dias play devil's advocate?", options: ["*to test whether the app could help people suffering in silence", "because he wants the contract", "because he disagrees with Kenji personally"] },
      { q: "What does Kenji propose instead?", options: ["*an anonymous, voluntary survey with team-level results", "the same app with fewer scores", "nothing at all"] },
      { q: "What will Dias have to do?", options: ["*present the alternative to the client on Monday", "write the code", "quit the project"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The app would send a score every ten minutes.", true],
      ["Dias says facial-expression systems are very accurate.", false],
      ["Kenji thinks people would adapt to being watched.", true],
      ["Employees would clearly have to agree before the app is used.", false],
      ["Kenji would rather lose the contract than build something he's ashamed of.", true],
      ["Aliya will draft the alternative proposal.", true],
    ]),
    gaps(
      "Complete the sentences from the meeting.",
      "1. Do we really [need] to build something we know doesn't work properly?\n2. [Dare] you show that you're stressed, if your boss is watching the numbers?\n3. [Need] we remind ourselves what happens when companies collect sensitive data?\n4. Employees are [supposed] to be informed.\n5. We [needn't] simply refuse.\n6. Then we'd [better] walk away politely.",
    ),
    text("Talk about the listening.", "- What does the client want the app to do?\n- What are Aliya's two problems? What's Dias's counter-argument?\n- Should Kenji's company build it? Why (not)?"),
    suggested("**Answers:** *Use webcams to score employees' emotions every ten minutes and send it to managers. Emotion recognition isn't accurate (tired vs concentrating), and people wouldn't dare show stress if the boss is watching. Dias: if it helped one person get help earlier, it might be for the greater good.*\n\n**Sample opinion:** *No — it would create fear, not wellbeing.*"),
  ]),

  section("Let's talk: Ethical dilemmas", [
    sort("Where would you draw the line? Sort — there's no single right answer, but this is a common view. 🧩", {
      "✅ widely accepted": ["editing a patient's cells to cure a deadly disease", "testing embryos for a serious inherited illness", "vaccines developed with genetic technology", "drought-resistant crops", "using DNA to identify victims of disasters"],
      "⚠️ highly controversial": ["choosing a baby's eye color", "editing embryos to make children taller", "selling genetic data to insurers", "reading employees' emotions by webcam", "bringing extinct animals back from DNA"],
    }),
    text(
      "Discuss 🗣️",
      "Choose two dilemmas from the list above that you find hardest. For each:\n\n- **Dare we** do it? What are the possible benefits?\n- What **unintended consequences** might there be?\n- **Need we** any special safeguards? Who should provide oversight?\n- **Ought** this to be decided by scientists, governments, or everyone?\n\nThen your teacher plays devil's advocate. Defend your position!",
    ),
    suggested("**Sample answers (gene editing of embryos):**\n- *Dare we do it? It could end inherited diseases.*\n- *Unintended consequences: changes passed to future generations, new health problems.*\n- *Need we safeguards? Absolutely — independent ethics boards and international rules.*\n- *It ought to be decided by society, not only by scientists.*\n\n**Your role:** push for both sides: *But who decides what counts as a \"disease\"?*"),
    tip("The sort shows a common view only; disagreement is welcome. Encourage nuanced answers (*It depends on… / provided that… / with strict safeguards*). Note need / dare / ought used naturally, and correct *needn't to / don't dare ask* → *needn't / daren't ask*. In a group: assign sides for a short mini-debate."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "You ___ come — we've finished.", options: ["*needn't", "needn't to", "don't need"] },
      { q: "___ we ask what happens next?", options: ["*Dare", "Dares", "Do dare"] },
      { q: "___ we to allow it?", options: ["*Ought", "Should", "Must"] },
      { q: "A gap in a rule that lets people avoid it is a ___.", options: ["*loophole", "safeguard", "oversight"] },
    ]),
    box(
      "Phrase of the day: with great power comes great responsibility",
      "🕸️ An old idea (made famous by a comic book superhero): the more you can do, the more carefully you must decide what to do.\n\n*Which new technology do you think needs the most responsibility?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- learn how scientists can now edit DNA — and why many of them are nervous 🧬\n- ask bold, formal questions: *Dare we…? Need we…? Ought we to…?* ⚖️\n- discuss real ethical dilemmas in science and technology 🤔\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: TED-Ed — Can humans be trusted with control over genetics? (Michael Vazquez and Raye Ploeger).", "SgtdVWEBXOM"),
      choose(
        "Choose.",
        "1. You [*needn't/needn't to/don't need] bring anything.\n2. She [*didn't dare to/didn't dared/didn't dares] look at the results.\n3. [*Dare I/Do I dare to/Dare I to] say it? I think we were wrong.\n4. Students [*are supposed to/supposed to/are suppose to] arrive by nine.\n5. We[*'d better/'d rather better/'d better to] check the data again.\n6. [*Ought we/Ought we to/Ought to we] accept this risk?\n7. How [*dare you/do you dare/dare you to] read my messages!\n8. Do we [*need to/need/needing] buy new equipment?",
      ),
      gaps(
        "Complete with one word.",
        "1. You [needn't] worry — everything is fine.\n2. How [dare] they publish without permission!\n3. [Ought] we to tell the public?\n4. We'd [better] not rush the decision.\n5. Visitors are [supposed] to wear a badge.\n6. Nobody [dared] to ask the professor a question.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["tamper with", "change something harmfully"],
        ["a safeguard", "a measure that protects against harm"],
        ["oversight", "official supervision"],
        ["ethically dubious", "morally questionable"],
        ["unintended consequences", "results nobody planned"],
        ["play God", "make decisions about life humans perhaps shouldn't"],
      ]),
      write(
        "Essay (220–260 words): “Editing human genes should be allowed only to treat serious diseases.” Discuss, using ideas from the lesson, and give your own opinion. Use at least three of: needn't, dare, ought, had better, be supposed to.",
        220,
        { read: "*Plan:* introduction · the case for treatment · the risks of going further · who should decide · conclusion. Useful: *Dare we…? / Ought we to…? / We needn't… / proceed with caution / unintended consequences*" },
      ),
      record("Record a 1–2 minute answer: “A technology I'm excited about — and one I'm worried about.” 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
