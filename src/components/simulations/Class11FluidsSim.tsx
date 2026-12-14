import React, { useEffect, useMemo, useRef, useState } from 'react';

type FluidsTab = 'bernoulli' | 'viscous';
type Tab1SubMode = 'pipe' | 'torricelli';
type Tab2SubMode = 'stokes' | 'capillary';
type PipeFluidKey = 'water' | 'oil';
type StokesFluidKey = 'glycerine' | 'castor' | 'water';
type SphereMatKey = 'aluminium' | 'steel' | 'copper';
type CapillaryLiquidKey = 'water' | 'ethanol' | 'neutral' | 'mercury';

const PIPE_FLUIDS: Record<PipeFluidKey, { name: string; rho: number; color: string }> = {
  water: { name: 'Water (1000 kg/m³)', rho: 1000, color: '#38bdf8' },
  oil: { name: 'Light Oil (850 kg/m³)', rho: 850, color: '#fbbf24' },
};

const STOKES_FLUIDS: Record<
  StokesFluidKey,
  { name: string; eta: number; rhoFluid: number; tint: string; colBg: string }
> = {
  glycerine: {
    name: 'Glycerine (η = 0.95 Pa·s)',
    eta: 0.95,
    rhoFluid: 1260,
    tint: '#f59e0b',
    colBg: 'rgba(245,158,11,0.14)',
  },
  castor: {
    name: 'Castor Oil (η = 0.65 Pa·s)',
    eta: 0.65,
    rhoFluid: 960,
    tint: '#eab308',
    colBg: 'rgba(234,179,8,0.12)',
  },
  water: {
    name: 'Water (η = 0.001 Pa·s)',
    eta: 0.001,
    rhoFluid: 1000,
    tint: '#38bdf8',
    colBg: 'rgba(56,189,248,0.14)',
  },
};

const SPHERE_MATERIALS: Record<SphereMatKey, { name: string; rho: number; color: string }> = {
  aluminium: { name: 'Aluminium (2700)', rho: 2700, color: '#cbd5e1' },
  steel: { name: 'Steel (7850)', rho: 7850, color: '#94a3b8' },
  copper: { name: 'Copper (8900)', rho: 8900, color: '#f59e0b' },
};

const CAPILLARY_LIQUIDS: Record<
  CapillaryLiquidKey,
  { name: string; s: number; rho: number; thetaDeg: number; color: string }
> = {
  water: { name: 'Pure Water (θ = 0°)', s: 0.073, rho: 1000, thetaDeg: 0, color: '#38bdf8' },
  ethanol: { name: 'Ethanol (θ = 15°)', s: 0.022, rho: 789, thetaDeg: 15, color: '#2dd4bf' },
  neutral: { name: 'Neutral Silver (θ = 90°)', s: 0.073, rho: 1000, thetaDeg: 90, color: '#818cf8' },
  mercury: { name: 'Mercury (θ = 140°)', s: 0.465, rho: 13600, thetaDeg: 140, color: '#cbd5e1' },
};

