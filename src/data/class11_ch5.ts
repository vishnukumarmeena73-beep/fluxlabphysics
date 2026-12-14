import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH5_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch5-work-energy-power';

export const CLASS11_CH5_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH5_VARIABLE_WORK_FX: {
    caption:
      'Figure 5.1: Work done by a variable force F(x) as the limiting sum of thin rectangular strips F(xᵢ)Δxᵢ — geometrically equal to the signed area under the Force–Displacement curve between xᵢ and x_f.',
    svg: `
      <svg viewBox="0 0 660 280" class="w-full h-auto max-w-[660px] mx-auto select-none" role="img" aria-label="Variable force versus displacement graph with Riemann rectangular strips and smooth integral shaded area">
        <defs>
          <marker id="xi11-c5-fx-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
          <linearGradient id="xi11-c5-fx-pos" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.38" />
            <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.08" />
          </linearGradient>
          <linearGradient id="xi11-c5-fx-neg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.34" />
          </linearGradient>
        </defs>

        <rect width="660" height="280" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="330" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Work Done by Variable Force: Signed Area Under F(x)–x Curve</text>

        <!-- Axes -->
        <line x1="74" y1="184" x2="608" y2="184" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c5-fx-ax)" />
        <line x1="74" y1="240" x2="74" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c5-fx-ax)" />
        <text x="618" y="188" fill="#0f172a" font-size="11.5" font-weight="700" font-style="italic">x</text>
        <text x="74" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-style="italic">F(x)</text>
        <text x="64" y="188" text-anchor="end" fill="#64748b" font-size="10.5" font-weight="700">0</text>

        <!-- Shaded positive area x_i (124) to x_0 (430) & negative tail (430 to 536) -->
        <path d="M 124 184 L 124 114 C 192 56, 316 58, 430 184 Z" fill="url(#xi11-c5-fx-pos)" />
        <path d="M 430 184 C 464 222, 502 224, 536 206 L 536 184 Z" fill="url(#xi11-c5-fx-neg)" />

        <!-- Discrete Riemann rectangles illustrating Sum F(x_i) Δx_i -> Integral -->
        <rect x="148" y="96" width="28" height="88" fill="#0891b2" fill-opacity="0.22" stroke="#0891b2" stroke-width="1.2" stroke-dasharray="3 2" />
        <rect x="176" y="76" width="28" height="108" fill="#0891b2" fill-opacity="0.22" stroke="#0891b2" stroke-width="1.2" stroke-dasharray="3 2" />
        <rect x="204" y="70" width="28" height="114" fill="#0891b2" fill-opacity="0.26" stroke="#0284c7" stroke-width="1.6" />
        <rect x="232" y="76" width="28" height="108" fill="#0891b2" fill-opacity="0.22" stroke="#0891b2" stroke-width="1.2" stroke-dasharray="3 2" />
        <line x1="204" y1="196" x2="232" y2="196" stroke="#0284c7" stroke-width="1.6" />
        <text x="218" y="210" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">Δx</text>

        <!-- Smooth F(x) Curve -->
        <path d="M 102 132 C 174 52, 314 54, 430 184 C 464 222, 502 224, 558 192" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />

        <!-- Boundary Drop Lines -->
        <line x1="124" y1="114" x2="124" y2="184" stroke="#0f172a" stroke-dasharray="4 3" stroke-width="1.4" />
        <line x1="536" y1="184" x2="536" y2="206" stroke="#be123c" stroke-dasharray="4 3" stroke-width="1.4" />
        <text x="124" y="198" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">x_i</text>
        <text x="430" y="176" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">F=0</text>
        <text x="536" y="175" text-anchor="middle" fill="#be123c" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">x_f</text>

        <!-- Callout Cards -->
        <rect x="276" y="110" width="128" height="36" rx="8" fill="#ecfeff" stroke="#22d3ee" />
        <text x="340" y="125" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="800">+W (F along +x)</text>
        <text x="340" y="139" text-anchor="middle" fill="#0e7490" font-size="9.5" font-weight="600">Area above axis &gt; 0</text>

        <rect x="442" y="218" width="144" height="32" rx="7" fill="#fff1f2" stroke="#fb7185" />
        <text x="514" y="232" text-anchor="middle" fill="#9f1239" font-size="9.8" font-weight="800">−W (Opposing Force)</text>
        <text x="514" y="244" text-anchor="middle" fill="#be123c" font-size="9.2" font-weight="600">Area below axis &lt; 0</text>

        <!-- Governing Integral Pill -->
        <rect x="114" y="242" width="290" height="24" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="259" y="258" text-anchor="middle" fill="#312e81" font-size="10.8" font-weight="800" font-family="JetBrains Mono, monospace">W = lim(Δx→0) Σ F(xᵢ)Δx = ∫ F(x) dx</text>
      </svg>
    `,
  },

  XI11_CH5_VERTICAL_CIRCLE: {
    caption:
      'Figure 5.2: Vertical Circular Motion of mass m on a light string of length L — minimum loop-completion speed v_A = √(5gL) at bottom A yields v_B = √(3gL) at midpoint B and v_C = √(gL) with T_C = 0 at apex C.',
    svg: `
      <svg viewBox="0 0 680 300" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Vertical circular motion free body diagram at lowest point A, horizontal point B, and highest point C">
        <defs>
          <marker id="xi11-c5-vc-t" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0891b2" />
          </marker>
          <marker id="xi11-c5-vc-mg" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c5-vc-v" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
        </defs>

        <rect width="680" height="300" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Minimum Critical Speeds &amp; String Tension in a Vertical Loop (Radius L)</text>

        <!-- Vertical Circle Centered at (235, 152), R = 92 -->
        <circle cx="235" cy="152" r="92" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4" />
        <line x1="235" y1="60" x2="235" y2="244" stroke="#cbd5e1" stroke-width="1.2" />
        <line x1="143" y1="152" x2="327" y2="152" stroke="#cbd5e1" stroke-width="1.2" />
        <circle cx="235" cy="152" r="4" fill="#334155" />
        <text x="223" y="146" text-anchor="end" fill="#475569" font-size="11" font-weight="800">O</text>
        <text x="275" y="146" fill="#475569" font-size="10.5" font-weight="700" font-style="italic">L</text>

        <!-- Point C (Top: 235, 60) -->
        <circle cx="235" cy="60" r="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
        <text x="218" y="54" text-anchor="end" fill="#0f172a" font-size="11.5" font-weight="800">C (Top)</text>
        <!-- mg downward at C -->
        <line x1="235" y1="68" x2="235" y2="104" stroke="#e11d48" stroke-width="2.2" marker-end="url(#xi11-c5-vc-mg)" />
        <text x="242" y="96" fill="#be123c" font-size="10" font-weight="800">mg (T_C = 0)</text>
        <!-- Tangential velocity v_C leftward -->
        <line x1="227" y1="60" x2="180" y2="60" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c5-vc-v)" />
        <text x="172" y="64" text-anchor="end" fill="#3730a3" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">v_C = √(gL)</text>

        <!-- Point B (Right Mid: 327, 152) -->
        <circle cx="327" cy="152" r="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
        <text x="342" y="145" fill="#0f172a" font-size="11.5" font-weight="800">B (Mid)</text>
        <!-- Tension T_B inward left -->
        <line x1="319" y1="152" x2="275" y2="152" stroke="#0891b2" stroke-width="2.3" marker-end="url(#xi11-c5-vc-t)" />
        <text x="292" y="167" text-anchor="middle" fill="#0e7490" font-size="10" font-weight="800">T_B = 3mg</text>
        <!-- mg downward at B -->
        <line x1="327" y1="160" x2="327" y2="196" stroke="#e11d48" stroke-width="2.2" marker-end="url(#xi11-c5-vc-mg)" />
        <text x="334" y="192" fill="#be123c" font-size="10" font-weight="800">mg</text>
        <!-- Velocity v_B upward -->
        <line x1="327" y1="144" x2="327" y2="104" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c5-vc-v)" />
        <text x="336" y="114" fill="#3730a3" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">v_B = √(3gL)</text>

        <!-- Point A (Bottom: 235, 244) -->
        <circle cx="235" cy="244" r="8.5" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
        <text x="218" y="262" text-anchor="end" fill="#0f172a" font-size="11.5" font-weight="800">A (Bottom)</text>
        <!-- Tension T_A upward -->
        <line x1="235" y1="236" x2="235" y2="190" stroke="#0891b2" stroke-width="2.5" marker-end="url(#xi11-c5-vc-t)" />
        <text x="184" y="212" text-anchor="middle" fill="#0e7490" font-size="10" font-weight="800">T_A = 6mg</text>
        <!-- mg downward -->
        <line x1="235" y1="252" x2="235" y2="284" stroke="#e11d48" stroke-width="2.2" marker-end="url(#xi11-c5-vc-mg)" />
        <text x="242" y="279" fill="#be123c" font-size="10" font-weight="800">mg</text>
        <!-- Velocity v_A rightward -->
        <line x1="244" y1="244" x2="306" y2="244" stroke="#4f46e5" stroke-width="2.3" marker-end="url(#xi11-c5-vc-v)" />
        <text x="314" y="248" fill="#3730a3" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">v_A = √(5gL)</text>

        <!-- Summary Box on Right -->
        <rect x="444" y="54" width="214" height="222" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3" />
        <rect x="458" y="68" width="186" height="24" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="551" y="84" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="800">ENERGY + CENTRIPETAL PROOF</text>

        <text x="460" y="114" fill="#0f172a" font-size="10.5" font-weight="700">1. Apex Threshold (T_C ≥ 0):</text>
        <text x="468" y="131" fill="#0e7490" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">mg = mv_C²/L ⇒ v_C = √(gL)</text>

        <text x="460" y="156" fill="#0f172a" font-size="10.5" font-weight="700">2. Bottom A → Top C (Δh = 2L):</text>
        <text x="468" y="173" fill="#0e7490" font-size="10.2" font-weight="700" font-family="JetBrains Mono, monospace">½v_A² = ½v_C² + 2gL</text>
        <text x="468" y="190" fill="#3730a3" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">⇒ v_A = √(5gL)</text>

        <rect x="458" y="206" width="186" height="56" rx="8" fill="#fff1f2" stroke="#fda4af" />
        <text x="551" y="226" text-anchor="middle" fill="#9f1239" font-size="10.2" font-weight="800">Universal Tension Law:</text>
        <text x="551" y="246" text-anchor="middle" fill="#be123c" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">T_A − T_C = 6mg (Always!)</text>
      </svg>
    `,
  },

  XI11_CH5_2D_COLLISION: {
    caption:
      'Figure 5.3: 2D oblique elastic collision between identical spheres (m₁ = m₂) with stationary target — vector momentum triangle and KE conservation together prove θ₁ + θ₂ = 90° (orthogonal scattering).',
    svg: `
      <svg viewBox="0 0 660 270" class="w-full h-auto max-w-[660px] mx-auto select-none" role="img" aria-label="2D oblique elastic collision of equal masses scattering at 90 degrees total separation">
        <defs>
          <marker id="xi11-c5-2d-in" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c5-2d-v1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
          <marker id="xi11-c5-2d-v2" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#d97706" />
          </marker>
        </defs>

        <rect width="660" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="330" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2D Oblique Elastic Scattering (Equal Masses: θ₁ + θ₂ = 90°)</text>

        <!-- Horizontal Reference Axis -->
        <line x1="60" y1="145" x2="420" y2="145" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4" />

        <!-- Incoming Mass m1 -->
        <circle cx="96" cy="134" r="14" fill="#cffafe" stroke="#0891b2" stroke-width="2.2" />
        <text x="96" y="138" text-anchor="middle" fill="#0e7490" font-size="10.5" font-weight="800">m</text>
        <line x1="112" y1="134" x2="188" y2="134" stroke="#0284c7" stroke-width="2.6" marker-end="url(#xi11-c5-2d-in)" />
        <text x="150" y="124" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="800">u₁</text>

        <!-- Impact Point & Stationary Target m2 (at origin 220, 145) -->
        <circle cx="220" cy="145" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.2" stroke-dasharray="3 2" />
        <text x="220" y="149" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">m</text>
        <text x="202" y="176" text-anchor="end" fill="#92400e" font-size="9.5" font-weight="700">u₂ = 0 (at rest)</text>

        <!-- Scattered Mass m1 (theta1 = 35 deg upward right) -->
        <line x1="220" y1="145" x2="368" y2="56" stroke="#4f46e5" stroke-width="2.6" marker-end="url(#xi11-c5-2d-v1)" />
        <circle cx="382" cy="48" r="13" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.2" />
        <text x="382" y="52" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="800">m₁</text>
        <text x="310" y="76" fill="#3730a3" font-size="11" font-weight="800">v₁</text>

        <!-- Scattered Mass m2 (theta2 = 55 deg downward right -> perpendicular to v1!) -->
        <line x1="220" y1="145" x2="310" y2="238" stroke="#d97706" stroke-width="2.6" marker-end="url(#xi11-c5-2d-v2)" />
        <circle cx="322" cy="249" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2.2" />
        <text x="322" y="253" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">m₂</text>
        <text x="280" y="212" fill="#b45309" font-size="11" font-weight="800">v₂</text>

        <!-- Angle Arcs & Orthogonal Marker -->
        <path d="M 272 145 A 52 52 0 0 0 264.5 118.2" fill="none" stroke="#4f46e5" stroke-width="1.6" />
        <text x="282" y="133" fill="#3730a3" font-size="10.5" font-weight="800">θ₁</text>
        <path d="M 262 145 A 42 42 0 0 1 249.2 175.1" fill="none" stroke="#d97706" stroke-width="1.6" />
        <text x="268" y="169" fill="#b45309" font-size="10.5" font-weight="800">θ₂</text>

        <!-- Right-Angle Vector Proof Card -->
        <rect x="434" y="64" width="204" height="164" rx="12" fill="#ffffff" stroke="#818cf8" stroke-width="1.5" />
        <text x="536" y="88" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800">RIGHT-ANGLE PROOF</text>
        <text x="448" y="114" fill="#0f172a" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Momentum: u₁ = v₁ + v₂</text>
        <text x="448" y="136" fill="#0f172a" font-size="10.2" font-weight="600" font-family="JetBrains Mono, monospace">u₁² = v₁² + v₂² + 2(v₁·v₂)</text>
        <text x="448" y="160" fill="#0e7490" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Elastic KE: u₁² = v₁² + v₂²</text>
        <rect x="448" y="176" width="176" height="38" rx="8" fill="#ecfeff" stroke="#22d3ee" />
        <text x="536" y="193" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">⇒ v₁ · v₂ = 0</text>
        <text x="536" y="208" text-anchor="middle" fill="#0e7490" font-size="10.5" font-weight="800">θ₁ + θ₂ = 90° Always!</text>
      </svg>
    `,
  },
};

