import React from 'react';
import { ScreenType } from '../../types';
import { 
  Home, 
  Compass, 
  ShieldCheck, 
  ShoppingBag, 
  User, 
  Crown,
  Sparkles,
  Trophy,
  Wallet
} from 'lucide-react';

export type MobileTabId = 'home' | 'explore' | 'vault' | 'shop' | 'account';

interface MobileBottomNavProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  isParentMode: boolean;
  setIsParentMode: (val: boolean) => void;
  onOpenUpgradeSheet: () => void;
  onOpenSignupModal: () => void;
  onOpenSplashModal: () => void;
  isProUser?: boolean;
  unlockedBadgesCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentScreen,
  setScreen,
  isParentMode,
  setIsParentMode,
  onOpenUpgradeSheet,
  onOpenSignupModal,
  onOpenSplashModal,
  isProUser = false,
  unlockedBadgesCount = 0
}) => {
  // Map current screen to the 5 primary tabs
  const getActiveTab = (): MobileTabId => {
    if (currentScreen === 'home') return 'home';
    if (['learn', 'moneepedia', 'tutoring', 'csr'].includes(currentScreen)) return 'explore';
    if (['jars', 'shell', 'bank', 'parent', 'ledger', 'daily'].includes(currentScreen)) return 'vault';
    if (['marketplace', 'loyalty'].includes(currentScreen)) return 'shop';
    if (['decision', 'leaderboard', 'impact'].includes(currentScreen)) return 'account';
    return 'home';
  };

  const activeTab = getActiveTab();

  const handleTabClick = (tabId: MobileTabId) => {
    switch (tabId) {
      case 'home':
        setScreen('home');
        break;
      case 'explore':
        setScreen('learn');
        break;
      case 'vault':
        if (isParentMode) {
          setScreen('parent');
        } else {
          setScreen('jars');
        }
        break;
      case 'shop':
        setScreen('marketplace');
        break;
      case 'account':
        setScreen('leaderboard');
        break;
    }
  };

  const navTabs = [
    {
      id: 'home' as MobileTabId,
      label: 'Home',
      icon: Home,
      badge: null
    },
    {
      id: 'explore' as MobileTabId,
      label: 'Explore',
      icon: Compass,
      badge: '4 Age Hubs'
    },
    {
      id: 'vault' as MobileTabId,
      label: 'Vault',
      icon: ShieldCheck,
      badge: isProUser ? null : '👑'
    },
    {
      id: 'shop' as MobileTabId,
      label: 'Shop',
      icon: ShoppingBag,
      badge: 'Perks'
    },
    {
      id: 'account' as MobileTabId,
      label: 'Me',
      icon: User,
      badge: unlockedBadgesCount > 0 ? `${unlockedBadgesCount} 🏆` : null
    }
  ];

  return (
    <nav 
      aria-label="Mobile Navigation Bar"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-2xl h-16 px-2 flex items-center justify-around safe-bottom"
    >
      {navTabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabClick(tab.id)}
            className={`flex-1 relative flex flex-col items-center justify-center h-full py-1 transition-all transform active:scale-90 select-none ${
              isActive
                ? 'text-rose-600 font-extrabold'
                : 'text-slate-500 hover:text-slate-800 font-medium'
            }`}
          >
            {/* Active Indicator Top Bar */}
            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full shadow-sm" />
            )}

            {/* Icon Container with Badge */}
            <div className="relative">
              <div 
                className={`p-1 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-rose-50 text-rose-600 scale-110 shadow-2xs' 
                    : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              {/* Subscribed or Context Badge */}
              {tab.badge && (
                <span 
                  className={`absolute -top-1 -right-2 text-[9px] font-black px-1 py-0.2 rounded-full leading-none border shadow-2xs ${
                    tab.badge === '👑'
                      ? 'bg-amber-400 text-slate-950 border-amber-300 animate-bounce'
                      : 'bg-rose-500 text-white border-rose-400'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </div>

            {/* Label */}
            <span className={`text-[10px] tracking-tight leading-none mt-1 ${isActive ? 'text-rose-700 font-black' : 'text-slate-600'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
