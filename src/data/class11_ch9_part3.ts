import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 3 — SECTIONS 9.6 THROUGH 9.6.5 & CHAPTER 9 FORMULA SHEET
   Authentic NCERT Symbols (r drop/bubble/meniscus, a bore), Unbulleted Math
   (Strict Syllabus Lock: Ends at 9.6.5 Capillary Rise; NO 9.6.6 Detergents)
   ============================================================================ */

export const CLASS11_CH9_PART3_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-14',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6 Surface Tension, Cohesive & Adhesive Forces',
    sourceBadge: 'NCERT §9.6',
    pyqTag: 'Definition, Dimensions & Temperature Trap',
    content: `<div class="c11-notes-lines">
<p><strong>Surface Tension:</strong> Property by which a liquid's free surface behaves like a stretched membrane and tends to minimize surface area (small drops become spherical).</p>
<p><strong>Cohesive Force:</strong> Attractive force between molecules of the <em>same</em> substance (e.g., water–water, mercury–mercury).</p>
<p><strong>Adhesive Force:</strong> Attractive force between molecules of <em>different</em> substances (e.g., water–glass).</p>
<p><strong>Quantitative Definition ($S$):</strong> Tangential force acting per unit length perpendicular to an imaginary line drawn on the liquid surface:</p>
</div>

$$\\boxed{S = \\frac{F}{l}}$$

<div class="c11-notes-lines">
<p><strong>SI Unit:</strong> $\\text{N m}^{-1}$ (or $\\text{J m}^{-2}$) &nbsp;|&nbsp; <strong>Dimensions:</strong> $[M^1 L^0 T^{-2}] = [M T^{-2}]$ &nbsp;|&nbsp; <strong>Nature:</strong> Scalar.</p>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Effect of Temperature &amp; Impurities</div>
<p><strong>Temperature:</strong> Surface tension $S$ decreases as temperature rises and vanishes at the critical temperature.<br><strong>Impurities:</strong> Highly soluble solutes (e.g., $\\text{NaCl}$) slightly increase $S$; sparingly soluble solutes (e.g., phenol, soap) decrease $S$.</p>
</div>`,
  },

  {
    id: 'xi-9-not-15',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.1 Surface Energy & Molecular Origin',
    sourceBadge: 'NCERT §9.6.1',
    pyqTag: 'Molecular Sphere of Influence',
    content: `<figure class="c11-tikz-card" id="fig-9-11-molecular-st">
<svg class="c11-tikz-svg" viewBox="0 0 440 225" width="100%" role="img" aria-label="NCERT beaker filled smoothly with sky-blue water comparing interior molecule A (F_net = 0) and surface molecule B experiencing a net downward crimson pull">
<defs>
<linearGradient id="tk-wg-911" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-911" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
</defs>
<rect x="88" y="84" width="264" height="124" fill="url(#tk-wg-911)" stroke="none"/>
<polyline points="88,42 88,208 352,208 352,42" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<line x1="88" y1="84" x2="352" y2="84" class="tk-water-line" stroke-width="1.5"/>
<text x="360" y="87" text-anchor="start" font-size="9.5" font-weight="600" class="tk-muted">Free Surface</text>
<circle cx="156" cy="146" r="31" class="tk-geom-dashed" stroke-width="1.05"/>
<circle cx="156" cy="146" r="3.6" class="tk-ink"/>
<text x="142" y="136" text-anchor="end" font-size="10.5" font-weight="700" class="tk-ink tk-halo">A</text>
<line x1="163" y1="146" x2="183" y2="146" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="149" y1="146" x2="129" y2="146" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="156" y1="139" x2="156" y2="119" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="156" y1="153" x2="156" y2="173" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="161" y1="141" x2="174" y2="128" class="tk-force" stroke-width="1.15" marker-end="url(#tk-f-911)"/>
<line x1="151" y1="141" x2="138" y2="128" class="tk-force" stroke-width="1.15" marker-end="url(#tk-f-911)"/>
<line x1="161" y1="151" x2="174" y2="164" class="tk-force" stroke-width="1.15" marker-end="url(#tk-f-911)"/>
<line x1="151" y1="151" x2="138" y2="164" class="tk-force" stroke-width="1.15" marker-end="url(#tk-f-911)"/>
<text x="156" y="196" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="2" font-size="7.5">net</tspan><tspan dy="-2"> = 0</tspan></text>
<circle cx="278" cy="84" r="31" class="tk-geom-dashed" stroke-width="1.05"/>
<circle cx="278" cy="84" r="3.6" class="tk-ink"/>
<text x="278" y="74" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink tk-halo">B</text>
<line x1="285" y1="87" x2="304" y2="95" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="271" y1="87" x2="252" y2="95" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="283" y1="90" x2="295" y2="107" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="273" y1="90" x2="261" y2="107" class="tk-force" stroke-width="1.25" marker-end="url(#tk-f-911)"/>
<line x1="278" y1="91" x2="278" y2="138" class="tk-force" stroke-width="1.85" marker-end="url(#tk-f-911)"/>
<text x="278" y="155" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="2" font-size="7.5">net</tspan><tspan dy="-2" font-style="normal"> (downward)</tspan></text>
<line x1="299" y1="60" x2="318" y2="41" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="322" y="38" text-anchor="start" font-size="9" font-weight="600" class="tk-muted">Sphere of influence</text>
</svg>
<figcaption><strong>Fig. 9.14:</strong> Cohesive attractions balance on bulk molecule $A$ ($F_{\\text{net}} = 0$), while surface molecule $B$ feels a net inward downward pull.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Bulk Molecule ($A$):</strong> Surrounded symmetrically within its sphere of molecular influence, so resultant cohesive force $F_{\\text{net}} = 0$.</p>
<p><strong>Surface Molecule ($B$):</strong> Tightly attracted by liquid below and weakly by air above, producing a net inward cohesive force.</p>
<p><strong>Origin of Surface Energy:</strong> Work done in moving a molecule from the interior to the surface against inward cohesive pull stays stored as potential energy (surface energy).</p>
<p><strong>Surface Energy Density:</strong> Extra potential energy stored per unit area of the free surface:</p>
</div>

$$\\text{Surface Energy Density} = \\frac{\\Delta U}{\\Delta A}$$`,
  },

  {
    id: 'xi-9-not-16',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.2 Relation Between Surface Energy & Surface Tension',
    sourceBadge: 'NCERT §9.6.2 · Board Derivation',
    pyqTag: 'NCERT Fig. 9.15 • Two Free Surfaces',
    content: `<section class="c11-inline-deriv" id="deriv-surface-energy">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Surface Energy = Surface Tension</span>
</div>
<p><em>Consider a liquid film stretched on a horizontal U-shaped wire frame with a frictionless movable slider of length $l$.</em></p>
<figure class="c11-tikz-card" id="fig-9-12-surface-energy">
<svg class="c11-tikz-svg" viewBox="0 0 460 190" width="100%" role="img" aria-label="NCERT wireframe with sky-blue liquid film and peach stretched strip ΔA = 2ld pulled by crimson external force F against restoring force 2Sl">
<defs>
<marker id="tk-f-912" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-912" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<rect x="76" y="52" width="138" height="94" class="tk-film-tint"/>
<rect x="214" y="52" width="76" height="94" class="tk-film-stretch"/>
<polyline points="344,52 76,52 76,146 344,146" class="tk-geom" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="214" y1="47" x2="214" y2="151" class="tk-geom-dashed" stroke-width="1.35"/>
<line x1="290" y1="45" x2="290" y2="153" class="tk-geom" stroke-width="2.6"/>
<line x1="56" y1="55" x2="56" y2="143" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-912)" marker-end="url(#tk-v-912)"/>
<text x="47" y="102" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">l</text>
<line x1="214" y1="30" x2="214" y2="44" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="290" y1="30" x2="290" y2="43" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="217" y1="34" x2="287" y2="34" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-912)" marker-end="url(#tk-v-912)"/>
<text x="252" y="23" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">d</text>
<text x="145" y="96" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">Liquid Film</text>
<text x="145" y="110" text-anchor="middle" font-size="8.5" font-weight="600" class="tk-muted">(2 free surfaces)</text>
<line x1="286" y1="99" x2="232" y2="99" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-912)"/>
<text x="259" y="88" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">2Sl</text>
<line x1="294" y1="99" x2="368" y2="99" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-912)"/>
<text x="376" y="103" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f">F</text>
<text x="252" y="168" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">ΔA = 2ld</text>
</svg>
<figcaption><strong>Fig. 9.15 (NCERT):</strong> Stretching a two-surface soap film of width $l$ across small displacement $d$ against total restoring force $2Sl$.</figcaption>
</figure>
<p>Pull the slider bar slowly (isothermally) by a small distance $d$ using external force $F$:</p>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Area increase (2 free film surfaces):</span><span class="c11-decl-math">$\\Delta A = 2(l \\cdot d) = 2ld$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Work done (surface energy gained):</span><span class="c11-decl-math">$W = F \\cdot d = \\Delta U$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Surface energy per unit area:</span><span class="c11-decl-math">$S = \\dfrac{\\Delta U}{\\Delta A} = \\dfrac{F \\cdot d}{2ld}$</span></div>
</div>
$$\\boxed{S = \\frac{F}{2l} = \\frac{\\Delta U}{\\Delta A}}$$
<p><strong>Result:</strong> Surface tension equals surface energy per unit surface area (for two surfaces $F = 2Sl$; for a single surface $F = Sl$).</p>
</section>`,
  },

  {
    id: 'xi-9-not-17',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.3 Angle of Contact (Wetting vs. Non-Wetting)',
    sourceBadge: 'NCERT §9.6.3',
    pyqTag: "NCERT Fig. 9.16 • Young's Equation",
    content: `<div class="c11-notes-lines">
<p><strong>Angle of Contact ($\\theta$):</strong> The angle between the tangent to the liquid surface at the point of contact and the solid surface inside the liquid.</p>
</div>

<figure class="c11-tikz-card" id="fig-9-13-angle-of-contact">
<svg class="c11-tikz-svg" viewBox="0 0 500 220" width="100%" role="img" aria-label="NCERT Fig. 9.16 angle of contact showing acute wetting sky-blue water droplet on glass (left) and obtuse metallic mercury droplet on glass (right) with crimson interfacial tension vectors S_la, S_sl, S_sa">
<defs>
<linearGradient id="tk-wg-913" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<linearGradient id="tk-hg-913" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-hg-top"/>
<stop offset="100%" class="tk-hg-bot"/>
</linearGradient>
<marker id="tk-f-913" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="206" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(a) Wetting (Water–Glass, θ &lt; 90°)</text>
<path d="M 34 164 C 34 114 96 112 128 164 Z" fill="url(#tk-wg-913)" stroke="none"/>
<path d="M 34 164 C 34 114 96 112 128 164 Z" class="tk-water-line" stroke-width="1.35"/>
<line x1="24" y1="164" x2="226" y2="164" class="tk-geom" stroke-width="1.4"/>
<path d="M 32 164 L 26 172 M 48 164 L 42 172 M 64 164 L 58 172 M 80 164 L 74 172 M 96 164 L 90 172 M 112 164 L 106 172 M 128 164 L 122 172 M 144 164 L 138 172 M 160 164 L 154 172 M 176 164 L 170 172 M 192 164 L 186 172 M 208 164 L 202 172 M 222 164 L 216 172" class="tk-geom" stroke-width="0.9"/>
<text x="72" y="149" text-anchor="middle" font-size="9" font-weight="600" class="tk-ink">Water</text>
<line x1="128" y1="164" x2="64" y2="164" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-913)"/>
<text x="78" y="189" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f">S<tspan dy="2" font-size="7.5">sl</tspan></text>
<line x1="128" y1="164" x2="202" y2="164" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-913)"/>
<text x="188" y="153" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f">S<tspan dy="2" font-size="7.5">sa</tspan></text>
<line x1="128" y1="164" x2="88" y2="104" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-913)"/>
<text x="86" y="95" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f tk-halo">S<tspan dy="2" font-size="7.5">la</tspan></text>
<path d="M 104 164 A 24 24 0 0 1 114 144" class="tk-geom" stroke-width="1.15"/>
<text x="103" y="152" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
<text x="375" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) Non-Wetting (Mercury–Glass, θ &gt; 90°)</text>
<path d="M 294 164 C 272 104 406 96 364 164 Z" fill="url(#tk-hg-913)" class="tk-geom" stroke-width="1.35"/>
<line x1="272" y1="164" x2="476" y2="164" class="tk-geom" stroke-width="1.4"/>
<path d="M 280 164 L 274 172 M 296 164 L 290 172 M 312 164 L 306 172 M 328 164 L 322 172 M 344 164 L 338 172 M 360 164 L 354 172 M 376 164 L 370 172 M 392 164 L 386 172 M 408 164 L 402 172 M 424 164 L 418 172 M 440 164 L 434 172 M 456 164 L 450 172 M 472 164 L 466 172" class="tk-geom" stroke-width="0.9"/>
<text x="322" y="138" text-anchor="middle" font-size="9" font-weight="600" class="tk-ink tk-halo">Mercury</text>
<line x1="364" y1="164" x2="296" y2="164" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-913)"/>
<text x="316" y="189" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f">S<tspan dy="2" font-size="7.5">sl</tspan></text>
<line x1="364" y1="164" x2="438" y2="164" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-913)"/>
<text x="424" y="153" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f">S<tspan dy="2" font-size="7.5">sa</tspan></text>
<line x1="364" y1="164" x2="404" y2="104" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-913)"/>
<text x="408" y="96" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-force-f tk-halo">S<tspan dy="2" font-size="7.5">la</tspan></text>
<path d="M 340 164 A 24 24 0 0 1 378 144" class="tk-geom" stroke-width="1.15"/>
<text x="357" y="137" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
</svg>
<figcaption><strong>Fig. 9.16 (NCERT):</strong> Equilibrium at the contact line ($S_{la}\\cos\\theta + S_{sl} = S_{sa}$): <em>(a)</em> acute wetting $\\theta \\lt 90^\\circ$; <em>(b)</em> obtuse non-wetting $\\theta \\gt 90^\\circ$.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Young's Equation:</strong> Balancing horizontal interfacial tension components ($S_{la}$ liquid–air, $S_{sa}$ solid–air, $S_{sl}$ solid–liquid) at the contact line:</p>
</div>

$$S_{la}\\cos\\theta + S_{sl} = S_{sa} \\implies \\boxed{\\cos\\theta = \\frac{S_{sa} - S_{sl}}{S_{la}}}$$

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Case</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Interfacial Tensions &amp; Forces</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Meniscus &amp; Capillarity</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Acute ($\\theta \\lt 90^\\circ$)<br><span class="text-xs font-normal text-slate-500 dark:text-slate-400">Water–glass</span></td>
<td class="px-3 py-2">$S_{sl} \\lt S_{sa}$ (Adhesion $\\gt$ Cohesion)</td>
<td class="px-3 py-2">Concave meniscus, wets solid, capillary rise</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Obtuse ($\\theta \\gt 90^\\circ$)<br><span class="text-xs font-normal text-slate-500 dark:text-slate-400">Mercury–glass</span></td>
<td class="px-3 py-2">$S_{sl} \\gt S_{sa}$ (Cohesion $\\gt$ Adhesion)</td>
<td class="px-3 py-2">Convex meniscus, does not wet solid, capillary depression</td>
</tr>
</tbody>
</table>
</div>`,
  },

  {
    id: 'xi-9-not-18',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.4 Drops and Bubbles — Excess Pressure',
    sourceBadge: 'NCERT §9.6.4 · Board Derivation',
    pyqTag: 'NCERT Fig. 9.17 • Drops & Soap Bubbles',
    content: `<div class="c11-notes-lines">
<p><strong>Curved Surface Principle:</strong> Pressure inside the concave side of a curved liquid–air interface is always higher than pressure on the convex side.</p>
</div>

<section class="c11-inline-deriv" id="deriv-excess-pressure">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Excess Pressure Inside Drop &amp; Soap Bubble</span>
</div>
<p><em>Consider a spherical liquid drop of radius $r$ with internal pressure $P_i$ and outside pressure $P_o$ ($P_i \\gt P_o$).</em></p>
<figure class="c11-tikz-card" id="fig-9-14-excess-pressure">
<svg class="c11-tikz-svg" viewBox="0 0 500 220" width="100%" role="img" aria-label="NCERT side-by-side panels of spherical liquid drop of radius r with 1 free surface (left, Pi - Po = 2S/r) and hollow sky-cyan soap bubble shell with 2 free surfaces (right, Pi - Po = 4S/r)">
<defs>
<linearGradient id="tk-wg-914" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-914" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-914" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="206" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(a) Liquid Drop (1 Free Surface)</text>
<circle cx="122" cy="112" r="52" class="tk-geom-dashed" stroke-width="1.15"/>
<circle cx="122" cy="112" r="39" fill="url(#tk-wg-914)" stroke="none"/>
<circle cx="122" cy="112" r="39" class="tk-water-line" stroke-width="1.4"/>
<line x1="122" y1="112" x2="152" y2="87" class="tk-vel" stroke-width="1.4" marker-end="url(#tk-v-914)"/>
<text x="139" y="108" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">r</text>
<line x1="152" y1="87" x2="162" y2="79" class="tk-vel" stroke-width="1.25" marker-end="url(#tk-v-914)"/>
<text x="167" y="74" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">Δr</text>
<line x1="122" y1="73" x2="122" y2="54" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<line x1="83" y1="112" x2="64" y2="112" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<line x1="161" y1="112" x2="180" y2="112" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<line x1="122" y1="151" x2="122" y2="170" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<text x="108" y="130" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2" font-size="7.5">i</tspan></text>
<text x="58" y="72" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-muted">P<tspan dy="2" font-size="7.5">o</tspan></text>
<text x="125" y="198" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">P<tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> − P</tspan><tspan dy="2" font-size="7.5">o</tspan><tspan dy="-2"> = 2S / r</tspan></text>
<text x="375" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) Soap Bubble (2 Free Surfaces)</text>
<circle cx="372" cy="112" r="45.5" fill="none" stroke="rgba(2,132,199,0.24)" stroke-width="11"/>
<circle cx="372" cy="112" r="51" class="tk-water-line" stroke-width="1.35"/>
<circle cx="372" cy="112" r="40" class="tk-water-line" stroke-width="1.25"/>
<line x1="372" y1="112" x2="400" y2="84" class="tk-vel" stroke-width="1.4" marker-end="url(#tk-v-914)"/>
<text x="387" y="106" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">r</text>
<line x1="372" y1="68" x2="372" y2="48" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<line x1="328" y1="112" x2="308" y2="112" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<line x1="416" y1="112" x2="436" y2="112" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<line x1="372" y1="156" x2="372" y2="176" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-914)"/>
<text x="357" y="128" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2" font-size="7.5">i</tspan></text>
<text x="304" y="72" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-muted">P<tspan dy="2" font-size="7.5">o</tspan></text>
<line x1="415" y1="84" x2="432" y2="68" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="435" y="65" text-anchor="start" font-size="8.5" font-weight="600" class="tk-muted">2 interfaces</text>
<text x="375" y="198" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">2 surfaces → P<tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> − P</tspan><tspan dy="2" font-size="7.5">o</tspan><tspan dy="-2"> = 4S / r</tspan></text>
</svg>
<figcaption><strong>Fig. 9.17:</strong> Equilibrium between outward excess pressure and surface tension across <em>(a)</em> a liquid drop ($1$ interface) and <em>(b)</em> a soap bubble ($2$ interfaces).</figcaption>
</figure>
<p>Suppose the drop grows isothermally from radius $r$ to $r + \\Delta r$:</p>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Area increase (neglecting $(\\Delta r)^2$):</span><span class="c11-decl-math">$\\Delta A = 4\\pi(r + \\Delta r)^2 - 4\\pi r^2 \\approx 8\\pi r\\,\\Delta r$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Surface energy gained:</span><span class="c11-decl-math">$\\Delta U = S\\,\\Delta A = 8\\pi r S\\,\\Delta r$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Work done by excess pressure:</span><span class="c11-decl-math">$W = (P_i - P_o)(4\\pi r^2)\\,\\Delta r$</span></div>
</div>
<p>Equating work done to surface energy ($W = \\Delta U$):</p>
$$(P_i - P_o)(4\\pi r^2)\\,\\Delta r = 8\\pi r S\\,\\Delta r$$
$$\\boxed{P_i - P_o = \\frac{2S}{r}} \\quad (\\text{Liquid drop in air / Air bubble inside liquid})$$
<p>For a soap bubble in air (2 free surfaces, $\\Delta A = 16\\pi r\\,\\Delta r$):</p>
$$\\boxed{P_i - P_o = \\frac{4S}{r}} \\quad (\\text{Soap bubble in air})$$
<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Submerged Air Bubble vs. Soap Bubble</div>
<p>An air bubble submerged inside water has only 1 liquid–air interface ($P_i - P_o = \\dfrac{2S}{r}$), whereas a soap bubble in air has 2 interfaces ($P_i - P_o = \\dfrac{4S}{r}$).</p>
</div>
</section>`,
  },

  {
    id: 'xi-9-not-19',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.5 Capillary Rise — Ascent Formula',
    sourceBadge: 'NCERT §9.6.5 · 5-Mark Board Derivation',
    pyqTag: "NCERT Fig. 9.21 • Jurin's Law",
    content: `<div class="c11-notes-lines">
<p><strong>Capillarity:</strong> Rise or depression of a liquid inside a narrow bore capillary tube of radius $a$ due to pressure difference across its curved meniscus.</p>
</div>

<section class="c11-inline-deriv" id="deriv-capillary-rise">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Capillary Rise (NCERT Fig. 9.21)</span>
</div>
<p><em>Consider a glass capillary of radius $a$ dipped in a wetting liquid ($\\theta \\lt 90^\\circ$, density $\\rho$, surface tension $S$); liquid rises to height $h$ with a spherical concave meniscus of radius $r$.</em></p>
<figure class="c11-tikz-card" id="fig-9-15-capillary-rise">
<svg class="c11-tikz-svg" viewBox="0 0 500 248" width="100%" role="img" aria-label="NCERT Fig. 9.21 capillary rise h with continuous sky-blue water column inside glass capillary of bore radius a, marking Pa above and Pi below the meniscus, plus exact meniscus triangle geometry cos θ = a / r">
<defs>
<linearGradient id="tk-wg-915" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-v-915" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="298" y1="14" x2="298" y2="236" class="tk-geom-dashed" stroke-width="1"/>
<rect x="42" y="166" width="232" height="56" fill="url(#tk-wg-915)" stroke="none"/>
<path d="M 145 78 Q 159 92 173 78 V 202 H 145 Z" fill="url(#tk-wg-915)" stroke="none"/>
<polyline points="42,74 42,222 274,222 274,74" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<line x1="42" y1="166" x2="144" y2="166" class="tk-water-line" stroke-width="1.4"/>
<line x1="174" y1="166" x2="274" y2="166" class="tk-water-line" stroke-width="1.4"/>
<line x1="144" y1="28" x2="144" y2="202" class="tk-geom" stroke-width="1.35"/>
<line x1="174" y1="28" x2="174" y2="202" class="tk-geom" stroke-width="1.35"/>
<path d="M 144 78 Q 159 92 174 78" class="tk-water-line" stroke-width="1.6"/>
<line x1="92" y1="85" x2="159" y2="85" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="92" y1="166" x2="144" y2="166" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="98" y1="88" x2="98" y2="163" class="tk-vel" stroke-width="1.45" marker-start="url(#tk-v-915)" marker-end="url(#tk-v-915)"/>
<text x="91" y="130" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">h</text>
<circle cx="159" cy="75" r="2.4" class="tk-ink"/>
<line x1="162" y1="74" x2="188" y2="61" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="191" y="63" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2" font-size="7.5">a</tspan></text>
<circle cx="159" cy="92" r="2.4" class="tk-vel-f"/>
<line x1="162" y1="92" x2="188" y2="92" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="191" y="95" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">P<tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2" font-style="normal" class="tk-muted"> (= P</tspan><tspan dy="2" font-size="7.5" font-style="normal" class="tk-muted">a</tspan><tspan dy="-2" font-style="normal" class="tk-muted"> − 2S/r)</tspan></text>
<circle cx="222" cy="166" r="2.4" class="tk-ink"/>
<text x="222" y="156" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2" font-size="7.5">o</tspan><tspan dy="-2" font-style="normal" class="tk-muted"> (= P</tspan><tspan dy="2" font-size="7.5" font-style="normal" class="tk-muted">a</tspan><tspan dy="-2" font-style="normal" class="tk-muted">)</tspan></text>
<line x1="146" y1="210" x2="172" y2="210" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-v-915)" marker-end="url(#tk-v-915)"/>
<text x="159" y="236" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-muted">Bore radius <tspan font-style="italic" font-weight="700" class="tk-vel-f">a</tspan></text>
<text x="400" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Meniscus Geometry</text>
<path d="M 342 100 A 75.29 75.29 0 0 0 458 100 V 196 H 342 Z" fill="url(#tk-wg-915)" stroke="none"/>
<line x1="342" y1="88" x2="342" y2="196" class="tk-geom" stroke-width="1.4"/>
<line x1="458" y1="88" x2="458" y2="196" class="tk-geom" stroke-width="1.4"/>
<path d="M 342 100 A 75.29 75.29 0 0 0 458 100" class="tk-water-line" stroke-width="1.6"/>
<circle cx="400" cy="52" r="2.6" class="tk-ink"/>
<text x="400" y="44" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">O</text>
<line x1="400" y1="52" x2="400" y2="100" class="tk-geom-dashed" stroke-width="1"/>
<line x1="400" y1="100" x2="458" y2="100" class="tk-vel" stroke-width="1.45"/>
<polyline points="400,92 408,92 408,100" class="tk-geom" stroke-width="1.05"/>
<text x="429" y="114" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">a</text>
<line x1="400" y1="52" x2="458" y2="100" class="tk-vel" stroke-width="1.5" marker-end="url(#tk-v-915)"/>
<text x="434" y="71" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">r</text>
<path d="M 434 100 A 24 24 0 0 1 439.5 84.7" class="tk-geom" stroke-width="1.1"/>
<text x="430" y="95" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
<line x1="458" y1="100" x2="428" y2="136" class="tk-geom-dashed" stroke-width="1.1"/>
<polyline points="452.6,95.5 448.1,100.9 453.5,105.4" class="tk-geom" stroke-width="1"/>
<path d="M 445.2 115.4 A 20 20 0 0 0 458 120" class="tk-geom" stroke-width="1.1"/>
<text x="447" y="131" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
<text x="400" y="226" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">cos θ = a / r</text>
</svg>
<figcaption><strong>Fig. 9.21 (NCERT):</strong> <em>Left:</em> Continuous liquid rise $h$ in a tube of bore radius $a$; <em>Right:</em> Enlarged meniscus right-triangle geometry showing $\\cos\\theta = a / r$.</figcaption>
</figure>
<p>From the enlarged meniscus triangle geometry:</p>
$$\\cos\\theta = \\frac{a}{r} \\implies r = a\\sec\\theta$$
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Pressure difference across concave meniscus:</span><span class="c11-decl-math">$P_i - P_o = \\dfrac{2S}{r} = \\dfrac{2S}{a\\sec\\theta} = \\dfrac{2S\\cos\\theta}{a}$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Hydrostatic pressure of column $h$:</span><span class="c11-decl-math">$P_o - P_i = h\\rho g$</span></div>
</div>
<p>Equating both pressure expressions:</p>
$$h\\rho g = \\frac{2S\\cos\\theta}{a} \\implies \\boxed{h = \\frac{2S\\cos\\theta}{\\rho g a}}$$
<div class="c11-notes-lines">
<p><strong>Jurin's Law:</strong> $h \\cdot a = \\text{constant} \\implies h \\propto \\dfrac{1}{a}$ (narrower capillary produces greater rise).</p>
<p><strong>Capillary Depression:</strong> For mercury in glass ($\\theta \\gt 90^\\circ$), $\\cos\\theta \\lt 0 \\implies h \\lt 0$ (meniscus drops below outer surface).</p>
<p><strong>Tube of Insufficient Length ($l \\lt h$):</strong> Liquid rises to the top rim and stops without overflowing; its meniscus flattens to larger radius $r'$ satisfying $l\\, r' = h\\, r$.</p>
</div>
</section>`,
  },

  {
    id: 'xi-9-not-20',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: 'Formula Sheet: Complete Ch 9 Formulas, SI Units & Dimensions',
    sourceBadge: 'NCERT §9.1–9.6.5 · Complete Summary',
    pyqTag: 'High-Yield Formula & Dimensional Reference',
    content: `<p>Quick revision sheet covering every rationalised formula, SI unit, and dimensional formula across <strong>Sections 9.1–9.6.5</strong>:</p>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Concept</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Dimensions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Hydrostatic Pressure</td>
<td class="px-3 py-2">$P = P_a + \\rho g h$</td>
<td class="px-3 py-2">$\\text{Pa}$ ($\\text{N m}^{-2}$)</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Hydraulic Lift</td>
<td class="px-3 py-2">$F_2 = \\left(\\dfrac{A_2}{A_1}\\right) F_1$</td>
<td class="px-3 py-2">$\\text{N}$</td>
<td class="px-3 py-2">$[MLT^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Continuity Equation</td>
<td class="px-3 py-2">$A_1 v_1 = A_2 v_2$</td>
<td class="px-3 py-2">$\\text{m}^3\\text{ s}^{-1}$ (flux)</td>
<td class="px-3 py-2">$[L^3 T^{-1}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Bernoulli's Theorem</td>
<td class="px-3 py-2">$P + \\dfrac{1}{2}\\rho v^2 + \\rho g h = \\text{const.}$</td>
<td class="px-3 py-2">$\\text{Pa}$ (or $\\text{J m}^{-3}$)</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Torricelli's Efflux Speed</td>
<td class="px-3 py-2">$v = \\sqrt{2gh}$</td>
<td class="px-3 py-2">$\\text{m s}^{-1}$</td>
<td class="px-3 py-2">$[LT^{-1}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Viscous Force &amp; Coefficient</td>
<td class="px-3 py-2">$F = \\eta A \\dfrac{dv}{dx}$</td>
<td class="px-3 py-2">$\\eta:\\ \\text{Pa}\\cdot\\text{s}$</td>
<td class="px-3 py-2">$[ML^{-1}T^{-1}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Stokes' Law &amp; Terminal Velocity</td>
<td class="px-3 py-2">$F_v = 6\\pi\\eta a v,\\quad v_t = \\dfrac{2a^2(\\rho - \\sigma)g}{9\\eta}$</td>
<td class="px-3 py-2">$\\text{m s}^{-1}$</td>
<td class="px-3 py-2">$[LT^{-1}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Surface Tension / Energy</td>
<td class="px-3 py-2">$S = \\dfrac{F}{l} = \\dfrac{\\Delta U}{\\Delta A}$</td>
<td class="px-3 py-2">$\\text{N m}^{-1}$ or $\\text{J m}^{-2}$</td>
<td class="px-3 py-2">$[MT^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Excess Pressure</td>
<td class="px-3 py-2">$P_i - P_o = \\dfrac{2S}{r}$ (drop / air bubble), $\\dfrac{4S}{r}$ (soap bubble)</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Capillary Rise</td>
<td class="px-3 py-2">$h = \\dfrac{2S\\cos\\theta}{\\rho g a}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
</tbody>
</table>
</div>`,
  },
];
