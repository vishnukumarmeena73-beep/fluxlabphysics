/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated React components for Class X Chapter 3: Electricity.
 * Covers Circuit Symbols, Ohm's Law Verification, V-I & I-V Graphs, and Series/Parallel Combinations.
 */

import React from 'react';

/* ==========================================================================
   1. INDIVIDUAL SVG COMPONENTS
   ========================================================================== */
export const CircuitSymbolsSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-sym" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
  </defs>

  
  <line x1="210" y1="10" x2="210" y2="190" stroke="#334155" strokeWidth="1" strokeDasharray="3 3"/>

  
  
  <g transform="translate(15, 12)">
    <line x1="0" y1="14" x2="20" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="20" y1="4" x2="20" y2="24" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="28" y1="8" x2="28" y2="20" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="28" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="16" y="2" fill="#38bdf8" fontSize="8" fontWeight="bold">{"+"}</text>
    <text x="30" y="4" fill="#f43f5e" fontSize="8" fontWeight="bold">{"−"}</text>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Electric Cell"}</text>
  </g>

  
  <g transform="translate(225, 12)">
    <line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="14" y1="4" x2="14" y2="24" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="20" y1="8" x2="20" y2="20" stroke="#f43f5e" strokeWidth="3.5"/>
    <line x1="20" y1="14" x2="28" y2="14" stroke="#64748b" strokeWidth="1.5" strokeDasharray="2 2"/>
    <line x1="28" y1="4" x2="28" y2="24" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="34" y1="8" x2="34" y2="20" stroke="#f43f5e" strokeWidth="3.5"/>
    <line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="10" y="2" fill="#38bdf8" fontSize="8" fontWeight="bold">{"+"}</text>
    <text x="36" y="4" fill="#f43f5e" fontSize="8" fontWeight="bold">{"−"}</text>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Battery of Cells"}</text>
  </g>

  
  
  <g transform="translate(15, 48)">
    <line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 17 6 C 14 10 14 18 17 22" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <path d="M 31 6 C 34 10 34 18 31 22" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Plug Key (Open)"}</text>
  </g>

  
  <g transform="translate(225, 48)">
    <line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 17 6 C 14 10 14 18 17 22" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <circle cx="24" cy="14" r="2.5" fill="#38bdf8"/>
    <path d="M 31 6 C 34 10 34 18 31 22" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Plug Key (Closed)"}</text>
  </g>

  
  
  <g transform="translate(15, 84)">
    <line x1="0" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="24" y1="14" x2="24" y2="28" stroke="#94a3b8" strokeWidth="2"/>
    <circle cx="24" cy="14" r="3.5" fill="#38bdf8"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"A Wire Joint"}</text>
  </g>

  
  <g transform="translate(225, 84)">
    <line x1="24" y1="0" x2="24" y2="28" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="0" y1="14" x2="18" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 18 14 C 18 6 30 6 30 14" fill="none" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="30" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Wires Crossing (No Joint)"}</text>
  </g>

  
  
  <g transform="translate(15, 120)">
    <line x1="0" y1="14" x2="16" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 16 14 C 16 6 20 6 22 11 C 24 6 28 6 28 14" fill="none" stroke="#fbbf24" strokeWidth="2"/>
    <circle cx="22" cy="12" r="11" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="1 1"/>
    <line x1="28" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Electric Bulb"}</text>
  </g>

  
  <g transform="translate(225, 120)">
    <line x1="0" y1="14" x2="10" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 10 14 L 14 6 L 20 22 L 26 6 L 32 22 L 36 14" fill="none" stroke="#34d399" strokeWidth="2" strokeLinejoin="round"/>
    <line x1="36" y1="14" x2="48" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Fixed Resistor (R)"}</text>
  </g>

  
  
  <g transform="translate(15, 156)">
    <line x1="0" y1="14" x2="8" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 8 14 L 12 6 L 18 22 L 24 6 L 30 22 L 34 14" fill="none" stroke="#34d399" strokeWidth="2" strokeLinejoin="round"/>
    <line x1="34" y1="14" x2="42" y2="14" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="6" y1="26" x2="36" y2="2" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arr-sym)"/>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Rheostat (Variable R)"}</text>
  </g>

  
  <g transform="translate(225, 156)">
    <circle cx="14" cy="14" r="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2"/>
    <text x="10.5" y="18" fill="#38bdf8" fontSize="11" fontWeight="bold">{"A"}</text>
    <circle cx="38" cy="14" r="10" fill="#0f172a" stroke="#fbbf24" strokeWidth="2"/>
    <text x="34.5" y="18" fill="#fbbf24" fontSize="11" fontWeight="bold">{"V"}</text>
    <text x="56" y="17" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Ammeter (A) & Voltmeter (V)"}</text>
  </g>
