import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 2 — SECTIONS 9.3 THROUGH 9.5.1 (FLUID DYNAMICS & VISCOSITY)
   Authentic NCERT Symbols, Unbulleted Textbook Math & 3D NCERT Figures
   (Strict Syllabus Lock: No Venturi-meter, Blood Flow, or Reynolds Number)
   ============================================================================ */

export const CLASS11_CH9_PART2_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-8',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.3 Streamline Flow & Equation of Continuity',
    sourceBadge: 'NCERT §9.3',
    pyqTag: 'NCERT Fig. 9.9 • Conservation of Mass',
    content: `<div class="c11-notes-lines">
<p><strong>Steady (Streamline) Flow:</strong> Flow is steady if fluid velocity at any fixed point remains constant in time (path traced is a streamline).</p>
<p><strong>Streamline Properties:</strong> Tangent at any point gives fluid velocity direction; two streamlines never cross (a particle cannot possess two velocities simultaneously); closely spaced streamlines denote higher speed.</p>
<p><strong>Turbulent Flow:</strong> Beyond a limiting critical speed ($v_c$), steady flow breaks into irregular eddies and swirls.</p>
</div>

<section class="c11-inline-deriv" id="deriv-equation-of-continuity">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Equation of Continuity (NCERT Fig. 9.9)</span>
</div>
<p><em>Consider steady flow of an incompressible fluid (density $\\rho$) along a pipe narrowing from inlet $P$ ($A_1, v_1$) to outlet $Q$ ($A_2, v_2$).</em></p>
<figure class="c11-tikz-card" id="fig-9-6-continuity">
<svg class="c11-tikz-svg" viewBox="0 0 460 208" width="100%" role="img" aria-label="NCERT Fig. 9.9 3D tapering streamtube filled with sky-blue water showing true 3D shaded peach cylindrical fluid disks at P (thickness v1Δt) and Q (thickness v2Δt) with velocity arrows v1 and v2">
<defs>
<linearGradient id="tk-wg-96" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-v-96" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<path d="M 56 56 H 136 C 202 56 242 80 306 80 H 410 A 5.5 26 0 0 1 410 132 H 306 C 242 132 202 156 136 156 H 56 A 8.5 50 0 0 1 56 56 Z" fill="url(#tk-wg-96)" stroke="none"/>
<path d="M 56 56 H 136 C 202 56 242 80 306 80 H 410" class="tk-geom" stroke-width="1.35"/>
<path d="M 56 156 H 136 C 202 156 242 132 306 132 H 410" class="tk-geom" stroke-width="1.35"/>
<path d="M 62 76 H 140 C 202 76 242 90 306 90 H 398" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-v-96)"/>
<path d="M 62 96 H 140 C 202 96 242 100 306 100 H 398" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-v-96)"/>
<path d="M 62 116 H 140 C 202 116 242 112 306 112 H 398" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-v-96)"/>
<path d="M 62 136 H 140 C 202 136 242 122 306 122 H 398" class="tk-liq" stroke-width="1.15" marker-end="url(#tk-v-96)"/>
<path d="M 84 56 A 8.5 50 0 0 0 84 156 H 116 A 8.5 50 0 0 0 116 56 Z" class="tk-peach-mid" stroke-width="1.15"/>
<ellipse cx="116" cy="106" rx="8.5" ry="50" class="tk-peach-front" stroke-width="1.2"/>
<path d="M 84 56 A 8.5 50 0 0 1 84 156" class="tk-geom-dashed" stroke-width="1"/>
<path d="M 328 80 A 5.5 26 0 0 0 328 132 H 380 A 5.5 26 0 0 0 380 80 Z" class="tk-peach-mid" stroke-width="1.15"/>
<ellipse cx="380" cy="106" rx="5.5" ry="26" class="tk-peach-front" stroke-width="1.2"/>
<path d="M 328 80 A 5.5 26 0 0 1 328 132" class="tk-geom-dashed" stroke-width="1"/>
<ellipse cx="56" cy="106" rx="8.5" ry="50" class="tk-geom" stroke-width="1.2"/>
<ellipse cx="410" cy="106" rx="5.5" ry="26" class="tk-geom" stroke-width="1.2"/>
<line x1="84" y1="36" x2="116" y2="36" class="tk-vel" stroke-width="1.35" marker-start="url(#tk-v-96)" marker-end="url(#tk-v-96)"/>
<line x1="84" y1="32" x2="84" y2="52" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="116" y1="32" x2="116" y2="52" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="100" y="25" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">Δt</tspan></text>
<line x1="328" y1="62" x2="380" y2="62" class="tk-vel" stroke-width="1.35" marker-start="url(#tk-v-96)" marker-end="url(#tk-v-96)"/>
<line x1="328" y1="58" x2="328" y2="76" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="380" y1="58" x2="380" y2="76" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="354" y="51" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">Δt</tspan></text>
<line x1="34" y1="106" x2="82" y2="106" class="tk-vel" stroke-width="1.65" marker-end="url(#tk-v-96)"/>
<text x="27" y="109" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2.5" font-size="8.5">1</tspan></text>
<line x1="364" y1="106" x2="438" y2="106" class="tk-vel" stroke-width="1.65" marker-end="url(#tk-v-96)"/>
<text x="444" y="109" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="100" y="177" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">P (A<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">)</tspan></text>
<text x="354" y="154" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Q (A<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> &lt; A</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">)</tspan></text>
</svg>
<figcaption><strong>Fig. 9.9 (NCERT):</strong> Steady incompressible flow narrowing from $P$ ($A_1$) to $Q$ ($A_2$); equal displaced volumes $\\Delta V = A_1 v_1 \\Delta t = A_2 v_2 \\Delta t$ require $v_2 \\gt v_1$.</figcaption>
</figure>
<p>In a small time interval $\\Delta t$:</p>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Mass entering at $P$:</span><span class="c11-decl-math">$\\Delta m_1 = \\rho A_1 (v_1 \\Delta t)$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Mass leaving at $Q$:</span><span class="c11-decl-math">$\\Delta m_2 = \\rho A_2 (v_2 \\Delta t)$</span></div>
</div>
<p>By conservation of mass ($\\Delta m_1 = \\Delta m_2$):</p>
$$\\rho A_1 v_1 \\Delta t = \\rho A_2 v_2 \\Delta t \\implies \\boxed{A_1 v_1 = A_2 v_2 \\quad \\text{or} \\quad A v = \\text{constant}}$$
<p><strong>Physical Meaning:</strong> $v \\propto \\dfrac{1}{A}$ (narrower bore yields faster flow); volume flux $\\dfrac{\\Delta V}{\\Delta t} = Av$ remains constant along a tube of flow.</p>
</section>`,
  },

  {
    id: 'xi-9-not-9',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.4 Bernoulli's Principle",
    sourceBadge: 'NCERT §9.4 · 5-Mark Board Derivation',
    pyqTag: 'NCERT Fig. 9.10 • Work–Energy Theorem',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Principle Statement</div>
<p><strong>Bernoulli's Principle:</strong> As we move along a streamline of a steady, incompressible, non-viscous fluid, the sum of pressure, kinetic energy per unit volume, and potential energy per unit volume remains constant.</p>
</div>

<section class="c11-inline-deriv" id="deriv-bernoullis-principle">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Bernoulli's Equation (NCERT Fig. 9.10)</span>
</div>
<p><em>Consider an ideal fluid of density $\\rho$ flowing steadily from lower inlet $B$ ($A_1, P_1, v_1, h_1$) to elevated outlet $D$ ($A_2, P_2, v_2, h_2$).</em></p>
<figure class="c11-tikz-card" id="fig-9-7-bernoulli">
<svg class="c11-tikz-svg" viewBox="0 0 480 250" width="100%" role="img" aria-label="NCERT Fig. 9.10 rising curved flow pipe filled with sky-blue water showing 3D shaded elements BC at height h1 and DE at height h2 with crimson pressure force arrows P1A1, P2A2 and navy velocity arrows v1, v2">
<defs>
<linearGradient id="tk-wg-97" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-97" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-97" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="28" y1="222" x2="454" y2="222" class="tk-geom-dashed" stroke-width="1.2"/>
<text x="452" y="236" text-anchor="end" font-size="9.5" font-weight="600" class="tk-muted">Ground Datum (h = 0)</text>
<path d="M 78 132 H 124 C 204 132 232 46 336 46 H 396 V 78 H 336 C 254 78 216 184 124 184 H 78 Z" fill="url(#tk-wg-97)" stroke="none"/>
<path d="M 78 132 H 124 C 204 132 232 46 336 46 H 396" class="tk-geom" stroke-width="1.35"/>
<path d="M 78 184 H 124 C 216 184 254 78 336 78 H 396" class="tk-geom" stroke-width="1.35"/>
<path d="M 116 148 H 130 C 210 148 240 57 338 57" class="tk-liq" stroke-width="1.05" marker-end="url(#tk-v-97)"/>
<path d="M 116 168 H 130 C 214 168 248 67 338 67" class="tk-liq" stroke-width="1.05" marker-end="url(#tk-v-97)"/>
<path d="M 78 132 A 6 26 0 0 0 78 184 H 112 A 6 26 0 0 0 112 132 Z" class="tk-peach-mid" stroke-width="1.15"/>
<ellipse cx="112" cy="158" rx="6" ry="26" class="tk-peach-front" stroke-width="1.2"/>
<path d="M 78 132 A 6 26 0 0 1 78 184" class="tk-geom-dashed" stroke-width="0.95"/>
<path d="M 344 46 A 4.5 16 0 0 0 344 78 H 388 A 4.5 16 0 0 0 388 46 Z" class="tk-peach-mid" stroke-width="1.15"/>
<ellipse cx="388" cy="62" rx="4.5" ry="16" class="tk-peach-front" stroke-width="1.2"/>
<path d="M 344 46 A 4.5 16 0 0 1 344 78" class="tk-geom-dashed" stroke-width="0.95"/>
<text x="78" y="124" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">B</text>
<text x="112" y="124" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">C</text>
<text x="344" y="38" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">D</text>
<text x="388" y="38" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">E</text>
<line x1="34" y1="158" x2="72" y2="158" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-97)"/>
<text x="51" y="147" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">P<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5" dx="0.5">A</tspan><tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="78" y1="106" x2="112" y2="106" class="tk-vel" stroke-width="1.4" marker-end="url(#tk-v-97)"/>
<text x="95" y="99" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2.5" font-size="8">1</tspan></text>
<text x="95" y="198" text-anchor="middle" font-size="9.5" font-weight="600" font-style="italic" class="tk-muted">v<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">Δt</tspan></text>
<line x1="438" y1="62" x2="394" y2="62" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-97)"/>
<text x="418" y="51" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">P<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5" dx="0.5">A</tspan><tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="346" y1="21" x2="386" y2="21" class="tk-vel" stroke-width="1.4" marker-end="url(#tk-v-97)"/>
<text x="366" y="14" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2.5" font-size="8">2</tspan></text>
<text x="366" y="92" text-anchor="middle" font-size="9.5" font-weight="600" font-style="italic" class="tk-muted">v<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">Δt</tspan></text>
<line x1="138" y1="158" x2="152" y2="158" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="145" y1="161" x2="145" y2="219" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-97)" marker-end="url(#tk-v-97)"/>
<text x="152" y="199" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">h<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="320" y1="62" x2="334" y2="62" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="326" y1="65" x2="326" y2="219" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-97)" marker-end="url(#tk-v-97)"/>
<text x="318" y="148" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">h<tspan dy="2.5" font-size="8">2</tspan></text>
</svg>
<figcaption><strong>Fig. 9.10 (NCERT):</strong> Steady ideal flow from lower section $B$ ($A_1, P_1, v_1, h_1$) to elevated section $D$ ($A_2, P_2, v_2, h_2$).</figcaption>
</figure>
<p>In time $\\Delta t$, mass $\\Delta m = \\rho\\,\\Delta V$ shifts from $BC$ ($\\Delta x_1 = v_1\\Delta t$) to $DE$ ($\\Delta x_2 = v_2\\Delta t$), where $A_1\\Delta x_1 = A_2\\Delta x_2 = \\Delta V$:</p>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Net work done by pressure forces:</span><span class="c11-decl-math">$W = P_1 A_1 \\Delta x_1 - P_2 A_2 \\Delta x_2 = (P_1 - P_2)\\Delta V$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Change in kinetic energy:</span><span class="c11-decl-math">$\\Delta K = \\dfrac{1}{2}\\Delta m (v_2^2 - v_1^2) = \\dfrac{1}{2}\\rho\\Delta V (v_2^2 - v_1^2)$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Change in gravitational potential energy:</span><span class="c11-decl-math">$\\Delta U = \\Delta m\\, g (h_2 - h_1) = \\rho\\Delta V g (h_2 - h_1)$</span></div>
</div>
<p>Applying the Work–Energy Theorem ($W = \\Delta K + \\Delta U$):</p>
$$(P_1 - P_2)\\Delta V = \\frac{1}{2}\\rho\\Delta V (v_2^2 - v_1^2) + \\rho\\Delta V g (h_2 - h_1)$$
<p>Dividing by $\\Delta V$ and grouping terms at each section:</p>
$$P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g h_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g h_2$$
$$\\boxed{P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}}$$
<div class="c11-notes-lines">
<p><strong>Horizontal streamline ($h_1 = h_2$):</strong> $P + \\frac{1}{2}\\rho v^2 = \\text{const.}$ (faster flow accompanies lower static pressure).</p>
<p><strong>Static limit ($v_1 = v_2 = 0$):</strong> $P_1 - P_2 = \\rho g(h_2 - h_1)$ (recovers hydrostatic depth law).</p>
</div>
</section>`,
  },

  {
    id: 'xi-9-not-10',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.4.1 Speed of Efflux: Torricelli's Law",
    sourceBadge: 'NCERT §9.4.1 · Board Derivation',
    pyqTag: 'NCERT Fig. 9.11 • Open Tank Efflux',
    content: `<section class="c11-inline-deriv" id="deriv-torricelli-law">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Torricelli's Law (Open Tank Efflux)</span>
