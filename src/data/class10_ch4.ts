/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CLASS X - CHAPTER 4: MAGNETIC EFFECTS OF ELECTRIC CURRENT
 * Rationalised CBSE / NCERT Curriculum (2026-27 Edition)
 * NCERT Chapter 12 (Rationalised textbook numbering)
 * Strictly excludes deleted topics: Electric Motor, Electromagnetic Induction,
 * Faraday's Law, Fleming's Right-Hand Rule, and Electric Generator.
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS10_CH4_DRIVE_LINK = 'https://drive.google.com/drive/folders/cbse-class10-ch4-magnetic-effects-notes';

/* ==========================================================================
   1. PREBUILT DIAGRAM REGISTRY
   ========================================================================== */
export const CLASS10_CH4_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  X10_BAR_MAGNET_FIELD: {
    caption: 'Magnetic Field Lines Around a Bar Magnet: Closed Continuous Curves (N → S Outside, S → N Inside)',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-mag-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f43f5e"/>
</marker>
<marker id="arr-mag-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-mag-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#e2e8f0"/>
</marker>
</defs>
<!-- External Magnetic Field Lines (Upper Symmetrical Loops N -> S) -->
<!-- Loop 1 (tight) -->
<path d="M 170 85 C 150 40 270 40 250 85" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="51" x2="215" y2="51" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 2 (medium) -->
<path d="M 155 88 C 120 18 300 18 265 88" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="36" x2="215" y2="36" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 3 (wide) -->
<path d="M 140 92 C 80 -8 340 -8 280 92" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="20" x2="215" y2="20" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- External Magnetic Field Lines (Lower Symmetrical Loops N -> S) -->
<!-- Loop 1 (tight) -->
<path d="M 170 115 C 150 160 270 160 250 115" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="149" x2="215" y2="149" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 2 (medium) -->
<path d="M 155 112 C 120 182 300 182 265 112" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="164" x2="215" y2="164" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 3 (wide) -->
<path d="M 140 108 C 80 208 340 208 280 108" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="180" x2="215" y2="180" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Far Pole Emerging Rays (Left N pole: diverging outwards) -->
<path d="M 140 100 L 20 100" fill="none" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 142 95 C 100 85 50 60 25 45" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="60" y1="67" x2="45" y2="58" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 142 105 C 100 115 50 140 25 155" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="60" y1="133" x2="45" y2="142" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Far Pole Entering Rays (Right S pole: converging inwards) -->
<path d="M 400 100 L 280 100" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="360" y1="100" x2="340" y2="100" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 395 45 C 370 60 320 85 278 95" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="365" y1="63" x2="345" y2="74" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 395 155 C 370 140 320 115 278 105" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="365" y1="137" x2="345" y2="126" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Bar Magnet Body -->
<rect x="140" y="85" width="70" height="30" fill="#f43f5e" rx="3"/>
<rect x="210" y="85" width="70" height="30" fill="#0284c7" rx="3"/>
<line x1="210" y1="85" x2="210" y2="115" stroke="#0f172a" stroke-width="2"/>
<text x="170" y="105" fill="#ffffff" font-size="14" font-weight="bold">N</text>
<text x="240" y="105" fill="#ffffff" font-size="14" font-weight="bold">S</text>
<!-- Inside Magnet: Field lines S -> N (Continuous Closed Curves) -->
<line x1="270" y1="94" x2="150" y2="94" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
<line x1="270" y1="106" x2="150" y2="106" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
<line x1="215" y1="94" x2="205" y2="94" stroke="#ffffff" stroke-width="1.5" marker-end="url(#arr-mag-w)"/>
<line x1="215" y1="106" x2="205" y2="106" stroke="#ffffff" stroke-width="1.5" marker-end="url(#arr-mag-w)"/>
<!-- Compass Needle at x=210, y=36 -->
<g transform="translate(210, 36)">
<circle cx="0" cy="0" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"/>
<polygon points="0,-7 3,0 -3,0" fill="#f43f5e"/>
<polygon points="0,7 3,0 -3,0" fill="#38bdf8"/>
<circle cx="0" cy="0" r="1.5" fill="#ffffff"/>
</g>
<text x="225" y="40" fill="#fbbf24" font-size="9" font-weight="bold">Compass Needle</text>
<!-- Text Callouts -->
<text x="25" y="24" fill="#38bdf8" font-size="9.5" font-weight="bold">Outside: N → S</text>
<text x="160" y="133" fill="#ffffff" font-size="9" font-weight="bold">Inside Magnet: S → N (Closed Loops)</text>
</svg>`,
  },
  X10_STRAIGHT_WIRE_FIELD: {
    caption: 'Magnetic Field Due to a Straight Current-Carrying Conductor & Right-Hand Thumb Rule',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-str-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
<marker id="arr-str-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Horizontal Cardboard Plane (Perspective Polygon) -->
<polygon points="60,140 140,65 360,65 280,140" fill="#0f172a" stroke="#475569" stroke-width="2"/>
<text x="75" y="85" fill="#64748b" font-size="10" font-weight="bold">Horizontal Cardboard</text>
<!-- Lower Vertical Wire (Below Cardboard) -->
<line x1="210" y1="190" x2="210" y2="105" stroke="#f59e0b" stroke-width="4"/>
<line x1="210" y1="175" x2="210" y2="145" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-str-w)"/>
<!-- Concentric Circular Magnetic Field Lines (Ellipses in Perspective) -->
<!-- Outer Ellipse (rx=95, ry=30) -->
<ellipse cx="210" cy="102" rx="95" ry="30" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2"/>
<line x1="210" y1="132" x2="225" y2="132" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<line x1="210" y1="72" x2="195" y2="72" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Middle Ellipse (rx=65, ry=21) -->
<ellipse cx="210" cy="102" rx="65" ry="21" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="210" y1="123" x2="225" y2="123" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<line x1="210" y1="81" x2="195" y2="81" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Inner Ellipse (rx=35, ry=12) - Denser Field Near Wire -->
<ellipse cx="210" cy="102" rx="35" ry="12" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
<line x1="210" y1="114" x2="223" y2="114" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<line x1="210" y1="90" x2="197" y2="90" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<!-- Piercing Point Hole -->
<ellipse cx="210" cy="102" rx="6" ry="3" fill="#020617" stroke="#f59e0b" stroke-width="1.5"/>
<!-- Upper Vertical Wire (Above Cardboard) -->
<line x1="210" y1="102" x2="210" y2="15" stroke="#f59e0b" stroke-width="4"/>
<line x1="210" y1="65" x2="210" y2="35" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-str-w)"/>
<text x="218" y="30" fill="#fbbf24" font-size="12" font-weight="bold">Current I ↑</text>
<!-- Right-Hand Thumb Rule Callout Box -->
<rect x="290" y="10" width="120" height="52" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
<text x="298" y="25" fill="#38bdf8" font-size="9" font-weight="bold">Right-Hand Thumb Rule:</text>
<text x="298" y="38" fill="#e2e8f0" font-size="8.5">Thumb = Current I (Up)</text>
<text x="298" y="51" fill="#34d399" font-size="8.5">Fingers = B (Anti-Clockwise)</text>
<!-- Corner Legend: Dot vs Cross Notation -->
<rect x="15" y="145" width="135" height="46" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
<circle cx="32" cy="160" r="7" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
<circle cx="32" cy="160" r="2.5" fill="#38bdf8"/>
<text x="44" y="163" fill="#38bdf8" font-size="9" font-weight="bold">⊙ Out of Page</text>
<circle cx="32" cy="178" r="7" fill="#020617" stroke="#f43f5e" stroke-width="1.5"/>
<line x1="28" y1="174" x2="36" y2="182" stroke="#f43f5e" stroke-width="1.5"/>
<line x1="36" y1="174" x2="28" y2="182" stroke="#f43f5e" stroke-width="1.5"/>
<text x="44" y="181" fill="#f43f5e" font-size="9" font-weight="bold">⊗ Into Page</text>
<!-- Proportionality Note -->
<text x="175" y="185" fill="#34d399" font-size="10" font-weight="bold">B ∝ I  and  B ∝ 1/r (Crowded lines = Stronger field)</text>
</svg>`,
  },
  X10_CIRCULAR_LOOP_FIELD: {
    caption: 'Magnetic Field of a Circular Current Loop & Clock-Face Rule (Clockwise = S, Anti-Clockwise = N)',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-cir-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
<marker id="arr-cir-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Cardboard Plane in Perspective -->
<polygon points="30,135 90,75 310,75 250,135" fill="#0f172a" stroke="#334155" stroke-width="1.8"/>
<!-- Vertical Circular Loop Wire entering cardboard at x=100 and x=240 -->
<!-- Wire arch above cardboard -->
<path d="M 100 105 C 100 20 240 20 240 105" fill="none" stroke="#f59e0b" stroke-width="3.5"/>
<!-- Current arrows on loop -->
<line x1="100" y1="75" x2="100" y2="55" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arr-cir-y)"/>
<line x1="240" y1="55" x2="240" y2="75" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arr-cir-y)"/>
<!-- Field lines around Left Wire (x=100) - Anti-Clockwise -->
<ellipse cx="100" cy="105" rx="16" ry="7" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<ellipse cx="100" cy="105" rx="32" ry="14" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<!-- Field lines around Right Wire (x=240) - Clockwise -->
<ellipse cx="240" cy="105" rx="16" ry="7" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<ellipse cx="240" cy="105" rx="32" ry="14" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<!-- Centre of Loop: Straight, parallel perpendicular field line -->
<line x1="170" y1="165" x2="170" y2="35" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arr-cir-b)"/>
<text x="180" y="48" fill="#38bdf8" font-size="9.5" font-weight="bold">B at Centre (Straight &amp; Uniform)</text>
<!-- Lower Wire Legs connecting to battery below -->
<line x1="100" y1="105" x2="100" y2="165" stroke="#f59e0b" stroke-width="3.5"/>
<line x1="240" y1="105" x2="240" y2="165" stroke="#f59e0b" stroke-width="3.5"/>
<!-- Clock-Face Rule Panel on Right (x: 320 to 410) -->
<rect x="320" y="15" width="92" height="170" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
<text x="326" y="32" fill="#fbbf24" font-size="9" font-weight="bold">CLOCK-FACE RULE</text>
<!-- South Pole (Clockwise Current) -->
<circle cx="366" cy="68" r="22" fill="#020617" stroke="#f43f5e" stroke-width="2"/>
<text x="360" y="74" fill="#f43f5e" font-size="18" font-weight="bold">S</text>
<!-- Arrows on tips of S -->
<path d="M 358 53 L 366 53" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-mag-r)"/>
<path d="M 374 83 L 366 83" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-mag-r)"/>
<text x="330" y="102" fill="#f43f5e" font-size="8.5" font-weight="bold">Clockwise = South (S)</text>
<!-- North Pole (Anti-Clockwise Current) -->
<circle cx="366" cy="140" r="22" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
<text x="359" y="146" fill="#38bdf8" font-size="18" font-weight="bold">N</text>
<!-- Arrows on tips of N -->
<path d="M 358 152 L 358 144" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<path d="M 374 128 L 374 136" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<text x="325" y="174" fill="#38bdf8" font-size="8.5" font-weight="bold">Anti-Clockwise = North (N)</text>
</svg>`,
  },
  X10_SOLENOID_FIELD: {
    caption: 'Magnetic Field Inside and Outside a Current-Carrying Solenoid (Uniform Parallel Field Inside)',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-sol-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-sol-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
</defs>
<!-- Outside Return Field Loops (N on right -> S on left) -->
<!-- Top Outer Loop -->
<path d="M 330 90 C 370 20 70 20 110 90" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="225" y1="36" x2="215" y2="36" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-sol-b)"/>
<!-- Bottom Outer Loop -->
<path d="M 330 110 C 370 180 70 180 110 110" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="225" y1="164" x2="215" y2="164" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-sol-b)"/>
<!-- UNIFORM PARALLEL FIELD LINES INSIDE SOLENOID -->
<line x1="90" y1="88" x2="350" y2="88" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="210" y1="88" x2="230" y2="88" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-sol-b)"/>
<line x1="80" y1="100" x2="360" y2="100" stroke="#38bdf8" stroke-width="2.2"/>
<line x1="210" y1="100" x2="230" y2="100" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#arr-sol-b)"/>
<line x1="90" y1="112" x2="350" y2="112" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="210" y1="112" x2="230" y2="112" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-sol-b)"/>
<!-- Solenoid Coils (Helical loops drawn from x=110 to x=330) -->
<!-- Loop 1 to 7 -->
<path d="M 115 125 C 105 125 105 75 125 75 C 145 75 145 125 125 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 145 125 C 135 125 135 75 155 75 C 175 75 175 125 155 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 175 125 C 165 125 165 75 185 75 C 205 75 205 125 185 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 205 125 C 195 125 195 75 215 75 C 235 75 235 125 215 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 235 125 C 225 125 225 75 245 75 C 265 75 265 125 245 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 265 125 C 255 125 255 75 275 75 C 295 75 295 125 275 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 295 125 C 285 125 285 75 305 75 C 325 75 325 125 305 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 325 125 C 315 125 315 75 335 75 C 345 75 345 100 335 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<!-- Induced Pole Labels -->
<rect x="75" y="85" width="28" height="30" rx="4" fill="#0284c7"/>
<text x="83" y="105" fill="#ffffff" font-size="13" font-weight="bold">S</text>
<rect x="337" y="85" width="28" height="30" rx="4" fill="#f43f5e"/>
<text x="344" y="105" fill="#ffffff" font-size="13" font-weight="bold">N</text>
<!-- External Circuit: Connecting wires, Battery & Key -->
<line x1="115" y1="125" x2="115" y2="175" stroke="#94a3b8" stroke-width="2"/>
<line x1="335" y1="125" x2="335" y2="175" stroke="#94a3b8" stroke-width="2"/>
<line x1="115" y1="175" x2="180" y2="175" stroke="#94a3b8" stroke-width="2"/>
<line x1="260" y1="175" x2="335" y2="175" stroke="#94a3b8" stroke-width="2"/>
<!-- Battery -->
<g transform="translate(185, 163)">
<line x1="0" y1="12" x2="12" y2="12" stroke="#94a3b8" stroke-width="2"/>
<line x1="12" y1="2" x2="12" y2="22" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="18" y1="6" x2="18" y2="18" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="18" y1="12" x2="26" y2="12" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="26" y1="2" x2="26" y2="22" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="32" y1="6" x2="32" y2="18" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="32" y1="12" x2="44" y2="12" stroke="#94a3b8" stroke-width="2"/>
<text x="6" y="0" fill="#38bdf8" font-size="9" font-weight="bold">+</text>
<text x="36" y="2" fill="#f43f5e" font-size="9" font-weight="bold">−</text>
</g>
<!-- Key -->
<g transform="translate(235, 163)">
<circle cx="10" cy="12" r="2.5" fill="#38bdf8"/>
<path d="M 4 5 C 1 9 1 15 4 19" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>
<path d="M 16 5 C 19 9 19 15 16 19" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>
</g>
<!-- Central Badge Inside Solenoid -->
<rect x="155" y="52" width="130" height="20" rx="4" fill="#0f172a" stroke="#34d399" stroke-width="1"/>
<text x="162" y="66" fill="#34d399" font-size="9" font-weight="bold">UNIFORM FIELD INSIDE</text>
</svg>`,
  },
  X10_KICKING_WIRE_FORCE: {
    caption: 'Force on a Current-Carrying Conductor in a Magnetic Field (Kicking-Wire Experiment)',
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-for-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
</marker>
<marker id="arr-for-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-for-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
</defs>
<!-- Horseshoe Magnet Structure (Perspective) -->
<!-- Top Arm: South Pole S (Blue) -->
<path d="M 120 40 L 260 40 L 280 60 L 140 60 Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
<text x="195" y="55" fill="#ffffff" font-size="13" font-weight="bold">S Pole</text>
<!-- Back U-bend -->
<path d="M 120 40 L 120 150 L 140 170 L 140 60 Z" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
<!-- Bottom Arm: North Pole N (Red) -->
<path d="M 120 150 L 260 150 L 280 170 L 140 170 Z" fill="#f43f5e" stroke="#f87171" stroke-width="1.5"/>
<text x="195" y="166" fill="#ffffff" font-size="13" font-weight="bold">N Pole</text>
<!-- Magnetic Field B Lines (Vertical Upwards from N to S) -->
<line x1="170" y1="145" x2="170" y2="68" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr-for-b)"/>
<line x1="210" y1="145" x2="210" y2="68" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#arr-for-b)"/>
<line x1="250" y1="145" x2="250" y2="68" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr-for-b)"/>
<text x="216" y="85" fill="#38bdf8" font-size="10" font-weight="bold">B ↑</text>
<!-- Suspended Aluminium Rod AB (Horizontal) -->
<!-- Suspension wires from stand above -->
<line x1="140" y1="10" x2="160" y2="105" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="280" y1="10" x2="260" y2="105" stroke="#94a3b8" stroke-width="1.5"/>
<!-- Rod Body -->
<rect x="150" y="100" width="120" height="10" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="135" y="109" fill="#fbbf24" font-size="11" font-weight="bold">A</text>
<text x="275" y="109" fill="#fbbf24" font-size="11" font-weight="bold">B</text>
<!-- Current Arrow on Rod (from B to A) -->
<line x1="240" y1="105" x2="180" y2="105" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-for-y)"/>
<text x="200" y="122" fill="#fbbf24" font-size="9.5" font-weight="bold">Current I (B → A)</text>
<!-- Resulting Magnetic Force Vector F (Displacement to Left) -->
<line x1="150" y1="105" x2="60" y2="105" stroke="#34d399" stroke-width="3.5" marker-end="url(#arr-for-g)"/>
<rect x="40" y="118" width="95" height="36" rx="5" fill="#0f172a" stroke="#34d399" stroke-width="1.2"/>
<text x="46" y="132" fill="#34d399" font-size="9.5" font-weight="bold">FORCE (F)</text>
<text x="46" y="146" fill="#e2e8f0" font-size="8.5">Rod kicks to Left</text>
<!-- Kicking Wire Experiment Summary Callout -->
<rect x="300" y="10" width="112" height="68" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
<text x="306" y="24" fill="#fbbf24" font-size="9" font-weight="bold">Force Factors:</text>
<text x="306" y="38" fill="#e2e8f0" font-size="8.5">• F ∝ B (Magnet)</text>
<text x="306" y="50" fill="#e2e8f0" font-size="8.5">• F ∝ I (Current)</text>
<text x="306" y="62" fill="#e2e8f0" font-size="8.5">• F ∝ L (Length)</text>
<text x="306" y="74" fill="#34d399" font-size="8.5">Max at 90° (I ⊥ B)</text>
</svg>`,
  },
  X10_FLEMINGS_LEFT_HAND_RULE: {
    caption: "Fleming's Left-Hand Rule: Mutually Perpendicular Axes for Force (Thumb), Field (Forefinger), and Current (Middle Finger)",
    svg: `<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-fl-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
