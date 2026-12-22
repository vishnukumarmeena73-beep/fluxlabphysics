import React, { useId, useMemo } from 'react';

/* ==========================================================================
   Helper: Build SVG path string from computed [x, y] coordinate pairs
   ========================================================================== */
function toPath(pts: Array<[number, number]>, precision = 1): string {
  if (pts.length === 0) return '';
  return pts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(precision)} ${y.toFixed(precision)}`)
    .join(' ');
}

/* ==========================================================================
   1. Hero Atmospheric Subtle Field-Line SVG Background (opacity ~0.09)
   ========================================================================== */
export const HeroAtmospherePattern: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09] select-none"
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${uid}-dots`} width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill="#e2f7f9" />
        </pattern>
      </defs>
      <rect width="1440" height="360" fill={`url(#${uid}-dots)`} />
      <path
        d="M -60 270 C 180 175, 420 330, 720 220 C 1020 110, 1240 265, 1520 165"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
      />
      <path
        d="M -60 225 C 200 130, 440 285, 740 175 C 1040 65, 1260 220, 1520 120"
        fill="none"
        stroke="#99f6e4"
        strokeWidth="1.2"
        strokeDasharray="8 10"
      />
      <circle cx="1180" cy="110" r="108" fill="none" stroke="#ffffff" strokeWidth="1" />
      <circle cx="1180" cy="110" r="158" fill="none" stroke="#99f6e4" strokeWidth="0.9" strokeDasharray="6 8" />
      <circle cx="210" cy="95" r="82" fill="none" stroke="#ffffff" strokeWidth="1" />
    </svg>
  );
};

/* ==========================================================================
   2. Featured Exhibit — Ch 10: Exact Planck Blackbody Radiation & Wien's Law
      B(λ, T) ∝ 1 / [λ^5 * (exp(c2 / (λ T)) - 1)]  (c2 = 14387.77 μm·K)
      T1 = 6000 K > T2 = 5000 K > T3 = 4000 K (STRICTLY non-crossing!)
   ========================================================================== */
