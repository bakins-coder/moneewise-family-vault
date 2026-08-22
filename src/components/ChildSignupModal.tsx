import React, { useState } from 'react';
import { ChildProfile, FamilyGroup } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { GLOBAL_CURRENCIES } from '../utils/currencyUtils';
import { 
  User, 
  Users, 
  Sparkles, 
  X, 
  Heart, 
  MapPin, 
  DollarSign, 
  CheckCircle2, 
  Copy, 
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChildSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  childProfile: ChildProfile;
  familyGroup: FamilyGroup;
  onSaveProfile: (profile: ChildProfile) => void;
  onSaveFamily: (family: FamilyGroup) => void;
}

const HOBBY_OPTIONS = [
  { id: 'gaming', label: '🎮 Gaming', category: 'Tech' },
  { id: 'robotics', label: '🤖 Robotics & STEM', category: 'Tech' },
  { id: 'art', label: '🎨 Art & Drawing', category: 'Creative' },
  { id: 'sports', label: '⚽ Football & Sports', category: 'Active' },
  { id: 'music', label: '🎵 Music & Dance', category: 'Creative' },
  { id: 'reading', label: '📚 Reading & Comics', category: 'Academic' },
  { id: 'cooking', label: '🍕 Cooking & Baking', category: 'Fun' },
  { id: 'animals', label: '🌿 Nature & Animals', category: 'Active' },
  { id: 'entrepreneur', label: '🚀 Mini Business', category: 'Money' }
];

const CURRENCY_OPTIONS = GLOBAL_CURRENCIES;

