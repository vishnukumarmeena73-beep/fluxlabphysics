import React from 'react';

/* ==========================================================================
   Class X & Class IX Science — Studio-Grade Luminous Card Cover Illustrations
   --------------------------------------------------------------------------
   • Unified cinematic frame: viewBox="0 0 320 160" (safe margins for pills)
   • Strictly namespaced <defs> IDs: c10-01-*..c10-04-* and c9-01-*..c9-04-*
   • 3-layer depth: Radial backlight halo → double-stroke neon → specular nodes
   • Pure GPU-only hover micro-motion via CSS classes in src/index.css
   ========================================================================== */

function buildSoundPressureWave(): string {
  const xStart = 32;
  const xEnd = 288;
  const yMid = 112;
  const amp = 22;
  const cycles = 3.0;
  const steps = 80;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    // Crest strictly aligns with compression centers
    const y = yMid - amp * Math.cos(cycles * 2 * Math.PI * t);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildCompressionBars(): Array<{ x: number; opacity: number; width: number }> {
  const bars: Array<{ x: number; opacity: number; width: number }> = [];
  const xStart = 32;
  const xEnd = 288;
  const count = 36;
  const cycles = 3.0;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const baseX = xStart + (xEnd - xStart) * u;
    // Longitudinal displacement shifting bars tightly around cos = +1 (compressions)
    const disp = 9.5 * Math.sin(cycles * 2 * Math.PI * u);
    const x = baseX - disp;
    const compression = (Math.cos(cycles * 2 * Math.PI * u) + 1) / 2;
    bars.push({
      x: Number(x.toFixed(1)),
      opacity: Number((0.28 + 0.68 * compression).toFixed(2)),
      width: Number((1.4 + 1.5 * compression).toFixed(2)),
    });
  }
  return bars;
}

const SOUND_WAVE_PATH = buildSoundPressureWave();
const SOUND_BARS = buildCompressionBars();

/* ==========================================================================
   CLASS X — Ch 01: Light – Reflection & Refraction (Concave Mirror)
   ========================================================================== */
export const C10Ch01ConcaveMirrorArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c10-01-halo" cx="56%" cy="50%" r="54%">
        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#06b6d4" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c10-01-star" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="32%" stopColor="#fef08a" />
        <stop offset="68%" stopColor="#2dd4bf" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="176" cy="80" rx="126" ry="58" fill="url(#c10-01-halo)" />

    {/* Optical principal axis */}
    <line x1="24" y1="80" x2="278" y2="80" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.58" strokeDasharray="5 4" />

    {/* Silvered concave mirror hatching */}
    <g stroke="#64748b" strokeWidth="1.3" strokeOpacity="0.65">
      {[28, 44, 60, 76, 92, 108, 124].map((y) => {
        const dy = (y - 80) / 56;
        const x = 258 - 22 * dy * dy;
        return <line key={y} x1={x} y1={y} x2={x + 9} y2={y - 6} />;
      })}
    </g>

    {/* Parallel incident golden rays → reflect precisely through focus F (176, 80) */}
    <g fill="none" strokeLinecap="round" className="c12-art-glow">
      <g stroke="#fde047" strokeWidth="5.5" strokeOpacity="0.18">
        <polyline points="28,44 249,44 126,112" />
        <polyline points="28,116 249,116 126,48" />
        <line x1="28" y1="80" x2="258" y2="80" />
      </g>
      <g stroke="#fef08a" strokeWidth="1.95">
        <polyline points="28,44 249,44 126,112" />
        <polyline points="28,116 249,116 126,48" />
        <line x1="28" y1="80" x2="258" y2="80" strokeOpacity="0.72" />
      </g>
      {/* Crisp arrowheads on ALL 3 incident rays (→ mirror) AND ALL 3 reflected rays (← through F) */}
      <g fill="#fef9c3">
        {/* Incident rays */}
        <polygon points="116,44 106,40.2 106,47.8" />
        <polygon points="116,80 106,76.2 106,83.8" />
        <polygon points="116,116 106,112.2 106,119.8" />
        {/* Reflected rays heading left/inward through focus F (184, 80) */}
        <polygon points="152,97.5 162.5,95.5 159.2,89.4" />
        <polygon points="142,80 152,76.2 152,83.8" />
        <polygon points="152,62.5 159.2,70.6 162.5,64.5" />
      </g>
    </g>

    {/* Sculptural glowing concave mirror arc */}
    <path d="M 236 22 Q 280 80 236 138" fill="none" stroke="#2dd4bf" strokeWidth="8" strokeOpacity="0.22" strokeLinecap="round" />
    <path d="M 236 22 Q 280 80 236 138" fill="none" stroke="#99f6e4" strokeWidth="3.2" strokeLinecap="round" />

    {/* Blazing focal point star */}
    <g className="c12-art-pulse" style={{ transformOrigin: '184px 80px' }}>
      <circle cx="184" cy="80" r="18" fill="url(#c10-01-star)" />
      <circle cx="184" cy="80" r="3.8" fill="#ffffff" />
    </g>
    <text x="184" y="64" textAnchor="middle" fill="#ccfbf1" fontSize="12" fontWeight="700" fontStyle="italic">F</text>
  </svg>
);

