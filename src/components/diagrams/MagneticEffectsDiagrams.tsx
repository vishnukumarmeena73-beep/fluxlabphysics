/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated React components for Class X Chapter 4: Magnetic Effects of Electric Current.
 * Covers Bar Magnet Field, Straight Conductor, Circular Loop & Solenoid, Magnetic Force & Fleming's Left-Hand Rule, and Domestic Electric Circuits.
 */

import React from 'react';

/* ==========================================================================
   1. INDIVIDUAL SVG COMPONENTS
   ========================================================================== */
export const BarMagnetFieldSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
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

  
  
  <path d="M 170 85 C 150 40 270 40 250 85" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="205" y1="51" x2="215" y2="51" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <path d="M 155 88 C 120 18 300 18 265 88" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="205" y1="36" x2="215" y2="36" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <path d="M 140 92 C 80 -8 340 -8 280 92" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="205" y1="20" x2="215" y2="20" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  
  <path d="M 170 115 C 150 160 270 160 250 115" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="205" y1="149" x2="215" y2="149" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <path d="M 155 112 C 120 182 300 182 265 112" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="205" y1="164" x2="215" y2="164" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <path d="M 140 108 C 80 208 340 208 280 108" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="205" y1="180" x2="215" y2="180" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <path d="M 140 100 L 20 100" fill="none" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>
  <path d="M 142 95 C 100 85 50 60 25 45" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="60" y1="67" x2="45" y2="58" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>
  <path d="M 142 105 C 100 115 50 140 25 155" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="60" y1="133" x2="45" y2="142" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <path d="M 400 100 L 280 100" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="360" y1="100" x2="340" y2="100" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>
  <path d="M 395 45 C 370 60 320 85 278 95" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="365" y1="63" x2="345" y2="74" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>
  <path d="M 395 155 C 370 140 320 115 278 105" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="365" y1="137" x2="345" y2="126" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <rect x="140" y="85" width="70" height="30" fill="#f43f5e" rx="3"/>
  <rect x="210" y="85" width="70" height="30" fill="#0284c7" rx="3"/>
  <line x1="210" y1="85" x2="210" y2="115" stroke="#0f172a" strokeWidth="2"/>
  <text x="170" y="105" fill="#ffffff" fontSize="14" fontWeight="bold">{"N"}</text>
  <text x="240" y="105" fill="#ffffff" fontSize="14" fontWeight="bold">{"S"}</text>

  
  <line x1="270" y1="94" x2="150" y2="94" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 2"/>
  <line x1="270" y1="106" x2="150" y2="106" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 2"/>
  <line x1="215" y1="94" x2="205" y2="94" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#arr-mag-w)"/>
  <line x1="215" y1="106" x2="205" y2="106" stroke="#ffffff" strokeWidth="1.5" markerEnd="url(#arr-mag-w)"/>

  
  <g transform="translate(210, 36)">
    <circle cx="0" cy="0" r="9" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5"/>
    <polygon points="0,-7 3,0 -3,0" fill="#f43f5e"/>
    <polygon points="0,7 3,0 -3,0" fill="#38bdf8"/>
    <circle cx="0" cy="0" r="1.5" fill="#ffffff"/>
  </g>
  <text x="225" y="40" fill="#fbbf24" fontSize="9" fontWeight="bold">{"Compass Needle"}</text>

  
  <text x="25" y="24" fill="#38bdf8" fontSize="9.5" fontWeight="bold">{"Outside: N → S"}</text>
  <text x="160" y="133" fill="#ffffff" fontSize="9" fontWeight="bold">{"Inside Magnet: S → N (Closed Loops)"}</text>
</svg>
);

