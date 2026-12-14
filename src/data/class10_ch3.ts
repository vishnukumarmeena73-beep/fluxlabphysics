/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CLASS X - CHAPTER 3: ELECTRICITY
 * Rationalised CBSE / NCERT Curriculum (2026-27 Edition)
 * NCERT Chapter 11 (Rationalised textbook numbering)
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS10_CH3_DRIVE_LINK = 'https://drive.google.com/drive/folders/cbse-class10-ch3-electricity-notes';

/* ==========================================================================
   1. PREBUILT DIAGRAM REGISTRY
   ========================================================================== */
export const CLASS10_CH3_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  X10_CIRCUIT_SYMBOLS: {
    caption: 'NCERT Standard Circuit Symbols: Cell, Battery, Keys, Joint, Crossing, Bulb, Resistors & Meters',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-sym" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Outer border grid line -->
<line x1="210" y1="10" x2="210" y2="190" stroke="#334155" stroke-width="1" stroke-dasharray="3 3"/>
<!-- ROW 1 (y = 26) -->
<!-- 1. Electric Cell -->
<g transform="translate(15, 12)">
<line x1="0" y1="14" x2="20" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="20" y1="4" x2="20" y2="24" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="28" y1="8" x2="28" y2="20" stroke="#f43f5e" stroke-width="4"/>
<line x1="28" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="16" y="2" fill="#38bdf8" font-size="8" font-weight="bold">+</text>
<text x="30" y="4" fill="#f43f5e" font-size="8" font-weight="bold">−</text>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Electric Cell</text>
</g>
<!-- 2. Battery (2 cells in series) -->
<g transform="translate(225, 12)">
<line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="14" y1="4" x2="14" y2="24" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="20" y1="8" x2="20" y2="20" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="20" y1="14" x2="28" y2="14" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 2"/>
<line x1="28" y1="4" x2="28" y2="24" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="34" y1="8" x2="34" y2="20" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="10" y="2" fill="#38bdf8" font-size="8" font-weight="bold">+</text>
<text x="36" y="4" fill="#f43f5e" font-size="8" font-weight="bold">−</text>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Battery of Cells</text>
</g>
<!-- ROW 2 (y = 52) -->
<!-- 3. Open Switch / Key -->
<g transform="translate(15, 48)">
<line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 17 6 C 14 10 14 18 17 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<path d="M 31 6 C 34 10 34 18 31 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Plug Key (Open)</text>
</g>
<!-- 4. Closed Switch / Key -->
<g transform="translate(225, 48)">
<line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 17 6 C 14 10 14 18 17 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="24" cy="14" r="2.5" fill="#38bdf8"/>
<path d="M 31 6 C 34 10 34 18 31 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Plug Key (Closed)</text>
</g>
<!-- ROW 3 (y = 88) -->
<!-- 5. Wire Joint -->
<g transform="translate(15, 84)">
<line x1="0" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="24" y1="14" x2="24" y2="28" stroke="#94a3b8" stroke-width="2"/>
<circle cx="24" cy="14" r="3.5" fill="#38bdf8"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">A Wire Joint</text>
</g>
<!-- 6. Crossing Without Joining -->
<g transform="translate(225, 84)">
<line x1="24" y1="0" x2="24" y2="28" stroke="#94a3b8" stroke-width="2"/>
<line x1="0" y1="14" x2="18" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 18 14 C 18 6 30 6 30 14" fill="none" stroke="#94a3b8" stroke-width="2"/>
<line x1="30" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Wires Crossing (No Joint)</text>
</g>
<!-- ROW 4 (y = 124) -->
<!-- 7. Electric Bulb -->
<g transform="translate(15, 120)">
<line x1="0" y1="14" x2="16" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 16 14 C 16 6 20 6 22 11 C 24 6 28 6 28 14" fill="none" stroke="#fbbf24" stroke-width="2"/>
<circle cx="22" cy="12" r="11" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="1 1"/>
<line x1="28" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Electric Bulb</text>
</g>
<!-- 8. Fixed Resistor -->
<g transform="translate(225, 120)">
<line x1="0" y1="14" x2="10" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 10 14 L 14 6 L 20 22 L 26 6 L 32 22 L 36 14" fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
<line x1="36" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Fixed Resistor (R)</text>
</g>
<!-- ROW 5 (y = 160) -->
<!-- 9. Variable Resistor / Rheostat -->
<g transform="translate(15, 156)">
<line x1="0" y1="14" x2="8" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 8 14 L 12 6 L 18 22 L 24 6 L 30 22 L 34 14" fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
<line x1="34" y1="14" x2="42" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="6" y1="26" x2="36" y2="2" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-sym)"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Rheostat (Variable R)</text>
</g>
<!-- 10. Ammeter & Voltmeter -->
<g transform="translate(225, 156)">
<circle cx="14" cy="14" r="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="10.5" y="18" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<circle cx="38" cy="14" r="10" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
<text x="34.5" y="18" fill="#fbbf24" font-size="11" font-weight="bold">V</text>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Ammeter (A) &amp; Voltmeter (V)</text>
</g>
</svg>`,
  },
  X10_OHMS_LAW_CIRCUIT: {
    caption: "Ohm's Law Experimental Verification Circuit with Resistor R, Voltmeter, Ammeter, Rheostat & Battery",
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-ohm" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-ohm-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
</marker>
</defs>
<!-- Main Rectangular Circuit Loop (x: 50 to 370, y: 55 to 165) -->
<path d="M 50 165 L 50 55 L 140 55" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 280 55 L 370 55 L 370 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 370 165 L 50 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<!-- Conventional Current Arrow on Left wire (upward) -->
<line x1="50" y1="125" x2="50" y2="95" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ohm)"/>
<text x="28" y="112" fill="#38bdf8" font-size="10" font-weight="bold">I</text>
<!-- Current Arrow on Top wire (rightward) -->
<line x1="80" y1="55" x2="115" y2="55" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ohm)"/>
<!-- Unknown Resistor R between terminals X and Y (y = 55) -->
<circle cx="140" cy="55" r="3.5" fill="#38bdf8"/>
<text x="135" y="45" fill="#38bdf8" font-size="11" font-weight="bold">X</text>
<line x1="140" y1="55" x2="160" y2="55" stroke="#94a3b8" stroke-width="2"/>
<path d="M 160 55 L 166 45 L 178 65 L 190 45 L 202 65 L 214 45 L 226 65 L 238 45 L 244 55" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linejoin="round"/>
<line x1="244" y1="55" x2="280" y2="55" stroke="#94a3b8" stroke-width="2"/>
<circle cx="280" cy="55" r="3.5" fill="#38bdf8"/>
<text x="277" y="45" fill="#38bdf8" font-size="11" font-weight="bold">Y</text>
<text x="185" y="40" fill="#34d399" font-size="11" font-weight="bold">Resistor R</text>
<!-- Voltmeter V in Parallel across X and Y -->
<path d="M 140 55 L 140 18 L 190 18" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
<circle cx="210" cy="18" r="12" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
<text x="206" y="22" fill="#fbbf24" font-size="12" font-weight="bold">V</text>
<text x="180" y="14" fill="#38bdf8" font-size="9" font-weight="bold">+</text>
<text x="226" y="14" fill="#f43f5e" font-size="9" font-weight="bold">−</text>
<path d="M 230 18 L 280 18 L 280 55" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
<text x="175" y="3" fill="#fbbf24" font-size="9.5" font-weight="bold">Voltmeter (Parallel)</text>
<!-- Ammeter A in Series on Right wire -->
<circle cx="370" cy="110" r="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="365.5" y="114" fill="#38bdf8" font-size="12" font-weight="bold">A</text>
<text x="375" y="94" fill="#38bdf8" font-size="9" font-weight="bold">+</text>
<text x="375" y="132" fill="#f43f5e" font-size="9" font-weight="bold">−</text>
<text x="300" y="114" fill="#38bdf8" font-size="9.5" font-weight="bold">Ammeter (Series)</text>
<!-- Current Arrow on Right wire (downward) -->
<line x1="370" y1="130" x2="370" y2="150" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ohm)"/>
<!-- Bottom wire components (y = 165): Battery, Key, Rheostat -->
<!-- 1. Battery (3 cells) at x: 80 to 140 -->
<g transform="translate(80, 150)">
<line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" stroke-width="2"/>
<line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="41" y1="15" x2="51" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="51" y1="3" x2="51" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="59" y1="8" x2="59" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="59" y1="15" x2="70" y2="15" stroke="#94a3b8" stroke-width="2"/>
<text x="8" y="2" fill="#38bdf8" font-size="10" font-weight="bold">+</text>
<text x="63" y="4" fill="#f43f5e" font-size="10" font-weight="bold">−</text>
</g>
<text x="95" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Battery</text>
<!-- 2. Plug Key K at x: 180 to 220 -->
<g transform="translate(185, 150)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
<path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" stroke-width="2"/>
</g>
<text x="195" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Key (K)</text>
<!-- 3. Rheostat Rh at x: 260 to 330 -->
<g transform="translate(255, 150)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 10 15 L 14 7 L 20 23 L 26 7 L 32 23 L 38 7 L 44 23 L 48 15" fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
<line x1="48" y1="15" x2="60" y2="15" stroke="#94a3b8" stroke-width="2"/>
<!-- Sliding contact arrow -->
<line x1="30" y1="0" x2="30" y2="9" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-ohm-g)"/>
</g>
<text x="270" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Rheostat (Rh)</text>
</svg>`,
  },
  X10_VI_CHARACTERISTIC_GRAPH: {
    caption: 'Linear V-I Graph for Ohmic Conductors: Slope = ΔV/ΔI = R (Resistance in Ohms)',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-graph" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8"/>
</marker>
</defs>
<!-- Background Grid -->
<path d="M 50 140 L 380 140 M 50 110 L 380 110 M 50 80 L 380 80 M 50 50 L 380 50" stroke="#1e293b" stroke-width="1" stroke-dasharray="2 2"/>
<path d="M 120 170 L 120 20 M 190 170 L 190 20 M 260 170 L 260 20 M 330 170 L 330 20" stroke="#1e293b" stroke-width="1" stroke-dasharray="2 2"/>
<!-- Axes: Origin at (50, 170) -->
<line x1="50" y1="170" x2="390" y2="170" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-graph)"/>
<line x1="50" y1="170" x2="50" y2="20" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-graph)"/>
<text x="330" y="188" fill="#94a3b8" font-size="10" font-weight="bold">Current I (A) →</text>
<text x="15" y="30" fill="#94a3b8" font-size="10" font-weight="bold">V (V) ↑</text>
<text x="36" y="184" fill="#64748b" font-size="10">O (0,0)</text>
<!-- Slope Lines -->
<!-- R2 (Steeper ray, Higher resistance): (50, 170) to (310, 35) -->
<line x1="50" y1="170" x2="310" y2="35" stroke="#f43f5e" stroke-width="2.5"/>
<text x="316" y="38" fill="#f43f5e" font-size="11" font-weight="bold">R₂ (Steeper • Higher R)</text>
<!-- R1 (Gentler ray, Lower resistance): (50, 170) to (370, 100) -->
<line x1="50" y1="170" x2="370" y2="100" stroke="#38bdf8" stroke-width="2.5"/>
<text x="375" y="103" fill="#38bdf8" font-size="11" font-weight="bold">R₁ (Lower R)</text>
<!-- Slope Right-Triangle on R2 between x=160 (y=113) and x=250 (y=66) -->
<path d="M 160 113 L 250 113 L 250 66" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3 3"/>
<!-- Right angle mark -->
<path d="M 242 113 L 242 105 L 250 105" fill="none" stroke="#fbbf24" stroke-width="1.2"/>
<text x="195" y="125" fill="#fbbf24" font-size="10" font-weight="bold">ΔI</text>
<text x="256" y="93" fill="#fbbf24" font-size="10" font-weight="bold">ΔV</text>
<!-- Slope Formula Box -->
<rect x="75" y="32" width="135" height="42" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
<text x="85" y="48" fill="#fbbf24" font-size="10" font-weight="bold">Slope = ΔV / ΔI = R</text>
<text x="85" y="64" fill="#34d399" font-size="9.5">Steeper Slope ⟹ Larger R</text>
</svg>`,
  },
  X10_VI_VS_IV_AXIS_SWAP: {
    caption: 'Axis-Swap Comparison: V-I Graph (Slope = R) vs. I-V Graph (Slope = 1/R)',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-sub" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8"/>
</marker>
</defs>
<!-- Dividing dotted line -->
<line x1="210" y1="10" x2="210" y2="190" stroke="#334155" stroke-width="1" stroke-dasharray="3 3"/>
<!-- LEFT PLOT: V-I Graph (Slope = R) -->
<g transform="translate(0, 0)">
<text x="35" y="24" fill="#fbbf24" font-size="11" font-weight="bold">STANDARD V-I GRAPH</text>
<line x1="40" y1="160" x2="195" y2="160" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<line x1="40" y1="160" x2="40" y2="35" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<text x="160" y="174" fill="#94a3b8" font-size="9" font-weight="bold">I →</text>
<text x="25" y="45" fill="#94a3b8" font-size="9" font-weight="bold">V ↑</text>
<!-- Rs (Steeper) -->
<line x1="40" y1="160" x2="155" y2="55" stroke="#f43f5e" stroke-width="2.5"/>
<text x="160" y="58" fill="#f43f5e" font-size="10" font-weight="bold">Rₛ (Series)</text>
<!-- Rp (Gentler) -->
<line x1="40" y1="160" x2="185" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
<text x="150" y="130" fill="#38bdf8" font-size="10" font-weight="bold">Rₚ (Parallel)</text>
<text x="45" y="190" fill="#34d399" font-size="9.5" font-weight="bold">Slope = V/I = R (Rs &gt; Rp)</text>
</g>
<!-- RIGHT PLOT: I-V Graph (Slope = 1/R) - THE BOARD TRAP! -->
<g transform="translate(210, 0)">
<text x="35" y="24" fill="#f43f5e" font-size="11" font-weight="bold">AXIS-SWAP: I-V GRAPH (TRAP!)</text>
<line x1="40" y1="160" x2="195" y2="160" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<line x1="40" y1="160" x2="40" y2="35" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<text x="160" y="174" fill="#94a3b8" font-size="9" font-weight="bold">V →</text>
<text x="25" y="45" fill="#94a3b8" font-size="9" font-weight="bold">I ↑</text>
<!-- Rp (Steeper because 1/Rp is larger!) -->
<line x1="40" y1="160" x2="155" y2="55" stroke="#38bdf8" stroke-width="2.5"/>
<text x="160" y="58" fill="#38bdf8" font-size="10" font-weight="bold">Rₚ (Parallel)</text>
<!-- Rs (Gentler because 1/Rs is smaller!) -->
<line x1="40" y1="160" x2="185" y2="115" stroke="#f43f5e" stroke-width="2.5"/>
<text x="150" y="130" fill="#f43f5e" font-size="10" font-weight="bold">Rₛ (Series)</text>
<text x="38" y="190" fill="#fbbf24" font-size="9.5" font-weight="bold">Slope = I/V = 1/R (Rp &gt; Rs)</text>
</g>
</svg>`,
  },
  X10_RESISTORS_IN_SERIES: {
    caption: 'Resistors in Series (R₁, R₂, R₃): Constant Current I, V = V₁ + V₂ + V₃, Rs = R₁ + R₂ + R₃',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-ser" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Circuit Outline (x: 40 to 380, y: 65 to 165) -->
<path d="M 40 165 L 40 65 L 60 65" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 360 65 L 380 65 L 380 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 380 165 L 40 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<!-- Three Resistors in Series on top wire (y = 65) -->
<!-- R1 (x: 60 to 140) -->
<line x1="60" y1="65" x2="75" y2="65" stroke="#94a3b8" stroke-width="2"/>
<path d="M 75 65 L 80 55 L 90 75 L 100 55 L 110 75 L 120 55 L 125 65" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="125" y1="65" x2="160" y2="65" stroke="#94a3b8" stroke-width="2"/>
<text x="95" y="50" fill="#34d399" font-size="11" font-weight="bold">R₁</text>
<!-- R2 (x: 160 to 240) -->
<line x1="160" y1="65" x2="175" y2="65" stroke="#94a3b8" stroke-width="2"/>
<path d="M 175 65 L 180 55 L 190 75 L 200 55 L 210 75 L 220 55 L 225 65" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="225" y1="65" x2="260" y2="65" stroke="#94a3b8" stroke-width="2"/>
<text x="195" y="50" fill="#38bdf8" font-size="11" font-weight="bold">R₂</text>
<!-- R3 (x: 260 to 340) -->
<line x1="260" y1="65" x2="275" y2="65" stroke="#94a3b8" stroke-width="2"/>
<path d="M 275 65 L 280 55 L 290 75 L 300 55 L 310 75 L 320 55 L 325 65" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="325" y1="65" x2="360" y2="65" stroke="#94a3b8" stroke-width="2"/>
<text x="295" y="50" fill="#f43f5e" font-size="11" font-weight="bold">R₃</text>
<!-- Individual Voltmeters V1, V2, V3 across each resistor -->
<!-- V1 -->
<path d="M 68 65 L 68 28 L 92 28" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="100" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="96" y="32" fill="#fbbf24" font-size="10" font-weight="bold">V₁</text>
<path d="M 108 28 L 132 28 L 132 65" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- V2 -->
<path d="M 168 65 L 168 28 L 192 28" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="200" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="196" y="32" fill="#fbbf24" font-size="10" font-weight="bold">V₂</text>
<path d="M 208 28 L 232 28 L 232 65" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- V3 -->
<path d="M 268 65 L 268 28 L 292 28" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="300" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="296" y="32" fill="#fbbf24" font-size="10" font-weight="bold">V₃</text>
<path d="M 308 28 L 332 28 L 332 65" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- Current Arrows on wire (same I everywhere) -->
<line x1="40" y1="125" x2="40" y2="105" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<text x="24" y="118" fill="#38bdf8" font-size="10" font-weight="bold">I</text>
<line x1="140" y1="65" x2="155" y2="65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<line x1="240" y1="65" x2="255" y2="65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<!-- Master Ammeter A on right wire -->
<circle cx="380" cy="115" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="376" y="119" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<line x1="380" y1="130" x2="380" y2="148" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<!-- Bottom wire components (Battery, Key) -->
<!-- Battery V at x: 140 to 190 -->
<g transform="translate(140, 150)">
<line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" stroke-width="2"/>
<line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="41" y1="15" x2="55" y2="15" stroke="#94a3b8" stroke-width="2"/>
<text x="8" y="2" fill="#38bdf8" font-size="10" font-weight="bold">+</text>
<text x="45" y="4" fill="#f43f5e" font-size="10" font-weight="bold">−</text>
</g>
<text x="155" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Battery V</text>
<!-- Key K at x: 240 -->
<g transform="translate(240, 150)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
<path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" stroke-width="2"/>
</g>
<text x="250" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Key (K)</text>
</svg>`,
  },
  X10_RESISTORS_IN_PARALLEL: {
    caption: 'Resistors in Parallel (R₁, R₂, R₃): Constant Voltage V, I = I₁ + I₂ + I₃, 1/Rp = 1/R₁ + 1/R₂ + 1/R₃',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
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
<!-- Trunk Circuit Loop (x: 40 to 380, y: 80 to 170) -->
<path d="M 40 170 L 40 80 L 110 80" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 310 80 L 380 80 L 380 170" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 380 170 L 40 170" fill="none" stroke="#94a3b8" stroke-width="2"/>
<!-- Main Current Arrow from Battery -->
<line x1="40" y1="135" x2="40" y2="105" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<text x="24" y="122" fill="#38bdf8" font-size="10" font-weight="bold">I</text>
<line x1="65" y1="80" x2="95" y2="80" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<!-- Junction Node X (x = 110, y = 80) -->
<circle cx="110" cy="80" r="4.5" fill="#38bdf8"/>
<text x="96" y="74" fill="#38bdf8" font-size="11" font-weight="bold">X</text>
<!-- 3 Parallel Branches: y = 40, y = 80, y = 120 -->
<!-- Vertical split line at X -->
<line x1="110" y1="40" x2="110" y2="120" stroke="#94a3b8" stroke-width="2"/>
<!-- Branch 1: R1 (y = 40) -->
<line x1="110" y1="40" x2="155" y2="40" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="40" x2="140" y2="40" stroke="#34d399" stroke-width="1.8" marker-end="url(#arr-par-g)"/>
<text x="125" y="32" fill="#34d399" font-size="9" font-weight="bold">I₁</text>
<path d="M 155 40 L 165 30 L 180 50 L 195 30 L 210 50 L 225 30 L 240 50 L 250 40" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="250" y1="40" x2="310" y2="40" stroke="#94a3b8" stroke-width="2"/>
<text x="198" y="24" fill="#34d399" font-size="11" font-weight="bold">R₁</text>
<!-- Branch 2: R2 (y = 80) -->
<line x1="110" y1="80" x2="155" y2="80" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="80" x2="140" y2="80" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-par)"/>
<text x="125" y="72" fill="#38bdf8" font-size="9" font-weight="bold">I₂</text>
<path d="M 155 80 L 165 70 L 180 90 L 195 70 L 210 90 L 225 70 L 240 90 L 250 80" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="250" y1="80" x2="310" y2="80" stroke="#94a3b8" stroke-width="2"/>
<text x="198" y="66" fill="#38bdf8" font-size="11" font-weight="bold">R₂</text>
<!-- Branch 3: R3 (y = 120) -->
<line x1="110" y1="120" x2="155" y2="120" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="120" x2="140" y2="120" stroke="#f43f5e" stroke-width="1.8" marker-end="url(#arr-par-r)"/>
<text x="125" y="112" fill="#f43f5e" font-size="9" font-weight="bold">I₃</text>
<path d="M 155 120 L 165 110 L 180 130 L 195 110 L 210 130 L 225 110 L 240 130 L 250 120" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="250" y1="120" x2="310" y2="120" stroke="#94a3b8" stroke-width="2"/>
<text x="198" y="106" fill="#f43f5e" font-size="11" font-weight="bold">R₃</text>
<!-- Vertical recombining line at Y -->
<line x1="310" y1="40" x2="310" y2="120" stroke="#94a3b8" stroke-width="2"/>
<!-- Junction Node Y (x = 310, y = 80) -->
<circle cx="310" cy="80" r="4.5" fill="#38bdf8"/>
<text x="318" y="74" fill="#38bdf8" font-size="11" font-weight="bold">Y</text>
<!-- Recombined Current I on right -->
<line x1="325" y1="80" x2="355" y2="80" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<text x="335" y="72" fill="#38bdf8" font-size="10" font-weight="bold">I = I₁+I₂+I₃</text>
<!-- Single Master Voltmeter V across X and Y -->
<path d="M 110 40 L 110 12 L 195 12" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="210" cy="12" r="10" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="206" y="16" fill="#fbbf24" font-size="11" font-weight="bold">V</text>
<path d="M 225 12 L 310 12 L 310 40" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<text x="228" y="8" fill="#fbbf24" font-size="9" font-weight="bold">Constant V across all branches</text>
<!-- Master Ammeter A on right trunk -->
<circle cx="380" cy="125" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="376" y="129" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<line x1="380" y1="140" x2="380" y2="158" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<!-- Bottom wire components (Battery, Key) -->
<g transform="translate(130, 155)">
<line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" stroke-width="2"/>
<line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="41" y1="15" x2="55" y2="15" stroke="#94a3b8" stroke-width="2"/>
<text x="8" y="2" fill="#38bdf8" font-size="10" font-weight="bold">+</text>
<text x="45" y="4" fill="#f43f5e" font-size="10" font-weight="bold">−</text>
</g>
<text x="145" y="196" fill="#e2e8f0" font-size="10" font-weight="bold">Battery V</text>
<!-- Key K -->
<g transform="translate(240, 155)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
<path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" stroke-width="2"/>
</g>
<text x="250" y="196" fill="#e2e8f0" font-size="10" font-weight="bold">Key (K)</text>
</svg>`,
  },
};

