import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH7_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch7-gravitation';

export const CLASS11_CH7_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH7_KEPLER_AREAS: {
    caption:
      'Figure 7.1: Kepler’s First and Second Laws — elliptical planetary orbit with Sun at focus S; equal-time (Δt) shaded area wedges at perihelion (short, wide) and aphelion (long, narrow) satisfy ΔA₁ = ΔA₂ since L = m r v sin θ stays constant.',
    svg: `
      <svg viewBox="0 0 680 290" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Kepler elliptical planetary orbit with Sun at focus and shaded equal-area sectors at perihelion and aphelion">
        <defs>
          <marker id="xi11-c7-kep-vp" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c7-kep-va" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <radialGradient id="xi11-c7-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" />
            <stop offset="65%" stop-color="#f59e0b" />
            <stop offset="100%" stop-color="#d97706" />
          </radialGradient>
        </defs>

        <rect width="680" height="290" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Kepler’s Law of Orbits &amp; Law of Areas (dA/dt = L / 2m = Constant)</text>

        <!-- Major axis centered at C(340, 148), a = 225, b = 104 -> c = sqrt(225^2 - 104^2) ~ 199? Let use visually clear e = 0.55 -> c = 124:
             Focus S (Right focus near perihelion or Left focus? Let focus S = (216, 148) LEFT focus so Perihelion is at LEFT (115, 148) and Aphelion is RIGHT (565, 148)!) -->
        <line x1="88" y1="148" x2="592" y2="148" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5 4" />
        <line x1="340" y1="38" x2="340" y2="258" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4" />

        <!-- Equal-Area Sector 1 near Perihelion (Left Focus S at x=216, y=148; Ellipse rx=225, ry=102; left vertex=115, right=565)
             Angle +-40 deg near perihelion: pts approx (135, 89) & (135, 207) -->
        <path d="M 216 148 L 135 89 A 225 102 0 0 0 135 207 Z" fill="#fde68a" fill-opacity="0.72" stroke="#d97706" stroke-width="1.5" />

        <!-- Equal-Area Sector 2 near Aphelion (Right long thin wedge across same Δt)
             pts approx (556, 128) & (556, 168) -->
        <path d="M 216 148 L 556 128 A 225 102 0 0 1 556 168 Z" fill="#bae6fd" fill-opacity="0.68" stroke="#0284c7" stroke-width="1.5" />

        <!-- Main Ellipse Orbit -->
        <ellipse cx="340" cy="148" rx="225" ry="102" fill="none" stroke="#334155" stroke-width="2.4" />

        <!-- Sun at Focus S (216, 148) -->
        <circle cx="216" cy="148" r="14" fill="url(#xi11-c7-sun)" stroke="#b45309" stroke-width="1.5" />
        <text x="216" y="176" text-anchor="middle" fill="#92400e" font-size="10.2" font-weight="800">Sun (Focus S)</text>

        <!-- Center O & Second Empty Focus -->
        <circle cx="340" cy="148" r="3" fill="#64748b" />
        <text x="340" y="138" text-anchor="middle" fill="#64748b" font-size="9.5" font-weight="700">Center (a, b)</text>

        <!-- Perihelion Planet (135, 89) fast velocity arrow v_p -->
        <circle cx="135" cy="89" r="6" fill="#0f172a" stroke="#e11d48" stroke-width="2" />
        <line x1="135" y1="89" x2="104" y2="118" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-c7-kep-vp)" />
        <text x="86" y="88" text-anchor="end" fill="#9f1239" font-size="10.2" font-weight="800">Perihelion</text>
        <text x="86" y="101" text-anchor="end" fill="#be123c" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">r_min, v_max</text>
        <text x="150" y="138" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">Area A₁</text>

        <!-- Aphelion Planet (556, 128) slow velocity arrow v_a -->
        <circle cx="556" cy="128" r="6" fill="#0f172a" stroke="#0284c7" stroke-width="2" />
        <line x1="556" y1="128" x2="564" y2="150" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-c7-kep-va)" />
        <text x="576" y="114" fill="#0369a1" font-size="10.2" font-weight="800">Aphelion</text>
        <text x="576" y="127" fill="#0e7490" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">r_max, v_min</text>
        <text x="415" y="152" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">Area A₂ (Δt same)</text>

        <!-- Bottom Equal-Area Formula Pill -->
        <rect x="92" y="256" width="496" height="24" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="340" y="272" text-anchor="middle" fill="#312e81" font-size="10.4" font-weight="800" font-family="JetBrains Mono, monospace">A₁ = A₂ in equal Δt   |   L = const ⇒ v_max · r_min = v_min · r_max   |   T² ∝ a³</text>
      </svg>
    `,
  },

  XI11_CH7_GRAVITY_PROFILE: {
    caption:
      'Figure 7.2: Exact variation of Earth’s gravitational acceleration g(r) from centre (r = 0) through surface peak (g₀ at r = R_E) out into deep space (1/r² decay), showing why the linear binomial shortcut fails at large altitudes.',
    svg: `
      <svg viewBox="0 0 680 286" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Graph of gravitational acceleration g versus distance r from Earth center rising linearly inside and decaying as inverse square outside">
        <defs>
          <marker id="xi11-c7-g-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
        </defs>

        <rect width="680" height="286" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Variation of Acceleration Due to Gravity g(r) Inside &amp; Outside Earth</text>

        <!-- Axes centered with r=0 at x=96, g=0 at y=224. Let R_E -> x=246 (dx=150 px/R), 2R -> 396, 3R -> 546; g0 -> y=68 (dy=156 px) -->
        <line x1="88" y1="224" x2="626" y2="224" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c7-g-ax)" />
        <line x1="96" y1="234" x2="96" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c7-g-ax)" />
        <text x="634" y="228" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">r</text>
        <text x="96" y="38" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">g(r)</text>

        <!-- Shaded Interior Core/Mantle Region (0 to R_E) -->
        <rect x="96" y="68" width="150" height="156" fill="#e0f2fe" fill-opacity="0.48" />
        <line x1="246" y1="68" x2="246" y2="224" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="96" y1="68" x2="246" y2="68" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />

        <!-- Exact Curve Inside Earth: linear (96,224) -> (246,68) -->
        <line x1="96" y1="224" x2="246" y2="68" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round" />

        <!-- Exact Curve Outside Earth: g = g0 / (r/R)^2
             r=1.0R -> (246, 68)
             r=1.5R -> x=321, g=4/9*156 = 69.3 -> y=224-69.3 = 154.7
             r=2.0R -> x=396, g=0.25*156 = 39 -> y=185
             r=3.0R -> x=546, g=1/9*156 = 17.3 -> y=206.7
             r=3.4R -> x=606, g=13.5 -> y=210.5 -->
        <path d="M 246 68 C 282 122, 326 164, 396 185 C 460 202, 534 209, 606 212" fill="none" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round" />

        <!-- Invalid Binomial Tangent at r = R_E: slope = -2*156/150 -> crosses zero at r = 1.5R (x=321, y=224) -->
        <line x1="246" y1="68" x2="321" y2="224" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5 4" />
        <text x="330" y="216" fill="#be123c" font-size="9.2" font-weight="800">Binomial hits 0 at h = R/2 (Invalid!)</text>

        <!-- Key Coordinates Dots & Labels -->
        <circle cx="96" cy="224" r="4" fill="#0f172a" />
        <text x="86" y="239" text-anchor="end" fill="#475569" font-size="9.5" font-weight="700">0 (Center)</text>
        <text x="86" y="72" text-anchor="end" fill="#0369a1" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">g₀</text>
        <text x="246" y="239" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">R_E</text>
        <text x="396" y="239" text-anchor="middle" fill="#475569" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">2R_E</text>
        <text x="546" y="239" text-anchor="middle" fill="#475569" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">3R_E</text>

        <!-- Peak & 2R Dots -->
        <circle cx="246" cy="68" r="5" fill="#0284c7" stroke="#ffffff" stroke-width="1.5" />
        <circle cx="396" cy="185" r="4.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.4" />
        <text x="396" y="174" text-anchor="middle" fill="#3730a3" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">g₀/4 (at h=R)</text>

        <!-- Regime Formula Cards -->
        <rect x="108" y="82" width="124" height="36" rx="7" fill="#ffffff" stroke="#7dd3fc" />
        <text x="170" y="97" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">INSIDE (Depth d)</text>
        <text x="170" y="111" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">g_d = g₀(1 − d/R)</text>

        <rect x="336" y="72" width="236" height="44" rx="8" fill="#eef2ff" stroke="#818cf8" />
        <text x="454" y="90" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">OUTSIDE (Altitude h): Exact Inverse Square</text>
        <text x="454" y="106" text-anchor="middle" fill="#4338ca" font-size="9.8" font-weight="700" font-family="JetBrains Mono, monospace">g_h = g₀ / (1 + h/R)²  ∝  1/r²</text>

        <!-- Bottom Summary Pill -->
        <rect x="116" y="252" width="448" height="22" rx="6" fill="#ecfdf5" stroke="#34d399" />
        <text x="340" y="267" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">Peak gravity occurs strictly at Surface (r = R_E)   •   Depth &amp; Altitude BOTH reduce g</text>
      </svg>
    `,
  },

  XI11_CH7_SATELLITE_ENERGY: {
    caption:
      'Figure 7.3: Kinetic Energy (K), Total Mechanical Energy (E = −K), and Gravitational Potential Energy (U = −2K) of an orbiting satellite vs. orbital radius r, proving bound stability (E < 0) and escape boundary E = 0.',
    svg: `
      <svg viewBox="0 0 680 280" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Plots of satellite kinetic energy K positive, total energy E negative, and potential energy U negative versus orbital radius r">
        <defs>
          <marker id="xi11-c7-en-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
        </defs>

        <rect width="680" height="280" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Satellite Energies vs. Orbital Radius r (Identities: E = −K = U / 2)</text>

        <!-- Center Zero Energy Axis at y=126 -->
        <line x1="88" y1="126" x2="626" y2="126" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c7-en-ax)" />
        <line x1="100" y1="248" x2="100" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c7-en-ax)" />
        <text x="634" y="130" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">r</text>
        <text x="100" y="37" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Energy</text>
        <text x="88" y="130" text-anchor="end" fill="#475569" font-size="10" font-weight="700">0</text>

        <!-- Surface/Min Orbit Marker R_E at x=166 -->
        <line x1="166" y1="48" x2="166" y2="236" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="166" y="250" text-anchor="middle" fill="#475569" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">R_E</text>

        <!-- +K(r) = +GMm / (2r): starts at (166, 62) -> asymptotically -> 126 -->
        <path d="M 166 62 C 218 96, 336 116, 602 122" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round" />
        <text x="234" y="72" fill="#0e7490" font-size="10.2" font-weight="800">K(r) = +GMm / (2r) &gt; 0</text>

        <!-- E(r) = -GMm / (2r): exact mirror below axis (166, 190) -> asymptotically -> 126 -->
        <path d="M 166 190 C 218 156, 336 136, 602 130" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
        <text x="308" y="162" fill="#047857" font-size="10.2" font-weight="800">Total Energy E(r) = −GMm / (2r) &lt; 0</text>

        <!-- U(r) = -GMm / r: twice as deep below axis (166, 254 -> clip inside (174, 240)) -->
        <path d="M 176 240 C 232 190, 344 152, 602 135" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="6 4" stroke-linecap="round" />
        <text x="272" y="220" fill="#be123c" font-size="10.2" font-weight="800">Potential Energy U(r) = −GMm / r</text>

        <!-- Callout Badge at top right -->
        <rect x="386" y="48" width="218" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" />
        <text x="495" y="66" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">Binding Energy: E_b = −E = +K</text>
        <text x="495" y="81" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">Escape Criterion: E_total ≥ 0</text>
      </svg>
    `,
  },
};

