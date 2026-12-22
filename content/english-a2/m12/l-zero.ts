import {
  box,
  choose,
  gaps,
  homework,
  lesson,
  listening,
  match,
  order,
  picture,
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

// 12.2 If you heat ice, it melts — G: Zero Conditional (if / when + present, present; if + imperative for advice);
// Zero vs First Conditional (after 12.1) — all the A2 conditionals together. V: science and the kitchen (heat, boil, freeze, melt, mix, float, sink…).
// S: life hacks, "my rules". Main format: science myth-or-fact + kitchen experiments (reading) + a life-hacks radio show.
// Facts checked: water boils at 100 °C (at sea level) and freezes at 0 °C; red + blue = purple; Apollo 15 (1971): a hammer and a feather
// dropped on the Moon hit the ground at the same time (no air); cutting an earthworm in half doesn't make two worms (myth);
// toads don't give you warts (myth); metal in a microwave can make sparks; a fresh egg sinks in fresh water and floats in very salty water;
// raisins in fizzy water go up and down (gas bubbles); baking soda + vinegar make bubbles (carbon dioxide); a glass over a candle — the flame goes out (no oxygen).
export default lesson("a2-12.zero", "If you heat ice, it melts", () => [
  section("Warm-up: Science — myth or fact?", [
    box("Today you will…", "- talk about things that are always true: *If you heat ice, it melts.* 🧊\n- give advice: *If you're tired, take a break!*\n- choose zero or first conditional 🤔\n- share your best life hacks 💡"),
    trueFalse("Myth or fact? Guess! 🤔 (True = a fact)", [
      ["If you mix red and blue paint, you get purple.", true],
      ["If you drop a hammer and a feather on the Moon, they hit the ground at the same time.", true],
      ["If you cut an earthworm in half, you get two worms.", false],
      ["If you touch a toad, you get warts on your hands.", false],
      ["If you put metal in a microwave, it can make sparks.", true],
    ]),
    tip("After “Check”: the Moon has no air, so nothing slows the feather down — astronaut David Scott showed it on Apollo 15 in 1971. Earthworms: usually only the front part can survive. Toads: a myth! Ask: *Which ones surprised you?* Point out the form: *If you mix… you get…* — both verbs are in the present."),
  ]),

  section("Vocabulary: Kitchen science", [
    words("Science and the kitchen", [
      ["heat — cool", "🔥 make hot — ❄️ make cooler"],
      ["boil", "♨️ water at 100 °C", "Water boils at 100 °C."],
      ["freeze — melt", "🧊 become ice — 💧 ice becomes water"],
      ["mix — add", "🥣 put things together — ➕ put in more"],
      ["float — sink", "🛟 stay on the water — ⚓ go down"],
      ["burn", "🔥 be on fire / make something black with heat"],
      ["dissolve", "🧂 sugar dissolves in water — it disappears"],
      ["a liquid — a gas — a solid", "💧 — 💨 — 🧱"],
      ["bubbles", "🫧 small balls of air or gas"],
      ["an experiment", "🧪 a test to find out something"],
    ]),
    match("Match.", [
      ["Water boils", "at 100 °C."],
      ["Water freezes", "at 0 °C."],
      ["Sugar dissolves", "in hot tea."],
      ["Wood floats", "on water."],
      ["A stone sinks", "to the bottom."],
      ["Chocolate melts", "in your hand in summer."],
    ]),
    gaps(
      "Complete.",
      "1. Ice cream [melts] fast on a hot day. 🍦\n2. Put the water in the freezer and it [freezes]. 🧊\n3. [Mix] the flour and the eggs together. 🥣\n4. Wood doesn't sink — it [floats]. 🪵\n5. Don't leave the toast in too long — it [burns]! 🍞\n6. Salt [dissolves] in water. 🧂",
    ),
    text("Use the new words. 🗣️", "- What happens if you **heat** chocolate? And if you **freeze** water?\n- What happens if you **boil** an egg for 10 minutes? 🥚\n- What **dissolves** in water: sugar, salt or oil?"),
    suggested("**Sample answers:**\n- *If you heat chocolate, it melts. If you freeze water, it becomes ice.*\n- *If you boil an egg for 10 minutes, it gets hard.*\n- *Sugar and salt dissolve in water. Oil doesn't.*"),
  ]),

  section("Grammar: If you heat ice, it melts", [
    quiz("Notice the rule 🔍 Look: “If you heat ice, it melts. If you mix red and blue, you get purple.” Which is true?", [
      { q: "These sentences are about…", options: ["*things that are always true", "one plan for tomorrow", "imaginary situations"] },
      { q: "The verbs in both parts are in…", options: ["*the Present Simple", "the future with will", "the past"] },
      { q: "In these sentences, “if” means…", options: ["*every time / when", "maybe tomorrow", "in the past"] },
    ]),
    table("zero-conditional"),
    video("Watch: the zero conditional (American English).", "I_MTvDhSJOc"),
    choose(
      "Choose.",
      "1. If you heat water to 100 °C, it [*boils/will boil/boiling].\n2. If I [*eat/will eat/ate] late, I sleep badly.\n3. Plants die if they [*don't get/won't get/doesn't get] water. 🌱\n4. When you mix yellow and blue, you [*get/got/gets] green.\n5. If you're cold, [*close/you close/closing] the window!\n6. My dog [*barks/barked/bark] if somebody rings the bell. 🐕\n7. If you don't sleep enough, you [*feel/will feel/felt] tired the next day.\n8. If it's sunny, my cat always [*sleeps/is sleep/sleep] on the window. 🐈",
    ),
    gaps(
      "Complete with the right form.",
      "1. If you [put] (put) ice in the sun, it [melts] (melt).\n2. If people [don't drink] (not drink) water, they [feel] (feel) bad.\n3. When I [am] (be) stressed, I [listen] (listen) to music. 🎧\n4. If you [press] (press) this button, the machine [stops] (stop).\n5. If you [heat] (heat) chocolate, it [melts] (melt). 🍫",
    ),
    order("Make sentences.", [
      "If you mix red and blue, you get purple.",
      "If water reaches 0 °C, it freezes.",
      "When I'm tired, I drink coffee.",
      "If you feel sick, stay at home.",
      "Metal sinks if you put it in water.",
    ]),
  ]),

  section("Reading: Kitchen experiments", [
    picture("Ice — a solid 🧊 What happens if you heat it?", ["photos/zc-ice.jpg"]),
    quiz(
      "Read. What happens? Choose.",
      [
        { q: "🥚 If you put a fresh egg in salty water, it…", options: ["*floats", "sinks", "breaks"] },
        { q: "🍇 If you put raisins in fizzy water, they…", options: ["*go up and down", "dissolve", "get bigger and explode"] },
        { q: "🫧 If you add baking soda to vinegar, you get…", options: ["*a lot of bubbles", "ice", "a blue liquid"] },
        { q: "🕯️ If you put a glass over a candle, the flame…", options: ["*goes out", "gets bigger", "changes color"] },
      ],
      {
        read: [
          "## 🧪 4 experiments you can do in your kitchen",
          "**1. The floating egg 🥚** Put a fresh egg in a glass of water — it sinks. Now add a lot of salt and mix. If the water is very salty, the egg floats! Salty water is “heavier” than fresh water.",
          "**2. Dancing raisins 🍇** Put some raisins in a glass of fizzy water. Watch! The gas bubbles stick to the raisins and take them up. At the top, the bubbles pop and the raisins sink again. Up and down, up and down!",
          "**3. The volcano 🌋** Put two spoons of baking soda in a bottle. If you add some vinegar, it makes a lot of bubbles — a mini volcano! The bubbles are a gas: carbon dioxide.",
          "**4. The disappearing flame 🕯️** Ask an adult to light a small candle. Put a glass over it. After a few seconds the flame goes out. Why? A flame needs oxygen. If there's no oxygen, a fire can't burn.",
          "⚠️ *Be careful with fire — and always clean up after your experiments!*",
        ].join("\n\n"),
      },
    ),
    trueFalse("Read again. True or false?", [
      ["A fresh egg floats in normal water.", false],
      ["The bubbles carry the raisins up.", true],
      ["The “volcano” bubbles are carbon dioxide.", true],
      ["A fire can burn without oxygen.", false],
      ["You need a lot of salt for the egg experiment.", true],
    ]),
    text("Talk about the experiments.", "- Which experiment is the most interesting? Why?\n- Which experiment can you do at home today? What do you need?\n- What happens if you put ice in hot tea? 🧊🍵"),
    suggested("**Sample answers:**\n- *The volcano — it makes a lot of bubbles!* 🌋\n- *The floating egg. I need an egg, water and a lot of salt.*\n- *If you put ice in hot tea, it melts and the tea gets colder.*"),
  ]),

  section("Grammar: Zero or first?", [
    box("Remember 12.1? 🔍", "**First Conditional:** one real situation in the future → *If it rains tomorrow, we'll stay at home.*\n\n**Zero Conditional:** always true / every time → *If it rains, the roads get wet.*"),
    table("zero-vs-first"),
    sort("Zero or first? Sort the sentences. 🤔", {
      "🔁 zero: always / every time": [
        "If you heat butter, it melts.",
        "If I drink coffee at night, I can't sleep.",
        "If you press this button, the light goes on.",
        "When it snows, the schools in our town close.",
      ],
      "🔮 first: one situation in the future": [
        "If it snows tomorrow, we'll go skiing.",
        "If you call me tonight, I'll tell you everything.",
        "If I pass the exam next week, I'll have a party.",
        "If the bus is late, I'll take a taxi this time.",
      ],
    }),
    choose(
      "Choose the right form.",
      "1. If you heat ice, it [*melts/will melt/melted]. (always)\n2. If it's sunny tomorrow, we [*'ll go/go/went] to the lake.\n3. If I'm hungry, I usually [*eat/will eat/ate] an apple.\n4. If you don't hurry, you [*'ll miss/miss/missed] the train tonight!\n5. Water [*boils/will boil/boiled] if it reaches 100 °C.\n6. If Dana calls this evening, I [*'ll tell/tell/told] her the news.\n7. My phone [*switches/will switch/switched] off if the battery is below 1%.\n8. If I see Arman at the party on Saturday, I [*'ll say/say/said] hello.",
    ),
  ]),

  section("Listening: Life hacks radio", [
    ...listening(
      "Listen to the radio show. People share their life hacks.",
      "**Host:** Good morning! Today on “Smart Life” — your best life hacks! First caller, Aigerim. Hi!\n\n**Aigerim:** Hi! My hack is for sleep. If I can't sleep, I don't look at my phone. I read a paper book for ten minutes and I fall asleep fast. 📖\n\n**Host:** Great one! Next — Tom.\n\n**Tom:** Hi! Mine is about bananas. 🍌 If you put bananas next to other fruit, the other fruit gets soft very quickly. So I always keep my bananas alone!\n\n**Host:** Interesting! And our last caller — Daniyar.\n\n**Daniyar:** Hello! My hack is for studying. If I want to remember new words, I say them out loud and walk around the room. If I just sit and read, I forget everything!\n\n**Host:** Ha, me too! And one hack from me: if you're stressed, go for a walk — even five minutes helps. Thanks for calling, everyone! 💡",
    ),
    quiz("Listen and choose.", [
      { q: "What does Aigerim do if she can't sleep?", options: ["*She reads a paper book.", "She looks at her phone.", "She drinks tea."] },
      { q: "What happens if you put bananas next to other fruit?", options: ["*The other fruit gets soft quickly.", "The bananas get green.", "Nothing happens."] },
      { q: "How does Daniyar remember new words?", options: ["*He says them out loud and walks around.", "He writes them ten times.", "He sits and reads."] },
      { q: "The host's hack: if you're stressed…", options: ["*go for a walk", "drink coffee", "call a friend"] },
    ]),
    gaps(
      "Listen again. Complete the hacks.",
      "1. If I [can't/cannot] sleep, I don't look at my phone.\n2. I read a paper book for ten [minutes].\n3. If you put bananas next to other fruit, the other fruit [gets] soft.\n4. If I want to remember new words, I say them out [loud].\n5. If I just sit and read, I [forget] everything.\n6. If you're stressed, [go] for a walk.",
    ),
    text("Talk about the listening.", "- What are Aigerim's, Tom's and Daniyar's life hacks?\n- What's the host's hack?\n- Which hack will you try? Do you have a better one? 💡"),
    suggested("**Answers:** *Aigerim reads a paper book when she can't sleep; Tom keeps bananas away from other fruit; Daniyar says new words out loud and walks around. Host: if you're stressed, go for a walk.*\n\n**Sample opinion:** *Walking and saying words out loud — I'll try it!*"),
  ]),

  section("Let's talk: Life hacks and my rules", [
    text(
      "My life hacks 💡",
      "Finish the sentences about you. Then ask your teacher!\n\n- If I can't sleep, I…\n- If I'm stressed, I…\n- If I'm late, I…\n- If I don't understand a word in English, I…\n- If my phone battery is low, I…",
    ),
    suggested("**Sample answers:**\n- *If I can't sleep, I read a book.*\n- *If I'm stressed, I go for a walk.*\n- *If I'm late, I take a taxi.*\n- *If I don't understand a word, I look it up.*\n- *If my phone battery is low, I turn on power-saving mode.*\n\n**Check:** Zero Conditional: *If + Present, Present*."),
    text(
      "Game: What happens if…? ⛓️",
      "Your teacher starts: *If you don't sleep, you feel tired.* You continue: *If you feel tired, you drink a lot of coffee.* Your teacher: *If you drink a lot of coffee…* How long can you go? 😄",
    ),
    suggested("**Sample chain:** *If you don't sleep, you feel tired. → If you feel tired, you drink a lot of coffee. → If you drink a lot of coffee, you can't sleep. → If you can't sleep… (back to start!)* 😄"),
    text("Talk to your teacher.", "- What's the best life hack you know?\n- What do you do if you have a cold? 🤒\n- What happens in your city if it snows a lot? ❄️"),
    suggested("**Sample answers:**\n- *Put your phone in a glass to make the music louder!*\n- *If I have a cold, I drink tea with honey.* 🤒\n- *If it snows a lot, there's terrible traffic.* ❄️"),
    tip("*If you have time:* mix the conditionals — ask about tomorrow and about always: *What do you usually do if it rains? — What will you do if it rains tomorrow?* The student answers both, with the right form."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "If you heat ice, it ___.", options: ["*melts", "will melt", "melted"] },
      { q: "If it rains tomorrow, we ___ at home.", options: ["*'ll stay", "stay", "stayed"] },
      { q: "If you're tired, ___ a break!", options: ["*take", "you will take", "took"] },
      { q: "Wood doesn't sink, it…", options: ["*floats", "freezes", "melts"] },
    ]),
    box("Word of the day: a life hack 💡", "**a life hack** = a clever, simple way to do something better or faster\n\n*Life hack: if you can't find the end of the tape, put a paper clip on it!* 📎"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- talk about things that are always true: *If you heat ice, it melts.* 🧊\n- give advice: *If you're tired, take a break!*\n- choose zero or first conditional 🤔\n- share your best life hacks 💡\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Complete.",
        "1. 🧊 → 💧 Ice [melts].\n2. 💧 → 🧊 Water [freezes] at 0 °C.\n3. ♨️ Water [boils] at 100 °C.\n4. 🪵 Wood [floats] on water.\n5. 🪨 A stone [sinks].\n6. 🧂 Salt [dissolves] in water.",
      ),
      match("Match the beginnings and the endings.", [
        ["If you mix yellow and blue,", "you get green."],
        ["If you don't water plants,", "they die."],
        ["If you heat chocolate,", "it melts."],
        ["If I drink coffee at night,", "I can't sleep."],
        ["If you're hungry,", "eat something!"],
        ["If water reaches 0 °C,", "it freezes."],
      ]),
    ],
    "Homework: Vocabulary and grammar",
  ),
  homework(
    [
      choose(
        "Zero or first? Choose.",
        "1. If you heat water, it [*boils/will boil/boiled].\n2. If I see Mia tomorrow, I [*'ll give/give/gave] her the book.\n3. If my cat is hungry, it always [*meows/will meow/meowed]. 🐈\n4. If it's cold this weekend, we [*won't go/don't go/didn't go] to the mountains.\n5. Plants [*grow/will grow/grew] faster if they get a lot of sun.\n6. If you don't leave now, you [*'ll be/are/were] late for the meeting!",
      ),
      gaps(
        "Write the verbs in the right form.",
        "1. If you [press] (press) the red button, the music stops.\n2. If it [snows] (snow) tomorrow, I'll stay home.\n3. If I'm late again, my boss [will be] (be) angry.\n4. When people [are] (be) happy, they smile more.\n5. If you mix red and white, you [get] (get) pink.\n6. If we [don't hurry] (not hurry), we'll miss the start of the film.",
      ),
    ],
    "Homework: Zero or first?",
  ),
  homework(
    [
      write("Write 5 life hacks for a new student at your school, university or work. Use if. (50+ words)", 50, {
        read: "*Example:* If you're late, don't run into the room — say sorry quietly. 😅 If you don't understand the homework, ask in the group chat. If the canteen is crowded, go at 12:45 — it's quiet then. If you feel stressed before exams, go for a walk in the park. If you need a quiet place, try the library on the second floor.",
      }),
      record("Record your answer: describe a simple experiment or a recipe step by step. Use if and when. (1 minute)", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
