import React from 'react';

interface MenuCustomVisualProps {
  visualId: string;
  label: string;
}

export const MenuCustomVisual: React.FC<MenuCustomVisualProps> = ({ visualId, label }) => {
  switch (visualId) {
    case 'chicken-burger':
      return (
        <div
          role="img"
          aria-label={label}
          className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#231a12] via-[#362617] to-[#121614] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(230,198,138,0.22),transparent_65%)]" />
          <svg viewBox="0 0 220 150" className="w-48 h-36 relative z-10 drop-shadow-xl" aria-hidden="true">
            <ellipse cx="110" cy="132" rx="68" ry="10" fill="rgba(0,0,0,0.45)" />
            {/* Bottom bun */}
            <path d="M58 106 Q110 122 162 106 L158 122 Q110 132 62 122 Z" fill="#D59A54" />
            {/* Crispy golden chicken fillet */}
            <path d="M52 88 Q75 79 110 82 Q145 79 168 88 Q170 100 156 105 Q110 112 64 105 Q50 100 52 88 Z" fill="#E39738" stroke="#A65E1B" strokeWidth="1.5" />
            {/* Cheddar cheese */}
            <path d="M58 82 L162 82 L145 96 L112 87 L82 95 Z" fill="#F5BE3E" />
            {/* Crisp lettuce */}
            <path d="M54 78 Q68 68 82 77 Q98 67 112 77 Q128 67 142 77 Q156 68 166 78 Q145 86 110 85 Q75 86 54 78 Z" fill="#529E44" />
            {/* Tomato slices */}
            <ellipse cx="86" cy="71" rx="22" ry="6" fill="#D43B2E" />
            <ellipse cx="134" cy="71" rx="22" ry="6" fill="#D43B2E" />
            {/* Top sesame bun */}
            <path d="M56 66 Q58 26 110 26 Q162 26 164 66 Q110 74 56 66 Z" fill="#E2A459" />
            <path d="M62 60 Q72 34 110 32 Q140 33 154 50" fill="none" stroke="#F6C885" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
            {/* Sesame seeds */}
            <ellipse cx="85" cy="40" rx="3" ry="1.6" fill="#F8E7C8" transform="rotate(-18 85 40)" />
            <ellipse cx="105" cy="35" rx="3" ry="1.6" fill="#F8E7C8" transform="rotate(12 105 35)" />
            <ellipse cx="126" cy="39" rx="3" ry="1.6" fill="#F8E7C8" transform="rotate(-10 126 39)" />
            <ellipse cx="96" cy="48" rx="3" ry="1.6" fill="#F8E7C8" transform="rotate(20 96 48)" />
            <ellipse cx="118" cy="49" rx="3" ry="1.6" fill="#F8E7C8" transform="rotate(-15 118 49)" />
            <ellipse cx="138" cy="51" rx="3" ry="1.6" fill="#F8E7C8" transform="rotate(15 138 51)" />
          </svg>
        </div>
      );

    case 'mirinda':
      return (
        <div
          role="img"
          aria-label={label}
          className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#291709] via-[#40210a] to-[#111714] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(249,115,22,0.28),transparent_65%)]" />
          <svg viewBox="0 0 200 150" className="w-40 h-36 relative z-10 drop-shadow-xl" aria-hidden="true">
            <ellipse cx="100" cy="134" rx="42" ry="7" fill="rgba(0,0,0,0.45)" />
            {/* Orange slice garnish */}
            <circle cx="126" cy="40" r="19" fill="#F97316" />
            <circle cx="126" cy="40" r="15" fill="#FDBA74" />
            <circle cx="126" cy="40" r="12" fill="#FB923C" />
            {/* Glass body */}
            <path d="M72 34 L128 34 L120 130 L80 130 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
            {/* Sparkling orange liquid */}
            <path d="M74 48 L126 48 L119 128 L81 128 Z" fill="url(#mirindaGrad)" />
            {/* Ice cubes */}
            <rect x="82" y="55" width="16" height="16" rx="3" fill="rgba(255,255,255,0.35)" transform="rotate(-12 90 63)" />
            <rect x="102" y="64" width="16" height="16" rx="3" fill="rgba(255,255,255,0.3)" transform="rotate(14 110 72)" />
            {/* Fizz bubbles */}
            <circle cx="89" cy="96" r="2.2" fill="#FFF7ED" opacity="0.7" />
            <circle cx="108" cy="108" r="1.8" fill="#FFF7ED" opacity="0.65" />
            <circle cx="96" cy="116" r="2.5" fill="#FFF7ED" opacity="0.6" />
            <circle cx="112" cy="90" r="1.5" fill="#FFF7ED" opacity="0.75" />
            <defs>
              <linearGradient id="mirindaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case 'seven-up':
      return (
        <div
          role="img"
          aria-label={label}
          className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#0e2618] via-[#133822] to-[#0c1410] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(74,222,128,0.22),transparent_65%)]" />
          <svg viewBox="0 0 200 150" className="w-40 h-36 relative z-10 drop-shadow-xl" aria-hidden="true">
            <ellipse cx="100" cy="134" rx="42" ry="7" fill="rgba(0,0,0,0.45)" />
            {/* Lime wheel */}
            <circle cx="126" cy="40" r="18" fill="#22C55E" />
            <circle cx="126" cy="40" r="14.5" fill="#DCFCE7" />
            <circle cx="126" cy="40" r="11.5" fill="#86EFAC" />
            {/* Glass body */}
            <path d="M72 34 L128 34 L120 130 L80 130 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.48)" strokeWidth="2" />
            {/* Crisp citrus clear-emerald liquid */}
            <path d="M74 48 L126 48 L119 128 L81 128 Z" fill="url(#sevenGrad)" />
            {/* Ice cubes */}
            <rect x="83" y="54" width="16" height="16" rx="3" fill="rgba(255,255,255,0.4)" transform="rotate(10 91 62)" />
            <rect x="101" y="65" width="15" height="15" rx="3" fill="rgba(255,255,255,0.35)" transform="rotate(-16 108 72)" />
            {/* Effervescent bubbles */}
            <circle cx="88" cy="100" r="2.2" fill="#FFFFFF" opacity="0.75" />
            <circle cx="104" cy="92" r="2.6" fill="#FFFFFF" opacity="0.7" />
            <circle cx="111" cy="112" r="1.8" fill="#FFFFFF" opacity="0.7" />
            <circle cx="95" cy="118" r="2" fill="#FFFFFF" opacity="0.65" />
            <defs>
              <linearGradient id="sevenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.75" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case 'mineral-water':
      return (
        <div
          role="img"
          aria-label={label}
          className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#0e2028] via-[#122d38] to-[#0d1519] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(125,211,252,0.22),transparent_65%)]" />
          <svg viewBox="0 0 210 150" className="w-44 h-36 relative z-10 drop-shadow-xl" aria-hidden="true">
            <ellipse cx="105" cy="134" rx="54" ry="7" fill="rgba(0,0,0,0.45)" />
            {/* Sleek luxury glass water bottle */}
            <rect x="76" y="18" width="14" height="8" rx="2" fill="#C9A66B" />
            <path d="M77 26 L89 26 L93 48 Q98 54 98 62 L98 128 Q98 132 94 132 L72 132 Q68 132 68 128 L68 62 Q68 54 73 48 Z" fill="rgba(186,230,253,0.22)" stroke="rgba(224,242,254,0.65)" strokeWidth="1.8" />
            <rect x="71" y="72" width="24" height="30" rx="2" fill="#102C25" stroke="#C9A66B" strokeWidth="1" />
            <line x1="76" y1="84" x2="90" y2="84" stroke="#C9A66B" strokeWidth="1.5" />
            <line x1="78" y1="90" x2="88" y2="90" stroke="#E8DFD0" strokeWidth="1" opacity="0.8" />
            {/* Matching water tumbler with ice */}
            <path d="M114 76 L150 76 L145 132 L119 132 Z" fill="rgba(186,230,253,0.2)" stroke="rgba(224,242,254,0.65)" strokeWidth="1.8" />
            <path d="M116 90 L148 90 L144 130 L120 130 Z" fill="rgba(56,189,248,0.35)" />
            <rect x="123" y="94" width="12" height="12" rx="2" fill="rgba(255,255,255,0.4)" transform="rotate(-14 129 100)" />
          </svg>
        </div>
      );

    case 'energy-drink':
    default:
      return (
        <div
          role="img"
          aria-label={label}
          className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#1f1629] via-[#17212b] to-[#0e1214] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,166,107,0.26),transparent_65%)]" />
          <svg viewBox="0 0 200 150" className="w-40 h-36 relative z-10 drop-shadow-xl" aria-hidden="true">
            <ellipse cx="100" cy="134" rx="44" ry="7" fill="rgba(0,0,0,0.5)" />
            {/* Chilled highball glass */}
            <path d="M74 30 L126 30 L120 130 L80 130 Z" fill="rgba(255,255,255,0.1)" stroke="rgba(201,166,107,0.65)" strokeWidth="2" />
            {/* Golden amber energy liquid */}
            <path d="M76 46 L124 46 L119 128 L81 128 Z" fill="url(#energyGrad)" />
            {/* Ice cubes */}
            <rect x="83" y="54" width="15" height="15" rx="3" fill="rgba(255,255,255,0.35)" transform="rotate(-12 90 61)" />
            <rect x="102" y="62" width="15" height="15" rx="3" fill="rgba(255,255,255,0.3)" transform="rotate(15 109 69)" />
            {/* Crisp lightning highlight */}
            <path d="M104 76 L94 94 L102 94 L96 112 L110 90 L101 90 Z" fill="#FEF3C7" opacity="0.85" />
            <defs>
              <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
  }
};
