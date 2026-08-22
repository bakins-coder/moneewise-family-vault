import React, { useState } from 'react';
import { ScreenType } from '../../types';
import { speakAjapaWisdom } from '../../utils/textToSpeech';
import { 
  Sparkles, 
  X, 
  Volume2, 
  VolumeX, 
  MessageSquare, 
  Tv, 
  ShieldCheck, 
  Wallet, 
  Compass, 
  ArrowRight, 
  Lightbulb, 
  HelpCircle,
  Play,
  Gift,
  Coins
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AjapaGuideProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onOpenVoiceModal?: () => void;
  onOpenExplainerTour?: () => void;
  onOpenAddEarnings?: () => void;
  onOpenUpgradeSheet?: () => void;
  childName?: string;
  childAge?: number;
}

interface PageTip {
  title: string;
  tip: string;
  voiceScript: string;
  actionLabel: string;
  actionScreen?: ScreenType;
  actionCallback?: string;
}

const PAGE_TIPS: Record<string, PageTip> = {
  home: {
    title: 'Welcome to MoneeWise™ Hub',
    tip: 'Review your 5 Jars and daily streak. Plan every dollar before spending, prioritizing Needs before Wants!',
    voiceScript: 'Welcome back! Remember our golden rule: either plan where your money goes, or spend time wondering where it went!',
    actionLabel: 'Check 5-Jar Split',
    actionScreen: 'jars'
  },
  jars: {
    title: '5-Jar Smart Allocation',
    tip: 'Allocate 20% to Spend (Needs first!), 45% to Savings Shell, 20% to Invest, 10% to Give, and 5% to Emergency Shield.',
    voiceScript: 'In your Spend Jar, always make a list with costs and fund essential needs before buying fun wants.',
    actionLabel: 'Open Spend Budget Planner',
    actionScreen: 'jars'
  },
  shell: {
    title: '45% Patience Shell & Bank',
    tip: 'Your Patience Shell holds your medium & long-term goals. Fill in the 52 plates to earn your Certified Postal Stamp!',
    voiceScript: 'Delayed gratification is your superpower. Color in a plate every time you add savings toward your Want Card!',
    actionLabel: 'Set a Want Card Goal',
    actionScreen: 'shell'
  },
  ledger: {
    title: 'Ledger & Budget Planner',
    tip: 'Log every transaction with its category. Pre-plan upcoming expenses in the Money Plan card.',
    voiceScript: 'Writing down what you spend builds instant self-control and clear financial visibility.',
    actionLabel: 'Add New Record',
    actionScreen: 'ledger'
  },
  daily: {
    title: 'Daily Ledger & Budget Planner',
    tip: 'Log daily earnings, chores, purchases, and track pre-planned spending budgets.',
    voiceScript: 'Writing down what you spend builds instant self-control and clear financial visibility.',
    actionLabel: 'Add New Record',
    actionScreen: 'ledger'
  },
  decision: {
    title: 'Needs vs. Wants Reasoning',
    tip: 'When you want to buy something, test it against the 24-Hour Wait Rule to prevent impulse spending.',
    voiceScript: 'If an item is a Want, sleep on it for 24 hours. If you still desire it tomorrow, see if your 20% Spend Jar covers it!',
    actionLabel: 'Evaluate a Purchase',
    actionScreen: 'decision'
  },
  learn: {
    title: 'LMS Progressive Academy',
    tip: 'Work through Level 1 to 4 quests with comic episodes, interactive simulations, and earn certificate badges.',
    voiceScript: 'Every completed academy level awards bonus Shell Points and unlocks new financial mastery badges!',
    actionLabel: 'Start Next Lesson',
    actionScreen: 'learn'
  },
  parent: {
    title: 'Chief Money Coach Portal',
    tip: 'Configure parental savings match rates (25%–100%), approve chore commissions, and export NotebookLM docs.',
    voiceScript: 'Parents are the chief money mentors. Set a 50% match rate to double your child’s motivation to save.',
    actionLabel: 'View Match Rates',
    actionScreen: 'parent'
  },
  marketplace: {
    title: 'Youth Marketplace & Partner Perks',
    tip: 'Explore teen entrepreneurial services, craft wares, and claim exclusive partner supermarket discount codes.',
    voiceScript: 'Learn entrepreneurship by selling safe chores or claim our verified partner discounts for books and grocery baskets.',
    actionLabel: 'View Partner Perks',
    actionScreen: 'marketplace'
  },
  bank: {
    title: 'Youth High-Yield Bank (+4.25% APY)',
    tip: 'Simulate the power of institutional compounding. Transfer shell cash to the locked vault to earn monthly interest.',
    voiceScript: 'Money sitting idle in a bedroom earns zero. In our High-Yield Vault, it works for you around the clock at four point two five percent APY!',
    actionLabel: 'Deposit to Vault',
    actionScreen: 'bank'
  },
  leaderboard: {
    title: 'Family Trophy Vault & Ranks',
    tip: 'Compete in friendly household savings leagues and see who maintained the longest daily habit streak.',
    voiceScript: 'Cheer on your siblings and household members. Consistency beats intensity every time!',
    actionLabel: 'View Badges',
    actionScreen: 'leaderboard'
  }
};

