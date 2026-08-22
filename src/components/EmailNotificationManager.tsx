import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { sendAutomatedEmail } from '../lib/firestoreService';
import { ChildProfile, GoalItem, JarBalance, DailyHabitStreak } from '../types';

interface EmailNotificationManagerProps {
  childProfile: ChildProfile;
  parentEmail: string;
  parentName: string;
  onUpdateParentEmail: (email: string, name: string) => void;
  jars: JarBalance[];
  goals: GoalItem[];
  dailyStreak: DailyHabitStreak;
  currencySymbol: string;
}

export const EmailNotificationManager: React.FC<EmailNotificationManagerProps> = ({
  childProfile,
  parentEmail,
  parentName,
  onUpdateParentEmail,
  jars,
  goals,
  dailyStreak,
  currencySymbol
}) => {
  const [emailInput, setEmailInput] = useState(parentEmail || 'parent@family.com');
  const [nameInput, setNameInput] = useState(parentName || 'Parent / Guardian');
  const [monthlyOptIn, setMonthlyOptIn] = useState(true);
  const [goalOptIn, setGoalOptIn] = useState(true);
  const [verifyOptIn, setVerifyOptIn] = useState(true);
  
  const [isSending, setIsSending] = useState<'monthly' | 'goal' | 'verify' | null>(null);
  const [sendStatus, setSendStatus] = useState<{ type: string; message: string; isError?: boolean } | null>(null);

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateParentEmail(emailInput, nameInput);
    setSendStatus({
      type: 'saved',
      message: `Parent notifications configured for ${emailInput}!`
    });
  };

  const handleTriggerTestEmail = async (type: 'monthly_summary' | 'goal_alert' | 'parent_verification') => {
    if (!emailInput) {
      setSendStatus({ type: 'error', message: 'Please provide a valid parent email address.', isError: true });
      return;
    }

    const typeKey = type === 'monthly_summary' ? 'monthly' : type === 'goal_alert' ? 'goal' : 'verify';
    setIsSending(typeKey);
    setSendStatus(null);

    const shellJar = jars.find(j => j.id === 'jar-save') || jars[0];
    const topGoal = goals[0] || { title: 'New Bike & Helmet', targetAmount: 120, currentAmount: 85 };

    let data: any = {
      childName: childProfile.name || 'Alex',
      parentName: nameInput || 'Parent',
      currency: currencySymbol || '$'
    };

    if (type === 'monthly_summary') {
      data = {
        ...data,
        month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
        totalEarned: 65.50,
        totalSaved: 35.00,
        totalSpent: 18.25,
        shellBalance: shellJar?.balance || 35.00,
        choresCompleted: 14,
        habitStreak: dailyStreak.currentStreak || 5
      };
    } else if (type === 'goal_alert') {
      data = {
        ...data,
        goalTitle: topGoal.title,
        goalCost: topGoal.targetAmount,
        savedAmount: topGoal.currentAmount
      };
    } else if (type === 'parent_verification') {
      data = {
        ...data,
        choreName: 'Clean Garage & Organize Recycling',
        choreReward: 8.50,
        actionType: 'chore_completion'
      };
    }

    const result = await sendAutomatedEmail({
      to: emailInput,
      type,
      data
    });

    setIsSending(null);
    if (result.success) {
      setSendStatus({
        type: typeKey,
        message: result.simulated
          ? `Simulated: "${type.replace('_', ' ').toUpperCase()}" email successfully prepared. (Add RESEND_API_KEY in Secrets for real delivery).`
          : `Live Email sent to ${emailInput} via Resend!`
      });
    } else {
      setSendStatus({
        type: 'error',
        message: `Delivery error: ${result.message || 'Check RESEND_API_KEY'}`,
        isError: true
      });
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              Automated Email Dispatcher (Resend)
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700">
                Active
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Receive monthly summaries, goal achievement alerts, and chore sign-off requests straight to your inbox.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSaveContact} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Parent Email Address
          </label>
          <input
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="parent@example.com"
            required
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-hidden"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Parent / Guardian Name
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="e.g. Akin / Mom / Dad"
              required
              className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0"
            >
              Save Email
            </button>
          </div>
        </div>
      </form>

      {/* Notification Preferences */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Monthly Summary */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Monthly Report
              </span>
              <input
                type="checkbox"
                checked={monthlyOptIn}
                onChange={(e) => setMonthlyOptIn(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded-sm"
              />
            </div>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Chore & Allowance Summaries</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Consolidated breakdown of commissions earned, jars allocated, and habit streaks.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleTriggerTestEmail('monthly_summary')}
            disabled={isSending !== null}
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all"
          >
            {isSending === 'monthly' ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>Send Monthly Report</span>
          </button>
        </div>

        {/* Goal Achievement Alerts */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Milestone Alert
              </span>
              <input
                type="checkbox"
                checked={goalOptIn}
                onChange={(e) => setGoalOptIn(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded-sm"
              />
            </div>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Goal Achievement Alerts</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Instant trigger when 45% Patience Shell deposits reach 100% of a goal card.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleTriggerTestEmail('goal_alert')}
            disabled={isSending !== null}
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all"
          >
            {isSending === 'goal' ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>Send Goal Alert</span>
          </button>
        </div>

        {/* Parent Verification */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Action Required
              </span>
              <input
                type="checkbox"
                checked={verifyOptIn}
                onChange={(e) => setVerifyOptIn(e.target.checked)}
                className="w-4 h-4 text-amber-600 rounded-sm"
              />
            </div>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Parent Verification Requests</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Dispatched when your child completes a high-value chore requiring adult sign-off.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleTriggerTestEmail('parent_verification')}
            disabled={isSending !== null}
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all"
          >
            {isSending === 'verify' ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5" />
            )}
            <span>Send Verification Notice</span>
          </button>
        </div>
      </div>

      {sendStatus && (
        <div className={`mt-4 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 ${
          sendStatus.isError
            ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
            : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
        }`}>
          {sendStatus.isError ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
          <span>{sendStatus.message}</span>
        </div>
      )}
    </div>
  );
};
