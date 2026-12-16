import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 1 OF 3 — SECTIONS 9.1 THROUGH 9.2.4 (FLUID STATICS & PRESSURE)
   CBSE / NCERT 2026–27 Rationalized Syllabus • Textbook Editorial Edition
   ============================================================================ */

export const CLASS11_CH9_PART1_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-1',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.1 Introduction: Fluids, Shear Stress & Density',
    sourceBadge: 'NCERT §9.1 · Part 1 of 3',
    pyqTag: 'CBSE Core Concept • Density & Static Equilibrium',
    content: `<p class="c11-section-lead">Matter exists commonly in three macroscopic states—solid, liquid, and gas. Unlike rigid solids that maintain a definite shape against moderate deforming forces, <strong>liquids and gases can flow</strong> continuously and are together classified as <strong>fluids</strong>.</p>

<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Core Principle &bull; Fluid Definition &amp; Static Force</div>
<h4 class="c11-callout-title">Zero Resistance to Shear Stress at Rest</h4>
<p>A fluid is a substance that offers <strong>practically zero resistance to shearing (tangential) stress</strong> while at rest; its shape changes continuously under the slightest tangential force. Because a static fluid cannot sustain any shearing stress, the force exerted by a fluid at rest on any surface in contact with it is <strong>always strictly perpendicular (normal)</strong> to that surface.</p>
</div>

<h3>Compressibility: Liquids vs. Gases</h3>

- **Liquids (Nearly Incompressible):** Molecules are closely packed; hence volume and density $\\rho$ remain almost constant even under large pressure changes (e.g., water at $20^\\circ\\text{C}$ changes density by less than $0.5\\%$ at $100\\text{ atm}$).
- **Gases (Highly Compressible):** Wide intermolecular spacing lets gas density vary strongly with both pressure $P$ and temperature $T$ ($\\rho = PM/RT$).

<h3>Density ($\\rho$) &amp; Relative Density</h3>

For a homogeneous sample of mass $m$ occupying volume $V$, density is defined as mass per unit volume:

$$\\rho = \\frac{m}{V}$$

- **Nature &amp; Dimensions:** Density is a **scalar** quantity with SI unit $\\text{kg m}^{-3}$ and dimensional formula $[M^1 L^{-3} T^0]$.
- **Reference Value:** Density of pure water at $4^\\circ\\text{C}$ ($277\\text{ K}$) is maximum and equals $\\rho_{\\text{water}} = 1.0 \\times 10^3\\text{ kg m}^{-3} = 1\\text{ g cm}^{-3}$.
- **Relative Density (Specific Gravity):** A dimensionless pure ratio comparing a substance's density to water at $4^\\circ\\text{C}$:

$$\\text{Relative Density} = \\frac{\\rho_{\\text{substance}}}{\\rho_{\\text{water at } 4^\\circ\\text{C}}}$$

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &amp; Unit Conversion Alert</div>
<p>Always convert densities from $\\text{g cm}^{-3}$ to SI units before substituting into $\\rho g h$: multiply by <strong>$10^3$</strong> (since $1\\text{ g cm}^{-3} = 1000\\text{ kg m}^{-3}$). For example, mercury's relative density is $13.6$, so $\\rho_{\\text{Hg}} = 13.6 \\times 10^3\\text{ kg m}^{-3}$.</p>
</div>`,
  },

  {
    id: 'xi-9-not-2',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2 Pressure: Definition, Scalar Nature & Dimensions',
    sourceBadge: 'NCERT §9.2 · Part 1 of 3',
    pyqTag: '1-Mark & 2-Mark Conceptual PYQ Favourite',
    content: `<p class="c11-section-lead">When an object is submerged in a fluid at rest, the fluid pushes perpendicularly inward against every element of its surface. Hydrostatic pressure quantifies how intensely this normal thrust is concentrated per unit area.</p>

<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Core Principle &bull; Hydrostatic Pressure</div>
<h4 class="c11-callout-title">Normal Force Per Unit Area</h4>
<p>If a uniform normal force $F$ acts perpendicular to a flat area $A$, the average pressure is $P_{\\text{avg}} = \\dfrac{F}{A}$. At a specific point inside a fluid where pressure may vary from point to point, it is defined in the small-area limit as:</p>
$$P = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F}{\\Delta A}$$
<p><strong>SI Unit:</strong> $\\text{N m}^{-2}$ or <strong>pascal ($\\text{Pa}$)</strong>, named after Blaise Pascal &nbsp;&bull;&nbsp; <strong>Dimensions:</strong> $[M^1 L^{-1} T^{-2}]$ (identical to stress and Young's modulus).</p>
</div>

<h3>Why Is Pressure a Scalar Quantity? (High-Yield CBSE Conceptual Question)</h3>

Students often confuse the vector nature of force with the scalar nature of pressure. In a fluid at rest, pressure at a given point acts **equally in all directions**—no unique spatial direction can be attached to pressure itself. When we choose an arbitrary surface element having area vector $\\Delta\\vec{A}$ (directed along the outward normal $\\hat{n}$), the fluid exerts a vector force:

$$\\Delta\\vec{F} = P\\,\\Delta\\vec{A}$$

The direction of the thrust $\\Delta\\vec{F}$ belongs exclusively to the chosen **area orientation**, not to $P$. Therefore, hydrostatic pressure is strictly a **scalar quantity**.

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &amp; Sign Convention Alert</div>
<p>In an exam numerical, never assign a positive/negative direction vector to fluid pressure $P$ itself—direction enters only when multiplying $P$ by the surface area orientation to obtain thrust $\\vec{F}$. Also note why snowshoes work or sharp pins pierce: for the <strong>same applied force</strong> $F$, reducing contact area $A$ dramatically boosts pressure $P = F/A$.</p>
</div>`,
  },

  {
    id: 'xi-9-not-3',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.2.1 Pascal's Law & Isotropic Fluid Pressure",
    sourceBadge: 'NCERT §9.2.1 · 3-Mark Derivation',
    pyqTag: 'Board Must-Know Proof • Prismatic Fluid Element',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Core Principle &bull; Pascal's Law</div>
<h4 class="c11-callout-title">Statement of Pascal's Law</h4>
<p><em>The pressure in a fluid at rest is the same at all points if they are at the same height—equivalently, the pressure at any point inside a static fluid is isotropic (identical in all directions).</em></p>
</div>

<details class="flux-derivation-box c11-board-deriv" id="deriv-pascals-law" open>
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">CBSE Board Derivation · Full Exam Format</span> <strong>Proof of Pascal's Law Using a Prismatic Fluid Element ($P_a = P_b = P_c$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<figure class="c11-figure-card" id="fig-9-1-pascal-prism">
<svg class="c11-ncert-svg" viewBox="0 0 480 265" width="100%" role="img" aria-label="NCERT diagram for Pascal's Law showing right-angled prismatic fluid element ABC-DEF inside a static fluid under normal forces Fa, Fb, and Fc">
<defs>
<marker id="arr-p91-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-force-f"/>
</marker>
<marker id="arr-p91-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="nc-ink"/>
</marker>
</defs>
<rect x="6" y="6" width="468" height="253" rx="12" class="nc-card-bg"/>
<rect x="20" y="34" width="440" height="212" rx="8" class="nc-fluid"/>
<path d="M 20 34 Q 90 29 160 34 T 300 34 T 460 34" fill="none" class="nc-fluid-edge" stroke-width="1.8"/>
<path d="M 38 62 H 150 M 345 62 H 442 M 38 92 H 136 M 360 118 H 442 M 38 164 H 110 M 355 198 H 442 M 38 228 H 188 M 310 228 H 442" fill="none" class="nc-wave" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
<polygon points="212,164 166,192 166,94 212,66" class="nc-prism" stroke-width="1.6"/>
<polygon points="166,94 212,66 346,164 300,192" class="nc-prism" stroke-width="1.7" fill-opacity="0.92"/>
<polygon points="166,94 166,192 300,192" class="nc-prism" stroke-width="1.7"/>
<line x1="212" y1="164" x2="346" y2="164" class="nc-prism" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="212" y1="66" x2="212" y2="164" class="nc-prism" stroke-width="1.2" stroke-dasharray="4 3"/>
<polyline points="166,180 178,180 178,192" fill="none" class="nc-ink-s" stroke-width="1.2"/>
<path d="M 270 192 A 30 30 0 0 1 275 174" fill="none" class="nc-indigo" stroke-width="1.6"/>
<text x="262" y="185" font-size="11.5" font-weight="700" font-style="italic" class="nc-ink">θ</text>
<text x="155" y="92" text-anchor="end" font-size="11" font-weight="700" class="nc-ink nc-halo-fluid">C</text>
<text x="212" y="57" text-anchor="middle" font-size="11" font-weight="700" class="nc-ink nc-halo-fluid">D</text>
<text x="155" y="200" text-anchor="end" font-size="11" font-weight="700" class="nc-ink nc-halo-fluid">B</text>
<text x="206" y="158" text-anchor="end" font-size="10.5" font-weight="700" class="nc-muted">A</text>
<text x="307" y="201" text-anchor="start" font-size="11" font-weight="700" class="nc-ink nc-halo-fluid">F</text>
<text x="353" y="166" text-anchor="start" font-size="11" font-weight="700" class="nc-ink nc-halo-fluid">E</text>
<line x1="256" y1="66" x2="256" y2="128" class="nc-dim" stroke-width="1.15" stroke-dasharray="3.5 3"/>
<path d="M 256 97 A 31 31 0 0 1 274 103" fill="none" class="nc-indigo" stroke-width="1.5"/>
<text x="269" y="92" font-size="10.5" font-weight="700" font-style="italic" class="nc-ink nc-halo-fluid">θ</text>
<line x1="100" y1="142" x2="162" y2="142" class="nc-force" stroke-width="2.5" marker-end="url(#arr-p91-red)"/>
<text x="80" y="136" text-anchor="middle" font-size="13" font-weight="800" font-style="italic" class="nc-force-f nc-halo-fluid">F<tspan dy="3.5" font-size="9">c</tspan></text>
<text x="80" y="155" text-anchor="middle" font-size="10" font-weight="600" class="nc-muted nc-halo-fluid">Area A<tspan dy="2.5" font-size="7.5">c</tspan></text>
<line x1="244" y1="242" x2="244" y2="195" class="nc-force" stroke-width="2.5" marker-end="url(#arr-p91-red)"/>
<text x="256" y="232" text-anchor="start" font-size="13" font-weight="800" font-style="italic" class="nc-force-f nc-halo-fluid">F<tspan dy="3.5" font-size="9">b</tspan></text>
<text x="278" y="232" text-anchor="start" font-size="10" font-weight="600" class="nc-muted nc-halo-fluid">Area A<tspan dy="2.5" font-size="7.5">b</tspan></text>
<line x1="296" y1="74" x2="258" y2="125" class="nc-force" stroke-width="2.5" marker-end="url(#arr-p91-red)"/>
<text x="307" y="75" text-anchor="start" font-size="13" font-weight="800" font-style="italic" class="nc-force-f nc-halo-fluid">F<tspan dy="3.5" font-size="9">a</tspan></text>
<text x="329" y="75" text-anchor="start" font-size="10" font-weight="600" class="nc-muted nc-halo-fluid">Area A<tspan dy="2.5" font-size="7.5">a</tspan></text>
<polyline points="249,119 255,111 263,117" fill="none" class="nc-force" stroke-width="1.2"/>
<text x="240" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="nc-ink">Infinitesimal Prismatic Fluid Element at Rest (Equilibrium)</text>
</svg>
<figcaption><strong>NCERT Fig. 9.1:</strong> Right-angled prismatic fluid element <em>ABC–DEF</em> inside a fluid at rest. Normal forces $F_a, F_b, F_c$ act perpendicularly on faces <em>CDEF</em> ($A_a$), <em>ABFE</em> ($A_b$), and <em>ABCD</em> ($A_c$).</figcaption>
</figure>
<div class="c11-board-prose">
<p>Consider a very small right-angled prismatic element $ABC\\text{-}DEF$ inside a homogeneous fluid at rest. Because the element is infinitesimally small, every part of it may be taken at the same depth from the free surface, so the effect of gravity on the element itself is negligible. Let the surrounding fluid exert normal forces $F_a$, $F_b$, and $F_c$ on the three rectangular faces $CDEF$, $ABFE$, and $ABCD$ of areas $A_a$, $A_b$, and $A_c$ respectively, corresponding to pressures $P_a$, $P_b$, and $P_c$.</p>
<p>Since the prismatic fluid element is in static equilibrium, the net force acting on it along both the horizontal and vertical directions must vanish. Resolving $\\vec{F}_a$ into horizontal and vertical components balances $F_c$ and $F_b$:</p>
$$F_a \\sin\\theta = F_c \\qquad \\text{and} \\qquad F_a \\cos\\theta = F_b$$
<p>From the geometry of the right-angled prism, the projections of the inclined hypotenuse face area $A_a$ onto the vertical face $A_c$ and horizontal bottom face $A_b$ satisfy:</p>
$$A_a \\sin\\theta = A_c \\qquad \\text{and} \\qquad A_a \\cos\\theta = A_b$$
<p>Dividing the force equilibrium equations by the corresponding geometric area relations eliminates $\\sin\\theta$ and $\\cos\\theta$:</p>
$$\\frac{F_a}{A_a} = \\frac{F_c}{A_c} \\qquad \\text{and} \\qquad \\frac{F_a}{A_a} = \\frac{F_b}{A_b}$$
$$\\implies \\frac{F_a}{A_a} = \\frac{F_b}{A_b} = \\frac{F_c}{A_c}$$
<div class="c11-final-formula">
$$\\boxed{P_a = P_b = P_c}$$
<p style="margin:0.35rem 0 0 0; font-size:0.88rem;">Since the inclination angle $\\theta$ is completely arbitrary, the pressure exerted by a fluid at rest is identical in all directions at any given point.</p>
</div>
</div>
</div>
</details>`,
  },

  {
    id: 'xi-9-not-4',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.2 Variation of Pressure with Depth & Hydrostatic Paradox',
    sourceBadge: 'NCERT §9.2.2 · 3-Mark Derivation',
    pyqTag: 'Board Derivation & Paradox Concept',
    content: `<p class="c11-section-lead">While fluid pressure is identical at all points at the <strong>same horizontal level</strong>, gravity pulls each liquid layer downward, forcing deeper layers to bear the weight of the fluid column overhead.</p>

<details class="flux-derivation-box c11-board-deriv" id="deriv-pressure-depth" open>
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">CBSE Board Derivation · Full Exam Format</span> <strong>Variation of Fluid Pressure with Depth ($P = P_a + \\rho g h$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<figure class="c11-figure-card" id="fig-9-2-depth-pressure">
<svg class="c11-ncert-svg" viewBox="0 0 460 282" width="100%" role="img" aria-label="NCERT diagram for variation of pressure with depth showing cylindrical fluid element of area A and height h inside an open beaker">
<defs>
<marker id="arr-p92-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-force-f"/>
</marker>
<marker id="arr-p92-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-emerald-f"/>
</marker>
<marker id="arr-p92-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-amber-f"/>
</marker>
<marker id="arr-p92-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="nc-ink"/>
</marker>
</defs>
<rect x="6" y="6" width="448" height="270" rx="12" class="nc-card-bg"/>
<rect x="96" y="64" width="218" height="196" rx="4" class="nc-fluid-deep"/>
<path d="M 96 64 Q 150 67 205 64 T 314 64" fill="none" class="nc-fluid-edge" stroke-width="2.2"/>
<polyline points="96,46 96,260 314,260 314,46" fill="none" class="nc-glass" stroke-width="2.4" stroke-linejoin="round"/>
<line x1="132" y1="22" x2="132" y2="56" class="nc-dim" stroke-width="1.6" marker-end="url(#arr-p92-ink)"/>
<line x1="205" y1="22" x2="205" y2="56" class="nc-dim" stroke-width="1.6" marker-end="url(#arr-p92-ink)"/>
<line x1="278" y1="22" x2="278" y2="56" class="nc-dim" stroke-width="1.6" marker-end="url(#arr-p92-ink)"/>
<text x="148" y="34" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="nc-ink">P<tspan dy="3" font-size="8.5">a</tspan></text>
<text x="285" y="34" text-anchor="start" font-size="10.5" font-weight="600" class="nc-muted">(Atmosphere)</text>
<ellipse cx="205" cy="110" rx="45" ry="10" fill="none" class="nc-indigo" stroke-width="1.7" stroke-dasharray="4.5 3"/>
<ellipse cx="205" cy="186" rx="45" ry="10" fill="none" class="nc-indigo" stroke-width="1.7" stroke-dasharray="4.5 3"/>
<line x1="160" y1="110" x2="160" y2="186" class="nc-indigo" stroke-width="1.7" stroke-dasharray="4.5 3"/>
<line x1="250" y1="110" x2="250" y2="186" class="nc-indigo" stroke-width="1.7" stroke-dasharray="4.5 3"/>
<text x="205" y="131" text-anchor="middle" font-size="10.5" font-weight="700" class="nc-muted nc-halo-fluid">Area A</text>
<line x1="205" y1="73" x2="205" y2="107" class="nc-force" stroke-width="2.4" marker-end="url(#arr-p92-red)"/>
<text x="154" y="94" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="nc-force-f nc-halo-fluid">F<tspan dy="3" font-size="8">1</tspan><tspan dy="-3" dx="1"> = P</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3" dx="1.5">A</tspan></text>
<circle cx="205" cy="146" r="3" class="nc-amber-f"/>
<line x1="205" y1="146" x2="205" y2="177" class="nc-amber" stroke-width="2.4" marker-end="url(#arr-p92-amber)"/>
<text x="153" y="162" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="nc-amber-f nc-halo-fluid">W = ρAhg</text>
<line x1="205" y1="230" x2="205" y2="192" class="nc-emerald" stroke-width="2.4" marker-end="url(#arr-p92-emerald)"/>
<text x="205" y="246" text-anchor="middle" font-size="11.5" font-weight="700" font-style="italic" class="nc-emerald-f nc-halo-fluid">F<tspan dy="3" font-size="8">2</tspan><tspan dy="-3" dx="1"> = P</tspan><tspan dy="3" font-size="8">2</tspan><tspan dy="-3" dx="1.5">A</tspan></text>
<line x1="76" y1="64" x2="94" y2="64" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<line x1="76" y1="110" x2="156" y2="110" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<line x1="80" y1="66" x2="80" y2="108" class="nc-dim" stroke-width="1.3" marker-start="url(#arr-p92-ink)" marker-end="url(#arr-p92-ink)"/>
<text x="69" y="91" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="nc-ink">h<tspan dy="3" font-size="8">1</tspan></text>
<line x1="254" y1="110" x2="342" y2="110" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<line x1="254" y1="186" x2="404" y2="186" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<line x1="336" y1="113" x2="336" y2="183" class="nc-dim" stroke-width="1.3" marker-start="url(#arr-p92-ink)" marker-end="url(#arr-p92-ink)"/>
<text x="342" y="152" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="nc-ink">h</text>
<line x1="316" y1="64" x2="404" y2="64" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<line x1="398" y1="67" x2="398" y2="183" class="nc-dim" stroke-width="1.3" marker-start="url(#arr-p92-ink)" marker-end="url(#arr-p92-ink)"/>
<text x="405" y="129" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="nc-ink">h<tspan dy="3" font-size="8">2</tspan></text>
</svg>
<figcaption><strong>NCERT Fig. 9.2:</strong> Equilibrium of an imaginary cylindrical fluid element of cross-sectional area $A$ and vertical height $h = h_2 - h_1$ inside a static liquid of density $\\rho$.</figcaption>
</figure>
<div class="c11-board-prose">
<p>Consider a fluid of uniform density $\\rho$ at rest in an open container. Imagine a cylindrical fluid element of cross-sectional area $A$ and vertical height $h$ extending from depth $h_1$ (top face 1) down to depth $h_2$ (bottom face 2), so that $h = h_2 - h_1$.</p>
<p>Three vertical forces act on this fluid element: the downward force $F_1 = P_1 A$ on its top face due to the fluid above it, the upward force $F_2 = P_2 A$ on its bottom face due to the fluid below it, and the downward weight $W = mg = (\\rho V)g = \\rho A h g$ of the fluid contained inside the cylinder. Horizontal forces exerted on the curved cylindrical side wall cancel out in pairs by symmetry. Since the fluid element is in vertical equilibrium, the net upward force balances the total downward force:</p>
$$F_2 = F_1 + W \\implies P_2 A = P_1 A + \\rho A h g$$
<p>Dividing throughout by the cross-sectional area $A$, the pressure difference between the two levels is:</p>
$$P_2 - P_1 = \\rho g h$$
<p>If the top face 1 is chosen at the open free surface of the liquid exposed to the atmosphere ($P_1 = P_a$, atmospheric pressure) and the bottom face 2 lies at a depth $h$ below the free surface ($P_2 = P$), we obtain:</p>
<div class="c11-final-formula">
$$\\boxed{P = P_a + \\rho g h}$$
<p style="margin:0.35rem 0 0 0; font-size:0.88rem;">Thus, <strong>absolute pressure</strong> $P$ increases linearly with depth $h$. The excess pressure above atmospheric pressure, $P_g = P - P_a = \\rho g h$, is called the <strong>gauge pressure</strong>.</p>
</div>
</div>
</div>
</details>

<h3>The Hydrostatic Paradox</h3>

Consider three interconnected vessels $A$, $B$, and $C$ of vastly different shapes—a wide conical funnel, a narrow vertical tube, and an inclined cylinder—joined at the bottom by a horizontal channel and filled with water.

<figure class="c11-figure-card" id="fig-9-3-hydrostatic-paradox">
<svg class="c11-ncert-svg" viewBox="0 0 480 245" width="100%" role="img" aria-label="NCERT Hydrostatic Paradox showing vessels A, B, and C of different shapes filled to the exact same vertical height h">
<defs>
<marker id="arr-p93-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="nc-ink"/>
</marker>
<marker id="arr-p93-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-force-f"/>
</marker>
</defs>
<rect x="6" y="6" width="468" height="233" rx="12" class="nc-card-bg"/>
<polygon points="62,66 154,66 122,182 94,182" class="nc-fluid-deep"/>
<rect x="224" y="66" width="26" height="116" class="nc-fluid-deep"/>
<polygon points="376,66 416,66 378,182 338,182" class="nc-fluid-deep"/>
<rect x="94" y="180" width="284" height="22" rx="4" class="nc-fluid-deep"/>
<polyline points="59,50 94,180 94,202 378,202 378,182 422,50" fill="none" class="nc-glass" stroke-width="2.2" stroke-linejoin="round"/>
<polyline points="158,50 122,180 224,180 224,50" fill="none" class="nc-glass" stroke-width="2.2" stroke-linejoin="round"/>
<polyline points="250,50 250,180 338,180 382,50" fill="none" class="nc-glass" stroke-width="2.2" stroke-linejoin="round"/>
<line x1="62" y1="66" x2="154" y2="66" class="nc-fluid-edge" stroke-width="2.2"/>
<line x1="224" y1="66" x2="250" y2="66" class="nc-fluid-edge" stroke-width="2.2"/>
<line x1="376" y1="66" x2="416" y2="66" class="nc-fluid-edge" stroke-width="2.2"/>
<line x1="40" y1="66" x2="442" y2="66" class="nc-indigo" stroke-width="1.2" stroke-dasharray="4 4"/>
<text x="240" y="25" text-anchor="middle" font-size="11.5" font-weight="700" class="nc-ink">Equal Vertical Level Regardless of Vessel Shape</text>
<text x="108" y="45" text-anchor="middle" font-size="12" font-weight="800" class="nc-ink">Vessel A</text>
<text x="237" y="45" text-anchor="middle" font-size="12" font-weight="800" class="nc-ink">Vessel B</text>
<text x="401" y="45" text-anchor="middle" font-size="12" font-weight="800" class="nc-ink">Vessel C</text>
<line x1="77" y1="128" x2="96" y2="117" class="nc-force" stroke-width="1.8" marker-end="url(#arr-p93-red)"/>
<text x="64" y="114" text-anchor="end" font-size="9.5" font-weight="700" class="nc-force-f">Wall N</text>
<line x1="36" y1="68" x2="36" y2="189" class="nc-dim" stroke-width="1.4" marker-start="url(#arr-p93-ink)" marker-end="url(#arr-p93-ink)"/>
<line x1="32" y1="191" x2="94" y2="191" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<text x="28" y="134" text-anchor="end" font-size="12" font-weight="700" font-style="italic" class="nc-ink">h</text>
<text x="237" y="224" text-anchor="middle" font-size="11.5" font-weight="700" font-style="italic" class="nc-ink">P<tspan dy="3" font-size="8.5">A</tspan><tspan dy="-3"> = P</tspan><tspan dy="3" font-size="8.5">B</tspan><tspan dy="-3"> = P</tspan><tspan dy="3" font-size="8.5">C</tspan><tspan dy="-3"> = P</tspan><tspan dy="3" font-size="8.5">a</tspan><tspan dy="-3"> + ρgh</tspan></text>
</svg>
<figcaption><strong>NCERT Fig. 9.3:</strong> Hydrostatic Paradox—water fills vessels of different cross-sections and tilt angles to the same vertical height $h$, creating identical base pressure $P_A = P_B = P_C$.</figcaption>
</figure>

Although Vessel $A$ holds far more liquid than the narrow tube $B$, all three free surfaces settle at the exact same vertical height $h$, giving **equal base pressure**:

$$P_A = P_B = P_C = P_a + \\rho g h$$

**Why is there no contradiction?** Pressure depends strictly on **vertical depth $h$ and fluid density $\\rho$**, completely independent of container volume or base area. In the flared funnel $A$, the slanted glass walls exert inward normal reactions whose vertical components ($N\\cos\\alpha$) help bear the extra weight of the wider liquid column; in tilted tube $C$, slanted wall reactions act downward to make up the vertical column thrust.

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Gauge vs. Absolute &amp; Vertical Depth</div>
<p>1. Never confuse <strong>gauge pressure</strong> ($\\rho g h$) with <strong>total/absolute pressure</strong> ($P_a + \\rho g h$). For an open tank or ocean dive, add atmospheric pressure $P_a = 1.013 \\times 10^5\\text{ Pa}$ unless the problem asks specifically for gauge pressure.<br>2. In an inclined tube of slant length $l$ at angle $\\theta$ to the vertical, always use the <strong>vertical depth $h = l\\cos\\theta$</strong>, never $l$!</p>
</div>`,
  },

  {
    id: 'xi-9-not-5',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.3 Atmospheric Pressure, Mercury Barometer & Gauge Pressure',
    sourceBadge: 'NCERT §9.2.3 · Part 1 of 3',
    pyqTag: 'Torricelli Barometer & Open Manometer',
    content: `<p class="c11-section-lead">At any point on Earth's surface, the atmospheric pressure $P_a$ equals the weight of a vertical column of air of unit cross-sectional area extending from that point to the top of the atmosphere. At sea level, $1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa}$.</p>

<figure class="c11-figure-card" id="fig-9-4-barometer-manometer">
<svg class="c11-ncert-svg" viewBox="0 0 520 278" width="100%" role="img" aria-label="Dual panel NCERT diagram of Torricelli mercury barometer on left and open-tube mercury manometer on right">
<defs>
<marker id="arr-p94-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="nc-ink"/>
</marker>
</defs>
<rect x="6" y="6" width="248" height="266" rx="12" class="nc-card-bg"/>
<rect x="266" y="6" width="248" height="266" rx="12" class="nc-card-bg"/>
<text x="130" y="25" text-anchor="middle" font-size="11.5" font-weight="800" class="nc-ink">Torricelli's Mercury Barometer</text>
<rect x="44" y="206" width="150" height="36" rx="3" class="nc-hg"/>
<polyline points="44,188 44,242 194,242 194,188" fill="none" class="nc-glass" stroke-width="2"/>
<path d="M 104 228 L 104 42 A 12 10 0 0 1 128 42 L 128 228" fill="none" class="nc-glass" stroke-width="2"/>
<rect x="105" y="80" width="22" height="148" class="nc-hg-light"/>
<path d="M 105 80 Q 116 76 127 80" fill="none" class="nc-ink-s" stroke-width="1.6"/>
<text x="140" y="54" text-anchor="start" font-size="9.5" font-weight="700" class="nc-ink">Torricelli Vacuum</text>
<text x="140" y="67" text-anchor="start" font-size="9.5" font-weight="600" class="nc-muted">(P ≈ 0)</text>
<line x1="120" y1="60" x2="138" y2="56" class="nc-dim" stroke-width="1"/>
<line x1="72" y1="168" x2="72" y2="201" class="nc-dim" stroke-width="1.6" marker-end="url(#arr-p94-ink)"/>
<line x1="154" y1="168" x2="154" y2="201" class="nc-dim" stroke-width="1.6" marker-end="url(#arr-p94-ink)"/>
<text x="64" y="162" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="nc-ink">P<tspan dy="2.5" font-size="8">a</tspan></text>
<text x="154" y="162" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="nc-ink">P<tspan dy="2.5" font-size="8">a</tspan></text>
<line x1="48" y1="206" x2="196" y2="206" class="nc-indigo" stroke-width="1.2" stroke-dasharray="3 2"/>
<circle cx="72" cy="206" r="3" class="nc-indigo-f"/>
<circle cx="116" cy="206" r="3" class="nc-indigo-f"/>
<text x="72" y="221" text-anchor="middle" font-size="10.5" font-weight="800" class="nc-ink">A</text>
<text x="116" y="221" text-anchor="middle" font-size="10.5" font-weight="800" class="nc-ink">B</text>
<line x1="130" y1="80" x2="192" y2="80" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<line x1="186" y1="83" x2="186" y2="203" class="nc-dim" stroke-width="1.3" marker-start="url(#arr-p94-ink)" marker-end="url(#arr-p94-ink)"/>
<text x="193" y="138" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="nc-ink">h =</text>
<text x="193" y="151" text-anchor="start" font-size="10" font-weight="700" class="nc-ink">76 cm</text>
<text x="390" y="25" text-anchor="middle" font-size="11.5" font-weight="800" class="nc-ink">Open-Tube U-Manometer</text>
<circle cx="314" cy="108" r="28" class="nc-fluid" stroke-width="2"/>
<circle cx="314" cy="108" r="28" fill="none" class="nc-glass" stroke-width="2"/>
<text x="314" y="105" text-anchor="middle" font-size="10.5" font-weight="700" class="nc-ink">Gas</text>
<text x="314" y="118" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="nc-ink">(P)</text>
<path d="M 341 100 H 370 V 196 A 30 26 0 0 0 430 196 V 54" fill="none" class="nc-glass" stroke-width="2"/>
<path d="M 341 116 H 356 V 196 A 44 40 0 0 0 444 196 V 54" fill="none" class="nc-glass" stroke-width="2"/>
<path d="M 357 166 V 196 A 43 39 0 0 0 443 196 V 96 H 431 V 196 A 29 25 0 0 1 371 196 V 166 Z" class="nc-hg-light"/>
<line x1="356" y1="166" x2="371" y2="166" class="nc-ink-s" stroke-width="1.6"/>
<line x1="430" y1="96" x2="444" y2="96" class="nc-ink-s" stroke-width="1.6"/>
<line x1="437" y1="36" x2="437" y2="70" class="nc-dim" stroke-width="1.6" marker-end="url(#arr-p94-ink)"/>
<text x="450" y="50" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="nc-ink">P<tspan dy="2.5" font-size="8">a</tspan></text>
<line x1="350" y1="166" x2="466" y2="166" class="nc-indigo" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>
<line x1="444" y1="96" x2="466" y2="96" class="nc-dim" stroke-width="1" stroke-dasharray="3 2"/>
<circle cx="363" cy="166" r="2.8" class="nc-indigo-f"/>
<circle cx="437" cy="166" r="2.8" class="nc-indigo-f"/>
<text x="348" y="169" text-anchor="end" font-size="10" font-weight="800" class="nc-ink">A</text>
<text x="450" y="179" text-anchor="start" font-size="10" font-weight="800" class="nc-ink">A'</text>
<text x="450" y="92" text-anchor="start" font-size="10" font-weight="800" class="nc-ink">B</text>
<line x1="461" y1="99" x2="461" y2="163" class="nc-dim" stroke-width="1.3" marker-start="url(#arr-p94-ink)" marker-end="url(#arr-p94-ink)"/>
<text x="467" y="135" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="nc-ink">h</text>
<text x="390" y="258" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="nc-ink">P − P<tspan dy="2.5" font-size="8">a</tspan><tspan dy="-2.5"> = ρgh (Gauge Pressure)</tspan></text>
</svg>
<figcaption><strong>NCERT Fig. 9.4:</strong> <em>Left:</em> Torricelli's mercury barometer measuring atmospheric pressure $P_a = \\rho_{\\text{Hg}} g h$. <em>Right:</em> Open-tube manometer measuring gauge pressure $P - P_a = \\rho g h$.</figcaption>
</figure>

<h3>Torricelli's Mercury Barometer (Derivation)</h3>

Equating pressures at points $A$ (open mercury trough surface exposed to $P_a$) and $B$ (at the exact same horizontal level inside the inverted tube below the mercury column of height $h$):

$$P_B = P_A \\implies P_{\\text{vac}} + \\rho_{\\text{Hg}}\\, g\\, h = P_a$$

Since the space above mercury contains essentially only negligible mercury vapour ($P_{\\text{vac}} \\approx 0$), substituting $\\rho_{\\text{Hg}} = 13.6 \\times 10^3\\text{ kg m}^{-3}$, $g = 9.8\\text{ m s}^{-2}$, and standard column height $h = 76\\text{ cm} = 0.76\\text{ m}$ yields:

$$P_a = 0 + (13.6 \\times 10^3)(9.8)(0.76) \\approx 1.013 \\times 10^5\\text{ Pa}$$

<div class="c11-law-box">
<div class="c11-callout-kicker">CBSE Conceptual Must-Know &bull; Barometric Liquid</div>
<h4 class="c11-callout-title">Why Mercury Is Preferred Over Water in a Barometer</h4>
<ul>
<li><strong>Compact Tube Height:</strong> Mercury's high density ($13.6\\text{ g cm}^{-3}$) supports $1\\text{ atm}$ in just $76\\text{ cm}$, whereas water ($1\\text{ g cm}^{-3}$) would require an impractical $10.3\\text{ m}$ tall glass column!</li>
<li><strong>Low Vapour Pressure:</strong> Mercury vapour at room temperature has negligible pressure above the column, preserving a true near-vacuum, and mercury does not wet the glass walls.</li>
</ul>
</div>

<h3>Open-Tube Manometer</h3>

A U-shaped glass tube filled with a suitable liquid (high-density mercury for large pressures, low-density oil for small pressures) has one limb open to the atmosphere ($P_a$) and the other joined to a vessel at pressure $P$. Equating pressure at horizontal level $A\\text{–}A'$:

$$P = P_a + \\rho g h \\implies P_g = P - P_a = \\rho g h$$

When the gas chamber depresses the left limb below the open right limb, $h > 0$ (positive gauge pressure); if the gas pulls mercury up into the left limb, gauge pressure is negative (suction).

<h3>Standard Pressure Units &amp; Practical Applications</h3>

| Unit | Exact / Standard SI Equivalence | Common Usage |
| :--- | :--- | :--- |
| **$1\\text{ pascal (Pa)}$** | $1\\text{ N m}^{-2}$ | SI unit of pressure &amp; stress |
| **$1\\text{ atm}$** | $1.013 \\times 10^5\\text{ Pa} = 76\\text{ cm of Hg} = 760\\text{ torr}$ | Standard sea-level atmospheric pressure |
| **$1\\text{ bar}$** | $10^5\\text{ Pa} = 0.987\\text{ atm}$ | Meteorology (weather maps &amp; isobars) |
| **$1\\text{ torr}$ ($1\\text{ mm Hg}$)** | $133.3\\text{ Pa}$ | Medicine (blood pressure $120/80\\text{ mm Hg}$) &amp; vacuum physics |`,
  },

  {
    id: 'xi-9-not-6',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.4 Hydraulic Machines (Lift & Brakes)',
    sourceBadge: 'NCERT §9.2.4 · Application of Pascal Law',
    pyqTag: 'Mechanical Advantage & Work-Energy Conservation',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Core Principle &bull; Transmission of Fluid Pressure</div>
<h4 class="c11-callout-title">Pascal's Law for Enclosed Incompressible Fluids</h4>
<p><em>Whenever external pressure is applied on any part of an enclosed incompressible fluid at rest, it is transmitted <strong>undiminished and equally</strong> in all directions throughout the fluid and to the walls of the container.</em></p>
</div>

<h3>1. The Hydraulic Lift (Derivation &amp; Work–Energy Check)</h3>

<figure class="c11-figure-card" id="fig-9-5-hydraulic-lift">
<svg class="c11-ncert-svg" viewBox="0 0 480 255" width="100%" role="img" aria-label="NCERT diagram of hydraulic lift showing small input force F1 on narrow piston A1 lifting heavy load with large force F2 on wide piston A2">
<defs>
<marker id="arr-p95-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-force-f"/>
</marker>
<marker id="arr-p95-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9 5 L 0 8.8 z" class="nc-emerald-f"/>
</marker>
<marker id="arr-p95-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" class="nc-ink"/>
</marker>
</defs>
<rect x="6" y="6" width="468" height="243" rx="12" class="nc-card-bg"/>
<path d="M 68 112 V 214 H 412 V 112 H 294 V 184 H 112 V 112 Z" class="nc-fluid-deep"/>
<polyline points="68,66 68,214 412,214 412,66" fill="none" class="nc-glass" stroke-width="2.4" stroke-linejoin="round"/>
<polyline points="112,66 112,184 294,184 294,66" fill="none" class="nc-glass" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="69" y="98" width="42" height="14" rx="2" class="nc-piston" stroke-width="1.6"/>
<line x1="90" y1="68" x2="90" y2="98" class="nc-ink-s" stroke-width="3"/>
<rect x="295" y="98" width="116" height="14" rx="2" class="nc-piston" stroke-width="1.6"/>
<line x1="353" y1="76" x2="353" y2="98" class="nc-ink-s" stroke-width="5"/>
<rect x="308" y="68" width="90" height="8" rx="2" class="nc-hg" stroke-width="1.4"/>
<path d="M 320 68 L 323 53 H 335 L 343 42 H 370 L 379 53 H 389 L 392 68 Z" class="nc-indigo-f" fill-opacity="0.22"/>
<path d="M 320 68 L 323 53 H 335 L 343 42 H 370 L 379 53 H 389 L 392 68 Z" fill="none" class="nc-indigo" stroke-width="1.6"/>
<circle cx="334" cy="67" r="4.5" class="nc-ink"/>
<circle cx="378" cy="67" r="4.5" class="nc-ink"/>
<line x1="90" y1="26" x2="90" y2="62" class="nc-force" stroke-width="2.5" marker-end="url(#arr-p95-red)"/>
<text x="104" y="42" text-anchor="start" font-size="12" font-weight="800" font-style="italic" class="nc-force-f">F<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3"> (Small)</tspan></text>
<text x="90" y="132" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="nc-ink nc-halo-fluid">A<tspan dy="3" font-size="8">1</tspan></text>
<line x1="48" y1="98" x2="48" y2="128" class="nc-dim" stroke-width="1.2" marker-end="url(#arr-p95-ink)"/>
<line x1="52" y1="98" x2="66" y2="98" class="nc-dim" stroke-width="1" stroke-dasharray="2.5 2"/>
<text x="41" y="117" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="nc-ink">d<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="353" y1="164" x2="353" y2="117" class="nc-emerald" stroke-width="2.8" marker-end="url(#arr-p95-emerald)"/>
<text x="364" y="148" text-anchor="start" font-size="12" font-weight="800" font-style="italic" class="nc-emerald-f nc-halo-fluid">F<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3"> (Large)</tspan></text>
<text x="322" y="138" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="nc-ink nc-halo-fluid">A<tspan dy="3" font-size="8">2</tspan></text>
<line x1="432" y1="104" x2="432" y2="90" class="nc-dim" stroke-width="1.2" marker-end="url(#arr-p95-ink)"/>
<line x1="414" y1="98" x2="436" y2="98" class="nc-dim" stroke-width="1" stroke-dasharray="2.5 2"/>
<text x="441" y="102" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="nc-ink">d<tspan dy="2.5" font-size="8">2</tspan></text>
<path d="M 90 156 V 204 H 353 V 172" fill="none" class="nc-indigo" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-p95-ink)"/>
<text x="203" y="172" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="nc-ink">P = F<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">/A</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = F</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">/A</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> (A</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> ≫ A</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">)</tspan></text>
<text x="240" y="236" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="nc-muted">Work Conserved: W<tspan dy="2.5" font-size="8">in</tspan><tspan dy="-2.5"> = F</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">d</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = F</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">d</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> = W</tspan><tspan dy="2.5" font-size="8">out</tspan></text>
</svg>
<figcaption><strong>NCERT Fig. 9.5:</strong> Hydraulic lift multiplying an applied force $F_1$ by the area ratio $A_2 / A_1$ while conserving mechanical work ($F_1 d_1 = F_2 d_2$).</figcaption>
</figure>

When a small downward force $F_1$ pushes the narrow piston of area $A_1$, the pressure generated in the enclosed hydraulic oil is $P = \\dfrac{F_1}{A_1}$. By Pascal's law, this pressure is transmitted undiminished to the wide piston of area $A_2$, producing a multiplied upward thrust:

$$F_2 = P \\cdot A_2 = \\left(\\frac{F_1}{A_1}\\right) A_2 \\implies \\boxed{F_2 = \\left(\\frac{A_2}{A_1}\\right) F_1}$$

Since $A_2 \\gg A_1$, the lift multiplies the input force by the **mechanical advantage** $A_2 / A_1$. However, **energy is not created**: because the hydraulic oil is incompressible, the fluid volume displaced from the narrow cylinder equals the volume entering the wide cylinder ($A_1 d_1 = A_2 d_2$), so $d_2 = \\left(\\dfrac{A_1}{A_2}\\right) d_1$, giving exact equality of work:

$$W_{\\text{out}} = F_2 d_2 = \\left(F_1\\frac{A_2}{A_1}\\right)\\left(d_1\\frac{A_1}{A_2}\\right) = F_1 d_1 = W_{\\text{in}}$$

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Mechanical Advantage vs. Energy Conservation</div>
<p>A hydraulic lift multiplies <strong>force</strong>, never <strong>work or energy</strong>. Lifting a car by just $d_2 = 1\\text{ cm}$ when $A_2 / A_1 = 100$ requires pushing the narrow input piston down by $d_1 = 100\\text{ cm}$!</p>
</div>

<h3>2. Hydraulic Brakes in Automobiles</h3>

When a driver presses the foot brake pedal, a lever drives a narrow piston inside the **master cylinder**, raising the brake fluid pressure uniformly. This pressure is transmitted equally through sealed steel fluid tubes to larger **wheel-cylinder pistons** at every wheel. The pistons expand symmetrically, pressing friction brake shoes/pads against the brake drums or discs simultaneously with equal braking torque on all wheels—retarding the vehicle smoothly without uneven skidding.`,
  },

  {
    id: 'xi-9-not-7',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: 'Part 1 Practice: NCERT Worked Examples & CBSE Self-Check Corner',
    sourceBadge: 'NCERT §9.1–9.2.4 · Practice',
    pyqTag: '3 Step-Marked Examples + 3 Conceptual Checks',
    content: `<h3>NCERT Solved Examples (Full CBSE Step-Marking Format)</h3>

<div class="c11-example-box">
<div class="c11-callout-kicker">NCERT Worked Example 1 &bull; Based on NCERT Example 9.2</div>
<h4 class="c11-callout-title">Ocean Depth Pressure &amp; Force on a Submarine Window</h4>
<p><strong>Problem:</strong> At a depth of $1000\\text{ m}$ in an ocean (taking seawater density $\\rho = 1.03 \\times 10^3\\text{ kg m}^{-3}$, $g = 10\\text{ m s}^{-2}$, atmospheric pressure $P_a = 1.01 \\times 10^5\\text{ Pa}$): <strong>(a)</strong> what is the absolute pressure? <strong>(b)</strong> what is the gauge pressure? <strong>(c)</strong> find the net inward force acting on a submarine observation window of area $20\\text{ cm} \\times 20\\text{ cm}$ if its interior is maintained at sea-level atmospheric pressure.</p>
<p><strong>Step 1 — Given &amp; SI Conversion:</strong> $h = 1000\\text{ m},\\; \\rho = 1.03 \\times 10^3\\text{ kg m}^{-3},\\; g = 10\\text{ m s}^{-2},\\; P_a = 1.01 \\times 10^5\\text{ Pa}$. Window area $A = 0.20\\text{ m} \\times 0.20\\text{ m} = 0.04\\text{ m}^2 = 4 \\times 10^{-2}\\text{ m}^2$.</p>
<p><strong>Step 2 — (b) Gauge Pressure:</strong></p>
$$P_g = P - P_a = \\rho g h = (1.03 \\times 10^3)(10)(1000) = 1.03 \\times 10^7\\text{ Pa} \\approx 102\\text{ atm}$$
<p><strong>Step 3 — (a) Absolute Pressure:</strong></p>
$$P = P_a + \\rho g h = 1.01 \\times 10^5 + 1.03 \\times 10^7 = 1.04 \\times 10^7\\text{ Pa} \\approx 103\\text{ atm}$$
<p><strong>Step 4 — (c) Net Force on Window:</strong> Inside pressure equals $P_a$, so pressure difference across glass is $\\Delta P = P - P_a = P_g = 1.03 \\times 10^7\\text{ Pa}$:</p>
$$F = P_g \\cdot A = (1.03 \\times 10^7)(0.04) = \\mathbf{4.12 \\times 10^5\\text{ N}}$$
<p style="font-size:0.86rem;opacity:0.9;">(Equivalent to supporting the weight of roughly $42\\text{ metric tons}$ on a $20\\text{ cm}$ square window!)</p>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">NCERT Worked Example 2 &bull; Based on NCERT Example 9.5</div>
<h4 class="c11-callout-title">Hydraulic Car Lift Supporting a $3000\\text{ kg}$ Car</h4>
<p><strong>Problem:</strong> A hydraulic automobile lift is designed to lift cars with a maximum mass of $3000\\text{ kg}$. The area of cross-section of the piston carrying the load is $425\\text{ cm}^2$, and the narrow input cylinder has radius $r_1 = 5\\text{ cm}$. What maximum pressure would the smaller piston have to bear, and what downward force $F_1$ must be applied on the narrow piston? ($g = 9.8\\text{ m s}^{-2}$)</p>
<p><strong>Step 1 — Load Force &amp; Areas in SI:</strong> Load $F_2 = mg = 3000 \\times 9.8 = 2.94 \\times 10^4\\text{ N}$. Wide piston area $A_2 = 425\\text{ cm}^2 = 4.25 \\times 10^{-2}\\text{ m}^2$. Narrow cylinder area $A_1 = \\pi r_1^2 = 3.1416 \\times (0.05\\text{ m})^2 = 7.854 \\times 10^{-3}\\text{ m}^2$.</p>
<p><strong>Step 2 — Maximum Pressure Transmitted (Pascal's Law):</strong></p>
$$P = \\frac{F_2}{A_2} = \\frac{2.94 \\times 10^4}{4.25 \\times 10^{-2}} = \\mathbf{6.92 \\times 10^5\\text{ Pa}}$$
<p>Because pressure is transmitted undiminished at the same level, the smaller piston bears this exact pressure $6.92 \\times 10^5\\text{ Pa}$ ($\approx 6.8\\text{ atm}$).</p>
<p><strong>Step 3 — Downward Input Force on Narrow Cylinder:</strong></p>
$$F_1 = P \\cdot A_1 = (6.92 \\times 10^5)(7.854 \\times 10^{-3}) \\approx \\mathbf{5.43 \\times 10^3\\text{ N}}$$
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">NCERT Worked Example 3 &bull; Based on NCERT Example 9.4</div>
<h4 class="c11-callout-title">U-Tube Balancing Water ($10\\text{ cm}$) and Spirit ($12.5\\text{ cm}$) Over Mercury</h4>
<p><strong>Problem:</strong> Two arms of a U-tube contain mercury at the same horizontal level. When $10.0\\text{ cm}$ of water is poured into one arm and $12.5\\text{ cm}$ of methylated spirit into the other, the mercury levels remain at the exact same height in both limbs. <strong>(a)</strong> Find the relative density of spirit. <strong>(b)</strong> If $15.0\\text{ cm}$ of water and spirit each are further poured into their respective arms, what is the difference in mercury levels? ($\\rho_{\\text{Hg}} = 13.6\\text{ g cm}^{-3}$)</p>
<p><strong>Step 1 — (a) Relative Density from Equal Base Pressure:</strong> Since mercury surfaces lie at the same horizontal level, hydrostatic pressures of water and spirit match:</p>
$$P_a + \\rho_w g h_w = P_a + \\rho_s g h_s \\implies \\rho_s = \\rho_w \\frac{h_w}{h_s} = (1.0)\\left(\\frac{10.0}{12.5}\\right) = \\mathbf{0.80\\text{ g cm}^{-3}}$$
<p>Hence, the relative density of spirit is <strong>$0.80$</strong>.</p>
<p><strong>Step 2 — (b) Mercury Shift After Adding $15.0\\text{ cm}$ More on Each Side:</strong> New column heights: water $H_w = 10.0 + 15.0 = 25.0\\text{ cm}$; spirit $H_s = 12.5 + 15.0 = 27.5\\text{ cm}$. Water exerts greater hydrostatic head ($25.0 \\times 1.0 > 27.5 \\times 0.80 = 22.0$), pushing mercury down in the water arm until the spirit arm stands higher by $h_{\\text{Hg}}$:</p>
$$\\rho_w g H_w = \\rho_s g H_s + \\rho_{\\text{Hg}} g h_{\\text{Hg}} \\implies (1.0)(25.0) = (0.80)(27.5) + 13.6\\, h_{\\text{Hg}}$$
$$13.6\\, h_{\\text{Hg}} = 25.0 - 22.0 = 3.0 \\implies h_{\\text{Hg}} = \\frac{3.0}{13.6} \\approx \\mathbf{0.221\\text{ cm}}$$
</div>

<h3>CBSE Self-Check Corner (Click to Reveal Marking Scheme Answer)</h3>

<details class="c11-selfcheck-item">
<summary><span>Q1 (2 Marks): Why are the base walls of a concrete dam built much thicker than its top?</span><span class="text-xs font-semibold text-blue-600 dark:text-sky-400 shrink-0">Reveal Answer ▾</span></summary>
<div class="c11-selfcheck-ans">Liquid gauge pressure increases linearly with vertical depth according to <strong>$P_g = \\rho g h$</strong>. Near the bottom of the reservoir ($h$ large), water exerts an enormous horizontal outward thrust ($F = P A$) on the dam face. Making the base much wider and thicker provides the necessary structural strength and resisting moment to withstand this maximum bottom pressure and prevent overturning.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q2 (1 Mark): Why is human blood pressure noticeably greater at the feet than at the brain when standing upright?</span><span class="text-xs font-semibold text-blue-600 dark:text-sky-400 shrink-0">Reveal Answer ▾</span></summary>
<div class="c11-selfcheck-ans">Because blood acts as a nearly continuous fluid column of density $\\rho_{\\text{blood}} \\approx 1.06 \\times 10^3\\text{ kg m}^{-3}$ spanning a vertical height $h \\approx 1.4\\text{–}1.6\\text{ m}$ between the head and feet, hydrostatic pressure increases downward by $\\Delta P = \\rho_{\\text{blood}} g h$. Thus arterial blood pressure at the feet exceeds that at the brain by roughly $\\rho g h$.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q3 (Assertion–Reason): A: Equal heights of water in a narrow straw and a wide funnel produce equal base pressure. R: Slanted walls of a wide funnel exert upward normal reaction components that support part of the liquid weight.</span><span class="text-xs font-semibold text-blue-600 dark:text-sky-400 shrink-0">Reveal Answer ▾</span></summary>
<div class="c11-selfcheck-ans"><strong>Correct Option: (a) Both Assertion (A) and Reason (R) are true, and (R) is the correct explanation of (A).</strong><br>Gauge pressure at depth $h$ is $P_g = \\rho g h$, independent of container shape (Hydrostatic Paradox). The extra weight of water above the flared sides of the funnel is balanced by upward vertical components of the wall normal reaction, so the base bears only the force corresponding to $\\rho g h \\cdot A_{\\text{base}}$.</div>
</details>`,
  },
];