export const StraightWireFieldSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-str-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
    </marker>
    <marker id="arr-str-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
  </defs>

  
  <polygon points="60,140 140,65 360,65 280,140" fill="#0f172a" stroke="#475569" strokeWidth="2"/>
  <text x="75" y="85" fill="#64748b" fontSize="10" fontWeight="bold">{"Horizontal Cardboard"}</text>

  
  <line x1="210" y1="190" x2="210" y2="105" stroke="#f59e0b" strokeWidth="4"/>
  <line x1="210" y1="175" x2="210" y2="145" stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arr-str-w)"/>

  
  
  <ellipse cx="210" cy="102" rx="95" ry="30" fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 2"/>
  <line x1="210" y1="132" x2="225" y2="132" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>
  <line x1="210" y1="72" x2="195" y2="72" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <ellipse cx="210" cy="102" rx="65" ry="21" fill="none" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="210" y1="123" x2="225" y2="123" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>
  <line x1="210" y1="81" x2="195" y2="81" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-mag-b)"/>

  
  <ellipse cx="210" cy="102" rx="35" ry="12" fill="none" stroke="#38bdf8" strokeWidth="2.2"/>
  <line x1="210" y1="114" x2="223" y2="114" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-mag-b)"/>
  <line x1="210" y1="90" x2="197" y2="90" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-mag-b)"/>

  
  <ellipse cx="210" cy="102" rx="6" ry="3" fill="#020617" stroke="#f59e0b" strokeWidth="1.5"/>

  
  <line x1="210" y1="102" x2="210" y2="15" stroke="#f59e0b" strokeWidth="4"/>
  <line x1="210" y1="65" x2="210" y2="35" stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arr-str-w)"/>
  <text x="218" y="30" fill="#fbbf24" fontSize="12" fontWeight="bold">{"Current I ↑"}</text>

  
  <rect x="290" y="10" width="120" height="52" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2"/>
  <text x="298" y="25" fill="#38bdf8" fontSize="9" fontWeight="bold">{"Right-Hand Thumb Rule:"}</text>
  <text x="298" y="38" fill="#e2e8f0" fontSize="8.5">{"Thumb = Current I (Up)"}</text>
  <text x="298" y="51" fill="#34d399" fontSize="8.5">{"Fingers = B (Anti-Clockwise)"}</text>

  
  <rect x="15" y="145" width="135" height="46" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="32" cy="160" r="7" fill="#020617" stroke="#38bdf8" strokeWidth="1.5"/>
  <circle cx="32" cy="160" r="2.5" fill="#38bdf8"/>
  <text x="44" y="163" fill="#38bdf8" fontSize="9" fontWeight="bold">{"⊙ Out of Page"}</text>

  <circle cx="32" cy="178" r="7" fill="#020617" stroke="#f43f5e" strokeWidth="1.5"/>
  <line x1="28" y1="174" x2="36" y2="182" stroke="#f43f5e" strokeWidth="1.5"/>
  <line x1="36" y1="174" x2="28" y2="182" stroke="#f43f5e" strokeWidth="1.5"/>
  <text x="44" y="181" fill="#f43f5e" fontSize="9" fontWeight="bold">{"⊗ Into Page"}</text>

  
  <text x="175" y="185" fill="#34d399" fontSize="10" fontWeight="bold">{"B ∝ I  and  B ∝ 1/r (Crowded lines = Stronger field)"}</text>
</svg>
);

