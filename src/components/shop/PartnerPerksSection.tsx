import React, { useState } from 'react';
import { 
  Tag, 
  Copy, 
  Check, 
  Lock, 
  ExternalLink, 
  Sparkles, 
  ShoppingBag, 
  BookOpen, 
  Cpu, 
  GraduationCap, 
  Apple, 
  Gift, 
  ShieldCheck,
  Percent
} from 'lucide-react';
import confetti from 'canvas-confetti';

export interface PartnerPerk {
  id: string;
  partnerName: string;
  category: 'Supermarket' | 'Bookstore' | 'STEM & Robotics' | 'EdTech & Bootcamp' | 'Family Fun';
  discountValue: string;
  headline: string;
  description: string;
  promoCode: string;
  isSubscriberExclusive: boolean;
  logoEmoji: string;
  bgGradient: string;
  badgeColor: string;
  websiteUrl: string;
  verifiedExpiry: string;
}

const PARTNER_PERKS: PartnerPerk[] = [
  {
    id: 'perk-1',
    partnerName: 'Supermarket Challenge Network',
    category: 'Supermarket',
    discountValue: '15% OFF',
    headline: 'Family Grocery & Fresh Produce Baskets',
    description: 'Save 15% on whole fruits, fresh veggies, and pantry essentials when practicing comparison shopping with your kids.',
    promoCode: 'MONEEWISE15',
    isSubscriberExclusive: false,
    logoEmoji: '🛒',
    bgGradient: 'from-amber-500 to-orange-600',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    websiteUrl: 'https://ajapasworld.com/supermarket',
    verifiedExpiry: 'Dec 31, 2026'
  },
  {
    id: 'perk-2',
    partnerName: 'Apex Children & Youth Bookstore',
    category: 'Bookstore',
    discountValue: '25% OFF',
    headline: 'Printed Money Journals & Financial Comic Books',
    description: 'Exclusive member discount on physical hardbound journals, Ajapa storybooks, and interactive coloring workbooks.',
    promoCode: 'AJAPAREADS25',
    isSubscriberExclusive: true,
    logoEmoji: '📚',
    bgGradient: 'from-indigo-600 to-blue-700',
    badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    websiteUrl: 'https://ajapasworld.com/books',
    verifiedExpiry: 'Ongoing 2026'
  },
  {
    id: 'perk-3',
    partnerName: 'NextGen STEM Robotics & Science Kits',
    category: 'STEM & Robotics',
    discountValue: '$20 OFF',
    headline: 'Youth Robotics Kits & DIY Circuit Builders',
    description: 'Apply $20 discount on all STEM builder kits to encourage hands-on technological curiosity and problem solving.',
    promoCode: 'KIDROBOT20',
    isSubscriberExclusive: false,
    logoEmoji: '🤖',
    bgGradient: 'from-cyan-600 to-teal-700',
    badgeColor: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    websiteUrl: 'https://ajapasworld.com/stem',
    verifiedExpiry: 'Verified Partner'
  },
  {
    id: 'perk-4',
    partnerName: 'WiseUp Teen VA & Tech Bootcamps',
    category: 'EdTech & Bootcamp',
    discountValue: '30% OFF',
    headline: 'Virtual Assistant & Coding Mastery Bootcamps',
    description: 'Comprehensive virtual assistant certification and web design courses for motivated teens ages 13–17.',
    promoCode: 'WISEUP30',
    isSubscriberExclusive: true,
    logoEmoji: '🎓',
    bgGradient: 'from-emerald-600 to-green-700',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    websiteUrl: 'https://ajapasworld.com/wiseup',
    verifiedExpiry: 'Active Member Tier'
  }
];

interface PartnerPerksSectionProps {
  isProUser?: boolean;
  onOpenUpgradeSheet: () => void;
}

export const PartnerPerksSection: React.FC<PartnerPerksSectionProps> = ({
  isProUser = false,
  onOpenUpgradeSheet
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Supermarket', 'Bookstore', 'STEM & Robotics', 'EdTech & Bootcamp'];

  const filteredPerks = selectedCategory === 'all'
    ? PARTNER_PERKS
    : PARTNER_PERKS.filter(p => p.category === selectedCategory);

  const handleCopyCode = (perk: PartnerPerk) => {
    if (perk.isSubscriberExclusive && !isProUser) {
      onOpenUpgradeSheet();
      return;
    }

    navigator.clipboard.writeText(perk.promoCode);
    setCopiedId(perk.id);
    confetti({ particleCount: 35, spread: 45, origin: { y: 0.7 } });
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white p-5 sm:p-7 shadow-xl relative overflow-hidden border border-rose-900/40">
        <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-black border border-rose-500/30">
              <Gift className="w-3.5 h-3.5 text-rose-400" />
              <span>MoneeWise™ Partner Brand Network</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Exclusive Family Perks, Supermarket Vouchers & Discounts
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Real savings from our trusted brand partners. Use active vouchers for groceries, books, STEM kits, and teen skill bootcamps.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur p-3.5 rounded-2xl border border-white/15 text-center shrink-0 w-full sm:w-auto">
            <p className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">Member Status</p>
            <p className="text-sm font-extrabold text-white">
              {isProUser ? '👑 VIP All Perks Unlocked' : '🌱 Free Tier (Basic Perks)'}
            </p>
            {!isProUser && (
              <button
                onClick={onOpenUpgradeSheet}
                className="mt-2 w-full py-1.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 text-xs font-black hover:opacity-95 shadow-sm transition-all cursor-pointer"
              >
                Unlock VIP Perks (25% Off)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 capitalize ${
              selectedCategory === cat
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat === 'all' ? '🌟 All Partner Perks' : cat}
          </button>
        ))}
      </div>

      {/* Perks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {filteredPerks.map((perk) => {
          const isLocked = perk.isSubscriberExclusive && !isProUser;
          const isCopied = copiedId === perk.id;

          return (
            <div
              key={perk.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${perk.bgGradient} flex items-center justify-center text-2xl text-white shadow-md shrink-0 group-hover:scale-105 transition-transform`}>
                      {perk.logoEmoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-slate-900 text-sm sm:text-base leading-tight">
                          {perk.partnerName}
                        </h4>
                      </div>
                      <span className={`inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border mt-1 ${perk.badgeColor}`}>
                        {perk.category}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-lg sm:text-xl font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-200">
                      {perk.discountValue}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="mt-4 space-y-1.5">
                  <h5 className="font-extrabold text-xs sm:text-sm text-slate-900">
                    {perk.headline}
                  </h5>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action Area */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-[11px] text-slate-400 font-medium">
                  Valid: <span className="text-slate-600 font-bold">{perk.verifiedExpiry}</span>
                </div>

                {isLocked ? (
                  <button
                    onClick={onOpenUpgradeSheet}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-black border border-amber-300 shadow-2xs transition-all"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-700" />
                    <span>Unlock with VIP</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 font-mono text-xs font-black text-slate-800 select-all">
                      {perk.promoCode}
                    </div>
                    <button
                      onClick={() => handleCopyCode(perk)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 hover:bg-rose-700 text-white shadow-2xs active:scale-95'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
