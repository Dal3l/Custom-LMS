import {
  box,
  choose,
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
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 11.3 Lost in translation — skills lesson: no new grammar; review of participles and absolutes (11.1) and advanced comparison (11.2). V: cultures and misunderstandings (misconstrue, save face, etiquette, a taboo, take offense, hierarchical, egalitarian, an understatement, a cultural norm, a gaffe, high-context / low-context) + word building with prefixes (mis-, inter-, cross-, multi-, mono-, counter-). S: "What gets lost in translation?" Main format: translation myths (true / false) + a long reading (Dana on what translators know about culture, ~800 words) + Pellegrino Riccardi's TEDx talk + a long listening (Dana and Kenji: when "difficult" means "no", ~3:30) + Erin Meyer's video at home.
// Facts checked: John F. Kennedy's "Ich bin ein Berliner" (1963) was grammatically fine and cheered by the crowd — the "jelly doughnut" story is a myth; the Chevrolet Nova did not fail in Latin America because "no va" means "doesn't go" — it sold reasonably well (a well-known myth); KFC's "finger-lickin' good" was reportedly mistranslated in China in the 1980s as "eat your fingers off"; in Bulgaria, nodding can mean "no" and shaking the head "yes"; in Japan, business cards are given and received with both hands. Edward T. Hall introduced high-context and low-context cultures ("Beyond Culture", 1976); Erin Meyer, "The Culture Map" (2014), compares cultures on scales such as communicating, evaluating (direct vs indirect negative feedback) and leading (egalitarian vs hierarchical); the British habit of understatement ("quite good", "not bad") is often misread by other speakers.
// Vocabulary checked against A1–B2 and C1 modules 1–11.2: no repeats ("small talk", "a mixed message", "tactful", "blunt", "read between the lines", "get the wrong end of the stick" avoided — used before).
// Warm-up format: true / false (translation myths) — after a quiz in 11.2. Characters: Dana (editor for a Barcelona publisher, lives in Almaty — the column), Kenji Tanaka (grew up in Japan).
export default lesson("c1-11.3", "Lost in translation", () => [
  section("Warm-up: Myth or fact?", [
    box(
      "Today you will…",
      "- find out which famous translation disasters never happened 🕵️\n- learn why “quite good” can be an insult and “a little difficult” can mean “no” 🤔\n- discuss what really gets lost in translation — and build words with *mis-, inter-, cross-* 🧱",
    ),
    trueFalse(
      "Translation and culture: myth or fact? True or false? 🕵️",
      [
        ["When Kennedy said “Ich bin ein Berliner” in 1963, Germans laughed because it meant “I am a jelly doughnut”.", false],
        ["The Chevrolet Nova car failed in Latin America because “no va” means “it doesn't go”.", false],
        ["KFC's slogan “finger-lickin' good” was reportedly once translated in China as “eat your fingers off”.", true],
        ["In Bulgaria, nodding your head can mean “no”.", true],
        ["In Japan, it is polite to give and receive business cards with both hands.", true],
      ],
    ),
    text(
      "Talk to your teacher.",
      "- Why do you think the myths are so popular, even though they're not true?\n- Have you ever been misunderstood because of a gesture, a joke or a translation?\n- What is the hardest thing to explain about your culture to a foreigner?",
    ),
    suggested("**Sample answers:**\n- *They're simple and make good stories.*\n- *Yes — I nodded in Bulgaria, which means \"no\"!*\n- *Our hospitality rules — why you must eat a lot and never leave too early.*"),
    tip("Kennedy's sentence was correct German, and the crowd cheered. The Nova sold reasonably well in Mexico and Venezuela. These stories spread because they're funny and flattering to us — a good example of why “facts” about other cultures deserve a quick check."),
  ]),

  section("Vocabulary: Cultures and misunderstandings", [
    words("Cross-cultural communication", [
      ["misconstrue", "🔀 understand someone's words or actions wrongly", "She misconstrued his silence as anger."],
      ["save face", "🎭 avoid losing respect or looking foolish in front of others"],
      ["etiquette", "🍽️ the rules of polite behavior in a group or situation"],
      ["a taboo", "🚫 a subject or action that society says you must avoid"],
      ["take offense", "😠 feel upset or insulted by something"],
      ["hierarchical", "🔺 organized by rank, with clear levels of authority"],
      ["egalitarian", "🟰 believing that all people are equal"],
      ["an understatement", "🔉 saying something is less important or extreme than it is"],
      ["a cultural norm", "📏 behavior that is expected and normal in a culture"],
      ["a gaffe", "🙈 an embarrassing mistake in public"],
      ["high-context", "🌫️ relying on shared knowledge and hints, not direct words"],
      ["low-context", "📢 relying on clear, direct, explicit words"],
    ]),
    match("Match the situations and the words.", [
      ["The boss suggests an idea, and nobody says it's bad in front of him.", "save face"],
      ["A politician calls the host city by the wrong name on live TV.", "a gaffe"],
      ["“The earthquake caused some damage.” (It destroyed half the town.)", "an understatement"],
      ["In some countries, you never ask about someone's salary.", "a taboo"],
      ["Interns call the director by her first name and argue with her openly.", "egalitarian"],
      ["Only senior managers can make decisions; everyone waits for them.", "hierarchical"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Please don't take [offense] — I was only joking.\n2. Table [etiquette] differs a lot between countries.\n3. In a [high-context] culture, much of the message is in what isn't said.\n4. Shaking hands with everyone in the room is a cultural [norm] here.\n5. He [misconstrued] her short email as rude, but she was just busy.\n6. In a [low-context] culture, people say exactly what they mean.",
    ),
    quiz("Collocations. Choose the word that fits.", [
      { q: "He made a terrible ___ at the dinner.", options: ["*gaffe", "taboo", "norm"] },
      { q: "Talking about money is ___ in many families.", options: ["*taboo", "etiquette", "egalitarian"] },
      { q: "Don't criticize him in public — let him ___ face.", options: ["*save", "keep up", "hold"] },
      { q: "Saying the storm was “a bit windy” is quite an ___.", options: ["*understatement", "overstatement up", "underline"] },
    ]),
    tip("Pronunciation: *misconSTRUE, ETiquette, taBOO, hierARchical, egaliTARian, underSTATEment, GAFFE*. British understatement: *not bad* = good, *quite good* = OK or disappointing, *a bit of a problem* = a serious problem."),
  ]),

  section("Reading: What translators know", [
    tip("A long text (~800 words). First reading — 7 minutes: *What does Dana think gets lost in translation — words or something else?* Then the tasks. Ask the student to find two participle clauses and three comparisons."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Dana thinks the biggest problems in translation are usually single words.", false],
        ["Edward T. Hall described cultures as high-context or low-context.", true],
        ["In Dana's story, the Dutch author was being deliberately rude.", false],
        ["According to Erin Meyer, cultures differ in how directly they give negative feedback.", true],
        ["Dana believes national cultures describe every individual perfectly.", false],
        ["Dana now asks more questions before deciding what someone meant.", true],
      ],
      {
        read: [
          "## 🌫️ What translators know",
          "*by Dana, an editor for a Barcelona publisher, living in Almaty*",
          "People often ask me which words are impossible to translate. They expect an answer like a beautiful Japanese word for sunlight through leaves, or a German word for a very specific kind of sadness. Those words exist, and they're lovely. But having edited translations for twelve years, I can tell you they're not where things usually go wrong. Words are the easy part. What gets lost in translation, far more often, is everything around them.",
          "The anthropologist Edward T. Hall noticed this decades ago. In his 1976 book *Beyond Culture*, he divided cultures into high-context and low-context. In low-context cultures — he gave examples like the United States, Germany and Scandinavia — people are expected to say what they mean, clearly and explicitly. Good communication is precise. In high-context cultures, such as Japan, China or much of the Arab world, a great deal of meaning is carried by shared knowledge, relationships and what is left unsaid. Good communication is subtle. Neither style is better; each looks strange from the other side. To a low-context listener, a high-context speaker can seem vague or evasive. To a high-context listener, a low-context speaker can seem rude, or even childish — why explain what everyone already knows?",
          "I learned this the hard way. In my first year at the publisher, I sent a long, careful email to an author in Amsterdam suggesting changes to his novel. His reply was two lines: \"Chapter three is weak. The rest of your suggestions I don't agree with.\" I took offense, and I spent the weekend composing a polite but icy answer. Luckily, a Dutch colleague read it first. \"He likes you,\" she said. \"If he didn't, he wouldn't bother explaining anything.\" She was right. Over the years, that author became one of my favorite people to work with, every bit as warm as he is direct.",
          "The writer Erin Meyer, who teaches at a business school near Paris, has made a career out of stories like mine. In her book *The Culture Map*, published in 2014, she compares cultures on several scales. One measures how people give negative feedback. Dutch, Russian or Israeli managers, she argues, tend to criticize directly, while many Americans, surprisingly, wrap criticism in praise — and Japanese or Thai managers might hide it almost completely. Another scale measures leadership: whether a culture is egalitarian, with bosses treated almost as equals, or hierarchical, where it would be a gaffe to contradict a senior manager in public.",
          "These scales explain a lot. They also explain the classic British problem, which my students in Almaty find hilarious. The British are masters of understatement. \"That's not bad\" means \"That's very good\". \"Quite interesting\" might mean \"I'm not interested at all\". And \"With the greatest respect…\" usually means the speaker is about to disagree with you strongly. A Russian or Kazakh speaker who takes these phrases at their word will misconstrue almost everything in a British meeting.",
          "Of course, there's a danger here. Cultural maps can quickly become stereotypes. Not every Dutch person is blunt; not every Japanese person avoids conflict. Individuals vary enormously, and people who have lived in several countries often switch styles without thinking. Meyer herself stresses that her scales are relative: a Spanish manager may look direct compared with a Japanese one, but indirect compared with a Dutch one. The map is useful only as long as you remember it isn't the territory.",
          "Working between Barcelona and Almaty, with authors from a dozen countries, I've developed a few habits. First, I assume good intentions until proven otherwise. A message that seems rude is far more likely to be direct than hostile. Second, I ask more questions: \"When you say this is 'a little difficult', do you mean it's impossible?\" It feels clumsy, but it saves weeks. Third, I watch how people save face. In some cultures, refusing a request directly is a much bigger deal than in others, so I try to give people a way to say no without saying it.",
          "My Kazakh grandmother — who spoke only Russian to me, as most of my family did — had her own version of this. Visitors to our home were always offered tea, and a polite guest always refused the first time. A good host always offered again. Nobody ever explained this cultural norm to me; it was simply in the air. When I first visited Spain and politely refused coffee, nobody offered again. I sat there for an hour, thirsty and confused.",
          "That, I think, is what really gets lost in translation: not the words, but the rules nobody tells you, because they're too obvious to mention. ☕",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why did Dana take offense at the Dutch author's email?", options: ["*It was very short and direct.", "It was in Dutch.", "He refused to work with her."] },
      { q: "How can a low-context speaker seem to a high-context listener?", options: ["*rude or even childish", "vague and evasive", "polite and warm"] },
      { q: "What does Dana say about cultural maps?", options: ["*They're useful but can turn into stereotypes.", "They're always accurate.", "They're useless."] },
      { q: "What happened to Dana in Spain?", options: ["*She politely refused coffee, and nobody offered again.", "She was offered too much coffee.", "She made a gaffe about tea."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. clearly and in detail, leaving nothing unclear: [explicitly]\n2. not obvious; delicate: [subtle]\n3. very cold and unfriendly (about a reply): [icy]\n4. extremely funny: [hilarious]\n5. unfriendly and aggressive: [hostile]\n6. awkward, not done skillfully: [clumsy]",
    ),
    text("Talk about the text.", "- According to Dana, what usually gets lost in translation, if not words?\n- Is your culture more high-context or low-context? Give an example.\n- Have you ever been misunderstood because of context rather than language? What happened?"),
    suggested("**Sample answers:**\n- *Everything around the words — context, implications and what's left unsaid.*\n- *Fairly high-context — a lot is understood without being said, especially with older relatives.*\n- *I said \"maybe\" to a German colleague, meaning \"no\" — she took it literally.*"),
  ]),

  section("Word building: Prefixes across cultures", [
    sort("Sort the words by the prefix meaning. 🧩", {
      "❌ mis- (wrongly)": ["misunderstand", "misinterpret", "mistranslate", "mispronounce"],
      "🔗 inter- / cross- (between, across)": ["intercultural", "international", "cross-cultural", "cross-border"],
      "🔢 multi- / mono- (many / one)": ["multilingual", "multinational", "monolingual", "monocultural"],
    }),
    gaps(
      "Complete with a word with a prefix. Use the word in brackets.",
      "1. Children who grow up with three languages are [multilingual]. (language)\n2. Her joke was [misinterpreted] as an insult. (interpret)\n3. The course teaches [intercultural] communication skills. (culture)\n4. Shouting at the team was [counterproductive]: they worked even slower. (productive)\n5. The title was [mistranslated], so the film sounded like a comedy. (translate)\n6. Many people in English-speaking countries are [monolingual]. (language)\n7. Cheaper train tickets have increased [cross-border] travel. (border)\n8. She works for a [multinational] company with offices in 40 countries. (nation)",
    ),
    tip("Common C1 Use of English prefixes: *mis-* (wrongly), *inter-* (between), *cross-* (across), *multi-* (many), *mono-* (one), *counter-* (against: *counterproductive, counterargument*), *under- / over-* (too little / too much: *underestimate, overgeneralize*)."),
  ]),

  section("Video: Cross-cultural communication", [
    video("Watch: Pellegrino Riccardi — Cross-cultural communication (TEDxBergen). Watch the first 5 minutes.", "YMyofREc5Jk"),
    text(
      "After the video: talk about it.",
      "- How does Riccardi introduce himself and his own mix of cultures?\n- Which example of a cultural difference did you find funniest?\n- Which of his ideas connects to Dana's column?\n- Think of your own country: what would Riccardi notice first?",
    ),
    suggested("**Help (answers depend on the video):**\n- *He's Italian, grew up in England and lives in Norway — so he sees each culture from outside.*\n- *The funniest was…*\n- *Both say misunderstandings come from hidden rules.*\n- *He'd notice how much food guests are given!*"),
    tip("Ask the student to retell one of his stories using participle clauses: *Having moved to Norway, he noticed… Not knowing the rules, …*"),
  ]),

  section("Listening: When “difficult” means “no”", [
    tip("A long listening — about 3 minutes 30 seconds. Dana is having lunch with Kenji in Almaty. She's confused by an email from a Japanese literary agent. First listen: *What did the agent really mean?* Second listen: the tasks."),
    ...listening(
      "Listen to Dana and Kenji talking about a confusing email.",
      "**Dana:** Kenji, can I show you something? You're the only person I know who can read between the lines in Japanese business emails.\n\n**Kenji:** That's a big responsibility. Let me see.\n\n**Dana:** We want to publish a Spanish translation of a Japanese novel. I wrote to the author's agent in Tokyo. This is the reply. In English. \"Thank you for your kind interest. We will consider it carefully. It may be a little difficult at this time, but we hope to keep in touch.\"\n\n**Kenji:** Ah.\n\n**Dana:** \"Ah\"? That sounds bad.\n\n**Kenji:** Well. Having read a few hundred emails like this, I'd say it's a polite no.\n\n**Dana:** But it says they'll consider it carefully!\n\n**Kenji:** They will, probably. For about five minutes. \"A little difficult\" is the key phrase. In Japanese business culture, refusing directly can be very uncomfortable, for both sides. Nobody wants to lose face. So people say something is \"difficult\", and the other person is expected to understand.\n\n**Dana:** So why not just say no?\n\n**Kenji:** Because a direct no can damage the relationship. And they said they hope to keep in touch — I think they mean that. They don't want to close the door forever. Just this door, right now.\n\n**Dana:** That's so different from my Dutch author. If he doesn't like something, he says, \"This is bad.\" Three words, done.\n\n**Kenji:** And how did you feel the first time?\n\n**Dana:** Insulted. I took offense for a whole weekend.\n\n**Kenji:** I had the opposite experience. When I first worked with a German client, he told me in the first meeting that our proposal had \"three big problems\". I was sure the project was finished. Not knowing what to say, I apologized about ten times. Then he signed the contract the same afternoon.\n\n**Dana:** So he was just being helpful.\n\n**Kenji:** More than helpful. Later he told me he only lists problems when he wants a project to succeed. If he'd been polite and vague, that would have been the bad sign.\n\n**Dana:** That's the opposite of the agent. With him, polite and vague is the bad sign.\n\n**Kenji:** Welcome to my life. I translate between the two every day, and I don't even work in publishing.\n\n**Dana:** So his list of problems was a compliment?\n\n**Kenji:** Exactly. For him, pointing out problems was a sign of respect. He was taking us seriously. It took me a while to stop misconstruing that.\n\n**Dana:** OK, so what do I do with the agent? Just give up?\n\n**Kenji:** Not necessarily. First, find out why it's difficult. Is it money? Timing? Another publisher? But don't ask directly in the email. Maybe ask someone who knows them. Or send a short, warm message, thanking them and offering more information, with no pressure.\n\n**Dana:** Give them a way to say yes later without losing face.\n\n**Kenji:** Exactly. And if you're ever in Tokyo, ask to meet. Things that are \"difficult\" in an email sometimes become possible over dinner.\n\n**Dana:** That's true in Spain too, actually. Nothing important happens before lunch, and nothing is decided before dessert.\n\n**Kenji:** And in Kazakhstan?\n\n**Dana:** In Kazakhstan, nothing is decided until you've had at least three cups of tea and someone's grandmother has approved.\n\n**Kenji:** So, all things considered, the whole world is high-context. Except the Dutch.\n\n**Dana:** And the Germans. Don't forget your client.\n\n**Kenji:** How could I? I still have the email. It just says: \"Signed. Good work. Next steps Monday.\"\n\n**Dana:** That's practically a love letter.",
    ),
    quiz("Listen and choose.", [
      { q: "What does Kenji think the agent's email means?", options: ["*It's a polite no, at least for now.", "It's a clear yes.", "The agent didn't read Dana's email."] },
      { q: "Why might the agent avoid a direct no?", options: ["*A direct no could damage the relationship and cause loss of face.", "The agent can't write English well.", "The agent is very busy."] },
      { q: "What happened in Kenji's meeting with the German client?", options: ["*The client listed problems, then signed the same day.", "The client canceled the project.", "The client apologized many times."] },
      { q: "What does Kenji advise Dana to do?", options: ["*Find out why it's difficult and send a warm, no-pressure message.", "Write again and ask for a yes or no.", "Give up immediately."] },
      { q: "What does Dana say about Kazakhstan?", options: ["*Decisions come after tea and a grandmother's approval.", "People are very direct.", "Nobody drinks tea at meetings."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The agent's reply was written in Japanese.", false],
      ["Kenji says “a little difficult” is the key phrase.", true],
      ["Kenji thinks the agent never wants to hear from Dana again.", false],
      ["Kenji apologized many times in his meeting with the German client.", true],
      ["Kenji suggests asking someone who knows the agent.", true],
      ["The German client's email was long and emotional.", false],
    ]),
    gaps(
      "Complete the phrases from the conversation.",
      "1. [Having] read a few hundred emails like this, I'd say it's a polite no.\n2. Nobody wants to lose [face].\n3. They don't want to close the [door] forever.\n4. Not [knowing] what to say, I apologized about ten times.\n5. It took me a while to stop [misconstruing] that.\n6. So, all things [considered], the whole world is high-context.",
    ),
    text("Talk about the listening.", "- What does the agent's email really mean, according to Kenji?\n- Why don't they just say no?\n- How do people say \"no\" politely in your culture?"),
    suggested("**Answers:** *\"A little difficult\" is a polite no. A direct no is uncomfortable and can damage the relationship — nobody wants to lose face; \"keep in touch\" means they don't want to close the door forever.*\n\n**Sample opinion:** *We say \"We'll see\" or \"Maybe later\".*"),
  ]),

  section("Let's talk: What gets lost in translation?", [
    text(
      "Discuss 🗣️",
      "1. **What gets lost in translation?** Words, humor, politeness, values — or something else? Give examples.\n2. Is your culture more high-context or low-context? More hierarchical or egalitarian? Give real situations.\n3. Tell the story of a cultural misunderstanding you've had or heard about. What was misconstrued?\n4. Is it better to adapt to the local style abroad, or to stay yourself? Where's the line?\n5. Can AI translation ever understand context? Why / why not?\n\nUse: *Having lived / worked…, I've noticed… · Not knowing the rules, … · …is nowhere near as direct as… · …is every bit as polite as… · All things considered, …*",
    ),
    suggested("**Sample answers:**\n1. *Humor and politeness get lost most — jokes depend on shared culture.*\n2. *High-context and quite hierarchical — you don't contradict older people in public.*\n3. *A German colleague thought I was rude for being late — for me, 10 minutes was normal.*\n\n**Your role:** ask *What would you do differently now?*"),
    tip("Aim for Speaking Part 4 answers: 1–2 minutes, an opinion, an example and a qualification (*That said, it depends on the person…*). Watch for stereotypes — praise answers that use relative comparisons (*more direct than…*) rather than absolute labels. In a group: each student explains one rule of their culture that nobody tells foreigners."),
  ]),

  section("Module review: participles and comparison", [
    choose(
      "Choose the correct option.",
      "1. [*Having worked/Worked/Have worked] in three countries, she understands different styles.\n2. [*Not wanting/Not wanted/Not want] to offend anyone, he said nothing.\n3. The dinner [*over/overed/overing], we started discussing business.\n4. British English is [*nowhere near/nowhere/nowhere near of] as direct as Dutch.\n5. A direct no is [*by far/far by/by farther] the hardest thing to say in some cultures.\n6. [*The more/More/Most] you travel, the more you notice small differences.",
    ),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Understand wrongly: ___.", options: ["*misconstrue", "construct", "consider"] },
      { q: "A culture where meaning is carried by hints and shared knowledge: ___.", options: ["*high-context", "low-context", "no-context"] },
      { q: "“Not bad” meaning “very good” is an example of ___.", options: ["*understatement", "overstatement", "a gaffe"] },
      { q: "Shouting at the team made them slower — it was ___.", options: ["*counterproductive", "multiproductive", "misproductive"] },
    ]),
    box(
      "Phrase of the day: the map is not the territory",
      "🗺️ Cultural maps help — but every person is more than their culture. Dana's habit: assume good intentions, ask one more question.\n\n*What “rule nobody tells you” would you explain to a visitor to your country?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out which famous translation disasters never happened 🕵️\n- learn why “quite good” can be an insult and “a little difficult” can mean “no” 🤔\n- discuss what really gets lost in translation — and build words with *mis-, inter-, cross-* 🧱\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: Erin Meyer — The Culture Map: The Future of Management. Watch the first 5 minutes.", "qf1ZI-O_9tU"),
      text("After the video: think and answer in the next lesson.", "- What example of a cultural misunderstanding does Erin Meyer give?\n- Is your culture more direct or more indirect in giving negative feedback? Give an example.\n- How should a manager with an international team adapt?"),
      suggested("**Help (answers depend on the video):**\n- *A manager whose polite, indirect feedback was not understood as criticism by someone from a more direct culture.*\n- *Fairly indirect — we soften criticism, especially with older people.*\n- *Ask how each person prefers feedback and agree on clear rules.*"),
      gaps(
        "Word building. Complete with the right form of the word in brackets.",
        "1. Her silence was [misinterpreted] as agreement. (interpret)\n2. He speaks five languages — he's [multilingual]. (language)\n3. The training focuses on [intercultural] skills. (culture)\n4. Being too direct can be [counterproductive]. (productive)\n5. The company has become truly [international]. (nation)\n6. Don't [underestimate] the role of culture. (estimate)",
      ),
      match("Match the words and the meanings.", [
        ["etiquette", "rules of polite behavior"],
        ["a taboo", "a subject you must avoid"],
        ["take offense", "feel insulted"],
        ["save face", "avoid losing respect"],
        ["hierarchical", "organized by rank"],
        ["egalitarian", "believing all people are equal"],
      ]),
    ],
    "Homework: Language",
  ),
  homework(
    [
      write(
        "Write an article (220–260 words) for an international student magazine: “Five unwritten rules of my culture”. Explain each rule, give an example of how foreigners might misconstrue it, and offer advice. Use at least three participle clauses and three precise comparisons.",
        220,
        { read: "*Useful:* Having grown up in…, I… · Not knowing this, many visitors… · …is nowhere near as… as… · …is every bit as important as… · The vast majority of… · All things considered, …" },
      ),
      record("Record a 1–2 minute story about a misunderstanding — yours or someone else's. What happened? What was really meant? 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
