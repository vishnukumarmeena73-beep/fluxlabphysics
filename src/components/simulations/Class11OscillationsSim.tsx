import React, { useEffect, useMemo, useRef, useState } from 'react';

type OscTab = 'shm' | 'pendulum_springs';
type EnergyViewMode = 'well_x' | 'time_2f';
type Tab2SubMode = 'pendulum' | 'springs';

const OSC_MASS_KG = 2.0;

interface ShmTelemetry {
  tSec: number;
  x: number;
  v: number;
  a: number;
  ke: number;
  pe: number;
  totalE: number;
}

export const Class11OscillationsSim: React.FC = () => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [activeTab, setActiveTab] = useState<OscTab>('shm');

  // === TAB 1: SHM PHASOR, X-V-A SCOPE & ENERGY WELL ===
  const [amp, setAmp] = useState<number>(1.4);
  const [omega, setOmega] = useState<number>(2.5);
  const [phiDeg, setPhiDeg] = useState<number>(0);
  const [showX, setShowX] = useState<boolean>(true);
  const [showV, setShowV] = useState<boolean>(true);
  const [showA, setShowA] = useState<boolean>(true);
  const [energyView, setEnergyView] = useState<EnergyViewMode>('well_x');
  const [shmPlaying, setShmPlaying] = useState<boolean>(!prefersReduced);

  const shmTimeRef = useRef<number>(0);
  const shmWrapRef = useRef<HTMLDivElement | null>(null);
  const shmCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [shmTelem, setShmTelem] = useState<ShmTelemetry>(() => {
    const k = OSC_MASS_KG * 2.5 * 2.5;
    const tot = 0.5 * k * 1.4 * 1.4;
    return { tSec: 0, x: 1.4, v: 0, a: -2.5 * 2.5 * 1.4, ke: 0, pe: tot, totalE: tot };
  });

  // === TAB 2: PENDULUM (g_eff) & SPRING COMBINATIONS ===
  const [t2Sub, setT2Sub] = useState<Tab2SubMode>('pendulum');
  const [pendLength, setPendLength] = useState<number>(0.994);
  const [pendMass, setPendMass] = useState<number>(1.5);
  const [pendAngleDeg, setPendAngleDeg] = useState<number>(12);
  const [gEff, setGEff] = useState<number>(9.806);
  const [pendLabel, setPendLabel] = useState<string>('Seconds Pendulum (Earth)');
  const [t2Playing, setT2Playing] = useState<boolean>(!prefersReduced);

  const [k1, setK1] = useState<number>(40);
  const [k2, setK2] = useState<number>(20);
  const [springMass, setSpringMass] = useState<number>(1.5);

  const t2TimeRef = useRef<number>(0);
  const t2WrapRef = useRef<HTMLDivElement | null>(null);
  const t2CanvasRef = useRef<HTMLCanvasElement | null>(null);

  const shmConstants = useMemo(() => {
    const phiRad = (phiDeg * Math.PI) / 180;
    const period = (2 * Math.PI) / omega;
    const kEff = OSC_MASS_KG * omega * omega;
    const vMax = omega * amp;
    const aMax = omega * omega * amp;
    const totalE = 0.5 * kEff * amp * amp;
    return { phiRad, period, kEff, vMax, aMax, totalE };
  }, [amp, omega, phiDeg]);

  // Preset triggers for Tab 1
  const applyShmPreset = (mode: 'cos' | 'sin' | 'eqE' | 'stiff') => {
    if (mode === 'cos') {
      setAmp(1.4);
      setOmega(2.5);
      setPhiDeg(0);
      shmTimeRef.current = 0;
      setShmPlaying(!prefersReduced);
    } else if (mode === 'sin') {
      setAmp(1.4);
      setOmega(2.5);
      setPhiDeg(-90);
      shmTimeRef.current = 0;
      setShmPlaying(!prefersReduced);
    } else if (mode === 'eqE') {
      const a = 1.4;
      const w = 2.5;
      setAmp(a);
      setOmega(w);
      setPhiDeg(0);
      setEnergyView('well_x');
      shmTimeRef.current = Math.PI / (4 * w); // cos(pi/4) = +1/sqrt(2)
      setShmPlaying(false);
    } else {
      setAmp(1.2);
      setOmega(4.0);
      setPhiDeg(0);
      shmTimeRef.current = 0;
      setShmPlaying(!prefersReduced);
    }
  };

  // Sync immediate telemetry snapshot whenever sliders or paused time changes
  const computeShmSnapshot = (t: number): ShmTelemetry => {
    const theta = omega * t + shmConstants.phiRad;
    const x = amp * Math.cos(theta);
    const v = -omega * amp * Math.sin(theta);
    const a = -omega * omega * x;
    const pe = 0.5 * shmConstants.kEff * x * x;
    const ke = 0.5 * OSC_MASS_KG * v * v;
    return { tSec: t, x, v, a, ke, pe, totalE: shmConstants.totalE };
  };

  useEffect(() => {
    setShmTelem(computeShmSnapshot(shmTimeRef.current));
  }, [amp, omega, phiDeg, shmPlaying]);

  // Tab 1 Canvas Animation & Render
  useEffect(() => {
    if (activeTab !== 'shm') return;
    const wrap = shmWrapRef.current;
    const canvas = shmCanvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let uiTimer = 0;

    const drawTab1 = (dtSec: number, advance: boolean) => {
      if (advance) {
        shmTimeRef.current += dtSec;
      }
      const t = shmTimeRef.current;
      const snap = computeShmSnapshot(t);

      const w = wrap.clientWidth || 720;
      const isNarrow = w < 640;
      const h = isNarrow ? 700 : 440;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      const leftRect = isNarrow
        ? { x: 14, y: 12, w: w - 28, h: 256 }
        : { x: 16, y: 16, w: Math.round(w * 0.43), h: h - 32 };
      const topRightRect = isNarrow
        ? { x: 14, y: 280, w: w - 28, h: 198 }
        : { x: leftRect.x + leftRect.w + 16, y: 16, w: w - (leftRect.x + leftRect.w + 32), h: 198 };
      const botRightRect = isNarrow
        ? { x: 14, y: 490, w: w - 28, h: 198 }
        : {
            x: leftRect.x + leftRect.w + 16,
            y: 226,
            w: w - (leftRect.x + leftRect.w + 32),
            h: h - 242,
          };

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // === LEFT PANEL: REFERENCE CIRCLE + PROJECTED SPRING-BLOCK ===
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(leftRect.x, leftRect.y, leftRect.w, leftRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('UCM REFERENCE CIRCLE → SPRING-BLOCK SHM', leftRect.x + 14, leftRect.y + 20);

      const cx = leftRect.x + leftRect.w * 0.54;
      const cy = leftRect.y + leftRect.h * 0.42;
      const maxRad = Math.min(leftRect.w * 0.31, leftRect.h * 0.28);
      const radPx = maxRad * (0.45 + 0.55 * ((amp - 0.5) / 1.5));

      // Outer reference axes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - maxRad - 16, cy);
      ctx.lineTo(cx + maxRad + 16, cy);
      ctx.moveTo(cx, cy - maxRad - 14);
      ctx.lineTo(cx, cy + maxRad + 14);
      ctx.stroke();

      // Circle perimeter
      ctx.strokeStyle = '#1e40af';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
      ctx.stroke();

      const theta = omega * t + shmConstants.phiRad;
      const thetaMod = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const px = cx + radPx * Math.cos(theta);
      const py = cy - radPx * Math.sin(theta);

      // Angle sector highlight (counter-clockwise 0 -> -thetaMod)
      ctx.fillStyle = 'rgba(56,189,248,0.12)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radPx * 0.35, 0, -thetaMod, true);
      ctx.closePath();
      ctx.fill();

      // Phasor Arm
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Vertical dashed projection line down onto Horizontal Spring Track
      const trackY = leftRect.y + leftRect.h - 46;
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, trackY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Spring-block wall and base track
      const wallX = leftRect.x + 22;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(wallX, trackY - 22);
      ctx.lineTo(wallX, trackY + 14);
      ctx.lineTo(leftRect.x + leftRect.w - 18, trackY + 14);
      ctx.stroke();

      // Mean x = 0 tick
      ctx.strokeStyle = '#64748b';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, trackY - 18);
      ctx.lineTo(cx, trackY + 14);
      ctx.stroke();
      ctx.setLineDash([]);

      // Block body centered horizontally at px!
      const blockW = 24;
      const blockH = 22;
      const blockLeft = px - blockW * 0.5;
      // Spring zig-zag coils between wallX and blockLeft
      const coils = 8;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wallX, trackY + 1);
      const span = Math.max(12, blockLeft - wallX);
      for (let ci = 1; ci < coils; ci++) {
        const sx = wallX + (span * ci) / coils;
        const sy = trackY + 1 + (ci % 2 === 0 ? -7 : 7);
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(blockLeft, trackY + 1);
      ctx.stroke();

      ctx.fillStyle = '#0ea5e9';
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(blockLeft, trackY - 10, blockW, blockH, 4);
      ctx.fill();
      ctx.stroke();

      // Velocity & acceleration arrows attached to block
      if (Math.abs(snap.v) > 0.08) {
        const vDir = snap.v > 0 ? 1 : -1;
        const vLen = Math.min(34, (Math.abs(snap.v) / Math.max(0.1, shmConstants.vMax)) * 32);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px, trackY - 17);
        ctx.lineTo(px + vDir * vLen, trackY - 17);
        ctx.stroke();
      }
      if (Math.abs(snap.a) > 0.2) {
        const aDir = snap.a > 0 ? 1 : -1;
        const aLen = Math.min(34, (Math.abs(snap.a) / Math.max(0.1, shmConstants.aMax)) * 32);
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px, trackY - 25);
        ctx.lineTo(px + aDir * aLen, trackY - 25);
        ctx.stroke();
      }

      const normDeg = (((theta * 180) / Math.PI) % 360 + 360) % 360;
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`θ = ${normDeg.toFixed(0)}°   •   x = ${snap.x >= 0 ? '+' : ''}${snap.x.toFixed(2)} m`, cx, leftRect.y + leftRect.h - 11);

      // === TOP RIGHT: SCROLLING X, V, A SCOPE ===
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(topRightRect.x, topRightRect.y, topRightRect.w, topRightRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('LIVE WAVEFORMS (x: Cyan  •  v: Emerald +π/2  •  a: Rose +π)', topRightRect.x + 14, topRightRect.y + 20);

      const sx0 = topRightRect.x + 18;
      const sw = topRightRect.w - 36;
      const syMid = topRightRect.y + 108;
      const waveAmpPx = 56;
      const windowSec = 4.5;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx0, syMid);
      ctx.lineTo(sx0 + sw, syMid);
      ctx.stroke();

      const drawWave = (
        evalNorm: (tau: number) => number,
        strokeCol: string,
        visible: boolean,
      ) => {
        if (!visible) return;
        ctx.beginPath();
        const steps = 110;
        for (let i = 0; i <= steps; i++) {
          const tau = t - windowSec * (1 - i / steps);
          const yNorm = evalNorm(tau);
          const wx = sx0 + (sw * i) / steps;
          const wy = syMid - yNorm * waveAmpPx;
          if (i === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        const dotY = syMid - evalNorm(t) * waveAmpPx;
        ctx.fillStyle = strokeCol;
        ctx.beginPath();
        ctx.arc(sx0 + sw, dotY, 4, 0, Math.PI * 2);
        ctx.fill();
      };

      drawWave((tau) => Math.cos(omega * tau + shmConstants.phiRad), '#22d3ee', showX);
      drawWave((tau) => -Math.sin(omega * tau + shmConstants.phiRad), '#34d399', showV);
      drawWave((tau) => -Math.cos(omega * tau + shmConstants.phiRad), '#fb7185', showA);

      // === BOTTOM RIGHT: DUAL-MODE ENERGY ANALYZER ===
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(botRightRect.x, botRightRect.y, botRightRect.w, botRightRect.h, 12);
      ctx.fill();
      ctx.stroke();

      const ex0 = botRightRect.x + 28;
      const ew = botRightRect.w - 48;
      const eyBot = botRightRect.y + botRightRect.h - 28;
      const eh = botRightRect.h - 68;

      if (energyView === 'well_x') {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PARABOLIC ENERGY WELL E(x)  •  CROSSINGS AT ±A/√2', botRightRect.x + 14, botRightRect.y + 20);

        // Axes
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ex0, eyBot);
        ctx.lineTo(ex0 + ew, eyBot);
        ctx.moveTo(ex0 + ew * 0.5, eyBot);
        ctx.lineTo(ex0 + ew * 0.5, eyBot - eh - 6);
        ctx.stroke();

        // Constant E line
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(ex0 + 8, eyBot - eh);
        ctx.lineTo(ex0 + ew - 8, eyBot - eh);
        ctx.stroke();
        ctx.setLineDash([]);

        // Equal energy markers +-A/sqrt(2)
        const crossOffset = (ew * 0.44) / Math.SQRT2;
        for (const sign of [-1, 1]) {
          const cxMark = ex0 + ew * 0.5 + sign * crossOffset;
          ctx.strokeStyle = 'rgba(251,191,36,0.45)';
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(cxMark, eyBot);
          ctx.lineTo(cxMark, eyBot - eh * 0.5);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // U(x) Amber parabola & K(x) Cyan inverted parabola
        const drawParabola = (isPot: boolean, col: string) => {
          ctx.beginPath();
          const steps = 60;
          for (let i = 0; i <= steps; i++) {
            const u = -1 + (2 * i) / steps; // x / A in -1..1
            const pxPlot = ex0 + ew * 0.5 + u * (ew * 0.44);
            const normE = isPot ? u * u : 1 - u * u;
            const pyPlot = eyBot - normE * eh;
            if (i === 0) ctx.moveTo(pxPlot, pyPlot);
            else ctx.lineTo(pxPlot, pyPlot);
          }
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        };
        drawParabola(true, '#fbbf24');
        drawParabola(false, '#22d3ee');

        // Instantaneous moving beads on U and K
        const uCur = snap.x / Math.max(0.01, amp);
        const curX = ex0 + ew * 0.5 + uCur * (ew * 0.44);
        const curUy = eyBot - uCur * uCur * eh;
        const curKy = eyBot - (1 - uCur * uCur) * eh;

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(curX, curUy, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(curX, curKy, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('−A/√2', ex0 + ew * 0.5 - crossOffset, eyBot + 14);
        ctx.fillText('0', ex0 + ew * 0.5, eyBot + 14);
        ctx.fillText('+A/√2', ex0 + ew * 0.5 + crossOffset, eyBot + 14);
      } else {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ENERGY OSCILLATES AT 2ν (TWO PEAKS PER PERIOD T!)', botRightRect.x + 14, botRightRect.y + 20);

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ex0, eyBot);
        ctx.lineTo(ex0 + ew, eyBot);
        ctx.stroke();

        // Flat E line
        ctx.strokeStyle = '#34d399';
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(ex0, eyBot - eh);
        ctx.lineTo(ex0 + ew, eyBot - eh);
        ctx.stroke();
        ctx.setLineDash([]);

        const drawEnergyWave = (isPot: boolean, col: string) => {
          ctx.beginPath();
          const steps = 110;
          for (let i = 0; i <= steps; i++) {
            const tau = t - windowSec * (1 - i / steps);
            const th = omega * tau + shmConstants.phiRad;
            const val = isPot ? Math.cos(th) * Math.cos(th) : Math.sin(th) * Math.sin(th);
            const pxPlot = ex0 + (ew * i) / steps;
            const pyPlot = eyBot - val * eh;
            if (i === 0) ctx.moveTo(pxPlot, pyPlot);
            else ctx.lineTo(pxPlot, pyPlot);
          }
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        };
        drawEnergyWave(true, '#fbbf24');
        drawEnergyWave(false, '#22d3ee');

        ctx.fillStyle = '#fbbf24';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PE = cos²(ωt)   •   KE = sin²(ωt)   •   Freq = 2ν', ex0 + ew * 0.5, eyBot + 15);
      }

      ctx.restore();

      if (advance) {
        uiTimer += dtSec;
        if (uiTimer > 0.09) {
          uiTimer = 0;
          setShmTelem(snap);
        }
      }
    };

    const ro = new ResizeObserver(() => drawTab1(0, false));
    ro.observe(wrap);

    if (!shmPlaying) {
      drawTab1(0, false);
      return () => ro.disconnect();
    }

    const tick = (ts: number) => {
      const dt = Math.min(0.036, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      drawTab1(dt, true);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, amp, omega, phiDeg, showX, showV, showA, energyView, shmPlaying, shmConstants]);

  // Tab 2 Physics Computations
  const pendMetrics = useMemo(() => {
    const theta0Rad = (pendAngleDeg * Math.PI) / 180;
    const isFreeFall = gEff <= 0.01;
    const periodSmall = isFreeFall ? Infinity : 2 * Math.PI * Math.sqrt(pendLength / gEff);
    const exactFactor = 1 + (theta0Rad * theta0Rad) / 16;
    const periodExact = isFreeFall ? Infinity : periodSmall * exactFactor;
    const omegaPend = isFreeFall ? 0 : Math.sqrt(gEff / pendLength);
    return { theta0Rad, isFreeFall, periodSmall, periodExact, omegaPend };
  }, [pendLength, pendAngleDeg, gEff]);

  const springCombo = useMemo(() => {
    const kp = k1 + k2;
    const ks = (k1 * k2) / (k1 + k2);
    const omegaP = Math.sqrt(kp / springMass);
    const omegaS = Math.sqrt(ks / springMass);
    const tp = (2 * Math.PI) / omegaP;
    const ts = (2 * Math.PI) / omegaS;
    return { kp, ks, omegaP, omegaS, tp, ts, ratio: ts / tp };
  }, [k1, k2, springMass]);

  // Tab 2 Canvas Animation & Render
  useEffect(() => {
    if (activeTab !== 'pendulum_springs') return;
    const wrap = t2WrapRef.current;
    const canvas = t2CanvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawTab2 = (dtSec: number, advance: boolean) => {
      if (advance && t2Playing) {
        t2TimeRef.current += dtSec;
      }
      const t = t2TimeRef.current;

      const w = wrap.clientWidth || 720;
      const isNarrow = w < 640;
      const h = isNarrow ? 550 : 385;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      const leftBox = isNarrow
        ? { x: 14, y: 12, w: w - 28, h: 254 }
        : { x: 16, y: 16, w: Math.round(w * 0.49), h: h - 32 };
      const rightBox = isNarrow
        ? { x: 14, y: 278, w: w - 28, h: 258 }
        : { x: leftBox.x + leftBox.w + 16, y: 16, w: w - (leftBox.x + leftBox.w + 32), h: h - 32 };

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      if (t2Sub === 'pendulum') {
        // Left: Live Pendulum Swing + Force Vectors
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(leftBox.x, leftBox.y, leftBox.w, leftBox.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`SIMPLE PENDULUM (${pendLabel.toUpperCase()})`, leftBox.x + 14, leftBox.y + 20);

        const pivotX = leftBox.x + leftBox.w * 0.5;
        const pivotY = leftBox.y + 42;
        const stringPx = 68 + ((pendLength - 0.25) / 2.25) * Math.min(125, leftBox.h - 118);

        // Pivot Ceiling
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pivotX - 48, pivotY);
        ctx.lineTo(pivotX + 48, pivotY);
        ctx.stroke();

        // Mean dashed line
        ctx.strokeStyle = '#334155';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(pivotX, pivotY + stringPx + 22);
        ctx.stroke();
        ctx.setLineDash([]);

        const thetaCur = pendMetrics.isFreeFall
          ? pendMetrics.theta0Rad
          : pendMetrics.theta0Rad * Math.cos(pendMetrics.omegaPend * t);
        const bobX = pivotX + stringPx * Math.sin(thetaCur);
        const bobY = pivotY + stringPx * Math.cos(thetaCur);

        // String
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(bobX, bobY);
        ctx.stroke();

        // Vectors when gEff > 0
        if (!pendMetrics.isFreeFall) {
          const gScale = Math.min(44, 18 + gEff * 1.6);
          // Weight m*gEff down
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(bobX, bobY);
          ctx.lineTo(bobX, bobY + gScale);
          ctx.stroke();

          // Tension upward along string
          ctx.strokeStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(bobX, bobY);
          ctx.lineTo(bobX - Math.sin(thetaCur) * gScale * 0.9, bobY - Math.cos(thetaCur) * gScale * 0.9);
          ctx.stroke();

          // Tangential restoring force (-mg sin theta)
          const fTang = -Math.sin(thetaCur) * gScale * 1.15;
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(bobX, bobY);
          ctx.lineTo(bobX + Math.cos(thetaCur) * fTang, bobY - Math.sin(thetaCur) * fTang);
          ctx.stroke();
        }

        const bobRad = 8 + (pendMass - 0.5) * 2.1;
        ctx.fillStyle = pendMetrics.isFreeFall ? '#f59e0b' : '#22d3ee';
        ctx.beginPath();
        ctx.arc(bobX, bobY, bobRad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = '#6ee7b7';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          pendMetrics.isFreeFall
            ? 'g_eff = 0 ⇒ Zero Restoring Torque (T = ∞)'
            : `Bob Mass m = ${pendMass.toFixed(1)} kg  •  T INDEPENDENT OF m ✓`,
          leftBox.x + leftBox.w * 0.5,
          leftBox.y + leftBox.h - 12,
        );

        // Right: T^2 vs L Plot
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(rightBox.x, rightBox.y, rightBox.w, rightBox.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PENDULUM LINEARITY LAW: T² vs. LENGTH L', rightBox.x + 14, rightBox.y + 20);

        if (pendMetrics.isFreeFall) {
          ctx.fillStyle = 'rgba(245,158,11,0.14)';
          ctx.strokeStyle = '#f59e0b';
          ctx.beginPath();
          ctx.roundRect(rightBox.x + 24, rightBox.y + 72, rightBox.w - 48, 120, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fde68a';
          ctx.font = '800 12px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('FREE-FALLING ELEVATOR', rightBox.x + rightBox.w * 0.5, rightBox.y + 118);
          ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Apparent Weightlessness (g_eff = 0) ⇒ T = ∞', rightBox.x + rightBox.w * 0.5, rightBox.y + 144);
          ctx.fillText('Pendulum floats without oscillating!', rightBox.x + rightBox.w * 0.5, rightBox.y + 164);
        } else {
          const px0 = rightBox.x + 42;
          const py0 = rightBox.y + 40;
          const pw = rightBox.w - 60;
          const ph = rightBox.h - 82;

          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(px0, py0);
          ctx.lineTo(px0, py0 + ph);
          ctx.lineTo(px0 + pw, py0 + ph);
          ctx.stroke();

          const maxL = 2.6;
          const maxT2 = Math.max(12, ((4 * Math.PI * Math.PI) / gEff) * maxL * 1.05);
          const slope = (4 * Math.PI * Math.PI) / gEff;

          ctx.beginPath();
          ctx.moveTo(px0, py0 + ph);
          const xEnd = px0 + (2.5 / maxL) * pw;
          const yEnd = py0 + ph - ((slope * 2.5) / maxT2) * ph;
          ctx.lineTo(xEnd, yEnd);
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2.6;
          ctx.stroke();

          const curT2 = pendMetrics.periodSmall * pendMetrics.periodSmall;
          const dotX = px0 + (pendLength / maxL) * pw;
          const dotY = py0 + ph - (curT2 / maxT2) * ph;

          ctx.fillStyle = '#22d3ee';
          ctx.beginPath();
          ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#cbd5e1';
          ctx.font = '700 9.2px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`L=${pendLength.toFixed(2)} m  •  Slope = 4π²/g_eff = ${slope.toFixed(2)} s²/m`, rightBox.x + rightBox.w * 0.5, py0 + ph + 26);
        }
      } else {
        // === SUB-MODE B: PARALLEL VS. SERIES SPRINGS COMPARATOR ===
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(leftBox.x, leftBox.y, leftBox.w, leftBox.h, 12);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(rightBox.x, rightBox.y, rightBox.w, rightBox.h, 12);
        ctx.fill();
        ctx.stroke();

        // Draw Parallel Rig on Left Box
        ctx.fillStyle = '#a5b4fc';
        ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`PARALLEL RIG (k_p = k₁ + k₂ = ${springCombo.kp} N/m)`, leftBox.x + 14, leftBox.y + 20);

        const pTopY = leftBox.y + 42;
        const pMidY = leftBox.y + leftBox.h * 0.58;
        const dyP = Math.cos(springCombo.omegaP * t) * 32;
        const pBlockY = pMidY + dyP;
        const lxCenter = leftBox.x + leftBox.w * 0.5;

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(lxCenter - 54, pTopY);
        ctx.lineTo(lxCenter + 54, pTopY);
        ctx.stroke();

        const drawCoil = (xCol: number, yStart: number, yEnd: number, col: string) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(xCol, yStart);
          const nTurns = 7;
          const spanY = Math.max(20, yEnd - yStart);
          for (let ci = 1; ci < nTurns; ci++) {
            ctx.lineTo(xCol + (ci % 2 === 0 ? -7 : 7), yStart + (spanY * ci) / nTurns);
          }
          ctx.lineTo(xCol, yEnd);
          ctx.stroke();
        };

        drawCoil(lxCenter - 26, pTopY, pBlockY, '#818cf8');
        drawCoil(lxCenter + 26, pTopY, pBlockY, '#38bdf8');
        ctx.fillStyle = '#6366f1';
        ctx.strokeStyle = '#e0e7ff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(lxCenter - 38, pBlockY, 76, 30, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`T_p = ${springCombo.tp.toFixed(2)} s`, lxCenter, leftBox.y + leftBox.h - 14);

        // Draw Series Rig on Right Box
        ctx.fillStyle = '#fda4af';
        ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`SERIES RIG (k_s = ${springCombo.ks.toFixed(1)} N/m)`, rightBox.x + 14, rightBox.y + 20);

        const sTopY = rightBox.y + 42;
        const sMidY = rightBox.y + rightBox.h * 0.62;
        const dyS = Math.cos(springCombo.omegaS * t) * 32;
        const sBlockY = sMidY + dyS;
        const rxCenter = rightBox.x + rightBox.w * 0.5;
        const midJointY = sTopY + (sBlockY - sTopY) * 0.5;

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(rxCenter - 40, sTopY);
        ctx.lineTo(rxCenter + 40, sTopY);
        ctx.stroke();

        drawCoil(rxCenter, sTopY, midJointY - 4, '#fb7185');
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(rxCenter - 5, midJointY - 4, 10, 8);
        drawCoil(rxCenter, midJointY + 4, sBlockY, '#fbbf24');

        ctx.fillStyle = '#e11d48';
        ctx.strokeStyle = '#ffe4e6';
        ctx.beginPath();
        ctx.roundRect(rxCenter - 22, sBlockY, 44, 28, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fda4af';
        ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`T_s = ${springCombo.ts.toFixed(2)} s  (Slower by ${springCombo.ratio.toFixed(2)}×)`, rxCenter, rightBox.y + rightBox.h - 14);
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(() => drawTab2(0, false));
    ro.observe(wrap);

    if (!t2Playing) {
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
  }, [activeTab, t2Sub, pendLength, pendMass, pendAngleDeg, gEff, pendLabel, t2Playing, pendMetrics, springCombo]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              SHM Reference-Circle Phasor, Energy Well &amp; Pendulum/Springs Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 13 • UCM Projection, x–v–a Phase Scope, Energy Well (2ν) &amp; Simple Pendulum g_eff / Spring Combinations
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('shm')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'shm'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            SHM Phasor, x–v–a &amp; Energy
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pendulum_springs')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'pendulum_springs'
                ? 'bg-emerald-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Pendulum (g_eff) &amp; Springs
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: SHM REFERENCE CIRCLE PHASOR, X-V-A SCOPE & ENERGY WELL
         ===================================================================== */}
      {activeTab === 'shm' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* 4 Instant Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyShmPreset('cos')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400 cursor-pointer"
            >
              Pure Cosine (φ = 0, x₀ = +A)
            </button>
            <button
              type="button"
              onClick={() => applyShmPreset('sin')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-emerald-300 hover:border-emerald-400 cursor-pointer"
            >
              Pure Sine (φ = -90°, Starts at Mean)
            </button>
            <button
              type="button"
              onClick={() => applyShmPreset('eqE')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400 cursor-pointer"
            >
              Equal Energy Point (Pause at x = A/√2)
            </button>
            <button
              type="button"
              onClick={() => applyShmPreset('stiff')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-rose-300 hover:border-rose-400 cursor-pointer"
            >
              Stiff High-Frequency Oscillator (ω = 4 rad/s)
            </button>
          </div>

          {/* Sliders & Display Toggles */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Amplitude A</span>
                  <span className="text-cyan-300 font-bold">{amp.toFixed(1)} m</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  value={amp}
                  onChange={(e) => setAmp(Number(e.target.value))}
                  aria-label="Amplitude A in meters"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Freq ω</span>
                  <span className="text-emerald-300 font-bold">{omega.toFixed(1)} rad/s</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={4.5}
                  step={0.1}
                  value={omega}
                  onChange={(e) => setOmega(Number(e.target.value))}
                  aria-label="Angular frequency omega in rad/s"
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Epoch φ</span>
                  <span className="text-amber-300 font-bold">{phiDeg}°</span>
                </div>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  step={5}
                  value={phiDeg}
                  onChange={(e) => setPhiDeg(Number(e.target.value))}
                  aria-label="Initial phase phi in degrees"
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowX((v) => !v)}
                className={`px-2 py-1 rounded text-[11px] font-mono font-bold border cursor-pointer ${
                  showX ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                x(t)
              </button>
              <button
                type="button"
                onClick={() => setShowV((v) => !v)}
                className={`px-2 py-1 rounded text-[11px] font-mono font-bold border cursor-pointer ${
                  showV ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                v(t)
              </button>
              <button
                type="button"
                onClick={() => setShowA((v) => !v)}
                className={`px-2 py-1 rounded text-[11px] font-mono font-bold border cursor-pointer ${
                  showA ? 'bg-rose-500/20 border-rose-400 text-rose-200' : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                a(t)
              </button>
              <button
                type="button"
                onClick={() => setEnergyView('well_x')}
                className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                  energyView === 'well_x'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                Parabolic Well (vs x)
              </button>
              <button
                type="button"
                onClick={() => setEnergyView('time_2f')}
                className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                  energyView === 'time_2f'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                Double-Freq 2f (vs t)
              </button>
            </div>

            <div className="lg:col-span-2 flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShmPlaying((p) => !p)}
                className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
              >
                {shmPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => applyShmPreset('cos')}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold text-xs hover:bg-slate-700 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Canvas Container */}
          <div ref={shmWrapRef} className="w-full min-w-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <canvas ref={shmCanvasRef} className="block w-full" />
          </div>

          {/* Live Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Period T</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-indigo-300 mt-0.5">
                {shmConstants.period.toFixed(2)} s
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">x(t)</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-cyan-300 mt-0.5">
                {shmTelem.x >= 0 ? '+' : ''}{shmTelem.x.toFixed(2)} m
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">v(t) (max {shmConstants.vMax.toFixed(1)})</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-emerald-300 mt-0.5">
                {shmTelem.v >= 0 ? '+' : ''}{shmTelem.v.toFixed(2)} m/s
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">a(t) (max {shmConstants.aMax.toFixed(1)})</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-rose-300 mt-0.5">
                {shmTelem.a >= 0 ? '+' : ''}{shmTelem.a.toFixed(1)} m/s²
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">KE (J)</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-sky-300 mt-0.5">
                {shmTelem.ke.toFixed(2)} J
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">PE (J)</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-amber-300 mt-0.5">
                {shmTelem.pe.toFixed(2)} J
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2 col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Total E (J)</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-emerald-300 mt-0.5">
                {shmTelem.totalE.toFixed(2)} J
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: PENDULUM (g_eff) & SERIES VS. PARALLEL SPRINGS
         ===================================================================== */}
      {activeTab === 'pendulum_springs' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT2Sub('pendulum')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'pendulum' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Simple Pendulum &amp; g_eff Lab
              </button>
              <button
                type="button"
                onClick={() => setT2Sub('springs')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'springs' ? 'bg-emerald-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Series vs. Parallel Springs Comparator
              </button>
            </div>

            <button
              type="button"
              onClick={() => setT2Playing((p) => !p)}
              className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
            >
              {t2Playing ? 'Pause' : 'Play'}
            </button>
          </div>

          {t2Sub === 'pendulum' ? (
            <div className="space-y-3">
              {/* 5 Gravity Environment Presets */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { lbl: 'Seconds Pendulum (L = 0.994 m, T = 2.00 s)', L: 0.994, g: 9.806, tag: 'Seconds Pendulum (Earth)' },
                    { lbl: 'Earth vs. Moon (g = 1.63)', L: 1.0, g: 1.63, tag: 'Moon Gravity (1.63 m/s²)' },
                    { lbl: 'Elevator Accelerating Up (g + 0.5g)', L: 1.0, g: 14.71, tag: 'Lift Up (+0.5g)' },
                    { lbl: 'Elevator Accelerating Down (g − 0.5g)', L: 1.0, g: 4.903, tag: 'Lift Down (-0.5g)' },
                    { lbl: 'Free-Falling Elevator (g_eff = 0 ⇒ T = ∞)', L: 1.0, g: 0, tag: 'Free Fall (g_eff = 0)' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.tag}
                    type="button"
                    onClick={() => {
                      setPendLength(p.L);
                      setGEff(p.g);
                      setPendLabel(p.tag);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      pendLabel === p.tag
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {p.lbl}
                  </button>
                ))}
              </div>

              {/* Pendulum Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">String Length L</span>
                    <span className="text-cyan-300 font-bold">{pendLength.toFixed(3)} m</span>
                  </div>
                  <input
                    type="range"
                    min={0.25}
                    max={2.5}
                    step={0.01}
                    value={pendLength}
                    onChange={(e) => setPendLength(Number(e.target.value))}
                    aria-label="Pendulum string length L in meters"
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">Bob Mass m</span>
                    <span className="text-emerald-300 font-bold">{pendMass.toFixed(1)} kg</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={5.0}
                    step={0.25}
                    value={pendMass}
                    onChange={(e) => setPendMass(Number(e.target.value))}
                    aria-label="Pendulum bob mass m in kg"
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-slate-300">Release Angle θ₀</span>
                    <span className="text-amber-300 font-bold">{pendAngleDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={45}
                    step={1}
                    value={pendAngleDeg}
                    onChange={(e) => setPendAngleDeg(Number(e.target.value))}
                    aria-label="Pendulum initial angle theta0 in degrees"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Spring 1 (k₁)</span>
                  <span className="text-indigo-300 font-bold">{k1} N/m</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={k1}
                  onChange={(e) => setK1(Number(e.target.value))}
                  aria-label="Spring 1 stiffness k1"
                  className="w-full accent-indigo-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Spring 2 (k₂)</span>
                  <span className="text-cyan-300 font-bold">{k2} N/m</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={k2}
                  onChange={(e) => setK2(Number(e.target.value))}
                  aria-label="Spring 2 stiffness k2"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Suspended Mass m</span>
                  <span className="text-rose-300 font-bold">{springMass.toFixed(1)} kg</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={5.0}
                  step={0.25}
                  value={springMass}
                  onChange={(e) => setSpringMass(Number(e.target.value))}
                  aria-label="Suspended mass m for springs"
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Canvas Container */}
          <div ref={t2WrapRef} className="w-full min-w-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <canvas ref={t2CanvasRef} className="block w-full" />
          </div>

          {/* Bottom Metrics */}
          {t2Sub === 'pendulum' ? (
            <div className="space-y-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                  <div className="text-[10px] uppercase text-slate-400 font-semibold">Effective g_eff</div>
                  <div className="text-sm sm:text-base font-bold font-mono text-amber-300 mt-0.5">
                    {gEff.toFixed(2)} m/s²
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                  <div className="text-[10px] uppercase text-slate-400 font-semibold">SHM Period T₀</div>
                  <div className="text-sm sm:text-base font-bold font-mono text-cyan-300 mt-0.5">
                    {pendMetrics.isFreeFall ? '∞ (No SHM)' : `${pendMetrics.periodSmall.toFixed(2)} s`}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                  <div className="text-[10px] uppercase text-slate-400 font-semibold">Nonlinear Exact T</div>
                  <div className="text-sm sm:text-base font-bold font-mono text-emerald-300 mt-0.5">
                    {pendMetrics.isFreeFall ? '∞' : `${pendMetrics.periodExact.toFixed(3)} s`}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                  <div className="text-[10px] uppercase text-slate-400 font-semibold">Mass Check (m={pendMass.toFixed(1)} kg)</div>
                  <div className="text-xs sm:text-sm font-bold font-mono text-emerald-300 mt-0.5">
                    T Independent of m ✓
                  </div>
                </div>
              </div>
              {pendAngleDeg > 15 && !pendMetrics.isFreeFall && (
                <div className="rounded-xl bg-amber-500/15 border border-amber-400/50 px-4 py-2 text-xs font-mono font-bold text-amber-300 text-center">
                  Large Angle Notice (θ₀ = {pendAngleDeg}° &gt; 15°): Exact nonlinear period ({pendMetrics.periodExact.toFixed(3)} s) slightly exceeds small-angle T₀ ({pendMetrics.periodSmall.toFixed(2)} s)!
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Parallel k_p</div>
                <div className="text-sm font-bold font-mono text-indigo-300 mt-0.5">{springCombo.kp} N/m</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Parallel T_p</div>
                <div className="text-sm font-bold font-mono text-cyan-300 mt-0.5">{springCombo.tp.toFixed(2)} s</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Series k_s</div>
                <div className="text-sm font-bold font-mono text-rose-300 mt-0.5">{springCombo.ks.toFixed(1)} N/m</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Series T_s</div>
                <div className="text-sm font-bold font-mono text-amber-300 mt-0.5">{springCombo.ts.toFixed(2)} s</div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5 col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Ratio T_s / T_p</div>
                <div className="text-sm font-bold font-mono text-emerald-300 mt-0.5">{springCombo.ratio.toFixed(2)}×</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
