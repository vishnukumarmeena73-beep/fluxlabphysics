/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class 10 Electricity Interactive Simulation Suite
 * Built with pure React state + SVG for zero-lag 60fps performance.
 *
 * Labs included:
 * 1. OhmsLawGraphSim (Note 3.2 — Ohm's Law, Resistance & V-I vs I-V Axis-Swap Trap)
 */

import React, { useState } from 'react';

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
              <span className="text-xs font-semibold text-slate-400">Class X Electricity</span>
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
// LAB: OHM'S LAW CIRCUIT & V-I vs I-V AXIS-SWAP SLOPE ANALYZER
// Note 3.2: Ohm's Law (V = IR), Slope(V-I) = R, Slope(I-V) = 1/R
// ============================================================================

export const OhmsLawGraphSim: React.FC = () => {
  const [voltage, setVoltage] = useState<number>(12); // Volts (1 - 24V)
  const [resistance, setResistance] = useState<number>(6); // Ohms (2 - 20 Ω)
  const [graphMode, setGraphMode] = useState<'VI' | 'IV'>('VI'); // V-I vs I-V
  const [showRef, setShowRef] = useState<boolean>(true); // Reference Wire R_ref = 10 Ω

  // Fixed reference resistor for slope comparison
  const refR = 10;

  // Ohm's law: I = V / R
  const current = voltage / resistance;

  // Graph Domain & Range
  const maxV = 24;
  const maxI = 6; // Max current on axis

  // Slope Values
  const slopeR = graphMode === 'VI' ? resistance : 1 / resistance;

  // Current pulse opacity/stroke factor for circuit animation
  const currentStrength = Math.min(1, Math.max(0.2, current / 4));

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        {/* Axis-Swap Trap Toggle */}
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setGraphMode('VI')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              graphMode === 'VI'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            V–I Graph (Slope = R)
          </button>
          <button
            type="button"
            onClick={() => setGraphMode('IV')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              graphMode === 'IV'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            I–V Graph (Slope = 1/R) [Board Trap!]
          </button>
        </div>

        {/* Reference Wire Toggle */}
        <button
          type="button"
          onClick={() => setShowRef((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
            showRef
              ? 'bg-amber-950/80 text-amber-300 border-amber-600/70'
              : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className={`inline-block h-2 w-2 rounded-full ${showRef ? 'bg-amber-400' : 'bg-slate-600'}`} />
          <span>Compare Ref Wire (R_ref = 10 Ω)</span>
        </button>
      </div>

      {/* Axis Swap Pedagogical Alert Banner */}
      <div className={`p-3 rounded-xl border text-xs transition-colors ${
        graphMode === 'VI'
          ? 'bg-cyan-950/30 border-cyan-500/30 text-cyan-200'
          : 'bg-amber-950/40 border-amber-500/50 text-amber-200'
      }`}>
        {graphMode === 'VI' ? (
          <div>
            <strong className="text-cyan-400">V–I Characteristic:</strong> Potential Difference (V) is plotted on Y-axis and Current (I) on X-axis. Slope = <span className="font-mono font-bold">ΔV/ΔI = R</span>. A <strong>steeper line</strong> indicates <strong>HIGHER resistance</strong>.
          </div>
        ) : (
          <div>
            <strong className="text-amber-400">⚠️ CBSE Board Trap (I–V Characteristic):</strong> Current (I) is plotted on Y-axis and Voltage (V) on X-axis. Slope = <span className="font-mono font-bold">ΔI/ΔV = 1/R</span>. The slope is <strong>INVERSELY proportional</strong> to resistance—meaning the <strong>steeper line has LOWER resistance!</strong>
          </div>
        )}
      </div>

      {/* 2-Panel Responsive Layout: Circuit + Dynamic Cartesian Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left Panel: Live Circuit Diagram */}
        <div className="rounded-2xl bg-slate-950 p-3 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-300">Ohm&apos;s Law Verification Circuit</span>
            <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">
              Live Closed Circuit
            </span>
          </div>

          <svg viewBox="0 0 360 230" className="w-full h-auto rounded-xl">
            <defs>
              <marker id="m-curr-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
              </marker>
            </defs>

            {/* Circuit Connecting Wires */}
            {/* Top wire from battery (+) to Resistor through Ammeter */}
            <line x1="60" y1="60" x2="130" y2="60" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1="170" y1="60" x2="220" y2="60" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Resistor zig-zag */}
            <path
              d="M 220 60 L 226 50 L 234 70 L 242 50 L 250 70 L 258 50 L 266 70 L 272 60"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <line x1="272" y1="60" x2="310" y2="60" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Right vertical wire */}
            <line x1="310" y1="60" x2="310" y2="180" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Bottom wire with Key switch */}
            <line x1="310" y1="180" x2="190" y2="180" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Plug Key Switch */}
            <circle cx="175" cy="180" r="3.5" fill="#f8fafc" />
            <circle cx="160" cy="180" r="3.5" fill="#f8fafc" />
            <circle cx="167.5" cy="180" r="2.5" fill="#10b981" />
            <text x="156" y="200" fill="#94a3b8" fontSize="10">Key (Closed)</text>
            <line x1="150" y1="180" x2="60" y2="180" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Left vertical wire to Battery */}
            <line x1="60" y1="180" x2="60" y2="135" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1="60" y1="105" x2="60" y2="60" stroke="#38bdf8" strokeWidth="2.5" />

            {/* Battery Symbol */}
            {/* Long (+) plate */}
            <line x1="45" y1="105" x2="75" y2="105" stroke="#f8fafc" strokeWidth="3" />
            <text x="30" y="103" fill="#f8fafc" fontSize="11" fontWeight="bold">+</text>
            {/* Short (-) plate */}
            <line x1="52" y1="115" x2="68" y2="115" stroke="#94a3b8" strokeWidth="3" />
            {/* Second cell long (+) */}
            <line x1="45" y1="125" x2="75" y2="125" stroke="#f8fafc" strokeWidth="3" />
            {/* Second cell short (-) */}
            <line x1="52" y1="135" x2="68" y2="135" stroke="#94a3b8" strokeWidth="3" />
            <text x="30" y="140" fill="#94a3b8" fontSize="11" fontWeight="bold">−</text>
            <text x="15" y="122" fill="#38bdf8" fontSize="11" fontWeight="bold">{voltage} V</text>

            {/* Series Ammeter (A) */}
            <circle cx="150" cy="60" r="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <text x="145" y="65" fill="#38bdf8" fontSize="13" fontWeight="bold">A</text>
            <text x="125" y="38" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {current.toFixed(2)} A
            </text>

            {/* Resistor Label */}
            <text x="230" y="42" fill="#06b6d4" fontSize="11" fontWeight="bold">
              R = {resistance} Ω
            </text>

            {/* Voltmeter in Parallel across Resistor */}
            <line x1="210" y1="60" x2="210" y2="115" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1="282" y1="60" x2="282" y2="115" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1="210" y1="115" x2="230" y2="115" stroke="#94a3b8" strokeWidth="1.6" />
            <line x1="262" y1="115" x2="282" y2="115" stroke="#94a3b8" strokeWidth="1.6" />
            <circle cx="246" cy="115" r="16" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
            <text x="241" y="120" fill="#a855f7" fontSize="13" fontWeight="bold">V</text>
            <text x="228" y="145" fill="#c084fc" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {voltage} V
            </text>

            {/* Directional Current Arrows */}
            <line x1="90" y1="60" x2="110" y2="60" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#m-curr-arr)" opacity={currentStrength} />
            <line x1="310" y1="100" x2="310" y2="130" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#m-curr-arr)" opacity={currentStrength} />
            <line x1="260" y1="180" x2="230" y2="180" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#m-curr-arr)" opacity={currentStrength} />
          </svg>

          <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
            <span>Ammeter: <strong>Series (Low R)</strong></span>
            <span>Voltmeter: <strong>Parallel (High R)</strong></span>
          </div>
        </div>

        {/* Right Panel: Dynamic Cartesian Plot */}
        <div className="rounded-2xl bg-slate-950 p-3 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-300">
              {graphMode === 'VI' ? 'V vs I Graph (Ohmic Conductor)' : 'I vs V Graph (Inverse Slope)'}
            </span>
            <span className="text-[10px] font-mono font-bold text-cyan-400">
              Slope = {slopeR.toFixed(3)} {graphMode === 'VI' ? 'Ω' : 'Ω⁻¹'}
            </span>
          </div>

          {/* SVG Plot: 360 x 230 */}
          {/* Origin at (50, 190). Width 280, Height 160 */}
          {(() => {
            const ox = 50;
            const oy = 190;
            const pw = 280;
            const ph = 150;

            // Coordinates calculation
            // In VI: X is Current (0 to maxI=6), Y is Voltage (0 to maxV=24)
            // In IV: X is Voltage (0 to maxV=24), Y is Current (0 to maxI=6)
            const ptX = graphMode === 'VI' ? ox + (current / maxI) * pw : ox + (voltage / maxV) * pw;
            const ptY = graphMode === 'VI' ? oy - (voltage / maxV) * ph : oy - (current / maxI) * ph;

            // Clamped end points of line
            const lineEndI = maxI;
            const lineEndV = lineEndI * resistance;
            let endX: number;
            let endY: number;

            if (graphMode === 'VI') {
              if (lineEndV <= maxV) {
                endX = ox + (lineEndI / maxI) * pw;
                endY = oy - (lineEndV / maxV) * ph;
              } else {
                endY = oy - ph;
                const iAtMaxV = maxV / resistance;
                endX = ox + (iAtMaxV / maxI) * pw;
              }
            } else {
              // IV mode: X is V (maxV), Y is I
              const iAtMaxV = maxV / resistance;
              if (iAtMaxV <= maxI) {
                endX = ox + pw;
                endY = oy - (iAtMaxV / maxI) * ph;
              } else {
                endY = oy - ph;
                const vAtMaxI = maxI * resistance;
                endX = ox + (vAtMaxI / maxV) * pw;
              }
            }

            // Reference Wire line endpoints (R_ref = 10 Ω)
            let refEndX = ox;
            let refEndY = oy;
            if (showRef) {
              if (graphMode === 'VI') {
                const iAtMaxV = maxV / refR; // 24 / 10 = 2.4 A
                refEndX = ox + (iAtMaxV / maxI) * pw;
                refEndY = oy - ph;
              } else {
                // IV mode: at maxV = 24, I = 2.4 A <= 6
                refEndX = ox + pw;
                refEndY = oy - (2.4 / maxI) * ph;
              }
            }

            return (
              <svg viewBox="0 0 360 230" className="w-full h-auto rounded-xl">
                {/* Axes */}
                <line x1={ox} y1={oy} x2={ox + pw + 10} y2={oy} stroke="#64748b" strokeWidth="2" />
                <line x1={ox} y1={oy} x2={ox} y2={oy - ph - 15} stroke="#64748b" strokeWidth="2" />

                {/* Axis Arrows */}
                <polygon points={`${ox + pw + 12},${oy} ${ox + pw + 4},${oy - 4} ${ox + pw + 4},${oy + 4}`} fill="#64748b" />
                <polygon points={`${ox},${oy - ph - 17} ${ox - 4},${oy - ph - 9} ${ox + 4},${oy - ph - 9}`} fill="#64748b" />

                {/* Axis Labels */}
                <text x={ox + pw - 20} y={oy + 22} fill="#cbd5e1" fontSize="11" fontWeight="bold">
                  {graphMode === 'VI' ? 'Current I (A)' : 'Voltage V (V)'}
                </text>
                <text x={ox - 10} y={oy - ph - 22} fill="#cbd5e1" fontSize="11" fontWeight="bold" textAnchor="end">
                  {graphMode === 'VI' ? 'Voltage V (V)' : 'Current I (A)'}
                </text>

                {/* Grid guidelines */}
                {[0.25, 0.5, 0.75, 1].map((frac) => (
                  <g key={frac}>
                    <line x1={ox + frac * pw} y1={oy} x2={ox + frac * pw} y2={oy - ph} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1={ox} y1={oy - frac * ph} x2={ox + pw} y2={oy - frac * ph} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                    <text x={ox + frac * pw} y={oy + 14} fill="#64748b" fontSize="9" textAnchor="middle">
                      {graphMode === 'VI' ? (frac * maxI).toFixed(1) : (frac * maxV).toFixed(0)}
                    </text>
                    <text x={ox - 6} y={oy - frac * ph + 3} fill="#64748b" fontSize="9" textAnchor="end">
                      {graphMode === 'VI' ? (frac * maxV).toFixed(0) : (frac * maxI).toFixed(1)}
                    </text>
                  </g>
                ))}

                {/* Reference Line (R_ref = 10 Ω) */}
                {showRef && (
                  <g>
                    <line x1={ox} y1={oy} x2={refEndX} y2={refEndY} stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                    <text x={refEndX - 10} y={refEndY + 14} fill="#f59e0b" fontSize="9" fontWeight="bold">
                      R_ref = 10 Ω
                    </text>
                  </g>
                )}

                {/* Active Resistor Line (Cyan) */}
                <line x1={ox} y1={oy} x2={endX} y2={endY} stroke="#06b6d4" strokeWidth="3" />

                {/* Slope Right Triangle under Operating Point */}
                {ptX > ox + 20 && ptY < oy - 20 && (
                  <polygon
                    points={`${ox},${oy} ${ptX},${oy} ${ptX},${ptY}`}
                    fill="#06b6d4"
                    fillOpacity="0.1"
                    stroke="#06b6d4"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                {/* Dashed projections from operating point to axes */}
                <line x1={ox} y1={ptY} x2={ptX} y2={ptY} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
                <line x1={ptX} y1={oy} x2={ptX} y2={ptY} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />

                {/* Operating Point Dot */}
                <circle cx={ptX} cy={ptY} r="5.5" fill="#06b6d4" stroke="#f8fafc" strokeWidth="2" />

                {/* Coordinate Bubble */}
                <text x={Math.min(310, ptX + 8)} y={Math.max(30, ptY - 8)} fill="#38bdf8" fontSize="10" fontWeight="bold">
                  {graphMode === 'VI'
                    ? `(${current.toFixed(2)} A, ${voltage} V)`
                    : `(${voltage} V, ${current.toFixed(2)} A)`}
                </text>
              </svg>
            );
          })()}

          <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
            <span className="text-cyan-400 font-semibold">Active: R = {resistance} Ω</span>
            {showRef && <span className="text-amber-400 font-semibold">Reference: 10 Ω</span>}
          </div>
        </div>
      </div>

      {/* Live Readout Dashboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Applied Voltage (V)</div>
          <div className="text-base font-extrabold text-purple-400 font-mono mt-0.5">{voltage} V</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Battery supply</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Resistance (R)</div>
          <div className="text-base font-extrabold text-cyan-400 font-mono mt-0.5">{resistance} Ω</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Conductor property</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Current (I = V/R)</div>
          <div className="text-base font-extrabold text-emerald-400 font-mono mt-0.5">{current.toFixed(2)} A</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Ohm&apos;s law response</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">
            {graphMode === 'VI' ? 'Slope (ΔV/ΔI = R)' : 'Slope (ΔI/ΔV = 1/R)'}
          </div>
          <div className="text-base font-extrabold text-amber-400 font-mono mt-0.5">
            {slopeR.toFixed(3)} {graphMode === 'VI' ? 'Ω' : 'Ω⁻¹'}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {graphMode === 'VI'
              ? resistance > refR ? 'Steeper than 10 Ω' : 'Less steep than 10 Ω'
              : resistance < refR ? 'Steeper (LOWER R!)' : 'Less steep (HIGHER R!)'}
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Battery Voltage (V):</span>
            <span className="text-purple-400 font-mono">{voltage} V</span>
          </div>
          <input
            type="range"
            min="1"
            max="24"
            step="1"
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-300 mb-1">
            <span>Resistor (R):</span>
            <span className="text-cyan-400 font-mono">{resistance} Ω</span>
          </div>
          <input
            type="range"
            min="2"
            max="20"
            step="1"
            value={resistance}
            onChange={(e) => setResistance(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
