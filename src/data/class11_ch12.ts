import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH12_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch12-kinetic-theory';

export const CLASS11_CH12_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH12_REAL_VS_IDEAL: {
    caption:
      'Figure 12.1: Deviation of real gases from Ideal Gas behaviour — curves of PV/(μT) vs. P at three temperatures (T₁ > T₂ > T₃) converging unanimously toward the ideal constant line R as pressure P → 0.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Graph plotting PV divided by mu T against pressure P showing curves for T1 greater than T2 greater than T3 approaching ideal gas constant R as P approaches zero">
        <defs>
          <marker id="xi11-c12-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Real Gases Approaching Ideal Behaviour at Low P &amp; High T</text>

        <rect x="24" y="40" width="632" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Axes -->
        <line x1="94" y1="224" x2="438" y2="224" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c12-ax1)" />
        <line x1="94" y1="224" x2="94" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c12-ax1)" />
        <text x="446" y="228" fill="#0f172a" font-size="10.2" font-weight="700">Pressure P →</text>
        <text x="84" y="64" text-anchor="end" fill="#0f172a" font-size="10" font-weight="700">PV / μT</text>

        <!-- Ideal Gas Horizontal Dashed Line at y = 148 (R) -->
        <line x1="94" y1="148" x2="416" y2="148" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6 4" />
        <circle cx="94" cy="148" r="4.8" fill="#0f172a" />
        <text x="82" y="152" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="800">R</text>
        <rect x="312" y="128" width="96" height="18" rx="5" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="360" y="140" text-anchor="middle" fill="#334155" font-size="8.8" font-weight="800">IDEAL GAS LINE</text>

        <!-- T1 (Highest Temp - Closest to Ideal, slight upward rise) -->
        <path d="M 94 148 Q 204 144 398 112" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round" />
        <text x="404" y="114" fill="#0369a1" font-size="9.5" font-weight="800">T₁ (Highest)</text>

        <!-- T2 (Medium Temp - Slight dip then rise) -->
        <path d="M 94 148 Q 178 164 268 158 T 398 128" fill="none" stroke="#059669" stroke-width="2.8" stroke-linecap="round" />
        <text x="404" y="132" fill="#065f46" font-size="9.5" font-weight="800">T₂</text>

        <!-- T3 (Lowest Temp - Deep attractive dip then steep repulsion rise) -->
        <path d="M 94 148 Q 174 210 258 194 T 398 156" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round" />
        <text x="404" y="162" fill="#be123c" font-size="9.5" font-weight="800">T₃ (Lowest)</text>

        <!-- Summary Callout Card on Right -->
        <rect x="488" y="64" width="152" height="168" rx="10" fill="#ecfeff" stroke="#22d3ee" />
        <text x="564" y="84" text-anchor="middle" fill="#155e75" font-size="9.6" font-weight="800">IDEAL GAS LIMIT</text>
        <line x1="504" y1="94" x2="624" y2="94" stroke="#67e8f9" />
        <text x="564" y="114" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="800">T₁ &gt; T₂ &gt; T₃</text>
        <text x="564" y="136" text-anchor="middle" fill="#334155" font-size="8.8" font-weight="700">High T &amp; Low P:</text>
        <text x="564" y="151" text-anchor="middle" fill="#0369a1" font-size="9" font-weight="800">• Intermolecular force ≈ 0</text>
        <text x="564" y="167" text-anchor="middle" fill="#0369a1" font-size="9" font-weight="800">• Molecular vol ≪ V</text>
        <line x1="504" y1="184" x2="624" y2="184" stroke="#67e8f9" />
        <text x="564" y="203" text-anchor="middle" fill="#155e75" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace">lim (PV/μT) = R</text>
        <text x="564" y="218" text-anchor="middle" fill="#0e7490" font-size="8.6" font-weight="700" font-family="JetBrains Mono, monospace">P → 0</text>
      </svg>
    `,
  },

  XI11_CH12_PRESSURE_BOX: {
    caption:
      'Figure 12.2: Elastic wall collision inside a cubical gas vessel — a molecule of mass m reversing its x-velocity (vₓ → −vₓ) transfers +2mvₓ impulse to shaded wall of area A across swept volume A vₓ Δt.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Cubical gas container illustrating a gas molecule colliding elastically with the shaded right wall of area A and rebounding with velocity minus vx">
        <defs>
          <marker id="xi11-c12-ar-b" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c12-ar-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Kinetic Theory Pressure Derivation: Elastic Wall Impact (P = ⅓ n m v²_rms)</text>

        <!-- Left 3D Cube Diagram -->
        <rect x="20" y="40" width="372" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Back face of cube -->
        <rect x="116" y="72" width="160" height="132" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- Front face -->
        <rect x="74" y="102" width="160" height="132" fill="none" stroke="#334155" stroke-width="2" />
        <!-- Connecting edges -->
        <line x1="74" y1="102" x2="116" y2="72" stroke="#334155" stroke-width="1.8" />
        <line x1="234" y1="102" x2="276" y2="72" stroke="#334155" stroke-width="1.8" />
        <line x1="74" y1="234" x2="116" y2="204" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
        <line x1="234" y1="234" x2="276" y2="204" stroke="#334155" stroke-width="1.8" />

        <!-- Shaded Right Impact Face (Area A) -->
        <polygon points="234,102 276,72 276,204 234,234" fill="#cffafe" fill-opacity="0.78" stroke="#0284c7" stroke-width="2.2" />
        <text x="292" y="140" fill="#0369a1" font-size="10" font-weight="800">Shaded Wall</text>
        <text x="292" y="154" fill="#0369a1" font-size="9.5" font-weight="700">Area = A</text>

        <!-- Swept Volume Slab inside right wall -->
        <rect x="176" y="114" width="76" height="88" fill="#e0f2fe" fill-opacity="0.45" stroke="#38bdf8" stroke-dasharray="3 2" />
        <text x="214" y="218" text-anchor="middle" fill="#0369a1" font-size="8.6" font-weight="800">Slab V_hit = A·vₓΔt</text>

        <!-- Incoming & Rebounding Molecule -->
        <circle cx="152" cy="148" r="6" fill="#0284c7" stroke="#ffffff" stroke-width="1.4" />
        <line x1="158" y1="148" x2="246" y2="148" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-c12-ar-b)" />
        <text x="196" y="139" text-anchor="middle" fill="#0369a1" font-size="9.2" font-weight="800">+vₓ (In)</text>

        <circle cx="252" cy="166" r="5.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4" />
        <line x1="246" y1="166" x2="158" y2="166" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c12-ar-r)" />
        <text x="196" y="182" text-anchor="middle" fill="#be123c" font-size="9.2" font-weight="800">−vₓ (Bounce)</text>

        <text x="154" y="250" text-anchor="middle" fill="#475569" font-size="9.2" font-weight="700">Half move +x, half move −x</text>

        <!-- Right Step-by-Step Math Box -->
        <rect x="406" y="40" width="254" height="222" rx="12" fill="#eef2ff" stroke="#818cf8" />
        <text x="533" y="64" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800">MOMENTUM TRANSFER AUDIT</text>
        <line x1="424" y1="74" x2="642" y2="74" stroke="#a5b4fc" />
        <text x="424" y="96" fill="#1e1b4b" font-size="9.3" font-weight="700">1. Impulse to wall per hit:</text>
        <text x="434" y="112" fill="#be123c" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">Δp_wall = mvₓ − (−mvₓ) = 2mvₓ</text>
        <text x="424" y="136" fill="#1e1b4b" font-size="9.3" font-weight="700">2. Hitting molecules in Δt:</text>
        <text x="434" y="152" fill="#0369a1" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">N_hit = ½ n (A vₓ Δt)</text>
        <text x="424" y="176" fill="#1e1b4b" font-size="9.3" font-weight="700">3. Isotropic symmetry:</text>
        <text x="434" y="192" fill="#3730a3" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">vₓ² = vᵧ² = v_z² = ⅓ v²_rms</text>
        <rect x="424" y="210" width="218" height="36" rx="8" fill="#ffffff" stroke="#4f46e5" />
        <text x="533" y="232" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">P = ⅓ n m v²_rms = ⅓ ρ v²_rms</text>
      </svg>
    `,
  },

  XI11_CH12_MEAN_FREE_PATH: {
    caption:
      'Figure 12.3: Concept of Mean Free Path (ℓ) — random straight segments (ℓ₁, ℓ₂, ℓ₃) between successive collisions alongside the effective exclusion collision cylinder of cross-section π d² swept by molecule of diameter d.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Left panel shows zig-zag free paths l1 l2 l3 between gas collisions; right panel shows swept collision cylinder of diameter 2d and cross-section pi d squared">
        <defs>
          <marker id="xi11-c12-mfp" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Mean Free Path (ℓ = 1 / √2 n π d²): Zig-Zag Flight &amp; Swept Cylinder</text>

        <!-- LEFT: Zig-Zag Trajectory -->
        <rect x="18" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="50" width="222" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="143" y="65" text-anchor="middle" fill="#155e75" font-size="9.6" font-weight="800">ZIG-ZAG FREE FLIGHT TRAJECTORY</text>

        <!-- Path segments -->
        <polyline points="56,196 126,112 204,176 268,96 296,158" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round" />
        <!-- Target stationary molecules hit along bends -->
        <circle cx="56" cy="196" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6" />
        <circle cx="126" cy="112" r="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.4" />
        <circle cx="204" cy="176" r="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.4" />
        <circle cx="268" cy="96" r="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.4" />
        <!-- Collision shock rings -->
        <circle cx="126" cy="112" r="13" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2" />
        <circle cx="204" cy="176" r="13" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2" />
        <circle cx="268" cy="96" r="13" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2" />

        <text x="80" y="144" fill="#0369a1" font-size="10" font-weight="800">ℓ₁</text>
        <text x="166" y="136" fill="#0369a1" font-size="10" font-weight="800">ℓ₂</text>
        <text x="230" y="130" fill="#0369a1" font-size="10" font-weight="800">ℓ₃</text>

        <rect x="34" y="220" width="282" height="30" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="175" y="239" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">ℓ = (ℓ₁ + ℓ₂ + … + ℓ_N) / N = v̄ / ν_coll</text>

        <!-- RIGHT: Collision Cylinder of Radius d (Diameter 2d) -->
        <rect x="348" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="50" width="256" height="22" rx="7" fill="#fef3c7" stroke="#fbbf24" />
        <text x="490" y="65" text-anchor="middle" fill="#92400e" font-size="9.6" font-weight="800">SWEPT COLLISION CYLINDER (Area = πd²)</text>

        <!-- Cylinder body -->
        <rect x="406" y="108" width="194" height="82" fill="#fef9c3" fill-opacity="0.65" stroke="#d97706" stroke-width="1.6" />
        <ellipse cx="406" cy="149" rx="14" ry="41" fill="#fde68a" fill-opacity="0.7" stroke="#d97706" stroke-width="1.6" />
        <ellipse cx="600" cy="149" rx="14" ry="41" fill="#fde68a" fill-opacity="0.45" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2" />

        <!-- Moving molecule (diameter d) & grazed target -->
        <circle cx="406" cy="149" r="20" fill="#0ea5e9" fill-opacity="0.85" stroke="#0369a1" stroke-width="1.8" />
        <line x1="426" y1="149" x2="544" y2="149" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-c12-mfp)" />
        <text x="484" y="140" text-anchor="middle" fill="#0369a1" font-size="9.2" font-weight="800">Length = v̄ Δt</text>

        <!-- Grazing target inside boundary -->
        <circle cx="526" cy="108" r="20" fill="#94a3b8" fill-opacity="0.55" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 2" />
        <text x="562" y="98" fill="#475569" font-size="8.6" font-weight="700">Center within d → HIT!</text>

        <!-- Dimension bar on left: radius = d -->
        <line x1="376" y1="108" x2="376" y2="149" stroke="#b45309" stroke-width="1.8" />
        <text x="369" y="132" text-anchor="end" fill="#b45309" font-size="9.5" font-weight="800">r = d</text>

        <rect x="364" y="216" width="282" height="36" rx="8" fill="#fffbeb" stroke="#fcd34d" />
        <text x="505" y="232" text-anchor="middle" fill="#92400e" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">Relative Motion Correction (v_rel = √2 v̄):</text>
        <text x="505" y="245" text-anchor="middle" fill="#78350f" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">ℓ = 1 / (√2 n π d²) = k_B T / (√2 π d² P)</text>
      </svg>
    `,
  },
};

export const CLASS11_CH12_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (5 High-Yield Short-Notes Cards)
     ========================================================================== */
  {
    id: 'xi-12-not-1',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'derivations',
    title: '12.1 Ideal Gas Equation, Gas Laws & Real Gas Deviations',
    sourceBadge: 'NCERT Ch 12 §12.1–12.3',
    pyqTag: 'NCERT Ch 12 • Ideal Gas Laws & Real Gas Deviations',
    content: `[STATEMENT]
