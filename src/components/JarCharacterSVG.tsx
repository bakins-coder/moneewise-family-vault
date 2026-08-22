import React from 'react';

interface JarCharacterSVGProps {
  jarId: string;
  className?: string;
}

export const JarCharacterSVG: React.FC<JarCharacterSVGProps> = ({ jarId, className = "w-24 h-24" }) => {
  switch (jarId) {
    case 'emergency':
      // 1. EMERGENCY - Green note with green sneakers, backpack & friendly smile
      return (
        <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Backpack behind */}
          <rect x="22" y="45" width="56" height="40" rx="10" fill="#15803D" />
          <path d="M 28 45 C 28 30, 72 30, 72 45" stroke="#166534" strokeWidth="5" fill="none" />
          
          {/* Note Body */}
          <rect x="26" y="20" width="48" height="65" rx="8" fill="#86EFAC" stroke="#166534" strokeWidth="3" />
          <rect x="30" y="24" width="40" height="57" rx="5" fill="#4ADE80" />
          
          {/* $100 watermark */}
          <text x="50" y="36" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="900" fontFamily="sans-serif">100</text>
          
          {/* Big Cartoon Eyes */}
          <circle cx="41" cy="48" r="7" fill="white" stroke="#166534" strokeWidth="1.5" />
          <circle cx="59" cy="48" r="7" fill="white" stroke="#166534" strokeWidth="1.5" />
          <circle cx="42" cy="49" r="3.5" fill="#15803D" />
          <circle cx="58" cy="49" r="3.5" fill="#15803D" />
          <circle cx="40" cy="47" r="1.5" fill="white" />
          <circle cx="56" cy="47" r="1.5" fill="white" />
          
          {/* Smile */}
          <path d="M 42 62 Q 50 70 58 62" stroke="#166534" strokeWidth="3" strokeLinecap="round" fill="none" />
          
          {/* Arms & Legs */}
          <path d="M 26 52 Q 18 60 22 70" stroke="#166534" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 74 52 Q 82 60 78 70" stroke="#166534" strokeWidth="3" strokeLinecap="round" fill="none" />
          
          {/* Green Sneakers */}
          <ellipse cx="38" cy="92" rx="9" ry="5" fill="#15803D" />
          <ellipse cx="62" cy="92" rx="9" ry="5" fill="#15803D" />
          <path d="M 32 94 L 44 94" stroke="white" strokeWidth="2" />
          <path d="M 56 94 L 68 94" stroke="white" strokeWidth="2" />
        </svg>
      );

    case 'shell':
    case 'saver':
      // 2. SAVVA - Tan/Bronze note with glasses holding mini SAVINGS jar
      return (
        <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Note Body */}
          <rect x="25" y="20" width="50" height="68" rx="8" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
          <rect x="29" y="24" width="42" height="60" rx="5" fill="#FCD34D" />
          
          {/* Header Banner on body */}
          <rect x="33" y="28" width="34" height="12" rx="3" fill="#B45309" />
          <text x="50" y="37" textAnchor="middle" fill="white" fontSize="7" fontWeight="900" fontFamily="sans-serif">SAVVA</text>
          
          {/* Glasses */}
          <circle cx="41" cy="50" r="8" fill="white" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="59" cy="50" r="8" fill="white" stroke="#78350F" strokeWidth="2.5" />
          <line x1="49" y1="50" x2="51" y2="50" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="42" cy="50" r="3.5" fill="#78350F" />
          <circle cx="58" cy="50" r="3.5" fill="#78350F" />
          
          {/* Smile */}
          <path d="M 43 65 Q 50 72 57 65" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
          
          {/* Mini Jar held in hands */}
          <rect x="42" y="68" width="16" height="20" rx="3" fill="rgba(255,255,255,0.8)" stroke="#B45309" strokeWidth="1.5" />
          <rect x="41" y="66" width="18" height="4" rx="1" fill="#B45309" />
          <text x="50" y="80" textAnchor="middle" fill="#B45309" fontSize="5" fontWeight="800">SAVE</text>
          
          {/* Shoes */}
          <ellipse cx="38" cy="94" rx="8" ry="4" fill="#78350F" />
          <ellipse cx="62" cy="94" rx="8" ry="4" fill="#78350F" />
        </svg>
      );

    case 'spend':
      // 3. SPENDA - Pink note with sunglasses & pink shopping bag
      return (
        <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shopping Bag held on left */}
          <rect x="12" y="58" width="20" height="24" rx="3" fill="#EC4899" stroke="#9D174D" strokeWidth="1.5" />
          <path d="M 17 58 C 17 52, 27 52, 27 58" stroke="#9D174D" strokeWidth="2" fill="none" />
          <text x="22" y="72" textAnchor="middle" fill="white" fontSize="5" fontWeight="900">BAG</text>

          {/* Note Body */}
          <rect x="27" y="20" width="48" height="66" rx="8" fill="#FBCFE8" stroke="#9D174D" strokeWidth="3" />
          <rect x="31" y="24" width="40" height="58" rx="5" fill="#F472B6" />
          
          {/* Cool Sunglasses */}
          <polygon points="34,42 48,42 46,54 36,54" fill="#831843" />
          <polygon points="52,42 66,42 64,54 54,54" fill="#831843" />
          <line x1="48" y1="44" x2="52" y2="44" stroke="#831843" strokeWidth="2" />
          {/* Glare on sunglasses */}
          <line x1="36" y1="44" x2="42" y2="50" stroke="white" strokeWidth="1.5" opacity="0.8" />
          <line x1="54" y1="44" x2="60" y2="50" stroke="white" strokeWidth="1.5" opacity="0.8" />
          
          {/* Big Happy Smile */}
          <path d="M 41 64 Q 50 73 59 64" stroke="#831843" strokeWidth="3" strokeLinecap="round" fill="none" />
          
          {/* Pink Sneakers */}
          <ellipse cx="38" cy="93" rx="8" ry="4" fill="#9D174D" />
          <ellipse cx="62" cy="93" rx="8" ry="4" fill="#9D174D" />
        </svg>
      );

    case 'invest':
      // 4. INVESTO - Blue note with glasses pointing at tablet growth chart
      return (
        <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Note Body */}
          <rect x="25" y="20" width="50" height="66" rx="8" fill="#BFDBFE" stroke="#1E40AF" strokeWidth="3" />
          <rect x="29" y="24" width="42" height="58" rx="5" fill="#60A5FA" />
          
          {/* Glasses */}
          <rect x="35" y="40" width="12" height="10" rx="2" fill="white" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="53" y="40" width="12" height="10" rx="2" fill="white" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="47" y1="45" x2="53" y2="45" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="41" cy="45" r="2.5" fill="#1E3A8A" />
          <circle cx="59" cy="45" r="2.5" fill="#1E3A8A" />
          
          {/* Smile */}
          <path d="M 42 58 Q 50 64 58 58" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Tablet with Growth Chart held on right */}
          <rect x="55" y="58" width="26" height="20" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
          <path d="M 58 74 L 64 70 L 69 72 L 77 62" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          
          {/* Blue Sneakers */}
          <ellipse cx="38" cy="92" rx="8" ry="4" fill="#1E40AF" />
          <ellipse cx="62" cy="92" rx="8" ry="4" fill="#1E40AF" />
        </svg>
      );

    case 'give':
      // 8. GIVVA - Yellow cylinder note with cheerful eyes holding red heart
      return (
        <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Yellow Note Body */}
          <rect x="28" y="20" width="44" height="68" rx="12" fill="#FEF08A" stroke="#854D0E" strokeWidth="3" />
          <rect x="32" y="24" width="36" height="60" rx="9" fill="#FACC15" />
          
          {/* Eyes */}
          <circle cx="42" cy="42" r="6" fill="white" stroke="#854D0E" strokeWidth="1.5" />
          <circle cx="58" cy="42" r="6" fill="white" stroke="#854D0E" strokeWidth="1.5" />
          <circle cx="43" cy="42" r="3" fill="#713F12" />
          <circle cx="57" cy="42" r="3" fill="#713F12" />
          
          {/* Sweet Smile */}
          <path d="M 44 54 Q 50 60 56 54" stroke="#713F12" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Big Red Heart held in center */}
          <path d="M 50 64 C 50 64, 38 52, 38 60 C 38 66, 50 76, 50 76 C 50 76, 62 66, 62 60 C 62 52, 50 64, 50 64 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />

          {/* Yellow/Orange Sneakers */}
          <ellipse cx="38" cy="94" rx="8" ry="4" fill="#CA8A04" />
          <ellipse cx="62" cy="94" rx="8" ry="4" fill="#CA8A04" />
        </svg>
      );

    default:
      return null;
  }
};