export const PlanckBlackbodyDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const data = useMemo(() => {
    const C2 = 14387.77; // μm·K
    const WIEN_B = 2897.77; // μm·K
    const planck = (lam: number, T: number) => {
      const exponent = C2 / (lam * T);
      if (exponent > 80) return 0;
      return 1 / (Math.pow(lam, 5) * (Math.exp(exponent) - 1));
    };

    const lamMin = 0.14;
    const lamMax = 2.4;
    const padL = 44;
    const padR = 18;
    const padT = 36;
    const padB = 34;
    const W = 420;
    const H = 260;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxB = planck(WIEN_B / 6000, 6000);
    const sx = (lam: number) => padL + ((lam - lamMin) / (lamMax - lamMin)) * plotW;
    const sy = (val: number) => padT + plotH - (val / (maxB * 1.12)) * plotH;

    const temps = [
      { T: 6000, stroke: '#fde047', label: '6000 K', labelDx: 10, labelDy: -8 },
      { T: 5000, stroke: '#fb923c', label: '5000 K', labelDx: 12, labelDy: -8 },
      { T: 4000, stroke: '#f87171', label: '4000 K', labelDx: 12, labelDy: -6 },
    ];

    const curves = temps.map((cfg) => {
      const pts: Array<[number, number]> = [];
      const steps = 110;
      for (let i = 0; i <= steps; i++) {
        const lam = lamMin + (i / steps) * (lamMax - lamMin);
        pts.push([sx(lam), sy(planck(lam, cfg.T))]);
      }
      const peakLam = WIEN_B / cfg.T;
      const peakVal = planck(peakLam, cfg.T);
      return {
        ...cfg,
        path: toPath(pts),
        peakX: sx(peakLam),
        peakY: sy(peakVal),
        peakLam,
      };
    });

    // Exact Wien's displacement locus curve connecting the peak maxima
    const wienPts: Array<[number, number]> = [];
    for (let i = 0; i <= 40; i++) {
      const T = 3650 + (i / 40) * (6200 - 3650);
      const lam = WIEN_B / T;
      wienPts.push([sx(lam), sy(planck(lam, T))]);
    }

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      xAxisY: padT + plotH,
      curves,
      wienPath: toPath(wienPts),
      visLeft: sx(0.38),
      visRight: sx(0.75),
    };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${data.W} ${data.H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Planck blackbody radiation curves at 6000 K, 5000 K, and 4000 K with Wien's displacement locus"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="52%" stopColor="#2e1738" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`${uid}-vis`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.18" />
          <stop offset="28%" stopColor="#38bdf8" stopOpacity="0.14" />
          <stop offset="55%" stopColor="#4ade80" stopOpacity="0.14" />
          <stop offset="78%" stopColor="#fde047" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <rect width={data.W} height={data.H} fill={`url(#${uid}-bg)`} />

      {/* Visible spectrum subtle reference band (0.38 - 0.75 μm) */}
      <rect
        x={data.visLeft}
        y={data.padT}
        width={data.visRight - data.visLeft}
        height={data.plotH}
        fill={`url(#${uid}-vis)`}
      />

      {/* Axes */}
      <line
        x1={data.padL}
        y1={data.xAxisY}
        x2={data.W - data.padR}
        y2={data.xAxisY}
        stroke="#cbd5e1"
        strokeWidth="1.4"
        opacity="0.7"
      />
      <line
        x1={data.padL}
        y1={data.xAxisY}
        x2={data.padL}
        y2={data.padT - 8}
        stroke="#cbd5e1"
        strokeWidth="1.4"
        opacity="0.7"
      />
      {/* Axis Labels */}
      <text x={data.padL - 8} y={data.padT + 2} textAnchor="end" fill="#e2e8f0" fontSize="10" fontWeight="700">
        Eλ ↑
      </text>
      <text x={data.W - data.padR} y={data.xAxisY + 18} textAnchor="end" fill="#e2e8f0" fontSize="10" fontWeight="700">
        λ →
      </text>

      {/* Wien's displacement law dashed locus connecting maxima */}
      <path
        d={data.wienPath}
        fill="none"
        stroke="#67e8f9"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity="0.88"
      />
      <text
        x={data.curves[2].peakX + 6}
        y={data.curves[2].peakY - 22}
        fill="#a5f3fc"
        fontSize="9.5"
        fontWeight="700"
      >
        λₘT = b
      </text>

      {/* True Planck curves (6000 K strictly above 5000 K strictly above 4000 K) */}
      {data.curves.map((c) => (
        <g key={c.T}>
          <path
            d={c.path}
            fill="none"
            stroke={c.stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={c.peakX} cy={c.peakY} r="7" fill={c.stroke} opacity="0.24" />
          <circle cx={c.peakX} cy={c.peakY} r="3.6" fill="#ffffff" stroke={c.stroke} strokeWidth="2" />
          <text
            x={c.peakX + c.labelDx}
            y={c.peakY + c.labelDy}
            fill={c.stroke}
            fontSize="10"
            fontWeight="800"
          >
            {c.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

/* ==========================================================================
   3. Featured Exhibit & Carousel — Ch 9: Venturi Tube & Bernoulli Columns
      Exact smooth constriction with 5 continuity streamlines & tracer dots
      plus tall wide-section column (P₁, v₁) vs short throat column (P₂ < P₁)
   ========================================================================== */
export const VenturiBernoulliDiagram: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const geom = useMemo(() => {
    const W = compact ? 320 : 420;
    const H = compact ? 200 : 260;
    const xL = 16;
    const xR = W - 16;
    const xC = W / 2;
    const midY = compact ? 132 : 168;
    const R_wide = compact ? 30 : 38;
    const R_throat = compact ? 14 : 18;
    const sigma = compact ? 42 : 56;

    const R = (x: number) =>
      R_wide - (R_wide - R_throat) * Math.exp(-Math.pow((x - xC) / sigma, 2));

    const steps = 64;
    const topPts: Array<[number, number]> = [];
    const botPts: Array<[number, number]> = [];
    for (let i = 0; i <= steps; i++) {
      const x = xL + (i / steps) * (xR - xL);
      const r = R(x);
      topPts.push([x, midY - r]);
      botPts.push([x, midY + r]);
    }
    const pipePath = `${toPath(topPts)} L ${botPts[botPts.length - 1][0].toFixed(1)} ${botPts[botPts.length - 1][1].toFixed(1)} ${botPts
      .slice()
      .reverse()
      .map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(' ')} Z`;

    const streamlines = [-0.66, -0.33, 0, 0.33, 0.66].map((s, idx) => {
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const x = xL + (i / steps) * (xR - xL);
        pts.push([x, midY + s * R(x)]);
      }
      return { id: `${uid}-sl-${idx}`, path: toPath(pts), isCenter: idx === 2 };
    });

    const colW = compact ? 14 : 18;
    const col1X = compact ? 58 : 78;
    const col2X = xC;
    const col1Top = compact ? 24 : 30;
    const col2Top = compact ? 48 : 62;
    const col1PipeY = midY - R(col1X);
    const col2PipeY = midY - R(col2X);
    const h1Surface = compact ? 46 : 58;
    const h2Surface = compact ? 88 : 114;

    return {
      W,
      H,
      topPath: toPath(topPts),
      botPath: toPath(botPts),
      pipePath,
      streamlines,
      colW,
      col1X,
      col2X,
      col1Top,
      col2Top,
      col1PipeY,
      col2PipeY,
      h1Surface,
      h2Surface,
      midY,
      R_wide,
    };
  }, [compact, uid]);

  return (
    <svg
      viewBox={`0 0 ${geom.W} ${geom.H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Venturi tube showing continuity streamlines speeding up in narrow throat and two piezometer columns with P2 less than P1"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#082f49" />
          <stop offset="56%" stopColor="#0c4a6e" />
          <stop offset="100%" stopColor="#134e4a" />
        </linearGradient>
        <linearGradient id={`${uid}-fluid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      <rect width={geom.W} height={geom.H} fill={`url(#${uid}-bg)`} />

      {/* Manometer / piezometer vertical open tubes */}
      <g>
        {/* Wide-section tall column (P₁) */}
        <rect
          x={geom.col1X - geom.colW / 2}
          y={geom.col1Top}
          width={geom.colW}
          height={geom.col1PipeY - geom.col1Top + 4}
          fill="#0f172a"
          fillOpacity="0.42"
          stroke="#bae6fd"
          strokeWidth="1.5"
        />
        <rect
          x={geom.col1X - geom.colW / 2 + 1.5}
          y={geom.h1Surface}
          width={geom.colW - 3}
          height={geom.col1PipeY - geom.h1Surface + 5}
          fill="#38bdf8"
          fillOpacity="0.72"
        />
        <line
          x1={geom.col1X - geom.colW / 2}
          y1={geom.h1Surface}
          x2={geom.col1X + geom.colW / 2}
          y2={geom.h1Surface}
          stroke="#fef08a"
          strokeWidth="2"
        />
        <text
          x={geom.col1X + geom.colW / 2 + 6}
          y={geom.h1Surface + 4}
          fill="#fde047"
          fontSize={compact ? '9' : '10.5'}
          fontWeight="800"
        >
          h₁ (P₁)
        </text>

        {/* Throat shorter column (P₂ < P₁) */}
        <rect
          x={geom.col2X - geom.colW / 2}
          y={geom.col2Top}
          width={geom.colW}
          height={geom.col2PipeY - geom.col2Top + 4}
          fill="#0f172a"
          fillOpacity="0.42"
          stroke="#bae6fd"
          strokeWidth="1.5"
        />
        <rect
          x={geom.col2X - geom.colW / 2 + 1.5}
          y={geom.h2Surface}
          width={geom.colW - 3}
          height={geom.col2PipeY - geom.h2Surface + 5}
          fill="#22d3ee"
          fillOpacity="0.72"
        />
        <line
          x1={geom.col2X - geom.colW / 2}
          y1={geom.h2Surface}
          x2={geom.col2X + geom.colW / 2}
          y2={geom.h2Surface}
          stroke="#fef08a"
          strokeWidth="2"
        />
        <text
          x={geom.col2X + geom.colW / 2 + 6}
          y={geom.h2Surface + 4}
          fill="#fde047"
          fontSize={compact ? '9' : '10.5'}
          fontWeight="800"
        >
          h₂ (P₂ &lt; P₁)
        </text>

        {/* Head difference Δh bracket */}
        <line
          x1={geom.col1X + geom.colW / 2}
          y1={geom.h1Surface}
          x2={geom.col2X - geom.colW / 2}
          y2={geom.h1Surface}
          stroke="#fde047"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.55"
        />
      </g>

      {/* Venturi pipe body */}
      <path d={geom.pipePath} fill={`url(#${uid}-fluid)`} />
      <path d={geom.topPath} fill="none" stroke="#e0f2fe" strokeWidth="2.1" />
      <path d={geom.botPath} fill="none" stroke="#e0f2fe" strokeWidth="2.1" />

      {/* Clear openings where manometer columns join pipe */}
      <rect
        x={geom.col1X - geom.colW / 2 + 1.5}
        y={geom.col1PipeY - 2}
        width={geom.colW - 3}
        height={6}
        fill="#38bdf8"
        fillOpacity="0.72"
      />
      <rect
        x={geom.col2X - geom.colW / 2 + 1.5}
        y={geom.col2PipeY - 2}
        width={geom.colW - 3}
        height={6}
        fill="#22d3ee"
        fillOpacity="0.72"
      />

      {/* 5 Continuity streamlines + subtly animated drifting tracer dots speeding up in throat */}
      {geom.streamlines.map((sl, idx) => (
        <g key={sl.id}>
          <path
            id={sl.id}
            d={sl.path}
            fill="none"
            stroke={sl.isCenter ? '#fef08a' : '#bae6fd'}
            strokeWidth={sl.isCenter ? 1.8 : 1.25}
            opacity={sl.isCenter ? 0.92 : 0.72}
          />
          <circle r={compact ? 2.1 : 2.6} fill={sl.isCenter ? '#fef08a' : '#ecfeff'}>
            <animateMotion
              dur={`${3.1 + (idx % 2) * 0.25}s`}
              begin={`${idx * -0.55}s`}
              repeatCount="indefinite"
              calcMode="linear"
              keyTimes="0;0.35;0.5;0.65;1"
              keyPoints="0;0.27;0.5;0.73;1"
            >
              <mpath href={`#${sl.id}`} />
            </animateMotion>
          </circle>
        </g>
      ))}

      {/* Clean physical labels */}
      <text
        x={geom.col1X}
        y={geom.midY + geom.R_wide + (compact ? 18 : 22)}
        textAnchor="middle"
        fill="#e0f2fe"
        fontSize={compact ? '9.5' : '11'}
        fontWeight="700"
      >
        P₁, v₁
      </text>
      <text
        x={geom.col2X}
        y={geom.midY + geom.R_wide + (compact ? 18 : 22)}
        textAnchor="middle"
        fill="#67e8f9"
        fontSize={compact ? '9.5' : '11'}
        fontWeight="800"
      >
        P₂ &lt; P₁, v₂ &gt; v₁
      </text>
    </svg>
  );
};

/* ==========================================================================
   4. What's New Card #1 — Exact Snell's Law Double-Refracting Prism (A = 60°)
      True double refraction toward the prism base for n = 1.51 (R) .. 1.54 (V)
   ========================================================================== */
export const SnellPrismDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const scene = useMemo(() => {
    const W = 320;
    const H = 190;
    const apexX = 148;
    const apexY = 30;
    const side = 148;
    const h = (side * Math.sqrt(3)) / 2; // 128.17
    const leftVert: [number, number] = [apexX - side / 2, apexY + h];
    const rightVert: [number, number] = [apexX + side / 2, apexY + h];

    // Entry point on left face at t = 0.56 down from apex
    const tIn = 0.56;
    const P1: [number, number] = [
      apexX + (leftVert[0] - apexX) * tIn,
      apexY + (leftVert[1] - apexY) * tIn,
    ];

    // Angle of incidence θ₁ = 38° above inward normal n1_in (+30° in SVG coords where +y is down)
    const deg = Math.PI / 180;
    const normalAngle1 = 30 * deg;
    const theta1 = 38 * deg;
    const incDirAngle = normalAngle1 - theta1; // -8° (comes from lower-left rising slightly!)
    const incLen = 78;
    const P0: [number, number] = [
      P1[0] - Math.cos(incDirAngle) * incLen,
      P1[1] - Math.sin(incDirAngle) * incLen,
    ];

    // Right face line segment parametric direction
    const rfDx = rightVert[0] - apexX;
    const rfDy = rightVert[1] - apexY;

    const intersectRightFace = (ox: number, oy: number, dx: number, dy: number): [number, number] => {
      const denom = dx * rfDy - dy * rfDx;
      const t = ((apexX - ox) * rfDy - (apexY - oy) * rfDx) / denom;
      return [ox + t * dx, oy + t * dy];
    };

    const spectrum = [
      { n: 1.510, color: '#ef4444', tag: 'R' },
      { n: 1.516, color: '#f97316', tag: '' },
      { n: 1.522, color: '#eab308', tag: '' },
      { n: 1.528, color: '#22c55e', tag: '' },
      { n: 1.534, color: '#3b82f6', tag: '' },
      { n: 1.540, color: '#a855f7', tag: 'V' },
    ];

    const exitLen = 96;
    const rays = spectrum.map((spec) => {
      // Exact Snell's law at Face 1 (air → glass)
      const r1 = Math.asin(Math.sin(theta1) / spec.n);
      const internalAngle = normalAngle1 - r1; // bends DOWNWARD toward prism base!
      const dx1 = Math.cos(internalAngle);
      const dy1 = Math.sin(internalAngle);
      const P2 = intersectRightFace(P1[0], P1[1], dx1, dy1);

      // Exact Snell's law at Face 2 (glass → air, outward normal angle = -30°)
      const r2 = 60 * deg - r1;
      const sinTheta2 = Math.min(0.995, spec.n * Math.sin(r2));
      const theta2 = Math.asin(sinTheta2);
      const exitAngle = -30 * deg + theta2; // bends DOWNWARD a SECOND time!
      const P3: [number, number] = [
        P2[0] + Math.cos(exitAngle) * exitLen,
        P2[1] + Math.sin(exitAngle) * exitLen,
      ];
      return { ...spec, P2, P3 };
    });

    // Faint surface normals at P1 and average P2
    const n1Len = 28;
    const n1A: [number, number] = [P1[0] - Math.cos(normalAngle1) * n1Len, P1[1] - Math.sin(normalAngle1) * n1Len];
    const n1B: [number, number] = [P1[0] + Math.cos(normalAngle1) * n1Len, P1[1] + Math.sin(normalAngle1) * n1Len];

    const midP2 = rays[2].P2;
    const n2Angle = -30 * deg;
    const n2A: [number, number] = [midP2[0] - Math.cos(n2Angle) * n1Len, midP2[1] - Math.sin(n2Angle) * n1Len];
    const n2B: [number, number] = [midP2[0] + Math.cos(n2Angle) * n1Len, midP2[1] + Math.sin(n2Angle) * n1Len];

    return {
      W,
      H,
      triPoints: `${apexX},${apexY} ${leftVert[0].toFixed(1)},${leftVert[1].toFixed(1)} ${rightVert[0].toFixed(1)},${rightVert[1].toFixed(1)}`,
      P0,
      P1,
      n1A,
      n1B,
      n2A,
      n2B,
      rays,
    };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${scene.W} ${scene.H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Equilateral 60 degree prism showing exact Snell's law double refraction from red n=1.51 to violet n=1.54"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <rect width={scene.W} height={scene.H} fill={`url(#${uid}-bg)`} />

      {/* Equilateral glass prism */}
      <polygon
        points={scene.triPoints}
        fill={`url(#${uid}-glass)`}
        stroke="#bae6fd"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <text x="148" y="49" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="700">
        60°
      </text>

      {/* Surface normals (faint dashed) */}
      <line
        x1={scene.n1A[0]}
        y1={scene.n1A[1]}
        x2={scene.n1B[0]}
        y2={scene.n1B[1]}
        stroke="#94a3b8"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.7"
      />
      <line
        x1={scene.n2A[0]}
        y1={scene.n2A[1]}
        x2={scene.n2B[0]}
        y2={scene.n2B[1]}
        stroke="#94a3b8"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.7"
      />

      {/* Crisp white incident ray */}
      <line
        x1={scene.P0[0]}
        y1={scene.P0[1]}
        x2={scene.P1[0]}
        y2={scene.P1[1]}
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Exact double-refracted spectrum rays */}
      {scene.rays.map((ray) => (
        <g key={ray.color}>
          <line
            x1={scene.P1[0]}
            y1={scene.P1[1]}
            x2={ray.P2[0]}
            y2={ray.P2[1]}
            stroke={ray.color}
            strokeWidth="1.4"
            opacity="0.95"
          />
          <line
            x1={ray.P2[0]}
            y1={ray.P2[1]}
            x2={ray.P3[0]}
            y2={ray.P3[1]}
            stroke={ray.color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {ray.tag && (
            <text
              x={ray.P3[0] + 6}
              y={ray.P3[1] + 3}
              fill={ray.color}
              fontSize="9.5"
              fontWeight="800"
            >
              {ray.tag}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};

/* ==========================================================================
   5. What's New Card #3 — NCERT Ch 10: Water Heating & Phase-Change Curve
      5-segment exact piecewise-linear curve with L_f (0 °C) and L_v (100 °C)
   ========================================================================== */
export const HeatingPhaseCurveDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  // Exact vertex coordinates for 5 segments (with L_v plateau clearly longer than L_f)
  const x0 = 46;
  const x1 = 70;  // Ice -20°C -> 0°C
  const x2 = 124; // Melting plateau L_f at 0°C
  const x3 = 178; // Water 0°C -> 100°C
  const x4 = 266; // Boiling plateau L_v at 100°C
  const x5 = 298; // Steam > 100°C

  const yNeg20 = 148;
  const y0 = 126;
  const y100 = 58;
  const ySteam = 28;

  const polyline = `${x0},${yNeg20} ${x1},${y0} ${x2},${y0} ${x3},${y100} ${x4},${y100} ${x5},${ySteam}`;

  return (
    <svg
      viewBox="0 0 320 190"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Heating and phase change curve of water from minus 20 to above 100 degrees Celsius showing latent heat plateaus Lf and Lv"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="52%" stopColor="#431407" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`${uid}-curve`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="32%" stopColor="#38bdf8" />
          <stop offset="60%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
      </defs>

      <rect width="320" height="190" fill={`url(#${uid}-bg)`} />

      {/* Horizontal reference dashed lines for 0°C and 100°C */}
      <line x1="42" y1={y0} x2={x1} y2={y0} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
      <line x1="42" y1={y100} x2={x3} y2={y100} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />

      {/* Axes */}
      <line x1="42" y1="158" x2="306" y2="158" stroke="#cbd5e1" strokeWidth="1.4" opacity="0.78" />
      <line x1="42" y1="158" x2="42" y2="18" stroke="#cbd5e1" strokeWidth="1.4" opacity="0.78" />

      {/* Axis labels & ticks */}
      <text x="36" y="25" textAnchor="end" fill="#e2e8f0" fontSize="8.8" fontWeight="700">
        T (°C)
      </text>
      <text x="304" y="174" textAnchor="end" fill="#e2e8f0" fontSize="9.2" fontWeight="700">
        Heat Q →
      </text>
      <text x="37" y={y100 + 3} textAnchor="end" fill="#fde047" fontSize="8.5" fontWeight="700">
        100
      </text>
      <text x="37" y={y0 + 3} textAnchor="end" fill="#7dd3fc" fontSize="8.5" fontWeight="700">
        0
      </text>
      <text x="37" y={yNeg20 + 3} textAnchor="end" fill="#94a3b8" fontSize="8" fontWeight="600">
        −20
      </text>

      {/* 5-segment piecewise-linear heating curve */}
      <polyline
        points={polyline}
        fill="none"
        stroke={`url(#${uid}-curve)`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Glowing transition vertices */}
      {[
        { x: x1, y: y0, c: '#7dd3fc' },
        { x: x2, y: y0, c: '#38bdf8' },
        { x: x3, y: y100, c: '#fbbf24' },
        { x: x4, y: y100, c: '#f97316' },
      ].map((v) => (
        <g key={`${v.x}-${v.y}`}>
          <circle cx={v.x} cy={v.y} r="6.5" fill={v.c} opacity="0.28" />
          <circle cx={v.x} cy={v.y} r="3.2" fill="#ffffff" stroke={v.c} strokeWidth="1.8" />
        </g>
      ))}

      {/* Plateau & phase labels */}
      <text x={(x1 + x2) / 2} y={y0 - 9} textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="800">
        L<tspan dy="2.5" fontSize="7">f</tspan>
      </text>
      <text x={(x3 + x4) / 2} y={y100 - 9} textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="800">
        L<tspan dy="2.5" fontSize="7">v</tspan><tspan dy="-2.5"> (boiling)</tspan>
      </text>
      <text x="164" y="99" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="600">
        Water
      </text>
      <text x="292" y="24" textAnchor="end" fill="#fda4af" fontSize="8" fontWeight="700">
        Steam
      </text>
    </svg>
  );
};

/* ==========================================================================
   6. What's New Card #4 — Exact SHM Energy vs. Displacement Plot
      E = ½kA², KE(x) = ½k(A² - x²), PE(x) = ½kx², crossing at x = ±A/√2
   ========================================================================== */
export const SHMEnergyDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const plot = useMemo(() => {
    const W = 320;
    const H = 190;
    const padL = 42;
    const padR = 20;
    const padT = 30;
    const padB = 34;
    const xC = padL + (W - padL - padR) / 2;
    const yBase = H - padB;
    const maxH = H - padT - padB - 14;
    const halfSpan = (W - padL - padR) / 2 - 18;

    const sx = (u: number) => xC + u * halfSpan; // u ∈ [-1, 1]
    const sy = (e: number) => yBase - e * maxH;  // e ∈ [0, 1]

    const kePts: Array<[number, number]> = [];
    const pePts: Array<[number, number]> = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const u = -1 + (i / steps) * 2;
      kePts.push([sx(u), sy(1 - u * u)]);
      pePts.push([sx(u), sy(u * u)]);
    }
    const crossU = 1 / Math.SQRT2;
    return {
      W,
      H,
      padL,
      padR,
      padT,
      xC,
      yBase,
      eLineY: sy(1),
      xNegA: sx(-1),
      xPosA: sx(1),
      xNegCross: sx(-crossU),
      xPosCross: sx(crossU),
      yCross: sy(0.5),
      kePath: toPath(kePts),
      pePath: toPath(pePts),
    };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${plot.W} ${plot.H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Simple harmonic motion energy versus displacement graph showing KE, PE, total energy E, and intersections at plus or minus A over root 2"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="56%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>

      <rect width={plot.W} height={plot.H} fill={`url(#${uid}-bg)`} />

      {/* Axes */}
      <line x1={plot.padL} y1={plot.yBase} x2={plot.W - plot.padR} y2={plot.yBase} stroke="#cbd5e1" strokeWidth="1.4" opacity="0.72" />
      <line x1={plot.xC} y1={plot.yBase} x2={plot.xC} y2={plot.padT - 8} stroke="#cbd5e1" strokeWidth="1.2" opacity="0.65" />

      {/* Total energy dashed horizontal line */}
      <line
        x1={plot.xNegA}
        y1={plot.eLineY}
        x2={plot.xPosA}
        y2={plot.eLineY}
        stroke="#e2e8f0"
        strokeWidth="1.6"
        strokeDasharray="5 4"
        opacity="0.88"
      />
      <text x={plot.xC + 6} y={plot.eLineY - 6} fill="#f1f5f9" fontSize="9" fontWeight="800">
        E = ½kA²
      </text>

      {/* KE (inverted parabola, cyan) & PE (upright parabola, amber) */}
      <path d={plot.kePath} fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
      <path d={plot.pePath} fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />

      {/* Exact intersections at x = ±A/√2, E = E/2 */}
      {[plot.xNegCross, plot.xPosCross].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={plot.yCross} r="7" fill="#ffffff" opacity="0.22" />
          <circle cx={cx} cy={plot.yCross} r="3.4" fill="#ffffff" stroke="#5eead4" strokeWidth="1.8" />
        </g>
      ))}

      {/* Labels */}
      <text x={plot.xNegA} y={plot.yBase + 15} textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
        −A
      </text>
      <text x={plot.xC} y={plot.yBase + 15} textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
        0
      </text>
      <text x={plot.xPosA} y={plot.yBase + 15} textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
        +A
      </text>
      <text x={plot.xPosCross + 10} y={plot.yCross + 3} fill="#a7f3d0" fontSize="8" fontWeight="700">
        E/2
      </text>
      <text x={plot.xPosA - 2} y={plot.eLineY + 26} textAnchor="end" fill="#fde047" fontSize="8.8" fontWeight="800">
        PE
      </text>
      <text x={plot.xC - 26} y={plot.eLineY + 20} textAnchor="end" fill="#67e8f9" fontSize="8.8" fontWeight="800">
        KE
      </text>
      <text x={plot.padL} y={plot.padT - 8} fill="#e2e8f0" fontSize="9" fontWeight="700">
        E ↑
      </text>
    </svg>
  );
};

/* ==========================================================================
   7. What's New Card #5 — Exact Electric Dipole Field (RK4 Integrated)
      True two-charge Coulomb field lines + arrowheads + dashed equipotentials
   ========================================================================== */
export const ElectricDipoleDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const dipole = useMemo(() => {
    const W = 320;
    const H = 190;
    const cx = W / 2;
    const cy = H / 2;
    const a = 48; // half-separation (charges at -a and +a)
    const scale = 1;

    const field = (x: number, y: number): [number, number] => {
      const dx1 = x + a;
      const dx2 = x - a;
      const r1Sq = dx1 * dx1 + y * y + 0.001;
      const r2Sq = dx2 * dx2 + y * y + 0.001;
      const r1Cube = r1Sq * Math.sqrt(r1Sq);
      const r2Cube = r2Sq * Math.sqrt(r2Sq);
      const ex = dx1 / r1Cube - dx2 / r2Cube;
      const ey = y / r1Cube - y / r2Cube;
      const mag = Math.hypot(ex, ey) || 1;
      return [ex / mag, ey / mag];
    };

    const launchAngles = [28, 56, 86, 118].flatMap((deg) => [deg, -deg]);
    const lines = launchAngles.map((deg) => {
      const rad = (deg * Math.PI) / 180;
      let x = -a + Math.cos(rad) * 11;
      let y = Math.sin(rad) * 11;
      const pts: Array<[number, number]> = [[cx + x * scale, cy + y * scale]];
      const hStep = 3.2;
      for (let i = 0; i < 160; i++) {
        const [k1x, k1y] = field(x, y);
        const [k2x, k2y] = field(x + 0.5 * hStep * k1x, y + 0.5 * hStep * k1y);
        x += hStep * k2x;
        y += hStep * k2y;
        if (Math.hypot(x - a, y) < 11) {
          pts.push([cx + a, cy]);
          break;
        }
        if (Math.abs(x) > 158 || Math.abs(y) > 92) break;
        pts.push([cx + x * scale, cy + y * scale]);
      }
      // Midpoint tangent for crisp directional arrowhead
      const midIdx = Math.floor(pts.length * 0.5);
      const pPrev = pts[Math.max(0, midIdx - 1)];
      const pNext = pts[Math.min(pts.length - 1, midIdx + 1)];
      const ang = (Math.atan2(pNext[1] - pPrev[1], pNext[0] - pPrev[0]) * 180) / Math.PI;
      return {
        deg,
        path: toPath(pts),
        arrowX: pts[midIdx][0],
        arrowY: pts[midIdx][1],
        arrowAng: ang,
      };
    });

    return { W, H, cx, cy, a, lines };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${dipole.W} ${dipole.H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Exact electric dipole field lines leaving positive charge and terminating on negative charge with dashed equipotential contours"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="55%" stopColor="#2e1065" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      <rect width={dipole.W} height={dipole.H} fill={`url(#${uid}-bg)`} />

      {/* Dashed subtle equipotential contours around charges */}
      <g fill="none" stroke="#c4b5fd" strokeWidth="1" strokeDasharray="3 4" opacity="0.38">
        <line x1={dipole.cx} y1="14" x2={dipole.cx} y2="176" />
        <ellipse cx={dipole.cx - dipole.a - 7} cy={dipole.cy} rx="26" ry="24" />
        <ellipse cx={dipole.cx + dipole.a + 7} cy={dipole.cy} rx="26" ry="24" />
      </g>

      {/* Straight central dipole axis field line */}
      <line
        x1={dipole.cx - dipole.a + 11}
        y1={dipole.cy}
        x2={dipole.cx + dipole.a - 11}
        y2={dipole.cy}
        stroke="#bae6fd"
        strokeWidth="1.6"
        opacity="0.88"
      />
      <polygon
        points={`${dipole.cx + 4},${dipole.cy} ${dipole.cx - 3},${dipole.cy - 3.5} ${dipole.cx - 3},${dipole.cy + 3.5}`}
        fill="#e0f2fe"
      />

      {/* Exact RK4 dipole field lines + tangent arrowheads */}
      {dipole.lines.map((ln) => (
        <g key={ln.deg}>
          <path d={ln.path} fill="none" stroke="#7dd3fc" strokeWidth="1.35" opacity="0.8" />
          <g transform={`translate(${ln.arrowX.toFixed(1)},${ln.arrowY.toFixed(1)}) rotate(${ln.arrowAng.toFixed(1)})`}>
            <polygon points="3.6,0 -2.6,-2.5 -2.6,2.5" fill="#e0f2fe" opacity="0.92" />
          </g>
        </g>
      ))}

      {/* Point charges +q (coral) and -q (cyan) */}
      <circle cx={dipole.cx - dipole.a} cy={dipole.cy} r="13" fill="#f43f5e" stroke="#fecdd3" strokeWidth="1.4" />
      <text x={dipole.cx - dipole.a} y={dipole.cy + 3.8} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
        +q
      </text>
      <circle cx={dipole.cx + dipole.a} cy={dipole.cy} r="13" fill="#22d3ee" stroke="#cffafe" strokeWidth="1.4" />
      <text x={dipole.cx + dipole.a} y={dipole.cy + 3.8} textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
        −q
      </text>
    </svg>
  );
};

/* ==========================================================================
   8. Explore Subjects Portal Card Artworks (Real Scientific Diagrams!)
   ========================================================================== */

/** Physics: Exact thin convex lens ray diagram (object beyond 2F → real inverted image between F' and 2F') */
export const PhysicsPortalDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const f = 54;
  const O = 210;
  const axisY = 74;
  const objX = O - 2.55 * f; // beyond 2F (u = -2.55 f)
  const imgX = O + (1 / (1 / f + 1 / (objX - O))); // exact thin-lens formula!
  const objH = 34;
  const imgH = objH * ((imgX - O) / (objX - O)); // negative -> inverted!

  return (
    <svg viewBox="0 0 400 185" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="55%" stopColor="#0e4f68" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
      <rect width="400" height="185" fill={`url(#${uid}-bg)`} />

      {/* Optical principal axis */}
      <line x1="20" y1={axisY} x2="380" y2={axisY} stroke="#bae6fd" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.55" />

      {/* 2F, F, O, F', 2F' ticks */}
      {[
        { x: O - 2 * f, lbl: '2F' },
        { x: O - f, lbl: 'F' },
        { x: O, lbl: 'O' },
        { x: O + f, lbl: "F'" },
        { x: O + 2 * f, lbl: "2F'" },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={axisY} r="2.2" fill="#e0f2fe" opacity="0.7" />
          <text x={pt.x} y={axisY + 13} textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="700" opacity="0.75">
            {pt.lbl}
          </text>
        </g>
      ))}

      {/* Convex lens */}
      <path d={`M ${O} 20 Q ${O + 16} ${axisY} ${O} 128 Q ${O - 16} ${axisY} ${O} 20 Z`} fill="#38bdf8" fillOpacity="0.22" stroke="#a5f3fc" strokeWidth="1.8" />

      {/* Upright object arrow beyond 2F */}
      <line x1={objX} y1={axisY} x2={objX} y2={axisY - objH} stroke="#fde047" strokeWidth="2.4" />
      <polygon points={`${objX},${axisY - objH - 4} ${objX - 4},${axisY - objH + 3} ${objX + 4},${axisY - objH + 3}`} fill="#fde047" />

      {/* Exact Ray 1: parallel → bends through F' to image tip */}
      <polyline
        points={`${objX},${axisY - objH} ${O},${axisY - objH} ${imgX.toFixed(1)},${(axisY - imgH).toFixed(1)}`}
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.8"
      />
      {/* Exact Ray 2: straight through optical center O to image tip */}
      <line
        x1={objX}
        y1={axisY - objH}
        x2={imgX}
        y2={axisY - imgH}
        stroke="#5eead4"
        strokeWidth="1.8"
      />

      {/* Real inverted image */}
      <line x1={imgX} y1={axisY} x2={imgX} y2={axisY - imgH} stroke="#fb923c" strokeWidth="2.4" />
      <polygon
        points={`${imgX.toFixed(1)},${(axisY - imgH + 4).toFixed(1)} ${(imgX - 3.6).toFixed(1)},${(axisY - imgH - 2).toFixed(1)} ${(imgX + 3.6).toFixed(1)},${(axisY - imgH - 2).toFixed(1)}`}
        fill="#fb923c"
      />
    </svg>
  );
};

/** Chemistry: Exact 3d_z² orbital polar curve r(θ) ∝ |3cos²θ − 1| (axial lobes + torus) */
export const ChemistryPortalDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const paths = useMemo(() => {
    const cx = 278;
    const cy = 70;
    const S = 28;
    const nodeTheta = Math.acos(1 / Math.sqrt(3)); // exact nodal cone 54.74°
    const sampleLobe = (tStart: number, tEnd: number) => {
      const pts: Array<[number, number]> = [[cx, cy]];
      const steps = 60;
      for (let i = 0; i <= steps; i++) {
        const th = tStart + (i / steps) * (tEnd - tStart);
        const r = Math.max(0, 3 * Math.cos(th) * Math.cos(th) - 1) * S;
        pts.push([cx + r * Math.sin(th), cy - r * Math.cos(th)]);
      }
      pts.push([cx, cy]);
      return `${toPath(pts)} Z`;
    };
    return {
      cx,
      cy,
      lobeTopPath: sampleLobe(-nodeTheta, nodeTheta),
      lobeBotPath: sampleLobe(Math.PI - nodeTheta, Math.PI + nodeTheta),
    };
  }, []);

  return (
    <svg viewBox="0 0 400 185" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="56%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
      <rect width="400" height="185" fill={`url(#${uid}-bg)`} />

      {/* z-axis & equatorial nodal plane */}
      <line x1={paths.cx} y1="8" x2={paths.cx} y2="132" stroke="#a7f3d0" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <ellipse cx={paths.cx} cy={paths.cy} rx="34" ry="11" fill="#fbbf24" fillOpacity="0.34" stroke="#fde68a" strokeWidth="1.6" />
      <path d={paths.lobeTopPath} fill="#34d399" fillOpacity="0.44" stroke="#a7f3d0" strokeWidth="1.7" />
      <path d={paths.lobeBotPath} fill="#34d399" fillOpacity="0.44" stroke="#a7f3d0" strokeWidth="1.7" />
      <circle cx={paths.cx} cy={paths.cy} r="3.2" fill="#ffffff" />
      <text x={paths.cx + 8} y="19" fill="#d1fae5" fontSize="9.5" fontWeight="700" opacity="0.9">
        3d<tspan dy="2.5" fontSize="7">z²</tspan>
      </text>
    </svg>
  );
};

/** Mathematics: Exact y = sin(x) with shaded definite integral ∫[a,b] f(x)dx & tangent slope */
export const MathematicsPortalDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const math = useMemo(() => {
    const xStart = 120;
    const xEnd = 374;
    const axisY = 82;
    const amp = 44;
    const xMin = -0.6;
    const xMax = 1.65 * Math.PI;
    const sx = (x: number) => xStart + ((x - xMin) / (xMax - xMin)) * (xEnd - xStart);
    const sy = (y: number) => axisY - y * amp;

    const curvePts: Array<[number, number]> = [];
    for (let i = 0; i <= 90; i++) {
      const x = xMin + (i / 90) * (xMax - xMin);
      curvePts.push([sx(x), sy(Math.sin(x))]);
    }

    const a = 0.35;
    const b = 2.65;
    const areaPts: Array<[number, number]> = [[sx(a), axisY]];
    for (let i = 0; i <= 40; i++) {
      const x = a + (i / 40) * (b - a);
      areaPts.push([sx(x), sy(Math.sin(x))]);
    }
    areaPts.push([sx(b), axisY]);

    // Exact tangent line at x0 = 0.65 (slope = cos(0.65))
    const x0 = 0.65;
    const y0 = Math.sin(x0);
    const slope = Math.cos(x0);
    const tA = x0 - 0.85;
    const tB = x0 + 0.85;

    return {
      axisY,
      xZero: sx(0),
      curvePath: toPath(curvePts),
      areaPath: `${toPath(areaPts)} Z`,
      tanX1: sx(tA),
      tanY1: sy(y0 + slope * (tA - x0)),
      tanX2: sx(tB),
      tanY2: sy(y0 + slope * (tB - x0)),
      dotX: sx(x0),
      dotY: sy(y0),
    };
  }, []);

  return (
    <svg viewBox="0 0 400 185" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="52%" stopColor="#3730a3" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <rect width="400" height="185" fill={`url(#${uid}-bg)`} />

      {/* Cartesian axes */}
      <line x1="115" y1={math.axisY} x2="380" y2={math.axisY} stroke="#cbd5e1" strokeWidth="1.2" opacity="0.55" />
      <line x1={math.xZero} y1="16" x2={math.xZero} y2="132" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.55" />

      {/* Shaded definite integral ∫[a,b] sin(x) dx */}
      <path d={math.areaPath} fill="#a78bfa" fillOpacity="0.32" />

      {/* Exact y = sin(x) curve */}
      <path d={math.curvePath} fill="none" stroke="#e9d5ff" strokeWidth="2.4" strokeLinecap="round" />

      {/* Exact tangent slope line */}
      <line
        x1={math.tanX1}
        y1={math.tanY1}
        x2={math.tanX2}
        y2={math.tanY2}
        stroke="#fde047"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <circle cx={math.dotX} cy={math.dotY} r="3.8" fill="#fef08a" />
    </svg>
  );
};

/** Economics: Exact linear Supply (S) & Demand (D) intersecting at Equilibrium (Q*, P*) with CS & PS shading */
export const EconomicsPortalDiagram: React.FC = () => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const x0 = 186;
  const xEnd = 368;
  const yBase = 114;
  const yTop = 18;
  const qStarX = 277;
  const pStarY = 66;

  return (
    <svg viewBox="0 0 400 185" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="52%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#0f4c5c" />
        </linearGradient>
      </defs>
      <rect width="400" height="185" fill={`url(#${uid}-bg)`} />

      {/* Soft Consumer Surplus (above P*, below D) and Producer Surplus (below P*, above S) */}
      <polygon points={`${x0},${yTop + 6} ${qStarX},${pStarY} ${x0},${pStarY}`} fill="#5eead4" fillOpacity="0.24" />
      <polygon points={`${x0},${pStarY} ${qStarX},${pStarY} ${x0},${yBase - 6}`} fill="#fdba74" fillOpacity="0.24" />

      {/* Axes */}
      <line x1={x0} y1={yBase} x2={xEnd} y2={yBase} stroke="#fed7aa" strokeWidth="1.2" opacity="0.65" />
      <line x1={x0} y1={yBase} x2={x0} y2={yTop} stroke="#fed7aa" strokeWidth="1.2" opacity="0.65" />

      {/* Dashed equilibrium projections */}
      <line x1={x0} y1={pStarY} x2={qStarX} y2={pStarY} stroke="#fef3c7" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.75" />
      <line x1={qStarX} y1={pStarY} x2={qStarX} y2={yBase} stroke="#fef3c7" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.75" />

      {/* Demand (D) and Supply (S) curves intersecting strictly at (Q*, P*) */}
      <line x1={x0} y1={yTop + 6} x2={xEnd - 12} y2={yBase - 6} stroke="#5eead4" strokeWidth="2.4" strokeLinecap="round" />
      <line x1={x0} y1={yBase - 6} x2={xEnd - 12} y2={yTop + 6} stroke="#fdba74" strokeWidth="2.4" strokeLinecap="round" />

      <circle cx={qStarX} cy={pStarY} r="4.5" fill="#fef08a" />
      <text x={xEnd - 8} y={yTop + 10} fill="#fdba74" fontSize="9.5" fontWeight="800">
        S
      </text>
      <text x={xEnd - 8} y={yBase - 2} fill="#5eead4" fontSize="9.5" fontWeight="800">
        D
      </text>
    </svg>
  );
};
