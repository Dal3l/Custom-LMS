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

// 2.1 What were you doing? — G: Past Continuous (was / were + -ing). V: everyday actions. Say it right: weak was / were. S: the alibi game. Main format: a memory game with a photo + reading (a group chat) + listening (a detective story).
export default lesson("a2-2.1", "What were you doing?", () => [
  section("Warm-up: Memory test", [
    box("Today you will…", "- say what people **were doing** at a moment in the past\n- ask *What were you doing at…?*\n- play detective: find the liar 🕵️"),
    picture("Look at the photo for 30 seconds. Then close your eyes! 👀", ["photos/park.jpg"], "A sunny Sunday in Central Park, New York 🇺🇸"),
    tip("Memory game: show the photo for 30 seconds, then hide it (scroll down or turn off screen sharing). Ask: *How many people were lying on the grass? Were people swimming? Was it sunny? What were the people in the front doing?* Then look again and check. Use the new form yourself, the student just answers — the grammar comes later."),
    text(
      "Talk to your teacher.",
      "- What were the people doing in the park? Say 3 things.\n- Do you like parks like this? What do you usually do there? 🌳\n- Where were you last Sunday at 3 p.m.? 🤔",
    ),
    suggested("**Sample answers:**\n- *They were lying on the grass, talking and having a picnic.*\n- *Yes! I usually walk there or ride a bike.* 🌳\n- *I was sleeping! / I was watching a film at home.* 🤔"),
  ]),

  section("Vocabulary: Everyday actions", [
    words("Everyday actions", [
      ["lie on the sofa / on the grass", "🛋️ / 🌱", "He was lying on the sofa."],
      ["sunbathe", "☀️😎 lie in the sun"],
      ["have a picnic", "🧺🥪"],
      ["walk the dog", "🐕"],
      ["wait for the bus", "🚏⏳"],
      ["stand in a queue", "🧍🧍🧍 🇺🇸 stand in line"],
      ["scroll through social media", "📱👆", "I was scrolling through TikTok."],
      ["chat online", "💬"],
      ["have a shower", "🚿 🇺🇸 take a shower"],
      ["do the washing-up", "🍽️🧽 🇺🇸 do the dishes"],
      ["take out the rubbish", "🗑️ 🇺🇸 take out the trash"],
      ["the power went off", "💡❌ no electricity", "The power went off at 8:15."],
    ]),
    match("Match.", [
      ["walk", "the dog"],
      ["wait", "for the bus"],
      ["stand in", "a queue"],
      ["take out", "the rubbish"],
      ["have", "a picnic"],
      ["scroll through", "social media"],
      ["do", "the washing-up"],
      ["lie", "on the sofa"],
    ]),
    sort("At home or outside? Sort. 🏠🌳", {
      "🏠 at home": ["have a shower", "do the washing-up", "lie on the sofa", "chat online", "cook dinner"],
      "🌳 outside": ["sunbathe", "walk the dog", "wait for the bus", "have a picnic", "stand in a queue"],
    }),
    quiz("🇬🇧 or 🇺🇸? Choose the American word.", [
      { q: "🇬🇧 do the washing-up = 🇺🇸 …", options: ["*do the dishes", "do the plates", "make the dishes"] },
      { q: "🇬🇧 rubbish = 🇺🇸 …", options: ["*trash", "dust", "junk food"] },
      { q: "🇬🇧 a queue = 🇺🇸 …", options: ["*a line", "a row", "a group"] },
      { q: "🇬🇧 have a shower = 🇺🇸 …", options: ["*take a shower", "make a shower", "do a shower"] },
    ]),
    text("Use the new words. 🗣️", "- What were you doing at 8 o'clock this morning? *I was having a shower / waiting for the bus…*\n- Which job at home do you hate: doing the washing-up or taking out the rubbish? Who usually does it in your family?\n- Do you prefer to chat online or to talk face to face? Why?\n- Where do people often stand in a queue in your city? 😩"),
    suggested("**Sample answers:**\n- *At 8 I was having breakfast. / I was waiting for the bus in the rain!*\n- *I hate doing the washing-up. My dad usually does it.*\n- *Face to face — but I chat online every evening.*\n- *At the bank and in the supermarket on Saturday.*\n\n**Check:** the student uses 3–4 phrases from the list."),
  ]),

  section("Reading: Blackout!", [
    ...listening("Listen and read. 🎧", "Green Street, Building 5\n\nMrs: Hi, everyone! The power went off at 8:15! Is it the same in your flat? I was baking a cake for my grandson's birthday. Now it's half a cake!\n\nTom: Yes, the same here! I was having a shower — with shampoo in my hair! Now I'm sitting in the dark with a towel on my head.\n\nAliya: We weren't playing games, we were doing homework — honestly! OK, my friends were doing homework. I was scrolling through Instagram. Now my phone is at 5%!\n\nMr: I wasn't at home. I was walking my dog, Max, in the park. When we came back, the elevator wasn't working! We walked to the 9th floor. Max was not happy.\n\nMrs: The power is back! Who wants cake? Half a cake, but it's free!"),
    tip("A group chat of neighbours after a power cut. Read it in roles: the student is one person, you are another. Ask after each message: *What was she doing?*"),
    trueFalse(
      "Read the chat. True or false?",
      [
        ["The power went off at 8:15 p.m.", true],
        ["Mrs. Lee was watching TV.", false],
        ["Tom was having a shower.", true],
        ["Aliya and her friends were playing a video game.", false],
        ["Mr. Brown was walking his dog.", true],
      ],
      {
        read: [
          "## 💬 Green Street, Building 5",
          "**Mrs. Lee:** Hi, everyone! The power went off at 8:15! 💡❌ Is it the same in your flat? I was baking a cake for my grandson's birthday. Now it's half a cake! 🎂😩",
          "**Tom (flat 12):** Yes, the same here! I was having a shower — with shampoo in my hair! 🚿😱 Now I'm sitting in the dark with a towel on my head.",
          "**Aliya (flat 7):** We weren't playing games, we were doing homework — honestly! 😇 OK, my friends were doing homework. I was scrolling through Instagram. 📱 Now my phone is at 5%!",
          "**Mr. Brown:** I wasn't at home. I was walking my dog, Max, in the park. 🐕 When we came back, the elevator wasn't working! We walked to the 9th floor. Max was not happy.",
          "**Mrs. Lee:** The power is back! 💡✅ Who wants cake? Half a cake, but it's free! 😄",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Who…?", [
      { q: "Who was baking?", options: ["*Mrs. Lee", "Tom", "Aliya"] },
      { q: "Who had shampoo in their hair?", options: ["*Tom", "Mr. Brown", "Mrs. Lee"] },
      { q: "Who wasn't at home?", options: ["*Mr. Brown", "Aliya", "Tom"] },
      { q: "Who was scrolling through Instagram?", options: ["*Aliya", "Aliya's friends", "Mrs. Lee"] },
      { q: "Why did Mr. Brown walk to the 9th floor?", options: ["*The elevator wasn't working.", "He likes stairs.", "Max wanted to run."] },
    ]),
    text("Talk to your teacher.", "- Whose situation was the worst? Why? 😅\n- Was there a power cut in your home? What were you doing?\n- What can't you do without electricity? 🔌"),
    suggested("**Sample answers:**\n- *Tom's situation — he was having a shower!* 😅\n- *Yes, last winter. I was doing my homework.*\n- *I can't charge my phone, cook or use the internet.* 🔌"),
  ]),

  section("Grammar: was / were + -ing", [
    quiz("Notice the rule 🔍 Look at the chat: “I was baking a cake. I was having a shower. We were doing homework.” Which is true?", [
      { q: "These actions…", options: ["*were in progress at 8:15 — not finished", "started and finished at 8:15", "happen every day"] },
      { q: "We make this form with…", options: ["*was / were + verb-ing", "did + verb", "is / are + verb-ing"] },
      { q: "I / he / she → was. You / we / they → …", options: ["*were", "was", "are"] },
    ]),
    table("past-cont"),
    choose(
      "Choose.",
      "1. At 8:15 I [*was having/had have/were having] a shower.\n2. My parents [*were watching/was watching/watching] a film.\n3. [*Were/Did/Was] you sleeping at midnight?\n4. She [*wasn't/didn't/weren't] working yesterday at 5.\n5. What [*were you doing/did you doing/was you doing] at 9 p.m.?\n6. The sun [*was shining/were shining/shining] all day.\n7. We [*weren't/wasn't/didn't] waiting for the bus.\n8. [*Was/Were/Did] your brother playing games?",
    ),
    gaps(
      "What were they doing at 8:15? Use the verbs.",
      "1. Mrs. Lee [was baking] a cake. (bake)\n2. Tom [was having] a shower. (have)\n3. Aliya's friends [were doing] homework. (do)\n4. Mr. Brown [was walking] his dog. (walk)\n5. Max the dog [wasn't sleeping/was not sleeping]! (not sleep)\n6. Aliya [was scrolling] through Instagram. (scroll)\n7. Aliya and her friends [weren't playing/were not playing] games. (not play)\n8. Mr. Brown and Max [were walking] in the park. (walk)",
    ),
    drag(
      "Complete the conversation.",
      "A: I called you at 7. Where [were] you?\nB: I [was] at the gym. I [was] running, so I didn't hear the phone.\nA: And at 9?\nB: At 9 I [was] sleeping! 😴 Why? What [were] you doing?\nA: I was at a café with Dana. We [were] having pizza.\nB: [Were] you talking about me? 😄\nA: No, we [weren't]!",
      ["did", "are", "wasn't"],
    ),
    order("Make questions.", ["What were you doing at 10 last night?", "Were you sleeping at midnight?", "Who was she talking to?", "Where were they going?", "Was it raining in the morning?"]),
  ]),

  section("Say it right: was / were", [
    box(
      "🗣️ Say it right",
      "In sentences, **was** and **were** are short and weak:\n\n*I* **was** */wəz/ reading.* · *They* **were** */wə/ playing.*\n\nIn short answers they are strong:\n\n*Yes, I* **was** */wɒz/*. · *Yes, they* **were** */wɜː/*.",
    ),
    ...listening("Listen and repeat. 🎧", "I was reading.\n\nThey were playing.\n\nWas she sleeping? Yes, she was.\n\nWere they working? Yes, they were.\n\nWe were having dinner at eight."),
    quiz("Weak or strong? Choose.", [
      { q: "I was watching TV. → was is…", options: ["*weak /wəz/", "strong /wɒz/"] },
      { q: "Were you sleeping? — Yes, I was. → was is…", options: ["*strong /wɒz/", "weak /wəz/"] },
      { q: "We were having dinner. → were is…", options: ["*weak /wə/", "strong /wɜː/"] },
      { q: "Were they playing? — Yes, they were. → were is…", options: ["*strong /wɜː/", "weak /wə/"] },
      { q: "She was cooking. → was is…", options: ["*weak /wəz/", "strong /wɒz/"] },
    ]),
    tip("Say a sentence fast with weak forms, the student repeats: *I was having a shower — /aɪ wəz ˈhævɪŋ/*. Then short answers with strong forms: *Were you? — Yes, I was!*"),
  ]),

  section("Listening: The missing cake", [
    ...listening(
      "Listen. Someone ate the boss's birthday cake! 🎂 The detective asks two workers questions.",
      "**Detective:** The cake was in the fridge at 1 p.m. At 2 p.m., it wasn't there. Mr. Hall, what were you doing between 1 and 2?\n\n**Mr. Hall:** I was having lunch at the café across the street. I was sitting by the window with my friend Jen.\n\n**Detective:** What were you eating?\n\n**Mr. Hall:** A chicken sandwich. And I was drinking coffee. I didn't eat any cake!\n\n**Detective:** Thank you. Ms. Park, and you?\n\n**Ms. Park:** I was working at my desk. I was writing emails all the time. I wasn't hungry.\n\n**Detective:** Were you alone?\n\n**Ms. Park:** Yes, everyone was at lunch.\n\n**Detective:** Hmm. Then why is there chocolate on your keyboard, Ms. Park? 🍫🕵️\n\n**Ms. Park:** Oh… OK. It was me. I'm sorry! It was a really good cake!",
    ),
    quiz("Listen and choose.", [
      { q: "When did the cake disappear?", options: ["*between 1 and 2 p.m.", "in the morning", "after 5 p.m."] },
      { q: "Where was Mr. Hall?", options: ["*at a café", "at his desk", "in the kitchen"] },
      { q: "What was Ms. Park doing, she said?", options: ["*writing emails", "having lunch", "talking on the phone"] },
      { q: "Who ate the cake?", options: ["*Ms. Park", "Mr. Hall", "Jen"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Mr. Hall was sitting with a friend.", true],
      ["Ms. Park was with other people.", false],
      ["There was chocolate on the keyboard.", true],
      ["Mr. Hall was eating a chicken sandwich.", true],
      ["Ms. Park was very hungry, she said.", false],
    ]),
    text("Talk about the listening.", "- Where was Mr. Hall between 1 and 2? What was he doing?\n- Who ate the cake? How did the detective know?\n- Are you a good detective? Did you guess who ate the cake? 🕵️"),
    suggested("**Answers:** *He was having lunch at the café across the street with Jen. Ms. Park ate it — there was chocolate on her keyboard.*\n\n**Sample opinion:** *Yes — I notice small things!*"),
  ]),

  section("Video: What were you doing?", [
    video("Watch a short video with easy examples. Write down 3 sentences with was / were + -ing.", "etvW0FOD_so"),
    text("Talk to your teacher.", "- Read your 3 sentences. Are they correct? ✅\n- What were you doing at this time yesterday?"),
    suggested("**Sample answers:**\n- *I was playing games. / I was having dinner with my family.*\n- *At this time yesterday I was sitting in a café.*\n\n**Check:** *was / were + -ing* in every sentence."),
  ]),

  section("Let's talk: The alibi game", [
    text(
      "Game: The alibi 🕵️",
      "Yesterday between 7 and 9 p.m., someone took the last pizza from the fridge! 🍕\n\n**You and your teacher are the suspects.** Think about your alibi for 1 minute: *Where were you? Who were you with? What were you doing? What were you wearing? What was on TV?*\n\nThen the detective asks questions. Same answers = free! Different answers = guilty! 😄",
    ),
    suggested("**How to play:** the student is the suspect first; you are the detective. Ask fast: *Where were you at 8? Who were you with? What were you doing? What were you eating? What was on TV? What was your friend wearing?*\n\n**Sample student answers:** *I was at my friend's house. We were watching a football match. We were eating chips. My friend was wearing a red T-shirt.*\n\n**Then change roles:** you have an alibi — e.g. *I was at the gym. I was running on the treadmill and listening to a podcast.*"),
    tip("Play it twice: first you are the detective, then the student. Ask fast follow-up questions: *What were you eating? What was your friend wearing? Was it raining?* — the liar makes mistakes."),
    text(
      "Talk to your teacher.",
      "- What were you doing at 7 a.m. today? And at 10 p.m. yesterday? ⏰\n- What were you doing at midnight on New Year's Eve? 🎆\n- Where were you when you heard some big news? 📰",
    ),
    suggested("**Sample answers:**\n- *At 7 a.m. I was sleeping. At 10 p.m. yesterday I was watching a series.* ⏰\n- *I was watching fireworks with my family.* 🎆\n- *I was sitting in class when I heard about…*"),
    tip("*If you have time:* “Freeze!” — the student mimes an action, you say *Freeze!* and ask *What were you doing?* — *I was walking the dog!* Then change roles."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "They ___ playing football at 5.", options: ["*were", "was", "did"] },
      { q: "___ you sleeping when I called?", options: ["*Were", "Did", "Was"] },
      { q: "🇺🇸 do the dishes = 🇬🇧 …", options: ["*do the washing-up", "take out the rubbish", "do the shopping"] },
      { q: "She ___ working at 5. She was at home.", options: ["*wasn't", "weren't", "didn't"] },
    ]),
    box("Word of the day: caught red-handed", "**caught red-handed** 🔴✋ = someone saw you while you were doing something wrong.\n\n*Ms. Park was caught red-handed — there was chocolate on her keyboard!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- say what people **were doing** at a moment in the past\n- ask *What were you doing at…?*\n- play detective: find the liar 🕵️\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps("Complete the phrases.", "1. walk the [dog] 🐕\n2. wait [for] the bus 🚏\n3. stand in a [queue] 🧍🧍\n4. take out the [rubbish/trash] 🗑️\n5. have a [picnic] 🧺\n6. lie on the [sofa/grass] 🛋️\n7. scroll [through] social media 📱\n8. chat [online] 💬"),
      match("🇬🇧 → 🇺🇸 Match.", [
        ["do the washing-up", "do the dishes"],
        ["rubbish", "trash"],
        ["a queue", "a line"],
        ["have a shower", "take a shower"],
        ["a flat", "an apartment"],
        ["a lift", "an elevator"],
      ]),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      video("Watch the grammar video: the Past Continuous.", "liX95VS4a14"),
      choose("Choose.", "1. I [*was reading/were reading/reading] at 10.\n2. We [*weren't/wasn't/didn't] sleeping.\n3. What [*was/were/did] he doing?\n4. [*Were/Was/Did] they waiting for the bus?\n5. My mom [*was cooking/cooking/were cooking] dinner.\n6. [*Was/Did/Were] it raining?"),
      gaps("Write the -ing form.", "1. have → [having]\n2. sit → [sitting]\n3. lie → [lying]\n4. swim → [swimming]\n5. write → [writing]\n6. run → [running]\n7. make → [making]\n8. play → [playing]"),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      video("A2 Key listening practice: a detective asks people questions. Listen and answer the questions in the video.", "WkpHFzegBg8"),
      write("Write: What were the people doing at the time of the crime? (2–3 sentences)", null),
    ],
    "Homework: Listening",
  ),
  homework(
    [
      write("Write your alibi: What were you doing yesterday from 6 to 10 p.m.? Where were you? Who were you with? (50+ words)", 50, {
        read: "*Example:* At 6 p.m. I was walking home from school. It was raining, so I was running! At 7 I was having dinner with my family — we were eating plov. At 8 I was doing my homework, and my sister was watching a series. At 9:30 I was lying on the sofa and scrolling through social media. I didn't take the pizza! 😄",
      }),
      record("Record your answer: describe the park photo from the lesson from memory. What were the people doing? (1 minute)", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