export const CircularLoopFieldSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-cir-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
    </marker>
    <marker id="arr-cir-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
  </defs>

  
  <polygon points="30,135 90,75 310,75 250,135" fill="#0f172a" stroke="#334155" strokeWidth="1.8"/>

  
  
  <path d="M 100 105 C 100 20 240 20 240 105" fill="none" stroke="#f59e0b" strokeWidth="3.5"/>
  
  <line x1="100" y1="75" x2="100" y2="55" stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arr-cir-y)"/>
  <line x1="240" y1="55" x2="240" y2="75" stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arr-cir-y)"/>

  
  <ellipse cx="100" cy="105" rx="16" ry="7" fill="none" stroke="#38bdf8" strokeWidth="1.5"/>
  <ellipse cx="100" cy="105" rx="32" ry="14" fill="none" stroke="#38bdf8" strokeWidth="1.5"/>

  
  <ellipse cx="240" cy="105" rx="16" ry="7" fill="none" stroke="#38bdf8" strokeWidth="1.5"/>
  <ellipse cx="240" cy="105" rx="32" ry="14" fill="none" stroke="#38bdf8" strokeWidth="1.5"/>

  
  <line x1="170" y1="165" x2="170" y2="35" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arr-cir-b)"/>
  <text x="180" y="48" fill="#38bdf8" fontSize="9.5" fontWeight="bold">{"B at Centre (Straight & Uniform)"}</text>

  
  <line x1="100" y1="105" x2="100" y2="165" stroke="#f59e0b" strokeWidth="3.5"/>
  <line x1="240" y1="105" x2="240" y2="165" stroke="#f59e0b" strokeWidth="3.5"/>

  
  <rect x="320" y="15" width="92" height="170" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2"/>
  <text x="326" y="32" fill="#fbbf24" fontSize="9" fontWeight="bold">{"CLOCK-FACE RULE"}</text>

  
  <circle cx="366" cy="68" r="22" fill="#020617" stroke="#f43f5e" strokeWidth="2"/>
  <text x="360" y="74" fill="#f43f5e" fontSize="18" fontWeight="bold">{"S"}</text>
  
  <path d="M 358 53 L 366 53" fill="none" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arr-mag-r)"/>
  <path d="M 374 83 L 366 83" fill="none" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arr-mag-r)"/>
  <text x="330" y="102" fill="#f43f5e" fontSize="8.5" fontWeight="bold">{"Clockwise = South (S)"}</text>

  
  <circle cx="366" cy="140" r="22" fill="#020617" stroke="#38bdf8" strokeWidth="2"/>
  <text x="359" y="146" fill="#38bdf8" fontSize="18" fontWeight="bold">{"N"}</text>
  
  <path d="M 358 152 L 358 144" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-mag-b)"/>
  <path d="M 374 128 L 374 136" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr-mag-b)"/>
  <text x="325" y="174" fill="#38bdf8" fontSize="8.5" fontWeight="bold">{"Anti-Clockwise = North (N)"}</text>
</svg>
);

export const SolenoidFieldSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-sol-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
    </marker>
    <marker id="arr-sol-y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/>
    </marker>
  </defs>

  
  
  <path d="M 330 90 C 370 20 70 20 110 90" fill="none" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="225" y1="36" x2="215" y2="36" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-sol-b)"/>

  
  <path d="M 330 110 C 370 180 70 180 110 110" fill="none" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="225" y1="164" x2="215" y2="164" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-sol-b)"/>

  
  <line x1="90" y1="88" x2="350" y2="88" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="210" y1="88" x2="230" y2="88" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-sol-b)"/>

  <line x1="80" y1="100" x2="360" y2="100" stroke="#38bdf8" strokeWidth="2.2"/>
  <line x1="210" y1="100" x2="230" y2="100" stroke="#38bdf8" strokeWidth="2.2" markerEnd="url(#arr-sol-b)"/>

  <line x1="90" y1="112" x2="350" y2="112" stroke="#38bdf8" strokeWidth="1.8"/>
  <line x1="210" y1="112" x2="230" y2="112" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-sol-b)"/>

  
  
  <path d="M 115 125 C 105 125 105 75 125 75 C 145 75 145 125 125 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 145 125 C 135 125 135 75 155 75 C 175 75 175 125 155 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 175 125 C 165 125 165 75 185 75 C 205 75 205 125 185 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 205 125 C 195 125 195 75 215 75 C 235 75 235 125 215 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 235 125 C 225 125 225 75 245 75 C 265 75 265 125 245 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 265 125 C 255 125 255 75 275 75 C 295 75 295 125 275 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 295 125 C 285 125 285 75 305 75 C 325 75 325 125 305 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>
  <path d="M 325 125 C 315 125 315 75 335 75 C 345 75 345 100 335 125" fill="none" stroke="#f59e0b" strokeWidth="3"/>

  
  <rect x="75" y="85" width="28" height="30" rx="4" fill="#0284c7"/>
  <text x="83" y="105" fill="#ffffff" fontSize="13" fontWeight="bold">{"S"}</text>

  <rect x="337" y="85" width="28" height="30" rx="4" fill="#f43f5e"/>
  <text x="344" y="105" fill="#ffffff" fontSize="13" fontWeight="bold">{"N"}</text>

  
  <line x1="115" y1="125" x2="115" y2="175" stroke="#94a3b8" strokeWidth="2"/>
  <line x1="335" y1="125" x2="335" y2="175" stroke="#94a3b8" strokeWidth="2"/>
  <line x1="115" y1="175" x2="180" y2="175" stroke="#94a3b8" strokeWidth="2"/>
  <line x1="260" y1="175" x2="335" y2="175" stroke="#94a3b8" strokeWidth="2"/>

  
  <g transform="translate(185, 163)">
    <line x1="0" y1="12" x2="12" y2="12" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="12" y1="2" x2="12" y2="22" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="18" y1="6" x2="18" y2="18" stroke="#f43f5e" strokeWidth="3.5"/>
    <line x1="18" y1="12" x2="26" y2="12" stroke="#94a3b8" strokeWidth="1.5"/>
    <line x1="26" y1="2" x2="26" y2="22" stroke="#38bdf8" strokeWidth="2.5"/>
    <line x1="32" y1="6" x2="32" y2="18" stroke="#f43f5e" strokeWidth="3.5"/>
    <line x1="32" y1="12" x2="44" y2="12" stroke="#94a3b8" strokeWidth="2"/>
    <text x="6" y="0" fill="#38bdf8" fontSize="9" fontWeight="bold">{"+"}</text>
    <text x="36" y="2" fill="#f43f5e" fontSize="9" fontWeight="bold">{"−"}</text>
  </g>

  
  <g transform="translate(235, 163)">
    <circle cx="10" cy="12" r="2.5" fill="#38bdf8"/>
    <path d="M 4 5 C 1 9 1 15 4 19" fill="none" stroke="#e2e8f0" strokeWidth="1.8"/>
    <path d="M 16 5 C 19 9 19 15 16 19" fill="none" stroke="#e2e8f0" strokeWidth="1.8"/>
  </g>

  
  <rect x="155" y="52" width="130" height="20" rx="4" fill="#0f172a" stroke="#34d399" strokeWidth="1"/>
  <text x="162" y="66" fill="#34d399" fontSize="9" fontWeight="bold">{"UNIFORM FIELD INSIDE"}</text>