</marker>
<marker id="arr-fl-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-fl-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
</defs>
<!-- 3D Orthogonal Vector Origin at (160, 130) -->
<!-- 1. THUMB: Force / Motion F (Vertical Upwards) -->
<line x1="160" y1="130" x2="160" y2="25" stroke="#34d399" stroke-width="4" marker-end="url(#arr-fl-g)"/>
<rect x="85" y="15" width="65" height="32" rx="4" fill="#0f172a" stroke="#34d399" stroke-width="1.2"/>
<text x="92" y="28" fill="#34d399" font-size="10" font-weight="bold">THUMB</text>
<text x="92" y="41" fill="#e2e8f0" font-size="9">Force (F)</text>
<!-- 2. FOREFINGER: Magnetic Field B (Horizontal Right) -->
<line x1="160" y1="130" x2="305" y2="130" stroke="#38bdf8" stroke-width="4" marker-end="url(#arr-fl-b)"/>
<rect x="312" y="115" width="98" height="32" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
<text x="318" y="128" fill="#38bdf8" font-size="10" font-weight="bold">FOREFINGER</text>
<text x="318" y="141" fill="#e2e8f0" font-size="9">Field (B)</text>
<!-- 3. MIDDLE FINGER: Current I (Diagonal Forward / Left) -->
<line x1="160" y1="130" x2="80" y2="175" stroke="#fbbf24" stroke-width="4" marker-end="url(#arr-fl-y)"/>
<rect x="15" y="160" width="105" height="32" rx="4" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
<text x="21" y="173" fill="#fbbf24" font-size="10" font-weight="bold">MIDDLE FINGER</text>
<text x="21" y="186" fill="#e2e8f0" font-size="9">Current (I)</text>
<!-- 90 Degree Angle Square Markers -->
<!-- Between Thumb (y) and Forefinger (x) -->
<path d="M 160 112 L 178 112 L 178 130" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
<circle cx="169" cy="121" r="1.5" fill="#e2e8f0"/>
<!-- Between Thumb (y) and Middle Finger (z) -->
<path d="M 160 114 L 144 123 L 144 139" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>
<!-- Between Forefinger (x) and Middle Finger (z) -->
<path d="M 174 130 L 164 136 L 150 136" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>
<!-- Memory Device Badge (F - B - I) -->
<rect x="235" y="25" width="170" height="75" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"/>
<text x="245" y="44" fill="#fbbf24" font-size="11" font-weight="bold">MNEMONIC: "F – B – I"</text>
<text x="245" y="60" fill="#34d399" font-size="9.5" font-weight="bold">F = Force (Thumb)</text>
<text x="245" y="74" fill="#38bdf8" font-size="9.5" font-weight="bold">B = Field (Forefinger)</text>
<text x="245" y="88" fill="#fbbf24" font-size="9.5" font-weight="bold">I = Current (Middle finger)</text>
<!-- Critical Warning Footer -->
<text x="135" y="188" fill="#f87171" font-size="9" font-weight="bold">Note: Current I is OPPOSITE to electron velocity!</text>
</svg>`,
  },
  X10_DOMESTIC_CIRCUIT_SCHEMATIC: {
    caption: 'Standard Domestic Electric Circuit (220 V, 50 Hz AC): Live, Neutral & Earth Distribution Architecture',
    svg: `<svg viewBox="0 0 540 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-dom-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f43f5e"/>
</marker>
</defs>
<!-- 1. Incoming Power Supply Lines from Electric Pole (x = 20) -->
<!-- Earth Line (Green) -->
<line x1="20" y1="35" x2="160" y2="35" stroke="#10b981" stroke-width="2.5"/>
<circle cx="20" cy="35" r="4" fill="#10b981"/>
<text x="25" y="25" fill="#10b981" font-size="10" font-weight="bold">Earth Wire (E)</text>
<!-- Earth Ground Connection at local consumer end -->
<line x1="50" y1="35" x2="50" y2="70" stroke="#10b981" stroke-width="2"/>
<line x1="40" y1="70" x2="60" y2="70" stroke="#10b981" stroke-width="2.5"/>
<line x1="44" y1="74" x2="56" y2="74" stroke="#10b981" stroke-width="2"/>
<line x1="47" y1="78" x2="53" y2="78" stroke="#10b981" stroke-width="1.5"/>
<text x="65" y="76" fill="#10b981" font-size="8">Local Earth Plate</text>
<!-- Live Line (Red, 220 V) -->
<line x1="20" y1="95" x2="80" y2="95" stroke="#f43f5e" stroke-width="3"/>
<circle cx="20" cy="95" r="4" fill="#f43f5e"/>
<text x="25" y="90" fill="#f43f5e" font-size="10" font-weight="bold">Live Wire (L, 220V)</text>
<!-- Neutral Line (Black / Slate, 0 V) -->
<line x1="20" y1="140" x2="120" y2="140" stroke="#94a3b8" stroke-width="3"/>
<circle cx="20" cy="140" r="4" fill="#94a3b8"/>
<text x="25" y="155" fill="#cbd5e1" font-size="10" font-weight="bold">Neutral Wire (N, 0V)</text>
<!-- 2. Electricity Board's Fuse (in Live wire) -->
<rect x="80" y="85" width="28" height="20" rx="3" fill="#0f172a" stroke="#f43f5e" stroke-width="1.5"/>
<line x1="84" y1="95" x2="104" y2="95" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="2 1"/>
<line x1="108" y1="95" x2="120" y2="95" stroke="#f43f5e" stroke-width="3"/>
<text x="75" y="118" fill="#f43f5e" font-size="8.5" font-weight="bold">Board's Fuse</text>
<!-- 3. Electricity Meter Box -->
<rect x="120" y="75" width="55" height="80" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<rect x="128" y="85" width="39" height="18" rx="2" fill="#020617" stroke="#64748b" stroke-width="1"/>
<text x="133" y="98" fill="#34d399" font-size="10" font-mono="true">0482</text>
<text x="125" y="120" fill="#38bdf8" font-size="8.5" font-weight="bold">kWh Meter</text>
<line x1="120" y1="95" x2="175" y2="95" stroke="#f43f5e" stroke-width="2.5"/>
<line x1="120" y1="140" x2="175" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
<!-- 4. Distribution Box (Main Switch & Consumer Fuse) -->
<rect x="200" y="65" width="65" height="95" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
<text x="204" y="80" fill="#fbbf24" font-size="8.5" font-weight="bold">Distribution Box</text>
<text x="208" y="92" fill="#94a3b8" font-size="7.5">&amp; Main Switch</text>
<!-- Fuse inside box -->
<rect x="215" y="100" width="35" height="15" rx="2" fill="#020617" stroke="#f43f5e" stroke-width="1.2"/>
<text x="222" y="111" fill="#f43f5e" font-size="8" font-weight="bold">Fuse</text>
<!-- Main switch knife representation -->
<line x1="220" y1="130" x2="245" y2="122" stroke="#e2e8f0" stroke-width="2.5"/>
<!-- Connecting Lines from Meter to Distribution Box -->
<line x1="175" y1="95" x2="200" y2="95" stroke="#f43f5e" stroke-width="2.5"/>
<line x1="175" y1="140" x2="200" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
<!-- 5. Trunk Output Lines Running Across to Appliances (Parallel System) -->
<!-- Earth Trunk (Top, Green) -->
<line x1="160" y1="35" x2="520" y2="35" stroke="#10b981" stroke-width="2.5"/>
<!-- Live Trunk (Middle, Red) -->
<line x1="265" y1="95" x2="520" y2="95" stroke="#f43f5e" stroke-width="2.5"/>
<!-- Neutral Trunk (Bottom, Slate) -->
<line x1="265" y1="140" x2="520" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
<!-- Appliance 1: 3-Pin Socket (x = 320) -->
<g transform="translate(300, 35)">
<!-- Earth tap -->
<line x1="25" y1="0" x2="25" y2="40" stroke="#10b981" stroke-width="2"/>
<circle cx="25" cy="0" r="3" fill="#10b981"/>
<!-- Live tap with switch -->
<line x1="10" y1="60" x2="10" y2="46" stroke="#f43f5e" stroke-width="2"/>
<circle cx="10" cy="60" r="3" fill="#f43f5e"/>
<!-- Neutral tap -->
<line x1="40" y1="105" x2="40" y2="46" stroke="#94a3b8" stroke-width="2"/>
<circle cx="40" cy="105" r="3" fill="#94a3b8"/>
<!-- Socket enclosure -->
<rect x="0" y="32" width="50" height="26" rx="4" fill="#020617" stroke="#475569" stroke-width="1.5"/>
<!-- Socket holes -->
<circle cx="25" cy="40" r="3.5" fill="#10b981"/>
<circle cx="12" cy="48" r="2.5" fill="#f43f5e"/>
<circle cx="38" cy="48" r="2.5" fill="#94a3b8"/>
<text x="5" y="70" fill="#e2e8f0" font-size="8">Socket 1</text>
</g>
<!-- Appliance 2: Electric Bulb with Switch (x = 400) -->
<g transform="translate(385, 35)">
<!-- Live tap with switch -->
<line x1="15" y1="60" x2="15" y2="45" stroke="#f43f5e" stroke-width="2"/>
<circle cx="15" cy="60" r="3" fill="#f43f5e"/>
<!-- Switch -->
<circle cx="15" cy="45" r="2" fill="#fbbf24"/>
<line x1="15" y1="45" x2="22" y2="38" stroke="#fbbf24" stroke-width="2"/>
<circle cx="25" cy="38" r="2" fill="#fbbf24"/>
<line x1="25" y1="38" x2="25" y2="28" stroke="#f43f5e" stroke-width="2"/>
<!-- Bulb -->
<circle cx="25" cy="20" r="8" fill="#020617" stroke="#fbbf24" stroke-width="1.5"/>
<path d="M 21 21 C 21 16 29 16 29 21" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- Neutral return -->
<line x1="25" y1="12" x2="35" y2="12" stroke="#94a3b8" stroke-width="2"/>
<line x1="35" y1="12" x2="35" y2="105" stroke="#94a3b8" stroke-width="2"/>
<circle cx="35" cy="105" r="3" fill="#94a3b8"/>
<text x="12" y="75" fill="#e2e8f0" font-size="8">Lamp</text>
</g>
<!-- Appliance 3: Metallic Geyser with Earth Connection (x = 475) -->
<g transform="translate(460, 20)">
<!-- Earth to metallic body -->
<line x1="25" y1="15" x2="25" y2="25" stroke="#10b981" stroke-width="2"/>
<circle cx="25" cy="15" r="3" fill="#10b981"/>
<!-- Geyser body -->
<rect x="5" y="25" width="40" height="42" rx="4" fill="#0f172a" stroke="#10b981" stroke-width="1.8"/>
<text x="12" y="48" fill="#10b981" font-size="8" font-weight="bold">Geyser</text>
<!-- Heating element inside -->
<path d="M 12 55 L 18 52 L 24 58 L 30 52 L 36 55" fill="none" stroke="#f43f5e" stroke-width="1.5"/>
<!-- Live and neutral feeds -->
<line x1="12" y1="75" x2="12" y2="67" stroke="#f43f5e" stroke-width="2"/>
<circle cx="12" cy="75" r="3" fill="#f43f5e"/>
<line x1="38" y1="120" x2="38" y2="67" stroke="#94a3b8" stroke-width="2"/>
<circle cx="38" cy="120" r="3" fill="#94a3b8"/>
<text x="5" y="80" fill="#e2e8f0" font-size="8">15A Load</text>
</g>
<!-- Footer Technical Annotation -->
<text x="80" y="185" fill="#34d399" font-size="10" font-weight="bold">Key Safety Rule: Switches and Fuses are ALWAYS wired in the LIVE wire (Red)!</text>
</svg>`,
  },
};

/* ==========================================================================
   2. MASTER PHYSICS ENTRIES (24 HIGH-YIELD ENTRIES FOR CLASS X CH 4)
   ========================================================================== */
export const CLASS10_CH4_ENTRIES: PhysicsEntry[] = [


  {
    id: 'x-4-not-1',
    classLevel: 'X',
    chapterNum: 4,
    category: 'derivations',
    title: 'Magnetic Field, Compass Alignment & Properties of Field Lines',
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 8× (2024, 2023, 2020)',
    content: `[STATEMENT]
**Magnetic Field & Field Lines:**
1. **Magnetic Field ($\\vec{B}$):** The space or region surrounding a magnet or a current-carrying conductor in which its magnetic force can be detected by another magnet or magnetic material.
   - **Vector Quantity:** Magnetic field has both **magnitude** and **direction**.
   - **SI Unit:** **Tesla ($\\text{T}$)**.
   - **Oersted's Historical Discovery (1820):** Hans Christian Oersted discovered that an electric current flowing through a metallic wire produces a magnetic field in the surrounding space, causing a nearby magnetic compass needle to deflect.
2. **Magnetic Field Lines:** Imaginary continuous visual curves used to represent the direction and relative strength of a magnetic field:
   - The direction of a magnetic field line at any point is taken to be the direction in which the **North pole of a magnetic compass needle points**.
   - By convention, field lines **emerge from the North pole ($N$)** and **merge at the South pole ($S$)** outside the magnet.
   - Inside the magnet, the direction of field lines is **from its South pole ($S$) to its North pole ($N$)**.
   - Therefore, magnetic field lines are **closed and continuous loops**.

---

### Bar Magnet Field Pattern & Compass Needle Alignment Gallery
<div class="my-6 not-prose max-w-2xl mx-auto">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Magnetic Field Lines Around a Bar Magnet</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">NCERT Fig. 12.4</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-mag-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f43f5e"/>
</marker>
<marker id="arr-mag-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-mag-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#e2e8f0"/>
</marker>
</defs>
<!-- External Magnetic Field Lines (Upper Symmetrical Loops N -> S) -->
<!-- Loop 1 (tight) -->
<path d="M 170 85 C 150 40 270 40 250 85" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="51" x2="215" y2="51" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 2 (medium) -->
<path d="M 155 88 C 120 18 300 18 265 88" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="36" x2="215" y2="36" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 3 (wide) -->
<path d="M 140 92 C 80 -8 340 -8 280 92" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="20" x2="215" y2="20" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- External Magnetic Field Lines (Lower Symmetrical Loops N -> S) -->
<!-- Loop 1 (tight) -->
<path d="M 170 115 C 150 160 270 160 250 115" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="149" x2="215" y2="149" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 2 (medium) -->
<path d="M 155 112 C 120 182 300 182 265 112" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="164" x2="215" y2="164" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Loop 3 (wide) -->
<path d="M 140 108 C 80 208 340 208 280 108" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="205" y1="180" x2="215" y2="180" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Far Pole Emerging Rays (Left N pole: diverging outwards) -->
<path d="M 140 100 L 20 100" fill="none" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 142 95 C 100 85 50 60 25 45" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="60" y1="67" x2="45" y2="58" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 142 105 C 100 115 50 140 25 155" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="60" y1="133" x2="45" y2="142" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Far Pole Entering Rays (Right S pole: converging inwards) -->
<path d="M 400 100 L 280 100" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="360" y1="100" x2="340" y2="100" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 395 45 C 370 60 320 85 278 95" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="365" y1="63" x2="345" y2="74" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<path d="M 395 155 C 370 140 320 115 278 105" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="365" y1="137" x2="345" y2="126" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Bar Magnet Body -->
<rect x="140" y="85" width="70" height="30" fill="#f43f5e" rx="3"/>
<rect x="210" y="85" width="70" height="30" fill="#0284c7" rx="3"/>
<line x1="210" y1="85" x2="210" y2="115" stroke="#0f172a" stroke-width="2"/>
<text x="170" y="105" fill="#ffffff" font-size="14" font-weight="bold">N</text>
<text x="240" y="105" fill="#ffffff" font-size="14" font-weight="bold">S</text>
<!-- Inside Magnet: Field lines S -> N (Continuous Closed Curves) -->
<line x1="270" y1="94" x2="150" y2="94" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
<line x1="270" y1="106" x2="150" y2="106" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
<line x1="215" y1="94" x2="205" y2="94" stroke="#ffffff" stroke-width="1.5" marker-end="url(#arr-mag-w)"/>
<line x1="215" y1="106" x2="205" y2="106" stroke="#ffffff" stroke-width="1.5" marker-end="url(#arr-mag-w)"/>
<!-- Compass Needle at x=210, y=36 -->
<g transform="translate(210, 36)">
<circle cx="0" cy="0" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"/>
<polygon points="0,-7 3,0 -3,0" fill="#f43f5e"/>
<polygon points="0,7 3,0 -3,0" fill="#38bdf8"/>
<circle cx="0" cy="0" r="1.5" fill="#ffffff"/>
</g>
<text x="225" y="40" fill="#fbbf24" font-size="9" font-weight="bold">Compass Needle</text>
<!-- Text Callouts -->
<text x="25" y="24" fill="#38bdf8" font-size="9.5" font-weight="bold">Outside: N → S</text>
<text x="160" y="133" fill="#ffffff" font-size="9" font-weight="bold">Inside Magnet: S → N (Closed Loops)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Closed Loops:</span> <span class="text-slate-100">Field lines emerge from North (N) and merge at South (S) outside; travel S → N inside</span></div>
<div><span class="text-slate-400 font-semibold">Relative Strength:</span> <span class="text-slate-100">Degree of line crowding indicates field strength; strongest near the magnetic poles</span></div>
<div><span class="text-slate-400 font-semibold">Non-Intersection:</span> <span class="text-slate-100">Two lines never cross because a compass needle can only point in one unique direction</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**4 Board-Tested Properties of Magnetic Field Lines & Contradiction Proof:**
1. **Closed Continuous Curves:** Field lines do not have discrete starting or ending points. They travel $N \\to S$ in the surrounding medium and continue $S \\to N$ through the interior of the magnetic body.
2. **Direction Given by Tangent:** The tangent drawn to a magnetic field line at any given point indicates the exact direction of the magnetic field vector ($\\vec{B}$) at that point.
3. **Crowding Represents Field Strength:** The relative strength of the magnetic field is shown by the degree of closeness (crowding) of the field lines:
   - Field lines are densely packed near the magnetic poles, indicating a **strong magnetic field**.
   - Field lines spread far apart in regions where the magnetic field is **weak**.