/* ==========================================================================
   CLASS X — Ch 02: Human Eye & Colourful World (VIBGYOR Prism Dispersion)
   ========================================================================== */
export const C10Ch02PrismArt: React.FC = () => {
  /* Physically exact dispersion geometry:
     • Incident white ray enters left face at (118, 72.7) angling up-right (slope -0.333)
     • ALL 7 wavelengths bend DOWN toward the prism base at BOTH faces
     • Red (#ef4444) strictly on TOP (least deviated), Violet (#a855f7) strictly on BOTTOM */
  const spectrum = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#6366f1', '#a855f7'];
  const xIn = 118;
  const yIn = 72.7;
  return (
    <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="c10-02-halo" cx="50%" cy="54%" r="55%">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#a855f7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c10-02-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.44" />
          <stop offset="45%" stopColor="#67e8f9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#a5f3fc" stopOpacity="0.34" />
        </linearGradient>
      </defs>

      <ellipse cx="164" cy="84" rx="134" ry="58" fill="url(#c10-02-halo)" />

      {/* Incoming pure white beam with crisp midpoint directional arrowhead */}
      <line x1="24" y1="104" x2={xIn} y2={yIn} stroke="#ffffff" strokeWidth="7.5" strokeOpacity="0.22" strokeLinecap="round" />
      <line x1="24" y1="104" x2={xIn} y2={yIn} stroke="#f8fafc" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="75,87 64.5,86.5 67.2,93.8" fill="#ffffff" />

      {/* Vivid 7-color VIBGYOR spectral fan bending toward prism base at both faces */}
      <g className="c12-art-glow" opacity="0.92" strokeLinecap="round">
        {spectrum.map((color, i) => {
          const yExit = 68.4 + i * 3.1;
          const xExit = 146 + ((yExit - 24) / 108) * 62;
          const yEnd = 71 + i * 10.2;
          const xm = (xExit + 294) / 2;
          const ym = (yExit + yEnd) / 2;
          const angle = Math.atan2(yEnd - yExit, 294 - xExit);
          const ax1 = (xm - 8.5 * Math.cos(angle - 0.42)).toFixed(1);
          const ay1 = (ym - 8.5 * Math.sin(angle - 0.42)).toFixed(1);
          const ax2 = (xm - 8.5 * Math.cos(angle + 0.42)).toFixed(1);
          const ay2 = (ym - 8.5 * Math.sin(angle + 0.42)).toFixed(1);
          const showArrow = i === 0 || i === 3 || i === 6;
          return (
            <g key={color}>
              <line x1={xIn} y1={yIn} x2={xExit.toFixed(1)} y2={yExit.toFixed(1)} stroke={color} strokeWidth="2.1" strokeOpacity="0.72" />
              <line x1={xExit.toFixed(1)} y1={yExit.toFixed(1)} x2="294" y2={yEnd.toFixed(1)} stroke={color} strokeWidth="6.5" strokeOpacity="0.22" />
              <line x1={xExit.toFixed(1)} y1={yExit.toFixed(1)} x2="294" y2={yEnd.toFixed(1)} stroke={color} strokeWidth="2.6" />
              {showArrow && (
                <polygon points={`${(xm + 2 * Math.cos(angle)).toFixed(1)},${(ym + 2 * Math.sin(angle)).toFixed(1)} ${ax1},${ay1} ${ax2},${ay2}`} fill="#ffffff" />
              )}
            </g>
          );
        })}
      </g>

      {/* Sculptural frosted equilateral glass prism */}
      <polygon
        points="146,24 84,132 208,132"
        fill="url(#c10-02-glass)"
        stroke="#cffafe"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Crisp left bevel specular edge */}
      <line x1="145" y1="32" x2="94" y2="122" stroke="#ffffff" strokeOpacity="0.58" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};

