/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class X Physics — Chapter 1: Light – Reflection and Refraction
 * Latest Rationalised NCERT / CBSE Class 10 Foundation Edition
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS10_CH1_DRIVE_LINK =
  'https://drive.google.com/drive/search?q=Class+10+Physics+Chapter+1+Light+Reflection+Refraction';

/* ==========================================================================
   1. MASTER SVG DIAGRAM REGISTRY (Clean Geometric Ray Diagrams with Arrows)
   ========================================================================== */
export const CLASS10_CH1_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  X10_CONCAVE_MIRROR_RAYS: {
    caption: 'Concave Mirror: Principal Axis, Focus (F), Centre of Curvature (C), and Image Formation for Object Beyond C',
    svg: `<svg viewBox="0 0 620 250" class="w-full max-w-xl mx-auto rounded-xl bg-slate-950 p-3 shadow-md" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
    </marker>
    <marker id="arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
    </marker>
    <marker id="arr-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
    </marker>
  </defs>
  <!-- Principal Axis -->
  <line x1="20" y1="130" x2="600" y2="130" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="30" y="122" fill="#94a3b8" font-size="11" font-family="monospace">Principal Axis</text>

  <!-- Concave Mirror Arc -->
  <path d="M 480 30 A 240 240 0 0 1 480 230" fill="none" stroke="#e2e8f0" stroke-width="3.5"/>
  <!-- Silvered backing hatches -->
  <path d="M 480 30 l 8 -5 M 487 50 l 8 -5 M 492 70 l 8 -5 M 495 90 l 8 -5 M 497 110 l 8 -5 M 497 130 l 8 -5 M 497 150 l 8 -5 M 495 170 l 8 -5 M 492 190 l 8 -5 M 487 210 l 8 -5 M 480 230 l 8 -5" stroke="#475569" stroke-width="1.5"/>

  <!-- Key Points on Axis -->
  <!-- Pole P -->
  <circle cx="497" cy="130" r="3.5" fill="#f8fafc"/>
  <text x="504" y="145" fill="#f8fafc" font-size="12" font-weight="bold">P</text>
  <!-- Focus F -->
  <circle cx="360" cy="130" r="3.5" fill="#38bdf8"/>
  <text x="356" y="148" fill="#38bdf8" font-size="12" font-weight="bold">F</text>
  <!-- Centre of Curvature C -->
  <circle cx="220" cy="130" r="3.5" fill="#fbbf24"/>
  <text x="216" y="148" fill="#fbbf24" font-size="12" font-weight="bold">C</text>

  <!-- Object AB beyond C -->
  <line x1="120" y1="130" x2="120" y2="60" stroke="#38bdf8" stroke-width="3" marker-end="url(#arr-blue)"/>
  <text x="112" y="52" fill="#38bdf8" font-size="12" font-weight="bold">A (Object)</text>
  <text x="114" y="145" fill="#94a3b8" font-size="11">B</text>

  <!-- Ray 1: Parallel to Axis -> Reflects through F -->
  <line x1="120" y1="60" x2="495" y2="60" stroke="#38bdf8" stroke-width="1.8" marker-mid="url(#arr-blue)"/>
  <line x1="495" y1="60" x2="260" y2="180" stroke="#fbbf24" stroke-width="1.8" marker-mid="url(#arr-amber)"/>

  <!-- Ray 2: Passing through C -> Reflects back along same path -->
  <line x1="120" y1="60" x2="488" y2="198" stroke="#34d399" stroke-width="1.8" marker-mid="url(#arr-emerald)"/>
  <line x1="488" y1="198" x2="80" y2="35" stroke="#34d399" stroke-width="1.5" stroke-dasharray="3 3"/>

  <!-- Real & Inverted Image A'B' between C and F -->
  <line x1="288" y1="130" x2="288" y2="165" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arr-amber)"/>
  <text x="294" y="172" fill="#fbbf24" font-size="11" font-weight="bold">A' (Image)</text>
  <text x="282" y="125" fill="#94a3b8" font-size="11">B'</text>

  <!-- Dimension arrows -->
  <text x="420" y="240" fill="#94a3b8" font-size="11">f = R/2 (Focal Length)</text>
</svg>`,
  },

  X10_GLASS_SLAB_REFRACTION: {
    caption: 'Refraction through a Rectangular Glass Slab: Parallel Emergent Ray (∠i = ∠e) and Lateral Shift (d)',
    svg: `<svg viewBox="0 0 620 280" class="w-full max-w-xl mx-auto rounded-xl bg-slate-950 p-3 shadow-md" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4"/>
    </marker>
    <marker id="arr-rose" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
    </marker>
  </defs>
  <!-- Glass Slab Body -->
  <rect x="140" y="80" width="340" height="110" rx="4" fill="#1e293b" fill-opacity="0.8" stroke="#38bdf8" stroke-width="2"/>
  <text x="155" y="105" fill="#94a3b8" font-size="12" font-weight="semibold">Glass Slab (Medium 2, n₂ &gt; n₁)</text>
  <text x="155" y="55" fill="#64748b" font-size="11">Air (Medium 1, n₁)</text>
  <text x="155" y="220" fill="#64748b" font-size="11">Air (Medium 1, n₁)</text>

  <!-- Normal 1 at entry point O -->
  <line x1="260" y1="40" x2="260" y2="130" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="264" y="55" fill="#94a3b8" font-size="10">N₁</text>

  <!-- Incident Ray AO -->
  <line x1="160" y1="20" x2="260" y2="80" stroke="#06b6d4" stroke-width="2.2" marker-mid="url(#arr-cyan)"/>
  <text x="180" y="40" fill="#06b6d4" font-size="12" font-weight="bold">Incident Ray</text>
  <!-- Angle of Incidence i -->
  <path d="M 260 55 A 25 25 0 0 0 240 68" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="246" y="60" fill="#fbbf24" font-size="11">i</text>

  <!-- Refracted Ray OO' (bent toward normal) -->
  <line x1="260" y1="80" x2="340" y2="190" stroke="#38bdf8" stroke-width="2.2" marker-mid="url(#arr-cyan)"/>
  <!-- Angle of Refraction r -->
  <path d="M 260 105 A 25 25 0 0 0 274 100" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="266" y="118" fill="#fbbf24" font-size="11">r</text>

  <!-- Normal 2 at exit point O' -->
  <line x1="340" y1="140" x2="340" y2="230" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="344" y="225" fill="#94a3b8" font-size="10">N₂</text>

  <!-- Emergent Ray O'B (bent away from normal, parallel to incident) -->
  <line x1="340" y1="190" x2="440" y2="250" stroke="#06b6d4" stroke-width="2.2" marker-mid="url(#arr-cyan)"/>
  <text x="410" y="235" fill="#06b6d4" font-size="12" font-weight="bold">Emergent Ray</text>
  <!-- Angle of Emergence e -->
  <path d="M 340 215 A 25 25 0 0 0 358 201" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="348" y="228" fill="#fbbf24" font-size="11">e</text>

  <!-- Undeviated ray trajectory (dashed) -->
  <line x1="260" y1="80" x2="490" y2="218" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Lateral Displacement bracket d -->
  <line x1="390" y1="220" x2="420" y2="175" stroke="#f43f5e" stroke-width="1.8"/>
  <text x="418" y="200" fill="#f43f5e" font-size="11" font-weight="bold">Lateral Shift (d)</text>
  <text x="350" y="268" fill="#e2e8f0" font-size="11 font-medium font-mono">∠i = ∠e (Parallel Trajectory)</text>
</svg>`,
  },

  X10_CONVEX_LENS_IMAGE: {
    caption: 'Convex Lens: Real, Inverted and Magnified Image for Object between F₁ and 2F₁',
    svg: `<svg viewBox="0 0 620 250" class="w-full max-w-xl mx-auto rounded-xl bg-slate-950 p-3 shadow-md" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-lens-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
    </marker>
    <marker id="arr-lens-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
    </marker>
  </defs>
  <!-- Principal Axis -->
  <line x1="20" y1="125" x2="600" y2="125" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Convex Lens Silhouette -->
  <path d="M 310 25 Q 330 125 310 225 Q 290 125 310 25 Z" fill="#1e293b" fill-opacity="0.8" stroke="#38bdf8" stroke-width="2"/>
  <!-- Optical Plane -->
  <line x1="310" y1="20" x2="310" y2="230" stroke="#475569" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Key Points -->
  <!-- Optical Centre O -->
  <circle cx="310" cy="125" r="3.5" fill="#f8fafc"/>
  <text x="314" y="142" fill="#f8fafc" font-size="12" font-weight="bold">O</text>
  <!-- F1, 2F1 -->
  <circle cx="210" cy="125" r="3" fill="#38bdf8"/>
  <text x="204" y="142" fill="#38bdf8" font-size="11" font-weight="bold">F₁</text>
  <circle cx="110" cy="125" r="3" fill="#64748b"/>
  <text x="100" y="142" fill="#94a3b8" font-size="11">2F₁</text>
  <!-- F2, 2F2 -->
  <circle cx="410" cy="125" r="3" fill="#38bdf8"/>
  <text x="404" y="142" fill="#38bdf8" font-size="11" font-weight="bold">F₂</text>
  <circle cx="510" cy="125" r="3" fill="#64748b"/>
  <text x="502" y="142" fill="#94a3b8" font-size="11">2F₂</text>

  <!-- Object AB between F1 and 2F1 -->
  <line x1="160" y1="125" x2="160" y2="75" stroke="#38bdf8" stroke-width="3" marker-end="url(#arr-lens-blue)"/>
  <text x="150" y="68" fill="#38bdf8" font-size="11" font-weight="bold">A (Object)</text>
  <text x="152" y="140" fill="#94a3b8" font-size="11">B</text>

  <!-- Ray 1: Parallel to Principal Axis -> Refracts through F2 -->
  <line x1="160" y1="75" x2="310" y2="75" stroke="#38bdf8" stroke-width="1.8" marker-mid="url(#arr-lens-blue)"/>
  <line x1="310" y1="75" x2="560" y2="200" stroke="#fbbf24" stroke-width="1.8" marker-mid="url(#arr-lens-amber)"/>

  <!-- Ray 2: Passing through Optical Centre O -> Passes undeviated -->
  <line x1="160" y1="75" x2="560" y2="200" stroke="#34d399" stroke-width="1.8"/>

  <!-- Real, Inverted & Magnified Image A'B' beyond 2F2 -->
  <line x1="560" y1="125" x2="560" y2="200" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-lens-amber)"/>
  <text x="548" y="215" fill="#fbbf24" font-size="11" font-weight="bold">A' (Image)</text>
  <text x="564" y="138" fill="#94a3b8" font-size="11">B'</text>
</svg>`,
  },
};

/* ==========================================================================
   2. MASTER PHYSICS ENTRIES (25 HIGH-YIELD ENTRIES FOR CLASS X CH 1)
   ========================================================================== */
