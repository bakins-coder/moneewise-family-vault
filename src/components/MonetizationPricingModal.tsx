import React, { useState } from 'react';
import { 
  X, 
  Crown, 
  Check, 
  Lock, 
  Sparkles, 
  ShieldCheck, 
  Bot, 
  Users, 
  Award, 
  Zap, 
  Smartphone,
  CreditCard,
  Gift
} from 'lucide-react';

interface MonetizationPricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  isProUser?: boolean;
  onUpgradeToPro?: () => void;
}

export const MonetizationPricingModal: React.FC<MonetizationPricingModalProps> = ({
  isOpen,
  onClose,
  isProUser = false,
  onUpgradeToPro = () => {}
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [unlockedSuccess, setUnlockedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSimulatePayment = () => {
    onUpgradeToPro();
    setUnlockedSuccess(true);
    setTimeout(() => {
      setUnlockedSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-rose-100 space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 text-white flex items-center justify-center text-2xl shadow-md">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-slate-900 text-lg sm:text-xl">MoneeWise Premium & Paid Gating</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-100 text-amber-800 border border-amber-200">
                  Monetization
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">How paid features, Google Play Billing & subscriptions work</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Alert */}
        {unlockedSuccess && (
          <div className="bg-emerald-500 text-white p-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg animate-bounce">
            <Check className="w-5 h-5" />
            <span>Congratulations! MoneeWise Family Pro Subscribed & All Premium Features Unlocked!</span>
          </div>
        )}

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-3 bg-slate-100 p-1.5 rounded-2xl max-w-xs mx-auto">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              billingCycle === 'monthly'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all relative ${
              billingCycle === 'yearly'
                ? 'bg-gradient-to-r from-rose-600 to-rose-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual (Save 30%)
            <span className="absolute -top-2 -right-1 bg-amber-400 text-amber-950 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shadow-xs">
              BEST
            </span>
          </button>
        </div>

        {/* Tier Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* FREE TIER */}
          <div className="border-2 border-slate-200 rounded-3xl p-5 space-y-4 bg-slate-50/80 relative">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Free Explorer Tier</h3>
                <p className="text-xs text-slate-500">Core financial literacy tools for 1 child</p>
              </div>
              <span className="text-lg font-black text-slate-800">$0 <span className="text-xs font-normal text-slate-500">forever</span></span>
            </div>

            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>5-Jar Savings System & Wallet</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Standard Earning Quests & Games</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>1 Child Profile Household limit</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Ajapa Real-Time AI Voice Tutor</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Multi-Child Family Leaderboard</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 line-through">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>CSR Proof Verification & Certificates</span>
              </li>
            </ul>

            <div className="pt-2">
              <span className="block text-center text-xs font-extrabold text-slate-500 bg-slate-200/60 py-2.5 rounded-2xl">
                Current Standard Access
              </span>
            </div>
          </div>

          {/* FAMILY PRO TIER (PAID) */}
          <div className="border-2 border-rose-500 rounded-3xl p-5 space-y-4 bg-gradient-to-b from-rose-50/60 to-amber-50/40 relative shadow-md">
            <div className="absolute -top-3 right-4 bg-gradient-to-r from-amber-500 to-rose-600 text-white font-black text-[10px] uppercase px-3 py-0.5 rounded-full shadow-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Most Popular
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                  MoneeWise Family Pro
                </h3>
                <p className="text-xs text-rose-700 font-semibold">Full AI, Multi-Child & Premium Marketplace</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-black text-rose-700">
                  {billingCycle === 'yearly' ? '$3.49' : '$4.99'}
                </span>
                <span className="text-[10px] font-bold text-slate-500 block">/month</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-slate-800 font-medium">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-600 shrink-0" />
                <span><strong>Unlimited Ajapa AI Voice & Tutor</strong> sessions</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-600 shrink-0" />
                <span><strong>Up to 5 Child Profiles</strong> in 1 Family Account</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-600 shrink-0" />
                <span><strong>CSR Proof Verification</strong> & Official Certificates</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-600 shrink-0" />
                <span><strong>Premium Rewards:</strong> Netflix, Roblox, Gaming gear</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-rose-600 shrink-0" />
                <span><strong>Parent Coach AI Insights:</strong> Weekly analytics</span>
              </li>
            </ul>

            <button
              onClick={handleSimulatePayment}
              className="w-full bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-extrabold text-xs py-3 rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
            >
              <Crown className="w-4 h-4" />
              <span>{isProUser ? 'Manage Pro Subscription' : 'Unlock Family Pro ($4.99/mo)'}</span>
            </button>
          </div>

        </div>

        {/* Technical Architecture Explanation Box */}
        <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl space-y-3 text-xs">
          <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
            <Smartphone className="w-4 h-4" />
            <span>How Paid Features Work in Native Android & Web Apps</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[11px] leading-relaxed">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1">
              <div className="flex items-center gap-1 font-bold text-emerald-400">
                <CreditCard className="w-3.5 h-3.5" />
                <span>1. Mobile In-App Purchases</span>
              </div>
              <p className="text-slate-300">
                On Android mobile, payments connect directly to <strong>Google Play Billing API</strong> or <strong>RevenueCat SDK</strong> for 1-tap checkout with Google Pay.
              </p>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1">
              <div className="flex items-center gap-1 font-bold text-amber-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>2. Backend Entitlement Gate</span>
              </div>
              <p className="text-slate-300">
                Your server checks `user.subscriptionStatus === 'pro'` on backend API endpoints before granting AI voice generation, certificates, or extra child slots.
              </p>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1">
              <div className="flex items-center gap-1 font-bold text-rose-400">
                <Gift className="w-3.5 h-3.5" />
                <span>3. Web Payment Gateway</span>
              </div>
              <p className="text-slate-300">
                On the web/PWA version, payment is routed securely via <strong>Stripe Checkout</strong> or <strong>Paystack</strong> webhooks to sync across devices.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
