import React, { useState } from 'react';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Sparkles, 
  CheckCircle2, 
  Coins, 
  Trophy, 
  Award, 
  RotateCcw, 
  HelpCircle,
  Volume2,
  Lock,
  Unlock,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EarningQuestGameProps {
  childAge?: number;
  onAwardCoins?: (amount: number) => void;
  onClose?: () => void;
}

interface MatchingPair {
  id: string;
  choreName: string;
  choreIcon: string;
  rewardValue: number;
}

export const EarningQuestGame: React.FC<EarningQuestGameProps> = ({
  childAge = 10,
  onAwardCoins = (_amount: number) => {},
  onClose
}) => {
  const mascotName = getMascotName(childAge);

  const initialPairs: MatchingPair[] = [
    { id: 'p1', choreName: 'Mow Lawn', choreIcon: '🚜', rewardValue: 20 },
    { id: 'p2', choreName: 'Wash Car', choreIcon: '🚗', rewardValue: 15 },
    { id: 'p3', choreName: 'Feed Rex', choreIcon: '🦖', rewardValue: 5 },
    { id: 'p4', choreName: 'Make Bed', choreIcon: '🛏️', rewardValue: 1 }
  ];

  const [selectedChoreId, setSelectedChoreId] = useState<string | null>(null);
  const [userMatches, setUserMatches] = useState<{ [choreId: string]: number }>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const rewardOptions = [20, 15, 5, 1];

  const handleSelectChore = (id: string) => {
    setSelectedChoreId(id);
    setFeedbackMsg('Now tap the correct reward value below!');
  };

  const handleSelectReward = (reward: number) => {
    if (!selectedChoreId) {
      setFeedbackMsg('First tap a chore task above!');
      return;
    }

    setUserMatches(prev => ({
      ...prev,
      [selectedChoreId]: reward
    }));
    setSelectedChoreId(null);
    setFeedbackMsg(null);
  };

  const handleCheckAnswers = () => {
    let allCorrect = true;
    initialPairs.forEach(pair => {
      if (userMatches[pair.id] !== pair.rewardValue) {
        allCorrect = false;
      }
    });

    if (allCorrect && Object.keys(userMatches).length === initialPairs.length) {
      setIsCompleted(true);
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      onAwardCoins(10);
      speakAjapaWisdom(`Fantastic job! You matched all work tasks to their fair rewards! +10 Coins awarded!`);
    } else {
      setFeedbackMsg('Some matches are not quite right. Try matching bigger tasks to higher values!');
      speakAjapaWisdom(`Not quite right yet. Remember: larger tasks like mowing the lawn earn higher rewards!`);
    }
  };

  const handleReset = () => {
    setUserMatches({});
    setSelectedChoreId(null);
    setIsCompleted(false);
    setFeedbackMsg(null);
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 border-2 border-amber-400 shadow-2xl max-w-xl mx-auto my-4 space-y-5">
      
      {/* Header Level Title */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="bg-amber-400 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase">
            LEVEL 3 QUEST
          </span>
          <h2 className="text-lg font-black text-amber-300">
            The Earning Quest
          </h2>
        </div>
        <div className="bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400 flex items-center gap-1.5 text-xs font-black text-amber-300">
          <Coins className="w-4 h-4 text-amber-400" />
          <span>Reward: +10 Coins</span>
        </div>
      </div>

      {/* Quest Map Node Path Visual */}
      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 relative overflow-hidden">
        <div className="text-[10px] uppercase font-extrabold text-amber-400/80 mb-2">
          Academy Map Progression
        </div>
        
        <div className="flex items-center justify-between relative z-10 px-2">
          {/* Node 1 */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-xs shadow-md">
              ✓
            </div>
            <span className="text-[9px] text-slate-400 mt-1 font-bold">Allowance 101</span>
          </div>
          <div className="h-1 flex-1 bg-emerald-500 mx-1" />

          {/* Node 2 */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-xs shadow-md">
              ✓
            </div>
            <span className="text-[9px] text-slate-400 mt-1 font-bold">Needs vs Wants</span>
          </div>
          <div className="h-1 flex-1 bg-amber-400 mx-1" />

          {/* Node 3 (Active) */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-sm shadow-xl ring-4 ring-amber-400/30 animate-pulse">
              3
            </div>
            <span className="text-[10px] text-amber-300 mt-1 font-black">Work & Reward</span>
          </div>
          <div className="h-1 flex-1 bg-slate-800 mx-1" />

          {/* Node 4 */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-500 font-black flex items-center justify-center text-xs">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <span className="text-[9px] text-slate-500 mt-1 font-bold">6 Jars System</span>
          </div>
        </div>
      </div>

      {/* Main Matching Game Title */}
      <div className="text-center space-y-1">
        <h3 className="text-xl font-black text-white flex items-center justify-center gap-2">
          <span>🧩</span> Match the Work to the Reward!
        </h3>
        <p className="text-xs text-amber-200">
          Tap a chore task, then select its fair dollar earnings value!
        </p>
      </div>

      {/* Chore Items Grid */}
      <div className="grid grid-cols-2 gap-3">
        {initialPairs.map((pair) => {
          const isSelected = selectedChoreId === pair.id;
          const matchedVal = userMatches[pair.id];

          return (
            <button
              key={pair.id}
              type="button"
              onClick={() => handleSelectChore(pair.id)}
              className={`p-3.5 rounded-2xl border-2 transition-all text-left flex items-center justify-between cursor-pointer ${
                isSelected
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg scale-102'
                  : matchedVal !== undefined
                  ? 'bg-emerald-900/40 text-white border-emerald-400'
                  : 'bg-slate-800/90 hover:bg-slate-800 text-white border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{pair.choreIcon}</span>
                <span className="font-extrabold text-xs">{pair.choreName}</span>
              </div>

              {matchedVal !== undefined ? (
                <span className="bg-emerald-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-xl shadow-2xs">
                  ${matchedVal}
                </span>
              ) : (
                <span className="text-[10px] text-slate-400 font-bold">Select ➔</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dollar Value Options */}
      <div className="space-y-1.5 pt-2">
        <span className="text-[10px] font-extrabold uppercase text-amber-400/90 block">
          Select Reward Dollar Value:
        </span>
        <div className="grid grid-cols-4 gap-2">
          {rewardOptions.map((val) => {
            const isUsed = Object.values(userMatches).includes(val);

            return (
              <button
                key={val}
                type="button"
                onClick={() => handleSelectReward(val)}
                className={`py-3 rounded-2xl font-black text-sm border-2 transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  isUsed
                    ? 'bg-slate-800 text-slate-500 border-slate-800 cursor-not-allowed opacity-60'
                    : 'bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 border-amber-300 shadow-md active:scale-95'
                }`}
              >
                <span>${val}</span>
              </button>
            );
          })}
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-3 bg-amber-500/20 border border-amber-400 text-amber-200 text-xs font-bold rounded-2xl text-center">
          {feedbackMsg}
        </div>
      )}

      {/* Mascot Cheer & Submit Bar */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <div className="flex items-center gap-2">
          <MascotAvatar childAge={childAge} size="sm" showBadge={false} />
          <span className="text-xs text-amber-200 font-bold italic">
            "{mascotName}: Match all 4 to unlock Level 4!"
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 transition-all cursor-pointer"
            title="Reset Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {!isCompleted ? (
            <button
              type="button"
              onClick={handleCheckAnswers}
              className="bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 px-5 py-2.5 rounded-xl font-black text-xs shadow-md border-b-2 border-emerald-700 hover:from-emerald-300 hover:to-teal-400 transition-all cursor-pointer active:scale-95"
            >
              Unlock Level 4! 🔓
            </button>
          ) : (
            <div className="bg-emerald-500 text-slate-950 font-black text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-lg animate-bounce">
              <CheckCircle2 className="w-4 h-4" />
              <span>Level Completed +10 Coins!</span>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
