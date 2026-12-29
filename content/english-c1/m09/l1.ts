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
  words,
  write,
} from "../../kit";

// 9.1 I hope so — I'd rather not — G: ellipsis and substitution: so / not after think, hope, expect, suppose, be afraid; do so / do that; one / ones; to without the verb (I'd love to, I'd rather not); auxiliaries replacing verbs; spoken ellipsis (Sounds good. Seen it.). V: language and communication at C1 (ambiguous, get across, convey, a slip of the tongue, not mince your words, verbose, succinct…). S: sound natural in an argument. Main format: language facts (quiz) + a long reading (Laura on why her best students sound like textbooks, ~770 words) + a long listening (Madina, Daniyar and Saule plan a birthday, ~3:10).
// Facts checked: about 7,000 languages are spoken in the world today (Ethnologue lists over 7,000); Stivers et al. (PNAS, 2009) — across ten languages, the typical gap between one speaker's turn and the next was about 200 milliseconds; Kazakhstan decided in 2017 to move the Kazakh alphabet from Cyrillic to Latin script, with a gradual transition; Clark & Fox Tree (2002) — English speakers tend to use "uh" before shorter pauses and "um" before longer ones.
// Vocabulary checked against A1–B2 and C1 modules 1–8: no repeats ("articulate", "eloquent", "get to the point", "jargon" avoided — used before).
// Warm-up format: quiz (language facts) — after a match in 8.4. Characters: Laura (the column), Madina, Daniyar (in Seoul, on a video call), their grandmother Saule.
export default lesson("c1-9.1", "I hope so — I'd rather not", () => [
  section("Warm-up: Talking about talking", [
    box(
      "Today you will…",
      "- find out how fast conversations really move — and why fluent speakers say less 🗣️\n- avoid repeating yourself: *I hope so. I'd rather not. I'd love to. The blue one.* ✂️\n- argue naturally, like a fluent speaker 💬",
    ),
    quiz("Language facts: choose. 🌍", [
      { q: "About how many languages are spoken in the world today?", options: ["*about 7,000", "about 700", "about 70,000"] },
      { q: "In a conversation, the typical gap before the next person speaks is about…", options: ["*a fifth of a second", "two seconds", "five seconds"] },
      { q: "In 2017, Kazakhstan decided to move the Kazakh alphabet from Cyrillic to…", options: ["*Latin script", "Arabic script", "Greek script"] },
      { q: "Research suggests English speakers use “um” and “uh” to…", options: ["*signal a pause — “um” usually before a longer one", "show they're angry", "end the conversation"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Which fact surprised you most?\n- When you speak English, do you sometimes feel “too slow” to join a conversation? Why?\n- Do you think your English sounds natural, or more like a textbook? What makes the difference?",
    ),
    suggested("**Sample answers:**\n- *That we wait only about 200 milliseconds before answering!*\n- *Yes — by the time I've built my sentence, the topic has changed.*\n- *More like a textbook — I don't use short replies like \"I'd love to\" or \"Hope not\".*"),
    tip("The 200-millisecond gap is why learners often feel they can't get into a conversation: by the time they've planned a full sentence, someone else has spoken. Ellipsis — short, natural answers — is one way to keep up."),
  ]),

  section("Vocabulary: Getting your message across", [
    words("Language and communication", [
      ["ambiguous", "🔀 having more than one possible meaning", "The instructions were ambiguous, so we did it wrong."],
      ["get (something) across", "📨 make people understand an idea"],
      ["convey", "🚚 express or communicate a feeling or idea"],
      ["succinct", "✂️ short and clear, using few words"],
      ["verbose", "📚 using too many words"],
      ["rambling", "🌀 long and badly organized (about speech or writing)"],
      ["a slip of the tongue", "👅 a small mistake when speaking"],
      ["not mince your words", "🔪 say exactly what you think, even if it's unpleasant"],
      ["be lost for words", "😶 be so surprised that you can't speak"],
      ["hang on someone's every word", "👂 listen with great attention"],
      ["a figure of speech", "🎭 an expression not meant literally"],
      ["put (something) into words", "💭 express a feeling clearly"],
    ]),
    match("Match the sentences and the phrases.", [
      ["“I said ‘Mum’ to my teacher. Everyone laughed.”", "a slip of the tongue"],
      ["“When he proposed, I couldn't say anything at all.”", "be lost for words"],
      ["“She told the director his plan was a disaster.”", "not mince your words"],
      ["“The whole room listened in silence to the old man's story.”", "hang on someone's every word"],
      ["“‘It's raining cats and dogs’ — no animals are involved.”", "a figure of speech"],
      ["“I know how I feel, but I can't explain it.”", "put something into words"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. The report was [verbose]: forty pages that could have been four.\n2. A good summary should be [succinct].\n3. His speech was [rambling] — he kept changing the subject.\n4. The message was [ambiguous]: “Meet me at the bank” — which bank?\n5. Music can [convey] emotions that words cannot.\n6. She used simple examples to get her point [across].",
    ),
    tip("Pronunciation: *amBIGuous, sucCINCT, verBOSE, conVEY*. Collocations: *deeply ambiguous, a succinct summary, a rambling speech, convey a message / a feeling*."),
    text("Use the new words. 🗣️", "- Are you succinct or verbose when you write emails?\n- When were you last lost for words?\n- Do you know someone who doesn't mince their words? Do you like it?"),
    suggested("**Sample answers:**\n- *Verbose, I'm afraid — I'm working on it.*\n- *When my colleagues threw me a surprise party.*\n- *My boss — refreshing, but it can hurt.*"),
  ]),

  section("Reading: Why my best students sound like textbooks", [
    tip("A long text (~770 words). First reading — 7 minutes: *What does Laura think makes speech sound natural?* Then the tasks. Ask the student to find five examples of ellipsis or substitution in the text."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Laura's advanced students often speak in complete, grammatically perfect sentences.", true],
        ["According to research, people usually wait about two seconds before answering.", false],
        ["Fluent speakers often leave out words that are obvious from context.", true],
        ["Laura thinks “um” and “uh” are always signs of a bad speaker.", false],
        ["Laura's student Asem made a mistake in grammar during a negotiation.", false],
        ["Laura recommends listening to real conversations, not only textbook dialogues.", true],
      ],
      {
        read: [
          "## 🗣️ Why my best students sound like textbooks",
          "*by Laura, an English teacher in Almaty*",
          "Some of my most advanced students have a strange problem. Their grammar is excellent, their vocabulary is wide, and they rarely make mistakes. Yet when they speak, they sound slightly unnatural — polite, careful and somehow distant, like a well-written letter read aloud. It took me a while to work out why. They say too much.",
          "Here is a typical example. I ask a student, \"Are you coming to the party on Friday?\" A native speaker would probably answer, \"Hope so,\" or \"Can't, I'm afraid,\" or \"Wouldn't miss it.\" My student answers, \"Yes, I am planning to come to the party on Friday.\" Every word is correct. But no one talks like that. The sentence is grammatically perfect and conversationally strange.",
          "The missing skill has a name: *ellipsis*, leaving out words that the listener can easily guess, and *substitution*, replacing a longer phrase with a short one. \"I think so\" replaces a whole clause. \"The blue one\" saves us repeating \"jacket\". \"I'd love to\" means \"I'd love to come to your party\", without saying most of it. These tiny tools are everywhere in natural speech, but they rarely get much attention in class, because they seem too simple to teach.",
          "They matter more than they seem, for a very practical reason: speed. In 2009, a team of researchers led by Tanya Stivers recorded conversations in ten very different languages, from Japanese to Danish to a language spoken in Papua New Guinea. They found that, in all of them, the typical gap between one person finishing and the next person starting was remarkably short — about 200 milliseconds, a fifth of a second. That is faster than it takes most of us to plan a complete sentence. It means that skilled speakers start preparing their answer while the other person is still talking, and they keep their answers short when they can.",
          "So when my students build a full, careful sentence before speaking, they arrive too late. By the time they're ready, the conversation has moved on. In group discussions, this is why some learners say they \"can't get in\": they're not slow thinkers; they're simply preparing too much.",
          "Natural speech is also full of things that textbooks quietly remove. People repeat themselves, start sentences they don't finish, and fill pauses with sounds like \"um\" and \"uh\". These are often treated as mistakes, but research suggests they do real work. The psychologists Herbert Clark and Jean Fox Tree found in 2002 that English speakers tend to use \"uh\" before a short pause and \"um\" before a longer one — a kind of signal to the listener: *I'm still here; I haven't finished*. A few of them are completely normal. Too many, of course, and a speech becomes rambling.",
          "One of my students, Asem, discovered the difference in a negotiation at work. She had prepared beautiful, complete answers in English. Her partners from London, however, kept answering in fragments: \"Fair enough.\" \"Not really.\" \"Could do.\" \"Worth a try.\" She told me afterwards that she understood every word, but felt she was always one step behind. \"They weren't speaking worse English than me,\" she said. \"They were speaking faster English.\"",
          "What can learners do? First, notice. Listen to real conversations — podcasts, interviews, films without subtitles — and pay attention to what people leave out. Second, practice short answers on purpose. When someone asks, \"Would you like some tea?\", resist \"Yes, I would like some tea\" and try \"I'd love some\" or \"Go on, then.\" Third, accept that natural speech is a little messy. Starting a sentence before you know exactly how it will end is not a failure. Fluent speakers do it all the time.",
          "None of this means abandoning complete sentences. In formal writing, in presentations and in exams, you still need them, and an ambiguous fragment can cause real confusion. The goal is flexibility: knowing when to say everything, and when to trust your listener to fill in the gaps.",
          "Last week, I asked one of my most careful students whether she'd finished her essay. She paused, smiled and said, \"Almost.\" I'm not sure she knows how proud I was. 😊",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What is the problem with Laura's advanced students?", options: ["*They say too much and sound unnatural.", "They make many grammar mistakes.", "They speak too fast."] },
      { q: "Why does the 200-millisecond gap matter?", options: ["*There's no time to plan a complete sentence before answering.", "It shows that people are rude.", "It's only true in English."] },
      { q: "What did Clark and Fox Tree find about “um” and “uh”?", options: ["*They signal pauses of different lengths.", "They are always mistakes.", "Only learners use them."] },
      { q: "What did Asem realize?", options: ["*Her partners were speaking faster, more natural English, not worse English.", "Her English was poor.", "She should stop negotiating."] },
      { q: "What is Laura's overall goal for learners?", options: ["*flexibility — knowing when to say everything and when not to", "always using fragments", "never using fragments"] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. understand after thinking (two words): work [out]\n2. pieces of sentences, not complete: [fragments]\n3. stop yourself from doing something you want to do: [resist]\n4. not tidy or organized: [messy]\n5. giving up, leaving: [abandoning]\n6. complete what is missing (three words): fill in the [gaps]",
    ),
    text("Talk about the text.", "- What's the problem with Laura's best students? Give her example.\n- Is sounding \"natural\" actually important, or is correct English enough?\n- Answer naturally, in three words or fewer: \"Fancy a coffee?\" \"Did you finish the report?\" \"Coming tonight?\""),
    suggested("**Sample answers:**\n- *They say too much: \"Yes, I am planning to come to the party on Friday\" instead of \"Hope so\".*\n- *Correct English works, but natural English builds rapport.*\n- *\"Love one.\" \"Almost done.\" \"Wouldn't miss it.\"*"),
  ]),

  section("Grammar: Ellipsis and substitution", [
    quiz("Notice the rule 🔍 Look: “Are you coming?” — “Hope so.” · “I'd love to.” · “The blue one.” · “Wouldn't miss it.”", [
      { q: "In “I hope so”, so replaces…", options: ["*a whole clause (that I'm coming)", "one word", "nothing"] },
      { q: "“I'd love to” leaves out…", options: ["*the verb after to (come)", "the subject", "nothing — it's incomplete and wrong"] },
      { q: "“Wouldn't miss it” leaves out…", options: ["*the subject (I)", "the verb", "the object"] },
    ]),
    table("ellipsis"),
    choose(
      "Choose the most natural reply.",
      "1. Will the shop be open on Sunday? — [*I don't think so./I don't think it./I don't think.]\n2. Is the train late again? — [*I'm afraid so./I'm afraid it./I'm afraid yes.]\n3. Would you like to join us? — [*I'd love to./I'd love./I'd love it to.]\n4. Do you want the red cup or the green [*one/it/ones]?\n5. She promised to call me, and she [*did/called me/done].\n6. Can you come to the meeting? — [*I'd rather not./I'd rather not to./I'd not rather.]\n7. Will it snow tomorrow? — [*I hope not./I don't hope so./I hope no.]\n8. If you wish to cancel, you may [*do so/do it so/do that so] online.",
    ),
    gaps(
      "Make the replies shorter and more natural. Complete with one or two words.",
      "1. A: Is Kenji coming? B: I think he is coming. → I think [so].\n2. A: Are we late? B: I hope we are not late. → I hope [not].\n3. A: Do you want to try? B: I'd like to try. → I'd like [to].\n4. I don't like these shoes. I prefer the old shoes. → I prefer the old [ones].\n5. He said he would finish it, and he finished it. → …and he [did].\n6. A: Can you swim? B: No, but my sister can swim. → No, but my sister [can].",
    ),
    sort("Natural reply or textbook reply? Sort. 🧩", {
      "💬 natural": ["Hope so!", "Wouldn't miss it.", "I'd rather not.", "Fair enough.", "Not really."],
      "📖 textbook": ["Yes, I hope that I will come.", "I would not like to miss it.", "I would prefer not to do it.", "I agree with your opinion.", "No, I do not really think so about it."],
    }),
    drag(
      "Complete the chat with the words.",
      "Asel: Are you coming to the tasting on Friday?\nDana: Hope [so]! What time?\nAsel: Seven. Bring Laura if she wants [to].\nDana: She can't, I'm [afraid]. She's teaching.\nAsel: Shame. And the cake — the honey one or the chocolate [one]?\nDana: Both, if you [can].\nAsel: Thought you'd say that! I'd rather [not] bake two, though.",
      ["it", "ones", "too"],
    ),
    tip("Say it right: elliptical replies are short but not cold — the intonation does the work: *I HOPE so ↗* (warm), *I'm aFRAID not ↘* (sorry). Practice the same reply with different feelings."),
  ]),

  section("Listening: Planning Grandma's birthday", [
    tip("A long listening — about 3 minutes 10 seconds. Madina is at her grandmother Saule's flat; Daniyar joins by video call from Seoul. They're planning Saule's birthday — and Saule has opinions. First listen: *What do they finally decide?* Second listen: the tasks. Ask the student to note short, elliptical replies."),
    ...listening(
      "Listen to Madina, Daniyar and Saule planning a birthday.",
      "**Madina:** Can you hear us, Daniyar?\n\n**Daniyar:** Just about. Your camera's pointing at the ceiling.\n\n**Madina:** Better?\n\n**Daniyar:** Much. Hi, Grandma!\n\n**Saule:** Hello, my dear. Have you eaten?\n\n**Daniyar:** I have, I promise. So — the birthday. Have you decided anything yet?\n\n**Madina:** Not really. That's why we called. I thought we could book a restaurant. Somewhere nice, with a big table.\n\n**Saule:** I'd rather not.\n\n**Madina:** Why not? You don't have to cook for once.\n\n**Saule:** Exactly. I like cooking. And restaurants are loud. I'd rather have everyone here.\n\n**Daniyar:** Here? In the flat? How many people are we talking about?\n\n**Madina:** If everyone comes — about twenty.\n\n**Daniyar:** Twenty! Will they all fit?\n\n**Saule:** They did last year.\n\n**Madina:** Grandma, last year half of them stood in the corridor.\n\n**Saule:** And they enjoyed it. People talk more when they're standing.\n\n**Madina:** Grandma, Uncle Marat spent the whole evening holding a plate in one hand and a cup in the other. He couldn't eat anything.\n\n**Saule:** He's been eating since 1975. One evening won't hurt him.\n\n**Daniyar:** I'm going to write that down. It's going on a T-shirt.\n\n**Daniyar:** She's got a point, Madina.\n\n**Madina:** Don't encourage her. OK, compromise. We do it here, but you don't cook everything. Asel's bakery makes the cake, and I'll order the salads.\n\n**Saule:** The cake, yes. The salads, no. Nobody makes salad like I do.\n\n**Madina:** Fine. But I'm helping.\n\n**Saule:** If you must.\n\n**Daniyar:** Grandma, can I ask something? Do you actually want a big party? Or would you prefer something smaller?\n\n**Saule:** Hmm. Honestly? I'd like everyone to come. I might not have many more birthdays when the whole family is in one city.\n\n**Madina:** Don't say that.\n\n**Saule:** I didn't mean anything sad. I meant Daniyar's in Seoul, your cousins are in Astana… It's not easy to get everyone together.\n\n**Daniyar:** About that. I wasn't going to say anything yet, but… I might be able to come.\n\n**Madina:** Really? I thought you couldn't take any time off.\n\n**Daniyar:** I couldn't, before. But my project at the company finishes two weeks before, they've given me a week off, and I've saved enough for a ticket. If you'd like me to come, that is.\n\n**Saule:** If I'd like you to? Of course I would!\n\n**Madina:** Are you sure you can afford it?\n\n**Daniyar:** I think so. Just about. I'll eat a lot of rice in December.\n\n**Saule:** You'll eat properly when you're here, I can promise you that.\n\n**Daniyar:** I was hoping you'd say that. Will there be your famous dumplings?\n\n**Saule:** Of course. Two hundred at least.\n\n**Madina:** Two hundred? For twenty people?\n\n**Saule:** Daniyar alone will eat fifty. I know him.\n\n**Madina:** Should we tell everyone it's a surprise?\n\n**Daniyar:** Better not. Grandma can't keep a secret.\n\n**Saule:** I can!\n\n**Madina:** You told Auntie about my studio before I'd even signed the contract.\n\n**Saule:** That was different. That was good news.\n\n**Daniyar:** This is good news too.\n\n**Saule:** Then I'd better tell everyone immediately.\n\n**Madina:** Grandma!\n\n**Daniyar:** Told you.\n\n**Madina:** OK. Party here, twenty people, Asel's cake, Grandma's salads, Daniyar flying in. Anything else?\n\n**Saule:** Music. Leo's band could play.\n\n**Madina:** In the flat? The neighbors would call the police.\n\n**Saule:** The neighbors are coming too.",
    ),
    quiz("Listen and choose.", [
      { q: "Why doesn't Saule want a restaurant?", options: ["*She likes cooking, and restaurants are loud.", "It's too expensive.", "Nobody likes restaurants."] },
      { q: "What is the compromise about the food?", options: ["*Asel's bakery makes the cake; Saule makes the salads with Madina's help.", "Madina orders everything.", "Saule cooks everything alone."] },
      { q: "Why does Saule want a big party?", options: ["*It's hard to get the whole family together in one city.", "She wants presents.", "She's never had a party."] },
      { q: "Why does Daniyar say they'd better not keep it a surprise?", options: ["*Grandma can't keep a secret.", "He might not come.", "The tickets are expensive."] },
      { q: "Why is Saule not worried about the neighbors?", options: ["*They're invited too.", "They're away.", "They like loud music."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["At first, Madina's camera was pointing at the ceiling.", true],
      ["Last year, some guests stood in the corridor.", true],
      ["Saule agrees to let Madina order the salads.", false],
      ["Daniyar's project at the company finishes two weeks before the birthday.", true],
      ["Daniyar is completely sure he can afford the ticket.", false],
      ["Saule once told Auntie about Madina's studio too early.", true],
    ]),
    gaps(
      "Complete the short replies from the conversation.",
      "1. Your camera's pointing at the ceiling. — Better? — [Much].\n2. I thought we could book a restaurant. — I'd rather [not].\n3. Will they all fit? — They [did] last year.\n4. But I'm helping. — If you [must].\n5. Are you sure you can afford it? — I think [so].\n6. Should we tell everyone it's a surprise? — [Better] not.",
    ),
    text("Talk about the listening.", "- What does Madina suggest? Why does Grandma say no?\n- What happened last year?\n- How do people celebrate birthdays in your family?"),
    suggested("**Answers:** *A restaurant with a big table. Grandma likes cooking, restaurants are loud, and she'd rather have everyone at home. About twenty people came; half stood in the corridor and Uncle Marat couldn't eat — \"he's been eating since 1975\"!*\n\n**Sample opinion:** *At home — lots of food and relatives!*"),
  ]),

  section("Let's talk: Natural arguments", [
    text(
      "Argue — naturally 💬",
      "Your teacher plays a friend. Plan something together — and disagree! Use short, natural replies.\n\n**Situations:**\n- planning a weekend trip (mountains or the city?)\n- choosing a restaurant for a colleague's farewell\n- deciding what to give a friend for a birthday\n- organizing a family celebration\n\n**Try to use:** *I hope so / I'm afraid not / I'd rather not / I'd love to / If you must / Better not / Fair enough / Not really / The other one / I doubt it / Could do*\n\nAfter 3 minutes, swap roles. Then listen to your teacher's feedback: which full sentences could you have shortened?",
    ),
    suggested("**Your lines (the friend):** *Mountains? Again? I'd rather go to the city. — The Georgian place? Not again. — A book? Bit boring.*\n\n**Sample student lines:** *Mountains, then? — I don't think so — it'll be freezing. — The city? I suppose so. — How about the new place on Abay? — I'd rather not. — A voucher? — Could do. — Better not — she's too picky!*\n\n**Check:** ellipsis and substitution: *I hope so / I'd rather not / I'd love to / one / do so*."),
    tip("Model natural speed and fragments. Gently interrupt long, perfect sentences and ask for a shorter version. Note substitutions (*one, so, do so*) and missing auxiliaries. In a group: pairs plan an event, then report the final plan to the class."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Will it rain? — I hope ___.", options: ["*not", "no", "don't"] },
      { q: "Would you like to come? — I'd love ___.", options: ["*to", "it", "so"] },
      { q: "Short and clear, with few words, is ___.", options: ["*succinct", "verbose", "rambling"] },
      { q: "A small mistake when speaking is a slip of the ___.", options: ["*tongue", "mouth", "lip"] },
    ]),
    box(
      "Phrase of the day: less is more",
      "✂️ Saying less can communicate more. Saule's answers today were very short — and nobody misunderstood her.\n\n*When is it better to say more?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out how fast conversations really move — and why fluent speakers say less 🗣️\n- avoid repeating yourself: *I hope so. I'd rather not. I'd love to. The blue one.* ✂️\n- argue naturally, like a fluent speaker 💬\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose the most natural reply.",
        "1. Is the museum free? — [*I think so./I think it./I think yes.]\n2. Will Leo be there? — [*I doubt it./I doubt so./I doubt.]\n3. Have you finished? — [*Almost./I have almost finished my work./Almost I have.]\n4. Do you want to try? — [*I'd like to./I'd like./I'd like it to.]\n5. Which bag is yours? — [*The black one./The black./The black ones.]\n6. Did she apologize? — Yes, she [*did/apologized it/done].\n7. Can you help? — [*I'm afraid not./I'm afraid no./I'm afraid don't.]\n8. Shall we tell him? — [*Better not./Better not to tell./Not better.]",
      ),
      gaps(
        "Complete with one word.",
        "1. Is it going to snow? — I hope [not].\n2. I'd love to come, but I can't. — Shame. Maybe next time you'll be able [to].\n3. These apples are sour. Try the red [ones].\n4. He said he'd write, and he [did].\n5. Are we going to win? — I expect [so].\n6. If you want to leave early, you may do [so].",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["ambiguous", "having more than one meaning"],
        ["succinct", "short and clear"],
        ["verbose", "using too many words"],
        ["convey", "express or communicate"],
        ["rambling", "long and badly organized"],
        ["a figure of speech", "an expression not meant literally"],
      ]),
      write(
        "Write an article (220–260 words) for a language-learning website: “How to sound less like a textbook”. Use ideas from Laura's column and your own experience. Give at least three practical tips with examples of natural, short replies.",
        220,
        { read: "*Useful:* Learners often… · What fluent speakers do is… · Instead of saying…, try… · This may feel strange at first, but… · In formal situations, however…" },
      ),
      record("Record a 1–2 minute conversation with yourself: ask questions and answer them naturally, using short replies (I hope so, I'd love to, Not really…). 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
