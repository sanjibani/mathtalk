export const MOTU_EMOJI = '🍋'

export const scenarios = [
  {
    day: 1,
    title: 'Setting Up Shop',
    subtitle: 'Buy supplies for your lemonade stand!',
    icon: '🏪',
    color: '#FFD93D',
    concepts: ['Addition', 'Multiplication', 'Money'],
    gradeRange: '2-3',
    scene: 'setup',
    conversations: [
      {
        id: 'intro',
        motu: "Hey there, friend! I'm Motu, your lemonade business partner! 🍋 We're going to set up the BEST lemonade stand ever! First, we need to buy supplies. Are you ready?",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['🍋', '🥤', '🧊', '🏪'], label: 'Let\'s set up shop!' },
      },
      {
        id: 'cups',
        motu: "Let's start with cups. A pack of 10 cups costs ₹20. We think we'll get about 30 customers today. How many packs do we need to buy?",
        answer: 3,
        acceptableAnswers: [3, '3', 'three', '3 packs'],
        hints: [
          "Think about it — if each pack has 10 cups, and we need 30 cups total... 🤔",
          "Try dividing: 30 customers ÷ 10 cups per pack = ?",
          "30 ÷ 10 = 3! We need 3 packs of cups!"
        ],
        successMessage: "That's right! 30 ÷ 10 = 3 packs! You're a natural! 🌟",
        recast: "Hmm, let's think about that again. We need 30 cups total, and each pack has 10 cups. How many packs of 10 make 30?",
        concept: 'Division',
        interactionType: 'choice',
        choices: [
          { label: '2 packs', value: '2', visual: '📦📦' },
          { label: '3 packs', value: '3', visual: '📦📦📦' },
          { label: '4 packs', value: '4', visual: '📦📦📦📦' },
          { label: '5 packs', value: '5', visual: '📦📦📦📦📦' },
        ],
        visualProblem: {
          intro: "Let's start with cups! 🥤",
          facts: [
            {
              type: 'visual_equation', label: '1 Pack of Cups',
              count: 10, icon: '🥤', result: '₹20', color: '#4D96FF', showIcons: true,
              details: [
                { text: 'Each pack contains *10 cups*' },
                { text: 'One pack costs *₹20*' },
              ],
            },
            { type: 'info', icon: '👥', label: 'Expected customers', value: '30 people', color: '#FF8C42' },
          ],
          question: 'How many packs do we need to buy?',
          equation: '30 ÷ 10 = ?',
        },
      },
      {
        id: 'total_cups_cost',
        motu: "Perfect! Now, if each pack costs ₹20 and we need 3 packs, how much will we spend on cups?",
        answer: 60,
        acceptableAnswers: [60, '60', '₹60', 'sixty', 'Rs 60', 'Rs.60', 'Rs. 60'],
        hints: [
          "We're buying 3 packs, and each one costs ₹20... 💭",
          "Try: 3 packs × ₹20 per pack = ?",
          "3 × 20 = ₹60! That's our cup budget!"
        ],
        successMessage: "🎉 Exactly! 3 × ₹20 = ₹60! You're great with money!",
        recast: "Almost! We have 3 packs, each costing ₹20. What is 3 times 20?",
        concept: 'Multiplication',
        interactionType: 'number',
        numberConfig: { min: 10, max: 100, step: 10, unit: '₹', icon: '💰' },
        visualProblem: {
          intro: "Time to calculate the cost! 💰",
          facts: [
            {
              type: 'visual_equation', label: 'We need', count: 3, icon: '📦', result: '3 packs', color: '#6BCB77', showIcons: true,
              details: [
                { text: 'We decided to buy *3 packs*' },
                { text: 'That gives us *30 cups* total' },
              ],
            },
            { type: 'info', icon: '🏷️', label: 'Price per pack', value: '₹20', color: '#4D96FF' },
          ],
          question: 'How much will 3 packs cost us?',
          equation: '3 × ₹20 = ?',
        },
      },
      {
        id: 'lemons',
        motu: "Now for the lemons! 🍋 We need 2 lemons for each glass of lemonade. If we're making 30 glasses, how many lemons do we need?",
        answer: 60,
        acceptableAnswers: [60, '60', 'sixty'],
        hints: [
          "Each glass needs 2 lemons, and we're making 30 glasses...",
          "Multiply: 30 glasses × 2 lemons per glass = ?",
          "30 × 2 = 60 lemons! That's a LOT of lemons! 🍋🍋🍋"
        ],
        successMessage: "YES! 30 × 2 = 60 lemons! Our stand is going to smell amazing! 🍋✨",
        recast: "Let me help — if every single glass needs 2 lemons, and we're making 30 glasses... what's 30 × 2?",
        concept: 'Multiplication',
        interactionType: 'slider',
        sliderConfig: { min: 10, max: 100, step: 5, unit: ' lemons', icon: '🍋' },
        visualProblem: {
          intro: "Now the lemons! 🍋",
          facts: [
            {
              type: 'visual_equation', label: 'Each glass needs', count: 2, icon: '🍋', result: '1 glass', color: '#FFB800', showIcons: true,
              details: [
                { text: 'Every glass uses *2 lemons*' },
                { text: 'We are making *30 glasses* today' },
              ],
            },
            { type: 'info', icon: '🥤', label: 'Glasses to make', value: '30 glasses', color: '#4D96FF' },
          ],
          question: 'How many lemons do we need total?',
          equation: '30 × 2 = ?',
        },
      },
      {
        id: 'total_budget',
        motu: "Let's add it all up! Cups cost ₹60, lemons cost ₹90, and sugar costs ₹30. What's our total supply cost?",
        answer: 180,
        acceptableAnswers: [180, '180', '₹180', 'Rs 180', 'one hundred eighty'],
        hints: [
          "Add all three costs together: ₹60 + ₹90 + ₹30 = ? 🧮",
          "Start with 60 + 90 = 150. Now add 30 more!",
          "₹60 + ₹90 + ₹30 = ₹180! That's our total investment!"
        ],
        successMessage: "🌟 ₹60 + ₹90 + ₹30 = ₹180! Great job! We're all set to start our lemonade stand tomorrow!",
        recast: "Let's try again — add up ₹60 for cups, plus ₹90 for lemons, plus ₹30 for sugar. What do you get?",
        concept: 'Addition',
        interactionType: 'drag_add',
        dragItems: [
          { label: 'Cups', value: 60, icon: '🥤', color: '#4D96FF' },
          { label: 'Lemons', value: 90, icon: '🍋', color: '#FFB800' },
          { label: 'Sugar', value: 30, icon: '🧂', color: '#6BCB77' },
        ],
        visualProblem: {
          intro: "Let's add up all our costs! 🧮",
          facts: [
            { type: 'info', icon: '🥤', label: 'Cups cost', value: '₹60', color: '#4D96FF' },
            { type: 'info', icon: '🍋', label: 'Lemons cost', value: '₹90', color: '#FFB800' },
            { type: 'info', icon: '🧂', label: 'Sugar costs', value: '₹30', color: '#6BCB77' },
          ],
          question: "What's our total supply cost?",
          equation: '₹60 + ₹90 + ₹30 = ?',
        },
      },
      {
        id: 'complete',
        motu: "Day 1 is done! 🎊 We spent ₹180 on supplies and we're ready to open tomorrow. You're already thinking like a real business owner! See you on Day 2 when we figure out pricing! 💰",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        interactionType: 'continue',
        visual: { items: ['🎊', '🏪', '🍋', '⭐'], label: 'Shop is ready!' },
      }
    ]
  },
  {
    day: 2,
    title: 'Setting the Price',
    subtitle: 'How much should a glass of lemonade cost?',
    icon: '💰',
    color: '#FF8C42',
    concepts: ['Subtraction', 'Profit/Loss', 'Division'],
    gradeRange: '3-4',
    scene: 'pricing',
    conversations: [
      {
        id: 'intro',
        motu: "Welcome back, business partner! 💰 Today we need to decide how much to charge for each glass. Remember, we spent ₹180 on supplies to make 30 glasses. Let's figure out the right price!",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['💰', '🏷️', '📊'], label: 'Time to set prices!' },
      },
      {
        id: 'cost_per_glass',
        motu: "First, let's figure out how much each glass costs US to make. We spent ₹180 total for 30 glasses. What's the cost per glass?",
        answer: 6,
        acceptableAnswers: [6, '6', '₹6', 'six', 'Rs 6'],
        hints: [
          "Divide the total cost by the number of glasses: ₹180 ÷ 30 = ?",
          "Think of it as sharing ₹180 equally among 30 glasses...",
          "180 ÷ 30 = ₹6 per glass!"
        ],
        successMessage: "Brilliant! ₹180 ÷ 30 = ₹6 per glass. That's our cost price! 📊",
        recast: "Let's try that again. If ₹180 is split equally over 30 glasses, each glass costs ₹180 ÷ 30 = ?",
        concept: 'Division',
        interactionType: 'choice',
        choices: [
          { label: '₹4', value: '4', visual: '💰' },
          { label: '₹6', value: '6', visual: '💰💰' },
          { label: '₹8', value: '8', visual: '💰💰💰' },
          { label: '₹10', value: '10', visual: '💰💰💰💰' },
        ],
        visualProblem: {
          intro: "What does each glass cost us? 🤔",
          facts: [
            { type: 'info', icon: '💸', label: 'Total spent', value: '₹180', color: '#FF6B8A' },
            { type: 'info', icon: '🥤', label: 'Glasses made', value: '30 glasses', color: '#4D96FF' },
          ],
          question: 'What is the cost per glass?',
          equation: '₹180 ÷ 30 = ?',
        },
      },
      {
        id: 'selling_price',
        motu: "If each glass costs us ₹6 to make, and we want to charge ₹10 per glass, how much profit do we make on each glass?",
        answer: 4,
        acceptableAnswers: [4, '4', '₹4', 'four', 'Rs 4'],
        hints: [
          "Profit = Selling Price - Cost Price 🤔",
          "₹10 (what we charge) - ₹6 (what it costs us) = ?",
          "₹10 - ₹6 = ₹4 profit per glass!"
        ],
        successMessage: "🎯 ₹10 - ₹6 = ₹4 profit per glass! Now we're talking business!",
        recast: "Remember: profit is what's left after you subtract the cost. ₹10 - ₹6 = ?",
        concept: 'Subtraction',
        interactionType: 'number',
        numberConfig: { min: 0, max: 10, step: 1, unit: '₹', icon: '📈' },
        visualProblem: {
          intro: "Let's calculate our profit! 📈",
          facts: [
            { type: 'comparison', items: [
              { icon: '🏷️', label: 'We charge', value: '₹10', color: '#6BCB77' },
              { icon: '💸', label: 'It costs us', value: '₹6', color: '#FF6B8A' },
            ]},
          ],
          question: 'How much profit per glass?',
          equation: '₹10 − ₹6 = ?',
        },
      },
      {
        id: 'total_profit',
        motu: "If we sell all 30 glasses at ₹10 each, what's our total profit? (Remember, profit per glass is ₹4)",
        answer: 120,
        acceptableAnswers: [120, '120', '₹120', 'Rs 120', 'one hundred twenty'],
        hints: [
          "Total profit = profit per glass × number of glasses",
          "₹4 per glass × 30 glasses = ?",
          "₹4 × 30 = ₹120 total profit!"
        ],
        successMessage: "💰 ₹4 × 30 = ₹120! That's amazing profit! You're a lemonade tycoon!",
        recast: "We make ₹4 on each glass, and we sell 30 glasses. So total profit = ₹4 × 30 = ?",
        concept: 'Multiplication',
        interactionType: 'slider',
        sliderConfig: { min: 0, max: 200, step: 10, unit: '₹', icon: '💰' },
        visualProblem: {
          intro: "Now the big number! 🤑",
          facts: [
            { type: 'info', icon: '📈', label: 'Profit per glass', value: '₹4', color: '#6BCB77' },
            { type: 'info', icon: '🥤', label: 'Total glasses', value: '30 glasses', color: '#4D96FF' },
          ],
          question: "What's our total profit?",
          equation: '₹4 × 30 = ?',
        },
      },
      {
        id: 'challenge',
        motu: "Here's a tricky one: what if you wanted to make exactly ₹50 profit total from 30 glasses? How much extra (above the ₹6 cost) would you need to charge per glass? You can round to the nearest rupee!",
        answer: 2,
        acceptableAnswers: [2, '2', '₹2', 'two', 'Rs 2', '1.67', '₹1.67'],
        hints: [
          "If you need ₹50 from 30 glasses, how much profit per glass?",
          "₹50 ÷ 30 ≈ ₹1.67, but we round up to ₹2",
          "About ₹2 extra per glass! So you'd charge ₹8!"
        ],
        successMessage: "🌟 ₹50 ÷ 30 ≈ ₹2 per glass! So we'd charge ₹6 + ₹2 = ₹8. Smart pricing!",
        recast: "Think about it: ₹50 total profit ÷ 30 glasses = how much profit per glass?",
        concept: 'Division',
        interactionType: 'choice',
        choices: [
          { label: '₹1', value: '1', visual: '🪙' },
          { label: '₹2', value: '2', visual: '🪙🪙' },
          { label: '₹3', value: '3', visual: '🪙🪙🪙' },
          { label: '₹5', value: '5', visual: '🪙🪙🪙🪙🪙' },
        ],
        visualProblem: {
          intro: "Tricky challenge! 🧠",
          facts: [
            { type: 'info', icon: '🎯', label: 'Target profit', value: '₹50 total', color: '#9B59B6' },
            { type: 'info', icon: '🥤', label: 'Glasses', value: '30 glasses', color: '#4D96FF' },
            { type: 'info', icon: '💸', label: 'Base cost', value: '₹6 per glass', color: '#FF6B8A' },
          ],
          question: 'How much extra per glass for ₹50 profit?',
          equation: '₹50 ÷ 30 ≈ ?',
        },
      },
      {
        id: 'complete',
        motu: "Day 2 complete! 🎊 We've set our price at ₹10 per glass, with a profit of ₹4 each. Tomorrow, your first customers arrive — and they've got a fun challenge for you! See you then! 🍋",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        interactionType: 'continue',
        visual: { items: ['🎊', '💰', '🏷️', '⭐'], label: 'Prices are set!' },
      }
    ]
  },
  {
    day: 3,
    title: 'First Customers!',
    subtitle: '3 friends want to share 2 glasses equally...',
    icon: '👫',
    color: '#6BCB77',
    concepts: ['Fractions', 'Division', 'Fair Sharing'],
    gradeRange: '3-4',
    scene: 'customers',
    conversations: [
      {
        id: 'intro',
        motu: "It's opening day! 🎉 Your first customers are here! Three of your friends — Ananya, Rohan, and Meera — just walked up to the stand!",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['👧', '👦', '👧', '🍋'], label: 'First customers!' },
      },
      {
        id: 'sharing',
        motu: "They only have enough money for 2 glasses between the three of them. They want to share equally. How much lemonade does each friend get?",
        answer: '2/3',
        acceptableAnswers: ['2/3', '⅔', 'two thirds', 'two-thirds', '0.67', '0.66', '0.666'],
        hints: [
          "If 3 friends share 2 glasses equally... each person gets 2 ÷ 3 of a glass 🤔",
          "Think of it as a fraction: 2 glasses ÷ 3 people = 2/3",
          "Each friend gets ⅔ (two-thirds) of a glass!"
        ],
        successMessage: "🎯 2 ÷ 3 = ⅔! Each friend gets two-thirds of a glass. Fair and square!",
        recast: "Think of it this way — 2 glasses split among 3 people. That's 2 divided by 3, or as a fraction: 2/3",
        concept: 'Fractions',
        interactionType: 'choice',
        choices: [
          { label: '1/2 glass', value: '1/2', visual: '🥤½' },
          { label: '2/3 glass', value: '2/3', visual: '🥤⅔' },
          { label: '1 glass', value: '1', visual: '🥤' },
          { label: '3/4 glass', value: '3/4', visual: '🥤¾' },
        ],
        visualProblem: {
          intro: "Time to share fairly! 🤝",
          facts: [
            {
              type: 'visual_equation', label: 'Glasses available', count: 2, icon: '🥤', result: '2 glasses', color: '#4D96FF', showIcons: true,
              details: [
                { text: 'Only *2 glasses* of lemonade left' },
                { text: 'Must be shared *equally* among all' },
              ],
            },
            {
              type: 'visual_equation', label: 'Friends waiting', count: 3, icon: '🧑', result: '3 friends', color: '#FF8C42', showIcons: true,
              details: [
                { text: '*3 friends* are waiting at the stand' },
                { text: 'Everyone must get the *same amount*' },
              ],
            },
          ],
          question: 'How much does each friend get?',
          equation: '2 ÷ 3 = ?',
        },
      },
      {
        id: 'more_customers',
        motu: "Business is booming! 🎉 In the next hour, 12 more customers come! If 4 of them want mango flavor and the rest want regular, how many want regular?",
        answer: 8,
        acceptableAnswers: [8, '8', 'eight'],
        hints: [
          "Total customers = 12. Mango lovers = 4. Regular = ?",
          "12 - 4 = ?",
          "12 - 4 = 8 customers want regular lemonade!"
        ],
        successMessage: "✅ 12 - 4 = 8! Most people love the classic recipe!",
        recast: "Let's try again. Out of 12 customers, 4 want mango. The rest want regular. 12 - 4 = ?",
        concept: 'Subtraction',
        interactionType: 'number',
        numberConfig: { min: 0, max: 12, step: 1, unit: ' customers', icon: '👥' },
        visualProblem: {
          intro: "More customers are here! 🎉",
          facts: [
            { type: 'info', icon: '👥', label: 'Total customers', value: '12 people', color: '#4D96FF' },
            { type: 'info', icon: '🥭', label: 'Want mango', value: '4 people', color: '#FF8C42' },
          ],
          question: 'How many want regular lemonade?',
          equation: '12 − 4 = ?',
        },
      },
      {
        id: 'half_glasses',
        motu: "Some little kids come and only want half a glass each. If 6 kids each want half a glass, how many full glasses of lemonade do you need to pour?",
        answer: 3,
        acceptableAnswers: [3, '3', 'three'],
        hints: [
          "6 kids × half a glass each... 🤔",
          "6 × ½ = ?",
          "6 × ½ = 3 full glasses! Two halves make a whole!"
        ],
        successMessage: "🌟 6 × ½ = 3 glasses! You really get fractions!",
        recast: "If each kid gets half a glass, then every 2 kids use one full glass. 6 kids ÷ 2 = ?",
        concept: 'Fractions',
        interactionType: 'choice',
        choices: [
          { label: '2 glasses', value: '2', visual: '🥤🥤' },
          { label: '3 glasses', value: '3', visual: '🥤🥤🥤' },
          { label: '4 glasses', value: '4', visual: '🥤🥤🥤🥤' },
          { label: '6 glasses', value: '6', visual: '🥤🥤🥤🥤🥤🥤' },
        ],
        visualProblem: {
          intro: "Little kids want half portions! 👶",
          facts: [
            {
              type: 'visual_equation', label: 'Kids waiting', count: 6, icon: '👶', result: '6 kids', color: '#9B59B6', showIcons: true,
              details: [
                { text: '*6 little kids* arrived at the stand' },
                { text: 'Each kid wants only *half a glass* (½)' },
              ],
            },
            { type: 'info', icon: '🥤', label: 'Each kid wants', value: 'Half a glass (½)', color: '#4D96FF' },
          ],
          question: 'How many full glasses do you need?',
          equation: '6 × ½ = ?',
        },
      },
      {
        id: 'earnings',
        motu: "Great first day with customers! You sold 18 glasses at ₹10 each. How much money did you collect?",
        answer: 180,
        acceptableAnswers: [180, '180', '₹180', 'Rs 180'],
        hints: [
          "18 glasses × ₹10 per glass = ?",
          "Think: 18 × 10. You can break it down: 10 × 10 = 100, and 8 × 10 = 80...",
          "18 × ₹10 = ₹180!"
        ],
        successMessage: "💰 18 × ₹10 = ₹180! That's exactly what we spent on supplies — we've broken even!",
        recast: "Multiply the number of glasses by the price: 18 × ₹10 = ?",
        concept: 'Multiplication',
        interactionType: 'slider',
        sliderConfig: { min: 50, max: 300, step: 10, unit: '₹', icon: '💰' },
        visualProblem: {
          intro: "Let's count our earnings! 💰",
          facts: [
            { type: 'info', icon: '🥤', label: 'Glasses sold', value: '18 glasses', color: '#6BCB77' },
            { type: 'info', icon: '🏷️', label: 'Price each', value: '₹10', color: '#FF8C42' },
          ],
          question: 'How much money did we collect?',
          equation: '18 × ₹10 = ?',
        },
      },
      {
        id: 'complete',
        motu: "Day 3 is in the books! 📚 You handled fractions like a pro and earned ₹180! Tomorrow might be tricky though — the weather forecast says rain! ☔ See you then!",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        interactionType: 'continue',
        visual: { items: ['📚', '✅', '☔', '⭐'], label: 'Great first day!' },
      }
    ]
  },
  {
    day: 4,
    title: 'Rainy Day',
    subtitle: 'Only half the customers today... now what?',
    icon: '🌧️',
    color: '#4D96FF',
    concepts: ['Percentages', 'Halving', 'Estimation'],
    gradeRange: '4-5',
    scene: 'rainy',
    conversations: [
      {
        id: 'intro',
        motu: "Oh no, it's raining today! ☔ That means fewer customers. Yesterday we had 18 customers. Today we might get only half. Let's plan carefully!",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['🌧️', '☔', '🍋', '📉'], label: 'Rainy day planning!' },
      },
      {
        id: 'half_customers',
        motu: "If we had 18 customers yesterday and today we get only half, how many customers should we expect?",
        answer: 9,
        acceptableAnswers: [9, '9', 'nine'],
        hints: [
          "Half means dividing by 2. 18 ÷ 2 = ?",
          "Think of splitting 18 into two equal groups...",
          "18 ÷ 2 = 9 customers!"
        ],
        successMessage: "☔ 18 ÷ 2 = 9 customers. Not great, but we'll make the best of it!",
        recast: "Half of 18 means 18 divided by 2. What do you get?",
        concept: 'Halving',
        interactionType: 'choice',
        choices: [
          { label: '6', value: '6', visual: '👤👤👤👤👤👤' },
          { label: '9', value: '9', visual: '👤👤👤👤👤👤👤👤👤' },
          { label: '12', value: '12', visual: '👤×12' },
          { label: '15', value: '15', visual: '👤×15' },
        ],
        visualProblem: {
          intro: "Rain changes everything! ☔",
          facts: [
            { type: 'info', icon: '☀️', label: 'Yesterday', value: '18 customers', color: '#FFB800' },
            { type: 'info', icon: '🌧️', label: 'Today (rainy)', value: 'Only HALF', color: '#4D96FF' },
          ],
          question: 'How many customers today?',
          equation: '18 ÷ 2 = ?',
        },
      },
      {
        id: 'percentage',
        motu: "Let's think about it another way. If we normally get 20 customers and today we get 10, what percentage of our normal customers showed up?",
        answer: 50,
        acceptableAnswers: [50, '50', '50%', 'fifty', 'fifty percent'],
        hints: [
          "Percentage means 'out of 100'. 10 out of 20 is what part?",
          "10 ÷ 20 = 0.5, and to make it a percentage, multiply by 100...",
          "10 ÷ 20 × 100 = 50%! Half is the same as 50%!"
        ],
        successMessage: "🎯 50%! Half and 50% are the same thing! Great connection!",
        recast: "If 10 out of 20 customers come, that's 10/20 = 1/2 = ?%",
        concept: 'Percentages',
        interactionType: 'slider',
        sliderConfig: { min: 0, max: 100, step: 10, unit: '%', icon: '📊' },
        visualProblem: {
          intro: "Let's learn percentages! 📊",
          facts: [
            { type: 'comparison', items: [
              { icon: '☀️', label: 'Normal day', value: '20', color: '#FFB800' },
              { icon: '🌧️', label: 'Rainy day', value: '10', color: '#4D96FF' },
            ]},
          ],
          question: 'What percentage showed up?',
          equation: '10 ÷ 20 × 100 = ?%',
        },
      },
      {
        id: 'less_supplies',
        motu: "Smart thinking: let's use fewer supplies today! If we normally use 60 lemons but expect only 50% of customers, how many lemons should we prepare?",
        answer: 30,
        acceptableAnswers: [30, '30', 'thirty'],
        hints: [
          "50% of 60 means half of 60...",
          "60 ÷ 2 = ?",
          "Half of 60 = 30 lemons!"
        ],
        successMessage: "🍋 30 lemons! Smart planning — no waste!",
        recast: "50% is the same as half. Half of 60 = ?",
        concept: 'Percentages',
        interactionType: 'number',
        numberConfig: { min: 10, max: 60, step: 5, unit: ' lemons', icon: '🍋' },
        visualProblem: {
          intro: "Save supplies, save money! 🧠",
          facts: [
            { type: 'info', icon: '🍋', label: 'Normal lemons', value: '60 lemons', color: '#FFB800' },
            { type: 'info', icon: '📉', label: 'Expected customers', value: '50% of normal', color: '#FF6B8A' },
          ],
          question: 'How many lemons should we prepare?',
          equation: '50% of 60 = ?',
        },
      },
      {
        id: 'rainy_earnings',
        motu: "By the end of the rainy day, we sold 9 glasses at ₹10 each. How much did we earn today?",
        answer: 90,
        acceptableAnswers: [90, '90', '₹90', 'Rs 90', 'ninety'],
        hints: [
          "9 glasses × ₹10 = ?",
          "9 × 10 = ?",
          "9 × 10 = ₹90!"
        ],
        successMessage: "💰 ₹90! Not our best day, but we saved on supplies by planning ahead!",
        recast: "Multiply: 9 glasses × ₹10 per glass = ?",
        concept: 'Multiplication',
        interactionType: 'choice',
        choices: [
          { label: '₹70', value: '70', visual: '💰' },
          { label: '₹80', value: '80', visual: '💰💰' },
          { label: '₹90', value: '90', visual: '💰💰💰' },
          { label: '₹100', value: '100', visual: '💰💰💰💰' },
        ],
        visualProblem: {
          intro: "End of a rainy day! 🌧️",
          facts: [
            { type: 'info', icon: '🥤', label: 'Glasses sold', value: '9 glasses', color: '#4D96FF' },
            { type: 'info', icon: '🏷️', label: 'Price each', value: '₹10', color: '#6BCB77' },
          ],
          question: 'How much did we earn?',
          equation: '9 × ₹10 = ?',
        },
      },
      {
        id: 'complete',
        motu: "Day 4 done! ☔ Rain can't stop us! We earned ₹90 and learned about percentages. Tomorrow, something exciting happens — a BULK ORDER! 📦 See you there!",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        interactionType: 'continue',
        visual: { items: ['☔', '✅', '📦', '⭐'], label: 'Rain can\'t stop us!' },
      }
    ]
  },
  {
    day: 5,
    title: 'Bulk Order!',
    subtitle: 'A teacher wants 25 glasses for a school event!',
    icon: '📦',
    color: '#9B59B6',
    concepts: ['Multiplication', 'Discounts', 'Ratio'],
    gradeRange: '4-5',
    scene: 'bulk',
    conversations: [
      {
        id: 'intro',
        motu: "Amazing news! 🎉 Ms. Sharma, a teacher from the school nearby, wants to order 25 glasses of lemonade for a school sports day! This is our biggest order ever!",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['👩‍🏫', '📦', '🏫', '🎉'], label: 'Big order incoming!' },
      },
      {
        id: 'regular_price',
        motu: "At our regular price of ₹10 per glass, how much would 25 glasses cost Ms. Sharma?",
        answer: 250,
        acceptableAnswers: [250, '250', '₹250', 'Rs 250', 'two hundred fifty'],
        hints: [
          "25 glasses × ₹10 each = ?",
          "25 × 10 = ?",
          "25 × 10 = ₹250!"
        ],
        successMessage: "🧮 25 × ₹10 = ₹250! But since it's a big order, should we offer a discount?",
        recast: "Multiply: 25 glasses × ₹10 per glass = ?",
        concept: 'Multiplication',
        interactionType: 'slider',
        sliderConfig: { min: 100, max: 400, step: 10, unit: '₹', icon: '💰' },
        visualProblem: {
          intro: "Big order from Ms. Sharma! 👩‍🏫",
          facts: [
            {
              type: 'visual_equation', label: 'Order size', count: 25, icon: '🥤', result: '25 glasses', color: '#9B59B6', showIcons: false,
              details: [
                { text: 'Ms. Sharma ordered *25 glasses* at once' },
                { text: 'It\'s for a *school sports day* event' },
                { text: 'Regular price is *₹10 per glass*' },
              ],
            },
            { type: 'info', icon: '🏷️', label: 'Regular price', value: '₹10 per glass', color: '#FF8C42' },
          ],
          question: "What's the total at regular price?",
          equation: '25 × ₹10 = ?',
        },
      },
      {
        id: 'discount',
        motu: "Let's offer a 20% discount for this bulk order! If the total is ₹250, how much is 20% of ₹250?",
        answer: 50,
        acceptableAnswers: [50, '50', '₹50', 'Rs 50', 'fifty'],
        hints: [
          "20% means 20 out of 100. So 20% of ₹250... 🤔",
          "Think: 10% of 250 = 25. So 20% = 25 × 2 = ?",
          "20% of ₹250 = ₹50!"
        ],
        successMessage: "✨ ₹50 discount! Great business move — a small discount for a big loyal customer!",
        recast: "20% is one-fifth. ₹250 ÷ 5 = ? Or think: 10% of 250 is 25, so 20% is double that.",
        concept: 'Percentages',
        interactionType: 'choice',
        choices: [
          { label: '₹25', value: '25', visual: '🏷️' },
          { label: '₹50', value: '50', visual: '🏷️🏷️' },
          { label: '₹75', value: '75', visual: '🏷️🏷️🏷️' },
          { label: '₹100', value: '100', visual: '🏷️🏷️🏷️🏷️' },
        ],
        visualProblem: {
          intro: "Let's offer a bulk discount! 🏷️",
          facts: [
            { type: 'info', icon: '💰', label: 'Regular total', value: '₹250', color: '#FF8C42' },
            { type: 'info', icon: '🏷️', label: 'Discount offered', value: '20% OFF', color: '#6BCB77' },
          ],
          question: 'How much is the discount?',
          equation: '20% of ₹250 = ?',
        },
      },
      {
        id: 'final_price',
        motu: "So if we take ₹50 off the ₹250 total, what's the final price for Ms. Sharma's order?",
        answer: 200,
        acceptableAnswers: [200, '200', '₹200', 'Rs 200', 'two hundred'],
        hints: [
          "₹250 - ₹50 = ?",
          "Take the discount away from the total...",
          "₹250 - ₹50 = ₹200!"
        ],
        successMessage: "💰 ₹200! That's a fair deal for everyone!",
        recast: "Original price minus discount: ₹250 - ₹50 = ?",
        concept: 'Subtraction',
        interactionType: 'number',
        numberConfig: { min: 100, max: 300, step: 10, unit: '₹', icon: '🧾' },
        visualProblem: {
          intro: "Apply the discount! ✂️",
          facts: [
            { type: 'comparison', items: [
              { icon: '💰', label: 'Original price', value: '₹250', color: '#FF8C42' },
              { icon: '✂️', label: 'Discount', value: '−₹50', color: '#6BCB77' },
            ]},
          ],
          question: "What's the final price?",
          equation: '₹250 − ₹50 = ?',
        },
      },
      {
        id: 'per_glass_discount',
        motu: "Now each glass only costs ₹200 ÷ 25. How much is Ms. Sharma paying per glass with the discount?",
        answer: 8,
        acceptableAnswers: [8, '8', '₹8', 'Rs 8', 'eight'],
        hints: [
          "₹200 total ÷ 25 glasses = ?",
          "Think: 200 ÷ 25. How many 25s fit into 200?",
          "200 ÷ 25 = ₹8 per glass!"
        ],
        successMessage: "🎯 ₹8 per glass instead of ₹10! She saves ₹2 per glass, and we get a huge order. Win-win!",
        recast: "Divide the total by the number of glasses: ₹200 ÷ 25 = ?",
        concept: 'Division',
        interactionType: 'choice',
        choices: [
          { label: '₹6', value: '6', visual: '🪙🪙🪙🪙🪙🪙' },
          { label: '₹7', value: '7', visual: '🪙🪙🪙🪙🪙🪙🪙' },
          { label: '₹8', value: '8', visual: '🪙🪙🪙🪙🪙🪙🪙🪙' },
          { label: '₹10', value: '10', visual: '🪙×10' },
        ],
        visualProblem: {
          intro: "New price per glass? 🔢",
          facts: [
            { type: 'info', icon: '🧾', label: 'Discounted total', value: '₹200', color: '#6BCB77' },
            { type: 'info', icon: '🥤', label: 'Total glasses', value: '25 glasses', color: '#9B59B6' },
          ],
          question: 'How much per glass now?',
          equation: '₹200 ÷ 25 = ?',
        },
      },
      {
        id: 'complete',
        motu: "Day 5 done! 📦 We handled our first bulk order like pros! We learned about discounts and still made a good profit. But tomorrow... a RIVAL lemonade stand appears! 😱 See you on Day 6!",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        interactionType: 'continue',
        visual: { items: ['📦', '✅', '😱', '⭐'], label: 'Bulk order done!' },
      }
    ]
  },
  {
    day: 6,
    title: 'Competition!',
    subtitle: 'A rival stand opens. What do you do?',
    icon: '⚔️',
    color: '#FF6B8A',
    concepts: ['Comparison', 'Strategy', 'Data Reading'],
    gradeRange: '5-6',
    scene: 'competition',
    conversations: [
      {
        id: 'intro',
        motu: "Uh oh! 😱 Riya from down the street has opened HER own lemonade stand! She's charging ₹8 per glass. Our price is ₹10. Let's think about what to do!",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['😱', '⚔️', '🍋', '🆚'], label: 'Competition time!' },
      },
      {
        id: 'price_difference',
        motu: "First, let's understand the competition. How much cheaper is Riya's lemonade compared to ours?",
        answer: 2,
        acceptableAnswers: [2, '2', '₹2', 'Rs 2', 'two'],
        hints: [
          "Our price - Her price = difference",
          "₹10 - ₹8 = ?",
          "₹10 - ₹8 = ₹2 cheaper!"
        ],
        successMessage: "📊 ₹2 difference! That's 20% cheaper than us. Let's think about strategy!",
        recast: "Compare: ₹10 (our price) - ₹8 (her price) = ?",
        concept: 'Subtraction',
        interactionType: 'choice',
        choices: [
          { label: '₹1', value: '1', visual: '🔻' },
          { label: '₹2', value: '2', visual: '🔻🔻' },
          { label: '₹3', value: '3', visual: '🔻🔻🔻' },
          { label: '₹4', value: '4', visual: '🔻🔻🔻🔻' },
        ],
        visualProblem: {
          intro: "Know your competition! 🔍",
          facts: [
            { type: 'comparison', items: [
              { icon: '🍋', label: 'Our price', value: '₹10', color: '#6BCB77' },
              { icon: '🆚', label: "Riya's price", value: '₹8', color: '#FF6B8A' },
            ]},
          ],
          question: 'How much cheaper is Riya?',
          equation: '₹10 − ₹8 = ?',
        },
      },
      {
        id: 'percentage_cheaper',
        motu: "₹2 less out of our ₹10 price — what percentage cheaper is her lemonade than ours?",
        answer: 20,
        acceptableAnswers: [20, '20', '20%', 'twenty', 'twenty percent'],
        hints: [
          "₹2 out of ₹10... what fraction is that?",
          "2/10 = 1/5 = ?%",
          "2 ÷ 10 × 100 = 20%!"
        ],
        successMessage: "🎯 20%! Her lemonade is 20% cheaper. But is cheaper always better? 🤔",
        recast: "₹2 difference ÷ ₹10 our price × 100 = ?%",
        concept: 'Percentages',
        interactionType: 'choice',
        choices: [
          { label: '10%', value: '10', visual: '📊' },
          { label: '20%', value: '20', visual: '📊📊' },
          { label: '25%', value: '25', visual: '📊📊½' },
          { label: '30%', value: '30', visual: '📊📊📊' },
        ],
        visualProblem: {
          intro: "Percentage difference! 📊",
          facts: [
            { type: 'info', icon: '🔻', label: 'Price difference', value: '₹2 less', color: '#FF6B8A' },
            { type: 'info', icon: '🏷️', label: 'Our price (base)', value: '₹10', color: '#4D96FF' },
          ],
          question: 'What percentage cheaper?',
          equation: '₹2 ÷ ₹10 × 100 = ?%',
        },
      },
      {
        id: 'strategy',
        motu: "Here are yesterday's sales:\n📊 Your stand: 15 glasses\n📊 Riya's stand: 20 glasses\nShe sold more! But let's compare money. What's YOUR total revenue? (15 glasses × ₹10)",
        answer: 150,
        acceptableAnswers: [150, '150', '₹150', 'Rs 150'],
        hints: [
          "Your sales: 15 glasses × ₹10 = ?",
          "15 × 10 = ?",
          "15 × 10 = ₹150!"
        ],
        successMessage: "💰 ₹150! And Riya made 20 × ₹8 = ₹160. She only made ₹10 more despite selling 5 MORE glasses!",
        recast: "Multiply your glasses by your price: 15 × ₹10 = ?",
        concept: 'Multiplication',
        interactionType: 'slider',
        sliderConfig: { min: 50, max: 250, step: 10, unit: '₹', icon: '💰' },
        visualProblem: {
          intro: "Let's compare sales! 📊",
          facts: [
            { type: 'comparison', items: [
              { icon: '🍋', label: 'Your sales', value: '15 🥤', color: '#6BCB77' },
              { icon: '🆚', label: "Riya's sales", value: '20 🥤', color: '#FF6B8A' },
            ]},
            { type: 'info', icon: '🏷️', label: 'Your price', value: '₹10 per glass', color: '#4D96FF' },
          ],
          question: "What's YOUR total revenue?",
          equation: '15 × ₹10 = ?',
        },
      },
      {
        id: 'profit_compare',
        motu: "Your revenue is ₹150, and Riya's is ₹160. But your cost per glass is ₹6. If Riya's cost is also ₹6, what's YOUR profit? (Revenue ₹150 minus Cost for 15 glasses)",
        answer: 60,
        acceptableAnswers: [60, '60', '₹60', 'Rs 60', 'sixty'],
        hints: [
          "Your cost = 15 glasses × ₹6 = ₹90. Profit = ₹150 - ₹90 = ?",
          "Revenue - Total Cost = Profit. ₹150 - ₹90 = ?",
          "₹150 - ₹90 = ₹60 profit!"
        ],
        successMessage: "🌟 ₹60 profit! Riya's profit: ₹160 - (20 × ₹6) = ₹160 - ₹120 = ₹40. You made MORE profit with FEWER sales! Quality over quantity wins!",
        recast: "Your cost for 15 glasses = 15 × ₹6 = ₹90. Revenue ₹150 - Cost ₹90 = ?",
        concept: 'Profit/Loss',
        interactionType: 'number',
        numberConfig: { min: 0, max: 150, step: 5, unit: '₹', icon: '📈' },
        visualProblem: {
          intro: "Who actually made more profit? 🤔",
          facts: [
            { type: 'info', icon: '💰', label: 'Your revenue', value: '₹150', color: '#6BCB77' },
            { type: 'info', icon: '💸', label: 'Cost per glass', value: '₹6', color: '#FF6B8A' },
            { type: 'info', icon: '🥤', label: 'Glasses you sold', value: '15 glasses', color: '#4D96FF' },
          ],
          question: "What's YOUR profit?",
          equation: '₹150 − (15 × ₹6) = ?',
        },
      },
      {
        id: 'complete',
        motu: "Day 6 was intense! ⚔️ You learned that selling cheaper doesn't always mean more profit. Tomorrow is the FINAL DAY — the BIG COUNT! Let's see how our whole week went! 🏆",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        interactionType: 'continue',
        visual: { items: ['⚔️', '✅', '🏆', '⭐'], label: 'Smart strategy!' },
      }
    ]
  },
  {
    day: 7,
    title: 'The Big Count!',
    subtitle: 'Let\'s count up the whole week!',
    icon: '🏆',
    color: '#FFD93D',
    concepts: ['Addition', 'Subtraction', 'Review'],
    gradeRange: '3-5',
    scene: 'final',
    conversations: [
      {
        id: 'intro',
        motu: "It's the FINAL DAY! 🏆 Time for the BIG COUNT! Let's add up everything from the whole week and see how our lemonade business did!",
        expectation: 'greeting',
        hints: [],
        acceptAny: true,
        interactionType: 'continue',
        visual: { items: ['🏆', '📊', '🍋', '🎉'], label: 'The Grand Finale!' },
      },
      {
        id: 'total_glasses',
        motu: "Here are our daily sales:\n🗓️ Day 3: 18 glasses\n🗓️ Day 4: 9 glasses\n🗓️ Day 5: 25 glasses\n🗓️ Day 6: 15 glasses\nWhat's the total?",
        answer: 67,
        acceptableAnswers: [67, '67', 'sixty seven', 'sixty-seven'],
        hints: [
          "Add them up: 18 + 9 + 25 + 15 = ?",
          "Start with 18 + 9 = 27. Then 27 + 25 = 52. Then 52 + 15 = ?",
          "18 + 9 + 25 + 15 = 67 glasses total!"
        ],
        successMessage: "🎉 67 glasses! That's amazing for one week!",
        recast: "Let's add step by step: 18 + 9 = 27, then 27 + 25 = 52, then 52 + 15 = ?",
        concept: 'Addition',
        interactionType: 'drag_add',
        dragItems: [
          { label: 'Day 3', value: 18, icon: '👫', color: '#6BCB77' },
          { label: 'Day 4', value: 9, icon: '🌧️', color: '#4D96FF' },
          { label: 'Day 5', value: 25, icon: '📦', color: '#9B59B6' },
          { label: 'Day 6', value: 15, icon: '⚔️', color: '#FF6B8A' },
        ],
        visualProblem: {
          intro: "Let's total up the week! 📊",
          facts: [
            { type: 'info', icon: '👫', label: 'Day 3', value: '18 glasses', color: '#6BCB77' },
            { type: 'info', icon: '🌧️', label: 'Day 4', value: '9 glasses', color: '#4D96FF' },
            { type: 'info', icon: '📦', label: 'Day 5', value: '25 glasses', color: '#9B59B6' },
            { type: 'info', icon: '⚔️', label: 'Day 6', value: '15 glasses', color: '#FF6B8A' },
          ],
          question: 'What is the TOTAL glasses sold?',
          equation: '18 + 9 + 25 + 15 = ?',
        },
      },
      {
        id: 'regular_revenue',
        motu: "Now let's calculate revenue! We sold 42 regular glasses at ₹10 each. What's the total from regular sales?",
        answer: 420,
        acceptableAnswers: [420, '420', '₹420', 'Rs 420'],
        hints: [
          "42 × ₹10 = ?",
          "42 × 10 is like 42 with a zero at the end...",
          "42 × 10 = ₹420!"
        ],
        successMessage: "💰 ₹420 from regular sales!",
        recast: "42 glasses × ₹10 per glass = ?",
        concept: 'Multiplication',
        interactionType: 'slider',
        sliderConfig: { min: 200, max: 600, step: 10, unit: '₹', icon: '💰' },
        visualProblem: {
          intro: "Revenue time! 💰",
          facts: [
            { type: 'info', icon: '🥤', label: 'Regular glasses', value: '42 glasses', color: '#6BCB77' },
            { type: 'info', icon: '🏷️', label: 'Price each', value: '₹10', color: '#FF8C42' },
          ],
          question: "What's the regular sales total?",
          equation: '42 × ₹10 = ?',
        },
      },
      {
        id: 'total_revenue',
        motu: "Regular sales: ₹420. Bulk order: 25 × ₹8 = ₹200. What's our TOTAL revenue for the week?",
        answer: 620,
        acceptableAnswers: [620, '620', '₹620', 'Rs 620'],
        hints: [
          "₹420 + ₹200 = ?",
          "400 + 200 = 600, then add the extra 20...",
          "₹420 + ₹200 = ₹620!"
        ],
        successMessage: "🎊 ₹620 total revenue! But wait — what about our costs?",
        recast: "Add regular and bulk: ₹420 + ₹200 = ?",
        concept: 'Addition',
        interactionType: 'number',
        numberConfig: { min: 400, max: 800, step: 10, unit: '₹', icon: '🧮' },
        visualProblem: {
          intro: "Add both revenue streams! 💵",
          facts: [
            { type: 'comparison', items: [
              { icon: '🥤', label: 'Regular sales', value: '₹420', color: '#6BCB77' },
              { icon: '📦', label: 'Bulk order', value: '₹200', color: '#9B59B6' },
            ]},
          ],
          question: "What's the TOTAL weekly revenue?",
          equation: '₹420 + ₹200 = ?',
        },
      },
      {
        id: 'total_profit',
        motu: "Our total costs for the week were ₹402. Revenue was ₹620. What's our total PROFIT for the week?",
        answer: 218,
        acceptableAnswers: [218, '218', '₹218', 'Rs 218'],
        hints: [
          "Profit = Revenue - Costs = ₹620 - ₹402 = ?",
          "620 - 402: start with 620 - 400 = 220, then subtract 2 more...",
          "₹620 - ₹402 = ₹218 profit!"
        ],
        successMessage: "🏆 ₹218 PROFIT! You ran a successful lemonade business for a whole week! You're a math superstar!",
        recast: "Revenue minus costs: ₹620 - ₹402 = ?",
        concept: 'Subtraction',
        interactionType: 'choice',
        choices: [
          { label: '₹118', value: '118', visual: '💰' },
          { label: '₹218', value: '218', visual: '💰💰' },
          { label: '₹318', value: '318', visual: '💰💰💰' },
          { label: '₹418', value: '418', visual: '💰💰💰💰' },
        ],
        visualProblem: {
          intro: "The moment of truth! 🏆",
          facts: [
            { type: 'comparison', items: [
              { icon: '💰', label: 'Total revenue', value: '₹620', color: '#6BCB77' },
              { icon: '💸', label: 'Total costs', value: '₹402', color: '#FF6B8A' },
            ]},
          ],
          question: "What's our TOTAL PROFIT?",
          equation: '₹620 − ₹402 = ?',
        },
      },
      {
        id: 'complete',
        motu: "🎊🏆🍋 CONGRATULATIONS! You completed the entire Lemonade Stand adventure!\n\n✅ Addition & Subtraction\n✅ Multiplication & Division\n✅ Fractions\n✅ Percentages & Discounts\n✅ Profit & Loss\n✅ Business Strategy\n\nYou didn't just learn math — you USED math to run a real business! 🌟",
        expectation: 'completion',
        hints: [],
        acceptAny: true,
        isEnding: true,
        isFinalEnding: true,
        interactionType: 'continue',
        visual: { items: ['🎊', '🏆', '🍋', '🌟'], label: 'You did it!' },
      }
    ]
  }
]

export function getScenario(day) {
  return scenarios.find(s => s.day === day)
}

export function getConversation(day, conversationId) {
  const scenario = getScenario(day)
  if (!scenario) return null
  return scenario.conversations.find(c => c.id === conversationId)
}

export function getNextConversation(day, currentId) {
  const scenario = getScenario(day)
  if (!scenario) return null
  const idx = scenario.conversations.findIndex(c => c.id === currentId)
  if (idx === -1 || idx >= scenario.conversations.length - 1) return null
  return scenario.conversations[idx + 1]
}
