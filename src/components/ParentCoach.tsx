import React, { useState } from 'react';
import { Badge, RewardCoupon, ParentQuestionnaire, ParentGrowthBadge } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { ParentHelpAndResources } from './ParentHelpAndResources';
import { EmailNotificationManager } from './EmailNotificationManager';
import confetti from 'canvas-confetti';
import { 
  UserCheck, 
  Award, 
  CheckSquare, 
  Printer, 
  Star, 
  Sparkles, 
  Bot, 
  Ticket, 
  HelpCircle,
  Volume2,
  VolumeX,
  Trophy,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Shield,
  Building,
  Flame,
  PlusCircle,
  X,
  TrendingUp,
  Crown,
  BookOpen,
  Mail
} from 'lucide-react';

interface ParentCoachProps {
  badges: Badge[];
  coupons: RewardCoupon[];
  parentQuestionnaire: ParentQuestionnaire;
  onUpdateQuestionnaire: (q: ParentQuestionnaire) => void;
  onRedeemCoupon: (couponId: string) => void;
  onOpenCertificate?: (badge: Badge) => void;
  childProfile?: any;
  jars?: any[];
  goals?: any[];
  dailyStreak?: any;
  currencySymbol?: string;
  parentEmail?: string;
  parentName?: string;
  onUpdateParentEmail?: (email: string, name: string) => void;
}

const defaultParentBadges: ParentGrowthBadge[] = [
  {
    id: 'pb-1',
    title: 'Consistency Champion',
    subtitle: '3 Consecutive Weeks of Check-Ins',
    description: 'Consistently logged weekly check-ins and evaluated family scorecards 3 weeks in a row without breaking the routine.',
    iconName: 'Trophy',
    category: 'Consistency',
    unlocked: true,
    progress: 3,
    maxProgress: 3,
    unlockedDate: '2026-07-20',
    ajapaWisdom: 'Consistency is the shell that protects financial habits! You lead by showing up every single week.'
  },
  {
    id: 'pb-2',
    title: 'Wise Guide',
    subtitle: 'Patient Financial Coaching',
    description: 'Guided your child through impulse purchase decisions using the 24-Hour Wait Rule without scolding.',
    iconName: 'ShieldCheck',
    category: 'Coaching',
    unlocked: true,
    progress: 5,
    maxProgress: 5,
    unlockedDate: '2026-07-24',
    ajapaWisdom: 'A wise mentor guides with patience, turning every impulse urge into a lifelong money lesson.'
  },
  {
    id: 'pb-3',
    title: 'Match Master',
    subtitle: 'Savings Streak Interest Bonus',
    description: 'Offered 100% or percentage matching bonuses on child savings shell deposits to teach interest compounding.',
    iconName: 'Zap',
    category: 'Generosity',
    unlocked: true,
    progress: 4,
    maxProgress: 4,
    unlockedDate: '2026-07-25',
    ajapaWisdom: 'Matching savings deposits teaches children the magic of interest and compounding growth early!'
  },
  {
    id: 'pb-4',
    title: 'Financial Role Model',
    subtitle: '5-Jar System Practice',
    description: 'Practiced the 5-Jar budget allocation system yourself in family discussions, modeling smart money habits.',
    iconName: 'Star',
    category: 'Modeling',
    unlocked: false,
    progress: 1,
    maxProgress: 2,
    ajapaWisdom: 'Children do what they see, not just what they hear. Modeling smart allocation inspires them every day.'
  },
  {
    id: 'pb-5',
    title: 'Chore & Merit Champion',
    subtitle: '10 Verified Chore Allowances',
    description: 'Reviewed and verified 10 chore allowance ledger entries with encouraging feedback and timely payout.',
    iconName: 'CheckCircle2',
    category: 'Consistency',
    unlocked: true,
    progress: 10,
    maxProgress: 10,
    unlockedDate: '2026-07-22',
    ajapaWisdom: 'Rewarding effort reinforces the crucial link between hard work and monetary earning!'
  },
  {
    id: 'pb-6',
    title: 'Patience Protector',
    subtitle: 'Impulse Delay Champion',
    description: 'Encouraged waiting out impulse buying periods, turning 3 impulse urges into savings shell deposits.',
    iconName: 'Shield',
    category: 'Coaching',
    unlocked: false,
    progress: 2,
    maxProgress: 3,
    ajapaWisdom: 'Delaying gratification is the single greatest predictor of lifelong wealth accumulation!'
  },
  {
    id: 'pb-7',
    title: 'Family Legacy Builder',
    subtitle: 'Shared Goal Catalyst',
    description: 'Created and co-funded a shared family goal (like movie night or outdoor trip) with family contributions.',
    iconName: 'Building',
    category: 'Generosity',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    ajapaWisdom: 'Saving together for a shared dream strengthens family bonds and teaches collective budgeting!'
  }
];

