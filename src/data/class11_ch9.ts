import { CLASS11_CH9_PART1_NOTES } from './class11_ch9_part1';
import {
  CLASS11_CH9_PART2_EXAMPLES_HTML,
  CLASS11_CH9_PART2_NOTES,
  CLASS11_CH9_PART2_SELFCHECK_HTML,
} from './class11_ch9_part2';
import {
  CLASS11_CH9_PART3_EXAMPLES_HTML,
  CLASS11_CH9_PART3_NOTES,
  CLASS11_CH9_PART3_SELFCHECK_HTML,
} from './class11_ch9_part3';
import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH9_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch9-mechanical-fluids';

export const CLASS11_CH9_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH9_PASCAL_PARADOX: {
    caption:
      "Figure 9.1: (a) Pascal's Law Hydraulic Lift amplifying small input force F₁ on A₁ into heavy lifting force F₂ = F₁(A₂/A₁) with conserved work F₁d₁ = F₂d₂, and (b) Hydrostatic Paradox — equal vertical depth h produces identical pressure regardless of vessel shape.",
    svg: `
      <svg viewBox="0 0 680 280" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Hydraulic lift showing Pascal's law force multiplication and hydrostatic paradox vessels at equal water level">
        <defs>
          <marker id="xi11-c9-arr-rose" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c9-arr-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c9-arr-green" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#059669" />
          </marker>
        </defs>

        <rect width="680" height="280" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pascal’s Law Hydraulic Lift &amp; the Hydrostatic Paradox</text>

        <!-- LEFT PANEL: HYDRAULIC LIFT -->
        <rect x="18" y="40" width="340" height="224" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="30" y="50" width="236" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="148" y="65" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">PASCAL HYDRAULIC LIFT (P = F₁/A₁ = F₂/A₂)</text>

        <!-- U-tube enclosed incompressible fluid fill -->
        <path d="M 64 142 L 64 218 Q 64 232 78 232 L 294 232 Q 308 232 308 218 L 308 134 L 222 134 L 222 198 L 96 198 L 96 142 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />

        <!-- Small Piston (Left: x=64..96) -->
        <rect x="64" y="132" width="32" height="12" rx="2" fill="#475569" stroke="#1e293b" />
        <rect x="77" y="106" width="6" height="26" fill="#64748b" />
        <line x1="80" y1="84" x2="80" y2="104" stroke="#e11d48" stroke-width="2.5" marker-end="url(#xi11-c9-arr-rose)" />
        <text x="90" y="96" fill="#be123c" font-size="10" font-weight="800">F₁, A₁</text>
        <text x="56" y="166" text-anchor="end" fill="#0369a1" font-size="9" font-weight="700">d₁</text>

        <!-- Large Piston (Right: x=222..308) -->
        <rect x="222" y="124" width="86" height="12" rx="2" fill="#475569" stroke="#1e293b" />
        <rect x="242" y="96" width="46" height="24" rx="5" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6" />
        <text x="265" y="112" text-anchor="middle" fill="#312e81" font-size="9.5" font-weight="800">Load</text>
        <line x1="265" y1="124" x2="265" y2="152" stroke="#059669" stroke-width="2.6" marker-end="url(#xi11-c9-arr-green)" transform="rotate(180 265 138)" />
        <text x="316" y="114" fill="#065f46" font-size="10" font-weight="800">F₂, A₂</text>

        <!-- Undiminished pressure arrows inside fluid -->
        <line x1="120" y1="215" x2="188" y2="215" stroke="#0369a1" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#xi11-c9-arr-cyan)" />
        <text x="158" y="252" text-anchor="middle" fill="#0369a1" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">F₂ = F₁(A₂/A₁)  |  Work: F₁d₁ = F₂d₂</text>

        <!-- RIGHT PANEL: HYDROSTATIC PARADOX -->
        <rect x="372" y="40" width="290" height="224" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="386" y="50" width="242" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="507" y="65" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">HYDROSTATIC PARADOX (SAME DEPTH h)</text>

        <!-- Dashed equal free-surface level -->
        <line x1="396" y1="112" x2="642" y2="112" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="5 3" />
        <text x="646" y="115" fill="#0369a1" font-size="8.8" font-weight="800">Pₐ</text>

        <!-- Common connected base -->
        <path d="M 412 204 L 412 218 L 626 218 L 626 204 Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.6" />
        <!-- Vessel A (wide flared) -->
        <path d="M 398 112 L 456 112 L 440 204 L 412 204 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />
        <!-- Vessel B (straight column) -->
        <rect x="498" y="112" width="32" height="92" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />
        <!-- Vessel C (tilted/conical) -->
        <path d="M 564 112 L 592 112 L 626 204 L 580 204 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />

        <!-- Depth arrow h -->
        <line x1="476" y1="112" x2="476" y2="204" stroke="#e11d48" stroke-width="1.8" />
        <text x="482" y="162" fill="#be123c" font-size="10" font-weight="800">h</text>

        <text x="426" y="234" text-anchor="middle" fill="#334155" font-size="9" font-weight="800">A</text>
        <text x="514" y="234" text-anchor="middle" fill="#334155" font-size="9" font-weight="800">B</text>
        <text x="602" y="234" text-anchor="middle" fill="#334155" font-size="9" font-weight="800">C</text>
        <text x="517" y="252" text-anchor="middle" fill="#4338ca" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">P_A = P_B = P_C = Pₐ + ρgh</text>
      </svg>
    `,
  },

  XI11_CH9_BERNOULLI_TORRICELLI: {
    caption:
      'Figure 9.2: Work–energy conservation in ideal steady flow — (a) Pressure head vs. velocity head along a rising, tapering tube (P + ½ρv² + ρgh = const), and (b) Dynamic Lift on an aerofoil (v_top > v_bottom ⇒ P_top < P_bottom).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Bernoulli steady flow streamline tube alongside cambered aerofoil dynamic lift">
        <defs>
          <marker id="xi11-c9-b-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c9-b-indigo" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
          <marker id="xi11-c9-b-green" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#059669" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Bernoulli’s Energy Theorem &amp; Dynamic Lift on an Aerofoil</text>

        <!-- LEFT: Bernoulli Rising Tapering Flow Tube -->
        <rect x="18" y="40" width="352" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="30" y="50" width="232" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="146" y="65" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">STEADY IDEAL FLOW (A₁v₁ = A₂v₂)</text>

        <!-- Reference datum h=0 -->
        <line x1="36" y1="224" x2="352" y2="224" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="342" y="220" text-anchor="end" fill="#64748b" font-size="8.8" font-weight="700">Datum h=0</text>

        <!-- Rising flow tube from bottom-left wider section to top-right narrower section -->
        <path d="M 62 156 C 145 156, 196 92, 294 92 L 294 128 C 196 128, 145 204, 62 204 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
        <!-- Inner streamline -->
        <path d="M 62 180 C 145 180, 196 110, 294 110" fill="none" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#xi11-c9-b-indigo)" />

        <!-- Cross sections A1 and A2 -->
        <ellipse cx="62" cy="180" rx="8" ry="24" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8" />
        <ellipse cx="294" cy="110" rx="6" ry="18" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8" />

        <!-- Velocities -->
        <line x1="72" y1="180" x2="108" y2="180" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-c9-b-cyan)" />
        <text x="90" y="172" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">v₁</text>
        <line x1="302" y1="110" x2="348" y2="110" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#xi11-c9-b-indigo)" />
        <text x="326" y="102" text-anchor="middle" fill="#3730a3" font-size="9.5" font-weight="800">v₂ &gt; v₁</text>

        <!-- Heights h1, h2 -->
        <line x1="62" y1="204" x2="62" y2="224" stroke="#64748b" stroke-width="1.5" />
        <text x="52" y="217" text-anchor="end" fill="#475569" font-size="9" font-weight="700">h₁</text>
        <line x1="294" y1="128" x2="294" y2="224" stroke="#64748b" stroke-width="1.5" />
        <text x="302" y="182" fill="#475569" font-size="9" font-weight="700">h₂</text>

        <text x="194" y="248" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">P + ½ρv² + ρgh = Constant</text>

        <!-- RIGHT: Dynamic Lift Aerofoil -->
        <rect x="384" y="40" width="278" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="398" y="50" width="224" height="22" rx="7" fill="#ecfdf5" stroke="#34d399" />
        <text x="510" y="65" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">AEROFOIL DYNAMIC LIFT (P_bot &gt; P_top)</text>

        <!-- Streamlines above (crowded fast) and below (spaced slower) -->
        <path d="M 404 128 Q 495 86 644 134" fill="none" stroke="#0284c7" stroke-width="1.6" marker-end="url(#xi11-c9-b-cyan)" />
        <path d="M 404 142 Q 495 104 644 146" fill="none" stroke="#0284c7" stroke-width="1.6" marker-end="url(#xi11-c9-b-cyan)" />
        <path d="M 404 180 Q 520 190 644 178" fill="none" stroke="#64748b" stroke-width="1.5" />

        <!-- Aerofoil wing cross-section -->
        <path d="M 444 156 C 454 122, 540 128, 608 158 C 542 162, 466 172, 444 156 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2" />

        <!-- Upward Lift arrow -->
        <line x1="514" y1="146" x2="514" y2="96" stroke="#059669" stroke-width="3" marker-end="url(#xi11-c9-b-green)" />
        <text x="524" y="106" fill="#065f46" font-size="10" font-weight="800">Upward Lift</text>

        <text x="523" y="216" text-anchor="middle" fill="#0369a1" font-size="9.4" font-weight="700">Crowded streamlines on top → faster v_top</text>
        <text x="523" y="232" text-anchor="middle" fill="#065f46" font-size="9.4" font-weight="800">ΔP = ½ρ(v_top² − v_bot²) &gt; 0</text>
      </svg>
    `,
  },

  XI11_CH9_CONTACT_CAPILLARY: {
    caption:
      'Figure 9.3: Interfacial tension geometry — (a) Acute contact angle (θ < 90°, concave meniscus & capillary rise) for water in clean glass vs. (b) Obtuse contact angle (θ > 90°, convex meniscus & capillary depression) for mercury in glass.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Concave water meniscus rising in capillary tube versus convex mercury meniscus depressed in capillary tube">
        <defs>
          <marker id="xi11-c9-s-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c9-s-rose" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Angle of Contact (θ), Meniscus Curvature &amp; Capillary Action</text>

        <!-- LEFT: WATER IN GLASS (Acute theta < 90, Concave Rise) -->
        <rect x="18" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="30" y="50" width="246" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="153" y="65" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">WATER IN GLASS (Adhesive &gt; Cohesive)</text>

        <!-- Beaker water -->
        <rect x="66" y="182" width="210" height="44" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.5" />
        <!-- Capillary glass tube walls + concave rising column -->
        <rect x="148" y="88" width="46" height="122" fill="none" stroke="#475569" stroke-width="2" />
        <path d="M 149 116 Q 171 134 193 116 L 193 182 L 149 182 Z" fill="#38bdf8" fill-opacity="0.65" />
        <path d="M 149 116 Q 171 134 193 116" fill="none" stroke="#0369a1" stroke-width="2.2" />

        <!-- Rise height h brace -->
        <line x1="208" y1="125" x2="208" y2="182" stroke="#0284c7" stroke-width="1.8" />
        <text x="216" y="157" fill="#0369a1" font-size="10" font-weight="800">Rise h</text>

        <!-- Tangent for acute angle -->
        <line x1="149" y1="116" x2="170" y2="144" stroke="#e11d48" stroke-width="1.8" marker-end="url(#xi11-c9-s-rose)" />
        <text x="140" y="142" text-anchor="end" fill="#be123c" font-size="9.5" font-weight="800">θ &lt; 90°</text>

        <text x="175" y="246" text-anchor="middle" fill="#0369a1" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">Concave Meniscus • Wets Glass • +h</text>

        <!-- RIGHT: MERCURY IN GLASS (Obtuse theta > 90, Convex Depression) -->
        <rect x="348" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="360" y="50" width="246" height="22" rx="7" fill="#fff1f2" stroke="#fda4af" />
        <text x="483" y="65" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">MERCURY IN GLASS (Cohesive &gt; Adhesive)</text>

        <!-- Beaker mercury -->
        <rect x="396" y="152" width="210" height="74" fill="#cbd5e1" fill-opacity="0.85" stroke="#475569" stroke-width="1.5" />
        <!-- Tube walls & air gap above depressed convex meniscus -->
        <rect x="478" y="88" width="46" height="122" fill="#ffffff" fill-opacity="0.92" stroke="#475569" stroke-width="2" />
        <path d="M 479 192 Q 501 174 523 192 L 523 226 L 479 226 Z" fill="#94a3b8" />
        <path d="M 479 192 Q 501 174 523 192" fill="none" stroke="#1e293b" stroke-width="2.2" />

        <!-- Depression arrow h -->
        <line x1="538" y1="152" x2="538" y2="184" stroke="#e11d48" stroke-width="1.8" />
        <text x="546" y="172" fill="#be123c" font-size="9.5" font-weight="800">Drop h</text>

        <!-- Tangent inside obtuse contact angle -->
        <line x1="479" y1="192" x2="500" y2="174" stroke="#e11d48" stroke-width="1.8" marker-end="url(#xi11-c9-s-rose)" />
        <text x="472" y="178" text-anchor="end" fill="#be123c" font-size="9.5" font-weight="800">θ ≈ 140°</text>

        <text x="505" y="246" text-anchor="middle" fill="#9f1239" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">Convex Meniscus • Non-Wetting • −h</text>
      </svg>
    `,
  },
};