</svg>
);

export const OhmsLawCircuitSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-ohm" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
    <marker id="arr-ohm-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
    </marker>
  </defs>

  
  <path d="M 50 165 L 50 55 L 140 55" fill="none" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 280 55 L 370 55 L 370 165" fill="none" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 370 165 L 50 165" fill="none" stroke="#94a3b8" strokeWidth="2"/>

  
  <line x1="50" y1="125" x2="50" y2="95" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ohm)"/>
  <text x="28" y="112" fill="#38bdf8" fontSize="10" fontWeight="bold">{"I"}</text>

  
  <line x1="80" y1="55" x2="115" y2="55" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ohm)"/>

  
  <circle cx="140" cy="55" r="3.5" fill="#38bdf8"/>
  <text x="135" y="45" fill="#38bdf8" fontSize="11" fontWeight="bold">{"X"}</text>
  
  <line x1="140" y1="55" x2="160" y2="55" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 160 55 L 166 45 L 178 65 L 190 45 L 202 65 L 214 45 L 226 65 L 238 45 L 244 55" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinejoin="round"/>
  <line x1="244" y1="55" x2="280" y2="55" stroke="#94a3b8" strokeWidth="2"/>
  
  <circle cx="280" cy="55" r="3.5" fill="#38bdf8"/>
  <text x="277" y="45" fill="#38bdf8" fontSize="11" fontWeight="bold">{"Y"}</text>
  <text x="185" y="40" fill="#34d399" fontSize="11" fontWeight="bold">{"Resistor R"}</text>

  
  <path d="M 140 55 L 140 18 L 190 18" fill="none" stroke="#fbbf24" strokeWidth="1.8"/>
  <circle cx="210" cy="18" r="12" fill="#0f172a" stroke="#fbbf24" strokeWidth="2"/>
  <text x="206" y="22" fill="#fbbf24" fontSize="12" fontWeight="bold">{"V"}</text>
  <text x="180" y="14" fill="#38bdf8" fontSize="9" fontWeight="bold">{"+"}</text>
  <text x="226" y="14" fill="#f43f5e" fontSize="9" fontWeight="bold">{"−"}</text>
  <path d="M 230 18 L 280 18 L 280 55" fill="none" stroke="#fbbf24" strokeWidth="1.8"/>
  <text x="175" y="3" fill="#fbbf24" fontSize="9.5" fontWeight="bold">{"Voltmeter (Parallel)"}</text>

  
  <circle cx="370" cy="110" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2"/>
  <text x="365.5" y="114" fill="#38bdf8" fontSize="12" fontWeight="bold">{"A"}</text>
  <text x="375" y="94" fill="#38bdf8" fontSize="9" fontWeight="bold">{"+"}</text>
  <text x="375" y="132" fill="#f43f5e" fontSize="9" fontWeight="bold">{"−"}</text>
  <text x="300" y="114" fill="#38bdf8" fontSize="9.5" fontWeight="bold">{"Ammeter (Series)"}</text>
  
  <line x1="370" y1="130" x2="370" y2="150" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ohm)"/>

  
  
  <g transform="translate(80, 150)">
    <line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" strokeWidth="1.5"/>
    <line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="41" y1="15" x2="51" y2="15" stroke="#64748b" strokeWidth="1.5"/>
    <line x1="51" y1="3" x2="51" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="59" y1="8" x2="59" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="59" y1="15" x2="70" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <text x="8" y="2" fill="#38bdf8" fontSize="10" fontWeight="bold">{"+"}</text>
    <text x="63" y="4" fill="#f43f5e" fontSize="10" fontWeight="bold">{"−"}</text>
  </g>
  <text x="95" y="192" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Battery"}</text>

  
  <g transform="translate(185, 150)">
    <line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
    <path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" strokeWidth="2"/>
  </g>
  <text x="195" y="192" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Key (K)"}</text>

  
  <g transform="translate(255, 150)">
    <line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 10 15 L 14 7 L 20 23 L 26 7 L 32 23 L 38 7 L 44 23 L 48 15" fill="none" stroke="#34d399" strokeWidth="2" strokeLinejoin="round"/>
    <line x1="48" y1="15" x2="60" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    
    <line x1="30" y1="0" x2="30" y2="9" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arr-ohm-g)"/>
  </g>
  <text x="270" y="192" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Rheostat (Rh)"}</text>
