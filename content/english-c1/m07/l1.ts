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
  video,
  words,
  write,
} from "../../kit";

// 7.1 What struck me most was… — G: cleft sentences at C1 (What struck me was…, What happened was…, What she did was (to)…, All it takes is…, The reason why… is that…, The place where…, It wasn't until… that…, reversed "… is what…"). V: art and criticism (thought-provoking, derivative, evocative, poignant, self-indulgent…). S: describe your impression of a work of art. Main format: art facts (true / false) + a long reading (Madina on looking slowly, ~780 words) + TED-Ed video in class (Amy Herman) + a long listening (Laura and Kenji after an exhibition, ~3:25) + BBC Learning English video at home.
// Facts checked: the Mona Lisa was stolen from the Louvre in 1911 and recovered in 1913; Banksy's "Girl with Balloon" partly shredded itself right after it was sold at Sotheby's in London in October 2018 (renamed "Love is in the Bin"); Munch made several versions of "The Scream" (paintings, pastels, prints); Michelangelo painted the Sistine Chapel ceiling standing on scaffolding, not lying on his back; the State Museum of Arts of Kazakhstan in Almaty is named after the artist Abylkhan Kasteyev. Jeffrey and Lisa Smith (2001) — visitors at the Metropolitan Museum of Art spent on average about 27 seconds looking at a work of art (median 17 seconds); Slow Art Day — founded by Phil Terry (first events around 2009–2010); the Harvard art historian Jennifer Roberts asks her students to spend three hours looking at a single work ("The Power of Patience", 2013). The Tate Gallery bought Carl Andre's "Equivalent VIII" (120 firebricks, 1966) in 1972; it caused a public controversy in 1976.
// Vocabulary checked against A1–B2 and C1 modules 1–6: no repeats.
// Warm-up format: true / false (art facts) — after a quiz in 6.4. Characters: Madina (a designer; the column), Laura (from Manchester), Kenji.
export default lesson("c1-7.1", "What struck me most was…", () => [
  section("Warm-up: Art stories", [
    box(
      "Today you will…",
      "- find out why most of us look at a painting for less than half a minute 🖼️\n- put the spotlight on one idea: *What struck me most was… All it takes is… It wasn't until… that…* 🔦\n- describe a work of art — and your reaction to it — like a critic 🎭",
    ),
    trueFalse("Art stories: true or false? 🤔", [
      ["The Mona Lisa was once stolen from the Louvre and missing for about two years.", true],
      ["In 2018, a Banksy picture partly shredded itself right after it was sold at auction.", true],
      ["There is only one version of Munch's “The Scream”.", false],
      ["Michelangelo painted the Sistine Chapel ceiling lying on his back.", false],
      ["The State Museum of Arts in Almaty is named after the artist Abylkhan Kasteyev.", true],
    ]),
    text(
      "Talk to your teacher.",
      "- Which story surprised you most?\n- When did you last go to a museum, a gallery, a concert or the theater? What do you remember most?\n- Is there a work of art — a painting, a song, a film, a building — that changed something in you?",
    ),
    suggested("**Sample answers:**\n- *That the Mona Lisa became famous only after it was stolen!*\n- *A concert last month — what I remember most is the silence before the first note.*\n- *A song my father used to play — it made me want to learn the guitar.*"),
    tip("Statement 3: Munch made several versions of The Scream. Statement 4 is a popular myth: Michelangelo painted standing on scaffolding, with his head bent back. Listen to how the student describes their impressions — today's grammar gives them more elegant ways to do it."),
  ]),

  section("Vocabulary: Talking about art", [
    words("Art and criticism", [
      ["thought-provoking", "🤔 making you think seriously", "It's a thought-provoking film about memory."],
      ["evocative", "🌅 bringing strong images, memories or feelings to mind"],
      ["poignant", "💧 causing a sharp feeling of sadness"],
      ["understated", "🤫 quiet and simple, not trying to impress"],
      ["haunting", "👻 beautiful and sad in a way you can't forget"],
      ["groundbreaking", "🚀 completely new, changing the way things are done"],
      ["derivative", "📋 copying other people's work, not original"],
      ["pretentious", "🎩 trying to seem more important or clever than it is"],
      ["self-indulgent", "🪞 made more for the artist than for the audience"],
      ["overrated", "📉 thought to be better than it really is"],
      ["nuanced", "🎚️ showing small, subtle differences"],
      ["a tour de force", "🏆 an extremely impressive achievement"],
    ]),
    match("Match the reviews and the words.", [
      ["“I've seen this exact story in five other films.”", "derivative"],
      ["“The final scene, with the empty chair, made me cry.”", "poignant"],
      ["“A three-hour solo about the director's own childhood. Nobody else cares.”", "self-indulgent"],
      ["“The music stayed in my head for days, sad and beautiful.”", "haunting"],
      ["“Before this album, nobody had mixed folk and electronic music like that.”", "groundbreaking"],
      ["“Everyone says it's a masterpiece, but honestly, it's just fine.”", "overrated"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. Her performance was a tour de [force] — she was on stage for three hours without a break.\n2. The smell of the bread was so [evocative] that I was suddenly back in my grandmother's kitchen.\n3. The film doesn't give easy answers; it's a [nuanced] portrait of a complicated man.\n4. The design is elegant and [understated] — no bright colors, no logos.\n5. I found the exhibition [thought-provoking]: I'm still thinking about it a week later.\n6. Using long words to describe a simple idea can sound [pretentious].",
    ),
    tip("Collocations to point out: *a haunting melody, a poignant moment, a thought-provoking question, deeply evocative, wildly overrated, a groundbreaking album*. Stress: *eVOcative, POIgnant, DErivative, preTENtious*."),
  ]),

  section("Reading: Seventeen seconds", [
    tip("A long text (~780 words). First reading — 7 minutes: *What changed when Madina started looking slowly?* Then the tasks. Ask the student to find five cleft sentences and say what each one puts in focus."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["In the 2001 study, half of the visitors looked at a work for 17 seconds or less.", true],
        ["Madina used to spend a long time with every painting.", false],
        ["Jennifer Roberts asks her students to look at one work for three hours.", true],
        ["Madina found the first hour of slow looking easy and enjoyable.", false],
        ["The painting Madina chose shows a person she knew.", false],
        ["Madina believes slow looking is useful only for art.", false],
      ],
      {
        read: [
          "## 🖼️ Seventeen seconds",
          "*by Madina, a designer in Almaty*",
          "What I remember most about my first visit to a big museum is not a single painting. It's the feeling of rushing. I was nineteen, on a university trip abroad, and I wanted to see everything. I walked through room after room, glanced at the famous works, took a photograph of each one, and moved on. By the end of the day, I had \"seen\" hundreds of paintings. I couldn't have described one of them.",
          "It turns out I was perfectly normal. In 2001, two researchers, Jeffrey and Lisa Smith, quietly watched visitors at the Metropolitan Museum of Art in New York and timed how long they spent in front of famous works. The average was about 27 seconds. Half of the visitors looked for 17 seconds or less — and that included the time spent reading the label. Later studies, in the age of smartphones, have found similar results. What most of us do in a museum, it seems, is not so much looking as checking.",
          "It wasn't until a few years ago that I began to question this. A friend sent me an article about Jennifer Roberts, an art historian at Harvard, who asks her students to choose a single work of art in a local museum and look at it for three hours. Not three minutes — three hours. Her students, understandably, think this is absurd at first. What surprises them, she says, is how much they see only after the first hour has passed: details, connections and meanings that were invisible at the beginning. All it takes, according to Roberts, is patience — the one thing modern life seems designed to destroy.",
          "I decided to try a gentler version. I went to the State Museum of Arts here in Almaty, chose a room that was almost empty on a Tuesday morning, and sat in front of one painting for an hour. I won't pretend it was easy. For the first fifteen minutes, I was bored and slightly embarrassed. I checked my phone twice. I wondered whether the guard thought I was planning a robbery.",
          "Then something shifted. The painting was a quiet landscape: a road, a few trees, mountains in the distance, a small figure walking away. At first glance, it seemed almost understated to the point of being dull. But the longer I looked, the more I noticed. The light on the left was warmer than on the right, as if two different times of day were happening at once. The road didn't quite lead to the mountains; it turned away from them just before the edge of the canvas. And the figure, I eventually realized, was carrying something — a bag, or perhaps a child.",
          "What struck me most was not any single detail, but the way my feelings changed. At minute five, the painting was pleasant. At minute forty, it had become strangely poignant: a picture about leaving, or about not quite arriving. I have no idea whether that is what the artist intended. The reason why it mattered to me is that the meaning hadn't been given to me by a label or a guide. I had found it.",
          "As a designer, I spend my working life making things that people will look at for a second or two: a logo, a poster, a menu. Clarity is my job. But that hour reminded me that some things are not supposed to be understood immediately. A great painting, like a great piece of music or a nuanced novel, is not a message; it's a conversation, and conversations take time.",
          "Since then, I've made slow looking a small habit. Once a month, I spend an hour with a single work — sometimes in a museum, sometimes with a song on repeat, once with a building I had walked past every day for ten years without ever really seeing it. Some of these experiments are a disappointment. A few works that are widely considered masterpieces have turned out, for me at least, to be overrated. But others have been genuinely thought-provoking, and one or two have stayed with me for months.",
          "There is even a movement for this. Slow Art Day, founded by an American called Phil Terry, invites museums around the world to hold events where visitors look at just a handful of works, slowly, and then talk about them over lunch. I like the idea of the lunch almost as much as the looking.",
          "If you try it, my advice is simple. Choose one thing. Put your phone away. Survive the first fifteen minutes. What happens after that is the whole point. 🕰️",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What does Madina remember about her first visit to a big museum?", options: ["*the feeling of rushing", "one famous painting", "a conversation with a guide"] },
      { q: "What does the writer mean by “not so much looking as checking”?", options: ["*Visitors confirm they've seen a work rather than really looking at it.", "Visitors check the price of paintings.", "Visitors check their phones."] },
      { q: "What surprises Roberts's students?", options: ["*how much they see after the first hour", "how short three hours feels", "how boring the museum is"] },
      { q: "Why did the painting matter to Madina?", options: ["*She found its meaning herself, without a label or guide.", "It was painted by a famous artist.", "It showed her own family."] },
      { q: "What is Madina's view of masterpieces after her experiments?", options: ["*Some disappointed her; others stayed with her for months.", "All masterpieces are overrated.", "Only famous works are worth looking at."] },
    ]),
    gaps(
      "Find words and phrases in the column.",
      "1. looked quickly: [glanced]\n2. a piece of cloth on which an artist paints: a [canvas]\n3. when you first look: at first [glance]\n4. changed slightly: [shifted]\n5. honestly, really: [genuinely]\n6. a small number: a [handful]",
    ),
    text("Talk about the text.", "- What did the Smiths find at the Metropolitan Museum? How does Madina's own experience compare?\n- Why do we rush through museums, do you think?\n- Next time you visit a museum, how could you look at art differently?"),
    suggested("**Sample answers:**\n- *Visitors spent an average of about 27 seconds per work. Madina photographed everything and remembered nothing.*\n- *We want to \"see everything\" and photograph it instead of looking.*\n- *Choose three works and spend five minutes with each — no phone.*"),
  ]),

  section("Video: How art can help you analyze", [
    video("Watch: TED-Ed — How art can help you analyze (Amy E. Herman).", "ubEadhXWwV4"),
    text(
      "After the video: talk about it.",
      "- Which professions does Amy Herman train? Why would they need to look at art?\n- What are the steps of looking carefully, according to the video?\n- How is the video connected to Madina's column?\n- Describe something you saw today in detail — then say what you think it means.",
    ),
    suggested("**Help (answers depend on the video):**\n- *Police officers, doctors, intelligence agents — they need to notice details.*\n- *Look, describe objectively, analyze, then communicate what you see.*\n- *Both say looking slowly teaches you to notice more.*\n- *\"A man was holding two coffees and looking at his watch — he was probably late to meet someone.\"*"),
    tip("Ask the student to use clefts when summarizing: *What the video argues is that… The reason why doctors study paintings is that…*"),
  ]),

  section("Grammar: Cleft sentences", [
    quiz("Notice the rule 🔍 Look: “What struck me most was not any single detail.” · “It wasn't until a few years ago that I began to question this.” · “All it takes is patience.”", [
      { q: "Why does Madina write “What struck me most was…” instead of “The way my feelings changed struck me”?", options: ["*to build up and put the focus at the end", "because it's shorter", "because it's more informal"] },
      { q: "“It wasn't until a few years ago that I began…” means…", options: ["*I only began a few years ago.", "I stopped a few years ago.", "I began many years ago."] },
      { q: "“All it takes is patience” means…", options: ["*Patience is the only thing you need.", "Patience takes everything.", "You need a lot of things, including patience."] },
    ]),
    table("cleft-advanced"),
    choose(
      "Choose the correct option.",
      "1. What I love about this film [*is/are/being] the music.\n2. What she did was [*leave/left/leaving] the theater in the interval.\n3. All you need [*is/are/being] a good pair of headphones.\n4. It wasn't until the second act [*that/when/which] I understood the story.\n5. The reason why I like it [*is that/is because of/is due] it's honest.\n6. What happened [*was that/was/was what] the lights went out during the last song.\n7. The person [*who/which/whom] inspired me most was my art teacher.\n8. Silence [*is what/is that/is which] makes this scene so powerful.",
    ),
    gaps(
      "Rewrite the sentences as cleft sentences. Start with the words given.",
      "1. The ending surprised me. → What [surprised me was] the ending.\n2. I only understood the painting when I read the title. → It wasn't [until I read the title that] I understood the painting.\n3. You only need one good song to start a career. → All [you need is] one good song to start a career.\n4. She cut the last ten minutes. → What she [did was (to) cut/did was cut/did was to cut] the last ten minutes.\n5. I love the theater because it's live. → The reason [why I love the theater is that/I love the theater is that] it's live.\n6. I feel most creative at night. → The time [when I feel most creative is] at night.",
    ),
    drag(
      "Complete the review with the words.",
      "[What] impressed me most about the concert was the singer's voice. It wasn't [until] the encore that she sang her famous song, and the crowd went wild. [All] she needed was a guitar and a microphone. The [reason] why the evening worked is that it felt personal. What she [did] was talk to us between songs, like friends. That [is] what I'll remember.",
      ["Which", "when", "Only"],
    ),
    tip("Say it right: in cleft sentences, the important word comes at the end and gets the main stress: *What struck me most was the SIlence.* *It wasn't until the END that I understood.* Pause slightly before the focus."),
  ]),

  section("Listening: After the exhibition", [
    tip("A long listening — about 3 minutes 25 seconds. Laura and Kenji have just left an exhibition of contemporary art in Almaty. They don't agree. First listen: *Who liked it more — and why?* Second listen: the tasks. Ask the student to note cleft sentences."),
    ...listening(
      "Listen to Laura and Kenji talking after an exhibition.",
      "**Laura:** So? Be honest. What did you think?\n\n**Kenji:** Honestly? What I liked most was the café.\n\n**Laura:** Kenji!\n\n**Kenji:** I'm joking. Partly. Some of it was wonderful. The photographs in the first room, the ones of the old bus stops — those were really evocative. I've waited at bus stops like that for years without noticing how beautiful they are.\n\n**Laura:** I loved those too. They're so understated. No people, just the shelters and the light.\n\n**Kenji:** Exactly. But then we got to the big room, and I'm sorry, but what I saw was a pile of old televisions and a recording of someone breathing.\n\n**Laura:** That was the best thing in the show!\n\n**Kenji:** Was it? What did it mean?\n\n**Laura:** It's not about what it means, exactly. It's about how it made you feel. All those screens showing nothing, and the breathing getting slower and slower. It was haunting. I stood there for ten minutes.\n\n**Kenji:** I stood there for ten seconds and wondered if the artist had run out of ideas. It felt a bit pretentious, to be honest. A pile of televisions and a long title in three languages.\n\n**Laura:** You know, people said exactly the same thing about the bricks.\n\n**Kenji:** What bricks?\n\n**Laura:** In London, in the seventies. The Tate Gallery bought a sculpture that was just a hundred and twenty firebricks arranged in a rectangle. The newspapers went mad. All anyone talked about for weeks was how much public money had been spent on a pile of bricks.\n\n**Kenji:** And was it worth it?\n\n**Laura:** Well, that's the question. What's interesting is that it's still there, still in the collection, and people are still arguing about it. Maybe the argument is the point.\n\n**Kenji:** So bad art is good art if people argue about it?\n\n**Laura:** No! But art that makes you uncomfortable isn't automatically bad. The reason why I liked the televisions is that they made me think about how much time we spend staring at screens that don't really show us anything.\n\n**Kenji:** Hmm. That's a better explanation than the one on the wall.\n\n**Laura:** The text on the wall was terrible, I agree. Far too many long words. When I teach writing, the first thing I tell my students is that a long word isn't automatically a clever one. Sometimes it's just a way of hiding that you have nothing to say.\n\n**Kenji:** You should send them your lesson plan.\n\n**Kenji:** It said the work \"interrogates the liminal space between presence and absence\". I read it twice and understood less the second time.\n\n**Laura:** That's what drives people away from galleries, honestly. Not the art — the labels.\n\n**Kenji:** Here's what I think. It wasn't until you explained it that the televisions meant anything to me. Without you, I would have walked out thinking it was a joke. So maybe the problem isn't the art. Maybe it's that nobody helps people like me to look at it.\n\n**Laura:** That's quite a generous conclusion for someone who preferred the café.\n\n**Kenji:** The café was excellent. Asel supplies their cakes.\n\n**Laura:** Of course she does. Right — next month, there's a retrospective of a painter at the State Museum. Will you come?\n\n**Kenji:** On one condition. You're my guide, and we look at a maximum of ten paintings. Slowly.\n\n**Laura:** Deal. Madina would be proud of you.\n\n**Kenji:** Madina's the one who told me to try. What she said was: \"Choose one thing and survive the first fifteen minutes.\"\n\n**Laura:** Then we'll start with fifteen minutes. And cake.",
    ),
    quiz("Listen and choose.", [
      { q: "What did both Laura and Kenji like?", options: ["*the photographs of old bus stops", "the televisions", "the text on the wall"] },
      { q: "How did Kenji feel about the televisions at first?", options: ["*He thought they were pretentious.", "He found them haunting.", "He thought they were groundbreaking."] },
      { q: "Why does Laura mention the bricks at the Tate?", options: ["*to show that people have always argued about this kind of art", "to show that the Tate wastes money", "to recommend a trip to London"] },
      { q: "What do Laura and Kenji agree drives people away from galleries?", options: ["*the difficult labels", "the art itself", "the ticket prices"] },
      { q: "What is Kenji's condition for going to the next exhibition?", options: ["*Laura is his guide, and they look at only ten paintings slowly.", "They go to the café first.", "Madina comes too."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["The photographs showed people waiting at bus stops.", false],
      ["Laura stood in front of the televisions for about ten minutes.", true],
      ["The sculpture at the Tate was made of 120 bricks.", true],
      ["Kenji understood the wall text better the second time.", false],
      ["Asel supplies the café's cakes.", true],
      ["Madina told Kenji to look at as many paintings as possible.", false],
    ]),
    gaps(
      "Complete the sentences from the conversation.",
      "1. Honestly? What I liked [most] was the café.\n2. What I [saw] was a pile of old televisions.\n3. [All] anyone talked about for weeks was how much public money had been spent.\n4. The [reason] why I liked the televisions is that they made me think.\n5. That's [what] drives people away from galleries.\n6. It wasn't [until] you explained it that the televisions meant anything to me.",
    ),
    text("Talk about the listening.", "- What did Kenji like? What did he find pretentious?\n- How does Laura defend the installation?\n- Have you ever seen art you didn't understand? How did you react?"),
    suggested("**Answers:** *The photographs of old bus stops — evocative and understated. The pile of old televisions with a recording of breathing. Laura says it's about how it makes you feel — it was haunting; people said the same about the bricks in London.*\n\n**Sample opinion:** *Yes — at first I laughed, then I kept thinking about it.*"),
  ]),

  section("Let's talk: The critic's chair", [
    text(
      "Describe a work of art 🎭",
      "Choose a work you know well: a painting, a song, an album, a film, a building, a dance, a photograph.\n\nTalk for **2 minutes** like a critic:\n\n- **First impression:** *What struck me first was…*\n- **A detail:** *What most people don't notice is…*\n- **A turning point:** *It wasn't until… that I…*\n- **Why it works (or doesn't):** *The reason why… is that…*\n- **Your verdict:** *All it needs / All it lacks is…* — use at least three adjectives from the lesson.\n\nThen your teacher plays a critic who completely disagrees. Defend your opinion!",
    ),
    suggested("**Sample answer (a song):** *I'd like to talk about \"Bohemian Rhapsody\". What struck me first was how it breaks every rule — it's an opera, a ballad and a rock song in six minutes. What most people don't notice is the quiet piano line that holds it all together. It wasn't until I heard it live on a recording that I understood the drama in it. What I value most is that it's still surprising after fifty years.*\n\n**Check:** cleft sentences: *What struck me… It wasn't until… that…*"),
    tip("Push for precise adjectives (*evocative*, not *nice*; *derivative*, not *boring*) and at least four different cleft patterns. In a group: students describe a work without naming it; others guess."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "What she did ___ to start again.", options: ["*was", "did", "is doing"] },
      { q: "It wasn't until midnight ___ we finished.", options: ["*that", "when", "which"] },
      { q: "A film that copies other films is ___.", options: ["*derivative", "groundbreaking", "nuanced"] },
      { q: "An extremely impressive achievement is a ___.", options: ["*tour de force", "tour of power", "force of tour"] },
    ]),
    box(
      "Phrase of the day: beauty is in the eye of the beholder",
      "👁️ What one person finds beautiful, another may not. Laura and Kenji are a perfect example.\n\n*What do you love that most people don't — or the other way round?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- find out why most of us look at a painting for less than half a minute 🖼️\n- put the spotlight on one idea: *What struck me most was… All it takes is… It wasn't until… that…* 🔦\n- describe a work of art — and your reaction to it — like a critic 🎭\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      video("Watch: BBC Learning English — Using “what” to give emphasis (English Masterclass).", "-80zSEMCrgw"),
      choose(
        "Choose.",
        "1. What I need [*is/are/being] a break.\n2. What they did was [*cancel/canceled/canceling] the show.\n3. It wasn't until 2010 [*that/when/which] she became famous.\n4. All he wants [*is/are/being] some peace and quiet.\n5. The reason I left [*was that/was because of/was due] I was tired.\n6. What happened [*was that/was/was what] the singer forgot the words.\n7. The place [*where/which/what] I met her was a jazz club.\n8. Talent [*is what/is that/is which] matters, not money.",
      ),
      gaps(
        "Complete the cleft sentences with one word.",
        "1. [What] impressed me was the lighting.\n2. It wasn't [until] the end that I cried.\n3. [All] it needs is a shorter second half.\n4. The [reason] why I love jazz is that it's unpredictable.\n5. What she [did] was rewrite the whole script.\n6. The [time/moment] when I feel happiest is on stage.",
      ),
    ],
    "Homework: Grammar",
  ),
  homework(
    [
      match("Match the words and the meanings.", [
        ["evocative", "bringing images and feelings to mind"],
        ["poignant", "causing a sharp feeling of sadness"],
        ["derivative", "copying others, not original"],
        ["self-indulgent", "made more for the artist than the audience"],
        ["groundbreaking", "completely new"],
        ["understated", "quiet and simple"],
      ]),
      write(
        "Write a review (220–260 words) of an exhibition, a concert, a film or a play you have seen recently. Describe your impressions, what worked and what didn't, and who you would recommend it to. Use at least four cleft sentences and five adjectives from the lesson.",
        220,
        { read: "*Plan:* a gripping first sentence · what it is · what struck you most · a weaker point · your verdict and recommendation. Useful: *What struck me most was… / It wasn't until… that… / All it lacks is… / a tour de force*" },
      ),
      record("Record a 1–2 minute “slow looking” report: spend 15 minutes with one picture, song or building, then describe what you noticed. 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