export const ChildSignupModal = ({
  isOpen,
  onClose,
  childProfile,
  familyGroup,
  onSaveProfile,
  onSaveFamily
}: ChildSignupModalProps) => {
  const [activeTab, setActiveTab] = useState<'demographics' | 'family'>('demographics');

  // Form state
  const [name, setName] = useState(childProfile?.name || 'Maya Johnson');
  const [age, setAge] = useState(childProfile?.age || 10);
  const [country, setCountry] = useState(childProfile?.country || 'United States');
  const [currency, setCurrency] = useState(childProfile?.currency || '$');
  const [favoriteThings, setFavoriteThings] = useState<string[]>(
    childProfile?.favoriteThings?.length ? childProfile.favoriteThings : ['🎮 Gaming', '🤖 Robotics & STEM']
  );
  const [favoriteGoal, setFavoriteGoal] = useState(childProfile?.favoriteGoal || 'Pro STEM Robotics Kit');
  const [learningStyle, setLearningStyle] = useState<ChildProfile['learningStyle']>(
    childProfile?.learningStyle || 'interactive'
  );

  // Family State
  const [familyName, setFamilyName] = useState(familyGroup?.name || 'The Johnson Family Vault');
  const [familyCode, setFamilyCode] = useState(familyGroup?.code || 'FAM-8921');
  const [parentName, setParentName] = useState(familyGroup?.parentName || 'Sarah Johnson');
  const [familyRole, setFamilyRole] = useState<'Child' | 'Sibling' | 'Parent'>(
    childProfile?.familyRole || 'Child'
  );

  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const mascotName = getMascotName(age);
  const isYouth = age >= 13;

  const toggleHobby = (hobbyLabel: string) => {
    if (favoriteThings.includes(hobbyLabel)) {
      setFavoriteThings(favoriteThings.filter(h => h !== hobbyLabel));
    } else {
      setFavoriteThings([...favoriteThings, hobbyLabel]);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(familyCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });

    const updatedProfile: ChildProfile = {
      ...childProfile,
      name,
      age,
      country,
      currency,
      favoriteThings,
      favoriteGoal,
      learningStyle,
      familyRole
    };

    const updatedFamily: FamilyGroup = {
      ...familyGroup,
      name: familyName,
      code: familyCode,
      parentName
    };

    onSaveProfile(updatedProfile);
    onSaveFamily(updatedFamily);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-amber-600 p-4 sm:p-6 text-white flex items-center justify-between relative">
          <div className="flex items-center gap-3.5">
            <MascotAvatar childAge={age} size="lg" showBadge={true} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-white/20 border border-white/30 text-amber-200">
                  Demographic & Family Setup
                </span>
                <span className="text-xs font-bold text-rose-100 hidden sm:inline">
                  {isYouth ? '🎓 Youth Edition (13+)' : '🐢 Kids Edition (0-12)'}
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-white mt-1">
                {name ? `${name}'s Learning Profile` : 'Child Signup & Household'}
              </h2>
              <p className="text-xs text-rose-100">
                Customized for <span className="font-bold text-white">{mascotName}</span> guidance!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-3 gap-3">
          <button
            onClick={() => setActiveTab('demographics')}
            className={`pb-3 text-xs sm:text-sm font-extrabold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'demographics'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>1. Demographics & Preferences</span>
          </button>

          <button
            onClick={() => setActiveTab('family')}
            className={`pb-3 text-xs sm:text-sm font-extrabold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'family'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>2. Family Grouping Vault</span>
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSave} className="p-4 sm:p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          
          {activeTab === 'demographics' ? (
            <>
              {/* Photorealistic Hero Banner */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xs h-32 flex items-end p-4">
                <img 
                  src={
                    isYouth 
                      ? 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80'
                      : 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80'
                  } 
                  alt="Young learners" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                <div className="relative z-10 text-white flex items-center gap-3">
                  <div className="p-1.5 bg-rose-600/90 rounded-xl border border-rose-400/50">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white">
                      {isYouth ? 'Tailored for Teen & Youth Milestones' : 'Fun & Safe Learning for Kids'}
                    </h4>
                    <p className="text-[10px] text-slate-200">
                      We match quiz difficulty, Moneepedia wiki explanations, and mascot tips to age {age}.
                    </p>
                  </div>
                </div>
              </div>

              {/* Name & Age Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name / Preferred Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                    placeholder="e.g. Maya Johnson"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700">Child's Age</label>
                    <span className="text-[10px] font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                      Assigned: {mascotName}
                    </span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="18"
                    value={age}
                    onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                    required
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-rose-700 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Location & Preferred Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-600" />
                    <span>Country / Region</span>
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                    placeholder="e.g. United States, UK, Nigeria, Canada"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-rose-600" />
                    <span>Preferred Currency</span>
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                  >
                    {CURRENCY_OPTIONS.map(c => (
                      <option key={c.code} value={c.symbol}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Favorite Things / Hobbies Multi-Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-600" />
                    <span>Favorite Things & Hobbies</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-normal">Select all that apply</span>
                </label>

                <div className="flex flex-wrap gap-2">
                  {HOBBY_OPTIONS.map((hobby) => {
                    const isSelected = favoriteThings.includes(hobby.label);
                    return (
                      <button
                        type="button"
                        key={hobby.id}
                        onClick={() => toggleHobby(hobby.label)}
                        className={`text-xs px-3 py-1.5 rounded-xl font-bold border transition-all ${
                          isSelected
                            ? 'bg-rose-600 text-white border-rose-500 shadow-xs scale-105'
                            : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {hobby.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dream Savings Goal */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Primary Favorite Savings Dream Goal
                </label>
                <input
                  type="text"
                  value={favoriteGoal}
                  onChange={(e) => setFavoriteGoal(e.target.value)}
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                  placeholder="e.g. New Bicycle, STEM Robotics Kit, College Fund, Gaming Headset"
                />
              </div>

              {/* Preferred Learning Style */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-rose-600" />
                  <span>Preferred Learning Style</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'interactive', label: '🎮 Interactive Games', desc: 'Simulations & games' },
                    { id: 'visual', label: '🎨 Visual Diagrams', desc: 'Charts & Moneepedia' },
                    { id: 'storytelling', label: '📖 Comic Stories', desc: 'Episodes & stories' },
                    { id: 'quizzes', label: '🧩 Quiz Master', desc: 'LMS level tests' }
                  ].map((style) => (
                    <button
                      type="button"
                      key={style.id}
                      onClick={() => setLearningStyle(style.id as any)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        learningStyle === style.id
                          ? 'bg-rose-50 border-rose-500 text-rose-900 font-bold ring-2 ring-rose-300'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <p className="font-extrabold">{style.label}</p>
                      <p className="text-[9px] text-slate-500">{style.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Family Grouping Tab */}
              <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-4 sm:p-5 rounded-2xl border border-purple-700/60 shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-300" />
                    <h3 className="text-sm font-black text-white">Household & Family Vault</h3>
                  </div>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-purple-500/30 text-purple-200 border border-purple-400/30">
                    Grouped Household
                  </span>
                </div>
                <p className="text-xs text-purple-100 leading-relaxed">
                  Family grouping allows parents, children, and siblings to learn together under one shared family vault with combined milestones!
                </p>

                {/* Family Code Card */}
                <div className="bg-purple-950/80 p-3 rounded-xl border border-purple-600/50 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-purple-300 font-bold uppercase tracking-wider">Family Join Code</p>
                    <p className="text-base font-black text-amber-300 font-mono">{familyCode}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold transition-all border border-purple-500"
                  >
                    {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
              </div>

              {/* Family Vault Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Family Vault Name</label>
                  <input
                    type="text"
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                    placeholder="e.g. The Johnson Family Vault"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Parent / Guardian Name</label>
                    <input
                      type="text"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                      placeholder="e.g. Sarah Johnson"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Child's Household Role</label>
                    <select
                      value={familyRole}
                      onChange={(e) => setFamilyRole(e.target.value as any)}
                      className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-rose-500"
                    >
                      <option value="Child">Child (Primary Learner)</option>
                      <option value="Sibling">Sibling</option>
                      <option value="Parent">Parent / Coach</option>
                    </select>
                  </div>
                </div>

                {/* Linked Family Household Members List */}
                <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Linked Family Members ({familyGroup.members?.length || 2})</span>
                    </h4>
                    <span className="text-[10px] text-slate-500 font-bold">Shared Vault Active</span>
                  </div>

                  <div className="space-y-2">
                    {familyGroup.members?.map((m) => (
                      <div key={m.id} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                        <div className="flex items-center gap-2.5">
                          <img src={m.avatarUrl} alt={m.name} className="w-8 h-8 rounded-full object-cover border border-slate-300" />
                          <div>
                            <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                              <span>{m.name}</span>
                              <span className="text-[9px] font-bold px-2 py-0.2 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                                {m.role} ({m.age} y/o)
                              </span>
                            </p>
                            <p className="text-[10px] text-slate-500">Level {m.level} Scholar</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-xs font-black text-emerald-600">${m.totalSaved.toFixed(2)}</p>
                          <p className="text-[9px] text-slate-400 font-bold">Total Saved</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Submit Action Bar */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-2 rounded-xl transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save Demographic Profile & Vault</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
