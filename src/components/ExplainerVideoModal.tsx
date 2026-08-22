import React, { useState, useEffect, useRef } from 'react';
import { ScreenType, ChildProfile } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom, stopAjapaSpeech } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  X, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  ArrowRight,
  Tv,
  Coins,
  ShieldAlert,
  Flame,
  Gift,
  UserCheck,
  Wallet,
  ShoppingBag,
  ExternalLink,
  Target,
  Trophy,
  FastForward,
  Rewind
} from 'lucide-react';

interface ExplainerVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  setScreen?: (screen: ScreenType) => void;
  childProfile?: ChildProfile;
  childAge?: number;
}

interface Chapter {
  id: number;
  title: string;
  shortTitle: string;
  durationSeconds: number;
  startTimeFormatted: string;
  icon: React.ElementType;
  color: string;
  targetScreen: ScreenType;
  voiceScript: string;
  subtitles: string[];
  keyHighlights: string[];
}

const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'The 5 Jars Allocation System & Budgeting',
    shortTitle: '1. The 5 Jars',
    durationSeconds: 35,
    startTimeFormatted: '0:00',
    icon: Wallet,
    color: 'from-amber-500 to-rose-600',
    targetScreen: 'jars',
    voiceScript: "Welcome to MoneeWise! The core secret of financial mastery is the 5 Jars System. Whenever you earn money, never spend it all! Split it wisely: 45 percent goes into your Savva Patience Shell for medium and long-term goals, 20 percent for everyday Spend with a pre-created Needs-First budget, 20 percent to Invest and compound your wealth, 10 percent to Give and support causes you love, and 5 percent as an Emergency reserve. This simple rule builds indestructible wealth!",
    subtitles: [
      "Welcome to MoneeWise! Discover the secret of financial mastery with the 5 Jars.",
      "Whenever you earn money, give every dollar a job: 45% Save, 20% Spend, 20% Invest, 10% Give, 5% Emergency.",
      "In the 20% Spend Jar, pre-plan every item with its cost, prioritizing Needs before Wants!",
      "Following this allocation turns every child into a confident, disciplined money master!"
    ],
    keyHighlights: [
      "Savva Shell (45%): Medium & long-term delayed gratification goals",
      "Spend Jar (20%): Pre-planned budget list giving priority to Needs before Wants",
      "Invest Jar (20%): Compound growth simulations and wealth building",
      "Give Jar (10%): Community impact, empathy, and family gifts",
      "Emergency (5%): Reserved protection buffer with parent approval"
    ]
  },
  {
    id: 2,
    title: 'The 45% Patience Shell & Confetti Milestones',
    shortTitle: '2. Patience Shell',
    durationSeconds: 35,
    startTimeFormatted: '0:35',
    icon: ShieldAlert,
    color: 'from-blue-600 to-indigo-600',
    targetScreen: 'shell',
    voiceScript: "Meet the Patience Shell Bank! Inspired by the wise tortoise, this bank teaches the superpower of delayed gratification. Color in the 52 shell plates as you save for your dream goals like bikes, robotics kits, or college funds. Celebrate with joyful confetti when you hit 50 percent halfway, 75 percent home stretch, and 100 percent goal victory!",
    subtitles: [
      "Meet the Patience Shell Bank, inspired by the wise African tortoise Ajapa!",
      "Delayed gratification is your money superpower: slow and steady wins the race.",
      "Watch your 52 shell plates fill up toward your dream savings goals.",
      "Enjoy automatic confetti celebrations at 50% halfway, 75% stretch, and 100% victory!"
    ],
    keyHighlights: [
      "52-Plate Visual Thermometer: Tracks weekly & milestone savings",
      "Confetti Milestones: Automatic celebrations at 50%, 75%, and 100%",
      "Custom Goals: Set categories for short-term, mid-term, and big dreams",
      "Mascot Cheers: Voice encouragement from Ajapa and Ajapsi"
    ]
  },
  {
    id: 3,
    title: 'Daily Financial Habit Flame & Streaks',
    shortTitle: '3. Habit Flame',
    durationSeconds: 30,
    startTimeFormatted: '1:10',
    icon: Flame,
    color: 'from-orange-500 to-amber-500',
    targetScreen: 'home',
    voiceScript: "Consistency is key! The Daily Habit Streak counter tracks your daily financial actions. Review your jars, log a chore, answer the daily money riddle, or add savings to keep your flame burning. Watch your flame evolve from a Spark Starter all the way to a Cosmic Supernova!",
    subtitles: [
      "Consistency creates wealth! Track your daily habits with the dynamic Flame Counter.",
      "Complete simple daily tasks: review jars, log chores, solve Ajapa's money riddle.",
      "Watch your flame level up across 5 powerful visual evolution tiers!",
      "Never break the streak to earn bonus coins and community badges!"
    ],
    keyHighlights: [
      "5 Evolving Flame Tiers: From Spark Starter to Cosmic Supernova",
      "7-Day Active Calendar: Visual consistency matrix",
      "Daily Money Riddle: Earn 5 bonus coins daily",
      "Habit Checklist: 4 simple daily financial behaviors"
    ]
  },
  {
    id: 4,
    title: 'Earning Quests, Chores & Commission',
    shortTitle: '4. Earning Quests',
    durationSeconds: 30,
    startTimeFormatted: '1:40',
    icon: Coins,
    color: 'from-emerald-600 to-teal-600',
    targetScreen: 'home',
    voiceScript: "Money doesn't grow on trees; it is earned through service, responsibility, and value creation. Check off your daily chore quests like dishwashing, pet care, and green recycling missions. Then allocate your hard-earned commission directly into your 5 jars with a single tap!",
    subtitles: [
      "Money is earned through service, responsibility, and delivering value.",
      "Check off daily chore quests: household chores, yard work, and green missions.",
      "Earn commission allowances and tap 'Add Earnings' to split across jars.",
      "Green missions reward eco-friendly habits with bonus shell points!"
    ],
    keyHighlights: [
      "Daily Chore Checklist: Mon-Sat completion tracking",
      "Green Missions: Environmental & recycling activities",
      "Custom Quests: Add personalized chores with parent rates",
      "One-Tap Jar Splitter: Automatically applies the 45/15/15/10/15 rule"
    ]
  },
  {
    id: 5,
    title: 'Vendor Loyalty Points & Real-World Redemptions',
    shortTitle: '5. Loyalty & Redemptions',
    durationSeconds: 35,
    startTimeFormatted: '2:10',
    icon: Gift,
    color: 'from-pink-600 to-rose-600',
    targetScreen: 'loyalty',
    voiceScript: "Turn your good habits into real rewards! Earn Shell Points by volunteering for community cleanup, completing quizzes, and hitting savings goals. Redeem your points at partner vendors like Domino's Pizza, Target supermarkets, H&M clothing stores, and movie theaters. Generate instant digital vouchers and barcodes to scan at checkout!",
    subtitles: [
      "Turn your financial discipline into exciting real-world rewards!",
      "Earn Shell Points via CSR volunteering, daily streaks, and savings achievements.",
      "Redeem for partner vouchers: eateries, clothing stores, supermarkets, and cinema.",
      "Generate digital QR codes and barcodes to present at retail checkout!"
    ],
    keyHighlights: [
      "Partner Categories: Eateries, Apparel, Groceries, Cinema & Gaming",
      "Instant Barcodes & QR Codes: Ready for in-store or online redemption",
      "CSR Integration: Upload volunteer proof for instant bonus points",
      "Voucher Vault: Save and track active vs used merchant passes"
    ]
  },
  {
    id: 6,
    title: 'Parent Coach, Match Rates & Family Vault',
    shortTitle: '6. Parent Vault',
    durationSeconds: 35,
    startTimeFormatted: '2:45',
    icon: UserCheck,
    color: 'from-purple-600 to-indigo-700',
    targetScreen: 'parent',
    voiceScript: "Parents are the ultimate coaches! The Parent Portal allows guardians to set interest match rates like a 50 percent savings match, approve or lock transactions, schedule chore allowances, and view household leaderboards. MoneeWise keeps families connected, transparent, and financially empowered!",
    subtitles: [
      "Parents are the co-pilots in their children's financial journey.",
      "Set savings match incentives (e.g. 50% match on shell savings).",
      "Approve purchases, manage allowance contracts, and print certificates.",
      "Sync with family household codes for friendly multi-child leaderboards!"
    ],
    keyHighlights: [
      "Parent Match Rate: Double child savings with matching contributions",
      "Ledger Approvals: Review needs vs wants transactions",
      "Household Code: Link siblings and parents in a shared family vault",
      "Printable Certificates: Official Ajapa Wisdom milestone diplomas"
    ]
  }
];