export const CLASS11_CH5_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-5-not-1',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'derivations',
    title: '5.1 Scalar (Dot) Product of Vectors & Work Done by a Constant Force',
    sourceBadge: 'NCERT Ch 5 §5.1–5.3',
    pyqTag: 'NCERT Ch 5 • Dot Product & Constant-Force Work',
    content: `
[STATEMENT]
Unlike displacement or force, **Work** and **Energy** carry pure magnitude without spatial direction. To bridge directional vectors into scalar energy transfers, we define the **Scalar (Dot) Product** of two vectors $\\vec{A}$ and $\\vec{B}$:
$$\\vec{A}\\cdot\\vec{B} = A\\,B\\cos\\theta = A_x B_x + A_y B_y + A_z B_z$$
Using this, the **Work done by a constant force** $\\vec{F}$ displacing its point of application by $\\vec{d}$ is defined as:
$$W = \\vec{F}\\cdot\\vec{d} = F\\,d\\cos\\theta \\qquad (\\text{Scalar quantity, SI Unit: } \\text{joule (J)}, \\; [M^1 L^2 T^{-2}])$$
[\/STATEMENT]

[DERIVATION]
### 1. Core Properties of the Scalar (Dot) Product
* **Commutative & Distributive:** $\\vec{A}\\cdot\\vec{B} = \\vec{B}\\cdot\\vec{A}$ and $\\vec{A}\\cdot(\\vec{B} + \\vec{C}) = \\vec{A}\\cdot\\vec{B} + \\vec{A}\\cdot\\vec{C}$.
* **Orthogonal Unit Vector Triad:**
  $$\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1, \\qquad \\hat{i}\\cdot\\hat{j} = \\hat{j}\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{i} = 0$$
* **Angle & Orthogonality Test:** $\\cos\\theta = \\dfrac{A_x B_x + A_y B_y + A_z B_z}{AB}$. If two non-zero vectors satisfy **$\\vec{A}\\cdot\\vec{B} = 0$**, they are strictly **perpendicular ($\\theta = 90^\\circ$)**.

### 2. Sign Conventions of Work ($W = Fd\\cos\\theta$)
| Work Regime | Angle $\\theta$ between $\\vec{F}$ and $\\vec{d}$ | Physical Effect on Speed | Classic NCERT Examples |
| :--- | :--- | :--- | :--- |
| **Positive Work ($W > 0$)** | $0^\\circ \\le \\theta < 90^\\circ$ ($\\cos\\theta > 0$) | Force aids motion (tends to raise KE) | Gravity acting on a falling stone; athlete pushing a block forward. |
| **Zero Work ($W = 0$)** | $\\theta = 90^\\circ$ or $d = 0$ or $F = 0$ | Force only bends path or holds load | Centripetal force in UCM; normal reaction $N$ on a flat floor; pushing a rigid wall. |
| **Negative Work ($W < 0$)** | $90^\\circ < \\theta \\le 180^\\circ$ ($\\cos\\theta < 0$) | Force opposes displacement | Kinetic friction $f_k$ sliding opposite motion; gravity on an ascending ball. |

### 3. Essential Alternate Energy Units (Board & JEE/NEET Conversions)
| Energy Unit | Symbol | Exact SI Value in Joules ($\\text{J}$) | Typical Domain |
| :--- | :--- | :--- | :--- |
| **Erg** (CGS) | $\\text{erg}$ | $1\\text{ erg} = 10^{-7}\\text{ J}$ | CGS mechanics |
| **Electron-Volt** | $\\text{eV}$ | $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$ | Atomic & Particle Physics |
| **Calorie** | $\\text{cal}$ | $1\\text{ cal} = 4.186\\text{ J}$ | Heat & Calorimetry |
| **Kilowatt-Hour** | $\\text{kWh}$ | $1\\text{ kWh} = 3.6 \\times 10^{6}\\text{ J}$ | Household Electrical Energy |
[\/DERIVATION]

[RESULT]
$$W = \\vec{F}\\cdot\\vec{d} = (F\\cos\\theta)\\,d = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z \\qquad (1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ kg}\\cdot\\text{m}^2\\text{ s}^{-2})$$

**Common Misconception Guard:** A coolie carrying a heavy suitcase horizontally on a level platform performs **zero mechanical work against gravity** ($\\theta = 90^\\circ$), even though muscular effort fatigues the body!
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-not-2',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'derivations',
    title: '5.2 Work Done by a Variable Force & The Work–Energy Theorem',
    sourceBadge: 'NCERT Ch 5 §5.4–5.6',
    pyqTag: 'NCERT Ch 5 • Variable Force & Work–Energy Theorem',
    content: `
[STATEMENT]
Most real forces (spring tension, rocket thrust, variable air drag) change continuously with position $x$. Dividing displacement $[x_i, x_f]$ into infinitesimal steps $dx$ gives:
$$W = \\lim_{\\Delta x \\to 0} \\sum_{x_i}^{x_f} F(x)\\,\\Delta x = \\int_{x_i}^{x_f} F(x)\\,dx = \\text{Signed Area under } F(x)\\text{–}x \\text{ Curve}$$
And **The Work–Energy Theorem** proves that the net work done by all forces equals the exact change in kinetic energy:
$$W_{\\text{net}} = \\Delta K = K_f - K_i = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m v_i^2$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH5_VARIABLE_WORK_FX]

### 1. Step-by-Step Calculus Proof for a Variable Force
Consider a particle of constant mass $m$ moving in 1D under a varying net force $F(x)$.
1. Start from **Kinetic Energy** $K = \\frac{1}{2}mv^2$ and differentiate both sides with respect to time $t$:
   $$\\frac{dK}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}m v^2\\right) = \\frac{1}{2}m(2v)\\frac{dv}{dt} = m\\,a\\,v$$
2. Apply Newton's Second Law ($ma = F$) and substitute $v = \\frac{dx}{dt}$:
   $$\\frac{dK}{dt} = F\\,\\frac{dx}{dt} \\implies dK = F(x)\\,dx$$
3. Integrate from initial state $(x_i, K_i)$ to final state $(x_f, K_f)$:
   $$\\int_{K_i}^{K_f} dK = \\int_{x_i}^{x_f} F(x)\\,dx \\implies K_f - K_i = W_{\\text{net}}$$

### 2. General Vector Extension in 3D
$$\\vec{F}\\cdot d\\vec{r} = m\\frac{d\\vec{v}}{dt}\\cdot\\vec{v}\\,dt = d\\left(\\frac{1}{2}m\\vec{v}\\cdot\\vec{v}\\right) = d\\left(\\frac{1}{2}mv^2\\right) \\implies W_{\\text{net}} = \\int \\vec{F}\\cdot d\\vec{r} = \\Delta K$$

