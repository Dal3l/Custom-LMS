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

// 12.3 Word formation at C1 — exam skills for C1 Advanced Reading and Use of English Part 3: changes inside the root (deep → depth → deepen,
// pronounce → pronunciation), affixes for C1 (-ify, -ise, en- / -en, counter-, mal-, -proof, -free, -wise, -ism / -ist / -ee), compound adjectives,
// two or three changes in one word; back-formation and "lost positives" (ruthless — ruth, unkempt — kempt, gruntled). Main format: a word-surgery
// warm-up + two Part 3 texts + a talk about the history of words.
// Facts checked: C1 Advanced Part 3 — a text with 8 gaps, one word each, formed from the word in capitals. "Ruth" (Middle English) meant pity;
// "kempt" meant combed; "couth" — known, familiar; P. G. Wodehouse joked "if not actually disgruntled, he was far from being gruntled" (The Code of the Woosters, 1938).
// Back-formation: "edit" from "editor", "burgle" from "burglar", "donate" from "donation". Sandi Mann and Rebekah Cadman (2014): people who first copied
// numbers from a phone book came up with more creative uses for plastic cups.
// Vocabulary checked against C1 4.4 and 12.4 (word formation answers there are not repeated: productivity, flexibility, strengthen, misconception, motivation…).
export default lesson("c1-12.wf", "Word formation at C1", () => [
  section("Warm-up: Word surgery", [
    box(
      "Today you will…",
      "- master the C1 tricks: roots that change, two or three affixes in one word 🔬\n- learn affixes examiners love: *-ify, en-, counter-, -proof…*\n- discover the “lost positives” of English (*ruthless — but no “ruthful”?*) 🕵️\n- practise C1 Advanced Use of English Part 3 under time pressure ⏱️",
    ),
    quiz("Word surgery 🔬 How many changes? Choose the right word.", [
      { q: "The weather in the mountains is famous for its ___. (PREDICT)", options: ["*unpredictability", "unpredictable", "predictions"] },
      { q: "Good teachers are simply ___. (REPLACE)", options: ["*irreplaceable", "unreplaceable", "replacements"] },
      { q: "The ___ of the river surprised the explorers. (DEEP)", options: ["*depth", "deepness", "deepening"] },
      { q: "Her ___ is excellent — she sounds almost native. (PRONOUNCE)", options: ["*pronunciation", "pronounciation", "pronouncement"] },
    ]),
    tip("Most students write *pronounciation* and *deepness*. After “Check”, ask: *What happened to the root?* — that's today's focus. Collect the student's own “typical mistakes” in word formation from the course — you'll come back to them in the Part 3 practice."),
  ]),

  section("Vocabulary: Words about words", [
    words("Words about words", [
      ["back-formation", "↩️ a new word made by removing an “ending”: edit ← editor"],
      ["an affix", "🧩 a prefix or a suffix"],
      ["obsolete", "🪦 no longer used", "“Ruth” in the sense of pity is obsolete."],
      ["a misnomer", "🏷️ a name that describes something wrongly", "“Koala bear” is a misnomer — it isn't a bear."],
      ["etymology", "🧬 the origin and history of a word"],
      ["a jargon-free text", "🙅 without specialist words only experts understand"],
      ["tongue-in-cheek", "😏 said as a joke, not seriously"],
      ["a quirk", "🌀 a strange little detail or habit", "a quirk of English spelling"],
      ["fall out of use", "📉 stop being used"],
      ["counterintuitive", "🤯 the opposite of what you expect", "It sounds counterintuitive, but boredom can boost creativity."],
    ]),
    match("Match the beginnings and the endings.", [
      ["“Ruth” fell out of use,", "but “ruthless” survived."],
      ["Calling a koala a bear", "is a misnomer."],
      ["The verb “edit” is", "a back-formation from “editor”."],
      ["Wodehouse's “gruntled” was", "tongue-in-cheek."],
      ["The report should be clear and", "jargon-free."],
      ["The etymology of a word", "tells you where it comes from."],
    ]),
    text("Use the new words. 🗣️", "- Give a word whose etymology surprised you.\n- Name a misnomer you use every day.\n- Which words in your field are becoming obsolete?"),
    suggested("**Sample answers:**\n- *\"Salary\" comes from salt.*\n- *\"Peanut\" — it isn't a nut!*\n- *\"Fax\" and \"floppy disk\".*"),
  ]),

  section("Grammar: When the root changes", [
    quiz("Notice the rule 🔍 Look: “deep → depth, choose → choice, pronounce → pronunciation”. Which is true?", [
      { q: "At C1, forming a word often means…", options: ["*changing the root itself, not just adding an ending", "only adding -ness or -ment", "never changing the spelling"] },
      { q: "Which is correct?", options: ["*maintenance", "maintainance", "maintainment"] },
    ]),
    table("wf-internal"),
    match("Match the words and their nouns.", [
      ["high", "height"],
      ["wide", "width"],
      ["succeed", "success"],
      ["prove", "proof"],
      ["vain", "vanity"],
      ["deceive", "deception"],
    ]),
    gaps(
      "Complete with a form of the word in CAPITALS.",
      "1. The road is being [widened] to reduce traffic. (WIDE)\n2. The [breadth] of her knowledge is astonishing. (BROAD)\n3. There is no [proof] that the drug works. (PROVE)\n4. Regular [maintenance] keeps the bridge safe. (MAINTAIN)\n5. His [generosity] was legendary — he gave away half his fortune. (GENEROUS)\n6. The crisis [deepened] over the winter. (DEEP)\n7. Children's [curiosity] is the engine of learning. (CURIOUS)\n8. The sudden [loss] of power shut down the whole city. (LOSE)",
    ),
  ]),

  section("Grammar: Affixes for C1", [
    table("wf-c1-affixes"),
    sort("Sort the words by their affix. 🧩", {
      "make / become (-ify, -ise, en-, -en)": ["simplify", "prioritise", "enrich", "sharpen"],
      "against / badly (counter-, mal-)": ["counterproductive", "counterintuitive", "malfunction", "malnutrition"],
      "compound adjectives": ["thought-provoking", "far-reaching", "long-lasting", "well-informed"],
      "people (-ist, -ee)": ["specialist", "trainee", "interviewee", "economist"],
    }),
    choose(
      "Choose the best word.",
      "1. Banning phones completely might be [*counterproductive/malproductive/counterproduction] — students will just hide them.\n2. The software update should [*simplify/simplicate/simple] the whole process.\n3. These boots are fully [*waterproof/waterfree/waterproofing] — perfect for the Altai. 🥾\n4. The decision will have [*far-reaching/far-reached/far-reach] consequences.\n5. Overfishing is [*endangering/dangering/endanger] several species.\n6. Each [*trainee/trainer/trainable] gets a mentor for the first six months.\n7. [*Cost-wise/Cost-proof/Costful], the second option is clearly better.\n8. It was a [*thought-provoking/thought-provoked/thought-provoke] lecture.",
    ),
    drag(
      "Complete the product review with the right word.",
      "These headphones are genuinely [hassle-free]: they connect in seconds and the battery is [long-lasting]. They're also [waterproof], so I use them on rainy runs. My only complaint: the app needs to [simplify] its settings — at the moment, they're [counterintuitive]. Still, [cost-wise], they're hard to beat.",
      ["hassle-proof", "long-lasted", "waterless", "simplicate"],
    ),
  ]),

  section("Exam practice: C1 Advanced Part 3", [
    table("wf-c1-part3"),
    gaps(
      "Read the text. Use the word in CAPITALS to form a word that fits each gap.",
      "In praise of boredom 🥱\n\nIn a world of constant [stimulation] (STIMULATE), boredom has a terrible [reputation] (REPUTE). Yet psychologists argue that it can be surprisingly [beneficial] (BENEFIT). When the mind is [unoccupied] (OCCUPY), it begins to wander, a state that often leads to greater [originality] (ORIGINAL). In one well-known study, participants who first completed a dull task came up with more [imaginative] (IMAGINE) ideas than those who did not. Paradoxically, then, our habit of reaching for our phones at the first sign of boredom may be [counterproductive] (PRODUCTIVE). Some experts now recommend scheduling [deliberately] (DELIBERATE) “empty” time into the day.",
    ),
    tip("Time it: 6 minutes for 8 gaps, like the exam. Then go through each gap with the table: how many changes? Positive or negative? (*unoccupied*, *counterproductive*). Notice *stimulation* — not *stimulus* (the meaning) and *deliberately* — an adverb before a verb."),
    video("Watch: SMASH English — a C1 Advanced word formation challenge. Pause and try before the answers.", "LQqkOq0A-Hk"),
  ]),

  section("Listening: The words we lost", [
    ...listening(
      "Listen to the talk. A lexicographer, Dr. Helen Park, talks about strange word families.",
      "**Helen:** Have you ever wondered why we can be ruthless, but never ruthful? Or why a messy person is unkempt, but a tidy person is never described as kempt? These are what linguists sometimes call “lost positives”.\n\nIn Middle English, ruth meant pity or compassion. So a ruthless person was literally a person without pity. Over the centuries, ruth fell out of use, but ruthless was simply too useful to disappear. The same happened to kempt, which meant combed, and to couth — originally “known” or “familiar”. Today only uncouth is in common use.\n\nWriters love to play with this quirk. In 1938, P. G. Wodehouse described a character who, “if not actually disgruntled, was far from being gruntled”. It was entirely tongue-in-cheek — but some dictionaries now list gruntled as a humorous word.\n\nThe opposite process is called back-formation. Here, the longer word came first. Editor existed before the verb to edit, burglar before burgle, and donation before donate. Speakers simply assumed there must be a shorter verb hiding inside the noun — and so they created it.\n\nThe lesson for learners is a slightly counterintuitive one: English word families are not perfectly logical. They are historical accidents. That's precisely why it pays to learn words in families — and to check a good dictionary when a form looks suspiciously neat.",
    ),
    quiz("Listen and choose.", [
      { q: "What did “ruth” originally mean?", options: ["*pity", "truth", "anger"] },
      { q: "What did “kempt” mean?", options: ["*combed", "kept", "kind"] },
      { q: "Wodehouse's use of “gruntled” was…", options: ["*a joke", "a spelling mistake", "a scientific term"] },
      { q: "In back-formation…", options: ["*the longer word existed first", "a prefix is added", "two words are blended"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["“Couth” originally meant “known” or “familiar”.", true],
      ["“Burgle” is older than “burglar”.", false],
      ["Some dictionaries now include “gruntled”.", true],
      ["Helen thinks English word families are completely logical.", false],
      ["She advises learning words in families.", true],
    ]),
    text("Talk about the listening.", "- What are \"lost positives\"? Give two examples.\n- What is back-formation?\n- What's the lesson for learners?"),
    suggested("**Answers:** *Words whose positive form disappeared: ruthless (ruth = pity), unkempt (kempt = combed), uncouth; Wodehouse joked with \"gruntled\". Back-formation: the longer word came first — editor → edit, burglar → burgle, donation → donate. Word families aren't perfectly logical — they're historical accidents.*\n\n**Sample opinion:** *I'd bring back \"ruthful\"!*"),
  ]),

  section("Let's talk: Words, rules and accidents", [
    text(
      "Talk to your teacher.",
      "- Should English spelling be simplified (*nite, thru, tho*)? What would we gain and lose? 🔤\n- Which “lost positive” would you like to bring back? Use it in a sentence: *I'm feeling remarkably gruntled today.* 😏\n- Is it more efficient to learn words in families or one by one? Why?\n- Which words in your language have no obvious “partner” — or a funny etymology?",
    ),
    suggested("**Sample answers:**\n- *No — we'd lose the history of words, but it would be easier for learners.* 🔤\n- *\"I'm feeling remarkably gruntled today.\"* 😏\n- *In families — you learn four words for the price of one.*\n- *\"Disinterested\" vs \"uninterested\" — confusing!*"),
    text(
      "Mini challenge: the word chain ⛓️",
      "Your teacher gives a root. You have 30 seconds to say as many members of its family as you can — with at least one prefix and one compound.\n\n*Example: **act** → action, active, activity, actively, inactive, interact, overact, counteract…*\n\nRoots: **sense · form · press · rely · able**",
    ),
    suggested("**Sample answers:**\n- *sense: sensible, sensitive, senseless, insensitive, sensor, nonsense, common sense*\n- *form: formal, informal, formation, reform, transform, uniform, formula*\n- *press: pressure, impress, impressive, express, depression, oppress*\n- *rely: reliable, unreliable, reliance, reliability*\n- *able: ability, inability, unable, enable, disabled*"),
    tip("*If you have time:* the student writes three sentences with a deliberate word-formation mistake from their own list (*pronounciation, deepness, unresponsible*); you find and correct them — then swap roles."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "BROAD → noun:", options: ["*breadth", "broadness", "broadth"] },
      { q: "A name that describes something wrongly:", options: ["*a misnomer", "a quirk", "an affix"] },
      { q: "edit ← editor is an example of…", options: ["*back-formation", "a blend", "a compound"] },
      { q: "MAINTAIN → noun:", options: ["*maintenance", "maintainance", "maintainment"] },
    ]),
    box(
      "Word of the day: sesquipedalian 📏",
      "**sesquipedalian** /ˌseskwɪpɪˈdeɪliən/ = (of a word) very long; (of a person or style) using a lot of long words\n\n*His sesquipedalian style made the report almost unreadable.* — and yes, it's a wonderfully self-describing word. 😄",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- master the C1 tricks: roots that change, two or three affixes in one word 🔬\n- learn affixes examiners love: *-ify, en-, counter-, -proof…*\n- discover the “lost positives” of English (*ruthless — but no “ruthful”?*) 🕵️\n- practise C1 Advanced Use of English Part 3 under time pressure ⏱️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "C1 Advanced Part 3. Use the word in CAPITALS to form a word that fits each gap.",
        "Saving the past 🏛️\n\nThe [preservation] (PRESERVE) of historic buildings is often seen as a luxury. Critics argue that the money could be spent more [effectively] (EFFECT) on housing or schools. However, old buildings are, by definition, [irreplaceable] (REPLACE): once they are gone, they are gone forever. They give cities their [distinctive] (DISTINCT) character and attract visitors, which [benefits] (BENEFIT) local businesses. The real challenge is [maintenance] (MAINTAIN), which can be [prohibitively] (PROHIBIT) expensive. [Arguably] (ARGUE), the best solution is to give old buildings new uses — turning a factory into a gallery, for instance.",
      ),
      sort("Lost positive or back-formation? Sort. 🕵️", {
        "lost positive (the “partner” fell out of use)": ["ruthless", "unkempt", "uncouth", "disgruntled"],
        "back-formation (the verb came from the noun)": ["edit", "burgle", "donate", "televise"],
      }),
      drag(
        "Complete the review with the right word.",
        "The documentary is genuinely [thought-provoking]. The director manages to [simplify] a complex topic without losing its [depth]. Some scenes feel a little [repetitive], but the [interviewees] are well chosen and the ending is [unforgettable].",
        ["thoughtful-provoking", "simplicate", "deepness", "interviewers"],
      ),
    ],
    "Homework: Exam practice",
  ),
  homework(
    [
      write(
        "Write a short article (220–260 words) for a language-learning blog: “Why English words don't follow the rules”. Use at least 10 words formed with today's affixes or root changes — and two examples of lost positives or back-formation.",
        220,
      ),
      record("Record your answer: Choose one word and tell the story of its etymology — from today, or one you research (2 minutes).", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
