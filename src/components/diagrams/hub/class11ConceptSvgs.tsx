import React from 'react';

/* Class XI Unique Core-Concept Physics Diagrams (viewBox="0 0 280 120") */

/** XI Ch 01: Precision Vernier Caliper / Scale interval ticks */
export const XiCh01VernierSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Main scale bar */}
    <rect x="44" y="32" width="192" height="22" rx="3" fill="#0f172a" fillOpacity="0.65" stroke="#94a3b8" strokeWidth="1.2" />
    {Array.from({ length: 21 }).map((_, i) => {
      const x = 52 + i * 8.8;
      const major = i % 5 === 0;
      return <line key={i} x1={x} y1="54" x2={x} y2={major ? 40 : 46} stroke={major ? '#e2e8f0' : '#94a3b8'} strokeWidth={major ? 1.4 : 1} />;
    })}
    {/* Vernier sliding scale */}
    <rect x="96" y="54" width="88" height="20" rx="3" fill="#0284c7" fillOpacity="0.32" stroke="#38bdf8" strokeWidth="1.4" />
    {Array.from({ length: 11 }).map((_, i) => {
      const x = 104 + i * 7.2;
      return <line key={`v-${i}`} x1={x} y1="54" x2={x} y2={i === 5 ? 68 : 63} stroke={i === 5 ? '#fde047' : '#7dd3fc'} strokeWidth={i === 5 ? 1.8 : 1.1} />;
    })}
    {/* Highlighted interval bracket */}
    <line x1="52" y1="22" x2="140" y2="22" stroke="#fde047" strokeWidth="1.5" />
    <line x1="52" y1="18" x2="52" y2="26" stroke="#fde047" strokeWidth="1.5" />
    <line x1="140" y1="18" x2="140" y2="26" stroke="#fde047" strokeWidth="1.5" />
    <text x="96" y="18" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="800">Δx = MSR + VSR × LC</text>
  </svg>
);

/** XI Ch 02: v–t straight line graph with shaded trapezoidal displacement area */
export const XiCh02VtGraphSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <polygon points="68,86 68,58 202,24 202,86" fill="#38bdf8" fillOpacity="0.22" />
    <line x1="68" y1="86" x2="222" y2="86" stroke="#cbd5e1" strokeWidth="1.4" />
    <line x1="68" y1="86" x2="68" y2="18" stroke="#cbd5e1" strokeWidth="1.4" />
    <line x1="68" y1="58" x2="202" y2="24" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" />
    <line x1="202" y1="24" x2="202" y2="86" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="3 3" />
    <circle cx="68" cy="58" r="3" fill="#fde047" />
    <circle cx="202" cy="24" r="3" fill="#fde047" />
    <text x="61" y="61" textAnchor="end" fill="#fde047" fontSize="8.5" fontWeight="800">u</text>
    <text x="208" y="26" fill="#fde047" fontSize="8.5" fontWeight="800">v</text>
    <text x="135" y="68" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="700">Area = s</text>
    <text x="62" y="22" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">v</text>
    <text x="222" y="96" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">t →</text>
  </svg>
);

/** XI Ch 03: Parabolic projectile arc launched at θ showing u, max height H, range R */
export const XiCh03ProjectileSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="48" y1="86" x2="232" y2="86" stroke="#cbd5e1" strokeWidth="1.3" />
    <path d="M 56 86 Q 140 -14 224 86" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
    {/* Max height dashed H */}
    <line x1="140" y1="36" x2="140" y2="86" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 3" />
    <text x="146" y="64" fill="#fef08a" fontSize="8.5" fontWeight="800">H</text>
    {/* Initial velocity vector u */}
    <line x1="56" y1="86" x2="92" y2="43" stroke="#34d399" strokeWidth="2.2" />
    <polygon points="95,39 87,42 93,47" fill="#34d399" />
    <text x="72" y="54" fill="#6ee7b7" fontSize="9" fontWeight="800">u</text>
    <path d="M 74 86 A 18 18 0 0 0 68 72" fill="none" stroke="#fde047" strokeWidth="1.2" />
    <text x="80" y="79" fill="#fde047" fontSize="8" fontWeight="700">θ</text>
    <circle cx="140" cy="36" r="3.4" fill="#fde047" />
    <text x="140" y="97" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="700">Range R</text>
  </svg>
);