</div>
<p><em>Consider a wide tank (area $A_2$, surface pressure $P$, height $y_2$) with a small side orifice (area $A_1 \\ll A_2$, open to $P_a$, height $y_1$), where $h = y_2 - y_1$.</em></p>
<figure class="c11-tikz-card" id="fig-9-8-torricelli">
<svg class="c11-tikz-svg" viewBox="0 0 460 250" width="100%" role="img" aria-label="Wide glass tank filled smoothly with sky-blue water up to height y2, small side orifice at height y1, crimson downward surface pressure Pa, and navy parabolic efflux jet v1 = sqrt(2gh)">
<defs>
<linearGradient id="tk-wg-98" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-98" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-98" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<path d="M 113 64 A 68 8 0 0 1 249 64 V 220 H 113 Z" fill="url(#tk-wg-98)" stroke="none"/>
<line x1="34" y1="220" x2="426" y2="220" class="tk-geom" stroke-width="1.35"/>
<ellipse cx="181" cy="36" rx="68" ry="9" class="tk-geom" stroke-width="1.3"/>
<line x1="113" y1="36" x2="113" y2="220" class="tk-geom" stroke-width="1.35"/>
<line x1="249" y1="36" x2="249" y2="148" class="tk-geom" stroke-width="1.35"/>
<line x1="249" y1="158" x2="249" y2="220" class="tk-geom" stroke-width="1.35"/>
<ellipse cx="181" cy="64" rx="68" ry="8" class="tk-water-line" stroke-width="1.35"/>
<line x1="146" y1="22" x2="146" y2="57" class="tk-force" stroke-width="1.45" marker-end="url(#tk-f-98)"/>
<line x1="181" y1="22" x2="181" y2="57" class="tk-force" stroke-width="1.45" marker-end="url(#tk-f-98)"/>
<line x1="216" y1="22" x2="216" y2="57" class="tk-force" stroke-width="1.45" marker-end="url(#tk-f-98)"/>
<text x="256" y="39" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">P<tspan dy="2.5" font-size="8">a</tspan><tspan dy="-2.5"> (A</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">)</tspan></text>
<line x1="250" y1="153" x2="294" y2="153" class="tk-vel" stroke-width="1.65" marker-end="url(#tk-v-98)"/>
<path d="M 249 153 Q 332 154 388 218" class="tk-water-line" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#tk-v-98)"/>
<text x="300" y="143" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">v<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = √(2gh)</tspan></text>
<line x1="251" y1="157" x2="262" y2="184" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="255" y="196" text-anchor="start" font-size="9.5" font-weight="600" class="tk-muted">Orifice (A<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> ≪ A</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">)</tspan></text>
<line x1="46" y1="64" x2="111" y2="64" class="tk-geom-dashed" stroke-width="1"/>
<line x1="88" y1="153" x2="113" y2="153" class="tk-geom-dashed" stroke-width="1"/>
<line x1="52" y1="67" x2="52" y2="217" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-98)" marker-end="url(#tk-v-98)"/>
<text x="45" y="145" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">y<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="94" y1="67" x2="94" y2="150" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-98)" marker-end="url(#tk-v-98)"/>
<text x="87" y="112" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">h</text>
<line x1="94" y1="156" x2="94" y2="217" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-98)" marker-end="url(#tk-v-98)"/>
<text x="87" y="191" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">y<tspan dy="2.5" font-size="8">1</tspan></text>
</svg>
<figcaption><strong>Fig. 9.11:</strong> Efflux speed from a small side orifice at vertical depth $h = y_2 - y_1$ below the free liquid surface.</figcaption>
</figure>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">By continuity ($A_2 \\gg A_1$):</span><span class="c11-decl-math">$v_2 = \\dfrac{A_1}{A_2} v_1 \\approx 0$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Bernoulli's equation ($1 \\leftrightarrow 2$):</span><span class="c11-decl-math">$P_a + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1 = P + 0 + \\rho g y_2$</span></div>
</div>
<p>Solving for efflux speed $v_1$ (with $y_2 - y_1 = h$):</p>
$$\\frac{1}{2}\\rho v_1^2 = (P - P_a) + \\rho g h \\implies v_1 = \\sqrt{2gh + \\frac{2(P - P_a)}{\\rho}}$$
<p>When the tank is open to the atmosphere ($P = P_a$):</p>
$$\\boxed{v_1 = \\sqrt{2gh}} \\quad (\\text{Torricelli's Law})$$
<p><strong>Key Insight:</strong> Efflux speed equals the free-fall speed gained by a body falling through vertical height $h$.</p>
</section>`,
  },

  {
    id: 'xi-9-not-11',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.4.2 Dynamic Lift (Magnus Effect & Aerofoil)',
    sourceBadge: 'NCERT §9.4.2',
    pyqTag: 'Bernoulli Applications',
    content: `<figure class="c11-tikz-card" id="fig-9-9-dynamic-lift">
<svg class="c11-tikz-svg" viewBox="0 0 500 225" width="100%" role="img" aria-label="NCERT side-by-side panels showing Magnus lift on a warm-peach spinning ball (left) and dynamic lift on an aerofoil wing (right) with blue streamlines and crimson upward lift vectors">
<defs>
<marker id="tk-f-99" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-99" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<rect x="20" y="34" width="218" height="156" rx="8" class="tk-water-solid" stroke="none"/>
<rect x="262" y="34" width="218" height="156" rx="8" class="tk-water-solid" stroke="none"/>
<line x1="250" y1="14" x2="250" y2="211" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(a) Magnus Effect (Spinning Ball)</text>
<path d="M 32 76 Q 125 60 226 88" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 32 90 Q 125 74 226 100" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 32 104 Q 125 88 226 112" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 32 148 Q 125 162 226 154" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 32 170 Q 125 182 226 176" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<circle cx="125" cy="122" r="24" class="tk-peach-front" stroke-width="1.35"/>
<path d="M 111 112 A 17 17 0 0 1 139 112" class="tk-geom" stroke-width="1.15" marker-end="url(#tk-v-99)"/>
<text x="125" y="132" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">Spin ω</text>
<line x1="125" y1="98" x2="125" y2="48" class="tk-force" stroke-width="1.75" marker-end="url(#tk-f-99)"/>
<text x="132" y="56" text-anchor="start" font-size="10" font-weight="700" class="tk-force-f tk-halo">Dynamic Lift</text>
<text x="60" y="55" text-anchor="middle" font-size="9" font-weight="600" class="tk-ink">High v, Low P</text>
<text x="125" y="203" text-anchor="middle" font-size="9" font-weight="600" class="tk-muted">Low v, High P</text>
<text x="375" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(b) Aerofoil (Wing)</text>
<path d="M 272 82 Q 360 58 472 96" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 272 96 Q 360 72 472 108" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 272 110 Q 360 86 472 120" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 272 146 Q 368 156 472 150" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 272 168 Q 368 178 472 172" class="tk-water-line" stroke-width="1.2" marker-end="url(#tk-v-99)"/>
<path d="M 310 116 C 322 95 380 96 442 132 C 390 129 330 132 310 116 Z" class="tk-peach-front" stroke-width="1.35"/>
<line x1="368" y1="100" x2="368" y2="48" class="tk-force" stroke-width="1.75" marker-end="url(#tk-f-99)"/>
<text x="376" y="58" text-anchor="start" font-size="10.5" font-weight="700" class="tk-force-f tk-halo">Lift</text>
<text x="374" y="203" text-anchor="middle" font-size="9" font-weight="600" class="tk-ink">v<tspan dy="2" font-size="7.5">top</tspan><tspan dy="-2"> &gt; v</tspan><tspan dy="2" font-size="7.5">bot</tspan><tspan dy="-2"> ⇒ P</tspan><tspan dy="2" font-size="7.5">top</tspan><tspan dy="-2"> &lt; P</tspan><tspan dy="2" font-size="7.5">bot</tspan></text>
</svg>
<figcaption><strong>Fig. 9.12:</strong> <em>(a)</em> Magnus deflection of a spinning sphere; <em>(b)</em> Net upward lift on a cambered aerofoil.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Magnus Effect (Spinning Ball):</strong> Spin drags adjacent air faster above the ball ($v_{\\text{top}} \\gt v_{\\text{bot}} \\implies P_{\\text{top}} \\lt P_{\\text{bot}}$), producing an upward dynamic lift that curves its trajectory.</p>
<p><strong>Aerofoil (Aircraft Wing):</strong> Curved upper camber crowds streamlines above the wing ($v_{\\text{top}} \\gt v_{\\text{bottom}} \\implies P_{\\text{top}} \\lt P_{\\text{bottom}}$), creating upward lift:</p>
</div>

$$\\boxed{F_{\\text{lift}} = \\Delta P \\cdot A = \\frac{1}{2}\\rho\\left(v_{\\text{top}}^2 - v_{\\text{bottom}}^2\\right) A}$$`,
  },

  {
    id: 'xi-9-not-12',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.5 Viscosity & Coefficient of Viscosity',
    sourceBadge: 'NCERT §9.5',
    pyqTag: 'Couette Shear, Units & Temperature Trap',
    content: `<div class="c11-notes-lines">
<p><strong>Definition:</strong> Internal tangential frictional resistance opposing relative motion between adjacent fluid layers.</p>
</div>

<figure class="c11-tikz-card" id="fig-9-10-viscosity-stokes">
<svg class="c11-tikz-svg" viewBox="0 0 500 230" width="100%" role="img" aria-label="NCERT side-by-side panels showing Couette laminar viscous shear inside sky-blue film (left) and falling peach sphere FBD with terminal velocity v-t asymptote (right)">
<defs>
<linearGradient id="tk-wg-910" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-910" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-910" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="216" class="tk-geom-dashed" stroke-width="1"/>
<text x="125" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(a) Laminar Viscous Shear</text>
<rect x="52" y="76" width="154" height="110" fill="url(#tk-wg-910)" stroke="none"/>
<line x1="48" y1="186" x2="214" y2="186" class="tk-geom" stroke-width="1.5"/>
<path d="M 54 186 L 48 194 M 68 186 L 62 194 M 82 186 L 76 194 M 96 186 L 90 194 M 110 186 L 104 194 M 124 186 L 118 194 M 138 186 L 132 194 M 152 186 L 146 194 M 166 186 L 160 194 M 180 186 L 174 194 M 194 186 L 188 194 M 208 186 L 202 194" class="tk-geom" stroke-width="0.95"/>
<text x="131" y="209" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-muted">Fixed Plate (v = 0)</text>
<rect x="58" y="64" width="136" height="12" class="tk-peach-front" stroke-width="1.25"/>
<text x="126" y="57" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">Moving Plate (Area A)</text>
<line x1="194" y1="70" x2="232" y2="70" class="tk-force" stroke-width="1.65" marker-end="url(#tk-f-910)"/>
<text x="215" y="62" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">F<tspan dx="1" class="tk-vel-f">, v</tspan></text>
<line x1="36" y1="78" x2="36" y2="183" class="tk-vel" stroke-width="1.35" marker-start="url(#tk-v-910)" marker-end="url(#tk-v-910)"/>
<text x="29" y="134" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">l</text>
<line x1="76" y1="186" x2="152" y2="76" class="tk-geom-dashed" stroke-width="1.1"/>
<line x1="76" y1="168" x2="88" y2="168" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-910)"/>
<line x1="76" y1="148" x2="102" y2="148" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-910)"/>
<line x1="76" y1="128" x2="116" y2="128" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-910)"/>
<line x1="76" y1="108" x2="130" y2="108" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-910)"/>
<line x1="76" y1="88" x2="144" y2="88" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-910)"/>
<text x="375" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">(b) Falling Sphere &amp; Terminal Speed</text>
<rect x="266" y="48" width="60" height="148" rx="4" fill="url(#tk-wg-910)" class="tk-geom-dashed" stroke-width="1"/>
<circle cx="296" cy="118" r="13" class="tk-peach-front" stroke-width="1.3"/>
<text x="313" y="122" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">a</text>
<line x1="296" y1="131" x2="296" y2="176" class="tk-force" stroke-width="1.6" marker-end="url(#tk-f-910)"/>
<text x="303" y="164" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-force-f tk-halo">W</text>
<line x1="289" y1="105" x2="289" y2="70" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-910)"/>
<text x="284" y="76" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="2" font-size="7.5">B</tspan></text>
<line x1="303" y1="105" x2="303" y2="62" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-910)"/>
<text x="308" y="72" text-anchor="start" font-size="9.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="2" font-size="7.5">v</tspan></text>
<line x1="352" y1="188" x2="480" y2="188" class="tk-geom" stroke-width="1.3" marker-end="url(#tk-v-910)"/>
<line x1="352" y1="188" x2="352" y2="56" class="tk-geom" stroke-width="1.3" marker-end="url(#tk-v-910)"/>
<text x="480" y="201" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-ink">t</text>
<text x="346" y="64" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-ink">v</text>
<line x1="352" y1="84" x2="472" y2="84" class="tk-geom-dashed" stroke-width="1.1"/>
<text x="347" y="88" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f">v<tspan dy="2" font-size="7.5">t</tspan></text>
<path d="M 352 188 C 370 116 394 87 470 85" class="tk-vel" stroke-width="1.8"/>
</svg>
<figcaption><strong>Fig. 9.13:</strong> <em>(a)</em> Linear velocity gradient $v/l$ across a sheared fluid film; <em>(b)</em> Force balance ($F_v + F_B = W$) leading asymptotically to terminal velocity $v_t$.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Coefficient of Viscosity ($\\eta$):</strong> Ratio of shearing stress ($F/A$) to strain rate / velocity gradient ($v/l = dv/dx$):</p>
</div>

