import React, { useState } from 'react';
import { LoyaltyRewardItem } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import confetti from 'canvas-confetti';
import { 
  Gift, 
  ShoppingBag, 
  Utensils, 
  Film, 
  Gamepad2, 
  BookOpen, 
  CheckCircle2, 
  Coins, 
  QrCode, 
  Sparkles, 
  Tag, 
  Copy,
  ExternalLink,
  Shirt,
  Store,
  Printer,
  Flame,
  Target,
  Clock,
  HeartHandshake,
  Check,
  Percent,
  Plus
} from 'lucide-react';

interface LoyaltyRedemptionHubProps {
  childAge?: number;
  childName?: string;
  shellPointsBalance?: number;
  onDeductPoints?: (pts: number) => void;
  onAddPoints?: (pts: number) => void;
  currencySymbol?: string;
}

export const LoyaltyRedemptionHub: React.FC<LoyaltyRedemptionHubProps> = ({
  childAge = 10,
  childName = 'Maya',
  shellPointsBalance = 550,
  onDeductPoints,
  onAddPoints,
  currencySymbol = '$'
}) => {
  const mascotName = getMascotName(childAge);

  const [activeTab, setActiveTab] = useState<'catalog' | 'my-vouchers' | 'how-to-earn'>('catalog');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [userPoints, setUserPoints] = useState(shellPointsBalance);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const REWARD_CATALOG: LoyaltyRewardItem[] = [
    // Eateries & Dining
    {
      id: 'rw-1',
      merchantName: "Domino's Pizza & Eateries",
      category: 'Eateries & Dining',
      title: 'Free Personal Pizza & Cheesy Bread Pass',
      pointsCost: 150,
      dollarValue: 9.50,
      logoUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
      description: 'Enjoy a warm personal pizza and cheesy bread after completing weekly chore quests!',
      terms: 'Valid for in-store checkout or online order at participating pizza stores. No minimum purchase required.',
      badgeBg: 'bg-red-500 text-white'
    },
    {
      id: 'rw-2',
      merchantName: 'Baskin Robbins & Dessert Parlors',
      category: 'Eateries & Dining',
      title: 'Double Scoop Ice Cream Sundae Voucher',
      pointsCost: 100,
      dollarValue: 6.00,
      logoUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=400&q=80',
      description: 'Cool down with your favorite two scoops and waffle cone topping.',
      terms: 'Valid at partner ice cream parlors nationwide. Printable QR code or scan from mobile.',
      badgeBg: 'bg-pink-500 text-white'
    },
    {
      id: 'rw-3',
      merchantName: 'Sweet Green & Fresh Juice Cafe',
      category: 'Eateries & Dining',
      title: '$8 Fresh Fruit Smoothie & Snack Bowl Pass',
      pointsCost: 120,
      dollarValue: 8.00,
      logoUrl: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=400&q=80',
      description: 'Healthy smoothies, fresh fruit bowls, and wholesome snacks for active young champions.',
      terms: 'Valid 12 months from issuance. Present barcode at counter.',
      badgeBg: 'bg-emerald-600 text-white'
    },

    // Clothing & Apparel Stores
    {
      id: 'rw-4',
      merchantName: 'H&M Kids & Youth Apparel',
      category: 'Supermarkets', // Using defined categories from types
      title: '$15 H&M Youth Fashion & Clothing Gift Card',
      pointsCost: 280,
      dollarValue: 15.00,
      logoUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=80',
      description: 'Pick out fresh graphic tees, cozy hoodies, or school outfits at H&M stores.',
      terms: 'Digital code applied at checkout in-store or online. Valid on all sale and regular items.',
      badgeBg: 'bg-rose-600 text-white'
    },
    {
      id: 'rw-5',
      merchantName: 'Nike Youth & Athletics Store',
      category: 'Supermarkets',
      title: '$20 Nike Athletics & Footwear Voucher',
      pointsCost: 350,
      dollarValue: 20.00,
      logoUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
      description: 'Upgrade your athletic gear, running kicks, soccer socks, and sports caps.',
      terms: 'Can be combined with student or seasonal discounts at participating athletic outlets.',
      badgeBg: 'bg-slate-900 text-white'
    },
    {
      id: 'rw-6',
      merchantName: 'Old Navy & Gap Youth Department',
      category: 'Supermarkets',
      title: '$10 Back-to-School Wardrobe Voucher',
      pointsCost: 200,
      dollarValue: 10.00,
      logoUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80',
      description: 'Jeans, backpacks, polo shirts, and summer styles for school and weekend adventures.',
      terms: 'Instant mobile barcode scan at register or online promo code.',
      badgeBg: 'bg-blue-600 text-white'
    },

    // Supermarkets & Groceries
    {
      id: 'rw-7',
      merchantName: 'Target Supercenter & Groceries',
      category: 'Supermarkets',
      title: '$10 Target Shopping & Stationery Pass',
      pointsCost: 200,
      dollarValue: 10.00,
      logoUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=400&q=80',
      description: 'Redeemable for school supplies, art kits, healthy snacks, or toys in the Target aisles.',
      terms: 'Valid for 12 months. Printable QR code or scan from phone screen at self-checkout.',
      badgeBg: 'bg-red-600 text-white'
    },
    {
      id: 'rw-8',
      merchantName: 'Whole Foods & Organic Grocery',
      category: 'Supermarkets',
      title: '$12 Healthy Snacks & Trail Mix Voucher',
      pointsCost: 220,
      dollarValue: 12.00,
      logoUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      description: 'Organic fruit strips, dark chocolate nuts, granola bars, and wholesome juices.',
      terms: 'Scan digital pass at customer service or register.',
      badgeBg: 'bg-green-700 text-white'
    },

    // Movie Houses & Entertainment
    {
      id: 'rw-9',
      merchantName: 'AMC & Regal Movie Theaters',
      category: 'Movie Houses',
      title: '1x Weekend Cinema Pass + Popcorn Combo',
      pointsCost: 250,
      dollarValue: 14.00,
      logoUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&q=80',
      description: 'Watch any G or PG animated film or family blockbuster with a free buttery popcorn combo!',
      terms: 'Valid at AMC, Regal, and Cinemark cinemas nationwide on all weekend and weekday shows.',
      badgeBg: 'bg-indigo-600 text-white'
    },

    // Gaming, Books & STEM Toys
    {
      id: 'rw-10',
      merchantName: 'Roblox & LEGO Creator Store',
      category: 'Gaming & Toys',
      title: '800 Robux / LEGO Building Brick Pass',
      pointsCost: 300,
      dollarValue: 15.00,
      logoUrl: 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=400&q=80',
      description: 'Instant digital gift card code for game passes, avatar items, or LEGO building sets.',
      terms: 'Instant digital code delivered straight to your MoneeWise Shell Vault.',
      badgeBg: 'bg-amber-500 text-amber-950'
    },
    {
      id: 'rw-11',
      merchantName: 'Scholastic & Barnes & Noble Books',
      category: 'Gaming & Toys',
      title: '$10 Graphic Novel & Science Book Pass',
      pointsCost: 180,
      dollarValue: 10.00,
      logoUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&q=80',
      description: 'Explore adventure comics, finance books for kids, STEM puzzles, and fantasy novels.',
      terms: 'Redeemable online and in-store at all partner bookstore branches.',
      badgeBg: 'bg-teal-600 text-white'
    }
  ];

  const [redeemedVouchers, setRedeemedVouchers] = useState<LoyaltyRewardItem[]>([
    {
      id: 'rw-dominos-demo',
      merchantName: "Domino's Pizza & Eateries",
      category: 'Eateries & Dining',
      title: 'Free Personal Pizza & Cheesy Bread Pass',
      pointsCost: 150,
      dollarValue: 9.50,
      logoUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
      description: 'Claimed via Weekly Chore Streak',
      terms: 'Scan at checkout or enter promo code',
      voucherCode: 'AJAPA-EAT-8392',
      badgeBg: 'bg-red-500 text-white'
    }
  ]);

  const [selectedReward, setSelectedReward] = useState<LoyaltyRewardItem | null>(null);
  const [activeVoucherModal, setActiveVoucherModal] = useState<LoyaltyRewardItem | null>(null);
  const [showRedeemSuccess, setShowRedeemSuccess] = useState(false);

  const categories = ['All', 'Eateries & Dining', 'Supermarkets', 'Movie Houses', 'Gaming & Toys'];

  const filteredRewards = REWARD_CATALOG.filter(r => 
    activeCategory === 'All' || r.category === activeCategory
  );

  const handleRedeemReward = (reward: LoyaltyRewardItem) => {
    if (userPoints < reward.pointsCost) {
      alert(`You need ${reward.pointsCost - userPoints} more Ajapa Shell Points to redeem this reward! Keep completing chores, volunteering, and saving!`);
      return;
    }

    const generatedCode = `AJAPA-${reward.category.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const redeemedItem: LoyaltyRewardItem = {
      ...reward,
      voucherCode: generatedCode
    };

    setUserPoints(prev => prev - reward.pointsCost);
    setRedeemedVouchers(prev => [redeemedItem, ...prev]);

    if (onDeductPoints) {
      onDeductPoints(reward.pointsCost);
    }

    setSelectedReward(null);
    setActiveVoucherModal(redeemedItem);
    setShowRedeemSuccess(true);

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#D6001C', '#10b981', '#6366f1', '#ec4899']
    });

    speakAjapaWisdom(`Congratulations ${childName}! You redeemed your Ajapa Shell Points for ${reward.title}! Use your digital barcode or code ${generatedCode} at checkout!`);

    setTimeout(() => setShowRedeemSuccess(false), 5000);
  };

  const handleSimulateEarnPoints = (amount: number, reason: string) => {
    setUserPoints(prev => prev + amount);
    if (onAddPoints) onAddPoints(amount);
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    speakAjapaWisdom(`Awesome job ${childName}! You earned ${amount} Shell Points for ${reason}!`);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-amber-300">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-300 text-amber-950 font-black text-xs px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-2xs">
                <Gift className="w-3.5 h-3.5 fill-amber-950" />
                <span>MoneeWise Merchant Loyalty Hub</span>
              </span>
              <span className="bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-md">
                Eateries • Clothing • Supermarkets • Cinema
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Turn Financial Discipline into Real-World Merchant Rewards!
            </h1>
            <p className="text-xs sm:text-sm text-amber-100 font-medium leading-relaxed">
              Earn <span className="font-extrabold text-amber-200">Ajapa Shell Points</span> through daily habit streaks, chore quests, community volunteering (CSR), and savings milestones. Then redeem for digital vouchers with instant scannable barcodes!
            </p>
          </div>

          {/* Points Counter Badge */}
          <div className="bg-white/15 backdrop-blur-md border-2 border-amber-300 p-4 sm:p-5 rounded-3xl flex items-center gap-3.5 shrink-0 self-start md:self-auto shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center font-black text-2xl shadow-lg animate-bounce">
              🪙
            </div>
            <div className="text-left">
              <span className="text-[10px] font-black uppercase text-amber-200">Available Shell Points</span>
              <p className="text-2xl sm:text-3xl font-black text-white">{userPoints} Pts</p>
              <span className="text-[10px] text-amber-100 font-medium">≈ ${((userPoints / 20)).toFixed(2)} Merchant Value</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'catalog'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Reward Catalog ({REWARD_CATALOG.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('my-vouchers')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'my-vouchers'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>My Active Vouchers ({redeemedVouchers.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('how-to-earn')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'how-to-earn'
                ? 'bg-amber-400 text-amber-950 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>How to Earn Points</span>
          </button>
        </div>

        {/* Quick Simulator Button */}
        <button
          type="button"
          onClick={() => handleSimulateEarnPoints(50, 'Volunteering & Green Chores')}
          className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer border border-emerald-300"
          title="Simulate earning +50 Shell Points for demonstration"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>+50 Bonus Points (Demo)</span>
        </button>
      </div>

      {/* Success Notification */}
      {showRedeemSuccess && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-between shadow-lg border-2 border-emerald-300 animate-in fade-in">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 fill-white" />
            <span>Reward Voucher Generated! Scannable QR code & discount code ready in your profile!</span>
          </div>
          <button type="button" onClick={() => setShowRedeemSuccess(false)} className="text-xs underline font-bold cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: REWARDS CATALOG */}
      {activeTab === 'catalog' && (
        <div className="space-y-5">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-black shrink-0 transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-400 text-amber-950 shadow-[0_3px_0_0_#b45309] border-b-2 border-amber-600'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid of Merchant Rewards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRewards.map((reward) => {
              const canAfford = userPoints >= reward.pointsCost;
              return (
                <div
                  key={reward.id}
                  className="bg-white rounded-3xl border-2 border-slate-200 hover:border-amber-400 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-md hover:-translate-y-1 text-left"
                >
                  <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                    <img src={reward.logoUrl} alt={reward.merchantName} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                    <span className={`absolute top-3 left-3 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${reward.badgeBg}`}>
                      {reward.category}
                    </span>

                    <span className="absolute bottom-3 right-3 bg-amber-400 text-amber-950 font-black text-xs px-3 py-1 rounded-full shadow-2xs flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5 fill-amber-950" />
                      {reward.pointsCost} Points
                    </span>

                    <span className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-md text-white font-bold text-[10px] px-2 py-0.5 rounded-md">
                      Valued at ${reward.dollarValue.toFixed(2)}
                    </span>
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{reward.merchantName}</span>
                      <h3 className="font-black text-slate-900 text-base leading-tight mt-0.5">{reward.title}</h3>
                      <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">{reward.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedReward(reward)}
                      className={`w-full font-black text-xs py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        canAfford
                          ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 shadow-[0_4px_0_0_#b45309] border-b-2 border-amber-600 active:translate-y-[2px] active:shadow-none'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      }`}
                    >
                      <Gift className="w-4 h-4" />
                      <span>{canAfford ? 'Redeem Voucher' : `Need ${reward.pointsCost - userPoints} More Points`}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 2: MY REDEEMED VOUCHERS VAULT */}
      {activeTab === 'my-vouchers' && (
        <div className="space-y-4 text-left">
          {redeemedVouchers.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-3xl">
                🎫
              </div>
              <h3 className="text-lg font-black text-slate-900">No Vouchers Redeemed Yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Explore the Reward Catalog to exchange your Shell Points for food, clothing, and movie passes!
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('catalog')}
                className="bg-rose-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {redeemedVouchers.map((voucher, idx) => (
                <div 
                  key={idx} 
                  className="bg-white rounded-3xl border-2 border-amber-300 p-5 shadow-sm space-y-4 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-300">
                        Active • Ready to Scan
                      </span>
                      <h3 className="text-base font-black text-slate-900">{voucher.title}</h3>
                      <p className="text-xs text-slate-500 font-medium">{voucher.merchantName}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveVoucherModal(voucher)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-700 transition-colors cursor-pointer"
                      title="View Large QR Code"
                    >
                      <QrCode className="w-5 h-5 text-amber-700" />
                    </button>
                  </div>

                  {/* Scannable Barcode Strip */}
                  <div className="bg-slate-950 p-3 rounded-2xl text-center space-y-1 border border-slate-800">
                    <div className="font-mono text-amber-300 text-sm font-black tracking-widest flex items-center justify-center gap-2">
                      <span>{voucher.voucherCode}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(voucher.voucherCode || '')}
                        className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                        title="Copy Code"
                      >
                        {copiedCode === voucher.voucherCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400">Present code or scan from screen at cashier</p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium pt-1 border-t border-slate-100">
                    <span>Value: ${voucher.dollarValue.toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => setActiveVoucherModal(voucher)}
                      className="text-rose-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Show Full QR</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: HOW TO EARN SHELL POINTS GUIDE */}
      {activeTab === 'how-to-earn' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 text-left">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>How Children & Youth Earn Ajapa Shell Points</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Every good financial, civic, and educational habit is rewarded with real loyalty points:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Earning Pillar 1 */}
            <div className="bg-orange-50 p-5 rounded-2xl border border-orange-200 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black">
                <Flame className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-black text-orange-950">Daily Habit Streaks</h4>
              <p className="text-xs text-orange-900 leading-relaxed font-medium">
                Keep your consistency flame burning daily! Earn +5 to +25 bonus points every consecutive week.
              </p>
              <span className="text-[10px] font-black text-orange-700 uppercase bg-white/60 px-2 py-0.5 rounded-full inline-block">
                +25 Pts / Week
              </span>
            </div>

            {/* Earning Pillar 2 */}
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-black text-emerald-950">CSR & Volunteering</h4>
              <p className="text-xs text-emerald-900 leading-relaxed font-medium">
                Upload proof of community cleanup, food donation, or beach trash sorting in the Impact tab.
              </p>
              <span className="text-[10px] font-black text-emerald-700 uppercase bg-white/60 px-2 py-0.5 rounded-full inline-block">
                +50 Pts / Activity
              </span>
            </div>

            {/* Earning Pillar 3 */}
            <div className="bg-blue-50 p-5 rounded-2xl border border-blue-200 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-black text-blue-950">Savings Goal Milestones</h4>
              <p className="text-xs text-blue-900 leading-relaxed font-medium">
                Hit 50%, 75%, and 100% on your dream Patience Shell goals to trigger celebration points.
              </p>
              <span className="text-[10px] font-black text-blue-700 uppercase bg-white/60 px-2 py-0.5 rounded-full inline-block">
                +40 Pts / Goal
              </span>
            </div>

            {/* Earning Pillar 4 */}
            <div className="bg-purple-50 p-5 rounded-2xl border border-purple-200 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-black text-purple-950">LMS Academy Quizzes</h4>
              <p className="text-xs text-purple-900 leading-relaxed font-medium">
                Score 100% on Ajapa's animated money episodes and financial mastery masterclasses.
              </p>
              <span className="text-[10px] font-black text-purple-700 uppercase bg-white/60 px-2 py-0.5 rounded-full inline-block">
                +20 Pts / Lesson
              </span>
            </div>

          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center gap-3">
            <MascotAvatar childAge={childAge} size="md" className="shrink-0" />
            <div>
              <p className="text-xs font-black text-amber-950 uppercase">{mascotName}'s Merchant Tip</p>
              <p className="text-xs text-amber-900 font-medium italic">
                "Real wealth is not just what you spend, but how you give back and maintain daily habits. Points make doing good feel even better!"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* REDEEM CONFIRMATION MODAL */}
      {selectedReward && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-300 space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  Redeem Loyalty Points
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-1">{selectedReward.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReward(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900">Points Cost:</span>
                <span className="text-sm font-black text-amber-950">{selectedReward.pointsCost} Shell Points</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900">Your Current Balance:</span>
                <span className="text-sm font-black text-amber-950">{userPoints} Shell Points</span>
              </div>
              <div className="flex items-center justify-between border-t border-amber-200 pt-2">
                <span className="text-xs font-bold text-amber-900">Balance After Redemption:</span>
                <span className="text-sm font-black text-emerald-700">{userPoints - selectedReward.pointsCost} Shell Points</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 italic font-medium">
              Terms: {selectedReward.terms}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedReward(null)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleRedeemReward(selectedReward)}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xs rounded-xl shadow-[0_4px_0_0_#b45309] border-b-2 border-amber-600 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center gap-1.5"
              >
                <QrCode className="w-4 h-4" />
                <span>Confirm & Generate Barcode</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DIGITAL VOUCHER QR & BARCODE MODAL */}
      {activeVoucherModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-amber-400 space-y-4 text-center">
            <div className="p-3 bg-amber-100 text-amber-950 rounded-2xl inline-flex items-center gap-2 font-black text-xs">
              <QrCode className="w-5 h-5 text-amber-700" />
              <span>Merchant Digital QR Voucher</span>
            </div>

            <h2 className="text-lg font-black text-slate-900">{activeVoucherModal.title}</h2>

            {/* Simulated Scannable QR Code & Barcode */}
            <div className="bg-slate-950 p-5 rounded-2xl max-w-[240px] mx-auto text-white space-y-3 border-4 border-amber-300 shadow-md">
              <div className="w-36 h-36 bg-white p-2 mx-auto rounded-xl flex items-center justify-center">
                <svg className="w-full h-full text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm11-2h7v7h-7V2zm2 2v3h3V4h-3zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm13-2h3v3h-3v-3zm3 3h3v3h-3v-3zm-6 2h3v3h-3v-3zm3 3h3v3h-3v-3z" />
                </svg>
              </div>
              
              <div className="border-t border-slate-800 pt-2 space-y-1">
                <p className="font-mono text-amber-300 font-black text-sm tracking-widest">{activeVoucherModal.voucherCode}</p>
                <p className="text-[9px] text-slate-400 uppercase">Valid for 12 Months</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-medium">
              Scan this QR code or present code <span className="font-mono font-bold text-slate-900">{activeVoucherModal.voucherCode}</span> at {activeVoucherModal.merchantName}!
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleCopyCode(activeVoucherModal.voucherCode || '')}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                {copiedCode === activeVoucherModal.voucherCode ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCode === activeVoucherModal.voucherCode ? 'Copied!' : 'Copy Code'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveVoucherModal(null)}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-3 rounded-2xl cursor-pointer"
              >
                Save & Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