</svg>
);

export const KickingWireForceSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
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

  
  
  <path d="M 120 40 L 260 40 L 280 60 L 140 60 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5"/>
  <text x="195" y="55" fill="#ffffff" fontSize="13" fontWeight="bold">{"S Pole"}</text>

  
  <path d="M 120 40 L 120 150 L 140 170 L 140 60 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.5"/>

  
  <path d="M 120 150 L 260 150 L 280 170 L 140 170 Z" fill="#f43f5e" stroke="#f87171" strokeWidth="1.5"/>
  <text x="195" y="166" fill="#ffffff" fontSize="13" fontWeight="bold">{"N Pole"}</text>

  
  <line x1="170" y1="145" x2="170" y2="68" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#arr-for-b)"/>
  <line x1="210" y1="145" x2="210" y2="68" stroke="#38bdf8" strokeWidth="2.2" markerEnd="url(#arr-for-b)"/>
  <line x1="250" y1="145" x2="250" y2="68" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#arr-for-b)"/>
  <text x="216" y="85" fill="#38bdf8" fontSize="10" fontWeight="bold">{"B ↑"}</text>

  
  
  <line x1="140" y1="10" x2="160" y2="105" stroke="#94a3b8" strokeWidth="1.5"/>
  <line x1="280" y1="10" x2="260" y2="105" stroke="#94a3b8" strokeWidth="1.5"/>

  
  <rect x="150" y="100" width="120" height="10" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5"/>
  <text x="135" y="109" fill="#fbbf24" fontSize="11" fontWeight="bold">{"A"}</text>
  <text x="275" y="109" fill="#fbbf24" fontSize="11" fontWeight="bold">{"B"}</text>

  
  <line x1="240" y1="105" x2="180" y2="105" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arr-for-y)"/>
  <text x="200" y="122" fill="#fbbf24" fontSize="9.5" fontWeight="bold">{"Current I (B → A)"}</text>

  
  <line x1="150" y1="105" x2="60" y2="105" stroke="#34d399" strokeWidth="3.5" markerEnd="url(#arr-for-g)"/>
  <rect x="40" y="118" width="95" height="36" rx="5" fill="#0f172a" stroke="#34d399" strokeWidth="1.2"/>
  <text x="46" y="132" fill="#34d399" fontSize="9.5" fontWeight="bold">{"FORCE (F)"}</text>
  <text x="46" y="146" fill="#e2e8f0" fontSize="8.5">{"Rod kicks to Left"}</text>

  
  <rect x="300" y="10" width="112" height="68" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.2"/>
  <text x="306" y="24" fill="#fbbf24" fontSize="9" fontWeight="bold">{"Force Factors:"}</text>
  <text x="306" y="38" fill="#e2e8f0" fontSize="8.5">{"• F ∝ B (Magnet)"}</text>
  <text x="306" y="50" fill="#e2e8f0" fontSize="8.5">{"• F ∝ I (Current)"}</text>
  <text x="306" y="62" fill="#e2e8f0" fontSize="8.5">{"• F ∝ L (Length)"}</text>
  <text x="306" y="74" fill="#34d399" fontSize="8.5">{"Max at 90° (I ⊥ B)"}</text>
