import React from 'react';

interface VentureSVGProps {
  className?: string;
  size?: number | string;
}

// 1. LEMONADE STAND CARTOON (Black & White Children working together)
export const LemonadeStandCartoonSVG: React.FC<VentureSVGProps> = ({ className = '', size = '100%' }) => {
  return (
    <svg viewBox="0 0 300 220" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="lemGrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="lemWood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
        <linearGradient id="lemJuice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>

      {/* Grassy Platform */}
      <ellipse cx="150" cy="190" rx="130" ry="25" fill="url(#lemGrass)" />

      {/* Sun in background */}
      <circle cx="50" cy="45" r="22" fill="#FDE047" opacity="0.9" />
      <circle cx="50" cy="45" r="28" fill="#FEF08A" opacity="0.4" />

      {/* Lemonade Stand Booth */}
      <rect x="80" y="120" width="140" height="55" rx="8" fill="#B45309" />
      <rect x="86" y="125" width="128" height="45" rx="6" fill="#D97706" />

      {/* Stand Posts */}
      <rect x="90" y="50" width="8" height="75" fill="#78350F" />
      <rect x="202" y="50" width="8" height="75" fill="#78350F" />

      {/* Top Banner "LEMONADE" */}
      <rect x="75" y="42" width="150" height="32" rx="6" fill="url(#lemWood)" stroke="#854D0E" strokeWidth="2" />
      <text x="150" y="64" textAnchor="middle" fontSize="15" fontWeight="900" fill="#451A03" letterSpacing="1.5">LEMONADE</text>

      {/* Speech Bubble */}
      <path d="M 225 35 Q 240 20 260 30 Q 275 45 260 60 Q 240 65 232 50 L 222 55 Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2" />
      <text x="250" y="46" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0284C7">$1.00</text>

      {/* Pitcher of Lemonade */}
      <rect x="100" y="92" width="28" height="34" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" opacity="0.8" />
      <rect x="102" y="100" width="24" height="24" rx="4" fill="url(#lemJuice)" />
      <ellipse cx="114" cy="98" rx="4" ry="2" fill="#FEF08A" />

      {/* Lemonade Cups */}
      <rect x="138" y="106" width="12" height="18" rx="2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
      <rect x="154" y="106" width="12" height="18" rx="2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
      <rect x="170" y="106" width="12" height="18" rx="2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
      {/* Straws */}
      <line x1="144" y1="102" x2="148" y2="114" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
      <line x1="160" y1="102" x2="164" y2="114" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="176" y1="102" x2="180" y2="114" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />

      {/* Cartoon Black Girl Kid (Left Side) */}
      <path d="M 50 140 Q 60 120 70 140 L 73 185 L 47 185 Z" fill="#EC4899" />
      <circle cx="60" cy="108" r="15" fill="#6B3E26" />
      {/* Cute Afro Puffs Hair */}
      <circle cx="46" cy="98" r="10" fill="#0F172A" />
      <circle cx="74" cy="98" r="10" fill="#0F172A" />
      <circle cx="51" cy="104" r="3" fill="#F43F5E" />
      <circle cx="69" cy="104" r="3" fill="#F43F5E" />
      {/* Smile & Eyes */}
      <path d="M 56 114 Q 60 119 64 114" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="55" cy="106" r="1.5" fill="#FFFFFF" />
      <circle cx="65" cy="106" r="1.5" fill="#FFFFFF" />
      {/* Arm holding pitcher handle */}
      <path d="M 70 130 Q 83 115 98 118" stroke="#6B3E26" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Cartoon White Boy Kid (Right Side) */}
      <path d="M 222 142 L 237 125 L 252 142 L 248 185 L 226 185 Z" fill="#3B82F6" />
      <circle cx="237" cy="110" r="15" fill="#FDBA74" />
      {/* Blonde/Brown Hair */}
      <path d="M 222 106 Q 237 90 252 106 C 252 100 222 100 222 106 Z" fill="#D97706" />
      {/* Smile & Eyes */}
      <path d="M 232 115 Q 237 119 242 115" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="232" cy="108" r="1.5" fill="#1E1B4B" />
      <circle cx="242" cy="108" r="1.5" fill="#1E1B4B" />
      {/* Arm holding up cup */}
      <path d="M 226 130 Q 210 118 180 114" stroke="#FDBA74" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
};

