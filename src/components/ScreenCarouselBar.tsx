import React, { useRef, useState } from 'react';
import { ScreenType } from '../types';
import { 
  Home, 
  Wallet, 
  ShieldAlert, 
  Scale, 
  Tv, 
  UserCheck, 
  Camera, 
  ChevronLeft, 
  ChevronRight,
  Layers,
  Sparkles,
  BookOpen,
  Receipt,
  Crown,
  Briefcase,
  Gift,
  Building2,
  Leaf,
  Trophy
} from 'lucide-react';

interface ScreenCarouselBarProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  totalBalance: number;
  shellBalance: number;
}

export const SCREENS_META: Array<{
  id: ScreenType;
  title: string;
  shortLabel: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  badge: string;
  coverImage: string;
}> = [
  {
    id: 'home',
    title: 'Home Dashboard',
    shortLabel: 'Home',
    subtitle: 'Overview & Goals',
    icon: Home,
    color: '#E11D48',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    badge: 'Main Hub',
    coverImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'jars',
    title: '5 Jars System',
    shortLabel: '5 Jars',
    subtitle: 'Rules & Allocations',
    icon: Wallet,
    color: '#D97706',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    badge: '5 Jars',
    coverImage: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'shell',
    title: 'Savings Shell',
    shortLabel: 'Shell (45%)',
    subtitle: '45% Patience Shell',
    icon: ShieldAlert,
    color: '#2563EB',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    badge: '45% Shield',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'decision',
    title: 'Needs vs Wants',
    shortLabel: 'Needs/Wants',
    subtitle: 'AI Evaluator & Game',
    icon: Scale,
    color: '#059669',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    badge: 'Decision Engine',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0a6756285a8a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ledger',
    title: 'Daily Ledger & Budget',
    shortLabel: 'Daily Ledger',
    subtitle: 'Logs & Money Planning Card',
    icon: Receipt,
    color: '#B45309',
    bgColor: 'bg-[#FAF6EE]',
    borderColor: 'border-amber-300',
    badge: 'Log & Budget',
    coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'learn',
    title: 'Ajapa Hub & LMS',
    shortLabel: 'LMS Academy',
    subtitle: 'Level Progression & Videos',
    icon: Tv,
    color: '#7C3AED',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    badge: 'LMS Academy',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'moneepedia',
    title: 'Moneepedia Wiki',
    shortLabel: 'Moneepedia',
    subtitle: 'Financial Dictionary & Q&A',
    icon: BookOpen,
    color: '#9333EA',
    bgColor: 'bg-fuchsia-50',
    borderColor: 'border-fuchsia-200',
    badge: 'Monee Wiki',
    coverImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'parent',
    title: 'Parent Coach & Docs',
    shortLabel: 'Parent Vault',
    subtitle: 'Chore Allowance & NotebookLM',
    icon: UserCheck,
    color: '#0284C7',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-200',
    badge: 'Parent & Docs',
    coverImage: 'https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'tutoring',
    title: 'Ajapa Tutoring & Call',
    shortLabel: 'Tutoring',
    subtitle: '1-on-1 & Follow-Up Calls',
    icon: Crown,
    color: '#D97706',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
    badge: 'Paid Feature',
    coverImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'marketplace',
    title: 'Teen Marketplace',
    shortLabel: 'Teen Shop',
    subtitle: 'Wares & VA Services',
    icon: Briefcase,
    color: '#4F46E5',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    badge: 'Teen Hub',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'loyalty',
    title: 'Loyalty Rewards',
    shortLabel: 'Loyalty Perks',
    subtitle: 'Merchants & QR Vouchers',
    icon: Gift,
    color: '#DB2777',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    badge: 'Supermarkets & Cinema',
    coverImage: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bank',
    title: 'Bank Transfers',
    shortLabel: 'Bank Vault',
    subtitle: 'Chase, Greenlight & Revolut',
    icon: Building2,
    color: '#0891B2',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    badge: 'Participating Banks',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'csr',
    title: 'CSR Proof Upload',
    shortLabel: 'CSR Social',
    subtitle: 'Shell Points for Social Good',
    icon: Leaf,
    color: '#059669',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    badge: 'Community Impact',
    coverImage: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'leaderboard',
    title: 'Family Trophy Vault',
    shortLabel: 'Trophies',
    subtitle: 'Ranks & Badges',
    icon: Trophy,
    color: '#F59E0B',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    badge: 'Trophy Vault',
    coverImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'impact',
    title: 'Stories',
    shortLabel: 'Stories',
    subtitle: 'Visual Learning',
    icon: Camera,
    color: '#DB2777',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    badge: 'Photos & Tips',
    coverImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80'
  }
];

