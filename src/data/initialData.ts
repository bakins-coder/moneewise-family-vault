import { JarBalance, GoalItem, ChoreItem, Badge, RewardCoupon, LedgerEntry, CommunityStory, MoneyPlanCard, DailyHabitStreak } from '../types';

export const INITIAL_JARS: JarBalance[] = [
  {
    id: 'shell',
    name: 'Savings Patience Shell',
    character: 'Savva The Saver',
    percentage: 45,
    amount: 67.50,
    color: '#D6001C', // Red brand primary
    iconName: 'Shell',
    description: 'Goal-based sinking fund. Colors in your tortoise shell plates step by step.',
    rules: 'Hold 45% of every coin earned until goals are completed.'
  },
  {
    id: 'spend',
    name: 'Smart Spend Jar',
    character: 'Spenda The Smart Spender',
    percentage: 20,
    amount: 30.00,
    color: '#EAB308', // Warm Yellow
    iconName: 'ShoppingBag',
    description: 'For everyday immediate expenses and small wants.',
    rules: 'Always ask the 3 Questions before spending from this jar.'
  },
  {
    id: 'invest',
    name: 'Growth Investment Jar',
    character: 'Investo The Investor',
    percentage: 20,
    amount: 30.00,
    color: '#16A34A', // Green
    iconName: 'TrendingUp',
    description: 'Simulated growth jar that earns weekly interest bonuses.',
    rules: 'Generates +1% to +5% simulated weekly compound growth.'
  },
  {
    id: 'give',
    name: 'Community Giving Jar',
    character: 'Givva The Giver',
    percentage: 10,
    amount: 15.00,
    color: '#EC4899', // Pink / Heart
    iconName: 'HeartHandshake',
    description: 'For donations, gifts, helping friends, or community causes.',
    rules: 'Unlocks Impact Points and Generosity Badges!'
  },
  {
    id: 'emergency',
    name: 'Emergency Shield Jar',
    character: 'Earnie & Shield',
    percentage: 5,
    amount: 7.50,
    color: '#2563EB', // Blue protection
    iconName: 'ShieldCheck',
    description: 'Reserved buffer wallet for unexpected repairs or accidents.',
    rules: 'Requires parent approval to spend. Keeps your main goals protected.'
  }
];

export const INITIAL_GOALS: GoalItem[] = [
  {
    id: 'goal-camera',
    title: 'The Explorer Camera',
    targetCost: 600,
    currentAmount: 250,
    category: 'mid-term',
    termType: 'medium-term',
    milestoneLabel: 'MILESTONE 2 (Medium Term)',
    isNeedOrWant: 'Want',
    expectedPurchaseDate: 'October 20th',
    monthlyDepositRequired: 100,
    weeklyDepositRequired: 25,
    savingMonthsCount: 6,
    inBankAmount: 150,
    inShellCashAmount: 100,
    decisionText: 'To save 100 Coins every month and purchase on October 20th',
    icon: 'Camera',
    completed: false,
    notes: 'For outdoor nature photos, family trips, and science field guides!',
    coverImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    priorityParallel: 'primary'
  },
  {
    id: 'goal-1',
    title: 'Speed Bicycle & Helmet',
    targetCost: 200,
    currentAmount: 130,
    category: 'mid-term',
    termType: 'medium-term',
    milestoneLabel: 'MILESTONE 2 (Medium Term)',
    isNeedOrWant: 'Want',
    expectedPurchaseDate: 'November 15th',
    monthlyDepositRequired: 40,
    weeklyDepositRequired: 10,
    savingMonthsCount: 5,
    inBankAmount: 90,
    inShellCashAmount: 40,
    decisionText: 'To save 40 Coins every month and purchase on November 15th',
    icon: 'Bike',
    completed: false,
    notes: 'Saving $10 every week from chore earnings and patience shell match',
    coverImage: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80',
    priorityParallel: 'parallel'
  },
  {
    id: 'goal-robotics',
    title: 'Pro STEM Robotics Kit',
    targetCost: 350,
    currentAmount: 140,
    category: 'long-term',
    termType: 'long-term',
    milestoneLabel: 'MILESTONE 3 (Long Term)',
    isNeedOrWant: 'Want',
    expectedPurchaseDate: 'December 25th',
    monthlyDepositRequired: 50,
    weeklyDepositRequired: 12.5,
    savingMonthsCount: 7,
    inBankAmount: 100,
    inShellCashAmount: 40,
    decisionText: 'To save 50 Coins every month and purchase on December 25th',
    icon: 'Cpu',
    completed: false,
    notes: 'For coding sensor robots and building automated solar crawlers!',
    coverImage: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80',
    priorityParallel: 'parallel'
  },
  {
    id: 'goal-3',
    title: 'Adventure Book & Art Set',
    targetCost: 30,
    currentAmount: 30,
    category: 'short-term',
    termType: 'short-term',
    milestoneLabel: 'MILESTONE 1 (Short Term)',
    isNeedOrWant: 'Want',
    expectedPurchaseDate: 'Purchased!',
    monthlyDepositRequired: 30,
    weeklyDepositRequired: 7.5,
    savingMonthsCount: 1,
    inBankAmount: 0,
    inShellCashAmount: 30,
    decisionText: 'Bought directly from Savings Jar after 2 weeks of chores',
    icon: 'BookOpen',
    completed: true,
    notes: 'Completed last month! Read all 5 books and drew comic strips!',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    priorityParallel: 'primary'
  }
];

