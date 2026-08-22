import { useState, useEffect, useRef } from 'react';
import { JarBalance, LedgerEntry, ScreenType } from '../types';

export interface AjapaCoachMessage {
  id: string;
  title: string;
  message: string;
  type: 'spend-warning' | 'savings-milestone' | 'encouragement';
  avatarEmoji: string;
  actionLabel?: string;
  targetScreen?: ScreenType;
  highlightStat?: string;
}

const MILESTONES = [10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000];

export function useAjapaCoach(
  jars: JarBalance[],
  ledger: LedgerEntry[],
  onNavigate?: (screen: ScreenType) => void
) {
  const [activeMessage, setActiveMessage] = useState<AjapaCoachMessage | null>(null);

  // Track previous amounts to detect changes
  const prevShellRef = useRef<number | null>(null);
  const prevLedgerCountRef = useRef<number>(ledger.length);
  const lastAlertedSpendAmountRef = useRef<number>(0);

  // Load last celebrated milestone from localStorage
  const [lastCelebratedMilestone, setLastCelebratedMilestone] = useState<number>(() => {
    const saved = localStorage.getItem('moneewise_last_milestone');
    return saved ? parseFloat(saved) : 0;
  });

  useEffect(() => {
    const safeJars = Array.isArray(jars) ? jars : [];
    const safeLedger = Array.isArray(ledger) ? ledger : [];

    const shellJar = safeJars.find(j => j && j.id === 'shell');
    const spendJar = safeJars.find(j => j && j.id === 'spend');

    const currentShellAmount = shellJar ? (shellJar.amount || 0) : 0;
    const currentSpendAmount = spendJar ? (spendJar.amount || 0) : 0;

    // 1. Check Savings Shell Milestones
    if (prevShellRef.current !== null && currentShellAmount > prevShellRef.current) {
      // Find highest milestone reached
      const reachedMilestone = MILESTONES.slice().reverse().find(m => currentShellAmount >= m);

      if (reachedMilestone && reachedMilestone > lastCelebratedMilestone) {
        setActiveMessage({
          id: `milestone-${reachedMilestone}-${Date.now()}`,
          title: '🎉 Savings Shell Milestone!',
          message: `Incredible job! Your Savings Shell just reached $${reachedMilestone.toFixed(2)}! You are building a powerful financial armor for your long-term dreams.`,
          type: 'savings-milestone',
          avatarEmoji: '🐢✨',
          actionLabel: 'View Savings Shell',
          targetScreen: 'shell',
          highlightStat: `$${reachedMilestone} Saved`
        });

        setLastCelebratedMilestone(reachedMilestone);
        localStorage.setItem('moneewise_last_milestone', reachedMilestone.toString());
      }
    }
    prevShellRef.current = currentShellAmount;

    // 2. Check Daily Spending > 50% of Spend Jar
    const today = new Date().toISOString().split('T')[0];
    const todaySpendEntries = safeLedger.filter(
      e => e && e.type === 'spending' && e.date === today
    );
    const totalSpentToday = todaySpendEntries.reduce((sum, e) => sum + Math.abs(e?.amount || 0), 0);

    const spendCapacityBeforeToday = currentSpendAmount + totalSpentToday;

    if (spendCapacityBeforeToday > 0 && totalSpentToday > 0) {
      const spentRatio = totalSpentToday / spendCapacityBeforeToday;

      // Trigger if spent >= 50% and hasn't already been alerted for this spent amount
      if (spentRatio >= 0.5 && totalSpentToday > lastAlertedSpendAmountRef.current) {
        lastAlertedSpendAmountRef.current = totalSpentToday;

        const percentSpent = Math.round(spentRatio * 100);
        setActiveMessage({
          id: `spend-alert-${Date.now()}`,
          title: '🐢 Ajapa Coach Pause!',
          message: `Whoa friend! You've used ${percentSpent}% ($${totalSpentToday.toFixed(2)}) of your Smart Spend Jar today. Savva says: Pause before buying to reflect on Needs vs Wants!`,
          type: 'spend-warning',
          avatarEmoji: '🐢💡',
          actionLabel: 'Check Needs vs Wants',
          targetScreen: 'decision',
          highlightStat: `${percentSpent}% Spent Today`
        });
      }
    }

    prevLedgerCountRef.current = safeLedger.length;
  }, [jars, ledger, lastCelebratedMilestone]);

  const dismissMessage = () => {
    setActiveMessage(null);
  };

  const handleAction = () => {
    if (activeMessage?.targetScreen && onNavigate) {
      onNavigate(activeMessage.targetScreen);
    }
    dismissMessage();
  };

  return {
    activeMessage,
    dismissMessage,
    handleAction
  };
}
