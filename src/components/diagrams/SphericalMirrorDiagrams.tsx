/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated React component for Class X Chapter 1 Spherical Mirror Ray Diagrams
 * Covers all 6 Concave Mirror cases and 2 Convex Mirror cases with 100% ruler-straight collinearity.
 */

import React from 'react';

/**
 * Collinear line calculation helper for ruler-straight ray extensions
 */
export function lineY(x1: number, y1: number, x2: number, y2: number, targetX: number): number {
  return Number((y1 + ((y2 - y1) / (x2 - x1)) * (targetX - x1)).toFixed(2));
}

export const ConcaveCase1Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-1b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-1y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  <line x1="20" y1="45" x2="150" y2="45" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-1b)"/>
  <line x1="150" y1="45" x2="280" y2="45" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="20" y1="155" x2="150" y2="155" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-1b)"/>
  <line x1="150" y1="155" x2="280" y2="155" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="280" y1="45" x2="245" y2="74" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-1y)"/>
  <line x1="245" y1="74" x2="150" y2="155" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="280" y1="155" x2="245" y2="126" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-1y)"/>
  <line x1="245" y1="126" x2="150" y2="45" stroke="#fbbf24" strokeWidth="1.6"/>
  <circle cx="215" cy="100" r="4.5" fill="#f59e0b"/>
  <text x="195" y="90" fill="#f59e0b" fontSize="9.5" fontWeight="bold">{"A'=B' (at F)"}</text>
</svg>
);

export const ConcaveCase2Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-2b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-2y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="m-arr-2obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="m-arr-2img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  <line x1="85" y1="100" x2="85" y2="48" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#m-arr-2obj)"/>
  <text x="76" y="44" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="76" y="113" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  <line x1="85" y1="48" x2="180" y2="48" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-2b)"/>
  <line x1="180" y1="48" x2="281" y2="48" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="281" y1="48" x2="225" y2="92" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-2y)"/>
  <line x1="225" y1="92" x2="135" y2="162" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="85" y1="48" x2="120" y2="78" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-2b)"/>
  <line x1="120" y1="78" x2="235" y2="176" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="235" y1="176" x2="160" y2="112" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-2y)"/>
  <line x1="177" y1="100" x2="177" y2="126" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#m-arr-2img)"/>
  <text x="182" y="134" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="182" y="96" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConcaveCase3Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-3b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-3y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="m-arr-3obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="m-arr-3img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="130" y="97" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  <line x1="145" y1="100" x2="145" y2="52" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#m-arr-3obj)"/>
  <text x="135" y="47" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="135" y="113" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  <line x1="145" y1="52" x2="210" y2="52" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-3b)"/>
  <line x1="210" y1="52" x2="282" y2="52" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="282" y1="52" x2="220" y2="96" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-3y)"/>
  <line x1="220" y1="96" x2="145" y2="148" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="145" y1="52" x2="185" y2="79" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-3b)"/>
  <line x1="185" y1="79" x2="282" y2="148" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="282" y1="148" x2="200" y2="148" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-3y)"/>
  <line x1="200" y1="148" x2="90" y2="148" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="145" y1="100" x2="145" y2="144" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#m-arr-3img)"/>
  <text x="151" y="156" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="151" y="95" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConcaveCase4Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-4b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-4y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="m-arr-4obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="m-arr-4img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  <line x1="180" y1="100" x2="180" y2="68" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#m-arr-4obj)"/>
  <text x="172" y="63" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="172" y="113" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  <line x1="180" y1="68" x2="230" y2="68" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-4b)"/>
  <line x1="230" y1="68" x2="283" y2="68" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="283" y1="68" x2="225" y2="95" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-4y)"/>
  <line x1="225" y1="95" x2="75" y2="164" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="145" y1="100" x2="195" y2="54" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-4b)"/>
  <line x1="195" y1="54" x2="252" y2="2" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="252" y1="2" x2="120" y2="123" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-4y)"/>
  <line x1="120" y1="123" x2="75" y2="164" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="75" y1="100" x2="75" y2="160" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#m-arr-4img)"/>
  <text x="81" y="171" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="81" y="96" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConcaveCase5Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-5b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-5y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="m-arr-5obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="219" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  <line x1="215" y1="100" x2="215" y2="60" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#m-arr-5obj)"/>
  <text x="206" y="55" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="206" y="113" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  <line x1="215" y1="60" x2="250" y2="60" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-5b)"/>
  <line x1="250" y1="60" x2="284" y2="60" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="284" y1="60" x2="225" y2="94" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-5y)"/>
  <line x1="225" y1="94" x2="110" y2="160" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="145" y1="100" x2="200" y2="68" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-5b)"/>
  <line x1="200" y1="68" x2="265" y2="31" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="265" y1="31" x2="175" y2="83" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-5y)"/>
  <line x1="175" y1="83" x2="45" y2="157" stroke="#fbbf24" strokeWidth="1.6"/>
  <text x="50" y="180" fill="#f59e0b" fontSize="9.5" fontWeight="bold">{"Reflected rays parallel → Image at ∞"}</text>
</svg>
);