/* ==========================================================================
   CLASS X — Ch 03: Electricity (DC Circuit Loop & Ohmic Linear V–I Ramp)
   ========================================================================== */
export const C10Ch03ElectricityArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c10-03-halo" cx="44%" cy="50%" r="54%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="58%" stopColor="#6366f1" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c10-03-vi" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.38" />
      </linearGradient>
    </defs>

    <ellipse cx="152" cy="80" rx="134" ry="58" fill="url(#c10-03-halo)" />

    {/* Left: Clean glowing rectangular DC circuit */}
    <g>
      <rect x="28" y="40" width="114" height="80" rx="6" fill="none" stroke="#38bdf8" strokeWidth="5.5" strokeOpacity="0.16" />
      <rect x="28" y="40" width="114" height="80" rx="6" fill="none" stroke="#7dd3fc" strokeWidth="2" />

      {/* Top glowing coiled resistor filament */}
      <rect x="60" y="31" width="52" height="18" fill="#0f172a" />
      <polyline
        points="58,40 64,31 73,49 82,31 91,49 100,31 108,49 113,40"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="5.5"
        strokeOpacity="0.24"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="c12-art-glow"
      />
      <polyline
        points="58,40 64,31 73,49 82,31 91,49 100,31 108,49 113,40"
        fill="none"
        stroke="#fef08a"
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Bottom DC battery cell: tall thin (+) plate on left, short thick (−) plate on right */}
      <rect x="74" y="109" width="24" height="22" fill="#0f172a" />
      <line x1="80" y1="106" x2="80" y2="134" stroke="#fda4af" strokeWidth="2.0" strokeLinecap="round" />
      <line x1="91" y1="113" x2="91" y2="127" stroke="#7dd3fc" strokeWidth="4.2" strokeLinecap="round" />
      <text x="68" y="114" textAnchor="end" fill="#fda4af" fontSize="11" fontWeight="700">+</text>
      <text x="103" y="114" textAnchor="start" fill="#7dd3fc" fontSize="11" fontWeight="700">−</text>

      {/* Crisp conventional current arrowheads (I) flowing + → resistor → ammeter → − */}
      <g fill="#fef08a">
        <polygon points="28,74 24.4,83.5 31.6,83.5" />
        <polygon points="48,40 39,36.5 39,43.5" />
        <polygon points="132,40 123,36.5 123,43.5" />
        <polygon points="142,110 138.4,100.5 145.6,100.5" />
        <polygon points="116,120 125,116.5 125,123.5" />
      </g>

      {/* Right ammeter dial ring */}
      <circle cx="142" cy="80" r="14" fill="#0f172a" stroke="#67e8f9" strokeWidth="2" />
      <text x="142" y="84.5" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="700">A</text>

      {/* Subtle flowing current dashes on left leg */}
      <line x1="28" y1="108" x2="28" y2="52" stroke="#fef08a" strokeWidth="2" strokeDasharray="7 9" className="c12-art-flow" strokeLinecap="round" />
    </g>

    {/* Right: Glowing linear Ohmic V–I ramp with positive axis arrowheads */}
    <g>
      <polygon points="184,126 286,38 286,126" fill="url(#c10-03-vi)" />
      <polyline points="184,26 184,126 294,126" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="184,20 180.5,28.5 187.5,28.5" fill="#cbd5e1" />
      <polygon points="300,126 291.5,122.5 291.5,129.5" fill="#cbd5e1" />
      <line x1="184" y1="126" x2="286" y2="38" stroke="#38bdf8" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
      <line x1="184" y1="126" x2="286" y2="38" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="286" cy="38" r="5" fill="#fef08a" stroke="#fff" strokeWidth="1.1" />
    </g>
  </svg>
);

