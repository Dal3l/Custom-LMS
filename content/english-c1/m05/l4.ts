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

// 5.4 Practical: Presenting data — functional language: describing trends (rose sharply, peaked at, a marginal decline, leveled off), comparing, drawing conclusions, answering questions about numbers. Role play "presenting a report". Main format: match the trend words + a column on presenting numbers (~720 words) + Hans Rosling's BBC video in class + a long listening (Asel presents her bakery's year to the bank, ~3:45) + role play.
// Facts checked: Hans Rosling (1948–2017) — Swedish doctor and professor of international health; co-founded the Gapminder Foundation (2005); "200 Countries, 200 Years, 4 Minutes" is from the BBC Four documentary "The Joy of Stats" (2010); his book "Factfulness" (2018, with Ola Rosling and Anna Rosling Rönnlund).
// Warm-up format: match (trend words) — after a quiz in 5.3. Characters: Aliya (a designer — the column), Asel (two bakeries), Mr. Akhmetov (new — a bank manager).
export default lesson("c1-5.4", "Practical: Presenting data", () => [
  section("Warm-up: Up, down and sideways", [
    box(
      "Today you will…",
      "- describe trends precisely: *rose sharply, peaked at, leveled off, a marginal decline* 📈\n- learn how the best presenters make numbers memorable 📊\n- present a short report — and answer tricky questions about your figures 💼",
    ),
    match("Match the words and the shapes of the line. 📈", [
      ["soar", "go up very fast and very high ↗↗"],
      ["plummet", "fall very fast and very far ↘↘"],
      ["fluctuate", "go up and down again and again ↗↘↗↘"],
      ["level off", "stop rising or falling and stay the same →"],
      ["peak", "reach the highest point, then fall ↗↘"],
      ["bottom out", "reach the lowest point, then start to rise ↘↗"],
    ]),
    text(
      "Talk to your teacher.",
      "- Do you work with numbers or charts at work or school? What kind?\n- What's the most boring presentation you've ever seen? What made it boring?\n- Think of a number that changed in your life (price of coffee, your salary, your city's population). Describe the trend!",
    ),
    suggested("**Sample answers:**\n- *Yes — sales figures every month.*\n- *A presentation with forty slides of tiny numbers!*\n- *The price of coffee near my office rose sharply in 2023 and then leveled off.*"),
    tip("Pay attention to how the student describes numbers now — prepositions are a classic problem: *rose BY 10% / rose TO 5,000 / stood AT…* The table in the language section explains it."),
  ]),

  section("Reading: Numbers people remember", [
    tip("A column (~720 words). First reading — 5 minutes: *What is Aliya's most important tip?* Then the tasks."),
    trueFalse(
      "Read the column. True or false?",
      [
        ["Hans Rosling was a doctor and a professor.", true],
        ["Aliya recommends putting as many numbers as possible on each slide.", false],
        ["She suggests comparing big numbers with something familiar.", true],
        ["According to Aliya, 3D pie charts make data easier to read.", false],
        ["Aliya thinks a presenter should know which question the audience will ask.", true],
        ["She believes good charts can replace a clear message.", false],
      ],
      {
        read: [
          "## 📊 Numbers people remember",
          "*by Aliya, a designer at a tech company in Almaty*",
          "My job is to make things clear. For years that meant buttons, menus and logos. Then, two years ago, my team leader asked me to help with the company's quarterly reports, and I discovered a new kind of design problem: how do you make people care about a number?",
          "The person who taught me most — without ever knowing it — was Hans Rosling. Rosling was a Swedish doctor and professor of international health who became famous for something that sounds impossible: making statistics exciting. In a short film made for the BBC in 2010, he told the story of 200 countries over 200 years in just four minutes, using moving bubbles on a chart, an enthusiastic voice and almost no slides. Millions of people have watched it. He co-founded the Gapminder Foundation, and his book *Factfulness*, written with his son and daughter-in-law, argues that most of us have a far gloomier picture of the world than the data supports.",
          "Watching Rosling, I understood that the numbers themselves are rarely the problem. The problem is how we present them. Here is what I have learned since then.",
          "**Start with the message, not the data.** Before you make a single chart, write one sentence: *What do I want people to remember?* For example: \"Online orders doubled, but profits stayed flat.\" Every chart should support that sentence. If it doesn't, it probably doesn't belong in the presentation.",
          "**One idea per slide.** It is tempting to show everything, because we worked hard to collect it. But a slide with forty numbers is not a slide; it is a test, and nobody in the audience wants to take it. Show one chart, highlight one number, and say it out loud.",
          "**Round, and compare.** \"Sales rose by 23.47 percent\" sounds precise, but people forget it immediately. \"Sales rose by almost a quarter\" sticks. Big numbers are even harder. If you say that a city uses 300 million liters of water a day, nobody can picture it. If you say that's enough to fill a hundred Olympic swimming pools, people suddenly see it.",
          "**Choose the right chart.** Lines show change over time. Bars compare things. Pie charts, in my opinion, should be used rarely, and 3D pie charts never — the perspective makes the slices closest to you look bigger than they really are. Use color to point to what matters, not to decorate. If everything is bright, nothing stands out.",
          "**Tell the story behind the line.** A chart that rises sharply in December and plummets in January is just a line until you explain it: \"This is the New Year rush, and this is everyone going on a diet.\" Numbers become memorable when they are attached to people and reasons.",
          "**Prepare for the awkward question.** Every audience has someone who will point at the one figure that went down and ask why. Don't hide it. Find it yourself first, prepare a short, honest explanation, and if you can, say what you're doing about it. \"Sales fell slightly in July because we closed for repairs; we've scheduled next year's repairs for February, when it's quieter.\" Nothing builds trust faster than a presenter who isn't afraid of their own data.",
          "**Rehearse out loud, with a timer.** A presentation that reads well can sound terrible. When I practice, I usually discover that I've planned ten minutes of material for a five-minute slot. Cutting is painful, but the audience never misses what they didn't hear — while they always notice a presenter rushing through the last three slides because time has run out.",
          "Finally, remember that clarity is not the same as simplicity. Rosling's charts were full of information, but they were never confusing, because every element had a reason to be there. A good chart doesn't replace a clear message. It makes the message impossible to miss.",
          "Last month, our quarterly report was the shortest we have ever produced: six slides. My team leader was worried it looked too simple. Afterwards, the director said it was the first report she had understood without asking any questions. I'm choosing to take that as a compliment. 🎯",
        ].join("\n\n"),
      },
    ),
    quiz("Read again. Choose.", [
      { q: "What was special about Rosling's famous BBC film?", options: ["*It told 200 years of history for 200 countries in four minutes.", "It had hundreds of slides.", "It was about design."] },
      { q: "What should you write before making any chart, according to Aliya?", options: ["*one sentence with your main message", "a list of all the numbers", "the title of each slide"] },
      { q: "Why does Aliya dislike 3D pie charts?", options: ["*The perspective makes some slices look bigger than they are.", "They're too colorful.", "They're old-fashioned."] },
      { q: "What should you do about a figure that went down?", options: ["*find it first and prepare an honest explanation", "hide it", "show it at the very end"] },
    ]),
    gaps(
      "Find words in the column.",
      "1. happening every three months: [quarterly]\n2. sad, without hope: [gloomier/gloomy]\n3. exact, accurate: [precise]\n4. make something look nicer (not useful): [decorate]\n5. embarrassing, difficult to deal with: [awkward]\n6. the quality of being easy to understand: [clarity]",
    ),
    text("Talk about the text.", "- What did Aliya learn from Hans Rosling about presenting numbers?\n- What makes a statistic memorable rather than forgettable?\n- Choose one number about your city or country. How would you present it so people remember it?"),
    suggested("**Sample answers:**\n- *To turn numbers into a story — his moving bubbles made 200 years of data exciting.*\n- *A comparison, a human scale and a surprise.*\n- *\"Almaty's air on a bad winter day equals smoking several cigarettes\" — with a picture of a cigarette.*"),
  ]),

  section("Video: 200 countries, 200 years, 4 minutes", [
    video("Watch: BBC — Hans Rosling's 200 Countries, 200 Years, 4 Minutes (The Joy of Stats).", "jbkSRLYSojo"),
    text(
      "After the video: talk about it.",
      "- What do the two axes of the chart show? What does the size of each bubble show?\n- Describe one trend from the video using the language of the lesson: *Life expectancy rose sharply after…*\n- Which of Aliya's tips does Rosling use?\n- Why do you think this video became so famous?",
    ),
    suggested("**Help (answers depend on the video):**\n- *The x-axis shows income, the y-axis life expectancy, and the bubble size shows population.*\n- *Life expectancy rose sharply after 1950 in most countries.*\n- *He tells a story with the data and makes it visual and exciting.*\n- *Because he made statistics fun — like a sports commentator.*"),
    tip("Pause the video at around 1:30 and 3:30 and ask the student to describe what's happening, like a sports commentator. Focus on trend verbs and prepositions."),
  ]),

  section("Language: Describing data", [
    table("trends"),
    choose(
      "Choose the correct option.",
      "1. Sales rose [*by/to/at] 15% last year — from 2,000 to 2,300.\n2. The number of visitors fell [*to/by/on] 4,000 — its lowest level in ten years.\n3. Prices [*peaked/peaked at/peaked to] in December.\n4. There was a [*sharp/sharply/sharpen] increase in online orders.\n5. Profits rose [*slightly/slight/slightness] in the second quarter.\n6. Unemployment [*stood at/stood on/stood to] 5% in March.\n7. After two years of growth, sales [*leveled off/leveled down/leveled on].\n8. The temperature [*fluctuated/fluctuates/fluctuating] throughout last week.",
    ),
    gaps(
      "Rewrite the sentences. Use a noun instead of the verb (or the other way round).",
      "1. Sales rose sharply. → There was a [sharp rise/sharp increase] in sales.\n2. There was a slight fall in profits. → Profits [fell slightly/dropped slightly].\n3. Prices increased steadily. → There was a [steady increase/steady rise] in prices.\n4. There was a dramatic drop in visitors. → Visitors [dropped dramatically/fell dramatically].\n5. The number of users grew gradually. → There was a [gradual growth/gradual increase] in the number of users.\n6. There was a marginal decline in costs. → Costs [declined marginally].",
    ),
    sort("Big change or small change? Sort. 🧩", {
      "💥 big change": ["soar", "plummet", "dramatically", "sharply", "significantly"],
      "🤏 small change": ["slightly", "marginally", "a little", "a slight dip", "a modest rise"],
    }),
    drag(
      "Complete the report with the words.",
      "In the first quarter, online orders [rose] by 30%. They [peaked] in March at 1,200 a week, then [fell] slightly in April. Since May, the figure has [leveled] off at around 1,000. Costs, by contrast, [stood] at the same level all year. Overall, there was a [significant] increase in profit.",
      ["raised", "peak", "marginal"],
    ),
    tip("Say it right: in presentations, stress the number and the trend word, and pause before the key figure: *Sales ROSE by ‖ almost a QUARTER.* Practice with the sentences above."),
  ]),

  section("Vocabulary: Presentations", [
    words("Presenting data", [
      ["account for", "🧮 form a particular part of a total", "Online orders now account for 15% of sales."],
      ["the lion's share", "🦁 the largest part of something"],
      ["an outlier", "📍 a figure very different from all the others"],
      ["skewed", "↗️ not accurate or fair because of one factor"],
      ["a ballpark figure", "🎯 a rough estimate"],
      ["extrapolate", "📏 use current data to predict the future"],
      ["a margin of error", "± the amount by which a figure may be wrong"],
      ["a downturn", "📉 a period when business or the economy gets worse"],
      ["a breakdown", "🧩 the details of something, divided into parts"],
      ["year on year", "📅 compared with the same time last year"],
    ]),
    match("Match the beginnings and endings.", [
      ["Online orders now account…", "…for 15% of all sales."],
      ["If we look at the…", "…breakdown by region, the north grew fastest."],
      ["Compared with last year, sales grew 12% year…", "…on year."],
      ["The big offices bring in the lion's…", "…share of our cake orders."],
      ["July was an outlier…", "…because we closed for ten days."],
      ["It's only a ballpark…", "…figure — the exact number comes on Friday."],
    ]),
    text("Use the new words. 🗣️", "- Give a ballpark figure: how many hours a week do you spend online?\n- Why can one outlier skew an average?\n- What accounts for the lion's share of your monthly spending?"),
    suggested("**Sample answers:**\n- *About 30 hours — roughly.*\n- *One billionaire in a room makes everyone \"rich\" on average.*\n- *Rent, by far.*"),
  ]),

  section("Listening: A year at Asel's Bakery", [
    tip("A long listening — about 3 minutes 45 seconds. Asel presents her bakery's results to Mr. Akhmetov, a bank manager — she wants a loan for a third bakery. First listen: *Does the bank manager seem convinced?* Second listen: the tasks. Ask the student to note trend language and how Asel handles difficult questions."),
    ...listening(
      "Listen to Asel presenting her bakery's year to a bank manager.",
      "**Mr. Akhmetov:** Good morning, Asel. You sent me the figures, but I'd like to hear the story behind them. Go ahead.\n\n**Asel:** Thank you. I'll keep it short — six slides. If I can sum up the year in one sentence, it's this: sales grew strongly, mostly thanks to the second bakery, and profit grew more slowly, because opening it was expensive.\n\n**Mr. Akhmetov:** Good. Start with sales.\n\n**Asel:** This line graph shows monthly sales for both bakeries together. In January, they stood at about four million tenge. They rose slightly in February and then jumped sharply in March, when the second bakery opened. From April to November, sales remained fairly stable at around seven million a month. And then, as you can see, they peaked in December at just over nine million.\n\n**Mr. Akhmetov:** December's the holidays, I suppose.\n\n**Asel:** Exactly. New Year cakes. We sold roughly two thousand of them in two weeks. Our staff are still recovering.\n\n**Mr. Akhmetov:** And this dip in July?\n\n**Asel:** I was hoping you'd ask. Sales fell by about eight percent in July. Partly that's normal — people leave the city in summer — but mainly it's because we closed the first bakery for ten days to repair the ovens. That was a mistake in planning. This year, we've scheduled repairs for February, which is our quietest month.\n\n**Mr. Akhmetov:** Good. Now, profit. That's what the bank cares about.\n\n**Asel:** Of course. This bar chart compares profit year on year. Overall, profit rose by around eighteen percent, which is much less than sales, which rose by almost sixty percent. The difference is the cost of opening the second bakery: equipment, rent in advance, and three new staff. If we look at the breakdown by bakery, the first one made a slightly higher profit than the year before, and the second one roughly broke even in its first six months.\n\n**Mr. Akhmetov:** Broke even — so it didn't make money yet.\n\n**Asel:** Not yet, but it didn't lose money either, which for a new bakery is quite unusual. And the trend is clearly positive: its monthly profit has increased every month since September.\n\n**Mr. Akhmetov:** What about costs? Flour, butter… prices have gone up for everyone.\n\n**Asel:** They have. The price of butter, for example, rose by about a quarter during the year. We raised our prices only once, by around five percent, in October. We lost almost no customers — the number of daily customers actually grew slightly after that.\n\n**Mr. Akhmetov:** Interesting. And online orders? Everyone talks about them.\n\n**Asel:** This is my favorite slide. Online orders soared — from almost nothing in January to about fifteen percent of all sales by December. Most of them are cakes for birthdays and offices. On average, an online order is three times bigger than a purchase in the shop.\n\n**Mr. Akhmetov:** That's a significant figure. So, the third bakery. Why now?\n\n**Asel:** Because the second one showed us that the model works in a new area. The location we're looking at is near several large offices, and that's where our online orders are growing fastest. We expect it to break even within eight months.\n\n**Mr. Akhmetov:** Expect, or hope?\n\n**Asel:** Expect — but I've also prepared a version where it takes twelve months. Even in that case, the business can cover the loan. It's on the last slide.\n\n**Mr. Akhmetov:** You've thought of the awkward question before I asked it.\n\n**Asel:** I used to work in a bank, Mr. Akhmetov. For eight years. I know what the awkward questions are.\n\n**Mr. Akhmetov:** Yes. I'd forgotten. Well, send me the full figures by Friday, and let's meet again next week.",
    ),
    quiz("Listen and choose.", [
      { q: "What is Asel's one-sentence summary?", options: ["*Sales grew strongly, profit more slowly because of the second bakery.", "Sales fell, but profit rose.", "Everything grew equally."] },
      { q: "Why did sales fall in July?", options: ["*Partly summer, mainly a ten-day closure for oven repairs.", "A new competitor opened.", "Prices went up."] },
      { q: "Why did profit grow less than sales?", options: ["*Opening the second bakery was expensive.", "Customers spent less.", "Staff salaries fell."] },
      { q: "What happened to online orders?", options: ["*They soared to about 15% of all sales.", "They fell slightly.", "They stayed the same."] },
      { q: "How does Asel answer the question “Expect, or hope?”", options: ["*She has also prepared a more cautious version.", "She says she hopes.", "She changes the subject."] },
    ]),
    trueFalse("Listen again. True or false?", [
      ["Sales peaked in December at just over nine million tenge.", true],
      ["Sales jumped sharply when the second bakery opened in March.", true],
      ["Profit rose by about sixty percent.", false],
      ["The second bakery lost a lot of money in its first six months.", false],
      ["Asel raised her prices twice during the year.", false],
      ["Asel worked in a bank for eight years.", true],
    ]),
    gaps(
      "Complete the sentences from the presentation.",
      "1. In January, they [stood] at about four million tenge.\n2. And then, as you can see, they [peaked] in December at just over nine million.\n3. Sales fell [by] about eight percent in July.\n4. This bar chart compares profit year [on] year.\n5. The second one roughly broke [even] in its first six months.\n6. Online orders [soared] — from almost nothing in January to about fifteen percent of all sales.",
    ),
    text("Talk about the listening.", "- What's the one-sentence summary of Asel's year?\n- Why did sales peak in December and dip in July?\n- Was it a good presentation? What made it clear?"),
    suggested("**Answers:** *Sales grew strongly thanks to the second bakery; profit grew more slowly because opening it was expensive. December — New Year cakes (about 2,000 in two weeks); July fell by about 8% — summer, and the first bakery was closed for ten days for oven repairs.*\n\n**Sample opinion:** *Yes — a clear summary first, then the story behind each change.*"),
  ]),

  section("Role play: Present your figures", [
    text(
      "Present a report 💼",
      "Choose a set of figures (or use real ones from your work or school). Present them in **2 minutes**, then answer your teacher's questions.\n\n**A. A language school, students per year:** 2021 — 120 · 2022 — 180 · 2023 — 260 · 2024 — 250 · 2025 — 310. Online students: 10% in 2021 → 45% in 2025.\n\n**B. A café, coffee sold per day:** January 300 · April 420 · July 250 · October 450 · December 600. Price of a coffee: +15% in September.\n\n**C. A mobile app, active users (thousands):** Q1 — 20 · Q2 — 35 · Q3 — 34 · Q4 — 60. Users who leave after one month: from 40% to 25%.\n\nStructure:\n1. 🎯 your one-sentence message\n2. 📈 the main trends (with the right prepositions)\n3. 🔍 one detail or comparison\n4. ⚠️ the awkward figure — and your honest explanation\n5. ✅ your conclusion or recommendation",
    ),
    suggested("**Sample presentation (A):** *Student numbers rose steadily from 120 in 2021 to 260 in 2023 — more than double. In 2024 they fell slightly to 250, before rising sharply to 310 in 2025. The share of online students increased dramatically, from 10% to 45%.*\n\n**Your questions:** *What caused the drop in 2024? Will online learning keep growing?*"),
    order(
      "Put the parts of a short data presentation in order.",
      [[
        "Today I'd like to show you how our sales changed last year.",
        "As you can see, sales rose steadily until June.",
        "If we look at the breakdown by region, the south grew fastest.",
        "Sales fell slightly in July because we closed for repairs.",
        "To sum up, it was a strong year, and we recommend opening a new branch.",
      ].join("\n")],
      "lines",
    ),
    tip("Teacher's role in the questions: play a skeptical manager or investor — ask about the worst number first. Feedback: did the student lead with a message, use precise trend language and handle the awkward question honestly? In a group: each student presents a different set, others ask one question each."),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "Sales rose ___ 10% to 5,000.", options: ["*by", "to", "at"] },
      { q: "Prices ___ in December and then fell.", options: ["*peaked", "bottomed out", "leveled"] },
      { q: "There was a ___ increase in profit.", options: ["*sharp", "sharply", "sharpen"] },
      { q: "When income equals costs, a business ___.", options: ["*breaks even", "breaks down", "breaks up"] },
    ]),
    box(
      "Phrase of the day: the numbers speak for themselves",
      "📊 The figures are so clear that no explanation is needed. Aliya would disagree: *numbers never speak for themselves — you have to tell their story.*\n\n*What number tells the story of your year?*",
    ),
    text("Look back ✅", "How confident do you feel now? Rate each 😀 / 🙂 / 😕 and say why:\n\n- describe trends precisely: *rose sharply, peaked at, leveled off, a marginal decline* 📈\n- learn how the best presenters make numbers memorable 📊\n- present a short report — and answer tricky questions about your figures 💼\n\nWhich expression from today is the most useful for you? Use it in a sentence about your own life or work. 🗣️"),
  ]),

  homework(
    [
      choose(
        "Choose.",
        "1. The population rose [*to/by/on] two million — a record.\n2. There was a [*slight/slightly/slighter] drop in sales.\n3. Profits [*peaked/peaked to/peaking] in the third quarter.\n4. The number of users [*soared/soar/soaring] after the update.\n5. Prices remained [*stable/stably/stability] all year.\n6. Unemployment [*stood at/stood in/stood to] 4.5%.",
      ),
      gaps(
        "Describe the figures. Complete with one word.",
        "1. Sales [rose/increased/grew] from 100 to 150 units. (up)\n2. Then they [fell/dropped/decreased/declined] slightly to 140. (down)\n3. In August, they [peaked] at 200 — the highest point of the year.\n4. Over the winter, sales [leveled] off at around 160.\n5. Overall, there was a [significant/sharp/dramatic] increase compared with last year.\n6. [On] average, a customer spent 4,000 tenge.",
      ),
      match("Match the words and the meanings.", [
        ["plummet", "fall very fast"],
        ["soar", "rise very fast"],
        ["fluctuate", "go up and down"],
        ["extrapolate", "use current data to predict the future"],
        ["an outlier", "a figure very different from the others"],
        ["a breakdown", "details divided into parts"],
      ]),
    ],
    "Homework: Language",
  ),
  homework(
    [
      write(
        "Choose one set of figures from the role play (A, B or C) or use real figures from your life. Write a short report (220–260 words) for a manager: describe the main trends, explain one surprising figure, and make a recommendation.",
        220,
        { read: "*Structure:* Introduction (purpose) · Main trends · Notable details · Recommendation. Useful: *rose steadily / peaked at / a slight decline / stood at / year on year / on average / This suggests that…*" },
      ),
      record("Record a 2-minute presentation of your figures, as if you were at a meeting. Start with your one-sentence message! 🎤", 150),
    ],
    "Homework: Writing and speaking",
  ),
]);
