import React from 'react';
import { ScreenType, ChildProfile } from '../types';
import { MascotAvatar } from './MascotAvatar';
import { 
  Home, 
  Wallet, 
  ShieldAlert, 
  Scale, 
  Tv, 
  UserCheck, 
  Sparkles, 
  PlusCircle, 
  Coins, 
  Camera,
  Smartphone,
  BookOpen,
  UserPlus,
  Receipt,
  Trophy,
  Crown,
  ShoppingBag
} from 'lucide-react';
import { formatCurrency } from '../utils/currencyUtils';

interface HeaderProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  totalBalance: number;
  shellBalance: number;
  onOpenAddEarnings: () => void;
  isParentMode: boolean;
  setIsParentMode: (val: boolean) => void;
  onOpenAndroidModal: () => void;
  onOpenMonetizationModal?: () => void;
  onOpenSignupModal?: () => void;
  onOpenVoiceModal?: () => void;
  onOpenSplashModal?: () => void;
  onOpenExplainerTour?: () => void;
  childProfile?: ChildProfile;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  setScreen,
  totalBalance,
  shellBalance,
  onOpenAddEarnings,
  isParentMode,
  setIsParentMode,
  onOpenAndroidModal,
  onOpenMonetizationModal = () => {},
  onOpenSignupModal = () => {},
  onOpenVoiceModal = () => {},
  onOpenSplashModal = () => {},
  onOpenExplainerTour = () => {},
  childProfile
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'jars', label: '5 Jars', icon: Wallet },
    { id: 'shell', label: 'Shell (45%)', icon: ShieldAlert },
    { id: 'ledger', label: 'Ledger & Budget', icon: Receipt },
    { id: 'decision', label: 'Needs vs Wants', icon: Scale },
    { id: 'learn', label: 'LMS Academy', icon: Tv },
    { id: 'marketplace', label: 'Shop & Perks', icon: ShoppingBag },
    { id: 'parent', label: 'Parent Vault', icon: UserCheck },
    { id: 'leaderboard', label: 'Trophies', icon: Trophy }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-rose-100 shadow-2xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setScreen('home')}
            className="flex items-center gap-2 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-600 flex items-center justify-center text-white text-lg sm:text-xl font-bold shadow-xs group-hover:scale-105 transition-transform">
              🐢
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900">
                  Monee<span className="text-rose-600">Wise</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAndroidModal();
                  }}
                  className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-bold bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-full items-center gap-1 transition-colors cursor-pointer"
                  title="Install MoneeWise on Android"
                >
                  <Smartphone className="w-3 h-3 text-emerald-600" />
                  <span>Android App</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-500 hidden md:block">5-Jar Split & Demographic LMS</p>
            </div>
          </div>

          {/* Desktop Nav (Visible on Large Screens) */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-50 p-1 rounded-2xl border border-slate-200/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id || (item.id === 'ledger' && currentScreen === 'daily');
              return (
                <button
                  key={item.id}
                  onClick={() => setScreen(item.id as ScreenType)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Interactive Video App Tour Button */}
            <button
              type="button"
              onClick={onOpenExplainerTour}
              className="flex items-center gap-1 bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white px-2.5 py-1.5 rounded-xl font-black text-xs shadow-xs transition-all active:scale-95 border-b-2 border-rose-800 cursor-pointer shrink-0"
              title="Watch Interactive Explainer Video & App Walkthrough with Voice"
            >
              <span className="text-sm">🎬</span>
              <span className="hidden sm:inline">App Tour</span>
            </button>

            {/* PRO / Paid Pricing Button */}
            <button
              type="button"
              onClick={onOpenMonetizationModal}
              className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white px-2.5 py-1.5 rounded-xl font-black text-xs shadow-xs transition-all active:scale-95 cursor-pointer shrink-0"
              title="View MoneeWise Family Pro Pricing & Feature Upgrades"
            >
              <Crown className="w-3.5 h-3.5 text-amber-200" />
              <span className="hidden sm:inline">VIP Pro</span>
            </button>

            {/* Club Splash Sign-In Page Button */}
            <button
              type="button"
              onClick={onOpenSplashModal}
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 px-2.5 py-1.5 rounded-xl font-black text-xs shadow-xs transition-all active:scale-95 border-b-2 border-amber-600 cursor-pointer shrink-0"
              title="Open Ajapasworld Moneewise Club Sign In / Sign Up Gateway"
            >
              <span className="text-sm">🏆</span>
              <span className="hidden md:inline">Club Gateway</span>
            </button>

            {/* Child Profile Button */}
            <button
              onClick={onOpenSignupModal}
              className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-2 sm:px-2.5 py-1.5 rounded-xl font-extrabold text-xs shadow-xs transition-all active:scale-95 border border-purple-400/30 shrink-0"
              title="Edit Profile & Demographic Settings"
            >
              <MascotAvatar childAge={childProfile?.age || 10} size="sm" />
              <span className="hidden sm:inline font-black text-amber-200">{childProfile?.name || 'Profile'}</span>
            </button>

            {/* Balance Pill */}
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2 sm:px-2.5 py-1.5 rounded-xl shrink-0">
              <Coins className="w-4 h-4 text-amber-600 shrink-0" />
              <div className="text-left">
                <p className="text-[8px] text-amber-700 font-bold leading-none uppercase">Total</p>
                <p className="text-xs font-black text-amber-900 leading-tight">{formatCurrency(totalBalance, childProfile?.currency || '$')}</p>
              </div>
            </div>

            {/* Quick Add Earnings Button */}
            <button
              onClick={onOpenAddEarnings}
              className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white px-2.5 py-1.5 rounded-xl font-bold text-xs shadow-xs transition-all active:scale-95 shrink-0"
              title="Log New Earnings / Chores"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Earn</span>
            </button>

            {/* Parent Mode Toggle */}
            <button
              onClick={() => setIsParentMode(!isParentMode)}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all shrink-0 ${
                isParentMode
                  ? 'bg-slate-900 text-amber-400 border-slate-800'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              title={isParentMode ? 'Parent Mode Active' : 'Switch to Parent Mode'}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{isParentMode ? 'Parent' : 'Child'}</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