</svg>
);

export const OhmsLawGraphSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-graph" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8"/>
    </marker>
  </defs>

  
  <path d="M 50 140 L 380 140 M 50 110 L 380 110 M 50 80 L 380 80 M 50 50 L 380 50" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2"/>
  <path d="M 120 170 L 120 20 M 190 170 L 190 20 M 260 170 L 260 20 M 330 170 L 330 20" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2"/>

  
  <line x1="50" y1="170" x2="390" y2="170" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr-graph)"/>
  <line x1="50" y1="170" x2="50" y2="20" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr-graph)"/>
  
  <text x="330" y="188" fill="#94a3b8" fontSize="10" fontWeight="bold">{"Current I (A) →"}</text>
  <text x="15" y="30" fill="#94a3b8" fontSize="10" fontWeight="bold">{"V (V) ↑"}</text>
  <text x="36" y="184" fill="#64748b" fontSize="10">{"O (0,0)"}</text>

  
  
  <line x1="50" y1="170" x2="310" y2="35" stroke="#f43f5e" strokeWidth="2.5"/>
  <text x="316" y="38" fill="#f43f5e" fontSize="11" fontWeight="bold">{"R₂ (Steeper • Higher R)"}</text>

  
  <line x1="50" y1="170" x2="370" y2="100" stroke="#38bdf8" strokeWidth="2.5"/>
  <text x="375" y="103" fill="#38bdf8" fontSize="11" fontWeight="bold">{"R₁ (Lower R)"}</text>

  
  <path d="M 160 113 L 250 113 L 250 66" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="3 3"/>
  
  <path d="M 242 113 L 242 105 L 250 105" fill="none" stroke="#fbbf24" strokeWidth="1.2"/>

  <text x="195" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">{"ΔI"}</text>
  <text x="256" y="93" fill="#fbbf24" fontSize="10" fontWeight="bold">{"ΔV"}</text>
  
  
  <rect x="75" y="32" width="135" height="42" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2"/>
  <text x="85" y="48" fill="#fbbf24" fontSize="10" fontWeight="bold">{"Slope = ΔV / ΔI = R"}</text>
  <text x="85" y="64" fill="#34d399" fontSize="9.5">{"Steeper Slope ⟹ Larger R"}</text>
</svg>
);