export const ParentCoach: React.FC<ParentCoachProps> = ({
  badges,
  coupons,
  parentQuestionnaire,
  onUpdateQuestionnaire,
  onRedeemCoupon,
  onOpenCertificate,
  childProfile = { name: 'Maya Johnson', age: 10, currency: '$' },
  jars = [],
  goals = [],
  dailyStreak = { currentStreak: 5, longestStreak: 14, lastCheckedDate: '' },
  currencySymbol = '$',
  parentEmail = '',
  parentName = '',
  onUpdateParentEmail = () => {}
}) => {
  const [activeTab, setActiveTab] = useState<'growth' | 'emails' | 'resources' | 'questionnaire' | 'checklist' | 'badges' | 'coupons' | 'certificate'>('growth');

  // Parent Growth Path State
  const [parentLevel, setParentLevel] = useState(3);
  const [parentXp, setParentXp] = useState(850);
  const [parentXpNextLevel, setParentXpNextLevel] = useState(1000);
  const [parentStreakWeeks, setParentStreakWeeks] = useState(4);
  const [parentBadges, setParentBadges] = useState<ParentGrowthBadge[]>(defaultParentBadges);
  const [selectedBadgeFilter, setSelectedBadgeFilter] = useState<'All' | 'Consistency' | 'Coaching' | 'Modeling' | 'Generosity'>('All');
  const [selectedParentBadgeForCertificate, setSelectedParentBadgeForCertificate] = useState<ParentGrowthBadge | null>(null);
  const [isLoggingModelingAction, setIsLoggingModelingAction] = useState(false);
  const [modelingNote, setModelingNote] = useState('');

  // Questionnaire form state
  const [age, setAge] = useState(parentQuestionnaire.childAge || 8);
  const mascotName = getMascotName(age);
  const [understanding, setUnderstanding] = useState(parentQuestionnaire.currentUnderstanding || 'beginner');
  const [allowanceType, setAllowanceType] = useState(parentQuestionnaire.monthlyAllowanceChoice || 'chore-commission');
  const [primaryGoal, setPrimaryGoal] = useState(parentQuestionnaire.primaryGoal || 'Save for a bike and stop impulse spending');
  const [enableVoice, setEnableVoice] = useState(parentQuestionnaire.enableAjapaVoice !== false);
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Weekly Checklist state
  const [checklist, setChecklist] = useState({
    followedSystem: true,
    modeledBehavior: true,
    guidedWithoutControl: true,
    matchedSavingsStreak: true
  });

  // Family Scorecard state
  const [scores, setScores] = useState({
    childSaving: 3,
    childSpending: 2,
    childConsistency: 3,
    parentModeling: 3
  });

  const unlockedParentBadgesCount = parentBadges.filter(b => b.unlocked).length;

  const handleSaveQuestionnaire = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated: ParentQuestionnaire = {
      completed: true,
      childAge: age,
      currentUnderstanding: understanding,
      monthlyAllowanceChoice: allowanceType,
      primaryGoal,
      biggestMoneyChallenge: 'Impulse spending at toy stores',
      enableAjapaVoice: enableVoice
    };
    onUpdateQuestionnaire(updated);
    setLoadingAi(true);

    try {
      const res = await fetch('/api/ajapa/parent-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parentAnswers: updated })
      });
      const data = await res.json();
      setAiInsights(data);
    } catch (err) {
      setAiInsights({
        stage: "Smart Spender",
        keyFocus: "Reinforce the 24-Hour Wait Rule and praise chore effort.",
        tips: [
          "Tie allowance directly to effort rather than passive entitlement.",
          "Match savings deposits by 10-20% as an interest incentive.",
          "Keep physical jars visible at home!"
        ]
      });
    } finally {
      setLoadingAi(false);
    }
  };

  const handleLogModelingAction = () => {
    if (!modelingNote.trim()) return;

    setParentXp(prev => {
      const next = prev + 50;
      if (next >= parentXpNextLevel) {
        setParentLevel(l => l + 1);
        setParentXpNextLevel(nl => nl + 500);
        speakAjapaWisdom(`Congratulations! You reached Parent Coach Level ${parentLevel + 1}! You are a true Financial Role Model!`);
      }
      return next;
    });

    setParentBadges(prev => prev.map(b => {
      if (b.id === 'pb-4' && !b.unlocked) {
        const newProg = b.progress + 1;
        const isUnlocked = newProg >= b.maxProgress;
        if (isUnlocked) {
          speakAjapaWisdom(`Hooray! You unlocked the Financial Role Model Badge! ${mascotName} is super proud of your parental leadership!`);
        }
        return {
          ...b,
          progress: newProg,
          unlocked: isUnlocked,
          unlockedDate: isUnlocked ? new Date().toISOString().split('T')[0] : b.unlockedDate
        };
      }
      return b;
    }));

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setIsLoggingModelingAction(false);
    setModelingNote('');
  };

  const handleCompleteWeeklyChecklist = () => {
    setParentStreakWeeks(prev => prev + 1);
    setParentXp(prev => prev + 100);

    setParentBadges(prev => prev.map(b => {
      if (b.id === 'pb-6' && !b.unlocked) {
        const newProg = b.progress + 1;
        const isUnlocked = newProg >= b.maxProgress;
        if (isUnlocked) {
          speakAjapaWisdom(`Incredible! You unlocked the Patience Protector Badge! Thank you for guiding with patience!`);
        }
        return {
          ...b,
          progress: newProg,
          unlocked: isUnlocked,
          unlockedDate: isUnlocked ? new Date().toISOString().split('T')[0] : b.unlockedDate
        };
      }
      return b;
    }));

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    speakAjapaWisdom(`Awesome job! Weekly check-in logged! You earned 100 Parent Growth Points and extended your active modeling streak to ${parentStreakWeeks + 1} weeks!`);
  };

  const handlePrint = () => {
    window.print();
  };

  const renderParentBadgeIcon = (iconName: string, unlocked: boolean) => {
    const iconClass = `w-6 h-6 ${unlocked ? 'text-amber-500' : 'text-slate-400'}`;
    switch (iconName) {
      case 'Trophy':
        return <Trophy className={iconClass} />;
      case 'ShieldCheck':
        return <ShieldCheck className={iconClass} />;
      case 'Zap':
        return <Zap className={iconClass} />;
      case 'Star':
        return <Star className={iconClass} />;
      case 'CheckCircle2':
        return <CheckCircle2 className={iconClass} />;
      case 'Shield':
        return <Shield className={iconClass} />;
      case 'Building':
        return <Building className={iconClass} />;
      default:
        return <Award className={iconClass} />;
    }
  };

  const filteredParentBadges = selectedBadgeFilter === 'All' 
    ? parentBadges 
    : parentBadges.filter(b => b.category === selectedBadgeFilter);

  return (
    <div className="space-y-6 print:p-0">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 print:hidden border border-indigo-900/50">
        <div className="flex items-start gap-4">
          <MascotAvatar childAge={age} size="lg" className="shrink-0 drop-shadow-md" />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-2xs">
                Chief Money Coach Portal
              </span>
              <span className="bg-indigo-800/80 text-amber-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-indigo-700">
                🌱 Parent Growth Level {parentLevel}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              Parent Coach & Growth Path
            </h1>
            <p className="text-xs text-slate-300 max-w-xl italic">
              "Guide without controlling, model good financial behaviors, and award consistency matching bonuses!"
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => {
              setActiveTab('growth');
              speakAjapaWisdom(`Welcome to your Parent Growth Path! Modeling good financial behavior is the greatest gift you can give! You have unlocked ${unlockedParentBadgesCount} digital parent badges.`);
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-amber-950 px-4 py-2.5 rounded-2xl font-black text-xs shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Crown className="w-4 h-4" />
            <span>Parent Growth Path ({unlockedParentBadgesCount}/7 Badges)</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('resources');
              speakAjapaWisdom('Welcome to the MoneeWise Help and NotebookLM Documentation Hub! Here you can copy verified system specifications and launch NotebookLM.');
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white border border-indigo-400/40 px-4 py-2.5 rounded-2xl font-bold text-xs transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>Help & NotebookLM Docs</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Worksheets</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-2 border-b border-slate-200 pb-2 overflow-x-auto no-scrollbar print:hidden">
        <button
          onClick={() => setActiveTab('growth')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'growth' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Crown className="w-3.5 h-3.5" />
          <span>🌱 Parent Growth Path</span>
          <span className="ml-1 bg-slate-900 text-amber-300 px-1.5 py-0.2 rounded-full text-[10px]">
            {unlockedParentBadgesCount}/7
          </span>
        </button>
        <button
          onClick={() => setActiveTab('emails')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'emails' 
              ? 'bg-emerald-600 text-white shadow-xs' 
              : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>✉️ Email Alerts & Resend</span>
          <span className="ml-1 bg-emerald-950 text-emerald-300 text-[9px] font-black px-1.5 py-0.5 rounded-md">
            Auto
          </span>
        </button>
        <button
          onClick={() => setActiveTab('resources')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'resources' 
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs' 
              : 'bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>🧠 Help & NotebookLM Docs</span>
          <span className="ml-1 bg-indigo-950 text-amber-300 text-[9px] font-black px-1.5 py-0.5 rounded-md">
            Verified
          </span>
        </button>
        <button
          onClick={() => setActiveTab('questionnaire')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === 'questionnaire' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          📋 Baseline Assessment
        </button>
        <button
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === 'checklist' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          ✅ Weekly Check & Scorecard
        </button>
        <button
          onClick={() => setActiveTab('badges')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === 'badges' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          🎖️ Child Badges Board
        </button>
        <button
          onClick={() => setActiveTab('coupons')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === 'coupons' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          🍿 Reward Coupons
        </button>
        <button
          onClick={() => setActiveTab('certificate')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === 'certificate' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          🎓 Master Certificate
        </button>
      </div>

      {/* TAB 0: PARENT GROWTH PATH (GAMIFIED BADGES & CONSISTENCY TRACKER) */}
      {activeTab === 'growth' && (
        <div className="space-y-6">
          
          {/* Level & Consistency Dashboard */}
          <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 p-6 rounded-3xl text-amber-950 shadow-md space-y-4 border border-amber-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Flame className="w-6 h-6 text-rose-700 fill-rose-600 animate-bounce" />
                  <span className="font-black text-xs uppercase tracking-wider text-rose-900">
                    🔥 {parentStreakWeeks}-Week Consistency Streak
                  </span>
                </div>
                <h2 className="text-2xl font-black tracking-tight">
                  Parent Growth Tier: <span className="text-rose-900">Level {parentLevel} Wise Guide Coach</span>
                </h2>
                <p className="text-xs font-medium text-amber-950/80">
                  Gamifying parent modeling! Earn digital badges for coaching without controlling and matching savings streaks.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsLoggingModelingAction(true)}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-2xl font-black text-xs shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4 text-amber-400" />
                  <span>Log Parent Modeling Action (+50 XP)</span>
                </button>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div className="bg-amber-950/10 p-3 rounded-2xl border border-amber-950/20 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-black">
                <span>Parent Growth XP: {parentXp} / {parentXpNextLevel} XP</span>
                <span>Next Tier: Level {parentLevel + 1} Master Legacy Builder</span>
              </div>
              <div className="w-full bg-amber-950/20 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-rose-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (parentXp / parentXpNextLevel) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Badge Category Filter Tabs */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <span className="text-xs font-bold text-slate-500 shrink-0">Filter Badges:</span>
              {(['All', 'Consistency', 'Coaching', 'Modeling', 'Generosity'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedBadgeFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                    selectedBadgeFilter === cat
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="text-xs font-bold text-slate-600">
              Showing {filteredParentBadges.length} Parent Badges
            </p>
          </div>

          {/* Parent Growth Badges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredParentBadges.map((badge) => (
              <div
                key={badge.id}
                className={`p-5 rounded-3xl border space-y-3 relative transition-all ${
                  badge.unlocked 
                    ? 'bg-gradient-to-br from-amber-50 via-white to-amber-50/50 border-amber-300/90 shadow-xs hover:shadow-md' 
                    : 'bg-slate-50/80 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`p-3 rounded-2xl border ${
                    badge.unlocked ? 'bg-amber-100 border-amber-300' : 'bg-slate-200 border-slate-300'
                  }`}>
                    {renderParentBadgeIcon(badge.iconName, badge.unlocked)}
                  </div>

                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${
                    badge.unlocked 
                      ? 'bg-amber-200 text-amber-950 border-amber-300 shadow-2xs' 
                      : 'bg-slate-200 text-slate-600 border-slate-300'
                  }`}>
                    {badge.unlocked ? 'Unlocked ✓' : 'In Progress'}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                    {badge.title}
                  </h3>
                  <p className="text-xs font-bold text-amber-800">{badge.subtitle}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {badge.description}
                </p>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                    <span>Progress</span>
                    <span>{badge.progress} / {badge.maxProgress}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
                        badge.unlocked ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, (badge.progress / badge.maxProgress) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Ajapa Mascot Wisdom Speech Bubble */}
                <div className="bg-amber-100/60 p-3 rounded-2xl border border-amber-200/80 flex items-start gap-2.5 text-xs font-medium text-amber-950 italic">
                  <MascotAvatar childAge={age} size="xs" className="shrink-0 mt-0.5" />
                  <p className="leading-snug">"{badge.ajapaWisdom}"</p>
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => speakAjapaWisdom(`Parent Badge: ${badge.title}. ${badge.ajapaWisdom}`)}
                    className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl text-xs font-bold flex items-center gap-1 transition-transform active:scale-95 cursor-pointer"
                    title="Hear Ajapa's Wise Coaching"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>

                  {badge.unlocked ? (
                    <button
                      type="button"
                      onClick={() => setSelectedParentBadgeForCertificate(badge)}
                      className="flex-1 bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xs py-2 px-3 rounded-xl shadow-2xs transition-all active:scale-95 text-center flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View Parent Certificate</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex-1 bg-slate-200 text-slate-500 font-bold text-xs py-2 px-3 rounded-xl cursor-not-allowed text-center"
                    >
                      Locked ({badge.progress}/{badge.maxProgress})
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB: EMAIL NOTIFICATIONS & RESEND DISPATCHER */}
      {activeTab === 'emails' && (
        <div className="space-y-6">
          <EmailNotificationManager
            childProfile={childProfile}
            parentEmail={parentEmail}
            parentName={parentName}
            onUpdateParentEmail={onUpdateParentEmail}
            jars={jars}
            goals={goals}
            dailyStreak={dailyStreak}
            currencySymbol={currencySymbol}
          />
        </div>
      )}

      {/* Tab 1: Baseline Questionnaire */}
      {activeTab === 'questionnaire' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
          <div>
            <h2 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-rose-600" />
              <span>Initial Family Baseline Assessment</span>
            </h2>
            <p className="text-xs text-slate-500">Identify where your child is on the spectrum of understanding how money works.</p>
          </div>

          <form onSubmit={handleSaveQuestionnaire} className="space-y-4 max-w-xl">
            <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200 space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-800">Child's Age & Mascot Assignee</label>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  age >= 13 ? 'bg-purple-600 text-white border-purple-500' : 'bg-rose-600 text-white border-rose-500'
                }`}>
                  {age >= 13 ? 'Ajapa Scholar (13+ Youth)' : 'Ajapsi Guide (0-12 Kids)'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="0"
                  max="18"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                  className="w-28 text-sm p-3 bg-white border border-rose-300 rounded-xl font-black text-rose-800 shadow-2xs focus:outline-none focus:border-rose-500"
                />

                <div className="flex items-center gap-2.5 bg-white p-2 px-3 rounded-xl border border-rose-200/80 shadow-2xs flex-1">
                  <MascotAvatar childAge={age} size="md" showBadge={true} />
                  <div className="text-xs">
                    <p className="font-extrabold text-slate-900">
                      Mascot: <span className="text-rose-600">{mascotName}</span>
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {age >= 13 
                        ? 'Ajapa with Academic Mortarboard Cap & Vest (Youth 13+)' 
                        : 'Ajapsi with Red Beret Hat & Colorful Shell (Kids 0-12)'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Current Money Understanding Baseline</label>
              <select
                value={understanding}
                onChange={(e) => setUnderstanding(e.target.value as any)}
                className="w-full text-xs p-3 bg-slate-50 border rounded-xl font-semibold"
              >
                <option value="beginner">Starter (Thinks money comes free from ATMs)</option>
                <option value="intermediate">Developing (Understands money is exchanged, but struggles with impulse)</option>
                <option value="advanced">Smart Manager (Understands saving, budgeting, and value creation)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Allowance Structure Strategy</label>
              <select
                value={allowanceType}
                onChange={(e) => setAllowanceType(e.target.value as any)}
                className="w-full text-xs p-3 bg-slate-50 border rounded-xl font-semibold"
              >
                <option value="chore-commission">Chore Commission (Earned via effort & helpful chores)</option>
                <option value="fixed-allowance">Fixed Allowance + Bonus Missions</option>
                <option value="hybrid">Hybrid (Base allowance + Commission matching)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary Family Goal for this 4-Week Starter Pack</label>
              <input
                type="text"
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
                className="w-full text-xs p-3 bg-slate-50 border rounded-xl font-medium"
              />
            </div>

            {/* Toggle Button for Ajapa / Ajapsi Voice Synthesis */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${enableVoice ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {enableVoice ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Enable '{mascotName} Voice' Speech Synthesis
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Reads wisdom tips and mascot chat aloud using Web Speech API for kids.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setEnableVoice(!enableVoice)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  enableVoice ? 'bg-rose-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    enableVoice ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              {loadingAi ? 'Generating AI Coaching Plan...' : 'Save Baseline & Get AI Coaching Plan'}
            </button>
          </form>

          {/* AI Insights Card */}
          {aiInsights && (
            <div className="bg-rose-50 p-5 rounded-2xl border border-rose-200 space-y-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-rose-600" />
                <h3 className="font-bold text-slate-900 text-sm">Ajapa Parent Coaching Strategy</h3>
              </div>

              <p className="text-xs font-extrabold text-rose-700">Assessed Level: {aiInsights.stage}</p>
              <p className="text-xs text-slate-700 font-medium"><strong>Primary Focus:</strong> {aiInsights.keyFocus}</p>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-800">Actionable Parent Nudges:</p>
                <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
                  {aiInsights.tips.map((tip: string, idx: number) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Weekly Check & Scorecard */}
      {activeTab === 'checklist' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Weekly Checklist */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-rose-600" />
                <span>Parent Weekly Check-In</span>
              </h2>

              <div className="space-y-3 text-xs text-slate-800">
                <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklist.followedSystem}
                    onChange={(e) => setChecklist(prev => ({ ...prev, followedSystem: e.target.checked }))}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span className="font-semibold">Did I follow the same 5-jar allocation system myself?</span>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklist.modeledBehavior}
                    onChange={(e) => setChecklist(prev => ({ ...prev, modeledBehavior: e.target.checked }))}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span className="font-semibold">Did I model good spending self-control and behavior?</span>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklist.guidedWithoutControl}
                    onChange={(e) => setChecklist(prev => ({ ...prev, guidedWithoutControl: e.target.checked }))}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span className="font-semibold">Did I guide my child patiently without controlling or scolding?</span>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklist.matchedSavingsStreak}
                    onChange={(e) => setChecklist(prev => ({ ...prev, matchedSavingsStreak: e.target.checked }))}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span className="font-semibold">Did I offer allowance savings matching bonuses for consistency?</span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleCompleteWeeklyChecklist}
                className="w-full bg-slate-900 hover:bg-slate-800 text-amber-300 font-extrabold text-xs py-3 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Submit Check-In (+100 Parent Growth XP)</span>
              </button>
            </div>

            {/* Family Scorecard */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span>Weekly Family Scorecard</span>
              </h2>

              <div className="space-y-3">
                {[
                  { label: 'Saving Discipline', key: 'childSaving' },
                  { label: 'Spending Self-Control', key: 'childSpending' },
                  { label: 'Chore & Logging Consistency', key: 'childConsistency' },
                  { label: 'Parent Coaching & Modeling', key: 'parentModeling' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border">
                    <span className="text-xs font-bold text-slate-800">{item.label}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3].map((star) => (
                        <Star
                          key={star}
                          onClick={() => setScores(prev => ({ ...prev, [item.key]: star }))}
                          className={`w-5 h-5 cursor-pointer transition-all ${
                            star <= (scores as any)[item.key]
                              ? 'text-amber-500 fill-amber-500 scale-110'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tab 3: Printable Milestone Badges Board */}
      {activeTab === 'badges' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900 text-base">Child MoneeWise Badges Board</h2>
              <p className="text-xs text-slate-500">Unlock special badges by completing milestones and printing certificates!</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                onClick={() => badge.unlocked && onOpenCertificate && onOpenCertificate(badge)}
                className={`p-4 rounded-2xl border space-y-2 transition-all ${
                  badge.unlocked 
                    ? 'bg-amber-50/70 border-amber-300 hover:border-amber-400 cursor-pointer shadow-2xs hover:shadow-xs' 
                    : 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                    badge.unlocked ? 'bg-amber-500' : 'bg-slate-300'
                  }`}>
                    <Award className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    badge.unlocked ? 'bg-amber-200 text-amber-900' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {badge.unlocked ? 'Unlocked ✓' : 'Locked'}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{badge.title}</h3>
                <p className="text-[11px] text-amber-800 font-semibold">{badge.subtitle}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{badge.description}</p>

                {badge.unlocked && (
                  <p className="text-[11px] font-extrabold text-amber-800 pt-1 border-t border-amber-200/60 flex items-center gap-1">
                    <Printer className="w-3.5 h-3.5" />
                    <span>View & Print Certificate</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Family Reward Coupons */}
      {activeTab === 'coupons' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h2 className="font-extrabold text-slate-900 text-base">Family Reward Coupons</h2>
            <p className="text-xs text-slate-500">Trade earned chore coins for fun family rewards!</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {coupons.map((coupon) => (
              <div
                key={coupon.id}
                className={`p-5 rounded-2xl border space-y-3 relative ${
                  coupon.redeemed ? 'bg-slate-100 border-slate-200 opacity-60' : 'bg-rose-50/80 border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
                    {coupon.costCoins} Coins
                  </span>
                  <Ticket className="w-5 h-5 text-rose-600" />
                </div>

                <h3 className="font-bold text-slate-900 text-base">{coupon.title}</h3>
                <p className="text-xs text-slate-600">{coupon.description}</p>

                <button
                  onClick={() => onRedeemCoupon(coupon.id)}
                  disabled={coupon.redeemed}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2 rounded-xl transition-all disabled:opacity-40 cursor-pointer"
                >
                  {coupon.redeemed ? 'Redeemed ✓' : 'Redeem Coupon'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Printable Official Master Explorer Certificate */}
      {activeTab === 'certificate' && (
        <div className="bg-amber-50/50 p-8 rounded-3xl border-4 border-amber-300 text-center space-y-6 shadow-md print:bg-white print:border-amber-400 print:shadow-none">
          <div className="max-w-xl mx-auto space-y-4">
            <div className="text-4xl">🎓</div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">MONEEWISE ACADEMY</h1>
            <p className="text-xs font-bold uppercase text-amber-800 tracking-widest">Official Money Master Explorer Certificate</p>
            
            <p className="text-xs text-slate-600 italic">This certificate is proudly awarded to</p>
            <div className="border-b-2 border-slate-900 font-extrabold text-2xl text-rose-700 py-1">
              [ Child Explorer Name ]
            </div>

            <p className="text-xs text-slate-700 leading-relaxed max-w-md mx-auto">
              For successfully completing the full MoneeWise financial planning adventure, demonstrating excellent money management habits, chore consistency, and strategic saving mastery!
            </p>

            <div className="pt-6 flex justify-around items-center border-t border-amber-200 text-xs">
              <div>
                <p className="font-extrabold text-slate-900">________________________</p>
                <p className="text-slate-500 mt-1">Chief Money Coach (Parent)</p>
              </div>
              <div>
                <p className="font-extrabold text-rose-700">{mascotName} 🐢</p>
                <p className="text-slate-500 mt-1">Mascot Guide</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Help and Resources & NotebookLM Knowledge Hub */}
      {activeTab === 'resources' && (
        <ParentHelpAndResources childAge={age} />
      )}

      {/* MODAL 1: LOG PARENT MODELING ACTION */}
      {isLoggingModelingAction && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2.5">
                <MascotAvatar childAge={age} size="md" />
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Log Parent Modeling Action</h3>
                  <p className="text-xs text-slate-500">Record how you modeled money wisdom today (+50 XP)</p>
                </div>
              </div>
              <button
                onClick={() => setIsLoggingModelingAction(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">What financial behavior did you model today?</label>
              <textarea
                value={modelingNote}
                onChange={(e) => setModelingNote(e.target.value)}
                placeholder="e.g., Discussed budget allocations during grocery shopping, matched my child's $5 savings deposit, or practiced the 24-Hour Wait Rule!"
                className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-2xl h-24 focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsLoggingModelingAction(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleLogModelingAction}
                disabled={!modelingNote.trim()}
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black shadow-xs transition-all cursor-pointer disabled:opacity-40"
              >
                Save Action (+50 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: PARENT WISE GUIDE CERTIFICATE MODAL */}
      {selectedParentBadgeForCertificate && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-amber-50 rounded-3xl max-w-xl w-full p-8 shadow-2xl border-4 border-amber-300 text-center space-y-6 my-8 relative print:bg-white print:border-amber-400 print:shadow-none">
            <button
              onClick={() => setSelectedParentBadgeForCertificate(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-amber-200/60 text-amber-900 hover:bg-amber-300 cursor-pointer print:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-w-lg mx-auto space-y-4">
              <div className="inline-flex p-4 rounded-3xl bg-amber-200 border-2 border-amber-400 shadow-xs">
                {renderParentBadgeIcon(selectedParentBadgeForCertificate.iconName, true)}
              </div>

              <div>
                <span className="bg-amber-200 text-amber-950 font-black text-[10px] uppercase px-3 py-1 rounded-full border border-amber-300">
                  Certified Parent Badge • {selectedParentBadgeForCertificate.category}
                </span>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                  MONEEWISE ACADEMY
                </h1>
                <p className="text-xs font-bold uppercase text-amber-800 tracking-widest">
                  Parent Coaching Excellence Certificate
                </p>
              </div>

              <p className="text-xs text-slate-600 italic">This digital badge certificate is proudly awarded to</p>
              
              <div className="border-b-2 border-amber-900 font-black text-2xl text-slate-900 py-1">
                Chief Money Coach (Parent)
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                For earning the <strong className="text-amber-900">{selectedParentBadgeForCertificate.title} Badge</strong> ({selectedParentBadgeForCertificate.subtitle}), demonstrating outstanding parental consistency in modeling healthy money management, patient coaching, and intergenerational wealth guidance.
              </p>

              <div className="bg-amber-100/80 p-3 rounded-2xl border border-amber-200 text-xs font-medium text-amber-950 italic">
                "{selectedParentBadgeForCertificate.ajapaWisdom}"
              </div>

              <div className="pt-4 flex justify-around items-center border-t border-amber-300 text-xs">
                <div>
                  <p className="font-extrabold text-slate-900">MoneeWise Academy</p>
                  <p className="text-slate-500 mt-0.5">Parent Growth Path</p>
                </div>
                <div>
                  <p className="font-extrabold text-rose-700">{mascotName} 🐢</p>
                  <p className="text-slate-500 mt-0.5">Mascot Wisdom Guide</p>
                </div>
              </div>

              <div className="pt-2 flex justify-center gap-3 print:hidden">
                <button
                  onClick={handlePrint}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-6 py-3 rounded-2xl shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Parent Badge Certificate</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

