/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated React component for Class X Chapter 1 Spherical Lens Ray Diagrams
 * Covers all 6 Convex Lens cases and 2 Concave Lens cases with exact algebraic collinearity math.
 */

import React from 'react';

/**
 * Collinear line calculation helper for ruler-straight ray extensions
 */
export function lineY(x1: number, y1: number, x2: number, y2: number, targetX: number): number {
  return Number((y1 + ((y2 - y1) / (x2 - x1)) * (targetX - x1)).toFixed(2));
}

export const ConvexLensCase1Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="25" y1="75" x2="115" y2="75" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-1)"/>
  <line x1="115" y1="75" x2="210" y2="75" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="25" y1="145" x2="115" y2="145" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-1)"/>
  <line x1="115" y1="145" x2="210" y2="145" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="210" y1="75" x2="260" y2="110" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-1)"/>
  <line x1="260" y1="110" x2="340" y2="166" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="210" y1="145" x2="260" y2="110" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-1)"/>
  <line x1="260" y1="110" x2="340" y2="54" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <circle cx="260" cy="110" r="4.5" fill="#f59e0b"/>
  <text x="246" y="102" fill="#f59e0b" fontSize="9.5" fontWeight="bold">{"A'=B' (at F₂)"}</text>
</svg>
);

export const ConvexLensCase2Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="65" y1="110" x2="65" y2="64" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arr-lens-obj-2)"/>
  <text x="55" y="60" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="55" y="124" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="65" y1="64" x2="140" y2="64" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-2)"/>
  <line x1="140" y1="64" x2="210" y2="64" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="210" y1="64" x2="286.32" y2="134.21" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-2)"/>
  <line x1="286.32" y1="134.21" x2="350" y2="192.8" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="65" y1="64" x2="210" y2="110" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-2)"/>
  <line x1="210" y1="110" x2="286.32" y2="134.21" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-2)"/>
  <line x1="286.32" y1="134.21" x2="350" y2="154.41" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="286.32" y1="110" x2="286.32" y2="134.21" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#arr-lens-img-2)"/>
  <text x="291.32" y="144.21" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="291.32" y="106" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConvexLensCase3Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="110" y1="110" x2="110" y2="68" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arr-lens-obj-3)"/>
  <text x="100" y="64" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="100" y="124" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="110" y1="68" x2="160" y2="68" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-3)"/>
  <line x1="160" y1="68" x2="210" y2="68" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="210" y1="68" x2="310" y2="152" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-3)"/>
  <line x1="310" y1="152" x2="360" y2="194" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="110" y1="68" x2="210" y2="110" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-3)"/>
  <line x1="210" y1="110" x2="310" y2="152" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-3)"/>
  <line x1="310" y1="152" x2="360" y2="173" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="310" y1="110" x2="310" y2="152" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arr-lens-img-3)"/>
  <text x="315" y="162" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="315" y="106" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConvexLensCase4Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="135" y1="110" x2="135" y2="82" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#arr-lens-obj-4)"/>
  <text x="125" y="78" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="125" y="124" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="135" y1="82" x2="175" y2="82" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-4)"/>
  <line x1="175" y1="82" x2="210" y2="82" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="210" y1="82" x2="360" y2="166" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-4)"/>
  <line x1="360" y1="166" x2="405" y2="191.2" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="135" y1="82" x2="210" y2="110" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-4)"/>
  <line x1="210" y1="110" x2="360" y2="166" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-4)"/>
  <line x1="360" y1="166" x2="405" y2="182.8" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="360" y1="110" x2="360" y2="166" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arr-lens-img-4)"/>
  <text x="365" y="176" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="365" y="106" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConvexLensCase5Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="160" y1="110" x2="160" y2="74" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#arr-lens-obj-5)"/>
  <text x="150" y="70" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="150" y="124" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="160" y1="74" x2="185" y2="74" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-5)"/>
  <line x1="185" y1="74" x2="210" y2="74" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="210" y1="74" x2="260" y2="110" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-5)"/>
  <line x1="260" y1="110" x2="330" y2="160.4" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="160" y1="74" x2="210" y2="110" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-5)"/>
  <line x1="210" y1="110" x2="270" y2="153.2" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-5)"/>
  <line x1="270" y1="153.2" x2="330" y2="196.4" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <text x="210" y="190" fill="#f59e0b" fontSize="9.5" fontWeight="bold">{"Refracted rays are parallel → Image at ∞"}</text>
</svg>
);

export const ConvexLensCase6Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="185" y1="110" x2="185" y2="80" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#arr-lens-obj-6)"/>
  <text x="175" y="76" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="175" y="124" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="185" y1="80" x2="210" y2="80" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-6)"/>
  <line x1="210" y1="80" x2="280" y2="122" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-6)"/>
  <line x1="280" y1="122" x2="350" y2="164" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="210" y1="80" x2="135" y2="35" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="185" y1="80" x2="210" y2="110" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-6)"/>
  <line x1="210" y1="110" x2="270" y2="182" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-6)"/>
  
  <line x1="185" y1="80" x2="135" y2="20" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="160" y1="110" x2="160" y2="50" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 2" markerEnd="url(#arr-lens-img-6)"/>
  <text x="145" y="46" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="145" y="124" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const ConcaveLensCase7Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 198 20 L 222 20 C 214 70 214 140 222 190 L 198 190 C 206 140 206 70 198 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="25" y1="75" x2="115" y2="75" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-7)"/>
  <line x1="115" y1="75" x2="210" y2="75" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="25" y1="145" x2="115" y2="145" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-7)"/>
  <line x1="115" y1="145" x2="210" y2="145" stroke="#38bdf8" strokeWidth="1.6"/>
  
  <line x1="210" y1="75" x2="255" y2="43.5" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-7)"/>
  <line x1="255" y1="43.5" x2="300" y2="12" stroke="#fbbf24" strokeWidth="1.6"/>
  <line x1="210" y1="145" x2="255" y2="176.5" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-7)"/>
  <line x1="255" y1="176.5" x2="300" y2="208" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="160" y1="110" x2="210" y2="75" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  <line x1="160" y1="110" x2="210" y2="145" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <circle cx="160" cy="110" r="4.5" fill="#f59e0b"/>
  <text x="146" y="102" fill="#f59e0b" fontSize="9.5" fontWeight="bold">{"A'=B' (at F₁)"}</text>
