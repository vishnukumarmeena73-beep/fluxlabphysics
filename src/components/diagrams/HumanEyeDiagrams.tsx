/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated React components for Class X Chapter 2: The Human Eye and the Colourful World.
 * Covers Vision Defects & Corrections, Prism Refraction & Dispersion, and Atmospheric Phenomena.
 */

import React from 'react';

export function lineY(x1: number, y1: number, x2: number, y2: number, targetX: number): number {
  return Number((y1 + ((y2 - y1) / (x2 - x1)) * (targetX - x1)).toFixed(2));
}

/* ==========================================================================
   1. INDIVIDUAL SVG COMPONENTS
   ========================================================================== */
export const MyopicDefectSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <line x1="15" y1="100" x2="395" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <path d="M 225 50 C 275 45 355 60 355 100 C 355 140 275 155 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" strokeWidth="2"/>
  
  <path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" strokeWidth="2.5"/>
  
  <path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2"/>
  
  <path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#f43f5e" strokeWidth="3"/>
  
  <line x1="25" y1="80" x2="135" y2="80" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-myo-def)"/>
  <line x1="135" y1="80" x2="235" y2="80" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="25" y1="120" x2="135" y2="120" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-myo-def)"/>
  <line x1="135" y1="120" x2="235" y2="120" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="235" y1="80" x2="270" y2="91.7" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-myo-def)"/>
  <line x1="270" y1="91.7" x2="295" y2="100" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="235" y1="120" x2="270" y2="108.3" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-myo-def)"/>
  <line x1="270" y1="108.3" x2="295" y2="100" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="295" y1="100" x2="350" y2="116.7" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2"/>
  <line x1="295" y1="100" x2="350" y2="83.3" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2"/>
  
  <circle cx="295" cy="100" r="3.5" fill="#ef4444"/>
  <text x="268" y="118" fill="#ef4444" fontSize="9" fontWeight="bold">Focus F'</text>
  
  <text x="200" y="45" fill="#38bdf8" fontSize="10" fontWeight="bold">Cornea</text>
  <text x="230" y="32" fill="#38bdf8" fontSize="10" fontWeight="bold">Eye Lens</text>
  <text x="325" y="45" fill="#f43f5e" fontSize="10" fontWeight="bold">Retina</text>
  <text x="265" y="180" fill="#f87171" fontSize="9.5" fontWeight="bold">Image formed IN FRONT of retina</text>
</svg>
);

export const MyopicCorrectionSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <line x1="15" y1="100" x2="395" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <path d="M 225 50 C 275 45 355 60 355 100 C 355 140 275 155 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" strokeWidth="2"/>
  <path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" strokeWidth="2.5"/>
  <path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2"/>
  <path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#34d399" strokeWidth="3"/>
  
  <path d="M 134 50 L 146 50 C 142 75 142 125 146 150 L 134 150 C 138 125 138 75 134 50 Z" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.8"/>
  <text x="110" y="38" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Concave Lens</text>
  
  <circle cx="55" cy="100" r="3.5" fill="#f59e0b"/>
  <text x="35" y="118" fill="#f59e0b" fontSize="9" fontWeight="bold">Far Point O</text>
  
  <line x1="15" y1="80" x2="80" y2="80" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-myo-cor)"/>
  <line x1="80" y1="80" x2="140" y2="80" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="15" y1="120" x2="80" y2="120" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-myo-cor)"/>
  <line x1="80" y1="120" x2="140" y2="120" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="140" y1="80" x2="190" y2="68.24" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-myo-cor)"/>
  <line x1="190" y1="68.24" x2="235" y2="57.65" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="140" y1="120" x2="190" y2="131.76" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-myo-cor)"/>
  <line x1="190" y1="131.76" x2="235" y2="142.35" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="55" y1="100" x2="140" y2="80" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  <line x1="55" y1="100" x2="140" y2="120" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="235" y1="57.65" x2="300" y2="81.59" stroke="#34d399" strokeWidth="1.6" markerEnd="url(#arr-eye-g-myo-cor)"/>
  <line x1="300" y1="81.59" x2="350" y2="100" stroke="#34d399" strokeWidth="1.6"/>
  <line x1="235" y1="142.35" x2="300" y2="118.41" stroke="#34d399" strokeWidth="1.6" markerEnd="url(#arr-eye-g-myo-cor)"/>
  <line x1="300" y1="118.41" x2="350" y2="100" stroke="#34d399" strokeWidth="1.6"/>
  
  <circle cx="350" cy="100" r="3.5" fill="#34d399"/>
  <text x="260" y="180" fill="#34d399" fontSize="9.5" fontWeight="bold">Sharp Image focused ON retina</text>
