import React, { useEffect, useMemo, useRef, useState } from 'react';

type ThermalTab = 'heating' | 'transfer';
type Tab2SubMode = 'conduction' | 'blackbody';
type SlabMatKey = 'copper' | 'aluminium' | 'brass' | 'steel' | 'glass';

const SLAB_MATERIALS: Record<SlabMatKey, { name: string; k: number; short: string }> = {
  copper: { name: 'Copper (385)', k: 385, short: 'Copper' },
  aluminium: { name: 'Aluminium (205)', k: 205, short: 'Al' },
  brass: { name: 'Brass (109)', k: 109, short: 'Brass' },
  steel: { name: 'Steel (50)', k: 50, short: 'Steel' },
  glass: { name: 'Glass (0.8)', k: 0.8, short: 'Glass' },
};

// Heating curve thermodynamic constants per kg of pure H2O (-20°C -> 130°C)
const Q_ICE_WARM = 2.1 * 20; // 42 kJ/kg
const Q_MELT = 333.0; // kJ/kg
const Q_WATER_WARM = 4.186 * 100; // 418.6 kJ/kg
const Q_BOIL = 2260.0; // kJ/kg
const Q_STEAM_WARM = 2.0 * 30; // 60 kJ/kg
const Q_PER_KG_TOTAL = Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL + Q_STEAM_WARM; // 3113.6 kJ/kg

interface HeatingState {
  tempC: number;
  phase: 'Solid Ice' | 'Melting (0°C)' | 'Liquid Water' | 'Boiling (100°C)' | 'Superheated Steam';
  isLatent: boolean;
  meltFraction: number; // 0..1
  vaporFraction: number; // 0..1
  regimeBanner: string;
}

function evalHeatingAtFraction(fracRaw: number): HeatingState {
  const frac = Math.max(0, Math.min(1, fracRaw));
  const qPerKg = frac * Q_PER_KG_TOTAL;

  if (qPerKg <= Q_ICE_WARM) {
    const tempC = -20 + (qPerKg / Q_ICE_WARM) * 20;
    return {
      tempC,
      phase: 'Solid Ice',
      isLatent: false,
      meltFraction: 0,
      vaporFraction: 0,
      regimeBanner: 'SENSIBLE HEAT: mcΔT — TEMP RISING',
    };
  }
  if (qPerKg <= Q_ICE_WARM + Q_MELT) {
    const mf = (qPerKg - Q_ICE_WARM) / Q_MELT;
    return {
      tempC: 0,
      phase: 'Melting (0°C)',
      isLatent: true,
      meltFraction: mf,
      vaporFraction: 0,
      regimeBanner: 'LATENT HEAT (L_f): TEMP LOCKED AT 0°C!',
    };
  }
  const qAfterMelt = Q_ICE_WARM + Q_MELT;
  if (qPerKg <= qAfterMelt + Q_WATER_WARM) {
    const tempC = ((qPerKg - qAfterMelt) / Q_WATER_WARM) * 100;
    return {
      tempC,
      phase: 'Liquid Water',
      isLatent: false,
      meltFraction: 1,
      vaporFraction: 0,
      regimeBanner: 'SENSIBLE HEAT: mcΔT — TEMP RISING',
    };
  }
  const qAfterWarm = qAfterMelt + Q_WATER_WARM;
  if (qPerKg <= qAfterWarm + Q_BOIL) {
    const vf = (qPerKg - qAfterWarm) / Q_BOIL;
    return {
      tempC: 100,
      phase: 'Boiling (100°C)',
      isLatent: true,
      meltFraction: 1,
      vaporFraction: vf,
      regimeBanner: 'LATENT HEAT (L_v): TEMP LOCKED AT 100°C!',
    };
  }
  const qAfterBoil = qAfterWarm + Q_BOIL;
  const tempC = 100 + ((qPerKg - qAfterBoil) / Q_STEAM_WARM) * 30;
  return {
    tempC,
    phase: 'Superheated Steam',
    isLatent: false,
    meltFraction: 1,
    vaporFraction: 1,
    regimeBanner: 'SENSIBLE HEAT: mcΔT — STEAM WARMING',
  };
}

function getBlackbodyColor(tempK: number): { core: string; glow: string; label: string } {
  if (tempK <= 2600) {
    return { core: '#fb7185', glow: '#e11d48', label: 'Deep Cherry / Near-IR Glow' };
  }
  if (tempK <= 3800) {
    return { core: '#fdba74', glow: '#f97316', label: 'Warm Orange-Red Giant' };
  }
  if (tempK <= 5200) {
    return { core: '#fde047', glow: '#eab308', label: 'Golden Yellow Photosphere' };
  }
  if (tempK <= 6800) {
    return { core: '#fef9c3', glow: '#fef08a', label: 'Solar White Peak' };
  }
  return { core: '#e0f2fe', glow: '#38bdf8', label: 'Electric Blue-White Star' };
}

