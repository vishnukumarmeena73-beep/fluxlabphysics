import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

type MotionPresetId = 'uniform' | 'accelerate' | 'braking' | 'freefall';

interface MotionPreset {
  id: MotionPresetId;
  label: string;
  u: number;
  a: number;
  tMax: number;
  clampStop: boolean;
  caption: string;
}

const PRESETS: MotionPreset[] = [
  {
    id: 'uniform',
    label: 'Uniform Motion (a = 0)',
    u: 12,
    a: 0,
    tMax: 6,
    clampStop: false,
    caption: 'Constant velocity: straight-line x–t slope & flat v–t area rectangle',
  },
  {
    id: 'accelerate',
    label: 'Accelerating Car',
    u: 4,
    a: 3,
    tMax: 6,
    clampStop: false,
    caption: 'Uniform positive acceleration: parabolic x–t curve & rising v–t trapezium',
  },
  {
    id: 'braking',
    label: 'Emergency Braking (a < 0)',
    u: 20,
    a: -4,
    tMax: 6,
    clampStop: true,
    caption: 'Retardation until rest (v = 0 at t = 5.0 s): triangle v–t stopping distance',
  },
  {
    id: 'freefall',
    label: 'Free Fall (g = 9.8 m/s²)',
    u: 0,
    a: 9.8,
    tMax: 4,
    clampStop: false,
    caption: 'Starting from rest under Earth gravity: s = ½gt² quadratic growth',
  },
];

function evalKinematics(tau: number, u: number, a: number, clampStop: boolean) {
  if (clampStop && a < 0 && u >= 0) {
    const tStop = u / -a;
    if (tau >= tStop) {
      return {
        x: (u * u) / (2 * -a),
        v: 0,
        acc: 0,
        stopped: true,
        tStop,
      };
    }
    return {
      x: u * tau + 0.5 * a * tau * tau,
      v: u + a * tau,
      acc: a,
      stopped: false,
      tStop,
    };
  }
  return {
    x: u * tau + 0.5 * a * tau * tau,
    v: u + a * tau,
    acc: a,
    stopped: false,
    tStop: null as number | null,
  };
}