export const CLASS11_CH7_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-7-not-1',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'derivations',
    title: "7.1 Kepler's Three Laws of Planetary Motion & Angular Momentum Proof",
    sourceBadge: 'NCERT Ch 7 §7.2',
    pyqTag: "NCERT Ch 7 • Kepler's Laws & Areal Velocity",
    content: `
[STATEMENT]
Analyzing Tycho Brahe's planetary observations, **Johannes Kepler** established three empirical laws governing orbital motion around the Sun:
1. **Law of Orbits (1st Law):** Every planet moves in an **elliptical orbit** with the Sun situated at **one of its two foci**.
2. **Law of Areas (2nd Law):** The radial line joining any planet to the Sun sweeps out **equal areas in equal intervals of time**:
   $$\\frac{\\Delta A}{\\Delta t} = \\frac{L}{2m} = \\text{constant}$$
3. **Law of Periods (3rd Law):** The square of orbital time period $T$ is directly proportional to the cube of the **semi-major axis ($a$)**:
   $$T^2 \\propto a^3 \\qquad \\left(\\text{Specifically: } T^2 = \\frac{4\\pi^2}{G M_S}\\,a^3\\right)$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH7_KEPLER_AREAS]

### 1. Ellipse Geometry: Perihelion vs. Aphelion
For an ellipse of semi-major axis $a$, semi-minor axis $b$, and eccentricity $e = \\sqrt{1 - b^2/a^2}$ ($0 \\le e < 1$):
* **Semi-major axis:** $a = \\dfrac{r_{\\min} + r_{\\max}}{2}$ (half the longest diameter).
* **Perihelion (Closest Approach):** $r_{\\min} = a(1 - e)$ — where orbital speed hits its **maximum ($v_p = v_{\\max}$)**.
* **Aphelion (Farthest Point):** $r_{\\max} = a(1 + e)$ — where orbital speed drops to its **minimum ($v_a = v_{\\min}$)**.

### 2. Step-by-Step Proof of Kepler's Second Law (Areal Velocity Conservation)
In a tiny interval $\\Delta t$, a planet of mass $m$ moves by $\\Delta\\vec{r} = \\vec{v}\\,\\Delta t$. The area $\\Delta\\vec{A}$ of the narrow triangle swept out from Sun $S$ is half the parallelogram spanned by $\\vec{r}$ and $\\Delta\\vec{r}$:
$$\\Delta\\vec{A} = \\frac{1}{2}(\\vec{r} \\times \\Delta\\vec{r}) = \\frac{1}{2}(\\vec{r} \\times \\vec{v}\\,\\Delta t)$$
Multiply and divide by planet mass $m$ (remember $\\vec{p} = m\\vec{v}$ and $\\vec{L} = \\vec{r} \\times \\vec{p}$):
$$\\frac{\\Delta\\vec{A}}{\\Delta t} = \\frac{1}{2m}(\\vec{r} \\times \\vec{p}) = \\mathbf{\\frac{\\vec{L}}{2m}}$$
Because the Sun's gravitational attraction is strictly a **central force** pointing radially along $-\\hat{r}$, external torque vanishes ($\\vec{\\tau} = \\vec{r}\\times\\vec{F} = \\vec{0}$)! Hence **Angular Momentum $\\vec{L}$ stays constant**, proving $\\frac{\\Delta A}{\\Delta t}$ is invariant across the entire orbit:
$$L = m\\,v_{\\max}\\,r_{\\min} = m\\,v_{\\min}\\,r_{\\max} \\implies \\frac{v_{\\max}}{v_{\\min}} = \\frac{r_{\\max}}{r_{\\min}} = \\frac{1 + e}{1 - e}$$

<details class="flux-derivation-box" id="deriv-ch7-kepler-second-law">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Kepler's 2nd Law of Equal Areas)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 520 264" class="flux-deriv-svg" role="img" aria-label="Elliptical orbit with Sun S at focus showing planet moving from P to Q sweeping shaded elemental triangle SPQ with displacement delta r and inward gravitational force F">
<defs>
<marker id="deriv-ch7-kep-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch7-kep-arrow-dr" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch7-kep-arrow-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
</defs>
<rect x="6" y="6" width="508" height="252" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="260" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Kepler's Second Law: Elemental Swept Area ΔA = ½ (r × Δr)</text>
<ellipse cx="255" cy="130" rx="168" ry="86" fill="none" class="ds-axis" stroke-width="1.8" stroke-dasharray="5 4" />
<polygon points="110.7,130 397.5,84.4 353.7,60.4" fill="#f59e0b" fill-opacity="0.22" />
<line x1="110.7" y1="130" x2="393" y2="85.1" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch7-kep-arrow-r)" />
<line x1="110.7" y1="130" x2="349.5" y2="61.6" class="ds-sky-s" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#deriv-ch7-kep-arrow-r)" />
<line x1="397.5" y1="84.4" x2="357.5" y2="62.5" class="ds-emerald-s" stroke-width="2.6" marker-end="url(#deriv-ch7-kep-arrow-dr)" />
<line x1="397.5" y1="84.4" x2="328" y2="95.5" class="ds-rose-s" stroke-width="2.8" marker-end="url(#deriv-ch7-kep-arrow-f)" />
<circle cx="110.7" cy="130" r="10.5" class="ds-amber-f" />
<text x="110.7" y="154" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-amber-f">Sun S (Focus)</text>
<circle cx="397.5" cy="84.4" r="4.5" class="ds-sky-f" />
<circle cx="353.7" cy="60.4" r="4" class="ds-indigo-f" />
<text x="408" y="85" font-size="11.5" font-weight="800" class="ds-ink">P (m)</text>
<text x="357" y="49" font-size="11.5" font-weight="800" class="ds-indigo-f">Q (t + Δt)</text>
<text x="260" y="121" font-size="11.5" font-weight="800" class="ds-sky-f">r</text>
<text x="216" y="86" font-size="11" font-weight="700" class="ds-sky-f ds-label">r + Δr</text>
<text x="386" y="65" font-size="11" font-weight="800" class="ds-emerald-f ds-label">Δr = v Δt</text>
<text x="348" y="110" font-size="11.5" font-weight="800" class="ds-rose-f ds-label">F (to S)</text>
<text x="292" y="90" text-anchor="middle" font-size="11" font-weight="800" class="ds-amber-f ds-label">ΔA</text>
<text x="260" y="241" text-anchor="middle" font-size="11" font-weight="800" class="ds-rose-f">Central Force F ∥ (−r)  ⇒  τ = r × F = 0  ⇒  dA/dt = L / 2m = const</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Express elemental swept area $\\Delta\\vec{A}$ of $\\triangle SPQ$:</strong> As the planet moves from $P(\\vec{r})$ to $Q(\\vec{r} + \\Delta\\vec{r})$ in time $\\Delta t$, the triangle area equals half the cross product of adjacent sides:
$$\\Delta\\vec{A} = \\frac{1}{2}(\\vec{r} \\times \\Delta\\vec{r})$$</li>
<li><strong>Substitute $\\Delta\\vec{r} = \\vec{v}\\,\\Delta t$ and use $\\vec{v} = \\dfrac{\\vec{p}}{m}$</strong> <span class="flux-deriv-note">(where $\\vec{p} = m\\vec{v}$):</span>
$$\\Delta\\vec{A} = \\frac{1}{2}\\left(\\vec{r} \\times \\frac{\\vec{p}}{m}\\Delta t\\right) = \\frac{1}{2m}(\\vec{r} \\times \\vec{p})\\Delta t$$</li>
<li><strong>Divide both sides by $\\Delta t$ and substitute orbital angular momentum $\\vec{L} = \\vec{r} \\times \\vec{p}$:</strong>
$$\\frac{\\Delta\\vec{A}}{\\Delta t} = \\frac{\\vec{L}}{2m} \\implies \\frac{d\\vec{A}}{dt} = \\frac{\\vec{L}}{2m}$$</li>
<li><strong>Show torque vanishes for Sun's central gravitational force:</strong> Because $\\vec{F}$ points strictly inward along $PS$ (angle $\\theta = 180^\\circ$ relative to outward $\\vec{r}$, so $\\sin 180^\\circ = 0$):
$$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = \\vec{0}$$</li>
<li><strong>Apply Newton's rotational law $\\vec{\\tau} = \\dfrac{d\\vec{L}}{dt}$:</strong>
$$\\frac{d\\vec{L}}{dt} = \\vec{0} \\implies \\vec{L} = \\text{constant vector}$$</li>
<li><strong>Conclude Kepler's Second Law:</strong> Substituting constant $L$ and mass $m$ into Step 3 proves areal velocity stays invariant throughout the orbit:
$$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant} \\quad (\\text{equal areas swept in equal times})$$</li>
</ol>
</div>
</details>

**Key Takeaway:** **Kepler's Second Law holds for ANY central force** (not just $1/r^2$!) because it follows directly from Conservation of Angular Momentum. **Kepler's First and Third Laws** depend specifically on the inverse-square nature ($F \\propto 1/r^2$) of gravitation!
[\/DERIVATION]

[RESULT]
$$r_{\\min} = a(1-e), \\quad r_{\\max} = a(1+e) \\qquad \\frac{dA}{dt} = \\frac{L}{2m} = \\text{const} \\qquad T^2 = \\left(\\frac{4\\pi^2}{GM_S}\\right)a^3$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-not-2',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'derivations',
    title: "7.2 Universal Law of Gravitation, Vector Form & Newton's Shell Theorem",
    sourceBadge: 'NCERT Ch 7 §7.3–7.4',
    pyqTag: 'NCERT Ch 7 • Universal Gravitation, G & Shell Theorem',
    content: `
[STATEMENT]
**Newton's Universal Law of Gravitation** states that every particle in the universe attracts every other particle with a central force directly proportional to the product of their masses and inversely proportional to the square of their separation $r$:
$$F = G\\,\\frac{m_1 m_2}{r^2}$$
In SI units, Henry Cavendish measured the **Universal Gravitational Constant** using a sensitive torsion balance:
$$G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{ kg}^{-2} \\qquad (\\text{Dimensions: } [M^{-1} L^3 T^{-2}])$$
In vector form, force exerted on mass $m_1$ by mass $m_2$ is strictly attractive along $\\vec{r}_{12} = \\vec{r}_2 - \\vec{r}_1$:
$$\\vec{F}_{12} = G\\,\\frac{m_1 m_2}{r^2}\\,\\hat{r}_{12} = -G\\,\\frac{m_1 m_2}{r^2}\\,\\hat{r}_{21} = -\\vec{F}_{21}$$
[\/STATEMENT]