4. **Rigorous Proof of Why Two Magnetic Field Lines NEVER Intersect:**
   - **Proof by Contradiction:** Suppose two magnetic field lines could intersect at a point $P$.
   - The direction of the magnetic field at any point is indicated by the direction of the compass needle placed at that point.
   - If two lines crossed at $P$, tangents drawn along both intersecting curves would define **two distinct directions** for the magnetic field at that single point.
   - This would mean that a compass needle placed at $P$ would have to point in **two different directions simultaneously**, which is physically impossible!
   - Hence, two magnetic field lines can never intersect each other.
[/DERIVATION]

[RESULT]
| Property of Field Lines | Physical Significance | Key Exam Rule |
| :--- | :--- | :--- |
| **Direction Outside Magnet** | North pole ($N$) $\\to$ South pole ($S$) | Convention based on free $N$-pole motion |
| **Direction Inside Magnet** | South pole ($S$) $\\to$ North pole ($N$) | Enforces closed, continuous loops |
| **Line Spacing / Density** | Crowded near poles, sparse far away | Line crowding $\\propto$ Field strength ($B$) |
| **Non-Intersection Rule** | Never cross or touch each other | Unique field vector at every space coordinate |
[/RESULT]

[TIP]
**High-Yield Assertion-Reason Alert:**
- **Assertion:** Magnetic field lines are continuous closed loops.
- **Reason:** Isolated magnetic monopoles (a standalone North or South pole) do not exist in nature; magnets always exist as dipoles ($N-S$).
Both statements are true, and the Reason correctly explains the Assertion!
[/TIP]`,
  },

  {
    id: 'x-4-not-2',
    classLevel: 'X',
    chapterNum: 4,
    category: 'derivations',
    title: 'Magnetic Field Due to a Straight Current-Carrying Conductor & Right-Hand Thumb Rule',
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 9× (2024, 2022, 2019)',
    content: `[STATEMENT]
**Magnetic Field Pattern Around a Straight Wire:**
When an electric current passes through a straight metallic conductor:
1. **Geometric Pattern:** The magnetic field lines form **concentric circles** centered on the wire, lying in planes perpendicular to the conductor.
2. **Dependence on Current ($I$):** The magnitude of the magnetic field ($B$) at any point is directly proportional to the current flowing through the wire:
   $$B \\propto I$$
   *(Increasing the current causes the magnetic field lines to become more densely crowded and increases the deflection of a nearby compass needle).*
3. **Dependence on Radial Distance ($r$):** The magnitude of the magnetic field ($B$) is inversely proportional to the perpendicular distance from the wire:
   $$B \\propto \\frac{1}{r}$$
   *(As we move farther from the wire, the concentric field circles become larger and more widely spaced, indicating a weaker field).*

Combining both physical dependencies gives the Biot-Savart proportionality:
$$B \\propto \\frac{I}{r}$$

---

### Straight Conductor Field Geometry & Vector Notation Gallery
<div class="my-6 not-prose max-w-2xl mx-auto">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Magnetic Field Due to a Straight Current-Carrying Conductor</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Right-Hand Thumb Rule</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-str-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
<marker id="arr-str-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Horizontal Cardboard Plane (Perspective Polygon) -->
<polygon points="60,140 140,65 360,65 280,140" fill="#0f172a" stroke="#475569" stroke-width="2"/>
<text x="75" y="85" fill="#64748b" font-size="10" font-weight="bold">Horizontal Cardboard</text>
<!-- Lower Vertical Wire (Below Cardboard) -->
<line x1="210" y1="190" x2="210" y2="105" stroke="#f59e0b" stroke-width="4"/>
<line x1="210" y1="175" x2="210" y2="145" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-str-w)"/>
<!-- Concentric Circular Magnetic Field Lines (Ellipses in Perspective) -->
<!-- Outer Ellipse (rx=95, ry=30) -->
<ellipse cx="210" cy="102" rx="95" ry="30" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2"/>
<line x1="210" y1="132" x2="225" y2="132" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<line x1="210" y1="72" x2="195" y2="72" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Middle Ellipse (rx=65, ry=21) -->
<ellipse cx="210" cy="102" rx="65" ry="21" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="210" y1="123" x2="225" y2="123" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<line x1="210" y1="81" x2="195" y2="81" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-mag-b)"/>
<!-- Inner Ellipse (rx=35, ry=12) - Denser Field Near Wire -->
<ellipse cx="210" cy="102" rx="35" ry="12" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
<line x1="210" y1="114" x2="223" y2="114" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<line x1="210" y1="90" x2="197" y2="90" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<!-- Piercing Point Hole -->
<ellipse cx="210" cy="102" rx="6" ry="3" fill="#020617" stroke="#f59e0b" stroke-width="1.5"/>
<!-- Upper Vertical Wire (Above Cardboard) -->
<line x1="210" y1="102" x2="210" y2="15" stroke="#f59e0b" stroke-width="4"/>
<line x1="210" y1="65" x2="210" y2="35" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-str-w)"/>
<text x="218" y="30" fill="#fbbf24" font-size="12" font-weight="bold">Current I ↑</text>
<!-- Right-Hand Thumb Rule Callout Box -->
<rect x="290" y="10" width="120" height="52" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
<text x="298" y="25" fill="#38bdf8" font-size="9" font-weight="bold">Right-Hand Thumb Rule:</text>
<text x="298" y="38" fill="#e2e8f0" font-size="8.5">Thumb = Current I (Up)</text>
<text x="298" y="51" fill="#34d399" font-size="8.5">Fingers = B (Anti-Clockwise)</text>
<!-- Corner Legend: Dot vs Cross Notation -->
<rect x="15" y="145" width="135" height="46" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
<circle cx="32" cy="160" r="7" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
<circle cx="32" cy="160" r="2.5" fill="#38bdf8"/>
<text x="44" y="163" fill="#38bdf8" font-size="9" font-weight="bold">⊙ Out of Page</text>
<circle cx="32" cy="178" r="7" fill="#020617" stroke="#f43f5e" stroke-width="1.5"/>
<line x1="28" y1="174" x2="36" y2="182" stroke="#f43f5e" stroke-width="1.5"/>
<line x1="36" y1="174" x2="28" y2="182" stroke="#f43f5e" stroke-width="1.5"/>
<text x="44" y="181" fill="#f43f5e" font-size="9" font-weight="bold">⊗ Into Page</text>
<!-- Proportionality Note -->
<text x="175" y="185" fill="#34d399" font-size="10" font-weight="bold">B ∝ I  and  B ∝ 1/r (Crowded lines = Stronger field)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Field Pattern:</span> <span class="text-slate-100">Concentric circles centered on the wire in planes perpendicular to the conductor</span></div>
<div><span class="text-slate-400 font-semibold">Scaling Laws:</span> <span class="text-slate-100">Field strength B ∝ I (current) and B ∝ 1/r (inversely proportional to radial distance)</span></div>
<div><span class="text-slate-400 font-semibold">Rule & Notation:</span> <span class="text-slate-100">Thumb = Current; Fingers curl = B. ⊙ = Current out of page; ⊗ = Current into page</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**Directional Rules & Standard Vector Notations:**
1. **Maxwell's Right-Hand Thumb Rule:**
   - **Statement:** Imagine grasping the straight current-carrying conductor in your **right hand** such that your outstretched **thumb points in the direction of electric current**. Then, the **curl of your fingers** encirling the wire indicates the **direction of the magnetic field lines**.
2. **Maxwell's Corkscrew Rule (Alternative Formulation):**
   - If a right-handed screw is driven in the direction of the electric current, the direction of rotation of the screw head gives the direction of the magnetic field.
3. **Standard Board & Competitive Vector Notations:**
   - **Dot Convention ($\\odot$):** Represents an arrow flying toward the observer $\\implies$ Current or Magnetic Field directed **perpendicularly OUT OF the plane of the paper**.
   - **Cross Convention ($\\otimes$):** Represents the fletching (tail feathers) of an arrow flying away $\\implies$ Current or Magnetic Field directed **perpendicularly INTO the plane of the paper**.
[/DERIVATION]

[RESULT]
| Parameter / Rule | Formula / Mapping | Physical Consequence |
| :--- | :--- | :--- |
| **Field Proportionality** | $B \\propto \\frac{I}{r}$ | Double current $\\implies 2\\times B$; Double distance $\\implies B/2$ |
| **Right-Hand Thumb** | Thumb = Current ($I$) | Fingers curl = Direction of Field lines ($\\vec{B}$) |
| **Upward Current (↑)** | Viewed from above | **Anti-Clockwise** concentric field circles |
| **Downward Current (↓)** | Viewed from above | **Clockwise** concentric field circles |
| **$\\odot$ (Dot)** | Vector out of page | Counter-clockwise circulation |
| **$\\otimes$ (Cross)** | Vector into page | Clockwise circulation |
[/RESULT]

[TIP]
**Common Student Error in Compass Problems:**
When finding field direction at a point directly **East** or **West** of a vertical wire:
- If current is **Upward (↑)**: At East, field points **North**; at West, field points **South**; at North, field points **West**; at South, field points **East**!
Always sketch the concentric circle and draw the tangent at the observation point!
[/TIP]`,
  },

  {
    id: 'x-4-not-3',
    classLevel: 'X',
    chapterNum: 4,
    category: 'derivations',
    title: 'Magnetic Field Due to a Circular Loop, Solenoid & Electromagnets',
    sourceBadge: 'NCERT Rationalised • Core Derivations',
    pyqTag: 'CBSE 5M • Repeated 8× (2024, 2023, 2021)',
    content: `[STATEMENT]
**Magnetic Field of Loops, Solenoids & Electromagnets:**
1. **Circular Current-Carrying Loop:**
   - At every point of a current-carrying circular loop, the concentric field lines form circles around the wire.
   - As we move toward the center of the loop, the circles become larger and larger until at the center, the field lines appear as **straight, parallel lines perpendicular to the plane of the coil**.
   - Every segment of the wire contributes to the magnetic field at the center in the **same direction**.
   - **Turn Multiplication Law:** If a circular coil has $N$ turns, the field produced is $N$ times as large as that produced by a single turn:
     $$B \\propto N \\frac{I}{R}$$
     *(because current in each circular turn flows in the same direction, so their fields add up constructively).*
2. **The Solenoid:**
   - A coil of many circular turns of insulated copper wire wrapped closely in the shape of a cylinder.
   - **Inside the Solenoid:** The magnetic field lines are **straight, parallel, and equidistant**, which indicates that the magnetic field is **completely uniform** at all points inside.
   - **Outside the Solenoid:** The magnetic field lines curve smoothly from the induced North pole back to the South pole, matching the exact pattern of a **bar magnet**.

---

### Circular Loop, Solenoid Field & Clock-Face Rule Gallery
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Circular Loop & Clock-Face Rule</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">NCERT Fig. 12.8</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-cir-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
<marker id="arr-cir-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
</defs>
<!-- Cardboard Plane in Perspective -->
<polygon points="30,135 90,75 310,75 250,135" fill="#0f172a" stroke="#334155" stroke-width="1.8"/>
<!-- Vertical Circular Loop Wire entering cardboard at x=100 and x=240 -->
<!-- Wire arch above cardboard -->
<path d="M 100 105 C 100 20 240 20 240 105" fill="none" stroke="#f59e0b" stroke-width="3.5"/>
<!-- Current arrows on loop -->
<line x1="100" y1="75" x2="100" y2="55" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arr-cir-y)"/>
<line x1="240" y1="55" x2="240" y2="75" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arr-cir-y)"/>
<!-- Field lines around Left Wire (x=100) - Anti-Clockwise -->
<ellipse cx="100" cy="105" rx="16" ry="7" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<ellipse cx="100" cy="105" rx="32" ry="14" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<!-- Field lines around Right Wire (x=240) - Clockwise -->
<ellipse cx="240" cy="105" rx="16" ry="7" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<ellipse cx="240" cy="105" rx="32" ry="14" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
<!-- Centre of Loop: Straight, parallel perpendicular field line -->
<line x1="170" y1="165" x2="170" y2="35" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arr-cir-b)"/>
<text x="180" y="48" fill="#38bdf8" font-size="9.5" font-weight="bold">B at Centre (Straight &amp; Uniform)</text>
<!-- Lower Wire Legs connecting to battery below -->
<line x1="100" y1="105" x2="100" y2="165" stroke="#f59e0b" stroke-width="3.5"/>
<line x1="240" y1="105" x2="240" y2="165" stroke="#f59e0b" stroke-width="3.5"/>
<!-- Clock-Face Rule Panel on Right (x: 320 to 410) -->
<rect x="320" y="15" width="92" height="170" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
<text x="326" y="32" fill="#fbbf24" font-size="9" font-weight="bold">CLOCK-FACE RULE</text>
<!-- South Pole (Clockwise Current) -->
<circle cx="366" cy="68" r="22" fill="#020617" stroke="#f43f5e" stroke-width="2"/>
<text x="360" y="74" fill="#f43f5e" font-size="18" font-weight="bold">S</text>
<!-- Arrows on tips of S -->
<path d="M 358 53 L 366 53" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-mag-r)"/>
<path d="M 374 83 L 366 83" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-mag-r)"/>
<text x="330" y="102" fill="#f43f5e" font-size="8.5" font-weight="bold">Clockwise = South (S)</text>
<!-- North Pole (Anti-Clockwise Current) -->
<circle cx="366" cy="140" r="22" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
<text x="359" y="146" fill="#38bdf8" font-size="18" font-weight="bold">N</text>
<!-- Arrows on tips of N -->
<path d="M 358 152 L 358 144" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<path d="M 374 128 L 374 136" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-mag-b)"/>
<text x="325" y="174" fill="#38bdf8" font-size="8.5" font-weight="bold">Anti-Clockwise = North (N)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Central Field:</span> <span class="text-slate-100">Curved circular rings straighten into parallel perpendicular lines at loop center</span></div>
<div><span class="text-slate-400 font-semibold">Clock-Face Rule:</span> <span class="text-slate-100">Clockwise current gives South (S) face; Anti-clockwise current gives North (N) face</span></div>
<div><span class="text-slate-400 font-semibold">Turn Scaling:</span> <span class="text-slate-100">B ∝ N (A coil with N turns produces N times the magnetic field of a single turn)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Solenoid (Uniform Magnetic Field Inside)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">NCERT Fig. 12.10</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-sol-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-sol-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
</defs>
<!-- Outside Return Field Loops (N on right -> S on left) -->
<!-- Top Outer Loop -->
<path d="M 330 90 C 370 20 70 20 110 90" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="225" y1="36" x2="215" y2="36" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-sol-b)"/>
<!-- Bottom Outer Loop -->
<path d="M 330 110 C 370 180 70 180 110 110" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="225" y1="164" x2="215" y2="164" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-sol-b)"/>
<!-- UNIFORM PARALLEL FIELD LINES INSIDE SOLENOID -->
<line x1="90" y1="88" x2="350" y2="88" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="210" y1="88" x2="230" y2="88" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-sol-b)"/>
<line x1="80" y1="100" x2="360" y2="100" stroke="#38bdf8" stroke-width="2.2"/>
<line x1="210" y1="100" x2="230" y2="100" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#arr-sol-b)"/>
<line x1="90" y1="112" x2="350" y2="112" stroke="#38bdf8" stroke-width="1.8"/>
<line x1="210" y1="112" x2="230" y2="112" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-sol-b)"/>
<!-- Solenoid Coils (Helical loops drawn from x=110 to x=330) -->
<!-- Loop 1 to 7 -->
<path d="M 115 125 C 105 125 105 75 125 75 C 145 75 145 125 125 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 145 125 C 135 125 135 75 155 75 C 175 75 175 125 155 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 175 125 C 165 125 165 75 185 75 C 205 75 205 125 185 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 205 125 C 195 125 195 75 215 75 C 235 75 235 125 215 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 235 125 C 225 125 225 75 245 75 C 265 75 265 125 245 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 265 125 C 255 125 255 75 275 75 C 295 75 295 125 275 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 295 125 C 285 125 285 75 305 75 C 325 75 325 125 305 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<path d="M 325 125 C 315 125 315 75 335 75 C 345 75 345 100 335 125" fill="none" stroke="#f59e0b" stroke-width="3"/>
<!-- Induced Pole Labels -->
<rect x="75" y="85" width="28" height="30" rx="4" fill="#0284c7"/>
<text x="83" y="105" fill="#ffffff" font-size="13" font-weight="bold">S</text>
<rect x="337" y="85" width="28" height="30" rx="4" fill="#f43f5e"/>
<text x="344" y="105" fill="#ffffff" font-size="13" font-weight="bold">N</text>
<!-- External Circuit: Connecting wires, Battery & Key -->
<line x1="115" y1="125" x2="115" y2="175" stroke="#94a3b8" stroke-width="2"/>
<line x1="335" y1="125" x2="335" y2="175" stroke="#94a3b8" stroke-width="2"/>
<line x1="115" y1="175" x2="180" y2="175" stroke="#94a3b8" stroke-width="2"/>
<line x1="260" y1="175" x2="335" y2="175" stroke="#94a3b8" stroke-width="2"/>
<!-- Battery -->
<g transform="translate(185, 163)">
<line x1="0" y1="12" x2="12" y2="12" stroke="#94a3b8" stroke-width="2"/>
<line x1="12" y1="2" x2="12" y2="22" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="18" y1="6" x2="18" y2="18" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="18" y1="12" x2="26" y2="12" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="26" y1="2" x2="26" y2="22" stroke="#38bdf8" stroke-width="2.5"/>
<line x1="32" y1="6" x2="32" y2="18" stroke="#f43f5e" stroke-width="3.5"/>
<line x1="32" y1="12" x2="44" y2="12" stroke="#94a3b8" stroke-width="2"/>
<text x="6" y="0" fill="#38bdf8" font-size="9" font-weight="bold">+</text>
<text x="36" y="2" fill="#f43f5e" font-size="9" font-weight="bold">−</text>
</g>
<!-- Key -->
<g transform="translate(235, 163)">
<circle cx="10" cy="12" r="2.5" fill="#38bdf8"/>
<path d="M 4 5 C 1 9 1 15 4 19" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>
<path d="M 16 5 C 19 9 19 15 16 19" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>
</g>
<!-- Central Badge Inside Solenoid -->
<rect x="155" y="52" width="130" height="20" rx="4" fill="#0f172a" stroke="#34d399" stroke-width="1"/>
<text x="162" y="66" fill="#34d399" font-size="9" font-weight="bold">UNIFORM FIELD INSIDE</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Inside Solenoid:</span> <span class="text-slate-100">Straight, parallel, equidistant field lines indicating completely UNIFORM field</span></div>
<div><span class="text-slate-400 font-semibold">Outside Solenoid:</span> <span class="text-slate-100">Field geometry is identically equivalent to that of a bar magnet</span></div>
<div><span class="text-slate-400 font-semibold">Electromagnet:</span> <span class="text-slate-100">Inserting a soft-iron core inside multiplies field strength thousands of times</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**1. The Clock-Face Rule (Determining Magnetic Polarity):**
Looking directly at the face of a circular loop or solenoid:
- **South Pole ($S$):** If the electric current flows in a **Clockwise** direction, that face behaves as a **Magnetic South pole**.
  *(Mnemonic: The two extremities of the letter $S$ terminate in arrows showing clockwise rotation).*
