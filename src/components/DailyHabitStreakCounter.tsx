import React, { useState } from 'react';
import { DailyHabitStreak, ScreenType } from '../types';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';
import { 
  Flame, 
  CheckCircle2, 
  Sparkles, 
  Trophy, 
  Calendar, 
  Gift, 
  ArrowRight, 
  Info, 
  ShieldCheck, 
  Coins, 
  Check, 
  Volume2,
  X,
  Zap,
  TrendingUp,
  Award
} from 'lucide-react';

interface DailyHabitStreakCounterProps {
  streak: DailyHabitStreak;
  onUpdateStreak: (newStreak: DailyHabitStreak) => void;
  onOpenAddEarnings?: () => void;
  setScreen: (screen: ScreenType) => void;
  childName?: string;
  childAge?: number;
  themeMode?: 'kids' | 'teens';
}

// Flame Tier Definition
interface StreakTier {
  level: number;
  minDays: number;
  maxDays: number;
  name: string;
  tagline: string;
  flameSize: number; // in pixels
  colorGradient: string;
  glowColor: string;
  badgeEmoji: string;
}

const STREAK_TIERS: StreakTier[] = [
  {
    level: 1,
    minDays: 1,
    maxDays: 2,
    name: 'Spark Starter',
    tagline: 'A tiny ember of financial habit begins!',
    flameSize: 32,
    colorGradient: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    badgeEmoji: '🕯️'
  },
  {
    level: 2,
    minDays: 3,
    maxDays: 6,
    name: 'Blaze Builder',
    tagline: 'Your money discipline is warming up!',
    flameSize: 42,
    colorGradient: 'from-amber-400 via-orange-500 to-rose-500',
    glowColor: 'rgba(249, 115, 22, 0.5)',
    badgeEmoji: '🔥'
  },
  {
    level: 3,
    minDays: 7,
    maxDays: 13,
    name: 'Inferno Achiever',
    tagline: 'A full week of unstoppable consistency!',
    flameSize: 52,
    colorGradient: 'from-rose-500 via-amber-400 to-yellow-300',
    glowColor: 'rgba(239, 68, 68, 0.6)',
    badgeEmoji: '⚡'
  },
  {
    level: 4,
    minDays: 14,
    maxDays: 29,
    name: 'Solar Champion',
    tagline: 'Unshakable two-week stewardship mastery!',
    flameSize: 62,
    colorGradient: 'from-yellow-300 via-rose-500 to-purple-600',
    glowColor: 'rgba(234, 179, 8, 0.7)',
    badgeEmoji: '🌟'
  },
  {
    level: 5,
    minDays: 30,
    maxDays: 999,
    name: 'Cosmic Supernova',
    tagline: 'Legendary 30+ day money mastermind!',
    flameSize: 74,
    colorGradient: 'from-violet-400 via-rose-500 to-amber-300',
    glowColor: 'rgba(168, 85, 247, 0.8)',
    badgeEmoji: '👑'
  }
];

