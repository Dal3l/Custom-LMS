import { box, choose, lesson, listening, quiz, section, tip, trueFalse, type ContentBlock } from "../kit";

// English placement test (A1–C1): five parts, one per level. Every part has one
// block per grammar topic of that level (3 questions each, see topics.ts),
// vocabulary, a reading and a listening. Only auto-checked tasks. The student
// stops when a part is too difficult; the teacher's report (Placement report in
// the lesson's tools / in the homework review) counts only answers that were
// right on the FIRST try and points at the lessons of our courses to take.
//
// Items are checked to have one right answer only (the other options are wrong,
// not just "less usual"). Facts in the texts are general knowledge.

/** Each block that checks a topic, in the order of the test. */
export const TAGGED: { topic: string; block: ContentBlock }[] = [];
const t = (topic: string, block: ContentBlock): ContentBlock => {
  TAGGED.push({ topic, block });
  return block;
};
const g = (topic: string, n: number, source: string) => t(topic, choose(`Task ${n}. Choose the correct option.`, source));

const stopRule = (next: string) =>
  tip(
    `How the student goes on: ${next} opens by itself only when every question of this part is answered and at least half are right on the first try. Otherwise the test ends here and the student sees their approximate level. (You, the teacher, always see all the parts.)`,
  );

export const placementLesson = lesson("placement-en-1", "English placement test (A1–C1)", () => [
  section("Before you start", [
    box(
      "How the test works 📝",
      "- 5 parts: **A1 → A2 → B1 → B2 → C1**. Each part is a little harder.\n- Answer **every** question of the part and press **Check** once. Your **first** answer counts — so think before you check.\n- Then press **Next part** at the top of the page. The next part opens if you got at least half right.\n- If a part is too difficult, the test ends by itself and shows your approximate level. That's normal!\n- No dictionary, no translator, no help — the result shows your real level and what to learn next. 🎯\n- About 10–12 minutes per part.",
    ),
    tip(
      "How to use it: open this lesson in the student's class (or send it as homework). The student does the parts in order; each next part opens only with at least half right on the first try, otherwise the test ends and shows the student an approximate level. Then open **Placement report** (in the lesson's tools, or under the homework answers): it shows the level, where to start in our courses, the student's gaps with the exact lessons to take, and — on request — an explanation from the AI assistant. Only first-try answers count, so ask the student not to check the same task again and again.",
    ),
  ]),

  // ---------------------------------------------------------------- A1
  section("Part 1 · A1", [
    g("a1-be", 1, "1. My sister [*is/are/am] a doctor.\n2. [*Are/Is/Am] you from Almaty?\n3. We [*aren't/isn't/not] at home now."),
    g("a1-this", 2, "1. Look at [*those/that/this] birds in the sky!\n2. Two [*children/childs/childrens] are playing in the park.\n3. — What's [*this/these/those] in my hand? — It's a key."),
    g("a1-have", 3, "1. My brother [*has/have/haves] two cats.\n2. This is [*Anna's/Anna/Annas'] phone.\n3. [*Do/Does/Are] you have a car?"),
    g("a1-there", 4, "1. [*There are/There is/It is] three windows in my room.\n2. Is there a bank [*near/at/on] here?\n3. The lamp is [*between/under/on] the sofa and the chair."),
    g("a1-ps", 5, "1. She [*works/work/working] in a bank.\n2. [*Does/Do/Is] your brother like football?\n3. I [*don't/doesn't/not] drink coffee."),
    g("a1-can", 6, "1. Can you [*swim/swimming/to swim]?\n2. My grandmother [*can't/doesn't can/not can] use a smartphone.\n3. [*Can I/Do I can/I can] open the window, please?"),
    g("a1-like", 7, "1. I love [*reading/read/reads] books.\n2. This is my friend Tom. I like [*him/he/his] a lot.\n3. My parents hate [*getting up/get up/gets up] early."),
    g("a1-pc", 8, "1. Shh! The baby [*is sleeping/sleeps/sleeping].\n2. I usually [*walk/am walking/walking] to work.\n3. — What [*are you doing/do you do/you are doing] now? — I'm cooking."),
    g("a1-count", 9, "1. Is there [*any/some/a] milk in the fridge?\n2. How [*many/much/lot] apples do you need?\n3. We need [*some/any/a] bread for breakfast."),
    g("a1-past", 10, "1. I [*was/were/am] at home yesterday.\n2. They [*were/was/are] in Paris last summer.\n3. We [*watched/watch/watching] a film last night."),
    g("a1-time", 11, "1. The lesson starts [*at/on/in] 9 o'clock.\n2. My birthday is [*in/on/at] July.\n3. I don't work [*on/in/at] Sundays."),
    t(
      "a1-vocab",
      quiz("Task 12. Words. Choose the answer.", [
        { q: "My mother's mother is my…", options: ["*grandmother", "aunt", "sister"] },
        { q: "You wear them on your feet:", options: ["*shoes", "gloves", "hats"] },
        { q: "You see with your…", options: ["*eyes", "ears", "nose"] },
        { q: "You buy bread at a…", options: ["*bakery", "pharmacy", "bank"] },
        { q: "It's cold — put on your…", options: ["*jacket", "T-shirt", "shorts"] },
        { q: "A place where you can watch a film:", options: ["*a cinema", "a library", "a hospital"] },
      ]),
    ),
    t(
      "a1-reading",
      trueFalse(
        "Task 13. Read. True or false?",
        [
          ["Daniyar lives in Shymkent now.", false],
          ["He works in an IT company.", true],
          ["He goes to work by car.", false],
          ["His brother can cook very well.", true],
        ],
        {
          read: "Hi! I'm Daniyar. I'm 25 and I'm from Shymkent, but now I live in Astana with my brother. I work in an IT company. I start work at 9 o'clock and finish at 6. I don't have a car — I go to work by bus. In the evening I play football or watch series. My brother is a student. He can cook very well! On Saturdays we visit our parents.",
        },
      ),
    ),
    ...listening(
      "Task 14. Listen. Mia is in a café.",
      "**Waiter:** Hello! What can I get you?\n\n**Mia:** Hi! Can I have a cheese sandwich and a cup of tea, please?\n\n**Waiter:** Sure. Black tea or green tea?\n\n**Mia:** Green tea, please.\n\n**Waiter:** Anything else?\n\n**Mia:** Yes, a piece of chocolate cake. How much is it all?\n\n**Waiter:** That's eight dollars fifty.\n\n**Mia:** Here you are. Thank you!",
    ),
    t(
      "a1-listening",
      quiz("Task 15. Listen and choose.", [
        { q: "Mia's sandwich:", options: ["*cheese", "chicken", "egg"] },
        { q: "Her tea:", options: ["*green tea", "black tea", "no tea"] },
        { q: "Her dessert:", options: ["*chocolate cake", "ice cream", "apple pie"] },
        { q: "How much is it all?", options: ["*$8.50", "$18.50", "$8.15"] },
      ]),
    ),
    stopRule("Part 2"),
  ]),

  // ---------------------------------------------------------------- A2
  section("Part 2 · A2", [
    g("a2-past", 16, "1. [*Did/Were/Do] you see Dana yesterday?\n2. We [*went/goed/gone] to the mountains last weekend.\n3. I [*didn't buy/didn't bought/not bought] anything at the market."),
    g("a2-pastcont", 17, "1. I [*was having/have had/have] a shower when the phone rang.\n2. While we [*were walking/are walking/have walked] in the park, it started to rain.\n3. — What [*were you doing/are you doing/have you done] at 8 o'clock last night? — I was watching TV."),
    g("a2-compare", 18, "1. My new phone is [*faster/more fast/fastest] than my old one.\n2. It's [*the most beautiful/the more beautiful/most beautiful] city in the world.\n3. Astana isn't as warm [*as/than/like] Almaty."),
    g("a2-future", 19, "1. Look at those black clouds! It [*'s going to/is/was] rain.\n2. — The phone's ringing. — I[*'ll/'d/'m] answer it!\n3. I'm not sure, but I [*might/am going to/will] go to the party."),
    g("a2-pp", 20, "1. Have you ever [*been/went/go] to Japan?\n2. I [*saw/have seen/see] that film last week.\n3. She has never [*eaten/ate/eat] sushi."),
    g("a2-pp2", 21, "1. I've lived here [*since/for/from] 2019.\n2. I haven't finished my homework [*yet/already/just].\n3. We've known each other [*for/since/during] ten years."),
    g("a2-modals", 22, "1. You [*mustn't/don't have to/needn't] smoke in the hospital — it's forbidden.\n2. It's Saturday, so I [*don't have to/mustn't/shouldn't] get up early.\n3. You look tired. You [*should/must not/have] go to bed."),
    g("a2-quant", 23, "1. There are only [*a few/a little/much] people here.\n2. I can't buy it — I don't have [*enough money/money enough/too money].\n3. This tea is [*too/enough/very much] hot to drink."),
    g("a2-patterns", 24, "1. She sings [*beautifully/beautiful/beauty].\n2. The film was so [*boring/bored/bore] that I fell asleep.\n3. I enjoy [*cooking/to cook/cook] for my friends."),
    g("a2-relative", 25, "1. That's the woman [*who/which/where] helped me.\n2. This is the café [*where/which/who] we first met.\n3. — Is this your pen? — No, it isn't [*mine/my/me]."),
    g("a2-cond", 26, "1. If you mix blue and yellow, you [*get/got/would get] green.\n2. If it [*rains/will rain/rained] tomorrow, we'll stay at home.\n3. If I see Tom tonight, I [*'ll tell/tell/told] him the news."),
    t(
      "a2-vocab",
      quiz("Task 27. Words. Choose the answer.", [
        { q: "At the airport, you show your passport and your…", options: ["*boarding pass", "receipt", "menu"] },
        { q: "I have a high temperature and a sore…", options: ["*throat", "leg", "finger"] },
        { q: "Someone who is always happy to help others is…", options: ["*kind", "lazy", "rude"] },
        { q: "The opposite of “noisy”:", options: ["*quiet", "crowded", "busy"] },
        { q: "You stay at a hotel. When you leave, you…", options: ["*check out", "check in", "sign up"] },
        { q: "Lots of cars that can't move:", options: ["*a traffic jam", "a timetable", "a crossroads"] },
      ]),
    ),
    t(
      "a2-reading",
      trueFalse(
        "Task 28. Read the email. True or false?",
        [
          ["Asel has lived in Almaty for a long time.", false],
          ["Her new flat is closer to her work.", true],
          ["She has already joined a hiking club.", false],
          ["She wants Sara to visit her in May.", true],
        ],
        {
          read: "Hi Sara!\n\nGuess what — I've just moved to Almaty! I started my new job two weeks ago, and I really like it. My flat is smaller than my old one, but it's much closer to work, so I walk there every morning. My neighbour, Aliya, was very friendly — she helped me carry my boxes on the first day! 📦\n\nI haven't made many friends yet, so I'm going to join a hiking club next month. The mountains here are amazing. ⛰️\n\nWhy don't you come and visit in May? The weather will be warm, and we can go to Kolsai Lakes together.\n\nLove,\nAsel",
        },
      ),
    ),
    ...listening(
      "Task 29. Listen. An announcement and a conversation at the airport.",
      "**Announcer:** Attention, please. Flight KC 205 to Istanbul is delayed by forty minutes. Passengers on this flight should now go to gate fourteen, not gate nine. Thank you.\n\n**Dana:** Oh no, forty minutes! And we have to change gates.\n\n**Arman:** Don't worry, we have time. Let's get a coffee first.\n\n**Dana:** OK, but I need to buy some water too. I can't take my bottle through security.\n\n**Arman:** There's a shop next to gate twelve. We can stop there on the way.\n\n**Dana:** Great. And can you hold my boarding pass? I always lose it!",
    ),
    t(
      "a2-listening",
      quiz("Task 30. Listen and choose.", [
        { q: "How long is the delay?", options: ["*40 minutes", "14 minutes", "an hour"] },
        { q: "Which gate should they go to now?", options: ["*gate 14", "gate 9", "gate 12"] },
        { q: "Why does Dana need to buy water?", options: ["*She couldn't take her bottle through security.", "She lost her bottle.", "The coffee is too expensive."] },
        { q: "What does Dana ask Arman to do?", options: ["*hold her boarding pass", "buy her a coffee", "find the shop"] },
      ]),
    ),
    stopRule("Part 3"),
  ]),

  // ---------------------------------------------------------------- B1
  section("Part 3 · B1", [
    g("b1-ppc", 31, "1. I'm exhausted — I [*'ve been working/work/'m working] all day.\n2. How long [*have you been learning/are you learning/do you learn] English?\n3. I [*'ve known/'ve been knowing/know] Dana since school."),
    g("b1-narrative", 32, "1. When we got to the cinema, the film [*had already started/already starts/has already started].\n2. She was upset because she [*had lost/has lost/loses] her keys.\n3. I [*was driving/had driven/have driven] home when I suddenly saw a fox on the road."),
    g("b1-usedto", 33, "1. I [*used to/use to/was used to] play the piano when I was a child.\n2. After a year in London, I'm [*used to driving/used to drive/use to driving] on the left.\n3. Did you [*use to/used to/using to] have long hair?"),
    g("b1-future", 34, "1. This time tomorrow I [*'ll be flying/fly/'m flown] to Seoul.\n2. I'll call you as soon as I [*get/will get/got] home.\n3. Don't call me at 8 — I [*'ll be having/'m had/having] dinner then."),
    g("b1-ability", 35, "1. The exam was hard, but I [*managed to/could/can] finish it on time.\n2. When I was five, I [*could/managed to/can] already read.\n3. The door was locked, but we [*were able to/could/can] get in through the window."),
    g("b1-passive", 36, "1. This bridge [*was built/built/is building] in 1890.\n2. The results [*will be announced/will announce/are announcing] tomorrow.\n3. My phone [*is being repaired/is repairing/repairs] at the moment."),
    g("b1-verbpat", 37, "1. I'll never forget [*meeting/to meet/meet] you for the first time.\n2. My parents didn't let me [*go/to go/going] to the party.\n3. Remember [*to lock/locking/lock] the door when you leave."),
    g("b1-cond2", 38, "1. If I [*had/have/would have] more time, I'd learn Chinese.\n2. If I were you, I [*'d apologize/'ll apologize/apologized].\n3. I won't go [*unless/if/in case] you come with me."),
    g("b1-reported", 39, "1. He asked me where [*I lived/did I live/do I live].\n2. She told me [*not to be/don't be/to not being] late.\n3. “I can't swim,” said Tom. → Tom said he [*couldn't/didn't can/can't not] swim."),
    g("b1-deduction", 40, "1. He's been working for 12 hours. He [*must be/can't be/mustn't be] exhausted.\n2. That [*can't be/mustn't be/must be] Anna — she's in Paris this week.\n3. The street is wet. It [*must have rained/must rain/should have rained] last night."),
    g("b1-relative", 41, "1. My brother, [*who/that/which] lives in Canada, is a pilot.\n2. That's the man [*whose/who's/who] car was stolen.\n3. [*Neither/Either/Both] of my parents speaks English, so I translate for them."),
    g("b1-wish", 42, "1. I wish I [*had/have/will have] more free time.\n2. If I [*had studied/studied/would study] harder, I would have passed the exam.\n3. I wish I [*hadn't said/didn't say/wouldn't say] that to her yesterday."),
    t(
      "b1-vocab",
      quiz("Task 43. Words. Choose the answer.", [
        { q: "I'm trying to ___ smoking.", options: ["*give up", "give in", "give out"] },
        { q: "Can you ___ my cat while I'm away?", options: ["*look after", "look for", "look up"] },
        { q: "A person who is learning a job at a company for a short time:", options: ["*an intern", "a landlord", "a stranger"] },
        { q: "The money you pay every month to live in someone's flat:", options: ["*rent", "a fine", "a tip"] },
        { q: "If you ___ your job, you leave it.", options: ["*quit", "hire", "apply"] },
        { q: "“Breaking news” is news that…", options: ["*has just happened", "is false", "is very old"] },
      ]),
    ),
    t(
      "b1-reading",
      quiz(
        "Task 44. Read the article. Choose the answer.",
        [
          { q: "According to the article, people usually procrastinate because…", options: ["*a task makes them feel bad", "they are lazy", "they have too much free time"] },
          { q: "What does the “two-minute rule” say?", options: ["*If a task takes less than two minutes, do it now.", "Work for two minutes, then rest.", "Plan your day in two minutes."] },
          { q: "Why does the writer suggest breaking a task into small steps?", options: ["*Small steps feel less frightening.", "Big tasks are not important.", "It saves money."] },
          { q: "What is the writer's main message?", options: ["*Procrastination is about emotions, so we can learn to manage it.", "Procrastination can't be changed.", "Only students procrastinate."] },
        ],
        {
          read: "## Why do we put things off?\n\nWe've all done it: an important task is waiting, and suddenly cleaning the kitchen seems like a great idea. Many people think procrastination is simply laziness, but psychologists disagree. Most of the time, we avoid a task because it makes us feel bad — bored, anxious or afraid of failing. Putting it off makes us feel better for a moment, but worse later.\n\nSo what can we do? First, try the “two-minute rule”: if a task takes less than two minutes, do it immediately. Second, break big tasks into small steps. “Write my report” sounds frightening; “write the first paragraph” doesn't. Finally, be kind to yourself. People who forgive themselves for procrastinating are less likely to do it again.\n\nIn other words, procrastination isn't a problem with time — it's a problem with emotions. And emotions, unlike time, are something we can learn to manage.",
        },
      ),
    ),
    ...listening(
      "Task 45. Listen to the interview. Zarina talks about changing her career.",
      "**Host:** Zarina, you were a lawyer for eight years. Why did you leave?\n\n**Zarina:** Honestly, I'd been unhappy for a long time. The money was good, but I was working until ten every night and I never saw my friends. I used to love baking at weekends, so I started selling cakes online, just for fun.\n\n**Host:** And it grew?\n\n**Zarina:** Very fast! After six months, I was getting more orders than I could handle. That's when I decided to quit.\n\n**Host:** Wasn't that frightening?\n\n**Zarina:** Terrifying! My parents thought I'd made a huge mistake. The first year was really hard — I earned much less than before. But now I have my own small bakery and three employees.\n\n**Host:** Any regrets?\n\n**Zarina:** Only one — I wish I'd done it sooner.",
    ),
    t(
      "b1-listening",
      quiz("Task 46. Listen and choose.", [
        { q: "Why was Zarina unhappy as a lawyer?", options: ["*She worked very long hours.", "The money was bad.", "She didn't like her colleagues."] },
        { q: "How did her business start?", options: ["*She sold cakes online as a hobby.", "Her parents gave her a bakery.", "She took a baking course."] },
        { q: "How did her parents feel about her decision?", options: ["*They thought it was a mistake.", "They were very proud.", "They helped her with money."] },
        { q: "What is her only regret?", options: ["*She didn't do it earlier.", "She earns less money.", "She has too many employees."] },
      ]),
    ),
    stopRule("Part 4"),
  ]),

  // ---------------------------------------------------------------- B2
  section("Part 4 · B2", [
    g("b2-questions", 47, "1. Could you tell me where the station [*is/is it/does it be]?\n2. — Who [*told you/did tell you/did you tell] about the party? — My sister did.\n3. You don't like spicy food, [*do you/don't you/are you]?"),
    g("b2-narrative", 48, "1. Her eyes were red because she [*had been crying/has been crying/cries] for hours.\n2. It was [*such/so/such a] lovely weather that we stayed outside all day.\n3. The book was [*so/such/such a] boring that I gave up after ten pages."),
    g("b2-verbpat", 49, "1. I heard someone [*shout/to shout/shouted] my name.\n2. It's no use [*complaining/to complain/complain] — they won't change anything.\n3. She's considering [*moving/to move/move] abroad."),
    g("b2-future", 50, "1. By next June, I [*will have finished/will finish/finish] my degree.\n2. I [*was going to/will/am going to] call you yesterday, but I forgot.\n3. This time next week, we [*'ll be lying/lie/'re lain] on a beach."),
    g("b2-modalspast", 51, "1. You [*needn't have bought/didn't need buy/mustn't have bought] milk — we already had some.\n2. You [*should have told/should tell/must have told] me you were ill! I'd have helped.\n3. We [*were supposed to/supposed to/are supposing to] meet at 6, but he never came."),
    g("b2-passive", 52, "1. He is said [*to be/being/that he is] the richest man in town.\n2. I [*had my hair cut/cut my hair by/had cut my hair] yesterday — do you like it?\n3. It [*is believed/believes/is believing] that the painting is a fake."),
    g("b2-reporting", 53, "1. She accused me [*of lying/to lie/for lie].\n2. He persuaded me [*to join/joining/join] the gym.\n3. They apologized [*for being/to be/for be] late."),
    g("b2-cond", 54, "1. If I had slept more last night, I [*would feel/would have felt/will feel] better now.\n2. I wish I [*had gone/went/would go] to the concert last week.\n3. You can borrow my car [*provided/unless/in case] you drive carefully."),
    g("b2-deduction", 55, "1. The ground is soaked. It [*must have been raining/must be rain/can't have rained] all night.\n2. She [*can't have seen/mustn't have seen/couldn't see] us — she didn't even say hello.\n3. He [*might have missed/must miss/might miss] the train — he isn't here yet."),
    g("b2-participle", 56, "1. [*Having finished/Finished/Having finish] my work, I went home.\n2. The man [*standing/stood/who standing] by the door is my boss.\n3. This is the house [*in which/in that/which in] I grew up."),
    g("b2-emphasis", 57, "1. Never [*have I seen/I have seen/I saw] such a mess!\n2. What I need [*is/are/it is] a long holiday.\n3. It was my sister [*who/what/which she] told me the news."),
    g("b2-linkers", 58, "1. [*Despite/Although/However] the rain, we went for a walk.\n2. He's very rich, [*whereas/despite/in spite] his brother is quite poor.\n3. Her [*decision/deciding/decisive] to leave surprised everyone."),
    t(
      "b2-vocab",
      quiz("Task 59. Words. Choose the answer.", [
        { q: "She ___ a lot of effort into the project.", options: ["*put", "made", "did"] },
        { q: "Before deciding, it's wise to ___ the pros and cons.", options: ["*weigh up", "break down", "make up"] },
        { q: "He ___ the deadline — the report was two days late.", options: ["*missed", "lost", "failed"] },
        { q: "“Let's sleep on it” means…", options: ["*let's decide later, after thinking", "let's go to bed", "let's stop talking"] },
        { q: "A ___ change is a very big and important one.", options: ["*radical", "slight", "minor"] },
        { q: "To “break the ice” means…", options: ["*to make people feel relaxed when they first meet", "to end a relationship", "to start an argument"] },
      ]),
    ),
    t(
      "b2-reading",
      quiz(
        "Task 60. Read the article. Choose the answer.",
        [
          { q: "What do most people believe about multitasking, according to the writer?", options: ["*that it makes them more productive", "that it is impossible", "that only young people can do it"] },
          { q: "What actually happens when we “multitask”?", options: ["*The brain switches quickly between tasks.", "The brain does two things at exactly the same time.", "The brain stops working for a moment."] },
          { q: "What is the “cost” mentioned in the third paragraph?", options: ["*time and mistakes after each switch", "the price of new technology", "the money companies lose"] },
          { q: "What is the writer's attitude to notifications?", options: ["*They are designed to steal our attention.", "They are a useful way to stay focused.", "They are not important."] },
        ],
        {
          read: "## The multitasking myth\n\nAnswering emails during a meeting, texting while watching a lecture, checking the news while cooking — most of us are convinced that doing several things at once makes us more productive. It feels efficient. It isn't.\n\nNeuroscientists have shown that, apart from very simple automatic actions, the brain cannot genuinely focus on two demanding tasks at the same time. What we call multitasking is in fact rapid task-switching: the brain jumps back and forth, and every jump has a price.\n\nThat price is paid in time and accuracy. Each time we switch, it takes a moment to remember where we were and what we were trying to do, and errors creep in. Over a working day, these small losses add up to a surprising amount.\n\nThe worst offenders are notifications. They are not neutral messages; they are carefully designed to grab our attention at exactly the moment we are trying to concentrate. Turning them off for an hour may be the simplest productivity tool there is.",
        },
      ),
    ),
    ...listening(
      "Task 61. Listen to the talk. A psychologist explains why bad experiences stay with us.",
      "**Speaker:** Think about your last holiday. Chances are, if one thing went wrong — a lost suitcase, a rude waiter — that's the story you told your friends afterwards, even if everything else was wonderful. Psychologists call this the negativity bias: our tendency to give more weight to negative experiences than to positive ones of the same size.\n\nFrom an evolutionary point of view, it makes perfect sense. For our ancestors, missing a chance to find food was unfortunate, but missing a sign of danger could be fatal. So the brain learned to treat bad news as urgent.\n\nThe problem is that in modern life, this ancient alarm system often overreacts. One critical comment at work can outweigh ten compliments. So what can we do? Researchers suggest deliberately noticing good moments — and staying with them for a few seconds longer than feels natural. It sounds simple, but over time it can genuinely change what we remember.",
    ),
    t(
      "b2-listening",
      quiz("Task 62. Listen and choose.", [
        { q: "What is the negativity bias?", options: ["*giving more weight to bad experiences than to good ones", "forgetting bad experiences quickly", "preferring negative people"] },
        { q: "Why did the brain develop this bias?", options: ["*Missing a danger could be fatal for our ancestors.", "Our ancestors had more bad experiences.", "Good news was rare in the past."] },
        { q: "What is the problem in modern life?", options: ["*The alarm system overreacts, e.g. to criticism.", "We no longer notice danger.", "We receive too many compliments."] },
        { q: "What do researchers suggest?", options: ["*consciously noticing good moments for longer", "avoiding all criticism", "telling friends about bad experiences"] },
      ]),
    ),
    stopRule("Part 5"),
  ]),

  // ---------------------------------------------------------------- C1
  section("Part 5 · C1", [
    g("c1-habits", 63, "1. My neighbour [*will keep playing/keeps to play/is keeping play] loud music at 2 a.m. — it drives me mad.\n2. When we were kids, Grandma [*would/used/was used to] tell us stories every night.\n3. I'd always assumed she [*had been/was being/has been] born in Almaty."),
    g("c1-unreal", 64, "1. [*Had I known/If I knew/Did I know] about the problem, I would have helped.\n2. It's high time you [*started/start/will start] taking this seriously.\n3. I'd rather you [*didn't tell/don't tell/not tell] anyone about this."),
    g("c1-hedging", 65, "1. It [*would appear/is appearing/appears to be] that the data is incomplete.\n2. The results [*seem to suggest/are seeming to suggest/seem suggesting] a link.\n3. [*Admittedly/Admitting/Admittance], the plan has some weaknesses."),
    g("c1-future", 66, "1. The President [*is to visit/is visiting to/will to visit] Astana next month.\n2. The company is on the [*verge/border/limit] of collapse.\n3. You [*are not to/must not to/don't have to] leave the building without permission — those are the rules."),
    g("c1-subjunctive", 67, "1. It is essential that every student [*be/is being/will be] present.\n2. The doctor recommended that he [*stop/will stop/stopping] smoking.\n3. [*No matter/Whatever/However] what happens, stay calm."),
    g("c1-nominal", 68, "1. The [*reduction/reducing of/reduce] of emissions is a priority.\n2. [*Not only/Not just only/No only] did he lose the match, but he also injured his knee.\n3. Heavy snow fell overnight. [*Consequently/Whereas/Despite this fact that], several schools were closed."),
    g("c1-fronting", 69, "1. [*What struck me most/It struck me most/What it struck me] was the silence.\n2. Strange [*though it may seem/as may it seem/though may it seem], I enjoy exams.\n3. [*Only then/Then only/Only when then] did I realise my mistake."),
    g("c1-modals", 70, "1. They [*might have been working/might work/must to have worked] on the project when the funding was cut.\n2. How [*dare you/dare you to/do you dare] speak to me like that!\n3. You [*needn't worry/don't need worry/needn't to worry] — everything is under control."),
    g("c1-ellipsis", 71, "1. — Will it rain tomorrow? — I hope [*not/no/don't].\n2. — Are you coming to the party? — I'd like [*to/it/so], but I'm busy.\n3. — Do you think he'll agree? — I [*doubt it/doubt so/doubt not]."),
    g("c1-passive", 72, "1. It was felt that the proposal [*had been rushed/has rushed/was rushing].\n2. We had the documents [*translated/translate/to translate] by a professional.\n3. She hates [*being told/to tell/being telling] what to do."),
    g("c1-participle", 73, "1. [*All things considered/All things considering/Considered all things], the event was a success.\n2. [*The weather being/The weather was/Being the weather] fine, we ate outside.\n3. Prices are [*considerably/considerable/considering] higher than last year."),
    g("c1-linkers", 74, "1. The plan is achievable, [*albeit/despite/however] with some risk.\n2. [*Be that as it may/Be it as it may/As it may be], we still need more funding.\n3. His [*unpredictability/unpredictable/predicting] makes him hard to work with."),
    t(
      "c1-vocab",
      quiz("Task 75. Words. Choose the answer.", [
        { q: "The decision had ___ consequences for the whole industry.", options: ["*far-reaching", "far-fetched", "far-flung"] },
        { q: "A ___ argument is one that is hard to disagree with.", options: ["*compelling", "compulsive", "complacent"] },
        { q: "To “play devil's advocate” means…", options: ["*to argue the opposite side to test an idea", "to cheat in a game", "to defend a guilty person"] },
        { q: "The new policy came ___ heavy criticism.", options: ["*under", "below", "into"] },
        { q: "His remarks were ___ — they could be understood in two ways.", options: ["*ambiguous", "ambitious", "ambivalent"] },
        { q: "If you take a claim with a pinch of salt, you…", options: ["*are sceptical about it", "believe it completely", "repeat it to others"] },
      ]),
    ),
    t(
      "c1-reading",
      quiz(
        "Task 76. Read the article. Choose the answer.",
        [
          { q: "What does the writer imply about “failure stories” on social media?", options: ["*They are often told only once the person has succeeded.", "They are usually invented.", "They help most people to fail less."] },
          { q: "What does “survivorship bias” refer to in the text?", options: ["*We only hear from those who failed and then succeeded.", "Successful people take more risks.", "People forget their failures."] },
          { q: "What is the tone of the phrase “a badge of honour”?", options: ["*slightly ironic", "openly angry", "completely neutral"] },
          { q: "What is the writer's overall position?", options: ["*Failure can be useful, but celebrating it uncritically is misleading.", "Failure should be avoided at all costs.", "Failure always leads to success."] },
        ],
        {
          read: "## In praise of failure — up to a point\n\nFailure has had a remarkable makeover. Once a source of shame, it is now worn as a badge of honour: conference speakers recount their bankruptcies with relish, and social media is awash with tales of rejection that end, inevitably, in triumph.\n\nThere is something to be said for this. Fear of failure undoubtedly stops people from trying, and a culture that tolerates mistakes is likely to be a more inventive one. Yet the stories we hear are a curiously selective sample. They are told almost exclusively by those who failed and then succeeded; the far larger number who simply failed rarely get a microphone. Statisticians call this survivorship bias, and it quietly distorts our sense of the odds.\n\nNone of this means that failure is worthless. It can teach, provided we are honest about what went wrong rather than merely romanticising the struggle. But the uncritical celebration of failure risks turning a painful, often avoidable experience into a lifestyle choice — which is, arguably, its own kind of failure.",
        },
      ),
    ),
    ...listening(
      "Task 77. Listen to the lecture extract. A researcher talks about the attention economy.",
      "**Lecturer:** It's often said that if you're not paying for a product, you are the product. I'd put it slightly differently: what's being sold is not you, but your attention. Every app on your phone is competing for a finite resource, and the competition is, frankly, unequal. On one side, there's an individual with a limited amount of willpower; on the other, teams of engineers whose job is to make an interface as difficult to put down as possible.\n\nNow, I don't want to overstate the case. Not every design choice is sinister, and plenty of people use these tools in perfectly healthy ways. But I'd argue that framing the problem purely in terms of personal discipline — telling people simply to use their phones less — rather misses the point. It's a bit like blaming individuals for traffic jams while continuing to build roads that funnel every car into the same street. If we're serious about this, the conversation has to include how products are designed, and not just how people behave.",
    ),
    t(
      "c1-listening",
      quiz("Task 78. Listen and choose.", [
        { q: "How does the lecturer change the saying “you are the product”?", options: ["*What is sold is our attention.", "We are the customers, not the product.", "Products are free because of advertising."] },
        { q: "Why does she call the competition “unequal”?", options: ["*Individuals face professional teams designing for engagement.", "Some apps are more expensive than others.", "Young people have less willpower."] },
        { q: "What is her attitude to blaming personal discipline?", options: ["*She thinks it misses the main point.", "She fully agrees with it.", "She thinks it is the only solution."] },
        { q: "What is the purpose of the traffic jam comparison?", options: ["*to show that the system, not only individuals, creates the problem", "to suggest people should drive less", "to compare apps to cars"] },
      ]),
    ),
    tip("End of the test. Open **Placement report** to see the result and the learning plan."),
  ]),
]);
