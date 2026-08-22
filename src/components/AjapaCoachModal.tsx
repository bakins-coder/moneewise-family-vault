import React, { useEffect, useState } from 'react';
import { X, Sparkles, AlertTriangle, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { AjapaCoachMessage } from '../hooks/useAjapaCoach';
import { speakAjapaWisdom, stopAjapaWisdom } from '../utils/textToSpeech';
import { MascotAvatar, getMascotName } from './MascotAvatar';

interface AjapaCoachModalProps {
  message: AjapaCoachMessage | null;
  onClose: () => void;
  onAction: () => void;
  childAge?: number;
  enableVoice?: boolean;
}

export const AjapaCoachModal: React.FC<AjapaCoachModalProps> = ({
  message,
  onClose,
  onAction,
  childAge = 8,
  enableVoice = true
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const mascotName = getMascotName(childAge);

  useEffect(() => {
    if (message && enableVoice) {
      // Auto-speak Ajapa's wisdom advice when modal opens if enabled
      setIsSpeaking(true);
      speakAjapaWisdom(message.message, () => setIsSpeaking(false));
    } else {
      stopAjapaWisdom();
      setIsSpeaking(false);
    }

    return () => {
      stopAjapaWisdom();
    };
  }, [message]);

  if (!message) return null;

  const isMilestone = message.type === 'savings-milestone';

  const toggleVoice = () => {
    if (isSpeaking) {
      stopAjapaWisdom();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakAjapaWisdom(message.message, () => setIsSpeaking(false));
    }
  };

  const handleCloseModal = () => {
    stopAjapaWisdom();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className={`w-full max-w-md rounded-3xl p-6 shadow-2xl border transition-all transform animate-in slide-in-from-bottom-6 duration-300 ${
          isMilestone 
            ? 'bg-gradient-to-b from-amber-50 via-white to-amber-50/60 border-amber-300 text-slate-900' 
            : 'bg-gradient-to-b from-rose-50 via-white to-orange-50/60 border-rose-300 text-slate-900'
        }`}
      >
        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
          <div className="flex items-center gap-3">
            <MascotAvatar childAge={childAge} size="md" showBadge={true} />
            <div>
              <p className="text-[10px] font-extrabold tracking-wider uppercase text-slate-500">
                {mascotName} Financial Coach ({childAge >= 13 ? '13+ Youth' : '0-12 Kids'})
              </p>
              <h3 className="text-base font-extrabold text-slate-900">
                {message.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleVoice}
              className={`p-2 rounded-full transition-all border ${
                isSpeaking
                  ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
              title={isSpeaking ? `Mute ${mascotName} Voice` : `Listen to ${mascotName} Voice`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-rose-600" />}
            </button>

            <button
              onClick={handleCloseModal}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Highlight Banner / Badge */}
        {message.highlightStat && (
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-2xs border">
            {isMilestone ? (
              <span className="bg-amber-100 text-amber-900 border-amber-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                {message.highlightStat}
              </span>
            ) : (
              <span className="bg-rose-100 text-rose-900 border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                {message.highlightStat}
              </span>
            )}
          </div>
        )}

        {/* Body Message */}
        <div className="mt-3 bg-white/80 p-4 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-2xs relative">
          <div className="flex justify-between items-start">
            <span>{message.message}</span>
            <button 
              onClick={toggleVoice}
              className="ml-2 shrink-0 text-rose-600 hover:text-rose-700 p-1 rounded-lg bg-rose-50 flex items-center gap-1 text-[11px] font-extrabold"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex items-center gap-2">
          {message.actionLabel && (
            <button
              onClick={() => {
                stopAjapaWisdom();
                onAction();
              }}
              className={`flex-1 py-3 px-4 rounded-2xl font-extrabold text-xs text-white shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 ${
                isMilestone 
                  ? 'bg-amber-600 hover:bg-amber-700' 
                  : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              <span>{message.actionLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={handleCloseModal}
            className="py-3 px-4 rounded-2xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all active:scale-98"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