[DERIVATION]
### 1. Defining Properties of Gravitational Force
* **Always Attractive:** Gravitational mass is strictly positive; unlike electrostatic force, gravity is never repulsive.
* **Central & Action–Reaction Pair:** Acts along the straight line joining the two centres; $\\vec{F}_{12} = -\\vec{F}_{21}$ always obeys Newton's Third Law.
* **Medium-Independent & Conservative:** Intervening matter (water, lead, vacuum) does **NOT** shield or modify the gravitational pull between $m_1$ and $m_2$, and work done over any closed loop equals **zero**.
* **Principle of Superposition:** Total gravitational force on mass $m_1$ due to $n$ surrounding masses equals the vector sum of individual pairwise forces: $\\vec{F}_1 = \\vec{F}_{12} + \\vec{F}_{13} + \\dots + \\vec{F}_{1n}$.

### 2. Newton's Shell Theorem (Critical NCERT Conceptual Pillars)
Integrating across a thin, uniform spherical shell of mass $M$ and radius $R$ yields two remarkably simple theorems used throughout gravitation:
1. **External Point ($r > R$):** A uniform spherical shell (or spherically symmetric solid planet made of concentric shells) attracts any **outside mass** identically as if **its entire mass $M$ were concentrated at its centre**.
2. **Internal Point ($r < R$):** The net gravitational force exerted by a uniform spherical shell on any mass located **anywhere inside the hollow cavity** is strictly **zero ($\\vec{F}_{\\text{inside}} = \\vec{0}$)** — because pulls from opposite cone caps balance identically in inverse-square proportion!

**Important Note:** Because $G \\approx 6.67 \\times 10^{-11}$ is tiny, gravity is the weakest fundamental force between laboratory objects, yet its strictly attractive, infinite-range superposition makes it the dominant cosmic architect for stars, moons, and galaxies!
[\/DERIVATION]

[RESULT]
$$\\vec{F}_{12} = -G\\frac{m_1 m_2}{r^2}\\,\\hat{r}_{21} \\qquad G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{ kg}^{-2} \\; ([M^{-1}L^3T^{-2}]) \\qquad F_{\\text{inside shell}} = 0$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-not-3',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'derivations',
    title: '7.3 Acceleration Due to Gravity (g) & Exact Variation with Altitude & Depth',
    sourceBadge: 'NCERT Ch 7 §7.5–7.6',
    pyqTag: 'NCERT Ch 7 • g(r) Altitude vs Depth Profile',
    content: `
[STATEMENT]
Treating Earth (mass $M_E$, radius $R_E$, mean density $\\rho$) as a uniform sphere via Newton's Shell Theorem, the **acceleration due to gravity ($g$)** experienced by any mass $m$ at Earth's surface ($r = R_E$) is completely independent of $m$:
$$g = \\frac{G\\,M_E}{R_E^2} = \\frac{4}{3}\\pi\\,G\\,R_E\\,\\rho \\approx \\mathbf{9.8\\text{ m s}^{-2}} \\qquad (M_E \\approx 6.0\\times 10^{24}\\text{ kg}, \\; R_E \\approx 6.4\\times 10^6\\text{ m})$$
Moving either upward to **altitude $h$** or downward to **depth $d$** always **reduces** $g$:
$$g_h = \\frac{g}{\\left(1 + \\dfrac{h}{R_E}\\right)^2} \\;\\;\\xrightarrow{h \\ll R_E}\\;\\; g\\left(1 - \\frac{2h}{R_E}\\right) \\qquad \\text{and} \\qquad g_d = g\\left(1 - \\frac{d}{R_E}\\right) = g\\,\\frac{r}{R_E}$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH7_GRAVITY_PROFILE]

### 1. Variation with Altitude ($h$ Above Surface, $r = R_E + h$)
1. **Exact Inverse-Square Law (Always Valid):**
   $$g_h = \\frac{G M_E}{(R_E + h)^2} = \\frac{G M_E}{R_E^2\\left(1 + \\frac{h}{R_E}\\right)^2} = \\mathbf{\\frac{g}{\\left(1 + \\dfrac{h}{R_E}\\right)^2}}$$
2. **Binomial Approximation (Strictly for Small $h \\ll R_E$):**
   Expanding $\\left(1 + \\frac{h}{R_E}\\right)^{-2} \\approx 1 - \\frac{2h}{R_E}$ when $h/R_E \\ll 1$:
   $$g_h \\approx g\\left(1 - \\frac{2h}{R_E}\\right) \\implies \\Delta g_h = \\frac{2gh}{R_E}$$

### 2. Derivation of Variation with Depth ($d$ Below Surface, $r = R_E - d$)
Suppose a mass $m$ drops down a shaft to depth $d$ ($r = R_E - d$ from centre $O$):
1. By **Newton's Shell Theorem**, the outer spherical crust of thickness $d$ exerts **zero net force** on $m$! Only the inner solid core sphere of radius $r = R_E - d$ pulls $m$.
2. Mass of that inner core scales with volume ($r^3$) at uniform density $\\rho = \\frac{M_E}{\\frac{4}{3}\\pi R_E^3}$:
   $$M_{\\text{inner}} = M_E\\,\\left(\\frac{R_E - d}{R_E}\\right)^3$$
3. Therefore, gravitational acceleration at depth $d$ simplifies cleanly:
   $$g_d = \\frac{G\\,M_{\\text{inner}}}{(R_E - d)^2} = \\frac{G\\,M_E}{R_E^2}\\left(\\frac{R_E - d}{R_E}\\right) = \\mathbf{g\\left(1 - \\frac{d}{R_E}\\right)} \\implies \\Delta g_d = \\frac{gd}{R_E}$$
   * At **Earth's centre ($d = R_E$)**, **$g_{\\text{centre}} = 0$** (the entire surrounding Earth cancels symmetrically!).

<details class="flux-derivation-box" id="deriv-ch7-g-altitude-depth">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Variation of g with Altitude h &amp; Depth d)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 255" class="flux-deriv-svg" role="img" aria-label="Side by side cutaway of Earth showing test mass m at altitude h above surface (r = R+h) on the left and at depth d inside Earth (attracted only by inner core radius R-d via Shell Theorem) on the right">
<defs>
<marker id="deriv-ch7-g-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch7-g-arrow-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="243" rx="12" class="ds-bg" stroke-width="1.4" />
<rect x="14" y="14" width="250" height="227" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="276" y="14" width="250" height="227" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="139" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Case A: Altitude h Above Surface</text>
<text x="401" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Case B: Depth d Below Surface</text>
<circle cx="108" cy="148" r="62" class="ds-block" fill-opacity="0.35" stroke-width="2" />
<circle cx="108" cy="148" r="3.5" class="ds-ink" />
<text x="98" y="156" text-anchor="end" font-size="11" font-weight="800" class="ds-ink">O</text>
<text x="108" y="182" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-sky-f">Earth (M, R)</text>
<line x1="108" y1="148" x2="161.7" y2="117" class="ds-sky-s" stroke-width="2" />
<line x1="161.7" y1="117" x2="206.7" y2="91" class="ds-amber-s" stroke-width="2.2" stroke-dasharray="4 3" />
<line x1="206.7" y1="91" x2="180" y2="106.4" class="ds-rose-s" stroke-width="2.4" marker-end="url(#deriv-ch7-g-arrow-f)" />
<circle cx="206.7" cy="91" r="4.8" class="ds-rose-f" />
<text x="215" y="88" font-size="11.5" font-weight="800" class="ds-ink">m</text>
<text x="142" y="146" font-size="10.5" font-weight="800" class="ds-sky-f">R</text>
<text x="191" y="121" font-size="10.5" font-weight="800" class="ds-amber-f ds-label">h</text>
<text x="216" y="106" font-size="10" font-weight="800" class="ds-rose-f">g<tspan dy="2" font-size="7.5">h</tspan></text>
<path d="M 103 139 L 201 82" fill="none" class="ds-ink-s" stroke-width="1.2" stroke-dasharray="2 2" />
<text x="140" y="96" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink ds-label">r = R + h</text>
<text x="139" y="229" text-anchor="middle" font-size="10" font-weight="700" class="ds-muted">Total mass M pulls from centre O</text>
<circle cx="386" cy="145" r="78" class="ds-wedge" fill-opacity="0.35" stroke-width="1.8" stroke-dasharray="5 3" />
<circle cx="386" cy="145" r="48" class="ds-block" fill-opacity="0.5" stroke-width="2" />
<circle cx="386" cy="145" r="3.5" class="ds-ink" />
<text x="377" y="152" text-anchor="end" font-size="11" font-weight="800" class="ds-ink">O</text>
<line x1="386" y1="145" x2="434" y2="145" class="ds-sky-s" stroke-width="2" />
<line x1="434" y1="145" x2="464" y2="145" class="ds-amber-s" stroke-width="2.2" />
<line x1="386" y1="145" x2="338" y2="85" class="ds-axis" stroke-width="1.3" stroke-dasharray="3 3" />
<text x="352" y="122" font-size="10.5" font-weight="700" class="ds-muted">R</text>
<circle cx="434" cy="145" r="4.8" class="ds-rose-f" />
<text x="434" y="135" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m</text>
<text x="410" y="160" text-anchor="middle" font-size="10" font-weight="800" class="ds-sky-f">R − d</text>
<text x="450" y="160" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-amber-f">d</text>
<text x="386" y="176" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-sky-f">Inner Core M′</text>
<text x="401" y="52" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-amber-f ds-label">Outer Shell (d): Zero Net Force</text>
<text x="401" y="233" text-anchor="middle" font-size="10" font-weight="700" class="ds-muted">Shell Theorem: only M′ inside (R−d) pulls m</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Part A: Variation with Altitude ($h$ Above Surface)</h4>
<ol class="flux-deriv-steps">
<li><strong>Write gravitational acceleration at Earth's surface and at altitude $h$:</strong>
$$g = \\frac{GM}{R^2} \\quad \\text{--- (1)}, \\qquad\\qquad g_h = \\frac{GM}{(R + h)^2} \\quad \\text{--- (2)}$$</li>
<li><strong>Divide Eq. (2) by Eq. (1) and factor $R^2$ out of $(R + h)^2$:</strong>
$$\\frac{g_h}{g} = \\frac{\\cancel{GM}/(R + h)^2}{\\cancel{GM}/R^2} = \\frac{R^2}{R^2\\left(1 + \\dfrac{h}{R}\\right)^2} = \\left(1 + \\frac{h}{R}\\right)^{-2} \\quad \\text{(Exact for ALL } h\\text{)}$$</li>
<li><strong>Binomial approximation for small heights ($h \\ll R$):</strong> Apply $(1 + x)^n \\approx 1 + nx$ neglecting $(h/R)^2$ and higher powers:
$$\\frac{g_h}{g} \\approx 1 + (-2)\\left(\\frac{h}{R}\\right) \\implies g_h \\approx g\\left(1 - \\frac{2h}{R}\\right)$$</li>
</ol>
<h4 class="flux-deriv-subhead">Part B: Variation with Depth ($d$ Below Surface)</h4>
<ol class="flux-deriv-steps">
<li><strong>Express surface $g$ in terms of Earth's uniform density $\\rho$:</strong> Substituting $M = \\frac{4}{3}\\pi R^3\\rho$ into Eq. (1):
$$g = \\frac{G}{R^2}\\left(\\frac{4}{3}\\pi R^3\\rho\\right) = \\frac{4}{3}\\pi G R\\rho \\qquad \\text{--- (3)}$$</li>
<li><strong>Apply Newton's Shell Theorem at depth $d$:</strong> The outer spherical shell of thickness $d$ exerts <strong>zero net force</strong> on $m$; only the inner core of radius $(R - d)$ and mass $M' = \\frac{4}{3}\\pi(R - d)^3\\rho$ attracts $m$:
$$g_d = \\frac{G M'}{(R - d)^2} = \\frac{G}{(R - d)^2}\\left[\\frac{4}{3}\\pi(R - d)^3\\rho\\right] = \\frac{4}{3}\\pi G(R - d)\\rho \\qquad \\text{--- (4)}$$</li>
<li><strong>Divide Eq. (4) by Eq. (3)</strong> <span class="flux-deriv-note">(cancelling common factor $\\frac{4}{3}\\pi G\\rho$):</span>
$$\\frac{g_d}{g} = \\frac{R - d}{R} = 1 - \\frac{d}{R} \\implies g_d = g\\left(1 - \\frac{d}{R}\\right)$$</li>
</ol>
</div>
</details>

**Common Mistake:** **NEVER** plug large altitudes ($h = R_E/2$ or $h = R_E$) into $g(1 - 2h/R_E)$! For $h > R_E/2$, that small-angle approximation produces an impossible negative gravity! Always use exact **$g_h = \\dfrac{g}{(1 + h/R_E)^2}$** whenever $h$ is significant compared to $R_E$.
[\/DERIVATION]

[RESULT]
$$g = \\frac{GM_E}{R_E^2} \\qquad g_h = \\frac{g}{(1 + h/R_E)^2} \\qquad g_d = g\\left(1 - \\frac{d}{R_E}\\right) \\qquad d = 2h \\; (\\text{for equal small drop } \\Delta g)$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-not-4',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'derivations',
    title: '7.4 Gravitational Potential Energy (U) & Gravitational Potential (V)',
    sourceBadge: 'NCERT Ch 7 §7.7',
    pyqTag: 'NCERT Ch 7 • Gravitational PE & Potential',
    content: `