export const INITIAL_CHORES: ChoreItem[] = [
  {
    id: 'chore-1',
    title: 'Make My Bed Daily',
    allowance: 2.00,
    daysCompleted: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false },
    isGreenMission: false
  },
  {
    id: 'chore-2',
    title: 'Water Family Houseplants',
    allowance: 2.00,
    daysCompleted: { Mon: true, Tue: true, Wed: false, Thu: true, Fri: false, Sat: false },
    isGreenMission: false
  },
  {
    id: 'chore-3',
    title: 'Sweep Kitchen Floor Neat & Tidy',
    allowance: 3.00,
    daysCompleted: { Mon: false, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false },
    isGreenMission: false
  },
  {
    id: 'chore-4',
    title: '🌟 Green Bonus: Help Someone Without Being Asked',
    allowance: 1.50,
    daysCompleted: { Mon: true, Tue: false, Wed: true, Thu: false, Fri: true, Sat: true },
    isGreenMission: true
  }
];

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'log-1',
    date: '2026-07-20',
    description: 'Tidied room & organized desk',
    amount: 5.00,
    type: 'earning',
    category: 'Chore',
    paymentMethod: 'Cash Paper',
    approvedByParent: true
  },
  {
    id: 'log-2',
    date: '2026-07-21',
    description: 'Watered houseplants',
    amount: 3.00,
    type: 'earning',
    category: 'Chore',
    paymentMethod: 'Coins',
    approvedByParent: true
  },
  {
    id: 'log-3',
    date: '2026-07-22',
    description: 'Ice cream cone',
    amount: 4.00,
    type: 'spending',
    category: 'Want',
    needOrWant: 'Want',
    paymentMethod: 'Coins',
    worthItRating: 'okay',
    approvedByParent: true
  },
  {
    id: 'log-4',
    date: '2026-07-24',
    description: 'School notebook',
    amount: 6.00,
    type: 'spending',
    category: 'Need',
    needOrWant: 'Need',
    paymentMethod: 'Cash Paper',
    worthItRating: 'great',
    approvedByParent: true
  },
  {
    id: 'log-5',
    date: '2026-07-25',
    description: 'Grandma Birthday Gift Coin',
    amount: 5.00,
    type: 'earning',
    category: 'Gift',
    paymentMethod: 'Coins',
    approvedByParent: true
  }
];

