import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

type ForcePresetId = 'balanced' | 'ice1st' | 'secondLaw' | 'thirdLaw';
type SurfaceId = 'ice' | 'tile' | 'wood' | 'asphalt';

interface SurfaceSpec {
  id: SurfaceId;
  label: string;
  mu: number;
  stripeColor: string;
  desc: string;
}

const SURFACES: SurfaceSpec[] = [
  { id: 'ice', label: 'Ice (0 N)', mu: 0, stripeColor: '#38bdf8', desc: 'Zero friction' },
  { id: 'tile', label: 'Smooth Tile', mu: 0.2, stripeColor: '#22d3ee', desc: 'μ = 0.20' },
  { id: 'wood', label: 'Wood', mu: 0.48, stripeColor: '#f59e0b', desc: 'μ = 0.48' },
  { id: 'asphalt', label: 'Rough Asphalt', mu: 0.75, stripeColor: '#fb7185', desc: 'μ = 0.75' },
];

interface ForcePreset {
  id: ForcePresetId;
  label: string;
  caption: string;
}

const PRESETS: ForcePreset[] = [
  {
    id: 'balanced',
    label: 'Balanced Forces (Rest)',
    caption: 'Applied force (20 N) is matched by static friction on Wood → F_net = 0, a = 0.',
  },
  {
    id: 'ice1st',
    label: 'Frictionless Ice (1st Law)',
    caption: 'Zero net force (F_app = 0, f = 0) lets the gliding block keep constant velocity.',
  },
  {
    id: 'secondLaw',
    label: '2nd Law Push (F = ma)',
    caption: 'Adjust F_app, mass m & surface friction to watch live FBD vectors and a–F slope.',
  },
  {
    id: 'thirdLaw',
    label: '3rd Law Push-Off (2 Masses)',
    caption: 'Equal & opposite forces (F₁₂ = −F₂₁) give unequal accelerations a₁/a₂ = m₂/m₁!',
  },
];

