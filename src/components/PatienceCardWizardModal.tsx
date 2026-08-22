import React, { useState } from 'react';
import { GoalItem, ChildProfile } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { PRESET_GOAL_IMAGES } from './SavingsShell';
import { 
  X, 
  Sparkles, 
  Target, 
  Calendar, 
  Coins, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  Volume2, 
  Building2, 
  Image as ImageIcon,
  Flame,
  Star,
  Zap,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PatienceCardWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSavePatienceCard: (card: GoalItem) => void;
  childProfile?: ChildProfile;
  shellBalance: number;
  currency?: string;
  onOpenImagePicker?: (currentImage: string, onSelect: (url: string) => void) => void;
}

export const PatienceCardWizardModal: React.FC<PatienceCardWizardModalProps> = ({
  isOpen,
  onClose,
  onSavePatienceCard,
  childProfile,
  shellBalance,
  currency = '$'
}) => {
  const childAge = childProfile?.age || 10;
  const mascotName = getMascotName(childAge);

  // Wizard Steps (1 to 6)
  const [step, setStep] = useState<number>(1);

  // Step 1: Item Desired & Cover Photo
  const [title, setTitle] = useState('The Explorer Camera');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80');
  const [notes, setNotes] = useState('For capturing memories, wildlife photos, and family hikes!');

  // Step 2: Cost of the item
  const [targetCost, setTargetCost] = useState<number>(600);

  // Step 3: Need or Want
  const [isNeedOrWant, setIsNeedOrWant] = useState<'Need' | 'Want'>('Want');

  // Step 4: Term Classification (Short vs Medium vs Long Term)
  const [termType, setTermType] = useState<'short-term' | 'medium-term' | 'long-term'>('medium-term');
  const [canBuyImmediately, setCanBuyImmediately] = useState<boolean>(false);

  // Step 5: Arithmetic Calculation (Months & Monthly deposit)
  const [savingMonths, setSavingMonths] = useState<number>(6);
  const [initialDeposit, setInitialDeposit] = useState<number>(Math.min(50, Math.floor(shellBalance * 0.5)));

  // Preset Image Picker mini state
  const [isChoosingPresetPhoto, setIsChoosingPresetPhoto] = useState(false);

  if (!isOpen) return null;

  // Mascot Arithmetic calculations
  const remainingCostAfterInitial = Math.max(0, targetCost - initialDeposit);
  const calculatedMonthly = savingMonths > 0 ? Math.ceil(remainingCostAfterInitial / savingMonths) : remainingCostAfterInitial;
  const calculatedWeekly = Math.ceil(calculatedMonthly / 4);

  // Calculate Expected Purchase Date based on current date + months
  const now = new Date();
  const targetDateObj = new Date(now.getFullYear(), now.getMonth() + savingMonths, now.getDate());
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const daySuffix = (d: number) => {
    if (d > 3 && d < 21) return 'th';
    switch (d % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };
  const expectedDateString = `${monthNames[targetDateObj.getMonth()]} ${targetDateObj.getDate()}${daySuffix(targetDateObj.getDate())}`;

  // Milestone Label
  const milestoneLabel = termType === 'long-term'
    ? 'MILESTONE 3 (Long Term)'
    : termType === 'medium-term'
    ? 'MILESTONE 2 (Medium Term)'
    : 'MILESTONE 1 (Short Term)';

  // Mascot Speech helpers
  const handleHearStepWisdom = () => {
    if (step === 1) {
      speakAjapaWisdom(`Welcome! I am ${mascotName}. Name the dream item you want to save for and pick a photo to inspire your patience!`);
    } else if (step === 2) {
      speakAjapaWisdom(`How much does ${title} cost in total? Enter the exact price so we can calculate your savings path!`);
    } else if (step === 3) {
      speakAjapaWisdom(`Is this a Need or a Want? Needs keep us safe, healthy, and learning. Wants are fun extras that make life delightful!`);
    } else if (step === 4) {
      speakAjapaWisdom(`Because this costs ${currency}${targetCost}, let's decide if it belongs in the Short-Term Savings Jar or the Medium to Long-Term Patience Shell.`);
    } else if (step === 5) {
      speakAjapaWisdom(`Here is the math! If you save ${currency}${calculatedMonthly} every month for ${savingMonths} months, you will reach ${currency}${targetCost} by ${expectedDateString}!`);
    } else if (step === 6) {
      speakAjapaWisdom(`You are ready to mint your official Patience Card! Commit to saving ${currency}${calculatedMonthly} per month until ${expectedDateString}!`);
    }
  };

  const handleFinishAndMintCard = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#D6001C', '#38bdf8', '#f59e0b', '#10b981', '#a855f7']
    });

    const newGoal: GoalItem = {
      id: `patience-card-${Date.now()}`,
      title: title.trim() || 'My Dream Item',
      targetCost: targetCost,
      currentAmount: initialDeposit,
      category: termType === 'long-term' ? 'long-term' : termType === 'short-term' ? 'short-term' : 'mid-term',
      termType: termType,
      milestoneLabel: milestoneLabel,
      isNeedOrWant: isNeedOrWant,
      monthlyDepositRequired: calculatedMonthly,
      weeklyDepositRequired: calculatedWeekly,
      expectedPurchaseDate: expectedDateString,
      savingMonthsCount: savingMonths,
      inBankAmount: 0,
      inShellCashAmount: initialDeposit,
      decisionText: `To save ${currency}${calculatedMonthly} every month and purchase ${title} on ${expectedDateString}`,
      icon: isNeedOrWant === 'Need' ? 'Tool' : 'Sparkles',
      completed: false,
      notes: notes,
      coverImage: coverImage,
      priorityParallel: 'parallel'
    };

    onSavePatienceCard(newGoal);
    speakAjapaWisdom(`Congratulations! Your official Want Card for ${title} is created! Keep depositing into your Patience Shell!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border-4 border-amber-300 relative space-y-5 my-6 animate-in fade-in zoom-in duration-200">
        
        {/* TOP WIZARD HEADER */}
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <MascotAvatar childAge={childAge} size="lg" className="shrink-0 drop-shadow-md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 text-amber-950 font-black text-[10px] uppercase px-2 py-0.5 rounded-full border border-amber-300">
                  {mascotName}'s Arithmetic & Decision Guide
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Step {step} of 6
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                Patience Shell & Want Card Wizard
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP PROGRESS TRACKER PILLS */}
        <div className="grid grid-cols-6 gap-1 sm:gap-2 text-center text-[10px] font-black">
          {[
            '1. Item Desired',
            '2. Cost',
            '3. Need/Want',
            '4. Term Choice',
            '5. Math Calc',
            '6. Decision'
          ].map((label, idx) => {
            const stepNum = idx + 1;
            const isDone = stepNum < step;
            const isCurrent = stepNum === step;
            return (
              <div
                key={idx}
                className={`py-1.5 px-1 rounded-xl transition-all ${
                  isDone 
                    ? 'bg-emerald-500 text-white font-black' 
                    : isCurrent 
                    ? 'bg-amber-400 text-amber-950 shadow-xs ring-2 ring-amber-300' 
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{stepNum}</span>
              </div>
            );
          })}
        </div>

        {/* MASCOT DIALOGUE / WISDOM BOX */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🐢</span>
            <p className="text-xs font-bold text-amber-950 leading-relaxed">
              {step === 1 && `"${mascotName} says: Every great savings journey starts with a clear dream. What item do you desire?"`}
              {step === 2 && `"${mascotName} says: Knowing the full cost lets our Patience Shell calculate exactly how many coins you need!"`}
              {step === 3 && `"${mascotName} says: Let's check if this is an essential Need or an exciting Want. Both are great, but Wants teach patience!"`}
              {step === 4 && `"${mascotName} says: Can we buy it right now, or should it go into the Medium/Long-Term Patience Shell?"`}
              {step === 5 && `"${mascotName} says: Here is the arithmetic! I have calculated your monthly contribution!"`}
              {step === 6 && `"${mascotName} says: Review your official Want Card and confirm your decision to begin saving!"`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleHearStepWisdom}
            className="bg-amber-400 hover:bg-amber-300 text-amber-950 p-2 rounded-xl text-xs font-black shrink-0 transition-transform active:scale-95 cursor-pointer shadow-2xs"
            title="Hear Mascot Speech"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* STEP CONTENT BODY */}
        <div className="min-h-[260px] py-1">
          
          {/* STEP 1: ITEM DESIRED */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-800 mb-1">
                  1. Item Desired (Title / Name)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. The Explorer Camera, Speed Bicycle, Drone"
                  className="w-full text-sm font-bold p-3 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-amber-400 text-slate-900"
                />
              </div>

              {/* Cover Photo Selection Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold text-slate-800">
                    Cover Photo for your Want Card
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsChoosingPresetPhoto(!isChoosingPresetPhoto)}
                    className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{isChoosingPresetPhoto ? 'Hide Gallery' : 'Pick from Gallery'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <div className="w-24 h-20 rounded-xl overflow-hidden border-2 border-slate-300 shrink-0 bg-slate-950 relative">
                    <img src={coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-slate-800">{title || 'Item Name'}</p>
                    <p className="text-slate-500 text-[11px]">This photo will be printed directly onto your physical-style Want Card!</p>
                  </div>
                </div>

                {/* Preset Mini Grid */}
                {isChoosingPresetPhoto && (
                  <div className="grid grid-cols-4 gap-2 bg-slate-100 p-3 rounded-2xl border max-h-48 overflow-y-auto">
                    {PRESET_GOAL_IMAGES.flatMap(cat => cat?.items || []).map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setCoverImage(item.url);
                          setIsChoosingPresetPhoto(false);
                        }}
                        className="relative rounded-xl overflow-hidden h-16 border-2 border-slate-200 hover:border-amber-500 cursor-pointer group"
                      >
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-transparent" />
                        <span className="absolute bottom-0.5 left-1 text-[9px] font-black text-white truncate drop-shadow-md">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-800 mb-1">
                  Why do you want this item? (Notes)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. For nature photography and science field guides"
                  className="w-full text-xs p-2.5 bg-slate-50 border rounded-xl focus:outline-none focus:border-amber-400 text-slate-800"
                />
              </div>
            </div>
          )}

          {/* STEP 2: COST OF THE ITEM */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-800 mb-1">
                  2. Total Cost of the Item ({currency} or Coins)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={targetCost}
                    onChange={(e) => setTargetCost(Math.max(1, parseFloat(e.target.value) || 0))}
                    className="w-full text-xl font-black p-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-amber-400 text-blue-700"
                  />
                  <div className="absolute right-3 top-3 bg-amber-100 text-amber-900 font-black text-xs px-2.5 py-1 rounded-xl">
                    {targetCost} Coins
                  </div>
                </div>
              </div>

              {/* Quick cost presets */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-slate-500">Quick Cost Presets:</span>
                <div className="flex flex-wrap gap-2">
                  {[25, 50, 100, 200, 350, 600, 1000].map(cost => (
                    <button
                      key={cost}
                      type="button"
                      onClick={() => setTargetCost(cost)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        targetCost === cost
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {currency}{cost}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-200 flex items-center justify-between text-xs font-bold text-blue-950">
                <span>Available Savings Shell Balance:</span>
                <span className="font-black text-blue-800">{currency}{shellBalance.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* STEP 3: IS IT A NEED OR A WANT? */}
          {step === 3 && (
            <div className="space-y-4">
              <label className="block text-xs font-extrabold text-slate-800">
                3. Is this item a NEED or a WANT?
              </label>

              <div className="grid grid-cols-2 gap-4">
                {/* Want Card Option */}
                <div
                  onClick={() => setIsNeedOrWant('Want')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                    isNeedOrWant === 'Want'
                      ? 'border-amber-500 bg-amber-50/80 shadow-md ring-2 ring-amber-300'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🛍️</span>
                    {isNeedOrWant === 'Want' && <Check className="w-5 h-5 text-amber-600" />}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-sm">It is a WANT</h3>
                    <p className="text-[11px] text-slate-600 leading-tight mt-1">
                      Something fun, exciting, or delightful that isn't strictly needed for survival or school. Perfect for the Patience Shell!
                    </p>
                  </div>
                  <span className="text-[10px] font-black text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full w-fit">
                    Patience Shell Target
                  </span>
                </div>

                {/* Need Card Option */}
                <div
                  onClick={() => setIsNeedOrWant('Need')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                    isNeedOrWant === 'Need'
                      ? 'border-blue-500 bg-blue-50/80 shadow-md ring-2 ring-blue-300'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🛠️</span>
                    {isNeedOrWant === 'Need' && <Check className="w-5 h-5 text-blue-600" />}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-sm">It is a NEED</h3>
                    <p className="text-[11px] text-slate-600 leading-tight mt-1">
                      An essential item required for health, safety, school, or daily chores (e.g. winter boots, school dictionary, helmet).
                    </p>
                  </div>
                  <span className="text-[10px] font-black text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full w-fit">
                    Essential Priority
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: CAN IT BE PURCHASED IMMEDIATELY OR MEDIUM/LONG TERM? */}
          {step === 4 && (
            <div className="space-y-4">
              <label className="block text-xs font-extrabold text-slate-800">
                4. Where does this item belong based on its cost and timeline?
              </label>

              <div className="space-y-2.5">
                {/* Milestone 1: Short Term (Savings Jar) */}
                <div
                  onClick={() => {
                    setTermType('short-term');
                    setSavingMonths(1);
                  }}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    termType === 'short-term'
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-300'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm shrink-0">
                    1
                  </div>
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-900">MILESTONE 1 (Short Term & Everyday)</h3>
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                        🏺 Savings Jar (1-4 Weeks)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Not too pricey, and there is enough money to buy immediately or within a couple of weeks from your everyday Savings Jar!
                    </p>
                  </div>
                </div>

                {/* Milestone 2: Medium Term (Patience Shell) */}
                <div
                  onClick={() => {
                    setTermType('medium-term');
                    setSavingMonths(6);
                  }}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    termType === 'medium-term'
                      ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black text-sm shrink-0">
                    2
                  </div>
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-900">MILESTONE 2 (Medium Term Want)</h3>
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                        🐚 Patience Shell (1-6 Months)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Requires multi-month patience (e.g. Explorer Camera, Bicycle). Kept and tracked in the Patience Shell and Want Card!
                    </p>
                  </div>
                </div>

                {/* Milestone 3: Long Term (Patience Shell + Bank Safe-Keeping) */}
                <div
                  onClick={() => {
                    setTermType('long-term');
                    setSavingMonths(12);
                  }}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    termType === 'long-term'
                      ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-300'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-black text-sm shrink-0">
                    3
                  </div>
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-900">MILESTONE 3 (Long Term Big Goal)</h3>
                      <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full">
                        🏦 Patience Shell + Bank (6+ Months / 1+ Year)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Major dreams (e.g. Laptop, STEM kit). Money is periodically transferred to the Bank for safe-keeping & compound interest!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: AJAPA/AJAPSI ARITHMETIC CALCULATION */}
          {step === 5 && (
            <div className="space-y-4">
              <label className="block text-xs font-extrabold text-slate-800">
                5. How much will need to be saved every month?
              </label>

              {/* Slider for Saving Months */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Saving Time Horizon:</span>
                  <span className="text-blue-700 font-black text-sm">{savingMonths} Months</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="24"
                  value={savingMonths}
                  onChange={(e) => setSavingMonths(parseInt(e.target.value) || 1)}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>1 Month</span>
                  <span>6 Months (Medium)</span>
                  <span>12 Months (1 Year)</span>
                  <span>24 Months (2 Years)</span>
                </div>
              </div>

              {/* Initial Seed from Current Shell */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs font-bold">
                <div>
                  <p className="text-slate-800">Initial Seed from Shell:</p>
                  <p className="text-[10px] text-slate-400 font-normal">Available: {currency}{shellBalance.toFixed(2)}</p>
                </div>
                <input
                  type="number"
                  min="0"
                  max={shellBalance}
                  value={initialDeposit}
                  onChange={(e) => setInitialDeposit(Math.min(shellBalance, parseFloat(e.target.value) || 0))}
                  className="w-24 text-right font-black p-2 bg-white border rounded-xl text-slate-900"
                />
              </div>

              {/* Calculated Results Banner */}
              <div className="grid grid-cols-2 gap-3 bg-gradient-to-br from-blue-50 via-white to-amber-50 p-4 rounded-2xl border-2 border-amber-300 text-center">
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-600">Monthly Deposit Required</p>
                  <p className="text-2xl font-black text-blue-700 font-serif">{currency}{calculatedMonthly.toFixed(2)}</p>
                  <p className="text-[10px] text-slate-500 font-bold">~{currency}{calculatedWeekly.toFixed(2)} / week</p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase text-slate-600">Expected Purchase Date</p>
                  <p className="text-lg font-black text-amber-700 font-serif mt-1">{expectedDateString}</p>
                  <p className="text-[10px] text-slate-500 font-bold">Target Deadline</p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: DECISION & WANT CARD PREVIEW */}
          {step === 6 && (
            <div className="space-y-4">
              <label className="block text-xs font-extrabold text-slate-800">
                6. Decision & Official Commitment
              </label>

              {/* Want Card Preview Replica */}
              <div className="bg-slate-100 p-3 rounded-2xl border-2 border-slate-300 space-y-2">
                <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between border-b pb-1">
                    <span className="text-[10px] font-black text-blue-600 uppercase font-mono">WANT CARD</span>
                    <span className="text-[10px] font-black text-amber-600">{milestoneLabel}</span>
                  </div>

                  <div className="flex gap-3 items-center">
                    <img src={coverImage} alt={title} className="w-16 h-14 rounded-lg object-cover border" />
                    <div>
                      <h4 className="font-black text-sm text-blue-700 font-serif italic">{title}</h4>
                      <p className="text-xs font-bold text-slate-700">Cost: {currency}{targetCost} | Save: {currency}{calculatedMonthly}/Month</p>
                      <p className="text-[11px] text-amber-800 font-bold">🎯 Expected Date: {expectedDateString}</p>
                    </div>
                  </div>
                </div>

                {/* Formal Decision Statement */}
                <div className="bg-amber-100/70 p-3 rounded-xl border border-amber-300 text-xs text-amber-950 font-bold">
                  📜 <strong>My Decision:</strong> "I commit to saving {currency}{calculatedMonthly} every month into my Patience Shell to purchase {title} on {expectedDateString}."
                </div>
              </div>

              <p className="text-xs text-slate-500 italic">
                💡 Note: You can save for multiple medium and long-term items in parallel! The Patience Shell tracks dynamic balances for each card independently.
              </p>
            </div>
          )}

        </div>

        {/* NAVIGATION CONTROLS */}
        <div className="flex items-center justify-between pt-3 border-t">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Step</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              Cancel
            </button>
          )}

          {step < 6 ? (
            <button
              type="button"
              onClick={() => {
                if (step === 1 && !title.trim()) {
                  alert('Please enter an item name');
                  return;
                }
                setStep(step + 1);
              }}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishAndMintCard}
              className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Mint Official Want Card! 🎉</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
