import {
  box,
  choose,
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
  text,
  tip,
  trueFalse,
  write,
} from "../../kit";

// 10.4 Revision 9–10 — points for every task, in the format of Cambridge C1 Advanced: Use of English Parts 1–4, Listening Part 1 (three short extracts, two questions each, ~3:30); grammar and vocabulary of modules 9–10; Speaking Part 3 (a discussion with prompts). Project: a formal letter / e-mail (220–260 words) to an organization with a complaint and a suggestion.
// The speakers in Listening Part 1 are invented for the exam task.
// Warm-up format: match (people and facts from modules 9–10) — after true / false in 10.3.
export default lesson("c1-10.4", "Revision 9–10", () => [
  section("Warm-up: How much do you remember?", [
    box(
      "Today you will…",
      "- check what you've learned in modules 9 and 10 ✅\n- try all four parts of Use of English and Listening Part 1 🎓\n- plan your project: a **formal letter** with a complaint and a suggestion ✍️",
    ),
    match("Modules 9–10: match the people and the facts. 🧠", [
      ["Bob Dylan", "went electric at Newport in 1965"],
      ["Lera Boroditsky", "studies how language shapes thought"],
      ["Rosa Parks", "her arrest started a 381-day bus boycott"],
      ["Amy Edmondson", "psychological safety in teams"],
      ["Derek Sivers", "the first follower turns a lone nut into a leader"],
      ["Laszlo Bock", "called brainteaser interview questions a waste of time"],
    ]),
    text(
      "Talk to your teacher.",
      "- Which lesson of modules 9–10 was most useful for your real life?\n- Which grammar is still tricky: ellipsis and substitution, register, the passive at C1 or causatives?\n- Have you changed how you speak or lead since these modules?",
    ),
    suggested("**Sample answers:**\n- *The register lesson — I rewrite my emails now.*\n- *Ellipsis — I forget to use short answers.*\n- *Yes — I ask quieter colleagues for their opinion first.*"),
    tip("Every task gives points. Don't help during the tasks; check after each part and explain the exam tip. Score guide: 80%+ excellent; 65–80% good — review the weak topics in the next warm-ups; under 65% — go back to the grammar sections of modules 9–10."),
  ]),

  section("Use of English Part 1: Multiple-choice cloze", [
    tip("Exam tip: many answers are collocations and fixed phrases (*face a backlash, take ownership, strike the right tone*). Read the whole sentence, including the words after the gap."),
    choose(
      "Read the text and choose the best word for each gap.",
      "The manager who said sorry 💼\n\nWhen the new manager announced that the office would close on Fridays, she [*faced/met/took/had] an immediate backlash. Within a week, she did a complete [*U-turn/turnaround/return/reverse]. Instead of hiding, she took full [*ownership/control/charge/possession] of the mistake in a short, honest email. Many staff felt she had [*struck/hit/found/made] exactly the right tone. She admitted she had not got enough [*buy-in/agreement up/support out/approval in] from the team before deciding. From then on, she was careful to [*delegate/divide/donate/deliver] more decisions to the people they affected. Some called her a [*pushover/walkover/turnover/handout] for changing her mind. Most, however, said she had [*earned/won up/gained over/got by] their respect.",
    ),
  ]),

  section("Use of English Part 2: Open cloze", [
    tip("Exam tip: look for parts of structures from modules 9–10: *is said TO have, HAVING been, I hope SO, get someone TO do, have something DONE*."),
    gaps(
      "Read the text and write ONE word in each gap.",
      "The quiet campaigner 🌱\n\nNobody expected much when a retired teacher started a petition to save the town library. She is said [to] have collected the first hundred signatures in a single afternoon. [Having] been ignored by the council for months, she decided to try something new. She got local children [to] write letters to the mayor. Was the library going to close? \"I hope [not],\" she told a journalist. \"But if it does, we'll open another [one].\" Eventually, the mayor had the decision [reviewed]. It is now widely [believed] that the campaign changed the town. Asked if she would do it again, she smiled: \"I'd love [to].\"",
    ),
  ]),

  section("Use of English Part 3: Word formation", [
    tip("Exam tip: decide first which part of speech you need (noun, adjective, adverb), then check if it should be negative or plural. Watch the pairs from module 10: *authoritative / authoritarian*."),
    gaps(
      "Read the text. Use the word in brackets to form a word that fits the gap.",
      "What makes a leader? 🧭\n\nGood [leadership] is less about volume than people think. (lead) Studies suggest that the most effective leaders combine [humility] with determination. (humble) They are rarely [indecisive], but they listen before they act. (decide) Some of the most [influential] people in history were quiet. (influence) In contrast, an [authoritarian] style, where nobody may disagree, often hides problems. (authority) Teams need to feel safe enough to admit [mistakes] without fear. (mistake) Clear and [effective] communication also matters: long, rambling emails confuse people. (effect) Above all, a leader must be held [accountable] for their decisions. (account)",
    ),
  ]),

  section("Use of English Part 4: Key word transformations", [
    tip("Exam tip: these often test the grammar of the last modules. Use between three and six words, including the word given, and don't change it."),
    gaps(
      "Complete the second sentence so that it means the same as the first. Use the word in brackets.",
      "1. People say that the mayor resigned last night. (said) → The mayor [is said to have resigned] last night.\n2. I persuaded my brother to drive us. (got) → I [got my brother to drive] us.\n3. A technician repaired our printer yesterday. (had) → We [had our printer repaired] yesterday.\n4. They forced us to wait outside. (made) → We [were made to wait] outside.\n5. After they had warned him twice, he finally listened. (been) → [Having been warned twice], he finally listened.\n6. Experts believe that the plan will fail. (believed) → It [is believed that the plan] will fail.",
    ),
  ]),

  section("Listening Part 1: Three extracts", [
    tip("Exam tip: you hear three different extracts with two speakers each, and answer two questions about each. Questions often test attitude, opinion and purpose, not facts. Read the questions before you listen. About 3 minutes."),
    ...listening(
      "Listen to three extracts.",
      "**Extract one.** You hear two friends talking about a talk on leadership they went to.\n\n**Man:** So, what did you think? You were very quiet on the way out.\n\n**Woman:** I was thinking. I expected the usual thing — a confident man on a stage telling us to dream big. Instead, she spent most of the hour asking the audience questions.\n\n**Man:** I found that a bit frustrating, to be honest. I paid to hear her ideas, not my neighbor's.\n\n**Woman:** But that was her point, wasn't it? That leaders who talk all the time stop hearing the people around them. She practiced what she preached.\n\n**Man:** Fair enough. I just wish she'd given us something practical to take away — one tool, one method.\n\n**Woman:** She did, though. \"Speak last in meetings.\" I'm going to try it on Monday.\n\n**Man:** You? Speak last? I'll believe it when I see it.\n\n**Woman:** Watch me. Although… if nobody else says anything, I might have to break my own rule.\n\n**Extract two.** You hear part of an interview with a translator.\n\n**Host:** You've translated novels from five languages. Is there anything that simply can't be translated?\n\n**Speaker 3:** Individual words, yes, all the time — words for very specific feelings, or for local foods. But I don't think a whole idea is ever untranslatable. You just lose something, and you have to decide what you're willing to lose.\n\n**Host:** How do you decide?\n\n**Speaker 3:** I ask myself what the reader of the original felt. If a joke made them laugh, I'd rather write a different joke that works than translate the words exactly and leave my reader confused. Some critics hate that. They say I'm rewriting the book.\n\n**Host:** Are you?\n\n**Speaker 3:** A little, yes. Every translator is. The ones who say they aren't are usually the ones whose translations nobody can read.\n\n**Host:** And do the authors mind?\n\n**Speaker 3:** The living ones usually thank me. One even said my version of his joke was better than his. I'm not sure he meant it as a compliment.\n\n**Extract three.** You hear two colleagues talking about their new manager.\n\n**Speaker 4:** Well, three weeks with the new boss. What's the verdict?\n\n**Speaker 5:** Mixed. She's clearly very good at the job. But she has us send her every email before it goes to a client. Every single one.\n\n**Speaker 4:** That's a bit much. Has anyone said anything?\n\n**Speaker 5:** Dias tried, very politely, in a meeting. She listened, said \"Good point\", and then nothing changed.\n\n**Speaker 4:** Maybe she just needs time. New managers often check everything at the beginning because they're nervous. My last boss was exactly the same for about two months, and then she relaxed completely.\n\n**Speaker 5:** I hope so. Otherwise, I'm going to have my emails written by her directly — it would save time.\n\n**Speaker 4:** Ha! Try asking her for one area you can be responsible for. Something small. Once she sees it working, she'll let go of the rest.\n\n**Speaker 5:** That's actually not a bad idea. I'll suggest it — after I've had this email checked, of course.",
    ),
    quiz("Choose the best answer (A, B or C) for each question.", [
      { q: "Extract 1 — 1. What did the man find frustrating about the talk?", options: ["*The speaker spent too much time asking the audience questions.", "The speaker was too confident.", "The talk was too long."] },
      { q: "Extract 1 — 2. What does the man suggest about the woman?", options: ["*She doesn't usually speak last.", "She disagreed with the speaker.", "She didn't understand the talk."] },
      { q: "Extract 2 — 3. What is the translator's view on translation?", options: ["*Words can be untranslatable, but ideas can always be translated with some loss.", "Some ideas can never be translated.", "Every word has an exact equivalent."] },
      { q: "Extract 2 — 4. How does she respond to the criticism that she rewrites books?", options: ["*She partly accepts it and defends her approach.", "She denies it completely.", "She says she will change her method."] },
      { q: "Extract 3 — 5. What is the main problem with the new manager?", options: ["*She checks all the team's client emails.", "She never listens.", "She is bad at her job."] },
      { q: "Extract 3 — 6. What does Speaker 4 advise?", options: ["*asking for responsibility for one small area", "complaining to her boss", "waiting quietly for two months"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The woman expected a typical motivational talk.", true],
      ["The man thought the talk gave him a useful tool.", false],
      ["The translator says she sometimes replaces a joke with a different one.", true],
      ["Dias complained to the manager's boss.", false],
      ["Speaker 4's last boss also checked everything at first.", true],
    ]),
    gaps(
      "Complete the phrases from the recording.",
      "1. She practiced what she [preached].\n2. I'll believe it when I [see] it.\n3. I'd [rather] write a different joke that works.\n4. She has us [send] her every email before it goes to a client.\n5. Maybe she just needs time. — I hope [so].\n6. …after I've had this email [checked], of course.",
    ),
    text("Talk about the listening.", "- What surprised the woman about the leadership talk? What tool will she try?\n- What does the translator say can't be translated?\n- Which extract was the most difficult? Why?"),
    suggested("**Answers:** *The speaker spent most of the hour asking the audience questions — leaders who talk all the time stop hearing others. Tool: \"Speak last in meetings.\" The translator: individual words for specific feelings or local foods — but not a whole book.*\n\n**Tip:** focus on opinions and attitudes, not just facts."),
  ]),

  section("Grammar check", [
    choose(
      "Choose the correct option.",
      "1. Is it going to rain? — I'm afraid [*so/it/yes].\n2. If you wish to leave early, you may [*do so/do it so/do that so].\n3. The leader is believed [*to have fled/to flee/having fled] the country last year.\n4. [*Having been chosen/Having chosen/Having been choose] as captain, she gave a short speech.\n5. We had the website [*redesigned/redesign/redesigning] last month.\n6. I couldn't get him [*to listen/listen/listening] to me.\n7. The manager had us [*stay/to stay/staying] late.\n8. The protest is reported [*to be growing/to grow/growing] as we speak.",
    ),
    gaps(
      "Make the replies natural. Complete with one word.",
      "1. Is the café still open? — I don't think [so].\n2. Can you help me tomorrow? — I'm afraid [not].\n3. Do you want the big box or the small [one]?\n4. Would you like to join us? — I'd love [to].\n5. She said she'd finish it, and she [did].\n6. Shall we tell him now? — [Better] not.",
    ),
    trueFalse("Correct or not?", [
      ["I don't think so.", true],
      ["I'd love to come, but I can't. — Maybe next time you'll be able.", false],
      ["It is said that the plan will be changed.", true],
      ["She had her car to repair.", false],
      ["We were made to sign the form.", true],
      ["He got his team finish early.", false],
    ]),
  ]),

  section("Vocabulary check", [
    match("Match the words and the meanings.", [
      ["succinct", "short and clear"],
      ["patronizing", "treating people as if they were stupid"],
      ["a loanword", "a word taken from another language"],
      ["evasive", "avoiding a direct answer"],
      ["a mandate", "authority given by voters"],
      ["micromanage", "control every small detail"],
      ["unflappable", "always calm in a crisis"],
      ["a grievance", "a reason for complaint"],
    ]),
    quiz("Choose the word that completes the collocation.", [
      { q: "Her comment came ___ as rude, though she didn't mean it.", options: ["*across", "over", "out"] },
      { q: "The question was a real ___ — I hadn't prepared for it.", options: ["*curveball", "trick ball", "screwball"] },
      { q: "The minister shuns the ___.", options: ["*limelight", "headlights", "spotlight up"] },
      { q: "The project failed because the manager was a ___.", options: ["*bottleneck", "breakthrough", "backlash"] },
    ]),
    sort("Which module? Sort the words and phrases. 🧩", {
      "🗣️ Module 9: language and communication": ["a slip of the tongue", "a faux pas", "code-switch", "stall for time", "a lingua franca"],
      "🏛️ Module 10: power and influence": ["grassroots", "the status quo", "delegate", "buy-in", "behind the scenes"],
    }),
  ]),

  section("Speaking Part 3: Discuss together", [
    text(
      "Discuss with your teacher 🗣️",
      "In the exam, you discuss a question with another candidate for **2 minutes**, using five prompts, then you have **1 minute** to reach a decision.\n\n**Question:** *What makes people trust a leader?*\n\n- 👂 listening to others\n- 🧭 making quick decisions\n- 🙇 admitting mistakes\n- 🎤 speaking confidently in public\n- 🤝 sharing responsibility\n\n**Decision (1 minute):** *Which is the most important — and why?*",
    ),
    suggested("**Sample discussion:** *Listening to others is probably the foundation — people trust someone who hears them. — I'd go along with that up to a point, but admitting mistakes might matter even more; it shows honesty. — Quick decisions can backfire. — True. So shall we go for admitting mistakes as the most important?*\n\n**Useful:** *Building on that… I see where you're coming from, but… Shall we go for…?*"),
    tip("Model good Part 3 interaction: respond to the partner (*That's a good point, but…*, *Building on what you said…*), invite them in (*What do you think?*), and negotiate (*Shall we agree on…? I'd rather go for…*). Don't try to cover all five prompts — depth beats speed. Feedback on turn-taking and hedging."),
  ]),

  section("Writing: plan your formal letter", [
    order(
      "Put the parts of a formal letter of complaint and suggestion in order.",
      [[
        "Dear Sir or Madam, / Dear Ms. Omarova,",
        "Reason for writing: I am writing to express my concern about…",
        "The problem, with specific details and its effect on you or others",
        "Your suggestion: I would therefore like to propose that…",
        "The benefits of your suggestion and what you expect to happen next",
        "Polite closing: I look forward to your reply. / Yours faithfully, / Yours sincerely,",
      ].join("\n")],
      "lines",
    ),
    choose(
      "Formal letter: choose the most appropriate phrase.",
      "1. [*I am writing to express my concern about/I just wanted to tell you about/Yo, about] the new timetable.\n2. [*I would be grateful if you could/Can you please/You must] look into this matter.\n3. The situation has become [*increasingly difficult/a total nightmare/super bad lol].\n4. [*I would therefore like to propose that/So my idea is that/Whatever, just make] buses run every ten minutes.\n5. [*I trust that/I'm sure/I order that] you will consider this suggestion.\n6. [*I look forward to your reply./Hope to hear from you soon!/Bye xx]",
    ),
    tip("Remind the student of register from 9.2: no contractions, no informal phrases (*Give me a shout*), polite firmness (*I would be grateful if…, I trust that…*). *Yours faithfully* if the name is unknown, *Yours sincerely* if you use a name. The passive helps sound objective: *It has been noticed that… The issue has been raised several times…*"),
  ]),

  section("Your result and the project", [
    trueFalse("Check yourself. Can you do it? True or false? ✅", [
      ["I can use ellipsis and substitution to sound natural: I hope so, I'd love to, the other one.", true],
      ["I can change register: formal, neutral and informal.", true],
      ["I can handle tough interview questions calmly.", true],
      ["I can report opinions with the passive: It is said that…, He is believed to have…", true],
      ["I can use causatives: have someone do, get someone to do, have something done.", true],
      ["I can discuss leadership and public opinion with examples.", true],
    ]),
    tip("This list is for reflection: if the student wants to say “false”, talk about it and plan review. Count the points from today's tasks together."),
    box(
      "✍️ Project: a formal letter / e-mail",
      "Write a **formal letter or e-mail** (220–260 words) to an organization — a city council, a university, a company, a transport operator — about a problem that affects you.\n\n**Include:**\n- a clear reason for writing\n- the problem, with specific details\n- one or two practical suggestions\n- the benefits of your suggestions\n- at least three passives (*It has been noticed that…*) and one causative (*have the timetable changed*)\n- a polite, firm ending\n\n🎧 Option: record it as a 2-minute voice message to the organization.",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- check what you've learned in modules 9 and 10 ✅\n- try all four parts of Use of English and Listening Part 1 🎓\n- plan your project: a **formal letter** with a complaint and a suggestion ✍️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose.",
        "1. Will the shop be open? — I [*expect so/expect it/expect].\n2. The meeting [*has been postponed/postponed/has postponed] until next week.\n3. The singer is thought [*to have written/to write/having written] the song in 1965.\n4. I had my documents [*translated/translate/translating] last week.\n5. She got the team [*to agree/agree/agreeing] to the plan.\n6. [*Having been told/Having told/Having been tell] about the problem, they acted at once.",
      ),
      gaps(
        "Word formation. Complete with the right form of the word in brackets.",
        "1. The instructions were [ambiguous]: nobody understood them. (ambiguity)\n2. His tone was [condescending]. (condescend)\n3. She is a very [decisive] leader. (decide)\n4. The book was extremely [influential]. (influence)\n5. Learning to say no is part of being [assertive]. (assert)\n6. He accepted the award with great [humility]. (humble)",
      ),
      order("Make sentences.", [
        "The mayor is said to have changed his mind.",
        "We had the whole report rewritten.",
        "I got her to lead the next meeting.",
        "Having been elected, she acted quickly.",
        "Would you like to come? I'd love to.",
      ]),
    ],
    "Homework: Review",
  ),
  homework(
    [
      write("Project: write your formal letter or e-mail (220–260 words) to an organization with a complaint and a suggestion.", 220),
      record("Project (option): record a 2-minute formal voice message to the organization. 🎧", 120),
    ],
    "Homework: Project",
  ),
]);