<details class="flux-derivation-box" id="deriv-ch5-work-energy-variable">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Work–Energy Theorem for Variable Force)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 500 265" class="flux-deriv-svg" role="img" aria-label="Force versus position F(x) curve from xi to xf with shaded elemental strip dx and work area dW = F(x) dx">
<defs>
<marker id="deriv-ch5-work-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<linearGradient id="deriv-ch5-work-grad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0284c7" stop-opacity="0.22" /><stop offset="100%" stop-color="#0284c7" stop-opacity="0.05" /></linearGradient>
</defs>
<rect x="6" y="6" width="488" height="253" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="260" y="24" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Variable Force Work Area &amp; Elemental Strip dW = F(x) dx</text>
<path d="M115 215 L115 120.0 L120 115.3 L125 110.7 L130 106.3 L135 102.1 L140 98.0 L145 94.1 L150 90.5 L155 87.0 L160 83.8 L165 80.8 L170 78.1 L175 75.6 L180 73.4 L185 71.5 L190 69.8 L195 68.4 L200 67.2 L205 66.3 L210 65.7 L215 65.3 L220 65.1 L225 65.2 L230 65.6 L235 66.1 L240 66.9 L245 67.9 L250 69.1 L255 70.5 L260 72.0 L265 73.7 L270 75.5 L275 77.5 L280 79.6 L285 81.8 L290 84.0 L295 86.4 L300 88.8 L305 91.3 L310 93.8 L315 96.3 L320 98.9 L325 101.5 L330 104.0 L335 106.6 L340 109.1 L345 111.6 L350 114.1 L355 116.5 L360 118.9 L365 121.3 L370 123.6 L375 125.8 L380 128.1 L385 130.2 L390 132.4 L395 134.4 L400 136.5 L405 138.5 L405 215 Z" fill="url(#deriv-ch5-work-grad)" />
<rect x="252" y="72.2" width="16" height="142.8" fill="#f59e0b" fill-opacity="0.32" class="ds-amber-s" stroke-width="1.8" />
<line x1="115" y1="120" x2="115" y2="215" class="ds-sky-s" stroke-width="1.6" stroke-dasharray="4 3" />
<line x1="405" y1="138.5" x2="405" y2="215" class="ds-sky-s" stroke-width="1.6" stroke-dasharray="4 3" />
<line x1="72" y1="72.2" x2="252" y2="72.2" class="ds-grid" stroke-width="1.3" stroke-dasharray="4 3" />
<line x1="72" y1="215" x2="462" y2="215" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch5-work-arrow-axis)" />
<line x1="72" y1="215" x2="72" y2="42" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch5-work-arrow-axis)" />
<path d="M95 139.8 L105 129.7 L115 120.0 L125 110.7 L135 102.1 L145 94.1 L155 87.0 L165 80.8 L175 75.6 L185 71.5 L195 68.4 L205 66.3 L215 65.3 L225 65.2 L235 66.1 L245 67.9 L255 70.5 L265 73.7 L275 77.5 L285 81.8 L295 86.4 L305 91.3 L315 96.3 L325 101.5 L335 106.6 L345 111.6 L355 116.5 L365 121.3 L375 125.8 L385 130.2 L395 134.4 L405 138.5 L415 142.4 L425 146.2" fill="none" class="ds-sky-s" stroke-width="2.7" stroke-linecap="round" />
<text x="64" y="42" text-anchor="end" font-size="11" font-weight="800" class="ds-muted">F(x)</text>
<text x="65" y="76" text-anchor="end" font-size="10.5" font-weight="700" class="ds-amber-f">F(x)</text>
<text x="58" y="229" text-anchor="end" font-size="11" font-weight="700" class="ds-muted">O</text>
<text x="115" y="232" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">x<tspan dy="2.5" font-size="8.5">i</tspan></text>
<text x="260" y="232" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-amber-f">x</text>
<text x="405" y="232" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">x<tspan dy="2.5" font-size="8.5">f</tspan></text>
<text x="468" y="219" font-size="11" font-weight="700" class="ds-muted">x</text>
<path d="M 252 241 L 252 246 L 268 246 L 268 241" fill="none" class="ds-amber-s" stroke-width="1.4" />
<text x="260" y="257" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-amber-f">dx</text>
<line x1="274" y1="62" x2="262" y2="95" class="ds-amber-s" stroke-width="1.4" stroke-dasharray="3 2" />
<text x="280" y="59" font-size="11" font-weight="800" class="ds-amber-f ds-label">dW = F(x) dx</text>
<text x="180" y="160" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f ds-label">Area = W = ∫ F(x) dx</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Write instantaneous kinetic energy ($K$):</strong> For a body of constant mass $m$ moving at speed $v$:
$$K = \\frac{1}{2}m\\,v^2$$</li>
<li><strong>Differentiate $K$ with respect to time $t$</strong> <span class="flux-deriv-note">(applying the chain rule $\\frac{d}{dt}(v^2) = 2v\\frac{dv}{dt}$):</span>
$$\\frac{dK}{dt} = \\frac{d}{dt}\\!\\left(\\frac{1}{2}m v^2\\right) = \\frac{1}{2}m\\left(2v\\frac{dv}{dt}\\right) = m\\frac{dv}{dt}\\cdot v = m a\\cdot v$$</li>
<li><strong>Substitute Newton's 2nd Law ($F = ma$) and instantaneous velocity ($v = \\dfrac{dx}{dt}$):</strong>
$$\\frac{dK}{dt} = F\\,\\frac{dx}{dt} \\implies dK = F(x)\\,dx$$
<span class="flux-deriv-note">(multiplying both sides by $dt$).</span></li>
<li><strong>Integrate both sides</strong> from initial state $(x_i, K_i)$ to final state $(x_f, K_f)$:
$$\\int_{K_i}^{K_f} dK = \\int_{x_i}^{x_f} F(x)\\,dx$$</li>
<li><strong>Evaluate the LHS definite integral and identify RHS as total work $W = \\int_{x_i}^{x_f} F(x)\\,dx$:</strong>
$$[K]_{K_i}^{K_f} = W \\implies K_f - K_i = W \\qquad \\left(\\text{i.e., } \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2 = W\\right)$$</li>
</ol>
</div>
</details>
[\/DERIVATION]

[RESULT]
$$W_{\\text{net}} = W_{\\text{conservative}} + W_{\\text{non-conservative}} + W_{\\text{external}} = \\Delta K = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m v_i^2$$

**Board Tip:** Never drop friction or applied pushes when applying the Work–Energy Theorem! Unlike Conservation of Mechanical Energy (which fails when friction acts), **$W_{\\text{net}} = \\Delta K$ holds universally for EVERY force** — conservative, non-conservative, constant, or variable — in any inertial frame!
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-not-3',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'derivations',
    title: '5.3 Conservative Forces, Potential Energy & Vertical Circular Motion',
    sourceBadge: 'NCERT Ch 5 §5.7–5.8',
    pyqTag: 'NCERT Ch 5 • Potential Energy & Vertical Loop',
    content: `
[STATEMENT]
A force is **Conservative** if work done by it depends strictly on initial and final positions and is completely independent of the path taken (yielding zero work over any closed loop: $\\oint \\vec{F}\\cdot d\\vec{r} = 0$). Only conservative forces possess an associated **Potential Energy $V(x)$**:
$$\\Delta V = -W_{\\text{conservative}} = -\\int_{x_i}^{x_f} F_c(x)\\,dx \\iff F_c(x) = -\\frac{dV}{dx}$$
When **only conservative forces do work**, total Mechanical Energy remains invariant:
$$E = K + V = \\text{constant}$$
[\/STATEMENT]

[DERIVATION]
### 1. Conservative vs. Non-Conservative Forces
| Property | Conservative Forces | Non-Conservative Forces |
| :--- | :--- | :--- |
| **Path Dependence** | Path-independent (depends only on endpoints) | Strictly path-dependent |
| **Closed-Loop Work** | $\\oint \\vec{F}\\cdot d\\vec{r} = 0$ | $\\oint \\vec{F}\\cdot d\\vec{r} \\ne 0$ |
| **Potential Energy ($V$)** | Well-defined ($V = mgh$, $\\frac{1}{2}kx^2$, $-GMm/r$) | Cannot define potential energy |
| **Mechanical Energy $E$** | Strictly conserved ($\\Delta K + \\Delta V = 0$) | Dissipated into heat/sound ($\\Delta E = W_{nc}$) |
| **Examples** | Gravity, Elastic spring force, Electrostatic force | Kinetic friction, Viscous fluid drag, Air resistance |

### 2. Equilibrium Stability from Potential Energy Curves $V(x)$
Since $F(x) = -\\frac{dV}{dx}$, equilibrium occurs wherever slope $\\frac{dV}{dx} = 0$:
* **Stable Equilibrium:** At a **local minimum** of $V(x)$ where $\\frac{d^2V}{dx^2} > 0$ — slight displacement generates a restoring force pushing back toward equilibrium (e.g., bottom of a bowl).
* **Unstable Equilibrium:** At a **local maximum** of $V(x)$ where $\\frac{d^2V}{dx^2} < 0$ — slight displacement accelerates the particle away (e.g., ball balanced atop a dome).
* **Neutral Equilibrium:** Along a **flat plateau** where $\\frac{dV}{dx} = 0$ over an interval ($\\frac{d^2V}{dx^2} = 0$, e.g., ball on a horizontal table).

### 3. Vertical Circular Motion (NCERT Example 5.7 Proof)
[DIAGRAM:XI11_CH5_VERTICAL_CIRCLE]

Consider a small bob of mass $m$ whirled in a vertical circle of radius $L$ tied to a light string (taking reference height $h = 0$ at lowest point $A$):
1. **Highest Point $C$ ($h_C = 2L$):** Both gravity $mg$ and tension $T_C$ pull downward toward center $O$:
   $$T_C + mg = \\frac{m v_C^2}{L}$$
   The string stays taut only if $T_C \\ge 0$. At the critical minimum speed ($T_C = 0$), weight alone supplies centripetal acceleration:
   $$mg = \\frac{m v_C^2}{L} \\implies v_{C,\\min} = \\sqrt{gL}$$
2. **Lowest Point $A$ ($h_A = 0$):** Mechanical energy conservation from $A$ to $C$ gives:
   $$\\frac{1}{2}m v_A^2 + 0 = \\frac{1}{2}m v_C^2 + mg(2L) \\implies v_A^2 = gL + 4gL = 5gL \\implies v_{A,\\min} = \\sqrt{5gL}$$
   Since $T_A - mg = \\frac{m v_A^2}{L} = 5mg$, string tension at the bottom reaches **$T_A = 6mg$** (proving $T_A - T_C = 6mg$ for *any* vertical circle!).
3. **Horizontal Midpoint $B$ ($h_B = L$):** Energy conservation gives $\\frac{1}{2}m v_B^2 + mgL = \\frac{5}{2}mgL \\implies \\mathbf{v_{B,\\min} = \\sqrt{3gL}}$ and **$T_B = 3mg$**.

<details class="flux-derivation-box" id="deriv-ch5-vertical-circle">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Vertical Circular Motion: Critical Speeds &amp; T_L − T_H = 6mg)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 520 295" class="flux-deriv-svg" role="img" aria-label="Vertical circular loop of radius R centred at O showing lowest point L (h=0), midpoint M (h=R), and highest point H (h=2R) with tension T and weight mg vectors">
<defs>
<marker id="deriv-ch5-vcircle-arrow-t" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch5-vcircle-arrow-mg" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch5-vcircle-arrow-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
</defs>
<rect x="6" y="6" width="508" height="283" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="260" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Critical Vertical Circular Loop (Radius R, Mass m)</text>
<line x1="92" y1="62" x2="220" y2="62" class="ds-grid" stroke-width="1.3" stroke-dasharray="4 3" />
<line x1="92" y1="148" x2="310" y2="148" class="ds-grid" stroke-width="1.3" stroke-dasharray="4 3" />
<line x1="65" y1="234" x2="220" y2="234" class="ds-axis" stroke-width="1.5" stroke-dasharray="5 3" />
<line x1="96" y1="62" x2="96" y2="234" class="ds-amber-s" stroke-width="1.4" />
<text x="88" y="66" text-anchor="end" font-size="11" font-weight="800" class="ds-amber-f">h = 2R</text>
<text x="88" y="152" text-anchor="end" font-size="11" font-weight="800" class="ds-amber-f">h = R</text>
<text x="88" y="238" text-anchor="end" font-size="11" font-weight="800" class="ds-amber-f">h = 0</text>
<circle cx="225" cy="148" r="86" fill="none" class="ds-axis" stroke-width="2" stroke-dasharray="5 4" />
<circle cx="225" cy="148" r="3.5" class="ds-ink" />
<text x="216" y="143" text-anchor="end" font-size="11.5" font-weight="800" class="ds-ink">O</text>
<line x1="225" y1="148" x2="225" y2="62" class="ds-axis" stroke-width="1.5" />
<line x1="225" y1="148" x2="311" y2="148" class="ds-axis" stroke-width="1.5" />
<line x1="225" y1="148" x2="225" y2="234" class="ds-axis" stroke-width="1.5" />
<text x="268" y="143" text-anchor="middle" font-size="11" font-weight="700" class="ds-muted">R</text>
<line x1="221" y1="62" x2="221" y2="104" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch5-vcircle-arrow-t)" />
<line x1="229" y1="62" x2="229" y2="104" class="ds-rose-s" stroke-width="2.4" marker-end="url(#deriv-ch5-vcircle-arrow-mg)" />
<line x1="225" y1="62" x2="170" y2="62" class="ds-emerald-s" stroke-width="2.5" marker-end="url(#deriv-ch5-vcircle-arrow-v)" />
<circle cx="225" cy="62" r="6" class="ds-block" stroke-width="2" />
<text x="225" y="48" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">H (Highest)</text>
<text x="212" y="106" text-anchor="end" font-size="10.5" font-weight="800" class="ds-sky-f ds-label">T<tspan dy="2" font-size="8">H</tspan></text>
<text x="237" y="106" text-anchor="start" font-size="10.5" font-weight="800" class="ds-rose-f ds-label">mg</text>
<text x="166" y="54" text-anchor="end" font-size="10.5" font-weight="800" class="ds-emerald-f">v<tspan dy="2" font-size="8">H</tspan><tspan dy="-2"> = √(gR)</tspan></text>
<line x1="311" y1="148" x2="268" y2="148" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch5-vcircle-arrow-t)" />
<line x1="311" y1="148" x2="311" y2="192" class="ds-rose-s" stroke-width="2.4" marker-end="url(#deriv-ch5-vcircle-arrow-mg)" />
<line x1="311" y1="148" x2="311" y2="96" class="ds-emerald-s" stroke-width="2.5" marker-end="url(#deriv-ch5-vcircle-arrow-v)" />
<circle cx="311" cy="148" r="6" class="ds-block" stroke-width="2" />
<text x="322" y="148" font-size="11.5" font-weight="800" class="ds-ink">M (Midpoint)</text>
<text x="280" y="162" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f ds-label">T<tspan dy="2" font-size="8">M</tspan></text>
<text x="320" y="192" font-size="10.5" font-weight="800" class="ds-rose-f">mg</text>
<text x="321" y="96" font-size="10.5" font-weight="800" class="ds-emerald-f">v<tspan dy="2" font-size="8">M</tspan><tspan dy="-2"> = √(3gR)</tspan></text>
<line x1="225" y1="234" x2="225" y2="180" class="ds-sky-s" stroke-width="2.6" marker-end="url(#deriv-ch5-vcircle-arrow-t)" />
<line x1="225" y1="234" x2="225" y2="274" class="ds-rose-s" stroke-width="2.4" marker-end="url(#deriv-ch5-vcircle-arrow-mg)" />
<line x1="225" y1="234" x2="288" y2="234" class="ds-emerald-s" stroke-width="2.5" marker-end="url(#deriv-ch5-vcircle-arrow-v)" />
<circle cx="225" cy="234" r="6" class="ds-block" stroke-width="2" />
<text x="208" y="253" text-anchor="end" font-size="11.5" font-weight="800" class="ds-ink">L (Lowest)</text>
<text x="234" y="188" font-size="10.5" font-weight="800" class="ds-sky-f ds-label">T<tspan dy="2" font-size="8">L</tspan></text>
<text x="235" y="276" font-size="10.5" font-weight="800" class="ds-rose-f">mg</text>
<text x="295" y="238" font-size="10.5" font-weight="800" class="ds-emerald-f">v<tspan dy="2" font-size="8">L</tspan><tspan dy="-2"> = √(5gR)</tspan></text>
<rect x="358" y="206" width="144" height="38" rx="8" class="ds-panel" stroke-width="1.2" />
<text x="430" y="229" text-anchor="middle" font-size="11" font-weight="800" class="ds-indigo-f">T<tspan dy="2" font-size="8">L</tspan><tspan dy="-2"> − T</tspan><tspan dy="2" font-size="8">H</tspan><tspan dy="-2"> = 6mg</tspan></text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Radial force equation at highest point $H$:</strong> Both tension $T_H$ and weight $mg$ point downward toward $O$:
$$T_H + mg = \\frac{m v_H^2}{R} \\implies T_H = \\frac{m v_H^2}{R} - mg \\qquad \\text{--- (1)}$$</li>
<li><strong>Condition to just complete the circular loop:</strong> String must remain taut ($T_H \\ge 0$), so critical minimum occurs at $T_H = 0$:
$$0 + mg = \\frac{m v_{H,\\min}^2}{R} \\implies v_{H,\\min}^2 = gR \\implies v_{H,\\min} = \\sqrt{gR}$$</li>
<li><strong>Apply Mechanical Energy Conservation between $L$ ($h = 0$) and $H$ ($h = 2R$):</strong>
$$\\frac{1}{2}m v_L^2 + 0 = \\frac{1}{2}m v_H^2 + mg(2R)$$
<span class="flux-deriv-note">(multiplying every term by $2/m$):</span>
$$v_L^2 = v_H^2 + 4gR \\qquad \\text{--- (2)}$$</li>
<li><strong>Find minimum speed at lowest point $L$:</strong> Substitute $v_{H,\\min}^2 = gR$ into Eq. (2):
$$v_{L,\\min}^2 = gR + 4gR = 5gR \\implies v_{L,\\min} = \\sqrt{5gR}$$</li>
<li><strong>Find minimum speed at horizontal midpoint $M$ ($h = R$):</strong> Equate total mechanical energy at $L$ and $M$:
$$\\frac{1}{2}m v_{L,\\min}^2 = \\frac{1}{2}m v_{M,\\min}^2 + mgR \\implies v_{M,\\min}^2 = v_{L,\\min}^2 - 2gR = 5gR - 2gR = 3gR \\implies v_{M,\\min} = \\sqrt{3gR}$$</li>
<li><strong>Prove universal Tension Difference ($T_L - T_H = 6mg$):</strong> At lowest point $L$, inward radial force gives $T_L - mg = \\frac{m v_L^2}{R} \\implies T_L = \\frac{m v_L^2}{R} + mg$ --- (3). Subtract Eq. (1) from Eq. (3):
$$T_L - T_H = \\left(\\frac{m v_L^2}{R} + mg\\right) - \\left(\\frac{m v_H^2}{R} - mg\\right) = \\frac{m}{R}(v_L^2 - v_H^2) + 2mg$$
<span class="flux-deriv-note">(substituting $v_L^2 - v_H^2 = 4gR$ directly from Eq. (2)):</span>
$$T_L - T_H = \\frac{m}{R}(4gR) + 2mg = 4mg + 2mg = 6mg$$</li>
</ol>
</div>
</details>
[\/DERIVATION]

[RESULT]
$$F(x) = -\\frac{dV}{dx} \\qquad v_A = \\sqrt{5gL}, \\; v_B = \\sqrt{3gL}, \\; v_C = \\sqrt{gL} \\qquad T_A - T_C = 6mg$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-not-4',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'derivations',
    title: "5.4 Potential Energy of a Spring & Hooke's Law Dynamics",
    sourceBadge: 'NCERT Ch 5 §5.9',
    pyqTag: 'NCERT Ch 5 • Spring Force & Elastic Potential Energy',
    content: `