</svg>
);

export const HypermetropicDefectSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <line x1="15" y1="100" x2="405" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <path d="M 225 50 C 275 48 350 62 350 100 C 350 138 275 152 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" strokeWidth="2"/>
  <path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" strokeWidth="2.5"/>
  <path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2"/>
  <path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#f43f5e" strokeWidth="3"/>
  
  <circle cx="75" cy="100" r="3.5" fill="#f59e0b"/>
  <text x="50" y="118" fill="#f59e0b" fontSize="9" fontWeight="bold">Near Point N (25 cm)</text>
  
  <line x1="75" y1="100" x2="160" y2="86.72" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-hyp-def)"/>
  <line x1="160" y1="86.72" x2="235" y2="75" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="75" y1="100" x2="160" y2="113.28" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-hyp-def)"/>
  <line x1="160" y1="113.28" x2="235" y2="125" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="235" y1="75" x2="295" y2="84.68" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-hyp-def)"/>
  <line x1="295" y1="84.68" x2="350" y2="93.55" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="235" y1="125" x2="295" y2="115.32" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-hyp-def)"/>
  <line x1="295" y1="115.32" x2="350" y2="106.45" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="350" y1="93.55" x2="390" y2="100" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="3 2"/>
  <line x1="350" y1="106.45" x2="390" y2="100" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="3 2"/>
  
  <circle cx="390" cy="100" r="3.5" fill="#ef4444"/>
  <text x="365" y="118" fill="#ef4444" fontSize="9" fontWeight="bold">Focus F'</text>
  
  <text x="260" y="180" fill="#f87171" fontSize="9.5" fontWeight="bold">Image formed BEHIND retina</text>
</svg>
);

export const HypermetropicCorrectionSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <line x1="15" y1="100" x2="395" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <path d="M 225 50 C 275 48 350 62 350 100 C 350 138 275 152 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" strokeWidth="2"/>
  <path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" strokeWidth="2.5"/>
  <path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2"/>
  <path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#34d399" strokeWidth="3"/>
  
  <path d="M 145 50 C 137 75 137 125 145 150 C 153 125 153 75 145 50 Z" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.8"/>
  <text x="120" y="38" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Convex Lens</text>
  
  <circle cx="35" cy="100" r="3" fill="#f59e0b"/>
  <text x="22" y="118" fill="#f59e0b" fontSize="8.5" fontWeight="bold">N' (Defective)</text>
  
  <circle cx="85" cy="100" r="3.5" fill="#38bdf8"/>
  <text x="75" y="118" fill="#38bdf8" fontSize="9" fontWeight="bold">N (25 cm)</text>
  
  <line x1="85" y1="100" x2="115" y2="86" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-hyp-cor)"/>
  <line x1="115" y1="86" x2="145" y2="72" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="85" y1="100" x2="115" y2="114" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-eye-b-hyp-cor)"/>
  <line x1="115" y1="114" x2="145" y2="128" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="145" y1="72" x2="195" y2="59.27" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-hyp-cor)"/>
  <line x1="195" y1="59.27" x2="235" y2="49.09" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="145" y1="128" x2="195" y2="140.73" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-eye-y-hyp-cor)"/>
  <line x1="195" y1="140.73" x2="235" y2="150.91" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="35" y1="100" x2="145" y2="72" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  <line x1="35" y1="100" x2="145" y2="128" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="235" y1="49.09" x2="300" y2="77.87" stroke="#34d399" strokeWidth="1.6" markerEnd="url(#arr-eye-g-hyp-cor)"/>
  <line x1="300" y1="77.87" x2="350" y2="100" stroke="#34d399" strokeWidth="1.6"/>
  <line x1="235" y1="150.91" x2="300" y2="122.13" stroke="#34d399" strokeWidth="1.6" markerEnd="url(#arr-eye-g-hyp-cor)"/>
  <line x1="300" y1="122.13" x2="350" y2="100" stroke="#34d399" strokeWidth="1.6"/>
  
  <circle cx="350" cy="100" r="3.5" fill="#34d399"/>
  <text x="260" y="180" fill="#34d399" fontSize="9.5" fontWeight="bold">Sharp Image focused ON retina</text>
