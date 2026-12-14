import React, { useEffect, useMemo, useRef, useState } from 'react';

type LabTab = 'spring' | 'collisions';
type SurfaceMode = 'ideal' | 'rough';
type CollisionPhase = 'before' | 'after' | 'done';

const G_FRICTION = 10.0;
const MU_K = 0.15;
const X_LIMIT = 2.0;

function drawCanvasArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.4,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const angle = Math.atan2(dy, dx);
  const headLen = Math.min(9, Math.max(5, len * 0.28));

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const Class11WorkEnergySim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('spring');
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  // ===========================================================================
  // TAB 1 STATE: VARIABLE SPRING-FORCE & POTENTIAL ENERGY WELL STUDIO
  // ===========================================================================
  const [kVal, setKVal] = useState<number>(50);
  const [massBlock, setMassBlock] = useState<number>(2.0);
  const [xMax, setXMax] = useState<number>(1.5);
  const [surfaceMode, setSurfaceMode] = useState<SurfaceMode>('ideal');
  const [springPlaying, setSpringPlaying] = useState<boolean>(() => !prefersReducedMotion);

  const springCanvasRef = useRef<HTMLCanvasElement>(null);
  const springWrapRef = useRef<HTMLDivElement>(null);
  const [springBoxW, setSpringBoxW] = useState<number>(760);
  const rafSpringRef = useRef<number | null>(null);

  const springPhysRef = useRef({
    x: 1.5,
    v: 0,
    e0: 0.5 * 50 * 1.5 * 1.5,
    thermal: 0,
    arrested: false,
    lastTs: 0,
  });

  const [springTel, setSpringTel] = useState(() => {
    const e0 = 0.5 * 50 * 1.5 * 1.5;
    return {
      x: 1.5,
      v: 0,
      fs: -75,
      pe: e0,
      ke: 0,
      thermal: 0,
      eTotal: e0,
      e0,
      vMax: 1.5 * Math.sqrt(50 / 2.0),
      arrested: false,
    };
  });

  const resetSpringState = (
    nextK = kVal,
    nextM = massBlock,
    nextXm = xMax,
    startX = nextXm,
    startV = 0,
    autoPlay = !prefersReducedMotion,
  ) => {
    const e0 = 0.5 * nextK * nextXm * nextXm;
    springPhysRef.current = {
      x: startX,
      v: startV,
      e0,
      thermal: 0,
      arrested: false,
      lastTs: 0,
    };
    const pe = 0.5 * nextK * startX * startX;
    const ke = 0.5 * nextM * startV * startV;
    setSpringTel({
      x: startX,
      v: startV,
      fs: -nextK * startX,
      pe,
      ke,
      thermal: 0,
      eTotal: pe + ke,
      e0,
      vMax: nextXm * Math.sqrt(nextK / nextM),
      arrested: false,
    });
    setSpringPlaying(autoPlay);
  };

  // ResizeObserver for Crisp High-DPI Spring Canvas
  useEffect(() => {
    const el = springWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 120) {
          setSpringBoxW(Math.floor(entry.contentRect.width));
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeTab]);

  // 60 FPS Sub-stepped Velocity Verlet Spring Integrator & Multi-Panel Canvas Renderer
  useEffect(() => {
    if (activeTab !== 'spring') return;

    const drawSpringScene = () => {
      const canvas = springCanvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(320, springBoxW);
      const cssH = cssW < 560 ? 520 : 410;
      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cssW, cssH);

      // Subtle Obsidian Blueprint Background Grid
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < cssW; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, cssH);
        ctx.stroke();
      }
      for (let gy = 0; gy < cssH; gy += 24) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(cssW, gy);
        ctx.stroke();
      }

      const st = springPhysRef.current;
      const e0 = Math.max(0.1, st.e0);
      const pe = 0.5 * kVal * st.x * st.x;
      const ke = 0.5 * massBlock * st.v * st.v;
      const eTotal = pe + ke;
      const fs = -kVal * st.x;
      const vMaxTheo = Math.max(0.05, xMax * Math.sqrt(kVal / massBlock));

      // =========================================================================
      // PANEL 1 (TOP): ANIMATED SPRING-BLOCK TRACK
      // =========================================================================
      const trackPadL = 22;
      const trackPadR = 22;
      const wallX = trackPadL + 26;
      const trackRight = cssW - trackPadR;
      const trackLeft = wallX + 76;
      const trackMidX = (trackLeft + trackRight) / 2;
      const halfRangePx = (trackRight - trackLeft) * 0.44;
      const xToTrackPx = (xv: number) => trackMidX + (xv / X_LIMIT) * halfRangePx;

      const trackBaseY = 104;

      // Top Track Title & Mode Status Pill
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('SPRING–BLOCK TRACK (x ∈ [-2.0 m, +2.0 m])', trackPadL, 20);

      // Track Surface Base & Friction Stipple
      ctx.fillStyle = surfaceMode === 'rough' ? 'rgba(244, 63, 94, 0.12)' : 'rgba(56, 189, 248, 0.08)';
      ctx.fillRect(wallX, trackBaseY, trackRight - wallX, 12);
      ctx.strokeStyle = surfaceMode === 'rough' ? '#fb7185' : '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wallX, trackBaseY);
      ctx.lineTo(trackRight, trackBaseY);
      ctx.stroke();

      if (surfaceMode === 'rough') {
        ctx.fillStyle = 'rgba(251, 113, 133, 0.55)';
        for (let sx = wallX + 6; sx < trackRight - 4; sx += 11) {
          ctx.beginPath();
          ctx.arc(sx, trackBaseY + 6, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Left Rigid Wall with Hatch Lines
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(trackPadL, 38, wallX - trackPadL, trackBaseY + 14 - 38);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wallX, 38);
      ctx.lineTo(wallX, trackBaseY + 14);
      ctx.stroke();
      ctx.lineWidth = 1.2;
      for (let hy = 46; hy < trackBaseY + 10; hy += 12) {
        ctx.beginPath();
        ctx.moveTo(trackPadL + 4, hy);
        ctx.lineTo(wallX - 2, hy - 8);
        ctx.stroke();
      }

      // Equilibrium Line (x = 0) & +/- x_m Bounds
      const xmMinusX = xToTrackPx(-xMax);
      const xmPlusX = xToTrackPx(xMax);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(trackMidX, 36);
      ctx.lineTo(trackMidX, trackBaseY + 26);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
      ctx.beginPath();
      ctx.moveTo(xmMinusX, 46);
      ctx.lineTo(xmMinusX, trackBaseY);
      ctx.moveTo(xmPlusX, 46);
      ctx.lineTo(xmPlusX, trackBaseY);
      ctx.stroke();
      ctx.restore();

      // Ruler Ticks & Labels
      ctx.fillStyle = '#64748b';
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      [-2, -1, 0, 1, 2].forEach((tick) => {
        const tx = xToTrackPx(tick);
        ctx.strokeStyle = tick === 0 ? '#34d399' : '#475569';
        ctx.lineWidth = tick === 0 ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(tx, trackBaseY);
        ctx.lineTo(tx, trackBaseY + 7);
        ctx.stroke();
        ctx.fillStyle = tick === 0 ? '#6ee7b7' : '#94a3b8';
        ctx.fillText(tick === 0 ? 'x=0' : `${tick > 0 ? '+' : ''}${tick}m`, tx, trackBaseY + 22);
      });

      // Block & Animated Helical Spring Coil
      const blockW = Math.min(54, Math.max(36, 32 + massBlock * 2.1));
      const blockH = Math.min(42, Math.max(30, 28 + massBlock * 1.2));
      const blockCx = xToTrackPx(st.x);
      const blockLeft = blockCx - blockW / 2;
      const blockTop = trackBaseY - blockH;
      const springMidY = blockTop + blockH / 2;

      // Zigzag glowing helical spring connecting wallX to blockLeft
      const coils = 11;
      const span = Math.max(24, blockLeft - wallX);
      const lead = 10;
      const coilSpan = span - lead * 2;
      const amp = Math.max(6, Math.min(13, 14 - kVal / 38));
      ctx.save();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = Math.min(3.4, 1.8 + kVal / 140);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(wallX, springMidY);
      ctx.lineTo(wallX + lead, springMidY);
      for (let i = 1; i <= coils * 2 - 1; i++) {
        const px = wallX + lead + (coilSpan * i) / (coils * 2);
        const py = springMidY + (i % 2 === 1 ? -amp : amp);
        ctx.lineTo(px, py);
      }
      ctx.lineTo(blockLeft - lead, springMidY);
      ctx.lineTo(blockLeft, springMidY);
      ctx.stroke();
      ctx.restore();

      // Sliding Block
      const blockGrad = ctx.createLinearGradient(blockLeft, blockTop, blockLeft, trackBaseY);
      blockGrad.addColorStop(0, '#0284c7');
      blockGrad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = blockGrad;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(blockLeft, blockTop, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${massBlock.toFixed(1)}kg`, blockCx, blockTop + blockH / 2 + 4);

      // Force Vector F_s = -kx (Rose) & Velocity Vector v (Cyan)
      const fLen = Math.max(-72, Math.min(72, (fs / Math.max(1, kVal * xMax)) * 64));
      if (Math.abs(fLen) > 4) {
        const fy = blockTop - 10;
        drawCanvasArrow(ctx, blockCx, fy, blockCx + fLen, fy, '#fb7185', 2.4);
        ctx.fillStyle = '#fda4af';
        ctx.font = '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = fLen > 0 ? 'left' : 'right';
        ctx.fillText(`Fs`, blockCx + fLen + (fLen > 0 ? 4 : -4), fy + 3);
      }

      const vLen = Math.max(-72, Math.min(72, (st.v / vMaxTheo) * 64));
      if (Math.abs(vLen) > 4) {
        const vy = blockTop - 25;
        drawCanvasArrow(ctx, blockCx, vy, blockCx + vLen, vy, '#38bdf8', 2.4);
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = vLen > 0 ? 'left' : 'right';
        ctx.fillText(`v`, blockCx + vLen + (vLen > 0 ? 4 : -4), vy + 3);
      }

      // =========================================================================
      // PANELS 2 & 3 (BOTTOM): LEFT F_s = -kx WORK TRIANGLE | RIGHT PE WELL
      // =========================================================================
      const stacked = cssW < 560;
      const pTop = 148;
      const panelGap = 16;
      const leftRect = stacked
        ? { x: 16, y: pTop, w: cssW - 32, h: 168 }
        : { x: 16, y: pTop, w: (cssW - 32 - panelGap) / 2, h: cssH - pTop - 14 };
      const rightRect = stacked
        ? { x: 16, y: pTop + 182, w: cssW - 32, h: 174 }
        : { x: 16 + (cssW - 32 - panelGap) / 2 + panelGap, y: pTop, w: (cssW - 32 - panelGap) / 2, h: cssH - pTop - 14 };

      // ---- LEFT PLOT: F_s = -kx vs x ----
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(leftRect.x, leftRect.y, leftRect.w, leftRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Variable Spring Force  F_s = −kx', leftRect.x + 12, leftRect.y + 18);
      ctx.fillStyle = '#2dd4bf';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`W_s = ${(-pe).toFixed(1)} J`, leftRect.x + leftRect.w - 12, leftRect.y + 18);

      const fOx = leftRect.x + leftRect.w * 0.5;
      const fOy = leftRect.y + leftRect.h * 0.56;
      const fHalfW = leftRect.w * 0.39;
      const fHalfH = leftRect.h * 0.32;
      const fScaleMax = Math.max(40, kVal * X_LIMIT);

      // Axes
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(leftRect.x + 22, fOy);
      ctx.lineTo(leftRect.x + leftRect.w - 18, fOy);
      ctx.moveTo(fOx, leftRect.y + 28);
      ctx.lineTo(fOx, leftRect.y + leftRect.h - 14);
      ctx.stroke();

      const fxToPx = (xv: number) => fOx + (xv / X_LIMIT) * fHalfW;
      const fyToPx = (fv: number) => fOy - (fv / fScaleMax) * fHalfH;

      // Dynamic Shaded Work Triangle between 0 and x(t)
      const curFxX = fxToPx(st.x);
      const curFxY = fyToPx(fs);
      ctx.fillStyle = st.x >= 0 ? 'rgba(45, 212, 191, 0.25)' : 'rgba(251, 113, 133, 0.25)';
      ctx.beginPath();
      ctx.moveTo(fOx, fOy);
      ctx.lineTo(curFxX, fOy);
      ctx.lineTo(curFxX, curFxY);
      ctx.closePath();
      ctx.fill();

      // F_s = -kx straight negative-slope line
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fxToPx(-X_LIMIT), fyToPx(kVal * X_LIMIT));
      ctx.lineTo(fxToPx(X_LIMIT), fyToPx(-kVal * X_LIMIT));
      ctx.stroke();

      // Drop-line & live dot on F_s curve
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(curFxX, fOy);
      ctx.lineTo(curFxX, curFxY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#fb7185';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(curFxX, curFxY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('+x', leftRect.x + leftRect.w - 14, fOy - 5);
      ctx.textAlign = 'left';
      ctx.fillText('F_s', fOx + 5, leftRect.y + 36);

      // ---- RIGHT PLOT: PARABOLIC POTENTIAL ENERGY WELL U(x) = 1/2 k x^2 ----
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(rightRect.x, rightRect.y, rightRect.w, rightRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Potential Energy Well  U(x) = ½kx²', rightRect.x + 12, rightRect.y + 18);
      ctx.fillStyle = '#34d399';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`E = ${eTotal.toFixed(1)} J`, rightRect.x + rightRect.w - 12, rightRect.y + 18);

      const uOx = rightRect.x + rightRect.w * 0.5;
      const uOy = rightRect.y + rightRect.h - 24;
      const uHalfW = rightRect.w * 0.39;
      const uH = rightRect.h - 62;
      const uScaleMax = Math.max(10, e0 * 1.18);

      // Axes
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rightRect.x + 22, uOy);
      ctx.lineTo(rightRect.x + rightRect.w - 18, uOy);
      ctx.moveTo(uOx, rightRect.y + 28);
      ctx.lineTo(uOx, uOy);
      ctx.stroke();

      const uxToPx = (xv: number) => uOx + (xv / X_LIMIT) * uHalfW;
      const uyToPx = (ev: number) => uOy - Math.min(1.15, Math.max(0, ev / uScaleMax)) * uH;

      // Initial E0 Reference Line (dashed slate)
      const e0Y = uyToPx(e0);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(uxToPx(-X_LIMIT), e0Y);
      ctx.lineTo(uxToPx(X_LIMIT), e0Y);
      ctx.stroke();
      ctx.restore();

      // Current Total Mechanical Energy E(t) Horizontal Line (Emerald)
      const eCurY = uyToPx(eTotal);
      const ampCur = Math.sqrt((2 * eTotal) / kVal);
      const boundL = uxToPx(-ampCur);
      const boundR = uxToPx(ampCur);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(uxToPx(-X_LIMIT), eCurY);
      ctx.lineTo(uxToPx(X_LIMIT), eCurY);
      ctx.stroke();

      // Shaded Turning-Point Bounds on current E(t) line
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(boundL, eCurY, 3, 0, Math.PI * 2);
      ctx.arc(boundR, eCurY, 3, 0, Math.PI * 2);
      ctx.fill();

      // Parabolic Potential Energy Curve U(x) = 1/2 k x^2 (clamped cleanly inside panel top)
      const xClipMax = Math.min(X_LIMIT, Math.sqrt((2 * uScaleMax * 1.05) / kVal));
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const xv = -xClipMax + (2 * xClipMax * i) / 48;
        const px = uxToPx(xv);
        const py = uyToPx(0.5 * kVal * xv * xv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Vertical PE (Amber) & KE (Cyan) Energy Segments Directly at x(t)!
      const beadX = uxToPx(st.x);
      const beadY = uyToPx(pe);

      // Amber PE segment from axis uOy up to beadY
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(beadX, uOy);
      ctx.lineTo(beadX, beadY);
      ctx.stroke();

      // Cyan KE segment from beadY up to eCurY
      if (eCurY < beadY - 1.5) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(beadX, beadY);
        ctx.lineTo(beadX, eCurY);
        ctx.stroke();
      }

      // Live Bead on Parabola
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(beadX, beadY, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Legend markers
      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 9.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('PE = ½kx²', rightRect.x + 14, rightRect.y + 42);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('KE = E − U', rightRect.x + 14, rightRect.y + 56);

      ctx.restore();
    };

    const tick = (ts: number) => {
      const st = springPhysRef.current;
      if (springPlaying && !st.arrested) {
        if (!st.lastTs) st.lastTs = ts;
        const rawDt = Math.min(0.032, Math.max(0.001, (ts - st.lastTs) / 1000));
        st.lastTs = ts;

        const subSteps = 16;
        const h = rawDt / subSteps;
        const fk = surfaceMode === 'rough' ? MU_K * massBlock * G_FRICTION : 0;

        for (let s = 0; s < subSteps; s++) {
          if (st.arrested) break;
          const prevX = st.x;
          const prevV = st.v;

          if (surfaceMode === 'rough' && Math.abs(prevV) < 0.012 && Math.abs(-kVal * prevX) <= fk) {
            st.v = 0;
            st.arrested = true;
            break;
          }

          const signV = prevV !== 0 ? Math.sign(prevV) : Math.sign(prevX) * -1;
          const a1 = (-kVal * prevX - fk * signV) / massBlock;
          const xNext = prevX + prevV * h + 0.5 * a1 * h * h;
          const vMid = prevV + a1 * h;

          // Zero-crossing static arrest check in rough mode
          if (surfaceMode === 'rough' && prevV !== 0 && Math.sign(vMid) !== Math.sign(prevV)) {
            if (Math.abs(-kVal * xNext) <= fk) {
              st.x = xNext;
              st.v = 0;
              st.arrested = true;
              const dThermal = Math.abs(xNext - prevX) * fk;
              st.thermal = Math.min(st.e0, st.thermal + dThermal);
              break;
            }
          }

          const signV2 = vMid !== 0 ? Math.sign(vMid) : signV;
          const a2 = (-kVal * xNext - fk * signV2) / massBlock;
          st.x = Math.max(-X_LIMIT, Math.min(X_LIMIT, xNext));
          st.v = prevV + 0.5 * (a1 + a2) * h;

          if (surfaceMode === 'rough') {
            st.thermal = Math.min(st.e0, st.thermal + fk * Math.abs(st.x - prevX));
          }
        }

        const pe = 0.5 * kVal * st.x * st.x;
        const ke = 0.5 * massBlock * st.v * st.v;
        setSpringTel({
          x: st.x,
          v: st.v,
          fs: -kVal * st.x,
          pe,
          ke,
          thermal: surfaceMode === 'ideal' ? 0 : Math.max(0, st.e0 - (pe + ke)),
          eTotal: pe + ke,
          e0: st.e0,
          vMax: xMax * Math.sqrt(kVal / massBlock),
          arrested: st.arrested,
        });
      } else {
        st.lastTs = 0;
      }

      drawSpringScene();
      rafSpringRef.current = requestAnimationFrame(tick);
    };

    rafSpringRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafSpringRef.current) cancelAnimationFrame(rafSpringRef.current);
      rafSpringRef.current = null;
    };
  }, [activeTab, springPlaying, kVal, massBlock, xMax, surfaceMode, springBoxW]);

  // ===========================================================================
  // TAB 2 STATE: 1D ELASTIC & INELASTIC COLLISIONS AIR-TRACK STUDIO
  // ===========================================================================
  const [m1, setM1] = useState<number>(4.0);
  const [m2, setM2] = useState<number>(4.0);
  const [u1, setU1] = useState<number>(8.0);
  const [u2, setU2] = useState<number>(0.0);
  const [restitution, setRestitution] = useState<number>(1.0);
  const [colPlaying, setColPlaying] = useState<boolean>(false);
  const [colPhase, setColPhase] = useState<CollisionPhase>('before');

  const colCanvasRef = useRef<HTMLCanvasElement>(null);
  const colWrapRef = useRef<HTMLDivElement>(null);
  const [colBoxW, setColBoxW] = useState<number>(760);
  const rafColRef = useRef<number | null>(null);

  const colPhysRef = useRef({
    x1: -4.8,
    x2: 2.2,
    v1: 8.0,
    v2: 0.0,
    phase: 'before' as CollisionPhase,
    flash: 0,
    lastTs: 0,
  });

  // Exact analytical 1D collision results (momentum + restitution)
  const colAnalytics = useMemo(() => {
    const totalM = m1 + m2;
    const uRel = u1 - u2;
    const canCollide = uRel > 0.05;
    const pInit = m1 * u1 + m2 * u2;
    const v1Final = canCollide ? (m1 * u1 + m2 * u2 - m2 * restitution * uRel) / totalM : u1;
    const v2Final = canCollide ? (m1 * u1 + m2 * u2 + m1 * restitution * uRel) / totalM : u2;
    const pFinal = m1 * v1Final + m2 * v2Final;
    const kInit = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
    const kFinal = 0.5 * m1 * v1Final * v1Final + 0.5 * m2 * v2Final * v2Final;
    const kLoss = Math.max(0, kInit - kFinal);
    const kLossPct = kInit > 0.001 ? (kLoss / kInit) * 100 : 0;
    return { canCollide, pInit, pFinal, v1Final, v2Final, kInit, kFinal, kLoss, kLossPct };
  }, [m1, m2, u1, u2, restitution]);

  const resetCollisionState = (
    nextU1 = u1,
    nextU2 = u2,
    autoStart = false,
  ) => {
    colPhysRef.current = {
      x1: -4.8,
      x2: 2.2,
      v1: nextU1,
      v2: nextU2,
      phase: 'before',
      flash: 0,
      lastTs: 0,
    };
    setColPhase('before');
    setColPlaying(autoStart);
  };

  // ResizeObserver for High-DPI Air-Track Canvas
  useEffect(() => {
    const el = colWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 120) {
          setColBoxW(Math.floor(entry.contentRect.width));
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeTab]);

  // 60 FPS Air-Track Collision Integrator & Renderer
  useEffect(() => {
    if (activeTab !== 'collisions') return;

    const hw1Px = 22 + m1 * 2.2;
    const hw2Px = 22 + m2 * 2.2;
    const trackWorldMin = -11;
    const trackWorldMax = 11;

    const drawCollisionScene = () => {
      const canvas = colCanvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(320, colBoxW);
      const cssH = 225;
      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      // Background grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < cssW; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, cssH);
        ctx.stroke();
      }
      for (let gy = 0; gy < cssH; gy += 24) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(cssW, gy);
        ctx.stroke();
      }

      const margin = 38;
      const worldToPx = (xw: number) =>
        margin + ((xw - trackWorldMin) / (trackWorldMax - trackWorldMin)) * (cssW - margin * 2);
      const railY = 166;

      // Air-track rails & tick marks
      ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.fillRect(margin - 12, railY, cssW - margin * 2 + 24, 14);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(margin - 12, railY);
      ctx.lineTo(cssW - margin + 12, railY);
      ctx.stroke();

      // End bumpers
      ctx.fillStyle = '#334155';
      ctx.fillRect(margin - 14, railY - 46, 8, 60);
      ctx.fillRect(cssW - margin + 6, railY - 46, 8, 60);

      for (let wx = -10; wx <= 10; wx += 2) {
        const px = worldToPx(wx);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, railY);
        ctx.lineTo(px, railY + 6);
        ctx.stroke();
      }

      const st = colPhysRef.current;
      const c1X = worldToPx(st.x1);
      const c2X = worldToPx(st.x2);

      // Impact Flash Shock-Ring
      if (st.flash > 0.02) {
        const flashX = (c1X + hw1Px + c2X - hw2Px) / 2;
        const flashY = railY - 26;
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${st.flash})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(flashX, flashY, (1 - st.flash) * 44 + 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(253, 224, 71, ${st.flash * 0.4})`;
        ctx.beginPath();
        ctx.arc(flashX, flashY, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Helper to render proportional mass block + live velocity arrow
      const renderMassBlock = (
        cx: number,
        hw: number,
        massKg: number,
        vel: number,
        label: string,
        fillTop: string,
        fillBot: string,
        strokeHex: string,
      ) => {
        const h = 34 + massKg * 2.8;
        const top = railY - h;
        const grad = ctx.createLinearGradient(cx - hw, top, cx - hw, railY);
        grad.addColorStop(0, fillTop);
        grad.addColorStop(1, fillBot);
        ctx.fillStyle = grad;
        ctx.strokeStyle = strokeHex;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(cx - hw, top, hw * 2, h, 7);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${label}: ${massKg.toFixed(1)}kg`, cx, top + h / 2 + 4);

        // Live velocity vector above block (staggered between m1 and m2 so flush coupled blocks never overlap labels)
        const vecY = label === 'm₁' ? top - 28 : top - 14;
        if (Math.abs(vel) > 0.15) {
          const arrowLen = Math.max(-88, Math.min(88, vel * 7.2));
          drawCanvasArrow(ctx, cx, vecY, cx + arrowLen, vecY, strokeHex, 2.6);
          ctx.fillStyle = strokeHex;
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.textAlign = arrowLen >= 0 ? 'left' : 'right';
          ctx.fillText(`${vel >= 0 ? '+' : ''}${vel.toFixed(1)} m/s`, cx + arrowLen + (arrowLen >= 0 ? 5 : -5), vecY + 4);
        } else {
          ctx.fillStyle = '#94a3b8';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('v = 0.0 m/s', cx, vecY + 2);
        }
      };

      renderMassBlock(c1X, hw1Px, m1, st.v1, 'm₁', '#0284c7', '#1e3a8a', '#38bdf8');
      renderMassBlock(c2X, hw2Px, m2, st.v2, 'm₂', '#d97706', '#78350f', '#fbbf24');

      // Coupled indicator badge if stuck together (e === 0 post-impact)
      if (st.phase !== 'before' && restitution <= 0.01 && colAnalytics.canCollide) {
        const joinX = (c1X + hw1Px + c2X - hw2Px) / 2;
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(joinX - 3, railY - 36, 6, 36);
      }

      // Header overlay status inside air track
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      const statusText =
        !colAnalytics.canCollide
          ? 'NO APPROACH (Set u₁ > u₂)'
          : st.phase === 'before'
          ? 'PHASE: APPROACHING IMPACT'
          : st.phase === 'after'
          ? restitution <= 0.01
            ? 'POST-IMPACT: LOCKED TOGETHER (e = 0)'
            : restitution >= 0.99
            ? 'POST-IMPACT: ELASTIC SEPARATION (e = 1)'
            : `POST-IMPACT: INELASTIC (e = ${restitution.toFixed(2)})`
          : 'TRACK RUN COMPLETE — CLICK LAUNCH TO REPLAY';
      ctx.fillText(statusText, 18, 22);

      ctx.restore();
    };

    const tickCol = (ts: number) => {
      const st = colPhysRef.current;
      const cssW = Math.max(320, colBoxW);
      const margin = 38;
      const worldPerPx = (trackWorldMax - trackWorldMin) / (cssW - margin * 2);
      const minCenterDistWorld = (hw1Px + hw2Px) * worldPerPx;

      if (st.flash > 0) {
        st.flash = Math.max(0, st.flash - 0.035);
      }

      if (colPlaying && st.phase !== 'done') {
        if (!st.lastTs) st.lastTs = ts;
        const dt = Math.min(0.032, Math.max(0.001, (ts - st.lastTs) / 1000));
        st.lastTs = ts;

        const simScale = 0.65; // Clean pacing for human observation
        const nextX1 = st.x1 + st.v1 * dt * simScale;
        const nextX2 = st.x2 + st.v2 * dt * simScale;

        if (st.phase === 'before' && colAnalytics.canCollide && nextX2 - nextX1 <= minCenterDistWorld) {
          // Exact contact!
          const mid = (nextX1 + nextX2) / 2;
          st.x1 = mid - minCenterDistWorld / 2;
          st.x2 = mid + minCenterDistWorld / 2;
          st.v1 = colAnalytics.v1Final;
          st.v2 = colAnalytics.v2Final;
          st.phase = 'after';
          st.flash = 1.0;
          setColPhase('after');
        } else {
          st.x1 = nextX1;
          st.x2 = nextX2;
        }

        // Stop cleanly at track boundaries
        if (st.x1 < trackWorldMin + 0.8 || st.x2 > trackWorldMax - 0.8) {
          st.x1 = Math.max(trackWorldMin + 0.8, st.x1);
          st.x2 = Math.min(trackWorldMax - 0.8, st.x2);
          st.phase = 'done';
          setColPhase('done');
          setColPlaying(false);
        }
      } else {
        st.lastTs = 0;
      }

      drawCollisionScene();
      rafColRef.current = requestAnimationFrame(tickCol);
    };

    rafColRef.current = requestAnimationFrame(tickCol);
    return () => {
      if (rafColRef.current) cancelAnimationFrame(rafColRef.current);
      rafColRef.current = null;
    };
  }, [activeTab, colPlaying, m1, m2, restitution, colAnalytics, colBoxW]);

  const maxPBar = Math.max(10, Math.abs(colAnalytics.pInit) * 1.25);
  const maxKBar = Math.max(10, colAnalytics.kInit * 1.15);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar & Dual-Tab Switcher */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Variable Spring-Force, Potential Energy Well &amp; 1D Collisions Studio
            </h4>
            <p className="text-[11px] text-slate-400">
              Class XI NCERT Ch 5 • Interactive Work–Energy Theorem, U(x) Conservation &amp; Impact Lab
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('spring')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'spring'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            1. Spring Force &amp; PE Well
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('collisions')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'collisions'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            2. 1D Collisions Air-Track
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: VARIABLE SPRING-FORCE & POTENTIAL ENERGY WELL                  */}
      {/* ===================================================================== */}
      {activeTab === 'spring' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Presets + Surface Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setKVal(50);
                  setMassBlock(2.0);
                  setXMax(1.5);
                  setSurfaceMode('ideal');
                  resetSpringState(50, 2.0, 1.5, 1.5, 0, true);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-cyan-400 text-cyan-300 transition-colors cursor-pointer"
              >
                Ideal Oscillator (Conservative)
              </button>
              <button
                type="button"
                onClick={() => {
                  setKVal(180);
                  setMassBlock(4.0);
                  setXMax(1.0);
                  setSurfaceMode('ideal');
                  resetSpringState(180, 4.0, 1.0, 1.0, 0, true);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-amber-400 text-amber-300 transition-colors cursor-pointer"
              >
                Stiff Bumper Spring (High k)
              </button>
              <button
                type="button"
                onClick={() => {
                  setKVal(50);
                  setMassBlock(2.0);
                  setXMax(1.8);
                  setSurfaceMode('rough');
                  resetSpringState(50, 2.0, 1.8, 1.8, 0, true);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-rose-400 text-rose-300 transition-colors cursor-pointer"
              >
                Damped with Friction (Energy Loss)
              </button>
              <button
                type="button"
                onClick={() => {
                  const vMaxEq = xMax * Math.sqrt(kVal / massBlock);
                  setSurfaceMode('ideal');
                  resetSpringState(kVal, massBlock, xMax, 0, vMaxEq, false);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-emerald-500/40 bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 transition-colors cursor-pointer"
              >
                Freeze at Equilibrium (v_max)
              </button>
            </div>

            <div className="inline-flex rounded-xl border border-slate-700 bg-slate-900 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setSurfaceMode('ideal');
                  resetSpringState(kVal, massBlock, xMax, xMax, 0, !prefersReducedMotion);
                }}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  surfaceMode === 'ideal' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Frictionless Ideal
              </button>
              <button
                type="button"
                onClick={() => {
                  setSurfaceMode('rough');
                  resetSpringState(kVal, massBlock, xMax, xMax, 0, !prefersReducedMotion);
                }}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  surfaceMode === 'rough' ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Kinetic Friction μ = 0.15
              </button>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Spring Constant (k)</span>
                <span className="font-mono font-bold text-amber-300">{kVal} N/m</span>
              </div>
              <input
                type="range"
                aria-label="Spring Constant k"
                min={10}
                max={200}
                step={5}
                value={kVal}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setKVal(v);
                  resetSpringState(v, massBlock, xMax, xMax, 0, springPlaying);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Block Mass (m)</span>
                <span className="font-mono font-bold text-cyan-300">{massBlock.toFixed(1)} kg</span>
              </div>
              <input
                type="range"
                aria-label="Block Mass m"
                min={0.5}
                max={10}
                step={0.5}
                value={massBlock}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setMassBlock(v);
                  resetSpringState(kVal, v, xMax, xMax, 0, springPlaying);
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Initial Stretch (x_m)</span>
                <span className="font-mono font-bold text-emerald-300">{xMax.toFixed(2)} m</span>
              </div>
              <input
                type="range"
                aria-label="Initial Stretch x_m"
                min={0.2}
                max={2.0}
                step={0.05}
                value={xMax}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setXMax(v);
                  resetSpringState(kVal, massBlock, v, v, 0, springPlaying);
                }}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Canvas Container */}
          <div ref={springWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={springCanvasRef} className="block w-full" />
          </div>

          {/* Controls & Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (springPhysRef.current.arrested) {
                    resetSpringState(kVal, massBlock, xMax, xMax, 0, true);
                  } else {
                    setSpringPlaying((p) => !p);
                  }
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
              >
                {springPlaying && !springTel.arrested ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => resetSpringState(kVal, massBlock, xMax, xMax, 0, true)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>

            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                springTel.arrested
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  : surfaceMode === 'rough'
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              }`}
            >
              {springTel.arrested
                ? 'HALTED IN STATIC FRICTION ZONE'
                : surfaceMode === 'rough'
                ? 'NON-CONSERVATIVE FRICTION ACTIVE (ΔE = −Thermal)'
                : `CONSERVATIVE OSCILLATOR • v_max = ${springTel.vMax.toFixed(2)} m/s`}
            </span>
          </div>

          {/* Live 6-Card Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Position x(t)</div>
              <div className="font-mono font-bold text-sm text-white mt-0.5">{springTel.x.toFixed(2)} m</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-rose-400">Force F_s = −kx</div>
              <div className="font-mono font-bold text-sm text-rose-300 mt-0.5">{springTel.fs.toFixed(1)} N</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-cyan-400">Speed |v(t)|</div>
              <div className="font-mono font-bold text-sm text-cyan-300 mt-0.5">
                {Math.abs(springTel.v).toFixed(2)} m/s
                {Math.abs(springTel.x) < 0.04 && Math.abs(springTel.v) > 0.05 ? ' ★' : ''}
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-amber-400">Elastic PE (½kx²)</div>
              <div className="font-mono font-bold text-sm text-amber-300 mt-0.5">{springTel.pe.toFixed(1)} J</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-sky-400">Kinetic KE (½mv²)</div>
              <div className="font-mono font-bold text-sm text-sky-300 mt-0.5">{springTel.ke.toFixed(1)} J</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-emerald-400">Total E / Heat</div>
              <div className="font-mono font-bold text-sm text-emerald-300 mt-0.5">
                {springTel.eTotal.toFixed(1)} J / {springTel.thermal.toFixed(1)} J
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: 1D ELASTIC & INELASTIC COLLISIONS AIR-TRACK STUDIO             */}
      {/* ===================================================================== */}
      {activeTab === 'collisions' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* 4 Instant Textbook Collision Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setM1(4);
                setM2(4);
                setU1(8);
                setU2(0);
                setRestitution(1.0);
                resetCollisionState(8, 0, true);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-cyan-400 text-cyan-300 transition-colors cursor-pointer"
            >
              Equal Masses (e = 1): Velocity Swap
            </button>
            <button
              type="button"
              onClick={() => {
                setM1(1);
                setM2(10);
                setU1(10);
                setU2(0);
                setRestitution(1.0);
                resetCollisionState(10, 0, true);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-indigo-400 text-indigo-300 transition-colors cursor-pointer"
            >
              Light Hits Heavy Wall (m₂ ≫ m₁)
            </button>
            <button
              type="button"
              onClick={() => {
                setM1(10);
                setM2(1);
                setU1(6);
                setU2(0);
                setRestitution(1.0);
                resetCollisionState(6, 0, true);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-amber-400 text-amber-300 transition-colors cursor-pointer"
            >
              Heavy Hits Light (m₁ ≫ m₂)
            </button>
            <button
              type="button"
              onClick={() => {
                setM1(4);
                setM2(6);
                setU1(10);
                setU2(0);
                setRestitution(0.0);
                resetCollisionState(10, 0, true);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-rose-400 text-rose-300 transition-colors cursor-pointer"
            >
              Completely Inelastic (e = 0): Stick Together
            </button>
          </div>

          {/* 5 Collision Parameter Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-cyan-300 font-medium">Mass m₁</span>
                <span className="font-mono font-bold text-white">{m1.toFixed(1)} kg</span>
              </div>
              <input
                type="range"
                aria-label="Mass m1"
                min={1}
                max={10}
                step={0.5}
                value={m1}
                onChange={(e) => {
                  setM1(Number(e.target.value));
                  resetCollisionState(u1, u2, false);
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-amber-300 font-medium">Mass m₂</span>
                <span className="font-mono font-bold text-white">{m2.toFixed(1)} kg</span>
              </div>
              <input
                type="range"
                aria-label="Mass m2"
                min={1}
                max={10}
                step={0.5}
                value={m2}
                onChange={(e) => {
                  setM2(Number(e.target.value));
                  resetCollisionState(u1, u2, false);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-cyan-300 font-medium">Velocity u₁</span>
                <span className="font-mono font-bold text-white">{u1.toFixed(1)} m/s</span>
              </div>
              <input
                type="range"
                aria-label="Initial Velocity u1"
                min={0}
                max={12}
                step={0.5}
                value={u1}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setU1(val);
                  resetCollisionState(val, u2, false);
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-amber-300 font-medium">Velocity u₂</span>
                <span className="font-mono font-bold text-white">{u2.toFixed(1)} m/s</span>
              </div>
              <input
                type="range"
                aria-label="Initial Velocity u2"
                min={-8}
                max={6}
                step={0.5}
                value={u2}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setU2(val);
                  resetCollisionState(u1, val, false);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-emerald-300 font-medium">Restitution e</span>
                <span className="font-mono font-bold text-emerald-300">{restitution.toFixed(2)}</span>
              </div>
              <input
                type="range"
                aria-label="Coefficient of Restitution e"
                min={0}
                max={1}
                step={0.05}
                value={restitution}
                onChange={(e) => {
                  setRestitution(Number(e.target.value));
                  resetCollisionState(u1, u2, false);
                }}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Air-Track Canvas */}
          <div ref={colWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={colCanvasRef} className="block w-full" />
          </div>

          {/* Collision Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (colPhase === 'done') {
                    resetCollisionState(u1, u2, true);
                  } else {
                    setColPlaying((p) => !p);
                  }
                }}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
              >
                {colPlaying ? 'Pause' : colPhase === 'done' ? 'Replay Collision' : 'Launch Collision'}
              </button>
              <button
                type="button"
                onClick={() => resetCollisionState(u1, u2, false)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="text-xs font-mono text-slate-300">
              Predicted Final Speeds: <span className="text-cyan-300 font-bold">v₁ = {colAnalytics.v1Final.toFixed(2)} m/s</span>
              {' • '}
              <span className="text-amber-300 font-bold">v₂ = {colAnalytics.v2Final.toFixed(2)} m/s</span>
            </div>
          </div>

          {/* Side-by-Side Before vs. After Conservation Audit Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Momentum Audit Card */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Total Linear Momentum (p)
                </h5>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                  MOMENTUM CONSERVED (Δp = 0) ✓
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">Before Impact (p_i)</span>
                    <span className="font-mono font-bold text-cyan-300">{colAnalytics.pInit.toFixed(2)} kg·m/s</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-cyan-500 transition-all duration-300"
                      style={{ width: `${Math.min(100, (Math.abs(colAnalytics.pInit) / maxPBar) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">After Impact (p_f)</span>
                    <span className="font-mono font-bold text-emerald-300">{colAnalytics.pFinal.toFixed(2)} kg·m/s</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${Math.min(100, (Math.abs(colAnalytics.pFinal) / maxPBar) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Kinetic Energy & Thermal Loss Audit Card */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Kinetic Energy (K) &amp; Heat Loss (ΔK)
                </h5>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    colAnalytics.kLoss <= 0.05
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {colAnalytics.kLoss <= 0.05
                    ? '0.0 J (0%) Lost — Elastic'
                    : `ΔK = ${colAnalytics.kLoss.toFixed(1)} J (${colAnalytics.kLossPct.toFixed(1)}%) Lost`}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">Before Impact (K_i)</span>
                    <span className="font-mono font-bold text-amber-300">{colAnalytics.kInit.toFixed(1)} J</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${Math.min(100, (colAnalytics.kInit / maxKBar) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">After Impact (K_f)</span>
                    <span className="font-mono font-bold text-sky-300">{colAnalytics.kFinal.toFixed(1)} J</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-500 transition-all duration-300"
                      style={{ width: `${Math.min(100, (colAnalytics.kFinal / maxKBar) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Class11WorkEnergySim;
