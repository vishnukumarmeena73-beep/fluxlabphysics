import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 1 OF 3 — SECTIONS 9.1 THROUGH 9.2.4 (FLUID STATICS & PRESSURE)
   LaTeX / TikZ Handout Short-Notes Format • CBSE / NCERT 2026–27
   ============================================================================ */

export const CLASS11_CH9_PART1_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-1',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.1 Introduction: Fluids, Shear Stress & Density',
    sourceBadge: 'NCERT §9.1 · Part 1 of 3',
    pyqTag: 'Short Notes • Density & Static Equilibrium',
    content: `- **Fluid:** Substance that can flow (liquids & gases); offers practically **zero resistance to shearing stress** at rest.
- **Key property:** A fluid at rest always exerts force **normal (perpendicular)** to any surface in contact.
- **Compressibility:** Liquids are nearly incompressible ($\\rho \\approx \\text{const.}$); gases are highly compressible ($\\rho$ varies strongly with $P, T$).
- **Density ($\\rho$):** Mass per unit volume (Scalar; SI: $\\text{kg m}^{-3}$; Dimensions: $[ML^{-3}]$):

$$\\rho = \\frac{m}{V}$$

- **Relative Density (RD):** Dimensionless ratio comparing $\\rho$ to pure water at $4^\\circ\\text{C}$ ($\\rho_{\\text{water}} = 10^3\\text{ kg m}^{-3} = 1\\text{ g cm}^{-3}$):

$$\\text{RD} = \\frac{\\rho_{\\text{substance}}}{\\rho_{\\text{water at } 4^\\circ\\text{C}}}$$

<div class="c11-trap-box">
<div class="c11-callout-kicker">Unit Conversion Alert</div>
<p>Multiply relative density or CGS density ($\\text{g cm}^{-3}$) by $10^3$ to obtain SI density ($\\text{kg m}^{-3}$), e.g., $\\rho_{\\text{Hg}} = 13.6 \\times 10^3\\text{ kg m}^{-3}$.</p>
</div>`,
  },

  {
    id: 'xi-9-not-2',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2 Pressure: Definition, Scalar Nature & Dimensions',
    sourceBadge: 'NCERT §9.2 · Part 1 of 3',
    pyqTag: '1-Mark & 2-Mark Conceptual Key',
    content: `- **Definition:** Normal force exerted by a fluid per unit surface area:

$$P_{\\text{avg}} = \\frac{F}{A} \\qquad \\text{and at a point:} \\qquad P = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F}{\\Delta A}$$

- **Nature:** **Scalar quantity** — at a point inside a static fluid, pressure acts equally in all directions; only force $\\Delta\\vec{F} = P\\,\\Delta\\vec{A}$ carries direction along the chosen surface normal.
- **SI Unit:** $\\text{N m}^{-2}$ or **pascal ($\\text{Pa}$)** &nbsp;&bull;&nbsp; **Dimensions:** $[M^1 L^{-1} T^{-2}]$.
- **Mechanical consequence:** For fixed thrust $F$, decreasing contact area $A$ increases pressure $P = F/A$ (pins pierce; snowshoes prevent sinking).`,
  },

  {
    id: 'xi-9-not-3',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.2.1 Pascal's Law & Isotropic Fluid Pressure",
    sourceBadge: 'NCERT §9.2.1 · Board Derivation',
    pyqTag: 'Always-Open Derivation • Prismatic Element',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Law Statement</div>
<p><strong>Pascal's Law:</strong> Pressure in a fluid at rest is identical at all points at the same horizontal level (isotropic at a point).</p>
</div>

<section class="c11-inline-deriv" id="deriv-pascals-law">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Pascal's Law (Prismatic Element)</span>
</div>
<p><strong>Setup:</strong> Consider an infinitesimal right-angled prismatic fluid element $ABC\\text{-}DEF$ in a static fluid (gravity negligible).</p>
<figure class="c11-tikz-card" id="fig-9-1-pascal-prism">
<svg class="c11-tikz-svg" viewBox="0 0 460 250" width="100%" role="img" aria-label="TikZ-style diagram of prismatic fluid element ABC-DEF with normal cyan force vectors Fa, Fb, and Fc">
<defs>
<marker id="tk-arr-91" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<path d="M 34 50 H 180 M 235 50 H 426 M 34 86 H 136 M 310 86 H 426 M 34 126 H 78 M 348 126 H 426 M 34 166 H 138 M 348 166 H 426 M 34 218 H 196 M 310 218 H 426" class="tk-liq" stroke-width="1"/>
<polygon points="158,78 204,52 338,152 292,178" class="tk-prism-side" stroke-width="1.3"/>
<polygon points="158,78 158,178 292,178" class="tk-prism-face" stroke-width="1.3"/>
<line x1="204" y1="52" x2="204" y2="152" class="tk-geom-dashed" stroke-width="1.2"/>
<line x1="204" y1="152" x2="158" y2="178" class="tk-geom-dashed" stroke-width="1.2"/>
<line x1="204" y1="152" x2="338" y2="152" class="tk-geom-dashed" stroke-width="1.2"/>
<polyline points="158,166 170,166 170,178" class="tk-geom" stroke-width="1.15"/>
<path d="M 262 178 A 30 30 0 0 1 267.5 159.5" class="tk-geom" stroke-width="1.2"/>
<text x="251" y="171" font-size="11" font-style="italic" font-weight="600" class="tk-ink">θ</text>
<text x="148" y="77" text-anchor="end" font-size="11" font-weight="700" class="tk-ink tk-halo">C</text>
<text x="204" y="44" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink tk-halo">D</text>
<text x="148" y="185" text-anchor="end" font-size="11" font-weight="700" class="tk-ink tk-halo">B</text>
<text x="197" y="148" text-anchor="end" font-size="10.5" font-weight="700" class="tk-muted">A</text>
<text x="299" y="187" text-anchor="start" font-size="11" font-weight="700" class="tk-ink tk-halo">F</text>
<text x="345" y="155" text-anchor="start" font-size="11" font-weight="700" class="tk-ink tk-halo">E</text>
<line x1="94" y1="128" x2="153" y2="128" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-91)"/>
<text x="86" y="124" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="3" font-size="8.5">c</tspan></text>
<text x="86" y="140" text-anchor="end" font-size="9.5" class="tk-muted tk-halo">Area A<tspan dy="2.5" font-size="7.5">c</tspan></text>
<line x1="225" y1="224" x2="225" y2="183" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-91)"/>
<text x="234" y="213" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="3" font-size="8.5">b</tspan></text>
<text x="253" y="213" text-anchor="start" font-size="9.5" class="tk-muted tk-halo">(Area A<tspan dy="2.5" font-size="7.5">b</tspan><tspan dy="-2.5" dx="1">)</tspan></text>
<line x1="248" y1="115" x2="248" y2="56" class="tk-geom-dashed" stroke-width="1.1"/>
<path d="M 248 86 A 29 29 0 0 1 265 92" class="tk-geom" stroke-width="1.1"/>
<text x="259" y="76" font-size="10.5" font-style="italic" font-weight="600" class="tk-ink tk-halo">θ</text>
<line x1="281" y1="71" x2="251" y2="111" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-91)"/>
<polyline points="241,109 246,102 253,107" class="tk-cyan" stroke-width="1.1"/>
<text x="288" y="72" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="3" font-size="8.5">a</tspan></text>
<text x="307" y="72" text-anchor="start" font-size="9.5" class="tk-muted tk-halo">(Area A<tspan dy="2.5" font-size="7.5">a</tspan><tspan dy="-2.5" dx="1">)</tspan></text>
</svg>
<figcaption><strong>Fig. 9.1:</strong> Static equilibrium of right-angled fluid prism <em>ABC–DEF</em> under normal forces $F_a, F_b, F_c$ on faces $CDEF$ ($A_a$), $ABFE$ ($A_b$), and $ABCD$ ($A_c$).</figcaption>
</figure>
<ul>
<li>Normal forces on faces $CDEF$ ($A_a$), $ABFE$ ($A_b$), and $ABCD$ ($A_c$) are $F_a$, $F_b$, and $F_c$.</li>
</ul>
<p>For equilibrium (resolving $\\vec{F}_a$):</p>
$$F_a \\sin\\theta = F_c \\qquad \\text{and} \\qquad F_a \\cos\\theta = F_b$$
<p>From prism geometry:</p>
$$A_a \\sin\\theta = A_c \\qquad \\text{and} \\qquad A_a \\cos\\theta = A_b$$
<p>Dividing force equations by area relations:</p>
$$\\frac{F_a}{A_a} = \\frac{F_b}{A_b} = \\frac{F_c}{A_c}$$
$$\\boxed{P_a = P_b = P_c}$$
</section>`,
  },

  {
    id: 'xi-9-not-4',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.2 Variation of Pressure with Depth & Hydrostatic Paradox',
    sourceBadge: 'NCERT §9.2.2 · Board Derivation',
    pyqTag: 'Always-Open Derivation • Depth & Paradox',
    content: `<section class="c11-inline-deriv" id="deriv-pressure-depth">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Variation of Pressure with Depth</span>