</svg>
);

export const PrismRefractionSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <polygon points="200,30 120,165 280,165" fill="#1e293b" fillOpacity="0.8" stroke="#38bdf8" strokeWidth="2.2"/>
  <text x="195" y="24" fill="#38bdf8" fontSize="11" fontWeight="bold">A</text>
  <text x="108" y="175" fill="#94a3b8" fontSize="11" fontWeight="bold">B</text>
  <text x="284" y="175" fill="#94a3b8" fontSize="11" fontWeight="bold">C</text>
  <text x="190" y="52" fill="#fbbf24" fontSize="10" fontWeight="bold">∠A</text>

  
  <line x1="115" y1="82" x2="195" y2="130" stroke="#64748b" strokeWidth="1.3" strokeDasharray="3 3"/>
  <text x="105" y="80" fill="#94a3b8" fontSize="9.5">N₁</text>

  
  <line x1="285" y1="82" x2="205" y2="130" stroke="#64748b" strokeWidth="1.3" strokeDasharray="3 3"/>
  <text x="288" y="80" fill="#94a3b8" fontSize="9.5">N₂</text>

  
  <line x1="55" y1="143" x2="115" y2="120.8" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arr-eye-b-prism-ref)"/>
  <line x1="115" y1="120.8" x2="155" y2="106" stroke="#06b6d4" strokeWidth="2"/>
  <text x="45" y="155" fill="#06b6d4" fontSize="10" fontWeight="bold">P (Incident Ray)</text>
  <text x="148" y="100" fill="#f8fafc" fontSize="10" fontWeight="bold">E</text>

  
  <line x1="155" y1="106" x2="210" y2="106" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arr-eye-y-prism-ref)"/>
  <line x1="210" y1="106" x2="245" y2="106" stroke="#fbbf24" strokeWidth="2"/>
  <text x="248" y="100" fill="#f8fafc" fontSize="10" fontWeight="bold">F</text>

  
  <line x1="245" y1="106" x2="305" y2="128.2" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arr-eye-b-prism-ref)"/>
  <line x1="305" y1="128.2" x2="345" y2="143" stroke="#06b6d4" strokeWidth="2"/>
  <text x="325" y="158" fill="#06b6d4" fontSize="10" fontWeight="bold">S (Emergent Ray)</text>

  
  <line x1="155" y1="106" x2="245" y2="72.7" stroke="#f43f5e" strokeWidth="1.4" strokeDasharray="3 3"/>
  <line x1="245" y1="106" x2="200" y2="89.35" stroke="#f43f5e" strokeWidth="1.4" strokeDasharray="3 3"/>

  
  <circle cx="200" cy="89.35" r="3" fill="#f43f5e"/>
  <text x="206" y="85.35" fill="#f43f5e" fontSize="10" fontWeight="bold">∠D (Deviation)</text>

  
  <text x="135" y="96" fill="#38bdf8" fontSize="9" fontWeight="bold">∠i</text>
  <text x="168" y="120" fill="#fbbf24" fontSize="9" fontWeight="bold">∠r</text>
  <text x="262" y="96" fill="#38bdf8" fontSize="9" fontWeight="bold">∠e</text>
  <text x="120" y="190" fill="#e2e8f0" fontSize="9.5" className="font-mono font-medium">∠A + ∠D = ∠i + ∠e (Governing Formula)</text>
