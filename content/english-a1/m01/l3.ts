import {
  box,
  choose,
  gaps,
  homework,
  lesson,
  listening,
  match,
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

// 1.3 My profile — a skills lesson (no new grammar): profiles, jobs with a / an (as phrases), numbers 20–100, email.
export default lesson("a1-1.3", "My profile", () => [
  section("Warm-up: Profiles", [
    box("Today you will…", "- read short profiles\n- say your job or what you study\n- count from 20 to 100\n- make your own profile"),
    tip("Review: *Where are you from? Is your best friend from Kazakhstan?* Keep it light — the student can make up a username."),
    picture("Profiles everywhere", ["photos/warm-profile.jpg"], "A profile in an app: a photo, a name, a username…"),
    quiz("Guess the app! 📱", [
      { q: "📸 Photos, stories and reels", options: ["*Instagram", "LinkedIn", "Duolingo"] },
      { q: "🎵 Short videos and dances", options: ["*TikTok", "Gmail", "Zoom"] },
      { q: "▶️ Long videos and vlogs", options: ["*YouTube", "WhatsApp", "Discord"] },
      { q: "🦉 English lessons with a green owl", options: ["*Duolingo", "Spotify", "Netflix"] },
      { q: "💼 Profiles for jobs and work", options: ["*LinkedIn", "TikTok", "Snapchat"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Do you have a profile? Where — in a game 🎮, in a school app 🏫 or on social media 📱?\n- What is a cool username? Make one up! 😎",
    ),
    suggested("**Sample answers:**\n- *Yes, I do. I have a profile in a game and on Instagram.* 📱\n- *A cool username: dark_wolf_07, aigerim.art, leo_gamer.* 😎\n\n**Ask more:** *What's your username? Is it your real name?*"),
  ]),

  section("Vocabulary: Jobs", [
    words("Profiles and jobs", [
      ["profile", "📄 information about you in an app"],
      ["username", "🆔 your name in an app or a game", "My username is rocket_07."],
      ["bio", "✍️ a short text about you in a profile"],
      ["age", "🎂 how old you are", "Age: 16"],
      ["city", "🏙️ Almaty, London, Tokyo…"],
      ["a student", "🎓 you study at school or university", "I'm a student."],
      ["a teacher", "👩‍🏫", "She's a teacher."],
      ["a designer", "🎨 makes pictures, websites, clothes…"],
      ["a developer", "💻 makes apps and websites"],
      ["a doctor", "🩺"],
      ["a nurse", "🏥"],
      ["a driver", "🚕"],
      ["a blogger", "📱 makes videos or posts online"],
      ["an engineer", "⚙️"],
      ["an artist", "🖌️"],
    ]),
    match("Match the jobs and the places.", [
      ["a doctor", "a hospital 🏥"],
      ["a teacher", "a school 🏫"],
      ["a driver", "a taxi 🚕"],
      ["a developer", "a computer 💻"],
      ["a blogger", "YouTube and TikTok 📱"],
    ]),
    table("a-an"),
    choose("Choose the right word.", "1. I'm [*a/an/any] student.\n2. She's [a/*an/a lot] engineer.\n3. He's [*a/an/some] developer.\n4. Mia is [a/*an/some] artist.\n5. Leo is [*a/an/any] blogger."),
    sort("a or an? Sort.", {
      a: ["doctor", "nurse", "designer", "driver"],
      an: ["engineer", "artist", "actor", "app developer"],
    }),
    text("Use the new words. 🗣️", "- What's your mom's or dad's job?\n- Is a doctor's job easy or difficult? And a teacher's? 🩺\n- What's your dream job: an artist, an engineer, a driver…? Why?"),
    suggested("**Sample answers:**\n- *My mom is a doctor. My dad is an engineer.*\n- *A doctor's job is difficult. A teacher's job is difficult too!*\n- *An artist — I love drawing.*"),
  ]),

  section("Vocabulary: Numbers 20–100", [
    words("Numbers 20–100", [
      ["twenty", "20"],
      ["twenty-one", "21"],
      ["thirty", "30"],
      ["forty", "40"],
      ["fifty", "50"],
      ["sixty", "60"],
      ["seventy", "70"],
      ["eighty", "80"],
      ["ninety", "90"],
      ["one hundred", "100"],
    ]),
    match("Match the words and the numbers.", [
      ["thirteen", "13"],
      ["thirty", "30"],
      ["fifteen", "15"],
      ["fifty", "50"],
      ["forty-four", "44"],
      ["ninety-nine", "99"],
      ["sixty-two", "62"],
      ["one hundred", "100"],
    ]),
    gaps("Write the numbers.", "1. twenty-five → [25]\n2. seventy → [70]\n3. eighty-eight → [88]\n4. thirty-three → [33]"),
    tip("*Pronunciation tip:* thir**TEEN** — **THIR**ty, fif**TEEN** — **FIF**ty. Say a number, the student points to it: 13 or 30?"),
  ]),

  section("Reading: Three profiles", [
    ...listening("Listen and read. 🎧", "School App Aigerim Bekova Age: 16 · City: Astana Bio: I'm a student. My favorite subject is English!\n\nNova Games Rocket (Sofia Lima) Age: 19 · City: São Paulo, Brazil Bio: Gamer and streamer. GG!\n\nWorkHub Chen Wei Age: 32 · City: Shanghai, China Bio: I'm a designer. Apps and websites. Email: chen.wei@workhub.com"),
    quiz(
      "Read the profiles. Who is it?",
      [
        { q: "Who is a student?", options: ["*Aigerim", "Rocket", "Chen"] },
        { q: "Who is thirty-two?", options: ["Aigerim", "Rocket", "*Chen"] },
        { q: "Who is from Brazil?", options: ["Aigerim", "*Rocket", "Chen"] },
        { q: "Who is a designer?", options: ["Aigerim", "Rocket", "*Chen"] },
        { q: "Who is a gamer?", options: ["Aigerim", "*Rocket", "Chen"] },
      ],
      {
        read: [
          "## 🏫 SchoolApp\n**Aigerim Bekova**\nAge: 16 · City: Astana\nBio: *I'm a student. My favorite subject is English!* 📚",
          "## 🎮 Nova Games\n**Rocket** (Sofia Lima)\nAge: 19 · City: São Paulo, Brazil\nBio: *Gamer and streamer. GG!* 🚀",
          "## 💼 WorkHub\n**Chen Wei**\nAge: 32 · City: Shanghai, China\nBio: *I'm a designer. Apps and websites.* 🎨\nEmail: chen.wei@workhub.com",
        ].join("\n\n"),
      },
    ),
    trueFalse("Read again. True or false?", [
      ["Aigerim is from Almaty.", false],
      ["Rocket's real name is Sofia Lima.", true],
      ["Chen is from China.", true],
      ["Chen's email is chen@workhub.com.", false],
    ]),
    text("Talk to your teacher.", "- Which profile is cool? Why?\n- What is in a good bio?\n- Is your real name in your profile? Why / why not?\n- Is a profile picture important?"),
    suggested("**Sample answers:**\n- *Mia's profile is cool. Her photo is nice.*\n- *A good bio has your name, your city and your job or hobby.*\n- *No, it isn't. It's not safe. / Yes, it is. It's OK for school.*\n- *Yes, it is. People see it first!*"),
  ]),

  section("Video: Talking about jobs", [
    tip("Watch the video before the lesson. Pause after each person: *What's his / her job?* The student says the jobs they hear."),
    video("Watch the video. What jobs do the people have?", "qHWtJtRSYjc"),
    write("Write 3 jobs from the video.", null),
    text("Talk to your teacher.", "- Which job is interesting?\n- Which job is difficult?\n- What's your job? Or what is your dream job? ✨"),
    suggested("**Sample answers:**\n- *A designer is an interesting job.*\n- *A doctor is a difficult job. / An engineer is difficult.*\n- *I'm a student. My dream job is a game developer!* ✨\n\n**Ask more:** *Is a teacher's job easy? Is a blogger a real job?*"),
  ]),

  section("Speaking: Emails", [
    table("email"),
    gaps("Read and write the email addresses.", "1. leo at mail dot com → [leo@mail.com]\n2. mia underscore art at nova dot com → [mia_art@nova.com]\n3. aigerim dot b at school dot kz → [aigerim.b@school.kz]"),
    text("Dictation! 🎤", "Your teacher says 3 email addresses. Write them.\n\nThen say your email address (or a made-up one) — your teacher writes it."),
    suggested("**Say 3 addresses (slowly):**\n- *aigerim dot b at gmail dot com* → aigerim.b@gmail.com\n- *leo underscore 22 at mail dot ru* → leo_22@mail.ru\n- *info at linguaroom dot app* → info@linguaroom.app\n\n**Useful words:** *at = @, dot = ., underscore = _, dash = -*\n\n**Sample student answer:** *My email is daniyar dot k at gmail dot com.*"),
    tip("Dictate made-up emails: *tom dot hill at mail dot com, sara underscore 15 at school dot kz…*"),
  ]),

  section("Let's talk: My profile", [
    text(
      "Make your profile and tell your teacher about it.",
      "**Name:** …\n\n**Username:** …\n\n**Age:** …\n\n**City:** …\n\n**I'm a…** (student / designer / …)\n\n**Bio:** …\n\n*Hi! I'm… My username is… I'm a… I'm from…*",
    ),
    suggested("**Sample answer:** *Hi! I'm Aigerim. My username is aigerim.art. I'm sixteen. I'm from Astana. I'm a student. My bio: \"I love art and music 🎨\".*\n\n**Ask more:** *How do you spell your username? Is your city big?*"),
    text("Now tell your teacher about a friend or a famous person.", "*This is… He's / She's… He's / She's from… He's / She's a…*"),
    suggested("**Sample answers:**\n- *This is Aliya. She's my friend. She's seventeen. She's from Almaty. She's a student.*\n- *This is Messi. He's from Argentina. He's a football player.*\n\n**Ask more:** *How old is he? Is she your best friend?*"),
    tip("The student can make up a profile. *If you have time:* the student asks about the teacher's profile: *What's your username? Where are you from?*"),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "She's ___ engineer.", options: ["*an", "a", "—"] },
      { q: "50 = ?", options: ["*fifty", "fifteen", "five"] },
      { q: "@ = ?", options: ["*at", "dot", "and"] },
      { q: "A ___ makes apps and websites.", options: ["*developer", "doctor", "driver"] },
    ]),
    box("Word of the day: no cap", "**no cap** = really, it's true! 🧢❌\n\n*This game is the best, no cap.*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet):\n\n- read short profiles\n- say your job or what you study\n- count from 20 to 100\n- make your own profile\n\nWhich new word from today do you want to use this week? 🗣️"),
  ]),

  homework(
    [
      gaps("Write the numbers in words.", "1. 30 → [thirty]\n2. 14 → [fourteen]\n3. 45 → [forty-five]\n4. 100 → [one hundred/a hundred]\n5. 18 → [eighteen]"),
      choose("Choose the right word.", "1. He's [*a/an/any] nurse.\n2. I'm [a/*an/some] artist.\n3. She's [*a/an/some] blogger.\n4. Daniyar is [a/*an/a lot] engineer."),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      trueFalse(
        "Read Leo's profile. True or false?",
        [
          ["Leo is twenty.", true],
          ["He's from Brazil.", true],
          ["He's a student.", false],
          ["His email is leo_photo@mail.com.", true],
        ],
        { read: "## 📷 PhotoGram\n**Leo Costa**\nAge: 20 · City: Rio, Brazil\nBio: *I'm a blogger. Photos of my city!* 🏖️\nEmail: leo_photo@mail.com" },
      ),
      ...listening(
        "Listen. What are their jobs?",
        "**Anna:** Hi, I'm Anna. I'm a nurse. I'm from London.\n\n**Tom:** Hello! I'm Tom. I'm a developer. My email is tom dot dev at mail dot com.\n\n**Dina:** Hi! I'm Dina. I'm from Astana. I'm a student — and a blogger! 📱",
      ),
      match("Listen and match.", [
        ["Anna", "a nurse"],
        ["Tom", "a developer"],
        ["Dina", "a student and a blogger"],
      ]),
    ],
    "Homework: Reading and listening",
  ),
  homework(
    [
      write("Write your profile: name, age, city, job and a short bio. (25+ words)", 25, {
        read: "*Example:* My name is Daniyar. My username is dan_99. I'm seventeen. I'm from Astana. I'm a student. Bio: Gamer, football fan and English learner! ⚽",
      }),
      record("Record your answer: tell us about a friend — name, age, city, job.", 90),
    ],
    "Homework: Writing and speaking",
  ),
]);
