import React, { useEffect, useMemo, useRef, useState } from 'react';

type SolidsTab = 'tensile' | 'moduli';
type ModuliSubMode = 'wires' | 'bulk';
type MaterialKey = 'steel' | 'copper' | 'castiron' | 'rubber';
type CompareMetalKey = 'copper' | 'aluminium' | 'rubber';
type BulkFocusKey = 'water' | 'glass' | 'steel';

interface MaterialCurveConfig {
  key: MaterialKey;
  label: string;
  shortName: string;
  category: string;
  yGPa: number;
  yLabel: string;
  poisson: number;
  maxStrainPct: number; // physical strain at fracture E (%)
  axisMaxMPa: number;
  xSpan: number; // fraction of normalized plot width used before fracture
  pA: number; // proportional limit
  pB: number; // elastic limit / yield point
  pC: number; // lower yield / start of strain hardening
  pD: number; // ultimate tensile strength (UTS)
  sigA: number; // MPa
  sigB: number;
  sigC: number;
  sigD: number;
  sigE: number; // fracture stress
  color: string;
  accentGlow: string;
  brittle: boolean;
  elastomer: boolean;
  summaryNote: string;
}

const MATERIALS: Record<MaterialKey, MaterialCurveConfig> = {
  steel: {
    key: 'steel',
    label: 'Mild Steel (Ductile)',
    shortName: 'Mild Steel',
    category: 'Ductile Metal',
    yGPa: 200,
    yLabel: '200 GPa',
    poisson: 0.30,
    maxStrainPct: 22.0,
    axisMaxMPa: 480,
    xSpan: 0.96,
    pA: 0.16,
    pB: 0.21,
    pC: 0.29,
    pD: 0.72,
    sigA: 215,
    sigB: 250,
    sigC: 238,
    sigD: 420,
    sigE: 350,
    color: '#22d3ee',
    accentGlow: 'rgba(34,211,238,0.45)',
    brittle: false,
    elastomer: false,
    summaryNote: 'Long plastic plateau C–D and clear necking D–E before cup-and-cone fracture.',
  },
  copper: {
    key: 'copper',
    label: 'Copper (High Ductility)',
    shortName: 'Copper',
    category: 'Very Ductile Metal',
    yGPa: 110,
    yLabel: '110 GPa',
    poisson: 0.34,
    maxStrainPct: 38.0,
    axisMaxMPa: 320,
    xSpan: 1.0,
    pA: 0.12,
    pB: 0.17,
    pC: 0.23,
    pD: 0.68,
    sigA: 110,
    sigB: 138,
    sigC: 152,
    sigD: 265,
    sigE: 185,
    color: '#f59e0b',
    accentGlow: 'rgba(245,158,11,0.45)',
    brittle: false,
    elastomer: false,
    summaryNote: 'Wider plastic flow than steel; undergoes heavy necking beyond UTS point D.',
  },
  castiron: {
    key: 'castiron',
    label: 'Cast Iron / Glass (Brittle)',
    shortName: 'Cast Iron',
    category: 'Brittle Solid',
    yGPa: 100,
    yLabel: '100 GPa',
    poisson: 0.25,
    maxStrainPct: 0.50,
    axisMaxMPa: 340,
    xSpan: 0.28,
    pA: 0.72,
    pB: 0.88,
    pC: 0.92,
    pD: 0.98,
    sigA: 210,
    sigB: 248,
    sigC: 255,
    sigD: 265,
    sigE: 264,
    color: '#fb7185',
    accentGlow: 'rgba(251,113,133,0.45)',
    brittle: true,
    elastomer: false,
    summaryNote: 'Practically zero plastic region: UTS (D) & fracture (E) lie right next to B.',
  },
  rubber: {
    key: 'rubber',
    label: 'Vulcanised Rubber (Elastomer)',
    shortName: 'Rubber',
    category: 'Elastomer',
    yGPa: 0.004,
    yLabel: '~0.004 GPa (Nonlinear)',
    poisson: 0.49,
    maxStrainPct: 600.0,
    axisMaxMPa: 32,
    xSpan: 1.0,
    pA: 0.08,
    pB: 0.97,
    pC: 0.97,
    pD: 0.99,
    sigA: 0.9,
    sigB: 26.5,
    sigC: 26.5,
    sigD: 28.0,
    sigE: 28.0,
    color: '#a78bfa',
    accentGlow: 'rgba(167,139,250,0.45)',
    brittle: false,
    elastomer: true,
    summaryNote: 'Violates Hooke’s law across 100s % strain; polymer coils unwind yet snap back cleanly.',
  },
};

const COMPARE_METALS: Record<CompareMetalKey, { label: string; yGPa: number; color: string }> = {
  copper: { label: 'Copper (110 GPa)', yGPa: 110, color: '#f59e0b' },
  aluminium: { label: 'Aluminium (70 GPa)', yGPa: 70, color: '#38bdf8' },
  rubber: { label: 'Hard Rubber (0.05 GPa)', yGPa: 0.05, color: '#a78bfa' },
};

const BULK_SPECIMENS: Record<BulkFocusKey, { name: string; bulkGPa: number; rho: number; color: string }> = {
  water: { name: 'Water', bulkGPa: 2.2, rho: 1000, color: '#38bdf8' },
  glass: { name: 'Crown Glass', bulkGPa: 37.0, rho: 2500, color: '#a78bfa' },
  steel: { name: 'Steel Sphere', bulkGPa: 160.0, rho: 7850, color: '#34d399' },
};

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Evaluates stress in MPa at normalized progress p in [0, 1] along the engineering curve. */
function evalMaterialStress(mat: MaterialCurveConfig, pRaw: number): number {
  const p = Math.max(0, Math.min(1, pRaw));
  if (p === 0) return 0;

  if (mat.elastomer) {
    // Classic elastomer J/S-shaped curve: soft initial uncoiling, then steep polymer chain alignment lockup
    const lin = 2.6 * p;
    const lock = 25.4 * Math.pow(p, 2.75);
    return Math.min(mat.sigE, lin + lock);
  }

  if (p <= mat.pA) {
    // Strictly linear Hooke's region O -> A
    return (p / mat.pA) * mat.sigA;
  }
  if (p <= mat.pB) {
    // Soft knee A -> B (elastic limit)
    const t = (p - mat.pA) / (mat.pB - mat.pA);
    const s = t - 0.25 * t * (1 - t); // gently concave
    return mat.sigA + (mat.sigB - mat.sigA) * Math.min(1, s * 1.0);
  }
  if (p <= mat.pC) {
    // Yield transition B -> C
    const t = smoothstep(mat.pB, mat.pC, p);
    return mat.sigB + (mat.sigC - mat.sigB) * t;
  }
  if (p <= mat.pD) {
    // Strain hardening C -> D (concave parabola peaking smoothly at UTS D)
    const t = (p - mat.pC) / (mat.pD - mat.pC);
    const arch = 1 - Math.pow(1 - t, 2.15);
    return mat.sigC + (mat.sigD - mat.sigC) * arch;
  }
  // Necking droop D -> E (flat/steep downward parabola to fracture E)
  const t = (p - mat.pD) / (1 - mat.pD);
  return mat.sigD + (mat.sigE - mat.sigD) * (t * t);
}

