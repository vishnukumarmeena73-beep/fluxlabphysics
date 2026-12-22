import React, { useId } from 'react';

/* ==========================================================================
   1. Atmospheric Hero Subtle Field-Line SVG Background (opacity ~0.08)
   ========================================================================== */
export const HeroAtmospherePattern: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09] select-none"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${uid}-dots`} width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#e2f7f9" />
        </pattern>
      </defs>
      <rect width="1440" height="420" fill={`url(#${uid}-dots)`} />
      {/* Gentle wave & field-line arcs evoking interference, flow, and geometry */}
      <path
        d="M -60 320 C 180 210, 420 390, 720 260 C 1020 130, 1240 310, 1520 190"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.8"
      />
      <path
        d="M -60 270 C 200 160, 440 340, 740 210 C 1040 80, 1260 260, 1520 140"
        fill="none"
        stroke="#99f6e4"
        strokeWidth="1.3"
        strokeDasharray="8 10"
      />
      <path
        d="M -60 365 C 210 265, 480 415, 780 295 C 1080 175, 1290 345, 1520 245"
        fill="none"
        stroke="#bae6fd"
        strokeWidth="1.2"
      />
      <circle cx="1180" cy="120" r="120" fill="none" stroke="#ffffff" strokeWidth="1" />
      <circle cx="1180" cy="120" r="175" fill="none" stroke="#99f6e4" strokeWidth="0.9" strokeDasharray="6 8" />
      <circle cx="210" cy="105" r="88" fill="none" stroke="#ffffff" strokeWidth="1" />
      <circle cx="210" cy="105" r="138" fill="none" stroke="#bae6fd" strokeWidth="0.8" />
    </svg>
  );
};

/* ==========================================================================
   2. Flagship Subject Portal Card Artworks (Google Arts & Culture style)
   ========================================================================== */
export const PhysicsPortalArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 400 280" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="52%" stopColor="#0e4f68" />
          <stop offset="100%" stopColor="#092136" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="68%" cy="34%" r="54%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#6366f1" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#092136" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-lens`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="280" fill={`url(#${uid}-glow)`} />
      {/* Wave interference concentric rings */}
      {[42, 74, 106, 138, 170].map((r, i) => (
        <circle
          key={r}
          cx="96"
          cy="112"
          r={r}
          fill="none"
          stroke="#67e8f9"
          strokeWidth={i === 1 ? 1.6 : 1.1}
          opacity={0.44 - i * 0.065}
        />
      ))}
      {[48, 82, 116].map((r, i) => (
        <circle
          key={`b-${r}`}
          cx="296"
          cy="94"
          r={r}
          fill="none"
          stroke="#818cf8"
          strokeWidth="1.2"
          opacity={0.38 - i * 0.08}
        />
      ))}
      {/* Principal optical axis */}
      <line x1="18" y1="112" x2="386" y2="112" stroke="#bae6fd" strokeWidth="1" strokeDasharray="5 5" opacity="0.55" />
      {/* Convex lens */}
      <path d="M 206 32 Q 232 112 206 192 Q 180 112 206 32 Z" fill={`url(#${uid}-lens)`} stroke="#a5f3fc" strokeWidth="2" />
      {/* Converging lens rays */}
      <polyline points="24,72 206,72 316,112 372,132" fill="none" stroke="#fde68a" strokeWidth="2.1" opacity="0.92" />
      <polyline points="24,152 206,152 316,112 372,92" fill="none" stroke="#7dd3fc" strokeWidth="2.1" opacity="0.92" />
      <circle cx="316" cy="112" r="5" fill="#fef08a" />
      <circle cx="316" cy="112" r="12" fill="#fde047" opacity="0.22" />
    </svg>
  );
};

export const ChemistryPortalArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 400 280" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="56%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="72%" cy="32%" r="55%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.48" />
          <stop offset="60%" stopColor="#34d399" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="280" fill={`url(#${uid}-glow)`} />
      {/* 3D Orbital ellipses */}
      <g transform="translate(262 96)">
        <ellipse rx="74" ry="26" fill="none" stroke="#a7f3d0" strokeWidth="1.6" transform="rotate(-24)" opacity="0.65" />
        <ellipse rx="74" ry="26" fill="none" stroke="#fde68a" strokeWidth="1.6" transform="rotate(36)" opacity="0.68" />
        <ellipse rx="62" ry="20" fill="none" stroke="#6ee7b7" strokeWidth="1.3" transform="rotate(88)" opacity="0.42" />
        <circle r="11" fill="#fbbf24" opacity="0.88" />
        <circle r="22" fill="#fde68a" opacity="0.2" />
        <circle cx="52" cy="-28" r="4.5" fill="#ecfdf5" />
        <circle cx="-48" cy="24" r="4" fill="#fde68a" />
      </g>
      {/* Minimal geometric Erlenmeyer flask */}
      <g transform="translate(76 42)">
        <path d="M 46 8 L 74 8 L 74 52 L 108 118 Q 114 130 100 130 L 20 130 Q 6 130 12 118 L 46 52 Z" fill="rgba(255,255,255,0.08)" stroke="#a7f3d0" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 28 88 L 92 88 L 105 114 Q 109 124 98 124 L 22 124 Q 11 124 15 114 Z" fill={`url(#${uid}-liq)`} />
        <line x1="40" y1="8" x2="80" y2="8" stroke="#ecfdf5" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="48" cy="106" r="3.5" fill="#fffbeb" opacity="0.85" />
        <circle cx="70" cy="98" r="2.6" fill="#fffbeb" opacity="0.8" />
        <circle cx="58" cy="68" r="3" fill="#a7f3d0" opacity="0.7" />
      </g>
    </svg>
  );
};

