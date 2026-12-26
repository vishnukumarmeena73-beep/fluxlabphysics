import React from 'react';

/* ==========================================================================
   Class XII Physics — Studio-Grade Luminous Card Cover Illustrations
   --------------------------------------------------------------------------
   • Unified cinematic frame: viewBox="0 0 320 160" (safe margins for pills)
   • Strictly namespaced <defs> IDs: c12-01-* ... c12-14-* (DOM-filter safe!)
   • 3-layer depth: Radial backlight halo → double-stroke neon → specular nodes
   • Pure GPU-only hover micro-motion via .c12-art-* classes in src/index.css
   ========================================================================== */

/* Deterministic math curve generators (computed once at module load) */
function buildSineWavePath(
  xStart: number,
  xEnd: number,
  yCenter: number,
  amplitude: number,
  cycles: number,
  phaseRad: number,
  steps = 72,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const y = yCenter - amplitude * Math.sin(cycles * 2 * Math.PI * t + phaseRad);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildSineAreaPath(
  xStart: number,
  xEnd: number,
  yCenter: number,
  amplitude: number,
  cycles: number,
  phaseRad: number,
  steps = 72,
): string {
  const line = buildSineWavePath(xStart, xEnd, yCenter, amplitude, cycles, phaseRad, steps);
  return `${line} L ${xEnd.toFixed(1)} ${yCenter.toFixed(1)} L ${xStart.toFixed(1)} ${yCenter.toFixed(1)} Z`;
}

/** 3D perspective orthogonal E & B sine wave paths + perpendicular lobe bars */
function buildEmWaveGeometry() {
  const x0 = 36;
  const x1 = 278;
  const y0 = 84;
  const ampE = 40;
  const ampB = 34;
  const cycles = 2.0;
  const steps = 84;
  const ePts: string[] = [];
  const bPts: string[] = [];
  const eBars: Array<{ x: number; yTop: number }> = [];
  const bBars: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ax = x0 + (x1 - x0) * t;
    const ay = y0 - (t - 0.5) * 8; // subtle upward-right perspective axis
    const val = Math.sin(cycles * 2 * Math.PI * t);

    // E-field: strictly vertical
    const ey = ay - ampE * val;
    ePts.push(`${i === 0 ? 'M' : 'L'} ${ax.toFixed(1)} ${ey.toFixed(1)}`);

    // B-field: perpendicular horizontal plane projected diagonally
    const bx = ax - ampB * 0.52 * val;
    const by = ay + ampB * 0.42 * val;
    bPts.push(`${i === 0 ? 'M' : 'L'} ${bx.toFixed(1)} ${by.toFixed(1)}`);

    if (i % 7 === 0 && Math.abs(val) > 0.2) {
      eBars.push({ x: Number(ax.toFixed(1)), yTop: Number(ey.toFixed(1)) });
      bBars.push({
        x1: Number(ax.toFixed(1)),
        y1: Number(ay.toFixed(1)),
        x2: Number(bx.toFixed(1)),
        y2: Number(by.toFixed(1)),
      });
    }
  }
  return {
    ePath: ePts.join(' '),
    bPath: bPts.join(' '),
    eBars,
    bBars,
    axisStart: { x: 26, y: y0 + 4 },
    axisEnd: { x: 294, y: y0 - 5 },
  };
}

/** Exact cos² interference profile curve for YDSE right screen */
function buildYdseIntensityProfile() {
  const xBase = 246;
  const yTop = 24;
  const yBot = 136;
  const yMid = (yTop + yBot) / 2;
  const maxAmp = 34;
  const steps = 80;
  const pts: string[] = [];
  const bands: Array<{ y: number; h: number; opacity: number }> = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = yTop + (yBot - yTop) * t;
    const dy = (y - yMid) / 11.2; // crisp 5 bright fringes
    const c = Math.cos(dy * Math.PI * 0.5);
    const intensity = c * c;
    const x = xBase + maxAmp * intensity * Math.exp(-Math.pow((y - yMid) / 56, 2));
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  const bandCount = 56;
  const bh = (yBot - yTop) / bandCount;
  for (let j = 0; j < bandCount; j++) {
    const y = yTop + j * bh;
    const yc = y + bh / 2;
    const dy = (yc - yMid) / 11.2;
    const c = Math.cos(dy * Math.PI * 0.5);
    const intensity = c * c * Math.exp(-Math.pow((yc - yMid) / 58, 2));
    bands.push({ y: Number(y.toFixed(1)), h: Number((bh + 0.4).toFixed(1)), opacity: Number(intensity.toFixed(2)) });
  }

  return {
    curvePath: `${pts.join(' ')} L ${xBase} ${yBot} L ${xBase} ${yTop} Z`,
    outlinePath: pts.join(' '),
    bands,
  };
}