- **North Pole ($N$):** If the electric current flows in an **Anti-Clockwise** direction, that face behaves as a **Magnetic North pole**.
  *(Mnemonic: The two extremities of the letter $N$ terminate in arrows showing anti-clockwise rotation).*

---

**2. Electromagnets vs. Permanent Magnets:**
- **Construction of an Electromagnet:** A strong magnetic field produced inside a solenoid can be used to magnetise a piece of magnetic material, like a **soft-iron rod**, placed inside the coil. Such a magnet is called an **electromagnet**.
- **Why Soft Iron is Strictly Used:**
  - Soft iron has **high magnetic permeability** (gains intense magnetisation readily).
  - Soft iron has **low retentivity** (loses its magnetisation almost instantly when the current is switched off).
  - If steel were used, it would retain its magnetism permanently and could not be switched off!
- **3 Decisive Advantages of Electromagnets over Permanent Magnets:**
  1. **Controllable Magnetism:** An electromagnet can be turned ON or OFF at will simply by closing or opening the switch.
  2. **Adjustable Field Strength:** Its magnetic strength can be easily increased or decreased by altering the electric current ($I$) or number of turns ($N$).
  3. **Reversible Polarity:** The North and South poles can be interchanged instantly by reversing the direction of current.
[/DERIVATION]

[RESULT]
| Feature | Electromagnet | Permanent Bar Magnet |
| :--- | :--- | :--- |
| **Core Material** | Soft-iron core | Carbon steel / Alnico / NdFeB alloy |
| **Magnetic State** | Temporary (magnetic only while current flows) | Permanent (retains magnetism indefinitely) |
| **Magnetic Strength** | Easily adjustable and extremely strong | Fixed and relatively weak |
| **Polarity Control** | Readily reversed by flipping current direction | Fixed poles cannot be swapped |
| **Primary Uses** | Cranes (scrap lifting), Electric bells, Maglev trains | Magnetic compasses, Fridge door gaskets |
[/RESULT]

[TIP]
**Solenoid Uniform Field Rule:**
Remember: Inside a long current-carrying solenoid, the magnetic field is **UNIFORM** (same magnitude and same direction at every interior point). NCERT questions frequently ask: *"The magnetic field inside a long straight solenoid-carrying current is..."* The correct answer is always: **"is the same at all points"**!
[/TIP]`,
  },

  {
    id: 'x-4-not-4',
    classLevel: 'X',
    chapterNum: 4,
    category: 'derivations',
    title: "Force on a Current-Carrying Conductor in a Magnetic Field & Fleming's Left-Hand Rule",
    sourceBadge: 'NCERT Rationalised • Core Derivations',
    pyqTag: 'CBSE 3M/5M • Repeated 9× (2024, 2023, 2022)',
    content: `[STATEMENT]
**Force on a Current-Carrying Conductor in a Magnetic Field:**
French physicist André-Marie Ampère suggested that if an electric current produces a magnetic field that exerts a force on a magnet, then the magnet must also exert an equal and opposite mechanical force on the current-carrying conductor (Newton's Third Law).

1. **The Kicking-Wire Experiment:**
   - A small aluminium rod $AB$ is suspended horizontally between the poles of a strong horseshoe magnet with North pole below and South pole above (magnetic field directed vertically upwards).
   - When a current is passed through rod $AB$ from $B$ to $A$, the rod is observed to **deflect mechanically (kick) to the left**.
   - If the current direction is reversed (from $A$ to $B$), the rod deflects in the opposite direction (to the right).
   - If the magnetic field is reversed (interchanging magnet poles), the direction of displacement also reverses.
2. **Magnitude of the Magnetic Force ($F$):**
   The mechanical force experienced by a conductor of length $L$ carrying current $I$ in a magnetic field $B$ depends on:
   $$F \\propto B \\cdot I \\cdot L \\cdot \\sin\\theta$$
   - **Maximum Force:** Occurs when the conductor is placed **perpendicular to the magnetic field** ($\\theta = 90^{\\circ}$, $\\sin 90^{\\circ} = 1$):
     $$F_{\\text{max}} = B I L$$
   - **Zero Force:** Occurs when the conductor is placed **parallel or antiparallel to the magnetic field** ($\\theta = 0^{\\circ}$ or $180^{\\circ}$, $\\sin\\theta = 0$):
     $$F = 0$$

---

### Kicking-Wire Experiment & Fleming's Left-Hand Rule Gallery
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Force on Current-Carrying Conductor</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Kicking-Wire Experiment</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-for-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
</marker>
<marker id="arr-for-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-for-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
</defs>
<!-- Horseshoe Magnet Structure (Perspective) -->
<!-- Top Arm: South Pole S (Blue) -->
<path d="M 120 40 L 260 40 L 280 60 L 140 60 Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
<text x="195" y="55" fill="#ffffff" font-size="13" font-weight="bold">S Pole</text>
<!-- Back U-bend -->
<path d="M 120 40 L 120 150 L 140 170 L 140 60 Z" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
<!-- Bottom Arm: North Pole N (Red) -->
<path d="M 120 150 L 260 150 L 280 170 L 140 170 Z" fill="#f43f5e" stroke="#f87171" stroke-width="1.5"/>
<text x="195" y="166" fill="#ffffff" font-size="13" font-weight="bold">N Pole</text>
<!-- Magnetic Field B Lines (Vertical Upwards from N to S) -->
<line x1="170" y1="145" x2="170" y2="68" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr-for-b)"/>
<line x1="210" y1="145" x2="210" y2="68" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#arr-for-b)"/>
<line x1="250" y1="145" x2="250" y2="68" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr-for-b)"/>
<text x="216" y="85" fill="#38bdf8" font-size="10" font-weight="bold">B ↑</text>
<!-- Suspended Aluminium Rod AB (Horizontal) -->
<!-- Suspension wires from stand above -->
<line x1="140" y1="10" x2="160" y2="105" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="280" y1="10" x2="260" y2="105" stroke="#94a3b8" stroke-width="1.5"/>
<!-- Rod Body -->
<rect x="150" y="100" width="120" height="10" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="135" y="109" fill="#fbbf24" font-size="11" font-weight="bold">A</text>
<text x="275" y="109" fill="#fbbf24" font-size="11" font-weight="bold">B</text>
<!-- Current Arrow on Rod (from B to A) -->
<line x1="240" y1="105" x2="180" y2="105" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-for-y)"/>
<text x="200" y="122" fill="#fbbf24" font-size="9.5" font-weight="bold">Current I (B → A)</text>
<!-- Resulting Magnetic Force Vector F (Displacement to Left) -->
<line x1="150" y1="105" x2="60" y2="105" stroke="#34d399" stroke-width="3.5" marker-end="url(#arr-for-g)"/>
<rect x="40" y="118" width="95" height="36" rx="5" fill="#0f172a" stroke="#34d399" stroke-width="1.2"/>
<text x="46" y="132" fill="#34d399" font-size="9.5" font-weight="bold">FORCE (F)</text>
<text x="46" y="146" fill="#e2e8f0" font-size="8.5">Rod kicks to Left</text>
<!-- Kicking Wire Experiment Summary Callout -->
<rect x="300" y="10" width="112" height="68" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
<text x="306" y="24" fill="#fbbf24" font-size="9" font-weight="bold">Force Factors:</text>
<text x="306" y="38" fill="#e2e8f0" font-size="8.5">• F ∝ B (Magnet)</text>
<text x="306" y="50" fill="#e2e8f0" font-size="8.5">• F ∝ I (Current)</text>
<text x="306" y="62" fill="#e2e8f0" font-size="8.5">• F ∝ L (Length)</text>
<text x="306" y="74" fill="#34d399" font-size="8.5">Max at 90° (I ⊥ B)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Kicking Effect:</span> <span class="text-slate-100">Aluminium rod AB suspended in horseshoe magnet experiences mechanical force</span></div>
<div><span class="text-slate-400 font-semibold">Dependence:</span> <span class="text-slate-100">Force increases with current I, magnetic field strength B, and rod length L</span></div>
<div><span class="text-slate-400 font-semibold">Angle Factor:</span> <span class="text-slate-100">Maximum force when conductor is perpendicular to field (I ⊥ B); zero when parallel</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Fleming's Left-Hand Rule (F-B-I)</span>
<span class="text-[10px] font-semibold bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded-full">Core Board Rule</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-fl-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/>
</marker>
<marker id="arr-fl-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
</marker>
<marker id="arr-fl-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
</marker>
</defs>
<!-- 3D Orthogonal Vector Origin at (160, 130) -->
<!-- 1. THUMB: Force / Motion F (Vertical Upwards) -->
<line x1="160" y1="130" x2="160" y2="25" stroke="#34d399" stroke-width="4" marker-end="url(#arr-fl-g)"/>
<rect x="85" y="15" width="65" height="32" rx="4" fill="#0f172a" stroke="#34d399" stroke-width="1.2"/>
<text x="92" y="28" fill="#34d399" font-size="10" font-weight="bold">THUMB</text>
<text x="92" y="41" fill="#e2e8f0" font-size="9">Force (F)</text>
<!-- 2. FOREFINGER: Magnetic Field B (Horizontal Right) -->
<line x1="160" y1="130" x2="305" y2="130" stroke="#38bdf8" stroke-width="4" marker-end="url(#arr-fl-b)"/>
<rect x="312" y="115" width="98" height="32" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
<text x="318" y="128" fill="#38bdf8" font-size="10" font-weight="bold">FOREFINGER</text>
<text x="318" y="141" fill="#e2e8f0" font-size="9">Field (B)</text>
<!-- 3. MIDDLE FINGER: Current I (Diagonal Forward / Left) -->
<line x1="160" y1="130" x2="80" y2="175" stroke="#fbbf24" stroke-width="4" marker-end="url(#arr-fl-y)"/>
<rect x="15" y="160" width="105" height="32" rx="4" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
<text x="21" y="173" fill="#fbbf24" font-size="10" font-weight="bold">MIDDLE FINGER</text>
<text x="21" y="186" fill="#e2e8f0" font-size="9">Current (I)</text>
<!-- 90 Degree Angle Square Markers -->
<!-- Between Thumb (y) and Forefinger (x) -->
<path d="M 160 112 L 178 112 L 178 130" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
<circle cx="169" cy="121" r="1.5" fill="#e2e8f0"/>
<!-- Between Thumb (y) and Middle Finger (z) -->
<path d="M 160 114 L 144 123 L 144 139" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>
<!-- Between Forefinger (x) and Middle Finger (z) -->
<path d="M 174 130 L 164 136 L 150 136" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>
<!-- Memory Device Badge (F - B - I) -->
<rect x="235" y="25" width="170" height="75" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"/>
<text x="245" y="44" fill="#fbbf24" font-size="11" font-weight="bold">MNEMONIC: "F – B – I"</text>
<text x="245" y="60" fill="#34d399" font-size="9.5" font-weight="bold">F = Force (Thumb)</text>
<text x="245" y="74" fill="#38bdf8" font-size="9.5" font-weight="bold">B = Field (Forefinger)</text>
<text x="245" y="88" fill="#fbbf24" font-size="9.5" font-weight="bold">I = Current (Middle finger)</text>
<!-- Critical Warning Footer -->
<text x="135" y="188" fill="#f87171" font-size="9" font-weight="bold">Note: Current I is OPPOSITE to electron velocity!</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Thumb (F):</span> <span class="text-slate-100">Direction of Force / Mechanical Motion of the conductor</span></div>
<div><span class="text-slate-400 font-semibold">Forefinger (B):</span> <span class="text-slate-100">Direction of the Magnetic Field (North to South)</span></div>
<div><span class="text-slate-400 font-semibold">Middle Finger (I):</span> <span class="text-slate-100">Direction of Conventional Current (opposite to electron velocity)</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**Fleming's Left-Hand Rule:**
The direction of the mechanical force acting on a current-carrying conductor placed in a magnetic field is determined using **Fleming's Left-Hand Rule**:
- **Statement:** Stretch the **thumb, forefinger, and middle finger** of your **left hand** such that they are mutually perpendicular to each other ($90^{circ}$ between each pair):
  1. **Forefinger (First finger):** Points in the direction of the **Magnetic Field ($\\vec{B}$)** (from North to South).
  2. **Middle Finger (Second finger):** Points in the direction of the **Electric Current ($I$)** (conventional positive charge flow).
  3. **Thumb:** Points in the direction of **Motion or Mechanical Force ($\\vec{F}$)** acting on the conductor.

---

**CRITICAL EXAMINATION RULES:**
1. **Mnemonic Device:**
   $$\\mathbf{F} - \\mathbf{B} - \\mathbf{I}$$
   *(Thumb = Force $F$, Forefinger = Field $B$, Middle finger = Current $I$).*
2. **Negative Charge (Electron) Motion Warning:**
   - Electric current is defined as the flow of positive charge.
   - Therefore, if a beam of electrons moves in a given direction, the conventional current $I$ is directed **in the exactly opposite direction**!
   - For a moving charged particle: $F = q v B \\sin\\theta$.
     - Positive charge ($p, \\alpha$): Current $I$ is in the direction of velocity $\\vec{v}$.
     - Negative charge ($e^-$): Current $I$ is **opposite** to velocity $\\vec{v}$.
     - Neutral particle (neutron): Charge $q = 0 \\implies F = 0$ (no magnetic deflection!).
[/DERIVATION]

[RESULT]
| Finger / Vector | Physical Quantity Represented | Standard Direction |
| :--- | :--- | :--- |
| **Thumb** | **Force / Motion ($\\vec{F}$)** | Resulting mechanical displacement |
| **Forefinger** | **Magnetic Field ($\\vec{B}$)** | Directed from North pole $\\to$ South pole |
| **Middle Finger** | **Current ($I$)** | Conventional current (opposite to electron drift) |
| **Angle $\\theta = 90^{\\circ}$** | Maximum force ($F = BIL$) | Conductor placed perpendicular to $\\vec{B}$ |
| **Angle $\\theta = 0^{\\circ}$** | Zero force ($F = 0$) | Conductor placed parallel to $\\vec{B}$ |
[/RESULT]

[TIP]
**Left-Hand vs. Right-Hand Trap:**
Under the CBSE Rationalised 2026-27 syllabus, Fleming's Right-Hand Rule (generator/electromagnetic induction) is officially **DELETED**! You must ONLY use **Fleming's LEFT-Hand Rule** for all magnetic force and particle deflection questions in Class X!
[/TIP]`,
  },

  {
    id: 'x-4-not-5',
    classLevel: 'X',
    chapterNum: 4,
    category: 'derivations',
    title: 'Domestic Electric Circuits, AC vs. DC & Electrical Safety',
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 9× (2024, 2023, 2020)',
    content: `[STATEMENT]
**Domestic Electric Circuits & Power Supply:**
Electricity is supplied to our homes through overhead electric poles or underground cables as an Alternating Current (AC) supply:
- In India, domestic electric mains have a potential difference of **$220\\text{ V}$** and a frequency of **$50\\text{ Hz}$**.
- The power enters the house through three distinct wires:
  1. **Live Wire (Phase Wire):** Carries high potential of **$220\\text{ V}$**. Colour insulation: **Red** (or modern International Brown).
  2. **Neutral Wire:** Maintained at zero potential (**$0\\text{ V}$**). Colour insulation: **Black** (or modern International Light Blue).
     - Potential difference between Live and Neutral wires: $220\\text{ V} - 0\\text{ V} = \\mathbf{220\\text{ V}}$.
  3. **Earth Wire:** Connected to a metallic plate buried deep in the earth near the house. Maintained strictly at ground potential (**$0\\text{ V}$**). Colour insulation: **Green** (or modern Green with yellow stripes).

---