function drawForceArrow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y1: number,
  y2: number,
  color: string,
  width = 2.4,
) {
  if (Math.abs(y2 - y1) < 3) return;
  const dir = y2 > y1 ? 1 : -1;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y1);
  ctx.lineTo(x, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, y2 + dir * 3);
  ctx.lineTo(x - 4.5, y2 - dir * 5);
  ctx.lineTo(x + 4.5, y2 - dir * 5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

interface TracerParticle {
  u: number; // normalized [0, 1] x-position along pipe
  lane: number; // normalized [-0.75, 0.75] radial streamline fraction
}

export const Class11FluidsSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FluidsTab>('bernoulli');

  // === TAB 1 STATE ===
  const [t1Sub, setT1Sub] = useState<Tab1SubMode>('pipe');
  const [pipeFluidKey, setPipeFluidKey] = useState<PipeFluidKey>('water');
  const [r1Cm, setR1Cm] = useState<number>(6.0);
  const [r2Cm, setR2Cm] = useState<number>(3.0);
  const [v1Ms, setV1Ms] = useState<number>(1.8);

  // Torricelli Tank State (H = 10 m)
  const TANK_H = 10.0;
  const [orificeDepthM, setOrificeDepthM] = useState<number>(5.0);
  const [compareSymJet, setCompareSymJet] = useState<boolean>(true);

  const bernoulliWrapRef = useRef<HTMLDivElement | null>(null);
  const bernoulliCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // === TAB 2 STATE ===
  const [t2Sub, setT2Sub] = useState<Tab2SubMode>('stokes');
  const [stokesFluidKey, setStokesFluidKey] = useState<StokesFluidKey>('glycerine');
  const [sphereMatKey, setSphereMatKey] = useState<SphereMatKey>('steel');
  const [sphereRadiusMm, setSphereRadiusMm] = useState<number>(2.0);
  const [isFalling, setIsFalling] = useState<boolean>(true);
  const [simTauProgress, setSimTauProgress] = useState<number>(0); // continuous 0..5.2 tau
  const [simTracePts, setSimTracePts] = useState<Array<{ u: number; vFrac: number }>>([{ u: 0, vFrac: 0 }]);

  // Capillary State
  const [capLiquidKey, setCapLiquidKey] = useState<CapillaryLiquidKey>('water');
  const [tubeRadiusMm, setTubeRadiusMm] = useState<number>(0.40);
  const [insufficientTrap, setInsufficientTrap] = useState<boolean>(false);

  const viscousWrapRef = useRef<HTMLDivElement | null>(null);
  const viscousCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Derived Physics: Tab 1 (Continuity & Bernoulli Pipe)
  const pipeFluid = PIPE_FLUIDS[pipeFluidKey];
  const area1Cm2 = Math.PI * r1Cm * r1Cm;
  const area2Cm2 = Math.PI * r2Cm * r2Cm;
  const flowRateLs = (area1Cm2 * 1e-4 * v1Ms) * 1000; // Litres/s
  const v2Ms = v1Ms * Math.pow(r1Cm / r2Cm, 2);
  const q1KPa = (0.5 * pipeFluid.rho * v1Ms * v1Ms) / 1000;
  const q2KPa = (0.5 * pipeFluid.rho * v2Ms * v2Ms) / 1000;
  // Base upstream inlet gauge pressure chosen generously so P2 stays clean & positive across typical constrictions
  const p1GaugeKPa = 42.0;
  const bernoulliConstKPa = p1GaugeKPa + q1KPa;
  const p2GaugeKPa = bernoulliConstKPa - q2KPa;

  // Derived Physics: Tab 1 (Torricelli)
  const effV = Math.sqrt(2 * 9.8 * orificeDepthM);
  const effFallT = Math.sqrt((2 * (TANK_H - orificeDepthM)) / 9.8);
  const effRangeM = 2 * Math.sqrt(orificeDepthM * (TANK_H - orificeDepthM));
  const symDepthM = TANK_H - orificeDepthM;

  // Derived Physics: Tab 2 (Stokes' Law)
  const stFluid = STOKES_FLUIDS[stokesFluidKey];
  const spMat = SPHERE_MATERIALS[sphereMatKey];
  const aM = sphereRadiusMm * 1e-3;
  const sphereVolM3 = (4 / 3) * Math.PI * Math.pow(aM, 3);
  const mgNewton = sphereVolM3 * spMat.rho * 9.8;
  const fbNewton = sphereVolM3 * stFluid.rhoFluid * 9.8;
  const a0Ms2 = 9.8 * (1 - stFluid.rhoFluid / spMat.rho);
  const vtMs = (2 * aM * aM * (spMat.rho - stFluid.rhoFluid) * 9.8) / (9 * stFluid.eta);
  const tauSec = vtMs / Math.max(0.01, a0Ms2);
  const curVFraction = 1 - Math.exp(-simTauProgress);
  const curVMs = vtMs * curVFraction;
  const curDragNewton = (mgNewton - fbNewton) * curVFraction;
  const terminalReached = simTauProgress >= 4.0;

  // Derived Physics: Tab 2 (Capillary Rise / Fall)
  const capLiq = CAPILLARY_LIQUIDS[capLiquidKey];
  const tubeAM = tubeRadiusMm * 1e-3;
  const cosTheta = Math.cos((capLiq.thetaDeg * Math.PI) / 180);
  const naturalHeightM = (2 * capLiq.s * cosTheta) / (capLiq.rho * 9.8 * tubeAM);
  const naturalHeightMm = naturalHeightM * 1000;
  const effectiveClippedMm =
    insufficientTrap && naturalHeightMm > 0 ? naturalHeightMm * 0.45 : naturalHeightMm;
  const meniscusRadiusMm =
    capLiq.thetaDeg === 90
      ? Infinity
      : insufficientTrap && naturalHeightMm > 0
        ? (tubeRadiusMm / Math.max(0.05, Math.abs(cosTheta))) * (naturalHeightMm / effectiveClippedMm)
        : tubeRadiusMm / Math.max(0.05, Math.abs(cosTheta));
  const laplaceDeltaPPa =
    capLiq.thetaDeg === 90 || !Number.isFinite(meniscusRadiusMm)
      ? 0
      : (2 * capLiq.s) / (meniscusRadiusMm * 1e-3);

  // Refs for Tab 1 60 FPS particles & droplets
  const pipeParticlesRef = useRef<TracerParticle[]>(
    Array.from({ length: 44 }, (_, i) => ({
      u: (i * 0.023) % 1,
      lane: ((i % 5) - 2) * 0.34,
    })),
  );

  const tab1ParamsRef = useRef({
    t1Sub,
    r1Cm,
    r2Cm,
    v1Ms,
    v2Ms,
    pipeFluid,
    p1GaugeKPa,
    p2GaugeKPa,
    q1KPa,
    q2KPa,
    bernoulliConstKPa,
    orificeDepthM,
    compareSymJet,
    effV,
    effRangeM,
    symDepthM,
    TANK_H,
  });
  tab1ParamsRef.current = {
    t1Sub,
    r1Cm,
    r2Cm,
    v1Ms,
    v2Ms,
    pipeFluid,
    p1GaugeKPa,
    p2GaugeKPa,
    q1KPa,
    q2KPa,
    bernoulliConstKPa,
    orificeDepthM,
    compareSymJet,
    effV,
    effRangeM,
    symDepthM,
    TANK_H,
  };

  // =========================================================================
  // TAB 1 CANVAS LOOP (BERNOULLI PIPE / TORRICELLI TANK)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'bernoulli') return;
    const wrap = bernoulliWrapRef.current;
    const canvas = bernoulliCanvasRef.current;
    if (!wrap || !canvas) return;

    let rafId = 0;
    let lastTs = performance.now();
    let jetPhase = 0;

    const drawTab1 = (dtSec: number) => {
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
      const cur = tab1ParamsRef.current;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      if (cur.t1Sub === 'pipe') {
        const leftRect = isCompact
          ? { x: 8, y: 8, w: cssW - 16, h: 280 }
          : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.62), h: cssH - 24 };
        const rightRect = isCompact
          ? { x: 8, y: 298, w: cssW - 16, h: 224 }
          : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

        // Left panel: Tapered pipe + standpipes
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
          isCompact ? 'CONTINUITY & BERNOULLI PIPE' : 'CONTINUITY & BERNOULLI CONSTRICTED PIPE (A₁v₁ = A₂v₂)',
          leftRect.x + 12,
          leftRect.y + 18,
        );

        const pipeX0 = leftRect.x + 22;
        const pipeW = leftRect.w - 44;
        const pipeMidY = leftRect.y + leftRect.h * 0.68;

        const rScale = isCompact ? 5.2 : 6.4;
        const halfH1 = cur.r1Cm * rScale;
        const halfH2 = cur.r2Cm * rScale;

        const halfRadiusAt = (u: number): number => {
          // Smooth bell-shaped constriction centered at u = 0.52 (with entrance zone [0, 0.28], throat around 0.52)
          const t = Math.exp(-Math.pow((u - 0.52) / 0.145, 2));
          return halfH1 + (halfH2 - halfH1) * t;
        };

        // Piezometer Standpipes at Section 1 (u = 0.18) and Throat Section 2 (u = 0.52)
        const xSec1 = pipeX0 + 0.18 * pipeW;
        const xSec2 = pipeX0 + 0.52 * pipeW;
        const pipeTop1 = pipeMidY - halfRadiusAt(0.18);
        const pipeTop2 = pipeMidY - halfRadiusAt(0.52);

        const standTopY = leftRect.y + 42;
        const maxColH1 = Math.max(36, pipeTop1 - standTopY);
        const maxColH2 = Math.max(36, pipeTop2 - standTopY);

        const maxGaugeScale = 60.0;
        const colFrac1 = Math.max(0.04, Math.min(0.95, cur.p1GaugeKPa / maxGaugeScale));
        const colFrac2 = Math.max(0.0, Math.min(0.95, cur.p2GaugeKPa / maxGaugeScale));

        // Draw Standpipe 1 & 2 glass tubes + liquid columns
        const drawStandpipe = (
          sx: number,
          pTopY: number,
          colFrac: number,
          maxH: number,
          label: string,
          kPaVal: number,
          accent: string,
        ) => {
          const tubeW = 14;
          ctx.fillStyle = '#070c18';
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.rect(sx - tubeW / 2, standTopY, tubeW, pTopY - standTopY);
          ctx.fill();
          ctx.stroke();

          const fillH = Math.max(2, maxH * colFrac);
          ctx.fillStyle = accent;
          ctx.fillRect(sx - tubeW / 2 + 1.5, pTopY - fillH, tubeW - 3, fillH);

          // Pill badge above column
          ctx.fillStyle = accent;
          ctx.font = isCompact ? '700 8.5px "JetBrains Mono", monospace' : '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          const lbl = kPaVal < 0 ? `${label}: Suction` : `${label}=${kPaVal.toFixed(1)}kPa`;
          ctx.fillText(lbl, sx, standTopY - 6);
        };

        drawStandpipe(xSec1, pipeTop1, colFrac1, maxColH1, 'P₁', cur.p1GaugeKPa, '#38bdf8');
        drawStandpipe(xSec2, pipeTop2, colFrac2, maxColH2, 'P₂', cur.p2GaugeKPa, cur.p2GaugeKPa < 0 ? '#fb7185' : '#f59e0b');

        // Draw smooth glass pipe body
        ctx.beginPath();
        const segs = 64;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const px = pipeX0 + u * pipeW;
          const py = pipeMidY - halfRadiusAt(u);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        for (let i = segs; i >= 0; i--) {
          const u = i / segs;
          const px = pipeX0 + u * pipeW;
          const py = pipeMidY + halfRadiusAt(u);
          ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = cur.pipeFluid.color === '#38bdf8' ? 'rgba(14,116,144,0.34)' : 'rgba(217,119,6,0.28)';
        ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Subtle streamline guides inside pipe
        ctx.strokeStyle = 'rgba(148,163,184,0.24)';
        ctx.lineWidth = 1;
        for (const lane of [-0.55, 0, 0.55]) {
          ctx.beginPath();
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const px = pipeX0 + u * pipeW;
            const py = pipeMidY + lane * halfRadiusAt(u);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        // Advance and draw glowing tracer particles
        const parts = pipeParticlesRef.current;
        for (let i = 0; i < parts.length; i++) {
          const pt = parts[i];
          const rAt = halfRadiusAt(pt.u);
          const vRatio = Math.pow(halfH1 / Math.max(8, rAt), 2);
          if (!prefersReducedMotion) {
            pt.u += dtSec * 0.14 * cur.v1Ms * Math.min(7.5, vRatio);
            if (pt.u > 1) pt.u -= 1;
          }
          const px = pipeX0 + pt.u * pipeW;
          const py = pipeMidY + pt.lane * rAt;
          const fastGlow = vRatio > 1.8;
          ctx.fillStyle = fastGlow ? '#fde047' : '#e0f2fe';
          ctx.beginPath();
          ctx.ellipse(px, py, fastGlow ? 4.2 : 2.8, 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Section labels under pipe
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`v₁=${cur.v1Ms.toFixed(1)} m/s`, xSec1, pipeMidY + halfH1 + 18);
        ctx.fillStyle = '#fde047';
        ctx.fillText(`v₂=${cur.v2Ms.toFixed(1)} m/s`, xSec2, pipeMidY + halfH2 + 18);

        // Right panel: Bernoulli Total Energy Stacked Bars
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
          isCompact ? 'BERNOULLI: P + ½ρv² = CONST' : 'BERNOULLI ENERGY (P + ½ρv² = CONST)',
          rightRect.x + 12,
          rightRect.y + 18,
        );

        const gx = rightRect.x + 16;
        const gw = rightRect.w - 32;
        const scaleMax = Math.max(52, cur.bernoulliConstKPa * 1.12);
        const barColW = Math.min(54, Math.floor((gw - 40) / 2));
        const maxBarH = rightRect.h - 104;
        const barBaseY = rightRect.y + rightRect.h - 40;

        const drawEnergyStack = (cx: number, title: string, staticVal: number, dynVal: number) => {
          const clampedStatic = Math.max(0, staticVal);
          const statH = (clampedStatic / scaleMax) * maxBarH;
          const dynH = Math.min(maxBarH - 6, (dynVal / scaleMax) * maxBarH);

          // Static pressure (cyan bottom)
          ctx.fillStyle = '#0284c7';
          ctx.fillRect(cx - barColW / 2, barBaseY - statH, barColW, statH);
          // Dynamic pressure (amber top)
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(cx - barColW / 2, barBaseY - statH - dynH, barColW, dynH);
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(cx - barColW / 2, barBaseY - statH - dynH, barColW, statH + dynH);

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '700 9.5px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(title, cx, barBaseY + 14);
          ctx.fillStyle = '#cbd5e1';
          ctx.font = '600 8.5px "JetBrains Mono", monospace';
          ctx.fillText(`Σ=${(clampedStatic + dynVal).toFixed(1)}kPa`, cx, barBaseY + 27);
        };

        drawEnergyStack(gx + gw * 0.28, 'Inlet (1)', cur.p1GaugeKPa, cur.q1KPa);
        drawEnergyStack(gx + gw * 0.72, 'Throat (2)', cur.p2GaugeKPa, cur.q2KPa);

        // Legend at top of right card
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(rightRect.x + 14, rightRect.y + 30, 10, 10);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 9px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Static P', rightRect.x + 28, rightRect.y + 39);

        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(rightRect.x + (isCompact ? 92 : 102), rightRect.y + 30, 10, 10);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText('Dynamic ½ρv²', rightRect.x + (isCompact ? 106 : 116), rightRect.y + 39);
      } else {
        // === SUB-MODE B: TORRICELLI'S LAW WATER TANK ===
        if (!prefersReducedMotion) jetPhase = (jetPhase + dtSec * 1.4) % 1;

        const padX = isCompact ? 10 : 16;
        const padY = 12;
        ctx.fillStyle = '#0b1222';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(padX, padY, cssW - padX * 2, cssH - 24, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = isCompact ? '700 9px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          isCompact ? "TORRICELLI'S LAW (v = √2gh)" : "TORRICELLI'S LAW TANK • SPEED OF EFFLUX v = √(2gh) & SYMMETRIC RANGE",
          padX + 12,
          padY + 20,
        );

        const groundY = cssH - 44;
        const tankTopY = padY + 42;
        const tankHpx = groundY - tankTopY;
        const tankX = padX + 26;
        const tankW = isCompact ? 62 : 96;
        const rulerX0 = tankX + tankW;
        const maxRangePlotM = 11.2;
        const pxPerM_X = (cssW - padX - 18 - rulerX0) / maxRangePlotM;
        const pxPerM_Y = tankHpx / cur.TANK_H;

        // Water tank fill
        ctx.fillStyle = 'rgba(14,116,144,0.45)';
        ctx.fillRect(tankX, tankTopY, tankW, tankHpx);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tankX, tankTopY);
        ctx.lineTo(tankX, groundY);
        ctx.lineTo(tankX + tankW, groundY);
        ctx.moveTo(tankX + tankW, tankTopY);
        ctx.lineTo(tankX + tankW, groundY);
        ctx.stroke();

        // Water top surface ripple line
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(tankX, tankTopY);
        ctx.lineTo(tankX + tankW, tankTopY);
        ctx.stroke();

        // Ground ruler
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tankX - 10, groundY);
        ctx.lineTo(cssW - padX - 10, groundY);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        for (let m = 0; m <= 10; m += 2) {
          const rx = rulerX0 + m * pxPerM_X;
          ctx.beginPath();
          ctx.moveTo(rx, groundY);
          ctx.lineTo(rx, groundY + 5);
          ctx.stroke();
          ctx.fillText(`${m}m`, rx, groundY + 16);
        }

        // Helper to draw parabolic water stream
        const drawJetStream = (depthM: number, isGhost: boolean) => {
          const orifY = tankTopY + depthM * pxPerM_Y;
          const v0 = Math.sqrt(2 * 9.8 * depthM);
          const tFlight = Math.sqrt((2 * (cur.TANK_H - depthM)) / 9.8);
          const steps = 36;

          ctx.strokeStyle = isGhost ? 'rgba(167,139,250,0.65)' : '#22d3ee';
          ctx.lineWidth = isGhost ? 2 : 3.2;
          if (isGhost) ctx.setLineDash([5, 4]);
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const t = (tFlight * i) / steps;
            const xm = v0 * t;
            const ym = depthM + 0.5 * 9.8 * t * t;
            const px = rulerX0 + xm * pxPerM_X;
            const py = tankTopY + ym * pxPerM_Y;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          // Animated droplets along primary jet
          if (!isGhost) {
            ctx.fillStyle = '#e0f2fe';
            for (let k = 0; k < 6; k++) {
              const frac = (k / 6 + jetPhase * 0.5) % 1;
              const t = tFlight * frac;
              const px = rulerX0 + v0 * t * pxPerM_X;
              const py = tankTopY + (depthM + 0.5 * 9.8 * t * t) * pxPerM_Y;
              ctx.beginPath();
              ctx.arc(px, py, 2.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Orifice marker on tank wall
          ctx.fillStyle = isGhost ? '#a78bfa' : '#fde047';
          ctx.beginPath();
          ctx.arc(rulerX0, orifY, isGhost ? 3.5 : 4.8, 0, Math.PI * 2);
          ctx.fill();
        };

        if (cur.compareSymJet && Math.abs(cur.orificeDepthM - cur.TANK_H / 2) > 0.25) {
          drawJetStream(cur.symDepthM, true);
        }
        drawJetStream(cur.orificeDepthM, false);

        // Depth h brace inside tank
        const orifMainY = tankTopY + cur.orificeDepthM * pxPerM_Y;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tankX + tankW * 0.45, tankTopY);
        ctx.lineTo(tankX + tankW * 0.45, orifMainY);
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`h=${cur.orificeDepthM.toFixed(1)}m`, tankX + tankW * 0.45, (tankTopY + orifMainY) * 0.5);

        // Ground impact marker
        const hitX = rulerX0 + cur.effRangeM * pxPerM_X;
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(hitX, groundY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6ee7b7';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = hitX > cssW - 60 ? 'right' : 'center';
        ctx.fillText(`R = ${cur.effRangeM.toFixed(2)} m`, hitX, groundY - 12);
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      drawTab1(dt);
      if (tab1ParamsRef.current.t1Sub === 'pipe' || tab1ParamsRef.current.t1Sub === 'torricelli') {
        if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(() => drawTab1(0));
    ro.observe(wrap);
    drawTab1(0);
    if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, t1Sub, prefersReducedMotion, pipeFluidKey, r1Cm, r2Cm, v1Ms, orificeDepthM, compareSymJet]);

  // =========================================================================
  // TAB 2 STOKES ANIMATION LOOP (0 -> 5 tau)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'viscous' || t2Sub !== 'stokes' || !isFalling) return;
    if (prefersReducedMotion) {
      const pts = Array.from({ length: 30 }, (_, i) => {
        const u = (5.0 * i) / 29;
        return { u, vFrac: 1 - Math.exp(-u) };
      });
      setSimTauProgress(5.0);
      setSimTracePts(pts);
      setIsFalling(false);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let localU = simTauProgress;

    const stepFall = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      // Complete 0 -> 5.0 tau cleanly over ~4.0 seconds
      localU = Math.min(5.0, localU + dt * 1.25);
      setSimTauProgress(localU);
      setSimTracePts((prev) => {
        const last = prev[prev.length - 1];
        if (!last || localU - last.u >= 0.08 || localU >= 5.0) {
          return [...prev, { u: localU, vFrac: 1 - Math.exp(-localU) }];
        }
        return prev;
      });
      if (localU < 5.0) {
        rafId = requestAnimationFrame(stepFall);
      } else {
        setIsFalling(false);
      }
    };

    rafId = requestAnimationFrame(stepFall);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, t2Sub, isFalling, prefersReducedMotion]);

  const handleRestartDrop = () => {
    setSimTauProgress(0);
    setSimTracePts([{ u: 0, vFrac: 0 }]);
    setIsFalling(true);
  };

  const handleResetDrop = () => {
    setIsFalling(false);
    setSimTauProgress(0);
    setSimTracePts([{ u: 0, vFrac: 0 }]);
  };

  // =========================================================================
  // TAB 2 CANVAS DRAW (STOKES COLUMN + v(t) GRAPH OR CAPILLARY MENISCUS)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'viscous') return;
    const wrap = viscousWrapRef.current;
    const canvas = viscousCanvasRef.current;
    if (!wrap || !canvas) return;

    const drawTab2 = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.floor(rect.width));
      const isCompact = cssW < 560;
      const cssH = isCompact ? 540 : 390;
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

      if (t2Sub === 'stokes') {
        const leftRect = isCompact
          ? { x: 8, y: 8, w: cssW - 16, h: 255 }
          : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.42), h: cssH - 24 };
        const rightRect = isCompact
          ? { x: 8, y: 273, w: cssW - 16, h: 259 }
          : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

        // Left Panel: Graduated Fluid Jar & Falling Sphere with Forces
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
        ctx.fillText('VISCOUS FLUID COLUMN', leftRect.x + 12, leftRect.y + 18);

        const jarX = leftRect.x + leftRect.w * 0.25;
        const jarW = leftRect.w * 0.5;
        const jarTop = leftRect.y + 34;
        const jarBot = leftRect.y + leftRect.h - 28;
        ctx.fillStyle = stFluid.colBg;
        ctx.strokeStyle = stFluid.tint;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(jarX, jarTop, jarW, jarBot - jarTop, 8);
        ctx.fill();
        ctx.stroke();

        // Compute normalized fall depth smoothly matching integral of (1 - e^-u)
        const spR = 7 + sphereRadiusMm * 2.1;
        const maxArrowLen = isCompact ? 34 : 46;
        const spTopStop = jarTop + spR + maxArrowLen + 6;
        const spBotStop = jarBot - spR - maxArrowLen - 8;
        const fallIntegralMax = 5.0 - 1 + Math.exp(-5.0);
        const curIntegral = simTauProgress - (1 - Math.exp(-simTauProgress));
        const depthFrac = Math.min(1, curIntegral / fallIntegralMax);
        const spY = spTopStop + depthFrac * Math.max(20, spBotStop - spTopStop);
        const spX = jarX + jarW * 0.5;

        // Sphere gradient
        const spGrad = ctx.createRadialGradient(spX - spR * 0.3, spY - spR * 0.3, 1.5, spX, spY, spR);
        spGrad.addColorStop(0, '#f8fafc');
        spGrad.addColorStop(0.5, spMat.color);
        spGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = spGrad;
        ctx.beginPath();
        ctx.arc(spX, spY, spR, 0, Math.PI * 2);
        ctx.fill();

        // Normalized Force Vector Arrows
        const fbLen = maxArrowLen * (stFluid.rhoFluid / spMat.rho);
        const dragLen = maxArrowLen * (1 - stFluid.rhoFluid / spMat.rho) * curVFraction;

        // Downward Weight mg
        drawForceArrow(ctx, spX, spY + spR + 2, spY + spR + 2 + maxArrowLen, '#fb7185', 2.4);
        ctx.fillStyle = '#fda4af';
        ctx.font = '700 8.8px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('mg', spX + 7, spY + spR + maxArrowLen * 0.7);

        // Upward Buoyancy F_B (offset slightly left)
        drawForceArrow(ctx, spX - 8, spY - spR - 2, spY - spR - 2 - fbLen, '#818cf8', 2.2);
        ctx.fillStyle = '#a5b4fc';
        ctx.textAlign = 'right';
        ctx.fillText('F_B', spX - 13, spY - spR - Math.max(8, fbLen * 0.7));

        // Upward Viscous Drag 6πηav (offset slightly right)
        if (dragLen > 3) {
          drawForceArrow(ctx, spX + 8, spY - spR - 2, spY - spR - 2 - dragLen, '#22d3ee', 2.4);
          ctx.fillStyle = '#67e8f9';
          ctx.textAlign = 'left';
          ctx.fillText('F_v', spX + 13, spY - spR - Math.max(8, dragLen * 0.75));
        }

        // Terminal Velocity Reached badge
        if (terminalReached) {
          ctx.fillStyle = 'rgba(16,185,129,0.22)';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(leftRect.x + 14, leftRect.y + leftRect.h - 22, leftRect.w - 28, 17, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#6ee7b7';
          ctx.font = '800 8.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('TERMINAL VELOCITY (a = 0) ✓', leftRect.x + leftRect.w * 0.5, leftRect.y + leftRect.h - 10);
        }

        // Right Panel: Live v(t) vs t Graph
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
          isCompact ? 'v(t) → v_t = 2a²(ρ−σ)g/(9η)' : 'SPEED v(t) APPROACHING v_t = 2a²(ρ−σ)g/(9η)',
          rightRect.x + 12,
          rightRect.y + 18,
        );

        const gx = rightRect.x + 42;
        const gy = rightRect.y + 42;
        const gw = rightRect.w - 60;
        const gh = rightRect.h - 76;

        // Grid & Axes
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        // Dashed asymptote y = v_t
        const vtY = gy + gh * 0.14;
        ctx.strokeStyle = 'rgba(52,211,153,0.65)';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx, vtY);
        ctx.lineTo(gx + gw, vtY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#6ee7b7';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        const vtLabel = vtMs >= 1 ? `v_t = ${vtMs.toFixed(1)} m/s` : `v_t = ${(vtMs * 100).toFixed(2)} cm/s`;
        ctx.fillText(vtLabel, gx + 8, vtY - 6);

        // Live plotted curve
        if (simTracePts.length > 1) {
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          simTracePts.forEach((pt, idx) => {
            const px = gx + (pt.u / 5.0) * gw;
            const py = gy + gh - pt.vFrac * (gh * 0.86);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        }

        // Dot at tip
        const tipX = gx + (simTauProgress / 5.0) * gw;
        const tipY = gy + gh - curVFraction * (gh * 0.86);
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(tipX, tipY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 9px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        const timeUnitLabel = tauSec < 0.05 ? `Time (ms, τ=${(tauSec * 1000).toFixed(1)} ms)` : `Time (s, τ=${tauSec.toFixed(2)} s)`;
        ctx.fillText(timeUnitLabel, gx + gw * 0.5, rightRect.y + rightRect.h - 10);
      } else {
        // === SUB-MODE B: CAPILLARY RISE / DEPRESSION & MENISCUS LOUPE ===
        const leftRect = isCompact
          ? { x: 8, y: 8, w: cssW - 16, h: 260 }
          : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.52), h: cssH - 24 };
        const rightRect = isCompact
          ? { x: 8, y: 278, w: cssW - 16, h: 254 }
          : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

        // Left: Beaker & Capillary Tube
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
        ctx.fillText('BEAKER & GLASS CAPILLARY TUBE', leftRect.x + 12, leftRect.y + 18);

        const bkX = leftRect.x + leftRect.w * 0.18;
        const bkW = leftRect.w * 0.64;
        const bkBot = leftRect.y + leftRect.h - 24;
        const liqSurfY = bkBot - 58;

        // Reservoir liquid
        ctx.fillStyle = capLiq.color;
        ctx.globalAlpha = capLiquidKey === 'mercury' ? 0.55 : 0.38;
        ctx.fillRect(bkX, liqSurfY, bkW, bkBot - liqSurfY);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bkX, liqSurfY - 26);
        ctx.lineTo(bkX, bkBot);
        ctx.lineTo(bkX + bkW, bkBot);
        ctx.lineTo(bkX + bkW, liqSurfY - 26);
        ctx.stroke();

        // Tube geometry
        const tubeCx = bkX + bkW * 0.5;
        const tubeWpx = Math.max(12, Math.min(44, tubeRadiusMm * 28));
        // Scale rise/fall visually up to ~105 px
        const visualScalePxPerMm = isCompact ? 1.5 : 2.1;
        const rawOffsetPx = effectiveClippedMm * visualScalePxPerMm;
        const clampedOffsetPx = Math.max(-36, Math.min(108, rawOffsetPx));
        const meniscusY = liqSurfY - clampedOffsetPx;
        const tubeTopY = insufficientTrap && naturalHeightMm > 0 ? meniscusY : leftRect.y + 36;

        // Liquid column inside tube
        if (clampedOffsetPx >= 0) {
          ctx.fillStyle = capLiq.color;
          ctx.globalAlpha = 0.68;
          ctx.fillRect(tubeCx - tubeWpx / 2 + 1, meniscusY, tubeWpx - 2, bkBot - meniscusY - 12);
          ctx.globalAlpha = 1;
        } else {
          // Mercury depression pocket clears down to meniscusY
          ctx.fillStyle = '#0b1222';
          ctx.fillRect(tubeCx - tubeWpx / 2 + 1, liqSurfY - 2, tubeWpx - 2, Math.abs(clampedOffsetPx) + 2);
          ctx.fillStyle = capLiq.color;
          ctx.globalAlpha = 0.75;
          ctx.fillRect(tubeCx - tubeWpx / 2 + 1, meniscusY, tubeWpx - 2, bkBot - meniscusY - 12);
          ctx.globalAlpha = 1;
        }

        // Glass tube walls
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tubeCx - tubeWpx / 2, tubeTopY);
        ctx.lineTo(tubeCx - tubeWpx / 2, bkBot - 12);
        ctx.moveTo(tubeCx + tubeWpx / 2, tubeTopY);
        ctx.lineTo(tubeCx + tubeWpx / 2, bkBot - 12);
        ctx.stroke();

        // Height arrow h
        if (Math.abs(clampedOffsetPx) > 4) {
          ctx.strokeStyle = clampedOffsetPx > 0 ? '#22d3ee' : '#fb7185';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(tubeCx + tubeWpx / 2 + 14, liqSurfY);
          ctx.lineTo(tubeCx + tubeWpx / 2 + 14, meniscusY);
          ctx.stroke();
          ctx.fillStyle = clampedOffsetPx > 0 ? '#67e8f9' : '#fda4af';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText(
            `${effectiveClippedMm >= 0 ? '+' : ''}${effectiveClippedMm.toFixed(1)}mm`,
            tubeCx + tubeWpx / 2 + 18,
            (liqSurfY + meniscusY) * 0.5 + 3,
          );
        }

        // Right Panel: Magnified Meniscus Loupe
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
        ctx.fillText('MAGNIFIED MENISCUS LOUPE', rightRect.x + 12, rightRect.y + 18);

        const loupeCx = rightRect.x + rightRect.w * 0.5;
        const loupeCy = rightRect.y + rightRect.h * 0.45;
        const loupeR = isCompact ? 62 : 76;

        ctx.save();
        ctx.beginPath();
        ctx.arc(loupeCx, loupeCy, loupeR, 0, Math.PI * 2);
        ctx.fillStyle = '#070c18';
        ctx.fill();
        ctx.clip();

        // Glass walls inside loupe
        const wallHalf = loupeR * 0.56;
        // Meniscus sag/bulge inside loupe
        const sagFactor =
          capLiq.thetaDeg === 90
            ? 0
            : insufficientTrap && naturalHeightMm > 0
              ? cosTheta * 0.38 // visibly flatter!
              : cosTheta;
        const sagPx = sagFactor * 28; // >0 concave downward dip at center, <0 convex upward bulge

        ctx.fillStyle = capLiq.color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(loupeCx - wallHalf, loupeCy - 4);
        ctx.quadraticCurveTo(loupeCx, loupeCy - 4 + sagPx, loupeCx + wallHalf, loupeCy - 4);
        ctx.lineTo(loupeCx + wallHalf, loupeCy + loupeR);
        ctx.lineTo(loupeCx - wallHalf, loupeCy + loupeR);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(loupeCx - wallHalf, loupeCy - 4);
        ctx.quadraticCurveTo(loupeCx, loupeCy - 4 + sagPx, loupeCx + wallHalf, loupeCy - 4);
        ctx.stroke();

        // Wall outlines inside loupe
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(loupeCx - wallHalf, loupeCy - loupeR);
        ctx.lineTo(loupeCx - wallHalf, loupeCy + loupeR);
        ctx.moveTo(loupeCx + wallHalf, loupeCy - loupeR);
        ctx.lineTo(loupeCx + wallHalf, loupeCy + loupeR);
        ctx.stroke();

        // Tangent contact angle line at left wall
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(loupeCx - wallHalf, loupeCy - 4);
        ctx.lineTo(loupeCx - wallHalf + 26, loupeCy - 4 + sagPx * 0.9);
        ctx.stroke();
        ctx.restore();

        // Loupe golden ring
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(loupeCx, loupeCy, loupeR, 0, Math.PI * 2);
        ctx.stroke();

        // Loupe footer status note
        ctx.fillStyle = insufficientTrap && naturalHeightMm > 0 ? '#fde047' : '#cbd5e1';
        ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        const loupeMsg =
          insufficientTrap && naturalHeightMm > 0
            ? isCompact
              ? 'Short Tube: Meniscus Flattens!'
              : 'Short Tube Trap: No Fountain — Meniscus Flattens!'
            : capLiq.thetaDeg > 90
              ? isCompact
                ? `Convex (θ=${capLiq.thetaDeg}°) → Depressed`
                : `Convex Meniscus (θ = ${capLiq.thetaDeg}°) → Capillary Depression`
              : capLiq.thetaDeg === 90
                ? isCompact
                  ? 'Flat (θ=90°) → Zero Rise'
                  : 'Flat Meniscus (θ = 90°) → Zero Rise (cos 90° = 0)'
                : isCompact
                  ? `Concave (θ=${capLiq.thetaDeg}°) → Wets Glass`
                  : `Concave Meniscus (θ = ${capLiq.thetaDeg}°) → Climbs Glass Wall`;
        ctx.fillText(loupeMsg, loupeCx, rightRect.y + rightRect.h - 14);
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(drawTab2);
    ro.observe(wrap);
    drawTab2();
    return () => ro.disconnect();
  }, [
    activeTab,
    t2Sub,
    stokesFluidKey,
    sphereMatKey,
    sphereRadiusMm,
    simTauProgress,
    simTracePts,
    stFluid,
    spMat,
    curVFraction,
    vtMs,
    tauSec,
    terminalReached,
    capLiquidKey,
    tubeRadiusMm,
    insufficientTrap,
    capLiq,
    cosTheta,
    naturalHeightMm,
    effectiveClippedMm,
  ]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Bernoulli Flow, Torricelli Efflux, Terminal Velocity &amp; Capillary Rise Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 9 • Continuity &amp; Bernoulli Pipe, Torricelli Jets (v = √2gh), Stokes’ Law &amp; Meniscus Loupe
          </p>
        </div>

        {/* Main 2-Tab Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('bernoulli')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'bernoulli'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Bernoulli &amp; Torricelli
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('viscous')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'viscous'
                ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Terminal Speed &amp; Capillary
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: CONTINUITY PIPE & TORRICELLI EFFLUX
         ===================================================================== */}
      {activeTab === 'bernoulli' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT1Sub('pipe')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t1Sub === 'pipe'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Continuity &amp; Bernoulli Constricted Pipe
              </button>
              <button
                type="button"
                onClick={() => setT1Sub('torricelli')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t1Sub === 'torricelli'
                    ? 'bg-emerald-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Torricelli’s Law Tank (v = √2gh)
              </button>
            </div>
          </div>

          {t1Sub === 'pipe' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
              <div className="lg:col-span-3 flex flex-wrap gap-1.5">
                {(Object.keys(PIPE_FLUIDS) as PipeFluidKey[]).map((fk) => (
                  <button
                    key={fk}
                    type="button"
                    onClick={() => setPipeFluidKey(fk)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      pipeFluidKey === fk
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {PIPE_FLUIDS[fk].name}
                  </button>
                ))}
              </div>
              <div className="lg:col-span-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Inlet Radius r₁</span>
                  <span className="font-mono text-cyan-300 font-bold">{r1Cm.toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min={4.0}
                  max={8.0}
                  step={0.5}
                  value={r1Cm}
                  aria-label="Inlet radius in cm"
                  onChange={(e) => setR1Cm(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div className="lg:col-span-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Throat Radius r₂</span>
                  <span className="font-mono text-amber-300 font-bold">{r2Cm.toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min={2.0}
                  max={7.0}
                  step={0.5}
                  value={r2Cm}
                  aria-label="Throat radius in cm"
                  onChange={(e) => setR2Cm(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <div className="lg:col-span-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Inlet Speed v₁</span>
                  <span className="font-mono text-emerald-300 font-bold">{v1Ms.toFixed(1)} m/s</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={4.0}
                  step={0.2}
                  value={v1Ms}
                  aria-label="Inlet flow speed in m/s"
                  onChange={(e) => setV1Ms(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
              <div className="lg:col-span-5 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Orifice Depth h (Tank H = 10 m)</span>
                  <span className="font-mono text-cyan-300 font-bold">{orificeDepthM.toFixed(1)} m</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={9.0}
                  step={0.2}
                  value={orificeDepthM}
                  aria-label="Orifice depth below surface in meters"
                  onChange={(e) => setOrificeDepthM(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOrificeDepthM(5.0)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
                >
                  Max Range (h = H/2)
                </button>
                <button
                  type="button"
                  onClick={() => setOrificeDepthM(2.0)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-200 hover:text-white cursor-pointer"
                >
                  Shallow (h = 2 m)
                </button>
                <button
                  type="button"
                  onClick={() => setOrificeDepthM(8.0)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-200 hover:text-white cursor-pointer"
                >
                  Symmetric Pair (h = 8 m)
                </button>
                <button
                  type="button"
                  onClick={() => setCompareSymJet((v) => !v)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    compareSymJet
                      ? 'bg-violet-500/20 border-violet-400/50 text-violet-200'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {compareSymJet ? '✓ Compare Symmetric Jet (H − h)' : 'Compare Symmetric Jet (H − h)'}
                </button>
              </div>
            </div>
          )}

          {/* Tab 1 Shared Canvas */}
          <div ref={bernoulliWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={bernoulliCanvasRef} className="block w-full" />
          </div>

          {/* 5 Telemetry Cards */}
          {t1Sub === 'pipe' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Volume Flux</span> Q = Av
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                  {flowRateLs.toFixed(1)} L/s
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Throat Speed</span> v₂
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {v2Ms.toFixed(2)} m/s
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Inlet Pressure</span> P₁
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                  {p1GaugeKPa.toFixed(1)} kPa
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Throat Pressure</span> P₂
                </div>
                <div className={`mt-1 text-sm sm:text-base font-bold font-mono ${p2GaugeKPa < 0 ? 'text-rose-400' : 'text-white'}`}>
                  {p2GaugeKPa.toFixed(1)} kPa
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Total</span> P + ½ρv²
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {bernoulliConstKPa.toFixed(2)} kPa
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Efflux Speed</span> v = √2gh
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                  {effV.toFixed(2)} m/s
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Jet Ground Range</span> R
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {effRangeM.toFixed(2)} m
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Fall Time</span> t
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-white">
                  {effFallT.toFixed(2)} s
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Symmetric Depth</span> H − h
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-violet-300">
                  {symDepthM.toFixed(1)} m
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Max Range</span> (at H/2)
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {TANK_H.toFixed(1)} m
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          TAB 2: STOKES TERMINAL VELOCITY & CAPILLARY RISE
         ===================================================================== */}
      {activeTab === 'viscous' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT2Sub('stokes')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'stokes'
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Stokes’ Law Terminal Velocity Column
              </button>
              <button
                type="button"
                onClick={() => setT2Sub('capillary')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'capillary'
                    ? 'bg-sky-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Capillary Rise &amp; Meniscus Inspector
              </button>
            </div>
          </div>

          {t2Sub === 'stokes' ? (
            <div className="space-y-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Fluid:</span>
                {(Object.keys(STOKES_FLUIDS) as StokesFluidKey[]).map((fk) => (
                  <button
                    key={fk}
                    type="button"
                    onClick={() => {
                      setStokesFluidKey(fk);
                      handleRestartDrop();
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      stokesFluidKey === fk
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {STOKES_FLUIDS[fk].name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                <div className="lg:col-span-5 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-400">Sphere ρ:</span>
                  {(Object.keys(SPHERE_MATERIALS) as SphereMatKey[]).map((sk) => (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => {
                        setSphereMatKey(sk);
                        handleRestartDrop();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                        sphereMatKey === sk
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                      }`}
                    >
                      {SPHERE_MATERIALS[sk].name}
                    </button>
                  ))}
                </div>
                <div className="lg:col-span-4 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-semibold">Sphere Radius a</span>
                    <span className="font-mono text-cyan-300 font-bold">{sphereRadiusMm.toFixed(1)} mm</span>
                  </div>
                  <input
                    type="range"
                    min={1.0}
                    max={4.0}
                    step={0.2}
                    value={sphereRadiusMm}
                    aria-label="Sphere radius in mm"
                    onChange={(e) => {
                      setSphereRadiusMm(Number(e.target.value));
                      handleRestartDrop();
                    }}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div className="lg:col-span-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (simTauProgress >= 4.95) handleRestartDrop();
                      else setIsFalling((v) => !v);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 cursor-pointer"
                  >
                    {isFalling ? 'Pause Drop' : simTauProgress >= 4.95 ? 'Drop Sphere' : 'Resume Drop'}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDrop}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
              <div className="lg:col-span-6 flex flex-wrap gap-1.5">
                {(Object.keys(CAPILLARY_LIQUIDS) as CapillaryLiquidKey[]).map((lk) => (
                  <button
                    key={lk}
                    type="button"
                    onClick={() => setCapLiquidKey(lk)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      capLiquidKey === lk
                        ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {CAPILLARY_LIQUIDS[lk].name}
                  </button>
                ))}
              </div>
              <div className="lg:col-span-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Tube Radius a</span>
                  <span className="font-mono text-sky-300 font-bold">{tubeRadiusMm.toFixed(2)} mm</span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={1.5}
                  step={0.05}
                  value={tubeRadiusMm}
                  aria-label="Capillary tube radius in mm"
                  onChange={(e) => setTubeRadiusMm(Number(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>
              <div className="lg:col-span-3 flex items-center">
                <button
                  type="button"
                  onClick={() => setInsufficientTrap((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    insufficientTrap
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  {insufficientTrap ? '✓ Insufficient Tube Height Trap' : 'Insufficient Tube Height Trap'}
                </button>
              </div>
            </div>
          )}

          {/* Tab 2 Shared Canvas */}
          <div ref={viscousWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={viscousCanvasRef} className="block w-full" />
          </div>

          {/* 5 Telemetry Cards */}
          {t2Sub === 'stokes' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Terminal Speed</span> v_t
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {vtMs >= 1 ? `${vtMs.toFixed(2)} m/s` : `${(vtMs * 100).toFixed(2)} cm/s`}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Current Speed</span> v(t)
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                  {curVMs >= 1 ? `${curVMs.toFixed(2)} m/s` : `${(curVMs * 100).toFixed(2)} cm/s`}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Stokes Drag</span> F_v
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-white">
                  {(curDragNewton * 1000).toFixed(2)} mN
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Net Target</span> (mg − F_B)
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-rose-300">
                  {((mgNewton - fbNewton) * 1000).toFixed(2)} mN
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Time Constant</span> τ
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {tauSec < 0.05 ? `${(tauSec * 1000).toFixed(1)} ms` : `${tauSec.toFixed(2)} s`}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Capillary Height</span> h
                </div>
                <div className={`mt-1 text-sm sm:text-base font-bold font-mono ${effectiveClippedMm < 0 ? 'text-rose-300' : 'text-cyan-300'}`}>
                  {effectiveClippedMm.toFixed(1)} mm
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Meniscus Radius</span> R
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-white">
                  {Number.isFinite(meniscusRadiusMm) ? `${meniscusRadiusMm.toFixed(2)} mm` : '∞ (Flat)'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Laplace</span> ΔP = 2S/R
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                  {laplaceDeltaPPa.toFixed(1)} Pa
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Contact Angle</span> θ
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {capLiq.thetaDeg}°
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Surface Tension</span> S
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                  {(capLiq.s * 1000).toFixed(0)} mN/m
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