/* ==========================================================================
   CLASS X — Ch 04: Magnetic Effects (3D Helical Solenoid & Uniform B Field)
   ========================================================================== */
export const C10Ch04SolenoidArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c10-04-halo" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.26" />
        <stop offset="52%" stopColor="#fbbf24" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c10-04-coil" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="48%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="134" ry="58" fill="url(#c10-04-halo)" />

    {/* Outer returning magnetic field loops (N → S right-to-left) */}
    <g fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.58">
      <path d="M 74 62 C 18 14, 302 14, 246 62" />
      <path d="M 74 98 C 18 146, 302 146, 246 98" />
    </g>
    <g fill="#7dd3fc">
      <polygon points="154,26 164,22.2 164,29.8" />
      <polygon points="154,134 164,130.2 164,137.8" />
    </g>

    {/* Back copper coil loops (depth-faded behind core lines) */}
    <g fill="none" stroke="#b45309" strokeWidth="3.8" strokeLinecap="round" strokeOpacity="0.58">
      {[84, 108, 132, 156, 180, 204].map((x) => (
        <path key={`b-${x}`} d={`M ${x + 12} 44 C ${x - 8} 44, ${x - 8} 116, ${x + 12} 116`} />
      ))}
    </g>

    {/* Uniform straight luminous cyan B-field lines gliding through solenoid core */}
    <g fill="none" strokeLinecap="round">
      {[64, 80, 96].map((y, idx) => (
        <g key={y}>
          <line x1="34" y1={y} x2="282" y2={y} stroke="#38bdf8" strokeWidth="5.5" strokeOpacity="0.18" />
          <line
            x1="34"
            y1={y}
            x2="282"
            y2={y}
            stroke="#67e8f9"
            strokeWidth="2.0"
            strokeDasharray="16 8"
            className="c12-art-flow"
            style={{ animationDelay: `${idx * 0.1}s` }}
          />
          <polygon points={`288,${y} 278,${y - 4} 278,${y + 4}`} fill="#e0f2fe" />
        </g>
      ))}
    </g>

    {/* Front bright copper-amber helical solenoid loops */}
    <g fill="none" strokeLinecap="round">
      {[84, 108, 132, 156, 180, 204].map((x) => (
        <g key={`f-${x}`}>
          <path d={`M ${x + 12} 44 C ${x + 32} 44, ${x + 32} 116, ${x + 12} 116`} stroke="#fbbf24" strokeWidth="7" strokeOpacity="0.2" />
          <path d={`M ${x + 12} 44 C ${x + 32} 44, ${x + 32} 116, ${x + 12} 116`} stroke="url(#c10-04-coil)" strokeWidth="4.2" />
        </g>
      ))}
    </g>
  </svg>
);

/* ==========================================================================
   CLASS IX — Ch 01: Describing Motion (Dual s–t Parabola & v–t Linear Ramp)
   ========================================================================== */