[STATEMENT]
Taking zero reference energy where particles are infinitely far apart ($U(\\infty) = 0$), the **Gravitational Potential Energy ($U$)** of two masses $M$ and $m$ separated by radial distance $r$ is strictly **negative**:
$$U(r) = -\\frac{G\\,M\\,m}{r} \\qquad (\\text{SI Unit: } \\text{joule (J)}, \\; [M^1 L^2 T^{-2}])$$
**Gravitational Potential ($V$)** at a point is the potential energy per unit test mass ($V = U/m$), characterizing the gravitational field at distance $r$ from source mass $M$:
$$V(r) = -\\frac{G\\,M}{r} \\qquad (\\text{Scalar, SI Unit: } \\text{J}\\cdot\\text{kg}^{-1}, \\; [M^0 L^2 T^{-2}])$$
[\/STATEMENT]

[DERIVATION]
### 1. Integral Derivation of $U(r)$
To move a test mass $m$ slowly from reference $r_1 = \\infty$ to distance $r$ against gravitational pull, or equivalently compute $-W_{\\text{grav}}$ bringing $m$ from $\\infty$ to $r$:
* An infinitesimal radial displacement $dr$ moves under attractive force $F = \\frac{GMm}{r'^2}$ pointing inward. Work done by external agent pulling from $r$ to $\\infty$ equals $\\int_r^\\infty \\frac{GMm}{r'^2}\\,dr'$, so potential energy gained relative to $U(\\infty) = 0$ gives:
  $$U(r) - U(\\infty) = -\\int_\\infty^r \\frac{GMm}{r'^2}\\,dr' = -\\left[-\\frac{GMm}{r'}\\right]_\\infty^r = -\\frac{G M m}{r}$$
* **Why is $U < 0$?** Gravity is purely attractive, so external energy must be **supplied** to pull two masses apart to infinity ($E = 0$). A bound system therefore sits inside a negative energy well ($U < 0$).

### 2. Raising a Mass from Earth's Surface to Height $h$
Exact gain in gravitational potential energy moving from $r_i = R_E$ to $r_f = R_E + h$:
$$\\Delta U = U(R_E + h) - U(R_E) = -\\frac{GM_E m}{R_E + h} - \\left(-\\frac{GM_E m}{R_E}\\right) = GM_E m\\left(\\frac{1}{R_E} - \\frac{1}{R_E + h}\\right)$$
Substituting $GM_E = g R_E^2$ yields the **exact universal height formula** (valid for ALL $h$, large or small!):
$$\\Delta U = \\frac{GM_E m\\,h}{R_E(R_E + h)} = \\mathbf{\\frac{m\\,g\\,h}{1 + \\dfrac{h}{R_E}}} \\;\\;\\xrightarrow{h \\ll R_E}\\;\\; m\\,g\\,h$$
*Notice: Lifting mass $m$ to altitude $h = R_E$ requires exact work **$W = \\Delta U = \\dfrac{1}{2}mgR_E$** — NOT $mgR_E$!*

<details class="flux-derivation-box" id="deriv-ch7-gravitational-pe">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Gravitational PE U = −GMm/r &amp; ΔU ≈ mgh)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 225" class="flux-deriv-svg" role="img" aria-label="Radial coordinate axis from Earth centre O past radius R and target point r through arbitrary step dx at distance x toward infinity, showing inward gravitational force F_g and balancing outward external force F_ext">
<defs>
<marker id="deriv-ch7-pe-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch7-pe-arrow-fg" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch7-pe-arrow-fe" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="213" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="270" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Radial Work Integration from ∞ to Separation r</text>
<circle cx="78" cy="122" r="46" class="ds-block" fill-opacity="0.4" stroke-width="2" />
<line x1="78" y1="122" x2="496" y2="122" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch7-pe-arrow-axis)" />
<circle cx="78" cy="122" r="3.5" class="ds-ink" />
<circle cx="212" cy="122" r="4.2" class="ds-sky-f" />
<rect x="330" y="114" width="22" height="16" fill="#f59e0b" fill-opacity="0.4" class="ds-amber-s" stroke-width="1.5" />
<circle cx="330" cy="122" r="5" class="ds-ink" />
<line x1="324" y1="122" x2="262" y2="122" class="ds-rose-s" stroke-width="2.6" marker-end="url(#deriv-ch7-pe-arrow-fg)" />
<line x1="336" y1="122" x2="398" y2="122" class="ds-emerald-s" stroke-width="2.6" marker-end="url(#deriv-ch7-pe-arrow-fe)" />
<path d="M 468 78 L 218 78" fill="none" class="ds-sky-s" stroke-width="2" marker-end="url(#deriv-ch7-pe-arrow-fg)" />
<text x="342" y="69" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">Integrate from x = ∞ → x = r (U<tspan dy="2" font-size="8">∞</tspan><tspan dy="-2"> = 0)</tspan></text>
<text x="72" y="140" text-anchor="end" font-size="11" font-weight="800" class="ds-ink">O</text>
<text x="78" y="152" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-sky-f">Earth (M)</text>
<text x="124" y="142" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f ds-label">R</text>
<text x="212" y="142" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-sky-f">r</text>
<text x="330" y="142" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">x (m)</text>
<text x="348" y="156" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-amber-f">dx</text>
<text x="498" y="142" text-anchor="middle" font-size="13" font-weight="800" class="ds-muted">∞</text>
<text x="282" y="108" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-rose-f ds-label">F<tspan dy="2" font-size="7.5">g</tspan><tspan dy="-2"> = GMm/x²</tspan></text>
<text x="388" y="108" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-emerald-f ds-label">F<tspan dy="2" font-size="7.5">ext</tspan><tspan dy="-2"> = GMm/x²</tspan></text>
<text x="270" y="196" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-indigo-f">U(r) = −GMm / r   ⇒   ΔU(h) = mgh / (1 + h/R)</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Balance inward gravity quasi-statically:</strong> At separation $x$ from centre $O$, Earth pulls test mass $m$ inward with gravitational force $F_g = \\frac{GMm}{x^2}$. To displace $m$ slowly without changing KE, external force $F_{\\text{ext}} = +\\frac{GMm}{x^2}$ acts radially outward.</li>
<li><strong>Write elementary external work for outward radial step $dx$:</strong>
$$dW = F_{\\text{ext}}\\,dx = \\frac{GMm}{x^2}\\,dx$$</li>
<li><strong>Integrate from zero-energy reference at infinity ($x = \\infty$, $U_\\infty = 0$) to separation $x = r$:</strong>
$$U(r) = \\int_{\\infty}^{r} \\frac{GMm}{x^2}\\,dx = GMm \\int_{\\infty}^{r} x^{-2}\\,dx$$</li>
<li><strong>Apply power rule $\\int x^{-2}\\,dx = \\frac{x^{-1}}{-1} = -\\frac{1}{x}$ and evaluate limits:</strong>
$$U(r) = GMm\\left[-\\frac{1}{x}\\right]_{\\infty}^{r} = GMm\\left(-\\frac{1}{r} - \\left(-\\frac{1}{\\infty}\\right)\\right) = GMm\\left(-\\frac{1}{r} + 0\\right) = -\\frac{GMm}{r}$$</li>
<li><strong>Recover $\\Delta U \\approx mgh$ near Earth's surface ($r_i = R$ to $r_f = R + h$):</strong>
$$\\Delta U = U(R + h) - U(R) = -\\frac{GMm}{R + h} - \\left(-\\frac{GMm}{R}\\right) = GMm\\left(\\frac{1}{R} - \\frac{1}{R + h}\\right)$$</li>
<li><strong>Take common denominator $R(R + h)$ and substitute $GM = g R^2$:</strong>
$$\\Delta U = GMm\\left(\\frac{(R + h) - R}{R(R + h)}\\right) = \\frac{(g R^2) m h}{R(R + h)} = \\frac{mgh}{1 + h/R}$$
<span class="flux-deriv-note">(for $h \\ll R$, $h/R \\to 0 \\implies \\Delta U \\approx mgh$).</span></li>
</ol>
</div>
</details>

### 3. Potential & Total PE of Multi-Particle Systems
* **Relation to Gravitational Field Intensity ($E_g$):** $E_g = -\\dfrac{dV}{dr}$. At the centre of a symmetric solid sphere or inside a spherical shell, $E_g = 0 \\implies V$ is constant (at $V_{\\text{inside shell}} = -\\frac{GM}{R}$).
* **Multi-Particle System:** For $N$ point masses, sum over all $\\frac{N(N-1)}{2}$ distinct pairs: $U_{\\text{sys}} = \\sum_{i < j} -\\frac{G m_i m_j}{r_{ij}}$.

**Board Tip:** Never drop the minus sign in $U = -\\frac{GMm}{r}$ or $V = -\\frac{GM}{r}$! Because $U$ increases (becomes *less negative*, e.g. $-10\\text{ J} \\to -4\\text{ J}$) as $r$ grows, $\\Delta U = U_f - U_i$ is always **positive** when lifting a mass away from Earth.
[\/DERIVATION]

[RESULT]
$$U(r) = -\\frac{GMm}{r} \\qquad V(r) = -\\frac{GM}{r} \\qquad \\Delta U_{\\text{surface}\\to h} = \\frac{mgh}{1 + h/R_E}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-not-5',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'derivations',
    title: '7.5 Escape Speed (vₑ) & Interstellar Residual Speed',
    sourceBadge: 'NCERT Ch 7 §7.8',
    pyqTag: 'NCERT Ch 7 • Escape Speed & Energy Threshold',
    content: `
[STATEMENT]
The **Escape Speed ($v_e$)** from the surface of a planet (mass $M$, radius $R$) is the **minimum launch speed** needed for an unpowered projectile to overcome the planet's gravitational attraction completely and reach infinity with zero leftover speed ($K_\\infty = 0, U_\\infty = 0$):
$$v_e = \\sqrt{\\frac{2G\\,M}{R}} = \\sqrt{2\\,g\\,R} = R\\sqrt{\\frac{8}{3}\\pi\\,G\\,\\rho}$$
For **Earth** ($g = 9.8\\text{ m s}^{-2}, R_E = 6.4 \\times 10^6\\text{ m}$), **$v_e \\approx 11.2\\text{ km s}^{-1}$**.
[\/STATEMENT]

[DERIVATION]
### 1. Energy Conservation Derivation
Consider a projectile of mass $m$ launched from Earth's surface ($r_i = R_E$) with speed $v_i = v_e$, reaching $r_f = \\infty$ with $v_f = 0$:
1. Write Total Mechanical Energy at launch:
   $$E_i = K_i + U_i = \\frac{1}{2}m\\,v_e^2 - \\frac{G M_E m}{R_E}$$
2. At infinity ($r_f \\to \\infty$), both kinetic energy and gravitational potential energy approach zero ($E_f = 0 + 0 = 0$).
3. Equating $E_i = E_f$ (gravity is purely conservative, neglecting air drag):
   $$\\frac{1}{2}m\\,v_e^2 = \\frac{G M_E m}{R_E} \\implies v_e = \\mathbf{\\sqrt{\\frac{2G M_E}{R_E}}}$$
4. Substituting $GM_E = g R_E^2$ yields the crisp surface form:
   $$v_e = \\mathbf{\\sqrt{2\\,g\\,R_E}}$$

### 2. Crucial Conceptual Properties for Board & Competitive Exams
* **Independent of Projectile Mass ($m$):** Both a $1\\text{ kg}$ stone and a $500\\text{ tonne}$ rocket require the exact same **$11.2\\text{ km s}^{-1}$** to escape Earth.
* **Independent of Launch Angle ($\\theta$):** Scalar energy $K + U = 0$ depends solely on speed squared $v^2$, NOT launch direction (provided the path avoids colliding with Earth!).
* **Why the Moon Has No Atmosphere:** Moon's escape speed is only **$v_{e,\\text{Moon}} \\approx 2.3\\text{ km s}^{-1}$**. At daytime lunar temperatures, thermal RMS speeds of light gas molecules exceed $2.3\\text{ km s}^{-1}$, so atmospheric gases gradually escaped into space!
* **Excess Speed Beyond Escape ($v > v_e$):** If launched with speed $v > v_e$, energy conservation gives positive residual speed far away ($r \\to \\infty$):
  $$\\frac{1}{2}m v^2 - \\frac{GM_E m}{R_E} = \\frac{1}{2}m v_\\infty^2 \\implies \\mathbf{v_\\infty = \\sqrt{v^2 - v_e^2}}$$

**Exam Trap:** Students often forget that escape speed from **altitude $h$** above Earth is NOT $\\sqrt{2GM/R_E}$ — replace $R_E$ with **$r = R_E + h$**, giving $v_e(h) = \\sqrt{\\dfrac{2GM_E}{R_E + h}}$!
[\/DERIVATION]

[RESULT]
$$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km s}^{-1} \\; (\\text{Earth}) \\qquad v_\\infty = \\sqrt{v^2 - v_e^2} \\; (\\text{for } v > v_e)$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-not-6',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'derivations',
    title: '7.6 Earth Satellites: Orbital Speed, Time Period & Energy of an Orbiting Satellite',
    sourceBadge: 'NCERT Ch 7 §7.9–7.10',
    pyqTag: 'NCERT Ch 7 • Orbital Speed, Period & Satellite Energy (Interactive Studio)',
    content: `
[STATEMENT]
For an artificial satellite of mass $m$ revolving in a circular orbit of radius $r = R_E + h$ around Earth, Earth's gravitational attraction provides the exact required centripetal force:
$$\\frac{G\\,M_E\\,m}{r^2} = \\frac{m\\,v_o^2}{r} \\implies \\textbf{Orbital Speed: } v_o = \\sqrt{\\frac{G\\,M_E}{R_E + h}} = R_E\\sqrt{\\frac{g}{R_E + h}}$$
**Orbital Time Period ($T$):**
$$T = \\frac{2\\pi r}{v_o} = 2\\pi\\sqrt{\\frac{(R_E + h)^3}{G\\,M_E}} \\qquad (T^2 \\propto r^3)$$
**Energy of an Orbiting Satellite ($E < 0$ Bound System):**
$$K = +\\frac{G M_E m}{2r}, \\qquad U = -\\frac{G M_E m}{r}, \\qquad E = K + U = -\\frac{G M_E m}{2r} = -K = \\frac{U}{2}$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH7_SATELLITE_ENERGY]

