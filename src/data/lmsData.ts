import { LmsCourseModule } from '../types';

export const LMS_COURSE_MODULES: LmsCourseModule[] = [
  {
    id: 'module-1',
    levelNumber: 1,
    title: 'Level 1: Money Foundations',
    subtitle: 'Understanding Value, Coins & Chores',
    description: 'Learn where money comes from, how work creates value, and why we trade coins for goods and services.',
    themeColor: '#E11D48',
    icon: 'Coins',
    bgGradient: 'from-rose-600 to-red-600',
    requiredScoreToPass: 80,
    unlocked: true,
    completed: false,
    badgeTitle: 'Money Foundation Scout 🪙',
    lessons: [
      {
        id: 'm1-l1',
        title: 'Where Does Money Come From?',
        duration: '4 mins',
        videoOrAnimationUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
        coverImage: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
        summary: 'Long ago, people bartered items like cows and grain! Later, metal coins and paper bills were invented as a universal exchange tool for work.',
        keyTakeaways: [
          'Money is earned through effort, skill, and providing value.',
          'Paper bills and digital coins are representations of value.',
          'Smart money habits start by respecting every single cent earned.'
        ],
        quizzes: [
          {
            id: 'q1',
            question: 'How did people trade before paper money and coins existed?',
            options: ['Bartering items like fruits and tools', 'Using credit cards', 'Sending emails', 'Asking robots'],
            correctIndex: 0,
            explanation: 'Correct! People bartered goods directly before universal coins and notes were minted.'
          },
          {
            id: 'q2',
            question: 'What is the primary way money is created in daily life?',
            options: ['It grows on back garden trees', 'By providing valuable work, skills, or services', 'By clicking buttons endlessly', 'By wishing for it'],
            correctIndex: 1,
            explanation: 'Spot on! Money is received as payment for work, commissions, and providing solutions.'
          }
        ],
        completed: true,
        score: 100
      },
      {
        id: 'm1-l2',
        title: 'Earning Your First Commission',
        duration: '5 mins',
        videoOrAnimationUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
        coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
        summary: 'Completing home chores like organizing books or recycling builds responsibility and earns allowance commission.',
        keyTakeaways: [
          'Chore commissions teach work ethic and pride.',
          'Consistency creates steady earnings for your jars.',
          'Green missions like recycling help the planet while earning money!'
        ],
        quizzes: [
          {
            id: 'q3',
            question: 'Why do parents reward kids with chore commissions?',
            options: ['To teach real-world responsibility and effort', 'To make room messier', 'To play loud music', 'To avoid talking'],
            correctIndex: 0,
            explanation: 'Exactly! Commission rewards teach real-life earning and responsibility.'
          }
        ],
        completed: false
      }
    ]
  },
  {
    id: 'module-2',
    levelNumber: 2,
    title: 'Level 2: The 5 Jars System',
    subtitle: 'Allocating Funds & 45% Patience Shell',
    description: 'Master the golden rule of wealth allocation: 45% Savings Shell, 20% Spend, 20% Invest, 10% Give, 5% Emergency.',
    themeColor: '#D97706',
    icon: 'Wallet',
    bgGradient: 'from-amber-600 to-yellow-600',
    requiredScoreToPass: 80,
    unlocked: true,
    completed: false,
    badgeTitle: 'Master Jar Allocator 🏺',
    lessons: [
      {
        id: 'm2-l1',
        title: 'The 45% Patience Shield Rule',
        duration: '6 mins',
        videoOrAnimationUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80',
        coverImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
        summary: 'Putting 45% into your Patience Shell builds indestructible financial habits and protects your big future goals.',
        keyTakeaways: [
          '45% goes into your locked Patience Shell for medium and long-term goals.',
          'Patience shield plates protect you from impulse spending.',
          'Delayed gratification unlocks bigger, better rewards later.'
        ],
        quizzes: [
          {
            id: 'q4',
            question: 'What percentage of every earnings goes into the Patience Shell / Savings Jar?',
            options: ['45%', '5%', '100%', '0%'],
            correctIndex: 0,
            explanation: 'Great job! 45% is dedicated to your medium and long-term Savings & Patience Shell.'
          },
          {
            id: 'q5',
            question: 'What is the main rule for the 20% Spend Jar?',
            options: ['Create a pre-planned budget list with costs, giving priority to Needs before Wants', 'Spend all of it randomly on the first day', 'Give it all away immediately', 'Lock it away for 50 years'],
            correctIndex: 0,
            explanation: 'Correct! The 20% Spend Jar uses pre-planned budgeting where every dollar has a job, prioritizing Needs first.'
          }
        ],
        completed: false
      }
    ]
  },
  {
    id: 'module-3',
    levelNumber: 3,
    title: 'Level 3: Needs vs. Wants Evaluator',
    subtitle: 'Smart Spending & Impulse Protection',
    description: 'Train your brain to distinguish survival needs from temporary wants, using Ajapa’s 24-hour pause technique.',
    themeColor: '#059669',
    icon: 'Scale',
    bgGradient: 'from-emerald-600 to-teal-600',
    requiredScoreToPass: 80,
    unlocked: false,
    completed: false,
    badgeTitle: 'Decision Engine Guardian ⚖️',
    lessons: [
      {
        id: 'm3-l1',
        title: 'The 24-Hour Pause Rule for Wants',
        duration: '5 mins',
        videoOrAnimationUrl: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1200&q=80',
        coverImage: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80',
        summary: 'Waiting 24 hours before buying a Want tests if you truly desire the item or if it is just a passing impulse.',
        keyTakeaways: [
          'Needs = Food, shelter, warm clothes, education.',
          'Wants = Extra toys, gaming skins, designer sneakers.',
          'Pausing for 24 hours saves money for what matters most.'
        ],
        quizzes: [
          {
            id: 'q6',
            question: 'Which of the following is a clear NEED?',
            options: ['Fresh water and healthy food', 'In-game skin upgrade', 'Third pair of sunglasses', 'Candy bar'],
            correctIndex: 0,
            explanation: 'Spot on! Fresh water and healthy food are non-negotiable needs.'
          }
        ],
        completed: false
      }
    ]
  },
  {
    id: 'module-4',
    levelNumber: 4,
    title: 'Level 4: Compound Interest & Investing',
    subtitle: 'Growing Money Trees over Time',
    description: 'Discover how interest compounds over time and how investing $1 today can turn into $10 without working extra hours.',
    themeColor: '#7C3AED',
    icon: 'TrendingUp',
    bgGradient: 'from-purple-600 to-indigo-600',
    requiredScoreToPass: 80,
    unlocked: false,
    completed: false,
    badgeTitle: 'Wealth Compounder 📈',
    lessons: [
      {
        id: 'm4-l1',
        title: 'How Money Trees Multiply',
        duration: '7 mins',
        videoOrAnimationUrl: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?auto=format&fit=crop&w=1200&q=80',
        coverImage: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?auto=format&fit=crop&w=800&q=80',
        summary: 'Investing places your money in productive assets like businesses or index funds that generate continuous growth.',
        keyTakeaways: [
          'Compound interest is interest earned on top of previous interest.',
          'Starting at age 10 gives you a massive 40-year headstart!',
          'Diversifying your 15% Invest Jar protects your wealth.'
        ],
        quizzes: [
          {
            id: 'q7',
            question: 'Why is starting to invest at a young age so powerful?',
            options: ['It gives compound interest many years to multiply exponentially', 'Because bank vaults are bigger', 'Because older people cannot invest', 'It is not powerful'],
            correctIndex: 0,
            explanation: 'Bingo! More time equals exponential compounding returns.'
          }
        ],
        completed: false
      }
    ]
  },
  {
    id: 'module-5',
    levelNumber: 5,
    title: 'Level 5: Money Planning & Budgeting',
    subtitle: 'Giving Every Coin a Job Before Spending',
    description: 'Learn how to create a simple Money Plan Card, assign specific jobs to every coin earned, and track earnings vs spending in your Ledger.',
    themeColor: '#2563EB',
    icon: 'BookOpen',
    bgGradient: 'from-blue-600 via-indigo-600 to-purple-600',
    requiredScoreToPass: 80,
    unlocked: true,
    completed: false,
    badgeTitle: 'Master Money Architect 📐',
    lessons: [
      {
        id: 'm5-l1',
        title: 'What is a Budget? (Giving Jobs to Money)',
        duration: '6 mins',
        videoOrAnimationUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
        coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
        summary: 'A budget is not a boring rulebook! It is simply a plan for how money will be used — telling every coin what errand or job it has to do before you spend it!',
        keyTakeaways: [
          'A budget gives your money a purpose before it leaves your hands.',
          'Assign jobs: 45% Savings Shell, 20% Spend, 20% Invest, 10% Give, 5% Emergency.',
          'Checking your Money Planning Card prevents unexpected money leaks.'
        ],
        quizzes: [
          {
            id: 'q8',
            question: 'What is the simplest way to describe a budget to a child or youth?',
            options: [
              'A plan for how money will be used — what errands or jobs your money has to do',
              'A secret code that locks your bank account forever',
              'A tax paid to government',
              'A game played with paper notes'
            ],
            correctIndex: 0,
            explanation: 'Exactly right! A budget is a proactive plan assigning jobs to your money.'
          },
          {
            id: 'q9',
            question: 'What should you do before you spend any money earned from chores or gifts?',
            options: [
              'Check your Money Plan Card and assign every coin its job',
              'Spend it all on candy immediately',
              'Hide it in a pillowcase and forget about it',
              'Throw it away'
            ],
            correctIndex: 0,
            explanation: 'Spot on! Assigning jobs first ensures you hit your savings goals effortlessly.'
          }
        ],
        completed: false
      }
    ]
  }
];
