import React, { useEffect, useMemo, useRef, useState } from 'react';

type LensGeometryMode = 'convex' | 'concave' | 'air-bubble';

export const Class12LensMakerSim: React.FC = () => {
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const [mode, setMode] = useState<LensGeometryMode>('convex');
  const [n1, setN1] = useState<number>(1.0); // Surrounding medium
  const [n2, setN2] = useState<number>(1.5); // Lens material
  const [absR, setAbsR] = useState<number>(20); // Radius magnitude |R| in cm
  const [isSweeping, setIsSweeping] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState<number>(760);
  const rafRef = useRef<number | null>(null);
  const pulseRef = useRef<number>(0);
  const sweepDirRef = useRef<number>(1);
  const n1SweepRef = useRef<number>(1.0);

  // Exact Lens Maker's Equation Computation
  const physics = useMemo(() => {
    // Shape factor S = (1/R1 - 1/R2)
    // Equiconvex & Spherical Air Cavity: R1 = +|R|, R2 = -|R| -> S = +2/|R|
    // Equiconcave: R1 = -|R|, R2 = +|R| -> S = -2/|R|
    const shapeFactor = mode === 'concave' ? -2 / absR : 2 / absR;
    const relN = n2 / n1;
    const powerCm = (relN - 1) * shapeFactor; // in cm^-1
    const powerD = powerCm * 100; // Dioptre (m^-1)
    const isInvisible = Math.abs(powerCm) < 1e-4;
    const fCm = isInvisible ? Infinity : 1 / powerCm;
    const isConverging = !isInvisible && fCm > 0;
    const isDiverging = !isInvisible && fCm < 0;

    return {
      shapeFactor,
      relN,
      powerD,
      fCm,
      isInvisible,
      isConverging,
      isDiverging,
    };
  }, [mode, n1, n2, absR]);

  useEffect(() => {
    n1SweepRef.current = n1;
  }, [n1]);

  // ResizeObserver for crisp High-DPI Canvas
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

  // Main Animation & Drawing Loop
  useEffect(() => {
    let lastTs = 0;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(310, boxW);
      const tankH = cssW < 520 ? 230 : 250;
      const graphH = 166;
      const cssH = tankH + graphH + 16;

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle blueprint grid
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

      // =========================================================================
      // PANEL 1: OPTICAL IMMERSION TANK & EXACT RAY REFRACTION
      // =========================================================================
      const tankX = 14;
      const tankY = 12;
      const tankW = cssW - 28;
      const lensX = tankX + tankW * 0.44;
      const axisY = tankY + tankH * 0.52;

      // Dynamic Liquid Medium Tint based on n1 (1.00 = clear air, 1.33 = cyan water, >=1.5 = warm amber dense oil/CS2)
      let tankBg = 'rgba(15, 23, 42, 0.55)';
      let tankLabel = 'Surrounding Medium: Air (n₁ = 1.00)';
      if (n1 > 1.02 && n1 <= 1.42) {
        const t = Math.min(1, (n1 - 1.0) / 0.42);
        tankBg = `rgba(8, 145, 178, ${(0.08 + t * 0.17).toFixed(3)})`;
        tankLabel = `Immersed in Liquid (n₁ = ${n1.toFixed(2)})`;
      } else if (n1 > 1.42) {
        const t = Math.min(1, (n1 - 1.42) / 0.58);
        tankBg = `rgba(217, 119, 6, ${(0.12 + t * 0.2).toFixed(3)})`;
        tankLabel = `Dense High-Index Liquid (n₁ = ${n1.toFixed(2)})`;
      }

      ctx.fillStyle = tankBg;
      ctx.strokeStyle = n1 > 1.42 ? 'rgba(245, 158, 11, 0.45)' : n1 > 1.05 ? 'rgba(34, 211, 238, 0.42)' : '#1e293b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(tankX, tankY, tankW, tankH, 12);
      ctx.fill();
      ctx.stroke();

      // Tank Header Badge
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 10.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(tankLabel, tankX + 12, tankY + 18);

      // Principal Optical Axis
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(tankX + 10, axisY);
      ctx.lineTo(tankX + tankW - 10, axisY);
      ctx.stroke();
      ctx.restore();

      // Lens Silhouette (Opacities vanish gracefully when n1 -> n2!)
      const contrast = Math.min(1, Math.abs(n2 - n1) / 0.45);
      const lensAlpha = 0.08 + contrast * 0.44;
      const strokeAlpha = 0.22 + contrast * 0.72;
      const lensHalfH = tankH * 0.34;
      const bulge = Math.max(10, Math.min(26, 32 - absR * 0.45));

      ctx.save();
      ctx.beginPath();
      if (mode === 'convex') {
        ctx.moveTo(lensX, axisY - lensHalfH);
        ctx.quadraticCurveTo(lensX + bulge, axisY, lensX, axisY + lensHalfH);
        ctx.quadraticCurveTo(lensX - bulge, axisY, lensX, axisY - lensHalfH);
      } else if (mode === 'concave') {
        const edgeHalfW = 14;
        const neckHalfW = Math.max(4, 13 - bulge * 0.35);
        ctx.moveTo(lensX - edgeHalfW, axisY - lensHalfH);
        ctx.lineTo(lensX + edgeHalfW, axisY - lensHalfH);
        ctx.quadraticCurveTo(lensX + neckHalfW, axisY, lensX + edgeHalfW, axisY + lensHalfH);
        ctx.lineTo(lensX - edgeHalfW, axisY + lensHalfH);
        ctx.quadraticCurveTo(lensX - neckHalfW, axisY, lensX - edgeHalfW, axisY - lensHalfH);
      } else {
        // Air Bubble in Water (spherical cavity)
        const rad = lensHalfH * 0.72;
        ctx.ellipse(lensX, axisY, rad * 0.52, rad, 0, 0, Math.PI * 2);
      }
      ctx.closePath();

      ctx.fillStyle =
        mode === 'air-bubble'
          ? `rgba(224, 242, 254, ${lensAlpha * 0.65})`
          : `rgba(56, 189, 248, ${lensAlpha})`;
      ctx.fill();
      ctx.strokeStyle =
        mode === 'air-bubble'
          ? `rgba(186, 230, 253, ${strokeAlpha})`
          : `rgba(125, 211, 252, ${strokeAlpha})`;
      ctx.lineWidth = physics.isInvisible ? 1.1 : 2.2;
      if (physics.isInvisible) ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.restore();

      // Vertical Optical Center Guide
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('O', lensX - 10, axisY + 13);

      // Compute exact focus pixel coordinate with clean visual scaling (2.3 px/cm on wide tanks)
      const pxPerCm = Math.max(1.25, Math.min(2.65, (tankW * 0.44) / 110));
      const focusX = physics.isInvisible ? Infinity : lensX + physics.fCm * pxPerCm;
      const rayOffsets = [-56, -37, -18.5, 0, 18.5, 37, 56].map((r) => (r / 56) * (lensHalfH * 0.78));

      const rayColor = physics.isDiverging ? '#fb7185' : physics.isInvisible ? '#94a3b8' : '#38bdf8';

      for (const dy of rayOffsets) {
        const y0 = axisY + dy;

        // 1. Incident parallel ray from left tank edge -> lens plane
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        ctx.lineWidth = Math.abs(dy) < 1 ? 1.5 : 2.0;
        ctx.beginPath();
        ctx.moveTo(tankX + 12, y0);
        ctx.lineTo(lensX, y0);
        ctx.stroke();

        // Moving photon pulse dot on incident ray
        if (!prefersReducedMotion) {
          const tInc = (pulseRef.current % 1);
          const pxInc = tankX + 12 + tInc * (lensX - tankX - 12);
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(pxInc, y0, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Refracted ray exiting to right edge (tankX + tankW - 12)
        const rightEnd = tankX + tankW - 12;
        const slope = physics.isInvisible ? 0 : -dy / (physics.fCm * pxPerCm);
        const yRight = y0 + slope * (rightEnd - lensX);

        // Clip segment cleanly inside tank top/bottom bounds
        let drawEndX = rightEnd;
        let drawEndY = yRight;
        const minY = tankY + 8;
        const maxY = tankY + tankH - 8;
        if (drawEndY < minY && Math.abs(slope) > 1e-6) {
          drawEndY = minY;
          drawEndX = lensX + (minY - y0) / slope;
        } else if (drawEndY > maxY && Math.abs(slope) > 1e-6) {
          drawEndY = maxY;
          drawEndX = lensX + (maxY - y0) / slope;
        }

        ctx.strokeStyle = rayColor;
        ctx.lineWidth = Math.abs(dy) < 1 ? 1.5 : 2.1;
        ctx.beginPath();
        ctx.moveTo(lensX, y0);
        ctx.lineTo(drawEndX, drawEndY);
        ctx.stroke();

        // Moving photon pulse dot on refracted ray
        if (!prefersReducedMotion && Math.abs(dy) > 1) {
          const tRef = pulseRef.current % 1;
          const pxRef = lensX + tRef * (drawEndX - lensX);
          const pyRef = y0 + tRef * (drawEndY - y0);
          ctx.fillStyle = physics.isDiverging ? '#fecdd3' : '#e0f2fe';
          ctx.beginPath();
          ctx.arc(pxRef, pyRef, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3. Dashed Backward Virtual Ray when Diverging (f < 0)
        if (physics.isDiverging && Math.abs(dy) > 1) {
          const leftBound = Math.max(tankX + 12, focusX);
          const virtY = y0 + slope * (leftBound - lensX);
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = 'rgba(251, 113, 133, 0.72)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(lensX, y0);
          ctx.lineTo(leftBound, virtY);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Draw Focus Dot & Label inside Tank if within range
      if (!physics.isInvisible && Number.isFinite(focusX) && focusX > tankX + 16 && focusX < tankX + tankW - 16) {
        ctx.save();
        ctx.fillStyle = physics.isDiverging ? '#fb7185' : '#34d399';
        ctx.beginPath();
        ctx.arc(focusX, axisY, 8, 0, Math.PI * 2);
        ctx.globalAlpha = 0.28;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(focusX, axisY, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.fillStyle = physics.isDiverging ? '#fda4af' : '#6ee7b7';
        ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          physics.isDiverging ? `Virtual F (${physics.fCm.toFixed(1)}cm)` : `Real F (+${physics.fCm.toFixed(1)}cm)`,
          focusX,
          axisY + 20,
        );
        ctx.restore();
      } else if (physics.isInvisible) {
        ctx.fillStyle = '#fde047';
        ctx.font = '800 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('n₁ = n₂ ⇒ Zero Refraction (Lens Vanishes, f = ∞)', lensX + tankW * 0.25, axisY - 14);
      }

      // =========================================================================
      // PANEL 2: SYNCHRONIZED f vs n1 GRAPH (VERTICAL ASYMPTOTE AT n1 = n2)
      // =========================================================================
      const gX = 14;
      const gY = tankY + tankH + 10;
      const gW = cssW - 28;
      const gInnerL = gX + 54;
      const gInnerR = gX + gW - 18;
      const gMidY = gY + graphH * 0.56;
      const gHalfH = graphH * 0.34;
      const fPlotLimit = 180; // Clamp vertical graph range [-180, +180 cm]

      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(gX, gY, gW, graphH, 12);
      ctx.fill();
      ctx.stroke();

      const nToPx = (nv: number) => gInnerL + ((nv - 1.0) / 1.0) * (gInnerR - gInnerL);
      const fToPy = (fv: number) => {
        const clamped = Math.max(-fPlotLimit, Math.min(fPlotLimit, fv));
        return gMidY - (clamped / fPlotLimit) * gHalfH;
      };

      // Positive / Negative Shaded Zones
      ctx.fillStyle = 'rgba(16, 185, 129, 0.06)';
      ctx.fillRect(gInnerL, gMidY - gHalfH, gInnerR - gInnerL, gHalfH);
      ctx.fillStyle = 'rgba(244, 63, 94, 0.06)';
      ctx.fillRect(gInnerL, gMidY, gInnerR - gInnerL, gHalfH);

      // Axes
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gInnerL, gMidY);
      ctx.lineTo(gInnerR, gMidY);
      ctx.moveTo(gInnerL, gY + 26);
      ctx.lineTo(gInnerL, gY + graphH - 14);
      ctx.stroke();

      // Title
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Focal Length f (cm) vs. Surrounding Index n₁', gX + 12, gY + 18);

      // Vertical Asymptote Line at n1 = n2
      const asymX = nToPx(n2);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(asymX, gY + 24);
      ctx.lineTo(asymX, gY + graphH - 14);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`n₁=n₂ (${n2.toFixed(2)})`, Math.min(gInnerR - 34, Math.max(gInnerL + 34, asymX)), gY + 22);

      // Plot hyperbolic branches f(n1) on left & right of n2
      const shapeFactor = mode === 'concave' ? -2 / absR : 2 / absR;
      const drawBranch = (startN: number, endN: number, strokeHex: string) => {
        if (endN - startN < 0.01) return;
        ctx.strokeStyle = strokeHex;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        let started = false;
        const steps = 60;
        for (let i = 0; i <= steps; i++) {
          const nv = startN + ((endN - startN) * i) / steps;
          const pwr = (n2 / nv - 1) * shapeFactor;
          if (Math.abs(pwr) < 1e-4) continue;
          const fv = 1 / pwr;
          if (Math.abs(fv) > fPlotLimit * 1.15) {
            started = false;
            continue;
          }
          const px = nToPx(nv);
          const py = fToPy(fv);
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      };

      drawBranch(1.0, Math.max(1.0, n2 - 0.015), mode === 'concave' ? '#fb7185' : '#38bdf8');
      drawBranch(Math.min(2.0, n2 + 0.015), 2.0, mode === 'concave' ? '#38bdf8' : '#fb7185');

      // Moving Current State Marker on Graph
      if (!physics.isInvisible) {
        const curX = nToPx(n1);
        const curY = fToPy(physics.fCm);
        ctx.fillStyle = physics.isDiverging ? '#fb7185' : '#34d399';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(curX, curY, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Axis Scale Ticks
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`+${fPlotLimit}`, gInnerL - 6, gMidY - gHalfH + 4);
      ctx.fillText('0', gInnerL - 6, gMidY + 3);
      ctx.fillText(`−${fPlotLimit}`, gInnerL - 6, gMidY + gHalfH + 3);
      ctx.textAlign = 'center';
      [1.0, 1.33, 1.5, 1.63, 2.0].forEach((nv) => {
        ctx.fillText(nv.toFixed(2), nToPx(nv), gY + graphH - 3);
      });

      ctx.restore();
    };

    const tick = (ts: number) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      if (!prefersReducedMotion) {
        pulseRef.current = (pulseRef.current + dt * 0.72) % 10;
      }

      if (isSweeping) {
        let nextN1 = n1SweepRef.current + sweepDirRef.current * dt * 0.19;
        if (nextN1 >= 1.8) {
          nextN1 = 1.8;
          sweepDirRef.current = -1;
        } else if (nextN1 <= 1.0) {
          nextN1 = 1.0;
          sweepDirRef.current = 1;
        }
        n1SweepRef.current = nextN1;
        setN1(Number(nextN1.toFixed(2)));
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
  }, [boxW, mode, n1, n2, absR, isSweeping, physics, prefersReducedMotion]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Header & Geometry Pills */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
          <div>
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Lens Maker&apos;s Formula &amp; Denser Medium Immersion Studio
            </h4>
            <p className="text-[11px] text-slate-400">
              Class XII NCERT Ch 9 • Live Optical Vanish (n₁ = n₂) &amp; Convergence-to-Divergence Flip (n₁ &gt; n₂)
            </p>
          </div>
        </div>

        <div className="inline-flex flex-wrap rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
          {(
            [
              { id: 'convex', label: 'Equiconvex Lens' },
              { id: 'concave', label: 'Equiconcave Lens' },
              { id: 'air-bubble', label: 'Air Bubble in Water (n₂=1.00)' },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setIsSweeping(false);
                setMode(g.id);
                if (g.id === 'air-bubble') {
                  setN1(1.33);
                  setN2(1.0);
                } else if (n2 < 1.1) {
                  setN2(1.5);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === g.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* 5 Instant NCERT Exam Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsSweeping(false);
              setMode('convex');
              setN1(1.0);
              setN2(1.5);
              setAbsR(20);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-cyan-400 text-cyan-300 transition-colors cursor-pointer"
          >
            Glass in Air (n₁=1.00, n₂=1.50)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSweeping(false);
              setMode('convex');
              setN1(1.33);
              setN2(1.5);
              setAbsR(20);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-sky-400 text-sky-300 transition-colors cursor-pointer"
          >
            Submerged in Water (n₁=1.33)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSweeping(false);
              setMode('convex');
              setN1(1.5);
              setN2(1.5);
              setAbsR(20);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:border-amber-400 text-amber-300 transition-colors cursor-pointer"
          >
            Optically Invisible (n₁ = n₂ = 1.50)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSweeping(false);
              setMode('convex');
              setN1(1.63);
              setN2(1.5);
              setAbsR(20);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/40 bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 transition-colors cursor-pointer"
          >
            Denser Liquid Flip (CS₂, n₁=1.63)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSweeping(false);
              setMode('air-bubble');
              setN1(1.33);
              setN2(1.0);
              setAbsR(20);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-indigo-500/40 bg-indigo-950/40 hover:bg-indigo-900/50 text-indigo-300 transition-colors cursor-pointer"
          >
            Air Bubble in Water
          </button>
        </div>

        {/* Sliders + Animate Sweep Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/80 border border-slate-800 rounded-xl p-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300 font-medium">Surrounding Medium (n₁)</span>
              <span className="font-mono font-bold text-amber-300">{n1.toFixed(2)}</span>
            </div>
            <input
              type="range"
              aria-label="Surrounding Medium n1"
              min={1.0}
              max={2.0}
              step={0.01}
              value={n1}
              onChange={(e) => {
                setIsSweeping(false);
                setN1(Number(e.target.value));
              }}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300 font-medium">Lens / Pocket Material (n₂)</span>
              <span className="font-mono font-bold text-cyan-300">{n2.toFixed(2)}</span>
            </div>
            <input
              type="range"
              aria-label="Lens Material n2"
              min={1.0}
              max={2.0}
              step={0.01}
              value={n2}
              onChange={(e) => {
                setIsSweeping(false);
                setN2(Number(e.target.value));
              }}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300 font-medium">Radius |R|</span>
              <span className="font-mono font-bold text-emerald-300">{absR} cm</span>
            </div>
            <input
              type="range"
              aria-label="Radius of Curvature R"
              min={10}
              max={40}
              step={1}
              value={absR}
              onChange={(e) => {
                setIsSweeping(false);
                setAbsR(Number(e.target.value));
              }}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        {/* High-DPI Optical Tank & Synchronized Graph */}
        <div ref={wrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
          <canvas ref={canvasRef} className="block w-full" />
        </div>

        {/* Action Strip & Nature Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!isSweeping) n1SweepRef.current = n1;
                setIsSweeping((s) => !s);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                isSweeping
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
              }`}
            >
              {isSweeping ? 'Pause Sweep' : 'Animate Sweep'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSweeping(false);
                setMode('convex');
                setN1(1.0);
                setN2(1.5);
                setAbsR(20);
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border ${
              physics.isInvisible
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                : physics.isDiverging
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
            }`}
          >
            {physics.isInvisible
              ? 'INVISIBLE / PLANE GLASS (f = ∞)'
              : physics.isDiverging
              ? mode === 'convex' || mode === 'air-bubble'
                ? 'DIVERGING — NATURE FLIPPED!'
                : 'DIVERGING LENS'
              : mode === 'concave'
              ? 'CONVERGING — NATURE FLIPPED!'
              : 'CONVERGING LENS'}
          </span>
        </div>

        {/* Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Focal Length (f)</div>
            <div className="font-mono font-bold text-sm text-white mt-0.5">
              {physics.isInvisible ? '∞ cm' : `${physics.fCm > 0 ? '+' : ''}${physics.fCm.toFixed(1)} cm`}
            </div>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-cyan-400">Power (P = 1/f)</div>
            <div className="font-mono font-bold text-sm text-cyan-300 mt-0.5">
              {physics.isInvisible ? '0.00 D' : `${physics.powerD > 0 ? '+' : ''}${physics.powerD.toFixed(2)} D`}
            </div>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-amber-400">Relative Index (n₂/n₁)</div>
            <div className="font-mono font-bold text-sm text-amber-300 mt-0.5">{physics.relN.toFixed(3)}</div>
          </div>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-emerald-400">Optical Sign Rule</div>
            <div className="font-mono font-bold text-xs text-emerald-300 mt-1">
              {n2 > n1 ? 'n₂ > n₁ (Normal)' : Math.abs(n2 - n1) < 0.005 ? 'n₂ = n₁ (Matched)' : 'n₁ > n₂ (Flipped!)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Class12LensMakerSim;