</div>
<p><strong>Setup:</strong> Consider a fluid cylinder of height $h$ and base area $A$ inside a static fluid of density $\\rho$.</p>
<figure class="c11-tikz-card" id="fig-9-2-depth-pressure">
<svg class="c11-tikz-svg" viewBox="0 0 460 272" width="100%" role="img" aria-label="TikZ cylindrical beaker showing fluid element cylinder between faces 1 and 2, weight mg, 5 pairs of inward lateral cyan arrows increasing with depth, and height h">
<defs>
<marker id="tk-arr-92" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="118" y1="84" x2="302" y2="84" class="tk-liq" stroke-width="1"/>
<line x1="118" y1="100" x2="170" y2="100" class="tk-liq" stroke-width="1"/>
<line x1="250" y1="100" x2="302" y2="100" class="tk-liq" stroke-width="1"/>
<line x1="118" y1="126" x2="152" y2="126" class="tk-liq" stroke-width="1"/>
<line x1="268" y1="126" x2="302" y2="126" class="tk-liq" stroke-width="1"/>
<line x1="118" y1="158" x2="146" y2="158" class="tk-liq" stroke-width="1"/>
<line x1="274" y1="158" x2="302" y2="158" class="tk-liq" stroke-width="1"/>
<line x1="118" y1="208" x2="196" y2="208" class="tk-liq" stroke-width="1"/>
<line x1="224" y1="208" x2="302" y2="208" class="tk-liq" stroke-width="1"/>
<line x1="118" y1="238" x2="302" y2="238" class="tk-liq" stroke-width="1"/>
<ellipse cx="210" cy="34" rx="95" ry="12" class="tk-geom" stroke-width="1.3"/>
<line x1="115" y1="34" x2="115" y2="246" class="tk-geom" stroke-width="1.3"/>
<line x1="305" y1="34" x2="305" y2="246" class="tk-geom" stroke-width="1.3"/>
<path d="M 115 246 A 95 13 0 0 0 305 246" class="tk-geom" stroke-width="1.3"/>
<ellipse cx="210" cy="64" rx="95" ry="10" class="tk-geom" stroke-width="1.15"/>
<ellipse cx="210" cy="104" rx="38" ry="8.5" class="tk-geom" stroke-width="1.3"/>
<ellipse cx="210" cy="190" rx="38" ry="8.5" class="tk-geom" stroke-width="1.3"/>
<line x1="172" y1="104" x2="172" y2="190" class="tk-geom" stroke-width="1.3"/>
<line x1="248" y1="104" x2="248" y2="190" class="tk-geom" stroke-width="1.3"/>
<text x="163" y="106" text-anchor="end" font-size="10.5" font-weight="700" class="tk-ink tk-halo">1</text>
<text x="163" y="193" text-anchor="end" font-size="10.5" font-weight="700" class="tk-ink tk-halo">2</text>
<line x1="210" y1="68" x2="210" y2="100" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-92)"/>
<text x="220" y="84" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5" dx="1"> = P</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5" dx="1">A</tspan></text>
<circle cx="210" cy="140" r="2.6" class="tk-cyan-f"/>
<line x1="210" y1="140" x2="210" y2="174" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-92)"/>
<text x="218" y="160" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">mg</text>
<line x1="210" y1="226" x2="210" y2="201" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-92)"/>
<text x="210" y="241" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">F<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5" dx="1"> = P</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5" dx="1">A</tspan></text>
<line x1="158" y1="115" x2="170" y2="115" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="154" y1="131" x2="170" y2="131" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="150" y1="147" x2="170" y2="147" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="146" y1="163" x2="170" y2="163" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="142" y1="179" x2="170" y2="179" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="262" y1="115" x2="250" y2="115" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="266" y1="131" x2="250" y2="131" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="270" y1="147" x2="250" y2="147" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="274" y1="163" x2="250" y2="163" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="278" y1="179" x2="250" y2="179" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-92)"/>
<line x1="252" y1="104" x2="342" y2="104" class="tk-geom-dashed" stroke-width="1"/>
<line x1="252" y1="190" x2="342" y2="190" class="tk-geom-dashed" stroke-width="1"/>
<line x1="335" y1="107" x2="335" y2="187" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-92)" marker-end="url(#tk-arr-92)"/>
<text x="345" y="151" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f">h</text>
</svg>
<figcaption><strong>Fig. 9.2:</strong> Fluid cylinder between levels $1$ and $2$ inside an open cylindrical vessel; inward lateral arrows grow with depth and cancel horizontally.</figcaption>
</figure>
<p>Forces acting on the cylinder:</p>
<ol>
<li>Downward force on top face 1: $F_1 = P_1 A$</li>
<li>Upward force on bottom face 2: $F_2 = P_2 A$</li>
<li>Weight of fluid cylinder acting downwards: $mg = (\\rho V)g = (\\rho A h)g$</li>
</ol>
<p><em>(Horizontal forces on the curved wall cancel in pairs.)</em></p>
<p>For equilibrium ($F_{\\text{down}} = F_{\\text{up}}$):</p>
$$F_1 + mg = F_2$$
$$P_1 A + \\rho A h g = P_2 A$$
<p>Dividing by $A$:</p>
$$P_1 + \\rho h g = P_2$$
$$\\boxed{P_2 - P_1 = \\rho g h}$$
<p><strong>Gauge Pressure:</strong> If top face 1 is shifted to the free surface (open to atmosphere):</p>
<ul>
<li>$P_1 = P_a$ (Atmospheric Pressure) &nbsp;&bull;&nbsp; $P_2 = P$ (Absolute Pressure at depth $h$)</li>
</ul>
$$P = P_a + \\rho g h$$
$$\\boxed{P - P_a = \\rho g h \\quad (\\text{Gauge Pressure})}$$
</section>

<h3>Hydrostatic Paradox</h3>

<figure class="c11-tikz-card" id="fig-9-3-hydrostatic-paradox">
<svg class="c11-tikz-svg" viewBox="0 0 460 225" width="100%" role="img" aria-label="TikZ Hydrostatic Paradox showing three interconnected vessels A, B, and C filled to the exact same height h">
<defs>
<marker id="tk-arr-93" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<path d="M 74 74 H 146 M 79 92 H 141 M 84 110 H 136 M 89 128 H 131 M 94 146 H 126 M 98 164 H 122 M 224 74 H 246 M 224 92 H 246 M 224 110 H 246 M 224 128 H 246 M 224 146 H 246 M 224 164 H 246 M 367 74 H 401 M 362 92 H 395 M 356 110 H 389 M 350 128 H 384 M 345 146 H 378 M 340 164 H 373 M 102 178 H 370" class="tk-liq" stroke-width="1"/>
<polyline points="64,38 98,170 98,188 372,188 372,170 414,38" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<polyline points="156,38 122,170 222,170 222,38" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<polyline points="248,38 248,170 338,170 380,38" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<line x1="69" y1="56" x2="151" y2="56" class="tk-geom" stroke-width="1.4"/>
<line x1="222" y1="56" x2="248" y2="56" class="tk-geom" stroke-width="1.4"/>
<line x1="374" y1="56" x2="408" y2="56" class="tk-geom" stroke-width="1.4"/>
<line x1="40" y1="56" x2="424" y2="56" class="tk-geom-dashed" stroke-width="1"/>
<line x1="40" y1="179" x2="98" y2="179" class="tk-geom-dashed" stroke-width="1"/>
<line x1="44" y1="59" x2="44" y2="176" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-93)" marker-end="url(#tk-arr-93)"/>
<text x="33" y="121" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f">h</text>
<text x="110" y="31" text-anchor="middle" font-size="11.5" font-weight="700" class="tk-ink">A</text>
<text x="235" y="31" text-anchor="middle" font-size="11.5" font-weight="700" class="tk-ink">B</text>
<text x="397" y="31" text-anchor="middle" font-size="11.5" font-weight="700" class="tk-ink">C</text>
<text x="235" y="211" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2.5" font-size="8">A</tspan><tspan dy="-2.5" dx="1"> = P</tspan><tspan dy="2.5" font-size="8">B</tspan><tspan dy="-2.5" dx="1"> = P</tspan><tspan dy="2.5" font-size="8">C</tspan></text>
</svg>
<figcaption><strong>Fig. 9.3:</strong> Equal liquid height $h$ in vessels $A, B, C$ yields equal base pressure $P_A = P_B = P_C$.</figcaption>
</figure>

- **Hydrostatic Paradox:** Liquid pressure depends strictly on **vertical depth $h$ and density $\\rho$**, independent of container shape or base area ($P_A = P_B = P_C$).
- Slanted walls of a wide vessel ($A$) supply upward normal components that support the extra weight of the wider column.

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Vertical Depth &amp; Absolute Pressure</div>
<p>In a tilted tube of length $l$ at angle $\\theta$ to the vertical, use vertical depth $h = l\\cos\\theta$. Always distinguish <strong>gauge pressure</strong> ($\\rho g h$) from <strong>absolute pressure</strong> ($P_a + \\rho g h$).</p>
</div>`,
  },

  {
    id: 'xi-9-not-5',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.3 Atmospheric Pressure, Mercury Barometer & Gauge Pressure',
    sourceBadge: 'NCERT §9.2.3 · Part 1 of 3',
    pyqTag: 'Barometer, U-Manometer & Units',
    content: `- **Atmospheric Pressure ($P_a$):** Pressure exerted by the air column above a point ($1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa}$ at sea level).