export const ConcaveCase6Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-6b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-6y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="m-arr-6obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="m-arr-6img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  <line x1="15" y1="100" x2="355" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="278" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  
  <line x1="250" y1="100" x2="250" y2="70" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#m-arr-6obj)"/>
  <text x="242" y="65" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="242" y="113" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="250" y1="70" x2="285" y2="100" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-6b)"/>
  <line x1="285" y1="100" x2="235" y2="142.86" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-6y)"/>
  <line x1="235" y1="142.86" x2="195" y2="177.14" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="285" y1="100" x2="355" y2="40" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="250" y1="70" x2="276.5" y2="62.43" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="276.5" y1="62.43" x2="190" y2="87.14" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-6y)"/>
  <line x1="190" y1="87.14" x2="75" y2="120" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="276.5" y1="62.43" x2="355" y2="40" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="355" y1="100" x2="355" y2="40" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="4 2" markerEnd="url(#m-arr-6img)"/>
  <text x="345" y="35" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="345" y="113" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConvexCase7Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-7b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-7y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 195 20 A 130 130 0 0 0 195 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 194 28 l 6 5 M 189 48 l 6 5 M 184 68 l 6 5 M 181 88 l 6 5 M 180 100 l 6 5 M 181 112 l 6 5 M 184 132 l 6 5 M 189 152 l 6 5 M 194 172 l 6 5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="180" cy="100" r="3" fill="#f8fafc"/><text x="170" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="245" cy="100" r="3" fill="#38bdf8"/><text x="242" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="310" cy="100" r="3" fill="#fbbf24"/><text x="307" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  
  <line x1="20" y1="60" x2="110" y2="60" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-7b)"/>
  <line x1="110" y1="60" x2="182" y2="60" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="20" y1="140" x2="110" y2="140" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-7b)"/>
  <line x1="110" y1="140" x2="182" y2="140" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="182" y1="60" x2="135" y2="30.16" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-7y)"/>
  <line x1="135" y1="30.16" x2="90" y2="1.59" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="182" y1="140" x2="135" y2="169.84" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-7y)"/>
  <line x1="135" y1="169.84" x2="90" y2="198.41" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="182" y1="60" x2="245" y2="100" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  <line x1="182" y1="140" x2="245" y2="100" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <circle cx="245" cy="100" r="4.5" fill="#f59e0b"/>
  <text x="228" y="90" fill="#f59e0b" fontSize="9.5" fontWeight="bold">{"A'=B' (at F)"}</text>
</svg>
);

export const ConvexCase8Svg: React.FC = () => (
<svg viewBox="0 0 360 190" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m-arr-8b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="m-arr-8y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="m-arr-8obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="m-arr-8img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  <line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  <path d="M 195 20 A 130 130 0 0 0 195 180" fill="none" stroke="#e2e8f0" strokeWidth="2.8"/>
  <path d="M 194 28 l 6 5 M 189 48 l 6 5 M 184 68 l 6 5 M 181 88 l 6 5 M 180 100 l 6 5 M 181 112 l 6 5 M 184 132 l 6 5 M 189 152 l 6 5 M 194 172 l 6 5" stroke="#475569" strokeWidth="1.2"/>
  <circle cx="180" cy="100" r="3" fill="#f8fafc"/><text x="170" y="114" fill="#f8fafc" fontSize="10" fontWeight="bold">P</text>
  <circle cx="245" cy="100" r="3" fill="#38bdf8"/><text x="242" y="115" fill="#38bdf8" fontSize="10" fontWeight="bold">F</text>
  <circle cx="310" cy="100" r="3" fill="#fbbf24"/><text x="307" y="115" fill="#fbbf24" fontSize="10" fontWeight="bold">C</text>
  
  <line x1="65" y1="100" x2="65" y2="44" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#m-arr-8obj)"/>
  <text x="56" y="39" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="56" y="113" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="65" y1="44" x2="130" y2="44" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-8b)"/>
  <line x1="130" y1="44" x2="183" y2="44" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="183" y1="44" x2="140" y2="5.16" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-8y)"/>
  
  <line x1="183" y1="44" x2="245" y2="100" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="65" y1="44" x2="184" y2="71.2" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#m-arr-8b)"/>
  <line x1="184" y1="71.2" x2="30" y2="36" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#m-arr-8y)"/>
  
  <line x1="184" y1="71.2" x2="310" y2="100" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="221.5" y1="100" x2="221.5" y2="79.8" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="3 2" markerEnd="url(#m-arr-8img)"/>
  <text x="228" y="84" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="228" y="113" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const SphericalMirrorDiagrams: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 1: Object at Infinity (∞)</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Point</span>
        </div>
        <ConcaveCase1Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Infinity (∞)</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At the Focus F</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, highly diminished (point-sized)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 2: Object Beyond C</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Diminished</span>
        </div>
        <ConcaveCase2Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Beyond Centre of Curvature C</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Between Focus F and Centre of Curvature C</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, diminished (|m| &lt; 1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 3: Object at C</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Same Size</span>
        </div>
        <ConcaveCase3Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Centre of Curvature C</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At Centre of Curvature C</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, same size as object (m = -1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 4: Object Between C and F</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Enlarged</span>
        </div>
        <ConcaveCase4Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Between C and F</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Beyond Centre of Curvature C</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, magnified / enlarged (|m| &gt; 1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 5: Object at Focus F</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Highly Enlarged</span>
        </div>
        <ConcaveCase5Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Principal Focus F</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At Infinity (∞)</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, infinitely large / highly magnified</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 6: Object Between P and F</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual &amp; Erect</span>
        </div>
        <ConcaveCase6Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Between Pole P and Focus F</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Behind the Mirror</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Virtual, erect, enlarged / magnified (m &gt; +1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 7: Convex Mirror — Object at ∞</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual &amp; Point</span>
        </div>
        <ConvexCase7Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Infinity (∞)</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At Focus F behind mirror</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Virtual, erect, highly diminished (point-sized)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 8: Convex Mirror — Between ∞ and P</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual &amp; Diminished</span>
        </div>
        <ConvexCase8Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Between Infinity (∞) and Pole P</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Between Pole P and Focus F behind mirror</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Virtual, erect, diminished (0 &lt; m &lt; +1)</span></div>
        </div>
      </div>
    </div>
  );
};

export default SphericalMirrorDiagrams;