### 1. Near-Earth Orbit Limit ($h \\ll R_E \\implies r \\approx R_E$)
Setting $h \\to 0$ gives Earth's **First Cosmic Velocity** (minimum surface-skimming orbit):
* **Near-Surface Orbital Speed:** $v_o = \\sqrt{\\frac{GM_E}{R_E}} = \\sqrt{gR_E} \\approx \\mathbf{7.92\\text{ km s}^{-1}}$.
* **Golden Bridge Identity with Escape Speed:** Comparing $v_e = \\sqrt{2gR_E}$ and $v_o = \\sqrt{gR_E}$ reveals:
  $$\\mathbf{v_e = \\sqrt{2}\\,v_o}$$
  Thus boosting a low-Earth satellite's speed by factor $\\sqrt{2}$ (a **+$41.4\\%$** speed increase, or **doubling KE**) launches it cleanly onto a parabolic escape trajectory!
* **Near-Surface Time Period:** $T_0 = 2\\pi\\sqrt{\\frac{R_E}{g}} \\approx \\mathbf{84.6\\text{ minutes}}$.

### 2. Satellite Energy Identities & Binding Energy
1. Substitute $v_o^2 = \\frac{GM_E}{r}$ into Kinetic Energy:
   $$K = \\frac{1}{2}m v_o^2 = \\mathbf{+\\frac{GM_E m}{2r}}$$
2. Combine with Gravitational Potential Energy $U = -\\frac{GM_E m}{r}$:
   $$E = K + U = \\frac{GM_E m}{2r} - \\frac{GM_E m}{r} = \\mathbf{-\\frac{GM_E m}{2r}}$$
3. **Binding Energy ($E_b$):** Minimum extra energy required to liberate an orbiting satellite cleanly to infinity ($E = 0$):
   $$E_b = -E = \\mathbf{+\\frac{GM_E m}{2r}} = +K$$

