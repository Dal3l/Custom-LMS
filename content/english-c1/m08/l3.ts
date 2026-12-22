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

// 8.3 Who owns ideas? — skills lesson, a rock "Easter egg" and an OXFORD-STYLE DEBATE: "This house believes that knowledge and music should be free". No new grammar; review of advanced past modals (8.1) and need / dare / ought (8.2). V: intellectual property (copyright, royalties, piracy, infringe, the public domain, a paywall, open access…). Main format: music and money (quiz) + a long reading (Metallica v Napster and Sci-Hub, ~820 words) + Larry Lessig's TED talk + a long listening (a radio discussion: Leo and Ji-woo, ~3:35) + the debate.
// Facts checked: Napster — launched in June 1999 by the student Shawn Fanning (with Sean Parker), a free peer-to-peer service for sharing MP3 files; at its peak it had tens of millions of users; in April 2000 Metallica sued Napster after an unreleased version of their song "I Disappear" circulated on it; in May 2000 the drummer Lars Ulrich delivered the user names of more than 300,000 people accused of sharing the band's music; the rapper and producer Dr. Dre also sued; a US appeals court ruled against Napster in February 2001, the service was shut down in July 2001, and the company went bankrupt in 2002; Apple's iTunes Store opened in 2003, selling songs for 99 cents; Spotify launched in 2008; in 2012 Metallica made their music available on Spotify, and Ulrich appeared on stage with Sean Parker to announce it. Sci-Hub — founded in 2011 by Alexandra Elbakyan, a programmer from Kazakhstan, it gives free access to millions of research papers that are normally behind paywalls; the publisher Elsevier won a US court judgment of 15 million dollars against it in 2017. In many countries, copyright lasts until 70 years after the author's death. Larry Lessig — a co-founder of Creative Commons (2001); TED talk "Laws that choke creativity" (2007).
// Vocabulary checked against A1–B2 and C1 modules 1–8.2: no repeats.
// Warm-up format: quiz (music and money) — after true / false in 8.2. Characters: Leo (a guitarist — his band), Ji-woo (a researcher in Seoul), a radio host.
export default lesson("c1-8.3", "Who owns ideas?", () => [
  section("Warm-up: Music and money", [
    box(
      "Today you will…",
      "- hear how a heavy metal band went to war with a teenage programmer — and what happened next 🤘\n- discuss who should own songs, books and scientific knowledge 📚\n- debate: *This house believes that knowledge and music should be free.* ⚖️",
    ),
    quiz("Music and money: what do you know? 🎵", [
      { q: "Napster, the first hugely popular free music-sharing service, was launched in…", options: ["*1999", "1989", "2009"] },
      { q: "Which famous band took Napster to court in 2000?", options: ["*Metallica", "Queen", "The Beatles"] },
      { q: "When Apple's iTunes Store opened in 2003, how much did one song cost?", options: ["*99 cents", "5 dollars", "nothing"] },
      { q: "In many countries, copyright lasts until…", options: ["*70 years after the author's death", "5 years after publication", "the author retires"] },
    ]),
    text(
      "Talk to your teacher.",
      "- How do you listen to music, watch films and read books? Do you pay for them?\n- Have you ever downloaded something for free that you “shouldn't” have? (You needn't answer! 😄)\n- Should students pay to read scientific research that was funded by taxpayers?",
    ),
    suggested("**Sample answers:**\n- *Streaming subscriptions mostly — I pay for music, not for films.*\n- *I'd rather not answer that!* 😄\n- *No — if taxpayers funded it, it should be free to read.*"),
    tip("All answers are “a”. Keep the discussion light — the point is to show that most people's habits are complicated. The reading covers both music (Metallica v Napster) and science (Sci-Hub, created by a programmer from Kazakhstan)."),
  ]),

  section("Vocabulary: Intellectual property", [
    words("Intellectual property", [
      ["intellectual property", "💡 creations of the mind protected by law (songs, books, inventions)", "Songs are a form of intellectual property."],
      ["copyright", "©️ the legal right to control copies of a work"],
      ["royalties", "💰 payments to a creator each time their work is sold or used"],
      ["infringe", "⛔ break a law or someone's rights"],
      ["piracy", "🏴‍☠️ copying or sharing protected work illegally"],
      ["the public domain", "🌐 works that anyone can use freely"],
      ["a paywall", "🧱 a system that lets only paying users see content"],
      ["open access", "🔓 free to read online for everyone"],
      ["plagiarism", "📝 presenting someone else's work as your own"],
      ["file-sharing", "🔄 exchanging files between users over the internet"],
      ["a license", "📜 official permission to use something"],
      ["fair use", "⚖️ limited use of protected work without permission (e.g. for teaching or criticism)"],
    ]),
    match("Match the situations and the words.", [
      ["“Shakespeare's plays can be performed by anyone, for free.”", "the public domain"],
      ["“I can read the first paragraph, then it asks for my card.”", "a paywall"],
      ["“He copied whole pages from a website into his essay.”", "plagiarism"],
      ["“Every time the song is played on the radio, she gets a small payment.”", "royalties"],
      ["“A teacher shows a short film clip in class to discuss it.”", "fair use"],
      ["“The website sold copies of the film without permission.”", "piracy"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. Using the song in an advert without permission would [infringe] the band's copyright.\n2. The university pays for a [license] so students can use the software.\n3. More and more journals now publish research as open [access].\n4. In the early 2000s, illegal [file-sharing] was everywhere.\n5. The author still owns the [copyright] to her first novel.\n6. Patents protect inventions; copyright protects creative work — both are intellectual [property].",
    ),
    text("Use the new words. 🗣️", "- Where is the line between inspiration and plagiarism?\n- Should famous works enter the public domain sooner?\n- Is it fair to use AI trained on artists' work without a license?"),
    suggested("**Sample answers:**\n- *Copying the structure is fine; copying the words is not.*\n- *Yes — 70 years after death is too long.*\n- *Not without consent or payment.*"),
  ]),

  section("Reading: Metal, music and the mouse click", [
    tip("A long text (~820 words). First reading — 7 minutes: *What do the Napster story and the Sci-Hub story have in common? How are they different?* Then the tasks. Ask the student to mark arguments for both sides of the debate."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Napster was created by a student.", true],
        ["Metallica discovered an unreleased song on Napster before it came out.", true],
        ["Lars Ulrich gave Napster a list of about 3,000 users.", false],
        ["Napster won its court case and continued as before.", false],
        ["Metallica later made their music available on a streaming service.", true],
        ["Sci-Hub was created by a programmer from Kazakhstan.", true],
        ["The writer thinks the music and science cases are exactly the same.", false],
      ],
      {
        read: [
          "## 🤘 Metal, music and the mouse click",
          "In June 1999, a nineteen-year-old student called Shawn Fanning launched a small program called Napster. It allowed people to search each other's computers for music files and download them for free. There was no shop, no payment and, for a while, no rules. Within months, millions of people were using it. For a generation of teenagers, it felt like magic: almost any song ever recorded, available in minutes. For the music industry, it felt like a disaster.",
          "Of all the artists who objected, none did so more publicly than Metallica. In early 2000, the band discovered that an unfinished version of a new song, \"I Disappear\", was circulating on Napster before it had even been released. In April, they sued the company. A few weeks later, the drummer, Lars Ulrich, arrived at Napster's offices with boxes of documents listing the user names of more than 300,000 people accused of sharing the band's music illegally. The rapper and producer Dr. Dre took legal action too.",
          "The reaction surprised many people. Metallica had built their reputation as rebels, and now they seemed to be attacking their own fans. Ulrich was mocked in cartoons and online, and many listeners accused the band of greed. Ulrich's argument was simple, and in hindsight hard to dismiss: musicians should decide how their work is distributed, and nobody had asked them. The band, he repeated in interview after interview, should have been asked. It wasn't only about money for wealthy rock stars; it was also about the many less famous musicians who depended on record sales to survive.",
          "The courts largely agreed. In February 2001, a US appeals court ruled that Napster had helped its users to infringe copyright on a massive scale. The original service was shut down in July 2001, and the company went bankrupt the following year. But the idea could not be shut down so easily. Other file-sharing services appeared, and music piracy continued for years. The industry learned a painful lesson: people wanted music to be cheap, instant and available everywhere, and if the legal options didn't offer that, many would choose the illegal ones.",
          "What eventually changed behavior was not only the law, but better legal alternatives. In 2003, Apple opened the iTunes Store, selling individual songs for 99 cents. In 2008, Spotify launched in Sweden, offering a huge catalog for a monthly fee — or for free, with adverts. In 2012, Metallica themselves made their music available on Spotify, and Lars Ulrich appeared on stage with Sean Parker, one of Napster's co-founders, to announce it. Old enemies, it seemed, had found common ground. Musicians still argue, however, that streaming pays them very little per play, so the question of fair royalties has not gone away.",
          "A similar battle is being fought today, but over knowledge rather than music. Much scientific research is published in journals that charge high fees for access, often behind a paywall — even when the research itself was funded by the public. In 2011, Alexandra Elbakyan, a programmer from Kazakhstan, launched a website called Sci-Hub, which gives anyone free access to millions of research papers. To many students and researchers, especially in countries where universities cannot afford expensive subscriptions, it has been a lifeline. To publishers, it is piracy. In 2017, the publisher Elsevier won a court judgment of 15 million dollars against the site in the United States, though the site continued to operate.",
          "The two cases are not identical. A song is usually the work of artists who need income to keep creating. A scientific paper is usually written by researchers who are not paid by the journal at all; their salaries often come from universities and public grants, and they generally want as many people as possible to read their work. That is one reason why the open access movement, which aims to make research free to read, has grown so strongly within science itself.",
          "Underneath both stories, though, lies the same question. Creators deserve to be rewarded, and the law exists partly to make sure they are. But ideas also spread, combine and inspire new work, and too much control can slow that down. The legal scholar Larry Lessig, a co-founder of Creative Commons, has argued that copyright rules designed for a world of printed books and vinyl records fit badly in a world where anyone can copy anything with a click.",
          "Perhaps the honest conclusion is that neither \"everything free\" nor \"everything locked\" works. The Napster story suggests that when legal access is easy and fairly priced, most people will pay. The Sci-Hub story suggests that when access is expensive and unequal, many will look for other ways. The challenge is to design systems in which creators are paid, and knowledge still flows. 🎧",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why did Metallica's lawsuit surprise many people?", options: ["*The band had a rebel image, and they seemed to attack their fans.", "They had never made money from music.", "They had supported Napster at first."] },
      { q: "What was Ulrich's main argument?", options: ["*Musicians should decide how their work is distributed.", "Music should be free.", "Fans should pay double."] },
      { q: "According to the article, what changed behavior most?", options: ["*better legal alternatives, not only the law", "prison sentences for users", "the end of the internet"] },
      { q: "How is a scientific paper different from a song, according to the writer?", options: ["*Researchers usually aren't paid by journals and want wide readership.", "Papers are always free.", "Scientists earn royalties."] },
      { q: "What is the writer's conclusion?", options: ["*Systems should pay creators and still let knowledge flow.", "Everything should be free.", "Copyright should be stronger everywhere."] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. being passed from person to person: [circulating]\n2. laughed at in an unkind way: [mocked]\n3. a strong desire for more money than you need: [greed]\n4. on a very large scale (two words): on a [massive] scale\n5. something that helps you survive in a difficult situation: a [lifeline]\n6. a decision made by a court: a court [judgment]",
    ),
    text("Talk about the text.", "- What was Napster, and why did Metallica object so publicly?\n- Was Metallica right — or on the wrong side of history?\n- How do you pay for music now? Do artists get a fair share?"),
    suggested("**Sample answers:**\n- *A free file-sharing program; an unfinished Metallica song was circulating on it before release.*\n- *Right about artists being paid, wrong about stopping the technology.*\n- *A streaming subscription — artists still get very little per play.*"),
  ]),

  section("Video: Laws that choke creativity", [
    video("Watch: Larry Lessig — Laws that choke creativity (TED). Watch at least the first 10 minutes.", "7Q25-S7jzgs"),
    text(
      "After the video: talk about it.",
      "- What is Lessig's main argument about copyright and the internet?\n- What examples of “remix culture” does he give? Are they creative or just copying?\n- Is the talk (from 2007) still relevant today, in the age of TikTok and AI?\n- Which side of today's debate does it support? How could the other side answer it?",
    ),
    suggested("**Help (answers depend on the video):**\n- *Copyright laws made for the age of CDs criminalize ordinary creativity online.*\n- *Video remixes and mash-ups — creative, in my view.*\n- *Even more relevant — TikTok and AI are built on remixing.*\n- *It supports the Proposition; the Opposition could say artists still need to be paid.*"),
    tip("Help the student turn the talk into debate evidence: *Lessig argues that… However, an opponent could say that…* Remind them to hedge (module 3): *It would appear that…*"),
  ]),

  section("Listening: Free for all?", [
    tip("A long listening — about 3 minutes 35 seconds. A radio discussion about free music and free knowledge. The guests are Leo, a guitarist, and Ji-woo, a researcher in Seoul, joining by video link. First listen: *Where do they agree and disagree?* Second listen: the tasks. Note arguments for the debate."),
    ...listening(
      "Listen to a radio discussion with Leo and Ji-woo.",
      "**Host:** Good evening. Tonight's question: should music and knowledge be free? With me in the studio is Leo, a guitarist whose band plays all over the city. And joining us from Seoul is Ji-woo, a researcher. Leo, you're a musician. Free music must sound like a nightmare.\n\n**Leo:** Partly. Look, when someone streams one of our songs, we get a tiny fraction of a cent. We'd need millions of plays just to pay for the van. So when people say music should be free, I want to ask them: who pays for the guitar strings? Who pays the rent?\n\n**Host:** So you're on Metallica's side?\n\n**Leo:** On the principle, yes. Musicians ought to decide how their work is used. But I wouldn't have handed over three hundred thousand fans' names. That was a disaster for their image. You needn't humiliate your audience to protect your rights.\n\n**Host:** Ji-woo, what about science?\n\n**Ji-woo:** It's a different situation. When I publish a paper, the journal doesn't pay me anything. My salary comes from the university, and the research is often funded by public money. Then the journal charges my own university — and anyone else — a lot of money to read it. Some articles cost forty dollars each. Students in poorer countries simply can't afford that.\n\n**Leo:** Forty dollars for one article? That's more than our concert tickets.\n\n**Ji-woo:** And sometimes you don't know whether the article is even useful until you've read it. Imagine paying for a song before you can hear the first second.\n\n**Leo:** Actually, that's how buying records worked when my dad was young. You looked at the cover and hoped.\n\n**Ji-woo:** Much more. So I understand why websites like Sci-Hub became popular. I'm not saying it's legal. But when people can't get access to knowledge they need for their studies or their patients, you can't be surprised that they look for other ways.\n\n**Host:** Should knowledge be completely free, then?\n\n**Ji-woo:** Reading it, ideally yes. That's what open access means. But someone still has to pay for peer review, editing and keeping the papers online. The question is who: the reader, the author, the university or the government.\n\n**Leo:** That's the same question for music, really. Not \"should it be free?\" but \"who pays, and how?\"\n\n**Host:** Leo, do you ever download things you haven't paid for?\n\n**Leo:** Dare I answer that on the radio? When I was fifteen, yes, absolutely. Everyone did. Then I started playing in a band and realized what it costs to make an album. Now I pay for streaming, I buy records at concerts, and if I really love an artist, I buy their T-shirt. That's where most of our money comes from, by the way. Not recordings — concerts and T-shirts.\n\n**Ji-woo:** In science, the equivalent is that a paper being read and cited is what helps your career. So most researchers actually want their work to be free. We just don't control where we publish — the famous journals do.\n\n**Host:** So you'd agree with each other more than I expected.\n\n**Leo:** I think we'd agree on this: creators should be paid fairly, and access shouldn't depend on how rich you are. The difficult part is designing a system that does both.\n\n**Ji-woo:** And not waiting twenty years for the law to catch up with the technology. With music, the law took years to catch up with the internet. Now we're doing the same thing with artificial intelligence.\n\n**Leo:** Don't get me started on AI copying our songs.\n\n**Host:** Perhaps that's a topic for another evening. Leo, Ji-woo, thank you both.",
    ),
    quiz("Listen and choose.", [
      { q: "What is Leo's main problem with free music?", options: ["*Musicians earn very little and still have costs.", "Free music sounds worse.", "Fans don't listen carefully."] },
      { q: "What does Leo think about Metallica's actions?", options: ["*He agrees with the principle but not with handing over fans' names.", "He supports everything they did.", "He thinks they were completely wrong."] },
      { q: "Why does Ji-woo say science is different?", options: ["*Journals don't pay researchers, and research is often publicly funded.", "Scientists are rich.", "Papers are always free."] },
      { q: "Where does most of the money for Leo's band come from?", options: ["*concerts and T-shirts", "streaming", "radio"] },
      { q: "What do Leo and Ji-woo agree on?", options: ["*Creators should be paid fairly, and access shouldn't depend on wealth.", "Everything should be free.", "Copyright should be abolished."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Leo says streaming pays a fraction of a cent per play.", true],
      ["Ji-woo is paid by the journals that publish her papers.", false],
      ["Some articles cost forty dollars each to read.", true],
      ["Ji-woo says Sci-Hub is legal.", false],
      ["Leo admits he downloaded music for free when he was fifteen.", true],
      ["They both think the law usually moves faster than technology.", false],
    ]),
    gaps(
      "Complete the sentences from the discussion.",
      "1. Musicians [ought] to decide how their work is used.\n2. I wouldn't have [handed] over three hundred thousand fans' names.\n3. You [needn't] humiliate your audience to protect your rights.\n4. [Dare] I answer that on the radio?\n5. A paper being read and [cited] is what helps your career.\n6. … not waiting twenty years for the law to [catch] up with the technology.",
    ),
    text("Talk about the listening.", "- Why is free music a problem for Leo?\n- What's unfair about academic journals, according to Ji-woo?\n- Should music and knowledge be free? Where is the line for you?"),
    suggested("**Answers:** *Streaming pays a tiny fraction of a cent — they'd need millions of plays to pay for the van. Researchers aren't paid by journals; research is often publicly funded, but journals charge universities — up to $40 an article — so students in poorer countries can't read it.*\n\n**Sample opinion:** *Research — free. Music — fairly paid.*"),
  ]),

  section("Debate preparation", [
    table("oxford-debate"),
    sort("Which side does each argument support? Sort. 🧩", {
      "✅ for: knowledge and music should be free": [
        "Publicly funded research should be free to read.",
        "Free access reduces inequality between rich and poor countries.",
        "Ideas grow by being shared and remixed.",
        "Musicians earn most from concerts, not recordings.",
        "Paywalls slow down medical progress.",
      ],
      "❌ against": [
        "Creators need income to keep creating.",
        "Editing, peer review and recording all cost money.",
        "Without copyright, big companies would copy small artists freely.",
        "“Free” often means paid for by advertising and data.",
        "Musicians and writers should decide how their work is used.",
      ],
    }),
    table("poi-language"),
    tip("TEACHER NOTES — the fourth Oxford-style debate (rules from 2.3). First vote now. ONE-TO-ONE: toss a coin for sides; offer 1–2 Points of Information. IN A GROUP: two teams, the rest are the audience. TIMES: preparation 8 min · openings 3 min · rebuttal prep 1 min · rebuttals 2 min · questions from the floor 2 min · reply speeches 2 min · second vote and feedback 4 min. Encourage the student to separate music and science — a strong speaker can concede one area and win the other."),
  ]),

  section("Your debate", [
    text(
      "Debate: This house believes that knowledge and music should be free ⚖️",
      "1. **First vote** — agree, disagree or undecided?\n2. **Prepare (8 min):** three arguments with evidence (Napster, Sci-Hub, streaming, open access, Lessig), and two expected arguments from the other side.\n3. **Opening speeches (3 min each)** — with Points of Information.\n4. **Rebuttals (2 min each).**\n5. **Questions from the floor (2 min).**\n6. **Reply speeches (2 min each)** — the main clash, no new arguments.\n7. **Second vote** — who changed their mind?\n\nTry to use: *They should have been asked… / Ought we to…? / Dare we…? / It can't have been intended that… / Admittedly…, but…*",
    ),
    suggested("**Proposition (should be free) — sample:** *Publicly funded research should be open; Sci-Hub shows the demand; artists earn more from concerts than recordings anyway.*\n\n**Opposition — sample:** *Creators need income; Napster nearly destroyed the music industry; \"free\" usually means someone else profits — platforms and advertisers.*\n\n**Your role:** take the other side; ask for evidence through POIs."),
    tip("Scoring (1–5 each): arguments and evidence · structure · rebuttal and POIs · language range (past modals, need / dare / ought, hedging) · delivery. One strength and one thing to improve. Compare the first and second votes."),
  ]),

  section("Module review: modals", [
    choose(
      "Choose.",
      "1. Napster [*must have been used/must have used/must been used] by millions of people.\n2. The band [*should have been asked/should have asked/should been asked] for permission.\n3. The song [*can't have been released/can't have released/can't been released] yet — it was unfinished.\n4. We [*needn't have bought/didn't need buy/needn't bought] the album — it's on the radio every day.\n5. [*Dare we/Do we dare to/Dare we to] ask how much artists really earn?\n6. [*Ought we to/Ought we/Ought to we] pay for research we have already funded?\n7. Students [*are supposed to/suppose to/are suppose to] cite their sources.\n8. You[*'d better not/'d not better/'d better not to] copy that essay.",
    ),
    drag(
      "Complete the paragraph with the words.",
      "Metallica felt that they [should] have been asked before their music was shared. Napster's founders [must] have known that copyright was a problem. Many fans thought the band [needn't] have attacked their own audience. Today, [dare] we say that streaming solved everything? Researchers [ought] to be able to share their work freely, and readers are [supposed] to respect the law — but the law has not always been fair.",
      ["shall", "mustn't", "dares"],
    ),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Payments to a creator each time their work is used are ___.", options: ["*royalties", "licenses", "paywalls"] },
      { q: "Works that anyone can use freely are in the ___.", options: ["*public domain", "fair use", "open market"] },
      { q: "Which band took Napster to court in 2000?", options: ["*Metallica", "Queen", "Nirvana"] },
      { q: "Presenting someone else's work as your own is ___.", options: ["*plagiarism", "piracy", "file-sharing"] },
    ]),
    box(
      "Phrase of the day: there's no such thing as a free lunch",
      "🍱 Everything has a cost, even if someone else pays it. Leo and Ji-woo would agree: the real question is *who pays, and how?*\n\n*Has today's debate changed your mind?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- hear how a heavy metal band went to war with a teenage programmer — and what happened next 🤘\n- discuss who should own songs, books and scientific knowledge 📚\n- debate: *This house believes that knowledge and music should be free.* ⚖️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Module 8 review: complete the sentences.",
        "1. He looked exhausted. He [must have been working] all night. (must / work — continuous)\n2. The data [can't have been checked] — it's full of errors. (can't / check — passive)\n3. We [needn't have hurried] — the train was late. (needn't / hurry)\n4. Without the grant, they [would have had to stop] the project. (would / have to / stop)\n5. [Dare] we ask what the real cost is?\n6. You [needn't] pay — it's open access.\n7. [Ought] we to share the data?\n8. Researchers are [supposed] to get approval first.",
      ),
      match("Match the words and the meanings.", [
        ["copyright", "the legal right to control copies"],
        ["infringe", "break a law or someone's rights"],
        ["a paywall", "a system that blocks non-paying users"],
        ["open access", "free to read for everyone"],
        ["the public domain", "works anyone can use freely"],
        ["fair use", "limited use without permission"],
      ]),
      trueFalse("Correct or not?", [
        ["She must have been waiting for hours.", true],
        ["You needn't to come tomorrow.", false],
        ["Dare we ask the question?", true],
        ["The letter can't have sent yet.", false],
        ["We ought not to rush the decision.", true],
      ]),
    ],
    "Homework: Module review",
  ),
  homework(
    [
      write(
        "Write the opening speech for the side you did NOT argue in class (220–260 words). Motion: This house believes that knowledge and music should be free. Give three arguments with evidence and answer one argument from the other side.",
        220,
        { read: "*Structure:* hook · three arguments with evidence (Napster, Sci-Hub, streaming, open access) · “My opponents will say… but…” · a strong final sentence." },
      ),
      record("Record your speech (2–3 minutes). Time yourself — and try not to read every word. 🎤", 180),
    ],
    "Homework: Writing and speaking",
  ),
]);
