import React, { useEffect, useMemo, useRef, useState } from 'react';

function wavelengthToRgb(nm: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    g = 0;
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    r = 0;
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    r = 0;
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
    b = 0;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
    b = 0;
  } else if (nm >= 645 && nm <= 750) {
    r = 1;
    g = 0;
    b = 0;
  }

  let factor = 1.0;
  if (nm >= 380 && nm < 420) factor = 0.45 + (0.55 * (nm - 380)) / (420 - 380);
  else if (nm > 700 && nm <= 750) factor = 0.45 + (0.55 * (750 - nm)) / (750 - 700);

  return [
    Math.round(255 * Math.pow(Math.max(0, r * factor), 0.8)),
    Math.round(255 * Math.pow(Math.max(0, g * factor), 0.8)),
    Math.round(255 * Math.pow(Math.max(0, b * factor), 0.8)),
  ];
}

export const Class12YDSESim: React.FC = () => {
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const [lambdaNm, setLambdaNm] = useState<number>(532); // Green 532 nm
  const [slitSepMm, setSlitSepMm] = useState<number>(0.4); // d in mm
  const [screenDistM, setScreenDistM] = useState<number>(1.5); // D in m
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion);
  const [showPathRays, setShowPathRays] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState<number>(760);
  const rafRef = useRef<number | null>(null);
  const wavePhaseRef = useRef<number>(0);

  const physics = useMemo(() => {
    const rgb = wavelengthToRgb(lambdaNm);
    // beta = (lambda * D) / d -> with lambda in nm (1e-9 m), d in mm (1e-3 m), D in m:
    // beta (m) = lambdaNm * 1e-9 * screenDistM / (slitSepMm * 1e-3) => beta (mm) = (lambdaNm * 1e-3 * screenDistM) / slitSepMm
    const betaMm = (lambdaNm * 1e-3 * screenDistM) / slitSepMm;
    // Angular width theta = lambda / d (rad) => mrad = (lambdaNm * 1e-9) / (slitSepMm * 1e-3) * 1e3 = lambdaNm * 1e-3 / slitSepMm
    const angularMrad = (lambdaNm * 1e-3) / slitSepMm;
    return { rgb, betaMm, angularMrad };
  }, [lambdaNm, slitSepMm, screenDistM]);

  // ResizeObserver for Crisp High-DPI Canvas
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 120) {
          setBoxW(Math.floor(entry.contentRect.width));
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let lastTs = 0;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(310, boxW);
      const cssH = cssW < 520 ? 310 : 340;

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.height = `${cssH}px`;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const [r, g, b] = physics.rgb;
      const specRgb = `rgb(${r}, ${g}, ${b})`;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle background grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.45)';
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

      const pad = 12;
      const sourceW = cssW < 500 ? 36 : 56;
      const slitX = pad + sourceW;
      const tankW = Math.max(130, (cssW - pad * 2 - sourceW) * (0.44 + (screenDistM - 0.5) * 0.08));
      const screenX = slitX + tankW;
      const fringeW = cssW < 500 ? 30 : 42;
      const plotX = screenX + fringeW + 10;
      const plotW = Math.max(54, cssW - plotX - pad);

      const topY = 28;
      const botY = cssH - 22;
      const benchH = botY - topY;
      const midY = (topY + botY) / 2;

      // Visual slit spacing scaled clearly with physical d
      const slitSepPx = Math.max(16, Math.min(64, (slitSepMm / 1.0) * 60));
      const s1Y = midY - slitSepPx / 2;
      const s2Y = midY + slitSepPx / 2;

      // Calibrated vertical observation screen span: [-10 mm, +10 mm] = 20 mm window
      const halfSpanMm = 10.0;
      const mmToPxY = (mm: number) => midY - (mm / halfSpanMm) * (benchH * 0.47);
      const yPxToMm = (py: number) => ((midY - py) / (benchH * 0.47)) * halfSpanMm;

      // 1. Coherent Incoming Plane Wavefronts hitting Slits
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, topY, sourceW, benchH);
      ctx.clip();
      const planeLambdaPx = Math.max(12, Math.min(26, (lambdaNm / 550) * 18));
      const planeShift = (wavePhaseRef.current * planeLambdaPx) % planeLambdaPx;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.52)`;
      ctx.lineWidth = 2;
      for (let x = pad - planeLambdaPx + planeShift; x <= slitX; x += planeLambdaPx) {
        ctx.beginPath();
        ctx.moveTo(x, topY + 6);
        ctx.lineTo(x, botY - 6);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Wave Interference Tank: Concentric Circular Wavelets from S1 & S2
      ctx.save();
      ctx.beginPath();
      ctx.rect(slitX, topY, tankW, benchH);
      ctx.clip();

      // Subtle dark tank backdrop
      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(slitX, topY, tankW, benchH);

      const waveLambdaPx = planeLambdaPx;
      const maxRad = Math.hypot(tankW, benchH * 0.7) + waveLambdaPx;
      const crestOffset = (wavePhaseRef.current * waveLambdaPx) % waveLambdaPx;

      for (let rad = crestOffset; rad <= maxRad; rad += waveLambdaPx) {
        if (rad < 2) continue;
        const fade = Math.max(0.12, 0.55 - (rad / maxRad) * 0.42);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${fade.toFixed(3)})`;
        ctx.lineWidth = 1.65;

        ctx.beginPath();
        ctx.arc(slitX, s1Y, rad, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(slitX, s2Y, rad, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
      }

      // Faint Constructive Maximum Fan Guides radiating from Midpoint toward Maxima on Screen
      ctx.save();
      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.28)`;
      ctx.lineWidth = 1.1;
      for (let order = -3; order <= 3; order++) {
        const yMaxMm = order * physics.betaMm;
        if (Math.abs(yMaxMm) <= halfSpanMm) {
          ctx.beginPath();
          ctx.moveTo(slitX, midY);
          ctx.lineTo(screenX, mmToPxY(yMaxMm));
          ctx.stroke();
        }
      }
      ctx.restore();

      // Path Difference Rays (S1 -> P and S2 -> P at n = +1 Bright Fringe)
      if (showPathRays) {
        const targetMm = Math.min(halfSpanMm * 0.85, physics.betaMm);
        const pY = mmToPxY(targetMm);

        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(slitX, s1Y);
        ctx.lineTo(screenX, pY);
        ctx.stroke();

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(slitX, s2Y);
        ctx.lineTo(screenX, pY);
        ctx.stroke();

        // Perpendicular drop illustrating geometric path difference d sin theta
        const dxRay = screenX - slitX;
        const dyRay = pY - s2Y;
        const lenRay = Math.hypot(dxRay, dyRay);
        const ux = dxRay / lenRay;
        const uy = dyRay / lenRay;
        const proj = (s1Y - s2Y) * uy;
        const footX = slitX + proj * ux;
        const footY = s2Y + proj * uy;

        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(slitX, s2Y);
        ctx.lineTo(footX, footY);
        ctx.stroke();

        ctx.fillStyle = '#fda4af';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Δx = λ', footX + 6, (s2Y + footY) / 2 + 12);
      }

      ctx.restore();

      // Slit Barrier Plate & Openings S1, S2
      ctx.fillStyle = '#334155';
      const slitOpen = 5;
      ctx.fillRect(slitX - 3, topY, 6, s1Y - slitOpen / 2 - topY);
      ctx.fillRect(slitX - 3, s1Y + slitOpen / 2, 6, s2Y - slitOpen / 2 - (s1Y + slitOpen / 2));
      ctx.fillRect(slitX - 3, s2Y + slitOpen / 2, 6, botY - (s2Y + slitOpen / 2));

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('S₁', slitX - 6, s1Y + 3);
      ctx.fillText('S₂', slitX - 6, s2Y + 3);

      // 3. Observation Fringe Screen (pixel-exact I = cos^2(pi * y / beta))
      ctx.fillStyle = '#030712';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.4;
      ctx.fillRect(screenX, topY, fringeW, benchH);
      ctx.strokeRect(screenX, topY, fringeW, benchH);

      for (let py = Math.ceil(topY) + 1; py < Math.floor(botY); py += 1) {
        const ymm = yPxToMm(py);
        const phase = (Math.PI * ymm) / physics.betaMm;
        const intensity = Math.cos(phase) ** 2; // Normalized [0, 1] for equal-intensity slits (4 I_0 cos^2)
        const alpha = 0.03 + intensity * 0.94;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fillRect(screenX + 2, py, fringeW - 4, 1.5);
      }

      // Central Max marker line
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(screenX - 4, midY - 1, 6, 2);

      // 4. Right Intensity Distribution Curve I(y) = 4 I0 cos^2(phi/2)
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(plotX, topY, plotW, benchH, 8);
      ctx.fill();
      ctx.stroke();

      // Axis baseline along left of intensity box
      const curveBaseX = plotX + 8;
      const curveAmpW = plotW - 18;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(curveBaseX, topY + 6);
      ctx.lineTo(curveBaseX, botY - 6);
      ctx.stroke();

      ctx.strokeStyle = specRgb;
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.22)`;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(curveBaseX, topY + 2);
      for (let py = topY + 2; py <= botY - 2; py += 2) {
        const ymm = yPxToMm(py);
        const intensity = Math.cos((Math.PI * ymm) / physics.betaMm) ** 2;
        ctx.lineTo(curveBaseX + intensity * curveAmpW, py);
      }
      ctx.lineTo(curveBaseX, botY - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 5. Crisp Caliper Marking Fringe Width β between n=0 and n=+1 (if within window)
      const y0Px = mmToPxY(0);
      const y1Px = mmToPxY(physics.betaMm);
      if (y1Px >= topY + 6 && y0Px - y1Px >= 8) {
        const calX = screenX + fringeW + 2;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(calX - 4, y0Px);
        ctx.lineTo(calX + 4, y0Px);
        ctx.moveTo(calX, y0Px);
        ctx.lineTo(calX, y1Px);
        ctx.moveTo(calX - 4, y1Px);
        ctx.lineTo(calX + 4, y1Px);
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`β`, calX + 6, (y0Px + y1Px) / 2 + 3);
      }

      // Clean Top/Bottom Axis Captions
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`SLITS (d = ${slitSepMm.toFixed(2)} mm)`, slitX, 17);
      ctx.textAlign = 'center';
      ctx.fillText('SCREEN', screenX + fringeW / 2, 17);
      ctx.fillText('I(y)', plotX + plotW / 2, 17);

      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(`Distance D = ${screenDistM.toFixed(2)} m   |   Fringe Width β = ${physics.betaMm.toFixed(2)} mm`, slitX + tankW / 2, cssH - 6);

      ctx.restore();
    };

    const tick = (ts: number) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (isPlaying && !prefersReducedMotion) {
        wavePhaseRef.current = (wavePhaseRef.current + dt * 1.45) % 100;
      }
      draw();
      rafRef.current = requestAnimationFrame(tick);
    };

    draw();
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [boxW, lambdaNm, slitSepMm, screenDistM, isPlaying, showPathRays, physics, prefersReducedMotion]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Header */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: `rgb(${physics.rgb.join(',')})`,
              boxShadow: `0 0 10px rgb(${physics.rgb.join(',')})`,
            }}
          />
          <div>
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Young&apos;s Double-Slit Interference Bench (YDSE)
            </h4>
            <p className="text-[11px] text-slate-400">
              Class XII NCERT Ch 10 • Spectral Wavefronts, Nodal Fans &amp; Live Fringe Width β = λD/d
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowPathRays((s) => !s)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors shrink-0 cursor-pointer ${
            showPathRays
              ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
              : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
          }`}
        >
          {showPathRays ? '✓ Show Path Difference Rays' : 'Show Path Difference Rays'}
        </button>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Laser & Setup Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setLambdaNm(650);
              setSlitSepMm(0.4);
              setScreenDistM(1.5);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/40 bg-rose-950/35 hover:border-rose-400 text-rose-300 transition-colors cursor-pointer"
          >
            Red Laser (650 nm)
          </button>
          <button
            type="button"
            onClick={() => {
              setLambdaNm(532);
              setSlitSepMm(0.4);
              setScreenDistM(1.5);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-emerald-500/40 bg-emerald-950/35 hover:border-emerald-400 text-emerald-300 transition-colors cursor-pointer"
          >
            Green Laser (532 nm)
          </button>
          <button
            type="button"
            onClick={() => {
              setLambdaNm(420);
              setSlitSepMm(0.4);
              setScreenDistM(1.5);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-violet-500/40 bg-violet-950/35 hover:border-violet-400 text-violet-300 transition-colors cursor-pointer"
          >
            Violet (420 nm)
          </button>
          <button
            type="button"
            onClick={() => {
              setLambdaNm(589);
              setSlitSepMm(0.2);
              setScreenDistM(2.0);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-amber-500/40 bg-amber-950/35 hover:border-amber-400 text-amber-300 transition-colors cursor-pointer"
          >
            Wide Fringe Setup (Small d)
          </button>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/80 border border-slate-800 rounded-xl p-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300 font-medium">Wavelength (λ)</span>
              <span className="font-mono font-bold" style={{ color: `rgb(${physics.rgb.join(',')})` }}>
                {lambdaNm} nm
              </span>
            </div>
            <input
              type="range"
              aria-label="Wavelength lambda"
              min={380}
              max={750}
              step={2}
              value={lambdaNm}
              onChange={(e) => setLambdaNm(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300 font-medium">Slit Separation (d)</span>
              <span className="font-mono font-bold text-cyan-300">{slitSepMm.toFixed(2)} mm</span>
            </div>
            <input
              type="range"
              aria-label="Slit Separation d"
              min={0.15}
              max={1.0}
              step={0.05}
              value={slitSepMm}
              onChange={(e) => setSlitSepMm(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300 font-medium">Screen Distance (D)</span>
              <span className="font-mono font-bold text-amber-300">{screenDistM.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              aria-label="Screen Distance D"
              min={0.5}
              max={2.5}
              step={0.1}
              value={screenDistM}
              onChange={(e) => setScreenDistM(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Wave Interference & Screen Bench Canvas */}
        <div ref={wrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
          <canvas ref={canvasRef} className="block w-full" />
        </div>

        {/* Play/Pause Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer"
            >
              {isPlaying ? 'Pause Wavefronts' : 'Play Wavefronts'}
            </button>
            <button
              type="button"
              onClick={() => {
                setLambdaNm(532);
                setSlitSepMm(0.4);
                setScreenDistM(1.5);
                setShowPathRays(true);
                setIsPlaying(!prefersReducedMotion);
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
            CENTRAL MAXIMUM (n = 0): Δx = 0 BRIGHT
          </span>
        </div>

        {/* Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Wavelength (λ)</div>
            <div className="font-mono font-bold text-sm text-white mt-0.5">{lambdaNm} nm</div>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-amber-400">Fringe Width (β = λD/d)</div>
            <div className="font-mono font-bold text-sm text-amber-300 mt-0.5">{physics.betaMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-cyan-400">Angular Width (θ = λ/d)</div>
            <div className="font-mono font-bold text-sm text-cyan-300 mt-0.5">{physics.angularMrad.toFixed(2)} mrad</div>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-emerald-400">Central Maximum</div>
            <div className="font-mono font-bold text-xs text-emerald-300 mt-1">I_max = 4I₀ (Bright)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Class12YDSESim;
