/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CLASS X - CHAPTER 2: THE HUMAN EYE AND THE COLOURFUL WORLD
 * Rationalised CBSE / NCERT Curriculum (2026-27 Edition)
 * Strictly excludes deleted topic: "Colour of the Sun at sunrise and sunset"
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS10_CH2_DRIVE_LINK = 'https://drive.google.com/drive/folders/cbse-class10-ch2-human-eye-notes';

/* ==========================================================================
   1. PREBUILT DIAGRAM REGISTRY
   ========================================================================== */
export const CLASS10_CH2_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  X10_HUMAN_EYE_ANATOMY: {
    caption: 'Anatomy of the Human Eye: Cornea, Iris, Pupil, Crystalline Lens, Ciliary Muscles and Retina',
    svg: `<svg viewBox="0 0 540 220" class="w-full max-w-lg mx-auto rounded-xl bg-slate-950 p-3 shadow-md" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="lens-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0.1"/>
    </radialGradient>
  </defs>
  <!-- Eyeball outer shell -->
  <path d="M 170 40 C 230 35 340 50 340 110 C 340 170 230 185 170 180 C 145 165 145 55 170 40 Z" fill="#0f172a" stroke="#475569" stroke-width="2.5"/>
  <!-- Cornea bulge -->
  <path d="M 170 58 C 140 70 140 150 170 162" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <text x="65" y="112" fill="#38bdf8" font-size="11" font-weight="bold">Cornea (Primary Refraction)</text>
  <!-- Aqueous Humour zone -->
  <text x="145" y="85" fill="#94a3b8" font-size="9">Aqueous Humour</text>
  <!-- Iris and Pupil -->
  <line x1="175" y1="62" x2="175" y2="92" stroke="#e2e8f0" stroke-width="4"/>
  <line x1="175" y1="128" x2="175" y2="158" stroke="#e2e8f0" stroke-width="4"/>
  <text x="110" y="55" fill="#e2e8f0" font-size="10" font-weight="bold">Iris (Aperture Control)</text>
  <text x="135" y="112" fill="#fbbf24" font-size="10" font-weight="bold">Pupil</text>
  <!-- Crystalline Biconvex Lens -->
  <path d="M 188 66 C 178 85 178 135 188 154 C 198 135 198 85 188 66 Z" fill="url(#lens-grad)" stroke="#38bdf8" stroke-width="2.2"/>
  <text x="180" y="45" fill="#38bdf8" font-size="10" font-weight="bold">Crystalline Eye Lens</text>
  <!-- Ciliary Muscles (top and bottom) -->
  <circle cx="188" cy="62" r="6" fill="#f43f5e"/>
  <circle cx="188" cy="158" r="6" fill="#f43f5e"/>
  <text x="200" y="65" fill="#f43f5e" font-size="9" font-weight="bold">Ciliary Muscle</text>
  <text x="200" y="162" fill="#f43f5e" font-size="9" font-weight="bold">Ciliary Muscle</text>
  <!-- Retina Surface & Macula -->
  <path d="M 325 70 C 335 88 335 132 325 150" fill="none" stroke="#34d399" stroke-width="4"/>
  <text x="345" y="95" fill="#34d399" font-size="11" font-weight="bold">Retina (Photoreceptors)</text>
  <text x="345" y="112" fill="#94a3b8" font-size="9.5">Rods (Intensity) &amp; Cones (Colour)</text>
  <!-- Optic Nerve Exit (Blind Spot) -->
  <path d="M 330 135 L 375 148 L 370 162 L 325 150 Z" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
  <text x="382" y="158" fill="#cbd5e1" font-size="10" font-weight="bold">Optic Nerve</text>
  <circle cx="328" cy="142" r="3.5" fill="#e2e8f0"/>
  <text x="335" y="135" fill="#fbbf24" font-size="8.5">Blind Spot</text>
</svg>`,
  },
};

/* ==========================================================================
   2. MASTER PHYSICS ENTRIES (24 HIGH-YIELD ENTRIES FOR CLASS X CH 2)
   ========================================================================== */