// 2. CUSTOM ART & COMMISSIONS CARTOON (Black & White Children painting together)
export const CustomArtCartoonSVG: React.FC<VentureSVGProps> = ({ className = '', size = '100%' }) => {
  return (
    <svg viewBox="0 0 300 220" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="artCanvas" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      {/* Studio Floor */}
      <ellipse cx="150" cy="190" rx="120" ry="22" fill="#C7D2FE" />

      {/* Wooden Easel in Center */}
      <line x1="120" y1="180" x2="150" y2="40" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
      <line x1="180" y1="180" x2="150" y2="40" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
      <line x1="150" y1="180" x2="150" y2="40" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
      <rect x="100" y="115" width="100" height="8" rx="3" fill="#B45309" />

      {/* Canvas Painting */}
      <rect x="110" y="45" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
      <rect x="115" y="50" width="70" height="60" rx="2" fill="url(#artCanvas)" />
      <circle cx="150" cy="80" r="14" fill="#FDE047" />
      <path d="M 120 100 Q 140 75 160 100 Q 170 85 180 100 Z" fill="#10B981" />

      {/* Black Artist Kid (Left) */}
      <path d="M 45 145 L 60 125 L 75 145 L 71 185 L 49 185 Z" fill="#6366F1" />
      <path d="M 51 140 L 69 140 L 73 185 L 47 185 Z" fill="#F43F5E" /> {/* Red Apron */}
      <circle cx="60" cy="108" r="15" fill="#582F1D" />
      <circle cx="46" cy="106" r="6" fill="#0F172A" />
      <circle cx="74" cy="106" r="6" fill="#0F172A" />
      <path d="M 41 104 C 41 88, 79 85, 79 100 Z" fill="#BE123C" /> {/* Red Beret */}
      <circle cx="60" cy="88" r="4" fill="#BE123C" />
      <path d="M 55 115 Q 60 120 65 115" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="55" cy="108" r="1.5" fill="#FFFFFF" />
      <circle cx="65" cy="108" r="1.5" fill="#FFFFFF" />

      {/* Wooden Paint Palette in Black Kid's Hand */}
      <ellipse cx="80" cy="140" rx="16" ry="10" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />
      <circle cx="73" cy="138" r="2" fill="#EF4444" />
      <circle cx="80" cy="135" r="2" fill="#3B82F6" />
      <circle cx="85" cy="141" r="2" fill="#10B981" />

      {/* Paint Brush in Black Kid's Hand Painting Canvas */}
      <line x1="82" y1="130" x2="114" y2="85" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
      <path d="M 114 85 L 117 78 L 120 85 Z" fill="#3B82F6" />

      {/* White Artist Kid (Right Side) */}
      <path d="M 225 145 L 240 125 L 255 145 L 251 185 L 229 185 Z" fill="#10B981" />
      <path d="M 231 140 L 249 140 L 253 185 L 227 185 Z" fill="#F59E0B" /> {/* Yellow Apron */}
      <circle cx="240" cy="108" r="15" fill="#FDBA74" />
      <path d="M 226 104 C 226 88, 254 88, 254 104 C 254 112, 248 116, 248 116 C 248 104, 232 104, 232 116 Z" fill="#D97706" /> {/* Brown Hair */}
      <path d="M 235 115 Q 240 120 245 115" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="235" cy="108" r="1.5" fill="#1E1B4B" />
      <circle cx="245" cy="108" r="1.5" fill="#1E1B4B" />

      {/* Paint Roller / Pencil in White Kid's Hand */}
      <line x1="232" y1="130" x2="186" y2="85" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
      <path d="M 186 85 L 183 78 L 180 85 Z" fill="#EC4899" />

      {/* Floating Sparkles */}
      <path d="M 215 45 L 218 53 L 226 56 L 218 59 L 215 67 L 212 59 L 204 56 L 212 53 Z" fill="#F59E0B" />
    </svg>
  );
};

