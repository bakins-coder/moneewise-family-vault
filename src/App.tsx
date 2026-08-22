import React, { useState, useEffect } from 'react';
import { 
  ScreenType, 
  JarBalance, 
  GoalItem, 
  ChoreItem, 
  LedgerEntry, 
  Episode, 
  Badge, 
  RewardCoupon, 
  ParentQuestionnaire, 
  CommunityStory,
  ChildProfile,
  FamilyGroup,
  MoneyPlanCard,
  DailyHabitStreak
} from './types';
import { INITIAL_JARS, INITIAL_GOALS, INITIAL_CHORES, INITIAL_LEDGER, INITIAL_BADGES, INITIAL_COUPONS, INITIAL_STORIES, INITIAL_BUDGET_PLAN, INITIAL_DAILY_STREAK } from './data/initialData';
import { INITIAL_EPISODES } from './data/episodes';
import { Header } from './components/Header';
import { AjapaMascotWidget } from './components/AjapaMascotWidget';
import { HomeDashboard } from './components/HomeDashboard';
import { JarsSystem } from './components/JarsSystem';
import { SavingsShell } from './components/SavingsShell';
import { LedgerAndPlanner } from './components/LedgerAndPlanner';
import { DecisionEngine } from './components/DecisionEngine';
import { LearnHub } from './components/LearnHub';
import { LmsAcademy } from './components/LmsAcademy';
import { MoneepediaWiki } from './components/MoneepediaWiki';
import { ParentCoach } from './components/ParentCoach';
import { ImpactStories } from './components/ImpactStories';
import { AddEarningsModal } from './components/AddEarningsModal';
import { AndroidInstallModal } from './components/AndroidInstallModal';
import { MonetizationPricingModal } from './components/MonetizationPricingModal';
import { ChildSignupModal } from './components/ChildSignupModal';
import { useAjapaCoach } from './hooks/useAjapaCoach';
import { AjapaCoachModal } from './components/AjapaCoachModal';
import { WisdomCertificateModal } from './components/WisdomCertificateModal';
import { ScreenCarouselBar } from './components/ScreenCarouselBar';
import { AjapaTutoringBooking } from './components/AjapaTutoringBooking';
import { CsrProofUploadHub } from './components/CsrProofUploadHub';
import { TeenMarketplace } from './components/TeenMarketplace';
import { BankTransferHub } from './components/BankTransferHub';
import { LoyaltyRedemptionHub } from './components/LoyaltyRedemptionHub';
import { AjapaVoiceConversationModal } from './components/AjapaVoiceConversationModal';
import { SplashAuthScreen } from './components/SplashAuthScreen';
import { FamilyLeaderboard } from './components/FamilyLeaderboard';
import { ExplainerVideoModal } from './components/ExplainerVideoModal';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { AjapaGuide } from './components/ai/AjapaGuide';
import { SubscriptionUpgradeSheet } from './components/subscription/SubscriptionUpgradeSheet';
import { AgeBandId } from './components/layout/AgeSegmentPillBar';

import { syncFamilyVaultToFirestore, loadFamilyVaultFromFirestore } from './lib/firestoreService';

// Screen order definition for mobile touch swipe gestures
const SCREEN_ORDER: ScreenType[] = ['home', 'jars', 'shell', 'ledger', 'decision', 'learn', 'moneepedia', 'parent', 'marketplace', 'bank', 'leaderboard', 'tutoring', 'loyalty', 'csr', 'impact'];