export const MathematicsPortalArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 400 280" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="52%" stopColor="#3730a3" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="36%" cy="30%" r="58%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="280" fill={`url(#${uid}-glow)`} />
      {/* Isometric coordinate mesh */}
      <g stroke="#a5b4fc" strokeWidth="0.9" opacity="0.28">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`h-${i}`} x1={40 + i * 24} y1={172 - i * 16} x2={260 + i * 24} y2={172 - i * 16} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={`v-${i}`} x1={40 + i * 32} y1={172} x2={184 + i * 32} y2={76} />
        ))}
      </g>
      {/* Parametric 3D saddle / wave ribbons */}
      <path d="M 36 146 Q 112 34 202 108 T 368 62" fill="none" stroke="#e9d5ff" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 36 164 Q 118 62 206 128 T 368 84" fill="none" stroke="#93c5fd" strokeWidth="2.1" opacity="0.82" strokeLinecap="round" />
      <path d="M 36 128 Q 108 18 198 88 T 368 42" fill="none" stroke="#c4b5fd" strokeWidth="1.5" opacity="0.58" strokeDasharray="6 6" />
      {/* Vector axes & tangent markers */}
      <circle cx="202" cy="108" r="5" fill="#fef08a" />
      <circle cx="202" cy="108" r="14" fill="#c4b5fd" opacity="0.25" />
      <line x1="202" y1="108" x2="296" y2="66" stroke="#fde68a" strokeWidth="1.8" strokeDasharray="4 4" />
    </svg>
  );
};

export const EconomicsPortalArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 400 280" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="50%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#0f4c5c" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="68%" cy="32%" r="55%">
          <stop offset="0%" stopColor="#fdba74" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#0f4c5c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="280" fill={`url(#${uid}-glow)`} />
      {/* Macro trend bars */}
      {[
        { x: 54, h: 42 },
        { x: 96, h: 68 },
        { x: 138, h: 56 },
        { x: 180, h: 92 },
        { x: 222, h: 80 },
        { x: 264, h: 112 },
        { x: 306, h: 130 },
      ].map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={184 - bar.h}
          width="24"
          height={bar.h}
          rx="6"
          fill="#ffffff"
          opacity="0.14"
        />
      ))}
      {/* Supply & Demand equilibrium curves */}
      <line x1="40" y1="184" x2="360" y2="184" stroke="#fed7aa" strokeWidth="1.2" opacity="0.5" />
      <path d="M 52 52 Q 160 128 348 164" fill="none" stroke="#99f6e4" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 52 168 Q 186 124 342 48" fill="none" stroke="#fdba74" strokeWidth="2.8" strokeLinecap="round" />
      {/* Equilibrium point */}
      <line x1="205" y1="115" x2="205" y2="184" stroke="#fef3c7" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.7" />
      <line x1="40" y1="115" x2="205" y2="115" stroke="#fef3c7" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.7" />
      <circle cx="205" cy="115" r="6" fill="#fef08a" />
      <circle cx="205" cy="115" r="15" fill="#fde68a" opacity="0.25" />
    </svg>
  );
};

/* ==========================================================================
   3. Featured Exhibit & "What's New in Physics" Portrait Artworks
   ========================================================================== */
export const ThermalExhibitArt: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 420 300" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="48%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id={`${uid}-spec`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
      </defs>
      <rect width="420" height="300" fill={`url(#${uid}-bg)`} />
      {/* Blackbody / heat transfer wave contours */}
      <path d="M 38 232 Q 112 214 148 112 T 236 168 T 386 226" fill="none" stroke={`url(#${uid}-spec)`} strokeWidth={compact ? 3.5 : 4} strokeLinecap="round" />
      <path d="M 38 232 Q 126 224 186 156 T 274 198 T 386 232" fill="none" stroke="#fed7aa" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
      <path d="M 38 232 Q 146 230 226 196 T 386 236" fill="none" stroke="#bae6fd" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
      {/* Thermal expansion bar & radiation rings */}
      <circle cx="152" cy="112" r="46" fill="#fef08a" opacity="0.14" />
      <circle cx="152" cy="112" r="6" fill="#fef08a" />
      <line x1="38" y1="238" x2="388" y2="238" stroke="#ffffff" strokeWidth="1" opacity="0.28" />
    </svg>
  );
};

