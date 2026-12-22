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
  words,
  write,
} from "../../kit";

// 7.2 Strange though it may seem… — G: fronting and inversion for effect: So + adjective + was + subject + that…, Such + be + noun + that…, Little did…, Only after / Only then + inversion, Gone are the days when…, object / complement fronting (That I can understand), place + verb + subject (On the stage stood…); review of "Strange though it may seem / Much as…" (5.2). V: stage, film and music (a standing ovation, steal the show, a cult following, typecast, a box-office flop, an acquired taste…). S: defend an unpopular opinion. Main format: flop or classic? (quiz) + a long reading (Leo on the song nobody wanted, ~770 words) + a long listening (Zarina's "unpopular opinions" episode with Laura and Leo, ~3:25).
// Facts checked: Blade Runner (1982) — a box-office disappointment that later became a cult classic; The Shawshank Redemption (1994) — modest box-office takings, later one of the most loved films (for years at the top of IMDb's user ratings); Herman Melville's Moby-Dick (1851) sold poorly in his lifetime; It's a Wonderful Life (1946) — a box-office disappointment that later became a Christmas classic thanks to TV. Robert Zajonc (1968) — the "mere exposure effect": people tend to like things more the more often they are exposed to them.
// Vocabulary checked against A1–B2 and C1 modules 1–7.1: no repeats.
// Warm-up format: quiz (flop or classic?) — after true / false in 7.1. Characters: Leo (his band, his dad's guitar; drummer Sanzhar), Zarina (her podcast), Laura.
export default lesson("c1-7.2", "Strange though it may seem…", () => [
  section("Warm-up: Flop or classic?", [
    box(
      "Today you will…",
      "- find out why some flops become classics — and some hits are forgotten 🎬\n- tell stories with drama: *So popular was the show that… Little did we know… Gone are the days when…* 🎭\n- defend an unpopular opinion — and win the argument 🔥",
    ),
    quiz("What happened next? Choose. 🎬", [
      { q: "Blade Runner (1982) disappointed at the box office. Later it…", options: ["*became a cult classic", "was completely forgotten", "was banned"] },
      { q: "The Shawshank Redemption (1994) earned modest box-office takings. Later it…", options: ["*became one of the most loved films of all time", "was never shown on TV", "was remade five times"] },
      { q: "Moby-Dick (1851) sold poorly in Melville's lifetime. Today it is…", options: ["*considered one of the great American novels", "out of print", "a children's book"] },
      { q: "It's a Wonderful Life (1946) was a box-office disappointment. Later it…", options: ["*became a Christmas classic thanks to TV", "was lost forever", "won every award"] },
    ]),
    text(
      "Talk to your teacher.",
      "- Do you know a film, book or song that was ignored at first and loved later — or the opposite?\n- Is there something you love that most people find strange or boring?\n- Do critics matter to you when you choose a film or a book?",
    ),
    suggested("**Sample answers:**\n- *\"Blade Runner\" flopped at first and is now a classic.*\n- *I love old Soviet cartoons — my friends find them boring.*\n- *Not much — I trust friends more than critics.*"),
    tip("All four answers are “a” — the point is the pattern: many classics were flops first. Keep the second question: it leads into today's speaking task, defending an unpopular opinion."),
  ]),

  section("Vocabulary: Stage, screen and music", [
    words("Stage, film and music", [
      ["a standing ovation", "👏 when the audience stands up to applaud", "The final scene got a standing ovation."],
      ["steal the show", "⭐ be the best or most noticed performer"],
      ["upstage", "🎭 take attention away from someone else"],
      ["stage fright", "😰 fear of performing in front of an audience"],
      ["ad-lib", "🗯️ say something that isn't in the script"],
      ["a cameo", "🎬 a very small role played by a famous person"],
      ["typecast", "🏷️ always given the same kind of role"],
      ["a box-office flop", "📉 a film that earns much less than expected"],
      ["a sell-out", "🎟️ a show with all tickets sold"],
      ["critically acclaimed", "📰 highly praised by critics"],
      ["a cult following", "🕯️ a small but very loyal group of fans"],
      ["an acquired taste", "🫒 something you learn to like over time"],
    ]),
    match("Match the sentences and the phrases.", [
      ["“He always plays the villain. He's never been the hero.”", "typecast"],
      ["“The famous director appears for three seconds as a taxi driver.”", "a cameo"],
      ["“She forgot her line and invented a joke — the audience loved it.”", "ad-lib"],
      ["“The child actor was so good that nobody watched the star.”", "steal the show"],
      ["“Nobody went to see it, but a few people watch it every year, religiously.”", "a cult following"],
      ["“I hated jazz at first. Now I can't live without it.”", "an acquired taste"],
    ]),
    gaps(
      "Complete with a word or phrase from the list above.",
      "1. All three concerts were a [sell-out] — tickets disappeared in minutes.\n2. When the play ended, the whole theater rose for a standing [ovation].\n3. Despite its huge budget, the film was a box-office [flop].\n4. Even famous actors suffer from stage [fright] before a premiere.\n5. The documentary was critically [acclaimed] but few people saw it.\n6. The lead singer was annoyed when the guitarist tried to [upstage] him.",
    ),
    quiz("Choose the right phrase.", [
      { q: "The film cost $200 million and earned $40 million. It was…", options: ["*a box-office flop", "a sell-out", "a cameo"] },
      { q: "She shakes and feels sick before every concert. She suffers from…", options: ["*stage fright", "a cult following", "an acquired taste"] },
      { q: "Every critic loved it. It was…", options: ["*critically acclaimed", "typecast", "upstaged"] },
      { q: "Blue cheese, jazz and opera are often described as…", options: ["*an acquired taste", "a standing ovation", "an ad-lib"] },
    ]),
    tip("Collocations: *get / receive a standing ovation, suffer from stage fright, attract a cult following, be typecast as (a villain)*. *Ad-lib* can be a verb or a noun."),
    text("Use the new words. 🗣️", "- Which actor has been typecast, in your view?\n- Have you ever had stage fright? How did you deal with it?\n- Name a film that was a box-office flop but critically acclaimed — or the other way round."),
    suggested("**Sample answers:**\n- *Actors who always play villains.*\n- *At school concerts — breathing slowly helped.*\n- *Blade Runner flopped at first and is now a classic.*"),
  ]),

  section("Grammar: Fronting for effect", [
    quiz("Notice the rule 🔍 Look: “So popular was the song that we played it twice.” · “Little did we know what would happen.” · “Gone are the days when bands sold CDs.”", [
      { q: "“So popular was the song that…” is the same as…", options: ["*The song was so popular that…", "The song was popular so…", "So the song was popular…"] },
      { q: "“Little did we know…” means…", options: ["*We had no idea…", "We knew a little…", "We didn't want to know…"] },
      { q: "Why do writers and speakers use these structures?", options: ["*for drama and emphasis, especially in stories", "because they are shorter", "because they are informal"] },
    ]),
    table("fronting"),
    choose(
      "Choose the correct option.",
      "1. So loud [*was the applause/the applause was/the applause did] that the band couldn't hear themselves.\n2. Such [*was the demand/the demand was/the demand did] that they added another show.\n3. Little [*did she know/she knew/she did know] that the agent was in the audience.\n4. Only after the premiere [*did they realize/they realized/they did realize] how good the film was.\n5. Gone [*are the days/the days are/is the days] when you had to wait a week for the next episode.\n6. That kind of music I [*can't stand/can't stand it/can't standing].\n7. On the stage [*stood an old piano/an old piano stood it/stood it an old piano].\n8. Strange [*though it may seem/though may it seem/it may seem though], I enjoy sad films.",
    ),
    gaps(
      "Rewrite the sentences. Start with the words given.",
      "1. The concert was so popular that it sold out in an hour. → So [popular was the concert] that it sold out in an hour.\n2. The excitement was so great that people were crying. → Such [was the excitement] that people were crying.\n3. We didn't know that the night would change our lives. → Little [did we know] that the night would change our lives.\n4. We understood the song only after the singer explained it. → Only after the singer explained it [did we understand] the song.\n5. The days when you bought music on CDs are gone. → Gone [are the days] when you bought music on CDs.\n6. A single microphone stood in the middle of the stage. → In the middle of the stage [stood a single microphone].",
    ),
    drag(
      "Complete the story with the words.",
      "[Little] did I know, when I bought my first guitar, that music would become my life. [So] bad was my first concert that half the audience left. [Such] was my embarrassment that I almost gave up. Only years later [did] I realize how much that night taught me. [Gone] are the days when I was afraid of empty seats. [Strange] though it may seem, I'm grateful for that disaster.",
      ["Few", "Very", "Much"],
    ),
    tip("Say it right: fronted words carry strong stress, with a pause after the fronted part: *SO popular was the show ‖ that…* *LITtle did we KNOW ‖ that…* These structures are mostly for writing and storytelling — use them for effect, not in every sentence."),
  ]),

  section("Reading: The song nobody wanted", [
    tip("A long text (~770 words). First reading — 7 minutes: *How did Leo's least favorite song become the band's most popular?* Then the tasks. Ask the student to find five examples of fronting or inversion."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Leo wrote the song in a few minutes after an argument.", true],
        ["The song was popular from the first time the band played it.", false],
        ["A fan filmed the band playing the song at a small concert.", true],
        ["The mere exposure effect suggests we like things more the more often we hear them.", true],
        ["Leo now refuses to play the song at concerts.", false],
        ["Leo thinks audiences are always wrong.", false],
      ],
      {
        read: [
          "## 🎸 The song nobody wanted",
          "*by Leo, a guitarist (his band plays every weekend somewhere in Almaty)*",
          "Every band has a song it is slightly embarrassed by. Ours is called \"Bus Number Nine\". I wrote it in about ten minutes, after an argument with our drummer, Sanzhar, about whether we should take a taxi or a bus to a gig. It has three chords, one joke and a chorus that is, frankly, a bit silly. We recorded it at the end of a long day in the studio because we had twenty minutes left and nothing better to do. Little did we know that it would become the most popular thing we have ever made.",
          "For the first year, nobody cared about it at all. We played it near the end of our concerts, usually when people were already looking for their coats. Then, one rainy evening in a tiny bar, something strange happened. A group of students at the front started singing the chorus back to us — loudly, and wrong. So infectious was their energy that the whole room joined in. One of them filmed it on her phone. Within a week, the video had been shared thousands of times.",
          "Gone were the days when we had to beg friends to come to our concerts. Suddenly, people were turning up specifically to hear that song, wearing bus tickets on their T-shirts and shouting \"Nine! Nine!\" between songs. Such was the demand that we started playing it twice: once in the middle of the set and once as an encore. Our more serious songs — the ones I had spent months writing, the ones I was genuinely proud of — got polite applause. \"Bus Number Nine\" got a standing ovation.",
          "I'll be honest: at first, I found this a little painful. That a three-chord joke should be more successful than my best work seemed deeply unfair. I wondered whether the audience simply had bad taste. Our bass player, who reads more psychology than anyone I know, had a different explanation.",
          "She told me about a series of experiments by the psychologist Robert Zajonc, published in 1968. Zajonc showed people unfamiliar words, shapes and faces, some many times and some only once. The more often people had seen something, the more they tended to like it — even when they couldn't remember having seen it before. He called this the *mere exposure effect*. It helps to explain why songs we hated on the radio sometimes become favorites after the twentieth time, and why so many films that flopped at the cinema later found a cult following on television.",
          "\"Bus Number Nine\", she pointed out, had one huge advantage over my serious songs: we had played it at every single concert for a year. The audience had heard it again and again. The other songs, we changed all the time. Only after she explained this did I realize that I had been testing my best work under the worst possible conditions.",
          "But that wasn't the whole story, and I knew it. Familiarity explains why people liked the song more. It doesn't explain why they started singing it in the first place. And here, I think, the audience understood something I had missed. \"Bus Number Nine\" is not a clever song. It doesn't try to be. It is about something everybody in this city recognizes: waiting in the cold for a bus that doesn't come, and laughing about it with the person next to you. My serious songs were about my feelings. That song was about *their* lives.",
          "Strange though it may seem, I now think of it as one of our most honest songs. It taught me that a song doesn't have to be complicated to matter. It also taught me humility: an audience is not a jury that gives you a grade. It's a partner in the performance, and sometimes it knows better than you do which song deserves to live.",
          "So yes, we still play \"Bus Number Nine\" at every concert. Twice. Sanzhar still insists it was his idea to take the bus. And on the rare evenings when nobody shouts \"Nine!\", I miss it far more than I would ever admit — until now. 🚌",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why did the band record “Bus Number Nine”?", options: ["*They had twenty minutes left in the studio.", "Their manager asked them to.", "It was their best song."] },
      { q: "What changed the song's fortunes?", options: ["*Students sang along, and a video of it was shared widely.", "It was played on national radio.", "It won a competition."] },
      { q: "How did Leo feel about the song's success at first?", options: ["*It seemed unfair to his more serious songs.", "He was delighted.", "He didn't notice."] },
      { q: "What does the mere exposure effect explain, according to the bass player?", options: ["*why the audience liked the song more over time", "why the song was written", "why the band argued"] },
      { q: "What is Leo's final view of the audience?", options: ["*It's a partner that sometimes knows better.", "It always has bad taste.", "It should be ignored."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. spreading quickly from person to person (about energy or laughter): [infectious]\n2. ask in a desperate way: [beg]\n3. appeared, arrived (two words): turning [up]\n4. being well known or common to you: [familiarity]\n5. the quality of not thinking you are better than others: [humility]\n6. a group that decides the result in a court: a [jury]",
    ),
    text("Talk about the text.", "- How was \"Bus Number Nine\" written and recorded? Why is the band slightly embarrassed by it?\n- Why do audiences sometimes love what artists themselves consider minor?\n- Have you ever done something quickly that turned out better than your careful work?"),
    suggested("**Sample answers:**\n- *In ten minutes after an argument, recorded with twenty spare minutes — three chords and a silly chorus.*\n- *Because simplicity and honesty connect more than polish.*\n- *Yes — a quick speech I improvised was better received than my rehearsed one.*"),
  ]),

  section("Listening: Unpopular opinions", [
    tip("A long listening — about 3 minutes 25 seconds. Zarina's podcast has a new game: each guest defends an unpopular opinion. Her guests are Laura and Leo. First listen: *What are their unpopular opinions?* Second listen: the tasks. Ask the student to note fronting and inversion."),
    ...listening(
      "Listen to Zarina's “unpopular opinions” episode with Laura and Leo.",
      "**Zarina:** Welcome to a new game on the podcast: Unpopular Opinions. Each guest defends something most people disagree with, and the listeners vote. Laura, you're first.\n\n**Laura:** Right. My unpopular opinion is that the book is not always better than the film.\n\n**Zarina:** Oh, that's brave. Especially for an English teacher.\n\n**Laura:** I know. My colleagues will never speak to me again. But hear me out. Some books are brilliant to read and very slow on screen. And some quite ordinary books have become wonderful films because a director saw something in them that the writer didn't. A film can do things a book can't — music, silence, a face that tells you everything without a single word.\n\n**Leo:** Give us an example.\n\n**Laura:** Plenty of people would say that some of the greatest films ever made were based on novels that hardly anyone remembers now. Strange though it may seem, a mediocre book can be the perfect starting point for a great film, because the director has room to change things.\n\n**Zarina:** And the opposite?\n\n**Laura:** That I'll admit: most of the time, if a book is a true masterpiece, the film is a disappointment. So the rule isn't \"the film is better\". The rule is \"stop saying the book is always better\".\n\n**Zarina:** That's a very carefully defended position.\n\n**Leo:** It's a teacher's answer. You've protected yourself from every possible attack.\n\n**Laura:** Twenty years of students arguing with me will do that. Only after my first year of teaching did I learn never to say \"always\".\n\n**Zarina:** Noted. Leo, your turn.\n\n**Leo:** Mine is about concerts. I think standing ovations have lost their meaning.\n\n**Zarina:** What do you mean?\n\n**Leo:** Gone are the days when an audience stood up only for something extraordinary. Now people stand up at the end of almost every show — school plays, average musicals, concerts where half the songs were out of tune. It's become automatic. And if everything gets a standing ovation, then nothing really does.\n\n**Laura:** But isn't it just people being kind?\n\n**Leo:** Partly. And partly, I think, people want to feel that the evening was special, because they paid a lot for the tickets. Little do they realize that by standing up for everything, they take the meaning away from the nights that really deserve it.\n\n**Zarina:** Do you stand up?\n\n**Leo:** Only when I can't help it. The last time was at a jazz concert where an old pianist played for two hours without a break, and the final piece was so beautiful that nobody moved for a few seconds after it ended. Such was the silence that you could hear the rain outside. Then everyone stood up at once. That was a real ovation.\n\n**Zarina:** That's lovely.\n\n**Leo:** And then there's my band, of course. When people stand up for our silly bus song, I don't take it too seriously.\n\n**Zarina:** Laura, do you agree with him?\n\n**Laura:** Much as I hate to admit it, I do. I stood up at my nephew's school play last month, and he played a tree.\n\n**Leo:** Was he a good tree?\n\n**Laura:** He was an outstanding tree. He stole the show, as far as I'm concerned.\n\n**Zarina:** Right, time for the vote. Listeners, message us. Laura: is the book always better? Leo: are standing ovations meaningless? I'll tell you the results next week.\n\n**Leo:** I'm going to lose, aren't I?\n\n**Zarina:** So unpopular was your opinion that I've already had three angry messages. And we're still recording.",
    ),
    quiz("Listen and choose.", [
      { q: "What is Laura's unpopular opinion?", options: ["*The book is not always better than the film.", "Films are always better than books.", "Books are boring."] },
      { q: "Why can an ordinary book become a great film, according to Laura?", options: ["*The director has room to change things.", "Films have bigger budgets.", "Readers are lazy."] },
      { q: "What is Leo's unpopular opinion?", options: ["*Standing ovations have become automatic and lost their meaning.", "Concerts are too expensive.", "Jazz is boring."] },
      { q: "When did Leo last give a standing ovation?", options: ["*after a jazz pianist's two-hour concert", "at his own band's concert", "at a school play"] },
      { q: "Why does Laura partly agree with Leo?", options: ["*She stood up at her nephew's school play, where he played a tree.", "She never stands up.", "She hates concerts."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The listeners will vote on the opinions.", true],
      ["Laura says the film is always better than a masterpiece book.", false],
      ["Leo thinks people stand up partly because tickets were expensive.", true],
      ["After the jazz concert, the audience stood up immediately, without a pause.", false],
      ["Laura's nephew played a tree in a school play.", true],
      ["Zarina has received angry messages about Leo's opinion.", true],
    ]),
    gaps(
      "Complete the sentences from the podcast.",
      "1. [Strange] though it may seem, a mediocre book can be the perfect starting point.\n2. That I'll [admit]: most of the time, the film is a disappointment.\n3. [Gone] are the days when an audience stood up only for something extraordinary.\n4. [Little] do they realize that by standing up for everything, they take the meaning away.\n5. [Such] was the silence that you could hear the rain outside.\n6. [So] unpopular was your opinion that I've already had three angry messages.",
    ),
    text("Talk about the listening.", "- What's Laura's unpopular opinion? How does she defend it?\n- What does she admit?\n- Book or film: which is usually better for you? Give an example."),
    suggested("**Answers:** *The book is not always better than the film — films can use music, silence and faces; a mediocre book can be the perfect starting point for a great film. She admits that when a book is a true masterpiece, the film is usually a disappointment.*\n\n**Sample opinion:** *\"The Lord of the Rings\" — the films are as good as the books.*"),
  ]),

  section("Let's talk: Defend your unpopular opinion", [
    text(
      "Unpopular opinions 🔥",
      "Choose one — or bring your own:\n\n- Sequels are often better than the originals.\n- Live concerts are overrated; recordings sound better.\n- Reality TV is a form of art.\n- Classical music is boring for most people, and that's fine.\n- Subtitles are always better than dubbing.\n- It's OK to leave a film or a play in the middle.\n\nDefend it for **2 minutes**. Then your teacher argues against you — you must respond.\n\nUse: *Strange though it may seem… / Little do people realize that… / Gone are the days when… / So… is… that… / That I'll admit, but…*",
    ),
    suggested("**Sample defense (\"Sequels are often better\"):** *Unpopular as it may be, I'd argue that sequels are often better. So strong is the pressure on a second film that studios invest more and take bigger risks. Take \"The Dark Knight\" — far better than the first. Little did audiences expect that.*\n\n**Your role:** disagree politely and push for examples: *But surely… What about…?*\n\n**Check:** fronting and inversion for emphasis."),
    tip("Encourage concession plus counter-argument (*That I'll admit — but…*). Note fronting used for effect and check word order after *Little / Only after / So + adjective* (inversion). In a group: run it like Zarina's game — each student defends an opinion, the group votes."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Little ___ that the director was watching.", options: ["*did they know", "they knew", "knew they"] },
      { q: "So moving ___ that people cried.", options: ["*was the speech", "the speech was", "did the speech"] },
      { q: "A very small role played by a star is a ___.", options: ["*cameo", "typecast", "flop"] },
      { q: "A show with every ticket sold is a ___.", options: ["*sell-out", "sell-off", "sold-up"] },
    ]),
    box(
      "Phrase of the day: one man's meat is another man's poison",
      "🍲 What one person loves, another can't stand. A perfect summary of Laura's and Leo's unpopular opinions.\n\n*What's your “meat” that others find “poison”?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out why some flops become classics — and some hits are forgotten 🎬\n- tell stories with drama: *So popular was the show that… Little did we know… Gone are the days when…* 🎭\n- defend an unpopular opinion — and win the argument 🔥\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose.",
        "1. So [*expensive were the tickets/the tickets were expensive/the tickets expensive were] that we stayed at home.\n2. Such [*was his talent/his talent was/his talent did] that he was famous at twenty.\n3. Little [*did I expect/I expected/I did expect] to enjoy the opera.\n4. Only then [*did she understand/she understood/she did understand] the ending.\n5. Gone [*are the days/the days are gone/is the days] when cinemas showed only one film.\n6. Into the room [*walked the director/the director walked it/it walked the director].\n7. Much as I [*admire/admiring/admired] her, I don't like this film.\n8. That song I [*will never forget/will never forget it/never forget it will].",
      ),
      gaps(
        "Rewrite the sentences. Use the word in brackets.",
        "1. The show was so funny that we couldn't stop laughing. (so) → [So funny was the show] that we couldn't stop laughing.\n2. The noise was so great that the actors stopped. (such) → [Such was the noise] that the actors stopped.\n3. I had no idea how famous she would become. (little) → [Little did I know/Little did I realize] how famous she would become.\n4. We only relaxed after the first song. (only) → [Only after the first song did we relax].\n5. Nobody watches the evening news together any more. (gone) → [Gone are the days when] everyone watched the evening news together.\n6. Although it seems strange, I prefer silent films. (though) → Strange [though it may seem/though it seems], I prefer silent films.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["typecast", "always given the same kind of role"],
        ["a cult following", "a small but loyal group of fans"],
        ["stage fright", "fear of performing"],
        ["critically acclaimed", "highly praised by critics"],
        ["upstage", "take attention away from someone"],
        ["an acquired taste", "something you learn to like over time"],
      ]),
      write(
        "Write an opinion article (220–260 words) for a culture website: defend your unpopular opinion from the lesson. Give at least two arguments, admit one weakness, and end with a memorable final sentence. Use at least four examples of fronting or inversion.",
        220,
        { read: "*Useful:* Strange though it may seem… · Little do most people realize… · Gone are the days when… · Such is the… that… · That I'll admit, but… · Only when… do we…" },
      ),
      record("Record a 1–2 minute story: “The best (or worst) performance I've ever seen.” Use at least three dramatic structures from the lesson. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
