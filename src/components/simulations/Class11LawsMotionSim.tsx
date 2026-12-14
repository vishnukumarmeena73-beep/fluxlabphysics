import React, { useEffect, useMemo, useRef, useState } from 'react';

function drawCanvasArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.3,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ang = Math.atan2(dy, dx);
  const head = 7;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const Class11LawsMotionSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'incline' | 'banked'>('incline');

  // Tab 1: Inclined Plane & Friction FBD State
  const [inclineDeg, setInclineDeg] = useState<number>(22);
  const [massKg, setMassKg] = useState<number>(5);
  const [muS, setMuS] = useState<number>(0.5);
  const [muK, setMuK] = useState<number>(0.35);
  const [fApp, setFApp] = useState<number>(0); // + up ramp, - down ramp
  const [showFbdVectors, setShowFbdVectors] = useState<boolean>(true);
  const [isPlayingIncline, setIsPlayingIncline] = useState<boolean>(false);
  const [blockOffsetM, setBlockOffsetM] = useState<number>(0); // meters moved down(+) or up(-) along ramp center
  const [blockVel, setBlockVel] = useState<number>(0);

  // Tab 2: Banked Road & Circular Track State
  const [bankDeg, setBankDeg] = useState<number>(15);
  const [radiusM, setRadiusM] = useState<number>(150);
  const [roadMuS, setRoadMuS] = useState<number>(0.25);
  const [carSpeedMs, setCarSpeedMs] = useState<number>(19.8);
  const [orbitAngle, setOrbitAngle] = useState<number>(-Math.PI / 2);
  const [skidDist, setSkidDist] = useState<number>(0);

  const inclineWrapRef = useRef<HTMLDivElement | null>(null);
  const inclineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inclineCanvasSize, setInclineCanvasSize] = useState<{ w: number; h: number }>({
    w: 480,
    h: 270,
  });

  const trackCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafInclineRef = useRef<number | null>(null);
  const rafTrackRef = useRef<number | null>(null);

  const gIncline = 10;
  const gRoad = 9.8;

  // Compute Exact Inclined Plane Friction & Dynamics
  const inclinePhysics = useMemo(() => {
    const rad = (inclineDeg * Math.PI) / 180;
    const normal = massKg * gIncline * Math.cos(rad);
    const fGravDown = massKg * gIncline * Math.sin(rad); // pushes down slope
    // Positive netTendency => tends UP ramp; Negative => tends DOWN ramp
    const netExtUp = fApp - fGravDown;
    const fsMax = muS * normal;
    const fkMag = muK * normal;
    const thetaReposeDeg = (Math.atan(muS) * 180) / Math.PI;

    let status: 'static' | 'threshold' | 'moving' = 'static';
    let frictionUp = 0; // signed: + means points UP ramp, - means DOWN ramp
    let accelUp = 0;

    if (Math.abs(blockVel) < 0.03) {
      if (Math.abs(netExtUp) <= fsMax + 0.05) {
        status = Math.abs(netExtUp) >= fsMax * 0.96 && fsMax > 0.2 ? 'threshold' : 'static';
        frictionUp = -netExtUp;
        accelUp = 0;
      } else {
        status = 'moving';
        const dirTendency = netExtUp >= 0 ? 1 : -1;
        frictionUp = -dirTendency * fkMag;
        accelUp = (netExtUp + frictionUp) / massKg;
      }
    } else {
      status = 'moving';
      const dirMotion = blockVel >= 0 ? 1 : -1;
      frictionUp = -dirMotion * fkMag;
      accelUp = (netExtUp + frictionUp) / massKg;
    }

    return {
      rad,
      normal,
      fGravDown,
      netExtUp,
      fsMax,
      fkMag,
      thetaReposeDeg,
      status,
      frictionUp,
      accelUp,
    };
  }, [inclineDeg, massKg, muS, muK, fApp, blockVel]);

  // ResizeObserver for High-DPI Incline Canvas
  useEffect(() => {
    const el = inclineWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(280, Math.floor(entry.contentRect.width));
        setInclineCanvasSize({ w, h: 268 });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeTab]);

  // Tab 1 Animation Loop when block breaks free / Playing
  useEffect(() => {
    if (activeTab !== 'incline' || !isPlayingIncline) {
      if (rafInclineRef.current) cancelAnimationFrame(rafInclineRef.current);
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let lastTs: number | null = null;
    const tick = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;

      if (inclinePhysics.status === 'moving') {
        setBlockVel((vPrev) => {
          const vNext = vPrev + inclinePhysics.accelUp * dt;
          setBlockOffsetM((posPrev) => {
            const nextPos = posPrev + vNext * dt * 0.45;
            if (nextPos < -1.8 || nextPos > 1.8) {
              setBlockVel(0);
              return 0;
            }
            return nextPos;
          });
          return vNext;
        });
      }
      rafInclineRef.current = requestAnimationFrame(tick);
    };
    rafInclineRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafInclineRef.current) cancelAnimationFrame(rafInclineRef.current);
    };
  }, [activeTab, isPlayingIncline, inclinePhysics.status, inclinePhysics.accelUp]);

  // Auto-engage animation when user pushes θ past repose or adjusts force beyond fsMax
  useEffect(() => {
    if (inclinePhysics.status === 'moving' && !isPlayingIncline) {
      setIsPlayingIncline(true);
    } else if (inclinePhysics.status !== 'moving' && Math.abs(blockVel) > 0) {
      setBlockVel(0);
    }
  }, [inclinePhysics.status]);

  // Render High-DPI Incline Canvas + Color-Coded FBD Vectors
  useEffect(() => {
    if (activeTab !== 'incline') return;
    const canvas = inclineCanvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const { w, h } = inclineCanvasSize;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    ctx.fillStyle = '#070d1a';
    ctx.fillRect(0, 0, w, h);

    // Subtle Grid
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
    ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 24; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const baseY = h - 32;
    const rampLeftX = 48;
    const rampLen = Math.min(340, w - 110);
    const rad = inclinePhysics.rad;
    const rise = rampLen * Math.sin(rad);
    const run = rampLen * Math.cos(rad);
    const topX = rampLeftX + run;
    const topY = Math.max(38, baseY - rise);

    // Ramp Wedge
    ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rampLeftX, baseY);
    ctx.lineTo(rampLeftX + run, baseY);
    ctx.lineTo(topX, topY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Angle Arc
    if (inclineDeg > 2) {
      ctx.strokeStyle = '#a5b4fc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rampLeftX, baseY, 40, -rad, 0);
      ctx.stroke();
      ctx.fillStyle = '#c7d2fe';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(`${inclineDeg}°`, rampLeftX + 46, baseY - 8);
    }

    // Slope unit tangent (pointing UP ramp) & outward normal
    const ux = Math.cos(rad);
    const uy = -Math.sin(rad);
    const nx = -Math.sin(rad);
    const ny = -Math.cos(rad);

    // Block Position along slope center + blockOffsetM (up is +)
    const alongDist = Math.max(44, Math.min(rampLen - 44, rampLen * 0.52 + blockOffsetM * 42));
    const bx = rampLeftX + alongDist * ux + nx * 19;
    const by = baseY + alongDist * uy + ny * 19;

    // Draw Tilted Crate
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-rad);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle =
      inclinePhysics.status === 'moving'
        ? '#34d399'
        : inclinePhysics.status === 'threshold'
        ? '#fbbf24'
        : '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-24, -17, 48, 34, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${massKg}kg`, 0, 4);
    ctx.restore();

    // Color-Coded FBD Vectors on Block
    if (showFbdVectors) {
      const fScale = Math.min(0.85, 62 / Math.max(30, massKg * gIncline));
      ctx.font = '700 10.5px "JetBrains Mono", monospace';

      // Weight mg vertically down (dashed slate)
      const mgLen = massKg * gIncline * fScale;
      drawCanvasArrow(ctx, bx, by, bx, by + mgLen, '#94a3b8', 1.8, true);
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.fillText('mg', bx + 5, by + mgLen - 2);

      // mg sin θ down ramp (amber)
      if (inclinePhysics.fGravDown > 1) {
        const gsLen = inclinePhysics.fGravDown * fScale;
        drawCanvasArrow(ctx, bx, by, bx - ux * gsLen, by - uy * gsLen, '#fbbf24', 2.1);
        ctx.fillStyle = '#fbbf24';
        ctx.textAlign = 'right';
        ctx.fillText('mgsinθ', bx - ux * gsLen - 5, by - uy * gsLen + 10);
      }

      // Normal Reaction N outward perp (cyan)
      const nLen = inclinePhysics.normal * fScale;
      drawCanvasArrow(ctx, bx, by, bx + nx * nLen, by + ny * nLen, '#22d3ee', 2.4);
      ctx.fillStyle = '#22d3ee';
      ctx.textAlign = 'left';
      ctx.fillText('N', bx + nx * nLen + 6, by + ny * nLen + 4);

      // Friction f along contact surface (rose)
      if (Math.abs(inclinePhysics.frictionUp) > 0.5) {
        const fLen = Math.min(68, Math.max(14, Math.abs(inclinePhysics.frictionUp) * fScale));
        const sign = inclinePhysics.frictionUp >= 0 ? 1 : -1;
        const fx = bx + ux * sign * fLen;
        const fy = by + uy * sign * fLen;
        drawCanvasArrow(ctx, bx, by, fx, fy, '#fb7185', 2.5);
        ctx.fillStyle = '#fb7185';
        ctx.textAlign = sign > 0 ? 'left' : 'right';
        ctx.fillText('f', fx + sign * 6, fy - 4);
      }

      // Applied External Force F_app if non-zero (indigo)
      if (Math.abs(fApp) > 1) {
        const aLen = Math.min(68, Math.max(16, Math.abs(fApp) * fScale));
        const signA = fApp >= 0 ? 1 : -1;
        drawCanvasArrow(ctx, bx, by - 10, bx + ux * signA * aLen, by - 10 + uy * signA * aLen, '#a5b4fc', 2.2);
        ctx.fillStyle = '#a5b4fc';
        ctx.textAlign = 'center';
        ctx.fillText('F_app', bx + ux * signA * aLen, by - 18 + uy * signA * aLen);
      }

      // Net Acceleration vector when moving (emerald above block)
      if (inclinePhysics.status === 'moving' && Math.abs(inclinePhysics.accelUp) > 0.05) {
        const dirA = inclinePhysics.accelUp >= 0 ? 1 : -1;
        const ax1 = bx + nx * 26;
        const ay1 = by + ny * 26;
        drawCanvasArrow(ctx, ax1, ay1, ax1 + ux * dirA * 34, ay1 + uy * dirA * 34, '#34d399', 2.6);
        ctx.fillStyle = '#34d399';
        ctx.textAlign = 'center';
        ctx.fillText(`a=${Math.abs(inclinePhysics.accelUp).toFixed(1)}`, ax1 + ux * dirA * 22, ay1 + uy * dirA * 22 - 8);
      }
    }

    ctx.restore();
  }, [
    activeTab,
    inclineCanvasSize,
    inclineDeg,
    massKg,
    fApp,
    blockOffsetM,
    showFbdVectors,
    inclinePhysics,
  ]);

  // Tab 2: Exact Banked Road Calculations
  const roadPhysics = useMemo(() => {
    const rad = (bankDeg * Math.PI) / 180;
    const tanT = Math.tan(rad);
    const sinT = Math.sin(rad);
    const cosT = Math.cos(rad);
    const v0 = bankDeg > 0 ? Math.sqrt(radiusM * gRoad * tanT) : 0;

    const denomMax = 1 - roadMuS * tanT;
    const vMax =
      roadMuS === 0 && bankDeg === 0
        ? 0
        : denomMax <= 0.02
        ? 999
        : Math.sqrt((radiusM * gRoad * (roadMuS + tanT)) / denomMax);

    const vMin =
      tanT > roadMuS
        ? Math.sqrt((radiusM * gRoad * (tanT - roadMuS)) / (1 + roadMuS * tanT))
        : 0;

    const isOutwardSkid = carSpeedMs > vMax + 0.1;
    const isInwardSlip = bankDeg > 0 && vMin > 0.2 && carSpeedMs < vMin - 0.1;
    const isOptimum = bankDeg > 0 && Math.abs(carSpeedMs - v0) <= 0.45;

    // Friction per unit mass needed DOWN the slope (+ down slope, - up slope)
    const fNeededPerKg = (carSpeedMs * carSpeedMs * cosT) / radiusM - gRoad * sinT;
    const turnState: 'optimum' | 'safe-fast' | 'safe-slow' | 'skid-out' | 'slip-in' = isOutwardSkid
      ? 'skid-out'
      : isInwardSlip
      ? 'slip-in'
      : isOptimum
      ? 'optimum'
      : fNeededPerKg > 0
      ? 'safe-fast'
      : 'safe-slow';

    return { rad, v0, vMax, vMin, fNeededPerKg, turnState };
  }, [bankDeg, radiusM, roadMuS, carSpeedMs]);

  // Reset skid animation cleanly whenever turn returns safe or parameters change
  useEffect(() => {
    setSkidDist(0);
  }, [bankDeg, radiusM, roadMuS, carSpeedMs]);

  // Top-Down Circular Track 60 FPS Animation Loop
  useEffect(() => {
    if (activeTab !== 'banked') {
      if (rafTrackRef.current) cancelAnimationFrame(rafTrackRef.current);
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let lastTs: number | null = null;
    const tick = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;

      const angularRate = Math.min(2.6, Math.max(0.35, carSpeedMs / Math.max(40, radiusM * 0.25)));
      if (roadPhysics.turnState === 'skid-out' || roadPhysics.turnState === 'slip-in') {
        setSkidDist((prev) => (prev > 48 ? 0 : prev + dt * 36));
      } else {
        setOrbitAngle((a) => (a + angularRate * dt) % (Math.PI * 2));
      }
      rafTrackRef.current = requestAnimationFrame(tick);
    };
    rafTrackRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafTrackRef.current) cancelAnimationFrame(rafTrackRef.current);
    };
  }, [activeTab, carSpeedMs, radiusM, roadPhysics.turnState]);

  // Draw Top-Down Track Canvas
  useEffect(() => {
    if (activeTab !== 'banked') return;
    const canvas = trackCanvasRef.current;
    if (!canvas) return;
    const w = 270;
    const h = 232;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#070d1a';
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 + 4;
    const laneR = 68;

    // Outer & Inner Track Asphalt Band
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.arc(cx, cy, laneR, 0, Math.PI * 2);
    ctx.stroke();

    // Track lane centerline
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, laneR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Outer red danger curb
    ctx.strokeStyle = roadPhysics.turnState === 'skid-out' ? '#f43f5e' : '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, laneR + 14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`R = ${radiusM} m`, cx, cy + 4);

    // Car Position & Heading (counter-clockwise or clockwise)
    const ang = orbitAngle;
    const dirRadialX = Math.cos(ang);
    const dirRadialY = Math.sin(ang);
    const tanX = -Math.sin(ang);
    const tanY = Math.cos(ang);

    let carX = cx + dirRadialX * laneR;
    let carY = cy + dirRadialY * laneR;

    if (roadPhysics.turnState === 'skid-out') {
      // Tangential outward drift off circular curb!
      carX += tanX * skidDist + dirRadialX * (skidDist * 0.45);
      carY += tanY * skidDist + dirRadialY * (skidDist * 0.45);
    } else if (roadPhysics.turnState === 'slip-in') {
      carX += tanX * (skidDist * 0.5) - dirRadialX * (skidDist * 0.48);
      carY += tanY * (skidDist * 0.5) - dirRadialY * (skidDist * 0.48);
    }

    // Inward Centripetal Vector
    if (roadPhysics.turnState !== 'skid-out') {
      drawCanvasArrow(ctx, carX, carY, carX - dirRadialX * 26, carY - dirRadialY * 26, '#34d399', 2);
    }

    // Car Box oriented tangent to turn
    ctx.save();
    ctx.translate(carX, carY);
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = roadPhysics.turnState === 'skid-out' ? '#f43f5e' : '#22d3ee';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-10, -6, 20, 12, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }, [activeTab, orbitAngle, skidDist, radiusM, roadPhysics.turnState]);

  // Friction Curve SVG Helpers for Tab 1
  const frictionCurveInfo = useMemo(() => {
    const fDriveMag = Math.abs(inclinePhysics.netExtUp);
    const fMaxAxis = Math.max(40, inclinePhysics.fsMax * 1.45, fDriveMag * 1.15);
    const yMaxAxis = Math.max(30, inclinePhysics.fsMax * 1.25);
    const px = (val: number) => 34 + (Math.min(fMaxAxis, val) / fMaxAxis) * 195;
    const py = (val: number) => 122 - (Math.min(yMaxAxis, val) / yMaxAxis) * 95;
    const peakX = px(inclinePhysics.fsMax);
    const peakY = py(inclinePhysics.fsMax);
    const fkY = py(inclinePhysics.fkMag);
    const activeX = px(fDriveMag);
    const activeY = py(Math.abs(inclinePhysics.frictionUp));
    return { peakX, peakY, fkY, activeX, activeY };
  }, [inclinePhysics]);

  return (
    <div
      className="rounded-2xl border overflow-hidden shadow-lg"
      style={{ backgroundColor: '#0b1120', borderColor: '#1e293b', color: '#e2e8f0' }}
    >
      {/* Top Studio Header & Tab Switcher */}
      <div
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: '#f59e0b' }}
          />
          <span className="text-xs sm:text-sm font-bold tracking-tight" style={{ color: '#f8fafc' }}>
            FBD, Friction &amp; Banked Road Dynamics Studio
          </span>
        </div>

        <div
          className="inline-flex rounded-xl p-1 border"
          style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('incline')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'incline' ? '#4f46e5' : 'transparent',
              color: activeTab === 'incline' ? '#ffffff' : '#94a3b8',
            }}
          >
            1. Incline Friction &amp; FBD Lab
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('banked')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'banked' ? '#0891b2' : 'transparent',
              color: activeTab === 'banked' ? '#ffffff' : '#94a3b8',
            }}
          >
            2. Banked Road &amp; Circular Turn
          </button>
        </div>
      </div>

      {/* TAB 1: INCLINED PLANE, FRICTION CURVE & LIVE FBD */}
      {activeTab === 'incline' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Presets + Live Status Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Locked Static', th: 22, m: 5, ms: 0.5, mk: 0.35, fa: 0 },
                { label: 'Exact Repose (θ = θ_r)', th: 35, m: 5, ms: 0.7, mk: 0.45, fa: 0 },
                { label: 'Sliding Down (Kinetic)', th: 40, m: 5, ms: 0.4, mk: 0.25, fa: 0 },
                { label: 'Pulling Block Up', th: 25, m: 5, ms: 0.4, mk: 0.25, fa: 65 },
              ].map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => {
                    setInclineDeg(pr.th);
                    setMassKg(pr.m);
                    setMuS(pr.ms);
                    setMuK(pr.mk);
                    setFApp(pr.fa);
                    setBlockVel(0);
                    setBlockOffsetM(0);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#cbd5e1' }}
                >
                  {pr.label}
                </button>
              ))}
            </div>

            <span
              className="text-[11px] font-bold px-2.5 py-1 rounded-full border"
              style={{
                backgroundColor:
                  inclinePhysics.status === 'moving'
                    ? 'rgba(16,185,129,0.18)'
                    : inclinePhysics.status === 'threshold'
                    ? 'rgba(245,158,11,0.18)'
                    : 'rgba(56,189,248,0.18)',
                borderColor:
                  inclinePhysics.status === 'moving'
                    ? '#10b981'
                    : inclinePhysics.status === 'threshold'
                    ? '#f59e0b'
                    : '#38bdf8',
                color:
                  inclinePhysics.status === 'moving'
                    ? '#34d399'
                    : inclinePhysics.status === 'threshold'
                    ? '#fbbf24'
                    : '#bae6fd',
              }}
            >
              {inclinePhysics.status === 'moving'
                ? 'ACCELERATING (KINETIC)'
                : inclinePhysics.status === 'threshold'
                ? 'AT LIMITING THRESHOLD'
                : 'STATIC EQUILIBRIUM'}
            </span>
          </div>

          {/* Sliders */}
          <div
            className="rounded-xl border p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Tilt θ</span>
                <span className="font-mono font-bold" style={{ color: '#a5b4fc' }}>{inclineDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={55}
                step={1}
                value={inclineDeg}
                aria-label="Incline angle theta"
                onChange={(e) => {
                  setBlockVel(0);
                  setBlockOffsetM(0);
                  setInclineDeg(Number(e.target.value));
                }}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Mass m</span>
                <span className="font-mono font-bold" style={{ color: '#e2e8f0' }}>{massKg} kg</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={massKg}
                aria-label="Block mass m"
                onChange={(e) => setMassKg(Number(e.target.value))}
                className="w-full accent-slate-300 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Static μs</span>
                <span className="font-mono font-bold" style={{ color: '#fbbf24' }}>{muS.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.05}
                value={muS}
                aria-label="Static friction coefficient mu_s"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMuS(val);
                  if (muK > val) setMuK(val);
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Kinetic μk</span>
                <span className="font-mono font-bold" style={{ color: '#fb7185' }}>{muK.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={Number(muS.toFixed(2))}
                step={0.05}
                value={muK}
                aria-label="Kinetic friction coefficient mu_k"
                onChange={(e) => setMuK(Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Force F_app</span>
                <span className="font-mono font-bold" style={{ color: '#22d3ee' }}>
                  {fApp > 0 ? `+${fApp}` : fApp} N
                </span>
              </div>
              <input
                type="range"
                min={-100}
                max={150}
                step={5}
                value={fApp}
                aria-label="External parallel force"
                onChange={(e) => {
                  setBlockVel(0);
                  setBlockOffsetM(0);
                  setFApp(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Interactive Incline Canvas + Friction Graph Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div
                ref={inclineWrapRef}
                className="rounded-xl border overflow-hidden"
                style={{ backgroundColor: '#070d1a', borderColor: '#1e293b' }}
              >
                <canvas
                  ref={inclineCanvasRef}
                  style={{ width: `${inclineCanvasSize.w}px`, height: `${inclineCanvasSize.h}px`, display: 'block' }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlayingIncline((p) => !p)}
                    className="px-3 py-1.5 rounded-lg font-bold border cursor-pointer"
                    style={{
                      backgroundColor: isPlayingIncline ? 'rgba(245,158,11,0.2)' : '#4f46e5',
                      borderColor: isPlayingIncline ? '#f59e0b' : '#6366f1',
                      color: '#ffffff',
                    }}
                  >
                    {isPlayingIncline ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingIncline(false);
                      setBlockVel(0);
                      setBlockOffsetM(0);
                    }}
                    className="px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer"
                    style={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#cbd5e1' }}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFbdVectors((v) => !v)}
                    className="px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer"
                    style={{
                      backgroundColor: showFbdVectors ? 'rgba(34,211,238,0.18)' : '#0f172a',
                      borderColor: showFbdVectors ? '#22d3ee' : '#334155',
                      color: showFbdVectors ? '#bae6fd' : '#94a3b8',
                    }}
                  >
                    FBD Vectors
                  </button>
                </div>
                <span className="font-mono text-[11px]" style={{ color: '#94a3b8' }}>
                  θ_repose = arctan({muS.toFixed(2)}) = <span style={{ color: '#fbbf24' }}>{inclinePhysics.thetaReposeDeg.toFixed(1)}°</span>
                </span>
              </div>
            </div>

            {/* Right Panel: Synced Static vs Kinetic Friction Curve */}
            <div
              className="lg:col-span-4 rounded-xl border p-3 flex flex-col justify-between"
              style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
            >
              <div className="text-xs font-bold mb-1" style={{ color: '#fbbf24' }}>
                Friction Response Curve (f vs |F_drive|)
              </div>
              <svg viewBox="0 0 250 152" className="w-full h-auto" role="img" aria-label="Static to kinetic friction operating point curve">
                <rect width="250" height="152" rx="8" fill="#0f172a" />
                <line x1="34" y1="122" x2="235" y2="122" stroke="#475569" strokeWidth="1.4" />
                <line x1="34" y1="122" x2="34" y2="16" stroke="#475569" strokeWidth="1.4" />
                {/* 45 deg Static segment up to peak, drop down to horizontal Kinetic */}
                <polyline
                  points={`34,122 ${frictionCurveInfo.peakX},${frictionCurveInfo.peakY} ${frictionCurveInfo.peakX},${frictionCurveInfo.fkY} 230,${frictionCurveInfo.fkY}`}
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                {/* Operating Point Dot */}
                <circle
                  cx={frictionCurveInfo.activeX}
                  cy={frictionCurveInfo.activeY}
                  r="5.5"
                  fill={inclinePhysics.status === 'moving' ? '#34d399' : '#fbbf24'}
                  stroke="#ffffff"
                  strokeWidth="1.8"
                />
                <text x="14" y="24" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">f(N)</text>
                <text x="230" y="138" textAnchor="end" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">|F_drive|</text>
                <text x={frictionCurveInfo.peakX + 4} y={frictionCurveInfo.peakY - 4} fill="#fbbf24" fontSize="9">
                  fs,max={inclinePhysics.fsMax.toFixed(0)}N
                </text>
                <text x="226" y={frictionCurveInfo.fkY - 5} textAnchor="end" fill="#fb7185" fontSize="9">
                  fk={inclinePhysics.fkMag.toFixed(0)}N
                </text>
              </svg>
              <div className="text-[11px] leading-relaxed mt-1" style={{ color: '#94a3b8' }}>
                {inclinePhysics.status === 'moving'
                  ? `Driving force exceeds ${inclinePhysics.fsMax.toFixed(1)} N -> slipped into kinetic f_k!`
                  : `Static friction self-adjusted cleanly to ${Math.abs(inclinePhysics.frictionUp).toFixed(1)} N.`}
              </div>
            </div>
          </div>

          {/* Telemetry Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#22d3ee' }}>Normal Force N</div>
              <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#cffafe' }}>
                {inclinePhysics.normal.toFixed(1)} N
              </div>
            </div>
            <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#fb7185' }}>Actual Friction f</div>
              <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#fecdd3' }}>
                {Math.abs(inclinePhysics.frictionUp).toFixed(1)} N ({inclinePhysics.frictionUp >= 0 ? 'up ↑' : 'down ↓'})
              </div>
            </div>
            <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#fbbf24' }}>Limiting Ceiling fs,max</div>
              <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#fde68a' }}>
                {inclinePhysics.fsMax.toFixed(1)} N
              </div>
            </div>
            <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase" style={{ color: '#34d399' }}>Acceleration a</div>
              <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#6ee7b7' }}>
                {Math.abs(inclinePhysics.accelUp).toFixed(2)} m/s²
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BANKED ROAD & CIRCULAR TURN DYNAMICS LAB */}
      {activeTab === 'banked' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Presets + Turn Status */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Flat Turn (θ = 0°)', th: 0, r: 100, ms: 0.4, v: 18 },
                { label: 'Optimum Speed (Zero Wear)', th: 15, r: 150, ms: 0.25, v: 19.8 },
                { label: 'High-Speed Safe Turn', th: 18, r: 160, ms: 0.45, v: 30 },
                { label: 'Icy Skid Over-Speed', th: 12, r: 100, ms: 0.15, v: 34 },
              ].map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => {
                    setBankDeg(pr.th);
                    setRadiusM(pr.r);
                    setRoadMuS(pr.ms);
                    setCarSpeedMs(pr.v);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#cbd5e1' }}
                >
                  {pr.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (bankDeg === 0) setBankDeg(15);
                const nextRad = ((bankDeg === 0 ? 15 : bankDeg) * Math.PI) / 180;
                setCarSpeedMs(Number(Math.sqrt(radiusM * gRoad * Math.tan(nextRad)).toFixed(1)));
              }}
              className="px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer"
              style={{
                backgroundColor: 'rgba(16,185,129,0.18)',
                borderColor: '#10b981',
                color: '#6ee7b7',
              }}
            >
              Jump to Optimum Speed (v₀)
            </button>
          </div>

          {/* Sliders */}
          <div
            className="rounded-xl border p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Bank Angle θ</span>
                <span className="font-mono font-bold" style={{ color: '#a5b4fc' }}>{bankDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={35}
                step={1}
                value={bankDeg}
                aria-label="Bank angle theta"
                onChange={(e) => setBankDeg(Number(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Curve Radius R</span>
                <span className="font-mono font-bold" style={{ color: '#22d3ee' }}>{radiusM} m</span>
              </div>
              <input
                type="range"
                min={50}
                max={300}
                step={10}
                value={radiusM}
                aria-label="Curve radius R"
                onChange={(e) => setRadiusM(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Tyre Friction μs</span>
                <span className="font-mono font-bold" style={{ color: '#fbbf24' }}>{roadMuS.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.05}
                value={roadMuS}
                aria-label="Tyre static friction mu_s"
                onChange={(e) => setRoadMuS(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#cbd5e1' }}>Car Speed v</span>
                <span className="font-mono font-bold" style={{ color: '#f8fafc' }}>
                  {carSpeedMs.toFixed(1)} m/s ({Math.round(carSpeedMs * 3.6)} km/h)
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={55}
                step={0.5}
                value={carSpeedMs}
                aria-label="Car speed v"
                onChange={(e) => setCarSpeedMs(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Dual Visuals: Left Rear Banked FBD + Right Top-Down Track */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
            {/* Left Panel: Rear Banked Road Cross-Section FBD */}
            <div
              className="lg:col-span-7 rounded-xl border p-3 flex flex-col justify-between"
              style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
            >
              <div className="flex items-center justify-between gap-2 text-xs mb-1">
                <span className="font-bold" style={{ color: '#38bdf8' }}>
                  Cross-Section Banked Road FBD
                </span>
                <span
                  className="text-[11px] font-bold px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor:
                      roadPhysics.turnState === 'skid-out'
                        ? 'rgba(244,63,94,0.22)'
                        : roadPhysics.turnState === 'optimum'
                        ? 'rgba(16,185,129,0.2)'
                        : 'rgba(245,158,11,0.18)',
                    borderColor:
                      roadPhysics.turnState === 'skid-out'
                        ? '#f43f5e'
                        : roadPhysics.turnState === 'optimum'
                        ? '#10b981'
                        : '#f59e0b',
                    color:
                      roadPhysics.turnState === 'skid-out'
                        ? '#fecdd3'
                        : roadPhysics.turnState === 'optimum'
                        ? '#6ee7b7'
                        : '#fde68a',
                  }}
                >
                  {roadPhysics.turnState === 'optimum'
                    ? 'ZERO TYRE WEAR (v = v₀)'
                    : roadPhysics.turnState === 'skid-out'
                    ? 'OUTWARD SKID (v > v_max)'
                    : roadPhysics.turnState === 'slip-in'
                    ? 'INWARD SLIP (v < v_min)'
                    : roadPhysics.turnState === 'safe-fast'
                    ? 'SAFE: f_s POINTS DOWN BANK'
                    : 'SAFE: f_s POINTS UP BANK'}
                </span>
              </div>

              <svg viewBox="0 0 380 218" className="w-full h-auto" role="img" aria-label="Dynamic cross-section free body diagram on banked circular curve">
                <defs>
                  <marker id="xi11-c4-sim-n" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                    <polygon points="0,0 7,2.5 0,5" fill="#22d3ee" />
                  </marker>
                  <marker id="xi11-c4-sim-f" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                    <polygon points="0,0 7,2.5 0,5" fill="#fb7185" />
                  </marker>
                  <marker id="xi11-c4-sim-g" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                    <polygon points="0,0 7,2.5 0,5" fill="#94a3b8" />
                  </marker>
                </defs>
                <rect width="380" height="218" rx="8" fill="#0f172a" />
                {(() => {
                  const baseY = 186;
                  const rx1 = 42;
                  const rLen = 285;
                  const rx2 = rx1 + rLen * Math.cos(roadPhysics.rad);
                  const ry2 = baseY - rLen * Math.sin(roadPhysics.rad);
                  const carCx = rx1 + (rLen * 0.54) * Math.cos(roadPhysics.rad) - 14 * Math.sin(roadPhysics.rad);
                  const carCy = baseY - (rLen * 0.54) * Math.sin(roadPhysics.rad) - 14 * Math.cos(roadPhysics.rad);

                  const ux = Math.cos(roadPhysics.rad); // up ramp
                  const uy = -Math.sin(roadPhysics.rad);
                  const nx = -Math.sin(roadPhysics.rad); // outward perp
                  const ny = -Math.cos(roadPhysics.rad);

                  const fLen = Math.min(54, Math.max(12, Math.abs(roadPhysics.fNeededPerKg) * 5.2));
                  const fDownDir = roadPhysics.fNeededPerKg > 0 ? -1 : 1;

                  return (
                    <>
                      {/* Wedge */}
                      <polygon points={`${rx1},${baseY} ${rx2},${baseY} ${rx2},${ry2}`} fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
                      <text x={rx1 + 36} y={baseY - 6} fill="#a5b4fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        θ={bankDeg}°
                      </text>
                      <text x="16" y="106" fill="#34d399" fontSize="10" fontWeight="700">← Centre C</text>

                      {/* Car Box */}
                      <g transform={`translate(${carCx}, ${carCy}) rotate(${-bankDeg})`}>
                        <rect x="-22" y="-10" width="44" height="20" rx="5" fill="#312e81" stroke="#818cf8" strokeWidth="1.8" />
                        <text x="0" y="4" textAnchor="middle" fill="#e0e7ff" fontSize="9.5" fontWeight="700">Car</text>
                      </g>

                      {/* Weight mg */}
                      <line x1={carCx} y1={carCy} x2={carCx} y2={carCy + 52} stroke="#94a3b8" strokeWidth="2.2" markerEnd="url(#xi11-c4-sim-g)" />
                      <text x={carCx + 7} y={carCy + 46} fill="#cbd5e1" fontSize="10.5" fontWeight="700">mg</text>

                      {/* Normal N */}
                      <line x1={carCx} y1={carCy} x2={carCx + nx * 62} y2={carCy + ny * 62} stroke="#22d3ee" strokeWidth="2.4" markerEnd="url(#xi11-c4-sim-n)" />
                      <text x={carCx + nx * 64 - 6} y={carCy + ny * 64} textAnchor="end" fill="#22d3ee" fontSize="11" fontWeight="800">N</text>

                      {/* Static Friction Arrow f_s */}
                      {roadPhysics.turnState !== 'optimum' && (
                        <>
                          <line
                            x1={carCx}
                            y1={carCy + 8}
                            x2={carCx + ux * fDownDir * fLen}
                            y2={carCy + 8 + uy * fDownDir * fLen}
                            stroke="#fb7185"
                            strokeWidth="2.6"
                            markerEnd="url(#xi11-c4-sim-f)"
                          />
                          <text
                            x={carCx + ux * fDownDir * fLen}
                            y={carCy + 8 + uy * fDownDir * fLen - 7}
                            textAnchor="middle"
                            fill="#fb7185"
                            fontSize="10.5"
                            fontWeight="800"
                          >
                            f_s
                          </text>
                        </>
                      )}
                    </>
                  );
                })()}
              </svg>
            </div>

            {/* Right Panel: Top-Down Orbit / Skid Animation */}
            <div
              className="lg:col-span-5 rounded-xl border p-3 flex flex-col justify-between items-center"
              style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
            >
              <div className="w-full flex items-center justify-between text-xs mb-1">
                <span className="font-bold" style={{ color: '#34d399' }}>Top-Down Circular Track</span>
                <span className="font-mono text-[10px]" style={{ color: '#94a3b8' }}>a_c = {(carSpeedMs * carSpeedMs / radiusM).toFixed(1)} m/s²</span>
              </div>
              <canvas
                ref={trackCanvasRef}
                style={{ width: '270px', height: '232px', borderRadius: '8px', display: 'block' }}
              />
            </div>
          </div>

          {/* Safe-Speed Range Gauge Bar */}
          <div
            className="rounded-xl border p-3.5 space-y-2"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span style={{ color: '#fbbf24' }}>v_min = {roadPhysics.vMin.toFixed(1)} m/s</span>
              <span style={{ color: '#34d399' }}>v₀ (Zero Wear) = {roadPhysics.v0.toFixed(1)} m/s</span>
              <span style={{ color: '#fb7185' }}>
                v_max = {roadPhysics.vMax > 200 ? 'No Skid Limit' : `${roadPhysics.vMax.toFixed(1)} m/s`}
              </span>
            </div>
            <div className="relative h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#020617' }}>
              <div
                className="h-full"
                style={{
                  marginLeft: `${Math.min(90, (roadPhysics.vMin / 55) * 100)}%`,
                  width: `${Math.max(4, Math.min(100, (roadPhysics.vMax / 55) * 100) - Math.min(90, (roadPhysics.vMin / 55) * 100))}%`,
                  backgroundColor: 'rgba(16,185,129,0.35)',
                }}
              />
              {/* Optimum v0 tick */}
              {bankDeg > 0 && (
                <div
                  className="absolute top-0 bottom-0 w-0.5"
                  style={{ left: `${Math.min(99, (roadPhysics.v0 / 55) * 100)}%`, backgroundColor: '#34d399' }}
                />
              )}
              {/* Car Current Speed Pointer */}
              <div
                className="absolute top-0 bottom-0 w-2 rounded-full"
                style={{
                  left: `calc(${Math.min(98, Math.max(0, (carSpeedMs / 55) * 100))}% - 4px)`,
                  backgroundColor: roadPhysics.turnState === 'skid-out' ? '#f43f5e' : '#38bdf8',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Class11LawsMotionSim;
