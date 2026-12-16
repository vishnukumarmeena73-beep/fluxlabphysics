import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 2 OF 3 — SECTIONS 9.3 THROUGH 9.5.1 (FLUID DYNAMICS & VISCOSITY)
   LaTeX / TikZ Handout Short-Notes Format • CBSE / NCERT 2026–27 Rationalized
   (Strict Syllabus Lock: No Venturi-meter, Blood Flow, or Reynolds Number)
   ============================================================================ */

export const CLASS11_CH9_PART2_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-8',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.3 Streamline Flow & Equation of Continuity',
    sourceBadge: 'NCERT §9.3 · Part 2 of 3',
    pyqTag: 'Always-Open Derivation • Conservation of Mass',
    content: `- **Steady (Streamline) Flow:** Velocity of fluid particles passing any fixed point remains constant in time.
- **Streamline Properties:**
  1. Tangent at any point gives fluid velocity direction at that point.
  2. **Two streamlines never intersect** (otherwise a particle at the intersection would have two velocities simultaneously).
  3. Crowded streamlines $\\implies$ higher speed; widely spaced streamlines $\\implies$ lower speed.
- **Turbulent Flow & Critical Velocity ($v_c$):** Beyond a limiting speed called **critical velocity ($v_c$)**, steady flow turns irregular with eddies and swirls (turbulent).

<section class="c11-inline-deriv" id="deriv-equation-of-continuity">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Equation of Continuity</span>
</div>
<p><strong>Setup:</strong> Consider steady flow of an incompressible fluid (density $\\rho$) through a pipe of varying cross-section ($A_1, v_1$ at inlet $P$; $A_2, v_2$ at outlet $Q$).</p>
<figure class="c11-tikz-card" id="fig-9-6-continuity">
<svg class="c11-tikz-svg" viewBox="0 0 460 205" width="100%" role="img" aria-label="TikZ diagram of tapering flow tube narrowing from inlet P (area A1) to outlet Q (area A2) showing streamlines and velocity arrows v1 and v2">
<defs>
<marker id="tk-arr-96" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<rect x="84" y="54" width="28" height="104" rx="2" class="tk-prism-side" stroke-width="0.9"/>
<ellipse cx="98" cy="106" rx="8" ry="52" class="tk-geom-dashed" stroke-width="1"/>
<rect x="332" y="80" width="52" height="52" rx="2" class="tk-prism-side" stroke-width="0.9"/>
<ellipse cx="358" cy="106" rx="5.5" ry="26" class="tk-geom-dashed" stroke-width="1"/>
<path d="M 52 54 H 136 C 202 54 242 80 306 80 H 416" class="tk-geom" stroke-width="1.35"/>
<path d="M 52 158 H 136 C 202 158 242 128 306 132 H 416" class="tk-geom" stroke-width="1.35"/>
<path d="M 60 74 H 140 C 202 74 242 90 306 90 H 406" class="tk-liq" stroke-width="1.1"/>
<path d="M 60 95 H 140 C 202 95 242 100 306 100 H 406" class="tk-liq" stroke-width="1.1"/>
<path d="M 60 117 H 140 C 202 117 242 112 306 112 H 406" class="tk-liq" stroke-width="1.1"/>
<path d="M 60 138 H 140 C 202 138 242 122 306 122 H 406" class="tk-liq" stroke-width="1.1"/>
<ellipse cx="64" cy="106" rx="8.5" ry="52" class="tk-geom" stroke-width="1.2"/>
<ellipse cx="410" cy="106" rx="5" ry="26" class="tk-geom" stroke-width="1.2"/>
<line x1="84" y1="36" x2="112" y2="36" class="tk-cyan" stroke-width="1.3" marker-start="url(#tk-arr-96)" marker-end="url(#tk-arr-96)"/>
<line x1="84" y1="32" x2="84" y2="50" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="112" y1="32" x2="112" y2="50" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="98" y="25" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">Δx<tspan dy="2" font-size="8">1</tspan><tspan dy="-2" dx="1"> = v</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2" dx="0.5">Δt</tspan></text>
<line x1="332" y1="62" x2="384" y2="62" class="tk-cyan" stroke-width="1.3" marker-start="url(#tk-arr-96)" marker-end="url(#tk-arr-96)"/>
<line x1="332" y1="58" x2="332" y2="76" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="384" y1="58" x2="384" y2="76" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="358" y="51" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">Δx<tspan dy="2" font-size="8">2</tspan><tspan dy="-2" dx="1"> = v</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2" dx="0.5">Δt</tspan></text>
<line x1="36" y1="106" x2="80" y2="106" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-96)"/>
<text x="28" y="109" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f">v<tspan dy="2.5" font-size="8.5">1</tspan></text>
<line x1="366" y1="106" x2="438" y2="106" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-96)"/>
<text x="444" y="109" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-cyan-f">v<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="98" y="177" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">P (A<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">)</tspan></text>
<text x="358" y="154" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Q (A<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> &lt; A</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">)</tspan></text>
</svg>
<figcaption><strong>Fig. 9.6:</strong> Steady incompressible flow narrowing from cross-section $P$ ($A_1$) to $Q$ ($A_2$): equal fluid volumes $\\Delta V = A_1 v_1 \\Delta t = A_2 v_2 \\Delta t$ force higher velocity $v_2 \\gt v_1$.</figcaption>
</figure>
<p>In small time interval $\\Delta t$:</p>
<ol>
<li>Mass entering at $P$: $\\Delta m_1 = \\rho A_1 (v_1 \\Delta t)$</li>
<li>Mass leaving at $Q$: $\\Delta m_2 = \\rho A_2 (v_2 \\Delta t)$</li>
</ol>
<p>By conservation of mass ($\\Delta m_1 = \\Delta m_2$):</p>
$$\\rho A_1 v_1 \\Delta t = \\rho A_2 v_2 \\Delta t$$
$$\\boxed{A_1 v_1 = A_2 v_2 \\quad \\text{or} \\quad A v = \\text{constant}}$$
<ul>
<li><strong>Physical Result:</strong> $v \\propto \\dfrac{1}{A}$ (narrower neck $\\implies$ faster flow); $Av = \\dfrac{\\Delta V}{\\Delta t}$ is the <strong>volume flux (flow rate)</strong>.</li>
</ul>
</section>`,
  },

  {
    id: 'xi-9-not-9',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.4 Bernoulli's Principle",
    sourceBadge: 'NCERT §9.4 · 5-Mark Board Derivation',
    pyqTag: 'Always-Open Derivation • Work–Energy Theorem',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Principle Statement</div>
<p><strong>Bernoulli's Principle:</strong> Along a streamline of a steady, incompressible, non-viscous fluid, the sum of pressure energy, kinetic energy per unit volume, and gravitational potential energy per unit volume remains constant.</p>
</div>

<section class="c11-inline-deriv" id="deriv-bernoullis-principle">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Bernoulli's Equation (NCERT Fig. 9.10)</span>
</div>
<p><strong>Setup:</strong> Consider an ideal fluid of density $\\rho$ flowing steadily from lower end $B$ ($A_1, P_1, v_1, h_1$) to upper end $D$ ($A_2, P_2, v_2, h_2$).</p>
<figure class="c11-tikz-card" id="fig-9-7-bernoulli">
<svg class="c11-tikz-svg" viewBox="0 0 480 250" width="100%" role="img" aria-label="TikZ Bernoulli curved pipe rising from section B at height h1 to section D at height h2 showing forces P1 A1, P2 A2, velocities v1, v2, and ground datum">
<defs>
<marker id="tk-arr-97" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="28" y1="222" x2="452" y2="222" class="tk-geom-dashed" stroke-width="1.2"/>
<text x="450" y="236" text-anchor="end" font-size="9.5" font-weight="600" class="tk-muted">Ground Datum (h = 0)</text>
<path d="M 80 132 H 124 C 204 132 232 46 336 46 H 396 V 78 H 336 C 254 78 216 184 124 184 H 80 Z" class="tk-prism-side" fill-opacity="0.22" stroke="none"/>
<path d="M 80 132 H 124 C 204 132 232 46 336 46 H 396" class="tk-geom" stroke-width="1.35"/>
<path d="M 80 184 H 124 C 216 184 254 78 336 78 H 396" class="tk-geom" stroke-width="1.35"/>
<path d="M 80 148 H 126 C 208 148 238 56 336 56 H 396" class="tk-liq" stroke-width="1"/>
<path d="M 80 168 H 126 C 212 168 246 68 336 68 H 396" class="tk-liq" stroke-width="1"/>
<rect x="80" y="132" width="32" height="52" class="tk-prism-face" stroke-width="1.15"/>
<rect x="344" y="46" width="44" height="32" class="tk-prism-face" stroke-width="1.15"/>
<text x="80" y="125" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">B</text>
<text x="112" y="125" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">C</text>
<text x="344" y="39" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">D</text>
<text x="388" y="39" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">E</text>
<line x1="36" y1="158" x2="76" y2="158" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-97)"/>
<text x="54" y="147" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">P<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5" dx="0.5">A</tspan><tspan dy="2.5" font-size="8">1</tspan></text>
<text x="64" y="174" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">v<tspan dy="2.5" font-size="8">1</tspan></text>
<text x="96" y="198" text-anchor="middle" font-size="9.5" font-weight="600" font-style="italic" class="tk-muted">v<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">Δt</tspan></text>
<line x1="436" y1="62" x2="392" y2="62" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-97)"/>
<text x="418" y="51" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">P<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5" dx="0.5">A</tspan><tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="348" y1="22" x2="386" y2="22" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-97)"/>
<text x="366" y="15" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">v<tspan dy="2.5" font-size="8">2</tspan></text>
<text x="366" y="92" text-anchor="middle" font-size="9.5" font-weight="600" font-style="italic" class="tk-muted">v<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">Δt</tspan></text>
<line x1="138" y1="158" x2="152" y2="158" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="145" y1="161" x2="145" y2="219" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-97)" marker-end="url(#tk-arr-97)"/>
<text x="152" y="200" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">h<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="320" y1="62" x2="334" y2="62" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="326" y1="65" x2="326" y2="219" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-97)" marker-end="url(#tk-arr-97)"/>
<text x="318" y="148" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">h<tspan dy="2.5" font-size="8">2</tspan></text>
</svg>
<figcaption><strong>Fig. 9.7:</strong> Ideal steady flow from lower inlet $B$ ($A_1, P_1, v_1, h_1$) to elevated outlet $D$ ($A_2, P_2, v_2, h_2$).</figcaption>
</figure>
<p>In time $\\Delta t$, mass $\\Delta m = \\rho\\,\\Delta V$ shifts from $BC$ ($\\Delta x_1 = v_1\\Delta t$) to $DE$ ($\\Delta x_2 = v_2\\Delta t$), where $A_1\\Delta x_1 = A_2\\Delta x_2 = \\Delta V$:</p>
<ol>
<li>Net work done by pressure forces: $W = P_1 A_1 \\Delta x_1 - P_2 A_2 \\Delta x_2 = (P_1 - P_2)\\Delta V$</li>
<li>Change in kinetic energy: $\\Delta K = \\dfrac{1}{2}\\Delta m (v_2^2 - v_1^2) = \\dfrac{1}{2}\\rho\\Delta V (v_2^2 - v_1^2)$</li>
<li>Change in potential energy: $\\Delta U = \\Delta m\\, g (h_2 - h_1) = \\rho\\Delta V g (h_2 - h_1)$</li>
</ol>
<p>Applying Work–Energy Theorem ($W = \\Delta K + \\Delta U$):</p>
$$(P_1 - P_2)\\Delta V = \\frac{1}{2}\\rho\\Delta V (v_2^2 - v_1^2) + \\rho\\Delta V g (h_2 - h_1)$$
<p>Dividing by $\\Delta V$ and grouping terms at each end:</p>
$$P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g h_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g h_2$$
$$\\boxed{P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}}$$
<ul>
<li><strong>Horizontal pipe ($h_1 = h_2$):</strong> $P + \\frac{1}{2}\\rho v^2 = \\text{constant}$ (speed increases $\\implies$ pressure drops).</li>
<li><strong>Static fluid ($v_1 = v_2 = 0$):</strong> $P_1 - P_2 = \\rho g (h_2 - h_1)$ (reduces to hydrostatic law).</li>
<li><strong>Valid strictly for:</strong> Steady, incompressible, non-viscous, and irrotational flow.</li>
</ul>
</section>`,
  },

  {
    id: 'xi-9-not-10',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.4.1 Speed of Efflux: Torricelli's Law",
    sourceBadge: 'NCERT §9.4.1 · Board Derivation',
    pyqTag: 'Always-Open Derivation • Efflux Speed',
    content: `<section class="c11-inline-deriv" id="deriv-torricelli-law">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Torricelli's Law (Open Tank Efflux)</span>
