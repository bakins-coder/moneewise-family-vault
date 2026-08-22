import React, { useState } from 'react';
import { X, Printer, Award, Sparkles, CheckCircle2, ShieldCheck, Share2 } from 'lucide-react';
import { Badge } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';

interface WisdomCertificateModalProps {
  badge: Badge | null;
  isOpen: boolean;
  onClose: () => void;
  childAge?: number;
}

export const WisdomCertificateModal: React.FC<WisdomCertificateModalProps> = ({
  badge,
  isOpen,
  onClose,
  childAge = 8
}) => {
  const mascotName = getMascotName(childAge);
  const [explorerName, setExplorerName] = useState('Young Money Explorer');
  const [isEditingName, setIsEditingName] = useState(false);

  if (!isOpen || !badge) return null;

  const handlePrint = () => {
    window.print();
  };

  const today = badge.unlockedDate 
    ? badge.unlockedDate 
    : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const skills = badge.certificateSkills || [
    'Financial Allocation System Mastery',
    'Self-Control & 24-Hour Wait Rule',
    'Goal Sinking Fund Discipline'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border-2 border-amber-300 space-y-6 max-h-[95vh] overflow-y-auto relative print:border-none print:shadow-none print:p-2 print:max-w-none">
        
        {/* Modal Close & Print Action Bar (Hidden on Print) */}
        <div className="flex items-center justify-between border-b pb-3 print:hidden">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full border border-amber-200">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Ajapa Wisdom Official Certificate</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-all active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Download Certificate</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE CERTIFICATE FRAME */}
        <div className="bg-gradient-to-br from-amber-50/90 via-white to-amber-50/60 border-8 border-double border-amber-400 p-6 sm:p-10 rounded-3xl text-center space-y-6 relative overflow-hidden shadow-inner print:border-8 print:p-8">
          
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-2 left-2 text-2xl text-amber-400 select-none">⚜</div>
          <div className="absolute top-2 right-2 text-2xl text-amber-400 select-none">⚜</div>
          <div className="absolute bottom-2 left-2 text-2xl text-amber-400 select-none">⚜</div>
          <div className="absolute bottom-2 right-2 text-2xl text-amber-400 select-none">⚜</div>

          {/* Certificate Header */}
          <div className="space-y-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 text-white text-3xl shadow-md border-2 border-white mb-2">
              🐢
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-wider uppercase font-serif">
              MONEEWISE AJAPA ACADEMY
            </h1>
            <p className="text-xs font-extrabold uppercase text-amber-800 tracking-widest border-b border-amber-200 pb-2 max-w-xs mx-auto">
              Certificate of Financial Wisdom
            </p>
          </div>

          {/* Recipient Section */}
          <div className="space-y-2">
            <p className="text-xs text-slate-600 italic font-serif">This official certificate is proudly conferred upon</p>
            
            {isEditingName ? (
              <div className="flex items-center justify-center gap-2 max-w-xs mx-auto print:hidden">
                <input
                  type="text"
                  value={explorerName}
                  onChange={(e) => setExplorerName(e.target.value)}
                  className="text-center font-extrabold text-xl text-rose-700 border-b-2 border-rose-600 focus:outline-none bg-amber-50/50 px-2 py-1 w-full"
                />
                <button
                  onClick={() => setIsEditingName(false)}
                  className="text-xs font-bold bg-emerald-600 text-white px-2 py-1 rounded-lg"
                >
                  Save
                </button>
              </div>
            ) : (
              <div 
                onClick={() => setIsEditingName(true)}
                title="Click to edit child's name"
                className="cursor-pointer group inline-block font-extrabold text-2xl sm:text-3xl text-rose-700 border-b-2 border-slate-900 px-6 py-1 hover:bg-amber-100/50 rounded-lg transition-colors"
              >
                <span>{explorerName}</span>
                <span className="text-[10px] text-slate-400 ml-2 group-hover:inline hidden print:hidden">(click to edit)</span>
              </div>
            )}

            <p className="text-xs text-slate-700 font-medium max-w-lg mx-auto pt-2 leading-relaxed">
              For completing <strong className="text-slate-900 font-extrabold">{badge.certificateTitle || badge.title}</strong>, mastering key money allocation habits, and demonstrating wisdom with money!
            </p>
          </div>

          {/* Skills Mastered Box */}
          <div className="bg-white/80 border border-amber-200/80 p-4 rounded-2xl max-w-lg mx-auto shadow-2xs space-y-2 text-left">
            <p className="text-[11px] font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Competencies & Core Skills Mastered:</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 font-medium">
              {skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Golden Seal & Signatures */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-amber-200/80 text-xs">
            {/* Signature 1 */}
            <div className="text-center sm:text-left space-y-1">
              <p className="font-extrabold text-slate-900 border-b border-slate-400 pb-0.5">Chief Money Coach</p>
              <p className="text-[10px] text-slate-500">Parent / Guardian Certification</p>
            </div>

            {/* Official Seal Emblem */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 text-amber-950 flex flex-col items-center justify-center p-1 shadow-md border-2 border-amber-600 shrink-0 font-bold text-[9px] uppercase tracking-tighter">
              <Award className="w-6 h-6 text-amber-900" />
              <span>OFFICIAL SEAL</span>
            </div>

            {/* Signature 2 */}
            <div className="text-center sm:text-right space-y-1">
              <p className="font-extrabold text-rose-700 border-b border-rose-600 pb-0.5 font-serif text-sm">{mascotName} The Wise Tortoise 🐢</p>
              <p className="text-[10px] text-slate-500">MoneeWise Mascot & Master Guide ({childAge >= 13 ? '13+ Youth' : '0-12 Kids'})</p>
            </div>
          </div>

          {/* Date & Registry ID */}
          <div className="pt-2 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>Date Issued: {today}</span>
            <span>Registry ID: MW-AJAPA-WSDM-{badge.levelNumber || 'XP'}-2026</span>
          </div>

        </div>

        {/* Footer Modal Action Buttons */}
        <div className="flex items-center justify-between print:hidden">
          <p className="text-xs text-slate-500">
            💡 Tip: Click "Print" to save as PDF or print on cardstock!
          </p>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95"
          >
            Close Certificate
          </button>
        </div>

      </div>
    </div>
  );
};