[STATEMENT]
When a light, ideal spring fixed at one end is stretched or compressed by displacement $x$ from its natural relaxed length ($x = 0$), it obeys **Hooke's Law**, exerting a restoring force strictly proportional and opposite to $x$:
$$F_s = -k\\,x \\qquad (k = \\text{Spring constant / stiffness in } \\text{N m}^{-1}, \\; [M^1 L^0 T^{-2}])$$
Stiffer springs possess larger $k$. Integrating this variable restoring force proves that a deformed spring stores **Elastic Potential Energy**:
$$V(x) = \\frac{1}{2}k\\,x^2$$
[\/STATEMENT]

[DERIVATION]
### 1. Integral Derivation of Spring Work & Potential Energy
When a block moves from $x = 0$ to arbitrary extension or compression $x$, spring force $F_s = -kx'$ always opposes outward deformation:
$$W_s = \\int_0^x F_s\\,dx' = -\\int_0^x k\\,x'\\,dx' = -k\\left[\\frac{x'^2}{2}\\right]_0^x = -\\frac{1}{2}k\\,x^2$$
Because spring force is purely conservative ($\\Delta V = -W_s$), elastic potential energy is strictly **non-negative** for both extension ($x > 0$) and compression ($x < 0$):
$$V(x) = \\frac{1}{2}k\\,x^2 \\ge 0$$
* For displacement between arbitrary points $x_i$ and $x_f$, work done by the spring is $W_s = \\frac{1}{2}kx_i^2 - \\frac{1}{2}kx_f^2$, which vanishes cleanly over any closed cycle ($x_i = x_f$).

<details class="flux-derivation-box" id="deriv-ch5-spring-pe">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Elastic Potential Energy U = ½ k x²)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 255" class="flux-deriv-svg" role="img" aria-label="Dual schematic showing spring equilibrium x=0 vs stretched x_m with restoring force Fs=-kx and external pull F_ext=+kx alongside F_ext versus x triangle area equal to 1/2 k x_m squared">
<defs>
<marker id="deriv-ch5-spr-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch5-spr-arrow-fs" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch5-spr-arrow-fe" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="243" rx="12" class="ds-bg" stroke-width="1.4" />
<rect x="14" y="14" width="254" height="227" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="276" y="14" width="250" height="227" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="141" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Spring–Block Physical States</text>
<text x="401" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Force–Extension Graph (Area = U)</text>
<line x1="32" y1="54" x2="32" y2="196" class="ds-ink-s" stroke-width="2.5" />
<line x1="32" y1="92" x2="256" y2="92" class="ds-grid" stroke-width="1.2" />
<line x1="32" y1="180" x2="256" y2="180" class="ds-grid" stroke-width="1.2" />
<line x1="117" y1="54" x2="117" y2="210" class="ds-sky-s" stroke-width="1.4" stroke-dasharray="4 3" />
<line x1="195" y1="142" x2="195" y2="210" class="ds-amber-s" stroke-width="1.4" stroke-dasharray="4 3" />
<path d="M32 74 L44 74 L45.9 67 L49.8 81 L53.6 67 L57.4 81 L61.3 67 L65.1 81 L68.9 67 L72.8 81 L76.6 67 L80.4 81 L84.3 67 L88.1 81 L90 74 L102 74" fill="none" class="ds-axis" stroke-width="2" stroke-linejoin="round" />
<rect x="102" y="58" width="30" height="32" rx="4" class="ds-block" stroke-width="1.8" />
<text x="117" y="78" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m</text>
<text x="144" y="68" font-size="10" font-weight="700" class="ds-muted">Relaxed (x = 0)</text>
<path d="M32 162 L44 162 L49.1 155 L59.3 169 L69.4 155 L79.6 169 L89.8 155 L99.9 169 L110.1 155 L120.3 169 L130.4 155 L140.6 169 L150.8 155 L160.9 169 L166 162 L178 162" fill="none" class="ds-axis" stroke-width="2" stroke-linejoin="round" />
<rect x="178" y="146" width="34" height="32" rx="4" class="ds-block" stroke-width="1.8" />
<text x="195" y="166" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m</text>
<line x1="178" y1="162" x2="128" y2="162" class="ds-rose-s" stroke-width="2.4" marker-end="url(#deriv-ch5-spr-arrow-fs)" />
<text x="153" y="140" text-anchor="middle" font-size="10" font-weight="800" class="ds-rose-f ds-label">F<tspan dy="2" font-size="7.5">s</tspan><tspan dy="-2"> = −kx</tspan></text>
<line x1="212" y1="162" x2="255" y2="162" class="ds-emerald-s" stroke-width="2.4" marker-end="url(#deriv-ch5-spr-arrow-fe)" />
<text x="236" y="140" text-anchor="middle" font-size="10" font-weight="800" class="ds-emerald-f ds-label">F<tspan dy="2" font-size="7.5">ext</tspan><tspan dy="-2"> = kx</tspan></text>
<path d="M 117 196 L 117 204 L 195 204 L 195 196" fill="none" class="ds-amber-s" stroke-width="1.4" />
<text x="117" y="224" text-anchor="middle" font-size="10" font-weight="700" class="ds-sky-f">0</text>
<text x="195" y="224" text-anchor="middle" font-size="10" font-weight="800" class="ds-amber-f">+x<tspan dy="2" font-size="7.5">m</tspan></text>
<text x="156" y="218" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-amber-f">x</text>
<polygon points="318,195 468,195 468,78" fill="#10b981" fill-opacity="0.2" />
<line x1="318" y1="195" x2="506" y2="195" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch5-spr-arrow-axis)" />
<line x1="318" y1="195" x2="318" y2="54" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch5-spr-arrow-axis)" />
<line x1="468" y1="78" x2="468" y2="195" class="ds-grid" stroke-width="1.4" stroke-dasharray="4 3" />
<line x1="318" y1="78" x2="468" y2="78" class="ds-grid" stroke-width="1.3" stroke-dasharray="4 3" />
<line x1="318" y1="195" x2="468" y2="78" class="ds-emerald-s" stroke-width="2.6" stroke-linecap="round" />
<text x="311" y="56" text-anchor="end" font-size="10.5" font-weight="800" class="ds-emerald-f">F<tspan dy="2" font-size="7.5">ext</tspan></text>
<text x="312" y="82" text-anchor="end" font-size="10" font-weight="700" class="ds-ink">kx<tspan dy="2" font-size="7.5">m</tspan></text>
<text x="312" y="209" text-anchor="end" font-size="10" font-weight="700" class="ds-muted">0</text>
<text x="468" y="211" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">x<tspan dy="2" font-size="7.5">m</tspan></text>
<text x="511" y="199" font-size="10.5" font-weight="700" class="ds-muted">x</text>
<text x="424" y="170" text-anchor="middle" font-size="11" font-weight="800" class="ds-emerald-f ds-label">Area = ½ k x<tspan dy="2" font-size="8">m</tspan><tspan dy="-5" font-size="8">2</tspan></text>
<text x="401" y="230" text-anchor="middle" font-size="10" font-weight="800" class="ds-rose-f">W<tspan dy="2" font-size="7.5">s</tspan><tspan dy="-2"> = −Area   ⇒   U = −W</tspan><tspan dy="2" font-size="7.5">s</tspan><tspan dy="-2"> = +½kx</tspan><tspan dy="2" font-size="7.5">m</tspan><tspan dy="-5" font-size="7.5">2</tspan></text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>State Hooke's restoring force:</strong> When deformed by displacement $x$ from natural length ($x = 0$), the spring pulls back with restoring force:
$$F_s = -k\\,x$$</li>
<li><strong>Write elementary work done *by* the spring force for small outward displacement $dx$:</strong>
$$dW_s = F_s\\,dx = -k\\,x\\,dx$$</li>
<li><strong>Integrate from relaxed state ($x = 0$) to final extension/compression ($x = x_m$):</strong>
$$W_s = \\int_0^{x_m} (-kx)\\,dx = -k\\int_0^{x_m} x\\,dx$$</li>
<li><strong>Evaluate the definite power integral $\\int x\\,dx = \\frac{x^2}{2}$ between limits $0$ and $x_m$:</strong>
$$W_s = -k\\left[\\frac{x^2}{2}\\right]_0^{x_m} = -k\\left(\\frac{x_m^2}{2} - 0\\right) = -\\frac{1}{2}k\\,x_m^2$$
<span class="flux-deriv-note">(negative because spring restoring force opposes outward pull).</span></li>
<li><strong>Apply conservative potential energy definition ($\\Delta U = -W_{\\text{conservative}}$ with $U(0) = 0$):</strong>
$$U(x_m) - U(0) = -W_s \\implies U(x_m) = -\\left(-\\frac{1}{2}k\\,x_m^2\\right) = +\\frac{1}{2}k\\,x_m^2$$</li>
</ol>
</div>
</details>