</div>
<p><strong>Setup:</strong> Wide tank (area $A_2$, surface pressure $P$, height $y_2$) with a small side orifice (area $A_1 \\ll A_2$, open to $P_a$, height $y_1$), where depth $h = y_2 - y_1$.</p>
<figure class="c11-tikz-card" id="fig-9-8-torricelli">
<svg class="c11-tikz-svg" viewBox="0 0 460 250" width="100%" role="img" aria-label="TikZ diagram of Torricelli's Law showing wide open tank filled to height y2, small side orifice at height y1, vertical depth h, and cyan parabolic efflux jet v1">
<defs>
<marker id="tk-arr-98" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="34" y1="220" x2="426" y2="220" class="tk-geom" stroke-width="1.35"/>
<line x1="116" y1="86" x2="246" y2="86" class="tk-liq" stroke-width="1"/>
<line x1="116" y1="108" x2="246" y2="108" class="tk-liq" stroke-width="1"/>
<line x1="116" y1="130" x2="246" y2="130" class="tk-liq" stroke-width="1"/>
<line x1="116" y1="154" x2="246" y2="154" class="tk-liq" stroke-width="1"/>
<line x1="116" y1="178" x2="246" y2="178" class="tk-liq" stroke-width="1"/>
<line x1="116" y1="202" x2="246" y2="202" class="tk-liq" stroke-width="1"/>
<ellipse cx="181" cy="36" rx="68" ry="9" class="tk-geom" stroke-width="1.3"/>
<line x1="113" y1="36" x2="113" y2="220" class="tk-geom" stroke-width="1.35"/>
<line x1="249" y1="36" x2="249" y2="148" class="tk-geom" stroke-width="1.35"/>
<line x1="249" y1="158" x2="249" y2="220" class="tk-geom" stroke-width="1.35"/>
<ellipse cx="181" cy="64" rx="68" ry="8" class="tk-geom" stroke-width="1.2"/>
<line x1="146" y1="22" x2="146" y2="57" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-98)"/>
<line x1="181" y1="22" x2="181" y2="57" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-98)"/>
<line x1="216" y1="22" x2="216" y2="57" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-98)"/>
<text x="256" y="39" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">P<tspan dy="2.5" font-size="8">a</tspan><tspan dy="-2.5"> (A</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">)</tspan></text>
<line x1="250" y1="153" x2="294" y2="153" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-98)"/>
<path d="M 249 153 Q 332 154 388 218" class="tk-cyan" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#tk-arr-98)"/>
<text x="300" y="143" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f tk-halo">v<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = √(2gh)</tspan></text>
<line x1="251" y1="157" x2="262" y2="184" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="255" y="196" text-anchor="start" font-size="9.5" font-weight="600" class="tk-muted">Orifice (A<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> ≪ A</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">)</tspan></text>
<line x1="46" y1="64" x2="111" y2="64" class="tk-geom-dashed" stroke-width="1"/>
<line x1="88" y1="153" x2="113" y2="153" class="tk-geom-dashed" stroke-width="1"/>
<line x1="52" y1="67" x2="52" y2="217" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-98)" marker-end="url(#tk-arr-98)"/>
<text x="45" y="145" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">y<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="94" y1="67" x2="94" y2="150" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-98)" marker-end="url(#tk-arr-98)"/>
<text x="87" y="112" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">h</text>
<line x1="94" y1="156" x2="94" y2="217" class="tk-cyan" stroke-width="1.4" marker-start="url(#tk-arr-98)" marker-end="url(#tk-arr-98)"/>
<text x="87" y="191" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">y<tspan dy="2.5" font-size="8">1</tspan></text>
</svg>
<figcaption><strong>Fig. 9.8:</strong> Speed of efflux from a small orifice at depth $h = y_2 - y_1$ below the free surface.</figcaption>
</figure>
<ul>
<li>From continuity: $v_2 = \\dfrac{A_1}{A_2}v_1 \\approx 0$ (since $A_2 \\gg A_1$).</li>
</ul>
<p>Applying Bernoulli's equation between orifice (1) and free surface (2):</p>
$$P_a + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1 = P + 0 + \\rho g y_2$$
$$\\frac{1}{2}\\rho v_1^2 = (P - P_a) + \\rho g h \\implies v_1 = \\sqrt{2gh + \\frac{2(P - P_a)}{\\rho}}$$
<p>For an open tank ($P = P_a$):</p>
$$\\boxed{v_1 = \\sqrt{2gh}} \\quad (\\text{Torricelli's Law})$$
<ul>
<li><strong>Key Insight:</strong> Efflux speed equals the free-fall speed acquired by a body dropped from vertical height $h$.</li>
</ul>
</section>`,
  },

  {
    id: 'xi-9-not-11',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.4.2 Dynamic Lift (Magnus Effect & Aerofoil)',
    sourceBadge: 'NCERT §9.4.2 · Part 2 of 3',
    pyqTag: 'Bernoulli Applications • Board Conceptual',
    content: `<figure class="c11-tikz-card" id="fig-9-9-dynamic-lift">
<svg class="c11-tikz-svg" viewBox="0 0 500 225" width="100%" role="img" aria-label="TikZ side-by-side panels showing Magnus effect on a spinning ball (left) and dynamic lift on an aerofoil wing (right)">
<defs>
<marker id="tk-arr-99" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="211" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(a) Magnus Effect (Spinning Ball)</text>
<path d="M 32 76 Q 125 60 226 88" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 32 90 Q 125 74 226 100" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 32 104 Q 125 88 226 112" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 32 148 Q 125 162 226 154" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 32 170 Q 125 182 226 176" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<circle cx="125" cy="122" r="24" class="tk-prism-face" stroke-width="1.35"/>
<path d="M 111 112 A 17 17 0 0 1 139 112" class="tk-geom" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<text x="125" y="132" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">Spin ω</text>
<line x1="125" y1="98" x2="125" y2="48" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-99)"/>
<text x="132" y="56" text-anchor="start" font-size="10" font-weight="700" class="tk-cyan-f tk-halo">Dynamic Lift</text>
<text x="58" y="56" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">High v, Low P</text>
<text x="125" y="198" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">Low v, High P</text>
<text x="375" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(b) Aerofoil (Wing)</text>
<path d="M 272 82 Q 360 58 472 96" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 272 96 Q 360 72 472 108" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 272 110 Q 360 86 472 120" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 272 146 Q 368 156 472 150" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 272 168 Q 368 178 472 172" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-arr-99)"/>
<path d="M 310 116 C 322 95 380 96 442 132 C 390 129 330 132 310 116 Z" class="tk-prism-face" stroke-width="1.35"/>
<line x1="368" y1="100" x2="368" y2="48" class="tk-cyan" stroke-width="1.6" marker-end="url(#tk-arr-99)"/>
<text x="376" y="58" text-anchor="start" font-size="10.5" font-weight="700" class="tk-cyan-f tk-halo">Lift</text>
<text x="374" y="196" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">v<tspan dy="2" font-size="7.5">top</tspan><tspan dy="-2"> &gt; v</tspan><tspan dy="2" font-size="7.5">bot</tspan><tspan dy="-2"> ⇒ P</tspan><tspan dy="2" font-size="7.5">top</tspan><tspan dy="-2"> &lt; P</tspan><tspan dy="2" font-size="7.5">bot</tspan></text>
</svg>
<figcaption><strong>Fig. 9.9:</strong> <em>(a)</em> Magnus deflection of a spinning ball; <em>(b)</em> Upward pressure-difference lift on a cambered aerofoil.</figcaption>
</figure>

- **Magnus Effect (Spinning Ball):** Spin drags boundary air $\\implies$ higher net airspeed &amp; lower pressure above ($v_{\\text{top}} > v_{\\text{bot}},\\; P_{\\text{top}} < P_{\\text{bot}}$) $\\implies$ net transverse **dynamic lift** curves the trajectory.
- **Aerofoil (Airplane Wing):** Convex upper camber forces faster airflow over the top ($v_{\\text{top}} > v_{\\text{bottom}}$) $\\implies P_{\\text{top}} < P_{\\text{bottom}}$ $\\implies$ upward dynamic lift:

$$\\boxed{F_{\\text{lift}} = \\Delta P \\cdot A = \\frac{1}{2}\\rho\\left(v_{\\text{top}}^2 - v_{\\text{bottom}}^2\\right) A}$$`,
  },

  {
    id: 'xi-9-not-12',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.5 Viscosity & Coefficient of Viscosity',
    sourceBadge: 'NCERT §9.5 · Part 2 of 3',
    pyqTag: 'Couette Shear, Units & Temperature Trap',
    content: `- **Definition:** Internal tangential resistive force opposing relative motion between adjacent fluid layers.

<figure class="c11-tikz-card" id="fig-9-10-viscosity-stokes">
<svg class="c11-tikz-svg" viewBox="0 0 500 230" width="100%" role="img" aria-label="TikZ panels showing Couette laminar viscous shear profile (left) and falling sphere FBD with terminal velocity v-t curve (right)">
<defs>
<marker id="tk-arr-910" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-cyan-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="216" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(a) Laminar Viscous Shear</text>
<line x1="48" y1="186" x2="214" y2="186" class="tk-geom" stroke-width="1.5"/>
<path d="M 54 186 L 48 194 M 68 186 L 62 194 M 82 186 L 76 194 M 96 186 L 90 194 M 110 186 L 104 194 M 124 186 L 118 194 M 138 186 L 132 194 M 152 186 L 146 194 M 166 186 L 160 194 M 180 186 L 174 194 M 194 186 L 188 194 M 208 186 L 202 194" class="tk-geom" stroke-width="0.95"/>
<text x="131" y="209" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-muted">Fixed Plate (v = 0)</text>
<rect x="58" y="64" width="136" height="12" class="tk-piston" stroke-width="1.25"/>
<text x="126" y="57" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">Moving Plate (Area A)</text>
<line x1="194" y1="70" x2="232" y2="70" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-910)"/>
<text x="215" y="62" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-cyan-f">F, v</text>
<line x1="36" y1="78" x2="36" y2="183" class="tk-cyan" stroke-width="1.35" marker-start="url(#tk-arr-910)" marker-end="url(#tk-arr-910)"/>
<text x="29" y="134" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-cyan-f">l</text>
<line x1="76" y1="186" x2="152" y2="76" class="tk-geom-dashed" stroke-width="1.1"/>
<line x1="76" y1="168" x2="88" y2="168" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<line x1="76" y1="148" x2="102" y2="148" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<line x1="76" y1="128" x2="116" y2="128" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<line x1="76" y1="108" x2="130" y2="108" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<line x1="76" y1="88" x2="144" y2="88" class="tk-cyan" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<text x="375" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(b) Falling Sphere &amp; Terminal Speed</text>
<rect x="266" y="48" width="60" height="148" class="tk-geom-dashed" stroke-width="1"/>
<circle cx="296" cy="118" r="13" class="tk-prism-face" stroke-width="1.3"/>
<text x="313" y="122" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">a</text>
<line x1="296" y1="131" x2="296" y2="176" class="tk-cyan" stroke-width="1.5" marker-end="url(#tk-arr-910)"/>
<text x="303" y="164" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">W</text>
<line x1="289" y1="105" x2="289" y2="70" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-910)"/>
<text x="284" y="76" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-cyan-f">F<tspan dy="2" font-size="7.5">B</tspan></text>
<line x1="303" y1="105" x2="303" y2="62" class="tk-cyan" stroke-width="1.4" marker-end="url(#tk-arr-910)"/>
<text x="308" y="72" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-cyan-f">F<tspan dy="2" font-size="7.5">v</tspan></text>
<line x1="352" y1="188" x2="480" y2="188" class="tk-geom" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<line x1="352" y1="188" x2="352" y2="56" class="tk-geom" stroke-width="1.3" marker-end="url(#tk-arr-910)"/>
<text x="480" y="201" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-ink">t</text>
<text x="346" y="64" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-ink">v</text>
<line x1="352" y1="84" x2="472" y2="84" class="tk-geom-dashed" stroke-width="1.1"/>
<text x="347" y="88" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-cyan-f">v<tspan dy="2" font-size="7.5">t</tspan></text>
<path d="M 352 188 C 370 116 394 87 470 85" class="tk-cyan" stroke-width="1.7"/>
</svg>
<figcaption><strong>Fig. 9.10:</strong> <em>(a)</em> Linear velocity gradient $v/l$ across sheared fluid film; <em>(b)</em> Force balance ($F_v + F_B = W$) leading asymptotically to terminal velocity $v_t$.</figcaption>
</figure>

