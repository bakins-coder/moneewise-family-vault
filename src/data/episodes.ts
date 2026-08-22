import { Episode } from '../types';

export const INITIAL_EPISODES: Episode[] = [
  {
    id: 1,
    title: "Episode 1: The Shell is Not Just Storage",
    theme: "Understanding Savings as Progress",
    description: "Ajapsi reveals that a tortoise shell is not a passive box—it is an active progress tracker and shield for your financial future!",
    unlocked: true,
    completed: true,
    keyTakeaway: "Saving money builds your shield piece by piece, turning small coins into long-term wealth.",
    quiz: {
      question: "What is the primary function of the Savings Shell in MoneeWise?",
      options: [
        "A hidden box you never open",
        "A visual progress tracker and protection shield for your goals",
        "A bank account for paying bills",
        "A place to put old toys"
      ],
      correctIndex: 1,
      explanation: "The Savings Shell tracks your progress segment by segment (45% of earnings) to reach meaningful goals!"
    }
  },
  {
    id: 2,
    title: "Episode 2: Earnie & The Commission Concept",
    theme: "Work, Value & Honest Help",
    description: "Meet Earnie! Learn why money comes from effort, value creation, and household help rather than passive entitlement.",
    unlocked: true,
    completed: false,
    keyTakeaway: "Money is earned when you create value and help others with effort.",
    quiz: {
      question: "According to Earnie, how should children earn their allowance?",
      options: [
        "By asking repeatedly",
        "Through weekly household contributions and helpful effort",
        "By waiting until their birthday",
        "By playing video games"
      ],
      correctIndex: 1,
      explanation: "Commission is earned through active effort and helpful household contributions!"
    }
  },
  {
    id: 3,
    title: "Episode 3: The 5-Jar Secret Formula",
    theme: "Money Allocation System",
    description: "Discover the MoneeWise magic split: 45% Savings Shell, 20% Spend, 20% Investment, 10% Giving, 5% Emergency.",
    unlocked: true,
    completed: false,
    keyTakeaway: "Splitting money immediately ensures every dollar has a specific job.",
    quiz: {
      question: "What percentage of earned money goes into the Savings Patience Shell?",
      options: ["10%", "20%", "45%", "100%"],
      correctIndex: 2,
      explanation: "45% goes directly into the Savings Patience Shell to build discipline and reach big goals!"
    }
  },
  {
    id: 4,
    title: "Episode 4: The Needs vs Wants Battle",
    theme: "Spending Self-Control & The 24-Hour Rule",
    description: "Spenda and Savva teach you how to ask the 3 questions before buying anything and master the 24-hour waiting period.",
    unlocked: true,
    completed: false,
    keyTakeaway: "Pausing 24 hours before buying Wants protects your Savings Shell and prevents regret.",
    quiz: {
      question: "Which question should you ask before buying something you want?",
      options: [
        "Is this item shiny?",
        "What do I get now, what do I lose later, and what happens if I wait 24 hours?",
        "Can I buy ten of these?",
        "How fast can I open it?"
      ],
      correctIndex: 1,
      explanation: "Asking those 3 questions helps you decide if it's a true Need or just a passing Want!"
    }
  },
  {
    id: 5,
    title: "Episode 5: The Emergency Shield",
    theme: "Building Safety Buffers",
    description: "How does 5% set aside in the Emergency Jar protect you when unexpected accidents or surprises happen?",
    unlocked: false,
    completed: false,
    keyTakeaway: "The Emergency Jar is a protective shield so surprise expenses don't ruin your main goals.",
    quiz: {
      question: "What is the Emergency Fund Jar used for?",
      options: [
        "Buying candy when you run out",
        "Unplanned repairs, accidents, or urgent unexpected situations",
        "Playing games online",
        "Buying gifts for friends"
      ],
      correctIndex: 1,
      explanation: "It acts as a buffer for unexpected repairs and urgent needs with parent guidance!"
    }
  },
  {
    id: 6,
    title: "Episode 6: Investo & The Magic Tree",
    theme: "Compound Growth & Wealth Building",
    description: "Investo shows how money put into the 20% Investment Jar grows over time like a fruit tree.",
    unlocked: false,
    completed: false,
    keyTakeaway: "Investing multiplies your money through patience and continuous growth.",
    quiz: {
      question: "How does money in the Investment Jar work differently than spending money?",
      options: [
        "It vanishes immediately",
        "It stays the same forever",
        "It works for you over time to generate growth",
        "It can only be used on Mondays"
      ],
      correctIndex: 2,
      explanation: "Invested money works hard to grow extra wealth for your future!"
    }
  },
  {
    id: 7,
    title: "Episode 7: Givva & The Heart of Community",
    theme: "Generosity & Social Impact",
    description: "Givva demonstrates how putting 10% toward Giving builds empathy, supports charities, and creates positive impact.",
    unlocked: false,
    completed: false,
    keyTakeaway: "True wealth is measured by how much positive impact you create in the world.",
    quiz: {
      question: "Why do we allocate 10% to the Giving Jar?",
      options: [
        "To throw coins away",
        "To support community projects, help others, and practice generosity",
        "Because it's required by law",
        "To buy extra snacks"
      ],
      correctIndex: 1,
      explanation: "Giving builds strong character, empathy, and community connections!"
    }
  },
  {
    id: 8,
    title: "Episode 8: The Sinking Fund Strategy",
    theme: "Goal Planning (Plate by Plate)",
    description: "Learn how to break large targets into small step-by-step plate coloring milestones.",
    unlocked: false,
    completed: false,
    keyTakeaway: "Big targets become easy when broken down into small, consistent weekly savings.",
    quiz: {
      question: "How do you reach a $50 bicycle goal without feeling overwhelmed?",
      options: [
        "By giving up immediately",
        "By saving $5 a week across 10 structured steps in your Savings Shell",
        "By borrowing money from friends",
        "By buying lottery tickets"
      ],
      correctIndex: 1,
      explanation: "Breaking targets into equal weekly steps makes every big goal achievable!"
    }
  },
  {
    id: 9,
    title: "Episode 9: The Ledger Mystery",
    theme: "Tracking Every Coin & Worth-It Ratings",
    description: "Ajapsi teaches you how to record earnings and spending, then review if purchases brought true happiness.",
    unlocked: false,
    completed: false,
    keyTakeaway: "Tracking your money gives you full clarity and eliminates impulse spending.",
    quiz: {
      question: "What should you do after buying an item with your Spend money?",
      options: [
        "Forget about it",
        "Record it in your Spending Ledger and grade if it was 'Worth It'",
        "Throw away the receipt",
        "Hide it under the bed"
      ],
      correctIndex: 1,
      explanation: "Reviewing your ledger with Worth-It ratings builds smart spending self-awareness!"
    }
  },
  {
    id: 10,
    title: "Episode 10: Parent Matching & Interest Bonus",
    theme: "Earning Compound Bonuses",
    description: "Discover how consistency triggers parent matching bonuses, supercharging your savings shell growth!",
    unlocked: false,
    completed: false,
    keyTakeaway: "Consistent money habits attract matching rewards from parent coaches.",
    quiz: {
      question: "What happens when you maintain a 4-week savings streak?",
      options: [
        "Your account gets locked",
        "You unlock parent allowance matching bonuses and special reward coupons",
        "Nothing changes",
        "You lose your coins"
      ],
      correctIndex: 1,
      explanation: "Parent matching rewards your consistency and teaches the power of interest bonuses!"
    }
  },
  {
    id: 11,
    title: "Episode 11: The Young Entrepreneur",
    theme: "Creating Value & Micro-Businesses",
    description: "Explore fun ways kids can start micro-businesses, like car washes, baking treats, or art crafts!",
    unlocked: false,
    completed: false,
    keyTakeaway: "You can create new earning opportunities by solving problems for neighbors and family.",
    quiz: {
      question: "What is an entrepreneur?",
      options: [
        "Someone who only buys things",
        "Someone who solves a problem or provides a service to earn money",
        "A type of computer program",
        "A game character"
      ],
      correctIndex: 1,
      explanation: "Entrepreneurs create value by providing services or products people need!"
    }
  },
  {
    id: 12,
    title: "Episode 12: MoneeWise Academy Master Explorer",
    theme: "Financial Sovereignty & Life Mastery",
    description: "Congratulations! You have completed the 52-week MoneeWise journey and earned your official Master Explorer Certificate!",
    unlocked: false,
    completed: false,
    keyTakeaway: "Wealth is a habit, not a number. You are now a certified Money Master!",
    quiz: {
      question: "What is the ultimate lesson of MoneeWise?",
      options: [
        "Money is for hoarding",
        "Wealth is a habit built through consistent effort, allocation, and smart choices",
        "Spending money fast is fun",
        "Money doesn't matter"
      ],
      correctIndex: 1,
      explanation: "Wealth is built step-by-step through positive financial habits and wise discipline!"
    }
  }
];
