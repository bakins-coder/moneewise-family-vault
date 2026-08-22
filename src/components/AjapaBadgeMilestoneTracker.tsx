import React, { useState } from 'react';
import { Badge, Episode, CommunityStory, GoalItem, ScreenType } from '../types';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';
import { 
  Award, 
  Trophy, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  GraduationCap, 
  Target, 
  Volume2, 
  Camera, 
  Heart, 
  Scale, 
  FileText, 
  Users,
  Flame,
  Crown
} from 'lucide-react';

interface AjapaBadgeMilestoneTrackerProps {
  badges: Badge[];
  episodes?: Episode[];
  stories?: CommunityStory[];
  goals?: GoalItem[];
  setScreen: (screen: ScreenType) => void;
  childAge?: number;
  themeMode?: 'kids' | 'teens';
}

export const AjapaBadgeMilestoneTracker: React.FC<AjapaBadgeMilestoneTrackerProps> = ({
  badges,
  episodes = [],
  stories = [],
  goals = [],
  setScreen,
  childAge = 8,
  themeMode = 'kids'
}) => {
  // calculate overall badge stats
  const totalBadges = badges.length;
  const unlockedBadges = badges.filter(b => b.unlocked);
  const lockedBadges = badges.filter(b => !b.unlocked);
  const overallPercentage = totalBadges > 0 ? Math.round((unlockedBadges.length / totalBadges) * 100) : 0;

  // find primary target badge (first locked badge, e.g. level-1-wisdom or badge-story)
  const [selectedBadgeId, setSelectedBadgeId] = useState<string>(
    lockedBadges.length > 0 ? lockedBadges[0].id : badges[0]?.id || ''
  );

  const activeBadge = badges.find(b => b.id === selectedBadgeId) || lockedBadges[0] || badges[0];

  // Calculate detailed progress for active badge
  const calculateBadgeProgress = (badge: Badge): { percentage: number; currentStep: number; totalSteps: number; steps: { title: string; done: boolean }[]; targetScreen: ScreenType; ctaText: string } => {
    if (!badge) {
      return { percentage: 0, currentStep: 0, totalSteps: 4, steps: [], targetScreen: 'learn', ctaText: 'Start Learning' };
    }

    if (badge.unlocked) {
      return { 
        percentage: 100, 
        currentStep: 4, 
        totalSteps: 4, 
        steps: [
          { title: 'Milestone Requirement Reached', done: true },
          { title: 'Wisdom Verification Passed', done: true },
          { title: 'Parent Coach Approval', done: true },
          { title: 'Badge & Certificate Issued', done: true }
        ], 
        targetScreen: 'learn', 
        ctaText: 'View Certificate 🏆' 
      };
    }

    // Dynamic calculations based on badge ID / category
    if (badge.id === 'level-1-wisdom') {
      const level1Eps = episodes.filter(e => e.id >= 1 && e.id <= 4);
      const completedCount = level1Eps.filter(e => e.completed).length;
      const total = 4;
      const pct = Math.min(100, Math.max(15, Math.round((completedCount / total) * 100)));
      return {
        percentage: pct,
        currentStep: completedCount,
        totalSteps: total,
        steps: [
          { title: 'Episode 1: The Shell is Not Just Storage', done: episodes.find(e => e.id === 1)?.completed || false },
          { title: 'Episode 2: Earnie & The Commission Concept', done: episodes.find(e => e.id === 2)?.completed || false },
          { title: 'Episode 3: The 5-Jar Secret Formula', done: episodes.find(e => e.id === 3)?.completed || false },
          { title: 'Episode 4: The 24-Hour Wait Rule Quiz', done: episodes.find(e => e.id === 4)?.completed || false }
        ],
        targetScreen: 'learn',
        ctaText: 'Continue Level 1 Episodes ➔'
      };
    }

    if (badge.id === 'level-2-wisdom') {
      const level2Eps = episodes.filter(e => e.id >= 5 && e.id <= 8);
      const completedCount = level2Eps.filter(e => e.completed).length;
      const total = 4;
      const pct = Math.min(100, Math.max(10, Math.round((completedCount / total) * 100)));
      return {
        percentage: pct,
        currentStep: completedCount,
        totalSteps: total,
        steps: [
          { title: 'Episode 5: Emergency Shield Protection', done: episodes.find(e => e.id === 5)?.completed || false },
          { title: 'Episode 6: Investment Tree Growth', done: episodes.find(e => e.id === 6)?.completed || false },
          { title: 'Episode 7: Generosity & Giving Jar', done: episodes.find(e => e.id === 7)?.completed || false },
          { title: 'Episode 8: Sinking Fund Goal Mastery', done: episodes.find(e => e.id === 8)?.completed || false }
        ],
        targetScreen: 'learn',
        ctaText: 'Unlock Level 2 Lessons ➔'
      };
    }

    if (badge.id === 'level-3-wisdom') {
      const level3Eps = episodes.filter(e => e.id >= 9 && e.id <= 12);
      const completedCount = level3Eps.filter(e => e.completed).length;
      const total = 4;
      const pct = Math.min(100, Math.max(5, Math.round((completedCount / total) * 100)));
      return {
        percentage: pct,
        currentStep: completedCount,
        totalSteps: total,
        steps: [
          { title: 'Episode 9: Worth-It Ledger Sleuth', done: episodes.find(e => e.id === 9)?.completed || false },
          { title: 'Episode 10: Youth Micro-Business Venture', done: episodes.find(e => e.id === 10)?.completed || false },
          { title: 'Episode 11: Parent Matching & Interest Bonus', done: episodes.find(e => e.id === 11)?.completed || false },
          { title: 'Episode 12: 52-Week Financial Sovereignty', done: episodes.find(e => e.id === 12)?.completed || false }
        ],
        targetScreen: 'learn',
        ctaText: 'Unlock Level 3 Lessons ➔'
      };
    }

    if (badge.id === 'badge-story') {
      const userStoryCount = stories.filter(s => s.authorName.toLowerCase().includes('maya') || s.role === 'Child').length;
      const done = userStoryCount > 0;
      return {
        percentage: done ? 100 : 50,
        currentStep: done ? 2 : 1,
        totalSteps: 2,
        steps: [
          { title: 'Read Ajapa Community Inspiration Stories', done: true },
          { title: 'Publish Your First Savings or Micro-Business Story', done: done }
        ],
        targetScreen: 'impact',
        ctaText: 'Share Story in Impact Hub ➔'
      };
    }

    if (badge.id === 'badge-family') {
      return {
        percentage: 60,
        currentStep: 2,
        totalSteps: 3,
        steps: [
          { title: 'Complete Child Demographic Signup', done: true },
          { title: 'Set Up Monthly Allowance & Commission Rules', done: true },
          { title: 'Pass Parent Coach Review & 5-Star Rating', done: false }
        ],
        targetScreen: 'parent',
        ctaText: 'Open Parent Coach Hub ➔'
      };
    }

    // Default fallback calculation
    return {
      percentage: 40,
      currentStep: 1,
      totalSteps: 2,
      steps: [
        { title: 'Complete daily money tasks', done: true },
        { title: 'Achieve milestone goal', done: false }
      ],
      targetScreen: 'learn',
      ctaText: 'Go to Learn Hub ➔'
    };
  };

  const progressData = calculateBadgeProgress(activeBadge);

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return GraduationCap;
      case 'Sparkles': return Sparkles;
      case 'Crown': return Crown;
      case 'CheckCircle': return CheckCircle2;
      case 'Heart': return Heart;
      case 'Scale': return Scale;
      case 'FileText': return FileText;
      case 'Target': return Target;
      case 'Camera': return Camera;
      case 'Users': return Users;
      default: return Award;
    }
  };

  const ActiveIcon = getBadgeIcon(activeBadge?.icon || 'Award');

  const triggerCheer = () => {
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.6 }
    });
    speakAjapaWisdom(`You are ${progressData.percentage}% of the way to earning the ${activeBadge?.title}! Keep up your amazing savings effort!`);
  };

  return (
    <div className={`rounded-3xl border-2 p-5 sm:p-6 shadow-xl transition-all ${
      themeMode === 'teens'
        ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 border-indigo-500/40 text-white'
        : 'bg-gradient-to-br from-white via-amber-50/50 to-rose-50/60 border-amber-300 text-slate-900'
    }`}>
      
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-200/60 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 text-white flex items-center justify-center shadow-md border-2 border-white shrink-0 animate-pulse">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 shadow-xs">
                MILESTONE TRACKER 🌟
              </span>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                {unlockedBadges.length} of {totalBadges} Badges Unlocked ({overallPercentage}%)
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5 flex items-center gap-2">
              <span>Next Ajapa Badge Progress</span>
            </h2>
          </div>
        </div>

        {/* Badge selector pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {lockedBadges.slice(0, 4).map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBadgeId(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                selectedBadgeId === b.id
                  ? 'bg-rose-600 text-white shadow-md scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <Lock className="w-3 h-3 opacity-80" />
              <span className="truncate max-w-[120px]">{b.title.split(':')[0]}</span>
            </button>
          ))}
          <button
            onClick={() => setScreen('learn')}
            className="text-xs font-extrabold text-rose-600 dark:text-rose-400 hover:underline px-2 py-1 flex items-center gap-1 shrink-0"
          >
            <span>All ({badges.length}) ➔</span>
          </button>
        </div>
      </div>

      {/* Main Feature Box: Active Badge Target Progress */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-5 items-center">
        
        {/* Left Badge Showcase Icon & Cheer Button */}
        <div className="md:col-span-4 flex flex-col items-center text-center p-4 rounded-2xl bg-white/70 dark:bg-slate-900/80 border border-amber-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
          
          <div className="relative my-2 cursor-pointer group" onClick={triggerCheer} title="Tap to cheer & hear mascot progress status!">
            {/* Glowing ring */}
            <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-md group-hover:scale-110 transition-transform" />
            <div className={`w-24 h-24 rounded-3xl flex items-center justify-center text-white shadow-xl relative z-10 border-4 border-white dark:border-slate-800 transition-transform group-hover:rotate-6 ${
              activeBadge.unlocked
                ? 'bg-gradient-to-tr from-emerald-500 to-teal-400'
                : 'bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600'
            }`}>
              <ActiveIcon className="w-12 h-12 text-white drop-shadow-md" />
            </div>

            <span className="absolute -bottom-2 right-0 bg-slate-950 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full border border-amber-400 shadow-md">
              {progressData.percentage}%
            </span>
          </div>

          <h3 className="font-extrabold text-base tracking-tight mt-1 text-slate-900 dark:text-white">
            {activeBadge.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium line-clamp-2">
            {activeBadge.subtitle || activeBadge.description}
          </p>

          <button
            onClick={triggerCheer}
            className="mt-3 px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Cheer Progress 🎉</span>
          </button>
        </div>

        {/* Right Details & Progress Stepper */}
        <div className="md:col-span-8 space-y-4">
          
          {/* Animated Progress Bar Header */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                <Flame className="w-4 h-4 text-rose-500 animate-bounce" />
                <span>Next Badge Milestone Target</span>
              </span>
              <span className="text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                {progressData.percentage}% Complete
              </span>
            </div>

            {/* Glowing Fluid Progress Bar */}
            <div className="w-full h-4 bg-slate-200/80 dark:bg-slate-800 rounded-full p-0.5 overflow-hidden shadow-inner relative">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-300 rounded-full transition-all duration-1000 ease-out relative shadow-md"
                style={{ width: `${progressData.percentage}%` }}
              >
                {/* Shimmer effect line */}
                <div className="absolute inset-0 bg-white/30 animate-pulse rounded-full" />
              </div>
            </div>
          </div>

          {/* Stepper Checklist */}
          <div className="space-y-2 bg-slate-50/80 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Required Milestone Steps:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {progressData.steps.map((step, idx) => (
                <div 
                  key={idx}
                  className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                    step.done
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600 shrink-0 text-[10px] flex items-center justify-center font-black text-slate-400">
                      {idx + 1}
                    </div>
                  )}
                  <span className="truncate">{step.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTA Button */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              💡 {activeBadge.description}
            </p>

            <button
              onClick={() => setScreen(progressData.targetScreen)}
              className="shrink-0 bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white px-4 py-2.5 rounded-2xl font-black text-xs shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{progressData.ctaText}</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
