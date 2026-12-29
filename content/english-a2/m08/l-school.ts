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

// 8.2 School subjects — V: school subjects, school life (a timetable, a grade / a mark, a break, a uniform, pass / fail an exam).
// G: good at / bad at / interested in / afraid of / bored with + noun or verb-ing; review of have to / don't have to (8.1).
// S: "my school days", a perfect timetable. Main format: a school-knowledge quiz show (a question from every subject) + reading (school around the world).
// Facts checked: 7 × 8 = 56; a hexagon has 6 sides; Canberra is the capital of Australia; a spider has 8 legs; water boils at 100 °C (at sea level);
// H₂O = water; Gagarin — the first person in space (12 April 1961); Shakespeare wrote Romeo and Juliet; Leonardo da Vinci painted the Mona Lisa;
// Mercury is the closest planet to the Sun. Finland: children start school at 7. Japan: students clean their classrooms (o-soji).
// South Korea: during the English listening part of the Suneung exam, planes don't take off or land (about 35 minutes). Kazakhstan: school starts on 1 September.
export default lesson("a2-8.school", "School subjects", () => [
  section("Warm-up: Back to school quiz", [
    box("Today you will…", "- check your school knowledge 🧠\n- name the school subjects 📚\n- say *I'm good at… I'm interested in…*\n- talk about school around the world 🌍"),
    quiz("Back to school! How much do you remember? 🎓", [
      { q: "➗ Maths: 7 × 8 = ?", options: ["*56", "54", "48"] },
      { q: "📐 Maths: How many sides does a hexagon have?", options: ["*6", "5", "8"] },
      { q: "🌍 Geography: What's the capital of Australia?", options: ["*Canberra", "Sydney", "Melbourne"] },
      { q: "🧬 Biology: How many legs does a spider have?", options: ["*8", "6", "10"] },
      { q: "⚛️ Physics: Water boils at…", options: ["*100 °C", "90 °C", "200 °C"] },
      { q: "🧪 Chemistry: What is H₂O?", options: ["*water", "salt", "air"] },
      { q: "🏛️ History: Who was the first person in space?", options: ["*Yuri Gagarin", "Neil Armstrong", "Elon Musk"] },
      { q: "📖 Literature: Who wrote Romeo and Juliet?", options: ["*William Shakespeare", "Charles Dickens", "Mark Twain"] },
      { q: "🎨 Art: Who painted the Mona Lisa?", options: ["*Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh"] },
      { q: "🔭 Science: Which planet is the closest to the Sun?", options: ["*Mercury", "Venus", "Mars"] },
    ]),
    tip("Play it like a TV quiz: read each question aloud, the student answers before you show the options. Count the points: 8–10 = top student 🏆. Ask: *Which question was the easiest? Which subject was it?*"),
    text("Talk to your teacher.", "- What was your favorite subject at school? Why? 📚\n- Which subject was the most difficult for you? 😩"),
    suggested("**Sample answers:**\n- *History — the teacher told great stories.* 📚\n- *Maths — I never understood it!* 😩"),
  ]),

  section("Vocabulary: School subjects", [
    words("School subjects", [
      ["maths 🇬🇧 / math 🇺🇸", "➗📐 numbers, shapes"],
      ["physics — chemistry — biology", "⚛️ energy, light — 🧪 substances — 🧬 living things"],
      ["geography", "🌍 countries, mountains, rivers, the weather"],
      ["history", "🏛️ the past"],
      ["literature", "📖 books, poems, writers"],
      ["a foreign language", "🗣️ English, Chinese, German…"],
      ["art — music", "🎨 — 🎵"],
      ["PE (physical education)", "⚽ sport at school"],
      ["IT / computer science", "💻 computers, coding"],
      ["a timetable 🇬🇧 / a schedule 🇺🇸", "🗓️ which lessons are when"],
      ["a grade 🇺🇸 / a mark 🇬🇧", "5️⃣ / A+ — what you get for your work"],
      ["pass — fail an exam", "✅ get a good result — ❌ get a bad result"],
    ]),
    sort("Which subject is it? Sort. 📚", {
      "⚛️ physics": ["energy", "electricity", "light"],
      "🧬 biology": ["cells", "plants", "the human body"],
      "🌍 geography": ["maps", "rivers", "climate"],
      "🏛️ history": ["kings and queens", "wars", "ancient Egypt"],
    }),
    match("Match the subjects and what you do.", [
      ["maths", "You solve problems with numbers."],
      ["chemistry", "You do experiments with substances."],
      ["literature", "You read and discuss books and poems."],
      ["PE", "You run, jump and play games."],
      ["IT", "You learn to code and use computers."],
      ["a foreign language", "You learn words and grammar to speak to people from other countries."],
    ]),
    gaps(
      "Complete.",
      "1. I got an A in my maths test — the best [grade/mark] in the class! 🏆\n2. Look at the [timetable/schedule] — what's our first lesson on Monday?\n3. In [chemistry], we mixed two liquids and they changed color. 🧪\n4. I studied all night, so I [passed] the exam. ✅\n5. In [geography], we learned about the rivers of Kazakhstan. 🌍\n6. My favorite lesson was [PE] — we played basketball every Friday. 🏀",
    ),
    text("Use the new words. 🗣️", "- Which do you prefer: **art** or **music**? Why? 🎨🎵\n- Which **foreign language** do you want to learn after English?\n- What's your **timetable** like on Monday? Is it a hard day?\n- Do you like **PE**? What do you do in PE lessons?"),
    suggested("**Sample answers:**\n- *Art — I love drawing.*\n- *Korean / Spanish / Chinese.*\n- *On Monday I have maths, literature, PE and English — it's a long day!*\n- *Yes! We play basketball and run.*"),
  ]),

  section("Grammar: good at, interested in", [
    quiz("Notice the rule 🔍 Look: “I'm good at drawing. She's interested in history.” Which is true?", [
      { q: "After good at, interested in… we use…", options: ["*a noun or verb-ing", "to + verb", "will + verb"] },
      { q: "Which is right?", options: ["*I'm good at singing.", "I'm good at sing.", "I'm good in singing."] },
    ]),
    table("good-at"),
    choose(
      "Choose.",
      "1. I'm really good [*at/in/on] maths.\n2. My brother is interested [*in/at/on] robots. 🤖\n3. Are you afraid [*of/from/at] exams?\n4. She's bad at [*drawing/draw/drew]. 🎨\n5. I'm bored [*with/at/on] this book.\n6. We're interested in [*learning/learn/learned] Japanese.\n7. Daniyar was good at [*playing/to play/played] chess at school. ♟️\n8. What are you good [*at/on/in]?",
    ),
    gaps(
      "Complete with the right preposition and the -ing form.",
      "1. I'm good [at cooking] (cook). 🍳\n2. Aigerim is interested [in becoming] (become) a doctor. 🩺\n3. My dad is bad [at remembering] (remember) names. 😅\n4. Are you afraid [of speaking] (speak) in English?\n5. He's bored [with doing] (do) the same thing every day.\n6. They're good [at solving] (solve) problems.",
    ),
    choose(
      "Remember 8.1? Choose the right form.",
      "1. At my school, we [*have to/don't have to/has to] wear a uniform — a white shirt and a dark skirt or trousers. 👔\n2. On Saturday, students [*don't have to/have to/doesn't have to] go to school. 🎉\n3. You [*have to/don't have to/has to] pass this exam to go to university.\n4. In the library you [*have to/don't have to/has to] be quiet. 🤫\n5. It's an online course, so you [*don't have to/have to/doesn't have to] go anywhere. 💻\n6. Students [*have to/don't have to/has to] switch off their phones in exams. 📵",
    ),
  ]),

  section("Reading: School around the world", [
    picture("A chemistry class (USA, about 1900) 🧪", ["photos/sch-chemistry.jpg"], "How is it different from a chemistry class today?"),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Children in Finland start school at seven.", true],
        ["Students in Japan don't have to clean their classrooms.", false],
        ["In South Korea, planes stop for part of a big exam.", true],
        ["The Korean exam has a listening part in English.", true],
        ["In Kazakhstan, the school year starts on September 1st.", true],
        ["The writer thinks all schools are the same.", false],
      ],
      {
        read: [
          "## 🌍 School around the world",
          "**🇫🇮 Finland: start later, learn better?** In Finland, children don't have to go to school until they are seven. Before that, they play and learn at kindergarten. But Finnish students often do very well in international tests!",
          "**🇯🇵 Japan: everyone cleans.** In most Japanese schools there are no cleaners. After lunch, students clean their classrooms, the hallways and even the toilets. Teachers say it teaches them to be responsible.",
          "**🇰🇷 South Korea: the quietest day of the year.** Once a year, high school students take a very important exam, the Suneung. It's so important that during the English listening part, planes don't take off or land at all — so the students can hear every word! ✈️🔇",
          "**🇰🇿 Kazakhstan: the first bell.** In Kazakhstan, the school year starts on September 1st. On this day, first-graders bring flowers to their teachers and an older student rings the “first bell” 🔔.",
          "Schools are very different around the world — but everywhere, students are happy when the last bell rings! 😄",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Who cleans the classrooms in Japan?", options: ["*the students", "the teachers", "cleaners"] },
      { q: "Why don't planes fly during the Suneung?", options: ["*so students can hear the listening part", "because it's a holiday", "because of the weather"] },
      { q: "What do first-graders in Kazakhstan bring on September 1st?", options: ["*flowers", "cakes", "books"] },
      { q: "Finnish children start school at the age of…", options: ["*seven", "five", "six"] },
    ]),
    text("Talk about the article.", "- Which school rule is the most surprising for you? Why?\n- Do you want to clean your classroom like students in Japan? Why / why not? 🧹\n- What's special about schools in Kazakhstan? Tell a foreign student."),
    suggested("**Sample answers:**\n- *Planes stop for an exam in Korea — amazing!* ✈️\n- *Yes — it teaches you to be responsible. / No — I don't have time!*\n- *On September 1st we bring flowers, and an older student rings the first bell. We have to wear a uniform.*"),
  ]),

  section("Listening: My school days", [
    ...listening(
      "Listen. Mia and Arman talk about their school days.",
      "**Mia:** Arman, what was your favorite subject at school?\n\n**Arman:** Definitely PE! I was good at running, and I was in the school football team. ⚽ But I was really bad at chemistry.\n\n**Mia:** Why?\n\n**Arman:** I was afraid of the experiments! Once I mixed the wrong liquids and there was a lot of smoke. The teacher wasn't happy. 😅\n\n**Mia:** Oh no! For me it was the opposite — I loved chemistry. And I was interested in history. I read history books for fun.\n\n**Arman:** For fun? Wow. Did you have to wear a uniform?\n\n**Mia:** Yes, a dark blue jacket. I hated it! And you?\n\n**Arman:** We didn't have to wear a uniform, but we had to wear a white shirt on Mondays.\n\n**Mia:** And what about grades? Were you a good student?\n\n**Arman:** My grades were OK. But I passed all my exams — even chemistry!\n\n**Mia:** Well done! 😄",
    ),
    quiz("Listen and choose.", [
      { q: "Arman's favorite subject was…", options: ["*PE", "chemistry", "history"] },
      { q: "Why was Arman bad at chemistry?", options: ["*He was afraid of the experiments.", "The teacher was bad.", "He didn't like the books."] },
      { q: "Mia was interested in…", options: ["*history", "football", "art"] },
      { q: "On Mondays, Arman had to wear…", options: ["*a white shirt", "a uniform", "a blue jacket"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Arman was in the school football team.", true],
      ["Mia didn't like chemistry.", false],
      ["Mia loved her uniform.", false],
      ["Arman passed all his exams.", true],
      ["Mia read history books for fun.", true],
    ]),
    text("Talk about the listening.", "- What was Arman good and bad at? Why didn't he like chemistry?\n- What did Mia have to wear?\n- What was your school like? Did you have a uniform?"),
    suggested("**Answers:** *Good at PE, bad at chemistry — he was afraid of the experiments (he made a lot of smoke). A dark blue jacket.*\n\n**Sample opinion:** *Yes, a uniform — white shirt and black trousers.*"),
  ]),

  section("Let's talk: The perfect school", [
    text(
      "Design the perfect timetable! 🗓️",
      "You are the head teacher. Make a timetable for one day: 5 lessons.\n\n- Which subjects are important? Which are not?\n- Do you want any new subjects? (cooking? money? social media? 😄)\n- Do students have to wear a uniform? Do they have to do homework?\n\nPresent it to your teacher: *First, students have… They don't have to… because…*",
    ),
    suggested("**Sample timetable:** *First, students have English. Then they have maths. After that, they have cooking — it's useful for life! Then PE, and last, money skills.* 🗓️\n\n**Sample rules:** *Students don't have to wear a uniform. They have to do homework, but only 30 minutes a day.*\n\n**Your questions:** *Why is cooking important? Do they have to do exams?*"),
    text(
      "Talk to your teacher.",
      "- What are you good at? What are you bad at? 🤔\n- What are you interested in now — that you weren't interested in at school?\n- Were you afraid of any teacher or subject? 😨\n- Which subject is the most useful in real life? Why?",
    ),
    suggested("**Sample answers:**\n- *I'm good at languages. I'm bad at physics.* 🤔\n- *I'm interested in history now — at school I wasn't.*\n- *Yes — I was afraid of my chemistry teacher!* 😨\n- *Maths — you need it for money.*"),
    tip("*If you have time:* make your own 5-question quiz from different subjects for the student — or the student makes one for you! Use the warm-up quiz as an example."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "🧬 Living things — this subject is…", options: ["*biology", "chemistry", "physics"] },
      { q: "I'm good ___ maths.", options: ["*at", "in", "on"] },
      { q: "She's interested in ___ a new language.", options: ["*learning", "learn", "to learn"] },
      { q: "A+ or 5 for your work =", options: ["*a grade", "a timetable", "a subject"] },
    ]),
    box("Word of the day: a nerd 🤓", "**a nerd** = a person who is very interested in one subject (computers, science, comics…). Today it's often a friendly word!\n\n*I'm a total history nerd — I love old maps!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- check your school knowledge 🧠\n- name the school subjects 📚\n- say *I'm good at… I'm interested in…*\n- talk about school around the world 🌍\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Write the subject.",
        "1. ➗📐 numbers and shapes → [maths/math]\n2. 🧪 experiments with substances → [chemistry]\n3. 🏛️ the past → [history]\n4. 🌍 countries and maps → [geography]\n5. ⚽ sport at school → [PE/physical education]\n6. 💻 computers and coding → [IT/computer science]",
      ),
      video("Watch the video: school subjects in English.", "2G85e-xBPX4"),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      choose(
        "Choose.",
        "1. I'm not very good [*at/in/on] sports.\n2. Are you interested [*in/on/at] science?\n3. My sister is afraid [*of/at/from] dogs. 🐕\n4. He's good at [*making/make/made] videos. 🎥\n5. We're bored [*with/of at/on] this game.\n6. I'm interested in [*visiting/visit/visited] Japan. 🇯🇵",
      ),
      order("Make sentences.", [
        "I am good at playing chess.",
        "She is interested in learning Korean.",
        "Are you afraid of speaking in public?",
        "We were bored with the same lessons.",
        "He was bad at drawing at school.",
      ]),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      write("Write about your school days (or your school now): your favorite and least favorite subjects, what you were good / bad at, your rules and your uniform. (60+ words)", 60, {
        read: "*Example:* At school, my favorite subject was geography. I was interested in maps and different countries 🌍, and I was good at remembering capitals. I was bad at maths and I was afraid of tests. We had to wear a uniform — a dark blue jacket. We didn't have to go to school on Saturdays. 🎉",
      }),
      record("Record your answer: What are you good at? What are you interested in? What do you want to learn next? (1 minute)", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
