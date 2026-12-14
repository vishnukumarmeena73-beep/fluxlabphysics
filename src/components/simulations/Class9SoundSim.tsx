import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

type SoundTab = 'wave' | 'sonar';
type MediumId = 'air' | 'water' | 'steel';
type RangeMode = 'cliff' | 'sonar';

interface MediumSpec {
  id: MediumId;
  label: string;
  speed: number;
  particleColor: string;
}

const MEDIA: MediumSpec[] = [
  { id: 'air', label: 'Air 22°C (344 m/s)', speed: 344, particleColor: '#38bdf8' },
  { id: 'water', label: 'Water (1500 m/s)', speed: 1500, particleColor: '#22d3ee' },
  { id: 'steel', label: 'Steel (5000 m/s)', speed: 5000, particleColor: '#a5b4fc' },
];

export const Class9SoundSim: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [activeTab, setActiveTab] = useState<SoundTab>('wave');

  // --- Tab 1: Longitudinal Wave & Web Audio Lab ---
  const [freq, setFreq] = useState<number>(440);
  const [ampPct, setAmpPct] = useState<number>(70);
  const [mediumId, setMediumId] = useState<MediumId>('air');
  const [isPlayingWave, setIsPlayingWave] = useState<boolean>(true);
  const [isAudioOn, setIsAudioOn] = useState<boolean>(false); // Explicitly OFF by default
  const [phase, setPhase] = useState<number>(0);

  // Web Audio refs (created strictly on explicit user click)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // --- Tab 2: Echo & SONAR Rangefinder Lab ---
  const [rangeMode, setRangeMode] = useState<RangeMode>('sonar');
  const [cliffDist, setCliffDist] = useState<number>(86);
  const [sonarDepth, setSonarDepth] = useState<number>(1525);
  const [pulseProgress, setPulseProgress] = useState<number>(1); // 0 -> 1 round trip (0..0.5 out, 0.5..1 back)
  const [pulseRunning, setPulseRunning] = useState<boolean>(false);

  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);

  const medium = MEDIA.find((m) => m.id === mediumId) || MEDIA[0];

  // Cleanly manage Web Audio tone when user toggles Play Live Tone
  const stopWebAudio = () => {
    try {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.02);
      }
      if (oscRef.current) {
        try {
          oscRef.current.stop(
            audioCtxRef.current ? audioCtxRef.current.currentTime + 0.05 : undefined,
          );
        } catch {}
        oscRef.current = null;
      }
      if (audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        audioCtxRef.current = null;
        gainRef.current = null;
        setTimeout(() => {
          ctx.close().catch(() => {});
        }, 80);
      }
    } catch {}
    setIsAudioOn(false);
  };

  const toggleWebAudio = () => {
    if (isAudioOn) {
      stopWebAudio();
      return;
    }
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      const ctx = new AudioCtor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.setTargetAtTime((ampPct / 100) * 0.14, ctx.currentTime, 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioCtxRef.current = ctx;
      oscRef.current = osc;
      gainRef.current = gain;
      setIsAudioOn(true);
    } catch {
      setIsAudioOn(false);
    }
  };

  // Update frequency/amplitude smoothly when Web Audio is running
  useEffect(() => {
    if (!isAudioOn || !audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    if (oscRef.current) {
      oscRef.current.frequency.setTargetAtTime(freq, now, 0.02);
    }
    if (gainRef.current) {
      gainRef.current.gain.setTargetAtTime((ampPct / 100) * 0.14, now, 0.02);
    }
  }, [freq, ampPct, isAudioOn]);

  // Guaranteed audio cleanup on component unmount
  useEffect(() => {
    return () => {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch {}
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Animation loop for travelling sound wave or SONAR ping
  useEffect(() => {
    const needWaveRaf = activeTab === 'wave' && isPlayingWave;
    const needPulseRaf = activeTab === 'sonar' && pulseRunning;
    if (!needWaveRaf && !needPulseRaf) return;

    lastTsRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTsRef.current) / 1000));
      lastTsRef.current = now;

      if (needWaveRaf) {
        const speedMult = mediumId === 'steel' ? 6.2 : mediumId === 'water' ? 4.4 : 2.8;
        setPhase((p) => (p + dt * speedMult) % (Math.PI * 200));
      }

      if (needPulseRaf) {
        setPulseProgress((prev) => {
          const next = prev + dt * 0.55;
          if (next >= 1) {
            setPulseRunning(false);
            return 1;
          }
          return next;
        });
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [activeTab, isPlayingWave, mediumId, pulseRunning]);

  // Derived wave metrics
  const periodMs = (1000 / freq).toFixed(2);
  const wavelengthM = medium.speed / freq;
  const pitchLabel = freq < 350 ? 'Low Pitch (Deep)' : freq <= 750 ? 'Medium Pitch' : 'High Pitch (Shrill)';
  const loudnessLabel = ampPct < 45 ? 'Soft' : ampPct <= 75 ? 'Moderate' : 'Loud';

  // Spatial wave cycles visible inside 630px span: visual cycles scale cleanly with frequency
  const visualCycles = 1.6 + ((freq - 150) / 1050) * 4.4; // 1.6..6.0 waves across 630 px
  const tubeX0 = 42;
  const tubeW = 632;
  const kVis = (visualCycles * Math.PI * 2) / tubeW;
  const ampScale = ampPct / 100;

  // Longitudinal tube particles (90 particles, index 45 amber tracer)
  const particles = useMemo(() => {
    const count = 90;
    const rows = 3;
    const list: { x: number; y: number; tracer: boolean }[] = [];
    // To keep peak density aligned cleanly with sine crest sin(k*(x0-tubeX0) - phase),
    // displacement u(x0) = -dispAmp * cos(k*(x0-tubeX0) - phase)
    const dispAmp = Math.min(18, (ampScale * 16) / Math.max(0.75, visualCycles * 0.35));
    for (let i = 0; i < count; i++) {
      const col = Math.floor(i / rows);
      const row = i % rows;
      const xMean = tubeX0 + 12 + (col / (count / rows - 1)) * (tubeW - 24);
      const arg = kVis * (xMean - tubeX0) - phase;
      const dx = -dispAmp * Math.cos(arg);
      const yBase = 24 + row * 16;
      list.push({
        x: Math.max(tubeX0 + 4, Math.min(tubeX0 + tubeW - 4, xMean + dx)),
        y: yBase,
        tracer: col === 15 && row === 1,
      });
    }
    return list;
  }, [kVis, phase, ampScale, visualCycles]);

  // Synchronized sinusoidal Density vs Distance SVG path
  const { wavePath, crest1X, crest2X, meanY, peakY } = useMemo(() => {
    const midY = 68;
    const maxAmpPx = 42 * ampScale;
    const pts: string[] = [];
    const samples = 140;
    for (let s = 0; s <= samples; s++) {
      const x = tubeX0 + (s / samples) * tubeW;
      const y = midY - maxAmpPx * Math.sin(kVis * (x - tubeX0) - phase);
      pts.push(`${s === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }

    // Two visible wavelength crest markers along the tube
    const lamPx = (Math.PI * 2) / kVis;
    const rawCrest = tubeX0 + (((Math.PI * 0.5 + phase) / kVis) % lamPx + lamPx) % lamPx;
    const c1 = rawCrest + lamPx < tubeX0 + tubeW - 24 ? rawCrest : rawCrest - lamPx;
    const c2 = c1 + lamPx;
    return {
      wavePath: pts.join(' '),
      crest1X: Math.max(tubeX0 + 10, c1),
      crest2X: Math.min(tubeX0 + tubeW - 10, c2),
      meanY: midY,
      peakY: midY - maxAmpPx,
    };
  }, [kVis, phase, ampScale]);

  // Tab 2 Rangefinder math
  const activeDist = rangeMode === 'cliff' ? cliffDist : sonarDepth;
  const activeSpeed = rangeMode === 'cliff' ? 344 : 1525;
  const totalEchoTime = (2 * activeDist) / activeSpeed;
  const liveStopwatch = pulseProgress * totalEchoTime;
  const tooCloseForEcho = rangeMode === 'cliff' && totalEchoTime < 0.1;

  const firePulse = () => {
    setPulseProgress(0);
    setPulseRunning(true);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 p-4 sm:p-5 shadow-xl space-y-4 not-prose">
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-800/90 pb-3.5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-violet-500/15 text-violet-300 border border-violet-500/35">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" aria-hidden="true" />
              Sound Wave &amp; SONAR Studio
            </span>
            <span className="text-xs font-semibold text-slate-300" style={{ color: '#cbd5e1' }}>
              Longitudinal Compressions, Wave Equation &amp; Echo Rangefinder
            </span>
          </div>
          <p className="text-xs text-slate-400" style={{ color: '#94a3b8' }}>
            {activeTab === 'wave'
              ? 'Watch particles vibrate locally (amber tracer) while compressions travel forward — switch media to see speed jump!'
              : 'Send acoustic pulses to a cliff face or ocean floor and verify round-trip distance d = (v × t) / 2.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('wave')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              activeTab === 'wave'
                ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-xs'
                : 'bg-slate-900/90 text-slate-300 border-slate-700/80 hover:text-white'
            }`}
          >
            Longitudinal Wave &amp; Audio
          </button>
          <button
            type="button"
            onClick={() => {
              stopWebAudio();
              setActiveTab('sonar');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              activeTab === 'sonar'
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60 shadow-xs'
                : 'bg-slate-900/90 text-slate-300 border-slate-700/80 hover:text-white'
            }`}
          >
            Echo &amp; SONAR Rangefinder
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: LONGITUDINAL WAVE & PITCH/LOUDNESS LAB
         ===================================================================== */}
      {activeTab === 'wave' ? (
        <div className="space-y-4">
          {/* Telemetry Bar */}
          <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-cyan-300">
                Frequency ν <span className="font-bold text-cyan-200" style={{ color: '#a5f3fc' }}>{freq} Hz</span>
              </span>
              <span className="text-indigo-300">
                Period T <span className="font-bold text-indigo-200" style={{ color: '#c7d2fe' }}>{periodMs} ms</span>
              </span>
              <span className="text-emerald-300">
                Speed v <span className="font-bold text-emerald-200" style={{ color: '#a7f3d0' }}>{medium.speed} m/s</span>
              </span>
              <span className="text-amber-300">
                Wavelength λ <span className="font-bold text-amber-200" style={{ color: '#fde68a' }}>{wavelengthM >= 1 ? `${wavelengthM.toFixed(2)} m` : `${(wavelengthM * 100).toFixed(1)} cm`}</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-violet-500/20 border border-violet-500/40 text-violet-200 font-semibold">
                {pitchLabel}
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/35 text-cyan-200 font-semibold">
                {loudnessLabel} (A = {ampPct}%)
              </span>
            </div>
          </div>

          {/* Synchronized Particle Tube + Density Sine Graph */}
          <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                Longitudinal Medium Particles (Compressions &amp; Rarefactions)
              </div>
              <span className="text-[11px] text-amber-300 font-mono">
                ● Amber Dot = Single Molecule Vibrating Locally
              </span>
            </div>

            <svg viewBox="0 0 700 84" className="w-full h-auto block select-none" aria-label="Longitudinal sound particles">
              <rect x={tubeX0} y="8" width={tubeW} height="68" rx="8" fill="#0b1224" stroke="#334155" strokeWidth="1.5" />
              {particles.map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.tracer ? 4.8 : 2.6}
                  fill={pt.tracer ? '#fbbf24' : medium.particleColor}
                  stroke={pt.tracer ? '#ffffff' : 'none'}
                  strokeWidth={pt.tracer ? 1.4 : 0}
                  opacity={pt.tracer ? 1 : 0.82}
                />
              ))}
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
              <div className="text-xs font-bold text-white" style={{ color: '#f8fafc' }}>
                Synchronized Density vs. Distance Graph (ρ − ρ₀)
              </div>
              <span className="text-[11px] font-mono text-cyan-300">
                v = λ · ν = {(wavelengthM * freq).toFixed(0)} m/s
              </span>
            </div>

            <svg viewBox="0 0 700 135" className="w-full h-auto block select-none" aria-label="Sound density graph">
              <defs>
                <marker id={`${uid}-snd-lam`} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fbbf24" />
                </marker>
              </defs>
              <line x1={tubeX0} y1={meanY} x2={tubeX0 + tubeW} y2={meanY} stroke="#475569" strokeWidth="1.3" strokeDasharray="5 4" />
              <text x={tubeX0 - 6} y={meanY + 4} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">
                ρ₀
              </text>

              <path d={wavePath} fill="none" stroke={medium.particleColor} strokeWidth="2.8" strokeLinecap="round" />

              {/* Live Wavelength bracket between Crest 1 & Crest 2 */}
              {crest2X - crest1X > 45 && crest2X <= tubeX0 + tubeW - 12 && (
                <g>
                  <line
                    x1={crest1X}
                    y1={Math.max(14, peakY - 12)}
                    x2={crest2X}
                    y2={Math.max(14, peakY - 12)}
                    stroke="#fbbf24"
                    strokeWidth="1.6"
                    markerStart={`url(#${uid}-snd-lam)`}
                    markerEnd={`url(#${uid}-snd-lam)`}
                  />
                  <text
                    x={(crest1X + crest2X) / 2}
                    y={Math.max(11, peakY - 17)}
                    textAnchor="middle"
                    fill="#fde68a"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    λ = {wavelengthM >= 1 ? `${wavelengthM.toFixed(2)} m` : `${(wavelengthM * 100).toFixed(1)} cm`}
                  </text>
                </g>
              )}

              {/* Vertical Amplitude Marker */}
              <line x1={crest1X} y1={meanY} x2={crest1X} y2={peakY} stroke="#34d399" strokeWidth="1.8" strokeDasharray="3 2" />
              <text x={crest1X + 6} y={(meanY + peakY) / 2 + 4} fill="#6ee7b7" fontSize="10" fontWeight="700">
                A ({ampPct}%)
              </text>
            </svg>
          </div>

          {/* Controls */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlayingWave((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
                >
                  {isPlayingWave ? '⏸ Pause Animation' : '▶ Play Animation'}
                </button>
                <button
                  type="button"
                  onClick={toggleWebAudio}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    isAudioOn
                      ? 'bg-rose-500/20 text-rose-200 border-rose-400/60'
                      : 'bg-violet-500/20 hover:bg-violet-500/30 text-violet-200 border-violet-400/50'
                  }`}
                >
                  {isAudioOn ? '🔇 Mute Live Tone' : '🔊 Play Live Tone (Web Audio)'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {MEDIA.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMediumId(m.id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      mediumId === m.id
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60'
                        : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Frequency ν (Pitch)</span>
                  <span className="font-mono font-bold text-cyan-300">{freq} Hz</span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="1200"
                  step="10"
                  value={freq}
                  onChange={(e) => setFreq(Number(e.target.value))}
                  aria-label="Sound Frequency"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Amplitude A (Loudness / Volume)</span>
                  <span className="font-mono font-bold text-emerald-300">{ampPct}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={ampPct}
                  onChange={(e) => setAmpPct(Number(e.target.value))}
                  aria-label="Sound Amplitude"
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ===================================================================
           TAB 2: ECHO & SONAR RANGEFINDER LAB
           =================================================================== */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setRangeMode('cliff');
                  setPulseProgress(1);
                  setPulseRunning(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  rangeMode === 'cliff'
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/60'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                Cliff Echo (Air: 344 m/s)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRangeMode('sonar');
                  setPulseProgress(1);
                  setPulseRunning(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  rangeMode === 'sonar'
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                Deep-Sea SONAR (Seawater: 1525 m/s)
              </button>
            </div>

            <button
              type="button"
              onClick={firePulse}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xs transition-colors cursor-pointer"
            >
              📡 Send Pulse
            </button>
          </div>

          {/* Animated Echo / SONAR Scene */}
          <div className="rounded-xl border border-slate-800 bg-[#070c18] p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono px-1">
              <span className="text-slate-300">
                Stopwatch t <span className="font-bold text-white" style={{ color: '#ffffff' }}>{liveStopwatch.toFixed(3)} s</span> / Total Echo: <span className="text-cyan-300 font-bold">{totalEchoTime.toFixed(3)} s</span>
              </span>
              <span className="text-emerald-300">
                Formula: <span className="font-bold text-emerald-200" style={{ color: '#a7f3d0' }}>d = ({activeSpeed} × {totalEchoTime.toFixed(3)}) / 2 = {activeDist} m</span>
              </span>
            </div>

            {tooCloseForEcho && (
              <div className="rounded-lg border border-amber-500/45 bg-amber-950/40 px-3 py-2 text-xs font-semibold text-amber-200">
                ⚠️ t = {totalEchoTime.toFixed(3)} s &lt; 0.1 s — Too close for distinct echo (blends into original sound; minimum distance in air is 17.2 m).
              </div>
            )}

            {rangeMode === 'cliff' ? (
              <svg viewBox="0 0 700 175" className="w-full h-auto block select-none" aria-label="Cliff echo simulation">
                <line x1="30" y1="142" x2="660" y2="142" stroke="#334155" strokeWidth="2.5" />
                {/* Emitter / Hiker left */}
                <circle cx="80" cy="100" r="10" fill="#38bdf8" />
                <line x1="80" y1="110" x2="80" y2="142" stroke="#38bdf8" strokeWidth="4" />
                <text x="80" y="160" textAnchor="middle" fill="#a5f3fc" fontSize="11" fontWeight="700">
                  Hiker
                </text>

                {/* Steep Cliff right */}
                <polygon points="590,28 656,28 656,142 574,142" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                <text x="615" y="160" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
                  Cliff ({cliffDist} m)
                </text>

                {/* Outbound vs Reflected acoustic wavefront */}
                {pulseProgress <= 0.5 ? (
                  (() => {
                    const frac = pulseProgress / 0.5;
                    const px = 96 + frac * 476;
                    return (
                      <g>
                        <line x1="96" y1="100" x2={px} y2="100" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="5 4" />
                        <path d={`M ${px - 6} 76 Q ${px + 10} 100 ${px - 6} 124`} fill="none" stroke="#22d3ee" strokeWidth="3.2" />
                      </g>
                    );
                  })()
                ) : (
                  (() => {
                    const frac = (pulseProgress - 0.5) / 0.5;
                    const px = 572 - frac * 476;
                    return (
                      <g>
                        <line x1="572" y1="100" x2={px} y2="100" stroke="#34d399" strokeWidth="2.5" strokeDasharray="5 4" />
                        <path d={`M ${px + 6} 76 Q ${px - 10} 100 ${px + 6} 124`} fill="none" stroke="#34d399" strokeWidth="3.2" />
                      </g>
                    );
                  })()
                )}

                <text x="335" y="128" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  One-Way d = {cliffDist} m (Round Trip = {2 * cliffDist} m)
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 700 185" className="w-full h-auto block select-none" aria-label="Deep sea SONAR simulation">
                {/* Water & Seabed */}
                <rect x="24" y="42" width="652" height="114" rx="6" fill="#082f49" fillOpacity="0.45" />
                <line x1="24" y1="42" x2="676" y2="42" stroke="#0284c7" strokeWidth="2" />
                <rect x="24" y="156" width="652" height="18" rx="4" fill="#334155" />
                <text x="580" y="169" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700">
                  Seabed Target (Depth d = {sonarDepth} m)
                </text>

                {/* Ship Hull */}
                <polygon points="270,22 430,22 414,44 286,44" fill="#e2e8f0" />
                <text x="350" y="37" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
                  SONAR Ship
                </text>

                {/* Vertical Transmit/Return Pulse */}
                {pulseProgress <= 0.5 ? (
                  (() => {
                    const py = 48 + (pulseProgress / 0.5) * 106;
                    return (
                      <g>
                        <line x1="330" y1="48" x2="330" y2={py} stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="4 4" />
                        <path d={`M 308 ${py - 5} Q 330 ${py + 10} 352 ${py - 5}`} fill="none" stroke="#22d3ee" strokeWidth="3" />
                      </g>
                    );
                  })()
                ) : (
                  (() => {
                    const py = 154 - ((pulseProgress - 0.5) / 0.5) * 106;
                    return (
                      <g>
                        <line x1="370" y1="154" x2="370" y2={py} stroke="#34d399" strokeWidth="2.5" strokeDasharray="4 4" />
                        <path d={`M 348 ${py + 5} Q 370 ${py - 10} 392 ${py + 5}`} fill="none" stroke="#34d399" strokeWidth="3" />
                      </g>
                    );
                  })()
                )}

                <text x="150" y="106" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  v = 1525 m/s (Seawater)
                </text>
              </svg>
            )}
          </div>

          {/* Target Distance Slider */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3.5">
            {rangeMode === 'cliff' ? (
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Cliff Distance d (Try sliding below 17.2 m!)</span>
                  <span className="font-mono font-bold text-amber-300">{cliffDist} m</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="2"
                  value={cliffDist}
                  onChange={(e) => {
                    setCliffDist(Number(e.target.value));
                    setPulseProgress(1);
                    setPulseRunning(false);
                  }}
                  aria-label="Cliff Distance"
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            ) : (
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Seabed / Wreck Depth d</span>
                  <span className="font-mono font-bold text-cyan-300">{sonarDepth} m</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="4000"
                  step="25"
                  value={sonarDepth}
                  onChange={(e) => {
                    setSonarDepth(Number(e.target.value));
                    setPulseProgress(1);
                    setPulseRunning(false);
                  }}
                  aria-label="SONAR Seabed Depth"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