### 2. Mechanical Energy Conservation in a Horizontal Spring–Block System
On a frictionless track, total mechanical energy $E = K + V$ stays constant across oscillation limits $-x_m \\le x \\le +x_m$:
$$E = \\frac{1}{2}m\\,v^2 + \\frac{1}{2}k\\,x^2 = \\frac{1}{2}k\\,x_m^2$$
* **At Turning Points ($x = \\pm x_m$):** Kinetic energy $K = 0$ ($v = 0$); energy is $100\\%$ elastic PE ($E = \\frac{1}{2}kx_m^2$).
* **At Equilibrium ($x = 0$):** Elastic PE drops to $0$; kinetic energy peaks ($v_{\\max} = x_m\\sqrt{\\frac{k}{m}}$).
* **Real Rough Track ($\\mu_k > 0$):** Friction performs continuous negative work $W_f < 0$, converting mechanical energy $E$ steadily into thermal energy until the block settles inside the static friction zone!
[\/DERIVATION]

[RESULT]
$$F_s = -k\\,x \\qquad V(x) = \\frac{1}{2}k\\,x^2 \\qquad \\frac{1}{2}m v^2 + \\frac{1}{2}k x^2 = \\frac{1}{2}k x_m^2 \\implies v_{\\max} = x_m\\sqrt{\\frac{k}{m}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-not-5',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'derivations',
    title: '5.5 Power: Average, Instantaneous Power & Constant-Power Motion',
    sourceBadge: 'NCERT Ch 5 §5.10',
    pyqTag: 'NCERT Ch 5 • P = F·v & Constant Power',
    content: `
[STATEMENT]
Engineering ratings care not just *how much* work is done, but *how fast* energy transfers. **Power** measures the time rate of doing work (scalar quantity):
* **Average Power:** $P_{\\text{av}} = \\dfrac{W}{t}$
* **Instantaneous Power:**
$$P = \\frac{dW}{dt} = \\vec{F}\\cdot\\frac{d\\vec{r}}{dt} = \\vec{F}\\cdot\\vec{v} = F\\,v\\cos\\theta$$
SI unit is the **watt ($\\text{W}$)**: $1\\text{ W} = 1\\text{ J s}^{-1}$, Dimensions **$[M^1 L^2 T^{-3}]$**, with mechanical rating **$1\\text{ horsepower (hp)} = 746\\text{ W}$**.
[\/STATEMENT]

[DERIVATION]
### 1. Deriving $P = \\vec{F}\\cdot\\vec{v}$
Over an infinitesimal time interval $dt$, force $\\vec{F}$ displaces a body by $d\\vec{r} = \\vec{v}\\,dt$, performing work $dW = \\vec{F}\\cdot d\\vec{r}$:
$$P = \\frac{dW}{dt} = \\frac{\\vec{F}\\cdot d\\vec{r}}{dt} = \\vec{F}\\cdot\\vec{v}$$
* Notice: A **kilowatt-hour ($\\text{kWh}$)** is power $\\times$ time ($1\\text{ kW} \\times 3600\\text{ s} = 3.6\\times 10^6\\text{ J}$), making $\\text{kWh}$ strictly a **unit of ENERGY**, NEVER power!

### 2. Motion Under Constant Power $P$ (High-Yield JEE/NEET Scaling)
Suppose an engine accelerates a mass $m$ from rest ($v = 0$ at $t = 0$) at constant delivered power $P$:
1. Integrate $P = Fv = m\\,v\\frac{dv}{dt}$:
   $$\\int_0^v v'\\,dv' = \\int_0^t \\frac{P}{m}\\,dt' \\implies \\frac{v^2}{2} = \\frac{P t}{m} \\implies \\mathbf{v(t) = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}}$$
2. Integrate $v(t) = \\frac{dx}{dt}$ once more to obtain displacement:
   $$x(t) = \\sqrt{\\frac{2P}{m}}\\int_0^t t'^{1/2}\\,dt' = \\mathbf{\\sqrt{\\frac{8P}{9m}}\\,t^{3/2} \\propto t^{3/2}}$$
3. Force decreases inversely as speed grows: $F = \\frac{P}{v} \\propto t^{-1/2}$.
[\/DERIVATION]

[RESULT]
$$P = \\vec{F}\\cdot\\vec{v} \\qquad 1\\text{ hp} = 746\\text{ W} \\qquad P = \\text{const (from rest)} \\implies v \\propto t^{1/2}, \\; x \\propto t^{3/2}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-not-6',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'derivations',
    title: '5.6 Collisions: Elastic, Inelastic (1D & 2D) & Coefficient of Restitution',
    sourceBadge: 'NCERT Ch 5 §5.11',
    pyqTag: 'NCERT Ch 5 • Momentum & Energy in Collisions',
    content: `
[STATEMENT]
During a brief impact between colliding bodies, huge internal impulse forces dwarf weak external forces like gravity. Hence for every isolated system, **Total Linear Momentum is ALWAYS conserved** regardless of elasticity:
$$\\vec{p}_{\\text{initial}} = \\vec{p}_{\\text{final}} \\qquad (\\text{Holds for ALL collisions!})$$
By contrast, **Kinetic Energy** distinguishes collision types via the **Coefficient of Restitution ($e$)**:
$$e = \\frac{\\text{Relative velocity of separation}}{\\text{Relative velocity of approach}} = \\frac{v_2 - v_1}{u_1 - u_2} \\qquad (\\text{Dimensionless } [M^0 L^0 T^0])$$
* **$e = 1$ (Elastic):** Total KE strictly conserved ($K_f = K_i$).
* **$0 < e < 1$ (Inelastic):** Partial KE converted into heat/sound/deformation ($K_f < K_i$).
* **$e = 0$ (Completely Inelastic):** Colliding bodies **stick together** ($v_1 = v_2 = v_f$); fractional KE loss is maximum.
[\/STATEMENT]

[DERIVATION]
### 1. Completely Inelastic 1D Collision ($e = 0$)
1. Momentum conservation yields the common final speed $v_f$:
   $$m_1 u_1 + m_2 u_2 = (m_1 + m_2)v_f \\implies v_f = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$$
2. Exact kinetic energy dissipated into heat/deformation simplifies algebraically to:
   $$\\Delta K = K_i - K_f = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2$$
   * For a **stationary target ($u_2 = 0$)**, $v_f = \\frac{m_1 u_1}{m_1 + m_2}$ and fractional KE lost equals $\\frac{\\Delta K}{K_i} = \\mathbf{\\frac{m_2}{m_1 + m_2}}$.

### 2. Complete Derivation: 1D Head-On Elastic Collision ($e = 1$)
Simultaneous conservation of momentum and KE gives:
$$m_1(u_1 - v_1) = m_2(v_2 - u_2) \\quad \\text{and} \\quad m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)$$
Dividing the KE difference equation by momentum gives $u_1 + v_1 = v_2 + u_2 \\implies v_2 - v_1 = u_1 - u_2$ ($e = 1$). Solving both linear equations yields:
$$v_1 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)u_1 + \\left(\\frac{2m_2}{m_1 + m_2}\\right)u_2, \\qquad v_2 = \\left(\\frac{2m_1}{m_1 + m_2}\\right)u_1 + \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)u_2$$