export const CLASS10_CH2_ENTRIES: PhysicsEntry[] = [


  {
    id: 'x-2-not-1',
    classLevel: 'X',
    chapterNum: 2,
    category: 'derivations',
    title: 'Structure of the Human Eye & Power of Accommodation',
    sourceBadge: 'NCERT Rationalised • Core Theory',
    pyqTag: 'CBSE 3M/5M • Repeated 7× (2024, 2023, 2020)',
    content: `[STATEMENT]
**The Human Eye as an Optical Instrument & Power of Accommodation:**
The human eye is one of the most sensitive optical organs, functioning like a natural photographic camera where the cornea and crystalline lens form an inverted real image on the light-sensitive retina.
1. **Essential Anatomical Components and Their Functions:**
   - **Cornea:** A thin, transparent, spherical membrane forming the front bulge of the eye. Most of the refraction of light rays entering the eye occurs at the outer surface of the cornea (contributing $\\approx 70\\%$ to $80\\%$ of total refractive power).
   - **Aqueous Humour:** A clear, watery fluid between the cornea and lens maintaining intraocular pressure and nourishing the cornea and lens.
   - **Iris:** A dark muscular diaphragm located behind the cornea that regulates and controls the size of the pupil.
   - **Pupil:** The central black aperture of the iris that regulates the quantum of light entering the eye (dilates in dim light, constricts in bright light).
   - **Crystalline Lens:** A transparent, flexible, fibrous jelly-like biconvex lens that provides the fine focal adjustments required to focus objects at varying distances onto the retina.
   - **Ciliary Muscles:** Circular smooth muscles supporting the lens. By contracting or relaxing, they alter the curvature (radius of curvature) and therefore the focal length of the crystalline lens.
   - **Retina:** A delicate inner membrane containing millions of light-sensitive photoreceptor cells:
     - **Rods:** Sensitive to light intensity / dim light; responsible for twilight (scotopic) vision.
     - **Cones:** Sensitive to bright light and colours; responsible for photopic and colour vision.
   - **Optic Nerve:** Transmits electrical signals generated by retinal photoreceptors to the visual cortex of the brain.
   - **Blind Spot:** The junction of the optic nerve and retina devoid of photoreceptors; no image perception occurs here.
2. **Power of Accommodation:**
   The ability of the human eye lens to adjust its focal length via ciliary muscle contraction/relaxation to facilitate clear vision of objects at different distances.
   - **Relaxed Eye (Distant Vision, $u = \\infty$):** Ciliary muscles relax $\\implies$ eye lens becomes thin $\\implies$ radius of curvature increases $\\implies$ focal length reaches its maximum ($f \\approx 2.5\\text{ cm}$, matching eyeball diameter).
   - **Contracted Eye (Near Vision, $u = 25\\text{ cm}$):** Ciliary muscles contract $\\implies$ eye lens becomes thick/curved $\\implies$ radius of curvature decreases $\\implies$ focal length decreases to converge diverging rays on the retina.
   - **Near Point (Least Distance of Distinct Vision, $D$):** The minimum distance at which an object can be seen most distinctly without strain ($D = 25\\text{ cm}$ for a normal young adult).
   - **Far Point:** The farthest point up to which the eye can see objects clearly ($\\infty$ for a normal eye).
   - **Range of Clear Vision:** From $25\\text{ cm}$ to $\\infty$.
[/STATEMENT]

[DERIVATION]
[DIAGRAM:X10_HUMAN_EYE_ANATOMY]

### Mechanical & Optical States of Accommodation:
| Physiological State | Ciliary Muscle Status | Lens Shape | Focal Length ($f$) | Optical Power ($P$) | Target Object Distance |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fully Relaxed** | Relaxed (no tension) | Thin & flat | Maximum ($f_{\\text{max}} \\approx 2.5\\text{ cm}$) | Minimum ($P \\approx +40.0\\text{ D}$) | At infinity ($u = \\infty$) |
| **Maximum Accommodation** | Contracted (tensed) | Thick & curved | Minimum ($f_{\\text{min}} \\approx 2.27\\text{ cm}$) | Maximum ($P \\approx +44.0\\text{ D}$) | Near point ($u = 25\\text{ cm}$) |

### Why We Cannot Read Closer than $25\\text{ cm}$ Clearly:
The ciliary muscles have an anatomical limit of maximum contraction. If an object is brought closer than $25\\text{ cm}$, the ciliary muscles cannot contract further to increase the lens curvature. Consequently, diverging rays from objects placed at $u < 25\\text{ cm}$ cannot converge sufficiently, and the focal point falls behind the retina, resulting in visual blur and severe eyestrain.
[/DERIVATION]

[RESULT]
- **Normal Near Point ($D$):** $25\\text{ cm}$ (Least Distance of Distinct Vision)
- **Normal Far Point:** $\\infty$ (Infinity)
- **Normal Accommodation Power Amplitude:** $\\Delta P = P_{\\text{near}} - P_{\\text{far}} = +4.0\\text{ D}$
[/RESULT]

[TIP]
**Board Exam Trap:** Students often write that the eye moves forward or backward to focus like a glass camera lens. This is completely FALSE! The eye-lens-to-retina image distance $v$ remains completely CONSTANT ($v \\approx 2.5\\text{ cm}$). The eye focuses entirely by changing the FOCAL LENGTH $f$ of its crystalline lens through ciliary muscle action!
[/TIP]`,
  },

  {
    id: 'x-2-not-2',
    classLevel: 'X',
    chapterNum: 2,
    category: 'derivations',
    title: 'Defects of Vision & Their Optical Correction (Myopia, Hypermetropia, Presbyopia & Cataract)',
    sourceBadge: 'NCERT Rationalised • Optical Defects',
    pyqTag: 'CBSE 3M/5M • Repeated 9× (2024, 2023, 2022, 2020)',
    content: `[STATEMENT]
**Refractive Defects of Vision and Corrective Lens Prescriptions:**
A normal eye can comfortably focus all objects lying between $25\\text{ cm}$ and $\\infty$ onto the retina. Optical defects arise when refractive power or eyeball geometry prevents sharp focus on the retina.
1. **Myopia (Near-Sightedness):**
   - **Symptom:** A person can see nearby objects clearly, but distant objects appear blurred.
   - **Far Point:** Shifts from $\\infty$ to a finite distance $d < \\infty$.
   - **Anatomical Causes:** (a) Excessive curvature of the eye lens (lens too thick/converging), or (b) Elongation of the eyeball along the visual axis.
   - **Optical Mechanism:** Parallel rays from distant objects converge **in front of the retina**.
   - **Correction:** A **concave (diverging) lens** of appropriate focal length $f = -d$ ($P < 0$).
2. **Hypermetropia (Far-Sightedness):**
   - **Symptom:** A person can see distant objects clearly, but nearby objects (reading material) appear blurred.
   - **Near Point:** Shifts from the normal $25\\text{ cm}$ farther away to $d' > 25\\text{ cm}$.
   - **Anatomical Causes:** (a) Focal length of the eye lens is too long (lens too flat/thin), or (b) Eyeball has become too short.
   - **Optical Mechanism:** Diverging rays from an object placed at $25\\text{ cm}$ converge **behind the retina**.
   - **Correction:** A **convex (converging) lens** of appropriate focal length ($P > 0$).
3. **Presbyopia (Old-Age Hypermetropia):**
   - **Symptom:** Gradual loss of accommodation power with aging; near point recedes beyond $25\\text{ cm}$. In severe cases, both near and far vision become defective.
   - **Causes:** Gradual weakening of the ciliary muscles and diminishing flexibility (hardening) of the crystalline eye lens.
   - **Correction:** Convex lens for reading, or **bifocal lenses** (upper concave section for distant vision, lower convex section for reading).
4. **Cataract:**
   - **Symptom:** The crystalline lens of older adults becomes hazy, cloudy, or milky white, causing partial or complete loss of sight.
   - **Correction:** Cannot be corrected with spectacles. Restored only via surgical extraction of the opaque lens and insertion of an artificial **Intraocular Lens (IOL)**.
[/STATEMENT]

[DERIVATION]
### Defects of Vision & Optical Correction Ray Diagrams (Myopia & Hypermetropia)
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Defect: Myopic Eye (Near-Sightedness)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Defect State</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-myo-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="100" x2="395" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Eyeball Contour -->
<path d="M 225 50 C 275 45 355 60 355 100 C 355 140 275 155 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" stroke-width="2"/>
<!-- Cornea Bulge -->
<path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
<!-- Crystalline Eye Lens -->
<path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2"/>
<!-- Retina Surface (Back of Eye) -->
<path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#f43f5e" stroke-width="3"/>
<!-- Incident parallel rays from infinity -->
<line x1="25" y1="80" x2="135" y2="80" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-myo-def)"/>
<line x1="135" y1="80" x2="235" y2="80" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="25" y1="120" x2="135" y2="120" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-myo-def)"/>
<line x1="135" y1="120" x2="235" y2="120" stroke="#38bdf8" stroke-width="1.6"/>
<!-- Refracted rays converging in front of retina at (295, 100) -->
<line x1="235" y1="80" x2="270" y2="91.7" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-myo-def)"/>
<line x1="270" y1="91.7" x2="295" y2="100" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="235" y1="120" x2="270" y2="108.3" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-myo-def)"/>
<line x1="270" y1="108.3" x2="295" y2="100" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Diverging rays hitting retina blurred -->
<line x1="295" y1="100" x2="350" y2="116.7" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 2"/>
<line x1="295" y1="100" x2="350" y2="83.3" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 2"/>
<!-- Focus Point In Front of Retina -->
<circle cx="295" cy="100" r="3.5" fill="#ef4444"/>
<text x="268" y="118" fill="#ef4444" font-size="9" font-weight="bold">Focus F'</text>
<!-- Labels -->
<text x="200" y="45" fill="#38bdf8" font-size="10" font-weight="bold">Cornea</text>
<text x="230" y="32" fill="#38bdf8" font-size="10" font-weight="bold">Eye Lens</text>
<text x="325" y="45" fill="#f43f5e" font-size="10" font-weight="bold">Retina</text>
<text x="265" y="180" fill="#f87171" font-size="9.5" font-weight="bold">Image formed IN FRONT of retina</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Defect / State:</span> <span class="text-slate-100">Myopia (Near-sightedness)</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">In front of the retina (eyeball elongated / lens curvature too large)</span></div>
<div><span class="text-slate-400 font-semibold">Vision Effect:</span> <span class="text-slate-100">Far point shifts closer than $\\infty$; distant objects appear blurred</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Correction of Myopia (Concave Lens)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Concave Lens (P < 0)</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-myo-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="100" x2="395" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Eyeball Contour -->
<path d="M 225 50 C 275 45 355 60 355 100 C 355 140 275 155 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" stroke-width="2"/>
<path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
<path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2"/>
<path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#34d399" stroke-width="3"/>
<!-- Concave Lens Outline at x = 140 -->
<path d="M 134 50 L 146 50 C 142 75 142 125 146 150 L 134 150 C 138 125 138 75 134 50 Z" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.8"/>
<text x="110" y="38" fill="#38bdf8" font-size="9.5" font-weight="bold">Concave Lens</text>
<!-- Far Point O of Myopic Eye -->
<circle cx="55" cy="100" r="3.5" fill="#f59e0b"/>
<text x="35" y="118" fill="#f59e0b" font-size="9" font-weight="bold">Far Point O</text>
<!-- Incident parallel rays from infinity -->
<line x1="15" y1="80" x2="80" y2="80" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-myo-cor)"/>
<line x1="80" y1="80" x2="140" y2="80" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="15" y1="120" x2="80" y2="120" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-myo-cor)"/>
<line x1="80" y1="120" x2="140" y2="120" stroke="#38bdf8" stroke-width="1.6"/>
<!-- Diverging rays from Concave Lens to Eye Lens (solid) -->
<line x1="140" y1="80" x2="190" y2="68.24" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-myo-cor)"/>
<line x1="190" y1="68.24" x2="235" y2="57.65" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="140" y1="120" x2="190" y2="131.76" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-myo-cor)"/>
<line x1="190" y1="131.76" x2="235" y2="142.35" stroke="#fbbf24" stroke-width="1.6"/>
<!-- 100% Ruler-straight virtual backward extensions meeting at O (dashed) -->
<line x1="55" y1="100" x2="140" y2="80" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<line x1="55" y1="100" x2="140" y2="120" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Refracted rays inside eye focusing sharply onto retina at (350, 100) -->
<line x1="235" y1="57.65" x2="300" y2="81.59" stroke="#34d399" stroke-width="1.6" marker-end="url(#arr-eye-g-myo-cor)"/>
<line x1="300" y1="81.59" x2="350" y2="100" stroke="#34d399" stroke-width="1.6"/>
<line x1="235" y1="142.35" x2="300" y2="118.41" stroke="#34d399" stroke-width="1.6" marker-end="url(#arr-eye-g-myo-cor)"/>
<line x1="300" y1="118.41" x2="350" y2="100" stroke="#34d399" stroke-width="1.6"/>
<!-- Sharp Image on Retina -->
<circle cx="350" cy="100" r="3.5" fill="#34d399"/>
<text x="260" y="180" fill="#34d399" font-size="9.5" font-weight="bold">Sharp Image focused ON retina</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Corrective Lens:</span> <span class="text-slate-100">Concave (Diverging) Lens ($P < 0$)</span></div>
<div><span class="text-slate-400 font-semibold">Optical Action:</span> <span class="text-slate-100">Diverges parallel rays so they appear to come from defective Far Point $O$</span></div>
<div><span class="text-slate-400 font-semibold">Final Image:</span> <span class="text-slate-100">Sharp, real image focused exactly on the retina</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Defect: Hypermetropic Eye (Far-Sightedness)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Defect State</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-hyp-def" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="100" x2="405" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Eyeball Contour (shortened axial length) -->
<path d="M 225 50 C 275 48 350 62 350 100 C 350 138 275 152 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" stroke-width="2"/>
<path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
<path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2"/>
<path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#f43f5e" stroke-width="3"/>
<!-- Normal Near Point N (25 cm) -->
<circle cx="75" cy="100" r="3.5" fill="#f59e0b"/>
<text x="50" y="118" fill="#f59e0b" font-size="9" font-weight="bold">Near Point N (25 cm)</text>
<!-- Diverging rays from N to eye lens -->
<line x1="75" y1="100" x2="160" y2="86.72" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-hyp-def)"/>
<line x1="160" y1="86.72" x2="235" y2="75" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="75" y1="100" x2="160" y2="113.28" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-hyp-def)"/>
<line x1="160" y1="113.28" x2="235" y2="125" stroke="#38bdf8" stroke-width="1.6"/>
<!-- Refracted rays inside eye (solid up to retina) -->
<line x1="235" y1="75" x2="295" y2="84.68" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-hyp-def)"/>
<line x1="295" y1="84.68" x2="350" y2="93.55" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="235" y1="125" x2="295" y2="115.32" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-hyp-def)"/>
<line x1="295" y1="115.32" x2="350" y2="106.45" stroke="#fbbf24" stroke-width="1.6"/>
<!-- Virtual extension meeting behind retina at (390, 100) (dashed) -->
<line x1="350" y1="93.55" x2="390" y2="100" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="3 2"/>
<line x1="350" y1="106.45" x2="390" y2="100" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="3 2"/>
<!-- Focus Behind Retina -->
<circle cx="390" cy="100" r="3.5" fill="#ef4444"/>
<text x="365" y="118" fill="#ef4444" font-size="9" font-weight="bold">Focus F'</text>
<!-- Labels -->
<text x="260" y="180" fill="#f87171" font-size="9.5" font-weight="bold">Image formed BEHIND retina</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Defect / State:</span> <span class="text-slate-100">Hypermetropia (Far-sightedness)</span></div>
<div><span class="text-slate-400 font-semibold">Image Position:</span> <span class="text-slate-100">Behind the retina (eyeball too short / lens focal length too long)</span></div>
<div><span class="text-slate-400 font-semibold">Vision Effect:</span> <span class="text-slate-100">Near point shifts beyond $25\text{ cm}$; nearby reading text appears blurred</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Correction of Hypermetropia (Convex Lens)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Convex Lens (P > 0)</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-hyp-cor" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Principal Axis -->
<line x1="15" y1="100" x2="395" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<!-- Eyeball Contour -->
<path d="M 225 50 C 275 48 350 62 350 100 C 350 138 275 152 225 150 C 205 135 205 65 225 50 Z" fill="#0f172a" stroke="#475569" stroke-width="2"/>
<path d="M 225 65 C 205 75 205 125 225 135" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
<path d="M 235 68 C 228 85 228 115 235 132 C 242 115 242 85 235 68 Z" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2"/>
<path d="M 345 75 C 352 90 352 110 345 125" fill="none" stroke="#34d399" stroke-width="3"/>
<!-- Corrective Convex Lens at x = 145 -->
<path d="M 145 50 C 137 75 137 125 145 150 C 153 125 153 75 145 50 Z" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.8"/>
<text x="120" y="38" fill="#38bdf8" font-size="9.5" font-weight="bold">Convex Lens</text>
<!-- Defective Near Point N' -->
<circle cx="35" cy="100" r="3" fill="#f59e0b"/>
<text x="22" y="118" fill="#f59e0b" font-size="8.5" font-weight="bold">N' (Defective)</text>
<!-- Normal Near Point N -->
<circle cx="85" cy="100" r="3.5" fill="#38bdf8"/>
<text x="75" y="118" fill="#38bdf8" font-size="9" font-weight="bold">N (25 cm)</text>
<!-- Diverging rays from N to Convex Lens -->
<line x1="85" y1="100" x2="115" y2="86" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-hyp-cor)"/>
<line x1="115" y1="86" x2="145" y2="72" stroke="#38bdf8" stroke-width="1.6"/>
<line x1="85" y1="100" x2="115" y2="114" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arr-eye-b-hyp-cor)"/>
<line x1="115" y1="114" x2="145" y2="128" stroke="#38bdf8" stroke-width="1.6"/>
<!-- Converged rays from Convex Lens to Eye Lens (solid) -->
<line x1="145" y1="72" x2="195" y2="59.27" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-hyp-cor)"/>
<line x1="195" y1="59.27" x2="235" y2="49.09" stroke="#fbbf24" stroke-width="1.6"/>
<line x1="145" y1="128" x2="195" y2="140.73" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr-eye-y-hyp-cor)"/>
<line x1="195" y1="140.73" x2="235" y2="150.91" stroke="#fbbf24" stroke-width="1.6"/>
<!-- 100% Ruler-straight virtual backward extensions meeting at N' (dashed) -->
<line x1="35" y1="100" x2="145" y2="72" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<line x1="35" y1="100" x2="145" y2="128" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Rays inside eye focusing sharply onto retina at (350, 100) -->
<line x1="235" y1="49.09" x2="300" y2="77.87" stroke="#34d399" stroke-width="1.6" marker-end="url(#arr-eye-g-hyp-cor)"/>
<line x1="300" y1="77.87" x2="350" y2="100" stroke="#34d399" stroke-width="1.6"/>
<line x1="235" y1="150.91" x2="300" y2="122.13" stroke="#34d399" stroke-width="1.6" marker-end="url(#arr-eye-g-hyp-cor)"/>
<line x1="300" y1="122.13" x2="350" y2="100" stroke="#34d399" stroke-width="1.6"/>
<!-- Sharp Image on Retina -->
<circle cx="350" cy="100" r="3.5" fill="#34d399"/>
<text x="260" y="180" fill="#34d399" font-size="9.5" font-weight="bold">Sharp Image focused ON retina</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Corrective Lens:</span> <span class="text-slate-100">Convex (Converging) Lens ($P > 0$)</span></div>
<div><span class="text-slate-400 font-semibold">Optical Action:</span> <span class="text-slate-100">Converges rays from normal near point $N$ ($25\text{ cm}$) as if from $N'$</span></div>
<div><span class="text-slate-400 font-semibold">Final Image:</span> <span class="text-slate-100">Sharp, real image focused exactly on the retina</span></div>
</div>
</div>
</div>

### Rigorous Numerical Strategy for Lens Prescription:
1. **Myopia Lens Formula Derivation:**
   To see distant objects at $u = -\\infty$, the corrective concave lens must form a virtual image of the object at the person's defective far point $v = -d$:
   $$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{-d} - \\frac{1}{-\\infty} = -\\frac{1}{d} \\implies f = -d \\quad \\text{and} \\quad P = -\\frac{1}{d(\\text{m})}$$
2. **Hypermetropia Lens Formula Derivation:**
   To read a book placed at the normal near point $u = -25\\text{ cm} = -0.25\\text{ m}$, the corrective convex lens must form a virtual image at the person's defective near point $v = -d'$:
   $$\\frac{1}{f} = \\frac{1}{-d'} - \\frac{1}{-25\\text{ cm}} = \\frac{1}{25} - \\frac{1}{d'} > 0 \\implies P = \\frac{1}{0.25} - \\frac{1}{d'(\\text{m})} = +4.0 - \\frac{1}{d'(\\text{m})}$$
[/DERIVATION]

[RESULT]
- **Myopia Correction:** Concave Lens, $f = -d_{\\text{far}}$, $P = -\\frac{1}{d_{\\text{far}}(\\text{m})} < 0$
- **Hypermetropia Correction:** Convex Lens, $\\frac{1}{f} = \\frac{1}{-d'_{\\text{near}}} - \\frac{1}{-0.25\\text{ m}}$, $P > 0$
- **Presbyopia Correction:** Bifocal lens (Upper: Concave for distance; Lower: Convex for near vision)
[/RESULT]

[TIP]
**Board Exam Trap:** In numerical problems, both $u$ and $v$ MUST always be assigned negative values under the New Cartesian Sign Convention because both the object and the virtual image formed by the spectacle lens lie in front of the eye!
[/TIP]`,
  },

  {
    id: 'x-2-not-3',
    classLevel: 'X',
    chapterNum: 2,
    category: 'derivations',
    title: 'Refraction & Dispersion of White Light Through a Glass Prism',
    sourceBadge: 'NCERT Rationalised • Prism Optics',
    pyqTag: 'CBSE 3M/5M • Repeated 8× (2024, 2023, 2022, 2021)',
    content: `[STATEMENT]
**Refraction, Dispersion, and Recombination of Light Through a Triangular Prism:**
A triangular glass prism is a transparent optical medium bounded by two triangular bases and three rectangular lateral refracting surfaces inclined at an angle called the **Angle of the Prism ($A$)**.
1. **Refraction Through a Prism vs. Rectangular Glass Slab:**
   - In a rectangular glass slab, the opposite refracting surfaces are parallel; hence, the emergent ray is parallel to the incident ray (zero net angular deviation, only lateral displacement).
   - In a triangular prism, the refracting surfaces are inclined at an angle $A$; hence, the ray bends toward the thicker base at both surfaces, producing a substantial net **Angle of Deviation ($D$)**.
2. **Dispersion of White Light:**
   The phenomenon of splitting of white light into its seven constituent spectral colours upon passing through a refracting medium.
   - The band of coloured components is called a **spectrum**: Violet, Indigo, Blue, Green, Yellow, Orange, Red (**VIBGYOR**).
   - **Physical Cause of Dispersion:** White light is polychromatic. The speed of light in vacuum is constant ($c = 3 \\times 10^8\\text{ m/s}$) for all wavelengths, but in a material medium like glass:
     $$v = \\frac{c}{n}$$
     By Cauchy's relation, the refractive index of glass varies inversely with wavelength:
     $$\\lambda_V < \\lambda_R \\implies n_V > n_R \\implies v_V < v_R$$
     Since Violet has the shortest wavelength, it travels slowest, experiences the highest refractive index, and bends through the **maximum angle of deviation ($D_V$)**. Red has the longest wavelength, travels fastest, and bends through the **minimum angle of deviation ($D_R$)**.
3. **Newton's Inverted Prism Recombination Experiment:**
   Sir Isaac Newton demonstrated that white light is not coloured by the prism, but is inherently composed of seven colours. By placing an identical second prism in an **inverted position** with respect to the first, the second prism recombined the dispersed spectral fan back into a single beam of white light emerging parallel to the incident beam.
4. **Natural Rainbow Formation:**
   A natural spectrum caused by atmospheric dispersion of sunlight by tiny spherical raindrops:
   - **Step 1:** Sunlight enters raindrop $\\to$ **Refraction with Dispersion** at front surface (splitting into VIBGYOR).
   - **Step 2:** **Internal Reflection** at the back surface of the water drop.
   - **Step 3:** **Refraction & Emergence** out of the front surface into the observer's eye.
   - Red light emerges at an angle of $42^{circ}$ and violet at $40^{circ}$ relative to incoming solar rays.
[/STATEMENT]

[DERIVATION]
### Prism Optics: Refraction, Dispersion (VIBGYOR) & Recombination
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Refraction & Dispersion of Light Through a Glass Prism</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Prism Geometry</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-prism-ref" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Glass Prism ABC -->
<polygon points="200,30 120,165 280,165" fill="#1e293b" fill-opacity="0.8" stroke="#38bdf8" stroke-width="2.2"/>
<text x="195" y="24" fill="#38bdf8" font-size="11" font-weight="bold">A</text>
<text x="108" y="175" fill="#94a3b8" font-size="11" font-weight="bold">B</text>
<text x="284" y="175" fill="#94a3b8" font-size="11" font-weight="bold">C</text>
<text x="190" y="52" fill="#fbbf24" font-size="10" font-weight="bold">∠A</text>
<!-- Normal 1 at E: from (115, 82) to (195, 130) -->
<line x1="115" y1="82" x2="195" y2="130" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 3"/>
<text x="105" y="80" fill="#94a3b8" font-size="9.5">N₁</text>
<!-- Normal 2 at F: from (285, 82) to (205, 130) -->
<line x1="285" y1="82" x2="205" y2="130" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 3"/>
<text x="288" y="80" fill="#94a3b8" font-size="9.5">N₂</text>
<!-- Incident Ray PE -->
<line x1="55" y1="143" x2="115" y2="120.8" stroke="#06b6d4" stroke-width="2" marker-end="url(#arr-eye-b-prism-ref)"/>
<line x1="115" y1="120.8" x2="155" y2="106" stroke="#06b6d4" stroke-width="2"/>
<text x="45" y="155" fill="#06b6d4" font-size="10" font-weight="bold">P (Incident Ray)</text>
<text x="148" y="100" fill="#f8fafc" font-size="10" font-weight="bold">E</text>
<!-- Refracted Ray EF (inside prism, parallel to base) -->
<line x1="155" y1="106" x2="210" y2="106" stroke="#fbbf24" stroke-width="2" marker-end="url(#arr-eye-y-prism-ref)"/>
<line x1="210" y1="106" x2="245" y2="106" stroke="#fbbf24" stroke-width="2"/>
<text x="248" y="100" fill="#f8fafc" font-size="10" font-weight="bold">F</text>
<!-- Emergent Ray FS -->
<line x1="245" y1="106" x2="305" y2="128.2" stroke="#06b6d4" stroke-width="2" marker-end="url(#arr-eye-b-prism-ref)"/>
<line x1="305" y1="128.2" x2="345" y2="143" stroke="#06b6d4" stroke-width="2"/>
<text x="325" y="158" fill="#06b6d4" font-size="10" font-weight="bold">S (Emergent Ray)</text>
<!-- 100% Ruler-straight Collinear Virtual Extensions to G (dashed) -->
<line x1="155" y1="106" x2="245" y2="72.7" stroke="#f43f5e" stroke-width="1.4" stroke-dasharray="3 3"/>
<line x1="245" y1="106" x2="200" y2="89.35" stroke="#f43f5e" stroke-width="1.4" stroke-dasharray="3 3"/>
<!-- Angle of Deviation D at G -->
<circle cx="200" cy="89.35" r="3" fill="#f43f5e"/>
<text x="206" y="85.35" fill="#f43f5e" font-size="10" font-weight="bold">∠D (Deviation)</text>
<!-- Angle labels -->
<text x="135" y="96" fill="#38bdf8" font-size="9" font-weight="bold">∠i</text>
<text x="168" y="120" fill="#fbbf24" font-size="9" font-weight="bold">∠r</text>
<text x="262" y="96" fill="#38bdf8" font-size="9" font-weight="bold">∠e</text>
<text x="120" y="190" fill="#e2e8f0" font-size="9.5" class="font-mono font-medium">∠A + ∠D = ∠i + ∠e (Governing Formula)</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Optical Device:</span> <span class="text-slate-100">Equilateral Glass Prism $ABC$ (Angle of Prism $\angle A$)</span></div>
<div><span class="text-slate-400 font-semibold">Governing Law:</span> <span class="text-slate-100">$\angle A + \angle D = \angle i + \angle e$ and $r_1 + r_2 = A$</span></div>
<div><span class="text-slate-400 font-semibold">Deviation Rule:</span> <span class="text-slate-100">Deviates light toward the base; $D_m = 2i - A$ at minimum deviation</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Dispersion (VIBGYOR) & Newton's Recombination</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Newton Experiment</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-disp-rec" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Prism 1 (Upright) -->
<polygon points="105,35 55,165 155,165" fill="#1e293b" fill-opacity="0.8" stroke="#38bdf8" stroke-width="2"/>
<text x="85" y="180" fill="#38bdf8" font-size="9.5" font-weight="bold">Prism 1 (Upright)</text>
<!-- Prism 2 (Inverted Recombination Prism) -->
<polygon points="265,165 215,35 315,35" fill="#1e293b" fill-opacity="0.8" stroke="#a855f7" stroke-width="2"/>
<text x="235" y="25" fill="#a855f7" font-size="9.5" font-weight="bold">Prism 2 (Inverted)</text>
<!-- Incident Narrow White Light Beam -->
<line x1="15" y1="100" x2="55" y2="100" stroke="#f8fafc" stroke-width="3" marker-end="url(#arr-eye-b-disp-rec)"/>
<line x1="55" y1="100" x2="80" y2="100" stroke="#f8fafc" stroke-width="3"/>
<text x="12" y="90" fill="#f8fafc" font-size="9.5" font-weight="bold">White Beam</text>
<!-- Dispersed rays inside Prism 1 fanning out -->
<line x1="80" y1="100" x2="130" y2="92" stroke="#ef4444" stroke-width="1.8"/>
<line x1="80" y1="100" x2="130" y2="108" stroke="#8b5cf6" stroke-width="1.8"/>
<!-- Spectrum between Prism 1 and Prism 2 -->
<!-- Red Ray (Top, least deviated) -->
<line x1="130" y1="92" x2="185" y2="82" stroke="#ef4444" stroke-width="1.8" marker-end="url(#arr-eye-r-disp-rec)"/>
<line x1="185" y1="82" x2="240" y2="72" stroke="#ef4444" stroke-width="1.8"/>
<text x="175" y="75" fill="#ef4444" font-size="9" font-weight="bold">R (Red)</text>
<!-- Yellow/Green Intermediate Ray -->
<line x1="130" y1="100" x2="240" y2="95" stroke="#22c55e" stroke-width="1.4"/>
<!-- Violet Ray (Bottom, most deviated) -->
<line x1="130" y1="108" x2="185" y2="114" stroke="#8b5cf6" stroke-width="1.8" marker-end="url(#arr-eye-b-disp-rec)"/>
<line x1="185" y1="114" x2="240" y2="118" stroke="#8b5cf6" stroke-width="1.8"/>
<text x="175" y="128" fill="#a855f7" font-size="9" font-weight="bold">V (Violet)</text>
<!-- Rays inside Prism 2 converging to exit point (290, 100) -->
<line x1="240" y1="72" x2="290" y2="100" stroke="#ef4444" stroke-width="1.8"/>
<line x1="240" y1="95" x2="290" y2="100" stroke="#22c55e" stroke-width="1.4"/>
<line x1="240" y1="118" x2="290" y2="100" stroke="#8b5cf6" stroke-width="1.8"/>
<!-- Recombined Emergent White Light Beam (parallel to incident) -->
<line x1="290" y1="100" x2="355" y2="100" stroke="#f8fafc" stroke-width="3" marker-end="url(#arr-eye-b-disp-rec)"/>
<line x1="355" y1="100" x2="405" y2="100" stroke="#f8fafc" stroke-width="3"/>
<text x="310" y="90" fill="#f8fafc" font-size="9.5" font-weight="bold">Recombined White Light</text>
<!-- Key Rule Label -->
<text x="140" y="192" fill="#fbbf24" font-size="9" class="font-mono">Newton's Recombination: 7 Colors Recombine to White Light</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Phenomenon:</span> <span class="text-slate-100">Dispersion of white light into 7 colours + Inverted prism recombination</span></div>
<div><span class="text-slate-400 font-semibold">Angular Spread:</span> <span class="text-slate-100">Red deviates least ($D_R$ min, $\lambda_R$ max), Violet deviates most ($D_V$ max)</span></div>
<div><span class="text-slate-400 font-semibold">Recombination:</span> <span class="text-slate-100">Inverted identical prism cancels dispersion $\implies$ emergent white beam</span></div>
</div>
</div>
</div>

### Mathematical Governing Equation of a Prism:
In any triangular prism of angle $A$, if a ray enters at angle of incidence $i$, refracts at internal angles $r_1$ and $r_2$, and emerges at angle of emergence $e$:
$$r_1 + r_2 = A$$
$$\\angle A + \\angle D = \\angle i + \\angle e$$
At minimum deviation ($D = D_m$), the ray passes symmetrically parallel to the base:
$$i = e \\quad \\text{and} \\quad r_1 = r_2 = r = \\frac{A}{2} \\implies D_m = 2i - A$$
[/DERIVATION]

[RESULT]
- **Prism Relation:** $\\angle A + \\angle D = \\angle i + \\angle e$
- **Wavelength Order:** $\\lambda_V < \\lambda_I < \\lambda_B < \\lambda_G < \\lambda_Y < \\lambda_O < \\lambda_R$
- **Deviation Order:** $D_{\\text{Violet}} > D_{\\text{Indigo}} > D_{\\text{Blue}} > D_{\\text{Green}} > D_{\\text{Yellow}} > D_{\\text{Orange}} > D_{\\text{Red}}$
- **Rainbow Essential Conditions:** Sun must be shining behind the observer, with rain droplets in front.
[/RESULT]

[TIP]
**Board Exam Trap:** In rainbow formation, Step 2 at the back surface of the drop is often incorrectly written as Total Internal Reflection (TIR). While NCERT commonly calls it "internal reflection", in actual drop optics it is standard internal Fresnel reflection (not pure total internal reflection), followed by refraction as light exits the drop!
[/TIP]`,
  },

  {
    id: 'x-2-not-4',
    classLevel: 'X',
    chapterNum: 2,
    category: 'derivations',
    title: 'Atmospheric Refraction Phenomena',
    sourceBadge: 'NCERT Rationalised • Atmospheric Optics',
    pyqTag: 'CBSE 3M • Repeated 6× (2024, 2023, 2022, 2019)',
    content: `[STATEMENT]
**Atmospheric Refraction & Its Observable Celestial Consequences:**
The Earth's atmosphere is not uniform. The density, temperature, and optical refractive index of air vary continuously with altitude. Cold air is denser than warm air and has a slightly greater refractive index. As a light ray from a celestial source travels toward the Earth's surface, it enters layers of progressively increasing optical density and refractive index.
1. **Apparent Star Position:**
   - Starlight entering the Earth's atmosphere bends continuously towards the normal as it moves downwards through progressively denser air layers.
   - The human eye perceives light along the straight line tangent to the ray entering the eye.
   - Consequently, the **apparent position of a star is slightly higher** than its actual physical position.
2. **Twinkling of Stars:**
   - Stars are located millions of light-years away and act as **point sources of light**.
   - The physical condition of the atmosphere (temperature, wind currents, air density) fluctuates continuously from moment to moment.
   - The apparent position of the star and the quantity of starlight entering the pupil fluctuate rapidly, causing the star to sometimes appear brighter and sometimes fainter — this perceived fluctuation is called **twinkling**.
3. **Why Planets Do NOT Twinkle:**
   - Planets are much closer to Earth than stars and subtend a measurable angular size, acting as **extended sources** (an aggregate of a large number of point-sized light sources).
   - The random variations in intensity from individual point sources average out to zero overall fluctuation across the planet's visible disc, resulting in a steady, non-twinkling glow.
4. **Advanced Sunrise and Delayed Sunset:**
   - The Sun is visible to an observer about $2\\text{ minutes}$ before the actual sunrise (when the Sun reaches the horizon) and remains visible for about $2\\text{ minutes}$ after actual sunset.
   - When the Sun is slightly below the horizon ($\\approx 0.5^{\\circ}$ below), light rays entering the Earth's atmosphere bend downwards over the horizon curve into the observer's eye.
   - This adds $2\\text{ min} + 2\\text{ min} = 4\\text{ minutes}$ of extra daylight to every solar day!
[/STATEMENT]

[DERIVATION]
### Atmospheric Refraction: Apparent Star Position & Advanced Sunrise / Delayed Sunset
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Atmospheric Refraction: Apparent Star Position</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Atmospheric Shift</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-app-star" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Earth Contour at bottom -->
<path d="M 0 185 Q 210 170 420 185 L 420 200 L 0 200 Z" fill="#0f172a" stroke="#334155" stroke-width="2"/>
<text x="180" y="195" fill="#64748b" font-size="9.5" font-weight="bold">Earth's Surface</text>
<!-- Observer on Earth at (100, 165) -->
<circle cx="100" cy="165" r="4" fill="#38bdf8"/>
<text x="60" y="168" fill="#38bdf8" font-size="9.5" font-weight="bold">Observer</text>
<!-- Concentric atmospheric layers (gradient of n) -->
<path d="M 0 145 Q 210 130 420 145" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M 0 105 Q 210 90 420 105" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M 0 65 Q 210 50 420 65" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="290" y="60" fill="#64748b" font-size="8.5">Vacuum (Space)</text>
<text x="290" y="98" fill="#64748b" font-size="8.5">Rarer Air (Lower n)</text>
<text x="290" y="138" fill="#64748b" font-size="8.5">Denser Air (Higher n)</text>
<!-- Actual Star at (360, 45) -->
<polygon points="360,37 362,43 368,45 362,47 360,53 358,47 352,45 358,43" fill="#fbbf24"/>
<text x="295" y="40" fill="#fbbf24" font-size="9.5" font-weight="bold">Actual Star</text>
<!-- Light path from actual star gently curving downwards to observer (100, 165) -->
<path d="M 352 45 Q 240 85 100 165" fill="none" stroke="#fbbf24" stroke-width="2" marker-mid="url(#arr-eye-y-app-star)"/>
<!-- Ruler-straight tangent dashed line to Apparent Star Position -->
<!-- Tangent at (100, 165): slope dx = 250, dy = -145 -> extends to (365, 12) -->
<line x1="100" y1="165" x2="365" y2="12" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>
<!-- Apparent Star at (365, 12) -->
<polygon points="365,4 367,10 373,12 367,14 365,20 363,14 357,12 363,10" fill="#38bdf8"/>
<text x="280" y="15" fill="#38bdf8" font-size="9.5" font-weight="bold">Apparent Star (Higher)</text>
<!-- Apparent Elevation shift arrow -->
<line x1="362" y1="36" x2="364" y2="22" stroke="#f43f5e" stroke-width="1.5" marker-end="url(#arr-eye-r-app-star)"/>
<text x="375" y="32" fill="#f43f5e" font-size="8.5">Apparent Shift</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Physical Cause:</span> <span class="text-slate-100">Optical density and refractive index increase continuously towards Earth</span></div>
<div><span class="text-slate-400 font-semibold">Ray Trajectory:</span> <span class="text-slate-100">Starlight bends continuously towards the normal in a gentle downward curve</span></div>
<div><span class="text-slate-400 font-semibold">Visual Result:</span> <span class="text-slate-100">Apparent star position is elevated slightly above the true physical position</span></div>
</div>
</div>
<div class="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between mb-2">
<span class="text-xs font-bold text-amber-400">Advanced Sunrise (~2 min) & Delayed Sunset (~2 min)</span>
<span class="text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Horizon Refraction</span>
</div>
<svg viewBox="0 0 420 200" class="w-full h-auto rounded bg-slate-950" xmlns="http://www.w3.org/2000/svg">
<defs>
<marker id="arr-eye-b-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/></marker>
<marker id="arr-eye-y-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fbbf24"/></marker>
<marker id="arr-eye-g-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#34d399"/></marker>
<marker id="arr-eye-r-sun-adv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444"/></marker>
</defs>
<!-- Earth Contour on Left -->
<path d="M 0 120 C 70 120 140 150 160 200 L 0 200 Z" fill="#0f172a" stroke="#334155" stroke-width="2"/>
<!-- Atmosphere Layer -->
<path d="M 0 95 C 95 95 170 135 195 200" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="20" y="170" fill="#64748b" font-size="10" font-weight="bold">Earth</text>
<text x="75" y="90" fill="#38bdf8" font-size="8.5">Atmosphere</text>
<!-- Observer at (110, 128) -->
<circle cx="110" cy="128" r="3.5" fill="#38bdf8"/>
<text x="70" y="125" fill="#38bdf8" font-size="9" font-weight="bold">Observer</text>
<!-- Observer's Horizon (Horizontal line) -->
<line x1="110" y1="128" x2="405" y2="128" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
<text x="325" y="122" fill="#64748b" font-size="9" font-weight="bold">Horizon Line</text>
<!-- Actual Sun (Below Horizon) at (365, 165) -->
<circle cx="365" cy="165" r="16" fill="#ea580c" stroke="#f97316" stroke-width="2"/>
<text x="315" y="195" fill="#ea580c" font-size="9.5" font-weight="bold">Actual Sun (Below Horizon)</text>
<!-- Curved ray from actual sun curving around horizon to observer -->
<path d="M 350 165 Q 230 155 110 128" fill="none" stroke="#f97316" stroke-width="2" marker-mid="url(#arr-eye-r-sun-adv)"/>
<!-- Ruler-straight tangent dashed line to Apparent Sun -->
<line x1="110" y1="128" x2="365" y2="92" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3"/>
<!-- Apparent Sun (Above Horizon) at (365, 92) -->
<circle cx="365" cy="92" r="16" fill="#facc15" stroke="#fde047" stroke-width="2" fill-opacity="0.85"/>
<text x="305" y="65" fill="#facc15" font-size="9.5" font-weight="bold">Apparent Sun (Visible)</text>
<!-- Time Gain Badge -->
<text x="140" y="15" fill="#34d399" font-size="9.5" font-weight="bold">Advanced Sunrise (~2 min) + Delayed Sunset (~2 min) = +4 min/day</text>
</svg>
<div class="mt-2 pt-2 border-t border-slate-800 text-[11px] space-y-1">
<div><span class="text-slate-400 font-semibold">Physical Cause:</span> <span class="text-slate-100">Atmospheric refraction bends rays over the curvature of Earth's horizon</span></div>
<div><span class="text-slate-400 font-semibold">Apparent Sun:</span> <span class="text-slate-100">Sun is visible when its true position is still $\sim 0.5^{\circ}$ below horizon</span></div>
<div><span class="text-slate-400 font-semibold">Daylight Gain:</span> <span class="text-slate-100">$\sim 2\text{ min}$ at sunrise $+ \sim 2\text{ min}$ at sunset $\implies +4\text{ min}$ longer solar day</span></div>
</div>
</div>
</div>

### Physical Summary: Celestial Phenomena Caused by Atmospheric Refraction:
| Celestial Phenomenon | Underlying Mechanism | Observed Physical Shift |
| :--- | :--- | :--- |
| **Apparent Star Elevation** | Continuous downward refraction toward normal | Apparent star position is higher than actual |
| **Twinkling of Stars** | Point-source light path wandering through turbulent air | Rapid fluctuation of brightness and position |
| **Non-Twinkling of Planets** | Extended multi-point source | Fluctuations from different points cancel/average out |
| **Early Sunrise / Late Sunset** | Rays bend over Earth's curved horizon | Sun visible when $\\sim 0.5^{\\circ}$ below horizon ($+4\\text{ min/day}$) |
| **Flattening of Solar Disc** | Differential refraction of upper vs. lower sun limbs | Sun appears oval/elliptical at sunrise & sunset |
[/DERIVATION]

[RESULT]
- **Atmospheric Refraction Cause:** Optical density gradient ($n_{\\text{ground}} > n_{\\text{space}}$)
- **Time Gain Per Day:** $2\\text{ min}$ (sunrise) $+ 2\\text{ min}$ (sunset) $= 4\\text{ minutes}$
- **Angular Horizon Shift:** $\\approx 0.5^{\\circ}$ (angular diameter of the Sun)
[/RESULT]

[TIP]
**Concept Rule:** Atmospheric refraction always bends celestial rays DOWNWARD toward the Earth's centre. Therefore, all celestial objects (Sun, Moon, stars) always appear HIGHER above the horizon than their true astronomical position!
[/TIP]`,
  },

  {
    id: 'x-2-not-5',
    classLevel: 'X',
    chapterNum: 2,
    category: 'derivations',
    title: 'Scattering of Light & Tyndall Effect',
    sourceBadge: 'NCERT Rationalised • Wave Optics & Colloids',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2023, 2020)',
    content: `[STATEMENT]
**Scattering of Light, Tyndall Effect, and Rayleigh's Law:**
When light encounters matter, atoms and molecules absorb the incident radiation and immediately re-radiate light in all directions without changing its wavelength. This phenomenon is called **scattering of light**.
1. **Tyndall Effect:**
   - The phenomenon of scattering of light by colloidal particles dispersed in a medium, making the path of the light beam illuminated and clearly visible.
   - Observed when:
     - Sunlight passes through a smoke-filled room or cinema hall projector beam.
     - Sunlight penetrates a dense forest canopy where tiny mist droplets scatter light.
2. **Dependence of Scattered Light on Particle Size:**
   - **Very Fine Particles (molecular size $< 1\\text{ nm}$, e.g., $N_2$ and $O_2$ molecules):** Obey **Rayleigh Scattering Law**, scattering shorter wavelengths (blue/violet) far more effectively than longer wavelengths (red).
   - **Large Particles (dust particles, water droplets in clouds):** Particle size is much larger than the wavelength of visible light ($a \\gg \\lambda$). All visible wavelengths are scattered almost equally; hence, the scattered light appears **white**.
3. **Why the Sky is Blue:**
   - Earth's upper atmosphere contains gas molecules ($N_2, O_2$) of size smaller than the wavelength of visible light.
   - By Rayleigh's law:
     $$I_{\\text{scattered}} \\propto \\frac{1}{\\lambda^4}$$
   - Blue light has a wavelength ($\\lambda \\approx 450\\text{ nm}$) approximately $1.5\\times$ shorter than red light ($\\lambda \\approx 675\\text{ nm}$). Consequently, blue light is scattered roughly $(1.5)^4 \\approx 5.1\\times$ more intensely than red light.
   - When sunlight passes through the atmosphere, the scattered blue light enters our eyes from all directions in the sky.
4. **Why Astronauts in Space See a Black Sky:**
   - In outer space or on the Moon, there is **no atmosphere** and no particulate matter to scatter sunlight.
   - Since no scattered light reaches the observer's eyes, the sky appears completely dark and pitch black even during daytime!
5. **Why Danger Signals are Red:**
   - Red light has the longest wavelength in the visible spectrum ($\\lambda_R \\approx 700\\text{ nm}$).
   - By Rayleigh's law, red light is scattered the least by fog, smoke, and air molecules, allowing it to penetrate the longest distances without significant attenuation.
[/STATEMENT]

[DERIVATION]
### Rayleigh Scattering Quantitative Relationship:
For particle diameter $a \\ll \\lambda$:
$$I_{\\text{scattered}} \\propto \\frac{1}{\\lambda^4}$$

Comparing blue light ($\\lambda_B \\approx 450\\text{ nm}$) and red light ($\\lambda_R \\approx 675\\text{ nm}$):
$$\\frac{I_B}{I_R} = \\left(\\frac{\\lambda_R}{\\lambda_B}\\right)^4 = \\left(\\frac{675}{450}\\right)^4 = (1.5)^4 = 5.0625 \\approx 5.1$$
Thus, blue light is scattered over **five times more intensely** than red light by clean atmospheric air molecules.

### Why the Sky Appears Blue Instead of Violet:
Although violet light has an even shorter wavelength than blue and is scattered even more strongly by Rayleigh's law, the sky appears blue because:
1. Solar radiation contains a much higher intensity of blue photons than violet photons.
2. The human retina is far more sensitive to blue light than to violet light due to the spectral sensitivity response of our cone photoreceptors.
[/DERIVATION]

[RESULT]
- **Rayleigh Scattering Law:** $I_{\\text{scattered}} \\propto \\frac{1}{\\lambda^4}$ (valid for particle size $a \\ll \\lambda$)
- **Blue vs. Red Scattering Ratio:** $I_{\\text{blue}} \\approx 5\\times I_{\\text{red}}$
- **Large Particles ($a \\gg \\lambda$):** Scatter all colours equally $\\implies$ Clouds appear white
- **Absence of Atmosphere:** Zero scattering $\\implies$ Sky appears pitch black
[/RESULT]

[TIP]
**Syllabus Filter Alert:** Per CBSE Rationalised Curriculum 2026-27, the topic "Colour of the Sun at sunrise and sunset" has been officially deleted. Focus board preparation on "Why the sky is blue", "Tyndall effect", and "Why danger signals are red"!
[/TIP]`,
  },

  {
    id: 'x-2-ex-1',
    classLevel: 'X',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT In-Text 10.1 (Power of Accommodation & Focal Limit)',
    sourceBadge: 'NCERT In-Text 10.1 • Conceptual Core',
    pyqTag: 'CBSE 2M/3M • 2023, 2020',
    content: `[STATEMENT]
(a) What happens to the image distance in the eye when we increase the distance of an object from the eye?
(b) Why is a normal human eye unable to clearly see objects placed closer than $25\\text{ cm}$?
[/STATEMENT]

[DERIVATION]
### (a) Constancy of Image Distance:
1. The distance between the crystalline lens and the retina is anatomically fixed by the size of the eyeball ($v \\approx 2.5\\text{ cm}$).
2. When the object distance $u$ is increased, the image distance $v$ inside the eye **remains completely constant**!
3. To keep the image sharply focused on the retina as $u$ increases, the ciliary muscles relax, making the crystalline lens thinner and increasing its focal length $f$:
   $$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$$
   As $|u| \\to \\infty$, $\\frac{1}{u} \\to 0$, so $f$ increases to match the fixed eyeball depth $v$.

### (b) Limit of Accommodation:
1. When an object is placed closer to the eye, the ciliary muscles must contract to increase the lens curvature and decrease $f$.
2. However, the ciliary muscles cannot contract indefinitely; they have a physiological limit of maximum contraction.
3. For objects placed closer than the Near Point ($u < 25\\text{ cm}$), the lens cannot become any thicker. The required focal length is shorter than the lens's minimum possible focal length, causing rays to focus behind the retina, producing visual blur.
[/DERIVATION]

[RESULT]
- **Image Distance in Eye:** Completely constant ($v = \\text{constant} \\approx 2.5\\text{ cm}$).
- **Mechanism:** Focal length $f$ dynamically adapts via ciliary muscle relaxation/contraction.
- **Near Vision Limit:** Ciliary muscles reach maximum contraction limit at $D = 25\\text{ cm}$.
[/RESULT]

[TIP]
**High-Yield Exam Trap:** Many students answer that "the image distance increases". That is WRONG! In a camera, the lens moves to change $v$. In the human eye, $v$ NEVER changes; only the focal length $f$ changes!
[/TIP]`,
  },

  {
    id: 'x-2-ex-2',
    classLevel: 'X',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT In-Text 10.2 (Myopia Correction Numerical)',
    sourceBadge: 'NCERT In-Text 10.2 • Numerical Standard',
    pyqTag: 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
    content: `[STATEMENT]
A person with a myopic eye cannot see objects beyond $1.2\\text{ m}$ distinctly. What should be the type and power of the lens used to restore proper vision?
[/STATEMENT]

[DERIVATION]
Given:
- Defective Far Point: $d = 1.2\\text{ m}$
- To restore normal distant vision, the person must be able to see objects located at infinity ($u = -\\infty$).
- The corrective lens must form a virtual image of this infinitely distant object at the person's far point ($v = -1.2\\text{ m}$).

### Step 1: Lens Formula:
$$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$
Substitute $v = -1.2\\text{ m}$ and $u = -\\infty$:
$$\\frac{1}{f} = \\frac{1}{-1.2} - \\frac{1}{-\\infty} = -\\frac{1}{1.2} - 0 = -\\frac{1}{1.2}\\text{ m}^{-1}$$
$$f = -1.2\\text{ m} = -120\\text{ cm}$$

### Step 2: Optical Power:
$$P = \\frac{1}{f(\\text{m})} = \\frac{1}{-1.2} = -\\frac{10}{12} = -\\frac{5}{3}\\text{ D} \\approx -0.83\\text{ D}$$

The negative sign of focal length and power confirms that the required lens is a **concave (diverging) lens**.
[/DERIVATION]

[RESULT]
- **Type of Lens:** Concave (Diverging) Lens
- **Focal Length:** $f = -1.2\\text{ m} = -120\\text{ cm}$
- **Optical Power:** $P = -0.83\\text{ D}$
[/RESULT]

[TIP]
**Calculation Shortcut:** For any myopic eye requiring distant vision up to infinity, the focal length is simply the negative of the far point: $f = -d_{\\text{far}}$, and power $P = -1 / d_{\\text{far}}(\\text{in meters})$!
[/TIP]`,
  },

  {
    id: 'x-2-ex-3',
    classLevel: 'X',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Worked Case (Hypermetropia & Blackboard Case)',
    sourceBadge: 'NCERT Exemplar • Diagnostic Case',
    pyqTag: 'CBSE 3M • 2024, 2021',
    content: `[STATEMENT]
A student sitting on the last bench of a classroom can read textbook print held at $25\\text{ cm}$ clearly, but finds words written on the blackboard blurred and difficult to read:
(a) Name the defect of vision the student is suffering from.
(b) State two possible biological causes for this defect.
(c) If the student cannot see distinctly beyond $2\\text{ m}$, calculate the nature and power of the lens required to correct their vision.
[/STATEMENT]

[DERIVATION]
### (a) Diagnosis of Defect:
- The student can read near objects ($25\\text{ cm}$) clearly, but distant objects (blackboard) are blurred.
- Therefore, the student is suffering from **Myopia (Near-Sightedness)**.

### (b) Two Biological Causes:
1. **Excessive curvature of the cornea and crystalline lens:** The lens is too thick and has an abnormally short focal length, causing excessive convergence.
2. **Elongation of the eyeball:** The anteroposterior axial length of the eyeball is longer than normal, so the retina lies behind the focal plane.

### (c) Calculation of Lens Power:
- Object distance: $u = -\\infty$
- Image distance (defective far point): $v = -2\\text{ m}$
- By Lens Formula:
  $$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{-2} - \\frac{1}{-\\infty} = -0.5\\text{ m}^{-1}$$
  $$f = -2\\text{ m} = -200\\text{ cm}$$
- Power of the corrective lens:
  $$P = \\frac{1}{f(\\text{m})} = \\frac{1}{-2.0} = -0.5\\text{ D}$$
The negative sign indicates a **concave lens**.
[/DERIVATION]

[RESULT]
- **Defect:** Myopia (Near-Sightedness)
- **Corrective Lens:** Concave Lens
- **Focal Length:** $f = -2.0\\text{ m}$
- **Power:** $P = -0.5\\text{ D}$
[/RESULT]

[TIP]
**Common Diagnostic Error:** Do not confuse "sitting on the last bench" with hypermetropia! The defect is determined by WHICH distance is blurred: if distant blackboard is blurred $\\implies$ Myopia; if near book is blurred $\\implies$ Hypermetropia.
[/TIP]`,
  },

  {
    id: 'x-2-exe-1',
    classLevel: 'X',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Ex. 10.5 (Bifocal / Dual Prescription)',
    sourceBadge: 'NCERT Exercise 10.5 • Board Classic',
    pyqTag: 'CBSE 3M • Repeated 4× (2023, 2020, 2018)',
    content: `[STATEMENT]
A person needs a lens of power $-5.5\\text{ D}$ for correcting his distant vision. For correcting his near vision, he needs a lens of power $+1.5\\text{ D}$.
(a) What is the focal length of the lens required for correcting distant vision?
(b) What is the focal length of the lens required for correcting near vision?
(c) Identify the defect of vision and explain why a bifocal lens is required.
[/STATEMENT]

[DERIVATION]
### (a) Distant Vision Correction:
- Given: $P_1 = -5.5\\text{ D}$
- Focal length:
  $$f_1 = \\frac{1}{P_1} = \\frac{1}{-5.5\\text{ D}} = -\\frac{10}{55}\\text{ m} = -\\frac{2}{11}\\text{ m} \\approx -0.1818\\text{ m} = -18.2\\text{ cm}$$
  The negative sign indicates a **concave lens** of focal length $18.2\\text{ cm}$.

### (b) Near Vision Correction:
- Given: $P_2 = +1.5\\text{ D}$
- Focal length:
  $$f_2 = \\frac{1}{P_2} = \\frac{1}{+1.5\\text{ D}} = +\\frac{10}{15}\\text{ m} = +\\frac{2}{3}\\text{ m} \\approx +0.6667\\text{ m} = +66.7\\text{ cm}$$
  The positive sign indicates a **convex lens** of focal length $66.7\\text{ cm}$.

### (c) Diagnosis & Bifocal Construction:
- The person suffers from both **Myopia** (inability to see distant objects) and **Presbyopia** (age-related loss of accommodation affecting near vision).
- A **bifocal lens** is prescribed:
  - The **upper portion** consists of a concave lens ($f = -18.2\\text{ cm}$) to view distant scenes.
  - The **lower portion** consists of a convex lens ($f = +66.7\\text{ cm}$) to facilitate comfortable reading.
[/DERIVATION]

[RESULT]
- **Distant Vision Lens:** Concave Lens, $f = -18.2\\text{ cm}$ ($P = -5.5\\text{ D}$)
- **Near Vision Lens:** Convex Lens, $f = +66.7\\text{ cm}$ ($P = +1.5\\text{ D}$)
- **Defect:** Presbyopia accompanied by Myopia
[/RESULT]

[TIP]
**Clinical Convention:** Remember that in standard bifocal eyeglasses, the upper part is always concave (distant gaze is horizontal/upwards) and the lower part is convex (reading gaze is downward)!
[/TIP]`,
  },

  {
    id: 'x-2-exe-2',
    classLevel: 'X',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Ex. 10.6 (Myopic Far Point 80 cm)',
    sourceBadge: 'NCERT Exercise 10.6 • Standard Problem',
    pyqTag: 'CBSE 2M/3M • 2024, 2022',
    content: `[STATEMENT]
The far point of a myopic person is $80\\text{ cm}$ in front of the eye. What is the nature and power of the lens required to enable him to see distant objects clearly?
[/STATEMENT]

[DERIVATION]
Given:
- Defective Far Point: $d = 80\\text{ cm} = 0.8\\text{ m}$
- Desired object distance: $u = -\\infty$
- Image distance required: $v = -80\\text{ cm} = -0.8\\text{ m}$

### Step 1: Lens Formula:
$$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$
$$\\frac{1}{f} = \\frac{1}{-0.8\\text{ m}} - \\frac{1}{-\\infty} = -\\frac{1}{0.8} = -1.25\\text{ m}^{-1}$$
$$f = -0.8\\text{ m} = -80\\text{ cm}$$

### Step 2: Optical Power:
$$P = \\frac{1}{f(\\text{m})} = -1.25\\text{ D}$$
The negative sign confirms that a **concave (diverging) lens** is required.
[/DERIVATION]

[RESULT]
- **Lens Nature:** Concave (Diverging) Lens
- **Focal Length:** $f = -80\\text{ cm} = -0.8\\text{ m}$
- **Power:** $P = -1.25\\text{ D}$
[/RESULT]

[TIP]
**Sign Check:** A concave lens ALWAYS has a negative focal length and negative power ($P < 0$). If your final power for myopia comes out positive, re-check your sign convention!
[/TIP]`,
  },

  {
    id: 'x-2-exe-3',
    classLevel: 'X',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Ex. 10.7 (Hypermetropic Near Point 1 m)',
    sourceBadge: 'NCERT Exercise 10.7 • Standard Problem',
    pyqTag: 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
    content: `[STATEMENT]
Make a diagram to show how hypermetropia is corrected. The near point of a hypermetropic eye is $1\\text{ m}$. What is the power of the lens required to read a book held at $25\\text{ cm}$? Assume that the near point of the normal eye is $25\\text{ cm}$.
[/STATEMENT]

[DERIVATION]
Given:
- Defective Near Point of hypermetropic eye: $d' = 1\\text{ m} = 100\\text{ cm}$
- Virtual image distance required: $v = -1\\text{ m} = -100\\text{ cm}$
- Normal near point (object distance): $u = -25\\text{ cm} = -0.25\\text{ m}$

### Step 1: Lens Formula:
$$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$
Substitute values:
$$\\frac{1}{f} = \\frac{1}{-100} - \\frac{1}{-25} = -\\frac{1}{100} + \\frac{1}{25}$$
LCM of 100 and 25 is 100:
$$\\frac{1}{f} = \\frac{-1 + 4}{100} = +\\frac{3}{100}\\text{ cm}^{-1}$$
$$f = +\\frac{100}{3}\\text{ cm} = +33.33\\text{ cm} = +\\frac{1}{3}\\text{ m}$$

### Step 2: Optical Power:
$$P = \\frac{1}{f(\\text{m})} = \\frac{1}{+1/3} = +3.0\\text{ D}$$
The positive sign confirms a **convex (converging) lens**.
[/DERIVATION]

[RESULT]
- **Lens Nature:** Convex (Converging) Lens
- **Focal Length:** $f = +\\frac{100}{3}\\text{ cm} = +33.3\\text{ cm}$
- **Power:** $P = +3.0\\text{ D}$
[/RESULT]

[TIP]
**Direct Formula for Hypermetropia:** If $d'$ is the defective near point in meters and $D = 0.25\\text{ m}$, then:
$$P = \\frac{1}{0.25} - \\frac{1}{d'} = +4.0 - \\frac{1}{d'(\\text{m})}$$
Here $d' = 1.0\\text{ m} \\implies P = 4.0 - 1.0 = +3.0\\text{ D}$ in one line!
[/TIP]`,
  },

  {
    id: 'x-2-exe-4',
    classLevel: 'X',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Ex. 10.8 (Normal Eye Accommodation Limits)',
    sourceBadge: 'NCERT Exercise 10.8 • Conceptual',
    pyqTag: 'CBSE 2M • 2023, 2020',
    content: `[STATEMENT]
Why is a normal eye not able to see clearly the objects placed closer than $25\\text{ cm}$? Explain the physiological and optical basis.
[/STATEMENT]

[DERIVATION]
1. **Focal Length Adjustment Mechanism:**
   When an object is moved closer to the eye, the light rays entering the pupil become increasingly divergent. To focus these strongly diverging rays onto the fixed retina ($v \\approx 2.5\\text{ cm}$), the crystalline lens must become thicker and rounder, reducing its focal length $f$:
   $$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$
2. **Ciliary Muscle Physiological Limit:**
   The curvature of the crystalline lens is controlled by the circular ciliary muscles.
   - For an object held at $25\\text{ cm}$, the ciliary muscles contract to a high degree of tension.
   - The ciliary muscles have an anatomical limit beyond which they **cannot contract any further**.
3. **Consequence of Placing Objects Closer than $25\\text{ cm}$:**
   - If an object is placed at $u < 25\\text{ cm}$ (e.g., $15\\text{ cm}$), the lens cannot decrease its focal length any further.
   - The refractive power of the eye lens is insufficient to converge the sharply diverging rays onto the retina.
   - The rays would meet at a focal point **behind the retina**, casting an out-of-focus, blurred patch of light on the photoreceptors. Attempting to force focus causes excessive strain on the ciliary muscles.
[/DERIVATION]

[RESULT]
- **Physiological Cause:** Ciliary muscles reach their absolute contraction limit at $D = 25\\text{ cm}$.
- **Optical Consequence:** For $u < 25\\text{ cm}$, focal length cannot decrease further; image forms behind the retina, resulting in visual blur.
[/RESULT]

[TIP]
**Clinical Note:** The Near Point increases with age (from $\\sim 10\\text{ cm}$ in children to $25\\text{ cm}$ in young adults, and over $1\\text{ m}$ in seniors) because the crystalline lens gradually loses its elasticity and hardens with age!
[/TIP]`,
  },

  {
    id: 'x-2-exe-5',
    classLevel: 'X',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Ex. 10.10 & 10.11 (Stars vs. Planets)',
    sourceBadge: 'NCERT Exercises 10.10 & 10.11 • Core Concept',
    pyqTag: 'CBSE 3M • Repeated 7× (2024, 2023, 2021, 2019)',
    content: `[STATEMENT]
(a) Explain why stars twinkle.
(b) Explain why planets do not twinkle.
Provide a clear comparative physical explanation based on source geometry and atmospheric turbulence.
[/STATEMENT]

[DERIVATION]
### (a) Why Stars Twinkle:
1. **Point Source Geometry:** Stars are situated trillions of kilometers away from Earth. Due to this colossal distance, they subtend an imperceptibly small angular diameter ($< 0.05\\text{ arcseconds}$) and act as **point-sized sources of light**.
2. **Atmospheric Turbulence:** As the narrow beam of starlight traverses Earth's atmosphere, it encounters continuously changing layers of warm and cool air with fluctuating densities and refractive indices.
3. **Fluctuation of Path and Intensity:**
   - The ray path continuously wanders, causing the **apparent position** of the star to wobble slightly.
   - The amount of starlight entering the pupil fluctuates dynamically. When more light enters, the star appears bright; moments later, it appears dim.
   - This rapid perceived flicker in brightness and position is called **twinkling**.

### (b) Why Planets Do NOT Twinkle:
1. **Extended Source Geometry:** Planets are much closer to Earth than stars (millions of kilometers instead of light-years). Consequently, planets subtend a significantly larger angular diameter ($10\\text{ to } 60\\text{ arcseconds}$) and act as **extended sources** composed of a large collection of point-sized sources of light.
2. **Statistical Averaging / Nullification:**
   - Although light from each individual point on the planetary disc fluctuates as it passes through the turbulent atmosphere, the fluctuations from different points are completely random and uncorrelated.
   - When light from one point on the planet dims, light from an adjacent point on the disc brightens.
   - The total amount of light entering our eye from all points across the extended disc remains constant, averaging the net fluctuation to **zero**.
   - Hence, planets shine with a steady, non-twinkling light.
[/DERIVATION]

[RESULT]
- **Stars Twinkle:** Point-source geometry $\\implies$ Starlight fluctuations cannot average out $\\implies$ Noticeable twinkling.
- **Planets Do Not Twinkle:** Extended collection of point sources $\\implies$ Independent fluctuations cancel across the disc $\\implies$ Steady illumination.
[/RESULT]

[TIP]
**Board Keyword Tip:** Always emphasize the contrast: "Stars are POINT sources of light" vs. "Planets act as EXTENDED sources (a collection of a large number of point sources)". Mentioning this contrast awards full marks in CBSE marking schemes!
[/TIP]`,
  },

  {
    id: 'x-2-exe-6',
    classLevel: 'X',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Ex. 10.12 (Black Sky in Space)',
    sourceBadge: 'NCERT Exercise 10.12 • Space Physics',
    pyqTag: 'CBSE 2M • 2024, 2022, 2018',
    content: `[STATEMENT]
Why does the sky appear dark (black) instead of blue to an astronaut aboard the International Space Station or on the Moon?
[/STATEMENT]

[DERIVATION]
1. **Mechanism of Daylight Sky Colour on Earth:**
   - On Earth, the daytime sky appears blue because sunlight passes through an extensive atmosphere rich in gas molecules ($N_2, O_2$).
   - These gas molecules are smaller than the wavelength of visible light and scatter the shorter blue wavelengths in all directions via **Rayleigh scattering** ($I \\propto 1/\\lambda^4$).
   - This scattered blue light enters an observer's eyes from every direction of the sky.
2. **Condition in Outer Space:**
   - In outer space (e.g., at the altitude of the International Space Station, $\\sim 400\\text{ km}$) and on the Moon, there is a vacuum—**no atmosphere and no particulate matter**.
   - Without gas molecules or dust particles, **no scattering of sunlight takes place**.
3. **Consequence:**
   - Sunlight travels along unobstructed straight lines directly from the Sun.
   - Unless an astronaut looks directly at the Sun, a planet, or the Earth, no light is scattered toward the astronaut's eyes from the surrounding space.
   - Therefore, the background of space appears **pitch black and dark**, with the Sun shining brilliantly as a white sphere surrounded by clearly visible stars even during daytime!
[/DERIVATION]

[RESULT]
- **Primary Cause:** Complete absence of an atmosphere in outer space $\\implies$ Zero scattering of light.
- **Visual Appearance:** The sky appears pitch black to astronauts and lunar explorers.
[/RESULT]

[TIP]
**Exam Edge:** If Earth were to suddenly lose its entire atmosphere, our daytime sky would also become pitch black immediately, while the Sun would appear blindingly white!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-1',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 1 (Defective Eye with Shifted Near & Far Points — JEE/NEET Core)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A person can see objects distinctly only when they lie between $50\\text{ cm}$ and $200\\text{ cm}$ from the eyes.
(a) Determine the nature and power of the corrective lens required to restore clear vision for distant objects at infinity ($\\infty$).
(b) Determine the nature and power of the corrective lens required to restore clear vision for reading a book held at $25\\text{ cm}$.
(c) If this person wears the distance spectacles prescribed in part (a), what is the new minimum distance at which they can read a book without blur?
[/STATEMENT]

[DERIVATION]
Given:
- Natural Near Point of person: $d_{\\text{near}} = 50\\text{ cm} = 0.5\\text{ m}$
- Natural Far Point of person: $d_{\\text{far}} = 200\\text{ cm} = 2.0\\text{ m}$

### (a) Correcting Distant Vision:
To see objects at infinity ($u_1 = -\\infty$), the virtual image must be formed at the person's far point ($v_1 = -200\\text{ cm} = -2.0\\text{ m}$):
$$\\frac{1}{f_1} = \\frac{1}{v_1} - \\frac{1}{u_1} = \\frac{1}{-2.0} - \\frac{1}{-\\infty} = -0.5\\text{ m}^{-1} \\implies f_1 = -2.0\\text{ m} = -200\\text{ cm}$$
$$P_1 = \\frac{1}{f_1(\\text{m})} = -0.5\\text{ D}$$
This requires a **concave lens of power $-0.5\\text{ D}$**.

### (b) Correcting Near Vision:
To read a book held at normal near point ($u_2 = -25\\text{ cm} = -0.25\\text{ m}$), the virtual image must be formed at the person's natural near point ($v_2 = -50\\text{ cm} = -0.5\\text{ m}$):
$$\\frac{1}{f_2} = \\frac{1}{v_2} - \\frac{1}{u_2} = \\frac{1}{-0.5} - \\frac{1}{-0.25} = -2.0 + 4.0 = +2.0\\text{ m}^{-1}$$
$$f_2 = +0.5\\text{ m} = +50\\text{ cm} \\implies P_2 = +2.0\\text{ D}$$
This requires a **convex lens of power $+2.0\\text{ D}$**.

### (c) Reading Distance while Wearing Distance Glasses ($f_1 = -200\\text{ cm}$):
When wearing distance glasses, the lens forms virtual images of objects. For the eye to focus, the virtual image must form at or beyond the eye's natural near point ($v = -50\\text{ cm}$):
$$\\frac{1}{u} = \\frac{1}{v} - \\frac{1}{f_1} = \\frac{1}{-50} - \\frac{1}{-200} = -\\frac{1}{50} + \\frac{1}{200} = \\frac{-4 + 1}{200} = -\\frac{3}{200}\\text{ cm}^{-1}$$
$$u = -\\frac{200}{3}\\text{ cm} \\approx -66.67\\text{ cm}$$
Thus, when wearing distance glasses, the person cannot read closer than $66.7\\text{ cm}$!
[/DERIVATION]

[RESULT]
- **Distant Vision Prescription:** Concave Lens, $f_1 = -2.0\\text{ m}$, $P_1 = -0.5\\text{ D}$
- **Near Vision Prescription:** Convex Lens, $f_2 = +0.5\\text{ m}$, $P_2 = +2.0\\text{ D}$
- **Shifted Near Point with Distance Glasses:** $u = 66.7\\text{ cm}$ (requires bifocals!)
[/RESULT]

[TIP]
**JEE/NEET Insight:** Wearing distance glasses for myopia shifts the near point farther away from the eye (from $50\\text{ cm}$ to $66.7\\text{ cm}$). That is why myopic adults taking off their distance glasses can read fine print much closer!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-2',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 2 (Prism Deviation Geometry — Foundation Bridge)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
(a) For a triangular glass prism of refracting angle $A$, rigorously prove the two fundamental geometrical relationships:
    1. $r_1 + r_2 = A$
    2. $\\angle A + \\angle D = \\angle i + \\angle e$
(b) A ray of light incident at an angle of $45^{\\circ}$ on a $60^{\\circ}$ prism undergoes symmetrical minimum deviation ($i = e$). Calculate the angle of minimum deviation ($D_m$) and the angle of refraction inside the prism ($r$).
[/STATEMENT]

[DERIVATION]
### (a) Geometrical Proof:
Let a ray $PE$ be incident on face $AB$ at angle $i$. It refracts along $EF$ at angle $r_1$, and reaches face $AC$ at angle $r_2$, emerging along $FS$ at angle $e$. Let the normals at $E$ and $F$ intersect at point $N$.

1. **Proof of $r_1 + r_2 = A$:**
   - In quadrilateral $AENF$, the angles $\\angle AEN$ and $\\angle AFN$ are both right angles ($90^{\\circ}$) because $EN$ and $FN$ are surface normals:
     $$\\angle A + \\angle AEN + \\angle ENF + \\angle AFN = 360^{\\circ}$$
     $$\\angle A + 90^{\\circ} + \\angle ENF + 90^{\\circ} = 360^{\\circ} \\implies \\angle A + \\angle ENF = 180^{\\circ} \\quad \\text{--- (Eq. 1)}$$
   - Now consider $\\triangle ENF$: the sum of internal angles is $180^{\\circ}$:
     $$r_1 + r_2 + \\angle ENF = 180^{\\circ} \\quad \\text{--- (Eq. 2)}$$
   - Comparing Eq. 1 and Eq. 2:
     $$r_1 + r_2 = A \\quad \\blacksquare$$

2. **Proof of $\\angle A + \\angle D = \\angle i + \\angle e$:**
   - Extend the incident ray $PE$ forward and the emergent ray $FS$ backward to intersect at point $G$.
   - In $\\triangle GEF$, the angle of deviation $D = \\angle FGS$ is an exterior angle. By the Exterior Angle Theorem:
     $$D = \\angle GEF + \\angle GFE$$
   - From normal geometry: $\\angle GEF = i - r_1$ and $\\angle GFE = e - r_2$:
     $$D = (i - r_1) + (e - r_2) = (i + e) - (r_1 + r_2)$$
   - Since $r_1 + r_2 = A$:
     $$D = (i + e) - A \\implies A + D = i + e \\quad \\blacksquare$$

### (b) Numerical Evaluation at Minimum Deviation:
Given: $A = 60^{\\circ}$, $i = 45^{\\circ}$, $e = 45^{\\circ}$.
1. Angle of refraction inside prism:
   $$r_1 = r_2 = r = \\frac{A}{2} = \\frac{60^{\\circ}}{2} = 30^{\\circ}$$
2. Angle of minimum deviation:
   $$D_m = i + e - A = 45^{\\circ} + 45^{\\circ} - 60^{\\circ} = 90^{\\circ} - 60^{\\circ} = 30^{\\circ}$$
[/DERIVATION]

[RESULT]
- **Internal Angle Relation:** $r_1 + r_2 = A$
- **Total Deviation Relation:** $\\angle A + \\angle D = \\angle i + \\angle e$
- **Minimum Deviation Value:** $D_m = 30^{\\circ}$ (at $r = 30^{\\circ}$)
[/RESULT]

[TIP]
**JEE Foundation Link:** At minimum deviation, Snell's law yields the celebrated Prism Formula:
$$n = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} = \\frac{\\sin(45^{\\circ})}{\\sin(30^{\\circ})} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2} \\approx 1.414$$
[/TIP]`,
  },

  {
    id: 'x-2-cbq-3',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 3 (Monochromatic Laser vs. White Light Through a Prism — Conceptual Trap)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A student performs an experiment by directing two different light beams through an identical triangular glass prism:
(a) A beam of narrow white sunlight.
(b) A beam from a monochromatic red laser pointer ($\\lambda = 650\\text{ nm}$).
State and physically explain the optical observations for both beams upon emerging from the prism.
(c) What happens if white sunlight is passed through a **hollow** triangular glass prism filled with air placed in an air room? What if it is immersed in a swimming pool filled with water?
[/STATEMENT]

[DERIVATION]
### (a) White Sunlight Through Glass Prism:
- **Observation:** The emergent beam undergoes **both refraction (deviation) and dispersion**, spreading into a wide seven-colour VIBGYOR spectrum on a screen.
- **Reason:** Sunlight is polychromatic. The speed of light in glass is wavelength-dependent ($v = c/n(\\lambda)$). Violet light has the shortest wavelength and experiences the largest refractive index ($n_V > n_R$), bending most, while red light bends least.

### (b) Monochromatic Red Laser Through Glass Prism:
- **Observation:** The emergent beam undergoes **refraction and deviation toward the base, but ZERO dispersion** (no splitting into colours; it emerges as a single narrow red spot).
- **Reason:** A laser beam is monochromatic (contains only one discrete wavelength, $\\lambda = 650\\text{ nm}$). Since only a single wavelength is present, there is only one value of refractive index $n_{\\text{red}}$. Hence, all photons deviate by the exact same angle $D_{\\text{red}}$, resulting in zero dispersion.

### (c) Hollow Air-Filled Glass Prism:
1. **In Air:**
   - The medium inside the hollow prism is air ($n = 1.0$), and the surrounding medium is air ($n = 1.0$).
   - The glass walls act merely as parallel glass plates causing negligible lateral displacement.
   - The beam travels straight through with **zero net deviation and zero dispersion**!
2. **Immersed in Water ($n_{\\text{water}} = 1.33$):**
   - The medium inside is air ($n_1 = 1.0$), which is **optically rarer** than the surrounding water ($n_2 = 1.33$).
   - Light traveling from an optically denser medium into a rarer triangular medium bends **AWAY from the base (towards the vertex)**!
   - Thus, a hollow air prism submerged in water behaves as a diverging optical element, deviating rays towards its apex!
[/DERIVATION]

[RESULT]
- **White Light:** Both Refraction and Dispersion (splits into VIBGYOR).
- **Monochromatic Laser:** Refraction only, ZERO Dispersion.
- **Hollow Prism in Air:** Neither deviation nor dispersion.
- **Hollow Prism in Water:** Deviates light toward the vertex (away from base).
[/RESULT]

[TIP]
**Conceptual Principle:** Dispersion requires TWO necessary conditions: (1) The incident light MUST be polychromatic (multiple wavelengths), and (2) The medium's refractive index MUST vary with wavelength ($dn/d\\lambda \\neq 0$). If either condition is absent, dispersion cannot occur!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-4',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 4 (Two-Prism Recombination & Orientation Analysis)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A narrow beam of white light is incident on a glass prism $P_1$ producing a spectrum. An identical glass prism $P_2$ is placed in the path of the dispersed beam. Analyze and predict the emergent beam in two distinct configurations:
(a) Prism $P_2$ is placed in an **inverted position** with respect to Prism $P_1$ (bases opposite).
(b) Prism $P_2$ is placed in an **upright position** with respect to Prism $P_1$ (bases on the same side).
Draw a clear physical conclusion from Newton's findings.
[/STATEMENT]

[DERIVATION]
### (a) Inverted Configuration (Newton's Recombination):
1. **Optical Geometry:**
   - Prism $P_1$ is upright with its base at the bottom. Light rays bend toward the base, with violet bending most ($D_{V1}$) and red bending least ($D_{R1}$), creating an angular dispersion $\\Delta \\theta = D_{V1} - D_{R1}$.
   - Prism $P_2$ is inverted with its refracting apex at the bottom and base at the top.
2. **Recombination Mechanism:**
   - Because Prism $P_2$ is upside-down, it bends all rays upward toward its base.
   - Violet enters near the apex and is bent upward by $D_{V2} = D_{V1}$.
   - Red enters lower and is bent upward by $D_{R2} = D_{R1}$.
   - The opposite angular dispersion introduced by $P_2$ exactly cancels the dispersion produced by $P_1$:
     $$\\Delta \\theta_{\\text{net}} = \\Delta \\theta_1 - \\Delta \\theta_2 = 0$$
3. **Emergent Beam:** A single beam of **pure white light emerges parallel to the original incident beam** (with a small lateral shift).

### (b) Upright Configuration (Cumulative Dispersion):
1. **Optical Geometry:**
   - Both Prism $P_1$ and Prism $P_2$ have their bases at the bottom.
2. **Additive Dispersion:**
   - The rays dispersed by $P_1$ enter $P_2$ and are bent further toward the bottom base.
   - Prism $P_2$ adds an additional angular dispersion $\\Delta \\theta_2$ in the same direction:
     $$\\Delta \\theta_{\\text{net}} = \\Delta \\theta_1 + \\Delta \\theta_2 \\approx 2\\Delta \\theta_1$$
3. **Emergent Beam:** The spectrum is **doubly deviated and widened (twice as broad)** on the observation screen.

### Newton's Fundamental Conclusion:
Before this experiment, scholars believed that the prism "created" or "dyed" colours into the light. Newton's recombination proved that **white light is not a fundamental entity, but is intrinsically composed of seven colours**. The prism merely separates the pre-existing wavelengths!
[/DERIVATION]

[RESULT]
- **Inverted Prism:** Dispersion canceled $\\implies$ Pure white light beam emerges parallel to incident ray.
- **Upright Prism:** Dispersion added $\\implies$ Doubly deviated, broader spectrum.
- **Physical Law:** White light consists of 7 constituent spectral wavelengths.
[/RESULT]

[TIP]
**Analogy:** An inverted pair of identical prisms functions essentially as a parallel-sided glass slab, which explains why no dispersion is observed from a window pane!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-5',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 5 (Accommodation Power Range Calculation — NEET Foundation)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Assume the distance between the crystalline eye lens and the retina in a normal human eye is fixed at $v = 2.5\\text{ cm} = 0.025\\text{ m}$.
(a) Calculate the optical power of the eye when focused on an object at infinity (relaxed vision).
(b) Calculate the optical power of the eye when focused on an object at the near point ($25\\text{ cm}$).
(c) Deduce the eye's **maximum power of accommodation** ($\\Delta P$).
[/STATEMENT]

[DERIVATION]
Given:
- Fixed image distance: $v = +2.5\\text{ cm} = +0.025\\text{ m}$

### (a) Optical Power for Distant Vision ($u_1 = -\\infty$):
Using the Lens-Maker / Lens Formula:
$$P_{\\text{far}} = \\frac{1}{f_1} = \\frac{1}{v} - \\frac{1}{u_1} = \\frac{1}{+0.025\\text{ m}} - \\frac{1}{-\\infty}$$
$$P_{\\text{far}} = \\frac{1000}{25} - 0 = +40.0\\text{ D}$$
Thus, when viewing stars or distant mountains with completely relaxed ciliary muscles, the eye lens has an optical power of $+40.0\\text{ D}$ ($f_1 = 2.5\\text{ cm}$).

### (b) Optical Power for Near Vision ($u_2 = -25\\text{ cm} = -0.25\\text{ m}$):
Using the Lens Formula:
$$P_{\\text{near}} = \\frac{1}{f_2} = \\frac{1}{v} - \\frac{1}{u_2} = \\frac{1}{+0.025\\text{ m}} - \\frac{1}{-0.25\\text{ m}}$$
$$P_{\\text{near}} = +40.0\\text{ D} - (-4.0\\text{ D}) = +40.0\\text{ D} + 4.0\\text{ D} = +44.0\\text{ D}$$
Thus, when reading a book at $25\\text{ cm}$ with maximally contracted ciliary muscles, the eye's power increases to $+44.0\\text{ D}$ ($f_2 = \\frac{100}{44} \\approx 2.27\\text{ cm}$).

### (c) Maximum Power of Accommodation:
$$\\Delta P = P_{\\text{near}} - P_{\\text{far}} = +44.0\\text{ D} - (+40.0\\text{ D}) = +4.0\\text{ D}$$
[/DERIVATION]

[RESULT]
- **Power of Relaxed Eye (Far Point):** $P_{\\text{far}} = +40.0\\text{ D}$ ($f = 2.5\\text{ cm}$)
- **Power of Accommodated Eye (Near Point):** $P_{\\text{near}} = +44.0\\text{ D}$ ($f = 2.27\\text{ cm}$)
- **Accommodation Power Range:** $\\Delta P = +4.0\\text{ D}$
[/RESULT]

[TIP]
**Ophthalmology Note:** The normal young human eye has an accommodation amplitude of $\\approx +4\\text{ D}$. With aging (Presbyopia), this accommodation amplitude drops from $+4\\text{ D}$ down to $< +1\\text{ D}$ by age 60, necessitating reading glasses!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-6',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 6 (Spectacle-to-Eye Gap Effect — Pre-JEE Critical Thinking)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
A hypermetropic person has a near point of $100\\text{ cm}$ from their eye. To read comfortably at $25\\text{ cm}$, they wear spectacles positioned at a distance of $d = 2\\text{ cm}$ in front of their eyes:
(a) Determine the true object distance ($u$) and true image distance ($v$) measured from the spectacle lens.
(b) Calculate the required power of the spectacle lens taking this $2\\text{ cm}$ vertex gap into account.
(c) Compare this with the standard simplified textbook answer that assumes the lens is placed in direct contact with the eye ($P = +3.0\\text{ D}$).
[/STATEMENT]

[DERIVATION]
### (a) True Object and Image Distances Relative to Spectacle Lens:
Let the spectacle lens be situated at distance $d = 2\\text{ cm}$ in front of the cornea.
1. The reading book is placed at $25\\text{ cm}$ from the eye:
   $$u = -(25\\text{ cm} - 2\\text{ cm}) = -23\\text{ cm} = -0.23\\text{ m}$$
2. The defective near point is $100\\text{ cm}$ from the eye. The virtual image formed by the spectacle lens must be at this near point:
   $$v = -(100\\text{ cm} - 2\\text{ cm}) = -98\\text{ cm} = -0.98\\text{ m}$$

### (b) Precise Lens Calculation:
Using the Lens Formula with respect to the spectacle lens:
$$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{-0.98\\text{ m}} - \\frac{1}{-0.23\\text{ m}}$$
$$\\frac{1}{f} = -\\frac{1}{0.98} + \\frac{1}{0.23} = -1.0204 + 4.3478 = +3.3274\\text{ m}^{-1}$$
$$P = +3.33\\text{ D}$$
$$f = \\frac{100}{+3.3274}\\text{ cm} \\approx +30.05\\text{ cm}$$

### (c) Comparison with Simplified Textbook Method ($d = 0$):
- Textbook approximation ($d = 0$):
  $$P_{\\text{ideal}} = \\frac{1}{-1.0} - \\frac{1}{-0.25} = -1.0 + 4.0 = +3.0\\text{ D}$$
- Difference:
  $$\\Delta P = +3.33\\text{ D} - (+3.0\\text{ D}) = +0.33\\text{ D}$$
  Neglecting the $2\\text{ cm}$ vertex distance introduces an error of over $10\\%$ in optical prescription! In optometry, vertex distance is crucial for high-power prescriptions.
[/DERIVATION]

[RESULT]
- **True Object Distance:** $u = -23\\text{ cm}$ (from spectacle lens)
- **True Image Distance:** $v = -98\\text{ cm}$ (from spectacle lens)
- **Exact Spectacle Power:** $P = +3.33\\text{ D}$ (compared to ideal $+3.0\\text{ D}$)
[/RESULT]

[TIP]
**Advanced Clinical Concept:** If a patient pushes their reading glasses further down their nose (increasing the gap $d$), the effective converging power of the lens increases, helping severely hypermetropic patients read temporarily without changing their prescription!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-7',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 7 (Rainbow Geometry & Visibility Conditions — CBSE Case Study)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Rainbows are among the most magnificent optical displays in nature. Based on the physics of raindrop optics, answer the following critical questions:
(a) Why is a rainbow always observed in the direction directly opposite to that of the Sun?
(b) In a primary rainbow, why does the **Red arc appear on the outer (upper) edge** while the **Violet arc appears on the inner (lower) edge**?
(c) Can an observer on level ground ever observe a primary rainbow at 12:00 noon when the Sun is directly overhead? Explain with geometric reasoning.
[/STATEMENT]

[DERIVATION]
### (a) Opposite Direction Requirement:
1. When sunlight strikes spherical raindrops, rays undergo **refraction with dispersion** upon entry, followed by **internal reflection** at the rear concave water-air boundary, and then **refraction** back out into the air toward the observer.
2. The back surface of each raindrop acts as a curved reflector that redirects light backward at a specific acute angle ($40^{\\circ} - 42^{\\circ}$) relative to the incoming sunlight direction.
3. Therefore, for these back-reflected rays to enter the observer's eyes, the observer must have their back towards the Sun:
   $$\\text{Observer must stand with Sun behind them and rain showers ahead!}$$

### (b) Why Red is on the Outside and Violet on the Inside:
1. Inside an individual droplet, violet light is refracted more strongly than red light ($n_V > n_R$).
2. Due to the internal reflection geometry:
   - Red light emerges at an angle of $42^{\\circ}$ with respect to the incoming solar beam.
   - Violet light emerges at a narrower angle of $40^{\\circ}$ with respect to the incoming solar beam.
3. **Spatial Distribution of Drops in the Sky:**
   - Drops situated at a higher elevation in the sky ($\\approx 42^{\\circ}$ angle to the observer's line of sight) direct their red rays straight into the observer's eye, while their violet rays pass above the observer's head.
   - Drops situated at a lower elevation in the sky ($\\approx 40^{\\circ}$ angle) direct their violet rays straight into the observer's eye, while their red rays strike the ground below the observer's eyes.
   - Hence, an observer perceives the **Red arc at the highest elevation (outer rim)** and the **Violet arc at the lowest elevation (inner rim)**!

### (c) Rainbow at Noon:
- The centre of the rainbow circular cone lies on the line passing through the Sun and the observer's eye (the anti-solar point).
- When the Sun is at its zenith ($> 42^{\\circ}$ altitude, e.g. at noon), the anti-solar point lies deep below the horizon.
- The entire $42^{\\circ}$ rainbow cone points downward into the ground!
- Therefore, a ground observer **can NEVER see a natural rainbow at noon**. (Rainbows can only be seen when the Sun's altitude is below $42^{\\circ}$, typically during early morning or late afternoon).
[/DERIVATION]

[RESULT]
- **Observational Geometry:** Sun behind observer, rain clouds in front.
- **Colour Sequence:** Red on outer arc ($42^{\\circ}$), Violet on inner arc ($40^{\\circ}$).
- **Noon Visibility:** Impossible on ground because the rainbow cone lies below the horizon.
[/RESULT]

[TIP]
**Aviation Trivia:** From an airplane or mountain peak, looking down onto rain clouds with the Sun behind you, a rainbow forms a complete $360^{\\circ}$ unbroken circle!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-8',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 8 (Rayleigh Scattering Scaling Law — JEE/NEET Bridge)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
According to Lord Rayleigh\'s criterion, the intensity of light scattered by particles of dimension much smaller than the wavelength of incident light ($a \\ll \\lambda$) is governed by the inverse fourth-power law:
$$I_{\\text{scattered}} \\propto \\frac{1}{\\lambda^4}$$
(a) Calculate approximately how many times more intensely blue light ($\\lambda_1 = 400\\text{ nm}$) is scattered compared to red light ($\\lambda_2 = 700\\text{ nm}$) by clean atmospheric gas molecules.
(b) Based on Rayleigh\'s law, violet light ($\\lambda \\approx 380\\text{ nm}$) is scattered even more strongly than blue light ($\\lambda \\approx 450\\text{ nm}$). Why does the daytime sky appear blue rather than violet?
(c) Why do clouds appear white instead of blue?
[/STATEMENT]

[DERIVATION]
### (a) Quantitative Ratio of Scattering:
Given:
- $\\lambda_{\\text{blue}} = 400\\text{ nm}$
- $\\lambda_{\\text{red}} = 700\\text{ nm}$

Using Rayleigh\'s scattering law:
$$\\frac{I_{\\text{blue}}}{I_{\\text{red}}} = \\left(\\frac{\\lambda_{\\text{red}}}{\\lambda_{\\text{blue}}}\\right)^4 = \\left(\\frac{700\\text{ nm}}{400\\text{ nm}}\\right)^4 = \\left(\\frac{7}{4}\\right)^4 = (1.75)^4$$
$$(1.75)^2 = 3.0625 \\implies (1.75)^4 = (3.0625)^2 \\approx 9.38$$
Thus, blue light of $400\\text{ nm}$ is scattered **nearly $9.4\\text{ times}$ more strongly** than red light of $700\\text{ nm}$! (For median blue $\\lambda = 450\\text{ nm}$ vs. red $\\lambda = 675\\text{ nm}$, the ratio is $(1.5)^4 \\approx 5.1\\times$).

### (b) Why the Sky is Blue and NOT Violet:
Although violet light undergoes maximum scattering ($I_V > I_B$), our sky appears blue due to two decisive physiological and physical reasons:
1. **Solar Emission Spectrum:** The Sun\'s emission spectrum resembles a blackbody radiator at $5778\\text{ K}$. It emits a substantially higher radiant energy flux in the blue band than in the extreme violet band.
2. **Human Retinal Sensitivity:** Human photopic vision relies on three types of retinal cone cells ($L, M, S$). The human eye is significantly more sensitive to blue light ($\\sim 450\\text{ nm}$) than to violet light ($\\sim 400\\text{ nm}$). The combination of blue and slightly scattered violet triggers the visual sensation of a rich azure blue!

### (c) Why Clouds are White:
- Clouds consist of water droplets and ice crystals whose sizes ($a \\approx 10\\text{ to } 50\\;\\mu\\text{m}$) are hundreds of times larger than the wavelength of visible light ($a \\gg \\lambda$).
- When $a \\gg \\lambda$, Rayleigh\'s law breaks down and **Mie / non-selective scattering** takes over.
- In this regime, scattering is independent of wavelength: all visible wavelengths (red through violet) are scattered with equal intensity.
- The equal mixture of all scattered wavelengths enters our eyes as **pure white light**!
[/DERIVATION]

[RESULT]
- **Scattering Intensity Ratio:** $I_{\\text{blue}} / I_{\\text{red}} \\approx (1.75)^4 \\approx 9.4\\times$ (or $\\approx 5.1\\times$ for mean spectrum)
- **Blue Sky Cause:** Solar flux distribution $+$ higher human eye sensitivity to blue over violet
- **White Clouds Cause:** Large droplet size ($a \\gg \\lambda$) $\\implies$ Non-selective scattering of all visible wavelengths equally
[/RESULT]

[TIP]
**Particle Size Summary:**
- $a \\ll \\lambda$ (molecules) $\\implies$ Rayleigh scattering ($I \\propto 1/\\lambda^4$) $\\implies$ Blue sky
- $a \\gg \\lambda$ (droplets/dust) $\\implies$ Geometric scattering (equal for all $\\lambda$) $\\implies$ White clouds/fog
[/TIP]`,
  },

  {
    id: 'x-2-cbq-9',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 9 (Atmospheric Refraction — Apparent Horizon & Day Length)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
Suppose the Earth were to instantly and completely lose its entire atmosphere (similar to the Moon). Analyze and deduce three major optical consequences that would be observed from the surface of the Earth:
(a) The apparent length of the solar day.
(b) The appearance and brightness of stars during both day and night.
(c) The colour and appearance of the daytime sky.
[/STATEMENT]

[DERIVATION]
### (a) Apparent Length of the Solar Day:
1. **With Atmosphere (Current State):**
   - Due to atmospheric refraction, light from the Sun bends around Earth's curved horizon.
   - The Sun becomes visible $2\\text{ minutes}$ before it actually crosses the horizon at sunrise.
   - The Sun remains visible for $2\\text{ minutes}$ after it has physically sunk below the horizon at sunset.
   - Total daylight elongation $= 2\\text{ min} + 2\\text{ min} = 4\\text{ minutes}$.
2. **Without Atmosphere:**
   - Light would travel strictly along geometric straight lines without any atmospheric bending.
   - The Sun would appear only when its upper limb physically crosses the horizon and vanish instantly when it sinks below the horizon.
   - **Conclusion:** The duration of the solar day would be **shortened by approximately $4\\text{ minutes}$**!

### (b) Appearance and Behaviour of Stars:
1. **No Twinkling:**
   - Without an atmosphere, there would be no moving air currents, turbulent thermal convection, or fluctuating refractive index layers.
   - Starlight would reach the surface unperturbed. Stars would **cease to twinkle entirely**, shining with completely steady, diamond-like brightness.
2. **True Elevation:**
   - Stars would appear at their true astronomical positions rather than being elevated by atmospheric refraction.
3. **Visible During Daytime:**
   - Because there would be no atmospheric scattering to illuminate the sky, stars and planets would be brightly visible throughout the day right next to the blazing Sun!

### (c) Colour of the Daytime Sky:
- On Earth, the blue sky is caused by Rayleigh scattering of sunlight by atmospheric gas molecules ($N_2, O_2$).
- Without an atmosphere, there would be zero scattering molecules.
- Sunlight would travel exclusively along straight paths from the solar disc into space.
- The entire celestial dome would appear **pitch black and dark**, with the Sun visible as a brilliant white disc set against a star-studded black backdrop (exactly as photographed from the lunar surface).
[/DERIVATION]

[RESULT]
- **Daylight Duration:** Decreased by $\\sim 4\\text{ minutes/day}$.
- **Star Appearance:** Zero twinkling (steady brightness), visible in broad daylight, at exact true positions.
- **Sky Appearance:** Pitch black daytime sky with brilliant white Sun.
[/RESULT]

[TIP]
**Planetary Comparison:** On the Moon, astronauts experience exactly this reality: the sky is black at midday, shadows are razor-sharp, and the stars never twinkle!
[/TIP]`,
  },

  {
    id: 'x-2-cbq-10',
    classLevel: 'X',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 10 (Unlabeled Ray-Diagram & Prescription Diagnostics — CBSE Board Favourite)',
    sourceBadge: 'CBSE Class X • CBQ | JEE/NEET Foundation',
    pyqTag: 'Board Expected • Foundation',
    content: `[STATEMENT]
An ophthalmologist issues corrective lens prescriptions for three different patients:
- **Patient A:** Prescribed power $P = -2.5\\text{ D}$
- **Patient B:** Prescribed power $P = +1.75\\text{ D}$
- **Patient C:** Prescribed bifocal lenses with an upper section of $P = -1.5\\text{ D}$ and a lower section of $P = +2.0\\text{ D}$
For each patient:
(a) Identify the specific vision defect.
(b) Specify whether the uncorrected image of their problem object forms in front of or behind the retina.
(c) Calculate Patient A's unaided far point in centimeters.
(d) Calculate Patient B's unaided near point in centimeters (assuming normal $D = 25\\text{ cm}$).
[/STATEMENT]

[DERIVATION]
### Patient A: Prescription $P = -2.5\\text{ D}$
1. **Defect:** Negative power ($P < 0$) indicates a **concave (diverging) lens**, prescribed to correct **Myopia (Near-Sightedness)**.
2. **Image Location:** For distant objects, rays converge **in front of the retina**.
3. **Unaided Far Point ($d_{\\text{far}}$):**
   $$f = \\frac{1}{P} = \\frac{1}{-2.5\\text{ D}} = -0.40\\text{ m} = -40\\text{ cm}$$
   Since for distant vision $f = -d_{\\text{far}}$:
   $$d_{\\text{far}} = 40\\text{ cm}$$
   Patient A cannot see anything clearly beyond $40\\text{ cm}$ without spectacles!

### Patient B: Prescription $P = +1.75\\text{ D}$
1. **Defect:** Positive power ($P > 0$) indicates a **convex (converging) lens**, prescribed to correct **Hypermetropia (Far-Sightedness)**.
2. **Image Location:** For objects placed at the normal near point ($25\\text{ cm}$), rays converge **behind the retina**.
3. **Unaided Near Point ($d'_{\\text{near}}$):**
   Using the hypermetropia lens formula with $u = -25\\text{ cm} = -0.25\\text{ m}$ and $P = +1.75\\text{ D}$:
   $$P = \\frac{1}{v} - \\frac{1}{u} \\implies +1.75 = \\frac{1}{-d'} - \\frac{1}{-0.25}$$
   $$+1.75 = -\\frac{1}{d'} + 4.00 \\implies \\frac{1}{d'} = 4.00 - 1.75 = 2.25\\text{ m}^{-1}$$
   $$d' = \\frac{1}{2.25}\\text{ m} = \\frac{4}{9}\\text{ m} \\approx 0.444\\text{ m} = 44.4\\text{ cm}$$
   Patient B's near point has receded to $44.4\\text{ cm}$!

### Patient C: Bifocal Prescription (Upper $-1.5\\text{ D}$, Lower $+2.0\\text{ D}$)
1. **Defect:** The patient suffers from **Presbyopia accompanied by Myopia**.
2. **Role of Upper Section ($-1.5\\text{ D}$):** Concave lens correcting distant vision; far point $d_{\\text{far}} = \\frac{1}{1.5} \\approx 66.7\\text{ cm}$.
3. **Role of Lower Section ($+2.0\\text{ D}$):** Convex lens correcting reading vision; near point $d' = \\frac{1}{4 - 2} = 0.5\\text{ m} = 50\\text{ cm}$.
[/DERIVATION]

[RESULT]
- **Patient A:** Myopia | Focal point in front of retina | Far Point $= 40\\text{ cm}$
- **Patient B:** Hypermetropia | Focal point behind retina | Near Point $= 44.4\\text{ cm}$
- **Patient C:** Presbyopia with Myopia | Dual prescription bifocals
[/RESULT]

[TIP]
**Universal Prescription Rule:**
- Negative sign ($-$) in eye prescription ALWAYS means Myopia / Diverging lens.
- Positive sign ($+$) in eye prescription ALWAYS means Hypermetropia or Presbyopia / Converging lens.
[/TIP]`,
  },

];
