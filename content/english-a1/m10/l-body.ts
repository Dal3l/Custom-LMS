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

// 10.4 My body — V: the body and the face, foot → feet, tooth → teeth; What's wrong? My … hurts. I have a headache. G: review — imperatives
// (Touch your toes!), Present Continuous (She's raising her arms). S: "Teacher says" game, a doctor role play. Main format: body facts quiz + a workout listening.
// Facts checked: an adult has 206 bones, a baby has about 300 (some grow together); there are 26 bones in each foot (52 of 206 — about a quarter);
// about 100,000 hairs on the head; the heart beats about 100,000 times a day.
export default lesson("a1-10.body", "My body", () => [
  section("Warm-up: Body facts", [
    box("Today you will…", "- name the parts of the body 💪\n- say what hurts: *My head hurts. I have a headache.* 🤕\n- follow a workout: *Touch your toes!* 🧘"),
    picture("Look and answer. What are the people doing?", ["photos/body-yoga.jpg"], "Yoga in the park 🧘 They're raising their arms. They're standing on one leg…"),
    quiz("Body facts. Guess! 🤔", [
      { q: "How many bones does an adult have?", options: ["*206", "106", "506"] },
      { q: "A baby has… bones.", options: ["*more — about 300", "the same — 206", "only 100"] },
      { q: "About a quarter of your bones are in your…", options: ["*feet", "head", "arms"] },
      { q: "How many hairs are there on your head?", options: ["*about 100,000", "about 1,000", "about 10 million"] },
    ]),
    tip("Let the student guess, then check. Explain: a baby has about 300 bones — some grow together later. Every foot has 26 bones! Ask: *Which fact is the most surprising?*"),
  ]),

  section("Vocabulary: My body", [
    words("The body", [
      ["the head — the face", "🙂"],
      ["an eye — an ear", "👁️ — 👂"],
      ["a nose — a mouth", "👃 — 👄"],
      ["a tooth — teeth", "🦷 one — many"],
      ["hair", "💇 (no -s!)", "She has long hair."],
      ["the neck — the shoulders", "🧣 — 🤷"],
      ["an arm — a hand", "💪 — ✋"],
      ["a finger — a thumb", "☝️ — 👍"],
      ["the back — the stomach", "🔙 — 🍽️ (the tummy)"],
      ["a leg — a knee", "🦵 — the middle of the leg"],
      ["a foot — feet", "🦶 one — two"],
      ["a toe", "the “fingers” on your foot 🦶"],
    ]),
    match("Match the emojis and the words.", [
      ["👁️", "an eye"],
      ["👂", "an ear"],
      ["👃", "a nose"],
      ["🦷", "a tooth"],
      ["✋", "a hand"],
      ["🦶", "a foot"],
    ]),
    sort("Sort the words. 🙂 or 💪?", {
      "🙂 the face and the head": ["an eye", "a nose", "a mouth", "an ear", "teeth", "hair"],
      "💪 the body": ["an arm", "a knee", "a toe", "the back", "a shoulder", "a finger"],
    }),
    gaps(
      "Complete.",
      "1. I see with my [eyes]. 👁️\n2. I hear with my [ears]. 👂\n3. I walk with my [feet/legs]. 🚶\n4. I eat with my [mouth]. 🍔\n5. I have ten [fingers] and ten [toes]. 🖐️🦶\n6. I brush my [teeth] every day. 🪥",
    ),
    text("Use the new words. 🗣️", "- Play \"Simon says\": your teacher says *Touch your nose!* — you do it. Then you're Simon! 👆\n- Describe an animal: *It has big ears and a long nose…* Your teacher guesses.\n- How many teeth does a person have, do you think? 🦷"),
    suggested("**Sample answers:**\n- *Simon says: touch your ear! Simon says: show me your thumb!*\n- *It has big ears, a long nose and four big feet. — An elephant!* 🐘\n- *32!*"),
  ]),

  section("Grammar: foot → feet", [
    table("body-plurals"),
    choose(
      "Choose.",
      "1. I have two [*feet/foots/feets].\n2. Brush your [*teeth/tooths/teeths]!\n3. She has beautiful long [*hair/hairs/a hair].\n4. A cat has four [*legs/leg/legses].\n5. Touch [*your/you/yours] nose!\n6. Look at the baby — [*her/she/hers] hands are so small! 👶",
    ),
    gaps(
      "One or two?",
      "1. one hand → two [hands]\n2. one foot → two [feet]\n3. one tooth → two [teeth]\n4. one knee → two [knees]\n5. one eye → two [eyes]\n6. one shoulder → two [shoulders]",
    ),
  ]),

  section("Listening: Morning workout", [
    ...listening(
      "Listen. Coach Aliya is doing an online workout.",
      "**Aliya:** Good morning, everyone! It's eight o'clock — time for our workout! 💪 Stand up, please. First, raise your arms. Up, up, up! Good. Now touch your shoulders. One, two, three! Next — turn your head left… and right. Slowly! Now stand on one leg. Your right leg! Can you stand for ten seconds? One… two… three… Great! Now touch your toes. Don't bend your knees! Is it hard? Yes, I know! 😅 Last one: put your hands on your stomach and breathe. In… and out. Well done! See you tomorrow at eight!",
    ),
    order(
      "Listen. Put the workout in order.",
      ["Raise your arms.\nTouch your shoulders.\nTurn your head left and right.\nStand on one leg.\nTouch your toes.\nPut your hands on your stomach and breathe."],
      "lines",
    ),
    trueFalse("Listen again. True or false?", [
      ["The workout is at 8 o'clock.", true],
      ["They turn their head fast.", false],
      ["They stand on their left leg.", false],
      ["They don't bend their knees.", true],
      ["The workout is every day.", true],
    ]),
    text("Do the workout! 🏃", "Stand up and do the workout with your teacher. Say what you're doing: *I'm raising my arms. I'm touching my toes…*"),
    suggested("**Do it together and say:** *I'm raising my arms. I'm touching my toes. I'm turning my head. I'm moving my shoulders. I'm standing on one leg!*\n\n**Ask:** *What are you doing now?* — *I'm touching my knees!*"),
    text("Talk about the listening.", "- What time is the workout? What do they do first? And last?\n- Is a morning workout a good idea for you? Why?\n- What exercise is easy for you? What's difficult?"),
    suggested("**Answers:**\n- *At eight o'clock. First they raise their arms. Last they put their hands on their stomach and breathe.*\n- *Yes — it gives energy. / No, I'm sleepy in the morning!*\n- *Raising my arms is easy. Touching my toes is difficult!*"),
  ]),

  section("Useful phrases: What's wrong?", [
    table("whats-wrong"),
    match("Match.", [
      ["🤕 My head hurts.", "I have a headache."],
      ["🦷 My tooth hurts.", "I have a toothache."],
      ["🤢 My stomach hurts.", "I have a stomachache."],
      ["😟 Are you OK?", "No, my back hurts."],
      ["🤒 I'm sick.", "Oh no! Feel better!"],
    ]),
    choose(
      "Choose the right word.",
      "1. My head [*hurts/hurt/hurting].\n2. My feet [*hurt/hurts/hurting].\n3. My eyes [*hurt/hurts/hurting] — I'm on my phone all day! 📱\n4. His back [*hurts/hurt/hurting].\n5. — What's [*wrong/bad/bad thing]? — My knee hurts.\n6. I have a [*headache/head hurts/headaches].",
    ),
    drag(
      "Complete the chat.",
      "— Hi! Are you [OK]? You're not at school today. 🏫\n— No. I have a [headache] and my stomach [hurts]. 🤒\n— Oh no! [Feel] better! Drink some [water] and go to bed.\n— Thanks! 😴",
      ["good", "head", "hurt", "Get"],
    ),
  ]),

  section("Let's talk: Teacher says", [
    text(
      "Game: Teacher says… 🎮",
      "Your teacher says: *“Teacher says: touch your nose!”* — do it!\n\nBut if your teacher says only *“Touch your nose!”* — don't move! 🙅\n\nThen change roles: you give the commands.",
    ),
    suggested("**Commands for you to say:** *Teacher says: touch your nose! — Teacher says: raise your arms! — Close your eyes! (don't move!) — Teacher says: touch your knee! — Teacher says: stand on one leg! — Open your mouth! (don't move!)*\n\n**Then the student gives commands to you.**"),
    text(
      "Draw a monster! 👾",
      "Draw a monster on the board. Don't show it to your teacher! Describe it: *It has three eyes. It has six legs and long blue hair…*\n\nYour teacher draws it. Compare the pictures! 😄",
    ),
    suggested("**Sample answer:** *My monster has a big head and three eyes. It has a small nose and a very big mouth. It has six legs and two arms. It has long blue hair!* 👾\n\n**Ask:** *How many eyes does it have? Does it have a tail?*"),
    text("Talk to your teacher.", "- Do you do sport or yoga? Where? When? 🧘\n- What do you do when you have a headache?\n- Is your back OK after a day at your computer? 💻"),
    suggested("**Sample answers:**\n- *Yes, I do yoga at home in the morning. / No, I don't.* 🧘\n- *I drink water and sleep. / I take a pill.*\n- *No, my back hurts!* 💻"),
    tip("*If you have time:* a doctor role play. The student is the patient: *My back hurts. I have a headache.* You are the doctor: *Drink some water. Don't sit at your computer all day!* Then change roles."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "one foot → two…", options: ["*feet", "foots", "feets"] },
      { q: "🦷 I have a…", options: ["*toothache", "headache", "stomachache"] },
      { q: "My legs ___ after the workout.", options: ["*hurt", "hurts", "hurting"] },
      { q: "We hear with our…", options: ["*ears", "eyes", "nose"] },
    ]),
    box("Word of the day: Break a leg!", "**Break a leg!** 🦵 = Good luck! (before a show, a concert or a test)\n\n*Your exam is tomorrow? Break a leg!* 🍀"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet):\n\n- name the parts of the body 💪\n- say what hurts: *My head hurts. I have a headache.* 🤕\n- follow a workout: *Touch your toes!* 🧘\n\nWhich new word from today do you want to use this week? 🗣️"),
  ]),

  homework(
    [
      gaps("Write the words.", "1. 👁️ an [eye]\n2. 👂 an [ear]\n3. 👃 a [nose]\n4. ✋ a [hand]\n5. 🦶🦶 two [feet]\n6. 🦷🦷 [teeth]"),
      sort("Sort. How many do you have? 🔢", {
        "1️⃣ one": ["a nose", "a mouth", "a head", "a neck"],
        "2️⃣ two": ["eyes", "ears", "hands", "knees"],
        "🔟 ten": ["fingers", "toes"],
      }),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      video("Watch the video: parts of the body in English.", "mc5Wq0offG0"),
      choose(
        "Choose.",
        "1. Touch your [*toes/toe/toe's] — both feet!\n2. My stomach [*hurts/hurt/hurting].\n3. I have a [*headache/head ache/ache head] today.\n4. — What's wrong? — My [*back/backs/backes] hurts.\n5. She's [*raising/raise/raises] her arms.\n6. Brush your [*teeth/tooth/tooths] before bed. 🪥",
      ),
    ],
    "Homework: Grammar and video",
  ),
  homework(
    [
      write("Write your own morning workout for a friend: 6 commands. (25+ words)", 25, {
        read: "*Example:* Stand up! Raise your arms and count to five. Touch your shoulders. Turn your head left and right. Stand on one leg — ten seconds! Touch your toes, but don't bend your knees. Well done! 💪",
      }),
      record("Record your answer: describe a monster — or a famous cartoon character. What does it have? (head, eyes, arms, legs, hair…)", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