- **Perfect Gas Equation:** Relates pressure $P$, volume $V$, moles $\\mu$, molecules $N$, number density $n = N/V$, and Kelvin temperature $T$:
$$P V = \\mu R T = N k_B T \\implies P = n k_B T \\qquad \\left(R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1},\\; k_B = \\frac{R}{N_A} = 1.38 \\times 10^{-23}\\text{ J K}^{-1}\\right)$$
[/STATEMENT]

[DIAGRAM:XI11_CH12_REAL_VS_IDEAL]

[DERIVATION]
* **Boyle's Law ($T, \\mu$ constant):** $P V = \\text{constant} \\implies P_1 V_1 = P_2 V_2$ (isothermal pressure–volume inversion).
* **Charles's Law ($P, \\mu$ constant):** $V \\propto T \\implies \\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$ (absolute Kelvin temperature proportionality).
* **Dalton's Law of Partial Pressures:** Total pressure of a non-reacting gas mixture equals the sum of individual partial pressures ($P_{\\text{total}} = P_1 + P_2 + \\dots = (\\mu_1 + \\mu_2 + \\dots)\\frac{RT}{V}$).

**Board Tip:** Real gases behave ideally strictly at **low pressure and high temperature** (making molecular size and intermolecular forces negligible); all $PV/\\mu T$ vs. $P$ isotherms converge to $R$ as $P \\to 0$.
[/DERIVATION]

[RESULT]
$$P V = \\mu R T = N k_B T \\qquad k_B = \\frac{R}{N_A} \\qquad \\text{Ideal Gas Limit: Low } P,\\; \\text{High } T$$
[/RESULT]`,
  },
  {
    id: 'xi-12-not-2',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'derivations',
    title: '12.2 Kinetic Theory Postulates & Pressure of an Ideal Gas',
    sourceBadge: 'NCERT Ch 12 §12.4',
    pyqTag: 'NCERT Ch 12 • Kinetic Postulates & Ideal Gas Pressure',
    content: `[STATEMENT]
- **Kinetic Pressure Formula:** Gas pressure equals momentum transfer rate from elastic molecular impacts on container walls:
$$P = \\frac{1}{3} n m \\overline{v^2} = \\frac{1}{3} \\frac{M}{V} v_{\\text{rms}}^2 = \\frac{1}{3} \\rho v_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{E_{\\text{trans}}}{V}\\right)$$
[/STATEMENT]

[DIAGRAM:XI11_CH12_PRESSURE_BOX]

[DERIVATION]
1. **Identical Point Masses:** A gas contains vast numbers of identical molecules acting as tiny point-mass spheres.
2. **Negligible Molecular Volume:** Total volume occupied by gas molecules is tiny compared to container volume $V$.
3. **Random Motion:** Molecules move ceaselessly in random directions obeying Newton's laws of motion.
4. **Elastic Instantaneous Collisions:** All molecule–molecule and molecule–wall collisions are **perfectly elastic** with negligible contact duration.
5. **No Intermolecular Forces:** Molecules exert zero forces on each other except during brief collision impacts.

