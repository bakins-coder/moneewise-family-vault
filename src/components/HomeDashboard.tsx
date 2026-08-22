import React, { useState } from 'react';
import { ScreenType, JarBalance, GoalItem, ChildProfile, Badge, Episode, CommunityStory, DailyHabitStreak } from '../types';
import { INITIAL_DAILY_STREAK } from '../data/initialData';
import { Jar3DCard } from './Jar3DCard';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { FinancialGrowthAnimationLayer } from './FinancialGrowthAnimationLayer';
import { MoneeWiseVenturesStrip } from './MoneeWiseVenturesStrip';
import { TortoiseBankSVG } from './TortoiseBankSVG';
import { PatienceShellBankGraphic } from './PatienceShellBankGraphic';
import { AjapaBadgeMilestoneTracker } from './AjapaBadgeMilestoneTracker';
import { DailyHabitStreakCounter } from './DailyHabitStreakCounter';
import { DailyHabitCheckIn } from './DailyHabitCheckIn';
import confetti from 'canvas-confetti';
import { 
  ShieldAlert, 
  TrendingUp, 
  Coins, 
  PlusCircle, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Award,
  BookOpen,
  Scale,
  Calendar,
  Wallet,
  Volume2,
  Trophy,
  Sun,
  Rocket,
  HelpCircle,
  Lightbulb,
  Video,
  Check,
  Send
} from 'lucide-react';