export const AjapaGuide: React.FC<AjapaGuideProps> = ({
  currentScreen,
  setScreen,
  onOpenVoiceModal,
  onOpenExplainerTour,
  onOpenAddEarnings,
  onOpenUpgradeSheet,
  childName = 'Friend',
  childAge = 10
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeTab, setActiveTab] = useState<'tip' | 'jars' | 'actions'>('tip');

  const currentTip = PAGE_TIPS[currentScreen] || PAGE_TIPS.home;

  const handlePlayVoice = (text: string) => {
    setIsPlayingAudio(true);
    speakAjapaWisdom(
      text,
      () => setIsPlayingAudio(false)
    );
  };

  const handleStopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  return (
    <>
      {/* Floating Badge (Bottom Right, Thumb Accessible) */}
      <div className="fixed bottom-20 right-3.5 lg:bottom-6 lg:right-6 z-40">
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            if (!isOpen) {
              confetti({ particleCount: 20, spread: 35, origin: { x: 0.9, y: 0.85 } });
            }
          }}
          className="relative group flex items-center gap-2 p-1.5 sm:p-2 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white rounded-full shadow-2xl border-2 border-emerald-300 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Ask Ajapa the Torteesorus for Guidance"
          aria-label="Ajapa AI Assistant & Guide"
        >
          {/* Animated Glow Dot */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 border-2 border-white"></span>
          </span>

          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/20 flex items-center justify-center text-2xl shadow-inner shrink-0">
            🐢
          </div>

          <div className="pr-2.5 text-left hidden sm:block">
            <p className="text-[10px] font-black uppercase tracking-wider text-emerald-200 leading-none">AI Guide</p>
            <p className="text-xs font-black text-white leading-tight">Ask Ajapa</p>
          </div>
        </button>
      </div>

      {/* Slide-Up Popover / Interactive Guidance Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-end sm:items-center justify-center sm:justify-end sm:p-6">
          <div 
            className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden max-h-[85vh] flex flex-col animate-in slide-in-from-bottom duration-300"
          >
            {/* Drawer Header */}
            <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white p-4 sm:p-5 relative shrink-0">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 flex items-center justify-center text-2xl shadow-md border-2 border-emerald-300 shrink-0">
                  🐢
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base sm:text-lg font-black tracking-tight">Ajapa the Wise Guide</h3>
                    <span className="bg-emerald-400/20 text-emerald-300 text-[10px] font-extrabold px-2 py-0.2 rounded-full border border-emerald-400/30">
                      In-Context AI
                    </span>
                  </div>
                  <p className="text-xs text-emerald-200 mt-0.5">
                    Guiding {childName} on the journey of delayed gratification.
                  </p>
                </div>
              </div>

              {/* Sub Navigation Tabs */}
              <div className="mt-3.5 flex items-center gap-1 bg-white/10 p-1 rounded-xl border border-white/15">
                <button
                  type="button"
                  onClick={() => setActiveTab('tip')}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                    activeTab === 'tip'
                      ? 'bg-white text-emerald-950 shadow-xs'
                      : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  💡 Page Tip
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('jars')}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                    activeTab === 'jars'
                      ? 'bg-white text-emerald-950 shadow-xs'
                      : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  🏺 5 Jars
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('actions')}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                    activeTab === 'actions'
                      ? 'bg-white text-emerald-950 shadow-xs'
                      : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  ⚡ Quick Tools
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4 bg-slate-50">
              
              {activeTab === 'tip' && (
                <div className="space-y-3.5">
                  <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-2xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold text-xs">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        <span>{currentTip.title}</span>
                      </div>
                      <button
                        onClick={() => isPlayingAudio ? handleStopVoice() : handlePlayVoice(currentTip.voiceScript)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                          isPlayingAudio 
                            ? 'bg-rose-100 text-rose-700 animate-pulse'
                            : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        }`}
                        title="Listen to Ajapa's voice"
                      >
                        {isPlayingAudio ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Listen</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      "{currentTip.tip}"
                    </p>

                    {currentTip.actionScreen && (
                      <button
                        onClick={() => {
                          setScreen(currentTip.actionScreen!);
                          setIsOpen(false);
                        }}
                        className="mt-2 w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
                      >
                        <span>{currentTip.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Voice Coach Banner */}
                  {onOpenVoiceModal && (
                    <div 
                      onClick={() => {
                        setIsOpen(false);
                        onOpenVoiceModal();
                      }}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-3.5 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl group-hover:scale-110 transition-transform">🎙️</span>
                        <div>
                          <p className="text-xs font-black">Live Voice Chat with Ajapa</p>
                          <p className="text-[11px] text-amber-100">Ask any money question in natural conversation.</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white shrink-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'jars' && (
                <div className="space-y-3 text-xs">
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
                    <h4 className="font-extrabold text-slate-900 flex items-center gap-1.5">
                      <span>🏺</span>
                      <span>The 5-Jar Golden Allocation Formula</span>
                    </h4>
                    <p className="text-slate-600 text-[11px]">
                      "Either plan where your money goes, or spend time wondering where it went."
                    </p>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between p-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200">
                        <span className="font-bold">🛍️ 20% Spend Jar</span>
                        <span className="text-[11px]">Pre-planned Needs first!</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-xl bg-rose-50 text-rose-900 border border-rose-200">
                        <span className="font-bold">🐢 45% Patience Shell</span>
                        <span className="text-[11px]">Medium & Long-Term Goals</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200">
                        <span className="font-bold">📈 20% Invest Jar</span>
                        <span className="text-[11px]">Compound Wealth & Index</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-xl bg-pink-50 text-pink-900 border border-pink-200">
                        <span className="font-bold">💖 10% Give Jar</span>
                        <span className="text-[11px]">Community Charity & Gifts</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-xl bg-blue-50 text-blue-900 border border-blue-200">
                        <span className="font-bold">🛡️ 5% Emergency Shield</span>
                        <span className="text-[11px]">Reserved Repair Buffer</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setScreen('jars');
                      setIsOpen(false);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold shadow-sm transition-all"
                  >
                    Open 5-Jar Visualizer →
                  </button>
                </div>
              )}

              {activeTab === 'actions' && (
                <div className="grid grid-cols-1 gap-2 text-xs">
                  {onOpenAddEarnings && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        onOpenAddEarnings();
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 shadow-2xs transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                          💰
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900">Log Earnings / Chores</p>
                          <p className="text-[10px] text-slate-500">Auto-split across the 5 Jars</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                    </button>
                  )}

                  {onOpenExplainerTour && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        onOpenExplainerTour();
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 hover:border-rose-300 shadow-2xs transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                          🎬
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900">Interactive Video App Tour</p>
                          <p className="text-[10px] text-slate-500">5 animated voice chapters</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 transition-colors" />
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setScreen('marketplace');
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 shadow-2xs transition-all text-left group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                        🎁
                      </div>
                      <div>
                        <p className="font-extrabold text-slate-900">Partner Perks & Vouchers</p>
                        <p className="text-[10px] text-slate-500">Supermarket & book discounts</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
                  </button>

                  {onOpenUpgradeSheet && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        onOpenUpgradeSheet();
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200 hover:border-amber-300 shadow-2xs transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                          👑
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900">MoneeWise VIP Upgrade</p>
                          <p className="text-[10px] text-slate-500">Family Vault & Video Studio</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-amber-600 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
};
