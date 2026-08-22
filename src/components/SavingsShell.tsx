import React, { useState } from 'react';
import { GoalItem, JarBalance, ChildProfile } from '../types';
import { Jar3DCard } from './Jar3DCard';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { PatienceCard } from './PatienceCard';
import { PatienceCardWizardModal } from './PatienceCardWizardModal';
import { BankSafeKeepingModal } from './BankSafeKeepingModal';
import { TortoiseBankSVG } from './TortoiseBankSVG';
import { SimulatedBankAccountView } from './SimulatedBankAccountView';
import { 
  ShieldAlert, 
  PlusCircle, 
  Target, 
  CheckCircle2, 
  Trash2, 
  X, 
  Sparkles, 
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  Check,
  Edit2,
  Filter,
  Volume2, 
  Award, 
  Heart, 
  Smile, 
  PartyPopper, 
  Trophy, 
  Flame, 
  Star,
  Building2,
  Coins,
  Calendar,
  Layers,
  ArrowRight,
  TrendingUp,
  CreditCard,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SavingsShellProps {
  goals?: GoalItem[];
  shellBalance?: number;
  shellJar?: JarBalance;
  childProfile?: ChildProfile;
  childAge?: number;
  childName?: string;
  currencySymbol?: string;
  onAddGoal?: any;
  onUpdateGoal?: (goal: GoalItem) => void;
  onDepositToGoal?: (goalId: string, amount: number) => void;
  onDeleteGoal?: (goalId: string) => void;
  onTransferGoalToBank?: (goalId: string, bankAmount: number, shellCashAmount?: number) => void;
  onOpenAddEarnings?: () => void;
}

export const PRESET_GOAL_IMAGES = [
  {
    category: '📸 Tech & Gadgets',
    items: [
      { name: 'The Explorer Camera', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80' },
      { name: 'Smart Tablet', url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80' },
      { name: 'Gaming Console', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80' },
      { name: 'Audio Headphones', url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80' }
    ]
  },
  {
    category: '🚴 Sports & Outdoor',
    items: [
      { name: 'Speed Bicycle & Helmet', url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80' },
      { name: 'Skateboard & Pads', url: 'https://images.unsplash.com/photo-1520101212868-6218d6e352aa?auto=format&fit=crop&w=600&q=80' },
      { name: 'Soccer Match Gear', url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80' },
      { name: 'Camping Tent', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80' }
    ]
  },
  {
    category: '🔬 Science & Robotics',
    items: [
      { name: 'Pro STEM Robotics Kit', url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80' },
      { name: 'Astronomy Telescope', url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=600&q=80' },
      { name: 'Microscope Lab Set', url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80' },
      { name: 'Solar Car Builder', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80' }
    ]
  },
  {
    category: '📚 Books, Art & Music',
    items: [
      { name: 'Adventure Book Series', url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80' },
      { name: 'Deluxe Art Paint Set', url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80' },
      { name: 'Acoustic Guitar', url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80' },
      { name: 'Keyboard Piano', url: 'https://images.unsplash.com/photo-1520523839898-5071282543e2?auto=format&fit=crop&w=600&q=80' }
    ]
  }
];

export const SavingsShell: React.FC<SavingsShellProps> = ({
  goals = [],
  shellBalance,
  shellJar,
  childProfile,
  childAge: propAge,
  childName: propName,
  currencySymbol: propCurrency,
  onAddGoal,
  onUpdateGoal,
  onDepositToGoal,
  onDeleteGoal,
  onTransferGoalToBank,
  onOpenAddEarnings
}) => {
  const childAge = propAge || childProfile?.age || 10;
  const mascotName = getMascotName(childAge);
  const currency = propCurrency || childProfile?.currency || '$';
  const safeShellBalance = typeof shellBalance === 'number' && !isNaN(shellBalance) 
    ? shellBalance 
    : (typeof shellJar?.amount === 'number' && !isNaN(shellJar.amount) ? shellJar.amount : 0);

  // Active View Tab: 'cards' (Want Cards) | 'shell-plates' (Interactive Tortoise Shell) | 'bank-vault' (Bank Safe-Keeping)
  const [activeTab, setActiveTab] = useState<'cards' | 'shell-plates' | 'bank-vault'>('cards');

  // Filter mode for Want Cards
  const [filterMode, setFilterMode] = useState<'all' | 'medium-term' | 'long-term' | 'short-term' | 'completed'>('all');

  // Wizard modal state
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  // Deposit modal state
  const [depositingGoal, setDepositingGoal] = useState<GoalItem | null>(null);
  const [depositInput, setDepositInput] = useState('');

  // Bank Safe Keeping modal state
  const [bankModalGoal, setBankModalGoal] = useState<GoalItem | null>(null);

  // Cover Image picker modal state
  const [editingGoalForImage, setEditingGoalForImage] = useState<GoalItem | null>(null);
  const [isCoverPickerOpen, setIsCoverPickerOpen] = useState(false);
  const [pickerTab, setPickerTab] = useState<'presets' | 'upload' | 'url'>('presets');
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number>(0);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);

  // Milestone Celebration modal state (50%, 75%, 100%)
  const [celebratingMilestone, setCelebratingMilestone] = useState<{
    goalTitle: string;
    milestone: 50 | 75 | 100;
    savedAmount: number;
    targetCost: number;
    mascotQuote: string;
  } | null>(null);

  const safeGoals = Array.isArray(goals) ? goals : [];

  // Aggregate Calculations
  const totalGoalCost = safeGoals.reduce((acc, g) => acc + (g?.targetCost || 0), 0);
  const totalGoalSaved = safeGoals.reduce((acc, g) => acc + (g?.currentAmount || 0), 0);
  const totalBankSaved = safeGoals.reduce((acc, g) => acc + (g?.inBankAmount || 0), 0);
  const totalShellCash = Math.max(0, totalGoalSaved - totalBankSaved);
  const totalBalanceOutstanding = Math.max(0, totalGoalCost - totalGoalSaved);

  // Medium Term vs Long Term Goals & Balances for Tortoise Bank Dual Slots
  const mediumTermGoals = safeGoals.filter(g => g && (g.termType === 'medium-term' || g.category === 'mid-term' || (!g.termType && !g.completed)));
  const longTermGoals = safeGoals.filter(g => g && (g.termType === 'long-term' || g.category === 'long-term'));
  const mediumTermSaved = mediumTermGoals.reduce((acc, g) => acc + (g?.currentAmount || 0), 0);
  const longTermSaved = longTermGoals.reduce((acc, g) => acc + (g?.currentAmount || 0), 0);
  const mediumTermTarget = mediumTermGoals.reduce((acc, g) => acc + (g?.targetCost || 0), 0);
  const longTermTarget = longTermGoals.reduce((acc, g) => acc + (g?.targetCost || 0), 0);

  const activeParallelGoals = safeGoals.filter(g => g && !g.completed);
  const totalMonthlyCommitment = activeParallelGoals.reduce((acc, g) => {
    const monthly = g.monthlyDepositRequired || (g.savingMonthsCount ? Math.ceil((g.targetCost || 0) / g.savingMonthsCount) : 50);
    return acc + monthly;
  }, 0);

  const overallProgressRatio = totalGoalCost > 0 ? totalGoalSaved / totalGoalCost : 0;
  const coloredPlatesCount = Math.min(52, Math.floor(overallProgressRatio * 52));

  // Savva Jar Balance Object for 3D card display
  const savvaJarObj: JarBalance = {
    id: 'shell',
    name: 'Savings Patience Shell',
    character: 'Savva The Saver',
    percentage: 45,
    amount: safeShellBalance,
    color: '#D6001C',
    iconName: 'Shell',
    description: 'Goal-based sinking fund. Colors in your tortoise shell plates step by step.',
    rules: 'Hold 45% of every coin earned until goals are completed.'
  };

  // Trigger Congratulatory Confetti for Milestones (50%, 75%, 100%)
  const triggerMilestoneCelebration = (
    goalTitle: string,
    milestone: 50 | 75 | 100,
    savedAmount: number,
    targetCost: number
  ) => {
    if (milestone === 100) {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#D6001C', '#f59e0b', '#10b981', '#6366f1', '#ec4899', '#38bdf8', '#fbbf24']
      });
      const quote = `Hooray! 100% savings goal achieved for ${goalTitle}! ${mascotName} is super proud of your perseverance and patience!`;
      speakAjapaWisdom(quote);
      setCelebratingMilestone({ goalTitle, milestone: 100, savedAmount, targetCost, mascotQuote: quote });
    } else if (milestone === 75) {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#fbbf24']
      });
      const quote = `Almost there! You have reached 75% for ${goalTitle}! You are in the home stretch, keep going!`;
      speakAjapaWisdom(quote);
      setCelebratingMilestone({ goalTitle, milestone: 75, savedAmount, targetCost, mascotQuote: quote });
    } else if (milestone === 50) {
      confetti({
        particleCount: 85,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#10b981', '#f59e0b', '#D6001C', '#8b5cf6']
      });
      const quote = `Halfway milestone reached! You have saved 50% for ${goalTitle}! Your patience shell is filling up quickly!`;
      speakAjapaWisdom(quote);
      setCelebratingMilestone({ goalTitle, milestone: 50, savedAmount, targetCost, mascotQuote: quote });
    }
  };

  // Filter Goals for Gallery
  const filteredGoals = goals.filter(g => {
    if (filterMode === 'medium-term') return g.termType === 'medium-term' || g.category === 'mid-term';
    if (filterMode === 'long-term') return g.termType === 'long-term' || g.category === 'long-term';
    if (filterMode === 'short-term') return g.termType === 'short-term' || g.category === 'short-term';
    if (filterMode === 'completed') return g.completed;
    return true;
  });

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositingGoal || !depositInput) return;
    const val = parseFloat(depositInput);
    if (isNaN(val) || val <= 0) return;

    const prevAmount = depositingGoal.currentAmount;
    const prevPct = depositingGoal.targetCost > 0 ? (prevAmount / depositingGoal.targetCost) * 100 : 0;
    const newAmount = prevAmount + val;
    const newPct = depositingGoal.targetCost > 0 ? (newAmount / depositingGoal.targetCost) * 100 : 0;

    onDepositToGoal?.(depositingGoal.id, val);

    if (newPct >= 100 && prevPct < 100) {
      triggerMilestoneCelebration(depositingGoal.title, 100, Math.min(newAmount, depositingGoal.targetCost), depositingGoal.targetCost);
    } else if (newPct >= 75 && prevPct < 75) {
      triggerMilestoneCelebration(depositingGoal.title, 75, newAmount, depositingGoal.targetCost);
    } else if (newPct >= 50 && prevPct < 50) {
      triggerMilestoneCelebration(depositingGoal.title, 50, newAmount, depositingGoal.targetCost);
    } else {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    }

    setDepositInput('');
    setDepositingGoal(null);
  };

  const handleApplyCoverImage = (imageUrl: string) => {
    if (editingGoalForImage && onUpdateGoal) {
      onUpdateGoal({
        ...editingGoalForImage,
        coverImage: imageUrl
      });
      setEditingGoalForImage(null);
    }
    setIsCoverPickerOpen(false);
    setUploadedPreview(null);
    setCustomUrlInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setUploadedPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. TOP HEADER BANNER WITH MASCOT & CONCEPT SUMMARY */}
      <div className="relative overflow-hidden bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-700 rounded-3xl p-6 sm:p-7 text-white shadow-xl space-y-4">
        <div className="absolute -right-8 -bottom-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0">
              <MascotAvatar childAge={childAge} size="xl" className="drop-shadow-lg" />
              <div className="absolute -bottom-1 -right-1 bg-amber-400 text-amber-950 font-black text-[9px] uppercase px-1.5 py-0.5 rounded-md shadow-xs border border-amber-200">
                {mascotName} 🐢
              </div>
            </div>

            <div className="space-y-1.5 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-2xs">
                  {mascotName}'s Patience Shell & Want Card Hub
                </span>
                <span className="bg-white/20 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full backdrop-blur-xs border border-white/20">
                  45% Savings Allocation
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white">
                🐚 Patience Shell & Want Cards
              </h1>

              <p className="text-xs sm:text-sm text-rose-100 font-medium leading-relaxed italic">
                "Money for medium and long-term wants is kept here and tracked using your official Want Cards once we figure out the arithmetic together!"
              </p>

              <button
                type="button"
                onClick={() => speakAjapaWisdom(`Welcome! In your Patience Shell, we save for medium and long term wants like The Explorer Camera and Speed Bicycle using official Want Cards. Monies can also be moved to the bank for safe keeping and interest!`)}
                className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-amber-950 px-3.5 py-1.5 rounded-xl text-xs font-black shadow-xs transition-all active:scale-95 cursor-pointer mt-1"
              >
                <Volume2 className="w-4 h-4" />
                <span>Hear {mascotName}'s Shell Philosophy</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/25 text-center">
              <p className="text-[10px] text-amber-200 uppercase font-black tracking-wider">Unassigned Shell Funds</p>
              <p className="text-xl font-black text-white">{currency}{shellBalance.toFixed(2)}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsWizardOpen(true)}
              className="flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-2xl font-black text-xs shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Create Want Card</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. THE CONCEPT BREAKDOWN: SAVINGS JAR VS PATIENCE SHELL VS BANK VAULT */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-rose-600" />
          <h2 className="text-sm sm:text-base font-black text-slate-900">
            How the Savings Allocation Works in MoneeWise
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Box 1: Short-Term Savings Jar */}
          <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl">🏺</span>
              <span className="text-[10px] font-black uppercase bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
                Short-Term Wants
              </span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">
              1. The Savings Jar (Quick Goals)
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Where monies are placed for items that are not too pricey and can be purchased in the short term (1–4 weeks).
            </p>
          </div>

          {/* Box 2: Dual-Slot Tortoise Bank & Want Card */}
          <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl">🐢</span>
              <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full border border-emerald-300">
                Dual-Slot Tortoise Bank
              </span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm flex items-center gap-1.5">
              <span>2. The Patience Shell Bank</span>
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Features <strong>2 distinct coin slots</strong> on top: 🍃 <strong>Medium Term</strong> (1–6 months, e.g. Lego Set) & 🏔️ <strong>Long Term</strong> (6–12+ months, e.g. Bike), with Want Cards stored in the front drawer.
            </p>
          </div>

          {/* Box 3: Bank Safe-Keeping & Interest Extension */}
          <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl">🏦</span>
              <span className="text-[10px] font-black uppercase bg-blue-200 text-blue-900 px-2 py-0.5 rounded-full">
                Bank Extension (+4% APY)
              </span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">
              3. Bank Safe-Keeping & Interest
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Money is periodically taken out of the physical shell and placed in the bank for safe keeping and compound interest growth!
            </p>
          </div>

        </div>
      </div>

      {/* 3. PARALLEL SAVINGS COMMITMENT SUMMARY BAR */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-3xl shadow-md space-y-3 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="font-black text-sm text-white">Parallel Goals Active Tracking</h3>
            <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full">
              {activeParallelGoals.length} Parallel Goals
            </span>
          </div>

          <p className="text-xs text-slate-300 font-medium">
            Combined Monthly Commitment: <strong className="text-amber-300">{currency}{totalMonthlyCommitment.toFixed(2)} / month</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-white/10 p-2.5 rounded-2xl border border-white/10">
            <p className="text-[10px] text-slate-400 uppercase font-black">Total Target</p>
            <p className="text-base sm:text-lg font-black text-white">{currency}{totalGoalCost.toFixed(2)}</p>
          </div>

          <div className="bg-white/10 p-2.5 rounded-2xl border border-white/10">
            <p className="text-[10px] text-slate-400 uppercase font-black">Total Saved</p>
            <p className="text-base sm:text-lg font-black text-emerald-400">{currency}{totalGoalSaved.toFixed(2)}</p>
          </div>

          <div className="bg-white/10 p-2.5 rounded-2xl border border-white/10">
            <p className="text-[10px] text-slate-400 uppercase font-black">🐚 Physical Shell</p>
            <p className="text-base sm:text-lg font-black text-amber-400">{currency}{totalShellCash.toFixed(2)}</p>
          </div>

          <div className="bg-white/10 p-2.5 rounded-2xl border border-white/10">
            <p className="text-[10px] text-slate-400 uppercase font-black">🏦 In Bank (Interest)</p>
            <p className="text-base sm:text-lg font-black text-sky-400">{currency}{totalBankSaved.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* 4. MAIN INTERACTIVE TABS & CONTROLS */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        
        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl font-bold text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('cards')}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'cards' ? 'bg-white text-rose-700 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>🎴 Want Cards ({goals.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('shell-plates')}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'shell-plates' ? 'bg-white text-emerald-800 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>🐢 Tortoise Bank & Shell</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bank-vault')}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'bank-vault' ? 'bg-white text-blue-700 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>🏦 Bank Safe-Keeping Hub</span>
          </button>
        </div>

        {/* Filter Chips (if in Want Cards tab) */}
        {activeTab === 'cards' && (
          <div className="flex flex-wrap items-center gap-1 text-[11px] font-bold">
            {[
              { id: 'all', label: `All (${goals.length})` },
              { id: 'medium-term', label: 'Medium Term' },
              { id: 'long-term', label: 'Long Term' },
              { id: 'short-term', label: 'Short Term' },
              { id: 'completed', label: 'Done' }
            ].map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterMode(f.id as any)}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  filterMode === f.id
                    ? 'bg-slate-900 text-white shadow-2xs font-black'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 5. TAB VIEW 1: AUTHENTIC WANT CARDS GALLERY */}
      {activeTab === 'cards' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGoals.map((goal) => (
              <PatienceCard
                key={goal.id}
                goal={goal}
                childProfile={childProfile}
                childAge={childAge}
                currency={currency}
                onDeposit={() => {}}
                onOpenDepositModal={(g) => {
                  setDepositingGoal(g);
                  setDepositInput('10');
                }}
                onOpenBankTransferModal={(g) => setBankModalGoal(g)}
                onOpenImagePicker={(g) => {
                  setEditingGoalForImage(g);
                  setIsCoverPickerOpen(true);
                }}
                onDeleteGoal={onDeleteGoal}
                onCelebrateMilestone={triggerMilestoneCelebration}
              />
            ))}
          </div>

          {filteredGoals.length === 0 && (
            <div className="p-10 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200 space-y-4">
              <div className="text-4xl">🎴</div>
              <h3 className="font-extrabold text-slate-800 text-base">No Want Cards in this View</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Create a new Want Card with {mascotName}'s 6-step guided arithmetic arithmetic helper!
              </p>
              <button
                type="button"
                onClick={() => setIsWizardOpen(true)}
                className="bg-rose-600 hover:bg-rose-700 text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-md"
              >
                + Create New Want Card
              </button>
            </div>
          )}
        </div>
      )}

      {/* 6. TAB VIEW 2: DUAL-SLOT TORTOISE BANK SHOWCASE & 52-PLATE SHELL */}
      {activeTab === 'shell-plates' && (
        <div className="space-y-6">
          {/* Hero Dual-Slot Tortoise Bank Display */}
          <div className="bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-emerald-700/50 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Interactive Tortoise Bank Graphic with 2 slots */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
                <div className="relative p-2 bg-emerald-950/60 rounded-3xl border border-emerald-500/30 shadow-inner w-full max-w-[360px] flex items-center justify-center">
                  <TortoiseBankSVG
                    size={320}
                    mediumTermAmount={mediumTermSaved}
                    longTermAmount={longTermSaved}
                    onSlotClick={(slot) => {
                      if (slot === 'medium') {
                        setActiveTab('cards');
                        setFilterMode('medium-term');
                      } else {
                        setActiveTab('cards');
                        setFilterMode('long-term');
                      }
                    }}
                    currency={currency}
                    showCoinAnimation={true}
                  />
                </div>
                <p className="text-[11px] text-emerald-200/80 font-medium mt-2">
                  👆 Click on <strong>Slot 1 (Medium Term)</strong> or <strong>Slot 2 (Long Term)</strong> to filter Want Cards!
                </p>
              </div>

              {/* Right Column: Dual-Slot Breakdown & Actions */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-black uppercase tracking-wider mb-1">
                    <span>🐢 45% Save Allocation • The Official Patience Shell</span>
                    <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black">
                      Premium Hardware Edition
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    Dual-Slot Patience Shell Bank (Medium & Long-Term Savings)
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed mt-1">
                    The <strong>45% Savings Allocation</strong> powers both the digital Savings Jar and this tactile Patience Shell. While all families use the 45% savings engine, this deluxe dual-slot physical Tortoise Bank is a premium upgrade item that provides dual-chamber separation (Slot 1 Medium-Term & Slot 2 Long-Term) and a physical drawer for Want Cards.
                  </p>
                </div>

                {/* The 2 Slots Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Slot 1 Box */}
                  <div 
                    onClick={() => {
                      setActiveTab('cards');
                      setFilterMode('medium-term');
                    }}
                    className="bg-emerald-800/40 hover:bg-emerald-800/60 border-2 border-lime-400/50 hover:border-lime-400 p-4 rounded-2xl cursor-pointer transition-all active:scale-98 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">🍃</span>
                        <span className="text-[11px] font-black text-lime-300 uppercase">Slot 1: Medium Term</span>
                      </div>
                      <span className="text-[9px] bg-lime-400 text-lime-950 font-black px-1.5 py-0.5 rounded-sm">1–6 Mo</span>
                    </div>
                    <p className="text-lg font-black text-white mt-1.5">{currency}{mediumTermSaved.toFixed(2)}</p>
                    <p className="text-[10px] text-lime-200/80">Target: {currency}{mediumTermTarget.toFixed(2)} ({mediumTermGoals.length} Goals)</p>
                    <div className="mt-2 pt-2 border-t border-emerald-700/50 flex items-center justify-between text-[10px] text-lime-300 font-bold">
                      <span>e.g. Lego Sets, Camera</span>
                      <span>View Cards &rarr;</span>
                    </div>
                  </div>

                  {/* Slot 2 Box */}
                  <div 
                    onClick={() => {
                      setActiveTab('cards');
                      setFilterMode('long-term');
                    }}
                    className="bg-emerald-800/40 hover:bg-emerald-800/60 border-2 border-sky-400/50 hover:border-sky-400 p-4 rounded-2xl cursor-pointer transition-all active:scale-98 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">🏔️</span>
                        <span className="text-[11px] font-black text-sky-300 uppercase">Slot 2: Long Term</span>
                      </div>
                      <span className="text-[9px] bg-sky-400 text-sky-950 font-black px-1.5 py-0.5 rounded-sm">6–12+ Mo</span>
                    </div>
                    <p className="text-lg font-black text-white mt-1.5">{currency}{longTermSaved.toFixed(2)}</p>
                    <p className="text-[10px] text-sky-200/80">Target: {currency}{longTermTarget.toFixed(2)} ({longTermGoals.length} Goals)</p>
                    <div className="mt-2 pt-2 border-t border-emerald-700/50 flex items-center justify-between text-[10px] text-sky-300 font-bold">
                      <span>e.g. Speed Bike, STEM Kit</span>
                      <span>View Cards &rarr;</span>
                    </div>
                  </div>

                </div>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsWizardOpen(true)}
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Create Want Card & Store in Drawer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('bank-vault')}
                    className="bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>External Bank Account & +4.25% APY 🏦</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('cards')}
                    className="bg-white/15 hover:bg-white/25 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/30 transition-all cursor-pointer"
                  >
                    <span>Open Want Cards Gallery ({goals.length})</span>
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* Sinking Fund & 52-Plate Tortoise Shell Visualizer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <span>🏺 Savva's Patience Jar</span>
                </h3>
                <Jar3DCard
                  jar={savvaJarObj}
                  totalAllJars={shellBalance}
                  onDeposit={() => {}}
                  compact={false}
                />
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-center flex flex-col items-center justify-between">
              <div className="w-full text-left">
                <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <span>🐢 52-Segment Tortoise Shell Visual</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 bg-rose-100 text-rose-700 rounded-full">
                    {coloredPlatesCount}/52 Segment Plates Colored
                  </span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Every plate lights up as funds are deposited into your Want Cards!</p>
              </div>

              {/* SVG Shell */}
              <div className="relative my-2 w-full max-w-[300px] aspect-3/4 flex items-center justify-center p-2 bg-amber-50/50 rounded-3xl border border-amber-200/60 shadow-inner">
                <svg viewBox="0 0 200 260" className="w-full h-full drop-shadow-md">
                  <ellipse cx="100" cy="130" rx="85" ry="110" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
                  
                  {Array.from({ length: 52 }).map((_, i) => {
                    const row = Math.floor(i / 8);
                    const angle = (i / 52) * Math.PI * 2;
                    const r = 25 + (row * 12);
                    const cx = 100 + Math.cos(angle) * r;
                    const cy = 130 + Math.sin(angle) * (r * 1.2);
                    const isColored = i < coloredPlatesCount;

                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r="8"
                        fill={isColored ? '#D6001C' : '#ffffff'}
                        stroke="#92400e"
                        strokeWidth="1.5"
                        className="transition-all duration-300 hover:scale-125 cursor-pointer"
                        title={`Plate #${i + 1}: ${isColored ? 'Colored' : 'Empty'}`}
                      />
                    );
                  })}

                  <circle cx="100" cy="130" r="22" fill="#92400e" stroke="#fef3c7" strokeWidth="2" />
                  <text x="100" y="135" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">🐢</text>
                </svg>
              </div>

              {/* Thermometer */}
              <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                  <span>Total Goal Completion Progress</span>
                  <span className="text-rose-600 font-black">{Math.min(100, Math.round(overallProgressRatio * 100))}% Saved</span>
                </div>
                <div className="relative w-full bg-slate-200 h-4 rounded-full overflow-hidden p-0.5 border border-slate-300">
                  <div 
                    className="bg-gradient-to-r from-rose-600 via-amber-500 to-emerald-500 h-full rounded-full transition-all duration-700"
                    style={{ width: `${Math.min(100, overallProgressRatio * 100)}%` }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 7. TAB VIEW 3: SIMULATED EXTERNAL BANK ACCOUNT & APY VAULT */}
      {activeTab === 'bank-vault' && (
        <SimulatedBankAccountView
          goals={goals}
          childProfile={childProfile}
          childAge={childAge}
          currency={currency}
          shellCashBalance={totalShellCash}
          onTransferGoalToBank={(goalId, newBank, newShell) => {
            if (onTransferGoalToBank) {
              onTransferGoalToBank(goalId, newBank, newShell);
            } else if (onUpdateGoal) {
              const g = goals.find(x => x.id === goalId);
              if (g) {
                onUpdateGoal({
                  ...g,
                  inBankAmount: newBank,
                  inShellCashAmount: newShell,
                  currentAmount: newBank + newShell
                });
              }
            }
          }}
          onUpdateGoal={onUpdateGoal}
        />
      )}

      {/* WIZARD MODAL FOR CREATING WANT CARDS */}
      <PatienceCardWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onSavePatienceCard={onAddGoal}
        childProfile={childProfile}
        shellBalance={safeShellBalance}
        currency={currency}
      />

      {/* BANK SAFE KEEPING MODAL */}
      <BankSafeKeepingModal
        goal={bankModalGoal}
        isOpen={!!bankModalGoal}
        onClose={() => setBankModalGoal(null)}
        onUpdateGoalAmounts={(goalId, newBank, newShell) => {
          if (onTransferGoalToBank) {
            onTransferGoalToBank(goalId, newBank, newShell);
          } else if (onUpdateGoal) {
            const g = safeGoals.find(x => x.id === goalId);
            if (g) {
              onUpdateGoal({
                ...g,
                inBankAmount: newBank,
                inShellCashAmount: newShell,
                currentAmount: newBank + newShell
              });
            }
          }
        }}
        childProfile={childProfile}
        currency={currency}
      />

      {/* DEPOSIT MODAL */}
      {depositingGoal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-amber-300 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Deposit to Want Card</h3>
                  <p className="text-xs text-slate-500">{depositingGoal.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDepositingGoal(null)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Transfer coins from your unassigned Savings Shell ({currency}{shellBalance.toFixed(2)}) to reduce the outstanding balance on this Want Card!
            </p>

            <form onSubmit={handleDepositSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deposit Amount ({currency})</label>
                <input
                  type="number"
                  step="1.00"
                  min="1.00"
                  max={shellBalance}
                  value={depositInput}
                  onChange={(e) => setDepositInput(e.target.value)}
                  className="w-full text-lg p-3 bg-slate-50 border-2 rounded-xl font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex gap-2">
                {[10, 25, 50, Math.min(100, shellBalance)].map((amt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setDepositInput(amt.toString())}
                    className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-black text-slate-700 cursor-pointer"
                  >
                    {currency}{amt}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-black text-xs py-3.5 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Confirm Deposit to Want Card 🐚
              </button>
            </form>
          </div>
        </div>
      )}

      {/* COVER IMAGE PICKER MODAL */}
      {isCoverPickerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-rose-600" />
                  <span>Choose Want Card Photo</span>
                </h3>
                <p className="text-xs text-slate-500">Pick a preset photo, upload from device, or paste a link</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCoverPickerOpen(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* TAB SELECTOR */}
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPickerTab('presets')}
                className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                  pickerTab === 'presets' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Preset Gallery</span>
              </button>

              <button
                type="button"
                onClick={() => setPickerTab('upload')}
                className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                  pickerTab === 'upload' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Photo</span>
              </button>

              <button
                type="button"
                onClick={() => setPickerTab('url')}
                className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                  pickerTab === 'url' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                <span>Paste Link</span>
              </button>
            </div>

            {/* PRESETS */}
            {pickerTab === 'presets' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_GOAL_IMAGES.map((cat, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedCategoryIndex(idx)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedCategoryIndex === idx
                          ? 'bg-slate-900 text-amber-300 shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat.category}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-72 overflow-y-auto p-1">
                  {(PRESET_GOAL_IMAGES[selectedCategoryIndex]?.items || []).map((item, i) => (
                    <div
                      key={i}
                      onClick={() => handleApplyCoverImage(item.url)}
                      className="group relative rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-rose-500 cursor-pointer h-28 bg-slate-950 transition-all hover:scale-102 hover:shadow-md"
                    >
                      <img 
                        src={item.url} 
                        alt={item.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                      <div className="absolute bottom-1 left-2 right-2">
                        <p className="text-[10px] font-black text-white drop-shadow-md truncate">{item.name}</p>
                      </div>
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-rose-600 text-white p-1 rounded-full shadow-md">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* UPLOAD */}
            {pickerTab === 'upload' && (
              <div className="space-y-4 py-2">
                <div className="border-2 border-dashed border-slate-300 hover:border-rose-500 rounded-3xl p-6 text-center space-y-3 bg-slate-50/80 transition-colors">
                  <Upload className="w-8 h-8 text-rose-500 mx-auto" />
                  <div>
                    <p className="font-extrabold text-slate-800 text-sm">Upload Photo from Your Device</p>
                    <p className="text-xs text-slate-500">JPG, PNG, WEBP, or GIF</p>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-extrabold file:bg-rose-100 file:text-rose-700 hover:file:bg-rose-200 cursor-pointer"
                  />
                </div>

                {uploadedPreview && (
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold text-slate-800">Preview:</p>
                    <div className="h-40 w-full relative rounded-2xl overflow-hidden border-2 border-rose-400 bg-slate-950">
                      <img src={uploadedPreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleApplyCoverImage(uploadedPreview)}
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-xs transition-all"
                    >
                      Use Uploaded Photo ✨
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* URL */}
            {pickerTab === 'url' && (
              <div className="space-y-4 py-2">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">Image URL</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={customUrlInput}
                    onChange={(e) => setCustomUrlInput(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border rounded-xl focus:outline-none focus:border-rose-500 font-medium"
                  />
                </div>

                <button
                  type="button"
                  disabled={!customUrlInput.trim()}
                  onClick={() => handleApplyCoverImage(customUrlInput.trim())}
                  className="w-full bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-extrabold text-xs py-3 rounded-xl shadow-xs transition-all"
                >
                  Apply Image Link 🔗
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* MILESTONE CELEBRATION MODAL */}
      {celebratingMilestone && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-amber-300 text-center relative overflow-hidden space-y-4">
            
            <button
              type="button"
              onClick={() => setCelebratingMilestone(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-2 flex flex-col items-center gap-2">
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-lg border-2 ${
                celebratingMilestone.milestone === 100
                  ? 'bg-gradient-to-tr from-amber-400 to-emerald-400 text-slate-950 border-amber-200 animate-bounce'
                  : celebratingMilestone.milestone === 75
                  ? 'bg-gradient-to-tr from-purple-500 to-rose-400 text-white border-purple-200'
                  : 'bg-gradient-to-tr from-blue-500 to-cyan-400 text-white border-blue-200'
              }`}>
                {celebratingMilestone.milestone === 100 ? (
                  <Trophy className="w-8 h-8 drop-shadow-md" />
                ) : celebratingMilestone.milestone === 75 ? (
                  <Flame className="w-8 h-8 drop-shadow-md" />
                ) : (
                  <Target className="w-8 h-8 drop-shadow-md" />
                )}
              </div>

              <span className="text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-xs tracking-wider bg-amber-100 text-amber-900 border border-amber-300">
                {celebratingMilestone.milestone === 100
                  ? '🏆 100% GOAL ACHIEVED!'
                  : celebratingMilestone.milestone === 75
                  ? '⚡ 75% HOME STRETCH MILESTONE!'
                  : '🎯 50% HALFWAY SAVINGS HERO!'}
              </span>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {celebratingMilestone.goalTitle}
              </h3>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                <span>Savings Progress</span>
                <span className="font-extrabold text-rose-600">
                  {currency}{celebratingMilestone.savedAmount.toFixed(2)} / {currency}{celebratingMilestone.targetCost.toFixed(2)} ({celebratingMilestone.milestone}%)
                </span>
              </div>
              <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5 border border-slate-300">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                  style={{ width: `${celebratingMilestone.milestone}%` }}
                />
              </div>
            </div>

            <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 flex items-start gap-3 text-left">
              <MascotAvatar childAge={childAge} size="md" className="shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-[10px] font-black uppercase text-amber-900">{mascotName}'s Cheer</p>
                <p className="text-xs text-amber-950 font-medium italic leading-relaxed">
                  "{celebratingMilestone.mascotQuote}"
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCelebratingMilestone(null)}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-black text-xs py-3 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              Keep Saving in Patience Shell! 🐚
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