function getRegimeMeta(
  mat: MaterialCurveConfig,
  p: number,
  unloadedState: 'none' | 'elastic_ok' | 'plastic_set',
): { label: string; colorClass: string; strokeHex: string } {
  if (unloadedState === 'elastic_ok') {
    return {
      label: '100% ELASTIC RECOVERY ✓',
      colorClass: 'text-emerald-300',
      strokeHex: '#34d399',
    };
  }
  if (unloadedState === 'plastic_set') {
    return {
      label: "PERMANENT SET OO'",
      colorClass: 'text-amber-300',
      strokeHex: '#fbbf24',
    };
  }
  if (p >= 0.995) {
    return {
      label: 'FRACTURED AT E',
      colorClass: 'text-rose-400',
      strokeHex: '#fb7185',
    };
  }
  if (mat.elastomer) {
    return {
      label: 'HYPERELASTIC (NON-HOOKEAN)',
      colorClass: 'text-violet-300',
      strokeHex: '#a78bfa',
    };
  }
  if (p <= 0.005) {
    return {
      label: 'UNLOADED (AT REST O)',
      colorClass: 'text-slate-300',
      strokeHex: '#94a3b8',
    };
  }
  if (p <= mat.pA) {
    return {
      label: "HOOKE'S REGION (O–A)",
      colorClass: 'text-cyan-300',
      strokeHex: '#22d3ee',
    };
  }
  if (p <= mat.pB) {
    return {
      label: 'ELASTIC LIMIT (A–B)',
      colorClass: 'text-emerald-300',
      strokeHex: '#34d399',
    };
  }
  if (p <= mat.pD) {
    return {
      label: 'PLASTIC YIELDING (B–D)',
      colorClass: 'text-amber-300',
      strokeHex: '#f59e0b',
    };
  }
  return {
    label: 'NECKING ZONE (D–E)',
    colorClass: 'text-rose-300',
    strokeHex: '#fb7185',
  };
}