export const Class9ForceSim: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [presetId, setPresetId] = useState<ForcePresetId>('secondLaw');
  const [fApp, setFApp] = useState<number>(48);
  const [mass, setMass] = useState<number>(6);
  const [mass2, setMass2] = useState<number>(12);
  const [surface, setSurface] = useState<SurfaceId>('tile');

  // Dynamic simulation state (for Play/Pause animation)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simTime, setSimTime] = useState<number>(0);
  const [velocity, setVelocity] = useState<number>(0);
  const [position, setPosition] = useState<number>(0);

  // Dual-cart 3rd-law state
  const [pushTime, setPushTime] = useState<number>(0);
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);

  const surfaceSpec = SURFACES.find((s) => s.id === surface) || SURFACES[1];
  const gVal = 10; // Clean 10 m/s^2 for crystal-clear Class IX mental checks (weight N = 10*m)
  const weightN = mass * gVal;
  const maxFrictionN = Number((surfaceSpec.mu * weightN).toFixed(1));

  // Single-body live forces & acceleration
  const physics = useMemo(() => {
    if (presetId === 'thirdLaw') {
      const fPush = Math.max(10, fApp);
      const a1 = fPush / mass;
      const a2 = fPush / mass2;
      // Push phase lasts first 0.8s, then coast steadily up to 4.0s
      const tPushDone = Math.min(pushTime, 0.8);
      const tCoast = Math.max(0, pushTime - 0.8);
      const v1 = a1 * tPushDone;
      const v2 = a2 * tPushDone;
      const d1 = 0.5 * a1 * tPushDone * tPushDone + v1 * tCoast;
      const d2 = 0.5 * a2 * tPushDone * tPushDone + v2 * tCoast;
      return {
        fActualFriction: 0,
        fNet: 0,
        acc: a1,
        a1,
        a2,
        v1,
        v2,
        d1,
        d2,
        p1: mass * v1,
        p2: mass2 * v2,
        fPush,
        isMoving: pushTime > 0.02,
      };
    }

    const moving = Math.abs(velocity) > 0.04;
    let fActual = 0;
    if (!moving && fApp <= maxFrictionN) {
      // Static friction balances applied push cleanly up to maxFrictionN
      fActual = fApp;
    } else if (!moving && fApp > maxFrictionN) {
      fActual = maxFrictionN;
    } else if (velocity >= 0) {
      fActual = maxFrictionN;
    } else {
      fActual = -maxFrictionN;
    }

    const fNet = Number((fApp - fActual).toFixed(2));
    const acc = fNet / mass;
    return {
      fActualFriction: fActual,
      fNet,
      acc,
      a1: acc,
      a2: 0,
      v1: velocity,
      v2: 0,
      d1: position,
      d2: 0,
      p1: mass * velocity,
      p2: 0,
      fPush: fApp,
      isMoving: moving,
    };
  }, [presetId, fApp, mass, mass2, maxFrictionN, velocity, position, pushTime]);

  const applyPreset = (id: ForcePresetId) => {
    setPresetId(id);
    setSimTime(0);
    setPushTime(0);
    if (id === 'balanced') {
      setFApp(20);
      setMass(5);
      setSurface('wood'); // maxFriction = 0.48 * 50 = 24 N >= 20 N
      setVelocity(0);
      setPosition(0);
      setIsPlaying(true);
    } else if (id === 'ice1st') {
      setFApp(0);
      setMass(4);
      setSurface('ice');
      setVelocity(8.0);
      setPosition(0);
      setIsPlaying(true);
    } else if (id === 'secondLaw') {
      setFApp(48);
      setMass(6);
      setSurface('tile');
      setVelocity(0);
      setPosition(0);
      setIsPlaying(true);
    } else if (id === 'thirdLaw') {
      setFApp(36);
      setMass(4);
      setMass2(12);
      setSurface('ice');
      setVelocity(0);
      setPosition(0);
      setPushTime(0);
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    applyPreset(presetId);
  };

  // Smooth RAF integration loop
  useEffect(() => {
    if (!isPlaying) return;
    lastTsRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTsRef.current) / 1000));
      lastTsRef.current = now;

      if (presetId === 'thirdLaw') {
        setPushTime((prev) => (prev + dt > 4.2 ? 0 : prev + dt));
        setSimTime((prev) => prev + dt);
      } else {
        setSimTime((prev) => prev + dt);
        setVelocity((vPrev) => {
          const movingNow = Math.abs(vPrev) > 0.04;
          let fActual = 0;
          if (!movingNow && fApp <= maxFrictionN) {
            return 0;
          }
          if (vPrev >= 0) {
            fActual = maxFrictionN;
          } else {
            fActual = -maxFrictionN;
          }
          const aCur = (fApp - fActual) / mass;
          let vNext = vPrev + aCur * dt;
          // Stop cleanly at rest if friction brings object to zero when push <= fMax
          if (vPrev > 0 && vNext <= 0 && fApp <= maxFrictionN) {
            vNext = 0;
          }
          // Cap visual speed smoothly at 45 m/s so sliders remain readable forever
          vNext = Math.min(45, Math.max(-25, vNext));
          setPosition((pPrev) => pPrev + vNext * dt);
          return vNext;
        });
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying, presetId, fApp, mass, maxFrictionN]);

  // Visual track geometry
  const blockTrackX = presetId === 'thirdLaw' ? 0 : 120 + (((position % 48) + 48) % 48) * 9.5;
  const roadScrollOffset = presetId === 'thirdLaw' ? 0 : (((position * 14) % 40) + 40) % 40;

  // Dual-cart positions from center x=360
  const cartScale = 12;
  const cart1Offset = Math.min(255, physics.d1 * cartScale);
  const cart2Offset = Math.min(255, physics.d2 * cartScale);

  // Force arrow pixel lengths (max 110 px)
  const scaleForcePx = (val: number) => Math.max(0, Math.min(108, (Math.abs(val) / 100) * 108));
  const fAppPx = scaleForcePx(fApp);
  const fFrictPx = scaleForcePx(physics.fActualFriction);
  const verticalForcePx = Math.min(48, Math.max(24, (mass / 20) * 48));

  // Mini a vs F_net SVG plot geometry (360 x 195)
  const px0 = 54;
  const px1 = 332;
  const pyTop = 26;
  const pyBot = 160;
  const maxPlotF = 100;
  const maxPlotA = 20;
  const mapPlotF = (fVal: number) => px0 + (Math.max(0, Math.min(maxPlotF, fVal)) / maxPlotF) * (px1 - px0);
  const mapPlotA = (aVal: number) => pyBot - (Math.max(0, Math.min(maxPlotA, aVal)) / maxPlotA) * (pyBot - pyTop);

  // Endpoint of line a = F / m inside [0..100 N, 0..20 m/s^2]
  const lineEndF = Math.min(maxPlotF, maxPlotA * mass);
  const lineEndA = lineEndF / mass;
  const dotF = Math.max(0, Math.min(maxPlotF, physics.fNet));
  const dotA = Math.max(0, Math.min(maxPlotA, physics.acc));

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 p-4 sm:p-5 shadow-xl space-y-4 not-prose">
      {/* Top Header & Quick Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-800/90 pb-3.5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-rose-500/15 text-rose-300 border border-rose-500/35">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" aria-hidden="true" />
              Force &amp; Newton&apos;s Laws Lab
            </span>
            <span className="text-xs font-semibold text-slate-300" style={{ color: '#cbd5e1' }}>
              Live FBD Vectors, Friction &amp; Dual-Mass Recoil
            </span>
          </div>
          <p className="text-xs text-slate-400" style={{ color: '#94a3b8' }}>
            {PRESETS.find((p) => p.id === presetId)?.caption}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                presetId === p.id
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-xs'
                  : 'bg-slate-900/90 text-slate-300 border-slate-700/80 hover:border-slate-500 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Telemetry Bar */}
      <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3">
        {presetId === 'thirdLaw' ? (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-2 px-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-slate-300">
                Push Force <span className="font-bold text-white" style={{ color: '#ffffff' }}>|F₁₂| = |F₂₁| = {physics.fPush} N</span>
              </span>
              <span className="text-cyan-300">
                Cart A ({mass} kg): <span className="font-bold text-cyan-200" style={{ color: '#a5f3fc' }}>a₁ = {physics.a1.toFixed(2)} m/s²</span>
              </span>
              <span className="text-rose-300">
                Cart B ({mass2} kg): <span className="font-bold text-rose-200" style={{ color: '#fecdd3' }}>a₂ = {physics.a2.toFixed(2)} m/s²</span>
              </span>
              <span className="text-emerald-300">
                Momenta: <span className="font-bold text-emerald-200" style={{ color: '#a7f3d0' }}>|p₁| = |p₂| = {physics.p1.toFixed(1)} kg·m/s</span>
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/40 text-indigo-200 font-semibold">
              Ratio a₁/a₂ = {(mass2 / mass).toFixed(2)}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-2 px-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-cyan-300">
                F_app <span className="font-bold text-cyan-200" style={{ color: '#a5f3fc' }}>{fApp} N</span>
              </span>
              <span className="text-rose-300">
                Friction f <span className="font-bold text-rose-200" style={{ color: '#fecdd3' }}>{physics.fActualFriction.toFixed(1)} N</span>
              </span>
              <span className="text-amber-300">
                F_net <span className="font-bold text-amber-200" style={{ color: '#fde68a' }}>{physics.fNet.toFixed(1)} N</span>
              </span>
              <span className="text-emerald-300">
                Accel a <span className="font-bold text-emerald-200" style={{ color: '#a7f3d0' }}>{physics.acc.toFixed(2)} m/s²</span>
              </span>
              <span className="text-slate-300">
                Velocity <span className="font-bold text-white" style={{ color: '#ffffff' }}>v = {velocity.toFixed(1)} m/s</span>
              </span>
              <span className="text-indigo-300">
                Momentum <span className="font-bold text-indigo-200" style={{ color: '#c7d2fe' }}>p = {physics.p1.toFixed(1)} kg·m/s</span>
              </span>
            </div>
            <span
              className={`px-2 py-0.5 rounded border font-semibold ${
                Math.abs(physics.fNet) < 0.05
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-200'
              }`}
            >
              {Math.abs(physics.fNet) < 0.05
                ? Math.abs(velocity) < 0.05
                  ? 'Balanced • At Rest'
                  : 'F_net = 0 • Constant Speed (1st Law)'
                : 'Unbalanced • Accelerating (2nd Law)'}
            </span>
          </div>
        )}

        {/* Force Track & FBD SVG Arena */}
        <svg viewBox="0 0 720 170" className="w-full h-auto block select-none" aria-label="Force and Friction Track">
          <defs>
            <marker id={`${uid}-cy`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#22d3ee" />
            </marker>
            <marker id={`${uid}-ro`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fb7185" />
            </marker>
            <marker id={`${uid}-in`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#818cf8" />
            </marker>
            <marker id={`${uid}-am`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fbbf24" />
            </marker>
          </defs>

          {/* Ground Surface Track */}
          <line x1="24" y1="132" x2="696" y2="132" stroke={surfaceSpec.stripeColor} strokeWidth="3" opacity="0.85" />
          {Array.from({ length: 18 }).map((_, idx) => {
            const xTick = 28 + idx * 40 - roadScrollOffset;
            if (xTick < 24 || xTick > 692) return null;
            return (
              <line
                key={idx}
                x1={xTick}
                y1="132"
                x2={xTick - 10}
                y2="144"
                stroke={surfaceSpec.stripeColor}
                strokeWidth="1.4"
                opacity="0.45"
              />
            );
          })}

          {presetId === 'thirdLaw' ? (
            <g>
              {/* Central Reference Vertical Marker */}
              <line x1="360" y1="24" x2="360" y2="136" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="360" y="16" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
                Push-Off Origin ({pushTime < 0.8 ? 'Applying Equal Impulse' : 'Coasting Free'})
              </text>

              {/* Left Cart A (mass) */}
              <g transform={`translate(${(316 - cart1Offset).toFixed(1)}, 86)`}>
                <rect x="-34" y="-12" width="68" height="46" rx="8" fill="#083344" stroke="#22d3ee" strokeWidth="2" />
                <text x="0" y="9" textAnchor="middle" fill="#a5f3fc" fontSize="11" fontWeight="700">
                  A: {mass} kg
                </text>
                <text x="0" y="24" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  v={physics.v1.toFixed(1)}
                </text>
                <circle cx="-18" cy="40" r="5.5" fill="#94a3b8" />
                <circle cx="18" cy="40" r="5.5" fill="#94a3b8" />

                {/* Reaction Force F21 acting LEFT on Cart A during push phase */}
                {pushTime < 0.8 && (
                  <g>
                    <line x1="-34" y1="10" x2={-34 - Math.max(36, scaleForcePx(physics.fPush) * 0.85)} y2="10" stroke="#22d3ee" strokeWidth="2.8" markerEnd={`url(#${uid}-cy)`} />
                    <text x={-56} y="-4" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">
                      F₂₁={physics.fPush}N
                    </text>
                  </g>
                )}
              </g>

              {/* Right Cart B (mass2) */}
              <g transform={`translate(${(404 + cart2Offset).toFixed(1)}, 86)`}>
                <rect x="-40" y="-18" width="80" height="52" rx="8" fill="#3b0724" stroke="#fb7185" strokeWidth="2" />
                <text x="0" y="6" textAnchor="middle" fill="#fecdd3" fontSize="11" fontWeight="700">
                  B: {mass2} kg
                </text>
                <text x="0" y="22" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  v={physics.v2.toFixed(1)}
                </text>
                <circle cx="-22" cy="40" r="5.5" fill="#94a3b8" />
                <circle cx="22" cy="40" r="5.5" fill="#94a3b8" />

                {/* Action Force F12 acting RIGHT on Cart B during push phase */}
                {pushTime < 0.8 && (
                  <g>
                    <line x1="40" y1="10" x2={40 + Math.max(36, scaleForcePx(physics.fPush) * 0.85)} y2="10" stroke="#fb7185" strokeWidth="2.8" markerEnd={`url(#${uid}-ro)`} />
                    <text x={64} y="-4" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
                      F₁₂={physics.fPush}N
                    </text>
                  </g>
                )}
              </g>
            </g>
          ) : (
            <g transform={`translate(${blockTrackX.toFixed(1)}, 92)`}>
              {/* Moving Block */}
              <rect x="-42" y="-26" width="84" height="62" rx="9" fill="#0f2942" stroke="#38bdf8" strokeWidth="2.2" />
              <circle cx="0" cy="5" r="3.5" fill="#f8fafc" />
              <text x="0" y="-6" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="800">
                {mass} kg
              </text>

              {/* Normal Force N (Up) */}
              <line
                x1="0"
                y1="-26"
                x2="0"
                y2={-26 - verticalForcePx}
                stroke="#818cf8"
                strokeWidth="2.4"
                markerEnd={`url(#${uid}-in)`}
              />
              <text x="8" y={-32 - verticalForcePx * 0.5} fill="#a5b4fc" fontSize="10" fontWeight="700">
                N={weightN}N
              </text>

              {/* Weight W = mg (Down into track label zone) */}
              <line
                x1="0"
                y1="10"
                x2="0"
                y2={36 + verticalForcePx * 0.65}
                stroke="#fb7185"
                strokeWidth="2.2"
                markerEnd={`url(#${uid}-ro)`}
              />
              <text x="8" y={54 + verticalForcePx * 0.5} fill="#fda4af" fontSize="10" fontWeight="700">
                mg={weightN}N
              </text>

              {/* Applied Push F_app (Right, Cyan) */}
              {fAppPx >= 4 && (
                <g>
                  <line x1="42" y1="5" x2={42 + fAppPx} y2="5" stroke="#22d3ee" strokeWidth="3" markerEnd={`url(#${uid}-cy)`} />
                  <text x={48 + fAppPx * 0.5} y="-4" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">
                    F={fApp}N
                  </text>
                </g>
              )}

              {/* Friction Force f (Left, Rose/Amber) */}
              {fFrictPx >= 4 && (
                <g>
                  <line x1="-42" y1="26" x2={-42 - fFrictPx} y2="26" stroke="#fbbf24" strokeWidth="2.8" markerEnd={`url(#${uid}-am)`} />
                  <text x={-48 - fFrictPx * 0.5} y="16" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700">
                    f={Math.abs(physics.fActualFriction).toFixed(0)}N
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      {/* Controls + Live Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Controls Column (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 space-y-3.5">
          {/* Play / Reset + Surface Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
              >
                {isPlaying ? '⏸ Pause' : '▶ Play'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              >
                ↺ Reset
              </button>
              <span className="text-[11px] font-mono text-slate-400 ml-1">t = {simTime.toFixed(1)}s</span>
            </div>

            {presetId !== 'thirdLaw' && (
              <div className="flex flex-wrap items-center gap-1">
                {SURFACES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSurface(s.id)}
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      surface === s.id
                        ? 'bg-amber-500/20 text-amber-200 border-amber-400/60'
                        : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">
                  {presetId === 'thirdLaw' ? 'Mutual Push Force |F|' : 'Applied Force F_app'}
                </span>
                <span className="font-mono font-bold text-cyan-300">{presetId === 'thirdLaw' ? physics.fPush : fApp} N</span>
              </div>
              <input
                type="range"
                min={presetId === 'thirdLaw' ? 10 : 0}
                max="100"
                step="2"
                value={presetId === 'thirdLaw' ? physics.fPush : fApp}
                onChange={(e) => setFApp(Number(e.target.value))}
                aria-label="Applied Force"
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">
                  {presetId === 'thirdLaw' ? 'Cart A Mass m₁' : 'Block Mass m'}
                </span>
                <span className="font-mono font-bold text-emerald-300">{mass} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={mass}
                onChange={(e) => setMass(Number(e.target.value))}
                aria-label="Block Mass"
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            {presetId === 'thirdLaw' && (
              <div className="sm:col-span-2">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Cart B Mass m₂</span>
                  <span className="font-mono font-bold text-rose-300">{mass2} kg</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={mass2}
                  onChange={(e) => setMass2(Number(e.target.value))}
                  aria-label="Cart B Mass"
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>
            )}
          </div>

          {presetId !== 'thirdLaw' && (
            <div className="text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
              <span>
                Surface: <span className="text-slate-200 font-semibold">{surfaceSpec.label}</span> ({surfaceSpec.desc}) • Max Friction <span className="text-amber-300 font-mono font-semibold">{maxFrictionN} N</span>
              </span>
              <span>
                Normal Reaction <span className="text-indigo-300 font-mono font-semibold">N = {weightN} N</span>
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Live a vs F_net SVG Plot (or 3rd Law Comparison Bars) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#070c18] p-3">
          {presetId === 'thirdLaw' ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                  3rd Law Force vs. Recoil Comparison
                </div>
                <span className="text-[10.5px] font-mono text-indigo-300">a ∝ 1/m</span>
              </div>
              <svg viewBox="0 0 360 175" className="w-full h-auto block select-none" aria-label="Third law acceleration comparison">
                <text x="16" y="28" fill="#cbd5e1" fontSize="11" fontWeight="700">1. Mutual Forces (Always Equal)</text>
                <rect x="16" y="38" width="210" height="14" rx="4" fill="#22d3ee" opacity="0.85" />
                <text x="234" y="49" fill="#a5f3fc" fontSize="10.5" fontFamily="JetBrains Mono, monospace">|F₂₁| = {physics.fPush} N</text>
                <rect x="16" y="57" width="210" height="14" rx="4" fill="#fb7185" opacity="0.85" />
                <text x="234" y="68" fill="#fecdd3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">|F₁₂| = {physics.fPush} N</text>

                <text x="16" y="100" fill="#cbd5e1" fontSize="11" fontWeight="700">2. Recoil Accelerations (Differ When m₁ ≠ m₂)</text>
                {(() => {
                  const maxA = Math.max(physics.a1, physics.a2, 1);
                  const w1 = Math.max(18, (physics.a1 / maxA) * 200);
                  const w2 = Math.max(18, (physics.a2 / maxA) * 200);
                  return (
                    <g>
                      <rect x="16" y="110" width={w1} height="15" rx="4" fill="#34d399" />
                      <text x={24 + w1} y="121" fill="#a7f3d0" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                        a₁ = {physics.a1.toFixed(2)} m/s²
                      </text>
                      <rect x="16" y="132" width={w2} height="15" rx="4" fill="#fbbf24" />
                      <text x={24 + w2} y="143" fill="#fde68a" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                        a₂ = {physics.a2.toFixed(2)} m/s²
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                  Live Acceleration vs. Net Force (a = F_net / m)
                </div>
                <span className="px-2 py-0.5 rounded text-[10.5px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Slope = 1/{mass} kg⁻¹
                </span>
              </div>
              <svg viewBox="0 0 360 190" className="w-full h-auto block select-none" aria-label="Acceleration versus Net Force graph">
                <defs>
                  <marker id={`${uid}-af-ax`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
                  </marker>
                </defs>
                {[0.25, 0.5, 0.75, 1].map((f) => (
                  <g key={f}>
                    <line x1={px0 + f * (px1 - px0)} y1={pyTop} x2={px0 + f * (px1 - px0)} y2={pyBot} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1={px0} y1={pyTop + f * (pyBot - pyTop)} x2={px1} y2={pyTop + f * (pyBot - pyTop)} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                  </g>
                ))}
                <line x1={px0} y1={pyBot} x2={px1 + 8} y2={pyBot} stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-af-ax)`} />
                <line x1={px0} y1={pyBot} x2={px0} y2={pyTop - 10} stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-af-ax)`} />
                <text x={px1} y={pyBot + 15} textAnchor="end" fill="#94a3b8" fontSize="10" fontWeight="700">F_net (N) [100]</text>
                <text x={px0 + 6} y={pyTop - 2} fill="#94a3b8" fontSize="10" fontWeight="700">a (m/s²) [20]</text>
                <text x={px0 - 6} y={pyBot + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0</text>

                {/* Characteristic line a = F_net / m */}
                <line
                  x1={mapPlotF(0)}
                  y1={mapPlotA(0)}
                  x2={mapPlotF(lineEndF)}
                  y2={mapPlotA(lineEndA)}
                  stroke="#38bdf8"
                  strokeWidth="2.4"
                />

                {/* Active operating point */}
                <line x1={mapPlotF(dotF)} y1={pyBot} x2={mapPlotF(dotF)} y2={mapPlotA(dotA)} stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                <circle cx={mapPlotF(dotF)} cy={mapPlotA(dotA)} r="8" fill="#fbbf24" opacity="0.25" />
                <circle cx={mapPlotF(dotF)} cy={mapPlotA(dotA)} r="4.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
                <text
                  x={Math.min(265, mapPlotF(dotF) + 10)}
                  y={Math.max(42, mapPlotA(dotA) - 8)}
                  fill="#fde68a"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ({physics.fNet.toFixed(0)}N, {physics.acc.toFixed(1)})
                </text>
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
