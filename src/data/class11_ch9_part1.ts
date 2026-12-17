import { PhysicsEntry } from './types';

/* ============================================================================
   CLASS XI · CHAPTER 9: MECHANICAL PROPERTIES OF FLUIDS
   PART 1 — SECTIONS 9.1 THROUGH 9.2.4 (FLUID STATICS & PRESSURE)
   Authentic NCERT Symbols, Unbulleted Textbook Math & Colored NCERT Figures
   ============================================================================ */

export const CLASS11_CH9_PART1_NOTES: PhysicsEntry[] = [
  {
    id: 'xi-9-not-1',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.1 Introduction: Fluids, Shear Stress & Density',
    sourceBadge: 'NCERT §9.1',
    pyqTag: 'Short Notes • Density & Static Equilibrium',
    content: `<div class="c11-notes-lines">
<p><strong>Fluid:</strong> A substance that can flow (liquids and gases); offers virtually zero resistance to shearing stress when at rest.</p>
<p><strong>Static Equilibrium:</strong> A fluid at rest always exerts a force normal (perpendicular) to any surface in contact with it.</p>
<p><strong>Compressibility:</strong> Liquids are nearly incompressible ($\\rho \\approx \\text{const.}$); gases exhibit large density variations with pressure and temperature.</p>
<p><strong>Density ($\\rho$):</strong> Mass per unit volume (Scalar; SI unit: $\\text{kg m}^{-3}$; Dimensions: $[ML^{-3}]$):</p>
</div>

$$\\rho = \\frac{m}{V}$$

<div class="c11-notes-lines">
<p><strong>Relative Density (RD):</strong> Pure dimensionless ratio of substance density to water density at $4^\\circ\\text{C}$ ($\\rho_{\\text{water}} = 1.0 \\times 10^3\\text{ kg m}^{-3} = 1\\text{ g cm}^{-3}$):</p>
</div>

$$\\text{RD} = \\frac{\\rho_{\\text{substance}}}{\\rho_{\\text{water at } 4^\\circ\\text{C}}}$$

<div class="c11-trap-box">
<div class="c11-callout-kicker">Unit Conversion Alert</div>
<p>Multiply CGS density ($\\text{g cm}^{-3}$) or relative density by $10^3$ to obtain SI density ($\\text{kg m}^{-3}$), e.g., $\\rho_{\\text{Hg}} = 13.6 \\times 10^3\\text{ kg m}^{-3}$.</p>
</div>`,
  },

  {
    id: 'xi-9-not-2',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2 Pressure: Definition, Scalar Nature & Dimensions',
    sourceBadge: 'NCERT §9.2',
    pyqTag: 'Core Definition & Dimensions',
    content: `<div class="c11-notes-lines">
<p><strong>Definition:</strong> Normal force exerted by a fluid per unit area of the surface in contact:</p>
</div>

$$P_{\\text{avg}} = \\frac{F}{A} \\qquad \\text{and at a point:} \\qquad P = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F}{\\Delta A}$$

<div class="c11-notes-lines">
<p><strong>Nature:</strong> Scalar quantity — at a point inside a static fluid, pressure acts equally in all directions; force $\\Delta\\vec{F} = P\\,\\Delta\\vec{A}$ carries direction along the surface normal.</p>
<p><strong>SI Unit:</strong> $\\text{N m}^{-2}$ or pascal ($\\text{Pa}$) &nbsp;|&nbsp; <strong>Dimensions:</strong> $[M^1 L^{-1} T^{-2}]$.</p>
<p><strong>Consequence:</strong> For fixed normal thrust $F$, reducing contact area $A$ amplifies pressure $P = F/A$ (pins pierce; broad skis prevent sinking).</p>
</div>`,
  },

  {
    id: 'xi-9-not-3',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: "9.2.1 Pascal's Law & Isotropic Fluid Pressure",
    sourceBadge: 'NCERT §9.2.1 · Board Derivation',
    pyqTag: 'NCERT Fig. 9.2 • Prismatic Fluid Element',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Law Statement</div>
<p><strong>Pascal's Law:</strong> Pressure in a fluid at rest is the same at all points if they are at the same horizontal height.</p>
</div>

<section class="c11-inline-deriv" id="deriv-pascals-law">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Pascal's Law (NCERT Fig. 9.2)</span>
</div>
<p><em>Consider a very small right-angled prismatic fluid element $ABC\\text{-}DEF$ submerged in a static fluid (gravity negligible).</em></p>
<figure class="c11-tikz-card" id="fig-9-1-pascal-prism">
<svg class="c11-tikz-svg" viewBox="0 0 460 252" width="100%" role="img" aria-label="NCERT Fig. 9.2 diagram of 3D fluid prism ABC-DEF submerged in sky-blue static fluid with crimson forces Fa on bottom face BEFC, Fb perpendicular to inclined face ADFC, and Fc on vertical face ADEB">
<defs>
<linearGradient id="tk-wg-91" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-91" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
</defs>
<rect x="24" y="20" width="412" height="214" rx="10" fill="url(#tk-wg-91)" stroke="none"/>
<rect x="24" y="20" width="412" height="214" rx="10" class="tk-water-line" stroke-width="1.15"/>
<polygon points="162,74 206,48 340,148 296,174" class="tk-peach-mid" stroke-width="1.3"/>
<polygon points="162,74 162,174 296,174" class="tk-peach-front" stroke-width="1.3"/>
<line x1="206" y1="48" x2="206" y2="148" class="tk-geom-dashed" stroke-width="1.15"/>
<line x1="206" y1="148" x2="162" y2="174" class="tk-geom-dashed" stroke-width="1.15"/>
<line x1="206" y1="148" x2="340" y2="148" class="tk-geom-dashed" stroke-width="1.15"/>
<polyline points="162,163 173,163 173,174" class="tk-geom" stroke-width="1.1"/>
<path d="M 264 174 A 32 32 0 0 1 270 155" class="tk-geom" stroke-width="1.15"/>
<text x="252" y="167" font-size="11" font-style="italic" font-weight="700" class="tk-ink">θ</text>
<text x="153" y="73" text-anchor="end" font-size="11" font-weight="700" class="tk-ink tk-halo">A</text>
<text x="206" y="40" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink tk-halo">D</text>
<text x="153" y="182" text-anchor="end" font-size="11" font-weight="700" class="tk-ink tk-halo">B</text>
<text x="199" y="145" text-anchor="end" font-size="10.5" font-weight="700" class="tk-muted">E</text>
<text x="301" y="185" text-anchor="start" font-size="11" font-weight="700" class="tk-ink tk-halo">C</text>
<text x="347" y="152" text-anchor="start" font-size="11" font-weight="700" class="tk-ink tk-halo">F</text>
<line x1="98" y1="124" x2="158" y2="124" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-91)"/>
<text x="90" y="120" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="3" font-size="8.5">c</tspan></text>
<text x="90" y="135" text-anchor="end" font-size="9.5" class="tk-ink tk-halo">Area A<tspan dy="2.5" font-size="7.5">c</tspan></text>
<line x1="229" y1="223" x2="229" y2="179" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-91)"/>
<text x="238" y="211" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="3" font-size="8.5">a</tspan></text>
<text x="256" y="211" text-anchor="start" font-size="9.5" class="tk-ink tk-halo">(Area A<tspan dy="2.5" font-size="7.5">a</tspan><tspan dy="-2.5" dx="1">)</tspan></text>
<line x1="251" y1="111" x2="251" y2="54" class="tk-geom-dashed" stroke-width="1.1"/>
<path d="M 251 81 A 30 30 0 0 1 269 87" class="tk-geom" stroke-width="1.15"/>
<text x="261" y="72" font-size="10.5" font-style="italic" font-weight="700" class="tk-ink tk-halo">θ</text>
<line x1="281" y1="71" x2="251" y2="111" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-91)"/>
<polyline points="241,109 246,102 253,107" class="tk-force" stroke-width="1.1"/>
<text x="289" y="70" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="3" font-size="8.5">b</tspan></text>
<text x="307" y="70" text-anchor="start" font-size="9.5" class="tk-ink tk-halo">(Area A<tspan dy="2.5" font-size="7.5">b</tspan><tspan dy="-2.5" dx="1">)</tspan></text>
</svg>
<figcaption><strong>Fig. 9.2 (NCERT):</strong> Equilibrium of submerged fluid prism <em>ABC–DEF</em> under normal forces $F_a, F_b, F_c$ on faces $BEFC$ ($A_a$), $ADFC$ ($A_b$), and $ADEB$ ($A_c$).</figcaption>
</figure>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Bottom face $BEFC$ (area $A_a$):</span><span class="c11-decl-math">upward normal force $F_a$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Inclined face $ADFC$ (area $A_b$):</span><span class="c11-decl-math">perpendicular force $F_b$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Vertical face $ADEB$ (area $A_c$):</span><span class="c11-decl-math">rightward normal force $F_c$</span></div>
</div>
<p>For equilibrium of the prism:</p>
$$F_b \\sin\\theta = F_c \\qquad \\text{and} \\qquad F_b \\cos\\theta = F_a$$
<p>From prism geometry:</p>
$$A_b \\sin\\theta = A_c \\qquad \\text{and} \\qquad A_b \\cos\\theta = A_a$$
<p>Dividing the force equations by the area relations:</p>
$$\\frac{F_a}{A_a} = \\frac{F_b}{A_b} = \\frac{F_c}{A_c} \\implies \\boxed{P_a = P_b = P_c}$$
</section>`,
  },

  {
    id: 'xi-9-not-4',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.2 Variation of Pressure with Depth & Hydrostatic Paradox',
    sourceBadge: 'NCERT §9.2.2 · Board Derivation',
    pyqTag: 'NCERT Fig. 9.3 & Fig. 9.4 • Depth & Paradox',
    content: `<section class="c11-inline-deriv" id="deriv-pressure-depth">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Pressure Variation with Depth (NCERT Fig. 9.3)</span>