export const AxisSwapGraphSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-sub" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8"/>
    </marker>
  </defs>

  
  <line x1="210" y1="10" x2="210" y2="190" stroke="#334155" strokeWidth="1" strokeDasharray="3 3"/>

  
  <g transform="translate(0, 0)">
    <text x="35" y="24" fill="#fbbf24" fontSize="11" fontWeight="bold">{"STANDARD V-I GRAPH"}</text>
    <line x1="40" y1="160" x2="195" y2="160" stroke="#94a3b8" strokeWidth="1.8" markerEnd="url(#arr-sub)"/>
    <line x1="40" y1="160" x2="40" y2="35" stroke="#94a3b8" strokeWidth="1.8" markerEnd="url(#arr-sub)"/>
    <text x="160" y="174" fill="#94a3b8" fontSize="9" fontWeight="bold">{"I →"}</text>
    <text x="25" y="45" fill="#94a3b8" fontSize="9" fontWeight="bold">{"V ↑"}</text>

    
    <line x1="40" y1="160" x2="155" y2="55" stroke="#f43f5e" strokeWidth="2.5"/>
    <text x="160" y="58" fill="#f43f5e" fontSize="10" fontWeight="bold">{"Rₛ (Series)"}</text>

    
    <line x1="40" y1="160" x2="185" y2="115" stroke="#38bdf8" strokeWidth="2.5"/>
    <text x="150" y="130" fill="#38bdf8" fontSize="10" fontWeight="bold">{"Rₚ (Parallel)"}</text>

    <text x="45" y="190" fill="#34d399" fontSize="9.5" fontWeight="bold">{"Slope = V/I = R (Rs &gt; Rp)"}</text>
  </g>

  
  <g transform="translate(210, 0)">
    <text x="35" y="24" fill="#f43f5e" fontSize="11" fontWeight="bold">{"AXIS-SWAP: I-V GRAPH (TRAP!)"}</text>
    <line x1="40" y1="160" x2="195" y2="160" stroke="#94a3b8" strokeWidth="1.8" markerEnd="url(#arr-sub)"/>
    <line x1="40" y1="160" x2="40" y2="35" stroke="#94a3b8" strokeWidth="1.8" markerEnd="url(#arr-sub)"/>
    <text x="160" y="174" fill="#94a3b8" fontSize="9" fontWeight="bold">{"V →"}</text>
    <text x="25" y="45" fill="#94a3b8" fontSize="9" fontWeight="bold">{"I ↑"}</text>

    
    <line x1="40" y1="160" x2="155" y2="55" stroke="#38bdf8" strokeWidth="2.5"/>
    <text x="160" y="58" fill="#38bdf8" fontSize="10" fontWeight="bold">{"Rₚ (Parallel)"}</text>

    
    <line x1="40" y1="160" x2="185" y2="115" stroke="#f43f5e" strokeWidth="2.5"/>
    <text x="150" y="130" fill="#f43f5e" fontSize="10" fontWeight="bold">{"Rₛ (Series)"}</text>

    <text x="38" y="190" fill="#fbbf24" fontSize="9.5" fontWeight="bold">{"Slope = I/V = 1/R (Rp &gt; Rs)"}</text>
  </g>
</svg>
);

