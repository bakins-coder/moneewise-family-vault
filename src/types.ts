export type ScreenType = 
  | 'home' 
  | 'jars' 
  | 'shell' 
  | 'decision' 
  | 'learn' 
  | 'parent' 
  | 'impact' 
  | 'moneepedia' 
  | 'ledger' 
  | 'daily'
  | 'tutoring' 
  | 'marketplace' 
  | 'loyalty' 
  | 'bank' 
  | 'csr'
  | 'leaderboard';

export interface TutoringBooking {
  id: string;
  type: 'live_tutoring' | 'followup_call' | 'group_masterclass';
  subject: string;
  tutorName: string;
  tutorRole: string;
  tutorAvatar: string;
  date: string;
  timeSlot: string;
  status: 'Confirmed' | 'Pending Approval' | 'Completed';
  notes?: string;
  isPaidTier: boolean;
  meetingLink?: string;
  reminderSent?: boolean;
}

export interface CsrSubmission {
  id: string;
  title: string;
  category: 'Environment & Cleanup' | 'Food Drive & Hunger' | 'Education & Book Donation' | 'Elderly Support' | 'Animal Welfare';
  hoursSpent: number;
  description: string;
  photoUrl: string;
  shellPointsEarned: number;
  status: 'Verified & Awarded' | 'Pending Parent Review';
  dateSubmitted: string;
  impactMetrics: string;
  badgeAwardedTitle?: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  sellerName: string;
  sellerAge: number;
  type: 'ware' | 'service';
  category: 'Crafts & Art' | 'Lemonade & Bakes' | 'Virtual Assistant' | 'Graphic Design' | 'Tutoring' | 'Pet & Yard';
  price: number;
  imageUrl: string;
  description: string;
  parentApproved: boolean;
  ajapasWorldSafeguarded: boolean;
  rating: number;
  salesCount: number;
  deliveryTimeDays: number;
}

export interface BankAccountItem {
  id: string;
  bankName: string;
  accountName: string;
  accountType: 'Youth Savings' | 'Family Checking' | 'Prepaid Debit Card' | 'Kids Vault';
  last4: string;
  logoUrl: string;
  isParticipating: boolean;
  verified: boolean;
  availableBalance: number;
}

export interface BankTransferRecord {
  id: string;
  date: string;
  amount: number;
  fromJar: string;
  toBankName: string;
  toAccountLast4: string;
  status: 'Completed' | 'Pending Parent Approval';
  referenceNumber: string;
  purposeNote: string;
}

export interface LoyaltyRewardItem {
  id: string;
  merchantName: string;
  category: 'Supermarkets' | 'Eateries & Dining' | 'Movie Houses' | 'Gaming & Toys' | 'Bookstores & Learning';
  title: string;
  pointsCost: number;
  dollarValue: number;
  logoUrl: string;
  description: string;
  voucherCode?: string;
  terms: string;
  badgeBg: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  country: string;
  currency: string;
  favoriteThings: string[];
  favoriteGoal: string;
  learningStyle: 'visual' | 'interactive' | 'storytelling' | 'quizzes';
  avatarUrl: string;
  familyId: string;
  familyName: string;
  familyRole: 'Child' | 'Sibling' | 'Parent';
}

export interface FamilyGroup {
  id: string;
  name: string;
  code: string;
  parentName: string;
  members: {
    id: string;
    name: string;
    age: number;
    role: 'Parent' | 'Child' | 'Sibling';
    avatarUrl: string;
    totalSaved: number;
    level: number;
  }[];
  sharedFamilyJarAmount: number;
  sharedGoalTitle: string;
}

export interface JarBalance {
  id: 'shell' | 'spend' | 'invest' | 'give' | 'emergency';
  name: string;
  character: string; // e.g. "Savva The Saver"
  percentage: number;
  amount: number;
  color: string;
  iconName: string;
  description: string;
  rules: string;
}

export interface GoalItem {
  id: string;
  title: string;
  targetCost: number;
  currentAmount: number;
  deadline?: string;
  category: 'short-term' | 'mid-term' | 'long-term';
  icon: string;
  completed: boolean;
  notes?: string;
  coverImage?: string;
  // Enhanced Patience Card (Want Card) attributes
  isNeedOrWant?: 'Need' | 'Want';
  termType?: 'short-term' | 'medium-term' | 'long-term';
  milestoneLabel?: string; // e.g. "MILESTONE 2 (Medium Term)"
  monthlyDepositRequired?: number;
  weeklyDepositRequired?: number;
  expectedPurchaseDate?: string; // e.g. "October 20th"
  savingMonthsCount?: number;
  inBankAmount?: number; // Monies periodically moved from Shell to Bank for safe-keeping & interest
  inShellCashAmount?: number;
  decisionText?: string;
  priorityParallel?: 'primary' | 'secondary' | 'parallel';
}