</svg>
);

export const ConcaveLensCase8Svg: React.FC = () => (
<svg viewBox="0 0 420 200" className="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-b-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="arr-lens-y-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
    <marker id="arr-lens-obj-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
    <marker id="arr-lens-img-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
  </defs>
  
  <line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"/>
  
  <line x1="210" y1="15" x2="210" y2="195" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3"/>
  
  <path d="M 198 20 L 222 20 C 214 70 214 140 222 190 L 198 190 C 206 140 206 70 198 20 Z" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.8"/>
  
  <circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" fontSize="10" fontWeight="bold">O</text>
  <circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₁</text>
  <circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₁</text>
  <circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" fontSize="10" fontWeight="bold">F₂</text>
  <circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" fontSize="10" fontWeight="bold">2F₂</text>
  
  <line x1="65" y1="110" x2="65" y2="64" stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arr-lens-obj-8)"/>
  <text x="55" y="60" fill="#34d399" fontSize="10" fontWeight="bold">A</text>
  <text x="55" y="124" fill="#34d399" fontSize="10" fontWeight="bold">B</text>
  
  <line x1="65" y1="64" x2="140" y2="64" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-8)"/>
  <line x1="140" y1="64" x2="210" y2="64" stroke="#38bdf8" strokeWidth="1.6"/>
  <line x1="210" y1="64" x2="245" y2="31.8" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-8)"/>
  <line x1="245" y1="31.8" x2="280" y2="-0.4" stroke="#fbbf24" strokeWidth="1.6"/>
  
  <line x1="160" y1="110" x2="210" y2="64" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 3"/>
  
  <line x1="65" y1="64" x2="210" y2="110" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#arr-lens-b-8)"/>
  <line x1="210" y1="110" x2="320" y2="144.9" stroke="#fbbf24" strokeWidth="1.6" markerEnd="url(#arr-lens-y-8)"/>
  
  <line x1="172.82" y1="110" x2="172.82" y2="98.21" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="3 2" markerEnd="url(#arr-lens-img-8)"/>
  <text x="158.82" y="94.21" fill="#f59e0b" fontSize="10" fontWeight="bold">{"A'"}</text>
  <text x="158.82" y="124" fill="#f59e0b" fontSize="10" fontWeight="bold">{"B'"}</text>
</svg>
);

export const SphericalLensDiagrams: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 1: Object at Infinity (∞)</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Point</span>
        </div>
        <ConvexLensCase1Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Infinity (∞)</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At Focus F₂</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, highly diminished (point-sized)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 2: Object Beyond 2F₁</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Diminished</span>
        </div>
        <ConvexLensCase2Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Beyond 2F₁</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Between Focus F₂ and 2F₂</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, diminished (|m| &lt; 1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 3: Object at 2F₁</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Same Size</span>
        </div>
        <ConvexLensCase3Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At 2F₁</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At 2F₂</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, same size as object (m = -1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 4: Object Between F₁ and 2F₁</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Enlarged</span>
        </div>
        <ConvexLensCase4Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Between F₁ and 2F₁</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Beyond 2F₂</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, magnified / enlarged (|m| &gt; 1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 5: Object at Focus F₁</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real &amp; Highly Enlarged</span>
        </div>
        <ConvexLensCase5Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Principal Focus F₁</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At Infinity (∞)</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Real, inverted, infinitely large / highly magnified</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 6: Object Between F₁ and O</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual &amp; Erect</span>
        </div>
        <ConvexLensCase6Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Between Focus F₁ and Optical Centre O</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">On the same side of the lens as object</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Virtual, erect, magnified / enlarged (m &gt; +1)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 7: Concave Lens — Object at ∞</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual &amp; Point</span>
        </div>
        <ConcaveLensCase7Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">At Infinity (∞)</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">At Focus F₁ (on same side as object)</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Virtual, erect, highly diminished (point-sized)</span></div>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-amber-400">Case 8: Concave Lens — Between ∞ and O</span>
          <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual &amp; Diminished</span>
        </div>
        <ConcaveLensCase8Svg />
        <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
          <div><span className="text-slate-400 font-semibold">Object Position:</span> <span className="text-slate-100">Between Infinity (∞) and Optical Centre O</span></div>
          <div><span className="text-slate-400 font-semibold">Image Position:</span> <span className="text-slate-100">Between Focus F₁ and Optical Centre O (same side)</span></div>
          <div><span className="text-slate-400 font-semibold">Nature &amp; Size:</span> <span className="text-slate-100">Virtual, erect, diminished (0 &lt; m &lt; +1)</span></div>
        </div>
      </div>
    </div>
  );
};

export default SphericalLensDiagrams;