</svg>
);

export const FlemingsLeftHandRuleSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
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

  
  
  <line x1="160" y1="130" x2="160" y2="25" stroke="#34d399" strokeWidth="4" markerEnd="url(#arr-fl-g)"/>
  <rect x="85" y="15" width="65" height="32" rx="4" fill="#0f172a" stroke="#34d399" strokeWidth="1.2"/>
  <text x="92" y="28" fill="#34d399" fontSize="10" fontWeight="bold">{"THUMB"}</text>
  <text x="92" y="41" fill="#e2e8f0" fontSize="9">{"Force (F)"}</text>

  
  <line x1="160" y1="130" x2="305" y2="130" stroke="#38bdf8" strokeWidth="4" markerEnd="url(#arr-fl-b)"/>
  <rect x="312" y="115" width="98" height="32" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2"/>
  <text x="318" y="128" fill="#38bdf8" fontSize="10" fontWeight="bold">{"FOREFINGER"}</text>
  <text x="318" y="141" fill="#e2e8f0" fontSize="9">{"Field (B)"}</text>

  
  <line x1="160" y1="130" x2="80" y2="175" stroke="#fbbf24" strokeWidth="4" markerEnd="url(#arr-fl-y)"/>
  <rect x="15" y="160" width="105" height="32" rx="4" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2"/>
  <text x="21" y="173" fill="#fbbf24" fontSize="10" fontWeight="bold">{"MIDDLE FINGER"}</text>
  <text x="21" y="186" fill="#e2e8f0" fontSize="9">{"Current (I)"}</text>

  
  
  <path d="M 160 112 L 178 112 L 178 130" fill="none" stroke="#e2e8f0" strokeWidth="1.5"/>
  <circle cx="169" cy="121" r="1.5" fill="#e2e8f0"/>

  
  <path d="M 160 114 L 144 123 L 144 139" fill="none" stroke="#e2e8f0" strokeWidth="1.2"/>

  
  <path d="M 174 130 L 164 136 L 150 136" fill="none" stroke="#e2e8f0" strokeWidth="1.2"/>

  
  <rect x="235" y="25" width="170" height="75" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5"/>
  <text x="245" y="44" fill="#fbbf24" fontSize="11" fontWeight="bold">{"MNEMONIC: \"F – B – I\""}</text>
  <text x="245" y="60" fill="#34d399" fontSize="9.5" fontWeight="bold">{"F = Force (Thumb)"}</text>
  <text x="245" y="74" fill="#38bdf8" fontSize="9.5" fontWeight="bold">{"B = Field (Forefinger)"}</text>
  <text x="245" y="88" fill="#fbbf24" fontSize="9.5" fontWeight="bold">{"I = Current (Middle finger)"}</text>

  
  <text x="135" y="188" fill="#f87171" fontSize="9" fontWeight="bold">{"Note: Current I is OPPOSITE to electron velocity!"}</text>
</svg>
);

