import React, { useState } from 'react';
import { JarBalance } from '../types';
import { Jar3DCard } from './Jar3DCard';
import { SpendJarBudgetPlanner } from './SpendJarBudgetPlanner';
import { 
  PlusCircle, 
  X, 
  Sparkles, 
  Info, 
  ShoppingBag, 
  Layers, 
  BrainCircuit,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface JarsSystemProps {
  jars: JarBalance[];
  onDepositToJar: (jarId: JarBalance['id'], amount: number) => void;
  onOpenAddEarnings: () => void;
  onSpendFromJar?: (amount: number, description: string, category: 'need' | 'want') => void;
}

export const JarsSystem: React.FC<JarsSystemProps> = ({
  jars,
  onDepositToJar,
  onOpenAddEarnings,
  onSpendFromJar
}) => {
  const [activeView, setActiveView] = useState<'jars' | 'budget'>('jars');
  const [selectedJar, setSelectedJar] = useState<JarBalance | null>(null);
  const [depositAmount, setDepositAmount] = useState('');

  const totalAllJars = jars.reduce((acc, j) => acc + j.amount, 0);
  const spendJar = jars.find(j => j.id === 'spend') || jars[1];
  const shellJar = jars.find(j => j.id === 'shell') || jars[0];

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJar || !depositAmount) return;
    const val = parseFloat(depositAmount);
    if (isNaN(val) || val <= 0) return;

    onDepositToJar(selectedJar.id, val);
    setDepositAmount('');
    setSelectedJar(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Navigation View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveView('jars')}
            className={`px-4 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeView === 'jars'
                ? 'bg-slate-950 text-amber-300 shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>The 5-Jar Allocation Framework</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView('budget')}
            className={`px-4 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeView === 'budget'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md'
                : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-orange-600" />
            <span>🛍️ 20% Spend Jar Budget Planner</span>
            <span className="bg-slate-950 text-amber-300 text-[9px] font-black px-2 py-0.5 rounded-full">
              Needs First
            </span>
          </button>
        </div>

        <button
          onClick={onOpenAddEarnings}
          className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-2xl font-bold text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Auto-Allocate Earnings</span>
        </button>
      </div>

      {/* VIEW 1: 5-JAR DASHBOARD */}
      {activeView === 'jars' && (
        <div className="space-y-6">
          
          {/* Header Banner */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏺</span>
                <h1 className="text-2xl font-extrabold text-slate-900">MoneeWise 5-Jar Allocation Framework</h1>
              </div>
              <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Every coin earned is allocated using the balanced 5-jar golden formula: 
                <strong className="text-rose-700"> 45% Savings Shell (Medium & Long-Term)</strong>, 
                <strong className="text-amber-700"> 20% Spend (Needs & Wants Budget)</strong>, 
                <strong className="text-emerald-700"> 20% Investment (Compound Growth)</strong>, 
                <strong className="text-pink-700"> 10% Giving</strong>, and 
                <strong className="text-blue-700"> 5% Emergency Shield</strong>.
              </p>
            </div>

            {/* Quick Spend Jar CTA */}
            <button
              type="button"
              onClick={() => setActiveView('budget')}
              className="bg-amber-50 hover:bg-amber-100 border border-amber-200 p-3 rounded-2xl text-left shrink-0 transition-all cursor-pointer space-y-1 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase text-amber-800">Spend Jar: ${spendJar.amount.toFixed(2)}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-700" />
              </div>
              <p className="text-xs font-black text-slate-900">Open "Every Dollar Has a Job" Budget ➔</p>
            </button>
          </div>

          {/* 5 ANIMATED 3D JARS GRID WITH LABELS & RISING FILL LEVELS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {jars.map((jar) => (
              <Jar3DCard
                key={jar.id}
                jar={jar}
                totalAllJars={totalAllJars}
                onDeposit={onDepositToJar}
                onSelectJar={(j) => setSelectedJar(j)}
              />
            ))}
          </div>

          {/* Rules Breakdown Cards */}
          <div className="bg-rose-50/60 p-6 rounded-3xl border border-rose-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-rose-600" />
                <h2 className="font-bold text-slate-900 text-base">The 5 MoneeWise Jars: Rules & Missions</h2>
              </div>
              <span className="text-xs font-bold text-rose-800 bg-rose-100 px-3 py-1 rounded-full">
                100% Total Formula
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
              {jars.map((j) => (
                <div key={j.id} className="bg-white p-3.5 rounded-2xl border border-rose-100/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-900">{j.name}</p>
                    <span className="text-[10px] font-black text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded">
                      {j.percentage}%
                    </span>
                  </div>
                  <p className="text-[11px] text-rose-700 font-semibold">{j.character}</p>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{j.rules}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* VIEW 2: SPEND JAR BUDGET PLANNER (EVERY DOLLAR HAS A JOB) */}
      {activeView === 'budget' && (
        <SpendJarBudgetPlanner
          currentSpendBalance={spendJar.amount}
          onSpendFromJar={onSpendFromJar}
          onDepositToSpendJar={(amt) => onDepositToJar('spend', amt)}
        />
      )}

      {/* Selected Jar Detail & Deposit Modal */}
      {selectedJar && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-100 space-y-5 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base">{selectedJar.name} ({selectedJar.percentage}%)</h3>
                <p className="text-xs text-rose-600 font-semibold">{selectedJar.character}</p>
              </div>

              <button
                onClick={() => setSelectedJar(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <p><strong>Description:</strong> {selectedJar.description}</p>
              <p><strong>Jar Rule:</strong> {selectedJar.rules}</p>
              <div className="p-3 bg-slate-50 rounded-2xl border flex justify-between items-center">
                <span className="font-semibold text-slate-700">Current Balance:</span>
                <span className="text-lg font-extrabold text-slate-900">${selectedJar.amount.toFixed(2)}</span>
              </div>
            </div>

            {/* Quick Add Custom Deposit Form */}
            <form onSubmit={handleDepositSubmit} className="space-y-3 pt-2 border-t">
              <label className="block text-xs font-bold text-slate-700">
                Deposit Directly to {selectedJar.name}
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    step="0.50"
                    min="0.10"
                    placeholder="0.00"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="w-full text-xs pl-7 pr-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-500 font-bold text-slate-900"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-rose-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-rose-700 transition-all cursor-pointer"
                >
                  Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

