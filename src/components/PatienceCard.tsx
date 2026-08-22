import React from 'react';
import { GoalItem, ChildProfile } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Calendar, 
  Coins, 
  Users, 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  Edit3, 
  Trash2, 
  PlusCircle, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  Trophy, 
  Target,
  Image as ImageIcon
} from 'lucide-react';

interface PatienceCardProps {
  goal: GoalItem;
  childProfile?: ChildProfile;
  childAge?: number;
  currency?: string;
  onDeposit: (goalId: string, amount: number) => void;
  onTransferToBank?: (goalId: string, amount: number) => void;
  onOpenDepositModal: (goal: GoalItem) => void;
  onOpenBankTransferModal?: (goal: GoalItem) => void;
  onOpenImagePicker?: (goal: GoalItem) => void;
  onDeleteGoal?: (goalId: string) => void;
  onCelebrateMilestone?: (title: string, milestone: 50 | 75 | 100, saved: number, target: number) => void;
  isCompact?: boolean;
}

export const PatienceCard: React.FC<PatienceCardProps> = ({
  goal,
  childProfile,
  childAge = 10,
  currency = '$',
  onOpenDepositModal,
  onOpenBankTransferModal,
  onOpenImagePicker,
  onDeleteGoal,
  onCelebrateMilestone,
  isCompact = false
}) => {
  const mascotName = getMascotName(childAge);
  const targetCost = Number(goal.targetCost || 1);
  const currentAmount = Number(goal.currentAmount || 0);
  const inBankAmount = Number(goal.inBankAmount || 0);
  const inShellCashAmount = Math.max(0, currentAmount - inBankAmount);
  
  const balanceOutstanding = Math.max(0, targetCost - currentAmount);
  const progressPct = Math.min(100, Math.round((currentAmount / targetCost) * 100));

  // Determine Milestone Label & Category
  const milestoneText = goal.milestoneLabel || (
    goal.termType === 'long-term' || goal.category === 'long-term'
      ? 'MILESTONE 3 (Long Term)'
      : goal.termType === 'short-term' || goal.category === 'short-term'
      ? 'MILESTONE 1 (Short Term)'
      : 'MILESTONE 2 (Medium Term)'
  );

  const isShortTerm = goal.termType === 'short-term' || goal.category === 'short-term';
  const isLongTerm = goal.termType === 'long-term' || goal.category === 'long-term';
  const isMediumTerm = !isShortTerm && !isLongTerm;

  // Monthly / Weekly deposit numbers
  const monthlyDeposit = Number(goal.monthlyDepositRequired || (
    goal.savingMonthsCount ? Math.ceil(targetCost / goal.savingMonthsCount) : Math.ceil(targetCost / (isLongTerm ? 12 : isMediumTerm ? 6 : 1))
  )) || 0;
  const expectedDate = goal.expectedPurchaseDate || goal.deadline || (isLongTerm ? 'In 1 Year' : isMediumTerm ? 'In 6 Months' : 'In 3 Weeks');

  const coverImg = goal.coverImage || 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80';

  const handleHearWisdom = () => {
    if (goal.completed) {
      speakAjapaWisdom(`Hooray! 100% goal achieved for ${goal.title}! Your patience paid off tremendously!`);
    } else {
      speakAjapaWisdom(
        `For ${goal.title}, you have saved ${currency}${currentAmount.toFixed(2)}. You only have ${currency}${balanceOutstanding.toFixed(2)} left to reach your ${currency}${targetCost.toFixed(2)} target! Saving ${currency}${monthlyDeposit} every month will get you there by ${expectedDate}!`
      );
    }
  };

  return (
    <div className={`relative rounded-3xl transition-all duration-300 shadow-xl border-4 ${
      goal.completed 
        ? 'border-emerald-400 bg-emerald-50/40' 
        : 'border-slate-300/80 hover:border-amber-400 bg-white'
    } p-1 sm:p-2 text-slate-900 group`}>
      
      {/* AUTHENTIC RAINBOW-PASTEL STRIPED PERIMETER RIM (Matching Attached WANT CARD photo) */}
      <div className="w-full rounded-2xl bg-white p-4 sm:p-6 relative overflow-hidden shadow-xs border border-slate-200">
        
        {/* Pastel Striped Top/Bottom Border Bars */}
        <div className="absolute top-0 left-0 right-0 h-2.5 flex">
          <div className="h-full w-1/5 bg-rose-400" />
          <div className="h-full w-1/5 bg-sky-400" />
          <div className="h-full w-1/5 bg-emerald-400" />
          <div className="h-full w-1/5 bg-amber-400" />
          <div className="h-full w-1/5 bg-purple-400" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-2 flex">
          <div className="h-full w-1/5 bg-purple-400" />
          <div className="h-full w-1/5 bg-amber-400" />
          <div className="h-full w-1/5 bg-emerald-400" />
          <div className="h-full w-1/5 bg-sky-400" />
          <div className="h-full w-1/5 bg-rose-400" />
        </div>

        {/* TOP HEADER: ROCKET + WANT CARD TITLE + TORTOISE BANK STAMP */}
        <div className="flex items-center justify-between pt-1 pb-3 border-b-2 border-slate-100 relative">
          
          {/* Left: Cute Rocket Stamp */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-lg shadow-2xs rotate-[-6deg]">
              🚀
            </div>
            <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
              goal.isNeedOrWant === 'Need'
                ? 'bg-blue-100 text-blue-900 border-blue-300'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}>
              {goal.isNeedOrWant === 'Need' ? '🛠️ NEED ITEM' : '🛍️ WANT ITEM'}
            </span>
          </div>

          {/* Center: Bold Want / Patience Card Title */}
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-slate-800 uppercase font-mono">
              WANT CARD
            </h2>
            <p className="text-[10px] font-bold text-slate-400 -mt-1 tracking-widest uppercase">
              PATIENCE SHELL RECORD
            </p>
          </div>

          {/* Right: Tortoise Bank Postal Stamp with Dual Slots */}
          <div className="flex items-center gap-1.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border-2 border-dashed border-emerald-400 flex flex-col items-center justify-center shadow-2xs rotate-[6deg] relative p-0.5">
              <span className="text-base leading-none">🐢</span>
              <span className="text-[7px] font-black text-emerald-800 leading-none mt-0.5">
                {isLongTerm ? '🏔️ LONG' : isMediumTerm ? '🍃 MID' : '⚡ SHORT'}
              </span>
              <span className="absolute -bottom-1 -right-1 text-[7px] font-black bg-emerald-600 text-white px-1 rounded-xs">
                STAMP
              </span>
            </div>
          </div>
        </div>

        {/* MAIN BODY: 2-COLUMN AUTHENTIC CARD LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 pb-2 items-start">
          
          {/* LEFT COLUMN: ITEM PHOTO + MILESTONE + MONTHLY SAVINGS ICON */}
          <div className="md:col-span-5 space-y-3">
            
            {/* Item Photo Frame */}
            <div className="space-y-1">
              <span className="text-[11px] font-black tracking-wider uppercase text-slate-800">
                ITEM
              </span>
              <div className="relative rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-950 aspect-[4/3] group/photo shadow-sm">
                <img 
                  src={coverImg} 
                  alt={goal.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                
                {onOpenImagePicker && (
                  <button
                    type="button"
                    onClick={() => onOpenImagePicker(goal)}
                    className="absolute top-2 right-2 bg-slate-900/85 hover:bg-slate-900 text-white p-1.5 rounded-xl text-xs font-bold flex items-center gap-1 backdrop-blur-xs border border-white/20 shadow-md transition-all active:scale-95 cursor-pointer"
                    title="Change Photo"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
                    <span className="text-[10px]">Photo</span>
                  </button>
                )}

                {goal.completed && (
                  <div className="absolute bottom-2 left-2 right-2 bg-emerald-500/95 text-white py-1 px-2 rounded-lg text-center font-black text-xs shadow-md flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>GOAL PURCHASED! ✓</span>
                  </div>
                )}
              </div>
            </div>

            {/* Item Milestone Classification */}
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shrink-0 ${
                isLongTerm 
                  ? 'border-purple-400 bg-purple-100 text-purple-700' 
                  : isMediumTerm 
                  ? 'border-amber-400 bg-amber-100 text-amber-700' 
                  : 'border-blue-400 bg-blue-100 text-blue-700'
              }`}>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-800 leading-tight">
                  {milestoneText}
                </p>
                <p className="text-[9px] text-slate-500">
                  {isLongTerm ? '6+ Months to 1+ Year' : isMediumTerm ? '1 to 6 Months Sinking Fund' : '1 to 4 Weeks in Savings Jar'}
                </p>
              </div>
            </div>

            {/* Monthly Savings Deposit Required Tag */}
            <div className="bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/80 flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-300">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-800 leading-tight">
                  MONTHLY SAVINGS DEPOSIT REQUIRED
                </p>
                <p className="text-xs font-black text-blue-700">
                  {currency}{monthlyDeposit.toFixed(2)} / Month
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: TITLES, UNDERLINES, DATES, TOTALS, AND DYNAMIC BALANCE */}
          <div className="md:col-span-7 space-y-4">
            
            {/* 1. Item Desired Title (Handwritten Blue Style with Underline) */}
            <div className="space-y-0.5">
              <span className="text-[10px] font-black tracking-wider uppercase text-slate-400">
                ITEM DESIRED
              </span>
              <div className="border-b-2 border-slate-300 pb-1 flex items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-blue-700 tracking-tight font-serif italic">
                  {goal.title}
                </h3>
                <button
                  type="button"
                  onClick={handleHearWisdom}
                  className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors cursor-pointer shrink-0"
                  title="Hear Mascot Arithmetic"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 2. Expected Date to Purchase (with Users / Group Icon) */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider uppercase text-slate-800 flex items-center gap-1">
                  <span>EXPECTED DATE TO PURCHASE</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">Target Deadline</span>
              </div>
              <div className="border-b-2 border-slate-300 pb-1 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-base sm:text-lg font-black text-blue-700 font-serif italic">
                  {expectedDate}
                </span>
              </div>
            </div>

            {/* 3. Total Cost Amount + Monthly Rate */}
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <div>
                <p className="text-[10px] font-black uppercase text-slate-800 flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-amber-500" />
                  <span>TOTAL COST</span>
                </p>
                <p className="text-lg sm:text-xl font-black text-blue-700 font-serif">
                  {currency}{targetCost.toFixed(2)}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">{targetCost} Total Coins</p>
              </div>

              <div>
                <p className="text-[10px] font-black uppercase text-slate-800 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  <span>PER MONTH</span>
                </p>
                <p className="text-lg sm:text-xl font-black text-blue-700 font-serif">
                  {currency}{monthlyDeposit.toFixed(2)}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">~{currency}{(monthlyDeposit / 4).toFixed(2)} / week</p>
              </div>
            </div>

            {/* 4. DYNAMIC BALANCE OUTSTANDING & PROGRESS BAR */}
            <div className="bg-gradient-to-br from-amber-50/80 via-white to-blue-50/60 p-3.5 rounded-2xl border-2 border-amber-300/80 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Dynamic Balance Outstanding:</span>
                </span>
                <span className={`font-black ${balanceOutstanding === 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {balanceOutstanding === 0 ? 'GOAL PAID IN FULL! 🎉' : `${currency}${balanceOutstanding.toFixed(2)} Remaining`}
                </span>
              </div>

              {/* Progress Thermometer */}
              <div className="relative w-full bg-slate-200 h-3.5 rounded-full overflow-hidden p-0.5 border border-slate-300">
                <div 
                  className={`h-full rounded-full transition-all duration-700 ${
                    goal.completed || progressPct === 100 
                      ? 'bg-emerald-500' 
                      : 'bg-gradient-to-r from-amber-400 via-orange-500 to-emerald-500'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pt-0.5">
                <span>Saved: <strong className="text-slate-900">{currency}{currentAmount.toFixed(2)}</strong></span>
                <span className="text-amber-700 font-black">{progressPct}% Complete</span>
              </div>

              {/* Physical Shell Cash vs Bank Safe-Keeping Breakdown */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200/60 text-[10px] font-bold">
                <div className="flex items-center gap-1.5 text-amber-900 bg-amber-100/70 px-2 py-1 rounded-lg">
                  <span>🐚 Shell Cash:</span>
                  <span className="font-black">{currency}{inShellCashAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-blue-900 bg-blue-100/70 px-2 py-1 rounded-lg">
                  <span>🏦 Bank Vault:</span>
                  <span className="font-black">{currency}{inBankAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* 5. DECISION STATEMENT BANNER */}
            {goal.decisionText && (
              <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-medium">
                🎯 <strong>Decision:</strong> "{goal.decisionText}"
              </p>
            )}

            {/* 6. ACTION CONTROLS */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                {!goal.completed && (
                  <button
                    type="button"
                    onClick={() => onOpenDepositModal(goal)}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>+ Deposit Coins</span>
                  </button>
                )}

                {onOpenBankTransferModal && !goal.completed && (
                  <button
                    type="button"
                    onClick={() => onOpenBankTransferModal(goal)}
                    className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                    title="Transfer money from physical shell into the bank for safe keeping and interest"
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>🏦 Safe-Keep in Bank</span>
                  </button>
                )}
              </div>

              {onDeleteGoal && (
                <button
                  type="button"
                  onClick={() => onDeleteGoal(goal.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Remove Goal"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