/** XI Ch 04: Block on inclined plane (θ) with FBD vectors N, mg, mg sinθ, f */
export const XiCh04InclinedPlaneSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <polygon points="64,92 216,92 216,32" fill="#0f172a" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="1.4" />
    <text x="88" y="88" fill="#cbd5e1" fontSize="8" fontWeight="700">θ</text>
    <g transform="translate(142,57) rotate(-21.5)">
      <rect x="-15" y="-16" width="30" height="16" rx="3" fill="#38bdf8" fillOpacity="0.3" stroke="#7dd3fc" strokeWidth="1.4" />
    </g>
    {/* N (normal up-left) */}
    <line x1="139" y1="50" x2="127" y2="20" stroke="#38bdf8" strokeWidth="2" />
    <polygon points="125,16 124,23 131,21" fill="#38bdf8" />
    <text x="119" y="25" textAnchor="end" fill="#7dd3fc" fontSize="8.5" fontWeight="800">N</text>
    {/* mg (straight down) */}
    <line x1="139" y1="50" x2="139" y2="85" stroke="#fde047" strokeWidth="2" />
    <polygon points="139,90 135.5,83 142.5,83" fill="#fde047" />
    <text x="145" y="84" fill="#fef08a" fontSize="8" fontWeight="800">mg</text>
    {/* f (up slope) */}
    <line x1="139" y1="50" x2="167" y2="39" stroke="#fb7185" strokeWidth="2" />
    <polygon points="172,37 164,37 167,43" fill="#fb7185" />
    <text x="176" y="40" fill="#fda4af" fontSize="8.5" fontWeight="800">f</text>
    {/* mg sinθ (down slope) */}
    <line x1="139" y1="50" x2="108" y2="62" stroke="#34d399" strokeWidth="1.8" />
    <polygon points="103,64 111,64 108,58" fill="#34d399" />
    <text x="98" y="57" textAnchor="end" fill="#6ee7b7" fontSize="7.2" fontWeight="700">mg sinθ</text>
  </svg>
);

/** XI Ch 05: Variable Force F(x) curve with shaded positive work integral area */
export const XiCh05WorkIntegralSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <path d="M 88 84 L 88 52 C 114 14, 152 16, 186 42 L 186 84 Z" fill="#34d399" fillOpacity="0.28" />
    <line x1="56" y1="84" x2="226" y2="84" stroke="#cbd5e1" strokeWidth="1.4" />
    <line x1="56" y1="84" x2="56" y2="18" stroke="#cbd5e1" strokeWidth="1.4" />
    <path d="M 62 72 C 88 46, 118 14, 156 26 C 182 34, 204 54, 222 70" fill="none" stroke="#34d399" strokeWidth="2.3" strokeLinecap="round" />
    <line x1="88" y1="52" x2="88" y2="84" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 2" />
    <line x1="186" y1="42" x2="186" y2="84" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 2" />
    <text x="137" y="64" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="800">W</text>
    <text x="88" y="95" textAnchor="middle" fill="#fde047" fontSize="7.5" fontWeight="700">x₁</text>
    <text x="186" y="95" textAnchor="middle" fill="#fde047" fontSize="7.5" fontWeight="700">x₂</text>
    <text x="48" y="25" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">F</text>
  </svg>
);

