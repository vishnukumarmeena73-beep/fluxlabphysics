/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class 10 Light (Reflection and Refraction) Interactive Simulations Suite
 * Built with pure React state + SVG for 60fps zero-lag performance.
 *
 * Labs included:
 * 1. MirrorRayBenchSim (Note 1.2 — Mirror Formula & Magnification)
 * 2. RefractionSlabSim (Note 1.3 — Snell's Law & Glass Slab)
 * 3. LensRayBenchSim (Note 1.4 — Spherical Lenses & Ray Diagrams)
 * 4. LensPowerCombinerSim (Note 1.5 — Power of a Lens & Lenses in Contact)
 */

import React, { useState, useMemo, useRef, useCallback } from 'react';

// ============================================================================
// HELPER FUNCTIONS & MATH UTILITIES
// ============================================================================

/**
 * Algebraic ray-tracing helper to calculate collinear y-coordinate at any targetX.
 */
export function lineY(x1: number, y1: number, x2: number, y2: number, targetX: number): number {
  if (Math.abs(x2 - x1) < 1e-4) return y1;
  return Number((y1 + ((y2 - y1) / (x2 - x1)) * (targetX - x1)).toFixed(2));
}

/**
 * Cleanly format numbers with proper negative sign and decimal places.
 */
function fmtNum(val: number, decimals = 1, unit = ''): string {
  if (!isFinite(val)) return '∞';
  const s = Math.abs(val) < 0.001 ? '0' : val.toFixed(decimals);
  const formatted = s.replace(/^-/, '−');
  return unit ? `${formatted} ${unit}` : formatted;
}

// ============================================================================
// REUSABLE COLLAPSIBLE DRAWER WRAPPER
// ============================================================================

export interface InteractiveLabDrawerProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export const InteractiveLabDrawer: React.FC<InteractiveLabDrawerProps> = ({
  title,
  subtitle,
  children,
  defaultExpanded = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultExpanded);

  return (
    <div className="my-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 p-4 shadow-xl shadow-emerald-950/10 not-prose transition-all duration-300">
      {/* Header Banner Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex w-full items-center justify-between gap-4 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:scale-105 group-hover:bg-emerald-500/20 group-hover:border-emerald-400 transition-all duration-200">
            {/* Beaker / Lab Icon */}
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 3h15" />
              <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
              <path d="M6 14h12" />
              <path d="M10 9h4" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                Interactive Lab
              </span>
              <span className="text-xs font-semibold text-slate-400">Class X Optics</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-400 line-clamp-1">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Action Pill */}
        <div className="flex items-center gap-2 shrink-0">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            isOpen
              ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/80 shadow-sm'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold shadow-md shadow-emerald-500/20 group-hover:scale-105'
          }`}>
            <span>{isOpen ? 'Collapse Lab' : 'Try It Live'}</span>
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
      </button>

      {/* Expanded Interactive Simulation Canvas */}
      {isOpen && (
        <div className="mt-4 pt-4 border-t border-slate-800/80 animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// LAB 1: SPHERICAL MIRROR RAY BENCH SIMULATOR
// Note 1.2: Mirror Formula (1/v + 1/u = 1/f) & Linear Magnification (m = -v/u)
// ============================================================================

export const MirrorRayBenchSim: React.FC = () => {
  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');
  const [uAbs, setUAbs] = useState<number>(45); // positive slider distance |u| in cm
  const [fAbs, setFAbs] = useState<number>(20); // |f| in cm
  const [h, setH] = useState<number>(15); // object height in cm
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  // Sign convention application
  const u = -uAbs; // Object is always in front (u < 0)
  const f = mirrorType === 'concave' ? -fAbs : fAbs;

  // Mirror formula: 1/v = 1/f - 1/u = (u - f)/(u*f) => v = (u*f)/(u - f)
  const denom = u - f;
  const isInfinity = Math.abs(denom) < 0.8;
  const v = isInfinity ? (u < f ? -Infinity : Infinity) : (u * f) / denom;
  const m = isInfinity ? -Infinity : -v / u;
  const hPrime = isInfinity ? -Infinity : m * h;

  // SVG Geometry Scales
  // ViewBox: 0 0 720 260
  const y0 = 130; // Principal axis y-coordinate
  const xPole = 460; // Pole P x-coordinate
  const scaleX = 3.6; // px per cm
  const scaleY = 2.4; // px per cm

  // Focus and Center of Curvature positions
  const xF = xPole + f * scaleX;
  const xC = xPole + 2 * f * scaleX;

  // Object coordinates
  const xObj = xPole + u * scaleX;
  const hObjPx = h * scaleY;
  const yObjTop = y0 - hObjPx;

  // Image coordinates
  const xImg = isInfinity ? -999 : xPole + v * scaleX;
  const hImgPx = isInfinity ? 0 : hPrime * scaleY;
  const yImgTop = isInfinity ? y0 : y0 - hImgPx;

  // Direct Pointer Dragging on Object Arrow
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const svgX = (clientX / rect.width) * 720;
    // u = (svgX - xPole) / scaleX
    const newUAbs = Math.round((xPole - svgX) / scaleX);
    if (newUAbs >= 8 && newUAbs <= 85) {
      setUAbs(newUAbs);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.target as Element).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already lost
    }
  };

  // Presets
  const applyPreset = (type: 'concave' | 'convex', uVal: number, fVal = 20) => {
    setMirrorType(type);
    setFAbs(fVal);
    setUAbs(uVal);
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        {/* Mirror Toggle */}
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMirrorType('concave')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mirrorType === 'concave'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Concave Mirror (Converging)
          </button>
          <button
            type="button"
            onClick={() => setMirrorType('convex')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mirrorType === 'convex'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Convex Mirror (Diverging)
          </button>
        </div>

        {/* NCERT Board Preset Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-500 font-semibold mr-1">NCERT Presets:</span>
          {mirrorType === 'concave' ? (
            <>
              <button
                type="button"
                onClick={() => applyPreset('concave', 55)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs > 42 ? 'bg-slate-800 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Beyond C (u &gt; 2f)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('concave', 40)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs === 40 ? 'bg-slate-800 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                At C (u = 2f)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('concave', 30)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs > 20 && uAbs < 40 ? 'bg-slate-800 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Between C &amp; F
              </button>
              <button
                type="button"
                onClick={() => applyPreset('concave', 20)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs === 20 ? 'bg-slate-800 text-amber-400 border-amber-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                At F (v = ∞)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('concave', 12)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs < 20 ? 'bg-slate-800 text-cyan-400 border-cyan-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Between P &amp; F (Virtual)
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => applyPreset('convex', 65)}
                className="px-2 py-1 rounded-md border bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
              >
                Far Object (u = −65 cm)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('convex', 30)}
                className="px-2 py-1 rounded-md border bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
              >
                Close Object (u = −30 cm)
              </button>
            </>
          )}
        </div>
      </div>

      {/* Interactive Ray Bench SVG */}
      <div className="relative rounded-2xl bg-slate-950 p-2 border border-slate-800 overflow-hidden select-none">
        <svg
          ref={svgRef}
          viewBox="0 0 720 260"
          className="w-full h-auto rounded-xl touch-none"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <defs>
            {/* Arrowhead Markers */}
            <marker id="m-cyan-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
            </marker>
            <marker id="m-amber-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24" />
            </marker>
            <marker id="m-obj-head" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 8 L 5 1 L 9 8 z" fill="#10b981" />
            </marker>
            <marker id="m-img-head-real" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 8 L 5 1 L 9 8 z" fill="#f59e0b" />
            </marker>
            <marker id="m-img-head-virt" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 8 L 5 1 L 9 8 z" fill="#38bdf8" />
            </marker>

            {/* Mirror silver hatching pattern */}
            <pattern id="mirror-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* Background Grid Lines */}
          <line x1="20" y1={y0} x2="700" y2={y0} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="660" y={y0 - 6} fill="#64748b" fontSize="10" fontWeight="bold">Principal Axis</text>

          {/* Mirror Curvature & Silvering */}
          {mirrorType === 'concave' ? (
            <g>
              {/* Concave Mirror Silvering Backing */}
              <path d={`M ${xPole - 20} 25 A 240 240 0 0 1 ${xPole - 20} 235 L ${xPole - 8} 235 A 240 240 0 0 0 ${xPole - 8} 25 Z`} fill="url(#mirror-hatch)" />
              {/* Concave Reflecting Surface */}
              <path d={`M ${xPole - 20} 25 A 240 240 0 0 1 ${xPole - 20} 235`} fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
              {/* Silvering Hairs */}
              {[40, 70, 100, 130, 160, 190, 220].map((y) => (
                <line key={y} x1={xPole - 18} y1={y} x2={xPole - 8} y2={y - 8} stroke="#64748b" strokeWidth="1.2" />
              ))}
            </g>
          ) : (
            <g>
              {/* Convex Mirror Silvering Backing */}
              <path d={`M ${xPole + 20} 25 A 240 240 0 0 0 ${xPole + 20} 235 L ${xPole + 8} 235 A 240 240 0 0 1 ${xPole + 8} 25 Z`} fill="url(#mirror-hatch)" />
              {/* Convex Reflecting Surface */}
              <path d={`M ${xPole + 20} 25 A 240 240 0 0 0 ${xPole + 20} 235`} fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
              {/* Silvering Hairs */}
              {[40, 70, 100, 130, 160, 190, 220].map((y) => (
                <line key={y} x1={xPole + 18} y1={y} x2={xPole + 28} y2={y - 8} stroke="#64748b" strokeWidth="1.2" />
              ))}
            </g>
          )}

          {/* Reference Points: P, F, C */}
          {/* Pole P */}
          <circle cx={xPole} cy={y0} r="3.5" fill="#f8fafc" />
          <text x={xPole + 6} y={y0 + 16} fill="#f8fafc" fontSize="11" fontWeight="bold">P</text>

          {/* Focus F */}
          {xF >= 20 && xF <= 700 && (
            <g>
              <circle cx={xF} cy={y0} r="4" fill="#38bdf8" />
              <text x={xF - 4} y={y0 + 16} fill="#38bdf8" fontSize="11" fontWeight="bold">F</text>
            </g>
          )}

          {/* Center of Curvature C */}
          {xC >= 20 && xC <= 700 && (
            <g>
              <circle cx={xC} cy={y0} r="4" fill="#a855f7" />
              <text x={xC - 4} y={y0 + 16} fill="#a855f7" fontSize="11" fontWeight="bold">C</text>
            </g>
          )}

          {/* Ray Tracing */}
          {/* 1. Incident Ray 1: Parallel from Object to Mirror */}
          <line x1={xObj} y1={yObjTop} x2={xPole} y2={yObjTop} stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#m-cyan-arrow)" />

          {/* 2. Reflected Ray 1: Through / Diverging from F */}
          {mirrorType === 'concave' ? (
            !isInfinity ? (
              v < 0 ? (
                // Real Image: passes through F to left
                <>
                  <line
                    x1={xPole}
                    y1={yObjTop}
                    x2={xF}
                    y2={y0}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    markerEnd="url(#m-amber-arrow)"
                  />
                  <line
                    x1={xF}
                    y1={y0}
                    x2={30}
                    y2={lineY(xPole, yObjTop, xF, y0, 30)}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                  />
                </>
              ) : (
                // Virtual Image: reflected to left, dashed to right into mirror
                <>
                  <line
                    x1={xPole}
                    y1={yObjTop}
                    x2={xF}
                    y2={y0}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    markerEnd="url(#m-amber-arrow)"
                  />
                  <line
                    x1={xF}
                    y1={y0}
                    x2={30}
                    y2={lineY(xPole, yObjTop, xF, y0, 30)}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                  />
                  <line
                    x1={xPole}
                    y1={yObjTop}
                    x2={xImg}
                    y2={yImgTop}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </>
              )
            ) : (
              // Object at F: Reflected ray parallel to ray 2
              <line
                x1={xPole}
                y1={yObjTop}
                x2={30}
                y2={lineY(xPole, yObjTop, xF, y0, 30)}
                stroke="#fbbf24"
                strokeWidth="1.8"
                markerEnd="url(#m-amber-arrow)"
              />
            )
          ) : (
            // Convex Mirror: reflects away from virtual focus F
            <>
              <line
                x1={xPole}
                y1={yObjTop}
                x2={30}
                y2={lineY(xF, y0, xPole, yObjTop, 30)}
                stroke="#fbbf24"
                strokeWidth="1.8"
                markerEnd="url(#m-amber-arrow)"
              />
              <line
                x1={xPole}
                y1={yObjTop}
                x2={xF}
                y2={y0}
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </>
          )}

          {/* 3. Incident Ray 2: Directed to Pole P */}
          <line x1={xObj} y1={yObjTop} x2={xPole} y2={y0} stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#m-cyan-arrow)" />

          {/* 4. Reflected Ray 2: Symmetric Reflection at Pole P */}
          {(() => {
            const angleSlope = (y0 - yObjTop) / (xPole - xObj);
            const yReflLeft = y0 + angleSlope * (xPole - 30);
            return (
              <>
                <line
                  x1={xPole}
                  y1={y0}
                  x2={30}
                  y2={yReflLeft}
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                  markerEnd="url(#m-amber-arrow)"
                />
                {(mirrorType === 'convex' || (mirrorType === 'concave' && v > 0)) && !isInfinity && (
                  <line
                    x1={xPole}
                    y1={y0}
                    x2={xImg}
                    y2={yImgTop}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}
              </>
            );
          })()}

          {/* OBJECT ARROW (Draggable Handle) */}
          <g
            className="cursor-ew-resize group"
            onPointerDown={handlePointerDown}
          >
            {/* Object Arrow Body */}
            <line
              x1={xObj}
              y1={y0}
              x2={xObj}
              y2={yObjTop}
              stroke="#10b981"
              strokeWidth="3.2"
              markerEnd="url(#m-obj-head)"
            />
            {/* Drag Handle Halo */}
            <circle cx={xObj} cy={yObjTop} r="8" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.5" />
            <text x={xObj - 8} y={yObjTop - 12} fill="#34d399" fontSize="11" fontWeight="bold">
              Object (A)
            </text>
            <text x={xObj - 6} y={y0 + 16} fill="#34d399" fontSize="10">
              B
            </text>
          </g>

          {/* IMAGE ARROW */}
          {!isInfinity && xImg >= 20 && xImg <= 700 && (
            <g>
              <line
                x1={xImg}
                y1={y0}
                x2={xImg}
                y2={yImgTop}
                stroke={v < 0 ? '#f59e0b' : '#38bdf8'}
                strokeWidth="2.8"
                strokeDasharray={v > 0 ? '4 3' : undefined}
                markerEnd={v < 0 ? 'url(#m-img-head-real)' : 'url(#m-img-head-virt)'}
              />
              <text
                x={xImg - 10}
                y={yImgTop + (hPrime < 0 ? 18 : -10)}
                fill={v < 0 ? '#fbbf24' : '#38bdf8'}
                fontSize="11"
                fontWeight="bold"
              >
                {"A'"}
              </text>
              <text x={xImg - 6} y={y0 + (hPrime < 0 ? -6 : 16)} fill={v < 0 ? '#fbbf24' : '#38bdf8'} fontSize="10">
                {"B'"}
              </text>
            </g>
          )}

          {/* Infinity Label Indicator */}
          {isInfinity && (
            <g>
              <text x="80" y="80" fill="#fbbf24" fontSize="13" fontWeight="bold">
                ⚡ Parallel Reflected Rays → Image at Infinity (v = −∞)
              </text>
            </g>
          )}
        </svg>

        {/* Drag Hint Overlay */}
        <div className="absolute top-3 left-3 text-[10px] text-slate-400 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-md backdrop-blur-sm pointer-events-none">
          <span className="text-emerald-400 font-bold">Tip:</span> Drag green object arrow or use sliders below
        </div>
      </div>

      {/* Real-Time Live HUD Sign Convention Readout Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Object Distance (u)</div>
          <div className="text-base font-extrabold text-emerald-400 font-mono mt-0.5">
            {fmtNum(u, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Always negative</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Focal Length (f)</div>
          <div className="text-base font-extrabold text-sky-400 font-mono mt-0.5">
            {fmtNum(f, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {mirrorType === 'concave' ? 'f < 0 (Concave)' : 'f > 0 (Convex)'}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Image Distance (v)</div>
          <div className="text-base font-extrabold text-amber-400 font-mono mt-0.5">
            {isInfinity ? '∞ (Infinity)' : fmtNum(v, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isInfinity ? 'At focal plane' : v < 0 ? 'Real (In front)' : 'Virtual (Behind)'}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Magnification (m)</div>
          <div className="text-base font-extrabold text-purple-400 font-mono mt-0.5">
            {isInfinity ? '∞' : fmtNum(m, 2)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isInfinity ? 'Infinitely enlarged' : m < 0 ? 'Inverted (Real)' : 'Erect (Virtual)'}
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-center">
          <div className="text-[10px] uppercase font-bold text-slate-500">Image Nature</div>
          <div className="mt-0.5">
            {isInfinity ? (
              <span className="text-xs font-bold text-amber-400">Real, Inverted at ∞</span>
            ) : v < 0 ? (
              <span className="text-xs font-bold text-emerald-400">Real &amp; Inverted</span>
            ) : (
              <span className="text-xs font-bold text-cyan-400">Virtual &amp; Erect</span>
            )}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isInfinity
              ? 'Highly Enlarged'
              : Math.abs(m) > 1.05
              ? 'Enlarged'
              : Math.abs(m) < 0.95
              ? 'Diminished'
              : 'Same Size'}
          </div>
        </div>
      </div>

      {/* Fine-Tuning Slider Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Object Distance |u|:</span>
            <span className="text-emerald-400 font-mono">{uAbs} cm</span>
          </div>
          <input
            type="range"
            min="10"
            max="80"
            step="1"
            value={uAbs}
            onChange={(e) => setUAbs(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Focal Length |f|:</span>
            <span className="text-sky-400 font-mono">{fAbs} cm</span>
          </div>
          <input
            type="range"
            min="12"
            max="30"
            step="1"
            value={fAbs}
            onChange={(e) => setFAbs(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Object Height h:</span>
            <span className="text-purple-400 font-mono">{h} cm</span>
          </div>
          <input
            type="range"
            min="5"
            max="25"
            step="1"
            value={h}
            onChange={(e) => setH(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LAB 2: REFRACTION THROUGH GLASS SLAB & SNELL'S LAW
// Note 1.3: Snell's Law (sin i / sin r = n), Lateral Shift d = t*sin(i-r)/cos r
// ============================================================================

export const RefractionSlabSim: React.FC = () => {
  const [mode, setMode] = useState<'slab' | 'single'>('slab');
  const [angleI, setAngleI] = useState<number>(45); // Angle of incidence in degrees
  const [thickness, setThickness] = useState<number>(6); // Slab thickness in cm
  const [medium, setMedium] = useState<{ name: string; n: number }>({
    name: 'Crown Glass',
    n: 1.52,
  });

  // Media Presets
  const mediumPresets = [
    { name: 'Water', n: 1.33 },
    { name: 'Kerosene', n: 1.44 },
    { name: 'Crown Glass', n: 1.52 },
    { name: 'Diamond', n: 2.42 },
  ];

  // Optical Calculations
  const iRad = (angleI * Math.PI) / 180;
  // Snell's Law: 1 * sin(i) = n * sin(r) => sin(r) = sin(i) / n
  const sinR = Math.sin(iRad) / medium.n;
  const rRad = Math.asin(sinR);
  const angleR = (rRad * 180) / Math.PI;

  // Lateral displacement: d = t * sin(i - r) / cos(r)
  const dCm = mode === 'slab' && angleI > 0 ? (thickness * Math.sin(iRad - rRad)) / Math.cos(rRad) : 0;
  const dMm = dCm * 10;

  // Speed of light in medium: v = c / n
  const c = 3.0; // 10^8 m/s
  const vMedium = c / medium.n;
  const speedPct = Math.round((1 / medium.n) * 100);

  // SVG Geometry Scales
  // ViewBox: 0 0 720 280
  const xNormal = 340;
  const yTopInterface = 80;
  const pxPerCm = 14;
  const slabHeightPx = thickness * pxPerCm;
  const yBottomInterface = yTopInterface + slabHeightPx;

  // Incident ray entry point: O1 = (xNormal, yTopInterface)
  const lenInc = 85;
  const xIncStart = xNormal - lenInc * Math.sin(iRad);
  const yIncStart = yTopInterface - lenInc * Math.cos(iRad);

  // Refracted ray exit point at bottom: O2
  const xRefExit = xNormal + slabHeightPx * Math.tan(rRad);
  const yRefExit = yBottomInterface;

  // Emergent ray in air: emerges at angle e = i
  const lenEmerg = 85;
  const xEmergEnd = xRefExit + lenEmerg * Math.sin(iRad);
  const yEmergEnd = yBottomInterface + lenEmerg * Math.cos(iRad);

  // Straight undeviated line continuing along angle i from O1
  const straightTotalY = yEmergEnd - yTopInterface;
  const xStraightEnd = xNormal + straightTotalY * Math.tan(iRad);

  return (
    <div className="space-y-4">
      {/* Controls & Medium Presets Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        {/* Mode Toggle */}
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('slab')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mode === 'slab' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Parallel Glass Slab (Lateral Shift)
          </button>
          <button
            type="button"
            onClick={() => setMode('single')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mode === 'single' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Single Interface (Snell's Law)
          </button>
        </div>

        {/* Medium Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-500 font-semibold mr-1">Optical Medium:</span>
          {mediumPresets.map((m) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setMedium(m)}
              className={`px-2.5 py-1 rounded-md border transition-all ${
                medium.name === m.name
                  ? 'bg-slate-800 text-emerald-400 border-emerald-500/50 font-bold'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {m.name} (n={m.n})
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Slab SVG */}
      <div className="relative rounded-2xl bg-slate-950 p-2 border border-slate-800 overflow-hidden select-none">
        <svg viewBox="0 0 720 280" className="w-full h-auto rounded-xl">
          <defs>
            <marker id="m-inc-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
            </marker>
            <marker id="m-ref-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24" />
            </marker>
            <marker id="m-emerg-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399" />
            </marker>
          </defs>

          {/* Slab / Medium Box */}
          <rect
            x="60"
            y={yTopInterface}
            width="600"
            height={mode === 'slab' ? slabHeightPx : 180}
            fill="#0284c7"
            fillOpacity="0.12"
            stroke="#0ea5e9"
            strokeWidth="1.8"
            rx="4"
          />

          {/* Medium Label Inside Slab */}
          <text x="80" y={yTopInterface + 24} fill="#38bdf8" fontSize="12" fontWeight="bold">
            {medium.name} (Optically Denser, n = {medium.n})
          </text>
          <text x="80" y={yTopInterface - 12} fill="#94a3b8" fontSize="11" fontWeight="bold">
            Air (Optically Rarer, n₁ = 1.0003)
          </text>
          {mode === 'slab' && (
            <text x="80" y={yBottomInterface + 20} fill="#94a3b8" fontSize="11" fontWeight="bold">
              Air (n₁ = 1.0003) — Emergent Medium
            </text>
          )}

          {/* Normal N1 at Top Interface */}
          <line
            x1={xNormal}
            y1="25"
            x2={xNormal}
            y2={mode === 'slab' ? yTopInterface + 50 : 255}
            stroke="#64748b"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <text x={xNormal + 6} y="40" fill="#94a3b8" fontSize="10" fontWeight="bold">N₁</text>

          {/* Normal N2 at Bottom Interface (Slab mode) */}
          {mode === 'slab' && (
            <>
              <line
                x1={xRefExit}
                y1={yBottomInterface - 40}
                x2={xRefExit}
                y2={yBottomInterface + 70}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <text x={xRefExit + 6} y={yBottomInterface + 65} fill="#94a3b8" fontSize="10" fontWeight="bold">N₂</text>
            </>
          )}

          {/* 1. Incident Ray */}
          <line
            x1={xIncStart}
            y1={yIncStart}
            x2={xNormal}
            y2={yTopInterface}
            stroke="#38bdf8"
            strokeWidth="2.4"
            markerEnd="url(#m-inc-arrow)"
          />

          {/* Point of Incidence O1 */}
          <circle cx={xNormal} cy={yTopInterface} r="3.5" fill="#38bdf8" />
          <text x={xNormal - 18} y={yTopInterface - 8} fill="#38bdf8" fontSize="11" fontWeight="bold">O₁</text>

          {/* Angle i Arc */}
          {angleI > 5 && (
            <path
              d={`M ${xNormal} ${yTopInterface - 30} A 30 30 0 0 0 ${xNormal - 30 * Math.sin(iRad)} ${yTopInterface - 30 * Math.cos(iRad)}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
          )}
          <text x={xNormal - 26} y={yTopInterface - 35} fill="#38bdf8" fontSize="10" fontWeight="bold">
            i = {angleI}°
          </text>

          {/* 2. Refracted Ray inside Medium */}
          <line
            x1={xNormal}
            y1={yTopInterface}
            x2={mode === 'slab' ? xRefExit : xNormal + (250 - yTopInterface) * Math.tan(rRad)}
            y2={mode === 'slab' ? yBottomInterface : 250}
            stroke="#fbbf24"
            strokeWidth="2.4"
            markerEnd="url(#m-ref-arrow)"
          />

          {/* Angle r Arc */}
          {angleR > 3 && (
            <path
              d={`M ${xNormal} ${yTopInterface + 30} A 30 30 0 0 0 ${xNormal + 30 * Math.sin(rRad)} ${yTopInterface + 30 * Math.cos(rRad)}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1.5"
            />
          )}
          <text x={xNormal + 14} y={yTopInterface + 35} fill="#fbbf24" fontSize="10" fontWeight="bold">
            r = {fmtNum(angleR, 1)}°
          </text>

          {/* 3. Slab Mode: Emergent Ray & Undeviated Original Path */}
          {mode === 'slab' && (
            <>
              {/* Point of Emergence O2 */}
              <circle cx={xRefExit} cy={yBottomInterface} r="3.5" fill="#34d399" />
              <text x={xRefExit - 20} y={yBottomInterface + 18} fill="#34d399" fontSize="11" fontWeight="bold">O₂</text>

              {/* Emergent Ray (e = i) */}
              <line
                x1={xRefExit}
                y1={yBottomInterface}
                x2={xEmergEnd}
                y2={yEmergEnd}
                stroke="#34d399"
                strokeWidth="2.4"
                markerEnd="url(#m-emerg-arrow)"
              />
              <text x={xEmergEnd + 8} y={yEmergEnd} fill="#34d399" fontSize="10" fontWeight="bold">
                Emergent Ray (e = {angleI}°)
              </text>

              {/* Dashed Undeviated Path of Original Incident Ray */}
              <line
                x1={xNormal}
                y1={yTopInterface}
                x2={xStraightEnd}
                y2={yEmergEnd}
                stroke="#38bdf8"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />

              {/* Lateral Displacement Dimension Bracket */}
              {angleI > 5 && (
                <g>
                  {/* Perpendicular offset bracket */}
                  <line
                    x1={xRefExit + 35 * Math.sin(iRad)}
                    y1={yBottomInterface + 35 * Math.cos(iRad)}
                    x2={xRefExit + 35 * Math.sin(iRad) + (dCm * pxPerCm) * Math.cos(iRad)}
                    y2={yBottomInterface + 35 * Math.cos(iRad) - (dCm * pxPerCm) * Math.sin(iRad)}
                    stroke="#f43f5e"
                    strokeWidth="1.8"
                  />
                  <text
                    x={xRefExit + 45}
                    y={yBottomInterface + 40}
                    fill="#f43f5e"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    Lateral Shift d = {fmtNum(dCm, 2, 'cm')} ({fmtNum(dMm, 1, 'mm')})
                  </text>
                </g>
              )}
            </>
          )}

          {/* Slab Thickness Indicator on Right Side */}
          {mode === 'slab' && (
            <g>
              <line x1="675" y1={yTopInterface} x2="675" y2={yBottomInterface} stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="670" y1={yTopInterface} x2="680" y2={yTopInterface} stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="670" y1={yBottomInterface} x2="680" y2={yBottomInterface} stroke="#94a3b8" strokeWidth="1.5" />
              <text x="640" y={yTopInterface + slabHeightPx / 2 + 4} fill="#cbd5e1" fontSize="11" fontWeight="bold">
                t = {thickness} cm
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Live Readout & Speed of Light Comparison Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
          <div className="text-[10px] uppercase font-bold text-slate-500">Angle of Incidence (i)</div>
          <div className="text-base font-extrabold text-sky-400 font-mono mt-0.5">{angleI}°</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Air interface</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
          <div className="text-[10px] uppercase font-bold text-slate-500">Angle of Refraction (r)</div>
          <div className="text-base font-extrabold text-amber-400 font-mono mt-0.5">{fmtNum(angleR, 2)}°</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Bends towards normal (i &gt; r)</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
          <div className="text-[10px] uppercase font-bold text-slate-500">Lateral Shift (d)</div>
          <div className="text-base font-extrabold text-rose-400 font-mono mt-0.5">
            {fmtNum(dCm, 2, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {mode === 'slab' ? `d ∝ thickness t and angle i` : 'Slab mode only'}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
          <div className="text-[10px] uppercase font-bold text-slate-500">Speed of Light (v = c/n)</div>
          <div className="text-base font-extrabold text-emerald-400 font-mono mt-0.5">
            {fmtNum(vMedium, 2)} × 10⁸ m/s
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">{speedPct}% of vacuum speed (c)</div>
        </div>
      </div>

      {/* Speed Comparison Visual Progress Bar */}
      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="font-semibold text-slate-300">Light Speed Comparison:</span>
          <span className="text-emerald-400 font-bold">{medium.name} slows light by {100 - speedPct}%</span>
        </div>
        <div className="space-y-1.5 text-[11px]">
          <div>
            <div className="flex justify-between text-slate-400 mb-0.5">
              <span>Vacuum / Air: c = 3.00 × 10⁸ m/s</span>
              <span>100%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-sky-400 rounded-full w-full" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-slate-400 mb-0.5">
              <span>{medium.name}: v = {fmtNum(vMedium, 2)} × 10⁸ m/s</span>
              <span>{speedPct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${speedPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Angle of Incidence (i):</span>
            <span className="text-sky-400 font-mono">{angleI}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            step="1"
            value={angleI}
            onChange={(e) => setAngleI(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Slab Thickness (t):</span>
            <span className="text-emerald-400 font-mono">{thickness} cm</span>
          </div>
          <input
            type="range"
            min="3"
            max="10"
            step="0.5"
            value={thickness}
            onChange={(e) => setThickness(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LAB 3: SPHERICAL LENS RAY BENCH & HIGH-YIELD CBQ COVERED-LENS SIMULATOR
// Note 1.4: Lens Formula (1/v - 1/u = 1/f), Magnification (m = v/u) & CBQ Covered Lens
// ============================================================================

export const LensRayBenchSim: React.FC = () => {
  const [lensType, setLensType] = useState<'convex' | 'concave'>('convex');
  const [uAbs, setUAbs] = useState<number>(40); // |u| in cm
  const [fAbs, setFAbs] = useState<number>(20); // |f| in cm
  const [h, setH] = useState<number>(15); // object height in cm
  const [coverLowerHalf, setCoverLowerHalf] = useState<boolean>(false); // CBQ Black Paper Shutter
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  // Sign convention application:
  // u < 0 always
  const u = -uAbs;
  // f > 0 for convex (converging), f < 0 for concave (diverging)
  const f = lensType === 'convex' ? fAbs : -fAbs;

  // Thin Lens Formula: 1/v - 1/u = 1/f => 1/v = 1/f + 1/u = (u + f)/(u*f) => v = (u*f)/(u + f)
  const denom = u + f;
  const isInfinity = Math.abs(denom) < 0.8;
  const v = isInfinity ? (u < -f ? -Infinity : Infinity) : (u * f) / denom;
  const m = isInfinity ? -Infinity : v / u;
  const hPrime = isInfinity ? -Infinity : m * h;

  // Object-to-image total distance D = |u| + v (for real images)
  const totalSeparation = !isInfinity && v > 0 ? uAbs + v : null;

  // SVG Geometry Scales
  // ViewBox: 0 0 720 260
  const y0 = 130; // Principal axis y-coordinate
  const xLens = 360; // Optical Centre O x-coordinate
  const scaleX = 3.6; // px per cm
  const scaleY = 2.4; // px per cm

  // Focus positions
  const xF1 = xLens - Math.abs(f) * scaleX;
  const x2F1 = xLens - 2 * Math.abs(f) * scaleX;
  const xF2 = xLens + Math.abs(f) * scaleX;
  const x2F2 = xLens + 2 * Math.abs(f) * scaleX;

  // Object coordinates
  const xObj = xLens + u * scaleX;
  const hObjPx = h * scaleY;
  const yObjTop = y0 - hObjPx;

  // Image coordinates
  const xImg = isInfinity ? -999 : xLens + v * scaleX;
  const hImgPx = isInfinity ? 0 : hPrime * scaleY;
  const yImgTop = isInfinity ? y0 : y0 - hImgPx;

  // Direct Pointer Dragging on Object Arrow
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const svgX = (clientX / rect.width) * 720;
    const newUAbs = Math.round((xLens - svgX) / scaleX);
    if (newUAbs >= 8 && newUAbs <= 85) {
      setUAbs(newUAbs);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.target as Element).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  // Presets
  const applyPreset = (type: 'convex' | 'concave', uVal: number, fVal = 20) => {
    setLensType(type);
    setFAbs(fVal);
    setUAbs(uVal);
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        {/* Lens Type Toggle */}
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setLensType('convex')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              lensType === 'convex' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Convex Lens (Converging)
          </button>
          <button
            type="button"
            onClick={() => setLensType('concave')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              lensType === 'concave' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Concave Lens (Diverging)
          </button>
        </div>

        {/* CBQ Black Paper Shutter Toggle */}
        <button
          type="button"
          onClick={() => setCoverLowerHalf((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
            coverLowerHalf
              ? 'bg-amber-950 text-amber-300 border-amber-600/80 shadow-md shadow-amber-950/20'
              : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className={`inline-block h-2 w-2 rounded-full ${coverLowerHalf ? 'bg-amber-400 animate-pulse' : 'bg-slate-600'}`} />
          <span>Cover Lower Half with Black Paper</span>
        </button>

        {/* NCERT Board Presets */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] w-full pt-1 border-t border-slate-850">
          <span className="text-slate-500 font-semibold mr-1">NCERT Presets:</span>
          {lensType === 'convex' ? (
            <>
              <button
                type="button"
                onClick={() => applyPreset('convex', 55)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs > 42 ? 'bg-slate-800 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Beyond 2F₁ (u &gt; 2f)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('convex', 40)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs === 40 ? 'bg-slate-800 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                At 2F₁ (u = 2f, v = 2f)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('convex', 30)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs > 20 && uAbs < 40 ? 'bg-slate-800 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Between F₁ &amp; 2F₁
              </button>
              <button
                type="button"
                onClick={() => applyPreset('convex', 20)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs === 20 ? 'bg-slate-800 text-amber-400 border-amber-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                At F₁ (v = ∞)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('convex', 12)}
                className={`px-2 py-1 rounded-md border transition-colors ${
                  uAbs < 20 ? 'bg-slate-800 text-cyan-400 border-cyan-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Between O &amp; F₁ (Magnifying Glass)
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => applyPreset('concave', 60)}
                className="px-2 py-1 rounded-md border bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
              >
                Far Object (u = −60 cm)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('concave', 25)}
                className="px-2 py-1 rounded-md border bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
              >
                Near Object (u = −25 cm)
              </button>
            </>
          )}
        </div>
      </div>

      {/* CBQ Educational Callout Notice when Shutter is Enabled */}
      {coverLowerHalf && (
        <div className="flex items-start gap-3 bg-amber-950/40 border border-amber-500/40 p-3 rounded-xl text-xs text-amber-200">
          <span className="text-lg">💡</span>
          <div>
            <strong className="text-amber-300">CBQ Board Insight:</strong> The complete image is STILL formed! The lower half of the lens is covered, which blocks half the incident light rays, reducing the image brightness / intensity by 50% without changing the position (v), magnification (m), or size (h&apos;) of the image.
          </div>
        </div>
      )}

      {/* Interactive Ray Bench SVG */}
      <div className="relative rounded-2xl bg-slate-950 p-2 border border-slate-800 overflow-hidden select-none">
        <svg
          ref={svgRef}
          viewBox="0 0 720 260"
          className="w-full h-auto rounded-xl touch-none"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <defs>
            <marker id="m-lens-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
            </marker>
            <marker id="m-lens-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24" />
            </marker>
            <marker id="m-lens-obj-head" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 8 L 5 1 L 9 8 z" fill="#10b981" />
            </marker>
            <marker id="m-lens-img-head" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 8 L 5 1 L 9 8 z" fill="#f59e0b" />
            </marker>

            {/* Shutter Black Paper Crosshatch */}
            <pattern id="shutter-hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#f59e0b" strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* Principal Axis */}
          <line x1="20" y1={y0} x2="700" y2={y0} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="660" y={y0 - 6} fill="#64748b" fontSize="10" fontWeight="bold">Principal Axis</text>

          {/* Lens Body */}
          {lensType === 'convex' ? (
            <path
              d={`M ${xLens} 25 Q ${xLens + 22} ${y0} ${xLens} 235 Q ${xLens - 22} ${y0} ${xLens} 25`}
              fill="#0284c7"
              fillOpacity="0.2"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />
          ) : (
            <path
              d={`M ${xLens - 16} 25 Q ${xLens} ${y0} ${xLens - 16} 235 L ${xLens + 16} 235 Q ${xLens} ${y0} ${xLens + 16} 25 Z`}
              fill="#0284c7"
              fillOpacity="0.2"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />
          )}

          {/* Optical Centre O */}
          <circle cx={xLens} cy={y0} r="3.5" fill="#f8fafc" />
          <text x={xLens + 6} y={y0 + 16} fill="#f8fafc" fontSize="11" fontWeight="bold">O</text>

          {/* Focus Points F1, 2F1, F2, 2F2 */}
          <circle cx={xF1} cy={y0} r="3.5" fill="#38bdf8" />
          <text x={xF1 - 6} y={y0 + 16} fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>

          <circle cx={x2F1} cy={y0} r="3.5" fill="#a855f7" />
          <text x={x2F1 - 10} y={y0 + 16} fill="#a855f7" fontSize="10" fontWeight="bold">2F₁</text>

          <circle cx={xF2} cy={y0} r="3.5" fill="#38bdf8" />
          <text x={xF2 - 6} y={y0 + 16} fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>

          <circle cx={x2F2} cy={y0} r="3.5" fill="#a855f7" />
          <text x={x2F2 - 10} y={y0 + 16} fill="#a855f7" fontSize="10" fontWeight="bold">2F₂</text>

          {/* CBQ Black Paper Shutter Overlay over Lower Half of Lens */}
          {coverLowerHalf && (
            <g>
              <rect
                x={xLens - 24}
                y={y0}
                width="48"
                height="110"
                fill="url(#shutter-hatch)"
                stroke="#f59e0b"
                strokeWidth="1.8"
                rx="3"
              />
              <rect x={xLens - 22} y={y0 + 2} width="44" height="106" fill="#0f172a" fillOpacity="0.75" />
              <text x={xLens - 22} y={y0 + 55} fill="#fbbf24" fontSize="9" fontWeight="bold">
                Black Paper
              </text>
              <text x={xLens - 18} y={y0 + 68} fill="#fef08a" fontSize="8">
                (Lower Half)
              </text>
            </g>
          )}

          {/* RAY TRACING */}
          {/* Ray 1 (Parallel Ray from top of object to lens) */}
          <line x1={xObj} y1={yObjTop} x2={xLens} y2={yObjTop} stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#m-lens-cyan)" />

          {/* Refracted Ray 1 */}
          {lensType === 'convex' ? (
            !isInfinity ? (
              v > 0 ? (
                // Real Image: through F2 to (xImg, yImgTop)
                <>
                  <line
                    x1={xLens}
                    y1={yObjTop}
                    x2={xF2}
                    y2={y0}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    markerEnd="url(#m-lens-amber)"
                  />
                  <line
                    x1={xF2}
                    y1={y0}
                    x2={Math.min(700, xImg + 40)}
                    y2={lineY(xLens, yObjTop, xF2, y0, Math.min(700, xImg + 40))}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                  />
                </>
              ) : (
                // Virtual Image: refracted through F2, dashed backwards to virtual image
                <>
                  <line
                    x1={xLens}
                    y1={yObjTop}
                    x2={700}
                    y2={lineY(xLens, yObjTop, xF2, y0, 700)}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    markerEnd="url(#m-lens-amber)"
                  />
                  <line
                    x1={xLens}
                    y1={yObjTop}
                    x2={xImg}
                    y2={yImgTop}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </>
              )
            ) : (
              // Object at F: Refracted ray parallel
              <line
                x1={xLens}
                y1={yObjTop}
                x2={700}
                y2={lineY(xLens, yObjTop, xF2, y0, 700)}
                stroke="#fbbf24"
                strokeWidth="1.8"
                markerEnd="url(#m-lens-amber)"
              />
            )
          ) : (
            // Concave Lens: diverges away from F1
            <>
              <line
                x1={xLens}
                y1={yObjTop}
                x2={700}
                y2={lineY(xF1, y0, xLens, yObjTop, 700)}
                stroke="#fbbf24"
                strokeWidth="1.8"
                markerEnd="url(#m-lens-amber)"
              />
              <line
                x1={xLens}
                y1={yObjTop}
                x2={xF1}
                y2={y0}
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </>
          )}

          {/* Ray 2 (Through Optical Centre O) */}
          {/* Note: If coverLowerHalf is true and ray 2 passes below y0, it gets absorbed at the lens */}
          <line
            x1={xObj}
            y1={yObjTop}
            x2={xLens}
            y2={y0}
            stroke="#38bdf8"
            strokeWidth="1.8"
            markerEnd="url(#m-lens-cyan)"
          />

          {!coverLowerHalf ? (
            !isInfinity ? (
              <>
                <line
                  x1={xLens}
                  y1={y0}
                  x2={Math.min(700, xImg + 40)}
                  y2={lineY(xObj, yObjTop, xLens, y0, Math.min(700, xImg + 40))}
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                  markerEnd="url(#m-lens-amber)"
                />
                {v < 0 && (
                  <line
                    x1={xLens}
                    y1={y0}
                    x2={xImg}
                    y2={yImgTop}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}
              </>
            ) : (
              <line
                x1={xLens}
                y1={y0}
                x2={700}
                y2={lineY(xObj, yObjTop, xLens, y0, 700)}
                stroke="#fbbf24"
                strokeWidth="1.8"
                markerEnd="url(#m-lens-amber)"
              />
            )
          ) : (
            // Blocked Ray Indicator when Shutter is ON
            <g>
              <line
                x1={xLens}
                y1={y0}
                x2={xLens + 25}
                y2={lineY(xObj, yObjTop, xLens, y0, xLens + 25)}
                stroke="#ef4444"
                strokeWidth="1.8"
                strokeDasharray="2 2"
              />
              <circle cx={xLens} cy={y0} r="3" fill="#ef4444" />
            </g>
          )}

          {/* OBJECT ARROW (Draggable Handle) */}
          <g
            className="cursor-ew-resize group"
            onPointerDown={handlePointerDown}
          >
            <line
              x1={xObj}
              y1={y0}
              x2={xObj}
              y2={yObjTop}
              stroke="#10b981"
              strokeWidth="3.2"
              markerEnd="url(#m-lens-obj-head)"
            />
            <circle cx={xObj} cy={yObjTop} r="8" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.5" />
            <text x={xObj - 8} y={yObjTop - 12} fill="#34d399" fontSize="11" fontWeight="bold">
              Object (A)
            </text>
            <text x={xObj - 6} y={y0 + 16} fill="#34d399" fontSize="10">
              B
            </text>
          </g>

          {/* IMAGE ARROW */}
          {!isInfinity && xImg >= 20 && xImg <= 700 && (
            <g opacity={coverLowerHalf ? 0.45 : 1.0}>
              <line
                x1={xImg}
                y1={y0}
                x2={xImg}
                y2={yImgTop}
                stroke={v > 0 ? '#f59e0b' : '#38bdf8'}
                strokeWidth="2.8"
                strokeDasharray={v < 0 ? '4 3' : undefined}
                markerEnd="url(#m-lens-img-head)"
              />
              <text
                x={xImg - 10}
                y={yImgTop + (hPrime < 0 ? 18 : -10)}
                fill={v > 0 ? '#fbbf24' : '#38bdf8'}
                fontSize="11"
                fontWeight="bold"
              >
                {"A'"} {coverLowerHalf && '(50% Brightness)'}
              </text>
              <text x={xImg - 6} y={y0 + (hPrime < 0 ? -6 : 16)} fill={v > 0 ? '#fbbf24' : '#38bdf8'} fontSize="10">
                {"B'"}
              </text>
            </g>
          )}

          {/* Infinity Label Indicator */}
          {isInfinity && (
            <g>
              <text x="440" y="80" fill="#fbbf24" fontSize="13" fontWeight="bold">
                ⚡ Parallel Refracted Rays → Image at Infinity (v = +∞)
              </text>
            </g>
          )}
        </svg>

        {/* Drag Hint Overlay */}
        <div className="absolute top-3 left-3 text-[10px] text-slate-400 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-md backdrop-blur-sm pointer-events-none">
          <span className="text-emerald-400 font-bold">Tip:</span> Drag green object arrow or use sliders
        </div>
      </div>

      {/* Real-Time Live HUD Optical Values */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Object Distance (u)</div>
          <div className="text-base font-extrabold text-emerald-400 font-mono mt-0.5">
            {fmtNum(u, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">u &lt; 0 (In front)</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Focal Length (f)</div>
          <div className="text-base font-extrabold text-sky-400 font-mono mt-0.5">
            {fmtNum(f, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {lensType === 'convex' ? '+ve (Convex)' : '−ve (Concave)'}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Image Distance (v)</div>
          <div className="text-base font-extrabold text-amber-400 font-mono mt-0.5">
            {isInfinity ? '∞ (Infinity)' : fmtNum(v, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isInfinity ? 'At focal plane' : v > 0 ? 'Real (Right side)' : 'Virtual (Same side)'}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Magnification (m)</div>
          <div className="text-base font-extrabold text-purple-400 font-mono mt-0.5">
            {isInfinity ? '∞' : fmtNum(m, 2)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isInfinity ? 'Highly enlarged' : m < 0 ? 'Inverted (Real)' : 'Erect (Virtual)'}
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-center">
          <div className="text-[10px] uppercase font-bold text-slate-500">Real Image D = |u| + v</div>
          <div className="text-sm font-extrabold text-rose-400 font-mono mt-0.5">
            {totalSeparation !== null ? `${fmtNum(totalSeparation, 1, 'cm')}` : 'N/A (Virtual)'}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {lensType === 'convex' && Math.abs(uAbs - 2 * fAbs) < 1.5 ? (
              <span className="text-emerald-400 font-bold">Min Distance 4f = {4 * fAbs} cm!</span>
            ) : (
              'Min Real D = 4f'
            )}
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Object Distance |u|:</span>
            <span className="text-emerald-400 font-mono">{uAbs} cm</span>
          </div>
          <input
            type="range"
            min="10"
            max="80"
            step="1"
            value={uAbs}
            onChange={(e) => setUAbs(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Focal Length |f|:</span>
            <span className="text-sky-400 font-mono">{fAbs} cm</span>
          </div>
          <input
            type="range"
            min="12"
            max="30"
            step="1"
            value={fAbs}
            onChange={(e) => setFAbs(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Object Height h:</span>
            <span className="text-purple-400 font-mono">{h} cm</span>
          </div>
          <input
            type="range"
            min="5"
            max="25"
            step="1"
            value={h}
            onChange={(e) => setH(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LAB 4: LENS POWER COMBINER & LENSES IN CONTACT SIMULATOR
// Note 1.5: Power of a Lens (P = 1/f) & Net Power (P_net = P1 + P2)
// ============================================================================

export const LensPowerCombinerSim: React.FC = () => {
  const [p1, setP1] = useState<number>(3.0); // Power of lens 1 in Dioptres
  const [p2, setP2] = useState<number>(2.0); // Power of lens 2 in Dioptres

  // Optical Calculations
  const f1Cm = Math.abs(p1) > 0.05 ? 100 / p1 : Infinity;
  const f2Cm = Math.abs(p2) > 0.05 ? 100 / p2 : Infinity;
  const pNet = p1 + p2;
  const isZeroPower = Math.abs(pNet) < 0.05;
  const fEqCm = isZeroPower ? Infinity : 100 / pNet;

  // Presets
  const applyPreset = (power1: number, power2: number) => {
    setP1(power1);
    setP2(power2);
  };

  // SVG Geometry Scales
  // ViewBox: 0 0 720 230
  const y0 = 115; // Principal Axis y-coordinate
  const xContact = 290; // Optical contact plane between Lens 1 and Lens 2

  // Dynamic SVG Morphing Shapes
  // Lens 1: width from (xContact - 40) to xContact
  // Bulge factor proportional to p1
  const b1 = p1 * 4.5;
  const lens1Path =
    p1 > 0
      ? `M ${xContact - 35} 25 Q ${xContact - 35 - b1} ${y0} ${xContact - 35} 205 L ${xContact} 205 L ${xContact} 25 Z`
      : p1 < 0
      ? `M ${xContact - 35} 25 Q ${xContact - 35 - b1} ${y0} ${xContact - 35} 205 L ${xContact} 205 L ${xContact} 25 Z`
      : `M ${xContact - 35} 25 L ${xContact - 35} 205 L ${xContact} 205 L ${xContact} 25 Z`;

  // Lens 2: width from xContact to (xContact + 35)
  const b2 = p2 * 4.5;
  const lens2Path =
    p2 > 0
      ? `M ${xContact} 25 L ${xContact} 205 L ${xContact + 35} 205 Q ${xContact + 35 + b2} ${y0} ${xContact + 35} 25 Z`
      : p2 < 0
      ? `M ${xContact} 25 L ${xContact} 205 L ${xContact + 35} 205 Q ${xContact + 35 + b2} ${y0} ${xContact + 35} 25 Z`
      : `M ${xContact} 25 L ${xContact} 205 L ${xContact + 35} 205 L ${xContact + 35} 25 Z`;

  // Equivalent Focus position on screen
  // If pNet > 0, converges at xContact + fEqPx
  const pxPerCm = 3.6;
  const fEqPx = Math.abs(fEqCm) * pxPerCm;
  const xFEq = isZeroPower ? 9999 : pNet > 0 ? xContact + Math.min(380, Math.max(70, fEqPx)) : xContact - Math.min(220, Math.max(50, fEqPx));

  return (
    <div className="space-y-4">
      {/* Controls Bar & Quick Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        <div className="text-xs font-bold text-slate-300">
          Lens Combination Playground:
        </div>

        {/* 4 Presets Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={() => applyPreset(4.0, 2.0)}
            className={`px-2.5 py-1 rounded-md border transition-all ${
              p1 === 4.0 && p2 === 2.0
                ? 'bg-slate-800 text-emerald-400 border-emerald-500/50 font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Strong Converging (+4D, +2D)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(4.0, -2.0)}
            className={`px-2.5 py-1 rounded-md border transition-all ${
              p1 === 4.0 && p2 === -2.0
                ? 'bg-slate-800 text-emerald-400 border-emerald-500/50 font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Achromatic / Mixed (+4D, −2D)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(3.0, -3.0)}
            className={`px-2.5 py-1 rounded-md border transition-all ${
              p1 === 3.0 && p2 === -3.0
                ? 'bg-slate-800 text-cyan-400 border-cyan-500/50 font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Zero Power (+3D, −3D = Glass Slab)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(-2.0, -3.0)}
            className={`px-2.5 py-1 rounded-md border transition-all ${
              p1 === -2.0 && p2 === -3.0
                ? 'bg-slate-800 text-amber-400 border-amber-500/50 font-bold'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Diverging System (−2D, −3D)
          </button>
        </div>
      </div>

      {/* Interactive Laser Combiner SVG */}
      <div className="relative rounded-2xl bg-slate-950 p-2 border border-slate-800 overflow-hidden select-none">
        <svg viewBox="0 0 720 230" className="w-full h-auto rounded-xl">
          <defs>
            <marker id="m-comb-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
            </marker>
            <marker id="m-comb-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24" />
            </marker>
          </defs>

          {/* Principal Axis */}
          <line x1="20" y1={y0} x2="700" y2={y0} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="660" y={y0 - 6} fill="#64748b" fontSize="10" fontWeight="bold">Axis</text>

          {/* Morphing Lens 1 */}
          <path
            d={lens1Path}
            fill="#0284c7"
            fillOpacity="0.25"
            stroke="#38bdf8"
            strokeWidth="2.2"
          />
          <text x={xContact - 40} y="20" fill="#38bdf8" fontSize="11" fontWeight="bold">
            L₁ ({p1 >= 0 ? `+${p1}` : p1} D)
          </text>

          {/* Morphing Lens 2 in Contact */}
          <path
            d={lens2Path}
            fill="#8b5cf6"
            fillOpacity="0.25"
            stroke="#a78bfa"
            strokeWidth="2.2"
          />
          <text x={xContact + 10} y="20" fill="#a78bfa" fontSize="11" fontWeight="bold">
            L₂ ({p2 >= 0 ? `+${p2}` : p2} D)
          </text>

          {/* Contact Plane Dashed Line */}
          <line x1={xContact} y1="20" x2={xContact} y2="210" stroke="#f8fafc" strokeWidth="1.2" strokeDasharray="2 2" />

          {/* 3 Parallel Laser Beam Rays Entering from Left */}
          {/* Top Ray: y = 60 */}
          <line x1="40" y1="60" x2={xContact} y2="60" stroke="#38bdf8" strokeWidth="2.2" markerEnd="url(#m-comb-cyan)" />
          {/* Middle Ray: y = y0 */}
          <line x1="40" y1={y0} x2={xContact} y2={y0} stroke="#38bdf8" strokeWidth="2.2" markerEnd="url(#m-comb-cyan)" />
          {/* Bottom Ray: y = 170 */}
          <line x1="40" y1="170" x2={xContact} y2="170" stroke="#38bdf8" strokeWidth="2.2" markerEnd="url(#m-comb-cyan)" />

          {/* Refracted Rays Exiting the Combined System */}
          {isZeroPower ? (
            // Zero Net Power: Rays pass straight parallel through
            <>
              <line x1={xContact} y1="60" x2="700" y2="60" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#m-comb-cyan)" />
              <line x1={xContact} y1={y0} x2="700" y2={y0} stroke="#34d399" strokeWidth="2.2" />
              <line x1={xContact} y1="170" x2="700" y2="170" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#m-comb-cyan)" />
              <text x="440" y="50" fill="#34d399" fontSize="11" fontWeight="bold">
                ⚡ Undeviated Parallel Rays (Zero Power Plane Slab Behavior)
              </text>
            </>
          ) : pNet > 0 ? (
            // Converging System: Rays converge to F_eq on right
            <>
              {/* Central Ray */}
              <line x1={xContact} y1={y0} x2="700" y2={y0} stroke="#fbbf24" strokeWidth="2.2" />
              {/* Top Ray Converging */}
              <line
                x1={xContact}
                y1="60"
                x2={xFEq}
                y2={y0}
                stroke="#fbbf24"
                strokeWidth="2.2"
                markerEnd="url(#m-comb-amber)"
              />
              <line
                x1={xFEq}
                y1={y0}
                x2="700"
                y2={lineY(xContact, 60, xFEq, y0, 700)}
                stroke="#fbbf24"
                strokeWidth="2.2"
              />
              {/* Bottom Ray Converging */}
              <line
                x1={xContact}
                y1="170"
                x2={xFEq}
                y2={y0}
                stroke="#fbbf24"
                strokeWidth="2.2"
                markerEnd="url(#m-comb-amber)"
              />
              <line
                x1={xFEq}
                y1={y0}
                x2="700"
                y2={lineY(xContact, 170, xFEq, y0, 700)}
                stroke="#fbbf24"
                strokeWidth="2.2"
              />
              {/* Focus Point F_eq */}
              <circle cx={xFEq} cy={y0} r="4.5" fill="#10b981" />
              <text x={xFEq - 10} y={y0 + 20} fill="#10b981" fontSize="11" fontWeight="bold">
                {"F_eq"} ({fmtNum(fEqCm, 1, 'cm')})
              </text>
            </>
          ) : (
            // Diverging System: Rays diverge away from virtual focus on left
            <>
              {/* Central Ray */}
              <line x1={xContact} y1={y0} x2="700" y2={y0} stroke="#fbbf24" strokeWidth="2.2" />
              {/* Top Ray Diverging */}
              <line
                x1={xContact}
                y1="60"
                x2="700"
                y2={lineY(xFEq, y0, xContact, 60, 700)}
                stroke="#fbbf24"
                strokeWidth="2.2"
                markerEnd="url(#m-comb-amber)"
              />
              <line
                x1={xFEq}
                y1={y0}
                x2={xContact}
                y2="60"
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              {/* Bottom Ray Diverging */}
              <line
                x1={xContact}
                y1="170"
                x2="700"
                y2={lineY(xFEq, y0, xContact, 170, 700)}
                stroke="#fbbf24"
                strokeWidth="2.2"
                markerEnd="url(#m-comb-amber)"
              />
              <line
                x1={xFEq}
                y1={y0}
                x2={xContact}
                y2="170"
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              {/* Virtual Focus Point */}
              <circle cx={xFEq} cy={y0} r="4.5" fill="#f59e0b" />
              <text x={xFEq - 14} y={y0 + 20} fill="#f59e0b" fontSize="11" fontWeight="bold">
                {"F_virt"} ({fmtNum(fEqCm, 1, 'cm')})
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Live Readout Values */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Lens 1 Power (P₁)</div>
          <div className="text-base font-extrabold text-sky-400 font-mono mt-0.5">
            {p1 >= 0 ? `+${p1.toFixed(1)}` : p1.toFixed(1)} D
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">f₁ = {fmtNum(f1Cm, 1, 'cm')}</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Lens 2 Power (P₂)</div>
          <div className="text-base font-extrabold text-purple-400 font-mono mt-0.5">
            {p2 >= 0 ? `+${p2.toFixed(1)}` : p2.toFixed(1)} D
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">f₂ = {fmtNum(f2Cm, 1, 'cm')}</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Net Power (P = P₁ + P₂)</div>
          <div className="text-base font-extrabold text-emerald-400 font-mono mt-0.5">
            {pNet >= 0 ? `+${pNet.toFixed(1)}` : pNet.toFixed(1)} D
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isZeroPower ? 'Zero Power (P = 0)' : pNet > 0 ? 'Converging System' : 'Diverging System'}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Equivalent Focal Length (F)</div>
          <div className="text-base font-extrabold text-amber-400 font-mono mt-0.5">
            {isZeroPower ? '∞ (Infinity)' : fmtNum(fEqCm, 1, 'cm')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">1/F = 1/f₁ + 1/f₂</div>
        </div>
      </div>

      {/* Sliders for P1 and P2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Lens 1 Power (P₁):</span>
            <span className="text-sky-400 font-mono">{p1 >= 0 ? `+${p1}` : p1} D</span>
          </div>
          <input
            type="range"
            min="-5.0"
            max="5.0"
            step="0.5"
            value={p1}
            onChange={(e) => setP1(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Lens 2 Power (P₂):</span>
            <span className="text-purple-400 font-mono">{p2 >= 0 ? `+${p2}` : p2} D</span>
          </div>
          <input
            type="range"
            min="-5.0"
            max="5.0"
            step="0.5"
            value={p2}
            onChange={(e) => setP2(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