export const INITIAL_BUDGET_PLAN: MoneyPlanCard = {
  id: 'plan-july',
  monthOrTitle: 'July Monthly Money Plan',
  totalPlannedIncome: 50.00,
  notes: 'Every coin has a job! 45% goes directly to Savings Shell, 20% Spend, 20% Invest, 10% Give, 5% Emergency.',
  items: [
    {
      id: 'b-1',
      title: 'Savings Patience Shell (45%)',
      category: 'Jar Allocation',
      jobDescription: 'Job: Lock $22.50 for Speed Bicycle goal',
      plannedAmount: 22.50,
      actualAmountSpent: 22.50
    },
    {
      id: 'b-2',
      title: 'Smart Spend Jar (20%)',
      category: 'Jar Allocation',
      jobDescription: 'Job: Everyday fun snacks & small crafts',
      plannedAmount: 10.00,
      actualAmountSpent: 10.00
    },
    {
      id: 'b-3',
      title: 'Growth Investment Jar (20%)',
      category: 'Jar Allocation',
      jobDescription: 'Job: Compound interest growth in simulated stocks',
      plannedAmount: 10.00,
      actualAmountSpent: 10.00
    },
    {
      id: 'b-4',
      title: 'Community Giving Jar (10%)',
      category: 'Jar Allocation',
      jobDescription: 'Job: Animal Shelter donation fund',
      plannedAmount: 5.00,
      actualAmountSpent: 5.00
    },
    {
      id: 'b-5',
      title: 'Emergency Shield Jar (5%)',
      category: 'Jar Allocation',
      jobDescription: 'Job: Repair broken school pencil case',
      plannedAmount: 2.50,
      actualAmountSpent: 0.00
    },
    {
      id: 'b-6',
      title: 'School Art Sketchbook & Supplies',
      category: 'Planned Need',
      jobDescription: 'Job: Required notebook for art class',
      plannedAmount: 6.00,
      actualAmountSpent: 6.00
    },
    {
      id: 'b-7',
      title: 'Weekend Ice Cream Treat',
      category: 'Planned Want',
      jobDescription: 'Job: Fun Saturday afternoon snack',
      plannedAmount: 4.00,
      actualAmountSpent: 4.00
    }
  ]
};

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'level-1-wisdom',
    title: 'Level 1: Ajapa Wisdom Badge',
    subtitle: 'Foundations of Financial Discipline',
    description: 'Complete Level 1 Episodes (1–4): 5-Jar Split & Needs vs Wants Rule!',
    icon: 'GraduationCap',
    unlocked: false,
    category: 'level',
    levelNumber: 1,
    certificateTitle: 'Level 1: Foundations of Financial Discipline',
    certificateSkills: [
      '45% Savings Shell Allocation Formula',
      '24-Hour Need vs Want Pause Rule',
      'The 3 Self-Control Questions Before Buying',
      'Active Commission vs Passive Entitlement'
    ]
  },
  {
    id: 'level-2-wisdom',
    title: 'Level 2: Ajapa Wisdom Badge',
    subtitle: 'Risk, Growth & Generosity',
    description: 'Complete Level 2 Episodes (5–8): Emergency Shield, Investment Tree & Giving!',
    icon: 'Sparkles',
    unlocked: false,
    category: 'level',
    levelNumber: 2,
    certificateTitle: 'Level 2: Risk, Growth & Generosity Mastery',
    certificateSkills: [
      '5% Emergency Shield Buffer Protection',
      'Compound Growth & Weekly Interest Bonuses',
      '10% Generosity & Community Impact',
      'Sinking Fund Step-by-Step Goal Planning'
    ]
  },
  {
    id: 'level-3-wisdom',
    title: 'Level 3: Ajapa Wisdom Badge',
    subtitle: 'Master Explorer Financial Sovereignty',
    description: 'Complete Level 3 Episodes (9–12): Ledger Mystery, Micro-Business & Sovereignty!',
    icon: 'Crown',
    unlocked: false,
    category: 'level',
    levelNumber: 3,
    certificateTitle: 'Level 3: Master Explorer Financial Sovereignty',
    certificateSkills: [
      'Worth-It Ledger & Transaction Auditing',
      'Youth Entrepreneurship & Micro-Businesses',
      'Parent Matching & Streak Interest Rewards',
      'Certified 52-Week Money Mastery'
    ]
  },
  {
    id: 'badge-chore',
    title: 'Chore Champion',
    subtitle: 'Helper Assignment',
    description: 'Complete household chores and earn weekly commission!',
    icon: 'CheckCircle',
    unlocked: true,
    unlockedDate: '2026-07-15',
    category: 'assignment'
  },
  {
    id: 'badge-green',
    title: 'Kind Helper',
    subtitle: 'Green Mission Challenge',
    description: 'Complete Green Bonus Missions by helping family without being asked!',
    icon: 'Heart',
    unlocked: true,
    unlockedDate: '2026-07-21',
    category: 'assignment'
  },
  {
    id: 'badge-decision',
    title: 'Needs vs Wants Master',
    subtitle: 'Decision Reflection',
    description: 'Apply the 24-Hour Wait Rule and ask the 3 questions before spending!',
    icon: 'Scale',
    unlocked: true,
    unlockedDate: '2026-07-23',
    category: 'assignment'
  },
  {
    id: 'badge-ledger',
    title: 'Ledger Sleuth',
    subtitle: 'Tracking Assignment',
    description: 'Record earnings and spending in your MoneeWise Ledger!',
    icon: 'FileText',
    unlocked: true,
    unlockedDate: '2026-07-24',
    category: 'assignment'
  },
  {
    id: 'badge-goal',
    title: 'Goal Conqueror',
    subtitle: 'Savings Challenge',
    description: 'Reach 100% savings on a goal in your Patience Savings Shell!',
    icon: 'Target',
    unlocked: true,
    unlockedDate: '2026-07-25',
    category: 'assignment'
  },
  {
    id: 'badge-story',
    title: 'Community Storyteller',
    subtitle: 'Impact Challenge',
    description: 'Share a story of savings or micro-business in Impact Stories!',
    icon: 'Camera',
    unlocked: false,
    category: 'assignment'
  },
  {
    id: 'badge-family',
    title: 'Family Partner',
    subtitle: 'Co-pilot Review',
    description: 'Complete parent coach reviews and earn 5-star family ratings!',
    icon: 'Users',
    unlocked: false,
    category: 'assignment'
  }
];

