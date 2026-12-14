import React, { useEffect, useMemo, useRef, useState } from 'react';

interface CurvePreset {
  id: string;
  label: string;
  eqLabel: string;
  tMin: number;
  tMax: number;
  defaultT0: number;
  x: (t: number) => number;
  v: (t: number) => number;
  a: (t: number) => number;
}

const CURVE_PRESETS: CurvePreset[] = [
  {
    id: 'cubic',
    label: 'NCERT Cubic: x = 0.08t³',
    eqLabel: 'x(t) = 0.08 t³',
    tMin: 0,
    tMax: 6.0,
    defaultT0: 2.5,
    x: (t) => 0.08 * t * t * t,
    v: (t) => 0.24 * t * t,
    a: (t) => 0.48 * t,
  },
  {
    id: 'uniform',
    label: 'Uniform Accel: x = 2t²',
    eqLabel: 'x(t) = 2 t²',
    tMin: 0,
    tMax: 5.0,
    defaultT0: 1.8,
    x: (t) => 2 * t * t,
    v: (t) => 4 * t,
    a: () => 4,
  },
  {
    id: 'toss',
    label: 'Vertical Toss: y = 20t − 5t²',
    eqLabel: 'y(t) = 20t − 5t²',
    tMin: 0,
    tMax: 4.0,
    defaultT0: 1.0,
    x: (t) => 20 * t - 5 * t * t,
    v: (t) => 20 - 10 * t,
    a: () => -10,
  },
  {
    id: 'turning',
    label: 'Turning Point: x = t³ − 6t² + 9t',
    eqLabel: 'x(t) = t³ − 6t² + 9t',
    tMin: 0,
    tMax: 4.2,
    defaultT0: 1.6,
    x: (t) => t * t * t - 6 * t * t + 9 * t,
    v: (t) => 3 * t * t - 12 * t + 9,
    a: (t) => 6 * t - 12,
  },
];

function computePlotPath(
  fn: (t: number) => number,
  tMin: number,
  tMax: number,
  yMin: number,
  yMax: number,
  padL: number,
  padT: number,
  plotW: number,
  plotH: number,
  steps = 90,
): string {
  const spanY = Math.max(1e-6, yMax - yMin);
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = tMin + ((tMax - tMin) * i) / steps;
    const val = fn(t);
    const px = padL + ((t - tMin) / (tMax - tMin)) * plotW;
    const py = padT + (1 - (val - yMin) / spanY) * plotH;
    parts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return parts.join(' ');
}

function findMinMax(
  fn: (t: number) => number,
  tMin: number,
  tMax: number,
  includeZero = true,
): [number, number] {
  let lo = includeZero ? 0 : Infinity;
  let hi = includeZero ? 0 : -Infinity;
  for (let i = 0; i <= 80; i++) {
    const t = tMin + ((tMax - tMin) * i) / 80;
    const val = fn(t);
    if (val < lo) lo = val;
    if (val > hi) hi = val;
  }
  const pad = Math.max(0.8, (hi - lo) * 0.14);
  return [lo - (lo < 0 ? pad : 0.4), hi + pad];
}

