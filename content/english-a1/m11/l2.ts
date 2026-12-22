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
  picture,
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

// 11.2 How much is it? — G: How much / How many; a lot of; numbers to 1000, prices. V: shopping, money. Main format: reading (an online shop) + listening + video.
export default lesson("a1-11.2", "How much is it?", () => [
  section("Warm-up: Money facts", [
    box("Today you will…", "- say big numbers and prices: *$350, 1,000 tenge*\n- ask *How much is it? How many…?*\n- talk about shopping, pocket money and presents 🎁"),
    trueFalse("Money: true or false? Guess! 💰", [
      ["Japan's money is the yen.", true],
      ["The UK uses the euro.", false],
      ["Kazakhstan's money is the tenge.", true],
      ["The first coins are more than 2,000 years old.", true],
      ["In the USA, you can pay with dollars only in cash.", false],
    ]),
    picture("Euro coins and banknotes", ["photos/money-euro.jpg"]),
    text("Talk to your teacher.", "- Do you pay with cash, a card or your phone? Why? 💵💳📱\n- What do you buy online? What do you never buy online? 🛒\n- Is it easy for you to save money? 💰"),
    suggested("**Sample answers:**\n- *With my phone — it's fast. / With a card.* 💵💳📱\n- *I buy clothes and books online. I never buy food online.* 🛒\n- *No, it's difficult! / Yes, it's easy for me.* 💰"),
  ]),

  section("Vocabulary: Numbers and money", [
    box(
      "Big numbers",
      "**100** = a hundred / one hundred\n\n**250** = two hundred **and** fifty (🇺🇸 also: two hundred fifty)\n\n**999** = nine hundred and ninety-nine\n\n**1,000** = a thousand / one thousand\n\n**$4.99** = four ninety-nine · **€20** = twenty euros · **5,000 ₸** = five thousand tenge",
    ),
    words("Shopping and money", [
      ["cash — a card", "💵 — 💳", "Can I pay by card?"],
      ["a price", "🏷️", "What's the price?"],
      ["cheap — expensive", "💵 — 💸"],
      ["a sale — on sale", "🔖 lower prices", "These sneakers are on sale!"],
      ["a discount", "➖% 20% off"],
      ["pocket money", "👛 money from your parents every week · 🇺🇸 allowance"],
      ["save money — spend money", "🐷 — 🛍️", "I save my pocket money."],
      ["a present — a gift", "🎁"],
      ["a budget", "📊 how much money you can spend"],
      ["delivery", "📦🚚", "Delivery is free!"],
      ["add to cart", "🛒 in an online shop · 🇬🇧 add to basket"],
    ]),
    match("Match the numbers.", [
      ["150", "a hundred and fifty"],
      ["499", "four hundred and ninety-nine"],
      ["720", "seven hundred and twenty"],
      ["1,000", "a thousand"],
      ["$12.50", "twelve fifty"],
    ]),
    gaps("Write the number.", "1. three hundred and five → [305]\n2. six hundred and sixty → [660]\n3. a thousand → [1000/1,000]\n4. two hundred and eighteen → [218]"),
    text("Use the new words. 🗣️", "- Do you pay by card or in cash? 💳\n- Do you get pocket money? What do you buy with it?\n- Where do you find good discounts?"),
    suggested("**Sample answers:**\n- *By card — always.*\n- *Yes — 5,000 tenge a week. I buy snacks.*\n- *Online — on Kaspi and Wildberries.*"),
  ]),

  section("Reading: Online shop", [
    ...listening("Listen and read. 🎧", "Teen Style — online shop\n\nWireless headphones — was $80 → now $60 · SALE −25% · (420 reviews)\n\nOversized hoodie — $35 · 3 colors: black, grey, pink · \n\nPhone case with glitter — was $15 → now $10 · SALE · \n\nBackpack — $45 · only 2 left! · \n\nFree delivery for orders over $50! Delivery takes 3–5 days."),
    tip("Read the shop page like a real website. Ask: *How much is…? How many… are there? What's on sale?*"),
    quiz(
      "Read the online shop page. Choose.",
      [
        { q: "How much are the headphones now?", options: ["*$60", "$80", "$20"] },
        { q: "How many colors are there for the hoodie?", options: ["*three", "two", "five"] },
        { q: "Delivery is free…", options: ["*for orders over $50", "for every order", "on Monday"] },
        { q: "Which thing is NOT on sale?", options: ["*the hoodie", "the headphones", "the phone case"] },
      ],
      {
        read: [
          "## 🛍️ TeenStyle — online shop",
          "🎧 **Wireless headphones** — was $80 → now **$60** · SALE −25% · ⭐⭐⭐⭐⭐ (420 reviews)",
          "🧥 **Oversized hoodie** — **$35** · 3 colors: black, grey, pink · ⭐⭐⭐⭐",
          "📱 **Phone case with glitter** — was $15 → now **$10** · SALE · ⭐⭐⭐",
          "🎒 **Backpack** — **$45** · only 2 left! · ⭐⭐⭐⭐⭐",
          "📦 **Free delivery for orders over $50!** Delivery takes 3–5 days.",
        ].join("\n\n"),
      },
    ),
    text("Talk to your teacher.", "- You have $100. What do you buy? 🛒\n- Is it a good price for headphones? Is $35 for a hoodie expensive?\n- Do you read reviews before you buy? ⭐"),
    suggested("**Sample answers:**\n- *Headphones and a hoodie.* 🛒\n- *Yes, it's a good price. No, $35 isn't expensive.*\n- *Yes, I do. Always.* ⭐"),
  ]),

  section("Grammar: How much? How many?", [
    table("how-much"),
    choose(
      "Choose.",
      "1. How [*many/much/lot] hoodies are there?\n2. How [*much/many/lot] money do you have?\n3. How much [*is/are/am] the backpack?\n4. How much [is/*are/am] these sneakers?\n5. I have [*a lot of/a lot/much] friends.",
    ),
    drag(
      "Complete.",
      "1. How [much] is this cap? — It's $20.\n2. How [many] apples do we need? — Five.\n3. How much [are] the headphones? — $60.\n4. She has a [lot] of shoes! 👟👠",
      ["many of", "is", "lots"],
    ),
    order("Make questions.", ["How much is this T-shirt?", "How many presents do you have?", "How much milk do we need?"]),
  ]),

  section("Listening: A birthday present", [
    ...listening(
      "Listen. Leo and Mia buy a birthday present for their mom online.",
      "**Leo:** Mom's birthday is on Friday! What can we buy? 🎁\n\n**Mia:** How much money do we have?\n\n**Leo:** I have 30 dollars. And you?\n\n**Mia:** I have 25. So our budget is 55 dollars.\n\n**Leo:** Look, a nice bag! How much is it?\n\n**Mia:** It's 70 dollars. That's too expensive. 😕\n\n**Leo:** What about flowers and a book? The book is 18 dollars.\n\n**Mia:** And flowers are 25. That's 43 dollars. Great! And with the rest we can buy a cake! 🎂\n\n**Leo:** How many candles do we need?\n\n**Mia:** Ha-ha, don't ask! 😄",
    ),
    quiz("Listen and choose.", [
      { q: "How much money does Leo have?", options: ["*$30", "$25", "$55"] },
      { q: "How much is the bag?", options: ["*$70", "$43", "$18"] },
      { q: "What do they buy?", options: ["*flowers, a book and a cake", "a bag", "a phone"] },
    ]),
    text("Talk about the listening.", "- How much money do Leo and Mia have? Why don't they buy the bag?\n- What do they buy?\n- What's a good present for your mom? 🎁"),
    suggested("**Answers:**\n- *55 dollars. The bag is 70 dollars — it's too expensive.*\n- *A book, flowers and a cake.*\n- *Flowers and chocolate. / A nice scarf. / A dinner at a restaurant.*"),
  ]),

  section("Let's talk: Money talk", [
    text(
      "Role-play: in a shop 🛍️",
      "**Student A — a shop assistant:** *Can I help you? It's… dollars. It's on sale!*\n\n**Student B — a customer:** *How much is this…? How much are these…? Can I pay by card?*\n\nUse things in your room as “products” and invent prices! Then change roles.",
    ),
    suggested("**Your lines (the shop assistant):** *Hello! Can I help you? — This pen is 2 dollars. These headphones are 40 dollars. — They're on sale today! — Yes, you can pay by card. — Here you are. Thank you!*\n\n**Sample student lines (the customer):** *How much is this lamp? How much are these sneakers? That's expensive! Can I pay by card? I'll take it, please.*\n\n**Then change roles.**"),
    text(
      "Talk to your teacher.",
      "- Do you get pocket money? What do you spend it on? 👛\n- What do teenagers spend a lot of money on? 🛍️\n- What's the best present for a friend? Is an expensive present always the best? 🎁\n- Online shopping or shops — what's better?",
    ),
    suggested("**Sample answers:**\n- *Yes, I do. I spend it on food and games.* 👛\n- *Clothes, games and food delivery.*\n- *A good book or a nice photo. No, an expensive present isn't always the best.* 🎁\n- *Online — it's easy. / Shops — I like walking.*"),
  ]),

  section("Wrap-up", [
    quiz("Quick quiz. Choose.", [
      { q: "How ___ is it?", options: ["*much", "many", "lot"] },
      { q: "350 =", options: ["*three hundred and fifty", "thirty-five", "three thousand fifty"] },
      { q: "lower prices =", options: ["*a sale", "a budget", "delivery"] },
    ]),
    box("Word of the day: haul", "Remember **haul** from module 2? 🛍️ = a video about things you buy.\n\n*My back-to-school haul: $50, five things!* Today you can say the prices too!"),
    text("Look back ✅", "What can you do now? Say 😀 (easy), 🙂 (OK) or 😕 (not yet):\n\n- say big numbers and prices: *$350, 1,000 tenge*\n- ask *How much is it? How many…?*\n- talk about shopping, pocket money and presents 🎁\n\nWhich new word from today do you want to use this week? 🗣️"),
  ]),

  homework(
    [
      gaps("Write the numbers in words.", "1. 200 → two [hundred]\n2. 1,000 → a [thousand]\n3. 115 → a hundred and [fifteen]"),
      choose("Choose.", "1. How [*many/much/lot] books do you have?\n2. How [*much/many/lot] sugar is there?\n3. How much [*are/is/am] the sneakers?"),
    ],
    "Homework: Vocabulary and grammar",
  ),
  homework(
    [
      video("Watch: How much and how many when you shop.", "MdFAcHeHNHM"),
      write("You have $100 in the TeenStyle shop. What do you buy? How much is it all together?", 20),
    ],
    "Homework: Video and practice",
  ),
  homework(
    [
      write("Write about money and you: Do you get pocket money? What do you buy? Do you save? What's on your wish list and how much is it? (40+ words)", 40, {
        read: "*Example:* I get 5,000 tenge a week. I spend some money on snacks and the bus. I save the rest for new headphones — they're 30,000 tenge! I don't buy a lot of clothes online, because delivery is expensive. My wish list: headphones, a game and a cap.",
      }),
      record("Record your answer: Describe the best present you have. How much is it, do you think? 🎁", 60),
    ],
    "Homework: Writing and speaking",
  ),
]);