export const INITIAL_COUPONS: RewardCoupon[] = [
  {
    id: 'coupon-1',
    title: '🍿 Movie Night Pick',
    costCoins: 10,
    description: 'Child picks the Friday family movie and snacks of choice!',
    type: 'movie',
    redeemed: false
  },
  {
    id: 'coupon-2',
    title: '🎲 Board Game Night Pick',
    costCoins: 15,
    description: 'Choose the weekly cooperative family games night agenda!',
    type: 'game',
    redeemed: false
  },
  {
    id: 'coupon-3',
    title: '🎨 Custom Quest Ticket',
    costCoins: 20,
    description: 'Pick a special reward (playground trip, extra play time, custom snack)!',
    type: 'custom',
    redeemed: false
  },
  {
    id: 'coupon-4',
    title: '🏕️ Expedition Day Out',
    costCoins: 30,
    description: 'Choose the weekend family outdoor activity or park adventure!',
    type: 'outdoor',
    redeemed: false
  },
  {
    id: 'coupon-5',
    title: '🍨 Double Dessert Ticket',
    costCoins: 10,
    description: 'Trade for an extra scoop of ice cream or Sunday dessert treat!',
    type: 'dessert',
    redeemed: false
  }
];

export const INITIAL_STORIES: CommunityStory[] = [
  {
    id: 'story-1',
    authorName: 'Leo (Age 9)',
    role: 'Child',
    avatar: '🐢',
    title: 'I bought my first adventure book with my Savings Shell!',
    content: 'I saved 45% of my chore money for 3 weeks in my Patience Shell. Today my dad helped me order the book set! I felt super proud because I paid with my own hard-earned money!',
    category: 'Goal Reached',
    likes: 12,
    date: '2 days ago',
    badgeAwarded: 'Super Saver'
  },
  {
    id: 'story-2',
    authorName: 'Sarah M. (Parent)',
    role: 'Parent',
    avatar: '👩',
    title: 'How the 24-Hour Wait Rule changed our shopping trips',
    content: 'My 8-year-old daughter wanted a toy at the store yesterday. Instead of arguing, we used the MoneeWise 3 questions. She waited 24 hours, and today she decided to keep her coins in her Savings Shell instead!',
    category: 'Chore Milestone',
    likes: 19,
    date: '3 days ago',
    badgeAwarded: 'Needs vs Wants Master'
  },
  {
    id: 'story-3',
    authorName: 'Maya & Kai (Siblings)',
    role: 'Child',
    avatar: '🌟',
    title: 'Neighborhood Lemonade & Craft Stand!',
    content: 'We earned $24 selling handmade bookmark crafts. We split it into our 5 MoneeWise Jars! Put $2.40 into Giving for the local animal shelter!',
    category: 'Business Project',
    likes: 28,
    date: '5 days ago',
    badgeAwarded: 'Kind Helper'
  }
];

// Helper to compute recent 7 days dates
const getRecentDates = (): string[] => {
  const dates: string[] = [];
  const now = new Date();
  for (let i = 4; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

export const INITIAL_DAILY_STREAK: DailyHabitStreak = {
  currentStreak: 5,
  longestStreak: 8,
  lastActiveDate: new Date().toISOString().split('T')[0],
  historyDates: getRecentDates(),
  todayCompleted: true,
  streakLevel: 2, // Level 2 (Blaze Flame)
  totalCheckIns: 14,
  coinsEarnedFromStreaks: 45,
  activitiesToday: {
    appOpened: true,
    choreLogged: true,
    jarsReviewed: true,
    riddleAnswered: false
  }
};

