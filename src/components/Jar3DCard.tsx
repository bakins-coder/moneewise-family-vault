import React, { useState, useEffect } from 'react';
import { JarBalance } from '../types';
import { JarCharacterSVG } from './JarCharacterSVG';
import { Plus, Minus, Sparkles, Coins, Info } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Jar3DCardProps {
  jar: JarBalance;
  totalAllJars: number;
  onDeposit: (jarId: JarBalance['id'], amount: number) => void;
  onSelectJar?: (jar: JarBalance) => void;
  compact?: boolean;
}

export const Jar3DCard: React.FC<Jar3DCardProps> = ({
  jar,
  totalAllJars,
  onDeposit,
  onSelectJar,
  compact = false
}) => {
  const [floatingDeltas, setFloatingDeltas] = useState<{ id: number; text: string; isPositive: boolean }[]>([]);
  const [isLiquidRising, setIsLiquidRising] = useState(false);
  const [prevAmount, setPrevAmount] = useState(jar.amount);

  // Trigger rising/falling animation effect when jar.amount changes
  useEffect(() => {
    if (jar.amount !== prevAmount) {
      const diff = jar.amount - prevAmount;
      setIsLiquidRising(diff > 0);
      setPrevAmount(jar.amount);

      // Add a floating text indicator
      const newDelta = {
        id: Date.now() + Math.random(),
        text: `${diff > 0 ? '+' : ''}$${Math.abs(diff).toFixed(2)}`,
        isPositive: diff > 0
      };
      setFloatingDeltas(prev => [...prev, newDelta]);

      // Remove delta after 1.5s
      setTimeout(() => {
        setFloatingDeltas(prev => prev.filter(d => d.id !== newDelta.id));
      }, 1500);

      // Confetti for deposits > $5
      if (diff >= 5) {
        confetti({
          particleCount: 25,
          spread: 40,
          origin: { y: 0.7 }
        });
      }
    }
  }, [jar.amount, prevAmount]);

  // Determine jar visual config
  const getJarMeta = (id: string) => {
    switch (id) {
      case 'emergency':
        return {
          numLabel: '1. EMERGENCY',
          subLabel: 'The Rainy Day Fund',
          lidColor: '#15803D', // Forest Green
          labelBg: '#FEFCE8',
          fluidColor: '#22C55E',
          quote: "I prepare for life's unexpected expenses.",
          currencies: ['$', '€', '₦', 'R', 'R$']
        };
      case 'shell':
      case 'saver':
        return {
          numLabel: '2. SAVVA',
          subLabel: 'The Saver',
          lidColor: '#B45309', // Bronze / Gold
          labelBg: '#FEF9C3',
          fluidColor: '#F59E0B',
          quote: 'I save today for a better tomorrow.',
          currencies: ['₹', 'R', '£', 'Fr', 'Ft']
        };
      case 'spend':
        return {
          numLabel: '3. SPENDA',
          subLabel: 'The Smart Spender',
          lidColor: '#DB2777', // Magenta Pink
          labelBg: '#FCE7F3',
          fluidColor: '#EC4899',
          quote: 'I spend smart and get the best value.',
          currencies: ['£', '¥', '$', '¥', 'R$']
        };
      case 'invest':
        return {
          numLabel: '4. INVESTO',
          subLabel: 'The Investor',
          lidColor: '#1D4ED8', // Royal Blue
          labelBg: '#EFF6FF',
          fluidColor: '#3B82F6',
          quote: 'I invest and grow my future wealth.',
          currencies: ['£', 'R', '€', 'Ft', '€']
        };
      case 'give':
        return {
          numLabel: '8. GIVVA',
          subLabel: 'The Giver',
          lidColor: '#CA8A04', // Sun Yellow
          labelBg: '#FEF08A',
          fluidColor: '#EAB308',
          quote: 'I give and make a positive impact.',
          currencies: ['£', '£', 'R', '¥', '$']
        };
      default:
        return {
          numLabel: jar.name.toUpperCase(),
          subLabel: jar.character,
          lidColor: jar.color,
          labelBg: '#F8FAFC',
          fluidColor: jar.color,
          quote: jar.description,
          currencies: ['$', '€', '£']
        };
    }
  };

  const meta = getJarMeta(jar.id);

  // Calculate liquid fill height percentage (scaled visually from 15% to 85%)
  // Base capacity target reference: $100
  const fillPercentage = Math.min(85, Math.max(15, Math.round((jar.amount / 100) * 100)));

  const handleQuickAdd = (amount: number, e: React.MouseEvent) => {
    e.stopPropagation();
    onDeposit(jar.id, amount);
  };

  return (
    <div
      onClick={() => onSelectJar && onSelectJar(jar)}
      className={`bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between relative group overflow-hidden ${
        compact ? 'max-w-xs' : 'w-full'
      }`}
    >
      {/* FLOATING DELTA ANIMATION (+ $5.00 / - $2.00) */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none space-y-1">
        {floatingDeltas.map(d => (
          <div
            key={d.id}
            className={`text-xs font-black px-2.5 py-1 rounded-full shadow-lg border animate-in fade-in slide-in-from-bottom-4 duration-500 ${
              d.isPositive
                ? 'bg-emerald-500 text-white border-emerald-300'
                : 'bg-rose-500 text-white border-rose-300'
            }`}
          >
            {d.text}
          </div>
        ))}
      </div>

      {/* TOP HEADER: Percentage Rule & Quick Manage */}
      <div className="flex items-center justify-between mb-2 z-10">
        <span 
          className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full text-white shadow-2xs"
          style={{ backgroundColor: meta.lidColor }}
        >
          {jar.percentage}% Rule
        </span>

        <span className="text-[10px] font-bold text-slate-400 group-hover:text-rose-600 transition-colors flex items-center gap-0.5">
          <Info className="w-3 h-3" />
          <span>Rules</span>
        </span>
      </div>

      {/* 3D GLASS JAR CONTAINER WITH ANIMATED FILL */}
      <div className="relative mx-auto my-2 w-full max-w-[210px] h-64 flex flex-col items-center justify-end select-none">
        
        {/* 1. JAR LID */}
        <div 
          className="w-40 h-8 rounded-t-xl z-20 shadow-md relative border-b-2 border-black/20 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: meta.lidColor }}
        >
          {/* Lid Ribbing Lines */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
          <div className="w-32 h-1 bg-white/30 rounded-full" />
        </div>

        {/* 2. JAR GLASS BODY */}
        <div className="w-48 h-56 rounded-b-[40px] border-4 border-slate-300/80 bg-gradient-to-b from-white/40 via-slate-50/20 to-slate-200/50 backdrop-blur-2xs shadow-inner relative overflow-hidden flex flex-col justify-end">
          
          {/* GLASS SPECULAR HIGHLIGHT REFLECTION (RIGHT SIDE) */}
          <div className="absolute top-2 right-2 bottom-6 w-3 bg-white/40 rounded-full blur-[1px] z-20 pointer-events-none" />
          <div className="absolute top-4 left-3 bottom-8 w-1.5 bg-white/30 rounded-full blur-[0.5px] z-20 pointer-events-none" />

          {/* 3. ANIMATED RISING / FALLING LIQUID & COIN FILL LEVEL */}
          <div
            className="w-full relative transition-all duration-700 ease-out z-0 overflow-hidden"
            style={{ 
              height: `${fillPercentage}%`,
              backgroundColor: `${meta.fluidColor}33`, // 20% opacity tint
              borderTop: `3px solid ${meta.fluidColor}`
            }}
          >
            {/* Wave Animated Surface */}
            <div 
              className={`absolute top-0 left-0 right-0 h-2 opacity-80 ${isLiquidRising ? 'animate-pulse' : ''}`}
              style={{ backgroundColor: meta.fluidColor }}
            />

            {/* Floating Coins inside liquid */}
            <div className="absolute inset-0 p-2 grid grid-cols-3 gap-1 content-end opacity-90">
              {Array.from({ length: Math.min(12, Math.max(3, Math.floor(jar.amount / 5))) }).map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 border border-amber-600 text-[8px] font-bold text-amber-950 flex items-center justify-center shadow-xs animate-bounce"
                  style={{ animationDuration: `${1.8 + (i % 3) * 0.4}s` }}
                >
                  $
                </div>
              ))}
            </div>
          </div>

          {/* 4. JAR LABEL STICKER (Centered on Glass Front) */}
          <div className="absolute inset-0 m-auto w-[82%] h-[80%] bg-amber-50/95 rounded-2xl border-2 border-amber-200/90 shadow-md p-2 z-10 flex flex-col items-center justify-between text-center overflow-hidden">
            
            {/* Label Header */}
            <div className="w-full border-b border-amber-200/80 pb-0.5">
              <h4 className="font-extrabold text-xs text-slate-900 tracking-tight" style={{ color: meta.lidColor }}>
                {meta.numLabel}
              </h4>
              <p className="text-[10px] font-bold text-slate-700 -mt-0.5">{meta.subLabel}</p>
            </div>

            {/* Character Mascot & Currency Badges */}
            <div className="relative my-0.5 flex items-center justify-center">
              {/* Floating Currency Badges */}
              <div className="absolute -left-2 top-0 text-[9px] font-black bg-amber-200 text-amber-900 w-4 h-4 rounded-full flex items-center justify-center shadow-2xs">
                {meta.currencies[0]}
              </div>
              <div className="absolute -right-2 top-2 text-[9px] font-black bg-rose-200 text-rose-900 w-4 h-4 rounded-full flex items-center justify-center shadow-2xs">
                {meta.currencies[1]}
              </div>
              <div className="absolute -left-2 bottom-0 text-[9px] font-black bg-blue-200 text-blue-900 w-4 h-4 rounded-full flex items-center justify-center shadow-2xs">
                {meta.currencies[2]}
              </div>

              {/* Character Mascot */}
              <JarCharacterSVG jarId={jar.id} className="w-20 h-20 drop-shadow-xs" />
            </div>

            {/* Label Quote Tagline */}
            <div className="w-full bg-white/80 rounded-lg p-1 border border-amber-200/60 text-[9px] font-semibold text-slate-700 leading-tight italic">
              "{meta.quote}"
            </div>

          </div>

        </div>
      </div>

      {/* BOTTOM SECTION: Balance & Quick Deposit Buttons */}
      <div className="mt-3 space-y-2 z-10">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Current Balance</p>
            <p className="text-2xl font-black text-slate-900 leading-tight">
              ${jar.amount.toFixed(2)}
            </p>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              {fillPercentage}% Capacity
            </span>
          </div>
        </div>

        {/* Quick Deposit Buttons */}
        <div className="flex items-center gap-1.5 pt-1">
          <button
            onClick={(e) => handleQuickAdd(1.00, e)}
            className="flex-1 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-[11px] transition-all active:scale-95 flex items-center justify-center gap-0.5"
            title="Deposit $1"
          >
            <Plus className="w-3 h-3 text-emerald-600" />
            <span>+$1</span>
          </button>

          <button
            onClick={(e) => handleQuickAdd(5.00, e)}
            className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-[11px] shadow-2xs transition-all active:scale-95 flex items-center justify-center gap-0.5"
            title="Deposit $5"
          >
            <Sparkles className="w-3 h-3 text-amber-200" />
            <span>+$5</span>
          </button>

          <button
            onClick={(e) => handleQuickAdd(-1.00, e)}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 font-extrabold text-[11px] transition-all active:scale-95"
            title="Spend $1"
          >
            <Minus className="w-3 h-3" />
          </button>
        </div>
      </div>

    </div>
  );
};