- **Coefficient of Viscosity ($\\eta$):** Ratio of shearing stress ($F/A$) to strain rate / velocity gradient ($v/l = dv/dx$):

$$\\eta = \\frac{F/A}{v/l} \\implies \\boxed{F = \\eta A \\frac{v}{l} = \\eta A \\frac{dv}{dx}}$$

- **SI Unit:** $\\text{Pa}\\cdot\\text{s} = \\text{N s m}^{-2} = \\text{poiseuille (Pl)}$ ($1\\text{ Pl} = 10\\text{ poise}$) &nbsp;&bull;&nbsp; **Dimensions:** $[M^1 L^{-1} T^{-1}]$.

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Temperature Effect on Viscosity</div>
<p><strong>Liquids:</strong> $\\eta$ <strong>decreases</strong> with rising temperature (intermolecular cohesion weakens).<br><strong>Gases:</strong> $\\eta$ <strong>increases</strong> with rising temperature (faster molecules transfer more momentum across layers).</p>
</div>`,
  },

  {
    id: 'xi-9-not-13',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.5.1 Stokes' Law & Terminal Velocity",
    sourceBadge: 'NCERT §9.5.1 · Board Derivation',
    pyqTag: 'Always-Open Derivation • Viscous Drag',
    content: `- **Stokes' Law:** Viscous drag acting opposite to motion on a smooth sphere of radius $a$ moving at speed $v$ in a fluid of viscosity $\\eta$:

$$\\boxed{F_v = 6\\pi\\eta a v}$$

<section class="c11-inline-deriv" id="deriv-terminal-velocity">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Terminal Velocity ($v_t$)</span>
</div>
<p><strong>Setup:</strong> Sphere of radius $a$ and density $\\rho$ falling vertically through a viscous fluid of density $\\sigma$ and viscosity $\\eta$.</p>
<p>Forces acting on the sphere:</p>
<ol>
<li>Downward weight: $W = \\dfrac{4}{3}\\pi a^3 \\rho g$</li>
<li>Upward buoyant force: $F_B = \\dfrac{4}{3}\\pi a^3 \\sigma g$</li>
<li>Upward viscous drag: $F_v = 6\\pi\\eta a v$</li>
</ol>
<p>At constant <strong>terminal velocity ($v = v_t$)</strong>, net acceleration vanishes ($F_{\\text{up}} = F_{\\text{down}}$):</p>
$$F_v + F_B = W$$
$$6\\pi\\eta a v_t + \\frac{4}{3}\\pi a^3 \\sigma g = \\frac{4}{3}\\pi a^3 \\rho g$$
$$6\\pi\\eta a v_t = \\frac{4}{3}\\pi a^3 (\\rho - \\sigma) g$$
$$\\boxed{v_t = \\frac{2 a^2 (\\rho - \\sigma) g}{9 \\eta}}$$
<ul>
<li><strong>Key Scaling:</strong> $v_t \\propto a^2$ and $v_t \\propto \\dfrac{1}{\\eta}$.</li>
<li><strong>Sign Note:</strong> If $\\rho \\lt \\sigma$ (e.g., air bubble rising in water), $v_t$ reverses direction $\\implies$ sphere accelerates upward until reaching steady ascent speed.</li>
</ul>
</section>`,
  },
];

export const CLASS11_CH9_PART2_EXAMPLES_HTML = `<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 4 &bull; NCERT Ex 9.6 (Airplane Wing Dynamic Lift)</div>
<p><strong>Problem:</strong> Wing area $A = 25\\text{ m}^2$; air speed is $v_1 = 180\\text{ km h}^{-1}$ below and $v_2 = 234\\text{ km h}^{-1}$ above ($\\rho = 1.0\\text{ kg m}^{-3}$, $g = 9.8\\text{ m s}^{-2}$). Find plane mass supported.</p>
<ul>
<li><strong>Speeds (SI):</strong> $v_1 = 50\\text{ m s}^{-1}$, &nbsp;$v_2 = 65\\text{ m s}^{-1}$</li>
<li><strong>Pressure Difference:</strong> $\\Delta P = \\dfrac{1}{2}\\rho (v_2^2 - v_1^2) = \\dfrac{1}{2}(1.0)(65^2 - 50^2) = 862.5\\text{ Pa}$</li>
<li><strong>Lift Force &amp; Mass:</strong> $F = \\Delta P \\cdot A = 862.5 \\times 25 = 2.16 \\times 10^4\\text{ N} \\implies m = \\dfrac{F}{g} \\approx \\mathbf{2200\\text{ kg}}$</li>
</ul>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 5 &bull; NCERT Ex 9.8 (Oil Film Viscosity)</div>
<p><strong>Problem:</strong> Plate area $A = 0.10\\text{ m}^2$, oil thickness $l = 0.30\\text{ mm}$, pulled by $m = 0.010\\text{ kg}$ at steady $v = 0.085\\text{ m s}^{-1}$ ($g = 9.8\\text{ m s}^{-2}$). Find $\\eta$.</p>
<ul>
<li><strong>Given (SI):</strong> $F = mg = 0.098\\text{ N}$; &nbsp;$l = 3.0 \\times 10^{-4}\\text{ m}$</li>
<li><strong>Viscosity:</strong> $\\eta = \\dfrac{Fl}{Av} = \\dfrac{0.098 \\times 3.0 \\times 10^{-4}}{0.10 \\times 0.085} = \\mathbf{3.46 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}}$</li>
</ul>
</div>

