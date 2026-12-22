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

// 8.4 Revision 7–8 — points for every task, in the format of Cambridge C1 Advanced: Use of English Parts 3–4, Reading Part 8 (multiple matching: four performers on stage fright, ~680 words), Listening Part 4 (multiple matching: five short monologues, two tasks, ~2:45); grammar and vocabulary of modules 7–8; Speaking Part 2 (compare situations). Project: a review (220–260 words) of an exhibition, a play, a concert or a popular science book.
// The four performers in Reading Part 8 and the five speakers in Listening Part 4 are invented for the exam tasks.
// Warm-up format: match (people and facts from modules 7–8) — after a quiz in 8.3.
export default lesson("c1-8.4", "Revision 7–8", () => [
  section("Warm-up: How much do you remember?", [
    box(
      "Today you will…",
      "- check what you've learned in modules 7 and 8 ✅\n- try Reading Part 8 and Listening Part 4 — two tasks that test fast, careful matching 🎓\n- plan your project: a **review** ✍️",
    ),
    match("Modules 7–8: match the people and the facts. 🧠", [
      ["Queen at Live Aid", "about twenty minutes at Wembley, 1985"],
      ["Metallica", "took Napster to court in 2000"],
      ["Jennifer Roberts", "asks students to look at one work for three hours"],
      ["Alexandra Elbakyan", "created Sci-Hub in 2011"],
      ["Doudna and Charpentier", "Nobel Prize for a gene-editing tool"],
      ["Robert Zajonc", "the mere exposure effect"],
    ]),
    text(
      "Talk to your teacher.",
      "- Which lesson of modules 7–8 did you find most memorable? Why?\n- Which grammar is still tricky: clefts, fronting, advanced past modals, or need / dare / ought?\n- Have you changed your mind about anything — music, art, science — during these modules?",
    ),
    suggested("**Sample answers:**\n- *The Live Aid lesson — it made me watch the whole concert.*\n- *Need / dare / ought — I rarely use them.*\n- *Yes — I now check if a study has been replicated.*"),
    tip("Every task gives points. Don't help during the tasks; check after each part and explain the exam tip. Score guide: 80%+ excellent; 65–80% good — review the weak topics in the next warm-ups; under 65% — go back to the grammar sections of modules 7–8."),
  ]),

  section("Use of English Part 1: Multiple-choice cloze", [
    tip("Exam tip: many answers are fixed phrases and collocations from the modules (*conduct research, raise concerns, draw a conclusion*)."),
    choose(
      "Read the text and choose the best word for each gap.",
      "The lab that never sleeps 🔬\n\nScientists who [*conduct/make/do/hold] research on sleep often work strange hours themselves. Before any study begins, the design must be [*approved/accepted/allowed/agreed] by an ethics committee. Volunteers are fully [*informed/told/warned/advised] about the risks. Some studies have [*raised/risen/lifted/grown] concerns about privacy, since data about sleep can reveal a lot about a person's health. Researchers must be careful not to [*draw/make/take/pull] conclusions too quickly, especially from small samples. Results that cannot be [*replicated/repeated again/copied/doubled] are treated with caution. Even so, the field has [*made/done/given/had] remarkable progress in recent years. As one professor put it, there is [*no/not/none/never] substitute for patience.",
    ),
  ]),

  section("Use of English Part 2: Open cloze", [
    tip("Exam tip: look for parts of fixed structures from modules 7–8: *What… WAS, It wasn't UNTIL… THAT, SO… WAS…, must HAVE been*."),
    gaps(
      "Read the text and write ONE word in each gap.",
      "A night to remember 🎶\n\nIt wasn't [until] the last song that I realized how special the concert had been. What made it unforgettable [was] the silence before the final note. [So] quiet was the hall that you could hear people breathing. The band must [have] been rehearsing for months, because every detail was perfect. [Little] did I know that it would be their final tour. Looking back, I [needn't] have worried about the expensive tickets — it was worth every cent. All I wanted afterwards [was] to hear it again. Such [was] the atmosphere that nobody wanted to leave.",
    ),
  ]),

  section("Use of English Part 3: Word formation", [
    tip("Exam tip: watch for negative prefixes (*in-, ir-, un-, dis-*) and noun suffixes (*-ance, -ity, -ism, -ship*). Read the sentence after the gap: a plural verb means you need a plural noun."),
    gaps(
      "Read the text. Use the word in brackets to form a word that fits the gap.",
      "The art of the encore 🎤\n\nFor many performers, the encore is the most [unpredictable] part of the evening. (predict) It depends entirely on the [enthusiasm] of the audience. (enthusiastic) Some artists plan every detail, while others prefer [spontaneity]. (spontaneous) Critics have described certain encores as [self-indulgent], lasting longer than the main show. (indulge) Yet audiences often remember them as the most [memorable] moment. (memory) The [showmanship] of a great performer can turn a simple song into an event. (show) What matters most is the sense of [connection] between the stage and the crowd. (connect) Without it, even a [technically] perfect concert can feel cold. (technique)",
    ),
  ]),

  section("Use of English Part 4: Key word transformations", [
    tip("Exam tip: these often test the grammar of the last modules. Check that your sentence keeps exactly the same meaning — including the tense and whether something actually happened."),
    gaps(
      "Complete the second sentence so that it means the same as the first. Use the word in brackets.",
      "1. I only understood the film when I saw it a second time. (until) → It [wasn't until I saw it/was not until I saw it] a second time that I understood the film.\n2. The demand was so great that they added another show. (such) → [Such was the demand] that they added another show.\n3. I'm sure she was rehearsing all night. (must) → She [must have been rehearsing] all night.\n4. It wasn't necessary to buy tickets, but we did. (needn't) → We [needn't have bought] tickets.\n5. The only thing you need is patience. (all) → [All you need is] patience.\n6. We had no idea how famous he would become. (little) → [Little did we know] how famous he would become.",
    ),
  ]),

  section("Reading Part 8: Multiple matching", [
    tip("Exam tip: read the questions first and underline key ideas. Then scan each section for the same idea in different words. Some sections answer more than one question. 10 minutes."),
    quiz(
      "Read about four performers and their stage fright. Which performer (A, B, C or D)…",
      [
        { q: "1. …says their fear became worse as they became more successful?", options: ["*B", "A", "C", "D"] },
        { q: "2. …uses a physical routine to calm down before going on stage?", options: ["*A", "B", "C", "D"] },
        { q: "3. …believes some nervousness improves their performance?", options: ["*C", "A", "B", "D"] },
        { q: "4. …once had to stop in the middle of a performance?", options: ["*B", "A", "C", "D"] },
        { q: "5. …was surprised to learn that a colleague felt the same way?", options: ["*D", "A", "B", "C"] },
        { q: "6. …says audiences rarely notice a performer's nerves?", options: ["*C", "A", "B", "D"] },
        { q: "7. …got help from a professional?", options: ["*B", "A", "C", "D"] },
        { q: "8. …finds a live audience less frightening than a camera?", options: ["*D", "A", "B", "C"] },
      ],
      {
        read: [
          "## 🎭 Behind the curtain: four performers on stage fright",
          "**A — a concert pianist**\n\nPeople imagine that after twenty years of concerts, the fear disappears. It doesn't; I've simply learned to manage it. Before every performance, I follow exactly the same routine. Forty minutes before I go on, I do a series of slow stretches, then breathing exercises — four seconds in, six seconds out — and finally I hold my hands under warm water for a minute. It sounds a bit like a ritual, and in a way it is. My body learns that when this sequence happens, a concert follows, and it doesn't panic. Young musicians sometimes ask me for a secret technique. I tell them the secret is boring: the same steps, every time, for years. The calm comes from the repetition, not from any single trick.",
          "**B — a stage actor**\n\nStrange as it may seem, I had no stage fright at all as a young actor. I was too busy enjoying myself. It started when I got my first leading role in a big theater. Suddenly, critics were watching, the tickets were expensive and everyone expected something special. The more successful I became, the more I had to lose. One night, in the middle of the second act, my mind went completely blank, and the director had to bring the curtain down. That was my lowest moment. After that, I spent a year working with a psychologist, which, frankly, saved my career. She taught me to notice the first signs of panic early, while I could still do something about them. I still get nervous before big premieres, but I no longer feel that one bad night will end everything.",
          "**C — a stand-up comedian**\n\nI'm always nervous, and I don't want that to change. A little fear sharpens everything: my timing, my memory, my sense of the room. The nights I feel completely relaxed are usually the nights the jokes fall flat. What I've also learned is that the audience almost never sees what you feel. Your hands might be shaking and your heart racing, but from the third row you just look like a person telling a story. Once I understood that, the fear lost a lot of its power. These days I even tell the audience when I'm nervous. Admitting it often gets the first laugh of the night, and after that, the room is on my side.",
          "**D — a TV news presenter**\n\nWhat terrifies me isn't people; it's the red light on the camera. In front of a live audience, I can see faces, smiles, reactions. A camera gives you nothing back, and you know that hundreds of thousands of people are watching you without being able to see a single one of them. For years I assumed I was the only presenter who felt this way. Then, at a party, our most experienced colleague — someone who had presented the news for thirty years — admitted that she still felt sick every evening at five to nine. I could hardly believe it. Knowing that someone so calm on screen felt exactly the same changed everything for me. Now, before every broadcast, I imagine one real person watching — my grandmother, usually — and I talk to her.",
        ].join("\n\n"),
      },
    ),
    gaps(
      "Find words and phrases in the texts.",
      "1. a set of actions always done in the same way: a [routine]\n2. a ceremony-like series of actions: a [ritual]\n3. makes more precise or effective: [sharpens]\n4. fail to make people laugh (about jokes): fall [flat]\n5. beating very fast (about the heart): [racing]\n6. said something unwillingly: [admitted]",
    ),
  ]),

  section("Listening Part 4: Five speakers", [
    tip("Exam tip: you hear five short monologues and do two tasks at the same time. In Task 1 you choose why each person went to the event; in Task 2, what they thought of it. Read all the options before you listen. Each speaker talks for about 35 seconds."),
    ...listening(
      "Listen to five people talking about a live event they went to recently.",
      "**1.**\n\n**Speaker 1:** I'd never been to the opera — I always assumed it was for people much older and richer than me. But my sister had a spare ticket because her husband was ill, so I went more or less out of politeness. I expected to be bored. What actually happened was that I cried twice. The singing was extraordinary, and there were subtitles above the stage, so I understood the whole story. I've already bought tickets for the next production. My sister says she's created a monster. Next month I'm taking my best friend, who also thinks opera isn't for her.\n\n**2.**\n\n**Speaker 2:** It was a lecture about artificial intelligence at the university, open to the public. I went because my company is about to introduce a lot of new software, and I wanted to understand it before my boss does. Honestly, the speaker was brilliant at the beginning but completely lost the audience after twenty minutes. Too many graphs, too much jargon. All anyone talked about afterwards was the coffee. I needn't have taken the afternoon off — I could have read the slides online. Still, I suppose I now know which questions to ask our IT department.\n\n**3.**\n\n**Speaker 3:** My son plays the drums in a youth orchestra, and it was their end-of-year concert. Of course I went — I'd have been in serious trouble if I hadn't! I wasn't expecting much, to be honest. They're teenagers, and the rehearsals at home had been… loud. But they were superb. So professional was the performance that I forgot they were children. The only problem was the hall: it was freezing, and the chairs were terrible. By the second half, half the parents were wearing their coats and scarves.\n\n**4.**\n\n**Speaker 4:** I'm writing a novel set in the 1920s, and a theater was staging a play from that period, so I went mainly for research — the costumes, the way people spoke. The production itself was rather disappointing. The actors seemed to be rushing, as if they had a train to catch. But it gave me exactly what I needed for my book. I filled half a notebook during the interval. The best scene in my novel now takes place in a theater, partly thanks to that evening.\n\n**5.**\n\n**Speaker 5:** A friend of mine has been doing stand-up comedy for a year, and it was her first time headlining a show. She begged me to come, and I'd promised months ago. I was nervous for her — I know how badly comedy can go. But she was fantastic. The audience was laughing from the first minute. Little did I know she'd written a whole section about me. Everyone turned round to look at me. I'll never forgive her. Well, maybe next week.",
    ),
    quiz("Task 1: Why did each speaker go to the event?", [
      { q: "Speaker 1", options: ["*to be polite to a relative", "to learn something for work", "to support a family member", "to do research for a project", "to keep a promise to a friend"] },
      { q: "Speaker 2", options: ["*to learn something for work", "to be polite to a relative", "to support a family member", "to do research for a project", "to keep a promise to a friend"] },
      { q: "Speaker 3", options: ["*to support a family member", "to be polite to a relative", "to learn something for work", "to do research for a project", "to keep a promise to a friend"] },
      { q: "Speaker 4", options: ["*to do research for a project", "to be polite to a relative", "to learn something for work", "to support a family member", "to keep a promise to a friend"] },
      { q: "Speaker 5", options: ["*to keep a promise to a friend", "to be polite to a relative", "to learn something for work", "to support a family member", "to do research for a project"] },
    ]),
    quiz("Task 2: What did each speaker think of the event?", [
      { q: "Speaker 1", options: ["*It changed their opinion of an art form.", "It started well but became boring.", "The performance was excellent, but the place was uncomfortable.", "It was disappointing but still useful.", "They were embarrassed by part of it."] },
      { q: "Speaker 2", options: ["*It started well but became boring.", "It changed their opinion of an art form.", "The performance was excellent, but the place was uncomfortable.", "It was disappointing but still useful.", "They were embarrassed by part of it."] },
      { q: "Speaker 3", options: ["*The performance was excellent, but the place was uncomfortable.", "It changed their opinion of an art form.", "It started well but became boring.", "It was disappointing but still useful.", "They were embarrassed by part of it."] },
      { q: "Speaker 4", options: ["*It was disappointing but still useful.", "It changed their opinion of an art form.", "It started well but became boring.", "The performance was excellent, but the place was uncomfortable.", "They were embarrassed by part of it."] },
      { q: "Speaker 5", options: ["*They were embarrassed by part of it.", "It changed their opinion of an art form.", "It started well but became boring.", "The performance was excellent, but the place was uncomfortable.", "It was disappointing but still useful."] },
    ]),
    gaps(
      "Complete the sentences from the recording.",
      "1. I went more or less out of [politeness].\n2. What actually [happened] was that I cried twice.\n3. I [needn't] have taken the afternoon off.\n4. So professional [was] the performance that I forgot they were children.\n5. I filled half a notebook during the [interval].\n6. [Little] did I know she'd written a whole section about me.",
    ),
    text("Talk about the listening.", "- Why did Speaker 1 go to the opera? What happened?\n- Why was Speaker 2 disappointed?\n- Which event would you have enjoyed most?"),
    suggested("**Answers:** *Her sister had a spare ticket; she expected to be bored but cried twice and has already bought tickets for the next production. The AI lecture started brilliantly but lost the audience after twenty minutes — too many graphs and too much jargon; she needn't have taken the afternoon off.*\n\n**Sample opinion:** *The opera — I'd love to be surprised like that.*"),
  ]),

  section("Grammar check", [
    choose(
      "Choose the correct option.",
      "1. What I enjoyed most [*was/were/being] the costumes.\n2. It wasn't until the end [*that/when/which] I understood the title.\n3. So moving [*was the speech/the speech was/the speech did] that people stood up.\n4. Little [*did she realize/she realized/she did realize] that the critic was in the audience.\n5. The lab [*must have been left/must have left/must been left] unlocked.\n6. You [*needn't have cooked/didn't need cook/needn't cooked] — we'd already eaten.\n7. [*Dare we/Do we dare/Dare we to] imagine a world without copyright?\n8. We [*ought not to/ought to not/ought not rushing] rush the decision.",
    ),
    trueFalse("Correct or not?", [
      ["All it needs is a better ending.", true],
      ["What he did was called the police.", false],
      ["Such was the noise that we couldn't think.", true],
      ["Only after the show we relaxed.", false],
      ["She can't have been told about it.", true],
      ["You needn't to worry.", false],
    ]),
  ]),

  section("Vocabulary check", [
    match("Match the words and the meanings.", [
      ["poignant", "causing a sharp feeling of sadness"],
      ["derivative", "copying others, not original"],
      ["typecast", "always given the same kind of role"],
      ["mesmerizing", "holding your attention completely"],
      ["digress", "move away from the main subject"],
      ["replicate", "repeat and get the same result"],
      ["a loophole", "a gap in a rule"],
      ["royalties", "payments to a creator for each use"],
    ]),
    quiz("Choose the word that completes the collocation.", [
      { q: "The concert got a standing ___.", options: ["*ovation", "applause", "clap"] },
      { q: "The journal had to ___ the paper.", options: ["*retract", "replicate", "review"] },
      { q: "Let's try to find common ___.", options: ["*ground", "land", "floor"] },
      { q: "We should proceed with ___.", options: ["*caution", "care up", "careful"] },
    ]),
    sort("Which module? Sort the words and phrases. 🧩", {
      "🎭 Module 7: art and performance": ["a cult following", "stage presence", "an acquired taste", "a tour de force", "sit on the fence"],
      "🔬 Module 8: science and ethics": ["peer review", "a control group", "unintended consequences", "a paywall", "serendipity"],
    }),
  ]),

  section("Speaking Part 2: Compare", [
    text(
      "Compare two situations 🗣️",
      "In the exam, you see three pictures and talk about two of them for **1 minute**. Here, choose two of these situations:\n\n- 🎻 a musician performing alone in a huge concert hall\n- 🎤 a comedian performing in a small, crowded bar\n- 📺 a presenter reading the news in a TV studio\n\nAnswer: **Why might the people have chosen to perform in this way? How might they be feeling?**\n\nThen your teacher asks a short question about the third situation (about 30 seconds).",
    ),
    suggested("**Sample answer (musician vs comedian):** *In the first picture, a musician is performing alone in a huge hall — it must take enormous concentration to fill that space. In the second, a comedian is in a tiny, crowded bar — the challenge there is that the audience is so close they can heckle. What the comedian probably finds hardest is keeping control of the room, whereas the musician might feel isolated.*\n\n**Tip:** compare, speculate (*must / might*), answer the question."),
    tip("About 1 minute + 30 seconds. Good Part 2 answers compare (*whereas, while, in contrast*) and speculate (*They might have been rehearsing for weeks… She must be feeling…*) rather than describing every detail. Feedback on comparison language and modals of speculation."),
  ]),

  section("Writing: plan your review", [
    order(
      "Put the parts of a C1 review in the right order.",
      [[
        "A catchy title and an opening that grabs the reader's attention",
        "Brief background: what, where, who — without giving everything away",
        "The strongest aspects, with specific examples",
        "The weaker aspects, described fairly",
        "Your overall verdict and a recommendation: who would enjoy it?",
      ].join("\n")],
      "lines",
    ),
    tip("A review mixes description and opinion. Encourage vivid vocabulary from module 7 (*evocative, understated, a tour de force, derivative*) and emphasis (*What makes it special is… Rarely have I seen…*). The register is semi-formal: lively, but not chatty."),
  ]),

  section("Your result and the project", [
    trueFalse("Check yourself. Can you do it? True or false? ✅", [
      ["I can use cleft sentences to focus on one idea.", true],
      ["I can use fronting and inversion for dramatic effect.", true],
      ["I can lead a discussion: give the floor, bring people back on track, sum up.", true],
      ["I can use advanced past modals: might have been doing, can't have been told.", true],
      ["I can use need, dare and ought in formal questions and arguments.", true],
      ["I can take part in an Oxford-style debate about science or culture.", true],
    ]),
    tip("This list is for reflection: if the student wants to say “false”, talk about it and plan review. Count the points from today's tasks together."),
    box(
      "✍️ Project: a review",
      "Write a **review** (220–260 words) for an English-language culture website of an exhibition, a play, a concert or a popular science book.\n\n**Include:**\n- a catchy title and opening\n- what it is, briefly\n- strong and weak points with examples\n- vocabulary from module 7 and at least two cleft sentences or fronted structures\n- a clear recommendation\n\n🎧 Option: record it as a 2–3 minute video or audio review.",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- check what you've learned in modules 7 and 8 ✅\n- try Reading Part 8 and Listening Part 4 — two tasks that test fast, careful matching 🎓\n- plan your project: a **review** ✍️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose.",
        "1. What surprised me [*was/were/being] the ending.\n2. Rarely [*have I seen/I have seen/I seen] such a good production.\n3. He [*might have been working/might work/might been working] when you called.\n4. We [*needn't have/didn't need/needn't had] worried.\n5. Students [*are supposed to/suppose to/are suppose to] cite their sources.\n6. It wasn't until 2003 [*that/when/which] the iTunes Store opened.",
      ),
      gaps(
        "Word formation. Complete with the right form of the word in brackets.",
        "1. The study could not be [replicated]. (replica)\n2. Her [performance] got a standing ovation. (perform)\n3. The results were [inconclusive]. (conclude)\n4. Copyright [infringement] can be expensive. (infringe)\n5. The film was critically [acclaimed]. (acclaim)\n6. The experiment had [unintended] consequences. (intend)",
      ),
      order("Make sentences.", [
        "What struck me most was the silence.",
        "Little did we know what would happen.",
        "They must have been working all night.",
        "Dare we ask what comes next?",
        "It wasn't until the end that I understood.",
      ]),
    ],
    "Homework: Review",
  ),
  homework(
    [
      write("Project: write your review (220–260 words) of an exhibition, a play, a concert or a popular science book.", 220),
      record("Project (option): record a 2–3 minute audio review. 🎧", 180),
    ],
    "Homework: Project",
  ),
]);
