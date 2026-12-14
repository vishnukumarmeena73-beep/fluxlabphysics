import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface FlightSummary {
  thetaDeg: number;
  v0: number;
  h0: number;
  g: number;
  vx: number;
  vy0: number;
  tPeak: number;
  yPeak: number;
  tFlight: number;
  range: number;
}

interface GhostTrail {
  id: number;
  thetaDeg: number;
  v0: number;
  h0: number;
  g: number;
  range: number;
  yPeak: number;
  tFlight: number;
  color: string;
}

const GHOST_COLORS = [
  'rgba(167, 139, 250, 0.55)',
  'rgba(52, 211, 153, 0.55)',
  'rgba(244, 114, 182, 0.55)',
  'rgba(96, 165, 250, 0.55)',
];

function computeFlight(v0: number, thetaDeg: number, h0: number, g: number): FlightSummary {
  const rad = (thetaDeg * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);
  const tPeak = vy0 > 0 ? vy0 / g : 0;
  const yPeak = h0 + (vy0 * vy0) / (2 * g);
  const disc = Math.max(0, vy0 * vy0 + 2 * g * h0);
  const tFlight = Math.max(0.05, (vy0 + Math.sqrt(disc)) / g);
  const range = vx * tFlight;
  return { thetaDeg, v0, h0, g, vx, vy0, tPeak, yPeak, tFlight, range };
}

function drawCanvasArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.2,
  headLen = 7,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ang = Math.atan2(dy, dx);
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
  ctx.lineTo(x2 - headLen * Math.cos(ang - Math.PI / 6), y2 - headLen * Math.sin(ang - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(ang + Math.PI / 6), y2 - headLen * Math.sin(ang + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function chooseNiceStep(span: number): number {
  if (span <= 12) return 2;
  if (span <= 30) return 5;
  if (span <= 70) return 10;
  if (span <= 140) return 20;
  if (span <= 280) return 40;
  return 50;
}

export const Class11ProjectileSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projectile' | 'vector'>('projectile');

  // Tab 1: Projectile Lab State
  const [v0, setV0] = useState<number>(28);
  const [angleDeg, setAngleDeg] = useState<number>(30);
  const [h0, setH0] = useState<number>(0);
  const [gravity, setGravity] = useState<number>(9.8);
  const [compareComp, setCompareComp] = useState<boolean>(false);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [showStrobe, setShowStrobe] = useState<boolean>(false);
  const [keepTrails, setKeepTrails] = useState<boolean>(true);
  const [ghostTrails, setGhostTrails] = useState<GhostTrail[]>([]);

  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMult, setSpeedMult] = useState<number>(1);

  // Tab 2: Vector Parallelogram Lab State
  const [vecA, setVecA] = useState<number>(6);
  const [vecB, setVecB] = useState<number>(5);
  const [vecTheta, setVecTheta] = useState<number>(60);
  const [showDiffVec, setShowDiffVec] = useState<boolean>(true);
  const [showCompDrops, setShowCompDrops] = useState<boolean>(true);

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasSize, setCanvasSize] = useState<{ w: number; h: number }>({ w: 720, h: 350 });
  const rafRef = useRef<number | null>(null);
  const ghostIdRef = useRef<number>(1);

  const flight = useMemo(
    () => computeFlight(v0, angleDeg, h0, gravity),
    [v0, angleDeg, h0, gravity],
  );

  const compAngleDeg = 90 - angleDeg;
  const isCompareActive = compareComp && h0 === 0 && angleDeg > 0 && angleDeg < 90;
  const compFlight = useMemo(
    () => (isCompareActive ? computeFlight(v0, compAngleDeg, 0, gravity) : null),
    [isCompareActive, v0, compAngleDeg, gravity],
  );

  const maxDisplayTime = useMemo(
    () => (compFlight ? Math.max(flight.tFlight, compFlight.tFlight) : flight.tFlight),
    [flight, compFlight],
  );

  const saveGhostSnapshot = useCallback(
    (snap: FlightSummary) => {
      if (!keepTrails) return;
      setGhostTrails((prev) => {
        const already = prev.some(
          (g) =>
            Math.abs(g.thetaDeg - snap.thetaDeg) < 0.1 &&
            Math.abs(g.v0 - snap.v0) < 0.1 &&
            Math.abs(g.h0 - snap.h0) < 0.1 &&
            Math.abs(g.g - snap.g) < 0.05,
        );
        if (already) return prev;
        const id = ghostIdRef.current++;
        const next: GhostTrail = {
          id,
          thetaDeg: snap.thetaDeg,
          v0: snap.v0,
          h0: snap.h0,
          g: snap.g,
          range: snap.range,
          yPeak: snap.yPeak,
          tFlight: snap.tFlight,
          color: GHOST_COLORS[(id - 1) % GHOST_COLORS.length],
        };
        return [...prev.slice(-3), next];
      });
    },
    [keepTrails],
  );

  // ResizeObserver for Crisp High-DPI Canvas
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(300, Math.floor(entry.contentRect.width));
        const h = w < 520 ? 290 : 355;
        setCanvasSize({ w, h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeTab]);

  // 60 FPS Animation Loop
  useEffect(() => {
    if (!isPlaying || activeTab !== 'projectile') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const effectiveMult = prefersReduced ? 2.5 : speedMult;
    let lastTs: number | null = null;

    const step = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000) * effectiveMult;
      lastTs = ts;
      let finished = false;
      setSimTime((prev) => {
        const next = prev + dt;
        if (next >= maxDisplayTime) {
          finished = true;
          return maxDisplayTime;
        }
        return next;
      });
      if (finished) {
        setIsPlaying(false);
        saveGhostSnapshot(flight);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, activeTab, speedMult, maxDisplayTime, flight, saveGhostSnapshot]);

  // Auto-render Canvas Scene on Every State Frame
  useEffect(() => {
    if (activeTab !== 'projectile') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const { w, h } = canvasSize;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#070d1a');
    bgGrad.addColorStop(1, '#0b1326');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const padL = 48;
    const padR = 26;
    const padT = 26;
    const padB = 34;
    const plotW = Math.max(120, w - padL - padR);
    const plotH = Math.max(100, h - padT - padB);

    // World Bounds across Primary, Comp & Ghosts so nothing clips!
    let maxWorldX = Math.max(20, flight.range);
    let maxWorldY = Math.max(12, flight.yPeak);
    if (compFlight) {
      maxWorldX = Math.max(maxWorldX, compFlight.range);
      maxWorldY = Math.max(maxWorldY, compFlight.yPeak);
    }
    for (const g of ghostTrails) {
      maxWorldX = Math.max(maxWorldX, g.range);
      maxWorldY = Math.max(maxWorldY, g.yPeak);
    }
    maxWorldX *= 1.12;
    maxWorldY *= 1.18;

    const toPxX = (wx: number) => padL + (wx / maxWorldX) * plotW;
    const toPxY = (wy: number) => padT + plotH - (wy / maxWorldY) * plotH;

    // 1. Calibrated Blueprint Grid
    const xStep = chooseNiceStep(maxWorldX);
    const yStep = chooseNiceStep(maxWorldY);
    ctx.lineWidth = 1;
    ctx.font = '600 10px "JetBrains Mono", monospace';

    for (let gx = 0; gx <= maxWorldX; gx += xStep) {
      const px = toPxX(gx);
      ctx.strokeStyle = gx === 0 ? '#475569' : 'rgba(51, 65, 85, 0.45)';
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(gx)}`, px, padT + plotH + 15);
    }

    for (let gy = 0; gy <= maxWorldY; gy += yStep) {
      const py = toPxY(gy);
      ctx.strokeStyle = gy === 0 ? '#475569' : 'rgba(51, 65, 85, 0.45)';
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + plotW, py);
      ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'right';
      ctx.fillText(`${Math.round(gy)}`, padL - 7, py + 3.5);
    }

    // Axis Labels
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.fillText('x (m)', w - 8, padT + plotH - 6);
    ctx.textAlign = 'left';
    ctx.fillText('y (m)', padL + 6, padT + 10);

    // Horizon Ground Slab
    const groundY = toPxY(0);
    ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
    ctx.fillRect(padL, groundY, plotW, padB - 14);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padL, groundY);
    ctx.lineTo(padL + plotW, groundY);
    ctx.stroke();

    // Launch Tower / Cliff when h0 > 0
    const launchPxX = toPxX(0);
    const launchPxY = toPxY(h0);
    if (h0 > 0) {
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.fillRect(launchPxX - 18, launchPxY, 22, groundY - launchPxY);
      ctx.strokeRect(launchPxX - 18, launchPxY, 22, groundY - launchPxY);
    }

    // 2. Ghost Trails
    for (const ghost of ghostTrails) {
      const gFlight = computeFlight(ghost.v0, ghost.thetaDeg, ghost.h0, ghost.g);
      ctx.save();
      ctx.strokeStyle = ghost.color;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      const segs = 50;
      for (let i = 0; i <= segs; i++) {
        const tt = (gFlight.tFlight * i) / segs;
        const wx = gFlight.vx * tt;
        const wy = Math.max(0, gFlight.h0 + gFlight.vy0 * tt - 0.5 * gFlight.g * tt * tt);
        const px = toPxX(wx);
        const py = toPxY(wy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      // Peak Label Tag
      const peakX = toPxX(gFlight.vx * gFlight.tPeak);
      const peakY = toPxY(gFlight.yPeak);
      ctx.fillStyle = ghost.color;
      ctx.textAlign = 'center';
      ctx.fillText(`${ghost.thetaDeg}° (${ghost.range.toFixed(0)}m)`, peakX, Math.max(padT + 11, peakY - 6));
      ctx.restore();
    }

    // Helper to draw trajectory curve + animated ball + vectors
    const renderTrajectory = (
      fl: FlightSummary,
      strokeHex: string,
      glowHex: string,
      curT: number,
      isPrimary: boolean,
    ) => {
      const clampedT = Math.min(curT, fl.tFlight);
      const stepsFull = 65;

      // Full Preview Dotted Arc
      ctx.save();
      ctx.strokeStyle = isPrimary ? 'rgba(56, 189, 248, 0.25)' : 'rgba(245, 158, 11, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= stepsFull; i++) {
        const tt = (fl.tFlight * i) / stepsFull;
        const wx = fl.vx * tt;
        const wy = Math.max(0, fl.h0 + fl.vy0 * tt - 0.5 * fl.g * tt * tt);
        if (i === 0) ctx.moveTo(toPxX(wx), toPxY(wy));
        else ctx.lineTo(toPxX(wx), toPxY(wy));
      }
      ctx.stroke();
      ctx.restore();

      // Solid Traced Arc up to curT
      ctx.save();
      ctx.strokeStyle = strokeHex;
      ctx.shadowColor = glowHex;
      ctx.shadowBlur = 8;
      ctx.lineWidth = isPrimary ? 2.8 : 2.3;
      ctx.beginPath();
      const traceSteps = Math.max(2, Math.floor((clampedT / fl.tFlight) * 65));
      for (let i = 0; i <= traceSteps; i++) {
        const tt = (clampedT * i) / traceSteps;
        const wx = fl.vx * tt;
        const wy = Math.max(0, fl.h0 + fl.vy0 * tt - 0.5 * fl.g * tt * tt);
        if (i === 0) ctx.moveTo(toPxX(wx), toPxY(wy));
        else ctx.lineTo(toPxX(wx), toPxY(wy));
      }
      ctx.stroke();
      ctx.restore();

      // Strobe Equal-Δt Markers on Primary
      if (isPrimary && showStrobe) {
        const strobeN = 10;
        for (let k = 0; k <= strobeN; k++) {
          const tt = (fl.tFlight * k) / strobeN;
          if (tt > clampedT + 0.001 && simTime > 0.01) continue;
          const sx = toPxX(fl.vx * tt);
          const sy = toPxY(Math.max(0, fl.h0 + fl.vy0 * tt - 0.5 * fl.g * tt * tt));
          ctx.save();
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';
          ctx.setLineDash([2, 3]);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, groundY);
          ctx.stroke();
          ctx.fillStyle = '#67e8f9';
          ctx.beginPath();
          ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Peak marker
      if (fl.tPeak > 0.05) {
        const px = toPxX(fl.vx * fl.tPeak);
        const py = toPxY(fl.yPeak);
        ctx.save();
        ctx.strokeStyle = strokeHex;
        ctx.fillStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (!isPrimary) {
          ctx.fillStyle = '#fbbf24';
          ctx.textAlign = 'center';
          ctx.fillText(`90°−θ (${fl.thetaDeg}°)`, px, Math.max(padT + 12, py - 8));
        }
        ctx.restore();
      }

      // Active Ball Position
      const bx = toPxX(fl.vx * clampedT);
      const by = toPxY(Math.max(0, fl.h0 + fl.vy0 * clampedT - 0.5 * fl.g * clampedT * clampedT));
      const curVy = fl.vy0 - fl.g * clampedT;

      // Live Vector Arrows on Ball (Primary)
      if (isPrimary && showVectors) {
        const vScale = Math.min(2.6, 56 / Math.max(15, fl.v0));
        const vxPx = fl.vx * vScale;
        const vyPx = -curVy * vScale; // minus for upward canvas coords

        // vx (Emerald)
        if (Math.abs(vxPx) > 3) {
          drawCanvasArrow(ctx, bx, by, bx + vxPx, by, '#34d399', 2.2, 6);
          ctx.fillStyle = '#34d399';
          ctx.textAlign = 'left';
          ctx.fillText('vx', bx + vxPx + 4, by + 3);
        }
        // vy (Amber)
        if (Math.abs(vyPx) > 3) {
          drawCanvasArrow(ctx, bx, by, bx, by + vyPx, '#fbbf24', 2.2, 6);
          ctx.fillStyle = '#fbbf24';
          ctx.textAlign = 'left';
          ctx.fillText('vy', bx + 5, by + vyPx);
        }
        // Resultant tangent velocity v (Cyan)
        drawCanvasArrow(ctx, bx, by, bx + vxPx, by + vyPx, '#22d3ee', 2.5, 7);
        // Constant Gravity g (Rose)
        drawCanvasArrow(ctx, bx, by, bx, by + 26, '#fb7185', 2.1, 6);
        ctx.fillStyle = '#fb7185';
        ctx.textAlign = 'right';
        ctx.fillText('g', bx - 5, by + 24);
      }

      // Glowing Projectile Sphere
      ctx.save();
      ctx.fillStyle = strokeHex;
      ctx.shadowColor = glowHex;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(bx, by, isPrimary ? 6.5 : 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    };

    // Draw Complementary first, then Primary on top
    if (compFlight) {
      renderTrajectory(compFlight, '#f59e0b', 'rgba(245, 158, 11, 0.7)', simTime, false);
    }
    renderTrajectory(flight, '#22d3ee', 'rgba(34, 211, 238, 0.8)', simTime, true);

    // 3. Rotating Glowing Cannon Barrel at Launch Origin
    const rad = (angleDeg * Math.PI) / 180;
    const barrelLen = 28;
    ctx.save();
    ctx.translate(launchPxX, launchPxY);
    ctx.rotate(-rad);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-4, -5, barrelLen, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Cannon pivot wheel
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(launchPxX, launchPxY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }, [
    activeTab,
    canvasSize,
    flight,
    compFlight,
    ghostTrails,
    simTime,
    angleDeg,
    h0,
    showVectors,
    showStrobe,
  ]);

  // Live Telemetry Readouts for Primary Ball
  const clampedPrimaryT = Math.min(simTime, flight.tFlight);
  const liveX = flight.vx * clampedPrimaryT;
  const liveY = Math.max(
    0,
    flight.h0 + flight.vy0 * clampedPrimaryT - 0.5 * flight.g * clampedPrimaryT * clampedPrimaryT,
  );
  const rawLiveVy = flight.vy0 - flight.g * clampedPrimaryT;
  const liveVy = Math.abs(rawLiveVy) < 0.05 ? 0 : rawLiveVy;
  const liveSpeed = Math.hypot(flight.vx, liveVy);

  // Trajectory Equation Coefficients: y = h0 + (tan θ)x - [g / (2 v0^2 cos^2 θ)] x^2
  const tanThetaStr = angleDeg === 90 ? '∞' : Math.tan((angleDeg * Math.PI) / 180).toFixed(3);
  const cosTheta = Math.cos((angleDeg * Math.PI) / 180);
  const quadCoeff =
    cosTheta > 0.02
      ? (gravity / (2 * v0 * v0 * cosTheta * cosTheta)).toFixed(4)
      : '∞';

  // Tab 2: Vector Calculations
  const vecRad = (vecTheta * Math.PI) / 180;
  const resX = vecA + vecB * Math.cos(vecRad);
  const resY = vecB * Math.sin(vecRad);
  const resMag = Math.hypot(resX, resY);
  const alphaDeg = (Math.atan2(resY, resX) * 180) / Math.PI;
  const diffMag = Math.sqrt(Math.max(0, vecA * vecA + vecB * vecB - 2 * vecA * vecB * Math.cos(vecRad)));

  return (
    <div
      className="rounded-2xl border overflow-hidden shadow-lg"
      style={{ backgroundColor: '#0b1120', borderColor: '#1e293b', color: '#e2e8f0' }}
    >
      {/* Top Studio Header & Tabs */}
      <div
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: '#22d3ee' }}
          />
          <span className="text-xs sm:text-sm font-bold tracking-tight" style={{ color: '#f8fafc' }}>
            Projectile Motion &amp; Vector Parallelogram Studio
          </span>
        </div>

        <div
          className="inline-flex rounded-xl p-1 border"
          style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('projectile')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'projectile' ? '#0891b2' : 'transparent',
              color: activeTab === 'projectile' ? '#ffffff' : '#94a3b8',
            }}
          >
            1. Projectile Motion Lab (60 FPS)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveTab('vector');
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'vector' ? '#4f46e5' : 'transparent',
              color: activeTab === 'vector' ? '#ffffff' : '#94a3b8',
            }}
          >
            2. Vector Addition &amp; Resolution
          </button>
        </div>
      </div>

      {/* TAB 1: FLAGSHIP INTERACTIVE PROJECTILE MOTION CANVAS */}
      {activeTab === 'projectile' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Angle Pills + Gravity Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: '0° Cliff', deg: 0, h: 25 },
                { label: '30°', deg: 30, h: 0 },
                { label: '45° Max R', deg: 45, h: 0 },
                { label: '60°', deg: 60, h: 0 },
                { label: '76° R=H', deg: 76, h: 0 },
              ].map((p) => {
                const active = angleDeg === p.deg && (p.deg !== 0 || h0 > 0);
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setSimTime(0);
                      setAngleDeg(p.deg);
                      setH0(p.h);
                      if (p.h > 0) setCompareComp(false);
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'rgba(34,211,238,0.22)' : '#0f172a',
                      borderColor: active ? '#22d3ee' : '#1e293b',
                      color: active ? '#cffafe' : '#94a3b8',
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold" style={{ color: '#94a3b8' }}>Gravity:</span>
              {[
                { label: 'Earth 9.8', val: 9.8 },
                { label: 'Exam 10', val: 10 },
                { label: 'Moon 1.62', val: 1.62 },
              ].map((grav) => (
                <button
                  key={grav.label}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSimTime(0);
                    setGravity(grav.val);
                  }}
                  className="px-2 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer"
                  style={{
                    backgroundColor: Math.abs(gravity - grav.val) < 0.05 ? '#312e81' : '#0f172a',
                    borderColor: Math.abs(gravity - grav.val) < 0.05 ? '#818cf8' : '#1e293b',
                    color: Math.abs(gravity - grav.val) < 0.05 ? '#e0e7ff' : '#94a3b8',
                  }}
                >
                  {grav.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Sliders */}
          <div
            className="rounded-xl border p-3.5 grid grid-cols-1 md:grid-cols-3 gap-4"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Initial Speed v₀</span>
                <span className="font-mono font-bold" style={{ color: '#22d3ee' }}>{v0} m/s</span>
              </div>
              <input
                type="range"
                min={10}
                max={45}
                step={1}
                value={v0}
                aria-label="Initial speed v0"
                onChange={(e) => {
                  setIsPlaying(false);
                  setSimTime(0);
                  setV0(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Launch Angle θ₀</span>
                <span className="font-mono font-bold" style={{ color: '#a5b4fc' }}>{angleDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={1}
                value={angleDeg}
                aria-label="Launch angle theta"
                onChange={(e) => {
                  setIsPlaying(false);
                  setSimTime(0);
                  setAngleDeg(Number(e.target.value));
                }}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Cliff Height h₀</span>
                <span className="font-mono font-bold" style={{ color: '#fbbf24' }}>{h0} m</span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={5}
                value={h0}
                aria-label="Launch height h0"
                onChange={(e) => {
                  const nextH = Number(e.target.value);
                  setIsPlaying(false);
                  setSimTime(0);
                  setH0(nextH);
                  if (nextH > 0) setCompareComp(false);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Interactive Pedagogical Toggle Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!compareComp && h0 > 0) setH0(0);
                  if (!compareComp && (angleDeg === 0 || angleDeg === 90)) setAngleDeg(30);
                  setCompareComp((c) => !c);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
                style={{
                  backgroundColor: isCompareActive ? 'rgba(245,158,11,0.22)' : '#0f172a',
                  borderColor: isCompareActive ? '#f59e0b' : '#334155',
                  color: isCompareActive ? '#fde68a' : '#94a3b8',
                }}
              >
                Compare 90° − θ {isCompareActive ? `(${compAngleDeg}°)` : ''}
              </button>

              <button
                type="button"
                onClick={() => setShowVectors((v) => !v)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: showVectors ? 'rgba(16,185,129,0.2)' : '#0f172a',
                  borderColor: showVectors ? '#10b981' : '#334155',
                  color: showVectors ? '#6ee7b7' : '#94a3b8',
                }}
              >
                Live Vectors (vx, vy, v, g)
              </button>

              <button
                type="button"
                onClick={() => setShowStrobe((s) => !s)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: showStrobe ? 'rgba(6,182,212,0.2)' : '#0f172a',
                  borderColor: showStrobe ? '#06b6d4' : '#334155',
                  color: showStrobe ? '#a5f3fc' : '#94a3b8',
                }}
              >
                Strobe Markers (Equal Δt)
              </button>

              <button
                type="button"
                onClick={() => setKeepTrails((k) => !k)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: keepTrails ? 'rgba(139,92,246,0.2)' : '#0f172a',
                  borderColor: keepTrails ? '#8b5cf6' : '#334155',
                  color: keepTrails ? '#ddd6fe' : '#94a3b8',
                }}
              >
                Keep Ghost Trails
              </button>

              {ghostTrails.length > 0 && (
                <button
                  type="button"
                  onClick={() => setGhostTrails([])}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fca5a5' }}
                >
                  Clear Trails
                </button>
              )}
            </div>
          </div>

          {/* High-DPI 60 FPS Canvas Container */}
          <div
            ref={canvasWrapRef}
            className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: '#070d1a', borderColor: '#1e293b' }}
          >
            <canvas
              ref={canvasRef}
              style={{ width: `${canvasSize.w}px`, height: `${canvasSize.h}px`, display: 'block' }}
            />
          </div>

          {/* Playback + Slow-Mo + Jump to Peak + Scrubber */}
          <div
            className="rounded-xl border p-3.5 space-y-3"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (simTime >= maxDisplayTime - 0.02) setSimTime(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
                  style={{
                    backgroundColor: isPlaying ? 'rgba(245,158,11,0.24)' : '#0891b2',
                    borderColor: isPlaying ? '#f59e0b' : '#22d3ee',
                    color: '#ffffff',
                  }}
                >
                  {isPlaying ? 'Pause' : 'Launch'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSimTime(flight.tPeak);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(99,102,241,0.2)',
                    borderColor: '#818cf8',
                    color: '#c7d2fe',
                  }}
                >
                  Jump to Peak (vy = 0)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    saveGhostSnapshot(flight);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#ddd6fe' }}
                >
                  Pin Trail
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSimTime(0);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#cbd5e1' }}
                >
                  Reset
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px]" style={{ color: '#94a3b8' }}>Slow-Mo:</span>
                {[0.25, 0.5, 1].map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSpeedMult(sp)}
                    className="px-2 py-1 rounded text-[11px] font-mono font-bold border cursor-pointer"
                    style={{
                      backgroundColor: speedMult === sp ? '#0e7490' : '#020617',
                      borderColor: speedMult === sp ? '#22d3ee' : '#1e293b',
                      color: speedMult === sp ? '#ffffff' : '#94a3b8',
                    }}
                  >
                    {sp}×
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono font-bold shrink-0" style={{ color: '#94a3b8' }}>
                t = {clampedPrimaryT.toFixed(2)}s / {flight.tFlight.toFixed(2)}s
              </span>
              <input
                type="range"
                min={0}
                max={Number(maxDisplayTime.toFixed(3))}
                step={0.02}
                value={simTime}
                aria-label="Scrub projectile time"
                onChange={(e) => {
                  setIsPlaying(false);
                  setSimTime(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Live Glassmorphic Telemetry + Substituted Equation */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              { lbl: 'x(t)', val: `${liveX.toFixed(1)} m`, col: '#cbd5e1' },
              { lbl: 'y(t)', val: `${liveY.toFixed(1)} m`, col: '#cbd5e1' },
              { lbl: 'vx (const)', val: `${flight.vx.toFixed(1)} m/s`, col: '#34d399' },
              { lbl: 'vy(t)', val: `${liveVy.toFixed(1)} m/s`, col: Math.abs(liveVy) < 0.35 ? '#fbbf24' : '#38bdf8' },
              { lbl: 'Speed |v|', val: `${liveSpeed.toFixed(1)} m/s`, col: '#22d3ee' },
              { lbl: 'Range R', val: `${flight.range.toFixed(1)} m`, col: '#a5b4fc' },
            ].map((item) => (
              <div
                key={item.lbl}
                className="rounded-lg border p-2"
                style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
              >
                <div className="text-[10px] uppercase tracking-wider" style={{ color: '#94a3b8' }}>
                  {item.lbl}
                </div>
                <div className="text-xs sm:text-sm font-mono font-bold mt-0.5" style={{ color: item.col }}>
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          <div
            className="rounded-lg border px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
          >
            <div className="font-mono" style={{ color: '#cbd5e1' }}>
              Trajectory: <span style={{ color: '#38bdf8' }}>
                {angleDeg === 90
                  ? 'x = 0 (vertical toss)'
                  : `y = ${h0 > 0 ? `${h0} + ` : ''}${angleDeg === 0 ? '' : `${tanThetaStr}x − `}${quadCoeff}x²`}
              </span>
            </div>
            <div className="font-mono flex flex-wrap gap-3" style={{ color: '#94a3b8' }}>
              <span>T = <span style={{ color: '#e2e8f0' }}>{flight.tFlight.toFixed(2)}s</span></span>
              <span>H_max = <span style={{ color: '#e2e8f0' }}>{flight.yPeak.toFixed(2)}m</span></span>
              {compFlight && (
                <span style={{ color: '#fbbf24' }}>
                  R({compAngleDeg}°) = {compFlight.range.toFixed(1)}m (Exact Match!)
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VECTOR PARALLELOGRAM & RESOLUTION LAB */}
      {activeTab === 'vector' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Presets + Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: '90° Orthogonal', a: 6, b: 8, th: 90 },
                { label: '120° Equal (R=A)', a: 7, b: 7, th: 120 },
                { label: '60° Classic', a: 6, b: 5, th: 60 },
                { label: '0° / 180° Collinear', a: 7, b: 4, th: 180 },
              ].map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => {
                    setVecA(pr.a);
                    setVecB(pr.b);
                    setVecTheta(pr.th);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#cbd5e1' }}
                >
                  {pr.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowDiffVec((v) => !v)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: showDiffVec ? 'rgba(244,63,94,0.2)' : '#0f172a',
                  borderColor: showDiffVec ? '#fb7185' : '#334155',
                  color: showDiffVec ? '#fecdd3' : '#94a3b8',
                }}
              >
                Show A − B
              </button>
              <button
                type="button"
                onClick={() => setShowCompDrops((v) => !v)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: showCompDrops ? 'rgba(56,189,248,0.2)' : '#0f172a',
                  borderColor: showCompDrops ? '#38bdf8' : '#334155',
                  color: showCompDrops ? '#bae6fd' : '#94a3b8',
                }}
              >
                Show Rx, Ry Drops
              </button>
            </div>
          </div>

          {/* Sliders */}
          <div
            className="rounded-xl border p-3.5 grid grid-cols-1 md:grid-cols-3 gap-4"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#818cf8' }}>Magnitude |A|</span>
                <span className="font-mono font-bold" style={{ color: '#e0e7ff' }}>{vecA}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={vecA}
                aria-label="Vector A magnitude"
                onChange={(e) => setVecA(Number(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#22d3ee' }}>Magnitude |B|</span>
                <span className="font-mono font-bold" style={{ color: '#cffafe' }}>{vecB}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={vecB}
                aria-label="Vector B magnitude"
                onChange={(e) => setVecB(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#fbbf24' }}>Angle θ</span>
                <span className="font-mono font-bold" style={{ color: '#fde68a' }}>{vecTheta}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={5}
                value={vecTheta}
                aria-label="Angle between vectors A and B"
                onChange={(e) => setVecTheta(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Parallelogram SVG Stage */}
          <div
            className="rounded-xl border p-3"
            style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
          >
            <svg viewBox="0 0 560 270" className="w-full h-auto" role="img" aria-label="Interactive Parallelogram Vector Addition and Resolution">
              <defs>
                <marker id="xi11-c3-sim-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0,0 8,3 0,6" fill="#818cf8" />
                </marker>
                <marker id="xi11-c3-sim-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0,0 8,3 0,6" fill="#22d3ee" />
                </marker>
                <marker id="xi11-c3-sim-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0,0 8,3 0,6" fill="#34d399" />
                </marker>
                <marker id="xi11-c3-sim-d" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0,0 8,3 0,6" fill="#fb7185" />
                </marker>
              </defs>
              <rect width="560" height="270" rx="10" fill="#0f172a" />

              {(() => {
                const ox = 215;
                const oy = 212;
                const sc = 17.5;
                const ax = ox + vecA * sc;
                const ay = oy;
                const bx = ox + vecB * Math.cos(vecRad) * sc;
                const by = oy - vecB * Math.sin(vecRad) * sc;
                const rx = ox + resX * sc;
                const ry = oy - resY * sc;

                return (
                  <>
                    {/* Axes lines */}
                    <line x1="30" y1={oy} x2="530" y2={oy} stroke="#1e293b" strokeWidth="1.2" />
                    <line x1={ox} y1="20" x2={ox} y2="245" stroke="#1e293b" strokeWidth="1.2" />

                    {/* Parallelogram Fill & Dashed Opposite Sides */}
                    {vecTheta > 0 && vecTheta < 180 && (
                      <>
                        <polygon points={`${ox},${oy} ${ax},${ay} ${rx},${ry} ${bx},${by}`} fill="rgba(52,211,153,0.06)" />
                        <line x1={ax} y1={ay} x2={rx} y2={ry} stroke="#475569" strokeDasharray="4 3" strokeWidth="1.3" />
                        <line x1={bx} y1={by} x2={rx} y2={ry} stroke="#475569" strokeDasharray="4 3" strokeWidth="1.3" />
                      </>
                    )}

                    {/* Rx, Ry Component Drop-Lines */}
                    {showCompDrops && Math.abs(rx - ox) > 2 && Math.abs(ry - oy) > 2 && (
                      <>
                        <line x1={rx} y1={ry} x2={rx} y2={oy + 22} stroke="#38bdf8" strokeDasharray="3 3" strokeWidth="1.2" strokeOpacity="0.65" />
                        <line x1={rx} y1={ry} x2={ox} y2={ry} stroke="#38bdf8" strokeDasharray="3 3" strokeWidth="1.2" strokeOpacity="0.65" />
                        <text x={rx} y={oy + 35} textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                          Rx={resX.toFixed(1)}
                        </text>
                        <text
                          x={ox + 6}
                          y={ry - 7}
                          textAnchor="start"
                          fill="#38bdf8"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          Ry={resY.toFixed(1)}
                        </text>
                      </>
                    )}

                    {/* Vector A */}
                    <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#818cf8" strokeWidth="3" markerEnd="url(#xi11-c3-sim-a)" />
                    <text x={(ox + ax) / 2} y={oy + 18} textAnchor="middle" fill="#a5b4fc" fontSize="11.5" fontWeight="700">
                      A = {vecA}
                    </text>

                    {/* Vector B */}
                    <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#22d3ee" strokeWidth="3" markerEnd="url(#xi11-c3-sim-b)" />
                    <text x={bx - 8} y={by - 8} textAnchor="end" fill="#67e8f9" fontSize="11.5" fontWeight="700">
                      B = {vecB}
                    </text>

                    {/* Resultant R = A + B */}
                    {resMag > 0.15 && (
                      <>
                        <line x1={ox} y1={oy} x2={rx} y2={ry} stroke="#34d399" strokeWidth="3.2" markerEnd="url(#xi11-c3-sim-r)" />
                        <text x={rx + 8} y={ry - 6} fill="#6ee7b7" fontSize="11.5" fontWeight="800">
                          R = {resMag.toFixed(2)}
                        </text>
                      </>
                    )}

                    {/* Difference A - B */}
                    {showDiffVec && diffMag > 0.15 && (
                      <>
                        <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#fb7185" strokeWidth="2.2" strokeDasharray="4 3" markerEnd="url(#xi11-c3-sim-d)" />
                        <text x={(bx + ax) / 2 + 12} y={(by + ay) / 2 - 4} fill="#fecdd3" fontSize="10.5" fontWeight="700">
                          A−B ({diffMag.toFixed(2)})
                        </text>
                      </>
                    )}

                    <circle cx={ox} cy={oy} r="4" fill="#ffffff" />
                  </>
                );
              })()}
            </svg>
          </div>

          {/* Analytical Calculation Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#34d399' }}>Resultant |A + B|</div>
              <div className="text-sm sm:text-base font-mono font-bold mt-0.5" style={{ color: '#6ee7b7' }}>
                {resMag.toFixed(2)}
              </div>
            </div>
            <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#fbbf24' }}>Angle α with A</div>
              <div className="text-sm sm:text-base font-mono font-bold mt-0.5" style={{ color: '#fde68a' }}>
                {alphaDeg.toFixed(1)}°
              </div>
            </div>
            <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#fb7185' }}>Difference |A − B|</div>
              <div className="text-sm sm:text-base font-mono font-bold mt-0.5" style={{ color: '#fecdd3' }}>
                {diffMag.toFixed(2)}
              </div>
            </div>
            <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#38bdf8' }}>Components (Rx, Ry)</div>
              <div className="text-xs sm:text-sm font-mono font-bold mt-1" style={{ color: '#bae6fd' }}>
                ({resX.toFixed(1)}, {resY.toFixed(1)})
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Class11ProjectileSim;