export default function App() {
  const [screen, setScreen] = useState<ScreenType>('home');
  const [isParentMode, setIsParentMode] = useState(false);
  const [isAddEarningsOpen, setIsAddEarningsOpen] = useState(false);
  const [isAndroidModalOpen, setIsAndroidModalOpen] = useState(false);
  const [isMonetizationModalOpen, setIsMonetizationModalOpen] = useState(false);
  const [isUpgradeSheetOpen, setIsUpgradeSheetOpen] = useState(false);
  const [isProUser, setIsProUser] = useState(() => {
    return localStorage.getItem('moneewise_is_pro') === 'true';
  });
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isExplainerVideoOpen, setIsExplainerVideoOpen] = useState(false);
  const [isSplashOpen, setIsSplashOpen] = useState(() => {
    return !localStorage.getItem('moneewise_has_seen_splash');
  });
  const [shellPoints, setShellPoints] = useState(450);
  const [learnTab, setLearnTab] = useState<'lms' | 'episodes' | 'hall_of_fame'>('lms');
  const [activeWeek, setActiveWeek] = useState(2);
  const [touchStartPos, setTouchStartPos] = useState<{ x: number; y: number } | null>(null);
  const [selectedCertificateBadge, setSelectedCertificateBadge] = useState<Badge | null>(null);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);

  // Age Band State
  const [selectedAgeBand, setSelectedAgeBand] = useState<AgeBandId>('juniors');

  const handleOpenCertificate = (badge: Badge) => {
    setSelectedCertificateBadge(badge);
    setIsCertificateModalOpen(true);
  };

  // Demographic Child Profile persistence
  const [childProfile, setChildProfile] = useState<ChildProfile>(() => {
    try {
      const saved = localStorage.getItem('moneewise_child_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            id: parsed.id || 'child-1',
            name: parsed.name || 'Maya Johnson',
            age: typeof parsed.age === 'number' ? parsed.age : 10,
            country: parsed.country || 'United States',
            currency: parsed.currency || '$',
            favoriteThings: Array.isArray(parsed.favoriteThings) ? parsed.favoriteThings : ['🎮 Gaming', '🤖 Robotics & STEM', '🎨 Art & Drawing'],
            favoriteGoal: parsed.favoriteGoal || 'Pro STEM Robotics Kit',
            learningStyle: parsed.learningStyle || 'interactive',
            avatarUrl: parsed.avatarUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
            familyId: parsed.familyId || 'fam-1',
            familyName: parsed.familyName || 'The Johnson Family Vault',
            familyRole: parsed.familyRole || 'Child'
          };
        }
      }
    } catch (e) {
      console.warn('Failed to parse child profile from localStorage', e);
    }
    return {
      id: 'child-1',
      name: 'Maya Johnson',
      age: 10,
      country: 'United States',
      currency: '$',
      favoriteThings: ['🎮 Gaming', '🤖 Robotics & STEM', '🎨 Art & Drawing'],
      favoriteGoal: 'Pro STEM Robotics Kit',
      learningStyle: 'interactive',
      avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
      familyId: 'fam-1',
      familyName: 'The Johnson Family Vault',
      familyRole: 'Child'
    };
  });

  // Grouped Family Vault persistence
  const [familyGroup, setFamilyGroup] = useState<FamilyGroup>(() => {
    const saved = localStorage.getItem('moneewise_family_group');
    return saved ? JSON.parse(saved) : {
      id: 'fam-1',
      familyName: 'The Johnson Family Vault',
      parentAdminId: 'parent-1',
      parentEmail: 'sarah.johnson@family.com',
      totalVaultBalance: 320.00,
      currency: '$',
      children: [
        {
          id: 'child-1',
          name: 'Maya Johnson',
          age: 10,
          totalSaved: 45.00,
          shellPoints: 450,
          currentStreakDays: 5,
          activeGoalTitle: 'Pro STEM Robotics Kit',
          role: 'Explorer'
        },
        {
          id: 'child-2',
          name: 'Lucas Johnson',
          age: 14,
          totalSaved: 110.00,
          shellPoints: 820,
          currentStreakDays: 12,
          activeGoalTitle: 'First VA Business Laptop',
          role: 'Teen Entrepreneur'
        }
      ]
    };
  });

  // Initial State Data with persistence
  const [jars, setJars] = useState<JarBalance[]>(() => {
    const saved = localStorage.getItem('moneewise_jars');
    return saved ? JSON.parse(saved) : INITIAL_JARS;
  });

  const [goals, setGoals] = useState<GoalItem[]>(() => {
    const saved = localStorage.getItem('moneewise_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [chores, setChores] = useState<ChoreItem[]>(() => {
    const saved = localStorage.getItem('moneewise_chores');
    return saved ? JSON.parse(saved) : INITIAL_CHORES;
  });

  const [ledger, setLedger] = useState<LedgerEntry[]>(() => {
    const saved = localStorage.getItem('moneewise_ledger');
    return saved ? JSON.parse(saved) : INITIAL_LEDGER;
  });

  const [episodes, setEpisodes] = useState<Episode[]>(() => {
    const saved = localStorage.getItem('moneewise_episodes');
    return saved ? JSON.parse(saved) : INITIAL_EPISODES;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('moneewise_badges');
    return saved ? JSON.parse(saved) : INITIAL_BADGES;
  });

  const [coupons, setCoupons] = useState<RewardCoupon[]>(() => {
    const saved = localStorage.getItem('moneewise_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  const [stories, setStories] = useState<CommunityStory[]>(() => {
    const saved = localStorage.getItem('moneewise_stories');
    return saved ? JSON.parse(saved) : INITIAL_STORIES;
  });

  const [parentQuestionnaire, setParentQuestionnaire] = useState<ParentQuestionnaire>(() => {
    const saved = localStorage.getItem('moneewise_parent_quest');
    return saved ? JSON.parse(saved) : {
      childAge: 10,
      savingGoal: 'Pro STEM Robotics Kit',
      savingGoalAmount: 45,
      allowanceAmount: 10,
      allowanceFrequency: 'weekly',
      matchRate: 50,
      familyCode: 'FAM-8921',
      enableAjapaVoice: true
    };
  });

  const [moneyPlanCards, setMoneyPlanCards] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('moneewise_budget_plan');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          if (Array.isArray(parsed.items)) return parsed;
          if (Array.isArray(parsed) && parsed[0]?.items) return parsed[0];
        }
      }
    } catch (e) {
      console.warn('Failed to parse budget plan:', e);
    }
    return INITIAL_BUDGET_PLAN;
  });

  const [dailyStreak, setDailyStreak] = useState<DailyHabitStreak>(() => {
    const saved = localStorage.getItem('moneewise_daily_streak');
    return saved ? JSON.parse(saved) : INITIAL_DAILY_STREAK;
  });

  // Calculate totals
  const totalBalance = jars.reduce((sum, j) => sum + j.amount, 0);
  const shellJar = jars.find(j => j.id === 'save') || jars[1];
  const spendJar = jars.find(j => j.id === 'spend') || jars[0];

  // AI Coach hook
  const { activeMessage, dismissMessage, handleAction } = useAjapaCoach(
    jars,
    ledger,
    (targetScreen) => setScreen(targetScreen)
  );

  // Sync state changes to localStorage
  useEffect(() => {
    localStorage.setItem('moneewise_jars', JSON.stringify(jars));
  }, [jars]);

  useEffect(() => {
    localStorage.setItem('moneewise_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('moneewise_chores', JSON.stringify(chores));
  }, [chores]);

  useEffect(() => {
    localStorage.setItem('moneewise_ledger', JSON.stringify(ledger));
  }, [ledger]);

  useEffect(() => {
    localStorage.setItem('moneewise_episodes', JSON.stringify(episodes));
  }, [episodes]);

  useEffect(() => {
    localStorage.setItem('moneewise_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('moneewise_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('moneewise_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('moneewise_parent_quest', JSON.stringify(parentQuestionnaire));
  }, [parentQuestionnaire]);

  useEffect(() => {
    localStorage.setItem('moneewise_child_profile', JSON.stringify(childProfile));
  }, [childProfile]);

  useEffect(() => {
    localStorage.setItem('moneewise_family_group', JSON.stringify(familyGroup));
  }, [familyGroup]);

  useEffect(() => {
    localStorage.setItem('moneewise_budget_plan', JSON.stringify(moneyPlanCards));
  }, [moneyPlanCards]);

  useEffect(() => {
    localStorage.setItem('moneewise_daily_streak', JSON.stringify(dailyStreak));
  }, [dailyStreak]);

  // Sync family vault data to Firestore in the background for multi-device sync
  useEffect(() => {
    const familyId = childProfile.familyId || 'fam-1';
    const timer = setTimeout(() => {
      syncFamilyVaultToFirestore(familyId, {
        childProfile,
        jars,
        goals,
        chores,
        ledger,
        badges,
        dailyStreak,
        parentQuestionnaire,
        moneyPlanCards
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [childProfile, jars, goals, chores, ledger, badges, dailyStreak, parentQuestionnaire, moneyPlanCards]);

  const handleUpdateParentEmail = (email: string, name: string) => {
    setFamilyGroup(prev => ({
      ...prev,
      parentEmail: email
    }));
    syncFamilyVaultToFirestore(childProfile.familyId || 'fam-1', {
      emailSettings: {
        parentEmail: email,
        parentName: name,
        notifyMonthlySummaries: true,
        notifyGoalAlerts: true,
        notifyParentVerification: true
      }
    });
  };

  // Sync child profile age with Age Band
  useEffect(() => {
    const age = childProfile?.age ?? 10;
    if (age <= 8) setSelectedAgeBand('kids');
    else if (age <= 12) setSelectedAgeBand('juniors');
    else if (age <= 15) setSelectedAgeBand('teens');
    else setSelectedAgeBand('wiseup');
  }, [childProfile?.age]);

  // Handlers
  const handleToggleChoreDay = (choreId: string, dayIndex: number) => {
    setChores(prevChores =>
      prevChores.map(chore => {
        if (chore.id === choreId) {
          const updatedDays = [...chore.completedDays];
          updatedDays[dayIndex] = !updatedDays[dayIndex];
          return { ...chore, completedDays: updatedDays };
        }
        return chore;
      })
    );
  };

  const handleAddCustomChore = (title: string, reward: number, category: string) => {
    const newChore: ChoreItem = {
      id: `chore-${Date.now()}`,
      title,
      allowance: reward,
      daysCompleted: { 'Mon': false, 'Tue': false, 'Wed': false, 'Thu': false, 'Fri': false, 'Sat': false }
    };
    setChores(prev => [...prev, newChore]);
  };

  const handleAllocateEarnings = (totalEarned: number, notes?: string) => {
    const spendAmt = totalEarned * 0.20;
    const saveAmt = totalEarned * 0.45;
    const investAmt = totalEarned * 0.20;
    const giveAmt = totalEarned * 0.10;
    const emergencyAmt = totalEarned * 0.05;

    setJars(prevJars =>
      prevJars.map(jar => {
        if (jar.id === 'spend') return { ...jar, amount: jar.amount + spendAmt };
        if (jar.id === 'shell') return { ...jar, amount: jar.amount + saveAmt };
        if (jar.id === 'invest') return { ...jar, amount: jar.amount + investAmt };
        if (jar.id === 'give') return { ...jar, amount: jar.amount + giveAmt };
        if (jar.id === 'emergency') return { ...jar, amount: jar.amount + emergencyAmt };
        return jar;
      })
    );

    const newLedgerEntry: LedgerEntry = {
      id: `led-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: totalEarned,
      type: 'earning',
      description: notes || 'Chores & Commission Allocation (5-Jar Split: 20/45/20/10/5)',
      category: 'Chore',
      needOrWant: 'Need'
    };
    setLedger(prev => [newLedgerEntry, ...prev]);

    // Update goals progress
    setGoals(prevGoals =>
      prevGoals.map(goal => {
        if (goal.id === 'goal-1') {
          return { ...goal, currentAmount: Math.min(goal.targetCost, goal.currentAmount + saveAmt) };
        }
        return goal;
      })
    );

    // Update daily streak
    setDailyStreak(prev => ({
      ...prev,
      currentStreak: prev.currentStreak + 1,
      todayCompleted: true,
      lastActiveDate: new Date().toISOString().split('T')[0]
    }));
  };

  const handleSpend = (amount: number, jarId: string, description: string, category: string) => {
    setJars(prevJars =>
      prevJars.map(jar => {
        if (jar.id === jarId) {
          return { ...jar, amount: Math.max(0, jar.amount - amount) };
        }
        return jar;
      })
    );

    const newLedgerEntry: LedgerEntry = {
      id: `led-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: -amount,
      type: 'spending',
      description,
      category,
      needOrWant: 'Want'
    };
    setLedger(prev => [newLedgerEntry, ...prev]);
  };

  const handleAddGoal = (title: string, targetAmount: number, imageUrl?: string) => {
    const newGoal: GoalItem = {
      id: `goal-${Date.now()}`,
      title,
      targetCost: targetAmount,
      currentAmount: 0,
      coverImage: imageUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
      category: 'mid-term',
      icon: '🎯',
      completed: false,
      deadline: '2026-12-31'
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const handleCompleteEpisode = (episodeId: number) => {
    setEpisodes(prev =>
      prev.map(ep => {
        if (ep.id === episodeId) {
          return { ...ep, completed: true };
        }
        return ep;
      })
    );
    setShellPoints(prev => prev + 50);
  };

  const handleRedeemCoupon = (couponId: string) => {
    setCoupons(prev =>
      prev.map(c => {
        if (c.id === couponId) {
          return { ...c, redeemed: true };
        }
        return c;
      })
    );
  };

  const handleAddStory = (title: string, content: string, childName: string, age: number, imageUrl?: string) => {
    const newStory: CommunityStory = {
      id: `story-${Date.now()}`,
      authorName: childName,
      role: 'Child',
      avatar: imageUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80',
      title,
      content,
      category: 'Goal Reached',
      likes: 1,
      date: 'Just now'
    };
    setStories(prev => [newStory, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-rose-500 selection:text-white">
      
      {/* Header */}
      <Header
        currentScreen={screen}
        setScreen={setScreen}
        totalBalance={totalBalance}
        shellBalance={shellJar.amount}
        onOpenAddEarnings={() => setIsAddEarningsOpen(true)}
        isParentMode={isParentMode}
        setIsParentMode={setIsParentMode}
        onOpenAndroidModal={() => setIsAndroidModalOpen(true)}
        onOpenMonetizationModal={() => setIsUpgradeSheetOpen(true)}
        onOpenSignupModal={() => setIsSignupModalOpen(true)}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
        onOpenSplashModal={() => setIsSplashOpen(true)}
        onOpenExplainerTour={() => setIsExplainerVideoOpen(true)}
        childProfile={childProfile}
      />

      {/* Screen Carousel Bar (Top Quick Navigation) */}
      <ScreenCarouselBar
        currentScreen={screen}
        setScreen={setScreen}
      />

      {/* Main Content Area with safe mobile bottom navigation padding */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 lg:pb-8">
        {screen === 'home' && (
          <HomeDashboard
            jars={jars}
            totalBalance={totalBalance}
            shellBalance={shellJar.amount}
            goals={goals}
            chores={chores}
            recentLedger={ledger.slice(0, 5)}
            episodes={episodes}
            badges={badges}
            setScreen={setScreen}
            onOpenAddEarnings={() => setIsAddEarningsOpen(true)}
            childAge={parentQuestionnaire.childAge}
            childName={childProfile?.name || 'Friend'}
            onCompleteEpisode={handleCompleteEpisode}
            onOpenCertificate={handleOpenCertificate}
            dailyStreak={dailyStreak}
            moneyPlanCards={moneyPlanCards}
          />
        )}

        {screen === 'leaderboard' && (
          <FamilyLeaderboard
            familyGroup={familyGroup}
            badges={badges}
            childProfile={childProfile}
            onOpenCertificate={handleOpenCertificate}
          />
        )}

        {screen === 'jars' && (
          <JarsSystem
            jars={jars}
            totalBalance={totalBalance}
            onSpend={handleSpend}
            onOpenAddEarnings={() => setIsAddEarningsOpen(true)}
            childAge={parentQuestionnaire.childAge}
            currencySymbol={childProfile?.currency || '$'}
          />
        )}

        {screen === 'shell' && (
          <SavingsShell
            shellJar={shellJar}
            shellBalance={shellJar.amount}
            goals={goals}
            childProfile={childProfile}
            onAddGoal={(goal) => {
              if (typeof goal === 'object' && goal !== null) {
                setGoals(prev => [...prev, goal]);
              }
            }}
            onUpdateGoal={(updatedGoal) => setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g))}
            onDepositToGoal={(goalId, amount) => {
              setGoals(prev => prev.map(g => {
                if (g.id === goalId) {
                  return { ...g, currentAmount: g.currentAmount + amount };
                }
                return g;
              }));
              setJars(prev => prev.map(j => j.id === 'shell' ? { ...j, amount: Math.max(0, j.amount - amount) } : j));
            }}
            onDeleteGoal={(goalId) => setGoals(prev => prev.filter(g => g.id !== goalId))}
            onTransferGoalToBank={(goalId, bankAmount) => {
              setGoals(prev => prev.map(g => {
                if (g.id === goalId) {
                  return { ...g, inBankAmount: bankAmount };
                }
                return g;
              }));
            }}
            onOpenAddEarnings={() => setIsAddEarningsOpen(true)}
            childAge={parentQuestionnaire.childAge}
            childName={childProfile?.name || 'Friend'}
            currencySymbol={childProfile?.currency || '$'}
          />
        )}

        {(screen === 'ledger' || screen === 'daily') && (
          <LedgerAndPlanner
            ledger={ledger}
            jars={jars}
            onSpend={handleSpend}
            childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
            childProfile={childProfile}
            currencySymbol={childProfile?.currency || '$'}
            moneyPlanCards={moneyPlanCards}
            onSaveMoneyPlanCards={setMoneyPlanCards}
            budgetPlan={moneyPlanCards && !Array.isArray(moneyPlanCards) ? moneyPlanCards : (Array.isArray(moneyPlanCards) && moneyPlanCards[0] ? moneyPlanCards[0] : INITIAL_BUDGET_PLAN)}
            onUpdateBudgetPlan={(plan) => setMoneyPlanCards(plan)}
            onAddLedgerEntry={(entry) => setLedger(prev => [{ ...entry, id: `log-${Date.now()}` }, ...prev])}
            onDeleteLedgerEntry={(id) => setLedger(prev => prev.filter(l => l.id !== id))}
          />
        )}

        {screen === 'decision' && (
          <DecisionEngine
            spendJarAmount={spendJar.amount}
            shellJarAmount={shellJar.amount}
            currentSpendBalance={spendJar.amount}
            ledger={ledger}
            onAddLedgerEntry={(entry) => setLedger(prev => [entry, ...prev])}
            onPurchase={(amt, desc, cat) => handleSpend(amt, 'spend', desc, cat)}
            childAge={parentQuestionnaire.childAge}
            currencySymbol={childProfile?.currency || '$'}
          />
        )}

        {screen === 'learn' && (
          <div className="space-y-6">
            {/* Learn Sub Tabs */}
            <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs overflow-x-auto no-scrollbar">
              <button
                onClick={() => setLearnTab('lms')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  learnTab === 'lms' 
                    ? 'bg-rose-600 text-white shadow-md' 
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                🎓 LMS Progressive Academy
              </button>
              <button
                onClick={() => setLearnTab('episodes')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  learnTab === 'episodes' 
                    ? 'bg-rose-600 text-white shadow-md' 
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                📺 Ajapasworld Animated TV
              </button>
              <button
                onClick={() => setLearnTab('hall_of_fame')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  learnTab === 'hall_of_fame' 
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md font-black' 
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                <span>🏛️ Hall of Fame & Trophy Vault</span>
                <span className="bg-amber-950/20 text-amber-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                  {badges.filter(b => b.unlocked).length}
                </span>
              </button>
            </div>

            {learnTab === 'lms' ? (
              <LmsAcademy 
                childAge={childProfile?.age || parentQuestionnaire.childAge || 10} 
                onOpenCertificate={handleOpenCertificate}
                selectedAgeBand={selectedAgeBand}
                onSelectAgeBand={setSelectedAgeBand}
              />
            ) : (
              <LearnHub
                episodes={episodes}
                badges={badges}
                onCompleteEpisode={handleCompleteEpisode}
                onOpenCertificate={handleOpenCertificate}
                childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
                initialSubTab={learnTab === 'hall_of_fame' ? 'hall-of-fame' : 'episodes'}
              />
            )}
          </div>
        )}

        {screen === 'moneepedia' && (
          <MoneepediaWiki childAge={childProfile?.age || parentQuestionnaire.childAge || 10} />
        )}

        {screen === 'parent' && (
          <ParentCoach
            badges={badges}
            coupons={coupons}
            parentQuestionnaire={parentQuestionnaire}
            onUpdateQuestionnaire={setParentQuestionnaire}
            onRedeemCoupon={handleRedeemCoupon}
            onOpenCertificate={handleOpenCertificate}
            childProfile={childProfile}
            jars={jars}
            goals={goals}
            dailyStreak={dailyStreak}
            currencySymbol={childProfile?.currency || '$'}
            parentEmail={familyGroup?.parentEmail || 'sarah.johnson@family.com'}
            parentName="Parent / Guardian"
            onUpdateParentEmail={handleUpdateParentEmail}
          />
        )}

        {screen === 'tutoring' && (
          <AjapaTutoringBooking
            childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
            childName={childProfile?.name || 'Friend'}
            isParentMode={isParentMode}
          />
        )}

        {screen === 'marketplace' && (
          <TeenMarketplace
            childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
            childName={childProfile?.name || 'Friend'}
            currencySymbol={childProfile?.currency || '$'}
            isProUser={isProUser}
            onOpenUpgradeSheet={() => setIsUpgradeSheetOpen(true)}
            onEarnMoney={(amt) => {
              handleAllocateEarnings(amt);
            }}
          />
        )}

        {screen === 'loyalty' && (
          <LoyaltyRedemptionHub
            childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
            childName={childProfile?.name || 'Friend'}
            shellPointsBalance={shellPoints}
            onDeductPoints={(pts) => setShellPoints(prev => Math.max(0, prev - pts))}
            onAddPoints={(pts) => setShellPoints(prev => prev + pts)}
            currencySymbol={childProfile?.currency || '$'}
          />
        )}

        {screen === 'bank' && (
          <BankTransferHub
            childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
            childName={childProfile?.name || 'Friend'}
            jars={jars}
            currencySymbol={childProfile?.currency || '$'}
            onDeductFromJar={(jarId, amt) => {
              setJars(prev => prev.map(j => {
                if (j.id === jarId) {
                  return { ...j, amount: Math.max(0, j.amount - amt) };
                }
                return j;
              }));
            }}
          />
        )}

        {screen === 'csr' && (
          <CsrProofUploadHub
            childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
            childName={childProfile?.name || 'Friend'}
            onAwardShellPoints={(pts) => setShellPoints(prev => prev + pts)}
          />
        )}

        {screen === 'impact' && (
          <ImpactStories
            stories={stories}
            onAddStory={handleAddStory}
          />
        )}
      </main>

      {/* Universal Floating Ajapa Guide (In-Context Guidance & Voice) */}
      <AjapaGuide
        currentScreen={screen}
        setScreen={setScreen}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
        onOpenExplainerTour={() => setIsExplainerVideoOpen(true)}
        onOpenAddEarnings={() => setIsAddEarningsOpen(true)}
        onOpenUpgradeSheet={() => setIsUpgradeSheetOpen(true)}
        childName={childProfile?.name || 'Friend'}
        childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
      />

      {/* Persistent Mobile Bottom Navigation Bar (Visible on <1024px) */}
      <MobileBottomNav
        currentScreen={screen}
        setScreen={setScreen}
        isParentMode={isParentMode}
        setIsParentMode={setIsParentMode}
        onOpenUpgradeSheet={() => setIsUpgradeSheetOpen(true)}
        onOpenSignupModal={() => setIsSignupModalOpen(true)}
        onOpenSplashModal={() => setIsSplashOpen(true)}
        isProUser={isProUser}
        unlockedBadgesCount={badges.filter(b => b.unlocked).length}
      />

      {/* Interactive Natural Language Voice Conversation Modal */}
      <AjapaVoiceConversationModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
        childName={childProfile?.name || 'Friend'}
      />

      {/* Add Earnings Modal */}
      <AddEarningsModal
        isOpen={isAddEarningsOpen}
        onClose={() => setIsAddEarningsOpen(false)}
        chores={chores}
        onToggleChoreDay={handleToggleChoreDay}
        onAllocateEarnings={handleAllocateEarnings}
        onAddCustomChore={handleAddCustomChore}
        childAge={parentQuestionnaire.childAge}
        currencySymbol={childProfile?.currency || '$'}
      />

      {/* Android Installation Modal */}
      <AndroidInstallModal
        isOpen={isAndroidModalOpen}
        onClose={() => setIsAndroidModalOpen(false)}
      />

      {/* Non-Blocking Soft Upgrade Sheet */}
      <SubscriptionUpgradeSheet
        isOpen={isUpgradeSheetOpen}
        onClose={() => setIsUpgradeSheetOpen(false)}
        onSuccessUpgrade={(tier) => {
          setIsProUser(true);
          localStorage.setItem('moneewise_is_pro', 'true');
        }}
      />

      {/* MoneeWise Family Pro Pricing & Monetization Modal (Legacy link fallback) */}
      <MonetizationPricingModal
        isOpen={isMonetizationModalOpen}
        onClose={() => setIsMonetizationModalOpen(false)}
        isProUser={isProUser}
        onUpgradeToPro={() => {
          setIsProUser(true);
          localStorage.setItem('moneewise_is_pro', 'true');
        }}
      />

      {/* Child & Household Demographic Signup Modal */}
      <ChildSignupModal
        isOpen={isSignupModalOpen}
        onClose={() => setIsSignupModalOpen(false)}
        childProfile={childProfile}
        familyGroup={familyGroup}
        onSaveProfile={(updatedProfile) => {
          setChildProfile(updatedProfile);
          if (updatedProfile?.age) {
            setParentQuestionnaire(prev => ({ ...prev, childAge: updatedProfile.age }));
          }
        }}
        onSaveFamily={setFamilyGroup}
      />

      {/* Ajapa/Ajapsi Financial Coach Encouragement Popup */}
      <AjapaCoachModal
        message={activeMessage}
        onClose={dismissMessage}
        onAction={handleAction}
        childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
        enableVoice={parentQuestionnaire.enableAjapaVoice !== false}
      />

      {/* Wisdom Certificate Modal */}
      <WisdomCertificateModal
        badge={selectedCertificateBadge}
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
      />

      {/* Ajapasworld Moneewise Club Splash Sign In / Sign Up Screen */}
      {isSplashOpen && (
        <SplashAuthScreen
          currentProfile={childProfile}
          onDismiss={() => {
            setIsSplashOpen(false);
            localStorage.setItem('moneewise_has_seen_splash', 'true');
          }}
          onLoginSuccess={(updatedProfile, isParent) => {
            setChildProfile(updatedProfile);
            setIsParentMode(isParent);
            if (updatedProfile?.age) {
              setParentQuestionnaire(prev => ({ ...prev, childAge: updatedProfile.age }));
            }
            localStorage.setItem('moneewise_child_profile', JSON.stringify(updatedProfile));
            localStorage.setItem('moneewise_has_seen_splash', 'true');
            setIsSplashOpen(false);
          }}
        />
      )}

      {/* Interactive Voice & Video Explainer Walkthrough Modal */}
      <ExplainerVideoModal
        isOpen={isExplainerVideoOpen}
        onClose={() => setIsExplainerVideoOpen(false)}
        setScreen={setScreen}
        childProfile={childProfile}
        childAge={childProfile?.age || parentQuestionnaire.childAge || 10}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 print:hidden mb-16 lg:mb-0">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-700">🐢 MoneeWise™ • Ajapa Family Financial Literacy System</p>
          <p>5-Jar Allocation • Patience Shell • In-Context AI Guide • Partner Brand Network</p>
        </div>
      </footer>

    </div>
  );
}
