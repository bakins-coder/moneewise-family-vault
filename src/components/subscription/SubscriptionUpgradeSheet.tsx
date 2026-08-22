import React, { useState } from 'react';
import { 
  Crown, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  X, 
  Lock, 
  ArrowRight, 
  CreditCard, 
  Smartphone, 
  Coins, 
  Star,
  Users,
  Video,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SubscriptionUpgradeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessUpgrade?: (tier: string) => void;
  initialPlan?: 'basic' | 'premium' | 'vault';
}

export const SubscriptionUpgradeSheet: React.FC<SubscriptionUpgradeSheetProps> = ({
  isOpen,
  onClose,
  onSuccessUpgrade,
  initialPlan = 'premium'
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium' | 'vault'>(initialPlan);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isUpgraded, setIsUpgraded] = useState(false);

  if (!isOpen) return null;

  const plans = [
    {
      id: 'basic',
      name: 'Basic Explorer',
      badge: 'Starter Plan',
      priceMonthly: 7.99,
      priceAnnualPerMonth: 5.99,
      icon: '🌱',
      color: 'border-slate-300',
      accentBg: 'from-slate-700 to-slate-900',
      description: 'Ideal for 1 child learning basic coin math and 5-jar budgeting.',
      features: [
        '5-Jar Smart Allocation Visualizer',
        '20% Spend Jar Needs/Wants Planner',
        'Physical Want Card Printable PDFs',
        'Basic Community Forums Access',
        '15% Partner Brand Discounts'
      ],
      ctaText: 'Start 7-Day Free Trial'
    },
    {
      id: 'premium',
      name: 'Premium MoneeWise',
      badge: '⭐ MOST POPULAR',
      priceMonthly: 14.99,
      priceAnnualPerMonth: 9.99,
      icon: '🚀',
      color: 'border-rose-500 ring-2 ring-rose-500 shadow-xl',
      accentBg: 'from-rose-600 to-red-600',
      popular: true,
      description: 'Complete 12-episode interactive academy & simulated youth bank with +4.25% APY.',
      features: [
        'Everything in Basic + Unlimited Accounts',
        'Full LMS Progressive Academy & Quizzes',
        'Simulated +4.25% APY High-Yield Vault',
        'Live Weekly Ajapa Masterclasses',
        '20% Partner Brand Network Discounts',
        'Priority Parent Coaching Insights'
      ],
      ctaText: 'Claim 14-Day Free Trial'
    },
    {
      id: 'vault',
      name: 'Family Vault Pro',
      badge: '👑 ULTIMATE FAMILY',
      priceMonthly: 29.99,
      priceAnnualPerMonth: 21.99,
      icon: '🏛️',
      color: 'border-amber-500 ring-2 ring-amber-500 shadow-xl',
      accentBg: 'from-amber-600 to-yellow-600',
      description: 'Multi-child household vault, video studio creator, and custom chore matching.',
      features: [
        'Everything in Premium for up to 5 Children',
        'Group Family Vault & Shared Goals',
        'Story Creator Studio & Video Maker',
        'Automated 100% Parent Match Engine',
        '25% Partner Brand Supermarket Discounts',
        '1-on-1 Certified Financial Coach Session'
      ],
      ctaText: 'Start Ultimate Family Trial'
    }
  ];

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'MONEEWISE2026' || promoCode.trim().toUpperCase() === 'AJAPA') {
      setPromoApplied(true);
      confetti({ particleCount: 30, spread: 45, origin: { y: 0.6 } });
    }
  };

  const handleSimulateStripeCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsUpgraded(true);
      localStorage.setItem('moneewise_is_pro', 'true');
      localStorage.setItem('moneewise_plan_tier', selectedPlan);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 } });
      if (onSuccessUpgrade) {
        onSuccessUpgrade(selectedPlan);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div 
        className="bg-white w-full max-w-4xl rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col animate-in slide-in-from-bottom duration-300"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-2xl shadow-lg shrink-0">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">Upgrade to MoneeWise VIP</h2>
                <span className="bg-amber-400/20 text-amber-300 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-amber-400/30">
                  Risk-Free Trial
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Unlock multi-child family vaults, complete LMS learning academy, and partner supermarket perks.
              </p>
            </div>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="mt-4 flex items-center justify-center">
            <div className="bg-white/10 p-1 rounded-2xl flex items-center gap-1 border border-white/15">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Annual (Save 30%)</span>
                <span className="text-[10px] bg-rose-600 text-white px-1.5 py-0.2 rounded-md">2 Mos Free</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50">
          
          {isUpgraded ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-4xl mx-auto ring-8 ring-emerald-50">
                🎉
              </div>
              <h3 className="text-2xl font-black text-slate-900">Welcome to MoneeWise VIP!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your subscription is active. All LMS courses, Family Vault permissions, and Partner Perks are unlocked!
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-md transition-all"
              >
                Enter Unlocked Dashboard →
              </button>
            </div>
          ) : (
            <>
              {/* 3 Pricing Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map((p) => {
                  const isSelected = selectedPlan === p.id;
                  const price = billingCycle === 'annual' ? p.priceAnnualPerMonth : p.priceMonthly;
                  const finalPrice = promoApplied ? (price * 0.8).toFixed(2) : price.toFixed(2);

                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPlan(p.id as any)}
                      className={`relative bg-white rounded-2xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected 
                          ? `${p.color} bg-rose-50/20` 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {p.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-600 to-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-sm">
                          {p.badge}
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl">{p.icon}</span>
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            isSelected ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {p.name}
                          </span>
                        </div>

                        <div className="mt-3">
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black text-slate-900">${finalPrice}</span>
                            <span className="text-xs text-slate-500 font-semibold">/month</span>
                          </div>
                          {billingCycle === 'annual' && (
                            <p className="text-[11px] text-emerald-600 font-bold mt-0.5">Billed annually • 30% Off</p>
                          )}
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed">{p.description}</p>
                        </div>

                        <div className="my-4 border-t border-slate-100 pt-4 space-y-2">
                          {p.features.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlan(p.id as any);
                          handleSimulateStripeCheckout();
                        }}
                        disabled={isProcessing}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-black transition-all shadow-sm flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? `bg-gradient-to-r ${p.accentBg} text-white hover:opacity-95 shadow-md`
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        }`}
                      >
                        {isProcessing && isSelected ? (
                          <span>Connecting to Stripe...</span>
                        ) : (
                          <>
                            <span>{p.ctaText}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Promo Code & Security Guarantee */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
                <form onSubmit={handleApplyPromo} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Enter Promo Code (e.g. MONEEWISE2026)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-rose-500 uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 shrink-0"
                  >
                    Apply
                  </button>
                </form>

                <div className="flex items-center gap-3 text-xs text-slate-500 bg-white p-2.5 rounded-xl border border-slate-200/80">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-700">256-bit Encrypted Checkout</p>
                    <p className="text-[11px]">Cancel anytime with 1-click inside your parent settings.</p>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};
