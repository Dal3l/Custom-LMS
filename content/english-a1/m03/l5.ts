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
  write,
} from "../../kit";

// 3.5 When's your birthday? — V: the months, seasons, ordinal numbers (first, second, third…), holidays. G: dates — on + date, in + month / year;
// When's…? It's on… (be only: Present Simple comes in module 5). S: a birthday calendar. Main format: holiday quiz + a party listening.
// Facts checked: Nauryz in Kazakhstan — public holiday 21–23 March (22 March is the main day); Valentine's Day — 14 February; Halloween — 31 October;
// US dates: month / day (5/6 = May 6), UK: day / month (5/6 = 5 June).
export default lesson("a1-3.5", "When's your birthday?", () => [
  section("Warm-up: Holidays", [
    box("Today you will…", "- say the months 📅\n- count: *first, second, third…* 🥇\n- say dates: *the fifth of May, May 5th*\n- ask *When's your birthday?* 🎂"),
    picture("Look and answer. What holidays are these?", ["photos/date-fireworks.jpg", "photos/date-nauryz.jpg", "photos/date-cake.jpg"], "🎆 New Year · 🌷 Nauryz · 🎂 a birthday"),
    quiz("When is it? Guess! 🤔", [
      { q: "🎆 New Year's Day", options: ["*January 1st", "December 1st", "March 1st"] },
      { q: "🌷 Nauryz in Kazakhstan", options: ["*March 22nd", "May 9th", "June 22nd"] },
      { q: "💘 Valentine's Day", options: ["*February 14th", "April 14th", "November 14th"] },
      { q: "🎃 Halloween", options: ["*October 31st", "September 30th", "December 31st"] },
    ]),
    text("Talk to your teacher.", "- What's your favorite holiday? Why? 🎉\n- What do you do on New Year's Eve?"),
    suggested("**Sample answers:**\n- *New Year! There are presents.* 🎉 / *Nauryz — it's spring.*\n- *I have dinner with my family and watch fireworks.*"),
    tip("Don't teach the rule yet — let the student guess and press “Check”. Point at the dates: *first, fourteenth, thirty-first* — today they learn to say them."),
  ]),

  section("Vocabulary: The months", [
    table("months"),
    order("Put the months in order.", ["January\nFebruary\nMarch\nApril\nMay\nJune\nJuly\nAugust\nSeptember\nOctober\nNovember\nDecember"], "lines"),
    gaps(
      "Which month is it?",
      "1. The month after January → [February]\n2. The month before June → [May]\n3. The last month of the year → [December]\n4. The month after September → [October]\n5. The first month of summer → [June]\n6. The month after July → [August]",
    ),
    sort("Sort the months. In Kazakhstan, when is it…? 🌍", {
      "❄️ winter": ["December", "January", "February"],
      "🌷 spring": ["March", "April", "May"],
      "☀️ summer": ["June", "July", "August"],
      "🍂 fall": ["September", "October", "November"],
    }),
    box("🇺🇸 vs 🇬🇧", "**fall** 🇺🇸 = **autumn** 🇬🇧\n\nMonths and days: always a **Capital** letter — *May*, not *may*."),
  ]),

  section("Vocabulary: First, second, third…", [
    table("ordinals"),
    match("Match.", [
      ["1st", "first"],
      ["2nd", "second"],
      ["3rd", "third"],
      ["5th", "fifth"],
      ["12th", "twelfth"],
      ["20th", "twentieth"],
    ]),
    gaps(
      "Write the words.",
      "1. 4th → [fourth]\n2. 8th → [eighth]\n3. 9th → [ninth]\n4. 10th → [tenth]\n5. 21st → [twenty-first/twenty first]\n6. 30th → [thirtieth]",
    ),
    box("🗣️ Say it right: th", "**-th** /θ/: put your tongue between your teeth 👅 — *fourth, fifth, sixth*.\n\nNot /s/ (*fours*) and not /f/ (*fourf*)."),
    tip("Count around the room: *first, second, third…* Then the student says the floor of their home, their place in the family (*I'm the second child*), the day of the month today."),
  ]),

  section("Grammar: Dates", [
    table("dates"),
    choose(
      "Choose the right word.",
      "1. My birthday is [*on/in/at] May 5th.\n2. Nauryz is [*in/on/at] March.\n3. Christmas is [*on/in/at] December 25th.\n4. It's cold [*in/on/at] January.\n5. The concert is [*on/in/at] the 3rd of June.\n6. My sister was born [*in/on/at] 2015.",
    ),
    quiz("Read and choose. 📅", [
      { q: "🇬🇧 10/02 =", options: ["*the tenth of February", "October second", "the second of October"] },
      { q: "🇺🇸 10/02 =", options: ["*October second", "the tenth of February", "February tenth"] },
      { q: "When's your birthday?", options: ["*It's on April 9th.", "It's in April 9th.", "It's at April 9th."] },
      { q: "2026 =", options: ["*twenty twenty-six", "two zero two six", "twenty hundred twenty-six"] },
    ]),
    drag(
      "Complete the chat.",
      "— [When's] your birthday? 🎂\n— It's [on] the [twelfth] of March. And yours?\n— Mine is [in] July — July [first]!\n— Wow, the first day of [summer] vacation! ☀️",
      ["What", "at", "twelve", "one"],
    ),
  ]),

  section("Listening: Party time!", [
    ...listening(
      "Listen. Dana and Arman are planning a party.",
      "**Dana:** Arman, when's your birthday?\n\n**Arman:** It's on the twentieth of November. And yours?\n\n**Dana:** Mine is on November eighteenth!\n\n**Arman:** No way! Our birthdays are in the same week!\n\n**Dana:** Let's have one party for two! 🎉\n\n**Arman:** Great idea! How about Saturday, the twenty-second?\n\n**Dana:** Perfect. At my apartment — it's on the fifth floor.\n\n**Arman:** What time?\n\n**Dana:** At six o'clock. Let's invite our friends. 🎂\n\n**Arman:** Sounds great! And I have an idea for a cake.\n\n**Dana:** A chocolate cake? Yes, please! 🍫",
    ),
    quiz("Listen and choose.", [
      { q: "Arman's birthday is…", options: ["*November 20th", "November 18th", "November 22nd"] },
      { q: "Dana's birthday is…", options: ["*November 18th", "November 20th", "December 18th"] },
      { q: "The party is on…", options: ["*Saturday, the 22nd", "Friday, the 20th", "Sunday, the 23rd"] },
      { q: "Dana's apartment is on the…", options: ["*fifth floor", "fourth floor", "first floor"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Their birthdays are in the same month.", true],
      ["The party is at Arman's apartment.", false],
      ["The party is at 6 o'clock.", true],
      ["Arman has an idea for a cake.", true],
      ["Dana says: a fruit cake, please!", false],
    ]),
    text("Talk about the listening.", "- When are Dana's and Arman's birthdays? When is the party?\n- One party for two — is it a good idea? Why?\n- What's a good birthday cake for you? 🎂"),
    suggested("**Answers:**\n- *Dana's birthday is on November 18th, Arman's is on November 20th. The party is on Saturday, the 22nd, at six.*\n- *Yes — it's fun and cheap! / No — it's your special day.*\n- *A chocolate cake! / A cheesecake.*"),
  ]),

  section("Let's talk: Birthday calendar", [
    text(
      "Ask and answer. 🎂",
      "- When's your birthday?\n- When's your mom's / dad's / best friend's birthday?\n- What's the date today? And tomorrow?\n- Whose birthday is in winter in your family? In summer? ❄️☀️\n- Is summer a good time for a party? 🎉",
    ),
    suggested("**Sample answers:**\n- *My birthday is on the 5th of May.*\n- *My mom's birthday is on March 12th. My best friend's birthday is in August.*\n- *Today is the 21st of December. Tomorrow is the 22nd.*\n- *My mom's birthday is in January. My brother's is in July.*\n- *Yes, it is! We can have a party outside.* 🎉"),
    text(
      "Make a birthday calendar! 📅",
      "Write 5 people and their birthdays: your family, your friends, a famous person.\n\n*My sister — the 3rd of June. Messi — June 24th.*\n\nTell your teacher. Who has the next birthday? 🎁",
    ),
    suggested("**Sample answer:** *My mom — the 12th of March. My brother — July 7th. My best friend — the 3rd of June. Messi — June 24th. Dimash — May 24th. The next birthday is my mom's!* 🎁\n\n**Ask more:** *What present is good for her?*"),
    tip("*If you have time:* say a date in numbers (*13/04*), the student says it in words — in both styles: *the thirteenth of April / April thirteenth*. Then change roles."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "The month after April:", options: ["*May", "March", "June"] },
      { q: "3rd =", options: ["*third", "threeth", "three"] },
      { q: "My birthday is ___ July 7th.", options: ["*on", "in", "at"] },
      { q: "🇬🇧 We say:", options: ["*the first of May", "the one of May", "May the one"] },
    ]),
    box("Word of the day: bday", "**bday** / **b-day** = birthday (in chats) 🎂\n\n*HBD!* = Happy Birthday! 🥳 *Have a great bday!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet):\n\n- say the months 📅\n- count: *first, second, third…* 🥇\n- say dates: *the fifth of May, May 5th*\n- ask *When's your birthday?* 🎂\n\nWhich new word from today do you want to use this week? 🗣️"),
  ]),

  homework(
    [
      gaps("Write the months.", "1. Jan → [January]\n2. Feb → [February]\n3. Aug → [August]\n4. Sep → [September]\n5. Oct → [October]\n6. Nov → [November]"),
      match("Match.", [
        ["2nd", "second"],
        ["3rd", "third"],
        ["9th", "ninth"],
        ["15th", "fifteenth"],
        ["22nd", "twenty-second"],
        ["31st", "thirty-first"],
      ]),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      video("Watch the video: how to say the date in English (American and British).", "QlhY9yQCI98"),
      choose(
        "Choose.",
        "1. Halloween is [*on/in/at] October 31st.\n2. It's hot [*in/on/at] August.\n3. My birthday is on the [*second/two/twice] of June.\n4. 🇺🇸 12/01 = December [*first/twelfth/one].\n5. Nauryz is [*in/at/on] spring.\n6. It's on [*the fifth/the five/fifth] of May.",
      ),
    ],
    "Homework: Grammar and video",
  ),
  homework(
    [
      write("Write about 5 important dates in your life or your family: birthdays, holidays, trips… (30+ words)", 30, {
        read: "*Example:* My birthday is on the 9th of April. My mom's birthday is on December 2nd. My favorite holiday is Nauryz — it's on March 22nd. The first day of school is on September 1st. My favorite month is July! ☀️",
      }),
      record("Record your answer: When's your birthday? What's your favorite month and holiday? Why?", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
