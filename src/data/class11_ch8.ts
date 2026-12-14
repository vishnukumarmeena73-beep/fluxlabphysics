import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH8_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch8-mechanical-solids';

export const CLASS11_CH8_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH8_THREE_MODES: {
    caption:
      'Figure 8.1: The three fundamental elastic deformation modes — (a) Longitudinal tensile stretching (ΔL/L), (b) Tangential shearing tilt (θ ≈ Δx/L), and (c) Isotropic hydraulic volume compression (−ΔV/V).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Longitudinal tensile stretching, tangential shearing strain, and hydraulic volume compression">
        <defs>
          <marker id="xi11-c8-m-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c8-m-rose" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c8-m-indigo" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Three Modes of Stress &amp; Strain in Elastic Matter</text>

        <!-- PANEL 1: Longitudinal Tensile -->
        <rect x="18" y="42" width="204" height="220" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="30" y="54" width="180" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="120" y="69" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">1. LONGITUDINAL (TENSILE)</text>

        <!-- Rigid top ceiling -->
        <line x1="70" y1="90" x2="170" y2="90" stroke="#334155" stroke-width="3" />
        <!-- Original cylinder + extended bottom dashed -->
        <rect x="104" y="90" width="32" height="72" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />
        <rect x="106" y="162" width="28" height="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- Delta L brace & load F -->
        <line x1="146" y1="162" x2="146" y2="192" stroke="#e11d48" stroke-width="1.6" />
        <text x="154" y="180" fill="#be123c" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">ΔL</text>
        <text x="92" y="130" text-anchor="end" fill="#475569" font-size="10" font-weight="800">L</text>
        <line x1="120" y1="192" x2="120" y2="226" stroke="#e11d48" stroke-width="2.5" marker-end="url(#xi11-c8-m-rose)" />
        <text x="132" y="220" fill="#be123c" font-size="10.2" font-weight="800">F⊥</text>
        <text x="120" y="250" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">ε = ΔL/L • Mod Y</text>

        <!-- PANEL 2: Tangential Shear -->
        <rect x="238" y="42" width="204" height="220" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="250" y="54" width="180" height="22" rx="7" fill="#fff1f2" stroke="#fda4af" />
        <text x="340" y="69" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">2. SHEARING (TANGENTIAL)</text>

        <!-- Fixed floor -->
        <line x1="274" y1="202" x2="404" y2="202" stroke="#334155" stroke-width="3" />
        <!-- Original dotted rectangle (292..368, y 124..202) -->
        <rect x="292" y="124" width="76" height="78" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- Sheared parallelogram shifted +24 at top -->
        <polygon points="292,202 368,202 392,124 316,124" fill="#ffe4e6" fill-opacity="0.72" stroke="#e11d48" stroke-width="2" />
        <line x1="316" y1="112" x2="386" y2="112" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c8-m-rose)" />
        <text x="352" y="105" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800">F∥ (Tangential)</text>
        <text x="303" y="117" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">Δx</text>
        <text x="302" y="178" fill="#be123c" font-size="10" font-weight="800" font-style="italic">θ</text>
        <text x="282" y="166" text-anchor="end" fill="#475569" font-size="10" font-weight="800">L</text>
        <text x="340" y="250" text-anchor="middle" fill="#9f1239" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">θ = Δx/L • Mod G</text>

        <!-- PANEL 3: Hydraulic Volume Compression -->
        <rect x="458" y="42" width="204" height="220" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="470" y="54" width="180" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="560" y="69" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">3. HYDRAULIC (BULK)</text>

        <!-- Outer original dotted circle + compressed inner sphere -->
        <circle cx="560" cy="154" r="42" fill="#eef2ff" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle cx="560" cy="154" r="30" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2.2" />
        <!-- 4 inward hydrostatic pressure arrows -->
        <line x1="560" y1="90" x2="560" y2="112" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <line x1="560" y1="218" x2="560" y2="196" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <line x1="496" y1="154" x2="518" y2="154" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <line x1="624" y1="154" x2="602" y2="154" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <text x="560" y="158" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">V − ΔV</text>
        <text x="506" y="142" fill="#4338ca" font-size="9.5" font-weight="800">p</text>
        <text x="560" y="250" text-anchor="middle" fill="#3730a3" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">ε_V = −ΔV/V • Mod B</text>
      </svg>
    `,
  },

  XI11_CH8_STRESS_STRAIN_CURVE: {
    caption:
      'Figure 8.2: Typical Stress–Strain curve for a ductile metal showing Proportional Limit (A), Yield Point (B, σ_y), Plastic Permanent Set (O′), Ultimate Tensile Strength (D, σ_u), Fracture Point (E), and shaded Elastic Energy Density (½σε).',
    svg: `
      <svg viewBox="0 0 680 296" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Typical tensile stress versus strain curve for a metal showing proportional limit A, yield point B, permanent set O prime, ultimate tensile strength D, and fracture point E">
        <defs>
          <marker id="xi11-c8-ss-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
        </defs>

        <rect width="680" height="296" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Stress–Strain Curve for a Metal (Elastic Limit, Yield, Permanent Set &amp; Fracture)</text>

        <!-- Axes Origin at O(84, 244) -->
        <line x1="76" y1="244" x2="634" y2="244" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c8-ss-ax)" />
        <line x1="84" y1="254" x2="84" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c8-ss-ax)" />
        <text x="642" y="248" fill="#0f172a" font-size="11" font-weight="700">Strain (ε)</text>
        <text x="84" y="36" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Stress (σ)</text>
        <text x="76" y="258" text-anchor="end" fill="#475569" font-size="10" font-weight="800">O</text>

        <!-- Shaded Elastic Energy Density Triangle under OA: O(84,244) -> A(144,126) -> (144,244) -->
        <polygon points="84,244 144,126 144,244" fill="#cffafe" fill-opacity="0.78" stroke="#06b6d4" stroke-width="1.2" />
        <text x="122" y="220" text-anchor="middle" fill="#155e75" font-size="8.8" font-weight="800">u=½σε</text>

        <!-- Curve Segments:
             O(84,244) -> A(144,126) linear
             A(144,126) -> B(176,104) curve (yield)
             B(176,104) -> C(250,114) plastic yield kink -> D(432,74) peak UTS -> E(538,118) fracture -->
        <line x1="84" y1="244" x2="144" y2="126" stroke="#0891b2" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 144 126 Q 160 110 176 104 C 214 98, 224 118, 256 112 C 320 96, 376 74, 432 74 C 474 74, 514 96, 538 118" fill="none" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round" />

        <!-- Dashed Unloading line from C(256, 112) parallel to OA (slope dy/dx = -118/60 = -1.967) -> O' at x = 256 - 132/1.967 = 189 -->
        <line x1="256" y1="112" x2="189" y2="244" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4" />
        <circle cx="189" cy="244" r="4" fill="#d97706" />
        <text x="189" y="260" text-anchor="middle" fill="#b45309" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">O′ (&lt;1% Perm. Set)</text>

        <!-- Yield Strength sigma_y horizontal dashed -->
        <line x1="84" y1="104" x2="176" y2="104" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.2" />
        <text x="76" y="108" text-anchor="end" fill="#0369a1" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">σ_y</text>

        <!-- UTS sigma_u horizontal dashed -->
        <line x1="84" y1="74" x2="432" y2="74" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.2" />
        <text x="76" y="78" text-anchor="end" fill="#9f1239" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">σ_u</text>

        <!-- Point Markers A, B, C, D, E -->
        <circle cx="144" cy="126" r="4.5" fill="#0891b2" stroke="#ffffff" stroke-width="1.4" />
        <text x="132" y="122" text-anchor="end" fill="#0e7490" font-size="10" font-weight="800">A</text>

        <circle cx="176" cy="104" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
        <text x="176" y="92" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">B (Yield)</text>

        <circle cx="256" cy="112" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.3" />
        <text x="256" y="128" text-anchor="middle" fill="#b45309" font-size="10" font-weight="800">C</text>

        <circle cx="432" cy="74" r="5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4" />
        <text x="432" y="61" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">D (UTS)</text>

        <circle cx="538" cy="118" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4" />
        <text x="546" y="114" fill="#5b21b6" font-size="10" font-weight="800">E (Fracture)</text>

        <!-- Plastic Region & Necking Brackets -->
        <rect x="292" y="164" width="292" height="62" rx="8" fill="#ffffff" stroke="#c7d2fe" />
        <text x="438" y="183" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800">B → D: Plastic Strain-Hardening   •   D → E: Necking</text>
        <text x="438" y="201" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="700">Ductile: D &amp; E wide apart (Copper, Mild Steel)</text>
        <text x="438" y="216" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="700">Brittle: Snaps near D (Cast Iron, Glass)</text>
      </svg>
    `,
  },

  XI11_CH8_IBEAM_CRANE: {
    caption:
      'Figure 8.3: Elastic structural applications — (a) Centre-loaded beam bending depression δ = Wl³/(4bd³Y) showing why depth d dominates stiffness (1/d³), and (b) Material-saving I-beam cross-section resisting compression on top and tension below.',
    svg: `
      <svg viewBox="0 0 680 270" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Centre loaded girder bending sag alongside I-shaped beam cross section showing compression top flange and tension bottom flange">
        <defs>
          <marker id="xi11-c8-ib-w" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Bridge Girder Bending (δ = Wl³ / 4bd³Y) &amp; I-Section Optimization</text>

        <!-- LEFT: Loaded Bending Beam -->
        <rect x="20" y="42" width="356" height="212" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="34" y="54" width="224" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="146" y="69" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">GIRDER SAG AT MIDSPAN: δ ∝ 1 / (b d³ Y)</text>

        <!-- Left & right stone supports -->
        <polygon points="62,158 46,192 78,192" fill="#64748b" />
        <polygon points="334,158 318,192 350,192" fill="#64748b" />
        <!-- Undeflected dashed bar -->
        <line x1="62" y1="146" x2="334" y2="146" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3" />
        <!-- Curved deflected beam -->
        <path d="M 62 146 Q 198 186 334 146 L 334 158 Q 198 198 62 158 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
        <!-- Central load W -->
        <line x1="198" y1="100" x2="198" y2="152" stroke="#e11d48" stroke-width="2.8" marker-end="url(#xi11-c8-ib-w)" />
        <text x="208" y="114" fill="#be123c" font-size="11" font-weight="800">Load W</text>
        <text x="198" y="192" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">Sag δ</text>
        <text x="198" y="236" text-anchor="middle" fill="#312e81" font-size="9.8" font-weight="700" font-family="JetBrains Mono, monospace">Doubling depth d reduces sag 8×!</text>

        <!-- RIGHT: I-Beam Cross-Section -->
        <rect x="392" y="42" width="268" height="212" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="406" y="54" width="212" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="512" y="69" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">I-SHAPED GIRDER CROSS-SECTION</text>

        <!-- Crisp I-beam polygon -->
        <path d="M 472 94 L 580 94 L 580 112 L 536 112 L 536 178 L 580 178 L 580 196 L 472 196 L 472 178 L 516 178 L 516 112 L 472 112 Z" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.2" />
        <!-- Depth d & breadth b callouts -->
        <text x="592" y="106" fill="#be123c" font-size="9.2" font-weight="800">Compression</text>
        <text x="592" y="149" fill="#64748b" font-size="9" font-weight="700">Neutral Axis</text>
        <text x="592" y="191" fill="#047857" font-size="9.2" font-weight="800">Tension</text>
        <text x="456" y="149" text-anchor="end" fill="#312e81" font-size="10" font-weight="800">d</text>
        <text x="526" y="216" text-anchor="middle" fill="#3730a3" font-size="9.5" font-weight="700">Broad flanges carry peak stress</text>
        <text x="526" y="232" text-anchor="middle" fill="#475569" font-size="9" font-weight="600">Hollowed web cuts steel weight &amp; buckling</text>
      </svg>
    `,
  },
};

export const CLASS11_CH8_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (4 High-Yield Short-Notes Cards)
     ========================================================================== */
  {
    id: 'xi-8-not-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    title: '8.1 Elasticity, Plasticity, Stress & Strain',
    sourceBadge: 'NCERT Ch 8 §8.1–8.3',
    pyqTag: 'NCERT Ch 8 • Stress, Strain & Deformation Modes',
    content: `[STATEMENT]
