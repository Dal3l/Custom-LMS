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

// 9.1 How much sugar? — a READING-focused lesson: two longer texts (hidden sugar; three food diaries). G: much / many, a lot of, a few / a little. V: food and nutrition. Say it right: lost syllables (vegetable, chocolate). No listening or video in class.
export default lesson("a2-9.1", "How much sugar?", () => [
  section("Warm-up: Guess the sugar!", [
    box("Today you will…", "- read about hidden sugar and real food diaries 📖\n- review *How much / How many* from A1 — and learn *a few, a little, not much, not many*\n- talk honestly about what you eat 🍎🍫"),
    quiz("How many teaspoons of sugar? Guess! 🥄 (1 teaspoon = about 4 g)", [
      { q: "🥤 a can of cola (330 ml)", options: ["*about 9", "about 2", "about 20"] },
      { q: "🧃 a glass of orange juice (250 ml)", options: ["*about 5", "0 — it's fruit!", "about 15"] },
      { q: "🍅 a tablespoon of ketchup", options: ["*about 1", "0", "about 5"] },
      { q: "📋 The World Health Organization says it's better to eat less than ___ a day.", options: ["*about 6 teaspoons (25 g)", "about 20 teaspoons", "about 50 teaspoons"] },
    ]),
    tip("Let the student guess first — most people are shocked by the juice and the ketchup. Then ask: *How many teaspoons do you think you eat a day?* The first text explains the numbers."),
    text(
      "Talk to your teacher.",
      "- Do you have a sweet tooth? What's your favorite sweet thing? 🍫🍰\n- What did you eat and drink yesterday? Was it healthy?\n- Is it easy or difficult to eat healthily where you live? Why? 🥗",
    ),
    suggested("**Sample answers:**\n- *Yes! Chocolate and cake.* 🍫🍰\n- *Porridge, a sandwich and soup. Tea with sugar. Quite healthy!*\n- *It's difficult — fast food is everywhere and it's cheap.* 🥗"),
  ]),

  section("Reading: Hidden sugar", [
    tip("A longer text (about 250 words). First reading: just the main idea — *Where does hidden sugar hide?* Second reading: details and numbers. The student can highlight new words."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["The WHO says adults should eat less than 25 g of free sugar a day.", true],
        ["A can of cola has about 35 g of sugar.", true],
        ["Fruit juice doesn't have any sugar.", false],
        ["Some salty foods also have sugar.", true],
        ["The writer says you must never eat sugar.", false],
        ["Food labels can help you find hidden sugar.", true],
      ],
      {
        read: [
          "## 🥄 Hidden sugar: where is it?",
          "Most of us know that cakes, sweets and chocolate have a lot of sugar. But did you know that many “healthy” foods have a lot of sugar too? Experts call it **hidden sugar**.",
          "The World Health Organization (WHO) says adults should eat less than 10% of their daily energy as “free sugar” — and less than 5% is even better. That's about **25 grams, or 6 teaspoons, a day**. It sounds like a lot, but it isn't.",
          "**🥤 Drinks.** A 330 ml can of cola has about 35 grams of sugar — that's 9 teaspoons, more than the whole day's limit! Many people don't know that fruit juice is also a problem. A glass of orange juice can have 5 teaspoons. It's better to eat an orange — it has fiber, and you can't eat four oranges as fast as you can drink a glass of juice! 🍊",
          "**🍅 Sauces.** Ketchup, barbecue sauce and some salad dressings have a lot of sugar. A tablespoon of ketchup has about a teaspoon of sugar.",
          "**🥣 “Healthy” breakfasts.** Some cereals, fruit yogurts and granola bars have as much sugar as a cookie. 🍪",
          "So what can you do? You don't have to stop eating sweets. Just read the labels: look for words like *sugar, syrup, honey* or words ending in *-ose* (glucose, fructose). Drink water, not juice. And enjoy your chocolate — a little, not a lot! 😉",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What is “hidden sugar”?", options: ["*sugar in foods that don't seem sweet", "sugar under the table", "sugar in cakes"] },
      { q: "Why is an orange better than orange juice?", options: ["*It has fiber, and you eat it more slowly.", "It's cheaper.", "It has more sugar."] },
      { q: "Which word on a label can mean sugar?", options: ["*fructose", "protein", "salt"] },
      { q: "What's the writer's advice about chocolate?", options: ["*Enjoy a little.", "Never eat it.", "Eat it instead of juice."] },
    ]),
    gaps(
      "Find the words in the text.",
      "1. sugar you can't see: [hidden] sugar\n2. the information on a food package: a [label]\n3. the maximum: the daily [limit]\n4. 🥣 a breakfast food with milk: [cereal/cereals]\n5. 🍅 ketchup and barbecue sauce are [sauces]\n6. a part of fruit that is good for your stomach: [fiber/fibre]\n7. “glucose” and “fructose” end in [-ose/ose]\n8. ⚡ what food gives your body: [energy]",
    ),
    text("Talk about the article.", "- Which food in the text has the most hidden sugar? Were you surprised?\n- How many teaspoons of sugar did you eat yesterday, do you think? 🥄\n- Your friend drinks three glasses of juice a day. What do you tell him?"),
    suggested("**Answers:** *A can of cola — about 9 teaspoons. Fruit juice, ketchup and \"healthy\" cereals have a lot too.*\n\n**Sample answers:**\n- *Maybe 15 — I had tea with sugar and a chocolate bar.*\n- *Eat an orange — not juice! Juice has a lot of sugar.*"),
  ]),

  section("Vocabulary: Food and nutrition", [
    words("Food and nutrition", [
      ["have a sweet tooth", "🍫😋 love sweet food"],
      ["a snack — snack (on)", "🥜 a little food between meals"],
      ["junk food — fast food", "🍔🍟 unhealthy, quick food"],
      ["home-cooked", "🍲 made at home"],
      ["fresh — frozen", "🥬 — 🧊"],
      ["vegetables — fruit", "🥦🥕 — 🍎🍌 (fruit — usually uncountable)"],
      ["protein", "🍗🥚🫘 in meat, eggs, beans"],
      ["fat — fatty", "🧈 — 🍟 with a lot of fat"],
      ["salt — salty", "🧂"],
      ["a portion", "🍽️ the amount of food for one person"],
      ["skip a meal", "⏭️🍽️ not eat breakfast, lunch or dinner"],
      ["go on a diet", "🥗⚖️ eat less to lose weight"],
    ]),
    sort("Healthy or unhealthy habit? Sort. 💚🍟", {
      "💚 healthy": ["home-cooked meals", "fresh vegetables", "a small portion", "nuts as a snack", "drinking water"],
      "🍟 unhealthy": ["junk food every day", "skipping breakfast", "a lot of salt", "fatty snacks at night", "sweet drinks"],
    }),
    match("Match.", [
      ["have a sweet", "tooth"],
      ["skip", "breakfast"],
      ["go on", "a diet"],
      ["junk", "food"],
      ["a big", "portion"],
      ["home-cooked", "meals"],
    ]),
    text("Use the new words. 🗣️", "- Do you **have a sweet tooth**? What's your favorite **snack**? 🍫\n- Do you ever **skip a meal**? Which one? Why?\n- Which is better: **fresh** or **frozen** vegetables? Why?\n- Which food has a lot of **salt** or **fat**? How much of it do you eat?"),
    suggested("**Sample answers:**\n- *Yes, I do! I love chocolate. My favorite snack is nuts.*\n- *Sometimes I skip breakfast — I don't have time.*\n- *Fresh — but frozen is OK in winter.*\n- *Chips and fast food. I eat a lot of chips… not a good idea!* 😅"),
  ]),

  section("Grammar: a few, a little, not much, not many", [
    tip("Countable / uncountable nouns and *How much / How many* are A1 — just check them in 1 minute: *How ___ eggs? How ___ water?* Today's new part: **a few / a little** and **not much / not many**."),
    quiz("Notice the rule 🔍 Look at the texts: “Leo eats a little chocolate… Ruslan eats a few eggs… I don't eat much meat… Ruslan doesn't eat many sweets.” Which is true?", [
      { q: "a few + …", options: ["*things we can count: a few eggs, a few cookies", "things we can't count: a few sugar", "all nouns"] },
      { q: "a little + …", options: ["*things we can't count: a little cheese, a little sugar", "things we can count: a little apples", "people"] },
      { q: "In negative sentences we usually say…", options: ["*not much / not many: I don't eat much meat", "a lot of: I don't eat a lot of… only", "a few: I don't eat a few meat"] },
    ]),
    table("quantifiers"),
    choose(
      "Choose.",
      "1. I drink [*a lot of/many/a few] water every day.\n2. There's only [*a little/a few/many] milk left. 🥛\n3. I ate [*a few/a little/much] cookies with my tea. 🍪\n4. We don't have [*much/many/a few] time.\n5. She doesn't eat [*many/much/a little] vegetables.\n6. Can I have [*a little/a few/many] salt, please? 🧂\n7. I know [*a few/a little/much] good recipes.\n8. There isn't [*much/many/a few] juice in the fridge.",
    ),
    gaps(
      "Complete with much, many, a few or a little.",
      "1. I don't drink [much] water — only one glass a day. 💧\n2. There aren't [many] cafés near my office. ☕\n3. I only had [a few] chips — just five! 🍟\n4. Add [a little] honey to your tea. 🍯\n5. There aren't [many] apples in the fridge. 🍎\n6. I don't eat [much] meat. 🥩\n7. We have [a few] minutes before the lesson. ⏰\n8. He puts [a little] sugar in his coffee — just half a teaspoon. 🥄",
    ),
    drag(
      "Complete the conversation.",
      "A: Let's make pancakes! 🥞 How [many] eggs do we have?\nB: Only [a] few — three, I think.\nA: That's enough. And how [much] milk?\nB: Not [much]. About a glass.\nA: OK. We need [a] little sugar and some flour.\nB: We have a [lot] of flour — two big bags!\nA: Great. And do we have [any] strawberries? 🍓\nB: Yes, [a] few. I'll wash them!",
      ["many of", "lots", "some"],
    ),
  ]),

  section("Reading: What I eat in a day", [
    tip("Three food diaries. The student reads and decides: *Who eats the healthiest? Who has the most hidden sugar? What advice can you give each person? You should…*"),
    match(
      "Read the food diaries. Who…? Match.",
      [
        ["skips breakfast", "Leo"],
        ["drinks a lot of juice", "Madina"],
        ["eats a lot of protein", "Ruslan"],
        ["eats junk food at night", "Leo"],
        ["has fruit yogurt for breakfast", "Madina"],
        ["cooks at home", "Ruslan"],
      ],
      {
        read: [
          "## 🍽️ What I eat in a day",
          "**🎮 Leo, 20, student.** *I usually skip breakfast — I don't have time. At university I have a few energy drinks and a sandwich. Dinner is pasta with a lot of ketchup. 🍝 Then I play games until 2 a.m. and eat chips and a little chocolate… OK, a lot of chocolate. 😅*",
          "**🧘‍♀️ Madina, 28, office manager.** *I try to eat healthily! For breakfast I have a fruit yogurt and a big glass of orange juice. 🧃 For lunch — a salad. In the afternoon I drink two more juices and eat a granola bar. I don't eat much meat. I don't understand why I'm always hungry!*",
          "**🏋️ Ruslan, 32, trainer.** *I cook at home almost every day. Breakfast: eggs, bread and a little cheese. Lunch: chicken or beans with rice and a lot of vegetables. 🥦 I drink a lot of water — about two liters. I don't eat many sweets, but on Sundays I have a big piece of my mom's cake! 🍰*",
        ].join("\n\n"),
      },
    ),
    trueFalse("Read again. True or false?", [
      ["Leo has dinner with a lot of ketchup.", true],
      ["Madina eats a lot of meat.", false],
      ["Madina has a lot of hidden sugar in her day.", true],
      ["Ruslan drinks about two liters of water.", true],
      ["Ruslan never eats cake.", false],
    ]),
    text("Talk to your teacher.", "- Who has the healthiest day? Who has the most hidden sugar? Why?\n- Give one piece of advice to Leo, Madina and Ruslan. *You should… You shouldn't…* 💡\n- Whose day is the most like yours? 😅"),
    suggested("**Sample answers:**\n- *Ruslan has the healthiest day — home food, vegetables and water. Madina has the most hidden sugar — in her juice, fruit yogurt and granola bar.*\n- *Leo, you shouldn't skip breakfast. Madina, you should drink water, not juice. Ruslan, you shouldn't eat all of the cake!* 💡\n- *Leo's — I skip breakfast too!* 😅"),
  ]),

  section("Say it right: vegetable", [
    box(
      "🗣️ Say it right: lost syllables",
      "Some words are shorter than they look — a syllable disappears!\n\n**vegetable** → /ˈvedʒtəbəl/ “**VEJ**-ta-bl” (not ve-ge-ta-ble)\n\n**chocolate** → /ˈtʃɒklət/ “**CHOK**-let”\n\n**interesting** → “**IN**-tres-ting” · **comfortable** → “**KUMF**-ta-bl”",
    ),
    ...listening("Listen and repeat. 🎧", "vegetable. chocolate. interesting. comfortable.\n\nI eat a lot of vegetables.\n\nThis chair is very comfortable."),
    quiz("How many syllables do we say? Choose.", [
      { q: "vegetable", options: ["*3", "4", "2"] },
      { q: "chocolate", options: ["*2", "3", "4"] },
      { q: "interesting", options: ["*3", "4", "5"] },
      { q: "different", options: ["*2", "3", "4"] },
    ]),
    tip("Say the words the “spelling way” and the real way — the student chooses the real one. Then the student says: *I eat a lot of vegetables and a little chocolate* — fast and natural."),
  ]),

  section("Let's talk: You and your food", [
    text(
      "Talk to your teacher.",
      "- How many meals do you have a day? Do you ever skip meals? Why? ⏭️\n- How much water do you drink? How many cups of tea or coffee? ☕\n- What's your favorite snack? Is it healthy? 🥜🍫\n- What's a typical family dinner in your home? Who cooks? 🍲\n- Have you ever been on a diet? Did it work? 😅",
    ),
    suggested("**Sample answers:**\n- *Three. Sometimes I skip breakfast — I don't have time.* ⏭️\n- *About a liter of water and four cups of tea.* ☕\n- *Nuts — they're healthy. / Chocolate — it isn't.* 🥜🍫\n- *Soup and meat. My mom cooks.* 🍲\n- *Yes — it worked for a month!* 😅"),
    text(
      "Game: Fridge check 🧊",
      "Imagine your fridge right now. Your teacher asks: *Is there any milk? How much? How many eggs are there? Are there any vegetables?*\n\nAnswer with *a lot of, a few, a little, not much, not many, no…*\n\nThen ask about your teacher's fridge! Whose fridge is healthier? 🏆",
    ),
    suggested("**Sample answers:** *There's a little milk. There are a lot of eggs — about ten. There aren't many vegetables — just two tomatoes. There's no cheese. There's a lot of chocolate!* 🧊\n\n**Your fridge (example):** *There's a lot of fruit, a few yogurts, not much meat and no cola.*\n\n**Check:** *much / a little* + uncountable, *many / a few* + countable."),
    tip("*If you have time:* “Hidden sugar detective” 🔍 — if the student has any packaged food at home, look at the label together on camera and find the sugar."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Add ___ honey. 🍯", options: ["*a little", "a few", "many"] },
      { q: "I ate ___ cookies.", options: ["*a few", "a little", "much"] },
      { q: "love sweet food =", options: ["*have a sweet tooth", "skip a meal", "go on a diet"] },
      { q: "chocolate has ___ syllables when we say it.", options: ["*2", "3", "4"] },
    ]),
    box("Word of the day: a sugar rush", "**a sugar rush** 🍭⚡ = a short time of high energy after eating a lot of sugar… and then you feel tired! 😴\n\n*The kids ate a lot of cake at the party — now they have a sugar rush!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- read about hidden sugar and real food diaries 📖\n- review *How much / How many* from A1 — and learn *a few, a little, not much, not many*\n- talk honestly about what you eat 🍎🍫\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Complete.",
        "1. I love cakes and sweets — I have a sweet [tooth]. 🍫\n2. I didn't have time, so I [skipped] breakfast. ⏭️\n3. Burgers and fries are [junk] food. 🍔\n4. Meat, eggs and beans have a lot of [protein]. 🥚\n5. Chips are very [salty]. 🧂\n6. This [portion] is too big for one person! 🍽️",
      ),
      choose(
        "Choose.",
        "1. I bought [*a few/a little/much] bananas.\n2. There's [*a little/a few/many] coffee left.\n3. I don't drink [*much/many/a few] juice.\n4. She has [*a few/a little/much] good friends.\n5. We ate [*a lot of/many/a few] pizza!\n6. There aren't [*many/much/a little] eggs in the fridge.",
      ),
    ],
    "Homework: Vocabulary and grammar",
  ),
  homework(
    [
      video("Watch: much, many or a lot of? (English with Lucy)", "uQIuZ6YJ760"),
      ...listening(
        "Listen. Dana and Arman are at the supermarket.",
        "**Dana:** OK, we're making dinner for six people. How much rice do we need?\n\n**Arman:** About a kilo. And how many tomatoes?\n\n**Dana:** Let's take eight. And a few onions — three is enough.\n\n**Arman:** Do we need any cheese?\n\n**Dana:** Just a little — for the salad. Oh, and we need a lot of water. It's hot today!\n\n**Arman:** And dessert? Can I get some ice cream? 🍦\n\n**Dana:** Not too much! Remember the hidden sugar article? 😄\n\n**Arman:** One small box. OK, OK!",
      ),
      quiz("Listen and choose.", [
        { q: "How many people are coming to dinner?", options: ["*six", "eight", "three"] },
        { q: "How much rice do they need?", options: ["*about a kilo", "a little", "two kilos"] },
        { q: "How many onions do they take?", options: ["*three", "eight", "one"] },
        { q: "What does Arman want for dessert?", options: ["*ice cream", "cake", "chocolate"] },
      ]),
    ],
    "Homework: Video and listening",
  ),
  homework(
    [
      write("Write your food diary for yesterday: what did you eat and drink, how much / how many? Then give yourself one piece of advice. (60+ words)", 60, {
        read: "*Example:* Yesterday I had a lot of coffee — four cups! ☕ For breakfast I ate a few eggs and a little bread. I skipped lunch because I was busy. For dinner my mom made plov — I had a big portion. 🍛 In the evening I ate a lot of chocolate while I watched a series. 😅 My advice: I shouldn't skip lunch, and I should drink more water.",
      }),
      record("Record your answer: Do you eat healthily? What would you like to change about your diet? (1 minute)", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