export const Class9MotionSim: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [presetId, setPresetId] = useState<MotionPresetId>('accelerate');
  const [u, setU] = useState<number>(4);
  const [a, setA] = useState<number>(3);
  const [tMax, setTMax] = useState<number>(6);
  const [clampStop, setClampStop] = useState<boolean>(false);
  const [t, setT] = useState<number>(3.6);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);

  useEffect(() => {
    if (!isPlaying) return;
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameRef.current) / 1000));
      lastFrameRef.current = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying, tMax]);

  const applyPreset = (p: MotionPreset) => {
    setIsPlaying(false);
    setPresetId(p.id);
    setU(p.u);
    setA(p.a);
    setTMax(p.tMax);
    setClampStop(p.clampStop);
    setT(p.id === 'braking' ? 5 : Number((p.tMax * 0.65).toFixed(2)));
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (t >= tMax - 0.02) {
      setT(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };

  const currentState = evalKinematics(t, u, a, clampStop);

  // Sample curve points across [0, tMax] and compute clean SVG scales
  const graphData = useMemo(() => {
    const N = 80;
    const samples: Array<{ tau: number; x: number; v: number }> = [];
    for (let i = 0; i <= N; i++) {
      const tau = (i / N) * tMax;
      const st = evalKinematics(tau, u, a, clampStop);
      samples.push({ tau, x: st.x, v: st.v });
    }

    const xs = samples.map((s) => s.x);
    const vs = samples.map((s) => s.v);

    const minXRaw = Math.min(0, ...xs);
    const maxXRaw = Math.max(20, ...xs);
    const spanX = Math.max(20, maxXRaw - minXRaw);
    const xMin = minXRaw < 0 ? minXRaw - spanX * 0.08 : 0;
    const xMax = maxXRaw + spanX * 0.12;

    const minVRaw = Math.min(0, ...vs);
    const maxVRaw = Math.max(10, ...vs);
    const spanV = Math.max(12, maxVRaw - minVRaw);
    const vMin = minVRaw < 0 ? minVRaw - spanV * 0.12 : 0;
    const vMax = maxVRaw + spanV * 0.14;

    return { samples, xMin, xMax, vMin, vMax };
  }, [u, a, tMax, clampStop]);

  // SVG Geometry Constants for Side-by-Side Plots (360x225)
  const gx0 = 48;
  const gx1 = 336;
  const gyTop = 26;
  const gyBot = 186;

  const mapT = (tau: number) => gx0 + (tau / Math.max(0.01, tMax)) * (gx1 - gx0);
  const mapX = (valX: number) =>
    gyBot - ((valX - graphData.xMin) / Math.max(1e-6, graphData.xMax - graphData.xMin)) * (gyBot - gyTop);
  const mapV = (valV: number) =>
    gyBot - ((valV - graphData.vMin) / Math.max(1e-6, graphData.vMax - graphData.vMin)) * (gyBot - gyTop);

  const xZeroY = mapX(0);
  const vZeroY = mapV(0);

  // Full reference curves and active elapsed curves [0 -> t]
  const fullXPath = graphData.samples
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapT(pt.tau).toFixed(1)} ${mapX(pt.x).toFixed(1)}`)
    .join(' ');
  const fullVPath = graphData.samples
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapT(pt.tau).toFixed(1)} ${mapV(pt.v).toFixed(1)}`)
    .join(' ');

  const activeSamples = useMemo(() => {
    const steps = 40;
    const arr: Array<{ tau: number; x: number; v: number }> = [];
    for (let i = 0; i <= steps; i++) {
      const tau = (i / steps) * t;
      const st = evalKinematics(tau, u, a, clampStop);
      arr.push({ tau, x: st.x, v: st.v });
    }
    return arr;
  }, [t, u, a, clampStop]);

  const activeXPath = activeSamples
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapT(pt.tau).toFixed(1)} ${mapX(pt.x).toFixed(1)}`)
    .join(' ');
  const activeVPath = activeSamples
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapT(pt.tau).toFixed(1)} ${mapV(pt.v).toFixed(1)}`)
    .join(' ');

  const areaVPolygon = useMemo(() => {
    if (activeSamples.length < 2 || t <= 0.001) return '';
    const linePts = activeSamples
      .map((pt) => `${mapT(pt.tau).toFixed(1)},${mapV(pt.v).toFixed(1)}`)
      .join(' ');
    const endX = mapT(t).toFixed(1);
    const startX = mapT(0).toFixed(1);
    return `${startX},${vZeroY.toFixed(1)} ${linePts} ${endX},${vZeroY.toFixed(1)}`;
  }, [activeSamples, t, vZeroY]);

  // Tangent guide segment centered at active (t, currentState.x) with instantaneous slope = v
  const curXSvg = mapT(t);
  const curYSvgX = mapX(currentState.x);
  const curYSvgV = mapV(currentState.v);
  const tangentHalfDt = Math.min(0.8, tMax * 0.14);
  const t1Tan = Math.max(0, t - tangentHalfDt);
  const t2Tan = Math.min(tMax, t + tangentHalfDt);
  const x1Tan = currentState.x + currentState.v * (t1Tan - t);
  const x2Tan = currentState.x + currentState.v * (t2Tan - t);

  // Calibrated 1D Motion Track Geometry (720x114)
  const trackLeft = 56;
  const trackRight = 664;
  const trackSpan = graphData.xMax - graphData.xMin;
  const mapTrackX = (valX: number) =>
    trackLeft + ((valX - graphData.xMin) / Math.max(1e-6, trackSpan)) * (trackRight - trackLeft);
  const carTrackX = mapTrackX(currentState.x);
  const originTrackX = mapTrackX(0);

  const velArrowPx = Math.max(-92, Math.min(92, (currentState.v / 35) * 92));
  const accArrowPx = Math.max(-72, Math.min(72, (currentState.acc / 10) * 72));

  const formatSigned = (num: number, unit: string) =>
    `${num >= 0 ? '+' : ''}${num.toFixed(1)} ${unit}`;

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 p-4 sm:p-5 shadow-xl space-y-5 not-prose">
      {/* Header & Quick Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-800/90 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/35">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
              Interactive Motion Lab
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Live x–t &amp; v–t Kinematics Explorer
            </span>
          </div>
          <p className="text-xs text-slate-400">
            {PRESETS.find((p) => p.id === presetId)?.caption ||
              'Adjust initial velocity u and acceleration a to compare position curves, slopes & v–t areas.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                presetId === p.id
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-xs'
                  : 'bg-slate-900/90 text-slate-300 border-slate-700/80 hover:border-slate-600 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top Calibrated 1D Track Animation */}
      <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-1.5 px-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-slate-300">
              Time <span className="font-bold text-white" style={{ color: '#ffffff' }}>t = {t.toFixed(2)} s</span>
            </span>
            <span className="text-cyan-300">
              Displacement <span className="font-bold text-cyan-200" style={{ color: '#a5f3fc' }}>s = {formatSigned(currentState.x, 'm')}</span>
            </span>
            <span className="text-emerald-300">
              Velocity <span className="font-bold text-emerald-200" style={{ color: '#a7f3d0' }}>v = {formatSigned(currentState.v, 'm/s')}</span>
            </span>
            <span className={currentState.acc < 0 ? 'text-rose-300' : 'text-amber-300'}>
              Acceleration{' '}
              <span
                className={`font-bold ${currentState.acc < 0 ? 'text-rose-200' : 'text-amber-200'}`}
                style={{ color: currentState.acc < 0 ? '#fecdd3' : '#fde68a' }}
              >
                a = {formatSigned(currentState.acc, 'm/s²')}
              </span>
            </span>
          </div>
          {currentState.stopped && (
            <span className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-200 font-semibold">
              Stopped at rest (v = 0 at t = {currentState.tStop?.toFixed(2)} s)
            </span>
          )}
        </div>

        <svg viewBox="0 0 720 108" className="w-full h-auto block select-none" aria-label="1D Motion Track">
          <defs>
            <marker id={`${uid}-vec-v`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34d399" />
            </marker>
            <marker id={`${uid}-vec-a`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={currentState.acc < 0 ? '#fb7185' : '#fbbf24'} />
            </marker>
          </defs>

          {/* Calibrated Track Baseline & Scale Ticks */}
          <line x1={trackLeft} y1="74" x2={trackRight} y2="74" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const val = graphData.xMin + frac * trackSpan;
            const px = trackLeft + frac * (trackRight - trackLeft);
            return (
              <g key={frac}>
                <line x1={px} y1="68" x2={px} y2="80" stroke="#475569" strokeWidth="1.5" />
                <text x={px} y="96" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {Math.round(val)} m
                </text>
              </g>
            );
          })}

          {/* Shaded Travelled Displacement Bar */}
          <line
            x1={originTrackX}
            y1="74"
            x2={carTrackX}
            y2="74"
            stroke="#38bdf8"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.78"
          />

          {/* Velocity Vector Arrow (Emerald) above Vehicle */}
          {Math.abs(velArrowPx) >= 5 && (
            <g>
              <line
                x1={carTrackX}
                y1="38"
                x2={carTrackX + velArrowPx}
                y2="38"
                stroke="#34d399"
                strokeWidth="2.4"
                markerEnd={`url(#${uid}-vec-v)`}
              />
              <text
                x={carTrackX + velArrowPx * 0.5}
                y="30"
                textAnchor="middle"
                fill="#6ee7b7"
                fontSize="10"
                fontWeight="700"
              >
                v
              </text>
            </g>
          )}

          {/* Acceleration Vector Arrow (Amber / Rose) */}
          {Math.abs(accArrowPx) >= 5 && (
            <g>
              <line
                x1={carTrackX}
                y1="20"
                x2={carTrackX + accArrowPx}
                y2="20"
                stroke={currentState.acc < 0 ? '#fb7185' : '#fbbf24'}
                strokeWidth="2.2"
                markerEnd={`url(#${uid}-vec-a)`}
              />
              <text
                x={carTrackX + accArrowPx * 0.5}
                y="13"
                textAnchor="middle"
                fill={currentState.acc < 0 ? '#fda4af' : '#fde68a'}
                fontSize="10"
                fontWeight="700"
              >
                a
              </text>
            </g>
          )}

          {/* Moving Object / Vehicle Capsule */}
          <g transform={`translate(${carTrackX.toFixed(1)}, 62)`}>
            <circle cx="0" cy="0" r="18" fill="#38bdf8" opacity="0.16" />
            <rect x="-16" y="-8" width="32" height="16" rx="8" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.6" />
            <circle cx="-8" cy="10" r="3.4" fill="#cbd5e1" />
            <circle cx="8" cy="10" r="3.4" fill="#cbd5e1" />
          </g>
        </svg>
      </div>

      {/* Controls Strip: Play/Pause, Reset, Braking Clamp & Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-900/70 rounded-xl border border-slate-800/90 p-3.5">
        <div className="md:col-span-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-xs transition-colors cursor-pointer"
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            ↺ Reset
          </button>
          <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 cursor-pointer select-none ml-1">
            <input
              type="checkbox"
              checked={clampStop}
              onChange={(e) => setClampStop(e.target.checked)}
              className="rounded border-slate-600 bg-slate-800 text-cyan-500 focus:ring-cyan-500"
            />
            Braking stop (clamp v ≥ 0)
          </label>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-400">Initial u</span>
              <span className="font-mono font-bold text-emerald-300">{u} m/s</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={u}
              onChange={(e) => setU(Number(e.target.value))}
              aria-label="Initial velocity u"
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-400">Accel a</span>
              <span className="font-mono font-bold text-amber-300">{a.toFixed(1)} m/s²</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              step="0.2"
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              aria-label="Acceleration a"
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-400">Duration T</span>
              <span className="font-mono font-bold text-indigo-300">{tMax} s</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              step="1"
              value={tMax}
              onChange={(e) => {
                const nextMax = Number(e.target.value);
                setTMax(nextMax);
                setT((prev) => Math.min(prev, nextMax));
              }}
              aria-label="Duration tMax"
              className="w-full accent-indigo-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-400">Scrub Time t</span>
              <span className="font-mono font-bold text-cyan-300">{t.toFixed(2)} s</span>
            </div>
            <input
              type="range"
              min="0"
              max={tMax}
              step="0.05"
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(Number(e.target.value));
              }}
              aria-label="Time scrubber t"
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Synchronized Live Graphs: Position–Time (x-t) & Velocity–Time (v-t) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Position–Time Graph */}
        <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs sm:text-sm font-bold text-white" style={{ color: '#f8fafc' }}>
              Position–Time Graph (x–t)
            </div>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
              Tangent Slope v(t) = {currentState.v.toFixed(1)} m/s
            </span>
          </div>

          <svg viewBox="0 0 360 225" className="w-full h-auto block select-none" aria-label="Position versus time graph">
            <defs>
              <marker id={`${uid}-xt-ax`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
              </marker>
            </defs>

            {/* Gridlines */}
            {[0.25, 0.5, 0.75, 1].map((f) => {
              const xPos = gx0 + f * (gx1 - gx0);
              const yPos = gyTop + f * (gyBot - gyTop);
              return (
                <g key={f}>
                  <line x1={xPos} y1={gyTop} x2={xPos} y2={gyBot} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1={gx0} y1={yPos} x2={gx1} y2={yPos} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                </g>
              );
            })}

            {/* Axes */}
            <line x1={gx0} y1={xZeroY} x2={gx1 + 6} y2={xZeroY} stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-xt-ax)`} />
            <line x1={gx0} y1={gyBot} x2={gx0} y2={gyTop - 10} stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-xt-ax)`} />
            <text x={gx1 - 6} y={xZeroY - 6} textAnchor="end" fill="#94a3b8" fontSize="10" fontWeight="700">t (s)</text>
            <text x={gx0 + 6} y={gyTop - 2} fill="#94a3b8" fontSize="10" fontWeight="700">x (m)</text>
            <text x={gx0 - 6} y={gyTop + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              {Math.round(graphData.xMax)}
            </text>
            <text x={gx0 - 6} y={xZeroY + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0</text>
            <text x={gx1} y={gyBot + 14} textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{tMax}s</text>

            {/* Full Reference Trajectory */}
            <path d={fullXPath} fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.35" />

            {/* Elapsed Active Trajectory */}
            {t > 0.01 && <path d={activeXPath} fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />}

            {/* Instantaneous Tangent Line */}
            <line
              x1={mapT(t1Tan)}
              y1={mapX(x1Tan)}
              x2={mapT(t2Tan)}
              y2={mapX(x2Tan)}
              stroke="#fbbf24"
              strokeWidth="1.8"
              strokeDasharray="4 2"
              opacity="0.88"
            />

            {/* Tracer Dot */}
            <circle cx={curXSvg} cy={curYSvgX} r="8" fill="#38bdf8" opacity="0.25" />
            <circle cx={curXSvg} cy={curYSvgX} r="4.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Velocity–Time Graph */}
        <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm font-bold text-white" style={{ color: '#f8fafc' }}>
              Velocity–Time Graph (v–t)
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono font-semibold">
              <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300">
                Slope a: {currentState.acc.toFixed(1)}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                Area s: {currentState.x.toFixed(1)} m
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                v: {currentState.v.toFixed(1)} m/s
              </span>
            </div>
          </div>

          <svg viewBox="0 0 360 225" className="w-full h-auto block select-none" aria-label="Velocity versus time graph">
            <defs>
              <marker id={`${uid}-vt-ax`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
              </marker>
              <linearGradient id={`${uid}-vt-area`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* Gridlines */}
            {[0.25, 0.5, 0.75, 1].map((f) => {
              const xPos = gx0 + f * (gx1 - gx0);
              const yPos = gyTop + f * (gyBot - gyTop);
              return (
                <g key={f}>
                  <line x1={xPos} y1={gyTop} x2={xPos} y2={gyBot} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1={gx0} y1={yPos} x2={gx1} y2={yPos} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                </g>
              );
            })}

            {/* Axes */}
            <line x1={gx0} y1={vZeroY} x2={gx1 + 6} y2={vZeroY} stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-vt-ax)`} />
            <line x1={gx0} y1={gyBot} x2={gx0} y2={gyTop - 10} stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-vt-ax)`} />
            <text x={gx1 - 6} y={vZeroY - 6} textAnchor="end" fill="#94a3b8" fontSize="10" fontWeight="700">t (s)</text>
            <text x={gx0 + 6} y={gyTop - 2} fill="#94a3b8" fontSize="10" fontWeight="700">v (m/s)</text>
            <text x={gx0 - 6} y={gyTop + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              {Math.round(graphData.vMax)}
            </text>
            <text x={gx0 - 6} y={vZeroY + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0</text>
            <text x={gx1} y={gyBot + 14} textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{tMax}s</text>

            {/* Translucent Shaded Displacement Area Under Curve */}
            {areaVPolygon && <polygon points={areaVPolygon} fill={`url(#${uid}-vt-area)`} />}

            {/* Full Reference v-t Line */}
            <path d={fullVPath} fill="none" stroke="#34d399" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.35" />

            {/* Elapsed Active v-t Curve */}
            {t > 0.01 && <path d={activeVPath} fill="none" stroke="#34d399" strokeWidth="2.8" strokeLinecap="round" />}

            {/* Live Drop Guideline & Tracer Dot */}
            <line x1={curXSvg} y1={vZeroY} x2={curXSvg} y2={curYSvgV} stroke="#34d399" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.7" />
            <circle cx={curXSvg} cy={curYSvgV} r="8" fill="#34d399" opacity="0.25" />
            <circle cx={curXSvg} cy={curYSvgV} r="4.5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Class9MotionSim;
