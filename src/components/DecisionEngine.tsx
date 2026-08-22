import React, { useState } from 'react';
import { LedgerEntry } from '../types';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { 
  Scale, 
  Clock, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Smile, 
  Meh, 
  Frown,
  Bot,
  Volume2
} from 'lucide-react';

interface DecisionEngineProps {
  ledger?: LedgerEntry[];
  onAddLedgerEntry?: (entry: LedgerEntry) => void;
  currentSpendBalance?: number;
  spendJarAmount?: number;
  shellJarAmount?: number;
  onPurchase?: (amount: number, description: string, category: string) => void;
  childAge?: number;
  currencySymbol?: string;
}

export const DecisionEngine: React.FC<DecisionEngineProps> = ({
  ledger = [],
  onAddLedgerEntry,
  currentSpendBalance,
  spendJarAmount,
  shellJarAmount,
  onPurchase,
  childAge = 8,
  currencySymbol = '$'
}) => {
  const mascotName = getMascotName(childAge);
  const safeSpendBalance = typeof currentSpendBalance === 'number' && !isNaN(currentSpendBalance)
    ? currentSpendBalance
    : (typeof spendJarAmount === 'number' && !isNaN(spendJarAmount) ? spendJarAmount : 0);
  const safeLedger = Array.isArray(ledger) ? ledger : [];
  // Needs vs Wants Game Items
  const gameItems = [
    { id: 1, name: '🍏 Healthy Apple & School Lunch', type: 'Need', desc: 'Things I cannot live or learn without!' },
    { id: 2, name: '🧸 Teddy Bear Toy', type: 'Want', desc: 'Fun things I would like, but can wait for!' },
    { id: 3, name: '💧 Fresh Water Bottle', type: 'Need', desc: 'Essential for health and energy!' },
    { id: 4, name: '🎮 Video Games', type: 'Want', desc: 'Fun entertainment that can wait 24 hours.' },
    { id: 5, name: '📚 School Books & Pencils', type: 'Need', desc: 'Important tools for learning.' },
    { id: 6, name: '🍫 Chocolate Candy Bar', type: 'Want', desc: 'A quick sweet treat.' }
  ];

  const [gameAnswers, setGameAnswers] = useState<{ [key: number]: string }>({});
  const [gameScore, setGameScore] = useState<number | null>(null);

  // AI Decision Evaluator Form State
  const [itemInput, setItemInput] = useState('');
  const [costInput, setCostInput] = useState('');
  const [reasonInput, setReasonInput] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  // Spending Log Form State
  const [logDesc, setLogDesc] = useState('');
  const [logCost, setLogCost] = useState('');
  const [logType, setLogType] = useState<'Need' | 'Want'>('Want');
  const [logRating, setLogRating] = useState<'great' | 'okay' | 'regret'>('great');

  const handleSelectGameOption = (itemId: number, chosenType: string) => {
    setGameAnswers(prev => ({ ...prev, [itemId]: chosenType }));
  };

  const handleCheckGame = () => {
    let correct = 0;
    gameItems.forEach(item => {
      if (gameAnswers[item.id] === item.type) correct++;
    });
    setGameScore(correct);
  };

  const handleAiEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemInput || !costInput) return;
    setEvaluating(true);
    setAiResult(null);

    try {
      const res = await fetch('/api/ajapa/evaluate-spending', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item: itemInput,
          cost: parseFloat(costInput),
          reason: reasonInput,
          currentSavings: safeSpendBalance
        })
      });

      const data = await res.json();
      setAiResult(data);
      if (data.explanation || data.ajapaTip) {
        speakAjapaWisdom(`${data.explanation} ${data.ajapaTip || ''}`);
      }
    } catch (err) {
      const fallbackResult = {
        recommendation: "Want",
        explanation: "Ajapsi suggests waiting 24 hours before buying non-essential items!",
        ajapaTip: "Patience colors your Savings Shell plates faster! 🐢"
      };
      setAiResult(fallbackResult);
      speakAjapaWisdom(`${fallbackResult.explanation} ${fallbackResult.ajapaTip}`);
    } finally {
      setEvaluating(false);
    }
  };

  const handleAddSpendingLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logDesc || !logCost) return;
    const cost = parseFloat(logCost);
    if (isNaN(cost) || cost <= 0) return;

    if (onPurchase) {
      onPurchase(cost, logDesc, logType);
    }

    const newEntry: LedgerEntry = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      description: logDesc,
      amount: cost,
      type: 'spending',
      category: logType,
      needOrWant: logType,
      worthItRating: logRating
    };

    onAddLedgerEntry?.(newEntry);
    setLogDesc('');
    setLogCost('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-amber-200" />
            <h1 className="text-2xl font-extrabold tracking-tight">Needs vs Wants & Decision Engine</h1>
          </div>
          <p className="text-xs text-amber-100 mt-1 max-w-xl">
            "Before spending from your Smart Spend Jar, pause and ask the 3 MoneeWise Questions. Wait 24 hours for Wants!"
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-2xl border border-white/20 text-center">
          <p className="text-[10px] text-amber-200 font-bold uppercase">Smart Spend Jar</p>
          <p className="text-xl font-extrabold">{currencySymbol}{safeSpendBalance.toFixed(2)}</p>
        </div>
      </div>

      {/* 3 Questions Before Spending Interactive Banner */}
      <div className="bg-white p-6 rounded-3xl border border-amber-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
          <Clock className="w-5 h-5 text-amber-600" />
          <span>The 3 Questions Before Spending (24-Hour Wait Rule)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-100 text-center space-y-1">
            <span className="text-xl">🎁</span>
            <p className="text-xs font-bold text-amber-900">1. What do I get right now?</p>
            <p className="text-[11px] text-amber-700">Immediate enjoyment or quick satisfaction.</p>
          </div>

          <div className="p-4 bg-rose-50/70 rounded-2xl border border-rose-100 text-center space-y-1">
            <span className="text-xl">📉</span>
            <p className="text-xs font-bold text-rose-900">2. What do I lose later?</p>
            <p className="text-[11px] text-rose-700">Coins taken away from your Savings Shell goals.</p>
          </div>

          <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-100 text-center space-y-1">
            <span className="text-xl">⏳</span>
            <p className="text-xs font-bold text-emerald-900">3. What happens if I wait 24h?</p>
            <p className="text-[11px] text-emerald-700">Test if you still desire it tomorrow!</p>
          </div>
        </div>
      </div>

      {/* Grid: AI Evaluator + Needs vs Wants Quiz Game */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: AI Mascot Spending Evaluator */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center text-sm font-bold">
              🐢
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-base">Ajapsi AI Purchase Evaluator</h2>
              <p className="text-xs text-slate-500">Unsure if something is a Need or a Want? Ask Ajapsi!</p>
            </div>
          </div>

          <form onSubmit={handleAiEvaluate} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Item You Want to Buy</label>
              <input
                type="text"
                required
                placeholder="e.g. New Toy Car, Extra Snack, Math Notebook"
                value={itemInput}
                onChange={(e) => setItemInput(e.target.value)}
                className="w-full text-xs p-3 bg-slate-50 border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cost ($)</label>
                <input
                  type="number"
                  step="0.50"
                  required
                  placeholder="5.00"
                  value={costInput}
                  onChange={(e) => setCostInput(e.target.value)}
                  className="w-full text-xs p-3 bg-slate-50 border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Why do you want it?</label>
                <input
                  type="text"
                  placeholder="It looks fun!"
                  value={reasonInput}
                  onChange={(e) => setReasonInput(e.target.value)}
                  className="w-full text-xs p-3 bg-slate-50 border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={evaluating}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4" />
              <span>{evaluating ? 'Ajapsi is Analyzing...' : 'Evaluate Purchase with Ajapsi'}</span>
            </button>
          </form>

          {/* AI Result Card */}
          {aiResult && (
            <div className={`p-4 rounded-2xl border space-y-2 animate-in fade-in duration-300 ${
              aiResult.recommendation === 'Need'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                  aiResult.recommendation === 'Need' ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                }`}>
                  Verdict: {aiResult.recommendation}
                </span>
                
                <button
                  type="button"
                  onClick={() => speakAjapaWisdom(`${aiResult.explanation} ${aiResult.ajapaTip || ''}`)}
                  className="flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-white/80 hover:bg-white px-2.5 py-1 rounded-full border border-rose-200 shadow-2xs transition-all"
                  title="Listen to Ajapsi Wisdom"
                >
                  <Volume2 className="w-3.5 h-3.5 text-rose-600" />
                  <span>Listen</span>
                </button>
              </div>

              <p className="text-xs font-semibold leading-relaxed">{aiResult.explanation}</p>
              {aiResult.ajapaTip && (
                <p className="text-[11px] italic font-medium opacity-90">"{aiResult.ajapaTip}"</p>
              )}
            </div>
          )}
        </div>

        {/* Right: Interactive Needs vs Wants Quiz Game */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900 text-base">Needs vs Wants Matching Game</h2>
              <p className="text-xs text-slate-500">Pick whether each item is a Need (Must Have) or Want (Nice to Have)!</p>
            </div>
            {gameScore !== null && (
              <span className="text-xs font-extrabold bg-rose-100 text-rose-700 px-3 py-1 rounded-full">
                Score: {gameScore}/{gameItems.length}
              </span>
            )}
          </div>

          <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
            {gameItems.map((item) => {
              const selected = gameAnswers[item.id];
              return (
                <div key={item.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{item.name}</p>
                    <p className="text-[10px] text-slate-500">{item.desc}</p>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => handleSelectGameOption(item.id, 'Need')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                        selected === 'Need'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Need
                    </button>
                    <button
                      onClick={() => handleSelectGameOption(item.id, 'Want')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                        selected === 'Want'
                          ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Want
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={handleCheckGame}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition-all"
          >
            Check Answers & Score
          </button>
        </div>

      </div>

      {/* Spending Ledger with "Worth It?" Emoji Ratings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="font-extrabold text-slate-900 text-base">Spending Ledger & "Worth It?" Reflections</h2>
        
        {/* New Spending Log Entry Form */}
        <form onSubmit={handleAddSpendingLog} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <p className="text-xs font-bold text-slate-800">Record a New Purchase in your Journal</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              placeholder="Item Purchased (e.g. Candy Bar)"
              value={logDesc}
              onChange={(e) => setLogDesc(e.target.value)}
              className="text-xs p-2.5 bg-white border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
            />

            <input
              type="number"
              step="0.10"
              required
              placeholder="Cost ($)"
              value={logCost}
              onChange={(e) => setLogCost(e.target.value)}
              className="text-xs p-2.5 bg-white border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
            />

            <select
              value={logType}
              onChange={(e) => setLogType(e.target.value as 'Need' | 'Want')}
              className="text-xs p-2.5 bg-white border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
            >
              <option value="Need">Need (Must Have)</option>
              <option value="Want">Want (Nice to Have)</option>
            </select>

            <select
              value={logRating}
              onChange={(e) => setLogRating(e.target.value as any)}
              className="text-xs p-2.5 bg-white border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
            >
              <option value="great">😊 Worth It! (Loved it)</option>
              <option value="okay">😐 Okay (Tasted good, gone now)</option>
              <option value="regret">☹️ Regret (Wish I saved coins)</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition-all"
          >
            Log Purchase in Journal
          </button>
        </form>

        {/* Journal Entries Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th className="p-3">Date</th>
                <th className="p-3">Item Purchased</th>
                <th className="p-3">Type</th>
                <th className="p-3">Cost</th>
                <th className="p-3">Was it Worth It?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {safeLedger.filter(l => l.type === 'spending').map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="p-3 text-slate-500">{item.date}</td>
                  <td className="p-3 font-bold text-slate-900">{item.description}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      item.needOrWant === 'Need' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.needOrWant || 'Want'}
                    </span>
                  </td>
                  <td className="p-3 font-extrabold text-slate-900">{currencySymbol}{(item.amount || 0).toFixed(2)}</td>
                  <td className="p-3">
                    {item.worthItRating === 'great' && <span className="flex items-center gap-1 text-emerald-700 font-bold"><Smile className="w-4 h-4" /> Loved it!</span>}
                    {item.worthItRating === 'okay' && <span className="flex items-center gap-1 text-amber-700 font-bold"><Meh className="w-4 h-4" /> Okay</span>}
                    {item.worthItRating === 'regret' && <span className="flex items-center gap-1 text-rose-700 font-bold"><Frown className="w-4 h-4" /> Regret</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