<details class="flux-derivation-box" id="deriv-ch5-elastic-collision-1d">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (1D Elastic Velocities &amp; Inelastic KE Loss)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 245" class="flux-deriv-svg" role="img" aria-label="Two-row 1D head-on collision schematic: top row showing elastic collision before and after velocities u1 u2 to v1 v2, bottom row showing completely inelastic collision coalescing into mass m1+m2 moving at common speed V">
<defs>
<marker id="deriv-ch5-col-arrow-u" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch5-col-arrow-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch5-col-arrow-cap" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-amber-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="233" rx="12" class="ds-bg" stroke-width="1.4" />
<rect x="14" y="14" width="512" height="104" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="14" y="126" width="512" height="105" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="26" y="32" font-size="11" font-weight="800" class="ds-indigo-f">1. Elastic 1D Collision (e = 1, Both p and K Conserved)</text>
<text x="26" y="144" font-size="11" font-weight="800" class="ds-amber-f">2. Completely Inelastic 1D Collision (e = 0, Stick Together)</text>
<circle cx="52" cy="76" r="17" class="ds-block" stroke-width="2" />
<text x="52" y="80" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="71" y1="76" x2="108" y2="76" class="ds-sky-s" stroke-width="2.5" marker-end="url(#deriv-ch5-col-arrow-u)" />
<text x="88" y="65" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">u<tspan dy="2" font-size="8">1</tspan></text>
<circle cx="144" cy="76" r="14" class="ds-block" stroke-width="2" />
<text x="144" y="80" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="160" y1="76" x2="188" y2="76" class="ds-sky-s" stroke-width="2.2" marker-end="url(#deriv-ch5-col-arrow-u)" />
<text x="174" y="65" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">u<tspan dy="2" font-size="8">2</tspan></text>
<text x="256" y="80" text-anchor="middle" font-size="16" font-weight="800" class="ds-muted">⇒</text>
<circle cx="324" cy="76" r="17" class="ds-block" stroke-width="2" />
<text x="324" y="80" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="343" y1="76" x2="371" y2="76" class="ds-emerald-s" stroke-width="2.3" marker-end="url(#deriv-ch5-col-arrow-v)" />
<text x="357" y="65" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-emerald-f">v<tspan dy="2" font-size="8">1</tspan></text>
<circle cx="408" cy="76" r="14" class="ds-block" stroke-width="2" />
<text x="408" y="80" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="424" y1="76" x2="466" y2="76" class="ds-emerald-s" stroke-width="2.5" marker-end="url(#deriv-ch5-col-arrow-v)" />
<text x="444" y="65" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-emerald-f">v<tspan dy="2" font-size="8">2</tspan></text>
<text x="115" y="108" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-muted">Before (u₁ &gt; u₂)</text>
<text x="400" y="108" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-emerald-f">After: v₂ − v₁ = u₁ − u₂</text>
<circle cx="52" cy="184" r="17" class="ds-block" stroke-width="2" />
<text x="52" y="188" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m<tspan dy="2.5" font-size="8">1</tspan></text>
<line x1="71" y1="184" x2="108" y2="184" class="ds-sky-s" stroke-width="2.5" marker-end="url(#deriv-ch5-col-arrow-u)" />
<text x="88" y="173" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">u<tspan dy="2" font-size="8">1</tspan></text>
<circle cx="144" cy="184" r="14" class="ds-block" stroke-width="2" />
<text x="144" y="188" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-ink">m<tspan dy="2.5" font-size="8">2</tspan></text>
<line x1="160" y1="184" x2="188" y2="184" class="ds-sky-s" stroke-width="2.2" marker-end="url(#deriv-ch5-col-arrow-u)" />
<text x="174" y="173" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">u<tspan dy="2" font-size="8">2</tspan></text>
<text x="256" y="188" text-anchor="middle" font-size="16" font-weight="800" class="ds-muted">⇒</text>
<rect x="330" y="166" width="84" height="36" rx="18" class="ds-block" stroke-width="2" />
<text x="372" y="188" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> + m</tspan><tspan dy="2" font-size="8">2</tspan></text>
<line x1="418" y1="184" x2="465" y2="184" class="ds-amber-s" stroke-width="2.8" marker-end="url(#deriv-ch5-col-arrow-cap)" />
<text x="441" y="172" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-amber-f">V</text>
<text x="405" y="219" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-rose-f">ΔK = ½ μ (u₁ − u₂)² lost</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Part A: Final Velocities in 1D Head-On Elastic Collision ($e = 1$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Conservation of Linear Momentum:</strong> Group $m_1$ terms on LHS and $m_2$ terms on RHS:
$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 \\implies m_1(u_1 - v_1) = m_2(v_2 - u_2) \\qquad \\text{--- (1)}$$</li>
<li><strong>Conservation of Kinetic Energy:</strong> Cancel common $\\frac{1}{2}$ factor and group $m_1$ and $m_2$:
$$\\frac{1}{2}m_1 u_1^2 + \\frac{1}{2}m_2 u_2^2 = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2 \\implies m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2) \\qquad \\text{--- (2)}$$</li>
<li><strong>Factor Eq. (2) using $a^2 - b^2 = (a - b)(a + b)$:</strong>
$$m_1(u_1 - v_1)(u_1 + v_1) = m_2(v_2 - u_2)(v_2 + u_2) \\qquad \\text{--- (3)}$$</li>
<li><strong>Divide Eq. (3) by Eq. (1)</strong> <span class="flux-deriv-note">(for $u_1 \\ne v_1$, cancelling $m_1(u_1 - v_1) = m_2(v_2 - u_2)$):</span>
$$u_1 + v_1 = v_2 + u_2 \\implies u_1 - u_2 = v_2 - v_1 \\qquad \\text{--- (4)}$$
<span class="flux-deriv-note">(relative velocity of approach = relative velocity of separation).</span></li>
<li><strong>Solve for $v_1$:</strong> From Eq. (4), substitute $v_2 = u_1 - u_2 + v_1$ directly into Eq. (1):
$$m_1 u_1 - m_1 v_1 = m_2(u_1 - u_2 + v_1 - u_2) = m_2 u_1 - 2m_2 u_2 + m_2 v_1$$</li>
<li><strong>Collect $v_1$ terms on RHS and divide by $(m_1 + m_2)$:</strong>
$$(m_1 - m_2)u_1 + 2m_2 u_2 = (m_1 + m_2)v_1 \\implies v_1 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)u_1 + \\left(\\frac{2m_2}{m_1 + m_2}\\right)u_2$$</li>
<li><strong>Obtain $v_2$ by exchanging subscripts $1 \\leftrightarrow 2$</strong> <span class="flux-deriv-note">(by complete symmetry of Eqs. (1)–(4)):</span>
$$v_2 = \\left(\\frac{2m_1}{m_1 + m_2}\\right)u_1 + \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)u_2$$</li>
</ol>
<h4 class="flux-deriv-subhead">Part B: KE Loss in 1D Completely Inelastic Collision ($e = 0$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Find common final velocity $V$ via Momentum Conservation:</strong>
$$m_1 u_1 + m_2 u_2 = (m_1 + m_2)V \\implies V = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$$</li>
<li><strong>Write $\\Delta K = K_i - K_f$ substituting $V$:</strong>
$$\\Delta K = \\frac{1}{2}m_1 u_1^2 + \\frac{1}{2}m_2 u_2^2 - \\frac{1}{2}(m_1 + m_2)\\left(\\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}\\right)^2$$</li>
<li><strong>Take common denominator $2(m_1 + m_2)$, expand, and cancel $m_1^2 u_1^2 + m_2^2 u_2^2$:</strong>
$$\\Delta K = \\frac{(m_1 + m_2)(m_1 u_1^2 + m_2 u_2^2) - (m_1 u_1 + m_2 u_2)^2}{2(m_1 + m_2)}$$
$$\\Delta K = \\frac{m_1^2 u_1^2 + m_1 m_2 u_2^2 + m_1 m_2 u_1^2 + m_2^2 u_2^2 - (m_1^2 u_1^2 + 2m_1 m_2 u_1 u_2 + m_2^2 u_2^2)}{2(m_1 + m_2)}$$
$$\\Delta K = \\frac{m_1 m_2(u_1^2 + u_2^2 - 2u_1 u_2)}{2(m_1 + m_2)} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2 > 0$$</li>
</ol>
</div>
</details>