</svg>
);

export const DispersionRecombinationSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <polygon points="105,35 55,165 155,165" fill="#1e293b" fillOpacity="0.8" stroke="#38bdf8" strokeWidth="2"/>
  <text x="85" y="180" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Prism 1 (Upright)</text>

  
  <polygon points="265,165 215,35 315,35" fill="#1e293b" fillOpacity="0.8" stroke="#a855f7" strokeWidth="2"/>
  <text x="235" y="25" fill="#a855f7" fontSize="9.5" fontWeight="bold">Prism 2 (Inverted)</text>

  
  <line x1="15" y1="100" x2="55" y2="100" stroke="#f8fafc" strokeWidth="3" markerEnd="url(#arr-eye-b-disp-rec)"/>
  <line x1="55" y1="100" x2="80" y2="100" stroke="#f8fafc" strokeWidth="3"/>
  <text x="12" y="90" fill="#f8fafc" fontSize="9.5" fontWeight="bold">White Beam</text>

  
  <line x1="80" y1="100" x2="130" y2="92" stroke="#ef4444" strokeWidth="1.8"/>
  <line x1="80" y1="100" x2="130" y2="108" stroke="#8b5cf6" strokeWidth="1.8"/>

  
  
  <line x1="130" y1="92" x2="185" y2="82" stroke="#ef4444" strokeWidth="1.8" markerEnd="url(#arr-eye-r-disp-rec)"/>
  <line x1="185" y1="82" x2="240" y2="72" stroke="#ef4444" strokeWidth="1.8"/>
  <text x="175" y="75" fill="#ef4444" fontSize="9" fontWeight="bold">R (Red)</text>

  
  <line x1="130" y1="100" x2="240" y2="95" stroke="#22c55e" strokeWidth="1.4"/>

  
  <line x1="130" y1="108" x2="185" y2="114" stroke="#8b5cf6" strokeWidth="1.8" markerEnd="url(#arr-eye-b-disp-rec)"/>
  <line x1="185" y1="114" x2="240" y2="118" stroke="#8b5cf6" strokeWidth="1.8"/>
  <text x="175" y="128" fill="#a855f7" fontSize="9" fontWeight="bold">V (Violet)</text>

  
  <line x1="240" y1="72" x2="290" y2="100" stroke="#ef4444" strokeWidth="1.8"/>
  <line x1="240" y1="95" x2="290" y2="100" stroke="#22c55e" strokeWidth="1.4"/>
  <line x1="240" y1="118" x2="290" y2="100" stroke="#8b5cf6" strokeWidth="1.8"/>

  
  <line x1="290" y1="100" x2="355" y2="100" stroke="#f8fafc" strokeWidth="3" markerEnd="url(#arr-eye-b-disp-rec)"/>
  <line x1="355" y1="100" x2="405" y2="100" stroke="#f8fafc" strokeWidth="3"/>
  <text x="310" y="90" fill="#f8fafc" fontSize="9.5" fontWeight="bold">Recombined White Light</text>

  
  <text x="140" y="192" fill="#fbbf24" fontSize="9" className="font-mono">Newton's Recombination: 7 Colors Recombine to White Light</text>
</svg>
);

