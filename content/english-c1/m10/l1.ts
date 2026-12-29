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

// 10.1 It was felt that… — G: the passive at C1: It + passive + that (It was felt that…), subject + passive + to-infinitive (He is understood to have resigned), passive infinitives and -ing forms (to be being filmed, having been elected), passive with two objects, get-passive. V: power, protest and change (grassroots, a backlash, a mandate, the status quo, dissent, a U-turn, galvanize, a tipping point…). S: discuss how public opinion changes. Music easter egg: Bob Dylan "goes electric" at Newport, 25 July 1965. Main format: put the Newport story in order + a long reading (Dana on why minds change slowly, then suddenly, ~790 words) + Derek Sivers' TED talk + a long listening (a radio phone-in about a campaign to save Almaty's old trees, ~3:45).
// Facts checked: Newport Folk Festival, 25 July 1965 — Dylan played a short electric set with a band (members of the Paul Butterfield Blues Band, plus Al Kooper and Barry Goldberg), including "Maggie's Farm" and "Like a Rolling Stone"; part of the audience booed; he came back alone with an acoustic guitar ("It's All Over Now, Baby Blue", "Mr. Tambourine Man"); the story that Pete Seeger wanted to cut the cables with an axe is disputed — Seeger said he was angry about the distorted sound, not the electric guitar itself; the 2024 film "A Complete Unknown" ends with this concert. Centola et al. (Science, 2018): in online experiments, a committed minority of about 25% was enough to overturn a group's established convention. Chenoweth & Stephan, "Why Civil Resistance Works" (2011): of 323 campaigns between 1900 and 2006, nonviolent ones succeeded about twice as often as violent ones (roughly 53% vs 26%); Chenoweth's "3.5% rule" — campaigns that actively involved about 3.5% of the population at their peak did not fail — she has since noted exceptions.
// Vocabulary checked against A1–B2 and C1 modules 1–9: no repeats ("activist", "petition", "persuade", "sway" avoided as main words — used before).
// Warm-up format: order (the Newport story) — after a sort in 9.4. Characters: Dana (the column), Gulnara Bekova (radio host), Timur (a city planner), Saltanat (a garden designer), Marat (Madina and Daniyar's uncle).
export default lesson("c1-10.1", "It was felt that…", () => [
  section("Warm-up: The night Dylan went electric", [
    box(
      "Today you will…",
      "- find out why one short concert in 1965 is still argued about 🎸\n- report opinions and rumors carefully: *It was felt that… He is said to have…* 🗞️\n- discuss how public opinion changes — slowly, then suddenly 🌊",
    ),
    order(
      "Newport Folk Festival, 25 July 1965. Put the story in order. 🎸",
      [[
        "In the early 1960s, Bob Dylan becomes famous as an acoustic folk singer.",
        "On 25 July 1965, he walks on stage at Newport with an electric guitar and a loud band.",
        "They play a short set, including “Like a Rolling Stone”, and part of the audience boos.",
        "Dylan leaves the stage, then comes back alone with an acoustic guitar.",
        "Decades later, the night is seen as a turning point in rock history — and a 2024 film ends with it.",
      ].join("\n")],
      "lines",
    ),
    text(
      "Talk to your teacher.",
      "- Why do you think some fans felt betrayed when Dylan “went electric”?\n- Can you think of an artist, a brand or a politician who changed direction and faced anger from their fans?\n- Is a backlash a sign that a change is wrong — or that it matters?",
    ),
    suggested("**Sample answers:**\n- *They felt folk music was pure and electric guitars meant selling out.*\n- *Taylor Swift moving from country to pop; brands changing their logos.*\n- *Often a sign that it matters — change makes people uncomfortable.*"),
    tip("Nobody agrees on exactly what happened. It's often said that the folk singer Pete Seeger wanted to cut the cables with an axe; he later said he was angry about the distorted sound, not the electric guitar. Some witnesses claim the booing was about the short set, not the style. Perfect material for today's grammar: *It has been claimed that… He is said to have…*"),
  ]),

  section("Vocabulary: Power and protest", [
    words("Power, protest and change", [
      ["grassroots", "🌱 organized by ordinary people, not by leaders", "It started as a grassroots campaign of six neighbors."],
      ["a backlash", "↩️ a strong negative reaction against a change"],
      ["a mandate", "🗳️ the authority to act, given by voters"],
      ["the status quo", "🧱 the existing situation"],
      ["dissent", "✋ strong disagreement with official opinion"],
      ["a grievance", "😤 a reason for complaint, often unfair treatment"],
      ["a U-turn", "🔄 a complete change of policy or plan"],
      ["galvanize", "⚡ make people act with energy"],
      ["a tipping point", "⚖️ the moment when a small change causes a big one"],
      ["a watershed", "🏞️ an event that marks an important change"],
      ["civil disobedience", "🚫 breaking laws peacefully as a protest"],
      ["the establishment", "🏛️ the people and institutions with power"],
    ]),
    match("Match the situations and the words.", [
      ["The government cancels a tax it announced last week.", "a U-turn"],
      ["She won 70% of the vote and promised big reforms.", "a mandate"],
      ["Thousands of angry emails arrived after the new logo was revealed.", "a backlash"],
      ["Six parents in one school started the campaign.", "grassroots"],
      ["Protesters sat peacefully on the road and refused to move.", "civil disobedience"],
      ["Nobody wants change: things stay as they are.", "the status quo"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. The video of the flooded school [galvanized] the whole town into action.\n2. Historians see 1989 as a [watershed] in European history.\n3. Workers had a long list of [grievances] about pay and safety.\n4. In some countries, public [dissent] is dangerous.\n5. When enough people change their minds, a [tipping] point is reached.\n6. The young candidate presented herself as an outsider, against the [establishment].",
    ),
    tip("Pronunciation: *GRASSroots, BACKlash, MANdate, GRIEvance, GALvanize, disSENT*. Collocations: *provoke / face a backlash, a clear mandate, challenge the status quo, voice dissent, air a grievance, do a U-turn*."),
  ]),

  section("Reading: Slowly, then suddenly", [
    tip("A long text (~790 words). First reading — 7 minutes: *According to Dana, how do minds change — and what helps change happen?* Then the tasks. Ask the student to underline five passive structures used to report opinions."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Dana thinks the booing at Newport proves that Dylan made a mistake.", false],
        ["In the 2018 experiment, about a quarter of a group was enough to change a convention.", true],
        ["Below the tipping point, the committed minority had almost no effect.", true],
        ["According to Chenoweth and Stephan, violent campaigns succeeded more often.", false],
        ["Chenoweth herself has said that the 3.5% figure is not an absolute law.", true],
        ["Dana believes change always happens quickly once people complain.", false],
      ],
      {
        read: [
          "## 🌊 Slowly, then suddenly",
          "*by Dana, an editor and occasional columnist*",
          "On 25 July 1965, Bob Dylan walked onto the stage at the Newport Folk Festival holding an electric guitar. He played three loud songs with a band, and part of the audience booed. It was felt by many folk fans that their hero had sold out. What exactly happened that night is still disputed. It has been claimed that the singer Pete Seeger wanted to cut the cables with an axe; Seeger himself later said he was furious about the terrible sound, not about the guitar. Some witnesses are thought to have been booing the shortness of the set rather than the style. Sixty years later, nobody boos electric guitars. The scandal has become a legend, and the legend has become a film.",
          "I've been thinking about Newport a lot this year, because so much of my work involves watching opinions shift. Ideas that seemed radical when I started editing — that cities should be built for walking, say, or that offices can work without people in them every day — now sound almost boring. Nobody remembers changing their mind. And yet minds were changed. How does that happen?",
          "One answer comes from a neat experiment published in *Science* in 2018. The sociologist Damon Centola and his colleagues asked about two hundred volunteers, in online groups, to agree on names for faces they were shown. Once a group had settled on a name, the researchers secretly added a small committed minority who kept using a different one. As long as the minority stayed small, almost nothing happened: the old name survived. But when the minority reached roughly a quarter of the group, the convention suddenly collapsed, and almost everyone switched. The change was not gradual. It looked like nothing, nothing, nothing — and then everything.",
          "A tipping point like this is, of course, easier to find in a lab than in a country. Names for faces are not taxes or elections. But the pattern feels familiar. Most change looks impossible for a long time and then, in retrospect, inevitable.",
          "What actually pushes a society over that point? The political scientists Erica Chenoweth and Maria Stephan looked at 323 campaigns for major political change between 1900 and 2006. Their conclusion, published in 2011, surprised many readers: nonviolent campaigns succeeded about twice as often as violent ones. Peaceful movements, it is argued, can attract far more people — old and young, workers and managers — because joining them is less dangerous. And the more people who take part, the harder it becomes for the establishment to ignore them. Chenoweth later suggested that no campaign in their data had failed once around 3.5% of the population was actively involved at its peak. The figure has been widely quoted, sometimes as if it were a law of nature. Chenoweth herself has since pointed out exceptions and warned that it is an observation about history, not a guarantee.",
          "Numbers are only part of the story. Change also seems to need a grievance that ordinary people actually feel, and a moment that galvanizes them. Often that moment is small: a photograph, a decision announced on a Friday afternoon, a building about to be knocked down. Many grassroots movements are started by people who had never thought of themselves as political. They simply became angry about one specific thing.",
          "And then there is the backlash. Almost every change produces one. When something familiar is threatened, people defend the status quo, sometimes furiously. It is tempting to see this resistance as proof that the change was wrong. Newport suggests otherwise. A backlash often means that a change is finally being taken seriously. The fans who booed Dylan were not stupid; they were losing something they loved. That loss was real, even if the music that replaced it turned out to be extraordinary.",
          "None of this means that every unpopular idea will win in the end. Most don't. Many deserve to lose. But if you are on the side of the small minority, the experiments and the history offer a kind of patience. Change rarely announces itself. It is reported, years later, as a watershed. While it is happening, it mostly looks like a few stubborn people saying the same thing again and again.",
          "My grandmother, who lived through several changes of regime, had a phrase for it. \"First they laugh at you,\" she used to say, \"then they argue with you, then they say it was their idea all along.\" A version of the line is often wrongly attributed to Gandhi; she had certainly never read it anywhere. She was simply describing her life. 🎸",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "Why does Dana begin with Newport?", options: ["*It shows how a change that was booed later became accepted.", "She was at the concert.", "She wants to criticize Dylan."] },
      { q: "What did the 2018 experiment show?", options: ["*Change can be sudden once a minority reaches a critical size.", "Change is always slow and gradual.", "Minorities never influence groups."] },
      { q: "Why might nonviolent campaigns attract more people?", options: ["*Joining them is less dangerous.", "They are more exciting.", "They are organized by governments."] },
      { q: "How does Dana see a backlash?", options: ["*often as a sign that a change is being taken seriously", "always as proof that a change is wrong", "as something that can be ignored"] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. betrayed their ideals for money or fame (two words): sold [out]\n2. not agreed on; argued about: [disputed]\n3. looking back on the past (two words): in [retrospect]\n4. certain to happen: [inevitable]\n5. destroyed, about a building (three words): knocked [down]\n6. not willing to change their opinion: [stubborn]",
    ),
    text("Talk about the text.", "- What happened at Newport in 1965, and why is it still disputed?\n- Why do audiences so often resist change before embracing it?\n- Think of something you resisted at first and now can't live without."),
    suggested("**Sample answers:**\n- *Dylan went electric and part of the crowd booed — but witnesses disagree about why.*\n- *Change feels like betrayal of what we loved.*\n- *Online banking — now I can't imagine queuing.*"),
  ]),

  section("Grammar: The passive at C1", [
    quiz("Notice the rule 🔍 Look: “It was felt that their hero had sold out.” · “Some witnesses are thought to have been booing the shortness of the set.”", [
      { q: "Why does Dana write “It was felt that…”?", options: ["*to report an opinion without naming exactly who held it", "because she felt it herself", "because the passive is always more polite"] },
      { q: "“are thought to have been booing” refers to…", options: ["*an action in progress in the past", "a habit now", "a future plan"] },
      { q: "Which sentence is NOT possible?", options: ["*It is wanted that the mayor resigns.", "It is expected that the mayor will resign.", "The mayor is expected to resign."] },
    ]),
    table("advanced-passive"),
    choose(
      "Choose the correct option.",
      "1. The minister is understood [*to have resigned/to resign/having resigned] last night.\n2. It [*is believed/believes/is believing] that the talks will continue.\n3. [*Having been elected/Having elected/Having been elect] with a clear mandate, she acted quickly.\n4. Protesters [*were handed/handed/were hand] leaflets by the police.\n5. The protesters are reported [*to be marching/to march/marching] towards the square right now.\n6. Nobody likes [*being ignored/to ignore/be ignored] by those in power.\n7. Two journalists [*got arrested/got arrest/got arresting] during the protest.\n8. The plan appears [*to have been dropped/to have dropped/having been dropped] quietly.",
    ),
    gaps(
      "Rewrite the news sentences more formally. Complete with two to five words.",
      "1. People say that the mayor is planning a U-turn. → The mayor [is said to be planning] a U-turn.\n2. People believe the protest started online. → The protest [is believed to have started] online.\n3. Reporters claim that the leader has left the country. → It [has been claimed that] the leader has left the country.\n4. They gave the minister a petition. → The minister [was given] a petition.\n5. After they had elected her, she changed the rules. → [Having been elected], she changed the rules.\n6. Experts expect the backlash to grow. → The backlash [is expected to grow].",
    ),
    sort("Time reference: now or earlier? Sort the reporting passives. 🧩", {
      "⏺️ now / in progress": [
        "The leaders are said to be meeting in secret.",
        "She is believed to be living abroad.",
        "The campaign is reported to be gaining support.",
        "He is thought to be preparing a speech.",
      ],
      "⏪ earlier": [
        "The leaders are said to have met in secret.",
        "She is believed to have lived abroad for years.",
        "The campaign is reported to have gained support.",
        "He is thought to have prepared the speech himself.",
      ],
    }),
    drag(
      "Complete the news report with the words.",
      "It is [understood] that the city has dropped its plan to widen Abay Street. The mayor is said to [have] changed his mind after a petition was [handed] to him on Monday. [Having] been criticized for weeks, the city now promises a new design. The trees are expected to be [protected]. Campaigners are reported to be [celebrating] in the park tonight.",
      ["understand", "be", "handing"],
    ),
    tip("Say it right: in reporting passives, the weak forms keep the rhythm fast: *He's SAID t' have LEFT* /tə hæv/. Stress falls on the reporting verb and the main verb. Practice reading the drag text aloud like a radio newsreader."),
  ]),

  section("Video: How to start a movement", [
    video("Watch: Derek Sivers — How to start a movement (TED, ~3 minutes).", "V74AxCqOTvg"),
    quiz("Watch and choose.", [
      { q: "According to Sivers, who turns a lone nut into a leader?", options: ["*the first follower", "the crowd", "the camera"] },
      { q: "Why is the first follower brave?", options: ["*They risk looking ridiculous too.", "They are paid.", "They know the leader."] },
      { q: "What happens once there are more followers?", options: ["*It becomes less risky to join, and the movement grows fast.", "People stop dancing.", "The leader leaves."] },
      { q: "What is his main message?", options: ["*Have the courage to follow and show others how.", "Never follow anyone.", "Leaders don't need anyone."] },
    ]),
    text(
      "After the video: talk about it.",
      "- How does the video connect to Dana's idea of a tipping point?\n- Have you ever been the “first follower” — or the person nobody followed at first?\n- Is it more important to be a leader or a first follower? Why?",
    ),
    suggested("**Help (answers depend on the video):**\n- *The first follower turns a lone \"nut\" into a leader — after that, more people join and it reaches a tipping point.*\n- *Yes — I was the first to join a friend's running club.*\n- *The first follower — without one, a leader is just someone dancing alone.*"),
  ]),

  section("Listening: City Talk — the trees on Abay Street", [
    tip("A long listening — about 3 minutes 45 seconds. On the radio phone-in *City Talk*, the host Gulnara Bekova talks to Saltanat, a garden designer who started a campaign to save old trees, and Timur, a city planner. Then a caller joins — Marat, who has a very different view. First listen: *What was decided, and why?* Second listen: the tasks."),
    ...listening(
      "Listen to the radio phone-in about the trees on Abay Street.",
      "**Gulnara:** Good evening, and welcome to City Talk. Last spring, it was announced that Abay Street would be widened and that more than a hundred old elm trees would be cut down. This week, the plan was dropped. Saltanat, you started the campaign. How did it begin?\n\n**Saltanat:** Honestly, by accident. I was walking to work and saw red paint on the trees. I asked a worker what it meant, and he said, \"They're all coming down in June.\" I posted a photo that evening. I expected maybe twenty likes.\n\n**Gulnara:** And instead?\n\n**Saltanat:** By the morning it had been shared thousands of times. People I'd never met were writing to me. One woman said her grandfather had planted some of those trees in the sixties. That's when I realized it wasn't really about trees. It was about memory.\n\n**Gulnara:** Timur, you work for the city. It's been claimed that the decision was made without asking residents at all. Is that fair?\n\n**Timur:** Partly. A consultation was held, but it was held online, in the middle of winter, and very few people knew about it. So technically residents were asked. In practice, they weren't. I think that was a mistake, and I'm not the only one at the city who thinks so.\n\n**Gulnara:** So what changed the city's mind? Was it the petition?\n\n**Timur:** The petition mattered — forty thousand signatures is not something anyone can ignore. But what really made the difference, I think, was who signed. It wasn't only students and activists. It was doctors, shop owners, retired teachers, even people from our own department.\n\n**Saltanat:** And grandparents. Lots of grandparents.\n\n**Timur:** Exactly. When your critics include your own neighbors, you start listening.\n\n**Gulnara:** Let's take a call. Marat is on the line. Marat, good evening.\n\n**Marat:** Good evening. I'll be honest, I'm not celebrating. I drive along Abay Street every day. It takes me forty minutes to go four kilometers. The widening was supposed to fix that. Now a few people with phones have stopped it. Where's the mandate for that?\n\n**Saltanat:** Marat, I understand the traffic problem — I really do. But I don't think forty thousand people is \"a few people with phones\".\n\n**Marat:** Maybe. But how many of them actually drive that road?\n\n**Gulnara:** Timur, is Marat's grievance being ignored?\n\n**Timur:** No, and it mustn't be. That's the hard part. We're not simply going back to the status quo. A new design is being prepared. The idea is to keep the trees but give buses their own lane and change the traffic lights, so traffic moves more smoothly. Research in other cities suggests wider roads often fill up again with more cars within a few years anyway.\n\n**Marat:** So I'm going to be told to take the bus.\n\n**Timur:** You're going to be given a bus that's actually faster than your car. That's the plan, anyway.\n\n**Marat:** I'll believe it when I see it.\n\n**Gulnara:** Saltanat, some people are calling this a watershed for the city. Is it?\n\n**Saltanat:** I'd be careful with big words. It's one street. But I think something has changed in how people see themselves. Before, the feeling was: decisions are made somewhere else, by someone else. Now a lot of people have discovered that they can be heard. That's harder to undo than a road plan.\n\n**Gulnara:** And the backlash? You've been criticized too.\n\n**Saltanat:** Oh, constantly. I've been called naive, selfish, a tool of the opposition — and I'm a garden designer! But I think if nobody's annoyed, you probably haven't changed anything.\n\n**Gulnara:** Marat, last word to you.\n\n**Marat:** Fine. If the buses really are faster, I'll try one. But if I'm stuck in traffic next winter, I'm calling this program again.\n\n**Gulnara:** You'll be very welcome. Thank you all. That's City Talk for tonight.",
    ),
    quiz("Listen and choose.", [
      { q: "How did Saltanat's campaign start?", options: ["*She posted a photo of trees marked with red paint.", "She was asked by the city.", "She organized a protest march."] },
      { q: "What does Timur admit about the consultation?", options: ["*It happened, but almost nobody knew about it.", "It never happened.", "It was perfectly organized."] },
      { q: "According to Timur, what really changed the city's mind?", options: ["*the wide range of people who signed", "a court decision", "a protest in the street"] },
      { q: "What is Marat's main grievance?", options: ["*Traffic on the street is terrible, and the widening was meant to fix it.", "He wants more trees.", "He was not invited to the program."] },
      { q: "What does Saltanat think has really changed?", options: ["*People have discovered that they can be heard.", "The whole city has been redesigned.", "Traffic problems are solved."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["More than a hundred trees were going to be cut down.", true],
      ["Saltanat expected her photo to be shared thousands of times.", false],
      ["The petition got forty thousand signatures.", true],
      ["Some people from the city's own department signed the petition.", true],
      ["The city plans to widen the road after all, but more slowly.", false],
      ["Marat agrees to try the bus if it is really faster.", true],
    ]),
    gaps(
      "Complete the phrases from the program.",
      "1. Last spring, it was [announced] that Abay Street would be widened.\n2. By the morning, it had been [shared] thousands of times.\n3. It's been [claimed] that the decision was made without asking residents.\n4. A new design is being [prepared].\n5. You're going to be [given] a bus that's actually faster than your car.\n6. I've been [called] naive, selfish, a tool of the opposition.",
    ),
    text("Talk about the listening.", "- How did Saltanat's campaign begin?\n- Was the consultation fair, according to Timur?\n- What would you campaign to protect in your city?"),
    suggested("**Answers:** *She saw red paint on the trees, asked a worker, and posted a photo — it was shared thousands of times; for many it was about memory (a woman's grandfather planted the trees). The consultation was online, in winter, and few people knew — technically residents were asked, in practice they weren't.*\n\n**Sample opinion:** *An old park near my home.*"),
  ]),

  section("Let's talk: How minds change", [
    text(
      "Discuss 🗣️",
      "1. Think of a change in your country or city that once seemed impossible and now seems normal. How did it happen?\n2. Which works better: a grassroots campaign or a decision from the top? Give examples.\n3. Is a backlash always a bad sign? Use Newport, Dana's column or Abay Street.\n4. Would you ever take part in civil disobedience? Where is your line?\n5. What change would you start a campaign for today — and who would be your first follower?\n\nUse: *It is often said that… · It was widely felt that… · X is thought to have… · Having been ignored for years, … · It could be argued that…*",
    ),
    suggested("**Sample answers:**\n1. *No smoking in cafés — it seemed impossible, now it's normal. It started with a few places, then a law.*\n2. *Both — grassroots builds support, the top makes it official.*\n3. *Not always — the Abay Street protest stopped a bad plan.*\n4. *Yes — if it was about protecting a park.*"),
    tip("Push for reporting structures and hedging, not only “I think”. Note good uses of *It is said / is believed to have…*. If the topic is sensitive for the student, keep it local (a park, a school rule, a company decision) — the language is the same. In a group: each pair presents one campaign idea; the class votes."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "The minister is believed ___ last week.", options: ["*to have resigned", "to resign", "resigning"] },
      { q: "___ elected, she started reforms at once.", options: ["*Having been", "Having", "Been"] },
      { q: "A complete change of policy is a ___.", options: ["*U-turn", "backlash", "mandate"] },
      { q: "Organized by ordinary people: ___.", options: ["*grassroots", "establishment", "status quo"] },
    ]),
    box(
      "Phrase of the day: slowly, then suddenly",
      "🌊 Change can look like nothing for years — and then happen in a week. At Newport, a few minutes of noise became a legend.\n\n*What change are you waiting for — in your life or your city?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out why one short concert in 1965 is still argued about 🎸\n- report opinions and rumors carefully: *It was felt that… He is said to have…* 🗞️\n- discuss how public opinion changes — slowly, then suddenly 🌊\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Passive reporting structures (BBC English Class).", "dbpAP2Eeqs0"),
      choose(
        "Choose the correct option.",
        "1. It [*is said/says/is saying] that the festival will move to a new city.\n2. The singer is thought [*to have written/to write/having written] the song in one night.\n3. The talks are reported [*to be going/to go/going] well at the moment.\n4. [*Having been warned/Having warned/Having been warn] about the risks, they went ahead.\n5. I hate [*being kept/keeping/be kept] waiting.\n6. The mayor [*was sent/sent/was send] hundreds of letters by residents.",
      ),
      gaps(
        "Complete with one word.",
        "1. The leaders are said to [have] met in secret last year.\n2. It is widely [believed] that the plan will fail.\n3. The new law provoked a huge [backlash].\n4. After the protests, the government did a [U-turn].\n5. She won with a clear [mandate] for change.\n6. A few brave people decided to challenge the status [quo].",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["dissent", "disagreement with official opinion"],
        ["a grievance", "a reason for complaint"],
        ["galvanize", "make people act with energy"],
        ["a watershed", "an event that marks an important change"],
        ["the establishment", "people and institutions with power"],
        ["a tipping point", "when a small change causes a big one"],
      ]),
      write(
        "Write a news article (220–260 words) about a real or imagined local campaign — to save a park, change a rule at school or work, or stop a building project. Report what happened and what different people think, using at least five passive structures (It is believed that…, is said to have…, Having been…).",
        220,
        { read: "*Useful:* It was announced last month that… · Residents are said to have… · It has been claimed that… · Having been ignored for months, … · The plan is now expected to…" },
      ),
      record("Record a 1–2 minute radio news report about your campaign. Speak like a newsreader. 🎙️", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