/** Smooth binding energy per nucleon curve peaking sharply at ⁵⁶Fe */
function buildBindingEnergyCurve(): { line: string; area: string; peakX: number; peakY: number } {
  const x0 = 152;
  const x1 = 290;
  const yBase = 128;
  const pts: Array<[number, number]> = [
    [152, 122],
    [158, 92],
    [164, 62],
    [171, 70],
    [179, 52],
    [189, 44],
    [204, 37],
    [224, 39],
    [248, 43],
    [270, 48],
    [290, 53],
  ];
  // Smooth quadratic polyline via cubic Bezier Catmull-like curve
  let line = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const mx = ((prev[0] + curr[0]) / 2).toFixed(1);
    const my = ((prev[1] + curr[1]) / 2).toFixed(1);
    line += ` Q ${prev[0]} ${prev[1]} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  line += ` L ${last[0]} ${last[1]}`;
  const area = `${line} L ${x1} ${yBase} L ${x0} ${yBase} Z`;
  return { line, area, peakX: 204, peakY: 37 };
}

/** Exact wavy photon arrow path between two points */
function buildPhotonWavePath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  waves = 3.5,
  amp = 3.6,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const steps = 36;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const envelope = Math.sin(Math.min(1, t * 5) * (Math.PI / 2)) * Math.sin(Math.min(1, (1 - t) * 5) * (Math.PI / 2));
    const offset = amp * envelope * Math.sin(waves * 2 * Math.PI * t);
    const px = x1 + dx * t + nx * offset;
    const py = y1 + dy * t + ny * offset;
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(' ');
}

const AC_V_LINE = buildSineWavePath(146, 294, 78, 34, 1.5, 0);
const AC_V_AREA = buildSineAreaPath(146, 294, 78, 34, 1.5, 0);
const AC_I_LINE = buildSineWavePath(146, 294, 78, 25, 1.5, -0.92);
const AC_I_AREA = buildSineAreaPath(146, 294, 78, 25, 1.5, -0.92);
const EM_GEOM = buildEmWaveGeometry();
const YDSE_DATA = buildYdseIntensityProfile();
const BE_DATA = buildBindingEnergyCurve();

/* ==========================================================================
   Ch 01 — Electric Charges and Fields (Luminous Electric Dipole Field)
   ========================================================================== */
export const C12Ch01DipoleArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-01-halo" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#6366f1" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c12-01-pos" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#fff1f2" />
        <stop offset="32%" stopColor="#fb7185" />
        <stop offset="75%" stopColor="#e11d48" />
        <stop offset="100%" stopColor="#881337" />
      </radialGradient>
      <radialGradient id="c12-01-neg" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#ecfeff" />
        <stop offset="32%" stopColor="#38bdf8" />
        <stop offset="75%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#0c4a6e" />
      </radialGradient>
      <linearGradient id="c12-01-field" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#fda4af" />
        <stop offset="50%" stopColor="#bae6fd" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
    </defs>

    {/* Layer 1: Soft backlight halo */}
    <ellipse cx="160" cy="78" rx="128" ry="62" fill="url(#c12-01-halo)" />

    {/* Layer 2: Double-stroke neon field lines */}
    <g className="c12-art-glow" fill="none" strokeLinecap="round">
      {/* Glow under-strokes */}
      <g stroke="#38bdf8" strokeWidth="6" strokeOpacity="0.18">
        <path d="M 106 78 C 122 52, 198 52, 214 78" />
        <path d="M 106 78 C 110 26, 210 26, 214 78" />
        <path d="M 106 78 C 80 6, 240 6, 214 78" />
        <path d="M 106 78 C 122 104, 198 104, 214 78" />
        <path d="M 106 78 C 110 130, 210 130, 214 78" />
        <path d="M 106 78 C 80 150, 240 150, 214 78" />
        <line x1="120" y1="78" x2="200" y2="78" />
      </g>
      {/* Core vector lines */}
      <g stroke="url(#c12-01-field)" strokeWidth="1.9" strokeOpacity="0.92">
        <path d="M 106 78 C 122 52, 198 52, 214 78" />
        <path d="M 106 78 C 110 26, 210 26, 214 78" />
        <path d="M 106 78 C 80 6, 240 6, 214 78" />
        <path d="M 106 78 C 122 104, 198 104, 214 78" />
        <path d="M 106 78 C 110 130, 210 130, 214 78" />
        <path d="M 106 78 C 80 150, 240 150, 214 78" />
        <line x1="120" y1="78" x2="200" y2="78" />
        {/* Open far-field flares */}
        <path d="M 98 68 C 76 50, 56 38, 36 30" strokeOpacity="0.58" />
        <path d="M 98 88 C 76 106, 56 118, 36 126" strokeOpacity="0.58" />
        <path d="M 92 78 L 28 78" strokeOpacity="0.52" />
        <path d="M 222 68 C 244 50, 264 38, 284 30" strokeOpacity="0.58" />
        <path d="M 222 88 C 244 106, 264 118, 284 126" strokeOpacity="0.58" />
        <path d="M 228 78 L 292 78" strokeOpacity="0.52" />
      </g>
    </g>

    {/* Crisp directional arrowheads (+ → − on loops & outward/inward on open flares) */}
    <g fill="#e0f2fe">
      <polygon points="165,78 156,74 156,82" />
      <polygon points="165,58.5 156,54.8 156,62.2" />
      <polygon points="165,39 156,35.3 156,42.7" />
      <polygon points="165,24 156,20.3 156,27.7" />
      <polygon points="165,97.5 156,93.8 156,101.2" />
      <polygon points="165,117 156,113.3 156,120.7" />
      <polygon points="165,132 156,128.3 156,135.7" />
      {/* Outward from +q (left) */}
      <polygon points="48,78 57,74.4 57,81.6" fillOpacity="0.8" />
      <polygon points="56,40 65,41 61.5,47.5" fillOpacity="0.72" />
      <polygon points="56,116 61.5,108.5 65,115" fillOpacity="0.72" />
      {/* Inward into −q (right) */}
      <polygon points="254,78 263,74.4 263,81.6" fillOpacity="0.8" />
      <polygon points="254,48 263,46.5 260,40.5" fillOpacity="0.72" />
      <polygon points="254,108 260,115.5 263,109.5" fillOpacity="0.72" />
    </g>

    {/* Layer 3: Sculptural charge spheres + gentle pulse halos */}
    <g className="c12-art-pulse" style={{ transformOrigin: '104px 78px' }}>
      <circle cx="104" cy="78" r="24" fill="#fb7185" fillOpacity="0.16" />
      <circle cx="104" cy="78" r="14.5" fill="url(#c12-01-pos)" stroke="#ffe4e6" strokeWidth="1.4" />
      <text x="104" y="84" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700">+</text>
    </g>
    <g className="c12-art-pulse" style={{ transformOrigin: '216px 78px' }}>
      <circle cx="216" cy="78" r="24" fill="#38bdf8" fillOpacity="0.18" />
      <circle cx="216" cy="78" r="14.5" fill="url(#c12-01-neg)" stroke="#e0f2fe" strokeWidth="1.4" />
      <text x="216" y="83" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="700">−</text>
    </g>
  </svg>
);

/* ==========================================================================
   Ch 02 — Electrostatic Potential and Capacitance (3D Parallel Plates)
   ========================================================================== */
export const C12Ch02CapacitorArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-02-halo" cx="50%" cy="50%" r="52%">
        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.30" />
        <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.10" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c12-02-pos-plate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fda4af" />
        <stop offset="45%" stopColor="#f43f5e" />
        <stop offset="100%" stopColor="#9f1239" />
      </linearGradient>
      <linearGradient id="c12-02-neg-plate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="45%" stopColor="#0ea5e9" />
        <stop offset="100%" stopColor="#075985" />
      </linearGradient>
      <linearGradient id="c12-02-eq" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fde047" stopOpacity="0.1" />
        <stop offset="50%" stopColor="#fde047" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#fde047" stopOpacity="0.1" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="124" ry="58" fill="url(#c12-02-halo)" />

    {/* Connecting metallic leads */}
    <line x1="28" y1="78" x2="72" y2="78" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
    <line x1="246" y1="78" x2="292" y2="78" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />

    {/* Dashed vertical 3D equipotential planes */}
    {[
      { x: 118, op: 0.55 },
      { x: 160, op: 0.85 },
      { x: 202, op: 0.55 },
    ].map((p) => (
      <g key={p.x} opacity={p.op}>
        <polygon
          points={`${p.x - 10},34 ${p.x + 12},20 ${p.x + 12},120 ${p.x - 10},134`}
          fill="#fde047"
          fillOpacity="0.06"
          stroke="url(#c12-02-eq)"
          strokeWidth="1.35"
          strokeDasharray="4 4"
        />
      </g>
    ))}

    {/* Uniform horizontal electric field arrows (+ → −) with flow hover motion */}
    {[48, 68, 88, 108].map((y, idx) => (
      <g key={y}>
        <line x1="94" y1={y} x2="218" y2={y} stroke="#38bdf8" strokeWidth="6" strokeOpacity="0.18" strokeLinecap="round" />
        <line
          x1="94"
          y1={y}
          x2="218"
          y2={y}
          stroke="#7dd3fc"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeDasharray="10 6"
          className="c12-art-flow"
          style={{ animationDelay: `${idx * 0.12}s` }}
        />
        <polygon points={`224,${y} 214,${y - 4.2} 214,${y + 4.2}`} fill="#e0f2fe" />
      </g>
    ))}

    {/* 3D Left Positive Plate */}
    <g>
      <polygon points="68,38 88,24 96,24 96,120 76,134 68,134" fill="#fb7185" fillOpacity="0.22" />
      <polygon points="68,38 88,24 88,120 68,134" fill="url(#c12-02-pos-plate)" stroke="#ffe4e6" strokeWidth="1.2" />
      <polygon points="88,24 95,24 95,120 88,120" fill="#881337" stroke="#fda4af" strokeWidth="0.9" />
      <text x="54" y="54" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="700">+</text>
      <text x="54" y="109" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="700">+</text>
    </g>

    {/* 3D Right Negative Plate */}
    <g>
      <polygon points="228,38 248,24 255,24 255,120 235,134 228,134" fill="#38bdf8" fillOpacity="0.22" />
      <polygon points="228,38 248,24 248,120 228,134" fill="url(#c12-02-neg-plate)" stroke="#e0f2fe" strokeWidth="1.2" />
      <polygon points="248,24 255,24 255,120 248,120" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="0.9" />
      <text x="268" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="15" fontWeight="700">−</text>
      <text x="268" y="109" textAnchor="middle" fill="#7dd3fc" fontSize="15" fontWeight="700">−</text>
    </g>
  </svg>
);

/* ==========================================================================
   Ch 03 — Current Electricity (Luminous Balanced Wheatstone Bridge)
   ========================================================================== */
export const C12Ch03WheatstoneArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-03-halo" cx="50%" cy="50%" r="52%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.26" />
        <stop offset="55%" stopColor="#6366f1" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c12-03-dial" cx="42%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#090f1f" />
      </radialGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="126" ry="60" fill="url(#c12-03-halo)" />

    {/* Power rails left/right */}
    <g stroke="#64748b" strokeWidth="2.4" strokeLinecap="round">
      <line x1="34" y1="80" x2="72" y2="80" />
      <line x1="248" y1="80" x2="286" y2="80" />
    </g>

    {/* Double-stroke neon diamond outer loop */}
    <polygon
      points="72,80 160,22 248,80 160,138"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="6.5"
      strokeOpacity="0.16"
      strokeLinejoin="round"
    />
    <polygon
      points="72,80 160,22 248,80 160,138"
      fill="none"
      stroke="#7dd3fc"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />

    {/* Vertical central galvanometer branch */}
    <line x1="160" y1="22" x2="160" y2="138" stroke="#818cf8" strokeWidth="5.5" strokeOpacity="0.18" />
    <line x1="160" y1="22" x2="160" y2="138" stroke="#a5b4fc" strokeWidth="2" />

    {/* Bold glowing zigzag resistor overlays on all 4 arms */}
    <g fill="none" stroke="#f8fafc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Top-left arm */}
      <polyline points="103,60 107,51 115,57 119,44 127,49 131,41" stroke="#38bdf8" />
      {/* Top-right arm */}
      <polyline points="189,41 193,49 201,44 205,57 213,51 217,60" stroke="#818cf8" />
      {/* Bottom-left arm */}
      <polyline points="103,100 107,109 115,103 119,116 127,111 131,119" stroke="#818cf8" />
      {/* Bottom-right arm */}
      <polyline points="189,119 193,111 201,116 205,103 213,109 217,100" stroke="#38bdf8" />
    </g>

    {/* Luminous conventional current arrowheads entering, splitting & exiting bridge */}
    <g fill="#fef08a">
      <polygon points="57,80 48,76.3 48,83.7" />
      <polygon points="274,80 265,76.3 265,83.7" />
      <polygon points="96,64 87,64.8 90.8,71.2" />
      <polygon points="96,96 90.8,88.8 87,95.2" />
      <polygon points="228,67 222.5,59 218.5,65.2" />
      <polygon points="228,93 218.5,94.8 222.5,101" />
    </g>

    {/* Luminous charge-carrier dots gliding softly along bridge */}
    <g className="c12-art-glow">
      <circle cx="88" cy="70" r="2.7" fill="#fef08a" />
      <circle cx="144" cy="33" r="2.7" fill="#fef08a" />
      <circle cx="232" cy="70" r="2.7" fill="#67e8f9" />
      <circle cx="88" cy="90" r="2.7" fill="#67e8f9" />
      <circle cx="144" cy="127" r="2.7" fill="#fef08a" />
      <circle cx="232" cy="90" r="2.7" fill="#fef08a" />
    </g>

    {/* Junction nodes */}
    {[
      [72, 80],
      [160, 22],
      [248, 80],
      [160, 138],
    ].map(([cx, cy]) => (
      <g key={`${cx}-${cy}`}>
        <circle cx={cx} cy={cy} r="6.5" fill="#38bdf8" fillOpacity="0.24" />
        <circle cx={cx} cy={cy} r="3.6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
      </g>
    ))}

    {/* Central Galvanometer Dial */}
    <g>
      <circle cx="160" cy="80" r="26" fill="#38bdf8" fillOpacity="0.16" />
      <circle cx="160" cy="80" r="21" fill="url(#c12-03-dial)" stroke="#7dd3fc" strokeWidth="2" />
      {/* Arc ticks */}
      <path d="M 146 84 A 15 15 0 0 1 174 84" fill="none" stroke="#475569" strokeWidth="1.6" strokeDasharray="2 3" />
      <text x="160" y="69" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700">0</text>
      {/* Balanced vertical needle with subtle hover settle */}
      <g className="c12-art-needle" style={{ transformOrigin: '160px 88px' }}>
        <line x1="160" y1="88" x2="160" y2="71" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <circle cx="160" cy="88" r="2.8" fill="#fef3c7" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 04 — Moving Charges and Magnetism (Cyclotron Orbit in Uniform B)
   ========================================================================== */
export const C12Ch04CyclotronArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-04-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.30" />
        <stop offset="60%" stopColor="#6366f1" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c12-04-orb" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="40%" stopColor="#67e8f9" />
        <stop offset="100%" stopColor="#0284c7" />
      </radialGradient>
      <linearGradient id="c12-04-ring" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="50%" stopColor="#818cf8" />
        <stop offset="100%" stopColor="#2dd4bf" />
      </linearGradient>
    </defs>

    <circle cx="160" cy="80" r="68" fill="url(#c12-04-halo)" />

    {/* Subtle uniform grid of inward B-field crosses (×) faded at edges */}
    <g stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round">
      {[54, 107, 160, 213, 266].map((x) =>
        [30, 80, 130].map((y) => {
          const dist = Math.hypot((x - 160) / 130, (y - 80) / 70);
          const op = Math.max(0.12, 0.55 - dist * 0.36);
          return (
            <g key={`${x}-${y}`} opacity={op.toFixed(2)}>
              <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
              <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
            </g>
          );
        }),
      )}
    </g>

    {/* Subtle inner spiral guide */}
    <path
      d="M 160 80 m -16 0 a 16 16 0 1 0 32 0 a 22 22 0 1 0 -44 0 a 29 29 0 1 0 58 0"
      fill="none"
      stroke="#818cf8"
      strokeWidth="1.2"
      strokeOpacity="0.34"
      strokeDasharray="3 4"
    />

    {/* Bold glowing cyclotron circular orbit */}
    <circle cx="160" cy="80" r="46" fill="none" stroke="#38bdf8" strokeWidth="8" strokeOpacity="0.18" />
    <circle cx="160" cy="80" r="46" fill="none" stroke="url(#c12-04-ring)" strokeWidth="2.5" />

    {/* Center mark */}
    <circle cx="160" cy="80" r="3" fill="#e0f2fe" fillOpacity="0.85" />

    {/* Orbiting positive charge + perpendicular v (anticlockwise LEFT) & inward F vectors
        RHR Check: B = -B k̂ (into page), v = -v î (left) ⇒ F = q(v × B) = +qvB(-î × -k̂) = -qvB ĵ (DOWN = radially inward!) */}
    <g className="c12-art-orbit" style={{ transformOrigin: '160px 80px' }}>
      {/* Tangential velocity vector v at top (160, 34) pointing LEFT (anticlockwise) */}
      <line x1="160" y1="34" x2="112" y2="34" stroke="#fbbf24" strokeWidth="5.5" strokeOpacity="0.22" strokeLinecap="round" />
      <line x1="160" y1="34" x2="112" y2="34" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="105,34 115,29.5 115,38.5" fill="#fef08a" />
      <text x="96" y="38" textAnchor="end" fill="#fef08a" fontSize="13" fontWeight="700" fontStyle="italic">v</text>

      {/* Inward centripetal magnetic force vector F pointing straight down to center */}
      <line x1="160" y1="34" x2="160" y2="70" stroke="#fb7185" strokeWidth="5.5" strokeOpacity="0.22" strokeLinecap="round" />
      <line x1="160" y1="34" x2="160" y2="70" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="160,76 155.8,66 164.2,66" fill="#ffe4e6" />
      <text x="174" y="61" textAnchor="start" fill="#fecdd3" fontSize="13" fontWeight="700" fontStyle="italic">F</text>

      {/* Right-angle indicator (between left v and down F) */}
      <polyline points="160,42 152,42 152,34" fill="none" stroke="#e2e8f0" strokeWidth="1.2" strokeOpacity="0.7" />

      {/* Blazing positive charge orb */}
      <circle cx="160" cy="34" r="14" fill="#38bdf8" fillOpacity="0.26" />
      <circle cx="160" cy="34" r="8.5" fill="url(#c12-04-orb)" stroke="#ffffff" strokeWidth="1.3" />
      <text x="160" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">+</text>
    </g>

    {/* Clean corner B indicator */}
    <text x="252" y="130" fill="#bae6fd" fontSize="13" fontWeight="700" fontStyle="italic" opacity="0.88">B</text>
  </svg>
);

/* ==========================================================================
   Ch 05 — Magnetism and Matter (Bar Magnet & Closed Field Torus)
   ========================================================================== */
export const C12Ch05BarMagnetArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-05-halo" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.26" />
        <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c12-05-n" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="42%" stopColor="#e11d48" />
        <stop offset="100%" stopColor="#881337" />
      </linearGradient>
      <linearGradient id="c12-05-s" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7dd3fc" />
        <stop offset="42%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#0c4a6e" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="134" ry="64" fill="url(#c12-05-halo)" />

    {/* Closed continuous magnetic field loops (N → S external) */}
    <g className="c12-art-expand" style={{ transformOrigin: '160px 80px' }} fill="none">
      {/* Glow layer */}
      <g stroke="#38bdf8" strokeWidth="5.5" strokeOpacity="0.16">
        <path d="M 102 72 C 88 40, 232 40, 218 72" />
        <path d="M 96 68 C 44 10, 276 10, 224 68" />
        <path d="M 102 88 C 88 120, 232 120, 218 88" />
        <path d="M 96 92 C 44 150, 276 150, 224 92" />
      </g>
      {/* Core bright loops */}
      <g stroke="#7dd3fc" strokeWidth="1.9" strokeOpacity="0.9">
        <path d="M 102 72 C 88 40, 232 40, 218 72" />
        <path d="M 96 68 C 44 10, 276 10, 224 68" />
        <path d="M 102 88 C 88 120, 232 120, 218 88" />
        <path d="M 96 92 C 44 150, 276 150, 224 92" />
        {/* Side equatorial flares */}
        <path d="M 96 80 C 62 66, 44 50, 34 32" strokeOpacity="0.52" />
        <path d="M 96 80 C 62 94, 44 110, 34 128" strokeOpacity="0.52" />
        <path d="M 224 80 C 258 66, 276 50, 286 32" strokeOpacity="0.52" />
        <path d="M 224 80 C 258 94, 276 110, 286 128" strokeOpacity="0.52" />
      </g>
    </g>

    {/* Crisp arrowheads (N → S externally + equatorial flares out of N / into S) */}
    <g fill="#e0f2fe">
      <polygon points="165,48 156,44.4 156,51.6" />
      <polygon points="165,24.5 156,20.9 156,28.1" />
      <polygon points="165,112 156,108.4 156,115.6" />
      <polygon points="165,135.5 156,131.9 156,139.1" />
      {/* Outward from N (left) */}
      <polygon points="50,52 60,52.5 55.5,58.8" fillOpacity="0.76" />
      <polygon points="50,108 55.5,101.2 60,107.5" fillOpacity="0.76" />
      {/* Inward into S (right) */}
      <polygon points="264,58 269,50 262,48" fillOpacity="0.76" />
      <polygon points="264,102 262,112 269,110" fillOpacity="0.76" />
    </g>

    {/* Sleek beveled horizontal bar magnet */}
    <g>
      <rect x="94" y="64" width="132" height="32" rx="6" fill="#0f172a" stroke="#e2e8f0" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M 100 64 H 160 V 96 H 100 A 6 6 0 0 1 94 90 V 70 A 6 6 0 0 1 100 64 Z" fill="url(#c12-05-n)" />
      <path d="M 160 64 H 220 A 6 6 0 0 1 226 70 V 90 A 6 6 0 0 1 220 96 H 160 Z" fill="url(#c12-05-s)" />
      {/* Top metallic specular rim */}
      <line x1="100" y1="68" x2="220" y2="68" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
      {/* Subtle internal S → N return lines demonstrating field continuity */}
      <line x1="208" y1="80" x2="112" y2="80" stroke="#e0f2fe" strokeOpacity="0.36" strokeWidth="1.2" strokeDasharray="3 4" />
      <polygon points="146,80 153,77.2 153,82.8" fill="#e0f2fe" fillOpacity="0.48" />
      {/* Bold clean N & S labels */}
      <text x="126" y="85" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">N</text>
      <text x="194" y="85" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">S</text>
    </g>
  </svg>
);

/* ==========================================================================
   Ch 06 — Electromagnetic Induction (Moving Magnet Entering Solenoid Coil)
   ========================================================================== */
export const C12Ch06InductionArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-06-halo" cx="56%" cy="50%" r="48%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c12-06-coil" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="45%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
      <linearGradient id="c12-06-mag-n" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#be123c" />
      </linearGradient>
      <linearGradient id="c12-06-mag-s" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
    </defs>

    <ellipse cx="182" cy="80" rx="118" ry="56" fill="url(#c12-06-halo)" />

    {/* Pulsing concentric induced magnetic flux rings near solenoid mouth */}
    <g className="c12-art-pulse" style={{ transformOrigin: '166px 80px' }} fill="none">
      <ellipse cx="166" cy="80" rx="12" ry="30" stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.62" strokeDasharray="4 4" />
      <ellipse cx="166" cy="80" rx="19" ry="44" stroke="#7dd3fc" strokeWidth="1.2" strokeOpacity="0.34" strokeDasharray="4 5" />
    </g>

    {/* Solenoid Back Coil Loops (muted depth-faded behind axis) */}
    <g fill="none" stroke="#b45309" strokeWidth="3.8" strokeLinecap="round" strokeOpacity="0.58">
      {[176, 198, 220, 242].map((x) => (
        <path key={`b-${x}`} d={`M ${x + 11} 44 C ${x - 8} 44, ${x - 8} 116, ${x + 11} 116`} />
      ))}
    </g>

    {/* Approaching luminous N–S bar magnet + motion streaks */}
    <g className="c12-art-nudge-x">
      {/* Crisp velocity streaks */}
      <g stroke="#7dd3fc" strokeLinecap="round" strokeOpacity="0.7">
        <line x1="24" y1="68" x2="46" y2="68" strokeWidth="1.6" />
        <line x1="18" y1="80" x2="42" y2="80" strokeWidth="2.1" />
        <line x1="28" y1="92" x2="46" y2="92" strokeWidth="1.6" />
      </g>
      <rect x="52" y="64" width="84" height="32" rx="5" fill="#0f172a" stroke="#e2e8f0" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M 57 64 H 94 V 96 H 57 A 5 5 0 0 1 52 91 V 69 A 5 5 0 0 1 57 64 Z" fill="url(#c12-06-mag-s)" />
      <path d="M 94 64 H 131 A 5 5 0 0 1 136 69 V 91 A 5 5 0 0 1 131 96 H 94 Z" fill="url(#c12-06-mag-n)" />
      <line x1="57" y1="68" x2="131" y2="68" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
      <text x="73" y="85" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">S</text>
      <text x="115" y="85" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">N</text>
      {/* Arrow pointing into coil */}
      <line x1="140" y1="80" x2="158" y2="80" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="163,80 155,76 155,84" fill="#e0f2fe" />
    </g>

    {/* Solenoid Front Coil Loops (bright luminous amber-gold) */}
    <g fill="none" strokeLinecap="round" className="c12-art-glow" opacity="0.9">
      {[176, 198, 220, 242].map((x) => (
        <g key={`f-${x}`}>
          <path d={`M ${x + 11} 44 C ${x + 30} 44, ${x + 30} 116, ${x + 11} 116`} stroke="#fbbf24" strokeWidth="7.5" strokeOpacity="0.22" />
          <path d={`M ${x + 11} 44 C ${x + 30} 44, ${x + 30} 116, ${x + 11} 116`} stroke="url(#c12-06-coil)" strokeWidth="4.2" />
          <path d={`M ${x + 14} 48 C ${x + 25} 52, ${x + 26} 76, ${x + 24} 90`} stroke="#fef9c3" strokeWidth="1.2" strokeOpacity="0.65" />
        </g>
      ))}
    </g>

    {/* End terminals */}
    <line x1="187" y1="116" x2="187" y2="132" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
    <line x1="253" y1="116" x2="253" y2="132" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="187" cy="133" r="3" fill="#fef08a" />
    <circle cx="253" cy="133" r="3" fill="#fef08a" />
  </svg>
);

/* ==========================================================================
   Ch 07 — Alternating Current (Phasor Wheel & Phase-Shifted V–I Waves)
   ========================================================================== */
export const C12Ch07AcPhasorArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-07-halo" cx="30%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.26" />
        <stop offset="65%" stopColor="#fbbf24" stopOpacity="0.10" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c12-07-vfill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
      </linearGradient>
      <linearGradient id="c12-07-ifill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.02" />
      </linearGradient>
    </defs>

    <rect x="0" y="0" width="320" height="160" fill="url(#c12-07-halo)" />

    {/* Common zero axis across phasor wheel and waveform */}
    <line x1="24" y1="78" x2="296" y2="78" stroke="#64748b" strokeWidth="1.2" strokeOpacity="0.55" strokeDasharray="3 4" />

    {/* Left Third: Luminous Phasor Wheel */}
    <g>
      <line x1="78" y1="26" x2="78" y2="130" stroke="#64748b" strokeWidth="1.1" strokeOpacity="0.45" strokeDasharray="3 4" />
      <circle cx="78" cy="78" r="42" fill="#38bdf8" fillOpacity="0.05" stroke="#38bdf8" strokeWidth="6" strokeOpacity="0.14" />
      <circle cx="78" cy="78" r="42" fill="none" stroke="#7dd3fc" strokeWidth="1.6" strokeOpacity="0.72" />
      <circle cx="78" cy="78" r="28" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="3 3" />

      {/* Rotating phasor arms */}
      <g className="c12-art-phasor" style={{ transformOrigin: '78px 78px' }}>
        {/* Shaded phase-angle arc φ */}
        <path d="M 78 78 L 94.5 64.5 A 21 21 0 0 1 97.6 85.4 Z" fill="#a5b4fc" fillOpacity="0.26" stroke="#c7d2fe" strokeWidth="1" />
        {/* Voltage phasor V (leading) */}
        <line x1="78" y1="78" x2="108" y2="51" stroke="#38bdf8" strokeWidth="5.5" strokeOpacity="0.24" strokeLinecap="round" />
        <line x1="78" y1="78" x2="108" y2="51" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="110" cy="49" r="3.4" fill="#e0f2fe" />
        {/* Current phasor I (lagging) */}
        <line x1="78" y1="78" x2="103" y2="87" stroke="#fbbf24" strokeWidth="5" strokeOpacity="0.24" strokeLinecap="round" />
        <line x1="78" y1="78" x2="103" y2="87" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="105" cy="88" r="3" fill="#fef08a" />
      </g>
      <circle cx="78" cy="78" r="3" fill="#ffffff" />
      <text x="115" y="45" fill="#bae6fd" fontSize="12" fontWeight="700" fontStyle="italic">V</text>
      <text x="110" y="99" fill="#fde047" fontSize="12" fontWeight="700" fontStyle="italic">I</text>
    </g>

    {/* Right Two-Thirds: Exact Phase-Shifted Dual Sinusoids */}
    <g>
      <path d={AC_V_AREA} fill="url(#c12-07-vfill)" />
      <path d={AC_I_AREA} fill="url(#c12-07-ifill)" />
      {/* Voltage V(t) double-stroke glow */}
      <path d={AC_V_LINE} fill="none" stroke="#38bdf8" strokeWidth="6" strokeOpacity="0.22" strokeLinecap="round" />
      <path d={AC_V_LINE} fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
      {/* Current I(t) lagging double-stroke glow */}
      <path d={AC_I_LINE} fill="none" stroke="#fbbf24" strokeWidth="5.5" strokeOpacity="0.22" strokeLinecap="round" />
      <path d={AC_I_LINE} fill="none" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 08 — Electromagnetic Waves (3D Orthogonal E & B Transverse Wave)
   ========================================================================== */
export const C12Ch08EmWaveArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-08-halo" cx="50%" cy="52%" r="54%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
        <stop offset="55%" stopColor="#fb7185" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="160" cy="82" rx="134" ry="58" fill="url(#c12-08-halo)" />

    {/* Perspective propagation axis */}
    <line
      x1={EM_GEOM.axisStart.x}
      y1={EM_GEOM.axisStart.y}
      x2={EM_GEOM.axisEnd.x}
      y2={EM_GEOM.axisEnd.y}
      stroke="#e2e8f0"
      strokeWidth="1.5"
      strokeOpacity="0.65"
    />
    <polygon points="299,79 289,75 289.5,83.5" fill="#e2e8f0" />

    {/* Perpendicular B-field horizontal translucent vector bars */}
    <g stroke="#38bdf8" strokeWidth="1.25" strokeOpacity="0.52">
      {EM_GEOM.bBars.map((bar, idx) => (
        <line key={`bb-${idx}`} x1={bar.x1} y1={bar.y1} x2={bar.x2} y2={bar.y2} />
      ))}
    </g>
    {/* B-field wave (cyan) */}
    <path d={EM_GEOM.bPath} fill="none" stroke="#38bdf8" strokeWidth="6.5" strokeOpacity="0.2" strokeLinecap="round" />
    <path d={EM_GEOM.bPath} fill="none" stroke="#67e8f9" strokeWidth="2.1" strokeLinecap="round" />

    {/* Vertical E-field translucent vector bars */}
    <g stroke="#fb7185" strokeWidth="1.35" strokeOpacity="0.58">
      {EM_GEOM.eBars.map((bar, idx) => (
        <line key={`eb-${idx}`} x1={bar.x} y1={84 - (((bar.x - 36) / (278 - 36)) - 0.5) * 8} x2={bar.x} y2={bar.yTop} />
      ))}
    </g>
    {/* E-field wave (amber-coral) */}
    <path d={EM_GEOM.ePath} fill="none" stroke="#fb7185" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
    <path d={EM_GEOM.ePath} fill="none" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" className="c12-art-glow" />

    {/* Bold clean orthogonal E & B symbols + peak triad arrowheads (E × B = +x) */}
    <g fill="#fda4af">
      <polygon points="66.3,42.7 62.8,51.2 69.8,51.2" />
    </g>
    <g fill="#67e8f9">
      <polygon points="48.6,101.8 57.6,99.6 54.4,93.8" />
    </g>
    <text x="64" y="34" fill="#fda4af" fontSize="13" fontWeight="700" fontStyle="italic">E</text>
    <text x="58" y="132" fill="#67e8f9" fontSize="13" fontWeight="700" fontStyle="italic">B</text>
  </svg>
);

/* ==========================================================================
   Ch 09 — Ray Optics (Sculptural Glass Biconvex Lens & Focal Beam)
   ========================================================================== */
export const C12Ch09RayOpticsArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-09-halo" cx="56%" cy="50%" r="52%">
        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.30" />
        <stop offset="55%" stopColor="#06b6d4" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c12-09-glass" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.46" />
        <stop offset="35%" stopColor="#2dd4bf" stopOpacity="0.22" />
        <stop offset="68%" stopColor="#cffafe" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.32" />
      </linearGradient>
      <radialGradient id="c12-09-star" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="30%" stopColor="#fef08a" />
        <stop offset="68%" stopColor="#2dd4bf" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="176" cy="80" rx="124" ry="60" fill="url(#c12-09-halo)" />

    {/* Principal optical axis */}
    <line x1="22" y1="80" x2="298" y2="80" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.58" strokeDasharray="5 4" />

    {/* Three parallel incident golden-white rays → converge strictly at F (236, 80) */}
    <g strokeLinecap="round" className="c12-art-glow">
      {/* Glow under-layer */}
      <g stroke="#fde047" strokeWidth="5.5" strokeOpacity="0.18" fill="none">
        <polyline points="26,46 156,46 276,92" />
        <polyline points="26,80 282,80" />
        <polyline points="26,114 156,114 276,68" />
      </g>
      {/* Crisp core rays */}
      <g stroke="#fef08a" strokeWidth="1.85" fill="none">
        <polyline points="26,46 156,46 276,92" />
        <line x1="26" y1="80" x2="282" y2="80" strokeOpacity="0.7" />
        <polyline points="26,114 156,114 276,68" />
      </g>
      {/* Crisp arrowheads on ALL 3 incident rays (→ lens) AND ALL 3 refracted rays (→ F) */}
      <g fill="#fef9c3">
        {/* Incident rays */}
        <polygon points="94,46 84,42.2 84,49.8" />
        <polygon points="94,80 84,76.2 84,83.8" />
        <polygon points="94,114 84,110.2 84,117.8" />
        {/* Refracted rays converging into F (240, 80) */}
        <polygon points="203,64 193,56.6 196,65" />
        <polygon points="208,80 198,76.2 198,83.8" />
        <polygon points="203,96 196,95 193,103.4" />
      </g>
    </g>

    {/* Subtle secondary rays forming inverted luminous image arrow */}
    <g stroke="#2dd4bf" strokeWidth="1.3" strokeOpacity="0.65" strokeDasharray="3 3" fill="none">
      <line x1="68" y1="42" x2="156" y2="80" />
      <line x1="156" y1="80" x2="262" y2="124" />
    </g>
    {/* Inverted image arrow */}
    <line x1="262" y1="80" x2="262" y2="117" stroke="#5eead4" strokeWidth="2.2" strokeLinecap="round" />
    <polygon points="262,123 258,114 266,114" fill="#99f6e4" />

    {/* Sculptural glass biconvex lens */}
    <g>
      <path
        d="M 156 22 Q 184 80 156 138 Q 128 80 156 22 Z"
        fill="url(#c12-09-glass)"
        stroke="#99f6e4"
        strokeWidth="2"
      />
      {/* Left specular highlight arc */}
      <path d="M 152 34 Q 137 80 152 126" fill="none" stroke="#ffffff" strokeOpacity="0.58" strokeWidth="1.5" strokeLinecap="round" />
      {/* Right thin aqua highlight */}
      <path d="M 161 38 Q 173 80 161 122" fill="none" stroke="#67e8f9" strokeOpacity="0.48" strokeWidth="1.2" strokeLinecap="round" />
    </g>

    {/* Blazing focal point star F (exact intersection of refracted rays at x=244.7, y=80) */}
    <g className="c12-art-pulse" style={{ transformOrigin: '245px 80px' }}>
      <circle cx="245" cy="80" r="18" fill="url(#c12-09-star)" />
      <line x1="245" y1="68" x2="245" y2="92" stroke="#ffffff" strokeWidth="1.3" strokeOpacity="0.8" />
      <line x1="233" y1="80" x2="257" y2="80" stroke="#ffffff" strokeWidth="1.3" strokeOpacity="0.8" />
      <circle cx="245" cy="80" r="3.4" fill="#ffffff" />
    </g>
    <text x="245" y="64" textAnchor="middle" fill="#ccfbf1" fontSize="12" fontWeight="700" fontStyle="italic">F</text>
  </svg>
);

/* ==========================================================================
   Ch 10 — Wave Optics (Double-Slit Huygens Interference & cos² Fringes)
   ========================================================================== */
export const C12Ch10YdseArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-10-halo" cx="54%" cy="50%" r="54%">
        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.26" />
        <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <clipPath id="c12-10-clip">
        <rect x="76" y="12" width="160" height="136" />
      </clipPath>
      <linearGradient id="c12-10-profile" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#5eead4" stopOpacity="0.58" />
      </linearGradient>
    </defs>

    <ellipse cx="168" cy="80" rx="134" ry="62" fill="url(#c12-10-halo)" />

    {/* Incoming plane wave fronts */}
    <g stroke="#2dd4bf" strokeWidth="1.6" strokeOpacity="0.52">
      <line x1="28" y1="32" x2="28" y2="128" />
      <line x1="44" y1="32" x2="44" y2="128" />
      <line x1="60" y1="32" x2="60" y2="128" />
    </g>

    {/* Overlapping circular Huygens wavefronts clipped strictly right of barrier */}
    <g clipPath="url(#c12-10-clip)" fill="none" className="c12-art-expand" style={{ transformOrigin: '76px 80px' }}>
      {[24, 46, 68, 90, 112, 134, 156].map((r, i) => {
        const op = Math.max(0.22, 0.78 - i * 0.085);
        return (
          <g key={r}>
            <circle cx="76" cy="58" r={r} stroke="#2dd4bf" strokeWidth="1.5" strokeOpacity={op} />
            <circle cx="76" cy="102" r={r} stroke="#22d3ee" strokeWidth="1.5" strokeOpacity={op} />
          </g>
        );
      })}
    </g>

    {/* Constructive interference center glow rays */}
    <line x1="76" y1="80" x2="236" y2="80" stroke="#99f6e4" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="4 4" />

    {/* Sleek opaque double-slit barrier */}
    <g fill="#0f172a" stroke="#64748b" strokeWidth="1">
      <rect x="70" y="18" width="9" height="33" rx="2" />
      <rect x="70" y="65" width="9" height="30" rx="2" />
      <rect x="70" y="109" width="9" height="33" rx="2" />
    </g>
    {/* Glowing slit apertures */}
    <circle cx="76" cy="58" r="3.6" fill="#99f6e4" />
    <circle cx="76" cy="102" r="3.6" fill="#67e8f9" />

    {/* Projection screen bright & dark interference fringe bands */}
    <rect x="234" y="22" width="10" height="116" rx="3" fill="#07111d" stroke="#334155" strokeWidth="1" />
    {YDSE_DATA.bands.map((b, i) => (
      <rect
        key={i}
        x="235"
        y={b.y}
        width="8"
        height={b.h}
        fill="#5eead4"
        fillOpacity={b.opacity}
      />
    ))}

    {/* Smooth luminous cos² intensity distribution curve */}
    <path d={YDSE_DATA.curvePath} fill="url(#c12-10-profile)" />
    <path d={YDSE_DATA.outlinePath} fill="none" stroke="#2dd4bf" strokeWidth="5" strokeOpacity="0.22" />
    <path d={YDSE_DATA.outlinePath} fill="none" stroke="#ccfbf1" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ==========================================================================
   Ch 11 — Dual Nature (Photoelectric Photons & Emitted Electrons)
   ========================================================================== */
export const C12Ch11PhotoelectricArt: React.FC = () => {
  /* Physically accurate front-surface reflective photoemission:
     • Metallic cathode plate on the LEFT (front illuminating face at x=78)
     • Photons arrive from UPPER-RIGHT angling down-left onto the FRONT face
     • Photoelectrons eject RIGHTWARD away from that SAME front face */
  const photon1 = buildPhotonWavePath(188, 22, 82, 56, 3.5, 3.8);
  const photon2 = buildPhotonWavePath(198, 44, 82, 82, 3.5, 3.8);
  const photon3 = buildPhotonWavePath(190, 70, 82, 108, 3.5, 3.8);

  return (
    <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="c12-11-halo" cx="44%" cy="50%" r="54%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#ec4899" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c12-11-plate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e9d5ff" />
          <stop offset="35%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>
        <radialGradient id="c12-11-e" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
        <linearGradient id="c12-11-trail" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      <ellipse cx="148" cy="80" rx="126" ry="60" fill="url(#c12-11-halo)" />

      {/* Subtle faint Millikan slope motif in lower-right background */}
      <g opacity="0.2" stroke="#c084fc" strokeWidth="1.2" fill="none">
        <line x1="216" y1="132" x2="292" y2="132" strokeDasharray="3 3" />
        <line x1="232" y1="138" x2="288" y2="44" />
      </g>

      {/* Angled sleek violet-silver metallic cathode plate on LEFT (right-facing illuminated front) */}
      <g>
        <polygon points="56,32 71,24 81,24 81,128 66,136 56,136" fill="#a855f7" fillOpacity="0.22" />
        <polygon points="56,32 71,24 71,128 56,136" fill="#4c1d95" stroke="#c084fc" strokeWidth="0.9" />
        <polygon points="71,24 81,24 81,128 71,128" fill="url(#c12-11-plate)" stroke="#f3e8ff" strokeWidth="1.3" />
      </g>

      {/* Incoming violet-magenta photon wavepackets striking FRONT (right) surface */}
      <g fill="none" strokeLinecap="round">
        {[photon1, photon2, photon3].map((d, i) => (
          <g key={i}>
            <path d={d} stroke="#ec4899" strokeWidth="5.5" strokeOpacity="0.22" />
            <path d={d} stroke="#f5d0fe" strokeWidth="2.1" />
          </g>
        ))}
        {/* Crisp arrowheads pointing down-left onto the illuminated cathode face */}
        <g fill="#f5d0fe">
          <polygon points="82,56 92.5,56.8 89.8,49.2" />
          <polygon points="82,82 92.5,82.8 89.8,75.2" />
          <polygon points="82,108 92.5,108.5 89.6,101" />
        </g>
      </g>

      {/* Instantaneous spark flash points on front illuminated metal surface */}
      {[56, 82, 108].map((y) => (
        <circle key={`sp-${y}`} cx="81" cy={y} r="6.8" fill="#f5d0fe" fillOpacity="0.48" />
      ))}

      {/* Emitted electric-cyan photoelectrons ejected RIGHTWARD from exact same front surface */}
      <g className="c12-art-emit">
        {[
          { y: 56, xEnd: 264, r: 7.2 },
          { y: 82, xEnd: 224, r: 6.8 },
          { y: 108, xEnd: 248, r: 7.0 },
        ].map((el, i) => (
          <g key={i}>
            <line x1="84" y1={el.y} x2={el.xEnd - 15} y2={el.y} stroke="url(#c12-11-trail)" strokeWidth="2.6" strokeLinecap="round" />
            {/* Crisp rightward velocity arrowhead ahead of trail */}
            <polygon points={`${el.xEnd - 10},${el.y} ${el.xEnd - 19},${el.y - 3.6} ${el.xEnd - 19},${el.y + 3.6}`} fill="#bae6fd" />
            <circle cx={el.xEnd} cy={el.y} r={el.r + 5} fill="#38bdf8" fillOpacity="0.25" />
            <circle cx={el.xEnd} cy={el.y} r={el.r} fill="url(#c12-11-e)" stroke="#ffffff" strokeWidth="1.2" />
            <text x={el.xEnd} y={el.y + 3.8} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">−</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/* ==========================================================================
   Ch 12 — Atoms (Bohr Quantised Orbits & Photon Emission Transition)
   ========================================================================== */
export const C12Ch12BohrAtomArt: React.FC = () => {
  const emittedPhoton = buildPhotonWavePath(188, 56, 268, 28, 3.5, 4);

  return (
    <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="c12-12-halo" cx="46%" cy="52%" r="52%">
          <stop offset="0%" stopColor="#ec4899" stopOpacity="0.34" />
          <stop offset="48%" stopColor="#a855f7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="c12-12-nucleus" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="35%" stopColor="#f472b6" />
          <stop offset="80%" stopColor="#be185d" />
          <stop offset="100%" stopColor="#500724" />
        </radialGradient>
        <radialGradient id="c12-12-e" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
      </defs>

      <circle cx="148" cy="82" r="68" fill="url(#c12-12-halo)" />

      {/* Three distinct concentric Bohr orbits (n=1, 2, 3) */}
      <g fill="none">
        <circle cx="148" cy="82" r="24" stroke="#c084fc" strokeWidth="1.4" strokeOpacity="0.62" />
        <circle cx="148" cy="82" r="42" stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.68" />
        <circle cx="148" cy="82" r="62" stroke="#a855f7" strokeWidth="5.5" strokeOpacity="0.15" />
        <circle cx="148" cy="82" r="62" stroke="#e879f9" strokeWidth="1.8" strokeOpacity="0.72" strokeDasharray="6 4" />
      </g>

      {/* Outer rotating electron orbit group */}
      <g className="c12-art-orbit" style={{ transformOrigin: '148px 82px' }}>
        <circle cx="148" cy="20" r="10.5" fill="#38bdf8" fillOpacity="0.22" />
        <circle cx="148" cy="20" r="5.5" fill="url(#c12-12-e)" stroke="#ffffff" strokeWidth="1.1" />
        {/* Lower inner electron on n=1 for visual richness */}
        <circle cx="128" cy="95" r="4.2" fill="url(#c12-12-e)" stroke="#e0f2fe" strokeWidth="0.9" />
      </g>

      {/* Crisp inward radial quantum jump arrow (n = 3 → n = 2) at origin of emitted photon */}
      <line x1="198" y1="43" x2="185" y2="53" stroke="#fbbf24" strokeWidth="5" strokeOpacity="0.24" strokeLinecap="round" />
      <line x1="198" y1="43" x2="185" y2="53" stroke="#fef08a" strokeWidth="2.3" strokeLinecap="round" />
      <polygon points="180,57 189.5,55 184.5,48.5" fill="#fef9c3" />
      {/* Departed electron ghost on n=3 */}
      <circle cx="201" cy="41" r="4.6" fill="#67e8f9" fillOpacity="0.32" stroke="#67e8f9" strokeWidth="1.1" strokeDasharray="2 2" />
      {/* Spark node where emitted photon leaves transition */}
      <circle cx="184" cy="56" r="4.2" fill="#fef08a" fillOpacity="0.88" />

      {/* Emitted golden wavy photon outward */}
      <g className="c12-art-glow" fill="none" strokeLinecap="round">
        <path d={emittedPhoton} stroke="#fbbf24" strokeWidth="6" strokeOpacity="0.24" />
        <path d={emittedPhoton} stroke="#fef08a" strokeWidth="2.1" />
        <polygon points="274,26 263,25.5 266.5,33" fill="#fef9c3" />
      </g>

      {/* Blazing central nucleus */}
      <circle cx="148" cy="82" r="18" fill="#ec4899" fillOpacity="0.25" className="c12-art-pulse" style={{ transformOrigin: '148px 82px' }} />
      <circle cx="148" cy="82" r="10.5" fill="url(#c12-12-nucleus)" stroke="#fce7f3" strokeWidth="1.4" />
      <text x="148" y="86.5" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">+</text>
    </svg>
  );
};

/* ==========================================================================
   Ch 13 — Nuclei (Nucleon Cluster & Binding Energy per Nucleon Curve)
   ========================================================================== */
export const C12Ch13NucleiArt: React.FC = () => {
  const nucleons: Array<{ cx: number; cy: number; type: 'p' | 'n'; r: number }> = [
    { cx: 70, cy: 62, type: 'n', r: 10 },
    { cx: 89, cy: 59, type: 'p', r: 10 },
    { cx: 61, cy: 80, type: 'p', r: 10 },
    { cx: 99, cy: 76, type: 'n', r: 10 },
    { cx: 69, cy: 98, type: 'n', r: 10 },
    { cx: 88, cy: 99, type: 'p', r: 10 },
    { cx: 79, cy: 79, type: 'p', r: 11 },
  ];

  return (
    <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="c12-13-halo" cx="26%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#ec4899" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#a855f7" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="c12-13-p" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="38%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#831843" />
        </radialGradient>
        <radialGradient id="c12-13-n" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="40%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#312e81" />
        </radialGradient>
        <linearGradient id="c12-13-be" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <circle cx="80" cy="80" r="64" fill="url(#c12-13-halo)" />

      {/* Left: Strong-force glowing nucleon cluster */}
      <circle cx="80" cy="80" r="38" fill="none" stroke="#f472b6" strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="3 4" className="c12-art-pulse" style={{ transformOrigin: '80px 80px' }} />
      {nucleons.map((nuc, idx) => (
        <circle
          key={idx}
          cx={nuc.cx}
          cy={nuc.cy}
          r={nuc.r}
          fill={nuc.type === 'p' ? 'url(#c12-13-p)' : 'url(#c12-13-n)'}
          stroke={nuc.type === 'p' ? '#fbcfe8' : '#c7d2fe'}
          strokeWidth="1.1"
        />
      ))}

      {/* Subtle p / n legend orbs below */}
      <text x="80" y="130" textAnchor="middle" fill="#e9d5ff" fontSize="11" fontWeight="700" opacity="0.86">p · n</text>

      {/* Right: Sleek Binding Energy per Nucleon curve */}
      <g>
        {/* Minimal L-axes with positive arrowheads */}
        <polyline points="150,24 150,128 294,128" fill="none" stroke="#94a3b8" strokeWidth="1.4" strokeOpacity="0.68" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="150,18 146.5,26.5 153.5,26.5" fill="#cbd5e1" />
        <polygon points="300,128 291.5,124.5 291.5,131.5" fill="#cbd5e1" />

        {/* Gradient under-fill & glowing curve */}
        <path d={BE_DATA.area} fill="url(#c12-13-be)" />
        <path d={BE_DATA.line} fill="none" stroke="#c084fc" strokeWidth="6" strokeOpacity="0.24" strokeLinecap="round" />
        <path d={BE_DATA.line} fill="none" stroke="#f0abfc" strokeWidth="2.3" strokeLinecap="round" />

        {/* Golden summit peak star (⁵⁶Fe) */}
        <line x1={BE_DATA.peakX} y1={BE_DATA.peakY} x2={BE_DATA.peakX} y2="128" stroke="#fde047" strokeWidth="1.1" strokeOpacity="0.4" strokeDasharray="3 3" />
        <g className="c12-art-pulse" style={{ transformOrigin: `${BE_DATA.peakX}px ${BE_DATA.peakY}px` }}>
          <circle cx={BE_DATA.peakX} cy={BE_DATA.peakY} r="10" fill="#fbbf24" fillOpacity="0.28" />
          <circle cx={BE_DATA.peakX} cy={BE_DATA.peakY} r="4.2" fill="#fef08a" stroke="#ffffff" strokeWidth="1" />
        </g>
        <text x={BE_DATA.peakX} y="24" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700">
          ⁵⁶Fe
        </text>
      </g>
    </svg>
  );
};

/* ==========================================================================
   Ch 14 — Semiconductor Electronics (p–n Junction & Diode I–V Curve)
   ========================================================================== */
export const C12Ch14DiodeArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c12-14-halo" cx="32%" cy="50%" r="54%">
        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.26" />
        <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c12-14-p" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f472b6" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#701a75" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id="c12-14-n" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id="c12-14-iv" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.02" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.34" />
      </linearGradient>
    </defs>

    <ellipse cx="152" cy="80" rx="134" ry="58" fill="url(#c12-14-halo)" />

    {/* Left: Sleek split p–n junction crystal block */}
    <g>
      <line x1="20" y1="80" x2="36" y2="80" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="158" y1="80" x2="174" y2="80" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      {/* Crystal body */}
      <rect x="36" y="48" width="54" height="64" rx="5" fill="url(#c12-14-p)" stroke="#f5d0fe" strokeWidth="1.2" />
      <rect x="104" y="48" width="54" height="64" rx="5" fill="url(#c12-14-n)" stroke="#bae6fd" strokeWidth="1.2" />
      {/* Translucent glowing depletion barrier */}
      <rect x="88" y="48" width="18" height="64" fill="#e2e8f0" fillOpacity="0.16" stroke="#f8fafc" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
      {/* Immobile ion cores inside depletion layer */}
      <text x="92.5" y="67" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">−</text>
      <text x="92.5" y="99" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">−</text>
      <text x="101.5" y="67" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">+</text>
      <text x="101.5" y="99" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">+</text>
      {/* Clean bold p / n crystal labels */}
      <text x="61" y="85" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700" fontStyle="italic">p</text>
      <text x="133" y="85" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700" fontStyle="italic">n</text>
    </g>

    {/* Right: Glowing Diode I–V Characteristic Curve */}
    <g>
      {/* Clean crosshair axes with positive arrowheads */}
      <line x1="186" y1="88" x2="296" y2="88" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.68" />
      <line x1="234" y1="24" x2="234" y2="136" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.68" />
      <polygon points="302,88 293.5,84.5 293.5,91.5" fill="#cbd5e1" />
      <polygon points="234,18 230.5,26.5 237.5,26.5" fill="#cbd5e1" />

      {/* Under-fill beneath forward exponential knee */}
      <path d="M 234 88 L 252 87 C 266 86, 274 68, 282 28 L 282 88 Z" fill="url(#c12-14-iv)" />

      {/* Reverse breakdown + forward knee curve */}
      <path
        d="M 192 128 C 194 102, 198 92, 212 91 L 234 88 L 252 87 C 266 86, 274 68, 282 28"
        fill="none"
        stroke="#a855f7"
        strokeWidth="6"
        strokeOpacity="0.22"
        strokeLinecap="round"
        className="c12-art-glow"
      />
      <path
        d="M 192 128 C 194 102, 198 92, 212 91 L 234 88 L 252 87 C 266 86, 274 68, 282 28"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Knee highlight orb */}
      <circle cx="264" cy="79" r="3.6" fill="#fef08a" stroke="#ffffff" strokeWidth="1" />
    </g>
  </svg>
);
