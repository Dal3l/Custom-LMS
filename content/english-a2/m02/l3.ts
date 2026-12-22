import {
  box,
  choose,
  drag,
  gaps,
  homework,
  lesson,
  listening,
  match,
  matchPictures,
  order,
  quiz,
  record,
  section,
  suggested,
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 2.3 Urban legends — skills lesson: true or myth? (reading with real facts), a legend told as a story (listening), a video; writing a picture story (A2 Key Part 7); review of module 2.
export default lesson("a2-2.3", "Urban legends", () => [
  section("Warm-up: True or myth?", [
    box("Today you will…", "- read about famous stories: are they true or myths? 🤔\n- listen to a classic urban legend 👻\n- write a story from pictures (like in the A2 Key exam)"),
    quiz("Vote! True or myth? Guess — we check later. 🗳️", [
      { q: "A goldfish can only remember things for 3 seconds. 🐠", options: ["*Myth", "True"] },
      { q: "Lightning never hits the same place twice. ⚡", options: ["*Myth", "True"] },
      { q: "You can see the Great Wall of China from the Moon. 🌕", options: ["*Myth", "True"] },
      { q: "Once, people found an alligator in a New York sewer. 🐊", options: ["*True", "Myth"] },
    ]),
    tip("Let the student choose, but don't press “Check” yet — check after the reading. It's OK to guess wrong — that's the fun! Ask: *Who told you that? Where did you hear it?*"),
    text("Talk to your teacher.", "- Do you believe everything you read online? 📱\n- What “facts” did you believe when you were a child? 😄"),
    suggested("**Sample answers:**\n- *No, I don't. A lot of things online are fake.* 📱\n- *I believed that if you swallow gum, it stays in your stomach for 7 years!* 😄"),
  ]),

  section("Vocabulary: True or false?", [
    words("Stories and facts", [
      ["an urban legend", "🏙️👻 a strange story that many people tell, but often it isn't true"],
      ["a myth", "❌ an idea that many people believe, but it's wrong"],
      ["a rumor", "🗣️ a story people tell, nobody knows if it's true · 🇬🇧 rumour"],
      ["a hoax", "🎭 a trick: a fake story or photo"],
      ["fake — real", "❌ — ✅", "The photo was fake."],
      ["believe", "🤝 think something is true", "I don't believe it!"],
      ["prove", "🔬 show that something is true"],
      ["go viral", "📈 spread very fast online", "The video went viral."],
      ["a scientist", "👩‍🔬"],
      ["a sewer", "🕳️ pipes under the street for dirty water"],
    ]),
    match("Match.", [
      ["a hoax", "a trick, a fake story"],
      ["go viral", "spread very fast online"],
      ["prove", "show that it's true"],
      ["a rumor", "a story — nobody knows if it's true"],
      ["a myth", "a wrong idea that many people believe"],
      ["a scientist", "a person who tests and studies things"],
      ["a sewer", "pipes under the street for dirty water"],
    ]),
    gaps(
      "Complete.",
      "1. The video went [viral] — 10 million views in one day! 📈\n2. It wasn't a real photo. It was [fake]. ❌\n3. Scientists can [prove] it with tests. 🔬\n4. I don't [believe] you! 🤨\n5. Is it true or just a [rumor/rumour]? 🗣️\n6. The photo of the monster was a [hoax] — a trick! 🎭\n7. A [scientist] tested the goldfish. 👩‍🔬\n8. Everyone believes it, but it's wrong. It's a [myth]. ❌",
    ),
    text("Use the new words. 🗣️", "- Did you ever **believe** a **rumor** about a famous person? What was it?\n- What was the last video that **went viral** in your country? Was it **real** or **fake**?\n- How can you **prove** that a photo is fake? 🔍"),
    suggested("**Sample answers:**\n- *Yes — that a famous singer was in Almaty. It was fake!*\n- *A video of a cat on a horse — it was real!* 🐈\n- *Look for the same photo on other websites. / Check the date.*"),
  ]),

  section("Reading: Myth busters", [
    ...listening("Listen and read. 🎧", "Myth busters: 5 famous stories\n\nGoldfish have a 3-second memory. MYTH! Scientists tested goldfish many times. The fish learned to find food, push buttons and swim through small mazes. They remembered these things for weeks and even months.\n\nLightning never strikes the same place twice. MYTH! Lightning often hits tall buildings again and again. The Empire State Building in New York gets hit more than 20 times every year!\n\nYou can see the Great Wall of China from the Moon. MYTH! The wall is very long, but it's not very wide. In 2003, Yang Liwei, the first Chinese astronaut, was flying around the Earth. He looked for the wall, but he couldn't see it.\n\nAn alligator lived in a New York sewer. TRUE — once! In February 1935, some teenagers in Harlem were shoveling snow into a sewer when they noticed something moving. It was an alligator! The New York Times wrote about it the next day. Nobody knows how it got there.\n\nThere's a monster in Loch Ness. Probably a MYTH. In 1934, a photo of “Nessie” — a long neck in a Scottish lake — became world-famous. But in 1994, people learned the truth: it was a toy submarine with a model head! People are still looking for Nessie today."),
    tip("Read one fact at a time and come back to the votes from the warm-up. Count the points: how many did the student guess? 🏆"),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Goldfish can remember things for months.", true],
        ["Lightning hits the Empire State Building about once a year.", false],
        ["A Chinese astronaut said he couldn't see the Great Wall from space.", true],
        ["The teenagers in New York were shoveling snow when they found the alligator.", true],
        ["The famous 1934 photo of Nessie was real.", false],
      ],
      {
        read: [
          "## 🔍 Myth busters: 5 famous stories",
          "**🐠 Goldfish have a 3-second memory.** MYTH! Scientists tested goldfish many times. The fish learned to find food, push buttons and swim through small mazes. They remembered these things for weeks and even months.",
          "**⚡ Lightning never strikes the same place twice.** MYTH! Lightning often hits tall buildings again and again. The Empire State Building in New York gets hit more than 20 times every year!",
          "**🧱 You can see the Great Wall of China from the Moon.** MYTH! The wall is very long, but it's not very wide. In 2003, Yang Liwei, the first Chinese astronaut, was flying around the Earth. He looked for the wall, but he couldn't see it.",
          "**🐊 An alligator lived in a New York sewer.** TRUE — once! In February 1935, some teenagers in Harlem were shoveling snow into a sewer when they noticed something moving. It was an alligator! The New York Times wrote about it the next day. Nobody knows how it got there.",
          "**🦕 There's a monster in Loch Ness.** Probably a MYTH. In 1934, a photo of “Nessie” — a long neck in a Scottish lake — became world-famous. But in 1994, people learned the truth: it was a toy submarine with a model head! People are still looking for Nessie today. 🔭",
        ].join("\n\n"),
      },
    ),
    matchPictures("Match the photos and the stories.", [
      ["photos/legend-goldfish.jpg", "a 3-second memory?"],
      ["photos/legend-lightning.jpg", "never in the same place twice?"],
      ["photos/legend-wall.jpg", "seen from space?"],
      ["photos/legend-alligator.jpg", "in a New York sewer"],
      ["photos/legend-nessie.jpg", "a monster in the lake?"],
    ]),
    quiz("Read again. Choose.", [
      { q: "Why can't you see the Great Wall from space?", options: ["*It isn't very wide.", "It's too short.", "It's under the clouds."] },
      { q: "What was the Nessie photo really?", options: ["*a toy with a model head", "a big fish", "a boat"] },
      { q: "When did the teenagers find the alligator?", options: ["*in winter", "in summer", "at night"] },
      { q: "How often does lightning hit the Empire State Building?", options: ["*more than 20 times a year", "once a year", "never"] },
      { q: "What could the goldfish do in the tests?", options: ["*find food and push buttons", "talk to people", "jump out of the water"] },
    ]),
    text("Talk to your teacher.", "- How many did you guess right in the warm-up? 🏆\n- Which fact surprised you the most? 😲\n- Do you know other “facts” that are myths?"),
    suggested("**Sample answers:**\n- *I guessed three right.* 🏆\n- *That goldfish can remember things for months!* 😲\n- *\"We use only 10% of our brain\" — it's a myth.*"),
  ]),

  section("Listening: The ghost on the road", [
    ...listening(
      "Listen to a famous urban legend. It's a story people tell in many countries. 👻",
      "**Storyteller:** This story happened — they say — on a dark, rainy night. A young man was driving home from a party. It was late, and the road was empty.\n\nSuddenly, he saw a girl. She was standing at the side of the road. She was wearing a white dress, and she was very wet. 🌧️\n\nHe stopped the car. “Can I help you?” he asked. “Please take me home,” the girl said quietly. She gave him an address and got into the back seat.\n\nWhile he was driving, he tried to talk to her, but she didn't say anything. It was very cold in the car. ❄️\n\nWhen they arrived at the address, he turned around… The back seat was empty! The girl wasn't there.\n\nHe knocked on the door of the house. An old woman opened it. He told her about the girl. The woman looked at him sadly. “That was my daughter,” she said. “She died on that road twenty years ago. Tonight is her birthday. Every year, somebody brings her home…” 👻",
    ),
    quiz("Listen and choose.", [
      { q: "Where was the man going?", options: ["*home from a party", "to work", "to the airport"] },
      { q: "What was the girl wearing?", options: ["*a white dress", "a black coat", "a red hat"] },
      { q: "What did the man notice in the car?", options: ["*It was very cold.", "The radio was on.", "The girl was crying."] },
      { q: "Who opened the door?", options: ["*an old woman", "the girl", "an old man"] },
    ]),
    order("Put the story in order.", ["A man was driving home.\nHe saw a girl at the side of the road.\nShe got into the car.\nThe back seat was empty.\nAn old woman opened the door."], "lines"),
    tip("This is one of the most famous urban legends in the world — “the vanishing hitchhiker”. Ask: *Do you believe it? Do you know a similar story from your country?*"),
    text("Talk about the listening.", "- What was the girl wearing? What happened when they arrived?\n- Who was the girl? Why was she on the road that night?\n- Do you know a scary story like this from your country? 👻"),
    suggested("**Answers:** *A white dress; she was very wet. The back seat was empty. She was the old woman's daughter — she died on that road twenty years ago, and that night was her birthday.*\n\n**Sample opinion:** *Yes — my grandma tells a story about a ghost in an old house.*"),
  ]),

  section("Video: The truth in urban legends", [
    video("Watch the first 4–5 minutes. This is slow, clear English for learners. Why do people tell urban legends?", "MgSNI_RpZUY"),
    text("Talk to your teacher.", "- Why do people tell urban legends, in the video? 🤔\n- Which legend from the video do you remember?"),
    suggested("**Help (answers depend on the video):**\n- *People tell them because they're exciting and a bit scary — and they often teach a lesson.* 🤔\n- *I remember the legend about…*"),
  ]),

  section("Review: Module 2", [
    choose(
      "Choose.",
      "1. The man [*was driving/drove/drives] home when he saw a girl.\n2. [*While/When/During] he was driving, she didn't say anything.\n3. When they arrived, he [*turned/was turning/turns] around.\n4. The teenagers [*were shoveling/shoveled/shovel] snow when they noticed the alligator.\n5. What [*were/was/did] you doing at 10 last night?\n6. The girl [*was standing/stood/stands] by the road in the rain.\n7. In 2003 Yang Liwei [*was flying/flew/flies] around the Earth when he looked for the wall.\n8. When the old woman [*opened/was opening/opens] the door, he told her the story.",
    ),
    gaps(
      "Complete with the right form.",
      "1. It [was raining] when I left the house. (rain)\n2. While she was reading, the cat [jumped] on the table. (jump)\n3. I [wasn't listening/was not listening], so I didn't hear the question. (not listen)\n4. When the film [ended], we went home. (end)\n5. We [were sitting] by the campfire when we heard a strange noise. (sit)\n6. While I was walking home, I [saw] a strange light in the sky. (see)\n7. They [were telling] ghost stories when the lights went off. (tell)\n8. When I [heard] the story, I didn't believe it. (hear)",
    ),
    drag(
      "Retell the legend.",
      "It was a dark night. A man [was] driving home [when] he saw a girl. She [was] standing by the road. He [stopped] the car. [While] he was driving, she didn't say a word. [Suddenly], she disappeared! 👻",
      ["did", "during", "were"],
    ),
  ]),

  section("Writing: A picture story", [
    box(
      "✍️ A2 Key, Writing Part 7: a story from 3 pictures",
      "- **35+ words**\n- write about **all 3 pictures**\n- Past Simple + Past Continuous: *It was raining when…*\n- story words: *at first, suddenly, in the end*",
    ),
    write(
      "Look at the pictures and write the story. (35+ words)\n\n1️⃣ 🌧️🚶‍♀️📱 Mia — rain — walking home\n2️⃣ 🐶🗑️ a little wet dog behind a bin\n3️⃣ 🏠🐶❤️ Mia's home — the dog on the sofa",
      35,
      {
        read: "*Example start:* It was raining, and Mia was walking home from school. Suddenly, she heard a noise…",
      },
    ),
    tip("Check together: all 3 pictures? 35+ words? Past Continuous for the background (*It was raining*), Past Simple for the events? Give 1 point for each ✅ — like the exam."),
  ]),

  section("Let's talk: Storyteller", [
    text(
      "Tell a legend 🕯️",
      "Retell “The ghost on the road” in your own words — like you're telling it at night by a campfire. 🔥\n\nOR tell a legend, a rumor or a strange story from your city or country.\n\n*They say… One night… Suddenly… Nobody knows…*",
    ),
    suggested("**Sample retelling:** *They say one rainy night a man was driving home when he saw a girl by the road. He stopped and she got in the car. She didn't say anything. When they arrived at her house, he turned around — and she wasn't there! Her mother opened the door and said: \"My daughter died ten years ago on that road…\"* 🕯️\n\n**Ask more:** *Do you believe it? Do you know a story like this?*"),
    text("Talk to your teacher.", "- How can you check if a story online is true? 🔍\n- Did you ever share something fake by mistake? 😅\n- Why do fake stories go viral so fast? 📈"),
    suggested("**Sample answers:**\n- *Check other websites. Look at the date and the author.* 🔍\n- *Yes, once — a fake photo of a shark on a road!* 😅\n- *Because they're shocking and people share them without checking.* 📈"),
    tip("*If you have time:* “Two facts and a myth” — the student says 3 “facts” about themselves or the world, one is a myth. You guess with *Really? Can you prove it?*"),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "a trick, a fake story =", options: ["*a hoax", "a scientist", "a sewer"] },
      { q: "The video ___ viral.", options: ["*went", "made", "did"] },
      { q: "It ___ when I left the house.", options: ["*was raining", "rained", "were raining"] },
      { q: "a wrong idea that many people believe =", options: ["*a myth", "a fact", "a scientist"] },
    ]),
    box("Word of the day: take it with a pinch of salt", "**take something with a pinch of salt** 🧂 = don't believe it 100%.\n\n*He says he saw Nessie. I take it with a pinch of salt!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- read about famous stories: are they true or myths? 🤔\n- listen to a classic urban legend 👻\n- write a story from pictures (like in the A2 Key exam)\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps("Complete.", "1. a story that many people tell, but often isn't true: an urban [legend]\n2. ❌ not real: [fake]\n3. 🎭 a trick, a fake photo: a [hoax]\n4. 📈 spread very fast online: go [viral]\n5. 🔬 show that something is true: [prove]\n6. 🤝 think something is true: [believe]"),
      trueFalse("From the lesson: true or myth?", [
        ["Goldfish remember things for only 3 seconds.", false],
        ["Lightning can hit the same building many times.", true],
        ["You can see the Great Wall from the Moon.", false],
        ["Teenagers found an alligator in a New York sewer in 1935.", true],
        ["The famous 1934 photo of Nessie was a toy submarine with a model head.", true],
      ]),
    ],
    "Homework: Vocabulary and reading",
  ),
  homework(
    [
      video("Watch: BBC Learning English — what is “fake news”?", "8X5B93C6OKI"),
      write("Write 3 tips: How can we check if a story online is real?", null),
    ],
    "Homework: Video",
  ),
  homework(
    [
      choose("Choose.", "1. While I [*was walking/walked/walk] home, I saw a strange light.\n2. She [*was sleeping/slept/sleeps] when the phone rang.\n3. When he heard the noise, he [*called/was calling/calls] the police.\n4. [*Were/Did/Was] you watching the news?\n5. The video [*went/was going/goes] viral in one day.\n6. [*While/When/During] we were watching the film, the lights went off."),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      write("Write an urban legend or a strange story (real or invented). Start with: “It was a dark night…” (60+ words)", 60),
      record("Record your legend — tell it in a scary voice! 👻 (1–2 minutes)", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