export const SeriesCircuitSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-ser" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
  </defs>

  
  <path d="M 40 165 L 40 65 L 60 65" fill="none" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 360 65 L 380 65 L 380 165" fill="none" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 380 165 L 40 165" fill="none" stroke="#94a3b8" strokeWidth="2"/>

  
  
  <line x1="60" y1="65" x2="75" y2="65" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 75 65 L 80 55 L 90 75 L 100 55 L 110 75 L 120 55 L 125 65" fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinejoin="round"/>
  <line x1="125" y1="65" x2="160" y2="65" stroke="#94a3b8" strokeWidth="2"/>
  <text x="95" y="50" fill="#34d399" fontSize="11" fontWeight="bold">{"R₁"}</text>

  
  <line x1="160" y1="65" x2="175" y2="65" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 175 65 L 180 55 L 190 75 L 200 55 L 210 75 L 220 55 L 225 65" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round"/>
  <line x1="225" y1="65" x2="260" y2="65" stroke="#94a3b8" strokeWidth="2"/>
  <text x="195" y="50" fill="#38bdf8" fontSize="11" fontWeight="bold">{"R₂"}</text>

  
  <line x1="260" y1="65" x2="275" y2="65" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 275 65 L 280 55 L 290 75 L 300 55 L 310 75 L 320 55 L 325 65" fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeLinejoin="round"/>
  <line x1="325" y1="65" x2="360" y2="65" stroke="#94a3b8" strokeWidth="2"/>
  <text x="295" y="50" fill="#f43f5e" fontSize="11" fontWeight="bold">{"R₃"}</text>

  
  
  <path d="M 68 65 L 68 28 L 92 28" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  <circle cx="100" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8"/>
  <text x="96" y="32" fill="#fbbf24" fontSize="10" fontWeight="bold">{"V₁"}</text>
  <path d="M 108 28 L 132 28 L 132 65" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>

  
  <path d="M 168 65 L 168 28 L 192 28" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  <circle cx="200" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8"/>
  <text x="196" y="32" fill="#fbbf24" fontSize="10" fontWeight="bold">{"V₂"}</text>
  <path d="M 208 28 L 232 28 L 232 65" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>

  
  <path d="M 268 65 L 268 28 L 292 28" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  <circle cx="300" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8"/>
  <text x="296" y="32" fill="#fbbf24" fontSize="10" fontWeight="bold">{"V₃"}</text>
  <path d="M 308 28 L 332 28 L 332 65" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>

  
  <line x1="40" y1="125" x2="40" y2="105" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ser)"/>
  <text x="24" y="118" fill="#38bdf8" fontSize="10" fontWeight="bold">{"I"}</text>
  
  <line x1="140" y1="65" x2="155" y2="65" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ser)"/>
  <line x1="240" y1="65" x2="255" y2="65" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ser)"/>

  
  <circle cx="380" cy="115" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="2"/>
  <text x="376" y="119" fill="#38bdf8" fontSize="11" fontWeight="bold">{"A"}</text>
  <line x1="380" y1="130" x2="380" y2="148" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-ser)"/>

  
  
  <g transform="translate(140, 150)">
    <line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" strokeWidth="1.5"/>
    <line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="41" y1="15" x2="55" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <text x="8" y="2" fill="#38bdf8" fontSize="10" fontWeight="bold">{"+"}</text>
    <text x="45" y="4" fill="#f43f5e" fontSize="10" fontWeight="bold">{"−"}</text>
  </g>
  <text x="155" y="192" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Battery V"}</text>

  
  <g transform="translate(240, 150)">
    <line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
    <path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" strokeWidth="2"/>
  </g>
  <text x="250" y="192" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Key (K)"}</text>
</svg>
);

