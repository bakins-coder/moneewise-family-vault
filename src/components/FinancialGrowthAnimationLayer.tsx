import React, { useState, useEffect, useRef } from 'react';
import { JarBalance, GoalItem } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { formatCurrency } from '../utils/currencyUtils';
import { 
  Trophy, 
  Sparkles, 
  TrendingUp, 
  Award, 
  Volume2, 
  Coins, 
  PartyPopper, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight,
  Zap,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FinancialGrowthAnimationLayerProps {
  jars: JarBalance[];
  goals: GoalItem[];
  childAge?: number;
  currencySymbol?: string;
  onOpenAddEarnings?: () => void;
}

interface Milestone {
  id: string;
  title: string;
  subtitle: string;
  targetValue: number;
  currentValue: number;
  unit: 'currency' | 'percentage' | 'count';
  achieved: boolean;
  icon: string;
  mascotReaction: 'dancing' | 'excited' | 'proud' | 'cheering';
  mascotQuote: string;
  coverImage: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  type: 'gold_coin' | 'turtle_sticker' | 'star_sticker' | 'shell_sticker' | 'dollar_sticker' | 'gem_sticker';
  opacity: number;
  swaySpeed: number;
  swayAmount: number;
  phase: number;
}

export const FinancialGrowthAnimationLayer: React.FC<FinancialGrowthAnimationLayerProps> = ({
  jars,
  goals,
  childAge = 8,
  currencySymbol = '$',
  onOpenAddEarnings
}) => {
  const mascotName = getMascotName(childAge);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRaining, setIsRaining] = useState(false);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('');
  const [mascotMood, setMascotMood] = useState<'dancing' | 'excited' | 'proud' | 'cheering'>('excited');
  const [speechText, setSpeechText] = useState<string>('');
  const animationFrameRef = useRef<number | null>(null);

  // Compute overall financial metrics
  const totalBalance = jars.reduce((sum, j) => sum + j.amount, 0);
  const shellJar = jars.find(j => j.id === 'shell');
  const shellAmount = shellJar ? shellJar.amount : 0;
  
  const totalGoalCost = goals.reduce((acc, g) => acc + g.targetCost, 0);
  const totalGoalSaved = goals.reduce((acc, g) => acc + g.currentAmount, 0);
  const goalProgressPercentage = totalGoalCost > 0 ? Math.min(100, Math.round((totalGoalSaved / totalGoalCost) * 100)) : 0;
  
  const fundedJarsCount = jars.filter(j => j.amount > 0).length;

  // Build dynamic milestone list
  const milestones: Milestone[] = [
    {
      id: 'first-savings',
      title: 'First Savings Shell Deposit',
      subtitle: 'Started building financial shell protection',
      targetValue: 5,
      currentValue: shellAmount,
      unit: 'currency',
      achieved: shellAmount >= 5,
      icon: '🛡️',
      mascotReaction: 'excited',
      mascotQuote: `Awesome start! You have saved ${formatCurrency(shellAmount, currencySymbol)} inside your Savings Shell!`,
      coverImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'halfway-goal',
      title: 'Goal Progress Master (50%+)',
      subtitle: 'More than halfway to completing savings target',
      targetValue: 50,
      currentValue: goalProgressPercentage,
      unit: 'percentage',
      achieved: goalProgressPercentage >= 50,
      icon: '🚀',
      mascotReaction: 'dancing',
      mascotQuote: `Woohoo! You reached ${goalProgressPercentage}% of your savings goal! Keep up the momentum!`,
      coverImage: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'five-jars-active',
      title: '5-Jar Allocator Master',
      subtitle: 'Money flowing into all 5 Smart Jars',
      targetValue: 5,
      currentValue: fundedJarsCount,
      unit: 'count',
      achieved: fundedJarsCount >= 5,
      icon: '🏺',
      mascotReaction: 'cheering',
      mascotQuote: `Balanced Money Champion! You have coins active across all 5 Smart Jars!`,
      coverImage: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'century-club',
      title: 'Century Wealth Club ($100+)',
      subtitle: 'Total saved across all jars crossed $100',
      targetValue: 100,
      currentValue: totalBalance,
      unit: 'currency',
      achieved: totalBalance >= 100,
      icon: '👑',
      mascotReaction: 'proud',
      mascotQuote: `Legendary Financial Scholar! You have accumulated ${formatCurrency(totalBalance, currencySymbol)} in total balance!`,
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80'
    }
  ];

  const activeMilestone = milestones.find(m => m.id === selectedMilestoneId) || milestones.find(m => m.achieved) || milestones[0];

  // Initialize selected milestone on mount or change
  useEffect(() => {
    if (!selectedMilestoneId) {
      const highestAchieved = [...milestones].reverse().find(m => m.achieved) || milestones[0];
      setSelectedMilestoneId(highestAchieved.id);
      setMascotMood(highestAchieved.mascotReaction);
      setSpeechText(highestAchieved.mascotQuote);
    }
  }, [totalBalance, shellAmount, goalProgressPercentage]);

  // Particle Canvas Rain System
  const triggerFinancialRain = (milestoneOverride?: Milestone) => {
    const currentM = milestoneOverride || activeMilestone;
    setMascotMood(currentM.mascotReaction);
    setSpeechText(currentM.mascotQuote);
    setIsRaining(true);

    // Speak wisdom
    speakAjapaWisdom(`${mascotName} says: ${currentM.mascotQuote}`);

    // Confetti burst
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#eab308']
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#ffd700', '#ffb700', '#10b981']
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#ffd700', '#ffb700', '#10b981']
      });
    }, 200);

    // Auto stop rain after 5.5 seconds
    setTimeout(() => {
      setIsRaining(false);
    }, 5500);
  };

  // Canvas Drawing Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas
    const updateSize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    // Initialize particles
    const particleTypes: Particle['type'][] = [
      'gold_coin', 
      'gold_coin', 
      'turtle_sticker', 
      'star_sticker', 
      'shell_sticker', 
      'dollar_sticker', 
      'gem_sticker'
    ];

    let particles: Particle[] = Array.from({ length: 45 }).map(() => ({
      x: Math.random() * (canvas.width || 400),
      y: -Math.random() * 200,
      size: Math.random() * 14 + 18,
      speedY: Math.random() * 2.5 + 2,
      speedX: (Math.random() - 0.5) * 1.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.08,
      type: particleTypes[Math.floor(Math.random() * particleTypes.length)],
      opacity: 1,
      swaySpeed: Math.random() * 0.05 + 0.02,
      swayAmount: Math.random() * 2 + 1,
      phase: Math.random() * Math.PI * 2
    }));

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isRaining) {
        particles.forEach((p) => {
          p.phase += p.swaySpeed;
          p.y += p.speedY;
          p.x += Math.sin(p.phase) * p.swayAmount + p.speedX;
          p.rotation += p.rotationSpeed;

          // Recycle particle if off-screen
          if (p.y > canvas.height + 40) {
            p.y = -Math.random() * 100;
            p.x = Math.random() * canvas.width;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          // Draw Photorealistic / Vector Sticker or Coin
          if (p.type === 'gold_coin') {
            // 3D Gold Coin
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            const coinGrad = ctx.createRadialGradient(-p.size * 0.3, -p.size * 0.3, p.size * 0.2, 0, 0, p.size);
            coinGrad.addColorStop(0, '#fef08a');
            coinGrad.addColorStop(0.5, '#eab308');
            coinGrad.addColorStop(1, '#a16207');
            ctx.fillStyle = coinGrad;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#ca8a04';
            ctx.stroke();

            // Inner rim & Symbol
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
            ctx.strokeStyle = '#fef9c3';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = '#713f12';
            ctx.font = `bold ${Math.round(p.size)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(currencySymbol, 0, 1);

          } else if (p.type === 'turtle_sticker') {
            // Ajapa Turtle Sticker with white die-cut border
            ctx.beginPath();
            ctx.arc(0, 0, p.size + 4, 0, Math.PI * 2);
            ctx.fillStyle = 'white';
            ctx.shadowColor = 'rgba(0,0,0,0.15)';
            ctx.shadowBlur = 6;
            ctx.fill();

            ctx.shadowColor = 'transparent';
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fillStyle = '#10b981';
            ctx.fill();

            ctx.font = `${Math.round(p.size * 1.2)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🐢', 0, 0);

          } else if (p.type === 'shell_sticker') {
            // Patience Shell Sticker
            ctx.beginPath();
            ctx.arc(0, 0, p.size + 4, 0, Math.PI * 2);
            ctx.fillStyle = 'white';
            ctx.shadowColor = 'rgba(0,0,0,0.15)';
            ctx.shadowBlur = 6;
            ctx.fill();

            ctx.shadowColor = 'transparent';
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fillStyle = '#d97706';
            ctx.fill();

            ctx.font = `${Math.round(p.size * 1.2)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🛡️', 0, 0);

          } else if (p.type === 'star_sticker') {
            // Shiny Gold Star Sticker
            ctx.font = `${Math.round(p.size * 1.6)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('✨', 0, 0);

          } else if (p.type === 'gem_sticker') {
            // Diamond Gem Sticker
            ctx.font = `${Math.round(p.size * 1.5)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('💎', 0, 0);

          } else {
            // Green Dollar Bill Sticker
            ctx.beginPath();
            ctx.roundRect(-p.size * 1.2, -p.size * 0.7, p.size * 2.4, p.size * 1.4, 4);
            ctx.fillStyle = 'white';
            ctx.shadowColor = 'rgba(0,0,0,0.15)';
            ctx.shadowBlur = 6;
            ctx.fill();

            ctx.shadowColor = 'transparent';
            ctx.beginPath();
            ctx.roundRect(-p.size * 1.1, -p.size * 0.6, p.size * 2.2, p.size * 1.2, 3);
            ctx.fillStyle = '#059669';
            ctx.fill();

            ctx.fillStyle = 'white';
            ctx.font = `bold ${Math.round(p.size * 0.9)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`💵 ${currencySymbol}`, 0, 0);
          }

          ctx.restore();
        });
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', updateSize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isRaining, currencySymbol]);

  const handleSelectMilestone = (m: Milestone) => {
    setSelectedMilestoneId(m.id);
    triggerFinancialRain(m);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-5 sm:p-6 text-white shadow-xl border-2 border-amber-300 space-y-5">
      
      {/* Falling Coins & Photorealistic Stickers Canvas Overlay */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 pointer-events-none z-20 transition-opacity duration-300 ${
          isRaining ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Decorative Glow Elements */}
      <div className="absolute -top-12 -right-12 w-56 h-56 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-400/40 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-300 text-amber-950 flex items-center justify-center text-xl shadow-md font-black shrink-0">
            📈
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-950/30 text-amber-100 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-amber-300/40">
                Financial Growth Layer
              </span>
              <span className="bg-emerald-400 text-amber-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-2xs">
                Active Celebration 🎉
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-white tracking-tight mt-0.5">
              Financial Milestones & Coin Rain 🪙✨
            </h2>
          </div>
        </div>

        <button
          onClick={() => triggerFinancialRain()}
          className="self-start sm:self-auto bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-amber-950 font-black text-xs px-4 py-2.5 rounded-2xl shadow-md transition-all active:scale-95 flex items-center gap-2 shrink-0 border border-white/40"
        >
          <PartyPopper className="w-4 h-4 text-amber-950" />
          <span>Rain Coins & Stickers 🌧️</span>
        </button>
      </div>

      {/* Main Interactive Showcase Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        
        {/* Left: Mascot Avatar Reaction & Speech Bubble (5 Cols) */}
        <div className="md:col-span-5 bg-amber-950/20 backdrop-blur-md rounded-2xl p-4 border border-amber-300/30 flex flex-col items-center text-center space-y-3 relative">
          
          <div className="relative">
            {/* Mascot Avatar with animated wrapper */}
            <div className={`transition-transform duration-500 ${
              mascotMood === 'dancing' ? 'animate-bounce' : mascotMood === 'excited' ? 'scale-110' : 'animate-pulse'
            }`}>
              <MascotAvatar age={childAge} size="xl" showBadge={true} />
            </div>

            {/* Sparkle Ring Badge */}
            <div className="absolute -top-2 -right-2 bg-amber-400 text-amber-950 p-1.5 rounded-full shadow-md animate-spin-slow">
              <Sparkles className="w-4 h-4 text-amber-950" />
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="font-black text-amber-200 text-sm flex items-center justify-center gap-1">
              <span>{mascotName}'s Reaction</span>
              <span className="text-xs text-amber-300">
                {mascotMood === 'dancing' ? '🕺 Dancing!' : mascotMood === 'excited' ? '🤩 Super Excited!' : mascotMood === 'cheering' ? '🎉 Cheering!' : '🎓 Wise & Proud!'}
              </span>
            </h3>

            {/* Speech Bubble */}
            <div className="bg-white text-slate-900 rounded-2xl p-3 text-xs font-bold leading-relaxed shadow-lg relative border-2 border-amber-300">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t-2 border-l-2 border-amber-300" />
              "{speechText || activeMilestone.mascotQuote}"
            </div>
          </div>

          <button
            onClick={() => speakAjapaWisdom(`${mascotName} says: ${speechText || activeMilestone.mascotQuote}`)}
            className="bg-amber-300 hover:bg-amber-200 text-amber-950 font-black text-xs px-3.5 py-1.5 rounded-xl transition-all shadow-xs flex items-center gap-1.5 active:scale-95"
          >
            <Volume2 className="w-4 h-4 text-amber-900" />
            <span>Hear Mascot Voice 🔊</span>
          </button>
        </div>

        {/* Right: Milestone Selector Grid (7 Cols) */}
        <div className="md:col-span-7 space-y-3">
          <p className="text-xs font-extrabold text-amber-100 flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-300" />
            <span>Choose or Replay Financial Growth Milestones:</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {milestones.map((m) => {
              const isSelected = selectedMilestoneId === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => handleSelectMilestone(m)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between space-y-2 group ${
                    isSelected
                      ? 'bg-white text-slate-900 border-white shadow-xl ring-2 ring-amber-300 scale-[1.02]'
                      : m.achieved
                      ? 'bg-amber-950/40 text-amber-100 border-amber-300/60 hover:bg-amber-950/60'
                      : 'bg-amber-950/20 text-amber-200/70 border-amber-400/20 opacity-80 hover:opacity-100'
                  }`}
                >
                  {/* Card Header Cover Image */}
                  <div className="h-20 w-full relative rounded-xl overflow-hidden border border-white/20 shadow-xs">
                    <img 
                      src={m.coverImage} 
                      alt={m.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                    <div className="absolute top-1.5 left-2">
                      <span className="text-xl drop-shadow-md">{m.icon}</span>
                    </div>

                    <div className="absolute top-1.5 right-2">
                      {m.achieved ? (
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 shadow-md">
                          ACHIEVED ✓
                        </span>
                      ) : (
                        <span className="text-[9px] font-extrabold text-amber-200 bg-slate-900/80 px-2 py-0.5 rounded-full border border-amber-300/30">
                          In Progress
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className={`font-extrabold text-xs leading-tight ${isSelected ? 'text-slate-900' : 'text-white'}`}>
                      {m.title}
                    </h4>
                    <p className={`text-[10px] mt-0.5 line-clamp-1 ${isSelected ? 'text-slate-600' : 'text-amber-200/80'}`}>
                      {m.subtitle}
                    </p>
                  </div>

                  {/* Progress Indicator */}
                  <div className="pt-1 flex items-center justify-between text-[10px] font-bold">
                    <span className={isSelected ? 'text-amber-800' : 'text-amber-300'}>
                      {m.unit === 'currency' 
                        ? `${formatCurrency(m.currentValue, currencySymbol)} / ${formatCurrency(m.targetValue, currencySymbol)}` 
                        : m.unit === 'percentage' 
                        ? `${m.currentValue}% Target`
                        : `${m.currentValue}/${m.targetValue} Jars`
                      }
                    </span>
                    <span className={`flex items-center gap-0.5 ${isSelected ? 'text-indigo-600' : 'text-amber-300'}`}>
                      <span>Tap to Rain</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
};