| Classic Special Case ($u_2 = 0$) | Final Speed of Striker $v_1$ | Final Speed of Target $v_2$ | Physical Intuition |
| :--- | :--- | :--- | :--- |
| **Equal Masses ($m_1 = m_2$)** | $v_1 = 0$ | $v_2 = u_1$ | Complete **velocity exchange** (Newton's Cradle) |
| **Light Hits Heavy ($m_2 \\gg m_1$)** | $v_1 \\approx -u_1$ | $v_2 \\approx 0$ | Striker bounces straight back at equal speed |
| **Heavy Hits Light ($m_1 \\gg m_2$)** | $v_1 \\approx u_1$ | $v_2 \\approx 2u_1$ | Heavy truck barely slows; marble launches at **$2u_1$** |

### 3. 2D Oblique Elastic Scattering of Equal Masses ($u_2 = 0$)
[DIAGRAM:XI11_CH5_2D_COLLISION]

With $m_1 = m_2 = m$ and $u_2 = 0$, conservation laws reduce cleanly to:
$$\\vec{u}_1 = \\vec{v}_1 + \\vec{v}_2 \\quad \\text{and} \\quad u_1^2 = v_1^2 + v_2^2$$
Squaring the vector momentum identity gives $u_1^2 = (\\vec{v}_1 + \\vec{v}_2)\\cdot(\\vec{v}_1 + \\vec{v}_2) = v_1^2 + v_2^2 + 2(\\vec{v}_1\\cdot\\vec{v}_2)$. Comparing with $u_1^2 = v_1^2 + v_2^2$ proves:
$$\\vec{v}_1\\cdot\\vec{v}_2 = 0 \\implies \\theta_1 + \\theta_2 = 90^\\circ$$
[\/DERIVATION]

[RESULT]
$$\\vec{p}_i = \\vec{p}_f \\; (\\text{Always}) \\qquad \\Delta K_{\\text{stick}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1+m_2}(u_1-u_2)^2 \\qquad \\theta_1 + \\theta_2 = 90^\\circ \\; (m_1=m_2,\\; e=1)$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Solved Numericals)
     ========================================================================== */
  {
    id: 'xi-5-ex-1',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'examples',
    title: 'NCERT Example 5.1: Dot Product, Work Done, Angle & Vector Projection',
    sourceBadge: 'NCERT Example 5.1',
    pyqTag: 'NCERT Solved Example • Vector Dot Product',
    content: `
[STATEMENT]
Find the **angle** between force $\\vec{F} = (3\\hat{i} + 4\\hat{j} - 5\\hat{k})\\text{ N}$ and displacement $\\vec{d} = (5\\hat{i} + 4\\hat{j} + 3\\hat{k})\\text{ m}$. Also calculate the **work done** and the **scalar projection** of $\\vec{F}$ on $\\vec{d}$.
[\/STATEMENT]

[DERIVATION]
1. **Compute the scalar dot product:**
   $$\\vec{F}\\cdot\\vec{d} = (3)(5) + (4)(4) + (-5)(3) = 15 + 16 - 15 = \\mathbf{16\\text{ J}}$$

2. **Compute vector magnitudes:**
   $$F = |\\vec{F}| = \\sqrt{3^2 + 4^2 + (-5)^2} = \\sqrt{50}\\text{ N}$$
   $$d = |\\vec{d}| = \\sqrt{5^2 + 4^2 + 3^2} = \\sqrt{50}\\text{ m}$$

3. **Find angle $\\theta$ and scalar projection:**
   $$\\cos\\theta = \\frac{\\vec{F}\\cdot\\vec{d}}{F\\,d} = \\frac{16}{\\sqrt{50}\\sqrt{50}} = \\frac{16}{50} = 0.32 \\implies \\theta = \\cos^{-1}(0.32) \\approx \\mathbf{71.3^\\circ}$$
   $$\\text{Projection of } \\vec{F} \\text{ on } \\vec{d} = F\\cos\\theta = \\frac{\\vec{F}\\cdot\\vec{d}}{d} = \\frac{16}{\\sqrt{50}} = \\mathbf{\\frac{16}{5\\sqrt{2}} \\approx 2.26\\text{ N}}$$
[\/DERIVATION]

[RESULT]
* **Work Done ($W$):** $\\mathbf{16\\text{ J}}$ | **Angle ($\\theta$):** $\\cos^{-1}(0.32) \\approx \\mathbf{71.3^\\circ}$ | **Projection ($F\\cos\\theta$):** $\\mathbf{2.26\\text{ N}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-ex-2',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'examples',
    title: 'NCERT Example 5.3: Raindrop Falling Through Air — Work–Energy Theorem',
    sourceBadge: 'NCERT Example 5.3',
    pyqTag: 'NCERT Solved Example • Non-Conservative Drag Work',
    content: `
[STATEMENT]
A raindrop of mass **$m = 1.00\\text{ g}$** falls from rest at a height **$h = 1.00\\text{ km}$** above the ground. It hits the ground with a speed of **$v = 50.0\\text{ m s}^{-1}$** (take $g = 10\\text{ m s}^{-2}$). Calculate:
1. Work done by the **gravitational force ($W_g$)**.
2. Work done by the unknown **resistive air drag ($W_{\\text{drag}}$)**.
[\/STATEMENT]

[DERIVATION]
1. **Convert units to SI & compute change in kinetic energy:**
   $m = 1.00\\text{ g} = 10^{-3}\\text{ kg}$, $h = 1000\\text{ m}$, $v_i = 0$, $v_f = 50.0\\text{ m s}^{-1}$:
   $$\\Delta K = \\frac{1}{2}m v_f^2 - 0 = \\frac{1}{2}(10^{-3})(50.0)^2 = \\frac{2.5}{2} = \\mathbf{1.25\\text{ J}}$$

2. **Work done by gravity:**
   $$W_g = mgh = (10^{-3})(10)(1000) = \\mathbf{+10.0\\text{ J}}$$

3. **Apply Universal Work–Energy Theorem ($W_{\\text{net}} = W_g + W_{\\text{drag}} = \\Delta K$):**
   $$10.0 + W_{\\text{drag}} = 1.25 \\implies W_{\\text{drag}} = 1.25 - 10.0 = \\mathbf{-8.75\\text{ J}}$$
[\/DERIVATION]

[RESULT]
* **Work by Gravity ($W_g$):** $\\mathbf{+10.0\\text{ J}}$
* **Work by Resistive Air Force ($W_{\\text{drag}}$):** $\\mathbf{-8.75\\text{ J}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-ex-3',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'examples',
    title: 'NCERT Example 5.5: Work Done by a Variable Push & Friction from F–x Graph',
    sourceBadge: 'NCERT Example 5.5',
    pyqTag: 'NCERT Solved Example • Variable Force Graph',
    content: `
[STATEMENT]
A woman pushes a heavy trunk on a rough railway platform. She applies a constant force of **$100\\text{ N}$** over a distance of **$10\\text{ m}$**. Thereafter, she gets progressively tired and her applied force drops linearly with distance down to **$50\\text{ N}$** over the next **$10\\text{ m}$** (total distance $20\\text{ m}$). Friction stays constant at **$50\\text{ N}$** opposing motion. Calculate:
1. Work done by the **applied force ($W_F$)**.
2. Work done by **kinetic friction ($W_f$)** and **net kinetic energy gained ($\\Delta K$)**.
[\/STATEMENT]

[DERIVATION]
1. **Work by Woman's Applied Force ($W_F$ = Rectangle Area + Trapezium Area):**
   * Over $x = 0$ to $10\\text{ m}$: Rectangle $W_1 = 100 \\times 10 = 1000\\text{ J}$.
   * Over $x = 10$ to $20\\text{ m}$: Trapezium drops linearly from $100\\text{ N}$ to $50\\text{ N}$:
     $$W_2 = \\frac{1}{2}(100 + 50)(20 - 10) = 75 \\times 10 = 750\\text{ J}$$
   $$W_F = W_1 + W_2 = 1000 + 750 = \\mathbf{+1750\\text{ J}}$$

2. **Work by Opposing Kinetic Friction ($f_k = 50\\text{ N}$ opposite over $20\\text{ m}$):**
   $$W_f = -f_k \\times d = -50 \\times 20 = \\mathbf{-1000\\text{ J}}$$

3. **Net Work & Kinetic Energy Gain ($\\Delta K = W_F + W_f$):**
   $$\\Delta K = 1750 - 1000 = \\mathbf{+750\\text{ J}}$$
[\/DERIVATION]

[RESULT]
* **Applied Force Work ($W_F$):** $\\mathbf{+1750\\text{ J}}$ | **Friction Work ($W_f$):** $\\mathbf{-1000\\text{ J}}$ | **Net KE Gain:** $\\mathbf{+750\\text{ J}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-exc-1',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'exercises',
    title: 'NCERT Example 5.8: Car Crash Bumper Spring Compression (Smooth vs Rough Road)',
    sourceBadge: 'NCERT Example 5.8',
    pyqTag: 'NCERT Solved Example • Spring Work–Energy Theorem',
    content: `
[STATEMENT]
A car of mass **$m = 1000\\text{ kg}$** moving at **$18\\text{ km h}^{-1}$** on a horizontal road collides with a horizontally mounted bumper spring of stiffness **$k = 6.25 \\times 10^3\\text{ N m}^{-1}$**. Calculate the **maximum compression ($x_m$)** of the spring if:
1. The road is **smooth (frictionless)**.
2. The road is **rough with $\\mu = 0.50$** (take $g = 10\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
Convert initial speed to SI: $v = 18 \\times \\frac{5}{18} = \\mathbf{5.0\\text{ m s}^{-1}}$, so initial KE is:
$$K_i = \\frac{1}{2}(1000)(5.0)^2 = \\mathbf{12{,}500\\text{ J}}$$

1. **Case 1 — Smooth Track ($W_f = 0$, Pure Mechanical Conservation):**
   $$\\frac{1}{2}k\\,x_m^2 = K_i \\implies x_m^2 = \\frac{2(12{,}500)}{6.25 \\times 10^3} = 4.00 \\implies x_m = \\mathbf{2.00\\text{ m}}$$

2. **Case 2 — Rough Track ($\\mu = 0.50$, Work–Energy Theorem):**
   Opposing friction force is $f_k = \\mu m g = 0.50(1000)(10) = 5000\\text{ N}$. Since $\\Delta K = W_{\\text{spring}} + W_f = 0 - K_i$:
   $$\\frac{1}{2}k\\,x_m^2 + f_k\\,x_m = K_i \\implies 3125\\,x_m^2 + 5000\\,x_m - 12{,}500 = 0$$
   Divide by $625$: $5x_m^2 + 8x_m - 20 = 0$. Taking positive root:
   $$x_m = \\frac{-8 + \\sqrt{64 + 400}}{10} = \\frac{-8 + 21.54}{10} \\approx \\mathbf{1.35\\text{ m}}$$
[\/DERIVATION]

[RESULT]
* **Smooth Road Compression:** $\\mathbf{2.00\\text{ m}}$ | **Rough Road Compression ($\\mu = 0.5$):** $\\mathbf{1.35\\text{ m}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-exc-2',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'exercises',
    title: 'NCERT Example 5.10: Elevator Motor Minimum Power against Gravity & Friction',
    sourceBadge: 'NCERT Example 5.10',
    pyqTag: 'NCERT Solved Example • Mechanical Power',
    content: `
[STATEMENT]
An elevator can carry a maximum load (elevator cabin + passengers) of **$m = 1800\\text{ kg}$** moving upward with a **constant speed of $v = 2.0\\text{ m s}^{-1}$**. The constant frictional force opposing upward motion is **$F_f = 4000\\text{ N}$** ($g = 10\\text{ m s}^{-2}$). Determine the **minimum power** delivered by the motor in **watts ($\\text{W}$)** and **horsepower ($\\text{hp}$)**.
[\/STATEMENT]

[DERIVATION]
1. **Compute downward total resistive force balanced by motor cable ($a = 0$):**
   $$F_{\\text{down}} = m\\,g + F_f = (1800 \\times 10) + 4000 = 18{,}000 + 4000 = \\mathbf{22{,}000\\text{ N}}$$
   Since speed is uniform, upward tension force matches $F = 22{,}000\\text{ N}$.

2. **Compute instantaneous motor power ($P = Fv$):**
   $$P = F\\,v = 22{,}000 \\times 2.0 = \\mathbf{44{,}000\\text{ W}} \\; (44\\text{ kW})$$

3. **Convert to horsepower ($1\\text{ hp} = 746\\text{ W}$):**
   $$P(\\text{hp}) = \\frac{44{,}000}{746} \\approx \\mathbf{59.0\\text{ hp}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{P = 44{,}000\\text{ W} \\; (44\\text{ kW}) \\approx 59\\text{ hp}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-5-exc-3',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'exercises',
    title: 'NCERT Example 5.12: Nuclear Reactor Moderator — Fractional KE Transfer in 1D Elastic Collision',
    sourceBadge: 'NCERT Example 5.12',
    pyqTag: 'NCERT Solved Example • Elastic Collision Moderator',
    content: `
[STATEMENT]
In a nuclear reactor, fast neutrons must be slowed down by elastic collisions with moderator nuclei so they trigger further fission. A fast neutron (mass $m_1$) collides **head-on elastically** with a stationary target nucleus (mass $m_2$).
1. Prove that the fractional kinetic energy lost by the neutron is $f = \\dfrac{4m_1 m_2}{(m_1 + m_2)^2}$.
2. Compute $f$ for **deuterium ($m_2 = 2m_1$)** vs. **carbon ($m_2 = 12m_1$)** and state which slows neutrons faster.
[\/STATEMENT]

[DERIVATION]
1. **Derive fractional KE lost ($u_2 = 0$):**
   Post-collision neutron speed is $v_1 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)u_1$:
   $$\\frac{K_f}{K_i} = \\left(\\frac{v_1}{u_1}\\right)^2 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)^2$$
   Subtract from $1$ to get fractional energy transferred to target:
   $$f = \\frac{K_i - K_f}{K_i} = 1 - \\frac{(m_1 - m_2)^2}{(m_1 + m_2)^2} = \\mathbf{\\frac{4 m_1 m_2}{(m_1 + m_2)^2}}$$

2. **Compare Deuterium ($m_2 = 2m_1$) vs. Carbon ($m_2 = 12m_1$):**
   * **Deuterium ($\\text{D}_2\\text{O}$ moderator):** $f_D = \\dfrac{4(1)(2)}{(1 + 2)^2} = \\dfrac{8}{9} \\approx \\mathbf{88.9\\%}$ energy transferred per impact!
   * **Carbon (Graphite moderator):** $f_C = \\dfrac{4(1)(12)}{(1 + 12)^2} = \\dfrac{48}{169} \\approx \\mathbf{28.4\\%}$ energy transferred per impact.
[\/DERIVATION]

[RESULT]
* **Deuterium:** $\\mathbf{88.9\\%}$ KE loss | **Carbon:** $\\mathbf{28.4\\%}$ KE loss $\\implies$ **Light nuclei ($\\text{H}, \\text{D}$) make far superior moderators** because $m_2 \\approx m_1$ maximizes energy transfer!
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. CBQ / JEE / NEET FOUNDATION QUESTIONS (10 Competency-Based Questions)
     ========================================================================== */
  {
    id: 'xi-5-cbq-1',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 1: Assertion–Reasoning on Frame-Dependence of Work by Static Friction',
    sourceBadge: 'CBSE Assertion–Reasoning',
    pyqTag: 'CBQ • Static Friction Work Trap',
    content: `
**Assertion (A):** Work done by static friction on a crate resting on an accelerating flatbed truck is positive in the ground frame, zero in the truck's frame, and can be negative if the truck brakes to stop.  
**Reason (R):** Static friction always opposes relative slipping, and mechanical work $W = \\int \\vec{F}\\cdot d\\vec{r}$ depends on displacement $d\\vec{r}$ measured in the chosen reference frame.

Choose the correct option:
* **(a)** Both A and R are true, and R correctly explains A.
* **(b)** Both A and R are true, but R does not explain A.
* **(c)** A is true, R is false.
* **(d)** A is false, R is true.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Assertion (A) is TRUE:</strong> Although static friction does zero work on the system pair relative to each other, displacement $d\\vec{r}$ of a single block depends directly on the observer's frame! For the crate accelerating forward with the truck, forward static friction $+f_s$ along forward displacement $+d$ does **positive work** ($W > 0$) on Earth's frame, **$0$ work** inside the truck's frame ($d=0$), and **negative work** while braking.</li>
      <li><strong>Reason (R) is TRUE and explains A cleanly.</strong></li>
    </ul>
    <p><strong>Correct Option: (a) Both A and R are true, and R correctly explains A.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-2',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 2: Assertion–Reasoning on Momentum vs Kinetic Energy in Inelastic Impact',
    sourceBadge: 'CBSE Competency AR',
    pyqTag: 'CBQ • Inelastic Collision Conservation',
    content: `
**Assertion (A):** When two clay balls collide head-on and coalesce, kinetic energy decreases sharply even though total linear momentum stays strictly conserved.  
**Reason (R):** External net force on the isolated two-ball system during impact is zero, while non-conservative internal deformation forces dissipate mechanical energy into heat and sound.

Choose the correct option:
* **(a)** Both A and R are true, and R correctly explains A.
* **(b)** Both A and R are true, but R does not explain A.
* **(c)** A is true, R is false.
* **(d)** Both A and R are false.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>By Newton's 2nd and 3rd Laws, internal impact impulses form equal and opposite action–reaction pairs ($\\Sigma \\vec{F}_{\\text{int}} = 0$), conserving $\\vec{p}$ unconditionally when $\\vec{F}_{\\text{ext}} = 0$. However, irreversible plastic deformation converts macroscopic kinetic energy into thermal energy, making $K_f < K_i$.</p>
    <p><strong>Correct Option: (a) Both A and R are true, and R correctly explains A.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-3',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 3: Case Study — Designing a Roller-Coaster Vertical Loop Track',
    sourceBadge: 'CBSE Case Study',
    pyqTag: 'CBQ • Vertical Loop Roller Coaster',
    content: `
An amusement park engineer designs a frictionless roller-coaster track starting from height $H$ above ground and curving into a vertical circular loop of radius **$R = 10\\text{ m}$** ($g = 10\\text{ m s}^{-2}$, cart mass $m = 500\\text{ kg}$). Answer the following:
1. Find the **minimum release height ($H_{\\min}$)** so the cart just clears the top of the loop without losing rail contact.
2. When released from $H_{\\min}$, calculate the **Normal force ($N_{\\text{bot}}$)** on the track at the bottom vs. **$N_{\\text{top}}$** at the apex.
3. Why must real roller coasters start significantly **higher** than $2.5R$?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Minimum Height ($H_{\\min}$):</strong> Clearing top requires bottom speed $v_A \\ge \\sqrt{5gR}$. From $mgH_{\\min} = \\frac{1}{2}m(5gR)$:
        $$H_{\\min} = \\frac{5}{2}R = 2.5 \\times 10 = \\mathbf{25\\text{ m}}$$
      </li>
      <li><strong>Normal Forces:</strong> At apex, $N_{\\text{top}} = \\mathbf{0\\text{ N}}$. At lowest point, $N_{\\text{bot}} = mg + \\frac{m(5gR)}{R} = 6mg = 6(500)(10) = \\mathbf{30{,}000\\text{ N}}$.</li>
      <li><strong>Real Track Consideration:</strong> Rolling friction and air drag perform negative non-conservative work ($W_f < 0$), so extra initial height is mandatory to offset thermal loss and maintain positive apex safety margin.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-4',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 4: Graph Analysis — Identifying Equilibria & Turning Points from V(x)',
    sourceBadge: 'JEE Main Graph Analysis',
    pyqTag: 'CBQ • Potential Energy Well Curve',
    content: `
A particle of mass **$2.0\\text{ kg}$** with fixed total mechanical energy **$E = 20\\text{ J}$** moves in a conservative potential energy field described by $V(x)$ having features:
* A smooth **valley bottom** at $x = 2\\text{ m}$ where $V(2) = 4\\text{ J}$.
* A smooth **hill peak** at $x = 5\\text{ m}$ where $V(5) = 18\\text{ J}$.
* A flat **plateau** across $x \\in [7, 9]\\text{ m}$ where $V = 12\\text{ J}$, followed by a sharp wall rising to $V = 20\\text{ J}$ at $x = 10\\text{ m}$ and $x = 0\\text{ m}$.

Determine: (1) **Equilibrium stability** at $x=2, 5, 8\\text{ m}$; (2) **Maximum kinetic energy & speed**; (3) **Allowed motion interval (turning points)**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Equilibria ($F = -dV/dx = 0$):</strong> $x = 2\\text{ m}$ is **Stable** (local minimum); $x = 5\\text{ m}$ is **Unstable** (local peak); $x = 8\\text{ m}$ is **Neutral** (flat plateau).</li>
      <li><strong>Max Kinetic Energy:</strong> $K_{\\max} = E - V_{\\min} = 20 - 4 = \\mathbf{16\\text{ J}} \\implies v_{\\max} = \\sqrt{\\frac{2(16)}{2.0}} = \\mathbf{4.0\\text{ m s}^{-1}}$.</li>
      <li><strong>Allowed Region ($K = E - V \\ge 0 \\iff V \\le 20\\text{ J}$):</strong> Since $V_{\\text{peak}} = 18\\text{ J} < 20\\text{ J}$, the particle crosses the barrier and oscillates across **$0\\text{ m} \\le x \\le 10\\text{ m}$**.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-5',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 5: Signed Variable Force F–x Polygon — Calculating Final Speed',
    sourceBadge: 'NEET / JEE Graph Numerical',
    pyqTag: 'CBQ • Variable Force Work–Energy Graph',
    content: `
A **$2.0\\text{ kg}$** block starts with speed **$v_0 = 4.0\\text{ m s}^{-1}$** at $x = 0$ under a position-varying force $F(x)$:
* From $x = 0$ to $x = 4\\text{ m}$: constant force $F = +10\\text{ N}$.
* From $x = 4\\text{ m}$ to $x = 8\\text{ m}$: linear drop from $+10\\text{ N}$ to $-10\\text{ N}$ (crossing $0$ at $x = 6\\text{ m}$).
* From $x = 8\\text{ m}$ to $x = 10\\text{ m}$: constant force $F = -10\\text{ N}$.

Calculate the block's **kinetic energy** and **speed** at $x = 10\\text{ m}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Signed Area ($W = \\int F\\,dx$):</strong>
        <br/>• $0 \\to 4\\text{ m}$ (rectangle): $+10 \\times 4 = +40\\text{ J}$
        <br/>• $4 \\to 6\\text{ m}$ (+ triangle): $+\\frac{1}{2}(2)(10) = +10\\text{ J}$
        <br/>• $6 \\to 8\\text{ m}$ ($-$ triangle): $-\\frac{1}{2}(2)(10) = -10\\text{ J}$
        <br/>• $8 \\to 10\\text{ m}$ ($-$ rectangle): $-10 \\times 2 = -20\\text{ J}$
        <br/>Net Work $W_{\\text{net}} = 40 + 10 - 10 - 20 = \\mathbf{+20\\text{ J}}$.
      </li>
      <li><strong>Work–Energy Theorem:</strong> $K_i = \\frac{1}{2}(2.0)(4.0)^2 = 16\\text{ J} \\implies K_f = 16 + 20 = \\mathbf{36\\text{ J}} \\implies v_f = \\sqrt{\\frac{2(36)}{2.0}} = \\mathbf{6.0\\text{ m s}^{-1}}$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-6',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 6: Momentum–Kinetic Energy Scaling Trap (p Increased by 50%)',
    sourceBadge: 'NEET / JEE Classic Percentage',
    pyqTag: 'CBQ • K = p² / 2m Scaling',
    content: `
If the linear momentum of a moving body increases by **$50\\%$** while its mass remains constant, what is the exact **percentage increase in its kinetic energy**?
* **(a)** $50\\%$
* **(b)** $100\\%$
* **(c)** $125\\%$
* **(d)** $225\\%$

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Do NOT use differential linear error ($2\\%\\Delta p = 100\\%$) because $50\\%$ is too large for first-order calculus! Use exact quadratic scaling $K = \\dfrac{p^2}{2m} \\propto p^2$:</p>
    $$p' = 1.50\\,p \\implies K' = (1.50)^2\\,K = 2.25\\,K \\implies \\%\,\\Delta K = (2.25 - 1) \\times 100\\% = \\mathbf{125\\%}$$
    <p><strong>Correct Option: (c) $125\\%$.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-7',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 7: Work Required to Pull an Overhanging Uniform Chain onto a Smooth Table',
    sourceBadge: 'JEE Main Classic CM Work',
    pyqTag: 'CBQ • Centre-of-Mass Work Method',
    content: `
A uniform heavy chain of total length **$L$** and total mass **$M$** lies on a smooth horizontal table such that **$\\dfrac{1}{3}$rd of its length hangs vertically down** over the edge. Find the minimum work required to slowly pull the hanging part completely back onto the table.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Mass of hanging portion ($n = 3$):</strong> $m_h = \\dfrac{M}{3}$, hanging length $l_h = \\dfrac{L}{3}$.</li>
      <li><strong>Centre of mass shift:</strong> For a uniform hanging segment of length $L/3$, its CM lies at depth $h_{\\text{CM}} = \\frac{1}{2}\\left(\\frac{L}{3}\\right) = \\dfrac{L}{6}$ below the tabletop.</li>
      <li><strong>Minimum Work = Gain in Gravitational PE:</strong>
        $$W = m_h\\,g\\,h_{\\text{CM}} = \\left(\\frac{M}{3}\\right)g\\left(\\frac{L}{6}\\right) = \\mathbf{\\frac{M\\,g\\,L}{18}}$$
        *(General formula for $1/n^{\\text{th}}$ overhanging: $W = \\frac{MgL}{2n^2}$.)*
      </li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-8',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 8: Constant-Power Car Acceleration — Velocity & Displacement Scaling',
    sourceBadge: 'JEE / NEET Analytical Trap',
    pyqTag: 'CBQ • Constant Power Time Scaling',
    content: `
A sports car of mass $m$ starts from rest on a horizontal test track driven by an engine delivering strictly **constant mechanical power $P_0$**. At elapsed time $t$:
1. Its velocity scales with time as **$t^\\alpha$** and displacement scales as **$t^\\beta$**. Determine $(\\alpha, \\beta)$.
2. If the engine delivers $P_0 = 80\\text{ kW}$ to a $1000\\text{ kg}$ car from rest, calculate its speed after $t = 4.0\\text{ s}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>Constant power means constant work rate $K = P_0 t \\implies \\frac{1}{2}mv^2 = P_0 t \\implies v = \\sqrt{\\frac{2P_0}{m}}\\,t^{1/2}$ (**$\\alpha = 1/2$**). Integrating gives $x \\propto t^{3/2}$ (**$\\beta = 3/2$**).</li>
      <li>For $P_0 = 80{,}000\\text{ W}, m = 1000\\text{ kg}, t = 4.0\\text{ s}$:
        $$v = \\sqrt{\\frac{2(80{,}000)(4.0)}{1000}} = \\sqrt{640} = \\mathbf{8\\sqrt{10} \\approx 25.3\\text{ m s}^{-1}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-9',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 9: Cutting an Ideal Spring into Equal Segments & Same-Force Energy Ratio',
    sourceBadge: 'NEET / JEE Conceptual',
    pyqTag: 'CBQ • Spring Stiffness Scaling k·L = const',
    content: `
A uniform helical spring of spring constant **$k$** and length $L$ is cut into **$n = 4$** identical equal pieces.
1. Find the stiffness **$k'$** of each smaller piece.
2. One small piece ($k'$) and an original uncut spring ($k$) are stretched by the **same applied force $F$**. Find the ratio of stored elastic energies $V_{\\text{small}} : V_{\\text{full}}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>For a given force $F$, extension is proportional to total length ($x \\propto L$). Thus **$k \\cdot L = \\text{constant}$** ($k \\propto 1/L$). Cutting into $n=4$ pieces of length $L/4$ yields **$k' = 4k$** (4 times stiffer!).</li>
      <li>When stretched by the **same force $F$**, use $V = \\dfrac{F^2}{2k} \\propto \\dfrac{1}{k}$ (NOT $\\frac{1}{2}kx^2$!):
        $$\\frac{V_{\\text{small}}}{V_{\\text{full}}} = \\frac{k}{k'} = \\frac{k}{4k} = \\mathbf{1 : 4}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-5-cbq-10',
    classLevel: 'XI',
    chapterNum: 5,
    category: 'competitive',
    title: 'CBQ 10: Ballistic Pendulum Capture & Bouncing Ball Restitution Series',
    sourceBadge: 'JEE Main Integrated Two-Part',
    pyqTag: 'CBQ • Ballistic Pendulum & Rebound Height',
    content: `
1. **Ballistic Pendulum:** A bullet of mass $m = 20\\text{ g}$ strikes horizontally and embeds inside a stationary wooden pendulum block of mass $M = 1.98\\text{ kg}$ suspended from long strings. If the combined block swings upward through vertical height **$h = 0.20\\text{ m}$** ($g = 10\\text{ m s}^{-2}$), calculate the bullet's initial speed **$v_0$**.
2. **Rebounding Ball ($e < 1$):** A rubber ball dropped from $H = 5.0\\text{ m}$ rebounds to $h_1 = 3.2\\text{ m}$ after its first bounce. Find the coefficient of restitution **$e$** and its height **$h_2$** after the second bounce.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Ballistic Pendulum (NEVER conserve KE across bullet impact — conserve Momentum first, then Mechanical Energy during swing!):</strong>
        <br/>Combined speed right after embedding: $v_f = \\sqrt{2gh} = \\sqrt{2(10)(0.20)} = 2.0\\text{ m s}^{-1}$.
        <br/>Momentum conservation: $m v_0 = (M + m) v_f \\implies v_0 = \\left(\\frac{1.98 + 0.02}{0.02}\\right)(2.0) = 100 \\times 2.0 = \\mathbf{200\\text{ m s}^{-1}}$.
      </li>
      <li><strong>Restitution Series ($h_n = e^{2n}H$):</strong>
        $$e = \\sqrt{\\frac{h_1}{H}} = \\sqrt{\\frac{3.2}{5.0}} = \\sqrt{0.64} = \\mathbf{0.80}$$
        $$h_2 = e^2\\,h_1 = 0.64 \\times 3.2 = \\mathbf{2.048\\text{ m}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