export const C9Ch01MotionArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c9-01-halo" cx="50%" cy="54%" r="54%">
        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.26" />
        <stop offset="58%" stopColor="#fbbf24" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c9-01-st" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.40" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
      </linearGradient>
      <linearGradient id="c9-01-vt" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.02" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="84" rx="134" ry="56" fill="url(#c9-01-halo)" />

    {/* Left: Accelerating s–t Parabola with axis arrowheads */}
    <g className="c12-art-glow">
      <path d="M 38 124 Q 96 116 140 32 L 140 124 Z" fill="url(#c9-01-st)" />
      <polyline points="38,28 38,124 148,124" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="38,22 34.5,30.5 41.5,30.5" fill="#cbd5e1" />
      <polygon points="154,124 145.5,120.5 145.5,127.5" fill="#cbd5e1" />
      <path d="M 38 124 Q 96 116 140 32" fill="none" stroke="#38bdf8" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
      <path d="M 38 124 Q 96 116 140 32" fill="none" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="140" cy="32" r="4.8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
    </g>

    {/* Right: Uniform-acceleration v–t Linear Ramp with axis arrowheads */}
    <g className="c12-art-glow">
      <polygon points="178,124 178,94 282,32 282,124" fill="url(#c9-01-vt)" />
      <polyline points="178,28 178,124 290,124" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="178,22 174.5,30.5 181.5,30.5" fill="#cbd5e1" />
      <polygon points="296,124 287.5,120.5 287.5,127.5" fill="#cbd5e1" />
      <line x1="178" y1="94" x2="282" y2="32" stroke="#fbbf24" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
      <line x1="178" y1="94" x2="282" y2="32" stroke="#fef08a" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="282" cy="32" r="4.8" fill="#fef9c3" stroke="#d97706" strokeWidth="1.2" />
    </g>
  </svg>
);

/* ==========================================================================
   CLASS IX — Ch 02: Forces & Motion (Elastic Collision & Action–Reaction)
   ========================================================================== */
export const C9Ch02CollisionArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c9-02-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef08a" stopOpacity="0.34" />
        <stop offset="48%" stopColor="#60a5fa" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c9-02-left" cx="35%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#ecfeff" />
        <stop offset="40%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0369a1" />
      </radialGradient>
      <radialGradient id="c9-02-right" cx="35%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#fff7ed" />
        <stop offset="40%" stopColor="#fb923c" />
        <stop offset="100%" stopColor="#9a3412" />
      </radialGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="124" ry="56" fill="url(#c9-02-halo)" />

    {/* Radiant central impact flash */}
    <g className="c12-art-pulse" style={{ transformOrigin: '160px 80px' }} stroke="#fef08a" strokeLinecap="round">
      <circle cx="160" cy="80" r="14" fill="#fef08a" fillOpacity="0.28" />
      <line x1="160" y1="50" x2="160" y2="110" strokeWidth="1.8" strokeOpacity="0.8" />
      <line x1="142" y1="62" x2="178" y2="98" strokeWidth="1.4" strokeOpacity="0.58" />
      <line x1="178" y1="62" x2="142" y2="98" strokeWidth="1.4" strokeOpacity="0.58" />
    </g>

    {/* Left sphere + equal-and-opposite outward recoil arrow */}
    <g className="c9-art-recoil-left">
      <line x1="100" y1="80" x2="48" y2="80" stroke="#38bdf8" strokeWidth="6" strokeOpacity="0.2" strokeLinecap="round" />
      <line x1="100" y1="80" x2="48" y2="80" stroke="#7dd3fc" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="39,80 51,74.5 51,85.5" fill="#e0f2fe" />
      <circle cx="128" cy="80" r="30" fill="#38bdf8" fillOpacity="0.18" />
      <circle cx="128" cy="80" r="24" fill="url(#c9-02-left)" stroke="#e0f2fe" strokeWidth="1.5" />
    </g>

    {/* Right sphere + equal-and-opposite outward recoil arrow */}
    <g className="c9-art-recoil-right">
      <line x1="220" y1="80" x2="272" y2="80" stroke="#fb923c" strokeWidth="6" strokeOpacity="0.2" strokeLinecap="round" />
      <line x1="220" y1="80" x2="272" y2="80" stroke="#fdba74" strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="281,80 269,74.5 269,85.5" fill="#ffedd5" />
      <circle cx="192" cy="80" r="30" fill="#fb923c" fillOpacity="0.18" />
      <circle cx="192" cy="80" r="24" fill="url(#c9-02-right)" stroke="#ffedd5" strokeWidth="1.5" />
    </g>
  </svg>
);

/* ==========================================================================
   CLASS IX — Ch 03: Work & Energy (Pendulum Energy Conservation Arc)
   ========================================================================== */
