import React from 'react';
import { Sparkles, Baby, Compass, Rocket, Briefcase, GraduationCap } from 'lucide-react';

export type AgeBandId = 'kids' | 'juniors' | 'teens' | 'wiseup';

export interface AgeBand {
  id: AgeBandId;
  label: string;
  ageRange: string;
  badge: string;
  tagline: string;
  icon: string;
  color: string;
  activeBg: string;
  borderColor: string;
  heroFocus: string;
}

export const AGE_BANDS: AgeBand[] = [
  {
    id: 'kids',
    label: 'Ajapsi Arcade',
    ageRange: 'Ages 6–8',
    badge: 'Kids',
    tagline: 'Visual Coin Counting & 3-Jar Stories',
    icon: '🎨',
    color: 'text-amber-600',
    activeBg: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25',
    borderColor: 'border-amber-400',
    heroFocus: 'Learn Needs vs. Wants with cartoon Ajapsi, counting coins, and piggy banks.'
  },
  {
    id: 'juniors',
    label: 'Pre-Teens Hub',
    ageRange: 'Ages 9–12',
    badge: 'Juniors',
    tagline: '5-Jar Allocation & Sinking Svc',
    icon: '🚀',
    color: 'text-sky-600',
    activeBg: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-600/25',
    borderColor: 'border-sky-400',
    heroFocus: 'Master the 5-Jar Split (20/45/20/10/5), pre-planned Spend budgeting, and commission chores.'
  },
  {
    id: 'teens',
    label: 'Teens Club',
    ageRange: 'Ages 13–15',
    badge: 'Teens',
    tagline: 'Supermarket Challenge & VA Venture',
    icon: '💼',
    color: 'text-rose-600',
    activeBg: 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-600/25',
    borderColor: 'border-rose-400',
    heroFocus: 'Youth entrepreneurship, marketplace service listing, and real grocery budget math.'
  },
  {
    id: 'wiseup',
    label: 'WiseUp Hub',
    ageRange: 'Ages 16–17',
    badge: 'Young Adults',
    tagline: 'Compound APY, Credit & Taxes',
    icon: '🎓',
    color: 'text-emerald-700',
    activeBg: 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-md shadow-emerald-700/25',
    borderColor: 'border-emerald-400',
    heroFocus: 'High-yield youth banking, investment simulation, debit vs. credit, and university budgets.'
  }
];

interface AgeSegmentPillBarProps {
  selectedAgeBand: AgeBandId;
  onSelectAgeBand: (band: AgeBandId) => void;
  className?: string;
  showDetails?: boolean;
}

export const AgeSegmentPillBar: React.FC<AgeSegmentPillBarProps> = ({
  selectedAgeBand,
  onSelectAgeBand,
  className = '',
  showDetails = true
}) => {
  const currentBand = AGE_BANDS.find(b => b.id === selectedAgeBand) || AGE_BANDS[1];

  return (
    <div className={`w-full ${className}`}>
      {/* Scrollable Pill Container */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-0.5">
        <div className="flex items-center gap-2 min-w-max">
          {AGE_BANDS.map((band) => {
            const isSelected = band.id === selectedAgeBand;
            return (
              <button
                key={band.id}
                onClick={() => onSelectAgeBand(band.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all transform active:scale-95 border ${
                  isSelected
                    ? `${band.activeBg} border-transparent scale-105`
                    : 'bg-white/90 text-slate-700 hover:bg-slate-100 border-slate-200 shadow-2xs'
                }`}
                title={`${band.label} (${band.ageRange})`}
              >
                <span className="text-base leading-none">{band.icon}</span>
                <div className="text-left leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold">{band.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                        isSelected
                          ? 'bg-white/25 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {band.ageRange}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mini Active Context Banner if enabled */}
      {showDetails && (
        <div className="mt-2.5 px-3.5 py-2 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg shrink-0">{currentBand.icon}</span>
            <div className="truncate">
              <p className="font-extrabold text-slate-900 truncate">
                {currentBand.label} <span className="text-slate-400 font-normal">({currentBand.ageRange})</span>
              </p>
              <p className="text-[11px] text-slate-500 truncate">{currentBand.tagline}</p>
            </div>
          </div>
          <span className="shrink-0 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            Active Filter
          </span>
        </div>
      )}
    </div>
  );
};
