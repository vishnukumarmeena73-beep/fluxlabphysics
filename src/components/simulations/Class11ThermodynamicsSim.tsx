import React, { useEffect, useMemo, useRef, useState } from 'react';

type ThermoTab = 'processes' | 'cycles';
type ProcessKey = 'isobaric' | 'isochoric' | 'isothermal' | 'adiabatic' | 'compare';
type GasTypeKey = 'monoatomic' | 'diatomic';
type DirectionKey = 'expansion' | 'compression';
type Tab2SubMode = 'cycle' | 'pathproof';
type CycleShapeKey = 'rect' | 'tri';

const R_GAS = 8.314; // J / (mol K)
const MU_MOL = 1.0;

const GAS_TYPES: Record<GasTypeKey, { label: string; gamma: number }> = {
  monoatomic: { label: 'Monoatomic (γ = 1.67)', gamma: 5 / 3 },
  diatomic: { label: 'Diatomic Air (γ = 1.40)', gamma: 1.4 },
};

interface ThermoStatePoint {
  vL: number; // Litres
  pKPa: number; // kPa
  tK: number; // Kelvin
  dqJ: number;
  duJ: number;
  dwJ: number;
}

function evalProcessAt(
  proc: Exclude<ProcessKey, 'compare'>,
  dir: DirectionKey,
  gamma: number,
  uRaw: number,
): ThermoStatePoint {
  const u = Math.max(0, Math.min(1, uRaw));
  const cv = R_GAS / (gamma - 1);
  const cp = (gamma * R_GAS) / (gamma - 1);

  if (proc === 'isochoric') {
    // Keep volume constant at 15 L (midpoint visually) and vary pressure/temp clearly
    const vL = 15.0;
    const t0 = dir === 'expansion' ? 300 : 600;
    const t1 = dir === 'expansion' ? 600 : 300;
    const tK = t0 + (t1 - t0) * u;
    const pKPa = (MU_MOL * R_GAS * tK) / vL; // since v in Litres = 1e-3 m^3, RT/V_m3 / 1000 = RT/vL cleanly!
    const duJ = MU_MOL * cv * (tK - t0);
    return { vL, pKPa, tK, dqJ: duJ, duJ, dwJ: 0 };
  }

  // Expansion starts from (10 L, 249.42 kPa, 300 K) -> 20 L
  // Compression starts from (20 L, 124.71 kPa, 300 K) -> 10 L
  const vStart = dir === 'expansion' ? 10.0 : 20.0;
  const vEnd = dir === 'expansion' ? 20.0 : 10.0;
  const tStart = 300.0;
  const pStart = (MU_MOL * R_GAS * tStart) / vStart; // exact 249.42 or 124.71 kPa

  const vL = vStart + (vEnd - vStart) * u;

  if (proc === 'isobaric') {
    const pKPa = pStart;
    const tK = (pKPa * vL) / (MU_MOL * R_GAS);
    const dwJ = pKPa * (vL - vStart); // kPa * L = (1e3 Pa)*(1e-3 m^3) = J directly!
    const duJ = MU_MOL * cv * (tK - tStart);
    const dqJ = MU_MOL * cp * (tK - tStart);
    return { vL, pKPa, tK, dqJ, duJ, dwJ };
  }

  if (proc === 'isothermal') {
    const tK = tStart;
    const pKPa = (pStart * vStart) / vL;
    const dwJ = MU_MOL * R_GAS * tK * Math.log(vL / vStart);
    return { vL, pKPa, tK, dqJ: dwJ, duJ: 0, dwJ };
  }

  // Adiabatic: P V^gamma = const, dQ = 0
  const pKPa = pStart * Math.pow(vStart / vL, gamma);
  const tK = tStart * Math.pow(vStart / vL, gamma - 1);
  const dwJ = (pStart * vStart - pKPa * vL) / (gamma - 1);
  const duJ = -dwJ;
  return { vL, pKPa, tK, dqJ: 0, duJ, dwJ };
}

function tempToMoleculeColor(tK: number): string {
  if (tK < 250) return '#7dd3fc';
  if (tK <= 350) return '#38bdf8';
  if (tK <= 460) return '#fbbf24';
  return '#fb7185';
}