export const ScreenCarouselBar: React.FC<ScreenCarouselBarProps> = ({
  currentScreen,
  setScreen,
  totalBalance,
  shellBalance
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const currentIndex = SCREENS_META.findIndex(s => s.id === currentScreen);

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + SCREENS_META.length) % SCREENS_META.length;
    setScreen(SCREENS_META[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % SCREENS_META.length;
    setScreen(SCREENS_META[nextIdx].id);
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-3 sm:p-4 shadow-lg border border-slate-800 transition-all my-4">
      
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-rose-600/30 text-rose-400 flex items-center justify-center border border-rose-500/30">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold text-white flex items-center gap-1.5">
              <span>Interactive Screen Carousel</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Swipeable ({currentIndex + 1}/{SCREENS_META.length})
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 hidden sm:block">
              Collapse open screens into this carousel or swipe left/right to navigate!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Swipe Left / Right Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            title="Previous Screen (Swipe Right)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleNext}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            title="Next Screen (Swipe Left)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Toggle Expand / Compact Carousel */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="px-2.5 py-1 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white text-[10px] font-bold transition-all border border-rose-500/40"
          >
            {isCollapsed ? 'Expand Deck' : 'Collapse Deck'}
          </button>
        </div>
      </div>

      {/* Collapsed Carousel View Cards Bar */}
      {!isCollapsed && (
        <div 
          ref={scrollRef}
          className="flex gap-2.5 overflow-x-auto pb-1 pt-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          {SCREENS_META.map((meta, index) => {
            const Icon = meta.icon;
            const isActive = meta.id === currentScreen || (meta.id === 'ledger' && currentScreen === 'daily');

            return (
              <div
                key={meta.id}
                onClick={() => setScreen(meta.id)}
                className={`snap-center shrink-0 w-48 sm:w-56 p-2.5 rounded-2xl cursor-pointer transition-all duration-200 border flex flex-col justify-between group overflow-hidden ${
                  isActive
                    ? 'bg-gradient-to-br from-rose-950/90 via-slate-900 to-slate-900 border-rose-500 shadow-xl ring-2 ring-rose-500/50 scale-[1.02]'
                    : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/80 opacity-90 hover:opacity-100 shadow-md'
                }`}
              >
                <div>
                  {/* Card Cover Image Header */}
                  <div className="h-24 w-full relative rounded-xl overflow-hidden mb-2.5 border border-white/10 shadow-xs">
                    <img 
                      src={meta.coverImage} 
                      alt={meta.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <div 
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white shadow-md backdrop-blur-md"
                        style={{ backgroundColor: meta.color }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <div className="absolute top-2 right-2">
                      <span 
                        className={`text-[9px] font-black px-2 py-0.5 rounded-full border shadow-xs backdrop-blur-md ${
                          isActive
                            ? 'bg-rose-500/90 text-white border-rose-300'
                            : 'bg-slate-900/80 text-slate-200 border-slate-600'
                        }`}
                      >
                        {isActive ? 'Active Screen' : meta.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-1.5 left-2 right-2">
                      <span className="text-[10px] font-extrabold text-amber-200 tracking-wide uppercase drop-shadow-xs">
                        Screen #{index + 1}
                      </span>
                    </div>
                  </div>

                  <h4 className="font-extrabold text-xs text-white group-hover:text-rose-300 transition-colors">
                    {meta.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5 font-medium">
                    {meta.subtitle}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-700/50 flex items-center justify-between text-[10px]">
                  <span className="text-slate-400 font-medium">MoneeWise App</span>
                  <span className={isActive ? 'text-rose-400 font-extrabold flex items-center gap-1' : 'text-slate-400 group-hover:text-white font-bold'}>
                    {isActive ? 'Opened ✓' : 'Tap to Open →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact Mini Carousel Dots / Indicators Bar when collapsed */}
      {isCollapsed && (
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {SCREENS_META.map((meta) => {
              const Icon = meta.icon;
              const isActive = meta.id === currentScreen || (meta.id === 'ledger' && currentScreen === 'daily');
              return (
                <button
                  key={meta.id}
                  onClick={() => setScreen(meta.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all shrink-0 ${
                    isActive
                      ? 'bg-rose-600 text-white border-rose-500 shadow-xs'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{meta.shortLabel || meta.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