export const Class11KinematicsSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calculus' | 'applied'>('calculus');

  // Tab 1 State: Secant-to-Tangent Limit & x-v-a
  const [presetId, setPresetId] = useState<string>('cubic');
  const [t0, setT0] = useState<number>(2.5);
  const [dt, setDt] = useState<number>(1.8);
  const [isAnimatingDt, setIsAnimatingDt] = useState<boolean>(false);

  // Tab 2 State: Vertical Toss vs Highway Stopping Distance
  const [appliedMode, setAppliedMode] = useState<'toss' | 'stopping'>('toss');
  const [buildingH, setBuildingH] = useState<number>(25);
  const [tossV0, setTossV0] = useState<number>(20);
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlayingToss, setIsPlayingToss] = useState<boolean>(false);

  const [speedKmh, setSpeedKmh] = useState<number>(72);
  const [reactionTime, setReactionTime] = useState<number>(0.6);
  const [brakeDecel, setBrakeDecel] = useState<number>(5.0);

  const rafDtRef = useRef<number | null>(null);
  const rafTossRef = useRef<number | null>(null);

  const preset = useMemo(
    () => CURVE_PRESETS.find((c) => c.id === presetId) || CURVE_PRESETS[0],
    [presetId],
  );

  // Animate dt -> 0.05 smoothly
  useEffect(() => {
    if (!isAnimatingDt) {
      if (rafDtRef.current) cancelAnimationFrame(rafDtRef.current);
      return;
    }
    let lastTs: number | null = null;
    const step = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const elapsed = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      let stopped = false;
      setDt((prev) => {
        const next = Math.max(0.05, prev - elapsed * 0.95);
        if (next <= 0.051) stopped = true;
        return Number(next.toFixed(2));
      });
      if (stopped) {
        setIsAnimatingDt(false);
        return;
      }
      rafDtRef.current = requestAnimationFrame(step);
    };
    rafDtRef.current = requestAnimationFrame(step);
    return () => {
      if (rafDtRef.current) cancelAnimationFrame(rafDtRef.current);
    };
  }, [isAnimatingDt]);

  const gConst = 10;
  const tossGroundTime = useMemo(() => {
    // buildingH + tossV0*t - 0.5*g*t^2 = 0 => 5t^2 - tossV0*t - buildingH = 0
    const disc = tossV0 * tossV0 + 2 * gConst * buildingH;
    return (tossV0 + Math.sqrt(disc)) / gConst;
  }, [buildingH, tossV0]);

  const tossPeakTime = tossV0 / gConst;
  const tossMaxH = buildingH + (tossV0 * tossV0) / (2 * gConst);

  // Animate vertical toss ball
  useEffect(() => {
    if (!isPlayingToss || activeTab !== 'applied' || appliedMode !== 'toss') {
      if (rafTossRef.current) cancelAnimationFrame(rafTossRef.current);
      return;
    }
    let lastTs: number | null = null;
    const tick = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const delta = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      let hitGround = false;
      setSimTime((prev) => {
        const nxt = prev + delta;
        if (nxt >= tossGroundTime) {
          hitGround = true;
          return tossGroundTime;
        }
        return nxt;
      });
      if (hitGround) {
        setIsPlayingToss(false);
        return;
      }
      rafTossRef.current = requestAnimationFrame(tick);
    };
    rafTossRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafTossRef.current) cancelAnimationFrame(rafTossRef.current);
    };
  }, [isPlayingToss, activeTab, appliedMode, tossGroundTime]);

  const handleSelectPreset = (p: CurvePreset) => {
    setIsAnimatingDt(false);
    setPresetId(p.id);
    setT0(p.defaultT0);
    setDt(1.6);
  };

  // Tab 1 Telemetry & Geometry
  const t2 = Math.min(preset.tMax, t0 + dt);
  const actualDt = Math.max(0.02, t2 - t0);
  const x1 = preset.x(t0);
  const x2 = preset.x(t2);
  const vAvg = (x2 - x1) / actualDt;
  const vInst = preset.v(t0);
  const aInst = preset.a(t0);

  const motionStateBadge = useMemo(() => {
    if (Math.abs(vInst) < 0.25) {
      return {
        label: 'Turning / Stationary Point (v ≈ 0)',
        bg: 'rgba(245,158,11,0.18)',
        border: '#f59e0b',
        color: '#fbbf24',
      };
    }
    if (Math.abs(aInst) < 0.05) {
      return {
        label: 'Uniform Velocity (a = 0)',
        bg: 'rgba(6,182,212,0.18)',
        border: '#06b6d4',
        color: '#22d3ee',
      };
    }
    if (vInst * aInst > 0) {
      return {
        label: 'Speeding Up (v · a > 0)',
        bg: 'rgba(16,185,129,0.18)',
        border: '#10b981',
        color: '#34d399',
      };
    }
    return {
      label: 'Slowing Down / Retardation (v · a < 0)',
      bg: 'rgba(244,63,94,0.18)',
      border: '#f43f5e',
      color: '#fb7185',
    };
  }, [vInst, aInst]);

  const mainGeom = useMemo(() => {
    const padL = 46;
    const padR = 18;
    const padT = 18;
    const padB = 26;
    const W = 540;
    const H = 212;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const [yMin, yMax] = findMinMax(preset.x, preset.tMin, preset.tMax, true);
    const toPx = (t: number) => padL + ((t - preset.tMin) / (preset.tMax - preset.tMin)) * plotW;
    const toPy = (val: number) => padT + (1 - (val - yMin) / (yMax - yMin)) * plotH;

    const pathD = computePlotPath(preset.x, preset.tMin, preset.tMax, yMin, yMax, padL, padT, plotW, plotH);
    const p1x = toPx(t0);
    const p1y = toPy(x1);
    const p2x = toPx(t2);
    const p2y = toPy(x2);

    // Secant & Tangent extended segments
    const tanStartT = Math.max(preset.tMin, t0 - 1.3);
    const tanEndT = Math.min(preset.tMax, t0 + 1.3);
    const tanX1 = toPx(tanStartT);
    const tanY1 = toPy(x1 + vInst * (tanStartT - t0));
    const tanX2 = toPx(tanEndT);
    const tanY2 = toPy(x1 + vInst * (tanEndT - t0));

    const secStartT = Math.max(preset.tMin, t0 - 0.8);
    const secEndT = Math.min(preset.tMax, t2 + 0.6);
    const secX1 = toPx(secStartT);
    const secY1 = toPy(x1 + vAvg * (secStartT - t0));
    const secX2 = toPx(secEndT);
    const secY2 = toPy(x1 + vAvg * (secEndT - t0));

    return {
      W,
      H,
      padL,
      padT,
      plotW,
      plotH,
      zeroY: toPy(0),
      pathD,
      p1x,
      p1y,
      p2x,
      p2y,
      tanX1,
      tanY1,
      tanX2,
      tanY2,
      secX1,
      secY1,
      secX2,
      secY2,
    };
  }, [preset, t0, t2, x1, x2, vInst, vAvg]);

  const vMiniGeom = useMemo(() => {
    const padL = 36;
    const padR = 12;
    const padT = 14;
    const padB = 18;
    const W = 264;
    const H = 108;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const [yMin, yMax] = findMinMax(preset.v, preset.tMin, preset.tMax, true);
    const toPx = (t: number) => padL + ((t - preset.tMin) / (preset.tMax - preset.tMin)) * plotW;
    const toPy = (val: number) => padT + (1 - (val - yMin) / (yMax - yMin)) * plotH;
    return {
      W,
      H,
      padL,
      padT,
      plotW,
      plotH,
      zeroY: toPy(0),
      pathD: computePlotPath(preset.v, preset.tMin, preset.tMax, yMin, yMax, padL, padT, plotW, plotH, 70),
      dotX: toPx(t0),
      dotY: toPy(vInst),
    };
  }, [preset, t0, vInst]);

  const aMiniGeom = useMemo(() => {
    const padL = 36;
    const padR = 12;
    const padT = 14;
    const padB = 18;
    const W = 264;
    const H = 108;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const [yMin, yMax] = findMinMax(preset.a, preset.tMin, preset.tMax, true);
    const toPx = (t: number) => padL + ((t - preset.tMin) / (preset.tMax - preset.tMin)) * plotW;
    const toPy = (val: number) => padT + (1 - (val - yMin) / (yMax - yMin)) * plotH;
    return {
      W,
      H,
      padL,
      padT,
      plotW,
      plotH,
      zeroY: toPy(0),
      pathD: computePlotPath(preset.a, preset.tMin, preset.tMax, yMin, yMax, padL, padT, plotW, plotH, 70),
      dotX: toPx(t0),
      dotY: toPy(aInst),
    };
  }, [preset, t0, aInst]);

  // Tab 2 Telemetry: Vertical Toss & Stopping Distance
  const currentTossY = Math.max(0, buildingH + tossV0 * simTime - 0.5 * gConst * simTime * simTime);
  const currentTossV = tossV0 - gConst * simTime;

  const speedMs = speedKmh * (5 / 18);
  const reactionDist = speedMs * reactionTime;
  const brakingDist = (speedMs * speedMs) / (2 * brakeDecel);
  const totalStoppingDist = reactionDist + brakingDist;
  const doubleSpeedBrakingDist = 4 * brakingDist;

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
            style={{ backgroundColor: '#38bdf8' }}
          />
          <span className="text-xs sm:text-sm font-bold tracking-tight" style={{ color: '#f8fafc' }}>
            Calculus Secant-to-Tangent &amp; Kinematics Studio
          </span>
        </div>

        <div
          className="inline-flex rounded-xl p-1 border"
          style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('calculus')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'calculus' ? '#4f46e5' : 'transparent',
              color: activeTab === 'calculus' ? '#ffffff' : '#94a3b8',
            }}
          >
            1. Secant → Tangent &amp; x–v–a
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('applied')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'applied' ? '#0891b2' : 'transparent',
              color: activeTab === 'applied' ? '#ffffff' : '#94a3b8',
            }}
          >
            2. Vertical Toss &amp; Stopping Distance
          </button>
        </div>
      </div>

      {/* TAB 1: CALCULUS SECANT-TO-TANGENT & x-v-a STACK */}
      {activeTab === 'calculus' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Curve Presets */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {CURVE_PRESETS.map((c) => {
                const active = c.id === preset.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectPreset(c)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer"
                    style={{
                      backgroundColor: active ? 'rgba(99,102,241,0.25)' : '#0f172a',
                      borderColor: active ? '#818cf8' : '#1e293b',
                      color: active ? '#e0e7ff' : '#94a3b8',
                    }}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <span
              className="text-[11px] font-bold px-2.5 py-1 rounded-full border"
              style={{
                backgroundColor: motionStateBadge.bg,
                borderColor: motionStateBadge.border,
                color: motionStateBadge.color,
              }}
            >
              {motionStateBadge.label}
            </span>
          </div>

          {/* Sliders Row */}
          <div
            className="rounded-xl border p-3.5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="md:col-span-5 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold" style={{ color: '#cbd5e1' }}>
                  Target Instant t₀
                </span>
                <span className="font-mono font-bold" style={{ color: '#38bdf8' }}>
                  {t0.toFixed(2)} s
                </span>
              </div>
              <input
                type="range"
                min={preset.tMin + 0.1}
                max={Number((preset.tMax - 0.5).toFixed(2))}
                step={0.05}
                value={t0}
                aria-label="Target instant t0"
                onChange={(e) => setT0(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="md:col-span-5 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold" style={{ color: '#cbd5e1' }}>
                  Interval Width Δt
                </span>
                <span className="font-mono font-bold" style={{ color: '#fbbf24' }}>
                  {dt.toFixed(2)} s
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={2.0}
                step={0.05}
                value={dt}
                aria-label="Interval width delta t"
                onChange={(e) => {
                  setIsAnimatingDt(false);
                  setDt(Number(e.target.value));
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (dt <= 0.1) setDt(1.8);
                  setIsAnimatingDt((v) => !v);
                }}
                className="w-full px-2.5 py-2 rounded-lg text-xs font-bold border cursor-pointer transition-colors"
                style={{
                  backgroundColor: isAnimatingDt ? 'rgba(245,158,11,0.22)' : '#1e293b',
                  borderColor: isAnimatingDt ? '#f59e0b' : '#334155',
                  color: isAnimatingDt ? '#fde68a' : '#38bdf8',
                }}
              >
                {isAnimatingDt ? 'Animating...' : 'Animate Δt → 0'}
              </button>
            </div>
          </div>

          {/* Main Graph + Synchronized v(t) & a(t) Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Main x(t) Canvas */}
            <div
              className="lg:col-span-7 rounded-xl border p-3 flex flex-col justify-between"
              style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
            >
              <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                <span className="font-bold" style={{ color: '#a5b4fc' }}>
                  Position Curve: {preset.eqLabel}
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span style={{ color: '#fbbf24' }}>--- Secant (v_avg)</span>
                  <span style={{ color: '#22d3ee' }}>— Tangent (dx/dt)</span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${mainGeom.W} ${mainGeom.H}`}
                className="w-full h-auto"
                role="img"
                aria-label="Interactive Secant to Tangent Position Curve"
              >
                <defs>
                  <clipPath id="xi11-c2-sim-clip">
                    <rect
                      x={mainGeom.padL}
                      y={mainGeom.padT}
                      width={mainGeom.plotW}
                      height={mainGeom.plotH}
                    />
                  </clipPath>
                </defs>
                <rect x="0" y="0" width={mainGeom.W} height={mainGeom.H} rx="10" fill="#0f172a" />
                {/* Horizontal & Vertical Grid */}
                <line
                  x1={mainGeom.padL}
                  y1={mainGeom.zeroY}
                  x2={mainGeom.padL + mainGeom.plotW}
                  y2={mainGeom.zeroY}
                  stroke="#334155"
                  strokeWidth="1.2"
                />
                <line
                  x1={mainGeom.padL}
                  y1={mainGeom.padT}
                  x2={mainGeom.padL}
                  y2={mainGeom.padT + mainGeom.plotH}
                  stroke="#475569"
                  strokeWidth="1.4"
                />
                {/* Active t0 vertical hairline */}
                <line
                  x1={mainGeom.p1x}
                  y1={mainGeom.padT}
                  x2={mainGeom.p1x}
                  y2={mainGeom.padT + mainGeom.plotH}
                  stroke="#38bdf8"
                  strokeOpacity="0.35"
                  strokeDasharray="3 3"
                />
                <g clipPath="url(#xi11-c2-sim-clip)">
                  {/* Curve */}
                  <path d={mainGeom.pathD} fill="none" stroke="#818cf8" strokeWidth="2.8" />
                  {/* Δt / Δx right-triangle legs */}
                  <line
                    x1={mainGeom.p1x}
                    y1={mainGeom.p1y}
                    x2={mainGeom.p2x}
                    y2={mainGeom.p1y}
                    stroke="#64748b"
                    strokeDasharray="3 3"
                    strokeWidth="1.1"
                  />
                  <line
                    x1={mainGeom.p2x}
                    y1={mainGeom.p1y}
                    x2={mainGeom.p2x}
                    y2={mainGeom.p2y}
                    stroke="#64748b"
                    strokeDasharray="3 3"
                    strokeWidth="1.1"
                  />
                  {/* Amber Dashed Secant Line */}
                  <line
                    x1={mainGeom.secX1}
                    y1={mainGeom.secY1}
                    x2={mainGeom.secX2}
                    y2={mainGeom.secY2}
                    stroke="#fbbf24"
                    strokeWidth="2.1"
                    strokeDasharray="5 4"
                  />
                  {/* Cyan Exact Tangent Line */}
                  <line
                    x1={mainGeom.tanX1}
                    y1={mainGeom.tanY1}
                    x2={mainGeom.tanX2}
                    y2={mainGeom.tanY2}
                    stroke="#22d3ee"
                    strokeWidth="2.4"
                  />
                </g>

                {/* Points P1 and P2 */}
                <circle cx={mainGeom.p2x} cy={mainGeom.p2y} r="4.5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
                <circle cx={mainGeom.p1x} cy={mainGeom.p1y} r="5.5" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.8" />

                <text x="16" y="24" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  x(m)
                </text>
                <text
                  x={mainGeom.W - 22}
                  y={mainGeom.H - 8}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  t (0 → {preset.tMax} s)
                </text>
              </svg>
            </div>

            {/* Right Stack: Synchronized v(t) & a(t) */}
            <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
              <div
                className="rounded-xl border p-2.5"
                style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
              >
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-bold" style={{ color: '#22d3ee' }}>Velocity v(t) = dx/dt</span>
                  <span className="font-mono font-bold" style={{ color: '#e2e8f0' }}>
                    {vInst.toFixed(2)} m/s
                  </span>
                </div>
                <svg viewBox={`0 0 ${vMiniGeom.W} ${vMiniGeom.H}`} className="w-full h-auto" role="img" aria-label="Velocity versus time graph">
                  <rect width={vMiniGeom.W} height={vMiniGeom.H} rx="8" fill="#0f172a" />
                  <line x1={vMiniGeom.padL} y1={vMiniGeom.zeroY} x2={vMiniGeom.padL + vMiniGeom.plotW} y2={vMiniGeom.zeroY} stroke="#334155" strokeWidth="1.1" />
                  <line x1={vMiniGeom.dotX} y1={vMiniGeom.padT} x2={vMiniGeom.dotX} y2={vMiniGeom.padT + vMiniGeom.plotH} stroke="#38bdf8" strokeOpacity="0.4" strokeDasharray="3 3" />
                  <path d={vMiniGeom.pathD} fill="none" stroke="#22d3ee" strokeWidth="2.2" />
                  <circle cx={vMiniGeom.dotX} cy={vMiniGeom.dotY} r="4.5" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
              </div>

              <div
                className="rounded-xl border p-2.5"
                style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
              >
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-bold" style={{ color: aInst >= 0 ? '#34d399' : '#fb7185' }}>
                    Acceleration a(t) = d²x/dt²
                  </span>
                  <span className="font-mono font-bold" style={{ color: '#e2e8f0' }}>
                    {aInst.toFixed(2)} m/s²
                  </span>
                </div>
                <svg viewBox={`0 0 ${aMiniGeom.W} ${aMiniGeom.H}`} className="w-full h-auto" role="img" aria-label="Acceleration versus time graph">
                  <rect width={aMiniGeom.W} height={aMiniGeom.H} rx="8" fill="#0f172a" />
                  <line x1={aMiniGeom.padL} y1={aMiniGeom.zeroY} x2={aMiniGeom.padL + aMiniGeom.plotW} y2={aMiniGeom.zeroY} stroke="#334155" strokeWidth="1.1" />
                  <line x1={aMiniGeom.dotX} y1={aMiniGeom.padT} x2={aMiniGeom.dotX} y2={aMiniGeom.padT + aMiniGeom.plotH} stroke="#38bdf8" strokeOpacity="0.4" strokeDasharray="3 3" />
                  <path
                    d={aMiniGeom.pathD}
                    fill="none"
                    stroke={aInst >= 0 ? '#34d399' : '#fb7185'}
                    strokeWidth="2.2"
                  />
                  <circle
                    cx={aMiniGeom.dotX}
                    cy={aMiniGeom.dotY}
                    r="4.5"
                    fill={aInst >= 0 ? '#34d399' : '#fb7185'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Comparison Telemetry Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-xl border p-3" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: '#fbbf24' }}>
                Secant Avg Velocity (Δx / Δt)
              </div>
              <div className="text-base sm:text-lg font-mono font-bold mt-0.5" style={{ color: '#fde68a' }}>
                {vAvg.toFixed(3)} m/s
              </div>
            </div>
            <div className="rounded-xl border p-3" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: '#22d3ee' }}>
                Exact Inst. Velocity (dx / dt)
              </div>
              <div className="text-base sm:text-lg font-mono font-bold mt-0.5" style={{ color: '#cffafe' }}>
                {vInst.toFixed(3)} m/s
              </div>
            </div>
            <div className="rounded-xl border p-3" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
              <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: '#a5b4fc' }}>
                Limit Gap |v_avg − v_inst|
              </div>
              <div className="text-base sm:text-lg font-mono font-bold mt-0.5" style={{ color: Math.abs(vAvg - vInst) < 0.25 ? '#34d399' : '#e2e8f0' }}>
                {Math.abs(vAvg - vInst).toFixed(3)} m/s
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VERTICAL TOSS & STOPPING DISTANCE LAB */}
      {activeTab === 'applied' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setAppliedMode('toss');
                  setIsPlayingToss(false);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
                style={{
                  backgroundColor: appliedMode === 'toss' ? 'rgba(99,102,241,0.24)' : '#0f172a',
                  borderColor: appliedMode === 'toss' ? '#818cf8' : '#1e293b',
                  color: appliedMode === 'toss' ? '#e0e7ff' : '#94a3b8',
                }}
              >
                Multi-Storey Vertical Toss
              </button>
              <button
                type="button"
                onClick={() => {
                  setAppliedMode('stopping');
                  setIsPlayingToss(false);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
                style={{
                  backgroundColor: appliedMode === 'stopping' ? 'rgba(6,182,212,0.22)' : '#0f172a',
                  borderColor: appliedMode === 'stopping' ? '#22d3ee' : '#1e293b',
                  color: appliedMode === 'stopping' ? '#cffafe' : '#94a3b8',
                }}
              >
                Highway Stopping Distance
              </button>
            </div>
            <span className="text-[11px] font-mono" style={{ color: '#94a3b8' }}>
              {appliedMode === 'toss' ? 'g = 10 m/s² (+y upward)' : 'D_total = v₀t_r + v₀²/(2|a|)'}
            </span>
          </div>

          {appliedMode === 'toss' ? (
            <div className="space-y-4">
              {/* Controls */}
              <div
                className="rounded-xl border p-3.5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
              >
                <div className="md:col-span-4 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#cbd5e1' }}>Building Height h₀</span>
                    <span className="font-mono font-bold" style={{ color: '#a5b4fc' }}>{buildingH} m</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    step={5}
                    value={buildingH}
                    aria-label="Building height h0"
                    onChange={(e) => {
                      setIsPlayingToss(false);
                      setSimTime(0);
                      setBuildingH(Number(e.target.value));
                    }}
                    className="w-full accent-indigo-400 cursor-pointer"
                  />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#cbd5e1' }}>Launch Speed v₀</span>
                    <span className="font-mono font-bold" style={{ color: '#22d3ee' }}>{tossV0} m/s</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={5}
                    value={tossV0}
                    aria-label="Launch velocity v0"
                    onChange={(e) => {
                      setIsPlayingToss(false);
                      setSimTime(0);
                      setTossV0(Number(e.target.value));
                    }}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div className="md:col-span-4 flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (simTime >= tossGroundTime - 0.02) setSimTime(0);
                      setIsPlayingToss((p) => !p);
                    }}
                    className="px-3.5 py-2 rounded-lg text-xs font-bold border cursor-pointer"
                    style={{
                      backgroundColor: isPlayingToss ? 'rgba(245,158,11,0.2)' : '#4f46e5',
                      borderColor: isPlayingToss ? '#f59e0b' : '#6366f1',
                      color: '#ffffff',
                    }}
                  >
                    {isPlayingToss ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingToss(false);
                      setSimTime(0);
                    }}
                    className="px-3 py-2 rounded-lg text-xs font-bold border cursor-pointer"
                    style={{
                      backgroundColor: '#1e293b',
                      borderColor: '#334155',
                      color: '#cbd5e1',
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Building + Animated y(t) Canvas */}
              <div
                className="rounded-xl border p-3"
                style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
              >
                <svg
                  viewBox="0 0 560 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Multi-storey vertical toss animation"
                >
                  <rect width="560" height="220" rx="10" fill="#0f172a" />
                  {/* Ground Line */}
                  <line x1="20" y1="192" x2="540" y2="192" stroke="#475569" strokeWidth="2" />
                  {(() => {
                    const maxScale = Math.max(90, tossMaxH + 8);
                    const yToPx = (yVal: number) => 192 - (yVal / maxScale) * 165;
                    const roofPx = yToPx(buildingH);
                    const peakPx = yToPx(tossMaxH);
                    const ballPx = yToPx(currentTossY);
                    const velLen = Math.max(-32, Math.min(32, currentTossV * 1.1));

                    // Build trace path on right half (x from 260 to 520)
                    const steps = 40;
                    const tracePts: string[] = [];
                    for (let i = 0; i <= steps; i++) {
                      const tt = (tossGroundTime * i) / steps;
                      const yy = Math.max(0, buildingH + tossV0 * tt - 0.5 * gConst * tt * tt);
                      const gx = 260 + (tt / tossGroundTime) * 255;
                      tracePts.push(`${i === 0 ? 'M' : 'L'} ${gx.toFixed(1)} ${yToPx(yy).toFixed(1)}`);
                    }
                    const dotGx = 260 + (simTime / tossGroundTime) * 255;

                    return (
                      <>
                        {/* Building Block */}
                        {buildingH > 0 && (
                          <rect
                            x="64"
                            y={roofPx}
                            width="68"
                            height={192 - roofPx}
                            fill="#1e293b"
                            stroke="#64748b"
                            strokeWidth="1.5"
                          />
                        )}
                        <text x="98" y={Math.min(186, roofPx + 14)} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                          h₀={buildingH}m
                        </text>

                        {/* Peak Dashed Guide */}
                        <line x1="56" y1={peakPx} x2="525" y2={peakPx} stroke="#a5b4fc" strokeOpacity="0.35" strokeDasharray="4 4" />
                        <text x="56" y={peakPx - 5} fill="#a5b4fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                          H_max = {tossMaxH.toFixed(1)} m
                        </text>

                        {/* Vertical Trajectory Guide */}
                        <line x1="158" y1={peakPx} x2="158" y2="192" stroke="#334155" strokeDasharray="3 3" />

                        {/* Animated Ball */}
                        <circle cx="158" cy={ballPx} r="7.5" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.8" />

                        {/* Velocity Arrow */}
                        {Math.abs(velLen) > 3 && (
                          <line
                            x1="176"
                            y1={ballPx}
                            x2="176"
                            y2={ballPx - velLen}
                            stroke="#34d399"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                        )}
                        <text x="184" y={ballPx + 3} fill="#34d399" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                          v={currentTossV.toFixed(1)} m/s
                        </text>

                        {/* Constant Downward g arrow */}
                        <line x1="138" y1={ballPx} x2="138" y2={ballPx + 18} stroke="#fb7185" strokeWidth="2.2" />
                        <polygon points={`138,${ballPx + 22} 134,${ballPx + 15} 142,${ballPx + 15}`} fill="#fb7185" />
                        <text x="132" y={ballPx + 13} textAnchor="end" fill="#fb7185" fontSize="9" fontWeight="700">
                          g↓
                        </text>

                        {/* Right Side y(t) Plot */}
                        <line x1="260" y1="22" x2="260" y2="192" stroke="#334155" strokeWidth="1.2" />
                        <path d={tracePts.join(' ')} fill="none" stroke="#818cf8" strokeWidth="2.4" />
                        <circle cx={dotGx} cy={ballPx} r="5" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.5" />
                        <text x="518" y="208" textAnchor="end" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                          T_ground = {tossGroundTime.toFixed(2)} s
                        </text>
                      </>
                    );
                  })()}
                </svg>
              </div>

              {/* Readouts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                  <div className="text-[10px] uppercase" style={{ color: '#94a3b8' }}>Max Height (Ground)</div>
                  <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#a5b4fc' }}>{tossMaxH.toFixed(1)} m</div>
                </div>
                <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                  <div className="text-[10px] uppercase" style={{ color: '#94a3b8' }}>Time to Peak</div>
                  <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#fbbf24' }}>{tossPeakTime.toFixed(2)} s</div>
                </div>
                <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                  <div className="text-[10px] uppercase" style={{ color: '#94a3b8' }}>Time to Ground</div>
                  <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#34d399' }}>{tossGroundTime.toFixed(2)} s</div>
                </div>
                <div className="rounded-xl border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                  <div className="text-[10px] uppercase" style={{ color: '#94a3b8' }}>Live y(t) @ {simTime.toFixed(2)}s</div>
                  <div className="text-sm font-mono font-bold mt-0.5" style={{ color: '#22d3ee' }}>{currentTossY.toFixed(1)} m</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Highway Stopping Sliders */}
              <div
                className="rounded-xl border p-3.5 grid grid-cols-1 md:grid-cols-3 gap-4"
                style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
              >
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#cbd5e1' }}>Car Speed v₀</span>
                    <span className="font-mono font-bold" style={{ color: '#22d3ee' }}>
                      {speedKmh} km/h ({speedMs.toFixed(1)} m/s)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={36}
                    max={144}
                    step={9}
                    value={speedKmh}
                    aria-label="Vehicle speed km/h"
                    onChange={(e) => setSpeedKmh(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#cbd5e1' }}>Reaction Time t_r</span>
                    <span className="font-mono font-bold" style={{ color: '#fbbf24' }}>{reactionTime.toFixed(1)} s</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={1.2}
                    step={0.1}
                    value={reactionTime}
                    aria-label="Reaction time t_r"
                    onChange={(e) => setReactionTime(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#cbd5e1' }}>Braking |a|</span>
                    <span className="font-mono font-bold" style={{ color: '#fb7185' }}>{brakeDecel.toFixed(1)} m/s²</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={10}
                    step={0.5}
                    value={brakeDecel}
                    aria-label="Braking deceleration"
                    onChange={(e) => setBrakeDecel(Number(e.target.value))}
                    className="w-full accent-rose-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Road Distance Breakdown Bar SVG */}
              <div
                className="rounded-xl border p-3.5 space-y-3"
                style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
              >
                <svg viewBox="0 0 560 120" className="w-full h-auto" role="img" aria-label="Reaction distance plus braking distance road visual">
                  <rect width="560" height="120" rx="10" fill="#0f172a" />
                  {(() => {
                    const barW = 480;
                    const maxRange = Math.max(240, totalStoppingDist * 1.12);
                    const rxW = Math.max(12, (reactionDist / maxRange) * barW);
                    const brkW = Math.max(18, (brakingDist / maxRange) * barW);
                    return (
                      <>
                        <rect x="40" y="42" width={barW} height="34" rx="8" fill="#1e293b" />
                        <rect x="40" y="42" width={rxW} height="34" rx="6" fill="#f59e0b" fillOpacity="0.78" />
                        <rect x={40 + rxW} y="42" width={brkW} height="34" rx="6" fill="#f43f5e" fillOpacity="0.82" />
                        {/* Top Left & Top Right Non-Overlapping Callouts */}
                        <line x1={82} y1="29" x2={40 + rxW / 2} y2="42" stroke="#f59e0b" strokeWidth="1.2" strokeOpacity="0.8" />
                        <text x="40" y="24" textAnchor="start" fill="#fbbf24" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                          Reaction: {reactionDist.toFixed(1)} m
                        </text>
                        <line x1={438} y1="29" x2={40 + rxW + brkW / 2} y2="42" stroke="#f43f5e" strokeWidth="1.2" strokeOpacity="0.8" />
                        <text x="520" y="24" textAnchor="end" fill="#fb7185" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                          Braking: {brakingDist.toFixed(1)} m
                        </text>
                        {/* Total Stopping Distance Bracket */}
                        <path d={`M 40 79 L 40 85 L ${40 + rxW + brkW} 85 L ${40 + rxW + brkW} 79`} fill="none" stroke="#10b981" strokeWidth="1.4" />
                        <text x={280} y="103" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                          Total Stop = {totalStoppingDist.toFixed(1)} m (Reaction + Braking)
                        </text>
                      </>
                    );
                  })()}
                </svg>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                    <span style={{ color: '#fbbf24' }}>Reaction (v₀t_r): </span>
                    <span className="font-mono font-bold" style={{ color: '#f8fafc' }}>{reactionDist.toFixed(1)} m</span>
                  </div>
                  <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                    <span style={{ color: '#fb7185' }}>Braking (v₀²/2|a|): </span>
                    <span className="font-mono font-bold" style={{ color: '#f8fafc' }}>{brakingDist.toFixed(1)} m</span>
                  </div>
                  <div className="rounded-lg border p-2.5" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                    <span style={{ color: '#38bdf8' }}>At 2× Speed ({speedKmh * 2} km/h): </span>
                    <span className="font-mono font-bold" style={{ color: '#f8fafc' }}>{doubleSpeedBrakingDist.toFixed(1)} m braking (4×!)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Class11KinematicsSim;