export const FluidsExhibitArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 420 300" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#082f49" />
          <stop offset="52%" stopColor="#0e7490" />
          <stop offset="100%" stopColor="#115e59" />
        </linearGradient>
      </defs>
      <rect width="420" height="300" fill={`url(#${uid}-bg)`} />
      {/* Streamlines over an airfoil / Venturi constriction */}
      {[-72, -48, -24, 0, 24, 48, 72].map((offset, idx) => {
        const y = 148 + offset;
        const pinch = Math.sign(offset || 1) * (14 + Math.abs(offset) * 0.25);
        const cy = offset === 0 ? 112 : 148 + offset * 0.52 + (offset < 0 ? -18 : 16);
        return (
          <path
            key={offset}
            d={`M -10 ${y} C 110 ${y}, 155 ${cy}, 212 ${cy} C 268 ${cy}, 312 ${y - pinch * 0.1}, 430 ${y}`}
            fill="none"
            stroke={idx === 3 ? '#fef08a' : '#a5f3fc'}
            strokeWidth={idx === 2 || idx === 4 ? 2.4 : 1.5}
            opacity={0.78 - Math.abs(offset) * 0.005}
            strokeLinecap="round"
          />
        );
      })}
      {/* Airfoil / streamlined body */}
      <path d="M 152 152 Q 204 128 268 150 Q 208 164 152 152 Z" fill="#0f172a" fillOpacity="0.65" stroke="#67e8f9" strokeWidth="1.8" />
    </svg>
  );
};

export const RayOpticsPortraitArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 320 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="52%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <rect width="320" height="400" fill={`url(#${uid}-bg)`} />
      {/* Prism & rainbow dispersion */}
      <polygon points="160,82 88,214 232,214" fill="rgba(186,230,253,0.14)" stroke="#bae6fd" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="0" y1="168" x2="122" y2="152" stroke="#fef9c3" strokeWidth="3.2" strokeLinecap="round" />
      {[
        { y: 146, c: '#f87171' },
        { y: 158, c: '#fb923c' },
        { y: 170, c: '#fde047' },
        { y: 182, c: '#4ade80' },
        { y: 194, c: '#38bdf8' },
        { y: 206, c: '#a78bfa' },
      ].map((ray) => (
        <polyline
          key={ray.c}
          points={`122,152 198,${ray.y} 320,${ray.y + (ray.y - 140) * 0.9}`}
          fill="none"
          stroke={ray.c}
          strokeWidth="2.2"
          opacity="0.88"
        />
      ))}
    </svg>
  );
};

export const GraphsAtlasPortraitArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 320 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="56%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="320" height="400" fill={`url(#${uid}-bg)`} />
      {/* Subtle coordinate grid */}
      {[60, 100, 140, 180, 220, 260].map((x) => (
        <line key={`gx-${x}`} x1={x} y1="54" x2={x} y2="254" stroke="#a5b4fc" strokeWidth="0.7" opacity="0.2" />
      ))}
      {[74, 114, 154, 194, 234].map((y) => (
        <line key={`gy-${y}`} x1="40" y1={y} x2="280" y2={y} stroke="#a5b4fc" strokeWidth="0.7" opacity="0.2" />
      ))}
      {/* Axes */}
      <line x1="40" y1="244" x2="286" y2="244" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.65" />
      <line x1="56" y1="48" x2="56" y2="262" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.65" />
      {/* Characteristic curves */}
      <path d="M 56 236 C 110 232, 134 128, 276 74" fill="none" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 56 146 Q 112 72 168 146 T 280 146" fill="none" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
      <circle cx="152" cy="144" r="5" fill="#5eead4" />
    </svg>
  );
};

export const ElectrostaticsPortraitArt: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 320 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#311042" />
          <stop offset="50%" stopColor="#4338ca" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="320" height="400" fill={`url(#${uid}-bg)`} />
      {/* Electric dipole field lines */}
      <g fill="none" stroke="#a5f3fc" strokeWidth="1.5" opacity="0.72">
        <path d="M 102 156 C 102 72, 218 72, 218 156" />
        <path d="M 102 156 C 72 34, 248 34, 218 156" />
        <path d="M 102 156 C 102 240, 218 240, 218 156" />
        <path d="M 102 156 C 72 278, 248 278, 218 156" />
        <line x1="102" y1="156" x2="218" y2="156" />
      </g>
      <circle cx="102" cy="156" r="16" fill="#f43f5e" />
      <text x="102" y="162" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="800">+</text>
      <circle cx="218" cy="156" r="16" fill="#38bdf8" />
      <text x="218" y="162" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">−</text>
    </svg>
  );
};