<details class="flux-derivation-box" id="deriv-ch12-ideal-gas-pressure">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Kinetic Pressure Formula ($P = \\frac{1}{3}\\rho v_{\\text{rms}}^2$) via 3D Cubical Vessel</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="3D cubical gas vessel showing molecule rebounding elastically from shaded wall of area A inside swept slab A vx dt">
<defs>
<marker id="deriv-c12-pg-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-sky-f"/></marker>
<marker id="deriv-c12-pg-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="302" height="224" rx="10" class="ds-panel"/>
<rect x="316" y="6" width="218" height="224" rx="10" class="ds-panel"/>
<text x="157" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Elastic Wall Impact in Cubical Box</text>
<rect x="78" y="64" width="144" height="114" fill="none" class="ds-muted" stroke-width="1.3" stroke-dasharray="4 3"/>
<rect x="44" y="90" width="144" height="114" fill="none" class="ds-ink-s" stroke-width="1.8"/>
<line x1="44" y1="90" x2="78" y2="64" class="ds-ink-s" stroke-width="1.5"/>
<line x1="188" y1="90" x2="222" y2="64" class="ds-ink-s" stroke-width="1.5"/>
<line x1="44" y1="204" x2="78" y2="178" class="ds-muted" stroke-width="1.3" stroke-dasharray="4 3"/>
<line x1="188" y1="204" x2="222" y2="178" class="ds-ink-s" stroke-width="1.5"/>
<polygon points="188,90 222,64 222,178 188,204" class="ds-sky-f" fill-opacity="0.28"/>
<polygon points="188,90 222,64 222,178 188,204" fill="none" class="ds-sky-s" stroke-width="1.8"/>
<rect x="136" y="102" width="68" height="78" class="ds-indigo-f" fill-opacity="0.16" stroke-width="1"/>
<text x="234" y="128" font-size="10" font-weight="700" class="ds-ink">Wall Area A</text>
<text x="166" y="192" text-anchor="middle" font-size="9.2" font-weight="700" class="ds-ink">Slab A vₓ Δt</text>
<circle cx="112" cy="132" r="4.5" class="ds-sky-f"/>
<line x1="118" y1="132" x2="198" y2="132" class="ds-sky-s" stroke-width="2" marker-end="url(#deriv-c12-pg-in)"/>
<text x="154" y="122" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">+vₓ</text>
<circle cx="198" cy="152" r="4.5" class="ds-rose-f"/>
<line x1="192" y1="152" x2="112" y2="152" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-c12-pg-out)"/>
<text x="154" y="168" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">−vₓ</text>
<text x="425" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Momentum Rate Steps</text>
<rect x="330" y="44" width="190" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="425" y="63" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">1. Impulse per hit:</text>
<text x="425" y="79" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">Δp_wall = 2 m vₓ</text>
<rect x="330" y="96" width="190" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="425" y="115" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">2. Hitting count (½ factor):</text>
<text x="425" y="131" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">N_hit = ½ n (A vₓ Δt)</text>
<rect x="330" y="148" width="190" height="66" rx="8" class="ds-bg" stroke-width="1"/>
<text x="425" y="167" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">3. Isotropic x-average:</text>
<text x="425" y="185" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">vₓ² = ⅓ v²_rms</text>
<text x="425" y="203" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">⇒ P = ⅓ n m v²_rms</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Kinetic Derivation</h4>
<ol class="flux-deriv-steps">
<li><strong>Single Wall Impulse:</strong> A molecule with velocity $(v_x, v_y, v_z)$ rebounds elastically off a right wall ($\\perp x$) to $(-v_x, v_y, v_z)$. Momentum imparted to the wall is:
$$\\Delta p_{\\text{wall}} = mv_x - (-mv_x) = 2mv_x$$</li>
<li><strong>Number of Hits in Interval $\\Delta t$:</strong> Molecules reaching wall area $A$ in time $\\Delta t$ occupy slab volume $A v_x \\Delta t$. Because equal halves move $+x$ and $-x$, introduce the exact <strong>$\\frac{1}{2}$ directional factor</strong>:
$$N_{\\text{hit}} = \\frac{1}{2} n\\,(A v_x\\,\\Delta t)$$</li>
<li><strong>Force &amp; Pressure:</strong> Total wall impulse is $\\Delta P_{\\text{tot}} = (2mv_x)\\left(\\frac{1}{2}n A v_x\\Delta t\\right) = n m A v_x^2\\Delta t$:
$$F = \\frac{\\Delta P_{\\text{tot}}}{\\Delta t} = n m A \\overline{v_x^2} \\implies P = \\frac{F}{A} = n m \\overline{v_x^2}$$</li>
<li><strong>Isotropic Symmetry:</strong> Random 3D motion gives $\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2}$. Since $\\overline{v^2} = \\overline{v_x^2} + \\overline{v_y^2} + \\overline{v_z^2}$, substitute $\\overline{v_x^2} = \\frac{1}{3}\\overline{v^2}$:
$$P = \\frac{1}{3} n m \\overline{v^2} = \\frac{1}{3}\\frac{M}{V}v_{\\text{rms}}^2 = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{E_{\\text{trans}}}{V}\\right)$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$P = \\frac{1}{3} n m \\overline{v^2} = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{E_{\\text{trans}}}{V}\\right)$$
[/RESULT]`,
  },
  {
    id: 'xi-12-not-3',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'derivations',
    title: '12.3 Kinetic Temperature & Molecular Speeds',
    sourceBadge: 'NCERT Ch 12 §12.4',
    pyqTag: 'NCERT Ch 12 • Kinetic Interpretation of Temperature & v_rms',
    content: `[STATEMENT]
- **Kinetic Interpretation of Temperature:** Average translational KE depends **ONLY on absolute temperature $T$ in kelvin** (independent of gas molar mass $M$, pressure $P$, or volume $V$):
$$\\overline{E}_{\\text{molecule}} = \\frac{1}{2} m \\overline{v^2} = \\frac{3}{2} k_B T \\qquad E_{\\text{mole}} = \\frac{3}{2} R T$$
- **RMS Speed Spotlight:**
$$v_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}} = \\sqrt{\\frac{3 R T}{M}} = \\sqrt{\\frac{3 P}{\\rho}}$$
[/STATEMENT]

[DERIVATION]
**Exam Trap:** Speed ordering obeys **$v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$** in exact ratio **$\\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2} \\approx 1.73 : 1.60 : 1.41$**. Always convert temperature to **kelvin** before scaling $v_{\\text{rms}} \\propto \\sqrt{T}$ — doubling $v_{\\text{rms}}$ from $27^\\circ\\text{C}$ ($300\\text{ K}$) requires **$1200\\text{ K} = 927^\\circ\\text{C}$**, NOT $108^\\circ\\text{C}$!

<details class="flux-derivation-box" id="deriv-ch12-kinetic-temp-rms">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Micro-to-Macro Temperature Bridge ($\\overline{E} = \\frac{3}{2}k_B T$) &amp; All Three $v_{\\text{rms}}$ Forms</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 232" width="100%" role="img" aria-label="Microscopic kinetic pressure PV equals two-thirds E_trans bridged with macroscopic PV equals N k_B T to prove average kinetic energy equals three halves k_B T">
<defs>
<marker id="deriv-c12-kt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-indigo-f"/></marker>
</defs>
<rect x="6" y="6" width="290" height="220" rx="10" class="ds-panel"/>
<rect x="304" y="6" width="230" height="220" rx="10" class="ds-panel"/>
<text x="151" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Microscopic ↔ Macroscopic Bridge</text>
<rect x="24" y="42" width="254" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="151" y="60" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">Micro Kinetic Pressure Law:</text>
<text x="151" y="77" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">PV = ⅓ N m v²_rms = ⅔ E_trans</text>
<line x1="151" y1="88" x2="151" y2="108" class="ds-indigo-s" stroke-width="1.8" marker-end="url(#deriv-c12-kt-arr)"/>
<rect x="24" y="110" width="254" height="40" rx="8" class="ds-bg" stroke-width="1"/>
<text x="151" y="128" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">Macro Ideal Gas Law:</text>
<text x="151" y="143" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">PV = N k_B T = μ R T</text>
<line x1="151" y1="152" x2="151" y2="170" class="ds-indigo-s" stroke-width="1.8" marker-end="url(#deriv-c12-kt-arr)"/>
<rect x="24" y="172" width="254" height="40" rx="8" class="ds-bg" stroke-width="1"/>
<text x="151" y="190" text-anchor="middle" font-size="10.4" font-weight="700" class="ds-ink">Equate Both: ⅔ E_trans = N k_B T</text>
<text x="151" y="205" text-anchor="middle" font-size="10.4" font-weight="700" class="ds-ink">⇒ Ē_molecule = ½ m v²_rms = ³⁄₂ k_B T</text>
<text x="419" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Three Equivalent v_rms Forms</text>
<rect x="320" y="44" width="198" height="46" rx="8" class="ds-bg" stroke-width="1"/>
<text x="419" y="64" text-anchor="middle" font-size="10.4" font-weight="700" class="ds-ink">1. Molecular: v_rms = √(3k_B T / m)</text>
<text x="419" y="81" text-anchor="middle" font-size="9.5" font-weight="600" class="ds-muted">(Single molecule mass m)</text>
<rect x="320" y="102" width="198" height="46" rx="8" class="ds-bg" stroke-width="1"/>
<text x="419" y="122" text-anchor="middle" font-size="10.4" font-weight="700" class="ds-ink">2. Molar: v_rms = √(3RT / M)</text>
<text x="419" y="139" text-anchor="middle" font-size="9.5" font-weight="600" class="ds-muted">(Use M in kg mol⁻¹!)</text>
<rect x="320" y="160" width="198" height="48" rx="8" class="ds-bg" stroke-width="1"/>
<text x="419" y="180" text-anchor="middle" font-size="10.4" font-weight="700" class="ds-ink">3. Macro Density: v_rms = √(3P / ρ)</text>
<text x="419" y="197" text-anchor="middle" font-size="9.5" font-weight="600" class="ds-muted">(Directly from P = ⅓ ρ v²_rms)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Temperature &amp; Speed Proof</h4>
<ol class="flux-deriv-steps">
<li>Multiply kinetic pressure $P = \\frac{1}{3}\\frac{N}{V}m\\overline{v^2}$ by volume $V$ and factor out total translational kinetic energy $E_{\\text{trans}} = N\\left(\\frac{1}{2}m\\overline{v^2}\\right)$:
$$P V = \\frac{2}{3} N\\left(\\frac{1}{2} m \\overline{v^2}\\right) = \\frac{2}{3} E_{\\text{trans}} \\implies P = \\frac{2}{3}\\left(\\frac{E_{\\text{trans}}}{V}\\right)$$</li>
<li>Equate with the ideal gas law $PV = N k_B T$:
$$\\frac{2}{3} E_{\\text{trans}} = N k_B T \\implies \\overline{E}_{\\text{molecule}} = \\frac{E_{\\text{trans}}}{N} = \\frac{1}{2} m v_{\\text{rms}}^2 = \\frac{3}{2} k_B T$$</li>
<li>Multiply by Avogadro's number $N_A$ ($N_A k_B = R$, molar mass $M = N_A m$) to obtain molar energy $E_{\\text{mole}} = \\frac{3}{2}RT$ and solve for $v_{\\text{rms}}$:
$$v_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}} = \\sqrt{\\frac{3 R T}{M}} = \\sqrt{\\frac{3 P}{\\rho}}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$\\overline{E}_{\\text{molecule}} = \\frac{3}{2} k_B T \\qquad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3P}{\\rho}} \\qquad v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$$
[/RESULT]`,
  },
  {
    id: 'xi-12-not-4',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'derivations',
    title: '12.4 Degrees of Freedom, Equipartition & Specific Heat Capacities (Interactive Studio)',
    sourceBadge: 'NCERT Ch 12 §12.5–12.6 (Interactive Studio)',
    pyqTag: 'NCERT Ch 12 • Equipartition, f, γ & Gas Mixtures',
    content: `[STATEMENT]