export const DomesticCircuitSvg: React.FC = () => (
<svg viewBox="0 0 540 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-dom-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f43f5e"/>
    </marker>
  </defs>

  
  
  <line x1="20" y1="35" x2="160" y2="35" stroke="#10b981" strokeWidth="2.5"/>
  <circle cx="20" cy="35" r="4" fill="#10b981"/>
  <text x="25" y="25" fill="#10b981" fontSize="10" fontWeight="bold">{"Earth Wire (E)"}</text>

  
  <line x1="50" y1="35" x2="50" y2="70" stroke="#10b981" strokeWidth="2"/>
  <line x1="40" y1="70" x2="60" y2="70" stroke="#10b981" strokeWidth="2.5"/>
  <line x1="44" y1="74" x2="56" y2="74" stroke="#10b981" strokeWidth="2"/>
  <line x1="47" y1="78" x2="53" y2="78" stroke="#10b981" strokeWidth="1.5"/>
  <text x="65" y="76" fill="#10b981" fontSize="8">{"Local Earth Plate"}</text>

  
  <line x1="20" y1="95" x2="80" y2="95" stroke="#f43f5e" strokeWidth="3"/>
  <circle cx="20" cy="95" r="4" fill="#f43f5e"/>
  <text x="25" y="90" fill="#f43f5e" fontSize="10" fontWeight="bold">{"Live Wire (L, 220V)"}</text>

  
  <line x1="20" y1="140" x2="120" y2="140" stroke="#94a3b8" strokeWidth="3"/>
  <circle cx="20" cy="140" r="4" fill="#94a3b8"/>
  <text x="25" y="155" fill="#cbd5e1" fontSize="10" fontWeight="bold">{"Neutral Wire (N, 0V)"}</text>

  
  <rect x="80" y="85" width="28" height="20" rx="3" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.5"/>
  <line x1="84" y1="95" x2="104" y2="95" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="2 1"/>
  <line x1="108" y1="95" x2="120" y2="95" stroke="#f43f5e" strokeWidth="3"/>
  <text x="75" y="118" fill="#f43f5e" fontSize="8.5" fontWeight="bold">{"Board's Fuse"}</text>

  
  <rect x="120" y="75" width="55" height="80" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2"/>
  <rect x="128" y="85" width="39" height="18" rx="2" fill="#020617" stroke="#64748b" strokeWidth="1"/>
  <text x="133" y="98" fill="#34d399" fontSize="10" font-mono="true">{"0482"}</text>
  <text x="125" y="120" fill="#38bdf8" fontSize="8.5" fontWeight="bold">{"kWh Meter"}</text>
  <line x1="120" y1="95" x2="175" y2="95" stroke="#f43f5e" strokeWidth="2.5"/>
  <line x1="120" y1="140" x2="175" y2="140" stroke="#94a3b8" strokeWidth="2.5"/>

  
  <rect x="200" y="65" width="65" height="95" rx="5" fill="#0f172a" stroke="#fbbf24" strokeWidth="2"/>
  <text x="204" y="80" fill="#fbbf24" fontSize="8.5" fontWeight="bold">{"Distribution Box"}</text>
  <text x="208" y="92" fill="#94a3b8" fontSize="7.5">{"& Main Switch"}</text>
  
  <rect x="215" y="100" width="35" height="15" rx="2" fill="#020617" stroke="#f43f5e" strokeWidth="1.2"/>
  <text x="222" y="111" fill="#f43f5e" fontSize="8" fontWeight="bold">{"Fuse"}</text>
  
  <line x1="220" y1="130" x2="245" y2="122" stroke="#e2e8f0" strokeWidth="2.5"/>

  
  <line x1="175" y1="95" x2="200" y2="95" stroke="#f43f5e" strokeWidth="2.5"/>
  <line x1="175" y1="140" x2="200" y2="140" stroke="#94a3b8" strokeWidth="2.5"/>

  
  
  <line x1="160" y1="35" x2="520" y2="35" stroke="#10b981" strokeWidth="2.5"/>

  
  <line x1="265" y1="95" x2="520" y2="95" stroke="#f43f5e" strokeWidth="2.5"/>

  
  <line x1="265" y1="140" x2="520" y2="140" stroke="#94a3b8" strokeWidth="2.5"/>

  
  <g transform="translate(300, 35)">
    
    <line x1="25" y1="0" x2="25" y2="40" stroke="#10b981" strokeWidth="2"/>
    <circle cx="25" cy="0" r="3" fill="#10b981"/>
    
    <line x1="10" y1="60" x2="10" y2="46" stroke="#f43f5e" strokeWidth="2"/>
    <circle cx="10" cy="60" r="3" fill="#f43f5e"/>
    
    <line x1="40" y1="105" x2="40" y2="46" stroke="#94a3b8" strokeWidth="2"/>
    <circle cx="40" cy="105" r="3" fill="#94a3b8"/>
    
    <rect x="0" y="32" width="50" height="26" rx="4" fill="#020617" stroke="#475569" strokeWidth="1.5"/>
    
    <circle cx="25" cy="40" r="3.5" fill="#10b981"/>
    <circle cx="12" cy="48" r="2.5" fill="#f43f5e"/>
    <circle cx="38" cy="48" r="2.5" fill="#94a3b8"/>
    <text x="5" y="70" fill="#e2e8f0" fontSize="8">{"Socket 1"}</text>
  </g>

  
  <g transform="translate(385, 35)">
    
    <line x1="15" y1="60" x2="15" y2="45" stroke="#f43f5e" strokeWidth="2"/>
    <circle cx="15" cy="60" r="3" fill="#f43f5e"/>
    
    <circle cx="15" cy="45" r="2" fill="#fbbf24"/>
    <line x1="15" y1="45" x2="22" y2="38" stroke="#fbbf24" strokeWidth="2"/>
    <circle cx="25" cy="38" r="2" fill="#fbbf24"/>
    <line x1="25" y1="38" x2="25" y2="28" stroke="#f43f5e" strokeWidth="2"/>
    
    <circle cx="25" cy="20" r="8" fill="#020617" stroke="#fbbf24" strokeWidth="1.5"/>
    <path d="M 21 21 C 21 16 29 16 29 21" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
    
    <line x1="25" y1="12" x2="35" y2="12" stroke="#94a3b8" strokeWidth="2"/>
    <line x1="35" y1="12" x2="35" y2="105" stroke="#94a3b8" strokeWidth="2"/>
    <circle cx="35" cy="105" r="3" fill="#94a3b8"/>
    <text x="12" y="75" fill="#e2e8f0" fontSize="8">{"Lamp"}</text>
  </g>

  
  <g transform="translate(460, 20)">
    
    <line x1="25" y1="15" x2="25" y2="25" stroke="#10b981" strokeWidth="2"/>
    <circle cx="25" cy="15" r="3" fill="#10b981"/>
    
    <rect x="5" y="25" width="40" height="42" rx="4" fill="#0f172a" stroke="#10b981" strokeWidth="1.8"/>
    <text x="12" y="48" fill="#10b981" fontSize="8" fontWeight="bold">{"Geyser"}</text>
    
    <path d="M 12 55 L 18 52 L 24 58 L 30 52 L 36 55" fill="none" stroke="#f43f5e" strokeWidth="1.5"/>
    
    <line x1="12" y1="75" x2="12" y2="67" stroke="#f43f5e" strokeWidth="2"/>
    <circle cx="12" cy="75" r="3" fill="#f43f5e"/>
    <line x1="38" y1="120" x2="38" y2="67" stroke="#94a3b8" strokeWidth="2"/>
    <circle cx="38" cy="120" r="3" fill="#94a3b8"/>
    <text x="5" y="80" fill="#e2e8f0" fontSize="8">{"15A Load"}</text>
  </g>

  
  <text x="80" y="185" fill="#34d399" fontSize="10" fontWeight="bold">{"Key Safety Rule: Switches and Fuses are ALWAYS wired in the LIVE wire (Red)!"}</text>
</svg>
);

