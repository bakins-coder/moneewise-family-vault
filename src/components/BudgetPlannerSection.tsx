import React, { useState } from 'react';
import { MoneyPlanCard, BudgetItem, ChildProfile } from '../types';
import { formatCurrency } from '../utils/currencyUtils';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Sparkles, 
  Volume2, 
  PlusCircle, 
  Trash2, 
  Briefcase, 
  Coins, 
  HelpCircle, 
  CheckCircle2, 
  Info, 
  Zap, 
  ArrowRight, 
  RotateCcw,
  ShoppingBag,
  BookOpen,
  Gift,
  ShieldCheck,
  Target,
  Scale
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BudgetPlannerSectionProps {
  childProfile?: ChildProfile;
  budgetPlan?: MoneyPlanCard;
  onUpdateBudgetPlan?: (plan: MoneyPlanCard) => void;
  isParentMode?: boolean;
}

// In-Context Tooltip Component for Ajapa Mascot
const AjapaTooltip: React.FC<{
  childAge: number;
  title: string;
  explanation: string;
  voiceText?: string;
  badgeText?: string;
}> = ({ childAge, title, explanation, voiceText, badgeText = "Ajapa's Tip" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const mascotName = getMascotName(childAge);

  const handleSpeech = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakAjapaWisdom(voiceText || `${mascotName} says: ${explanation}`);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black hover:bg-amber-200 transition-all cursor-pointer shadow-2xs active:scale-95"
        title="Tap to learn from Ajapa!"
      >
        <HelpCircle className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
        <span>{badgeText}</span>
      </button>

      {isOpen && (
        <div className="absolute z-40 top-full mt-2 left-0 sm:-left-12 w-72 sm:w-80 p-4 bg-gradient-to-br from-amber-900 via-stone-900 to-amber-950 text-white rounded-2xl shadow-2xl border-2 border-amber-400 space-y-2.5 text-xs animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-start justify-between gap-2 border-b border-amber-700/60 pb-2">
            <div className="flex items-center gap-2">
              <MascotAvatar childAge={childAge} size="sm" showBadge={false} />
              <div>
                <p className="font-black text-amber-200 text-xs">{mascotName} Explains:</p>
                <p className="text-[11px] font-bold text-white line-clamp-1">{title}</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-amber-300 hover:text-white font-bold text-xs p-1"
            >
              ✕
            </button>
          </div>

          <p className="text-amber-100 text-[11px] leading-relaxed font-medium">
            {explanation}
          </p>

          <div className="pt-1 flex items-center justify-between">
            <button
              type="button"
              onClick={handleSpeech}
              className="bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-[10px] px-3 py-1 rounded-xl flex items-center gap-1 shadow-2xs transition-all active:scale-95"
            >
              <Volume2 className="w-3 h-3 text-amber-900" />
              <span>Listen Voice 🔊</span>
            </button>
            <span className="text-[9px] text-amber-300/80 italic">Money Wisdom</span>
          </div>
        </div>
      )}
    </div>
  );
};

