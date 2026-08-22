import React, { useState } from 'react';

interface TortoiseBankSVGProps {
  className?: string;
  size?: number | string;
  mediumTermLabel?: string;
  longTermLabel?: string;
  mediumTermAmount?: number;
  longTermAmount?: number;
  activeSlot?: 'medium' | 'long' | null;
  onSlotClick?: (slot: 'medium' | 'long') => void;
  currency?: string;
  showCoinAnimation?: boolean;
}

export const TortoiseBankSVG: React.FC<TortoiseBankSVGProps> = ({ 
  className = '', 
  size = 320,
  mediumTermLabel = 'MEDIUM TERM',
  longTermLabel = 'LONG TERM',
  mediumTermAmount,
  longTermAmount,
  activeSlot,
  onSlotClick,
  currency = '$',
  showCoinAnimation = true
}) => {
  const [hoveredSlot, setHoveredSlot] = useState<'medium' | 'long' | null>(null);

  return (
    <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
      <svg 
        width={typeof size === 'number' ? size : '100%'} 
        height={typeof size === 'number' ? Math.round(size * 0.84) : '100%'} 
        viewBox="0 0 520 440" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-2xl filter transition-transform duration-300"
      >
        <defs>
          {/* Gradients */}
          {/* Tortoise Skin (Sage Green) */}
          <linearGradient id="tbSkinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="30%" stopColor="#4ADE80" />
            <stop offset="70%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>

          {/* Tortoise Shell Lime Green Tiles */}
          <linearGradient id="tbLimeTileGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BEF264" />
            <stop offset="60%" stopColor="#A3E635" />
            <stop offset="100%" stopColor="#65A30D" />
          </linearGradient>

          {/* Tortoise Shell Mint / Aqua Tiles */}
          <linearGradient id="tbMintTileGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="50%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>

          {/* Medium Term Tile Active Highlight */}
          <linearGradient id="tbMediumTileGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D9F99D" />
            <stop offset="100%" stopColor="#84CC16" />
          </linearGradient>

          {/* Long Term Tile Active Highlight */}
          <linearGradient id="tbLongTileGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* Tortoise Shell Base Rim (Forest Green) */}
          <linearGradient id="tbRimGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4D7C0F" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>

          {/* Gold / Brass Nameplate & Claws */}
          <linearGradient id="tbGoldGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="25%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#FFFBEB" />
            <stop offset="75%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>

          {/* Silver US Quarter Coin */}
          <linearGradient id="tbSilverCoinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="30%" stopColor="#E2E8F0" />
            <stop offset="70%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          {/* Drop Shadows */}
          <radialGradient id="tbGroundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. GROUND SHADOW */}
        <ellipse cx="270" cy="410" rx="210" ry="24" fill="url(#tbGroundShadow)" />

        {/* 2. TORTOISE REAR FEET WITH GOLD CLAWS */}
        {/* Rear Left Foot */}
        <g>
          <path d="M 120 330 C 105 345 95 385 115 405 C 135 415 155 395 155 365 Z" fill="url(#tbSkinGrad)" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="112" cy="402" rx="6" ry="4" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1" />
          <ellipse cx="124" cy="406" rx="6" ry="4" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1" />
          <ellipse cx="136" cy="404" rx="6" ry="4" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1" />
        </g>
        {/* Rear Right Foot */}
        <g>
          <path d="M 405 330 C 420 345 440 385 425 405 C 405 415 385 395 380 365 Z" fill="url(#tbSkinGrad)" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="428" cy="402" rx="6" ry="4" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1" />
          <ellipse cx="416" cy="406" rx="6" ry="4" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1" />
          <ellipse cx="404" cy="404" rx="6" ry="4" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1" />
        </g>

        {/* 3. TORTOISE BODY RING / OUTER CRADLE */}
        <ellipse cx="280" cy="315" rx="195" ry="90" fill="#365314" stroke="#1E293B" strokeWidth="3" />
        <ellipse cx="280" cy="310" rx="188" ry="84" fill="#4D7C0F" />
        <ellipse cx="280" cy="305" rx="178" ry="76" fill="#14532D" />

        {/* 4. FRONT DRAWER TRAY (WHERE WANT CARD SITS) */}
        <g>
          {/* Drawer Cavity Interior */}
          <rect x="200" y="275" width="160" height="65" rx="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
          
          {/* WANT CARD INSERTED IN DRAWER */}
          <rect x="210" y="278" width="140" height="50" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          
          {/* Want Card Rainbow Strip Top */}
          <rect x="210" y="278" width="28" height="4" fill="#F43F5E" />
          <rect x="238" y="278" width="28" height="4" fill="#38BDF8" />
          <rect x="266" y="278" width="28" height="4" fill="#4ADE80" />
          <rect x="294" y="278" width="28" height="4" fill="#FBBF24" />
          <rect x="322" y="278" width="28" height="4" fill="#A855F7" />

          {/* Mini Drawing on Want Card */}
          <text x="218" y="295" fontSize="8.5" fontWeight="900" fill="#1E293B">WANT CARD</text>
          <text x="218" y="307" fontSize="7.5" fontWeight="800" fill="#2563EB">Target: 2026</text>
          <text x="218" y="318" fontSize="7.5" fontWeight="700" fill="#059669">45% Sinking Fund</text>
          
          {/* Mini Laptop / Bike icon on card */}
          <rect x="306" y="292" width="28" height="18" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
          <line x1="310" y1="304" x2="330" y2="304" stroke="#0284C7" strokeWidth="1" />
          <circle cx="320" cy="298" r="2.5" fill="#38BDF8" />
        </g>

        {/* 5. TORTOISE DOME SHELL WITH PASTEL SEGMENT TILES */}
        <g>
          {/* Base Dome Shape */}
          <path 
            d="M 130 290 C 130 140, 430 140, 430 290 C 430 320, 130 320, 130 290 Z" 
            fill="#67E8F9" 
            stroke="#0E7490" 
            strokeWidth="4" 
          />

          {/* Outer Lower Perimeter Tiles (Aqua / Lime alternating) */}
          <path d="M 135 285 C 145 250, 175 240, 195 270 C 190 295, 145 300, 135 285 Z" fill="url(#tbLimeTileGrad)" stroke="#164E63" strokeWidth="2" />
          <path d="M 198 272 C 215 235, 250 235, 260 268 C 250 295, 205 295, 198 272 Z" fill="url(#tbMintTileGrad)" stroke="#164E63" strokeWidth="2" />
          <path d="M 300 268 C 310 235, 345 235, 362 272 C 355 295, 310 295, 300 268 Z" fill="url(#tbMintTileGrad)" stroke="#164E63" strokeWidth="2" />
          <path d="M 365 270 C 385 240, 415 250, 425 285 C 415 300, 370 295, 365 270 Z" fill="url(#tbLimeTileGrad)" stroke="#164E63" strokeWidth="2" />

          {/* Mid Layer Shell Tiles */}
          <path d="M 160 235 C 180 185, 220 185, 235 230 C 215 245, 175 245, 160 235 Z" fill="url(#tbMintTileGrad)" stroke="#164E63" strokeWidth="2" />
          <path d="M 325 230 C 340 185, 380 185, 400 235 C 385 245, 345 245, 325 230 Z" fill="url(#tbLimeTileGrad)" stroke="#164E63" strokeWidth="2" />

          {/* Top Dome Cap */}
          <ellipse cx="280" cy="148" rx="75" ry="32" fill="url(#tbLimeTileGrad)" stroke="#164E63" strokeWidth="2.5" />
        </g>

        {/* 6. THE TWO OFFICIAL SLOTS ON TOP OF TORTOISE BANK */}
        
        {/* SLOT 1 (LEFT): MEDIUM TERM (🍃 Leaf Icon + Slot) */}
        <g 
          onClick={() => onSlotClick && onSlotClick('medium')}
          onMouseEnter={() => setHoveredSlot('medium')}
          onMouseLeave={() => setHoveredSlot(null)}
          className={`cursor-pointer transition-all duration-300 ${
            activeSlot === 'medium' || hoveredSlot === 'medium' ? 'scale-105 filter brightness-110' : ''
          }`}
          style={{ transformOrigin: '225px 200px' }}
        >
          {/* Hexagonal / Curved Segment Tile for Medium Term */}
          <path 
            d="M 175 220 C 190 170, 255 170, 270 215 C 265 245, 185 245, 175 220 Z" 
            fill={activeSlot === 'medium' || hoveredSlot === 'medium' ? 'url(#tbMediumTileGrad)' : 'url(#tbLimeTileGrad)'} 
            stroke={activeSlot === 'medium' ? '#4D7C0F' : '#3F6212'} 
            strokeWidth={activeSlot === 'medium' ? '4' : '2.5'} 
          />

          {/* Coin Slot Hole 1 (Medium Term) */}
          <ellipse cx="220" cy="165" rx="20" ry="4.5" fill="#0F172A" stroke="#4D7C0F" strokeWidth="1.5" />
          <ellipse cx="220" cy="165" rx="17" ry="2.5" fill="#000000" />

          {/* Leaf Icon (🍃) */}
          <g transform="translate(210, 175) scale(0.9)">
            <path d="M 12 2 C 5 2, 2 8, 2 14 C 2 18, 5 21, 10 21 C 18 21, 21 12, 21 4 C 18 3, 15 2, 12 2 Z" fill="#15803D" stroke="#052E16" strokeWidth="1" />
            <path d="M 4 19 Q 12 12 18 5" stroke="#BBF7D0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>

          {/* Medium Term Text Labels */}
          <text x="225" y="206" textAnchor="middle" fontSize="11" fontWeight="900" fill="#14532D" letterSpacing="0.5">
            MEDIUM TERM
          </text>
          <text x="225" y="220" textAnchor="middle" fontSize="9" fontWeight="800" fill="#365314">
            (e.g. Lego / Camera)
          </text>

          {mediumTermAmount !== undefined && (
            <text x="225" y="233" textAnchor="middle" fontSize="10" fontWeight="900" fill="#15803D">
              {currency}{mediumTermAmount.toFixed(2)}
            </text>
          )}
        </g>

        {/* SLOT 2 (RIGHT): LONG TERM (🏔️ Mountain Icon + Slot) */}
        <g 
          onClick={() => onSlotClick && onSlotClick('long')}
          onMouseEnter={() => setHoveredSlot('long')}
          onMouseLeave={() => setHoveredSlot(null)}
          className={`cursor-pointer transition-all duration-300 ${
            activeSlot === 'long' || hoveredSlot === 'long' ? 'scale-105 filter brightness-110' : ''
          }`}
          style={{ transformOrigin: '335px 200px' }}
        >
          {/* Hexagonal / Curved Segment Tile for Long Term */}
          <path 
            d="M 290 215 C 305 170, 370 170, 385 220 C 375 245, 295 245, 290 215 Z" 
            fill={activeSlot === 'long' || hoveredSlot === 'long' ? 'url(#tbLongTileGrad)' : 'url(#tbLimeTileGrad)'} 
            stroke={activeSlot === 'long' ? '#0369A1' : '#0E7490'} 
            strokeWidth={activeSlot === 'long' ? '4' : '2.5'} 
          />

          {/* Coin Slot Hole 2 (Long Term) */}
          <ellipse cx="340" cy="165" rx="20" ry="4.5" fill="#0F172A" stroke="#0E7490" strokeWidth="1.5" />
          <ellipse cx="340" cy="165" rx="17" ry="2.5" fill="#000000" />

          {/* Mountain Icon (🏔️) */}
          <g transform="translate(325, 175) scale(0.9)">
            <polygon points="15,2 27,20 3,20" fill="#0369A1" stroke="#082F49" strokeWidth="1" />
            <polygon points="15,2 19,8 15,11 11,8" fill="#F8FAFC" />
            <polygon points="8,10 16,20 0,20" fill="#0284C7" stroke="#082F49" strokeWidth="1" />
            <polygon points="8,10 11,14 8,16 5,14" fill="#F8FAFC" />
          </g>

          {/* Long Term Text Labels */}
          <text x="335" y="206" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0369A1" letterSpacing="0.5">
            LONG TERM
          </text>
          <text x="335" y="220" textAnchor="middle" fontSize="9" fontWeight="800" fill="#075985">
            (e.g. Bike / STEM)
          </text>

          {longTermAmount !== undefined && (
            <text x="335" y="233" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0284C7">
              {currency}{longTermAmount.toFixed(2)}
            </text>
          )}
        </g>

        {/* 7. FALLING SILVER / GOLD COINS INTO SLOTS */}
        {showCoinAnimation && (
          <g>
            {/* Coin 1: US Quarter sliding into Right (Long Term) Slot */}
            <g className="animate-bounce" style={{ transformOrigin: '345px 120px' }}>
              <ellipse cx="345" cy="120" rx="16" ry="18" fill="url(#tbSilverCoinGrad)" stroke="#475569" strokeWidth="1.5" />
              <ellipse cx="345" cy="120" rx="13" ry="15" fill="none" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 2" />
              <text x="345" y="125" textAnchor="middle" fontSize="9" fontWeight="900" fill="#1E293B">25¢</text>
            </g>

            {/* Coin 2: Gold Coin on top of dome */}
            <g>
              <ellipse cx="280" cy="115" rx="18" ry="7" fill="url(#tbGoldGrad)" stroke="#B45309" strokeWidth="1.5" />
              <ellipse cx="250" cy="118" rx="16" ry="6" fill="url(#tbGoldGrad)" stroke="#B45309" strokeWidth="1.5" />
            </g>
          </g>
        )}

        {/* 8. ORNATE BRASS KEYHOLE LOCK CLASP (FRONT CENTER) */}
        <g filter="url(#tbGroundShadow)">
          {/* Clasp Outer Plate */}
          <rect x="262" y="252" width="36" height="44" rx="8" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="2.5" />
          
          {/* Clasp Decorative Ridges */}
          <rect x="268" y="258" width="24" height="32" rx="4" fill="#FEF08A" stroke="#B45309" strokeWidth="1.5" />
          
          {/* Keyhole Opening */}
          <circle cx="280" cy="270" r="4.5" fill="#451A03" />
          <polygon points="278,272 282,272 284,284 276,284" fill="#451A03" />
        </g>

        {/* 9. TORTOISE FRONT FEET WITH GOLD CLAWS */}
        {/* Front Left Foot */}
        <g>
          <path d="M 155 350 C 135 375 130 405 155 415 C 180 420 190 395 185 365 Z" fill="url(#tbSkinGrad)" stroke="#14532D" strokeWidth="2.5" />
          <ellipse cx="145" cy="410" rx="7" ry="5" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="158" cy="415" rx="7" ry="5" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="171" cy="412" rx="7" ry="5" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
        </g>
        {/* Front Right Foot */}
        <g>
          <path d="M 375 350 C 395 375 400 405 375 415 C 350 420 340 395 345 365 Z" fill="url(#tbSkinGrad)" stroke="#14532D" strokeWidth="2.5" />
          <ellipse cx="385" cy="410" rx="7" ry="5" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="372" cy="415" rx="7" ry="5" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="359" cy="412" rx="7" ry="5" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
        </g>

        {/* 10. SMILING GREEN TORTOISE HEAD (LEFT SIDE) */}
        <g>
          {/* Head & Neck Shape */}
          <path 
            d="M 145 320 C 105 330 45 310 40 260 C 35 210 95 190 135 220 C 155 235 165 270 160 310 Z" 
            fill="url(#tbSkinGrad)" 
            stroke="#14532D" 
            strokeWidth="3.5" 
          />
          {/* Cute Rosy Blushing Cheek */}
          <ellipse cx="98" cy="285" rx="14" ry="9" fill="#FB7185" opacity="0.6" />
          
          {/* Big Glossy Friendly Eye */}
          <circle cx="108" cy="245" r="16" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <circle cx="105" cy="245" r="10" fill="#0F172A" />
          <circle cx="102" cy="241" r="4" fill="#FFFFFF" />
          <circle cx="109" cy="248" r="1.5" fill="#FFFFFF" />

          {/* Happy Smiling Turtle Mouth */}
          <path d="M 62 276 Q 85 298 112 280" stroke="#14532D" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* 11. GOLDEN NAMEPLATE: "PATIENCE SHELL · BANK VAULT" */}
        <g filter="url(#tbGroundShadow)">
          {/* Brass Nameplate Bar */}
          <rect x="180" y="352" width="200" height="38" rx="10" fill="url(#tbGoldGrad)" stroke="#78350F" strokeWidth="2.5" />
          {/* Corner Rivet Screws */}
          <circle cx="190" cy="371" r="3" fill="#451A03" />
          <circle cx="370" cy="371" r="3" fill="#451A03" />
          {/* Engraved Capital Letters */}
          <text 
            x="280" 
            y="370" 
            textAnchor="middle" 
            fontSize="14" 
            fontWeight="900" 
            fill="#451A03" 
            letterSpacing="1.5"
            fontFamily="system-ui, sans-serif"
          >
            PATIENCE SHELL
          </text>
          <text 
            x="280" 
            y="383" 
            textAnchor="middle" 
            fontSize="8" 
            fontWeight="900" 
            fill="#78350F" 
            letterSpacing="1"
            fontFamily="system-ui, sans-serif"
          >
            🏦 YOUTH BANK VAULT · +4.25% APY
          </text>
        </g>

      </svg>
    </div>
  );
};