/** XI Ch 06: Spinning rigid disc with ω arrow & tangential force F at radius r */
export const XiCh06RotationSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <circle cx="140" cy="56" r="34" fill="#38bdf8" fillOpacity="0.16" stroke="#7dd3fc" strokeWidth="2" />
    <circle cx="140" cy="56" r="14" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <circle cx="140" cy="56" r="4" fill="#e2e8f0" />
    {/* Radius vector r */}
    <line x1="140" y1="56" x2="174" y2="56" stroke="#fde047" strokeWidth="1.8" />
    <text x="157" y="51" textAnchor="middle" fill="#fef08a" fontSize="8.5" fontWeight="800">r</text>
    {/* Tangential force F */}
    <line x1="174" y1="56" x2="174" y2="24" stroke="#fb7185" strokeWidth="2.2" />
    <polygon points="174,19 170.5,26 177.5,26" fill="#fb7185" />
    <text x="183" y="30" fill="#fda4af" fontSize="9" fontWeight="800">F</text>
    {/* Curved ω rotation arrow */}
    <path d="M 116 26 A 38 38 0 0 0 100 54" fill="none" stroke="#34d399" strokeWidth="1.9" />
    <polygon points="118,24 111,24 114,30" fill="#34d399" />
    <text x="95" y="34" textAnchor="end" fill="#6ee7b7" fontSize="9.5" fontWeight="800">ω</text>
  </svg>
);

/** XI Ch 07: Kepler elliptical orbit with Sun at one focus & equal-area swept sectors ΔA₁ = ΔA₂ */
export const XiCh07KeplerSvg: React.FC = () => {
  // Ellipse centered at (140, 56), rx = 74, ry = 36 => c = sqrt(74^2 - 36^2) ≈ 64.6
  const fx = 140 - 44; // visual focus inside ellipse
  return (
    <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
      {/* Equal area sectors */}
      <path d={`M ${fx} 56 L 74 42 A 74 36 0 0 0 74 70 Z`} fill="#38bdf8" fillOpacity="0.28" stroke="#67e8f9" strokeWidth="1" />
      <path d={`M ${fx} 56 L 204 42 A 74 36 0 0 1 212 52 Z`} fill="#fbbf24" fillOpacity="0.28" stroke="#fde047" strokeWidth="1" />
      <ellipse cx="140" cy="56" rx="74" ry="36" fill="none" stroke="#cbd5e1" strokeWidth="1.6" />
      <circle cx={fx} cy="56" r="8" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.2" />
      <circle cx="74" cy="42" r="3" fill="#38bdf8" />
      <circle cx="204" cy="42" r="3" fill="#38bdf8" />
      <text x="155" y="42" fill="#fef08a" fontSize="7.2" fontWeight="700">ΔA₂</text>
      <text x="78" y="60" textAnchor="middle" fill="#bae6fd" fontSize="7.2" fontWeight="700">ΔA₁</text>
    </svg>
  );
};

/** XI Ch 08: Stress–Strain curve showing Hookean linear region, yield peak & fracture point */
export const XiCh08StressStrainSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="60" y1="88" x2="226" y2="88" stroke="#cbd5e1" strokeWidth="1.4" />
    <line x1="60" y1="88" x2="60" y2="18" stroke="#cbd5e1" strokeWidth="1.4" />
    {/* Curve: linear Hooke -> yield -> UTS peak -> fracture */}
    <path d="M 60 88 L 96 42 C 110 26, 128 32, 152 24 C 176 18, 198 30, 212 48" fill="none" stroke="#fb923c" strokeWidth="2.4" strokeLinecap="round" />
    {/* Key points */}
    <circle cx="96" cy="42" r="2.8" fill="#34d399" />
    <circle cx="156" cy="23" r="2.8" fill="#fde047" />
    <circle cx="212" cy="48" r="3" fill="#f43f5e" />
    <text x="96" y="54" fill="#6ee7b7" fontSize="7" fontWeight="700">A</text>
    <text x="156" y="16" textAnchor="middle" fill="#fef08a" fontSize="7" fontWeight="700">UTS</text>
    <text x="216" y="45" fill="#fda4af" fontSize="7" fontWeight="700">E</text>
    <text x="54" y="25" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">σ</text>
    <text x="226" y="99" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">ε →</text>
  </svg>
);

