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

// 1.2 Famous firsts — G: irregular verbs; subject questions (Who invented…?). V: inventions, records. Say it right: bought / thought / taught /ɔː/. Main format: reading (a timeline) + a video about Gagarin's life.
export default lesson("a2-1.2", "Famous firsts", () => [
  section("Warm-up: Which came first?", [
    box("Today you will…", "- learn irregular past forms: *went, flew, made…*\n- ask *Who invented…? What happened in…?*\n- tell the story of a famous “first” 🏆"),
    order("Put the inventions in order: the oldest first ⏳", ["the telephone\nthe airplane\nthe first person in space\nthe first text message\nthe first YouTube video"], "lines"),
    tip("Let the student guess the order before checking. Answers: telephone 1876 → airplane 1903 → space 1961 → text message 1992 → YouTube video 2005."),
    text("Talk to your teacher.", "- Which invention is the most important for you? Why?\n- What can't you live without: your phone, the internet or planes? 📱🌐✈️"),
    suggested("**Sample answers:**\n- *The internet — I use it every day for study and work.*\n- *I can't live without my phone!* 📱 / *Planes — I love travelling.*\n\n**Ask more:** *Which invention is the most useless?*"),
  ]),

  section("Vocabulary: Inventions and records", [
    words("Inventions and records", [
      ["invent — an invention — an inventor", "💡", "Bell invented the telephone."],
      ["a founder", "👩‍💼 a person who starts a company", "Jawed Karim is one of the founders of YouTube."],
      ["the first person to…", "🥇", "Gagarin was the first person to fly into space."],
      ["fly — flew", "✈️"],
      ["send — sent", "📤", "He sent the first text message."],
      ["build — built", "🏗️"],
      ["become — became", "🔄 = started to be", "He became famous."],
      ["upload", "⬆️📹 put a video on the internet"],
      ["a rocket — a spaceship", "🚀", "Gagarin's spaceship was called Vostok 1."],
      ["a record", "🏆 the best / first / fastest ever", "12 seconds — a world record!"],
      ["famous", "⭐ everyone knows him / her"],
      ["take off — land", "🛫 — 🛬"],
    ]),
    matchPictures("Match the photos and the “firsts”.", [
      ["photos/first-flight.jpg", "the first airplane flight"],
      ["photos/gagarin.jpg", "the first person in space"],
      ["photos/moon.jpg", "people on the Moon"],
      ["photos/bell-phone.jpg", "an early telephone"],
      ["photos/baikonur.jpg", "Gagarin's rocket took off here"],
    ]),
    gaps(
      "Write the word.",
      "1. A person who invents things: an [inventor]\n2. Put a video on YouTube: [upload] it\n3. A plane goes up: it takes [off]\n4. A plane comes down: it [lands]\n5. Everyone knows her — she's [famous] ⭐\n6. The best or the fastest ever: a [record] 🏆\n7. It takes people into space: a [rocket/spaceship] 🚀\n8. A person who starts a company: a [founder] 👩‍💼",
    ),
    match("Match the words and the meanings.", [
      ["an inventor", "a person who makes new things"],
      ["a founder", "a person who starts a company"],
      ["upload", "put a video on the internet"],
      ["land", "come down to the ground"],
      ["a record", "the best or the first ever"],
      ["become", "start to be"],
    ]),
  ]),

  section("Reading: Famous firsts", [
    ...listening("Listen and read. 🎧", "Famous firsts\n\n1876 — the telephone. Alexander Graham Bell invented the telephone and made the first phone call. His first words were: “Mr. Watson, come here — I want to see you.”\n\n1903 — the first flight. The Wright brothers, Orville and Wilbur, built a plane in the USA. It flew for only 12 seconds — but it was a world record, and it changed the world.\n\n1961 — the first person in space. On 12 April, Yuri Gagarin became the first person to fly into space. His spaceship, Vostok 1, took off from Baikonur, in Kazakhstan. He said “Poyekhali!” — “Let's go!” He flew around the Earth, and after 108 minutes he landed in a field. Overnight, he became the most famous man in the world.\n\n1969 — people on the Moon. Neil Armstrong and Buzz Aldrin walked on the Moon. Armstrong was the first.\n\n1992 — the first text message. Neil Papworth sent it from a computer to a phone. It said: “Merry Christmas.”\n\n▶ 2005 — the first YouTube video. Jawed Karim, one of the founders of YouTube, uploaded “Me at the zoo”. It's 19 seconds long — about elephants!"),
    tip("Read the timeline one fact at a time. Ask: *When did it happen? Who did it?* The student finds all the irregular verbs."),
    quiz(
      "Read the timeline. Choose.",
      [
        { q: "Who invented the telephone?", options: ["*Alexander Graham Bell", "the Wright brothers", "Neil Papworth"] },
        { q: "How long was the first airplane flight?", options: ["*12 seconds", "12 minutes", "2 hours"] },
        { q: "Where did Gagarin's rocket take off?", options: ["*at Baikonur, Kazakhstan", "in Moscow", "in the USA"] },
        { q: "What did the first text message say?", options: ["*Merry Christmas", "Hello, world", "Come here"] },
        { q: "Who uploaded the first YouTube video?", options: ["*Jawed Karim", "Steve Jobs", "Neil Armstrong"] },
      ],
      {
        read: [
          "## 🏆 Famous firsts",
          "**📞 1876 — the telephone.** Alexander Graham Bell invented the telephone and made the first phone call. His first words were: *“Mr. Watson, come here — I want to see you.”*",
          "**✈️ 1903 — the first flight.** The Wright brothers, Orville and Wilbur, built a plane in the USA. It flew for only 12 seconds — but it was a world record, and it changed the world.",
          "**🚀 1961 — the first person in space.** On 12 April, Yuri Gagarin became the first person to fly into space. His spaceship, Vostok 1, took off from Baikonur, in Kazakhstan. He said “Poyekhali!” — “Let's go!” He flew around the Earth, and after 108 minutes he landed in a field. Overnight, he became the most famous man in the world.",
          "**🌕 1969 — people on the Moon.** Neil Armstrong and Buzz Aldrin walked on the Moon. Armstrong was the first.",
          "**💬 1992 — the first text message.** Neil Papworth sent it from a computer to a phone. It said: *“Merry Christmas.”*",
          "**▶️ 2005 — the first YouTube video.** Jawed Karim, one of the founders of YouTube, uploaded “Me at the zoo”. It's 19 seconds long — about elephants! 🐘",
        ].join("\n\n"),
      },
    ),
    trueFalse("Read again. True or false?", [
      ["The Wright brothers built their plane in the UK.", false],
      ["Gagarin's flight took 108 minutes.", true],
      ["Buzz Aldrin was the first person on the Moon.", false],
      ["The first YouTube video is about elephants.", true],
      ["Neil Papworth sent the first text message from a phone.", false],
      ["Bell's first words on the phone were to Mr. Watson.", true],
    ]),
    text("Talk about the reading.", "- Which “first” on the timeline do you want to see with your own eyes? Why?\n- Which one surprised you? (12 seconds! “Merry Christmas”!) 😮\n- Gagarin's rocket took off from Kazakhstan. Do you want to see a rocket launch at Baikonur? Why / why not? 🚀"),
    suggested("**Sample answers:**\n- *Gagarin's rocket — I love space! / The first flight — 12 seconds, it's so funny.*\n- *That the first flight was only 12 seconds! / That the first text message was “Merry Christmas”.*\n- *Yes! I want to see a rocket take off one day.*\n\n**Ask more:** *What famous “first” do you want to see in your life? (the first person on Mars?)*"),
  ]),

  section("Grammar: Irregular verbs", [
    quiz("Notice the rule 🔍 Look at the timeline: “Bell made… It flew… He said…” Which is true?", [
      { q: "made, flew, said are…", options: ["*irregular — no -ed, we learn them", "regular — with -ed", "present forms"] },
      { q: "“Bell invented… Papworth sent…” — which verb is regular (-ed)?", options: ["*invented", "sent", "flew"] },
    ]),
    table("irregular"),
    match("Match: verb → past.", [
      ["fly", "flew"],
      ["build", "built"],
      ["send", "sent"],
      ["become", "became"],
      ["think", "thought"],
      ["find", "found"],
      ["take", "took"],
      ["teach", "taught"],
    ]),
    gaps("Write the past.", "1. go → [went]\n2. see → [saw]\n3. take → [took]\n4. buy → [bought]\n5. come → [came]\n6. say → [said]\n7. make → [made]\n8. get → [got]"),
    drag(
      "Complete the story.",
      "In 1961, Yuri Gagarin [flew] into space. His rocket [took] off from Baikonur. After the flight, he [became] very famous. He [went] to many countries and [met] a lot of people. Newspapers all over the world [wrote] about him, and he [gave] a lot of interviews. He [said] the Earth was beautiful and blue. 🌍",
      ["flied", "taked", "goed", "sayed"],
    ),
  ]),

  section("Grammar: Who invented it?", [
    table("subject-q"),
    choose(
      "Choose.",
      "1. Who [*invented/did invent/invent] the telephone?\n2. What [*happened/did happen/happen] in 1969?\n3. What did Bell [*invent/invented/invents]?\n4. Who [*sent/did send/send] the first text message?\n5. Who [*did Bell call/called Bell/Bell called]? — Mr. Watson.\n6. Who [*walked/did walk/walk] on the Moon first?\n7. What [*did the Wright brothers build/built the Wright brothers/the Wright brothers built]?\n8. Who [*uploaded/did upload/upload] “Me at the zoo”?",
    ),
    order("Make questions.", ["Who flew into space first?", "What did the Wright brothers build?", "Who uploaded the first YouTube video?", "What happened in 1961?", "Who did Gagarin meet?"]),
    quiz("Choose the right question for the answer.", [
      { q: "— Bell did.", options: ["*Who made the first phone call?", "Who did Bell call?", "What did Bell make?"] },
      { q: "— Mr. Watson.", options: ["*Who did Bell call?", "Who called Mr. Watson?", "What happened?"] },
      { q: "— The Wright brothers.", options: ["*Who built the first plane?", "What did the Wright brothers build?", "Who did build the plane?"] },
      { q: "— “Merry Christmas.”", options: ["*What did the first text message say?", "Who sent the first message?", "What happened in 1992?"] },
    ]),
  ]),

  section("Say it right: bought, thought", [
    box("🗣️ Say it right", "These past forms rhyme — they have the same long sound **/ɔː/** (like in *door*):\n\n**bought · thought · brought · taught · caught · fought**\n\nThe letters **-ought / -aught** are silent “gh”: *thought* = /θɔːt/"),
    ...listening("Listen and repeat. 🎧", "bought, thought, brought, taught, caught.\n\nI bought a new phone.\n\nShe taught me to swim.\n\nI thought it was easy.\n\nHe caught the last bus."),
    sort("Same sound /ɔː/ or not? Sort. 🗣️", {
      "/ɔː/ like door": ["bought", "thought", "taught", "caught", "brought"],
      "different sound": ["flew", "said", "made", "found", "wrote"],
    }),
  ]),

  section("Video: The first person in space", [
    video("Watch a 4-minute story of Yuri Gagarin's life. Find 3 new facts that aren't on the timeline.", "TYXeSo_F-xk"),
    text("Talk about the video.", "- What was Gagarin's job before he flew into space?\n- How did he come back to the Earth?\n- What happened to his life after the flight?\n- Gagarin was 27, and nobody flew before him. Do you want to fly into space? Why / why not? 🚀"),
    suggested("**Answers (the facts of his life — check with the video):**\n- *He was a pilot in the air force (as a teenager he worked in a factory and learned to fly at a flying club).*\n- *His spaceship came down, and he jumped out and landed with a parachute in a field.*\n- *He became famous all over the world — he traveled to many countries and met a lot of people.*\n\n**Sample opinion:** *No, I don't — it's too dangerous! / Yes! I want to see the Earth from space.*"),
  ]),

  section("Let's talk: Quiz show", [
    text(
      "Quiz show: famous firsts 🎤",
      "Make 3 questions about the timeline for your teacher: *Who…? What…? When…?*\n\n*Who flew for 12 seconds? What did Papworth send?*\n\nThen your teacher asks you. Who gets more points? 🏆",
    ),
    suggested("**Sample questions:** *Who flew for 12 seconds? (the Wright brothers) — What did Papworth send? (the first text message) — When did Gagarin fly into space? (in 1961) — Who made the first phone call? (Bell)*\n\n**Your questions for the student:** *Who walked on the Moon first? What did people upload in 2005? When did the first plane fly?*"),
    text("Talk to your teacher.", "- What invention do you want to have in the future? (a robot for homework? a flying car?) 🤖\n- What “first” do you remember in your life? (first phone, first trip, first concert…)\n- What do you want to be the first in your family to do? 🥇"),
    suggested("**Sample answers:**\n- *A robot for homework! / A flying car — no traffic!* 🤖\n- *My first phone — I was 10. / My first concert.*\n- *I want to be the first in my family to study abroad.* 🥇"),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "fly → …", options: ["*flew", "flied", "flown"] },
      { q: "Who ___ the airplane?", options: ["*built", "did build", "build"] },
      { q: "bought = /bɔːt/ — it rhymes with…", options: ["*thought", "out", "boat"] },
      { q: "___ did Bell call? — Mr. Watson.", options: ["*Who", "What", "When"] },
    ]),
    box("Word of the day: OG", "**OG** 😎 = *original* — the first, the classic one (slang).\n\n*Gagarin is the OG astronaut!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- learn irregular past forms: *went, flew, made…*\n- ask *Who invented…? What happened in…?*\n- tell the story of a famous “first” 🏆\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps("Write the past.", "1. build → [built]\n2. send → [sent]\n3. become → [became]\n4. think → [thought]\n5. find → [found]\n6. fly → [flew]\n7. teach → [taught]\n8. write → [wrote]"),
      match("Match the questions and the answers.", [
        ["Who invented the telephone?", "Bell."],
        ["What did Papworth send?", "A text message."],
        ["Who walked on the Moon first?", "Armstrong."],
        ["What happened in 1903?", "The first flight."],
        ["Who flew into space in 1961?", "Gagarin."],
        ["What did Jawed Karim upload?", "“Me at the zoo”."],
      ]),
    ],
    "Homework: Vocabulary and grammar",
  ),
  homework(
    [
      video("Watch: the Past Simple of irregular verbs.", "rVrrpC2xqI0"),
      choose("Choose.", "1. Who [*made/did make/make] the first call?\n2. What did they [*build/built/builded]?\n3. She [*took/taked/take] a lot of photos.\n4. We [*bought/buyed/boughted] new phones.\n5. Who [*did you see/saw you/you saw] at the party?\n6. He [*thought/thinked/think] it was a good idea."),
    ],
    "Homework: Grammar video",
  ),
  homework(
    [
      ...listening(
        "Listen to a short podcast about Valentina Tereshkova.",
        "**Host:** Today's famous first: Valentina Tereshkova. In 1963, she became the first woman in space. Before that, she worked in a factory, and she loved skydiving. 🪂 She flew for almost three days and went around the Earth 48 times! After the flight, she became a famous politician. Her call sign in space was “Chaika” — “Seagull”. 🐦",
      ),
      quiz("Listen and choose.", [
        { q: "When did Tereshkova fly into space?", options: ["*in 1963", "in 1961", "in 1969"] },
        { q: "What did she love before?", options: ["*skydiving", "football", "painting"] },
        { q: "How many times did she go around the Earth?", options: ["*48", "18", "4"] },
        { q: "What was her call sign in space?", options: ["*“Chaika” — Seagull", "“Poyekhali”", "“Vostok”"] },
      ]),
    ],
    "Homework: Listening",
  ),
  homework(
    [
      write("Write about a “first” in your life or a famous “first” you like: What happened? When? Who did it? (50+ words)", 50, {
        read: "*Example:* My first concert was in 2022. I went with my sister to see a K-pop band in Almaty. We bought the tickets online and waited for three hours! The show was amazing — we sang and danced all night. I lost my voice, but I didn't care. 😄",
      }),
      record("Record a 1-minute “famous first” story: tell about an invention or a person. Use irregular verbs.", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
