import React, { useState } from 'react';
import { ChildProfile, ScreenType } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Trophy, 
  Award, 
  Medal, 
  Flame, 
  Sparkles, 
  Heart, 
  ThumbsUp, 
  Users, 
  Star, 
  CheckCircle2, 
  TrendingUp, 
  ChevronRight, 
  ArrowLeft,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FamilyLeaderboardProps {
  childProfile: ChildProfile;
  shellPoints?: number;
  setScreen: (screen: ScreenType) => void;
}

export const FamilyLeaderboard: React.FC<FamilyLeaderboardProps> = ({
  childProfile,
  shellPoints = 450,
  setScreen
}) => {
  const [highFivesCount, setHighFivesCount] = useState(12);
  const [sentEncouragement, setSentEncouragement] = useState<string | null>(null);

  const childName = childProfile?.name || 'Maya';

  const leaderboardMembers = [
    {
      rank: 1,
      name: 'Lucas Johnson (Teen)',
      role: 'Teen Entrepreneur',
      points: 430,
      recentGain: '+50 Pts',
      avatar: '💻',
      badge: '🥇 1st Place Gold',
      bgGrad: 'from-amber-500/20 to-yellow-500/10 border-amber-400',
      streakDays: 14,
      savedThisMonth: '$180.00'
    },
    {
      rank: 2,
      name: `${childName} (Kid)`,
      role: 'Kid Explorer',
      points: shellPoints,
      recentGain: '+10 Pts',
      avatar: '🎒',
      badge: '🥈 2nd Place Silver',
      bgGrad: 'from-indigo-500/20 to-purple-500/10 border-indigo-400',
      streakDays: 9,
      savedThisMonth: '$65.00'
    },
    {
      rank: 3,
      name: 'Sarah Johnson (Mom)',
      role: 'Parent Guardian',
      points: 350,
      recentGain: '+30 Pts',
      avatar: '👑',
      badge: '🥉 3rd Place Bronze',
      bgGrad: 'from-pink-500/20 to-rose-500/10 border-pink-400',
      streakDays: 21,
      savedThisMonth: '$320.00'
    }
  ];

  const recentTriumphs = [
    { id: 1, name: childName, action: 'Perfect Allowance Week', points: '+50 Pts', icon: '🌟', time: '2 hours ago' },
    { id: 2, name: 'Lucas', action: 'Met 80% Goal for Laptop', points: '+20 Pts', icon: '💻', time: '5 hours ago' },
    { id: 3, name: 'Mom', action: 'Approved Chore Rewards', points: '+30 Pts', icon: '👑', time: '1 day ago' },
    { id: 4, name: childName, action: 'Matched Work to Reward Game', points: '+15 Pts', icon: '🧩', time: '1 day ago' }
  ];

  const handleSendHighFive = (memberName: string) => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    setHighFivesCount(prev => prev + 1);
    setSentEncouragement(`High Five sent to ${memberName}! 🎉`);
    speakAjapaWisdom(`High five sent to ${memberName}! Great job supporting your family financial growth!`);
    setTimeout(() => setSentEncouragement(null), 3500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl border-2 border-indigo-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setScreen('home')}
            className="bg-white/10 hover:bg-white/20 p-2.5 rounded-2xl border border-white/20 text-white transition-all cursor-pointer"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-2xs">
                FAMILY REWARDS & COMPETITION
              </span>
              <span className="text-xs text-amber-300 font-bold flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Johnson Vault
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Family Leaderboard
            </h1>
            <p className="text-xs text-indigo-200">
              Ranking by total points & financial achievements
            </p>
          </div>
        </div>

        <button
          onClick={() => speakAjapaWisdom("Healthy family competition builds lifelong financial habits! Keep saving together!")}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-2xl font-black text-xs shadow-md border border-indigo-400 flex items-center gap-2 self-start md:self-auto cursor-pointer active:scale-95 transition-all"
        >
          <Volume2 className="w-4 h-4" />
          <span>Ajapa's Leaderboard Wisdom</span>
        </button>
      </div>

      {/* Podium Cards Section (Top 3) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        
        {/* 2nd Place (Left) */}
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 text-white p-5 rounded-3xl border-2 border-indigo-400/50 shadow-xl flex flex-col items-center text-center relative order-2 md:order-1">
          <div className="absolute -top-3 bg-indigo-400 text-slate-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full shadow-md">
            🥈 2nd Place
          </div>
          <div className="w-16 h-16 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-3xl my-3 shadow-inner">
            {leaderboardMembers[1].avatar}
          </div>
          <h3 className="font-extrabold text-sm text-white">{leaderboardMembers[1].name}</h3>
          <p className="text-[11px] text-indigo-200 font-medium mb-3">{leaderboardMembers[1].role}</p>
          
          <div className="bg-indigo-950/80 px-4 py-2 rounded-2xl border border-indigo-500/30 w-full flex items-center justify-around my-2">
            <div>
              <span className="text-[10px] text-indigo-300 block font-bold">Points</span>
              <span className="text-lg font-black text-amber-300">{leaderboardMembers[1].points}</span>
            </div>
            <div className="h-6 w-px bg-indigo-700/50" />
            <div>
              <span className="text-[10px] text-indigo-300 block font-bold">Streak</span>
              <span className="text-xs font-black text-emerald-400">🔥 {leaderboardMembers[1].streakDays} Days</span>
            </div>
          </div>

          <button
            onClick={() => handleSendHighFive(leaderboardMembers[1].name)}
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-xl font-extrabold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 shadow-2xs"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>High Five 🙌</span>
          </button>
        </div>

        {/* 1st Place (Center - Elevated Tallest) */}
        <div className="bg-gradient-to-b from-amber-950/90 via-slate-900 to-slate-950 text-white p-6 rounded-3xl border-4 border-amber-400 shadow-2xl flex flex-col items-center text-center relative order-1 md:order-2 transform md:-translate-y-3">
          <div className="absolute -top-4 bg-gradient-to-r from-amber-300 to-yellow-500 text-slate-950 font-black text-xs uppercase px-4 py-1 rounded-full shadow-lg border border-amber-200">
            👑 1st Place Leader
          </div>
          <div className="w-20 h-20 rounded-full bg-amber-400/20 border-4 border-amber-400 flex items-center justify-center text-4xl my-3 shadow-xl">
            {leaderboardMembers[0].avatar}
          </div>
          <h3 className="font-black text-base text-amber-300">{leaderboardMembers[0].name}</h3>
          <p className="text-xs text-amber-100 font-semibold mb-3">{leaderboardMembers[0].role}</p>

          <div className="bg-amber-900/40 px-4 py-2.5 rounded-2xl border border-amber-500/40 w-full flex items-center justify-around my-2">
            <div>
              <span className="text-[10px] text-amber-200 block font-bold">Total Score</span>
              <span className="text-2xl font-black text-amber-300">{leaderboardMembers[0].points} Pts</span>
            </div>
            <div className="h-8 w-px bg-amber-700/60" />
            <div>
              <span className="text-[10px] text-amber-200 block font-bold">Saved</span>
              <span className="text-xs font-black text-emerald-300">{leaderboardMembers[0].savedThisMonth}</span>
            </div>
          </div>

          <button
            onClick={() => handleSendHighFive(leaderboardMembers[0].name)}
            className="w-full mt-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 hover:from-amber-300 hover:to-yellow-400 py-2.5 rounded-xl font-black text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 shadow-md border-b-2 border-amber-600"
          >
            <Trophy className="w-4 h-4 text-amber-950" />
            <span>Send Champion Cheer 📣</span>
          </button>
        </div>

        {/* 3rd Place (Right) */}
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 text-white p-5 rounded-3xl border-2 border-pink-400/50 shadow-xl flex flex-col items-center text-center relative order-3">
          <div className="absolute -top-3 bg-pink-400 text-slate-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full shadow-md">
            🥉 3rd Place
          </div>
          <div className="w-16 h-16 rounded-full bg-pink-500/20 border-2 border-pink-400 flex items-center justify-center text-3xl my-3 shadow-inner">
            {leaderboardMembers[2].avatar}
          </div>
          <h3 className="font-extrabold text-sm text-white">{leaderboardMembers[2].name}</h3>
          <p className="text-[11px] text-pink-200 font-medium mb-3">{leaderboardMembers[2].role}</p>

          <div className="bg-pink-950/80 px-4 py-2 rounded-2xl border border-pink-500/30 w-full flex items-center justify-around my-2">
            <div>
              <span className="text-[10px] text-pink-300 block font-bold">Points</span>
              <span className="text-lg font-black text-amber-300">{leaderboardMembers[2].points}</span>
            </div>
            <div className="h-6 w-px bg-pink-700/50" />
            <div>
              <span className="text-[10px] text-pink-300 block font-bold">Streak</span>
              <span className="text-xs font-black text-emerald-400">🔥 {leaderboardMembers[2].streakDays} Days</span>
            </div>
          </div>

          <button
            onClick={() => handleSendHighFive(leaderboardMembers[2].name)}
            className="w-full mt-2 bg-pink-600 hover:bg-pink-500 text-white py-2 rounded-xl font-extrabold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 shadow-2xs"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>High Five 🙌</span>
          </button>
        </div>

      </div>

      {sentEncouragement && (
        <div className="bg-emerald-500 text-slate-950 font-black text-xs p-3 rounded-2xl text-center border-2 border-emerald-300 animate-bounce shadow-lg">
          {sentEncouragement}
        </div>
      )}

      {/* Weekly Family Challenge Progress */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white p-6 rounded-3xl border-2 border-indigo-400/40 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/30">
              ⚡ Weekly Family Challenge
            </span>
            <h3 className="font-black text-lg text-white mt-1">
              Family Goal: Save $200 Combined in 6 Jars
            </h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-amber-300">80%</span>
            <span className="text-[10px] text-indigo-200 block">$160 / $200 Saved</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-indigo-500/30">
          <div className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 rounded-full transition-all duration-500 w-[80%]" />
        </div>

        <p className="text-xs text-indigo-200">
          🎁 Reward when completed: <span className="font-bold text-amber-300">+100 Shell Points for everyone</span> + Family Movie Night Voucher!
        </p>
      </div>

      {/* Recent Triumphs Feed */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl border-2 border-slate-700 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-black text-base text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <span>Recent Triumphs Feed</span>
          </h2>
          <span className="text-xs text-amber-400 font-bold">{highFivesCount} Total High Fives Today</span>
        </div>

        <div className="space-y-2.5">
          {recentTriumphs.map((item) => (
            <div 
              key={item.id}
              className="bg-slate-800/80 hover:bg-slate-800 p-3.5 rounded-2xl border border-slate-700 flex items-center justify-between gap-3 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="font-extrabold text-xs text-white">
                    {item.name} <span className="font-normal text-slate-300">completed</span> {item.action}
                  </div>
                  <div className="text-[10px] text-slate-400">{item.time}</div>
                </div>
              </div>

              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black px-2.5 py-1 rounded-xl">
                {item.points}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