$$\\eta = \\frac{F/A}{v/l} \\implies \\boxed{F = \\eta A \\frac{v}{l} = \\eta A \\frac{dv}{dx}}$$

<div class="c11-notes-lines">
<p><strong>SI Unit:</strong> $\\text{Pa}\\cdot\\text{s} = \\text{N s m}^{-2} = \\text{poiseuille (Pl)}$ ($1\\text{ Pl} = 10\\text{ poise}$) &nbsp;|&nbsp; <strong>Dimensions:</strong> $[M^1 L^{-1} T^{-1}]$.</p>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Temperature Effect on Viscosity</div>
<p><strong>Liquids:</strong> $\\eta$ decreases with rising temperature (intermolecular cohesion weakens).<br><strong>Gases:</strong> $\\eta$ increases with rising temperature (faster molecules exchange greater momentum across layers).</p>
</div>`,
  },

  {
    id: 'xi-9-not-13',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.5.1 Stokes' Law & Terminal Velocity",
    sourceBadge: 'NCERT §9.5.1 · Board Derivation',
    pyqTag: 'NCERT • Stokes Viscous Drag & Terminal Speed',
    content: `<div class="c11-notes-lines">
<p><strong>Stokes' Law:</strong> Viscous retarding force acting on a smooth sphere of radius $a$ moving with speed $v$ through a viscous fluid of viscosity $\\eta$:</p>
</div>

