import React, { useState } from 'react';
import { ChoreItem } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  X, 
  Coins, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  ArrowRight,
  ShieldAlert,
  ShoppingBag,
  TrendingUp,
  HeartHandshake,
  ShieldCheck,
  Volume2,
  HelpCircle,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AddEarningsModalProps {
  isOpen: boolean;
  onClose: () => void;
  chores: ChoreItem[];
  onToggleChoreDay: (choreId: string, day: string) => void;
  onAllocateEarnings: (totalAmount: number) => void;
  onAddCustomChore: (title: string, allowance: number) => void;
  childAge?: number;
  currencySymbol?: string;
}

export const AddEarningsModal: React.FC<AddEarningsModalProps> = ({
  isOpen,
  onClose,
  chores,
  onToggleChoreDay,
  onAllocateEarnings,
  onAddCustomChore,
  childAge = 8,
  currencySymbol = '$'
}) => {
  const mascotName = getMascotName(childAge);
  const [customTitle, setCustomTitle] = useState('');
  const [customAllowance, setCustomAllowance] = useState('');
  const [allocationStep, setAllocationStep] = useState<'tracker' | 'allocated'>('tracker');
  const [lastTotalEarned, setLastTotalEarned] = useState(0);

  if (!isOpen) return null;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Calculate total allowance earned from checked chore days
  let totalEarned = 0;
  chores.forEach(c => {
    const completedDaysCount = Object.values(c.daysCompleted).filter(Boolean).length;
    // Each day completed adds fraction (allowance / 6)
    totalEarned += (completedDaysCount / 6) * c.allowance;
  });

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle || !customAllowance) return;
    const val = parseFloat(customAllowance);
    if (isNaN(val) || val <= 0) return;

    onAddCustomChore(customTitle, val);
    setCustomTitle('');
    setCustomAllowance('');
  };

  const handleConfirmAllocate = () => {
    const finalAmount = Math.max(10.00, Math.round(totalEarned * 100) / 100);
    setLastTotalEarned(finalAmount);
    onAllocateEarnings(finalAmount);
    setAllocationStep('allocated');

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  const explanationVoiceText = `${mascotName} says: Welcome to your Weekly Chore Allowance Tracker! Here is how to use this page: Tap any star box to mark a chore completed for that day. Each yellow star adds money toward your total allowance. You can also add custom chores below. When you are done, tap Auto-Allocate into 5 Jars to split your allowance automatically into your Smart Jars!`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-rose-100 space-y-5 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white flex items-center justify-center text-xl font-bold shadow-xs">
              💰
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-lg">Weekly Chore Allowance Tracker</h2>
              <p className="text-xs text-rose-600 font-semibold">Earnie's Allowance Rule: Effort & Household Contributions</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* MASCOT AVATAR EXPLANATION BANNER */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-rose-600 rounded-2xl p-4 text-white shadow-md border border-amber-300/40 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 relative z-10">
            <div className="shrink-0 flex flex-col items-center">
              <MascotAvatar age={childAge} size="md" showBadge={true} />
              <span className="text-[10px] font-black text-amber-100 mt-1 uppercase bg-amber-950/30 px-2 py-0.5 rounded-full border border-amber-300/30">
                {mascotName} Guide
              </span>
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-200" />
                <h3 className="font-extrabold text-white text-sm">
                  How Your Chore Allowance Tracker Works
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 border border-white/20">
                  <p className="font-black text-amber-200 text-[11px] uppercase flex items-center gap-1 justify-center sm:justify-start">
                    <span>📋 What Happens Here</span>
                  </p>
                  <p className="text-[11px] text-amber-100 leading-snug mt-1">
                    Track your daily household chores to earn your weekly allowance, which gets automatically split into your 5 Smart Jars!
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 border border-white/20">
                  <p className="font-black text-amber-200 text-[11px] uppercase flex items-center gap-1 justify-center sm:justify-start">
                    <span>⭐ What Stars Mean</span>
                  </p>
                  <p className="text-[11px] text-amber-100 leading-snug mt-1">
                    Each yellow star (★) shows a chore you finished for that day (Mon–Sat). Every star completed increases your total allowance!
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 border border-white/20">
                  <p className="font-black text-amber-200 text-[11px] uppercase flex items-center gap-1 justify-center sm:justify-start">
                    <span>👆 How To Interact</span>
                  </p>
                  <p className="text-[11px] text-amber-100 leading-snug mt-1">
                    Tap any star box to mark chores done or undone. Add custom chores below, then tap "Auto-Allocate into 5 Jars"!
                  </p>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between">
                <button
                  onClick={() => speakAjapaWisdom(explanationVoiceText)}
                  className="bg-white text-rose-700 hover:bg-rose-50 text-[11px] font-black px-3 py-1.5 rounded-xl transition-all shadow-xs flex items-center gap-1.5 active:scale-95"
                >
                  <Volume2 className="w-3.5 h-3.5 text-rose-600" />
                  <span>Listen to {mascotName}'s Voice 🔊</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {allocationStep === 'tracker' ? (
          <>
            {/* Chores Table */}
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-bold">
                      <th className="p-2.5 rounded-l-xl">Chore / Contribution</th>
                      {days.map(d => (
                        <th key={d} className="p-2.5 text-center">{d}</th>
                      ))}
                      <th className="p-2.5 text-right rounded-r-xl">Allowance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {chores.map((chore) => (
                      <tr key={chore.id} className={chore.isGreenMission ? 'bg-emerald-50/50 font-semibold' : ''}>
                        <td className="p-2.5 text-slate-900 font-bold">
                          {chore.title}
                          {chore.isGreenMission && <span className="ml-1 text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">Bonus Mission</span>}
                        </td>
                        {days.map(d => {
                          const isDone = chore.daysCompleted[d];
                          return (
                            <td key={d} className="p-2.5 text-center">
                              <button
                                onClick={() => onToggleChoreDay(chore.id, d)}
                                title={`Toggle chore for ${d}`}
                                className={`w-6 h-6 rounded-lg text-xs font-bold transition-all ${
                                  isDone
                                    ? 'bg-amber-400 text-slate-900 shadow-2xs scale-105'
                                    : 'bg-slate-100 text-slate-300 hover:bg-slate-200'
                                }`}
                              >
                                ★
                              </button>
                            </td>
                          );
                        })}
                        <td className="p-2.5 text-right font-extrabold text-slate-900">
                          {currencySymbol}{(chore.allowance || 0).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add Custom Chore Form */}
              <form onSubmit={handleAddCustom} className="flex gap-2 pt-2 border-t border-slate-100">
                <input
                  type="text"
                  placeholder="Custom Chore (e.g. Wash Family Car)"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="flex-1 text-xs p-2.5 bg-slate-50 border rounded-xl font-medium"
                />
                <input
                  type="number"
                  step="0.50"
                  placeholder={`Allowance (${currencySymbol})`}
                  value={customAllowance}
                  onChange={(e) => setCustomAllowance(e.target.value)}
                  className="w-28 text-xs p-2.5 bg-slate-50 border rounded-xl font-medium"
                />
                <button
                  type="submit"
                  className="bg-slate-900 text-white px-3 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-800 transition-all"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Allocation Summary Box */}
            <div className="bg-rose-50/80 p-5 rounded-2xl border border-rose-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs text-rose-700 font-bold uppercase">Total Earned Allowance</p>
                <p className="text-2xl font-extrabold text-slate-900">{currencySymbol}{Math.max(10.00, totalEarned || 0).toFixed(2)}</p>
                <p className="text-[11px] text-slate-500">Ready to split into your 5 MoneeWise Jars!</p>
              </div>

              <button
                onClick={handleConfirmAllocate}
                className="w-full sm:w-auto bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-extrabold text-xs px-6 py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Auto-Allocate into 5 Jars</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          /* Allocation Success Animation Step */
          <div className="space-y-5 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-3xl animate-bounce">
              🎉
            </div>

            <div>
              <h3 className="font-extrabold text-slate-900 text-xl">Allowance Successfully Allocated!</h3>
              <p className="text-xs text-slate-500 mt-1">Here is how your {currencySymbol}{(lastTotalEarned || 0).toFixed(2)} was split automatically across your 5 Jars:</p>
            </div>

            {/* Split Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-left">
              <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 space-y-1">
                <span className="text-[10px] font-bold text-rose-700 uppercase">45% Shell</span>
                <p className="font-extrabold text-slate-900 text-sm">{currencySymbol}{((lastTotalEarned || 0) * 0.45).toFixed(2)}</p>
                <p className="text-[10px] text-slate-500">Patience Shell</p>
              </div>

              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                <span className="text-[10px] font-bold text-amber-700 uppercase">20% Spend</span>
                <p className="font-extrabold text-slate-900 text-sm">{currencySymbol}{((lastTotalEarned || 0) * 0.20).toFixed(2)}</p>
                <p className="text-[10px] text-slate-500">Smart Spend</p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                <span className="text-[10px] font-bold text-emerald-700 uppercase">20% Invest</span>
                <p className="font-extrabold text-slate-900 text-sm">{currencySymbol}{((lastTotalEarned || 0) * 0.20).toFixed(2)}</p>
                <p className="text-[10px] text-slate-500">Growth Jar</p>
              </div>

              <div className="p-3 bg-pink-50 rounded-2xl border border-pink-200 space-y-1">
                <span className="text-[10px] font-bold text-pink-700 uppercase">10% Give</span>
                <p className="font-extrabold text-slate-900 text-sm">{currencySymbol}{((lastTotalEarned || 0) * 0.10).toFixed(2)}</p>
                <p className="text-[10px] text-slate-500">Community</p>
              </div>

              <div className="p-3 bg-blue-50 rounded-2xl border border-blue-200 space-y-1">
                <span className="text-[10px] font-bold text-blue-700 uppercase">5% Emergency</span>
                <p className="font-extrabold text-slate-900 text-sm">{currencySymbol}{((lastTotalEarned || 0) * 0.05).toFixed(2)}</p>
                <p className="text-[10px] text-slate-500">Protection Shield</p>
              </div>
            </div>

            <button
              onClick={() => {
                setAllocationStep('tracker');
                onClose();
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all"
            >
              Done & Return to Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
