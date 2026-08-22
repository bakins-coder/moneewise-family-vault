import React, { useState } from 'react';
import { GoalItem, ChildProfile } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRightLeft, 
  Sparkles, 
  X, 
  Coins, 
  CheckCircle2, 
  Volume2, 
  Lock 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BankSafeKeepingModalProps {
  goal: GoalItem | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateGoalAmounts: (goalId: string, newBankAmount: number, newShellCashAmount: number) => void;
  childProfile?: ChildProfile;
  currency?: string;
}

export const BankSafeKeepingModal: React.FC<BankSafeKeepingModalProps> = ({
  goal,
  isOpen,
  onClose,
  onUpdateGoalAmounts,
  childProfile,
  currency = '$'
}) => {
  if (!isOpen || !goal) return null;

  const childAge = childProfile?.age || 10;
  const mascotName = getMascotName(childAge);

  const totalSaved = Number(goal.currentAmount || 0);
  const inBank = Number(goal.inBankAmount || 0);
  const inShellCash = Math.max(0, totalSaved - inBank);

  const [transferDirection, setTransferDirection] = useState<'shell-to-bank' | 'bank-to-shell'>('shell-to-bank');
  const [transferAmount, setTransferAmount] = useState<number>(Math.min(inShellCash, 50));

  const safeTransferAmount = typeof transferAmount === 'number' && !isNaN(transferAmount) ? transferAmount : 0;
  const maxTransferrable = transferDirection === 'shell-to-bank' ? inShellCash : inBank;

  // 4% APY compounding projection simulation
  const annualInterestRate = 0.04;
  const estimatedYearlyInterest = (inBank + (transferDirection === 'shell-to-bank' ? safeTransferAmount : -safeTransferAmount)) * annualInterestRate;

  const handleTransfer = () => {
    if (safeTransferAmount <= 0) return;

    let newBank = inBank;
    let newShell = inShellCash;

    if (transferDirection === 'shell-to-bank') {
      newBank = inBank + safeTransferAmount;
      newShell = Math.max(0, inShellCash - safeTransferAmount);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#38bdf8', '#10b981', '#f59e0b']
      });
      speakAjapaWisdom(
        `Great move! You moved ${currency}${safeTransferAmount.toFixed(2)} from your physical shell into the bank for ${goal.title}. It is now safe and earning interest!`
      );
    } else {
      newBank = Math.max(0, inBank - safeTransferAmount);
      newShell = inShellCash + safeTransferAmount;
      speakAjapaWisdom(
        `You withdrew ${currency}${safeTransferAmount.toFixed(2)} back into your physical tortoise shell.`
      );
    }

    onUpdateGoalAmounts(goal.id, newBank, newShell);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-blue-300 relative space-y-5 my-6 animate-in fade-in zoom-in duration-200">
        
        {/* HEADER */}
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-black text-xl shadow-xs">
              🏦
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <span>Bank Vault Safe-Keeping</span>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                  +4% APY Interest
                </span>
              </h3>
              <p className="text-xs text-slate-500">{goal.title} · Patience Shell Extension</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MASCOT CALLOUT */}
        <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <MascotAvatar childAge={childAge} size="sm" className="shrink-0" />
            <p className="text-xs text-blue-950 font-bold leading-tight">
              "{mascotName}: Money in your physical shell is safe at home, but moving it to the bank earns compound interest while you wait!"
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakAjapaWisdom(`Money in your physical shell is safe at home, but moving medium and long-term funds to the bank earns compound interest while you wait!`)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-xl text-xs shrink-0 cursor-pointer shadow-2xs"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* CURRENT ALLOCATION DISPLAY */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-amber-900 flex items-center gap-1">
                <span>🐚 Physical Shell Cash</span>
              </span>
              <Coins className="w-3.5 h-3.5 text-amber-600" />
            </div>
            <p className="text-xl font-black text-amber-900 font-serif">{currency}{inShellCash.toFixed(2)}</p>
            <p className="text-[10px] text-amber-700 font-medium">Ready cash in bedroom shell</p>
          </div>

          <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-blue-900 flex items-center gap-1">
                <span>🏦 Bank Vault Savings</span>
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <p className="text-xl font-black text-blue-900 font-serif">{currency}{inBank.toFixed(2)}</p>
            <p className="text-[10px] text-blue-700 font-medium">Earning +4% APY safe in bank</p>
          </div>
        </div>

        {/* TRANSFER CONTROLS */}
        <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800">Transfer Direction:</span>
            <div className="flex gap-1 bg-slate-200 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setTransferDirection('shell-to-bank');
                  setTransferAmount(Math.min(inShellCash, 50));
                }}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  transferDirection === 'shell-to-bank'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Deposit to Bank 🏦
              </button>
              <button
                type="button"
                onClick={() => {
                  setTransferDirection('bank-to-shell');
                  setTransferAmount(Math.min(inBank, 50));
                }}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  transferDirection === 'bank-to-shell'
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Withdraw to Shell 🐚
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Amount to Transfer:</span>
              <span className="text-blue-700 font-black">{currency}{transferAmount.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max={maxTransferrable}
              step="5"
              value={transferAmount}
              onChange={(e) => setTransferAmount(parseFloat(e.target.value) || 0)}
              disabled={maxTransferrable <= 0}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold">
              <span>{currency}0</span>
              <span>Max: {currency}{maxTransferrable.toFixed(2)}</span>
            </div>
          </div>

          {/* Quick preset buttons */}
          <div className="flex gap-2">
            {[10, 25, 50, maxTransferrable].map((amt, i) => (
              <button
                key={i}
                type="button"
                disabled={amt > maxTransferrable || amt <= 0}
                onClick={() => setTransferAmount(amt)}
                className="flex-1 py-1 bg-white hover:bg-slate-100 disabled:opacity-30 border rounded-lg text-xs font-black text-slate-700 transition-all cursor-pointer"
              >
                {i === 3 ? 'Max' : `${currency}${amt}`}
              </button>
            ))}
          </div>
        </div>

        {/* INTEREST PROJECTION BOX */}
        <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 flex items-center justify-between text-xs font-bold text-emerald-950">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <p className="font-extrabold text-emerald-900">Estimated Annual Bank Interest:</p>
              <p className="text-[10px] text-emerald-700 font-normal">Based on 4% youth compounding</p>
            </div>
          </div>
          <span className="text-base font-black text-emerald-800">
            +{currency}{estimatedYearlyInterest.toFixed(2)} / yr
          </span>
        </div>

        {/* CONFIRM BUTTON */}
        <button
          type="button"
          disabled={transferAmount <= 0 || transferAmount > maxTransferrable}
          onClick={handleTransfer}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-black text-xs py-3.5 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
        >
          <Building2 className="w-4 h-4" />
          <span>
            {transferDirection === 'shell-to-bank'
              ? `Confirm Transfer of ${currency}${transferAmount.toFixed(2)} to Bank 🏦`
              : `Withdraw ${currency}${transferAmount.toFixed(2)} to Physical Shell 🐚`}
          </span>
        </button>

      </div>
    </div>
  );
};