export const ExplainerVideoModal: React.FC<ExplainerVideoModalProps> = ({
  isOpen,
  onClose,
  setScreen = (_screen: ScreenType) => {},
  childProfile,
  childAge = 10
}) => {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [progressSec, setProgressSec] = useState(0);
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'interactive' | 'highlights'>('interactive');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const mascotName = getMascotName(childAge);
  const currentChapter = CHAPTERS[currentChapterIndex];

  // Total tour duration
  const totalTourSeconds = CHAPTERS.reduce((acc, c) => acc + c.durationSeconds, 0);

  // Play narration when chapter changes or when isPlaying is true
  useEffect(() => {
    if (!isOpen) {
      stopAjapaSpeech();
      setIsPlaying(false);
      return;
    }

    if (isPlaying && !isMuted) {
      speakAjapaWisdom(currentChapter.voiceScript);
    } else {
      stopAjapaSpeech();
    }

    return () => {
      stopAjapaSpeech();
    };
  }, [isOpen, currentChapterIndex, isPlaying, isMuted]);

  // Video timeline progress timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgressSec(prev => {
          if (prev >= currentChapter.durationSeconds) {
            // Move to next chapter if available
            if (currentChapterIndex < CHAPTERS.length - 1) {
              setCurrentChapterIndex(curr => curr + 1);
              return 0;
            } else {
              setIsPlaying(false);
              confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
              return currentChapter.durationSeconds;
            }
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentChapterIndex, currentChapter.durationSeconds, playbackSpeed]);

  // Subtitle sync based on chapter progress percentage
  useEffect(() => {
    const pct = progressSec / (currentChapter.durationSeconds || 1);
    const subCount = currentChapter.subtitles.length;
    const nextSubIdx = Math.min(subCount - 1, Math.floor(pct * subCount));
    setSubtitleIndex(nextSubIdx);
  }, [progressSec, currentChapter]);

  // Reset chapter progress when switching chapters
  const handleSelectChapter = (index: number) => {
    stopAjapaSpeech();
    setCurrentChapterIndex(index);
    setProgressSec(0);
    setSubtitleIndex(0);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextChapter = () => {
    if (currentChapterIndex < CHAPTERS.length - 1) {
      handleSelectChapter(currentChapterIndex + 1);
    }
  };

  const handlePrevChapter = () => {
    if (currentChapterIndex > 0) {
      handleSelectChapter(currentChapterIndex - 1);
    }
  };

  const handleJumpToAppScreen = () => {
    stopAjapaSpeech();
    onClose();
    if (setScreen) {
      setScreen(currentChapter.targetScreen);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-700 overflow-hidden text-white my-auto flex flex-col max-h-[95vh]">
        
        {/* Top Header Bar */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-600 to-amber-500 flex items-center justify-center text-white shadow-lg border border-white/20">
              <Tv className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300">
                  MoneeWise Guided Video Masterclass
                </span>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                  Voice + Visual Demo
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white flex items-center gap-2 mt-0.5">
                <span>How to Use MoneeWise</span>
                <span className="text-xs text-slate-400 font-normal hidden sm:inline">• Guided by {mascotName}</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsMuted(!isMuted);
                if (!isMuted) stopAjapaSpeech();
              }}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isMuted 
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
              title={isMuted ? 'Unmute Mascot Voice' : 'Mute Mascot Voice'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button
              type="button"
              onClick={() => {
                stopAjapaSpeech();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Canvas Stage & Visual Simulator */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          
          {/* Main Simulated Screen Stage */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700 bg-gradient-to-b from-slate-950 to-slate-900 shadow-2xl">
            
            {/* Animated Demo Canvas for Active Chapter */}
            <div className="aspect-video w-full relative flex flex-col justify-between p-4 sm:p-6 overflow-hidden bg-radial from-slate-800/40 to-slate-950">
              
              {/* Floating Chapter Badge */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-md">
                  {React.createElement(currentChapter.icon, { className: 'w-4 h-4 text-amber-400' })}
                  <span className="text-xs font-black text-amber-300">{currentChapter.title}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-300 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-white/10">
                    {Math.floor(progressSec / 60)}:{String(progressSec % 60).padStart(2, '0')} / 0:{String(currentChapter.durationSeconds).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Dynamic Interactive Visual Demonstration based on Chapter */}
              <div className="my-auto py-2 z-10 flex flex-col items-center justify-center text-center">
                
                {/* CHAPTER 1: 5 JARS VISUAL DEMO */}
                {currentChapter.id === 1 && (
                  <div className="w-full max-w-lg space-y-3">
                    <div className="flex items-center justify-center gap-1.5 sm:gap-3">
                      {[
                        { name: 'Savva Shell', pct: '45%', icon: '🛡️', color: 'bg-blue-500/20 border-blue-400 text-blue-300' },
                        { name: 'Spend', pct: '15%', icon: '🛍️', color: 'bg-rose-500/20 border-rose-400 text-rose-300' },
                        { name: 'Invest', pct: '15%', icon: '🌱', color: 'bg-emerald-500/20 border-emerald-400 text-emerald-300' },
                        { name: 'Give', pct: '10%', icon: '❤️', color: 'bg-pink-500/20 border-pink-400 text-pink-300' },
                        { name: 'Emergency', pct: '15%', icon: '🚨', color: 'bg-amber-500/20 border-amber-400 text-amber-300' },
                      ].map((jar, idx) => (
                        <div 
                          key={jar.name}
                          className={`flex-1 p-2 sm:p-3 rounded-2xl border ${jar.color} flex flex-col items-center justify-center transition-all ${
                            isPlaying ? 'animate-pulse' : ''
                          }`}
                          style={{ animationDelay: `${idx * 200}ms` }}
                        >
                          <span className="text-xl sm:text-2xl">{jar.icon}</span>
                          <span className="text-[10px] sm:text-xs font-black mt-1">{jar.pct}</span>
                          <span className="text-[8px] sm:text-[10px] font-bold opacity-80 truncate">{jar.name}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-amber-200 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20 inline-block font-semibold">
                      💡 45/15/15/10/15 Formula automatically divides your income!
                    </p>
                  </div>
                )}

                {/* CHAPTER 2: PATIENCE SHELL & CONFETTI MILESTONES */}
                {currentChapter.id === 2 && (
                  <div className="w-full max-w-md space-y-3">
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-3xl shadow-xl border-2 border-blue-200 animate-bounce">
                        🐢
                      </div>
                      <div className="space-y-1.5 text-left flex-1">
                        <div className="flex justify-between text-xs font-bold text-slate-300">
                          <span>52-Plate Savings Goal</span>
                          <span className="text-emerald-400 font-black">75% Reached</span>
                        </div>
                        <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden p-0.5 border border-slate-600 relative">
                          <div className="bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 h-full rounded-full w-3/4 transition-all duration-700" />
                          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/70" />
                          <div className="absolute top-0 bottom-0 left-3/4 w-0.5 bg-white/70" />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                          <span className="text-blue-300">50% Confetti 🎉</span>
                          <span className="text-purple-300">75% Fire 🔥</span>
                          <span className="text-emerald-300">100% Trophy 🏆</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* CHAPTER 3: DAILY HABIT FLAME STREAK */}
                {currentChapter.id === 3 && (
                  <div className="w-full max-w-md space-y-3">
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-600 flex items-center justify-center text-3xl shadow-lg border-2 border-amber-300 animate-pulse">
                        🔥
                      </div>
                      <div className="text-left space-y-1">
                        <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                          Day 5: Inferno Achiever Tier
                        </span>
                        <h4 className="text-sm font-black text-white">5-Day Consistent Streak</h4>
                        <div className="flex gap-1">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                            <span 
                              key={i} 
                              className={`w-5 h-5 rounded-md text-[9px] font-black flex items-center justify-center ${
                                i < 5 ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-800 text-slate-500'
                              }`}
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* CHAPTER 4: EARNING QUESTS & CHORES */}
                {currentChapter.id === 4 && (
                  <div className="w-full max-w-md space-y-2 bg-slate-900/80 p-3 rounded-2xl border border-slate-700 text-left">
                    <span className="text-[10px] font-black uppercase text-emerald-400">Weekly Chore Checklist</span>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between p-1.5 rounded-lg bg-emerald-500/20 text-emerald-200 border border-emerald-500/30">
                        <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Wash Breakfast Dishes</span>
                        <span className="font-black text-emerald-300">+$2.00</span>
                      </div>
                      <div className="flex items-center justify-between p-1.5 rounded-lg bg-emerald-500/20 text-emerald-200 border border-emerald-500/30">
                        <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Plant Community Garden (Green)</span>
                        <span className="font-black text-emerald-300">+$3.50</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* CHAPTER 5: VENDOR LOYALTY POINTS & REDEMPTIONS */}
                {currentChapter.id === 5 && (
                  <div className="w-full max-w-md space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-center">
                        <span className="text-xl">🍕</span>
                        <p className="text-[10px] font-black text-rose-200">Domino's Pizza</p>
                        <span className="text-[9px] text-amber-300 font-bold">150 Pts</span>
                      </div>
                      <div className="p-2 rounded-xl bg-blue-500/20 border border-blue-400/40 text-center">
                        <span className="text-xl">🎯</span>
                        <p className="text-[10px] font-black text-blue-200">Target Voucher</p>
                        <span className="text-[9px] text-amber-300 font-bold">200 Pts</span>
                      </div>
                      <div className="p-2 rounded-xl bg-pink-500/20 border border-pink-400/40 text-center">
                        <span className="text-xl">👗</span>
                        <p className="text-[10px] font-black text-pink-200">H&M Fashion</p>
                        <span className="text-[9px] text-amber-300 font-bold">250 Pts</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-pink-200 font-medium">
                      🎫 Earn Shell Points via CSR volunteering & redeem instant scannable barcodes!
                    </p>
                  </div>
                )}

                {/* CHAPTER 6: PARENT VAULT & MATCH RATES */}
                {currentChapter.id === 6 && (
                  <div className="w-full max-w-md space-y-2 bg-purple-900/30 p-3 rounded-2xl border border-purple-500/30 text-left">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-purple-300">Guardian 50% Savings Match</span>
                      <span className="text-emerald-400 font-black">Active 🟢</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/80 border border-purple-400/30 flex items-center justify-between text-xs">
                      <span>Child saves $20.00 in Shell</span>
                      <span className="text-amber-400 font-black">+ Parent adds $10.00!</span>
                    </div>
                  </div>
                )}

              </div>

              {/* Subtitles & Closed Captions Bar */}
              <div className="bg-slate-950/90 backdrop-blur-md p-2.5 rounded-xl border border-white/10 z-10 flex items-center gap-2">
                <MascotAvatar childAge={childAge} size="sm" className="shrink-0" />
                <p className="text-xs sm:text-sm text-amber-200 font-semibold italic text-left leading-snug flex-1">
                  "{currentChapter.subtitles[subtitleIndex] || currentChapter.subtitles[0]}"
                </p>
              </div>

            </div>

            {/* Video Controls Bar */}
            <div className="bg-slate-950 p-3 border-t border-slate-800 flex flex-col gap-2">
              
              {/* Scrub timeline */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400">
                  {Math.floor(progressSec / 60)}:{String(progressSec % 60).padStart(2, '0')}
                </span>
                <input
                  type="range"
                  min={0}
                  max={currentChapter.durationSeconds}
                  value={progressSec}
                  onChange={(e) => setProgressSec(parseInt(e.target.value))}
                  className="flex-1 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
                <span className="text-[10px] font-mono text-slate-400">
                  0:{String(currentChapter.durationSeconds).padStart(2, '0')}
                </span>
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevChapter}
                    disabled={currentChapterIndex === 0}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition-colors cursor-pointer"
                    title="Previous Chapter"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-black text-xs shadow-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Pause' : 'Play Tour'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextChapter}
                    disabled={currentChapterIndex === CHAPTERS.length - 1}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition-colors cursor-pointer"
                    title="Next Chapter"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProgressSec(0);
                      if (isPlaying && !isMuted) speakAjapaWisdom(currentChapter.voiceScript);
                    }}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                    title="Replay Voice & Visuals"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Jump to live app button */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleJumpToAppScreen}
                    className="flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-xl font-black text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Try In App</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* Chapter Selector Strip */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>EXPLORE ALL 6 CHAPTERS</span>
              <span>Chapter {currentChapterIndex + 1} of {CHAPTERS.length}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {CHAPTERS.map((ch, idx) => {
                const Icon = ch.icon;
                const isActive = currentChapterIndex === idx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isActive
                        ? 'bg-rose-600 text-white border-rose-400 shadow-md ring-2 ring-rose-500/50'
                        : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                      <span className="text-[9px] font-mono opacity-75">{ch.startTimeFormatted}</span>
                    </div>
                    <p className="text-[10px] font-bold line-clamp-2 leading-tight">
                      {ch.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Key Learning Highlights for Active Chapter */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-left">
            <h4 className="text-xs font-black uppercase text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Chapter Key Takeaways: {currentChapter.title}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {currentChapter.keyHighlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
