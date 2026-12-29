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
  text,
  tip,
  trueFalse,
  video,
  words,
  write,
} from "../../kit";

// 7.3 Twenty minutes at Wembley — skills lesson (a rock "Easter egg"): Queen at Live Aid, 13 July 1985. No new grammar; review of cleft sentences (7.1) and fronting / inversion (7.2). V: live performance (charisma, stage presence, electrifying, spine-tingling, bring the house down…). S: "What makes a performance unforgettable?" Main format: Live Aid facts (true / false) + a long reading (~800 words) + the official Live Aid video of "Radio Ga Ga" + a long listening (Zarina's podcast: Laura remembers watching it as a child, Leo has only seen it online, ~3:35) + discussion.
// Facts checked: Live Aid — 13 July 1985, concerts at Wembley Stadium (London) and JFK Stadium (Philadelphia), organized by Bob Geldof and Midge Ure to raise money for famine relief in Ethiopia; about 72,000 people at Wembley; the global TV audience is usually estimated at well over a billion (figures of up to 1.9 billion are often quoted). Queen played for about 20 minutes: a shortened "Bohemian Rhapsody", "Radio Ga Ga", "Hammer to Fall", "Crazy Little Thing Called Love", part of "We Will Rock You" and "We Are the Champions"; Freddie Mercury's wordless call-and-response with the crowd ("Ay-Oh"); in "Radio Ga Ga" the whole stadium clapped in time with raised arms (as in the song's video); the band reportedly rehearsed for several days beforehand; in 2005 a poll of musicians, journalists and industry figures for British television named it the greatest live performance in rock history. The film "Bohemian Rhapsody" (2018) recreated the set, and Rami Malek won the Academy Award for Best Actor for playing Mercury. Freddie Mercury died in 1991.
// Vocabulary checked against A1–B2 and C1 modules 1–7.2: no repeats ("rapport", "once-in-a-lifetime" and "comeback" avoided — used before).
// Warm-up format: true / false (Live Aid) — after a quiz in 7.2. Characters: Zarina (her podcast), Laura (from Manchester), Leo (a guitarist).
export default lesson("c1-7.3", "Twenty minutes at Wembley", () => [
  section("Warm-up: 13 July 1985", [
    box(
      "Today you will…",
      "- travel back to one summer day in 1985, when a band played for twenty minutes and made history 🎸\n- read, watch and listen to the story of Queen at Live Aid 🎤\n- discuss what makes a performance unforgettable — any performance 🏆",
    ),
    trueFalse("Live Aid: true or false? 🤔", [
      ["Live Aid was held in two stadiums on the same day: in London and in Philadelphia.", true],
      ["The concerts raised money for famine relief in Ethiopia.", true],
      ["Queen played for over two hours.", false],
      ["The TV audience is usually estimated at well over a billion people.", true],
      ["Queen's performance was forgotten soon after the event.", false],
    ]),
    text(
      "Talk to your teacher.",
      "- Have you ever seen Queen perform — on video, in a film, anywhere? What do you remember?\n- What's the best live performance you've ever seen — a concert, a play, a match, a speech?\n- Why do you think some performances become legendary while others are forgotten?",
    ),
    suggested("**Sample answers:**\n- *Yes — in the film \"Bohemian Rhapsody\". The crowd singing along is unforgettable.*\n- *A small jazz concert in Almaty — the musicians were improvising and laughing.*\n- *Timing, emotion and a moment people share — and sometimes luck.*"),
    tip("Queen played for about twenty minutes — that's the point of the lesson's title. In 2005 a poll of musicians and journalists for British TV named their set the greatest live performance in rock history. Many students know the story from the 2018 film Bohemian Rhapsody."),
  ]),

  section("Vocabulary: Live performance", [
    words("Live performance", [
      ["stage presence", "✨ the ability to hold an audience's attention on stage", "Even standing still, she had incredible stage presence."],
      ["charisma", "🧲 a strong personal charm that attracts people"],
      ["showmanship", "🎪 skill in entertaining and impressing an audience"],
      ["electrifying", "⚡ extremely exciting"],
      ["spine-tingling", "🫨 so exciting or moving that you feel it physically"],
      ["mesmerizing", "🌀 holding your attention completely"],
      ["iconic", "🗽 very famous and seen as a symbol of something"],
      ["call-and-response", "🔁 a performer sings or shouts, the audience answers"],
      ["the crowd erupted", "🌋 the audience suddenly cheered very loudly"],
      ["bring the house down", "🏠 make an audience cheer and applaud wildly"],
      ["hold the audience in the palm of your hand", "🤲 have complete control over an audience"],
      ["be in your element", "🐟 be in a situation where you are happiest and best"],
    ]),
    match("Match the descriptions and the phrases.", [
      ["“He sang one note, and 70,000 people sang it back.”", "call-and-response"],
      ["“When the first chord came, everyone screamed at once.”", "the crowd erupted"],
      ["“She didn't need to move — everyone watched only her.”", "stage presence"],
      ["“At the end of the play, the applause went on for ten minutes.”", "bring the house down"],
      ["“On stage, he looked happier than anywhere else.”", "be in your element"],
      ["“That photo is on posters, T-shirts and mugs all over the world.”", "iconic"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. The last song was so [spine-tingling] that I had goosebumps.\n2. Fireworks, costumes and jokes — the band's [showmanship] was outstanding.\n3. The dancer was [mesmerizing]; I couldn't look away.\n4. With one gesture, he held the audience in the [palm] of his hand.\n5. The atmosphere in the stadium was [electrifying].\n6. Great leaders and great singers often share one quality: [charisma].",
    ),
    text("Use the new words. 🗣️", "- Describe a spine-tingling moment at a concert or event.\n- When are you most in your element?\n- What makes a performer bring the house down?"),
    suggested("**Sample answers:**\n- *When the whole stadium sang the chorus — the crowd erupted.*\n- *Teaching a group that's really engaged.*\n- *Energy, connection and a surprise.*"),
  ]),

  section("Word building: performance", [
    gaps(
      "Complete with the right form of the word in brackets.",
      "1. The band's [performance] at Live Aid became legendary. (perform)\n2. His voice was truly [unforgettable]. (forget)\n3. The concert was a huge [achievement] for everyone involved. (achieve)\n4. Mercury's [confidence] on stage was extraordinary. (confident)\n5. The crowd's [enthusiasm] grew with every song. (enthusiastic)\n6. The money raised went to famine [relief]. (relieve)",
    ),
  ]),

  section("Reading: Twenty minutes that changed everything", [
    tip("A long text (~800 words). First reading — 7 minutes: *Why is this performance still called one of the greatest ever?* Then the tasks. Ask the student to find three cleft sentences and three examples of fronting."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Live Aid was organized by Bob Geldof and Midge Ure.", true],
        ["Queen were the headline act and played at the end of the evening.", false],
        ["The band reportedly rehearsed for several days before the concert.", true],
        ["Freddie Mercury's call-and-response used the words of a famous song.", false],
        ["During “Radio Ga Ga”, the crowd copied the clapping from the song's video.", true],
        ["The 2018 film Bohemian Rhapsody recreated the performance.", true],
        ["The writer thinks the performance was great only because of luck.", false],
      ],
      {
        read: [
          "## 🎤 Twenty minutes that changed everything",
          "On the afternoon of 13 July 1985, around 72,000 people were packed into Wembley Stadium in London. Thousands of kilometers away, another crowd was filling the JFK Stadium in Philadelphia. The occasion was Live Aid, a pair of concerts organized by the musicians Bob Geldof and Midge Ure to raise money for the victims of famine in Ethiopia. Some of the most famous artists in the world played that day, and the broadcast was watched by an audience usually estimated at well over a billion people. Yet what most people remember about Live Aid is not the cause, nor the list of stars. It is twenty minutes in the early evening, when Queen walked on stage.",
          "It is easy to forget, knowing what happened next, that Queen did not arrive as the obvious stars of the day. They had been enormously successful in the 1970s, but by the mid-1980s some critics felt their best years were behind them. They were not the headline act; they were given a slot in the early evening, between other famous names, with strict instructions to play for no more than about twenty minutes. Little did the organizers know that this slot would be remembered long after the rest of the day had faded.",
          "What made the difference, according to many people who were there, was preparation. While other artists treated Live Aid as a relaxed charity appearance, Queen reportedly rehearsed for several days, designing a set that would work for a huge stadium crowd and a global television audience at the same time. Instead of new songs, they chose their biggest hits, cut down to fit the time: a shortened \"Bohemian Rhapsody\", \"Radio Ga Ga\", \"Hammer to Fall\", \"Crazy Little Thing Called Love\", a few lines of \"We Will Rock You\" and, finally, \"We Are the Champions\". There was no time to waste, and they wasted none.",
          "Then there was Freddie Mercury. Dressed in jeans and a white vest, he moved across the stage with an energy that seemed almost impossible to contain. Such was his stage presence that, within minutes, the stadium belonged to him. During \"Radio Ga Ga\", tens of thousands of people raised their arms and clapped in perfect time above their heads, exactly as fans had done in the song's video — an image that has since become iconic. It wasn't something the band could have ordered the crowd to do. The audience simply knew, and joined in.",
          "The most famous moment, however, had no words at all. Standing alone at the front of the stage, Mercury sang a long, wordless phrase — \"Ay-oh\" — and the entire stadium sang it back to him. He changed it, made it longer, higher, more complicated, and every time, 72,000 voices answered. It lasted less than a minute. To many viewers, it is still the purest example of a performer holding an audience in the palm of his hand. All it took was one voice and a crowd that was willing to follow it.",
          "Why does this performance still matter, decades later? Part of the answer is simply that it was electrifying to watch, and still is. But there is more to it than that. The set showed a band that understood its audience perfectly: not only the people in the stadium, but the millions watching on television, many of whom had never been to a rock concert. It showed the value of preparation behind something that looks spontaneous. And it showed how showmanship, when it is generous rather than self-indulgent, can make a huge crowd feel like a single group of friends.",
          "The performance has also had a remarkable second life. In 2005, a poll of musicians, journalists and music industry figures for British television named Queen's Live Aid set the greatest live performance in the history of rock. In 2018, the film *Bohemian Rhapsody* recreated it almost movement for movement, and Rami Malek won an Academy Award for his portrayal of Mercury. A new generation, many of whom were born long after Mercury's death in 1991, discovered the original performance online and watched it again and again.",
          "So great is the legend now that it is tempting to imagine the day as pure magic. The truth is both less mysterious and more impressive. A band that some had written off chose its songs carefully, rehearsed relentlessly, respected its time limit and then, for twenty minutes, gave everything. Only then did the magic happen. Perhaps that is the real lesson of Live Aid: great moments may look effortless, but they are rarely accidental. 🎸",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What does the writer say about Queen's position before Live Aid?", options: ["*Some critics felt their best years were behind them.", "They were the most popular band in the world.", "They had never played a stadium."] },
      { q: "According to many people who were there, what made the difference?", options: ["*careful preparation", "luck", "new songs"] },
      { q: "Why does the writer mention the clapping in “Radio Ga Ga”?", options: ["*to show how naturally the crowd joined in", "to criticize the audience", "to explain the song's lyrics"] },
      { q: "What does the writer say about showmanship?", options: ["*When it is generous, it can make a crowd feel like friends.", "It is always self-indulgent.", "It is less important than talent."] },
      { q: "What is the “real lesson” of Live Aid, according to the writer?", options: ["*Great moments look effortless but are rarely accidental.", "Charity concerts are always successful.", "Short performances are always better."] },
    ]),
    gaps(
      "Find words and phrases in the article.",
      "1. very full of people: [packed]\n2. a period of time given to someone in a schedule: a [slot]\n3. keep under control: [contain]\n4. decided that someone would fail (two words): written [off]\n5. without stopping, very determinedly: [relentlessly]\n6. needing no effort (or looking that way): [effortless]",
    ),
    text("Talk about the text.", "- What do most people remember about Live Aid? Why?\n- What makes a live performance unforgettable, as opposed to merely good?\n- Describe a live moment — a concert, match or speech — you'll never forget."),
    suggested("**Sample answers:**\n- *Queen's twenty-minute set — not the cause or the list of stars.*\n- *Connection with the crowd — that sense that everyone is sharing one moment.*\n- *A local concert where the whole crowd sang the chorus a cappella.*"),
  ]),

  section("Video: Queen at Live Aid", [
    video("Watch: Queen — Radio Ga Ga (Live Aid 1985), the official Live Aid channel.", "o-0ygW-B_gI"),
    text(
      "After the video: talk about it.",
      "- Describe what you see in the crowd. *What strikes you most is…*\n- How does Freddie Mercury use the space of the stage? His voice? His body?\n- Which details from the article can you see in the video?\n- Is the performance still electrifying today, or do you need to know the story to feel it?",
    ),
    suggested("**Help (answers depend on the video):**\n- *What strikes me most is that 72,000 people are clapping at exactly the same time.*\n- *He moves across the whole stage, plays with the crowd and uses his voice like an instrument.*\n- *The \"Ay-oh\" call and response, the clapping in \"Radio Ga Ga\".*\n- *I think it's still electrifying — but knowing the story makes it even stronger.*"),
    tip("Watch once without stopping. Then watch the crowd clapping again and ask the student to describe it in detail, using clefts and fronting: *Such was the energy that… What I didn't expect was…*"),
  ]),

  section("Listening: Where were you?", [
    tip("A long listening — about 3 minutes 35 seconds. Zarina's podcast: Laura watched Live Aid on TV as a child in Manchester; Leo, a guitarist, has only seen it online. First listen: *How did each of them experience it?* Second listen: the tasks."),
    ...listening(
      "Listen to Zarina's podcast about Live Aid with Laura and Leo.",
      "**Zarina:** Today we're talking about one concert, on one day in 1985. Laura, you were there — sort of.\n\n**Laura:** Sort of! I was eight, at my grandparents' house in Manchester. It was a hot Saturday, and the TV was on all day. My grandfather didn't like rock music at all. What he liked was the cricket, and he was very annoyed that it wasn't on.\n\n**Zarina:** So how did he end up watching Queen?\n\n**Laura:** That's the funny part. He came in to complain, sat down for a minute, and didn't move until it was over. I remember him saying, \"Well, that man can certainly sing.\" Coming from him, that was the highest praise imaginable.\n\n**Leo:** I love that. That's the whole point, isn't it? It wasn't only rock fans who were watching.\n\n**Zarina:** Leo, you weren't born yet.\n\n**Leo:** Not even close. I discovered it on YouTube when I was about fifteen. My dad showed it to me — he plays guitar too. I'd always thought of Queen as a band my parents listened to. Then I saw the crowd during \"Radio Ga Ga\" and I got goosebumps. Seventy thousand people clapping at exactly the same time. It wasn't until then that I understood what a stadium concert could be.\n\n**Zarina:** What strikes you as a musician?\n\n**Leo:** The discipline, honestly. People talk about Freddie Mercury's charisma, and of course that's real. But what impresses me most is how tight the band is. They'd chosen exactly the right songs, they cut them down so there wasn't a second wasted, and they finished on time. As a performer, that's incredibly hard. When you've got seventy thousand people screaming, you want to play forever.\n\n**Laura:** My grandmother said the same thing in her own way. She said, \"They're the only ones who look like they practiced.\"\n\n**Zarina:** Your grandmother sounds like a very good critic.\n\n**Laura:** She'd been a music teacher for forty years. Her verdict on most bands was \"too much hair, not enough rehearsal\". Queen were the exception. She even bought the record the following week.\n\n**Laura:** She was terrifying. And always right.\n\n**Zarina:** Leo, what about the famous \"Ay-oh\" moment?\n\n**Leo:** It's the bravest thing I've ever seen on a stage. He just stands there and sings a note, no instruments, no words, and waits. If the crowd hadn't answered, it would have been a disaster. But they did, every time. That's trust, going both ways. I've tried something similar in a tiny bar with forty people, and half of them were looking at their phones.\n\n**Zarina:** Did it work?\n\n**Leo:** Two people answered. One of them was my drummer.\n\n**Laura:** That counts!\n\n**Zarina:** Do you think something like that could happen today?\n\n**Laura:** I'm not sure it could. In 1985, everyone was watching the same thing at the same time, because there were only a few channels. Today we'd all be watching different clips on different phones.\n\n**Leo:** I disagree a little. Great moments still happen; we just share them differently. But I do think people now are filming instead of joining in. In that video, almost nobody is holding a camera. Their hands are free — so they clap.\n\n**Zarina:** That's a lovely detail.\n\n**Leo:** It's my new rule at our concerts. For one song, phones down, hands up.\n\n**Zarina:** And does it work?\n\n**Leo:** For about forty seconds. It's a start.\n\n**Zarina:** Laura, last word. What did you learn from that day?\n\n**Laura:** That you never know who's watching. Queen played for seventy thousand people and a billion more — and one grumpy old man in Manchester who hated rock music. And they won him over too.",
    ),
    quiz("Listen and choose.", [
      { q: "Why was Laura's grandfather annoyed at first?", options: ["*The cricket wasn't on TV.", "The music was too loud.", "He couldn't see the screen."] },
      { q: "How did Leo discover the performance?", options: ["*His dad showed it to him on YouTube.", "He saw it at a cinema.", "His teacher played it at school."] },
      { q: "What impresses Leo most as a musician?", options: ["*the band's discipline and timing", "Freddie Mercury's costume", "the size of the stage"] },
      { q: "Why does Leo call the “Ay-oh” moment brave?", options: ["*It would have been a disaster if the crowd hadn't answered.", "Mercury had a sore throat.", "It was not in the rehearsal."] },
      { q: "What is Leo's new rule at concerts?", options: ["*For one song, phones down, hands up.", "No phones at all.", "Only play twenty minutes."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Laura was eight years old in 1985.", true],
      ["Laura's grandfather loved rock music.", false],
      ["Laura's grandmother said Queen looked like they had practiced.", true],
      ["When Leo tried a call-and-response in a bar, most people answered.", false],
      ["Laura thinks it's easy for everyone to watch the same moment today.", false],
      ["Leo noticed that almost nobody in the 1985 crowd was holding a camera.", true],
    ]),
    gaps(
      "Complete the sentences from the podcast.",
      "1. What he [liked] was the cricket.\n2. It wasn't [until] then that I understood what a stadium concert could be.\n3. What impresses me [most] is how tight the band is.\n4. If the crowd hadn't [answered], it would have been a disaster.\n5. Their hands are [free] — so they clap.\n6. And they won him [over] too.",
    ),
    text("Talk about the listening.", "- How did Laura's grandfather end up watching Queen?\n- How did Leo discover Live Aid? What struck him as a musician?\n- Is there a performance that gave you goosebumps?"),
    suggested("**Answers:** *He came in to complain that the cricket wasn't on, sat down and didn't move until it was over: \"Well, that man can certainly sing.\" His dad showed him on YouTube at fifteen; the crowd clapping in \"Radio Ga Ga\" — and the band's discipline.*\n\n**Sample opinion:** *A choir singing in an old church.*"),
  ]),

  section("Module review: emphasis", [
    choose(
      "Choose.",
      "1. What made the difference [*was/were/being] preparation.\n2. It wasn't until the second song [*that/when/which] the crowd relaxed.\n3. All it took [*was/were/being] one note.\n4. So powerful [*was his voice/his voice was/his voice did] that the stadium fell silent.\n5. Little [*did they know/they knew/they did know] that history was being made.\n6. Such [*was the noise/the noise was/the noise did] that the band couldn't hear themselves.\n7. Only then [*did the magic happen/the magic happened/the magic did happen].\n8. What he did [*was walk/was walked/was walking] to the front of the stage.",
    ),
    drag(
      "Complete the paragraph with the words.",
      "[What] most people remember about Live Aid is not the cause but twenty minutes in the evening. [Little] did the organizers know what was about to happen. [So] perfect was the timing that not a second was wasted. It wasn't [until] the crowd answered Mercury's call that the band relaxed. [All] it took was one voice. [Such] was the effect that people still watch it today.",
      ["Which", "Few", "When"],
    ),
  ]),

  section("Let's talk: What makes a performance unforgettable?", [
    sort("What matters most in a live performance? Sort: essential or nice to have — in your opinion. 🧩", {
      "⭐ essential": ["preparation", "a connection with the audience", "the right choice of songs or material", "good sound", "energy"],
      "🎁 nice to have": ["spectacular costumes", "fireworks", "a famous guest", "an expensive stage", "a long show"],
    }),
    text(
      "Discuss 🗣️",
      "- The article says great moments are “rarely accidental”. Do you agree?\n- Think of a performance you'll never forget — a concert, a play, a match, a speech, even a teacher's lesson. What made it special?\n- Laura says a moment like Live Aid couldn't happen today. Leo disagrees. Who's right?\n- Should audiences put their phones away at concerts? Should venues ban them?\n\nUse: *What made it unforgettable was… / It wasn't until… that… / Such was… that… / Little did I know…*",
    ),
    suggested("**Sample answers:**\n- *I agree — Queen rehearsed for days; it only looked spontaneous.*\n- *A teacher's lesson where she told her own story — what made it special was the honesty.*\n- *Leo's right, partly — moments still happen, but they're shared on phones, not lived together.*\n- *Sample extra: \"Is it the performer or the audience that makes a moment legendary?\" — Both.*"),
    tip("The sort has a suggested answer only — let the student disagree and argue. Push for extended, structured answers (1–2 minutes each) with emphasis structures from the module. In a group: each student tells the story of an unforgettable performance; the group votes for the most vivid story."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "When the audience cheers suddenly and loudly, the crowd ___.", options: ["*erupts", "explodes up", "breaks"] },
      { q: "Make an audience cheer wildly: bring the ___ down.", options: ["*house", "roof up", "stage"] },
      { q: "Queen's Live Aid set lasted about…", options: ["*twenty minutes", "two hours", "five minutes"] },
      { q: "Be where you're happiest and best: be in your ___.", options: ["*element", "place", "zone up"] },
    ]),
    box(
      "Phrase of the day: the show must go on",
      "🎭 Whatever happens, the performance continues — also the title of a famous Queen song (1991).\n\n*When did you have to carry on even though something went wrong?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- travel back to one summer day in 1985, when a band played for twenty minutes and made history 🎸\n- read, watch and listen to the story of Queen at Live Aid 🎤\n- discuss what makes a performance unforgettable — any performance 🏆\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Module 7 review: complete the sentences.",
        "1. What [struck] me most was the silence. (strike)\n2. It wasn't [until] the end that I understood the title.\n3. [All] it needs is a shorter first act.\n4. What she [did] was rewrite the ending.\n5. So [beautiful] was the music that people cried. (beauty)\n6. Little [did] we know what was coming.\n7. [Gone] are the days when you bought tickets at the door.\n8. Such [was] the demand that they added a second concert.",
      ),
      match("Match the words and the meanings.", [
        ["charisma", "strong personal charm"],
        ["spine-tingling", "so moving you feel it physically"],
        ["showmanship", "skill in entertaining an audience"],
        ["mesmerizing", "holding your attention completely"],
        ["iconic", "very famous and symbolic"],
        ["stage presence", "the ability to hold an audience's attention"],
      ]),
      trueFalse("Correct or not?", [
        ["What I need is a holiday.", true],
        ["It wasn't until midnight when we left.", false],
        ["Little did she know about the surprise.", true],
        ["So loud the music was that we left.", false],
        ["Such was his talent that he became famous quickly.", true],
      ]),
    ],
    "Homework: Module review",
  ),
  homework(
    [
      write(
        "Write an article (220–260 words) for a music or culture website: “The performance I'll never forget”. Describe the event, the atmosphere and the moment that made it special, and explain what you think made it unforgettable. Use at least three cleft sentences and two examples of fronting.",
        220,
        { read: "*Plan:* set the scene · build up to the key moment · describe it vividly · reflect on why it mattered. Useful: *Little did I know… / What made it special was… / Such was the… that… / It wasn't until… that…*" },
      ),
      record("Record a 1–2 minute “Where were you?” story: a public event, concert or match you remember clearly. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
