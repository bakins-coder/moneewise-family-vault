import React, { useState } from 'react';
import { LedgerEntry, MoneyPlanCard, BudgetItem, ChildProfile } from '../types';
import { formatCurrency } from '../utils/currencyUtils';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { BudgetPlannerSection } from './BudgetPlannerSection';
import { 
  BookOpen, 
  PlusCircle, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Calculator, 
  Sparkles, 
  Volume2, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  DollarSign, 
  ShieldAlert, 
  Scale, 
  Filter, 
  Search, 
  UserCheck, 
  Trash2, 
  Briefcase, 
  Layers,
  Coins,
  Receipt
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LedgerAndPlannerProps {
  childProfile?: ChildProfile;
  ledger?: LedgerEntry[];
  onAddLedgerEntry?: (entry: Omit<LedgerEntry, 'id'>) => void;
  onDeleteLedgerEntry?: (id: string) => void;
  onToggleApproval?: (id: string) => void;
  budgetPlan?: MoneyPlanCard;
  onUpdateBudgetPlan?: (plan: MoneyPlanCard) => void;
  isParentMode?: boolean;
  jars?: any[];
  onSpend?: (amount: number, jarId: string, description: string, category?: string) => void;
  childAge?: number;
  currencySymbol?: string;
  moneyPlanCards?: any;
  onSaveMoneyPlanCards?: (cards: any) => void;
}

export const LedgerAndPlanner: React.FC<LedgerAndPlannerProps> = ({
  childProfile,
  ledger = [],
  onAddLedgerEntry = (_entry: Omit<LedgerEntry, 'id'>) => {},
  onDeleteLedgerEntry,
  onToggleApproval,
  budgetPlan,
  onUpdateBudgetPlan,
  isParentMode = false,
  childAge: propAge,
  currencySymbol: propCurrency,
  moneyPlanCards,
  onSaveMoneyPlanCards
}) => {
  const childAge = propAge || childProfile?.age || 10;
  const mascotName = getMascotName(childAge);
  const currencySymbol = propCurrency || childProfile?.currency || '$';

  // Normalize budgetPlan from props or moneyPlanCards
  const resolvedBudgetPlan: MoneyPlanCard = (budgetPlan && typeof budgetPlan === 'object' && Array.isArray((budgetPlan as any).items))
    ? budgetPlan
    : (moneyPlanCards && typeof moneyPlanCards === 'object' && Array.isArray((moneyPlanCards as any).items))
      ? moneyPlanCards
      : (Array.isArray(moneyPlanCards) && moneyPlanCards[0]?.items)
        ? moneyPlanCards[0]
        : {
            id: 'plan-default',
            monthOrTitle: 'Monthly Money Plan',
            totalPlannedIncome: 50.0,
            notes: 'Every coin has a job!',
            items: []
          };

  const handleUpdatePlan = (plan: MoneyPlanCard) => {
    if (onUpdateBudgetPlan) {
      onUpdateBudgetPlan(plan);
    }
    if (onSaveMoneyPlanCards) {
      onSaveMoneyPlanCards(plan);
    }
  };

  const safePlan = resolvedBudgetPlan;
  const planItems = safePlan.items || [];

  const [activeTab, setActiveTab] = useState<'log-sheet' | 'planner' | 'master-ledger'>('log-sheet');

  // Quick Log Entry Form States
  const [earnDesc, setEarnDesc] = useState('');
  const [earnAmount, setEarnAmount] = useState('');
  const [earningMethod, setEarningMethod] = useState<'Cash Paper' | 'Coins'>('Cash Paper');
  const [earnCategory, setEarnCategory] = useState('Chore');
  const [earnDate, setEarnDate] = useState(new Date().toISOString().split('T')[0]);

  const [spentDesc, setSpentDesc] = useState('');
  const [spentAmount, setSpentAmount] = useState('');
  const [spentNeedOrWant, setSpentNeedOrWant] = useState<'Need' | 'Want'>('Need');
  const [spentPaymentMethod, setSpentPaymentMethod] = useState<'Coins' | 'Cash Paper'>('Coins');
  const [spentDate, setSpentDate] = useState(new Date().toISOString().split('T')[0]);

  // Filter & Search for Master Ledger
  const [filterType, setFilterType] = useState<'all' | 'earning' | 'spending'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Budget Planner Item Form State
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobCategory, setNewJobCategory] = useState<BudgetItem['category']>('Planned Need');
  const [newJobDesc, setNewJobDesc] = useState('');
  const [newJobPlannedAmount, setNewJobPlannedAmount] = useState('');

  // Handlers for Adding Earning Entry
  const handleAddEarning = (e: React.FormEvent) => {
    e.preventDefault();
    if (!earnDesc.trim() || !earnAmount || parseFloat(earnAmount) <= 0) return;

    onAddLedgerEntry({
      date: earnDate,
      description: earnDesc.trim(),
      amount: parseFloat(earnAmount),
      type: 'earning',
      category: earnCategory,
      paymentMethod: earningMethod,
      approvedByParent: true
    });

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    speakAjapaWisdom(`Awesome! Logged earning of ${formatCurrency(parseFloat(earnAmount), currencySymbol)} for ${earnDesc}. Great effort!`);

    setEarnDesc('');
    setEarnAmount('');
  };

  // Handlers for Adding Spent Entry
  const handleAddSpent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spentDesc.trim() || !spentAmount || parseFloat(spentAmount) <= 0) return;

    onAddLedgerEntry({
      date: spentDate,
      description: spentDesc.trim(),
      amount: parseFloat(spentAmount),
      type: 'spending',
      category: spentNeedOrWant,
      needOrWant: spentNeedOrWant,
      paymentMethod: spentPaymentMethod,
      worthItRating: 'great',
      approvedByParent: true
    });

    speakAjapaWisdom(`Logged expense of ${formatCurrency(parseFloat(spentAmount), currencySymbol)} for ${spentDesc}. Checked as a ${spentNeedOrWant}!`);

    setSpentDesc('');
    setSpentAmount('');
  };

  // Budget Planner Handlers
  const handleAddBudgetItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobTitle.trim() || !newJobPlannedAmount || parseFloat(newJobPlannedAmount) <= 0) return;

    const newItem: BudgetItem = {
      id: `budget-${Date.now()}`,
      title: newJobTitle.trim(),
      category: newJobCategory,
      jobDescription: newJobDesc.trim() || `Job: ${newJobTitle.trim()}`,
      plannedAmount: parseFloat(newJobPlannedAmount),
      actualAmountSpent: 0
    };

    handleUpdatePlan({
      ...safePlan,
      items: [...planItems, newItem]
    });

    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    speakAjapaWisdom(`Assigned job to your money! ${formatCurrency(parseFloat(newJobPlannedAmount), currencySymbol)} planned for ${newJobTitle}.`);

    setNewJobTitle('');
    setNewJobDesc('');
    setNewJobPlannedAmount('');
  };

  const handleDeleteBudgetItem = (id: string) => {
    handleUpdatePlan({
      ...safePlan,
      items: planItems.filter(item => item.id !== id)
    });
  };

  // Calculations
  const earningsList = ledger.filter(l => l.type === 'earning');
  const spentList = ledger.filter(l => l.type === 'spending');

  const totalEarnings = earningsList.reduce((sum, item) => sum + (item.amount || 0), 0);
  const totalSpent = spentList.reduce((sum, item) => sum + (item.amount || 0), 0);
  const netBalance = totalEarnings - totalSpent;

  // Budget Plan Calculations
  const totalPlannedAllocated = planItems.reduce((sum, item) => sum + (item.plannedAmount || 0), 0);
  const unassignedIncome = Math.max(0, (safePlan.totalPlannedIncome || 0) - totalPlannedAllocated);

  const filteredMasterLedger = ledger.filter(item => {
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesSearch = item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-amber-700/50">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/30 border border-amber-400/30 text-amber-200 text-xs font-bold">
              <Receipt className="w-4 h-4 text-amber-300" />
              <span>Money Log, Ledger & Planning Vault</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Money In, Money Out & Budget Planning 📜
            </h1>

            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
              Track daily chore earnings and gifts, record spent logs with Needs vs Wants tags, and assign specific jobs to every coin before you spend it!
            </p>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
              <button
                onClick={() => setActiveTab('log-sheet')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                  activeTab === 'log-sheet'
                    ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-md scale-105'
                    : 'bg-stone-800/80 text-amber-200 border-stone-700 hover:bg-stone-800'
                }`}
              >
                📝 Daily Earnings & Spent Logs
              </button>

              <button
                onClick={() => setActiveTab('planner')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                  activeTab === 'planner'
                    ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-md scale-105'
                    : 'bg-stone-800/80 text-amber-200 border-stone-700 hover:bg-stone-800'
                }`}
              >
                📐 Money Planning Card (Budget)
              </button>

              <button
                onClick={() => setActiveTab('master-ledger')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                  activeTab === 'master-ledger'
                    ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-md scale-105'
                    : 'bg-stone-800/80 text-amber-200 border-stone-700 hover:bg-stone-800'
                }`}
              >
                📊 Master Ledger Audit
              </button>
            </div>
          </div>

          {/* Running Balance Summary Box */}
          <div className="bg-amber-950/80 backdrop-blur-md p-5 rounded-3xl border border-amber-500/40 text-center shrink-0 flex flex-col items-center gap-2 min-w-[220px]">
            <MascotAvatar childAge={childAge} size="lg" showBadge={true} />
            <div>
              <p className="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider">Net Ledger Balance</p>
              <p className="text-2xl font-black text-white">{formatCurrency(netBalance, currencySymbol)}</p>
            </div>
            <div className="flex gap-2 text-[10px] font-bold text-amber-200/90 pt-1 border-t border-amber-800/60 w-full justify-between">
              <span>Earned: {formatCurrency(totalEarnings, currencySymbol)}</span>
              <span>Spent: {formatCurrency(totalSpent, currencySymbol)}</span>
            </div>
          </div>
        </div>
      </div>

      {activeTab === 'log-sheet' ? (
        /* Daily Side-by-Side Ledger Sheets (Matching User Screenshot Layout) */
        <div className="space-y-6">
          
          <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <MascotAvatar childAge={childAge} size="sm" />
              <div>
                <p className="font-extrabold text-amber-950">{mascotName}'s Ledger Guide</p>
                <p className="text-amber-900 text-[11px]">
                  Record your earnings on the left sheet and your purchases on the right sheet. Watch your Net Balance update automatically!
                </p>
              </div>
            </div>

            <button
              onClick={() => speakAjapaWisdom(`${mascotName} says: Keep track of every paper bill and coin coming in and going out! It builds true financial discipline.`)}
              className="p-2 rounded-xl bg-white text-amber-800 hover:bg-amber-100 border border-amber-300 shadow-2xs shrink-0"
              title="Listen to Advice"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* Side-by-Side Vintage Parchment Ledger Logs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* LEFT LOG SHEET: DAILY CHORES & GIFTS EARNING LOG */}
            <div className="bg-[#FAF6EE] rounded-3xl border-2 border-[#D4C3A3] p-5 shadow-md space-y-4 relative overflow-hidden">
              <div className="border-b-2 border-[#D4C3A3] pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-[#5C4028] uppercase tracking-wider flex items-center gap-2">
                    <ArrowUpRight className="w-5 h-5 text-emerald-700" />
                    <span>DAILY CHORES & GIFTS EARNING LOG</span>
                  </h3>
                  <p className="text-[10px] font-bold text-[#8C6D4F]">Money Coming In (+)</p>
                </div>
                <span className="text-xs font-black bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border border-emerald-300">
                  Total: {formatCurrency(totalEarnings, currencySymbol)}
                </span>
              </div>

              {/* Add Earning Entry Form */}
              <form onSubmit={handleAddEarning} className="bg-white/80 p-3 rounded-2xl border border-[#E2D5BE] space-y-2 text-xs">
                <p className="font-extrabold text-[#5C4028] text-[11px] flex items-center gap-1">
                  <PlusCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Log New Earning:</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Earning item (e.g., Tidied room, Watered plants)..."
                    value={earnDesc}
                    onChange={(e) => setEarnDesc(e.target.value)}
                    className="p-2 rounded-xl border border-[#D4C3A3] bg-amber-50/50 font-medium text-xs focus:outline-none focus:border-emerald-600"
                    required
                  />

                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="0.01"
                      placeholder={`Amount (${currencySymbol})`}
                      value={earnAmount}
                      onChange={(e) => setEarnAmount(e.target.value)}
                      className="w-full p-2 rounded-xl border border-[#D4C3A3] bg-amber-50/50 font-medium text-xs focus:outline-none focus:border-emerald-600"
                      required
                    />

                    <input
                      type="date"
                      value={earnDate}
                      onChange={(e) => setEarnDate(e.target.value)}
                      className="p-2 rounded-xl border border-[#D4C3A3] bg-amber-50/50 font-medium text-xs focus:outline-none focus:border-emerald-600 shrink-0"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-500">Type:</span>
                    <button
                      type="button"
                      onClick={() => setEarningMethod('Cash Paper')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                        earningMethod === 'Cash Paper' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      💵 Cash/Paper
                    </button>
                    <button
                      type="button"
                      onClick={() => setEarningMethod('Coins')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                        earningMethod === 'Coins' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      🪙 Coins/Gift
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs px-4 py-1.5 rounded-xl shadow-xs transition-all"
                  >
                    + Record Earned
                  </button>
                </div>
              </form>

              {/* Table Ledger Display Matching User Screenshot */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse bg-white rounded-2xl overflow-hidden border border-[#D4C3A3]">
                  <thead>
                    <tr className="bg-[#ECE2D0] text-[#4A321E] font-black border-b border-[#D4C3A3]">
                      <th className="p-2.5">EARNED</th>
                      <th className="p-2.5 text-center">💵 Cash</th>
                      <th className="p-2.5 text-center">🪙 Coins</th>
                      <th className="p-2.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {earningsList.map((item) => (
                      <tr key={item.id} className="border-b border-[#F0E6D2] hover:bg-[#FAF6EE]">
                        <td className="p-2.5 font-bold text-[#3B291A]">
                          <div>{item.description}</div>
                          <div className="text-[9px] text-[#8C6D4F] font-medium">{item.date} • {item.category}</div>
                        </td>
                        <td className="p-2.5 text-center font-semibold">
                          {item.paymentMethod === 'Cash Paper' ? formatCurrency(item.amount, currencySymbol) : '-'}
                        </td>
                        <td className="p-2.5 text-center font-semibold">
                          {item.paymentMethod === 'Coins' ? formatCurrency(item.amount, currencySymbol) : '-'}
                        </td>
                        <td className="p-2.5 text-right font-black text-emerald-700">
                          +{formatCurrency(item.amount, currencySymbol)}
                        </td>
                      </tr>
                    ))}

                    {earningsList.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-slate-400 font-medium">
                          No earning logs recorded yet. Add one above!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT LOG SHEET: DAILY PURCHASE & SPENT LOG */}
            <div className="bg-[#FAF6EE] rounded-3xl border-2 border-[#D4C3A3] p-5 shadow-md space-y-4 relative overflow-hidden">
              <div className="border-b-2 border-[#D4C3A3] pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-[#5C4028] uppercase tracking-wider flex items-center gap-2">
                    <ArrowDownLeft className="w-5 h-5 text-rose-700" />
                    <span>DAILY PURCHASE & SPENT LOG</span>
                  </h3>
                  <p className="text-[10px] font-bold text-[#8C6D4F]">Money Going Out (-)</p>
                </div>
                <span className="text-xs font-black bg-rose-100 text-rose-900 px-3 py-1 rounded-full border border-rose-300">
                  Total: {formatCurrency(totalSpent, currencySymbol)}
                </span>
              </div>

              {/* Add Spent Entry Form */}
              <form onSubmit={handleAddSpent} className="bg-white/80 p-3 rounded-2xl border border-[#E2D5BE] space-y-2 text-xs">
                <p className="font-extrabold text-[#5C4028] text-[11px] flex items-center gap-1">
                  <PlusCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Log New Expense:</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Spent item (e.g., Ice cream, Notebook)..."
                    value={spentDesc}
                    onChange={(e) => setSpentDesc(e.target.value)}
                    className="p-2 rounded-xl border border-[#D4C3A3] bg-amber-50/50 font-medium text-xs focus:outline-none focus:border-rose-600"
                    required
                  />

                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="0.01"
                      placeholder={`Amount (${currencySymbol})`}
                      value={spentAmount}
                      onChange={(e) => setSpentAmount(e.target.value)}
                      className="w-full p-2 rounded-xl border border-[#D4C3A3] bg-amber-50/50 font-medium text-xs focus:outline-none focus:border-rose-600"
                      required
                    />

                    <input
                      type="date"
                      value={spentDate}
                      onChange={(e) => setSpentDate(e.target.value)}
                      className="p-2 rounded-xl border border-[#D4C3A3] bg-amber-50/50 font-medium text-xs focus:outline-none focus:border-rose-600 shrink-0"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-500">Category:</span>
                    <button
                      type="button"
                      onClick={() => setSpentNeedOrWant('Need')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                        spentNeedOrWant === 'Need' ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      ✏️ Need
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpentNeedOrWant('Want')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                        spentNeedOrWant === 'Want' ? 'bg-rose-600 text-white border-rose-500' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      🍦 Want
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="bg-rose-700 hover:bg-rose-800 text-white font-black text-xs px-4 py-1.5 rounded-xl shadow-xs transition-all"
                  >
                    - Record Spent
                  </button>
                </div>
              </form>

              {/* Table Ledger Display Matching User Screenshot */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse bg-white rounded-2xl overflow-hidden border border-[#D4C3A3]">
                  <thead>
                    <tr className="bg-[#ECE2D0] text-[#4A321E] font-black border-b border-[#D4C3A3]">
                      <th className="p-2.5">SPENT</th>
                      <th className="p-2.5 text-center">✏️ Need</th>
                      <th className="p-2.5 text-center">🍦 Want</th>
                      <th className="p-2.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {spentList.map((item) => (
                      <tr key={item.id} className="border-b border-[#F0E6D2] hover:bg-[#FAF6EE]">
                        <td className="p-2.5 font-bold text-[#3B291A]">
                          <div>{item.description}</div>
                          <div className="text-[9px] text-[#8C6D4F] font-medium">{item.date}</div>
                        </td>
                        <td className="p-2.5 text-center font-semibold">
                          {item.needOrWant === 'Need' ? formatCurrency(item.amount, currencySymbol) : '-'}
                        </td>
                        <td className="p-2.5 text-center font-semibold">
                          {item.needOrWant === 'Want' ? formatCurrency(item.amount, currencySymbol) : '-'}
                        </td>
                        <td className="p-2.5 text-right font-black text-rose-700">
                          -{formatCurrency(item.amount, currencySymbol)}
                        </td>
                      </tr>
                    ))}

                    {spentList.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-slate-400 font-medium">
                          No expense logs recorded yet. Add one above!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      ) : activeTab === 'planner' ? (
        <BudgetPlannerSection
          childProfile={childProfile}
          budgetPlan={safePlan}
          onUpdateBudgetPlan={handleUpdatePlan}
          isParentMode={isParentMode}
        />
      ) : (
        /* Master Ledger Audit Table */
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900">Master Ledger Transaction Audit</h3>
              <p className="text-xs text-slate-500">Full audit log of earnings, gifts, and expenses for child & parent verification.</p>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-48">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-purple-600"
                />
              </div>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-purple-600"
              >
                <option value="all">All Logs</option>
                <option value="earning">Earnings Only</option>
                <option value="spending">Expenses Only</option>
              </select>
            </div>
          </div>

          {/* Master Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-black border-b border-slate-200">
                  <th className="p-3">Date</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Type / Category</th>
                  <th className="p-3">Method</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredMasterLedger.map((entry) => (
                  <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3 font-semibold text-slate-500">{entry.date}</td>
                    <td className="p-3 font-extrabold text-slate-900">{entry.description}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        entry.type === 'earning' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {entry.type === 'earning' ? 'Earning' : 'Spending'} ({entry.category || 'General'})
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 font-medium">{entry.paymentMethod || 'Coins'}</td>
                    <td className={`p-3 text-right font-black ${entry.type === 'earning' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {entry.type === 'earning' ? '+' : '-'}{formatCurrency(entry.amount, currencySymbol)}
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => onToggleApproval?.(entry.id)}
                        className={`p-1 rounded-lg border text-[10px] font-bold transition-all ${
                          entry.approvedByParent 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300' 
                            : 'bg-amber-50 text-amber-700 border-amber-300'
                        }`}
                        title="Click to toggle parent verification"
                      >
                        {entry.approvedByParent ? '✓ Verified' : 'Pending'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