- **Elasticity:** Tendency of a body to regain its original size and shape after removal of a deforming force (e.g., quartz, steel).
- **Plasticity:** Inability to regain original configuration, leaving permanent deformation on unloading (e.g., putty, mud).
- **Core Definitions:**
$$\\sigma = \\frac{F_{\\text{restoring}}}{A} \\;\\;(\\text{N m}^{-2}\\text{ or Pa},\\;[ML^{-1}T^{-2}]) \\qquad \\varepsilon = \\frac{\\Delta \\text{dimension}}{\\text{original dimension}} \\;\\;(\\text{Unitless, } [M^0L^0T^0])$$
[/STATEMENT]

[DIAGRAM:XI11_CH8_THREE_MODES]

[DERIVATION]
| Type | Formula | Applies To |
| :--- | :--- | :--- |
| **Longitudinal (Tensile / Compressive)** | $\\sigma = \\dfrac{F}{A}, \\quad \\varepsilon = \\dfrac{\\Delta L}{L}$ | Solids (rods, wires) |
| **Hydraulic / Volumetric** | $\\sigma = \\Delta P, \\quad \\varepsilon = -\\dfrac{\\Delta V}{V}$ | Solids, liquids &amp; gases |
| **Shearing / Tangential** | $\\sigma_s = \\dfrac{F_t}{A}, \\quad \\varepsilon_s = \\dfrac{\\Delta x}{L} = \\tan\\theta \\approx \\theta$ | **Solids only** |

* **Key Distinction:** Pressure inside a fluid is strictly **scalar and isotropic**, whereas internal **stress** in a solid depends on plane orientation (tension, compression, or shear).
[/DERIVATION]

[RESULT]
$$\\sigma = \\frac{F}{A} \\; ([M^1L^{-1}T^{-2}]) \\qquad \\varepsilon = \\frac{\\Delta L}{L}, \\quad \\varepsilon_V = -\\frac{\\Delta V}{V}, \\quad \\theta = \\frac{\\Delta x}{L} \\; (\\text{Dimensionless})$$
[/RESULT]`,
  },
  {
    id: 'xi-8-not-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    title: "8.2 Hooke's Law & Stress–Strain Curve",
    sourceBadge: 'NCERT Ch 8 §8.4–8.5',
    pyqTag: "NCERT Ch 8 • Hooke's Law & Stress–Strain Curve",
    content: `[STATEMENT]
- **Hooke's Law:** Within the proportional limit, internal restoring stress varies linearly with strain — $E$ depends **ONLY on material &amp; temperature**, NOT on wire length or cross-section:
$$\\text{Stress} \\propto \\text{Strain} \\implies \\frac{\\text{Stress}}{\\text{Strain}} = E \\qquad (\\text{Modulus of Elasticity; SI unit: Pa})$$
[/STATEMENT]

[DIAGRAM:XI11_CH8_STRESS_STRAIN_CURVE]

