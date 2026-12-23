import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH10_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch10-thermal-matter';

export const CLASS11_CH10_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH10_ANOMALOUS_WATER: {
    caption:
      'Figure 10.1: Anomalous expansion of water between 0°C and 10°C — (a) Volume of 1 kg water hits a minimum at 4°C, (b) Density peaks at 1000 kg m⁻³ at 4°C, insulating 4°C aquatic life beneath surface ice.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Anomalous expansion of water graphs showing minimum volume and maximum density at 4 degrees Celsius">
        <defs>
          <marker id="xi11-c10-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Anomalous Expansion of Water (0°C – 10°C) &amp; Lake Survival</text>

        <!-- LEFT: Volume vs T (Minimum at 4°C) -->
        <rect x="18" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="50" width="224" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="144" y="65" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">MINIMUM VOLUME AT 4°C</text>

        <line x1="68" y1="218" x2="310" y2="218" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <line x1="68" y1="226" x2="68" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <text x="304" y="234" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">Temp (°C)</text>
        <text x="58" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">V</text>

        <!-- Vertical dashed line at 4°C (x=154) -->
        <line x1="154" y1="98" x2="154" y2="218" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="154" y="232" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">4°C</text>
        <text x="72" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">0</text>
        <text x="278" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">10</text>

        <!-- Curve V(T): falls from 0°C(68,162) to 4°C(154,186) then rises to 10°C(280,122) -->
        <path d="M 68 162 Q 112 186 154 186 Q 214 186 280 116" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
        <circle cx="154" cy="186" r="4.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4" />
        <text x="162" y="168" fill="#be123c" font-size="9" font-weight="800">Contracts (0→4°C)</text>
        <text x="174" y="250" text-anchor="middle" fill="#0369a1" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">V_min at 4°C (1.0000×10⁻³ m³/kg)</text>

        <!-- RIGHT: Density vs T (Maximum at 4°C) -->
        <rect x="348" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="50" width="234" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="479" y="65" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">PEAK DENSITY (1000 kg/m³) AT 4°C</text>

        <line x1="398" y1="218" x2="640" y2="218" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <line x1="398" y1="226" x2="398" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <text x="634" y="234" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">Temp (°C)</text>
        <text x="388" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">ρ</text>

        <line x1="484" y1="98" x2="484" y2="218" stroke="#4f46e5" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="484" y="232" text-anchor="middle" fill="#3730a3" font-size="9.8" font-weight="800">4°C</text>
        <text x="402" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">0</text>
        <text x="608" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">10</text>

        <!-- Curve rho(T): peaks at 4°C(484,116) -->
        <path d="M 398 136 Q 442 116 484 116 Q 544 116 610 178" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />
        <circle cx="484" cy="116" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
        <text x="530" y="106" fill="#065f46" font-size="9" font-weight="800">ρ_max = 1000</text>
        <text x="505" y="250" text-anchor="middle" fill="#3730a3" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">Top freezes (0°C) while bottom stays at 4°C</text>
      </svg>
    `,
  },

  XI11_CH10_COMPOSITE_CONDUCTION: {
    caption:
      'Figure 10.2: Steady-state series thermal conduction across two slabs — identical heat current H passes through both layers, with gentle temperature gradient in high-K Copper and steep gradient in low-K Glass.',
    svg: `
      <svg viewBox="0 0 680 272" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Composite thermal conduction slab in series with copper and steel layers showing steady heat current and piecewise temperature gradient">
        <defs>
          <marker id="xi11-c10-hc" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <linearGradient id="xi11-c10-grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fda4af" />
            <stop offset="100%" stop-color="#fed7aa" />
          </linearGradient>
          <linearGradient id="xi11-c10-grad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fed7aa" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
        </defs>

        <rect width="680" height="272" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Steady-State Series Composite Slab Conduction (H = ΔT / R_eq)</text>

        <!-- Slab Visual (Left-top) -->
        <rect x="26" y="46" width="628" height="210" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Hot Wall T1 -->
        <rect x="74" y="68" width="24" height="84" rx="4" fill="#ef4444" />
        <text x="86" y="168" text-anchor="middle" fill="#be123c" font-size="10.2" font-weight="800">T₁ (Hot)</text>

        <!-- Slab 1 (Copper / High K) -->
        <rect x="98" y="68" width="220" height="84" fill="url(#xi11-c10-grad1)" stroke="#334155" stroke-width="1.6" />
        <text x="208" y="92" text-anchor="middle" fill="#7c2d12" font-size="10.5" font-weight="800">Slab 1 (K₁, L₁)</text>
        <text x="208" y="138" text-anchor="middle" fill="#9a3412" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace">R_th1 = L₁/(K₁A)</text>

        <!-- Slab 2 (Lower K) -->
        <rect x="318" y="68" width="240" height="84" fill="url(#xi11-c10-grad2)" stroke="#334155" stroke-width="1.6" />
        <text x="438" y="92" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="800">Slab 2 (K₂, L₂)</text>
        <text x="438" y="138" text-anchor="middle" fill="#0369a1" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace">R_th2 = L₂/(K₂A)</text>

        <!-- Interface Junction T_J line -->
        <line x1="318" y1="62" x2="318" y2="174" stroke="#4f46e5" stroke-width="2" stroke-dasharray="4 3" />
        <text x="318" y="188" text-anchor="middle" fill="#3730a3" font-size="10.2" font-weight="800">Junction T_J</text>

        <!-- Cold Wall T2 -->
        <rect x="558" y="68" width="24" height="84" rx="4" fill="#0284c7" />
        <text x="570" y="168" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="800">T₂ (Cold)</text>

        <!-- Heat Current H Arrow -->
        <line x1="138" y1="110" x2="278" y2="110" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-c10-hc)" />
        <text x="208" y="105" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="800">Heat Current H</text>
        <line x1="358" y1="110" x2="498" y2="110" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-c10-hc)" />
        <text x="428" y="105" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="800">Same H</text>

        <!-- Bottom Formula Strip -->
        <rect x="74" y="206" width="508" height="34" rx="8" fill="#eef2ff" stroke="#818cf8" />
        <text x="328" y="227" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">H = K₁A(T₁ − T_J)/L₁ = K₂A(T_J − T₂)/L₂   |   K_series = 2K₁K₂/(K₁ + K₂)</text>
      </svg>
    `,
  },

  XI11_CH10_BLACKBODY_WIEN: {
    caption:
      'Figure 10.3: Blackbody spectral emission curves — increasing absolute temperature T shifts peak emission wavelength λ_m sharply left (Wien’s Law λ_m T = b) while total emitted power rises steeply as T⁴ (Stefan’s Law).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Blackbody radiation spectral intensity versus wavelength curves for three temperatures showing Wien leftward peak shift">
        <defs>
          <marker id="xi11-c10-bax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
          <linearGradient id="xi11-c10-vis" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.28" />
            <stop offset="28%" stop-color="#2563eb" stop-opacity="0.28" />
            <stop offset="55%" stop-color="#10b981" stop-opacity="0.28" />
            <stop offset="80%" stop-color="#eab308" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0.28" />
          </linearGradient>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Blackbody Spectrum: Wien’s Displacement (λ_m T = b) &amp; Stefan’s T⁴ Law</text>

        <!-- Plot area x: 90..610, y: 48..224 -->
        <rect x="24" y="38" width="632" height="226" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <!-- Visible light band (~380-750nm) around x=188..288 -->
        <rect x="188" y="54" width="96" height="168" fill="url(#xi11-c10-vis)" />
        <text x="236" y="68" text-anchor="middle" fill="#312e81" font-size="8.8" font-weight="800">VISIBLE</text>

        <line x1="90" y1="222" x2="612" y2="222" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c10-bax)" />
        <line x1="90" y1="222" x2="90" y2="50" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c10-bax)" />
        <text x="618" y="226" fill="#0f172a" font-size="10.2" font-weight="700">λ (nm)</text>
        <text x="80" y="60" text-anchor="end" fill="#0f172a" font-size="10" font-weight="700">E_λ</text>

        <!-- Hot T3 = 6000K curve (peaking ~480nm blue-green) -->
        <path d="M 104 220 C 145 212, 182 78, 224 78 C 276 78, 344 198, 594 218" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
        <circle cx="224" cy="78" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.3" />
        <line x1="224" y1="78" x2="224" y2="222" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="224" y="236" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="800">λ_m3</text>
        <rect x="292" y="72" width="144" height="20" rx="6" fill="#eff6ff" stroke="#60a5fa" />
        <text x="364" y="86" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="800">T₃ = 6000 K (Solar White)</text>

        <!-- Medium T2 = 4500K curve (peaking ~645nm red-orange) -->
        <path d="M 118 220 C 168 214, 214 134, 272 134 C 334 134, 412 204, 594 219" fill="none" stroke="#d97706" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="272" cy="134" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.3" />
        <line x1="272" y1="134" x2="272" y2="222" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="272" y="236" text-anchor="middle" fill="#b45309" font-size="9" font-weight="800">λ_m2</text>
        <text x="382" y="138" fill="#b45309" font-size="9.4" font-weight="800">T₂ = 4500 K (Orange)</text>

        <!-- Cooler T1 = 3000K curve (peaking ~966nm IR) -->
        <path d="M 140 220 C 218 218, 286 174, 348 174 C 414 174, 488 210, 594 220" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="348" cy="174" r="4" fill="#e11d48" stroke="#ffffff" stroke-width="1.3" />
        <line x1="348" y1="174" x2="348" y2="222" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="348" y="236" text-anchor="middle" fill="#be123c" font-size="9" font-weight="800">λ_m1</text>
        <text x="444" y="176" fill="#be123c" font-size="9.4" font-weight="800">T₁ = 3000 K (Deep Red / IR)</text>

        <text x="340" y="255" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">Total Area Under Curve = E = σT⁴   |   Wien Peak Shift: λ_m3 &lt; λ_m2 &lt; λ_m1</text>
      </svg>
    `,
  },
};