/* ==========================================================================
   2. EXPORTED DIAGRAM GALLERIES
   ========================================================================== */
export const BarMagnetDiagram: React.FC = () => (
  <div className="my-6 not-prose max-w-2xl mx-auto">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Magnetic Field Lines Around a Bar Magnet"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"NCERT Fig. 12.4"}</span>
      </div>
      <BarMagnetFieldSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Closed Loops:"}</span> <span className="text-slate-100">{"Field lines emerge from North (N) and merge at South (S) outside; travel S → N inside"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Relative Strength:"}</span> <span className="text-slate-100">{"Degree of line crowding indicates field strength; strongest near the magnetic poles"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Non-Intersection:"}</span> <span className="text-slate-100">{"Two lines never cross because a compass needle can only point in one unique direction"}</span></div>
      </div>
    </div>
  </div>
);

export const StraightWireDiagram: React.FC = () => (
  <div className="my-6 not-prose max-w-2xl mx-auto">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Magnetic Field Due to a Straight Current-Carrying Conductor"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Right-Hand Thumb Rule"}</span>
      </div>
      <StraightWireFieldSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Field Pattern:"}</span> <span className="text-slate-100">{"Concentric circles centered on the wire in planes perpendicular to the conductor"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Scaling Laws:"}</span> <span className="text-slate-100">{"Field strength B ∝ I (current) and B ∝ 1/r (inversely proportional to radial distance)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Rule & Notation:"}</span> <span className="text-slate-100">{"Thumb = Current; Fingers curl = B. ⊙ = Current out of page; ⊗ = Current into page"}</span></div>
      </div>
    </div>
  </div>
);