<details class="flux-derivation-box" id="deriv-ch7-escape-orbital-energy">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Escape Speed v_e, Orbital Speed v_o &amp; Energy E)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 276" class="flux-deriv-svg" role="img" aria-label="Earth (M, R) surrounded by circular satellite orbit of radius r = R + h showing satellite velocity v_o and inward gravity F_g alongside a surface escape trajectory launched at speed v_e toward infinity">
<defs>
<marker id="deriv-ch7-esc-arrow-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch7-esc-arrow-fg" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch7-esc-arrow-ve" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-amber-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="264" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="270" y="24" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Escape Trajectory (v<tspan dy="2" font-size="8.5">e</tspan><tspan dy="-2">) vs. Circular Satellite Orbit (r = R + h)</tspan></text>
<circle cx="165" cy="164" r="92" fill="none" class="ds-sky-s" stroke-width="1.8" stroke-dasharray="5 4" />
<circle cx="165" cy="164" r="50" class="ds-block" fill-opacity="0.45" stroke-width="2" />
<circle cx="165" cy="164" r="3.5" class="ds-ink" />
<text x="165" y="156" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">O</text>
<text x="165" y="194" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-sky-f">Earth (M, R)</text>
<line x1="165" y1="164" x2="115" y2="164" class="ds-ink-s" stroke-width="1.4" />
<text x="138" y="158" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">R</text>
<line x1="165" y1="164" x2="89.6" y2="216.8" class="ds-axis" stroke-width="1.4" stroke-dasharray="3 3" />
<text x="86" y="226" text-anchor="end" font-size="10" font-weight="800" class="ds-sky-f ds-label">r = R + h</text>
<line x1="108.4" y1="91.5" x2="64.3" y2="126" class="ds-emerald-s" stroke-width="2.5" marker-end="url(#deriv-ch7-esc-arrow-v)" />
<line x1="108.4" y1="91.5" x2="135.5" y2="126.2" class="ds-rose-s" stroke-width="2.5" marker-end="url(#deriv-ch7-esc-arrow-fg)" />
<circle cx="108.4" cy="91.5" r="5.2" class="ds-indigo-f" />
<text x="118" y="88" font-size="11" font-weight="800" class="ds-ink ds-label">Satellite m</text>
<text x="92" y="72" text-anchor="end" font-size="11" font-weight="800" class="ds-emerald-f">v<tspan dy="2" font-size="8">o</tspan><tspan dy="-2"> = √(GM/r)</tspan></text>
<text x="144" y="109" font-size="10" font-weight="800" class="ds-rose-f ds-label">F<tspan dy="2" font-size="7.5">g</tspan><tspan dy="-2"> = GMm/r²</tspan></text>
<path d="M 212 146.9 C 292 108, 382 88, 482 72" fill="none" class="ds-amber-s" stroke-width="2.3" stroke-dasharray="6 4" marker-end="url(#deriv-ch7-esc-arrow-ve)" />
<line x1="212" y1="146.9" x2="274" y2="117" class="ds-amber-s" stroke-width="2.6" marker-end="url(#deriv-ch7-esc-arrow-ve)" />
<circle cx="212" cy="146.9" r="4" class="ds-amber-f" />
<text x="280" y="134" font-size="10.5" font-weight="800" class="ds-amber-f ds-label">v<tspan dy="2" font-size="8">e</tspan><tspan dy="-2"> = √(2GM/R)</tspan></text>
<text x="430" y="64" text-anchor="middle" font-size="10" font-weight="800" class="ds-amber-f">r → ∞, v<tspan dy="2" font-size="7.5">∞</tspan><tspan dy="-2"> = 0 (E = 0)</tspan></text>
<rect x="292" y="168" width="224" height="84" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="404" y="186" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-indigo-f">Orbiting Satellite Energy</text>
<text x="304" y="205" font-size="10.5" font-weight="700" class="ds-emerald-f">K = ½ m v<tspan dy="2" font-size="7.5">o</tspan><tspan dy="-4" font-size="7.5">2</tspan><tspan dy="2"> = +GMm / (2r)</tspan></text>
<text x="304" y="223" font-size="10.5" font-weight="700" class="ds-rose-f">U = −GMm / r</text>
<text x="304" y="241" font-size="10.5" font-weight="800" class="ds-sky-f">E = K + U = −GMm / (2r) = −K = U/2</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Part A: Escape Speed ($v_e$) from Planet's Surface</h4>
<ol class="flux-deriv-steps">
<li><strong>Initial total mechanical energy on surface ($r = R$):</strong>
$$E_i = K_i + U_i = \\frac{1}{2}m\\,v_e^2 - \\frac{GMm}{R}$$</li>
<li><strong>Final total energy at infinity with minimum zero residual speed ($r \\to \\infty$, $v_\\infty = 0$):</strong>
$$E_f = 0 + 0 = 0$$</li>
<li><strong>Equate $E_i = E_f$ by Conservation of Mechanical Energy:</strong>
$$\\frac{1}{2}m\\,v_e^2 - \\frac{GMm}{R} = 0 \\implies \\frac{1}{2}\\cancel{m}v_e^2 = \\frac{GM\\cancel{m}}{R}$$</li>
<li><strong>Isolate $v_e$ and substitute $GM = gR^2$:</strong>
$$v_e^2 = \\frac{2GM}{R} \\implies v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{\\frac{2(gR^2)}{R}} = \\sqrt{2gR}$$</li>
</ol>
<h4 class="flux-deriv-subhead">Part B: Circular Orbital Speed ($v_o$) &amp; Total Energy ($E$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Equate gravitational attraction to required circular centripetal force at radius $r = R + h$:</strong>
$$\\frac{\\cancel{m}v_o^2}{r} = \\frac{GM\\cancel{m}}{r^2} \\implies v_o^2 = \\frac{GM}{r} \\implies v_o = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{GM}{R + h}}$$
<span class="flux-deriv-note">(for near-Earth orbit $h \\ll R \\implies v_o = \\sqrt{gR}$ and $v_e = \\sqrt{2}\\,v_o$).</span></li>
<li><strong>Evaluate Kinetic Energy ($K$) by substituting $v_o^2 = \\dfrac{GM}{r}$:</strong>
$$K = \\frac{1}{2}m\\,v_o^2 = \\frac{1}{2}m\\left(\\frac{GM}{r}\\right) = +\\frac{GMm}{2r}$$</li>
<li><strong>Write Gravitational Potential Energy ($U$) at orbital radius $r$:</strong>
$$U = -\\frac{GMm}{r}$$</li>
<li><strong>Compute Total Mechanical Energy ($E = K + U$):</strong>
$$E = K + U = +\\frac{GMm}{2r} - \\frac{GMm}{r} = \\frac{GMm}{2r}(1 - 2) = -\\frac{GMm}{2r}$$</li>
<li><strong>Compare $E$, $K$, and $U$:</strong> Notice magnitude equals $K$ with opposite sign, and half of $U$:
$$E = -K = \\frac{U}{2} = -\\frac{GMm}{2r} \\qquad (\\text{bound orbit since } E < 0)$$</li>
</ol>
</div>
</details>

**Board Tip:** Watch out for the **Satellite Drag Paradox**! When thin upper-atmosphere drag does negative work on a satellite, its Total Energy **$E = -\\frac{GM_E m}{2r}$ decreases** (becomes more negative). As a result, its orbital radius **$r$ shrinks**, which causes its **Kinetic Energy ($K = +\\frac{GM_E m}{2r}$) and Orbital Speed ($v_o = \\sqrt{GM_E/r}$) to actually INCREASE** while spiraling inward!
[\/DERIVATION]

