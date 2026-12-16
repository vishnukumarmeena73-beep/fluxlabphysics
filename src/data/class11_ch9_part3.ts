import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 3 OF 3 — SECTIONS 9.6 THROUGH 9.6.5 (SURFACE TENSION & CAPILLARITY)
   LaTeX / TikZ Handout Short-Notes Format • CBSE / NCERT 2026–27 Rationalized
   (Strict Syllabus Lock: Ends at 9.6.5 Capillary Rise; NO 9.6.6 Detergents)
   ============================================================================ */

export const CLASS11_CH9_PART3_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-14',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6 Surface Tension, Cohesive & Adhesive Forces',
    sourceBadge: 'NCERT §9.6 · Part 3 of 3',
    pyqTag: 'Definition, Dimensions & Temperature Trap',
    content: `- **Surface Tension:** Property by which a liquid free surface behaves like a stretched elastic membrane tending to acquire **minimum surface area** (explains spherical small raindrops).
- **Molecular Forces:**
  1. **Cohesive Force:** Attraction between molecules of the *same* substance (e.g., water–water, mercury–mercury).
  2. **Adhesive Force:** Attraction between molecules of *different* substances (e.g., water–glass).
- **Quantitative Definition ($S$):** Tangential force per unit length acting perpendicular to an imaginary line drawn on the free liquid surface:

$$\\boxed{S = \\frac{F}{l}}$$

- **SI Unit:** $\\text{N m}^{-1}$ (or $\\text{J m}^{-2}$) &nbsp;&bull;&nbsp; **Dimensions:** $[M^1 L^0 T^{-2}] = [M T^{-2}]$ &nbsp;&bull;&nbsp; **Nature:** Scalar.

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Effect of Temperature &amp; Impurities</div>
<ul>
<li><strong>Temperature:</strong> $S$ <strong>decreases</strong> with increasing temperature and vanishes at the <strong>critical temperature</strong>.</li>
<li><strong>Soluble Impurities:</strong> Highly soluble solutes (e.g., $\\text{NaCl}$) slightly <strong>increase</strong> $S$; sparingly soluble solutes (e.g., soap, phenol) <strong>decrease</strong> $S$.</li>
</ul>
</div>`,
  },

  {
    id: 'xi-9-not-15',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.1 Surface Energy & Molecular Origin',
    sourceBadge: 'NCERT §9.6.1 · Part 3 of 3',
    pyqTag: 'Molecular Sphere of Influence',
    content: `<figure class="c11-tikz-card" id="fig-9-11-molecular-st">
<svg class="c11-tikz-svg" viewBox="0 0 440 225" width="100%" role="img" aria-label="TikZ beaker diagram comparing bulk molecule A with zero net force and surface molecule B experiencing a net downward cohesive pull">
<defs>
<marker id="tk-arr-911" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<polyline points="88,42 88,208 352,208 352,42" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<line x1="88" y1="84" x2="352" y2="84" class="tk-geom" stroke-width="1.3"/>
<text x="360" y="87" text-anchor="start" font-size="9.5" font-weight="600" class="tk-muted">Free Surface</text>
<line x1="92" y1="104" x2="348" y2="104" class="tk-liq" stroke-width="1"/>
<line x1="92" y1="126" x2="348" y2="126" class="tk-liq" stroke-width="1"/>
<line x1="92" y1="148" x2="348" y2="148" class="tk-liq" stroke-width="1"/>
<line x1="92" y1="170" x2="348" y2="170" class="tk-liq" stroke-width="1"/>
<line x1="92" y1="192" x2="348" y2="192" class="tk-liq" stroke-width="1"/>
<circle cx="156" cy="148" r="32" class="tk-geom-dashed" stroke-width="1.05"/>
<circle cx="156" cy="148" r="3.6" class="tk-ink"/>
<text x="142" y="138" text-anchor="end" font-size="10.5" font-weight="700" class="tk-ink tk-halo">A</text>
<line x1="163" y1="148" x2="184" y2="148" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="149" y1="148" x2="128" y2="148" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="156" y1="141" x2="156" y2="120" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="156" y1="155" x2="156" y2="176" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="161" y1="143" x2="175" y2="129" class="tk-cyan" stroke-width="1.1" marker-end="url(#tk-arr-911)"/>
<line x1="151" y1="143" x2="137" y2="129" class="tk-cyan" stroke-width="1.1" marker-end="url(#tk-arr-911)"/>
<line x1="161" y1="153" x2="175" y2="167" class="tk-cyan" stroke-width="1.1" marker-end="url(#tk-arr-911)"/>
<line x1="151" y1="153" x2="137" y2="167" class="tk-cyan" stroke-width="1.1" marker-end="url(#tk-arr-911)"/>
<text x="156" y="196" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="2" font-size="7.5">net</tspan><tspan dy="-2"> = 0</tspan></text>
<circle cx="278" cy="84" r="32" class="tk-geom-dashed" stroke-width="1.05"/>
<circle cx="278" cy="84" r="3.6" class="tk-ink"/>
<text x="278" y="74" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink tk-halo">B</text>
<line x1="285" y1="87" x2="305" y2="95" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="271" y1="87" x2="251" y2="95" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="283" y1="90" x2="296" y2="108" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="273" y1="90" x2="260" y2="108" class="tk-cyan" stroke-width="1.2" marker-end="url(#tk-arr-911)"/>
<line x1="278" y1="91" x2="278" y2="138" class="tk-cyan" stroke-width="1.8" marker-end="url(#tk-arr-911)"/>
<text x="278" y="154" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="2" font-size="7.5">net</tspan><tspan dy="-2" font-style="normal"> (downward)</tspan></text>
<line x1="299" y1="59" x2="318" y2="41" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="322" y="38" text-anchor="start" font-size="9" font-weight="600" class="tk-muted">Sphere of influence</text>
</svg>
<figcaption><strong>Fig. 9.11:</strong> Cohesive forces cancel at interior molecule $A$ ($F_{\\text{net}} = 0$), whereas surface molecule $B$ feels a net inward pull.</figcaption>
</figure>

- **Bulk Molecule ($A$):** Surrounded symmetrically by neighbouring liquid molecules on all sides $\\implies$ net cohesive force $F_{\\text{net}} = 0$.
- **Surface Molecule ($B$):** Lower hemisphere attracts it strongly while upper vapour/air hemisphere exerts negligible pull $\\implies$ net **downward cohesive force**.
- **Origin of Surface Energy:** Positive work must be done against inward cohesive forces to bring a molecule from bulk to surface; this work stays stored as extra potential energy (**surface energy**).
- **Surface Energy Density:** Extra potential energy stored per unit area of the free surface:

$$\\text{Surface Energy Density} = \\frac{\\Delta U}{\\Delta A}$$`,
  },

  {
    id: 'xi-9-not-16',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.2 Relation Between Surface Energy & Surface Tension',
    sourceBadge: 'NCERT §9.6.2 · Board Derivation',
    pyqTag: 'Always-Open Derivation • 2 Free Surfaces',
    content: `<section class="c11-inline-deriv" id="deriv-surface-energy">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Surface Energy = Surface Tension</span>
</div>
<p><strong>Setup:</strong> Consider a liquid film stretched on a horizontal U-shaped wire frame with a movable slider bar of length $l$.</p>
<figure class="c11-tikz-card" id="fig-9-12-surface-energy">
<svg class="c11-tikz-svg" viewBox="0 0 460 190" width="100%" role="img" aria-label="TikZ U-shaped wire frame with movable slider of length l pulled by external force F across distance d against restoring force 2Sl">
<defs>
<marker id="tk-arr-912" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<rect x="76" y="52" width="138" height="94" class="tk-prism-side" stroke="none"/>
<rect x="214" y="52" width="76" height="94" class="tk-prism-face" stroke="none"/>
<polyline points="344,52 76,52 76,146 344,146" class="tk-geom" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="214" y1="47" x2="214" y2="151" class="tk-geom-dashed" stroke-width="1.35"/>
<line x1="290" y1="45" x2="290" y2="153" class="tk-geom" stroke-width="2.6"/>
<line x1="56" y1="55" x2="56" y2="143" class="tk-cyan" stroke-width="1.35" marker-start="url(#tk-arr-912)" marker-end="url(#tk-arr-912)"/>
<text x="47" y="102" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">l</text>
<line x1="214" y1="30" x2="214" y2="44" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="290" y1="30" x2="290" y2="43" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="217" y1="34" x2="287" y2="34" class="tk-cyan" stroke-width="1.35" marker-start="url(#tk-arr-912)" marker-end="url(#tk-arr-912)"/>
<text x="252" y="23" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">d</text>
<text x="145" y="96" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-muted">Liquid Film</text>
<text x="145" y="110" text-anchor="middle" font-size="8.5" font-weight="600" class="tk-muted">(2 free surfaces)</text>
<line x1="286" y1="99" x2="232" y2="99" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-912)"/>
<text x="259" y="88" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">2Sl</text>
<line x1="294" y1="99" x2="368" y2="99" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-912)"/>
<text x="376" y="103" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">F</text>
<text x="252" y="168" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">ΔA = 2ld</text>
</svg>
<figcaption><strong>Fig. 9.12:</strong> Stretching a two-surface liquid film of width $l$ across small displacement $d$ requires force $F = 2Sl$.</figcaption>
</figure>
<p>Pull the slider bar slowly (isothermally) by a small distance $d$ using external force $F$:</p>
<ol>
<li>Because the liquid film has <strong>2 free surfaces</strong> (top and bottom), total increase in surface area: $\\Delta A = 2(l \\cdot d) = 2ld$</li>
<li>Work done by the external force (stored as surface energy $\\Delta U$): $W = F \\cdot d = \\Delta U$</li>
<li>Surface energy per unit area ($S$): $S = \\dfrac{\\Delta U}{\\Delta A} = \\dfrac{F \\cdot d}{2ld}$</li>
</ol>
$$\\boxed{S = \\frac{F}{2l} = \\frac{\\Delta U}{\\Delta A}}$$
<ul>
<li><strong>Result:</strong> Surface tension is numerically equal to <strong>surface energy per unit area</strong> (for 2 film surfaces $F = 2Sl$; for a single surface $F = Sl$).</li>
</ul>
</section>`,
  },

  {
    id: 'xi-9-not-17',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.6.3 Angle of Contact (Wetting vs. Non-Wetting)',
    sourceBadge: 'NCERT §9.6.3 · Part 3 of 3',
    pyqTag: "Young's Equation • Acute vs. Obtuse Table",
    content: `- **Definition:** Angle $\\theta$ between the tangent to the liquid surface at the point of contact and the solid surface **inside the liquid**.

<figure class="c11-tikz-card" id="fig-9-13-angle-of-contact">
<svg class="c11-tikz-svg" viewBox="0 0 500 220" width="100%" role="img" aria-label="TikZ side-by-side panels showing acute angle of contact for wetting water on glass and obtuse angle of contact for non-wetting mercury on glass">
<defs>
<marker id="tk-arr-913" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="206" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(a) Wetting (Water–Glass, θ &lt; 90°)</text>
<line x1="24" y1="164" x2="226" y2="164" class="tk-geom" stroke-width="1.4"/>
<path d="M 32 164 L 26 172 M 48 164 L 42 172 M 64 164 L 58 172 M 80 164 L 74 172 M 96 164 L 90 172 M 112 164 L 106 172 M 128 164 L 122 172 M 144 164 L 138 172 M 160 164 L 154 172 M 176 164 L 170 172 M 192 164 L 186 172 M 208 164 L 202 172 M 222 164 L 216 172" class="tk-geom" stroke-width="0.9"/>
<path d="M 34 164 C 34 114 96 112 128 164 Z" class="tk-prism-side" stroke-width="1.35"/>
<text x="72" y="149" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">Liquid</text>
<line x1="128" y1="164" x2="64" y2="164" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-913)"/>
<text x="78" y="189" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">S<tspan dy="2" font-size="7.5">sl</tspan></text>
<line x1="128" y1="164" x2="202" y2="164" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-913)"/>
<text x="190" y="153" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">S<tspan dy="2" font-size="7.5">sa</tspan></text>
<line x1="128" y1="164" x2="88" y2="104" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-913)"/>
<text x="86" y="95" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">S<tspan dy="2" font-size="7.5">la</tspan></text>
<path d="M 104 164 A 24 24 0 0 1 114 144" class="tk-geom" stroke-width="1.15"/>
<text x="103" y="152" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
<text x="375" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) Non-Wetting (Mercury–Glass, θ &gt; 90°)</text>
<line x1="272" y1="164" x2="476" y2="164" class="tk-geom" stroke-width="1.4"/>
<path d="M 280 164 L 274 172 M 296 164 L 290 172 M 312 164 L 306 172 M 328 164 L 322 172 M 344 164 L 338 172 M 360 164 L 354 172 M 376 164 L 370 172 M 392 164 L 386 172 M 408 164 L 402 172 M 424 164 L 418 172 M 440 164 L 434 172 M 456 164 L 450 172 M 472 164 L 466 172" class="tk-geom" stroke-width="0.9"/>
<path d="M 294 164 C 272 104 406 96 364 164 Z" class="tk-prism-face" stroke-width="1.35"/>
<text x="322" y="138" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">Mercury</text>
<line x1="364" y1="164" x2="296" y2="164" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-913)"/>
<text x="316" y="189" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">S<tspan dy="2" font-size="7.5">sl</tspan></text>
<line x1="364" y1="164" x2="438" y2="164" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-913)"/>
<text x="424" y="153" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">S<tspan dy="2" font-size="7.5">sa</tspan></text>
<line x1="364" y1="164" x2="404" y2="104" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-913)"/>
<text x="408" y="96" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">S<tspan dy="2" font-size="7.5">la</tspan></text>
<path d="M 340 164 A 24 24 0 0 1 378 144" class="tk-geom" stroke-width="1.15"/>
<text x="357" y="137" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
</svg>
<figcaption><strong>Fig. 9.13:</strong> Interfacial tension balance ($S_{la}\\cos\\theta + S_{sl} = S_{sa}$): <em>(a)</em> acute wetting $\\theta \\lt 90^\\circ$; <em>(b)</em> obtuse non-wetting $\\theta \\gt 90^\\circ$.</figcaption>
</figure>

- **Young's Equation (Horizontal Balance at Contact Line):** Let $S_{la}$, $S_{sa}$, and $S_{sl}$ denote liquid–air, solid–air, and solid–liquid tensions:

$$S_{la}\\cos\\theta + S_{sl} = S_{sa} \\implies \\boxed{\\cos\\theta = \\frac{S_{sa} - S_{sl}}{S_{la}}}$$

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Case</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Interfacial Tension &amp; Forces</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Meniscus &amp; Capillarity</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Acute ($\\theta \\lt 90^\\circ$)<br><span class="text-xs font-normal text-slate-500 dark:text-slate-400">Water–glass</span></td>
<td class="px-3 py-2">$S_{sl} \\lt S_{sa}$ (Adhesion $\\gt$ Cohesion)</td>
<td class="px-3 py-2"><strong>Concave</strong> meniscus, <strong>wets</strong> solid, <strong>capillary rise</strong></td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Obtuse ($\\theta \\gt 90^\\circ$)<br><span class="text-xs font-normal text-slate-500 dark:text-slate-400">Mercury–glass</span></td>
<td class="px-3 py-2">$S_{sl} \\gt S_{sa}$ (Cohesion $\\gt$ Adhesion)</td>
<td class="px-3 py-2"><strong>Convex</strong> meniscus, <strong>does not wet</strong> solid, <strong>capillary depression</strong></td>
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
    pyqTag: 'Always-Open Derivation • Virtual Work',
    content: `- **Curved Meniscus Rule:** Pressure on the **concave** side of a curved fluid surface always exceeds pressure on the **convex** side.

<section class="c11-inline-deriv" id="deriv-excess-pressure">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Excess Pressure Inside Drop &amp; Soap Bubble</span>
</div>
<p><strong>Setup:</strong> Spherical liquid drop of radius $R$ with internal pressure $P_i$ and outside pressure $P_o$ ($P_i \\gt P_o$).</p>
<figure class="c11-tikz-card" id="fig-9-14-excess-pressure">
<svg class="c11-tikz-svg" viewBox="0 0 500 220" width="100%" role="img" aria-label="TikZ panels showing virtual expansion ΔR of a liquid drop with 1 free surface (left, ΔP = 2S/R) and a hollow soap bubble with 2 free surfaces (right, ΔP = 4S/R)">
<defs>
<marker id="tk-arr-914" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="206" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(a) Liquid Drop (1 Free Surface)</text>
<circle cx="122" cy="112" r="52" class="tk-geom-dashed" stroke-width="1.15"/>
<circle cx="122" cy="112" r="39" class="tk-prism-side" stroke-width="1.35"/>
<line x1="122" y1="112" x2="152" y2="87" class="tk-cyan" stroke-width="1.35" marker-end="url(#tk-arr-914)"/>
<text x="139" y="108" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">R</text>
<line x1="152" y1="87" x2="162" y2="79" class="tk-cyan" stroke-width="1.25" marker-end="url(#tk-arr-914)"/>
<text x="167" y="74" text-anchor="start" font-size="9" font-weight="700" font-style="italic" class="tk-ink tk-halo">ΔR</text>
<line x1="122" y1="73" x2="122" y2="54" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<line x1="83" y1="112" x2="64" y2="112" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<line x1="161" y1="112" x2="180" y2="112" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<line x1="122" y1="151" x2="122" y2="170" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<text x="108" y="130" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2" font-size="7.5">i</tspan></text>
<text x="58" y="72" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-muted">P<tspan dy="2" font-size="7.5">o</tspan></text>
<text x="125" y="198" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">ΔP = 2S / R</text>
<text x="375" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) Soap Bubble (2 Free Surfaces)</text>
<circle cx="372" cy="112" r="45.5" fill="none" stroke="rgba(14,165,233,0.18)" stroke-width="11"/>
<circle cx="372" cy="112" r="51" class="tk-geom" stroke-width="1.35"/>
<circle cx="372" cy="112" r="40" class="tk-geom" stroke-width="1.25"/>
<line x1="372" y1="112" x2="400" y2="84" class="tk-cyan" stroke-width="1.35" marker-end="url(#tk-arr-914)"/>
<text x="387" y="106" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">R</text>
<line x1="372" y1="68" x2="372" y2="48" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<line x1="328" y1="112" x2="308" y2="112" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<line x1="416" y1="112" x2="436" y2="112" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<line x1="372" y1="156" x2="372" y2="176" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-914)"/>
<text x="357" y="128" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2" font-size="7.5">i</tspan></text>
<text x="304" y="72" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-muted">P<tspan dy="2" font-size="7.5">o</tspan></text>
<line x1="415" y1="84" x2="432" y2="68" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="435" y="65" text-anchor="start" font-size="8.5" font-weight="600" class="tk-muted">2 interfaces</text>
<text x="375" y="198" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">2 surfaces → ΔP = 4S / R</text>
</svg>
<figcaption><strong>Fig. 9.14:</strong> Equilibrium between outward excess pressure force and surface tension across <em>(a)</em> one liquid–air interface and <em>(b)</em> two bubble interfaces.</figcaption>
</figure>
<p>Imagine an isothermal virtual expansion from radius $R$ to $R + \\Delta R$:</p>
<ol>
<li>Increase in surface area (1 free surface, neglecting $(\\Delta R)^2$): $\\Delta A = 4\\pi(R + \\Delta R)^2 - 4\\pi R^2 \\approx 8\\pi R\\,\\Delta R$</li>
<li>Increase in surface energy: $\\Delta U = S\\,\\Delta A = 8\\pi R S\\,\\Delta R$</li>
<li>Work done by excess pressure $(P_i - P_o)$: $W = F\\,\\Delta R = (P_i - P_o)(4\\pi R^2)\\,\\Delta R$</li>
</ol>
<p>At equilibrium ($W = \\Delta U$):</p>
$$(P_i - P_o)(4\\pi R^2)\\,\\Delta R = 8\\pi R S\\,\\Delta R$$
$$\\boxed{\\Delta P = P_i - P_o = \\frac{2S}{R}} \\quad (\\text{Liquid drop in air / Air bubble inside liquid})$$
<p><strong>For a Soap Bubble in Air</strong> (2 free surfaces, $\\Delta A = 16\\pi R\\,\\Delta R$):</p>
$$\\boxed{\\Delta P = P_i - P_o = \\frac{4S}{R}} \\quad (\\text{Soap bubble in air})$$
<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Submerged Air Bubble vs. Soap Bubble</div>
<p>An <strong>air bubble inside water</strong> has only <strong>1</strong> liquid–air interface ($\\Delta P = \\dfrac{2S}{R}$), whereas a <strong>soap bubble in air</strong> has <strong>2</strong> free interfaces ($\\Delta P = \\dfrac{4S}{R}$).</p>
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
    pyqTag: "Always-Open Derivation • Jurin's Law",
    content: `- **Capillarity:** Rise or fall of a liquid inside a narrow bore tube (radius $r$) due to surface tension.

<section class="c11-inline-deriv" id="deriv-capillary-rise">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Capillary Rise (Ascent Formula)</span>
</div>
<p><strong>Setup:</strong> Dip a glass capillary of radius $r$ into a wetting liquid ($\\theta \\lt 90^\\circ$, density $\\rho$, surface tension $S$); liquid rises to height $h$ forming a concave meniscus of radius $R$.</p>
<figure class="c11-tikz-card" id="fig-9-15-capillary-rise">
<svg class="c11-tikz-svg" viewBox="0 0 500 245" width="100%" role="img" aria-label="TikZ diagram of capillary rise h with concave meniscus points A, B, C, D and enlarged meniscus triangle geometry cos theta equals r over R">
<defs>
<marker id="tk-arr-915" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="298" y1="14" x2="298" y2="232" class="tk-geom-dashed" stroke-width="1"/>
<polyline points="42,74 42,222 274,222 274,74" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<line x1="42" y1="166" x2="144" y2="166" class="tk-geom" stroke-width="1.3"/>
<line x1="174" y1="166" x2="274" y2="166" class="tk-geom" stroke-width="1.3"/>
<line x1="46" y1="184" x2="270" y2="184" class="tk-liq" stroke-width="1"/>
<line x1="46" y1="202" x2="270" y2="202" class="tk-liq" stroke-width="1"/>
<path d="M 145 78 Q 159 91 173 78 V 166 H 145 Z" class="tk-prism-side" stroke="none"/>
<line x1="144" y1="28" x2="144" y2="204" class="tk-geom" stroke-width="1.35"/>
<line x1="174" y1="28" x2="174" y2="204" class="tk-geom" stroke-width="1.35"/>
<path d="M 144 78 Q 159 92 174 78" class="tk-geom" stroke-width="1.45"/>
<line x1="92" y1="85" x2="159" y2="85" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="92" y1="166" x2="144" y2="166" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="98" y1="88" x2="98" y2="163" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-915)" marker-end="url(#tk-arr-915)"/>
<text x="91" y="130" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">h</text>
<circle cx="159" cy="75" r="2.4" class="tk-ink"/>
<line x1="162" y1="74" x2="188" y2="61" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="191" y="63" text-anchor="start" font-size="9.5" font-weight="700" class="tk-ink">A (P<tspan dy="2" font-size="7.5">a</tspan><tspan dy="-2">)</tspan></text>
<circle cx="159" cy="92" r="2.4" class="tk-cyan-f"/>
<line x1="162" y1="92" x2="188" y2="92" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="191" y="95" text-anchor="start" font-size="9.5" font-weight="700" class="tk-cyan-f">B (P<tspan dy="2" font-size="7.5">a</tspan><tspan dy="-2"> − 2S/R)</tspan></text>
<circle cx="159" cy="166" r="2.4" class="tk-ink"/>
<text x="159" y="159" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-ink tk-halo">C</text>
<circle cx="222" cy="166" r="2.4" class="tk-ink"/>
<text x="222" y="156" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-ink">D (P<tspan dy="2" font-size="7.5">a</tspan><tspan dy="-2">)</tspan></text>
<text x="159" y="236" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-muted">Tube radius r</text>
<text x="399" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Meniscus Geometry</text>
<line x1="354" y1="90" x2="354" y2="200" class="tk-geom" stroke-width="1.35"/>
<line x1="444" y1="90" x2="444" y2="200" class="tk-geom" stroke-width="1.35"/>
<path d="M 354 102 A 60 60 0 0 0 444 102" class="tk-geom" stroke-width="1.5"/>
<circle cx="399" cy="62" r="2.6" class="tk-ink"/>
<text x="399" y="54" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">O</text>
<line x1="399" y1="62" x2="399" y2="102" class="tk-geom-dashed" stroke-width="1"/>
<line x1="399" y1="102" x2="444" y2="102" class="tk-cyan" stroke-width="1.4"/>
<polyline points="399,95 406,95 406,102" class="tk-geom" stroke-width="1"/>
<text x="421" y="114" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">r</text>
<line x1="399" y1="62" x2="444" y2="102" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-915)"/>
<text x="426" y="79" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">R</text>
<line x1="444" y1="102" x2="419" y2="130" class="tk-geom-dashed" stroke-width="1.05"/>
<path d="M 432 115 A 16 16 0 0 0 444 118" class="tk-geom" stroke-width="1.1"/>
<text x="432" y="131" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">θ</text>
<text x="399" y="226" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">cos θ = r / R</text>
</svg>
<figcaption><strong>Fig. 9.15:</strong> <em>Left:</em> Capillary rise $h$ equating hydrostatic pressures ($P_C = P_D$); <em>Right:</em> Meniscus triangle relation $\\cos\\theta = r / R$.</figcaption>
</figure>
<p>From the enlarged meniscus triangle geometry:</p>
$$\\cos\\theta = \\frac{r}{R} \\implies R = \\frac{r}{\\cos\\theta}$$
<p>Hydrostatic pressures at points $A, B, C, D$:</p>
<ol>
<li>Just above meniscus ($A$): $P_A = P_a$</li>
<li>Just below concave meniscus ($B$): $P_B = P_a - \\dfrac{2S}{R}$</li>
<li>Inside tube at free-surface level ($C$, depth $h$ below $B$): $P_C = P_B + \\rho g h = P_a - \\dfrac{2S}{R} + \\rho g h$</li>
<li>Outside on flat free surface ($D$): $P_D = P_a$</li>
</ol>
<p>Equating pressures at the same horizontal level ($P_C = P_D$):</p>
$$P_a - \\frac{2S}{R} + \\rho g h = P_a \\implies \\rho g h = \\frac{2S}{R} = \\frac{2S\\cos\\theta}{r}$$
$$\\boxed{h = \\frac{2S\\cos\\theta}{r\\rho g}}$$
<ul>
<li><strong>Jurin's Law:</strong> $h \\cdot r = \\text{constant} \\implies h \\propto \\dfrac{1}{r}$ (narrower bore $\\implies$ greater capillary rise).</li>
<li><strong>Capillary Depression:</strong> For mercury in glass ($\\theta \\gt 90^\\circ$), $\\cos\\theta \\lt 0 \\implies h \\lt 0$ (level depresses inside tube).</li>
<li><strong>Tube of Insufficient Length ($l \\lt h$):</strong> Liquid rises to the top rim and stops <strong>without overflowing</strong>; its meniscus flattens to a larger radius $R'$ satisfying $l R' = h R = \\dfrac{2S}{\\rho g}$.</li>
</ul>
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
<td class="px-3 py-2">$\\Delta P = \\dfrac{2S}{R}$ (drop / air bubble), $\\dfrac{4S}{R}$ (soap bubble)</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Capillary Rise</td>
<td class="px-3 py-2">$h = \\dfrac{2S\\cos\\theta}{r\\rho g}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
</tbody>
</table>
</div>`,
  },
];