</div>
<p><em>Consider a cylindrical fluid element of height $h$ and cross-sectional area $A$ inside a fluid of density $\\rho$ at rest.</em></p>
<figure class="c11-tikz-card" id="fig-9-2-depth-pressure">
<svg class="c11-tikz-svg" viewBox="0 0 460 264" width="100%" role="img" aria-label="NCERT Fig. 9.3 vessel filled with sky-blue water showing highlighted cylindrical fluid element between faces 1 and 2, crimson forces P1A, P2A, mg, and vertical height h">
<defs>
<linearGradient id="tk-wg-92" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-92" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-92" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<path d="M 116 58 A 94 11 0 0 1 304 58 V 242 A 94 12 0 0 1 116 242 Z" fill="url(#tk-wg-92)" stroke="none"/>
<path d="M 116 32 V 242 A 94 12 0 0 0 304 242 V 32" class="tk-geom" stroke-width="1.35"/>
<ellipse cx="210" cy="58" rx="94" ry="11" class="tk-water-line" stroke-width="1.35"/>
<path d="M 172 104 A 38 8 0 0 1 248 104 V 190 A 38 8 0 0 1 172 190 Z" class="tk-elem-water" stroke-width="1.3"/>
<ellipse cx="210" cy="104" rx="38" ry="8" class="tk-elem-water" stroke-width="1.3"/>
<path d="M 172 190 A 38 8 0 0 0 248 190" class="tk-geom" stroke-width="1.2"/>
<text x="163" y="107" text-anchor="end" font-size="11" font-weight="700" class="tk-ink tk-halo">1</text>
<text x="163" y="193" text-anchor="end" font-size="11" font-weight="700" class="tk-ink tk-halo">2</text>
<line x1="210" y1="68" x2="210" y2="100" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-92)"/>
<text x="220" y="85" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">P<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5" dx="1">A</tspan></text>
<circle cx="210" cy="142" r="2.8" class="tk-force-f"/>
<line x1="210" y1="142" x2="210" y2="176" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-92)"/>
<text x="218" y="162" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">mg</text>
<line x1="210" y1="228" x2="210" y2="201" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-92)"/>
<text x="220" y="220" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">P<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5" dx="1">A</tspan></text>
<line x1="252" y1="104" x2="342" y2="104" class="tk-geom-dashed" stroke-width="1"/>
<line x1="252" y1="190" x2="342" y2="190" class="tk-geom-dashed" stroke-width="1"/>
<line x1="335" y1="107" x2="335" y2="187" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-92)" marker-end="url(#tk-v-92)"/>
<text x="344" y="151" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-vel-f">h</text>
</svg>
<figcaption><strong>Fig. 9.3 (NCERT):</strong> Fluid cylinder between vertical levels $1$ and $2$ under normal forces $P_1 A$, $P_2 A$, and weight $mg$.</figcaption>
</figure>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Downward force on top face 1:</span><span class="c11-decl-math">$F_1 = P_1 A$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Upward force on bottom face 2:</span><span class="c11-decl-math">$F_2 = P_2 A$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Weight of fluid cylinder:</span><span class="c11-decl-math">$mg = (\\rho V)g = \\rho A h g$</span></div>
</div>
<p><em>Horizontal pressure forces on the curved side walls cancel in equal opposite pairs.</em></p>
<p>For vertical equilibrium ($F_{\\text{up}} = F_{\\text{down}}$):</p>
$$P_2 A = P_1 A + \\rho A h g$$
<p>Dividing throughout by $A$:</p>
$$\\boxed{P_2 - P_1 = \\rho g h}$$
<p>Setting top face $1$ at the open free surface ($P_1 = P_a$, atmospheric pressure) and $P_2 = P$:</p>
$$P = P_a + \\rho g h \\implies \\boxed{P - P_a = \\rho g h \\quad (\\text{Gauge Pressure})}$$
</section>

<h3>Hydrostatic Paradox</h3>

<figure class="c11-tikz-card" id="fig-9-3-hydrostatic-paradox">
<svg class="c11-tikz-svg" viewBox="0 0 460 226" width="100%" role="img" aria-label="NCERT Fig. 9.4 interconnected vessels A, B, and C filled continuously with sky-blue liquid to the same horizontal level h showing equal base pressures PA = PB = PC">
<defs>
<linearGradient id="tk-wg-93" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-v-93" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<path d="M 69 56 H 151 L 122 170 H 222 V 56 H 248 V 170 H 318 L 339.6 56 H 372.4 L 394 170 V 188 H 98 V 170 Z" fill="url(#tk-wg-93)" stroke="none"/>
<polyline points="64,38 98,170 98,188 394,188 394,170 369,38" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<polyline points="156,38 122,170 222,170 222,38" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<polyline points="248,38 248,170 318,170 343,38" class="tk-geom" stroke-width="1.35" stroke-linejoin="round"/>
<line x1="69" y1="56" x2="151" y2="56" class="tk-water-line" stroke-width="1.5"/>
<line x1="222" y1="56" x2="248" y2="56" class="tk-water-line" stroke-width="1.5"/>
<line x1="339.6" y1="56" x2="372.4" y2="56" class="tk-water-line" stroke-width="1.5"/>
<line x1="40" y1="56" x2="412" y2="56" class="tk-geom-dashed" stroke-width="1"/>
<line x1="40" y1="188" x2="98" y2="188" class="tk-geom-dashed" stroke-width="1"/>
<line x1="44" y1="59" x2="44" y2="185" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-93)" marker-end="url(#tk-v-93)"/>
<text x="33" y="125" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" class="tk-vel-f">h</text>
<text x="110" y="30" text-anchor="middle" font-size="11.5" font-weight="700" class="tk-ink">A</text>
<text x="235" y="30" text-anchor="middle" font-size="11.5" font-weight="700" class="tk-ink">B</text>
<text x="356" y="30" text-anchor="middle" font-size="11.5" font-weight="700" class="tk-ink">C</text>
<text x="235" y="211" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" class="tk-ink">P<tspan dy="2.5" font-size="8">A</tspan><tspan dy="-2.5" dx="1"> = P</tspan><tspan dy="2.5" font-size="8">B</tspan><tspan dy="-2.5" dx="1"> = P</tspan><tspan dy="2.5" font-size="8">C</tspan></text>
</svg>
<figcaption><strong>Fig. 9.4 (NCERT):</strong> Vessels $A, B, C$ of different shapes filled to equal vertical height $h$ exert equal base pressure $P_A = P_B = P_C$.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Hydrostatic Paradox:</strong> Liquid pressure at a depth depends strictly on vertical height $h$ and density $\\rho$, independent of container shape or cross-section ($P_A = P_B = P_C$).</p>
<p><strong>Slanted Walls Role:</strong> In vessel $A$, slanted walls supply upward normal components supporting the extra liquid weight; in vessel $C$, downward wall reactions compensate the narrower column.</p>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Vertical Depth &amp; Absolute Pressure</div>
<p>In a tube of length $l$ tilted at angle $\\theta$ to the vertical, always use vertical height $h = l\\cos\\theta$. Distinguish gauge pressure ($\\rho g h$) from absolute pressure ($P_a + \\rho g h$).</p>
</div>`,
  },

  {
    id: 'xi-9-not-5',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.3 Atmospheric Pressure, Mercury Barometer & Gauge Pressure',
    sourceBadge: 'NCERT §9.2.3',
    pyqTag: 'NCERT Fig. 9.5 • Barometer & U-Manometer',
    content: `<div class="c11-notes-lines">
<p><strong>Atmospheric Pressure ($P_a$):</strong> Pressure at any point due to the weight of the air column above it up to the top of the atmosphere ($1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa}$ at sea level).</p>
</div>

<figure class="c11-tikz-card" id="fig-9-4-barometer-manometer">
<svg class="c11-tikz-svg" viewBox="0 0 500 264" width="100%" role="img" aria-label="NCERT Fig. 9.5 schematics of Torricelli mercury barometer with points A (vacuum), B (inside tube), C (trough surface) and open-tube U-manometer with points A and B">
<defs>
<linearGradient id="tk-hg-94" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-hg-top"/>
<stop offset="100%" class="tk-hg-bot"/>
</linearGradient>
<marker id="tk-f-94" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-94" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="250" y1="14" x2="250" y2="250" class="tk-geom-dashed" stroke-width="1"/>
<text x="122" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">Mercury Barometer</text>
<rect x="40" y="196" width="146" height="34" fill="url(#tk-hg-94)" class="tk-geom" stroke-width="1"/>
<polyline points="40,178 40,230 186,230 186,178" class="tk-geom" stroke-width="1.35"/>
<path d="M 97 216 V 73 Q 108 69 119 73 V 216 Z" fill="url(#tk-hg-94)" class="tk-geom" stroke-width="1.15"/>
<path d="M 97 216 L 97 42 A 11 9 0 0 1 119 42 L 119 216" class="tk-geom" stroke-width="1.35"/>
<text x="108" y="57" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-ink">A</text>
<text x="127" y="54" text-anchor="start" font-size="9" font-weight="600" class="tk-muted">Vacuum (P<tspan dy="2" font-size="7">A</tspan><tspan dy="-2"> ≈ 0)</tspan></text>
<line x1="68" y1="158" x2="68" y2="191" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-94)"/>
<line x1="150" y1="158" x2="150" y2="191" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-94)"/>
<text x="68" y="152" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">P<tspan dy="2.5" font-size="8">a</tspan></text>
<text x="150" y="152" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">P<tspan dy="2.5" font-size="8">a</tspan></text>
<line x1="44" y1="196" x2="190" y2="196" class="tk-geom-dashed" stroke-width="1.05"/>
<circle cx="108" cy="196" r="2.7" class="tk-vel-f"/>
<circle cx="150" cy="196" r="2.7" class="tk-vel-f"/>
<text x="108" y="212" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">B</text>
<text x="150" y="212" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">C</text>
<line x1="121" y1="71" x2="188" y2="71" class="tk-geom-dashed" stroke-width="1"/>
<line x1="181" y1="74" x2="181" y2="193" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-94)" marker-end="url(#tk-v-94)"/>
<text x="188" y="131" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f">h =</text>
<text x="188" y="143" text-anchor="start" font-size="9.5" font-weight="700" class="tk-vel-f">76 cm</text>
<text x="378" y="24" text-anchor="middle" font-size="11" font-weight="700" class="tk-ink">Open-Tube Manometer</text>
<circle cx="298" cy="100" r="25" class="tk-peach-front" stroke-width="1.3"/>
<text x="298" y="98" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink">Gas</text>
<text x="298" y="110" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-ink">(P)</text>
<path d="M 322 93 H 352 V 188 A 28 24 0 0 0 408 188 V 52" class="tk-geom" stroke-width="1.3"/>
<path d="M 322 107 H 338 V 188 A 42 38 0 0 0 422 188 V 52" class="tk-geom" stroke-width="1.3"/>
<path d="M 339 164 V 188 A 41 37 0 0 0 421 188 V 92 H 409 V 188 A 27 23 0 0 1 353 188 V 164 Z" fill="url(#tk-hg-94)" stroke="none"/>
<line x1="338" y1="164" x2="353" y2="164" class="tk-geom" stroke-width="1.3"/>
<line x1="408" y1="92" x2="422" y2="92" class="tk-geom" stroke-width="1.3"/>
<line x1="415" y1="38" x2="415" y2="68" class="tk-force" stroke-width="1.5" marker-end="url(#tk-f-94)"/>
<text x="427" y="52" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f">P<tspan dy="2.5" font-size="8">a</tspan></text>
<line x1="333" y1="164" x2="446" y2="164" class="tk-geom-dashed" stroke-width="1.05"/>
<line x1="424" y1="92" x2="446" y2="92" class="tk-geom-dashed" stroke-width="1"/>
<circle cx="345" cy="164" r="2.7" class="tk-vel-f"/>
<circle cx="415" cy="164" r="2.7" class="tk-vel-f"/>
<text x="330" y="167" text-anchor="end" font-size="10" font-weight="700" class="tk-ink">A</text>
<text x="424" y="176" text-anchor="start" font-size="10" font-weight="700" class="tk-ink">B</text>
<line x1="440" y1="95" x2="440" y2="161" class="tk-vel" stroke-width="1.4" marker-start="url(#tk-v-94)" marker-end="url(#tk-v-94)"/>
<text x="447" y="131" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-vel-f">h</text>
<text x="378" y="248" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">P − P<tspan dy="2.5" font-size="8">a</tspan><tspan dy="-2.5" dx="1"> = ρgh</tspan></text>
</svg>
<figcaption><strong>Fig. 9.5 (NCERT):</strong> <em>Left:</em> Torricelli mercury barometer ($P_B = P_C$). <em>Right:</em> Open-tube U-manometer ($P_A = P_B$).</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Mercury Barometer (Torricelli):</strong> Since point $A$ above the mercury column holds only negligible mercury vapour ($P_A \\approx 0$), equating pressure at horizontal trough level ($P_B = P_C$):</p>
</div>

$$P_a = P_A + \\rho_{\\text{Hg}} g h = 0 + (13.6 \\times 10^3)(9.8)(0.76) \\implies \\boxed{P_a = 1.013 \\times 10^5\\text{ Pa} = 1\\text{ atm}}$$

<div class="c11-notes-lines">
<p><strong>Choice of Mercury:</strong> High density ($13.6\\text{ g cm}^{-3}$) yields a compact $76\\text{ cm}$ column (vs. $10.3\\text{ m}$ for water), and low vapour pressure keeps space $A$ evacuated.</p>
<p><strong>Open-Tube Manometer:</strong> Equating pressure at equal mercury level ($P_A = P_B$) directly yields gauge pressure:</p>
</div>

$$P_A = P_B \\implies \\boxed{P - P_a = \\rho g h}$$

<h3>Standard Pressure Units</h3>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Unit</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Equivalence</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Common Use</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">$1\\text{ atm}$</td>
<td class="px-3 py-2">$1.013 \\times 10^5\\text{ Pa} = 76\\text{ cm Hg} = 760\\text{ torr}$</td>
<td class="px-3 py-2">Standard sea-level atmosphere</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$1\\text{ bar}$</td>
<td class="px-3 py-2">$10^5\\text{ Pa}$</td>
<td class="px-3 py-2">Meteorology &amp; weather charts</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$1\\text{ torr}$ ($1\\text{ mm Hg}$)</td>
<td class="px-3 py-2">$133.3\\text{ Pa}$</td>
<td class="px-3 py-2">Medicine &amp; vacuum systems</td>
</tr>
</tbody>
</table>
</div>`,
  },

  {
    id: 'xi-9-not-6',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'derivations',
    title: '9.2.4 Hydraulic Machines (Lift & Brakes)',
    sourceBadge: 'NCERT §9.2.4 · Board Derivation',
    pyqTag: 'NCERT Fig. 9.6 • Force Multiplication',
    content: `<div class="c11-law-box">
<div class="c11-callout-kicker">Pascal's Transmission Law</div>
<p>Whenever external pressure is applied on any part of a fluid contained in a vessel, it is transmitted undiminished and equally in all directions.</p>
</div>

<section class="c11-inline-deriv" id="deriv-hydraulic-lift">
<div class="c11-inline-deriv-header">
<span class="c11-deriv-kicker">Derivation &bull; Hydraulic Lift &amp; Energy Check (NCERT Fig. 9.6)</span>
</div>
<p><em>Consider two pistons of cross-sectional areas $A_1$ and $A_2$ ($A_2 \\gg A_1$) connected by an enclosed incompressible fluid.</em></p>
<figure class="c11-tikz-card" id="fig-9-5-hydraulic-lift">
<svg class="c11-tikz-svg" viewBox="0 0 460 245" width="100%" role="img" aria-label="NCERT Fig. 9.6 U-shaped hydraulic lift filled with smooth sky-blue fluid showing narrow piston A1 pushed by crimson force F1 and wide piston A2 lifted by F2 supporting a car">
<defs>
<linearGradient id="tk-wg-95" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-f-95" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-v-95" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<path d="M 66 108 H 110 V 172 H 284 V 108 H 406 V 206 H 66 Z" fill="url(#tk-wg-95)" stroke="none"/>
<polyline points="66,64 66,206 406,206 406,64" class="tk-geom" stroke-width="1.4" stroke-linejoin="round"/>
<polyline points="110,64 110,172 284,172 284,64" class="tk-geom" stroke-width="1.4" stroke-linejoin="round"/>
<rect x="67" y="96" width="42" height="12" class="tk-piston" stroke-width="1.3"/>
<rect x="85" y="64" width="6" height="32" class="tk-piston" stroke-width="1.15"/>
<rect x="285" y="96" width="120" height="12" class="tk-piston" stroke-width="1.3"/>
<rect x="341" y="66" width="8" height="30" class="tk-piston" stroke-width="1.2"/>
<rect x="298" y="60" width="94" height="6" rx="1.5" class="tk-piston" stroke-width="1.2"/>
<path d="M 312 60 L 316 48 H 328 L 336 37 H 362 L 370 48 H 382 L 385 60 Z" class="tk-car" stroke-width="1.15"/>
<circle cx="326" cy="59" r="4.5" class="tk-piston" stroke-width="1.1"/>
<circle cx="371" cy="59" r="4.5" class="tk-piston" stroke-width="1.1"/>
<line x1="88" y1="24" x2="88" y2="59" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-95)"/>
<text x="97" y="42" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-force-f">F<tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="88" y="128" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="48" y1="96" x2="48" y2="124" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-95)"/>
<line x1="51" y1="96" x2="64" y2="96" class="tk-geom-dashed" stroke-width="1"/>
<text x="41" y="114" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">d<tspan dy="2" font-size="8">1</tspan></text>
<line x1="345" y1="158" x2="345" y2="112" class="tk-force" stroke-width="1.7" marker-end="url(#tk-f-95)"/>
<text x="355" y="142" text-anchor="start" font-size="11.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="316" y="132" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="424" y1="106" x2="424" y2="87" class="tk-vel" stroke-width="1.35" marker-end="url(#tk-v-95)"/>
<line x1="408" y1="96" x2="428" y2="96" class="tk-geom-dashed" stroke-width="1"/>
<text x="432" y="99" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f">d<tspan dy="2" font-size="8">2</tspan></text>
<text x="197" y="193" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">P = F<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">/A</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = F</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">/A</tspan><tspan dy="2.5" font-size="8">2</tspan></text>
<text x="236" y="230" text-anchor="middle" font-size="10" font-weight="600" font-style="italic" class="tk-muted">Incompressible volume displaced: A<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">d</tspan><tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = A</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">d</tspan><tspan dy="2" font-size="7.5">2</tspan></text>
</svg>
<figcaption><strong>Fig. 9.6 (NCERT):</strong> Hydraulic lift multiplying small input force $F_1$ on $A_1$ to lift heavy load $F_2$ on $A_2$ while conserving work.</figcaption>
</figure>
<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Pressure on narrow piston ($A_1$):</span><span class="c11-decl-math">$P = \\dfrac{F_1}{A_1}$</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Transmitted upward force on $A_2$:</span><span class="c11-decl-math">$F_2 = P A_2$</span></div>
</div>
<p>Substituting $P$:</p>
$$\\boxed{F_2 = \\left(\\frac{A_2}{A_1}\\right) F_1}$$
<p><strong>Conservation of Energy Check:</strong> Volume displaced is identical ($A_1 d_1 = A_2 d_2 \\implies d_2 = \\dfrac{A_1}{A_2} d_1$):</p>
$$W_{\\text{out}} = F_2 d_2 = \\left(F_1\\frac{A_2}{A_1}\\right)\\left(d_1\\frac{A_1}{A_2}\\right) = F_1 d_1 = W_{\\text{in}}$$
</section>

<div class="c11-notes-lines">
<p><strong>Hydraulic Brakes:</strong> Pressing the foot pedal pushes the master-cylinder piston, transmitting equal fluid pressure to wider wheel-cylinder pistons so all brake shoes press evenly.</p>
</div>`,
  },
];
