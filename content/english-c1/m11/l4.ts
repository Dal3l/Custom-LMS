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

// 11.4 Practical: Oxford-style debate — a full debate with the new rules: Points of Information, questions from the floor, reply speeches, a vote before and after, judging (matter, manner, method). Motion: "This house believes that globalization has done more harm than good to local cultures." Link to C1 Advanced Speaking Parts 3–4. V: debate and logic (adjudicate, undecided, a straw man, a red herring, a sweeping generalization, cherry-pick, beg the question, the crux, airtight, far-fetched, anecdotal, tip the balance). Main format: Oxford Union facts (quiz) + a reading (Laura: notes from the judge's chair, ~720 words) + a long listening (the end of a club debate: two reply speeches and the vote, ~3:30) + the full debate; BBC Learning English video at home.
// Facts checked: the Oxford Union debating society was founded in 1823; on 9 February 1933 it passed the motion "This House will in no circumstances fight for its King and Country" by 275 votes to 153, and Winston Churchill publicly condemned it; members traditionally vote by leaving the chamber through doors marked "Ayes" and "Noes"; "This house" refers to the debating chamber and its members.
// Vocabulary checked against A1–B2 and C1 modules 1–11.3: no repeats ("rebuttal", "concede", "the burden of proof", "a slippery slope", "unfounded", "a verdict", "sway" avoided — used before).
// Warm-up format: quiz (Oxford Union facts) — after true / false in 11.3. Characters: Laura (the reading; she judges debates at a club in Almaty), Lucas and Aliya (reply speakers), the Chair.
export default lesson("c1-11.4", "Practical: Oxford-style debate", () => [
  section("Warm-up: The house divides", [
    box(
      "Today you will…",
      "- find out how the world's most famous debating society votes 🏛️\n- spot weak arguments: straw men, red herrings, cherry-picked facts 🕵️\n- take part in a full Oxford-style debate — with reply speeches and a vote before and after ⚖️",
    ),
    quiz("The Oxford Union: choose. 🏛️", [
      { q: "When was the Oxford Union debating society founded?", options: ["*1823", "1623", "1923"] },
      { q: "In 1933, the Union voted that it would “in no circumstances fight for its King and Country”. What was the result?", options: ["*The motion passed, 275 votes to 153.", "The motion lost by one vote.", "The vote was canceled."] },
      { q: "How do members traditionally vote?", options: ["*by leaving through doors marked “Ayes” and “Noes”", "by raising their hands", "by secret online ballot"] },
      { q: "In a motion, what does “This house” mean?", options: ["*the debating chamber and its members", "the government", "the university"] },
    ]),
    text(
      "Talk to your teacher.",
      "- The 1933 vote caused a scandal; Churchill called it “shameful”. Should a student debate be taken so seriously?\n- Does winning a debate mean you're right? What else could it mean?\n- What's the best argument you've ever heard — or the worst?",
    ),
    suggested("**Sample answers:**\n- *It's only students — but debates show what young people think, so maybe.*\n- *Not necessarily — it might mean you argued better.*\n- *The best: \"If you can't explain it simply, you don't understand it well enough.\"*"),
    tip("The 1933 “King and Country” debate is a good reminder that a debate vote measures persuasion in the room, not truth. That's why today's judging looks at matter, manner and method — not only at who the audience agreed with."),
  ]),

  section("Vocabulary: Debate and logic", [
    words("Arguments, good and bad", [
      ["adjudicate", "⚖️ officially judge a competition or a dispute", "Two teachers will adjudicate the final."],
      ["undecided", "🤷 not yet having an opinion"],
      ["a straw man", "🧍 a weak version of your opponent's argument that you attack instead of the real one"],
      ["a red herring", "🐟 an irrelevant point that distracts from the real issue"],
      ["a sweeping generalization", "🧹 a statement that is too broad to be true"],
      ["cherry-pick", "🍒 choose only the facts that support your view"],
      ["beg the question", "🔁 assume the thing you're trying to prove"],
      ["the crux", "🎯 the most important point of a problem"],
      ["airtight", "🔒 so strong that it can't be questioned (about an argument)"],
      ["far-fetched", "🚀 very unlikely to be true"],
      ["anecdotal", "🗨️ based on personal stories, not research"],
      ["tip the balance", "⚖️ be the thing that decides the result"],
    ]),
    match("Match the arguments and the problems.", [
      ["“My opponents want to close all borders and ban foreign food.” (They didn't say that.)", "a straw man"],
      ["“All young people only care about their phones.”", "a sweeping generalization"],
      ["“My cousin moved abroad and was miserable, so emigration is a mistake.”", "anecdotal"],
      ["“We're discussing schools, but let's talk about how bad the traffic is.”", "a red herring"],
      ["“Globalization is harmful because it does harm.”", "beg the question"],
      ["Using only the two years when tourism fell, and ignoring the other twenty.", "cherry-pick"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Many voters were still [undecided] before the final speeches.\n2. The [crux] of the matter is who pays.\n3. Their case was [airtight]: every claim was supported by evidence.\n4. The idea that robots will replace all teachers by next year is rather [far-fetched].\n5. In the end, one example from the reply speech seemed to [tip] the balance.\n6. Three experienced judges were invited to [adjudicate] the debate.",
    ),
    tip("Pronunciation: *aDJUdicate, unDEcided, CHERry-pick, AIRtight, far-FETCHED, anecDOtal*. In debates, name fallacies politely: *With respect, that's a bit of a straw man — we never said… · That's an interesting point, but it's a red herring.*"),
  ]),

  section("Reading: Notes from the judge's chair", [
    tip("A text of ~720 words. First reading — 6 minutes: *What does Laura look for when she judges a debate?* Then the tasks."),
    trueFalse(
      "Read Laura's notes. True or false?",
      [
        ["Laura judges mainly by deciding which side she personally agrees with.", false],
        ["She divides her judging into matter, manner and method.", true],
        ["According to Laura, a reply speech should introduce one strong new argument.", false],
        ["The best reply speakers talk about the debate, not just the topic.", true],
        ["Laura thinks the audience vote tells you exactly who was right.", false],
        ["She advises speakers to accept at least one Point of Information.", true],
      ],
      {
        read: [
          "## ⚖️ Notes from the judge's chair",
          "*by Laura, who adjudicates debates at a students' club in Almaty*",
          "Every month or so, I'm asked to adjudicate a debate at our students' club. And every month, someone comes up to me afterwards and asks the same thing: \"But who was right?\" My honest answer is that I don't know, and it isn't my job to know. My job is to decide who debated better. Those are not the same thing at all.",
          "I judge in three areas, which debaters call matter, manner and method. Matter is what you say: your arguments, your evidence and your examples. Manner is how you say it: your voice, your confidence, your eye contact, your range of language. Method is how you organize it: the structure of your speech, how well you respond to the other side, and how you handle Points of Information. A team with weaker evidence but brilliant structure can beat a team with excellent facts presented in a chaotic way.",
          "On matter, the most common problem is not too few arguments but too many weak ones. Speakers cherry-pick a statistic, add an anecdotal story about a cousin and finish with a sweeping generalization about \"all young people\". Each piece sounds convincing for ten seconds. Put together, they're far from airtight. Two arguments, well supported and properly explained, are worth more than six slogans.",
          "On method, the skill that separates good debaters from great ones is listening. Weak speakers deliver the speech they prepared, whatever the other side has said. Strong speakers respond. They take the other side's best argument, not their worst, and deal with it directly. Attacking a straw man — a weaker version of what your opponent said — may win applause from your friends, but judges notice. So do undecided members of the audience.",
          "Points of Information are a test of nerve. I advise speakers to accept at least one. Refusing all of them looks defensive; accepting too many lets the other side take over your speech. The best response to a difficult Point is short and calm: answer it in one sentence, then return to your plan. \"Thank you — and that's exactly why our second argument matters.\"",
          "Then come the reply speeches, which are the part of the debate I find most revealing. A reply speech is not another opening speech. There are no new arguments allowed. Instead, the speaker steps back and tells the judges what the debate was really about. \"This debate came down to two clashes,\" a good reply speaker begins. Then, clash by clash, they explain what each side argued, where the other side failed to respond, and why, on balance, their side came out ahead. A good reply speaker talks about the debate, not just the topic. It's a little like a lawyer's closing statement: everything has already been said, but someone has to show the jury what it means.",
          "Questions from the floor are the moment when the audience joins in, and they often expose what both teams avoided. A student once asked a confident team, very politely, \"Who exactly is harmed by your proposal?\" They had prepared for every argument except the obvious one. The silence that followed was worth more than any statistic. If you're preparing, ask yourself the simplest, most uncomfortable question about your own case — and have an answer ready.",
          "Finally, the vote. In our club, as in the Oxford Union, the audience votes twice: once before the debate and once after. The final number matters less to me than the change. If the room started 70–30 in favor and finished 55–45, the opposition clearly persuaded people, even though they \"lost\". That shift is often the fairest measure of what happened in the room.",
          "Audiences, of course, can be wrong. In 1933, the Oxford Union voted that it would \"in no circumstances fight for its King and Country\". Churchill was furious, and the vote has been debated ever since. Whatever you think of the motion, the result showed what a well-argued case could do to a room on one particular evening. It didn't settle the question, and it was never meant to.",
          "So when students ask me who was right, I tell them to keep thinking about it. A good debate shouldn't end the argument. It should leave you with a better one. 🏛️",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What is “manner”?", options: ["*how you deliver your speech", "what your arguments are", "how your speech is structured"] },
      { q: "According to Laura, what makes great debaters stand out?", options: ["*They listen and respond to the other side's best arguments.", "They speak the fastest.", "They know the most statistics."] },
      { q: "How should a speaker deal with a difficult Point of Information?", options: ["*Answer briefly and calmly, then return to the plan.", "Refuse it.", "Spend a minute answering it."] },
      { q: "Why does Laura care more about the change in the vote than the final number?", options: ["*It shows who actually persuaded the room.", "Final numbers are often counted wrongly.", "Audiences never change their minds."] },
    ]),
    text("Talk about the text.", "- What are matter, manner and method?\n- Why does Laura say \"who was right\" and \"who debated better\" are different things?\n- Which of the three is your strongest area, and which needs the most work?"),
    suggested("**Sample answers:**\n- *What you say, how you say it and how you organize it.*\n- *Judges assess the debating, not the truth of the motion.*\n- *Matter is strongest; manner — eye contact and voice — needs work.*"),
  ]),

  section("Language: The reply speech", [
    table("reply-speech"),
    order(
      "Put Lucas's reply speech in order.",
      [[
        "This debate came down to two clashes: what happens to local businesses, and what happens to local identity.",
        "On the first clash, the Opposition told you that chains create jobs, but they never answered our point about the cafés that close.",
        "On the second, even if you accept their example of Korean food abroad, it doesn't show that small local traditions survive.",
        "So, on balance, we showed real losses, while they only showed that some cultures adapt.",
        "For all these reasons, I'm proud to propose. Thank you.",
      ].join("\n")],
      "lines",
    ),
    sort("Fair debating or a fallacy? Sort. 🧩", {
      "✅ fair": [
        "“Our opponents' strongest point is about jobs. Let's deal with it.”",
        "“According to UNESCO, around 40% of languages are endangered.”",
        "“That's true in big cities, but rural areas tell a different story.”",
        "“Even if we accept your example, it doesn't prove your case.”",
      ],
      "❌ a fallacy": [
        "“They obviously want everyone to live in caves.”",
        "“Everyone in this country hates fast food.”",
        "“My neighbor lost his shop, so globalization destroys everything.”",
        "“Forget culture — have you seen how bad the weather is this year?”",
      ],
    }),
    choose(
      "Choose the best response.",
      "1. You want to offer a POI: [*On that point — how does that apply to small towns?/Stop talking, you're wrong./Wrong! Wrong! Wrong!]\n2. You decline a POI: [*Not at the moment, thank you./No. Sit down./Never. Be quiet.]\n3. You start a reply speech: [*This debate came down to two questions…/Here is our new argument…/I forgot my notes, but…]\n4. You spot a straw man: [*With respect, we never said that. What we said was…/You're lying./That's a stupid lie.]\n5. You concede a point: [*Admittedly, chains create jobs — but…/OK, you win that./Fine, we lose.]\n6. You finish: [*For all these reasons, I'm proud to oppose./That's it, I guess./Er… done?]",
    ),
    drag(
      "Complete the judge's feedback with the words.",
      "Thank you both. On [matter], the Proposition had stronger evidence. On [manner], the Opposition was clearer and more confident. The [crux] of the debate was whether cultures adapt or disappear. The Opposition's reply speech identified the clashes well, but it introduced a new argument, which is not [allowed]. The Proposition [cherry-picked] some statistics, but it was their answer to the last Point of Information that tipped the [balance].",
      ["method", "core", "scale"],
    ),
    tip("Say it right: a reply speech is calm and confident, slower than an opening speech. Pause before each clash: *On the first clash ‖ …* Signpost clearly (*first, second, so, on balance*) and end with a falling tone: *I'm proud to propose ↘.*"),
  ]),

  section("Listening: The final word", [
    tip("A long listening — about 3 minutes 30 seconds. The end of a club debate on the motion *“This house believes that globalization has done more harm than good to local cultures.”* You hear two reply speeches — Lucas for the Proposition, Aliya for the Opposition — and the result. First listen: *Who wins the vote, and who changed the most minds?* Second listen: the tasks."),
    ...listening(
      "Listen to the reply speeches and the result.",
      "**Chair:** We now come to the reply speeches. As always, no new arguments. Lucas, for the Proposition, two minutes.\n\n**Lucas:** Thank you, Chair. This debate came down to two clashes. First: what happens to local businesses when global ones arrive? Second: what happens to local identity? On the first clash, the Opposition told you that global chains create jobs. We agree. But they never answered our central point: those jobs replace the family cafés, workshops and markets that gave a place its character. A barista's job at a chain is still a job — but it isn't a culture. On the second clash, the Opposition gave you a lovely example: Korean food is now popular all over the world. But notice what that example proves. It proves that big, successful cultures travel. It says nothing about small ones. Around the world, hundreds of languages are in danger of disappearing. The Opposition didn't mention them once. So, on balance, we showed you real losses, and they showed you that some cultures — the strongest ones — adapt and survive. That's not a defense of globalization. That's a description of winners. For all these reasons, I'm proud to propose.\n\n**Chair:** Thank you, Lucas. Aliya, for the Opposition, your reply.\n\n**Aliya:** Thank you. Lucas has given you a very elegant summary — of a debate I don't think we had. Let me remind you of the two clashes as they actually happened. On the first, the Proposition's case relied on stories: a café that closed, a cousin's shop. Those stories are real, and they're sad. But they were anecdotal. When we asked, in a Point of Information, whether local businesses as a whole had disappeared, the answer was \"not exactly\". That answer, I think, tipped the balance. On the second clash, the Proposition said that only strong cultures survive. But they ignored our main argument: cultures have always changed through contact. The dumplings in this city came along trade routes centuries ago. Rock music, tea, even the alphabet — all of them arrived from somewhere else. The question in this motion is not whether globalization changes local cultures. Of course it does. The question is whether it has done more harm than good. And on that, the Proposition gave you fear of change, not evidence of harm. We concede that some things are lost. But a culture that never changes isn't protected — it's frozen. For all these reasons, I'm proud to oppose.\n\n**Chair:** Thank you both. Now, the vote. Before the debate, forty-two percent of you supported the motion, thirty-five percent were against, and twenty-three percent were undecided. After the debate: forty-eight percent for, fifty-two percent against, nobody undecided.\n\n**Lucas:** So we lost.\n\n**Aliya:** Only just.\n\n**Chair:** The motion falls. Before the judges speak, one comment from me as Chair: thank you both for taking each other's best arguments seriously. Nobody attacked a straw man tonight, and that made it a real debate rather than two speeches in the same room. But the judges have asked me to point out that the Proposition gained six points, and the Opposition gained seventeen. Both teams changed minds. The judges' feedback will follow after a short break. Thank you all.",
    ),
    quiz("Listen and choose.", [
      { q: "What are the two clashes, according to Lucas?", options: ["*local businesses and local identity", "jobs and wages", "food and music"] },
      { q: "How does Lucas use the Opposition's Korean food example?", options: ["*He says it only proves that strong cultures travel.", "He agrees it proves globalization is good.", "He ignores it."] },
      { q: "What does Aliya say tipped the balance?", options: ["*the Proposition's answer to a Point of Information", "a new statistic", "the Chair's question"] },
      { q: "What is Aliya's main argument?", options: ["*Cultures have always changed through contact; change isn't the same as harm.", "Globalization has no effect on culture.", "Local cultures are not important."] },
      { q: "What was the result?", options: ["*The motion fell, but both sides gained support.", "The motion passed.", "It was a draw."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The Chair reminds the speakers that new arguments are not allowed.", true],
      ["Lucas says the Opposition never mentioned endangered languages.", true],
      ["Aliya accuses Lucas of summarizing a debate that didn't happen.", true],
      ["Aliya claims that nothing is lost through globalization.", false],
      ["Before the debate, most people supported the motion.", false],
      ["After the debate, there were still some undecided voters.", false],
    ]),
    gaps(
      "Complete the phrases from the reply speeches.",
      "1. This debate came [down] to two clashes.\n2. They never answered our [central] point.\n3. So, on [balance], we showed you real losses.\n4. Those stories are real, but they were [anecdotal].\n5. That answer, I think, [tipped] the balance.\n6. We [concede] that some things are lost.",
    ),
    text("Talk about the listening.", "- What were the two clashes, according to Lucas?\n- How does he turn the Opposition's Korean food example against them?\n- Who do you think won? Why?"),
    suggested("**Answers:** *What happens to local businesses, and what happens to local identity. Korean food proves that big, successful cultures travel — it says nothing about small cultures and languages in danger.*\n\n**Sample opinion:** *Lucas — his reply speech was sharp and well structured.*"),
  ]),

  section("Debate preparation", [
    table("oxford-debate"),
    sort("Which side does each argument support? Sort. 🧩", {
      "✅ for: more harm than good": [
        "Small languages are disappearing faster than ever.",
        "Global chains replace family businesses.",
        "Young people copy global trends and lose local traditions.",
        "Tourism turns living traditions into shows for visitors.",
        "Cities everywhere are starting to look the same.",
      ],
      "❌ against": [
        "Cultures have always changed through trade and contact.",
        "Local artists can now reach a global audience.",
        "Cultural exchange reduces prejudice.",
        "Global interest can save traditions, e.g. crafts and festivals.",
        "People choose global products freely — it's not forced.",
      ],
    }),
    tip("TEACHER NOTES — the full Oxford-style debate (rules from 2.3; this time every stage is used). FIRST VOTE now: for, against or undecided — write it down. ONE-TO-ONE: toss a coin for sides; you play the other side and offer 1–2 Points of Information. IN A GROUP: two teams of 1–3, the rest are the audience and judges with the scoring sheet. TIMES: preparation 8–10 min · openings 3 min · rebuttal prep 1 min · rebuttals 2 min · questions from the floor 2–3 min · reply speeches 2 min · second vote and feedback 5 min."),
  ]),

  section("Your debate", [
    text(
      "Debate: This house believes that globalization has done more harm than good to local cultures ⚖️",
      "1. **First vote** — for, against or undecided?\n2. **Prepare (8–10 min):** two or three arguments with evidence (Asel's bakery, Lucas and Ji-woo's cities, Rosling, Ghemawat, Dana's column), and two expected arguments from the other side.\n3. **Opening speeches (3 min each)** — offer and accept Points of Information.\n4. **Rebuttal preparation (1 min).**\n5. **Rebuttals (2 min each).**\n6. **Questions from the floor (2–3 min).**\n7. **Reply speeches (2 min each)** — two clashes, no new arguments.\n8. **Second vote** — who changed their mind? Judges' feedback.\n\nTry to use: *Having listened to…, · All things considered, · nowhere near as / every bit as · the vast majority of · With respect, that's a straw man · The crux of this debate is…*",
    ),
    suggested("**Proposition (\"done more good than harm\") — sample:** *Global trade lifted millions out of poverty (Rosling); people can travel, study and work abroad like Lucas and Ji-woo.*\n\n**Opposition — sample:** *Local businesses like Asel's struggle against chains; inequality has widened; culture is becoming the same everywhere.*\n\n**Your role:** offer POIs: *On that point — how does that apply to small towns?*"),
    tip("Scoring sheet (1–5 each): MATTER — arguments and evidence · MANNER — delivery and language range (participles, comparison, debate vocabulary) · METHOD — structure, rebuttal, POIs, reply speech. Give one strength and one thing to improve per area. Compare the first and second votes: who moved, and why?"),
  ]),

  section("Exam link: Speaking Parts 3–4", [
    text(
      "From debate to exam 🎓",
      "In C1 Advanced Speaking, Parts 3 and 4 are like a friendly mini-debate. Answer each question for about 1 minute, giving an opinion, a reason, an example and a qualification.\n\n1. Do you think debating should be taught in schools?\n2. Is it more important to win an argument or to understand the other side?\n3. Why do people find it so hard to change their minds?\n4. Has social media made public debate better or worse?\n5. Should leaders listen more to experts or to ordinary people?",
    ),
    suggested("**Sample answers:**\n1. *Yes — it teaches you to listen and argue fairly. For instance, debate clubs improve critical thinking, though not every student enjoys public speaking.*\n2. *Understanding the other side — winning an argument rarely changes minds.*\n3. *(Further questions)* opinion → reason → example → qualification."),
    tip("Point out the difference: in the exam, there's no winner — examiners reward interaction, range and development of ideas. Encourage *That's an interesting point, but… · I'd go along with that up to a point… · It depends on…*"),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Attacking a weaker version of the other side's argument is a ___.", options: ["*straw man", "red herring", "crux"] },
      { q: "An irrelevant point that distracts from the real issue: a ___.", options: ["*red herring", "straw man", "trick question"] },
      { q: "In a reply speech, new arguments are ___.", options: ["*not allowed", "required", "optional"] },
      { q: "Choosing only the facts that help you is to ___.", options: ["*cherry-pick", "beg the question", "adjudicate"] },
    ]),
    box(
      "Phrase of the day: a better argument",
      "🏛️ Laura's view: a good debate shouldn't end the argument — it should leave you with a better one.\n\n*Did today's debate change your mind, even a little? What would it take to change it completely?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out how the world's most famous debating society votes 🏛️\n- spot weak arguments: straw men, red herrings, cherry-picked facts 🕵️\n- take part in a full Oxford-style debate — with reply speeches and a vote before and after ⚖️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Debating veganism: how to change someone's opinion (6 Minute English).", "vBiBiCdlXes"),
      match("Match the words and the meanings.", [
        ["adjudicate", "officially judge"],
        ["a sweeping generalization", "a statement that is too broad"],
        ["beg the question", "assume what you're trying to prove"],
        ["airtight", "impossible to question"],
        ["far-fetched", "very unlikely"],
        ["the crux", "the most important point"],
      ]),
      gaps(
        "Complete with one word.",
        "1. Don't attack a [straw] man — answer their real argument.\n2. One story about your cousin is just [anecdotal] evidence.\n3. Many people are still [undecided] about the plan.\n4. The weather is a red [herring] in this discussion.\n5. Her last example [tipped] the balance.\n6. Don't [cherry-pick] the data — show us all of it.",
      ),
    ],
    "Homework: Language",
  ),
  homework(
    [
      write(
        "Write your reply speech (220–260 words) for either side of today's motion. Identify two clashes, explain what each side argued and why your side came out ahead. No new arguments!",
        220,
        { read: "*Useful:* This debate came down to… · On the first clash, … · They never answered… · Even if you accept…, it doesn't show that… · On balance, … · For all these reasons, I'm proud to propose / oppose." },
      ),
      record("Record your reply speech (about 2 minutes). Speak calmly, pause before each clash, finish with a falling tone. 🎤", 150),
    ],
    "Homework: Writing and speaking",
  ),
]);