- **Law of Equipartition of Energy:** In thermal equilibrium at absolute temperature $T$, each quadratic degree of freedom carries an average energy of **$\\frac{1}{2} k_B T$ per molecule** ($\\frac{1}{2}RT$ per mole):
$$U = \\frac{f}{2}\\,\\mu R T \\qquad C_v = \\frac{f}{2}R \\qquad C_p = \\left(\\frac{f}{2} + 1\\right)R \\qquad \\gamma = 1 + \\frac{2}{f}$$
[/STATEMENT]

[DERIVATION]
| Gas Type | Active $f$ | $C_v$ | $C_p$ | $\\gamma = 1 + 2/f$ |
| :--- | :---: | :--- | :--- | :---: |
| **Monoatomic ($\\text{He, Ne, Ar}$)** | $3$ | $\\frac{3}{2}R$ | $\\frac{5}{2}R$ | **$1.67$** ($\\frac{5}{3}$) |
| **Rigid Diatomic ($\\text{H}_2, \\text{N}_2, \\text{O}_2$)** | $5$ | $\\frac{5}{2}R$ | $\\frac{7}{2}R$ | **$1.40$** ($\\frac{7}{5}$) |
| **Vibrating Diatomic (high $T$)** | $7$ | $\\frac{7}{2}R$ | $\\frac{9}{2}R$ | **$1.29$** ($\\frac{9}{7}$) |
| **Rigid Non-Linear Polyatomic ($\\text{H}_2\\text{O, CH}_4$)** | $6$ | $3R$ | $4R$ | **$1.33$** ($\\frac{4}{3}$) |

* **Solids (Dulong–Petit Law):** $6$ quadratic vibrational modes ($3$ KE + $3$ PE) $\\implies U = 3RT \\implies C = 3R \\approx 25\\text{ J mol}^{-1}\\text{ K}^{-1}$.
* **Water ($\\text{H}_2\\text{O}$):** $3\\text{ atoms} \\times 3R \\implies C \\approx 9R \\approx 75\\text{ J mol}^{-1}\\text{ K}^{-1}$.
* **Ideal Gas Mixture:** $C_{v,\\text{mix}} = \\dfrac{\\mu_1 C_{v1} + \\mu_2 C_{v2}}{\\mu_1 + \\mu_2}$ and $\\gamma_{\\text{mix}} = \\dfrac{\\mu_1 C_{p1} + \\mu_2 C_{p2}}{\\mu_1 C_{v1} + \\mu_2 C_{v2}}$.

<details class="flux-derivation-box" id="deriv-ch12-equipartition-specific-heats">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Equipartition Degrees of Freedom, Specific Heats ($\\gamma = 1 + 2/f$) &amp; Mixture Proof</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 232" width="100%" role="img" aria-label="Degrees of freedom breakdown across Monoatomic 3T, Rigid Diatomic 3T plus 2R, and Polyatomic 3T plus 3R molecules">
<defs>
<marker id="deriv-c12-eq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-sky-f"/></marker>
</defs>
<rect x="6" y="6" width="170" height="220" rx="10" class="ds-panel"/>
<rect x="184" y="6" width="172" height="220" rx="10" class="ds-panel"/>
<rect x="364" y="6" width="170" height="220" rx="10" class="ds-panel"/>
<text x="91" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Monoatomic (He, Ar)</text>
<line x1="91" y1="96" x2="125" y2="96" class="ds-sky-s" stroke-width="1.6" marker-end="url(#deriv-c12-eq-arr)"/>
<line x1="91" y1="96" x2="91" y2="62" class="ds-sky-s" stroke-width="1.6" marker-end="url(#deriv-c12-eq-arr)"/>
<line x1="91" y1="96" x2="67" y2="116" class="ds-sky-s" stroke-width="1.6" marker-end="url(#deriv-c12-eq-arr)"/>
<circle cx="91" cy="96" r="11" class="ds-block" stroke-width="1.8"/>
<text x="91" y="148" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">3 Translational (3T)</text>
<text x="91" y="168" text-anchor="middle" font-size="10" font-weight="600" class="ds-muted">0 Rot (point mass I≈0)</text>
<text x="91" y="196" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">f = 3 ⇒ γ = 5/3 = 1.67</text>
<text x="270" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Rigid Diatomic (N₂, O₂)</text>
<line x1="242" y1="96" x2="298" y2="96" class="ds-ink-s" stroke-width="3"/>
<circle cx="242" cy="96" r="9.5" class="ds-block" stroke-width="1.8"/>
<circle cx="298" cy="96" r="9.5" class="ds-block" stroke-width="1.8"/>
<path d="M 270 68 C 282 68 282 124 270 124" fill="none" class="ds-rose-s" stroke-width="1.5" stroke-dasharray="3 2"/>
<ellipse cx="270" cy="96" rx="14" ry="28" fill="none" class="ds-emerald-s" stroke-width="1.4" stroke-dasharray="3 2"/>
<text x="270" y="148" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">3 Trans + 2 Rot (3T+2R)</text>
<text x="270" y="168" text-anchor="middle" font-size="10" font-weight="600" class="ds-muted">(+2 Vib at high T ⇒ f=7)</text>
<text x="270" y="196" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">f = 5 ⇒ γ = 7/5 = 1.40</text>
<text x="449" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Polyatomic (CH₄, H₂O)</text>
<line x1="449" y1="74" x2="424" y2="112" class="ds-ink-s" stroke-width="2.4"/>
<line x1="449" y1="74" x2="474" y2="112" class="ds-ink-s" stroke-width="2.4"/>
<line x1="424" y1="112" x2="474" y2="112" class="ds-ink-s" stroke-width="2"/>
<circle cx="449" cy="74" r="8" class="ds-block" stroke-width="1.8"/>
<circle cx="424" cy="112" r="8" class="ds-block" stroke-width="1.8"/>
<circle cx="474" cy="112" r="8" class="ds-block" stroke-width="1.8"/>
<text x="449" y="148" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">3 Trans + 3 Rot (3T+3R)</text>
<text x="449" y="168" text-anchor="middle" font-size="10" font-weight="600" class="ds-muted">Non-zero I on all 3 axes</text>
<text x="449" y="196" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">f = 6 ⇒ γ = 4/3 = 1.33</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Equipartition &amp; Mixture Proof</h4>
<ol class="flux-deriv-steps">
<li>By Equipartition, each active degree of freedom contributes $\\frac{1}{2}k_B T$ per molecule, so $1\\text{ mole}$ holds internal energy:
$$U = f\\left(\\frac{1}{2}k_B T\\right)N_A = \\frac{f}{2}RT$$</li>
<li>Differentiate $U$ with respect to temperature $T$ at constant volume ($\\mu = 1\\text{ mol}$):
$$C_v = \\frac{dU}{dT} = \\frac{f}{2}R$$</li>
<li>Apply Mayer's Relation $C_p = C_v + R$ and compute the adiabatic index $\\gamma = C_p / C_v$:
$$C_p = \\left(\\frac{f}{2} + 1\\right)R, \\qquad \\gamma = \\frac{(f/2 + 1)R}{(f/2)R} = 1 + \\frac{2}{f}$$</li>
<li><strong>Gas Mixture Conservation ($U_{\\text{mix}} = U_1 + U_2$):</strong> Differentiating $(\\mu_1 C_{v1} + \\mu_2 C_{v2})T = (\\mu_1 + \\mu_2)C_{v,\\text{mix}}T$ gives:
$$C_{v,\\text{mix}} = \\frac{\\mu_1 C_{v1} + \\mu_2 C_{v2}}{\\mu_1 + \\mu_2}, \\qquad \\gamma_{\\text{mix}} = \\frac{\\mu_1 C_{p1} + \\mu_2 C_{p2}}{\\mu_1 C_{v1} + \\mu_2 C_{v2}}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$U = \\frac{f}{2}\\mu RT \\qquad C_v = \\frac{f}{2}R \\qquad \\gamma = 1 + \\frac{2}{f} \\qquad C_{\\text{solid}} = 3R,\\; C_{\\text{water}} = 9R$$
[/RESULT]`,
  },
  {
    id: 'xi-12-not-5',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'derivations',
    title: '12.5 Mean Free Path (ℓ) & Collision Frequency',
    sourceBadge: 'NCERT Ch 12 §12.7',
    pyqTag: 'NCERT Ch 12 • Mean Free Path & Scaling Traps',
    content: `[STATEMENT]