[DERIVATION]
* **$O \\to A$:** **Proportional limit** — Hooke's law is strictly linear ($\\text{slope} = Y$).
* **$B$:** **Elastic limit / Yield point** — maximum stress without permanent deformation (**Yield Strength $S_y$**).
* **$B \\to D$:** **Plastic deformation** — permanent set ($OO'$) remains even after unloading.
* **$D$:** **Ultimate Tensile Strength ($S_u$)** — maximum tensile stress sustained before necking.
* **$E$:** **Fracture point** — localized necking leads to sudden snapping.

| Material Class | Stress–Strain Signature | Examples |
| :--- | :--- | :--- |
| **Ductile** | Large plastic zone ($D\\text{–}E$ far apart) $\\to$ drawn into wires | Copper, Mild Steel |
| **Brittle** | Tiny plastic zone ($D$ &amp; $E$ very close) $\\to$ snaps suddenly | Glass, Cast Iron |
| **Elastomers** | Huge elastic strain with non-linear curve, zero plastic region | Rubber, Aorta |
[/DERIVATION]

[RESULT]
$$\\sigma = E\\,\\varepsilon \\; (\\text{Proportional region } O \\to A) \\qquad Y_{\\text{steel}} \\approx 2 \\times 10^{11}\\text{ Pa} \\gg Y_{\\text{rubber}}$$
[/RESULT]

[TIP]
**Exam Trap:** **Steel is MORE elastic than rubber** because elasticity measures resistance to deformation — steel requires a vastly larger stress for the same strain ($Y_{\\text{steel}} \\gg Y_{\\text{rubber}}$).
[/TIP]`,
  },
  {
    id: 'xi-8-not-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    title: "8.3 Moduli of Elasticity & Poisson's Ratio (Interactive Studio)",
    sourceBadge: 'NCERT Ch 8 §8.6 (Interactive Studio)',
    pyqTag: "NCERT Ch 8 • Young's, Bulk, Shear Moduli & Poisson's Ratio",
    content: `[STATEMENT]
- **Elastic Moduli ($Y, B, G$):** Measure material resistance to longitudinal stretch, uniform compression, and tangential shear (SI unit $\\text{Pa} = \\text{N m}^{-2}$, $[ML^{-1}T^{-2}]$).
- **Poisson's Ratio ($\\sigma$):** Ratio of lateral contraction strain to longitudinal extension strain:
$$\\sigma = -\\frac{\\Delta d / d}{\\Delta L / L} \\qquad (\\text{Dimensionless; theoretical } -1 < \\sigma < 0.5,\\; \\text{practical metals } 0.2\\text{–}0.4)$$
[/STATEMENT]

[DERIVATION]
| Elastic Modulus | Defining Formula | Key Properties |
| :--- | :--- | :--- |
| **Young's Modulus ($Y$)** | $Y = \\dfrac{F L}{A\\,\\Delta L}$ | **Solids only**; slope of linear $\\sigma\\text{–}\\varepsilon$ curve ($k_{\\text{wire}} = \\frac{YA}{L}$) |
| **Bulk Modulus ($B$)** | $B = -\\dfrac{\\Delta P}{\\Delta V / V}$ | Solids, liquids &amp; gases; **Compressibility** $k = \\dfrac{1}{B}$ ($B_{\\text{sol}} > B_{\\text{liq}} \\gg B_{\\text{gas}}$) |
| **Shear Modulus / Rigidity ($G$)** | $G = \\dfrac{F_t}{A\\,\\theta}$ | **Solids only**; resists shape change ($G \\approx Y/3$, qualitative idea) |

* **Why Ideal Fluids Have Zero $Y$ and $G$:** Fluids cannot support static tension or shear stress without flowing continuously ($Y = G = 0$, only $B > 0$).
* **Thermal Stress (Clamped Rod):** Suppressing free thermal expansion ($\\varepsilon = \\alpha\\Delta T$) creates $\\sigma_{\\text{th}} = Y\\alpha\\Delta T$ and thrust $F_{\\text{th}} = YA\\alpha\\Delta T$ (independent of rod length $L$).
[/DERIVATION]

[RESULT]
$$Y = \\frac{F L}{A\\,\\Delta L} \\qquad B = -\\frac{\\Delta P}{\\Delta V / V}, \\; k = \\frac{1}{B} \\qquad G = \\frac{F_t}{A\\,\\theta} \\qquad \\sigma = -\\frac{\\Delta d / d}{\\Delta L / L}$$
[/RESULT]

[TIP]
**Board Tip:** Changing a wire's length $L$ or radius $r$ changes its elongation $\\Delta L$, yet its **Young's modulus $Y$ remains strictly invariant** (constant-$V$ stretch limit corresponds to $\\sigma = 0.5$).
[/TIP]`,
  },
  {
    id: 'xi-8-not-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    title: '8.4 Elastic Potential Energy, Energy Density & Self-Weight Stretch',
    sourceBadge: 'NCERT Ch 8 §8.7',
    pyqTag: 'NCERT Ch 8 • Elastic Energy Density & Self-Weight Elongation',
    content: `[STATEMENT]
- **Stored Elastic Potential Energy ($U$):** Work done stretching a wire within Hooke's limit equals the triangular **Area under the $F\\text{–}\\Delta L$ graph**:
$$U = \\frac{1}{2}F\\,\\Delta L = \\frac{1}{2}\\frac{YA}{L}(\\Delta L)^2 = \\frac{F^2 L}{2YA}$$
- **Elastic Energy Density ($u = U/AL$):** Potential energy stored per unit volume equals the **Area under the $\\sigma\\text{–}\\varepsilon$ graph** ($\\text{J m}^{-3}$):
$$u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$$
[/STATEMENT]

[DERIVATION]
<details class="flux-derivation-box" id="deriv-ch8-elastic-pe">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Elastic Potential Energy &amp; Energy Density ($U = \\frac{1}{2}F\\Delta L,\\; u = \\frac{1}{2}\\sigma\\varepsilon$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 245" width="100%" role="img" aria-label="Wire extension element dl and linear Hooke force-extension triangle diagram">
<defs>
<marker id="deriv-ch8-epe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-ch8-epe-farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="224" height="233" rx="10" class="ds-panel"/>
<rect x="238" y="6" width="296" height="233" rx="10" class="ds-panel"/>
<text x="118" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Stretched Wire (L, A, Y)</text>
<line x1="56" y1="38" x2="154" y2="38" class="ds-ink-s" stroke-width="2.5"/>
<line x1="64" y1="32" x2="72" y2="38" class="ds-muted" stroke-width="1.2"/>
<line x1="80" y1="32" x2="88" y2="38" class="ds-muted" stroke-width="1.2"/>
<line x1="96" y1="32" x2="104" y2="38" class="ds-muted" stroke-width="1.2"/>
<line x1="112" y1="32" x2="120" y2="38" class="ds-muted" stroke-width="1.2"/>
<line x1="128" y1="32" x2="136" y2="38" class="ds-muted" stroke-width="1.2"/>
<line x1="144" y1="32" x2="152" y2="38" class="ds-muted" stroke-width="1.2"/>
<rect x="93" y="38" width="24" height="102" class="ds-sky-f" stroke-width="1.5"/>
<rect x="93" y="38" width="24" height="102" fill="none" class="ds-sky-s" stroke-width="1.5"/>
<rect x="93" y="140" width="24" height="48" fill="none" class="ds-sky-s" stroke-width="1.5" stroke-dasharray="3 2"/>
<rect x="93" y="158" width="24" height="9" class="ds-amber-f" fill-opacity="0.7"/>
<rect x="93" y="158" width="24" height="9" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<line x1="58" y1="140" x2="140" y2="140" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="58" y1="188" x2="140" y2="188" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="40" x2="66" y2="138" class="ds-axis" stroke-width="1.3" marker-start="url(#deriv-ch8-epe-arr)" marker-end="url(#deriv-ch8-epe-arr)"/>
<line x1="66" y1="142" x2="66" y2="186" class="ds-axis" stroke-width="1.3" marker-start="url(#deriv-ch8-epe-arr)" marker-end="url(#deriv-ch8-epe-arr)"/>
<text x="50" y="93" text-anchor="middle" font-size="12" font-weight="700" class="ds-ink">L</text>
<text x="46" y="168" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">ΔL</text>
<line x1="118" y1="88" x2="142" y2="88" class="ds-muted" stroke-width="1"/>
<text x="147" y="92" text-anchor="start" font-size="11" font-weight="600" class="ds-ink">Area A</text>
<line x1="119" y1="162" x2="142" y2="162" class="ds-amber-s" stroke-width="1.2"/>
<text x="147" y="166" text-anchor="start" font-size="11.5" font-weight="700" class="ds-ink">dl</text>
<line x1="105" y1="188" x2="105" y2="225" class="ds-rose-s" stroke-width="2.2" marker-end="url(#deriv-ch8-epe-farr)"/>
<text x="120" y="218" text-anchor="start" font-size="12" font-weight="700" class="ds-ink">F</text>
<text x="386" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Hooke Force-Extension Graph</text>
<polygon points="285,205 475,72 475,205" class="ds-sky-f" fill-opacity="0.22"/>
<polygon points="395,205 395,128 407,119.6 407,205" class="ds-amber-f" fill-opacity="0.72"/>
<polygon points="395,205 395,128 407,119.6 407,205" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<line x1="285" y1="205" x2="508" y2="205" class="ds-axis" stroke-width="1.6" marker-end="url(#deriv-ch8-epe-arr)"/>
<line x1="285" y1="205" x2="285" y2="44" class="ds-axis" stroke-width="1.6" marker-end="url(#deriv-ch8-epe-arr)"/>
<line x1="285" y1="72" x2="475" y2="72" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="475" y1="72" x2="475" y2="205" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="285" y1="205" x2="475" y2="72" class="ds-indigo-s" stroke-width="2.4"/>
<circle cx="475" cy="72" r="3.5" class="ds-indigo-f"/>
<text x="514" y="209" text-anchor="start" font-size="11.5" font-weight="700" class="ds-ink">l</text>
<text x="272" y="220" text-anchor="middle" font-size="11" class="ds-ink">O</text>
<text x="270" y="76" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">F</text>
<text x="266" y="54" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">F(l)</text>
<text x="401" y="221" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">l</text>
<text x="475" y="221" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">ΔL</text>
<text x="380" y="56" text-anchor="middle" font-size="11" font-weight="600" class="ds-ink">F(l) = (YA/L) l</text>
<line x1="352" y1="92" x2="399" y2="124" class="ds-amber-s" stroke-width="1.3" marker-end="url(#deriv-ch8-epe-arr)"/>
<text x="342" y="88" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink ds-label">dW = F(l) dl</text>
<text x="441" y="166" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink ds-label">U = Area</text>
<text x="441" y="184" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink ds-label">= ½ F ΔL</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Integral &amp; Density Derivation</h4>
<ol class="flux-deriv-steps">
<li>Within the proportional limit, the restoring tensile force at any intermediate extension $l$ scales linearly with strain $\\varepsilon(l) = l/L$:
$$F(l) = Y A \\varepsilon(l) = \\left(\\frac{Y A}{L}\\right) l$$</li>
<li>Calculate elemental work done $dW$ in producing an infinitesimal additional elongation $dl$ <em>(treating $F(l)$ as constant over strip width $dl$)</em>:
$$dW = F(l)\\,dl = \\frac{Y A}{L}\\,l\\,dl$$</li>
<li>Integrate from $l = 0$ to final extension $l = \\Delta L$ <em>(summing vertical area strips under the line $F(l) = \\frac{YA}{L}l$)</em>:
$$W = \\int_{0}^{\\Delta L} \\frac{Y A}{L}\\,l\\,dl = \\frac{Y A}{L} \\left[\\frac{l^2}{2}\\right]_{0}^{\\Delta L} = \\frac{1}{2}\\left(\\frac{Y A\\,\\Delta L}{L}\\right)\\Delta L$$</li>
<li>Substitute final applied tension $F = \\frac{Y A\\,\\Delta L}{L}$ and store $W$ as elastic potential energy $U$:
$$U = W = \\frac{1}{2}\\,F\\,\\Delta L = \\text{Area of right triangle } (\\text{base } \\Delta L,\\; \\text{height } F)$$</li>
<li>Divide both sides by wire volume $V = A L$ <em>(using $\\sigma = F/A$, $\\varepsilon = \\Delta L/L$, and Hooke's law $\\sigma = Y\\varepsilon$)</em>:
$$u = \\frac{U}{AL} = \\frac{1}{2}\\left(\\frac{F}{A}\\right)\\left(\\frac{\\Delta L}{L}\\right) = \\frac{1}{2}\\,\\sigma\\,\\varepsilon = \\frac{1}{2}\\,Y\\,\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$$</li>
</ol>
</div>
</details>

* **Elongation Under Own Weight:** A uniform vertical wire/rod of length $L$, mass $M$, and density $\\rho$ stretches by **half** the extension produced if full mass $M$ hung at the bottom tip:
  $$\\Delta L = \\frac{\\rho g L^2}{2Y} = \\frac{MgL}{2AY} \\qquad \\left(L_{\\max} = \\frac{\\sigma_u}{\\rho g}\\right)$$

<details class="flux-derivation-box" id="deriv-ch8-self-weight">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Elongation of Heavy Wire Under Self-Weight ($\\Delta L = \\frac{MgL}{2YA} = \\frac{\\rho g L^2}{2Y}$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 245" width="100%" role="img" aria-label="Uniform suspended wire with element dx at height x from free bottom end and linear tension profile T(x)">
<defs>
<marker id="deriv-ch8-sw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-ch8-sw-farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="260" height="233" rx="10" class="ds-panel"/>
<rect x="274" y="6" width="260" height="233" rx="10" class="ds-panel"/>
<text x="136" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Uniform Rod Under Gravity (M, ρ, L)</text>
<line x1="72" y1="40" x2="184" y2="40" class="ds-ink-s" stroke-width="2.5"/>
<line x1="80" y1="34" x2="88" y2="40" class="ds-muted" stroke-width="1.2"/>
<line x1="96" y1="34" x2="104" y2="40" class="ds-muted" stroke-width="1.2"/>
<line x1="112" y1="34" x2="120" y2="40" class="ds-muted" stroke-width="1.2"/>
<line x1="128" y1="34" x2="136" y2="40" class="ds-muted" stroke-width="1.2"/>
<line x1="144" y1="34" x2="152" y2="40" class="ds-muted" stroke-width="1.2"/>
<line x1="160" y1="34" x2="168" y2="40" class="ds-muted" stroke-width="1.2"/>
<rect x="112" y="40" width="32" height="164" class="ds-sky-f" fill-opacity="0.22"/>
<rect x="112" y="124" width="32" height="80" class="ds-indigo-f" fill-opacity="0.24"/>
<rect x="112" y="40" width="32" height="164" fill="none" class="ds-sky-s" stroke-width="1.6"/>
<rect x="112" y="114" width="32" height="10" class="ds-amber-f" fill-opacity="0.72"/>
<rect x="112" y="114" width="32" height="10" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<line x1="40" y1="40" x2="112" y2="40" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="68" y1="119" x2="112" y2="119" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="40" y1="204" x2="112" y2="204" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="48" y1="42" x2="48" y2="202" class="ds-axis" stroke-width="1.3" marker-start="url(#deriv-ch8-sw-arr)" marker-end="url(#deriv-ch8-sw-arr)"/>
<line x1="76" y1="121" x2="76" y2="202" class="ds-axis" stroke-width="1.3" marker-start="url(#deriv-ch8-sw-arr)" marker-end="url(#deriv-ch8-sw-arr)"/>
<text x="33" y="126" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">L</text>
<text x="64" y="166" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">x</text>
<line x1="145" y1="119" x2="164" y2="119" class="ds-amber-s" stroke-width="1.2"/>
<text x="169" y="123" text-anchor="start" font-size="11.5" font-weight="700" class="ds-ink">dx</text>
<line x1="128" y1="124" x2="128" y2="180" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-ch8-sw-farr)"/>
<text x="154" y="166" text-anchor="start" font-size="11" font-weight="700" class="ds-ink">T(x) = ρgAx</text>
<text x="154" y="56" text-anchor="start" font-size="10.5" font-weight="600" class="ds-ink">σ_max = ρgL</text>
<text x="136" y="224" text-anchor="middle" font-size="10.5" font-weight="600" class="ds-ink">Free Bottom (x = 0, T = 0)</text>
<text x="404" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Linear Tension Profile T(x)</text>
<polygon points="325,204 325,58 490,58" class="ds-sky-f" fill-opacity="0.22"/>
<polygon points="325,114 427.1,114 415.9,124 325,124" class="ds-amber-f" fill-opacity="0.72"/>
<polygon points="325,114 427.1,114 415.9,124 325,124" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<line x1="325" y1="204" x2="512" y2="204" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-ch8-sw-arr)"/>
<line x1="325" y1="204" x2="325" y2="40" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-ch8-sw-arr)"/>
<line x1="325" y1="58" x2="490" y2="58" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="490" y1="58" x2="490" y2="204" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="325" y1="204" x2="490" y2="58" class="ds-indigo-s" stroke-width="2.4"/>
<circle cx="490" cy="58" r="3.2" class="ds-indigo-f"/>
<text x="311" y="47" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">x</text>
<text x="311" y="62" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">L</text>
<text x="312" y="218" text-anchor="middle" font-size="11" class="ds-ink">O</text>
<text x="490" y="220" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Mg</text>
<text x="515" y="220" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">T</text>
<text x="378" y="88" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink ds-label">Area = ½ Mg L</text>
<line x1="446" y1="149" x2="412" y2="126" class="ds-amber-s" stroke-width="1.2" marker-end="url(#deriv-ch8-sw-arr)"/>
<text x="458" y="164" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">T(x) = ρgAx</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Calculus Integration</h4>
<ol class="flux-deriv-steps">
<li>Measure height $x$ upward from the free bottom end ($x = 0$) to the rigid support ($x = L$). The portion of length $x$ below any slice $dx$ has mass $m(x) = \\rho A x$ <em>(using $M = \\rho A L$)</em>.</li>
<li>Write the downward tensile load $T(x)$ balanced across slice $dx$ at height $x$:
$$T(x) = m(x)\\,g = \\rho g A x = \\left(\\frac{Mg}{L}\\right) x$$</li>
<li>Apply Hooke's law $Y = \\frac{T(x)/A}{d(\\Delta L)/dx}$ to express the elementary elongation $d(\\Delta L)$ of thickness $dx$:
$$d(\\Delta L) = \\frac{T(x)\\,dx}{Y A} = \\frac{(\\rho g A x)\\,dx}{Y A} = \\frac{\\rho g}{Y}\\,x\\,dx$$</li>
<li>Integrate from $x = 0$ to $x = L$ <em>(summing stretches of all slices from free end to ceiling)</em>:
$$\\Delta L = \\int_{0}^{L} \\frac{\\rho g}{Y}\\,x\\,dx = \\frac{\\rho g}{Y}\\left[\\frac{x^2}{2}\\right]_{0}^{L} = \\frac{\\rho g L^2}{2Y}$$</li>
<li>Substitute total rod weight $M g = \\rho A L g$ <em>(multiplying numerator &amp; denominator by cross-sectional area $A$)</em>:
$$\\Delta L = \\frac{(\\rho A L g)\\,L}{2 Y A} = \\frac{M g L}{2 Y A} = \\frac{1}{2}\\left(\\frac{Mg\\,L}{Y A}\\right)$$
<em>(Equivalent to concentrating half the wire's weight at the bottom end, or applying the entire weight at its mid-point / centre of mass $L/2$.)</em></li>
<li><strong>Maximum Self-Supporting Length ($L_{\\max}$):</strong> Tensile stress peaks at the top ceiling ($x = L$), where $\\sigma_{\\max} = \\frac{T(L)}{A} = \\rho g L$. Setting $\\sigma_{\\max} \\le \\sigma_u$:
$$\\rho g L_{\\max} = \\sigma_u \\implies L_{\\max} = \\frac{\\sigma_u}{\\rho g}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$U = \\frac{1}{2}F\\,\\Delta L = \\frac{F^2 L}{2YA} \\qquad u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y} \\qquad \\Delta L_{\\text{self}} = \\frac{\\rho g L^2}{2Y} = \\frac{MgL}{2AY}$$
[/RESULT]

[TIP]
**Board Tip:** **Breaking stress** depends ONLY on material (independent of wire length or cross-section), while **breaking force** $F_{\\max} = \\sigma_{\\text{break}}\\cdot A \\propto r^2$. For same tension $F$, $U \\propto 1/Y$; for same stretch $\\Delta L$, $U \\propto Y$.
[/TIP]`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Rationalised Numerical Problems)
     ========================================================================== */
  {
    id: 'xi-8-ex-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: "NCERT Example 8.1: Structural Steel Rod Under Tension — Stress, Elongation & Strain",
    sourceBadge: 'NCERT Example 8.1',
    pyqTag: "NCERT Solved Example • Young's Modulus Calculation",
    content: `
[STATEMENT]
A structural steel rod has a radius of **$r = 10\\text{ mm}$** and a length of **$L = 1.0\\text{ m}$**. A tensile force of **$F = 100\\text{ kN}$** stretches it along its length. Calculate **(a) tensile stress**, **(b) elongation**, and **(c) percentage strain** on the rod (given $Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ N m}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Cross-sectional area ($A = \\pi r^2$, with $r = 10\\text{ mm} = 1.0 \\times 10^{-2}\\text{ m}$):**
   $$A = \\pi (1.0 \\times 10^{-2})^2 = 3.1416 \\times 10^{-4}\\text{ m}^2$$

2. **Tensile Stress ($\\sigma = F / A$):**
   $$\\sigma = \\frac{100 \\times 10^3}{3.1416 \\times 10^{-4}} = \\mathbf{3.18 \\times 10^8\\text{ N m}^{-2} \\; (\\text{Pa})}$$

3. **Elongation ($\\Delta L = \\dfrac{\\sigma\\,L}{Y}$):**
   $$\\Delta L = \\frac{(3.183 \\times 10^8)(1.0)}{2.0 \\times 10^{11}} = 1.59 \\times 10^{-3}\\text{ m} = \\mathbf{1.59\\text{ mm}}$$

4. **Percentage Strain:**
   $$\\text{Strain} = \\frac{\\Delta L}{L} \\times 100\\% = \\frac{1.59 \\times 10^{-3}}{1.0} \\times 100\\% = \\mathbf{0.16\\%}$$
[\/DERIVATION]

[RESULT]
* **Stress:** $\\mathbf{3.18 \\times 10^8\\text{ Pa}}$ | **Elongation:** $\\mathbf{1.59\\text{ mm}}$ | **Strain:** $\\mathbf{0.16\\%}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-ex-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.2: Composite Copper & Steel Wire Joined in Series — Applied Load',
    sourceBadge: 'NCERT Example 8.2',
    pyqTag: 'NCERT Solved Example • Composite Series Wire',
    content: `
[STATEMENT]
A copper wire of length **$L_c = 2.2\\text{ m}$** and a steel wire of length **$L_s = 1.6\\text{ m}$**, both of identical diameter **$3.0\\text{ mm}$**, are connected end-to-end (in series). When stretched by a load, the **net total elongation** is **$0.70\\text{ mm}$**. Obtain the **load ($F$) applied** ($Y_{\\text{Cu}} = 1.1 \\times 10^{11}\\text{ Pa}, \\; Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ Pa}$).
[\/STATEMENT]

[DERIVATION]
1. **Equal Tension & Area ($F$ and $A$ identical in series):**
   Notice radius $r = 1.5\\text{ mm} = 1.5 \\times 10^{-3}\\text{ m}$, so $A = \\pi (1.5\\times 10^{-3})^2 = 7.069 \\times 10^{-6}\\text{ m}^2$. Since $\\Delta L = \\frac{F L}{A Y}$:
   $$\\frac{\\Delta L_c}{\\Delta L_s} = \\frac{L_c / Y_c}{L_s / Y_s} = \\frac{2.2 / (1.1 \\times 10^{11})}{1.6 / (2.0 \\times 10^{11})} = \\frac{2.0}{0.80} = 2.5$$

2. **Split Total Elongation ($\\Delta L_c + \\Delta L_s = 0.70\\text{ mm}$):**
   $$2.5\\,\\Delta L_s + \\Delta L_s = 0.70\\text{ mm} \\implies 3.5\\,\\Delta L_s = 0.70 \\implies \\Delta L_s = \\mathbf{0.20\\text{ mm}} = 2.0 \\times 10^{-4}\\text{ m}$$
   (and copper stretches $\\Delta L_c = 0.50\\text{ mm}$).

3. **Compute Tensile Load $F$ using Steel Segment:**
   $$F = \\frac{Y_{\\text{steel}}\\,A\\,\\Delta L_s}{L_s} = \\frac{(2.0 \\times 10^{11})(7.069 \\times 10^{-6})(2.0 \\times 10^{-4})}{1.6} = 176.7\\text{ N} \\approx \\mathbf{1.8 \\times 10^2\\text{ N}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{F \\approx 1.8 \\times 10^2\\text{ N}} \\qquad (\\Delta L_{\\text{steel}} = 0.20\\text{ mm}, \\; \\Delta L_{\\text{Cu}} = 0.50\\text{ mm})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-ex-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.4: Shearing Displacement of a Square Lead Slab Fixed at Opposite Edge',
    sourceBadge: 'NCERT Example 8.4',
    pyqTag: 'NCERT Solved Example • Shear Modulus',
    content: `
[STATEMENT]
A square lead slab of side **$L = 50\\text{ cm}$** and thickness **$t = 10\\text{ cm}$** is subjected to a shearing force of magnitude **$F = 9.0 \\times 10^4\\text{ N}$** applied parallel to its narrow vertical face while the opposite vertical face is bolted down flat. How much will the **upper edge be displaced ($\\Delta x$)**? (Shear modulus of lead $G = 5.6 \\times 10^9\\text{ N m}^{-2}$.)
[\/STATEMENT]

[DERIVATION]
1. **Identify the Sheared Area $A$ and Orthogonal Thickness $L$:**
   Force acts along the narrow rectangular face ($50\\text{ cm} \\times 10\\text{ cm}$):
   $$A = 0.50\\text{ m} \\times 0.10\\text{ m} = \\mathbf{0.050\\text{ m}^2}$$
   Distance perpendicular to the sheared face (between bolted face and moving face) is $L = 0.50\\text{ m}$.

2. **Compute Shearing Stress ($\\sigma_s = F / A$):**
   $$\\sigma_s = \\frac{9.0 \\times 10^4}{0.050} = \\mathbf{1.80 \\times 10^6\\text{ Pa}}$$

3. **Find Lateral Shear Displacement ($G = \\dfrac{\\sigma_s}{\\Delta x / L}$):**
   $$\\Delta x = \\frac{\\sigma_s\\,L}{G} = \\frac{(1.80 \\times 10^6)(0.50)}{5.6 \\times 10^9} = 1.607 \\times 10^{-4}\\text{ m} \\approx \\mathbf{0.16\\text{ mm}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\Delta x \\approx 0.16\\text{ mm}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-ex-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.5: Fractional Volume Compression of Water in the Deep Indian Ocean',
    sourceBadge: 'NCERT Example 8.5',
    pyqTag: 'NCERT Solved Example • Bulk Modulus Compression',
    content: `
[STATEMENT]
The average depth of the Indian Ocean is about **$h = 3000\\text{ m}$**. Calculate the **fractional compression ($|\\Delta V / V|$)** of water at the bottom of the ocean, given the Bulk Modulus of water **$B = 2.2 \\times 10^9\\text{ N m}^{-2}$** ($\\rho_{\\text{water}} = 1000\\text{ kg m}^{-3}, \\; g = 10\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Hydrostatic Hydraulic Pressure at $3000\\text{ m}$ Depth:**
   $$p = h\\,\\rho\\,g = 3000 \\times 1000 \\times 10 = \\mathbf{3.0 \\times 10^7\\text{ Pa}}$$

2. **Compute Volumetric Strain / Fractional Compression ($B = \\dfrac{p}{|\\Delta V / V|}$):**
   $$\\left|\\frac{\\Delta V}{V}\\right| = \\frac{p}{B} = \\frac{3.0 \\times 10^7}{2.2 \\times 10^9} = 0.01364 \\approx \\mathbf{1.36\\%}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\left|\\frac{\\Delta V}{V}\\right| = 1.36 \\times 10^{-2} = 1.36\\%}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-exc-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Exercise: Minimum Safe Diameter of a Steel Crane Cable Lifting 10 Tonnes',
    sourceBadge: 'NCERT Example 8.6 / Exercise',
    pyqTag: 'NCERT Exercise • Yield Limit Crane Design',
    content: `
[STATEMENT]
Compute the **minimum required diameter ($d_{\\min}$)** of a solid cylindrical steel crane cable intended to support a heavy load of **$M = 10^4\\text{ kg}$** ($10\\text{ metric tonnes}$), assuming the elastic yield strength of steel is **$\\sigma_y = 3.0 \\times 10^8\\text{ N m}^{-2}$** (take $g = 9.8\\text{ m s}^{-2}$). Why do crane cables actually use much thicker braided wire?
[\/STATEMENT]

[DERIVATION]
1. **Compute Tension Load on Cable:**
   $$F = M\\,g = 10^4 \\times 9.8 = \\mathbf{9.8 \\times 10^4\\text{ N}}$$

2. **Ensure Working Stress Stays Below Yield Stress ($F / A \\le \\sigma_y$):**
   $$A_{\\min} = \\pi r_{\\min}^2 = \\frac{F}{\\sigma_y} = \\frac{9.8 \\times 10^4}{3.0 \\times 10^8} = \\mathbf{3.267 \\times 10^{-4}\\text{ m}^2}$$

3. **Solve for Radius and Diameter:**
   $$r_{\\min} = \\sqrt{\\frac{3.267 \\times 10^{-4}}{\\pi}} = \\sqrt{1.040 \\times 10^{-4}} \\approx 1.020 \\times 10^{-2}\\text{ m} = 1.02\\text{ cm}$$
   $$d_{\\min} = 2\\,r_{\\min} \\approx \\mathbf{2.04\\text{ cm}}$$
   *(In real safety-critical crane design, engineers apply a **safety factor of ~10**, picking diameter $\\sim 6\\text{ cm}$ made of braided thin wires so it bends smoothly around pulleys without kinking!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{d_{\\min} \\approx 2.04\\text{ cm}} \\qquad (\\text{Braided with } \\sim 10\\times \\text{ safety factor in real cranes})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-exc-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Exercise: Elongation, Elastic Potential Energy & Energy Density in Loaded Steel Wire',
    sourceBadge: 'NCERT Exercise • Elastic Energy',
    pyqTag: 'NCERT Exercise • Stretched Wire Energy',
    content: `
[STATEMENT]
A steel wire of length **$L = 4.0\\text{ m}$** and uniform cross-sectional area **$A = 2.0\\text{ mm}^2$** supports a hanging mass of **$m = 20\\text{ kg}$** ($Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ Pa}, \\; g = 10\\text{ m s}^{-2}$). Calculate:
1. **Elongation ($\\Delta L$)** produced in the wire.
2. **Elastic Potential Energy ($U$)** stored inside the wire.
3. **Elastic Energy Density ($u$)** per unit volume.
[\/STATEMENT]

[DERIVATION]
1. **Convert units to SI ($A = 2.0\\text{ mm}^2 = 2.0 \\times 10^{-6}\\text{ m}^2$, $F = mg = 200\\text{ N}$):**
   $$\\Delta L = \\frac{F\\,L}{A\\,Y} = \\frac{200 \\times 4.0}{(2.0 \\times 10^{-6})(2.0 \\times 10^{11})} = \\frac{800}{4.0 \\times 10^5} = 2.0 \\times 10^{-3}\\text{ m} = \\mathbf{2.0\\text{ mm}}$$

2. **Stored Elastic Potential Energy ($U = \\frac{1}{2} F\\,\\Delta L$):**
   $$U = \\frac{1}{2} \\times 200 \\times (2.0 \\times 10^{-3}) = \\mathbf{0.20\\text{ J}}$$

3. **Elastic Energy Density ($u = U / V$, where $V = A L = 8.0 \\times 10^{-6}\\text{ m}^3$):**
   $$u = \\frac{0.20}{8.0 \\times 10^{-6}} = \\mathbf{2.5 \\times 10^4\\text{ J m}^{-3}}$$
[\/DERIVATION]

[RESULT]
* **Elongation:** $\\mathbf{2.0\\text{ mm}}$ | **Elastic Energy:** $\\mathbf{0.20\\text{ J}}$ | **Energy Density:** $\\mathbf{2.5 \\times 10^4\\text{ J m}^{-3}}$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. COMPETENCY-BASED QUESTIONS (CBQ & JEE/NEET Foundation — 10 Cards)
     ========================================================================== */
  {
    id: 'xi-8-cbq-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Steel vs. Rubber Elasticity & Hollow Shaft Strength',
    sourceBadge: 'CBSE Assertion–Reason (Rationalised)',
    pyqTag: 'CBQ • Elasticity Definitions & Structural Shafts',
    content: `
For **Parts A and B**, select the correct choice:
**(a)** Both A and R true, R explains A; **(b)** Both true, R does NOT explain A; **(c)** A true, R false; **(d)** A false, R true.

* **Part A:**
  * **Assertion (A):** Steel is significantly more elastic than vulcanised rubber.
  * **Reason (R):** For the same tensile stress, strain developed in steel is far smaller than strain developed in rubber, giving steel a vastly larger Young's modulus ($Y = \\sigma / \\varepsilon$).

* **Part B:**
  * **Assertion (A):** A hollow cylindrical shaft resists twisting torque better than a solid shaft of the same material, length, and equal mass.
  * **Reason (R):** Placing material farther from the central axis maximizes outer shear resistance for the same cross-sectional area ($\\tau_{\\text{max}}$ per unit mass is higher).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Part A — Option (a):</strong> Higher Young's modulus equals greater elasticity ($Y_{\\text{steel}} \\gg Y_{\\text{rubber}}$).</li>
      <li><strong>Part B — Option (a):</strong> Outer radius is larger in a hollow pipe of equal mass, giving superior torsional rigidity and bending resistance!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 2 (Case-Study): Choosing Engineering Materials from Stress–Strain Graphs A & B',
    sourceBadge: 'CBSE Case-Study (4 Marks)',
    pyqTag: 'CBQ • Reading UTS, Yield & Slope from Curves',
    content: `
An engineer inspects tensile test curves for **Material A** and **Material B**:
* **Material A:** Linear slope up to $\\sigma_y = 280\\text{ MPa}$ at $\\varepsilon = 0.0014$, peak UTS at $420\\text{ MPa}$, followed by a wide plastic stretch snapping at $\\varepsilon = 0.28$.
* **Material B:** Steep linear slope up to $\\sigma_y = 360\\text{ MPa}$ at $\\varepsilon = 0.0012$, snapping immediately at $\\varepsilon = 0.0015$ right after yield!

Answer:
1. Compute the **Young's Modulus ($Y$)** of both **A** and **B** in $\\text{GPa}$.
2. Classify each material as **Ductile** or **Brittle**.
3. Which material should be selected for heavy **suspension bridge cables** exposed to dynamic shock? Why?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Young's Modulus ($Y = \\sigma / \\varepsilon$):</strong>
        <br/>• $Y_A = \\dfrac{280\\times 10^6}{0.0014} = 2.0 \\times 10^{11}\\text{ Pa} = \\mathbf{200\\text{ GPa}}$
        <br/>• $Y_B = \\dfrac{360\\times 10^6}{0.0012} = 3.0 \\times 10^{11}\\text{ Pa} = \\mathbf{300\\text{ GPa}}$
      </li>
      <li><strong>Classification:</strong> **Material A is Ductile** (wide plastic zone $0.0014 \\to 0.28$); **Material B is Brittle** (fractures immediately at $\\varepsilon = 0.0015$).</li>
      <li><strong>Cable Selection:</strong> **Material A** — although $B$ is stiffer, a brittle material gives zero visual necking warning and shatters catastrophically under sudden gust overloads, whereas ductile A absorbs impact energy plastically!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 3 (Graph Trap): Strain (y-axis) vs. Stress (x-axis) Slope Inversion!',
    sourceBadge: 'CBSE / JEE Graph Slope Trap',
    pyqTag: 'CBQ • Axis-Swap Hooke Slope Trap',
    content: `
Two metallic wires $P$ and $Q$ of equal dimensions yield straight-line plots with **Strain ($\\varepsilon$) plotted on the VERTICAL y-axis** and **Stress ($\\sigma$) on the HORIZONTAL x-axis**, inclined at angles **$\\theta_P = 30^\\circ$** and **$\\theta_Q = 60^\\circ$** to the Stress axis! Find the exact ratio **$Y_P : Y_Q$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Trap Alert!</strong> Usually Stress is on $y$ and Strain is on $x$ ($Y = \\text{slope}$). Here axes are swapped, so slope $= \\dfrac{\\varepsilon}{\\sigma} = \\dfrac{1}{Y}$!</p>
    $$Y = \\frac{1}{\\text{slope}} = \\cot\\theta \\implies \\frac{Y_P}{Y_Q} = \\frac{\\cot 30^\\circ}{\\cot 60^\\circ} = \\frac{\\sqrt{3}}{1/\\sqrt{3}} = \\mathbf{3 : 1}$$
    <p>Wire $P$ (flatter line against Stress axis) is **$3\\times$ stiffer** than Wire $Q$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 4 (Graph Numerical): Reading Elastic Energy Density from Linear σ–ε Triangle',
    sourceBadge: 'NEET / CBSE Graph Numerical',
    pyqTag: 'CBQ • Stress–Strain Shaded Area Energy Density',
    content: `
A wire exhibits a straight-line stress–strain plot passing through $(0, 0)$ up to proportional limit $A$ at **$\\sigma = 1.6 \\times 10^8\\text{ Pa}$** and **$\\varepsilon = 8.0 \\times 10^{-4}$**. Calculate **(1) Young's Modulus $Y$** and **(2) Elastic Potential Energy ($U$)** stored if wire volume is $5.0 \\times 10^{-6}\\text{ m}^3$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Young's Modulus:</strong> $Y = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{1.6 \\times 10^8}{8.0 \\times 10^{-4}} = \\mathbf{2.0 \\times 10^{11}\\text{ Pa}}$.</li>
      <li><strong>Energy Density &amp; Total Energy:</strong>
        $$u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}(1.6 \\times 10^8)(8.0 \\times 10^{-4}) = \\mathbf{6.4 \\times 10^4\\text{ J m}^{-3}}$$
        $$U = u \\times V = (6.4 \\times 10^4)(5.0 \\times 10^{-6}) = \\mathbf{0.32\\text{ J}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-5',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 5: Elongation of a Heavy Uniform Rope Hanging Under Its Own Weight',
    sourceBadge: 'JEE / NEET Integral Classic',
    pyqTag: 'CBQ • Self-Weight Elongation ρgL² / 2Y',
    content: `
A uniform heavy metal wire of natural length **$L$**, cross-sectional area **$A$**, mass density **$\\rho$**, and Young's modulus **$Y$** hangs vertically from a rigid ceiling under **its own weight alone**. Derive the total downward elongation **$\\Delta L$** of the wire.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Consider a thin strip $dx$ at distance $x$ above the free bottom end. Weight hanging below $x$ is $F(x) = \\rho A g x$, producing micro-extension $d(\\Delta L) = \\dfrac{F(x)\\,dx}{AY} = \\dfrac{\\rho g x\\,dx}{Y}$:</p>
    $$\\Delta L = \\int_0^L \\frac{\\rho g}{Y}x\\,dx = \\mathbf{\\frac{\\rho g L^2}{2Y}} = \\frac{M g L}{2 A Y}$$
    <p>*(Shortcut intuition: Total weight $Mg$ acts at midpoint $L/2$, stretching effectively only half the length!)*</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-6',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 6: Scaling Wire Radius (r → 2r) and Length (L → L/2) — Elongation vs. Stress',
    sourceBadge: 'NEET Dimensional Scaling',
    pyqTag: 'CBQ • ΔL ∝ L / r² Scaling',
    content: `
A steel wire of length $L$ and radius $r$ stretches by **$\\Delta L = 4.0\\text{ mm}$** under load $F$. If another steel wire of the exact same material has **double the radius ($2r$)** and **half the length ($L/2$)** supporting the exact same load $F$, determine its new elongation **$\\Delta L'$** and compare the two wires' **tensile breaking stresses**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Elongation Scaling ($\\Delta L = \\dfrac{F L}{\\pi r^2 Y} \\propto \\dfrac{L}{r^2}$):</strong>
        $$\\frac{\\Delta L'}{\\Delta L} = \\left(\\frac{L/2}{L}\\right)\\left(\\frac{r}{2r}\\right)^2 = \\frac{1}{2} \\times \\frac{1}{4} = \\frac{1}{8} \\implies \\Delta L' = \\frac{4.0}{8} = \\mathbf{0.50\\text{ mm}}$$
      </li>
      <li><strong>Breaking Stress Comparison:</strong> Breaking stress $\\sigma_u$ depends purely on material (both are steel!), so their breaking stresses stay **identical ($1 : 1$)** — though the thicker wire withstands $4\\times$ larger breaking *force*!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-7',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 7: Cutting vs. Doubling Diameter — Breaking Force vs. Breaking Stress Trap',
    sourceBadge: 'CBSE / JEE Conceptual Trap',
    pyqTag: 'CBQ • Breaking Force vs Breaking Stress',
    content: `
A steel cable can support a maximum safe load of **$800\\text{ N}$** without snapping:
1. If the cable is cut neatly in **half** ($L \\to L/2$, same diameter), what maximum load can either half support now?
2. Instead, if the cable is replaced with steel wire of **double the diameter** ($d \\to 2d$), what new maximum safe load can it carry?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Cut in Half ($L \\to L/2$, $A$ unchanged):</strong> Maximum breaking force $F_{\\max} = \\sigma_u \\cdot A$ is completely **independent of wire length $L$**! Each half still holds exact **$800\\text{ N}$** (many students wrongly say $1600\\text{ N}$ or $400\\text{ N}$!).</li>
      <li><strong>Double Diameter ($d \\to 2d \\implies A' = 4A$):</strong> $F_{\\max}' = \\sigma_u (4A) = 4 \\times 800 = \\mathbf{3200\\text{ N}}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-8',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 8: Elastic Energy Ratios — Same Applied Load vs. Same Elongation',
    sourceBadge: 'JEE / NEET Two-Regime Ratio',
    pyqTag: 'CBQ • Elastic Energy Conditioning',
    content: `
Two identical-dimension wires **A ($Y_A = 2.0\\times 10^{11}\\text{ Pa}$)** and **B ($Y_B = 1.0\\times 10^{11}\\text{ Pa}$)** are tested separately:
1. When pulled by the **exact same force $F$**, find the ratio of stored elastic energies **$U_A : U_B$**.
2. Conversely, when stretched to the **exact same extension $\\Delta L$**, find the new ratio **$U_A' : U_B'$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Same Load $F$:</strong> Use $U = \\dfrac{F^2 L}{2 Y A} \\propto \\dfrac{1}{Y}$:
        $$\\frac{U_A}{U_B} = \\frac{Y_B}{Y_A} = \\mathbf{1 : 2} \\; (\\text{Softer wire B stretches } 2\\times \\text{ further and stores } 2\\times \\text{ energy!})$$
      </li>
      <li><strong>Same Elongation $\\Delta L$:</strong> Use $U = \\dfrac{Y A (\\Delta L)^2}{2 L} \\propto Y$:
        $$\\frac{U_A'}{U_B'} = \\frac{Y_A}{Y_B} = \\mathbf{2 : 1} \\; (\\text{Stiffer wire A demands } 2\\times \\text{ force!})$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-9',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 9: Fractional Density Increase Under High Hydrostatic Pressure (Δρ / ρ = p / B)',
    sourceBadge: 'NEET / JEE Bulk Modulus Density',
    pyqTag: 'CBQ • Bulk Density Change',
    content: `
Water has surface density **$\\rho_0 = 1000\\text{ kg m}^{-3}$** and Bulk Modulus **$B = 2.0 \\times 10^9\\text{ Pa}$**. Find the percentage **increase in water density ($\\frac{\\Delta \\rho}{\\rho_0}$)** at an oceanic trench where hydrostatic pressure reaches **$p = 1.0 \\times 10^8\\text{ Pa}$** ($\\sim 1000\\text{ atm}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Since mass $m = \\rho V = \\text{constant}$, taking differentials yields $\\dfrac{\\Delta \\rho}{\\rho} = -\\dfrac{\\Delta V}{V} = +\\dfrac{p}{B}$:</p>
    $$\\%\\,\\frac{\\Delta\\rho}{\\rho_0} = \\frac{1.0 \\times 10^8}{2.0 \\times 10^9} \\times 100\\% = \\mathbf{5.0\\%}$$
    <p>Water density increases from $1000\\text{ kg m}^{-3}$ to **$1050\\text{ kg m}^{-3}$** at that extreme depth.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-10',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 10: Thermal Stress in a Rigidly Clamped Brass Rod Heated by 50°C',
    sourceBadge: 'JEE / CBSE Integrated Thermo–Solids',
    pyqTag: 'CBQ • Clamped Thermal Stress',
    content: `
A brass rod of length **$2.0\\text{ m}$** and cross-section **$1.0\\text{ cm}^2$** is clamped tightly between two rigid steel pillars at **$20^\\circ\\text{C}$** and then heated uniformly to **$70^\\circ\\text{C}$**. Given $Y_{\\text{brass}} = 1.0 \\times 10^{11}\\text{ Pa}$ and linear thermal coefficient $\\alpha = 2.0 \\times 10^{-5}\\text{ K}^{-1}$, find **(1) Thermal Stress** and **(2) Compressive Force on each pillar**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Thermal Stress ($\\sigma_{\\text{th}} = Y\\alpha\\Delta T$, with $\\Delta T = 70 - 20 = 50\\text{ K}$):</strong>
        $$\\sigma_{\\text{th}} = (1.0 \\times 10^{11})(2.0 \\times 10^{-5})(50) = \\mathbf{1.0 \\times 10^8\\text{ Pa}}$$
      </li>
      <li><strong>Thrust Force on Each Pillar ($A = 1.0\\text{ cm}^2 = 10^{-4}\\text{ m}^2$):</strong>
        $$F = \\sigma_{\\text{th}}\\,A = (1.0 \\times 10^8)(10^{-4}) = \\mathbf{10{,}000\\text{ N} \\; (10\\text{ kN})}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