export const Class11ThermodynamicsSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ThermoTab>('processes');

  // === TAB 1 STATE ===
  const [procKey, setProcKey] = useState<ProcessKey>('isothermal');
  const [gasKey, setGasKey] = useState<GasTypeKey>('diatomic');
  const [dirKey, setDirKey] = useState<DirectionKey>('expansion');
  const [progress, setProgress] = useState<number>(0.65);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const procWrapRef = useRef<HTMLDivElement | null>(null);
  const procCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // === TAB 2 STATE ===
  const [t2Sub, setT2Sub] = useState<Tab2SubMode>('cycle');
  const [cycleShape, setCycleShape] = useState<CycleShapeKey>('rect');
  const [isClockwise, setIsClockwise] = useState<boolean>(true);
  const [deltaPKPa, setDeltaPKPa] = useState<number>(250);
  const [deltaVL, setDeltaVL] = useState<number>(4.0);
  const [cycleFrac, setCycleFrac] = useState<number>(0.55);
  const [isCycling, setIsCycling] = useState<boolean>(true);
  const [pathFrac, setPathFrac] = useState<number>(1.0);
  const [isAnimatingPaths, setIsAnimatingPaths] = useState<boolean>(false);

  const cycleWrapRef = useRef<HTMLDivElement | null>(null);
  const cycleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Particle state inside gas cylinder
  const moleculeStateRef = useRef(
    Array.from({ length: 24 }, (_, i) => ({
      x: 0.1 + ((i * 29) % 80) / 100,
      y: 0.1 + ((i * 43) % 80) / 100,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.4 + ((i * 17) % 30) / 50)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.35 + ((i * 23) % 30) / 50)),
    })),
  );

  const gamma = GAS_TYPES[gasKey].gamma;
  const activeProcForEval: Exclude<ProcessKey, 'compare'> = procKey === 'compare' ? 'adiabatic' : procKey;
  const currentState = evalProcessAt(activeProcForEval, dirKey, gamma, progress);

  // Tab 1 Play Animation
  useEffect(() => {
    if (activeTab !== 'processes' || !isPlaying) return;
    if (prefersReducedMotion) {
      setProgress(1.0);
      setIsPlaying(false);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let localP = progress;

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      localP = Math.min(1.0, localP + dt * 0.28);
      setProgress(localP);
      if (localP < 1.0) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsPlaying(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, isPlaying, prefersReducedMotion]);

  // Ref for molecule kinetic animation inside cylinder
  const procDrawRef = useRef({
    procKey,
    dirKey,
    gamma,
    progress,
    currentState,
  });
  procDrawRef.current = { procKey, dirKey, gamma, progress, currentState };

  // =========================================================================
  // TAB 1 CANVAS LOOP (CYLINDER + MOLECULES + P-V INDICATOR DIAGRAM)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'processes') return;
    const wrap = procWrapRef.current;
    const canvas = procCanvasRef.current;
    if (!wrap || !canvas) return;

    let rafId = 0;
    let lastTs = performance.now();
    let qPulseSec = 0;

    const drawTab1 = (dtSec: number) => {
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

      const cur = procDrawRef.current;
      const st = cur.currentState;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      const leftRect = isCompact
        ? { x: 8, y: 8, w: cssW - 16, h: 245 }
        : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.40), h: cssH - 24 };
      const rightRect = isCompact
        ? { x: 8, y: 263, w: cssW - 16, h: 279 }
        : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

      // === LEFT PANEL: PISTON-CYLINDER & KINETIC GAS ===
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(leftRect.x, leftRect.y, leftRect.w, leftRect.h, 12);
      ctx.fill();
      ctx.stroke();

      const isAdiabaticWall = cur.procKey === 'adiabatic';
      ctx.fillStyle = '#94a3b8';
      ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        isAdiabaticWall ? 'ADIABATIC INSULATED CYLINDER' : 'DIATHERMIC PISTON CYLINDER',
        leftRect.x + 12,
        leftRect.y + 18,
      );

      const cylW = Math.min(148, leftRect.w * 0.56);
      const cylX = leftRect.x + (leftRect.w - cylW) * 0.5;
      const cylBot = leftRect.y + leftRect.h - 40;
      const cylTop = leftRect.y + 42;
      const cylMaxH = cylBot - cylTop;

      // Volume V in [8..22 L] maps piston height smoothly
      const vFrac = Math.max(0.28, Math.min(0.92, st.vL / 22.0));
      const gasH = cylMaxH * vFrac;
      const pistonY = cylBot - gasH;

      // Adiabatic thick amber jacket vs normal steel frame
      if (isAdiabaticWall) {
        ctx.fillStyle = 'rgba(217,119,6,0.22)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.fillRect(cylX - 9, cylTop, 9, cylMaxH + 8);
        ctx.fillRect(cylX + cylW, cylTop, 9, cylMaxH + 8);
        ctx.fillRect(cylX - 9, cylBot, cylW + 18, 9);
        ctx.strokeRect(cylX - 9, cylTop, 9, cylMaxH + 8);
        ctx.strokeRect(cylX + cylW, cylTop, 9, cylMaxH + 8);
      }

      // Gas thermal background glow inside chamber
      const molColor = tempToMoleculeColor(st.tK);
      ctx.fillStyle = st.tK > 420 ? 'rgba(244,63,94,0.12)' : st.tK < 250 ? 'rgba(56,189,248,0.12)' : 'rgba(14,116,144,0.12)';
      ctx.fillRect(cylX, pistonY, cylW, gasH);

      // Update and draw gas molecules clipped inside chamber
      const speedMult = Math.sqrt(Math.max(100, st.tK) / 300);
      const mols = moleculeStateRef.current;
      ctx.save();
      ctx.beginPath();
      ctx.rect(cylX + 2, pistonY + 2, cylW - 4, gasH - 4);
      ctx.clip();
      ctx.fillStyle = molColor;
      for (let i = 0; i < mols.length; i++) {
        const m = mols[i];
        if (!prefersReducedMotion) {
          m.x += m.vx * dtSec * 0.55 * speedMult;
          m.y += m.vy * dtSec * 0.55 * speedMult;
          if (m.x < 0.05) { m.x = 0.05; m.vx = Math.abs(m.vx); }
          if (m.x > 0.95) { m.x = 0.95; m.vx = -Math.abs(m.vx); }
          if (m.y < 0.05) { m.y = 0.05; m.vy = Math.abs(m.vy); }
          if (m.y > 0.95) { m.y = 0.95; m.vy = -Math.abs(m.vy); }
        }
        ctx.beginPath();
        ctx.arc(cylX + m.x * cylW, pistonY + m.y * gasH, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Cylinder steel walls
      ctx.strokeStyle = isAdiabaticWall ? '#fbbf24' : '#94a3b8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cylX, cylTop);
      ctx.lineTo(cylX, cylBot);
      ctx.lineTo(cylX + cylW, cylBot);
      ctx.lineTo(cylX + cylW, cylTop);
      ctx.stroke();

      // Movable piston head & rod
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.6;
      ctx.fillRect(cylX + 1, pistonY - 12, cylW - 2, 12);
      ctx.strokeRect(cylX + 1, pistonY - 12, cylW - 2, 12);
      ctx.fillRect(cylX + cylW * 0.5 - 4, cylTop - 10, 8, pistonY - 12 - (cylTop - 10));

      // Bottom Heat Flow Badge / Animated ΔQ Arrows
      if (isAdiabaticWall) {
        ctx.fillStyle = '#fde68a';
        ctx.font = '800 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('INSULATED WALLS: ΔQ = 0', leftRect.x + leftRect.w * 0.5, leftRect.y + leftRect.h - 10);
      } else if (Math.abs(st.dqJ) > 10) {
        const qIn = st.dqJ > 0;
        const pulse = prefersReducedMotion ? 0 : Math.sin(qPulseSec * 5) * 3;
        ctx.fillStyle = qIn ? '#fb7185' : '#38bdf8';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        const arrowStr = qIn ? '▲ ▲ Heat Supplied (+ΔQ)' : '▼ ▼ Heat Rejected (−ΔQ)';
        ctx.fillText(arrowStr, leftRect.x + leftRect.w * 0.5, leftRect.y + leftRect.h - 10 + pulse * 0.4);
      } else {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`T = ${st.tK.toFixed(0)} K | V = ${st.vL.toFixed(1)} L`, leftRect.x + leftRect.w * 0.5, leftRect.y + leftRect.h - 10);
      }

      // === RIGHT PANEL: CALIBRATED P-V INDICATOR DIAGRAM ===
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
        cur.procKey === 'compare'
          ? isCompact
            ? '4-PROCESS P–V OVERLAY'
            : 'OVERLAY COMPARISON: ALL 4 PROCESSES FROM (V₁, P₁)'
          : isCompact
            ? 'P–V INDICATOR & WORK ΔW'
            : 'REAL-TIME P–V INDICATOR DIAGRAM (SHADED AREA = WORK ΔW)',
        rightRect.x + 12,
        rightRect.y + 18,
      );

      const gx = rightRect.x + (isCompact ? 42 : 50);
      const gy = rightRect.y + 38;
      const gw = rightRect.w - (isCompact ? 58 : 72);
      const gh = rightRect.h - 72;

      const MAX_V_PLOT = 22.0;
      const MIN_V_PLOT = 8.0;
      const MAX_P_PLOT = 520.0;
      const vToPx = (vl: number) => gx + ((vl - MIN_V_PLOT) / (MAX_V_PLOT - MIN_V_PLOT)) * gw;
      const pToPy = (pk: number) => gy + gh - (pk / MAX_P_PLOT) * gh;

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

      // Axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Faint reference T = 300K Isotherm
      ctx.strokeStyle = 'rgba(148,163,184,0.18)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const vl = MIN_V_PLOT + ((MAX_V_PLOT - MIN_V_PLOT) * i) / 40;
        const pk = (MU_MOL * R_GAS * 300) / vl;
        const px = vToPx(vl);
        const py = pToPy(pk);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const drawCurveSeg = (
        pk: Exclude<ProcessKey, 'compare'>,
        color: string,
        uMax: number,
        shadeWork: boolean,
        labelText?: string,
      ) => {
        const steps = 40;
        if (shadeWork && uMax > 0.01 && pk !== 'isochoric') {
          ctx.fillStyle = cur.dirKey === 'expansion' ? 'rgba(16,185,129,0.20)' : 'rgba(244,63,94,0.20)';
          ctx.beginPath();
          const pt0 = evalProcessAt(pk, cur.dirKey, cur.gamma, 0);
          ctx.moveTo(vToPx(pt0.vL), pToPy(0));
          for (let i = 0; i <= steps; i++) {
            const pt = evalProcessAt(pk, cur.dirKey, cur.gamma, (uMax * i) / steps);
            ctx.lineTo(vToPx(pt.vL), pToPy(pt.pKPa));
          }
          const ptLast = evalProcessAt(pk, cur.dirKey, cur.gamma, uMax);
          ctx.lineTo(vToPx(ptLast.vL), pToPy(0));
          ctx.closePath();
          ctx.fill();
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const pt = evalProcessAt(pk, cur.dirKey, cur.gamma, (uMax * i) / steps);
          const px = vToPx(pt.vL);
          const py = pToPy(pt.pKPa);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        if (labelText) {
          const endPt = evalProcessAt(pk, cur.dirKey, cur.gamma, uMax);
          ctx.fillStyle = color;
          ctx.font = '800 8.5px "JetBrains Mono", monospace';
          if (pk === 'isochoric') {
            ctx.textAlign = 'right';
            ctx.fillText(labelText, vToPx(endPt.vL) - 6, Math.max(gy + 12, pToPy(endPt.pKPa) + 4));
          } else if (pk === 'adiabatic') {
            ctx.textAlign = cur.dirKey === 'expansion' ? 'right' : 'left';
            const ay = cur.dirKey === 'expansion' ? pToPy(endPt.pKPa) + 12 : Math.max(gy + 12, pToPy(endPt.pKPa) - 6);
            ctx.fillText(labelText, vToPx(endPt.vL), ay);
          } else if (pk === 'isobaric') {
            ctx.textAlign = 'left';
            ctx.fillText(labelText, vToPx(10.5), pToPy(endPt.pKPa) - 7);
          } else {
            ctx.textAlign = cur.dirKey === 'expansion' ? 'right' : 'left';
            ctx.fillText(labelText, vToPx(endPt.vL), Math.max(gy + 12, pToPy(endPt.pKPa) - 7));
          }
        }
      };

      if (cur.procKey === 'compare') {
        drawCurveSeg('isobaric', '#34d399', cur.progress, false, 'Isobaric');
        drawCurveSeg('isothermal', '#38bdf8', cur.progress, false, 'Isothermal');
        drawCurveSeg('adiabatic', '#fb7185', cur.progress, true, 'Adiabatic');
        drawCurveSeg('isochoric', '#a78bfa', cur.progress, false, 'Isochoric');
      } else {
        const procColor =
          cur.procKey === 'isobaric'
            ? '#34d399'
            : cur.procKey === 'isothermal'
              ? '#38bdf8'
              : cur.procKey === 'adiabatic'
                ? '#fb7185'
                : '#a78bfa';

        // Ghost full trajectory
        ctx.globalAlpha = 0.25;
        drawCurveSeg(cur.procKey, procColor, 1.0, false);
        ctx.globalAlpha = 1;

        // Active traced curve with shaded work area
        drawCurveSeg(cur.procKey, procColor, cur.progress, true);

        // Moving state dot
        const curX = vToPx(st.vL);
        const curY = pToPy(st.pKPa);
        ctx.fillStyle = procColor;
        ctx.beginPath();
        ctx.arc(curX, curY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Axis labels
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      for (const pv of [0, 125, 250, 375, 500]) {
        ctx.fillText(`${pv}`, gx - 5, pToPy(pv) + 3);
      }
      ctx.textAlign = 'center';
      for (const vv of [10, 15, 20]) {
        ctx.fillText(`${vv}L`, vToPx(vv), gy + gh + 13);
      }
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 9px Inter, system-ui, sans-serif';
      ctx.fillText('Volume V (Litres)   [P in kPa]', gx + gw * 0.5, rightRect.y + rightRect.h - 6);

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      qPulseSec += dt;
      drawTab1(dt);
      if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => drawTab1(0));
    ro.observe(wrap);
    drawTab1(0);
    if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, procKey, gasKey, dirKey, progress, prefersReducedMotion]);

  // =========================================================================
  // TAB 2 ANIMATIONS (CYCLE LOOP OR TWO-PATH COMPARISON)
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'cycles') return;
    if (t2Sub === 'cycle' && !isCycling) return;
    if (t2Sub === 'pathproof' && !isAnimatingPaths) return;

    if (prefersReducedMotion) {
      if (t2Sub === 'cycle') {
        setCycleFrac(1.0);
        setIsCycling(false);
      } else {
        setPathFrac(1.0);
        setIsAnimatingPaths(false);
      }
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let localC = cycleFrac;
    let localP = pathFrac;

    const stepTab2 = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      if (t2Sub === 'cycle') {
        localC = (localC + dt * 0.16) % 1;
        setCycleFrac(localC);
        rafId = requestAnimationFrame(stepTab2);
      } else {
        localP = Math.min(1.0, localP + dt * 0.35);
        setPathFrac(localP);
        if (localP < 1.0) rafId = requestAnimationFrame(stepTab2);
        else setIsAnimatingPaths(false);
      }
    };

    rafId = requestAnimationFrame(stepTab2);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, t2Sub, isCycling, isAnimatingPaths, prefersReducedMotion]);

  // Tab 2 Derived Quantitative Cycle / Path Telemetry
  const vLowL = 2.0;
  const vHighL = vLowL + deltaVL;
  const pLowKPa = 150.0;
  const pHighKPa = pLowKPa + deltaPKPa;
  const signCycle = isClockwise ? 1 : -1;
  const cycleNetWorkJ = signCycle * (cycleShape === 'rect' ? deltaPKPa * deltaVL : 0.5 * deltaPKPa * deltaVL);

  // Instantaneous state around Rectangular or Triangular Loop for live DeltaU(t) returning cleanly to 0
  const evalCycleState = (fRaw: number): { vL: number; pKPa: number; leg: string } => {
    const f = ((fRaw % 1) + 1) % 1;
    if (cycleShape === 'rect') {
      // Clockwise: A(vLow,pHigh) -> B(vHigh,pHigh) -> C(vHigh,pLow) -> D(vLow,pLow) -> A
      // Anticlockwise reverses legs!
      const cw = isClockwise;
      if (f < 0.25) {
        const u = f / 0.25;
        return cw
          ? { vL: vLowL + u * deltaVL, pKPa: pHighKPa, leg: 'Isobaric Expansion (High P)' }
          : { vL: vLowL, pKPa: pHighKPa - u * deltaPKPa, leg: 'Isochoric Cooling' };
      }
      if (f < 0.5) {
        const u = (f - 0.25) / 0.25;
        return cw
          ? { vL: vHighL, pKPa: pHighKPa - u * deltaPKPa, leg: 'Isochoric Cooling' }
          : { vL: vLowL + u * deltaVL, pKPa: pLowKPa, leg: 'Isobaric Expansion (Low P)' };
      }
      if (f < 0.75) {
        const u = (f - 0.5) / 0.25;
        return cw
          ? { vL: vHighL - u * deltaVL, pKPa: pLowKPa, leg: 'Isobaric Compression (Low P)' }
          : { vL: vHighL, pKPa: pLowKPa + u * deltaPKPa, leg: 'Isochoric Heating' };
      }
      const u = (f - 0.75) / 0.25;
      return cw
        ? { vL: vLowL, pKPa: pLowKPa + u * deltaPKPa, leg: 'Isochoric Heating' }
        : { vL: vHighL - u * deltaVL, pKPa: pHighKPa, leg: 'Isobaric Compression (High P)' };
    }
    // Triangle (NCERT D->E->F->D): D(vLow,pHigh) -> E(vHigh,pLow) -> F(vLow,pLow) -> D
    const cw = isClockwise;
    if (f < 1 / 3) {
      const u = f * 3;
      return cw
        ? { vL: vLowL + u * deltaVL, pKPa: pHighKPa - u * deltaPKPa, leg: 'Linear Expansion D→E' }
        : { vL: vLowL, pKPa: pHighKPa - u * deltaPKPa, leg: 'Isochoric Drop D→F' };
    }
    if (f < 2 / 3) {
      const u = (f - 1 / 3) * 3;
      return cw
        ? { vL: vHighL - u * deltaVL, pKPa: pLowKPa, leg: 'Isobaric Compression E→F' }
        : { vL: vLowL + u * deltaVL, pKPa: pLowKPa, leg: 'Isobaric Expansion F→E' };
    }
    const u = (f - 2 / 3) * 3;
    return cw
      ? { vL: vLowL, pKPa: pLowKPa + u * deltaPKPa, leg: 'Isochoric Rise F→D' }
      : { vL: vHighL - u * deltaVL, pKPa: pLowKPa + u * deltaPKPa, leg: 'Linear Compression E→D' };
  };

  const cycPt = evalCycleState(cycleFrac);
  const startCycPt = { vL: vLowL, pKPa: pHighKPa };
  const tStartCycK = (startCycPt.pKPa * startCycPt.vL) / (MU_MOL * R_GAS);
  const tNowCycK = (cycPt.pKPa * cycPt.vL) / (MU_MOL * R_GAS);
  const cvDiatomic = R_GAS / (1.4 - 1);
  const cycleInstDeltaUJ = MU_MOL * cvDiatomic * (tNowCycK - tStartCycK);

  // Path Independence numbers: A(2 L, 150 kPa) -> B(6 L, 400 kPa)
  const wPath1J = pHighKPa * deltaVL; // Isochoric A->C then High-P Isobaric C->B
  const wPath2J = pLowKPa * deltaVL; // Low-P Isobaric A->D then Isochoric D->B
  const deltaUABJ = (cvDiatomic / R_GAS) * (pHighKPa * vHighL - pLowKPa * vLowL);
  const qPath1J = deltaUABJ + wPath1J;
  const qPath2J = deltaUABJ + wPath2J;

  // =========================================================================
  // TAB 2 CANVAS DRAW
  // =========================================================================
  useEffect(() => {
    if (activeTab !== 'cycles') return;
    const wrap = cycleWrapRef.current;
    const canvas = cycleCanvasRef.current;
    if (!wrap || !canvas) return;

    const drawTab2 = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.floor(rect.width));
      const isCompact = cssW < 560;
      const cssH = isCompact ? 500 : 380;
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

      const leftRect = isCompact
        ? { x: 8, y: 8, w: cssW - 16, h: 270 }
        : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.62), h: cssH - 24 };
      const rightRect = isCompact
        ? { x: 8, y: 288, w: cssW - 16, h: 204 }
        : { x: leftRect.x + leftRect.w + 12, y: 12, w: cssW - 36 - leftRect.w, h: cssH - 24 };

      // Left Card: P-V Loop or Two-Path Diagram
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(leftRect.x, leftRect.y, leftRect.w, leftRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = isCompact ? '700 8.5px Inter, system-ui, sans-serif' : '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        t2Sub === 'cycle'
          ? isCompact
            ? 'CLOSED P–V CYCLE (AREA = W_net)'
            : 'CLOSED P–V CYCLE (ENCLOSED AREA = W_net)'
          : isCompact
            ? 'TWO PATHS BETWEEN STATES A & B'
            : 'TWO DISTINCT PATHS BETWEEN IDENTICAL STATES A & B',
        leftRect.x + 12,
        leftRect.y + 18,
      );

      const gx = leftRect.x + (isCompact ? 42 : 52);
      const gy = leftRect.y + 38;
      const gw = leftRect.w - (isCompact ? 58 : 74);
      const gh = leftRect.h - 72;

      const vToPx = (vl: number) => gx + ((vl - 0.5) / 8.5) * gw;
      const pToPy = (pk: number) => gy + gh - (pk / 620) * gh;

      // Axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      if (t2Sub === 'cycle') {
        const x1 = vToPx(vLowL);
        const x2 = vToPx(vHighL);
        const yTop = pToPy(pHighKPa);
        const yBot = pToPy(pLowKPa);

        ctx.fillStyle = isClockwise ? 'rgba(16,185,129,0.22)' : 'rgba(244,63,94,0.22)';
        ctx.strokeStyle = isClockwise ? '#34d399' : '#fb7185';
        ctx.lineWidth = 2.8;

        ctx.beginPath();
        if (cycleShape === 'rect') {
          ctx.rect(x1, yTop, x2 - x1, yBot - yTop);
        } else {
          ctx.moveTo(x1, yTop);
          ctx.lineTo(x2, yBot);
          ctx.lineTo(x1, yBot);
          ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();

        // Area label inside loop
        ctx.fillStyle = isClockwise ? '#6ee7b7' : '#fda4af';
        ctx.font = '800 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        const areaCx = cycleShape === 'rect' ? (x1 + x2) * 0.5 : x1 + (x2 - x1) * 0.36;
        const areaCy = cycleShape === 'rect' ? (yTop + yBot) * 0.5 : yBot - (yBot - yTop) * 0.32;
        ctx.fillText(`W = ${cycleNetWorkJ >= 0 ? '+' : ''}${cycleNetWorkJ.toFixed(0)} J`, areaCx, areaCy);

        // Moving tracer bead
        const bx = vToPx(cycPt.vL);
        const by = pToPy(cycPt.pKPa);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        // State Function Two-Path Diagram: A(vLowL, pLowKPa) -> B(vHighL, pHighKPa)
        const x1 = vToPx(vLowL);
        const x2 = vToPx(vHighL);
        const yLow = pToPy(pLowKPa);
        const yHigh = pToPy(pHighKPa);

        // Path 1: A -> C(vLowL, pHighKPa) -> B(vHighL, pHighKPa)
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, yLow);
        if (pathFrac <= 0.5) {
          ctx.lineTo(x1, yLow + (yHigh - yLow) * (pathFrac * 2));
        } else {
          ctx.lineTo(x1, yHigh);
          ctx.lineTo(x1 + (x2 - x1) * ((pathFrac - 0.5) * 2), yHigh);
        }
        ctx.stroke();

        // Path 2: A -> D(vHighL, pLowKPa) -> B(vHighL, pHighKPa)
        ctx.strokeStyle = '#f59e0b';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(x1, yLow);
        if (pathFrac <= 0.5) {
          ctx.lineTo(x1 + (x2 - x1) * (pathFrac * 2), yLow);
        } else {
          ctx.lineTo(x2, yLow);
          ctx.lineTo(x2, yLow + (yHigh - yLow) * ((pathFrac - 0.5) * 2));
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Endpoints A and B
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(x1, yLow, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(x2, yHigh, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'right';
        ctx.fillText('A', x1 - 6, yLow + 12);
        ctx.fillStyle = '#6ee7b7';
        ctx.textAlign = 'left';
        ctx.fillText('B', x2 + 6, yHigh - 4);
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'center';
        ctx.fillText(`Path 1: W₁ = +${wPath1J.toFixed(0)} J`, (x1 + x2) * 0.5, yHigh - 10);
        ctx.fillStyle = '#fcd34d';
        ctx.fillText(`Path 2: W₂ = +${wPath2J.toFixed(0)} J`, (x1 + x2) * 0.5, yLow + 14);
      }

      // Axis ticks
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      for (const pv of [0, 200, 400, 600]) {
        ctx.fillText(`${pv}`, gx - 5, pToPy(pv) + 3);
      }
      ctx.textAlign = 'center';
      ctx.fillText('V (L)', gx + gw * 0.5, leftRect.y + leftRect.h - 6);

      // Right Card: State Function Gauge or Proof Table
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
        t2Sub === 'cycle'
          ? isCompact
            ? 'STATE CHECK (ΔU_cycle = 0)'
            : 'STATE FUNCTION CHECK (ΔU_cycle = 0)'
          : isCompact
            ? 'IDENTICAL ΔU PROOF'
            : 'IDENTICAL ΔU ACROSS BOTH PATHS',
        rightRect.x + 12,
        rightRect.y + 18,
      );

      if (t2Sub === 'cycle') {
        const cx = rightRect.x + rightRect.w * 0.5;
        const cy = rightRect.y + rightRect.h * 0.48;
        const gr = isCompact ? 38 : 48;
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, gr, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, gr, -Math.PI / 2, -Math.PI / 2 + cycleFrac * Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${cycleInstDeltaUJ >= 0 ? '+' : ''}${cycleInstDeltaUJ.toFixed(0)} J`, cx, cy + 4);

        ctx.fillStyle = '#6ee7b7';
        ctx.font = '700 9px Inter, system-ui, sans-serif';
        ctx.fillText('Returns to ΔU = 0 at Start!', cx, rightRect.y + rightRect.h - 24);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(cycPt.leg, cx, rightRect.y + rightRect.h - 10);
      } else {
        const bx = rightRect.x + 14;
        const bw = rightRect.w - 28;
        const rows = [
          { lbl: `Path 1 Work W₁`, val: `+${wPath1J.toFixed(0)} J`, col: '#38bdf8' },
          { lbl: `Path 2 Work W₂`, val: `+${wPath2J.toFixed(0)} J`, col: '#fbbf24' },
          { lbl: `Path 1 Heat Q₁`, val: `+${qPath1J.toFixed(0)} J`, col: '#38bdf8' },
          { lbl: `Path 2 Heat Q₂`, val: `+${qPath2J.toFixed(0)} J`, col: '#fbbf24' },
        ];
        rows.forEach((r, idx) => {
          const y0 = rightRect.y + 42 + idx * 24;
          ctx.fillStyle = '#cbd5e1';
          ctx.font = '600 9.5px Inter, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(r.lbl, bx, y0);
          ctx.fillStyle = r.col;
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.fillText(r.val, bx + bw, y0);
        });

        ctx.fillStyle = 'rgba(16,185,129,0.16)';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, rightRect.y + rightRect.h - 52, bw, 38, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#6ee7b7';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ΔU₁ = ΔU₂ = +${deltaUABJ.toFixed(0)} J ✓`, bx + bw * 0.5, rightRect.y + rightRect.h - 29);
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
    cycleShape,
    isClockwise,
    deltaPKPa,
    deltaVL,
    cycleFrac,
    cycPt.leg,
    cycleNetWorkJ,
    cycleInstDeltaUJ,
    pathFrac,
    wPath1J,
    wPath2J,
    qPath1J,
    qPath2J,
    deltaUABJ,
  ]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              P–V Indicator Diagram, Piston-Cylinder &amp; First Law Energy Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 11 • Isobaric, Isochoric, Isothermal &amp; Adiabatic Work, Cyclic Loop Area &amp; ΔU Path Independence
          </p>
        </div>

        {/* 2-Tab Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('processes')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'processes'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            4-Process Piston &amp; P–V Studio
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cycles')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'cycles'
                ? 'bg-emerald-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Cyclic Loops &amp; Path Proof
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: 4-PROCESS PISTON-CYLINDER & P-V INDICATOR DIAGRAM
         ===================================================================== */}
      {activeTab === 'processes' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* 5 Process Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { k: 'isobaric', lbl: 'Isobaric (P = const)' },
                { k: 'isochoric', lbl: 'Isochoric (V = const)' },
                { k: 'isothermal', lbl: 'Isothermal (T = const)' },
                { k: 'adiabatic', lbl: 'Adiabatic (ΔQ = 0)' },
                { k: 'compare', lbl: 'Compare All 4 Overlay' },
              ] as const
            ).map((item) => (
              <button
                key={item.k}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setProcKey(item.k);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  procKey === item.k
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                {item.lbl}
              </button>
            ))}
          </div>

          {/* Gas Type, Direction, Slider & Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
            <div className="lg:col-span-4 flex flex-wrap gap-1.5">
              {(Object.keys(GAS_TYPES) as GasTypeKey[]).map((gk) => (
                <button
                  key={gk}
                  type="button"
                  onClick={() => setGasKey(gk)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                    gasKey === gk
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  {GAS_TYPES[gk].label}
                </button>
              ))}
              <div className="w-full flex gap-1.5 mt-1">
                <button
                  type="button"
                  onClick={() => setDirKey('expansion')}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                    dirKey === 'expansion'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  {procKey === 'isochoric' ? 'Heating (T ↑)' : 'Expansion (V₁ → V₂)'}
                </button>
                <button
                  type="button"
                  onClick={() => setDirKey('compression')}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                    dirKey === 'compression'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  {procKey === 'isochoric' ? 'Cooling (T ↓)' : 'Compression (V₂ → V₁)'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Process Progress</span>
                <span className="font-mono text-cyan-300 font-bold">{Math.round(progress * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={progress * 100}
                aria-label="Thermodynamic process progress percentage"
                onChange={(e) => {
                  setIsPlaying(false);
                  setProgress(Number(e.target.value) / 100);
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="lg:col-span-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (progress >= 0.99) setProgress(0);
                  setIsPlaying((v) => !v);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
              >
                {isPlaying ? 'Pause' : 'Play / Pause'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setProgress(0);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div ref={procWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={procCanvasRef} className="block w-full" />
          </div>

          {/* First Law Energy Audit Strip */}
          <div className="px-3.5 py-2 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              <strong className="!text-white font-bold">Energy Conservation Audit:</strong>{' '}
              ΔQ ({currentState.dqJ.toFixed(0)} J) = ΔU ({currentState.duJ.toFixed(0)} J) + ΔW ({currentState.dwJ.toFixed(0)} J)
            </span>
            <span className="font-mono font-bold text-emerald-300">FIRST LAW: ΔQ = ΔU + ΔW ✓</span>
          </div>

          {/* 5 Telemetry Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Heat Supplied</span> ΔQ
              </div>
              <div className={`mt-1 text-sm sm:text-base font-bold font-mono ${Math.abs(currentState.dqJ) < 1 ? 'text-amber-300' : 'text-rose-300'}`}>
                {currentState.dqJ.toFixed(0)} J
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Internal Energy</span> ΔU
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                {currentState.duJ.toFixed(0)} J
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Work Done</span> ΔW
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                {currentState.dwJ.toFixed(0)} J
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Temperature</span> T
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-white">
                {currentState.tK.toFixed(1)} K
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">State</span> (V, P)
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-cyan-300">
                {currentState.vL.toFixed(1)} L, {currentState.pKPa.toFixed(0)} kPa
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: CYCLIC LOOPS & PATH-INDEPENDENCE PROOF
         ===================================================================== */}
      {activeTab === 'cycles' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT2Sub('cycle')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'cycle'
                    ? 'bg-emerald-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Closed Cycle (ΔU_cycle = 0)
              </button>
              <button
                type="button"
                onClick={() => setT2Sub('pathproof')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'pathproof'
                    ? 'bg-sky-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Path Independence Proof (A → B)
              </button>
            </div>
          </div>

          {t2Sub === 'cycle' ? (
            <div className="space-y-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCycleShape('rect')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    cycleShape === 'rect'
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  Rectangular Cycle (Isobaric + Isochoric)
                </button>
                <button
                  type="button"
                  onClick={() => setCycleShape('tri')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    cycleShape === 'tri'
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  Triangular Cycle (NCERT D→E→F→D)
                </button>
                <button
                  type="button"
                  onClick={() => setIsClockwise((v) => !v)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    isClockwise
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-rose-500/20 border-rose-400 text-rose-200'
                  }`}
                >
                  {isClockwise ? 'Clockwise (W > 0 — Work BY Gas)' : 'Anticlockwise (W < 0 — Work ON Gas)'}
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                <div className="lg:col-span-4 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-semibold">Pressure Span ΔP</span>
                    <span className="font-mono text-cyan-300 font-bold">{deltaPKPa} kPa</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={400}
                    step={25}
                    value={deltaPKPa}
                    aria-label="Pressure span delta P in kPa"
                    onChange={(e) => setDeltaPKPa(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div className="lg:col-span-4 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-semibold">Volume Span ΔV</span>
                    <span className="font-mono text-amber-300 font-bold">{deltaVL.toFixed(1)} L</span>
                  </div>
                  <input
                    type="range"
                    min={2.0}
                    max={6.0}
                    step={0.5}
                    value={deltaVL}
                    aria-label="Volume span delta V in Litres"
                    onChange={(e) => setDeltaVL(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCycling((v) => !v)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-400 text-slate-950 hover:bg-emerald-300 cursor-pointer"
                  >
                    {isCycling ? 'Pause Cycle' : 'Run Cycle / Pause'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCycling(false);
                      setCycleFrac(0);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
              <div className="text-xs text-slate-300">
                <strong className="!text-white">Comparing Path 1 (Isochoric → Isobaric)</strong> vs.{' '}
                <strong className="text-amber-300">Path 2 (Isobaric → Isochoric)</strong> between states A and B:
              </div>
              <button
                type="button"
                onClick={() => {
                  setPathFrac(0);
                  setIsAnimatingPaths(true);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-400 text-slate-950 hover:bg-sky-300 cursor-pointer"
              >
                Animate Both Paths A → B
              </button>
            </div>
          )}

          {/* Tab 2 Canvas */}
          <div ref={cycleWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={cycleCanvasRef} className="block w-full" />
          </div>

          {/* Telemetry Cards */}
          {t2Sub === 'cycle' ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Net Work</span> W_net
                </div>
                <div className={`mt-1 text-sm sm:text-base font-bold font-mono ${cycleNetWorkJ >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                  {cycleNetWorkJ >= 0 ? '+' : ''}{cycleNetWorkJ.toFixed(0)} J
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Full Cycle</span> ΔU_cycle
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">0.0 J ✓</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Net Heat</span> ΔQ_net
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                  {cycleNetWorkJ >= 0 ? '+' : ''}{cycleNetWorkJ.toFixed(0)} J
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Current Leg</span>
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-white">{cycPt.leg}</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Path 1 Work</span> W₁
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">+{wPath1J.toFixed(0)} J</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Path 2 Work</span> W₂
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">+{wPath2J.toFixed(0)} J</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Path 1 Heat</span> Q₁
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">+{qPath1J.toFixed(0)} J</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Path 2 Heat</span> Q₂
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">+{qPath2J.toFixed(0)} J</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                  <span className="uppercase">Identical</span> ΔU₁ = ΔU₂
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">+{deltaUABJ.toFixed(0)} J ✓</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