export const CLASS10_CH1_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     SECTION 1: 5 CHAPTER NOTES (category: "Core Derivations")
     ------------------------------------------------------------------------ */
  {
    id: 'x-1-not-1',
    classLevel: 'X',
    chapterNum: 1,
    category: 'derivations',
    title: 'Spherical Mirrors — Terminology, Sign Convention & Complete Ray-Diagram Table',
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 8× (2024, 2023, 2022, 2020)',
    content: `[STATEMENT]
**Spherical Mirror Terminology, Sign Convention, and Image Formation Rules:**
A spherical mirror is a reflecting surface that forms part of a hollow sphere of glass.
1. **Pole ($P$):** The geometric centre of the reflecting surface of a spherical mirror.
2. **Centre of Curvature ($C$):** The centre of the hollow sphere of which the mirror forms a part.
3. **Radius of Curvature ($R$):** The distance between the Pole and the Centre of Curvature ($R = PC$).
4. **Principal Focus ($F$):** The point on the principal axis where rays incident parallel to the principal axis converge (concave mirror) or appear to diverge from (convex mirror) after reflection.
5. **Focal Length ($f$):** The distance between the Pole and the Principal Focus ($f = PF$). For small apertures:
$$f = \\frac{R}{2} \\quad \\iff \\quad R = 2f$$
6. **New Cartesian Sign Convention:**
   - The Pole ($P$) is taken as the origin $(0, 0)$.
   - The principal axis is taken as the $x$-axis. Incident light travels from left to right.
   - Distances measured in the direction of incident light (to the right of $P$) are taken as **positive ($+$)**.
   - Distances measured against the direction of incident light (to the left of $P$) are taken as **negative ($-$)**.
   - Heights measured perpendicularly upwards above the principal axis are **positive ($+$)**; downwards below the principal axis are **negative ($-$)**.
[/STATEMENT]

[DERIVATION]
[DIAGRAM:X10_CONCAVE_MIRROR_RAYS]

### Master Summary: Image Formation by Concave Mirror (6 Cases)
| Position of Object | Position of Image | Relative Size of Image | Nature of Image | Practical Application |
| :--- | :--- | :--- | :--- | :--- |
| **At infinity** | At Focus $F$ | Highly diminished, point-sized | Real & Inverted | Solar furnace collector |
| **Beyond $C$** | Between $F$ and $C$ | Diminished | Real & Inverted | Optical sensors |
| **At $C$** | At $C$ | Same size as object ($m = -1$) | Real & Inverted | Terrestrial viewing ($1\\times$ inversion) |
| **Between $C$ and $F$** | Beyond $C$ | Magnified / Enlarged | Real & Inverted | Cinema projectors |
| **At Focus $F$** | At infinity | Infinitely large / Highly magnified | Real & Inverted | Searchlights & car headlights (parallel beam) |
| **Between $P$ and $F$** | Behind the mirror | Enlarged / Magnified | **Virtual & Erect** | Dentist examination mirror & shaving mirror |

### Master Summary: Image Formation by Convex Mirror (2 Cases)
| Position of Object | Position of Image | Relative Size of Image | Nature of Image | Practical Application |
| :--- | :--- | :--- | :--- | :--- |
| **At infinity** | At Focus $F$ behind mirror | Highly diminished, point-sized | Virtual & Erect | Broad-area sky surveillance |
| **Between $\\infty$ and $P$** | Between $P$ and $F$ behind mirror | Diminished ($|m| < 1$) | Virtual & Erect | Vehicle rear-view mirror & ATM security |

### Comprehensive Ray Diagram Gallery — All 8 NCERT Mirror Cases
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 1: Object at Infinity ($\\infty$)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Point</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-1b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-1y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" stroke-width="1.2"/>
<circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<line x1="20" y1="45" x2="150" y2="45" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-1b)"/>
<line x1="150" y1="45" x2="280" y2="45" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="20" y1="155" x2="150" y2="155" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-1b)"/>
<line x1="150" y1="155" x2="280" y2="155" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="280" y1="45" x2="245" y2="74" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-1y)"/>
<line x1="245" y1="74" x2="150" y2="155" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="280" y1="155" x2="245" y2="126" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-1y)"/>
<line x1="245" y1="126" x2="150" y2="45" stroke="#fbbf24" stroke-width="1.6"/>
<circle cx="215" cy="100" r="4.5" fill="#f59e0b"/>
<text x="195" y="90" fill="#f59e0b" font-size="9.5" font-weight="bold">A'=B' (at F)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Infinity ($\\infty$)</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At the Focus $F$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, highly diminished (point-sized)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 2: Object Beyond $C$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Diminished</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-2b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-2y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="m-arr-2obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="m-arr-2img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" stroke-width="1.2"/>
<circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<line x1="85" y1="100" x2="85" y2="48" stroke="#34d399" stroke-width="2.5" marker-end="url(#m-arr-2obj)"/>
<text x="76" y="44" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="76" y="113" fill="#34d399" font-size="10" font-weight="bold">B</text>
<line x1="85" y1="48" x2="180" y2="48" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-2b)"/>
<line x1="180" y1="48" x2="281" y2="48" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="281" y1="48" x2="225" y2="92" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-2y)"/>
<line x1="225" y1="92" x2="135" y2="162" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="85" y1="48" x2="120" y2="78" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-2b)"/>
<line x1="120" y1="78" x2="235" y2="176" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="235" y1="176" x2="160" y2="112" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-2y)"/>
<line x1="177" y1="100" x2="177" y2="126" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#m-arr-2img)"/>
<text x="182" y="134" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="182" y="96" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Beyond Centre of Curvature $C$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Between Focus $F$ and Centre of Curvature $C$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, diminished ($|m| < 1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 3: Object at $C$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Same Size</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-3b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-3y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="m-arr-3obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="m-arr-3img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" stroke-width="1.2"/>
<circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="130" y="97" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<line x1="145" y1="100" x2="145" y2="52" stroke="#34d399" stroke-width="2.5" marker-end="url(#m-arr-3obj)"/>
<text x="135" y="47" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="135" y="113" fill="#34d399" font-size="10" font-weight="bold">B</text>
<line x1="145" y1="52" x2="210" y2="52" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-3b)"/>
<line x1="210" y1="52" x2="282" y2="52" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="282" y1="52" x2="220" y2="96" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-3y)"/>
<line x1="220" y1="96" x2="145" y2="148" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="145" y1="52" x2="185" y2="79" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-3b)"/>
<line x1="185" y1="79" x2="282" y2="148" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="282" y1="148" x2="200" y2="148" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-3y)"/>
<line x1="200" y1="148" x2="90" y2="148" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="145" y1="100" x2="145" y2="144" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#m-arr-3img)"/>
<text x="151" y="156" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="151" y="95" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Centre of Curvature $C$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At Centre of Curvature $C$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, same size as object ($m = -1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 4: Object Between $C$ and $F$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Enlarged</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-4b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-4y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="m-arr-4obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="m-arr-4img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" stroke-width="1.2"/>
<circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<line x1="180" y1="100" x2="180" y2="68" stroke="#34d399" stroke-width="2.2" marker-end="url(#m-arr-4obj)"/>
<text x="172" y="63" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="172" y="113" fill="#34d399" font-size="10" font-weight="bold">B</text>
<line x1="180" y1="68" x2="230" y2="68" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-4b)"/>
<line x1="230" y1="68" x2="283" y2="68" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="283" y1="68" x2="225" y2="95" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-4y)"/>
<line x1="225" y1="95" x2="75" y2="164" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="145" y1="100" x2="195" y2="54" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-4b)"/>
<line x1="195" y1="54" x2="252" y2="2" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="252" y1="2" x2="120" y2="123" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-4y)"/>
<line x1="120" y1="123" x2="75" y2="164" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="75" y1="100" x2="75" y2="160" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#m-arr-4img)"/>
<text x="81" y="171" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="81" y="96" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Between $C$ and $F$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Beyond Centre of Curvature $C$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, magnified / enlarged ($|m| > 1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 5: Object at Focus $F$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Highly Enlarged</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-5b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-5y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="m-arr-5obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" stroke-width="1.2"/>
<circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="290" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="219" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<line x1="215" y1="100" x2="215" y2="60" stroke="#34d399" stroke-width="2.2" marker-end="url(#m-arr-5obj)"/>
<text x="206" y="55" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="206" y="113" fill="#34d399" font-size="10" font-weight="bold">B</text>
<line x1="215" y1="60" x2="250" y2="60" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-5b)"/>
<line x1="250" y1="60" x2="284" y2="60" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="284" y1="60" x2="225" y2="94" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-5y)"/>
<line x1="225" y1="94" x2="110" y2="160" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="145" y1="100" x2="200" y2="68" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-5b)"/>
<line x1="200" y1="68" x2="265" y2="31" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="265" y1="31" x2="175" y2="83" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-5y)"/>
<line x1="175" y1="83" x2="45" y2="157" stroke="#fbbf24" stroke-width="1.6"/>
<text x="50" y="180" fill="#f59e0b" font-size="9.5" font-weight="bold">Reflected rays parallel → Image at ∞</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Principal Focus $F$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At Infinity ($\\infty$)</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, infinitely large / highly magnified</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 6: Object Between $P$ and $F$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual & Erect</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-6b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-6y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="m-arr-6obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="m-arr-6img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<line x1="15" y1="100" x2="355" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 270 20 A 130 130 0 0 1 270 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 271 28 l 6 -5 M 276 48 l 6 -5 M 281 68 l 6 -5 M 284 88 l 6 -5 M 285 100 l 6 -5 M 284 112 l 6 -5 M 281 132 l 6 -5 M 276 152 l 6 -5 M 271 172 l 6 -5" stroke="#475569" stroke-width="1.2"/>
<circle cx="285" cy="100" r="3" fill="#f8fafc"/><text x="278" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="215" cy="100" r="3" fill="#38bdf8"/><text x="211" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="145" cy="100" r="3" fill="#fbbf24"/><text x="141" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<!-- Object AB between P and F -->
<line x1="250" y1="100" x2="250" y2="70" stroke="#34d399" stroke-width="2.2" marker-end="url(#m-arr-6obj)"/>
<text x="242" y="65" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="242" y="113" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Oblique to Pole P -> solid reflected ray -->
<line x1="250" y1="70" x2="285" y2="100" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-6b)"/>
<line x1="285" y1="100" x2="235" y2="142.86" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-6y)"/>
<line x1="235" y1="142.86" x2="195" y2="177.14" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 1: 100% collinear zero-kink virtual backward extension -->
<line x1="285" y1="100" x2="355" y2="40" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Ray 2: Line from C through A -> hits mirror at (276.5, 62.43) -->
<line x1="250" y1="70" x2="276.5" y2="62.43" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="276.5" y1="62.43" x2="190" y2="87.14" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-6y)"/>
<line x1="190" y1="87.14" x2="75" y2="120" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 2: 100% collinear zero-kink virtual backward extension -->
<line x1="276.5" y1="62.43" x2="355" y2="40" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Virtual Erect Enlarged Image A'B' (Dashed) -->
<line x1="355" y1="100" x2="355" y2="40" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="4 2" marker-end="url(#m-arr-6img)"/>
<text x="345" y="35" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="345" y="113" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Between Pole $P$ and Focus $F$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Behind the Mirror</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Virtual, erect, enlarged / magnified ($m > +1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 7: Convex Mirror — Object at $\\infty$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual & Point</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-7b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-7y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 195 20 A 130 130 0 0 0 195 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 194 28 l 6 5 M 189 48 l 6 5 M 184 68 l 6 5 M 181 88 l 6 5 M 180 100 l 6 5 M 181 112 l 6 5 M 184 132 l 6 5 M 189 152 l 6 5 M 194 172 l 6 5" stroke="#475569" stroke-width="1.2"/>
<circle cx="180" cy="100" r="3" fill="#f8fafc"/><text x="170" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="245" cy="100" r="3" fill="#38bdf8"/><text x="242" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="310" cy="100" r="3" fill="#fbbf24"/><text x="307" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<!-- Incident rays from infinity -->
<line x1="20" y1="60" x2="110" y2="60" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-7b)"/>
<line x1="110" y1="60" x2="182" y2="60" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="20" y1="140" x2="110" y2="140" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-7b)"/>
<line x1="110" y1="140" x2="182" y2="140" stroke="#38bdf8" stroke-width="1.6"/>
<!-- 100% collinear zero-kink diverging rays (solid) -->
<line x1="182" y1="60" x2="135" y2="30.16" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-7y)"/>
<line x1="135" y1="30.16" x2="90" y2="1.59" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="182" y1="140" x2="135" y2="169.84" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-7y)"/>
<line x1="135" y1="169.84" x2="90" y2="198.41" stroke="#fbbf24" stroke-width="1.6"/>
<!-- 100% collinear virtual backward extensions to F (dashed) -->
<line x1="182" y1="60" x2="245" y2="100" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<line x1="182" y1="140" x2="245" y2="100" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Point image at F -->
<circle cx="245" cy="100" r="4.5" fill="#f59e0b"/>
<text x="228" y="90" fill="#f59e0b" font-size="9.5" font-weight="bold">A'=B' (at F)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Infinity ($\\infty$)</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At Focus $F$ behind the mirror</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Virtual, erect, highly diminished (point-sized)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 8: Convex Mirror — Between $\\infty$ and $P$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual & Diminished</span>
</div>
<svg viewBox="0 0 360 190" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="m-arr-8b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="m-arr-8y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="m-arr-8obj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="m-arr-8img" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<line x1="15" y1="100" x2="345" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M 195 20 A 130 130 0 0 0 195 180" fill="none" stroke="#e2e8f0" stroke-width="2.8"/>
<path d="M 194 28 l 6 5 M 189 48 l 6 5 M 184 68 l 6 5 M 181 88 l 6 5 M 180 100 l 6 5 M 181 112 l 6 5 M 184 132 l 6 5 M 189 152 l 6 5 M 194 172 l 6 5" stroke="#475569" stroke-width="1.2"/>
<circle cx="180" cy="100" r="3" fill="#f8fafc"/><text x="170" y="114" fill="#f8fafc" font-size="10" font-weight="bold">P</text>
<circle cx="245" cy="100" r="3" fill="#38bdf8"/><text x="242" y="115" fill="#38bdf8" font-size="10" font-weight="bold">F</text>
<circle cx="310" cy="100" r="3" fill="#fbbf24"/><text x="307" y="115" fill="#fbbf24" font-size="10" font-weight="bold">C</text>
<!-- Object AB between infinity and P -->
<line x1="65" y1="100" x2="65" y2="44" stroke="#34d399" stroke-width="2.5" marker-end="url(#m-arr-8obj)"/>
<text x="56" y="39" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="56" y="113" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> solid diverging ray -->
<line x1="65" y1="44" x2="130" y2="44" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-8b)"/>
<line x1="130" y1="44" x2="183" y2="44" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="183" y1="44" x2="140" y2="5.16" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-8y)"/>
<!-- Ray 1: 100% collinear zero-kink virtual backward extension to F -->
<line x1="183" y1="44" x2="245" y2="100" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Ray 2: Directed towards C -> solid reflected ray -->
<line x1="65" y1="44" x2="184" y2="71.2" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#m-arr-8b)"/>
<line x1="184" y1="71.2" x2="30" y2="36" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m-arr-8y)"/>
<!-- Ray 2: 100% collinear zero-kink virtual backward extension to C -->
<line x1="184" y1="71.2" x2="310" y2="100" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Virtual Erect Diminished Image A'B' between P and F -->
<line x1="221.5" y1="100" x2="221.5" y2="79.8" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#m-arr-8img)"/>
<text x="228" y="84" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="228" y="113" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Between Infinity ($\\infty$) and Pole $P$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Between Pole $P$ and Focus $F$ behind the mirror</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Virtual, erect, diminished ($0 < m < +1$)</span></div>
</div>
</div>
</div>

### Board-Tested Practical Applications:
1. **Shaving and Dentist Mirrors:** When a concave mirror is placed close to the face/tooth (object inside focal length, $u < f$), it produces an **erect and highly magnified virtual image**.
2. **Car Headlights & Torches:** The bulb filament is placed exactly at the **principal focus ($F$)** of a concave reflector. Light rays reflecting from the surface emerge as a powerful, parallel beam of light traveling long distances without spreading.
3. **Rear-View Mirrors in Vehicles:** A **convex mirror** is universally preferred because it always gives an **erect, diminished image** and curves outwards, granting the driver a dramatically **wider field of view** than a plane mirror of the same size.
[/DERIVATION]

[RESULT]
$$\\text{Concave Mirror: } f < 0, \\quad R < 0 \\qquad \\Big| \\qquad \\text{Convex Mirror: } f > 0, \\quad R > 0$$
$$\\text{Focal Length Relation: } f = \\frac{R}{2}$$
[/RESULT]

[TIP]
**Board Exam Trap:** Convex mirrors NEVER produce a real image or an enlarged image for any real object position. If a problem states an erect image is formed with magnification $m = +2.5$, the mirror MUST be **concave** (object between $P$ and $F$). If $m = +0.5$, it MUST be **convex**!
[/TIP]`,
  },

  {
    id: 'x-1-not-2',
    classLevel: 'X',
    chapterNum: 1,
    category: 'derivations',
    title: 'Mirror Formula & Linear Magnification — Formulas and Sign Interpretation',
    sourceBadge: 'NCERT Rationalised • Formulas & Signs',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2023, 2021, 2019)',
    content: `[STATEMENT]
**The Mirror Formula and Linear Magnification:**
For any spherical mirror (concave or convex) of small aperture:
1. **Mirror Formula:**
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$$
Where:
- $u$ = Object distance from Pole $P$ (always **negative** for a real object: $u < 0$).
- $v$ = Image distance from Pole $P$ ($v < 0$ for real image in front; $v > 0$ for virtual image behind mirror).
- $f$ = Focal length ($f < 0$ for concave; $f > 0$ for convex).

2. **Linear Magnification ($m$):**
The ratio of the height of the image ($h'$) to the height of the object ($h$):
$$m = \\frac{\\text{Height of image } (h')}{\\text{Height of object } (h)} = -\\frac{v}{u}$$
[/STATEMENT]

[DERIVATION]
### Comprehensive Decoding of Magnification ($m$):
The numerical value and sign of $m$ tell the entire story of image formation:

| Sign of $m$ | Nature & Orientation | Implication on $v$ and $u$ | Allowed Mirrors |
| :--- | :--- | :--- | :--- |
| **Negative ($m < 0$)** | **Real & Inverted** | $v$ and $u$ have same sign (both negative) | Concave mirror ONLY |
| **Positive ($m > 0$)** | **Virtual & Erect** | $v$ is positive, $u$ is negative | Plane, Convex, or Concave (when $u < f$) |

| Magnitude $|m|$ | Image Size | Object Distance Region |
| :--- | :--- | :--- |
| **$|m| > 1$** | **Enlarged / Magnified** ($h' > h$) | Concave mirror (between $C$ & $F$, or inside $F$) |
| **$|m| = 1$** | **Same Size** ($h' = h$) | Concave mirror ($u = 2f$) or Plane mirror ($u = \\text{any}$) |
| **$|m| < 1$** | **Diminished** ($h' < h$) | Convex mirror (always) or Concave mirror (beyond $C$) |

### Quick Formula for Fast Competitive Calculations:
From $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$, multiplying throughout by $u$:
$$\\frac{u}{v} + 1 = \\frac{u}{f} \\implies \\frac{u}{v} = \\frac{u - f}{f} \\implies m = -\\frac{v}{u} = \\frac{f}{f - u}$$
Similarly, multiplying by $v$:
$$1 + \\frac{v}{u} = \\frac{v}{f} \\implies -\\frac{v}{u} = \\frac{f - v}{f} \\implies m = \\frac{f - v}{f}$$
[/DERIVATION]

[RESULT]
$$\\text{Mirror Formula: } \\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\qquad \\Big| \\qquad m = \\frac{h'}{h} = -\\frac{v}{u} = \\frac{f}{f - u}$$
[/RESULT]

[TIP]
**Common Mistake:** Never substitute the algebraic sign of an unknown quantity in the mirror formula! Substitute the signs of ONLY the known given parameters ($u, f, h$). The mathematics will automatically yield the correct sign for the unknown ($v$ or $h'$).
[/TIP]`,
  },

  {
    id: 'x-1-not-3',
    classLevel: 'X',
    chapterNum: 1,
    category: 'derivations',
    title: "Refraction of Light, Snell's Law & Rectangular Glass Slab",
    sourceBadge: 'NCERT Rationalised • Wave Refraction',
    pyqTag: 'CBSE 3M/5M • Repeated 6× (2023, 2022, 2020)',
    content: `[STATEMENT]
**Refraction of Light and Snell's Law:**
Refraction is the phenomenon of bending of a ray of light when it passes obliquely from one transparent optical medium to another, caused by the difference in the speed of light in the two media.

**Laws of Refraction:**
1. The incident ray, the refracted ray, and the normal to the interface at the point of incidence all lie in the same plane.
2. **Snell's Law of Refraction:** For light of a given wavelength and for a given pair of media, the ratio of the sine of the angle of incidence ($i$) to the sine of the angle of refraction ($r$) is constant:
$$\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1} = \\frac{v_1}{v_2}$$
Where $n_{21}$ is the **relative refractive index** of medium 2 with respect to medium 1.
[/STATEMENT]

[DERIVATION]
[DIAGRAM:X10_GLASS_SLAB_REFRACTION]

### 1. Absolute Refractive Index ($n$):
The absolute refractive index of a medium is its refractive index relative to vacuum (or air):
$$n = \\frac{c}{v} = \\frac{\\text{Speed of light in vacuum } (3 \\times 10^8\\text{ m/s})}{\\text{Speed of light in the medium } (v)}$$
Since $v \\le c$ in any material medium, $n \\ge 1$ always ($n_{\\text{air}} \\approx 1.0003$, $n_{\\text{water}} = 1.33 = \\frac{4}{3}$, $n_{\\text{glass}} = 1.5 = \\frac{3}{2}$, $n_{\\text{diamond}} = 2.42$).

### 2. Optical Density vs. Mass Density:
- **Optical Density** is the property of a medium that determines how much it reduces the speed of light ($n = c/v$).
- **Mass Density** is mass per unit volume ($\\rho = m/V$).
- *Optical density is NOT the same as mass density!*
  - Example: Kerosene has a mass density of $0.8\\text{ g/cm}^3$ (lighter than water, floats on water), but its refractive index is $n = 1.44$ (optically denser than water, $n = 1.33$). A light ray traveling from water into kerosene bends **towards** the normal!

### 3. Refraction Through a Rectangular Glass Slab:
When a ray strikes face $AB$ of a glass slab of thickness $t$:
$$\\text{At face } AB: \\quad \\frac{\\sin i}{\\sin r} = n_{ga} = \\frac{n_g}{n_a}$$
$$\\text{At opposite parallel face } CD: \\quad \\frac{\\sin r}{\\sin e} = n_{ag} = \\frac{n_a}{n_g} = \\frac{1}{n_{ga}}$$
Multiplying the two boundary relations:
$$\\left(\\frac{\\sin i}{\\sin r}\\right) \\times \\left(\\frac{\\sin r}{\\sin e}\\right) = n_{ga} \\times \\frac{1}{n_{ga}} = 1 \\implies \\frac{\\sin i}{\\sin e} = 1 \\implies \\sin i = \\sin e \\implies \\angle i = \\angle e$$
**Conclusion:** The emergent ray is strictly parallel to the incident ray. However, it is laterally displaced sideways by a perpendicular distance $d$:
$$d = \\frac{t \\cdot \\sin(i - r)}{\\cos r}$$
[/DERIVATION]

[RESULT]
$$\\text{Snell's Law: } n_1 \\sin i = n_2 \\sin r \\qquad \\Big| \\qquad n = \\frac{c}{v}$$
$$\\text{Glass Slab Emergence: } \\angle i = \\angle e \\quad (\\text{Emergent ray is parallel to incident ray})$$
[/RESULT]

[TIP]
**Board Exam Essential:** Why does light not deviate angularly in a glass slab? Because the two refracting surfaces are strictly parallel! If the surfaces are inclined at an angle (as in a prism), the emergent ray deviates by an angle of deviation $\\delta$.
[/TIP]`,
  },

  {
    id: 'x-1-not-4',
    classLevel: 'X',
    chapterNum: 1,
    category: 'derivations',
    title: 'Spherical Lenses — Ray Diagrams, Lens Formula & Magnification',
    sourceBadge: 'NCERT Rationalised • Lens Optics',
    pyqTag: 'CBSE 3M/5M • Repeated 7× (2024, 2023, 2020)',
    content: `[STATEMENT]
**Spherical Lenses, Lens Formula, and Magnification:**
A lens is a transparent optical material bound by two surfaces, of which at least one is spherical.
1. **Convex Lens (Converging Lens):** Thicker in the middle than at the edges. Converges parallel incident rays to a real focus on the other side ($f > 0$).
2. **Concave Lens (Diverging Lens):** Thinner in the middle than at the edges. Diverges parallel incident rays as if coming from a virtual focus on the same side ($f < 0$).
3. **Lens Formula:**
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$$
4. **Linear Magnification:**
$$m = \\frac{h'}{h} = +\\frac{v}{u}$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:X10_CONVEX_LENS_IMAGE]

### Complete Summary: Image Formation by Convex Lens (6 Cases)
| Object Position | Image Position | Relative Size | Nature | Practical Application |
| :--- | :--- | :--- | :--- | :--- |
| **At infinity** | At Focus $F_2$ | Highly diminished, point-sized | Real & Inverted | Telescope objective / Burning glass |
| **Beyond $2F_1$** | Between $F_2$ and $2F_2$ | Diminished ($|m| < 1$) | Real & Inverted | Photographic camera lens |
| **At $2F_1$** | At $2F_2$ | Same size ($m = -1$) | Real & Inverted | Terrestrial inverting lens / Photocopy machine ($1\\times$) |
| **Between $F_1$ and $2F_1$** | Beyond $2F_2$ | Magnified ($|m| > 1$) | Real & Inverted | Cinema / slide projector |
| **At Focus $F_1$** | At infinity | Highly magnified / Infinite | Real & Inverted | Searchlights & spot collimators |
| **Between $F_1$ and $O$** | On same side as object | Magnified ($m > +1$) | **Virtual & Erect** | Simple magnifying glass / reading lens |

### Complete Summary: Image Formation by Concave Lens (2 Cases)
| Object Position | Image Position | Relative Size | Nature | Practical Application |
| :--- | :--- | :--- | :--- | :--- |
| **At infinity** | At Focus $F_1$ (same side) | Highly diminished, point-sized | Virtual & Erect | Peephole in doors |
| **Between $\\infty$ and $O$** | Between $F_1$ and $O$ (same side) | Diminished ($0 < m < 1$) | Virtual & Erect | Myopia (short-sightedness) corrective spectacles |

### Comprehensive Ray Diagram Gallery — All 8 NCERT Spherical Lens Cases
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 1: Object at Infinity ($\\infty$)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Point</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Incident parallel rays from infinity -->
<line x1="25" y1="75" x2="115" y2="75" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-1)"/>
<line x1="115" y1="75" x2="210" y2="75" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="25" y1="145" x2="115" y2="145" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-1)"/>
<line x1="115" y1="145" x2="210" y2="145" stroke="#38bdf8" stroke-width="1.6"/>
<!-- Refracted rays through F2 -->
<line x1="210" y1="75" x2="260" y2="110" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-1)"/>
<line x1="260" y1="110" x2="340" y2="166" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="210" y1="145" x2="260" y2="110" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-1)"/>
<line x1="260" y1="110" x2="340" y2="54" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Point Image at F2 -->
<circle cx="260" cy="110" r="4.5" fill="#f59e0b"/>
<text x="246" y="102" fill="#f59e0b" font-size="9.5" font-weight="bold">A'=B' (at F₂)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Infinity ($\\infty$)</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At Focus $F_2$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, highly diminished (point-sized)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 2: Object Beyond $2F_1$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Diminished</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Object AB beyond 2F1 -->
<line x1="65" y1="110" x2="65" y2="64" stroke="#34d399" stroke-width="2.5" marker-end="url(#arr-lens-obj-2)"/>
<text x="55" y="60" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="55" y="124" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> refracts through F2 -->
<line x1="65" y1="64" x2="140" y2="64" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-2)"/>
<line x1="140" y1="64" x2="210" y2="64" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="210" y1="64" x2="286.32" y2="134.21" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-2)"/>
<line x1="286.32" y1="134.21" x2="350" y2="192.8" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 2: Through Optical Centre O undeviated -->
<line x1="65" y1="64" x2="210" y2="110" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-2)"/>
<line x1="210" y1="110" x2="286.32" y2="134.21" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-2)"/>
<line x1="286.32" y1="134.21" x2="350" y2="154.41" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Real Inverted Diminished Image A'B' between F2 and 2F2 -->
<line x1="286.32" y1="110" x2="286.32" y2="134.21" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#arr-lens-img-2)"/>
<text x="291.32" y="144.21" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="291.32" y="106" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Beyond $2F_1$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Between Focus $F_2$ and $2F_2$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, diminished ($|m| < 1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 3: Object at $2F_1$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Same Size</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Object AB at 2F1 -->
<line x1="110" y1="110" x2="110" y2="68" stroke="#34d399" stroke-width="2.5" marker-end="url(#arr-lens-obj-3)"/>
<text x="100" y="64" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="100" y="124" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> through F2 -->
<line x1="110" y1="68" x2="160" y2="68" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-3)"/>
<line x1="160" y1="68" x2="210" y2="68" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="210" y1="68" x2="310" y2="152" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-3)"/>
<line x1="310" y1="152" x2="360" y2="194" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 2: Through Optical Centre O undeviated -->
<line x1="110" y1="68" x2="210" y2="110" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-3)"/>
<line x1="210" y1="110" x2="310" y2="152" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-3)"/>
<line x1="310" y1="152" x2="360" y2="173" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Real Inverted Same-Size Image A'B' at 2F2 -->
<line x1="310" y1="110" x2="310" y2="152" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#arr-lens-img-3)"/>
<text x="315" y="162" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="315" y="106" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At $2F_1$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At $2F_2$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, same size as object ($m = -1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 4: Object Between $F_1$ and $2F_1$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Enlarged</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Object AB between F1 and 2F1 -->
<line x1="135" y1="110" x2="135" y2="82" stroke="#34d399" stroke-width="2.2" marker-end="url(#arr-lens-obj-4)"/>
<text x="125" y="78" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="125" y="124" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> refracts through F2 -->
<line x1="135" y1="82" x2="175" y2="82" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-4)"/>
<line x1="175" y1="82" x2="210" y2="82" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="210" y1="82" x2="360" y2="166" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-4)"/>
<line x1="360" y1="166" x2="405" y2="191.2" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 2: Through Optical Centre O undeviated -->
<line x1="135" y1="82" x2="210" y2="110" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-4)"/>
<line x1="210" y1="110" x2="360" y2="166" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-4)"/>
<line x1="360" y1="166" x2="405" y2="182.8" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Real Inverted Magnified Image A'B' beyond 2F2 -->
<line x1="360" y1="110" x2="360" y2="166" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#arr-lens-img-4)"/>
<text x="365" y="176" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="365" y="106" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Between $F_1$ and $2F_1$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Beyond $2F_2$</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, magnified / enlarged ($|m| > 1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 5: Object at Focus $F_1$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Real & Highly Enlarged</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Object AB at F1 -->
<line x1="160" y1="110" x2="160" y2="74" stroke="#34d399" stroke-width="2.2" marker-end="url(#arr-lens-obj-5)"/>
<text x="150" y="70" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="150" y="124" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> refracts through F2 -->
<line x1="160" y1="74" x2="185" y2="74" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-5)"/>
<line x1="185" y1="74" x2="210" y2="74" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="210" y1="74" x2="260" y2="110" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-5)"/>
<line x1="260" y1="110" x2="330" y2="160.4" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 2: Through Optical Centre O undeviated -->
<line x1="160" y1="74" x2="210" y2="110" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-5)"/>
<line x1="210" y1="110" x2="270" y2="153.2" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-5)"/>
<line x1="270" y1="153.2" x2="330" y2="196.4" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Parallel label -->
<text x="210" y="190" fill="#f59e0b" font-size="9.5" font-weight="bold">Refracted rays are parallel → Image at ∞</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Principal Focus $F_1$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At Infinity ($\\infty$)</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Real, inverted, infinitely large / highly magnified</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 6: Object Between $F_1$ and $O$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual & Erect</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 210 20 C 196 65 196 145 210 190 C 224 145 224 65 210 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Object AB between F1 and O -->
<line x1="185" y1="110" x2="185" y2="80" stroke="#34d399" stroke-width="2.2" marker-end="url(#arr-lens-obj-6)"/>
<text x="175" y="76" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="175" y="124" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> refracts through F2 -->
<line x1="185" y1="80" x2="210" y2="80" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-6)"/>
<line x1="210" y1="80" x2="280" y2="122" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-6)"/>
<line x1="280" y1="122" x2="350" y2="164" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 1: Zero-kink virtual backward extension (dashed) -->
<line x1="210" y1="80" x2="135" y2="35" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Ray 2: Through Optical Centre O undeviated -->
<line x1="185" y1="80" x2="210" y2="110" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-6)"/>
<line x1="210" y1="110" x2="270" y2="182" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-6)"/>
<!-- Ray 2: Zero-kink virtual backward extension (dashed) -->
<line x1="185" y1="80" x2="135" y2="20" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Virtual Erect Magnified Image A'B' (Dashed) -->
<line x1="160" y1="110" x2="160" y2="50" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 2" marker-end="url(#arr-lens-img-6)"/>
<text x="145" y="46" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="145" y="124" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Between Focus $F_1$ and Optical Centre $O$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">On the same side of the lens as object</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Virtual, erect, magnified / enlarged ($m > +1$)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 7: Concave Lens — Object at $\\infty$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual & Point</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 198 20 L 222 20 C 214 70 214 140 222 190 L 198 190 C 206 140 206 70 198 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Incident parallel rays from infinity -->
<line x1="25" y1="75" x2="115" y2="75" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-7)"/>
<line x1="115" y1="75" x2="210" y2="75" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="25" y1="145" x2="115" y2="145" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-7)"/>
<line x1="115" y1="145" x2="210" y2="145" stroke="#38bdf8" stroke-width="1.6"/>
<!-- Diverging refracted rays (solid) -->
<line x1="210" y1="75" x2="255" y2="43.5" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-7)"/>
<line x1="255" y1="43.5" x2="300" y2="12" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="210" y1="145" x2="255" y2="176.5" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-7)"/>
<line x1="255" y1="176.5" x2="300" y2="208" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Zero-kink virtual backward extensions to F1 (dashed) -->
<line x1="160" y1="110" x2="210" y2="75" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<line x1="160" y1="110" x2="210" y2="145" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Virtual Point Image at F1 -->
<circle cx="160" cy="110" r="4.5" fill="#f59e0b"/>
<text x="146" y="102" fill="#f59e0b" font-size="9.5" font-weight="bold">A'=B' (at F₁)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">At Infinity ($\\infty$)</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">At Focus $F_1$ (on same side as object)</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Virtual, erect, highly diminished (point-sized)</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Case 8: Concave Lens — Between $\\infty$ and $O$</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Virtual & Diminished</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-lens-b-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-lens-y-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-lens-obj-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-lens-img-8" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="110" x2="405" y2="110" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Thin-lens Central Plane -->
<line x1="210" y1="15" x2="210" y2="195" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
<!-- Lens Body -->
<path d="M 198 20 L 222 20 C 214 70 214 140 222 190 L 198 190 C 206 140 206 70 198 20 Z" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="1.8"/>
<!-- Reference Points -->
<circle cx="210" cy="110" r="3" fill="#f8fafc"/><text x="214" y="124" fill="#f8fafc" font-size="10" font-weight="bold">O</text>
<circle cx="160" cy="110" r="3" fill="#38bdf8"/><text x="154" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₁</text>
<circle cx="110" cy="110" r="3" fill="#fbbf24"/><text x="101" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₁</text>
<circle cx="260" cy="110" r="3" fill="#38bdf8"/><text x="256" y="125" fill="#38bdf8" font-size="10" font-weight="bold">F₂</text>
<circle cx="310" cy="110" r="3" fill="#fbbf24"/><text x="303" y="125" fill="#fbbf24" font-size="10" font-weight="bold">2F₂</text>
<!-- Object AB between infinity and O -->
<line x1="65" y1="110" x2="65" y2="64" stroke="#34d399" stroke-width="2.5" marker-end="url(#arr-lens-obj-8)"/>
<text x="55" y="60" fill="#34d399" font-size="10" font-weight="bold">A</text>
<text x="55" y="124" fill="#34d399" font-size="10" font-weight="bold">B</text>
<!-- Ray 1: Parallel to axis -> diverges as if from F1 -->
<line x1="65" y1="64" x2="140" y2="64" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-8)"/>
<line x1="140" y1="64" x2="210" y2="64" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="210" y1="64" x2="245" y2="31.8" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-8)"/>
<line x1="245" y1="31.8" x2="280" y2="-0.4" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Ray 1: Zero-kink virtual backward extension to F1 (dashed) -->
<line x1="160" y1="110" x2="210" y2="64" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Ray 2: Through Optical Centre O undeviated (solid) -->
<line x1="65" y1="64" x2="210" y2="110" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-lens-b-8)"/>
<line x1="210" y1="110" x2="320" y2="144.9" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-lens-y-8)"/>
<!-- Virtual Erect Diminished Image A'B' between F1 and O (dashed) -->
<line x1="172.82" y1="110" x2="172.82" y2="98.21" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#arr-lens-img-8)"/>
<text x="158.82" y="94.21" fill="#f59e0b" font-size="10" font-weight="bold">A'</text>
<text x="158.82" y="124" fill="#f59e0b" font-size="10" font-weight="bold">B'</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Object Position:</span> <span class="text-slate-100">Between Infinity ($\\infty$) and Optical Centre $O$</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Between Focus $F_1$ and Optical Centre $O$ (same side)</span></div>
<div><span class="text-slate-400 font-semibold">Nature &amp; Size:</span> <span class="text-slate-100">Virtual, erect, diminished ($0 < m < +1$)</span></div>
</div>
</div>
</div>

### Vital Contrast: Mirror Formula vs. Lens Formula
| Feature | Spherical Mirrors | Spherical Lenses |
| :--- | :--- | :--- |
| **Fundamental Formula** | $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ | $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ |
| **Magnification Formula** | $m = -\\frac{v}{u}$ | $m = +\\frac{v}{u}$ |
| **Converging Element** | Concave Mirror ($f < 0$) | Convex Lens ($f > 0$) |
| **Diverging Element** | Convex Mirror ($f > 0$) | Concave Lens ($f < 0$) |
[/DERIVATION]

[RESULT]
$$\\text{Lens Formula: } \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\qquad \\Big| \\qquad m = \\frac{h'}{h} = \\frac{v}{u} = \\frac{f}{f + u}$$
[/RESULT]

[TIP]
**Memory Trick:** The minus sign in the lens formula is inside the equation: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, while magnification is positive: $m = +\\frac{v}{u}$. In mirrors, the equation has plus $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ and magnification has minus $m = -\\frac{v}{u}$!
[/TIP]`,
  },

  {
    id: 'x-1-not-5',
    classLevel: 'X',
    chapterNum: 1,
    category: 'derivations',
    title: 'Power of a Lens & Thin Lenses in Contact',
    sourceBadge: 'NCERT Rationalised • Optical Power',
    pyqTag: 'CBSE 2M/3M • Repeated 6× (2024, 2022, 2021)',
    content: `[STATEMENT]
**Power of a Lens and Combination of Thin Lenses:**
1. **Power of a Lens ($P$):**
The power of a lens is defined as the tangent of the angle by which it converges or diverges a beam of light falling at unit distance from the optical centre. Operationally, it is the reciprocal of its focal length expressed in metres:
$$P = \\frac{1}{f(\\text{in metres})} = \\frac{100}{f(\\text{in centimetres})}$$
2. **SI Unit of Power:**
The SI unit of optical power is the **Dioptre** (symbol $\\text{D}$).
$$1\\text{ D} = 1\\text{ m}^{-1}$$
*Definition:* $1\\text{ Dioptre}$ is the power of a lens whose focal length is exactly $1\\text{ metre}$.

3. **Sign Rules for Power:**
- Convex (converging) lens: $f > 0 \\implies P > 0$ (positive dioptres, e.g., $+2.5\\text{ D}$).
- Concave (diverging) lens: $f < 0 \\implies P < 0$ (negative dioptres, e.g., $-1.5\\text{ D}$).
[/STATEMENT]

[DERIVATION]
### Combination of Thin Lenses in Contact:
When two or more thin lenses of focal lengths $f_1, f_2, \\dots, f_n$ are placed in coaxial contact:
1. **Net Power is the Algebraic Sum:**
$$P_{\\text{net}} = P_1 + P_2 + P_3 + \\dots + P_n$$
2. **Equivalent Focal Length:**
$$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} + \\frac{1}{f_3} + \\dots + \\frac{1}{f_n}$$
3. **Total Magnification:**
The overall linear magnification of the lens combination is the **product** of the individual magnifications:
$$m_{\\text{total}} = m_1 \\times m_2 \\times m_3 \\times \\dots \\times m_n$$

### Optical Significance:
- Opticians combine lenses to increase the magnification of photographic objectives, microscopes, and telescopes, while simultaneously minimizing chromatic and spherical aberrations without producing blurred edges.
[/DERIVATION]

[RESULT]
$$P = \\frac{1}{f(\\text{m})} = \\frac{100}{f(\\text{cm})} \\qquad \\Big| \\qquad P_{\\text{net}} = \\sum P_i \\qquad \\Big| \\qquad m_{\\text{total}} = \\prod m_i$$
[/RESULT]

[TIP]
**Numerical Caution:** When computing power from focal length given in $\\text{cm}$, always remember to convert to metres first or use $P = \\frac{100}{f(\\text{in cm})}$. A lens with $f = -25\\text{ cm}$ has $P = \\frac{100}{-25} = -4.0\\text{ D}$ (concave lens).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 2: 4 SELECTED NCERT EXAMPLES (category: "Selected NCERT Examples")
     ------------------------------------------------------------------------ */
  {
    id: 'x-1-exm-1',
    classLevel: 'X',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 9.1 — Image Formation by Convex Rear-View Mirror',
    sourceBadge: 'NCERT Example 9.1 (Page 170)',
    pyqTag: 'CBSE 3M • Board Standard Problem',
    content: `[STATEMENT]
A convex mirror used for rear-view on an automobile has a radius of curvature of $3.00\\text{ m}$. If a bus is located at $5.00\\text{ m}$ from this mirror, find the position, nature, and relative size of the image.
[/STATEMENT]

[DERIVATION]
### Step 1: Identify Given Data with New Cartesian Sign Convention
- Radius of curvature of convex mirror: $R = +3.00\\text{ m}$
- Focal length: $f = +\\frac{R}{2} = +\\frac{3.00}{2} = +1.50\\text{ m}$
- Object distance (bus is in front of mirror): $u = -5.00\\text{ m}$
- Image distance: $v = ?$
- Image magnification: $m = ?$

### Step 2: Apply the Mirror Formula
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$$
$$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{+1.50} - \\frac{1}{-5.00} = \\frac{1}{1.50} + \\frac{1}{5.00}$$
Converting to convenient fractions:
$$\\frac{1}{v} = \\frac{2}{3} + \\frac{1}{5} = \\frac{10 + 3}{15} = \\frac{13}{15}\\text{ m}^{-1}$$
$$v = +\\frac{15}{13} \\approx +1.15\\text{ m}$$

### Step 3: Calculate Magnification
$$m = -\\frac{v}{u} = -\\frac{+1.15}{-5.00} = +\\frac{1.15}{5.00} = +0.23$$
[/DERIVATION]

[RESULT]
1. **Position of Image:** $v = +1.15\\text{ m}$ (formed $1.15\\text{ m}$ behind the mirror).
2. **Nature of Image:** Virtual and erect (indicated by $v > 0$ and $m > 0$).
3. **Size of Image:** Diminished to $0.23$ times ($23\\%$) of the actual size of the bus.
[/RESULT]

[TIP]
**Exam Tip:** Notice that $v = +1.15\\text{ m}$ is less than $f = 1.50\\text{ m}$. This confirms the fundamental ray theorem: a convex mirror always forms a virtual image strictly between the Pole $P$ and the Focus $F$!
[/TIP]`,
  },

  {
    id: 'x-1-exm-2',
    classLevel: 'X',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 9.2 — Screen Placement and Image Size for Concave Mirror',
    sourceBadge: 'NCERT Example 9.2 (Page 170)',
    pyqTag: 'CBSE 3M • Repeated 5× (2023, 2020, 2019)',
    content: `[STATEMENT]
An object, $4.0\\text{ cm}$ in size, is placed at $25.0\\text{ cm}$ in front of a concave mirror of focal length $15.0\\text{ cm}$. At what distance from the mirror should a screen be placed in order to obtain a sharp image? Find the nature and the size of the image.
[/STATEMENT]

[DERIVATION]
### Step 1: Given Data with Sign Convention
- Object height: $h = +4.0\\text{ cm}$
- Object distance: $u = -25.0\\text{ cm}$
- Focal length of concave mirror: $f = -15.0\\text{ cm}$
- Image distance: $v = ?$
- Image height: $h' = ?$

### Step 2: Calculate Image Distance ($v$)
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{1}{-15.0} - \\frac{1}{-25.0} = -\\frac{1}{15.0} + \\frac{1}{25.0}$$
Finding common denominator ($75$):
$$\\frac{1}{v} = \\frac{-5 + 3}{75} = -\\frac{2}{75}\\text{ cm}^{-1}$$
$$v = -\\frac{75}{2} = -37.5\\text{ cm}$$

### Step 3: Calculate Image Height ($h'$)
$$m = \\frac{h'}{h} = -\\frac{v}{u}$$
$$h' = -\\frac{v}{u} \\times h = -\\frac{-37.5}{-25.0} \\times (+4.0) = -(1.5) \\times 4.0 = -6.0\\text{ cm}$$
[/DERIVATION]

[RESULT]
1. **Screen Placement:** The screen should be placed at a distance of $37.5\\text{ cm}$ in front of the mirror on the same side as the object.
2. **Nature of Image:** Real and inverted (indicated by $v = -37.5\\text{ cm}$ and $h' = -6.0\\text{ cm}$).
3. **Size of Image:** Enlarged ($6.0\\text{ cm}$ tall).
[/RESULT]

[TIP]
**Concept Check:** Since $|u| = 25\\text{ cm}$ lies strictly between $f = 15\\text{ cm}$ and $2f = 30\\text{ cm}$, the object is situated between $F$ and $C$. Its real image must form beyond $C$ ($|v| > 30\\text{ cm}$) and must be enlarged. $|v| = 37.5\\text{ cm}$ perfectly validates this rule!
[/TIP]`,
  },

  {
    id: 'x-1-exm-3',
    classLevel: 'X',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 9.3 — Object Distance and Magnification of Concave Lens',
    sourceBadge: 'NCERT Example 9.3 (Page 182)',
    pyqTag: 'CBSE 3M • Board Favorite',
    content: `[STATEMENT]
A concave lens has focal length of $15\\text{ cm}$. At what distance should the object from the lens be placed so that it forms an image at $10\\text{ cm}$ from the lens? Also, find the magnification produced by the lens.
[/STATEMENT]

[DERIVATION]
### Step 1: Identify Signs for Concave Lens
- A concave lens always forms a virtual, erect image on the same side as the object.
- Focal length: $f = -15\\text{ cm}$
- Image distance: $v = -10\\text{ cm}$
- Object distance: $u = ?$

### Step 2: Apply the Lens Formula
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{u} = \\frac{1}{v} - \\frac{1}{f}$$
$$\\frac{1}{u} = \\frac{1}{-10} - \\frac{1}{-15} = -\\frac{1}{10} + \\frac{1}{15}$$
Common denominator is $30$:
$$\\frac{1}{u} = \\frac{-3 + 2}{30} = -\\frac{1}{30}\\text{ cm}^{-1} \\implies u = -30\\text{ cm}$$

### Step 3: Compute Magnification
$$m = +\\frac{v}{u} = \\frac{-10\\text{ cm}}{-30\\text{ cm}} = +\\frac{1}{3} \\approx +0.33$$
[/DERIVATION]

[RESULT]
1. **Object Distance:** The object must be placed at a distance of $30\\text{ cm}$ in front of the concave lens ($u = -30\\text{ cm}$).
2. **Magnification & Nature:** $m = +0.33$; the positive sign confirms a **virtual and erect** image, reduced to one-third of the object size.
[/RESULT]

[TIP]
**Trap Warning:** Do not use $m = -v/u$! That is the mirror magnification formula. For lenses, magnification is strictly positive in the algebraic ratio: $m = +\\frac{v}{u}$.
[/TIP]`,
  },

  {
    id: 'x-1-exm-4',
    classLevel: 'X',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 9.4 — Real Inverted Image Formation by Convex Lens',
    sourceBadge: 'NCERT Example 9.4 (Page 182)',
    pyqTag: 'CBSE 3M • Repeated 4× (2024, 2021)',
    content: `[STATEMENT]
A $2.0\\text{ cm}$ tall object is placed perpendicular to the principal axis of a convex lens of focal length $10\\text{ cm}$. The distance of the object from the lens is $15\\text{ cm}$. Find the nature, position and size of the image. Also find its magnification.
[/STATEMENT]

[DERIVATION]
### Step 1: Given Data with Sign Convention
- Height of object: $h = +2.0\\text{ cm}$
- Focal length of convex lens: $f = +10\\text{ cm}$
- Object distance: $u = -15\\text{ cm}$
- Image distance: $v = ?$
- Height of image: $h' = ?$

### Step 2: Apply Lens Formula
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{1}{+10} + \\frac{1}{-15} = \\frac{1}{10} - \\frac{1}{15}$$
LCM of 10 and 15 is 30:
$$\\frac{1}{v} = \\frac{3 - 2}{30} = \\frac{1}{30}\\text{ cm}^{-1} \\implies v = +30\\text{ cm}$$

### Step 3: Compute Magnification and Image Height
$$m = \\frac{h'}{h} = +\\frac{v}{u} = \\frac{+30}{-15} = -2.0$$
$$h' = m \\times h = (-2.0) \\times (+2.0\\text{ cm}) = -4.0\\text{ cm}$$
[/DERIVATION]

[RESULT]
1. **Position:** $v = +30\\text{ cm}$ (formed $30\\text{ cm}$ on the other side of the lens, beyond $2F_2$).
2. **Nature:** Real and inverted ($v > 0$ and $m = -2.0 < 0$).
3. **Size:** $h' = -4.0\\text{ cm}$ (two times magnified).
[/RESULT]

[TIP]
**Direct Consistency Check:** The object is placed at $u = -15\\text{ cm}$, which is between $F_1$ ($10\\text{ cm}$) and $2F_1$ ($20\\text{ cm}$). Case 4 of a convex lens dictates that the image must form beyond $2F_2$ ($> 20\\text{ cm}$) and be real, inverted, and magnified. $v = +30\\text{ cm}$ and $m = -2$ verify this perfectly!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 3: 6 HIGH-YIELD NCERT EXERCISES (category: "Selected NCERT Exercises")
     ------------------------------------------------------------------------ */
  {
    id: 'x-1-exe-1',
    classLevel: 'X',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Ex. 9.10 — Converging Lens Ray Diagram, Position, Size & Nature',
    sourceBadge: 'NCERT Exercise 9.10',
    pyqTag: 'CBSE 3M/5M • Repeated 6× (2024, 2022, 2020)',
    content: `[STATEMENT]
An object $5\\text{ cm}$ in length is held $25\\text{ cm}$ away from a converging lens of focal length $10\\text{ cm}$. Draw the ray diagram and find the position, size and the nature of the image formed.
[/STATEMENT]

[DERIVATION]
### Step 1: Assign Cartesian Signs
- Converging lens (convex): $f = +10\\text{ cm}$
- Object distance: $u = -25\\text{ cm}$
- Object height: $h = +5\\text{ cm}$

### Step 2: Find Image Distance ($v$)
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{1}{10} + \\frac{1}{-25} = \\frac{1}{10} - \\frac{1}{25}$$
$$\\frac{1}{v} = \\frac{5 - 2}{50} = \\frac{3}{50}\\text{ cm}^{-1} \\implies v = +\\frac{50}{3}\\text{ cm} \\approx +16.67\\text{ cm}$$

### Step 3: Find Magnification and Image Height
$$m = \\frac{h'}{h} = \\frac{v}{u} = \\frac{+50/3}{-25} = -\\frac{50}{75} = -\\frac{2}{3} \\approx -0.67$$
$$h' = m \\times h = -\\frac{2}{3} \\times 5\\text{ cm} = -\\frac{10}{3}\\text{ cm} \\approx -3.33\\text{ cm}$$

### Ray Diagram Construction Steps:
1. Draw the principal axis and the convex lens with optical centre $O$.
2. Mark $F_1, 2F_1$ at $10\\text{ cm}, 20\\text{ cm}$ to the left, and $F_2, 2F_2$ to the right.
3. Draw object $AB$ of height $5\\text{ cm}$ beyond $2F_1$ ($25\\text{ cm}$).
4. Ray 1 parallel to the axis refracts through $F_2$.
5. Ray 2 through optical centre $O$ passes straight without deviation.
6. The intersection between $F_2$ and $2F_2$ gives the real, inverted, diminished image $A'B'$.
[/DERIVATION]

[RESULT]
$$\\text{Position: } v = +16.67\\text{ cm (between } F_2 \\text{ and } 2F_2 \\text{ on other side)}$$
$$\\text{Size: } h' = -3.33\\text{ cm (diminished)} \\qquad \\Big| \\qquad \\text{Nature: Real and Inverted}$$
[/RESULT]

[TIP]
**Presentation Tip:** When drawing ray diagrams in board exams, always draw arrows on BOTH incident and refracted rays. A ray without directional arrowheads loses 1 full mark!
[/TIP]`,
  },

  {
    id: 'x-1-exe-2',
    classLevel: 'X',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Ex. 9.11 — Concave Lens Ray Diagram & Object Distance Calculation',
    sourceBadge: 'NCERT Exercise 9.11',
    pyqTag: 'CBSE 3M • Repeated 5× (2023, 2021, 2019)',
    content: `[STATEMENT]
A concave lens of focal length $15\\text{ cm}$ forms an image $10\\text{ cm}$ from the lens. How far is the object placed from the lens? Draw the ray diagram.
[/STATEMENT]

[DERIVATION]
### Step 1: Assign Proper Signs
- Concave lens: $f = -15\\text{ cm}$
- Virtual image formed on the same side: $v = -10\\text{ cm}$
- Object distance: $u = ?$

### Step 2: Solve with Lens Formula
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{u} = \\frac{1}{v} - \\frac{1}{f}$$
$$\\frac{1}{u} = \\frac{1}{-10} - \\frac{1}{-15} = -\\frac{1}{10} + \\frac{1}{15} = \\frac{-3 + 2}{30} = -\\frac{1}{30}\\text{ cm}^{-1}$$
$$u = -30\\text{ cm}$$

### Step 3: Magnification
$$m = \\frac{v}{u} = \\frac{-10}{-30} = +\\frac{1}{3} \\approx +0.33$$

### Ray Diagram Analysis:
1. Object $AB$ is at $30\\text{ cm}$ ($2F_1$).
2. Ray parallel to the principal axis diverges outward along a line tracing back to $F_1$.
3. Ray through the optical centre $O$ passes undeviated.
4. The backward intersection of the diverged ray and the central ray produces an erect virtual image $A'B'$ at $10\\text{ cm}$ between $O$ and $F_1$.
[/DERIVATION]

[RESULT]
$$\\text{Object Distance: } u = -30\\text{ cm (placed } 30\\text{ cm in front of the lens)}$$
$$\\text{Nature: Virtual, Erect, Diminished to } \\frac{1}{3}\\text{rd of object height}$$
[/RESULT]

[TIP]
**Verification Rule:** For a concave lens, $|v|$ is ALWAYS strictly less than $|f|$ for any real object. Here $|v| = 10 < 15$, perfectly matching theory!
[/TIP]`,
  },

  {
    id: 'x-1-exe-3',
    classLevel: 'X',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Ex. 9.12 — Convex Mirror Image Position and Nature',
    sourceBadge: 'NCERT Exercise 9.12',
    pyqTag: 'CBSE 3M • Repeated 4× (2022, 2020)',
    content: `[STATEMENT]
An object is placed at a distance of $10\\text{ cm}$ from a convex mirror of focal length $15\\text{ cm}$. Find the position and nature of the image.
[/STATEMENT]

[DERIVATION]
### Step 1: Apply Sign Convention
- Convex mirror: $f = +15\\text{ cm}$
- Object distance: $u = -10\\text{ cm}$
- Image distance: $v = ?$

### Step 2: Use Mirror Formula
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{1}{+15} - \\frac{1}{-10} = \\frac{1}{15} + \\frac{1}{10}$$
$$\\frac{1}{v} = \\frac{2 + 3}{30} = \\frac{5}{30} = \\frac{1}{6}\\text{ cm}^{-1} \\implies v = +6.0\\text{ cm}$$

### Step 3: Magnification
$$m = -\\frac{v}{u} = -\\frac{+6.0}{-10} = +0.6$$
[/DERIVATION]

[RESULT]
$$\\text{Position: } v = +6.0\\text{ cm (located } 6.0\\text{ cm behind the mirror)}$$
$$\\text{Nature: Virtual and Erect } (m = +0.6 > 0) \\qquad \\Big| \\qquad \\text{Size: Diminished to } 60\\%$$
[/RESULT]

[TIP]
**Symmetry Check:** The image distance $+6\\text{ cm}$ lies strictly inside the focal distance $f = +15\\text{ cm}$. A convex mirror can NEVER project an image further than its focal point!
[/TIP]`,
  },

  {
    id: 'x-1-exe-4',
    classLevel: 'X',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Ex. 9.14 — Object in Front of Convex Mirror: Position, Nature & Size',
    sourceBadge: 'NCERT Exercise 9.14',
    pyqTag: 'CBSE 3M • Repeated 5× (2024, 2023)',
    content: `[STATEMENT]
An object $5.0\\text{ cm}$ in length is placed at a distance of $20\\text{ cm}$ in front of a convex mirror of radius of curvature $30\\text{ cm}$. Find the position of the image, its nature and size.
[/STATEMENT]

[DERIVATION]
### Step 1: Given Data with Sign Convention
- Object height: $h = +5.0\\text{ cm}$
- Object distance: $u = -20\\text{ cm}$
- Radius of curvature: $R = +30\\text{ cm} \\implies f = +\\frac{R}{2} = +15\\text{ cm}$
- Image distance: $v = ?$
- Image height: $h' = ?$

### Step 2: Compute Image Distance ($v$)
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{1}{15} - \\frac{1}{-20} = \\frac{1}{15} + \\frac{1}{20}$$
LCM of 15 and 20 is 60:
$$\\frac{1}{v} = \\frac{4 + 3}{60} = \\frac{7}{60}\\text{ cm}^{-1} \\implies v = +\\frac{60}{7}\\text{ cm} \\approx +8.57\\text{ cm}$$

### Step 3: Compute Magnification and Image Height
$$m = -\\frac{v}{u} = -\\frac{+60/7}{-20} = +\\frac{60}{140} = +\\frac{3}{7} \\approx +0.43$$
$$h' = m \\times h = +\\frac{3}{7} \\times 5.0\\text{ cm} = +\\frac{15}{7}\\text{ cm} \\approx +2.14\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$\\text{Position: } v = +8.57\\text{ cm behind the mirror}$$
$$\\text{Nature: Virtual and Erect } (v > 0, m > 0) \\qquad \\Big| \\qquad \\text{Size: } h' = +2.14\\text{ cm (diminished)}$$
[/RESULT]

[TIP]
**Common Arithmetic Slip:** Be careful when simplifying fractions. Keep $\\frac{60}{7}$ as an exact fraction when calculating $h' = -\\frac{v}{u} h$ to avoid compounding round-off errors.
[/TIP]`,
  },

  {
    id: 'x-1-exe-5',
    classLevel: 'X',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Ex. 9.15 — Screen Placement and Image Size for Concave Mirror',
    sourceBadge: 'NCERT Exercise 9.15',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2022, 2021)',
    content: `[STATEMENT]
An object of size $7.0\\text{ cm}$ is placed at $27\\text{ cm}$ in front of a concave mirror of focal length $18\\text{ cm}$. At what distance from the mirror should a screen be placed, so that a sharp focused image can be obtained? Find the size and the nature of the image.
[/STATEMENT]

[DERIVATION]
### Step 1: Assign Cartesian Signs
- Object size: $h = +7.0\\text{ cm}$
- Object distance: $u = -27\\text{ cm}$
- Focal length of concave mirror: $f = -18\\text{ cm}$
- Image distance: $v = ?$
- Image size: $h' = ?$

### Step 2: Calculate Screen Distance ($v$)
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{1}{-18} - \\frac{1}{-27} = -\\frac{1}{18} + \\frac{1}{27}$$
LCM of 18 and 27 is 54:
$$\\frac{1}{v} = \\frac{-3 + 2}{54} = -\\frac{1}{54}\\text{ cm}^{-1} \\implies v = -54\\text{ cm}$$

### Step 3: Calculate Image Size
$$m = \\frac{h'}{h} = -\\frac{v}{u}$$
$$h' = -\\frac{v}{u} \\times h = -\\frac{-54}{-27} \\times (+7.0) = -(2.0) \\times 7.0 = -14.0\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$\\text{Screen Placement: } 54\\text{ cm in front of the mirror (on the same side as the object)}$$
$$\\text{Size: } h' = -14.0\\text{ cm (two times magnified)} \\qquad \\Big| \\qquad \\text{Nature: Real and Inverted}$$
[/RESULT]

[TIP]
**Ray Diagram Location:** Since $f = 18\\text{ cm}$ and $2f = 36\\text{ cm}$, the object at $27\\text{ cm}$ is situated between $F$ and $C$. Its real image must form beyond $C$ ($> 36\\text{ cm}$). $v = -54\\text{ cm}$ confirms this rule completely.
[/TIP]`,
  },

  {
    id: 'x-1-exe-6',
    classLevel: 'X',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Ex. 9.16 & 9.17 — Lens Power and Focal Length Evaluation',
    sourceBadge: 'NCERT Exercises 9.16 & 9.17',
    pyqTag: 'CBSE 2M • Repeated 8× (2024, 2023, 2020)',
    content: `[STATEMENT]
1. **NCERT Ex. 9.16:** Find the focal length of a lens of power $-2.0\\text{ D}$. What type of lens is this?
2. **NCERT Ex. 9.17:** A doctor has prescribed a corrective lens of power $+1.5\\text{ D}$. Find the focal length of the lens. Is the prescribed lens diverging or converging?
[/STATEMENT]

[DERIVATION]
### Part 1: Analysis of Lens 1 ($P = -2.0\\text{ D}$)
By definition of lens power:
$$P = \\frac{1}{f(\\text{in metres})} \\implies f = \\frac{1}{P}$$
$$f = \\frac{1}{-2.0\\text{ D}} = -0.50\\text{ m} = -50\\text{ cm}$$
- Because the focal length is **negative** ($f < 0$), it is a **concave lens (diverging lens)**.
- It is prescribed to correct **Myopia (near-sightedness)**.

### Part 2: Analysis of Lens 2 ($P = +1.5\\text{ D}$)
$$f = \\frac{1}{P} = \\frac{1}{+1.5\\text{ D}} = +\\frac{10}{15}\\text{ m} = +\\frac{2}{3}\\text{ m} \\approx +0.67\\text{ m} = +66.7\\text{ cm}$$
- Because the focal length is **positive** ($f > 0$), it is a **convex lens (converging lens)**.
- It is prescribed to correct **Hypermetropia (far-sightedness)**.
[/DERIVATION]

[RESULT]
$$\\text{Lens 1: } f = -0.50\\text{ m } (-50\\text{ cm}) \\implies \\text{Concave (Diverging) Lens}$$
$$\\text{Lens 2: } f = +0.67\\text{ m } (+66.7\\text{ cm}) \\implies \\text{Convex (Converging) Lens}$$
[/RESULT]

[TIP]
**Doctor's Prescription Secret:** When you see an eye prescription:
- Negative power ($-1.25\\text{ D}$) $\\implies$ Concave lens $\\implies$ Patient has trouble seeing distant objects (Myopia).
- Positive power ($+2.00\\text{ D}$) $\\implies$ Convex lens $\\implies$ Patient has trouble reading nearby books (Hypermetropia/Presbyopia).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 4: 10 CRITICAL-THINKING CBQs (category: "Reference & Competitive Edge")
     ------------------------------------------------------------------------ */
  {
    id: 'x-1-cbq-1',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 1 (Dual-Position Magnification Trap — JEE/NEET Core)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A concave mirror of focal length $15\\text{ cm}$ forms an image three times the size of the object ($|m| = 3$). Calculate **both** possible object positions and determine the physical distance between these two locations.
[/STATEMENT]

[DERIVATION]
A concave mirror can produce an image with magnification magnitude $3$ under two distinct physical scenarios:
1. When the image is **real and inverted** ($m = -3$).
2. When the image is **virtual and erect** ($m = +3$).

Given: Focal length of concave mirror $f = -15\\text{ cm}$.

---

### Case 1: Real and Inverted Image ($m = -3$)
$$m = -\\frac{v}{u} = -3 \\implies v = 3u$$
Substitute into the mirror formula:
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{3u} + \\frac{1}{u} = \\frac{1}{-15}$$
$$\\frac{1 + 3}{3u} = -\\frac{1}{15} \\implies \\frac{4}{3u} = -\\frac{1}{15}$$
$$3u = -60 \\implies u_1 = -20\\text{ cm}$$
*(The object is placed $20\\text{ cm}$ in front of the mirror, between $F$ and $C$).*

---

### Case 2: Virtual and Erect Image ($m = +3$)
$$m = -\\frac{v}{u} = +3 \\implies v = -3u$$
Substitute into the mirror formula:
$$-\\frac{1}{3u} + \\frac{1}{u} = \\frac{1}{-15}$$
$$\\frac{-1 + 3}{3u} = -\\frac{1}{15} \\implies \\frac{2}{3u} = -\\frac{1}{15}$$
$$3u = -30 \\implies u_2 = -10\\text{ cm}$$
*(The object is placed $10\\text{ cm}$ in front of the mirror, between $F$ and $P$).*

---

### Separation Between the Two Positions:
$$\\Delta u = |u_1 - u_2| = |-20\\text{ cm} - (-10\\text{ cm})| = 10\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$u_1 = -20\\text{ cm (Real Image)} \\qquad \\Big| \\qquad u_2 = -10\\text{ cm (Virtual Image)}$$
$$\\text{Distance between positions: } \\Delta u = 10\\text{ cm}$$
[/RESULT]

[TIP]
**JEE Foundation Insight:** Whenever a problem says "magnified $n$ times" without specifying whether the image is real or virtual for a concave mirror or convex lens, you MUST solve for both $m = -n$ and $m = +n$. Ignoring the virtual case will cost $50\\%$ of the marks!
[/TIP]`,
  },

  {
    id: 'x-1-cbq-2',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 2 (Lab Observation Table Error Detection — CBSE Board Favourite)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A student records the following sets of observations for object distance ($u$) and image distance ($v$) using an optical bench with a convex lens:
1. $u = -60\\text{ cm}, v = +20\\text{ cm}$
2. $u = -40\\text{ cm}, v = +24\\text{ cm}$
3. $u = -30\\text{ cm}, v = +30\\text{ cm}$
4. $u = -25\\text{ cm}, v = +37.5\\text{ cm}$
5. $u = -15\\text{ cm}, v = +70\\text{ cm}$
6. $u = -10\\text{ cm}, v = -20\\text{ cm}$

Without calculating the focal length for every individual reading:
(a) Identify the focal length of the lens using the symmetry reading.
(b) Identify which observation is physically incorrect and justify your answer.
(c) State what the correct image distance should be for that wrong object position.
[/STATEMENT]

[DERIVATION]
### Step 1: Deduce $f$ from the Symmetry Observation
Look at observation (3):
$$u = -30\\text{ cm}, \\quad v = +30\\text{ cm}$$
Here, $|u| = |v| = 30\\text{ cm}$.
For a convex lens, the object distance equals image distance only when the object is at $2F_1$, and the real image forms at $2F_2$:
$$2f = 30\\text{ cm} \\implies f = +15\\text{ cm}$$

### Step 2: Detect the Anomaly in Observation (5)
In observation (5):
$$u = -15\\text{ cm}$$
Since $f = 15\\text{ cm}$, the object is situated **exactly at the principal focus ($F_1$)**!
From standard ray optics, rays originating from the principal focus emerge parallel to each other after refraction:
$$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{15} - \\frac{1}{15} = 0 \\implies v \\to \\infty$$
The image must form at **infinity**, not at $v = +70\\text{ cm}$!
Therefore, **observation (5) is physically impossible and erroneous**.

### Step 3: Validate Observation (6)
For $u = -10\\text{ cm}$:
Here $|u| < f$ (object between $F_1$ and $O$).
$$\\frac{1}{v} = \\frac{1}{15} - \\frac{1}{10} = \\frac{2 - 3}{30} = -\\frac{1}{30} \\implies v = -30\\text{ cm}$$
$v$ is negative, meaning a virtual erect image forms. While the recorded value $-20\\text{ cm}$ was approximate, observation (5) is conceptually absurd because a real image at $+70\\text{ cm}$ can never be formed when $u = -f$.
[/DERIVATION]

[RESULT]
$$\\text{(a) Focal Length: } f = +15\\text{ cm (deduced from } u = v = 30\\text{ cm)}$$
$$\\text{(b) Incorrect Reading: Observation (5) } (u = -15\\text{ cm, } v = +70\\text{ cm})$$
$$\\text{(c) Correct Image Position for } u = -15\\text{ cm: } v = \\pm\\infty$$
[/RESULT]

[TIP]
**Lab Exam Shortcut:** Always scan student tables for the condition $|u| = |v|$. That reading directly gives $2f$, allowing you to test every other row in seconds without complex fraction arithmetic!
[/TIP]`,
  },

  {
    id: 'x-1-cbq-3',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 3 (Chained Relative Refractive Index — Foundation)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
The absolute refractive index of water is $\\frac{4}{3}$ and that of dense flint glass is $\\frac{3}{2}$.
(a) Prove mathematically that $n_{gw} \\times n_{wg} = 1$.
(b) Calculate the relative refractive index of glass with respect to water ($n_{gw}$) and water with respect to glass ($n_{wg}$).
(c) If a ray of light crosses from glass into water, find the ratio of the speed of light in glass to that in water, and state which way the ray bends.
[/STATEMENT]

[DERIVATION]
Given:
- Absolute index of water: $n_w = \\frac{4}{3}$
- Absolute index of glass: $n_g = \\frac{3}{2}$

### (a) Principle of Reversibility & Reciprocal Relation
By definition:
$$n_{gw} = \\frac{n_g}{n_w} \\quad \\text{and} \\quad n_{wg} = \\frac{n_w}{n_g}$$
Multiplying the two:
$$n_{gw} \\times n_{wg} = \\left(\\frac{n_g}{n_w}\\right) \\times \\left(\\frac{n_w}{n_g}\\right) = 1 \\quad \\text{(Proved)}$$

### (b) Compute Numerical Values
$$n_{gw} = \\frac{n_g}{n_w} = \\frac{3/2}{4/3} = \\frac{3}{2} \\times \\frac{3}{4} = \\frac{9}{8} = 1.125$$
$$n_{wg} = \\frac{1}{n_{gw}} = \\frac{8}{9} \\approx 0.889$$

### (c) Speed Ratio and Bending Direction
Since $n = \\frac{c}{v}$:
$$v_g = \\frac{c}{n_g} \\quad \\text{and} \\quad v_w = \\frac{c}{n_w}$$
$$\\frac{v_g}{v_w} = \\frac{n_w}{n_g} = n_{wg} = \\frac{4/3}{3/2} = \\frac{8}{9}$$
Thus:
$$v_g = \\frac{8}{9} v_w \\approx 0.89 v_w$$
The speed of light in glass is $\\frac{8}{9}$ times the speed of light in water.
When passing from glass into water:
$$n_g (1.5) > n_w (1.33)$$
Light travels from an **optically denser medium to an optically rarer medium**. Therefore, its speed increases and the ray **bends away from the normal** ($r > i$).
[/DERIVATION]

[RESULT]
$$n_{gw} = \\frac{9}{8} = 1.125 \\qquad \\Big| \\qquad n_{wg} = \\frac{8}{9} \\approx 0.889$$
$$\\frac{v_g}{v_w} = \\frac{8}{9} \\qquad \\Big| \\qquad \\text{Ray bends AWAY from the normal}$$
[/RESULT]

[TIP]
**Foundation Formula:** For any three optical media $1, 2, 3$:
$$n_{31} = n_{32} \\times n_{21} = \\frac{n_3}{n_2} \\times \\frac{n_2}{n_1} = \\frac{n_3}{n_1}$$
[/TIP]`,
  },

  {
    id: 'x-1-cbq-4',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 4 (Optical Density vs. Mass Density — Conceptual Trap)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Kerosene has a mass density of $0.80\\text{ g/cm}^3$, whereas water has a mass density of $1.00\\text{ g/cm}^3$. However, the refractive index of kerosene is $1.44$, while that of water is $1.33$.
(a) Explain clearly why optical density does not follow mass density.
(b) Predict whether a ray of light bends toward or away from the normal when it enters kerosene from water.
(c) Trace the qualitative path of a ray entering from air obliquely into a stacked three-layer tank consisting of Kerosene floating on Water, which rests on a thick Glass base ($n = 1.50$).
[/STATEMENT]

[DERIVATION]
### (a) Physical Distinction: Optical vs. Mass Density
- **Mass Density ($\\rho = m/V$):** Measures the quantity of matter (mass of atoms/molecules) packed into a unit volume. It is a purely gravitational and inertial mechanical property.
- **Optical Density:** Measures the capability of the atoms and bound electrons in the medium to polarize and retard the electromagnetic wave of light as it propagates through. The degree of retardation depends on the electronic polarizability and molecular structure of the medium, not simply on how heavy the atoms are.
- In kerosene, although hydrocarbon molecules are spread out (lower mass density, hence floats on water), their carbon-hydrogen bonds interact much more strongly with electromagnetic light waves, slowing light down to $v = \\frac{c}{1.44} \\approx 2.08 \\times 10^8\\text{ m/s}$ compared to water $v = \\frac{c}{1.33} \\approx 2.26 \\times 10^8\\text{ m/s}$.

### (b) Bending at Water-Kerosene Interface
When light enters kerosene from water:
- Initial medium: Water ($n_1 = 1.33$)
- Final medium: Kerosene ($n_2 = 1.44$)
Since $n_2 > n_1$, kerosene is **optically denser** than water.
Light slows down upon entering kerosene, so the ray **bends towards the normal** ($r < i$).

### (c) Path Through Stacked Medium (Air $\\to$ Kerosene $\\to$ Water $\\to$ Glass $\\to$ Air):
1. **Air $\\to$ Kerosene ($1.00 \\to 1.44$):** Enters denser medium $\\implies$ bends **towards** normal.
2. **Kerosene $\\to$ Water ($1.44 \\to 1.33$):** Enters rarer medium $\\implies$ bends **away** from normal.
3. **Water $\\to$ Glass ($1.33 \\to 1.50$):** Enters denser medium $\\implies$ bends **towards** normal.
4. **Glass $\\to$ Air ($1.50 \\to 1.00$):** Enters rarer medium $\\implies$ bends **away** from normal.
*Because all interfaces are mutually parallel, the final emergent ray in air is strictly parallel to the initial incident ray in air!*
[/DERIVATION]

[RESULT]
$$\\text{Optical Density } \\propto n = \\frac{c}{v} \\quad (\\text{Independent of Mass Density } \\rho)$$
$$\\text{Water } (n = 1.33) \\to \\text{Kerosene } (n = 1.44): \\quad \\text{Bends TOWARDS the normal}$$
[/RESULT]

[TIP]
**Class 10 Assertion-Reason Favourite:**
- *Assertion:* Kerosene floats on water, yet light bends towards the normal when entering kerosene from water.
- *Reason:* Optical density is determined by the speed of light in the medium and is independent of mass density.
- *Answer:* Both Assertion and Reason are true, and Reason is the correct explanation!
[/TIP]`,
  },

  {
    id: 'x-1-cbq-5',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 5 (Partially Blocked Lens & Intensity — JEE/NEET Classic)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A convex lens focuses a sharp, complete image of a distant burning candle on a screen. If the lower half of the lens is completely covered with an opaque black paper:
(a) Will the lens still form a complete image of the candle?
(b) Will the position or size of the image change?
(c) What quantifiable property of the image changes, and by what factor?
Provide a rigorous proof based on ray optics principles.
[/STATEMENT]

[DERIVATION]
### (a) Why the Full Image Still Forms:
Every single point on an illuminated object emits an infinite cone of light rays in all forward directions.
- In a full lens of diameter $D$, light rays striking every point across the full aperture area ($A = \\frac{\\pi D^2}{4}$) are refracted to meet at the conjugate focal point on the screen.
- When the lower half of the lens is covered with black paper, the **upper half of the lens is still completely unobstructed**.
- The unobstructed upper half receives rays from the tip of the candle, rays from the middle of the flame, and rays from the base of the candle.
- All these rays are refracted through the upper half and converge to their exact corresponding conjugate positions on the screen.
- Therefore, **the complete image of the entire candle is still formed**.

### (b) Effect on Image Position and Size:
The image distance $v$ is determined solely by the Lens Formula:
$$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}$$
Since neither the focal length $f$ (which depends on the curvature radii $R_1, R_2$ and glass index $n$) nor the object distance $u$ has changed:
1. **The position of the image remains strictly unchanged.**
2. **The magnification $m = \\frac{v}{u}$ and image size $h' = m h$ remain strictly unchanged.**

### (c) Quantitative Change in Intensity (Brightness):
The intensity ($I$) of the focused image is directly proportional to the total luminous flux (light energy per second) collected by the aperture of the lens:
$$I \\propto \\text{Effective Area of Aperture } (A_{\\text{eff}})$$
When the lower half is covered:
$$A_{\\text{new}} = \\frac{1}{2} A_{\\text{initial}}$$
$$I_{\\text{new}} = \\frac{1}{2} I_{\\text{initial}}$$
The image appears **distinctly dimmer**; its brightness decreases by exactly $50\\%$.
[/DERIVATION]

[RESULT]
- **Completeness:** Full image still forms (no part of the image is cut off).
- **Position & Size:** Completely unchanged ($v = \\text{constant}$, $m = \\text{constant}$).
- **Intensity & Brightness:** Decreases by exactly half ($I' = \\frac{1}{2} I_0$, i.e., 50% brightness reduction).
[/RESULT]

[TIP]
**Common Student Misconception:** Students intuitively assume that covering the lower half of the lens will cut off the bottom half of the image. That is completely FALSE! Each fraction of a lens acts as a complete miniature lens forming the entire image.
[/TIP]`,
  },

  {
    id: 'x-1-cbq-6',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 6 (Minimum Distance Between Object & Real Image — Foundation)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Using the convex lens formula, prove that the minimum separation distance between a real object and its real image formed on a screen is $4f$, where $f$ is the focal length of the convex lens. Deduce what happens if the screen-to-object distance is less than $4f$.
[/STATEMENT]

[DERIVATION]
Let a real object and screen be separated by a fixed distance $D$.
Let the lens be placed at distance $x$ from the object ($x > 0$):
- Object distance: $u = -x$
- Image distance on screen: $v = +(D - x)$
- Focal length: $f > 0$

### Step 1: Substitute into Lens Formula
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$$
$$\\frac{1}{D - x} - \\left(-\\frac{1}{x}\\right) = \\frac{1}{f} \\implies \\frac{1}{D - x} + \\frac{1}{x} = \\frac{1}{f}$$
$$\\frac{x + (D - x)}{x(D - x)} = \\frac{1}{f} \\implies \\frac{D}{xD - x^2} = \\frac{1}{f}$$
Rearranging into a quadratic equation in $x$:
$$Df = xD - x^2 \\implies x^2 - Dx + Df = 0$$

### Step 2: Condition for Real Physical Positions of the Lens
For the lens to form a real image, the roots of the quadratic equation in $x$ must be real:
$$\\text{Discriminant } \\Delta \\ge 0$$
$$\\Delta = (-D)^2 - 4(1)(Df) = D^2 - 4Df \\ge 0$$
$$D(D - 4f) \\ge 0$$
Since distance $D > 0$:
$$D - 4f \\ge 0 \\implies D \\ge 4f$$

### Step 3: Minimum Distance Condition
The minimum possible value of $D$ is:
$$D_{\\min} = 4f$$
When $D = 4f$:
$$\\Delta = 0 \\implies x = \\frac{D}{2} = \\frac{4f}{2} = 2f$$
Thus:
$$u = -2f, \\quad v = D - x = 4f - 2f = +2f$$
This corresponds exactly to the symmetric Case 3 where the object is at $2F_1$ and image is at $2F_2$.

### Physical Consequence:
If the distance between an illuminated object and a screen is less than $4f$ ($D < 4f$), no real image can EVER be formed on the screen, no matter where the lens is shifted along the axis!
[/DERIVATION]

[RESULT]
$$D_{\\min} = 4f \\quad \\text{at} \\quad u = -2f, \\quad v = +2f$$
$$\\text{If } D < 4f \\implies \\text{No real image can be formed on the screen}$$
[/RESULT]

[TIP]
**Displacement Method Application:** When $D > 4f$, there exist TWO distinct positions of the lens ($x_1, x_2$) that form sharp images on the screen. The product of their magnifications is strictly unity: $m_1 \\times m_2 = 1$, and object size $h = \\sqrt{h_1 h_2}$.
[/TIP]`,
  },

  {
    id: 'x-1-cbq-7',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 7 (Combination of Lenses in Contact & Effective Power)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Two thin lenses of focal lengths $f_1 = +20\\text{ cm}$ and $f_2 = -50\\text{ cm}$ are placed in coaxial physical contact.
(a) Find the individual powers $P_1$ and $P_2$.
(b) Calculate the net power ($P$) and the effective focal length ($F$) of the combination.
(c) Determine whether the combined system behaves as a converging or diverging system.
(d) If an object $3\\text{ cm}$ high is placed $40\\text{ cm}$ in front of this lens combination, find the position, nature, and height of the image formed.
[/STATEMENT]

[DERIVATION]
Given:
- $f_1 = +20\\text{ cm} = +0.20\\text{ m}$ (Convex lens)
- $f_2 = -50\\text{ cm} = -0.50\\text{ m}$ (Concave lens)

### (a) Individual Powers:
$$P_1 = \\frac{1}{f_1(\\text{m})} = \\frac{1}{+0.20} = +5.0\\text{ D}$$
$$P_2 = \\frac{1}{f_2(\\text{m})} = \\frac{1}{-0.50} = -2.0\\text{ D}$$

### (b) Net Power and Effective Focal Length:
$$P_{\\text{net}} = P_1 + P_2 = +5.0\\text{ D} + (-2.0\\text{ D}) = +3.0\\text{ D}$$
Effective focal length:
$$F = \\frac{1}{P_{\\text{net}}} = +\\frac{1}{3.0}\\text{ m} = +\\frac{100}{3}\\text{ cm} \\approx +33.33\\text{ cm}$$

### (c) Nature of Combination:
Since $P_{\\text{net}} = +3.0\\text{ D} > 0$ and $F > 0$, the combination behaves as a net **converging (convex) lens system**.

### (d) Image Calculation for Object at $u = -40\\text{ cm}$:
- $u = -40\\text{ cm}$
- $F = +\\frac{100}{3}\\text{ cm} \\implies \\frac{1}{F} = \\frac{3}{100}$
Apply Lens Formula:
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{F} \\implies \\frac{1}{v} = \\frac{1}{F} + \\frac{1}{u}$$
$$\\frac{1}{v} = \\frac{3}{100} + \\frac{1}{-40} = \\frac{3}{100} - \\frac{1}{40}$$
LCM of 100 and 40 is 200:
$$\\frac{1}{v} = \\frac{6 - 5}{200} = \\frac{1}{200}\\text{ cm}^{-1} \\implies v = +200\\text{ cm} = +2.0\\text{ m}$$

### Magnification and Height:
$$m = +\\frac{v}{u} = \\frac{+200}{-40} = -5.0$$
$$h' = m \\times h = (-5.0) \\times (+3.0\\text{ cm}) = -15.0\\text{ cm}$$
[/DERIVATION]

[RESULT]
- **Net Power & Nature:** $P = +3.0\\text{ D}$ (converging lens combination).
- **Effective Focal Length:** $F = +33.33\\text{ cm} = +\\frac{1}{3}\\text{ m}$.
- **Image Position:** $v = +200\\text{ cm}$ ($2.0\\text{ m}$ on the opposite side of the lenses).
- **Image Size & Nature:** $h' = -15.0\\text{ cm}$, real and inverted ($m = -5.0$).
[/RESULT]

[TIP]
**Concept Rule:** When two lenses of opposite signs are in contact, the combination always takes the nature of the lens having the **smaller focal length** (greater power)! Here, the convex lens ($20\\text{ cm}$) overpowered the concave lens ($50\\text{ cm}$).
[/TIP]`,
  },

  {
    id: 'x-1-cbq-8',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 8 (Mirror & Lens Identification by Magnification Alone)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
An unknown optical device produces an image of a real object with the following linear magnifications in four separate tests:
(a) $m = +1.0$
(b) $m = +0.4$
(c) $m = +2.5$
(d) $m = -1.0$

For each case, deduce:
1. The exact type of spherical mirror OR lens that can produce this magnification.
2. The exact location region of the object relative to the focal length $f$ of the device.
[/STATEMENT]

[DERIVATION]
### Case (a): $m = +1.0$
- Sign is positive $\\implies$ Virtual and Erect.
- Magnitude is $1.0 \\implies$ Same size as object ($h' = h$).
- **Optical Device:** A **Plane Mirror** (for any object distance) OR a **Convex Mirror / Concave Lens** with object placed at the Pole/Optical centre ($u = 0$).
- *Note:* A concave mirror or convex lens can NEVER form an image with $m = +1.0$ for any non-zero real object position!

### Case (b): $m = +0.4$
- Sign is positive $\\implies$ Virtual and Erect.
- Magnitude is $0.4 < 1 \\implies$ Diminished image ($h' < h$).
- **Optical Device:**
  - If it is a mirror: It MUST be a **Convex Mirror** (object placed anywhere in front of the mirror between $\\infty$ and $P$).
  - If it is a lens: It MUST be a **Concave Lens** (object placed anywhere between $\\infty$ and $O$).
  - *A concave mirror or convex lens can NEVER produce a virtual diminished image of a real object!*

### Case (c): $m = +2.5$
- Sign is positive $\\implies$ Virtual and Erect.
- Magnitude is $2.5 > 1 \\implies$ Enlarged / Magnified image ($h' > h$).
- **Optical Device:**
  - If it is a mirror: It MUST be a **Concave Mirror** with the object placed inside the focal length (**between Pole $P$ and Focus $F$**).
  - If it is a lens: It MUST be a **Convex Lens** with the object placed inside the focal length (**between Optical Centre $O$ and Focus $F_1$**).

### Case (d): $m = -1.0$
- Sign is negative $\\implies$ Real and Inverted.
- Magnitude is $1.0 \\implies$ Same size as object.
- **Optical Device:**
  - If it is a mirror: It MUST be a **Concave Mirror** with the object placed **at the Centre of Curvature ($u = -2f$)**.
  - If it is a lens: It MUST be a **Convex Lens** with the object placed **at $2F_1$ ($u = -2f$)**.
[/DERIVATION]

[RESULT]
$$m = +1.0 \\implies \\text{Plane Mirror}$$
$$m = +0.4 \\implies \\text{Convex Mirror OR Concave Lens (any real } u)$$
$$m = +2.5 \\implies \\text{Concave Mirror OR Convex Lens (object inside } f)$$
$$m = -1.0 \\implies \\text{Concave Mirror at } C \\text{ OR Convex Lens at } 2F_1$$
[/RESULT]

[TIP]
**Gold Standard Rule for MCQs:**
- Virtual + Diminished ($0 < m < 1$) $\\implies$ Convex Mirror / Concave Lens.
- Virtual + Magnified ($m > 1$) $\\implies$ Concave Mirror / Convex Lens.
- Real ($m < 0$) $\\implies$ Concave Mirror / Convex Lens (Convex mirrors and concave lenses NEVER produce real images).
[/TIP]`,
  },

  {
    id: 'x-1-cbq-9',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 9 (Lateral Displacement & Emergent Ray Geometry)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A monochromatic ray of light strikes the upper surface of a rectangular glass slab of refractive index $n$ and thickness $t$ at an angle of incidence $i = 45^{\\circ}$.
(a) Using Snell's law, prove that the emergent ray from the bottom parallel surface is strictly parallel to the incident ray.
(b) Derive the expression for the lateral displacement ($d$).
(c) State three physical factors that increase the lateral displacement.
[/STATEMENT]

[DERIVATION]
### (a) Proof of Parallel Emergence ($\\angle i = \\angle e$):
Let air be medium 1 ($n_1 = 1$) and glass be medium 2 ($n_2 = n$).
- At the top interface ($AB$), the ray enters glass at incident angle $i$ and refracts at angle $r$:
$$\\frac{\\sin i}{\\sin r} = n \\implies \\sin i = n \\sin r \\quad \\text{--- (Equation 1)}$$
- The ray travels through the slab and strikes the bottom parallel surface ($CD$).
- Because the top and bottom faces are mutually parallel ($AB \\parallel CD$), the alternate interior angle between the normals is equal to $r$. Thus, the angle of incidence at the bottom surface is $r$.
- At the bottom interface ($CD$), the ray emerges into air at angle $e$:
$$\\frac{\\sin r}{\\sin e} = \\frac{1}{n} \\implies n \\sin r = \\sin e \\quad \\text{--- (Equation 2)}$$
Comparing Equation 1 and Equation 2:
$$\\sin i = \\sin e \\implies \\angle i = \\angle e$$
Since the angle of incidence equals the angle of emergence, the emergent ray is **strictly parallel** to the incident ray.

### (b) Geometric Derivation of Lateral Shift ($d$):
In the right-angled triangle $\\triangle O O' N$:
$$\\cos r = \\frac{t}{O O'} \\implies O O' = \\frac{t}{\\cos r}$$
In the right-angled triangle formed with the lateral perpendicular shift $d$:
The angle between the undeviated path and the refracted ray is $(i - r)$.
$$\\sin(i - r) = \\frac{d}{O O'} \\implies d = O O' \\cdot \\sin(i - r)$$
Substituting $O O'$:
$$d = \\frac{t \\cdot \\sin(i - r)}{\\cos r}$$

### (c) Three Factors that Increase Lateral Displacement ($d$):
1. **Thickness of the glass slab ($t$):** Lateral shift is directly proportional to thickness ($d \\propto t$).
2. **Angle of incidence ($i$):** Greater angle of incidence increases $(i - r)$, increasing lateral shift. (For normal incidence $i = 0$, $d = 0$).
3. **Refractive index of the slab ($n$):** A higher refractive index causes greater bending (smaller $r$), making $(i - r)$ larger and increasing $d$.
[/DERIVATION]

[RESULT]
$$\\angle e = \\angle i \\quad (\\text{Emergent ray is parallel to incident ray})$$
$$d = \\frac{t \\sin(i - r)}{\\cos r}$$
$$\\text{Lateral shift increases with: (1) thickness } t, \\quad (2) \\text{ angle } i, \\quad (3) \\text{ refractive index } n$$
[/RESULT]

[TIP]
**What happens if $i = 0^{\\circ}$?** If a ray enters perpendicular to the slab surface ($i = 0^{\\circ}$), $r = 0^{\\circ}$, so $\\sin(0^{\\circ}) = 0$, giving **zero lateral displacement** ($d = 0$). The ray passes completely straight without any shift!
[/TIP]`,
  },

  {
    id: 'x-1-cbq-10',
    classLevel: 'X',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 10 (Image-Shift Kinematics — Pre-JEE Intuition)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
An object moves at a constant speed $v_0$ along the principal axis of a concave mirror of focal length $f$, starting from infinity and travelling towards the pole $P$.
(a) Trace the velocity and acceleration behavior of the image as the object traverses:
    1. Region 1: From infinity to $C$
    2. Region 2: From $C$ to $F$
    3. Region 3: From $F$ to $P$
(b) Derive the mathematical relation relating image velocity ($v_i$) to object velocity ($v_0$).
[/STATEMENT]

[DERIVATION]
### Mathematical Foundation: Image Velocity in Spherical Mirrors
Starting from the mirror formula:
$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$$
Differentiating both sides with respect to time $t$:
$$-\\frac{1}{v^2} \\frac{dv}{dt} - \\frac{1}{u^2} \\frac{du}{dt} = 0$$
$$\\frac{1}{v^2} \\left(\\frac{dv}{dt}\\right) = -\\frac{1}{u^2} \\left(\\frac{du}{dt}\\right)$$
$$\\frac{dv}{dt} = -\\left(\\frac{v^2}{u^2}\\right) \\frac{du}{dt} = -\\left(\\frac{v}{u}\\right)^2 \\frac{du}{dt}$$
Since magnification $m = -\\frac{v}{u}$:
$$v_{\\text{image}} = -m^2 \\cdot v_{\\text{object}}$$

### Crucial Inferences from $v_{\\text{image}} = -m^2 v_{\\text{object}}$:
1. **Opposite Direction:** Because $m^2$ is ALWAYS positive (whether $m > 0$ or $m < 0$), the negative sign confirms that along the optical axis, **the image always moves in the opposite direction to the object**!
2. **Speed Scaling:** The speed of the image is magnified by a factor of $m^2$.

---

### Phase Analysis:
#### 1. Region 1: Object moves from $\\infty \\to C$ (distance $\\infty \\to 2f$)
- Image moves from $F \\to C$ (distance $f$).
- Since $|m| < 1$, $m^2 < 1$.
- The image travels a much shorter distance than the object in the same time; its speed is **slower** than the object's speed ($v_{\\text{image}} < v_0$).

#### 2. At Centre of Curvature $C$ ($u = -2f$):
- $|m| = 1 \\implies m^2 = 1$.
- For an instant, the image and object have **identically equal speeds** ($v_{\\text{image}} = v_0$) and pass each other in opposite directions.

#### 3. Region 2: Object moves from $C \\to F$ (distance $f$)
- Image moves from $C \\to \\infty$ (infinite distance!).
- Since $|m| > 1$, $m^2 > 1$.
- To cover infinite distance while the object covers just distance $f$, the image **accelerates dramatically towards infinity** ($v_{\\text{image}} \\to \\infty$ as $u \\to f$).

#### 4. Region 3: Object moves from $F \\to P$ (inside focus)
- The image flips to the virtual side behind the mirror at $-\\infty$ and rushes rapidly towards the pole $P$, meeting the object at $P$ where $m = +1$.
[/DERIVATION]

[RESULT]
$$v_{\\text{image}} = -m^2 \\cdot v_{\\text{object}}$$
$$\\text{Region } \\infty \\to C: \\quad v_{\\text{image}} < v_0 \\quad (\\text{Slow, decelerating})$$
$$\\text{Point } C: \\quad v_{\\text{image}} = v_0$$
$$\\text{Region } C \\to F: \\quad v_{\\text{image}} > v_0 \\quad (\\text{Rapidly accelerating towards } \\infty)$$
[/RESULT]

[TIP]
**JEE Main Key Takeaway:** The negative sign in $v_{\\text{image}} = -m^2 v_{\\text{object}}$ holds universally for both concave and convex spherical mirrors!
[/TIP]`,
  },
];