export const ParallelCircuitSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-par" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
    <marker id="arr-par-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f43f5e"/>
    </marker>
    <marker id="arr-par-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
    </marker>
  </defs>

  
  <path d="M 40 170 L 40 80 L 110 80" fill="none" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 310 80 L 380 80 L 380 170" fill="none" stroke="#94a3b8" strokeWidth="2"/>
  <path d="M 380 170 L 40 170" fill="none" stroke="#94a3b8" strokeWidth="2"/>

  
  <line x1="40" y1="135" x2="40" y2="105" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-par)"/>
  <text x="24" y="122" fill="#38bdf8" fontSize="10" fontWeight="bold">{"I"}</text>
  <line x1="65" y1="80" x2="95" y2="80" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-par)"/>

  
  <circle cx="110" cy="80" r="4.5" fill="#38bdf8"/>
  <text x="96" y="74" fill="#38bdf8" fontSize="11" fontWeight="bold">{"X"}</text>

  
  
  <line x1="110" y1="40" x2="110" y2="120" stroke="#94a3b8" strokeWidth="2"/>

  
  <line x1="110" y1="40" x2="155" y2="40" stroke="#94a3b8" strokeWidth="2"/>
  <line x1="120" y1="40" x2="140" y2="40" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-par-g)"/>
  <text x="125" y="32" fill="#34d399" fontSize="9" fontWeight="bold">{"I₁"}</text>
  <path d="M 155 40 L 165 30 L 180 50 L 195 30 L 210 50 L 225 30 L 240 50 L 250 40" fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinejoin="round"/>
  <line x1="250" y1="40" x2="310" y2="40" stroke="#94a3b8" strokeWidth="2"/>
  <text x="198" y="24" fill="#34d399" fontSize="11" fontWeight="bold">{"R₁"}</text>

  
  <line x1="110" y1="80" x2="155" y2="80" stroke="#94a3b8" strokeWidth="2"/>
  <line x1="120" y1="80" x2="140" y2="80" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-par)"/>
  <text x="125" y="72" fill="#38bdf8" fontSize="9" fontWeight="bold">{"I₂"}</text>
  <path d="M 155 80 L 165 70 L 180 90 L 195 70 L 210 90 L 225 70 L 240 90 L 250 80" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round"/>
  <line x1="250" y1="80" x2="310" y2="80" stroke="#94a3b8" strokeWidth="2"/>
  <text x="198" y="66" fill="#38bdf8" fontSize="11" fontWeight="bold">{"R₂"}</text>

  
  <line x1="110" y1="120" x2="155" y2="120" stroke="#94a3b8" strokeWidth="2"/>
  <line x1="120" y1="120" x2="140" y2="120" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#arr-par-r)"/>
  <text x="125" y="112" fill="#f43f5e" fontSize="9" fontWeight="bold">{"I₃"}</text>
  <path d="M 155 120 L 165 110 L 180 130 L 195 110 L 210 130 L 225 110 L 240 130 L 250 120" fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeLinejoin="round"/>
  <line x1="250" y1="120" x2="310" y2="120" stroke="#94a3b8" strokeWidth="2"/>
  <text x="198" y="106" fill="#f43f5e" fontSize="11" fontWeight="bold">{"R₃"}</text>

  
  <line x1="310" y1="40" x2="310" y2="120" stroke="#94a3b8" strokeWidth="2"/>
  
  <circle cx="310" cy="80" r="4.5" fill="#38bdf8"/>
  <text x="318" y="74" fill="#38bdf8" fontSize="11" fontWeight="bold">{"Y"}</text>

  
  <line x1="325" y1="80" x2="355" y2="80" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-par)"/>
  <text x="335" y="72" fill="#38bdf8" fontSize="10" fontWeight="bold">{"I = I₁+I₂+I₃"}</text>

  
  <path d="M 110 40 L 110 12 L 195 12" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  <circle cx="210" cy="12" r="10" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8"/>
  <text x="206" y="16" fill="#fbbf24" fontSize="11" fontWeight="bold">{"V"}</text>
  <path d="M 225 12 L 310 12 L 310 40" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  <text x="228" y="8" fill="#fbbf24" fontSize="9" fontWeight="bold">{"Constant V across all branches"}</text>

  
  <circle cx="380" cy="125" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="2"/>
  <text x="376" y="129" fill="#38bdf8" fontSize="11" fontWeight="bold">{"A"}</text>
  <line x1="380" y1="140" x2="380" y2="158" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-par)"/>

  
  <g transform="translate(130, 155)">
    <line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" strokeWidth="1.5"/>
    <line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" strokeWidth="4"/>
    <line x1="41" y1="15" x2="55" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <text x="8" y="2" fill="#38bdf8" fontSize="10" fontWeight="bold">{"+"}</text>
    <text x="45" y="4" fill="#f43f5e" fontSize="10" fontWeight="bold">{"−"}</text>
  </g>
  <text x="145" y="196" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Battery V"}</text>

  
  <g transform="translate(240, 155)">
    <line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" strokeWidth="2"/>
    <path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
    <path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" strokeWidth="2"/>
    <line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" strokeWidth="2"/>
  </g>
  <text x="250" y="196" fill="#e2e8f0" fontSize="10" fontWeight="bold">{"Key (K)"}</text>
</svg>
);

/* ==========================================================================
   2. EXPORTED DIAGRAM GALLERIES (2-CARD RESPONSIVE GRIDS)
   ========================================================================== */
