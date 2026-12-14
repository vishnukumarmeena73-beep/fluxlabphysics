import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

type StudioTab = 'energy' | 'machines';
type EnergyPathId = 'vertical' | 'steep' | 'gentle';
type MachineMode = 'ramp' | 'lever';

const TRACK_LABELS: Record<EnergyPathId, { label: string; duration: number; desc: string }> = {
  vertical: {
    label: 'Vertical Free Fall',
    duration: 1.8,
    desc: 'Fastest descent straight down under gravity',
  },
  steep: {
    label: 'Steep Ramp',
    duration: 2.5,
    desc: 'Longer slanted path, slower drop time, same final speed',
  },
  gentle: {
    label: 'Gentle Curved Slide',
    duration: 3.2,
    desc: 'Curved track shapes speed profile; ideal final v = √(2gh) stays unchanged!',
  },
};

export const Class9WorkEnergySim: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [activeTab, setActiveTab] = useState<StudioTab>('energy');

  // --- Tab 1: Conservation of Energy State ---
  const [height, setHeight] = useState<number>(12);
  const [mass, setMass] = useState<number>(4);
  const [pathId, setPathId] = useState<EnergyPathId>('gentle');
  const [withDrag, setWithDrag] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0.55); // 0 (top) -> 1 (bottom)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);

  // --- Tab 2: Simple Machines State ---
  const [machineMode, setMachineMode] = useState<MachineMode>('ramp');
  // Inclined plane
  const [rampMass, setRampMass] = useState<number>(60);
  const [rampH, setRampH] = useState<number>(1.5);
  const [rampL, setRampL] = useState<number>(6.0);
  const [cratePhase, setCratePhase] = useState<number>(0.45);
  const [rampAnimating, setRampAnimating] = useState<boolean>(false);
  // Lever
  const [loadF2, setLoadF2] = useState<number>(300);
  const [loadArmD2, setLoadArmD2] = useState<number>(1.0);
  const [effortArmD1, setEffortArmD1] = useState<number>(3.0);

  const gVal = 10; // Clean 10 m/s^2 for crystal-clear Class IX numbers

  // Smooth RAF animation for Energy drop / Ramp climb
  useEffect(() => {
    if (!isPlaying && !rampAnimating) return;
    lastTsRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTsRef.current) / 1000));
      lastTsRef.current = now;

      if (activeTab === 'energy' && isPlaying) {
        const dur = TRACK_LABELS[pathId].duration;
        setProgress((prev) => {
          const next = prev + dt / dur;
          if (next >= 1) {
            setIsPlaying(false);
            return 1;
          }
          return next;
        });
      }

      if (activeTab === 'machines' && machineMode === 'ramp' && rampAnimating) {
        setCratePhase((prev) => {
          const next = prev + dt * 0.42;
          return next >= 1 ? 0 : next;
        });
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [activeTab, isPlaying, pathId, machineMode, rampAnimating]);

  // Tab 1 Kinematics & Energies
  const energyMetrics = useMemo(() => {
    const eTotal = mass * gVal * height;
    // Vertical height fraction remaining vs progress s in [0..1]
    // Under uniform acceleration down straight tracks, yDropped fraction = p^2
    // Under gentle concave-up curve, early drop is faster so initial drop is slightly steeper
    const dropFrac =
      pathId === 'gentle'
        ? 1 - Math.pow(1 - progress, 2)
        : progress * progress;

    const currentY = Math.max(0, height * (1 - dropFrac));
    const droppedH = height - currentY;
    const pe = mass * gVal * currentY;
    const dragFraction = withDrag ? 0.25 : 0;
    const thermal = mass * gVal * droppedH * dragFraction;
    const ke = Math.max(0, eTotal - pe - thermal);
    const speed = Math.sqrt((2 * ke) / mass);
    const bottomIdealV = Math.sqrt(2 * gVal * height);
    const bottomActualV = Math.sqrt(2 * gVal * height * (1 - dragFraction));

    return {
      eTotal,
      currentY,
      dropFrac,
      pe,
      ke,
      thermal,
      speed,
      bottomIdealV,
      bottomActualV,
    };
  }, [mass, height, pathId, progress, withDrag]);

  // SVG coordinate calculation for ball on track (viewBox 380 x 235)
  const ballPos = useMemo(() => {
    const topY = 36;
    const botY = 192;
    const scaleY = (botY - topY) * (height / 20);
    const yStart = botY - scaleY;

    if (pathId === 'vertical') {
      return {
        startX: 190,
        endX: 190,
        yStart,
        botY,
        bx: 190,
        by: yStart + energyMetrics.dropFrac * (botY - yStart),
        pathD: `M 190 ${yStart.toFixed(1)} L 190 ${botY}`,
      };
    }

    if (pathId === 'steep') {
      const startX = 95;
      const endX = 285;
      return {
        startX,
        endX,
        yStart,
        botY,
        bx: startX + progress * (endX - startX),
        by: yStart + progress * (botY - yStart),
        pathD: `M ${startX} ${yStart.toFixed(1)} L ${endX} ${botY}`,
      };
    }

    // Gentle curved slide: quadratic Bezier P0=(68, yStart), P1=(145, botY), P2=(322, botY)
    const x0 = 68, y0 = yStart;
    const x1 = 148, y1 = botY;
    const x2 = 322, y2 = botY;
    const u = 1 - progress;
    const bx = u * u * x0 + 2 * u * progress * x1 + progress * progress * x2;
    const by = u * u * y0 + 2 * u * progress * y1 + progress * progress * y2;
    return {
      startX: x0,
      endX: x2,
      yStart,
      botY,
      bx,
      by,
      pathD: `M ${x0} ${y0.toFixed(1)} Q ${x1} ${y1} ${x2} ${y2}`,
    };
  }, [height, pathId, progress, energyMetrics.dropFrac]);

  // Tab 2 Calculations
  const safeRampL = Math.max(rampH + 0.5, rampL);
  const loadWeightN = rampMass * gVal;
  const rampMA = safeRampL / rampH;
  const rampEffortN = loadWeightN / rampMA;
  const directWorkJ = loadWeightN * rampH;
  const rampWorkJ = rampEffortN * safeRampL;

  const leverMA = effortArmD1 / loadArmD2;
  const requiredEffortF1 = (loadF2 * loadArmD2) / effortArmD1;

  const handleEnergyPlay = () => {
    if (progress >= 0.999) {
      setProgress(0);
    }
    setIsPlaying((p) => !p);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 p-4 sm:p-5 shadow-xl space-y-4 not-prose">
      {/* Header & Main Tab Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-800/90 pb-3.5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/35">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
              Energy &amp; Simple Machines Studio
            </span>
            <span className="text-xs font-semibold text-slate-300" style={{ color: '#cbd5e1' }}>
              Live Conservation Bars, Ramp MA &amp; Lever Torque
            </span>
          </div>
          <p className="text-xs text-slate-400" style={{ color: '#94a3b8' }}>
            {activeTab === 'energy'
              ? 'Watch potential energy convert smoothly into kinetic energy — total E = K + U stays constant without drag!'
              : 'Explore how inclined planes & levers lower required effort without ever reducing total work done.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('energy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
              activeTab === 'energy'
                ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-xs'
                : 'bg-slate-900/90 text-slate-300 border-slate-700/80 hover:text-white'
            }`}
          >
            Conservation of Energy
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('machines')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
              activeTab === 'machines'
                ? 'bg-amber-500/20 text-amber-200 border-amber-400/60 shadow-xs'
                : 'bg-slate-900/90 text-slate-300 border-slate-700/80 hover:text-white'
            }`}
          >
            Simple Machines Studio
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: CONSERVATION OF ENERGY (DROP & SMOOTH RAMP LAB)
         ===================================================================== */}
      {activeTab === 'energy' ? (
        <div className="space-y-4">
          {/* Telemetry Bar */}
          <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-amber-300">
                PE <span className="font-bold text-amber-200" style={{ color: '#fde68a' }}>{energyMetrics.pe.toFixed(0)} J</span>
              </span>
              <span className="text-cyan-300">
                KE <span className="font-bold text-cyan-200" style={{ color: '#a5f3fc' }}>{energyMetrics.ke.toFixed(0)} J</span>
              </span>
              {withDrag && (
                <span className="text-rose-300">
                  Heat <span className="font-bold text-rose-200" style={{ color: '#fecdd3' }}>{energyMetrics.thermal.toFixed(0)} J</span>
                </span>
              )}
              <span className="text-emerald-300">
                Total E <span className="font-bold text-emerald-200" style={{ color: '#a7f3d0' }}>{energyMetrics.eTotal.toFixed(0)} J</span>
              </span>
              <span className="text-slate-300">
                Live Speed <span className="font-bold text-white" style={{ color: '#ffffff' }}>v = {energyMetrics.speed.toFixed(1)} m/s</span>
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/35 text-cyan-200 font-semibold">
              Bottom Speed: {energyMetrics.bottomActualV.toFixed(1)} m/s {withDrag ? '(with 25% drag)' : '(√2gh exact)'}
            </span>
          </div>

          {/* Track + Bar Chart Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Animated Drop / Ramp Arena (7 cols) */}
            <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#070c18] p-3">
              <div className="flex items-center justify-between mb-1 px-1">
                <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                  {TRACK_LABELS[pathId].label}
                </div>
                <span className="text-[11px] text-slate-400">
                  y = {energyMetrics.currentY.toFixed(1)} m / {height} m
                </span>
              </div>
              <svg viewBox="0 0 380 230" className="w-full h-auto block select-none" aria-label="Conservation of energy track">
                {/* Ground line */}
                <line x1="24" y1="192" x2="356" y2="192" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                <text x="352" y="208" textAnchor="end" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  Ground (U = 0 J)
                </text>

                {/* Launch height reference dashed line */}
                <line x1="28" y1={ballPos.yStart} x2="346" y2={ballPos.yStart} stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />
                <text x="32" y={ballPos.yStart - 6} fill="#fbbf24" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  Launch h = {height} m
                </text>

                {/* Track Guide Curve */}
                <path d={ballPos.pathD} fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
                <path d={ballPos.pathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />

                {/* Height drop indicator from current ball down to ground */}
                <line
                  x1={ballPos.bx}
                  y1={ballPos.by}
                  x2={ballPos.bx}
                  y2="192"
                  stroke="#fbbf24"
                  strokeWidth="1.3"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />

                {/* Moving Sphere */}
                <circle cx={ballPos.bx} cy={ballPos.by} r="14" fill="#38bdf8" opacity="0.22" />
                <circle cx={ballPos.bx} cy={ballPos.by} r="8.5" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
                <text
                  x={Math.min(315, ballPos.bx + 14)}
                  y={Math.max(24, ballPos.by - 10)}
                  fill="#a5f3fc"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  v={energyMetrics.speed.toFixed(1)} m/s
                </text>
              </svg>
            </div>

            {/* Real-Time 4-Column Energy Bar Chart (5 cols) */}
            <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#070c18] p-3">
              <div className="flex items-center justify-between mb-1 px-1">
                <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                  Live Energy Transformation Bars
                </div>
                <span className="text-[10.5px] font-mono text-emerald-300">PE + KE + Heat = Total</span>
              </div>
              <svg viewBox="0 0 330 230" className="w-full h-auto block select-none" aria-label="Energy conservation bar chart">
                <line x1="36" y1="30" x2="36" y2="188" stroke="#475569" strokeWidth="1.5" />
                <line x1="36" y1="188" x2="316" y2="188" stroke="#475569" strokeWidth="1.5" />
                {[0.25, 0.5, 0.75, 1].map((f) => {
                  const yLine = 188 - f * 144;
                  return (
                    <line
                      key={f}
                      x1="36"
                      y1={yLine}
                      x2="316"
                      y2={yLine}
                      stroke="#1e293b"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  );
                })}

                {[
                  { label: 'PE', val: energyMetrics.pe, color: '#f59e0b', textCol: '#fde68a', x: 56 },
                  { label: 'KE', val: energyMetrics.ke, color: '#38bdf8', textCol: '#a5f3fc', x: 122 },
                  { label: 'Heat', val: energyMetrics.thermal, color: '#fb7185', textCol: '#fecdd3', x: 188 },
                  { label: 'Total', val: energyMetrics.eTotal, color: '#10b981', textCol: '#a7f3d0', x: 254 },
                ].map((bar) => {
                  const frac = energyMetrics.eTotal > 0 ? bar.val / energyMetrics.eTotal : 0;
                  const hPx = Math.max(2, frac * 144);
                  const yTop = 188 - hPx;
                  return (
                    <g key={bar.label}>
                      <rect x={bar.x} y={yTop} width="38" height={hPx} rx="5" fill={bar.color} opacity="0.9" />
                      <text
                        x={bar.x + 19}
                        y={Math.max(18, yTop - 6)}
                        textAnchor="middle"
                        fill={bar.textCol}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {bar.val.toFixed(0)}J
                      </text>
                      <text x={bar.x + 19} y="206" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
                        {bar.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Controls Row */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleEnergyPlay}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
                >
                  {isPlaying ? '⏸ Pause' : '▶ Play Drop'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setProgress(0);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                >
                  ↺ Reset Top
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['vertical', 'steep', 'gentle'] as EnergyPathId[]).map((pid) => (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => setPathId(pid)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      pathId === pid
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60'
                        : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {TRACK_LABELS[pid].label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setWithDrag((d) => !d)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                    withDrag
                      ? 'bg-rose-500/20 text-rose-200 border-rose-400/60'
                      : 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40'
                  }`}
                >
                  {withDrag ? 'Drag: ON (25% Heat)' : 'Drag: Ideal 0%'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Launch Height h</span>
                  <span className="font-mono font-bold text-amber-300">{height} m</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  aria-label="Launch Height"
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Object Mass m</span>
                  <span className="font-mono font-bold text-emerald-300">{mass} kg</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={mass}
                  onChange={(e) => setMass(Number(e.target.value))}
                  aria-label="Object Mass"
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Slide Progress</span>
                  <span className="font-mono font-bold text-cyan-300">{Math.round(progress * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  value={progress}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setProgress(Number(e.target.value));
                  }}
                  aria-label="Slide Progress"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ===================================================================
           TAB 2: SIMPLE MACHINES STUDIO (INCLINED PLANE & LEVER)
           =================================================================== */
        <div className="space-y-4">
          {/* Sub-mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMachineMode('ramp')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  machineMode === 'ramp'
                    ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                Inclined Plane (Ramp)
              </button>
              <button
                type="button"
                onClick={() => setMachineMode('lever')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  machineMode === 'lever'
                    ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/60'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                Lever (Seesaw Balance)
              </button>
            </div>

            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-amber-500/15 border border-amber-500/35 text-amber-200">
              {machineMode === 'ramp'
                ? `MA = L/h = ${rampMA.toFixed(2)} • Effort F' = ${rampEffortN.toFixed(1)} N`
                : `MA = d₁/d₂ = ${leverMA.toFixed(2)} • Required F₁ = ${requiredEffortF1.toFixed(1)} N`}
            </span>
          </div>

          {machineMode === 'ramp' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Animated Ramp SVG (7 cols) */}
              <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#070c18] p-3">
                <div className="flex items-center justify-between mb-1 px-1">
                  <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                    Frictionless Ramp Effort &amp; Work Proof
                  </div>
                  <button
                    type="button"
                    onClick={() => setRampAnimating((a) => !a)}
                    className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 cursor-pointer"
                  >
                    {rampAnimating ? '⏸ Pause Pull' : '▶ Animate Crate Pull'}
                  </button>
                </div>
                {(() => {
                  const baseRightX = 330;
                  const baseY = 185;
                  const visH = 38 + (rampH / 4.0) * 92; // 38..130 px
                  const visBaseW = Math.min(270, Math.max(95, (safeRampL / 12.0) * 265));
                  const leftX = baseRightX - visBaseW;
                  const topY = baseY - visH;
                  const angleDeg = (-Math.atan2(visH, visBaseW) * 180) / Math.PI;
                  const cx = leftX + cratePhase * (baseRightX - leftX);
                  const cy = baseY - cratePhase * visH;
                  return (
                    <svg viewBox="0 0 380 215" className="w-full h-auto block select-none" aria-label="Inclined plane simulation">
                      <defs>
                        <marker id={`${uid}-ramp-e`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34d399" />
                        </marker>
                      </defs>
                      <polygon
                        points={`${leftX},${baseY} ${baseRightX},${baseY} ${baseRightX},${topY}`}
                        fill="#1e293b"
                        stroke="#fbbf24"
                        strokeWidth="2"
                      />
                      <text x={baseRightX + 8} y={(baseY + topY) / 2 + 4} fill="#fde68a" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        h={rampH.toFixed(1)}m
                      </text>
                      <text x="24" y="36" fill="#67e8f9" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        Ramp Length L = {safeRampL.toFixed(1)} m
                      </text>

                      <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`}>
                        <rect x="-18" y="-26" width="36" height="26" rx="5" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
                        <text x="0" y="-9" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="800">
                          {rampMass}kg
                        </text>
                        <line x1="18" y1="-13" x2="62" y2="-13" stroke="#34d399" strokeWidth="2.8" markerEnd={`url(#${uid}-ramp-e)`} />
                        <text x="42" y="-20" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">
                          F&apos;={rampEffortN.toFixed(0)}N
                        </text>
                      </g>
                    </svg>
                  );
                })()}
              </div>

              {/* Ramp Controls & Work Proof Card (5 cols) */}
              <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-300">Load Mass m (mg = {loadWeightN} N)</span>
                    <span className="font-mono font-bold text-cyan-300">{rampMass} kg</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="120"
                    step="5"
                    value={rampMass}
                    onChange={(e) => setRampMass(Number(e.target.value))}
                    aria-label="Ramp Load Mass"
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-300">Vertical Height h</span>
                    <span className="font-mono font-bold text-amber-300">{rampH.toFixed(1)} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="4.0"
                    step="0.5"
                    value={rampH}
                    onChange={(e) => {
                      const nextH = Number(e.target.value);
                      setRampH(nextH);
                      if (rampL < nextH + 0.5) setRampL(nextH + 0.5);
                    }}
                    aria-label="Ramp Vertical Height"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-300">Ramp Length L (&gt; h)</span>
                    <span className="font-mono font-bold text-emerald-300">{safeRampL.toFixed(1)} m</span>
                  </div>
                  <input
                    type="range"
                    min={rampH + 0.5}
                    max="12.0"
                    step="0.5"
                    value={safeRampL}
                    onChange={(e) => setRampL(Number(e.target.value))}
                    aria-label="Ramp Length"
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                </div>

                {/* Highlighted Work Conservation Proof */}
                <div className="rounded-lg border border-emerald-500/35 bg-emerald-950/35 p-2.5 text-xs space-y-1 font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span>Direct Lift (mgh):</span>
                    <span className="font-bold text-white" style={{ color: '#ffffff' }}>{directWorkJ.toFixed(0)} J</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Ramp Work (F&apos; × L):</span>
                    <span className="font-bold text-emerald-300">{rampWorkJ.toFixed(0)} J</span>
                  </div>
                  <div className="text-[11px] text-emerald-200 pt-1 border-t border-emerald-500/25 font-sans font-semibold">
                    Work stays identical ({directWorkJ.toFixed(0)} J) — only effort shrinks {rampMA.toFixed(1)}×!
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* LEVER SUB-MODE */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Lever Balance SVG (7 cols) */}
              <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#070c18] p-3">
                <div className="flex items-center justify-between mb-1 px-1">
                  <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                    Torque-Balanced Lever (F₁ · d₁ = F₂ · d₂)
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 border border-emerald-500/40 text-emerald-200">
                    BALANCED ✓
                  </span>
                </div>
                {(() => {
                  const totalArm = loadArmD2 + effortArmD1;
                  const barStartX = 48;
                  const barEndX = 332;
                  const fulcrumX = barStartX + (loadArmD2 / totalArm) * (barEndX - barStartX);
                  return (
                    <svg viewBox="0 0 380 205" className="w-full h-auto block select-none" aria-label="Balanced lever diagram">
                      <defs>
                        <marker id={`${uid}-lev-e`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#22d3ee" />
                        </marker>
                      </defs>

                      {/* Ground Line */}
                      <line x1="24" y1="168" x2="356" y2="168" stroke="#334155" strokeWidth="2.5" />

                      {/* Fulcrum Triangle */}
                      <polygon points={`${fulcrumX - 15},168 ${fulcrumX},126 ${fulcrumX + 15},168`} fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
                      <text x={fulcrumX} y="185" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
                        Fulcrum
                      </text>

                      {/* Rigid Beam */}
                      <line x1={barStartX} y1="124" x2={barEndX} y2="124" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />

                      {/* Load Box F2 on Left */}
                      <rect x={barStartX - 16} y="82" width="38" height="38" rx="6" fill="#3b0724" stroke="#fb7185" strokeWidth="2" />
                      <text x={barStartX + 3} y="104" textAnchor="middle" fill="#fecdd3" fontSize="10.5" fontWeight="800">
                        {loadF2}N
                      </text>

                      {/* Effort Arrow F1 on Right */}
                      <line x1={barEndX} y1="62" x2={barEndX} y2="116" stroke="#22d3ee" strokeWidth="3.2" markerEnd={`url(#${uid}-lev-e)`} />
                      <text x={barEndX - 6} y="52" textAnchor="end" fill="#67e8f9" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                        Effort F₁={requiredEffortF1.toFixed(1)}N
                      </text>

                      {/* Arm brackets */}
                      <text x={(barStartX + fulcrumX) / 2} y="142" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        d₂={loadArmD2.toFixed(1)}m
                      </text>
                      <text x={(fulcrumX + barEndX) / 2} y="142" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                        d₁={effortArmD1.toFixed(1)}m
                      </text>
                    </svg>
                  );
                })()}
              </div>

              {/* Lever Sliders (5 cols) */}
              <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-300">Load Force F₂</span>
                    <span className="font-mono font-bold text-rose-300">{loadF2} N</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="25"
                    value={loadF2}
                    onChange={(e) => setLoadF2(Number(e.target.value))}
                    aria-label="Load Force"
                    className="w-full accent-rose-400 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-300">Load Arm d₂</span>
                    <span className="font-mono font-bold text-amber-300">{loadArmD2.toFixed(1)} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3.0"
                    step="0.5"
                    value={loadArmD2}
                    onChange={(e) => setLoadArmD2(Number(e.target.value))}
                    aria-label="Load Arm"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-300">Effort Arm d₁</span>
                    <span className="font-mono font-bold text-cyan-300">{effortArmD1.toFixed(1)} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="4.0"
                    step="0.5"
                    value={effortArmD1}
                    onChange={(e) => setEffortArmD1(Number(e.target.value))}
                    aria-label="Effort Arm"
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="rounded-lg border border-indigo-500/35 bg-indigo-950/35 p-2.5 text-xs space-y-1 font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span>Balancing Effort F₁:</span>
                    <span className="font-bold text-cyan-300">{requiredEffortF1.toFixed(1)} N</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Mechanical Advantage:</span>
                    <span className="font-bold text-indigo-300">{leverMA.toFixed(2)}×</span>
                  </div>
                  <div className="text-[11px] text-indigo-200 pt-1 border-t border-indigo-500/25 font-sans font-semibold">
                    F₁·d₁ = F₂·d₂ = {(loadF2 * loadArmD2).toFixed(0)} N·m balanced torque!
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
