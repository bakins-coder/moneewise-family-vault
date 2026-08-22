import React, { useState } from 'react';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  LemonadeStandCartoonSVG, 
  CustomArtCartoonSVG, 
  LawnMowingCartoonSVG, 
  CarWashCartoonSVG, 
  DogWalkingCartoonSVG 
} from './VentureCartoonSVGs';
import { 
  Sparkles, 
  Coins, 
  Volume2, 
  PlusCircle, 
  Palette, 
  Sun, 
  Truck, 
  Dog, 
  Sparkle,
  ArrowRight,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

interface VentureItem {
  id: string;
  title: string;
  category: string;
  earningsRange: string;
  ageTag: string;
  badgeBg: string;
  cardBg: string;
  description: string;
  ajapaWisdom: string;
  suggestedChoreTitle: string;
  suggestedAllowance: number;
}

interface MoneeWiseVenturesStripProps {
  childAge?: number;
  onOpenAddEarnings: () => void;
  onAddCustomChore?: (title: string, allowance: number) => void;
  currencySymbol?: string;
}

export const MoneeWiseVenturesStrip: React.FC<MoneeWiseVenturesStripProps> = ({
  childAge = 8,
  onOpenAddEarnings,
  onAddCustomChore,
  currencySymbol = '$'
}) => {
  const mascotName = getMascotName(childAge);
  const [selectedVenture, setSelectedVenture] = useState<VentureItem | null>(null);

  const renderVentureCartoon = (id: string, className = '') => {
    switch (id) {
      case 'lemonade':
        return <LemonadeStandCartoonSVG className={className} />;
      case 'art':
        return <CustomArtCartoonSVG className={className} />;
      case 'lawn':
        return <LawnMowingCartoonSVG className={className} />;
      case 'carwash':
        return <CarWashCartoonSVG className={className} />;
      case 'dogwalking':
        return <DogWalkingCartoonSVG className={className} />;
      default:
        return <LemonadeStandCartoonSVG className={className} />;
    }
  };

  const ventures: VentureItem[] = [
    {
      id: 'lemonade',
      title: 'Lemonade Stand ($1/Cup)',
      category: 'Customer Service & Math',
      earningsRange: '$1.00 / cup',
      ageTag: 'Popular • Ages 6-12',
      badgeBg: 'bg-amber-400 text-amber-950',
      cardBg: 'from-amber-100 via-yellow-50 to-emerald-100',
      description: 'Set up a wooden stand, mix cold lemonade with lemons, and learn profit margins per cup!',
      ajapaWisdom: `When selling lemonade, your profit is what is left after paying for lemons and ice! Save 45% in your Savings Shell!`,
      suggestedChoreTitle: 'Lemonade Stand Sales & Profit',
      suggestedAllowance: 6.00
    },
    {
      id: 'art',
      title: 'Custom Art & Commissions',
      category: 'Creative Painting & Crafts',
      earningsRange: '$5.00 - $15.00 / piece',
      ageTag: 'Creative • Ages 7-16',
      badgeBg: 'bg-indigo-500 text-white',
      cardBg: 'from-indigo-100 via-purple-50 to-pink-100',
      description: 'Paint custom canvas landscapes, make bookmarks, or design greeting cards for family and neighbors.',
      ajapaWisdom: `Custom artwork takes skill and patience! Put 20% into your Investing Jar so you can buy more paint and canvas!`,
      suggestedChoreTitle: 'Custom Art Painting Commission',
      suggestedAllowance: 10.00
    },
    {
      id: 'lawn',
      title: 'Lawn Mowing & Yard Care',
      category: 'Outdoor Work & Yard Safety',
      earningsRange: '$10.00 - $25.00 / yard',
      ageTag: 'High Earner • Ages 11-18',
      badgeBg: 'bg-emerald-600 text-white',
      cardBg: 'from-emerald-100 via-green-50 to-teal-100',
      description: 'Push a lawn mower safely in MoneeWise blue, rake leaves, and weed garden beds for neighbors.',
      ajapaWisdom: `Hard outdoor labor builds great money habits! Allocate 10% to your Giving Jar to support your neighborhood!`,
      suggestedChoreTitle: 'Lawn Mowing & Yard Care',
      suggestedAllowance: 15.00
    },
    {
      id: 'carwash',
      title: 'Car Wash & Bucket Washing',
      category: 'Shine & Detailing',
      earningsRange: '$8.00 - $15.00 / car',
      ageTag: 'Team Work • Ages 8-16',
      badgeBg: 'bg-cyan-600 text-white',
      cardBg: 'from-sky-100 via-cyan-50 to-blue-100',
      description: 'Grab blue buckets, sponges, and brushes to wash family cars, shine rims, and clean driveways.',
      ajapaWisdom: `Attention to detail earns repeat customers! Always double-check mirrors and rims for extra tips!`,
      suggestedChoreTitle: 'Car Wash & Rim Cleaning',
      suggestedAllowance: 10.00
    },
    {
      id: 'dogwalking',
      title: 'Dog Walking & Pet Care',
      category: 'Neighborhood Pet Buddy',
      earningsRange: '$5.00 - $12.00 / walk',
      ageTag: 'Fun Work • Ages 9-18',
      badgeBg: 'bg-rose-500 text-white',
      cardBg: 'from-amber-100 via-orange-50 to-rose-100',
      description: 'Walk neighborhood dogs on leashes, feed pets while owners are away, and keep them active!',
      ajapaWisdom: `Pets depend on you for safety! Punctuality and kindness build long-term pet-sitting clients!`,
      suggestedChoreTitle: 'Dog Walking & Pet Care',
      suggestedAllowance: 8.00
    }
  ];

  const handleSelectVenture = (venture: VentureItem) => {
    setSelectedVenture(venture);
    speakAjapaWisdom(`MoneeWise Venture: ${venture.title}. ${venture.ajapaWisdom}`);
  };

  const handleStartVentureEarning = (venture: VentureItem) => {
    if (onAddCustomChore) {
      onAddCustomChore(venture.suggestedChoreTitle, venture.suggestedAllowance);
    }
    setSelectedVenture(null);
    onOpenAddEarnings();
  };

  return (
    <div className="bg-white p-6 rounded-3xl border-2 border-amber-200/80 shadow-sm space-y-5">
      
      {/* Header section with MoneeWise Kids T-Shirt badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-2xl bg-sky-500 text-white font-black shadow-[0_4px_0_0_#0284c7] shrink-0">
            <Coins className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-sky-100 text-sky-900 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-sky-200">
                👕 MoneeWise Kids Earning Ventures
              </span>
              <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                5 Active Ventures
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
              Real Money-Making Activities for Kids & Teens
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Explore how MoneeWise kids turn hobbies and chores into real allowance and savings shell progress!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenAddEarnings}
          className="bg-sky-500 hover:bg-sky-400 text-white font-black text-xs px-4 py-2.5 rounded-2xl shadow-[0_5px_0_0_#0284c7] border-b-2 border-sky-700 active:translate-y-[3px] active:shadow-[0_1px_0_0_#0284c7] transition-all cursor-pointer flex items-center gap-2 shrink-0 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Log Chore / Venture Income</span>
        </button>
      </div>

      {/* 5 Column Grid of MoneeWise Activities */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {ventures.map((venture) => (
          <div
            key={venture.id}
            onClick={() => handleSelectVenture(venture)}
            className="group relative bg-slate-50 hover:bg-amber-50/60 rounded-2xl border-2 border-slate-200 hover:border-amber-400 p-3 flex flex-col justify-between transition-all duration-300 shadow-[0_5px_0_0_#e2e8f0] hover:shadow-[0_6px_0_0_#f59e0b] hover:-translate-y-1 active:translate-y-[3px] active:shadow-[0_1px_0_0_#f59e0b] cursor-pointer overflow-hidden"
          >
            {/* Cartoon Vector Thumbnail with Overlay Badge */}
            <div className={`relative h-32 w-full rounded-xl overflow-hidden mb-3 bg-gradient-to-br ${venture.cardBg} flex items-center justify-center p-1.5 border border-slate-200/80`}>
              {renderVentureCartoon(venture.id, 'w-full h-full group-hover:scale-105 transition-transform duration-300')}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
              
              <span className={`absolute top-2 left-2 text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-2xs ${venture.badgeBg}`}>
                {venture.ageTag}
              </span>

              <span className="absolute bottom-2 left-2 text-white font-black text-xs drop-shadow-md flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-amber-300 inline" />
                {venture.earningsRange}
              </span>
            </div>

            {/* Venture Content */}
            <div className="space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm leading-tight group-hover:text-amber-900">
                  {venture.title}
                </h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">
                  {venture.category}
                </p>
              </div>

              {/* 3D Raised Action Button inside card */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartVentureEarning(venture);
                }}
                className="mt-2 w-full bg-slate-900 group-hover:bg-amber-500 text-white group-hover:text-amber-950 font-black text-[11px] py-2 px-3 rounded-xl shadow-[0_4px_0_0_#0f172a] group-hover:shadow-[0_4px_0_0_#b45309] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Log {currencySymbol}{venture.suggestedAllowance} Earnings</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL / DETAILS CARD IF A VENTURE IS SELECTED */}
      {selectedVenture && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-300 space-y-4 relative">
            <div className={`relative h-48 w-full rounded-2xl overflow-hidden bg-gradient-to-br ${selectedVenture.cardBg} flex items-center justify-center p-2 border-2 border-slate-300`}>
              {renderVentureCartoon(selectedVenture.id, 'w-full h-full')}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-3 left-4 right-4 text-white space-y-1 z-10">
                <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${selectedVenture.badgeBg}`}>
                  {selectedVenture.ageTag}
                </span>
                <h2 className="text-xl font-black text-white drop-shadow-md">{selectedVenture.title}</h2>
                <p className="text-xs text-amber-300 font-bold">Suggested Pay: {selectedVenture.earningsRange}</p>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {selectedVenture.description}
            </p>

            {/* Ajapa Mascot Voice Advice */}
            <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 flex items-start gap-3">
              <MascotAvatar childAge={childAge} size="sm" className="shrink-0 mt-0.5" />
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase text-amber-950">
                    {mascotName}'s Venture Tip
                  </span>
                  <button
                    type="button"
                    onClick={() => speakAjapaWisdom(selectedVenture.ajapaWisdom)}
                    className="p-1.5 bg-amber-400 hover:bg-amber-300 text-amber-950 rounded-xl text-[10px] font-black flex items-center gap-1 shadow-2xs active:scale-95 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Listen</span>
                  </button>
                </div>
                <p className="text-xs text-amber-900 font-medium italic">
                  "{selectedVenture.ajapaWisdom}"
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedVenture(null)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleStartVentureEarning(selectedVenture)}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xs rounded-xl shadow-[0_4px_0_0_#b45309] border-b-2 border-amber-600 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add to Chore Allowance & Log Income</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