const CLASS11_CH9_PART1_SECTIONS = CLASS11_CH9_PART1_NOTES.slice(0, 6);
const CLASS11_CH9_PART1_PRACTICE = CLASS11_CH9_PART1_NOTES[6];

const CLASS11_CH9_COMBINED_PRACTICE: PhysicsEntry = {
  ...CLASS11_CH9_PART1_PRACTICE,
  title: 'Practice: NCERT Worked Examples & CBSE Self-Check Corner',
  sourceBadge: 'NCERT §9.1–9.6.5 · Practice',
  pyqTag: '9 Worked Examples & 9 Self-Checks',
  content:
    CLASS11_CH9_PART1_PRACTICE.content.replace(
      '<h3>CBSE Self-Check Corner</h3>',
      `${CLASS11_CH9_PART2_EXAMPLES_HTML}\n\n${CLASS11_CH9_PART3_EXAMPLES_HTML}\n\n<h3>CBSE Self-Check Corner</h3>`,
    ) + `\n\n${CLASS11_CH9_PART2_SELFCHECK_HTML}\n\n${CLASS11_CH9_PART3_SELFCHECK_HTML}`,
};

export const CLASS11_CH9_ENTRIES: PhysicsEntry[] = [
  ...CLASS11_CH9_PART1_SECTIONS,
  ...CLASS11_CH9_PART2_NOTES,
  ...CLASS11_CH9_PART3_NOTES,
  CLASS11_CH9_COMBINED_PRACTICE,

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Step-by-Step Solved Problems)
     ========================================================================== */
  {
    id: 'xi-9-ex-1',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'examples',
    title: "NCERT Example 9.1: Hydraulic Lift Supporting a 3000 kg Car — Maximum Pressure",
    sourceBadge: 'NCERT Ch 9 Example (Hydraulics)',
    pyqTag: "NCERT Solved Example • Pascal's Law Hydraulic Lift",
    content: `
[STATEMENT]
In a car lift compressed air exerts a force $F_1$ on a small piston having a radius of $5.0\\text{ cm}$. This pressure is transmitted to a second piston of radius $15\\text{ cm}$ (or alternatively, consider the standard NCERT variation: a hydraulic automobile lift is designed to lift cars with a maximum mass of **$m = 3000\\text{ kg}$**, where the cross-sectional area of the piston carrying the load is **$A_2 = 425\\text{ cm}^2$**). What **maximum pressure** would the smaller piston have to bear? (Take $g = 9.8\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Convert Load Piston Area into SI units ($\\text{m}^2$):**
   $$A_2 = 425\\text{ cm}^2 = 425 \\times 10^{-4}\\text{ m}^2 = 4.25 \\times 10^{-2}\\text{ m}^2$$
2. **Maximum Load Force ($F_2 = m g$):**
   $$F_2 = 3000\\text{ kg} \\times 9.8\\text{ m s}^{-2} = 29{,}400\\text{ N}$$
3. **Apply Pascal's Law (Identical Pressure Across Both Pistons):**
   Because pressure is transmitted undiminished throughout the enclosed hydraulic oil, the maximum pressure on the smaller piston equals the pressure beneath the load piston:
   $$P_{\\max} = \\frac{F_2}{A_2} = \\frac{29{,}400}{4.25 \\times 10^{-2}} = 6.918 \\times 10^5\\text{ Pa} \\approx \\mathbf{6.92 \\times 10^5\\text{ Pa}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{P_{\\max} = 6.92 \\times 10^5\\text{ N m}^{-2} \\; (\\text{Pa})}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-9-ex-2',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'examples',
    title: 'NCERT Example 9.2: U-Tube Balance with Water, Spirit & Mercury Levels',
    sourceBadge: 'NCERT Ch 9 Example (Manometry)',
    pyqTag: 'NCERT Solved Example • Hydrostatic U-Tube Balance',
    content: `
[STATEMENT]
A U-tube contains water and methylated spirit separated by mercury. The mercury columns in the two arms are in level with **$10.0\\text{ cm}$ of water** in one arm and **$12.5\\text{ cm}$ of spirit** in the other.
1. What is the **specific gravity of spirit**?
2. If **$15.0\\text{ cm}$** of water and **$15.0\\text{ cm}$** of spirit are further poured into the respective arms of the tube, what is the **difference in levels of mercury** in the two arms? ($\\rho_{\\text{Hg}} = 13.6\\text{ g cm}^{-3}$).
[\/STATEMENT]

[DERIVATION]
1. **Initial Balanced State (Mercury level equal at base interface):**
   Equating gauge pressures exerted by both liquid columns above the common mercury level:
   $$\\rho_w g h_w = \\rho_s g h_s \\implies \\frac{\\rho_s}{\\rho_w} = \\frac{h_w}{h_s} = \\frac{10.0\\text{ cm}}{12.5\\text{ cm}} = \\mathbf{0.80}$$
   *(So specific gravity of spirit $= 0.80$, meaning $\\rho_s = 0.80\\text{ g cm}^{-3}$.)*

2. **After Pouring $15.0\\text{ cm}$ More Into Each Arm:**
   - Total water height: $h_w' = 10.0 + 15.0 = 25.0\\text{ cm}$.
   - Total spirit height: $h_s' = 12.5 + 15.0 = 27.5\\text{ cm}$.
   Compare fluid column weights per unit area above the lowest interface:
   - Water arm pressure head: $\\rho_w h_w' = 1.00 \\times 25.0 = 25.0\\text{ g cm}^{-2}$.
   - Spirit arm pressure head: $\\rho_s h_s' = 0.80 \\times 27.5 = 22.0\\text{ g cm}^{-2}$.
   Because the water column exerts greater pressure ($25.0 > 22.0$), mercury is pushed down on the water side and rises by height **$h_{\\text{Hg}}$** higher on the spirit side:
   $$\\rho_w h_w' = \\rho_s h_s' + \\rho_{\\text{Hg}} h_{\\text{Hg}} \\implies 25.0 = 22.0 + 13.6\\,h_{\\text{Hg}}$$
   $$h_{\\text{Hg}} = \\frac{3.0}{13.6} = \\mathbf{0.221\\text{ cm}}$$
[\/DERIVATION]

[RESULT]
* **Specific Gravity of Spirit:** $\\mathbf{0.80}$ | **Mercury Level Difference:** $\\mathbf{0.221\\text{ cm}}$ *(higher in spirit arm)*
[\/RESULT]
    `,
  },
  {
    id: 'xi-9-ex-3',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'examples',
    title: 'NCERT Example 9.3: Dynamic Lift on a Boeing Aircraft Wing & Speed Gain',
    sourceBadge: 'NCERT Ch 9 Example (Aerodynamics)',
    pyqTag: 'NCERT Solved Example • Aerofoil Bernoulli Lift',
    content: `
[STATEMENT]
A fully loaded Boeing aircraft has a mass of **$m = 3.3 \\times 10^5\\text{ kg}$**. Its total wing area is **$A = 500\\text{ m}^2$**. It is in level flight with a speed of **$960\\text{ km h}^{-1}$**. Estimate:
1. The **pressure difference ($\\Delta P$)** between the lower and upper surfaces of the wings.
2. The **fractional increase in speed of air** on the upper surface relative to the lower surface ($\\rho_{\\text{air}} = 1.2\\text{ kg m}^{-3}, \\; g = 9.8\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Pressure Difference Sustaining Weight in Level Flight:**
   $$\\Delta P \\cdot A = m g \\implies \\Delta P = \\frac{(3.3 \\times 10^5)(9.8)}{500} = 6468\\text{ Pa} \\approx \\mathbf{6.5 \\times 10^3\\text{ N m}^{-2}}$$

2. **Convert Cruising Airspeed into $\\text{m s}^{-1}$:**
   $$v_{\\text{avg}} = \\frac{960 \\times 1000}{3600} = \\frac{800}{3} \\approx 266.7\\text{ m s}^{-1}$$

3. **Apply Horizontal Bernoulli Equation ($P_{\\text{bot}} - P_{\\text{top}} = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$):**
   Setting $v_{\\text{avg}} = \\frac{v_2 + v_1}{2}$ and $\\Delta v = v_2 - v_1$:
   $$\\Delta P = \\rho_{\\text{air}} v_{\\text{avg}} \\Delta v \\implies \\frac{\\Delta v}{v_{\\text{avg}}} = \\frac{\\Delta P}{\\rho_{\\text{air}}\\,v_{\\text{avg}}^2}$$
   $$\\frac{\\Delta v}{v_{\\text{avg}}} = \\frac{6468}{1.2 \\times (266.7)^2} = \\frac{6468}{85333} = 0.0758 \\approx \\mathbf{8\\%}$$
[\/DERIVATION]

[RESULT]
* **Pressure Difference:** $\\mathbf{6.5 \\times 10^3\\text{ Pa}}$ | **Fractional Upper-Wing Speed Boost:** $\\mathbf{\\approx 8\\%}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-9-ex-4',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'examples',
    title: 'NCERT Example 9.4: Measuring Viscosity of a Thin Lubricant Film',
    sourceBadge: 'NCERT Ch 9 Example (Viscosity)',
    pyqTag: 'NCERT Solved Example • Coefficient of Viscosity',
    content: `
[STATEMENT]
A metal block of area **$A = 0.10\\text{ m}^2$** is connected to a **$0.010\\text{ kg}$** mass via a string passing over an ideal frictionless pulley. A liquid film of thickness **$l = 0.30\\text{ mm}$** lies between the block and a horizontal table. When released, the block moves to the right with a **constant speed of $v = 0.085\\text{ m s}^{-1}$**. Find the **coefficient of viscosity ($\\eta$)** of the liquid ($g = 9.8\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Applied Tangential Shear Force ($F = m g$ at constant speed):**
   Because the block moves with zero acceleration, the viscous force exerted by the thin liquid film balances string tension $m g$:
   $$F = (0.010\\text{ kg})(9.8\\text{ m s}^{-2}) = 0.098\\text{ N}$$
2. **Velocity Gradient Across Uniform Thin Film ($l = 0.30\\text{ mm} = 3.0 \\times 10^{-4}\\text{ m}$):**
   $$\\frac{v}{l} = \\frac{0.085\\text{ m s}^{-1}}{3.0 \\times 10^{-4}\\text{ m}} = 283.3\\text{ s}^{-1}$$
3. **Compute Coefficient of Viscosity ($\\eta = \\dfrac{F/A}{v/l} = \\dfrac{F l}{A v}$):**
   $$\\eta = \\frac{(0.098)(3.0 \\times 10^{-4})}{(0.10)(0.085)} = \\frac{2.94 \\times 10^{-5}}{8.5 \\times 10^{-3}} = \\mathbf{3.46 \\times 10^{-3}\\text{ Pa s}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\eta = 3.46 \\times 10^{-3}\\text{ Pa s}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-9-ex-5',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'examples',
    title: "NCERT Example 9.5: Terminal Velocity of a Copper Ball Falling in Viscous Oil",
    sourceBadge: "NCERT Ch 9 Example (Stokes' Law)",
    pyqTag: 'NCERT Solved Example • Terminal Speed & Oil Viscosity',
    content: `
[STATEMENT]
The terminal velocity of a copper ball of radius **$a = 2.0\\text{ mm}$** falling through a tank of oil at $20^\\circ\\text{C}$ is **$v_t = 6.5\\text{ cm s}^{-1}$**. Compute the **viscosity of the oil ($\\eta$)** given density of oil $\\sigma = 1.5 \\times 10^3\\text{ kg m}^{-3}$, density of copper $\\rho = 8.9 \\times 10^3\\text{ kg m}^{-3}$, and $g = 9.8\\text{ m s}^{-2}$.
[\/STATEMENT]

[DERIVATION]
1. **Convert Parameters to SI Units:**
   - Sphere radius: $a = 2.0\\text{ mm} = 2.0 \\times 10^{-3}\\text{ m}$.
   - Terminal speed: $v_t = 6.5\\text{ cm s}^{-1} = 6.5 \\times 10^{-2}\\text{ m s}^{-1}$.
   - Net buoyant-corrected density: $\\rho - \\sigma = (8.9 - 1.5)\\times 10^3 = 7.4 \\times 10^3\\text{ kg m}^{-3}$.
2. **Invert Terminal Velocity Formula ($v_t = \\dfrac{2 a^2 (\\rho - \\sigma) g}{9 \\eta}$):**
   $$\\eta = \\frac{2\\,a^2\\,(\\rho - \\sigma)\\,g}{9\\,v_t} = \\frac{2 \\times (2.0 \\times 10^{-3})^2 \\times (7.4 \\times 10^3) \\times 9.8}{9 \\times 6.5 \\times 10^{-2}}$$
   $$\\eta = \\frac{0.5802}{0.585} = 0.9917\\text{ Pa s} \\approx \\mathbf{0.99\\text{ Pa s}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\eta \\approx 0.99\\text{ Pa s}} \\; (9.9\\text{ poise})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-9-exc-1',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'exercises',
    title: 'NCERT Exercise 9.1: Water Capillary Rise & Excess Pressure Inside a Soap Bubble',
    sourceBadge: 'NCERT Ch 9 Exercise (Surface Tension)',
    pyqTag: 'NCERT Exercise • Capillary Ascent & Soap Bubble Pressure',
    content: `
[STATEMENT]
1. Find the **capillary rise ($h$)** of pure water inside a vertical glass capillary tube of radius **$a = 0.05\\text{ cm}$** ($S_{\\text{water}} = 7.3 \\times 10^{-2}\\text{ N m}^{-1}$, $\\theta = 0^\\circ$, $\\rho = 1000\\text{ kg m}^{-3}$, $g = 9.8\\text{ m s}^{-2}$).
2. Calculate the **excess pressure ($\\Delta P$)** inside a spherical soap bubble of radius **$R = 2.0\\text{ mm}$** if the surface tension of soap solution is **$S = 2.50 \\times 10^{-2}\\text{ N m}^{-1}$**. *(What total pressure exists inside an air bubble of the same radius $40\\text{ cm}$ beneath this soap solution surface if $\\rho = 1.20 \\times 10^3\\text{ kg m}^{-3}$ and $P_a = 1.01 \\times 10^5\\text{ Pa}$?)*
[\/STATEMENT]

[DERIVATION]
1. **Part 1 — Capillary Rise ($h = \\dfrac{2 S \\cos\\theta}{\\rho g a}$, with $a = 0.05\\text{ cm} = 5.0 \\times 10^{-4}\\text{ m}$):**
   $$h = \\frac{2 \\times (7.3 \\times 10^{-2}) \\times \\cos 0^\\circ}{(1000)(9.8)(5.0 \\times 10^{-4})} = \\frac{0.146}{4.9} = 0.0298\\text{ m} = \\mathbf{2.98\\text{ cm}}$$

2. **Part 2 — Excess Pressure in Soap Bubble in Air ($2$ free surfaces, $\\Delta P = \\dfrac{4S}{R}$):**
   Given $R = 2.0\\text{ mm} = 2.0 \\times 10^{-3}\\text{ m}$:
   $$\\Delta P_{\\text{soap}} = \\frac{4 \\times 2.50 \\times 10^{-2}}{2.0 \\times 10^{-3}} = \\mathbf{50\\text{ Pa}}$$

3. **Bonus Extension — Submerged Air Bubble ($1$ free surface, $\\Delta P = \\dfrac{2S}{R}$):**
   $$\\Delta P_{\\text{air}} = \\frac{2S}{R} = \\mathbf{25\\text{ Pa}}$$
   $$P_{\\text{inside}} = P_a + \\rho g d + \\frac{2S}{R} = 1.01 \\times 10^5 + (1200)(9.8)(0.40) + 25 = 101{,}000 + 4704 + 25 \\approx \\mathbf{1.06 \\times 10^5\\text{ Pa}}$$
[\/DERIVATION]

[RESULT]
* **Capillary Rise:** $\\mathbf{2.98\\text{ cm}}$ | **Soap Bubble Excess Pressure:** $\\mathbf{50\\text{ Pa}}$ | **Submerged Air Bubble $P_{\\text{in}}$:** $\\mathbf{1.06 \\times 10^5\\text{ Pa}}$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. HIGH-YIELD COMPETENCY & JEE/NEET EDGE QUESTIONS (10 CBQs)
     ========================================================================== */
  {
    id: 'xi-9-cbq-1',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Why Two Streamlines Can Never Intersect Each Other',
    sourceBadge: 'CBSE Assertion–Reason Trap',
    pyqTag: 'CBQ • Steady Flow Properties',
    content: `
**Assertion (A):** Two streamlines in a steady fluid flow can never cross or intersect each other.  
**Reason (R):** At any intersection point, a fluid particle would have two different directions of velocity simultaneously, violating the definition of steady flow.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>The tangent drawn to a streamline at any point gives the unique instantaneous velocity vector $\\vec{v}$ of fluid passing that point. Crossing lines would yield two simultaneous tangents — two incompatible flow directions at one point!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-2',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason): Connected Unequal Soap Bubbles & Air Flow Direction',
    sourceBadge: 'CBSE / JEE Classic Trap',
    pyqTag: 'CBQ • Excess Pressure & Laplace Balance',
    content: `
**Assertion (A):** When two soap bubbles of unequal radii $r_1 < r_2$ are connected via an open glass stopcock tube, the **smaller bubble shrinks while the larger bubble grows bigger**.  
**Reason (R):** Excess internal pressure inside a soap bubble is inversely proportional to its radius ($\\Delta P = \\frac{4S}{r}$), so the smaller bubble has higher internal air pressure than the larger bubble.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>Since $P_{\\text{small}} = P_a + \\frac{4S}{r_1} > P_{\\text{large}} = P_a + \\frac{4S}{r_2}$, air spontaneously flows down the pressure gradient from the <strong>smaller</strong> bubble into the <strong>larger</strong> bubble until the smaller bubble collapses!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-3',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 3 (Assertion–Reason): Water in a Capillary Tube of Insufficient Length',
    sourceBadge: 'CBSE Conceptual Trap',
    pyqTag: 'CBQ • Meniscus Self-Adjustment',
    content: `
**Assertion (A):** If a glass capillary tube dipped into water is shorter than the calculated Jurin capillary height $h$, water gushes smoothly out of its top as a continuous fountain.  
**Reason (R):** For a capillary of insufficient height $h' < h$, the meniscus adjusts by increasing its radius of curvature $R'$ so that $R' = \\frac{h R}{h'}$ keeps $P_{\\text{under meniscus}} = P_a - \\rho g h'$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: (A) is FALSE, while (R) is TRUE.</strong></p>
    <p>Water <strong>never</strong> overflows out of a short capillary because gravitational energy conservation forbids perpetual fountains! Instead, water climbs to the rim ($h'$) and the concave meniscus flattens (radius $R'$ widens and contact angle increases toward $90^\\circ$) until equilibrium $h' R' = h R$ holds.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-4',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 4 (Case-Study): Raindrop Coalescence (8 Drops → 1 Drop) — Terminal Speed & Energy Released',
    sourceBadge: 'CBSE Case Study / JEE–NEET',
    pyqTag: 'CBQ • Terminal Speed Scaling & Surface Energy',
    content: `
Eight identical spherical raindrops, each of radius $r$ and falling steadily through air at terminal speed **$v_t = 1.5\\text{ m s}^{-1}$**, coalesce in mid-air into one single larger spherical drop of radius $R$ (having surface tension $S$):
1. Express the coalesced radius **$R$** in terms of $r$, and compute its new **terminal velocity ($V_t$)**.
2. How much **surface energy ($\\Delta U$)** is released during this coalescence?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Volume Conservation & Terminal Speed ($v_t \\propto a^2$):</strong>
        $$\\frac{4}{3}\\pi R^3 = 8 \\cdot \\frac{4}{3}\\pi r^3 \\implies \\mathbf{R = 2r}$$
        $$\\frac{V_t}{v_t} = \\left(\\frac{R}{r}\\right)^2 = 2^2 = 4 \\implies V_t = 4(1.5) = \\mathbf{6.0\\text{ m s}^{-1}}$$
      </li>
      <li><strong>Surface Energy Released (Drop Surface Area Shrinks!):</strong>
        $$A_i = 8(4\\pi r^2) = 32\\pi r^2, \\qquad A_f = 4\\pi R^2 = 4\\pi (2r)^2 = 16\\pi r^2$$
        $$\\Delta U = S(A_i - A_f) = \\mathbf{16\\pi r^2 S} = \\mathbf{4\\pi R^2 S} \\; (\\text{warms the merged drop slightly!})$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-5',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: "CBQ 5 (Graph Analysis): Interpreting Speed–Time Graph of a Sphere in Viscous Glycerine",
    sourceBadge: 'CBSE Competency Graph',
    pyqTag: 'CBQ • v(t) Kinematics in Viscous Medium',
    content: `
A solid steel ball ($\\rho = 7.8 \\times 10^3\\text{ kg m}^{-3}$) is released gently ($v = 0$ at $t = 0$) from the top surface of a tall jar filled with viscous glycerine ($\\sigma = 1.3 \\times 10^3\\text{ kg m}^{-3}$):
1. Calculate its **initial downward acceleration $a_0$** at the exact instant $t = 0$ (take $g = 9.8\\text{ m s}^{-2}$).
2. Sketch/describe the shape of its **$v(t)$ vs. $t$** curve and state why its **slope $dv/dt$** continuously decreases to zero.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Initial Acceleration at $t = 0$ ($F_v = 6\\pi\\eta a(0) = 0$):</strong>
        Only gravity and buoyancy act at release:
        $$a_0 = \\frac{mg - F_B}{m} = g\\left(1 - \\frac{\\sigma}{\\rho}\\right) = 9.8\\left(1 - \\frac{1.3}{7.8}\\right) = 9.8 \\times \\frac{5}{6} \\approx \\mathbf{8.17\\text{ m s}^{-2}}$$
      </li>
      <li><strong>Shape of $v(t)$ Graph:</strong>
        The curve starts at the origin with positive slope $a_0 = 8.17\\text{ m s}^{-2}$, is <strong>concave downward</strong>, and flattens asymptotically onto the horizontal terminal-velocity plateau $v = v_t$ because viscous drag $6\\pi\\eta a v$ climbs with $v$ until $a = a_0 - \\frac{6\\pi\\eta a}{m}v \\to 0$!
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-6',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 6 (Torricelli Range): Tank Height H = 20 m with Symmetric Orifices',
    sourceBadge: 'JEE Main / NEET Efflux Classic',
    pyqTag: 'CBQ • Torricelli Efflux & Equal Range Depth',
    content: `
A large open water tank filled to depth **$H = 20\\text{ m}$** stands on level ground ($g = 10\\text{ m s}^{-2}$). A tiny hole is punctured at depth **$h = 5.0\\text{ m}$** below the free top surface. Find:
1. **Speed of efflux ($v$)** right as water leaves the hole.
2. **Horizontal range ($R$)** where the jet strikes ground.
3. **Second hole depth ($h'$)** that gives the exact same horizontal range $R$, and the **maximum possible range ($R_{\\max}$)**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Efflux Speed:</strong> $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5.0} = \\mathbf{10\\text{ m s}^{-1}}$.</li>
      <li><strong>Horizontal Range:</strong>
        $$R = 2\\sqrt{h(H - h)} = 2\\sqrt{5(20 - 5)} = 2\\sqrt{75} = \\mathbf{10\\sqrt{3}\\text{ m} \\approx 17.32\\text{ m}}$$
      </li>
      <li><strong>Symmetric Depth & Peak Range:</strong> Swapping $h$ and $(H - h)$ leaves $h(H - h)$ unchanged, so **$h' = H - h = \\mathbf{15\\text{ m}}$** gives identical range $17.32\\text{ m}$; maximum range occurs at $h = H/2 = 10\\text{ m}$, giving **$R_{\\max} = H = \\mathbf{20\\text{ m}}$**.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-7',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 7: Work Conservation in Hydraulic Lift — Stroke Ratio vs. Force Ratio',
    sourceBadge: 'CBSE / JEE Mechanics Ratio',
    pyqTag: 'CBQ • Pascal Lift Stroke & Radius Scaling',
    content: `
A hydraulic press has cylindrical pistons of radii **$r_1 = 2.0\\text{ cm}$** and **$r_2 = 20\\text{ cm}$**. Pushing down on the small piston by **$d_1 = 50\\text{ cm}$** lifts a crate of weight $W$ steadily:
1. Find the **Mechanical Advantage ($W / F_1$)**.
2. How far **$d_2$** does the crate rise in one stroke?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Force Amplification (Scales as Radius Squared!):</strong>
        $$\\frac{W}{F_1} = \\frac{A_2}{A_1} = \\left(\\frac{r_2}{r_1}\\right)^2 = \\left(\\frac{20}{2.0}\\right)^2 = \\mathbf{100}$$
      </li>
      <li><strong>Volume / Work Conservation ($A_1 d_1 = A_2 d_2$):</strong>
        $$d_2 = d_1\\left(\\frac{r_1}{r_2}\\right)^2 = \\frac{50\\text{ cm}}{100} = \\mathbf{0.50\\text{ cm} \\; (5.0\\text{ mm})}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-8',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 8: Isothermal Coalescence of Two Soap Bubbles in Vacuum ($R = \\sqrt{r_1^2 + r_2^2}$)',
    sourceBadge: 'JEE Advanced / NEET Surface Energy',
    pyqTag: 'CBQ • Isothermal Soap Bubble Merging',
    content: `
Two spherical soap bubbles of radii **$r_1 = 3.0\\text{ cm}$** and **$r_2 = 4.0\\text{ cm}$** coalesce **isothermally in vacuum** (zero external ambient pressure, $P_o = 0$). Calculate the radius **$R$** of the single combined soap bubble formed.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Total moles of trapped gas stay conserved ($n_1 + n_2 = n$), and by Ideal Gas Law at constant $T$ ($P_1 V_1 + P_2 V_2 = P V$). Since vacuum makes $P_i = \\dfrac{4S}{r}$ directly:</p>
    $$\\left(\\frac{4S}{r_1}\\right)\\left(\\frac{4}{3}\\pi r_1^3\\right) + \\left(\\frac{4S}{r_2}\\right)\\left(\\frac{4}{3}\\pi r_2^3\\right) = \\left(\\frac{4S}{R}\\right)\\left(\\frac{4}{3}\\pi R^3\\right)$$
    $$r_1^2 + r_2^2 = R^2 \\implies R = \\sqrt{3^2 + 4^2} = \\mathbf{5.0\\text{ cm}}$$
    <p><em>Remark:</em> When coalescing in vacuum isothermally, total surface area is conserved ($R^2 = r_1^2 + r_2^2$)! (If external atmospheric pressure $P_a > 0$ exists, then $P_a(R^3 - r_1^3 - r_2^3)$ enters alongside $4S$.)</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-9',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 9: Tilted Capillary Tube — Vertical Ascent Height vs. Slant Liquid Length',
    sourceBadge: 'JEE / NEET Capillary Geometry',
    pyqTag: 'CBQ • Slant Capillary Tube Equilibrium',
    content: `
Pure water rises vertically by **$h = 3.0\\text{ cm}$** inside a vertical glass capillary tube. If the tube is now tilted cleanly at angle **$\\alpha = 60^\\circ$** to the vertical:
1. What happens to the **vertical height** of the meniscus above the reservoir?
2. Compute the **slant length ($l$)** along the glass tube filled by water.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Vertical Height Unchanged ($h = 3.0\\text{ cm}$):</strong> Hydrostatic pressure balance $\\frac{2S\\cos\\theta}{a} = \\rho g h$ depends only on vertical column head $h$!</li>
      <li><strong>Slant Length ($l = h / \\cos\\alpha$):</strong>
        $$l = \\frac{h}{\\cos 60^\\circ} = \\frac{3.0}{0.5} = \\mathbf{6.0\\text{ cm}}$$
        <em>Verify by Forces:</em> Weight of slant column $(\\pi a^2 l\\rho g)$ has component $\\pi a^2 l\\rho g\\cos\\alpha$ along the tube, balancing upward capillary pull $2\\pi a S\\cos\\theta$!
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-9-cbq-10',
    classLevel: 'XI',
    chapterNum: 9,
    category: 'competitive',
    title: 'CBQ 10: Bernoulli Uplift on a Hut Roof During a High-Speed Storm Gale',
    sourceBadge: 'CBSE / NCERT Storm Roof Lift',
    pyqTag: 'CBQ • Aerodynamic Pressure Drop on Roof',
    content: `
During a cyclonic storm, air blows horizontally at speed **$v = 40\\text{ m s}^{-1}$** directly over a flat roof of area **$A = 250\\text{ m}^2$**, while indoor air beneath the roof remains essentially stagnant ($v_{\\text{in}} = 0$). Given $\\rho_{\\text{air}} = 1.2\\text{ kg m}^{-3}$:
1. Calculate the **pressure difference ($P_{\\text{in}} - P_{\\text{out}}$)** across the roof.
2. Calculate the **total upward lift force** acting on the roof!

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Bernoulli Pressure Difference ($\\Delta P = \\frac{1}{2}\\rho_{\\text{air}} v^2$):</strong>
        $$\\Delta P = \\frac{1}{2}(1.2)(40)^2 = 0.6 \\times 1600 = \\mathbf{960\\text{ Pa}}$$
      </li>
      <li><strong>Net Upward Force ($F = \\Delta P \\cdot A$):</strong>
        $$F = 960 \\times 250 = \\mathbf{2.4 \\times 10^5\\text{ N}} \\; (\\text{equivalent to weight of } \\approx 24.5\\text{ tonnes!})$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
