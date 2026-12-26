import React from 'react';

/* ==========================================================================
   Class XI Physics — Studio-Grade Luminous Card Cover Illustrations (Ch 01–14)
   --------------------------------------------------------------------------
   • Unified cinematic frame: viewBox="0 0 320 160" (safe margins for pills)
   • Strictly namespaced <defs> IDs: c11-01-* ... c11-14-* (DOM-filter safe!)
   • 3-layer depth: Radial backlight halo → double-stroke neon → specular nodes
   • Pure GPU-only hover micro-motion via .c11-art-* / .c12-art-* classes
   ========================================================================== */

function buildVenturiStreamlinePath(yFrac: number, steps = 56): string {
  const x0 = 26;
  const x1 = 294;
  const yMid = 80;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    // Smooth Gaussian throat constriction centered at x=160
    const throat = Math.exp(-Math.pow((x - 160) / 54, 2));
    const halfHeight = 46 - 27 * throat;
    const y = yMid + yFrac * halfHeight;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildVenturiWall(sign: 1 | -1, steps = 56): string {
  const x0 = 24;
  const x1 = 296;
  const yMid = 80;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const throat = Math.exp(-Math.pow((x - 160) / 54, 2));
    const halfHeight = 49 - 27 * throat;
    const y = yMid + sign * halfHeight;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildMaxwellBoltzmannPath(): { line: string; area: string; peakX: number; peakY: number } {
  const x0 = 158;
  const x1 = 294;
  const yBase = 128;
  const pts: string[] = [];
  let maxVal = 0;
  let peakX = x0;
  let peakY = yBase;
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const v = t * 4.4;
    const val = v * v * Math.exp(-v * v * 0.62);
    if (val > maxVal) {
      maxVal = val;
      peakX = x0 + (x1 - x0) * t;
      peakY = yBase - (val / 0.594) * 86;
    }
    const x = x0 + (x1 - x0) * t;
    const y = yBase - (val / 0.594) * 86;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const line = pts.join(' ');
  const area = `${line} L ${x1} ${yBase} L ${x0} ${yBase} Z`;
  return { line, area, peakX: Number(peakX.toFixed(1)), peakY: Number(peakY.toFixed(1)) };
}

function buildSinePath(
  xStart: number,
  xEnd: number,
  yCenter: number,
  amp: number,
  halfCycles: number,
  phase = 0,
  steps = 72,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const y = yCenter - amp * Math.sin(halfCycles * Math.PI * t + phase);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildWorkBellCurve() {
  const x0 = 42;
  const x1 = 278;
  const yBase = 128;
  const pts: string[] = [];
  const strips: Array<{ x: number; y: number; w: number; h: number }> = [];
  const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const bell =
      Math.exp(-Math.pow((t - 0.44) / 0.21, 2)) * 82 +
      Math.exp(-Math.pow((t - 0.72) / 0.14, 2)) * 34;
    const y = yBase - bell;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const barCount = 16;
  const xA = 70;
  const xB = 250;
  const w = (xB - xA) / barCount - 3;
  for (let j = 0; j < barCount; j++) {
    const cx = xA + (j + 0.5) * ((xB - xA) / barCount);
    const t = (cx - x0) / (x1 - x0);
    const bell =
      Math.exp(-Math.pow((t - 0.44) / 0.21, 2)) * 82 +
      Math.exp(-Math.pow((t - 0.72) / 0.14, 2)) * 34;
    strips.push({
      x: Number((cx - w / 2).toFixed(1)),
      y: Number((yBase - bell).toFixed(1)),
      w: Number(w.toFixed(1)),
      h: Number(bell.toFixed(1)),
    });
  }
  const line = pts.join(' ');
  const area = `${line} L ${x1} ${yBase} L ${x0} ${yBase} Z`;
  return { line, area, strips };
}

function buildHelicalSpringPath(xStart: number, xEnd: number, yCenter: number, coils = 6, amp = 14): string {
  const lead = 12;
  const bodyStart = xStart + lead;
  const bodyEnd = xEnd - lead;
  const seg = (bodyEnd - bodyStart) / (coils * 2);
  let d = `M ${xStart} ${yCenter} L ${bodyStart} ${yCenter}`;
  for (let i = 0; i < coils * 2; i++) {
    const x = bodyStart + (i + 0.5) * seg;
    const y = i % 2 === 0 ? yCenter - amp : yCenter + amp;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ` L ${bodyEnd} ${yCenter} L ${xEnd} ${yCenter}`;
  return d;
}

function buildVenturiBodyPath(steps = 56): string {
  const x0 = 24;
  const x1 = 296;
  const yMid = 80;
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const throat = Math.exp(-Math.pow((x - 160) / 54, 2));
    const halfHeight = 49 - 27 * throat;
    top.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(yMid - halfHeight).toFixed(1)}`);
    bot.unshift(`L ${x.toFixed(1)} ${(yMid + halfHeight).toFixed(1)}`);
  }
  return `${top.join(' ')} ${bot.join(' ')} Z`;
}

const VENTURI_TOP_WALL = buildVenturiWall(-1);
const VENTURI_BOT_WALL = buildVenturiWall(1);
const VENTURI_BODY_FILL = buildVenturiBodyPath();
const VENTURI_STREAMS = [-0.72, -0.36, 0, 0.36, 0.72].map((f) => buildVenturiStreamlinePath(f));
const MB_DATA = buildMaxwellBoltzmannPath();
const WORK_DATA = buildWorkBellCurve();
const SHM_SPRING = buildHelicalSpringPath(36, 118, 80, 6, 13);
const SHM_WAVE = buildSinePath(148, 290, 80, 34, 3, 0);
const STAND_WAVE_A = buildSinePath(34, 286, 80, 38, 3, 0);
const STAND_WAVE_B = buildSinePath(34, 286, 80, 38, 3, Math.PI);

/* ==========================================================================
   Ch 01 — Units and Measurements (Precision Luminous Vernier Caliper)
   ========================================================================== */
export const C11Ch01VernierArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-01-halo" cx="42%" cy="54%" r="52%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-01-beam" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="50%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="c11-01-jaw" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="50%" stopColor="#0ea5e9" />
        <stop offset="100%" stopColor="#0c4a6e" />
      </linearGradient>
      <radialGradient id="c11-01-cyl" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="45%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#b45309" />
      </radialGradient>
    </defs>

    <ellipse cx="142" cy="86" rx="126" ry="58" fill="url(#c11-01-halo)" />

    {/* Fixed Left Jaw & Main Caliper Beam */}
    <g>
      <path d="M 48 44 H 286 A 4 4 0 0 1 290 48 V 68 A 4 4 0 0 1 286 72 H 70 V 126 Q 70 132 58 134 L 48 118 Z" fill="url(#c11-01-beam)" stroke="#94a3b8" strokeWidth="1.2" />
      {/* Glowing cyan main-scale graduation ticks */}
      <g stroke="#7dd3fc" strokeLinecap="round">
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 80 + i * 8.5;
          const tall = i % 5 === 0 ? 12 : 7;
          return <line key={i} x1={x} y1="72" x2={x} y2={72 - tall} strokeWidth={i % 5 === 0 ? '1.6' : '1.05'} strokeOpacity={i % 5 === 0 ? '0.95' : '0.68'} />;
        })}
      </g>
    </g>

    {/* Measured glowing golden sphere/cylinder trapped between jaws */}
    <g className="c12-art-pulse" style={{ transformOrigin: '96px 104px' }}>
      <circle cx="96" cy="104" r="30" fill="#fbbf24" fillOpacity="0.18" />
      <circle cx="96" cy="104" r="21" fill="url(#c11-01-cyl)" stroke="#fef08a" strokeWidth="1.4" />
    </g>

    {/* Sliding Vernier Jaw Block (glides subtly left on hover to lock on) */}
    <g className="c11-art-nudge-left">
      <rect x="118" y="38" width="66" height="44" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
      <path d="M 118 72 H 138 V 118 L 128 134 Q 118 132 118 126 Z" fill="url(#c11-01-jaw)" stroke="#bae6fd" strokeWidth="1.2" />
      {/* Vernier scale glow window ticks */}
      <rect x="124" y="64" width="54" height="12" rx="2" fill="#082f49" stroke="#38bdf8" strokeWidth="0.9" strokeOpacity="0.7" />
      <g stroke="#fef08a" strokeWidth="1.1">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={128 + i * 6.2} y1="65" x2={128 + i * 6.2} y2="75" />
        ))}
      </g>
      {/* Knurled locking thumb screw */}
      <rect x="144" y="29" width="14" height="9" rx="2" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 02 — Motion in a Straight Line (v–t Ramp & Displacement Area)
   ========================================================================== */
export const C11Ch02VtGraphArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-02-halo" cx="56%" cy="56%" r="54%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="60%" stopColor="#6366f1" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-02-area" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.46" />
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.08" />
      </linearGradient>
    </defs>

    <ellipse cx="164" cy="84" rx="132" ry="60" fill="url(#c11-02-halo)" />

    {/* Subtle horizontal guide lines */}
    <g stroke="#94a3b8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 4">
      <line x1="56" y1="62" x2="266" y2="62" />
      <line x1="56" y1="94" x2="266" y2="94" />
    </g>

    {/* Shaded displacement trapezoid beneath v–t ramp */}
    <polygon points="56,126 56,96 254,32 254,126" fill="url(#c11-02-area)" className="c12-art-glow" />
    <line x1="254" y1="32" x2="254" y2="126" stroke="#818cf8" strokeWidth="1.4" strokeOpacity="0.6" strokeDasharray="4 4" />

    {/* Zero-overhang axes */}
    <polyline points="56,22 56,126 276,126" fill="none" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="56,17 52,26 60,26" fill="#cbd5e1" />
    <polygon points="282,126 273,122 273,130" fill="#cbd5e1" />

    {/* Glowing linear velocity ramp */}
    <line x1="56" y1="96" x2="254" y2="32" stroke="#38bdf8" strokeWidth="7" strokeOpacity="0.24" strokeLinecap="round" />
    <line x1="56" y1="96" x2="254" y2="32" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" />

    {/* Three luminous motion-trail velocity orbs stepping along ramp */}
    <circle cx="96" cy="83" r="4.5" fill="#7dd3fc" fillOpacity="0.65" />
    <circle cx="170" cy="59" r="5.5" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.1" />
    <g className="c12-art-pulse" style={{ transformOrigin: '254px 32px' }}>
      <circle cx="254" cy="32" r="14" fill="#38bdf8" fillOpacity="0.24" />
      <circle cx="254" cy="32" r="6.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 03 — Motion in a Plane (Glowing Parabolic Projectile Arc)
   ========================================================================== */
export const C11Ch03ProjectileArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-03-halo" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-03-arc" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="50%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#34d399" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="84" rx="134" ry="60" fill="url(#c11-03-halo)" />

    {/* Glowing ground range baseline + ticks */}
    <line x1="36" y1="126" x2="286" y2="126" stroke="#94a3b8" strokeWidth="1.6" strokeOpacity="0.7" strokeLinecap="round" />
    <line x1="48" y1="120" x2="48" y2="132" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    <line x1="272" y1="120" x2="272" y2="132" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />

    {/* Vertical dashed symmetry line through apex */}
    <line x1="160" y1="36" x2="160" y2="126" stroke="#fde047" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="4 4" />

    {/* Glowing parabolic trajectory */}
    <path d="M 48 126 Q 160 -54 272 126" fill="none" stroke="#38bdf8" strokeWidth="7.5" strokeOpacity="0.2" strokeLinecap="round" />
    <path d="M 48 126 Q 160 -54 272 126" fill="none" stroke="url(#c11-03-arc)" strokeWidth="2.6" strokeLinecap="round" />

    {/* Launch velocity vector at origin */}
    <line x1="48" y1="126" x2="90" y2="58" stroke="#fbbf24" strokeWidth="2.3" strokeLinecap="round" />
    <polygon points="94,52 84.5,58 91.5,62.5" fill="#fef08a" />

    {/* Horizontal velocity tangent arrow at apex */}
    <line x1="160" y1="36" x2="206" y2="36" stroke="#7dd3fc" strokeWidth="2.1" strokeLinecap="round" />
    <polygon points="212,36 203,32 203,40" fill="#e0f2fe" />

    {/* Launch & impact nodes */}
    <circle cx="48" cy="126" r="4.5" fill="#38bdf8" stroke="#fff" strokeWidth="1.1" />
    <circle cx="272" cy="126" r="4.5" fill="#34d399" stroke="#fff" strokeWidth="1.1" />

    {/* Blazing apex star orb */}
    <g className="c11-art-arc-nudge">
      <circle cx="160" cy="36" r="15" fill="#fbbf24" fillOpacity="0.26" />
      <circle cx="160" cy="36" r="6" fill="#fef9c3" stroke="#ffffff" strokeWidth="1.4" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 04 — Laws of Motion (Inclined Plane & Color-Coded Force Triad)
   ========================================================================== */
export const C11Ch04InclinedPlaneArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-04-halo" cx="50%" cy="54%" r="52%">
        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.28" />
        <stop offset="60%" stopColor="#818cf8" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-04-ramp" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id="c11-04-block" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#93c5fd" />
        <stop offset="55%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1e40af" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="86" rx="126" ry="56" fill="url(#c11-04-halo)" />

    {/* Glowing inclined triangle wedge (θ ≈ 26.6°) */}
    <polygon points="50,130 258,130 258,28" fill="url(#c11-04-ramp)" stroke="#60a5fa" strokeWidth="2" strokeLinejoin="round" />
    {/* Angle arc hint */}
    <path d="M 86 130 A 36 36 0 0 0 82 114" fill="none" stroke="#93c5fd" strokeWidth="1.4" strokeOpacity="0.7" />

    {/* Sliding beveled block + radiating force-vector triad */}
    <g className="c11-art-slide-down">
      {/* Rotated block centered on slope at (164, 74) */}
      <g transform="translate(164 74) rotate(-26.1)">
        <rect x="-22" y="-32" width="44" height="32" rx="4" fill="url(#c11-04-block)" stroke="#e0f2fe" strokeWidth="1.4" />
        <line x1="-18" y1="-28" x2="18" y2="-28" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Center of mass origin point (157, 60) */}
      {/* Upward perpendicular Normal vector (cyan) */}
      <g>
        <line x1="157" y1="60" x2="136" y2="18" stroke="#38bdf8" strokeWidth="5.5" strokeOpacity="0.22" strokeLinecap="round" />
        <line x1="157" y1="60" x2="136" y2="18" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" />
        <polygon points="133,12 133,23 141,19" fill="#e0f2fe" />
      </g>

      {/* Straight downward Weight vector (rose-coral) */}
      <g>
        <line x1="157" y1="60" x2="157" y2="112" stroke="#fb7185" strokeWidth="5.5" strokeOpacity="0.22" strokeLinecap="round" />
        <line x1="157" y1="60" x2="157" y2="112" stroke="#fda4af" strokeWidth="2.4" strokeLinecap="round" />
        <polygon points="157,119 152.5,109 161.5,109" fill="#ffe4e6" />
      </g>

      {/* Upslope Friction vector (amber) */}
      <g>
        <line x1="157" y1="60" x2="206" y2="36" stroke="#fbbf24" strokeWidth="5.5" strokeOpacity="0.22" strokeLinecap="round" />
        <line x1="157" y1="60" x2="206" y2="36" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
        <polygon points="213,33 202,33 206,41" fill="#fef9c3" />
      </g>

      <circle cx="157" cy="60" r="4" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 05 — Work, Energy and Power (Variable Force Work-Integral Bell Curve)
   ========================================================================== */
export const C11Ch05WorkIntegralArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-05-halo" cx="48%" cy="56%" r="54%">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
        <stop offset="58%" stopColor="#38bdf8" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-05-fill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
      </linearGradient>
      <linearGradient id="c11-05-line" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="50%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#2dd4bf" />
      </linearGradient>
    </defs>

    <ellipse cx="158" cy="84" rx="130" ry="58" fill="url(#c11-05-halo)" />

    {/* Riemann integration strips glowing underneath curve */}
    <g className="c12-art-glow" opacity="0.88">
      <path d={WORK_DATA.area} fill="url(#c11-05-fill)" />
      {WORK_DATA.strips.map((s, idx) => (
        <rect
          key={idx}
          x={s.x}
          y={s.y}
          width={s.w}
          height={s.h}
          rx="1.5"
          fill="#6ee7b7"
          fillOpacity={idx % 2 === 0 ? 0.2 : 0.12}
          stroke="#6ee7b7"
          strokeOpacity="0.28"
          strokeWidth="0.7"
        />
      ))}
    </g>

    {/* Zero-overhang axes */}
    <polyline points="42,24 42,128 286,128" fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="42,18 38,27 46,27" fill="#cbd5e1" />
    <polygon points="292,128 283,124 283,132" fill="#cbd5e1" />

    {/* Glowing force curve F(x) */}
    <path d={WORK_DATA.line} fill="none" stroke="#34d399" strokeWidth="7.5" strokeOpacity="0.22" strokeLinecap="round" />
    <path d={WORK_DATA.line} fill="none" stroke="url(#c11-05-line)" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

/* ==========================================================================
   Ch 06 — Rotational Motion (Perspective Spinning Flywheel & L Vector)
   ========================================================================== */
export const C11Ch06RotationArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-06-halo" cx="50%" cy="56%" r="54%">
        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.30" />
        <stop offset="55%" stopColor="#818cf8" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-06-rim" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="50%" stopColor="#a5b4fc" />
        <stop offset="100%" stopColor="#60a5fa" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="90" rx="124" ry="54" fill="url(#c11-06-halo)" />

    {/* Lower shaft stub behind flywheel */}
    <line x1="160" y1="98" x2="160" y2="140" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />

    {/* Perspective-tilted glowing flywheel & radial spokes */}
    <g className="c12-art-expand" style={{ transformOrigin: '160px 92px' }}>
      <ellipse cx="160" cy="92" rx="84" ry="30" fill="#1e3a8a" fillOpacity="0.28" stroke="#60a5fa" strokeWidth="9" strokeOpacity="0.18" />
      <ellipse cx="160" cy="92" rx="84" ry="30" fill="none" stroke="url(#c11-06-rim)" strokeWidth="4.2" />
      <ellipse cx="160" cy="92" rx="54" ry="18" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="4 4" />
      {/* 6 perspective radial spokes */}
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x2 = 160 + 82 * Math.cos(rad);
        const y2 = 92 + 28 * Math.sin(rad);
        return <line key={deg} x1="160" y1="92" x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#bae6fd" strokeWidth="1.7" strokeOpacity="0.65" />;
      })}
      <ellipse cx="160" cy="92" rx="12" ry="5" fill="#e0f2fe" stroke="#3b82f6" strokeWidth="1.5" />
    </g>

    {/* Blazing vertical angular-momentum axis vector L pointing upward */}
    <g>
      <line x1="160" y1="90" x2="160" y2="26" stroke="#fbbf24" strokeWidth="7" strokeOpacity="0.24" strokeLinecap="round" />
      <line x1="160" y1="90" x2="160" y2="26" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
      <polygon points="160,16 153.5,29 166.5,29" fill="#fef9c3" />
    </g>

    {/* Curved glowing rotational direction arc around top axis */}
    <g className="c12-art-glow" fill="none" strokeLinecap="round">
      <path d="M 124 44 C 122 58, 198 58, 196 44" stroke="#38bdf8" strokeWidth="5.5" strokeOpacity="0.22" />
      <path d="M 124 44 C 122 58, 198 58, 196 44" stroke="#67e8f9" strokeWidth="2.2" />
      <polygon points="200,39 191,45 198.5,48.5" fill="#cffafe" />
    </g>
    <text x="176" y="29" fill="#fef08a" fontSize="13" fontWeight="700" fontStyle="italic">L</text>
  </svg>
);

/* ==========================================================================
   Ch 07 — Gravitation (Kepler's Equal-Area Elliptical Orbit)
   ========================================================================== */
export const C11Ch07KeplerArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-07-halo" cx="35%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.38" />
        <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c11-07-sun" cx="40%" cy="38%" r="62%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="35%" stopColor="#fde047" />
        <stop offset="78%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#9a3412" />
      </radialGradient>
      <linearGradient id="c11-07-sec1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.46" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.22" />
      </linearGradient>
      <linearGradient id="c11-07-sec2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.40" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="134" ry="62" fill="url(#c11-07-halo)" />

    {/* Two symmetrically equal-area Kepler swept sectors from left focus (110, 80) */}
    <g className="c12-art-glow">
      {/* Perihelion wide-angle short sector (left) */}
      <path d="M 110 80 L 55 56 A 114 48 0 0 0 55 104 Z" fill="url(#c11-07-sec1)" stroke="#fde047" strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Aphelion narrow-angle long sector (right) */}
      <path d="M 110 80 L 270 67 A 114 48 0 0 1 270 93 Z" fill="url(#c11-07-sec2)" stroke="#5eead4" strokeWidth="1.2" strokeOpacity="0.6" />
    </g>

    {/* Crisp glowing elliptical orbit */}
    <ellipse cx="160" cy="80" rx="114" ry="48" fill="none" stroke="#38bdf8" strokeWidth="6.5" strokeOpacity="0.18" />
    <ellipse cx="160" cy="80" rx="114" ry="48" fill="none" stroke="#7dd3fc" strokeWidth="2.1" />

    {/* Empty second focus hint */}
    <circle cx="210" cy="80" r="2.2" fill="#94a3b8" fillOpacity="0.55" />

    {/* Blazing golden star at left focus (110, 80) */}
    <g className="c12-art-pulse" style={{ transformOrigin: '110px 80px' }}>
      <circle cx="110" cy="80" r="24" fill="#fbbf24" fillOpacity="0.22" />
      <circle cx="110" cy="80" r="13.5" fill="url(#c11-07-sun)" stroke="#fef9c3" strokeWidth="1.2" />
    </g>

    {/* Orbiting electric-cyan planet orb */}
    <g>
      <circle cx="230" cy="42" r="10.5" fill="#38bdf8" fillOpacity="0.26" />
      <circle cx="230" cy="42" r="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 08 — Mechanical Properties of Solids (Stress–Strain Curve)
   ========================================================================== */
export const C11Ch08StressStrainArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-08-halo" cx="50%" cy="48%" r="54%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
        <stop offset="60%" stopColor="#fbbf24" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-08-curve" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="45%" stopColor="#2dd4bf" />
        <stop offset="76%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f43f5e" />
      </linearGradient>
      <linearGradient id="c11-08-elastic" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.03" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="82" rx="132" ry="60" fill="url(#c11-08-halo)" />

    {/* Shaded proportional-elastic region triangle */}
    <polygon points="48,128 98,52 98,128" fill="url(#c11-08-elastic)" />
    <line x1="98" y1="52" x2="98" y2="128" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.48" strokeDasharray="3 3" />

    {/* Zero-overhang axes */}
    <polyline points="48,22 48,128 286,128" fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="48,17 44,26 52,26" fill="#cbd5e1" />
    <polygon points="292,128 283,124 283,132" fill="#cbd5e1" />

    {/* Bold glowing Stress–Strain curve: linear → yield → UTS summit → fracture */}
    <path
      d="M 48 128 L 98 52 C 110 38, 128 46, 146 42 C 166 37, 184 26, 206 28 C 232 30, 250 54, 266 70"
      fill="none"
      stroke="#fbbf24"
      strokeWidth="7.5"
      strokeOpacity="0.2"
      strokeLinecap="round"
    />
    <path
      d="M 48 128 L 98 52 C 110 38, 128 46, 146 42 C 166 37, 184 26, 206 28 C 232 30, 250 54, 266 70"
      fill="none"
      stroke="url(#c11-08-curve)"
      strokeWidth="2.8"
      strokeLinecap="round"
      className="c12-art-glow"
    />

    {/* Yield bend marker */}
    <circle cx="118" cy="43" r="4" fill="#67e8f9" stroke="#ffffff" strokeWidth="1" />

    {/* Blazing UTS summit dot */}
    <g className="c12-art-pulse" style={{ transformOrigin: '206px 28px' }}>
      <circle cx="206" cy="28" r="13" fill="#fbbf24" fillOpacity="0.28" />
      <circle cx="206" cy="28" r="5.2" fill="#fef08a" stroke="#ffffff" strokeWidth="1.2" />
    </g>

    {/* Crisp fracture break X node */}
    <g stroke="#fb7185" strokeWidth="2.3" strokeLinecap="round">
      <line x1="262" y1="66" x2="270" y2="74" />
      <line x1="270" y1="66" x2="262" y2="74" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 09 — Mechanical Properties of Fluids (Venturi Tube & Streamlines)
   ========================================================================== */
export const C11Ch09VenturiArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-09-halo" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.26" />
        <stop offset="55%" stopColor="#fb923c" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-09-stream" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="35%" stopColor="#2dd4bf" />
        <stop offset="50%" stopColor="#fbbf24" />
        <stop offset="65%" stopColor="#2dd4bf" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
      <linearGradient id="c11-09-glass" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.24" />
        <stop offset="50%" stopColor="#0284c7" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.20" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="134" ry="56" fill="url(#c11-09-halo)" />

    {/* Glass Venturi body fill */}
    <path d={VENTURI_BODY_FILL} fill="url(#c11-09-glass)" />

    {/* 5 laminar cyan-to-amber crowded streamlines */}
    {VENTURI_STREAMS.map((d, idx) => (
      <g key={idx}>
        <path d={d} fill="none" stroke="url(#c11-09-stream)" strokeWidth="5.2" strokeOpacity="0.18" strokeLinecap="round" />
        <path
          d={d}
          fill="none"
          stroke="url(#c11-09-stream)"
          strokeWidth={idx === 2 ? '2.3' : '1.75'}
          strokeLinecap="round"
          strokeDasharray="16 8"
          className="c12-art-flow"
          style={{ animationDelay: `${idx * 0.08}s` }}
        />
      </g>
    ))}

    {/* Crisp glowing glass tube walls */}
    <path d={VENTURI_TOP_WALL} fill="none" stroke="#99f6e4" strokeWidth="2.4" strokeLinecap="round" />
    <path d={VENTURI_BOT_WALL} fill="none" stroke="#99f6e4" strokeWidth="2.4" strokeLinecap="round" />

    {/* Crisp left-to-right flow arrowheads on ALL 5 Venturi streamlines */}
    <g fill="#e0f2fe">
      <polygon points="88,63 79,59.8 79.6,66.4" fillOpacity="0.82" />
      <polygon points="88,97 79.6,93.6 79,100.2" fillOpacity="0.82" />
      <polygon points="165,67 156,63.6 156,70.4" fill="#fef08a" />
      <polygon points="166,80 156,76 156,84" fill="#fef08a" />
      <polygon points="165,93 156,89.6 156,96.4" fill="#fef08a" />
      <polygon points="240,62 231,58.8 231.5,65.4" fillOpacity="0.82" />
      <polygon points="240,98 231.5,94.6 231,101.2" fillOpacity="0.82" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 10 — Thermal Properties of Matter (5-Stage Heating Curve)
   ========================================================================== */
export const C11Ch10HeatingCurveArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-10-halo" cx="62%" cy="46%" r="54%">
        <stop offset="0%" stopColor="#fb923c" stopOpacity="0.30" />
        <stop offset="55%" stopColor="#f43f5e" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-10-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="28%" stopColor="#2dd4bf" />
        <stop offset="52%" stopColor="#38bdf8" />
        <stop offset="76%" stopColor="#fb923c" />
        <stop offset="100%" stopColor="#f43f5e" />
      </linearGradient>
    </defs>

    <ellipse cx="176" cy="76" rx="126" ry="58" fill="url(#c11-10-halo)" />

    {/* Soft aura bands behind melting & boiling plateaus */}
    <rect x="74" y="96" width="44" height="12" rx="6" fill="#2dd4bf" fillOpacity="0.18" className="c12-art-glow" />
    <rect x="166" y="45" width="84" height="14" rx="7" fill="#fb923c" fillOpacity="0.26" className="c12-art-glow" />

    {/* Zero-overhang axes */}
    <polyline points="42,20 42,130 286,130" fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="42,15 38,24 46,24" fill="#cbd5e1" />
    <polygon points="292,130 283,126 283,134" fill="#cbd5e1" />

    {/* Bold 5-stage glowing piecewise-linear heating curve */}
    <polyline
      points="48,124 76,102 116,102 168,52 248,52 276,26"
      fill="none"
      stroke="url(#c11-10-grad)"
      strokeWidth="8"
      strokeOpacity="0.24"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points="48,124 76,102 116,102 168,52 248,52 276,26"
      fill="none"
      stroke="url(#c11-10-grad)"
      strokeWidth="2.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Phase knee beads */}
    <circle cx="76" cy="102" r="3.6" fill="#99f6e4" />
    <circle cx="116" cy="102" r="3.6" fill="#7dd3fc" />
    <circle cx="168" cy="52" r="4" fill="#fde047" />
    <circle cx="248" cy="52" r="4" fill="#fb923c" />

    {/* Live pulsing steam endpoint orb */}
    <g className="c12-art-pulse" style={{ transformOrigin: '276px 26px' }}>
      <circle cx="276" cy="26" r="12" fill="#f43f5e" fillOpacity="0.3" />
      <circle cx="276" cy="26" r="5" fill="#fef08a" stroke="#ffffff" strokeWidth="1.2" />
    </g>
  </svg>
);

/* ==========================================================================
   Ch 11 — Thermodynamics (Luminous Cyclic P–V Carnot Engine Loop)
   ========================================================================== */
export const C11Ch11CarnotArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-11-halo" cx="50%" cy="54%" r="52%">
        <stop offset="0%" stopColor="#fb923c" stopOpacity="0.28" />
        <stop offset="58%" stopColor="#f43f5e" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-11-work" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" stopOpacity="0.34" />
        <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.22" />
      </linearGradient>
    </defs>

    <ellipse cx="164" cy="84" rx="126" ry="56" fill="url(#c11-11-halo)" />

    {/* Zero-overhang P–V axes */}
    <polyline points="48,22 48,130 286,130" fill="none" stroke="#cbd5e1" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="48,17 44,26 52,26" fill="#cbd5e1" />
    <polygon points="292,130 283,126 283,134" fill="#cbd5e1" />

    {/* Enclosed glowing cyclic work area */}
    <path
      d="M 96 36 Q 146 66 218 76 Q 238 96 258 106 Q 186 106 130 96 Q 108 66 96 36 Z"
      fill="url(#c11-11-work)"
      className="c12-art-glow"
    />

    {/* Hot isotherm (coral top) */}
    <path d="M 96 36 Q 146 66 218 76" fill="none" stroke="#fb7185" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
    <path d="M 96 36 Q 146 66 218 76" fill="none" stroke="#fda4af" strokeWidth="2.5" strokeLinecap="round" />
    {/* Adiabatic expansion (amber right) */}
    <path d="M 218 76 Q 238 96 258 106" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
    {/* Cold isotherm (cyan bottom) */}
    <path d="M 258 106 Q 186 106 130 96" fill="none" stroke="#38bdf8" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
    <path d="M 258 106 Q 186 106 130 96" fill="none" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round" />
    {/* Adiabatic compression (amber left) */}
    <path d="M 130 96 Q 108 66 96 36" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />

    {/* Four unmistakable clockwise directional arrowheads centered on each Carnot leg */}
    {/* Leg 1: Isothermal expansion (top → right) */}
    <polygon points="162,62 152,56.5 153,64.5" fill="#ffe4e6" />
    {/* Leg 2: Adiabatic expansion (right → down-right) */}
    <polygon points="243,96 233,87.5 237,99" fill="#fef08a" />
    {/* Leg 3: Isothermal compression (bottom → left) */}
    <polygon points="184,103.5 194,99.5 194,107.5" fill="#e0f2fe" />
    {/* Leg 4: Adiabatic compression (left → up-left) */}
    <polygon points="107,61 116,67.5 109.5,72" fill="#fef08a" />

    {/* Cycle corner state orbs */}
    {[
      [96, 36, '#fb7185'],
      [218, 76, '#fbbf24'],
      [258, 106, '#38bdf8'],
      [130, 96, '#7dd3fc'],
    ].map(([cx, cy, c], i) => (
      <circle key={i} cx={Number(cx)} cy={Number(cy)} r="4" fill={String(c)} stroke="#ffffff" strokeWidth="1" />
    ))}
  </svg>
);

/* ==========================================================================
   Ch 12 — Kinetic Theory (Gas Chamber & Maxwell–Boltzmann Distribution)
   ========================================================================== */
export const C11Ch12KineticTheoryArt: React.FC = () => {
  const particles = [
    { cx: 46, cy: 52, dx: 12, dy: -8, c: '#fb923c' },
    { cx: 88, cy: 48, dx: -10, dy: 11, c: '#38bdf8' },
    { cx: 66, cy: 78, dx: 13, dy: 6, c: '#fde047' },
    { cx: 108, cy: 74, dx: -8, dy: -12, c: '#fb7185' },
    { cx: 44, cy: 104, dx: 10, dy: -9, c: '#38bdf8' },
    { cx: 82, cy: 110, dx: 12, dy: -5, c: '#fb923c' },
    { cx: 112, cy: 104, dx: -11, dy: -8, c: '#fde047' },
  ];

  return (
    <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="c11-12-halo" cx="38%" cy="52%" r="54%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.26" />
          <stop offset="55%" stopColor="#f43f5e" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c11-12-mb" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      <ellipse cx="152" cy="80" rx="134" ry="58" fill="url(#c11-12-halo)" />

      {/* Left: Sleek frosted gas container */}
      <rect x="28" y="32" width="102" height="96" rx="10" fill="#0f172a" fillOpacity="0.52" stroke="#fdba74" strokeWidth="1.7" strokeOpacity="0.72" />
      <g className="c11-art-gas-shift">
        {particles.map((p, idx) => (
          <g key={idx}>
            <line x1={p.cx} y1={p.cy} x2={p.cx + p.dx} y2={p.cy + p.dy} stroke={p.c} strokeWidth="1.8" strokeOpacity="0.72" strokeLinecap="round" />
            <circle cx={p.cx} cy={p.cy} r="7.5" fill={p.c} fillOpacity="0.2" />
            <circle cx={p.cx} cy={p.cy} r="4.6" fill={p.c} stroke="#ffffff" strokeWidth="0.9" />
          </g>
        ))}
      </g>

      {/* Right: Clean Maxwell–Boltzmann speed distribution curve */}
      <g>
        <polyline points="158,28 158,128 296,128" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="158,22 154.5,30.5 161.5,30.5" fill="#cbd5e1" />
        <polygon points="302,128 293.5,124.5 293.5,131.5" fill="#cbd5e1" />
        <path d={MB_DATA.area} fill="url(#c11-12-mb)" />
        <path d={MB_DATA.line} fill="none" stroke="#fb923c" strokeWidth="6.5" strokeOpacity="0.22" strokeLinecap="round" />
        <path d={MB_DATA.line} fill="none" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" />
        {/* Peak marker */}
        <line x1={MB_DATA.peakX} y1={MB_DATA.peakY} x2={MB_DATA.peakX} y2="128" stroke="#fde047" strokeWidth="1.1" strokeOpacity="0.45" strokeDasharray="3 3" />
        <g className="c12-art-pulse" style={{ transformOrigin: `${MB_DATA.peakX}px ${MB_DATA.peakY}px` }}>
          <circle cx={MB_DATA.peakX} cy={MB_DATA.peakY} r="10" fill="#fbbf24" fillOpacity="0.28" />
          <circle cx={MB_DATA.peakX} cy={MB_DATA.peakY} r="4.2" fill="#fef08a" stroke="#fff" strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
};

/* ==========================================================================
   Ch 13 — Oscillations (Helical Spring-Mass & Harmonic Sine Trace)
   ========================================================================== */
export const C11Ch13ShmArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-13-halo" cx="50%" cy="50%" r="54%">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
        <stop offset="58%" stopColor="#22d3ee" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c11-13-bob" cx="35%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#ecfdf5" />
        <stop offset="40%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#065f46" />
      </radialGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="134" ry="56" fill="url(#c11-13-halo)" />

    {/* Center equilibrium axis line */}
    <line x1="28" y1="80" x2="294" y2="80" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.52" strokeDasharray="4 4" />

    {/* Rigid left wall anchor bar */}
    <rect x="28" y="48" width="8" height="64" rx="2" fill="#334155" stroke="#6ee7b7" strokeWidth="1.3" />
    <g stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.6">
      <line x1="20" y1="58" x2="28" y2="52" />
      <line x1="20" y1="74" x2="28" y2="68" />
      <line x1="20" y1="90" x2="28" y2="84" />
      <line x1="20" y1="106" x2="28" y2="100" />
    </g>

    {/* Helical zigzag spring + luminous emerald bob */}
    <g className="c12-art-emit">
      <path d={SHM_SPRING} fill="none" stroke="#34d399" strokeWidth="5.5" strokeOpacity="0.18" strokeLinejoin="round" strokeLinecap="round" />
      <path d={SHM_SPRING} fill="none" stroke="#6ee7b7" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="128" cy="80" r="17" fill="#34d399" fillOpacity="0.22" />
      <circle cx="128" cy="80" r="11" fill="url(#c11-13-bob)" stroke="#ffffff" strokeWidth="1.3" />
    </g>

    {/* Bidirectional SHM oscillation arrow (↔) beneath the spring bob */}
    <g stroke="#6ee7b7" strokeWidth="1.7" strokeLinecap="round" opacity="0.88">
      <line x1="104" y1="112" x2="152" y2="112" />
      <polygon points="98,112 106,108.5 106,115.5" fill="#a7f3d0" stroke="none" />
      <polygon points="158,112 150,108.5 150,115.5" fill="#a7f3d0" stroke="none" />
    </g>

    {/* Right: Smooth harmonic sinusoidal trace */}
    <path d={SHM_WAVE} fill="none" stroke="#22d3ee" strokeWidth="6.5" strokeOpacity="0.2" strokeLinecap="round" />
    <path d={SHM_WAVE} fill="none" stroke="#5eead4" strokeWidth="2.4" strokeLinecap="round" className="c12-art-glow" />
  </svg>
);

/* ==========================================================================
   Ch 14 — Waves (Standing-Wave Interference Envelope & Node Beads)
   ========================================================================== */
export const C11Ch14StandingWaveArt: React.FC = () => (
  <svg viewBox="0 0 320 160" className="w-full h-full object-contain" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id="c11-14-halo" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
        <stop offset="58%" stopColor="#22d3ee" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="c11-14-loop" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.34" />
        <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.34" />
      </linearGradient>
    </defs>

    <ellipse cx="160" cy="80" rx="134" ry="56" fill="url(#c11-14-halo)" />

    {/* Glowing horizontal equilibrium axis */}
    <line x1="28" y1="80" x2="292" y2="80" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.58" strokeDasharray="4 4" />

    {/* Translucent enclosed standing-wave antinode lobes */}
    <g className="c12-art-expand-y" style={{ transformOrigin: '160px 80px' }}>
      <path d={`${STAND_WAVE_A} L 286 80 L 34 80 Z`} fill="url(#c11-14-loop)" opacity="0.52" />
      <path d={`${STAND_WAVE_B} L 286 80 L 34 80 Z`} fill="url(#c11-14-loop)" opacity="0.52" />

      {/* Counter-phased glowing mint & cyan envelopes */}
      <path d={STAND_WAVE_A} fill="none" stroke="#34d399" strokeWidth="6.5" strokeOpacity="0.2" strokeLinecap="round" />
      <path d={STAND_WAVE_A} fill="none" stroke="#6ee7b7" strokeWidth="2.4" strokeLinecap="round" />
      <path d={STAND_WAVE_B} fill="none" stroke="#22d3ee" strokeWidth="6.5" strokeOpacity="0.2" strokeLinecap="round" />
      <path d={STAND_WAVE_B} fill="none" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 4" />
    </g>

    {/* 4 Blazing golden-white Node beads */}
    {[34, 118, 202, 286].map((x) => (
      <g key={x} className="c12-art-pulse" style={{ transformOrigin: `${x}px 80px` }}>
        <circle cx={x} cy="80" r="9.5" fill="#fbbf24" fillOpacity="0.28" />
        <circle cx={x} cy="80" r="4.4" fill="#fef9c3" stroke="#ffffff" strokeWidth="1.1" />
      </g>
    ))}
  </svg>
);