### Standard Domestic Circuit Layout & Distribution Architecture
<div class="my-6 not-prose max-w-3xl mx-auto">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Standard Domestic Electric Circuit (220 V, 50 Hz AC)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">NCERT Fig. 12.13</span>
</div>
<svg viewBox="0 0 540 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-dom-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f43f5e"/>
</marker>
</defs>
<!-- 1. Incoming Power Supply Lines from Electric Pole (x = 20) -->
<!-- Earth Line (Green) -->
<line x1="20" y1="35" x2="160" y2="35" stroke="#10b981" stroke-width="2.5"/>
<circle cx="20" cy="35" r="4" fill="#10b981"/>
<text x="25" y="25" fill="#10b981" font-size="10" font-weight="bold">Earth Wire (E)</text>
<!-- Earth Ground Connection at local consumer end -->
<line x1="50" y1="35" x2="50" y2="70" stroke="#10b981" stroke-width="2"/>
<line x1="40" y1="70" x2="60" y2="70" stroke="#10b981" stroke-width="2.5"/>
<line x1="44" y1="74" x2="56" y2="74" stroke="#10b981" stroke-width="2"/>
<line x1="47" y1="78" x2="53" y2="78" stroke="#10b981" stroke-width="1.5"/>
<text x="65" y="76" fill="#10b981" font-size="8">Local Earth Plate</text>
<!-- Live Line (Red, 220 V) -->
<line x1="20" y1="95" x2="80" y2="95" stroke="#f43f5e" stroke-width="3"/>
<circle cx="20" cy="95" r="4" fill="#f43f5e"/>
<text x="25" y="90" fill="#f43f5e" font-size="10" font-weight="bold">Live Wire (L, 220V)</text>
<!-- Neutral Line (Black / Slate, 0 V) -->
<line x1="20" y1="140" x2="120" y2="140" stroke="#94a3b8" stroke-width="3"/>
<circle cx="20" cy="140" r="4" fill="#94a3b8"/>
<text x="25" y="155" fill="#cbd5e1" font-size="10" font-weight="bold">Neutral Wire (N, 0V)</text>
<!-- 2. Electricity Board's Fuse (in Live wire) -->
<rect x="80" y="85" width="28" height="20" rx="3" fill="#0f172a" stroke="#f43f5e" stroke-width="1.5"/>
<line x1="84" y1="95" x2="104" y2="95" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="2 1"/>
<line x1="108" y1="95" x2="120" y2="95" stroke="#f43f5e" stroke-width="3"/>
<text x="75" y="118" fill="#f43f5e" font-size="8.5" font-weight="bold">Board's Fuse</text>
<!-- 3. Electricity Meter Box -->
<rect x="120" y="75" width="55" height="80" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
<rect x="128" y="85" width="39" height="18" rx="2" fill="#020617" stroke="#64748b" stroke-width="1"/>
<text x="133" y="98" fill="#34d399" font-size="10" font-mono="true">0482</text>
<text x="125" y="120" fill="#38bdf8" font-size="8.5" font-weight="bold">kWh Meter</text>
<line x1="120" y1="95" x2="175" y2="95" stroke="#f43f5e" stroke-width="2.5"/>
<line x1="120" y1="140" x2="175" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
<!-- 4. Distribution Box (Main Switch & Consumer Fuse) -->
<rect x="200" y="65" width="65" height="95" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
<text x="204" y="80" fill="#fbbf24" font-size="8.5" font-weight="bold">Distribution Box</text>
<text x="208" y="92" fill="#94a3b8" font-size="7.5">&amp; Main Switch</text>
<!-- Fuse inside box -->
<rect x="215" y="100" width="35" height="15" rx="2" fill="#020617" stroke="#f43f5e" stroke-width="1.2"/>
<text x="222" y="111" fill="#f43f5e" font-size="8" font-weight="bold">Fuse</text>
<!-- Main switch knife representation -->
<line x1="220" y1="130" x2="245" y2="122" stroke="#e2e8f0" stroke-width="2.5"/>
<!-- Connecting Lines from Meter to Distribution Box -->
<line x1="175" y1="95" x2="200" y2="95" stroke="#f43f5e" stroke-width="2.5"/>
<line x1="175" y1="140" x2="200" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
<!-- 5. Trunk Output Lines Running Across to Appliances (Parallel System) -->
<!-- Earth Trunk (Top, Green) -->
<line x1="160" y1="35" x2="520" y2="35" stroke="#10b981" stroke-width="2.5"/>
<!-- Live Trunk (Middle, Red) -->
<line x1="265" y1="95" x2="520" y2="95" stroke="#f43f5e" stroke-width="2.5"/>
<!-- Neutral Trunk (Bottom, Slate) -->
<line x1="265" y1="140" x2="520" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
<!-- Appliance 1: 3-Pin Socket (x = 320) -->
<g transform="translate(300, 35)">
<!-- Earth tap -->
<line x1="25" y1="0" x2="25" y2="40" stroke="#10b981" stroke-width="2"/>
<circle cx="25" cy="0" r="3" fill="#10b981"/>
<!-- Live tap with switch -->
<line x1="10" y1="60" x2="10" y2="46" stroke="#f43f5e" stroke-width="2"/>
<circle cx="10" cy="60" r="3" fill="#f43f5e"/>
<!-- Neutral tap -->
<line x1="40" y1="105" x2="40" y2="46" stroke="#94a3b8" stroke-width="2"/>
<circle cx="40" cy="105" r="3" fill="#94a3b8"/>
<!-- Socket enclosure -->
<rect x="0" y="32" width="50" height="26" rx="4" fill="#020617" stroke="#475569" stroke-width="1.5"/>
<!-- Socket holes -->
<circle cx="25" cy="40" r="3.5" fill="#10b981"/>
<circle cx="12" cy="48" r="2.5" fill="#f43f5e"/>
<circle cx="38" cy="48" r="2.5" fill="#94a3b8"/>
<text x="5" y="70" fill="#e2e8f0" font-size="8">Socket 1</text>
</g>
<!-- Appliance 2: Electric Bulb with Switch (x = 400) -->
<g transform="translate(385, 35)">
<!-- Live tap with switch -->
<line x1="15" y1="60" x2="15" y2="45" stroke="#f43f5e" stroke-width="2"/>
<circle cx="15" cy="60" r="3" fill="#f43f5e"/>
<!-- Switch -->
<circle cx="15" cy="45" r="2" fill="#fbbf24"/>
<line x1="15" y1="45" x2="22" y2="38" stroke="#fbbf24" stroke-width="2"/>
<circle cx="25" cy="38" r="2" fill="#fbbf24"/>
<line x1="25" y1="38" x2="25" y2="28" stroke="#f43f5e" stroke-width="2"/>
<!-- Bulb -->
<circle cx="25" cy="20" r="8" fill="#020617" stroke="#fbbf24" stroke-width="1.5"/>
<path d="M 21 21 C 21 16 29 16 29 21" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
<!-- Neutral return -->
<line x1="25" y1="12" x2="35" y2="12" stroke="#94a3b8" stroke-width="2"/>
<line x1="35" y1="12" x2="35" y2="105" stroke="#94a3b8" stroke-width="2"/>
<circle cx="35" cy="105" r="3" fill="#94a3b8"/>
<text x="12" y="75" fill="#e2e8f0" font-size="8">Lamp</text>
</g>
<!-- Appliance 3: Metallic Geyser with Earth Connection (x = 475) -->
<g transform="translate(460, 20)">
<!-- Earth to metallic body -->
<line x1="25" y1="15" x2="25" y2="25" stroke="#10b981" stroke-width="2"/>
<circle cx="25" cy="15" r="3" fill="#10b981"/>
<!-- Geyser body -->
<rect x="5" y="25" width="40" height="42" rx="4" fill="#0f172a" stroke="#10b981" stroke-width="1.8"/>
<text x="12" y="48" fill="#10b981" font-size="8" font-weight="bold">Geyser</text>
<!-- Heating element inside -->
<path d="M 12 55 L 18 52 L 24 58 L 30 52 L 36 55" fill="none" stroke="#f43f5e" stroke-width="1.5"/>
<!-- Live and neutral feeds -->
<line x1="12" y1="75" x2="12" y2="67" stroke="#f43f5e" stroke-width="2"/>
<circle cx="12" cy="75" r="3" fill="#f43f5e"/>
<line x1="38" y1="120" x2="38" y2="67" stroke="#94a3b8" stroke-width="2"/>
<circle cx="38" cy="120" r="3" fill="#94a3b8"/>
<text x="5" y="80" fill="#e2e8f0" font-size="8">15A Load</text>
</g>
<!-- Footer Technical Annotation -->
<text x="80" y="185" fill="#34d399" font-size="10" font-weight="bold">Key Safety Rule: Switches and Fuses are ALWAYS wired in the LIVE wire (Red)!</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Three Wires:</span> <span class="text-slate-100">Live (Red/Brown, 220 V), Neutral (Black/Blue, 0 V), Earth (Green/Yellow, Safety)</span></div>
<div><span class="text-slate-400 font-semibold">Safety Architecture:</span> <span class="text-slate-100">Main Fuse & switches are STRICTLY in Live wire; all appliances are connected in PARALLEL</span></div>
<div><span class="text-slate-400 font-semibold">Earthing Role:</span> <span class="text-slate-100">Provides a low-resistance return path to ground, preventing fatal shocks from metallic bodies</span></div>
</div>
</div>
</div>
[/STATEMENT]

[DERIVATION]
**1. Domestic Distribution Architecture & Circuit Types:**
- **Board's Fuse $\\to$ Meter $\\to$ Distribution Box:**
  Power from the mains enters through the **Electricity Board's Fuse** on the Live wire, passes through the **Electric Meter** (which records energy in $\\text{kWh}$), and enters the main **Distribution Box** containing the main double-pole switch and individual branch circuit fuses/MCBs.
- **Two Distinct Domestic Circuit Lines:**
  - **$15\\text{ A}$ Power Circuit:** For high-power heating and cooling appliances (Geysers, Air Conditioners, Electric Irons, Room Heaters, Refrigerators).
  - **$5\\text{ A}$ Lighting Circuit:** For low-power appliances (LED Bulbs, Tube lights, Fans, Televisions, Computers).
- **Parallel Connection of Appliances:** Every domestic appliance is connected in **parallel** across the Live and Neutral lines so that:
  - Each receives the full $220\\text{ V}$ mains voltage.
  - Each operates independently with its own switch in the Live wire.

---

**2. Electrical Hazards: Overloading vs. Short-Circuiting:**
- **Overloading:** Occurs when the total power consumed by appliances operating simultaneously on a circuit exceeds the rated safe current capacity of the supply wires.
  - *Causes:* Connecting too many heavy electrical appliances into a single multi-plug socket, or an unexpected surge in supply voltage.
- **Short-Circuiting:** An extreme fault that occurs when the insulation of wires gets damaged or an appliance becomes faulty, causing the **Live wire and Neutral wire to come in direct contact**.
  - *Consequence:* The resistance of the circuit drops abruptly to near-zero ($R \\to 0$).
  - By Ohm's Law ($I = V/R$), an **enormous current surge** flows instantaneously, producing intense Joule heating ($H = I^2 R t$), causing sparks, wire melting, and catastrophic electrical fires.

---

**3. Safety Protective Devices (Fuses & Earthing):**
1. **Electric Fuse:**
   - Safety wire of lead-tin alloy with low melting point connected strictly in **series with the Live wire**.
   - If current exceeds the rated threshold (due to overload or short circuit), excessive Joule heat melts the fuse wire, breaking the circuit before damage can occur.
2. **Earthing of Metallic-Bodied Appliances:**
   - The green Earth wire is connected to the metallic chassis/casing of heavy appliances (refrigerator, toaster, iron).
   - If faulty insulation allows the Live wire to touch the metal casing, the electric charge immediately flows harmlessly into the earth through the low-resistance ground path.
   - The user who touches the metal body receives zero shock, and the huge fault current instantly blows the fuse, isolating the appliance!
[/DERIVATION]

[RESULT]
| Wire Type | Old Colour Code | New International Code | Electric Potential | Function |
| :--- | :--- | :--- | :--- | :--- |
| **Live Wire** | **Red** | **Brown** | **$220\\text{ V}$** | Supplies electrical energy to load |
| **Neutral Wire** | **Black** | **Light Blue** | **$0\\text{ V}$** | Completes return current loop |
| **Earth Wire** | **Green** | **Green / Yellow** | **$0\\text{ V}$** | Ground safety path for metallic body |
[/RESULT]

[TIP]
**Crucial Switch & Fuse Placement Rule:**
Switches and fuses must **ALWAYS be connected in the LIVE wire**, never in the neutral wire!
If a switch were placed in the neutral wire, turning the switch OFF would stop the current, but the appliance would **remain live at $220\\text{ V}$**, creating a lethal electrocution risk if anyone touched its internal components!
[/TIP]`,
  },

  {
    id: 'x-4-ex-1',
    classLevel: 'X',
    chapterNum: 4,
    category: 'examples',
    title: 'NCERT Example 12.1 (Horizontal Power Line — Right-Hand Thumb Rule)',
    sourceBadge: 'NCERT Rationalised • Example 12.1',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2022, 2019)',
    content: `[STATEMENT]
A current flows through a horizontal power line from east to west direction. What is the direction of the magnetic field at a point directly below it and at a point directly above it?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Directional Analysis:**

**1. Coordinate Frame Setup:**
- Let the horizontal power line lie along the **East–West** axis.
- Electric current flows from **East to West**.
- Vertical axis: Upward (above the wire) and Downward (below the wire).
- Horizontal perpendicular axis: **North** and **South**.

**2. Application of Maxwell's Right-Hand Thumb Rule:**
- Grasp the horizontal wire with your **right hand** such that your outstretched **thumb points towards the West** (direction of current).
- The fingers of your right hand curl around the wire in concentric circular loops:
  - When viewed from the **East end looking toward the West**: The curl of fingers appears in a **clockwise** direction.

**3. Determining Field Direction at Specific Points:**
- **At a point directly BELOW the wire:**
  - As the curled fingers pass underneath the wire, they point horizontally from **North towards South**.
  - Therefore, directly below the power line, the magnetic field is directed **towards South**.
- **At a point directly ABOVE the wire:**
  - As the curled fingers emerge over the top of the wire, they point horizontally from **South towards North**.
  - Therefore, directly above the power line, the magnetic field is directed **towards North**.
[/DERIVATION]

[RESULT]
- **Directly Below the Wire:** Magnetic field points from **North to South** ($\\text{N} \\to \\text{S}$).
- **Directly Above the Wire:** Magnetic field points from **South to North** ($\\text{S} \\to \\text{N}$).
- **Perspective Check:** Circular loops circulate **clockwise** when looking from East to West.
[/RESULT]

[TIP]
**Fast Pen-Test Technique in Exam:**
Place your pen on the desk pointing from East to West (right to left). Grip it with your right hand with thumb pointing West:
- Your fingers curl underneath towards your body (South).
- Your fingers loop over the top pointing away from you (North).
Takes 5 seconds to solve with zero confusion!
[/TIP]`,
  },

  {
    id: 'x-4-ex-2',
    classLevel: 'X',
    chapterNum: 4,
    category: 'examples',
    title: 'NCERT Example 12.2 (Electron Entering a Magnetic Field — Fleming\'s Left-Hand Rule)',
    sourceBadge: 'NCERT Rationalised • Example 12.2',
    pyqTag: 'CBSE 3M • Repeated 8× (2024, 2023, 2020)',
    content: `[STATEMENT]
An electron enters a magnetic field at right angles to it, as shown in the diagram. The direction of magnetic field is towards the right, and the direction of velocity of the electron is vertically downwards.
The direction of force acting on the electron will be:
(a) To the right
(b) To the left
(c) Out of the page
(d) Into the page
[/STATEMENT]

[DERIVATION]
**Step-by-Step Solution using Fleming's Left-Hand Rule:**

**1. Identification of Physical Vector Directions:**
- **Magnetic Field ($\\vec{B}$):** Directed horizontally **to the right**.
- **Electron Motion ($\\vec{v}$):** Directed vertically **downwards**.

**2. Crucial Step — Determining the Direction of Electric Current ($I$):**
- Electric current is defined by international convention as the direction of flow of **positive charge**.
- An electron carries a negative charge ($-e$).
- Therefore, the direction of conventional electric current is **strictly opposite** to the direction of electron motion!
  $$\\text{Electron velocity } \\vec{v} \\text{ downwards} \\implies \\text{Conventional current } I \\text{ directed } \\mathbf{\\text{UPWARDS}}$$

**3. Applying Fleming's Left-Hand Rule:**
Stretch the thumb, forefinger, and middle finger of your **left hand** mutually perpendicular to each other:
1. **Forefinger (Field $\\vec{B}$):** Point horizontally **to the right**.
2. **Middle Finger (Current $I$):** Point vertically **upwards**.
3. **Thumb (Force $\\vec{F}$):** Notice that your thumb naturally points perpendicularly **INTO THE PAGE**!

**Conclusion:** The magnetic force acting on the electron is directed perpendicularly into the page (Option d).
[/DERIVATION]

[RESULT]
- **Correct Option:** **(d) Into the page** ($\\otimes$).
- **Key Physics Principle:** Conventional current $I$ is opposite to negative charge velocity.
[/RESULT]

[TIP]
**The #1 Board Trap in Chapter 4:**
Students who forget to reverse the electron's direction obtain "out of the page" and lose full marks.
- For **Proton / Alpha particle ($\\alpha$)**: Current is in the **same** direction as velocity.
- For **Electron ($e^-$)**: Current is **opposite** to velocity!
[/TIP]`,
  },

  {
    id: 'x-4-ex-3',
    classLevel: 'X',
    chapterNum: 4,
    category: 'examples',
    title: 'NCERT In-Text Worked Numerical (Domestic Circuit Overload)',
    sourceBadge: 'NCERT Rationalised • In-Text Page 238',
    pyqTag: 'CBSE 3M • Repeated 6× (2023, 2021, 2018)',
    content: `[STATEMENT]
An electric oven of $2\\text{ kW}$ power rating is operated in a domestic electric circuit ($220\\text{ V}$) that has a current rating of $5\\text{ A}$. What result do you expect? Explain with reasons.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Quantitative Analysis:**

**1. Given Data:**
- Power rating of electric oven: $P = 2\\text{ kW} = 2000\\text{ W}$
- Domestic supply voltage: $V = 220\\text{ V}$
- Safe current rating of the circuit line: $I_{\\text{rated}} = 5\\text{ A}$

**2. Calculating Operating Current Drawn by the Oven ($I$):**
Using the electric power relation:
$$P = V \\times I \\implies I = \\frac{P}{V}$$
$$I = \\frac{2000\\text{ W}}{220\\text{ V}} = \\frac{100}{11}\\text{ A} = \\mathbf{9.09\\text{ A}}$$

**3. Comparing Drawn Current with Safe Fuse Limit:**
- The operating current required by the oven is $9.09\\text{ A}$.
- The safe current carrying capacity of the circuit is only $5\\text{ A}$:
  $$I_{\\text{drawn}} (9.09\\text{ A}) > I_{\\text{safe}} (5\\text{ A})$$