- **Mean Free Path ($\\ell$):** Average straight-line distance travelled by a molecule between two consecutive elastic collisions:
$$\\ell = \\frac{1}{\\sqrt{2}\\,n\\,\\pi d^2} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2\\,P} = \\frac{m}{\\sqrt{2}\\,\\pi d^2\\,\\rho} \\qquad \\nu_{\\text{coll}} = \\frac{\\bar{v}}{\\ell} = \\sqrt{2}\\,n\\,\\pi d^2\\,\\bar{v}$$
[/STATEMENT]

[DIAGRAM:XI11_CH12_MEAN_FREE_PATH]

[DERIVATION]
* **Molecular Diameter ($d$):** $\\ell \\propto \\frac{1}{d^2}$ — doubling molecular diameter cuts mean free path to **$\\frac{\\ell}{4}$**.
* **Constant Volume / Number Density ($n = \\text{const}$):** Heating speeds molecules up so $\\nu_{\\text{coll}} \\propto \\sqrt{T}$ rises, YET **$\\ell$ stays completely UNCHANGED**!
* **Constant Pressure ($P = \\text{const}$):** $\\ell \\propto T$ — heating expands the gas, lowers $n$, and lengthens mean free path linearly.

<details class="flux-derivation-box" id="deriv-ch12-mean-free-path">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Mean Free Path ($\\ell = \\frac{1}{\\sqrt{2}n\\pi d^2} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$) via Collision Cylinder</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="Zig-zag molecular trajectory segments l1 l2 l3 alongside swept exclusion cylinder of radius d and length v_bar dt">
<defs>
<marker id="deriv-c12-mf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-sky-f"/></marker>
</defs>
<rect x="6" y="6" width="236" height="224" rx="10" class="ds-panel"/>
<rect x="250" y="6" width="284" height="224" rx="10" class="ds-panel"/>
<text x="124" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Zig-Zag Path (ℓ₁, ℓ₂, ℓ₃)</text>
<polyline points="38,172 90,94 148,154 196,76 220,132" fill="none" class="ds-sky-s" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="38" cy="172" r="5" class="ds-sky-f"/>
<circle cx="90" cy="94" r="5.5" class="ds-indigo-f"/>
<circle cx="148" cy="154" r="5.5" class="ds-indigo-f"/>
<circle cx="196" cy="76" r="5.5" class="ds-indigo-f"/>
<circle cx="90" cy="94" r="9.5" fill="none" class="ds-amber-s" stroke-width="1.3" stroke-dasharray="3 2"/>
<circle cx="148" cy="154" r="9.5" fill="none" class="ds-amber-s" stroke-width="1.3" stroke-dasharray="3 2"/>
<circle cx="196" cy="76" r="9.5" fill="none" class="ds-amber-s" stroke-width="1.3" stroke-dasharray="3 2"/>
<text x="56" y="124" font-size="10.5" font-weight="700" class="ds-ink">ℓ₁</text>
<text x="118" y="114" font-size="10.5" font-weight="700" class="ds-ink">ℓ₂</text>
<text x="164" y="108" font-size="10.5" font-weight="700" class="ds-ink">ℓ₃</text>
<text x="124" y="206" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">ℓ = (ℓ₁ + ℓ₂ + … + ℓ_N) / N</text>
<text x="392" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Exclusion Cylinder (Diameter 2d)</text>
<rect x="298" y="80" width="166" height="72" class="ds-amber-f" fill-opacity="0.16" stroke-width="1.4"/>
<rect x="298" y="80" width="166" height="72" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<ellipse cx="298" cy="116" rx="10" ry="36" class="ds-amber-f" fill-opacity="0.28" stroke-width="1.4"/>
<ellipse cx="298" cy="116" rx="10" ry="36" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<ellipse cx="464" cy="116" rx="10" ry="36" fill="none" class="ds-amber-s" stroke-width="1.4" stroke-dasharray="3 2"/>
<circle cx="298" cy="116" r="16" class="ds-sky-f" fill-opacity="0.72"/>
<circle cx="298" cy="116" r="16" fill="none" class="ds-sky-s" stroke-width="1.5"/>
<line x1="316" y1="116" x2="416" y2="116" class="ds-sky-s" stroke-width="2" marker-end="url(#deriv-c12-mf-arr)"/>
<text x="366" y="106" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">Length = v̄ Δt</text>
<circle cx="404" cy="80" r="15" fill="none" class="ds-rose-s" stroke-width="1.4" stroke-dasharray="3 2"/>
<text x="454" y="64" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-ink">Centre within d ⇒ Hit</text>
<line x1="274" y1="80" x2="274" y2="152" class="ds-rose-s" stroke-width="1.5"/>
<text x="268" y="120" text-anchor="end" font-size="10" font-weight="700" class="ds-ink">2d</text>
<text x="392" y="182" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">Swept Volume = πd² (v̄ Δt)</text>
<text x="392" y="206" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">Relative motion (√2 v̄) ⇒ ℓ = 1/(√2 n πd²)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Collision Cylinder Proof</h4>
<ol class="flux-deriv-steps">
<li>A molecule of diameter $d$ collides with any target molecule whose centre passes within distance $d$ ($\\frac{d}{2} + \\frac{d}{2} = d$).</li>
<li>In time $\\Delta t$, moving at mean speed $\\bar{v}$, the molecule sweeps an exclusion cylinder of cross-sectional area $\\pi d^2$ and length $\\bar{v}\\Delta t$ (volume $= \\pi d^2 \\bar{v}\\Delta t$).</li>
<li>Multiplying by number density $n = N/V$ gives collision count $n\\pi d^2\\bar{v}\\Delta t$; dividing distance $\\bar{v}\\Delta t$ by collision count gives the stationary-target estimate:
$$\\ell_0 = \\frac{\\bar{v}\\Delta t}{n\\pi d^2\\bar{v}\\Delta t} = \\frac{1}{n\\pi d^2}$$</li>
<li>Because all surrounding molecules also move thermally with average relative speed $\\bar{v}_{\\text{rel}} = \\sqrt{2}\\,\\bar{v}$, insert the $\\sqrt{2}$ relative-velocity correction and substitute $n = P/(k_B T)$:
$$\\ell = \\frac{1}{\\sqrt{2}\\,n\\pi d^2} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$\\ell = \\frac{1}{\\sqrt{2}\\,n\\pi d^2} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P} \\qquad \\nu_{\\text{coll}} = \\frac{\\bar{v}}{\\ell} = \\sqrt{2}\\,n\\pi d^2\\,\\bar{v}$$
[/RESULT]`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (7 Rationalised Problems; Ex 12.1–12.10)
     ========================================================================== */
  {
    id: 'xi-12-ex-1',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'examples',
    title: 'NCERT Example 12.1: Intermolecular Spacing Ratio Between Steam & Liquid Water',
    sourceBadge: 'NCERT Ch 12 Example 12.1 (Molecular Scale)',
    pyqTag: 'NCERT Solved Example • Density to Molecular Spacing',
    content: `
[STATEMENT]
The density of water is **$1000\\text{ kg m}^{-3}$** while the density of water vapour (steam) at $100^\\circ\\text{C}$ and $1\\text{ atm}$ pressure is **$0.6\\text{ kg m}^{-3}$**. Volume of a molecule multiplied by total molecules gives molecular volume; compare the **average intermolecular distance** in steam vs. liquid water!
[\/STATEMENT]

[DERIVATION]
1. **Compare Volume Occupied Per Gram (Inverse Density Ratio):**
   For equal fixed mass $M$, volume scales inversely as density ($V = M/\\rho$):
   $$\\frac{V_{\\text{steam}}}{V_{\\text{water}}} = \\frac{\\rho_{\\text{water}}}{\\rho_{\\text{steam}}} = \\frac{1000}{0.6} \\approx \\mathbf{1.67 \\times 10^3}$$