export const Class11SolidsSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SolidsTab>('tensile');

  // === TAB 1 STATE ===
  const [matKey, setMatKey] = useState<MaterialKey>('steel');
  const [progress, setProgress] = useState<number>(0.14); // 0 .. 1 along material test
  const [isAutoPulling, setIsAutoPulling] = useState<boolean>(false);
  const [showEnergyArea, setShowEnergyArea] = useState<boolean>(true);
  const [unloadMode, setUnloadMode] = useState<'none' | 'elastic_ok' | 'plastic_set'>('none');
  const [peakProgress, setPeakProgress] = useState<number>(0.14);

  const tensileWrapRef = useRef<HTMLDivElement | null>(null);
  const tensileCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const mat = MATERIALS[matKey];

  // === TAB 2 STATE ===
  const [subMode, setSubMode] = useState<ModuliSubMode>('wires');
  const [compareKey, setCompareKey] = useState<CompareMetalKey>('rubber');
  const [loadKg, setLoadKg] = useState<number>(50);
  const [wireRadiusMm, setWireRadiusMm] = useState<number>(1.0);

  const [depthM, setDepthM] = useState<number>(10994);
  const [bulkFocus, setBulkFocus] = useState<BulkFocusKey>('water');
  const [magnifyBulk, setMagnifyBulk] = useState<boolean>(true);

  const moduliWrapRef = useRef<HTMLDivElement | null>(null);
  const moduliCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Refs for RAF animation without tearing down canvas loop
  const animStateRef = useRef({
    progress,
    isAutoPulling,
    matKey,
  });
  animStateRef.current = { progress, isAutoPulling, matKey };

  // Handle switching material cleanly
  const handleSelectMaterial = (nextKey: MaterialKey) => {
    setIsAutoPulling(false);
    setMatKey(nextKey);
    setUnloadMode('none');
    const nextStart = nextKey === 'castiron' ? 0.55 : nextKey === 'rubber' ? 0.45 : 0.14;
    setProgress(nextStart);
    setPeakProgress(nextStart);
  };

  // Smooth Auto-Pull to Fracture RAF loop
  useEffect(() => {
    if (activeTab !== 'tensile' || !isAutoPulling) return;

    if (prefersReducedMotion) {
      setProgress(1.0);
      setPeakProgress(1.0);
      setUnloadMode('none');
      setIsAutoPulling(false);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let localP = animStateRef.current.progress;

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const curMat = MATERIALS[animStateRef.current.matKey];
      const rate = curMat.brittle ? 0.28 : 0.18; // complete pull in ~3.5-5.5 s
      localP = Math.min(1.0, localP + dt * rate);
      setProgress(localP);
      setPeakProgress(localP);
      if (localP >= 1.0) {
        setIsAutoPulling(false);
        return;
      }
      if (animStateRef.current.isAutoPulling) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, isAutoPulling, prefersReducedMotion]);

  // Trigger Auto-Pull cleanly
  const handleAutoPull = () => {
    if (isAutoPulling) {
      setIsAutoPulling(false);
      return;
    }
    setUnloadMode('none');
    if (progress >= 0.99) {
      setProgress(0.0);
      setPeakProgress(0.0);
    }
    setIsAutoPulling(true);
  };

  // Check Recovery / Unload Specimen
  const handleUnload = () => {
    setIsAutoPulling(false);
    if (progress >= 0.995) {
      // Already snapped cleanly
      return;
    }
    if (progress <= 0.005) {
      setUnloadMode('none');
      return;
    }
    if (mat.elastomer || progress <= mat.pB) {
      // 100% elastic recovery back to original length O
      setPeakProgress(progress);
      setProgress(0);
      setUnloadMode('elastic_ok');
    } else {
      // Unloading from Plastic region -> Permanent Set OO' parallel to Hookean line OA
      const peakStress = evalMaterialStress(mat, progress);
      const xPeak = progress * mat.xSpan;
      const mPlot = (mat.sigA / mat.axisMaxMPa) / (mat.pA * mat.xSpan);
      const yPeak = peakStress / mat.axisMaxMPa;
      const xPerm = Math.max(0, xPeak - yPeak / mPlot);
      const pPerm = xPerm / mat.xSpan;

      setPeakProgress(progress);
      setProgress(pPerm);
      setUnloadMode('plastic_set');
    }
  };

  const handleResetTensile = () => {
    setIsAutoPulling(false);
    setUnloadMode('none');
    setProgress(0);
    setPeakProgress(0);
  };

  // Derived Telemetry for Tab 1
  const currentStressMPa = unloadMode !== 'none' ? 0 : evalMaterialStress(mat, progress);
  const currentStrainPct = progress * mat.maxStrainPct;
  const currentStrainAbs = currentStrainPct / 100;
  const elasticRecoveryTriangleMJm3 = (() => {
    if (unloadMode === 'elastic_ok') return 0;
    if (mat.elastomer) {
      // approximate numerical integral up to progress for elastomer
      const steps = 20;
      let area = 0;
      for (let i = 0; i < steps; i++) {
        const f1 = evalMaterialStress(mat, (progress * i) / steps);
        const f2 = evalMaterialStress(mat, (progress * (i + 1)) / steps);
        area += 0.5 * (f1 + f2) * (currentStrainAbs / steps);
      }
      return area;
    }
    // Recoverable elastic strain amplitude = sigma / Y_effective_plot or true Hooke's 0.5 * sigma * eps_elastic
    if (unloadMode === 'plastic_set') return 0;
    const epsElasticPlot = progress <= mat.pB ? currentStrainAbs : currentStressMPa / (mat.yGPa * 1000);
    return 0.5 * currentStressMPa * epsElasticPlot;
  })();

  const regimeMeta = getRegimeMeta(mat, progress, unloadMode);

  // =========================================================================
  // CANVAS DRAW: TAB 1 (TENSILE TEST RIG + LIVE STRESS-STRAIN CURVE)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'tensile') return;
    const wrap = tensileWrapRef.current;
    const canvas = tensileCanvasRef.current;
    if (!wrap || !canvas) return;

    const drawTensile = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.floor(rect.width));
      const isCompact = cssW < 560;
      const cssH = isCompact ? 560 : 390;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      const rigRect = isCompact
        ? { x: 8, y: 8, w: cssW - 16, h: 255 }
        : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.38), h: cssH - 24 };

      const graphRect = isCompact
        ? { x: 8, y: 273, w: cssW - 16, h: 279 }
        : { x: rigRect.x + rigRect.w + 14, y: 12, w: cssW - 38 - rigRect.w, h: cssH - 24 };

      // === LEFT PANEL: TENSILE RIG & DOG-BONE SPECIMEN ===
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(rigRect.x, rigRect.y, rigRect.w, rigRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = isCompact ? '700 9px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'TENSILE TESTER' : 'UNIVERSAL TENSILE TESTER', rigRect.x + 12, rigRect.y + 18);

      ctx.fillStyle = regimeMeta.strokeHex;
      ctx.font = isCompact ? '700 8.5px "JetBrains Mono", monospace' : '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(mat.shortName.toUpperCase(), rigRect.x + rigRect.w - 12, rigRect.y + 18);

      // Rig frame pillars
      const cx = rigRect.x + rigRect.w * 0.5;
      const topJawY = rigRect.y + 38;
      const baseL0 = isCompact ? 105 : 170;
      // Exaggerate visual stretch so elastic & ductile changes look vivid without escaping rig box
      const visualStretchMax = isCompact ? 54 : 92;
      const stretchPx =
        progress *
        visualStretchMax *
        (mat.brittle ? 0.16 : mat.elastomer ? 1.0 : 0.72);
      const fractured = progress >= 0.995 && unloadMode === 'none';

      // Structural twin steel guide columns
      const colOffset = Math.min(64, rigRect.w * 0.34);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx + side * colOffset, rigRect.y + 30);
        ctx.lineTo(cx + side * colOffset, rigRect.y + rigRect.h - 22);
        ctx.stroke();
      }

      // Upper fixed crosshead
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(cx - 26, topJawY, 52, 18, 4);
      ctx.fill();
      ctx.stroke();

      // Specimen geometry
      const specTop = topJawY + 18;
      const specLen = baseL0 + stretchPx;
      const specBot = specTop + specLen;
      const baseHalfW = 14;
      // Poisson lateral thinning across bulk
      const poissonThin = Math.min(0.28, progress * mat.poisson * (mat.elastomer ? 0.42 : 0.25));
      // Localized necking between D and E for ductile metals
      const neckIntensity =
        !mat.brittle && !mat.elastomer && progress > mat.pD
          ? smoothstep(mat.pD, 1.0, progress) * 0.52
          : 0;

      const drawHalfWidthAt = (u: number): number => {
        // u in [0, 1] down specimen gauge
        const flare = u < 0.12 ? (1 - u / 0.12) * 5 : u > 0.88 ? ((u - 0.88) / 0.12) * 5 : 0;
        const neckGauss = Math.exp(-Math.pow((u - 0.52) / 0.16, 2));
        return Math.max(3.5, baseHalfW * (1 - poissonThin) * (1 - neckIntensity * neckGauss) + flare);
      };

      // Original length marker lines L_0 (dashed cyan ticks on right side)
      ctx.strokeStyle = 'rgba(148,163,184,0.4)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx + 22, specTop);
      ctx.lineTo(cx + 42, specTop);
      ctx.moveTo(cx + 22, specTop + baseL0);
      ctx.lineTo(cx + 42, specTop + baseL0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#64748b';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('L₀', cx + 44, specTop + baseL0 * 0.5 + 3);

      // Draw specimen body (split neatly at u = 0.52 if fractured!)
      const specGrad = ctx.createLinearGradient(cx - baseHalfW, 0, cx + baseHalfW, 0);
      if (mat.key === 'steel') {
        specGrad.addColorStop(0, '#475569');
        specGrad.addColorStop(0.35, '#cbd5e1');
        specGrad.addColorStop(0.65, '#94a3b8');
        specGrad.addColorStop(1, '#334155');
      } else if (mat.key === 'copper') {
        specGrad.addColorStop(0, '#78350f');
        specGrad.addColorStop(0.35, '#fbbf24');
        specGrad.addColorStop(0.65, '#d97706');
        specGrad.addColorStop(1, '#451a03');
      } else if (mat.key === 'castiron') {
        specGrad.addColorStop(0, '#1e293b');
        specGrad.addColorStop(0.4, '#64748b');
        specGrad.addColorStop(1, '#0f172a');
      } else {
        specGrad.addColorStop(0, '#4c1d95');
        specGrad.addColorStop(0.35, '#a78bfa');
        specGrad.addColorStop(1, '#2e1065');
      }

      const drawSegment = (uStart: number, uEnd: number, yShift: number) => {
        const segSteps = 18;
        ctx.beginPath();
        for (let i = 0; i <= segSteps; i++) {
          const u = uStart + ((uEnd - uStart) * i) / segSteps;
          const y = specTop + u * specLen + yShift;
          const w = drawHalfWidthAt(u);
          if (i === 0) ctx.moveTo(cx - w, y);
          else ctx.lineTo(cx - w, y);
        }
        for (let i = segSteps; i >= 0; i--) {
          const u = uStart + ((uEnd - uStart) * i) / segSteps;
          const y = specTop + u * specLen + yShift;
          const w = drawHalfWidthAt(u);
          ctx.lineTo(cx + w, y);
        }
        ctx.closePath();
        ctx.fillStyle = specGrad;
        ctx.fill();
        ctx.strokeStyle = fractured ? '#fb7185' : 'rgba(226,232,240,0.4)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      };

      if (!fractured) {
        drawSegment(0, 1, 0);
      } else {
        // Split cleanly with visible snap gap at neck u=0.52
        drawSegment(0, 0.49, 0);
        drawSegment(0.55, 1.0, 4);

        // Snap sparks / fracture label
        const gapY = specTop + 0.52 * specLen + 2;
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 1.6;
        for (let s = 0; s < 5; s++) {
          const ang = (s / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * 8, gapY + Math.sin(ang) * 4);
          ctx.lineTo(cx + Math.cos(ang) * 18, gapY + Math.sin(ang) * 9);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(244,63,94,0.18)';
        ctx.beginPath();
        ctx.roundRect(cx - 46, gapY - 10, 92, 20, 6);
        ctx.fill();
        ctx.fillStyle = '#fda4af';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FRACTURE (E)', cx, gapY + 3.5);
      }

      // Lower moving crosshead & Force arrow
      const jawBotY = specBot + (fractured ? 4 : 0);
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = mat.color;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(cx - 26, jawBotY, 52, 18, 4);
      ctx.fill();
      ctx.stroke();

      // Downward tensile Force F vector
      if (currentStressMPa > 1 && !fractured) {
        const fLen = Math.min(26, 8 + (currentStressMPa / mat.axisMaxMPa) * 18);
        ctx.strokeStyle = '#f59e0b';
        ctx.fillStyle = '#f59e0b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx, jawBotY + 20);
        ctx.lineTo(cx, jawBotY + 20 + fLen);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, jawBotY + 24 + fLen);
        ctx.lineTo(cx - 5, jawBotY + 17 + fLen);
        ctx.lineTo(cx + 5, jawBotY + 17 + fLen);
        ctx.closePath();
        ctx.fill();
      }

      // Elongation delta-L badge at bottom of rig
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const botText =
        unloadMode === 'elastic_ok'
          ? 'ΔL = 0 (Full Elastic Return)'
          : unloadMode === 'plastic_set'
            ? `Perm Set ε = ${currentStrainPct.toFixed(1)}%`
            : `ε = ${currentStrainPct.toFixed(mat.brittle ? 2 : 1)}% | σ = ${currentStressMPa.toFixed(0)} MPa`;
      ctx.fillText(botText, cx, rigRect.y + rigRect.h - 8);

      // === RIGHT PANEL: LIVE STRESS-STRAIN CURVE ===
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(graphRect.x, graphRect.y, graphRect.w, graphRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = isCompact ? '700 9px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'LIVE STRESS (σ) vs STRAIN (ε)' : 'LIVE STRESS (σ) vs STRAIN (ε) DIAGRAM', graphRect.x + 12, graphRect.y + 18);

      const gx = graphRect.x + (isCompact ? 42 : 50);
      const gy = graphRect.y + 34;
      const gw = graphRect.w - (isCompact ? 62 : 70);
      const gh = graphRect.h - 72;

      const xToPx = (xNorm: number) => gx + xNorm * gw;
      const sToPy = (sigMPa: number) => gy + gh - (sigMPa / mat.axisMaxMPa) * gh;

      // Subtle gridlines
      ctx.strokeStyle = 'rgba(148,163,184,0.1)';
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        const y = gy + (gh * i) / 4;
        ctx.beginPath();
        ctx.moveTo(gx, y);
        ctx.lineTo(gx + gw, y);
        ctx.stroke();
      }
      for (let i = 1; i <= 5; i++) {
        const x = gx + (gw * i) / 5;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.lineTo(x, gy + gh);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Ghost full reference curve
      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const totalSamples = 120;
      for (let i = 0; i <= totalSamples; i++) {
        const p = i / totalSamples;
        const px = xToPx(p * mat.xSpan);
        const py = sToPy(evalMaterialStress(mat, p));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Optional Elastic Energy Density Shaded Area (½ σ ε)
      const energyP =
        unloadMode === 'elastic_ok'
          ? 0
          : unloadMode === 'plastic_set'
            ? Math.min(peakProgress, mat.pB)
            : Math.min(progress, mat.elastomer ? progress : mat.pB);
      if (showEnergyArea && energyP > 0.005) {
        ctx.fillStyle = 'rgba(34,211,238,0.16)';
        ctx.beginPath();
        ctx.moveTo(xToPx(0), sToPy(0));
        const areaSamples = 36;
        for (let i = 0; i <= areaSamples; i++) {
          const p = (energyP * i) / areaSamples;
          ctx.lineTo(xToPx(p * mat.xSpan), sToPy(evalMaterialStress(mat, p)));
        }
        ctx.lineTo(xToPx(energyP * mat.xSpan), sToPy(0));
        ctx.closePath();
        ctx.fill();

        if (energyP > 0.06) {
          ctx.fillStyle = '#67e8f9';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('u = ½σε', xToPx(energyP * mat.xSpan * 0.58), sToPy(evalMaterialStress(mat, energyP) * 0.28));
        }
      }

      // Active glowing curve up to current peak or current progress
      const traceLimit = unloadMode !== 'none' ? peakProgress : progress;
      if (traceLimit > 0.002) {
        ctx.strokeStyle = mat.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        const activeSamples = 100;
        for (let i = 0; i <= activeSamples; i++) {
          const p = (traceLimit * i) / activeSamples;
          const px = xToPx(p * mat.xSpan);
          const py = sToPy(evalMaterialStress(mat, p));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Unloading parallel line P -> O' on Permanent Set
      if (unloadMode === 'plastic_set') {
        const peakSig = evalMaterialStress(mat, peakProgress);
        const pxPeak = xToPx(peakProgress * mat.xSpan);
        const pyPeak = sToPy(peakSig);
        const pxPerm = xToPx(progress * mat.xSpan);
        const pyZero = sToPy(0);

        ctx.strokeStyle = '#fbbf24';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(pxPeak, pyPeak);
        ctx.lineTo(pxPerm, pyZero);
        ctx.stroke();
        ctx.setLineDash([]);

        // Permanent set arrow O -> O'
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(gx, pyZero + 3);
        ctx.lineTo(pxPerm, pyZero + 3);
        ctx.stroke();

        ctx.fillStyle = '#fde68a';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("O' (Perm Set)", pxPerm + 10, pyZero - 10);
      }

      // Key Reference Points A, B, D, E
      const keyPts: Array<{ id: string; p: number; offsetX: number; offsetY: number }> = mat.elastomer
        ? [{ id: 'E', p: 1.0, offsetX: -12, offsetY: -8 }]
        : mat.brittle
          ? [
              { id: 'A', p: mat.pA, offsetX: -12, offsetY: -4 },
              { id: 'B', p: mat.pB, offsetX: 12, offsetY: 4 },
              { id: 'E', p: 1.0, offsetX: 10, offsetY: -8 },
            ]
          : [
              { id: 'A', p: mat.pA, offsetX: -11, offsetY: -4 },
              { id: 'B', p: mat.pB, offsetX: 0, offsetY: -10 },
              { id: 'D', p: mat.pD, offsetX: 0, offsetY: -11 },
              { id: 'E', p: 1.0, offsetX: -6, offsetY: -10 },
            ];

      for (const kp of keyPts) {
        const kx = xToPx(kp.p * mat.xSpan);
        const ky = sToPy(evalMaterialStress(mat, kp.p));
        ctx.fillStyle = kp.id === 'E' ? '#fb7185' : '#e2e8f0';
        ctx.beginPath();
        ctx.arc(kx, ky, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(kp.id, kx + kp.offsetX, ky + kp.offsetY);
      }

      // Live pulsing state dot
      const curPx = xToPx(progress * mat.xSpan);
      const curPy = sToPy(currentStressMPa);
      ctx.fillStyle = regimeMeta.strokeHex;
      ctx.beginPath();
      ctx.arc(curPx, curPy, 9, 0, Math.PI * 2);
      ctx.globalAlpha = 0.24;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(curPx, curPy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Axis tick labels
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      for (let i = 0; i <= 4; i++) {
        const val = Math.round((mat.axisMaxMPa * i) / 4);
        ctx.fillText(`${val}`, gx - 6, sToPy(val) + 3);
      }
      ctx.textAlign = 'center';
      ctx.fillText('0', gx, gy + gh + 13);
      ctx.fillText(`${(mat.maxStrainPct * 0.5).toFixed(mat.brittle ? 2 : 0)}%`, xToPx(mat.xSpan * 0.5), gy + gh + 13);
      ctx.fillText(`${mat.maxStrainPct.toFixed(mat.brittle ? 2 : 0)}%`, xToPx(mat.xSpan), gy + gh + 13);

      // Axis Titles
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 9.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tensile Strain (ε = ΔL / L)', gx + gw / 2, graphRect.y + graphRect.h - 6);

      ctx.save();
      ctx.translate(graphRect.x + 14, gy + gh / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Stress σ (MPa)', 0, 0);
      ctx.restore();

      ctx.restore();
    };

    const ro = new ResizeObserver(drawTensile);
    ro.observe(wrap);
    drawTensile();
    return () => ro.disconnect();
  }, [activeTab, mat, progress, peakProgress, showEnergyArea, unloadMode, currentStressMPa, currentStrainPct, regimeMeta]);

  // =========================================================================
  // TAB 2 DERIVED TELEMETRY & CANVAS DRAW
  // =========================================================================
  const wireLengthM = 2.0;
  const areaM2 = Math.PI * Math.pow(wireRadiusMm * 1e-3, 2);
  const loadN = loadKg * 9.8;
  const wireStressMPa = loadN / areaM2 / 1e6;
  const steelYPa = 200e9;
  const compMetal = COMPARE_METALS[compareKey];
  const compYPa = compMetal.yGPa * 1e9;

  const steelDeltaLMm = ((loadN * wireLengthM) / (areaM2 * steelYPa)) * 1000;
  const compDeltaLMm = ((loadN * wireLengthM) / (areaM2 * compYPa)) * 1000;
  const steelStiffnessMNm = (steelYPa * areaM2) / wireLengthM / 1e6;
  const compStiffnessMNm = (compYPa * areaM2) / wireLengthM / 1e6;
  const elasticityRatio = 200 / compMetal.yGPa;
  const steelPE_mJ = 0.5 * loadN * (steelDeltaLMm / 1000) * 1000;
  const compPE_mJ = 0.5 * loadN * (compDeltaLMm / 1000) * 1000;

  // Bulk compression calculations at ocean depth h (sea water rho ~ 1025 kg/m^3)
  const bulkPressureMPa = (1025 * 9.8 * depthM) / 1e6;
  const focusedBulk = BULK_SPECIMENS[bulkFocus];
  const focusedFracPct = (bulkPressureMPa / (focusedBulk.bulkGPa * 1000)) * 100;
  const focusedCompPerGPa = 1 / focusedBulk.bulkGPa;

  useEffect(() => {
    if (activeTab !== 'moduli') return;
    const wrap = moduliWrapRef.current;
    const canvas = moduliCanvasRef.current;
    if (!wrap || !canvas) return;

    const drawModuli = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.floor(rect.width));
      const isCompact = cssW < 560;
      const cssH = isCompact ? 530 : 380;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      if (subMode === 'wires') {
        const leftW = isCompact ? cssW - 16 : Math.floor((cssW - 36) * 0.54);
        const leftH = isCompact ? 260 : cssH - 24;
        const leftRect = { x: isCompact ? 8 : 12, y: isCompact ? 8 : 12, w: leftW, h: leftH };
        const rightRect = isCompact
          ? { x: 8, y: 278, w: cssW - 16, h: 244 }
          : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftW, h: cssH - 24 };

        // Left: Hanging Wires Side-by-Side
        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(leftRect.x, leftRect.y, leftRect.w, leftRect.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 9px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          isCompact ? 'SAME L₀ = 2m, r & LOAD M' : 'IDENTICAL L₀ = 2.0 m, RADIUS r & LOAD M',
          leftRect.x + 12,
          leftRect.y + 18,
        );

        // Rigid ceiling support beam
        const beamY = leftRect.y + 32;
        ctx.fillStyle = '#334155';
        ctx.fillRect(leftRect.x + 20, beamY, leftRect.w - 40, 8);

        const baseWirePx = isCompact ? 115 : 195;
        // Map physical stretch smoothly (up to 48 px) so even 0.2 mm Steel shows small readable vernier motion while 500 mm Rubber pegs cleanly
        const steelStretchPx = Math.min(18, Math.max(2, steelDeltaLMm * 4.5));
        const compStretchPx = Math.min(62, Math.max(3, compDeltaLMm * 4.5));
        const isClampedRubber = compDeltaLMm > 13.5;

        const wireConfigs = [
          {
            cx: leftRect.x + leftRect.w * 0.31,
            label: 'STEEL (Ref)',
            yText: '200 GPa',
            dlMm: steelDeltaLMm,
            stretchPx: steelStretchPx,
            color: '#22d3ee',
            clamped: false,
          },
          {
            cx: leftRect.x + leftRect.w * 0.69,
            label: compareKey.toUpperCase(),
            yText: `${compMetal.yGPa} GPa`,
            dlMm: compDeltaLMm,
            stretchPx: compStretchPx,
            color: compMetal.color,
            clamped: isClampedRubber,
          },
        ];

        // Baseline dotted unstretched level
        const baseEndY = beamY + 8 + baseWirePx;
        ctx.strokeStyle = 'rgba(148,163,184,0.35)';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(leftRect.x + 30, baseEndY);
        ctx.lineTo(leftRect.x + leftRect.w - 30, baseEndY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#64748b';
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText('L₀', leftRect.x + leftRect.w - 14, baseEndY + 3);

        const lineW = Math.max(2.5, Math.min(7, wireRadiusMm * 2.6));
        for (const wc of wireConfigs) {
          const endY = baseEndY + wc.stretchPx;

          // Wire line
          ctx.strokeStyle = wc.color;
          ctx.lineWidth = lineW;
          ctx.beginPath();
          ctx.moveTo(wc.cx, beamY + 8);
          ctx.lineTo(wc.cx, endY);
          ctx.stroke();

          // Delta-L glowing bracket
          ctx.strokeStyle = wc.color;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(wc.cx + 24, baseEndY);
          ctx.lineTo(wc.cx + 24, endY);
          ctx.stroke();

          // Hanging mass block
          const massBoxW = 36 + loadKg * 0.08;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = wc.color;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(wc.cx - massBoxW / 2, endY, massBoxW, 24, 5);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#f8fafc';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`${loadKg} kg`, wc.cx, endY + 15);

          // Top wire name badge with opaque dark backdrop so vertical wire never strikes through text
          ctx.fillStyle = 'rgba(11, 18, 34, 0.92)';
          ctx.strokeStyle = 'rgba(51, 65, 85, 0.85)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(wc.cx - 38, beamY + 13, 76, 28, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = wc.color;
          ctx.font = '800 9.5px Inter, system-ui, sans-serif';
          ctx.fillText(wc.label, wc.cx, beamY + 25);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '600 8.5px "JetBrains Mono", monospace';
          ctx.fillText(wc.yText, wc.cx, beamY + 36);

          // Stretch readout pill
          ctx.fillStyle = wc.color;
          ctx.font = isCompact ? '700 9px "JetBrains Mono", monospace' : '700 9.5px "JetBrains Mono", monospace';
          const dlText = wc.dlMm >= 100 ? `${wc.dlMm.toFixed(0)} mm` : `${wc.dlMm.toFixed(2)} mm`;
          ctx.fillText(wc.clamped ? `ΔL=${dlText}*` : `ΔL=${dlText}`, wc.cx, endY + 37);
        }

        // Right panel: Elasticity Ratio Comparison Bars & NCERT Proof
        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(rightRect.x, rightRect.y, rightRect.w, rightRect.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 9px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          isCompact ? 'STEEL IS MORE ELASTIC (Y = σ/ε)' : 'WHY STEEL IS MORE ELASTIC (Y = σ / ε)',
          rightRect.x + 12,
          rightRect.y + 18,
        );

        // Log / normalized horizontal bars comparing Y
        const bx = rightRect.x + 14;
        const bw = rightRect.w - 28;
        const drawBar = (yTop: number, name: string, valGPa: number, color: string) => {
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '700 10px Inter, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(name, bx, yTop);
          ctx.fillStyle = color;
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.fillText(`${valGPa} GPa`, bx + bw, yTop);

          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.roundRect(bx, yTop + 6, bw, 12, 6);
          ctx.fill();

          const frac = Math.max(0.03, valGPa / 200);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.roundRect(bx, yTop + 6, bw * frac, 12, 6);
          ctx.fill();
        };

        drawBar(rightRect.y + 42, 'Steel Reference', 200, '#22d3ee');
        drawBar(rightRect.y + 84, compMetal.label.split(' ')[0] + (compareKey === 'rubber' ? ' Rubber' : ''), compMetal.yGPa, compMetal.color);

        // Key mathematical comparison box
        const boxY = rightRect.y + 124;
        ctx.fillStyle = 'rgba(34,211,238,0.08)';
        ctx.strokeStyle = 'rgba(34,211,238,0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, boxY, bw, rightRect.h - (boxY - rightRect.y) - 10, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#67e8f9';
        ctx.font = isCompact ? '800 10px "JetBrains Mono", monospace' : '800 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        const ratioTxt = elasticityRatio >= 100 ? `${elasticityRatio.toFixed(0)}×` : `${elasticityRatio.toFixed(2)}×`;
        ctx.fillText(`Y_steel / Y_comp = ${ratioTxt}`, bx + 10, boxY + 21);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = isCompact ? '500 9.2px Inter, system-ui, sans-serif' : '500 10.5px Inter, system-ui, sans-serif';
        if (isCompact) {
          ctx.fillText(`Same stress σ = ${wireStressMPa.toFixed(1)} MPa gives`, bx + 10, boxY + 40);
          ctx.fillText(`${ratioTxt} smaller strain in Steel,`, bx + 10, boxY + 55);
          ctx.fillText('so Steel resists stretch far more!', bx + 10, boxY + 70);
        } else {
          ctx.fillText(`Same stress σ = ${wireStressMPa.toFixed(1)} MPa produces`, bx + 12, boxY + 42);
          ctx.fillText(
            `${ratioTxt} SMALLER strain in Steel → Steel resists`,
            bx + 12,
            boxY + 58,
          );
          ctx.fillText('deformation far better & recovers harder!', bx + 12, boxY + 74);
        }
      } else {
        // === SUB-MODE B: HYDRAULIC BULK PRESS & OCEAN DEPTH ===
        const leftW = isCompact ? cssW - 16 : Math.floor((cssW - 36) * 0.52);
        const leftH = isCompact ? 255 : cssH - 24;
        const leftRect = { x: isCompact ? 8 : 12, y: isCompact ? 8 : 12, w: leftW, h: leftH };
        const rightRect = isCompact
          ? { x: 8, y: 273, w: cssW - 16, h: 249 }
          : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftW, h: cssH - 24 };

        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(leftRect.x, leftRect.y, leftRect.w, leftRect.h, 12);
        ctx.fill();
        ctx.stroke();

        // Deep-sea ambient pressure gradient inside chamber
        const depthFrac = depthM / 11000;
        const chamberPad = 14;
        const chX = leftRect.x + chamberPad;
        const chY = leftRect.y + 30;
        const chW = leftRect.w - chamberPad * 2;
        const chH = leftRect.h - 42;

        const seaGrad = ctx.createLinearGradient(0, chY, 0, chY + chH);
        seaGrad.addColorStop(0, `rgba(14,116,144,${0.25 + 0.15 * (1 - depthFrac)})`);
        seaGrad.addColorStop(1, `rgba(15,23,42,${0.85 + 0.12 * depthFrac})`);
        ctx.fillStyle = seaGrad;
        ctx.strokeStyle = '#0e7490';
        ctx.beginPath();
        ctx.roundRect(chX, chY, chW, chH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#7dd3fc';
        ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          isCompact
            ? `DEPTH h=${depthM.toLocaleString()}m (p=${bulkPressureMPa.toFixed(1)} MPa)`
            : `HYDROSTATIC CHAMBER • h = ${depthM.toLocaleString()} m (p = ${bulkPressureMPa.toFixed(1)} MPa)`,
          leftRect.x + 12,
          leftRect.y + 18,
        );

        // Draw 3 submerged spheres side by side with isotropic inward pressure arrows
        const specs: Array<{ key: BulkFocusKey; label: string; bulkGPa: number; color: string; cxFrac: number }> = [
          { key: 'water', label: 'Water', bulkGPa: 2.2, color: '#38bdf8', cxFrac: 0.22 },
          { key: 'glass', label: 'Glass', bulkGPa: 37, color: '#a78bfa', cxFrac: 0.52 },
          { key: 'steel', label: 'Steel', bulkGPa: 160, color: '#34d399', cxFrac: 0.80 },
        ];

        const baseR = isCompact ? 34 : 44;
        const spCy = chY + chH * 0.48;

        for (const sp of specs) {
          const spCx = chX + chW * sp.cxFrac;
          const dvFrac = bulkPressureMPa / (sp.bulkGPa * 1000); // |dV/V|
          // dr/r = (1/3) |dV/V|; optionally magnify by 8x on screen for crisp visibility!
          const visualMag = magnifyBulk ? 8.0 : 1.0;
          const rShrunk = Math.max(10, baseR * (1 - Math.min(0.65, (dvFrac / 3) * visualMag)));
          const isSelected = sp.key === bulkFocus;

          // Original dashed sphere boundary
          ctx.strokeStyle = isSelected ? 'rgba(255,255,255,0.45)' : 'rgba(148,163,184,0.22)';
          ctx.setLineDash([3, 3]);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(spCx, spCy, baseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Compressed sphere body
          const sGrad = ctx.createRadialGradient(spCx - rShrunk * 0.3, spCy - rShrunk * 0.3, 2, spCx, spCy, rShrunk);
          sGrad.addColorStop(0, '#f8fafc');
          sGrad.addColorStop(0.35, sp.color);
          sGrad.addColorStop(1, '#0f172a');
          ctx.fillStyle = sGrad;
          ctx.beginPath();
          ctx.arc(spCx, spCy, rShrunk, 0, Math.PI * 2);
          ctx.fill();

          if (isSelected) {
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 2;
            ctx.stroke();
          }

          // Inward normal hydrostatic pressure arrows around each sphere
          if (bulkPressureMPa > 1) {
            const pArrowLen = 6 + depthFrac * 10;
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.4;
            for (let k = 0; k < 8; k++) {
              const ang = (k / 8) * Math.PI * 2;
              const rOut = baseR + 10;
              const rIn = baseR + 10 - pArrowLen;
              ctx.beginPath();
              ctx.moveTo(spCx + Math.cos(ang) * rOut, spCy + Math.sin(ang) * rOut);
              ctx.lineTo(spCx + Math.cos(ang) * rIn, spCy + Math.sin(ang) * rIn);
              ctx.stroke();
            }
          }

          ctx.fillStyle = isSelected ? '#fde047' : '#e2e8f0';
          ctx.font = '800 10px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(sp.label, spCx, spCy + baseR + 24);

          ctx.fillStyle = sp.color;
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.fillText(`-${(dvFrac * 100).toFixed(dvFrac * 100 >= 0.1 ? 2 : 3)}%`, spCx, spCy + baseR + 38);
        }

        // Right panel: Compressibility Bars + NCERT Structural Engineering Insight (I-Beam & Mountain)
        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(rightRect.x, rightRect.y, rightRect.w, rightRect.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 9px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(isCompact ? 'BULK COMPRESSION & DESIGN' : 'BULK COMPRESSION & ENGINEERING DESIGN', rightRect.x + 12, rightRect.y + 18);

        // Compare fractional volume loss bars (scaled to 5.5% max)
        const bx = rightRect.x + 14;
        const bw = rightRect.w - 28;
        const barRows = [
          { name: 'Water (2.2 GPa)', full: 'Water (B = 2.2 GPa)', dv: (bulkPressureMPa / 2200) * 100, color: '#38bdf8' },
          { name: 'Glass (37 GPa)', full: 'Glass (B = 37 GPa)', dv: (bulkPressureMPa / 37000) * 100, color: '#a78bfa' },
          { name: 'Steel (160 GPa)', full: 'Steel (B = 160 GPa)', dv: (bulkPressureMPa / 160000) * 100, color: '#34d399' },
        ];
        barRows.forEach((row, idx) => {
          const y0 = rightRect.y + 38 + idx * 34;
          ctx.fillStyle = '#cbd5e1';
          ctx.font = isCompact ? '600 8.8px Inter, system-ui, sans-serif' : '600 9.5px Inter, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(isCompact ? row.name : row.full, bx, y0);
          ctx.fillStyle = row.color;
          ctx.font = isCompact ? '700 8.8px "JetBrains Mono", monospace' : '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.fillText(`-${row.dv.toFixed(row.dv >= 0.1 ? 2 : 3)}%`, bx + bw, y0);

          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.roundRect(bx, y0 + 5, bw, 9, 4.5);
          ctx.fill();

          ctx.fillStyle = row.color;
          ctx.beginPath();
          ctx.roundRect(bx, y0 + 5, Math.max(3, Math.min(bw, (row.dv / 5.5) * bw)), 9, 4.5);
          ctx.fill();
        });

        // Qualitative I-beam & Mountain Height NCERT box
        const noteY = rightRect.y + 144;
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, noteY, bw, rightRect.h - (noteY - rightRect.y) - 10, 10);
        ctx.fill();
        ctx.stroke();

        // Tiny crisp I-beam cross-section diagram on left inside box
        const ibX = bx + (isCompact ? 20 : 26);
        const ibY = noteY + 26;
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(ibX - 10, ibY - 13, 20, 4.5); // top flange
        ctx.fillRect(ibX - 2.5, ibY - 8.5, 5, 17); // web
        ctx.fillRect(ibX - 10, ibY + 8.5, 20, 4.5); // bottom flange

        const txtX = bx + (isCompact ? 38 : 52);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = isCompact ? '700 9.2px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('NCERT Applications (Ch 8.7)', txtX, noteY + 20);
        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '500 8.5px Inter, system-ui, sans-serif' : '500 9.5px Inter, system-ui, sans-serif';
        ctx.fillText(isCompact ? '• I-Beam cuts sag δ ∝ 1/(bd³Y)' : '• I-Beam cuts sag δ ∝ 1/(bd³Y) with less steel.', txtX, noteY + 35);
        ctx.fillText(isCompact ? '• Mountain H_max ≈ σ/(ρg) ≈ 10 km' : '• Max mountain height H ≈ σ_shear/(ρg) ≈ 10 km.', txtX, noteY + 50);
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(drawModuli);
    ro.observe(wrap);
    drawModuli();
    return () => ro.disconnect();
  }, [
    activeTab,
    subMode,
    compareKey,
    compMetal,
    loadKg,
    wireRadiusMm,
    wireStressMPa,
    steelDeltaLMm,
    compDeltaLMm,
    elasticityRatio,
    depthM,
    bulkPressureMPa,
    bulkFocus,
    magnifyBulk,
  ]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Header */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Tensile Stress–Strain Curve &amp; Elastic Moduli Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 8 • Hooke’s Law (O–A–B–D–E), Elastic Energy Density (½σε), Steel vs. Rubber &amp; Ocean Bulk Press
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('tensile')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'tensile'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Stress–Strain Curve Studio
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('moduli')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'moduli'
                ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Steel vs. Rubber &amp; Bulk Press
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: TENSILE STRESS-STRAIN STUDIO
         ===================================================================== */}
      {activeTab === 'tensile' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* 4 Material Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(MATERIALS) as MaterialKey[]).map((key) => {
              const m = MATERIALS[key];
              const active = matKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectMaterial(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-sm'
                      : 'bg-slate-900/90 border-slate-700/80 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Action Bar & Strain Slider */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center bg-slate-900/75 border border-slate-800/90 rounded-xl p-3">
            <div className="lg:col-span-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Applied Strain Progress (O → E)</span>
                <span className="font-mono font-bold text-cyan-300">
                  {Math.round(progress * 100)}% ({currentStrainPct.toFixed(mat.brittle ? 2 : 1)}% ε)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={progress * 100}
                aria-label="Applied tensile strain progress"
                onChange={(e) => {
                  setIsAutoPulling(false);
                  setUnloadMode('none');
                  const nextP = Number(e.target.value) / 100;
                  setProgress(nextP);
                  setPeakProgress(nextP);
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAutoPull}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                {isAutoPulling ? 'Pause Pull' : 'Auto-Pull to Fracture'}
              </button>
              <button
                type="button"
                onClick={handleUnload}
                disabled={progress >= 0.995 || progress <= 0.005 || unloadMode !== 'none'}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Unload Specimen (Check Recovery)
              </button>
              <button
                type="button"
                onClick={() => setShowEnergyArea((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  showEnergyArea
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {showEnergyArea ? '✓ Energy Area (½σε)' : 'Energy Area (½σε)'}
              </button>
              <button
                type="button"
                onClick={handleResetTensile}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Interactive Dual Canvas Container */}
          <div ref={tensileWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={tensileCanvasRef} className="block w-full" />
          </div>

          {/* Insight Strip */}
          <div className="px-3.5 py-2 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              <strong className="!text-white font-bold">{mat.shortName}:</strong> {mat.summaryNote}
            </span>
            <span className={`font-mono font-bold ${regimeMeta.colorClass}`}>{regimeMeta.label}</span>
          </div>

          {/* 5 Telemetry Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Current Regime</span>
              </div>
              <div className={`mt-1 text-xs sm:text-sm font-bold font-mono ${regimeMeta.colorClass}`}>
                {regimeMeta.label}
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Tensile Stress</span> σ
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-white">
                {currentStressMPa.toFixed(1)} <span className="text-xs text-slate-400">MPa</span>
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Tensile Strain</span> ε
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                {currentStrainPct.toFixed(mat.brittle ? 3 : 2)}%
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Young’s Modulus</span> Y
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-amber-300">{mat.yLabel}</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Elastic Energy</span> u
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                {elasticRecoveryTriangleMJm3 >= 1
                  ? `${elasticRecoveryTriangleMJm3.toFixed(2)} MJ/m³`
                  : `${(elasticRecoveryTriangleMJm3 * 1000).toFixed(1)} kJ/m³`}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: STEEL VS RUBBER COMPARATOR & HYDRAULIC BULK PRESS
         ===================================================================== */}
      {activeTab === 'moduli' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSubMode('wires')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  subMode === 'wires'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Wire Comparator (Steel vs. Rubber)
              </button>
              <button
                type="button"
                onClick={() => setSubMode('bulk')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  subMode === 'bulk'
                    ? 'bg-sky-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Hydraulic Bulk Press &amp; Ocean Depth
              </button>
            </div>
          </div>

          {/* Sub-Mode Controls */}
          {subMode === 'wires' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
              <div className="lg:col-span-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Compare Steel (200 GPa) vs:</span>
                {(Object.keys(COMPARE_METALS) as CompareMetalKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCompareKey(k)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      compareKey === k
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {COMPARE_METALS[k].label}
                  </button>
                ))}
              </div>
              <div className="lg:col-span-4 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Load Mass M</span>
                  <span className="font-mono text-cyan-300 font-bold">{loadKg} kg ({loadN.toFixed(0)} N)</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={200}
                  step={5}
                  value={loadKg}
                  aria-label="Hanging load mass in kg"
                  onChange={(e) => setLoadKg(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div className="lg:col-span-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Wire Radius r</span>
                  <span className="font-mono text-amber-300 font-bold">{wireRadiusMm.toFixed(1)} mm</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.5}
                  step={0.1}
                  value={wireRadiusMm}
                  aria-label="Wire radius in mm"
                  onChange={(e) => setWireRadiusMm(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
              <div className="lg:col-span-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Focus Specimen:</span>
                {(Object.keys(BULK_SPECIMENS) as BulkFocusKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setBulkFocus(k)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      bulkFocus === k
                        ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {BULK_SPECIMENS[k].name}
                  </button>
                ))}
              </div>
              <div className="lg:col-span-4 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Ocean Depth h</span>
                  <span className="font-mono text-sky-300 font-bold">{depthM.toLocaleString()} m</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={11000}
                  step={100}
                  value={depthM}
                  aria-label="Ocean depth in meters"
                  onChange={(e) => setDepthM(Number(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>
              <div className="lg:col-span-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDepthM(10994)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-sky-500/20 border border-sky-400/50 text-sky-200 hover:bg-sky-500/30 cursor-pointer"
                >
                  Mariana Trench
                </button>
                <button
                  type="button"
                  onClick={() => setMagnifyBulk((v) => !v)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    magnifyBulk
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {magnifyBulk ? '8× Visual Zoom' : '1× True Scale'}
                </button>
              </div>
            </div>
          )}

          {/* Shared Canvas for Tab 2 */}
          <div ref={moduliWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={moduliCanvasRef} className="block w-full" />
          </div>

          {/* 5 Telemetry Cards (Sub-Mode Specific) */}
          {subMode === 'wires' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Shared Stress</span> σ
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-white">
                  {wireStressMPa.toFixed(1)} MPa
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Steel</span> ΔL₁ &amp; k₁
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-cyan-300">
                  {steelDeltaLMm.toFixed(3)} mm • {steelStiffnessMNm.toFixed(2)} MN/m
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Comparator</span> ΔL₂
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-amber-300">
                  {compDeltaLMm >= 100 ? `${compDeltaLMm.toFixed(0)} mm` : `${compDeltaLMm.toFixed(3)} mm`} (k={compStiffnessMNm.toFixed(3)})
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Elasticity Ratio</span>
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {elasticityRatio >= 100 ? `${elasticityRatio.toFixed(0)}×` : `${elasticityRatio.toFixed(2)}×`} Steel
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Stored PE</span> (U₁ / U₂)
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-slate-200">
                  {steelPE_mJ.toFixed(1)} mJ / {compPE_mJ >= 1000 ? `${(compPE_mJ / 1000).toFixed(1)} J` : `${compPE_mJ.toFixed(1)} mJ`}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Pressure</span> p = ρgh
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                  {bulkPressureMPa.toFixed(2)} MPa
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Volume Squeeze</span> |ΔV/V|
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                  {focusedFracPct.toFixed(focusedFracPct >= 0.1 ? 3 : 4)}%
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Bulk Modulus</span> B
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {focusedBulk.bulkGPa} GPa
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Compressibility</span> k = 1/B
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-amber-300">
                  {focusedCompPerGPa.toFixed(3)} GPa⁻¹
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Density Shift</span> Δρ/ρ
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-violet-300">
                  +{focusedFracPct.toFixed(focusedFracPct >= 0.1 ? 3 : 4)}%
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
