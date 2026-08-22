import React from 'react';
import { TortoiseBankSVG } from './TortoiseBankSVG';
import { Sparkles, ArrowRight, Layers, Building2, ShieldCheck } from 'lucide-react';

interface PatienceShellBankGraphicProps {
  progressPercentage?: number;
  className?: string;
  size?: number | string;
  interactive?: boolean;
  onOpenGallery?: () => void;
  onOpenBank?: () => void;
  onSelectMediumTerm?: () => void;
  onSelectLongTerm?: () => void;
  mediumTermAmount?: number;
  longTermAmount?: number;
  currency?: string;
}

export const PatienceShellBankGraphic: React.FC<PatienceShellBankGraphicProps> = ({
  progressPercentage = 71,
  className = '',
  size = '100%',
  onOpenGallery,
  onOpenBank,
  onSelectMediumTerm,
  onSelectLongTerm,
  mediumTermAmount,
  longTermAmount,
  currency = '$'
}) => {
  return (
    <div className={`relative group flex flex-col items-center justify-center ${className}`}>
      
      {/* External Bank Linked Badge */}
      <div className="mb-2 bg-blue-900/60 border border-blue-400/40 text-blue-200 text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm backdrop-blur-xs">
        <Building2 className="w-3 h-3 text-sky-400" />
        <span>Linked to External Youth Bank (+4.25% APY)</span>
        <ShieldCheck className="w-3 h-3 text-emerald-400" />
      </div>

      {/* Tortoise Bank SVG Graphic */}
      <div className="relative w-full max-w-[340px] flex items-center justify-center">
        <TortoiseBankSVG
          size={320}
          mediumTermAmount={mediumTermAmount}
          longTermAmount={longTermAmount}
          onSlotClick={(slot) => {
            if (slot === 'medium' && onSelectMediumTerm) {
              onSelectMediumTerm();
            } else if (slot === 'long' && onSelectLongTerm) {
              onSelectLongTerm();
            } else if (onOpenGallery) {
              onOpenGallery();
            }
          }}
          currency={currency}
          showCoinAnimation={true}
        />
      </div>

      {/* Dual Slot Interactive Guide / Selector Badges */}
      <div className="grid grid-cols-2 gap-2 w-full max-w-[320px] mt-2">
        <button
          type="button"
          onClick={onSelectMediumTerm || onOpenGallery}
          className="bg-lime-500/20 hover:bg-lime-500/30 border border-lime-400/40 text-lime-100 p-2 rounded-xl text-left transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <div className="flex items-center gap-1 text-[10px] font-black text-lime-300">
            <span>🍃 Slot 1</span>
            <span className="bg-lime-400 text-lime-950 px-1 rounded-xs text-[8px]">MID</span>
          </div>
          <p className="text-xs font-black text-white mt-0.5 truncate">Medium Term</p>
          <p className="text-[9px] text-lime-200/80">Lego Sets, Cameras</p>
        </button>

        <button
          type="button"
          onClick={onSelectLongTerm || onOpenGallery}
          className="bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-100 p-2 rounded-xl text-left transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <div className="flex items-center gap-1 text-[10px] font-black text-sky-300">
            <span>🏔️ Slot 2</span>
            <span className="bg-sky-400 text-sky-950 px-1 rounded-xs text-[8px]">LONG</span>
          </div>
          <p className="text-xs font-black text-white mt-0.5 truncate">Long Term</p>
          <p className="text-[9px] text-sky-200/80">Bikes, STEM Kits</p>
        </button>
      </div>

      {/* Action CTA Buttons */}
      <div className="flex flex-col gap-2 w-full max-w-[320px] mt-3">
        {onOpenBank && (
          <button
            type="button"
            onClick={onOpenBank}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black text-xs py-2.5 px-4 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 border border-blue-400/40"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Transfer to External Bank (+4.25% APY)</span>
          </button>
        )}

        {onOpenGallery && (
          <button
            type="button"
            onClick={onOpenGallery}
            className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2 px-4 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 border border-amber-200"
          >
            <span>🐚 Open Patience Shell & Want Cards</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
