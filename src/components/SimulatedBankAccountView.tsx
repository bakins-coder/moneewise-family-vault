import React, { useState } from 'react';
import { GoalItem, ChildProfile } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';
import { 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRightLeft, 
  Sparkles, 
  Receipt, 
  Coins, 
  CheckCircle2, 
  Download, 
  Printer, 
  Lock, 
  Calculator, 
  DollarSign, 
  Calendar, 
  Clock, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Info,
  ChevronRight,
  RefreshCw,
  Wallet
} from 'lucide-react';

export interface BankTransactionRecord {
  id: string;
  date: string;
  type: 'deposit_from_shell' | 'withdraw_to_shell' | 'interest_payout' | 'initial_deposit';
  title: string;
  amount: number;
  goalTitle?: string;
  referenceNumber: string;
  balanceAfter: number;
}

interface SimulatedBankAccountViewProps {
  goals: GoalItem[];
  childProfile?: ChildProfile;
  childAge?: number;
  currency?: string;
  shellCashBalance?: number;
  onTransferGoalToBank: (goalId: string, newBankAmount: number, newShellCashAmount: number) => void;
  onUpdateGoal?: (updatedGoal: GoalItem) => void;
}

export const SimulatedBankAccountView: React.FC<SimulatedBankAccountViewProps> = ({
  goals,
  childProfile,
  childAge = 10,
  currency = '$',
  shellCashBalance = 150,
  onTransferGoalToBank,
  onUpdateGoal
}) => {
  const mascotName = getMascotName(childAge);
  const childName = childProfile?.name || 'Maya';

  // Bank Info Constants
  const BANK_NAME = 'Tortoise First Youth High-Yield Bank';
  const ROUTING_NUMBER = '021000021';
  const ACCOUNT_NUMBER = '8839-4821-09';
  const APY_RATE = 0.0425; // 4.25% APY

  // Calculate totals from goals
  const totalGoalBankAmount = goals.reduce((acc, g) => acc + (g.inBankAmount || 0), 0);
  const totalGoalShellAmount = goals.reduce((acc, g) => acc + Math.max(0, g.currentAmount - (g.inBankAmount || 0)), 0);

  // Bank State
  const [generalBankReserve, setGeneralBankReserve] = useState<number>(45.00);
  const [totalInterestAccrued, setTotalInterestAccrued] = useState<number>(3.82);
  const [transactions, setTransactions] = useState<BankTransactionRecord[]>([
    {
      id: 'tx-001',
      date: '2026-08-01',
      type: 'initial_deposit',
      title: 'Initial Tortoise Bank Link',
      amount: 100.00,
      referenceNumber: 'TXN-TB-89211',
      balanceAfter: 100.00
    },
    {
      id: 'tx-002',
      date: '2026-08-10',
      type: 'deposit_from_shell',
      title: 'Shell Vault Transfer (Explorer Camera)',
      amount: 40.00,
      goalTitle: 'Explorer Camera',
      referenceNumber: 'TXN-TB-91204',
      balanceAfter: 140.00
    },
    {
      id: 'tx-003',
      date: '2026-08-15',
      type: 'interest_payout',
      title: 'Monthly +4.25% APY Compounded Interest Credit',
      amount: 0.49,
      referenceNumber: 'INT-PAY-202608',
      balanceAfter: 140.49
    }
  ]);

  // Active view tab inside simulated bank
  const [bankSubTab, setBankSubTab] = useState<'overview' | 'transfer' | 'interest-calculator' | 'statements'>('overview');

  // Transfer Form State
  const [selectedGoalId, setSelectedGoalId] = useState<string>(goals[0]?.id || '');
  const [transferType, setTransferType] = useState<'shell_to_bank' | 'bank_to_shell'>('shell_to_bank');
  const [transferAmountInput, setTransferAmountInput] = useState<string>('25');
  const [transferNote, setTransferNote] = useState<string>('Periodic safe-keeping from Tortoise Shell to Bank');
  const [lastReceipt, setLastReceipt] = useState<BankTransactionRecord | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);

  // Interest Projection Calculator State
  const [calcMonths, setCalcMonths] = useState<number>(12);
  const [calcCustomBalance, setCalcCustomBalance] = useState<number>(totalGoalBankAmount + generalBankReserve || 150);

  // Computed Bank Balances
  const totalInBankVault = totalGoalBankAmount + generalBankReserve;
  const currentSelectedGoal = goals.find(g => g.id === selectedGoalId) || goals[0];
  const goalInBank = currentSelectedGoal?.inBankAmount || 0;
  const goalInShell = currentSelectedGoal ? Math.max(0, currentSelectedGoal.currentAmount - goalInBank) : 0;
  const maxAllowedTransfer = transferType === 'shell_to_bank' ? goalInShell : goalInBank;

  // Interest Calculations
  const dailyInterest = (totalInBankVault * APY_RATE) / 365;
  const monthlyEstimatedInterest = (totalInBankVault * APY_RATE) / 12;
  const yearlyEstimatedInterest = totalInBankVault * APY_RATE;

  // Execute Transfer between Tortoise Bank Shell and Simulated External Bank
  const handleExecuteTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(transferAmountInput);
    if (isNaN(amt) || amt <= 0 || !currentSelectedGoal) return;

    if (amt > maxAllowedTransfer) {
      alert(`Transfer amount exceeds available balance (${currency}${maxAllowedTransfer.toFixed(2)})`);
      return;
    }

    let newBank = goalInBank;
    let newShell = goalInShell;

    if (transferType === 'shell_to_bank') {
      newBank = goalInBank + amt;
      newShell = Math.max(0, goalInShell - amt);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#38bdf8', '#10b981', '#fbbf24']
      });
      speakAjapaWisdom(
        `Transferred ${currency}${amt.toFixed(2)} from your physical Tortoise Shell to ${BANK_NAME} for ${currentSelectedGoal.title}. It is now earning +4.25% APY interest!`
      );
    } else {
      newBank = Math.max(0, goalInBank - amt);
      newShell = goalInShell + amt;
      speakAjapaWisdom(
        `Withdrew ${currency}${amt.toFixed(2)} from your external bank account back to your physical Tortoise Shell bedroom drawer.`
      );
    }

    // Update Goal amounts in app state
    onTransferGoalToBank(currentSelectedGoal.id, newBank, newShell);

    // Record Transaction
    const newTx: BankTransactionRecord = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type: transferType === 'shell_to_bank' ? 'deposit_from_shell' : 'withdraw_to_shell',
      title: transferType === 'shell_to_bank' 
        ? `Deposit to Bank Vault (${currentSelectedGoal.title})`
        : `Withdrawal to Shell Drawer (${currentSelectedGoal.title})`,
      amount: amt,
      goalTitle: currentSelectedGoal.title,
      referenceNumber: `TXN-TB-${Math.floor(100000 + Math.random() * 900000)}`,
      balanceAfter: totalInBankVault + (transferType === 'shell_to_bank' ? amt : -amt)
    };

    setTransactions(prev => [newTx, ...prev]);
    setLastReceipt(newTx);
    setShowReceiptModal(true);
    setTransferAmountInput('20');
  };

  // Simulate Monthly Interest Payout (Claim Interest)
  const handleSimulateMonthlyInterestPayout = () => {
    if (totalInBankVault <= 0) return;

    const monthlyInterest = parseFloat(((totalInBankVault * APY_RATE) / 12).toFixed(2)) || 0.25;
    setGeneralBankReserve(prev => prev + monthlyInterest);
    setTotalInterestAccrued(prev => prev + monthlyInterest);

    const interestTx: BankTransactionRecord = {
      id: `tx-int-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type: 'interest_payout',
      title: `Monthly +${(APY_RATE * 100).toFixed(2)}% APY Compounded Interest Payout`,
      amount: monthlyInterest,
      referenceNumber: `INT-PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      balanceAfter: totalInBankVault + monthlyInterest
    };

    setTransactions(prev => [interestTx, ...prev]);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#10b981', '#34d399', '#f59e0b', '#38bdf8']
    });

    speakAjapaWisdom(
      `Congratulations! You earned ${currency}${monthlyInterest.toFixed(2)} in monthly compound interest from your Tortoise Bank vault. That is free money created purely by patience!`
    );
  };

  return (
    <div className="space-y-6">
      
      {/* 1. OFFICIAL EXTERNAL BANK HEADER CARD */}
      <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white border-2 border-blue-500/40 shadow-2xl relative overflow-hidden">
        
        {/* Background Bank Watermark & Glow */}
        <div className="absolute -right-10 -bottom-10 opacity-10 text-white pointer-events-none text-9xl font-serif">
          🏛️
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Left: Bank Name & Account Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/30 border border-blue-400/50 flex items-center justify-center text-2xl shadow-inner">
                🏛️
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white font-serif">
                    {BANK_NAME}
                  </h2>
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    FDIC Insured $250k
                  </span>
                </div>
                <p className="text-xs text-blue-200/90 font-medium">
                  Official Youth High-Yield Sinking Fund · Linked to Physical Tortoise Shell
                </p>
              </div>
            </div>

            {/* Account Credentials Strip */}
            <div className="flex flex-wrap gap-2 text-[11px] text-slate-300 font-mono">
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
                Account Holder: <strong className="text-white">{childName} (Youth Custodial)</strong>
              </span>
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
                Routing #: <strong className="text-white">{ROUTING_NUMBER}</strong>
              </span>
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
                Account #: <strong className="text-white">{ACCOUNT_NUMBER}</strong>
              </span>
            </div>
          </div>

          {/* Right: Live APY & Quick Simulated Interest Claim Button */}
          <div className="bg-blue-900/60 border border-blue-400/30 rounded-2xl p-4 flex flex-col items-center sm:items-end justify-center gap-2 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-200 uppercase tracking-wider">High-Yield Interest Rate</span>
              <span className="bg-amber-400 text-slate-950 text-xs font-black px-2 py-0.5 rounded-md shadow-xs animate-pulse">
                +{(APY_RATE * 100).toFixed(2)}% APY
              </span>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-emerald-300 font-serif">
                +{currency}{monthlyEstimatedInterest.toFixed(2)} <span className="text-xs font-sans text-emerald-200">/ month</span>
              </p>
              <p className="text-[10px] text-blue-200/80">Est. +{currency}{yearlyEstimatedInterest.toFixed(2)} annual interest growth</p>
            </div>
            <button
              type="button"
              onClick={handleSimulateMonthlyInterestPayout}
              className="mt-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulate Monthly Interest Payout</span>
            </button>
          </div>

        </div>

        {/* 3 Major Balances Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-blue-800/60">
          
          <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-blue-200">
              <span>🏦 Total in Bank Vault</span>
              <Building2 className="w-4 h-4 text-blue-300" />
            </div>
            <p className="text-2xl font-black text-white font-serif">{currency}{totalInBankVault.toFixed(2)}</p>
            <p className="text-[10px] text-blue-200/70">Across {goals.length} Want Cards + Reserve</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-amber-200">
              <span>🐚 Tortoise Shell Drawer Cash</span>
              <Coins className="w-4 h-4 text-amber-300" />
            </div>
            <p className="text-2xl font-black text-amber-300 font-serif">{currency}{totalGoalShellAmount.toFixed(2)}</p>
            <p className="text-[10px] text-amber-200/70">Physical cash in bedroom bank</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-emerald-200">
              <span>📈 Lifetime Interest Earned</span>
              <TrendingUp className="w-4 h-4 text-emerald-300" />
            </div>
            <p className="text-2xl font-black text-emerald-300 font-serif">+{currency}{totalInterestAccrued.toFixed(2)}</p>
            <p className="text-[10px] text-emerald-200/70">Passive compound money earned</p>
          </div>

        </div>

      </div>

      {/* 2. SUB-NAVIGATION TABS */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl font-bold text-xs">
        <button
          type="button"
          onClick={() => setBankSubTab('overview')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            bankSubTab === 'overview'
              ? 'bg-white text-blue-900 shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4 text-blue-600" />
          <span>Vault Overview & Allocations</span>
        </button>

        <button
          type="button"
          onClick={() => setBankSubTab('transfer')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            bankSubTab === 'transfer'
              ? 'bg-white text-blue-900 shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ArrowRightLeft className="w-4 h-4 text-indigo-600" />
          <span>Transfer Money (Shell ↔ Bank)</span>
        </button>

        <button
          type="button"
          onClick={() => setBankSubTab('interest-calculator')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            bankSubTab === 'interest-calculator'
              ? 'bg-white text-blue-900 shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4 text-emerald-600" />
          <span>Interest Calculator & APY</span>
        </button>

        <button
          type="button"
          onClick={() => setBankSubTab('statements')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            bankSubTab === 'statements'
              ? 'bg-white text-blue-900 shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Receipt className="w-4 h-4 text-slate-600" />
          <span>Statement & History ({transactions.length})</span>
        </button>
      </div>

      {/* 3. TAB CONTENT: OVERVIEW & GOAL ALLOCATIONS */}
      {bankSubTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Mascot Wisdom Callout */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-3xl border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MascotAvatar childAge={childAge} size="md" className="shrink-0" />
              <div>
                <p className="text-xs font-extrabold text-blue-950">
                  {mascotName}'s Bank Wisdom: "Why Keep Medium & Long-Term Money in the Bank?"
                </p>
                <p className="text-xs text-blue-900/80 leading-relaxed mt-0.5">
                  Physical coins in your Tortoise Shell look nice, but they don't grow on their own. By periodically moving funds into your <strong>{BANK_NAME}</strong> account, the bank pays you <strong>+4.25% APY compound interest</strong> every month!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakAjapaWisdom(`Why keep money in the bank? Physical cash in your bedroom does not grow. In the bank, your money earns 4.25% APY compound interest while remaining protected by FDIC insurance!`)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-black px-4 py-2 rounded-xl shrink-0 cursor-pointer shadow-xs"
            >
              Listen to Wisdom 🔊
            </button>
          </div>

          {/* Goals Bank vs Shell Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map((goal) => {
              const currentGoalAmount = goal.currentAmount || 0;
              const targetGoalCost = goal.targetCost || 1;
              const inBank = goal.inBankAmount || 0;
              const inShell = Math.max(0, currentGoalAmount - inBank);
              const bankPercent = currentGoalAmount > 0 ? Math.round((inBank / currentGoalAmount) * 100) : 0;
              const annualGoalInterest = inBank * APY_RATE;

              return (
                <div key={goal.id} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4 hover:border-blue-300 transition-all">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{goal.icon || '🎯'}</span>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm truncate max-w-[150px]">{goal.title}</h4>
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                          {goal.termType === 'long-term' ? '🏔️ Long Term' : '🍃 Medium Term'}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-black text-slate-700 font-serif">
                      {currency}{currentGoalAmount.toFixed(2)} / {currency}{targetGoalCost.toFixed(2)}
                    </span>
                  </div>

                  {/* Dual Balance Visual Bars */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    <div className="bg-amber-50 p-2.5 rounded-2xl border border-amber-200 space-y-0.5">
                      <div className="flex items-center justify-between text-[10px] text-amber-900">
                        <span>🐚 Physical Shell</span>
                      </div>
                      <p className="text-base font-black text-amber-900 font-serif">{currency}{inShell.toFixed(2)}</p>
                      <p className="text-[9px] text-amber-700 font-medium">Ready cash at home</p>
                    </div>

                    <div className="bg-blue-50 p-2.5 rounded-2xl border border-blue-200 space-y-0.5">
                      <div className="flex items-center justify-between text-[10px] text-blue-900">
                        <span>🏦 Bank Vault</span>
                      </div>
                      <p className="text-base font-black text-blue-900 font-serif">{currency}{inBank.toFixed(2)}</p>
                      <p className="text-[9px] text-emerald-700 font-bold">+{currency}{annualGoalInterest.toFixed(2)}/yr int.</p>
                    </div>
                  </div>

                  {/* Vault Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>Safe in Bank Vault: {bankPercent}%</span>
                      <span>{currency}{inBank.toFixed(2)} of {currency}{currentGoalAmount.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                      <div className="bg-blue-600 h-full transition-all" style={{ width: `${bankPercent}%` }} />
                      <div className="bg-amber-400 h-full transition-all" style={{ width: `${100 - bankPercent}%` }} />
                    </div>
                  </div>

                  {/* Quick Action */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGoalId(goal.id);
                      setTransferAmountInput(Math.min(inShell, 25).toString());
                      setBankSubTab('transfer');
                    }}
                    className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-black text-xs rounded-xl border border-blue-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5 text-blue-600" />
                    <span>Transfer to / from Bank</span>
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* 4. TAB CONTENT: TRANSFER ENGINE (SHELL ↔ EXTERNAL BANK) */}
      {bankSubTab === 'transfer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Transfer Form Box */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="border-b pb-3">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-blue-600" />
                <span>Move Money: Physical Shell ↔ Bank Account</span>
              </h3>
              <p className="text-xs text-slate-500">
                Seamlessly move cash between your bedroom Tortoise Bank and your external youth bank account.
              </p>
            </div>

            <form onSubmit={handleExecuteTransfer} className="space-y-4">
              
              {/* Select Goal */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700">Select Want Card / Dream Goal:</label>
                <select
                  value={selectedGoalId}
                  onChange={(e) => setSelectedGoalId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-blue-500 cursor-pointer"
                >
                  {goals.map(g => (
                    <option key={g.id} value={g.id}>
                      {g.icon} {g.title} (Total: {currency}{g.currentAmount.toFixed(2)} | Bank: {currency}{(g.inBankAmount || 0).toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>

              {/* Transfer Direction Toggle */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700">Transfer Direction:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTransferType('shell_to_bank');
                      setTransferAmountInput(Math.min(goalInShell, 25).toString());
                    }}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      transferType === 'shell_to_bank'
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-black text-xs text-blue-700">
                      <span>🐚 ➔ 🏦 Deposit to Bank</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Move physical cash to earn +4.25% APY interest
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTransferType('bank_to_shell');
                      setTransferAmountInput(Math.min(goalInBank, 25).toString());
                    }}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      transferType === 'bank_to_shell'
                        ? 'border-amber-500 bg-amber-50/70 text-amber-950 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-black text-xs text-amber-700">
                      <span>🏦 ➔ 🐚 Withdraw to Shell</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Cash out ready for store purchase
                    </p>
                  </button>
                </div>
              </div>

              {/* Transfer Amount Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-slate-700">Transfer Amount:</span>
                  <span className="text-blue-700 font-serif">
                    Available: {currency}{maxAllowedTransfer.toFixed(2)}
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                    {currency}
                  </span>
                  <input
                    type="number"
                    min="1"
                    max={maxAllowedTransfer}
                    step="0.5"
                    value={transferAmountInput}
                    onChange={(e) => setTransferAmountInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-8 pr-3 py-2.5 text-base font-black text-slate-900 focus:outline-blue-500"
                    placeholder="25.00"
                  />
                </div>

                {/* Quick Presets */}
                <div className="flex gap-2 pt-1">
                  {[5, 10, 25, 50, maxAllowedTransfer].map((amt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={amt > maxAllowedTransfer || amt <= 0}
                      onClick={() => setTransferAmountInput(amt.toString())}
                      className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 rounded-lg text-xs font-black text-slate-700 transition-all cursor-pointer"
                    >
                      {idx === 4 ? 'Max' : `${currency}${amt}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Purpose / Memo */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700">Memo / Transaction Purpose:</label>
                <input
                  type="text"
                  value={transferNote}
                  onChange={(e) => setTransferNote(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-blue-500"
                  placeholder="e.g. Sinking fund safe-keeping for Lego"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={parseFloat(transferAmountInput) <= 0 || parseFloat(transferAmountInput) > maxAllowedTransfer}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {transferType === 'shell_to_bank'
                    ? `Deposit ${currency}${transferAmountInput || '0'} into ${BANK_NAME}`
                    : `Withdraw ${currency}${transferAmountInput || '0'} into Tortoise Shell Drawer`}
                </span>
              </button>
            </form>
          </div>

          {/* Right Info: Live Transfer Preview & Receipt Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-black uppercase text-blue-300">Live Transfer Route</span>
                </div>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">
                  Instant Internal Wire
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center bg-slate-800/60 p-3 rounded-2xl">
                  <span className="text-slate-400">Origin Account:</span>
                  <strong className="text-amber-300 font-serif">
                    {transferType === 'shell_to_bank' ? 'Physical Tortoise Shell Drawer' : `${BANK_NAME} Vault`}
                  </strong>
                </div>

                <div className="flex justify-between items-center bg-slate-800/60 p-3 rounded-2xl">
                  <span className="text-slate-400">Destination:</span>
                  <strong className="text-emerald-300 font-serif">
                    {transferType === 'shell_to_bank' ? `${BANK_NAME} Vault` : 'Physical Tortoise Shell Drawer'}
                  </strong>
                </div>

                <div className="flex justify-between items-center bg-slate-800/60 p-3 rounded-2xl">
                  <span className="text-slate-400">Goal Target:</span>
                  <strong className="text-white">{currentSelectedGoal?.title}</strong>
                </div>

                <div className="flex justify-between items-center bg-slate-800/60 p-3 rounded-2xl">
                  <span className="text-slate-400">New Goal Bank Balance:</span>
                  <strong className="text-blue-300 font-serif text-sm">
                    {currency}{(goalInBank + (transferType === 'shell_to_bank' ? parseFloat(transferAmountInput) || 0 : -(parseFloat(transferAmountInput) || 0))).toFixed(2)}
                  </strong>
                </div>
              </div>

              <div className="p-3 bg-blue-950/80 rounded-2xl border border-blue-800/60 text-[11px] text-blue-200/90 leading-relaxed">
                🔒 Protected by 256-bit bank simulation encryption and FDIC youth co-signer policies.
              </div>
            </div>
          </div>

        </div>
      )}

      {/* 5. TAB CONTENT: COMPOUND INTEREST SIMULATOR */}
      {bankSubTab === 'interest-calculator' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
            <div>
              <h3 className="font-black text-slate-900 text-lg flex items-center gap-2 font-serif">
                <Calculator className="w-5 h-5 text-emerald-600" />
                <span>Tortoise Bank Compound Interest & APY Visualizer</span>
              </h3>
              <p className="text-xs text-slate-500">
                See how holding money in your external bank account creates free wealth through compound interest.
              </p>
            </div>
            <div className="bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 text-xs font-black text-emerald-800 flex items-center gap-1.5">
              <span>Rate:</span>
              <span className="text-emerald-700 bg-white px-2 py-0.5 rounded-md border border-emerald-200">
                +{(APY_RATE * 100).toFixed(2)}% APY
              </span>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-200">
            
            {/* Slider 1: Balance */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black text-slate-800">
                <span>Vault Balance to Simulate:</span>
                <span className="text-blue-700 text-base font-serif">{currency}{calcCustomBalance.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="20"
                max="2000"
                step="10"
                value={calcCustomBalance}
                onChange={(e) => setCalcCustomBalance(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>{currency}20</span>
                <span>{currency}500</span>
                <span>{currency}1,000</span>
                <span>{currency}2,000</span>
              </div>
            </div>

            {/* Slider 2: Horizon Months */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black text-slate-800">
                <span>Time in Bank Vault:</span>
                <span className="text-emerald-700 text-base font-serif">{calcMonths} Months</span>
              </div>
              <input
                type="range"
                min="1"
                max="36"
                step="1"
                value={calcMonths}
                onChange={(e) => setCalcMonths(parseInt(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>1 Month</span>
                <span>6 Months</span>
                <span>1 Year (12m)</span>
                <span>3 Years (36m)</span>
              </div>
            </div>

          </div>

          {/* Projection Comparison Cards */}
          {(() => {
            const monthlyRate = APY_RATE / 12;
            const compoundedFinal = calcCustomBalance * Math.pow(1 + monthlyRate, calcMonths);
            const totalEarnedInterest = compoundedFinal - calcCustomBalance;
            const standardBankInterest = (calcCustomBalance * 0.0005 * (calcMonths / 12));

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Physical Shell (0% interest) */}
                <div className="bg-amber-50/70 p-5 rounded-3xl border border-amber-200 space-y-2">
                  <span className="text-2xl">🐚</span>
                  <h4 className="font-extrabold text-xs text-amber-950 uppercase">Physical Shell / Bedroom</h4>
                  <p className="text-2xl font-black text-amber-900 font-serif">{currency}{calcCustomBalance.toFixed(2)}</p>
                  <p className="text-[11px] text-amber-800 font-bold">Interest Earned: {currency}0.00</p>
                  <p className="text-[10px] text-slate-500">Physical cash in jars does not generate interest growth.</p>
                </div>

                {/* Standard Traditional Bank (0.05% APY) */}
                <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 space-y-2">
                  <span className="text-2xl">🏦</span>
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase">Standard Checking (0.05%)</h4>
                  <p className="text-2xl font-black text-slate-800 font-serif">{currency}{(calcCustomBalance + standardBankInterest).toFixed(2)}</p>
                  <p className="text-[11px] text-slate-600 font-bold">Interest Earned: +{currency}{standardBankInterest.toFixed(2)}</p>
                  <p className="text-[10px] text-slate-400">Traditional low-yield brick-and-mortar rate.</p>
                </div>

                {/* Tortoise First Youth High-Yield Bank (4.25% APY) */}
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-3xl border-2 border-emerald-400 space-y-2 shadow-xs">
                  <span className="text-2xl">🐢⚡</span>
                  <h4 className="font-black text-xs text-emerald-950 uppercase">Tortoise Bank (+4.25% APY)</h4>
                  <p className="text-2xl font-black text-emerald-900 font-serif">{currency}{compoundedFinal.toFixed(2)}</p>
                  <p className="text-[11px] text-emerald-800 font-black">
                    Compound Interest: +{currency}{totalEarnedInterest.toFixed(2)}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-medium">
                    Compounded monthly on your savings sinking fund!
                  </p>
                </div>

              </div>
            );
          })()}

        </div>
      )}

      {/* 6. TAB CONTENT: BANK STATEMENTS & TRANSACTION HISTORY */}
      {bankSubTab === 'statements' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
            <div>
              <h3 className="font-black text-slate-900 text-lg flex items-center gap-2 font-serif">
                <Receipt className="w-5 h-5 text-slate-700" />
                <span>Simulated Bank Account Statement</span>
              </h3>
              <p className="text-xs text-slate-500">
                Official record of deposits from physical shell, withdrawals, and monthly interest credits.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                alert(`Printing ${BANK_NAME} statement for ${childName}...`);
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Official Statement</span>
            </button>
          </div>

          {/* Statement Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] font-black uppercase text-slate-400">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Transaction Description</th>
                  <th className="py-2.5 px-3">Reference ID</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                  <th className="py-2.5 px-3 text-right">Vault Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {transactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">{tx.date}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="text-base">
                          {tx.type === 'interest_payout' ? '📈' : tx.type === 'deposit_from_shell' ? '🏦' : '🐚'}
                        </span>
                        <div>
                          <p className="font-extrabold text-slate-900">{tx.title}</p>
                          {tx.goalTitle && (
                            <p className="text-[10px] text-blue-600 font-bold">Goal: {tx.goalTitle}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-400 font-mono text-[10px]">{tx.referenceNumber}</td>
                    <td className={`py-3 px-3 text-right font-black font-serif ${
                      tx.type === 'withdraw_to_shell' ? 'text-rose-600' : 'text-emerald-600'
                    }`}>
                      {tx.type === 'withdraw_to_shell' ? '-' : '+'}{currency}{tx.amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right font-black text-slate-800 font-serif">
                      {currency}{tx.balanceAfter.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. RECEIPT MODAL UPON TRANSFER */}
      {showReceiptModal && lastReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border-4 border-blue-400 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl mx-auto shadow-inner">
                ✓
              </div>
              <h3 className="font-black text-slate-900 text-base font-serif">Transfer Successful!</h3>
              <p className="text-xs text-slate-500">{BANK_NAME}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Ref #:</span>
                <span className="font-bold text-slate-800">{lastReceipt.referenceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date:</span>
                <span className="font-bold text-slate-800">{lastReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Amount:</span>
                <span className="font-black text-emerald-600 text-sm font-serif">
                  {currency}{lastReceipt.amount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-emerald-700">COMPLETED / EARNING APY</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowReceiptModal(false)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md cursor-pointer transition-all active:scale-95"
            >
              Done & View Vault
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
