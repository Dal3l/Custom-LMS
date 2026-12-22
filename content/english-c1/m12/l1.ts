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

// 12.1 Be that as it may… — G: advanced linkers and concession (be that as it may, notwithstanding, albeit, even so, all the same, that said, nonetheless, granted, admittedly, while / whereas); style and variety. V: decisions and values (a crossroads, burn your bridges, core values, integrity, compromise your principles, hedge your bets, irrevocable, soul-searching, in good conscience, second-guess, ambivalent, bite the bullet). S: justify an important decision. Main format: late starters (true / false) + a long reading (Leo: the contract we didn't sign, ~800 words) + Ruth Chang's TED talk + a long listening (Daniyar tells Saule and Madina about his decision, ~3:15).
// Facts checked: Julia Child published "Mastering the Art of French Cooking" in 1961, aged 49; Vera Wang started designing wedding dresses at about 40; Ray Kroc began working with the McDonald brothers at 52; Toni Morrison published her first novel, "The Bluest Eye", in 1970, at 39; Mozart wrote his first symphony as a child of about eight. Radiohead released "In Rainbows" (2007) on a pay-what-you-want basis after their EMI contract ended; Chance the Rapper's "Coloring Book" won the Grammy for Best Rap Album in 2017 — the first streaming-only album to win a Grammy — without a record label.
// Vocabulary checked against A1–B2 and C1 modules 1–11: no repeats ("a turning point", "take the plunge", "a leap of faith", "a calculated risk", "weigh up", "keep your options open", "in hindsight" avoided — used before).
// Warm-up format: true / false (late starters) — after a quiz in 11.4. Characters: Leo (the reading; band with drummer Sanzhar), Daniyar (Seoul), his grandmother Saule and sister Madina (Almaty).
export default lesson("c1-12.1", "Be that as it may…", () => [
  section("Warm-up: Is it ever too late?", [
    box(
      "Today you will…",
      "- meet people who changed direction late — and a band that said no to a big contract 🎸\n- admit a point and still win the argument: *Be that as it may… albeit… notwithstanding…* ⚖️\n- explain and justify an important decision in your own life 🧭",
    ),
    trueFalse(
      "Late starters and early stars: true or false? ⏳",
      [
        ["Julia Child published her famous French cookbook when she was 49.", true],
        ["Vera Wang started designing wedding dresses when she was about 20.", false],
        ["Ray Kroc began working with the McDonald brothers at 52.", true],
        ["Toni Morrison published her first novel at 39.", true],
        ["Mozart wrote his first symphony when he was about 25.", false],
      ],
    ),
    text(
      "Talk to your teacher.",
      "- Which fact surprised you? Do you think it's harder to change direction now than it was for them?\n- Have you ever been at a crossroads? What did you choose — and why?\n- What's more dangerous: changing direction too often, or never changing at all?",
    ),
    suggested("**Sample answers:**\n- *That Julia Child published her first book at 49 — it's never too late.*\n- *Yes — I chose to leave my safe job; I wanted to grow.*\n- *Never changing at all — you never learn who you could be.*"),
    tip("Vera Wang was a figure skater and a fashion editor before she designed her first dress at about 40; Mozart wrote his first symphony at around eight. Today's lesson is about decisions: how we make them, and how we explain them to others."),
  ]),

  section("Vocabulary: Decisions and values", [
    words("Decisions and values", [
      ["a crossroads", "🛣️ a point where you must make an important choice", "After university, I was at a crossroads."],
      ["burn your bridges", "🔥 do something that makes it impossible to go back"],
      ["core values", "💎 the most important beliefs that guide you"],
      ["integrity", "🧭 being honest and following your moral principles"],
      ["compromise your principles", "🫤 do something that goes against what you believe"],
      ["hedge your bets", "🎲 avoid committing fully to one choice, to reduce risk"],
      ["irrevocable", "🔒 impossible to change or undo"],
      ["soul-searching", "🔍 long, careful thinking about your feelings and values"],
      ["in good conscience", "😇 without feeling that you're doing something wrong"],
      ["second-guess", "🔄 doubt a decision after you've made it"],
      ["ambivalent", "🌗 having mixed feelings about something"],
      ["bite the bullet", "🦷 finally do something difficult that you've been avoiding"],
    ]),
    match("Match the situations and the phrases.", [
      ["She left her job and sent her boss a very rude email.", "burn your bridges"],
      ["He applied to five universities in three countries, just in case.", "hedge your bets"],
      ["After months of delay, I finally told my parents I was leaving.", "bite the bullet"],
      ["“I can't sell this product — I know it doesn't work.”", "in good conscience"],
      ["“I'm happy about the move, but also a bit sad.”", "ambivalent"],
      ["Once you sign the contract, you can't cancel it.", "irrevocable"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. After a lot of soul-[searching], she decided to stay.\n2. Honesty and kindness are my core [values].\n3. He was admired for his [integrity]: he never lied, even when it cost him.\n4. Don't [second-guess] yourself — you made the right choice.\n5. I won't compromise my [principles] for money.\n6. At thirty, I found myself at a [crossroads]: stay safe or start again.",
    ),
    quiz("Collocations. Choose the word that fits.", [
      { q: "The decision is final and ___.", options: ["*irrevocable", "irreplaceable", "irregular"] },
      { q: "She showed great ___ by refusing the bribe.", options: ["*integrity", "intensity", "integration"] },
      { q: "I'm deeply ___ about moving abroad.", options: ["*ambivalent", "ambitious", "ambiguous"] },
      { q: "Months of soul-___ led to a simple answer.", options: ["*searching", "seeking up", "finding"] },
    ]),
    tip("Pronunciation: *CROSSroads, inTEGrity, irREVocable, amBIValent, SOUL-searching*. Don't confuse *ambivalent* (mixed feelings) with *ambiguous* (unclear meaning, 9.1)."),
  ]),

  section("Reading: The contract we didn't sign", [
    tip("A long text (~800 words). First reading — 7 minutes: *Why did Leo's band refuse the contract, and does he regret it?* Then the tasks. Ask the student to find five linkers of concession."),
    trueFalse(
      "Read Leo's article. True or false?",
      [
        ["The label wanted to change the band's name and some of their songs.", true],
        ["Sanzhar wanted to sign the contract immediately.", false],
        ["Leo mentions Radiohead and Chance the Rapper as examples of artists who worked without a traditional label.", true],
        ["Leo admits that refusing the contract had real costs.", true],
        ["The band stopped playing after the decision.", false],
        ["Leo says he never second-guesses the decision.", false],
      ],
      {
        read: [
          "## 🎸 The contract we didn't sign",
          "*by Leo, guitarist and songwriter*",
          "Two years ago, a man in a very expensive jacket offered our band a contract. It was from a big label, the kind of company whose logo we'd seen on albums since we were teenagers. The money was more than all four of us had earned from music in our whole lives. We had dreamed of this moment in rehearsal rooms that smelled of old carpet. And after three weeks of soul-searching, we said no.",
          "People still ask me why. The short answer is that the contract asked us to become a different band. The label loved our sound, albeit a \"cleaner\" version of it. They wanted to change our name to something \"more international\". They wanted the rights to our songs for fifteen years, including the ones we hadn't written yet. And they suggested — very politely — that \"Bus Number Nine\", our most popular song, should be re-recorded in English only, without the Kazakh chorus. That chorus is the reason the song exists. I wrote it for my grandmother.",
          "Be that as it may, it wasn't an easy decision, and I don't want to pretend it was. I was the one who wanted to sign. I had spent ten years playing in bars for free beer. I was tired of explaining to my parents that I had a \"real job\" too. Notwithstanding all my doubts about the name and the chorus, part of me thought: this is the chance; you don't get two. Sanzhar, our drummer, felt the opposite. He kept asking one question: \"In fifteen years, will these still be our songs?\" I didn't have an answer.",
          "We hedged our bets for a while. We asked for changes to the contract. Some were accepted, albeit reluctantly; most were not. We talked to other musicians. One told us signing was the best thing that had ever happened to her; another said it had taken him eight years to buy back the rights to his own album. Both, I suspect, were telling the truth.",
          "I also read about artists who had chosen differently. When their contract with EMI ended, Radiohead released *In Rainbows* in 2007 and let fans pay whatever they wanted for the download. In 2017, Chance the Rapper won a Grammy for an album released only on streaming services, without a record label at all. Granted, we are not Radiohead, and Almaty is not Chicago. Even so, those stories showed me that the old path was no longer the only one.",
          "In the end, it came down to our core values — a phrase I used to find embarrassing. We made a list. At the top, all four of us wrote the same thing, in different words: we want to make music that sounds like where we come from. Nobody wrote \"money\" first, although, to be honest, two of us wrote it second. Once we saw the list, we couldn't, in good conscience, sign something that asked us to change the very thing we cared about most.",
          "So we said no. Politely — we didn't want to burn our bridges. And then came the hard part: living with it.",
          "I'd love to tell you that everything went brilliantly. It didn't, at least not at first. That year was lean. Sanzhar worked night shifts at a hotel; I taught guitar to eleven-year-olds who mainly wanted to learn one video-game theme. We recorded our second album in my aunt's basement, which flooded twice. More than once, I second-guessed the decision at three in the morning. I still do, sometimes.",
          "That said, something unexpected happened. Because we owned our songs, we could do what we liked with them. A Korean film director heard \"Bus Number Nine\" online and asked to use it — Kazakh chorus and all. A small European festival invited us because, as the organizer put it, \"you don't sound like anyone else\". We earn nowhere near as much as the contract offered, but we earn it on our own terms, and our audience is growing, albeit slowly.",
          "Was it the right choice? I honestly don't know. Decisions like this are irrevocable; there's no way to see the other version of your life. What I do know is that I can explain it — to my parents, to fans, and to myself at three in the morning. Maybe that's the best test of a hard decision: not whether it worked out, but whether you'd make it again for the same reasons. I would. 🎶",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What was the biggest problem with the contract for Leo?", options: ["*It asked the band to change who they were, including the Kazakh chorus.", "The money was too low.", "It was only for one year."] },
      { q: "What was Sanzhar's main question?", options: ["*Will these still be our songs in fifteen years?", "How much will we earn?", "When can we start?"] },
      { q: "How did the band finally decide?", options: ["*They wrote down their core values.", "They tossed a coin.", "Their manager decided."] },
      { q: "What is Leo's test of a hard decision?", options: ["*whether you'd make it again for the same reasons", "whether it made money", "whether everyone agreed"] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. not willingly (adverb): [reluctantly]\n2. honestly (four words): to be [honest]\n3. poor, with little money (about a period of time): [lean]\n4. the exact thing (two words, “the ___ thing”): the [very] thing\n5. according to your own rules (three words): on our own [terms]\n6. had a good result (three words): worked [out]",
    ),
    text("Talk about the text.", "- What did the label want the band to change? Why did they say no?\n- Was it the right decision, in your view? What did they risk losing?\n- Have you ever turned down something attractive because it would have changed who you are?"),
    suggested("**Sample answers:**\n- *A cleaner sound and a more \"international\" name — they'd have become a different band.*\n- *Yes, if they can make a living — they risked the money and the big audience.*\n- *A well-paid job that would have meant giving up my evenings for music.*"),
  ]),

  section("Grammar: Advanced linkers and concession", [
    quiz("Notice the rule 🔍 Look: “Be that as it may, it wasn't an easy decision.” · “Our audience is growing, albeit slowly.” · “Notwithstanding all my doubts, …”", [
      { q: "“Be that as it may” means…", options: ["*Even if that is true…", "Because of that…", "If that happens…"] },
      { q: "What comes after albeit?", options: ["*a short phrase (slowly, a small one), not a full clause", "a full clause (it was slow)", "only a noun"] },
      { q: "“Notwithstanding all my doubts” is closest to…", options: ["*despite all my doubts", "because of all my doubts", "without any doubts"] },
    ]),
    table("advanced-linkers"),
    choose(
      "Choose the correct option.",
      "1. The job pays well. [*Be that as it may/Be it as that may/Be that it may], I'm not happy there.\n2. It was a success, [*albeit/although/despite] a modest one.\n3. [*Notwithstanding/Notwithstanding that/Notwithstand] the cost, we went ahead.\n4. It's a risk. [*Even so/Even/Even if], I think we should try.\n5. [*Granted/Granting/Grant], it's not perfect. But it's better than nothing.\n6. [*While/During/Despite] I respect your view, I can't agree.\n7. The plan was, [*nonetheless/none the more/none the less of], approved.\n8. He agreed, [*albeit reluctantly/albeit he was reluctant/albeit reluctant he].",
    ),
    gaps(
      "Rewrite the sentences. Use the word in brackets. Two to five words.",
      "1. It was a victory, but only a small one. (albeit) → It was a victory, [albeit a small one].\n2. Despite the bad weather, the festival went ahead. (notwithstanding) → [Notwithstanding the bad weather], the festival went ahead.\n3. That may be true, but we need a decision today. (be) → [Be that as it may], we need a decision today.\n4. I admit it's expensive. But it will last for years. (granted) → [Granted, it's expensive]. But it will last for years.\n5. She is outgoing, but her sister is quiet. (whereas) → She is outgoing, [whereas her sister is] quiet.\n6. It's risky. Even so, I'm going to try. (same) → It's risky. [All the same], I'm going to try.",
    ),
    sort("Formal writing or neutral speech? Sort. 🧩", {
      "📜 more formal (essays, reports)": ["notwithstanding", "albeit", "nonetheless", "be that as it may", "whereas"],
      "🗣️ more neutral (speech, emails)": ["even so", "that said", "all the same", "still", "mind you"],
    }),
    drag(
      "Complete Madina's message with the words.",
      "I know Daniyar's offer in Seoul is amazing. [Be] that as it may, I really want him to come home. Grandma says she's fine, [albeit] a bit tired lately. [Granted], it's his life, not ours. [That] said, he should know how much we miss him. [Notwithstanding] the distance, we talk every day. [Even] so, a video call is not the same as a hug.",
      ["Although", "Despite", "However"],
    ),
    tip("Style and variety: don't use the same linker twice in one paragraph. A C1 text mixes neutral (*even so, that said*) and formal (*nonetheless, albeit*) linkers depending on the register. In speech, *be that as it may* sounds very formal — use it for effect, or in a debate."),
  ]),

  section("Video: How to make hard choices", [
    video("Watch: Ruth Chang — How to make hard choices (TED, ~15 minutes).", "8GQZuzIdeQQ"),
    quiz("Watch and choose.", [
      { q: "What was Ruth Chang's own hard choice?", options: ["*whether to be a lawyer or a philosopher", "where to live", "whether to marry"] },
      { q: "According to Chang, why are hard choices hard?", options: ["*Neither option is simply better — they're “on a par”.", "We are bad at math.", "We don't have enough information."] },
      { q: "What does she suggest we do when choices are on a par?", options: ["*create our own reasons — decide who we want to be", "always choose the safer option", "let others decide"] },
      { q: "How does she see hard choices?", options: ["*as an opportunity, not a curse", "as a sign of failure", "as something to avoid"] },
    ]),
    text(
      "After the video: talk about it.",
      "- Do you agree that some choices are “on a par”, neither better nor worse?\n- How would Ruth Chang explain Leo's decision?\n- Think of a hard choice you made. Did you choose the safer option, or did you decide who you wanted to be?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Yes — sometimes options are different but equally good.*\n- *Leo didn't choose the \"better\" option; he chose who he wanted to be — an independent musician.*\n- *I chose a creative job over a well-paid one — I decided who I wanted to be.*"),
    tip("The talk is about 15 minutes. If time is short, watch the first 8 minutes (her story and the idea of “on a par”). Ask the student to summarize her argument with concession linkers: *Granted, … Even so, … Be that as it may, …*"),
  ]),

  section("Listening: Daniyar's decision", [
    tip("A long listening — about 3 minutes 15 seconds. Daniyar got the full-time job in Seoul after his tough interview (9.4). He has also had an offer from a company in Almaty. He calls Saule and Madina to tell them what he's decided. First listen: *What does he decide, and why?* Second listen: the tasks."),
    ...listening(
      "Listen to Daniyar telling his family about his decision.",
      "**Madina:** He's calling! Grandma, put your glasses on, you'll want to see his face.\n\n**Saule:** I can see perfectly well. Hello, my dear!\n\n**Daniyar:** Hi, Grandma. Hi, Madina. OK. I've decided. I wanted you two to be the first to know.\n\n**Madina:** And?\n\n**Daniyar:** I'm staying in Seoul. For two years. Then I'm coming home.\n\n**Madina:** Two years.\n\n**Daniyar:** I know you wanted me to take the Almaty offer. Let me explain properly, because I've done a lot of soul-searching this month.\n\n**Saule:** We're listening.\n\n**Daniyar:** The Almaty job is good. Granted, the salary is almost the same, and I'd be near you both. Be that as it may, I'd be doing the same work I'm doing now, only with less experience behind me. In Seoul, they've offered me my own project — leading the work with Central Asian clients. That's exactly what I said in my interview I wanted to do. If I turn it down now, I don't think it will come again.\n\n**Madina:** But there will be other jobs here. Better ones, even.\n\n**Daniyar:** Maybe. Even so, they'll be better because of what I learn there. That's the point. I'm not choosing Seoul instead of home. I'm choosing Seoul so that I can come home with something to bring.\n\n**Saule:** And why two years? Why not one? Or five?\n\n**Daniyar:** Because I promised myself. Two years to lead one project from start to finish. Any longer and I think I'd start building a whole life there, and then it gets harder to leave. I don't want to hedge my bets forever. I'd rather make a decision with a date on it.\n\n**Madina:** You've thought about this a lot.\n\n**Daniyar:** I wrote a list. Leo told me about his band's list of values, so I copied him. At the top I wrote \"family\". Second, \"learning\". And I realized I'd been treating them like enemies. They're not. Notwithstanding the distance, I talk to you every day. And the learning is for the family too, in the end.\n\n**Saule:** That's a very nice speech. Did you practice it?\n\n**Daniyar:** Twice. Albeit badly. I was very nervous.\n\n**Madina:** And what about the people at the Almaty company? Won't they be offended?\n\n**Daniyar:** I called them yesterday. I didn't want to burn my bridges, so I told them the truth: that I was honored, and that I'd love to talk again in two years. The director laughed and said, \"In two years, you'll be more expensive.\" I think that was a compliment.\n\n**Madina:** It was. Bite the bullet, call them early, keep it honest — Grandpa would have approved. But I'm still sad, you know.\n\n**Daniyar:** I know. I'm ambivalent too, honestly. Part of me wanted the Almaty job, just to stop missing everyone. That said, I think I'd regret it. And I'd rather second-guess a brave decision than a safe one.\n\n**Saule:** Can I say something now?\n\n**Daniyar:** Of course.\n\n**Saule:** When your grandfather was offered the job at the ministry, he said no, because it would take him away from his school. Everyone told him he was mad. He never regretted it. Your situation is the opposite, but the reason is the same: you're choosing the work that means something. So go. Do it properly. And come back with your project finished.\n\n**Daniyar:** Thank you, Grandma. That means everything.\n\n**Madina:** Fine. But you're flying home for New Year, both years. That's not negotiable.\n\n**Daniyar:** Agreed. I've already looked at tickets.\n\n**Saule:** And you'll eat properly.\n\n**Daniyar:** Grandma, I've been eating properly my whole life.\n\n**Saule:** That's a matter of opinion.",
    ),
    quiz("Listen and choose.", [
      { q: "What does Daniyar decide?", options: ["*to stay in Seoul for two years and then come home", "to take the Almaty job", "to stay in Seoul forever"] },
      { q: "Why does he prefer the Seoul job?", options: ["*He's been offered his own project with Central Asian clients.", "The salary is much higher.", "He doesn't like Almaty."] },
      { q: "Why does he choose exactly two years?", options: ["*Long enough to finish a project, short enough not to build a whole life there.", "His contract is for two years.", "His visa ends then."] },
      { q: "What did Daniyar copy from Leo?", options: ["*the idea of a list of values", "his guitar", "his contract"] },
      { q: "Why does Saule mention her husband?", options: ["*He also chose the work that meant something to him.", "He worked in Seoul.", "He wanted Daniyar to be a teacher."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The salaries of the two jobs are almost the same.", true],
      ["Daniyar says the Almaty job would give him new kinds of work.", false],
      ["Daniyar practiced his speech twice.", true],
      ["Daniyar feels completely sure and has no mixed feelings.", false],
      ["Madina insists he comes home for New Year.", true],
      ["Saule thinks Daniyar has always eaten properly.", false],
    ]),
    gaps(
      "Complete the phrases from the conversation.",
      "1. [Granted], the salary is almost the same.\n2. Be that as it [may], I'd be doing the same work.\n3. [Even] so, they'll be better because of what I learn there.\n4. [Notwithstanding] the distance, I talk to you every day.\n5. Twice. [Albeit] badly.\n6. That [said], I think I'd regret it.",
    ),
    text("Talk about the listening.", "- What has Daniyar decided? Why?\n- How does he answer Madina's objection?\n- Was it the right decision? What would you have chosen?"),
    suggested("**Answers:** *To stay in Seoul for two years, then come home. In Seoul he's been offered his own project with Central Asian clients; in Almaty he'd do the same work. \"I'm not choosing Seoul instead of home — I'm choosing it so I can come home with something to bring.\"*\n\n**Sample opinion:** *Yes — two years is a clear plan.*"),
  ]),

  section("Let's talk: Justify a decision", [
    text(
      "Explain an important decision 🧭",
      "Choose ONE important decision — one you've made, one you're facing now, or one from the lesson (Leo's or Daniyar's). Talk for **2–3 minutes**:\n\n1. What was the choice? What were the options?\n2. What did you (or they) gain and lose with each one?\n3. Which core values decided it?\n4. What would you say to someone who disagrees?\n5. Would you make the same choice again, for the same reasons?\n\nThen your teacher plays devil's advocate and challenges your decision. Defend it — politely.\n\nUse: *Granted, … · Be that as it may, … · Even so, … · …albeit… · Notwithstanding… · That said, … · In good conscience, I couldn't…*",
    ),
    suggested("**Sample answer:** *The choice was between a well-paid job in a bank and a lower-paid job at a small design studio. With the bank I'd have gained security; with the studio, creativity. Granted, the money mattered. Be that as it may, my core value is doing something I'm proud of. In hindsight, I'd make the same choice — albeit with more savings first!*\n\n**Your questions:** *What did you have to sacrifice? Did you ever second-guess it?*"),
    tip("Challenge the student's decision firmly but kindly (*But wasn't that a huge risk? Didn't you burn your bridges?*). Reward concessions followed by a strong counterpoint — that's the C1 move. If the topic is personal, let the student choose a less sensitive decision (a course, a city, a purchase)."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "It worked, ___ slowly.", options: ["*albeit", "although", "despite"] },
      { q: "___ the risks, they went ahead.", options: ["*Notwithstanding", "Although", "Even so"] },
      { q: "Mixed feelings about something: ___.", options: ["*ambivalent", "ambiguous", "irrevocable"] },
      { q: "Finally do something difficult: bite the ___.", options: ["*bullet", "bridge", "bet"] },
    ]),
    box(
      "Phrase of the day: would you make it again?",
      "🧭 Leo's test of a hard decision: not *did it work out?* but *would I make it again for the same reasons?*\n\n*Which of your decisions passes this test?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- meet people who changed direction late — and a band that said no to a big contract 🎸\n- admit a point and still win the argument: *Be that as it may… albeit… notwithstanding…* ⚖️\n- explain and justify an important decision in your own life 🧭\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Linking words of contrast (BBC English Class).", "PccESvY9H58"),
      choose(
        "Choose the correct option.",
        "1. The flat is small, [*albeit/although/despite] comfortable.\n2. [*Be that as it may/Be as it may/Be that may], we still need more space.\n3. [*Notwithstanding/Despite of/Notwithstand] the delay, the project was a success.\n4. [*Admittedly/Admitting/Admit], I was wrong.\n5. It's late. [*All the same/All same/All of same], let's finish the report.\n6. Leo writes the lyrics, [*whereas/whereby/whereupon] Sanzhar writes the rhythms.",
      ),
      gaps(
        "Complete with one word.",
        "1. After years of soul-[searching], he became a teacher.\n2. I won't compromise my [principles].\n3. She left on good terms — she didn't want to burn her [bridges].\n4. He's applying everywhere to hedge his [bets].\n5. The decision is [irrevocable]: you can't change it later.\n6. Stop trying to [second-guess] every choice you make.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["a crossroads", "a point of important choice"],
        ["core values", "your most important beliefs"],
        ["integrity", "honesty and strong principles"],
        ["in good conscience", "without feeling it's wrong"],
        ["ambivalent", "having mixed feelings"],
        ["bite the bullet", "finally do something difficult"],
      ]),
      write(
        "Write an essay (220–260 words): “The most important decisions should be made with the head, not the heart.” Discuss both sides and use at least five different linkers of concession and contrast (albeit, notwithstanding, be that as it may, granted, even so…).",
        220,
        { read: "*Useful:* It is often argued that… · Granted, … · Be that as it may, … · Notwithstanding…, … · …, albeit… · On balance, …" },
      ),
      record("Record a 1–2 minute explanation of an important decision you've made. Explain the options, your values and whether you'd make it again. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