// 3. LAWN MOWING CARTOON (Black & White Children mowing & raking together)
export const LawnMowingCartoonSVG: React.FC<VentureSVGProps> = ({ className = '', size = '100%' }) => {
  return (
    <svg viewBox="0 0 300 220" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="lawnGrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>

      {/* Lush Green Lawn */}
      <rect x="20" y="140" width="260" height="55" rx="12" fill="url(#lawnGrass)" />

      {/* Grass Blades */}
      <path d="M 30 140 L 33 128 L 38 140 M 45 140 L 48 125 L 53 140 M 260 140 L 263 126 L 268 140" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />

      {/* Red Lawn Mower Machine */}
      <rect x="110" y="130" width="65" height="32" rx="10" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
      <rect x="125" y="122" width="35" height="12" rx="4" fill="#1E293B" /> {/* Engine block */}

      {/* Mower Wheels */}
      <circle cx="125" cy="162" r="14" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="125" cy="162" r="6" fill="#94A3B8" />
      <circle cx="165" cy="162" r="14" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="165" cy="162" r="6" fill="#94A3B8" />

      {/* Handle Bars */}
      <line x1="120" y1="135" x2="75" y2="85" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <line x1="70" y1="85" x2="80" y2="85" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />

      {/* Grass Clippings Flying */}
      <circle cx="185" cy="130" r="3" fill="#16A34A" />
      <circle cx="195" cy="122" r="4" fill="#22C55E" />

      {/* Black Kid Pushing Mower (Left Side) */}
      <path d="M 35 120 L 53 100 L 67 120 L 63 165 L 39 165 Z" fill="#0284C7" />
      <circle cx="53" cy="80" r="15" fill="#6B3E26" />
      <circle cx="39" cy="80" r="5" fill="#0F172A" />
      <circle cx="67" cy="80" r="5" fill="#0F172A" />
      {/* MoneeWise Cap */}
      <path d="M 33 80 C 33 62, 73 62, 73 80 Z" fill="#F59E0B" />
      <rect x="53" y="76" width="28" height="6" rx="2" fill="#D97706" />
      {/* Smile & Eyes */}
      <path d="M 47 87 Q 53 92 59 87" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="47" cy="80" r="1.5" fill="#FFFFFF" />
      <circle cx="57" cy="80" r="1.5" fill="#FFFFFF" />
      {/* Arm pushing mower */}
      <line x1="60" y1="105" x2="75" y2="85" stroke="#6B3E26" strokeWidth="5" strokeLinecap="round" />

      {/* White Kid Helper Raking Grass (Right Side) */}
      <path d="M 215 120 L 230 102 L 245 120 L 241 165 L 219 165 Z" fill="#16A34A" />
      <circle cx="230" cy="82" r="15" fill="#FDBA74" />
      <path d="M 216 78 Q 230 64 244 78 Q 230 70 216 78 Z" fill="#78350F" />
      <path d="M 225 89 Q 230 94 235 89" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="225" cy="82" r="1.5" fill="#1E1B4B" />
      <circle cx="235" cy="82" r="1.5" fill="#1E1B4B" />

      {/* Rake in White Kid's Hands */}
      <line x1="222" y1="105" x2="195" y2="155" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 188 155 L 202 155 L 200 162 L 190 162 Z" fill="#DC2626" />

      {/* Sun */}
      <circle cx="260" cy="40" r="18" fill="#FDE047" />
    </svg>
  );
};

// 4. CAR WASH CARTOON (Black & White Children washing car together)
export const CarWashCartoonSVG: React.FC<VentureSVGProps> = ({ className = '', size = '100%' }) => {
  return (
    <svg viewBox="0 0 300 220" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="carBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* Wet Driveway */}
      <ellipse cx="150" cy="188" rx="130" ry="20" fill="#CBD5E1" />

      {/* Cute Blue Cartoon Car in Center */}
      <path d="M 110 110 Q 140 70 190 110 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
      <path d="M 120 110 Q 140 80 160 110 Z" fill="#E0F2FE" />
      <path d="M 165 110 Q 178 82 185 110 Z" fill="#E0F2FE" />

      {/* Car Main Body */}
      <rect x="80" y="110" width="140" height="42" rx="14" fill="url(#carBody)" stroke="#0369A1" strokeWidth="3" />

      {/* Car Headlight & Smile */}
      <circle cx="92" cy="125" r="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
      <path d="M 80 135 Q 92 142 104 135" stroke="#0369A1" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Car Wheels */}
      <circle cx="112" cy="152" r="16" fill="#1E293B" />
      <circle cx="112" cy="152" r="7" fill="#94A3B8" />
      <circle cx="188" cy="152" r="16" fill="#1E293B" />
      <circle cx="188" cy="152" r="7" fill="#94A3B8" />

      {/* Soap Bubbles */}
      <circle cx="130" cy="95" r="8" fill="#FFFFFF" opacity="0.9" stroke="#7DD3FC" strokeWidth="1.5" />
      <circle cx="142" cy="90" r="12" fill="#FFFFFF" opacity="0.95" stroke="#7DD3FC" strokeWidth="1.5" />
      <circle cx="158" cy="98" r="9" fill="#FFFFFF" opacity="0.85" stroke="#7DD3FC" strokeWidth="1.5" />

      {/* Black Kid with Sponge (Left Side) */}
      <path d="M 32 135 L 47 115 L 61 135 L 57 180 L 35 180 Z" fill="#10B981" />
      <circle cx="47" cy="98" r="15" fill="#582F1D" />
      <circle cx="35" cy="88" r="9" fill="#0F172A" />
      <circle cx="59" cy="88" r="9" fill="#0F172A" />
      <path d="M 42 104 Q 47 109 52 104" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="97" r="1.5" fill="#FFFFFF" />
      <circle cx="52" cy="97" r="1.5" fill="#FFFFFF" />
      {/* Yellow Sponge in Hand */}
      <rect x="58" y="110" width="18" height="12" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />

      {/* White Kid Helper with Hose / Bucket (Right Side) */}
      <path d="M 235 135 L 248 118 L 262 135 L 258 180 L 238 180 Z" fill="#A855F7" />
      <circle cx="248" cy="100" r="14" fill="#FED7AA" />
      <path d="M 236 96 Q 248 82 260 96 Z" fill="#D97706" /> {/* Brown Hair */}
      <path d="M 243 106 Q 248 110 253 106" stroke="#451A03" strokeWidth="1.5" fill="none" />
      <circle cx="243" cy="100" r="1.5" fill="#1E1B4B" />
      <circle cx="253" cy="100" r="1.5" fill="#1E1B4B" />
      {/* Water Hose in Hand */}
      <path d="M 236 128 Q 220 120 200 125" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
};

