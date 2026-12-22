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

// 5.3 Mind over matter? — skills lesson and an OXFORD-STYLE DEBATE: "This house believes that companies should be responsible for their employees' mental health". No new grammar; review of the subjunctive (5.1) and concession / -ever words (5.2). V: mind and body (the power of suggestion, a self-fulfilling prophecy, holistic, a stigma, an employee assistance program…). Main format: guess the results + a long reading (placebo, nocebo and stress, ~750 words) + TED-Ed video + a long listening (a radio discussion: Kenji and Asel on mental health at work, ~4:00) + the debate by the rules of 2.3.
// Facts checked: Henry Beecher, "The Powerful Placebo" (JAMA, 1955) — claimed that about 35% of patients improved with a placebo; later researchers argued that part of this was natural recovery. Kaptchuk et al. (PLoS ONE, 2010) — 80 patients with irritable bowel syndrome; those who knowingly took "placebo pills" reported adequate relief more often after three weeks (59%) than those with no treatment (35%). Nocebo effect — patients given a placebo in trials often report the side effects they were warned about. Kiecolt-Glaser et al. (The Lancet, 1995) — a small wound took about 24% longer (around nine days) to heal in women caring for relatives with dementia than in a control group. WHO (2022, guidelines on mental health at work) — an estimated 12 billion working days are lost every year to depression and anxiety, costing nearly US$1 trillion in lost productivity.
// Warm-up format: guess the results (quiz) — after an order task in 5.2. Characters: Kenji (no meetings after two), Asel (two bakeries, small business), a radio host.
export default lesson("c1-5.3", "Mind over matter?", () => [
  section("Warm-up: Guess the result", [
    box(
      "Today you will…",
      "- find out how our thoughts can change what happens in our bodies 🧠\n- hear an employer and a manager argue about mental health at work 🎙️\n- debate: *This house believes that companies should be responsible for their employees' mental health.* ⚖️",
    ),
    quiz("Real studies — guess the result! 🔬", [
      { q: "In a 2010 study, patients were told openly that their pills contained no medicine. What happened?", options: ["*Many still felt better than patients with no treatment.", "Nobody felt any better.", "They all felt worse."] },
      { q: "In a 1995 study, how did long-term stress affect how fast a small wound healed?", options: ["*It healed about a quarter more slowly.", "It healed faster.", "There was no difference."] },
      { q: "According to the WHO, about how many working days are lost every year because of depression and anxiety?", options: ["*about 12 billion", "about 12 million", "about 12 thousand"] },
      { q: "Patients in drug trials who receive a placebo often…", options: ["*report the side effects they were warned about", "never report any side effects", "refuse to continue"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Which result surprised you most? Do you believe it?\n- Have you ever felt better (or worse) just because you expected to?\n- Do you think your workplace or school cares about people's mental health? How can you tell?",
    ),
    suggested("**Sample answers:**\n- *That fake pills worked even when people knew they were fake!*\n- *Yes — I felt less pain after an injection that was just water.*\n- *Partly — they offer counselling, but nobody talks about stress openly.*"),
    tip("All four results come from the reading. Don't explain them yet — let the student guess and argue. Keep the last question for the debate."),
  ]),

  section("Vocabulary: Mind and body", [
    words("Mind and body", [
      ["the power of suggestion", "💭 the ability of words and expectations to change how we feel", "Never underestimate the power of suggestion."],
      ["a self-fulfilling prophecy", "🔮 an expectation that makes itself come true"],
      ["holistic", "🌿 treating the whole person — body, mind and lifestyle"],
      ["a stigma", "🏷️ shame or disapproval connected with something"],
      ["psychosomatic", "🧠 (physical symptoms) caused or made worse by the mind"],
      ["susceptible to", "🦠 easily affected or harmed by something"],
      ["wreak havoc on", "🌪️ cause serious damage or disorder"],
      ["mindfulness", "🧘 paying calm attention to the present moment"],
      ["an employee assistance program", "🤝 free, confidential support a company offers its staff"],
      ["work yourself into the ground", "⛏️ work so hard that you become exhausted or ill"],
      ["a duty of care", "⚖️ a legal or moral responsibility to protect people"],
      ["presenteeism", "🪑 working while ill or too exhausted to work well"],
    ]),
    match("Match the sentences and the words.", [
      ["“There's still shame about saying you see a therapist.”", "a stigma"],
      ["“He came to work with a fever and did nothing useful all day.”", "presenteeism"],
      ["“I was sure I'd fail the interview, so I didn't prepare — and I failed.”", "a self-fulfilling prophecy"],
      ["“The company offers six free sessions with a counselor.”", "an employee assistance program"],
      ["“Employers must keep their staff safe from harm.”", "a duty of care"],
      ["“Her headaches got worse every time she was under pressure.”", "psychosomatic"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Ten minutes of [mindfulness] every morning helps me focus.\n2. Long-term stress makes you more [susceptible] to colds.\n3. If you keep working every weekend, you'll work yourself into the [ground].\n4. Night shifts can wreak [havoc] on your sleep.\n5. Our clinic takes a [holistic] approach: body, mind and lifestyle.\n6. Telling patients that a pill is strong can make it work better — that's the power of [suggestion].",
    ),
    text("Use the new words. 🗣️", "- Have you seen a self-fulfilling prophecy in action?\n- Does mindfulness work for you, or is it overhyped?\n- How can stress wreak havoc on the body?"),
    suggested("**Sample answers:**\n- *A student told he was bad at maths stopped trying — and got worse.*\n- *It helps me, but it's not magic.*\n- *Headaches, poor sleep, stomach problems.*"),
  ]),

  section("Reading: The pill that isn't a pill", [
    tip("A long text (~750 words). First reading — 7 minutes: *Can the mind really change the body? How careful is the writer?* Then the tasks. Ask the student to mark arguments they could use in the debate."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Beecher's famous figure of 35% has never been questioned.", false],
        ["In the 2010 study, patients were told that their pills contained no medicine.", true],
        ["The writer says placebos can cure serious diseases like cancer.", false],
        ["Nocebo effects can make people feel side effects of a pill with no medicine.", true],
        ["In the 1995 study, the stressed group's wounds healed faster.", false],
        ["The writer thinks the link between mind and body is a reason to stop treating illnesses with medicine.", false],
      ],
      {
        read: [
          "## 💊 The pill that isn't a pill",
          "For centuries, doctors have known something slightly embarrassing: sometimes patients get better after being given a treatment that, chemically speaking, does nothing at all. A sugar pill, an injection of salt water, even fake surgery. This is the *placebo effect*, and modern medicine has a complicated relationship with it. Whatever we think of it, it refuses to go away.",
          "In 1955, the American anesthesiologist Henry Beecher published a short article called *The Powerful Placebo*. Looking at a number of studies, he concluded that about 35 percent of patients improved after receiving a placebo. The figure became famous and was repeated for decades. Later researchers, however, pointed out a problem: many patients get better anyway, simply because illnesses often improve on their own. Some of what Beecher called the placebo effect was probably just natural recovery. The real effect, it now seems, is smaller and more specific than he believed — strongest for symptoms like pain, nausea and fatigue, and much weaker, if present at all, for things like tumors or infections.",
          "Even so, the effect is real, and sometimes surprising. In 2010, a team led by Ted Kaptchuk at Harvard tried something that sounded almost absurd. They gave patients with irritable bowel syndrome — a painful, long-term condition — bottles of pills clearly labeled \"placebo\". The patients were told openly that the pills contained no medicine, but that placebos had helped people in other studies. After three weeks, 59 percent of them reported adequate relief, compared with 35 percent of a group who received no treatment. The researchers were careful to call their study small, and later work has produced mixed results. But the idea that a placebo might help even when you know it is a placebo has fascinated scientists ever since.",
          "The mind can work in the opposite direction too. The *nocebo effect* is the placebo's dark twin: if we expect to be harmed, we are more likely to feel harm. In drug trials, patients who receive a placebo often report exactly the side effects they were warned about — headaches, dizziness, sickness — from pills that contain nothing. Doctors are now discussing how to explain side effects honestly without accidentally causing them.",
          "Expectations are only part of the story. Long-term stress also seems to change what happens in our bodies. In a well-known study published in *The Lancet* in 1995, the psychologist Janice Kiecolt-Glaser and her colleagues made a tiny, standard wound on the arms of two groups of women. One group had been caring for a relative with dementia for years; the other had not. The carers' wounds took about 24 percent longer to heal — roughly nine extra days. Stress, it appeared, had slowed down the body's ability to repair itself.",
          "None of this means that we can think ourselves out of illness. \"Mind over matter\" is a dangerous slogan when it is used to suggest that sick people simply aren't trying hard enough. Much as we might like to believe it, a positive attitude does not cure serious diseases, and it would be cruel to blame patients for not being cheerful enough. What the research does suggest is more modest: our thoughts, expectations and circumstances are part of our health, not separate from it.",
          "This has practical consequences. A doctor who listens, explains and reassures may, in some cases, be delivering a real part of the treatment. A patient who understands why a medicine is needed may feel its benefits more. And an environment that causes chronic stress — an impossible job, constant financial worry, an unsafe home — may be doing physical damage, not just making people unhappy.",
          "That last point has made its way into the workplace. According to the World Health Organization, depression and anxiety cost the global economy an estimated 12 billion working days every year, and nearly a trillion dollars in lost productivity. Some employers have responded with counseling programs, mental health days and training for managers. Others argue that a person's mental health is their own private business, and that companies are neither qualified nor entitled to manage it.",
          "Whoever is right about that question, the old division between \"real\" physical illness and \"imaginary\" mental suffering looks increasingly hard to defend. The mind doesn't rule the body. But it is not a passenger either. 🧠",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What was the problem with Beecher's figure, according to later researchers?", options: ["*Some patients would have recovered anyway.", "He invented the data.", "His studies were too large."] },
      { q: "What made the 2010 study unusual?", options: ["*Patients knew they were taking a placebo.", "Patients were given real medicine.", "It lasted ten years."] },
      { q: "Why does the writer call “mind over matter” a dangerous slogan?", options: ["*It can be used to blame sick people for not trying hard enough.", "It's too old.", "It encourages people to see doctors."] },
      { q: "What does the WHO figure show?", options: ["*Mental health problems have a huge cost for work and the economy.", "Most workers are depressed.", "Companies spend too much on health."] },
      { q: "What is the writer's main conclusion?", options: ["*Mind and body are connected, but the mind doesn't control everything.", "The mind controls the body completely.", "Mental illness is imaginary."] },
    ]),
    gaps(
      "Find words in the article.",
      "1. a feeling that you are going to be sick: [nausea]\n2. great tiredness: [fatigue]\n3. a short, memorable phrase used in advertising or politics: a [slogan]\n4. not large or impressive; limited: [modest]\n5. tell someone not to worry: [reassures/reassure]\n6. having the right to do something: [entitled]",
    ),
    text("Talk about the text.", "- What did Beecher claim in 1955? How did later researchers view his figure?\n- Is it ever ethical to prescribe a placebo knowingly?\n- Would an \"honest placebo\" — one you know is fake — work on you?"),
    suggested("**Sample answers:**\n- *About 35% of patients improved on placebo — later researchers thought his figure was exaggerated.*\n- *Perhaps, if it's honest and there's no effective alternative.*\n- *Possibly — the ritual of taking something seems to matter.*"),
  ]),

  section("Video: The power of the placebo effect", [
    video("Watch: TED-Ed — The power of the placebo effect (Emma Bryce).", "z03FQGlGgo0"),
    text(
      "After the video: talk about it.",
      "- What factors can make a placebo stronger, according to the video?\n- How does the video explain the placebo effect in the brain?\n- Is it ethical for a doctor to give a patient a placebo without telling them? What about the 2010 study, where patients knew?\n- How could you use the video as evidence in today's debate?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Size, color, price, injections versus pills, and the doctor's confidence.*\n- *Expectation releases the brain's own painkillers.*\n- *Without telling — not really ethical. In open-label studies, patients knew and still felt better.*\n- *As evidence that the mind strongly affects health.*"),
    tip("Ask the student to summarize the video in 4–5 sentences using hedging from module 3: *It would appear that… The video seems to suggest that…* Then connect it with the reading."),
  ]),

  section("Listening: Whose problem is it?", [
    tip("A long listening — about 4 minutes. A radio discussion: Kenji, a team leader at a tech company, and Asel, who owns two bakeries, discuss whether employers are responsible for their employees' mental health. First listen: *What does each of them think?* Second listen: the tasks. Note arguments for the debate."),
    ...listening(
      "Listen to a radio discussion about mental health at work.",
      "**Host:** Good evening. Tonight's question divides a lot of people: should employers be responsible for their employees' mental health? With me are Kenji, who leads a team at a tech company, and Asel, who runs two bakeries. Kenji, you've introduced some unusual rules at work. Why?\n\n**Kenji:** Because I watched good people burn out. A few years ago, one of our best developers came to work every day, sat at his desk and produced almost nothing. We thought he'd lost interest. In fact, he was exhausted and quite seriously depressed. He was there in body, not in mind. That's called presenteeism, and it's arguably more expensive than sick leave.\n\n**Host:** So what did you change?\n\n**Kenji:** Small things, mostly. No meetings after two. No messages after seven. Every employee can have six free, confidential sessions with a counselor, and managers are trained to notice when someone's struggling. I'd insist that none of this be seen as charity. It's good management. Tired, anxious people make worse decisions.\n\n**Host:** Asel, you're nodding — but I understand you're not completely convinced.\n\n**Asel:** I agree with almost everything Kenji says. My problem is the word \"responsible\". I have fourteen employees. I care about every one of them. When my head baker's mother was ill, I gave her a month off, paid. But I'm a baker, not a psychologist. If something goes wrong in someone's private life — a divorce, a family illness — how can I be responsible for that?\n\n**Kenji:** I don't think anyone's asking you to fix their divorce.\n\n**Asel:** No, but \"responsible\" sounds like if someone is depressed, it's my fault. Much as I'd like to protect everyone, I can't. And for a small business, things like counseling programs are expensive. A large tech company can afford them. A bakery with two branches — sometimes not.\n\n**Host:** That's a fair point, Kenji. Is this only realistic for big companies?\n\n**Kenji:** Partly. But a lot of it costs nothing. Not sending messages at midnight is free. Asking someone \"How are you, really?\" is free. Not making people work six days a week for months is free — well, it costs some overtime. The question isn't whether every company can afford a counselor. It's whether the company makes people ill.\n\n**Asel:** That I completely agree with. If the job itself is destroying someone's health — impossible hours, a manager who shouts — then yes, the employer is responsible. That's not mental health, that's just decency.\n\n**Host:** So where exactly do you disagree?\n\n**Asel:** On privacy, I think. Some companies now ask employees to fill in questionnaires about their mood, or to use apps that track their stress. I'd find that creepy. Whatever my employees feel at home is their business, unless they choose to tell me.\n\n**Kenji:** I agree with that, actually. Support should be offered, never forced. In our company, nobody knows who uses the counseling sessions — not even me. That's essential. If people think it'll appear in their performance review, they won't use it.\n\n**Host:** There's still a stigma, then?\n\n**Kenji:** Definitely. In many places, saying you're seeing a therapist is still more embarrassing than saying you've broken your leg. That needs to change.\n\n**Asel:** Strange as it may sound, I think small businesses are sometimes better at this. In a bakery, everyone sees everyone. If someone's not okay, we notice. There's no app. There's tea.\n\n**Host:** Final question. If there were a law requiring every company to provide mental health support, would you support it?\n\n**Kenji:** For large companies, yes.\n\n**Asel:** Only if it were realistic for small ones too. Otherwise it would just be another form to fill in.\n\n**Host:** Kenji, Asel, thank you both.",
    ),
    quiz("Listen and choose.", [
      { q: "What happened to Kenji's developer?", options: ["*He came to work but was exhausted and depressed.", "He left the company.", "He took a long holiday."] },
      { q: "Why is Asel unhappy with the word “responsible”?", options: ["*It suggests she's to blame for problems in people's private lives.", "She doesn't care about her staff.", "She thinks it's too weak."] },
      { q: "What does Kenji say costs nothing?", options: ["*not sending messages at midnight and asking people how they really are", "counseling programs", "training managers"] },
      { q: "What do Kenji and Asel agree about?", options: ["*Support should be offered, never forced, and must stay private.", "Every company needs a mood app.", "Small businesses should pay for therapy."] },
      { q: "Why does Asel think small businesses can be good at this?", options: ["*Everyone sees everyone, so people notice when someone isn't okay.", "They have more money.", "They have no stress."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Kenji's employees can have six free sessions with a counselor.", true],
      ["Asel has forty employees.", false],
      ["Asel gave her head baker a month of paid leave.", true],
      ["Kenji knows which employees use the counseling sessions.", false],
      ["Asel would like her employees to use stress-tracking apps.", false],
      ["Kenji would support a law for large companies.", true],
    ]),
    gaps(
      "Complete the sentences from the discussion.",
      "1. I'd insist that none of this [be] seen as charity.\n2. [Much] as I'd like to protect everyone, I can't.\n3. [Whatever] my employees feel at home is their business.\n4. Support should be [offered], never forced.\n5. There's still a [stigma], then?\n6. [Strange] as it may sound, I think small businesses are sometimes better at this.",
    ),
    text("Talk about the listening.", "- What is presenteeism? What did Kenji change at work?\n- What's Asel's problem with the word \"responsible\"?\n- Who do you agree with? Why?"),
    suggested("**Answers:** *Being at work in body but not in mind — e.g. an exhausted, depressed developer; it may cost more than sick leave. No meetings after two, no messages after seven, six free counseling sessions, trained managers. Asel cares about her staff but feels a small business can't be responsible for everything.*\n\n**Sample opinion:** *Kenji — small changes make a big difference.*"),
  ]),

  section("Debate preparation", [
    table("oxford-debate"),
    sort("Which side does each argument support? Sort. 🧩", {
      "✅ for the motion": [
        "Work can cause stress, so employers share responsibility.",
        "Presenteeism and burnout cost companies money.",
        "Managers can notice problems early.",
        "Confidential support helps people who can't afford therapy.",
        "Companies already have a duty of care for physical safety.",
      ],
      "❌ against the motion": [
        "Mental health is private, not the employer's business.",
        "Small businesses can't afford programs.",
        "Managers aren't trained psychologists.",
        "Mood-tracking apps can invade privacy.",
        "Responsibility should lie with healthcare systems, not employers.",
      ],
    }),
    table("poi-language"),
    tip("TEACHER NOTES — the second Oxford-style debate (rules from 2.3). First vote now. ONE-TO-ONE: toss a coin for sides; offer 1–2 Points of Information in the student's opening. IN A GROUP: two teams of 2–3, the rest are the audience. TIMES: preparation 8 min · openings 3 min · rebuttal prep 1 min · rebuttals 2 min · questions from the floor 2 min · reply speeches 2 min · second vote and feedback 4 min. Use the Timer. Encourage evidence from the reading (WHO figure, the 1995 study), the video and the radio discussion."),
  ]),

  section("Your debate", [
    text(
      "Debate: This house believes that companies should be responsible for their employees' mental health ⚖️",
      "1. **First vote** — agree, disagree or undecided?\n2. **Prepare (8 min):** three arguments with evidence; two expected arguments from the other side.\n3. **Opening speeches (3 min each)** — with Points of Information.\n4. **Rebuttals (2 min each).**\n5. **Questions from the floor (2 min).**\n6. **Reply speeches (2 min each)** — the main clash, no new arguments.\n7. **Second vote** — who changed their mind?\n\nTry to use: *It is essential that employers… / I would insist that… / Whatever the cost… / Much as I sympathize with… / Admittedly…, however…*",
    ),
    suggested("**Proposition — sample:** *Healthier, less stressed employees are more productive; it's cheaper than sick leave; companies have a duty of care.*\n\n**Opposition — sample:** *Health is a personal matter; companies shouldn't intrude in private life; the money should go to fair pay and reasonable hours instead.*\n\n**Your role:** take the other side; use POIs and ask for evidence."),
    tip("Scoring (1–5 each): arguments and evidence · structure · rebuttal and POIs · language range (subjunctive, concession, hedging) · delivery. One strength and one thing to improve. Compare the first and second votes."),
  ]),

  section("Module review: subjunctive and concession", [
    choose(
      "Choose.",
      "1. The doctor insisted that he [*rest/rests/resting] for a week.\n2. It's essential that no one [*be/is/being] left behind.\n3. [*However/Whatever/Whenever] hard it is, don't give up.\n4. [*Much as/As much/Much] I admire her, I disagree.\n5. Tired [*as/so/very] they were, they kept walking.\n6. I recommend that she [*not take/doesn't take/not takes] the job.\n7. [*Whoever/However/No matter] you ask, you'll get a different answer.\n8. The results were mixed. [*Even so/Even though/Even], the idea is fascinating.",
    ),
    drag(
      "Complete the paragraph with the words.",
      "It is vital that every employee [have] access to support. [Whatever] their job, people need rest. [Much] as managers may want to help, they are not therapists, so it is essential that the company [provide] confidential counseling. [However] small the business, some steps are free. Difficult [as] it may be, we must also talk openly about stress.",
      ["has", "provides", "Whoever"],
    ),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "A pill with no active ingredient is a ___.", options: ["*placebo", "prescription", "dose"] },
      { q: "An expectation that makes itself come true is a self-fulfilling ___.", options: ["*prophecy", "promise", "prediction"] },
      { q: "Working while too ill to work well is ___.", options: ["*presenteeism", "absenteeism", "burnout"] },
      { q: "Who wins an Oxford-style debate?", options: ["*the side that changes more minds", "the side with more evidence", "the louder side"] },
    ]),
    box(
      "Phrase of the day: mind over matter",
      "🧠 The idea that the mind can control physical problems. Today's lesson suggests a better version: *mind and matter — together.*\n\n*Has today's debate changed your mind?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out how our thoughts can change what happens in our bodies 🧠\n- hear an employer and a manager argue about mental health at work 🎙️\n- debate: *This house believes that companies should be responsible for their employees' mental health.* ⚖️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Module 5 review: complete the sentences.",
        "1. The doctor suggested that she [see] a specialist. (see)\n2. It's vital that the patient [not eat] before the operation. (not / eat)\n3. [Whatever] happens, stay calm.\n4. [However] tired you are, take a short walk every day.\n5. Much [as] I'd like to help, I'm too busy.\n6. Try as I [might], I couldn't sleep.\n7. They insisted that the report [be] published. (be)\n8. Strange [as/though] it may seem, I love exams.",
      ),
      match("Match the words and the meanings.", [
        ["the power of suggestion", "the effect of expectations on how we feel"],
        ["a stigma", "shame connected with something"],
        ["presenteeism", "working while too ill to work well"],
        ["holistic", "treating the whole person"],
        ["a duty of care", "a responsibility to protect people"],
        ["mindfulness", "calm attention to the present"],
      ]),
      trueFalse("Correct or not?", [
        ["It's essential that she be informed.", true],
        ["I suggest that he takes a break.", false],
        ["However hard I try, I can't relax.", true],
        ["Although tired as she was, she continued.", false],
        ["Whatever you decide, I'll help you.", true],
      ]),
    ],
    "Homework: Module review",
  ),
  homework(
    [
      write(
        "Write the reply speech for your side of the debate (220–260 words): explain the main clash, why your side won it, and answer the strongest argument of the other side. No new arguments!",
        220,
        { read: "*Useful:* The main clash in this debate was… · My opponents claimed that…, but… · Even on their own terms… · It is essential that… · Whatever the cost…" },
      ),
      record("Record your reply speech (about 2 minutes). Speak — don't read every word. 🎤", 150),
    ],
    "Homework: Writing and speaking",
  ),
]);
