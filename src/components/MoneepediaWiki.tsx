import React, { useState } from 'react';
import { MoneepediaTerm } from '../types';
import { MONEEPEDIA_TERMS } from '../data/moneepediaData';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  Volume2, 
  Layers, 
  Bot, 
  TrendingUp, 
  ShieldAlert, 
  Coins, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';

interface MoneepediaWikiProps {
  childAge?: number;
}

export const MoneepediaWiki: React.FC<MoneepediaWikiProps> = ({ childAge = 10 }) => {
  const mascotName = getMascotName(childAge);
  const isYouth = childAge >= 13;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'wiki' | 'ai-ask'>('wiki');
  const [viewAgeMode, setViewAgeMode] = useState<'auto' | 'kid' | 'youth'>('auto');

  // AI Ask state
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const categories = ['All', 'Savings & Jars', 'Investing & Growth', 'Banking & Cards', 'Crypto & Tech', 'Budget & Chores', 'Taxes & Economy'];

  const filteredTerms = MONEEPEDIA_TERMS.filter((t) => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch = t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.kidDefinition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.youthDefinition.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAskAi = async () => {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiResponse(null);

    try {
      const res = await fetch('/api/ajapa-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: `Explain the financial concept "${aiQuery}" in simple terms for a ${childAge}-year-old child using Moneepedia style with a real world example and a ${mascotName} tip!`,
          childContext: { childAge }
        })
      });

      const data = await res.json();
      const answer = data.reply || `${mascotName} says: Great question! "${aiQuery}" is a key financial idea. Always break big money terms down into small steps!`;
      setAiResponse(answer);
      speakAjapaWisdom(answer);
    } catch {
      const fallback = `${mascotName} says: "${aiQuery}" is simple! Think of it as a tool to help you make smarter choices with your money.`;
      setAiResponse(fallback);
      speakAjapaWisdom(fallback);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-rose-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-purple-700/50">
        <div className="absolute -right-10 -bottom-10 opacity-15 pointer-events-none">
          <BookOpen className="w-80 h-80 text-white" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/30 border border-purple-400/30 text-amber-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Moneepedia • Visual Financial Wiki for Kids & Youth</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Simple Money Terms Explained Fast 📚
            </h1>

            <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
              Explore bite-sized definitions, photorealistic explainer cards, and animated diagrams inspired by Investopedia—curated by <span className="font-bold text-amber-300">{mascotName}</span>!
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
              <button
                onClick={() => setActiveTab('wiki')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                  activeTab === 'wiki'
                    ? 'bg-amber-400 text-purple-950 border-amber-300 shadow-md scale-105'
                    : 'bg-purple-800/60 text-purple-200 border-purple-700 hover:bg-purple-800'
                }`}
              >
                📖 Explore Moneepedia Dictionary
              </button>

              <button
                onClick={() => setActiveTab('ai-ask')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                  activeTab === 'ai-ask'
                    ? 'bg-amber-400 text-purple-950 border-amber-300 shadow-md scale-105'
                    : 'bg-purple-800/60 text-purple-200 border-purple-700 hover:bg-purple-800'
                }`}
              >
                🤖 Ask Moneepedia AI
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center shrink-0 flex flex-col items-center gap-2">
            <MascotAvatar childAge={childAge} size="xl" showBadge={true} />
            <span className="text-xs font-extrabold text-amber-200">
              {isYouth ? 'Youth Mode (13+)' : 'Kids Mode (0-12)'}
            </span>
          </div>
        </div>
      </div>

      {activeTab === 'wiki' ? (
        <>
          {/* Search & Age Mode Controls */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search any money term (e.g., compound interest, jars, debit, inflation)..."
                  className="w-full text-xs pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* View Age Mode Switcher */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs shrink-0">
                <span className="text-[10px] text-slate-500 font-bold px-2">Explanation Depth:</span>
                <button
                  onClick={() => setViewAgeMode('auto')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    viewAgeMode === 'auto' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Auto ({isYouth ? 'Youth' : 'Kids'})
                </button>
                <button
                  onClick={() => setViewAgeMode('kid')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    viewAgeMode === 'kid' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Kids (0-12)
                </button>
                <button
                  onClick={() => setViewAgeMode('youth')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    viewAgeMode === 'youth' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Youth (13+)
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-bold border shrink-0 transition-all ${
                    selectedCategory === cat
                      ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Dictionary Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTerms.map((term) => {
              const showYouthText = viewAgeMode === 'youth' || (viewAgeMode === 'auto' && isYouth);

              return (
                <div 
                  key={term.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    {/* Photorealistic Image Top Banner */}
                    <div className="relative h-44 overflow-hidden">
                      <img 
                        src={term.imageUrl} 
                        alt={term.term} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent" />
                      
                      <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-purple-900 border border-white shadow-xs uppercase">
                          {term.category}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <h3 className="text-lg font-black text-white group-hover:text-amber-300 transition-colors flex items-center gap-2">
                          <span>{term.term}</span>
                        </h3>
                      </div>
                    </div>

                    {/* Definition Content */}
                    <div className="p-5 space-y-4">
                      {/* Mode Badge */}
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                        <span>Explanation Mode:</span>
                        <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                          {showYouthText ? '🎓 Youth Definition (13+)' : '🐢 Kid Definition (0-12)'}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium bg-slate-50 p-3 rounded-2xl border border-slate-200">
                        {showYouthText ? term.youthDefinition : term.kidDefinition}
                      </p>

                      {/* Real World Example */}
                      <div className="bg-amber-50/70 p-3 rounded-2xl border border-amber-200 text-xs">
                        <p className="font-extrabold text-amber-900 mb-0.5 flex items-center gap-1">
                          <span>💡 Real World Example:</span>
                        </p>
                        <p className="text-amber-950 leading-relaxed">{term.realWorldExample}</p>
                      </div>

                      {/* Mascot Tip */}
                      <div className="bg-rose-50 p-3 rounded-2xl border border-rose-200 text-xs flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <MascotAvatar childAge={childAge} size="sm" />
                          <div>
                            <p className="font-extrabold text-rose-900 text-[10px]">{mascotName}'s Advice</p>
                            <p className="text-rose-950 text-xs font-semibold">{term.ajapaTip}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => speakAjapaWisdom(`${term.term}. ${term.ajapaTip}`)}
                          className="p-1.5 rounded-xl bg-white text-rose-700 hover:bg-rose-100 border border-rose-200 shadow-2xs transition-all"
                          title="Listen to Tip"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Animated Step-by-Step Visual Explainer Diagram */}
                      {term.explainerDiagram && (
                        <div className="border border-purple-200 rounded-2xl p-4 bg-gradient-to-br from-purple-50 via-white to-purple-50/40 space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black text-purple-900 flex items-center gap-1.5">
                              <Layers className="w-4 h-4 text-purple-600" />
                              <span>{term.explainerDiagram.title}</span>
                            </h4>
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-purple-200 text-purple-800">
                              Visual Explainer
                            </span>
                          </div>

                          <div className="space-y-2">
                            {term.explainerDiagram.steps.map((s) => (
                              <div key={s.stepNumber} className="flex items-start gap-2.5 bg-white p-2.5 rounded-xl border border-purple-100 shadow-2xs">
                                <div className="w-5 h-5 rounded-full bg-purple-600 text-white font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                  {s.stepNumber}
                                </div>
                                <div className="text-xs">
                                  <p className="font-extrabold text-slate-900">{s.title}</p>
                                  <p className="text-[11px] text-slate-600">{s.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Ask Moneepedia AI View */
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">Ask Moneepedia AI Anything!</h3>
              <p className="text-xs text-slate-500">Type any financial term or question to get an instant child-friendly breakdown.</p>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskAi()}
              placeholder="e.g., What is the stock market? Why do banks pay interest? What is tax?"
              className="flex-1 text-xs sm:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-medium focus:outline-none focus:border-purple-500"
            />

            <button
              onClick={handleAskAi}
              disabled={aiLoading}
              className="bg-purple-600 hover:bg-purple-700 text-white font-black text-xs px-6 py-3 rounded-2xl shadow-md transition-all flex items-center gap-2 shrink-0 disabled:opacity-50"
            >
              {aiLoading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>{aiLoading ? 'Explaining...' : 'Ask AI'}</span>
            </button>
          </div>

          {/* Example AI Search Prompts */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-[10px] font-bold text-slate-400">Popular Questions:</span>
            {[
              "What is a stock market?",
              "Why do we pay taxes?",
              "How does a credit score work?",
              "What is a digital wallet?"
            ].map((prompt) => (
              <button
                key={prompt}
                onClick={() => { setAiQuery(prompt); }}
                className="text-xs px-3 py-1 rounded-xl bg-purple-50 text-purple-700 font-bold border border-purple-200 hover:bg-purple-100 transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* AI Answer Result Card */}
          {aiResponse && (
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 p-5 rounded-3xl border border-purple-200 shadow-xs space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-purple-200 pb-2">
                <div className="flex items-center gap-2">
                  <MascotAvatar childAge={childAge} size="sm" />
                  <span className="text-xs font-black text-purple-900">
                    {mascotName}'s Moneepedia Breakdown
                  </span>
                </div>

                <button
                  onClick={() => speakAjapaWisdom(aiResponse)}
                  className="flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-white px-2.5 py-1 rounded-full border border-rose-200 shadow-2xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                {aiResponse}
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
