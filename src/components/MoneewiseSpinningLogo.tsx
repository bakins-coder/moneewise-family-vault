import React from 'react';

interface MoneewiseSpinningLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isSpinning?: boolean;
  className?: string;
  onClick?: () => void;
}

export const MoneewiseSpinningLogo: React.FC<MoneewiseSpinningLogoProps> = ({
  size = 'md',
  isSpinning = true,
  className = '',
  onClick
}) => {
  const sizeClasses = {
    sm: 'w-12 h-14',
    md: 'w-20 h-24',
    lg: 'w-32 h-36',
    xl: 'w-44 h-52'
  };

  return (
    <div
      onClick={onClick}
      className={`relative inline-block cursor-pointer select-none group ${sizeClasses[size]} ${className}`}
      title="AjapasWorld MoneeWise Golden Tortoise Shell Emblem"
    >
      {/* Outer Golden Glow Pulse */}
      <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 blur-md opacity-70 group-hover:opacity-100 transition-opacity animate-pulse pointer-events-none" />

      {/* Spinning Container */}
      <div
        className={`w-full h-full relative transition-transform duration-700 ${
          isSpinning ? 'animate-[spin_10s_linear_infinite]' : 'group-hover:scale-105'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* SVG Handcrafted Golden Tortoise Shell Medallion matching screenshot */}
        <svg
          viewBox="0 0 200 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
        >
          <defs>
            {/* Gold Bevel Outer Rim Gradient */}
            <linearGradient id="goldRimGrad" x1="0" y1="0" x2="200" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF176" />
              <stop offset="25%" stopColor="#FFD54F" />
              <stop offset="50%" stopColor="#B78103" />
              <stop offset="75%" stopColor="#FFE082" />
              <stop offset="100%" stopColor="#784B00" />
            </linearGradient>

            {/* Inner Dark Amber/Chocolate Pattern Background */}
            <radialGradient id="shellBackground" cx="100" cy="120" r="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4A2000" />
              <stop offset="60%" stopColor="#2A1000" />
              <stop offset="100%" stopColor="#120500" />
            </radialGradient>

            {/* Glowing Golden Crack / Vein Pattern Gradient */}
            <linearGradient id="goldCrackGrad" x1="0" y1="0" x2="200" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE57F" />
              <stop offset="50%" stopColor="#FFB300" />
              <stop offset="100%" stopColor="#FF8F00" />
            </linearGradient>

            {/* Glossy Top Glass Highlight */}
            <linearGradient id="glossHighlight" x1="100" y1="0" x2="100" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer Egg/Oval Metallic Gold Shell Border */}
          <path
            d="M 100 10 C 160 10 190 60 190 120 C 190 180 160 230 100 230 C 40 230 10 180 10 120 C 10 60 40 10 100 10 Z"
            fill="url(#goldRimGrad)"
            stroke="#5D3A00"
            strokeWidth="4"
          />

          {/* Inner Dark Shell Base */}
          <path
            d="M 100 18 C 152 18 178 64 178 120 C 178 176 152 222 100 222 C 48 222 22 176 22 120 C 22 64 48 18 100 18 Z"
            fill="url(#shellBackground)"
          />

          {/* Tortoise Shell Segments (Scutes) with Glowing Gold Vein Borders */}
          {/* Top Scute */}
          <path
            d="M 100 22 L 135 48 L 100 68 L 65 48 Z"
            fill="#3A1800"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M 100 28 L 125 46 L 100 60 L 75 46 Z" fill="#632B00" opacity="0.8" />

          {/* Upper Center Hexagon */}
          <path
            d="M 100 68 L 145 88 L 145 125 L 100 145 L 55 125 L 55 88 Z"
            fill="#2D1100"
            stroke="url(#goldCrackGrad)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Veins / Cracks inside Upper Center */}
          <path d="M 100 68 L 100 145 M 55 88 L 145 125 M 145 88 L 55 125" stroke="#FFD54F" strokeWidth="1.5" opacity="0.6" />

          {/* Middle Band Scute */}
          <path
            d="M 100 145 L 155 160 L 100 185 L 45 160 Z"
            fill="#401B00"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Bottom Scutes */}
          <path
            d="M 100 185 L 140 216 L 100 220 L 60 216 Z"
            fill="#260C00"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Left Side Scutes */}
          <path
            d="M 22 120 C 22 80 40 50 65 48 L 55 88 L 26 120 Z"
            fill="#2A0F00"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 26 120 L 55 125 L 45 160 L 23 150 C 22 140 22 130 26 120 Z"
            fill="#381500"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Right Side Scutes */}
          <path
            d="M 178 120 C 178 80 160 50 135 48 L 145 88 L 174 120 Z"
            fill="#2A0F00"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 174 120 L 145 125 L 155 160 L 177 150 C 178 140 178 130 174 120 Z"
            fill="#381500"
            stroke="url(#goldCrackGrad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Glossy Top 3D Glass Reflection */}
          <ellipse cx="100" cy="55" rx="65" ry="32" fill="url(#glossHighlight)" />
        </svg>
      </div>
    </div>
  );
};
