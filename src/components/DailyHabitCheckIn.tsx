import React, { useState, useEffect } from 'react';
import { DailyHabitStreak, ScreenType, ChildProfile } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Sparkles, 
  Flame, 
  Coins, 
  ArrowRight, 
  BookOpen, 
  Layers, 
  Brush, 
  Check, 
  RotateCcw, 
  Trophy, 
  Zap, 
  CheckCheck,
  Award,
  CalendarCheck2,
  Gift
} from 'lucide-react';

export interface DailyHabitCheckInProps {
  streak?: DailyHabitStreak;
  onUpdateStreak?: (newStreak: DailyHabitStreak) => void;
  setScreen: (screen: ScreenType) => void;
  onOpenAddEarnings?: () => void;
  childProfile?: ChildProfile;
  childAge?: number;
  themeMode?: 'kids' | 'teens';
}

interface HabitItemConfig {
  id: 'jars' | 'lesson' | 'chore';
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  badge: string;
  badgeBg: string;
  accentColor: string;
  activeBorder: string;
  glowColor: string;
  pointsReward: number;
  actionLabel: string;
  onAction: () => void;
}

export const DailyHabitCheckIn: React.FC<DailyHabitCheckInProps> = ({
  streak,
  onUpdateStreak,
  setScreen,
  onOpenAddEarnings,
  childProfile,
  childAge = 10,
  themeMode = 'kids'
}) => {
  const childName = childProfile?.name || 'Young Champion';
  const mascotName = getMascotName(childAge);

  // Local state for checking items if streak prop is undefined or for instant responsive animations
  const [checkedState, setCheckedState] = useState<{
    jars: boolean;
    lesson: boolean;
    chore: boolean;
  }>({
    jars: streak?.activitiesToday?.jarsReviewed || false,
    lesson: streak?.activitiesToday?.riddleAnswered || false,
    chore: streak?.activitiesToday?.choreLogged || false,
  });

  const [animatingId, setAnimatingId] = useState<string | null>(null);
  const [justCompletedAll, setJustCompletedAll] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);
  const [lastCheckTimestamp, setLastCheckTimestamp] = useState<string | null>(null);

  // Sync with streak prop when it updates
  useEffect(() => {
    if (streak?.activitiesToday) {
      setCheckedState({
        jars: Boolean(streak.activitiesToday.jarsReviewed),
        lesson: Boolean(streak.activitiesToday.riddleAnswered),
        chore: Boolean(streak.activitiesToday.choreLogged),
      });
    }
  }, [streak?.activitiesToday]);

  const completedCount = [checkedState.jars, checkedState.lesson, checkedState.chore].filter(Boolean).length;
  const isAllCompleted = completedCount === 3;
  const completionPercentage = Math.round((completedCount / 3) * 100);

  const habits: HabitItemConfig[] = [
    {
      id: 'jars',
      title: '5-Jar Daily Review & Allocation',
      subtitle: 'Review coin balances across Shell, Spend, Invest, Give, and Emergency jars.',
      icon: <Layers className="w-5 h-5 text-amber-500" />,
      badge: '5 Jars System',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
      accentColor: 'from-amber-500 to-orange-500',
      activeBorder: 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/30',
      glowColor: 'rgba(245, 158, 11, 0.25)',
      pointsReward: 10,
      actionLabel: 'Open 5 Jars',
      onAction: () => setScreen('jars')
    },
    {
      id: 'lesson',
      title: 'Daily Financial Lesson & Quiz',
      subtitle: "Watch today's animated money story, solve a finance riddle, or complete an academy module.",
      icon: <BookOpen className="w-5 h-5 text-blue-500" />,
      badge: 'Ajapa Academy',
      badgeBg: 'bg-blue-100 text-blue-900 border-blue-300',
      accentColor: 'from-blue-500 to-indigo-600',
      activeBorder: 'border-blue-400 bg-blue-50/60 dark:bg-blue-950/30',
      glowColor: 'rgba(59, 130, 246, 0.25)',
      pointsReward: 10,
      actionLabel: 'Go to Learn',
      onAction: () => setScreen('learn')
    },
    {
      id: 'chore',
      title: 'Daily Chore & Earning Quest',
      subtitle: 'Complete today’s household responsibility or green mission to earn real commission.',
      icon: <Brush className="w-5 h-5 text-emerald-500" />,
      badge: 'Chore Quest',
      badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      accentColor: 'from-emerald-500 to-teal-600',
      activeBorder: 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30',
      glowColor: 'rgba(16, 185, 129, 0.25)',
      pointsReward: 15,
      actionLabel: 'Log Chore',
      onAction: () => {
        if (onOpenAddEarnings) {
          onOpenAddEarnings();
        } else {
          setScreen('ledger');
        }
      }
    }
  ];

  const handleToggleHabit = (habitId: 'jars' | 'lesson' | 'chore') => {
    const isNowChecked = !checkedState[habitId];
    
    // Set animation target
    setAnimatingId(habitId);
    setTimeout(() => setAnimatingId(null), 700);

    const newState = {
      ...checkedState,
      [habitId]: isNowChecked
    };
    setCheckedState(newState);

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastCheckTimestamp(timeString);

    // Particle burst on checking
    if (isNowChecked) {
      confetti({
        particleCount: 45,
        spread: 55,
        origin: { y: 0.7 },
        colors: habitId === 'jars' ? ['#f59e0b', '#fbbf24'] : habitId === 'lesson' ? ['#3b82f6', '#60a5fa'] : ['#10b981', '#34d399']
      });

      const habitLabels = {
        jars: '5-Jar Review',
        lesson: 'Daily Lesson',
        chore: 'Chore Quest'
      };
      
      const newTotal = [newState.jars, newState.lesson, newState.chore].filter(Boolean).length;
      
      if (newTotal === 3) {
        setJustCompletedAll(true);
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#f59e0b', '#ef4444', '#10b981', '#6366f1', '#ec4899']
        });
        speakAjapaWisdom(`Tremendous job ${childName}! You completed all 3 daily financial habits today! Your consistency flame is blazing!`);
      } else {
        speakAjapaWisdom(`Awesome! ${habitLabels[habitId]} verified! ${3 - newTotal} more to finish today's streak!`);
      }
    }

    // Sync back with parent streak if callback is provided
    if (streak && onUpdateStreak) {
      const updatedActivities = {
        ...streak.activitiesToday,
        jarsReviewed: habitId === 'jars' ? isNowChecked : streak.activitiesToday.jarsReviewed,
        riddleAnswered: habitId === 'lesson' ? isNowChecked : streak.activitiesToday.riddleAnswered,
        choreLogged: habitId === 'chore' ? isNowChecked : streak.activitiesToday.choreLogged,
      };

      const anyCompleted = Object.values(updatedActivities).some(Boolean);
      const todayDate = new Date().toISOString().split('T')[0];
      let historyDates = streak.historyDates || [];
      if (anyCompleted && !historyDates.includes(todayDate)) {
        historyDates = [...historyDates, todayDate];
      }

      onUpdateStreak({
        ...streak,
        activitiesToday: updatedActivities,
        todayCompleted: anyCompleted,
        lastActiveDate: todayDate,
        historyDates
      });
    }
  };

  const handleVerifyAll = () => {
    setCheckedState({
      jars: true,
      lesson: true,
      chore: true
    });
    setJustCompletedAll(true);
    setLastCheckTimestamp(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#f59e0b', '#ef4444', '#10b981', '#6366f1', '#ec4899']
    });

    speakAjapaWisdom(`Triple verified! All 3 habits are complete, ${childName}! You're mastering money habits like a true champion!`);

    if (streak && onUpdateStreak) {
      const todayDate = new Date().toISOString().split('T')[0];
      let historyDates = streak.historyDates || [];
      if (!historyDates.includes(todayDate)) {
        historyDates = [...historyDates, todayDate];
      }
      onUpdateStreak({
        ...streak,
        activitiesToday: {
          ...streak.activitiesToday,
          jarsReviewed: true,
          riddleAnswered: true,
          choreLogged: true,
          appOpened: true
        },
        todayCompleted: true,
        lastActiveDate: todayDate,
        historyDates
      });
    }
  };

  const handleReset = () => {
    setCheckedState({
      jars: false,
      lesson: false,
      chore: false
    });
    setJustCompletedAll(false);
    setBonusClaimed(false);

    if (streak && onUpdateStreak) {
      onUpdateStreak({
        ...streak,
        activitiesToday: {
          ...streak.activitiesToday,
          jarsReviewed: false,
          riddleAnswered: false,
          choreLogged: false
        }
      });
    }
  };

  const handleClaimBonus = () => {
    setBonusClaimed(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#fbbf24', '#f59e0b', '#d97706']
    });
    speakAjapaWisdom(`+25 Bonus Shell Points awarded for 100% daily check-in! Great habits build great futures!`);
  };

  const isTeen = themeMode === 'teens' || childAge >= 13;

  return (
    <div className={`rounded-3xl p-5 sm:p-6 border-2 transition-all duration-300 shadow-xl relative overflow-hidden text-left ${
      isTeen 
        ? 'bg-slate-900/95 border-indigo-500/40 text-slate-100 shadow-indigo-950/40' 
        : 'bg-gradient-to-br from-white via-amber-50/40 to-sky-50/30 border-amber-300/80 text-slate-900'
    }`}>
      
      {/* Decorative background glow */}
      <div 
        className="absolute -right-16 -top-16 w-56 h-56 rounded-full blur-3xl pointer-events-none opacity-20"
        style={{
          background: isAllCompleted 
            ? 'radial-gradient(circle, #10b981, #f59e0b)' 
            : 'radial-gradient(circle, #f59e0b, #6366f1)'
        }}
      />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/60 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-md border shrink-0 transition-transform hover:scale-105 ${
            isAllCompleted 
              ? 'bg-emerald-500 text-white border-emerald-300 ring-4 ring-emerald-400/20 animate-pulse' 
              : isTeen 
                ? 'bg-indigo-600 text-white border-indigo-400' 
                : 'bg-amber-400 text-amber-950 border-amber-300'
          }`}>
            {isAllCompleted ? <CheckCheck className="w-6 h-6" /> : <CalendarCheck2 className="w-6 h-6" />}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border shadow-2xs ${
                isAllCompleted 
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
                  : isTeen 
                    ? 'bg-indigo-950/80 text-indigo-300 border-indigo-700' 
                    : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}>
                {isAllCompleted ? '✨ All Habits Completed Today!' : 'Daily Habit Check-in'}
              </span>

              {lastCheckTimestamp && (
                <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                  Last verified at {lastCheckTimestamp}
                </span>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-black tracking-tight mt-0.5 flex items-center gap-2">
              <span>Today's 3 Core Financial Habits</span>
              <span className="text-xs px-2 py-0.5 rounded-md font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {completedCount} / 3 Done
              </span>
            </h2>
          </div>
        </div>

        {/* Quick Batch Actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {!isAllCompleted ? (
            <button
              type="button"
              onClick={handleVerifyAll}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-black shadow-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer border border-amber-300"
              title="Verify all 3 habits in 1-click"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verify All</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300 text-xs font-bold flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
              title="Reset check-in status"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar with glowing milestones */}
      <div className="my-4 space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Flame className={`w-3.5 h-3.5 ${completedCount > 0 ? 'text-orange-500 animate-bounce' : 'text-slate-400'}`} />
            <span>Habit Consistency Progress</span>
          </span>
          <span className={`font-black ${isAllCompleted ? 'text-emerald-500' : 'text-slate-700 dark:text-slate-200'}`}>
            {completionPercentage}% Complete
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
          <div 
            className={`h-full rounded-full transition-all duration-500 ease-out shadow-xs ${
              isAllCompleted 
                ? 'bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-500' 
                : 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500'
            }`}
            style={{ width: `${Math.max(5, completionPercentage)}%` }}
          />
        </div>
      </div>

      {/* Interactive Habit Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 my-3">
        {habits.map((habit) => {
          const isChecked = checkedState[habit.id];
          const isAnimating = animatingId === habit.id;

          return (
            <div
              key={habit.id}
              className={`rounded-2xl p-4 border-2 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group ${
                isChecked
                  ? `${habit.activeBorder} shadow-sm`
                  : isTeen 
                    ? 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600' 
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs hover:shadow-sm'
              }`}
              style={{
                boxShadow: isChecked ? `0 4px 20px -2px ${habit.glowColor}` : undefined
              }}
            >
              <div className="space-y-2.5">
                
                {/* Top Row: Icon + Badge + Checkbox Control */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-xl border ${
                      isTeen ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'
                    }`}>
                      {habit.icon}
                    </div>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${habit.badgeBg}`}>
                      {habit.badge}
                    </span>
                  </div>

                  {/* Satisfying Interactive Checkbox Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleHabit(habit.id)}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer select-none active:scale-90 ${
                      isChecked
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-400'
                        : isTeen
                          ? 'bg-slate-700 text-slate-400 hover:bg-slate-600 border border-slate-600'
                          : 'bg-slate-100 text-slate-400 hover:bg-slate-200 border border-slate-200'
                    } ${isAnimating ? 'scale-110' : ''}`}
                    title={isChecked ? 'Mark uncompleted' : 'Click to verify completion!'}
                    aria-label={`Verify ${habit.title}`}
                  >
                    {isChecked ? (
                      <div className="relative flex items-center justify-center">
                        <svg 
                          className="w-5 h-5 text-white" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="3.5" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-md border-2 border-slate-400/80 group-hover:border-slate-600 dark:border-slate-500 transition-colors" />
                    )}
                  </button>
                </div>

                {/* Habit Title & Subtitle */}
                <div>
                  <h3 className={`text-sm font-black leading-snug transition-colors ${
                    isChecked ? 'text-slate-900 dark:text-white line-through opacity-85' : 'text-slate-900 dark:text-slate-100'
                  }`}>
                    {habit.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                    {habit.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom Row: Quick Jump Button + Points Indicator */}
              <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-2">
                <span className="text-[11px] font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5" />
                  <span>+{habit.pointsReward} Pts</span>
                </span>

                <button
                  type="button"
                  onClick={habit.onAction}
                  className="text-xs font-black text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>{habit.actionLabel}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Footer Banner: Mascot Encouragement & Claim Bonus if All 3 Done */}
      <div className={`mt-4 p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-center justify-between gap-3 ${
        isAllCompleted 
          ? 'bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 border-emerald-400/40 dark:border-emerald-600/40' 
          : isTeen
            ? 'bg-slate-800/40 border-slate-700/60'
            : 'bg-white/80 border-slate-200/80'
      }`}>
        <div className="flex items-center gap-3">
          <MascotAvatar childAge={childAge} size="sm" className="shrink-0" />
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300 leading-snug">
            {isAllCompleted ? (
              <span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-black">{mascotName}: </strong>
                "Brilliant execution! Daily consistency turns small coins into lasting wisdom!"
              </span>
            ) : (
              <span>
                <strong className="text-amber-600 dark:text-amber-400 font-black">{mascotName}: </strong>
                "Tick off all 3 habits today to keep your daily flame burning and earn bonus Shell points!"
              </span>
            )}
          </p>
        </div>

        {isAllCompleted && (
          <div className="shrink-0 w-full sm:w-auto">
            {!bonusClaimed ? (
              <button
                type="button"
                onClick={handleClaimBonus}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-amber-950 font-black text-xs shadow-md border-b-2 border-amber-600 flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer animate-bounce"
              >
                <Gift className="w-3.5 h-3.5 text-amber-950" />
                <span>Claim +25 Pts Bonus!</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-3 py-1.5 rounded-xl border border-emerald-300 dark:border-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Bonus Claimed!</span>
              </span>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