**4. Physical Outcome & Safety Response:**
- The electric oven demands nearly double the permissible current for this circuit, creating a condition of **severe overloading**.
- The excessive current produces rapid Joule heating in the $5\\text{ A}$ fuse wire ($H = I^2 R t$).
- Consequently, the **$5\\text{ A}$ fuse melts and breaks the circuit**, interrupting current flow.
- The electric oven stops working, but the domestic wiring is successfully protected against overheating and fire hazards.
[/DERIVATION]

[RESULT]
- **Current Drawn by Oven:** $I = 9.09\\text{ A}$
- **Expected Outcome:** Overloading occurs; the $5\\text{ A}$ fuse melts and disconnects the circuit safely.
- **Engineering Recommendation:** The $2\\text{ kW}$ electric oven must be plugged into a dedicated **$15\\text{ A}$ power circuit line** designed for heavy appliances!
[/RESULT]

[TIP]
**Circuit Segregation Rule:**
- **$5\\text{ A}$ Line:** Max safe power $P = 220\\text{ V} \\times 5\\text{ A} = 1100\\text{ W}$ (Bulbs, Fans, TV).
- **$15\\text{ A}$ Line:** Max safe power $P = 220\\text{ V} \\times 15\\text{ A} = 3300\\text{ W}$ (Geysers, Ovens, ACs).
Any appliance exceeding $1100\\text{ W}$ must strictly use the $15\\text{ A}$ line!
[/TIP]`,
  },

  {
    id: 'x-4-exe-1',
    classLevel: 'X',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Ex. 12.1 & 12.2 (Solenoid Field & Proton in Magnetic Field)',
    sourceBadge: 'NCERT Rationalised • Exercises 12.1, 12.2',
    pyqTag: 'CBSE 2M/3M • Repeated 7× (2024, 2022, 2019)',
    content: `[STATEMENT]
**(Part A — NCERT Exercise 12.1):**
The magnetic field inside a long straight solenoid-carrying current:
(a) is zero
(b) decreases as we move towards its end
(c) increases as we move towards its end
(d) is the same at all points

**(Part B — NCERT Exercise 12.2):**
Which of the following properties of a proton can change while it moves freely in a magnetic field? (There may be more than one correct answer).
(a) Mass
(b) Speed
(c) Velocity
(d) Momentum
[/STATEMENT]

[DERIVATION]
**Comprehensive Physics Explanations:**

**Part A (Magnetic Field Inside a Solenoid):**
1. Inside a long, closely-wound solenoid, the magnetic field lines are **straight, parallel, and equidistant**.
2. Parallel and equidistant field lines represent a **completely uniform magnetic field**.
3. This means the magnitude and direction of $\\vec{B}$ are identical at every interior point (away from the open ends).
4. **Correct Answer:** **(d) is the same at all points**.

---

**Part B (Proton Moving in a Magnetic Field):**
1. **Nature of Magnetic Lorentz Force:**
   - A charged particle moving in a magnetic field experiences a force $\\vec{F} = q(\\vec{v} \\times \\vec{B})$.
   - By definition of vector cross-product, the magnetic force is **always strictly perpendicular** to the particle's instantaneous velocity ($\\vec{F} \\perp \\vec{v}$).
2. **Work Done by Magnetic Force:**
   - Work done $W = \\vec{F} \\cdot \\Delta \\vec{s} = F \\Delta s \\cos 90^{\\circ} = 0$.
   - Since zero work is done on the particle, by the Work-Energy Theorem, its **kinetic energy remains strictly constant**:
     $$K.E. = \\frac{1}{2} m v^2 = \\text{constant}$$
   - Because mass ($m$) is an invariant scalar property, the **speed ($v$) must remain constant**.
3. **Why Velocity and Momentum Change:**
   - Although the magnitude of velocity (speed) is constant, the perpendicular magnetic force continuously bends the particle's path into a circle, altering its **direction of motion**.
   - **Velocity ($\\vec{v}$)** is a vector quantity; changing direction changes velocity!
   - **Momentum ($\\vec{p} = m \\vec{v}$)** is also a vector proportional to velocity; hence momentum also changes continuously!
4. **Correct Answers:** **(c) Velocity** and **(d) Momentum**.
[/DERIVATION]

[RESULT]
- **Part A:** (d) is the same at all points (Uniform magnetic field inside).
- **Part B:** (c) Velocity and (d) Momentum change; Mass and Speed remain constant.
[/RESULT]

[TIP]
**Fundamental Magnetic Rule:**
A static magnetic field can **CHANGE THE DIRECTION** of motion of a charged particle, but it can **NEVER CHANGE ITS SPEED OR KINETIC ENERGY**!
[/TIP]`,
  },

  {
    id: 'x-4-exe-2',
    classLevel: 'X',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Ex. 12.3 (Rod AB Displacement Analysis)',
    sourceBadge: 'NCERT Rationalised • Exercise 12.3',
    pyqTag: 'CBSE 3M • Repeated 6× (2023, 2020, 2018)',
    content: `[STATEMENT]
In the kicking-wire experiment, how do you think the displacement of rod $AB$ will be affected if:
(i) Current in rod $AB$ is increased?
(ii) A stronger horse-shoe magnet is used?
(iii) Length of the rod $AB$ is increased?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Physics Analysis:**

The mechanical force ($F$) experienced by a current-carrying conductor of length $L$ carrying current $I$ placed perpendicular to a magnetic field $B$ is given by:
$$F = B \\cdot I \\cdot L$$

By Newton's Second Law ($F = m a$), the acceleration and resulting mechanical displacement ($s = \\frac{1}{2} a t^2$) are directly proportional to the magnetic force:
$$\\text{Displacement} \\propto F$$

---

**Evaluating Each Experimental Condition:**
1. **Case (i) — When Current ($I$) in Rod $AB$ is Increased:**
   - Since $F \\propto I$, increasing current increases the magnetic force acting on the rod.
   - **Result:** The displacement of rod $AB$ **increases** (the rod kicks further to the side).
2. **Case (ii) — When a Stronger Horseshoe Magnet is Used:**
   - A stronger magnet provides a higher magnetic field strength ($B$).
   - Since $F \\propto B$, the magnetic force on the rod increases.
   - **Result:** The displacement of rod $AB$ **increases**.
3. **Case (iii) — When Length ($L$) of Rod $AB$ is Increased:**
   - Since $F \\propto L$, a longer section of conductor exposed to the magnetic field experiences a larger cumulative force.
   - **Result:** The displacement of rod $AB$ **increases**.
[/DERIVATION]

[RESULT]
- **(i) Current increased:** Displacement **increases** ($F \\propto I$).
- **(ii) Stronger magnet used:** Displacement **increases** ($F \\propto B$).
- **(iii) Length of rod increased:** Displacement **increases** ($F \\propto L$).
[/RESULT]

[TIP]
**Summary Formula to Remember:**
$$F = B I L \\sin\\theta$$
Displacement increases whenever $B$, $I$, or $L$ increases, or when $\\theta$ approaches $90^{\\circ}$.
[/TIP]`,
  },

  {
    id: 'x-4-exe-3',
    classLevel: 'X',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Ex. 12.4 (Alpha-Particle Deflection Direction)',
    sourceBadge: 'NCERT Rationalised • Exercise 12.4',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2021, 2019)',
    content: `[STATEMENT]
A positively-charged particle (alpha-particle) projected towards west is deflected towards north by a magnetic field. The direction of magnetic field is:
(a) towards south
(b) towards east
(c) downward
(d) upward
[/STATEMENT]

[DERIVATION]
**Step-by-Step Application of Fleming's Left-Hand Rule:**

**1. Identify the Known Quantities:**
- **Particle:** Alpha-particle ($\\alpha$), which is a helium nucleus ($^4_2\\text{He}^{2+}$) carrying a **positive charge** ($+2e$).
- **Direction of Motion ($\\vec{v}$):** Directed towards **West**.
- **Direction of Electric Current ($I$):**
  Since an alpha particle carries a positive charge, conventional current flows in the **same direction as its motion**:
  $$\\text{Current } I \\text{ is directed towards } \\mathbf{\\text{WEST}}$$
- **Direction of Deflection / Magnetic Force ($\\vec{F}$):**
  The particle is deflected towards **North**:
  $$\\text{Force } \\vec{F} \\text{ is directed towards } \\mathbf{\\text{NORTH}}$$

**2. Applying Fleming's Left-Hand Rule:**
Stretch the thumb, forefinger, and middle finger of your **left hand** mutually perpendicular to each other:
1. **Thumb (Force $\\vec{F}$):** Point horizontally towards **North** (away from your body).
2. **Middle Finger (Current $I$):** Point horizontally towards **West** (to your left).
3. **Forefinger (Magnetic Field $\\vec{B}$):** Observe the direction of your forefinger!
   - Your forefinger naturally and unmistakably points **VERTICALLY UPWARD**!

**Conclusion:** The magnetic field is directed vertically upwards (Option d).
[/DERIVATION]

[RESULT]
- **Correct Option:** **(d) Upward**
- **Vector Cross-Check:** Thumb (North) $\\perp$ Middle Finger (West) forces Forefinger to point Upward.
[/RESULT]

[TIP]
**Physical Hand Orientation in Exam Hall:**
Sit facing North.
- Point your left middle finger to the left (West).
- Point your left thumb forward (North).
- Your left index/forefinger automatically points straight up to the ceiling (Upward)!
[/TIP]`,
  },

  {
    id: 'x-4-exe-4',
    classLevel: 'X',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Ex. 12.5 & 12.6 (Properties of Field Lines & Solenoid Polarity)',
    sourceBadge: 'NCERT Rationalised • Exercises 12.5, 12.6',
    pyqTag: 'CBSE 3M • Repeated 8× (2024, 2023, 2020)',
    content: `[STATEMENT]
**(Part A — NCERT Exercise 12.5):**
List three properties of magnetic lines of force.

**(Part B — NCERT Exercise 12.6):**
How does a solenoid behave like a magnet? Can you determine the north and south poles of a current-carrying solenoid with the help of a bar magnet? Explain.
[/STATEMENT]

[DERIVATION]
**Comprehensive Step-by-Step Explanations:**

**Part A (Three Properties of Magnetic Field Lines):**
1. **Continuous Closed Loops:** They emerge from the North pole and merge at the South pole outside a magnet, while traveling from South to North inside the magnet.
2. **Degree of Closeness Indicates Strength:** Field lines are crowded in regions of strong magnetic field (near poles) and widely separated where the field is weak.
3. **Never Intersect:** Two magnetic field lines never cross each other because if they did, a compass placed at the intersection would point in two different directions simultaneously.

---

**Part B (Solenoid Behavior & Magnetic Polarity Determination):**
1. **Why a Solenoid Behaves Like a Magnet:**
   - When electric current passes through a solenoid, the magnetic field produced by each circular turn adds up constructively along the central axis.
   - As a result, the magnetic field pattern outside the solenoid is identical to that of a **bar magnet**, with one end acting as a magnetic North pole and the opposite end as a South pole.
2. **Experimental Determination of Polarity using a Known Bar Magnet:**
   - Suspend the current-carrying solenoid freely by a silk thread, or bring a known bar magnet near its ends.
   - **Identifying the North Pole:** Bring the known North pole of the bar magnet near one end of the solenoid:
     - If this end is **repelled**, it is a **North pole** (like poles repel).
     - If this end is **attracted**, it is a **South pole** (unlike poles attract).
   - **Clock-Face Rule Verification:**
     - Looking at the end face: If current flows **Anti-clockwise**, that end is the **North pole**.
     - If current flows **Clockwise**, that end is the **South pole**.
[/DERIVATION]

[RESULT]
- **Properties:** Closed loops, line crowding indicates strength, never intersect.
- **Solenoid Polarity:** Tested via repulsion with known bar magnet ($N-N$ or $S-S$ repulsion is the sure test of magnetism) and verified by Clock-Face Rule.
[/RESULT]

[TIP]
**Remember:**
Repulsion is the ONLY sure test of magnetism, because a magnet attracts both an opposite magnetic pole AND an unmagnetised ferromagnetic material!
[/TIP]`,
  },

  {
    id: 'x-4-exe-5',
    classLevel: 'X',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Ex. 12.7 & 12.8 (Short-Circuiting & Safety Measures)',
    sourceBadge: 'NCERT Rationalised • Exercises 12.7, 12.8',
    pyqTag: 'CBSE 3M • Repeated 7× (2023, 2021, 2018)',
    content: `[STATEMENT]
**(Part A — NCERT Exercise 12.7):**
When does an electric short circuit occur? What is its effect on current in the circuit?

**(Part B — NCERT Exercise 12.8):**
What is the function of an earth wire? Why is it necessary to earth metallic appliances?
[/STATEMENT]

[DERIVATION]
**Detailed Explanations & Safety Principles:**

**Part A (Electric Short Circuit):**
1. **Occurrence:**
   - A short circuit occurs when the **Live wire** ($220\\text{ V}$) and the **Neutral wire** ($0\\text{ V}$) come in **direct physical contact** with each other.
   - This typically happens when the plastic insulation of wires is worn out, damaged by aging or rats, or due to a fault inside an electrical appliance.
2. **Effect on Circuit Current:**
   - Direct wire-to-wire contact completely bypasses the load resistance ($R \\to 0$).
   - By Ohm's Law ($I = V/R$), the electric current in the circuit **abruptly increases to an enormous magnitude** (current surge).
   - By Joule's Law ($H = I^2 R t$), the intense current causes severe overheating of wires, resulting in sparks, insulation melting, and potentially disastrous electrical fires.

---

**Part B (Function of Earth Wire & Metallic Appliance Safety):**
1. **The Earth Wire:**
   - A safety wire with green insulation connected to a metal plate buried deep in moist ground near the building, maintaining the wire at **zero ground potential ($0\\text{ V}$)**.
2. **Why Metallic Appliances MUST be Earthed:**
   - Appliances with metallic bodies (electric iron, geyser, refrigerator, microwave) pose an electrocution hazard if internal insulation fails and the bare Live wire touches the metal casing.
   - If the appliance is **NOT earthed**: Anyone touching the metal body would provide a conductive path to ground through their body, suffering a **fatal electric shock**.
   - If the appliance **IS earthed**: The metal casing is connected directly to the Earth wire. Because the Earth wire offers an **extremely low-resistance path** ($R_{\\text{earth}} \\ll R_{\\text{body}}$), the leaking current flows harmlessly into the ground.
   - This massive fault current instantly trips the MCB or melts the fuse in the Live wire, isolating the dangerous appliance immediately!
[/DERIVATION]

[RESULT]
- **Short Circuit:** Live and Neutral touch directly $\\implies R \\to 0 \\implies$ Current increases enormously.
- **Earth Wire:** Provides a low-resistance path to ground, safely diverting fault currents and blowing fuses to prevent fatal electric shocks.
[/RESULT]

[TIP]
**Why Earth Pin is Longer & Thicker:**
In standard 3-pin plugs, the top Earth pin is deliberately made **longer and thicker**:
- **Longer:** Ensures ground contact is established FIRST before Live/Neutral connect, and breaks LAST during unplugging.
- **Thicker:** Prevents wrong insertion into narrow Live/Neutral socket holes!
[/TIP]`,
  },

  {
    id: 'x-4-exe-6',
    classLevel: 'X',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Ex. 12.9 (Function of Earth Wire & Shock Prevention)',
    sourceBadge: 'NCERT Rationalised • Exercise 12.9',
    pyqTag: 'CBSE 3M • Repeated 6× (2024, 2022, 2020)',
    content: `[STATEMENT]
What is the function of an earth wire? Why is it necessary to earth metallic appliances like electric press, toaster, table fan and refrigerator?
[/STATEMENT]

[DERIVATION]
**Comprehensive Safety & Physics Analysis:**

**1. Definition and Physical Nature of the Earth Wire:**
- The Earth wire is a low-resistance conductor with green/yellow insulation connected to a copper plate buried deep in the ground outside the house.
- It is connected to the top, thickest pin of three-pin electrical sockets.

**2. Why Metallic Appliances Must be Earthed:**
- Heavy domestic appliances like electric presses, toasters, room heaters, and refrigerators have outer bodies made of conducting metals (steel, aluminium, chrome).
- In normal operation, current flows strictly through internal insulated heating coils between the Live and Neutral lines.
- **Failure Scenario without Earthing:**
  - If wire insulation becomes brittle or frayed due to thermal wear, the bare Live wire ($220\\text{ V}$) may touch the metal casing.
  - The entire metallic body of the appliance is now energized at $220\\text{ V}$.
  - If a user touches this un-earthed appliance while standing on the floor, current flows from the metal casing through their body to the ground ($220\\text{ V} \\to 0\\text{ V}$).
  - The human body experiences a severe, potentially fatal electric shock.
- **Safety Mechanism with Earthing:**
  - The metallic body of the appliance is permanently bonded to the Earth wire.
  - When the Live wire accidentally touches the metal body, current divides between the human body ($R \\sim 1000\\text{ }\\Omega$) and the Earth wire ($R \\sim 0.1\\text{ }\\Omega$).
  - Since current follows the path of least resistance:
    $$\\frac{I_{\\text{earth}}}{I_{\\text{body}}} = \\frac{R_{\\text{body}}}{R_{\\text{earth}}} \\approx \\frac{1000}{0.1} = 10,000$$
  - Practically $99.99\\%$ of the current surges harmlessly down the Earth wire into the ground.
  - This enormous surge current instantly exceeds the fuse rating, melting the fuse wire (or tripping the MCB) and automatically disconnecting the hazardous circuit!
[/DERIVATION]

[RESULT]
- **Dual Function of Earth Wire:**
  1. Prevents electric shocks by keeping the appliance chassis strictly at zero potential ($0\\text{ V}$).
  2. Creates a low-resistance path for leakage current to safely blow the circuit fuse.
[/RESULT]