export const CLASS11_CH9_PART3_EXAMPLES_HTML = `<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 7 &bull; NCERT Ex 9.10 (Hemispherical Air Bubble at Capillary End)</div>
<p><strong>Problem:</strong> A glass capillary tube of diameter $2.00\\text{ mm}$ ($r = 1.00 \\times 10^{-3}\\text{ m}$) is dipped $h = 8.00\\text{ cm} = 0.08\\text{ m}$ in water ($S = 7.30 \\times 10^{-2}\\text{ N m}^{-1}$, $P_a = 1.01 \\times 10^5\\text{ Pa}$, $\\rho = 10^3\\text{ kg m}^{-3}$, $g = 9.80\\text{ m s}^{-2}$). Find air pressure needed inside the tube to blow a hemispherical bubble at its lower end.</p>
<ul>
<li><strong>Outside Pressure at Depth $h$:</strong> $P_o = P_a + \\rho g h = 1.01 \\times 10^5 + (10^3)(9.80)(0.08) = 1.01 \\times 10^5 + 784 = 1.01784 \\times 10^5\\text{ Pa}$</li>
<li><strong>Excess Pressure (1 free surface, $R = r$):</strong> $\\Delta P = \\dfrac{2S}{r} = \\dfrac{2 \\times 7.30 \\times 10^{-2}}{1.00 \\times 10^{-3}} = 146\\text{ Pa}$</li>
<li><strong>Required Pressure Inside Tube:</strong> $P_i = P_o + \\Delta P = 1.01784 \\times 10^5 + 146 \\approx \\mathbf{1.02 \\times 10^5\\text{ Pa}}$ &nbsp;(Excess over $P_a = 784 + 146 = \\mathbf{930\\text{ Pa}}$)</li>
</ul>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 8 &bull; CBSE PYQ (Capillary Rise of Water)</div>
<p><strong>Problem:</strong> Water rises in a glass capillary of radius $r = 0.25\\text{ mm} = 2.5 \\times 10^{-4}\\text{ m}$ ($S = 7.3 \\times 10^{-2}\\text{ N m}^{-1}$, $\\theta = 0^\\circ$, $\\rho = 10^3\\text{ kg m}^{-3}$, $g = 9.8\\text{ m s}^{-2}$). Find height $h$.</p>
<ul>
<li><strong>Ascent Formula:</strong> $h = \\dfrac{2S\\cos 0^\\circ}{r\\rho g} = \\dfrac{2 \\times 7.3 \\times 10^{-2}}{(2.5 \\times 10^{-4})(10^3)(9.8)} = 0.0596\\text{ m} = \\mathbf{5.96\\text{ cm}}$</li>
</ul>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 9 &bull; CBSE 3-Mark PYQ (Work Done Expanding a Soap Bubble)</div>
<p><strong>Problem:</strong> Calculate the work done in blowing a soap bubble from radius $r_1 = 2\\text{ cm}$ to $r_2 = 5\\text{ cm}$ ($S = 3.0 \\times 10^{-2}\\text{ N m}^{-1}$).</p>
<ul>
<li><strong>Increase in Surface Area (2 free surfaces):</strong> $\\Delta A = 2 \\times 4\\pi(r_2^2 - r_1^2) = 8\\pi(0.05^2 - 0.02^2) = 8\\pi(0.0021) \\approx 0.05278\\text{ m}^2$</li>
<li><strong>Work Done:</strong> $W = S\\,\\Delta A = (3.0 \\times 10^{-2})(0.05278) = \\mathbf{1.58 \\times 10^{-3}\\text{ J}}$</li>
</ul>
</div>`;