function tempToSlabHex(tempC: number, tMin: number, tMax: number): string {
  const ratio = Math.max(0, Math.min(1, (tempC - tMin) / Math.max(1, tMax - tMin)));
  // Interpolate smoothly cold cyan (#0284c7) -> warm amber (#f59e0b) -> hot crimson (#ef4444)
  if (ratio < 0.5) {
    const t = ratio * 2;
    const r = Math.round(2 + t * (245 - 2));
    const g = Math.round(132 + t * (158 - 132));
    const b = Math.round(199 + t * (11 - 199));
    return `rgb(${r},${g},${b})`;
  }
  const t = (ratio - 0.5) * 2;
  const r = Math.round(245 + t * (239 - 245));
  const g = Math.round(158 + t * (68 - 158));
  const b = Math.round(11 + t * (68 - 11));
  return `rgb(${r},${g},${b})`;
}

export const Class11ThermalSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ThermalTab>('heating');

  // === TAB 1: PHASE-CHANGE HEATING CURVE ===
  const [massKg, setMassKg] = useState<number>(0.5);
  const [powerW, setPowerW] = useState<number>(1200);
  const [heatFrac, setHeatFrac] = useState<number>(0.0); // 0..1 across -20C..130C
  const [isHeating, setIsHeating] = useState<boolean>(false);

  const heatingWrapRef = useRef<HTMLDivElement | null>(null);
  const heatingCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // === TAB 2: CONDUCTION & BLACKBODY ===
  const [t2Sub, setT2Sub] = useState<Tab2SubMode>('conduction');

  // Sub-Mode A: Composite Slab
  const [mat1Key, setMat1Key] = useState<SlabMatKey>('copper');
  const [mat2Key, setMat2Key] = useState<SlabMatKey>('glass');
  const [l1Cm, setL1Cm] = useState<number>(15);
  const [l2Cm, setL2Cm] = useState<number>(10);
  const [t1HotC, setT1HotC] = useState<number>(200);
  const [t2ColdC, setT2ColdC] = useState<number>(20);

  // Sub-Mode B: Blackbody Radiation
  const [bbTempK, setBbTempK] = useState<number>(5800);

  const transferWrapRef = useRef<HTMLDivElement | null>(null);
  const transferCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Derived Heating Telemetry
  const hState = evalHeatingAtFraction(heatFrac);
  const totalQMaxKJ = massKg * Q_PER_KG_TOTAL;
  const currentQKJ = heatFrac * totalQMaxKJ;
  const elapsedSec = (currentQKJ * 1000) / powerW;
  const tempKelvin = hState.tempC + 273.15;

  // Derived Composite Slab Telemetry (Area A = 0.01 m^2)
  const SLAB_AREA_M2 = 0.01;
  const k1 = SLAB_MATERIALS[mat1Key].k;
  const k2 = SLAB_MATERIALS[mat2Key].k;
  const rTh1 = (l1Cm / 100) / (k1 * SLAB_AREA_M2);
  const rTh2 = (l2Cm / 100) / (k2 * SLAB_AREA_M2);
  const rThTotal = rTh1 + rTh2;
  const heatCurrentW = Math.max(0, (t1HotC - t2ColdC) / rThTotal);
  const tJunctionC = t1HotC - heatCurrentW * rTh1;
  const kEqSeries = ((l1Cm + l2Cm) / 100) / ((l1Cm / 100) / k1 + (l2Cm / 100) / k2);

  // Derived Blackbody Telemetry
  const WIEN_B = 2.898e-3; // m K
  const lambdaPeakNm = (WIEN_B / bbTempK) * 1e9;
  const stefanRatioSun = Math.pow(bbTempK / 5800, 4);
  const stefanFluxMWm2 = (5.67e-8 * Math.pow(bbTempK, 4)) / 1e6;
  const bbAppearance = getBlackbodyColor(bbTempK);

  // Animation particles for Tab 1 (bubbles / steam molecules)
  const bubbleSeeds = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        xSeed: ((i * 37) % 100) / 100,
        ySeed: ((i * 61) % 100) / 100,
        speed: 0.55 + ((i * 19) % 50) / 60,
        r: 2.2 + (i % 3) * 1.1,
      })),
    [],
  );

  // Heating RAF loop
  const heatingParamsRef = useRef({
    heatFrac,
    isHeating,
    massKg,
    powerW,
    hState,
    currentQKJ,
    totalQMaxKJ,
  });
  heatingParamsRef.current = {
    heatFrac,
    isHeating,
    massKg,
    powerW,
    hState,
    currentQKJ,
    totalQMaxKJ,
  };

  useEffect(() => {
    if (activeTab !== 'heating' || !isHeating) return;

    if (prefersReducedMotion) {
      setHeatFrac(1.0);
      setIsHeating(false);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let localFrac = heatingParamsRef.current.heatFrac;

    const stepHeat = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      // Normalize animation speed nicely around P / (m * 3113.6) accelerated by 120x wall-time factor so full sweep completes in ~9–15s
      const p = heatingParamsRef.current;
      const dFrac = (dt * (p.powerW / 1000) * 140) / (p.massKg * Q_PER_KG_TOTAL);
      localFrac = Math.min(1.0, localFrac + dFrac);
      setHeatFrac(localFrac);
      if (localFrac >= 1.0) {
        setIsHeating(false);
        return;
      }
      if (heatingParamsRef.current.isHeating) {
        rafId = requestAnimationFrame(stepHeat);
      }
    };

    rafId = requestAnimationFrame(stepHeat);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, isHeating, prefersReducedMotion]);

  // Tab 1 Continuous Canvas Draw (Bubbles / Vibrating Ice + Heating Curve)
  useEffect(() => {
    if (activeTab !== 'heating') return;
    const wrap = heatingWrapRef.current;
    const canvas = heatingCanvasRef.current;
    if (!wrap || !canvas) return;

    let rafId = 0;
    let clockSec = 0;
    let lastTs = performance.now();

    const drawHeating = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.floor(rect.width));
      const isCompact = cssW < 560;
      const cssH = isCompact ? 550 : 390;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cur = heatingParamsRef.current;
      const hs = cur.hState;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      const leftRect = isCompact
        ? { x: 8, y: 8, w: cssW - 16, h: 255 }
        : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.40), h: cssH - 24 };
      const rightRect = isCompact
        ? { x: 8, y: 273, w: cssW - 16, h: 269 }
        : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

      // === LEFT PANEL: BEAKER + INDUCTION COIL + THERMOMETER ===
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
      ctx.fillText('CALORIMETER BEAKER', leftRect.x + 12, leftRect.y + 18);

      const bkW = Math.min(126, leftRect.w * 0.50);
      const bkH = leftRect.h * 0.56;
      const bkX = leftRect.x + leftRect.w * 0.14;
      const bkY = leftRect.y + 40;
      const coilY = bkY + bkH + 10;

      // Induction burner heating coil under beaker
      const heatAlpha = cur.isHeating ? 0.7 + 0.3 * Math.sin(clockSec * 5) : 0.28 + 0.45 * cur.heatFrac;
      ctx.fillStyle = `rgba(249,115,22,${heatAlpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.roundRect(bkX - 4, coilY, bkW + 8, 12, 6);
      ctx.fill();
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Liquid water fill level inside beaker (grows as ice melts 0->1, drops as liquid boils 1->0)
      const liquidHeightFrac = hs.meltFraction * (1 - hs.vaporFraction * 0.85);
      if (liquidHeightFrac > 0.02) {
        const liqH = (bkH - 14) * liquidHeightFrac * 0.72;
        const warmTint = Math.max(0, Math.min(1, hs.tempC / 100));
        ctx.fillStyle = `rgba(${Math.round(14 + warmTint * 42)}, ${Math.round(116 + warmTint * 40)}, ${Math.round(180 + (1 - warmTint) * 60)}, 0.52)`;
        ctx.fillRect(bkX + 2, bkY + bkH - liqH, bkW - 4, liqH);
      }

      // Crystalline ice blocks when meltFraction < 1
      if (hs.meltFraction < 0.98) {
        const iceScale = 1 - hs.meltFraction * 0.78;
        const vib = cur.isHeating && !prefersReducedMotion ? Math.sin(clockSec * 22) * 1.4 : 0;
        ctx.fillStyle = '#bae6fd';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.4;
        const blockS = 22 * iceScale;
        const floatY =
          hs.meltFraction < 0.05
            ? bkY + bkH - blockS - 4
            : bkY + bkH - (bkH - 14) * liquidHeightFrac * 0.72 - blockS * 0.5;
        for (const ox of [-16, 12]) {
          ctx.beginPath();
          ctx.roundRect(bkX + bkW * 0.5 + ox - blockS / 2 + vib, floatY, blockS, blockS, 4);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Boiling bubbles or energetic steam particles
      if (hs.tempC >= 40) {
        const bubbleCount = hs.phase === 'Boiling (100°C)' ? 18 : hs.phase === 'Superheated Steam' ? 22 : 6;
        for (let i = 0; i < bubbleCount; i++) {
          const b = bubbleSeeds[i % bubbleSeeds.length];
          const phaseOffset = prefersReducedMotion ? 0 : clockSec * b.speed;
          const uY = (b.ySeed + phaseOffset) % 1;
          const px = bkX + 10 + b.xSeed * (bkW - 20);
          if (hs.phase === 'Superheated Steam') {
            const py = bkY + bkH - uY * (bkH + 14);
            ctx.fillStyle = 'rgba(253, 230, 138, 0.75)';
            ctx.beginPath();
            ctx.arc(px + Math.sin(clockSec * 4 + i) * 5, py, b.r * 0.9, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const liqTop = bkY + bkH - Math.max(20, (bkH - 14) * liquidHeightFrac * 0.72);
            const py = bkY + bkH - uY * (bkY + bkH - liqTop);
            ctx.strokeStyle = 'rgba(224,242,254,0.8)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(px, py, b.r, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      // Beaker glass walls
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bkX, bkY);
      ctx.lineTo(bkX, bkY + bkH);
      ctx.lineTo(bkX + bkW, bkY + bkH);
      ctx.lineTo(bkX + bkW, bkY);
      ctx.stroke();

      // Digital + Mercury Thermometer right of beaker
      const thX = leftRect.x + leftRect.w * 0.78;
      const thTop = leftRect.y + 42;
      const thH = bkH - 10;
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(thX - 5, thTop, 10, thH, 5);
      ctx.fill();
      ctx.stroke();

      const tNorm = Math.max(0.05, Math.min(1, (hs.tempC + 20) / 150));
      const mercH = tNorm * (thH - 8);
      ctx.fillStyle = hs.tempC >= 100 ? '#ef4444' : hs.tempC > 0 ? '#f59e0b' : '#38bdf8';
      ctx.beginPath();
      ctx.roundRect(thX - 3, thTop + thH - 4 - mercH, 6, mercH, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(thX, thTop + thH + 4, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${hs.tempC.toFixed(1)}°C`, thX, thTop - 8);

      // Phase label bottom of left card
      ctx.fillStyle = hs.isLatent ? '#fbbf24' : '#67e8f9';
      ctx.font = '800 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(hs.phase.toUpperCase(), leftRect.x + leftRect.w * 0.5, leftRect.y + leftRect.h - 10);

      // === RIGHT PANEL: LIVE CALIBRATED T vs Q CURVE ===
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(rightRect.x, rightRect.y, rightRect.w, rightRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'HEATING CURVE T vs HEAT Q' : 'CALIBRATED HEATING CURVE: TEMPERATURE T vs. HEAT SUPPLIED Q',
        rightRect.x + 12,
        rightRect.y + 18,
      );

      const gx = rightRect.x + (isCompact ? 40 : 48);
      const gy = rightRect.y + 42;
      const gw = rightRect.w - (isCompact ? 56 : 68);
      const gh = rightRect.h - 76;

      const fToX = (f: number) => gx + f * gw;
      const tToY = (tc: number) => gy + gh - ((tc + 20) / 150) * gh;

      // Dashed 0 C & 100 C guides
      for (const refT of [0, 100]) {
        const ry = tToY(refT);
        ctx.strokeStyle = refT === 100 ? 'rgba(244,63,94,0.28)' : 'rgba(56,189,248,0.28)';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, ry);
        ctx.lineTo(gx + gw, ry);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Ghost reference curve (all 5 exact segments)
      const curveNodes = [0, Q_ICE_WARM, Q_ICE_WARM + Q_MELT, Q_ICE_WARM + Q_MELT + Q_WATER_WARM, Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL, Q_PER_KG_TOTAL].map(
        (q) => q / Q_PER_KG_TOTAL,
      );
      const curveTemps = [-20, 0, 0, 100, 100, 130];

      ctx.strokeStyle = 'rgba(148,163,184,0.25)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      curveNodes.forEach((f, idx) => {
        const px = fToX(f);
        const py = tToY(curveTemps[idx]);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Traced live polyline up to cur.heatFrac
      ctx.strokeStyle = hs.isLatent ? '#f59e0b' : '#22d3ee';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fToX(0), tToY(-20));
      for (let i = 1; i < curveNodes.length; i++) {
        const fNode = curveNodes[i];
        if (cur.heatFrac >= fNode) {
          ctx.lineTo(fToX(fNode), tToY(curveTemps[i]));
        } else {
          ctx.lineTo(fToX(cur.heatFrac), tToY(hs.tempC));
          break;
        }
      }
      ctx.stroke();

      // Active glowing tracking dot
      const dotX = fToX(cur.heatFrac);
      const dotY = tToY(hs.tempC);
      ctx.fillStyle = hs.isLatent ? '#fbbf24' : '#22d3ee';
      ctx.beginPath();
      ctx.arc(dotX, dotY, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Dynamic regime pill inside plot top-right
      ctx.fillStyle = hs.isLatent ? 'rgba(245,158,11,0.18)' : 'rgba(34,211,238,0.15)';
      ctx.strokeStyle = hs.isLatent ? '#f59e0b' : '#22d3ee';
      ctx.lineWidth = 1;
      const pillW = Math.min(gw - 8, isCompact ? 186 : 246);
      ctx.beginPath();
      ctx.roundRect(gx + gw - pillW, rightRect.y + 28, pillW, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = hs.isLatent ? '#fde68a' : '#67e8f9';
      ctx.font = isCompact ? '700 8px "JetBrains Mono", monospace' : '700 8.8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(hs.regimeBanner, gx + gw - pillW * 0.5, rightRect.y + 41);

      // Axis ticks
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      for (const tv of [-20, 0, 50, 100, 130]) {
        ctx.fillText(`${tv}°`, gx - 5, tToY(tv) + 3);
      }
      ctx.textAlign = 'center';
      ctx.fillText('0', gx, gy + gh + 13);
      ctx.fillText(`${(cur.totalQMaxKJ * 0.5).toFixed(0)}`, fToX(0.5), gy + gh + 13);
      ctx.fillText(`${cur.totalQMaxKJ.toFixed(0)} kJ`, fToX(1.0) - 8, gy + gh + 13);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 9px Inter, system-ui, sans-serif';
      ctx.fillText('Total Heat Supplied Q (kJ)', gx + gw * 0.5, rightRect.y + rightRect.h - 6);

      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      clockSec += dt;
      drawHeating();
      if (!prefersReducedMotion) rafId = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(drawHeating);
    ro.observe(wrap);
    drawHeating();
    if (!prefersReducedMotion) rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, prefersReducedMotion, bubbleSeeds, massKg, powerW, heatFrac, isHeating]);

  // =========================================================================
  // TAB 2 CANVAS DRAW (COMPOSITE SLAB CONDUCTION OR BLACKBODY SPECTRUM)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'transfer') return;
    const wrap = transferWrapRef.current;
    const canvas = transferCanvasRef.current;
    if (!wrap || !canvas) return;

    let rafId = 0;
    let clockSec = 0;
    let lastTs = performance.now();

    const drawTab2 = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.floor(rect.width));
      const isCompact = cssW < 560;
      const cssH = isCompact ? 530 : 390;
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

      if (t2Sub === 'conduction') {
        const pad = isCompact ? 8 : 12;
        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(pad, pad, cssW - pad * 2, cssH - pad * 2, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          isCompact ? 'SERIES COMPOSITE SLABS (H = ΔT / R_eq)' : 'STEADY-STATE COMPOSITE SLABS IN SERIES & TEMPERATURE PROFILE T(x)',
          pad + 12,
          pad + 18,
        );

        const totalL = l1Cm + l2Cm;
        const slabX0 = pad + (isCompact ? 34 : 52);
        const slabW = cssW - pad * 2 - (isCompact ? 62 : 96);
        const slab1W = (l1Cm / totalL) * slabW;
        const slab2W = (l2Cm / totalL) * slabW;
        const slabY = pad + 42;
        const slabH = isCompact ? 88 : 96;

        // Slab 1 gradient (T1 -> T_J)
        const g1 = ctx.createLinearGradient(slabX0, 0, slabX0 + slab1W, 0);
        g1.addColorStop(0, tempToSlabHex(t1HotC, t2ColdC, t1HotC));
        g1.addColorStop(1, tempToSlabHex(tJunctionC, t2ColdC, t1HotC));
        ctx.fillStyle = g1;
        ctx.fillRect(slabX0, slabY, slab1W, slabH);

        // Slab 2 gradient (T_J -> T2)
        const g2 = ctx.createLinearGradient(slabX0 + slab1W, 0, slabX0 + slabW, 0);
        g2.addColorStop(0, tempToSlabHex(tJunctionC, t2ColdC, t1HotC));
        g2.addColorStop(1, tempToSlabHex(t2ColdC, t2ColdC, t1HotC));
        ctx.fillStyle = g2;
        ctx.fillRect(slabX0 + slab1W, slabY, slab2W, slabH);

        // Slab borders + wall caps
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(slabX0, slabY, slab1W, slabH);
        ctx.strokeRect(slabX0 + slab1W, slabY, slab2W, slabH);

        // Animated heat flux chevrons moving left -> right
        const chevronPhase = prefersReducedMotion ? 0.5 : (clockSec * 0.4) % 1;
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        for (let k = 0; k < 4; k++) {
          const ux = (k / 4 + chevronPhase) % 1;
          const ax = slabX0 + 14 + ux * (slabW - 28);
          const ay = slabY + slabH * 0.5;
          ctx.beginPath();
          ctx.moveTo(ax - 5, ay - 6);
          ctx.lineTo(ax + 4, ay);
          ctx.lineTo(ax - 5, ay + 6);
          ctx.closePath();
          ctx.fill();
        }

        // Labels above slabs (pinned to outer edges so uneven L1/L2 widths never collide)
        ctx.fillStyle = '#fca5a5';
        ctx.font = isCompact ? '800 8.5px Inter, system-ui, sans-serif' : '800 9.5px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`1: ${SLAB_MATERIALS[mat1Key].short} (K₁=${k1})`, slabX0, slabY - 6);
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'right';
        ctx.fillText(`2: ${SLAB_MATERIALS[mat2Key].short} (K₂=${k2})`, slabX0 + slabW, slabY - 6);

        // End wall temperature labels
        ctx.fillStyle = '#fca5a5';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${t1HotC}°`, slabX0 - 6, slabY + slabH * 0.5 + 3);
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'left';
        ctx.fillText(`${t2ColdC}°`, slabX0 + slabW + 6, slabY + slabH * 0.5 + 3);

        // === BOTTOM VIEW: PIECEWISE LINEAR TEMPERATURE PROFILE T(x) ===
        const gx = slabX0;
        const gw = slabW;
        const gy = slabY + slabH + 34;
        const gh = cssH - pad - 36 - gy;

        const tRange = Math.max(20, t1HotC - t2ColdC);
        const tempToPy = (tc: number) => gy + gh - ((tc - t2ColdC) / tRange) * gh;

        // Gridlines
        ctx.strokeStyle = 'rgba(148,163,184,0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        // Junction dashed vertical drop
        const jx = gx + slab1W;
        const py1 = tempToPy(t1HotC);
        const pyJ = tempToPy(tJunctionC);
        const py2 = tempToPy(t2ColdC);

        ctx.strokeStyle = 'rgba(167,139,250,0.45)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(jx, slabY + slabH);
        ctx.lineTo(jx, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);

        // Profile polyline
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(gx, py1);
        ctx.lineTo(jx, pyJ);
        ctx.lineTo(gx + gw, py2);
        ctx.stroke();

        // Kink point at T_J
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(jx, pyJ, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = '#fde68a';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = jx > gx + gw * 0.72 ? 'right' : 'left';
        ctx.fillText(`T_J = ${tJunctionC.toFixed(1)}°C`, jx + (jx > gx + gw * 0.72 ? -8 : 8), Math.max(gy + 12, pyJ - 8));

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 9px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          isCompact ? 'Position x (Steeper = Lower K)' : 'Position x Across Composite Slabs (Steeper Slope = Lower Conductivity K)',
          gx + gw * 0.5,
          cssH - pad - 10,
        );
      } else {
        // === SUB-MODE B: BLACKBODY SPECTRUM (WIEN & STEFAN) ===
        const leftRect = isCompact
          ? { x: 8, y: 8, w: cssW - 16, h: 215 }
          : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.36), h: cssH - 24 };
        const rightRect = isCompact
          ? { x: 8, y: 233, w: cssW - 16, h: 289 }
          : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

        // Left: Glowing Radiating Star / Blackbody Sphere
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
        ctx.fillText('BLACKBODY PHOTOSPHERE', leftRect.x + 12, leftRect.y + 18);

        const starCx = leftRect.x + leftRect.w * 0.5;
        const starCy = leftRect.y + leftRect.h * 0.52;
        const starR = isCompact ? 42 : 54;

        // Soft outer corona
        const corona = ctx.createRadialGradient(starCx, starCy, starR * 0.6, starCx, starCy, starR * 1.9);
        corona.addColorStop(0, bbAppearance.glow);
        corona.addColorStop(0.55, `${bbAppearance.glow}44`);
        corona.addColorStop(1, 'rgba(7,12,24,0)');
        ctx.fillStyle = corona;
        ctx.beginPath();
        ctx.arc(starCx, starCy, starR * 1.9, 0, Math.PI * 2);
        ctx.fill();

        const starCoreGrad = ctx.createRadialGradient(starCx - starR * 0.25, starCy - starR * 0.25, 4, starCx, starCy, starR);
        starCoreGrad.addColorStop(0, '#ffffff');
        starCoreGrad.addColorStop(0.55, bbAppearance.core);
        starCoreGrad.addColorStop(1, bbAppearance.glow);
        ctx.fillStyle = starCoreGrad;
        ctx.beginPath();
        ctx.arc(starCx, starCy, starR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`T = ${bbTempK} K`, starCx, leftRect.y + leftRect.h - 24);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 9px Inter, system-ui, sans-serif';
        ctx.fillText(bbAppearance.label, starCx, leftRect.y + leftRect.h - 10);

        // Right: Live Planck Spectrum + Visible Light VIBGYOR Band
        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(rightRect.x, rightRect.y, rightRect.w, rightRect.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          isCompact ? 'PLANCK SPECTRUM & WIEN λ_m' : 'BLACKBODY SPECTRAL INTENSITY & WIEN PEAK SHIFT (λ_m = b / T)',
          rightRect.x + 12,
          rightRect.y + 18,
        );

        const gx = rightRect.x + 36;
        const gy = rightRect.y + 42;
        const gw = rightRect.w - 54;
        const gh = rightRect.h - 78;

        const MIN_NM = 150;
        const MAX_NM = 2000;
        const nmToX = (nm: number) => gx + ((nm - MIN_NM) / (MAX_NM - MIN_NM)) * gw;

        // Visible VIBGYOR rainbow vertical band (380..750 nm)
        const vX1 = nmToX(380);
        const vX2 = nmToX(750);
        const visGrad = ctx.createLinearGradient(vX1, 0, vX2, 0);
        visGrad.addColorStop(0, 'rgba(139,92,246,0.28)');
        visGrad.addColorStop(0.28, 'rgba(59,130,246,0.28)');
        visGrad.addColorStop(0.55, 'rgba(16,185,129,0.28)');
        visGrad.addColorStop(0.78, 'rgba(234,179,8,0.28)');
        visGrad.addColorStop(1, 'rgba(239,68,68,0.28)');
        ctx.fillStyle = visGrad;
        ctx.fillRect(vX1, gy, vX2 - vX1, gh);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 8px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VIS', (vX1 + vX2) * 0.5, gy + 11);

        // Axes
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        // Exact dimensionless Planck spectral shape B_lambda(nm, T) normalized cleanly to its peak height scaled subtly by (T/10000)^0.45
        // Peak occurs cleanly at x = hc / (lambda * kB * T) = 4.96511423 -> hc/kB = 1.4388e7 nm*K
        const HCB_NM_K = 1.4388e7;
        const planckVal = (nm: number, T: number) => {
          const x = HCB_NM_K / (nm * T);
          if (x > 60) return 0;
          return 1 / (Math.pow(nm, 5) * (Math.exp(x) - 1));
        };
        const peakVal = planckVal(lambdaPeakNm, bbTempK);
        const heightGain = 0.28 + 0.66 * Math.pow((bbTempK - 2000) / 8000, 0.55);

        ctx.strokeStyle = bbAppearance.core;
        ctx.lineWidth = 3;
        ctx.beginPath();
        const samples = 110;
        for (let i = 0; i <= samples; i++) {
          const nm = MIN_NM + ((MAX_NM - MIN_NM) * i) / samples;
          const normI = (planckVal(nm, bbTempK) / peakVal) * heightGain;
          const px = nmToX(nm);
          const py = gy + gh - normI * gh;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Vertical Wien Peak Marker line
        const peakX = Math.max(gx, Math.min(gx + gw, nmToX(lambdaPeakNm)));
        const peakY = gy + gh - heightGain * gh;
        ctx.strokeStyle = '#fde047';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(peakX, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(peakX, peakY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fde68a';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = peakX > gx + gw * 0.62 ? 'right' : 'left';
        ctx.fillText(`λ_m = ${lambdaPeakNm.toFixed(0)} nm`, peakX + (peakX > gx + gw * 0.62 ? -8 : 8), Math.max(gy + 20, peakY + 4));

        // Ticks
        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        for (const nmTick of [400, 800, 1200, 1600]) {
          ctx.fillText(`${nmTick}`, nmToX(nmTick), gy + gh + 13);
        }
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 9px Inter, system-ui, sans-serif';
        ctx.fillText('Wavelength λ (nm)', gx + gw * 0.5, rightRect.y + rightRect.h - 6);
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      clockSec += dt;
      drawTab2();
      if (!prefersReducedMotion && t2Sub === 'conduction') {
        rafId = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(drawTab2);
    ro.observe(wrap);
    drawTab2();
    if (!prefersReducedMotion && t2Sub === 'conduction') {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [
    activeTab,
    t2Sub,
    prefersReducedMotion,
    mat1Key,
    mat2Key,
    l1Cm,
    l2Cm,
    t1HotC,
    t2ColdC,
    k1,
    k2,
    tJunctionC,
    bbTempK,
    lambdaPeakNm,
    bbAppearance,
  ]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Header */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Phase-Change Heating Curve, Composite Slab Conduction &amp; Blackbody Radiation Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 10 • Heating Curve (−20°C → 130°C), Series Slab T(x) Profile &amp; Wien–Stefan Spectra
          </p>
        </div>

        {/* Main 2-Tab Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('heating')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'heating'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Phase-Change Heating Curve
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('transfer')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'transfer'
                ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Conduction &amp; Blackbody
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: PHASE-CHANGE HEATING CURVE
         ===================================================================== */}
      {activeTab === 'heating' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Phase Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac(0.0);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 border border-sky-400/40 text-sky-200 hover:bg-sky-500/25 cursor-pointer"
            >
              Start Ice (−20°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac((Q_ICE_WARM + Q_MELT * 0.5) / Q_PER_KG_TOTAL);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
            >
              Jump to Melting Plateau (0°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac((Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL * 0.45) / Q_PER_KG_TOTAL);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 border border-rose-400/40 text-rose-200 hover:bg-rose-500/25 cursor-pointer"
            >
              Jump to Boiling Plateau (100°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac((Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL + 40) / Q_PER_KG_TOTAL);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-400/40 text-amber-200 hover:bg-amber-500/25 cursor-pointer"
            >
              Superheated Steam (120°C)
            </button>
          </div>

          {/* Sliders & Action Buttons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
            <div className="lg:col-span-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Mass m</span>
                <span className="font-mono text-cyan-300 font-bold">{massKg.toFixed(2)} kg</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.05}
                value={massKg}
                aria-label="Sample mass in kg"
                onChange={(e) => setMassKg(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
            <div className="lg:col-span-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Heater Power P</span>
                <span className="font-mono text-amber-300 font-bold">{powerW} W</span>
              </div>
              <input
                type="range"
                min={500}
                max={2000}
                step={100}
                value={powerW}
                aria-label="Heater power in Watts"
                onChange={(e) => setPowerW(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div className="lg:col-span-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Heat Progress Q</span>
                <span className="font-mono text-emerald-300 font-bold">{Math.round(heatFrac * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={heatFrac * 100}
                aria-label="Heat progress percentage"
                onChange={(e) => {
                  setIsHeating(false);
                  setHeatFrac(Number(e.target.value) / 100);
                }}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
            <div className="lg:col-span-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (heatFrac >= 0.995) setHeatFrac(0);
                  setIsHeating((v) => !v);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
              >
                {isHeating ? 'Pause Heating' : 'Heat / Pause'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsHeating(false);
                  setHeatFrac(0);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div ref={heatingWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={heatingCanvasRef} className="block w-full" />
          </div>

          {/* 5 Telemetry Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Temperature</span> T
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-white">
                {hState.tempC.toFixed(1)}°C ({tempKelvin.toFixed(1)} K)
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Total Heat</span> Q
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                {currentQKJ.toFixed(1)} kJ
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Active Phase</span>
              </div>
              <div className={`mt-1 text-xs sm:text-sm font-bold font-mono ${hState.isLatent ? 'text-amber-300' : 'text-emerald-300'}`}>
                {hState.phase}
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Elapsed Time</span> t
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                {elapsedSec.toFixed(0)} s
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Phase Fraction</span>
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-amber-200">
                {hState.tempC <= 0
                  ? `${Math.round(hState.meltFraction * 100)}% Melted`
                  : hState.tempC < 100
                    ? '100% Liquid'
                    : `${Math.round(hState.vaporFraction * 100)}% Vaporised`}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: COMPOSITE SLAB CONDUCTION & BLACKBODY SPECTRUM
         ===================================================================== */}
      {activeTab === 'transfer' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT2Sub('conduction')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'conduction'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Composite Slab Conduction
              </button>
              <button
                type="button"
                onClick={() => setT2Sub('blackbody')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'blackbody'
                    ? 'bg-rose-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Blackbody Spectrum (Wien &amp; Stefan)
              </button>
            </div>
          </div>

          {t2Sub === 'conduction' ? (
            <div className="space-y-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {/* Slab 1 Controls */}
                <div className="space-y-2 border border-slate-800 rounded-lg p-2.5 bg-slate-950/50">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-rose-300">Slab 1:</span>
                    {(Object.keys(SLAB_MATERIALS) as SlabMatKey[]).map((mk) => (
                      <button
                        key={mk}
                        type="button"
                        onClick={() => setMat1Key(mk)}
                        className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                          mat1Key === mk
                            ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        {SLAB_MATERIALS[mk].name}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Length L₁</span>
                        <span className="font-mono text-cyan-300 font-bold">{l1Cm} cm</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={25}
                        step={1}
                        value={l1Cm}
                        aria-label="Slab 1 thickness L1 in cm"
                        onChange={(e) => setL1Cm(Number(e.target.value))}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Hot Wall T₁</span>
                        <span className="font-mono text-rose-300 font-bold">{t1HotC}°C</span>
                      </div>
                      <input
                        type="range"
                        min={100}
                        max={400}
                        step={10}
                        value={t1HotC}
                        aria-label="Hot wall temperature T1 in Celsius"
                        onChange={(e) => setT1HotC(Number(e.target.value))}
                        className="w-full accent-rose-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Slab 2 Controls */}
                <div className="space-y-2 border border-slate-800 rounded-lg p-2.5 bg-slate-950/50">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-sky-300">Slab 2:</span>
                    {(Object.keys(SLAB_MATERIALS) as SlabMatKey[]).map((mk) => (
                      <button
                        key={mk}
                        type="button"
                        onClick={() => setMat2Key(mk)}
                        className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                          mat2Key === mk
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        {SLAB_MATERIALS[mk].name}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Length L₂</span>
                        <span className="font-mono text-cyan-300 font-bold">{l2Cm} cm</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={25}
                        step={1}
                        value={l2Cm}
                        aria-label="Slab 2 thickness L2 in cm"
                        onChange={(e) => setL2Cm(Number(e.target.value))}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Cold Wall T₂</span>
                        <span className="font-mono text-sky-300 font-bold">{t2ColdC}°C</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={80}
                        step={5}
                        value={t2ColdC}
                        aria-label="Cold wall temperature T2 in Celsius"
                        onChange={(e) => setT2ColdC(Number(e.target.value))}
                        className="w-full accent-sky-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
              <div className="lg:col-span-7 flex flex-wrap gap-1.5">
                {[
                  { label: 'Tungsten Bulb (2800 K)', val: 2800 },
                  { label: 'Red Giant (3500 K)', val: 3500 },
                  { label: 'The Sun (5800 K)', val: 5800 },
                  { label: 'Blue Star Sirius (9500 K)', val: 9500 },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setBbTempK(preset.val)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      bbTempK === preset.val
                        ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="lg:col-span-5 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Blackbody Temp T</span>
                  <span className="font-mono text-amber-300 font-bold">{bbTempK} K</span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={10000}
                  step={100}
                  value={bbTempK}
                  aria-label="Blackbody temperature in Kelvin"
                  onChange={(e) => setBbTempK(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Tab 2 Shared Canvas */}
          <div ref={transferWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={transferCanvasRef} className="block w-full" />
          </div>

          {/* 5 Telemetry Cards */}
          {t2Sub === 'conduction' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Junction Temp</span> T_J
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {tJunctionC.toFixed(1)}°C
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Thermal Res</span> R_th1
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-rose-300">
                  {rTh1.toFixed(2)} K/W
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Thermal Res</span> R_th2
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                  {rTh2.toFixed(2)} K/W
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Equivalent</span> K_eq
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {kEqSeries.toFixed(2)} W/m·K
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Heat Current</span> H
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                  {heatCurrentW.toFixed(1)} W
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Peak Wavelength</span> λ_m
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {lambdaPeakNm.toFixed(0)} nm
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Stefan</span> (T/T_Sun)⁴
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                  {stefanRatioSun.toFixed(2)}× Sun
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Emitted Flux</span> σT⁴
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {stefanFluxMWm2.toFixed(2)} MW/m²
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Spectral Band</span>
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-white">
                  {lambdaPeakNm < 380 ? 'Ultraviolet' : lambdaPeakNm <= 750 ? 'Visible' : 'Infrared'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Appearance</span>
                </div>
                <div className="mt-1 text-xs font-bold font-mono text-sky-200">
                  {bbAppearance.label}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
