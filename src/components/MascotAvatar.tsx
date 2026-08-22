import React from 'react';

interface MascotAvatarProps {
  childAge?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
}

export const MascotAvatar: React.FC<MascotAvatarProps> = ({
  childAge = 8,
  className = '',
  size = 'md',
  showBadge = false
}) => {
  const isYouth13Plus = childAge >= 13;
  const name = isYouth13Plus ? 'Ajapa' : 'Ajapsi';
  const roleTitle = isYouth13Plus ? 'Youth Scholar (13+)' : 'Kids Guide (0-12)';

  let dimensions = 'w-10 h-10';
  if (size === 'sm') dimensions = 'w-7 h-7';
  if (size === 'lg') dimensions = 'w-16 h-16';
  if (size === 'xl') dimensions = 'w-24 h-24';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {isYouth13Plus ? (
        /* AJAPA (13+ YOUTH): Wise Tortoise with Black Academic Mortarboard Cap, Glasses & Blue Vest */
        <svg 
          viewBox="0 0 120 140" 
          className={`${dimensions} drop-shadow-sm transition-transform hover:scale-105`} 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shell in background */}
          <ellipse cx="60" cy="78" rx="42" ry="36" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <path d="M 35 78 Q 60 55 85 78" stroke="#B45309" strokeWidth="2.5" fill="none" />
          <path d="M 45 62 L 75 62" stroke="#B45309" strokeWidth="2" />
          <path d="M 40 85 L 80 85" stroke="#B45309" strokeWidth="2" />

          {/* Body / Torso */}
          <ellipse cx="60" cy="88" rx="28" ry="26" fill="#FDE047" stroke="#92400E" strokeWidth="2.5" />

          {/* Blue Vest */}
          <path d="M 38 78 L 52 108 L 60 108 L 68 108 L 82 78 L 72 75 L 60 92 L 48 75 Z" fill="#2563EB" stroke="#1E40AF" strokeWidth="2" />
          {/* Gold vest buttons */}
          <circle cx="60" cy="85" r="2" fill="#F59E0B" />
          <circle cx="60" cy="93" r="2" fill="#F59E0B" />
          <circle cx="60" cy="101" r="2" fill="#F59E0B" />

          {/* Head */}
          <circle cx="60" cy="48" r="22" fill="#FACC15" stroke="#92400E" strokeWidth="2.5" />

          {/* Wise Round Glasses */}
          <circle cx="51" cy="48" r="8" fill="white" stroke="#1E293B" strokeWidth="2" />
          <circle cx="69" cy="48" r="8" fill="white" stroke="#1E293B" strokeWidth="2" />
          <line x1="59" y1="48" x2="61" y2="48" stroke="#1E293B" strokeWidth="2" />
          <circle cx="52" cy="48" r="3.5" fill="#1E293B" />
          <circle cx="68" cy="48" r="3.5" fill="#1E293B" />
          <circle cx="50" cy="46" r="1.2" fill="white" />
          <circle cx="66" cy="46" r="1.2" fill="white" />

          {/* Gentle Wise Smile */}
          <path d="M 53 60 Q 60 65 67 60" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Academic Graduation Mortarboard Cap */}
          {/* Cap Skull Base */}
          <path d="M 44 32 C 44 26, 76 26, 76 32 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          {/* Diamond Mortarboard Top */}
          <polygon points="60,12 102,26 60,38 18,26" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <polygon points="60,14 96,26 60,36 24,26" fill="#1E293B" />
          {/* Center Button & Golden Tassel */}
          <circle cx="60" cy="25" r="2.5" fill="#F59E0B" />
          <path d="M 60 25 Q 82 28 84 48" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Tassel Fringe */}
          <rect x="81" y="48" width="6" height="10" rx="1.5" fill="#D97706" />
        </svg>
      ) : (
        /* AJAPSI (0-12 KIDS): Cute Cartoon Tortoise with Red Beret & Waving Pose */
        <svg 
          viewBox="0 0 120 140" 
          className={`${dimensions} drop-shadow-sm transition-transform hover:scale-105`} 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Multi-colored Shell in background */}
          <ellipse cx="68" cy="78" rx="38" ry="34" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
          {/* Colorful Hexagon Shell Plates */}
          <circle cx="58" cy="65" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="78" cy="65" r="9" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
          <circle cx="65" cy="85" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />

          {/* Cute Body */}
          <ellipse cx="50" cy="86" rx="26" ry="24" fill="#FEF08A" stroke="#854D0E" strokeWidth="2.5" />

          {/* Waving Arm on Right */}
          <path d="M 72 75 Q 92 65 88 50" stroke="#CA8A04" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="88" cy="48" r="5" fill="#FEF08A" stroke="#854D0E" strokeWidth="2" />

          {/* Head */}
          <circle cx="48" cy="48" r="23" fill="#FEF08A" stroke="#854D0E" strokeWidth="2.5" />

          {/* Big Cheerful Eyes */}
          <circle cx="40" cy="46" r="8" fill="white" stroke="#713F12" strokeWidth="1.5" />
          <circle cx="58" cy="46" r="8" fill="white" stroke="#713F12" strokeWidth="1.5" />
          <circle cx="42" cy="46" r="4.5" fill="#713F12" />
          <circle cx="60" cy="46" r="4.5" fill="#713F12" />
          <circle cx="40" cy="43" r="1.8" fill="white" />
          <circle cx="58" cy="43" r="1.8" fill="white" />

          {/* Big Cheerful Smile */}
          <path d="M 40 58 Q 49 68 58 58" stroke="#713F12" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 44 60 Q 49 65 54 60" fill="#EF4444" />

          {/* Stylish Red Beret Hat */}
          <ellipse cx="48" cy="28" rx="22" ry="10" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
          <path d="M 30 28 C 30 18, 66 18, 66 28 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          {/* Beret Stalk */}
          <path d="M 48 18 L 48 13" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {showBadge && (
        <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-tight bg-slate-900 text-amber-300 border border-slate-700 shadow-xs">
          {name}
        </span>
      )}
    </div>
  );
};

export const getMascotName = (childAge: number = 8): string => {
  return childAge >= 13 ? 'Ajapa' : 'Ajapsi';
};

export const getMascotTitle = (childAge: number = 8): string => {
  return childAge >= 13 ? 'Ajapa Scholar (Youth 13+)' : 'Ajapsi Kids Guide (0-12)';
};