$$\\boxed{F_v = 6\\pi\\eta a v}$$

<section class="c11-inline-deriv" id="deriv-terminal-velocity">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Terminal Velocity ($v_t$)</span>
</div>
<p><em>Consider a sphere of radius $a$ and density $\\rho$ falling vertically through a fluid of density $\\sigma$ and viscosity $\\eta$.</em></p>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Downward weight of sphere:</span><span class="c11-decl-math">$W = \\dfrac{4}{3}\\pi a^3 \\rho g$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Upward buoyant thrust:</span><span class="c11-decl-math">$F_B = \\dfrac{4}{3}\\pi a^3 \\sigma g$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Upward viscous drag:</span><span class="c11-decl-math">$F_v = 6\\pi\\eta a v$</span></div>
</div>
<p>At steady terminal velocity ($v = v_t$), net acceleration vanishes ($F_{\\text{up}} = F_{\\text{down}}$):</p>
$$F_v + F_B = W$$
$$6\\pi\\eta a v_t + \\frac{4}{3}\\pi a^3 \\sigma g = \\frac{4}{3}\\pi a^3 \\rho g$$
$$6\\pi\\eta a v_t = \\frac{4}{3}\\pi a^3 (\\rho - \\sigma) g$$
$$\\boxed{v_t = \\frac{2 a^2 (\\rho - \\sigma) g}{9 \\eta}}$$
<div class="c11-notes-lines">
<p><strong>Key Scaling:</strong> $v_t \\propto a^2$ and $v_t \\propto \\dfrac{1}{\\eta}$.</p>
<p><strong>Sign Note:</strong> If $\\rho \\lt \\sigma$ (e.g., an air bubble inside water), $v_t$ reverses sign and the sphere rises steadily upward.</p>
</div>
</section>`,
  },
];
