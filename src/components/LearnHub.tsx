import React, { useState } from 'react';
import { Episode, Badge } from '../types';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { 
  Tv, 
  Play, 
  Lock, 
  CheckCircle2, 
  X, 
  Sparkles, 
  Award,
  HelpCircle,
  GraduationCap,
  Crown,
  Printer,
  ShieldCheck,
  ChevronRight,
  Volume2,
  Trophy,
  Medal,
  Star,
  Flame,
  Heart,
  Scale,
  FileText,
  Target,
  Camera,
  Users,
  Coins,
  Shield,
  PartyPopper,
  Sparkle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LearnHubProps {
  episodes: Episode[];
  badges: Badge[];
  onCompleteEpisode: (episodeId: number) => void;
  onOpenCertificate: (badge: Badge) => void;
  childAge?: number;
  initialSubTab?: 'episodes' | 'hall-of-fame';
}

export const LearnHub: React.FC<LearnHubProps> = ({
  episodes,
  badges,
  onCompleteEpisode,
  onOpenCertificate,
  childAge = 8,
  initialSubTab = 'episodes'
}) => {
  const mascotName = getMascotName(childAge);
  const [subTab, setSubTab] = useState<'episodes' | 'hall-of-fame'>(initialSubTab);
  const [hallFilter, setHallFilter] = useState<'all' | 'certificates' | 'skills' | 'trophies'>('all');
  const [activeEpisode, setActiveEpisode] = useState<Episode | null>(null);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [celebratedBadgeId, setCelebratedBadgeId] = useState<string | null>(null);

  // Group episodes by Level
  const level1Eps = episodes.filter(e => e.id >= 1 && e.id <= 4);
  const level2Eps = episodes.filter(e => e.id >= 5 && e.id <= 8);
  const level3Eps = episodes.filter(e => e.id >= 9 && e.id <= 12);

  const level1Completed = level1Eps.every(e => e.completed);
  const level2Completed = level2Eps.every(e => e.completed);
  const level3Completed = level3Eps.every(e => e.completed);

  const level1Badge = badges.find(b => b.id === 'level-1-wisdom');
  const level2Badge = badges.find(b => b.id === 'level-2-wisdom');
  const level3Badge = badges.find(b => b.id === 'level-3-wisdom');

  const unlockedBadgesCount = badges.filter(b => b.unlocked).length;
  const totalBadgesCount = badges.length;
  const completionPercentage = Math.round((unlockedBadgesCount / totalBadgesCount) * 100);

  // Multi-burst celebratory confetti
  const triggerCelebrationConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f59e0b', '#10b981', '#6366f1', '#ec4899', '#eab308']
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f59e0b', '#10b981', '#6366f1', '#ec4899', '#eab308']
      });
    }, 200);
  };

  const handleOpenEpisode = (ep: Episode) => {
    if (!ep.unlocked) return;
    setActiveEpisode(ep);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
  };

  const handleQuizSubmit = () => {
    if (selectedQuizOption === null || !activeEpisode) return;
    setQuizSubmitted(true);

    if (selectedQuizOption === activeEpisode.quiz.correctIndex) {
      triggerCelebrationConfetti();
      onCompleteEpisode(activeEpisode.id);
      speakAjapaWisdom(`Correct! ${activeEpisode.quiz.explanation}`);
    } else {
      speakAjapaWisdom(`Not quite! The correct answer is ${activeEpisode.quiz.options[activeEpisode.quiz.correctIndex]}`);
    }
  };

  const handleItemTap = (badge: Badge) => {
    if (badge.unlocked) {
      setCelebratedBadgeId(badge.id);
      triggerCelebrationConfetti();
      speakAjapaWisdom(`Hooray! Congratulations on earning your ${badge.title}! You are a true MoneeWise Champion!`);
      setTimeout(() => {
        setCelebratedBadgeId(null);
      }, 1500);
      onOpenCertificate(badge);
    } else {
      speakAjapaWisdom(`Keep going! ${badge.description}`);
    }
  };

  const renderBadgeIcon = (iconName: string, className = "w-6 h-6") => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Crown': return <Crown className={className} />;
      case 'CheckCircle':
      case 'CheckCircle2': return <CheckCircle2 className={className} />;
      case 'Heart': return <Heart className={className} />;
      case 'Scale': return <Scale className={className} />;
      case 'FileText': return <FileText className={className} />;
      case 'Target': return <Target className={className} />;
      case 'Camera': return <Camera className={className} />;
      case 'Users': return <Users className={className} />;
      case 'Trophy': return <Trophy className={className} />;
      case 'Shield': return <ShieldCheck className={className} />;
      case 'Coins': return <Coins className={className} />;
      default: return <Award className={className} />;
    }
  };

  // Filtered badges for Hall of Fame
  const filteredBadges = badges.filter(badge => {
    if (hallFilter === 'certificates') return badge.category === 'level' || !!badge.certificateTitle;
    if (hallFilter === 'skills') return badge.category === 'assignment';
    if (hallFilter === 'trophies') return badge.category === 'milestone' || badge.id.includes('trophy');
    return true;
  });

  const renderLevelHeader = (
    levelNum: number,
    title: string,
    eps: Episode[],
    isCompleted: boolean,
    badge?: Badge
  ) => {
    const completedCount = eps.filter(e => e.completed).length;
    const totalCount = eps.length;
    const pct = Math.round((completedCount / totalCount) * 100);

    return (
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-900 uppercase">
              Level {levelNum}
            </span>
            <h2 className="font-extrabold text-slate-900 text-base">{title}</h2>
          </div>
          <p className="text-xs text-slate-500">
            {completedCount}/{totalCount} Episodes Passed ({pct}%)
          </p>

          <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div 
              className={`h-full transition-all duration-500 ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted && badge ? (
            <button
              onClick={() => handleItemTap(badge)}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-2xl shadow-md transition-all active:scale-95"
            >
              <Award className="w-4 h-4 text-amber-950" />
              <span>View Level {levelNum} Certificate 🎓</span>
            </button>
          ) : (
            <div className="text-xs text-slate-400 font-medium flex items-center gap-1.5 bg-slate-50 px-3.5 py-2 rounded-2xl border">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>Complete all 4 episodes to unlock Level {levelNum} Certificate</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const getEpisodeCoverImage = (id: number) => {
    const images: Record<number, string> = {
      1: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=500&q=80',
      2: 'https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?auto=format&fit=crop&w=500&q=80',
      3: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=500&q=80',
      4: 'https://images.unsplash.com/photo-1556742049-0a6756285a8a?auto=format&fit=crop&w=500&q=80',
      5: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=500&q=80',
      6: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=500&q=80',
      7: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?auto=format&fit=crop&w=500&q=80',
      8: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80',
      9: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=500&q=80',
      10: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80',
      11: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=500&q=80',
      12: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80'
    };
    return images[id] || images[1];
  };

  const renderEpisodeCard = (ep: Episode) => {
    const coverImage = getEpisodeCoverImage(ep.id);
    return (
      <div
        key={ep.id}
        onClick={() => handleOpenEpisode(ep)}
        className={`p-3.5 sm:p-4 rounded-3xl border transition-all relative overflow-hidden flex flex-col justify-between group ${
          !ep.unlocked
            ? 'bg-slate-100/80 border-slate-200 opacity-60 cursor-not-allowed'
            : ep.completed
            ? 'bg-emerald-50/70 border-emerald-200 hover:shadow-lg cursor-pointer'
            : 'bg-white border-slate-200/80 hover:border-indigo-300 hover:shadow-lg cursor-pointer'
        }`}
      >
        <div>
          {/* Cover Image Banner */}
          <div className="h-28 sm:h-32 w-full relative rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-xs">
            <img 
              src={coverImage} 
              alt={ep.title} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

            <div className="absolute top-2 left-2 flex items-center gap-1.5">
              <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-md ${
                ep.completed ? 'bg-emerald-500 text-white' : ep.unlocked ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-200'
              }`}>
                Episode {ep.id}
              </span>
            </div>

            <div className="absolute top-2 right-2">
              {ep.completed ? (
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              ) : !ep.unlocked ? (
                <div className="w-7 h-7 rounded-full bg-slate-900/80 text-slate-300 flex items-center justify-center backdrop-blur-xs">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              ) : (
                <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                </div>
              )}
            </div>

            <div className="absolute bottom-2 left-2 right-2">
              <p className="text-[10px] font-extrabold text-amber-200 tracking-wide uppercase line-clamp-1 drop-shadow-xs">
                {ep.theme}
              </p>
            </div>
          </div>

          <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors line-clamp-1">
            {ep.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed font-medium">{ep.description}</p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
          <span className="text-[10px] text-slate-400 font-medium">
            {ep.completed ? 'Passed ✓' : ep.unlocked ? 'Start Quiz & Video' : 'Locked Episode'}
          </span>
          {ep.unlocked && <span className="text-indigo-600 text-[11px] font-extrabold">Play Now →</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Sub-Navigation Bar: Animated TV Episodes vs Hall of Fame */}
      <div className="flex items-center justify-between bg-white p-2 rounded-3xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('episodes')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
              subTab === 'episodes'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Tv className="w-4 h-4" />
            <span>12-Episode Video Curriculum</span>
          </button>

          <button
            onClick={() => setSubTab('hall-of-fame')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
              subTab === 'hall-of-fame'
                ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-slate-950 shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>🏛️ Hall of Fame & Trophy Vault</span>
            <span className="bg-amber-950/20 text-amber-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full ml-1">
              {unlockedBadgesCount}/{totalBadgesCount}
            </span>
          </button>
        </div>

        <button
          onClick={() => {
            triggerCelebrationConfetti();
            speakAjapaWisdom(`Celebrating your money victories! You have unlocked ${unlockedBadgesCount} honors!`);
          }}
          className="hidden sm:flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 px-3.5 py-2 rounded-2xl text-xs font-black transition-all border border-amber-300 active:scale-95"
        >
          <PartyPopper className="w-4 h-4 text-amber-600" />
          <span>Confetti Celebration 🎉</span>
        </button>
      </div>

      {/* ==================== HALL OF FAME TAB VIEW ==================== */}
      {subTab === 'hall-of-fame' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Hero Showcase Banner */}
          <div className="relative overflow-hidden bg-gradient-to-br from-amber-950 via-purple-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-amber-400/40 space-y-6">
            
            {/* Background Glow Accents */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-black uppercase px-3 py-1 rounded-full flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5" />
                    <span>MoneeWise Official Hall of Fame</span>
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Child Explorer Trophy & Honors Vault 🏛️
                </h1>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  Every chore completed, savings goal conquered, and quiz passed earns you official certificates, skill badges, and impact trophies! Tap any unlocked item to celebrate with confetti animations and view your official certificates!
                </p>
              </div>

              {/* Trophy Stats Box */}
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 flex items-center gap-4 shrink-0 shadow-lg">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 text-amber-950 flex items-center justify-center text-3xl shadow-md border border-white/40">
                  🏆
                </div>
                <div>
                  <p className="text-[10px] text-amber-200 font-bold uppercase tracking-wider">Unlocking Progress</p>
                  <p className="text-2xl font-black text-white">{unlockedBadgesCount} / {totalBadgesCount} Awards</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                    <span className="text-[11px] font-bold text-amber-200">{completionPercentage}% Master Rank</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mascot Voice Callout Bar */}
            <div className="relative z-10 bg-amber-500/10 backdrop-blur border border-amber-400/30 rounded-2xl p-3 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <MascotAvatar age={childAge} size="sm" />
                <p className="text-amber-100 font-medium">
                  <strong className="text-amber-300">{mascotName} says:</strong> "Tap your unlocked badges to shower the screen in gold confetti and print your wisdom certificates!"
                </p>
              </div>

              <button
                onClick={triggerCelebrationConfetti}
                className="bg-amber-400 hover:bg-amber-300 text-amber-950 font-black px-3.5 py-1.5 rounded-xl text-xs transition-all active:scale-95 shadow-md shrink-0 flex items-center gap-1"
              >
                <Sparkles className="w-4 h-4 text-amber-900" />
                <span>Confetti Burst 🎊</span>
              </button>
            </div>
          </div>

          {/* Hall Filter Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setHallFilter('all')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                hallFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              🌟 All Honors ({badges.length})
            </button>

            <button
              onClick={() => setHallFilter('certificates')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                hallFilter === 'certificates'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              🎓 Graduation Certificates ({badges.filter(b => b.category === 'level' || b.certificateTitle).length})
            </button>

            <button
              onClick={() => setHallFilter('skills')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                hallFilter === 'skills'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              🏅 Skill & Chore Badges ({badges.filter(b => b.category === 'assignment').length})
            </button>

            <button
              onClick={() => setHallFilter('trophies')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                hallFilter === 'trophies'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              🏆 Impact Trophies ({badges.filter(b => b.category === 'milestone' || b.id.includes('trophy')).length})
            </button>
          </div>

          {/* Visually Immersive Honors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBadges.map((badge) => {
              const isCelebrated = celebratedBadgeId === badge.id;

              return (
                <div
                  key={badge.id}
                  onClick={() => handleItemTap(badge)}
                  className={`p-5 rounded-3xl border-2 transition-all relative overflow-hidden flex flex-col justify-between space-y-4 ${
                    badge.unlocked
                      ? `bg-gradient-to-br from-amber-50/90 via-white to-yellow-50/80 border-amber-300 shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer group ${
                          isCelebrated ? 'ring-4 ring-amber-400 scale-102' : ''
                        }`
                      : 'bg-slate-100/90 border-slate-200 opacity-60 hover:opacity-80 cursor-pointer'
                  }`}
                >
                  {/* Glowing Accent Ring on Top */}
                  {badge.unlocked && (
                    <div className="absolute -top-10 -right-10 w-28 h-28 bg-amber-400/20 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform" />
                  )}

                  <div className="space-y-3 relative z-10">
                    
                    {/* Header Row: Category Badge & Status */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                        badge.unlocked
                          ? 'bg-amber-100 text-amber-950 border-amber-300'
                          : 'bg-slate-200 text-slate-600 border-slate-300'
                      }`}>
                        {badge.category === 'level' ? '🎓 Level Certificate' : badge.category === 'assignment' ? '🏅 Skill Badge' : '🏆 Impact Trophy'}
                      </span>

                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                        badge.unlocked
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-slate-300 text-slate-700'
                      }`}>
                        {badge.unlocked ? 'UNLOCKED ✓' : 'LOCKED'}
                      </span>
                    </div>

                    {/* Badge Icon & Titles */}
                    <div className="flex items-start gap-3.5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 transition-transform group-hover:scale-105 ${
                        badge.unlocked
                          ? 'bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 text-amber-950 border-amber-200 shadow-md'
                          : 'bg-slate-300 text-slate-600 border-slate-400'
                      }`}>
                        {renderBadgeIcon(badge.icon, "w-7 h-7")}
                      </div>

                      <div className="space-y-0.5">
                        <h3 className="font-extrabold text-slate-900 text-base leading-tight group-hover:text-amber-800 transition-colors">
                          {badge.title}
                        </h3>
                        <p className="text-xs font-bold text-amber-800">{badge.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-3 border-t border-amber-200/60 relative z-10 flex items-center justify-between text-xs font-extrabold">
                    {badge.unlocked ? (
                      <>
                        <span className="text-amber-800 flex items-center gap-1 group-hover:text-amber-900">
                          <PartyPopper className="w-3.5 h-3.5 text-amber-600" />
                          <span>Tap to Celebrate 🎊</span>
                        </span>
                        <span className="text-indigo-600 flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                          <span>View Certificate</span>
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Tap to view unlock rule</span>
                      </span>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ==================== 12-EPISODE CURRICULUM TAB VIEW ==================== */}
      {subTab === 'episodes' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-indigo-700 via-purple-600 to-rose-600 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Tv className="w-6 h-6 text-amber-300" />
                <h1 className="text-2xl font-extrabold tracking-tight">Ajapa 12-Episode Learning Levels</h1>
              </div>
              <p className="text-xs text-indigo-100 mt-1 max-w-xl">
                "Watch Ajapa's animated money adventure episodes, master key lessons, pass quizzes, and earn official Ajapa Wisdom Certificates!"
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-2xl border border-white/20 text-center shrink-0">
              <p className="text-[10px] text-amber-200 font-bold uppercase">Overall Mastery</p>
              <p className="text-xl font-extrabold">{episodes.filter(e => e.completed).length}/12 Episodes</p>
            </div>
          </div>

          {/* LEVEL 1 SECTION */}
          <div className="space-y-4">
            {renderLevelHeader(1, "Foundations of Financial Discipline (Episodes 1–4)", level1Eps, level1Completed, level1Badge)}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {level1Eps.map(renderEpisodeCard)}
            </div>
          </div>

          {/* LEVEL 2 SECTION */}
          <div className="space-y-4">
            {renderLevelHeader(2, "Risk, Growth & Generosity (Episodes 5–8)", level2Eps, level2Completed, level2Badge)}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {level2Eps.map(renderEpisodeCard)}
            </div>
          </div>

          {/* LEVEL 3 SECTION */}
          <div className="space-y-4">
            {renderLevelHeader(3, "Wealth Mastery & Micro-Business (Episodes 9–12)", level3Eps, level3Completed, level3Badge)}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {level3Eps.map(renderEpisodeCard)}
            </div>
          </div>

          {/* AJAPA WISDOM BADGES & CERTIFICATES GALLERY SUMMARY */}
          <div className="bg-gradient-to-br from-amber-50/80 via-white to-orange-50/60 p-6 rounded-3xl border-2 border-amber-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-amber-200 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-xs">
                  🏆
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-900 text-base">Ajapa Wisdom Badges & Certificates Board</h2>
                  <p className="text-xs text-amber-800 font-medium">Click any unlocked badge to view or print your official certificate!</p>
                </div>
              </div>

              <button
                onClick={() => setSubTab('hall-of-fame')}
                className="text-xs font-extrabold text-amber-950 bg-amber-300 hover:bg-amber-400 px-3.5 py-1.5 rounded-xl shadow-xs transition-all flex items-center gap-1"
              >
                <span>Open Full Hall of Fame 🏛️</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  onClick={() => handleItemTap(badge)}
                  className={`p-4 rounded-2xl border space-y-2.5 transition-all ${
                    badge.unlocked 
                      ? 'bg-white border-amber-300 shadow-xs hover:shadow-md cursor-pointer hover:border-amber-400 group' 
                      : 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                      badge.unlocked ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-amber-950 shadow-xs' : 'bg-slate-300'
                    }`}>
                      {renderBadgeIcon(badge.icon, "w-5 h-5")}
                    </div>

                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                      badge.unlocked ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {badge.unlocked ? 'Unlocked ✓' : 'Locked'}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors">
                      {badge.title}
                    </h3>
                    <p className="text-[11px] text-amber-800 font-semibold">{badge.subtitle}</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{badge.description}</p>
                  </div>

                  {badge.unlocked && (
                    <div className="pt-2 border-t border-amber-100 flex items-center justify-between text-xs font-bold text-amber-700">
                      <span className="flex items-center gap-1">
                        <Printer className="w-3.5 h-3.5" />
                        <span>View & Print Certificate</span>
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Episode Video Simulation Modal & Interactive Quiz */}
      {activeEpisode && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-indigo-100 space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase">Episode {activeEpisode.id}</span>
                <h2 className="font-extrabold text-slate-900 text-lg">{activeEpisode.title}</h2>
              </div>
              <button
                onClick={() => setActiveEpisode(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative aspect-16/9 bg-slate-900 rounded-2xl overflow-hidden shadow-inner flex flex-col items-center justify-center text-white p-6 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-rose-600/80 backdrop-blur flex items-center justify-center text-3xl shadow-lg border-2 border-white">
                🐢
              </div>
              <div>
                <p className="text-amber-300 font-extrabold text-sm">Ajapa Animated MoneeWise Adventure</p>
                <p className="text-xs text-slate-300 max-w-md mt-1">{activeEpisode.description}</p>
              </div>

              <div className="p-2.5 bg-white/10 backdrop-blur rounded-xl border border-white/20 text-xs font-semibold text-amber-200">
                Key Takeaway: "{activeEpisode.keyTakeaway}"
              </div>
            </div>

            <div className="bg-indigo-50/70 p-5 rounded-2xl border border-indigo-100 space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-sm">Episode Quiz Challenge</h3>
              </div>

              <p className="text-xs font-bold text-slate-800">{activeEpisode.quiz.question}</p>

              <div className="space-y-2">
                {activeEpisode.quiz.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedQuizOption(idx);
                      setQuizSubmitted(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl text-xs font-medium border transition-all ${
                      selectedQuizOption === idx
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <button
                onClick={handleQuizSubmit}
                disabled={selectedQuizOption === null}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-all disabled:opacity-50"
              >
                Submit Answer
              </button>

              {quizSubmitted && (
                <div className={`p-3 rounded-xl text-xs font-bold border ${
                  selectedQuizOption === activeEpisode.quiz.correctIndex
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : 'bg-rose-100 text-rose-900 border-rose-300'
                }`}>
                  {selectedQuizOption === activeEpisode.quiz.correctIndex
                    ? `🎉 Correct! ${activeEpisode.quiz.explanation}`
                    : `❌ Not quite! The correct answer is: "${activeEpisode.quiz.options[activeEpisode.quiz.correctIndex]}".`}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