[RESULT]
$$v_o = \\sqrt{\\frac{GM_E}{R_E + h}} \\qquad v_e = \\sqrt{2}\\,v_o \\qquad E = -K = \\frac{U}{2} = -\\frac{GM_E m}{2r} \\qquad E_b = +\\frac{GM_E m}{2r}$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Rationalised Numerical Problems)
     ========================================================================== */
  {
    id: 'xi-7-ex-1',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'examples',
    title: "NCERT Example 7.1: Weighing Jupiter Using Moon Io's Orbit (Kepler's 3rd Law)",
    sourceBadge: 'NCERT Example 7.1',
    pyqTag: "NCERT Solved Example • Kepler's Third Law",
    content: `
[STATEMENT]
Let the orbital period of Jupiter's moon **Io** around Jupiter be **$1.769\\text{ days}$** and the radius of its orbit be **$4.22 \\times 10^8\\text{ m}$**. Calculate the **mass of Jupiter ($M_J$)** and show that it is roughly one-thousandth ($10^{-3}$) of the mass of the Sun ($M_S = 1.99 \\times 10^{30}\\text{ kg}$). Take $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$.
[\/STATEMENT]

[DERIVATION]
1. **Convert Io's period to SI seconds:**
   $$T_{\\text{Io}} = 1.769 \\times 86{,}400\\text{ s} = 1.5284 \\times 10^5\\text{ s}$$

2. **Apply Kepler's Third Law for Jupiter–Io system ($T^2 = \\frac{4\\pi^2}{GM_J}R^3$):**
   $$M_J = \\frac{4\\pi^2\\,R_{\\text{Io}}^3}{G\\,T_{\\text{Io}}^2}$$
   Substitute values ($R_{\\text{Io}} = 4.22 \\times 10^8\\text{ m}$):
   $$M_J = \\frac{4 \\times (3.1416)^2 \\times (4.22 \\times 10^8)^3}{(6.67 \\times 10^{-11}) \\times (1.5284 \\times 10^5)^2} = \\frac{39.478 \\times 75.151 \\times 10^{24}}{6.67 \\times 2.336 \\times 10^{-1}} = \\frac{2.967 \\times 10^{27}}{1.558} \\approx \\mathbf{1.90 \\times 10^{27}\\text{ kg}}$$

3. **Compare with the Sun's mass ($M_S \\approx 1.99 \\times 10^{30}\\text{ kg}$):**
   $$\\frac{M_J}{M_S} = \\frac{1.90 \\times 10^{27}}{1.99 \\times 10^{30}} \\approx 0.955 \\times 10^{-3} \\approx \\mathbf{10^{-3}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{M_J \\approx 1.90 \\times 10^{27}\\text{ kg}} \\qquad \\left(\\frac{M_J}{M_S} \\approx 10^{-3}\\right)$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-ex-2',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'examples',
    title: 'NCERT Example 7.3: Gravitational Potential Energy of Four Particles on a Square & Potential at Centre',
    sourceBadge: 'NCERT Example 7.3',
    pyqTag: 'NCERT Solved Example • Multi-Mass Gravitational PE',
    content: `
[STATEMENT]
Four identical particles, each of mass **$m$**, are placed at the four vertices of a square of side length **$l$**. Calculate:
1. The total **gravitational potential energy ($U$)** of the four-particle system.
2. The net **gravitational potential ($V$)** at the geometric centre $O$ of the square.
[\/STATEMENT]

[DERIVATION]
1. **Total Gravitational Potential Energy ($\\binom{4}{2} = 6$ Unique Pairs):**
   Number vertices $1, 2, 3, 4$ clockwise:
   * **4 Side Pairs** $(1,2), (2,3), (3,4), (4,1)$, each separated by distance **$l$**:
     $$U_{\\text{sides}} = 4\\left(-\\frac{G m^2}{l}\\right) = -\\frac{4 G m^2}{l}$$
   * **2 Diagonal Pairs** $(1,3)$ and $(2,4)$, each separated by distance **$\\sqrt{2}\\,l$**:
     $$U_{\\text{diagonals}} = 2\\left(-\\frac{G m^2}{\\sqrt{2}\\,l}\\right) = -\\frac{\\sqrt{2}\\,G m^2}{l}$$
   Summing all 6 pairs:
   $$U = U_{\\text{sides}} + U_{\\text{diagonals}} = \\mathbf{-\\frac{G m^2}{l}\\left(4 + \\sqrt{2}\\right)} \\approx -5.414\\,\\frac{Gm^2}{l}$$

2. **Net Gravitational Potential at Centre $O$:**
   Distance from each corner to centre $O$ is $r = \\frac{\\text{diagonal}}{2} = \\frac{\\sqrt{2}\\,l}{2} = \\frac{l}{\\sqrt{2}}$. By scalar superposition:
   $$V_O = 4\\left(-\\frac{Gm}{l/\\sqrt{2}}\\right) = \\mathbf{-\\frac{4\\sqrt{2}\\,Gm}{l}}$$
[\/DERIVATION]

[RESULT]
* **System PE:** $U = \\mathbf{-\\dfrac{Gm^2}{l}(4 + \\sqrt{2})}$ | **Centre Potential:** $V_O = \\mathbf{-\\dfrac{4\\sqrt{2}\\,Gm}{l}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-exc-1',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'exercises',
    title: 'NCERT Exercise: Weight at Altitude h = R_E/2 vs. Depth d = R_E/2',
    sourceBadge: 'NCERT Exercise 7.7 / 7.8',
    pyqTag: 'NCERT Exercise • Exact Altitude vs Depth Gravity',
    content: `
[STATEMENT]
A body weighs **$63\\text{ N}$** on the surface of Earth ($W_0 = mg = 63\\text{ N}$). Calculate the **exact gravitational force (weight)** acting on it when taken:
1. To an **altitude $h = R_E / 2$** above Earth's surface.
2. To a **depth $d = R_E / 2$** below Earth's surface.
[\/STATEMENT]

[DERIVATION]
1. **Case 1 — Altitude $h = \\dfrac{R_E}{2}$ (Use Exact Inverse-Square Law — NOT Binomial!):**
   Here $h/R_E = 0.50$ is too large for $g(1 - 2h/R_E)$ (which wrongly predicts $0\\text{ N}$!). Use the exact law:
   $$g_h = \\frac{g}{\\left(1 + \\dfrac{h}{R_E}\\right)^2} = \\frac{g}{(1 + 0.5)^2} = \\frac{g}{(3/2)^2} = \\frac{4}{9}\\,g$$
   $$W_h = m\\,g_h = \\frac{4}{9}W_0 = \\frac{4}{9} \\times 63 = \\mathbf{28\\text{ N}}$$

2. **Case 2 — Depth $d = \\dfrac{R_E}{2}$ (Linear Shell-Theorem Formula):**
   $$g_d = g\\left(1 - \\frac{d}{R_E}\\right) = g(1 - 0.5) = \\frac{g}{2}$$
   $$W_d = m\\,g_d = \\frac{63}{2} = \\mathbf{31.5\\text{ N}}$$
[\/DERIVATION]

[RESULT]
* **Weight at Altitude $h = R_E/2$:** $\\mathbf{28\\text{ N}}$ | **Weight at Depth $d = R_E/2$:** $\\mathbf{31.5\\text{ N}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-exc-2',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'exercises',
    title: 'NCERT Exercise: Maximum Distance Reached by a Rocket Fired Vertically at 5 km/s',
    sourceBadge: 'NCERT Exercise 7.12',
    pyqTag: 'NCERT Exercise • Rocket Vertical Energy Conservation',
    content: `
[STATEMENT]
A rocket is fired vertically from the surface of Earth with an initial speed of **$v = 5.0\\text{ km s}^{-1}$** ($5.0 \\times 10^3\\text{ m s}^{-1}$). How far from the **centre of Earth** does the rocket go before momentarily stopping to fall back? (Take $R_E = 6.4 \\times 10^6\\text{ m}$, $g = 9.8\\text{ m s}^{-2}$; ignore air drag and Earth rotation.)
[\/STATEMENT]

[DERIVATION]
1. **Check that speed is below Escape Speed ($11.2\\text{ km s}^{-1}$):**
   Since $v = 5.0 < 11.2\\text{ km s}^{-1}$, total mechanical energy $E < 0$, so the rocket reaches a finite maximum radius $r_{\\max} = R_E + h$ where $v_f = 0$.
2. **Apply Exact Conservation of Mechanical Energy ($K_i + U_i = K_f + U_f$):**
   $$\\frac{1}{2}m\\,v^2 - \\frac{G M_E m}{R_E} = 0 - \\frac{G M_E m}{r_{\\max}}$$
   Divide by $m$ and substitute $G M_E = g R_E^2$:
   $$\\frac{1}{r_{\\max}} = \\frac{1}{R_E} - \\frac{v^2}{2gR_E^2} = \\frac{1}{R_E}\\left(1 - \\frac{v^2}{2gR_E}\\right)$$
3. **Compute numerical values carefully:**
   $$\\frac{v^2}{2gR_E} = \\frac{(5.0 \\times 10^3)^2}{2 \\times 9.8 \\times 6.4 \\times 10^6} = \\frac{2.5 \\times 10^7}{1.2544 \\times 10^8} \\approx 0.1993$$
   $$r_{\\max} = \\frac{6.4 \\times 10^6}{1 - 0.1993} = \\frac{6.4 \\times 10^6}{0.8007} \\approx \\mathbf{8.0 \\times 10^6\\text{ m}}$$
   *(Note: Altitude above surface is $h = r_{\\max} - R_E \\approx 1.6 \\times 10^6\\text{ m} = 1600\\text{ km}$ — note $\\frac{v^2}{2g}$ fails because $g$ drops by nearly $36\%$ over $1600\\text{ km}$!)*
[\/DERIVATION]

[RESULT]
* **Max Distance from Earth's Centre ($r_{\\max}$):** $\\mathbf{8.0 \\times 10^6\\text{ m}}$ (Height above surface $\\mathbf{\\approx 1600\\text{ km}}$)
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-exc-3',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'exercises',
    title: 'NCERT Exercise: Interstellar Speed After Launching at 3 Times Earth Escape Speed',
    sourceBadge: 'NCERT Exercise 7.13',
    pyqTag: 'NCERT Exercise • Escape Speed & Interstellar Residual Speed',
    content: `
[STATEMENT]
The **escape speed** of a projectile on Earth's surface is **$v_e = 11.2\\text{ km s}^{-1}$**. A space probe is projected out with **thrice this speed ($v = 3\\,v_e$)**. What is the speed of the probe far away from Earth ($v_\\infty$)? (Ignore the presence of the Sun and other planets.)
[\/STATEMENT]

[DERIVATION]
1. **Set up Conservation of Mechanical Energy from surface ($r = R_E$) to infinity ($r \\to \\infty, U_\\infty = 0$):**
   $$\\frac{1}{2}m\\,v^2 - \\frac{GM_E m}{R_E} = \\frac{1}{2}m\\,v_\\infty^2 + 0$$
2. **Use the defining escape relation $\\dfrac{GM_E}{R_E} = \\dfrac{1}{2}v_e^2$:**
   $$\\frac{1}{2}m\\,v^2 - \\frac{1}{2}m\\,v_e^2 = \\frac{1}{2}m\\,v_\\infty^2 \\implies v_\\infty = \\sqrt{v^2 - v_e^2}$$
3. **Substitute $v = 3\\,v_e$ and $v_e = 11.2\\text{ km s}^{-1}$:**
   $$v_\\infty = \\sqrt{(3v_e)^2 - v_e^2} = \\sqrt{8}\\,v_e = 2\\sqrt{2} \\times 11.2 = 2.8284 \\times 11.2 \\approx \\mathbf{31.7\\text{ km s}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{v_\\infty = 2\\sqrt{2}\\,v_e \\approx 31.7\\text{ km s}^{-1}}$$
*(Never linearly subtract $3v_e - v_e = 2v_e$; energies add, NOT speeds!)*
[\/RESULT]
    `,
  },
  {
    id: 'xi-7-exc-4',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'exercises',
    title: 'NCERT Exercise: Satellite Orbit Transfer (2 R_E → 4 R_E) — Changes in Total, Kinetic & Potential Energy',
    sourceBadge: 'NCERT Exercise 7.19',
    pyqTag: 'NCERT Exercise • Orbital Energy Transfer',
    content: `
[STATEMENT]
A spaceship / satellite of mass **$m = 400\\text{ kg}$** revolves around Earth in a circular orbit of radius **$r_1 = 2 R_E$**. How much **energy** must be supplied to transfer it into a higher circular orbit of radius **$r_2 = 4 R_E$**? Also compute the exact changes in its **Kinetic Energy ($\\Delta K$)** and **Potential Energy ($\\Delta U$)**. (Take $R_E = 6.37 \\times 10^6\\text{ m}, g = 9.8\\text{ m s}^{-2}$.)
[\/STATEMENT]

[DERIVATION]
1. **Total Mechanical Energy Formula ($E(r) = -\\dfrac{G M_E m}{2r}$):**
   * Initial Total Energy at $r_1 = 2R_E$: $E_1 = -\\dfrac{GM_E m}{2(2R_E)} = -\\dfrac{GM_E m}{4R_E}$
   * Final Total Energy at $r_2 = 4R_E$: $E_2 = -\\dfrac{GM_E m}{2(4R_E)} = -\\dfrac{GM_E m}{8R_E}$

2. **Energy Supplied Required ($\\Delta E = E_2 - E_1$):**
   Substitute $GM_E = g R_E^2$:
   $$\\Delta E = -\\frac{GM_E m}{8R_E} - \\left(-\\frac{GM_E m}{4R_E}\\right) = +\\frac{GM_E m}{8R_E} = +\\frac{g\\,m\\,R_E}{8}$$
   $$\\Delta E = \\frac{9.8 \\times 400 \\times 6.37 \\times 10^6}{8} = 490 \\times 6.37 \\times 10^6 = 3.121 \\times 10^9\\text{ J} \\approx \\mathbf{3.13 \\times 10^9\\text{ J}}$$

3. **Changes in Kinetic Energy ($\\Delta K$) & Potential Energy ($\\Delta U$):**
   Using $K = -E$ and $U = 2E$:
   * **Change in Kinetic Energy:** $\\Delta K = -\\Delta E = \\mathbf{-3.13 \\times 10^9\\text{ J}}$ (satellite slows down in the higher orbit!).
   * **Change in Potential Energy:** $\\Delta U = 2\\,\\Delta E = \\mathbf{+6.25 \\times 10^9\\text{ J}}$ (twice as much goes into lifting PE!).
[\/DERIVATION]

[RESULT]
* **Energy Supplied ($\\Delta E$):** $\\mathbf{3.13 \\times 10^9\\text{ J}}$ | **$\\Delta K$:** $\\mathbf{-3.13 \\times 10^9\\text{ J}}$ | **$\\Delta U$:** $\\mathbf{+6.25 \\times 10^9\\text{ J}}$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. COMPETENCY-BASED QUESTIONS (CBQ & JEE/NEET Foundation — 10 Cards)
     ========================================================================== */
  {
    id: 'xi-7-cbq-1',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Escape Speed Launch Independence & Atmospheric Drag Speed-Up',
    sourceBadge: 'CBSE Assertion–Reason (Rationalised)',
    pyqTag: 'CBQ • Escape Speed & Drag Paradox',
    content: `
For **Parts A and B**, pick the correct choice:
**(a)** Both A and R true, R explains A; **(b)** Both true, R does NOT explain A; **(c)** A true, R false; **(d)** A false, R true.

* **Part A:**
  * **Assertion (A):** Escape speed of a spacecraft from Earth is completely independent of both its mass and its angle of projection from the launch pad.
  * **Reason (R):** From energy conservation ($\\frac{1}{2}mv_e^2 - \\frac{GM_Em}{R_E} = 0$), mass $m$ cancels out and scalar kinetic energy depends solely on speed magnitude $v_e = \\sqrt{2gR_E}$.

* **Part B:**
  * **Assertion (A):** When a low-orbit satellite loses mechanical energy due to thin upper-atmosphere friction, its orbital speed increases.
  * **Reason (R):** Energy loss makes total energy $E = -\\dfrac{GM_E m}{2r}$ more negative, decreasing orbital radius $r$, so orbital speed $v_o = \\sqrt{\\dfrac{GM_E}{r}}$ increases.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Part A — Option (a):</strong> Both true, and energy conservation directly explains why mass $m$ and launch direction drop out (as long as trajectory doesn't intersect Earth).</li>
      <li><strong>Part B — Option (a):</strong> Classic Satellite Drag Paradox — losing total energy drops the satellite into a tighter radius $r$, converting twice as much lost potential energy into $+K$ and heat!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-2',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 2 (Case-Study): Deep-Space Comet Orbit Dynamics & Conservation Laws',
    sourceBadge: 'CBSE Case-Study (4 Marks)',
    pyqTag: "CBQ • Kepler's Laws Comet Analysis",
    content: `
A comet moves in an eccentric elliptical orbit around the Sun with **perihelion distance $r_p = 0.5\\text{ AU}$** and **aphelion distance $r_a = 4.5\\text{ AU}$**. Answer the following:
1. Calculate the **ratio of its orbital speeds ($v_p / v_a$)** at perihelion vs. aphelion.
2. Find the comet's **semi-major axis ($a$)** in AU and its **orbital eccentricity ($e$)**.
3. Which of these stay **strictly constant** throughout the elliptical orbit: *(i) Speed $v$, (ii) Linear momentum $\\vec{p}$, (iii) Angular momentum $\\vec{L}$ about Sun, (iv) Kinetic energy $K$, (v) Total mechanical energy $E$*?
4. Using Earth's orbit ($a_E = 1.0\\text{ AU}, T_E = 1.0\\text{ yr}$), estimate this comet's orbital period $T_c$ in years.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Angular Momentum Conservation ($v_p r_p = v_a r_a$):</strong> $\\dfrac{v_p}{v_a} = \\dfrac{r_a}{r_p} = \\dfrac{4.5}{0.5} = \\mathbf{9 : 1}$.</li>
      <li><strong>Geometry:</strong> $a = \\dfrac{r_p + r_a}{2} = \\dfrac{0.5 + 4.5}{2} = \\mathbf{2.5\\text{ AU}}$; $e = \\dfrac{r_a - r_p}{r_a + r_p} = \\dfrac{4.0}{5.0} = \\mathbf{0.80}$.</li>
      <li><strong>Conserved Quantities:</strong> Only **(iii) Angular momentum $\\vec{L}$** (central force $\\implies \\tau = 0$) and **(v) Total Energy $E$** (conservative field) stay constant! Speed $v$, direction of $\\vec{p}$, $K$, and $U$ all vary continuously.</li>
      <li><strong>Kepler's 3rd Law:</strong> $T_c = T_E\\left(\\dfrac{a_c}{a_E}\\right)^{3/2} = (2.5)^{3/2} = \\sqrt{15.625} \\approx \\mathbf{3.95\\text{ years}}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-3',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 3 (Graph Analysis): Reading g(r) Interior/Exterior & Satellite K, E, U Curves',
    sourceBadge: 'CBSE Graph-Based Conceptual',
    pyqTag: 'CBQ • Gravity Profile & Satellite Energy Curves',
    content: `
1. From Earth's radial gravity profile $g(r)$: at distance $r_1 = R_E/2$ inside Earth and $r_2 = 2 R_E$ outside Earth, find the ratio **$g(r_1) : g(r_2)$**.
2. On an energy vs. orbital radius graph for a satellite ($E_{\\text{total}} = -E_0 < 0$): find its **Kinetic Energy ($K$)**, **Potential Energy ($U$)**, and **Binding Energy ($E_b$)** directly in terms of $E_0$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Depth vs. Altitude Ratio:</strong> Inside Earth ($r_1 = R_E/2$, i.e. $d = R_E/2$): $g_1 = g_0 / 2$. Outside Earth ($r_2 = 2R_E$, i.e. $h = R_E$): $g_2 = g_0 / 2^2 = g_0 / 4$. Ratio $g_1 : g_2 = (1/2) : (1/4) = \\mathbf{2 : 1}$.</li>
      <li><strong>Orbital Energy Ratios ($E = -K = U/2$):</strong> Given $E = -E_0$: **$K = +E_0$**, **$U = -2E_0$**, and **Binding Energy $E_b = -E = +E_0$**.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-4',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 4: Depth d vs. Small Altitude h Producing Identical Gravity Reduction',
    sourceBadge: 'NEET / JEE Standard Comparison',
    pyqTag: 'CBQ • Depth d = 2h Identity',
    content: `
At what **depth $d$** below Earth's surface does acceleration due to gravity take the exact same reduced value as at a small **altitude $h = 32\\text{ km}$** above Earth's surface ($h \\ll R_E$)? Also determine the ratio **$d : h$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>For $h = 32\\text{ km} \\ll R_E = 6400\\text{ km}$, the binomial approximation applies accurately:</p>
    $$g_h = g\\left(1 - \\frac{2h}{R_E}\\right) = g_d = g\\left(1 - \\frac{d}{R_E}\\right)$$
    $$\\implies \\frac{d}{R_E} = \\frac{2h}{R_E} \\implies \\mathbf{d = 2h = 64\\text{ km}} \\qquad (\\text{Ratio } d : h = \\mathbf{2 : 1})$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-5',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 5: Work Required to Lift Mass m to Altitude h = R_E (vs. Constant-g Trap)',
    sourceBadge: 'JEE / NEET Signature Work-Energy Trap',
    pyqTag: 'CBQ • Work Done ΔU = mgR/2',
    content: `
Compute the minimum **mechanical work ($W$)** required to lift a satellite payload of mass **$m$** from Earth's surface slowly to an altitude **$h = R_E$** (where $R_E$ is Earth's radius):
* **(a)** $mgR_E$ &nbsp; **(b)** $\\dfrac{1}{2}mgR_E$ &nbsp; **(c)** $2mgR_E$ &nbsp; **(d)** $\\dfrac{1}{4}mgR_E$

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Do NOT use constant-gravity $mgh = mgR_E$ because $g$ drops to $g/4$ at height $h = R_E$! Use exact potential energy difference:</p>
    $$W = \\Delta U = \\frac{mgh}{1 + h/R_E} = \\frac{m g R_E}{1 + 1} = \\mathbf{\\frac{1}{2} m g R_E}$$
    <p><strong>Correct Option: (b) $\\dfrac{1}{2}mgR_E$.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-6',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 6: Percentage Boost in Orbital Speed Needed for a Near-Earth Satellite to Escape',
    sourceBadge: 'NEET / JEE Classic Percentage',
    pyqTag: 'CBQ • v_e = √2 v_o Escape Boost',
    content: `
A research satellite orbits Earth very close to the surface ($h \\ll R_E$) with orbital speed $v_o$. By what minimum **percentage** must its speed be boosted instantaneously so that it completely **escapes Earth's gravity**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>At near-Earth orbit ($r \\approx R_E$), $v_o = \\sqrt{gR_E}$ while escape speed is $v_e = \\sqrt{2gR_E} = \\sqrt{2}\\,v_o$:</p>
    $$\\%\\,\\Delta v = \\frac{v_e - v_o}{v_o} \\times 100\\% = (\\sqrt{2} - 1) \\times 100\\% = (1.414 - 1) \\times 100\\% = \\mathbf{41.4\\%}$$
    <p>*(Bonus check: Kinetic Energy must increase by $\\mathbf{100\\%}$ — i.e., exact doubling of $K$!)*</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-7',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 7: Exoplanet Having Twice Earth Mass & Half Earth Radius — Surface g & Escape Speed',
    sourceBadge: 'NEET / JEE Scaling Ratio',
    pyqTag: 'CBQ • Planet g and v_e Ratios',
    content: `
An exoplanet $P$ has **twice the mass of Earth ($M_P = 2 M_E$)** and **half the radius of Earth ($R_P = R_E / 2$)**. Determine:
1. Surface gravity **$g_P$** in terms of $g_E$.
2. Escape speed **$v_{e,P}$** from planet $P$ in terms of Earth's escape speed $v_e = 11.2\\text{ km s}^{-1}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Surface Gravity ($g \\propto M / R^2$):</strong>
        $$\\frac{g_P}{g_E} = \\left(\\frac{M_P}{M_E}\\right)\\left(\\frac{R_E}{R_P}\\right)^2 = 2 \\times (2)^2 = 8 \\implies \\mathbf{g_P = 8\\,g_E}$$
      </li>
      <li><strong>Escape Speed ($v_e \\propto \\sqrt{M / R}$):</strong>
        $$\\frac{v_{e,P}}{v_e} = \\sqrt{\\left(\\frac{M_P}{M_E}\\right)\\left(\\frac{R_E}{R_P}\\right)} = \\sqrt{2 \\times 2} = 2 \\implies \\mathbf{v_{e,P} = 2\\,v_e = 22.4\\text{ km s}^{-1}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-8',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 8: Null Gravitational Field Point Between Earth and the Moon',
    sourceBadge: 'JEE / NEET Equilibrium Point',
    pyqTag: 'CBQ • Null Gravity Point',
    content: `
Earth has mass $M$ and the Moon has mass $M / 81$. Taking their centre-to-centre separation as **$D$**, find the distance **$x$ from Earth's centre** along the line joining them where the **net gravitational force** on a spacecraft vanishes completely. Also check if gravitational potential $V$ is zero there!

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>Equate opposing pulls from Earth (distance $x$) and Moon (distance $D - x$):
        $$\\frac{G M}{x^2} = \\frac{G(M/81)}{(D - x)^2} \\implies \\frac{x}{D - x} = 9 \\implies x = 9D - 9x \\implies 10x = 9D \\implies \\mathbf{x = 0.9\\,D}$$
        (i.e., $90\\%$ of the way from Earth toward the Moon!).</li>
      <li><strong>Trap Check on Potential $V$:</strong> Since both masses produce **negative** scalar potentials, $V(x) = -\\frac{GM}{0.9D} - \\frac{GM/81}{0.1D} < 0$ is **NOT zero** — gravitational potential is zero nowhere at finite distance!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-9',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 9: Orbital Time Period Scaling When Orbital Radius Increases 4 Times',
    sourceBadge: 'NEET / JEE Kepler Ratio',
    pyqTag: 'CBQ • Orbital Period Scaling',
    content: `
A planetary satellite revolves in a circular orbit of radius $r_1$ with orbital period **$T_1$**. If it is transferred to a larger circular orbit of radius **$r_2 = 4\\,r_1$**, compute its new **time period $T_2$** and the ratio of its **orbital speeds $v_2 / v_1$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Time Period ($T \\propto r^{3/2}$):</strong> $\\dfrac{T_2}{T_1} = \\left(\\dfrac{4r_1}{r_1}\\right)^{3/2} = 4^{3/2} = 2^3 = \\mathbf{8} \\implies \\mathbf{T_2 = 8\\,T_1}$.</li>
      <li><strong>Orbital Speed ($v_o = \\sqrt{GM/r} \\propto r^{-1/2}$):</strong> $\\dfrac{v_2}{v_1} = \\sqrt{\\dfrac{r_1}{4r_1}} = \\mathbf{\\dfrac{1}{2}}$ (new orbit runs at half the speed over $4\\times$ circumference $\\implies 8\\times$ period!).</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-7-cbq-10',
    classLevel: 'XI',
    chapterNum: 7,
    category: 'competitive',
    title: 'CBQ 10: Thought Experiment — Uniform Shrinkage of Earth (R → R/2 at Constant Mass)',
    sourceBadge: 'JEE / NEET Dimensional Thought Experiment',
    pyqTag: 'CBQ • Constant-Mass Radius Scaling',
    content: `
Suppose Earth suddenly shrunk uniformly to **half its present radius ($R' = R_E / 2$)** while its total **mass $M_E$ stayed strictly unchanged**. Determine:
1. The new surface acceleration due to gravity **$g'$** (in $\\text{m s}^{-2}$ taking $g = 9.8\\text{ m s}^{-2}$).
2. The new surface **escape speed ($v_e'$)** (taking $v_e = 11.2\\text{ km s}^{-1}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>With **constant mass $M_E$**, $g = \\dfrac{GM_E}{R^2} \\propto \\dfrac{1}{R^2}$:
        $$g' = g\\left(\\frac{R_E}{R_E/2}\\right)^2 = 4g = 4 \\times 9.8 = \\mathbf{39.2\\text{ m s}^{-2}}$$
        *(Trap: Notice $\\frac{4}{3}\\pi G R\\rho$ ALSO gives $4g$ because density increases $8\\times$ while $R$ halves: $\\frac{1}{2} \\times 8 = 4$!)*</li>
      <li>With **constant mass $M_E$**, $v_e = \\sqrt{\\dfrac{2GM_E}{R}} \\propto \\dfrac{1}{\\sqrt{R}}$:
        $$v_e' = \\sqrt{2}\\,v_e = 1.414 \\times 11.2 \\approx \\mathbf{15.8\\text{ km s}^{-1}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
