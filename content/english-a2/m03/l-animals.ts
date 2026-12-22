import {
  box,
  choose,
  drag,
  gaps,
  homework,
  lesson,
  listening,
  match,
  matchPictures,
  picture,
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

// 3.3 Amazing animals — skills lesson: surprising animal facts (reading, a podcast, a BBC Earth video), animal myths; review of module 3
// (comparatives, superlatives, as … as). V: wild / farm animals, parts of animals (fur, feathers, wings, a tail, a beak, paws, claws), animal verbs.
// Facts checked (not the obvious ones on purpose):
// - octopus: three hearts, blue blood, about two thirds of its neurons are in its arms;
// - sea otters hold hands / wrap in kelp when they sleep so they don't drift apart; the thickest fur of any animal (about 1 million hairs per square inch ≈ 150,000 per cm²);
// - wombats make cube-shaped poo and leave it on rocks and logs to mark their area;
// - crows remember human faces (University of Washington mask study, 2006 →): years later crows still scolded the "dangerous" mask, and young crows learned it too;
// - flamingos are pink because of carotenoids in their food (algae, small shrimp); chicks are grey / white;
// - sloths: algae grow in their fur, they come down about once a week to go to the toilet, can hold their breath for up to 40 minutes;
// - hummingbirds can fly backwards (the only birds that do it for a long time), heart up to about 1,200 beats a minute;
// - koala fingerprints are very similar to human ones; cows have preferred partners and are calmer with them (K. McLennan, 2013);
// - snow leopards can't roar; saiga: its big nose filters dust in summer and warms cold air in winter; over 1 million saigas in Kazakhstan now (after the 2015 mass death).
// Myths: goldfish remember for months, not 3 seconds; bats are not blind; bulls don't see red — they react to the moving cape; ostriches don't hide their heads in the sand.
export default lesson("a2-3.animals", "Amazing animals", () => [
  section("Warm-up: Myth or fact?", [
    box("Today you will…", "- learn surprising facts about animals 🐙🦦🦥\n- describe animals: *fur, wings, a tail…*\n- compare animals: *faster than, the biggest, as clever as*\n- tell your teacher about your favorite animal"),
    trueFalse("Myth or fact? Guess! 🤔 (True = a fact, False = a myth)", [
      ["A goldfish can only remember things for three seconds.", false],
      ["Bats are blind.", false],
      ["Bulls get angry when they see the color red.", false],
      ["Ostriches hide their heads in the sand when they are scared.", false],
      ["An ostrich's eye is bigger than its brain.", true],
    ]),
    tip("Most students are sure the first four are true! After “Check”, explain: a goldfish remembers things for months; bats can see (many also use sound); bulls can't see red well — they run at the moving cape; ostriches lie down flat with their heads on the ground, so from far away it looks like they're in the sand. Ask: *Which myth did you believe?*"),
    text("Talk to your teacher.", "- What's your favorite animal? Why? 🐾\n- What animals live in your country? 🇰🇿\n- Are you scared of any animals? 🕷️🐍"),
    suggested("**Sample answers:**\n- *Cats — they're cute and independent.* 🐾\n- *Horses, wolves, eagles and saiga.* 🇰🇿\n- *Yes, I'm scared of spiders and snakes!* 🕷️🐍"),
  ]),

  section("Vocabulary: Animals", [
    words("Animals", [
      ["a wild animal — a farm animal — a pet", "🐺 lives in nature — 🐄 lives on a farm — 🐶 lives with people"],
      ["fur", "🦊 soft hair on an animal"],
      ["feathers — wings", "🪶 a bird's “coat” — 🦅 what birds fly with"],
      ["a tail", "🐒 at the back of the body"],
      ["a beak", "🦜 a bird's mouth"],
      ["paws — claws", "🐾 an animal's feet — 🐻 sharp “nails” on them"],
      ["hunt", "🐆 catch and kill other animals for food"],
      ["hide", "🙈 go where nobody can see you", "The octopus hides under a rock."],
      ["climb — dive", "🧗 go up a tree — 🤿 go down under the water"],
      ["rare", "🔍 there are very few of them", "Snow leopards are rare."],
      ["dangerous", "⚠️ it can hurt you"],
      ["clever", "🧠 = smart", "Crows are very clever birds."],
    ]),
    sort("Sort the animals. 🐾", {
      "🐺 wild animals": ["a snow leopard", "an octopus", "a wombat", "a crow"],
      "🐄 farm animals": ["a cow", "a sheep", "a horse", "a chicken"],
      "🐶 pets": ["a hamster", "a goldfish", "a parrot", "a kitten"],
    }),
    match("Match the animals and the words.", [
      ["a bird", "feathers, wings and a beak"],
      ["a cat", "fur, paws and claws"],
      ["a fish", "no legs, it lives in water"],
      ["a monkey", "a long tail — it can climb trees"],
      ["a penguin", "wings, but it can't fly — it dives"],
      ["a snow leopard", "thick fur and a very long tail"],
    ]),
    gaps(
      "Complete.",
      "1. Penguins can't fly, but they can [dive] very deep. 🐧\n2. Cats [hunt] mice at night. 🐭\n3. Birds have [feathers] and wings. 🪶\n4. Some snakes are very [dangerous]. 🐍\n5. Pandas are [rare] — there are only about 2,000 in the wild. 🐼\n6. A parrot has a strong [beak]. 🦜",
    ),
    text("Use the new words. 🗣️", "- Which animal is more beautiful: a bird with big **wings** or a cat with soft **paws**? Why?\n- Which animal is the best at **climbing**? And at **diving**? 🐒🐬\n- Which animals **hunt** at night? Are they dangerous for people?"),
    suggested("**Sample answers:**\n- *A bird — its feathers are more colorful.*\n- *Monkeys are the best at climbing. Dolphins and penguins dive very well.*\n- *Owls and wolves hunt at night. Wolves can be dangerous.*"),
  ]),

  section("Reading: Nature's strangest talents", [
    ...listening("Listen and read. 🎧", "Nature's strangest talents\n\nThe octopus: three hearts and blue blood. An octopus has three hearts and blue blood. It's also very clever: about two thirds of its brain cells are in its eight arms, so each arm can “think” a little by itself! It can change its color in less than a second and hide on a rock.\n\nSea otters: best friends forever. Sea otters sleep on their backs in the sea. But the water moves, so they often hold hands — then they don't float away from their family! They also have the thickest fur of any animal: about 150,000 hairs on one square centimeter.\n\nThe wombat: square poo. This Australian animal looks like a small bear, but its strangest talent is… its poo. It's shaped like little cubes! Wombats put them on rocks and logs, so other wombats know: “This is my home!”\n\n⬛ Crows never forget a face. In an experiment in the USA, scientists wore scary masks when they caught some crows. Years later, the crows still shouted at anybody in that mask — and young crows were angry at it too! Their parents “told” them about the dangerous face.\n\nFlamingos: you are what you eat. Flamingos aren't pink when they're born — the babies are grey! They become pink because of the small shrimp and plants they eat. With different food, a flamingo gets paler.\n\nThe sloth: the slowest life. Sloths move so slowly that small green plants grow in their fur. They come down from their tree only about once a week — to go to the toilet! But they're surprisingly good swimmers and can hold their breath for 40 minutes."),
    matchPictures("Before you read: match the photos and the animals.", [
      ["photos/an-octopus.jpg", "an octopus"],
      ["photos/an-otters.jpg", "sea otters"],
      ["photos/an-wombat.jpg", "a wombat"],
      ["photos/an-crow.jpg", "a crow"],
      ["photos/an-sloth.jpg", "a sloth"],
    ]),
    tip("First reading: the student reads quickly and says which fact is the strangest. Second reading: the tasks. Ask after each paragraph: *Did you know that? Which animal is the cleverest? The slowest? The cutest?*"),
    quiz(
      "Read the article. Which animal…?",
      [
        { q: "…has three hearts?", options: ["*the octopus", "the sloth", "the crow"] },
        { q: "…makes poo in the shape of cubes?", options: ["*the wombat", "the sea otter", "the flamingo"] },
        { q: "…remembers people's faces for years?", options: ["*the crow", "the octopus", "the wombat"] },
        { q: "…sometimes looks green?", options: ["*the sloth", "the flamingo", "the sea otter"] },
        { q: "…holds hands when it sleeps?", options: ["*the sea otter", "the sloth", "the crow"] },
        { q: "…changes color because of its food?", options: ["*the flamingo", "the octopus", "the crow"] },
      ],
      {
        read: [
          "## 🌍 Nature's strangest talents",
          "**🐙 The octopus: three hearts and blue blood.** An octopus has three hearts and blue blood. It's also very clever: about two thirds of its brain cells are in its eight arms, so each arm can “think” a little by itself! It can change its color in less than a second and hide on a rock.",
          "**🦦 Sea otters: best friends forever.** Sea otters sleep on their backs in the sea. But the water moves, so they often hold hands — then they don't float away from their family! They also have the thickest fur of any animal: about 150,000 hairs on one square centimeter.",
          "**🟫 The wombat: square poo.** This Australian animal looks like a small bear, but its strangest talent is… its poo. It's shaped like little cubes! Wombats put them on rocks and logs, so other wombats know: “This is my home!”",
          "**🐦‍⬛ Crows never forget a face.** In an experiment in the USA, scientists wore scary masks when they caught some crows. Years later, the crows still shouted at anybody in that mask — and young crows were angry at it too! Their parents “told” them about the dangerous face.",
          "**🦩 Flamingos: you are what you eat.** Flamingos aren't pink when they're born — the babies are grey! They become pink because of the small shrimp and plants they eat. With different food, a flamingo gets paler.",
          "**🦥 The sloth: the slowest life.** Sloths move so slowly that small green plants grow in their fur. They come down from their tree only about once a week — to go to the toilet! But they're surprisingly good swimmers and can hold their breath for 40 minutes.",
        ].join("\n\n"),
      },
    ),
    trueFalse("Read again. True or false?", [
      ["An octopus can change color very quickly.", true],
      ["Sea otters sleep on the beach.", false],
      ["Wombats live in South America.", false],
      ["Young crows learned about the mask from older crows.", true],
      ["Baby flamingos are pink.", false],
      ["Sloths can't swim.", false],
    ]),
    text("Talk about the article.", "- Which animal is the cleverest, in your opinion? The strangest? Why?\n- Which talent do you want to have: three hearts, square poo, a perfect memory for faces… 😄 Why?\n- Which animal from Kazakhstan has an amazing talent? Tell your teacher."),
    suggested("**Sample answers:**\n- *The octopus is the cleverest — each arm can think! The wombat is the strangest.*\n- *A crow's memory — I always forget names!* 😄\n- *The snow leopard — it can jump 15 meters. / The saiga — it can run 80 km an hour.*"),
  ]),

  section("Grammar review: The fastest, the biggest", [
    box("Remember? 🔍", "**faster than** — comparing two · **the fastest** — number one in a group · **as fast as** — the same\n\n*A sloth is slower **than** a turtle. The cheetah is **the fastest** land animal. A crow is **as clever as** a 7-year-old child in some tests.*"),
    choose(
      "Choose.",
      "1. The cheetah is [*the fastest/the faster/fastest] land animal in the world. 🐆\n2. An ostrich's eye is [*bigger/biggest/big] than its brain. 🦤\n3. The blue whale is the [*biggest/most big/bigger] animal on Earth. 🐋\n4. A giraffe's tongue is longer [*than/as/that] my arm! 🦒\n5. Some crows are as clever [*as/than/like] young children. 🐦‍⬛\n6. Sloths are [*slower/more slow/slowest] than turtles. 🦥\n7. The snow leopard's tail is almost as long [*as/like/than] its body. 🐆\n8. Elephants are the [*heaviest/heavier/heavy] land animals. 🐘",
    ),
    gaps(
      "Complete with the right form.",
      "1. A hummingbird is [smaller] than my hand. (small)\n2. Which animal is [the most dangerous] in Australia? (dangerous)\n3. A crow is [cleverer/more clever] than a chicken. (clever)\n4. The octopus is one of [the strangest] animals in the sea. (strange)\n5. Is a wolf as [big] as a big dog? (big)\n6. That was [the best] nature film I saw last year! (good)",
    ),
    drag(
      "Complete the animal quiz card.",
      "🐘 The elephant is the [heaviest] land animal. 🐆 The cheetah is [faster] than a car in the city! 🦒 The giraffe is the [tallest] animal. 🐌 A snail is [slower] than a sloth. 🐬 A dolphin is as clever [as] a chimpanzee. 🐋 The blue whale is [bigger] than a dinosaur!",
      ["most heavy", "fast", "tall", "than"],
    ),
  ]),

  section("Listening: The Animal Facts podcast", [
    ...listening(
      "Listen to the podcast. Dana and Tim talk about animals.",
      "**Dana:** Hello and welcome to “Wild Facts”, the podcast about amazing animals! I'm Dana.\n\n**Tim:** And I'm Tim. Dana, I have a fact for you. Which bird can fly backwards?\n\n**Dana:** Hmm… an eagle?\n\n**Tim:** No — the hummingbird! It's the only bird that can fly backwards for a long time. And its heart beats more than a thousand times a minute!\n\n**Dana:** Wow! OK, my turn. Do you know which animal has fingerprints like ours?\n\n**Tim:** A monkey?\n\n**Dana:** A koala! Koala fingerprints are so similar to human fingerprints that even experts can make mistakes.\n\n**Tim:** That's crazy! Here's another one: cows have best friends.\n\n**Dana:** Really?\n\n**Tim:** Yes! Scientists did an experiment. A cow was calmer and happier when its best friend was next to it.\n\n**Dana:** Aww. And the last fact is from Kazakhstan: the snow leopard. It's a big cat, but it can't roar!\n\n**Tim:** Can't roar? What sound does it make?\n\n**Dana:** It makes a soft sound, like “chuff”. There are only a few thousand snow leopards in the world, so they're very rare.\n\n**Tim:** Amazing. Thanks for listening, everyone!",
    ),
    quiz("Listen and choose.", [
      { q: "Which bird can fly backwards?", options: ["*the hummingbird", "the eagle", "the parrot"] },
      { q: "Which animal has fingerprints like humans?", options: ["*the koala", "the monkey", "the panda"] },
      { q: "Cows are calmer when…", options: ["*their best friend is near", "they eat grass", "it's quiet"] },
      { q: "What can't snow leopards do?", options: ["*roar", "climb", "swim"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Dana's first answer was an eagle.", true],
      ["A hummingbird's heart beats about a hundred times a minute.", false],
      ["Experts can confuse koala and human fingerprints.", true],
      ["Snow leopards are very common.", false],
      ["The snow leopard fact is from Kazakhstan.", true],
    ]),
    text("Talk about the listening.", "- Which bird can fly backwards? Which animal has fingerprints like ours?\n- What's special about the snow leopard?\n- Which fact was the most surprising for you? 🐾"),
    suggested("**Answers:** *The hummingbird. The koala. The snow leopard can't roar — it makes a soft \"chuff\" sound, and it's very rare.*\n\n**Sample opinion:** *Cows have best friends — so cute!*"),
  ]),

  section("Video: Sea otters hold hands", [
    video("Watch: sea otters in the open ocean (BBC Earth).", "FukcZF9ARy8"),
    text("Talk to your teacher.", "- Why do the otters hold hands? Why is the open ocean dangerous for them? 🌊\n- Which animal from today is the cutest? The strangest? The cleverest? Why?"),
    suggested("**Help (check with the video):**\n- *They hold hands so they don't float away from each other while they sleep. The ocean is dangerous because the water moves and there are predators.* 🌊\n- *The otters are the cutest. The octopus is the strangest. The crow is the cleverest.*"),
  ]),

  section("Let's talk: My amazing animal", [
    text(
      "Mini presentation 🎤",
      "Choose an animal — from today or your own. Tell your teacher in 1 minute:\n\n- Where does it live? What does it eat?\n- What does it look like? (fur, feathers, a tail…)\n- What's surprising about it? 🤯\n- Compare it: *It's faster than… It's the… It's as … as…*",
    ),
    suggested("**Sample answer:** *My animal is the cheetah. It lives in Africa. It eats meat. It has yellow fur with black spots and a long tail. It's the fastest land animal in the world — it can run 110 km an hour! It's faster than a car in the city!* 🐆\n\n**Ask more:** *How long does it live? Is it dangerous for people?*"),
    text(
      "Debate: zoos 🦁",
      "Are zoos good or bad for animals?\n\n*I think… because… · But… · In my opinion…*\n\nYour teacher takes the other side!",
    ),
    suggested("**Sample arguments:**\n- *For zoos: animals are safe, children learn about them, zoos help endangered animals.*\n- *Against zoos: animals are not free, cages are small, they are often sad.*\n\n**Your side (take the opposite):** *That's true, but… In my opinion…*"),
    tip("*If you have time:* “20 questions” — think of an animal; the student asks only yes / no questions: *Does it have fur? Is it bigger than a dog? Can it fly?* Then change roles."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "A bird's mouth is a…", options: ["*beak", "paw", "tail"] },
      { q: "Which is a myth?", options: ["*Bats are blind.", "Octopuses have three hearts.", "Wombat poo is square."] },
      { q: "The cheetah is ___ land animal.", options: ["*the fastest", "the faster", "fastest than"] },
      { q: "There are very few of them = they're…", options: ["*rare", "wild", "dangerous"] },
    ]),
    box("Word of the day: a night owl 🦉", "**a night owl** = a person who likes to stay up late at night\n\n**an early bird** 🐦 = a person who likes to get up early\n\n*I'm a night owl — I can't study before 10 a.m.!*"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet) for each:\n\n- learn surprising facts about animals 🐙🦦🦥\n- describe animals: *fur, wings, a tail…*\n- compare animals: *faster than, the biggest, as clever as*\n- tell your teacher about your favorite animal\n\nWhich new word or phrase from today do you want to use this week? Make a sentence with it. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Complete.",
        "1. 🦅 Birds fly with their [wings].\n2. 🦊 A fox has soft [fur].\n3. 🐒 A monkey has a long [tail].\n4. 🐻 Bears have big [paws] and sharp [claws].\n5. 🐆 Cheetahs [hunt] other animals.\n6. 🐼 There are not many pandas. They're [rare].",
      ),
      matchPictures("Match the photos and the facts.", [
        ["photos/an-hummingbird.jpg", "It can fly backwards."],
        ["photos/an-koala.jpg", "Its fingerprints are like ours."],
        ["photos/an-cows.jpg", "They have best friends."],
        ["photos/an-octopus.jpg", "It has three hearts."],
        ["photos/an-wombat.jpg", "Its poo is square."],
      ]),
    ],
    "Homework: Vocabulary",
  ),
  homework(
    [
      picture("🇰🇿 Two amazing animals of Kazakhstan: the saiga and the snow leopard", ["photos/an-saiga.jpg", "photos/an-snow-leopard.jpg"]),
      trueFalse(
        "Read about two animals from Kazakhstan. True or false?",
        [
          ["The saiga's big nose helps it in summer and in winter.", true],
          ["In 2015, the number of saigas grew very fast.", false],
          ["Today there are more than a million saigas in Kazakhstan.", true],
          ["Snow leopards live in the steppe.", false],
          ["A snow leopard's tail is almost as long as its body.", true],
        ],
        {
          read: "**The saiga** lives in the steppe. Its big, funny nose is very useful: in summer it stops dust, and in winter it makes the cold air warmer before it goes in. In 2015, a terrible disease killed about 200,000 saigas in a few weeks. But people worked hard to protect them, and now there are more than a million saigas in Kazakhstan again! 🦌\n\n**The snow leopard** lives high in the mountains, near Almaty too. It has thick grey fur and a very long tail — almost as long as its body. It uses the tail like a scarf when it sleeps! 🐆 Snow leopards are rare and very hard to see.",
        },
      ),
    ],
    "Homework: Reading",
  ),
  homework(
    [
      video("Watch: an octopus at play (BBC Earth). How does it change?", "mnZ9wF-Bv1w"),
      write("Write about an amazing animal: where it lives, what it looks like and 2–3 surprising facts. Compare it with other animals. (50+ words)", 50, {
        read: "*Example:* The axolotl is a strange animal from Mexico. It lives in lakes and looks like a small pink dragon with a big smile. 😄 The most amazing thing about it: when it loses a leg, it grows a new one! It's smaller than a cat, but it's one of the most famous animals on the internet.",
      }),
      record("Record your answer: What's the most surprising animal fact you know? Tell it like a story. (1 minute)", 60),
    ],
    "Homework: Video, writing and speaking",
  ),
]);
