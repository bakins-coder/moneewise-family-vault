import React, { useState } from 'react';
import { 
  ShoppingBag, 
  PlusCircle, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Trash2, 
  ArrowRight, 
  HelpCircle, 
  BrainCircuit, 
  Scale, 
  Check, 
  X, 
  DollarSign, 
  Lightbulb, 
  Layers, 
  Clock, 
  ChevronRight,
  ShieldAlert,
  Flame,
  Star
} from 'lucide-react';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';

export interface BudgetItem {
  id: string;
  title: string;
  cost: number;
  category: 'need' | 'want';
  priorityRank: number; // 1 (highest) to 5 (lowest)
  allocatedAmount: number;
  isPurchased: boolean;
  notes?: string;
  createdAt: string;
}

interface SpendJarBudgetPlannerProps {
  currentSpendBalance?: number;
  currency?: string;
  onSpendFromJar?: (amount: number, description: string, category: 'need' | 'want') => void;
  onDepositToSpendJar?: (amount: number) => void;
}

const INITIAL_SPEND_BUDGET: BudgetItem[] = [
  {
    id: 'b-1',
    title: 'School Math Geometry Set & Ruler',
    cost: 6.50,
    category: 'need',
    priorityRank: 1,
    allocatedAmount: 6.50,
    isPurchased: false,
    notes: 'Required for Tuesday geometry class.',
    createdAt: '2026-08-20'
  },
  {
    id: 'b-2',
    title: 'Emergency Bus/Transit Token',
    cost: 3.50,
    category: 'need',
    priorityRank: 2,
    allocatedAmount: 3.50,
    isPurchased: false,
    notes: 'Safety backup in backpack.',
    createdAt: '2026-08-21'
  },
  {
    id: 'b-3',
    title: 'Ajapa Adventure Comic Issue #3',
    cost: 8.00,
    category: 'want',
    priorityRank: 3,
    allocatedAmount: 8.00,
    isPurchased: false,
    notes: 'Short term reward want after finishing homework.',
    createdAt: '2026-08-21'
  },
  {
    id: 'b-4',
    title: 'Fruit Smoothie Treat after Soccer',
    cost: 4.50,
    category: 'want',
    priorityRank: 4,
    allocatedAmount: 0,
    isPurchased: false,
    notes: 'Discretionary weekend treat.',
    createdAt: '2026-08-21'
  }
];