export const C9Ch03PendulumArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c9-03-halo" cx="50%" cy="62%" r="54%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="56%" stopColor="#fbbf24" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c9-03-ke" cx="35%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#ecfeff" />
        <stop offset="40%" stopColor="#22d3ee" />
        <stop offset="100%" stopColor="#0369a1" />
      </radialGradient>
    </defs>

    <ellipse cx="160" cy="86" rx="126" ry="56" fill="url(#c9-03-halo)" />

    {/* Sleek ceiling pivot bar */}
    <line x1="104" y1="22" x2="216" y2="22" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="160" cy="22" r="4" fill="#e0f2fe" />

    {/* Sweeping dotted pendulum arc connecting PE extremes to KE nadir */}
    <path
      d="M 78 68 A 96 96 0 0 0 242 68"
      fill="none"
      stroke="#fde047"
      strokeWidth="2.0"
      strokeOpacity="0.62"
      strokeDasharray="5 5"
      className="c12-art-glow"
    />

    {/* Extreme ghost strings + PE extreme amber orbs */}
    <line x1="160" y1="22" x2="82" y2="69" stroke="#fbbf24" strokeWidth="1.4" strokeOpacity="0.48" strokeDasharray="3 3" />
    <line x1="160" y1="22" x2="238" y2="69" stroke="#fbbf24" strokeWidth="1.4" strokeOpacity="0.48" strokeDasharray="3 3" />
    <circle cx="82" cy="69" r="14" fill="#fbbf24" fillOpacity="0.16" />
    <circle cx="82" cy="69" r="9.5" fill="#fbbf24" fillOpacity="0.58" stroke="#fef08a" strokeWidth="1.3" />
    <circle cx="238" cy="69" r="14" fill="#fbbf24" fillOpacity="0.16" />
    <circle cx="238" cy="69" r="9.5" fill="#fbbf24" fillOpacity="0.58" stroke="#fef08a" strokeWidth="1.3" />

    {/* Center vertical rod + blazing cyan KE nadir orb */}
    <line x1="160" y1="22" x2="160" y2="118" stroke="#bae6fd" strokeWidth="2.3" />
    <g className="c12-art-pulse" style={{ transformOrigin: '160px 118px' }}>
      <circle cx="160" cy="118" r="21" fill="#22d3ee" fillOpacity="0.28" />
      <circle cx="160" cy="118" r="13.5" fill="url(#c9-03-ke)" stroke="#ffffff" strokeWidth="1.5" />
    </g>
  </svg>
);

/* ==========================================================================
   CLASS IX — Ch 04: Sound Waves (Compressions + Pressure Sine Wave)
   ========================================================================== */
export const C9Ch04SoundWaveArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c9-04-halo" cx="50%" cy="52%" r="55%">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
        <stop offset="58%" stopColor="#22d3ee" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c9-04-wave" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#34d399" />
        <stop offset="50%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="82" rx="134" ry="56" fill="url(#c9-04-halo)" />

    {/* Top Half: Longitudinal compression & rarefaction acoustic bars */}
    <g className="c12-art-glow">
      {SOUND_BARS.map((bar, idx) => (
        <line
          key={idx}
          x1={bar.x}
          y1="26"
          x2={bar.x}
          y2="72"
          stroke="#5eead4"
          strokeWidth={bar.width}
          strokeOpacity={bar.opacity}
          strokeLinecap="round"
        />
      ))}
    </g>

    {/* Alignment reference line */}
    <line x1="28" y1="112" x2="292" y2="112" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.5" strokeDasharray="4 4" />

    {/* Bottom Half: Golden-mint pressure sine wave aligned strictly crest-to-compression */}
    <path d={SOUND_WAVE_PATH} fill="none" stroke="#34d399" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
    <path d={SOUND_WAVE_PATH} fill="none" stroke="url(#c9-04-wave)" strokeWidth="2.5" strokeLinecap="round" className="c12-art-glow" />

    {/* Subtle vertical alignment ticks at the 3 compression peaks */}
    {[32, 117.3, 202.7, 288].map((x) => (
      <circle key={x} cx={x} cy="90" r="3" fill="#fef08a" fillOpacity="0.9" />
    ))}
  </svg>
);
