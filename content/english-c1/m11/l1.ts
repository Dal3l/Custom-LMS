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

// 11.1 All things considered… — G: participle clauses in advanced functions (Having been told…, Not knowing…), absolute constructions (The meeting over, we…; Prices rising, …; With flights canceled, …), fixed absolutes (weather permitting, all things considered, that said). V: globalization (interconnected, homogenize, cultural exchange, cosmopolitan, insular, parochial, uprooted, the global village, outsource, a supply chain, a knock-on effect, ubiquitous). S: weigh pros and cons. Main format: where did it come from? (sort) + a long reading (Asel on vanilla, cocoa and a ship in the Suez Canal, ~790 words) + Pankaj Ghemawat's TED talk + a long listening (Lucas, Ji-woo and Daniyar: are all cities becoming the same?, ~3:30).
// Facts checked: potatoes, tomatoes, maize, chili peppers and cocoa came originally from the Americas; the wild ancestor of the domestic apple (Malus sieversii) grows in the Tian Shan mountains of Kazakhstan; wild tulips come from Central Asia; tea and rice were first cultivated in Asia. The container ship Ever Given blocked the Suez Canal from 23 to 29 March 2021; Lloyd's List estimated that about $9.6 billion of trade was held up each day; roughly 12% of world trade passes through the canal. Madagascar produces most of the world's vanilla (often given as about 80%); after Cyclone Enawo (2017), vanilla prices rose to around $600 per kilo, more than silver by weight. Côte d'Ivoire grows about 40% of the world's cocoa; in 2024 cocoa prices reached record highs after poor harvests in West Africa. The Aport apple is a famous symbol of Almaty.
// Vocabulary checked against A1–B2 and C1 modules 1–10: no repeats ("expat", "homesick", "a melting pot" avoided).
// Warm-up format: sort (where did it come from?) — after a match in 10.4. Characters: Asel (the column), Lucas (from Brazil, living in Seoul), Ji-woo (a researcher in Seoul), Daniyar (in Seoul).
export default lesson("c1-11.1", "All things considered…", () => [
  section("Warm-up: Where did it come from?", [
    box(
      "Today you will…",
      "- discover how far your breakfast has traveled 🌍\n- pack more meaning into one sentence: *Having lived abroad… The meeting over, … All things considered, …* 🧳\n- weigh the pros and cons of a global world ⚖️",
    ),
    sort("Where did these come from originally? Sort. 🧩", {
      "🌎 the Americas": ["potatoes", "tomatoes", "chocolate (cocoa)", "chili peppers", "corn (maize)"],
      "🌏 Asia (including Central Asia)": ["apples", "tulips", "tea", "rice", "noodles"],
    }),
    text(
      "Talk to your teacher.",
      "- Which answer surprised you? Did you know apples and tulips come from the mountains of Kazakhstan?\n- Look at what you're wearing and what you ate today. How many countries are involved?\n- Is the world becoming more similar, or are differences just hidden better?",
    ),
    suggested("**Sample answers:**\n- *Yes — I didn't know apples came from the Almaty region!*\n- *My T-shirt is from Bangladesh, my phone from China, my coffee from Brazil.*\n- *More similar on the surface — but people keep their own habits underneath.*"),
    tip("The wild ancestor of the domestic apple still grows in the Tian Shan near Almaty — the city's name is often linked to the word for “apple”. Wild tulips also come from Central Asia; they reached the Netherlands via the Ottoman Empire. A nice reminder that globalization is not new."),
  ]),

  section("Vocabulary: A global world", [
    words("Globalization", [
      ["interconnected", "🕸️ closely connected, so that each part affects the others", "Today's economies are deeply interconnected."],
      ["homogenize", "🥛 make different things the same or similar"],
      ["cultural exchange", "🔄 sharing ideas, art and customs between cultures"],
      ["cosmopolitan", "🌐 full of people and influences from many countries"],
      ["insular", "🏝️ interested only in your own group or country"],
      ["parochial", "⛪ having a narrow, local view of the world"],
      ["uprooted", "🌱 forced or choosing to leave the place where you belong"],
      ["the global village", "🏘️ the world seen as one community, connected by technology"],
      ["outsource", "📦 pay another company, often abroad, to do part of your work"],
      ["a supply chain", "⛓️ all the steps and companies involved in making and delivering a product"],
      ["a knock-on effect", "🎳 an indirect result that causes further results"],
      ["ubiquitous", "📍 found everywhere"],
    ]),
    match("Match the situations and the words.", [
      ["The same coffee chains, shops and songs in every city center.", "homogenize"],
      ["A family moves across the world and loses touch with home.", "uprooted"],
      ["A town where you hear twenty languages on one street.", "cosmopolitan"],
      ["“Why should we care what happens in other countries?”", "insular"],
      ["A company's call center is run by another firm in another country.", "outsource"],
      ["A strike at one port delays cars, phones and medicine everywhere.", "a knock-on effect"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Smartphones have become [ubiquitous] — even shepherds use them.\n2. One broken link in the supply [chain] can stop a whole factory.\n3. Student programs encourage cultural [exchange] between countries.\n4. The internet has turned the world into a global [village].\n5. His views are rather [parochial]: he judges everything by his hometown.\n6. In an [interconnected] world, a crisis in one region quickly spreads.",
    ),
    tip("Pronunciation: *interconNECted, hoMOGenize, cosmoPOLitan, INsular, paROchial, uBIQuitous*. Collocations: *a deeply interconnected world, a cosmopolitan city, fragile supply chains, have a knock-on effect on, become ubiquitous*."),
    text("Use the new words. 🗣️", "- Is your city cosmopolitan or insular? Give examples.\n- Which jobs in your country are commonly outsourced?\n- What's ubiquitous today that didn't exist twenty years ago?"),
    suggested("**Sample answers:**\n- *Increasingly cosmopolitan — cafés from everywhere.*\n- *IT support and call centers.*\n- *Smartphones and QR codes.*"),
  ]),

  section("Reading: The vanilla crisis", [
    tip("A long text (~790 words). First reading — 7 minutes: *Does Asel think globalization is good or bad for her bakery?* Then the tasks. Ask the student to find five participle clauses or absolute constructions."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Asel's honey cake uses ingredients from at least four countries.", true],
        ["The Ever Given blocked the Suez Canal for about six weeks.", false],
        ["Most of the world's vanilla comes from one country.", true],
        ["After the cyclone, vanilla became cheaper than silver.", false],
        ["Asel decided to stop using imported ingredients completely.", false],
        ["Asel's most popular new product uses a local Almaty apple.", true],
      ],
      {
        read: [
          "## 🍰 The vanilla crisis",
          "*by Asel, owner of Asel's Bakery*",
          "Every morning at six, before the ovens are hot, I make a list of what we need. For years I never thought about where it came from. Flour came from the supplier, butter came from the supplier, vanilla came from the supplier. Then, one spring, the supplier stopped answering the phone, and I discovered how interconnected my small bakery really was.",
          "Let me start with our best-selling honey cake. The honey is from the Almaty region. The flour is Kazakh. But the butter is often imported, the cinnamon comes from Sri Lanka, the vanilla from Madagascar, and the cocoa for the chocolate version from West Africa. A single slice, in other words, has traveled further than most of my customers. That is the global village at its most delicious — and its most fragile.",
          "The first warning came in March 2021, when a giant container ship called the *Ever Given* got stuck in the Suez Canal. For six days, nothing could pass. Roughly a tenth of the world's trade goes through that narrow strip of water, and one estimate suggested that almost ten billion dollars' worth of goods was held up every single day. The ship freed at last, everyone assumed things would return to normal. They didn't, not immediately. Containers were in the wrong ports, prices went up, and the knock-on effects reached even a bakery in Almaty. Our packaging arrived two months late.",
          "Vanilla taught me the second lesson. Most of the world's vanilla — often said to be around four-fifths — is grown in Madagascar, much of it by small farmers who pollinate each flower by hand. When a powerful cyclone hit the island in 2017, harvests were destroyed, and the price rose to about six hundred dollars a kilo. For a while, vanilla was literally worth more than silver. Having never thought about Madagascar in my life, I suddenly found myself reading weather reports from the Indian Ocean.",
          "Then came chocolate. In 2024, after poor harvests in West Africa, where Côte d'Ivoire alone grows around forty percent of the world's cocoa, prices reached record levels. Not wanting to raise our prices too much, we made the chocolate cakes slightly smaller. A few customers noticed. One wrote a long, angry review. I don't blame her.",
          "So is globalization good or bad for a bakery like mine? I've changed my mind several times. The case against is easy to make. Supply chains this long are fragile; one storm or one ship can break them. And when every city imports the same ingredients from the same places, food starts to homogenize. You can find the same croissant, the same cheesecake and the same \"artisan\" sourdough in Almaty, Seoul and São Paulo. Something is lost when everything is available everywhere.",
          "But the case for is just as strong. My best baker learned her trade in Istanbul. Our cardamom buns came from a Swedish recipe a customer brought back from Stockholm. Without cultural exchange, my bakery would be a much more parochial place — and, frankly, a more boring one. Many of my customers are students who will study abroad and come back with new tastes. They don't want a museum of local food. They want to be surprised.",
          "All things considered, I've decided not to choose. Instead, I try to be less dependent on any single place. We now buy from two or three suppliers instead of one. We keep a larger stock of the ingredients that travel furthest. And, the vanilla crisis having taught me something, we started looking much more carefully at what grows nearby.",
          "That is how our most popular new product was born. Almaty is famous for the Aport, a huge, fragrant apple that once made the city's name. Few bakeries use it, because it's harder to find than imported apples. We now make an Aport tart with local honey and a little cinnamon. It sells out by noon most days. Tourists photograph it; locals tell me stories about their grandparents' orchards.",
          "I like to think of it as the best of both worlds: a local apple, a recipe shaped by a dozen cultures, and a little spice from very far away. Weather permitting, the Aport harvest will be good this year. If not — well, I'll be reading weather reports again. 🍎",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What did the Ever Given story teach Asel?", options: ["*Problems far away can have knock-on effects on a small business.", "Ships are dangerous.", "She should open a bakery in Egypt."] },
      { q: "How did the bakery react to high cocoa prices?", options: ["*They made the chocolate cakes slightly smaller.", "They stopped selling chocolate cakes.", "They doubled the price."] },
      { q: "What is Asel's main argument against globalization?", options: ["*Long supply chains are fragile, and food becomes the same everywhere.", "Foreign recipes are worse.", "Customers don't like imported food."] },
      { q: "What is her solution?", options: ["*Use several suppliers and look more at local ingredients.", "Use only local ingredients.", "Buy everything from one big supplier."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. easily broken or damaged: [fragile]\n2. delayed (two words): held [up]\n3. transfer pollen to a flower so it produces fruit: [pollinate]\n4. smelling sweet and pleasant: [fragrant]\n5. all are sold, none are left (two words): sells [out]\n6. places where fruit trees are grown: [orchards]",
    ),
    text("Talk about the text.", "- How many countries are \"in\" a slice of Asel's honey cake? What did the vanilla crisis teach her?\n- What everyday product of yours depends on a long global chain?\n- If a key ingredient suddenly tripled in price, how should a small business respond?"),
    suggested("**Sample answers:**\n- *At least five — honey and flour from Kazakhstan, butter imported, cinnamon from Sri Lanka, vanilla from Madagascar, cocoa from West Africa. How interconnected her bakery is.*\n- *My phone — materials from dozens of countries.*\n- *Find substitutes, be honest with customers and diversify suppliers.*"),
  ]),

  section("Grammar: Participles and absolute constructions", [
    quiz("Notice the rule 🔍 Look: “The ship freed at last, everyone assumed things would return to normal.” · “Having never thought about Madagascar…” · “Not wanting to raise our prices…”", [
      { q: "In “The ship freed at last, everyone assumed…”, who was freed?", options: ["*the ship — it has its own subject, different from the main clause", "everyone", "nobody"] },
      { q: "“Having never thought about Madagascar…” means…", options: ["*Because I had never thought about Madagascar before…", "While I was thinking about Madagascar…", "If I think about Madagascar…"] },
      { q: "Which sentence has a dangling participle (a mistake)?", options: ["*Arriving at the airport, the rain started.", "Arriving at the airport, we saw the rain.", "The plane having landed, we got off."] },
    ]),
    table("absolute-participles"),
    choose(
      "Choose the correct option.",
      "1. [*Having lived/Living/Lived] in Seoul for five years, Lucas speaks good Korean.\n2. [*Not knowing/Not known/Not know] anyone in the city, she felt lonely at first.\n3. [*Having been told/Having told/Having been tell] the shop was closed, we went home.\n4. The meeting [*over/finished it/overing], we went for lunch.\n5. [*Weather permitting/Permitting weather/Weather permits], we'll hike tomorrow.\n6. [*With prices rising/Prices rise/With prices rise], many families travel less.\n7. [*All things considered/All considering things/All thing considering], the trip was a success.\n8. [*Being/Been/Be] a cosmopolitan city, Almaty has restaurants from every continent.",
    ),
    gaps(
      "Rewrite the sentences with participle clauses or absolute constructions. Use two to four words.",
      "1. Because she had studied abroad, she understood both cultures. → [Having studied abroad], she understood both cultures.\n2. Because he didn't speak Spanish, he used an app. → [Not speaking Spanish], he used an app.\n3. When the speeches had finished, the party began. → [The speeches over/The speeches finished/The speeches having finished], the party began.\n4. After we had been warned about the strike, we left early. → [Having been warned] about the strike, we left early.\n5. If the weather is good, we'll eat outside. → [Weather permitting], we'll eat outside.\n6. As flights were canceled and hotels were full, we stayed with friends. → [With flights canceled] and hotels full, we stayed with friends.",
    ),
    sort("Correct or dangling? Sort. 🧩", {
      "✅ correct": [
        "Walking through the market, I smelled fresh bread.",
        "Having finished the report, she went home.",
        "The rain having stopped, we went out.",
        "Not wanting to be late, we took a taxi.",
      ],
      "❌ dangling": [
        "Walking through the market, the smell of bread was amazing.",
        "Having finished the report, the office was empty.",
        "Being a rainy day, we stayed inside.",
        "Not wanting to be late, the taxi was called.",
      ],
    }),
    drag(
      "Complete Daniyar's message with the words.",
      "[Having] lived in Seoul for over a year, I finally feel at home. That [said], I still miss Grandma's dumplings. [Not] knowing where to find good ones, I asked Ji-woo. The work week [over], we went to a Central Asian café in Dongdaemun. [Generally] speaking, the food was great. [All] things considered, it was the best Friday in months.",
      ["Having been", "Saying", "Without"],
    ),
    tip("Say it right: put a short pause after a participle clause or an absolute: *The meeting over, ‖ we went for lunch.* *All things considered, ‖ it was worth it.* In writing, use a comma in the same place."),
  ]),

  section("Video: Actually, the world isn't flat", [
    video("Watch: Pankaj Ghemawat — Actually, the world isn't flat (TED, ~17 minutes).", "KPNn880KWfU"),
    quiz("Watch and choose.", [
      { q: "What is Ghemawat's main argument?", options: ["*The world is much less globalized than most people think.", "The world is completely globalized.", "Globalization is ending."] },
      { q: "How does he support his argument?", options: ["*with data on international calls, travel, investment and trade", "with personal stories only", "with jokes"] },
      { q: "What does he call people who overestimate globalization?", options: ["*They suffer from “globaloney”.", "globalists", "realists"] },
      { q: "What does he think about the role of distance and borders?", options: ["*They still matter a lot.", "They don't matter at all.", "Only borders matter."] },
    ]),
    text(
      "After the video: talk about it.",
      "- Before the talk, how globalized did you think the world was? Did the numbers surprise you?\n- How does his argument connect to Asel's column?\n- How “global” is your own daily life — calls, friends, news, food, money?",
    ),
    suggested("**Help (answers depend on the video):**\n- *I thought it was much more globalized — but most calls, investment and trade are still local.*\n- *Asel's bakery is local, even in a global economy.*\n- *My friends and food are local; my news and entertainment are global.*"),
    tip("The talk is about 17 minutes. If time is short, watch from the start to around 8 minutes (the quiz and the main data). The audience quiz at the start works well in class: pause and let the student guess first."),
  ]),

  section("Listening: Are all cities becoming the same?", [
    tip("A long listening — about 3 minutes 30 seconds. Lucas (from Brazil), Ji-woo (from Seoul) and Daniyar (from Almaty) are having dinner in Seoul. Lucas has just come back from a trip. First listen: *Do they think cities are becoming the same?* Second listen: the tasks. Ask the student to note participle clauses and absolutes."),
    ...listening(
      "Listen to Lucas, Ji-woo and Daniyar talking about cities.",
      "**Lucas:** I'll tell you the strangest moment of my trip. I land in Lisbon, I'm exhausted, I walk out of the hotel, and the first thing I see is the exact same coffee shop as the one below my flat here. Same logo, same music, same \"artisan\" toast.\n\n**Ji-woo:** And you went in.\n\n**Lucas:** Of course I went in. Having flown for fourteen hours, I wasn't going to look for authentic Portuguese coffee. But it bothered me. Why travel ten thousand kilometers to find Seoul?\n\n**Daniyar:** That's not new, though. Twenty years ago it was the same burger chain everywhere.\n\n**Lucas:** True, but now it's more than chains. It's the whole style. Every \"cool\" neighborhood in every city has the same exposed bricks, the same plants, the same light bulbs hanging from the ceiling. Ji-woo, you've seen it — Seongsu here looks like Brooklyn, which looks like East London.\n\n**Ji-woo:** I'd push back a bit. Yes, the cafés look similar. But that's the surface. Walk five minutes from any of those streets, and Seoul is completely Seoul. The language, the way people queue, the food at two in the morning. You can't homogenize that.\n\n**Lucas:** Not yet.\n\n**Ji-woo:** You're very pessimistic tonight.\n\n**Lucas:** I'm jet-lagged. It's the same thing.\n\n**Ji-woo:** Seriously, though. My grandmother lives in a small town near Busan. No chains, no exposed bricks. The young people have mostly left for Seoul, and the town is getting quieter every year. Is that better? It's local, but it's also disappearing.\n\n**Lucas:** Hmm. I hadn't thought of it like that.\n\n**Daniyar:** For me, it works the other way. When I first arrived, not speaking much Korean, the familiar things saved me. A coffee chain I knew from Almaty felt like a little island of home. Being uprooted is hard enough. Having one place where you understand the menu helps.\n\n**Ji-woo:** That's a good point. Globalization looks different depending on whether you're a tourist or someone who's moved.\n\n**Daniyar:** Exactly. And it goes both ways. There's a Central Asian street near Dongdaemun now — Uzbek bread, Kazakh horse sausage, Russian signs. Twenty years ago, that wouldn't have existed. That's globalization too.\n\n**Lucas:** Fair. I suppose I'm complaining about the boring side of it, not the interesting side.\n\n**Ji-woo:** In my research, we talk about \"glocalization\". Global companies arrive, but they have to adapt. The burger chain here sells bulgogi burgers. The coffee chain sells special drinks for Korean holidays. Local culture doesn't disappear; it changes the global thing.\n\n**Lucas:** But the local café that closed because the chain opened next door — that disappears.\n\n**Ji-woo:** Sometimes, yes. That's a real cost. I'm not saying it's all positive.\n\n**Daniyar:** So, all things considered, are we for it or against it?\n\n**Lucas:** I'm for the cultural exchange. For the music, the food, people like us having dinner together. I'm against everything looking the same.\n\n**Ji-woo:** I think the risk isn't that cities become the same. It's that we stop noticing what's different. If you only visit the cool neighborhoods, every city feels like every other city. That's a choice.\n\n**Lucas:** So next time, I skip the coffee chain.\n\n**Ji-woo:** Next time, you get lost on purpose.\n\n**Daniyar:** And bring back something you can't buy in Seoul.\n\n**Lucas:** I did, actually. Portuguese custard tarts. Twelve of them. Well, there were twelve. The flight being so long…\n\n**Ji-woo:** How many are left?\n\n**Lucas:** Three. One each. All things considered, that's generous.",
    ),
    quiz("Listen and choose.", [
      { q: "What bothered Lucas in Lisbon?", options: ["*He found the same coffee shop as below his flat in Seoul.", "The coffee was bad.", "His hotel was far from the center."] },
      { q: "What is Ji-woo's view?", options: ["*Cafés look similar, but deeper culture doesn't homogenize easily.", "All cities are now identical.", "Globalization has destroyed Seoul."] },
      { q: "Why did familiar chains help Daniyar?", options: ["*They felt like a little island of home when he didn't speak Korean.", "They were cheaper.", "They were open all night."] },
      { q: "What does “glocalization” mean, according to Ji-woo?", options: ["*Global companies adapt to local culture.", "Local companies go global.", "Cities become villages."] },
      { q: "What does Ji-woo think is the real risk?", options: ["*that we stop noticing what's different", "that every café will close", "that people stop traveling"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Lucas flew for fourteen hours.", true],
      ["Ji-woo says Seongsu looks completely different from Brooklyn.", false],
      ["Lucas blames his mood on jet lag.", true],
      ["There's a Central Asian street near Dongdaemun.", true],
      ["Ji-woo thinks globalization is entirely positive.", false],
      ["Lucas brought back twelve custard tarts and three are left.", true],
    ]),
    gaps(
      "Complete the phrases from the conversation.",
      "1. [Having] flown for fourteen hours, I wasn't going to look for authentic coffee.\n2. When I first arrived, not [speaking] much Korean, the familiar things saved me.\n3. [Being] uprooted is hard enough.\n4. Globalization looks different depending on [whether] you're a tourist or someone who's moved.\n5. So, all things [considered], are we for it or against it?\n6. The flight [being] so long…",
    ),
    text("Talk about the listening.", "- What was strange for Lucas in Lisbon?\n- How does Ji-woo disagree?\n- Are cities becoming the same? What makes your city unique?"),
    suggested("**Answers:** *He found the same coffee shop as the one below his flat — same logo, music and toast; every \"cool\" neighborhood looks alike. Ji-woo says that's only the surface — five minutes away, Seoul is still Seoul: the language, queuing, food at 2 a.m.*\n\n**Sample opinion:** *On the surface, yes. Our food and hospitality are still unique.*"),
  ]),

  section("Let's talk: Weighing the pros and cons", [
    text(
      "Weigh it up ⚖️",
      "Discuss each question. For each one, give at least one argument **for** and one **against**, then your conclusion.\n\n1. Should cities limit international chains in historic centers?\n2. Is it better for a country to make its own food, or to import what's cheapest?\n3. Has the internet made people more cosmopolitan — or more insular?\n4. Is it a good idea to outsource work to other countries?\n5. Would you rather live in a very cosmopolitan city or a place with a strong local identity?\n\nUse: *On the one hand… On the other hand… · That said, … · Having said that, … · All things considered, … · Generally speaking, … · Weighing it all up, …*",
    ),
    suggested("**Sample answers:**\n1. *For: protects local character. Against: chains create jobs. Conclusion: limit, not ban.*\n2. *For own food: security. For imports: cheaper and more variety. Conclusion: a balance.*\n3. *For: we can talk to anyone. Against: we live in bubbles. Conclusion: closer in contact, not always in understanding.*\n\n**Check:** *On the one hand… Admittedly… On balance…*"),
    tip("This is C1 Speaking Part 4 practice: 1–2 minutes per question, balanced arguments, a clear conclusion. Push for participle clauses in the conclusion (*Having weighed both sides, I'd say…*). In a group: pairs take opposite sides, then switch."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "___ in Seoul for years, he knows the city well.", options: ["*Having lived", "Lived", "Have lived"] },
      { q: "The meeting ___, we went home.", options: ["*over", "overing", "was over it"] },
      { q: "Found everywhere: ___.", options: ["*ubiquitous", "insular", "parochial"] },
      { q: "An indirect result that causes further results is a ___ effect.", options: ["*knock-on", "knock-out", "knock-down"] },
    ]),
    box(
      "Phrase of the day: the best of both worlds",
      "🍎 Asel's Aport tart: a local apple, a recipe shaped by many cultures, a little spice from far away.\n\n*What in your life is the best of both worlds — local and global?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- discover how far your breakfast has traveled 🌍\n- pack more meaning into one sentence: *Having lived abroad… The meeting over, … All things considered, …* 🧳\n- weigh the pros and cons of a global world ⚖️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — How to use participle clauses (English Masterclass).", "H8E5EF0IEN0"),
      choose(
        "Choose the correct option.",
        "1. [*Having been invited/Having invited/Having been invite] to the wedding, we bought a gift.\n2. [*Not having/Not had/Not have] a visa, she couldn't travel.\n3. The concert [*over/overed/overing], the crowd went home.\n4. [*Generally speaking/General speaking/Generally speak], young people travel more.\n5. [*With/As/Due] the borders closed, tourism stopped.\n6. Walking along the river, [*I saw/the view was/it was seen] a heron.",
      ),
      gaps(
        "Complete with one word.",
        "1. Global brands have become [ubiquitous].\n2. Food culture is starting to [homogenize].\n3. A storm in one country can have a [knock-on] effect everywhere.\n4. Many companies [outsource] their customer service.\n5. Living abroad can make people more [cosmopolitan].\n6. All things [considered], it was a good decision.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["interconnected", "closely connected"],
        ["insular", "interested only in your own group"],
        ["parochial", "having a narrow, local view"],
        ["uprooted", "forced to leave where you belong"],
        ["a supply chain", "all the steps in making and delivering a product"],
        ["cultural exchange", "sharing ideas and customs between cultures"],
      ]),
      write(
        "Write an essay (220–260 words): “Globalization makes the world more interesting, not less.” Weigh both sides and give your conclusion. Use at least four participle clauses or absolute constructions.",
        220,
        { read: "*Useful:* It is often argued that… · Having said that, … · Generally speaking, … · Not surprisingly, … · With prices rising, … · All things considered, …" },
      ),
      record("Record a 1–2 minute description of something you use every day that came from far away. Where did it come from? How did it reach you? 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
