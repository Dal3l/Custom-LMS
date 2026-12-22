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

// 7.4 Practical: Leading a discussion — functional language for chairing: opening, giving the floor, bringing the discussion back on track, managing interruptions, calming conflict, clarifying, summing up (Let's hear from…, If I could just bring us back to…, Hold that thought…). Role play "a round table". Main format: good chair or bad chair? (sort) + Laura's column (~720 words) + a long listening (Laura chairs a round table on music venues in Almaty, ~3:40) + role play; Julia Dhar's TED talk at home.
// Facts checked: "devil's advocate" — from the Catholic Church's "advocatus diaboli", an official who argued against making someone a saint; the office was formalized in the late 16th century (Pope Sixtus V, 1587) and its role greatly reduced in 1983. "Robert's Rules of Order" — first published in 1876 by Henry Martyn Robert, an American army officer. Julia Dhar, TED: "How to disagree productively and find common ground".
// Vocabulary checked against A1–B2 and C1 modules 1–7.3: no repeats.
// Warm-up format: sort (good chair or bad chair?) — after true / false in 7.3. Characters: Laura (she chairs the round table), Leo (small venues), Timur (a city planner), Asel (a business owner).
export default lesson("c1-7.4", "Practical: Leading a discussion", () => [
  section("Warm-up: Good chair, bad chair", [
    box(
      "Today you will…",
      "- find out what makes a good chair — of a meeting, a seminar or a round table 🪑\n- give the floor, bring people back on track and calm a conflict: *Let's hear from… If I could just bring us back to…* 🎙️\n- chair a round table with some difficult participants 😅",
    ),
    sort("Good chair or bad chair? Sort. 🧩", {
      "👍 good chair": [
        "invites quiet people to speak",
        "keeps the discussion to time",
        "sums up what has been agreed",
        "stops one person from dominating",
        "stays neutral when people disagree",
      ],
      "👎 bad chair": [
        "talks more than anyone else",
        "lets the loudest person decide",
        "allows the discussion to go off topic for twenty minutes",
        "takes sides in every argument",
        "ends without any clear conclusion",
      ],
    }),
    text(
      "Talk to your teacher.",
      "- Think of the best and worst meeting, lesson or discussion you've been in. Who was leading it? What did they do?\n- Have you ever had to lead a discussion? How did it go?\n- In your culture, is it polite to interrupt? To disagree openly with a boss?",
    ),
    suggested("**Sample answers:**\n- *The best meeting was short and had a clear goal; the worst was one person talking for an hour.*\n- *Yes, at university — it was hard to stop people going off topic.*\n- *Interrupting is rude; disagreeing openly with a boss is rare.*"),
    tip("If the student doesn't attend meetings, use any group situation: a class discussion, a family decision, a WhatsApp group planning a trip. Note how the student invites others and changes the topic now — the language section gives the chair's toolkit."),
  ]),

  section("Vocabulary: Meetings and discussions", [
    words("Leading a discussion", [
      ["facilitate", "🤝 help a discussion or process run smoothly", "Laura facilitated the workshop."],
      ["chair (a meeting)", "🪑 lead a meeting officially"],
      ["adjourn", "⏸️ formally stop a meeting, to continue later"],
      ["digress", "🌀 move away from the main subject"],
      ["veer off topic", "↪️ suddenly change direction to something unrelated"],
      ["interject", "✋ say something while someone else is speaking"],
      ["take the floor", "🎤 start speaking in a formal discussion"],
      ["dominate", "👑 control a discussion by talking too much"],
      ["play devil's advocate", "😈 argue the opposite view to test an idea"],
      ["reach a consensus", "🤝 come to an agreement everyone accepts"],
      ["find common ground", "🌉 discover what both sides agree on"],
      ["sit on the fence", "🚧 avoid choosing a side"],
    ]),
    match("Match the situations and the phrases.", [
      ["“Can I just add something quickly here?”", "interject"],
      ["“Let me argue the opposite, just to see if our plan is strong.”", "play devil's advocate"],
      ["“So, we all agree on the first two points, at least.”", "find common ground"],
      ["“Sorry — how did we start talking about holidays?”", "veer off topic"],
      ["“He spoke for twenty-five of the thirty minutes.”", "dominate"],
      ["“I can see both sides, so I'd rather not vote.”", "sit on the fence"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. After two hours, the committee finally reached a [consensus].\n2. It's getting late — let's [adjourn] and continue on Monday.\n3. I'm sorry to [digress], but I have to mention the parking problem.\n4. Who would like to take the [floor] first?\n5. Her job was to [facilitate] the workshop, not to give her own opinions.\n6. Kenji has agreed to [chair] tomorrow's meeting.",
    ),
    text("Use the new words. 🗣️", "- How do you stop one person dominating a discussion?\n- Is sitting on the fence ever the right choice in a meeting?\n- How long should it take to reach a consensus before someone just decides?"),
    suggested("**Sample answers:**\n- *Thank them and invite someone else by name.*\n- *When you genuinely don't have enough information.*\n- *One meeting — then the leader should decide.*"),
  ]),

  section("Reading: The quiet power of the chair", [
    tip("A column (~720 words). First reading — 5 minutes: *What is Laura's most important rule for chairing?* Then the tasks."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Laura's first round table went perfectly.", false],
        ["Laura believes the chair should give their own opinion often.", false],
        ["The phrase “devil's advocate” comes from the Catholic Church.", true],
        ["Robert's Rules of Order were first published in the 1870s.", true],
        ["Laura suggests asking quiet people to speak first sometimes.", true],
        ["Laura thinks every discussion must end with a vote.", false],
      ],
      {
        read: [
          "## 🪑 The quiet power of the chair",
          "*by Laura, an English teacher in Almaty*",
          "The first time I chaired a discussion, I made almost every mistake possible. It was a round table for teachers about using phones in class. I had prepared beautiful questions, invited six excellent speakers and booked a lovely room. Within ten minutes, one participant had taken the floor and refused to give it back. Two others were arguing about something that had nothing to do with phones. The youngest teacher in the room, who I later discovered had the most interesting ideas of all, didn't say a single word. At the end, someone asked, \"So, what did we decide?\" I had no idea.",
          "Since then, I've chaired dozens of meetings, seminars and discussions, and I've learned that the chair's power is real but quiet. A good chair rarely says anything memorable. What they do is create the conditions in which other people can.",
          "My first rule is simple: the chair is not a participant. It is tempting to share your own opinion, especially when you have a strong one. But the moment you take sides, half the room stops trusting you. If I really want to add something, I say so openly — \"If I could step out of the chair for a moment…\" — and then step back in. Most of the time, I keep my views to myself.",
          "My second rule is about time and topic. Before the discussion, I send a short agenda and say how long we have. During the discussion, I watch the clock for everyone. When people digress — and they always do — I don't stop them rudely. I say something like, \"That's a really interesting point, but perhaps for another time. If I could just bring us back to…\" Usually people are relieved; they knew they were veering off topic too.",
          "My third rule concerns voices. In every group, a few people speak easily and a few people don't speak at all. The quiet ones are not necessarily shy or uninterested; they may simply need more time to think, or come from a culture where interrupting is rude. So I make space on purpose. Sometimes I go round the table. Sometimes I ask a quieter person to start, before the confident speakers have filled the room with their ideas. \"Zhanar, we haven't heard from you yet — what's your take on this?\" is one of the most powerful sentences a chair can say.",
          "Conflict is where chairs earn their reputation. A disagreement is not a problem; it's often the most useful part of the discussion. The problem is when it becomes personal. When that happens, I try to separate the people from the positions: \"I think you both agree that the goal is X. Where you differ is how to get there.\" I've also learned to welcome a devil's advocate. The phrase comes from the Catholic Church, which for centuries employed an official whose job was to argue against making someone a saint, to make sure that the case was really strong. Every good discussion needs someone willing to play that role.",
          "Some organizations use formal rules for all of this. The best known are *Robert's Rules of Order*, first published in 1876 by an American army officer, Henry Martyn Robert, who had chaired a church meeting so badly that he decided to write a guide. I find his rules too rigid for a small seminar, but I love the story behind them. Even the man who wrote the rulebook started with a disaster.",
          "Finally, the ending. A discussion without a conclusion feels like a film without its last scene. Not every discussion needs a vote or a consensus; sometimes the honest summary is \"We disagree, and here's why.\" But people should leave knowing what was said and what happens next. I always save the last five minutes to sum up — \"So, to sum up where we've got to…\" — and to agree on action points.",
          "Last month, I chaired a round table at the cultural center about music venues in our city. There was a city planner, a musician, a business owner and a lot of strong feelings. It wasn't perfect. But at the end, the youngest person in the room, a student who had been silent for forty minutes, made the point that everyone agreed was the best of the evening. All I had done was ask her. 🎙️",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What went wrong in Laura's first round table?", options: ["*One person dominated, others argued off topic, and nobody knew the conclusion.", "Nobody came.", "The room was too small."] },
      { q: "What does Laura do if she wants to give her own opinion?", options: ["*She says openly that she's stepping out of the chair for a moment.", "She never speaks.", "She gives her opinion at the start."] },
      { q: "Why does Laura sometimes ask a quiet person to speak first?", options: ["*so they can speak before confident people fill the room with ideas", "to test them", "because they are the most important"] },
      { q: "How does Laura handle a conflict that becomes personal?", options: ["*She separates the people from the positions.", "She ends the meeting.", "She takes the side of the stronger argument."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. reserved a room in advance: [booked]\n2. what people think of you, based on what you've done: a [reputation]\n3. too strict, not flexible: [rigid]\n4. tasks that someone must do after a meeting: action [points]\n5. not necessarily shy or uninterested: not [necessarily]\n6. what's your opinion? → what's your [take] on this?",
    ),
    text("Talk about the text.", "- What went wrong when Laura first chaired a discussion?\n- What does a good chair do that participants often don't notice?\n- You're chairing a meeting where one person won't stop talking. What exactly do you say?"),
    suggested("**Sample answers:**\n- *One person took over, two argued off-topic, the youngest said nothing, and nobody knew what had been decided.*\n- *Keeps time, brings in quiet voices and summarizes decisions.*\n- *\"That's a really useful point — let's hear from someone who hasn't spoken yet.\"*"),
  ]),

  section("Language: The chair's toolkit", [
    table("chairing"),
    choose(
      "Choose the best phrase for each moment.",
      "1. To start: [*Shall we make a start?/OK, everybody be quiet now./Silence! Start now.]\n2. To invite someone quiet: [*Aliya, what's your take on this?/Aliya, why are you so quiet?/Aliya, say something or leave.]\n3. Someone has gone off topic: [*If I could just bring us back to the budget…/That's not interesting./You're boring everyone.]\n4. Someone keeps interrupting: [*Could we let Dana finish, please?/Stop talking, Leo./Be quiet, Leo, nobody asked you.]\n5. A good idea at the wrong moment: [*Hold that thought — we'll come back to it./We're not talking about that./Bad timing — forget it.]\n6. To finish: [*So, to sum up where we've got to…/OK, that's it, bye./Right, I'm leaving.]",
    ),
    sort("Which move is it? Sort the phrases. 🧩", {
      "🧭 bring back on track": ["Let's get back to the main question.", "Perhaps we could park that for now.", "If I could just bring us back to…", "That's one for another meeting."],
      "🕊️ calm a conflict": ["I think you both agree that…", "Let's separate the facts from the opinions.", "Can we look at this from a different angle?", "Let's keep it about the idea, not the person."],
    }),
    gaps(
      "Complete the chair's phrases with one word.",
      "1. Let's [hear] from Kenji first.\n2. We haven't heard [from] you yet, Ruslan.\n3. Could you [unpack] that a little? What do you mean exactly?\n4. Hold that [thought] — we'll come back to it.\n5. So what you're [saying] is that the budget is too small?\n6. So, the action [points] are: Dana writes the report, Leo books the venue.",
    ),
    order(
      "Put the stages of a well-chaired discussion in order.",
      [[
        "Shall we make a start?",
        "The aim today is to choose one plan.",
        "Let's hear from everyone in turn.",
        "If I could just bring us back to the main question.",
        "So, to sum up where we've got to.",
      ].join("\n")],
      "lines",
    ),
    tip("Say it right: a chair's voice should be calm and warm, with a falling tone for decisions: *Let's hear from ASel ↘.* Softeners help: *If I could just…, Perhaps we could…* Interruptions work best with the person's name first: *Leo — sorry — could we let Dana finish?*"),
  ]),

  section("Listening: The round table", [
    tip("A long listening — about 3 minutes 40 seconds. Laura chairs a round table at the cultural center: should Almaty build one big new concert hall, or support many small venues? Speakers: Timur, a city planner; Leo, a musician; Asel, a business owner. First listen: *How does Laura handle the difficult moments?* Second listen: the tasks."),
    ...listening(
      "Listen to Laura chairing a round table about music venues in Almaty.",
      "**Laura:** Good evening, everyone, and thank you for coming. Shall we make a start? We've got about forty minutes, and the question is simple: should the city invest in one big new concert hall, or in supporting lots of small venues? Timur, as a city planner, perhaps you could set the scene for us.\n\n**Timur:** Thank you, Laura. The proposal is for a modern hall with about two thousand seats, excellent acoustics and space for international orchestras and big tours. At the moment, many of those tours simply skip the city, because there's nowhere suitable. A hall like this would attract tourists, create jobs and, frankly, put us on the cultural map. Now, if you look at the figures for similar projects in other cities, the economic benefits over twenty years are—\n\n**Leo:** Sorry, can I just interject? Every city that builds a shiny hall says that. And then it's empty three nights a week, while the small clubs where real musicians start their careers are closing.\n\n**Timur:** If I could finish—\n\n**Laura:** Leo, hold that thought — I promise we'll come to you in a moment. Timur, please finish your point.\n\n**Timur:** Thank you. My point is that the two things aren't in competition. A big hall brings international artists; local musicians can open for them.\n\n**Laura:** Thank you, Timur. Leo, the floor is yours.\n\n**Leo:** Sorry for jumping in. I just think we need to be realistic. My band plays in small venues every weekend. In the last two years, three of them have closed because of rising rent. A big hall is lovely, but if young musicians have nowhere to play, who's going to fill it in ten years?\n\n**Timur:** That's emotional, not economic.\n\n**Leo:** It's not emotional — it's what's happening!\n\n**Laura:** OK, let's keep it about the ideas, not each other. I think you both agree that the city needs a healthy music scene. Where you differ is where to put the money first. Is that fair?\n\n**Timur:** That's fair.\n\n**Leo:** Yes, that's fair.\n\n**Laura:** Good. Asel, we haven't heard from you yet. As a business owner, what's your take on this?\n\n**Asel:** Well, I'll play devil's advocate for a moment. I sponsor a small jazz evening at one of my bakeries, so my heart is with Leo. But I also know how business works. A big hall would bring visitors who stay in hotels, eat in restaurants and — yes — buy cakes. Small venues are wonderful, but they don't bring people from other countries.\n\n**Leo:** So you're on his side?\n\n**Asel:** I'm not on anyone's side. I'm saying it's not as simple as big or small.\n\n**Laura:** That's a really useful point. Could you unpack it a little? What would a middle way look like?\n\n**Asel:** Perhaps the hall could include smaller rooms for local bands, at low rent. And part of the money could go to a fund that helps small venues with their rent for the first few years.\n\n**Timur:** That's… actually something we could look at. Some cities have done exactly that.\n\n**Leo:** I'd support that, if the small rooms really are affordable.\n\n**Laura:** Then I'm sensing some common ground. We're running short of time, so let me sum up where we've got to. First, everyone agrees the city needs both international concerts and a strong local scene. Second, Timur and Leo still disagree about priorities, and that's fine. Third, Asel has suggested a middle way: a hall with affordable small rooms, plus a fund for existing venues. Have I missed anything?\n\n**Leo:** Just that the fund should start before the hall is built.\n\n**Laura:** Noted. So the action point is that Timur takes the idea of a combined plan back to the planning department, and we meet again in a month. Thank you all — that was lively, but very productive.",
    ),
    quiz("Listen and choose.", [
      { q: "What is Timur's main argument?", options: ["*A big hall would attract international tours, tourists and jobs.", "Small venues are more important.", "The city has too many concerts."] },
      { q: "How does Laura deal with Leo's interruption?", options: ["*She asks him to hold the thought and lets Timur finish.", "She ignores him.", "She lets him take over."] },
      { q: "How does Laura calm the conflict between Timur and Leo?", options: ["*She points out what they both agree on and where they differ.", "She takes Timur's side.", "She changes the topic."] },
      { q: "What role does Asel take at first?", options: ["*devil's advocate", "chair", "supporter of the small venues only"] },
      { q: "What is the action point at the end?", options: ["*Timur takes the combined idea to the planning department.", "Leo books a venue.", "Asel pays for the hall."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The proposed hall would have about two thousand seats.", true],
      ["Three small venues have closed recently because of rising rent.", true],
      ["Asel sponsors a jazz evening at one of her bakeries.", true],
      ["Asel says she is completely on Leo's side.", false],
      ["Timur rejects the idea of a combined plan.", false],
      ["The group will meet again in a month.", true],
    ]),
    gaps(
      "Complete the chair's phrases from the round table.",
      "1. Shall we make a [start]?\n2. Leo, hold that [thought].\n3. Leo, the [floor] is yours.\n4. Let's keep it about the ideas, not each [other].\n5. Could you [unpack] it a little?\n6. Let me sum up where we've [got] to.",
    ),
    text("Talk about the listening.", "- What's the question for the round table?\n- How does Laura handle Leo's interruption?\n- Big hall or small venues — what would you choose for your city?"),
    suggested("**Answers:** *Should the city invest in one big concert hall or support lots of small venues? She says \"Leo, hold that thought — I promise we'll come to you\" and lets Timur finish. Timur: a 2,000-seat hall would bring international tours and jobs; Leo: big halls stand empty while small clubs close.*\n\n**Sample opinion:** *Small venues — that's where musicians start.*"),
  ]),

  section("Role play: The round table", [
    text(
      "Chair a round table 🎙️",
      "You are the chair. Your teacher plays **three participants**, one after another — and they're not easy:\n\n- 🗣️ **The dominator** — talks for too long and doesn't stop.\n- 🌀 **The digresser** — keeps changing the subject.\n- 🤐 **The silent expert** — knows the most but says nothing unless invited.\n\nChoose a topic:\n\n- **A.** Should our school / company switch to a four-day week?\n- **B.** Should the city ban cars from the center on weekends?\n- **C.** Should phones be banned in classrooms?\n\nYour job (8–10 minutes):\n1. 🚪 open and explain the aim and the time\n2. 🎤 give the floor fairly\n3. 🧭 bring the discussion back on track\n4. 🕊️ calm a conflict\n5. 🏁 sum up and agree on action points",
    ),
    suggested("**Your three roles:**\n- *The dominator: talk on and on — \"And another thing…\"*\n- *The digresser: \"That reminds me of my holiday in Turkey…\"*\n- *The silent expert: answer only if invited.*\n\n**Sample student lines (the chair):** *Shall we make a start? Thanks, Leo — could we let Dana finish, please? Hold that thought — we'll come back to it. If I could just bring us back to the budget… Aliya, what's your take on this? So, to sum up where we've got to…*"),
    drag(
      "Complete the chair's script with the words.",
      "Good morning, everyone. Shall we make a [start]? The [aim] today is to decide on the new schedule. Kenji, would you like to take the [floor]? … Thank you. Dina, we haven't heard [from] you yet. … If I could just bring us [back] to the main question… So, to [sum] up where we've got to: we agree on Fridays.",
      ["begin", "target", "ground"],
    ),
    tip("Teacher: play each difficult participant clearly but not cruelly. Afterwards give feedback on: fairness (did everyone speak?), control (did the chair interrupt politely?), neutrality, and the summary. In a group: rotate the chair every topic; others get secret role cards (dominator, digresser, silent expert, devil's advocate)."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Moving away from the main subject is to ___.", options: ["*digress", "dominate", "facilitate"] },
      { q: "If I could just bring us ___ to the budget…", options: ["*back", "over", "down"] },
      { q: "Arguing the opposite view to test an idea is playing ___.", options: ["*devil's advocate", "devil's lawyer", "the fence"] },
      { q: "When everyone accepts an agreement, we reach a ___.", options: ["*consensus", "common", "conclusion up"] },
    ]),
    box(
      "Phrase of the day: too many cooks spoil the broth",
      "🍲 When too many people try to control something, the result is worse. Laura's version: *one chair, many voices.*\n\n*Have you seen a meeting with “too many cooks”?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out what makes a good chair — of a meeting, a seminar or a round table 🪑\n- give the floor, bring people back on track and calm a conflict: *Let's hear from… If I could just bring us back to…* 🎙️\n- chair a round table with some difficult participants 😅\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: Julia Dhar — How to disagree productively and find common ground (TED).", "phgjouv0BUA"),
      choose(
        "Choose the most natural option.",
        "1. Shall we [*make a start/do a start/have a starting]?\n2. We haven't heard [*from/of/about] you yet, Aliya.\n3. If I could just bring us [*back/out/off] to the main point…\n4. Hold that [*thought/idea up/thinking] — we'll come back to it.\n5. Could we [*let/make/letting] Dana finish, please?\n6. So, to [*sum up/sum over/sum] where we've got to…\n7. Leo, the floor [*is yours/is your/are yours].\n8. Could you [*unpack/unfold/unpacking] that a little?",
      ),
      match("Match the words and the meanings.", [
        ["facilitate", "help a process run smoothly"],
        ["digress", "move away from the subject"],
        ["interject", "say something while another person speaks"],
        ["dominate", "control by talking too much"],
        ["sit on the fence", "avoid choosing a side"],
        ["adjourn", "formally stop a meeting until later"],
      ]),
    ],
    "Homework: Language",
  ),
  homework(
    [
      write(
        "You chaired a discussion (real or imagined). Write the summary email to all participants (220–260 words): what was discussed, where people agreed and disagreed, what was decided, and the action points with names and dates.",
        220,
        { read: "*Useful:* Thank you all for taking part in… · The main points raised were… · There was broad agreement that… · Opinions differed on… · The following action points were agreed: … · I look forward to…" },
      ),
      record("Record a 1–2 minute opening for a discussion you would like to chair: welcome, the aim, the rules and the first question. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