export const CLASS11_CH10_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (5 High-Yield Short-Notes Cards)
     ========================================================================== */
  {
    id: 'xi-10-not-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    title: '10.1 Temperature Scales & Ideal Gas Thermometry',
    sourceBadge: 'NCERT Ch 10 §10.1–10.4',
    pyqTag: 'NCERT Ch 10 • Temperature Scales & Absolute Zero',
    content: `[STATEMENT]
- **Heat vs. Temperature:** **Heat ($Q$, unit $\\text{J}$; $1\\text{ cal} = 4.186\\text{ J}$)** is thermal energy in transit due to $\\Delta T$; **Temperature ($T$, unit $\\text{K}$)** measures average molecular kinetic energy and determines the direction of heat flow.
- **Scale Conversion Spotlight:**
$$\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273.15}{5} \\qquad \\left(\\Delta T_C = \\Delta T_K = \\frac{5}{9}\\Delta T_F\\right)$$
[/STATEMENT]

[DERIVATION]
* **Absolute Zero:** Universal minimum temperature **$0\\text{ K} = -273.15^\\circ\\text{C}$**, where extrapolated $P\\text{–}T$ curves of all low-density ideal gases converge to zero pressure ($PV = \\mu RT$).
* **Triple Point of Water:** Standard calibration fixed point at **$273.16\\text{ K}$ ($0.01^\\circ\\text{C}$)** where solid ice, liquid water, and water vapour coexist stably.
* **Celsius–Fahrenheit Coincidence:** Solving $T_C = \\frac{5}{9}(T_F - 32)$ with $T_C = T_F$ gives exact equality at **$-40^\\circ\\text{C} = -40^\\circ\\text{F}$**.
[/DERIVATION]

[RESULT]
$$\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273.15}{5} \\qquad \\text{Absolute Zero } = -273.15^\\circ\\text{C} = 0\\text{ K}$$
[/RESULT]

[TIP]
**Exam Trap:** Temperature *intervals* do **not** add $32$ or $273.15$ — a $10\\text{ K}$ rise equals exact $10^\\circ\\text{C}$ and $18^\\circ\\text{F}$ ($\\Delta T_F = \\frac{9}{5}\\Delta T_C$).
[/TIP]`,
  },
  {
    id: 'xi-10-not-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    title: '10.2 Thermal Expansion, Thermal Stress & Anomalous Water',
    sourceBadge: 'NCERT Ch 10 §10.5',
    pyqTag: 'NCERT Ch 10 • Thermal Expansion, Stress & Water Anomaly',
    content: `[STATEMENT]
- **Expansion Formula Spotlights ($\\text{K}^{-1}$):**
$$\\text{Linear: } \\Delta L = \\alpha L\\Delta T \\qquad \\text{Area: } \\Delta A = \\beta A\\Delta T \\qquad \\text{Volume: } \\Delta V = \\gamma V\\Delta T$$
- **Isotropic Solid Ratio:** **$\\alpha : \\beta : \\gamma = 1 : 2 : 3$** ($\\beta = 2\\alpha_l,\\; \\gamma = 3\\alpha_l$).
- **Ideal Gas at Constant $P$:** Differentiating $PV = \\mu RT$ at fixed $P$ gives **$\\gamma = \\dfrac{1}{T}$**.
[/STATEMENT]

[DIAGRAM:XI11_CH10_ANOMALOUS_WATER]

[DERIVATION]
<details class="flux-derivation-box" id="deriv-ch10-expansion-ratio">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Expansion Coefficient Ratio $\\alpha_l : \\beta : \\gamma = 1 : 2 : 3$ (Binomial &amp; Geometric Proof)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 235" width="100%" role="img" aria-label="Isotropic square area expansion delta A equals 2 l0 delta l and 3D cube volume expansion delta V equals 3 l0 squared delta l">
<rect x="6" y="6" width="240" height="223" rx="10" class="ds-panel"/>
<rect x="256" y="6" width="278" height="223" rx="10" class="ds-panel"/>
<text x="126" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">2D Square: ΔA ≈ 2 l₀ Δl</text>
<rect x="52" y="68" width="104" height="104" class="ds-sky-f" fill-opacity="0.45"/>
<rect x="52" y="68" width="104" height="104" fill="none" class="ds-sky-s" stroke-width="1.8"/>
<rect x="156" y="68" width="24" height="104" class="ds-amber-f" fill-opacity="0.5"/>
<rect x="156" y="68" width="24" height="104" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<rect x="52" y="44" width="104" height="24" class="ds-amber-f" fill-opacity="0.5"/>
<rect x="52" y="44" width="104" height="24" fill="none" class="ds-amber-s" stroke-width="1.4"/>
<rect x="156" y="44" width="24" height="24" class="ds-rose-f" fill-opacity="0.4"/>
<rect x="156" y="44" width="24" height="24" fill="none" class="ds-rose-s" stroke-width="1.3" stroke-dasharray="3 2"/>
<text x="104" y="124" text-anchor="middle" font-size="12" font-weight="700" class="ds-ink">A₀ = l₀²</text>
<text x="104" y="60" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">l₀ Δl</text>
<text x="187" y="124" text-anchor="start" font-size="11" font-weight="700" class="ds-ink">l₀ Δl</text>
<text x="187" y="59" text-anchor="start" font-size="10.5" font-weight="600" class="ds-ink">(Δl)² ≈ 0</text>
<text x="104" y="191" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">l₀</text>
<text x="168" y="191" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Δl</text>
<text x="36" y="124" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">l₀</text>
<text x="36" y="59" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Δl</text>
<text x="395" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">3D Cube: ΔV ≈ 3 l₀² Δl</text>
<polygon points="395,60 449,91 395,122 341,91" class="ds-sky-f" fill-opacity="0.45"/>
<polygon points="341,91 395,122 395,184 341,153" class="ds-sky-f" fill-opacity="0.35"/>
<polygon points="395,122 449,91 449,153 395,184" class="ds-sky-f" fill-opacity="0.55"/>
<polygon points="395,60 449,91 395,122 341,91" fill="none" class="ds-sky-s" stroke-width="1.5"/>
<polygon points="341,91 395,122 395,184 341,153" fill="none" class="ds-sky-s" stroke-width="1.5"/>
<polygon points="395,122 449,91 449,153 395,184" fill="none" class="ds-sky-s" stroke-width="1.5"/>
<polygon points="395,46 449,77 395,108 341,77" class="ds-amber-f" fill-opacity="0.45"/>
<polygon points="341,77 395,108 395,122 341,91" class="ds-amber-f" fill-opacity="0.35"/>
<polygon points="395,108 449,77 449,91 395,122" class="ds-amber-f" fill-opacity="0.5"/>
<polygon points="395,46 449,77 395,108 341,77" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="341,77 395,108 395,122 341,91" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="395,108 449,77 449,91 395,122" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="329,98 383,129 383,191 329,160" class="ds-amber-f" fill-opacity="0.45"/>
<polygon points="341,91 395,122 383,129 329,98" class="ds-amber-f" fill-opacity="0.3"/>
<polygon points="395,122 383,129 383,191 395,184" class="ds-amber-f" fill-opacity="0.5"/>
<polygon points="329,98 383,129 383,191 329,160" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="341,91 395,122 383,129 329,98" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="395,122 383,129 383,191 395,184" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="407,129 461,98 461,160 407,191" class="ds-amber-f" fill-opacity="0.45"/>
<polygon points="395,122 449,91 461,98 407,129" class="ds-amber-f" fill-opacity="0.3"/>
<polygon points="395,122 407,129 407,191 395,184" class="ds-amber-f" fill-opacity="0.5"/>
<polygon points="407,129 461,98 461,160 407,191" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="395,122 449,91 461,98 407,129" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<polygon points="395,122 407,129 407,191 395,184" fill="none" class="ds-amber-s" stroke-width="1.3"/>
<text x="395" y="81" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink ds-label">l₀² Δl</text>
<text x="356" y="148" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink ds-label">l₀² Δl</text>
<text x="434" y="148" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink ds-label">l₀² Δl</text>
<text x="395" y="213" text-anchor="middle" font-size="10.5" font-weight="600" class="ds-ink">3 outer slabs = 3(l₀² Δl); edge/corner terms ≈ 0</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Binomial &amp; Geometric Proof</h4>
<ol class="flux-deriv-steps">
<li>Consider an isotropic solid cube of initial edge $l_0$, face area $A_0 = l_0^2$, and volume $V_0 = l_0^3$. Upon heating by $\\Delta T$, each edge expands identically:
$$l = l_0(1 + \\alpha_l\\,\\Delta T) \\qquad \\text{with } \\Delta l = l_0\\,\\alpha_l\\,\\Delta T$$</li>
<li><strong>Area Expansion ($\\beta = 2\\alpha_l$):</strong> Square $l = l_0(1 + \\alpha_l\\,\\Delta T)$ using $(1 + x)^2 = 1 + 2x + x^2$:
$$A = l^2 = l_0^2(1 + \\alpha_l\\,\\Delta T)^2 = A_0\\left[1 + 2\\alpha_l\\,\\Delta T + (\\alpha_l\\,\\Delta T)^2\\right]$$</li>
<li>Drop the second-order small term <em>(since $\\alpha_l \\sim 10^{-5}\\text{ K}^{-1} \\implies (\\alpha_l\\Delta T)^2 \\ll \\alpha_l\\Delta T$, matching the neglected corner $(\\Delta l)^2$)</em>:
$$A \\approx A_0(1 + 2\\alpha_l\\,\\Delta T) \\implies \\Delta A = A - A_0 = 2\\,A_0\\,\\alpha_l\\,\\Delta T$$
Compare with defining equation $\\Delta A = \\beta\\,A_0\\,\\Delta T$ <em>(dividing both sides by $A_0\\Delta T$)</em>:
$$\\beta = 2\\alpha_l$$</li>
<li><strong>Volume Expansion ($\\gamma = 3\\alpha_l$):</strong> Cube $l = l_0(1 + \\alpha_l\\,\\Delta T)$ using $(1 + x)^3 = 1 + 3x + 3x^2 + x^3$:
$$V = l^3 = l_0^3(1 + \\alpha_l\\,\\Delta T)^3 = V_0\\left[1 + 3\\alpha_l\\,\\Delta T + 3(\\alpha_l\\,\\Delta T)^2 + (\\alpha_l\\,\\Delta T)^3\\right]$$</li>
<li>Drop higher-order terms in $(\\alpha_l\\Delta T)^2$ and $(\\alpha_l\\Delta T)^3$ <em>(omitting the tiny edge prisms $3l_0(\\Delta l)^2$ and corner cube $(\\Delta l)^3$)</em>:
$$V \\approx V_0(1 + 3\\alpha_l\\,\\Delta T) \\implies \\Delta V = V - V_0 = 3\\,V_0\\,\\alpha_l\\,\\Delta T$$
Compare with defining equation $\\Delta V = \\gamma\\,V_0\\,\\Delta T$ <em>(dividing both sides by $V_0\\Delta T$)</em>:
$$\\gamma = 3\\alpha_l$$</li>
<li>Divide the three coefficients by $\\alpha_l$ to obtain the universal isotropic ratio:
$$\\alpha_l : \\beta : \\gamma = \\alpha_l : 2\\alpha_l : 3\\alpha_l = 1 : 2 : 3$$</li>
</ol>
</div>
</details>

<details class="flux-derivation-box" id="deriv-ch10-ideal-gas-gamma">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Isobaric Volume Expansion Coefficient of an Ideal Gas ($\\gamma = 1/T$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 235" width="100%" role="img" aria-label="Isobaric piston-cylinder gas expansion and hyperbolic curve gamma equals 1/T vs absolute temperature T">
<defs>
<marker id="deriv-ch10-gas-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
</defs>
<rect x="6" y="6" width="236" height="223" rx="10" class="ds-panel"/>
<rect x="250" y="6" width="284" height="223" rx="10" class="ds-panel"/>
<text x="124" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Isobaric Gas Cylinder (P const.)</text>
<rect x="76" y="132" width="88" height="66" class="ds-sky-f" fill-opacity="0.32"/>
<rect x="76" y="94" width="88" height="38" class="ds-amber-f" fill-opacity="0.44"/>
<polyline points="76,54 76,198 164,198 164,54" fill="none" class="ds-ink-s" stroke-width="2.2"/>
<rect x="76" y="124" width="88" height="8" class="ds-muted" fill-opacity="0.25" stroke-width="1.3"/>
<rect x="76" y="86" width="88" height="8" fill="none" class="ds-indigo-s" stroke-width="1.4" stroke-dasharray="3 2"/>
<line x1="120" y1="50" x2="120" y2="83" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-ch10-gas-arr)"/>
<text x="120" y="44" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">P = const.</text>
<text x="120" y="170" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">V, T</text>
<text x="120" y="117" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">ΔV</text>
<line x1="176" y1="130" x2="176" y2="96" class="ds-axis" stroke-width="1.3" marker-end="url(#deriv-ch10-gas-arr)"/>
<text x="184" y="116" text-anchor="start" font-size="11" font-weight="700" class="ds-ink">+ΔT</text>
<text x="124" y="216" text-anchor="middle" font-size="10.5" font-weight="600" class="ds-ink">Heating expands V → V + ΔV</text>
<text x="392" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Hyperbolic Law γ(T) = 1/T</text>
<line x1="295" y1="198" x2="508" y2="198" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-ch10-gas-arr)"/>
<line x1="295" y1="198" x2="295" y2="42" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-ch10-gas-arr)"/>
<polyline points="327,54.3 335,83 345,106 355,121.3 370,136.7 390,149.6 415,159.7 445,167.3 475,172.4 500,175.6" fill="none" class="ds-indigo-s" stroke-width="2.4" stroke-linecap="round"/>
<line x1="360" y1="127" x2="360" y2="198" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="295" y1="127" x2="360" y2="127" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="360" cy="127" r="3.6" class="ds-amber-f" stroke="currentColor" stroke-width="1"/>
<text x="302" y="40" text-anchor="start" font-size="11" font-weight="700" class="ds-ink">γ (K⁻¹)</text>
<text x="278" y="131" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">γ₀</text>
<text x="360" y="214" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">273 K</text>
<text x="492" y="214" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">T (K)</text>
<line x1="402" y1="98" x2="366" y2="123" class="ds-axis" stroke-width="1.2" marker-end="url(#deriv-ch10-gas-arr)"/>
<text x="448" y="84" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">STP (273.15 K):</text>
<text x="448" y="99" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">γ = 3.66×10⁻³ K⁻¹</text>
<text x="456" y="152" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink ds-label">γ = 1 / T</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Isobaric Ideal Gas Proof</h4>
<ol class="flux-deriv-steps">
<li>Start from the <strong>Ideal Gas Equation of State</strong> for $\\mu$ moles at absolute temperature $T$ (in kelvin):
$$P V = \\mu R T$$</li>
<li>Increase temperature by $\\Delta T$ at constant pressure ($P = \\text{constant}$), causing volume to expand from $V$ to $V + \\Delta V$:
$$P(V + \\Delta V) = \\mu R(T + \\Delta T) \\implies P V + P\\,\\Delta V = \\mu R T + \\mu R\\,\\Delta T$$</li>
<li>Subtract initial state $P V = \\mu R T$ from both sides <em>(equivalently, take isobaric differentials with $dP = 0$)</em>:
$$P\\,\\Delta V = \\mu R\\,\\Delta T$$</li>
<li>Divide the left-hand side by $P V$ and the right-hand side by $\\mu R T$ <em>(permissible since $P V = \\mu R T$)</em>:
$$\\frac{P\\,\\Delta V}{P V} = \\frac{\\mu R\\,\\Delta T}{\\mu R T} \\implies \\frac{\\Delta V}{V} = \\frac{\\Delta T}{T}$$</li>
<li>Divide both sides by $\\Delta T$ to match the defining equation $\\gamma = \\frac{1}{V}\\frac{\\Delta V}{\\Delta T}$ at constant pressure:
$$\\gamma_{\\text{ideal gas}} = \\frac{1}{V}\\frac{\\Delta V}{\\Delta T} = \\frac{1}{T}$$</li>
<li>Evaluate at standard temperature $T = 273.15\\text{ K}$ <em>(verifying Charles's / Gay-Lussac's gas expansion coefficient)</em>:
$$\\gamma_{\\text{STP}} = \\frac{1}{273.15\\text{ K}} \\approx 3.66 \\times 10^{-3}\\text{ K}^{-1}$$</li>
</ol>
</div>
</details>

* **Density Drop on Heating:** Expanding volume lowers density linearly: $\\rho' \\approx \\rho(1 - \\gamma\\Delta T)$.
* **Thermal Stress (Clamped Rod):** Preventing expansion produces compressive stress $\\sigma_{\\text{th}} = Y\\alpha\\Delta T$ and thrust $F = YA\\alpha\\Delta T$ (**independent of rod length $L$**!).
* **Anomalous Expansion of Water:** Water **contracts** from $0^\\circ\\text{C} \\to 4^\\circ\\text{C}$ and reaches **maximum density ($1000\\text{ kg m}^{-3}$) at $4^\\circ\\text{C}$** — so surface ice floats on winter lakes and insulates $4^\\circ\\text{C}$ liquid water below for aquatic life.
[/DERIVATION]

[RESULT]
$$\\alpha : \\beta : \\gamma = 1 : 2 : 3 \\qquad \\gamma_{\\text{gas}} = \\frac{1}{T} \\qquad \\sigma_{\\text{th}} = Y\\alpha\\Delta T \\qquad \\rho_{\\text{max}}(4^\\circ\\text{C}) = 1000\\text{ kg m}^{-3}$$
[/RESULT]

[TIP]
**Exam Trap:** Heating a uniform metal plate containing a drilled hole **always EXPANDS the hole** ($\\Delta r = r\\alpha\\Delta T$) just like a solid metal disc of the same radius.
[/TIP]`,
  },
  {
    id: 'xi-10-not-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    title: '10.3 Specific Heat Capacity, Calorimetry & Change of State (Interactive Studio)',
    sourceBadge: 'NCERT Ch 10 §10.6–10.8 (Interactive Studio)',
    pyqTag: 'NCERT Ch 10 • Specific Heat, Calorimetry & Latent Heat',
    content: `[STATEMENT]
- **Specific &amp; Molar Heat Capacity:** Heat needed to raise temperature without phase change ($S = ms$ is heat capacity):
$$s = \\frac{\\Delta Q}{m\\,\\Delta T} \\;\\;(\\text{water: } 4186\\text{ J kg}^{-1}\\text{ K}^{-1}) \\qquad C = \\frac{\\Delta Q}{\\mu\\,\\Delta T} \\;\\;(C_p > C_v\\text{ for gases})$$
- **Principle of Calorimetry:** In an isolated calorimeter mixture, **Heat Lost by Hot Body = Heat Gained by Cold Body** ($\\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}}$).
- **Latent Heat (Phase Change at Constant $T$):** Breaks/forms intermolecular bonds cleanly with zero temperature rise:
$$Q = m L \\qquad (L_f\\text{ ice} = 3.35 \\times 10^5\\text{ J kg}^{-1} = 80\\text{ cal g}^{-1},\\;\\; L_v\\text{ steam} = 2.26 \\times 10^6\\text{ J kg}^{-1} = 540\\text{ cal g}^{-1})$$
[/STATEMENT]

[DERIVATION]
* **Water's High Specific Heat ($4186\\text{ J kg}^{-1}\\text{ K}^{-1}$):** Highest among common liquids — absorbs huge heat with small $\\Delta T$, moderating coastal climates and powering engine radiators.
* **Why $100^\\circ\\text{C}$ Steam Burns Worse Than $100^\\circ\\text{C}$ Water:** Condensing steam releases an extra **$2.26 \\times 10^6\\text{ J kg}^{-1}$ ($540\\text{ cal g}^{-1}$)** of latent heat before cooling below $100^\\circ\\text{C}$.
* **Pressure Effects on Phase Change:** Raising pressure **lowers** the melting point of ice (**Regelation** — skaters &amp; weighted wire) and **raises** the boiling point of water (**pressure cooker** $\\sim 120^\\circ\\text{C}$).
[/DERIVATION]

[RESULT]
$$Q_{\\text{sensible}} = m s\\,\\Delta T \\qquad Q_{\\text{phase}} = m L \\; (\\Delta T = 0) \\qquad \\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}}$$
[/RESULT]

[TIP]
**Board Tip:** In **ice + water mixing problems**, always check total heat available to cool water to $0^\\circ\\text{C}$ against $m_{\\text{ice}} L_f$ — if insufficient, equilibrium locks strictly at **$0^\\circ\\text{C}$** with partial ice unmelted.
[/TIP]`,
  },
  {
    id: 'xi-10-not-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    title: '10.4 Heat Transfer: Conduction, Composite Slabs & Convection',
    sourceBadge: 'NCERT Ch 10 §10.9.1–10.9.2',
    pyqTag: 'NCERT Ch 10 • Conduction, Thermal Resistance & Convection',
    content: `[STATEMENT]
- **Steady-State Conduction (Fourier's Law) &amp; Thermal Resistance ($R_{\\text{th}}$):**
$$H = \\frac{dQ}{dt} = \\frac{K A(T_1 - T_2)}{L} = \\frac{T_1 - T_2}{R_{\\text{th}}}, \\qquad R_{\\text{th}} = \\frac{L}{K A}$$
[/STATEMENT]

[DIAGRAM:XI11_CH10_COMPOSITE_CONDUCTION]

[DERIVATION]
| Mode | Mechanism | Medium &amp; Speed | Key Example |
| :--- | :--- | :--- | :--- |
| **Conduction** | Lattice / electron collisions without matter flow | Solids (slowest) | Metal spoon handle warming |
| **Convection** | Buoyancy-driven bulk fluid circulation | Fluids (liquids &amp; gases) | Sea/land breezes &amp; trade winds |
| **Radiation** | Transverse electromagnetic waves | **No medium needed** ($c = 3\\times 10^8\\text{ m s}^{-1}$) | Solar heat reaching Earth |

* **Composite Slabs (Electricity Analogy):**
  * **Series ($H$ same):** $R_{\\text{eq}} = R_1 + R_2 \\implies K_{\\text{eq}} = \\dfrac{L_1 + L_2}{\\frac{L_1}{K_1} + \\frac{L_2}{K_2}}$ (equal $L$: **$K_s = \\dfrac{2K_1K_2}{K_1+K_2}$**).
  * **Parallel ($\\Delta T$ same):** $\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\implies K_{\\text{eq}} = \\dfrac{K_1 A_1 + K_2 A_2}{A_1 + A_2}$ (equal $A$: **$K_p = \\dfrac{K_1+K_2}{2}$**).

<details class="flux-derivation-box" id="deriv-ch10-composite-slabs">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Composite Slabs in Series &amp; Parallel ($K_s, K_p$, Resistance $R_H$ &amp; $T_j$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 245" width="100%" role="img" aria-label="Steady heat conduction through composite slabs in series with junction temperature Tj and in parallel sharing temperature drop">
<defs>
<marker id="deriv-ch10-slab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
<marker id="deriv-ch10-slab-darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
</defs>
<rect x="6" y="6" width="260" height="233" rx="10" class="ds-panel"/>
<rect x="274" y="6" width="260" height="233" rx="10" class="ds-panel"/>
<text x="136" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Series Slabs: H₁ = H₂ = H</text>
<rect x="38" y="68" width="10" height="80" class="ds-rose-f" fill-opacity="0.7"/>
<rect x="48" y="68" width="86" height="80" class="ds-amber-f" fill-opacity="0.32"/>
<rect x="48" y="68" width="86" height="80" fill="none" class="ds-ink-s" stroke-width="1.6"/>
<rect x="134" y="68" width="86" height="80" class="ds-sky-f" fill-opacity="0.32"/>
<rect x="134" y="68" width="86" height="80" fill="none" class="ds-ink-s" stroke-width="1.6"/>
<rect x="220" y="68" width="10" height="80" class="ds-indigo-f" fill-opacity="0.7"/>
<line x1="134" y1="56" x2="134" y2="156" class="ds-muted" stroke-width="1.4" stroke-dasharray="4 3"/>
<text x="26" y="112" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">T₁</text>
<text x="134" y="50" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">T_j</text>
<text x="244" y="112" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">T₂</text>
<text x="91" y="112" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">K₁, L₁</text>
<text x="177" y="112" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">K₂, L₂</text>
<line x1="66" y1="170" x2="204" y2="170" class="ds-rose-s" stroke-width="2.2" marker-end="url(#deriv-ch10-slab-arr)"/>
<text x="136" y="188" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">H flows through both (Area A)</text>
<text x="136" y="214" text-anchor="middle" font-size="10.5" font-weight="600" class="ds-ink">R_s = R₁ + R₂; K_s = 2K₁K₂/(K₁+K₂)</text>
<text x="404" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Parallel Slabs: H = H₁ + H₂</text>
<rect x="312" y="64" width="10" height="102" class="ds-rose-f" fill-opacity="0.7"/>
<rect x="322" y="64" width="164" height="48" class="ds-amber-f" fill-opacity="0.32"/>
<rect x="322" y="64" width="164" height="48" fill="none" class="ds-ink-s" stroke-width="1.6"/>
<rect x="322" y="118" width="164" height="48" class="ds-sky-f" fill-opacity="0.32"/>
<rect x="322" y="118" width="164" height="48" fill="none" class="ds-ink-s" stroke-width="1.6"/>
<rect x="486" y="64" width="10" height="102" class="ds-indigo-f" fill-opacity="0.7"/>
<text x="298" y="119" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">T₁</text>
<text x="510" y="119" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">T₂</text>
<text x="404" y="83" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">K₁, A₁</text>
<line x1="354" y1="99" x2="454" y2="99" class="ds-rose-s" stroke-width="1.8" marker-end="url(#deriv-ch10-slab-arr)"/>
<text x="466" y="103" text-anchor="start" font-size="10.5" font-weight="700" class="ds-ink">H₁</text>
<text x="404" y="137" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">K₂, A₂</text>
<line x1="354" y1="153" x2="454" y2="153" class="ds-rose-s" stroke-width="1.8" marker-end="url(#deriv-ch10-slab-arr)"/>
<text x="466" y="157" text-anchor="start" font-size="10.5" font-weight="700" class="ds-ink">H₂</text>
<line x1="324" y1="181" x2="484" y2="181" class="ds-axis" stroke-width="1.2" marker-start="url(#deriv-ch10-slab-darr)" marker-end="url(#deriv-ch10-slab-darr)"/>
<text x="404" y="197" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Common length L, ΔT = T₁ − T₂</text>
<text x="404" y="216" text-anchor="middle" font-size="10.5" font-weight="600" class="ds-ink">K_p = (K₁A₁ + K₂A₂) / (A₁ + A₂)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Thermal Resistance &amp; Junction Algebra</h4>
<ol class="flux-deriv-steps">
<li>Rewrite Fourier's steady-state heat conduction equation in <strong>Thermal Ohm's Law</strong> form <em>(defining thermal resistance $R_H = \\frac{L}{K A}$)</em>:
$$H = \\frac{dQ}{dt} = \\frac{K A\\,\\Delta T}{L} = \\frac{\\Delta T}{R_H} \\implies \\Delta T = H\\,R_H$$</li>
<li><strong>Series Combination (equal cross-section $A$):</strong> In steady state, identical heat current $H$ flows through both slabs while total temperature drop adds:
$$T_1 - T_2 = (T_1 - T_j) + (T_j - T_2) = H R_1 + H R_2 = H(R_1 + R_2) \\implies R_s = R_1 + R_2$$</li>
<li>Substitute $R_s = \\frac{L_1 + L_2}{K_s A}$, $R_1 = \\frac{L_1}{K_1 A}$, $R_2 = \\frac{L_2}{K_2 A}$ and multiply every term by $A$:
$$\\frac{L_1 + L_2}{K_s} = \\frac{L_1}{K_1} + \\frac{L_2}{K_2} = \\frac{L_1 K_2 + L_2 K_1}{K_1 K_2} \\implies K_s = \\frac{K_1 K_2 (L_1 + L_2)}{L_1 K_2 + L_2 K_1}$$
<em>(When $L_1 = L_2 = L$, simplifying $\\frac{2L}{L}$ yields the harmonic mean $K_s = \\frac{2K_1 K_2}{K_1 + K_2}$.)</em></li>
<li><strong>Junction Temperature ($T_j$):</strong> Equating series heat currents $H_1 = H_2$ across the common interface:
$$\\frac{K_1 A(T_1 - T_j)}{L_1} = \\frac{K_2 A(T_j - T_2)}{L_2} \\implies \\frac{T_1 - T_j}{R_1} = \\frac{T_j - T_2}{R_2}$$
Cross-multiplying ($R_2 T_1 - R_2 T_j = R_1 T_j - R_1 T_2$) and isolating $T_j$:
$$T_j(R_1 + R_2) = R_2 T_1 + R_1 T_2 \\implies T_j = \\frac{R_2 T_1 + R_1 T_2}{R_1 + R_2} = \\frac{(K_1/L_1)T_1 + (K_2/L_2)T_2}{(K_1/L_1) + (K_2/L_2)}$$</li>
<li><strong>Parallel Combination (common length $L$ and drop $\\Delta T$):</strong> Both slabs share endpoints $T_1, T_2$, while total heat current splits ($H = H_1 + H_2$):
$$\\frac{\\Delta T}{R_p} = \\frac{\\Delta T}{R_1} + \\frac{\\Delta T}{R_2} \\implies \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$$</li>
<li>Substitute $\\frac{1}{R_p} = \\frac{K_p(A_1 + A_2)}{L}$, $\\frac{1}{R_1} = \\frac{K_1 A_1}{L}$, $\\frac{1}{R_2} = \\frac{K_2 A_2}{L}$ and multiply through by $L$:
$$K_p(A_1 + A_2) = K_1 A_1 + K_2 A_2 \\implies K_p = \\frac{K_1 A_1 + K_2 A_2}{A_1 + A_2}$$
<em>(When $A_1 = A_2 = A$, canceling $A$ yields the arithmetic mean $K_p = \\frac{K_1 + K_2}{2}$.)</em></li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$H = \\frac{T_1 - T_2}{R_{\\text{th}}}, \\quad R_{\\text{th}} = \\frac{L}{KA} \\qquad K_s = \\frac{2K_1K_2}{K_1+K_2} \\qquad K_p = \\frac{K_1+K_2}{2}$$
[/RESULT]

[TIP]
**Board Tip:** In steady-state series slabs ($H$ fixed), the **larger temperature drop** always develops across the slab with **higher thermal resistance ($R_{\\text{th}} = L/KA$)** (poorer conductor).
[/TIP]`,
  },
  {
    id: 'xi-10-not-5',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    title: "10.5 Thermal Radiation, Blackbody, Wien's & Stefan–Boltzmann Laws",
    sourceBadge: 'NCERT Ch 10 §10.9.3–10.9.4',
    pyqTag: "NCERT Ch 10 • Blackbody Radiation, Wien's & Stefan's Laws",
    content: `[STATEMENT]
- **Ideal Blackbody:** Absorbs **$100\\%$ of incident radiation** ($a = 1, e = 1$) and serves as the best possible thermal emitter at any given temperature (spectrum depends **ONLY on $T$**).
- **Wien's Displacement Law:** Peak emission wavelength shifts shorter as temperature rises (red $\\to$ white $\\to$ blue stars):
$$\\lambda_m\\,T = b = 2.9 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$$
- **Stefan–Boltzmann Law:** Total radiant power emitted $\\propto T^4$ ($\\sigma = 5.67 \\times 10^{-8}\\text{ W m}^{-2}\\text{ K}^{-4}$):
$$H = e\\sigma A T^4 \\qquad H_{\\text{net}} = e\\sigma A(T^4 - T_s^4)$$
[/STATEMENT]

[DIAGRAM:XI11_CH10_BLACKBODY_WIEN]

[DERIVATION]
* **Dewar / Thermos Flask Loss Prevention:** Evacuated double wall blocks **conduction &amp; convection**, while mirror-silvered faces ($e \\approx 0$) reflect **radiation** back inside.
* **Star &amp; Furnace Color Hierarchy:** Cooler glowing bodies peak in red/IR ($\\lambda_m$ long); hotter bodies shift sharply toward blue/UV ($\\lambda_m \\propto 1/T$).
[/DERIVATION]

[RESULT]
$$\\lambda_m T = 2.9 \\times 10^{-3}\\text{ m}\\cdot\\text{K} \\qquad H = e\\sigma A T^4 \\qquad H_{\\text{net}} = e\\sigma A(T^4 - T_s^4)$$
[/RESULT]

[TIP]
**Exam Trap:** Always substitute **$T$ in kelvin** in both Wien's and Stefan's laws — doubling absolute temperature $T$ multiplies radiant power by **$2^4 = 16\\times$** and halves $\\lambda_m$!
[/TIP]`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Step-by-Step Solved Problems)
     ========================================================================== */
  {
    id: 'xi-10-ex-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.1: Fitting a Hot Iron Ring onto a Wooden Wheel Rim',
    sourceBadge: 'NCERT Ch 10 Example (Linear Expansion)',
    pyqTag: 'NCERT Solved Example • Thermal Expansion Fitting',
    content: `
[STATEMENT]
A blacksmith fixes an iron ring on the rim of the wooden wheel of a horse cart. The diameter of the rim and the iron ring are **$5.243\\text{ m}$** and **$5.231\\text{ m}$** respectively at **$27^\\circ\\text{C}$**. To what **temperature** should the ring be heated so as to fit the rim of the wheel? (Given $\\alpha_{\\text{iron}} = 1.20 \\times 10^{-5}\\text{ K}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Required Diameter Increase ($\\Delta d = d_2 - d_1$):**
   $$\\Delta d = 5.243 - 5.231 = 0.012\\text{ m}$$
2. **Apply Linear Thermal Expansion ($\\Delta d = d_1\\,\\alpha_{\\text{iron}}\\,\\Delta T$):**
   Notice circumference and diameter both scale identically as a linear dimension ($\\Delta d / d_1 = \\alpha\\Delta T$):
   $$\\Delta T = T_2 - T_1 = \\frac{\\Delta d}{d_1\\,\\alpha_{\\text{iron}}} = \\frac{0.012}{5.231 \\times 1.20 \\times 10^{-5}} = \\frac{0.012}{6.277 \\times 10^{-5}} = 191.2^\\circ\\text{C}$$
3. **Final Heating Temperature:**
   $$T_2 = 27^\\circ\\text{C} + 191^\\circ\\text{C} = \\mathbf{218^\\circ\\text{C}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{T_2 \\approx 218^\\circ\\text{C}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-10-ex-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.2: Specific Heat of an Aluminium Sphere by Calorimetry',
    sourceBadge: 'NCERT Ch 10 Example (Calorimetry)',
    pyqTag: 'NCERT Solved Example • Method of Mixtures',
    content: `
[STATEMENT]
A sphere of **$0.047\\text{ kg}$ aluminium** is placed for sufficient time in a vessel containing boiling water so that the sphere is at **$100^\\circ\\text{C}$**. It is then immediately transferred into a **$0.14\\text{ kg}$ copper calorimeter** containing **$0.25\\text{ kg}$ of water at $20^\\circ\\text{C}$**. The temperature of water rises and attains a steady state at **$23^\\circ\\text{C}$**. Calculate the **specific heat capacity of aluminium** ($s_{\\text{Cu}} = 386\\text{ J kg}^{-1}\\text{ K}^{-1}$, $s_{\\text{water}} = 4.18 \\times 10^3\\text{ J kg}^{-1}\\text{ K}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Heat Lost by Hot Aluminium Sphere ($T_1 = 100^\\circ\\text{C} \\to T_f = 23^\\circ\\text{C}$):**
   $$Q_{\\text{lost}} = m_{\\text{Al}}\\,s_{\\text{Al}}\\,\\Delta T_{\\text{Al}} = (0.047)\\,s_{\\text{Al}}\\,(100 - 23) = 3.619\\,s_{\\text{Al}}$$
2. **Heat Gained by Water + Copper Calorimeter ($20^\\circ\\text{C} \\to 23^\\circ\\text{C}, \\; \\Delta T = 3.0\\text{ K}$):**
   $$Q_{\\text{water}} = (0.25)(4180)(3.0) = 3135\\text{ J}$$
   $$Q_{\\text{Cu}} = (0.14)(386)(3.0) = 162.12\\text{ J}$$
   $$Q_{\\text{gain}} = 3135 + 162.12 = 3297.12\\text{ J}$$
3. **Equate $Q_{\\text{lost}} = Q_{\\text{gain}}$:**
   $$s_{\\text{Al}} = \\frac{3297.12}{3.619} = 911.06\\text{ J kg}^{-1}\\text{ K}^{-1} = \\mathbf{0.911\\text{ kJ kg}^{-1}\\text{ K}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{s_{\\text{Al}} \\approx 0.911\\text{ kJ kg}^{-1}\\text{ K}^{-1} \\; (911\\text{ J kg}^{-1}\\text{ K}^{-1})}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-10-ex-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.3: Determining Latent Heat of Fusion of Ice in a Mixture',
    sourceBadge: 'NCERT Ch 10 Example (Phase Change)',
    pyqTag: 'NCERT Solved Example • Latent Heat of Fusion',
    content: `
[STATEMENT]
When **$0.15\\text{ kg}$ of ice at $0^\\circ\\text{C}$** is mixed with **$0.30\\text{ kg}$ of water at $50^\\circ\\text{C}$** in a thermally insulated container, the resulting steady temperature is **$6.7^\\circ\\text{C}$**. Calculate the **heat of fusion ($L_f$) of ice** ($s_{\\text{water}} = 4186\\text{ J kg}^{-1}\\text{ K}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Heat Lost by $0.30\\text{ kg}$ Warm Water ($50^\\circ\\text{C} \\to 6.7^\\circ\\text{C}$):**
   $$Q_{\\text{lost}} = (0.30)(4186)(50.0 - 6.7) = 0.30 \\times 4186 \\times 43.3 = 54{,}376\\text{ J}$$
2. **Two-Stage Heat Absorbed by $0.15\\text{ kg}$ Ice:**
   - Stage 1 (Melting at constant $0^\\circ\\text{C}$): $Q_1 = m_{\\text{ice}} L_f = 0.15\\,L_f$.
   - Stage 2 (Warming melted water from $0^\\circ\\text{C}$ to $6.7^\\circ\\text{C}$): $Q_2 = (0.15)(4186)(6.7 - 0) = 4{,}207\\text{ J}$.
3. **Apply Energy Conservation ($Q_1 + Q_2 = Q_{\\text{lost}}$):**
   $$0.15\\,L_f + 4207 = 54{,}376 \\implies 0.15\\,L_f = 50{,}169$$
   $$L_f = \\frac{50{,}169}{0.15} = \\mathbf{3.34 \\times 10^5\\text{ J kg}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{L_f = 3.34 \\times 10^5\\text{ J kg}^{-1}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-10-ex-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.4: Steady-State Junction Temperature of a Welded Steel–Copper Bar',
    sourceBadge: 'NCERT Ch 10 Example (Composite Conduction)',
    pyqTag: 'NCERT Solved Example • Composite Series Rod',
    content: `
[STATEMENT]
What is the **temperature of the steel–copper junction ($T_J$)** in steady state for a composite bar welded end-to-end? Length of steel rod **$L_1 = 15.0\\text{ cm}$**, length of copper rod **$L_2 = 10.0\\text{ cm}$**, temperature of furnace end **$T_1 = 300^\\circ\\text{C}$**, temperature of ice-bath end **$T_2 = 0^\\circ\\text{C}$**, and cross-sectional area of steel is **double** that of copper (**$A_1 = 2 A_2$**). Given $K_{\\text{steel}} = 50.2\\text{ W m}^{-1}\\text{ K}^{-1}$ and $K_{\\text{Cu}} = 385\\text{ W m}^{-1}\\text{ K}^{-1}$.
[\/STATEMENT]

[DERIVATION]
1. **Steady-State Heat Current Equality ($H_{\\text{steel}} = H_{\\text{copper}}$):**
   Since no heat leaks out through the insulated side walls:
   $$\\frac{K_1 A_1 (T_1 - T_J)}{L_1} = \\frac{K_2 A_2 (T_J - T_2)}{L_2}$$
2. **Substitute $A_1 = 2 A_2$, $T_1 = 300^\\circ\\text{C}$, $T_2 = 0^\\circ\\text{C}$, $L_1 = 0.15\\text{ m}$, $L_2 = 0.10\\text{ m}$:**
   $$\\frac{(50.2)(2 A_2)(300 - T_J)}{0.15} = \\frac{(385)(A_2)(T_J - 0)}{0.10}$$
   Cancel $A_2$ on both sides:
   $$669.33\\,(300 - T_J) = 3850\\,T_J \\implies 300 - T_J = 5.752\\,T_J$$
3. **Solve for $T_J$:**
   $$6.752\\,T_J = 300 \\implies T_J = \\frac{300}{6.752} = \\mathbf{44.4^\\circ\\text{C}}$$
   *(Notice $T_J = 44.4^\\circ\\text{C}$ sits very close to $0^\\circ\\text{C}$ because Copper conducts nearly $8\\times$ faster than Steel!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{T_J = 44.4^\\circ\\text{C}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-10-exc-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Exercise 10.1: Ice Remaining in a Cubical Thermocole Icebox After 6 Hours',
    sourceBadge: 'NCERT Ch 10 Exercise (Conduction & Fusion)',
    pyqTag: 'NCERT Exercise • Icebox Heat Leak',
    content: `
[STATEMENT]
A thermocole icebox is a cheap and efficient method for storing small quantities of cooked food in summer. A cubical icebox of side **$30\\text{ cm}$** has a wall thickness of **$5.0\\text{ cm}$**. If **$4.0\\text{ kg}$ of ice** is put in the box, estimate the **amount of ice remaining after $6\\text{ h}$** if the outside temperature is **$45^\\circ\\text{C}$** ($K_{\\text{thermocole}} = 0.01\\text{ J s}^{-1}\\text{ m}^{-1}\\text{ K}^{-1}$, $L_f = 335 \\times 10^3\\text{ J kg}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Total Conducting Surface Area (6 Square Faces of Cube):**
   $$A = 6 l^2 = 6 \\times (0.30\\text{ m})^2 = 0.54\\text{ m}^2$$
   Wall thickness $d = 5.0\\text{ cm} = 0.05\\text{ m}$, time $t = 6 \\times 3600 = 21{,}600\\text{ s}$, temperature difference $\\Delta T = 45 - 0 = 45\\text{ K}$.
2. **Total Heat Conducted Into Box in $6\\text{ h}$:**
   $$Q = \\frac{K\\,A\\,\\Delta T\\,t}{d} = \\frac{(0.01)(0.54)(45)(21{,}600)}{0.05} = 104{,}976\\text{ J}$$
3. **Mass of Ice Melted & Mass Remaining:**
   $$m_{\\text{melted}} = \\frac{Q}{L_f} = \\frac{104{,}976}{335 \\times 10^3} = 0.313\\text{ kg}$$
   $$m_{\\text{remaining}} = 4.0 - 0.313 = \\mathbf{3.687\\text{ kg}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{m_{\\text{remaining}} \\approx 3.687\\text{ kg}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-10-exc-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: "NCERT Exercise 10.2: Wien's Law Solar Surface Temperature & Stefan's T⁴ Sphere Scaling",
    sourceBadge: 'NCERT Ch 10 Exercise (Thermal Radiation)',
    pyqTag: "NCERT Exercise • Wien's Displacement & Stefan's Power",
    content: `
[STATEMENT]
1. Light emitted from the Sun has its intensity peak at wavelength **$\\lambda_m = 4753\\text{ \\AA}$**. Estimate the **surface temperature ($T$)** of the Sun given Wien's constant $b = 2.898 \\times 10^{-3}\\text{ m K}$.
2. A spherical blackbody of radius $r$ at absolute temperature $T$ radiates power $P_1$. If its **radius is halved ($r/2$)** and its **absolute temperature is doubled ($2T$)**, find the ratio **$P_2 / P_1$**.
[\/STATEMENT]

[DERIVATION]
1. **Part 1 — Wien's Displacement Law ($\\lambda_m = 4753 \\times 10^{-10}\\text{ m} = 4.753 \\times 10^{-7}\\text{ m}$):**
   $$T = \\frac{b}{\\lambda_m} = \\frac{2.898 \\times 10^{-3}}{4.753 \\times 10^{-7}} = \\mathbf{6097\\text{ K}}$$
2. **Part 2 — Stefan–Boltzmann Law ($P = \\sigma A T^4 = \\sigma (4\\pi r^2) T^4$):**
   Since surface area scales as $r^2$ ($A_2 / A_1 = (1/2)^2 = 1/4$) while $T^4$ scales as $2^4 = 16$:
   $$\\frac{P_2}{P_1} = \\left(\\frac{r_2}{r_1}\\right)^2 \\left(\\frac{T_2}{T_1}\\right)^4 = \\left(\\frac{1}{2}\\right)^2 (2)^4 = \\frac{1}{4} \\times 16 = \\mathbf{4}$$
[\/DERIVATION]

[RESULT]
* **Solar Surface Temperature:** $\\mathbf{6097\\text{ K}}$ | **Radiated Power Ratio:** $\\mathbf{P_2 : P_1 = 4 : 1}$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. HIGH-YIELD COMPETENCY & JEE/NEET EDGE QUESTIONS (10 CBQs)
     ========================================================================== */
  {
    id: 'xi-10-cbq-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Heating a Metal Plate Containing a Circular Hole',
    sourceBadge: 'CBSE / JEE Thermal Expansion Trap',
    pyqTag: 'CBQ • Cavity / Hole Expansion',
    content: `
**Assertion (A):** When a uniform flat brass plate containing a circular punched hole is heated uniformly, the diameter of the hole **increases**.  
**Reason (R):** Thermal expansion expands the distance between every pair of atoms in the plate proportionally ($l' = l(1 + \\alpha\\Delta T)$), just like photographic enlargement.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>Every circle drawn on a solid brass sheet — including the rim bounding a circular cavity — expands outward linearly with radius $R' = R(1 + \\alpha\\Delta T)$. The hole NEVER shrinks upon heating!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason): Aquatic Survival Below Frozen Winter Lakes',
    sourceBadge: 'CBSE Competency Biology–Physics Link',
    pyqTag: 'CBQ • Water Anomaly at 4°C',
    content: `
**Assertion (A):** In polar winter regions, lakes freeze slowly from the **top surface downward**, keeping deeper water liquid at **$4^\\circ\\text{C}$** where aquatic life survives.  
**Reason (R):** Water has its **maximum density at $4^\\circ\\text{C}$** and turns less dense as it cools further from $4^\\circ\\text{C}$ down to $0^\\circ\\text{C}$ (and still lighter as ice at $0.917\\text{ g cm}^{-3}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>Denser $4^\\circ\\text{C}$ water settles at the lake floor, while cooler $0^\\circ\\text{C}\\text{–}3^\\circ\\text{C}$ water and floating ice stay on top as a poor-conducting insulating lid!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 3 (Assertion–Reason): Why 100°C Steam Causes Far Severer Burns Than 100°C Boiling Water',
    sourceBadge: 'CBSE Board Favorite',
    pyqTag: 'CBQ • Latent Heat of Vaporization',
    content: `
**Assertion (A):** Burns caused by dry saturated steam at $100^\\circ\\text{C}$ are much more severe than burns caused by an equal mass of boiling liquid water at $100^\\circ\\text{C}$.  
**Reason (R):** Upon condensing onto skin at $100^\\circ\\text{C}$, each kilogram of steam releases an extra **$2.26 \\times 10^6\\text{ J}$** of latent heat of vaporization before cooling down.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>Cooling $1\\text{ g}$ of liquid water from $100^\\circ\\text{C}$ to skin temperature ($37^\\circ\\text{C}$) releases $63\\text{ cal}$, whereas $1\\text{ g}$ of steam condensing first adds $540\\text{ cal}$ — nearly $9.6\\times$ total heat trauma!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 4 (Case-Study): Heating Curve Analysis — Extracting Specific Heats & Latent Heats',
    sourceBadge: 'CBSE Case Study Graph',
    pyqTag: 'CBQ • Heating Curve Slope vs. Plateau',
    content: `
A solid sample of mass $m$ is heated uniformly by a constant-power heater ($P = \\frac{dQ}{dt} = \\text{constant}$), tracing a temperature-vs-time curve with:
- Solid warming slope $m_{\\text{slope}, s}$ from $T_0$ to melting temperature $T_m$,
- Flat horizontal melting plateau lasting time $\\Delta t_f$,
- Liquid warming slope $m_{\\text{slope}, l}$ from $T_m$ to boiling temperature $T_b$,
- Flat horizontal boiling plateau lasting time $\\Delta t_v$ ($\\Delta t_v = 5\\,\\Delta t_f$).
1. Which phase has a **higher specific heat capacity**: the solid ($s_{\\text{solid}}$) or the liquid ($s_{\\text{liquid}}$) if **$m_{\\text{slope}, s} > m_{\\text{slope}, l}$**?
2. Compute the **ratio $L_v / L_f$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Slope Inversion Rule ($P = m s \\frac{\\Delta T}{\\Delta t} \\implies s = \\dfrac{P}{m \\cdot \\text{slope}}$):</strong>
        A <em>steeper</em> warming line means temperature climbs fast per unit heat — hence <strong>lower</strong> specific heat! Because $m_{\\text{slope}, s} > m_{\\text{slope}, l}$, **Liquid specific heat $s_{\\text{liquid}} > s_{\\text{solid}}$**.
      </li>
      <li><strong>Latent Heat Ratio From Plateau Widths ($P\\Delta t = m L$):</strong>
        $$\\frac{L_v}{L_f} = \\frac{\\Delta t_v}{\\Delta t_f} = \\mathbf{5}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-5',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: "CBQ 5 (Graph-Based): Ranking Star Temperatures & Luminosities From Blackbody Spectra",
    sourceBadge: 'CBSE Competency Astronomy Link',
    pyqTag: "CBQ • Wien's Shift & Stefan T⁴ Area",
    content: `
Three spherical stars **A, B, and C** of identical radius have blackbody emission peaks measured at **$\\lambda_{mA} = 350\\text{ nm}$ (Violet–UV)**, **$\\lambda_{mB} = 500\\text{ nm}$ (Green)**, and **$\\lambda_{mC} = 700\\text{ nm}$ (Red)**.
1. Rank their **surface temperatures ($T_A, T_B, T_C$)** in decreasing order.
2. Compute the ratio of **total radiant powers $P_A : P_C$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Wien's Inverse Ranking ($T \\propto 1/\\lambda_m$):</strong> Shorter peak wavelength means hotter star $\\implies \\mathbf{T_A > T_B > T_C}$.</li>
      <li><strong>Stefan Power Ratio ($P \\propto T^4 \\propto 1/\\lambda_m^4$):</strong>
        $$\\frac{T_A}{T_C} = \\frac{\\lambda_{mC}}{\\lambda_{mA}} = \\frac{700}{350} = 2 \\implies \\frac{P_A}{P_C} = 2^4 = \\mathbf{16 : 1}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-6',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 6: Pendulum Clock Time Lost Per Day in Hot Summer ($\\Delta t = \\frac{1}{2}\\alpha\\Delta T\\cdot 86400$)',
    sourceBadge: 'JEE Main / NEET Precision Expansion',
    pyqTag: 'CBQ • Thermal Pendulum Drift',
    content: `
A brass pendulum clock keeps exact time at **$20^\\circ\\text{C}$** ($86{,}400\\text{ s/day}$). During a summer heatwave at **$40^\\circ\\text{C}$**, the brass rod expands ($\\alpha_{\\text{brass}} = 2.0 \\times 10^{-5}\\text{ K}^{-1}$). Does the clock **run fast or slow**, and by how many **seconds per day**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Since $T = 2\\pi\\sqrt{L/g} \\implies \\frac{\\Delta T_{\\text{period}}}{T} = \\frac{1}{2}\\frac{\\Delta L}{L} = \\frac{1}{2}\\alpha\\Delta\\theta$, lengthening increases period — so the clock ticks **SLOW (loses time)**!</p>
    $$\\Delta t_{\\text{lost/day}} = \\frac{1}{2}\\alpha\\,\\Delta\\theta \\times 86{,}400 = \\frac{1}{2}(2.0 \\times 10^{-5})(20)(86{,}400) = \\mathbf{17.28\\text{ s/day}}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-7',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 7: Apparent Liquid Expansion & Glass Flask Overflow ($\\gamma_{\\text{app}} = \\gamma_L - 3\\alpha_g$)',
    sourceBadge: 'JEE / NEET Container Expansion',
    pyqTag: 'CBQ • Liquid Overflow Calculation',
    content: `
A **$1000\\text{ cm}^3$** glass flask is filled cleanly to its brim with mercury at **$20^\\circ\\text{C}$**. When heated uniformly to **$100^\\circ\\text{C}$**, how much mercury **overflows**? (Given $\\gamma_{\\text{Hg}} = 1.80 \\times 10^{-4}\\text{ K}^{-1}$ and $\\alpha_{\\text{glass}} = 0.90 \\times 10^{-5}\\text{ K}^{-1}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Both mercury AND the glass cavity expand! Apparent volume coefficient $\\gamma_{\\text{app}} = \\gamma_{\\text{Hg}} - 3\\alpha_{\\text{glass}}$:</p>
    $$\\gamma_{\\text{app}} = 1.80 \\times 10^{-4} - 3(0.09 \\times 10^{-4}) = 1.53 \\times 10^{-4}\\text{ K}^{-1}$$
    $$V_{\\text{overflow}} = V_0\\,\\gamma_{\\text{app}}\\,\\Delta T = (1000)(1.53 \\times 10^{-4})(80) = \\mathbf{12.24\\text{ cm}^3}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-8',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 8: Ice + Warm Water Phase Equilibrium Trap (100 g Ice at 0°C + 100 g Water at 50°C)',
    sourceBadge: 'JEE / NEET Calorimetry Trap',
    pyqTag: 'CBQ • Partial Melting Equilibrium',
    content: `
An insulated vessel mixes **$100\\text{ g}$ of ice at $0^\\circ\\text{C}$** with **$100\\text{ g}$ of water at $50^\\circ\\text{C}$**. Find the **final equilibrium temperature ($T_f$)** and **mass of ice left unmelted** ($L_f = 80\\text{ cal g}^{-1}, \\; s_w = 1\\text{ cal g}^{-1}\\,{}^\\circ\\text{C}^{-1}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Compare Heat Available vs. Heat Required to Melt ALL Ice:</strong>
        - Max heat water can shed before dropping to $0^\\circ\\text{C}$: $Q_{\\text{avail}} = 100 \\times 1 \\times 50 = 5000\\text{ cal}$.
        - Heat needed to melt all $100\\text{ g}$ ice: $Q_{\\text{melt,all}} = 100 \\times 80 = 8000\\text{ cal}$.
      </li>
      <li><strong>Result ($Q_{\\text{avail}} < Q_{\\text{melt,all}}$):</strong> Only partial melting happens! Final temperature locks at **$T_f = \\mathbf{0^\\circ\\text{C}}$**, melting $m_{\\text{melted}} = \\frac{5000}{80} = 62.5\\text{ g}$ and leaving **$100 - 62.5 = \\mathbf{37.5\\text{ g}}$ unmelted ice**!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-9',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 9: Series vs. Parallel Composite Conductivities ($K_s : K_p$) & Three-Rod Y-Junction',
    sourceBadge: 'JEE Main Conduction Circuits',
    pyqTag: 'CBQ • Series/Parallel Conductivities & Node Current',
    content: `
1. Two identical square slabs of thermal conductivities **$K$ and $3K$** carry the same temperature difference $\\Delta T$. Find the ratio of heat currents in **Series ($H_s$)** to **Parallel ($H_p$)** configurations *(each slab area $A$, thickness $L$ in both setups between fixed $T_1, T_2$)*.
2. Three identical metal rods form a Y-junction with their outer ends maintained at **$100^\\circ\\text{C}, 50^\\circ\\text{C}$**, and **$0^\\circ\\text{C}$**. Find the steady-state **junction temperature ($T_J$)**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Heat Current Ratio ($R_{\\text{th}} = L/(KA)$):</strong>
        Let $R = \\frac{L}{KA}$ and $\\frac{L}{3KA} = R/3$.
        - Series total length $2L$: $R_s = R + R/3 = \\frac{4}{3}R \\implies H_s = \\frac{\\Delta T}{(4/3)R} = \\frac{3}{4}\\frac{\\Delta T}{R}$.
        - Parallel ($2A$ total): $\\frac{1}{R_p} = \\frac{1}{R} + \\frac{3}{R} = \\frac{4}{R} \\implies H_p = \\frac{4\\,\\Delta T}{R}$.
        Thus **$H_s / H_p = \\frac{3/4}{4} = \\mathbf{3 : 16}$**! *(And for effective conductivities across normalized thickness: $K_s = \\frac{2(K)(3K)}{4K} = 1.5K$, $K_p = \\frac{K + 3K}{2} = 2K \\implies K_s : K_p = \\mathbf{3 : 4}$!)*
      </li>
      <li><strong>Kirchhoff Thermal Current Node Balance ($H_1 + H_2 + H_3 = 0$):</strong>
        Since all rods have equal $L/(KA)$, $(100 - T_J) + (50 - T_J) + (0 - T_J) = 0 \\implies 3T_J = 150 \\implies \\mathbf{T_J = 50^\\circ\\text{C}}$.
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-10-cbq-10',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    title: 'CBQ 10: Bimetallic Thermostat Strip & Clamped Railway Track Stress',
    sourceBadge: 'CBSE Applications (Expansion)',
    pyqTag: 'CBQ • Bimetallic Strip & Thermal Stress',
    content: `
1. A flat bimetallic strip made by riveting **Brass ($\\alpha_B = 1.9 \\times 10^{-5}\\text{ K}^{-1}$)** onto **Invar/Steel ($\\alpha_S = 1.2 \\times 10^{-5}\\text{ K}^{-1}$)** is straight at room temperature. Which side forms the **outer convex arc** when heated?
2. Why are small expansion gaps left between steel rails laid at $20^\\circ\\text{C}$ if summer peak reaches $50^\\circ\\text{C}$ ($Y = 2.0\\times 10^{11}\\text{ Pa}$, $\\alpha = 1.2\\times 10^{-5}\\text{ K}^{-1}$)?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Bimetallic Bending:</strong> Because Brass expands more than Steel ($\\alpha_B > \\alpha_S$), the Brass strip grows longer and takes the **outer (convex) curve** while Steel stays on the inner concave arc — making thermostats open/close electrical contacts automatically!</li>
      <li><strong>Suppressed Thermal Stress:</strong> Without gaps, rail constraints generate huge compressive stress $\\sigma_{\\text{th}} = Y\\alpha\\Delta T = (2.0\\times 10^{11})(1.2\\times 10^{-5})(30) = \\mathbf{7.2 \\times 10^7\\text{ Pa}}$ ($72\\text{ MPa}$!), buckling the railway tracks!</li>
    </ol>
  </div>
</details>
    `,
  },
];
