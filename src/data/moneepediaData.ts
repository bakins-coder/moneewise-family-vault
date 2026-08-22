import { MoneepediaTerm } from '../types';

export const MONEEPEDIA_TERMS: MoneepediaTerm[] = [
  {
    id: 'jars-system',
    term: 'The 5 Jars System',
    kidDefinition: 'Dividing your allowance into 5 special jars so you always have money to spend, save, invest, help others, and handle unexpected surprises!',
    youthDefinition: 'A foundational budgeting framework allocating 45% to Savings Shell, 25% to Daily Spending, 15% to Investing, 10% to Giving Back, and 5% to Emergency Reserves.',
    category: 'Savings & Jars',
    imageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'If you earn $10 for doing chores, $4.50 goes to your Patience Shell jar, $2.50 to your Spend jar, $1.50 to Invest, $1.00 to Give, and $0.50 to Emergency!',
    ajapaTip: 'Filling your 45% Savings Shell first protects you from impulse purchases! 🐢',
    explainerDiagram: {
      type: 'jar-flow',
      title: 'How The 5 Jars Flow Works',
      steps: [
        { stepNumber: 1, title: 'Income Earned', desc: 'You receive commission from chores or gifts.' },
        { stepNumber: 2, title: '45% Patience Shell', desc: 'Locked away for long-term dream goals.' },
        { stepNumber: 3, title: '25% Spend Jar', desc: 'Available for immediate small fun buys.' },
        { stepNumber: 4, title: '15% Invest & 10% Give', desc: 'Grow wealth & help community causes.' },
        { stepNumber: 5, title: '5% Emergency', desc: 'Safety net for sudden broken items.' }
      ]
    }
  },
  {
    id: 'compound-interest',
    term: 'Compound Interest & Growth',
    kidDefinition: 'When your money makes little baby coins, and then those baby coins grow up and make even MORE baby coins automatically over time!',
    youthDefinition: 'Interest calculated on the initial principal plus all accumulated interest from previous periods. Exponential growth that turns modest savings into significant wealth.',
    category: 'Investing & Growth',
    imageUrl: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'If you invest $100 at 10% interest, you get $110 in year 1. In year 2, you earn 10% on $110, giving you $121 without doing extra work!',
    ajapaTip: 'Time is the secret fertilizer for compound growth! The earlier you start, the bigger your money tree grows. 🌳',
    explainerDiagram: {
      type: 'compound-growth',
      title: 'The Compound Growth Snowball Effect',
      steps: [
        { stepNumber: 1, title: 'Year 1: Tiny Snowball', desc: 'You plant $100 in your investment jar.' },
        { stepNumber: 2, title: 'Year 5: Growing Sphere', desc: 'Your $100 earns interest on top of interest.' },
        { stepNumber: 3, title: 'Year 10: Giant Avalanche', desc: 'Earnings exceed your original deposit!' }
      ]
    }
  },
  {
    id: 'need-vs-want',
    term: 'Needs vs. Wants',
    kidDefinition: 'A NEED is something you MUST have to survive like food, water, and shelter. A WANT is something extra fun like a new video game or ice cream.',
    youthDefinition: 'Essential non-negotiable living expenses versus discretionary items. Prioritizing needs safeguards financial stability before allocating fun spending.',
    category: 'Budget & Chores',
    imageUrl: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'Fresh apples for lunch is a Need. A third pair of glowing sneakers is a Want.',
    ajapaTip: 'When eyeing a Want, pause for 24 hours! If you still want it tomorrow, check your Spend Jar. ⚖️',
    explainerDiagram: {
      type: 'need-vs-want',
      title: 'The Need vs Want Balance Scale',
      steps: [
        { stepNumber: 1, title: 'Identify Item', desc: 'Ask: "Will I be safe and healthy without this?"' },
        { stepNumber: 2, title: 'If YES = WANT', desc: 'Pay using your 25% Spend Jar only.' },
        { stepNumber: 3, title: 'If NO = NEED', desc: 'Essential survival item to cover first.' }
      ]
    }
  },
  {
    id: 'inflation',
    term: 'Inflation',
    kidDefinition: 'Like a invisible ghost making things cost slightly more money every year, so $1 buys a whole apple today, but only 3/4 of an apple later!',
    youthDefinition: 'The gradual increase in prices and fall in the purchasing power of money over time. Investing beats inflation by earning returns higher than inflation rates.',
    category: 'Taxes & Economy',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'A comic book that cost $2.00 five years ago might cost $2.50 today because paper, ink, and transport costs went up.',
    ajapaTip: 'Keeping money under your mattress loses power to inflation. Putting money in your Invest Jar beats inflation! 🎈',
    explainerDiagram: {
      type: 'inflation-balloon',
      title: 'How Inflation Blows Up Prices',
      steps: [
        { stepNumber: 1, title: 'Today: Normal Balloon', desc: '$5 buys a full pizza slice.' },
        { stepNumber: 2, title: 'Inflation Expands', desc: 'Cost of flour, energy, and cheese rises.' },
        { stepNumber: 3, title: 'Future: Expanded Balloon', desc: '$5 buys 3/4 slice. Invest to stay ahead!' }
      ]
    }
  },
  {
    id: 'debit-vs-credit',
    term: 'Debit Cards vs. Credit Cards',
    kidDefinition: 'A Debit Card uses YOUR own money straight out of your bank jar. A Credit Card is BORROWED money from the bank that you must pay back later!',
    youthDefinition: 'Debit directly deducts funds from your checking balance. Credit provides a revolving line of credit that incurs high interest if not paid in full monthly.',
    category: 'Banking & Cards',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'Swiping a debit card at the store immediately takes $15 from your bank account. A credit card sends you a bill for $15 at the end of the month.',
    ajapaTip: 'Credit cards are not free money! Always treat credit like real cash and pay it off immediately. 💳',
    explainerDiagram: {
      type: 'jar-flow',
      title: 'Debit Card vs Credit Card Flow',
      steps: [
        { stepNumber: 1, title: 'Debit Card', desc: 'Direct tap → Money leaves your bank account instantly.' },
        { stepNumber: 2, title: 'Credit Card', desc: 'Bank pays store → Bank bills you at month end.' },
        { stepNumber: 3, title: 'Late Payment Penalty', desc: 'If unpaid, bank charges extra interest fees!' }
      ]
    }
  },
  {
    id: 'crypto-blockchain',
    term: 'Blockchain & Digital Currency',
    kidDefinition: 'A digital ledger or notebook shared by thousands of computers that keeps record of digital coins so nobody can cheat or erase them!',
    youthDefinition: 'A decentralized, distributed public ledger technology that securely records transactions across a network without needing a central bank authority.',
    category: 'Crypto & Tech',
    imageUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'Like a digital game notebook where every player agrees on how many coins each player earned.',
    ajapaTip: 'Crypto can go up and down very fast! Never invest money you cannot afford to wait on. 🪙'
  },
  {
    id: 'entrepreneurship',
    term: 'Entrepreneurship & Businesses',
    kidDefinition: 'Starting your own mini-business to solve a problem for people—like a lemonade stand, pet sitting, or building crafts—and earning profit!',
    youthDefinition: 'The process of designing, launching, and running a new business venture. Involves identifying market needs, taking calculated risks, and creating value.',
    category: 'Budget & Chores',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    realWorldExample: 'Creating homemade greeting cards for neighbors or setting up an eco-friendly lawn watering service in your neighborhood.',
    ajapaTip: 'The best businesses solve a real problem for others! 🚀'
  }
];