2. **Relate Macroscopic Volume to Linear Molecular Separation ($V \\propto r^3$):**
   If $N$ molecules share volume $V$, each occupies a tiny cube of edge length $d \\propto V^{1/3}$:
   $$\\frac{d_{\\text{steam}}}{d_{\\text{water}}} = \\left(\\frac{V_{\\text{steam}}}{V_{\\text{water}}}\\right)^{1/3} = (1667)^{1/3} \\approx \\mathbf{11.9 \\approx 12}$$
   *(Since water molecules sit roughly $2\\text{ \\AA}$ apart, steam molecules sit roughly $24\\text{ \\AA}$ apart — proving vapours are vastly sparser than liquids!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\frac{V_{\\text{steam}}}{V_{\\text{water}}} \\approx 1.67 \\times 10^3} \\qquad \\mathbf{\\frac{d_{\\text{steam}}}{d_{\\text{water}}} \\approx 12}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-12-exc-1',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.1: Fraction of Molecular Volume Occupied by Oxygen at STP',
    sourceBadge: 'NCERT Ch 12 Exercise 12.1',
    pyqTag: 'NCERT Exercise • Molecular Packing Fraction at STP',
    content: `
[STATEMENT]
Estimate the **fraction of molecular volume to the actual volume occupied by oxygen gas at STP**. Take the diameter of an oxygen molecule to be **$3\\text{ \\AA}$** ($1\\text{ mole}$ at STP occupies $22.4\\text{ L}$).
[\/STATEMENT]

[DERIVATION]
1. **Volume of One Spherical Oxygen Molecule ($r = d/2 = 1.5\\text{ \\AA} = 1.5 \\times 10^{-10}\\text{ m}$):**
   $$V_1 = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}(3.1416)(1.5 \\times 10^{-10})^3 = 1.414 \\times 10^{-29}\\text{ m}^3$$
2. **Actual Molecular Volume in $1\\text{ Mole}$ ($N_A = 6.022 \\times 10^{23}$):**
   $$V_{\\text{mol}} = N_A V_1 = (6.022 \\times 10^{23})(1.414 \\times 10^{-29}) = 8.51 \\times 10^{-6}\\text{ m}^3$$
3. **Compare Against STP Molar Container Volume ($V_{\\text{STP}} = 22.4\\text{ L} = 22.4 \\times 10^{-3}\\text{ m}^3$):**
   $$\\text{Fraction} = \\frac{V_{\\text{mol}}}{V_{\\text{STP}}} = \\frac{8.51 \\times 10^{-6}}{22.4 \\times 10^{-3}} = \\mathbf{3.80 \\times 10^{-4}} \\; (\\approx 0.038\\%)$$
   *(This confirms over **$99.96\\%$** of oxygen gas at STP is empty vacuum space!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\text{Occupied Fraction} \\approx 3.8 \\times 10^{-4} \\; (0.04\\%)}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-12-exc-2',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.4: Mass of Oxygen Withdrawn From a 30 Litre Steel Cylinder',
    sourceBadge: 'NCERT Ch 12 Exercise 12.4',
    pyqTag: 'NCERT Exercise • Ideal Gas Cylinder Mass Balance',
    content: `
[STATEMENT]
An oxygen cylinder of volume **$30\\text{ litres}$** has an initial gauge pressure of **$15\\text{ atm}$** and a temperature of **$27^\\circ\\text{C}$**. After some oxygen is withdrawn from the cylinder, the gauge pressure drops to **$11\\text{ atm}$** and its temperature drops to **$17^\\circ\\text{C}$**. Estimate the **mass of oxygen taken out** of the cylinder. ($R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$, molecular mass of $\\text{O}_2 = 32\\text{ u}$).
[\/STATEMENT]

[DERIVATION]
Convert all readings strictly to SI units ($V = 30\\text{ L} = 30 \\times 10^{-3}\\text{ m}^3$, $M = 0.032\\text{ kg mol}^{-1}$):
1. **Initial Moles ($P_1 = 15 \\times 1.013 \\times 10^5 = 1.5195 \\times 10^6\\text{ Pa}, \\; T_1 = 300\\text{ K}$):**
   $$\\mu_1 = \\frac{P_1 V}{R T_1} = \\frac{(1.5195 \\times 10^6)(30 \\times 10^{-3})}{8.314 \\times 300} = 18.276\\text{ mol} \\implies m_1 = 18.276 \\times 0.032 = 0.5848\\text{ kg}$$
2. **Remaining Moles ($P_2 = 11 \\times 1.013 \\times 10^5 = 1.1143 \\times 10^6\\text{ Pa}, \\; T_2 = 290\\text{ K}$):**
   $$\\mu_2 = \\frac{P_2 V}{R T_2} = \\frac{(1.1143 \\times 10^6)(30 \\times 10^{-3})}{8.314 \\times 290} = 13.865\\text{ mol} \\implies m_2 = 13.865 \\times 0.032 = 0.4437\\text{ kg}$$
3. **Mass of Oxygen Withdrawn:**
   $$\\Delta m = m_1 - m_2 = 0.5848 - 0.4437 = \\mathbf{0.141\\text{ kg}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\Delta m \\approx 0.141\\text{ kg} \\; (141\\text{ g})}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-12-exc-3',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.5: Volume of an Air Bubble Rising From 40 m Lake Depth',
    sourceBadge: 'NCERT Ch 12 Exercise 12.5',
    pyqTag: 'NCERT Exercise • Combined Gas Law & Hydrostatic Depth',
    content: `
[STATEMENT]
An air bubble of volume **$1.0\\text{ cm}^3$** rises from the bottom of a lake **$40\\text{ m}$ deep** at a temperature of **$12^\\circ\\text{C}$**. To what **volume does it grow** when it reaches the surface, which is at a temperature of **$35^\\circ\\text{C}$**? ($P_{\\text{atm}} = 1.013 \\times 10^5\\text{ Pa}, \\; \\rho_{\\text{water}} = 1000\\text{ kg m}^{-3}$).
[\/STATEMENT]

[DERIVATION]
1. **Bottom Pressure ($P_1$) & Kelvin Temperature ($T_1$):**
   $$P_1 = P_{\\text{atm}} + \\rho g h = 1.013 \\times 10^5 + (1000)(9.8)(40) = 4.933 \\times 10^5\\text{ Pa}$$
   $$T_1 = 12 + 273 = 285\\text{ K}, \\qquad V_1 = 1.0\\text{ cm}^3$$
2. **Surface Conditions:** $P_2 = 1.013 \\times 10^5\\text{ Pa}$, $\\; T_2 = 35 + 273 = 308\\text{ K}$.
3. **Apply Combined Gas Law $\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}$ (fixed air moles in bubble):**
   $$V_2 = \\frac{P_1 V_1 T_2}{P_2 T_1} = \\frac{(4.933 \\times 10^5)(1.0)(308)}{(1.013 \\times 10^5)(285)} = 5.263\\text{ cm}^3 \\approx \\mathbf{5.3\\text{ cm}^3}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{V_{\\text{surface}} \\approx 5.3\\text{ cm}^3}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-12-exc-4',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.6: Total Number of Air Molecules Inside a 25 m³ Room',
    sourceBadge: 'NCERT Ch 12 Exercise 12.6',
    pyqTag: 'NCERT Exercise • Boltzmann Molecule Count N = PV/(k_B T)',
    content: `
