import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Copy,
  Check,
  Mic,
  Camera,
  WifiOff,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface AndroidInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidInstallModal: React.FC<AndroidInstallModalProps> = ({ isOpen, onClose }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showDirectInstructions, setShowDirectInstructions] = useState(false);

  React.useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  if (!isOpen) return null;

  const handleClose = () => {
    localStorage.setItem('moneewise_android_prompt_dismissed', 'true');
    onClose();
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
      } catch (err) {
        setShowDirectInstructions(true);
      }
    } else {
      setShowDirectInstructions(true);
    }
  };

  const handleCopyUrl = () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-rose-100 space-y-5 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center text-xl shadow-xs">
              🤖
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-base">Android Native & PWA Install</h2>
              <p className="text-xs text-emerald-600 font-semibold">Native Device Access & Mobile App</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Visual */}
        <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-5 rounded-2xl text-white text-center space-y-3 shadow-inner border border-emerald-800/40">
          <div className="w-14 h-14 rounded-2xl bg-rose-600/90 text-white flex items-center justify-center text-3xl mx-auto shadow-md border-2 border-white/20">
            🐢
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-amber-300">MoneeWise Android App</h3>
            <p className="text-xs text-slate-200 mt-0.5">
              Installable as a Progressive Web App (PWA) or Native APK via Capacitor
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 pt-1 text-[11px] font-bold text-emerald-300 bg-emerald-900/40 py-1.5 px-3 rounded-xl max-w-xs mx-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Full Android Device Hardware Access</span>
          </div>
        </div>

        {/* Direct Install Button */}
        <div className="space-y-3">
          <button
            onClick={handleInstallClick}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
          >
            <Download className="w-4.5 h-4.5" />
            <span>{deferredPrompt ? 'Tap to Launch Android System Installer' : 'Install / Add MoneeWise to Android Home Screen'}</span>
          </button>

          {/* Copy URL for Preview / Chrome usage */}
          <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
            <span className="text-[11px] text-slate-600 font-medium truncate flex-1 pl-1">
              {window.location.href}
            </span>
            <button
              onClick={handleCopyUrl}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shrink-0 transition-colors"
            >
              {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedUrl ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>

          {isInstalled && (
            <p className="text-xs font-bold text-emerald-700 text-center bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
              ✓ MoneeWise successfully added to your Android Home Screen!
            </p>
          )}
        </div>

        {/* Interactive Step-by-Step Android Installation Guide */}
        {(showDirectInstructions || !deferredPrompt) && (
          <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200 space-y-3 text-left">
            <p className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-amber-600" />
              <span>Step-by-Step Android Chrome / Mobile Browser Installation:</span>
            </p>

            <ol className="space-y-2 text-xs text-amber-950">
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span>Copy the app URL above or open this link directly in <strong>Google Chrome</strong> or <strong>Samsung Internet</strong> on your Android device.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span>Tap the <strong>3 dots menu</strong> (⋮) in top-right corner of Chrome.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span>Select <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">4</span>
                <span>MoneeWise will launch as a standalone app icon in your Android app drawer!</span>
              </li>
            </ol>
          </div>
        )}

        {/* Native Hardware Capabilities Breakdown */}
        <div className="space-y-2">
          <p className="text-xs font-black text-slate-900 uppercase tracking-wider">
            Confirming Native Android Device Functions Access:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
                <Mic className="w-3.5 h-3.5 text-rose-600" />
                <span>Microphone & Speech</span>
              </div>
              <p className="text-slate-600 leading-tight">
                Real-time native voice recognition for natural conversations with Ajapa AI coach.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
                <Camera className="w-3.5 h-3.5 text-indigo-600" />
                <span>Camera & Media Access</span>
              </div>
              <p className="text-slate-600 leading-tight">
                Capture CSR proof photos, work receipts, and venture art directly from your camera.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
                <WifiOff className="w-3.5 h-3.5 text-amber-600" />
                <span>Offline IndexedDB & Cache</span>
              </div>
              <p className="text-slate-600 leading-tight">
                Saves jar allocations, earnings, and badges locally when internet is disconnected.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
                <Cpu className="w-3.5 h-3.5 text-emerald-600" />
                <span>Capacitor / Android Studio</span>
              </div>
              <p className="text-slate-600 leading-tight">
                Can be wrapped into native `.apk` or `.aab` for direct distribution or Google Play.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