/* ==========================================================================
   2. MASTER PHYSICS ENTRIES (25 HIGH-YIELD ENTRIES FOR CLASS X CH 3)
   ========================================================================== */
export const CLASS10_CH3_ENTRIES: PhysicsEntry[] = [


  {
    id: 'x-3-not-1',
    classLevel: 'X',
    chapterNum: 3,
    category: 'derivations',
    title: 'Electric Current, Charge Quantisation & Potential Difference',
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 8× (2024, 2023, 2020)',
    content: `[STATEMENT]
**Electric Charge, Quantisation & Potential Difference:**
Electric charge is a fundamental scalar property of matter carried by elementary particles.
1. **Quantisation of Charge:** Any observable electric charge $Q$ is an integral multiple of the elementary charge $e$:
   $$Q = n e$$
   where $e = 1.6 \\times 10^{-19}\\text{ C}$ (magnitude of charge on an electron) and $n$ is an integer ($n = 1, 2, 3, \\dots$).
   - Charge of $1\\text{ Coulomb}$ contains:
     $$n = \\frac{Q}{e} = \\frac{1}{1.6 \\times 10^{-19}} = 6.25 \\times 10^{18}\\text{ electrons}$$
2. **Electric Current ($I$):** The rate of flow of electric charge through any cross-section of a conductor:
   $$I = \\frac{Q}{t}$$
   - **SI Unit:** **Ampere ($\\text{A}$)** ($1\\text{ A} = 1\\text{ C/s}$).
   - **Definition of $1\\text{ Ampere}$:** A current of $1\\text{ Ampere}$ represents the flow of $1\\text{ Coulomb}$ of charge through a conductor's cross-section in $1\\text{ second}$.
   - **Conventional Current vs. Electron Flow:** By historical convention, electric current is taken as the direction of positive charge flow (from higher potential $+$ to lower potential $-$). Real conduction electrons drift in the **opposite direction** (from $-$ to $+$).
3. **Electric Potential Difference ($V$):** The work done ($W$) in moving a unit positive charge from one point to another in an electric field:
   $$V = \\frac{W}{Q}$$
   - **SI Unit:** **Volt ($\\text{V}$)** ($1\\text{ V} = 1\\text{ J/C}$).
   - **Definition of $1\\text{ Volt}$:** The potential difference between two points is $1\\text{ Volt}$ if $1\\text{ Joule}$ of work is done in moving $1\\text{ Coulomb}$ of charge from one point to the other.

---

### Standard Circuit Symbols & Experimental Setup Gallery
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">NCERT Standard Electric Circuit Symbols</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">NCERT Table 11.1</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-sym" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Outer border grid line -->
<line x1="210" y1="10" x2="210" y2="190" stroke="#334155" stroke-width="1" stroke-dasharray="3 3"/>
<!-- ROW 1 (y = 26) -->
<!-- 1. Electric Cell -->
<g transform="translate(15, 12)">
<line x1="0" y1="14" x2="20" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="20" y1="4" x2="20" y2="24" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="28" y1="8" x2="28" y2="20" stroke="#f43f5e" stroke-width="4"/>
<line x1="28" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="16" y="2" fill="#38bdf8" font-size="8" font-weight="bold">+</text>
<text x="30" y="4" fill="#f43f5e" font-size="8" font-weight="bold">−</text>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Electric Cell</text>
</g>
<!-- 2. Battery (2 cells in series) -->
<g transform="translate(225, 12)">
<line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="14" y1="4" x2="14" y2="24" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="20" y1="8" x2="20" y2="20" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="20" y1="14" x2="28" y2="14" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 2"/>
<line x1="28" y1="4" x2="28" y2="24" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="34" y1="8" x2="34" y2="20" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="10" y="2" fill="#38bdf8" font-size="8" font-weight="bold">+</text>
<text x="36" y="4" fill="#f43f5e" font-size="8" font-weight="bold">−</text>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Battery of Cells</text>
</g>
<!-- ROW 2 (y = 52) -->
<!-- 3. Open Switch / Key -->
<g transform="translate(15, 48)">
<line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 17 6 C 14 10 14 18 17 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<path d="M 31 6 C 34 10 34 18 31 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Plug Key (Open)</text>
</g>
<!-- 4. Closed Switch / Key -->
<g transform="translate(225, 48)">
<line x1="0" y1="14" x2="14" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 17 6 C 14 10 14 18 17 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="24" cy="14" r="2.5" fill="#38bdf8"/>
<path d="M 31 6 C 34 10 34 18 31 22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="34" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Plug Key (Closed)</text>
</g>
<!-- ROW 3 (y = 88) -->
<!-- 5. Wire Joint -->
<g transform="translate(15, 84)">
<line x1="0" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="24" y1="14" x2="24" y2="28" stroke="#94a3b8" stroke-width="2"/>
<circle cx="24" cy="14" r="3.5" fill="#38bdf8"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">A Wire Joint</text>
</g>
<!-- 6. Crossing Without Joining -->
<g transform="translate(225, 84)">
<line x1="24" y1="0" x2="24" y2="28" stroke="#94a3b8" stroke-width="2"/>
<line x1="0" y1="14" x2="18" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 18 14 C 18 6 30 6 30 14" fill="none" stroke="#94a3b8" stroke-width="2"/>
<line x1="30" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Wires Crossing (No Joint)</text>
</g>
<!-- ROW 4 (y = 124) -->
<!-- 7. Electric Bulb -->
<g transform="translate(15, 120)">
<line x1="0" y1="14" x2="16" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 16 14 C 16 6 20 6 22 11 C 24 6 28 6 28 14" fill="none" stroke="#fbbf24" stroke-width="2"/>
<circle cx="22" cy="12" r="11" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="1 1"/>
<line x1="28" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Electric Bulb</text>
</g>
<!-- 8. Fixed Resistor -->
<g transform="translate(225, 120)">
<line x1="0" y1="14" x2="10" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 10 14 L 14 6 L 20 22 L 26 6 L 32 22 L 36 14" fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
<line x1="36" y1="14" x2="48" y2="14" stroke="#94a3b8" stroke-width="2"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Fixed Resistor (R)</text>
</g>
<!-- ROW 5 (y = 160) -->
<!-- 9. Variable Resistor / Rheostat -->
<g transform="translate(15, 156)">
<line x1="0" y1="14" x2="8" y2="14" stroke="#94a3b8" stroke-width="2"/>
<path d="M 8 14 L 12 6 L 18 22 L 24 6 L 30 22 L 34 14" fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
<line x1="34" y1="14" x2="42" y2="14" stroke="#94a3b8" stroke-width="2"/>
<line x1="6" y1="26" x2="36" y2="2" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-sym)"/>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Rheostat (Variable R)</text>
</g>
<!-- 10. Ammeter & Voltmeter -->
<g transform="translate(225, 156)">
<circle cx="14" cy="14" r="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="10.5" y="18" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<circle cx="38" cy="14" r="10" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
<text x="34.5" y="18" fill="#fbbf24" font-size="11" font-weight="bold">V</text>
<text x="56" y="17" fill="#e2e8f0" font-size="10" font-weight="bold">Ammeter (A) &amp; Voltmeter (V)</text>
</g>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Standard Symbols:</span> <span class="text-slate-100">Cell, Battery, Open/Closed Key, Joint, Crossing, Bulb, Resistor, Rheostat, Meters</span></div>
<div><span class="text-slate-400 font-semibold">Ammeter:</span> <span class="text-slate-100">Very low internal resistance; always connected in SERIES to measure circuit current I</span></div>
<div><span class="text-slate-400 font-semibold">Voltmeter:</span> <span class="text-slate-100">Very high internal resistance; always connected in PARALLEL to measure voltage V</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Ohm's Law Experimental Verification Circuit</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">CBSE Lab Activity</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-ohm" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-ohm-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
</marker>
</defs>
<!-- Main Rectangular Circuit Loop (x: 50 to 370, y: 55 to 165) -->
<path d="M 50 165 L 50 55 L 140 55" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 280 55 L 370 55 L 370 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 370 165 L 50 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<!-- Conventional Current Arrow on Left wire (upward) -->
<line x1="50" y1="125" x2="50" y2="95" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ohm)"/>
<text x="28" y="112" fill="#38bdf8" font-size="10" font-weight="bold">I</text>
<!-- Current Arrow on Top wire (rightward) -->
<line x1="80" y1="55" x2="115" y2="55" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ohm)"/>
<!-- Unknown Resistor R between terminals X and Y (y = 55) -->
<circle cx="140" cy="55" r="3.5" fill="#38bdf8"/>
<text x="135" y="45" fill="#38bdf8" font-size="11" font-weight="bold">X</text>
<line x1="140" y1="55" x2="160" y2="55" stroke="#94a3b8" stroke-width="2"/>
<path d="M 160 55 L 166 45 L 178 65 L 190 45 L 202 65 L 214 45 L 226 65 L 238 45 L 244 55" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linejoin="round"/>
<line x1="244" y1="55" x2="280" y2="55" stroke="#94a3b8" stroke-width="2"/>
<circle cx="280" cy="55" r="3.5" fill="#38bdf8"/>
<text x="277" y="45" fill="#38bdf8" font-size="11" font-weight="bold">Y</text>
<text x="185" y="40" fill="#34d399" font-size="11" font-weight="bold">Resistor R</text>
<!-- Voltmeter V in Parallel across X and Y -->
<path d="M 140 55 L 140 18 L 190 18" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
<circle cx="210" cy="18" r="12" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
<text x="206" y="22" fill="#fbbf24" font-size="12" font-weight="bold">V</text>
<text x="180" y="14" fill="#38bdf8" font-size="9" font-weight="bold">+</text>
<text x="226" y="14" fill="#f43f5e" font-size="9" font-weight="bold">−</text>
<path d="M 230 18 L 280 18 L 280 55" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
<text x="175" y="3" fill="#fbbf24" font-size="9.5" font-weight="bold">Voltmeter (Parallel)</text>
<!-- Ammeter A in Series on Right wire -->
<circle cx="370" cy="110" r="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="365.5" y="114" fill="#38bdf8" font-size="12" font-weight="bold">A</text>
<text x="375" y="94" fill="#38bdf8" font-size="9" font-weight="bold">+</text>
<text x="375" y="132" fill="#f43f5e" font-size="9" font-weight="bold">−</text>
<text x="300" y="114" fill="#38bdf8" font-size="9.5" font-weight="bold">Ammeter (Series)</text>
<!-- Current Arrow on Right wire (downward) -->
<line x1="370" y1="130" x2="370" y2="150" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ohm)"/>
<!-- Bottom wire components (y = 165): Battery, Key, Rheostat -->
<!-- 1. Battery (3 cells) at x: 80 to 140 -->
<g transform="translate(80, 150)">
<line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" stroke-width="2"/>
<line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="41" y1="15" x2="51" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="51" y1="3" x2="51" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="59" y1="8" x2="59" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="59" y1="15" x2="70" y2="15" stroke="#94a3b8" stroke-width="2"/>
<text x="8" y="2" fill="#38bdf8" font-size="10" font-weight="bold">+</text>
<text x="63" y="4" fill="#f43f5e" font-size="10" font-weight="bold">−</text>
</g>
<text x="95" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Battery</text>
<!-- 2. Plug Key K at x: 180 to 220 -->
<g transform="translate(185, 150)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
<path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" stroke-width="2"/>
</g>
<text x="195" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Key (K)</text>
<!-- 3. Rheostat Rh at x: 260 to 330 -->
<g transform="translate(255, 150)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 10 15 L 14 7 L 20 23 L 26 7 L 32 23 L 38 7 L 44 23 L 48 15" fill="none" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
<line x1="48" y1="15" x2="60" y2="15" stroke="#94a3b8" stroke-width="2"/>
<!-- Sliding contact arrow -->
<line x1="30" y1="0" x2="30" y2="9" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-ohm-g)"/>
</g>
<text x="270" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Rheostat (Rh)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Circuit Loop:</span> <span class="text-slate-100">Battery, closed key K, rheostat Rh, and ammeter A connected in series</span></div>
<div><span class="text-slate-400 font-semibold">Voltmeter:</span> <span class="text-slate-100">High-resistance meter connected in parallel across test resistor R (terminals X-Y)</span></div>
<div><span class="text-slate-400 font-semibold">Current Direction:</span> <span class="text-slate-100">Conventional current I flows from positive (+) to negative (−) terminal</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**Meter Connection Rules & Working Principles:**
1. **Ammeter (Current Measurement):**
   - **Connection:** Always connected in **series** with the circuit element whose current is to be measured.
   - **Design Requirement:** Must possess **extremely low internal resistance** ($R_A \\approx 0$).
   - **Physical Reason:** If an ammeter had noticeable resistance, placing it in series would increase total circuit resistance and reduce the actual current being measured, giving a faulty reading.
2. **Voltmeter (Potential Difference Measurement):**
   - **Connection:** Always connected in **parallel** across the two points between which potential difference is measured.
   - **Design Requirement:** Must possess **very high internal resistance** ($R_V \\to \\infty$).
   - **Physical Reason:** When connected in parallel, a voltmeter must draw negligible current from the main circuit so it does not alter the existing potential distribution across the test component.
3. **Consequences of Accidental Meter Swapping:**
   - **Voltmeter in Series:** Because of its huge internal resistance, inserting a voltmeter in series virtually open-circuits the branch; current drops to near-zero, and the voltmeter simply reads the full battery EMF.
   - **Ammeter in Parallel:** Because of its near-zero resistance, connecting an ammeter across a component creates a **dead short-circuit**; an enormous surge current flows through the meter, potentially burning out the meter coil or tripping fuses.
[/DERIVATION]

[RESULT]
| Parameter | Symbol | Formula | SI Unit | Measurement Meter & Mode |
| :--- | :--- | :--- | :--- | :--- |
| **Electric Charge** | $Q$ | $Q = n e$ | Coulomb ($\\text{C}$) | Electrometer |
| **Electric Current** | $I$ | $I = \\frac{Q}{t}$ | Ampere ($\\text{A}$) | Ammeter (in **series**, low $R$) |
| **Potential Difference** | $V$ | $V = \\frac{W}{Q}$ | Volt ($\\text{V}$) | Voltmeter (in **parallel**, high $R$) |
| **Elementary Charge** | $e$ | $1.6 \\times 10^{-19}\\text{ C}$ | $\\text{C}$ | Fundamental constant |
[/RESULT]

[TIP]
**Board Exam Trap:**
Current does NOT get "used up" along a wire! By conservation of charge, the number of electrons entering one end of a lamp per second equals the number leaving the other end. It is the **electric potential energy** carried by the charges that is converted into light and heat!
[/TIP]`,
  },

  {
    id: 'x-3-not-2',
    classLevel: 'X',
    chapterNum: 3,
    category: 'derivations',
    title: "Ohm's Law, Electrical Resistance & Resistivity",
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 9× (2024, 2022, 2019)',
    content: `[STATEMENT]
**Ohm's Law:**
At a constant temperature, the electric current ($I$) flowing through a metallic conductor is directly proportional to the potential difference ($V$) applied across its ends:
$$V \\propto I \\quad \\implies \\quad V = I R$$
where the constant of proportionality $R$ is the **electrical resistance** of the conductor.

1. **Definition of $1\\text{ Ohm}$ ($1\\text{ }\\Omega$):**
   $$1\\text{ }\\Omega = \\frac{1\\text{ Volt}}{1\\text{ Ampere}}$$
   The resistance of a conductor is $1\\text{ Ohm}$ if a current of $1\\text{ Ampere}$ flows through it when a potential difference of $1\\text{ Volt}$ is maintained across its ends.
2. **Factors Affecting Electrical Resistance of a Conductor:**
   Experimental measurements show that resistance $R$ of a uniform conductor:
   - Is directly proportional to its length: $R \\propto l$
   - Is inversely proportional to its cross-sectional area: $R \\propto \\frac{1}{A}$
   - Depends on the nature of the material (characterised by **resistivity $\\rho$**)
   - Depends on temperature (for pure metals, $R$ increases linearly with temperature $T$)

Combining these relations gives the fundamental resistance law:
$$R = \\rho \\frac{l}{A}$$

---

### V-I Characteristic Curves & Axis-Swap Analysis Gallery
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Linear V-I Graph for Ohmic Conductors (R₁ vs. R₂)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Ohmic Behavior</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-graph" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8"/>
</marker>
</defs>
<!-- Background Grid -->
<path d="M 50 140 L 380 140 M 50 110 L 380 110 M 50 80 L 380 80 M 50 50 L 380 50" stroke="#1e293b" stroke-width="1" stroke-dasharray="2 2"/>
<path d="M 120 170 L 120 20 M 190 170 L 190 20 M 260 170 L 260 20 M 330 170 L 330 20" stroke="#1e293b" stroke-width="1" stroke-dasharray="2 2"/>
<!-- Axes: Origin at (50, 170) -->
<line x1="50" y1="170" x2="390" y2="170" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-graph)"/>
<line x1="50" y1="170" x2="50" y2="20" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr-graph)"/>
<text x="330" y="188" fill="#94a3b8" font-size="10" font-weight="bold">Current I (A) →</text>
<text x="15" y="30" fill="#94a3b8" font-size="10" font-weight="bold">V (V) ↑</text>
<text x="36" y="184" fill="#64748b" font-size="10">O (0,0)</text>
<!-- Slope Lines -->
<!-- R2 (Steeper ray, Higher resistance): (50, 170) to (310, 35) -->
<line x1="50" y1="170" x2="310" y2="35" stroke="#f43f5e" stroke-width="2.5"/>
<text x="316" y="38" fill="#f43f5e" font-size="11" font-weight="bold">R₂ (Steeper • Higher R)</text>
<!-- R1 (Gentler ray, Lower resistance): (50, 170) to (370, 100) -->
<line x1="50" y1="170" x2="370" y2="100" stroke="#38bdf8" stroke-width="2.5"/>
<text x="375" y="103" fill="#38bdf8" font-size="11" font-weight="bold">R₁ (Lower R)</text>
<!-- Slope Right-Triangle on R2 between x=160 (y=113) and x=250 (y=66) -->
<path d="M 160 113 L 250 113 L 250 66" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3 3"/>
<!-- Right angle mark -->
<path d="M 242 113 L 242 105 L 250 105" fill="none" stroke="#fbbf24" stroke-width="1.2"/>
<text x="195" y="125" fill="#fbbf24" font-size="10" font-weight="bold">ΔI</text>
<text x="256" y="93" fill="#fbbf24" font-size="10" font-weight="bold">ΔV</text>
<!-- Slope Formula Box -->
<rect x="75" y="32" width="135" height="42" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
<text x="85" y="48" fill="#fbbf24" font-size="10" font-weight="bold">Slope = ΔV / ΔI = R</text>
<text x="85" y="64" fill="#34d399" font-size="9.5">Steeper Slope ⟹ Larger R</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Graph Nature:</span> <span class="text-slate-100">Straight line through origin (0,0) confirming V ∝ I at constant temperature</span></div>
<div><span class="text-slate-400 font-semibold">Slope Meaning:</span> <span class="text-slate-100">Slope = ΔV / ΔI = R (Resistance of conductor in Ohms)</span></div>
<div><span class="text-slate-400 font-semibold">Comparison:</span> <span class="text-slate-100">Steeper line represents higher resistance (R₂ > R₁); increases with length, decreases with area</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Series (Rs) vs. Parallel (Rp) on V-I vs. I-V Axes</span>
<span class="text-[10px] font-semibold bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded-full">JEE/CBSE Trap Alert</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-sub" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8"/>
</marker>
</defs>
<!-- Dividing dotted line -->
<line x1="210" y1="10" x2="210" y2="190" stroke="#334155" stroke-width="1" stroke-dasharray="3 3"/>
<!-- LEFT PLOT: V-I Graph (Slope = R) -->
<g transform="translate(0, 0)">
<text x="35" y="24" fill="#fbbf24" font-size="11" font-weight="bold">STANDARD V-I GRAPH</text>
<line x1="40" y1="160" x2="195" y2="160" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<line x1="40" y1="160" x2="40" y2="35" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<text x="160" y="174" fill="#94a3b8" font-size="9" font-weight="bold">I →</text>
<text x="25" y="45" fill="#94a3b8" font-size="9" font-weight="bold">V ↑</text>
<!-- Rs (Steeper) -->
<line x1="40" y1="160" x2="155" y2="55" stroke="#f43f5e" stroke-width="2.5"/>
<text x="160" y="58" fill="#f43f5e" font-size="10" font-weight="bold">Rₛ (Series)</text>
<!-- Rp (Gentler) -->
<line x1="40" y1="160" x2="185" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
<text x="150" y="130" fill="#38bdf8" font-size="10" font-weight="bold">Rₚ (Parallel)</text>
<text x="45" y="190" fill="#34d399" font-size="9.5" font-weight="bold">Slope = V/I = R (Rs &gt; Rp)</text>
</g>
<!-- RIGHT PLOT: I-V Graph (Slope = 1/R) - THE BOARD TRAP! -->
<g transform="translate(210, 0)">
<text x="35" y="24" fill="#f43f5e" font-size="11" font-weight="bold">AXIS-SWAP: I-V GRAPH (TRAP!)</text>
<line x1="40" y1="160" x2="195" y2="160" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<line x1="40" y1="160" x2="40" y2="35" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#arr-sub)"/>
<text x="160" y="174" fill="#94a3b8" font-size="9" font-weight="bold">V →</text>
<text x="25" y="45" fill="#94a3b8" font-size="9" font-weight="bold">I ↑</text>
<!-- Rp (Steeper because 1/Rp is larger!) -->
<line x1="40" y1="160" x2="155" y2="55" stroke="#38bdf8" stroke-width="2.5"/>
<text x="160" y="58" fill="#38bdf8" font-size="10" font-weight="bold">Rₚ (Parallel)</text>
<!-- Rs (Gentler because 1/Rs is smaller!) -->
<line x1="40" y1="160" x2="185" y2="115" stroke="#f43f5e" stroke-width="2.5"/>
<text x="150" y="130" fill="#f43f5e" font-size="10" font-weight="bold">Rₛ (Series)</text>
<text x="38" y="190" fill="#fbbf24" font-size="9.5" font-weight="bold">Slope = I/V = 1/R (Rp &gt; Rs)</text>
</g>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">V-I Graph (Standard):</span> <span class="text-slate-100">Slope = ΔV/ΔI = R ⟹ Steeper line is Series (Rs > Rp)</span></div>
<div><span class="text-slate-400 font-semibold">I-V Graph (Axis-Swap):</span> <span class="text-slate-100">Slope = ΔI/ΔV = 1/R ⟹ Steeper line is Parallel (1/Rp > 1/Rs)!</span></div>
<div><span class="text-slate-400 font-semibold">Temperature Trap:</span> <span class="text-slate-100">On I-V graph, higher temperature T₂ gives gentler slope (R increases with T)</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**Electrical Resistivity ($\\rho$) & Engineering Material Classification:**
1. **Definition and Units of Resistivity:**
   $$\\rho = \\frac{R A}{l}$$
   - **SI Unit:** $\\frac{\\Omega \\cdot \\text{m}^2}{\\text{m}} = \\mathbf{\\Omega \\cdot \\text{m}}$ (Ohm-metre).
   - **Physical Meaning:** Electrical resistivity $\\rho$ is numerically equal to the resistance of a conductor of that material having unit length ($1\\text{ m}$) and unit cross-sectional area ($1\\text{ m}^2$).
   - **Crucial Invariance Rule:** Resistivity $\\rho$ is a **characteristic property of the material** and temperature. It is **completely independent** of the length, thickness, or geometric shape of the conductor.
2. **Why Alloys are Preferred in Electric Heating Devices:**
   Alloys such as **Nichrome** ($80\\%\\text{ Ni}, 20\\%\\text{ Cr}$), **Constantan** ($60\\%\\text{ Cu}, 40\\%\\text{ Ni}$), and **Manganin** ($84\\%\\text{ Cu}, 12\\%\\text{ Mn}, 4\\%\\text{ Ni}$) are universally chosen for heating elements (electric irons, toasters, heaters, geysers) because:
   - **Much Higher Resistivity:** $\\rho_{\\text{alloy}} \\approx 60\\times \\rho_{\\text{copper}}$, producing significant Joule heating ($H = I^2Rt$) for compact coil dimensions.
   - **High Resistance to Oxidation (Non-Corrosive):** Alloys do not oxidise (burn) easily even at high operating temperatures ($800^{\\circ}\\text{C}$–$1000^{\\circ}\\text{C}$).
   - **Low Temperature Coefficient of Resistance:** Their resistance changes negligibly with temperature, ensuring steady heating power.
[/DERIVATION]

[RESULT]
| Material Category | Typical Resistivity Range ($\\Omega\\cdot\\text{m}$) | Key Examples | Primary Applications |
| :--- | :--- | :--- | :--- |
| **Conductors (Metals)** | $10^{-8}$ to $10^{-6}$ | Silver ($1.6\\times 10^{-8}$), Copper ($1.62\\times 10^{-8}$), Aluminium | Power transmission lines, circuit connecting wires |
| **Alloys** | $10^{-6}$ to $10^{-4}$ | Constantan, Manganin, Nichrome ($1.0\\times 10^{-4}$) | Heating appliance elements, standard precision resistors |
| **Insulators** | $10^{12}$ to $10^{17}$ | Glass ($10^{10}-10^{14}$), Hard Rubber ($10^{13}-10^{16}$), Ebonite | Safety insulation, electrical plug casings |
[/RESULT]

[TIP]
**CBSE / JEE Trap Alert (Axis Swap):**
- On a **$V$-$I$ graph** ($I$ on x-axis, $V$ on y-axis): $\\text{Slope} = \\frac{\\Delta V}{\\Delta I} = R$. Steeper line $\\implies$ Larger resistance.
- On an **$I$-$V$ graph** ($V$ on x-axis, $I$ on y-axis): $\\text{Slope} = \\frac{\\Delta I}{\\Delta V} = \\frac{1}{R}$. Steeper line $\\implies$ **Smaller resistance**!
Always read graph axis labels before answering slope questions!
[/TIP]`,
  },

  {
    id: 'x-3-not-3',
    classLevel: 'X',
    chapterNum: 3,
    category: 'derivations',
    title: 'Combination of Resistors — Series & Parallel Derivations',
    sourceBadge: 'NCERT Rationalised • Core Derivations',
    pyqTag: 'CBSE 5M Derivation • Guaranteed Topic (2024, 2023, 2020)',
    content: `[STATEMENT]
**Resistors in Series vs. Parallel Circuits:**
When multiple resistors are connected in an electric network:
1. **Series Combination:** Resistors are joined end-to-end such that a single path exists for current flow. The electric current $I$ is identical through every resistor, while the total applied potential difference $V$ divides across them.
2. **Parallel Combination:** Resistors are connected simultaneously across two common junction nodes. The potential difference $V$ across each resistor is identical, while the main current $I$ divides into branch currents.

---

### Series & Parallel Resistor Combinations Gallery
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Resistors in Series (R₁, R₂, R₃)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Series Combination</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-ser" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Circuit Outline (x: 40 to 380, y: 65 to 165) -->
<path d="M 40 165 L 40 65 L 60 65" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 360 65 L 380 65 L 380 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 380 165 L 40 165" fill="none" stroke="#94a3b8" stroke-width="2"/>
<!-- Three Resistors in Series on top wire (y = 65) -->
<!-- R1 (x: 60 to 140) -->
<line x1="60" y1="65" x2="75" y2="65" stroke="#94a3b8" stroke-width="2"/>
<path d="M 75 65 L 80 55 L 90 75 L 100 55 L 110 75 L 120 55 L 125 65" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="125" y1="65" x2="160" y2="65" stroke="#94a3b8" stroke-width="2"/>
<text x="95" y="50" fill="#34d399" font-size="11" font-weight="bold">R₁</text>
<!-- R2 (x: 160 to 240) -->
<line x1="160" y1="65" x2="175" y2="65" stroke="#94a3b8" stroke-width="2"/>
<path d="M 175 65 L 180 55 L 190 75 L 200 55 L 210 75 L 220 55 L 225 65" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="225" y1="65" x2="260" y2="65" stroke="#94a3b8" stroke-width="2"/>
<text x="195" y="50" fill="#38bdf8" font-size="11" font-weight="bold">R₂</text>
<!-- R3 (x: 260 to 340) -->
<line x1="260" y1="65" x2="275" y2="65" stroke="#94a3b8" stroke-width="2"/>
<path d="M 275 65 L 280 55 L 290 75 L 300 55 L 310 75 L 320 55 L 325 65" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="325" y1="65" x2="360" y2="65" stroke="#94a3b8" stroke-width="2"/>
<text x="295" y="50" fill="#f43f5e" font-size="11" font-weight="bold">R₃</text>
<!-- Individual Voltmeters V1, V2, V3 across each resistor -->
<!-- V1 -->
<path d="M 68 65 L 68 28 L 92 28" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="100" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="96" y="32" fill="#fbbf24" font-size="10" font-weight="bold">V₁</text>
<path d="M 108 28 L 132 28 L 132 65" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- V2 -->
<path d="M 168 65 L 168 28 L 192 28" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="200" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="196" y="32" fill="#fbbf24" font-size="10" font-weight="bold">V₂</text>
<path d="M 208 28 L 232 28 L 232 65" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- V3 -->
<path d="M 268 65 L 268 28 L 292 28" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="300" cy="28" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="296" y="32" fill="#fbbf24" font-size="10" font-weight="bold">V₃</text>
<path d="M 308 28 L 332 28 L 332 65" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- Current Arrows on wire (same I everywhere) -->
<line x1="40" y1="125" x2="40" y2="105" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<text x="24" y="118" fill="#38bdf8" font-size="10" font-weight="bold">I</text>
<line x1="140" y1="65" x2="155" y2="65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<line x1="240" y1="65" x2="255" y2="65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<!-- Master Ammeter A on right wire -->
<circle cx="380" cy="115" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="376" y="119" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<line x1="380" y1="130" x2="380" y2="148" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-ser)"/>
<!-- Bottom wire components (Battery, Key) -->
<!-- Battery V at x: 140 to 190 -->
<g transform="translate(140, 150)">
<line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" stroke-width="2"/>
<line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="41" y1="15" x2="55" y2="15" stroke="#94a3b8" stroke-width="2"/>
<text x="8" y="2" fill="#38bdf8" font-size="10" font-weight="bold">+</text>
<text x="45" y="4" fill="#f43f5e" font-size="10" font-weight="bold">−</text>
</g>
<text x="155" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Battery V</text>
<!-- Key K at x: 240 -->
<g transform="translate(240, 150)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
<path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" stroke-width="2"/>
</g>
<text x="250" y="192" fill="#e2e8f0" font-size="10" font-weight="bold">Key (K)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Current Rule:</span> <span class="text-slate-100">Current I remains constant throughout each resistor (single continuous loop)</span></div>
<div><span class="text-slate-400 font-semibold">Voltage Rule:</span> <span class="text-slate-100">Total potential difference is the sum: V = V₁ + V₂ + V₃</span></div>
<div><span class="text-slate-400 font-semibold">Equivalent Formula:</span> <span class="text-slate-100">Rs = R₁ + R₂ + R₃ (Equivalent resistance is greater than the greatest individual R)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Resistors in Parallel (R₁, R₂, R₃)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Parallel Combination</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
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
<!-- Trunk Circuit Loop (x: 40 to 380, y: 80 to 170) -->
<path d="M 40 170 L 40 80 L 110 80" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 310 80 L 380 80 L 380 170" fill="none" stroke="#94a3b8" stroke-width="2"/>
<path d="M 380 170 L 40 170" fill="none" stroke="#94a3b8" stroke-width="2"/>
<!-- Main Current Arrow from Battery -->
<line x1="40" y1="135" x2="40" y2="105" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<text x="24" y="122" fill="#38bdf8" font-size="10" font-weight="bold">I</text>
<line x1="65" y1="80" x2="95" y2="80" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<!-- Junction Node X (x = 110, y = 80) -->
<circle cx="110" cy="80" r="4.5" fill="#38bdf8"/>
<text x="96" y="74" fill="#38bdf8" font-size="11" font-weight="bold">X</text>
<!-- 3 Parallel Branches: y = 40, y = 80, y = 120 -->
<!-- Vertical split line at X -->
<line x1="110" y1="40" x2="110" y2="120" stroke="#94a3b8" stroke-width="2"/>
<!-- Branch 1: R1 (y = 40) -->
<line x1="110" y1="40" x2="155" y2="40" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="40" x2="140" y2="40" stroke="#34d399" stroke-width="1.8" marker-end="url(#arr-par-g)"/>
<text x="125" y="32" fill="#34d399" font-size="9" font-weight="bold">I₁</text>
<path d="M 155 40 L 165 30 L 180 50 L 195 30 L 210 50 L 225 30 L 240 50 L 250 40" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="250" y1="40" x2="310" y2="40" stroke="#94a3b8" stroke-width="2"/>
<text x="198" y="24" fill="#34d399" font-size="11" font-weight="bold">R₁</text>
<!-- Branch 2: R2 (y = 80) -->
<line x1="110" y1="80" x2="155" y2="80" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="80" x2="140" y2="80" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-par)"/>
<text x="125" y="72" fill="#38bdf8" font-size="9" font-weight="bold">I₂</text>
<path d="M 155 80 L 165 70 L 180 90 L 195 70 L 210 90 L 225 70 L 240 90 L 250 80" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="250" y1="80" x2="310" y2="80" stroke="#94a3b8" stroke-width="2"/>
<text x="198" y="66" fill="#38bdf8" font-size="11" font-weight="bold">R₂</text>
<!-- Branch 3: R3 (y = 120) -->
<line x1="110" y1="120" x2="155" y2="120" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="120" x2="140" y2="120" stroke="#f43f5e" stroke-width="1.8" marker-end="url(#arr-par-r)"/>
<text x="125" y="112" fill="#f43f5e" font-size="9" font-weight="bold">I₃</text>
<path d="M 155 120 L 165 110 L 180 130 L 195 110 L 210 130 L 225 110 L 240 130 L 250 120" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="250" y1="120" x2="310" y2="120" stroke="#94a3b8" stroke-width="2"/>
<text x="198" y="106" fill="#f43f5e" font-size="11" font-weight="bold">R₃</text>
<!-- Vertical recombining line at Y -->
<line x1="310" y1="40" x2="310" y2="120" stroke="#94a3b8" stroke-width="2"/>
<!-- Junction Node Y (x = 310, y = 80) -->
<circle cx="310" cy="80" r="4.5" fill="#38bdf8"/>
<text x="318" y="74" fill="#38bdf8" font-size="11" font-weight="bold">Y</text>
<!-- Recombined Current I on right -->
<line x1="325" y1="80" x2="355" y2="80" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<text x="335" y="72" fill="#38bdf8" font-size="10" font-weight="bold">I = I₁+I₂+I₃</text>
<!-- Single Master Voltmeter V across X and Y -->
<path d="M 110 40 L 110 12 L 195 12" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<circle cx="210" cy="12" r="10" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
<text x="206" y="16" fill="#fbbf24" font-size="11" font-weight="bold">V</text>
<path d="M 225 12 L 310 12 L 310 40" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<text x="228" y="8" fill="#fbbf24" font-size="9" font-weight="bold">Constant V across all branches</text>
<!-- Master Ammeter A on right trunk -->
<circle cx="380" cy="125" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<text x="376" y="129" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<line x1="380" y1="140" x2="380" y2="158" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-par)"/>
<!-- Bottom wire components (Battery, Key) -->
<g transform="translate(130, 155)">
<line x1="0" y1="15" x2="15" y2="15" stroke="#94a3b8" stroke-width="2"/>
<line x1="15" y1="3" x2="15" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="23" y1="8" x2="23" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="23" y1="15" x2="33" y2="15" stroke="#64748b" stroke-width="1.5"/>
<line x1="33" y1="3" x2="33" y2="27" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="41" y1="8" x2="41" y2="22" stroke="#f43f5e" stroke-width="4"/>
<line x1="41" y1="15" x2="55" y2="15" stroke="#94a3b8" stroke-width="2"/>
<text x="8" y="2" fill="#38bdf8" font-size="10" font-weight="bold">+</text>
<text x="45" y="4" fill="#f43f5e" font-size="10" font-weight="bold">−</text>
</g>
<text x="145" y="196" fill="#e2e8f0" font-size="10" font-weight="bold">Battery V</text>
<!-- Key K -->
<g transform="translate(240, 155)">
<line x1="0" y1="15" x2="10" y2="15" stroke="#94a3b8" stroke-width="2"/>
<path d="M 12 7 C 9 11 9 19 12 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<circle cx="18" cy="15" r="2.5" fill="#38bdf8"/>
<path d="M 24 7 C 27 11 27 19 24 23" fill="none" stroke="#e2e8f0" stroke-width="2"/>
<line x1="26" y1="15" x2="36" y2="15" stroke="#94a3b8" stroke-width="2"/>
</g>
<text x="250" y="196" fill="#e2e8f0" font-size="10" font-weight="bold">Key (K)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Voltage Rule:</span> <span class="text-slate-100">Potential difference V is identical across all branches (common junctions X and Y)</span></div>
<div><span class="text-slate-400 font-semibold">Current Rule:</span> <span class="text-slate-100">Total current divides: I = I₁ + I₂ + I₃, with branch currents Iᵢ = V / Rᵢ</span></div>
<div><span class="text-slate-400 font-semibold">Equivalent Formula:</span> <span class="text-slate-100">1/Rp = 1/R₁ + 1/R₂ + 1/R₃ (Equivalent resistance is smaller than the smallest individual R)</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**1. Mathematical Derivation of Equivalent Resistance in Series ($R_s$):**
Consider three resistors of resistances $R_1, R_2, R_3$ connected in series across a battery of voltage $V$:
- Let $I$ be the uniform current flowing through all three resistors.
- By conservation of energy, the total potential difference $V$ across the combination is the sum of the potential drops across individual resistors:
  $$V = V_1 + V_2 + V_3 \\quad \\text{--- (Equation 1)}$$
- Applying Ohm's Law ($V = IR$) to each individual resistor:
  $$V_1 = I R_1, \\quad V_2 = I R_2, \\quad V_3 = I R_3$$
- If $R_s$ represents the equivalent series resistance of the circuit:
  $$V = I R_s$$
- Substituting these values into Equation 1:
  $$I R_s = I R_1 + I R_2 + I R_3$$
- Dividing both sides by the common current $I$:
  $$\\mathbf{R_s = R_1 + R_2 + R_3}$$
  *(For $n$ resistors in series: $R_s = \\sum_{i=1}^n R_i$. The equivalent resistance is strictly greater than the largest individual resistance).*

---

**2. Mathematical Derivation of Equivalent Resistance in Parallel ($R_p$):**
Consider three resistors of resistances $R_1, R_2, R_3$ connected in parallel across junctions $X$ and $Y$ with potential difference $V$:
- The voltage across each resistor is identically $V$.
- By conservation of charge, the total incoming current $I$ equals the sum of branch currents:
  $$I = I_1 + I_2 + I_3 \\quad \\text{--- (Equation 2)}$$
- Applying Ohm's Law ($I = \\frac{V}{R}$) to each branch:
  $$I_1 = \\frac{V}{R_1}, \\quad I_2 = \\frac{V}{R_2}, \\quad I_3 = \\frac{V}{R_3}$$
- If $R_p$ represents the equivalent parallel resistance:
  $$I = \\frac{V}{R_p}$$
- Substituting these expressions into Equation 2:
  $$\\frac{V}{R_p} = \\frac{V}{R_1} + \\frac{V}{R_2} + \\frac{V}{R_3}$$
- Dividing both sides by the common potential difference $V$:
  $$\\mathbf{\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}}$$
  *(For two resistors in parallel: $R_p = \\frac{R_1 R_2}{R_1 + R_2}$. The equivalent resistance is strictly smaller than the smallest individual resistance).*
[/DERIVATION]

[RESULT]
**4 Major Advantages of Parallel Domestic Wiring over Series Wiring:**
1. **Independent Appliance Operation:** In a parallel circuit, each appliance is on a separate closed branch. If one bulb or appliance burns out or is switched off, all other appliances continue functioning uninterrupted. In series, a single faulty bulb breaks the entire circuit.
2. **Uniform Mains Voltage ($220\\text{ V}$):** Every parallel appliance receives the full rated $220\\text{ V}$ supply, ensuring optimum performance and brightness. In series, voltage divides, starving each appliance of power.
3. **Independent Control Switches:** Each appliance in parallel can have its own independent on/off switch. In series, a single switch operates all connected devices simultaneously.
4. **Lower Net Resistance for High-Power Loads:** Parallel wiring reduces total equivalent circuit resistance, enabling heavy appliances (heaters, air conditioners) to draw their required operating currents safely without overloading lines.
[/RESULT]

[TIP]
**Fast MCQ Shortcut for Identical Resistors:**
- $n$ identical resistors of resistance $R$ in series: $R_s = n R$
- $n$ identical resistors of resistance $R$ in parallel: $R_p = \\frac{R}{n}$
- Ratio of Series to Parallel:
  $$\\frac{R_s}{R_p} = \\frac{n R}{R/n} = \\mathbf{n^2}$$
*(e.g., Five $10\\text{ }\\Omega$ resistors give $R_s/R_p = 5^2 = 25$).*
[/TIP]`,
  },

  {
    id: 'x-3-not-4',
    classLevel: 'X',
    chapterNum: 3,
    category: 'derivations',
    title: "Heating Effect of Electric Current (Joule's Law) & Practical Applications",
    sourceBadge: 'NCERT Rationalised • Core Derivations',
    pyqTag: 'CBSE 3M/5M • Repeated 8× (2024, 2023, 2021)',
    content: `[STATEMENT]
**Joule's Law of Heating:**
When an electric current flows through a purely resistive conductor, electrical energy is continuously dissipated as heat.
**Statement of Joule's Law:** The heat ($H$) produced in a resistor is:
1. Directly proportional to the square of current for a given resistance: $H \\propto I^2$
2. Directly proportional to the resistance for a given current: $H \\propto R$
3. Directly proportional to the time for which current flows: $H \\propto t$

Combining these gives the universal relation:
$$\\mathbf{H = I^2 R t}$$

In terms of potential difference $V$ and current $I$:
$$H = V I t = \\frac{V^2}{R} t$$
[/STATEMENT]

[DERIVATION]
**1. Physical Origin & Mathematical Derivation:**
- **Microscopic Mechanism:** In a metallic conductor, free electrons accelerate under the electric field. During their transit, they repeatedly collide with positively charged lattice ions, transferring their kinetic energy to ion vibrations. This increased vibrational energy manifests macroscopically as thermal energy (heat).
- **Mathematical Proof:**
  - Let a steady current $I$ flow through a resistor $R$ across potential difference $V$ for time $t$.
  - Total charge transported across the potential difference:
    $$Q = I t$$
  - Work done by the electrical source in moving charge $Q$:
    $$W = V Q = V (I t) = V I t$$
  - In a purely resistive circuit, by conservation of energy, the entire electrical work is converted into thermal heat energy ($H = W$):
    $$H = V I t$$
  - Substituting $V = I R$ from Ohm's Law:
    $$H = (I R) I t = \\mathbf{I^2 R t}$$
  - Or substituting $I = \\frac{V}{R}$:
    $$H = \\frac{V^2}{R} t$$

---

**2. Practical Applications of Joule Heating:**
1. **Electric Bulb Filament (Incandescent Lighting):**
   - **Tungsten Filament:** Tungsten has an exceptionally high melting point ($3380^{circ}\\text{C}$) and high resistivity. When high current passes, it reaches incandescent white heat ($\\approx 2500^{circ}\\text{C}$) and radiates visible light without melting.
   - **Inert Gas Filling:** Bulbs are evacuated and filled with chemically inactive gases like **nitrogen ($\\text{N}_2$)** and **argon ($\\text{Ar}$)** to prevent filament oxidation and prolong its operational lifespan.
2. **Electric Heating Appliances (Iron, Toaster, Geyser):**
   - Heating elements are made of **Nichrome** coils encased in mica or ceramic insulation. Nichrome has high resistance and does not oxidise at red-hot temperatures ($800^{circ}\\text{C}$–$1000^{circ}\\text{C}$).
3. **Electric Fuse (Safety Protective Device):**
   - **Composition:** Wire made of an alloy of **tin and lead** ($63\\%\\text{ Sn}, 37\\%\\text{ Pb}$) having a **low melting point** and appropriate resistance.
   - **Working:** Connected in **series with the Live wire**. If current exceeds safe rated threshold (due to overloading or short-circuiting), excessive Joule heat ($H = I^2Rt$) rapidly melts the fuse wire, breaking the circuit and shielding appliances from fire and destruction.
[/DERIVATION]

[RESULT]
| Appliance / Component | Material Used | Key Property | Working Principle |
| :--- | :--- | :--- | :--- |
| **Bulb Filament** | Pure Tungsten ($\\text{W}$) | Extreme melting point ($3380^{circ}\\text{C}$), high resistivity | Incandescence at white heat |
| **Heater Coil** | Nichrome Alloy | High resistivity, non-oxidising at red heat | High Joule dissipation ($I^2Rt$) |
| **Electric Fuse Wire** | Tin-Lead Alloy | Low melting point, appropriate resistance | Thermal breakdown upon overcurrent |
| **Connecting Cables** | Copper / Aluminium | Very low resistivity ($\\sim 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$) | Minimal heat loss in transmission |
[/RESULT]

[TIP]
**Universal Heating Formula Selection Rule:**
- Use **$H = I^2 R t$** ($H \\propto R$) when **current $I$ is constant** (Series circuits).
- Use **$H = \\frac{V^2}{R} t$** ($H \\propto \\frac{1}{R}$) when **potential difference $V$ is constant** (Parallel domestic circuits or fixed mains supply).
[/TIP]`,
  },

  {
    id: 'x-3-not-5',
    classLevel: 'X',
    chapterNum: 3,
    category: 'derivations',
    title: 'Electric Power, Appliance Ratings & Commercial Unit of Energy',
    sourceBadge: 'NCERT Rationalised • Core Derivations',
    pyqTag: 'CBSE 3M/5M • Repeated 9× (2024, 2023, 2022)',
    content: `[STATEMENT]
**Electric Power & Appliance Energy Consumption:**
1. **Electric Power ($P$):** The rate at which electrical energy is consumed or dissipated in an electrical circuit:
   $$P = \\frac{W}{t} = V I = I^2 R = \\frac{V^2}{R}$$
   - **SI Unit:** **Watt ($\\text{W}$)** ($1\\text{ W} = 1\\text{ J/s} = 1\\text{ V} \\times 1\\text{ A}$).
   - **Definition of $1\\text{ Watt}$:** Power consumed by a device that carries $1\\text{ Ampere}$ of current when operated at a potential difference of $1\\text{ Volt}$.
2. **Appliance Rating System ($V_{\\text{rated}}, P_{\\text{rated}}$):**
   Every electrical appliance carries a nameplate rating (e.g., $100\\text{ W}, 220\\text{ V}$). This label reveals two permanent parameters:
   - **Built-in Resistance ($R$):**
     $$R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$$
   - **Maximum Safe Rated Current ($I_{\\text{rated}}$):**
     $$I_{\\text{rated}} = \\frac{P_{\\text{rated}}}{V_{\\text{rated}}}$$
3. **Commercial Unit of Electrical Energy (Kilowatt-Hour / Unit):**
   The Joule is too small for commercial billing. The Board of Trade (B.O.T.) unit is the **Kilowatt-hour ($\\text{kWh}$)**, commonly termed a **unit**:
   $$1\\text{ kWh} = 1\\text{ unit} = 1000\\text{ W} \\times 3600\\text{ s} = \\mathbf{3.6 \\times 10^6\\text{ Joules}} = 3.6\\text{ MJ}$$
[/STATEMENT]

[DERIVATION]
**1. Derivation of Power Relationships:**
- Power is work done per unit time: $P = \\frac{W}{t}$.
- Since electrical work $W = V Q = V I t$:
  $$P = \\frac{V I t}{t} = \\mathbf{V I}$$
- Using Ohm's Law $V = I R$:
  $$P = (I R) I = \\mathbf{I^2 R}$$
- Or substituting $I = \\frac{V}{R}$:
  $$P = V \\left(\\frac{V}{R}\\right) = \\mathbf{\\frac{V^2}{R}}$$

---

**2. Derivation of the Commercial Unit Equivalence:**
$$1\\text{ kWh} = 1\\text{ kilowatt} \\times 1\\text{ hour}$$
$$= 1000\\text{ Watts} \\times 3600\\text{ seconds}$$
$$= 1000\\text{ J/s} \\times 3600\\text{ s} = 3,600,000\\text{ Joules} = \\mathbf{3.6 \\times 10^6\\text{ J}}$$

---

**3. Tariff Billing Formula:**
To calculate the total electricity bill for multiple appliances operating over a given number of days:
$$\\text{Total Units (kWh)} = \\sum_{i=1}^m \\left(\\frac{P_i (\\text{in Watts}) \\times t_i (\\text{hours/day}) \\times \\text{Days}}{1000}\\right)$$
$$\\text{Total Cost (₹)} = \\text{Total Units} \\times \\text{Tariff Rate (₹/unit)}$$
[/DERIVATION]

[RESULT]
| Power Formula | Primary Context of Use | Independent Constant |
| :--- | :--- | :--- |
| **$P = V I$** | Fundamental power definition for any electric load | Applicable in all steady DC circuits |
| **$P = I^2 R$** | Series circuits and transmission line loss analysis | Current $I$ is common to all components |
| **$P = \\frac{V^2}{R}$** | Parallel domestic loads and appliance rating analysis | Potential difference $V$ is fixed mains supply |
| **$1\\text{ kWh}$** | Commercial energy unit (1 Electricity Board Unit) | **$3.6 \\times 10^6\\text{ Joules}$** |
[/RESULT]

[TIP]
**Crucial Appliance Voltage Trap:**
If an appliance rated ($V_1, P_1$) is operated at a reduced supply voltage $V_2$, its resistance $R$ remains constant!
Therefore, its actual power consumed becomes:
$$P_2 = \\frac{V_2^2}{R} = P_1 \\left(\\frac{V_2}{V_1}\\right)^2$$
*(e.g., A $100\\text{ W}, 220\\text{ V}$ bulb operated at $110\\text{ V}$ consumes $100 \\times (110/220)^2 = 100 \\times 1/4 = \\mathbf{25\\text{ W}}$, NOT $50\\text{ W}$!).*
[/TIP]`,
  },

  {
    id: 'x-3-ex-1',
    classLevel: 'X',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Examples 11.1 & 11.2 (Current, Charge & Work Done)',
    sourceBadge: 'NCERT Rationalised • Example 11.1 & 11.2',
    pyqTag: 'CBSE 2M/3M • Direct Board Standard',
    content: `[STATEMENT]
**(Part A — NCERT Example 11.1):**
A current of $0.5\\text{ A}$ is drawn by a filament of an electric bulb for $10\\text{ minutes}$. Find the amount of electric charge that flows through the circuit.

**(Part B — NCERT Example 11.2):**
How much work is done in moving a charge of $2\\text{ C}$ across two points having a potential difference of $12\\text{ V}$?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Part A (Current and Charge Calculation):**
1. **Given Data:**
   - Electric current: $I = 0.5\\text{ A}$
   - Time duration: $t = 10\\text{ minutes} = 10 \\times 60\\text{ s} = 600\\text{ s}$
2. **Formula:**
   $$I = \\frac{Q}{t} \\implies Q = I \\times t$$
3. **Calculation:**
   $$Q = 0.5\\text{ A} \\times 600\\text{ s} = 300\\text{ C}$$
   *(Charge contains $n = \\frac{300}{1.6 \\times 10^{-19}} = 1.875 \\times 10^{21}\\text{ electrons}$).*

---

**Part B (Potential Difference & Work Done):**
1. **Given Data:**
   - Charge moved: $Q = 2\\text{ C}$
   - Potential difference: $V = 12\\text{ V}$
2. **Formula:**
   $$V = \\frac{W}{Q} \\implies W = V \\times Q$$
3. **Calculation:**
   $$W = 12\\text{ V} \\times 2\\text{ C} = 24\\text{ J}$$
[/DERIVATION]

[RESULT]
- **Net Charge Flow (Part A):** $Q = 300\\text{ C}$
- **Work Done (Part B):** $W = 24\\text{ J}$
[/RESULT]

[TIP]
**SI Unit Conversion Check:**
Always convert time to SI units (**seconds**) before applying $Q = It$. Forgetting to convert minutes ($10\\text{ min} \\to 600\\text{ s}$) is the #1 error in this board numerical!
[/TIP]`,
  },

  {
    id: 'x-3-ex-2',
    classLevel: 'X',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Examples 11.5 & 11.6 (Resistivity & Wire Scaling)',
    sourceBadge: 'NCERT Rationalised • Example 11.5 & 11.6',
    pyqTag: 'CBSE 3M • Repeated 6× (2023, 2020, 2018)',
    content: `[STATEMENT]
**(Part A — NCERT Example 11.5):**
Resistance of a metal wire of length $1\\text{ m}$ is $26\\text{ }\\Omega$ at $20^{\\circ}\\text{C}$. If the diameter of the wire is $0.3\\text{ mm}$, what will be the resistivity of the metal at that temperature? Using Table 11.2, predict the material of the wire.

**(Part B — NCERT Example 11.6):**
A $4\\text{ }\\Omega$ resistance wire is doubled on itself. Calculate the new resistance of the wire.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Part A (Resistivity Computation):**
1. **Given Data:**
   - Length of wire: $l = 1\\text{ m}$
   - Resistance: $R = 26\\text{ }\\Omega$
   - Diameter: $d = 0.3\\text{ mm} = 0.3 \\times 10^{-3}\\text{ m} = 3 \\times 10^{-4}\\text{ m}$
   - Radius: $r = \\frac{d}{2} = 1.5 \\times 10^{-4}\\text{ m}$
2. **Cross-Sectional Area ($A$):**
   $$A = \\pi r^2 = \\pi (1.5 \\times 10^{-4})^2 = 3.1416 \\times 2.25 \\times 10^{-8} = 7.069 \\times 10^{-8}\\text{ m}^2$$
3. **Formula & Resistivity ($\\rho$):**
   $$\\rho = \\frac{R A}{l} = \\frac{26 \\times 7.069 \\times 10^{-8}}{1} = 1.838 \\times 10^{-6}\\text{ }\\Omega\\cdot\\text{m} \\approx \\mathbf{1.84 \\times 10^{-6}\\text{ }\\Omega\\cdot\\text{m}}$$
4. **Material Identification:**
   From NCERT Table 11.2, $\\rho \\approx 1.84 \\times 10^{-6}\\text{ }\\Omega\\cdot\\text{m}$ corresponds to **Manganese alloy**.

---

**Part B (Wire Doubled on Itself — Length & Area Scaling):**
1. **Original Wire:**
   - Length $= l$, Area $= A$, Resistance $R_1 = \\rho \\frac{l}{A} = 4\\text{ }\\Omega$.
2. **When Folded / Doubled on Itself:**
   - The length is halved: $l' = \\frac{l}{2}$.
   - The cross-sectional area is doubled: $A' = 2 A$.
3. **New Resistance ($R_2$):**
   $$R_2 = \\rho \\frac{l'}{A'} = \\rho \\frac{l/2}{2 A} = \\frac{1}{4} \\left(\\rho \\frac{l}{A}\\right) = \\frac{1}{4} R_1$$
   $$R_2 = \\frac{1}{4} \\times 4\\text{ }\\Omega = \\mathbf{1\\text{ }\\Omega}$$
[/DERIVATION]

[RESULT]
- **Wire Resistivity (Part A):** $\\rho = 1.84 \\times 10^{-6}\\text{ }\\Omega\\cdot\\text{m}$ (Manganese alloy)
- **New Folded Resistance (Part B):** $R_2 = 1\\text{ }\\Omega$
[/RESULT]

[TIP]
**Folding vs. Stretching Shortcut:**
- **Doubled on itself (folded):** Length becomes $l/2$, area becomes $2A$ $\\implies R' = R/4$.
- **Stretched to double length:** Length becomes $2l$, area becomes $A/2$ $\\implies R' = 4R$.
Read the wording carefully! "Doubled on itself" means folded, NOT stretched!
[/TIP]`,
  },

  {
    id: 'x-3-ex-3',
    classLevel: 'X',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Examples 11.7 & 11.8 (Series & Parallel Circuit Analysis)',
    sourceBadge: 'NCERT Rationalised • Example 11.7 & 11.8',
    pyqTag: 'CBSE 3M/5M • Repeated 7× (2024, 2022, 2019)',
    content: `[STATEMENT]
**(Part A — NCERT Example 11.7):**
An electric lamp of resistance $20\\text{ }\\Omega$ and a conductor of $4\\text{ }\\Omega$ resistance are connected in series to a $6\\text{ V}$ battery. Calculate:
(a) The total resistance of the circuit,
(b) The current through the circuit, and
(c) The potential difference across the electric lamp and the conductor.

**(Part B — NCERT Example 11.8):**
Three resistors $R_1 = 5\\text{ }\\Omega$, $R_2 = 10\\text{ }\\Omega$, and $R_3 = 30\\text{ }\\Omega$ are connected in parallel across a $12\\text{ V}$ battery. Calculate:
(a) The current through each resistor,
(b) The total current in the circuit, and
(c) The total circuit resistance.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Part A (Series Circuit Analysis):**
1. **Total Resistance ($R_s$):**
   $$R_s = R_1 + R_2 = 20\\text{ }\\Omega + 4\\text{ }\\Omega = \\mathbf{24\\text{ }\\Omega}$$
2. **Circuit Current ($I$):**
   $$I = \\frac{V}{R_s} = \\frac{6\\text{ V}}{24\\text{ }\\Omega} = \\mathbf{0.25\\text{ A}}$$
3. **Individual Potential Drops:**
   - Across lamp ($R_1 = 20\\text{ }\\Omega$):
     $$V_1 = I R_1 = 0.25\\text{ A} \\times 20\\text{ }\\Omega = \\mathbf{5\\text{ V}}$$
   - Across conductor ($R_2 = 4\\text{ }\\Omega$):
     $$V_2 = I R_2 = 0.25\\text{ A} \\times 4\\text{ }\\Omega = \\mathbf{1\\text{ V}}$$
   - **Verification:** $V_1 + V_2 = 5\\text{ V} + 1\\text{ V} = 6\\text{ V} = V_{\\text{battery}}$ (Ohm's Law holds).

---

**Part B (Parallel Circuit Analysis):**
1. **Branch Currents:**
   Since each resistor is connected directly across the $12\\text{ V}$ battery:
   $$I_1 = \\frac{V}{R_1} = \\frac{12}{5} = \\mathbf{2.4\\text{ A}}$$
   $$I_2 = \\frac{V}{R_2} = \\frac{12}{10} = \\mathbf{1.2\\text{ A}}$$
   $$I_3 = \\frac{V}{R_3} = \\frac{12}{30} = \\mathbf{0.4\\text{ A}}$$
2. **Total Current in Circuit ($I$):**
   $$I = I_1 + I_2 + I_3 = 2.4 + 1.2 + 0.4 = \\mathbf{4.0\\text{ A}}$$
3. **Total Equivalent Resistance ($R_p$):**
   $$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} = \\frac{1}{5} + \\frac{1}{10} + \\frac{1}{30}$$
   Taking LCM of $5, 10, 30 = 30$:
   $$\\frac{1}{R_p} = \\frac{6 + 3 + 1}{30} = \\frac{10}{30} = \\frac{1}{3} \\implies \\mathbf{R_p = 3\\text{ }\\Omega}$$
   - **Check via Ohm's Law:** $R_p = \\frac{V}{I} = \\frac{12\\text{ V}}{4.0\\text{ A}} = 3\\text{ }\\Omega$.
[/DERIVATION]

[RESULT]
- **Series Circuit:** Total $R = 24\\text{ }\\Omega$, Current $I = 0.25\\text{ A}$, $V_{\\text{lamp}} = 5\\text{ V}$, $V_{\\text{cond}} = 1\\text{ V}$
- **Parallel Circuit:** $I_1 = 2.4\\text{ A}$, $I_2 = 1.2\\text{ A}$, $I_3 = 0.4\\text{ A}$, Total $I = 4.0\\text{ A}$, Total $R_p = 3\\text{ }\\Omega$
[/RESULT]

[TIP]
**Parallel Resistance Quick-Check Rule:**
The equivalent parallel resistance ($R_p = 3\\text{ }\\Omega$) MUST always be strictly less than the smallest individual resistor in the combination ($5\\text{ }\\Omega$). If your answer is $\\ge 5\\text{ }\\Omega$, you made an algebra error!
[/TIP]`,
  },

  {
    id: 'x-3-ex-4',
    classLevel: 'X',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Examples 11.10, 11.11 & 11.13 (Power, Joule Heating & Energy Cost)',
    sourceBadge: 'NCERT Rationalised • Examples 11.10, 11.11, 11.13',
    pyqTag: 'CBSE 3M/5M • Repeated 8× (2024, 2023, 2020)',
    content: `[STATEMENT]
**(Part A — NCERT Example 11.10):**
An electric iron consumes energy at a rate of $840\\text{ W}$ when heating is at the maximum rate and $360\\text{ W}$ when the heating is at the minimum. The voltage is $220\\text{ V}$. What are the current and the resistance in each case?

**(Part B — NCERT Example 11.11):**
$100\\text{ J}$ of heat is produced each second in a $4\\text{ }\\Omega$ variable resistance. Find the potential difference across the resistor.

**(Part C — NCERT Example 11.13):**
An electric refrigerator rated $400\\text{ W}$ operates $8\\text{ hours/day}$. What is the cost of the energy to operate it for $30\\text{ days}$ at ₹$3.00\\text{ per kWh}$?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Part A (Electric Iron Current & Resistance):**
1. **At Maximum Heating Rate ($P = 840\\text{ W}, V = 220\\text{ V}$):**
   - Current:
     $$I_1 = \\frac{P}{V} = \\frac{840}{220} = \\mathbf{3.82\\text{ A}}$$
   - Resistance:
     $$R_1 = \\frac{V}{I_1} = \\frac{220}{3.82} = \\mathbf{57.60\\text{ }\\Omega}$$
2. **At Minimum Heating Rate ($P = 360\\text{ W}, V = 220\\text{ V}$):**
   - Current:
     $$I_2 = \\frac{P}{V} = \\frac{360}{220} = \\mathbf{1.64\\text{ A}}$$
   - Resistance:
     $$R_2 = \\frac{V}{I_2} = \\frac{220}{1.64} = \\mathbf{134.15\\text{ }\\Omega}$$

---

**Part B (Joule Heating & Potential Difference):**
1. **Given:** Heat rate $H/t = P = 100\\text{ J/s} = 100\\text{ W}$, Resistance $R = 4\\text{ }\\Omega$.
2. **Method 1 (via Current):**
   $$H = I^2 R t \\implies P = I^2 R \\implies 100 = I^2 \\times 4 \\implies I^2 = 25 \\implies I = 5\\text{ A}$$
   Potential difference:
   $$V = I R = 5\\text{ A} \\times 4\\text{ }\\Omega = \\mathbf{20\\text{ V}}$$
3. **Method 2 (via Direct Formula):**
   $$P = \\frac{V^2}{R} \\implies V^2 = P \\times R = 100 \\times 4 = 400 \\implies V = \\sqrt{400} = \\mathbf{20\\text{ V}}$$

---

**Part C (Energy Cost Computation):**
1. **Power of Refrigerator:** $P = 400\\text{ W} = 0.4\\text{ kW}$.
2. **Total Operating Time in $30\\text{ days}$:**
   $$t = 8\\text{ hours/day} \\times 30\\text{ days} = 240\\text{ hours}$$
3. **Total Electrical Energy Consumed ($E$):**
   $$E = P \\times t = 0.4\\text{ kW} \\times 240\\text{ h} = \\mathbf{96\\text{ kWh}} \\quad (96\\text{ units})$$
4. **Total Electricity Bill:**
   $$\\text{Cost} = 96\\text{ kWh} \\times ₹3.00/\\text{kWh} = \\mathbf{₹288.00}$$
[/DERIVATION]

[RESULT]
- **Iron Max:** $I = 3.82\\text{ A}, R = 57.60\\text{ }\\Omega$ | **Iron Min:** $I = 1.64\\text{ A}, R = 134.15\\text{ }\\Omega$
- **Potential Difference across Resistor:** $V = 20\\text{ V}$
- **30-Day Operational Cost:** $E = 96\\text{ kWh}$, Total Cost = ₹$288.00$
[/RESULT]

[TIP]
**Direct Shortcut for Energy Cost:**
$$\\text{Energy (kWh)} = \\frac{\\text{Watt} \\times \\text{Hours} \\times \\text{Days}}{1000}$$
Remember: Divide by $1000$ to convert Watts into Kilowatts!
[/TIP]`,
  },

  {
    id: 'x-3-exe-1',
    classLevel: 'X',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Ex. 11.6 (Copper Wire Length & Diameter Scaling)',
    sourceBadge: 'NCERT Rationalised • Exercise 11.6',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2022, 2020)',
    content: `[STATEMENT]
A copper wire has diameter $0.5\\text{ mm}$ and resistivity of $1.6 \\times 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$.
(a) What will be the length of this wire to make its resistance $10\\text{ }\\Omega$?
(b) How much does the resistance change if the diameter is doubled?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Part (a) — Wire Length for $10\\text{ }\\Omega$:**
1. **Given Data:**
   - Diameter: $d = 0.5\\text{ mm} = 5 \\times 10^{-4}\\text{ m}$
   - Radius: $r = \\frac{d}{2} = 2.5 \\times 10^{-4}\\text{ m}$
   - Resistivity: $\\rho = 1.6 \\times 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$
   - Target Resistance: $R = 10\\text{ }\\Omega$
2. **Cross-Sectional Area ($A$):**
   $$A = \\pi r^2 = \\pi (2.5 \\times 10^{-4})^2 = 3.14159 \\times 6.25 \\times 10^{-8} = 1.9635 \\times 10^{-7}\\text{ m}^2$$
3. **Formula & Calculation of Length ($l$):**
   $$R = \\rho \\frac{l}{A} \\implies l = \\frac{R A}{\\rho}$$
   $$l = \\frac{10 \\times 1.9635 \\times 10^{-7}}{1.6 \\times 10^{-8}} = \\frac{1.9635 \\times 10^{-6}}{1.6 \\times 10^{-8}} = 122.72\\text{ m} \\approx \\mathbf{122.7\\text{ m}}$$

---

**Part (b) — Effect of Doubling Wire Diameter:**
1. **Relationship between Area and Diameter:**
   $$A = \\pi \\left(\\frac{d}{2}\\right)^2 = \\frac{\\pi d^2}{4} \\implies A \\propto d^2$$
2. **When Diameter is Doubled ($d' = 2d$):**
   $$A' = \\frac{\\pi (2d)^2}{4} = 4 \\left(\\frac{\\pi d^2}{4}\\right) = 4 A$$
3. **New Resistance ($R'$):**
   Since length $l$ and material $\\rho$ remain constant:
   $$R' = \\rho \\frac{l}{A'} = \\rho \\frac{l}{4 A} = \\frac{1}{4} \\left(\\rho \\frac{l}{A}\\right) = \\frac{R}{4}$$
   $$R' = \\frac{10\\text{ }\\Omega}{4} = \\mathbf{2.5\\text{ }\\Omega}$$
   - The resistance decreases by a factor of 4 (becomes one-fourth of its original value).
[/DERIVATION]

[RESULT]
- **Required Wire Length:** $l = 122.7\\text{ m}$
- **New Resistance when Diameter is Doubled:** $R' = 2.5\\text{ }\\Omega$ (decreases by a factor of 4)
[/RESULT]

[TIP]
**Inverse Square Rule with Wire Diameter:**
Since $R \\propto \\frac{1}{d^2}$:
- If diameter is doubled ($2\\times$) $\\implies$ Resistance becomes $\\frac{1}{2^2} = \\frac{1}{4}\\text{th}$.
- If diameter is halved ($1/2$) $\\implies$ Resistance becomes $2^2 = 4\\times$ greater.
[/TIP]`,
  },

  {
    id: 'x-3-exe-2',
    classLevel: 'X',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Ex. 11.7 (V-I Experimental Data & Slope Calculation)',
    sourceBadge: 'NCERT Rationalised • Exercise 11.7',
    pyqTag: 'CBSE 3M • Repeated 6× (2023, 2021, 2018)',
    content: `[STATEMENT]
The values of current $I$ flowing in a given resistor for the corresponding values of potential difference $V$ across the resistor are given below:
| $I\\text{ (Amperes)}$ | $0.5$ | $1.0$ | $2.0$ | $3.0$ | $4.0$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $V\\text{ (Volts)}$ | $1.6$ | $3.4$ | $6.7$ | $10.2$ | $13.2$ |

Plot a graph between $V$ and $I$ and calculate the resistance of that resistor.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**1. Nature of the Graph:**
- Plotting Potential Difference $V$ along the vertical y-axis and Current $I$ along the horizontal x-axis yields a straight line passing through the origin $(0,0)$.
- This straight-line relationship directly verifies **Ohm's Law** ($V \\propto I$).

**2. Calculating Resistance from Graph Slope:**
The slope of a $V$-$I$ graph equals the electrical resistance $R$:
$$R = \\text{Slope} = \\frac{\\Delta V}{\\Delta I} = \\frac{V_2 - V_1}{I_2 - I_1}$$

Evaluating across selected coordinate intervals:
- **Interval 1:** Between $(1.0\\text{ A}, 3.4\\text{ V})$ and $(0.5\\text{ A}, 1.6\\text{ V})$:
  $$R_1 = \\frac{3.4 - 1.6}{1.0 - 0.5} = \\frac{1.8}{0.5} = 3.6\\text{ }\\Omega$$
- **Interval 2:** Between $(2.0\\text{ A}, 6.7\\text{ V})$ and $(1.0\\text{ A}, 3.4\\text{ V})$:
  $$R_2 = \\frac{6.7 - 3.4}{2.0 - 1.0} = \\frac{3.3}{1.0} = 3.3\\text{ }\\Omega$$
- **Interval 3:** Between $(3.0\\text{ A}, 10.2\\text{ V})$ and $(2.0\\text{ A}, 6.7\\text{ V})$:
  $$R_3 = \\frac{10.2 - 6.7}{3.0 - 2.0} = \\frac{3.5}{1.0} = 3.5\\text{ }\\Omega$$
- **Interval 4:** Between $(4.0\\text{ A}, 13.2\\text{ V})$ and $(3.0\\text{ A}, 10.2\\text{ V})$:
  $$R_4 = \\frac{13.2 - 10.2}{4.0 - 3.0} = \\frac{3.0}{1.0} = 3.0\\text{ }\\Omega$$

**3. Mean Resistance of the Resistor:**
$$R_{\\text{avg}} = \\frac{3.6 + 3.3 + 3.5 + 3.0}{4} = \\frac{13.4}{4} = \\mathbf{3.35\\text{ }\\Omega} \\approx \\mathbf{3.3\\text{ }\\Omega}$$

*(Or by choosing extreme endpoints $(4.0\\text{ A}, 13.2\\text{ V})$ and $(0.5\\text{ A}, 1.6\\text{ V})$: $R = \\frac{13.2 - 1.6}{4.0 - 0.5} = \\frac{11.6}{3.5} = \\mathbf{3.31\\text{ }\\Omega}$).*
[/DERIVATION]

[RESULT]
- **Graph Type:** Linear straight line through the origin confirming Ohmic behavior.
- **Resistance of Resistor:** $R = \\mathbf{3.3\\text{ }\\Omega}$ (or $3.35\\text{ }\\Omega$)
[/RESULT]

[TIP]
**Why Does the Graph Pass Through the Origin?**
When zero potential difference is applied across a conductor ($V = 0$), no electric field exists, so net drift velocity is zero and current is zero ($I = 0$). Hence, any valid Ohmic $V$-$I$ curve must pass through $(0,0)$.
[/TIP]`,
  },

  {
    id: 'x-3-exe-3',
    classLevel: 'X',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Ex. 11.11 (Target Resistance Combinations)',
    sourceBadge: 'NCERT Rationalised • Exercise 11.11',
    pyqTag: 'CBSE 3M • Repeated 8× (2024, 2023, 2019)',
    content: `[STATEMENT]
Show how you would connect three resistors, each of resistance $6\\text{ }\\Omega$, so that the combination has a resistance of:
(i) $9\\text{ }\\Omega$,
(ii) $4\\text{ }\\Omega$.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Circuit Design:**

We have three identical resistors: $R_1 = R_2 = R_3 = 6\\text{ }\\Omega$.

---

**Case (i): To Obtain an Equivalent Resistance of $9\\text{ }\\Omega$:**
1. **Analysis:**
   - All three in series gives $6 + 6 + 6 = 18\\text{ }\\Omega$ (too high).
   - All three in parallel gives $6 / 3 = 2\\text{ }\\Omega$ (too low).
   - Target is between $6\\text{ }\\Omega$ and $18\\text{ }\\Omega$, so connect two in parallel and place them in series with the third.
2. **Circuit Combination:**
   - Connect $R_1$ and $R_2$ in **parallel**:
     $$R_p = \\frac{R_1 \\times R_2}{R_1 + R_2} = \\frac{6 \\times 6}{6 + 6} = \\frac{36}{12} = 3\\text{ }\\Omega$$
   - Now connect $R_3$ in **series** with this parallel pair:
     $$R_{\\text{eq}} = R_p + R_3 = 3\\text{ }\\Omega + 6\\text{ }\\Omega = \\mathbf{9\\text{ }\\Omega}$$

---

**Case (ii): To Obtain an Equivalent Resistance of $4\\text{ }\\Omega$:**
1. **Analysis:**
   - Target is less than $6\\text{ }\\Omega$ but greater than $2\\text{ }\\Omega$.
   - Connect two in series and place them in parallel with the third.
2. **Circuit Combination:**
   - Connect $R_1$ and $R_2$ in **series**:
     $$R_s = R_1 + R_2 = 6\\text{ }\\Omega + 6\\text{ }\\Omega = 12\\text{ }\\Omega$$
   - Now connect $R_3$ in **parallel** with this series combination:
     $$R_{\\text{eq}} = \\frac{R_s \\times R_3}{R_s + R_3} = \\frac{12 \\times 6}{12 + 6} = \\frac{72}{18} = \\mathbf{4\\text{ }\\Omega}$$
[/DERIVATION]

[RESULT]
- **To get $9\\text{ }\\Omega$:** Connect two $6\\text{ }\\Omega$ resistors in parallel, in series with the third: $(6 \\parallel 6) + 6 = 3 + 6 = 9\\text{ }\\Omega$.
- **To get $4\\text{ }\\Omega$:** Connect two $6\\text{ }\\Omega$ resistors in series, in parallel with the third: $(6 + 6) \\parallel 6 = 12 \\parallel 6 = 4\\text{ }\\Omega$.
[/RESULT]

[TIP]
**Systematic Trial Strategy for 3 Identical Resistors ($R$):**
- All 3 in series: $3R = 18\\text{ }\\Omega$
- 2 in parallel + 1 in series: $\\frac{R}{2} + R = 1.5R = 9\\text{ }\\Omega$
- 2 in series in parallel with 1: $\\frac{2R \\times R}{2R + R} = \\frac{2}{3}R = 4\\text{ }\\Omega$
- All 3 in parallel: $\\frac{R}{3} = 2\\text{ }\\Omega$
These are the only 4 unique resistances possible with three identical resistors!
[/TIP]`,
  },

  {
    id: 'x-3-exe-4',
    classLevel: 'X',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Ex. 11.12 (Maximum Parallel Lamps on a Fuse Line)',
    sourceBadge: 'NCERT Rationalised • Exercise 11.12',
    pyqTag: 'CBSE 3M • Repeated 6× (2024, 2021, 2019)',
    content: `[STATEMENT]
Several electric bulbs designed to be used on a $220\\text{ V}$ electric supply line, are rated $10\\text{ W}$. How many lamps can be connected in parallel with each other across the two wires of $220\\text{ V}$ line if the maximum allowable current is $5\\text{ A}$?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Method 1 (via Current Allocation):**
1. **Given Data:**
   - Supply voltage: $V = 220\\text{ V}$
   - Power of each lamp: $P = 10\\text{ W}$
   - Maximum allowable line current: $I_{\\text{max}} = 5\\text{ A}$
2. **Current Drawn by Each Lamp ($I_1$):**
   $$P = V I_1 \\implies I_1 = \\frac{P}{V} = \\frac{10\\text{ W}}{220\\text{ V}} = \\frac{1}{22}\\text{ A}$$
3. **Number of Lamps ($n$) in Parallel:**
   Since the lamps are in parallel, each lamp draws $I_1$ and the total line current is $n \\times I_1$:
   $$I_{\\text{total}} = n \\times I_1 \\le I_{\\text{max}}$$
   $$n \\times \\frac{1}{22} \\le 5 \\implies n \\le 5 \\times 22 = \\mathbf{110\\text{ lamps}}$$

---

**Method 2 (via Total Safe Circuit Power):**
1. **Maximum Safe Power Permitted by the $5\\text{ A}$ Fuse:**
   $$P_{\\text{max}} = V \\times I_{\\text{max}} = 220\\text{ V} \\times 5\\text{ A} = 1100\\text{ W}$$
2. **Maximum Number of $10\\text{ W}$ Lamps:**
   $$n = \\frac{P_{\\text{max}}}{P_{\\text{each}}} = \\frac{1100\\text{ W}}{10\\text{ W}} = \\mathbf{110\\text{ lamps}}$$

---

**Method 3 (via Equivalent Resistance):**
1. **Resistance of One Lamp ($R$):**
   $$R = \\frac{V^2}{P} = \\frac{220^2}{10} = \\frac{48400}{10} = 4840\\text{ }\\Omega$$
2. **Minimum Permissible Circuit Resistance ($R_{\\text{min}}$):**
   $$R_{\\text{min}} = \\frac{V}{I_{\\text{max}}} = \\frac{220}{5} = 44\\text{ }\\Omega$$
3. **Number of Lamps in Parallel:**
   $$R_p = \\frac{R}{n} \\implies 44 = \\frac{4840}{n} \\implies n = \\frac{4840}{44} = \\mathbf{110\\text{ lamps}}$$
[/DERIVATION]

[RESULT]
A maximum of **$110$ electric lamps** of $10\\text{ W}$ can be safely connected in parallel without exceeding the $5\\text{ A}$ limit.
[/RESULT]

[TIP]
**Why Method 2 is the Fastest in Exam Conditions:**
$$n = \\frac{V \\times I_{\\text{max}}}{P} = \\frac{220 \\times 5}{10} = 110$$
Computable in under 10 seconds without squaring large numbers!
[/TIP]`,
  },

  {
    id: 'x-3-exe-5',
    classLevel: 'X',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Ex. 11.14 (Power Comparison in 2 Ω Resistor)',
    sourceBadge: 'NCERT Rationalised • Exercise 11.14',
    pyqTag: 'CBSE 3M • Repeated 7× (2023, 2020, 2018)',
    content: `[STATEMENT]
Compare the power used in the $2\\text{ }\\Omega$ resistor in each of the following circuits:
(i) A $6\\text{ V}$ battery in series with $1\\text{ }\\Omega$ and $2\\text{ }\\Omega$ resistors, and
(ii) A $4\\text{ V}$ battery in parallel with $12\\text{ }\\Omega$ and $2\\text{ }\\Omega$ resistors.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Circuit (i) — Series Circuit:**
1. **Given:** Battery voltage $V = 6\\text{ V}$, resistors $R_1 = 1\\text{ }\\Omega$ and $R_2 = 2\\text{ }\\Omega$ connected in series.
2. **Total Resistance of Series Circuit:**
   $$R_s = R_1 + R_2 = 1\\text{ }\\Omega + 2\\text{ }\\Omega = 3\\text{ }\\Omega$$
3. **Circuit Current ($I$):**
   $$I = \\frac{V}{R_s} = \\frac{6\\text{ V}}{3\\text{ }\\Omega} = 2\\text{ A}$$
4. **Power Used in the $2\\text{ }\\Omega$ Resistor ($P_1$):**
   Since current is common in series:
   $$P_1 = I^2 R_2 = (2\\text{ A})^2 \\times 2\\text{ }\\Omega = 4 \\times 2 = \\mathbf{8\\text{ W}}$$

---

**Circuit (ii) — Parallel Circuit:**
1. **Given:** Battery voltage $V = 4\\text{ V}$, resistors $12\\text{ }\\Omega$ and $2\\text{ }\\Omega$ connected in parallel.
2. **Potential Difference Across $2\\text{ }\\Omega$ Resistor:**
   In a parallel circuit, the voltage across each parallel branch equals the battery voltage:
   $$V_2 = 4\\text{ V}$$
3. **Power Used in the $2\\text{ }\\Omega$ Resistor ($P_2$):**
   Using $P = \\frac{V^2}{R}$:
   $$P_2 = \\frac{V_2^2}{R} = \\frac{4^2}{2} = \\frac{16}{2} = \\mathbf{8\\text{ W}}$$

---

**Comparison of Power:**
$$\\frac{P_1}{P_2} = \\frac{8\\text{ W}}{8\\text{ W}} = 1$$
The power consumed by the $2\\text{ }\\Omega$ resistor in both circuits is **identically equal to $8\\text{ Watts}$**!
[/DERIVATION]

[RESULT]
- **Power in Circuit (i):** $P_1 = 8\\text{ W}$
- **Power in Circuit (ii):** $P_2 = 8\\text{ W}$
- **Ratio:** $P_1 : P_2 = 1 : 1$ (Equal power dissipation)
[/RESULT]

[TIP]
**Conceptual Insight:**
Even though Circuit (i) has a higher battery voltage ($6\\text{ V}$ vs. $4\\text{ V}$), the series voltage divides ($V_{2\\Omega} = 4\\text{ V}$), giving exactly the same $4\\text{ V}$ drop across the $2\\text{ }\\Omega$ resistor as the parallel circuit!
[/TIP]`,
  },

  {
    id: 'x-3-exe-6',
    classLevel: 'X',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Ex. 11.15 & 11.16 (Parallel Rated Lamps & Appliance Energy Comparison)',
    sourceBadge: 'NCERT Rationalised • Exercises 11.15, 11.16',
    pyqTag: 'CBSE 3M/5M • Repeated 7× (2024, 2022, 2019)',
    content: `[STATEMENT]
**(Part A — NCERT Exercise 11.15):**
Two electric lamps, one rated $100\\text{ W}$ at $220\\text{ V}$, and the other $60\\text{ W}$ at $220\\text{ V}$, are connected in parallel to electric mains supply. What current is drawn from the line if the supply voltage is $220\\text{ V}$?

**(Part B — NCERT Exercise 11.16):**
Which uses more energy, a $250\\text{ W}$ TV set in $1\\text{ hr}$, or a $1200\\text{ W}$ toaster in $10\\text{ minutes}$?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution:**

**Part A (Parallel Lamps Current):**
1. **Lamp 1 ($P_1 = 100\\text{ W}, V = 220\\text{ V}$):**
   $$I_1 = \\frac{P_1}{V} = \\frac{100}{220} = \\frac{5}{11}\\text{ A} \\approx 0.455\\text{ A}$$
2. **Lamp 2 ($P_2 = 60\\text{ W}, V = 220\\text{ V}$):**
   $$I_2 = \\frac{P_2}{V} = \\frac{60}{220} = \\frac{3}{11}\\text{ A} \\approx 0.273\\text{ A}$$
3. **Total Current Drawn from Mains ($I$):**
   $$I = I_1 + I_2 = \\frac{5}{11} + \\frac{3}{11} = \\frac{8}{11}\\text{ A} = \\mathbf{0.727\\text{ A}} \\approx \\mathbf{0.73\\text{ A}}$$
   - **Alternative via Total Power:**
     $$P_{\\text{total}} = 100 + 60 = 160\\text{ W} \\implies I = \\frac{160}{220} = \\frac{8}{11}\\text{ A} = 0.727\\text{ A}$$

---

**Part B (Energy Comparison):**
1. **Energy Consumed by the TV Set ($E_{\\text{TV}}$):**
   - Power $P_1 = 250\\text{ W} = 0.25\\text{ kW}$
   - Time $t_1 = 1\\text{ h} = 3600\\text{ s}$
   - In Kilowatt-hours:
     $$E_{\\text{TV}} = 0.25\\text{ kW} \\times 1\\text{ h} = \\mathbf{0.25\\text{ kWh}}$$
   - In Joules:
     $$E_{\\text{TV}} = 250\\text{ W} \\times 3600\\text{ s} = \\mathbf{9.0 \\times 10^5\\text{ J}}$$
2. **Energy Consumed by the Toaster ($E_{\\text{toaster}}$):**
   - Power $P_2 = 1200\\text{ W} = 1.2\\text{ kW}$
   - Time $t_2 = 10\\text{ minutes} = \\frac{10}{60}\\text{ h} = \\frac{1}{6}\\text{ h} = 600\\text{ s}$
   - In Kilowatt-hours:
     $$E_{\\text{toaster}} = 1.2\\text{ kW} \\times \\frac{1}{6}\\text{ h} = \\mathbf{0.20\\text{ kWh}}$$
   - In Joules:
     $$E_{\\text{toaster}} = 1200\\text{ W} \\times 600\\text{ s} = \\mathbf{7.2 \\times 10^5\\text{ J}}$$
3. **Conclusion:**
   $$0.25\\text{ kWh} > 0.20\\text{ kWh} \\quad (9.0 \\times 10^5\\text{ J} > 7.2 \\times 10^5\\text{ J})$$
   Therefore, the **$250\\text{ W}$ TV set uses more electrical energy** than the $1200\\text{ W}$ toaster!
[/DERIVATION]

[RESULT]
- **Current Drawn from Line (Part A):** $I = \\frac{8}{11}\\text{ A} \\approx 0.73\\text{ A}$
- **Energy Comparison (Part B):** TV ($0.25\\text{ kWh}$) uses MORE energy than toaster ($0.20\\text{ kWh}$).
[/RESULT]

[TIP]
**Power vs. Energy Trap:**
High power does NOT automatically mean high energy consumption! Energy is the product of power **and time** ($E = P \\times t$). A lower-power appliance running for a long duration can easily consume more energy than a high-power device used briefly!
[/TIP]`,
  },

  {
    id: 'x-3-cbq-1',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 1 (Wire Stretching with Volume Conservation — JEE/NEET Core)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A uniform metallic wire of resistance $R = 10\\text{ }\\Omega$ is stretched uniformly such that:
(a) Its length becomes three times its original length ($l' = 3l$), and
(b) Its length is increased by $10\\%$.
Assuming the volume of the wire remains constant during stretching, calculate the new resistance in each case and explain why the resistivity $\\rho$ remains unchanged.
[/STATEMENT]

[DERIVATION]
**1. Mathematical Derivation of the Volume Conservation Law ($R' = n^2 R$):**
- Let original length be $l$, cross-sectional area be $A$, and volume $V = A l$.
- Since volume is conserved during plastic deformation:
  $$V' = A' l' = A l \\implies A' = A \\left(\\frac{l}{l'}\\right)$$
- If the length is scaled by factor $n$ ($l' = n l$):
  $$A' = \\frac{A}{n}$$
- The initial and stretched resistances are:
  $$R = \\rho \\frac{l}{A}, \\quad R' = \\rho \\frac{l'}{A'} = \\rho \\frac{n l}{A/n} = n^2 \\left(\\rho \\frac{l}{A}\\right)$$
  $$\\mathbf{R' = n^2 R}$$

---

**2. Calculations:**
- **Case (a) — Length Tripled ($n = 3$):**
  $$R' = 3^2 \\times R = 9 \\times 10\\text{ }\\Omega = \\mathbf{90\\text{ }\\Omega}$$
  *(Resistance increases by a factor of 9, or an $800\\%$ increase).*
- **Case (b) — Length Increased by $10\\%$ ($l' = 1.10 l \\implies n = 1.10$):**
  $$R' = (1.10)^2 \\times R = 1.21 \\times 10\\text{ }\\Omega = \\mathbf{12.1\\text{ }\\Omega}$$
  *(Percentage increase in resistance $= \\frac{12.1 - 10}{10} \\times 100 = \\mathbf{21\\%}$).*

---

**3. Why Resistivity Remains Constant:**
- Resistivity $\\rho$ is an **intrinsic material property** dependent only on the atomic composition, electron density ($n_e$), and temperature of the conductor.
- Stretching merely alters the **geometric macroscopic dimensions** (length and cross-sectional area) without modifying the crystal lattice or material composition. Therefore, $\\rho$ remains strictly constant.
[/DERIVATION]

[RESULT]
- **(a) Tripled Length ($l' = 3l$):** $R' = 90\\text{ }\\Omega$ ($9\\times$ original)
- **(b) $10\\%$ Stretch ($l' = 1.1l$):** $R' = 12.1\\text{ }\\Omega$ ($21\\%$ increase)
- **Resistivity $\\rho$:** Unchanged (invariant intrinsic property)
[/RESULT]

[TIP]
**Percentage Change Approximation Rule (JEE/NEET Foundation):**
For small fractional elongation $x\\%$ (where $x \\le 5\\%$):
$$\\frac{\\Delta R}{R} \\approx 2 x\\%$$
However, for larger changes like $10\\%$, use the exact quadratic formula: $(1 + 0.10)^2 - 1 = 1.21 - 1 = 21\\%$, NOT $20\\%$!
[/TIP]`,
  },

  {
    id: 'x-3-cbq-2',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 2 (Wire Cut into n Equal Parts vs. Folded Back — Foundation Classic)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A uniform cylindrical wire of total resistance $R = 50\\text{ }\\Omega$ is:
(a) Cut into $n = 5$ equal pieces and all $5$ pieces are then connected in parallel. Calculate the equivalent resistance of this parallel combination.
(b) Folded back on itself once along its entire length. Calculate its new resistance.
Derive the general shortcuts for both operations.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Derivation & Analysis:**

**Part (a) — Wire Cut into $n$ Equal Parts Connected in Parallel:**
1. **Resistance of One Piece ($r$):**
   - Since $R \\propto l$, cutting a wire of length $l$ into $n$ equal segments produces pieces of length $l/n$:
     $$r = \\frac{R}{n} = \\frac{50}{5} = 10\\text{ }\\Omega$$
2. **Connecting $n$ Equal Resistors in Parallel ($R_p$):**
   $$\\frac{1}{R_p} = \\underbrace{\\frac{1}{r} + \\frac{1}{r} + \\dots + \\frac{1}{r}}_{n\\text{ terms}} = \\frac{n}{r}$$
   $$R_p = \\frac{r}{n} = \\frac{R/n}{n} = \\mathbf{\\frac{R}{n^2}}$$
3. **Calculation for $n = 5$:**
   $$R_p = \\frac{50}{5^2} = \\frac{50}{25} = \\mathbf{2\\text{ }\\Omega}$$

---

**Part (b) — Wire Folded Back on Itself Once:**
1. **Geometric Changes:**
   - Folding a wire of length $l$ and area $A$ in half means:
     - New length: $l' = \\frac{l}{2}$
     - New cross-sectional area: $A' = 2 A$ (two strands side-by-side)
2. **New Resistance ($R_{\\text{folded}}$):**
   $$R_{\\text{folded}} = \\rho \\frac{l'}{A'} = \\rho \\frac{l/2}{2 A} = \\frac{1}{4} \\left(\\rho \\frac{l}{A}\\right) = \\mathbf{\\frac{R}{4}}$$
3. **Calculation for $R = 50\\text{ }\\Omega$:**
   $$R_{\\text{folded}} = \\frac{50\\text{ }\\Omega}{4} = \\mathbf{12.5\\text{ }\\Omega}$$
   - *(Note that folding back is physically identical to cutting into $2$ equal pieces and connecting them in parallel: $R / 2^2 = R / 4 = 12.5\\text{ }\\Omega$).*
[/DERIVATION]

[RESULT]
- **(a) Cut into 5 parts in parallel:** $R_{\\text{eq}} = \\frac{R}{n^2} = \\frac{50}{25} = \\mathbf{2\\text{ }\\Omega}$
- **(b) Folded back on itself:** $R_{\\text{eq}} = \\frac{R}{4} = \\mathbf{12.5\\text{ }\\Omega}$
[/RESULT]

[TIP]
**Master Exam Shortcuts:**
- Wire cut into $n$ parts and connected in parallel: $R_p = \\frac{R}{n^2}$
- Wire folded $m$ times (doubling area each time): $R' = \\frac{R}{4^m}$
[/TIP]`,
  },

  {
    id: 'x-3-cbq-3',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 3 (V-I vs. I-V Graph Axis-Swap & Temperature Trap — JEE/NEET Staple)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Two straight lines $A$ and $B$ pass through the origin on a graph where Current $I$ is plotted on the vertical y-axis and Potential Difference $V$ is plotted on the horizontal x-axis. Line $A$ makes an angle of $60^{\\circ}$ with the x-axis, while Line $B$ makes an angle of $30^{\\circ}$ with the x-axis.
(a) Identify which line represents the series combination and which represents the parallel combination of two given resistors.
(b) If lines $A$ and $B$ represent the same metallic wire at temperatures $T_1$ and $T_2$, determine whether $T_1 > T_2$ or $T_2 > T_1$.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Graphical & Mathematical Analysis:**

**1. Fundamental Slope Identification on $I$-$V$ Axes:**
- By Ohm's Law:
  $$V = I R \\implies I = \\left(\\frac{1}{R}\\right) V$$
- On an **$I$ (vertical) vs. $V$ (horizontal)** plot:
  $$\\text{Slope} = \\frac{\\Delta I}{\\Delta V} = \\mathbf{\\frac{1}{R}}$$
- Therefore:
  $$\\text{Slope} \\propto \\frac{1}{R} \\implies \\text{Steeper Line} \\iff \\text{Smaller Resistance!}$$

**2. Slopes of Lines $A$ and $B$:**
- Line $A$ (angle $\\theta_A = 60^{\\circ}$ with x-axis):
  $$\\text{Slope}_A = \\tan 60^{\\circ} = \\sqrt{3} \\approx 1.732 \\implies R_A = \\frac{1}{\\sqrt{3}}\\text{ }\\Omega$$
- Line $B$ (angle $\\theta_B = 30^{\\circ}$ with x-axis):
  $$\\text{Slope}_B = \\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}} \\approx 0.577 \\implies R_B = \\sqrt{3}\\text{ }\\Omega$$
- Comparison: $\\text{Slope}_A > \\text{Slope}_B \\implies R_A < R_B$.

---

**3. Answering Part (a) — Series vs. Parallel Combination:**
- For any two resistors: $R_{\\text{parallel}} < R_{\\text{series}}$.
- Since Line $A$ has smaller resistance ($R_A < R_B$):
  - **Line $A$ represents the PARALLEL combination.**
  - **Line $B$ represents the SERIES combination.**

---

**4. Answering Part (b) — Temperature Dependency:**
- For metallic conductors, electrical resistance increases linearly with temperature due to increased amplitude of ion vibrations impeding electron drift ($R \\propto T$).
- Therefore, higher temperature corresponds to higher resistance:
  $$T \\propto R$$
- Since $R_B > R_A$, the temperature corresponding to Line $B$ must be higher than Line $A$:
  $$\\mathbf{T_B > T_A}$$
[/DERIVATION]

[RESULT]
- **(a) Circuit Combinations:** Line $A$ ($60^{\\circ}$, steeper) = **Parallel** | Line $B$ ($30^{\\circ}$, gentler) = **Series**
- **(b) Temperatures:** Line $B$ represents higher temperature ($T_B > T_A$) because higher temperature increases resistance, flattening the $I$-$V$ slope.
[/RESULT]

[TIP]
**Universal Inoculation Against the Axis Trap:**
- **$V$-$I$ Graph ($V$ on y-axis, $I$ on x-axis):** $\\text{Slope} = R$. Steeper line = Larger $R$ = Series = Higher $T$.
- **$I$-$V$ Graph ($I$ on y-axis, $V$ on x-axis):** $\\text{Slope} = 1/R$. Steeper line = **Smaller $R$** = **Parallel** = **Lower $T$**!
[/TIP]`,
  },

  {
    id: 'x-3-cbq-4',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 4 (Bulb Brightness & Fusing Paradox — Series vs. Parallel)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Two incandescent electric lamps $B_1$ and $B_2$ are rated ($100\\text{ W}, 220\\text{ V}$) and ($40\\text{ W}, 220\\text{ V}$) respectively.
(a) Which bulb glows brighter when they are connected in parallel across a $220\\text{ V}$ line?
(b) Which bulb glows brighter when they are connected in series across a $220\\text{ V}$ line?
(c) If the series combination is connected across an excessive supply of $440\\text{ V}$, prove mathematically which bulb will fuse (burn out) first!
[/STATEMENT]

[DERIVATION]
**Step-by-Step Physics & Mathematical Proof:**

**1. Cold/Operating Filament Resistances of Both Bulbs:**
- For Bulb $B_1$ ($100\\text{ W}, 220\\text{ V}$):
  $$R_1 = \\frac{V_{\\text{rated}}^2}{P_1} = \\frac{220^2}{100} = \\frac{48400}{100} = \\mathbf{484\\text{ }\\Omega}$$
  - Rated maximum safe current: $I_{1,\\text{rated}} = \\frac{100}{220} = \\mathbf{0.455\\text{ A}}$
- For Bulb $B_2$ ($40\\text{ W}, 220\\text{ V}$):
  $$R_2 = \\frac{V_{\\text{rated}}^2}{P_2} = \\frac{220^2}{40} = \\frac{48400}{40} = \\mathbf{1210\\text{ }\\Omega}$$
  - Rated maximum safe current: $I_{2,\\text{rated}} = \\frac{40}{220} = \\mathbf{0.182\\text{ A}}$

---

**2. Part (a) — In Parallel across $220\\text{ V}$:**
- Both bulbs receive full rated voltage $V = 220\\text{ V}$.
- Power consumed: $P = \\frac{V^2}{R}$.
  $$P_1 = \\frac{220^2}{484} = 100\\text{ W}, \\quad P_2 = \\frac{220^2}{1210} = 40\\text{ W}$$
- Brightness depends directly on electrical power dissipated.
- Since $P_1 > P_2$, the **$100\\text{ W}$ bulb ($B_1$) glows brighter**.

---

**3. Part (b) — In Series across $220\\text{ V}$ (The Brightness Inversion):**
- In series, both bulbs share the same current $I$:
  $$R_{\\text{total}} = R_1 + R_2 = 484 + 1210 = 1694\\text{ }\\Omega$$
  $$I = \\frac{220\\text{ V}}{1694\\text{ }\\Omega} = 0.1299\\text{ A} \\approx 0.13\\text{ A}$$
- Power dissipated: $P = I^2 R$.
  $$P_1' = I^2 R_1 = (0.1299)^2 \\times 484 = 0.01687 \\times 484 = \\mathbf{8.17\\text{ W}}$$
  $$P_2' = I^2 R_2 = (0.1299)^2 \\times 1210 = 0.01687 \\times 1210 = \\mathbf{20.41\\text{ W}}$$
- Since $P_2' > P_1'$ ($20.41\\text{ W} > 8.17\\text{ W}$), the **$40\\text{ W}$ bulb ($B_2$) glows significantly brighter**!

---

**4. Part (c) — Connected in Series across $440\\text{ V}$ (The Fusing Paradox):**
- Current through the series combination:
  $$I_{\\text{series}} = \\frac{440\\text{ V}}{R_1 + R_2} = \\frac{440}{1694} = \\mathbf{0.2597\\text{ A}}$$
- Compare this with each bulb's maximum rated current:
  - For $B_1$ ($100\\text{ W}$): $I_{\\text{safe}} = 0.455\\text{ A} > 0.2597\\text{ A}$ (Safe; carries only $57\\%$ of limit).
  - For $B_2$ ($40\\text{ W}$): $I_{\\text{safe}} = 0.182\\text{ A} < 0.2597\\text{ A}$ (**EXCEEDED by $43\\%$!**).
- Actual voltage drops:
  - $V_1 = I_{\\text{series}} R_1 = 0.2597 \\times 484 = \\mathbf{125.7\\text{ V}} < 220\\text{ V}$ (Safe).
  - $V_2 = I_{\\text{series}} R_2 = 0.2597 \\times 1210 = \\mathbf{314.3\\text{ V}} > 220\\text{ V}$ (**Severely over-voltage!**).
- Therefore, the **$40\\text{ W}$ bulb fuses and burns out first**! Once its filament breaks, the series circuit opens, protecting the $100\\text{ W}$ bulb from damage.
[/DERIVATION]

[RESULT]
- **(a) In Parallel:** $100\\text{ W}$ glows brighter ($P \\propto 1/R$).
- **(b) In Series:** $40\\text{ W}$ glows brighter ($P \\propto R$, since $R_{40} = 1210\\text{ }\\Omega > R_{100} = 484\\text{ }\\Omega$).
- **(c) In Series across $440\\text{ V}$:** The **$40\\text{ W}$ bulb fuses first** ($V_{40} = 314.3\\text{ V} > 220\\text{ V}$).
[/RESULT]

[TIP]
**Mnemonic for Bulb Brightness:**
- **Parallel:** Lower resistance lamp glows brighter (Higher Rated Wattage).
- **Series:** Higher resistance lamp glows brighter (Lower Rated Wattage).
[/TIP]`,
  },

  {
    id: 'x-3-cbq-5',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 5 (Mixed Series-Parallel Network & Meter Readings — CBSE Board Favourite)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A $12\\text{ V}$ battery of negligible internal resistance is connected to a circuit containing a $4\\text{ }\\Omega$ resistor in series with a parallel network of two resistors, $6\\text{ }\\Omega$ and $3\\text{ }\\Omega$.
An ammeter $A$ is placed in the main trunk line, and a voltmeter $V$ is connected across the $4\\text{ }\\Omega$ resistor.
Calculate:
(a) The total equivalent resistance of the entire network,
(b) The reading of the ammeter $A$,
(c) The reading of the voltmeter $V$, and
(d) The exact branch currents flowing through the $6\\text{ }\\Omega$ and $3\\text{ }\\Omega$ resistors.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Circuit Reduction & Analysis:**

**1. Equivalent Resistance of the Parallel Block ($R_p$):**
- The $6\\text{ }\\Omega$ and $3\\text{ }\\Omega$ resistors are connected in parallel:
  $$\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1 + 2}{6} = \\frac{3}{6} = \\frac{1}{2} \\implies \\mathbf{R_p = 2\\text{ }\\Omega}$$

**2. Total Circuit Resistance ($R_{\\text{eq}}$):**
- The parallel block is in series with the $4\\text{ }\\Omega$ resistor:
  $$R_{\\text{eq}} = R_1 + R_p = 4\\text{ }\\Omega + 2\\text{ }\\Omega = \\mathbf{6\\text{ }\\Omega}$$

**3. Main Ammeter Reading ($I$):**
- Total current leaving the $12\\text{ V}$ battery:
  $$I = \\frac{V_{\\text{battery}}}{R_{\\text{eq}}} = \\frac{12\\text{ V}}{6\\text{ }\\Omega} = \\mathbf{2.0\\text{ A}}$$
  *(Ammeter $A$ reads $2.0\\text{ A}$).*

**4. Voltmeter Reading across $4\\text{ }\\Omega$ Resistor ($V_1$):**
- The entire main current $I = 2.0\\text{ A}$ passes through the $4\\text{ }\\Omega$ resistor:
  $$V_1 = I \\times R_1 = 2.0\\text{ A} \\times 4\\text{ }\\Omega = \\mathbf{8.0\\text{ V}}$$
  *(Voltmeter $V$ reads $8.0\\text{ V}$).*

**5. Branch Currents through $6\\text{ }\\Omega$ and $3\\text{ }\\Omega$ Resistors:**
- Potential difference across the parallel block:
  $$V_p = V_{\\text{battery}} - V_1 = 12\\text{ V} - 8\\text{ V} = \\mathbf{4.0\\text{ V}}$$
  *(Alternatively: $V_p = I \\times R_p = 2.0\\text{ A} \\times 2\\text{ }\\Omega = 4.0\\text{ V}$).*
- Branch current through $6\\text{ }\\Omega$ resistor:
  $$I_6 = \\frac{V_p}{R_6} = \\frac{4.0\\text{ V}}{6\\text{ }\\Omega} = \\frac{2}{3}\\text{ A} = \\mathbf{0.67\\text{ A}}$$
- Branch current through $3\\text{ }\\Omega$ resistor:
  $$I_3 = \\frac{V_p}{R_3} = \\frac{4.0\\text{ V}}{3\\text{ }\\Omega} = \\frac{4}{3}\\text{ A} = \\mathbf{1.33\\text{ A}}$$
- **Current Division Check:**
  $$I_6 + I_3 = \\frac{2}{3} + \\frac{4}{3} = \\frac{6}{3} = 2.0\\text{ A} = I_{\\text{main}}$$
  Notice that the $3\\text{ }\\Omega$ resistor carries exactly twice the current of the $6\\text{ }\\Omega$ resistor ($I \\propto 1/R$).
[/DERIVATION]

[RESULT]
- **(a) Total Resistance:** $R_{\\text{eq}} = 6\\text{ }\\Omega$
- **(b) Ammeter Reading:** $I = 2.0\\text{ A}$
- **(c) Voltmeter Reading:** $V = 8.0\\text{ V}$
- **(d) Branch Currents:** $I_6 = 0.67\\text{ A}$ ($2/3\\text{ A}$), $I_3 = 1.33\\text{ A}$ ($4/3\\text{ A}$)
[/RESULT]

[TIP]
**Current Divider Rule Shortcut:**
For two parallel resistors $R_A$ and $R_B$ with total current $I$:
$$I_A = I \\left(\\frac{R_B}{R_A + R_B}\\right), \\quad I_B = I \\left(\\frac{R_A}{R_A + R_B}\\right)$$
$$I_6 = 2 \\left(\\frac{3}{6 + 3}\\right) = \\frac{6}{9} = \\frac{2}{3}\\text{ A}$$
[/TIP]`,
  },

  {
    id: 'x-3-cbq-6',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 6 (Heating Coils Time-to-Boil Theorem — JEE/NEET Classic)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
An electric kettle has two heating coils. When one of the coils is switched on, the kettle boils a fixed quantity of water in $t_1 = 10\\text{ minutes}$. When the second coil is switched on, the same water boils in $t_2 = 15\\text{ minutes}$.
If the kettle is connected to the same mains voltage $V$, calculate how long it will take to boil the same water when the two coils are connected:
(a) In series, and
(b) In parallel.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Derivation & Solution:**

**1. General Physical Principle:**
- The heat energy $H$ required to raise the temperature of a fixed mass of water from ambient to boiling point is constant:
  $$H = m c \\Delta T = \\text{constant}$$
- When connected across constant supply voltage $V$ for time $t$, the heat produced is given by Joule's Law:
  $$H = \\frac{V^2}{R} t \\implies R = \\frac{V^2 t}{H}$$
- Therefore, the resistance of any coil is **directly proportional to its boiling time**:
  $$R_1 = \\frac{V^2 t_1}{H}, \\quad R_2 = \\frac{V^2 t_2}{H}$$

---

**2. Part (a) — Coils Connected in Series:**
- In series, equivalent resistance is $R_s = R_1 + R_2$:
  $$\\frac{V^2 t_s}{H} = \\frac{V^2 t_1}{H} + \\frac{V^2 t_2}{H}$$
- Dividing throughout by $\\frac{V^2}{H}$:
  $$\\mathbf{t_s = t_1 + t_2}$$
- Substituting given values:
  $$t_s = 10\\text{ min} + 15\\text{ min} = \\mathbf{25\\text{ minutes}}$$
  *(Connecting in series increases total resistance, which reduces heating power $V^2/R_s$, so boiling takes longer).*

---

**3. Part (b) — Coils Connected in Parallel:**
- In parallel, equivalent resistance is given by $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$:
  $$\\frac{1}{\\frac{V^2 t_p}{H}} = \\frac{1}{\\frac{V^2 t_1}{H}} + \\frac{1}{\\frac{V^2 t_2}{H}}$$
  $$\\frac{H}{V^2 t_p} = \\frac{H}{V^2 t_1} + \\frac{H}{V^2 t_2}$$
- Dividing throughout by $\\frac{H}{V^2}$:
  $$\\mathbf{\\frac{1}{t_p} = \\frac{1}{t_1} + \\frac{1}{t_2}} \\implies \\mathbf{t_p = \\frac{t_1 t_2}{t_1 + t_2}}$$
- Substituting given values:
  $$t_p = \\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = \\mathbf{6\\text{ minutes}}$$
  *(Connecting in parallel lowers total resistance, multiplying heating power, so boiling occurs faster than either coil alone).*
[/DERIVATION]

[RESULT]
- **(a) In Series:** $t_s = t_1 + t_2 = 10 + 15 = \\mathbf{25\\text{ minutes}}$
- **(b) In Parallel:** $t_p = \\frac{t_1 t_2}{t_1 + t_2} = \\frac{150}{25} = \\mathbf{6\\text{ minutes}}$
[/RESULT]

[TIP]
**Symmetry with Resistors:**
Notice that boiling times behave in the exact opposite manner to resistors:
- Series: Times **add** ($t_s = t_1 + t_2$).
- Parallel: Times combine in **reciprocal product** ($t_p = \\frac{t_1 t_2}{t_1 + t_2}$).
[/TIP]`,
  },

  {
    id: 'x-3-cbq-7',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 7 (Closed Wire Ring / Square Equivalent Resistance — Pre-JEE Bridge)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A uniform metallic resistance wire of total resistance $24\\text{ }\\Omega$ is bent into a closed circular loop.
Calculate the equivalent resistance of this ring when connected across:
(a) Two diametrically opposite points $A$ and $B$.
(b) Two points $C$ and $D$ that subtend an angle of $90^{\\circ}$ at the centre of the circle.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Geometric & Electrical Solution:**

**1. Resistance per Angular Degree:**
- Since the wire is uniform, resistance is proportional to arc length:
  $$R \\propto l \\propto \\theta$$
- Total circumference corresponds to $360^{\\circ}$, giving total resistance $R_{\\text{total}} = 24\\text{ }\\Omega$.
- Resistance per degree:
  $$\\frac{R_{\\text{total}}}{360^{\\circ}} = \\frac{24}{360} = \\frac{1}{15}\\text{ }\\Omega/\\text{degree}$$

---

**2. Part (a) — Across Diametrically Opposite Points $A$ and $B$:**
- Diametrically opposite points divide the circle into two equal semicircular arcs:
  $$\\theta_1 = \\theta_2 = 180^{\\circ}$$
- Resistance of each semicircular branch:
  $$R_1 = R_2 = \\frac{24\\text{ }\\Omega}{2} = 12\\text{ }\\Omega$$
- The two semicircles form two parallel branches between terminals $A$ and $B$:
  $$R_{AB} = \\frac{R_1 \\times R_2}{R_1 + R_2} = \\frac{12 \\times 12}{12 + 12} = \\frac{144}{24} = \\mathbf{6\\text{ }\\Omega}$$

---

**3. Part (b) — Across Points $C$ and $D$ Subtending $90^{\\circ}$ at Centre:**
- The connection points divide the circular ring into two unequal parallel arcs:
  - **Minor Arc ($C D$):** Subtends $\\theta_{\\text{minor}} = 90^{\\circ}$:
    $$R_{\\text{minor}} = \\frac{90^{\\circ}}{360^{\\circ}} \\times 24\\text{ }\\Omega = \\frac{1}{4} \\times 24 = \\mathbf{6\\text{ }\\Omega}$$
  - **Major Arc ($C D$):** Subtends $\\theta_{\\text{major}} = 360^{\\circ} - 90^{\\circ} = 270^{\\circ}$:
    $$R_{\\text{major}} = \\frac{270^{\\circ}}{360^{\\circ}} \\times 24\\text{ }\\Omega = \\frac{3}{4} \\times 24 = \\mathbf{18\\text{ }\\Omega}$$
- These two arcs are in parallel between terminals $C$ and $D$:
  $$R_{CD} = \\frac{R_{\\text{minor}} \\times R_{\\text{major}}}{R_{\\text{minor}} + R_{\\text{major}}} = \\frac{6 \\times 18}{6 + 18} = \\frac{108}{24} = \\mathbf{4.5\\text{ }\\Omega}$$
[/DERIVATION]

[RESULT]
- **(a) Diametrically Opposite Points ($180^{circ}$):** $R_{AB} = 12 \\parallel 12 = \\mathbf{6\\text{ }\\Omega}$
- **(b) Right-Angle Points ($90^{circ}$):** $R_{CD} = 6 \\parallel 18 = \\mathbf{4.5\\text{ }\\Omega}$
[/RESULT]

[TIP]
**General Formula for Ring across Angle $\\theta$:**
$$R_{\\text{eq}} = \\frac{R_{\\text{total}}}{360^{\\circ}} \\times \\frac{\\theta (360^{\\circ} - \\theta)}{360^{\\circ}}$$
For $90^{circ}$: $R_{\\text{eq}} = \\frac{24}{360^2} \\times (90 \\times 270) = \\frac{24}{360} \\times \\frac{3}{4} \\times 90 = 4.5\\text{ }\\Omega$.
[/TIP]`,
  },

  {
    id: 'x-3-cbq-8',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 8 (Resistivity Engineering Table & Cool Cord vs. Glowing Coil — CBSE Case Study)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
The electrical resistivities of five materials at $20^{\\circ}\\text{C}$ are provided in the table below:
| Material | Resistivity $\\rho\\text{ (}\\Omega\\cdot\\text{m)}$ |
| :--- | :--- |
| **Silver ($A$)** | $1.60 \\times 10^{-8}$ |
| **Copper ($B$)** | $1.62 \\times 10^{-8}$ |
| **Tungsten ($C$)** | $5.20 \\times 10^{-8}$ |
| **Nichrome ($D$)** | $1.00 \\times 10^{-4}$ |
| **Glass ($E$)** | $1.00 \\times 10^{10} - 1.00 \\times 10^{14}$ |

Answer the following:
(a) Which material is the best electrical conductor? Why is Copper generally preferred over Silver for commercial electrical transmission lines?
(b) Which material should be selected for the filament of an incandescent electric lamp? State two essential properties supporting this choice.
(c) Why does the connecting cord of an electric heater remain cool while its heating element glows red hot? Support with a mathematical proof using Joule's Law.
[/STATEMENT]

[DERIVATION]
**Comprehensive Engineering Analysis:**

**Part (a) — Best Conductor & Transmission Line Selection:**
1. **Best Conductor:** **Silver ($A$)** possesses the lowest resistivity ($1.60 \\times 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$), meaning it offers the least opposition to electric current.
2. **Why Copper is Preferred over Silver:**
   - **Cost & Availability:** Silver is a precious metal and prohibitively expensive for nationwide transmission grids.
   - **Mechanical Strength & Ductility:** Copper is highly ductile, cost-effective, and has nearly identical conductivity ($\\rho = 1.62 \\times 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$, only $1.25\\%$ higher than silver).

---

**Part (b) — Filament Material for Incandescent Lamps:**
1. **Selected Material:** **Tungsten ($C$)**.
2. **Two Critical Properties:**
   - **Extremely High Melting Point:** Pure Tungsten has a melting point of **$3380^{circ}\\text{C}$**, allowing it to sustain white incandescence ($\\approx 2500^{circ}\\text{C}$) without melting.
   - **High Resistivity at Working Temperatures:** Facilitates compact coiled-coil geometry while developing high operating resistance.

---

**Part (c) — Cool Cord vs. Glowing Heating Element (Mathematical Proof):**
1. **Circuit Architecture:**
   - The copper connecting cord and the nichrome heating element are connected in **series** in the domestic appliance.
   - Therefore, the **exact same electric current $I$** passes through both the cord and the heating element.
2. **Application of Joule's Law of Heating:**
   $$H = I^2 R t$$
   Since current $I$ and operation time $t$ are identical:
   $$H \\propto R$$
3. **Resistance Comparison:**
   - For Copper cord ($l \\approx 1.5\\text{ m}, A \\approx 1\\text{ mm}^2$):
     $$R_{\\text{cord}} = \\rho_{\\text{copper}} \\frac{l}{A} \\approx 1.62 \\times 10^{-8} \\times \\frac{1.5}{10^{-6}} \\approx \\mathbf{0.024\\text{ }\\Omega}$$
   - For Nichrome heating element ($1000\\text{ W}$ on $220\\text{ V}$):
     $$R_{\\text{element}} = \\frac{V^2}{P} = \\frac{220^2}{1000} = \\mathbf{48.4\\text{ }\\Omega}$$
4. **Heat Ratio:**
   $$\\frac{H_{\\text{element}}}{H_{\\text{cord}}} = \\frac{R_{\\text{element}}}{R_{\\text{cord}}} = \\frac{48.4}{0.024} \\approx \\mathbf{2000}$$
   The nichrome coil dissipates **$2000$ times more heat** than the copper cord! Consequently, the nichrome coil reaches red heat ($\\sim 900^{circ}\\text{C}$) while the copper cord remains safely near room temperature.
[/DERIVATION]

[RESULT]
- **(a) Best Conductor:** Silver (lowest $\\rho$); Copper chosen for affordability and high ductility.
- **(b) Filament:** Tungsten (extreme melting point $3380^{circ}\\text{C}$, non-volatile).
- **(c) Heat Dissipation:** $H \\propto R$ in series; $R_{\\text{nichrome}} \\gg R_{\\text{copper}}$ causes element to glow red hot while cord remains cool.
[/RESULT]

[TIP]
**High-Yield Board Takeaway:**
Always emphasize that the cord and element are in **series**, which enforces constant current $I$. If you incorrectly cite $H = V^2/R$ here, you will lose marks!
[/TIP]`,
  },

  {
    id: 'x-3-cbq-9',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 9 (Under-Rated Voltage Power Drop & I²R vs. V²/R Contradiction — Conceptual Trap)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
An incandescent lamp is rated $100\\text{ W}$ at $220\\text{ V}$.
(a) When it is operated on a reduced supply of $110\\text{ V}$, calculate the actual power consumed.
(b) Many students argue: "Since $P = I^2 R$, power is directly proportional to $R$. Others argue: Since $P = V^2/R$, power is inversely proportional to $R$." Resolve this apparent contradiction clearly.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Analysis & Resolution:**

**Part (a) — Power Consumed at $110\\text{ V}$:**
1. **Appliance Resistance (Constant Property):**
   - The physical resistance $R$ of the lamp filament is determined by its material, length, and cross-section:
     $$R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}} = \\frac{220^2}{100} = \\frac{48400}{100} = \\mathbf{484\\text{ }\\Omega}$$
2. **Actual Operating Voltage ($V' = 110\\text{ V}$):**
   - When operated at $110\\text{ V}$, the power consumed is:
     $$P_{\\text{actual}} = \\frac{V'^2}{R} = \\frac{110^2}{484} = \\frac{12100}{484} = \\mathbf{25\\text{ W}}$$
   - **Alternative Ratio Method:**
     $$P \\propto V^2 \\implies \\frac{P'}{P} = \\left(\\frac{V'}{V}\\right)^2 = \\left(\\frac{110}{220}\\right)^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$$
     $$P' = \\frac{P}{4} = \\frac{100\\text{ W}}{4} = \\mathbf{25\\text{ W}}$$
   *(The power drops to one-fourth, NOT one-half!).*

---

**Part (b) — Resolving the $P \\propto R$ vs. $P \\propto 1/R$ Contradiction:**
The two formulas apply to two strictly different physical boundary conditions:

1. **Formula 1: $P = I^2 R$ (Direct Proportionality: $P \\propto R$):**
   - **Condition:** Valid ONLY when the electric **current $I$ is constant**.
   - **Physical Application:** **Series circuits**.
   - In a series loop, current is uniform everywhere. The resistor with higher resistance drops greater voltage ($V = IR$) and dissipates more heat.
2. **Formula 2: $P = \\frac{V^2}{R}$ (Inverse Proportionality: $P \\propto \\frac{1}{R}$):**
   - **Condition:** Valid ONLY when the **potential difference $V$ is constant**.
   - **Physical Application:** **Parallel circuits & domestic mains wiring**.
   - In parallel, all branches receive the same mains voltage ($220\\text{ V}$). The branch with lower resistance draws greater current ($I = V/R$) and therefore dissipates more power.

**Conclusion:** There is zero contradiction. One must simply hold the correct variable ($I$ or $V$) constant when assessing proportionality!
[/DERIVATION]

[RESULT]
- **(a) Power at $110\\text{ V}$:** $P' = 25\\text{ W}$ (drops by factor of 4).
- **(b) Proportionality Resolution:**
  - $P \\propto R$ when **current $I$ is constant** (Series circuits).
  - $P \\propto 1/R$ when **voltage $V$ is constant** (Parallel domestic circuits).
[/RESULT]

[TIP]
**Common Objective Question Alert:**
If supply voltage drops by $50\\%$, power drops by $75\\%$ (from $100\\%$ to $25\\%$). Always remember power scales with the **square** of voltage ($P \\propto V^2$)!
[/TIP]`,
  },

  {
    id: 'x-3-cbq-10',
    classLevel: 'X',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 10 (Household Load Audit, Fuse Overload & Monthly Bill — CBSE Board Core)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A residential household operates the following electrical appliances on a standard $220\\text{ V}$ domestic AC mains supply:
- One Geyser rated $2.2\\text{ kW}$ used for $1\\text{ hour/day}$.
- One Electric Iron rated $1.1\\text{ kW}$ used for $30\\text{ minutes/day}$.
- Four LED bulbs rated $15\\text{ W}$ each used for $8\\text{ hours/day}$.

(a) Calculate the total electrical energy consumed in the month of September ($30\\text{ days}$) and the total electricity bill at a tariff rate of ₹$7.00\\text{ per unit (kWh)}$.
(b) The main electrical panel is protected by a $15\\text{ A}$ cartridge fuse. Determine whether the fuse will blow if the Geyser and the Iron are turned on simultaneously. What happens if the four LED bulbs are also switched on at the same time?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Practical Load Audit & Analysis:**

**Part (a) — Monthly Energy Consumption & Bill:**
1. **Daily Energy Consumption of Individual Appliances:**
   - **Geyser ($2.2\\text{ kW}$ for $1\\text{ h}$):**
     $$E_1 = 2.2\\text{ kW} \\times 1\\text{ h} = 2.20\\text{ kWh/day}$$
   - **Electric Iron ($1.1\\text{ kW}$ for $30\\text{ min} = 0.5\\text{ h}$):**
     $$E_2 = 1.1\\text{ kW} \\times 0.5\\text{ h} = 0.55\\text{ kWh/day}$$
   - **Four LED Bulbs ($4 \\times 15\\text{ W} = 60\\text{ W} = 0.06\\text{ kW}$ for $8\\text{ h}$):**
     $$E_3 = 0.06\\text{ kW} \\times 8\\text{ h} = 0.48\\text{ kWh/day}$$
2. **Total Daily Energy Consumption:**
   $$E_{\\text{daily}} = 2.20 + 0.55 + 0.48 = \\mathbf{3.23\\text{ kWh/day}}$$
3. **Total Monthly Energy for September ($30\\text{ days}$):**
   $$E_{\\text{monthly}} = 3.23\\text{ kWh/day} \\times 30\\text{ days} = \\mathbf{96.9\\text{ kWh}} \\quad (96.9\\text{ units})$$
4. **Monthly Electricity Bill:**
   $$\\text{Total Bill} = 96.9\\text{ units} \\times ₹7.00/\\text{unit} = \\mathbf{₹678.30}$$

---

**Part (b) — Fuse Overload Analysis on $15\\text{ A}$ Line:**
1. **Current Drawn by Each Appliance ($I = P/V$ on $220\\text{ V}$):**
   - Geyser:
     $$I_{\\text{geyser}} = \\frac{2200\\text{ W}}{220\\text{ V}} = \\mathbf{10.0\\text{ A}}$$
   - Electric Iron:
     $$I_{\\text{iron}} = \\frac{1100\\text{ W}}{220\\text{ V}} = \\mathbf{5.0\\text{ A}}$$
   - Four LED Bulbs:
     $$I_{\\text{bulbs}} = \\frac{60\\text{ W}}{220\\text{ V}} = \\mathbf{0.273\\text{ A}}$$
2. **Case 1: Geyser and Iron On Simultaneously:**
   $$I_{\\text{total}} = I_{\\text{geyser}} + I_{\\text{iron}} = 10.0\\text{ A} + 5.0\\text{ A} = \\mathbf{15.0\\text{ A}}$$
   - Total current is **exactly equal** to the fuse rating ($15.0\\text{ A}$).
   - The circuit operates right at its critical thermal threshold; the fuse will NOT blow immediately, but is at maximum capacity.
3. **Case 2: Adding the Four LED Bulbs:**
   $$I_{\\text{new}} = 15.0\\text{ A} + 0.273\\text{ A} = \\mathbf{15.27\\text{ A}} > 15.0\\text{ A}$$
   - The current now exceeds the safe fuse rating ($15.27\\text{ A} > 15.0\\text{ A}$).
   - Excessive Joule heat ($I^2Rt$) will melt the tin-lead alloy fuse wire, **blowing the fuse and tripping the circuit!**
[/DERIVATION]

[RESULT]
- **(a) Monthly Energy & Bill:** $E = 96.9\\text{ kWh}$, Bill = ₹$678.30$
- **(b) Fuse Behaviour:**
  - Geyser + Iron alone draws exactly $15.0\\text{ A}$ (at the limit).
  - Adding the LED bulbs draws $15.27\\text{ A} > 15\\text{ A}$, which **blows the fuse**.
[/RESULT]

[TIP]
**Household Circuit Design Rule:**
High-power appliances ($> 1\\text{ kW}$) should always be wired onto dedicated $15\\text{ A}$ power sockets, separate from $5\\text{ A}$ domestic lighting circuits, to prevent nuisance fuse trips!
[/TIP]`,
  },

];
