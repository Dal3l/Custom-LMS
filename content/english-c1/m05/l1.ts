import {
  box,
  choose,
  drag,
  gaps,
  homework,
  lesson,
  listening,
  match,
  quiz,
  record,
  section,
  suggested,
  table,
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 5.1 It's essential that he be… — G: the subjunctive after suggest / recommend / insist / demand / request + that, and after It's essential / vital / crucial / imperative / advisable that…; negative "not + base form"; British "should"; neutral alternatives. V: health and medicine at C1 (chronic, alleviate, exacerbate, a relapse, adhere to…). S: give formal recommendations. Main format: health myths (true / false) + a long reading (Dr. Omarov on why patients don't follow advice, ~780 words) + a long listening (Ruslan's safety briefing before a hike, ~3:45) + BBC Learning English video at home.
// Facts checked: the "10% of the brain" idea is a myth; Donald Unger cracked the knuckles of only one hand for over 60 years and found no arthritis in either (Ig Nobel prize, 2009), and larger studies found no link with arthritis; antibiotics don't work against viruses; Xie et al. (Science, 2013) — in mice, the brain clears waste products more effectively during sleep; regular exercise can reduce symptoms of depression (many studies and reviews). WHO report "Adherence to long-term therapies" (2003) — in developed countries, adherence to long-term treatment averages about 50%; Kessels (2003) — patients forget 40–80% of medical information almost immediately; the "teach-back" method — the patient explains the instructions in their own words.
// Warm-up format: true / false (health myths) — after a quiz in 4.4. Characters: Dr. Omarov (a family doctor, see English B2), Ruslan (mountain safety center), Laura, Dana.
export default lesson("c1-5.1", "It's essential that he be…", () => [
  section("Warm-up: Health myths", [
    box(
      "Today you will…",
      "- check what you know about health — myths and facts 🩺\n- give formal advice and recommendations: *I suggest that he see… It's vital that she not…* 📋\n- play doctor, safety instructor or manager — and sound professional 🧑‍⚕️",
    ),
    trueFalse("Health myths: true or false? 🤔", [
      ["We only use about 10% of our brains.", false],
      ["Cracking your knuckles causes arthritis.", false],
      ["Antibiotics don't work against viruses, such as the common cold.", true],
      ["Studies in mice suggest that the brain clears waste more effectively during sleep.", true],
      ["Regular exercise can reduce the symptoms of depression.", true],
    ]),
    text(
      "Talk to your teacher.",
      "- Which myth have you heard most often? Where do you think it comes from?\n- What health advice did your grandparents give you? Was it right?\n- Do you always follow your doctor's advice? Be honest! 🙈",
    ),
    suggested("**Sample answers:**\n- *\"Don't go out with wet hair or you'll get ill\" — from grandparents.*\n- *\"Eat soup every day\" — probably right!*\n- *Not always — I stop the antibiotics too early.* 🙈"),
    tip("Fun fact for statement 2: the American doctor Donald Unger cracked the knuckles of only one hand for over 60 years — and found no arthritis in either hand. He received an Ig Nobel prize in 2009. Keep the last question for the reading: about half of patients don't follow long-term treatment."),
  ]),

  section("Vocabulary: Health and medicine", [
    words("Health and medicine", [
      ["chronic", "⏳ lasting a long time (about an illness)", "Diabetes is a chronic condition."],
      ["acute", "⚡ sudden and serious (about pain or an illness)"],
      ["alleviate", "🩹 make pain or a problem less severe"],
      ["exacerbate", "🔺 make an illness or a problem worse"],
      ["adhere to (a treatment)", "📋 follow it exactly"],
      ["a full course (of treatment)", "📆 the complete period of taking a medicine"],
      ["a pre-existing condition", "📁 a health problem you had before, e.g. before buying insurance"],
      ["debilitating", "🦽 so serious that it makes you weak and unable to live normally"],
      ["a relapse", "↩️ becoming ill again after getting better"],
      ["be on the mend", "🌱 be getting better after an illness or injury"],
      ["go into remission", "🕊️ (of a serious illness) become less active, often for a long time"],
      ["run-down", "🪫 tired and weak, so you get ill easily"],
    ]),
    match("Match the sentences and the words.", [
      ["“My back has hurt every day for three years.”", "chronic"],
      ["“The pain started suddenly last night and it's terrible.”", "acute"],
      ["“Stress always makes my headaches worse.”", "exacerbate"],
      ["“I'm exhausted, and I keep catching every cold.”", "run-down"],
      ["“He was getting better, then suddenly fell ill again.”", "a relapse"],
      ["“The pain is so bad that she can't work or even walk.”", "debilitating"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Many patients stop taking antibiotics before they finish the full [course].\n2. A warm bath can help to [alleviate] muscle pain.\n3. After two difficult months, he's finally on the [mend].\n4. Her illness has been in [remission] for five years.\n5. Insurance can be expensive if you have a pre-[existing] condition.\n6. Patients who [adhere] to their treatment usually recover faster.",
    ),
    text("Use the new words. 🗣️", "- What do you do when you feel run-down?\n- What can exacerbate stress or illness in modern life?\n- What's the best thing to say to someone who's on the mend?"),
    suggested("**Sample answers:**\n- *Sleep, soup and no screens.*\n- *Lack of sleep and constant notifications.*\n- *\"Take it slowly — don't rush back to work.\"*"),
  ]),

  section("Word building: health", [
    gaps(
      "Complete with the right form of the word in brackets.",
      "1. The patient made a full [recovery]. (recover)\n2. Sleep is [essential] for good health. (essence)\n3. Some medicines have [unpleasant] side effects. (pleasant)\n4. The [diagnosis] was confirmed by a specialist. (diagnose)\n5. She was [allergic] to penicillin. (allergy)\n6. Regular exercise improves your [wellbeing/well-being]. (well)",
    ),
  ]),

  section("Reading: Why we don't follow doctor's orders", [
    tip("A long text (~780 words). First reading — 7 minutes: *Why don't patients follow their doctors' advice, according to Dr. Omarov? What does he change?* Then the tasks. Ask the student to find four examples of the subjunctive."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["According to the WHO, about half of patients with long-term illnesses don't follow their treatment as prescribed.", true],
        ["Dr. Omarov thinks patients ignore advice mainly because they are lazy.", false],
        ["Research suggests that patients forget a large part of what doctors tell them.", true],
        ["Dr. Omarov now gives patients as much information as possible in one visit.", false],
        ["In the teach-back method, the patient explains the plan in their own words.", true],
        ["Dr. Omarov believes doctors should never give orders.", false],
      ],
      {
        read: [
          "## 🩺 Why we don't follow doctor's orders",
          "*by Dr. Omarov, a family doctor in Almaty*",
          "Early in my career, I believed that my job ended when I had made a diagnosis and written a prescription. I would explain the treatment clearly, recommend that the patient return in two weeks, and move on to the next person in the queue. If the patient didn't get better, I assumed they hadn't followed my advice — and I was usually right. What I didn't ask, for many years, was *why*.",
          "I am far from the only doctor to face this problem. In 2003, the World Health Organization published a report on what it called *adherence to long-term therapies*. Its conclusion was striking: in developed countries, only about half of patients with chronic conditions such as high blood pressure, asthma or diabetes take their treatment as prescribed. In poorer countries, the figure is thought to be even lower. The report argued, rather memorably, that improving adherence might have a bigger effect on public health than any new medical treatment.",
          "It is tempting to blame patients for this. They forget, they can't be bothered, they think they know better. But in my experience, laziness explains very little. Some patients stop taking a medicine because of side effects they were never warned about. Others stop as soon as they feel better, not realizing that a chronic illness doesn't disappear when its symptoms do. Some can't afford the full course. And a surprising number simply don't remember what I told them.",
          "That last point is not just my impression. In 2003, the psychologist Roy Kessels reviewed research on how much medical information patients remember. He concluded that between 40 and 80 percent of what healthcare professionals say is forgotten almost immediately — and that much of what is remembered is remembered incorrectly. The more information a patient receives, the less of it stays. Anxiety makes it worse. Few people are at their best when they have just heard a frightening word in a small room.",
          "So I have changed the way I give advice. First, I say less. Instead of explaining everything in one visit, I choose the two or three things that matter most and repeat them. It is essential that the patient leave my office knowing what to do tomorrow morning, not the full history of their condition.",
          "Second, I write things down — in plain language, not in the code that doctors use with each other. \"Take one tablet every morning with breakfast\" is better than a list of abbreviations that look like a secret message.",
          "Third, and most importantly, I check that I have been understood. I now ask every patient to explain the plan back to me in their own words. Nurses and doctors call this the *teach-back* method. At first, I found it slightly embarrassing; I worried that patients would feel they were being tested. In fact, most of them seem relieved. When a patient says, \"So I take the white one when I wake up and the small one only if the pain comes back,\" and they are wrong, I would much rather discover it in my office than in the hospital two weeks later.",
          "I have also learned to be careful with the language of orders. There are moments when a doctor must be firm. If a patient with chest pain wants to drive home, I insist that he not get behind the wheel. If someone is allergic to a medicine, it is vital that every doctor who treats them be told. But for most long-term treatments, a list of instructions delivered from behind a desk works less well than a conversation. I now ask what my patients think is causing their problem, what worries them about the treatment, and what might make it hard to follow. A plan that the patient has helped to make is a plan they are far more likely to keep.",
          "None of this is revolutionary. It takes a few extra minutes, and in a busy clinic, minutes are precious. But I have come to believe that a prescription the patient doesn't understand is not really a treatment; it is just a piece of paper. My job is not finished when I have said the right things. It is finished when the patient has understood them — and has decided, for their own reasons, to do them.",
          "So if you are a patient, I would suggest that you ask your doctor to write the plan down, and that you explain it back before you leave. If your doctor seems surprised, tell them it was my idea. 🙂",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What did the WHO report suggest about improving adherence?", options: ["*It could matter more for public health than a new treatment.", "It is impossible.", "It is mainly the patients' responsibility."] },
      { q: "Which reason for not following advice does Dr. Omarov NOT mention?", options: ["*The treatment is too expensive for the doctor.", "side effects", "feeling better and stopping too early"] },
      { q: "Why does Dr. Omarov now “say less”?", options: ["*The more information patients get, the less they remember.", "He has less time.", "Patients don't want information."] },
      { q: "How did patients react to the teach-back method?", options: ["*Most seemed relieved.", "Most felt tested and offended.", "They refused to do it."] },
      { q: "What does Dr. Omarov mean by “just a piece of paper”?", options: ["*A treatment the patient doesn't understand doesn't really work.", "Prescriptions should be digital.", "Medicines are cheap."] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. following a treatment exactly: [adherence]\n2. very noticeable and surprising: [striking]\n3. short forms of words (e.g. “mg”, “2x/d”): [abbreviations]\n4. happy because a worry has gone: [relieved]\n5. very valuable, not to be wasted: [precious]\n6. completely new and different: [revolutionary]",
    ),
    text("Talk about the text.", "- What did the WHO report conclude about adherence? Why does Dr. Omarov wish he had asked \"why\" sooner?\n- What are the most common reasons people stop taking treatment?\n- How could a doctor — or an app — help patients actually follow their treatment?"),
    suggested("**Sample answers:**\n- *Only about half of patients with long-term conditions follow their treatment. He assumed laziness instead of looking for the real reasons.*\n- *Side effects, cost, feeling better, or not understanding why it matters.*\n- *Simpler plans, honest conversations about side effects, and reminders.*"),
  ]),

  section("Grammar: The subjunctive", [
    quiz("Notice the rule 🔍 Look: “It is essential that the patient leave my office knowing what to do.” · “I insist that he not get behind the wheel.” · “It is vital that every doctor be told.”", [
      { q: "Why “the patient leave”, not “the patient leaves”?", options: ["*After “It is essential that…”, formal English uses the base form for every person.", "It's a mistake.", "Because it's in the past."] },
      { q: "How do we make it negative?", options: ["*not + base form: that he not get", "that he doesn't get", "that he didn't get"] },
      { q: "Which sentence means the same in British English?", options: ["*It is vital that every doctor should be told.", "It is vital that every doctor is telling.", "It is vital that every doctor will be told."] },
    ]),
    table("subjunctive"),
    choose(
      "Choose the correct option.",
      "1. The doctor recommended that she [*take/takes/taking] a week off.\n2. It's essential that he [*not drink/doesn't drink/not drinks] alcohol with this medicine.\n3. They insisted that the meeting [*be/was being/being] postponed.\n4. I suggest that you [*get/will get/getting] a second opinion.\n5. It's vital that every patient [*be/is being/being] informed about side effects.\n6. The coach demanded that the players [*arrive/arrived/arriving] at seven.\n7. It's advisable that visitors [*wear/wearing/to wearing] a mask.\n8. She suggested [*that we go/us to go/that we going] for a walk.",
    ),
    gaps(
      "Rewrite the sentences with the subjunctive.",
      "1. “You should rest,” the doctor said to him. → The doctor recommended that he [rest].\n2. Everyone must wear a helmet — this is essential. → It is essential that everyone [wear] a helmet.\n3. “Don't eat anything before the test,” she told me. → She insisted that I [not eat] anything before the test.\n4. The patient must be told the truth — this is vital. → It is vital that the patient [be told] the truth.\n5. “Why don't you see a specialist?” he asked me. → He suggested that I [see] a specialist.\n6. Passengers should not leave their bags unattended. → It is imperative that passengers [not leave] their bags unattended.",
    ),
    drag(
      "Complete the doctor's letter with the words.",
      "Dear Mr. Seitkali,\n\nFollowing your check-up, I recommend that you [reduce] the amount of salt in your diet. It is essential that you [take] your blood pressure medicine every morning, and it is important that you [not] stop the treatment without speaking to me first. I would also suggest that your wife [come] with you to your next appointment. Finally, it is vital that you [be] honest about any side effects, and I would ask that you [bring] a list of all your medicines next time.\n\nKind regards,\nDr. Omarov",
      ["reduces", "takes", "don't", "brings"],
    ),
    tip("Say it right: the subjunctive sounds formal and firm — in speech, stress the main verb: *I insist that he NOT DRIVE.* In everyday conversation, use neutral forms: *You'd better…, I'd see a doctor if I were you.*"),
  ]),

  section("Listening: Before we go up", [
    tip("A long listening — about 3 minutes 45 seconds. Ruslan gives a safety briefing before a group hike with Laura, Dana and others. First listen: *What are his three most important rules?* Second listen: the tasks. Ask the student to note examples of the subjunctive."),
    ...listening(
      "Listen to Ruslan's safety briefing before a group hike.",
      "**Ruslan:** Good morning, everyone, and welcome. Before we go up, I need ten minutes of your attention. I know it's early and you'd rather be drinking coffee, but please listen carefully. What I say now may well matter more than anything else today.\n\n**Laura:** We're listening!\n\n**Ruslan:** Thank you, Laura. First, the route. We'll go up through the forest to the lake, about three and a half hours, have lunch there and come back the same way. It's not technically difficult, but the last hour is steep, and at that height some of you may feel short of breath. That's normal. What isn't normal is a headache that gets worse, dizziness or feeling sick. If that happens, it's essential that you tell me immediately — not in ten minutes, not at the next stop. Immediately.\n\n**Dana:** What happens if someone feels ill?\n\n**Ruslan:** Then that person goes down with one of my assistants, and nobody argues about it. I insist that nobody continue upwards with those symptoms. The mountain will still be here next week.\n\n**Dana:** Fair enough.\n\n**Ruslan:** Second, water and food. I asked you to bring two liters of water each. Please check now. If you've brought less, we have extra bottles in the van, and I'd strongly recommend that you take one. It's advisable that you drink a little every half an hour, even if you don't feel thirsty. By the time you're thirsty at altitude, you're already dehydrated.\n\n**Laura:** I've got three liters and four sandwiches. Is that too much?\n\n**Ruslan:** For you, Laura, it's probably just right. Third, and this is the most important rule of the day: we stay together. It's vital that the last person in the group always be able to see someone in front of them. My assistant, Aibek, will walk at the back. Nobody walks behind Aibek. Nobody takes a shortcut, however obvious it looks.\n\n**Dana:** What if someone needs to stop for a photo?\n\n**Ruslan:** Then you tell the person in front, and the group waits. Thirty seconds of waiting is fine. A person lost in the fog is not. Last year, a man in another group decided to take a quick photo off the path. It took us four hours to find him. He was fine, but he was very cold and very embarrassed.\n\n**Laura:** Was that the famous story you tell every year?\n\n**Ruslan:** It's the story I'll keep telling until nobody needs to hear it. Now, medicines. If anyone has asthma, allergies, a heart condition or anything else I should know about, I'd ask that you tell me privately before we leave. It's also important that you carry your own medicine, not leave it in the van. An inhaler in the car park is useless at the lake.\n\n**Dana:** I'm allergic to bee stings. I've got an injection pen.\n\n**Ruslan:** Thank you, Dana. Then I'd suggest that you keep it in the top pocket of your backpack, and that you show my assistants where it is. If you need it, every second counts.\n\n**Dana:** I'll do that now.\n\n**Ruslan:** Weather. The forecast is good until about three o'clock, then there's a chance of storms. That's why we're starting early, and that's why I insist that we leave the lake by one o'clock, whatever happens. If I say we're going down, we're going down — even if the sky looks perfectly blue.\n\n**Laura:** And if the sky is perfectly blue and the lake is beautiful and I've only eaten two sandwiches?\n\n**Ruslan:** Then you eat the other two on the way down. Any questions?\n\n**Dana:** Just one. What should we do if we see a bear?\n\n**Ruslan:** Stay calm, stay together, and let me do the talking. In ten years, I've seen three bears, and all of them were more interested in leaving than in us. Right — water bottles out, let's check them, and then we go. Enjoy the day, and remember: the summit is optional. Coming home is not.",
    ),
    quiz("Listen and choose.", [
      { q: "What should someone do if they feel dizzy or sick?", options: ["*tell Ruslan immediately", "wait until the next stop", "drink more water and continue"] },
      { q: "Why should people drink even if they're not thirsty?", options: ["*At altitude, thirst comes after dehydration has started.", "The water is heavy to carry.", "Ruslan has extra bottles."] },
      { q: "What is the most important rule of the day?", options: ["*The group stays together.", "Everyone carries three liters of water.", "Nobody takes photos."] },
      { q: "Why does Dana need to keep her injection pen in the top pocket?", options: ["*If she's stung, every second counts.", "It must stay cold.", "Ruslan wants to check it."] },
      { q: "Why must the group leave the lake by one o'clock?", options: ["*There's a chance of storms in the afternoon.", "The van leaves at two.", "It gets dark early."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The hike to the lake takes about three and a half hours.", true],
      ["Aibek will walk at the front of the group.", false],
      ["Last year, a man got lost for four hours after leaving the path.", true],
      ["Medicines can be left in the van.", false],
      ["Ruslan has seen three bears in ten years.", true],
      ["Ruslan says reaching the summit is the most important goal.", false],
    ]),
    gaps(
      "Complete the sentences from the briefing.",
      "1. It's essential that you [tell] me immediately.\n2. I insist that nobody [continue] upwards with those symptoms.\n3. It's advisable that you [drink] a little every half an hour.\n4. It's vital that the last person in the group always [be] able to see someone in front of them.\n5. I'd suggest that you [keep] it in the top pocket of your backpack.\n6. I insist that we [leave] the lake by one o'clock, whatever happens.",
    ),
    text("Talk about the listening.", "- Which symptoms should hikers report immediately? What happens then?\n- What does Ruslan say about water?\n- What's the most important safety rule for you on a hike?"),
    suggested("**Answers:** *A headache that gets worse, dizziness or feeling sick — that person goes down with an assistant, and nobody argues; \"the mountain will still be here next week\". Each person should bring two liters; extra bottles are in the van and he strongly recommends taking one.*\n\n**Sample opinion:** *Tell someone your route — and turn back in time.*"),
  ]),

  section("Let's talk: The professional's advice", [
    text(
      "Give formal recommendations 📋",
      "Choose a role and give **four formal recommendations** (1–2 minutes). Then your teacher asks questions — answer as the professional.\n\n- 🩺 **A doctor** to a patient who works 12 hours a day and sleeps five.\n- 🏔️ **A safety instructor** to a group of teenagers going camping.\n- 💼 **A manager** to a team that's about to launch a big project.\n- 🍎 **A sports coach** to a team before an important match.\n\nUse: *I'd recommend that you… / It's essential that… / I must insist that you not… / It's advisable that…*\n\nThen say the same advice **like a friend**: *You'd better… / If I were you, I'd…* — and compare.",
    ),
    suggested("**Sample recommendations (doctor):** *I would recommend that you reduce your working hours. It's essential that you sleep at least seven hours. I suggest that you not check emails after nine. It's vital that you take regular breaks.*\n\n**Your questions:** *But I can't change my job — what then? Is it really dangerous?*\n\n**Check:** the subjunctive: *recommend that you reduce, essential that he be*."),
    tip("The contrast between formal and friendly is the point: the subjunctive belongs in formal speech, letters and instructions. Correct *I suggest that he goes / to go* → *that he go* in the formal version, but accept *I suggest he goes* as normal informal English. In a group: students take turns in role, others ask difficult questions."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "The doctor recommended that she ___ more water.", options: ["*drink", "drinks", "to drink"] },
      { q: "It's vital that he ___ told.", options: ["*be", "is", "will be"] },
      { q: "I insist that you ___ drive tonight.", options: ["*not", "don't", "won't"] },
      { q: "An illness that lasts for years is ___.", options: ["*chronic", "acute", "run-down"] },
    ]),
    box(
      "Phrase of the day: an apple a day keeps the doctor away",
      "🍎 An old English saying: eating healthily keeps you well. Dr. Omarov would add: *…but only if you actually eat the apple.*\n\n*What health advice do you follow — and which do you ignore?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- check what you know about health — myths and facts 🩺\n- give formal advice and recommendations: *I suggest that he see… It's vital that she not…* 📋\n- play doctor, safety instructor or manager — and sound professional 🧑‍⚕️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Hunting down the subjunctive.", "LkxwmoJZwtk"),
      choose(
        "Choose.",
        "1. I suggest that he [*apply/applies/applying] for the job.\n2. It's crucial that she [*not miss/doesn't miss/not misses] the deadline.\n3. They demanded that the manager [*resign/resigns/resigning].\n4. It's important that every child [*be/is being/being] vaccinated.\n5. The teacher recommended that we [*read/reading/to reading] more in English.\n6. She insisted that he [*not tell/didn't tell/not tells] anyone.\n7. It's imperative that the report [*be finished/is finishing/be finishing] by Friday.\n8. My doctor advised me [*to rest/that I resting/resting].",
      ),
      gaps(
        "Complete with the right form of the verb in brackets.",
        "1. It's essential that the patient [take] the full course of antibiotics. (take)\n2. I recommend that she [not lift] anything heavy for a month. (not / lift)\n3. The safety rules require that every climber [wear] a helmet. (wear)\n4. It's vital that the results [be checked] twice. (check — passive)\n5. He suggested that we [meet] at the café. (meet)\n6. It's advisable that you [book] in advance. (book)",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["chronic", "lasting a long time"],
        ["alleviate", "make less painful"],
        ["exacerbate", "make an illness worse"],
        ["adhere to", "follow exactly"],
        ["a relapse", "becoming ill again"],
        ["be on the mend", "be getting better"],
      ]),
      write(
        "Your company or school wants to improve people's health. Write a report (220–260 words) to the director with formal recommendations: what the problem is, what should be done, and why. Use at least five examples of the subjunctive.",
        220,
        { read: "*Structure:* Introduction · Current situation · Recommendations · Conclusion. Useful: *It is essential that… / I would recommend that… / It is advisable that staff… / It is vital that no one…*" },
      ),
      record("Record a 1–2 minute safety briefing for an activity you know well (a hike, a trip, a sports event, a school excursion). Use formal recommendations. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