export const CircuitFundamentalsDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"NCERT Standard Electric Circuit Symbols"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"NCERT Table 11.1"}</span>
      </div>
      <CircuitSymbolsSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Standard Symbols:"}</span> <span className="text-slate-100">{"Cell, Battery, Open/Closed Key, Joint, Crossing, Bulb, Resistor, Rheostat, Meters"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Ammeter:"}</span> <span className="text-slate-100">{"Very low internal resistance; always connected in SERIES to measure circuit current I"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Voltmeter:"}</span> <span className="text-slate-100">{"Very high internal resistance; always connected in PARALLEL to measure voltage V"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Ohm's Law Experimental Verification Circuit"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"CBSE Lab Activity"}</span>
      </div>
      <OhmsLawCircuitSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Circuit Loop:"}</span> <span className="text-slate-100">{"Battery, closed key K, rheostat Rh, and ammeter A connected in series"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Voltmeter:"}</span> <span className="text-slate-100">{"High-resistance meter connected in parallel across test resistor R (terminals X-Y)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Current Direction:"}</span> <span className="text-slate-100">{"Conventional current I flows from positive (+) to negative (−) terminal"}</span></div>
      </div>
    </div>
  </div>
);

export const ResistanceGraphsDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Linear V-I Graph for Ohmic Conductors (R₁ vs. R₂)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Ohmic Behavior"}</span>
      </div>
      <OhmsLawGraphSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Graph Nature:"}</span> <span className="text-slate-100">{"Straight line through origin (0,0) confirming V ∝ I at constant temperature"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Slope Meaning:"}</span> <span className="text-slate-100">{"Slope = ΔV / ΔI = R (Resistance of conductor in Ohms)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Comparison:"}</span> <span className="text-slate-100">{"Steeper line represents higher resistance (R₂ > R₁); increases with length, decreases with area"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Series (Rs) vs. Parallel (Rp) on V-I vs. I-V Axes"}</span>
        <span className="text-[10px] font-semibold bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded-full">{"JEE/CBSE Trap Alert"}</span>
      </div>
      <AxisSwapGraphSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"V-I Graph (Standard):"}</span> <span className="text-slate-100">{"Slope = ΔV/ΔI = R ⟹ Steeper line is Series (Rs > Rp)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"I-V Graph (Axis-Swap):"}</span> <span className="text-slate-100">{"Slope = ΔI/ΔV = 1/R ⟹ Steeper line is Parallel (1/Rp > 1/Rs)!"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Temperature Trap:"}</span> <span className="text-slate-100">{"On I-V graph, higher temperature T₂ gives gentler slope (R increases with T)"}</span></div>
      </div>
    </div>
  </div>
);

export const ResistorCombinationsDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Resistors in Series (R₁, R₂, R₃)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Series Combination"}</span>
      </div>
      <SeriesCircuitSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Current Rule:"}</span> <span className="text-slate-100">{"Current I remains constant throughout each resistor (single continuous loop)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Voltage Rule:"}</span> <span className="text-slate-100">{"Total potential difference is the sum: V = V₁ + V₂ + V₃"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Equivalent Formula:"}</span> <span className="text-slate-100">{"Rs = R₁ + R₂ + R₃ (Equivalent resistance is greater than the greatest individual R)"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Resistors in Parallel (R₁, R₂, R₃)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Parallel Combination"}</span>
      </div>
      <ParallelCircuitSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Voltage Rule:"}</span> <span className="text-slate-100">{"Potential difference V is identical across all branches (common junctions X and Y)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Current Rule:"}</span> <span className="text-slate-100">{"Total current divides: I = I₁ + I₂ + I₃, with branch currents Iᵢ = V / Rᵢ"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Equivalent Formula:"}</span> <span className="text-slate-100">{"1/Rp = 1/R₁ + 1/R₂ + 1/R₃ (Equivalent resistance is smaller than the smallest individual R)"}</span></div>
      </div>
    </div>
  </div>
);

export const ElectricityDiagrams: React.FC = () => (
  <div className="space-y-6">
    <CircuitFundamentalsDiagrams />
    <ResistanceGraphsDiagrams />
    <ResistorCombinationsDiagrams />
  </div>
);

export default ElectricityDiagrams;