<div class="c11-example-box">
<div class="c11-callout-kicker">Worked Example 6 &bull; NCERT Ex 9.9 (Terminal Velocity of Copper Ball)</div>
<p><strong>Problem:</strong> Copper sphere ($a = 2.0\\text{ mm}$, $\\rho = 8.9 \\times 10^3\\text{ kg m}^{-3}$) falls through oil ($\\sigma = 1.5 \\times 10^3\\text{ kg m}^{-3}$) at $v_t = 6.5\\text{ cm s}^{-1}$. Find $\\eta$.</p>
<ul>
<li><strong>Given (SI):</strong> $a = 2.0 \\times 10^{-3}\\text{ m}$; &nbsp;$v_t = 0.065\\text{ m s}^{-1}$; &nbsp;$\\rho - \\sigma = 7.4 \\times 10^3\\text{ kg m}^{-3}$</li>
<li><strong>Viscosity:</strong> $\\eta = \\dfrac{2 a^2 (\\rho - \\sigma) g}{9 v_t} = \\dfrac{2(2.0 \\times 10^{-3})^2(7.4 \\times 10^3)(9.8)}{9 \\times 0.065} = \\mathbf{0.99\\text{ Pa}\\cdot\\text{s}}$</li>
</ul>
</div>`;

export const CLASS11_CH9_PART2_SELFCHECK_HTML = `<details class="c11-selfcheck-item">
<summary><span>Q4 (1M): Why does a falling water stream from a tap become narrower as it descends?</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans">Gravity accelerates the falling stream ($v$ increases downward); by continuity ($A v = \\text{constant}$), cross-sectional area $A$ shrinks inversely with $v$.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q5 (2M): Why is it dangerous to stand close to a railway platform edge when an express train passes?</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans">Fast-moving air between the passenger and train drops the local pressure ($P + \\frac{1}{2}\\rho v^2 = \\text{const.}$); higher atmospheric pressure behind pushes the person inward toward the tracks.</div>
</details>

<details class="c11-selfcheck-item">
<summary><span>Q6 (A–R): A larger raindrop hits the ground faster than a tiny mist droplet (A), because terminal speed scales directly with the square of radius, $v_t \\propto a^2$ (R).</span><span class="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">Reveal ▾</span></summary>
<div class="c11-selfcheck-ans"><strong>Option (a): Both (A) and (R) are true, and (R) correctly explains (A).</strong> From Stokes' balance, $v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}$, so larger radius droplets fall much faster.</div>
</details>`;
