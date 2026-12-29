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

// 6.3 Rewilding — skills lesson: no new grammar; review of nominalization (6.1) and cohesion (6.2). V: nature and conservation (reintroduce, a keystone species, encroach on, on the brink of extinction, dwindle, an apex predator…). S: a rewilding project for your region. Main format: animal comebacks (true / false) + a long reading (saiga, Przewalski's horses, Yellowstone and Knepp, ~800 words) + TED-Ed video (George Monbiot) + a long listening (Zarina's podcast with a ranger from the steppe, ~3:40) + a project.
// Facts checked: saiga antelope in Kazakhstan — numbers fell to tens of thousands in the early 2000s, mainly because of poaching; in May 2015 about 200,000 died within weeks, killed by the bacterium Pasteurella multocida during unusually warm, humid weather; numbers then recovered strongly (over 1 million by 2022); in December 2023 the IUCN moved the saiga from "Critically Endangered" to "Near Threatened". The Altyn Dala Conservation Initiative — a partnership of Kazakh and international organizations working in the steppe since the mid-2000s. Przewalski's horses — in June 2024 the first group was flown from European zoos (including Prague) to the Golden Steppe (Altyn Dala) reserve in central Kazakhstan. Yellowstone — wolves (31 from Canada) were reintroduced in 1995–1996, about seventy years after they had been wiped out there; how much they changed the ecosystem is still debated. Knepp (West Sussex, England) — a farm "rewilded" since 2001 by Charlie Burrell and Isabella Tree (book "Wilding", 2018); in 2020 white storks bred in the wild in Britain for the first time in over 600 years, on the estate. George Monbiot — TED-Ed "From the top of the food chain down: Rewilding our world".
// Warm-up format: true / false (animal comebacks) — after an order task in 6.2. Characters: Zarina (her podcast), Askar (new — a ranger in the steppe).
export default lesson("c1-6.3", "Rewilding", () => [
  section("Warm-up: Animal comebacks", [
    box(
      "Today you will…",
      "- discover how wild animals are returning — including to the Kazakh steppe 🦌\n- read and hear stories of rewilding, and the arguments around it 🌾\n- design a rewilding project for your own region 🗺️",
    ),
    trueFalse("Animal comebacks: true or false? 🤔", [
      ["In 2015, about 200,000 saiga antelopes died in Kazakhstan within a few weeks.", true],
      ["Today saigas are close to extinction, with only a few hundred left.", false],
      ["Wolves were brought back to Yellowstone National Park in the 1990s.", true],
      ["In 2024, wild horses were flown from Europe to the Kazakh steppe.", true],
      ["Storks have bred in Britain every year for the last 600 years.", false],
    ]),
    text(
      "Talk to your teacher.",
      "- Which story surprised you most?\n- Which wild animals live near your town? Have any disappeared — or come back?\n- Would you be happy if wolves or bears returned to the forests near your home? Why / why not?",
    ),
    suggested("**Sample answers:**\n- *The saiga comeback — from 40,000 to over a million!*\n- *Foxes and eagles near my town; snow leopards are rarely seen.*\n- *Honestly, I'd be nervous about wolves — but it's good for nature.*"),
    tip("Statement 2: the saiga has recovered strongly — there are now well over a million. Statement 5: in 2020, white storks bred in the wild in Britain for the first time in over 600 years. The reading explains all five."),
  ]),

  section("Vocabulary: Nature and conservation", [
    words("Conservation", [
      ["rewilding", "🌾 restoring nature and letting natural processes take over again", "Rewilding is changing the landscape of the farm."],
      ["reintroduce", "🔙 bring a species back to a place where it lived before"],
      ["encroach on", "🚜 gradually take over land or space that belongs to others"],
      ["a keystone species", "🧱 a species that many others depend on"],
      ["poaching", "🎯 illegal hunting"],
      ["on the brink of extinction", "⚠️ very close to disappearing forever"],
      ["dwindle", "📉 become gradually fewer or smaller"],
      ["an apex predator", "🐺 a hunter at the top of the food chain, with no natural enemies"],
      ["graze", "🐄 eat grass in a field"],
      ["a population (of animals)", "📈 the number of animals of one species in a place"],
      ["thrive", "🌱 grow strong and successful"],
      ["a wildlife corridor", "🛤️ a strip of land that lets animals move safely between areas"],
    ]),
    match("Match the sentences and the words.", [
      ["“Without beavers, the wetland and many species in it would disappear.”", "a keystone species"],
      ["“In the early 2000s, saigas had almost disappeared from the steppe.”", "on the brink of extinction"],
      ["“Hunters killed saigas illegally for their horns.”", "poaching"],
      ["“The horses eat the grass and keep the steppe open.”", "graze"],
      ["“After the cleanup, the fish are doing very well.”", "thrive"],
      ["“Wolves were brought back after seventy years.”", "reintroduce"],
    ]),
    gaps(
      "Complete with a word from the list above.",
      "1. New farms continue to [encroach] on the forest.\n2. Snow leopard numbers have [dwindled] in many parts of Asia.\n3. The [population] of saigas has grown to over a million.\n4. Wolves are apex [predators] — nothing hunts them.\n5. A wildlife [corridor] under the highway lets deer cross safely.\n6. [Rewilding] means letting nature manage itself again.",
    ),
    text("Use the new words. 🗣️", "- Which species in your country is on the brink of extinction?\n- Why does losing a keystone species matter so much?\n- How can cities avoid encroaching on wildlife habitats?"),
    suggested("**Sample answers:**\n- *The snow leopard has been close to it.*\n- *Because the whole ecosystem depends on it.*\n- *Wildlife corridors and building upwards, not outwards.*"),
  ]),

  section("Word building: nature", [
    gaps(
      "Complete with the right form of the word in brackets.",
      "1. The [conservation] of wetlands protects many species. (conserve)\n2. Saigas are [vulnerable] to disease in hot, humid weather. (vulnerability)\n3. The [extinction] of the species would be a tragedy. (extinct)\n4. Wolves were [reintroduced] to the park in the 1990s. (introduce)\n5. The steppe is home to a [remarkable] variety of birds. (remark)\n6. The project depends on the [cooperation/co-operation] of local farmers. (cooperate)",
    ),
  ]),

  section("Reading: Bringing the wild back", [
    tip("A long text (~800 words). First reading — 7 minutes: *What do the four stories have in common? What are the arguments against rewilding?* Then the tasks. Ask the student to find four nominalizations and three cohesion devices."),
    trueFalse(
      "Read the article. True or false?",
      [
        ["Saiga numbers fell mainly because of poaching.", true],
        ["The 2015 die-off was caused by hunters.", false],
        ["The IUCN now lists the saiga as critically endangered.", false],
        ["Przewalski's horses were flown to Kazakhstan in 2024.", true],
        ["Scientists fully agree about how much the Yellowstone wolves changed the park.", false],
        ["At Knepp, white storks bred in the wild for the first time in centuries.", true],
        ["The writer ignores the concerns of farmers.", false],
      ],
      {
        read: [
          "## 🌾 Bringing the wild back",
          "For most of the last century, conservation meant protection: drawing a line around what was left of nature and trying to stop it from getting smaller. In recent decades, a more ambitious idea has emerged. *Rewilding* aims not only to protect nature but to restore it — to bring back missing species and let natural processes, rather than human management, shape the landscape. Few places illustrate both the promise and the difficulty of this idea better than the steppes of Kazakhstan.",
          "The saiga antelope, with its strange, swollen nose, once roamed the steppe in enormous herds. After the collapse of the Soviet Union, however, it became a victim of large-scale poaching, driven mainly by demand for the males' horns in traditional medicine. By the early 2000s, its numbers in Kazakhstan had fallen to tens of thousands. A partnership of Kazakh and international organizations, known as the Altyn Dala Conservation Initiative, began working with the government on anti-poaching patrols, protected areas and research.",
          "Then, in May 2015, disaster struck. Within a few weeks, about 200,000 saigas died. The cause was eventually identified as a bacterium, *Pasteurella multocida*, which normally lives harmlessly in the animals but became deadly during a period of unusually warm, humid weather. It seemed possible that the species would never recover. Remarkably, it did. Thanks to effective protection and the saiga's ability to reproduce quickly, the population grew to well over a million within a few years. In 2023, the International Union for Conservation of Nature moved the saiga from \"Critically Endangered\" to \"Near Threatened\" — one of the most dramatic recoveries of a large mammal ever recorded.",
          "This success has, in turn, encouraged more ambitious plans. In June 2024, the first group of Przewalski's horses — the last truly wild horses, which once lived across the Eurasian steppe — was flown from European zoos, including Prague, to a reserve in central Kazakhstan. The aim is to establish a free-living herd in a landscape from which the species had disappeared long ago.",
          "Kazakhstan is not alone. Perhaps the most famous rewilding story comes from Yellowstone National Park in the United States, where wolves had been wiped out by the 1920s. In 1995 and 1996, 31 wolves were brought from Canada and released in the park. Some researchers argued that the predators changed the behavior of deer and elk, which in turn allowed trees along rivers to recover. Others have since questioned how large this effect really was, pointing out that many other factors were changing at the same time. Such debates are a reminder that ecosystems are complex, and that tidy stories should be treated with caution.",
          "On a much smaller scale, the Knepp estate in the south of England offers a very different model. In 2001, its owners, Charlie Burrell and Isabella Tree, gave up intensive farming on their heavily indebted land and let it return to a wilder state, with free-roaming cattle, pigs, ponies and deer grazing among the scrub. Rare species such as nightingales and turtle doves increased, and in 2020, white storks bred in the wild in Britain for the first time in over 600 years, on the estate. Tree's book about the project, *Wilding*, became a bestseller. Interestingly, the estate now earns money from eco-tourism and from selling meat from its free-roaming animals, suggesting that rewilding and income need not be opposites.",
          "Rewilding is not without its critics. Farmers worry, often with good reason, about predators attacking livestock and about the loss of productive land. Some local communities feel that rewilding projects are designed by outsiders who do not have to live with the consequences. The reintroduction of large animals raises practical questions of safety and compensation. As such, the most successful projects tend to be those that involve local people from the start — as rangers, guides, farmers or business owners — rather than simply drawing a fence around them.",
          "What these stories share is a change in perspective. The former model of conservation saw nature as something fragile to be kept behind glass; the latter sees it as something resilient, capable of recovery if given space and time. The saiga's return suggests that the latter view is not merely optimistic. On the steppe, at least, the wild has proved stronger than many expected. 🐎",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What is the difference between conservation and rewilding, according to the writer?", options: ["*Rewilding aims to restore nature, not only protect it.", "Rewilding is only about zoos.", "There is no difference."] },
      { q: "What helped the saiga recover after 2015?", options: ["*effective protection and the animals' ability to reproduce quickly", "a vaccine for the bacterium", "moving saigas to Europe"] },
      { q: "Why does the writer mention debates about Yellowstone?", options: ["*to show that ecosystems are complex and simple stories need caution", "to prove that wolves failed", "to criticize scientists"] },
      { q: "Why did Knepp's owners give up intensive farming?", options: ["*Their land was heavily in debt.", "The government forced them.", "They wanted to build houses."] },
      { q: "What do the most successful projects have in common?", options: ["*They involve local people from the start.", "They use very high fences.", "They avoid large animals."] },
    ]),
    gaps(
      "Find words in the article.",
      "1. very large and wanting to achieve a lot: [ambitious]\n2. moved around freely over a large area: [roamed]\n3. killed completely, removed (two words): wiped [out]\n4. owing a lot of money: [indebted]\n5. farm animals such as cows and sheep: [livestock]\n6. easily broken or damaged: [fragile]",
    ),
    text("Talk about the text.", "- How is rewilding different from traditional conservation? What happened to the saiga?\n- What makes the saiga's story both hopeful and difficult?\n- Should we bring back species that disappeared long ago? Where would you draw the line?"),
    suggested("**Sample answers:**\n- *It aims to restore nature, not just protect what's left. The saiga was devastated by poaching after the collapse of the Soviet Union.*\n- *Numbers can recover quickly, but conflicts with farmers and disease remain.*\n- *Recently lost species, yes; mammoths, probably not.*"),
  ]),

  section("For or against?", [
    sort("Arguments about rewilding: for or against? Sort. 🧩", {
      "✅ for rewilding": ["It brings back lost species.", "It can create jobs in tourism.", "Healthy ecosystems store more carbon.", "Wild places improve people's wellbeing.", "It costs less than intensive management."],
      "⚠️ against or worried": ["Predators may attack livestock.", "Farmers may lose productive land.", "Projects can be designed by outsiders.", "Large animals raise safety concerns.", "Results are hard to predict."],
    }),
  ]),

  section("Video: Rewilding our world", [
    video("Watch: TED-Ed — From the top of the food chain down: Rewilding our world (George Monbiot).", "t3I9gDocYdk"),
    text(
      "After the video: talk about it.",
      "- What is a “trophic cascade”? Explain it with the example from the video.\n- How does the video's view of Yellowstone compare with the article's more cautious view?\n- Which other animals does Monbiot mention? Which surprised you?\n- Would rewilding work in your region? Which species could return?",
    ),
    suggested("**Help (answers depend on the video):**\n- *A chain of effects through the food web — wolves changed deer behavior, which let trees grow back, which changed the rivers.*\n- *The video is enthusiastic; the article is more cautious about how big the effect was.*\n- *Beavers, whales…*\n- *Maybe — the saiga or the Turan tiger project.*"),
    tip("A good critical-thinking moment: the video presents the Yellowstone story confidently, while the article says the size of the effect is debated. Ask the student to express this with hedging: *The video seems to suggest… However, some researchers argue…*"),
  ]),

  section("Listening: A ranger on the steppe", [
    tip("A long listening — about 3 minutes 40 seconds. Zarina's podcast: Askar, a ranger who works with saigas in the steppe. First listen: *What does a ranger's day look like?* Second listen: the tasks."),
    ...listening(
      "Listen to Zarina's podcast with Askar, a steppe ranger.",
      "**Zarina:** My guest today works somewhere most of us have never been: the open steppe of central Kazakhstan. Askar is a ranger who protects saiga antelopes. Askar, welcome!\n\n**Askar:** Thank you. It's strange to be in a city studio. Usually my office is the size of a small country.\n\n**Zarina:** Tell us about a typical day.\n\n**Askar:** There's no typical day, honestly. In spring, during the calving season, we're out from before sunrise. The females gather in huge groups to give birth, sometimes tens of thousands together, and our job is to protect them — from poachers, from disturbance, even from curious tourists with drones. In other seasons, we count animals, check cameras, and patrol the roads at night.\n\n**Zarina:** Is poaching still a problem?\n\n**Askar:** Less than before, thankfully. Twenty years ago it was terrible. The males were hunted for their horns, and the herds became so small that it looked like the end. Owing to tougher laws, more patrols and, frankly, the dedication of a lot of people, it's much rarer now. But it hasn't disappeared, so we can't relax.\n\n**Zarina:** And 2015 — you were working then?\n\n**Askar:** I'd just started. It was the worst experience of my life. We found animals lying dead across the steppe, thousands at a time. Nobody knew what was happening. Some of my older colleagues cried; they had spent their whole careers protecting those herds. Later, scientists found that a bacterium, which normally doesn't harm saigas, had become deadly in the unusual heat and humidity.\n\n**Zarina:** How did you keep going after that?\n\n**Askar:** Partly because of the animals themselves. Saigas are remarkably resilient. The females can give birth to twins, and they breed young. So when protection is good, the population can grow very fast. Within a few years, we were seeing big herds again. And in 2023, when the international status changed from critically endangered to near threatened, we had a small celebration in the office. With tea, not champagne — we were on duty.\n\n**Zarina:** Now there's a new arrival: wild horses.\n\n**Askar:** Yes, Przewalski's horses. The first ones arrived by plane in 2024. Imagine — horses flying from Europe to the steppe! They spent their first months in a large enclosure to get used to the climate. The idea is that, eventually, they'll live freely. These horses once lived here, so in a way, we're not introducing something new. We're bringing something home.\n\n**Zarina:** Are local people happy about it?\n\n**Askar:** Mostly, yes, but it depends. Some farmers worry that saigas eat grass their animals need, especially now that there are so many. That's a real concern, and we take it seriously. We talk to them, we explain, and some local people work with us now, as rangers or guides. I think that's the key. If people see conservation as something done to them, they'll resist it. If they're part of it, they protect it.\n\n**Zarina:** What would you like listeners to understand?\n\n**Askar:** That the steppe isn't empty. People drive across it and think there's nothing there. In fact, it's full of life — birds, foxes, marmots, wolves, and now huge herds of saigas. It just doesn't show off like a forest or a mountain. You have to stop the car and look.\n\n**Zarina:** And if listeners want to see saigas?\n\n**Askar:** Come with a responsible guide, keep your distance, and leave the drone at home. Especially in May.\n\n**Zarina:** Askar, thank you so much.\n\n**Askar:** Thank you. And please — if anyone offers you a saiga horn, say no, and report it.",
    ),
    quiz("Listen and choose.", [
      { q: "What do rangers do during the calving season?", options: ["*protect the females from poachers and disturbance", "move the animals to zoos", "count only the males"] },
      { q: "Why has poaching become rarer?", options: ["*tougher laws, more patrols and people's dedication", "There are no more saigas with horns.", "Tourists stopped coming."] },
      { q: "Why can the saiga population grow quickly?", options: ["*Females can have twins and breed young.", "They have no predators.", "Rangers feed them."] },
      { q: "How did the office celebrate the change of status in 2023?", options: ["*with tea, because they were on duty", "with champagne", "they didn't celebrate"] },
      { q: "What does Askar think is the key to success with local people?", options: ["*involving them in conservation", "building fences", "paying them not to farm"] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Askar had just started working in 2015.", true],
      ["Poaching has completely disappeared.", false],
      ["The horses spent their first months in a large enclosure.", true],
      ["Askar says Przewalski's horses never lived in Kazakhstan before.", false],
      ["Some farmers worry that saigas eat grass their animals need.", true],
      ["Askar recommends using drones to watch saigas in May.", false],
    ]),
    gaps(
      "Complete the sentences from the podcast.",
      "1. [Owing] to tougher laws and more patrols, it's much rarer now.\n2. Saigas are remarkably [resilient].\n3. When protection is good, the [population] can grow very fast.\n4. We're not introducing something new. We're bringing something [home].\n5. If people see conservation as something done [to] them, they'll resist it.\n6. The steppe isn't [empty].",
    ),
    text("Talk about the listening.", "- What does Askar do in spring? Why?\n- Why is poaching less of a problem now?\n- What happened in 2015? Would you like Askar's job?"),
    suggested("**Answers:** *Protects the females gathering to give birth — from poachers, disturbance and tourists' drones. Owing to tougher laws, more patrols and people's dedication. In 2015 huge numbers of saigas died suddenly across the steppe — the worst experience of his life.*\n\n**Sample opinion:** *It sounds meaningful — but very lonely.*"),
  ]),

  section("Module review: academic style and cohesion", [
    choose(
      "Choose.",
      "1. The [*reintroduction/reintroducing of/reintroduce] wolves was controversial.\n2. There has been a dramatic [*increase in/increase of/increasing] the saiga population.\n3. [*Owing to/Owing/Owing that] poaching, numbers fell sharply.\n4. Wolves and saigas live on the steppe; [*the latter/the later/the lately] eat grass.\n5. Protection improved, [*thereby allowing/thereby allowed/thereby allow] the herds to grow.\n6. More trees mean more birds, which [*in turn/as such/on turn] attract predators.\n7. A [*long-term/long-terms/longly-term] plan is needed.\n8. Not only [*did the saigas recover/the saigas recovered/the saigas did recover], but horses also returned.",
    ),
    drag(
      "Complete the summary with the words.",
      "The [recovery] of the saiga is one of the great conservation stories. Numbers fell sharply [owing] to poaching. The 2015 die-off was a terrible setback; [such] events can destroy a species. However, strong protection, [thereby] reducing poaching, allowed the herds to grow, which in [turn] made new projects possible. Not [only] did the saigas return, but wild horses followed.",
      ["recover", "because", "hence"],
    ),
  ]),

  section("Let's talk: A rewilding project for your region", [
    text(
      "Design a project 🗺️",
      "Work with your teacher. Design a rewilding project for your region (real or imagined) and present it in **2–3 minutes**.\n\n- **The place:** a river, a forest, a mountain valley, an old farm, a city park…\n- **What's missing:** a species, a habitat, clean water…\n- **The plan:** what will be reintroduced or restored? Who will be involved?\n- **Concerns:** farmers, safety, money — and how you'll answer them\n- **Success:** how will you know it's working in five years?\n\nUse academic style for the plan (*the restoration of…, the involvement of local communities…*) and cohesion devices (*the former / the latter, in turn, thereby*).\n\nThen your teacher plays a worried farmer. Persuade them!",
    ),
    suggested("**Sample project:** *The place: a dried river valley near the steppe. What's missing: wetlands and birds. The plan: reintroduce beavers and restore the river banks. Benefits: more water, birds and tourism. Risks: farmers may lose land — so we'd involve them from the start.*\n\n**Your questions:** *Who pays? How will you measure success?*"),
    tip("The farmer should raise realistic concerns: livestock, grazing land, compensation, tourists. Look for respectful persuasion and specific answers. In a group: teams present different projects; the class votes for the one they would fund."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Illegal hunting is called ___.", options: ["*poaching", "grazing", "rewilding"] },
      { q: "A species that many others depend on is a ___ species.", options: ["*keystone", "cornerstone", "milestone"] },
      { q: "In 2023, the saiga moved from “Critically Endangered” to…", options: ["*Near Threatened", "Extinct", "Endangered"] },
      { q: "Bringing a species back is called ___.", options: ["*reintroduction", "reproduction", "introduction"] },
    ]),
    box(
      "Phrase of the day: nature finds a way",
      "🌱 Given time and space, life often recovers in surprising ways — like the saigas after 2015.\n\n*Where have you seen nature “find a way”?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- discover how wild animals are returning — including to the Kazakh steppe 🦌\n- read and hear stories of rewilding, and the arguments around it 🌾\n- design a rewilding project for your own region 🗺️\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      gaps(
        "Module 6 review: complete the sentences.",
        "1. The [reduction] of emissions is a priority. (reduce)\n2. There was a sharp [decline] in the number of fish. (decline)\n3. A [widely] held belief is not always true. (wide)\n4. [Owing] to the drought, crops failed.\n5. Prices rose; [hence] the protests.\n6. The trees cooled the city, [thereby] reducing energy use.\n7. Bikes and buses: the [former] are cheaper, the latter faster.\n8. Fewer cars mean cleaner air, which in [turn] improves health.",
      ),
      match("Match the words and the meanings.", [
        ["poaching", "illegal hunting"],
        ["encroach on", "gradually take over land"],
        ["dwindle", "become gradually fewer"],
        ["thrive", "grow strong and successful"],
        ["an apex predator", "a hunter with no natural enemies"],
        ["reintroduce", "bring back a species"],
      ]),
      trueFalse("Correct or not?", [
        ["The reintroduction of wolves was debated.", true],
        ["Owing to the rain was heavy, we stayed home.", false],
        ["The project cut traffic, thereby reducing noise.", true],
        ["There was an increase of visitors.", false],
        ["Not only did the fish return, but birds also came back.", true],
      ]),
    ],
    "Homework: Module review",
  ),
  homework(
    [
      write(
        "Write a proposal (220–260 words) for your rewilding project from the lesson: the current situation, the aims, the plan, how local people will be involved, and the expected results. Use headings and academic style.",
        220,
        { read: "*Headings:* Introduction · Current situation · Proposal · Involving the community · Expected results. Useful: *the restoration of… / owing to… / thereby… / which in turn… / It is essential that…*" },
      ),
      record("Record a 1–2 minute talk: “An animal I would bring back — and why.” 🎤", 120),
    ],
    "Homework: Writing and speaking",
  ),
]);
