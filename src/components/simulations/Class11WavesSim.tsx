import React, { useEffect, useMemo, useRef, useState } from 'react';

type WavesTab = 'standing' | 'beats_reflect';
type ResonatorType = 'string' | 'open' | 'closed';
type Tab2SubMode = 'beats' | 'reflect';
type BoundaryType = 'rigid' | 'free';

const STRING_MU = 0.004; // kg/m
const CLOSED_HARMONICS = [1, 3, 5, 7] as const;
const ALL_HARMONICS = [1, 2, 3, 4, 5] as const;

function ordinalLabel(k: number): string {
  if (k === 1) return '1st';
  if (k === 2) return '2nd';
  if (k === 3) return '3rd';
  return `${k}th`;
}

export const Class11WavesSim: React.FC = () => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [activeTab, setActiveTab] = useState<WavesTab>('standing');

  // === TAB 1: STANDING WAVES & ORGAN PIPES ===
  const [resonator, setResonator] = useState<ResonatorType>('string');
  const [harmonicNum, setHarmonicNum] = useState<number>(2);
  const [lengthM, setLengthM] = useState<number>(0.8);
  const [tensionN, setTensionN] = useState<number>(90);
  const [airTempC, setAirTempC] = useState<number>(20);
  const [showComponents, setShowComponents] = useState<boolean>(false);
  const [showMarkers, setShowMarkers] = useState<boolean>(true);
  const [slowMo, setSlowMo] = useState<boolean>(false);
  const [t1Playing, setT1Playing] = useState<boolean>(!prefersReduced);

  const t1WrapRef = useRef<HTMLDivElement | null>(null);
  const t1CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const t1PhaseRef = useRef<number>(0);

  // Ensure closed organ pipe always maps cleanly to an odd harmonic
  const switchResonator = (nextRes: ResonatorType) => {
    setResonator(nextRes);
    if (nextRes === 'closed' && harmonicNum % 2 === 0) {
      setHarmonicNum(3);
    }
  };

  // Physics telemetry for Tab 1
  const t1Physics = useMemo(() => {
    const waveSpeed =
      resonator === 'string'
        ? Math.sqrt(tensionN / STRING_MU)
        : 331.3 * Math.sqrt((273.15 + airTempC) / 273.15);

    const lambdaM =
      resonator === 'closed' ? (4 * lengthM) / harmonicNum : (2 * lengthM) / harmonicNum;
    const freqHz = waveSpeed / lambdaM;

    let nodes = 2;
    let antinodes = 1;
    let modeLabel = `${ordinalLabel(harmonicNum)} Harmonic`;
    if (resonator === 'string') {
      nodes = harmonicNum + 1;
      antinodes = harmonicNum;
      modeLabel =
        harmonicNum === 1
          ? 'Fundamental (1st Harmonic)'
          : `${ordinalLabel(harmonicNum)} Harmonic (${ordinalLabel(harmonicNum - 1)} Overtone)`;
    } else if (resonator === 'open') {
      nodes = harmonicNum;
      antinodes = harmonicNum + 1;
      modeLabel =
        harmonicNum === 1
          ? 'Fundamental (1st Harmonic)'
          : `${ordinalLabel(harmonicNum)} Harmonic (${ordinalLabel(harmonicNum - 1)} Overtone)`;
    } else {
      const kIdx = (harmonicNum + 1) / 2; // 1,2,3,4
      nodes = kIdx;
      antinodes = kIdx;
      modeLabel =
        harmonicNum === 1
          ? 'Fundamental (1st Harmonic)'
          : `${ordinalLabel(harmonicNum)} Harmonic (${ordinalLabel(kIdx - 1)} Overtone)`;
    }

    return { waveSpeed, lambdaM, freqHz, nodes, antinodes, modeLabel };
  }, [resonator, harmonicNum, lengthM, tensionN, airTempC]);

  // Seed deterministic longitudinal air particles once
  const airParticlesRef = useRef<Array<{ u: number; row: number }>>(
    Array.from({ length: 84 }, (_, idx) => {
      const col = idx % 28;
      const row = Math.floor(idx / 28);
      return {
        u: 0.035 + (col / 27) * 0.93,
        row: (row + 1) / 4,
      };
    }),
  );

  // Canvas loop for Tab 1
  useEffect(() => {
    if (activeTab !== 'standing') return;
    const wrap = t1WrapRef.current;
    const canvas = t1CanvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawStanding = (dtSec: number, advance: boolean) => {
      const omegaVis = slowMo ? 1.55 : 5.4;
      if (advance && t1Playing) {
        t1PhaseRef.current += dtSec * omegaVis;
      }
      const ph = t1PhaseRef.current;

      const w = wrap.clientWidth || 720;
      const isNarrow = w < 640;
      const h = isNarrow ? 340 : 370;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(12, 12, w - 24, h - 24, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        resonator === 'string'
          ? `STRETCHED STRING (N–N) • ${t1Physics.modeLabel.toUpperCase()}`
          : resonator === 'open'
            ? `OPEN ORGAN PIPE (A–A) • ${t1Physics.modeLabel.toUpperCase()}`
            : `CLOSED ORGAN PIPE (N–A) • ${t1Physics.modeLabel.toUpperCase()}`,
        24,
        34,
      );

      const x0 = isNarrow ? 28 : 56;
      const spanW = w - x0 * 2;
      const midY = resonator === 'string' ? h * 0.54 : h * 0.44;
      const maxAmp = resonator === 'string' ? 76 : 44;
      const timeFactor = Math.cos(ph);

      // Helper evaluating normalized spatial standing profile at u in [0..1]
      const evalSpatial = (u: number): number => {
        if (resonator === 'string') return Math.sin(harmonicNum * Math.PI * u);
        if (resonator === 'open') return Math.cos(harmonicNum * Math.PI * u);
        return Math.sin((harmonicNum * Math.PI * u) / 2); // closed pipe: Node at 0, Antinode at 1
      };

      const evalTrav = (u: number, dir: 1 | -1): number => {
        const kNorm = resonator === 'closed' ? (harmonicNum * Math.PI) / 2 : harmonicNum * Math.PI;
        if (resonator === 'open') {
          return 0.5 * Math.cos(kNorm * u - dir * ph);
        }
        return 0.5 * Math.sin(kNorm * u - dir * ph);
      };

      if (resonator === 'string') {
        // Dashed equilibrium line
        ctx.strokeStyle = '#334155';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x0, midY);
        ctx.lineTo(x0 + spanW, midY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Rigid bridge clamps at both ends
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x0 - 6, midY - 46, 6, 92);
        ctx.fillRect(x0 + spanW, midY - 46, 6, 92);

        // Soft standing envelope
        ctx.beginPath();
        const segs = 120;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const px = x0 + u * spanW;
          const env = Math.abs(evalSpatial(u)) * maxAmp;
          if (i === 0) ctx.moveTo(px, midY - env);
          else ctx.lineTo(px, midY - env);
        }
        for (let i = segs; i >= 0; i--) {
          const u = i / segs;
          const px = x0 + u * spanW;
          const env = Math.abs(evalSpatial(u)) * maxAmp;
          ctx.lineTo(px, midY + env);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(16,185,129,0.08)';
        ctx.fill();

        if (showComponents) {
          for (const [dir, col] of [
            [1, 'rgba(56,189,248,0.65)'],
            [-1, 'rgba(251,113,133,0.65)'],
          ] as const) {
            ctx.beginPath();
            for (let i = 0; i <= segs; i++) {
              const u = i / segs;
              const px = x0 + u * spanW;
              const py = midY - evalTrav(u, dir) * maxAmp;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.6;
            ctx.setLineDash([4, 3]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // Actual live vibrating string
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const px = x0 + u * spanW;
          const py = midY - evalSpatial(u) * timeFactor * maxAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 3.2;
        ctx.stroke();
      } else {
        // === ORGAN PIPE TUBE + DISPLACEMENT WAVE + LONGITUDINAL PARTICLES ===
        const pipeH = 104;
        const pipeTop = midY - pipeH * 0.5;
        const pipeBot = midY + pipeH * 0.5;

        // Pipe glass walls
        ctx.fillStyle = 'rgba(15,23,42,0.92)';
        ctx.fillRect(x0, pipeTop, spanW, pipeH);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x0, pipeTop);
        ctx.lineTo(x0 + spanW, pipeTop);
        ctx.moveTo(x0, pipeBot);
        ctx.lineTo(x0 + spanW, pipeBot);
        ctx.stroke();

        // Sealed left cap for Closed Organ Pipe
        if (resonator === 'closed') {
          ctx.fillStyle = '#475569';
          ctx.fillRect(x0 - 8, pipeTop - 2, 10, pipeH + 4);
        }

        // Standing displacement envelope curves inside pipe
        const segs = 120;
        if (showComponents) {
          for (const [dir, col] of [
            [1, 'rgba(56,189,248,0.55)'],
            [-1, 'rgba(251,113,133,0.55)'],
          ] as const) {
            ctx.beginPath();
            for (let i = 0; i <= segs; i++) {
              const u = i / segs;
              const px = x0 + u * spanW;
              const py = midY - evalTrav(u, dir) * maxAmp;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 3]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const px = x0 + u * spanW;
          const py = midY - evalSpatial(u) * timeFactor * maxAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Envelope mirror
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const px = x0 + u * spanW;
          const py = midY + evalSpatial(u) * timeFactor * maxAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(52,211,153,0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Vibrating longitudinal air particles box below pipe!
        const stripTop = pipeBot + 22;
        const stripH = 60;
        ctx.fillStyle = '#070c17';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(x0, stripTop, spanW, stripH);
        ctx.strokeRect(x0, stripTop, spanW, stripH);

        ctx.fillStyle = '#64748b';
        ctx.font = '700 8.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('LONGITUDINAL AIR MOLECULES (WIDEST AT OPEN MOUTH A • STILL AT NODE N)', x0 + 6, stripTop - 6);

        for (const pt of airParticlesRef.current) {
          const sMag = evalSpatial(pt.u);
          const dispPx = sMag * timeFactor * 16;
          const px = Math.max(x0 + 3, Math.min(x0 + spanW - 3, x0 + pt.u * spanW + dispPx));
          const py = stripTop + 10 + pt.row * (stripH - 20);
          const ampRatio = Math.abs(sMag);
          ctx.fillStyle = ampRatio > 0.65 ? '#22d3ee' : ampRatio < 0.25 ? '#fb7185' : '#94a3b8';
          ctx.beginPath();
          ctx.arc(px, py, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Nodes (N) & Antinodes (A) markers
      if (showMarkers) {
        const markerY = resonator === 'string' ? midY : midY;
        const nodePositions: number[] = [];
        const antiPositions: number[] = [];
        if (resonator === 'string') {
          for (let i = 0; i <= harmonicNum; i++) nodePositions.push(i / harmonicNum);
          for (let i = 0; i < harmonicNum; i++) antiPositions.push((i + 0.5) / harmonicNum);
        } else if (resonator === 'open') {
          for (let i = 0; i < harmonicNum; i++) nodePositions.push((i + 0.5) / harmonicNum);
          for (let i = 0; i <= harmonicNum; i++) antiPositions.push(i / harmonicNum);
        } else {
          // Closed: nodes at u = 2k / harmonicNum, antinodes at u = (2k+1)/harmonicNum
          for (let k = 0; 2 * k < harmonicNum; k++) nodePositions.push((2 * k) / harmonicNum);
          for (let k = 0; 2 * k + 1 <= harmonicNum; k++) antiPositions.push((2 * k + 1) / harmonicNum);
        }

        for (const u of nodePositions) {
          const nx = x0 + u * spanW;
          ctx.fillStyle = '#fb7185';
          ctx.beginPath();
          ctx.arc(nx, markerY, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '800 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('N', nx, markerY - (resonator === 'string' ? 12 : 48));
        }
        for (const u of antiPositions) {
          const ax = x0 + u * spanW;
          ctx.fillStyle = '#22d3ee';
          ctx.font = '800 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('A', ax, markerY + (resonator === 'string' ? maxAmp + 16 : 60));
        }
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(() => drawStanding(0, false));
    ro.observe(wrap);

    if (!t1Playing) {
      drawStanding(0, false);
      return () => ro.disconnect();
    }

    const tick = (ts: number) => {
      const dt = Math.min(0.036, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      drawStanding(dt, true);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, resonator, harmonicNum, lengthM, tensionN, airTempC, showComponents, showMarkers, slowMo, t1Playing, t1Physics]);

  // === TAB 2 STATE: BEATS & BOUNDARY REFLECTION ===
  const [t2Sub, setT2Sub] = useState<Tab2SubMode>('beats');
  const [f1Hz, setF1Hz] = useState<number>(256);
  const [f2Hz, setF2Hz] = useState<number>(258);
  const [beatsPlaying, setBeatsPlaying] = useState<boolean>(!prefersReduced);
  const [audioOn, setAudioOn] = useState<boolean>(false);
  const [waxHint, setWaxHint] = useState<string | null>(null);

  const [boundary, setBoundary] = useState<BoundaryType>('rigid');
  const [reflectPlaying, setReflectPlaying] = useState<boolean>(!prefersReduced);
  const pulseProgressRef = useRef<number>(0.25);

  const t2WrapRef = useRef<HTMLDivElement | null>(null);
  const t2CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const beatScrollRef = useRef<number>(0);

  // Clean Web Audio API Beat Synthesizer (Strictly off unless explicitly toggled by user!)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const stopAudioCleanly = () => {
    try {
      const ctx = audioCtxRef.current;
      const gain = masterGainRef.current;
      if (gain && ctx) {
        gain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
      }
      setTimeout(() => {
        try {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          ctx?.close();
        } catch {
          /* ignore cleanup errors */
        }
        osc1Ref.current = null;
        osc2Ref.current = null;
        masterGainRef.current = null;
        audioCtxRef.current = null;
      }, 45);
    } catch {
      /* ignore */
    }
    setAudioOn(false);
  };

  const toggleBeatAudio = () => {
    if (audioOn) {
      stopAudioCleanly();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.value = 0.05;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sine';
      o2.type = 'sine';
      o1.frequency.value = f1Hz;
      o2.frequency.value = f2Hz;
      o1.connect(gain);
      o2.connect(gain);
      gain.connect(ctx.destination);
      o1.start();
      o2.start();
      audioCtxRef.current = ctx;
      osc1Ref.current = o1;
      osc2Ref.current = o2;
      masterGainRef.current = gain;
      setAudioOn(true);
    } catch {
      setAudioOn(false);
    }
  };

  // Update active Web Audio frequencies dynamically
  useEffect(() => {
    const ctx = audioCtxRef.current;
    if (audioOn && ctx && osc1Ref.current && osc2Ref.current) {
      osc1Ref.current.frequency.setTargetAtTime(f1Hz, ctx.currentTime, 0.02);
      osc2Ref.current.frequency.setTargetAtTime(f2Hz, ctx.currentTime, 0.02);
    }
  }, [audioOn, f1Hz, f2Hz]);

  // Shut off audio cleanly on tab leave or component unmount
  useEffect(() => {
    if (activeTab !== 'beats_reflect' || t2Sub !== 'beats') {
      if (audioOn) stopAudioCleanly();
    }
  }, [activeTab, t2Sub]);

  useEffect(() => {
    return () => {
      stopAudioCleanly();
    };
  }, []);

  const beatFreq = Math.abs(f1Hz - f2Hz);
  const beatPeriod = beatFreq > 0 ? 1 / beatFreq : Infinity;
  const carrierAvg = (f1Hz + f2Hz) / 2;

  // Tab 2 Canvas Loop (Acoustic Beats & Boundary Reflection)
  useEffect(() => {
    if (activeTab !== 'beats_reflect') return;
    const wrap = t2WrapRef.current;
    const canvas = t2CanvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawTab2 = (dtSec: number, advance: boolean) => {
      const w = wrap.clientWidth || 720;
      const isNarrow = w < 640;
      const h = t2Sub === 'beats' ? (isNarrow ? 390 : 380) : 330;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(12, 12, w - 24, h - 24, 12);
      ctx.fill();
      ctx.stroke();

      if (t2Sub === 'beats') {
        if (advance && beatsPlaying) {
          beatScrollRef.current += dtSec * 0.42;
        }
        const tOffset = beatScrollRef.current;
        const winSec = 1.0; // Display 1.0 second window clearly!

        const gx0 = 28;
        const gw = w - 56;
        const topMidY = 98;
        const topAmp = 34;
        const botMidY = h * 0.69;
        const botAmp = 64;

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`COMPONENT WAVES: y₁ (${f1Hz} Hz Cyan) & y₂ (${f2Hz} Hz Amber)`, 24, 34);

        // Top Oscilloscope: y1 + y2 individually (visually scaled carrier ~26 Hz for crisp cycle legibility, true beat diff!)
        const visRatio = 0.14;
        const f1Vis = f1Hz * visRatio;
        const f2Vis = f1Vis + (f2Hz - f1Hz); // Exact beat frequency difference preserved in 1.0 s window!

        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(gx0, topMidY);
        ctx.lineTo(gx0 + gw, topMidY);
        ctx.stroke();

        const steps = 260;
        for (const [freqV, col] of [
          [f1Vis, '#22d3ee'],
          [f2Vis, 'rgba(245,158,11,0.85)'],
        ] as const) {
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const tau = tOffset + (winSec * i) / steps;
            const val = Math.cos(2 * Math.PI * freqV * tau);
            const px = gx0 + (gw * i) / steps;
            const py = topMidY - val * topAmp;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.7;
          ctx.stroke();
        }

        // Bottom Oscilloscope: Superposed Beat Resultant y1 + y2 + Dashed Envelope
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          `RESULTANT SUPERPOSITION (y₁ + y₂) • ν_beat = ${beatFreq} Hz IN 1.0 s WINDOW`,
          24,
          botMidY - botAmp - 16,
        );

        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(gx0, botMidY);
        ctx.lineTo(gx0 + gw, botMidY);
        ctx.stroke();

        // Dashed Envelope (+ and -)
        for (const sign of [1, -1]) {
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const tau = tOffset + (winSec * i) / steps;
            const env = Math.abs(Math.cos(Math.PI * (f1Hz - f2Hz) * tau));
            const px = gx0 + (gw * i) / steps;
            const py = botMidY - sign * env * botAmp;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Resultant high-frequency wave
        ctx.beginPath();
        for (let i = 0; i <= 320; i++) {
          const tau = tOffset + (winSec * i) / 320;
          const res = 0.5 * (Math.cos(2 * Math.PI * f1Vis * tau) + Math.cos(2 * Math.PI * f2Vis * tau));
          const px = gx0 + (gw * i) / 320;
          const py = botMidY - res * botAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Live waxing/waning badge on bottom left
        const curEnv = Math.abs(Math.cos(Math.PI * (f1Hz - f2Hz) * (tOffset + winSec * 0.5)));
        const isWax = curEnv > 0.65;
        ctx.fillStyle = isWax ? '#6ee7b7' : '#fda4af';
        ctx.font = '800 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          beatFreq === 0
            ? 'UNISON (0 Hz Beats — Constant Loudness)'
            : `${isWax ? '🔊 WAXING (MAX LOUDNESS)' : '🔇 WANING (QUIET DIP)'} • T_beat = ${beatPeriod.toFixed(2)} s`,
          w * 0.5,
          h - 24,
        );
      } else {
        // === SUB-MODE B: WAVE REFLECTION LAB (RIGID vs. FREE RING) ===
        if (advance && reflectPlaying) {
          pulseProgressRef.current += dtSec * 0.56;
          if (pulseProgressRef.current > 1.92) {
            pulseProgressRef.current = 0.12;
          }
        }
        const cPos = pulseProgressRef.current;

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          boundary === 'rigid'
            ? 'RIGID FIXED WALL REFLECTION: CREST → TROUGH (Δφ = π RAD FLIP)'
            : 'FRICTIONLESS FREE RING REFLECTION: CREST → CREST (Δφ = 0 PHASE CHANGE)',
          24,
          34,
        );

        const x0 = 36;
        const spanW = w - 82;
        const baseY = h * 0.56;
        const pulseAmp = 68;
        const sigma = 0.082;

        ctx.strokeStyle = '#334155';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x0, baseY);
        ctx.lineTo(x0 + spanW, baseY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw boundary post
        if (boundary === 'rigid') {
          ctx.fillStyle = '#64748b';
          ctx.fillRect(x0 + spanW, baseY - 88, 12, 176);
        } else {
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(x0 + spanW, baseY - 94);
          ctx.lineTo(x0 + spanW, baseY + 94);
          ctx.stroke();
        }

        const evalPulseY = (u: number): number => {
          const inc = Math.exp(-Math.pow(u - cPos, 2) / (2 * sigma * sigma));
          const signRef = boundary === 'rigid' ? -1 : 1;
          const ref = signRef * Math.exp(-Math.pow(2 - u - cPos, 2) / (2 * sigma * sigma));
          return (inc + ref) * pulseAmp;
        };

        // Beaded string curve
        ctx.beginPath();
        const segs = 120;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const px = x0 + u * spanW;
          const py = baseY - evalPulseY(u);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = cPos > 1.0 && boundary === 'rigid' ? '#fb7185' : '#22d3ee';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Free ring / fixed pin on right boundary
        const endDisp = evalPulseY(1.0);
        if (boundary === 'free') {
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(x0 + spanW, baseY - endDisp, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(x0 + spanW, baseY, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = cPos < 1.0 ? '#38bdf8' : boundary === 'rigid' ? '#fda4af' : '#6ee7b7';
        ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          cPos < 1.0
            ? 'INCIDENT CREST TRAVELLING RIGHTWARD →'
            : boundary === 'rigid'
              ? '← REFLECTED INVERTED TROUGH (π PHASE FLIP!)'
              : '← REFLECTED UPRIGHT CREST (0 PHASE SHIFT • 2a AT RING!)',
          w * 0.5,
          h - 24,
        );
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(() => drawTab2(0, false));
    ro.observe(wrap);

    const activePlay = t2Sub === 'beats' ? beatsPlaying : reflectPlaying;
    if (!activePlay) {
      drawTab2(0, false);
      return () => ro.disconnect();
    }

    const tick = (ts: number) => {
      const dt = Math.min(0.036, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      drawTab2(dt, true);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, t2Sub, f1Hz, f2Hz, beatsPlaying, beatFreq, beatPeriod, boundary, reflectPlaying]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Standing Waves, Organ Pipes &amp; Live Acoustic Beats Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 14 • Stretched String, Open/Closed Pipe Harmonics, Travelling Component Waves, Beats &amp; Boundary Reflection
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('standing')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'standing'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Standing Waves &amp; Organ Pipes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('beats_reflect')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'beats_reflect'
                ? 'bg-emerald-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Acoustic Beats &amp; Reflection Lab
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: STANDING WAVES & ORGAN PIPES
         ===================================================================== */}
      {activeTab === 'standing' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Resonator Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { k: 'string', lbl: 'Stretched String (N–N)' },
                { k: 'open', lbl: 'Open Organ Pipe (A–A • All Harmonics)' },
                { k: 'closed', lbl: 'Closed Organ Pipe (N–A • Odd Harmonics Only)' },
              ] as const
            ).map((r) => (
              <button
                key={r.k}
                type="button"
                onClick={() => switchResonator(r.k)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  resonator === r.k
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                {r.lbl}
              </button>
            ))}
          </div>

          {/* Harmonics & Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
            <div className="lg:col-span-5 flex flex-wrap gap-1.5">
              {(resonator === 'closed' ? CLOSED_HARMONICS : ALL_HARMONICS).map((hNum) => (
                <button
                  key={hNum}
                  type="button"
                  onClick={() => setHarmonicNum(hNum)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono border cursor-pointer ${
                    harmonicNum === hNum
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {resonator === 'closed' ? `${hNum}ν₁` : `${ordinalLabel(hNum)}`}
                </button>
              ))}
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Length L</span>
                  <span className="text-cyan-300 font-bold">{lengthM.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min={0.25}
                  max={1.5}
                  step={0.05}
                  value={lengthM}
                  onChange={(e) => setLengthM(Number(e.target.value))}
                  aria-label="Resonator length L in meters"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {resonator === 'string' ? (
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">Tension T</span>
                    <span className="text-amber-300 font-bold">{tensionN} N</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={tensionN}
                    onChange={(e) => setTensionN(Number(e.target.value))}
                    aria-label="String tension T in Newtons"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              ) : (
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">Air Temp T</span>
                    <span className="text-amber-300 font-bold">{airTempC}°C</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={1}
                    value={airTempC}
                    onChange={(e) => setAirTempC(Number(e.target.value))}
                    aria-label="Air temperature in Celsius"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-3 flex flex-wrap gap-1.5 justify-end">
              <button
                type="button"
                onClick={() => setSlowMo((s) => !s)}
                className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                  slowMo ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                0.25×
              </button>
              <button
                type="button"
                onClick={() => setT1Playing((p) => !p)}
                className="px-3 py-1 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
              >
                {t1Playing ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>

          {/* Toggle Pills Row */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowComponents((s) => !s)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                showComponents
                  ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              Show Component Travelling Waves (y₁ + y₂)
            </button>
            <button
              type="button"
              onClick={() => setShowMarkers((s) => !s)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                showMarkers
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              Mark Nodes (N) &amp; Antinodes (A)
            </button>
          </div>

          {resonator === 'closed' && (
            <div className="rounded-xl bg-amber-500/15 border border-amber-400/50 px-3.5 py-2 text-xs font-medium text-amber-200">
              <strong>N–A Boundary Physics:</strong> Even harmonics (2ν₁, 4ν₁…) are strictly forbidden in a Closed Organ Pipe because the closed base forces a Displacement Node while the open mouth forces an Antinode!
            </div>
          )}

          {/* Canvas Container */}
          <div ref={t1WrapRef} className="w-full min-w-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <canvas ref={t1CanvasRef} className="block w-full" />
          </div>

          {/* Live Telemetry */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5 col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Mode</div>
              <div className="text-xs font-bold font-mono text-emerald-300 mt-0.5">{t1Physics.modeLabel}</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Wave Speed v</div>
              <div className="text-sm font-bold font-mono text-cyan-300 mt-0.5">{t1Physics.waveSpeed.toFixed(1)} m/s</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Wavelength λ_n</div>
              <div className="text-sm font-bold font-mono text-amber-300 mt-0.5">{t1Physics.lambdaM.toFixed(2)} m</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Frequency ν_n</div>
              <div className="text-sm font-bold font-mono text-sky-300 mt-0.5">{t1Physics.freqHz.toFixed(1)} Hz</div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Nodes / Antinodes</div>
              <div className="text-sm font-bold font-mono text-rose-300 mt-0.5">
                {t1Physics.nodes} N / {t1Physics.antinodes} A
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: ACOUSTIC BEATS & WAVE REFLECTION LAB
         ===================================================================== */}
      {activeTab === 'beats_reflect' && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT2Sub('beats')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'beats' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Acoustic Beats (|ν₁ − ν₂|)
              </button>
              <button
                type="button"
                onClick={() => setT2Sub('reflect')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'reflect' ? 'bg-emerald-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Wave Reflection Lab (Rigid vs. Free Ring)
              </button>
            </div>

            {t2Sub === 'beats' ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={toggleBeatAudio}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    audioOn
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-cyan-400'
                  }`}
                >
                  {audioOn ? '🔊 Listen to Beats (Playing)' : '🔇 Sound Off • Listen to Beats'}
                </button>
                <button
                  type="button"
                  onClick={() => setBeatsPlaying((p) => !p)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
                >
                  {beatsPlaying ? 'Pause' : 'Play'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  pulseProgressRef.current = 0.12;
                  setReflectPlaying(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
              >
                Send Gaussian Pulse
              </button>
            )}
          </div>

          {t2Sub === 'beats' ? (
            <div className="space-y-3">
              {/* 4 Beats Presets */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setF1Hz(256);
                    setF2Hz(258);
                    setWaxHint(null);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400 cursor-pointer"
                >
                  Crisp 2 Hz Beats (256 &amp; 258 Hz)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setF1Hz(256);
                    setF2Hz(262);
                    setWaxHint(null);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400 cursor-pointer"
                >
                  Fast 6 Hz Beats (256 &amp; 262 Hz)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setF1Hz(256);
                    setF2Hz(256);
                    setWaxHint(null);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-emerald-300 hover:border-emerald-400 cursor-pointer"
                >
                  Exact Unison (0 Hz Beats)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setF1Hz(256);
                    setF2Hz(257);
                    setWaxHint('Wax-Loaded Fork 2 lowered pitch from 260 → 257 Hz, shrinking beats from 4 Hz → 1 Hz (proving ν₂ started ABOVE 256 Hz!).');
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-rose-300 hover:border-rose-400 cursor-pointer"
                >
                  Wax-Loaded Fork Test (260 → 257 Hz)
                </button>
              </div>

              {waxHint && (
                <div className="rounded-xl bg-amber-500/15 border border-amber-400/50 px-3.5 py-2 text-xs text-amber-200">
                  {waxHint}
                </div>
              )}

              {/* Frequency Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">Fork 1 (ν₁)</span>
                    <span className="text-cyan-300 font-bold">{f1Hz} Hz</span>
                  </div>
                  <input
                    type="range"
                    min={220}
                    max={440}
                    step={1}
                    value={f1Hz}
                    onChange={(e) => setF1Hz(Number(e.target.value))}
                    aria-label="Fork 1 frequency nu1 in Hz"
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">Fork 2 (ν₂)</span>
                    <span className="text-amber-300 font-bold">{f2Hz} Hz</span>
                  </div>
                  <input
                    type="range"
                    min={220}
                    max={440}
                    step={1}
                    value={f2Hz}
                    onChange={(e) => setF2Hz(Number(e.target.value))}
                    aria-label="Fork 2 frequency nu2 in Hz"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setBoundary('rigid');
                  pulseProgressRef.current = 0.12;
                  setReflectPlaying(true);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  boundary === 'rigid'
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                Rigid Wall (Fixed End — π Reversal)
              </button>
              <button
                type="button"
                onClick={() => {
                  setBoundary('free');
                  pulseProgressRef.current = 0.12;
                  setReflectPlaying(true);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  boundary === 'free'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                Frictionless Ring (Free End — 0 Phase Change)
              </button>
            </div>
          )}

          {/* Canvas Container */}
          <div ref={t2WrapRef} className="w-full min-w-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <canvas ref={t2CanvasRef} className="block w-full" />
          </div>

          {t2Sub === 'beats' && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Fork 1 (ν₁)</div>
                <div className="text-sm font-bold font-mono text-cyan-300 mt-0.5">{f1Hz} Hz</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Fork 2 (ν₂)</div>
                <div className="text-sm font-bold font-mono text-amber-300 mt-0.5">{f2Hz} Hz</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Beat Freq |ν₁ − ν₂|</div>
                <div className="text-sm font-bold font-mono text-emerald-300 mt-0.5">{beatFreq} Hz</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Beat Period T_b</div>
                <div className="text-sm font-bold font-mono text-sky-300 mt-0.5">
                  {Number.isFinite(beatPeriod) ? `${beatPeriod.toFixed(2)} s` : '∞ (Unison)'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5 col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Carrier Avg</div>
                <div className="text-sm font-bold font-mono text-rose-300 mt-0.5">{carrierAvg.toFixed(1)} Hz</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