export const ApparentStarSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <path d="M 0 185 Q 210 170 420 185 L 420 200 L 0 200 Z" fill="#0f172a" stroke="#334155" strokeWidth="2"/>
  <text x="180" y="195" fill="#64748b" fontSize="9.5" fontWeight="bold">Earth's Surface</text>

  
  <circle cx="100" cy="165" r="4" fill="#38bdf8"/>
  <text x="60" y="168" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Observer</text>

  
  <path d="M 0 145 Q 210 130 420 145" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 3"/>
  <path d="M 0 105 Q 210 90 420 105" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 3"/>
  <path d="M 0 65 Q 210 50 420 65" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 3"/>
  <text x="290" y="60" fill="#64748b" fontSize="8.5">Vacuum (Space)</text>
  <text x="290" y="98" fill="#64748b" fontSize="8.5">Rarer Air (Lower n)</text>
  <text x="290" y="138" fill="#64748b" fontSize="8.5">Denser Air (Higher n)</text>

  
  <polygon points="360,37 362,43 368,45 362,47 360,53 358,47 352,45 358,43" fill="#fbbf24"/>
  <text x="295" y="40" fill="#fbbf24" fontSize="9.5" fontWeight="bold">Actual Star</text>

  
  <path d="M 352 45 Q 240 85 100 165" fill="none" stroke="#fbbf24" strokeWidth="2" markerMid="url(#arr-eye-y-app-star)"/>

  
  
  <line x1="100" y1="165" x2="365" y2="12" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3"/>

  
  <polygon points="365,4 367,10 373,12 367,14 365,20 363,14 357,12 363,10" fill="#38bdf8"/>
  <text x="280" y="15" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Apparent Star (Higher)</text>

  
  <line x1="362" y1="36" x2="364" y2="22" stroke="#f43f5e" strokeWidth="1.5" markerEnd="url(#arr-eye-r-app-star)"/>
  <text x="375" y="32" fill="#f43f5e" fontSize="8.5">Apparent Shift</text>
</svg>
);

export const SunriseSunsetSvg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-eye-b-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-eye-y-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-eye-g-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-eye-r-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
  </defs>
  
  <path d="M 0 120 C 70 120 140 150 160 200 L 0 200 Z" fill="#0f172a" stroke="#334155" strokeWidth="2"/>
  
  <path d="M 0 95 C 95 95 170 135 195 200" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3"/>
  <text x="20" y="170" fill="#64748b" fontSize="10" fontWeight="bold">Earth</text>
  <text x="75" y="90" fill="#38bdf8" fontSize="8.5">Atmosphere</text>

  
  <circle cx="110" cy="128" r="3.5" fill="#38bdf8"/>
  <text x="70" y="125" fill="#38bdf8" fontSize="9" fontWeight="bold">Observer</text>

  
  <line x1="110" y1="128" x2="405" y2="128" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3"/>
  <text x="325" y="122" fill="#64748b" fontSize="9" fontWeight="bold">Horizon Line</text>

  
  <circle cx="365" cy="165" r="16" fill="#ea580c" stroke="#f97316" strokeWidth="2"/>
  <text x="315" y="195" fill="#ea580c" fontSize="9.5" fontWeight="bold">Actual Sun (Below Horizon)</text>

  
  <path d="M 350 165 Q 230 155 110 128" fill="none" stroke="#f97316" strokeWidth="2" markerMid="url(#arr-eye-r-sun-adv)"/>

  
  <line x1="110" y1="128" x2="365" y2="92" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3"/>

  
  <circle cx="365" cy="92" r="16" fill="#facc15" stroke="#fde047" strokeWidth="2" fillOpacity="0.85"/>
  <text x="305" y="65" fill="#facc15" fontSize="9.5" fontWeight="bold">Apparent Sun (Visible)</text>

  
  <text x="140" y="15" fill="#34d399" fontSize="9.5" fontWeight="bold">Advanced Sunrise (~2 min) + Delayed Sunset (~2 min) = +4 min/day</text>
</svg>
);

/* ==========================================================================
   2. GALLERY COMPONENTS
   ========================================================================== */