export const DailyHabitStreakCounter: React.FC<DailyHabitStreakCounterProps> = ({
  streak,
  onUpdateStreak,
  onOpenAddEarnings,
  setScreen,
  childName = 'MIA',
  childAge = 8,
  themeMode = 'kids'
}) => {
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);
  const [justClaimedBonus, setJustClaimedBonus] = useState<boolean>(false);

  // Determine current tier based on currentStreak
  const currentTier = STREAK_TIERS.find(t => streak.currentStreak >= t.minDays && streak.currentStreak <= t.maxDays) || STREAK_TIERS[0];
  const nextTier = STREAK_TIERS.find(t => t.level === currentTier.level + 1);
  
  // Progress towards next tier
  const daysToNextTier = nextTier ? Math.max(0, nextTier.minDays - streak.currentStreak) : 0;
  const tierProgressPct = nextTier 
    ? Math.min(100, Math.round(((streak.currentStreak - currentTier.minDays + 1) / (nextTier.minDays - currentTier.minDays + 1)) * 100))
    : 100;

  // Generate current 7 days of the week for display
  const getWeekDays = () => {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday...
    // Let's normalize Monday as start of week (0 to 6)
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);

    const weekDays = [];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dateStr = d.toISOString().split('T')[0];
      const isToday = dateStr === today.toISOString().split('T')[0];
      const isPast = d < today && !isToday;
      const isFuture = d > today;
      const isCompleted = streak.historyDates?.includes(dateStr) || (isToday && streak.todayCompleted);

      weekDays.push({
        dayName: dayNames[i],
        dayNumber: d.getDate(),
        dateStr,
        isToday,
        isPast,
        isFuture,
        isCompleted
      });
    }
    return weekDays;
  };

  const weekDays = getWeekDays();

  // Habit checklist count
  const completedHabitsCount = Object.values(streak.activitiesToday).filter(Boolean).length;
  const totalHabits = 4;

  // Cheer / celebrate action
  const handleCheerStreak = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    speakAjapaWisdom(
      `Incredible work, ${childName}! You are on a ${streak.currentStreak} day financial habit streak at ${currentTier.name} level! Daily discipline builds lifelong freedom!`
    );
  };

  // Check In / Toggle Habit Item
  const handleToggleHabit = (habitKey: keyof DailyHabitStreak['activitiesToday']) => {
    const isNowDone = !streak.activitiesToday[habitKey];
    const updatedActivities = {
      ...streak.activitiesToday,
      [habitKey]: isNowDone
    };

    const newAllDone = Object.values(updatedActivities).filter(Boolean).length >= 1; // at least 1 habit completed counts as today done

    const todayDate = new Date().toISOString().split('T')[0];
    let newHistory = streak.historyDates || [];
    if (newAllDone && !newHistory.includes(todayDate)) {
      newHistory = [...newHistory, todayDate];
    }

    const updatedStreak: DailyHabitStreak = {
      ...streak,
      activitiesToday: updatedActivities,
      todayCompleted: newAllDone,
      lastActiveDate: todayDate,
      historyDates: newHistory
    };

    onUpdateStreak(updatedStreak);

    if (isNowDone) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    }
  };

  // Complete full day check-in manually
  const handleClaimDailyCheckIn = () => {
    if (streak.todayCompleted) {
      handleCheerStreak();
      return;
    }

    const todayDate = new Date().toISOString().split('T')[0];
    const newStreakCount = streak.currentStreak + 1;
    const newHistory = Array.from(new Set([...(streak.historyDates || []), todayDate]));
    const bonusCoins = 5;

    const updatedStreak: DailyHabitStreak = {
      ...streak,
      currentStreak: newStreakCount,
      longestStreak: Math.max(streak.longestStreak, newStreakCount),
      todayCompleted: true,
      lastActiveDate: todayDate,
      historyDates: newHistory,
      totalCheckIns: streak.totalCheckIns + 1,
      coinsEarnedFromStreaks: streak.coinsEarnedFromStreaks + bonusCoins,
      activitiesToday: {
        appOpened: true,
        choreLogged: true,
        jarsReviewed: true,
        riddleAnswered: streak.activitiesToday.riddleAnswered
      }
    };

    onUpdateStreak(updatedStreak);
    setJustClaimedBonus(true);

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 }
    });

    speakAjapaWisdom(
      `Woohoo! You completed today's Financial Habit check-in! Your streak is now ${newStreakCount} days! +${bonusCoins} Tortoise Coins awarded to your Savings Shell!`
    );

    setTimeout(() => {
      setJustClaimedBonus(false);
    }, 4000);
  };

  return (
    <div className={`rounded-3xl border-2 shadow-xl transition-all relative overflow-hidden ${
      themeMode === 'teens'
        ? 'bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-950 border-indigo-500/40 text-white'
        : 'bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-amber-100/40 border-amber-300/80 bg-white text-slate-900'
    }`}>
      
      {/* Decorative Glow Orb */}
      <div 
        className="absolute -right-12 -top-12 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-40 transition-all duration-700"
        style={{ backgroundColor: currentTier.glowColor }}
      />

      <div className="p-5 sm:p-6 space-y-5 relative z-10">

        {/* TOP ROW: Header Title, Streak Flame Icon & Badge Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-slate-200/80 dark:border-slate-800">
          
          {/* Left: Animated Flame Graphic & Streak Counter */}
          <div className="flex items-center gap-3.5">
            
            {/* Interactive Animated Flame Container */}
            <div 
              onClick={handleCheerStreak}
              className="relative cursor-pointer group flex items-center justify-center"
              title="Tap flame to cheer & celebrate your streak!"
            >
              {/* Pulsing Aura Ring */}
              <div 
                className="absolute inset-0 rounded-full animate-ping opacity-30 transition-all"
                style={{ 
                  backgroundColor: currentTier.glowColor,
                  width: `${currentTier.flameSize + 16}px`,
                  height: `${currentTier.flameSize + 16}px`,
                  margin: 'auto'
                }}
              />

              {/* Flame Backdrop Badge */}
              <div 
                className="rounded-2xl p-2.5 shadow-lg border-2 border-white/60 dark:border-slate-700 flex items-center justify-center relative transition-transform duration-300 group-hover:scale-110 group-active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${currentTier.glowColor} 0%, rgba(15, 23, 42, 0.9) 100%)`,
                  width: `${Math.max(56, currentTier.flameSize + 18)}px`,
                  height: `${Math.max(56, currentTier.flameSize + 18)}px`
                }}
              >
                {/* Scalable Dynamic SVG Flame */}
                <svg 
                  width={currentTier.flameSize} 
                  height={currentTier.flameSize} 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="animate-pulse drop-shadow-md"
                >
                  <defs>
                    <linearGradient id={`flameGrad-${currentTier.level}`} x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="50%" stopColor="#f97316" />
                      <stop offset="85%" stopColor="#eab308" />
                      <stop offset="100%" stopColor="#fef08a" />
                    </linearGradient>
                    <filter id="flameGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="1.5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Main Flame Body */}
                  <path 
                    d="M12 2C9.5 5.5 6 8.5 6 13.5C6 17.5 8.7 21 12 21C15.3 21 18 17.5 18 13.5C18 9.5 15.5 6 14.5 4.5C14 7 12.5 8 11.5 8.5C12 7 12 5 12 2Z" 
                    fill={`url(#flameGrad-${currentTier.level})`}
                    filter="url(#flameGlow)"
                  />

                  {/* Inner White-Hot Core */}
                  <path 
                    d="M12 9C10.5 11 9 13 9 15.5C9 17.5 10.3 19.5 12 19.5C13.7 19.5 15 17.5 15 15.5C15 13.5 13.8 11.5 13 10.5C12.8 11.8 12 12.2 11.5 12.5C11.8 11.5 12 10.5 12 9Z" 
                    fill="#FFFbeb" 
                    opacity="0.9"
                  />

                  {/* Dancing Ember Spark */}
                  {currentTier.level >= 2 && (
                    <circle cx="15.5" cy="5.5" r="1" fill="#fde047" className="animate-bounce" />
                  )}
                  {currentTier.level >= 3 && (
                    <circle cx="8.5" cy="7" r="1.2" fill="#fb923c" className="animate-ping" />
                  )}
                </svg>

                {/* Level Number Corner Badge */}
                <span className="absolute -bottom-1 -right-1 bg-slate-950 text-amber-300 text-[10px] font-black px-1.5 py-0.2 rounded-full border border-amber-400 shadow-md">
                  Lv.{currentTier.level}
                </span>
              </div>
            </div>

            {/* Streak Number & Title */}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-xs tracking-wider flex items-center gap-1">
                  <Flame className="w-3 h-3 fill-white" />
                  DAILY HABIT STREAK
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Best: {streak.longestStreak} Days 🏆
                </span>
              </div>

              <div className="flex items-baseline gap-2 mt-0.5">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                  {streak.currentStreak} Day Streak!
                </h2>
                <span className="text-xs font-black text-rose-600 dark:text-rose-400">
                  {currentTier.badgeEmoji} {currentTier.name}
                </span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {currentTier.tagline}
              </p>
            </div>
          </div>

          {/* Right: Quick Action / Check-In Button & Info Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleClaimDailyCheckIn}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95 ${
                streak.todayCompleted
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20 hover:bg-emerald-600'
                  : 'bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white animate-pulse'
              }`}
            >
              {streak.todayCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Today's Streak Kept! ✓</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-amber-200 text-amber-200" />
                  <span>Check In Today (+5 🪙)</span>
                </>
              )}
            </button>

            <button
              onClick={() => setShowInfoModal(true)}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
              title="View Habit Streak Rules & Tiers"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* MIDDLE SECTION: 7-Day Calendar Strip & Progress to Next Flame Tier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          
          {/* 7-Day Week Matrix Strip */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-rose-500" />
                <span>Weekly Consistency Calendar</span>
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {streak.historyDates?.length || 0} Total Check-Ins
              </span>
            </div>

            {/* Week Days Bubbles */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 bg-slate-50 dark:bg-slate-900/90 p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              {weekDays.map((day, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all ${
                    day.isToday
                      ? 'ring-2 ring-rose-500 shadow-md bg-white dark:bg-slate-800'
                      : day.isCompleted
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/60'
                      : 'bg-white/60 dark:bg-slate-800/50 text-slate-400 border border-slate-200/60 dark:border-slate-800'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase">{day.dayName}</span>
                  <div className="my-1">
                    {day.isCompleted ? (
                      <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : day.isToday ? (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 text-white flex items-center justify-center animate-bounce shadow-xs">
                        <Flame className="w-3.5 h-3.5 fill-white" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center text-[10px] font-bold text-slate-400">
                        {day.dayNumber}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-semibold text-slate-400">
                    {day.isToday ? 'Today' : day.isCompleted ? 'Done' : `${day.dayNumber}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Flame Tier Growth Meter */}
          <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-rose-50 dark:from-slate-900/80 dark:to-indigo-950/60 p-4 rounded-2xl border border-amber-200/70 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Next Tier: {nextTier ? nextTier.name : 'Max Level'}</span>
              </span>
              <span className="text-rose-600 dark:text-rose-400 font-extrabold">
                {nextTier ? `${daysToNextTier} days left` : 'Mastered!'}
              </span>
            </div>

            {/* Glowing Tier Progress Bar */}
            <div className="w-full h-3.5 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 shadow-inner relative">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 rounded-full transition-all duration-700 relative shadow-sm"
                style={{ width: `${tierProgressPct}%` }}
              >
                <div className="absolute inset-0 bg-white/30 animate-pulse rounded-full" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <span>Tier {currentTier.level} ({currentTier.minDays}d)</span>
              <span>Tier {nextTier ? nextTier.level : 5} ({nextTier ? `${nextTier.minDays}d` : '30d+'})</span>
            </div>
          </div>

        </div>

        {/* BOTTOM ROW: Today's 4 Core Daily Habit Actions */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1.5 tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Today's Daily Financial Habits ({completedHabitsCount}/{totalHabits} Completed)</span>
            </span>
            <button
              onClick={handleCheerStreak}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Hear Mascot Coach</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            
            {/* Habit 1: Open & Review 5 Jars */}
            <div 
              onClick={() => {
                handleToggleHabit('jarsReviewed');
                setScreen('jars');
              }}
              className={`p-3 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                streak.activitiesToday.jarsReviewed
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400 text-slate-800 dark:text-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl group-hover:scale-110 transition-transform">🏺</span>
                <div>
                  <h4 className="font-extrabold text-xs">Review 5 Jars</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Check balance & rules</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                streak.activitiesToday.jarsReviewed ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300 dark:border-slate-600'
              }`}>
                {streak.activitiesToday.jarsReviewed && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

            {/* Habit 2: Complete / Log a Chore */}
            <div 
              onClick={() => {
                handleToggleHabit('choreLogged');
                if (onOpenAddEarnings) onOpenAddEarnings();
              }}
              className={`p-3 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                streak.activitiesToday.choreLogged
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400 text-slate-800 dark:text-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl group-hover:scale-110 transition-transform">🛏️</span>
                <div>
                  <h4 className="font-extrabold text-xs">Log Chore / Earn</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Record commission</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                streak.activitiesToday.choreLogged ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300 dark:border-slate-600'
              }`}>
                {streak.activitiesToday.choreLogged && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

            {/* Habit 3: Daily Riddle / Wisdom */}
            <div 
              onClick={() => {
                handleToggleHabit('riddleAnswered');
              }}
              className={`p-3 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                streak.activitiesToday.riddleAnswered
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400 text-slate-800 dark:text-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl group-hover:scale-110 transition-transform">🧠</span>
                <div>
                  <h4 className="font-extrabold text-xs">Ajapa Riddle</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Solve money puzzle</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                streak.activitiesToday.riddleAnswered ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300 dark:border-slate-600'
              }`}>
                {streak.activitiesToday.riddleAnswered && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

            {/* Habit 4: Save & Goal Tracking */}
            <div 
              onClick={() => {
                handleToggleHabit('appOpened');
                setScreen('shell');
              }}
              className={`p-3 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                streak.activitiesToday.appOpened
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400 text-slate-800 dark:text-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl group-hover:scale-110 transition-transform">🐢</span>
                <div>
                  <h4 className="font-extrabold text-xs">Patience Shell</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Color savings plate</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                streak.activitiesToday.appOpened ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300 dark:border-slate-600'
              }`}>
                {streak.activitiesToday.appOpened && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* STREAK BONUS CLAIM ALERT BANNER */}
      {justClaimedBonus && (
        <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white px-5 py-2.5 text-xs font-black flex items-center justify-between animate-fade-in shadow-inner">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 animate-spin text-amber-200" />
            <span>🎉 Streak Bonus Unlocked: +5 Tortoise Coins added to your savings!</span>
          </div>
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-extrabold">Active</span>
        </div>
      )}

      {/* INFO / RULES MODAL */}
      {showInfoModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border-2 border-amber-300 p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setShowInfoModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 text-white flex items-center justify-center shadow-md">
                <Flame className="w-6 h-6 fill-white" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Daily Financial Habit Streak
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  How daily consistency builds real-world wealth
                </p>
              </div>
            </div>

            {/* Streak Tiers Breakdown */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">
                Flame Growth Tiers & Rewards
              </h4>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                {STREAK_TIERS.map((tier) => (
                  <div 
                    key={tier.level}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                      currentTier.level === tier.level 
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-slate-900 dark:text-white shadow-xs ring-1 ring-amber-400' 
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{tier.badgeEmoji}</span>
                      <div>
                        <div className="font-extrabold flex items-center gap-1.5">
                          <span>{tier.name}</span>
                          {currentTier.level === tier.level && (
                            <span className="bg-amber-400 text-slate-950 text-[9px] px-1.5 py-0.2 rounded-full font-black">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 font-normal">{tier.tagline}</p>
                      </div>
                    </div>
                    <span className="text-xs font-black text-rose-600 dark:text-rose-400 shrink-0">
                      {tier.minDays}-{tier.maxDays === 999 ? '30+' : tier.maxDays} Days
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Golden Streak Rules */}
            <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl space-y-1.5 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <div className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-500" />
                <span>How to keep your flame glowing:</span>
              </div>
              <ul className="space-y-1 text-[11px] list-disc list-inside">
                <li>Log in and complete at least 1 habit (check jars, log chore, or solve riddle).</li>
                <li>Earn +5 bonus Tortoise Coins every day you check in consecutively.</li>
                <li>Reach 7 and 30 day milestones to unlock exclusive certificates & trophies!</li>
              </ul>
            </div>

            <button
              onClick={() => setShowInfoModal(false)}
              className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-black py-3 rounded-2xl text-xs transition-all cursor-pointer"
            >
              Got It! Keep the Flame Burning 🔥
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