export const LoopAndSolenoidDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Circular Loop & Clock-Face Rule"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"NCERT Fig. 12.8"}</span>
      </div>
      <CircularLoopFieldSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Central Field:"}</span> <span className="text-slate-100">{"Curved circular rings straighten into parallel perpendicular lines at loop center"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Clock-Face Rule:"}</span> <span className="text-slate-100">{"Clockwise current gives South (S) face; Anti-clockwise current gives North (N) face"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Turn Scaling:"}</span> <span className="text-slate-100">{"B ∝ N (A coil with N turns produces N times the magnetic field of a single turn)"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Solenoid (Uniform Magnetic Field Inside)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"NCERT Fig. 12.10"}</span>
      </div>
      <SolenoidFieldSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Inside Solenoid:"}</span> <span className="text-slate-100">{"Straight, parallel, equidistant field lines indicating completely UNIFORM field"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Outside Solenoid:"}</span> <span className="text-slate-100">{"Field geometry is identically equivalent to that of a bar magnet"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Electromagnet:"}</span> <span className="text-slate-100">{"Inserting a soft-iron core inside multiplies field strength thousands of times"}</span></div>
      </div>
    </div>
  </div>
);

export const ForceAndFlemingDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Force on Current-Carrying Conductor"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Kicking-Wire Experiment"}</span>
      </div>
      <KickingWireForceSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Kicking Effect:"}</span> <span className="text-slate-100">{"Aluminium rod AB suspended in horseshoe magnet experiences mechanical force"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Dependence:"}</span> <span className="text-slate-100">{"Force increases with current I, magnetic field strength B, and rod length L"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Angle Factor:"}</span> <span className="text-slate-100">{"Maximum force when conductor is perpendicular to field (I ⊥ B); zero when parallel"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Fleming's Left-Hand Rule (F-B-I)"}</span>
        <span className="text-[10px] font-semibold bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded-full">{"Core Board Rule"}</span>
      </div>
      <FlemingsLeftHandRuleSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Thumb (F):"}</span> <span className="text-slate-100">{"Direction of Force / Mechanical Motion of the conductor"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Forefinger (B):"}</span> <span className="text-slate-100">{"Direction of the Magnetic Field (North to South)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Middle Finger (I):"}</span> <span className="text-slate-100">{"Direction of Conventional Current (opposite to electron velocity)"}</span></div>
      </div>
    </div>
  </div>
);

export const DomesticCircuitDiagram: React.FC = () => (
  <div className="my-6 not-prose max-w-3xl mx-auto">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Standard Domestic Electric Circuit (220 V, 50 Hz AC)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"NCERT Fig. 12.13"}</span>
      </div>
      <DomesticCircuitSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Three Wires:"}</span> <span className="text-slate-100">{"Live (Red/Brown, 220 V), Neutral (Black/Blue, 0 V), Earth (Green/Yellow, Safety)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Safety Architecture:"}</span> <span className="text-slate-100">{"Main Fuse & switches are STRICTLY in Live wire; all appliances are connected in PARALLEL"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Earthing Role:"}</span> <span className="text-slate-100">{"Provides a low-resistance return path to ground, preventing fatal shocks from metallic bodies"}</span></div>
      </div>
    </div>
  </div>
);

export const MagneticEffectsDiagrams: React.FC = () => (
  <div className="space-y-6">
    <BarMagnetDiagram />
    <StraightWireDiagram />
    <LoopAndSolenoidDiagrams />
    <ForceAndFlemingDiagrams />
    <DomesticCircuitDiagram />
  </div>
);

export default MagneticEffectsDiagrams;