/** XI Ch 09: Venturi tube with compressing streamlines + two piezometer height columns (h₁ > h₂) */
export const XiCh09VenturiSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Open piezometer tubes */}
    <rect x="74" y="14" width="12" height="44" fill="#0f172a" fillOpacity="0.5" stroke="#bae6fd" strokeWidth="1.2" />
    <rect x="75" y="24" width="10" height="36" fill="#38bdf8" fillOpacity="0.72" />
    <rect x="134" y="24" width="12" height="44" fill="#0f172a" fillOpacity="0.5" stroke="#bae6fd" strokeWidth="1.2" />
    <rect x="135" y="44" width="10" height="24" fill="#22d3ee" fillOpacity="0.72" />
    <text x="69" y="27" textAnchor="end" fill="#fde047" fontSize="7.5" fontWeight="800">h₁</text>
    <text x="152" y="47" fill="#fde047" fontSize="7.5" fontWeight="800">h₂</text>
    {/* Venturi pipe */}
    <path d="M 42 54 C 96 54, 112 66, 140 66 C 168 66, 184 54, 238 54 L 238 96 C 184 96, 168 84, 140 84 C 112 84, 96 96, 42 96 Z" fill="#0284c7" fillOpacity="0.45" stroke="#e0f2fe" strokeWidth="1.6" />
    {[-0.55, 0, 0.55].map((s) => (
      <path
        key={s}
        d={`M 44 ${75 + s * 20} C 96 ${75 + s * 20}, 112 ${75 + s * 8.5}, 140 ${75 + s * 8.5} C 168 ${75 + s * 8.5}, 184 ${75 + s * 20}, 236 ${75 + s * 20}`}
        fill="none"
        stroke={s === 0 ? '#fde047' : '#bae6fd'}
        strokeWidth={s === 0 ? 1.5 : 1.1}
      />
    ))}
  </svg>
);

/** XI Ch 10: Water heating curve T vs Q with flat 0 °C (Lf) and 100 °C (Lv) plateaus */
export const XiCh10HeatingCurveSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="56" y1="88" x2="232" y2="88" stroke="#cbd5e1" strokeWidth="1.3" />
    <line x1="56" y1="88" x2="56" y2="18" stroke="#cbd5e1" strokeWidth="1.3" />
    <polyline points="60,82 76,68 114,68 150,34 208,34 226,18" fill="none" stroke="#fb923c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    {[
      [76, 68],
      [114, 68],
      [150, 34],
      [208, 34],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" fill="#fef08a" />
    ))}
    <text x="95" y="62" textAnchor="middle" fill="#bae6fd" fontSize="8" fontWeight="800">L<tspan dy="2" fontSize="6">f</tspan></text>
    <text x="179" y="28" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="800">L<tspan dy="2" fontSize="6">v</tspan></text>
    <text x="51" y="37" textAnchor="end" fill="#fde047" fontSize="7" fontWeight="700">100</text>
    <text x="51" y="71" textAnchor="end" fill="#7dd3fc" fontSize="7" fontWeight="700">0°C</text>
  </svg>
);

/** XI Ch 11: Carnot P–V cyclic loop (2 isothermals + 2 steeper adiabatics enclosing W) */
export const XiCh11CarnotPvSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="60" y1="88" x2="226" y2="88" stroke="#cbd5e1" strokeWidth="1.3" />
    <line x1="60" y1="88" x2="60" y2="18" stroke="#cbd5e1" strokeWidth="1.3" />
    <path d="M 86 26 Q 124 40 166 44 L 194 74 Q 146 68 110 56 Z" fill="#f97316" fillOpacity="0.28" stroke="#fde047" strokeWidth="1.9" strokeLinejoin="round" />
    {/* Cycle arrows */}
    <polygon points="132,39 125,35 126,41" fill="#fde047" />
    <polygon points="144,68 151,72 150,66" fill="#fde047" />
    <text x="138" y="56" textAnchor="middle" fill="#fef08a" fontSize="9" fontWeight="800">W</text>
    <text x="54" y="25" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">P</text>
    <text x="224" y="99" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">V →</text>
    <text x="132" y="29" fill="#fda4af" fontSize="7.2" fontWeight="700">T₁</text>
    <text x="148" y="80" fill="#7dd3fc" fontSize="7.2" fontWeight="700">T₂</text>
  </svg>
);