<figure class="c11-tikz-card" id="fig-9-4-barometer-manometer">
<svg class="c11-tikz-svg" viewBox="0 0 500 265" width="100%" role="img" aria-label="TikZ side-by-side schematics of Torricelli mercury barometer and open-tube U-manometer">
<defs>
<marker id="tk-arr-94" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="251" class="tk-geom-dashed" stroke-width="1"/>
<text x="122" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">Mercury Barometer</text>
<rect x="42" y="196" width="144" height="34" class="tk-hg" stroke-width="1.2"/>
<polyline points="42,178 42,230 186,230 186,178" class="tk-geom" stroke-width="1.3"/>
<rect x="97" y="72" width="22" height="142" class="tk-hg" stroke-width="1"/>
<path d="M 97 216 L 97 42 A 11 9 0 0 1 119 42 L 119 216" class="tk-geom" stroke-width="1.3"/>
<path d="M 97 72 Q 108 69 119 72" class="tk-geom" stroke-width="1.3"/>
<text x="128" y="54" text-anchor="start" font-size="9.5" font-weight="600" class="tk-muted">Vacuum (P ≈ 0)</text>
<line x1="112" y1="58" x2="126" y2="53" class="tk-geom" stroke-width="0.9"/>
<line x1="68" y1="158" x2="68" y2="191" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-94)"/>
<line x1="150" y1="158" x2="150" y2="191" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-94)"/>
<text x="68" y="152" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">P<tspan dy="2.5" font-size="8">a</tspan></text>
<text x="150" y="152" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">P<tspan dy="2.5" font-size="8">a</tspan></text>
<line x1="46" y1="196" x2="190" y2="196" class="tk-geom-dashed" stroke-width="1.1"/>
<circle cx="68" cy="196" r="2.6" class="tk-cyan-f"/>
<circle cx="108" cy="196" r="2.6" class="tk-cyan-f"/>
<text x="68" y="211" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">A</text>
<text x="108" y="211" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">B</text>
<line x1="121" y1="72" x2="188" y2="72" class="tk-geom-dashed" stroke-width="1"/>
<line x1="181" y1="75" x2="181" y2="193" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-94)" marker-end="url(#tk-arr-94)"/>
<text x="187" y="131" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">h =</text>
<text x="187" y="143" text-anchor="start" font-size="9.5" font-weight="700" class="tk-cyan-f">76 cm</text>
<text x="378" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">Open-Tube Manometer</text>
<circle cx="298" cy="100" r="25" class="tk-geom" stroke-width="1.3"/>
<text x="298" y="98" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">Gas</text>
<text x="298" y="110" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-ink">(P)</text>
<path d="M 322 93 H 352 V 188 A 28 24 0 0 0 408 188 V 52" class="tk-geom" stroke-width="1.3"/>
<path d="M 322 107 H 338 V 188 A 42 38 0 0 0 422 188 V 52" class="tk-geom" stroke-width="1.3"/>
<path d="M 339 164 V 188 A 41 37 0 0 0 421 188 V 92 H 409 V 188 A 27 23 0 0 1 353 188 V 164 Z" class="tk-hg" stroke-width="0.9"/>
<line x1="338" y1="164" x2="353" y2="164" class="tk-geom" stroke-width="1.3"/>
<line x1="408" y1="92" x2="422" y2="92" class="tk-geom" stroke-width="1.3"/>
<line x1="415" y1="38" x2="415" y2="68" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-94)"/>
<text x="427" y="52" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">P<tspan dy="2.5" font-size="8">a</tspan></text>
<line x1="333" y1="164" x2="446" y2="164" class="tk-geom-dashed" stroke-width="1.1"/>
<line x1="424" y1="92" x2="446" y2="92" class="tk-geom-dashed" stroke-width="1"/>
<circle cx="345" cy="164" r="2.6" class="tk-cyan-f"/>
<circle cx="415" cy="164" r="2.6" class="tk-cyan-f"/>
<text x="331" y="167" text-anchor="end" font-size="10" font-weight="700" class="tk-ink">A</text>
<text x="424" y="176" text-anchor="start" font-size="10" font-weight="700" class="tk-ink">B</text>
<line x1="440" y1="95" x2="440" y2="161" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-94)" marker-end="url(#tk-arr-94)"/>
<text x="447" y="131" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">h</text>
<text x="378" y="248" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">P − P<tspan dy="2.5" font-size="8">a</tspan><tspan dy="-2.5" dx="1"> = ρgh</tspan></text>
</svg>
<figcaption><strong>Fig. 9.4:</strong> <em>Left:</em> Torricelli mercury barometer ($P_A = P_B$). <em>Right:</em> Open-tube U-manometer measuring gauge pressure.</figcaption>
</figure>

- **Mercury Barometer (Torricelli):** Equating pressure at equal horizontal mercury level ($P_A = P_B$):

$$P_a = P_{\\text{vac}} + \\rho_{\\text{Hg}} g h = 0 + (13.6 \\times 10^3)(9.8)(0.76)$$

$$\\boxed{P_a = 1.013 \\times 10^5\\text{ Pa} = 1\\text{ atm}}$$

- **Why Mercury?** High density ($13.6\\text{ g cm}^{-3}$) gives a compact $76\\text{ cm}$ tube (vs. $10.3\\text{ m}$ for water), and negligible vapour pressure preserves near-vacuum ($P_{\\text{vac}} \\approx 0$).
- **Open-Tube Manometer:** Measures gauge pressure relative to atmospheric pressure ($P_A = P_B$):

$$\\boxed{P - P_a = \\rho g h}$$

### Standard Pressure Units

| Unit | Equivalence | Application |
| :--- | :--- | :--- |
| **$1\\text{ atm}$** | $1.013 \\times 10^5\\text{ Pa} = 76\\text{ cm Hg} = 760\\text{ torr}$ | Standard sea-level pressure |
| **$1\\text{ bar}$** | $10^5\\text{ Pa}$ | Meteorology &amp; weather charts |
| **$1\\text{ torr}$ ($1\\text{ mm Hg}$)** | $133.3\\text{ Pa}$ | Medicine &amp; vacuum physics |`,
  },

  {
    id: 'xi-9-not-6',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.4 Hydraulic Machines (Lift & Brakes)',
    sourceBadge: 'NCERT §9.2.4 · Board Derivation',
    pyqTag: 'Always-Open Derivation • Mechanical Advantage',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">Pascal's Transmission Principle</div>
<p>External pressure applied to any part of an enclosed incompressible fluid is transmitted <strong>undiminished and equally</strong> in all directions.</p>
</div>

<section class="c11-inline-deriv" id="deriv-hydraulic-lift">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Hydraulic Lift &amp; Energy Check</span>
</div>
<figure class="c11-tikz-card" id="fig-9-5-hydraulic-lift">
<svg class="c11-tikz-svg" viewBox="0 0 460 245" width="100%" role="img" aria-label="TikZ U-shaped hydraulic lift with narrow piston A1, force F1, displacement d1, wide piston A2, force F2, and lift d2">
<defs>
<marker id="tk-arr-95" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<path d="M 68 118 H 108 M 68 134 H 108 M 68 150 H 108 M 68 166 H 108 M 68 182 H 404 M 68 198 H 404 M 286 118 H 404 M 286 134 H 404 M 286 150 H 404 M 286 166 H 404" class="tk-liq" stroke-width="1"/>
<polyline points="66,60 66,206 406,206 406,60" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<polyline points="110,60 110,174 284,174 284,60" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<rect x="67" y="96" width="42" height="12" class="tk-piston" stroke-width="1.3"/>
<line x1="88" y1="68" x2="88" y2="96" class="tk-geom" stroke-width="2.2"/>
<rect x="285" y="96" width="120" height="12" class="tk-piston" stroke-width="1.3"/>
<line x1="345" y1="68" x2="345" y2="96" class="tk-geom" stroke-width="3.2"/>
<rect x="304" y="61" width="82" height="7" rx="1.5" class="tk-piston" stroke-width="1.2"/>
<path d="M 318 61 L 321 48 H 332 L 339 39 H 362 L 369 48 H 378 L 381 61 Z" class="tk-geom" stroke-width="1.2"/>
<line x1="88" y1="24" x2="88" y2="59" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-95)"/>
<text x="98" y="42" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f">F<tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="88" y="128" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="48" y1="96" x2="48" y2="124" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-95)"/>
<line x1="51" y1="96" x2="64" y2="96" class="tk-geom-dashed" stroke-width="1"/>
<text x="42" y="114" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">d<tspan dy="2" font-size="8">1</tspan></text>
<line x1="345" y1="158" x2="345" y2="112" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-95)"/>
<text x="354" y="142" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f">F<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="314" y="132" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="424" y1="106" x2="424" y2="88" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-95)"/>
<line x1="408" y1="96" x2="428" y2="96" class="tk-geom-dashed" stroke-width="1"/>
<text x="432" y="99" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">d<tspan dy="2" font-size="8">2</tspan></text>
<path d="M 88 150 V 192 H 345 V 164" class="tk-cyan" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#tk-arr-95)"/>
<text x="197" y="160" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">P = F<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">/A</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = F</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">/A</tspan><tspan dy="2.5" font-size="8">2</tspan></text>
<text x="236" y="230" text-anchor="middle" font-size="10" font-weight="600" font-style="italic" class="tk-muted">Incompressible volume: A<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">d</tspan><tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = A</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">d</tspan><tspan dy="2" font-size="7.5">2</tspan></text>
</svg>
<figcaption><strong>Fig. 9.5:</strong> Hydraulic lift transmitting equal pressure $P = F_1/A_1 = F_2/A_2$ while conserving work.</figcaption>
</figure>
<ol>
<li>Pressure applied on narrow piston ($A_1$): $P = \\dfrac{F_1}{A_1}$</li>
<li>Transmitted pressure on wide piston ($A_2$): $F_2 = P A_2$</li>
</ol>
$$\\boxed{F_2 = \\left(\\frac{A_2}{A_1}\\right) F_1}$$
<p><strong>Conservation of Energy Check:</strong> Volume displaced is equal ($A_1 d_1 = A_2 d_2 \\implies d_2 = \\dfrac{A_1}{A_2} d_1$):</p>
$$W_{\\text{out}} = F_2 d_2 = \\left(F_1\\frac{A_2}{A_1}\\right)\\left(d_1\\frac{A_1}{A_2}\\right) = F_1 d_1 = W_{\\text{in}}$$
</section>

- **Hydraulic Brakes:** Pressing the pedal pushes the master-cylinder piston, transmitting equal pressure through brake fluid to larger wheel-cylinder pistons, applying uniform braking force to all wheels simultaneously.`,
  },

  {
    id: 'xi-9-not-7',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: 'Part 1 Practice: NCERT Worked Examples & CBSE Self-Check Corner',
    sourceBadge: 'NCERT §9.1–9.2.4 · Practice',
    pyqTag: '3 Worked Examples & 3 Self-Checks',
    content: `<h3>NCERT Worked Examples</h3>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 1 &bull; NCERT Ex 9.2 (Ocean Depth Pressure)</div>
<p><strong>Problem:</strong> At $h = 1000\\text{ m}$ depth ($\\rho = 1.03 \\times 10^3\\text{ kg m}^{-3}$, $g = 10\\text{ m s}^{-2}$, $P_a = 1.01 \\times 10^5\\text{ Pa}$), find: (a) absolute pressure, (b) gauge pressure, and (c) net inward force on a $20\\text{ cm} \\times 20\\text{ cm}$ submarine window (interior at $P_a$).</p>
<ul>
<li><strong>Area:</strong> $A = 0.20 \\times 0.20 = 4 \\times 10^{-2}\\text{ m}^2$</li>
<li><strong>(b) Gauge Pressure:</strong> $P_g = \\rho g h = (1.03 \\times 10^3)(10)(1000) = 1.03 \\times 10^7\\text{ Pa}$</li>
<li><strong>(a) Absolute Pressure:</strong> $P = P_a + \\rho g h = 1.01 \\times 10^5 + 1.03 \\times 10^7 = 1.04 \\times 10^7\\text{ Pa}$</li>
<li><strong>(c) Force on Window ($\\Delta P = P_g$):</strong> $F = P_g A = (1.03 \\times 10^7)(4 \\times 10^{-2}) = \\mathbf{4.12 \\times 10^5\\text{ N}}$</li>
</ul>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 2 &bull; NCERT Ex 9.5 (Hydraulic Car Lift)</div>
<p><strong>Problem:</strong> A lift carries a $3000\\text{ kg}$ car on a piston of area $A_2 = 425\\text{ cm}^2$; narrow cylinder radius $r_1 = 5\\text{ cm}$ ($g = 9.8\\text{ m s}^{-2}$). Find max pressure and input force $F_1$.</p>
<ul>
<li><strong>Given (SI):</strong> $F_2 = mg = 3000 \\times 9.8 = 2.94 \\times 10^4\\text{ N}$; &nbsp;$A_2 = 4.25 \\times 10^{-2}\\text{ m}^2$; &nbsp;$A_1 = \\pi (0.05)^2 = 7.854 \\times 10^{-3}\\text{ m}^2$</li>
<li><strong>Max Pressure ($P = F_2/A_2$):</strong> $P = \\dfrac{2.94 \\times 10^4}{4.25 \\times 10^{-2}} = \\mathbf{6.92 \\times 10^5\\text{ Pa}}$</li>
<li><strong>Input Force ($F_1 = P A_1$):</strong> $F_1 = (6.92 \\times 10^5)(7.854 \\times 10^{-3}) \\approx \\mathbf{5.43 \\times 10^3\\text{ N}}$</li>
</ul>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 3 &bull; NCERT Ex 9.4 (U-Tube Manometer)</div>
<p><strong>Problem:</strong> Water ($10.0\\text{ cm}$) and spirit ($12.5\\text{ cm}$) in a mercury U-tube give equal Hg levels. (a) Find RD of spirit. (b) Find Hg level difference if $15.0\\text{ cm}$ more of each liquid is added ($\\rho_{\\text{Hg}} = 13.6\\text{ g cm}^{-3}$).</p>
<ul>
<li><strong>(a) Equal Hg level ($\\rho_w h_w = \\rho_s h_s$):</strong> $\\rho_s = (1.0)\\left(\\dfrac{10.0}{12.5}\\right) = \\mathbf{0.80\\text{ g cm}^{-3}} \\implies \\text{RD} = 0.80$</li>
<li><strong>(b) New heights:</strong> $H_w = 25.0\\text{ cm},\\; H_s = 27.5\\text{ cm}$; balance at lower Hg level:</li>
</ul>
$$(1.0)(25.0) = (0.80)(27.5) + 13.6\\, h_{\\text{Hg}} \\implies h_{\\text{Hg}} = \\frac{3.0}{13.6} \\approx \\mathbf{0.221\\text{ cm}}$$
</div>

<h3>CBSE Self-Check Corner</h3>

<details class="c11-selfcheck-item">
<summary><span>Q1 (2M): Why are dam walls made much thicker at the bottom than at the top?</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans">Gauge pressure $P_g = \\rho g h$ increases linearly with vertical depth $h$, so horizontal water thrust is largest at the base and requires a wider base structure to withstand it.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q2 (1M): Why is human blood pressure greater at the feet than at the brain?</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans">A standing blood column of vertical height $h \\approx 1.5\\text{ m}$ adds hydrostatic pressure $\\Delta P = \\rho_{\\text{blood}} g h$ at the feet relative to the brain.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q3 (A–R): Equal heights of water in a narrow straw and wide funnel give equal base pressure (A), because slanted funnel walls support the extra weight via upward normal reaction (R).</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans"><strong>Option (a): Both (A) and (R) are true, and (R) correctly explains (A).</strong> Hydrostatic gauge pressure $\\rho g h$ depends only on vertical height $h$ and density $\\rho$ (Hydrostatic Paradox).</div>
</details>`,
  },
];
