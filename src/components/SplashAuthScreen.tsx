import React, { useState } from 'react';
import { MoneewiseSpinningLogo } from './MoneewiseSpinningLogo';
import { ChildProfile, FamilyGroup } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  User, 
  ShieldCheck, 
  Award, 
  Coins, 
  Star, 
  Zap, 
  Compass, 
  Heart, 
  Lock,
  Globe,
  PartyPopper
} from 'lucide-react';

interface SplashAuthScreenProps {
  onLoginSuccess: (profile: ChildProfile, isParent: boolean) => void;
  onDismiss: () => void;
  currentProfile: ChildProfile;
}

export const SplashAuthScreen: React.FC<SplashAuthScreenProps> = ({
  onLoginSuccess,
  onDismiss,
  currentProfile
}) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [isJumping, setIsJumping] = useState(false);
  const [jumpingAvatar, setJumpingAvatar] = useState<string | null>(null);

  // Sign In State
  const [selectedRole, setSelectedRole] = useState<'kid' | 'teen' | 'parent'>('kid');
  const [signInUsername, setSignInUsername] = useState('');
  const [signInPin, setSignInPin] = useState('');

  // Sign Up State
  const [signUpName, setSignUpName] = useState('');
  const [signUpAge, setSignUpAge] = useState<number>(10);
  const [signUpRole, setSignUpRole] = useState<'Kid Explorer' | 'Teen Entrepreneur' | 'Parent Coach'>('Kid Explorer');
  const [signUpCountry, setSignUpCountry] = useState('United States');
  const [signUpCurrency, setSignUpCurrency] = useState('$');
  const [signUpGoal, setSignUpGoal] = useState('Pro STEM Robotics Kit');
  const [signUpFamilyCode, setSignUpFamilyCode] = useState('FAM-8921');
  const [selectedAvatarId, setSelectedAvatarId] = useState('ajapa_hero');

  const avatarOptions = [
    { id: 'ajapsi_star', name: 'Ajapsi Kids Guide', icon: '🐢', desc: 'Mascot for Children (Ages 0-12)', bg: 'bg-amber-500' },
    { id: 'ajapa_hero', name: 'Ajapa Wise Scholar', icon: '🎓', desc: 'Mascot for 13 & Older (Youth & Teens)', bg: 'bg-indigo-600' },
    { id: 'maya_kid', name: 'Explorer Kid', icon: '🎒', desc: 'Ages 5-12 Adventurer', bg: 'bg-rose-500' },
    { id: 'lucas_teen', name: 'Teen Entrepreneur', icon: '💻', desc: 'Ages 13-17 VA & Crafter', bg: 'bg-blue-600' },
    { id: 'sarah_parent', name: 'Parent Coach', icon: '👑', desc: 'Family Vault Guardian', bg: 'bg-slate-800' }
  ];

  // Trigger heel-click jump animation
  const triggerHeelClick = (avatarName?: string) => {
    setJumpingAvatar(avatarName || 'all');
    setIsJumping(true);
    setTimeout(() => {
      setIsJumping(false);
      setJumpingAvatar(null);
    }, 1200);
  };

  const handleQuickSignIn = (role: 'kid' | 'teen' | 'parent') => {
    triggerHeelClick();
    setTimeout(() => {
      if (role === 'parent') {
        const parentProf: ChildProfile = {
          ...currentProfile,
          name: 'Sarah Johnson (Parent)',
          familyRole: 'Parent Guardian'
        };
        onLoginSuccess(parentProf, true);
      } else if (role === 'teen') {
        const teenProf: ChildProfile = {
          ...currentProfile,
          name: 'Lucas Johnson',
          age: 15,
          favoriteGoal: 'First Laptop & VA Business',
          familyRole: 'Teen Entrepreneur'
        };
        onLoginSuccess(teenProf, false);
      } else {
        onLoginSuccess(currentProfile, false);
      }
    }, 900);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpName.trim()) return;

    triggerHeelClick();

    const newProfile: ChildProfile = {
      id: `child-${Date.now()}`,
      name: signUpName.trim(),
      age: signUpAge,
      country: signUpCountry,
      currency: signUpCurrency,
      favoriteThings: ['🎮 Gaming & Tech', '🌱 Financial Growth', '⭐ Shell Rewards'],
      favoriteGoal: signUpGoal,
      learningStyle: 'interactive',
      avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
      familyId: 'fam-custom',
      familyName: `The ${signUpName.trim().split(' ')[0]}'s Family Vault`,
      familyRole: signUpRole === 'Parent Coach' ? 'Parent' : 'Child'
    };

    setTimeout(() => {
      onLoginSuccess(newProfile, signUpRole === 'Parent Coach');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white overflow-y-auto flex flex-col min-h-screen font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Background Animated Sky & Landscape */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-900 via-indigo-950 to-slate-950 opacity-90 pointer-events-none" />
      
      {/* Floating Sparkles & Coins in Sky */}
      <div className="absolute top-10 left-10 text-amber-300 animate-bounce opacity-40">🪙</div>
      <div className="absolute top-20 right-16 text-yellow-300 animate-pulse opacity-50 text-2xl">✨</div>
      <div className="absolute top-1/3 left-1/4 text-emerald-400 animate-ping opacity-20">⭐</div>

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 py-6 flex flex-col justify-between min-h-screen">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            {/* Spinning MoneeWise Logo */}
            <MoneewiseSpinningLogo size="sm" isSpinning={true} onClick={() => triggerHeelClick('logo')} />
            <div>
              <h1 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent tracking-tight">
                MoneeWise • Stewardship for the AI Generation
              </h1>
              <p className="text-xs text-amber-200/90 font-medium">
                The smart app, 5-jar digital vault, and AI tutor for kids & teens (ajapasworld.com)
              </p>
            </div>
          </div>

          <button
            onClick={onDismiss}
            className="text-xs font-extrabold text-slate-950 bg-gradient-to-r from-orange-400 to-rose-500 hover:from-orange-300 hover:to-rose-400 px-4 py-2 rounded-full shadow-md transition-all border border-orange-200"
          >
            Enter the Wise World (Try for Free) ➔
          </button>
        </div>

        {/* Center Grid Section: Road Path Scene on Left, Auth Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6 items-center">
          
          {/* LEFT 7 COLS: The Perspective Road Path & Success Signboard Scene with Heel-Click Jumping Avatars */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative bg-slate-900/60 backdrop-blur-md rounded-3xl p-6 border border-amber-500/30 shadow-2xl overflow-hidden min-h-[440px]">
            
            {/* Background Hills & Stars */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-950/80 to-slate-950 pointer-events-none" />
            
            {/* Success Signboard at Top Right of the Road */}
            <div className="relative z-20 mb-4 self-center sm:self-end sm:mr-8 text-center animate-pulse">
              <div className="bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 text-slate-950 px-6 py-3 rounded-2xl shadow-[0_8px_0_0_#047857] border-4 border-amber-300 font-black text-xl sm:text-2xl tracking-wider flex items-center gap-2 transform -rotate-2">
                <span>🏆</span>
                <span>SUCCESSVILLE</span>
                <span>🌟</span>
              </div>
              <div className="w-4 h-12 bg-amber-700 mx-auto shadow-inner border-x border-amber-900" />
              <div className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs -mt-2 inline-block">
                FINANCIAL FREEDOM 100 KM
              </div>
            </div>

            {/* Winding 3D Road Path Visual */}
            <div className="relative w-full h-48 sm:h-56 my-2 flex items-end justify-center">
              {/* Perspective Road Canvas */}
              <svg viewBox="0 0 500 200" className="absolute inset-0 w-full h-full overflow-visible">
                {/* Winding Road Polygon */}
                <path 
                  d="M 50 190 Q 180 150 250 110 T 380 30 L 420 30 Q 300 130 110 200 Z" 
                  fill="url(#roadGrad)" 
                  stroke="#fbbf24" 
                  strokeWidth="3"
                />
                <defs>
                  <linearGradient id="roadGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="50%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                {/* Road Dashed Center Line */}
                <path 
                  d="M 80 190 Q 190 145 255 105 T 395 30" 
                  stroke="#f59e0b" 
                  strokeWidth="3" 
                  strokeDasharray="10 8" 
                  fill="none"
                />
              </svg>

              {/* AVATARS WALKING ON THE ROAD PATH & HEEL-CLICK JUMPING */}
              <div className="relative z-30 w-full flex items-end justify-around px-2 sm:px-8 pb-4">
                
                {/* 1. Ajapsi Kids Mascot (0-12) */}
                <div 
                  className={`flex flex-col items-center cursor-pointer transition-transform duration-500 delay-100 ${
                    isJumping ? '-translate-y-20 scale-125 -rotate-6' : 'hover:-translate-y-2'
                  }`}
                  onClick={() => triggerHeelClick('Ajapsi')}
                >
                  {isJumping && (
                    <div className="absolute -top-8 text-amber-300 font-black text-xs animate-bounce bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full shadow-lg border border-amber-200">
                      🐢 Ajapsi YAY!
                    </div>
                  )}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-500/20 rounded-full border-2 border-amber-400 flex items-center justify-center text-3xl sm:text-4xl shadow-xl backdrop-blur-xs">
                    🐢
                  </div>
                  <div className={`flex gap-1 text-xs mt-1 transition-all ${isJumping ? '-rotate-45 font-black text-amber-300' : ''}`}>
                    <span>👟</span>
                    <span>👟</span>
                  </div>
                  <span className="text-[10px] font-black text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded-full border border-amber-500/30">
                    Ajapsi (Kids 0-12)
                  </span>
                </div>

                {/* 2. Ajapa Wise Scholar Mascot (13+ Youth) */}
                <div 
                  className={`flex flex-col items-center cursor-pointer transition-transform duration-500 ${
                    isJumping ? '-translate-y-16 scale-125 rotate-6' : 'hover:-translate-y-2'
                  }`}
                  onClick={() => triggerHeelClick('Ajapa')}
                >
                  {/* Heel Click Sparkle Burst */}
                  {isJumping && (
                    <div className="absolute -top-8 text-indigo-300 font-black text-xs animate-bounce bg-indigo-600 text-white px-2 py-0.5 rounded-full shadow-lg border border-indigo-400">
                      🎓 Ajapa Heel Click!
                    </div>
                  )}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-500/20 rounded-full border-2 border-indigo-400 flex items-center justify-center text-3xl sm:text-4xl shadow-xl backdrop-blur-xs relative">
                    🎓
                    <span className="absolute -bottom-1 -right-1 text-xs">👓</span>
                  </div>
                  {/* Animated Heels Clicking legs */}
                  <div className={`flex gap-1 text-xs mt-1 transition-all ${isJumping ? 'rotate-45 font-black text-indigo-300' : ''}`}>
                    <span>👞</span>
                    <span>👞</span>
                  </div>
                  <span className="text-[10px] font-black text-indigo-300 bg-slate-900/80 px-2 py-0.5 rounded-full border border-indigo-500/30">
                    Ajapa (Youth 13+)
                  </span>
                </div>

                {/* 3. Explorer Kid Avatar */}
                <div 
                  className={`flex flex-col items-center cursor-pointer transition-transform duration-500 delay-200 ${
                    isJumping ? '-translate-y-16 scale-125 rotate-12' : 'hover:-translate-y-2'
                  }`}
                  onClick={() => triggerHeelClick('Kid Explorer')}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-500/20 rounded-full border-2 border-amber-400 flex items-center justify-center text-3xl sm:text-4xl shadow-xl backdrop-blur-xs">
                    🎒
                  </div>
                  <div className={`flex gap-1 text-xs mt-1 transition-all ${isJumping ? 'rotate-45 font-black text-amber-300' : ''}`}>
                    <span>👟</span>
                    <span>👟</span>
                  </div>
                  <span className="text-[10px] font-black text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded-full border border-amber-500/30">
                    Kid Explorer
                  </span>
                </div>

                {/* 4. Teen Entrepreneur */}
                <div 
                  className={`flex flex-col items-center cursor-pointer transition-transform duration-500 delay-300 ${
                    isJumping ? '-translate-y-20 scale-125 -rotate-12' : 'hover:-translate-y-2'
                  }`}
                  onClick={() => triggerHeelClick('Teen VA')}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-indigo-500/20 rounded-full border-2 border-indigo-400 flex items-center justify-center text-3xl sm:text-4xl shadow-xl backdrop-blur-xs">
                    💻
                  </div>
                  <div className={`flex gap-1 text-xs mt-1 transition-all ${isJumping ? '-rotate-45 font-black text-indigo-300' : ''}`}>
                    <span>👟</span>
                    <span>👟</span>
                  </div>
                  <span className="text-[10px] font-black text-indigo-300 bg-slate-900/80 px-2 py-0.5 rounded-full border border-indigo-500/30">
                    Teen VA
                  </span>
                </div>

                {/* 5. Parent Coach */}
                <div 
                  className={`flex flex-col items-center cursor-pointer transition-transform duration-500 delay-150 ${
                    isJumping ? '-translate-y-14 scale-110 rotate-3' : 'hover:-translate-y-2'
                  }`}
                  onClick={() => triggerHeelClick('Parent Coach')}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-cyan-500/20 rounded-full border-2 border-cyan-400 flex items-center justify-center text-3xl sm:text-4xl shadow-xl backdrop-blur-xs">
                    👑
                  </div>
                  <div className={`flex gap-1 text-xs mt-1 transition-all ${isJumping ? 'rotate-12 font-black text-cyan-300' : ''}`}>
                    <span>👞</span>
                    <span>👞</span>
                  </div>
                  <span className="text-[10px] font-black text-cyan-300 bg-slate-900/80 px-2 py-0.5 rounded-full border border-cyan-500/30">
                    Parent Coach
                  </span>
                </div>

              </div>
            </div>

            {/* Interactive Heel Click Button */}
            <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => triggerHeelClick()}
                className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 px-4 py-2 rounded-xl font-black text-xs shadow-lg transition-all active:scale-95 flex items-center gap-2 border border-amber-200 cursor-pointer"
              >
                <PartyPopper className="w-4 h-4" />
                <span>Click Heels & Jump to Success!</span>
              </button>
              <span className="text-[11px] text-amber-200/80 font-medium">
                Tap any avatar to jump!
              </span>
            </div>

          </div>

          {/* RIGHT 5 COLS: Sign In / Sign Up Form Card */}
          <div className="lg:col-span-5 bg-slate-900/90 backdrop-blur-xl border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl relative">
            
            {/* Header Tabs */}
            <div className="flex bg-slate-950 p-1 rounded-2xl border border-white/10 mb-5">
              <button
                type="button"
                onClick={() => setTab('signin')}
                className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  tab === 'signin'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('signup')}
                className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  tab === 'signup'
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Join Club (Sign Up)</span>
              </button>
            </div>

            {/* TAB 1: SIGN IN */}
            {tab === 'signin' && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-lg font-black text-amber-300">Welcome Back, Club Member!</h2>
                  <p className="text-xs text-slate-300">
                    Select your family profile to log in immediately or enter credentials:
                  </p>
                </div>

                {/* Quick Profile Selectors */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400/90">
                    Quick One-Tap Member Access:
                  </span>

                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('kid')}
                    className="w-full bg-slate-800/90 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-400 p-3 rounded-2xl text-left transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">
                        🎒
                      </div>
                      <div>
                        <div className="font-extrabold text-xs text-white group-hover:text-amber-300">
                          Maya Johnson (Kid Explorer)
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Age 10 • Goal: Pro STEM Robotics Kit
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('teen')}
                    className="w-full bg-slate-800/90 hover:bg-slate-800 border border-indigo-500/30 hover:border-indigo-400 p-3 rounded-2xl text-left transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400 flex items-center justify-center text-xl">
                        💻
                      </div>
                      <div>
                        <div className="font-extrabold text-xs text-white group-hover:text-indigo-300">
                          Lucas Johnson (Teen VA & Crafts)
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Age 15 • Teen Wares & Services Seller
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('parent')}
                    className="w-full bg-slate-800/90 hover:bg-slate-800 border border-slate-600 hover:border-slate-400 p-3 rounded-2xl text-left transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-700 border border-slate-500 flex items-center justify-center text-xl">
                        👑
                      </div>
                      <div>
                        <div className="font-extrabold text-xs text-white group-hover:text-amber-300">
                          Sarah Johnson (Parent Coach Mode)
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Full Parental Controls & Reward Coupons
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Custom Username & PIN Form */}
                <div className="border-t border-white/10 pt-3 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold text-slate-300">Username or ID</label>
                      <input
                        type="text"
                        placeholder="e.g. MayaExplorer"
                        value={signInUsername}
                        onChange={(e) => setSignInUsername(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-300">Family PIN Code</label>
                      <input
                        type="password"
                        placeholder="****"
                        value={signInPin}
                        onChange={(e) => setSignInPin(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickSignIn('kid')}
                    className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 py-3 rounded-2xl font-black text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer border-b-2 border-amber-600"
                  >
                    <span>Sign In & Enter Club</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

            {/* TAB 2: SIGN UP */}
            {tab === 'signup' && (
              <form onSubmit={handleSignUpSubmit} className="space-y-3">
                <div className="space-y-0.5">
                  <h2 className="text-base font-black text-amber-300">Join Ajapasworld Moneewise Club!</h2>
                  <p className="text-[11px] text-slate-300">
                    Create your profile & get <span className="text-amber-400 font-bold">+100 Shell Bonus Points</span>
                  </p>
                </div>

                {/* Role Picker */}
                <div>
                  <label className="text-[10px] font-bold text-slate-300 block mb-1">Select Role</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { role: 'Kid Explorer', label: '🧒 Kid (5-12)' },
                      { role: 'Teen Entrepreneur', label: '🚀 Teen (13-17)' },
                      { role: 'Parent Coach', label: '👨‍👩‍👧 Parent' }
                    ].map((item) => (
                      <button
                        key={item.role}
                        type="button"
                        onClick={() => setSignUpRole(item.role as any)}
                        className={`py-1.5 px-2 rounded-xl text-[10px] font-black border transition-all ${
                          signUpRole === item.role
                            ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-xs'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Age */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-300">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Leo Vance"
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-300">Age</label>
                    <input
                      type="number"
                      min={4}
                      max={99}
                      value={signUpAge}
                      onChange={(e) => setSignUpAge(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Country & Currency */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-300">Country</label>
                    <select
                      value={signUpCountry}
                      onChange={(e) => setSignUpCountry(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                    >
                      <option value="United States">🇺🇸 United States</option>
                      <option value="United Kingdom">🇬🇧 United Kingdom</option>
                      <option value="Canada">🇨🇦 Canada</option>
                      <option value="Nigeria">🇳🇬 Nigeria</option>
                      <option value="India">🇮🇳 India</option>
                      <option value="Australia">🇦🇺 Australia</option>
                      <option value="Global">🌐 Global International</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-300">Currency Symbol</label>
                    <select
                      value={signUpCurrency}
                      onChange={(e) => setSignUpCurrency(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                    >
                      <option value="$">$ USD / CAD / AUD</option>
                      <option value="£">£ GBP Pound</option>
                      <option value="€">€ EUR Euro</option>
                      <option value="₦">₦ NGN Naira</option>
                      <option value="₹">₹ INR Rupee</option>
                    </select>
                  </div>
                </div>

                {/* Favorite Goal & Family Vault Code */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-300">Primary Goal</label>
                    <input
                      type="text"
                      placeholder="e.g. STEM Robotics Kit"
                      value={signUpGoal}
                      onChange={(e) => setSignUpGoal(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-300">Family Vault Code</label>
                    <input
                      type="text"
                      placeholder="FAM-8921"
                      value={signUpFamilyCode}
                      onChange={(e) => setSignUpFamilyCode(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Avatar Picker */}
                <div>
                  <label className="text-[10px] font-bold text-slate-300 block mb-1">Choose Mascot Avatar</label>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {avatarOptions.map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setSelectedAvatarId(av.id)}
                        className={`p-2 rounded-xl flex items-center gap-1.5 border shrink-0 transition-all ${
                          selectedAvatarId === av.id
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        }`}
                      >
                        <span className="text-lg">{av.icon}</span>
                        <span className="text-[10px] font-bold">{av.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full mt-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 py-3 rounded-2xl font-black text-xs shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer border-b-2 border-amber-600"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Join Club & Launch to Success!</span>
                </button>
              </form>
            )}

            {/* Bottom Footer Safeguard Badge */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                COPPA Compliant & Parent Safeguarded
              </span>
              <span className="text-amber-400 font-bold">
                Ajapasworld Moneewise Club
              </span>
            </div>

          </div>

        </div>

        {/* Bottom Feature Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 border-t border-white/10 pt-4 text-center">
          <div className="bg-white/5 p-2.5 rounded-2xl border border-white/5">
            <span className="text-amber-300 font-extrabold text-xs block">6 Jars Money System</span>
            <span className="text-[10px] text-slate-400">Give, Play, Save, Invest, Learn, Necessities</span>
          </div>
          <div className="bg-white/5 p-2.5 rounded-2xl border border-white/5">
            <span className="text-emerald-300 font-extrabold text-xs block">Ajapa AI Voice Coach</span>
            <span className="text-[10px] text-slate-400">Natural spoken language financial lessons</span>
          </div>
          <div className="bg-white/5 p-2.5 rounded-2xl border border-white/5">
            <span className="text-indigo-300 font-extrabold text-xs block">Teen Marketplace & VAs</span>
            <span className="text-[10px] text-slate-400">Youth crafts & virtual assistant gigs</span>
          </div>
          <div className="bg-white/5 p-2.5 rounded-2xl border border-white/5">
            <span className="text-pink-300 font-extrabold text-xs block">Vouchers & Bank Linking</span>
            <span className="text-[10px] text-slate-400">Target, Domino's, Chase, Revolut, Greenlight</span>
          </div>
        </div>

      </div>

    </div>
  );
};