export const BudgetPlannerSection: React.FC<BudgetPlannerSectionProps> = ({
  childProfile,
  budgetPlan,
  onUpdateBudgetPlan
}) => {
  const childAge = childProfile?.age || 10;
  const mascotName = getMascotName(childAge);
  const currencySymbol = childProfile?.currency || '$';

  const safePlan: MoneyPlanCard = budgetPlan && typeof budgetPlan === 'object' && Array.isArray(budgetPlan.items)
    ? budgetPlan
    : {
        id: 'plan-default',
        monthOrTitle: 'Monthly Money Plan',
        totalPlannedIncome: 50.0,
        notes: 'Every coin has a job!',
        items: []
      };

  const planItems = safePlan.items || [];

  // State for active coin token selected for quick tap allocation
  const [selectedCoinValue, setSelectedCoinValue] = useState<number>(1);
  const [draggedCoinValue, setDraggedCoinValue] = useState<number | null>(null);

  // New Job Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<BudgetItem['category']>('Planned Need');
  const [newJobDesc, setNewJobDesc] = useState('');
  const [newPlannedAmount, setNewPlannedAmount] = useState('');

  // Calculations
  const totalPlannedAllocated = planItems.reduce((sum, item) => sum + (item.plannedAmount || 0), 0);
  const unassignedIncome = Math.max(0, (safePlan.totalPlannedIncome || 0) - totalPlannedAllocated);

  // Preset Money Task Templates
  const presetTemplates = [
    { title: '📚 School Notebook & Art Set', category: 'Planned Need' as const, amount: 8.00, desc: 'Supplies for school creative projects', icon: '🎨' },
    { title: '🍦 Weekend Ice Cream Treat', category: 'Planned Want' as const, amount: 4.00, desc: 'A fun treat after completing weekly chores', icon: '🍦' },
    { title: '🎁 Sibling Birthday Gift', category: 'Planned Need' as const, amount: 10.00, desc: 'Thoughtful gift for family member', icon: '🎁' },
    { title: '🚀 Savings Shell Target Boost', category: 'Savings Goal' as const, amount: 15.00, desc: 'Extra boost towards Bicycle goal', icon: '🚲' }
  ];

  // Tap-to-Allocate Money Handler
  const handleAllocateToItem = (itemId: string, amountToChange: number) => {
    const updatedItems = planItems.map(item => {
      if (item.id === itemId) {
        const newPlanned = Math.max(0, (item.plannedAmount || 0) + amountToChange);
        return {
          ...item,
          plannedAmount: newPlanned
        };
      }
      return item;
    });

    onUpdateBudgetPlan?.({
      ...safePlan,
      items: updatedItems
    });

    if (amountToChange > 0) {
      confetti({ particleCount: 25, spread: 50, origin: { y: 0.7 } });
      speakAjapaWisdom(`Added ${formatCurrency(amountToChange, currencySymbol)} to this money task! Great job planning!`);
    }
  };

  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, coinValue: number) => {
    setDraggedCoinValue(coinValue);
    e.dataTransfer.setData('text/plain', coinValue.toString());
  };

  const handleDrop = (e: React.DragEvent, itemId: string) => {
    e.preventDefault();
    const val = draggedCoinValue || parseFloat(e.dataTransfer.getData('text/plain')) || 1;
    handleAllocateToItem(itemId, val);
    setDraggedCoinValue(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Add Custom Job Form
  const handleAddCustomJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPlannedAmount || parseFloat(newPlannedAmount) <= 0) return;

    const newItem: BudgetItem = {
      id: `budget-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      jobDescription: newJobDesc.trim() || `Job: ${newTitle.trim()}`,
      plannedAmount: parseFloat(newPlannedAmount),
      actualAmountSpent: 0
    };

    onUpdateBudgetPlan?.({
      ...safePlan,
      items: [...planItems, newItem]
    });

    confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
    speakAjapaWisdom(`Created new money task: ${newTitle} with ${formatCurrency(parseFloat(newPlannedAmount), currencySymbol)}!`);

    setNewTitle('');
    setNewJobDesc('');
    setNewPlannedAmount('');
  };

  // Add Preset Template
  const handleAddPreset = (template: typeof presetTemplates[0]) => {
    const newItem: BudgetItem = {
      id: `budget-${Date.now()}`,
      title: template.title,
      category: template.category,
      jobDescription: template.desc,
      plannedAmount: template.amount,
      actualAmountSpent: 0
    };

    onUpdateBudgetPlan?.({
      ...safePlan,
      items: [...planItems, newItem]
    });

    confetti({ particleCount: 35, spread: 55, origin: { y: 0.6 } });
    speakAjapaWisdom(`Added ${template.title} to your Money Plan!`);
  };

  // Delete Job Item
  const handleDeleteItem = (id: string) => {
    onUpdateBudgetPlan?.({
      ...safePlan,
      items: planItems.filter(item => item.id !== id)
    });
  };

  // Auto-Allocate 5 Jars Rule
  const handleAutoAllocate5Jars = () => {
    const total = safePlan.totalPlannedIncome || 50;
    const jarItems: BudgetItem[] = [
      {
        id: `jar-shell-${Date.now()}`,
        title: 'Patience Shell (45%)',
        category: 'Jar Allocation',
        jobDescription: 'Job: Direct lock for long-term dream goal',
        plannedAmount: total * 0.45,
        actualAmountSpent: total * 0.45
      },
      {
        id: `jar-spend-${Date.now()}`,
        title: 'Smart Spend Jar (20%)',
        category: 'Jar Allocation',
        jobDescription: 'Job: Everyday fun snacks & small treats',
        plannedAmount: total * 0.20,
        actualAmountSpent: total * 0.20
      },
      {
        id: `jar-invest-${Date.now()}`,
        title: 'Growth Investment Jar (20%)',
        category: 'Jar Allocation',
        jobDescription: 'Job: Compound interest growth in simulation',
        plannedAmount: total * 0.20,
        actualAmountSpent: total * 0.20
      },
      {
        id: `jar-give-${Date.now()}`,
        title: 'Community Giving Jar (10%)',
        category: 'Jar Allocation',
        jobDescription: 'Job: Helping local community and animals',
        plannedAmount: total * 0.10,
        actualAmountSpent: total * 0.10
      },
      {
        id: `jar-emergency-${Date.now()}`,
        title: 'Emergency Shield Jar (5%)',
        category: 'Jar Allocation',
        jobDescription: 'Job: Protection shield for unexpected needs',
        plannedAmount: total * 0.05,
        actualAmountSpent: 0
      }
    ];

    // Filter out existing jar allocations and replace with new auto-calculated ones
    const nonJarItems = planItems.filter(i => i.category !== 'Jar Allocation');

    onUpdateBudgetPlan?.({
      ...safePlan,
      items: [...jarItems, ...nonJarItems]
    });

    confetti({ particleCount: 60, spread: 80, origin: { y: 0.6 } });
    speakAjapaWisdom(`Perfect! Auto-allocated your ${formatCurrency(total, currencySymbol)} into the 5 MoneeWise Smart Jars according to the 45/20/20/10/5 rule!`);
  };

  return (
    <div className="space-y-6">
      
      {/* HERO LESSON BANNER: MONEY PLANS VS RIGID BUDGETS */}
      <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-rose-950 text-white p-6 sm:p-7 rounded-3xl border-2 border-amber-500/60 shadow-xl relative overflow-hidden space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 relative z-10">
          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-black">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Interactive Money Planning Engine</span>
              <AjapaTooltip
                childAge={childAge}
                title="Money Plan vs Rigid Budget"
                badgeText="Why Money Plans Rock!"
                voiceText={`${mascotName} says: A rigid budget is like a scary rulebook that says NO to fun! But a Money Plan is your friendly game map that gives every coin a fun job before you spend it!` }
                explanation="A rigid budget feels like a strict set of rules stopping you from enjoying money. A Money Plan is totally different! It is your friendly game map where YOU choose every coin's job (saving, treats, or giving) BEFORE you spend it. Giving money a job means you spend guilt-free and reach your big goals faster!"
              />
            </div>

            <h2 className="text-xl sm:text-3xl font-black text-white leading-tight">
              Give Every Dollar a Fun Job! 📐🪙
            </h2>

            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed max-w-2xl font-medium">
              A <strong className="text-amber-300">Money Plan</strong> is NOT a strict rulebook! It’s your creative plan where you tap or drag coins to assign jobs to your money before spending it.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shrink-0 text-center flex flex-col items-center gap-2.5 max-w-xs">
            <MascotAvatar childAge={childAge} size="md" showBadge={true} />
            <div>
              <p className="font-extrabold text-xs text-amber-200">{mascotName}'s Golden Rule</p>
              <p className="text-[11px] text-white/90 leading-snug mt-0.5">
                "When your coins have jobs, you are always in control of your financial story!"
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakAjapaWisdom(`${mascotName} says: Remember! A Money Plan gives every coin a job before it leaves your pocket! Tap or drag coins to assign jobs now.`)}
              className="w-full bg-amber-400 hover:bg-amber-300 text-amber-950 px-3 py-1.5 rounded-xl text-xs font-black transition-all shadow-2xs flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-900" />
              <span>Hear Mascot Lesson 🔊</span>
            </button>
          </div>
        </div>

        {/* Comparison Cards: Rigid Budget vs Money Plan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
          <div className="bg-rose-950/40 p-3 rounded-2xl border border-rose-500/30 flex items-start gap-2.5">
            <span className="text-xl">❌</span>
            <div>
              <p className="font-black text-rose-300 text-xs">Old "Rigid Budget"</p>
              <p className="text-[11px] text-rose-100/90 leading-tight mt-0.5">
                Feels restrictive, focuses on guilt and saying "no", and hides where money actually goes.
              </p>
            </div>
          </div>

          <div className="bg-emerald-950/40 p-3 rounded-2xl border border-emerald-500/30 flex items-start gap-2.5">
            <span className="text-xl">✅</span>
            <div>
              <p className="font-black text-emerald-300 text-xs">MoneeWise "Money Plan"</p>
              <p className="text-[11px] text-emerald-100/90 leading-tight mt-0.5">
                Proactive & empowering! YOU assign every coin a job for savings, needs, fun, and giving!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TAP-TO-ALLOCATE / DRAG-AND-DROP COIN BANK SECTION */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-md space-y-5">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Coins className="w-5 h-5 text-amber-500" />
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                Unassigned Coins Vault
              </h3>
              <AjapaTooltip
                childAge={childAge}
                title="Unassigned Coins"
                badgeText="Coin Vault Tip"
                explanation="This is money you earned or planned that doesn't have a job yet! Assign all these coins to money tasks until your unassigned balance reaches $0.00."
              />
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Planned Total Income: <strong className="text-slate-800">{formatCurrency(budgetPlan.totalPlannedIncome, currencySymbol)}</strong>
            </p>
          </div>

          {/* Unassigned Balance Display */}
          <div className="flex items-center gap-3 bg-amber-50 p-3 rounded-2xl border border-amber-200">
            <div className="text-right">
              <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider">Unassigned Coins</p>
              <p className="text-xl font-black text-slate-900">{formatCurrency(unassignedIncome, currencySymbol)}</p>
            </div>

            <button
              type="button"
              onClick={handleAutoAllocate5Jars}
              className="bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-xs px-3.5 py-2 rounded-xl shadow-2xs transition-all flex items-center gap-1.5 active:scale-95"
              title="Auto-split income into 5 Smart Jars"
            >
              <Zap className="w-3.5 h-3.5 text-amber-950" />
              <span>Auto 5-Jars</span>
            </button>
          </div>
        </div>

        {/* COIN TOKEN SELECTOR FOR TAP-TO-ALLOCATE OR DRAG */}
        <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 p-4 rounded-2xl border border-amber-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-black text-amber-900 uppercase tracking-wide flex items-center gap-1">
                <span>🪙 Select Coin Token to Tap or Drag:</span>
              </span>
              <AjapaTooltip
                childAge={childAge}
                title="Tap or Drag Coins"
                badgeText="How To Play"
                explanation="Click a coin token below to set your active tap amount, then tap '+ Add' on any Money Task card! You can also drag coin tokens directly onto task cards!"
              />
            </div>
            <span className="text-[10px] text-amber-700 font-bold">
              Active Token: <strong className="text-amber-950">{formatCurrency(selectedCoinValue, currencySymbol)}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            {[1, 2, 5, 10, 20].map((coinVal) => {
              const isSelected = selectedCoinValue === coinVal;
              return (
                <div
                  key={coinVal}
                  draggable
                  onDragStart={(e) => handleDragStart(e, coinVal)}
                  onClick={() => setSelectedCoinValue(coinVal)}
                  className={`cursor-grab active:cursor-grabbing p-2.5 sm:px-4 sm:py-2 rounded-2xl border-2 transition-all flex items-center gap-2 select-none ${
                    isSelected
                      ? 'bg-amber-400 text-amber-950 border-amber-600 shadow-md scale-105 ring-2 ring-amber-300'
                      : 'bg-white text-slate-800 border-amber-200 hover:border-amber-400 hover:bg-amber-100/50'
                  }`}
                  title={`Drag or tap to allocate ${formatCurrency(coinVal, currencySymbol)}`}
                >
                  <span className="text-lg">🪙</span>
                  <div className="text-left">
                    <p className="font-black text-xs">{formatCurrency(coinVal, currencySymbol)}</p>
                    <p className="text-[9px] font-bold text-amber-800/80">Coin Token</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* QUICK PRESET TEMPLATES */}
        <div className="space-y-2">
          <p className="text-xs font-black text-slate-700 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Quick-Add Money Task Templates:</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {presetTemplates.map((template, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAddPreset(template)}
                className="p-2.5 bg-slate-50 hover:bg-purple-50/80 border border-slate-200 hover:border-purple-300 rounded-2xl text-left transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{template.icon}</span>
                  <div>
                    <p className="font-extrabold text-slate-800 text-xs group-hover:text-purple-900">{template.title}</p>
                    <p className="text-[10px] text-slate-500">{formatCurrency(template.amount, currencySymbol)} • {template.category}</p>
                  </div>
                </div>
                <PlusCircle className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* MONEY TASK CARDS (JOBS ASSIGNED) */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-purple-600" />
              <span>Assigned Money Tasks ({planItems.length})</span>
            </h4>
            <span className="text-xs text-slate-500 font-medium">
              Total Planned: <strong className="text-purple-900">{formatCurrency(totalPlannedAllocated, currencySymbol)}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {planItems.map((item) => {
              const categoryColors: Record<string, string> = {
                'Jar Allocation': 'bg-amber-50 text-amber-800 border-amber-200',
                'Planned Need': 'bg-blue-50 text-blue-800 border-blue-200',
                'Planned Want': 'bg-rose-50 text-rose-800 border-rose-200',
                'Savings Goal': 'bg-emerald-50 text-emerald-800 border-emerald-200'
              };

              return (
                <div
                  key={item.id}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, item.id)}
                  className="bg-white p-4 rounded-2xl border-2 border-slate-200 hover:border-purple-300 shadow-2xs space-y-3 transition-all relative group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${categoryColors[item.category] || 'bg-slate-100 text-slate-700'}`}>
                        {item.category}
                      </span>
                      <h5 className="text-sm font-black text-slate-900">{item.title}</h5>
                      <p className="text-xs text-slate-600 font-medium leading-tight">{item.jobDescription}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-base font-black text-purple-900">{formatCurrency(item.plannedAmount, currencySymbol)}</p>
                      <p className="text-[10px] text-slate-400 font-bold">Planned Job</p>
                    </div>
                  </div>

                  {/* TAP-TO-ALLOCATE BUTTONS FOR THIS CARD */}
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] font-bold text-slate-500">Tap Coins:</span>
                      <button
                        type="button"
                        onClick={() => handleAllocateToItem(item.id, selectedCoinValue)}
                        className="bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-xs px-2.5 py-1 rounded-lg shadow-2xs transition-all active:scale-95 flex items-center gap-1"
                      >
                        <span>+ {formatCurrency(selectedCoinValue, currencySymbol)}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAllocateToItem(item.id, 5)}
                        className="bg-purple-100 hover:bg-purple-200 text-purple-900 font-extrabold text-[10px] px-2 py-1 rounded-lg transition-all"
                      >
                        +$5
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleAllocateToItem(item.id, -1)}
                        disabled={item.plannedAmount <= 0}
                        className="text-slate-400 hover:text-rose-600 disabled:opacity-30 text-[10px] font-bold px-1.5 py-1"
                        title="Remove $1"
                      >
                        -$1
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                        title="Delete task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Drop hint */}
                  <div className="text-[9px] text-slate-400 text-center font-semibold italic border-t border-slate-100 pt-1">
                    💡 Drop coins here or tap button above to allocate money!
                  </div>
                </div>
              );
            })}

            {planItems.length === 0 && (
              <div className="col-span-full p-8 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 space-y-2">
                <Coins className="w-8 h-8 text-amber-500 mx-auto" />
                <p className="font-extrabold text-slate-700 text-sm">No Money Tasks Assigned Yet</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Use the quick templates above or create a custom task to give your money jobs!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* CREATE CUSTOM MONEY TASK FORM */}
        <form onSubmit={handleAddCustomJob} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 pt-4">
          <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
            <PlusCircle className="w-4 h-4 text-purple-600" />
            <span>Create Custom Job for Money:</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <input
              type="text"
              placeholder="Job Title (e.g., School Supplies, Bike Fund)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-purple-600"
              required
            />

            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as BudgetItem['category'])}
              className="p-2.5 bg-white border border-slate-200 rounded-xl font-bold focus:outline-none focus:border-purple-600"
            >
              <option value="Jar Allocation">Jar Allocation</option>
              <option value="Planned Need">Planned Need</option>
              <option value="Planned Want">Planned Want</option>
              <option value="Savings Goal">Savings Goal</option>
            </select>

            <input
              type="number"
              step="0.01"
              placeholder={`Planned Amount (${currencySymbol})`}
              value={newPlannedAmount}
              onChange={(e) => setNewPlannedAmount(e.target.value)}
              className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-purple-600"
              required
            />
          </div>

          <input
            type="text"
            placeholder="What specific errand or job does this money have to do?"
            value={newJobDesc}
            onChange={(e) => setNewJobDesc(e.target.value)}
            className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-medium text-xs focus:outline-none focus:border-purple-600"
          />

          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-xs transition-all flex items-center gap-2 ml-auto active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Assign Custom Job to Money</span>
          </button>
        </form>

      </div>

    </div>
  );
};