export interface ChoreItem {
  id: string;
  title: string;
  allowance: number;
  daysCompleted: { [key: string]: boolean }; // Mon-Sat
  isGreenMission?: boolean;
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'earning' | 'spending';
  category?: string; // 'Chore', 'Gift', 'Need', 'Want', 'Jar Allocation'
  needOrWant?: 'Need' | 'Want';
  paymentMethod?: 'Cash Paper' | 'Coins' | 'Digital Card';
  worthItRating?: 'great' | 'okay' | 'regret'; // Emojis
  approvedByParent?: boolean;
}

export interface BudgetItem {
  id: string;
  title: string;
  category: 'Jar Allocation' | 'Planned Need' | 'Planned Want' | 'Savings Goal';
  jobDescription: string; // "What errand or job this money has to do"
  plannedAmount: number;
  actualAmountSpent: number;
}

export interface MoneyPlanCard {
  id: string;
  monthOrTitle: string;
  totalPlannedIncome: number;
  items: BudgetItem[];
  notes?: string;
}

export interface LmsLesson {
  id: string;
  title: string;
  duration: string;
  videoOrAnimationUrl: string;
  coverImage: string;
  summary: string;
  keyTakeaways: string[];
  quizzes: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  completed: boolean;
  score?: number;
}

export interface LmsCourseModule {
  id: string;
  levelNumber: number;
  title: string;
  subtitle: string;
  description: string;
  themeColor: string;
  icon: string;
  bgGradient: string;
  requiredScoreToPass: number;
  lessons: LmsLesson[];
  unlocked: boolean;
  completed: boolean;
  badgeTitle: string;
}

export interface Episode {
  id: number;
  title: string;
  theme: string;
  description: string;
  videoUrl?: string;
  unlocked: boolean;
  completed: boolean;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  keyTakeaway: string;
}

export interface MoneepediaTerm {
  id: string;
  term: string;
  kidDefinition: string;
  youthDefinition: string;
  category: 'Savings & Jars' | 'Investing & Growth' | 'Banking & Cards' | 'Crypto & Tech' | 'Budget & Chores' | 'Taxes & Economy';
  imageUrl: string;
  realWorldExample: string;
  ajapaTip: string;
  explainerDiagram?: {
    type: 'jar-flow' | 'compound-growth' | 'need-vs-want' | 'inflation-balloon' | 'investing-tree';
    title: string;
    steps: { stepNumber: number; title: string; desc: string }[];
  };
}

export interface Badge {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  category?: 'level' | 'assignment' | 'milestone';
  levelNumber?: number;
  certificateTitle?: string;
  certificateSkills?: string[];
}

export interface RewardCoupon {
  id: string;
  title: string;
  costCoins: number;
  description: string;
  type: 'movie' | 'game' | 'outdoor' | 'dessert' | 'custom';
  redeemed: boolean;
  redeemedDate?: string;
}

export interface ParentGrowthBadge {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string; // 'Trophy' | 'Owl' | 'Handshake' | 'Star' | 'CheckCircle' | 'Shield' | 'Building'
  category: 'Modeling' | 'Consistency' | 'Coaching' | 'Generosity';
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  unlockedDate?: string;
  ajapaWisdom: string;
}

export interface ParentQuestionnaire {
  completed: boolean;
  childAge: number;
  currentUnderstanding: 'beginner' | 'intermediate' | 'advanced';
  monthlyAllowanceChoice: 'chore-commission' | 'fixed-allowance' | 'hybrid';
  primaryGoal: string;
  biggestMoneyChallenge: string;
  enableAjapaVoice?: boolean;
}

export interface CommunityStory {
  id: string;
  authorName: string;
  role: 'Child' | 'Parent';
  avatar: string;
  title: string;
  content: string;
  imageUrl?: string;
  category: 'Business Project' | 'Chore Milestone' | 'Giving Back' | 'Goal Reached';
  likes: number;
  date: string;
  badgeAwarded?: string;
}

export interface DailyHabitStreak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // 'YYYY-MM-DD'
  historyDates: string[]; // List of completed dates
  todayCompleted: boolean;
  streakLevel: number; // 1 to 5
  totalCheckIns: number;
  coinsEarnedFromStreaks: number;
  activitiesToday: {
    appOpened: boolean;
    choreLogged: boolean;
    jarsReviewed: boolean;
    riddleAnswered: boolean;
  };
}