[STATEMENT]
Estimate the **total number of air molecules** (inclusive of oxygen, nitrogen, water vapour, and other constituents) in a room of capacity **$25.0\\text{ m}^3$** at a temperature of **$27^\\circ\\text{C}$** and **$1\\text{ atm}$ pressure**. ($k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **List Known SI State Variables:**
   $P = 1.013 \\times 10^5\\text{ Pa}$, $\\; V = 25.0\\text{ m}^3$, $\\; T = 27 + 273 = 300\\text{ K}$.
2. **Use Boltzmann Form of Ideal Gas Equation ($P V = N k_B T$):**
   Notice $N$ counts *all* non-reacting molecules uniformly regardless of chemical identity:
   $$N = \\frac{P V}{k_B T} = \\frac{(1.013 \\times 10^5)(25.0)}{(1.38 \\times 10^{-23})(300)} = \\frac{2.5325 \\times 10^6}{4.14 \\times 10^{-21}} = \\mathbf{6.12 \\times 10^{26}\\text{ molecules}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{N \\approx 6.1 \\times 10^{26}\\text{ air molecules}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-12-exc-5',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.9: Temperature Where Argon RMS Speed Matches Helium at −20°C',
    sourceBadge: 'NCERT Ch 12 Exercise 12.9',
    pyqTag: 'NCERT Exercise • Matching v_rms Across Molar Masses',
    content: `
[STATEMENT]
At what **temperature** is the **root mean square (rms) speed** of an atom in an **argon gas cylinder** equal to the rms speed of a **helium gas atom at $-20^\\circ\\text{C}$**? (Atomic mass of $\\text{Ar} = 39.9\\text{ u}$, of $\\text{He} = 4.0\\text{ u}$).
[\/STATEMENT]

[DERIVATION]
1. **Convert Helium Temperature Strictly to Kelvin:**
   $$T_{\\text{He}} = -20 + 273 = \\mathbf{253\\text{ K}}$$
2. **Equate $v_{\\text{rms}} = \\sqrt{\\dfrac{3 R T}{M}}$ for Both Gases:**
   $$\\sqrt{\\frac{3 R T_{\\text{Ar}}}{M_{\\text{Ar}}}} = \\sqrt{\\frac{3 R T_{\\text{He}}}{M_{\\text{He}}}} \\implies \\frac{T_{\\text{Ar}}}{M_{\\text{Ar}}} = \\frac{T_{\\text{He}}}{M_{\\text{He}}}$$
3. **Solve for $T_{\\text{Ar}}$:**
   $$T_{\\text{Ar}} = T_{\\text{He}}\\left(\\frac{M_{\\text{Ar}}}{M_{\\text{He}}}\\right) = 253 \\times \\frac{39.9}{4.0} = \\mathbf{2523.7\\text{ K} \\approx 2.52 \\times 10^3\\text{ K}} \\; (\\approx 2251^\\circ\\text{C})$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{T_{\\text{Ar}} \\approx 2.52 \\times 10^3\\text{ K} \\; (2251^\\circ\\text{C})}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-12-exc-6',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.10: Mean Free Path & Collision Frequency of Nitrogen Gas',
    sourceBadge: 'NCERT Ch 12 Exercise 12.10',
    pyqTag: 'NCERT Exercise • Mean Free Path & Collision Rate',
    content: `
[STATEMENT]
Estimate the **mean free path ($\\ell$)** and **collision frequency ($\\nu$)** of a nitrogen molecule in a cylinder containing nitrogen at **$2.0\\text{ atm}$** and temperature **$17^\\circ\\text{C}$**. Take the **radius** of a nitrogen molecule to be roughly **$1.0\\text{ \\AA}$**. Compare collision time with free-flight time between collisions (molecular mass of $\\text{N}_2 = 28.0\\text{ u}$).
[\/STATEMENT]

[DERIVATION]
1. **Number Density $n = \\dfrac{P}{k_B T}$ ($P = 2.0 \\times 1.013 \\times 10^5 = 2.026 \\times 10^5\\text{ Pa}, \\; T = 290\\text{ K}$):**
   $$n = \\frac{2.026 \\times 10^5}{(1.38 \\times 10^{-23})(290)} = 5.062 \\times 10^{25}\\text{ m}^{-3}$$
2. **Mean Free Path ($\\ell$, using molecular DIAMETER $d = 2r = 2.0\\text{ \\AA} = 2.0 \\times 10^{-10}\\text{ m}$):**
   $$\\ell = \\frac{1}{\\sqrt{2}\\,n\\,\\pi d^2} = \\frac{1}{(1.4142)(5.062 \\times 10^{25})(3.1416)(2.0 \\times 10^{-10})^2} = \\mathbf{1.11 \\times 10^{-7}\\text{ m}}$$
3. **Thermal Speed & Collision Frequency ($\\nu = v_{\\text{rms}} / \\ell$):**
   $$v_{\\text{rms}} = \\sqrt{\\frac{3 R T}{M}} = \\sqrt{\\frac{3(8.314)(290)}{0.028}} = 508.2\\text{ m s}^{-1} \\approx 5.1 \\times 10^2\\text{ m s}^{-1}$$
   $$\\nu = \\frac{v_{\\text{rms}}}{\\ell} = \\frac{5.1 \\times 10^2}{1.11 \\times 10^{-7}} \\approx \\mathbf{4.6 \\times 10^9\\text{ s}^{-1}}$$
4. **Free Flight Time ($\\tau$) vs. Impact Duration ($t_{\\text{hit}}$):**
   $\\tau = \\frac{1}{\\nu} \\approx 2.2 \\times 10^{-10}\\text{ s}$, whereas impact duration $t_{\\text{hit}} \\sim \\frac{d}{v} \\approx \\frac{2.0 \\times 10^{-10}}{508} \\approx 4 \\times 10^{-13}\\text{ s}$ — free flight lasts **$\\sim 500\\times$ longer** than each collision!
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\ell \\approx 1.11 \\times 10^{-7}\\text{ m}} \\qquad \\mathbf{\\nu \\approx 4.6 \\times 10^9\\text{ s}^{-1}} \\qquad \\tau_{\\text{flight}} \\gg t_{\\text{collision}}$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. HIGH-YIELD COMPETENCY & JEE/NEET EDGE QUESTIONS (10 CBQs)
     ========================================================================== */
  {
    id: 'xi-12-cbq-1',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Equal Kinetic Energy Yet 4× Different Speeds for H₂ vs. O₂',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'CBQ • Temperature Dependence of Avg KE',
    content: `
**Assertion (A):** Inside a mixture of Hydrogen ($\\text{H}_2, M=2\\text{ g mol}^{-1}$) and Oxygen ($\\text{O}_2, M=32\\text{ g mol}^{-1}$) in thermal equilibrium at $300\\text{ K}$, every $\\text{H}_2$ molecule possesses the same average translational kinetic energy as every $\\text{O}_2$ molecule.  
**Reason (R):** Average translational kinetic energy per molecule equals $\\frac{3}{2}k_B T$ (independent of molecular mass), while $v_{\\text{rms}}(\\text{H}_2) = 4\\,v_{\\text{rms}}(\\text{O}_2)$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>Thermal equilibrium locks $\\overline{E} = \\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$ identically for both species. Because $M_{\\text{O}_2} / M_{\\text{H}_2} = 16$, lighter hydrogen zips $v_{\\text{rms}} = \\sqrt{16} = \\mathbf{4\\times}$ faster to maintain identical average kinetic energy!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-2',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason): Constant-Volume Mean Free Path & Moon Atmosphere Escape',
    sourceBadge: 'CBSE Assertion–Reason Dual Concept',
    pyqTag: 'CBQ • Isochoric Mean Free Path & Escape Speed',
    content: `
Evaluate both classical KTG statements:
1. **Statement I (Isochoric Heating):** When an ideal gas inside a **rigid sealed steel tank** ($V = \\text{const}$) is heated from $300\\text{ K}$ to $600\\text{ K}$, its **mean free path $\\ell$ remains completely unchanged**, even though collision frequency $\\nu$ rises.
2. **Statement II (Planetary Physics):** The **Moon has no atmosphere** largely because thermal $v_{\\text{rms}}$ of light gas molecules (and upper tail speeds) readily exceed or approach the Moon's low escape speed (**$2.38\\text{ km s}^{-1}$**).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Both Statement I and Statement II are TRUE!</strong></p>
    <ol>
      <li>Inside a rigid sealed tank ($V$ and $N$ fixed), number density $n = N/V$ does not change! Thus $\\ell = \\frac{1}{\\sqrt{2}n\\pi d^2}$ stays strictly invariant while $\\nu = \\bar{v}/\\ell \\propto \\sqrt{T}$ increases by $\\sqrt{2}$.</li>
      <li>On the Moon, daytime surface heating raises gas $v_{\\text{rms}}$ (especially for $\\text{H}_2, \\text{He}$, and water vapour) comparable to $2.38\\text{ km s}^{-1}$, allowing molecules in the high-speed Maxwell tail to bleed continuously into space!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-3',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 3 (Case-Study): Upper-Atmosphere Gas Loss, Real-Gas Limit & KE Density',
    sourceBadge: 'CBSE Case Study (KTG & Atmosphere)',
    pyqTag: 'CBQ • Atmospheric Composition & KE Density',
    content: `
Planetary scientists model Earth's upper atmosphere vs. laboratory compressed nitrogen using Kinetic Theory:
1. Why does Earth's atmosphere retain abundant **$\\text{N}_2$ ($28\\text{ u}$) and $\\text{O}_2$ ($32\\text{ u}$)** yet contain almost negligible free **$\\text{H}_2$ ($2\\text{ u}$) or $\\text{He}$ ($4\\text{ u}$)**?
2. A rigid container holds an ideal monoatomic gas at pressure **$P = 2.0 \\times 10^5\\text{ Pa}$**. Compute its **translational kinetic energy per unit volume ($E_{\\text{trans}}/V$)**.
3. Under what conditions do high-pressure compressed cylinder gases deviate **least** from the dashed ideal line $PV/(\\mu T) = R$?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Inverse Root-Mass Speed Scaling:</strong> At high exospheric temperatures ($\\sim 1000\\text{ K}$), light $\\text{H}_2/\\text{He}$ have $v_{\\text{rms}} \\propto 1/\\sqrt{M}$ roughly $3\\text{–}4\\times$ higher than $\\text{N}_2/\\text{O}_2$, populating the Maxwell speed tail above Earth's escape speed ($11.2\\text{ km s}^{-1}$) over geological timescales.</li>
      <li><strong>Translational KE Density ($P = \\frac{2}{3}(E_{\\text{trans}}/V)$):</strong>
        $$\\frac{E_{\\text{trans}}}{V} = \\frac{3}{2} P = \\frac{3}{2}(2.0 \\times 10^5\\text{ Pa}) = \\mathbf{3.0 \\times 10^5\\text{ J m}^{-3}}$$
      </li>
      <li><strong>Ideal Limit Conditions:</strong> At **high temperature ($T$)** and **low pressure ($P \\to 0$)**.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-4',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 4 (Graph-Based): Maxwell Speed Distribution Curve Under 4× Temperature Jump',
    sourceBadge: 'CBSE Competency Graph Analysis',
    pyqTag: 'CBQ • Speed Distribution Curve & Speed Ratio',
    content: `
An ideal gas sample is heated inside a closed container from **$T_1 = 300\\text{ K}$** to **$T_2 = 1200\\text{ K}$**, and the fraction of molecules per unit speed interval $N(v)$ vs. speed $v$ is plotted for both temperatures.
1. Describe **three visual changes** in the $N(v)$ vs. $v$ graph when temperature quadruples ($300\\text{ K} \\to 1200\\text{ K}$).
2. Calculate the exact **factor by which $v_{\\text{mp}}$, $v_{\\text{avg}}$, and $v_{\\text{rms}}$ shift**, and verify total area under both curves.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Visual Curve Transformations ($T_2 = 4T_1$):</strong>
        - Peak shifts cleanly to the **right** ($v_{\\text{mp}}$ doubles!).
        - Peak height drops to **half** ($\\propto 1/v_{\\text{mp}}$) — the curve broadens and flattens horizontally.
        - **Total enclosed area stays STRICTLY EQUAL** because total molecule count $N = \\int N(v)\\,dv$ is conserved!
      </li>
      <li><strong>Exact Speed Multiplier ($\\sqrt{T_2 / T_1} = \\sqrt{1200 / 300} = 2$):</strong> All three speeds ($v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}}$) scale strictly by **$\\mathbf{2\\times}$**, preserving $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-5',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 5 (Celsius vs. Kelvin Trap): Temperature Needed to Double Molecular RMS Speed',
    sourceBadge: 'NEET / CBSE Classic Trap',
    pyqTag: 'CBQ • Kelvin vs. Celsius v_rms Trap',
    content: `
Nitrogen gas inside a vessel is initially at **$27^\\circ\\text{C}$**. To what **Celsius temperature** must it be heated so that the **rms speed of its molecules doubles** ($v_{\\text{rms}}' = 2\\,v_{\\text{rms}}$)? *(Watch out for the $4 \\times 27^\\circ\\text{C} = 108^\\circ\\text{C}$ trap!)*

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>First convert strictly to <strong>Kelvin</strong>: $T_1 = 27 + 273 = 300\\text{ K}$.</p>
    $$\\frac{v_{\\text{rms}}'}{v_{\\text{rms}}} = \\sqrt{\\frac{T_2}{T_1}} = 2 \\implies T_2 = 4\\,T_1 = 4 \\times 300 = \\mathbf{1200\\text{ K}}$$
    <p>Convert back to Celsius: $t_2 = 1200 - 273 = \\mathbf{927^\\circ\\text{C}}$ (NOT $108^\\circ\\text{C}$!).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-6',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 6 (Equipartition Mixture): Finding C_v,mix, C_p,mix & γ_mix for He + O₂',
    sourceBadge: 'JEE Main / NEET Mixture Essential',
    pyqTag: 'CBQ • Adiabatic Index of Gas Mixture',
    content: `
One mole of a monoatomic gas (**Helium**, $f_1 = 3$) is mixed cleanly with one mole of a rigid diatomic gas (**Oxygen**, $f_2 = 5$) at room temperature. Using the Law of Equipartition, calculate the mixture's **$C_{v,\\text{mix}}$, $C_{p,\\text{mix}}$, and adiabatic ratio $\\gamma_{\\text{mix}}$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Individual Specific Heats:</strong> He: $C_{v1} = \\frac{3}{2}R$; $\\quad\\text{O}_2$: $C_{v2} = \\frac{5}{2}R$.</li>
      <li><strong>Mixture $C_{v,\\text{mix}}$ ($\\mu_1 = 1, \\; \\mu_2 = 1$):</strong>
        $$C_{v,\\text{mix}} = \\frac{(1)\\left(\\frac{3}{2}R\\right) + (1)\\left(\\frac{5}{2}R\\right)}{1 + 1} = \\mathbf{2R}$$
      </li>
      <li><strong>Mixture $C_{p,\\text{mix}}$ & $\\gamma_{\\text{mix}}$:</strong>
        $$C_{p,\\text{mix}} = C_{v,\\text{mix}} + R = \\mathbf{3R} \\implies \\gamma_{\\text{mix}} = \\frac{3R}{2R} = \\mathbf{1.5}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-7',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 7 (Mean Free Path Scaling): Doubling Molecular Diameter & Halving Pressure',
    sourceBadge: 'NEET / CBSE Scaling Rule',
    pyqTag: 'CBQ • Combined d and P Scaling of ℓ',
    content: `
An ideal gas at temperature $T$ and pressure $P$ has mean free path **$1.2 \\times 10^{-7}\\text{ m}$**. If its **pressure is halved** ($P \\to P/2$) at constant temperature $T$ while we switch to a molecule of **twice the diameter** ($d \\to 2d$), what is the **new mean free path $\\ell'$**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Write $\\ell$ directly in terms of $T, P, d$: $\\ell = \\dfrac{k_B T}{\\sqrt{2}\\,\\pi d^2 P} \\implies \\ell \\propto \\dfrac{T}{d^2 P}$:</p>
    $$\\frac{\\ell'}{\\ell} = \\left(\\frac{d}{d'}\\right)^2 \\left(\\frac{P}{P'}\\right) = \\left(\\frac{1}{2}\\right)^2 \\times 2 = \\frac{2}{4} = \\mathbf{\\frac{1}{2}}$$
    <p>Hence new mean free path $\\ell' = \\frac{1}{2}(1.2 \\times 10^{-7}) = \\mathbf{6.0 \\times 10^{-8}\\text{ m}}$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-8',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 8: Total Internal Energy of a 2 mol Argon + 4 mol Oxygen Mixture at Temperature T',
    sourceBadge: 'JEE Main Classic Multi-Species Energy',
    pyqTag: 'CBQ • Total Equipartition Internal Energy',
    content: `
Calculate the **total internal energy ($U_{\\text{total}}$)** of a non-reacting mixture of **$2\\text{ moles}$ of Argon** (monoatomic) and **$4\\text{ moles}$ of Oxygen** (rigid diatomic) at absolute temperature **$T$** (neglecting vibrational modes).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Sum equipartition energies $U_i = \\frac{f_i}{2}\\mu_i R T$ directly:</p>
    $$U_{\\text{Ar}} = \\frac{3}{2}(2) R T = 3 R T, \\qquad U_{\\text{O}_2} = \\frac{5}{2}(4) R T = 10 R T$$
    $$U_{\\text{total}} = U_{\\text{Ar}} + U_{\\text{O}_2} = 3 R T + 10 R T = \\mathbf{13 R T}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-9',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 9 (Connected Bulbs): Equilibrium Pressure When One Twin Bulb Is Heated to 2T₀',
    sourceBadge: 'JEE Main / Advanced Mole Conservation',
    pyqTag: 'CBQ • Connected Vessels Final Pressure',
    content: `
Two identical rigid bulbs of equal volume $V$ connected by a thin tube contain an ideal gas at pressure **$P_0$** and temperature **$T_0$**. One bulb is maintained in an ice bath at **$T_0$** while the other is placed in a hot bath at **$2T_0$**. Calculate the **final uniform equilibrium pressure ($P_f$)** throughout the system.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Total moles stay strictly conserved ($\\mu_1' + \\mu_2' = \\mu_{\\text{initial}}$), and final pressures equalize to $P_f$:</p>
    $$\\frac{P_f V}{R T_0} + \\frac{P_f V}{R (2 T_0)} = \\frac{P_0 (2 V)}{R T_0}$$
    <p>Cancel $V / (RT_0)$ cleanly across all terms:</p>
    $$P_f\\left(1 + \\frac{1}{2}\\right) = 2 P_0 \\implies \\frac{3}{2} P_f = 2 P_0 \\implies \\mathbf{P_f = \\frac{4}{3} P_0}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-12-cbq-10',
    classLevel: 'XI',
    chapterNum: 12,
    category: 'competitive',
    title: 'CBQ 10: Speed of Sound vs. RMS Molecular Speed + Isothermal Compression Trap',
    sourceBadge: 'JEE / NEET Concept Bridge',
    pyqTag: 'CBQ • v_sound / v_rms & P–ρ Compensation',
    content: `
1. Prove that the Laplace speed of sound $v_{\\text{sound}} = \\sqrt{\\gamma P / \\rho}$ in an ideal gas is **strictly slower** than the molecular rms speed $v_{\\text{rms}}$ by finding the exact dimensionless ratio **$v_{\\text{sound}} / v_{\\text{rms}}$**.
2. If an ideal gas is **compressed isothermally to half its volume** ($V \\to V/2$, doubling pressure $P$), by what factor does **$v_{\\text{rms}}$ change**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Universal Ratio ($\\gamma < 3$ Always!):</strong>
        $$\\frac{v_{\\text{sound}}}{v_{\\text{rms}}} = \\frac{\\sqrt{\\gamma P / \\rho}}{\\sqrt{3 P / \\rho}} = \\mathbf{\\sqrt{\\frac{\\gamma}{3}}}$$
        *(Even for monoatomic gases with highest $\\gamma = 5/3$, ratio $= \\sqrt{5/9} \\approx 0.745 < 1$ — pressure waves can never outrun the thermal carriers transporting them!)*
      </li>
      <li><strong>Isothermal Compression Trap ($T = \\text{const}$):</strong>
        Halving volume doubles pressure $P \\to 2P$ AND simultaneously doubles mass density $\\rho = M/V \\to 2\\rho$. Thus **$v_{\\text{rms}} = \\sqrt{3P/\\rho} = \\sqrt{3RT/M}$ remains COMPLETELY UNCHANGED ($1\\times$)**!
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