export const CLASS11_CH9_PART3_SELFCHECK_HTML = `<details class="c11-selfcheck-item">
<summary><span>Q7 (2M): Two small soap bubbles of unequal radii are connected through a hollow tube. Which bubble shrinks and which grows?</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans">Excess internal pressure is inversely proportional to radius ($\\Delta P = \\frac{4S}{R} \\propto \\frac{1}{R}$). Therefore the <strong>smaller bubble</strong> has higher internal pressure, pushing air through the tube into the larger bubble—causing the <strong>smaller bubble to shrink</strong> and the <strong>larger bubble to grow</strong>.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q8 (1M): What happens to water inside a dipped capillary tube if the entire setup is taken inside an artificial satellite (weightlessness, $g_{\\text{eff}} = 0$)?</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans">Since $h = \\frac{2S\\cos\\theta}{r\\rho g_{\\text{eff}}} \\to \\infty$, the water rises completely to the top rim of the capillary tube and <strong>stops there without overflowing</strong> as the meniscus flattens out.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q9 (A–R): Hot soup tastes noticeably better than cold soup (A), because higher temperature decreases surface tension $S$ so the liquid spreads evenly over a larger area of taste buds (R).</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans"><strong>Option (a): Both (A) and (R) are true, and (R) correctly explains (A).</strong> Lower surface tension allows hot soup to wet and cover the tongue much more effectively than cold soup.</div>
</details>`;
