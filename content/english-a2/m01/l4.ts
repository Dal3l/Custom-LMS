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

// 1.4 Practical English: At the hotel — checking in, a problem in the room, polite requests (Can / Could you…?); role-play. No new grammar.
export default lesson("a2-1.4", "Practical: At the hotel", () => [
  section("Warm-up: Hotel or hostel?", [
    box("Today you will…", "- check in at a hotel 🏨\n- ask politely: *Could you…? Could I…?*\n- complain about a problem in the room 😤➡️🙂"),
    picture("A hotel reception", ["photos/hotel-reception.jpg"], "The reception desk of a hotel in Stockholm, Sweden 🇸🇪"),
    text(
      "Talk to your teacher.",
      "- Look at the photo. Where are the people? What do they say, do you think? 🛎️\n- A family with small kids, three students and a businessman come to Almaty. Where can they stay — in a hotel, a hostel or an apartment? Why?\n- Imagine your perfect hotel. What is there? (a pool, Wi-Fi, a big breakfast, a view of the sea…) 🍳📶🏊🌇",
    ),
    suggested("**Sample answers:**\n- *They're at the reception. The man says: \"Hi, I have a reservation.\"* 🛎️\n- *The family can stay in an apartment — there's a kitchen. The students can stay in a hostel — it's cheap. The businessman can stay in a hotel near the center.*\n- *My perfect hotel has a pool on the roof, fast Wi-Fi and pancakes for breakfast!* 🥞\n\n**Tip:** if the student traveled, ask *Where did you stay? Was it good?*"),
  ]),

  section("Vocabulary: At the hotel", [
    words("At the hotel", [
      ["a reservation — a booking", "📅 I have a reservation for two nights."],
      ["check in — check out", "🛎️ arrive — 🚪 leave", "Check-out is at 12."],
      ["a single / double / twin room", "🛏️ / 🛏️👫 / 🛏️🛏️"],
      ["the reception — a receptionist", "🛎️🙂"],
      ["a key card", "💳🔑"],
      ["breakfast is included", "🍳✅ = you don't pay extra"],
      ["the lift — the elevator", "🛗 🇬🇧 lift · 🇺🇸 elevator"],
      ["the air conditioning", "❄️ 🇺🇸 AC"],
      ["a towel", "🧺"],
      ["room service", "🍽️🚪 food to your room"],
      ["noisy — dirty — broken", "📢 — 🗑️ — 💔"],
      ["a late checkout", "⏰ leave later than 12"],
    ]),
    picture("A hotel room", ["photos/hotel-room.jpg"], "A double room: a big bed for two people 🛏️"),
    match("Match.", [
      ["check", "in"],
      ["a key", "card"],
      ["room", "service"],
      ["the air", "conditioning"],
      ["breakfast is", "included"],
      ["a late", "checkout"],
    ]),
    quiz("Choose.", [
      { q: "A room with two beds:", options: ["*a twin room", "a single room", "a double room"] },
      { q: "🇺🇸 elevator = 🇬🇧 …", options: ["*lift", "stairs", "hall"] },
      { q: "You leave the hotel. You…", options: ["*check out", "check in", "book"] },
      { q: "You order food to your room. It's…", options: ["*room service", "check-in", "a reservation"] },
      { q: "You don't pay extra for breakfast. Breakfast is…", options: ["*included", "broken", "booked"] },
    ]),
  ]),

  section("Useful phrases: Polite requests", [
    table("requests"),
    sort("Guest or receptionist? Who says it? Sort. 🧳🛎️", {
      "🧳 Guest": ["I have a reservation.", "Could I have a late checkout?", "The AC doesn't work.", "What's the Wi-Fi password?"],
      "🛎️ Receptionist": ["Can I see your passport?", "Here's your key card.", "Enjoy your stay!", "Breakfast is from 7 to 10."],
    }),
    choose(
      "Choose the most polite request.",
      "1. [*Could you/You must/Are you] call a taxi for me, please?\n2. [*Could I/I want to/Do I] have an extra towel?\n3. [*Would you mind/Please you/Could you] waiting a moment?\n4. [*Could you/You will/Could I] tell me the Wi-Fi password?\n5. [*Could I/I need to/Do I can] pay by card?\n6. [*Can you/You can/Can I] help me with my bags, please?",
    ),
    gaps(
      "Complete the requests.",
      "1. [Could] you help me with my bags, please?\n2. Could I [have] a room with a view?\n3. Can you [wake] me up at 7, please?\n4. Would you [mind] calling a taxi?\n5. Could you [tell] me the Wi-Fi password?\n6. [Could/Can] I pay by card, please?",
    ),
  ]),

  section("Dialogue: Checking in", [
    tip("Read the dialogue with the student: you are the receptionist. Then change roles."),
    gaps(
      "Read the dialogue. Complete the booking card.",
      "🏨 Guest: [Aigerim Bekova]\n🛏️ Room: [double/a double room/double room]\n🌙 Nights: [three/3]\n🍳 Breakfast: [7–10/7-10/from 7 to 10]\n🍽️ Breakfast floor: [first/1st/the first floor/first floor]\n🔢 Room number: [512]\n🌊 View: [sea/sea view/a sea view]",
      {
        read: [
          "## 🛎️ At the reception",
          "**Receptionist:** Good evening! Welcome to the Sea View Hotel. How can I help you?",
          "**Aigerim:** Hi! I have a reservation. My name is Aigerim Bekova.",
          "**Receptionist:** Let me check… Yes, a double room for three nights. Could I see your passport, please?",
          "**Aigerim:** Sure, here you are.",
          "**Receptionist:** Thank you. Breakfast is included — it's from 7 to 10 on the first floor.",
          "**Aigerim:** Great! Could I have a room with a sea view?",
          "**Receptionist:** Let me see… Yes, room 512 has a sea view. Here's your key card. The lift is on the left. And room service is open until midnight.",
          "**Aigerim:** Thank you! And what's the Wi-Fi password?",
          "**Receptionist:** It's on the card. Enjoy your stay!",
        ].join("\n\n"),
      },
    ),
    trueFalse("True or false?", [
      ["Aigerim doesn't have a reservation.", false],
      ["Breakfast is included.", true],
      ["The lift is on the right.", false],
      ["Aigerim asked for a room with a sea view.", true],
      ["The Wi-Fi password is on the key card.", true],
    ]),
    order(
      "Put the dialogue in order.",
      ["Good evening! How can I help you?\nHi! I have a reservation for two nights.\nWhat's your name, please?\nLeo Costa.\nHere's your key card. Enjoy your stay!"],
      "lines",
    ),
  ]),

  section("Listening: A problem in the room", [
    ...listening(
      "Listen. Aigerim calls the reception from her room.",
      "**Receptionist:** Reception, good evening.\n\n**Aigerim:** Hi, this is room 512. I'm sorry, but there's a problem. The air conditioning doesn't work, and it's very hot in the room. 🥵\n\n**Receptionist:** Oh, I'm sorry about that. Could you wait ten minutes? I'll send someone to fix it.\n\n**Aigerim:** OK, thank you. And there aren't any towels in the bathroom.\n\n**Receptionist:** I'm very sorry. We'll bring some towels right away.\n\n**Aigerim:** Thanks. Oh, and one more thing — could I have a late checkout on Sunday? My flight is at 6 p.m.\n\n**Receptionist:** Yes, no problem. You can check out at 2.\n\n**Aigerim:** Perfect. Thank you very much!",
    ),
    quiz("Listen and choose.", [
      { q: "What's the first problem?", options: ["*The AC doesn't work.", "The room is dirty.", "The TV is broken."] },
      { q: "What's missing in the bathroom?", options: ["*towels", "soap", "a mirror"] },
      { q: "When can Aigerim check out on Sunday?", options: ["*at 2", "at 12", "at 6"] },
      { q: "When is Aigerim's flight?", options: ["*at 6 p.m.", "at 2 p.m.", "at 10 a.m."] },
    ]),
    gaps(
      "Listen again. Complete the phrases.",
      "1. I'm sorry, but there's a [problem].\n2. The air conditioning doesn't [work].\n3. [Could] I have a late checkout?\n4. Oh, I'm [sorry] about that.\n5. Could you [wait] ten minutes?\n6. We'll bring some towels right [away].",
    ),
    text("Talk about the listening.", "- What problems does Aigerim have in her room?\n- Why does she want a late checkout? What time can she leave?\n- Did you or your family have a problem in a hotel? What happened?"),
    suggested("**Answers:** *The air conditioning doesn't work and there aren't any towels. Her flight is at 6 p.m., so she asks for a late checkout — she can check out at 2.*\n\n**Sample opinion:** *Yes — the Wi-Fi didn't work. They gave me a new room.*"),
  ]),

  section("Video: At a hotel", [
    video("Watch an easy hotel conversation. What does the guest ask for?", "1IP-3kudS80"),
    text("Talk to your teacher.", "- What questions does the guest ask?\n- What phrases from today's lesson do you hear? 👂"),
    suggested("**Help (check with the video):**\n- *\"Could I have a late checkout?\" \"What's the Wi-Fi password?\" \"Is breakfast included?\"*\n- *\"Could you…?\", \"Would you mind…?\", \"Could I…?\"* 👂"),
  ]),

  section("Let's talk: Hotel role-play", [
    text(
      "Role-play: the hotel 🎭",
      "**1. Check in.** Student A — the receptionist: greet, ask for the name and passport, give the key card, tell about breakfast.\nStudent B — the guest: say you have a reservation, ask for a room with a view and the Wi-Fi password.\n\n**2. A problem.** The guest calls the reception: *I'm sorry, but… doesn't work / there isn't any…* The receptionist apologizes and helps.\n\n**3. Room service.** It's 11 p.m. and you're hungry. Call room service and order dinner — the receptionist says some dishes aren't available.\n\nThen change roles! Use *Could you…? Could I…?* 🙂",
    ),
    suggested("**Your lines (the receptionist):** *Good evening! Welcome to the Grand Hotel. Do you have a reservation? Can I see your passport, please? Here's your key card — room 412. Breakfast is from 7 to 10 on the first floor. The Wi-Fi password is on the card. Enjoy your stay!*\n\n**A problem (you as the receptionist):** *I'm so sorry about that. I'll send someone right away. / Would you like a different room?*\n\n**Sample student lines (the guest):** *Hi, I have a reservation. My name is Dana Bekova. Could I have a room with a view, please? What's the Wi-Fi password? — I'm sorry, but the air conditioning doesn't work. Could you send someone, please?*"),
    text("What do you say? 🛎️", "Use *Could you…? / Could I…?*\n\n- It's 2 a.m. Your room is **noisy**. You call the reception. What do you say?\n- You booked a **double room**, but your **key card** opens a **twin room**. What do you say to the receptionist?\n- You arrive at the hotel at 6 a.m., but **check-in** is at 2 p.m. You're very tired. What can you ask for?\n- Your friend comes to your city for a weekend. Where can he stay — a hotel, a hostel or an apartment? Why?"),
    suggested("**Sample answers:**\n- *Hello, this is room 405. I'm sorry, but my room is very noisy. Could I have a different room, please?*\n- *Excuse me, I have a reservation for a double room, but this is a twin room. Could you check, please?*\n- *Could I check in early, please? / Could I leave my bags here and have breakfast?*\n- *He can stay in a hostel near the center — it's cheap and friendly.*\n\n**Check:** the student uses *Could you…? / Could I…?* and today's words (*reservation, key card, check in…*)."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "More polite:", options: ["*Could you call a taxi, please?", "Call a taxi.", "You call a taxi."] },
      { q: "You arrive at a hotel. You…", options: ["*check in", "check out", "book out"] },
      { q: "A problem: “The AC…”", options: ["*doesn't work", "isn't working well please", "not work"] },
      { q: "🇬🇧 lift = 🇺🇸 …", options: ["*elevator", "stairs", "escalator"] },
    ]),
    box("Word of the day: staycation", "**a staycation** 🏨🏙️ = a holiday in your own city — for example, a weekend in a hotel near your home.\n\n*No money for a big trip? Let's have a staycation!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- check in at a hotel 🏨\n- ask politely: *Could you…? Could I…?*\n- complain about a problem in the room 😤➡️🙂\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps("Complete.", "1. I have a [reservation/booking] for two nights.\n2. Check-[out] is at 12.\n3. A room with two beds is a [twin] room.\n4. 🇺🇸 elevator = 🇬🇧 [lift]\n5. Food to your room: room [service] 🍽️\n6. You open your door with a key [card] 💳"),
      choose("Choose.", "1. [*Could/Do/Are] you help me?\n2. [*Could I/Can you I/Could you I] have a towel?\n3. The Wi-Fi [*doesn't/isn't/don't] work.\n4. Breakfast is [*included/including/include].\n5. Could I have a [*late/later/lately] checkout?\n6. [*Would you mind/Could you mind/Would you] waiting?"),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      video("Watch a hotel check-in conversation (A1–A2).", "FZ2T2m0zldk"),
      write("Write 3 polite requests you can use at a hotel: Could you…? Could I…?", 15),
    ],
    "Homework: Video",
  ),
  homework(
    [
      trueFalse(
        "Read the hotel review. True or false?",
        [
          ["The guest liked the location.", true],
          ["Breakfast wasn't included.", false],
          ["The room was quiet.", false],
          ["The staff fixed the problem.", true],
          ["The hotel is far from the old town.", false],
        ],
        { read: "⭐⭐⭐⭐ **Great location, noisy room** — *The hotel is in the center, near the old town. Breakfast was included and delicious! 🥐 Unfortunately, our first room was very noisy — there was a bar under the window. 🎶 We called the reception and they gave us a new room on the 6th floor. The staff were very kind. I recommend it!*" },
      ),
    ],
    "Homework: Reading",
  ),
  homework(
    [
      write("Write an email to a hotel: you have a reservation; ask for 2 things and ask 1 question. (40+ words)", 40, {
        read: "*Example:* Dear Sea View Hotel, I have a reservation for a double room from 5 to 8 July. Could I have a room with a sea view, please? Could you also book a taxi from the airport for me? My flight arrives at 10 p.m. Is breakfast included? Thank you! Best wishes, Dana Seitova",
      }),
      record("Record a voice message to the reception: there's a problem in your room. Explain it politely and ask for help.", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