export const VisionDefectsDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Defect: Myopic Eye (Near-Sightedness)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Defect State"}</span>
      </div>
      <MyopicDefectSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Defect / State:"}</span> <span className="text-slate-100">{"Myopia (Near-sightedness)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Image Position:"}</span> <span className="text-slate-100">{"In front of the retina (eyeball elongated / lens curvature too large)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Vision Effect:"}</span> <span className="text-slate-100">{"Far point shifts closer than ∞; distant objects appear blurred"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Correction of Myopia (Concave Lens)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Concave Lens (P < 0)"}</span>
      </div>
      <MyopicCorrectionSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Corrective Lens:"}</span> <span className="text-slate-100">{"Concave (Diverging) Lens (P < 0)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Optical Action:"}</span> <span className="text-slate-100">{"Diverges parallel rays so they appear to come from defective Far Point O"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Final Image:"}</span> <span className="text-slate-100">{"Sharp, real image focused exactly on the retina"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Defect: Hypermetropic Eye (Far-Sightedness)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Defect State"}</span>
      </div>
      <HypermetropicDefectSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Defect / State:"}</span> <span className="text-slate-100">{"Hypermetropia (Far-sightedness)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Image Position:"}</span> <span className="text-slate-100">{"Behind the retina (eyeball too short / lens focal length too long)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Vision Effect:"}</span> <span className="text-slate-100">{"Near point shifts beyond 25 cm; nearby reading text appears blurred"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Correction of Hypermetropia (Convex Lens)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Convex Lens (P > 0)"}</span>
      </div>
      <HypermetropicCorrectionSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Corrective Lens:"}</span> <span className="text-slate-100">{"Convex (Converging) Lens (P > 0)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Optical Action:"}</span> <span className="text-slate-100">{"Converges rays from normal near point N (25 cm) as if from N'"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Final Image:"}</span> <span className="text-slate-100">{"Sharp, real image focused exactly on the retina"}</span></div>
      </div>
    </div>
  </div>
);

export const PrismDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Refraction & Dispersion of Light Through a Glass Prism"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Prism Geometry"}</span>
      </div>
      <PrismRefractionSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Optical Device:"}</span> <span className="text-slate-100">{"Equilateral Glass Prism ABC (Angle of Prism ∠A)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Governing Law:"}</span> <span className="text-slate-100">{"∠A + ∠D = ∠i + ∠e and r₁ + r₂ = A"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Deviation Rule:"}</span> <span className="text-slate-100">{"Deviates light toward the base; Dm = 2i - A at minimum deviation"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Dispersion (VIBGYOR) & Newton's Recombination"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Newton Experiment"}</span>
      </div>
      <DispersionRecombinationSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Phenomenon:"}</span> <span className="text-slate-100">{"Dispersion of white light into 7 colours + Inverted prism recombination"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Angular Spread:"}</span> <span className="text-slate-100">{"Red deviates least (DR min, λR max), Violet deviates most (DV max)"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Recombination:"}</span> <span className="text-slate-100">{"Inverted identical prism cancels dispersion → emergent white beam"}</span></div>
      </div>
    </div>
  </div>
);

export const AtmosphericRefractionDiagrams: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Atmospheric Refraction: Apparent Star Position"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Atmospheric Shift"}</span>
      </div>
      <ApparentStarSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Physical Cause:"}</span> <span className="text-slate-100">{"Optical density and refractive index increase continuously towards Earth"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Ray Trajectory:"}</span> <span className="text-slate-100">{"Starlight bends continuously towards the normal in a gentle downward curve"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Visual Result:"}</span> <span className="text-slate-100">{"Apparent star position is elevated slightly above the true physical position"}</span></div>
      </div>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-400">{"Advanced Sunrise (~2 min) & Delayed Sunset (~2 min)"}</span>
        <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">{"Horizon Refraction"}</span>
      </div>
      <SunriseSunsetSvg />
      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
        <div><span className="text-slate-400 font-semibold">{"Physical Cause:"}</span> <span className="text-slate-100">{"Atmospheric refraction bends rays over the curvature of Earth's horizon"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Apparent Sun:"}</span> <span className="text-slate-100">{"Sun is visible when its true position is still ~0.5° below horizon"}</span></div>
        <div><span className="text-slate-400 font-semibold">{"Daylight Gain:"}</span> <span className="text-slate-100">{"~2 min at sunrise + ~2 min at sunset → +4 min longer solar day"}</span></div>
      </div>
    </div>
  </div>
);

export const HumanEyeDiagrams: React.FC = () => (
  <div className="space-y-6">
    <VisionDefectsDiagrams />
    <PrismDiagrams />
    <AtmosphericRefractionDiagrams />
  </div>
);

export default HumanEyeDiagrams;