interface HomeDashboardProps {
  jars: JarBalance[];
  goals: GoalItem[];
  setScreen: (screen: ScreenType) => void;
  onOpenAddEarnings: () => void;
  activeWeek?: number;
  totalBalance?: number;
  shellBalance?: number;
  chores?: any[];
  recentLedger?: any[];
  childAge?: number;
  childName?: string;
  childProfile?: ChildProfile;
  currencySymbol?: string;
  onDepositToJar?: (jarId: JarBalance['id'], amount: number) => void;
  badges?: Badge[];
  episodes?: Episode[];
  stories?: CommunityStory[];
  dailyStreak?: DailyHabitStreak;
  onUpdateStreak?: (newStreak: DailyHabitStreak) => void;
  onOpenExplainerVideo?: () => void;
  onCompleteEpisode?: (episodeId: string) => void;
  onOpenCertificate?: (badge: Badge) => void;
  moneyPlanCards?: any[];
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  jars = [],
  goals = [],
  setScreen,
  onOpenAddEarnings,
  activeWeek = 1,
  totalBalance,
  shellBalance,
  chores = [],
  recentLedger = [],
  childAge = 8,
  childName = 'Friend',
  childProfile,
  currencySymbol = '$',
  onDepositToJar = () => {},
  badges = [],
  episodes = [],
  stories = [],
  dailyStreak = INITIAL_DAILY_STREAK,
  onUpdateStreak = (_newStreak: DailyHabitStreak) => {},
  onOpenExplainerVideo = () => {},
  onCompleteEpisode = () => {},
  onOpenCertificate = () => {},
  moneyPlanCards = []
}) => {
  const [ageMode, setAgeMode] = useState<'kids' | 'teens'>(childAge >= 13 ? 'teens' : 'kids');
  const [activeShowcaseTab, setActiveShowcaseTab] = useState<'wisdom' | 'entrepreneurs' | 'talent' | 'riddle'>('wisdom');
  const [selectedRiddleOption, setSelectedRiddleOption] = useState<number | null>(null);
  const [riddleSolved, setRiddleSolved] = useState<boolean>(false);
  const [pitchModalOpen, setPitchModalOpen] = useState<boolean>(false);
  const [pitchIdeaText, setPitchIdeaText] = useState<string>('');
  const [pitchSubmitted, setPitchSubmitted] = useState<boolean>(false);

  const riddleData = {
    question: "I have a head and a tail, but no legs or arms. I can be made of copper or silver, and I love sleeping inside your Tortoise Bank shell! What am I?",
    options: [
      { text: "A Shiny Coin 🪙", correct: true },
      { text: "A Magic Wand 🪄", correct: false },
      { text: "A Toy Racecar 🏎️", correct: false },
      { text: "A Credit Card 💳", correct: false },
    ],
    explanation: "Correct! Coins build your Tortoise Bank shell bit by bit!"
  };

  const handleRiddleAnswer = (index: number) => {
    setSelectedRiddleOption(index);
    if (riddleData.options[index].correct) {
      setRiddleSolved(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      speakAjapaWisdom(`Bravo! You solved the daily money riddle and earned 5 bonus coins for your Tortoise Bank!`);
      
      // Update streak activity for riddle
      if (!dailyStreak.activitiesToday.riddleAnswered) {
        const todayDate = new Date().toISOString().split('T')[0];
        const newHistory = Array.from(new Set([...(dailyStreak.historyDates || []), todayDate]));
        onUpdateStreak({
          ...dailyStreak,
          todayCompleted: true,
          lastActiveDate: todayDate,
          historyDates: newHistory,
          activitiesToday: {
            ...dailyStreak.activitiesToday,
            riddleAnswered: true
          }
        });
      }
    } else {
      speakAjapaWisdom(`Not quite! Give it another try!`);
    }
  };

  const shellJar = (jars || []).find(j => j.id === 'shell') || (jars && jars[0]) || { id: 'shell', name: 'Savings Shell', amount: shellBalance || 0 };
  const totalAllJars = typeof totalBalance === 'number' ? totalBalance : (jars || []).reduce((acc, j) => acc + (j?.amount || 0), 0);

  const totalGoalCost = (goals || []).reduce((acc, g) => acc + (g?.targetCost || 0), 0);
  const totalGoalSaved = (goals || []).reduce((acc, g) => acc + (g?.currentAmount || 0), 0);
  const goalProgressPercentage = totalGoalCost > 0 ? Math.min(100, Math.round((totalGoalSaved / totalGoalCost) * 100)) : 0;
  const mascotName = getMascotName(childAge);

  const weekRoadmap = [
    { week: 1, title: 'Earning & Awareness', desc: 'Identify 3 ways to earn and track initial commission.', icon: Coins },
    { week: 2, title: 'The Allocation System', desc: 'Split earnings using the 45/20/20/10/5 rule.', icon: Wallet },
    { week: 3, title: 'Savings Patience Shell', desc: 'Set big goals and color in shell segment plates.', icon: ShieldAlert },
    { week: 4, title: 'Spending & Self-Control', desc: 'Master Needs vs Wants with 24-hour wait periods.', icon: Scale },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Age Dashboard Selector Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900 text-white p-3.5 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-xs text-amber-300 font-extrabold uppercase bg-amber-500/20 px-2.5 py-1 rounded-full border border-amber-400/30">
            AGE-ADAPTED UI MODE
          </span>
          <span className="text-xs text-slate-300 font-semibold">
            {ageMode === 'kids' ? 'Showing Playful Kids Theme (<13 Yrs)' : 'Showing Sleek Teen Theme (13-17 Yrs)'}
          </span>
        </div>

        <div className="flex bg-slate-950 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setAgeMode('kids')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              ageMode === 'kids'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>🦊 Kids Theme (~10 Yrs)</span>
          </button>
          <button
            type="button"
            onClick={() => setAgeMode('teens')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              ageMode === 'teens'
                ? 'bg-indigo-500 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>💻 Teen Theme (~15 Yrs)</span>
          </button>
        </div>
      </div>

      {/* EXPLAINER VIDEO & INTERACTIVE APP WALKTHROUGH BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white p-4 sm:p-5 rounded-3xl border-2 border-rose-500/40 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 text-left">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center text-white text-2xl shadow-lg border border-white/20 shrink-0 animate-pulse">
            🎬
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase bg-rose-500/20 text-rose-300 px-2.5 py-0.5 rounded-full border border-rose-500/30">
                Interactive Video Walkthrough
              </span>
              <span className="text-[10px] text-amber-300 font-bold hidden sm:inline">
                Voice + Visual Simulation
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-white mt-0.5">
              New to MoneeWise? Watch How Everything Works!
            </h3>
            <p className="text-xs text-slate-300 font-medium">
              Discover the 5 Jars, Patience Shell milestones, Habit Flame streaks, and Vendor Loyalty in 3 minutes.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenExplainerVideo}
          className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-black text-xs shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer shrink-0 border-b-2 border-rose-800"
        >
          <span>Watch Explainer Tour</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* DAILY FINANCIAL HABIT STREAK COUNTER (DYNAMIC GROWING FLAME) */}
      <DailyHabitStreakCounter
        streak={dailyStreak}
        onUpdateStreak={onUpdateStreak}
        onOpenAddEarnings={onOpenAddEarnings}
        setScreen={setScreen}
        childName={childProfile?.name || 'MIA'}
        childAge={childAge}
        themeMode={ageMode}
      />

      {/* DAILY HABIT CHECK-IN INTERACTIVE COMPONENT (5-JAR REVIEW, LESSON, CHORE) */}
      <DailyHabitCheckIn
        streak={dailyStreak}
        onUpdateStreak={onUpdateStreak}
        setScreen={setScreen}
        onOpenAddEarnings={onOpenAddEarnings}
        childProfile={childProfile}
        childAge={childAge}
        themeMode={ageMode}
      />


      {/* KIDS DASHBOARD DESIGN VIEW (~10 YEARS OLD) */}
      {ageMode === 'kids' && (
        <div className="bg-gradient-to-br from-sky-400 via-sky-300 to-amber-200 p-6 sm:p-8 rounded-3xl border-4 border-white shadow-2xl text-slate-900 space-y-6 relative overflow-hidden">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-amber-400 border-4 border-white flex items-center justify-center text-3xl shadow-lg">
                🦊
              </div>
              <div>
                <span className="text-xs font-extrabold text-sky-950 uppercase tracking-wide bg-white/80 px-2.5 py-0.5 rounded-full border border-sky-400">
                  Welcome {childProfile?.name || 'MIA'}!
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-sky-950 tracking-tight mt-0.5">
                  My Playful MoneeWise Tortoise Bank
                </h1>
              </div>
            </div>

            <button
              onClick={() => setScreen('leaderboard')}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2.5 rounded-2xl font-black text-xs shadow-[0_4px_0_0_#b45309] border-2 border-amber-200 flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
            >
              <Trophy className="w-4 h-4 text-slate-950" />
              <span>Family Leaderboard 🏆</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 3D Tortoise Bank Visual Card */}
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border-2 border-sky-200 shadow-xl flex flex-col items-center text-center relative">
              <div className="w-32 h-32 relative flex items-center justify-center my-1">
                <TortoiseBankSVG size={120} className="animate-bounce" />
              </div>
              <span className="text-xs font-black uppercase text-sky-800 tracking-wider">TORTOISE BANK BALANCE</span>
              <div className="text-3xl font-black text-emerald-600 my-1">{currencySymbol}{totalAllJars.toFixed(2)}</div>
              
              {/* Target Goal Progress */}
              <div className="w-full bg-sky-50 p-3 rounded-2xl border border-sky-200 mt-2 text-left">
                <div className="flex justify-between text-xs font-black text-slate-800 mb-1">
                  <span>🎯 LEGO Set ($60 Goal)</span>
                  <span className="text-emerald-600">{goalProgressPercentage}%</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${goalProgressPercentage}%` }} />
                </div>
              </div>
            </div>

            {/* Earning Today Chores for Kids */}
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border-2 border-sky-200 shadow-xl space-y-3">
              <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                <span>⭐ Earning Today (Chores)</span>
              </h3>

              <div className="space-y-2">
                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🛏️</span>
                    <span className="font-bold text-xs text-slate-800">Make Bed</span>
                  </div>
                  <span className="bg-emerald-500 text-white font-black text-xs px-2.5 py-1 rounded-xl">+ $1.00</span>
                </div>

                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🦖</span>
                    <span className="font-bold text-xs text-slate-800">Feed Rex</span>
                  </div>
                  <span className="bg-emerald-500 text-white font-black text-xs px-2.5 py-1 rounded-xl">+ $1.00</span>
                </div>

                <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🎁</span>
                    <span className="font-bold text-xs text-slate-800">Daily Reward Growth</span>
                  </div>
                  <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-xl">+ $0.50</span>
                </div>
              </div>

              <button
                onClick={onOpenAddEarnings}
                className="w-full bg-sky-600 hover:bg-sky-500 text-white py-2.5 rounded-2xl font-black text-xs shadow-md transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Complete Chore & Earn</span>
              </button>
            </div>

            {/* Savings Growth Sun Garden Visual */}
            <div className="bg-gradient-to-b from-amber-100 to-sky-100 p-6 rounded-3xl border-2 border-amber-300 shadow-xl flex flex-col justify-between items-center text-center">
              <div className="space-y-1">
                <h3 className="font-black text-base text-amber-950 flex items-center justify-center gap-1.5">
                  <Sun className="w-5 h-5 text-amber-500 animate-spin" />
                  <span>Your Savings Growth</span>
                </h3>
                <p className="text-xs text-amber-800 font-medium">
                  Saving money makes your sunshine garden blossom!
                </p>
              </div>

              <div className="my-4 relative">
                <span className="text-6xl animate-pulse block">🌻</span>
                <span className="text-xs font-black bg-amber-400 text-slate-950 px-3 py-1 rounded-full border border-amber-300 shadow-xs mt-2 inline-block">
                  Level 3 Flower Growth
                </span>
              </div>

              <button
                onClick={() => setScreen('learn')}
                className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 py-2.5 rounded-2xl font-black text-xs shadow-[0_4px_0_0_#b45309] border border-amber-200 cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-4 h-4" />
                <span>Play Earning Quest Game ➔</span>
              </button>
            </div>

          </div>

        </div>
      )}

      {/* TEEN DASHBOARD DESIGN VIEW (~15 YEARS OLD) */}
      {ageMode === 'teens' && (
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 p-6 sm:p-8 rounded-3xl border-2 border-indigo-500/40 shadow-2xl text-white space-y-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-indigo-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-3xl shadow-lg">
                💻
              </div>
              <div>
                <span className="text-xs font-extrabold text-indigo-300 uppercase tracking-wide bg-indigo-900/50 px-2.5 py-0.5 rounded-full border border-indigo-400/40">
                  Teen Financial Hub
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5">
                  MONEYWISE TEEN DASHBOARD
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setScreen('marketplace')}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-2xl font-black text-xs shadow-md border border-indigo-400 cursor-pointer active:scale-95 transition-all"
              >
                Teen Marketplace 🛒
              </button>
              <button
                onClick={() => setScreen('leaderboard')}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2.5 rounded-2xl font-black text-xs shadow-md border border-amber-300 cursor-pointer active:scale-95 transition-all"
              >
                Leaderboard 🏆
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Available Balance Ring Visual */}
            <div className="bg-slate-900/80 p-6 rounded-3xl border border-indigo-500/30 flex flex-col items-center text-center shadow-xl">
              <span className="text-xs font-extrabold text-indigo-300 uppercase tracking-wider mb-2">AVAILABLE BALANCE</span>
              
              {/* Circular Ring */}
              <div className="relative w-36 h-36 flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="72" cy="72" r="56" className="text-slate-800" strokeWidth="12" stroke="currentColor" fill="transparent" />
                  <circle cx="72" cy="72" r="56" className="text-cyan-400 transition-all duration-1000" strokeWidth="12" strokeDasharray={351} strokeDashoffset={351 - (351 * 62) / 100} strokeLinecap="round" stroke="currentColor" fill="transparent" />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-black text-white">{currencySymbol}{totalAllJars.toFixed(2)}</span>
                  <span className="text-[10px] text-cyan-300 font-bold">$2,000 savings goal</span>
                </div>
              </div>

              <span className="text-xs font-black text-indigo-200 mt-2">New Laptop Goal Progress</span>
            </div>

            {/* Current Savings & Tasks / Chores */}
            <div className="space-y-4">
              {/* Savings Box */}
              <div className="bg-slate-900/80 p-4 rounded-2xl border border-indigo-500/30 space-y-2">
                <div className="flex justify-between items-center text-xs font-extrabold">
                  <span className="text-slate-300">Current Savings</span>
                  <span className="text-emerald-400">{currencySymbol}{(totalAllJars * 0.65).toFixed(2)}</span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>• New Laptop Goal</span>
                    <span className="text-white font-bold">$800.00</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>• Concert Tickets</span>
                    <span className="text-white font-bold">$150.00</span>
                  </div>
                </div>
              </div>

              {/* Tasks & Chores */}
              <div className="bg-slate-900/80 p-4 rounded-2xl border border-indigo-500/30 space-y-2">
                <span className="text-xs font-extrabold text-amber-300 block">Tasks & Chores</span>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center bg-slate-950 p-2 rounded-xl text-xs">
                    <span className="text-slate-200">• Wash Car</span>
                    <span className="text-emerald-400 font-bold">+ $15.00</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-2 rounded-xl text-xs">
                    <span className="text-slate-200">• Mow Lawn</span>
                    <span className="text-emerald-400 font-bold">+ $20.00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activities Feed */}
            <div className="bg-slate-900/80 p-5 rounded-3xl border border-indigo-500/30 space-y-3">
              <span className="text-xs font-extrabold text-indigo-300 uppercase block">Recent Activities Feed</span>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl text-xs border border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">💰</span>
                    <span className="font-bold text-white">Allowance</span>
                  </div>
                  <span className="text-emerald-400 font-black">+ $30.00</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl text-xs border border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-lg bg-rose-500/20 text-rose-400">🍔</span>
                    <span className="font-bold text-white">Lunch Outing</span>
                  </div>
                  <span className="text-rose-400 font-black">- $12.50</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl text-xs border border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-lg bg-indigo-500/20 text-indigo-400">💻</span>
                    <span className="font-bold text-white">VA Service Sale</span>
                  </div>
                  <span className="text-emerald-400 font-black">+ $25.00</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Banner / Welcome Hero with High Contrast Dark Indigo Theme & Showcase Hub */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border-2 border-sky-400/30">
        {/* Ambient Glow Orbs */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-4 max-w-2xl flex-1">
            
            {/* Top Badge Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-950/80 backdrop-blur-md rounded-full text-xs font-black text-sky-200 border border-sky-400/40 shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                <span>Week {activeWeek} of 4 Starter Pack</span>
              </div>
              <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#b45309] border border-amber-300">
                GUIDED BY {mascotName.toUpperCase()} 🐢
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight drop-shadow-md text-white">
              Welcome back to your <br className="hidden sm:inline" />
              <span className="text-amber-300 underline decoration-sky-400/80 decoration-wavy">MoneeWise Journey!</span>
            </h1>

            {/* Interactive Showcase Tabs Bar */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-b border-sky-500/20 pb-3">
              <button
                type="button"
                onClick={() => setActiveShowcaseTab('wisdom')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeShowcaseTab === 'wisdom'
                    ? 'bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#b45309] border border-amber-300'
                    : 'bg-slate-900/80 text-sky-200 hover:bg-slate-800 border border-sky-500/20'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Ajapa Advice</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveShowcaseTab('entrepreneurs')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeShowcaseTab === 'entrepreneurs'
                    ? 'bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#b45309] border border-amber-300'
                    : 'bg-slate-900/80 text-sky-200 hover:bg-slate-800 border border-sky-500/20'
                }`}
              >
                <Rocket className="w-3.5 h-3.5 text-amber-300" />
                <span>Kid Founders 🚀</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveShowcaseTab('talent')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeShowcaseTab === 'talent'
                    ? 'bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#b45309] border border-amber-300'
                    : 'bg-slate-900/80 text-sky-200 hover:bg-slate-800 border border-sky-500/20'
                }`}
              >
                <Trophy className="w-3.5 h-3.5 text-amber-300" />
                <span>Talent Hunt 🏆</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveShowcaseTab('riddle')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeShowcaseTab === 'riddle'
                    ? 'bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#b45309] border border-amber-300'
                    : 'bg-slate-900/80 text-sky-200 hover:bg-slate-800 border border-sky-500/20'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5 text-cyan-300" />
                <span>Daily Riddle 🧩</span>
              </button>
            </div>

            {/* TAB 1: Ajapa Mascot Speech Bubble Card */}
            {activeShowcaseTab === 'wisdom' && (
              <div className="bg-slate-900/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border-2 border-sky-400/30 flex items-start gap-4 shadow-xl">
                <MascotAvatar childAge={childAge} size="lg" className="shrink-0 drop-shadow-lg" />
                
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-black text-amber-300 text-xs sm:text-sm uppercase tracking-wide flex items-center gap-1.5">
                      <span>{mascotName.toUpperCase()}'S WISE MASCOT ADVICE</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => speakAjapaWisdom(`The Savings Shell is not just storage... it is an active progress tracker and protection shield for your dreams!`)}
                      className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-xl text-[11px] font-black flex items-center gap-1.5 shadow-[0_3px_0_0_#b45309] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Hear Voice</span>
                    </button>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-sky-100 font-medium leading-relaxed italic">
                    "The Savings Shell is not just storage... it is an active progress tracker and protection shield for your dreams!"
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: Children's Entrepreneurship Spotlight */}
            {activeShowcaseTab === 'entrepreneurs' && (
              <div className="bg-slate-900/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border-2 border-amber-400/40 space-y-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-amber-300" />
                    <span className="font-black text-amber-300 text-xs sm:text-sm uppercase tracking-wide">
                      Kid Entrepreneur Spotlight
                    </span>
                  </div>
                  <span className="text-[10px] bg-amber-400/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-400/30">
                    Real Kid Founders
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="bg-slate-950/80 p-2.5 rounded-xl border border-sky-500/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-300">Maya (10)</span>
                      <span className="text-[10px] font-bold text-emerald-400">$180 Saved</span>
                    </div>
                    <p className="text-[11px] font-bold text-white">Maya's Slime & Keychains</p>
                    <p className="text-[10px] text-slate-400">Sold handmade slime at community fair & saved 50%!</p>
                  </div>

                  <div className="bg-slate-950/80 p-2.5 rounded-xl border border-sky-500/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-300">Caleb (12)</span>
                      <span className="text-[10px] font-bold text-emerald-400">$240 Saved</span>
                    </div>
                    <p className="text-[11px] font-bold text-white">Caleb's Lawn Squad</p>
                    <p className="text-[10px] text-slate-400">Mows neighbors' lawns & reinvests 20% in equipment!</p>
                  </div>

                  <div className="bg-slate-950/80 p-2.5 rounded-xl border border-sky-500/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-300">Zoe (9)</span>
                      <span className="text-[10px] font-bold text-emerald-400">$95 Saved</span>
                    </div>
                    <p className="text-[11px] font-bold text-white">Custom Painted Rocks</p>
                    <p className="text-[10px] text-slate-400">Painted garden rocks and sold them to neighbors!</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Youth Talent Hunt & Pitch Competition */}
            {activeShowcaseTab === 'talent' && (
              <div className="bg-slate-900/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border-2 border-amber-400/40 space-y-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-300" />
                    <span className="font-black text-amber-300 text-xs sm:text-sm uppercase tracking-wide">
                      2026 National Kid Pitch Competition
                    </span>
                  </div>
                  <span className="text-[10px] bg-rose-500/20 text-rose-300 font-bold px-2 py-0.5 rounded-full border border-rose-400/30">
                    Closes in 12 Days
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-white">
                      Got a business, art, or invention idea? Submit a 60-second pitch!
                    </p>
                    <p className="text-[11px] text-sky-200">
                      🏆 <strong className="text-amber-300">Prizes:</strong> $500 Seed Fund + Ajapa Gold Trophy + Featured in MoneeWise App!
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPitchModalOpen(true)}
                    className="shrink-0 bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-[0_3px_0_0_#b45309] active:translate-y-[2px] transition-all cursor-pointer"
                  >
                    <Video className="w-4 h-4" />
                    <span>Submit Pitch 🎥</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: Daily Money Riddle */}
            {activeShowcaseTab === 'riddle' && (
              <div className="bg-slate-900/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border-2 border-cyan-400/40 space-y-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-cyan-300" />
                    <span className="font-black text-cyan-300 text-xs sm:text-sm uppercase tracking-wide">
                      Daily Brain Teaser Riddle
                    </span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                    Reward: +5 Bonus Coins 🪙
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-bold text-white italic">
                  "{riddleData.question}"
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {riddleData.options.map((opt, idx) => {
                    const isSelected = selectedRiddleOption === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleRiddleAnswer(idx)}
                        disabled={riddleSolved && !opt.correct}
                        className={`p-2.5 rounded-xl text-xs font-black text-left transition-all border cursor-pointer ${
                          isSelected
                            ? opt.correct
                              ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow-md'
                              : 'bg-rose-500 text-white border-rose-300'
                            : 'bg-slate-950/80 text-sky-100 hover:bg-slate-800 border-sky-500/30'
                        }`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>

                {riddleSolved && (
                  <div className="p-2 bg-emerald-950/80 border border-emerald-400/40 rounded-xl text-xs text-emerald-300 font-bold flex items-center justify-between">
                    <span>🎉 {riddleData.explanation} (+5 Coins Added!)</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons Bar */}
            <div className="pt-2 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={onOpenAddEarnings}
                className="flex items-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-[0_5px_0_0_#b45309] border-2 border-amber-300 active:translate-y-[3px] active:shadow-[0_2px_0_0_#b45309] transition-all cursor-pointer"
              >
                <PlusCircle className="w-5 h-5 text-slate-950" />
                <span>Track Chore Allowance</span>
              </button>

              <button
                type="button"
                onClick={() => setScreen('shell')}
                className="flex items-center gap-2.5 bg-slate-900/90 hover:bg-slate-800 text-white px-5 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-[0_5px_0_0_#0f172a] border-2 border-sky-400/40 active:translate-y-[3px] active:shadow-[0_2px_0_0_#0f172a] transition-all cursor-pointer"
              >
                <ShieldAlert className="w-5 h-5 text-amber-300" />
                <span>View Savings Shell Gallery</span>
              </button>
            </div>
          </div>

          {/* Interactive Patience Shell Turtle Bank Graphic Card */}
          <div className="bg-slate-900/90 backdrop-blur-md border-2 border-sky-400/40 p-4 sm:p-5 rounded-3xl flex flex-col items-center justify-center min-w-[260px] text-center shrink-0 shadow-2xl relative overflow-hidden">
            <PatienceShellBankGraphic
              progressPercentage={goalProgressPercentage}
              onOpenGallery={() => setScreen('shell')}
            />
          </div>
        </div>
      </div>

      {/* KID PITCH SUBMISSION MODAL */}
      {pitchModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-amber-400/50 text-white rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-amber-300" />
                <h3 className="text-lg font-black text-amber-300">Submit Your Kid Pitch</h3>
              </div>
              <button
                type="button"
                onClick={() => setPitchModalOpen(false)}
                className="text-slate-400 hover:text-white font-black text-sm px-2.5 py-1 rounded-lg bg-slate-800"
              >
                ✕
              </button>
            </div>

            {!pitchSubmitted ? (
              <div className="space-y-4">
                <p className="text-xs text-sky-200 leading-relaxed">
                  Pitch your business idea, craft business, or creative venture in a few sentences!
                  Winners receive <strong className="text-amber-300">$500 Seed Funding</strong> & Gold Mascot Trophy!
                </p>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-300">Describe Your Kid Business Idea:</label>
                  <textarea
                    rows={3}
                    value={pitchIdeaText}
                    onChange={(e) => setPitchIdeaText(e.target.value)}
                    placeholder="e.g. I want to create custom painted plant pots and sell them to my neighbors..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (pitchIdeaText.trim().length > 3) {
                      setPitchSubmitted(true);
                      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
                      speakAjapaWisdom("Your kid pitch idea was submitted successfully! Good luck in the competition!");
                    }
                  }}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-[0_4px_0_0_#b45309] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Pitch Entry 🚀</span>
                </button>
              </div>
            ) : (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-400/30">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-black text-amber-300">Pitch Entry Received! 🎉</h4>
                <p className="text-xs text-sky-200">
                  Your pitch has been submitted to the 2026 National Youth Competition. We'll announce the winner on Friday!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPitchModalOpen(false);
                    setPitchSubmitted(false);
                    setPitchIdeaText('');
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MONEY-MAKING ACTIVITIES FOR KIDS SHOWCASE (5 VENTURES FROM SCREENSHOT) */}
      <MoneeWiseVenturesStrip
        childAge={childAge}
        onOpenAddEarnings={onOpenAddEarnings}
        currencySymbol={currencySymbol}
      />

      {/* FINANCIAL GROWTH ANIMATION LAYER */}
      <FinancialGrowthAnimationLayer
        jars={jars}
        goals={goals}
        childAge={childAge}
        currencySymbol={currencySymbol}
        onOpenAddEarnings={onOpenAddEarnings}
      />

      {/* AJAPA BADGE MILESTONE TRACKER */}
      <AjapaBadgeMilestoneTracker
        badges={badges}
        episodes={episodes}
        stories={stories}
        goals={goals}
        setScreen={setScreen}
        childAge={childAge}
        themeMode={ageMode}
      />

      {/* 5 ANIMATED JARS FEATURED SECTION */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <span>🏺 MoneeWise 5-Jar System</span>
            </h2>
            <p className="text-xs text-slate-500">Watch your jars fill as you complete chores and manage your allowance!</p>
          </div>

          <button
            onClick={() => setScreen('jars')}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
          >
            <span>View All Jars</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {jars.map((jar) => (
            <Jar3DCard
              key={jar.id}
              jar={jar}
              totalAllJars={totalAllJars}
              onDeposit={onDepositToJar}
              onSelectJar={() => setScreen('jars')}
              compact={true}
            />
          ))}
        </div>
      </div>


      {/* 4-Week Starter Pack Roadmap */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose-600" />
              <span>4-Week Family Money Starter Pack Roadmap</span>
            </h2>
            <p className="text-xs text-slate-500">Step-by-step money habit transformation based on the Ajapa System</p>
          </div>

          <button
            onClick={() => setScreen('parent')}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
          >
            <span>Parent Coach Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {weekRoadmap.map((item) => {
            const Icon = item.icon;
            const isCurrent = item.week === activeWeek;
            const isDone = item.week < activeWeek;
            return (
              <div
                key={item.week}
                className={`p-4 rounded-2xl border transition-all ${
                  isCurrent
                    ? 'bg-rose-50/80 border-rose-300 ring-2 ring-rose-500/20'
                    : isDone
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-slate-50/50 border-slate-200 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    isCurrent ? 'bg-rose-600 text-white' : isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    Week {item.week}
                  </span>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Icon className={`w-4 h-4 ${isCurrent ? 'text-rose-600' : 'text-slate-400'}`} />
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Action Navigation Cards with 3D Raised Effect */}
      <div className="space-y-3">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <span>🌟 Ajapa Ecosystem Features & Services</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* 1. Tutoring & Calls */}
          <div 
            onClick={() => setScreen('tutoring')}
            className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-4 rounded-3xl shadow-[0_5px_0_0_#c2410c] hover:shadow-[0_7px_0_0_#9a3412] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex flex-col justify-between border-2 border-amber-300/40 min-h-[140px]"
          >
            <span className="text-[9px] font-black uppercase bg-amber-300 text-amber-950 px-2 py-0.5 rounded-full w-fit">
              Paid Feature
            </span>
            <div>
              <h3 className="font-extrabold text-sm text-white">Ajapa Tutoring & Calls</h3>
              <p className="text-[11px] text-amber-100 font-medium">1-on-1 coaching & follow-up calls</p>
            </div>
          </div>

          {/* 2. Teen Marketplace */}
          <div 
            onClick={() => setScreen('marketplace')}
            className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-4 rounded-3xl shadow-[0_5px_0_0_#3730a3] hover:shadow-[0_7px_0_0_#312e81] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex flex-col justify-between border-2 border-indigo-300/40 min-h-[140px]"
          >
            <span className="text-[9px] font-black uppercase bg-indigo-300 text-indigo-950 px-2 py-0.5 rounded-full w-fit">
              Youth Marketplace
            </span>
            <div>
              <h3 className="font-extrabold text-sm text-white">Teen Wares & VA Services</h3>
              <p className="text-[11px] text-indigo-100 font-medium">Sell crafts & virtual assistant gigs</p>
            </div>
          </div>

          {/* 3. Loyalty Merchant Rewards */}
          <div 
            onClick={() => setScreen('loyalty')}
            className="bg-gradient-to-br from-rose-500 to-pink-600 text-white p-4 rounded-3xl shadow-[0_5px_0_0_#9f1239] hover:shadow-[0_7px_0_0_#881337] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex flex-col justify-between border-2 border-rose-300/40 min-h-[140px]"
          >
            <span className="text-[9px] font-black uppercase bg-rose-200 text-rose-950 px-2 py-0.5 rounded-full w-fit">
              Loyalty Vouchers
            </span>
            <div>
              <h3 className="font-extrabold text-sm text-white">Redeem Loyalty Points</h3>
              <p className="text-[11px] text-rose-100 font-medium">Target, Domino's, AMC Cinema</p>
            </div>
          </div>

          {/* 4. Bank Account Transfers */}
          <div 
            onClick={() => setScreen('bank')}
            className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white p-4 rounded-3xl shadow-[0_5px_0_0_#0369a1] hover:shadow-[0_7px_0_0_#075985] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex flex-col justify-between border-2 border-cyan-300/40 min-h-[140px]"
          >
            <span className="text-[9px] font-black uppercase bg-cyan-200 text-cyan-950 px-2 py-0.5 rounded-full w-fit">
              Bank Integration
            </span>
            <div>
              <h3 className="font-extrabold text-sm text-white">Bank Account Transfers</h3>
              <p className="text-[11px] text-cyan-100 font-medium">Chase, Greenlight, Revolut</p>
            </div>
          </div>

          {/* 5. CSR Community Proof */}
          <div 
            onClick={() => setScreen('csr')}
            className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-4 rounded-3xl shadow-[0_5px_0_0_#047857] hover:shadow-[0_7px_0_0_#065f46] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex flex-col justify-between border-2 border-emerald-300/40 min-h-[140px]"
          >
            <span className="text-[9px] font-black uppercase bg-emerald-200 text-emerald-950 px-2 py-0.5 rounded-full w-fit">
              Community Impact
            </span>
            <div>
              <h3 className="font-extrabold text-sm text-white">CSR Social Proof Upload</h3>
              <p className="text-[11px] text-emerald-100 font-medium">Upload proof for Shell Points</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