// 5. DOG WALKING CARTOON (Black & White Children walking dog together)
export const DogWalkingCartoonSVG: React.FC<VentureSVGProps> = ({ className = '', size = '100%' }) => {
  return (
    <svg viewBox="0 0 300 220" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="dogPath" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Park Trail */}
      <ellipse cx="150" cy="188" rx="130" ry="20" fill="url(#dogPath)" />

      {/* Happy Fluffy Dog */}
      <ellipse cx="205" cy="140" rx="28" ry="20" fill="#D97706" />
      <circle cx="232" cy="122" r="16" fill="#D97706" />
      <path d="M 226 110 C 218 110, 215 128, 224 132 Z" fill="#92400E" />
      <ellipse cx="242" cy="126" rx="7" ry="5" fill="#FDE68A" />
      <circle cx="245" cy="124" r="2.5" fill="#1E1B4B" />
      <circle cx="234" cy="118" r="2" fill="#1E1B4B" />
      <path d="M 238 130 Q 242 133 245 130" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Dog Tail Wagging */}
      <path d="M 178 135 C 170 120, 165 110, 173 105" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />

      {/* Dog Legs */}
      <rect x="188" y="155" width="6" height="22" rx="3" fill="#B45309" />
      <rect x="200" y="155" width="6" height="22" rx="3" fill="#D97706" />
      <rect x="214" y="155" width="6" height="22" rx="3" fill="#B45309" />
      <rect x="226" y="155" width="6" height="22" rx="3" fill="#D97706" />

      {/* Red Leash */}
      <rect x="222" y="132" width="10" height="4" rx="1" fill="#EF4444" />
      <path d="M 224 134 Q 150 120 85 120" stroke="#EF4444" strokeWidth="3" fill="none" strokeDasharray="5 2" />

      {/* Black Kid (Left) holding leash */}
      <path d="M 45 125 L 60 105 L 75 125 L 71 170 L 49 170 Z" fill="#8B5CF6" />
      <circle cx="60" cy="88" r="14" fill="#6B3E26" />
      <circle cx="48" cy="80" r="6" fill="#0F172A" />
      <circle cx="60" cy="74" r="7" fill="#0F172A" />
      <circle cx="72" cy="80" r="6" fill="#0F172A" />
      <path d="M 55 94 Q 60 99 65 94" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="55" cy="87" r="1.5" fill="#FFFFFF" />
      <circle cx="65" cy="87" r="1.5" fill="#FFFFFF" />
      <line x1="67" y1="115" x2="85" y2="120" stroke="#6B3E26" strokeWidth="4" strokeLinecap="round" />

      {/* White Kid Friend (Middle/Right Side) walking alongside */}
      <path d="M 105 125 L 120 105 L 135 125 L 131 170 L 109 170 Z" fill="#0284C7" />
      <circle cx="120" cy="88" r="14" fill="#FED7AA" />
      <path d="M 108 84 Q 120 68 132 84 Z" fill="#D97706" /> {/* Brown hair */}
      <path d="M 115 94 Q 120 99 125 94" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="115" cy="87" r="1.5" fill="#1E1B4B" />
      <circle cx="125" cy="87" r="1.5" fill="#1E1B4B" />

      {/* Cute Paw Prints */}
      <circle cx="150" cy="178" r="3" fill="#D97706" opacity="0.6" />
      <circle cx="165" cy="182" r="3" fill="#D97706" opacity="0.6" />
    </svg>
  );
};