/** XI Ch 12: Cubic gas chamber with velocity-arrowed molecules + Maxwell speed bell curve */
export const XiCh12KineticTheorySvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Gas box */}
    <rect x="46" y="28" width="76" height="58" rx="4" fill="#0f172a" fillOpacity="0.55" stroke="#94a3b8" strokeWidth="1.4" />
    {[
      { x: 64, y: 44, dx: 12, dy: -6, c: '#38bdf8' },
      { x: 96, y: 42, dx: -10, dy: 9, c: '#fde047' },
      { x: 68, y: 72, dx: 11, dy: -8, c: '#34d399' },
      { x: 102, y: 70, dx: -9, dy: -10, c: '#fb923c' },
    ].map((m, i) => (
      <g key={i}>
        <line x1={m.x} y1={m.y} x2={m.x + m.dx} y2={m.y + m.dy} stroke={m.c} strokeWidth="1.3" />
        <circle cx={m.x} cy={m.y} r="3.4" fill={m.c} />
      </g>
    ))}
    {/* Right: Maxwell-Boltzmann speed distribution */}
    <g transform="translate(142 0)">
      <line x1="6" y1="84" x2="92" y2="84" stroke="#cbd5e1" strokeWidth="1.2" />
      <line x1="6" y1="84" x2="6" y2="24" stroke="#cbd5e1" strokeWidth="1.2" />
      <path d="M 6 84 C 18 76, 28 24, 42 28 C 56 32, 68 78, 92 82" fill="#38bdf8" fillOpacity="0.22" stroke="#67e8f9" strokeWidth="2" />
      <text x="44" y="23" textAnchor="middle" fill="#fde047" fontSize="7" fontWeight="700">vₚ</text>
      <text x="90" y="95" textAnchor="end" fill="#cbd5e1" fontSize="7" fontWeight="700">v →</text>
    </g>
  </svg>
);

/** XI Ch 13: Horizontal spring-mass oscillator + sinusoidal x(t) SHM waveform */
export const XiCh13ShmSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Wall + spring + mass block */}
    <line x1="48" y1="38" x2="48" y2="74" stroke="#cbd5e1" strokeWidth="2.4" />
    <polyline points="48,56 56,48 64,64 72,48 80,64 88,48 96,56" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinejoin="round" />
    <rect x="96" y="42" width="28" height="28" rx="4" fill="#0ea5e9" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.6" />
    <text x="110" y="59" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">m</text>
    {/* Sinusoidal x(t) waveform */}
    <line x1="146" y1="56" x2="238" y2="56" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
    <path d="M 146 56 Q 158 26 170 56 T 194 56 T 218 56 T 238 42" fill="none" stroke="#5eead4" strokeWidth="2.2" strokeLinecap="round" />
    <text x="158" y="34" textAnchor="middle" fill="#fde047" fontSize="7.5" fontWeight="700">+A</text>
    <text x="182" y="81" textAnchor="middle" fill="#fde047" fontSize="7.5" fontWeight="700">−A</text>
  </svg>
);

/** XI Ch 14: 3rd-harmonic standing wave clearly marking Nodes (N) and Antinodes (A) */
export const XiCh14StandingWaveSvg: React.FC = () => {
  const x0 = 48;
  const w = 184;
  const y0 = 56;
  const env = (sign: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      pts.push(`${i === 0 ? 'M' : 'L'} ${(x0 + t * w).toFixed(1)} ${(y0 + sign * Math.sin(t * 3 * Math.PI) * 26).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
      <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
      <path d={env(-1)} fill="none" stroke="#5eead4" strokeWidth="2.2" />
      <path d={env(1)} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.72" />
      {/* Nodes */}
      {[0, 1 / 3, 2 / 3, 1].map((t, i) => (
        <g key={`n-${i}`}>
          <circle cx={x0 + t * w} cy={y0} r="3.4" fill="#fde047" />
          <text x={x0 + t * w} y={y0 + 13} textAnchor="middle" fill="#fef08a" fontSize="7.5" fontWeight="800">N</text>
        </g>
      ))}
      {/* Antinodes */}
      {[1 / 6, 3 / 6, 5 / 6].map((t, i) => (
        <text key={`a-${i}`} x={x0 + t * w} y={y0 - 30} textAnchor="middle" fill="#bae6fd" fontSize="7.5" fontWeight="800">A</text>
      ))}
    </svg>
  );
};
