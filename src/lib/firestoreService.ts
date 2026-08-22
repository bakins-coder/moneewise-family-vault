import { doc, getDoc, setDoc, onSnapshot, db } from './firebase';
import { generateEmailHtml, SendEmailPayload } from './emailTemplates';
import { JarBalance, GoalItem, ChoreItem, LedgerEntry, Badge, DailyHabitStreak, MoneyPlanCard } from '../types';

export interface FamilyVaultData {
  familyId: string;
  updatedAt: number;
  childProfile: any;
  jars: JarBalance[];
  goals: GoalItem[];
  chores: ChoreItem[];
  ledger: LedgerEntry[];
  badges: Badge[];
  moneyPlanCards: MoneyPlanCard[];
  dailyStreak: DailyHabitStreak;
  parentQuestionnaire: any;
  emailSettings?: {
    parentEmail: string;
    parentName: string;
    notifyMonthlySummaries: boolean;
    notifyGoalAlerts: boolean;
    notifyParentVerification: boolean;
  };
}

const VAULT_COLLECTION = 'family_vaults';

/**
 * Save or update family vault data in Firestore
 */
export async function syncFamilyVaultToFirestore(vaultId: string, data: Partial<FamilyVaultData>): Promise<boolean> {
  try {
    const docRef = doc(db, VAULT_COLLECTION, vaultId);
    await setDoc(docRef, {
      ...data,
      familyId: vaultId,
      updatedAt: Date.now()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error('Failed to sync family vault to Firestore:', error);
    return false;
  }
}

/**
 * Load family vault data from Firestore
 */
export async function loadFamilyVaultFromFirestore(vaultId: string): Promise<FamilyVaultData | null> {
  try {
    const docRef = doc(db, VAULT_COLLECTION, vaultId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data() as FamilyVaultData;
    }
    return null;
  } catch (error) {
    console.error('Failed to load family vault from Firestore:', error);
    return null;
  }
}

/**
 * Listen for real-time Firestore updates
 */
export function subscribeToFamilyVault(vaultId: string, onUpdate: (data: FamilyVaultData) => void) {
  const docRef = doc(db, VAULT_COLLECTION, vaultId);
  return onSnapshot(docRef, (snap) => {
    if (snap.exists()) {
      onUpdate(snap.data() as FamilyVaultData);
    }
  }, (err) => {
    console.warn('Firestore subscription error:', err);
  });
}

/**
 * Send an automated email through the /api/send-email endpoint using Resend
 */
export async function sendAutomatedEmail(payload: SendEmailPayload): Promise<{ success: boolean; simulated?: boolean; message?: string }> {
  try {
    const { subject, html, text } = generateEmailHtml(payload.type, payload.data);
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: payload.to,
        subject,
        html,
        text
      })
    });
    const result = await response.json();
    return result;
  } catch (err: any) {
    console.error('Failed to send automated email:', err);
    return { success: false, message: err.message || 'Network error' };
  }
}