[TIP]
**Board Keyword Checklist:**
Always include these 3 key technical phrases:
1. *"Low-resistance conducting path"*
2. *"Keeps appliance body at ground potential (0 V)"*
3. *"Blows the fuse to cut off power"*
[/TIP]`,
  },

  {
    id: 'x-4-cbq-1',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 1 (Multi-Particle Beam Deflection — Proton, Electron, Alpha & Neutron — JEE/NEET Core)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A horizontal composite beam consisting of protons, electrons, alpha particles, and neutrons is projected horizontally from left to right into a uniform magnetic field that is directed perpendicularly into the page ($\\otimes$).
Determine the exact direction of magnetic deflection for each of the four particles using Fleming's Left-Hand Rule, and explain why the curvature of an electron's path is far sharper than that of a proton.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Particle-by-Particle Analysis:**

**1. Fundamental Rule & Conventions:**
- Magnetic field: $\\vec{B}$ directed **into the page ($\\otimes$)**.
- Motion of particles: Horizontally **from left to right ($\\to$)**.
- Using **Fleming's Left-Hand Rule**:
  - Forefinger points **into the page ($\\otimes$)**.

---

**2. Evaluating Each Particle:**
1. **Neutron ($n$):**
   - Charge: $q = 0$ (electrically neutral).
   - Magnetic Lorentz force: $F = q v B \\sin\\theta = 0 \\times v B = \\mathbf{0}$.
   - **Trajectory:** Suffers **zero deflection** and travels straight in an undeviated line.
2. **Proton ($p$):**
   - Charge: $q = +e$ (positive).
   - Conventional current direction: Same as velocity (to the right).
   - Forefinger into page, middle finger to right $\\implies$ **Thumb points UPWARD**.
   - **Trajectory:** Deflected vertically **UPWARDS** ($\\uparrow$).
3. **Alpha Particle ($\\alpha = ^4_2\\text{He}^{2+}$):**
   - Charge: $q = +2e$ (positive).
   - Conventional current direction: Same as velocity (to the right).
   - By Fleming's Left-Hand Rule, force is directed **UPWARD**.
   - **Trajectory:** Deflected vertically **UPWARDS** ($\\uparrow$).
4. **Electron ($e^-$):**
   - Charge: $q = -e$ (negative).
   - Conventional current direction: **Opposite** to velocity (points to the **LEFT**).
   - Forefinger into page, middle finger to left $\\implies$ **Thumb points DOWNWARD**.
   - **Trajectory:** Deflected vertically **DOWNWARDS** ($\\downarrow$).

---

**3. Why the Electron Bends Far More Sharply:**
- The radius of circular trajectory in a magnetic field is given by balancing magnetic force with centripetal force:
  $$\\frac{m v^2}{r} = q v B \\implies r = \\frac{m v}{q B}$$
- The mass of a proton is roughly $1836$ times greater than that of an electron ($m_p \\approx 1836\\, m_e$).
- For particles with similar speeds:
  $$r_e = \\frac{m_e v}{e B} \\ll r_p = \\frac{m_p v}{e B}$$
- Because of its minuscule mass, the electron has vastly lower inertia, bending into a very tight, sharp circular arc compared to the gentle curve of the proton.
[/DERIVATION]

[RESULT]
- **Neutron:** No deflection (neutral, travels straight).
- **Proton ($p$):** Deflected **Upwards** in a broad curve.
- **Alpha particle ($\\alpha$):** Deflected **Upwards**.
- **Electron ($e^-$):** Deflected **Downwards** in a sharp, tight curve.
[/RESULT]

[TIP]
**Master Checklist for Charged Particles in $\\vec{B}$:**
1. Neutral ($q=0$) $\\implies$ Straight path.
2. Positive ($+q$) $\\implies$ Conventional current in direction of motion.
3. Negative ($-q$) $\\implies$ Conventional current OPPOSITE to motion!
[/TIP]`,
  },

  {
    id: 'x-4-cbq-2',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 2 (Orientation & Scaling of Magnetic Force — Pre-JEE Bridge)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A straight conductor of length $L = 0.5\\text{ m}$ carrying a current of $I = 2.0\\text{ A}$ is placed in a uniform magnetic field $B = 0.4\\text{ T}$.
(a) Calculate the magnetic force acting on the conductor when it makes an angle of (i) $90^{\\circ}$, (ii) $30^{\\circ}$, and (iii) $0^{\\circ}$ with the magnetic field.
(b) Predict what happens to the direction of the magnetic force if the direction of current AND the direction of the magnetic field are both reversed simultaneously.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Physics & Vector Analysis:**

**Part (a) — Force Calculation across Different Angles:**
The magnitude of the magnetic force on a straight current-carrying wire is:
$$F = B \\cdot I \\cdot L \\cdot \\sin\\theta$$

1. **Case (i) — Conductor Perpendicular to Field ($\\theta = 90^{\\circ}$):**
   $$F_{\\text{max}} = B \\cdot I \\cdot L \\cdot \\sin 90^{\\circ} = 0.4 \\times 2.0 \\times 0.5 \\times 1 = \\mathbf{0.40\\text{ N}}$$
   *(Maximum force occurs at right angles).*
2. **Case (ii) — Conductor at $30^{circ}$ to Field ($\\theta = 30^{\\circ}$):**
   $$F = B \\cdot I \\cdot L \\cdot \\sin 30^{\\circ} = 0.4 \\times 2.0 \\times 0.5 \\times 0.5 = \\mathbf{0.20\\text{ N}}$$
   *(Force is exactly half of the maximum force: $F = \\frac{1}{2} F_{\\text{max}}$).*
3. **Case (iii) — Conductor Parallel to Field ($\\theta = 0^{\\circ}$):**
   $$F = B \\cdot I \\cdot L \\cdot \\sin 0^{\\circ} = 0.4 \\times 2.0 \\times 0.5 \\times 0 = \\mathbf{0\\text{ N}}$$
   *(Zero force when conductor lies parallel or antiparallel to the field).*

---

**Part (b) — Simultaneous Reversal of Current and Magnetic Field:**
1. **Mathematical Cross-Product Analysis:**
   $$\\vec{F} = L (\\vec{I} \\times \\vec{B})$$
2. **If Current is Reversed:** $\\vec{I} \\to -\\vec{I}$.
3. **If Magnetic Field is Reversed:** $\\vec{B} \\to -\\vec{B}$.
4. **Resulting Force:**
   $$\\vec{F}' = L \\left((- \\vec{I}) \\times (- \\vec{B})\\right) = (-1)(-1) L (\\vec{I} \\times \\vec{B}) = L (\\vec{I} \\times \\vec{B}) = \\mathbf{\\vec{F}}$$
5. **Physical Hand Verification:**
   - Reversing current flips middle finger $180^{circ}$ (reversing thumb).
   - Reversing field flips forefinger $180^{circ}$ (reversing thumb back to its original direction!).
   - Therefore, the **direction of the magnetic force remains completely UNCHANGED**!
[/DERIVATION]

[RESULT]
- **(a) Forces:** (i) $F_{90^{\\circ}} = 0.40\\text{ N}$ (Max) | (ii) $F_{30^{\\circ}} = 0.20\\text{ N}$ | (iii) $F_{0^{\\circ}} = 0\\text{ N}$
- **(b) Simultaneous Reversal:** Force direction is **UNCHANGED** (two negatives cancel).
[/RESULT]

[TIP]
**Summary of Reversal Effects:**
- Reverse current ONLY $\\implies$ Force reverses.
- Reverse magnetic field ONLY $\\implies$ Force reverses.
- Reverse BOTH simultaneously $\\implies$ **Force direction stays the same!**
[/TIP]`,
  },

  {
    id: 'x-4-cbq-3',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: "CBQ 3 (Oersted's SNOW Rule & Compass Polarity Trap — Board Conceptual Favourite)",
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A straight metallic wire is held along the geographical North–South direction directly **above** a freely pivoted magnetic compass needle.
(a) If a steady electric current flows through the wire from South to North, state the direction in which the North pole of the compass needle will deflect. State the rule used.
(b) Predict the effect on the deflection of the North pole if:
    (i) The wire is shifted directly **below** the compass needle.
    (ii) The direction of current in the wire is reversed (flows North to South).
    (iii) The distance between the wire and the compass needle is doubled.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Compass Deflection Analysis:**

**Part (a) — Oersted's SNOW Rule:**
1. **The SNOW Rule:**
   - If electric current flows from **S**outh to **N**orth in a wire placed **O**ver a magnetic needle, the North pole of the needle deflects towards the **W**est.
   - **Mnemonic:** **S – N – O – W**
     - **S** = South
     - **N** = North
     - **O** = Over (above the compass)
     - **W** = West deflection
2. **Right-Hand Thumb Rule Verification:**
   - Point right thumb horizontally towards North.
   - The fingers curl under the wire (towards the compass below) pointing horizontally towards the **West**.
   - Therefore, the magnetic field underneath the wire points West, deflecting the North pole towards **West**.

---

**Part (b) — Modifying Experimental Parameters:**
1. **Case (i) — Wire Placed BELOW the Compass Needle:**
   - Now the compass needle is situated **above** the wire.
   - Looking at the curl of fingers of the right hand (thumb pointing North): Above the wire, the fingers point towards the **East**.
   - **Result:** The North pole of the needle deflects towards the **EAST** (deflection reverses).
2. **Case (ii) — Current Reversed (North to South, wire still above):**
   - Point right thumb towards South.
   - Underneath the wire, fingers curl towards the **East**.
   - **Result:** The North pole of the needle deflects towards the **EAST** (deflection reverses).
3. **Case (iii) — Distance Doubled ($r' = 2r$):**
   - The magnitude of the magnetic field due to a straight wire is inversely proportional to distance:
     $$B \\propto \\frac{1}{r}$$
   - Doubling the distance halves the magnetic field strength ($B' = B/2$).
   - **Result:** The direction of deflection remains West, but the **angle of deflection decreases** because the Earth's horizontal magnetic field dominates more strongly.
[/DERIVATION]

[RESULT]
- **(a) Current S → N, Wire Over needle:** North pole deflects towards **WEST** (SNOW Rule).
- **(b)(i) Wire Below needle:** Deflects towards **EAST**.
- **(b)(ii) Current Reversed (N → S):** Deflects towards **EAST**.
- **(b)(iii) Distance Doubled:** Deflection remains West, but **deflection magnitude decreases** ($B \\propto 1/r$).
[/RESULT]

[TIP]
**Complete SNOW Variation Table:**
- S $\\to$ N, **OVER** needle $\\implies$ **WEST**
- S $\\to$ N, **UNDER** needle $\\implies$ **EAST**
- N $\\to$ S, **OVER** needle $\\implies$ **EAST**
- N $\\to$ S, **UNDER** needle $\\implies$ **WEST**
[/TIP]`,
  },

  {
    id: 'x-4-cbq-4',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 4 (Two Parallel Wires & Magnetic Neutral Point — JEE/NEET Foundation)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Two long straight parallel wires $X$ and $Y$ are separated by a distance of $10\\text{ cm}$ in air, carrying equal currents of $I = 5\\text{ A}$ each.
(a) If both wires carry current in the **same upward direction**, calculate the net magnetic field at the midpoint $M$ between them.
(b) If wire $X$ carries current upwards while wire $Y$ carries current downwards (opposite directions), calculate the net magnetic field at midpoint $M$.
State the direction of the resultant magnetic field in both cases.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Superposition Analysis:**

**1. Midpoint Geometry:**
- Separation between wires: $d = 10\\text{ cm} = 0.1\\text{ m}$.
- Distance from either wire to the midpoint $M$:
  $$r = \\frac{d}{2} = 5\\text{ cm} = 0.05\\text{ m}$$
- The magnitude of the magnetic field produced by each wire at distance $r$ is:
  $$B = \\frac{\\mu_0 I}{2 \\pi r} = \\frac{(4 \\pi \\times 10^{-7}) \\times 5}{2 \\pi \\times 0.05} = \\frac{2 \\times 10^{-7} \\times 5}{0.05} = \\mathbf{2.0 \\times 10^{-5}\\text{ T}}$$
  $$B_X = B_Y = 2.0 \\times 10^{-5}\\text{ T}$$

---

**2. Part (a) — Currents in the Same Upward Direction:**
- **Field produced by Wire $X$ (Current Upwards):**
  Applying the Right-Hand Thumb Rule, at point $M$ (to the right of wire $X$), the fingers curl **INTO THE PAGE**:
  $$\\vec{B}_X = 2.0 \\times 10^{-5}\\text{ T} \\quad (\\otimes\\text{ Into the page})$$
- **Field produced by Wire $Y$ (Current Upwards):**
  At point $M$ (to the left of wire $Y$), the fingers curl **OUT OF THE PAGE**:
  $$\\vec{B}_Y = 2.0 \\times 10^{-5}\\text{ T} \\quad (\\odot\\text{ Out of the page})$$
- **Net Resultant Magnetic Field at $M$:**
  Since the two field vectors have equal magnitude but exactly opposite directions:
  $$B_{\\text{net}} = B_X - B_Y = 2.0 \\times 10^{-5} - 2.0 \\times 10^{-5} = \\mathbf{0\\text{ T}}$$
  *(Midpoint $M$ is a **Magnetic Neutral Point** where the net magnetic field is zero!)*

---

**3. Part (b) — Currents in Opposite Directions ($X$ Upward, $Y$ Downward):**
- **Field produced by Wire $X$ (Current Upwards):**
  $$\\vec{B}_X = 2.0 \\times 10^{-5}\\text{ T} \\quad (\\otimes\\text{ Into the page})$$
- **Field produced by Wire $Y$ (Current Downwards):**
  Thumb points downward; to the left of wire $Y$ (at point $M$), fingers curl **INTO THE PAGE**:
  $$\\vec{B}_Y = 2.0 \\times 10^{-5}\\text{ T} \\quad (\\otimes\\text{ Into the page})$$
- **Net Resultant Magnetic Field at $M$:**
  Both fields point in the **same direction** ($\\otimes$), so their magnitudes add up:
  $$B_{\\text{net}} = B_X + B_Y = 2.0 \\times 10^{-5} + 2.0 \\times 10^{-5} = \\mathbf{4.0 \\times 10^{-5}\\text{ T}}$$
  Directed perpendicularly **INTO THE PAGE** ($\\otimes$).
[/DERIVATION]

[RESULT]
- **(a) Same Direction Currents:** $B_{\\text{net}} = \\mathbf{0\\text{ T}}$ (Magnetic Neutral Point, fields cancel).
- **(b) Opposite Direction Currents:** $B_{\\text{net}} = \\mathbf{4.0 \\times 10^{-5}\\text{ T}}$, directed perpendicularly **into the page** ($\\otimes$).
[/RESULT]

[TIP]
**Pre-JEE Symmetry Theorem:**
- Two parallel conductors carrying **like currents (same direction)** cancel fields between them and attract each other.
- Two parallel conductors carrying **unlike currents (opposite directions)** add fields between them and repel each other!
[/TIP]`,
  },

  {
    id: 'x-4-cbq-5',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 5 (Proportionality Scaling for Straight Wire & Circular Loop — Foundation Numerical)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Apply the fundamental proportionality laws for magnetic fields to answer:
(a) The magnetic field at a distance $r$ from a long straight current-carrying wire is $B$. If the current in the wire is doubled and the distance from the wire is halved, what will be the new magnetic field?
(b) A circular coil of a single turn ($N = 1$) of radius $R$ produces a magnetic field $B_0$ at its centre. If this wire is rewound into a coil of $3$ turns of radius $R/3$ carrying the same current, calculate the new magnetic field at the centre in terms of $B_0$.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Proportionality Scaling:**

**Part (a) — Straight Conductor Scaling:**
1. **Initial Condition:**
   $$B = k \\frac{I}{r}$$
2. **New Conditions:**
   - Current is doubled: $I' = 2 I$
   - Distance is halved: $r' = \\frac{r}{2}$
3. **New Magnetic Field ($B'$):**
   $$B' = k \\frac{I'}{r'} = k \\frac{2 I}{r / 2} = k \\left(2 \\times 2\\right) \\frac{I}{r} = 4 \\left(k \\frac{I}{r}\\right) = \\mathbf{4 B}$$
   *(The magnetic field increases by a factor of 4).*

---

**Part (b) — Circular Coil Rewinding Scaling:**
1. **Initial Condition ($N_1 = 1, R_1 = R$):**
   $$B_0 = C \\frac{N_1 I}{R_1} = C \\frac{1 \\cdot I}{R} = C \\frac{I}{R}$$
2. **Wire Length Conservation:**
   - Total length of wire in original single-turn loop:
     $$L = 2 \\pi R$$
   - When rewound into $N_2 = 3$ turns of radius $R'$:
     $$L = N_2 (2 \\pi R') \\implies 2 \\pi R = 3 (2 \\pi R') \\implies R' = \\frac{R}{3}$$
3. **New Magnetic Field at Centre ($B'$):**
   $$B' = C \\frac{N_2 I}{R'} = C \\frac{3 \\times I}{R / 3} = C \\left(3 \\times 3\\right) \\frac{I}{R} = 9 \\left(C \\frac{I}{R}\\right) = \\mathbf{9 B_0}$$
   *(The magnetic field increases by a factor of $3^2 = 9$).*

---

**General Theorem for Rewinding a Loop of Wire:**
If a circular wire of 1 turn is rewound into a coil of $n$ turns using the same total length of wire:
- New radius becomes: $R' = \\frac{R}{n}$
- Number of turns becomes: $N' = n$
- Therefore:
  $$B' = \\frac{n I}{R / n} = \\mathbf{n^2 B_0}$$
*(The magnetic field at the centre scales with the **square of the number of turns**, $n^2$!).*
[/DERIVATION]

[RESULT]
- **(a) Straight Wire:** $B' = 4 B$ (Field increases by factor of 4).
- **(b) Circular Loop Rewound to 3 Turns:** $B' = 3^2 B_0 = \\mathbf{9 B_0}$ (Field increases by factor of 9).
[/RESULT]

[TIP]
**Foundation Trap to Avoid:**
If question says *"turns tripled, radius kept constant"* $\\implies B' = 3 B_0$.
If question says *"same wire rewound into 3 turns"* $\\implies$ radius must become $R/3$, so $B' = 3^2 B_0 = 9 B_0$!
[/TIP]`,
  },

  {
    id: 'x-4-cbq-6',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 6 (Clock-Face Rule, Electromagnet vs. Permanent Magnet — CBSE Case Study)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A student sets up an experiment with a helical solenoid wound on a hollow cardboard tube, connected in series with a rheostat, battery, and plug key.
(a) When current is switched on, looking at the left end face $A$ of the solenoid, the electric current is seen flowing in an **anti-clockwise** direction. Identify the magnetic polarity of end $A$ and the opposite end $B$. State the rule applied.
(b) Suggest three distinct practical methods to increase the magnetic field strength of this solenoid.
(c) Why is a soft-iron rod preferred over a steel rod for making the core of an electromagnet?
[/STATEMENT]

[DERIVATION]
**Step-by-Step Physics & Materials Analysis:**

**Part (a) — Polarity via Clock-Face Rule:**
1. **Clock-Face Rule Application:**
   - At end face $A$: Current flows in an **Anti-Clockwise** direction.
   - By the Clock-Face Rule, an anti-clockwise current loop establishes a **Magnetic NORTH pole ($N$)**.
   - Therefore, end $A$ is a **North pole ($N$)**.
2. **Opposite End Face $B$:**
   - Looking from the opposite side, the same current circulation appears **Clockwise**.
   - Therefore, end $B$ is a **Magnetic SOUTH pole ($S$)**.

---

**Part (b) — Three Methods to Increase Solenoid Magnetic Strength:**
The magnetic field of a solenoid is governed by:
$$B = \\mu n I = \\mu \\left(\\frac{N}{L}\\right) I$$
1. **Increase Electric Current ($I$):** By adjusting the rheostat slider to reduce resistance, current $I$ increases, directly strengthening $B$ ($B \\propto I$).
2. **Increase Turn Density ($n = N/L$):** Winding more turns of insulated copper wire per unit length increases the number of additive magnetic loops ($B \\propto n$).
3. **Insert a Soft-Iron Core:** Inserting a soft-iron rod inside the hollow tube increases magnetic permeability $\\mu$ by several thousand times ($\\mu_r \\sim 1000 - 5000$), multiplying the magnetic field strength enormously.

---

**Part (c) — Soft Iron vs. Steel for Electromagnet Cores:**
1. **Soft Iron:**
   - **High Magnetic Permeability:** Readily allows magnetic lines to pass through it, becoming an intensely powerful magnet.
   - **Low Retentivity (Low Coercivity):** It loses its magnetism virtually instantaneously the moment electric current is switched off. This allows the electromagnet to be completely controllable (temporary).
2. **Steel:**
   - **High Retentivity:** Retains a large fraction of its magnetisation permanently even after the current stops.
   - If steel were used, the electromagnet could not be turned off (e.g. an electric crane lifting scrap metal could never drop the load!).
   - Hence, steel is used for **permanent magnets**, while soft iron is strictly used for **electromagnets**.
[/DERIVATION]

[RESULT]
- **(a) Polarities:** End $A$ = **North pole ($N$)** | End $B$ = **South pole ($S$)** (Clock-Face Rule).
- **(b) 3 Methods to Strengthen:** (1) Increase current $I$, (2) Increase turn density $N/L$, (3) Insert soft-iron core.
- **(c) Soft Iron vs Steel:** Soft iron has low retentivity (temporary, easily switched on/off); steel has high retentivity (retains magnetism permanently).
[/RESULT]

[TIP]
**Clock-Face Rule Mnemonic:**
- **N**-pole: Ends of the letter $N$ point anti-clockwise ($\\circlearrowleft$).
- **S**-pole: Ends of the letter $S$ point clockwise ($\\circlearrowright$).
[/TIP]`,
  },

  {
    id: 'x-4-cbq-7',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 7 (Non-Intersection Proof & Closed-Loop Topology — Assertion–Reason)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Consider the following two statements regarding magnetic fields:
- **Assertion (A):** Two magnetic field lines can never cross each other.
- **Reason (R):** If two magnetic field lines crossed at a point, a compass needle placed at that point would have to point in two different directions at the same time, which is impossible.

(a) Evaluate whether $A$ and $R$ are true, and whether $R$ is the correct explanation of $A$.
(b) Contrast the direction of magnetic field lines outside a bar magnet versus inside the bar magnet.
(c) Why do magnetic field lines form continuous closed loops whereas electrostatic field lines do not?
[/STATEMENT]

[DERIVATION]
**Rigorous Theoretical & Foundational Analysis:**

**Part (a) — Assertion–Reason Evaluation:**
1. Both Assertion (A) and Reason (R) are factually and scientifically true.
2. The direction of a magnetic field line at any point is defined as the unique direction along which a compass needle points.
3. If two curves intersected at point $P$, two tangents could be drawn at that single point, implying two distinct directions for the magnetic field vector $\\vec{B}$.
4. A physical compass needle possesses only one North pole; it cannot point in two different directions simultaneously.
5. Therefore, Reason (R) is the **exact and correct explanation** of Assertion (A).

---

**Part (b) — Direction Outside vs. Inside a Magnet:**
- **Outside the Magnet:** Field lines emerge from the **North pole ($N$)** and curve through space to enter the **South pole ($S$)**.
- **Inside the Magnet:** Field lines continue through the magnetic material from the **South pole ($S$) back to the North pole ($N$)**.
- This continuous circulation ensures that magnetic field lines never terminate.

---

**Part (c) — Closed Magnetic Loops vs. Open Electric Field Lines (JEE/NEET Bridge):**
1. **Electrostatic Field Lines:**
   - Isolated electric charges **exist in nature** (positive charges $+q$ and negative charges $-q$ can exist independently).
   - Electric field lines originate at positive charges and terminate at negative charges; they are **open curves**.
2. **Magnetic Field Lines:**
   - Isolated magnetic monopoles (a standalone North pole or South pole) **DO NOT EXIST in nature**.
   - If a bar magnet is broken in half, each piece immediately develops its own North and South poles.
   - By Gauss's Law for Magnetism:
     $$\\oint \\vec{B} \\cdot d\\vec{A} = 0$$
   - The net magnetic flux through any closed surface is identically zero, which mathematically requires all magnetic field lines to form **closed continuous loops** without beginnings or endings!
[/DERIVATION]

[RESULT]
- **(a) Assertion–Reason:** Both A and R are true, and R is the correct explanation of A.
- **(b) Field Directions:** Outside: $N \\to S$ | Inside: $S \\to N$.
- **(c) Closed Topology:** Arises because isolated magnetic monopoles do not exist ($\\oint \\vec{B} \\cdot d\\vec{A} = 0$).
[/RESULT]

[TIP]
**Concept Link to Class XII Physics:**
Remember this contrast:
- Electric field lines: **Open curves** (start at $+q$, end at $-q$).
- Magnetic field lines: **Closed loops** (no source or sink monopoles).
[/TIP]`,
  },

  {
    id: 'x-4-cbq-8',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 8 (AC Frequency, Time Period & Polarity Reversals — Board High-Yield)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
The alternating current (AC) supplied to households in India has an operating voltage of $220\\text{ V}$ and a frequency of $50\\text{ Hz}$.
(a) What is the time period of this alternating current?
(b) How many times does the electric current reverse its direction in $1\\text{ second}$?
(c) After what time interval does the current reverse its direction?
(d) State two important advantages of AC over Direct Current (DC) for long-distance power grids.
[/STATEMENT]

[DERIVATION]
**Step-by-Step Quantitative Analysis of Alternating Current:**

**1. Given Data:**
- Supply frequency: $f = 50\\text{ Hz} = 50\\text{ cycles/second}$
- RMS Voltage: $V_{\\text{rms}} = 220\\text{ V}$

---

**2. Part (a) — Time Period ($T$):**
- The time period is the duration required to complete one full cycle of oscillation:
  $$T = \\frac{1}{f} = \\frac{1}{50\\text{ s}^{-1}} = \\mathbf{0.02\\text{ seconds}} \\quad (20\\text{ milliseconds})$$

---

**3. Part (b) — Direction Reversals in $1\\text{ Second}$:**
- In one complete AC cycle, the waveform consists of one positive half-cycle and one negative half-cycle.
- Therefore, the current changes its direction of flow **twice in each cycle**:
  $$\\text{Reversals per cycle} = 2$$
- In $1\\text{ second}$, there are $50\\text{ cycles}$:
  $$\\text{Total reversals in } 1\\text{ second} = 2 \\times f = 2 \\times 50 = \\mathbf{100\\text{ times}}$$
  *(The electric current reverses its direction $100$ times every second in Indian domestic circuits).*

---

**4. Part (c) — Time Interval Between Direction Reversals:**
- The current reverses its direction at the end of every half-cycle:
  $$t_{\\text{reversal}} = \\frac{T}{2} = \\frac{0.02\\text{ s}}{2} = \\mathbf{0.01\\text{ seconds}} \\quad (10\\text{ milliseconds})$$
  *(Every $1/100\\text{th}$ of a second, the direction of electron drift flips).*

---

**5. Part (d) — Two Major Advantages of AC over DC:**
1. **Low Transmission Energy Losses via Transformers:**
   - AC voltage can be stepped up efficiently to extremely high voltages (e.g. $132\\text{ kV}, 400\\text{ kV}$) using step-up transformers at power generating stations.
   - Since power $P = V I$, higher transmission voltage drastically reduces current $I$.
   - Joule heat loss in transmission lines is $H = I^2 R t$. By reducing current by a factor of $100$, line power loss drops by a factor of $100^2 = 10,000$!
   - At destination cities, step-down transformers safely reduce voltage back to $220\\text{ V}$. DC cannot be stepped up or down easily with transformers.
2. **Economic Generation & Robust Motors:**
   - AC generators and induction motors have no sliding split-ring commutators or brushes, making them cheaper, highly robust, and requiring minimal maintenance.
[/DERIVATION]

[RESULT]
- **(a) Time Period:** $T = 0.02\\text{ s}$ ($20\\text{ ms}$)
- **(b) Reversals per Second:** $2 \\times 50 = \\mathbf{100\\text{ times/second}}$
- **(c) Reversal Interval:** $T/2 = \\mathbf{0.01\\text{ s}}$ ($1/100\\text{ s}$)
- **(d) AC Advantages:** Transmitted over long distances with minimal power loss via transformers; cheaper and simpler equipment.
[/RESULT]

[TIP]
**Common Trap:**
Do not confuse frequency ($50\\text{ Hz}$) with reversals per second ($100\\text{ reversals/s}$). Remember: 1 Cycle = 2 Reversals!
[/TIP]`,
  },

  {
    id: 'x-4-cbq-9',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 9 (Domestic Wiring Fault Diagnosis — Live vs. Neutral Trap — CBSE Board Favourite)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
An electrician inspects the domestic wiring schematic of a newly constructed house and identifies three major safety errors:
- **Fault 1:** The wall switch for the bathroom geyser is connected in the **Neutral wire** instead of the Live wire.
- **Fault 2:** A $2.2\\text{ kW}$ geyser is connected to a $5\\text{ A}$ lighting circuit socket.
- **Fault 3:** The top pin of the 3-pin socket is left floating (not connected to the green Earth wire).

For each fault:
(a) Explain the exact hazard (shock or fire) created.
(b) State the correct wiring modification required.
[/STATEMENT]

[DERIVATION]
**Engineering Safety & Fault Diagnosis:**

**1. Fault 1: Switch in the Neutral Wire:**
- **Hazard Created (Severe Electrocution Risk):**
  - When the switch is turned OFF, it breaks the neutral return path, so current stops and the geyser appears non-operational.
  - However, because the Live wire is still directly connected to the appliance heating coil, the **entire internal circuitry remains live at $220\\text{ V}$**!
  - If a person attempts to repair or clean the geyser assuming it is safe because the switch is off, touching the heating element or wet casing while grounded on the wet floor will cause **fatal electrocution** ($220\\text{ V} \\to 0\\text{ V}$).
- **Correct Modification:**
  - Wall switches and fuses must **ALWAYS be wired strictly in the LIVE WIRE**!
  - When a switch in the Live wire is opened, the appliance is completely isolated from the $220\\text{ V}$ high potential.

---

**2. Fault 2: Heavy Appliance on $5\\text{ A}$ Lighting Line:**
- **Hazard Created (Overloading & Fire Risk):**
  - Operating current of $2.2\\text{ kW}$ geyser:
    $$I = \\frac{P}{V} = \\frac{2200\\text{ W}}{220\\text{ V}} = 10\\text{ A}$$
  - The $5\\text{ A}$ thin wiring is designed to carry a maximum safe current of only $5\\text{ A}$.
  - Forcing $10\\text{ A}$ through $5\\text{ A}$ wires generates $4\\times$ more Joule heat ($H \\propto I^2$).
  - If the fuse does not blow immediately (or if someone replaces it with thick wire), the wiring inside the wall melts, burning insulation and causing house fires.
- **Correct Modification:**
  - The geyser must be connected to a dedicated **$15\\text{ A}$ power circuit line** using heavy-gauge copper conductors.

---

**3. Fault 3: Disconnected Earth Pin:**
- **Hazard Created (Metallic Body Shock Hazard):**
  - If internal wire insulation wears out and the Live wire touches the metallic tank of the geyser, the tank becomes energized at $220\\text{ V}$.
  - Without an Earth wire to ground the fault, anyone touching the geyser or hot water stream provides the return path to ground and suffers a severe electric shock.
- **Correct Modification:**
  - Connect the top socket pin to the building's **green Earth wire**, bonding the metallic geyser body directly to zero ground potential.
[/DERIVATION]

[RESULT]
- **Fault 1:** Appliance stays live at $220\\text{ V}$ even when switched off $\\implies$ Connect switch in **Live wire**.
- **Fault 2:** Overloads thin $5\\text{ A}$ wiring ($I = 10\\text{ A}$) $\\implies$ Connect to dedicated **$15\\text{ A}$ power circuit**.
- **Fault 3:** No ground fault path; metal body becomes live $\\implies$ Bond metal chassis to **green Earth wire**.
[/RESULT]

[TIP]
**Summary Rule of Domestic Safety:**
- **Switches & Fuses:** In **LIVE wire** (Red).
- **Metallic Bodies:** Connected to **EARTH wire** (Green).
- **Appliances:** Connected in **PARALLEL** across Live and Neutral.
[/TIP]`,
  },

  {
    id: 'x-4-cbq-10',
    classLevel: 'X',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 10 (Overloading vs. Short-Circuiting Quantitative Case Study)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A domestic kitchen power circuit operated at $220\\text{ V}$ is protected by a $15\\text{ A}$ fuse. The following three appliances are plugged into the same line and switched on simultaneously:
- A microwave oven rated $2.0\\text{ kW}$
- An electric kettle rated $1.5\\text{ kW}$
- A food mixer rated $500\\text{ W}$

(a) Calculate the total current drawn from the mains line and determine whether the $15\\text{ A}$ fuse will blow.
(b) Clearly differentiate between **overloading** and **short-circuiting** in terms of causes and circuit resistance.
(c) Explain why replacing a blown fuse wire with a piece of thick copper wire is an extremely dangerous and illegal practice.
[/STATEMENT]

[DERIVATION]
**Comprehensive Quantitative Case Study:**

**Part (a) — Total Kitchen Load Current Calculation:**
1. **Total Power Consumed ($P_{\\text{total}}$):**
   $$P_{\\text{total}} = 2000\\text{ W} + 1500\\text{ W} + 500\\text{ W} = \\mathbf{4000\\text{ W}} \\quad (4\\text{ kW})$$
2. **Total Current Drawn from $220\\text{ V}$ Mains ($I_{\\text{total}}$):**
   $$I_{\\text{total}} = \\frac{P_{\\text{total}}}{V} = \\frac{4000\\text{ W}}{220\\text{ V}} = \\frac{200}{11}\\text{ A} = \\mathbf{18.18\\text{ A}}$$
3. **Fuse Comparison:**
   - Rated capacity of fuse: $I_{\\text{fuse}} = 15\\text{ A}$.
   - Actual current drawn: $18.18\\text{ A} > 15\\text{ A}$.
   - **Conclusion:** The line is **overloaded by $3.18\\text{ A}$ ($21\\%$)**!
   - Excessive Joule heat ($I^2Rt$) will melt the lead-tin fuse wire, **blowing the fuse and disconnecting the power**.

---

**Part (b) — Overloading vs. Short-Circuiting Comparison:**
| Parameter | Overloading | Short-Circuiting |
| :--- | :--- | :--- |
| **Physical Cause** | Too many appliances switched on at once; load exceeds line rating | Direct physical contact between Live and Neutral wires |
| **Circuit Resistance** | Finite, but equivalent resistance drops too low | Resistance drops abruptly to **near-zero ($R \\to 0$)** |
| **Current Magnitude** | Exceeds safe limit moderately ($1.2\\times$ to $2\\times$ rating) | Enormous, explosive current spike (tens to hundreds of amperes) |
| **Safety Response** | Fuse melts due to gradual thermal accumulation | Fuse melts instantaneously to prevent immediate explosion/fire |

---

**Part (c) — The Hazard of Using Thick Copper Wire as a Fuse:**
1. **Inappropriate Melting Point:**
   - Standard fuse wire is made of a **tin-lead alloy** with a low melting point ($\\approx 183^{\\circ}\\text{C}$–$230^{\\circ}\\text{C}$) that melts safely under overcurrent.
   - Copper has a very high melting point of **$1085^{circ}\\text{C}$**.
2. **Excessive Current Capacity:**
   - A thick piece of copper wire has near-zero resistance and can carry huge currents ($50\\text{ A}$ to $100\\text{ A}$) without melting.
   - If an overload ($18.18\\text{ A}$) or short circuit occurs, the thick copper wire **WILL NOT MELT**.
   - Instead, the thin insulated copper wires running inside wooden walls and conduits will overheat, melt their PVC insulation, catch fire, and burn the building down!
[/DERIVATION]

[RESULT]
- **(a) Total Current:** $I = 18.18\\text{ A} > 15\\text{ A}$ $\\implies$ The **$15\\text{ A}$ fuse blows**.
- **(b) Core Distinction:** Overload is excessive operational load; short circuit is zero-resistance fault.
- **(c) Copper Fuse Hazard:** Copper will not melt at low temperatures ($1085^{circ}\\text{C}$), destroying the safety protection and creating severe fire hazards.
[/RESULT]

[TIP]
**Fuse Replacement Rule:**
Always replace a blown fuse with another cartridge fuse having the **EXACT SAME current rating** ($5\\text{ A}$ or $15\\text{ A}$) specified by the electrical manufacturer!
[/TIP]`,
  },

];