export const SpendJarBudgetPlanner: React.FC<SpendJarBudgetPlannerProps> = ({
  currentSpendBalance = 0,
  currency = '$',
  onSpendFromJar,
  onDepositToSpendJar
}) => {
  const safeSpendBalance = typeof currentSpendBalance === 'number' && !isNaN(currentSpendBalance) ? currentSpendBalance : 0;

  // Local Budget List State with LocalStorage Persistence
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('moneewise_spend_budget_items');
    return saved ? JSON.parse(saved) : INITIAL_SPEND_BUDGET;
  });

  // New Item Modal / Form State
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCost, setNewCost] = useState('');
  const [newCategory, setNewCategory] = useState<'need' | 'want'>('need');
  const [newPriority, setNewPriority] = useState<number>(2);
  const [newNotes, setNewNotes] = useState('');

  // Active Critical Reasoning Modal
  const [showCriticalReasoningModal, setShowCriticalReasoningModal] = useState(false);
  const [criticalReasoningContext, setCriticalReasoningContext] = useState<string>('');

  // Save to localStorage whenever items change
  const updateBudgetItems = (items: BudgetItem[]) => {
    setBudgetItems(items);
    localStorage.setItem('moneewise_spend_budget_items', JSON.stringify(items));
  };

  // Calculations
  const needsItems = budgetItems.filter(i => i.category === 'need' && !i.isPurchased);
  const wantsItems = budgetItems.filter(i => i.category === 'want' && !i.isPurchased);
  const purchasedItems = budgetItems.filter(i => i.isPurchased);

  const totalNeedsCost = needsItems.reduce((acc, i) => acc + (i.cost || 0), 0);
  const totalWantsCost = wantsItems.reduce((acc, i) => acc + (i.cost || 0), 0);
  const totalPlannedCost = totalNeedsCost + totalWantsCost;

  // Unallocated / Available Spend Jar Balance
  const totalAllocated = budgetItems.filter(i => !i.isPurchased).reduce((acc, i) => acc + (i.allocatedAmount || 0), 0);
  const unassignedSpendBalance = Math.max(0, safeSpendBalance - totalAllocated);

  // Critical Reasoning Analysis: Does Spend Jar cover Needs first?
  const canCoverAllNeeds = safeSpendBalance >= totalNeedsCost;
  const deficitAfterNeeds = Math.max(0, totalNeedsCost - safeSpendBalance);
  const remainingForWants = Math.max(0, safeSpendBalance - totalNeedsCost);
  const deficitForWants = Math.max(0, totalWantsCost - remainingForWants);

  // Handle Add Item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCost) return;
    const costVal = parseFloat(newCost);
    if (isNaN(costVal) || costVal <= 0) return;

    const newItem: BudgetItem = {
      id: `b-${Date.now()}`,
      title: newTitle.trim(),
      cost: costVal,
      category: newCategory,
      priorityRank: newPriority,
      allocatedAmount: 0,
      isPurchased: false,
      notes: newNotes.trim() || undefined,
      createdAt: new Date().toISOString().split('T')[0]
    };

    const updated = [...budgetItems, newItem];
    updateBudgetItems(updated);
    setNewTitle('');
    setNewCost('');
    setNewNotes('');
    setIsAddingItem(false);

    speakAjapaWisdom(`Added ${newItem.title} to your Spend Jar budget! Remember: every dollar must have a planned job.`);
  };

  // Delete Item
  const handleDeleteItem = (id: string) => {
    const updated = budgetItems.filter(i => i.id !== id);
    updateBudgetItems(updated);
  };

  // Auto-Allocate: Needs First, then Wants by Priority
  const handleAutoAllocateJobs = () => {
    let pool = currentSpendBalance;
    const updated = budgetItems.map(item => {
      if (item.isPurchased) return item;
      return { ...item, allocatedAmount: 0 };
    });

    // 1. Sort Needs by priority (1 is highest)
    const sortedNeeds = updated.filter(i => i.category === 'need' && !i.isPurchased).sort((a, b) => a.priorityRank - b.priorityRank);
    for (const need of sortedNeeds) {
      if (pool <= 0) break;
      const assign = Math.min(pool, need.cost);
      need.allocatedAmount = assign;
      pool -= assign;
    }

    // 2. Sort Wants by priority
    const sortedWants = updated.filter(i => i.category === 'want' && !i.isPurchased).sort((a, b) => a.priorityRank - b.priorityRank);
    for (const want of sortedWants) {
      if (pool <= 0) break;
      const assign = Math.min(pool, want.cost);
      want.allocatedAmount = assign;
      pool -= assign;
    }

    updateBudgetItems(updated);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    
    if (deficitAfterNeeds > 0) {
      speakAjapaWisdom(`Warning: Your Spend Jar does not have enough to cover all essential Needs yet! Allocate new chore earnings to your Needs first.`);
    } else if (deficitForWants > 0) {
      speakAjapaWisdom(`All essential Needs are 100% funded! You have $${remainingForWants.toFixed(2)} left for your top-priority Want.`);
    } else {
      speakAjapaWisdom(`Fantastic job! Every single dollar in your Spend Jar has a designated job.`);
    }
  };

  // Execute Purchase: Mark as Purchased & Deduct from Jar
  const handleExecutePurchase = (item: BudgetItem) => {
    const itemCost = item.cost || 0;
    if (safeSpendBalance < itemCost) {
      setCriticalReasoningContext(`You need ${currency}${itemCost.toFixed(2)} to buy "${item.title}", but your Spend Jar only has ${currency}${safeSpendBalance.toFixed(2)}. ${item.category === 'want' ? 'Since this is a WANT, wait 24 hours or earn chore money to fund it!' : 'Since this is an essential NEED, ask your parent coach for assistance!'}`);
      setShowCriticalReasoningModal(true);
      return;
    }

    // Check if user is buying a WANT while unpaid NEEDS remain
    if (item.category === 'want' && needsItems.some(n => (n.allocatedAmount || 0) < (n.cost || 0))) {
      setCriticalReasoningContext(`Hold on! You have essential NEEDS (like "${needsItems[0]?.title}") that are not fully funded yet. MoneeWise golden rule: Needs always come before Wants!`);
      setShowCriticalReasoningModal(true);
      return;
    }

    // Mark as purchased
    const updated = budgetItems.map(i => i.id === item.id ? { ...i, isPurchased: true, allocatedAmount: itemCost } : i);
    updateBudgetItems(updated);

    if (onSpendFromJar) {
      onSpendFromJar(itemCost, `Budgeted ${item.category.toUpperCase()}: ${item.title}`, item.category);
    }

    confetti({ particleCount: 60, spread: 70, origin: { y: 0.5 } });
    speakAjapaWisdom(`Congratulations on making a planned, mindful purchase of "${item.title}"! Because you budgeted first, your money went exactly where you wanted it to.`);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. HERO PHILOSOPHY BANNER: "PLAN WHERE MONEY GOES" */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-6 sm:p-7 text-slate-950 shadow-xl border-2 border-amber-300 relative overflow-hidden">
        
        {/* Decorative Watermark */}
        <div className="absolute -right-4 -bottom-6 opacity-15 pointer-events-none text-9xl">
          🛍️
        </div>

        <div className="relative z-10 space-y-4">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-slate-950 text-amber-300 text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  20% Smart Spend Jar • Pre-Created Budget Planner
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 font-serif mt-1">
                "Every Dollar Has a Job" Budgeting Hub
              </h2>
            </div>

            {/* Current Spend Jar Balance Pill */}
            <div className="bg-slate-950 text-white px-5 py-3 rounded-2xl border border-amber-400/40 text-center sm:text-right shadow-md shrink-0">
              <p className="text-[10px] font-black uppercase text-amber-300">Available Spend Jar Balance</p>
              <p className="text-2xl sm:text-3xl font-black text-amber-400 font-serif">
                {currency}{safeSpendBalance.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Golden Rule Callout Quote */}
          <div className="bg-slate-950/90 text-amber-100 p-4 rounded-2xl border border-amber-400/30 flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="text-xs sm:text-sm font-black text-amber-200 italic font-serif">
                "Either plan where your money goes, or spend time wondering where it went."
              </p>
              <p className="text-[11px] text-amber-300/80 mt-1 font-medium">
                Children don't spend randomly. Every dollar in the 20% Spend Jar is assigned to a pre-created line item with priority given strictly to <strong>Needs</strong> before <strong>Wants</strong>.
              </p>
            </div>
          </div>

          {/* Quick Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAddingItem(true)}
                className="bg-slate-950 hover:bg-slate-900 text-amber-300 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Pre-Planned Item</span>
              </button>

              <button
                type="button"
                onClick={handleAutoAllocateJobs}
                className="bg-white hover:bg-amber-50 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer border border-amber-300"
              >
                <BrainCircuit className="w-4 h-4 text-orange-600" />
                <span>Auto-Fund Needs First</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                speakAjapaWisdom('In MoneeWise, we never spend on impulse! We create a budget first. Needs are things you must have for school and safety. Wants are fun extras. If money is tight, Needs always come first!');
              }}
              className="text-xs font-black text-slate-950 underline flex items-center gap-1 hover:text-slate-800 cursor-pointer"
            >
              <span>🔊 Hear Ajapa's Budgeting Rule</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. CRITICAL REASONING & SUMMARY METRICS BAR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Card 1: Needs Allocation Status */}
        <div className={`p-4 rounded-2xl border-2 transition-all ${
          canCoverAllNeeds ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-600 flex items-center gap-1">
              <span>🎒 1. Essential Needs (Priority)</span>
            </span>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
              canCoverAllNeeds ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'
            }`}>
              {canCoverAllNeeds ? '✓ Fully Funded' : `Deficit: ${currency}${deficitAfterNeeds.toFixed(2)}`}
            </span>
          </div>
          <p className="text-xl font-black text-slate-900 mt-1">{currency}{totalNeedsCost.toFixed(2)}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {needsItems.length} essential items budgeted. Needs receive 100% funding priority.
          </p>
        </div>

        {/* Card 2: Wants Discretionary Status */}
        <div className={`p-4 rounded-2xl border-2 ${
          remainingForWants >= totalWantsCost ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-300'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-600 flex items-center gap-1">
              <span>🎮 2. Fun Wants (Secondary)</span>
            </span>
            <span className="text-[10px] font-black bg-amber-200 text-amber-950 px-2 py-0.5 rounded-md">
              {remainingForWants >= totalWantsCost ? '✓ Affordable' : `${currency}${remainingForWants.toFixed(2)} Available`}
            </span>
          </div>
          <p className="text-xl font-black text-slate-900 mt-1">{currency}{totalWantsCost.toFixed(2)}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {wantsItems.length} discretionary treats budgeted after needs are secured.
          </p>
        </div>

        {/* Card 3: Critical Reasoning Coach Status */}
        <div className="bg-indigo-50 border-2 border-indigo-200 p-4 rounded-2xl space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900 flex items-center gap-1">
              <BrainCircuit className="w-3.5 h-3.5 text-indigo-600" />
              <span>Critical Reasoning Engine</span>
            </span>
            <span className="text-[10px] font-black bg-indigo-200 text-indigo-950 px-2 py-0.5 rounded-md">
              Active
            </span>
          </div>
          <p className="text-xs text-indigo-950 font-bold leading-relaxed pt-1">
            {canCoverAllNeeds 
              ? (remainingForWants >= totalWantsCost 
                  ? '🌟 Excellent discipline! All needs and planned wants fit within your 20% Spend Jar.' 
                  : `⚖️ Critical Thinking: You have ${currency}${remainingForWants.toFixed(2)} left for wants. Prioritize Want #1 or wait 24 hours!`)
              : `🚨 Attention: Your Spend Jar is ${currency}${deficitAfterNeeds.toFixed(2)} short for essential Needs. Do not spend on any Wants!`}
          </p>
        </div>

      </div>

      {/* 3. PRE-PLANNED BUDGET LIST (NEEDS VS WANTS COLUMNS) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT COLUMN: ESSENTIAL NEEDS */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
          
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                🎒
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm">Pre-Planned Needs (High Priority)</h3>
                <p className="text-[11px] text-slate-500">Essential items for school, health, and transport.</p>
              </div>
            </div>
            <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
              {currency}{totalNeedsCost.toFixed(2)}
            </span>
          </div>

          {needsItems.length === 0 ? (
            <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 space-y-2">
              <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500" />
              <p className="text-xs font-bold text-slate-700">No Pending Needs</p>
              <p className="text-[11px] text-slate-400">All planned needs have been funded and purchased!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {needsItems.map((item) => {
                const isFunded = item.allocatedAmount >= item.cost;
                return (
                  <div 
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isFunded ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                            NEED #{item.priorityRank}
                          </span>
                          <h4 className="font-black text-xs text-slate-900">{item.title}</h4>
                        </div>
                        {item.notes && <p className="text-[11px] text-slate-500">{item.notes}</p>}
                        
                        {/* Progress Bar */}
                        <div className="pt-2">
                          <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                            <span>Job Assigned: {currency}{item.allocatedAmount.toFixed(2)} / {currency}{item.cost.toFixed(2)}</span>
                            <span className={isFunded ? 'text-emerald-700 font-black' : 'text-slate-500'}>
                              {isFunded ? '100% Ready' : `${Math.round((item.allocatedAmount / item.cost) * 100)}%`}
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-emerald-600 h-full transition-all duration-300"
                              style={{ width: `${Math.min(100, (item.allocatedAmount / item.cost) * 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="text-base font-black text-slate-900 font-serif">
                          {currency}{item.cost.toFixed(2)}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleExecutePurchase(item)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] px-3 py-1.5 rounded-lg shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" />
                            <span>Buy Planned</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: PRE-PLANNED WANTS */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
          
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm">
                🎮
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm">Pre-Planned Wants (Discretionary)</h3>
                <p className="text-[11px] text-slate-500">Short-term treats purchased after needs are covered.</p>
              </div>
            </div>
            <span className="text-xs font-black text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full">
              {currency}{totalWantsCost.toFixed(2)}
            </span>
          </div>

          {wantsItems.length === 0 ? (
            <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 space-y-2">
              <ShoppingBag className="w-8 h-8 mx-auto text-amber-500" />
              <p className="text-xs font-bold text-slate-700">No Discretionary Wants Listed</p>
              <p className="text-[11px] text-slate-400">Add short-term items you want to budget for!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {wantsItems.map((item) => {
                const isFunded = item.allocatedAmount >= item.cost;
                return (
                  <div 
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isFunded ? 'bg-amber-50/60 border-amber-200' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="bg-amber-500 text-slate-950 text-[9px] font-black px-1.5 py-0.5 rounded">
                            WANT #{item.priorityRank}
                          </span>
                          <h4 className="font-black text-xs text-slate-900">{item.title}</h4>
                        </div>
                        {item.notes && <p className="text-[11px] text-slate-500">{item.notes}</p>}
                        
                        {/* Progress Bar */}
                        <div className="pt-2">
                          <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                            <span>Job Assigned: {currency}{item.allocatedAmount.toFixed(2)} / {currency}{item.cost.toFixed(2)}</span>
                            <span className={isFunded ? 'text-amber-900 font-black' : 'text-slate-500'}>
                              {isFunded ? 'Ready to Buy' : `${Math.round((item.allocatedAmount / item.cost) * 100)}%`}
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-amber-500 h-full transition-all duration-300"
                              style={{ width: `${Math.min(100, (item.allocatedAmount / item.cost) * 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="text-base font-black text-slate-900 font-serif">
                          {currency}{item.cost.toFixed(2)}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleExecutePurchase(item)}
                            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] px-3 py-1.5 rounded-lg shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" />
                            <span>Buy Planned</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* 4. COMPLETED & PURCHASED BUDGET HISTORY */}
      {purchasedItems.length > 0 && (
        <div className="bg-slate-50 rounded-3xl p-5 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Purchased & Executed Budget Items ({purchasedItems.length})</span>
            </h3>
            <span className="text-xs font-bold text-slate-500">
              Total Mindful Spending: {currency}{purchasedItems.reduce((acc, i) => acc + i.cost, 0).toFixed(2)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
            {purchasedItems.map(item => (
              <div key={item.id} className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between shadow-2xs">
                <div>
                  <p className="font-bold text-slate-900 line-through text-slate-400">{item.title}</p>
                  <span className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded ${
                    item.category === 'need' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.category}
                  </span>
                </div>
                <span className="font-black text-slate-800">{currency}{item.cost.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: ADD NEW PRE-PLANNED BUDGET ITEM */}
      {isAddingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in duration-150">
            
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📝</span>
                <h3 className="font-black text-slate-900 text-base">Add Pre-Planned Spend Item</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddingItem(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-3.5">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Item Description *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Science Fair Poster Board"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-indigo-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Cost ({currency}) *
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    required
                    placeholder="0.00"
                    value={newCost}
                    onChange={(e) => setNewCost(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-indigo-500 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as 'need' | 'want')}
                    className="w-full text-xs px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-indigo-500 font-bold"
                  >
                    <option value="need">🎒 Essential Need</option>
                    <option value="want">🎮 Fun Want</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Priority Rank (1 = Highest Priority)
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNewPriority(num)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all ${
                        newPriority === num ? 'bg-slate-900 text-amber-300 shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      #{num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Notes / Reason for Purchase (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Needed for Friday science project presentation"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus:outline-indigo-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddingItem(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-5 py-2 rounded-xl shadow-md transition-all active:scale-95"
                >
                  Save to Budget
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* MODAL 2: CRITICAL REASONING COACH MODAL */}
      {showCriticalReasoningModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-amber-400 space-y-4 animate-in fade-in zoom-in duration-150">
            
            <div className="flex items-center gap-3 border-b pb-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center text-xl">
                🐢
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base">Ajapa's Critical Thinking Check</h3>
                <p className="text-[11px] text-slate-500">MoneeWise Decision Reasoning</p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-slate-800 leading-relaxed space-y-2">
              <p className="font-bold">{criticalReasoningContext}</p>
              <p className="text-slate-600">
                "A wise person always plans before paying. If you don't have enough for both needs and wants, protecting your essential needs ensures you never run into trouble!"
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowCriticalReasoningModal(false)}
                className="bg-slate-900 hover:bg-slate-800 text-amber-300 font-black text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
              >
                I Understand & Will Plan
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
