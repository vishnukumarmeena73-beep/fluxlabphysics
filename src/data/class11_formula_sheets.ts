import type { ChapterFormulaSheet } from './types';

const FONT_SANS = 'Plus Jakarta Sans, system-ui, -apple-system, sans-serif';
const FONT_MONO = 'JetBrains Mono, monospace';

export const CLASS11_FORMULA_SHEETS: Record<number, ChapterFormulaSheet> = {
  1: {
    classLevel: 'XI',
    chapterNum: 1,
    chapterTitle: 'Units and Measurements',
    unitLabel: 'Unit I: Physical World & Measurement',
    unitWeightage: 'Unit I–III Combined (23 Marks)',
    formulas: [
      {
        quantity: 'Plane Angle ($d\\theta$)',
        formula: '$d\\theta = \\dfrac{ds}{r} \\qquad (2\\pi\\text{ rad} = 360^\\circ)$',
        siUnit: 'radian ($\\text{rad}$)',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Solid Angle ($d\\Omega$)',
        formula: '$d\\Omega = \\dfrac{dA}{r^2} \\qquad (\\text{Full Sphere} = 4\\pi\\text{ sr})$',
        siUnit: 'steradian ($\\text{sr}$)',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Principle of Homogeneity',
        formula: '$A = B \\pm C \\implies [A] = [B] = [C]$',
        siUnit: 'All additive terms match SI unit',
        dimensions: 'Identical $[M^a L^b T^c]$',
      },
      {
        quantity: 'Inter-System Unit Conversion',
        formula: '$n_2 = n_1 \\left[\\dfrac{M_1}{M_2}\\right]^a \\left[\\dfrac{L_1}{L_2}\\right]^b \\left[\\dfrac{T_1}{T_2}\\right]^c$',
        siUnit: 'Unitless ratio ($Q = n_1 u_1 = n_2 u_2$)',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Force ($F$)',
        formula: '$F = m\\,a \\qquad (1\\text{ N} = 10^5\\text{ dyne})$',
        siUnit: '$\\text{N}$ ($\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$)',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Work / Energy / Torque ($W, E, \\tau$)',
        formula: '$W = F\\cdot s, \\quad \\tau = rF\\sin\\theta \\quad (1\\text{ J} = 10^7\\text{ erg})$',
        siUnit: '$\\text{J}$ or $\\text{N}\\cdot\\text{m}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Power ($P$)',
        formula: '$P = \\dfrac{dW}{dt} = \\vec{F}\\cdot\\vec{v}$',
        siUnit: '$\\text{W}$ ($\\text{J}\\cdot\\text{s}^{-1}$)',
        dimensions: '$[M^1 L^2 T^{-3}]$',
      },
      {
        quantity: 'Pressure / Stress / Moduli ($Y, B$)',
        formula: '$P = \\dfrac{F}{A}, \\quad \\text{Energy Density } u = \\dfrac{E}{V}$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Gravitational Constant ($G$)',
        formula: '$G = \\dfrac{F\\,r^2}{m_1 m_2} = 6.67 \\times 10^{-11}$',
        siUnit: '$\\text{N}\\cdot\\text{m}^2\\cdot\\text{kg}^{-2}$',
        dimensions: '$[M^{-1} L^3 T^{-2}]$',
      },
      {
        quantity: 'Coefficient of Viscosity ($\\eta$)',
        formula: '$F = 6\\pi\\eta r v = -\\eta A\\,\\dfrac{dv}{dx}$',
        siUnit: '$\\text{Pa}\\cdot\\text{s}$ ($\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}$)',
        dimensions: '$[M^1 L^{-1} T^{-1}]$',
      },
      {
        quantity: 'Surface Tension ($S$) / Spring ($k$)',
        formula: '$S = \\dfrac{F}{l}, \\quad k = \\dfrac{F}{x}$',
        siUnit: '$\\text{N}\\cdot\\text{m}^{-1}$',
        dimensions: '$[M^1 L^0 T^{-2}]$',
      },
      {
        quantity: "Planck's Constant ($h$) / Angular Momentum ($L$)",
        formula: '$h = \\dfrac{E}{\\nu}, \\quad L = mvr$',
        siUnit: '$\\text{J}\\cdot\\text{s}$',
        dimensions: '$[M^1 L^2 T^{-1}]$',
      },
      {
        quantity: 'Universal Gas Constant ($R$)',
        formula: '$R = \\dfrac{PV}{nT} = 8.314$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1} \\text{mol}^{-1}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs1-g1',
        title: 'Plane Angle (rad) vs Solid Angle (sr) — Geometric Supplementary SI Units',
        examFrequency: 'CBSE High-Yield Concept (1–2 Marks)',
        keyTakeaway:
          'Both $d\\theta = ds/r$ and $d\\Omega = dA/r^2$ are ratios of like dimensions ($L/L$ and $L^2/L^2$), so both have $[M^0L^0T^0]$ despite having distinct SI units ($\\text{rad}$ and $\\text{sr}$).',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Plane Angle vs Solid Angle visual reference">
            <defs>
              <linearGradient id="xi11-fs1-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.22" />
                <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.08" />
              </linearGradient>
              <linearGradient id="xi11-fs1-cone" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.32" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Dimensionless Supplementary SI Quantities</text>

            <!-- Left Card -->
            <rect x="18" y="44" width="272" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="34" y="56" width="144" height="22" rx="11" fill="#e0e7ff" stroke="#818cf8" />
            <text x="106" y="71" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">PLANE ANGLE (dθ)</text>
            <circle cx="136" cy="164" r="68" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.4" />
            <path d="M 136 164 L 195 130 A 68 68 0 0 1 195 198 Z" fill="url(#xi11-fs1-arc)" stroke="#4f46e5" stroke-width="2" />
            <path d="M 195 130 A 68 68 0 0 1 195 198" fill="none" stroke="#06b6d4" stroke-width="4" stroke-linecap="round" />
            <circle cx="136" cy="164" r="3.5" fill="#0f172a" />
            <text x="126" y="168" text-anchor="end" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_SANS}">O</text>
            <text x="166" y="139" text-anchor="middle" fill="#3730a3" font-size="11" font-weight="700" font-style="italic">r</text>
            <text x="212" y="168" fill="#0e7490" font-size="12" font-weight="700" font-style="italic">ds</text>
            <text x="174" y="168" text-anchor="middle" fill="#312e81" font-size="11.5" font-weight="700">dθ</text>
            <rect x="30" y="252" width="248" height="56" rx="8" fill="#ffffff" stroke="#c7d2fe" />
            <text x="154" y="274" text-anchor="middle" fill="#1e1b4b" font-size="12.5" font-weight="700" font-family="${FONT_MONO}">dθ = ds / r   (rad)</text>
            <text x="154" y="294" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600" font-family="${FONT_SANS}">Full Circle = 2π rad • [M⁰L⁰T⁰]</text>

            <!-- Right Card -->
            <rect x="310" y="44" width="272" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="326" y="56" width="144" height="22" rx="11" fill="#cffafe" stroke="#22d3ee" />
            <text x="398" y="71" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">SOLID ANGLE (dΩ)</text>
            <circle cx="430" cy="164" r="68" fill="#e0f2fe" fill-opacity="0.45" stroke="#64748b" stroke-width="1.5" />
            <ellipse cx="430" cy="164" rx="68" ry="18" fill="none" stroke="#94a3b8" stroke-dasharray="4 4" />
            <path d="M 430 164 L 478 116 Q 507 146 490 192 Z" fill="url(#xi11-fs1-cone)" stroke="#0284c7" stroke-width="1.7" />
            <ellipse cx="484" cy="154" rx="12" ry="23" transform="rotate(-18 484 154)" fill="#06b6d4" fill-opacity="0.35" stroke="#0891b2" stroke-width="2.2" />
            <circle cx="430" cy="164" r="3.5" fill="#0f172a" />
            <text x="420" y="168" text-anchor="end" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_SANS}">O</text>
            <text x="456" y="133" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700" font-style="italic">r</text>
            <text x="504" y="156" fill="#0e7490" font-size="12" font-weight="700" font-style="italic">dA</text>
            <text x="466" y="163" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700">dΩ</text>
            <rect x="322" y="252" width="248" height="56" rx="8" fill="#ffffff" stroke="#a5f3fc" />
            <text x="446" y="274" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="700" font-family="${FONT_MONO}">dΩ = dA / r²   (sr)</text>
            <text x="446" y="294" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600" font-family="${FONT_SANS}">Full Sphere = 4π sr • [M⁰L⁰T⁰]</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs1-g2',
        title: 'Dimensional Analysis Workflow: Unit Conversion & Deducing Relations',
        examFrequency: 'Most Repeated CBSE Derivation Pattern (3 Marks)',
        keyTakeaway:
          'Write $Q = k X^a Y^b Z^c$, equate exponents of $M, L, T$ via Homogeneity, and remember dimensions cannot deduce pure constants like $\\frac{1}{2}$ or $2\\pi$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Dimensional analysis workflow for unit conversion and relation deduction">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Two Core Applications of Dimensional Analysis</text>

            <!-- Left Workflow: Unit Conversion -->
            <rect x="18" y="44" width="272" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="32" y="56" width="244" height="26" rx="8" fill="#4f46e5" />
            <text x="154" y="73" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="${FONT_SANS}">1. SYSTEM UNIT CONVERSION</text>

            <rect x="36" y="92" width="236" height="34" rx="7" fill="#ffffff" stroke="#c7d2fe" />
            <text x="154" y="113" text-anchor="middle" fill="#1e1b4b" font-size="11.5" font-weight="700" font-family="${FONT_MONO}">n₁[M₁ᵃL₁ᵇT₁ᶜ] = n₂[M₂ᵃL₂ᵇT₂ᶜ]</text>

            <path d="M 154 126 L 154 141" stroke="#4f46e5" stroke-width="2" />
            <polygon points="154,145 149,138 159,138" fill="#4f46e5" />

            <rect x="36" y="147" width="236" height="44" rx="7" fill="#eef2ff" stroke="#818cf8" />
            <text x="154" y="166" text-anchor="middle" fill="#312e81" font-size="11" font-weight="700" font-family="${FONT_MONO}">n₂ = n₁(M₁/M₂)ᵃ(L₁/L₂)ᵇ(T₁/T₂)ᶜ</text>
            <text x="154" y="182" text-anchor="middle" fill="#4338ca" font-size="10" font-weight="600" font-family="${FONT_SANS}">Invert numerator only if u₁/u₂ flipped!</text>

            <rect x="36" y="202" width="236" height="50" rx="7" fill="#ffffff" stroke="#cbd5e1" />
            <text x="154" y="222" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_MONO}">1 N = 10⁵ dyne</text>
            <text x="154" y="240" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_MONO}">1 J = 10⁷ erg</text>

            <!-- Right Workflow: Deducing Formulas -->
            <rect x="310" y="44" width="272" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="324" y="56" width="244" height="26" rx="8" fill="#0891b2" />
            <text x="446" y="73" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="${FONT_SANS}">2. DEDUCING PHYSICAL LAWS</text>

            <rect x="328" y="92" width="236" height="34" rx="7" fill="#ffffff" stroke="#a5f3fc" />
            <text x="446" y="113" text-anchor="middle" fill="#164e63" font-size="11.5" font-weight="700" font-family="${FONT_MONO}">Step 1: Set Q = k · Xᵃ Yᵇ Zᶜ</text>

            <path d="M 446 126 L 446 141" stroke="#0891b2" stroke-width="2" />
            <polygon points="446,145 441,138 451,138" fill="#0891b2" />

            <rect x="328" y="147" width="236" height="44" rx="7" fill="#ecfeff" stroke="#22d3ee" />
            <text x="446" y="166" text-anchor="middle" fill="#155e75" font-size="11" font-weight="700" font-family="${FONT_MONO}">Step 2: Equate M, L, T Powers</text>
            <text x="446" y="182" text-anchor="middle" fill="#0e7490" font-size="10" font-weight="600" font-family="${FONT_SANS}">Solve simultaneous equations for a, b, c</text>

            <rect x="328" y="202" width="236" height="50" rx="7" fill="#ffffff" stroke="#cbd5e1" />
            <text x="446" y="222" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_MONO}">Pendulum: T = k·l^(½)g^(-½)</text>
            <text x="446" y="240" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_MONO}">Stokes: F = 6π · η r v</text>

            <!-- Bottom Limits Banner -->
            <rect x="18" y="278" width="564" height="46" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3" />
            <text x="300" y="297" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="${FONT_SANS}">Key Limits: Cannot fix dimensionless constants (k, 2π), multi-term sums (ut + ½at²),</text>
            <text x="300" y="313" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="600" font-family="${FONT_SANS}">functions like sin(θ) / eˣ, or &gt;3 mechanical dependencies.</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs1-g3',
        title: 'Significant Figures Visual Cheat Sheet (0.004050) & Arithmetic Rules',
        examFrequency: 'Essential NCERT / NEET Precision Rule',
        keyTakeaway:
          'Leading zeros never count ($0.00$), captive zeros and decimal trailing zeros always count ($4, 0, 5, 0 \\implies 4\\text{ SF}$), and exponents $10^b$ never affect SF count.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Significant figures visual anatomy of 0.004050">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Visual Anatomy of Significant Figures: 0.004050</text>

            <!-- Digit Tiles -->
            <g font-family="${FONT_MONO}" font-weight="800" font-size="24" text-anchor="middle">
              <!-- Leading 0 . 0 0 -->
              <rect x="66" y="54" width="46" height="54" rx="9" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3" />
              <text x="89" y="89" fill="#64748b">0</text>
              <text x="122" y="89" fill="#0f172a">.</text>
              <rect x="134" y="54" width="46" height="54" rx="9" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3" />
              <text x="157" y="89" fill="#64748b">0</text>
              <rect x="188" y="54" width="46" height="54" rx="9" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3" />
              <text x="211" y="89" fill="#64748b">0</text>

              <!-- Significant digits: 4 0 5 0 -->
              <rect x="252" y="54" width="54" height="54" rx="9" fill="#d1fae5" stroke="#10b981" stroke-width="2" />
              <text x="279" y="89" fill="#065f46">4</text>

              <rect x="316" y="54" width="54" height="54" rx="9" fill="#cffafe" stroke="#06b6d4" stroke-width="2" />
              <text x="343" y="89" fill="#155e75">0</text>

              <rect x="380" y="54" width="54" height="54" rx="9" fill="#d1fae5" stroke="#10b981" stroke-width="2" />
              <text x="407" y="89" fill="#065f46">5</text>

              <rect x="444" y="54" width="54" height="54" rx="9" fill="#e0e7ff" stroke="#6366f1" stroke-width="2" />
              <text x="471" y="89" fill="#3730a3">0</text>
            </g>

            <!-- Callout brackets under digits -->
            <path d="M 70 118 L 70 128 L 230 128 L 230 118" fill="none" stroke="#94a3b8" stroke-width="1.8" />
            <text x="150" y="145" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700" font-family="${FONT_SANS}">Leading Zeros: NOT SF</text>

            <path d="M 254 118 L 254 128 L 496 128 L 496 118" fill="none" stroke="#10b981" stroke-width="2" />
            <text x="375" y="145" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="800" font-family="${FONT_SANS}">4 Significant Figures (4, 0, 5, 0)</text>

            <text x="343" y="168" text-anchor="middle" fill="#0e7490" font-size="10" font-weight="700" font-family="${FONT_SANS}">Captive Zero</text>
            <text x="471" y="168" text-anchor="middle" fill="#4338ca" font-size="10" font-weight="700" font-family="${FONT_SANS}">Decimal Trailing Zero</text>

            <!-- Two Rule Comparison Cards -->
            <rect x="24" y="190" width="268" height="128" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="36" y="202" width="244" height="24" rx="6" fill="#e0e7ff" />
            <text x="158" y="218" text-anchor="middle" fill="#312e81" font-size="11" font-weight="700" font-family="${FONT_SANS}">ADDITION / SUBTRACTION (+, −)</text>
            <text x="158" y="244" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_SANS}">Keep Fewest DECIMAL PLACES</text>
            <text x="158" y="268" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" font-family="${FONT_MONO}">9.99 − 0.0099 = 9.9801</text>
            <text x="158" y="294" text-anchor="middle" fill="#059669" font-size="12" font-weight="800" font-family="${FONT_MONO}">Rounded → 9.98 (2 dec. pl.)</text>

            <rect x="308" y="190" width="268" height="128" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="320" y="202" width="244" height="24" rx="6" fill="#cffafe" />
            <text x="442" y="218" text-anchor="middle" fill="#155e75" font-size="11" font-weight="700" font-family="${FONT_SANS}">MULTIPLICATION / DIVISION (×, ÷)</text>
            <text x="442" y="244" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_SANS}">Keep Least SIGNIFICANT FIGURES</text>
            <text x="442" y="268" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" font-family="${FONT_MONO}">5.74 ÷ 1.2 = 4.7833...</text>
            <text x="442" y="294" text-anchor="middle" fill="#059669" font-size="12" font-weight="800" font-family="${FONT_MONO}">Rounded → 4.8 (2 Sig Figs)</text>
          </svg>
        `,
      },
    ],
  },
  2: {
    classLevel: 'XI',
    chapterNum: 2,
    chapterTitle: 'Motion in a Straight Line',
    unitLabel: 'Unit II: Kinematics',
    unitWeightage: 'Unit I–III Combined (23 Marks)',
    formulas: [
      {
        quantity: 'Instantaneous Velocity ($v$)',
        formula: '$v = \\lim_{\\Delta t \\to 0}\\dfrac{\\Delta x}{\\Delta t} = \\dfrac{dx}{dt}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Instantaneous Acceleration ($a$)',
        formula: '$a = \\dfrac{dv}{dt} = \\dfrac{d^2 x}{dt^2} = v\\,\\dfrac{dv}{dx}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-2}]$',
      },
      {
        quantity: 'Displacement from Velocity',
        formula: '$\\Delta x = x(t_2) - x(t_1) = \\int_{t_1}^{t_2} v(t)\\,dt$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Velocity Change from Acceleration',
        formula: '$\\Delta v = v(t_2) - v(t_1) = \\int_{t_1}^{t_2} a(t)\\,dt$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: '1st Kinematic Equation ($a = \\text{const}$)',
        formula: '$v = v_0 + a\\,t$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: '2nd Kinematic Equation ($a = \\text{const}$)',
        formula: '$x - x_0 = v_0\\,t + \\dfrac{1}{2}a\\,t^2$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: '3rd Kinematic Equation ($a = \\text{const}$)',
        formula: '$v^2 = v_0^2 + 2a(x - x_0)$',
        siUnit: '$\\text{m}^2\\cdot\\text{s}^{-2}$',
        dimensions: '$[M^0 L^2 T^{-2}]$',
      },
      {
        quantity: '$n^{\\text{th}}$-Second Displacement ($s_n$)',
        formula: '$s_n = v_0 + \\dfrac{a}{2}(2n - 1)$',
        siUnit: '$\\text{m}$ (implicit $1\\text{ s}$ factor)',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Max Height in Vertical Toss ($H_{\\max}$)',
        formula: '$H_{\\max} = \\dfrac{v_0^2}{2g} \\qquad \\left(t_{\\text{peak}} = \\dfrac{v_0}{g}\\right)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Total Time of Flight ($T$)',
        formula: '$T = t_{\\text{up}} + t_{\\text{down}} = \\dfrac{2v_0}{g}$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
      {
        quantity: 'Stopping Distance ($d_s$, braking)',
        formula: '$d_s = \\dfrac{v_0^2}{2|a|} \\propto v_0^2 \\qquad D_{\\text{tot}} = v_0 t_r + d_s$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Human Reaction Time ($t_r$, Ruler Drop)',
        formula: '$t_r = \\sqrt{\\dfrac{2d}{g}}$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs2-g1',
        title: 'Secant-to-Tangent Limit & x–t Curve Concavity Guide',
        examFrequency: 'CBSE Graph Analysis / JEE Core Concept',
        keyTakeaway:
          'Secant slope gives average velocity $\\Delta x/\\Delta t$; shrinking $\\Delta t \\to 0$ converges to tangent slope $dx/dt$. Upward curvature ($\\smile$) marks $a > 0$; downward curvature ($\\frown$) marks $a < 0$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Secant to tangent limit and x-t concavity visual guide">
            <defs>
              <marker id="xi11-fs2-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Instantaneous Slope Limit &amp; Second-Derivative Concavity</text>

            <!-- Left Panel: Secant to Tangent -->
            <rect x="16" y="42" width="278" height="282" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="30" y="54" width="250" height="22" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="155" y="69" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">SECANT COLLAPSING TO TANGENT</text>
            <line x1="48" y1="248" x2="274" y2="248" stroke="#334155" stroke-width="1.6" marker-end="url(#xi11-fs2-ax1)" />
            <line x1="48" y1="248" x2="48" y2="92" stroke="#334155" stroke-width="1.6" marker-end="url(#xi11-fs2-ax1)" />
            <text x="278" y="252" fill="#334155" font-size="10.5" font-style="italic">t</text>
            <text x="48" y="86" text-anchor="middle" fill="#334155" font-size="10.5" font-style="italic">x</text>
            <path d="M 52 246 Q 130 242 256 106" fill="none" stroke="#4f46e5" stroke-width="2.8" stroke-linecap="round" />
            <line x1="94" y1="254" x2="262" y2="112" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3" />
            <line x1="72" y1="249" x2="242" y2="174" stroke="#0891b2" stroke-width="2.5" />
            <circle cx="144" cy="217" r="4.5" fill="#0891b2" stroke="#ffffff" stroke-width="1.5" />
            <circle cx="236" cy="134" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.4" />
            <text x="136" y="207" text-anchor="end" fill="#0e7490" font-size="10" font-weight="700">P₁(t₀)</text>
            <text x="228" y="124" text-anchor="end" fill="#b45309" font-size="10" font-weight="700">P₂(t₀+Δt)</text>
            <rect x="30" y="266" width="250" height="46" rx="8" fill="#ffffff" stroke="#a5f3fc" />
            <text x="155" y="285" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_MONO}">v = lim(Δt→0) Δx/Δt = dx/dt</text>
            <text x="155" y="302" text-anchor="middle" fill="#475569" font-size="10" font-weight="600" font-family="${FONT_SANS}">Inst. Speed ALWAYS equals |dx/dt|</text>

            <!-- Right Panel: Concavity Sign Rule -->
            <rect x="306" y="42" width="278" height="282" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="320" y="54" width="250" height="22" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="445" y="69" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">CONCAVITY &amp; ACCELERATION SIGN</text>

            <rect x="322" y="88" width="246" height="106" rx="10" fill="#ffffff" stroke="#a7f3d0" />
            <text x="334" y="106" fill="#065f46" font-size="10.5" font-weight="800" font-family="${FONT_SANS}">Concave Upward (a &gt; 0): slope rises</text>
            <line x1="344" y1="176" x2="436" y2="176" stroke="#64748b" stroke-width="1.3" />
            <line x1="344" y1="176" x2="344" y2="120" stroke="#64748b" stroke-width="1.3" />
            <path d="M 350 172 Q 394 168 426 122" fill="none" stroke="#10b981" stroke-width="2.6" />
            <text x="454" y="146" fill="#047857" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">d²x/dt² &gt; 0</text>
            <text x="454" y="164" fill="#475569" font-size="10" font-weight="600">Speeds up if v &gt; 0</text>

            <rect x="322" y="204" width="246" height="108" rx="10" fill="#ffffff" stroke="#fecdd3" />
            <text x="334" y="222" fill="#9f1239" font-size="10.5" font-weight="800" font-family="${FONT_SANS}">Concave Downward (a &lt; 0): slope drops</text>
            <line x1="344" y1="294" x2="436" y2="294" stroke="#64748b" stroke-width="1.3" />
            <line x1="344" y1="294" x2="344" y2="238" stroke="#64748b" stroke-width="1.3" />
            <path d="M 350 290 Q 378 238 428 244" fill="none" stroke="#f43f5e" stroke-width="2.6" />
            <text x="454" y="262" fill="#be123c" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">d²x/dt² &lt; 0</text>
            <text x="454" y="280" fill="#475569" font-size="10" font-weight="600">v·a &gt; 0 speeds up!</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs2-g2',
        title: 'Vertical Projection Triple-Graph Stack (y–t, v–t & a–t)',
        examFrequency: 'Most Asked CBSE 3-Mark Graph Question',
        keyTakeaway:
          'While $v(t)$ linearly crosses zero at peak $t = v_0/g$, acceleration $a = -g$ never becomes zero at the apex; area of $+v$ triangle equals max height $H_{\\max} = v_0^2/(2g)$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Triple aligned y-t, v-t, and a-t graphs for vertical free fall">
            <defs>
              <marker id="xi11-fs2-ax2" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
                <polygon points="0,0 6,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Aligned y–t, v–t, and a–t Graphs (Vertical Toss)</text>

            <!-- Time alignment vertical dashed lines -->
            <line x1="295" y1="36" x2="295" y2="318" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.2" />
            <line x1="485" y1="36" x2="485" y2="318" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.2" />

            <!-- Top: y(t) -->
            <rect x="24" y="34" width="552" height="90" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="38" y="54" fill="#4f46e5" font-size="11" font-weight="800" font-family="${FONT_SANS}">y (m)</text>
            <line x1="105" y1="110" x2="535" y2="110" stroke="#475569" stroke-width="1.4" marker-end="url(#xi11-fs2-ax2)" />
            <line x1="105" y1="114" x2="105" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#xi11-fs2-ax2)" />
            <path d="M 105 110 Q 295 -10 485 110" fill="none" stroke="#4f46e5" stroke-width="2.6" />
            <circle cx="295" cy="50" r="4" fill="#4f46e5" />
            <text x="308" y="53" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">H_max = v₀²/(2g)</text>

            <!-- Middle: v(t) -->
            <rect x="24" y="132" width="552" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="38" y="152" fill="#0891b2" font-size="11" font-weight="800" font-family="${FONT_SANS}">v (m/s)</text>
            <line x1="105" y1="180" x2="535" y2="180" stroke="#475569" stroke-width="1.4" marker-end="url(#xi11-fs2-ax2)" />
            <line x1="105" y1="220" x2="105" y2="140" stroke="#475569" stroke-width="1.4" marker-end="url(#xi11-fs2-ax2)" />
            <line x1="105" y1="146" x2="485" y2="214" stroke="#0891b2" stroke-width="2.6" />
            <circle cx="295" cy="180" r="4" fill="#d97706" />
            <text x="95" y="150" text-anchor="end" fill="#0e7490" font-size="10" font-weight="700">+v₀</text>
            <text x="95" y="216" text-anchor="end" fill="#be123c" font-size="10" font-weight="700">−v₀</text>
            <text x="306" y="172" fill="#b45309" font-size="10" font-weight="700">Peak: v = 0</text>

            <!-- Bottom: a(t) -->
            <rect x="24" y="236" width="552" height="90" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="38" y="256" fill="#e11d48" font-size="11" font-weight="800" font-family="${FONT_SANS}">a (m/s²)</text>
            <line x1="105" y1="258" x2="535" y2="258" stroke="#475569" stroke-width="1.4" marker-end="url(#xi11-fs2-ax2)" />
            <line x1="105" y1="314" x2="105" y2="242" stroke="#475569" stroke-width="1.4" marker-end="url(#xi11-fs2-ax2)" />
            <line x1="105" y1="292" x2="485" y2="292" stroke="#f43f5e" stroke-width="2.6" />
            <text x="95" y="296" text-anchor="end" fill="#be123c" font-size="10" font-weight="700">−g</text>
            <text x="295" y="314" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700" font-family="${FONT_MONO}">t = v₀/g</text>
            <text x="485" y="314" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700" font-family="${FONT_MONO}">T = 2v₀/g</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs2-g3',
        title: 'Calculus Kinematics Map (Slope d/dt Forward ↔ Signed Area ∫dt Backward)',
        examFrequency: 'Essential Variable-Acceleration JEE/NEET Map',
        keyTakeaway:
          'Differentiate forward ($x \\to v \\to a$) using tangent slopes; integrate signed areas backward ($a \\to \\Delta v \\to \\Delta x$); and use $v\\,dv = a\\,dx$ whenever acceleration depends on $x$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Calculus kinematics map linking position velocity and acceleration via derivatives and integrals">
            <defs>
              <marker id="xi11-fs2-arr-ind" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#4f46e5" />
              </marker>
              <marker id="xi11-fs2-arr-cyan" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#0891b2" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Calculus Bridge Across Position, Velocity &amp; Acceleration</text>

            <!-- Top Labels: Differentiation -->
            <rect x="136" y="54" width="110" height="24" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="191" y="70" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">Slope: d / dt</text>
            <rect x="354" y="54" width="110" height="24" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="409" y="70" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">Slope: d / dt</text>

            <!-- Top Arrows -->
            <path d="M 134 114 Q 191 80 248 114" fill="none" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#xi11-fs2-arr-ind)" />
            <path d="M 352 114 Q 409 80 466 114" fill="none" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#xi11-fs2-arr-ind)" />

            <!-- 3 Core Variable Nodes -->
            <rect x="36" y="116" width="118" height="72" rx="12" fill="#f8fafc" stroke="#6366f1" stroke-width="2" />
            <text x="95" y="144" text-anchor="middle" fill="#1e1b4b" font-size="15" font-weight="800" font-family="${FONT_SANS}">Position x(t)</text>
            <text x="95" y="166" text-anchor="middle" fill="#475569" font-size="11" font-family="${FONT_MONO}">[M⁰ L¹ T⁰] • m</text>

            <rect x="241" y="116" width="118" height="72" rx="12" fill="#ecfeff" stroke="#0891b2" stroke-width="2" />
            <text x="300" y="144" text-anchor="middle" fill="#164e63" font-size="15" font-weight="800" font-family="${FONT_SANS}">Velocity v(t)</text>
            <text x="300" y="166" text-anchor="middle" fill="#0e7490" font-size="11" font-family="${FONT_MONO}">[M⁰ L¹ T⁻¹] • m/s</text>

            <rect x="446" y="116" width="118" height="72" rx="12" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
            <text x="505" y="144" text-anchor="middle" fill="#881337" font-size="15" font-weight="800" font-family="${FONT_SANS}">Accel. a(t)</text>
            <text x="505" y="166" text-anchor="middle" fill="#be123c" font-size="11" font-family="${FONT_MONO}">[M⁰ L¹ T⁻²] • m/s²</text>

            <!-- Bottom Arrows: Integration -->
            <path d="M 466 190 Q 409 224 352 190" fill="none" stroke="#0891b2" stroke-width="2.4" marker-end="url(#xi11-fs2-arr-cyan)" />
            <path d="M 248 190 Q 191 224 134 190" fill="none" stroke="#0891b2" stroke-width="2.4" marker-end="url(#xi11-fs2-arr-cyan)" />

            <rect x="352" y="218" width="114" height="24" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="409" y="234" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">Area: ∫ a dt = Δv</text>
            <rect x="134" y="218" width="114" height="24" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="191" y="234" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">Area: ∫ v dt = Δx</text>

            <!-- Bottom Chain-Rule & Distance Banner -->
            <rect x="28" y="262" width="544" height="60" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3" />
            <text x="300" y="283" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800" font-family="${FONT_MONO}">Time-Elimination Chain Rule:   a(x) = v (dv/dx)   ⇒   ∫ v dv = ∫ a(x) dx</text>
            <text x="300" y="305" text-anchor="middle" fill="#b45309" font-size="10.8" font-weight="600" font-family="${FONT_SANS}">Signed Area = Net Displacement (Δx)   •   Absolute Unsigned Area = Total Path Length</text>
          </svg>
        `,
      },
    ],
  },
  3: {
    classLevel: 'XI',
    chapterNum: 3,
    chapterTitle: 'Motion in a Plane',
    unitLabel: 'Unit II: Kinematics (Vectors & Projectile)',
    unitWeightage: 'Unit I–III Combined (23 Marks)',
    formulas: [
      {
        quantity: 'Vector Resultant Magnitude ($|\\vec{A} + \\vec{B}|$)',
        formula: '$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$',
        siUnit: 'Same unit as $\\vec{A}, \\vec{B}$',
        dimensions: 'Same as $[A], [B]$',
      },
      {
        quantity: 'Resultant Direction Angle ($\\alpha$)',
        formula: '$\\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}$',
        siUnit: '$\\text{rad}$ or degree',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Rectangular Vector Components',
        formula: '$\\vec{A} = A_x\\hat{i} + A_y\\hat{j}, \\quad A_x = A\\cos\\theta, \\; A_y = A\\sin\\theta$',
        siUnit: 'Same unit as $\\vec{A}$',
        dimensions: 'Same as $[A]$',
      },
      {
        quantity: '2D Instantaneous Velocity & Acceleration',
        formula: '$\\vec{v} = \\dfrac{d\\vec{r}}{dt} = v_x\\hat{i} + v_y\\hat{j}, \\qquad \\vec{a} = \\dfrac{d\\vec{v}}{dt} = a_x\\hat{i} + a_y\\hat{j}$',
        siUnit: '$\\text{m s}^{-1} \\; / \\; \\text{m s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-1}] \\; / \\; [M^0 L^1 T^{-2}]$',
      },
      {
        quantity: 'Projectile Equation of Path (Parabola)',
        formula: '$y = (\\tan\\theta_0)\\,x - \\dfrac{g}{2v_0^2\\cos^2\\theta_0}\\,x^2 = x\\tan\\theta_0\\left(1 - \\dfrac{x}{R}\\right)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Projectile Time of Flight ($T_f$)',
        formula: '$T_f = \\dfrac{2v_0\\sin\\theta_0}{g} = 2\\,t_{\\text{ascent}}$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
      {
        quantity: 'Projectile Maximum Height ($H_m$)',
        formula: '$H_m = \\dfrac{v_0^2\\sin^2\\theta_0}{2g}$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Horizontal Range ($R$ & $R_{\\max}$)',
        formula: '$R = \\dfrac{v_0^2\\sin 2\\theta_0}{g}, \\qquad R_{\\max} = \\dfrac{v_0^2}{g} \\; (\\theta_0 = 45^\\circ)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Range–Height Identity',
        formula: '$R\\tan\\theta_0 = 4\\,H_m \\qquad (R = H_m \\iff \\tan\\theta_0 = 4)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Horizontal Cliff Launch (Height $h$)',
        formula: '$T = \\sqrt{\\dfrac{2h}{g}}, \\qquad R = u\\sqrt{\\dfrac{2h}{g}}, \\qquad v = \\sqrt{u^2 + 2gh}$',
        siUnit: '$\\text{s}, \\; \\text{m}, \\; \\text{m s}^{-1}$',
        dimensions: '$[T^1], \\; [L^1], \\; [L^1 T^{-1}]$',
      },
      {
        quantity: 'Angular Speed ($\\omega$)',
        formula: '$\\omega = \\dfrac{\\Delta\\theta}{\\Delta t} = \\dfrac{2\\pi}{T} = 2\\pi\\nu$',
        siUnit: '$\\text{rad s}^{-1}$',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'Linear–Angular Speed Relation',
        formula: '$v = \\omega\\,R$',
        siUnit: '$\\text{m s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Centripetal Acceleration ($a_c$, radially inward)',
        formula: '$a_c = \\dfrac{v^2}{R} = \\omega^2 R = 4\\pi^2\\nu^2 R$',
        siUnit: '$\\text{m s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-2}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs3-g1',
        title: 'Parallelogram Law of Vector Addition & Rectangular Resolution',
        examFrequency: 'CBSE Core Vector Derivation (2–3 Marks)',
        keyTakeaway:
          'Main parallelogram diagonal gives $\\vec{R} = \\vec{A} + \\vec{B}$ with $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$, while rectangular drop-lines yield $R_x = A + B\\cos\\theta$ and $R_y = B\\sin\\theta$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Parallelogram law and rectangular vector resolution diagram">
            <defs>
              <marker id="xi11-fs3-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#4f46e5" />
              </marker>
              <marker id="xi11-fs3-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#0891b2" />
              </marker>
              <marker id="xi11-fs3-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#059669" />
              </marker>
              <marker id="xi11-fs3-ax" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
                <polygon points="0,0 6,2.5 0,5" fill="#64748b" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Parallelogram Law &amp; Orthogonal Resolution (A + B)</text>

            <!-- Axes -->
            <line x1="65" y1="242" x2="548" y2="242" stroke="#64748b" stroke-width="1.5" marker-end="url(#xi11-fs3-ax)" />
            <line x1="85" y1="262" x2="85" y2="48" stroke="#64748b" stroke-width="1.5" marker-end="url(#xi11-fs3-ax)" />
            <text x="556" y="246" fill="#475569" font-size="11" font-style="italic">x</text>
            <text x="85" y="42" text-anchor="middle" fill="#475569" font-size="11" font-style="italic">y</text>

            <!-- Parallelogram: O(85,242), P(300,242), Q(168,108), S(383,108) -->
            <polygon points="85,242 300,242 383,108 168,108" fill="#ecfdf5" fill-opacity="0.55" />
            <line x1="300" y1="242" x2="383" y2="108" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.5" />
            <line x1="168" y1="108" x2="383" y2="108" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.5" />

            <!-- Drop-line SN onto extended horizontal axis -->
            <line x1="383" y1="108" x2="383" y2="242" stroke="#0891b2" stroke-dasharray="4 3" stroke-width="1.5" />
            <rect x="373" y="232" width="10" height="10" fill="none" stroke="#0891b2" stroke-width="1.2" />

            <!-- Vectors A, B, R -->
            <line x1="85" y1="242" x2="296" y2="242" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#xi11-fs3-a)" />
            <text x="192" y="262" text-anchor="middle" fill="#312e81" font-size="13" font-weight="800" font-style="italic">A</text>

            <line x1="85" y1="242" x2="165" y2="112" stroke="#0891b2" stroke-width="3.2" marker-end="url(#xi11-fs3-b)" />
            <text x="108" y="168" fill="#0e7490" font-size="13" font-weight="800" font-style="italic">B</text>

            <line x1="85" y1="242" x2="380" y2="110" stroke="#059669" stroke-width="3.4" marker-end="url(#xi11-fs3-r)" />
            <rect x="208" y="142" width="96" height="22" rx="7" fill="#d1fae5" stroke="#10b981" />
            <text x="256" y="157" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="800">R = A + B</text>

            <!-- Angle Arcs -->
            <path d="M 122 242 A 37 37 0 0 0 105 210" fill="none" stroke="#d97706" stroke-width="1.8" />
            <text x="126" y="218" fill="#b45309" font-size="11" font-weight="700">θ</text>
            <path d="M 142 242 A 57 57 0 0 0 137 219" fill="none" stroke="#059669" stroke-width="1.6" />
            <text x="150" y="233" fill="#065f46" font-size="11" font-weight="700">α</text>

            <!-- Projection Labels -->
            <text x="342" y="259" text-anchor="middle" fill="#0e7490" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">B cosθ</text>
            <text x="415" y="180" fill="#0e7490" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">B sinθ</text>

            <rect x="44" y="278" width="512" height="46" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="300" y="297" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800" font-family="${FONT_MONO}">R = √(A² + B² + 2AB cosθ)     •     tan α = (B sinθ) / (A + B cosθ)</text>
            <text x="300" y="315" text-anchor="middle" fill="#475569" font-size="10.2" font-weight="600" font-family="${FONT_SANS}">ON = A + B cosθ = Rx   |   SN = B sinθ = Ry</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs3-g2',
        title: 'Oblique Projectile Anatomy & Complementary Angles Symmetry',
        examFrequency: 'Highest-Yield CBSE / JEE / NEET Projectile Visual',
        keyTakeaway:
          'Horizontal speed $v_x = v_0\\cos\\theta_0$ never changes; at apex $v_y = 0$ leaving $\\vec{v} \\perp \\vec{g}$. Complementary launches ($30^\\circ$ & $60^\\circ$) always share the same range $R$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Projectile parabola showing apex velocity vectors and complementary 30 degree and 60 degree launches">
            <defs>
              <marker id="xi11-fs3-p-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
              <marker id="xi11-fs3-p-vx" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#059669" />
              </marker>
              <marker id="xi11-fs3-p-g" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Parabolic Trajectory &amp; Complementary Launch Symmetry</text>

            <!-- Axes -->
            <line x1="60" y1="258" x2="546" y2="258" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs3-p-ax)" />
            <line x1="60" y1="258" x2="60" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs3-p-ax)" />
            <text x="556" y="262" fill="#334155" font-size="11" font-style="italic">x</text>
            <text x="60" y="37" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">y</text>

            <!-- 60 degree steep dashed complementary curve landing at R(470, 258) -->
            <path d="M 60 258 Q 265 -80 470 258" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6 4" />
            <text x="265" y="70" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">60° Steep (Same Range R)</text>

            <!-- 30 degree primary solid curve landing at R(470, 258) -->
            <path d="M 60 258 Q 265 92 470 258" fill="none" stroke="#4f46e5" stroke-width="3.2" />
            <text x="392" y="192" fill="#3730a3" font-size="10.5" font-weight="700">30° Shallow</text>

            <!-- Apex marker on 30° curve at (265, 175) -->
            <line x1="265" y1="175" x2="265" y2="258" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3" />
            <circle cx="265" cy="175" r="4.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.5" />
            <line x1="265" y1="175" x2="328" y2="175" stroke="#059669" stroke-width="2.4" marker-end="url(#xi11-fs3-p-vx)" />
            <line x1="265" y1="175" x2="265" y2="218" stroke="#e11d48" stroke-width="2.2" marker-end="url(#xi11-fs3-p-g)" />
            <rect x="255" y="175" width="9" height="9" fill="none" stroke="#475569" stroke-width="1.1" />
            <text x="333" y="178" fill="#065f46" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">v = v₀cosθ (vy=0)</text>
            <text x="274" y="218" fill="#be123c" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">g↓ (v⊥g)</text>

            <!-- Launch Angle & Range Tick -->
            <circle cx="470" cy="258" r="4.5" fill="#0891b2" />
            <text x="470" y="275" text-anchor="middle" fill="#0e7490" font-size="11" font-weight="800" font-family="${FONT_MONO}">R (30° = 60°)</text>

            <rect x="44" y="286" width="512" height="40" rx="10" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="303" text-anchor="middle" fill="#312e81" font-size="11" font-weight="700" font-family="${FONT_MONO}">R = v₀² sin(2θ₀) / g   |   Max R at θ₀ = 45°   |   R tanθ₀ = 4 H_m</text>
            <text x="300" y="319" text-anchor="middle" fill="#4338ca" font-size="10" font-weight="600" font-family="${FONT_SANS}">At peak: speed = v₀cosθ₀ ≠ 0, horizontal vx remains uniform throughout flight</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs3-g3',
        title: 'Uniform Circular Motion & Centripetal Acceleration Vector Triangle',
        examFrequency: 'CBSE 3-Mark Vector Derivation Visual',
        keyTakeaway:
          'Isosceles $\\triangle CPP\'$ matches velocity triangle ($\\vec{v}_1, \\vec{v}_2, \\Delta\\vec{v}$), giving $|\\Delta\\vec{v}|/v = |\\Delta\\vec{r}|/R \\implies a_c = v^2/R = \\omega^2 R$ directed strictly radially inward.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Centripetal acceleration vector derivation with circle and velocity triangle">
            <defs>
              <marker id="xi11-fs3-c-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
              </marker>
              <marker id="xi11-fs3-c-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#0891b2" />
              </marker>
              <marker id="xi11-fs3-c-dv" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#e11d48" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Centripetal Acceleration via Similar Vector Triangles</text>

            <!-- Left Card: Circle -->
            <rect x="18" y="42" width="276" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="32" y="54" width="196" height="22" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="130" y="69" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">ORBIT PATH: Δr &amp; TANGENTS</text>
            <circle cx="152" cy="182" r="76" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.5" />
            <path d="M 206 128 A 76 76 0 0 0 119 114" fill="none" stroke="#4f46e5" stroke-width="2.5" />
            <line x1="152" y1="182" x2="205" y2="129" stroke="#4f46e5" stroke-width="2" marker-end="url(#xi11-fs3-c-r)" />
            <line x1="152" y1="182" x2="120" y2="115" stroke="#4f46e5" stroke-width="2" marker-end="url(#xi11-fs3-c-r)" />
            <line x1="206" y1="128" x2="165" y2="87" stroke="#0891b2" stroke-width="2.6" marker-end="url(#xi11-fs3-c-v)" />
            <line x1="119" y1="114" x2="64" y2="140" stroke="#0891b2" stroke-width="2.6" marker-end="url(#xi11-fs3-c-v)" />
            <line x1="206" y1="128" x2="178" y2="156" stroke="#e11d48" stroke-width="2.3" marker-end="url(#xi11-fs3-c-dv)" />
            <circle cx="152" cy="182" r="3.5" fill="#0f172a" />
            <text x="152" y="198" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Centre C</text>
            <text x="190" y="99" fill="#0e7490" font-size="11.5" font-weight="700" font-style="italic">v₁</text>
            <text x="76" y="122" fill="#0e7490" font-size="11.5" font-weight="700" font-style="italic">v₂</text>
            <text x="192" y="166" fill="#be123c" font-size="11" font-weight="800">a_c</text>
            <text x="156" y="294" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">|v₁| = |v₂| = v,  speed constant</text>

            <!-- Right Card: Similar Velocity Triangle -->
            <rect x="306" y="42" width="276" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="320" y="54" width="212" height="22" rx="8" fill="#ffe4e6" stroke="#fb7185" />
            <text x="426" y="69" text-anchor="middle" fill="#9f1239" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">VELOCITY DIFFERENCE TRIANGLE</text>
            <line x1="486" y1="112" x2="372" y2="128" stroke="#0891b2" stroke-width="2.6" marker-end="url(#xi11-fs3-c-v)" />
            <line x1="486" y1="112" x2="404" y2="206" stroke="#0891b2" stroke-width="2.6" marker-end="url(#xi11-fs3-c-v)" />
            <line x1="372" y1="128" x2="402" y2="203" stroke="#e11d48" stroke-width="2.8" marker-end="url(#xi11-fs3-c-dv)" />
            <circle cx="486" cy="112" r="3.5" fill="#0f172a" />
            <text x="428" y="110" fill="#0e7490" font-size="12" font-weight="700" font-style="italic">v₁</text>
            <text x="462" y="172" fill="#0e7490" font-size="12" font-weight="700" font-style="italic">v₂</text>
            <text x="356" y="174" fill="#be123c" font-size="11.5" font-weight="800">Δv</text>
            <text x="444" y="138" fill="#b45309" font-size="10.5" font-weight="700">Δθ</text>
            <rect x="322" y="232" width="244" height="70" rx="9" fill="#ffffff" stroke="#fecdd3" />
            <text x="444" y="254" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800" font-family="${FONT_MONO}">a_c = v²/R = ω²R = 4π²ν²R</text>
            <text x="444" y="274" text-anchor="middle" fill="#be123c" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">Direction always radially inward</text>
            <text x="444" y="291" text-anchor="middle" fill="#475569" font-size="10" font-family="${FONT_SANS}">Vector a_c rotates (not constant!)</text>
          </svg>
        `,
      },
    ],
  },
  4: {
    classLevel: 'XI',
    chapterNum: 4,
    chapterTitle: 'Laws of Motion',
    unitLabel: 'Unit III: Laws of Motion',
    unitWeightage: 'Unit I–III Combined (23 Marks)',
    formulas: [
      {
        quantity: 'Linear Momentum ($\\vec{p}$)',
        formula: '$\\vec{p} = m\\vec{v}$',
        siUnit: '$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$ ($\\text{N}\\cdot\\text{s}$)',
        dimensions: '$[M^1 L^1 T^{-1}]$',
      },
      {
        quantity: "Newton's Second Law ($\\vec{F}_{\\text{net}}$)",
        formula: '$\\vec{F}_{\\text{net}} = \\dfrac{d\\vec{p}}{dt} = m\\vec{a}$',
        siUnit: '$\\text{N}$ ($\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$)',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Impulse ($\\vec{J}$)',
        formula: '$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\,\\Delta t = \\Delta\\vec{p}$',
        siUnit: '$\\text{N}\\cdot\\text{s}$',
        dimensions: '$[M^1 L^1 T^{-1}]$',
      },
      {
        quantity: 'Gun Recoil Velocity ($\\vec{v}_g$)',
        formula: '$\\vec{v}_g = -\\dfrac{m_b}{M_g}\\vec{v}_b \\qquad (\\vec{P}_{\\text{tot}} = \\text{const})$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Apparent Weight in Lift ($N$)',
        formula: '$N = m(g + a)\\text{ (up accel)}, \\quad N = m(g - a)\\text{ (down)}$',
        siUnit: '$\\text{N}$',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Atwood Pulley Acceleration & Tension',
        formula: '$a = \\dfrac{m_2 - m_1}{m_1 + m_2}g, \\qquad T = \\dfrac{2m_1 m_2}{m_1 + m_2}g$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-2}, \\; \\text{N}$',
        dimensions: '$[L^1 T^{-2}], \\; [M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Limiting Static Friction ($f_{s,\\max}$)',
        formula: '$f_s \\le f_{s,\\max} = \\mu_s N \\; (\\text{self-adjusting below peak})$',
        siUnit: '$\\text{N}$',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Kinetic Friction ($f_k$)',
        formula: '$f_k = \\mu_k N \\qquad (\\mu_k < \\mu_s)$',
        siUnit: '$\\text{N}$',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Coefficient of Friction ($\\mu_s, \\mu_k$)',
        formula: '$\\mu = \\dfrac{f}{N}$',
        siUnit: 'Unitless scalar',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Angle of Friction ($\\lambda$) / Repose ($\\theta_r$)',
        formula: '$\\tan\\lambda = \\tan\\theta_r = \\mu_s$',
        siUnit: '$\\text{rad}$ or degree',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Flat Level Turn Max Safe Speed',
        formula: '$v_{\\max} = \\sqrt{\\mu_s R\\,g}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Banked Road Optimum Speed ($v_0$)',
        formula: '$v_0 = \\sqrt{R\\,g\\tan\\theta} \\quad (f_s = 0,\\text{ zero wear})$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Banked Road Max Safe Speed ($v_{\\max}$)',
        formula: '$v_{\\max} = \\sqrt{R\\,g\\left(\\dfrac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs4-g1',
        title: 'Friction Force vs Applied Pull (Static Ramp → Limiting Peak → Kinetic Plateau)',
        examFrequency: 'Most Repeated CBSE 2-Mark Friction Graph',
        keyTakeaway:
          'Before slip begins ($F_{\\text{app}} < f_{s,\\max}$), static friction rises along the $45^\\circ$ line $f_s = F_{\\text{app}}$; after slip, kinetic friction drops cleanly to constant $f_k = \\mu_k N < f_{s,\\max}$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Friction force versus applied force graph showing static, limiting, and kinetic regions">
            <defs>
              <marker id="xi11-fs4-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Friction Response Curve: Static Lock → Breakaway → Kinetic</text>

            <!-- Shaded Regimes -->
            <rect x="85" y="58" width="195" height="202" fill="#eef2ff" fill-opacity="0.45" />
            <rect x="280" y="58" width="265" height="202" fill="#ecfeff" fill-opacity="0.45" />
            <text x="182" y="78" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800">STATIC REGION (f_s = F_app)</text>
            <text x="412" y="78" text-anchor="middle" fill="#155e75" font-size="11" font-weight="800">KINETIC REGION (Sliding)</text>

            <!-- Axes -->
            <line x1="85" y1="260" x2="555" y2="260" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs4-ax1)" />
            <line x1="85" y1="260" x2="85" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs4-ax1)" />
            <text x="562" y="264" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">F_app</text>
            <text x="85" y="38" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">f</text>

            <!-- Curve: 45 deg up to Peak(280, 102), drop to Kinetic(280, 146) -> (525, 146) -->
            <polyline points="85,260 280,102 280,146 525,146" fill="none" stroke="#e11d48" stroke-width="3.2" stroke-linejoin="round" />

            <!-- Reference Lines & Dots -->
            <line x1="85" y1="102" x2="280" y2="102" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.3" />
            <line x1="85" y1="146" x2="280" y2="146" stroke="#0891b2" stroke-dasharray="4 3" stroke-width="1.3" />
            <line x1="280" y1="102" x2="280" y2="260" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3" />

            <circle cx="280" cy="102" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5" />
            <text x="292" y="102" fill="#b45309" font-size="11" font-weight="800" font-family="${FONT_MONO}">Peak: f_s,max = μ_s N</text>
            <text x="76" y="106" text-anchor="end" fill="#b45309" font-size="10.5" font-weight="700">μ_s N</text>
            <text x="76" y="150" text-anchor="end" fill="#0e7490" font-size="10.5" font-weight="700">μ_k N</text>
            <text x="415" y="138" text-anchor="middle" fill="#be123c" font-size="11" font-weight="800" font-family="${FONT_MONO}">f_k = μ_k N (const &lt; μ_s N)</text>
            <text x="148" y="232" fill="#4f46e5" font-size="10.5" font-weight="700">45° (Slope = 1)</text>

            <rect x="65" y="284" width="470" height="40" rx="8" fill="#fffbeb" stroke="#f59e0b" />
            <text x="300" y="302" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="${FONT_SANS}">Never assume f_s = μ_s N unless the block is at impending motion!</text>
            <text x="300" y="317" text-anchor="middle" fill="#b45309" font-size="10" font-weight="600" font-family="${FONT_MONO}">At rest for F_app &lt; μ_s N:  actual friction f_s = F_app</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs4-g2',
        title: 'Complete Banked Circular Curve Free-Body Diagram',
        examFrequency: 'CBSE 5-Mark Classic Derivation Diagram',
        keyTakeaway:
          'Resolving vertically gives $N\\cos\\theta = mg + f_s\\sin\\theta$; radially inward gives $N\\sin\\theta + f_s\\cos\\theta = mv^2/R$. Divide the two to derive $v_{\\max}$ directly.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Complete free body diagram on banked circular road">
            <defs>
              <marker id="xi11-fs4-n" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#0891b2" />
              </marker>
              <marker id="xi11-fs4-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#e11d48" />
              </marker>
              <marker id="xi11-fs4-g" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#475569" />
              </marker>
              <marker id="xi11-fs4-c" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0,0 8,3 0,6" fill="#059669" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Banked Curve FBD (High-Speed Turn v &gt; v₀)</text>

            <polygon points="85,264 505,264 505,72" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8" />
            <text x="150" y="254" fill="#312e81" font-size="12" font-weight="800">θ</text>
            <line x1="100" y1="142" x2="405" y2="142" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.3" />
            <line x1="315" y1="42" x2="315" y2="275" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.3" />
            <text x="95" y="146" text-anchor="end" fill="#065f46" font-size="11" font-weight="800">Centre C ←</text>

            <g transform="translate(315, 142) rotate(-24)">
              <rect x="-32" y="-14" width="64" height="28" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
              <text x="0" y="4" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800">Car</text>
            </g>

            <line x1="315" y1="142" x2="275" y2="52" stroke="#0891b2" stroke-width="3" marker-end="url(#xi11-fs4-n)" />
            <text x="266" y="56" text-anchor="end" fill="#0e7490" font-size="13" font-weight="800" font-style="italic">N</text>
            <line x1="315" y1="142" x2="315" y2="58" stroke="#0284c7" stroke-dasharray="4 3" stroke-width="2" marker-end="url(#xi11-fs4-n)" />
            <text x="325" y="70" fill="#0369a1" font-size="11" font-weight="700" font-family="${FONT_MONO}">N cosθ</text>
            <line x1="315" y1="142" x2="232" y2="142" stroke="#059669" stroke-width="2.4" marker-end="url(#xi11-fs4-c)" />
            <text x="225" y="132" text-anchor="end" fill="#065f46" font-size="11" font-weight="800" font-family="${FONT_MONO}">N sinθ</text>

            <line x1="315" y1="158" x2="228" y2="196" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-fs4-f)" />
            <text x="220" y="196" text-anchor="end" fill="#be123c" font-size="11.5" font-weight="800" font-style="italic">f_s</text>

            <line x1="315" y1="142" x2="315" y2="236" stroke="#475569" stroke-width="2.6" marker-end="url(#xi11-fs4-g)" />
            <text x="324" y="228" fill="#1e293b" font-size="11.5" font-weight="800">mg (+ f_s sinθ)</text>

            <rect x="40" y="280" width="520" height="44" rx="9" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="299" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800" font-family="${FONT_MONO}">N sinθ + f_s cosθ = mv²/R   |   v₀ = √(Rg tanθ) at f_s = 0</text>
            <text x="300" y="316" text-anchor="middle" fill="#4338ca" font-size="10" font-weight="600" font-family="${FONT_SANS}">Note: friction points UP bank for v &lt; v₀ and DOWN bank for v &gt; v₀</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs4-g3',
        title: 'Impulse as F–t Area & Atwood Pulley Isolated FBD Schematics',
        examFrequency: 'High-Yield Exam Problem Reference',
        keyTakeaway:
          'Area under $F\\text{–}t$ gives $\\Delta p = m(v - u)$; in connected pulley problems, always draw separate FBDs and add equations to cancel tension $T$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Impulse F-t area curve and Atwood machine FBD schematics">
            <defs>
              <marker id="xi11-fs4-ax3" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
                <polygon points="0,0 6,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Impulse F–t Integration &amp; Connected Pulley Dynamics</text>

            <!-- Left Card: Impulse Area -->
            <rect x="18" y="42" width="274" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="32" y="54" width="186" height="22" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="125" y="69" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">IMPULSE AREA: J = ∫ F dt</text>
            <line x1="48" y1="226" x2="272" y2="226" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs4-ax3)" />
            <line x1="48" y1="226" x2="48" y2="96" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs4-ax3)" />
            <polygon points="74,226 116,120 198,120 240,226" fill="#cffafe" stroke="#0891b2" stroke-width="2.4" />
            <text x="157" y="176" text-anchor="middle" fill="#155e75" font-size="11" font-weight="800">Area = J = Δp</text>
            <text x="48" y="90" text-anchor="middle" fill="#475569" font-size="10" font-style="italic">F</text>
            <text x="278" y="230" fill="#475569" font-size="10" font-style="italic">t</text>
            <rect x="30" y="246" width="250" height="62" rx="8" fill="#ffffff" stroke="#a5f3fc" />
            <text x="155" y="267" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_MONO}">F_avg = Δp / Δt</text>
            <text x="155" y="287" text-anchor="middle" fill="#0e7490" font-size="10" font-weight="600" font-family="${FONT_SANS}">Extended Δt cuts impact peak force</text>

            <!-- Right Card: Atwood FBD Pair -->
            <rect x="308" y="42" width="274" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="322" y="54" width="204" height="22" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="424" y="69" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">ATWOOD MACHINE EQUATIONS</text>

            <rect x="328" y="96" width="108" height="130" rx="8" fill="#ffffff" stroke="#c7d2fe" />
            <text x="382" y="114" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700">Mass m₁ (a↑)</text>
            <line x1="382" y1="150" x2="382" y2="122" stroke="#0891b2" stroke-width="2.2" />
            <rect x="366" y="150" width="32" height="24" rx="4" fill="#e0e7ff" stroke="#4f46e5" />
            <line x1="382" y1="174" x2="382" y2="200" stroke="#475569" stroke-width="2" />
            <text x="382" y="216" text-anchor="middle" fill="#312e81" font-size="10" font-family="${FONT_MONO}">T − m₁g = m₁a</text>

            <rect x="454" y="96" width="108" height="130" rx="8" fill="#ffffff" stroke="#a5f3fc" />
            <text x="508" y="114" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700">Mass m₂ (a↓)</text>
            <line x1="508" y1="148" x2="508" y2="124" stroke="#0891b2" stroke-width="2.2" />
            <rect x="490" y="148" width="36" height="26" rx="4" fill="#cffafe" stroke="#0891b2" />
            <line x1="508" y1="174" x2="508" y2="202" stroke="#475569" stroke-width="2.2" />
            <text x="508" y="216" text-anchor="middle" fill="#155e75" font-size="10" font-family="${FONT_MONO}">m₂g − T = m₂a</text>

            <rect x="322" y="246" width="246" height="62" rx="8" fill="#ffffff" stroke="#818cf8" />
            <text x="445" y="267" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">a = (m₂−m₁)g/(m₁+m₂)</text>
            <text x="445" y="287" text-anchor="middle" fill="#3730a3" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">T = 2m₁m₂g/(m₁+m₂) • Hook=2T</text>
          </svg>
        `,
      },
    ],
  },
  5: {
    classLevel: 'XI',
    chapterNum: 5,
    chapterTitle: 'Work, Energy and Power',
    unitLabel: 'Unit IV: Work, Energy and Power',
    unitWeightage: 'Unit IV–VI Combined (17 Marks)',
    formulas: [
      {
        quantity: 'Work by Constant Force ($W$)',
        formula: '$W = \\vec{F}\\cdot\\vec{d} = F\\,d\\cos\\theta = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z$',
        siUnit: '$\\text{J}$ ($\\text{N}\\cdot\\text{m}$)',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Work by Variable Force ($W$)',
        formula: '$W = \\int_{x_i}^{x_f} F(x)\\,dx = \\text{Area under } F(x)\\text{–}x \\text{ graph}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Kinetic Energy & Momentum Link',
        formula: '$K = \\dfrac{1}{2}m v^2 = \\dfrac{p^2}{2m} \\iff p = \\sqrt{2mK}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Work–Energy Theorem (Universal)',
        formula: '$W_{\\text{net}} = \\Delta K = K_f - K_i = \\dfrac{1}{2}m(v_f^2 - v_i^2)$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Conservative Force & Potential Energy',
        formula: '$F_c(x) = -\\dfrac{dV}{dx}, \\qquad \\Delta V = -W_c = -\\int_{x_i}^{x_f} F_c\\,dx$',
        siUnit: '$\\text{N}, \\; \\text{J}$',
        dimensions: '$[M^1 L^1 T^{-2}], \\; [M^1 L^2 T^{-2}]$',
      },
      {
        quantity: "Hooke's Law & Spring Stiffness ($k$)",
        formula: '$F_s = -k\\,x \\qquad (k\\cdot L = \\text{const for spring segments})$',
        siUnit: '$\\text{N}, \\; \\text{N}\\cdot\\text{m}^{-1}$',
        dimensions: '$[M^1 L^1 T^{-2}], \\; [M^1 L^0 T^{-2}]$',
      },
      {
        quantity: 'Elastic Spring Potential Energy ($V_s$)',
        formula: '$V_s(x) = \\dfrac{1}{2}k\\,x^2 = \\dfrac{F_s^2}{2k}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Max Speed of Ideal Spring Oscillator',
        formula: '$\\dfrac{1}{2}m v^2 + \\dfrac{1}{2}k x^2 = \\dfrac{1}{2}k x_m^2 \\implies v_{\\max} = x_m\\sqrt{\\dfrac{k}{m}}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Vertical Circle Minimum Critical Speeds',
        formula: '$v_A = \\sqrt{5gL} \\; (T_A=6mg), \\; v_B = \\sqrt{3gL} \\; (3mg), \\; v_C = \\sqrt{gL} \\; (0)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Average & Instantaneous Power ($P$)',
        formula: '$P_{\\text{av}} = \\dfrac{W}{t}, \\quad P = \\dfrac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta \\; (1\\text{ hp}=746\\text{ W})$',
        siUnit: '$\\text{W}$ ($\\text{J}\\cdot\\text{s}^{-1}$)',
        dimensions: '$[M^1 L^2 T^{-3}]$',
      },
      {
        quantity: 'Coefficient of Restitution ($e$)',
        formula: '$e = \\dfrac{v_2 - v_1}{u_1 - u_2} \\quad (e=1:\\text{ elastic}, \\; 0:\\text{ stick}, \\; h_n=e^{2n}H)$',
        siUnit: 'Dimensionless',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: '1D Elastic Collision Final Speeds ($e=1$)',
        formula: '$v_1 = \\dfrac{m_1-m_2}{m_1+m_2}u_1 + \\dfrac{2m_2}{m_1+m_2}u_2, \\quad v_2 = \\dfrac{2m_1}{m_1+m_2}u_1 + \\dfrac{m_2-m_1}{m_1+m_2}u_2$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Completely Inelastic KE Heat Loss ($e=0$)',
        formula: '$\\Delta K = \\dfrac{1}{2}\\dfrac{m_1 m_2}{m_1+m_2}(u_1-u_2)^2 \\quad (\\text{for } u_2=0: \\; \\frac{\\Delta K}{K_i} = \\frac{m_2}{m_1+m_2})$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs5-g1',
        title: 'Work as Area Under Variable Force Curve & Spring Force Triangle',
        examFrequency: 'High-Yield CBSE & JEE Integration Visual',
        keyTakeaway:
          'Total work done by any variable 1D force is $W = \\int F(x)\\,dx$, evaluated visually as signed geometric area. For an ideal spring $F_s = -kx$, negative triangle area gives $W_s = -\\frac{1}{2}kx^2$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Side by side plots of variable force F-x integral area and linear spring force triangle">
            <defs>
              <marker id="xi11-fs5-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Work via F–x Integration: General Curve vs Hooke's Spring</text>

            <!-- Left Card: General Variable F(x) -->
            <rect x="18" y="42" width="274" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="32" y="54" width="206" height="22" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="135" y="69" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">VARIABLE FORCE: W = ∫ F(x) dx</text>
            <line x1="48" y1="224" x2="274" y2="224" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs5-ax1)" />
            <line x1="48" y1="224" x2="48" y2="96" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs5-ax1)" />
            <path d="M 74 224 L 74 148 C 118 96, 198 106, 238 158 L 238 224 Z" fill="#cffafe" fill-opacity="0.75" stroke="#0891b2" stroke-width="2" />
            <path d="M 64 162 C 114 94, 200 104, 254 182" fill="none" stroke="#4f46e5" stroke-width="2.6" />
            <text x="156" y="182" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="800">Shaded Area = +W</text>
            <text x="74" y="238" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="${FONT_MONO}">x_i</text>
            <text x="238" y="238" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="${FONT_MONO}">x_f</text>
            <text x="46" y="90" text-anchor="middle" fill="#475569" font-size="10" font-style="italic">F(x)</text>
            <text x="280" y="228" fill="#475569" font-size="10" font-style="italic">x</text>
            <rect x="30" y="250" width="250" height="58" rx="8" fill="#ffffff" stroke="#a5f3fc" />
            <text x="155" y="271" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800" font-family="${FONT_MONO}">W_net = K_f − K_i = ΔK</text>
            <text x="155" y="291" text-anchor="middle" fill="#0e7490" font-size="9.8" font-weight="600" font-family="${FONT_SANS}">Holds for ALL forces (with/without friction)</text>

            <!-- Right Card: Spring Force Triangle F_s = -kx -->
            <rect x="308" y="42" width="274" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="322" y="54" width="206" height="22" rx="8" fill="#fff1f2" stroke="#fb7185" />
            <text x="425" y="69" text-anchor="middle" fill="#9f1239" font-size="10.5" font-weight="700" font-family="${FONT_SANS}">HOOKE'S SPRING: F_s = −kx</text>
            <line x1="336" y1="120" x2="562" y2="120" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs5-ax1)" />
            <line x1="364" y1="238" x2="364" y2="96" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs5-ax1)" />
            <polygon points="364,120 518,120 518,224" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4" />
            <line x1="340" y1="104" x2="538" y2="237" stroke="#be123c" stroke-width="2.8" />
            <text x="518" y="111" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700" font-family="${FONT_MONO}">+x_m</text>
            <text x="536" y="220" fill="#be123c" font-size="9.5" font-weight="700" font-family="${FONT_MONO}">−kx_m</text>
            <text x="466" y="156" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">Area = −½kx_m²</text>
            <rect x="322" y="250" width="246" height="58" rx="8" fill="#ffffff" stroke="#fda4af" />
            <text x="445" y="271" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800" font-family="${FONT_MONO}">W_s = −½kx²  ⇒  V_s = +½kx²</text>
            <text x="445" y="291" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="600" font-family="${FONT_SANS}">Negative slope = −k • Zero thermal loss</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs5-g2',
        title: 'Spring Oscillator Energy Parabola: U(x) = ½kx² & K(x) = E − U(x)',
        examFrequency: 'Signature CBSE 3-Mark Energy Conservation Graph',
        keyTakeaway:
          'Potential energy $U = \\frac{1}{2}kx^2$ opens upward while kinetic energy $K = E - \\frac{1}{2}kx^2$ opens downward; their sum stays strictly constant at $E = \\frac{1}{2}kx_m^2$, crossing at $x = \\pm x_m/\\sqrt{2}$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Parabolic plots of potential energy U, kinetic energy K, and constant total mechanical energy E versus displacement x">
            <defs>
              <marker id="xi11-fs5-ax2" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Mechanical Energy Conservation in Ideal Spring (E = K + U)</text>

            <!-- Axes centered at (300, 266) -->
            <line x1="76" y1="266" x2="532" y2="266" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs5-ax2)" />
            <line x1="300" y1="286" x2="300" y2="52" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs5-ax2)" />
            <text x="542" y="270" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">x</text>
            <text x="300" y="44" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">Energy</text>

            <!-- Constant Total Energy E = 1/2 k x_m^2 at y = 96 -->
            <line x1="120" y1="96" x2="480" y2="96" stroke="#059669" stroke-width="2.6" stroke-dasharray="6 4" />
            <rect x="336" y="70" width="154" height="22" rx="6" fill="#ecfdf5" stroke="#10b981" />
            <text x="413" y="85" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">E = ½kx_m² (Const)</text>

            <!-- Upward Parabola U(x) = 1/2 k x^2: x in [-180,+180] from 300 -> (120,96), vertex (300,266), (480,96) -->
            <path d="M 120 96 Q 300 436 480 96" fill="none" stroke="#d97706" stroke-width="3" />
            <!-- Wait: exact quadratic vertex (300,266) at t=0.5 has control y_ctrl = 2*266 - 96 = 436 -->
            <!-- Downward Parabola K(x) = E - 1/2 k x^2: passes through (120,266), vertex (300,96), (480,266) -> y_ctrl = 2*96 - 266 = -74! -->
            <path d="M 120 266 Q 300 -74 480 266" fill="none" stroke="#0284c7" stroke-width="2.8" />

            <!-- Turning points +/- x_m -->
            <line x1="120" y1="96" x2="120" y2="266" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3" />
            <line x1="480" y1="96" x2="480" y2="266" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3" />
            <circle cx="120" cy="96" r="4.5" fill="#d97706" />
            <circle cx="480" cy="96" r="4.5" fill="#d97706" />
            <text x="120" y="282" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">−x_m</text>
            <text x="480" y="282" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">+x_m</text>
            <text x="300" y="282" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">0</text>

            <!-- Equal Crossing Points K = U = E/2 at +/- x_m/sqrt(2) = 300 +/- 127.3 = 172.7 & 427.3, y = 181 -->
            <circle cx="172.7" cy="181" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4" />
            <circle cx="427.3" cy="181" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4" />
            <line x1="427.3" y1="181" x2="427.3" y2="266" stroke="#7c3aed" stroke-dasharray="3 3" stroke-width="1.2" />
            <text x="427" y="282" text-anchor="middle" fill="#6d28d9" font-size="9.2" font-weight="700" font-family="${FONT_MONO}">+x_m/√2</text>

            <!-- Curve Labels (positioned cleanly outside curve paths) -->
            <text x="112" y="148" text-anchor="end" fill="#b45309" font-size="10.2" font-weight="800">U(x) = ½kx²</text>
            <text x="300" y="128" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="800">K(x) = ½mv²</text>

            <!-- Bottom Summary Pill -->
            <rect x="96" y="298" width="408" height="28" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="316" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="${FONT_MONO}">At x = 0: K_max = E   •   At x = ±x_m: U_max = E   •   K = U at ±x_m/√2</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs5-g3',
        title: 'Vertical Circular Motion Critical Speeds & Potential Energy Stability',
        examFrequency: 'CBSE & JEE/NEET Loop + V(x) Equilibrium Synthesis',
        keyTakeaway:
          'Minimum speed at bottom to complete a vertical loop is $\\sqrt{5gL}$ (tension $6mg$); stability on any $V(x)$ curve is governed directly by $\\frac{dV}{dx} = 0$ and the concavity sign of $\\frac{d^2V}{dx^2}$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Vertical circle minimum loop speeds alongside stable, unstable, and neutral potential energy equilibrium curve">
            <defs>
              <marker id="xi11-fs5-ax3" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="26" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="${FONT_SANS}">Vertical Loop Thresholds &amp; V(x) Equilibrium Classification</text>

            <!-- Left Card: Vertical Circle -->
            <rect x="18" y="42" width="268" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="32" y="54" width="212" height="22" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="138" y="69" text-anchor="middle" fill="#155e75" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">VERTICAL LOOP CRITICAL THRESHOLDS</text>
            <circle cx="132" cy="158" r="56" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3" />
            <circle cx="132" cy="102" r="5.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6" />
            <circle cx="188" cy="158" r="5.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6" />
            <circle cx="132" cy="214" r="5.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6" />
            <text x="144" y="102" fill="#312e81" font-size="9.5" font-weight="800" font-family="${FONT_MONO}">C: √(gL), T=0</text>
            <text x="197" y="162" fill="#0e7490" font-size="9.5" font-weight="800" font-family="${FONT_MONO}">B: √(3gL)</text>
            <text x="132" y="232" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800" font-family="${FONT_MONO}">A: √(5gL), T=6mg</text>
            <rect x="30" y="248" width="244" height="60" rx="8" fill="#ffffff" stroke="#a5f3fc" />
            <text x="152" y="269" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">H_min = 2.5 R  (Loop Track)</text>
            <text x="152" y="289" text-anchor="middle" fill="#0e7490" font-size="9.8" font-weight="700" font-family="${FONT_MONO}">T_bottom − T_top = 6mg</text>

            <!-- Right Card: V(x) Equilibrium Stability -->
            <rect x="298" y="42" width="284" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="312" y="54" width="224" height="22" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="424" y="69" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">EQUILIBRIUM FROM V(x) (F = −dV/dx = 0)</text>
            <line x1="322" y1="226" x2="564" y2="226" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs5-ax3)" />
            <line x1="322" y1="226" x2="322" y2="92" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-fs5-ax3)" />
            <text x="570" y="230" fill="#475569" font-size="9.5" font-style="italic">x</text>
            <text x="322" y="86" text-anchor="middle" fill="#475569" font-size="9.5" font-style="italic">V(x)</text>

            <!-- Smooth Stability Curve: Dip at (370, 206), Peak at (445, 118), Plateau [495..552] at 172 -->
            <path d="M 332 132 C 344 206, 354 206, 370 206 C 396 206, 418 118, 445 118 C 468 118, 480 172, 502 172 L 552 172" fill="none" stroke="#4f46e5" stroke-width="2.8" stroke-linecap="round" />

            <!-- Equilibrium Points -->
            <circle cx="370" cy="206" r="5" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
            <text x="370" y="191" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">Stable (V''&gt;0)</text>

            <circle cx="445" cy="118" r="5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4" />
            <text x="445" y="106" text-anchor="middle" fill="#9f1239" font-size="9.5" font-weight="800">Unstable (V''&lt;0)</text>

            <circle cx="526" cy="172" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.4" />
            <text x="526" y="159" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">Neutral (V''=0)</text>

            <rect x="312" y="248" width="256" height="60" rx="8" fill="#ffffff" stroke="#818cf8" />
            <text x="440" y="269" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800" font-family="${FONT_MONO}">F = 0 where slope dV/dx = 0</text>
            <text x="440" y="289" text-anchor="middle" fill="#3730a3" font-size="9.6" font-weight="600" font-family="${FONT_SANS}">Restoring valley vs Tipping peak vs Flat</text>
          </svg>
        `,
      },
    ],
  },

  6: {
    classLevel: 'XI',
    chapterNum: 6,
    chapterTitle: 'System of Particles and Rotational Motion',
    unitLabel: 'Unit V: Motion of System of Particles and Rigid Body',
    unitWeightage: 'Unit IV–VI Combined (17 Marks)',
    formulas: [
      {
        quantity: 'Centre of Mass (COM)',
        formula: '$\\vec{R}_{\\text{cm}} = \\dfrac{1}{M}\\sum_{i=1}^n m_i\\vec{r}_i \\qquad (m_1 d_1 = m_2 d_2)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Motion of COM',
        formula: '$\\vec{P} = M\\vec{V}_{\\text{cm}}, \\qquad \\vec{F}_{\\text{ext}} = M\\vec{A}_{\\text{cm}}$',
        siUnit: '$\\text{N}$ (force)',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Vector (Cross) Product',
        formula: '$\\vec{A}\\times\\vec{B} = (AB\\sin\\theta)\\,\\hat{n} = -\\vec{B}\\times\\vec{A}$',
        siUnit: 'Product of vector units',
        dimensions: '$[A][B]$',
      },
      {
        quantity: 'Linear–Angular Velocity Relation',
        formula: '$\\vec{v} = \\vec{\\omega}\\times\\vec{r} \\qquad (v = r_\\perp\\omega)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Torque (Moment of Force)',
        formula: '$\\vec{\\tau} = \\vec{r}\\times\\vec{F} \\qquad (\\tau = rF\\sin\\theta = r_\\perp F)$',
        siUnit: '$\\text{N}\\cdot\\text{m}$ (never $\\text{J}$)',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Angular Momentum ($\\vec{L}$)',
        formula: '$\\vec{L} = \\vec{r}\\times\\vec{p} = I\\,\\vec{\\omega} \\qquad (L = rp\\sin\\theta)$',
        siUnit: '$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$ or $\\text{J}\\cdot\\text{s}$',
        dimensions: '$[M^1 L^2 T^{-1}]$',
      },
      {
        quantity: 'Rotational Second Law',
        formula: '$\\vec{\\tau}_{\\text{ext}} = \\dfrac{d\\vec{L}}{dt} = I\\,\\vec{\\alpha}$',
        siUnit: '$\\text{N}\\cdot\\text{m}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Conservation of Angular Momentum',
        formula: '$\\vec{\\tau}_{\\text{ext}} = \\vec{0} \\implies I_1\\omega_1 = I_2\\omega_2 = \\text{const}$',
        siUnit: '$\\text{J}\\cdot\\text{s}$',
        dimensions: '$[M^1 L^2 T^{-1}]$',
      },
      {
        quantity: 'Moment of Inertia ($I$)',
        formula: '$I = \\sum m_i r_i^2$ (Ring: $MR^2$, Disc: $\\frac{1}{2}MR^2$, Solid Sph: $\\frac{2}{5}MR^2$)',
        siUnit: '$\\text{kg}\\cdot\\text{m}^2$',
        dimensions: '$[M^1 L^2 T^0]$',
      },
      {
        quantity: 'Radius of Gyration ($K$)',
        formula: '$I = M K^2 \\implies K = \\sqrt{\\dfrac{I}{M}}$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Rotational Kinematics (Const $\\alpha$)',
        formula: '$\\omega = \\omega_0 + \\alpha t, \\; \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\; \\omega^2 = \\omega_0^2 + 2\\alpha\\theta$',
        siUnit: '$\\text{rad}, \\; \\text{rad}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^0 T^{-1}]$ ($\\omega$)',
      },
      {
        quantity: 'Rotational Kinetic Energy ($K_{\\text{rot}}$)',
        formula: '$K_{\\text{rot}} = \\dfrac{1}{2}I\\omega^2 = \\dfrac{L^2}{2I}$',
        siUnit: '$\\text{J}$ ($\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$)',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Rotational Work & Power',
        formula: '$W = \\int \\tau\\,d\\theta, \\qquad P = \\dfrac{dW}{dt} = \\tau\\,\\omega$',
        siUnit: '$\\text{J}$ ($W$), $\\text{W}$ ($P$)',
        dimensions: '$[M^1 L^2 T^{-3}]$ ($P$)',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs6-g1',
        title: 'Torque Lever Arm (r⊥ = r sin θ) & Right-Hand Cross-Product Geometry',
        examFrequency: 'Core CBSE Concept & Vector Derivation Visual',
        keyTakeaway:
          'Torque equals Force multiplied by perpendicular lever arm $r_\\perp = r\\sin\\theta$; its direction stands perpendicular to both $\\vec{r}$ and $\\vec{F}$ by the Right-Hand Screw Rule.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Torque perpendicular lever arm geometry on left and right-hand curl axial orientation on right">
            <defs>
              <marker id="xi11-fs6-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
              </marker>
              <marker id="xi11-fs6-f1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
              </marker>
              <marker id="xi11-fs6-tau1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#7c3aed" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Torque Geometry (τ = r × F) &amp; Right-Hand Orientation</text>

            <!-- Left Card: Lever Arm -->
            <rect x="18" y="44" width="276" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="32" y="56" width="218" height="22" rx="8" fill="#fff1f2" stroke="#fb7185" />
            <text x="141" y="71" text-anchor="middle" fill="#9f1239" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">LEVER ARM METHOD: τ = r⊥ F</text>

            <circle cx="64" cy="204" r="5" fill="#0f172a" />
            <text x="54" y="216" text-anchor="end" fill="#0f172a" font-size="11" font-weight="800">O</text>
            <line x1="64" y1="204" x2="210" y2="164" stroke="#0284c7" stroke-width="2.5" marker-end="url(#xi11-fs6-ax1)" />
            <text x="134" y="176" fill="#0369a1" font-size="11" font-weight="800" font-style="italic">r</text>

            <line x1="154" y1="226" x2="270" y2="96" stroke="#fda4af" stroke-width="1.4" stroke-dasharray="4 3" />
            <line x1="210" y1="164" x2="262" y2="105" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-fs6-f1)" />
            <text x="268" y="118" fill="#be123c" font-size="11" font-weight="800">F</text>
            <text x="220" y="172" fill="#334155" font-size="10" font-weight="700" font-style="italic">θ</text>

            <line x1="64" y1="204" x2="154" y2="226" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3" />
            <text x="108" y="232" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="800">r⊥ = r sin θ</text>

            <rect x="30" y="250" width="252" height="58" rx="8" fill="#ffffff" stroke="#fda4af" />
            <text x="156" y="271" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800" font-family="${FONT_MONO}">τ = r F sin θ = r⊥ F</text>
            <text x="156" y="291" text-anchor="middle" fill="#be123c" font-size="9.6" font-weight="600" font-family="${FONT_SANS}">θ = 0°,180° ⇒ τ = 0  |  θ = 90° ⇒ τ_max</text>

            <!-- Right Card: Right-Hand Screw Axial Torque Vector -->
            <rect x="308" y="44" width="274" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="322" y="56" width="222" height="22" rx="8" fill="#f5f3ff" stroke="#a78bfa" />
            <text x="433" y="71" text-anchor="middle" fill="#5b21b6" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">RIGHT-HAND RULE: τ = r × F</text>

            <polygon points="366,204 456,204 514,166 424,166" fill="#eef2ff" stroke="#c7d2fe" stroke-width="1.2" />
            <line x1="366" y1="204" x2="456" y2="204" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-fs6-ax1)" />
            <line x1="366" y1="204" x2="424" y2="166" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-fs6-f1)" />
            <line x1="366" y1="204" x2="366" y2="104" stroke="#7c3aed" stroke-width="2.8" marker-end="url(#xi11-fs6-tau1)" />
            <text x="456" y="220" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800">r</text>
            <text x="428" y="160" fill="#be123c" font-size="10.5" font-weight="800">F</text>
            <text x="376" y="114" fill="#5b21b6" font-size="11" font-weight="800">τ = r × F (Axial)</text>

            <rect x="322" y="250" width="246" height="58" rx="8" fill="#ffffff" stroke="#a78bfa" />
            <text x="445" y="271" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">Unit: N·m  (Dim: [M L² T⁻²])</text>
            <text x="445" y="291" text-anchor="middle" fill="#5b21b6" font-size="9.6" font-weight="600" font-family="${FONT_SANS}">CCW Torque: +k̂  •  CW Torque: −k̂</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs6-g2',
        title: 'Standard NCERT Moment of Inertia & Radius of Gyration Comparison Chart',
        examFrequency: 'High-Yield NEET/JEE & CBSE Table 6.1 Chart',
        keyTakeaway:
          'For equal mass $M$ and outer radius $R$, concentrating mass near the rim maximizes inertia: $I_{\\text{ring}} (1.00) > I_{\\text{hollow sphere}} (0.67) > I_{\\text{disc/cyl}} (0.50) > I_{\\text{solid sphere}} (0.40)$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Horizontal bar chart comparing normalized moment of inertia ratios I divided by M R squared for ring, hollow sphere, solid disc, solid sphere, and thin rod">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Moment of Inertia Ratio (I / MR²) About Central Symmetry Axis</text>

            <!-- Bar Plot Area -->
            <line x1="195" y1="62" x2="195" y2="254" stroke="#334155" stroke-width="1.6" />
            <line x1="295" y1="62" x2="295" y2="254" stroke="#e2e8f0" stroke-dasharray="4 3" />
            <line x1="395" y1="62" x2="395" y2="254" stroke="#e2e8f0" stroke-dasharray="4 3" />
            <line x1="495" y1="62" x2="495" y2="254" stroke="#e2e8f0" stroke-dasharray="4 3" />
            <text x="195" y="270" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="${FONT_MONO}">0.0</text>
            <text x="295" y="270" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="${FONT_MONO}">0.33</text>
            <text x="395" y="270" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="${FONT_MONO}">0.67</text>
            <text x="495" y="270" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="${FONT_MONO}">1.00 MR²</text>

            <!-- 1. Thin Ring / Hollow Cylinder = 1.00 -> w = 300 -->
            <text x="184" y="88" text-anchor="end" fill="#0f172a" font-size="11" font-weight="800">Thin Ring / Hollow Cyl.</text>
            <rect x="195" y="72" width="300" height="24" rx="6" fill="#0891b2" />
            <text x="505" y="88" fill="#0e7490" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">1.00 (K = R)</text>

            <!-- 2. Hollow Sphere = 2/3 = 0.67 -> w = 200 -->
            <text x="184" y="132" text-anchor="end" fill="#0f172a" font-size="11" font-weight="800">Hollow Sphere (Diam.)</text>
            <rect x="195" y="116" width="200" height="24" rx="6" fill="#7c3aed" />
            <text x="405" y="132" fill="#5b21b6" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">⅔ = 0.67 (K = 0.82R)</text>

            <!-- 3. Solid Disc / Solid Cylinder = 0.50 -> w = 150 -->
            <text x="184" y="176" text-anchor="end" fill="#0f172a" font-size="11" font-weight="800">Solid Disc / Cylinder</text>
            <rect x="195" y="160" width="150" height="24" rx="6" fill="#2563eb" />
            <text x="355" y="176" fill="#1d4ed8" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">½ = 0.50 (K = 0.71R)</text>

            <!-- 4. Solid Sphere = 2/5 = 0.40 -> w = 120 -->
            <text x="184" y="220" text-anchor="end" fill="#0f172a" font-size="11" font-weight="800">Solid Sphere (Diam.)</text>
            <rect x="195" y="204" width="120" height="24" rx="6" fill="#059669" />
            <text x="325" y="220" fill="#047857" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">⅖ = 0.40 (K = 0.63R)</text>

            <!-- Bottom Summary Box for Thin Rod + Diameter Rule -->
            <rect x="34" y="286" width="532" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="300" y="308" text-anchor="middle" fill="#312e81" font-size="10.3" font-weight="800" font-family="${FONT_MONO}">Thin Rod (⊥ Midpoint): I = ¹⁄₁₂ ML²   •   Ring Diam: ½ MR²   •   Disc Diam: ¼ MR²</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs6-g3',
        title: 'Angular Momentum Conservation: ω ∝ 1/I Hyperbola & K_rot = L²/(2I) Curve',
        examFrequency: 'CBSE / JEE Ice-Skater Spin-Up Graph',
        keyTakeaway:
          'At zero external torque, angular momentum $L = I\\omega$ stays strictly constant. Halving $I$ (by pulling mass inward) doubles angular speed $\\omega$ AND doubles kinetic energy $K_{\\text{rot}} = \\frac{L^2}{2I}$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Hyperbolic inverse curves of angular speed omega and rotational kinetic energy K versus moment of inertia I at constant angular momentum L">
            <defs>
              <marker id="xi11-fs6-ax3" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Conservation of Angular Momentum (L = Iω = const ⇒ ω &amp; K_rot ∝ 1/I)</text>

            <!-- Axes -->
            <line x1="78" y1="262" x2="532" y2="262" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs6-ax3)" />
            <line x1="78" y1="268" x2="78" y2="54" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs6-ax3)" />
            <text x="540" y="266" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">I</text>
            <text x="78" y="45" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">ω , K_rot</text>

            <!-- Rectangular Hyperbola ω = L / I (cyan) and K = L^2 / 2I (amber) -->
            <!-- For I_norm in [0.5 .. 2.5]: map I=0.5 -> x=150, I=1.0 -> x=240, I=2.0 -> x=420 -->
            <path d="M 136 78 C 166 138, 224 188, 488 228" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round" />
            <path d="M 164 78 C 194 148, 258 206, 488 242" fill="none" stroke="#d97706" stroke-width="2.6" stroke-dasharray="6 4" stroke-linecap="round" />

            <!-- Highlight Transition: Extended (I_1 = 2.0 at x=420) -> Pulled In (I_2 = 1.0 at x=240) -->
            <line x1="420" y1="215" x2="420" y2="262" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.2" />
            <line x1="240" y1="158" x2="240" y2="262" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.4" />

            <circle cx="420" cy="215" r="5" fill="#0891b2" stroke="#ffffff" stroke-width="1.4" />
            <text x="420" y="278" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">I₁ (Arms Out)</text>

            <circle cx="240" cy="158" r="5.5" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
            <text x="240" y="278" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">I₂ = ½I₁ (Arms In)</text>

            <!-- Curved arrow showing state jump from (420,215) up-left to (240,158) -->
            <path d="M 404 202 C 352 162, 304 148, 256 154" fill="none" stroke="#059669" stroke-width="2" />
            <polygon points="248,156 258,149 258,160" fill="#059669" />
            <rect x="278" y="92" width="234" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" />
            <text x="395" y="110" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">Arms Pulled Inward (τ_ext = 0):</text>
            <text x="395" y="125" text-anchor="middle" fill="#047857" font-size="9.8" font-weight="700" font-family="${FONT_MONO}">I ↓ 2×  ⇒  ω ↑ 2×   &amp;   K_rot ↑ 2×</text>

            <!-- Curve tags -->
            <text x="148" y="69" fill="#0e7490" font-size="10.2" font-weight="800">ω = L/I</text>
            <text x="206" y="69" fill="#b45309" font-size="10.2" font-weight="800">K_rot = L²/(2I)</text>

            <rect x="96" y="294" width="408" height="28" rx="8" fill="#fffbeb" stroke="#f59e0b" />
            <text x="300" y="312" text-anchor="middle" fill="#92400e" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">Constant Area I·ω = L  |  Extra Rotational KE comes from internal muscular work</text>
          </svg>
        `,
      },
    ],
  },

  7: {
    classLevel: 'XI',
    chapterNum: 7,
    chapterTitle: 'Gravitation',
    unitLabel: 'Unit VI: Gravitation',
    unitWeightage: 'Unit IV–VI Combined (17 Marks)',
    formulas: [
      {
        quantity: 'Universal Law of Gravitation',
        formula: '$F = \\dfrac{G\\,m_1 m_2}{r^2} \\qquad \\left(\\vec{F}_{12} = -G\\dfrac{m_1 m_2}{r^2}\\hat{r}_{21}\\right)$',
        siUnit: '$\\text{N}$',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Gravitational Constant ($G$)',
        formula: '$G = 6.67 \\times 10^{-11}$ (Cavendish torsion balance)',
        siUnit: '$\\text{N}\\cdot\\text{m}^2\\cdot\\text{kg}^{-2}$',
        dimensions: '$[M^{-1} L^3 T^{-2}]$',
      },
      {
        quantity: "Kepler's Law of Areas",
        formula: '$\\dfrac{dA}{dt} = \\dfrac{L}{2m} = \\text{const} \\implies v_p r_p = v_a r_a$',
        siUnit: '$\\text{m}^2\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^2 T^{-1}]$',
      },
      {
        quantity: "Kepler's Law of Periods",
        formula: '$T^2 = \\left(\\dfrac{4\\pi^2}{G M_S}\\right) a^3 \\qquad \\left(a = \\dfrac{r_{\\min} + r_{\\max}}{2}\\right)$',
        siUnit: '$\\text{s}^2$',
        dimensions: '$[M^0 L^0 T^2]$',
      },
      {
        quantity: 'Surface Acceleration Gravity ($g$)',
        formula: '$g = \\dfrac{G M_E}{R_E^2} = \\dfrac{4}{3}\\pi G R_E \\rho \\approx 9.8$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-2}]$',
      },
      {
        quantity: 'Gravity at Altitude ($h$)',
        formula: '$g_h = \\dfrac{g}{(1 + h/R_E)^2} \\approx g\\left(1 - \\dfrac{2h}{R_E}\\right) \\; (h \\ll R_E)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-2}]$',
      },
      {
        quantity: 'Gravity at Depth ($d$)',
        formula: '$g_d = g\\left(1 - \\dfrac{d}{R_E}\\right) = g\\,\\dfrac{r}{R_E} \\qquad (g_{\\text{centre}} = 0)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-2}]$',
      },
      {
        quantity: 'Gravitational Potential Energy ($U$)',
        formula: '$U(r) = -\\dfrac{G M m}{r} \\qquad \\left(\\Delta U_h = \\dfrac{mgh}{1 + h/R_E}\\right)$',
        siUnit: '$\\text{J}$ ($\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$)',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Gravitational Potential ($V$)',
        formula: '$V(r) = \\dfrac{U}{m} = -\\dfrac{G M}{r} \\qquad \\left(E_g = -\\dfrac{dV}{dr}\\right)$',
        siUnit: '$\\text{J}\\cdot\\text{kg}^{-1}$',
        dimensions: '$[M^0 L^2 T^{-2}]$',
      },
      {
        quantity: 'Escape Speed ($v_e$)',
        formula: '$v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km s}^{-1}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Orbital Speed ($v_o$)',
        formula: '$v_o = \\sqrt{\\dfrac{G M_E}{R_E + h}} \\qquad (v_e = \\sqrt{2}\\,v_o \\text{ at } h \\ll R_E)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Satellite Time Period ($T$)',
        formula: '$T = 2\\pi\\sqrt{\\dfrac{(R_E + h)^3}{G M_E}} \\qquad (T_0 \\approx 84.6\\text{ min})$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
      {
        quantity: 'Satellite Energies ($K, U, E, E_b$)',
        formula: '$K = +\\dfrac{GMm}{2r}, \\; U = -\\dfrac{GMm}{r}, \\; E = -\\dfrac{GMm}{2r} = -K = \\dfrac{U}{2}, \\; E_b = -E$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs7-g1',
        title: 'Variation of Gravitational Acceleration g(r) Inside and Outside Earth',
        examFrequency: 'Signature CBSE 3-Mark Graph (Must-Know Peak at r = R)',
        keyTakeaway:
          'Gravity rises linearly as $g \\propto r$ from zero at Earth’s core ($r=0$) to peak $g_0$ at surface $r = R_E$, then decays as $1/r^2$ outside; binomial $g(1 - 2h/R_E)$ fails at large heights.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Graph of gravitational acceleration g versus distance r showing linear rise inside Earth and inverse-square decay outside Earth">
            <defs>
              <marker id="xi11-fs7-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Gravity Profile g(r): Core Linear Rise vs. Space 1/r² Decay</text>

            <line x1="78" y1="248" x2="544" y2="248" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs7-ax1)" />
            <line x1="86" y1="258" x2="86" y2="54" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs7-ax1)" />
            <text x="552" y="252" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">r</text>
            <text x="86" y="45" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">g(r)</text>

            <!-- Interior fill (86 -> 220, y=78 -> 248) -->
            <rect x="86" y="78" width="134" height="170" fill="#e0f2fe" fill-opacity="0.45" />
            <line x1="220" y1="78" x2="220" y2="248" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3" />
            <line x1="86" y1="78" x2="220" y2="78" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />

            <!-- Linear Inside & 1/r^2 Outside -->
            <line x1="86" y1="248" x2="220" y2="78" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <path d="M 220 78 C 254 138, 294 184, 354 205.5 C 414 226, 474 234, 530 237" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />
            <line x1="220" y1="78" x2="287" y2="248" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="5 4" />

            <circle cx="220" cy="78" r="5" fill="#0284c7" stroke="#ffffff" stroke-width="1.5" />
            <circle cx="354" cy="205.5" r="4.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.4" />
            <text x="76" y="82" text-anchor="end" fill="#0369a1" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">g₀</text>
            <text x="220" y="264" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">R_E</text>
            <text x="354" y="264" text-anchor="middle" fill="#475569" font-size="10" font-weight="700" font-family="${FONT_MONO}">2R_E</text>
            <text x="488" y="264" text-anchor="middle" fill="#475569" font-size="10" font-weight="700" font-family="${FONT_MONO}">3R_E</text>

            <rect x="304" y="82" width="228" height="46" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="418" y="100" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800">Inside: g_d = g₀(1 − d/R_E)</text>
            <text x="418" y="116" text-anchor="middle" fill="#4338ca" font-size="9.8" font-weight="700" font-family="${FONT_MONO}">Outside: g_h = g₀ / (1 + h/R_E)²</text>

            <rect x="86" y="286" width="444" height="32" rx="8" fill="#ecfdf5" stroke="#34d399" />
            <text x="308" y="306" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">Red dashed: binomial g(1 − 2h/R) hits 0 at h = R/2 (invalid for large h!)</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs7-g2',
        title: "Kepler's Elliptical Orbit & Equal-Area Conservation (Law of Areas)",
        examFrequency: 'CBSE Derivation Diagram & JEE Central-Force Proof',
        keyTakeaway:
          'Sun sits at one ellipse focus S; zero gravitational torque locks angular momentum $L = m r v\\sin\\theta$ constant so equal areas sweep in equal times ($v_p r_p = v_a r_a$).',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Kepler elliptical orbit diagram with Sun at focus and shaded equal-area sectors at perihelion and aphelion">
            <defs>
              <marker id="xi11-fs7-vp2" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
              </marker>
              <marker id="xi11-fs7-va2" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Kepler’s Elliptical Orbit: dA/dt = L/(2m) &amp; Speed Extremes</text>

            <!-- Center (300, 166), rx=205, ry=98, Left Focus S=(186, 166) -->
            <line x1="76" y1="166" x2="524" y2="166" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="5 4" />
            <path d="M 186 166 L 114 109 A 205 98 0 0 0 114 223 Z" fill="#fde68a" fill-opacity="0.72" stroke="#d97706" stroke-width="1.4" />
            <path d="M 186 166 L 496 146 A 205 98 0 0 1 496 186 Z" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.4" />
            <ellipse cx="300" cy="166" rx="205" ry="98" fill="none" stroke="#334155" stroke-width="2.4" />

            <circle cx="186" cy="166" r="12" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <text x="186" y="191" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800">Sun (Focus S)</text>

            <circle cx="114" cy="109" r="5.5" fill="#0f172a" stroke="#e11d48" stroke-width="2" />
            <line x1="114" y1="109" x2="86" y2="136" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-fs7-vp2)" />
            <text x="78" y="96" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="800">Perihelion (v_max)</text>

            <circle cx="496" cy="146" r="5.5" fill="#0f172a" stroke="#0284c7" stroke-width="2" />
            <line x1="496" y1="146" x2="504" y2="168" stroke="#0284c7" stroke-width="2.2" marker-end="url(#xi11-fs7-va2)" />
            <text x="484" y="116" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">Aphelion (v_min)</text>

            <rect x="64" y="286" width="472" height="32" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="306" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800" font-family="${FONT_MONO}">Area₁ = Area₂  |  v_max/v_min = r_max/r_min = (1+e)/(1−e)  |  T² ∝ a³</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs7-g3',
        title: 'Energy of an Orbiting Satellite: K(r), E(r) & U(r) vs. Radius r',
        examFrequency: 'High-Yield CBSE & JEE/NEET Bound Orbit Graph',
        keyTakeaway:
          'For every circular orbit, $K = +GMm/(2r)$, $E = -GMm/(2r) = -K$, and $U = -GMm/r = 2E$; losing total energy $E$ shrinks $r$ and raises speed!',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Satellite kinetic energy K positive, total energy E negative, and potential energy U negative plotted versus orbital radius r">
            <defs>
              <marker id="xi11-fs7-ax3" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Satellite Energy Curves vs. Orbit Radius r (Bound: E &lt; 0)</text>

            <line x1="78" y1="146" x2="544" y2="146" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs7-ax3)" />
            <line x1="88" y1="286" x2="88" y2="52" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs7-ax3)" />
            <text x="552" y="150" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">r</text>
            <text x="88" y="45" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Energy</text>
            <text x="76" y="150" text-anchor="end" fill="#475569" font-size="10" font-weight="700">0</text>

            <!-- Vertical guide R_E -->
            <line x1="150" y1="58" x2="150" y2="276" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3" />
            <text x="150" y="294" text-anchor="middle" fill="#475569" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">R_E</text>

            <!-- +K(r) -->
            <path d="M 150 72 C 194 112, 294 134, 522 142" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round" />
            <text x="230" y="84" fill="#0e7490" font-size="10.2" font-weight="800">K(r) = +GMm / (2r)</text>

            <!-- E(r) = -K(r) -->
            <path d="M 150 220 C 194 180, 294 158, 522 150" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
            <text x="292" y="176" fill="#047857" font-size="10.2" font-weight="800">E(r) = −GMm / (2r) = −K</text>

            <!-- U(r) = 2E(r) -->
            <path d="M 164 276 C 212 222, 306 178, 522 156" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="6 4" stroke-linecap="round" />
            <text x="276" y="254" fill="#be123c" font-size="10.2" font-weight="800">U(r) = −GMm / r = 2E</text>

            <rect x="176" y="290" width="350" height="32" rx="8" fill="#ecfdf5" stroke="#10b981" />
            <text x="351" y="310" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800" font-family="${FONT_MONO}">Binding Energy E_b = −E = +K  |  Escape at E ≥ 0</text>
          </svg>
        `,
      },
    ],
  },

  8: {
    classLevel: 'XI',
    chapterNum: 8,
    chapterTitle: 'Mechanical Properties of Solids',
    unitLabel: 'Unit VII: Properties of Bulk Matter',
    unitWeightage: 'Unit VII–IX Combined (20 Marks)',
    formulas: [
      {
        quantity: 'Longitudinal / Tensile Stress ($\\sigma$)',
        formula: '$\\sigma = \\dfrac{F_\\perp}{A}$',
        siUnit: '$\\text{N}\\cdot\\text{m}^{-2}$ or $\\text{Pa}$',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Longitudinal Strain ($\\varepsilon$)',
        formula: '$\\varepsilon = \\dfrac{\\Delta L}{L}$',
        siUnit: 'Unitless',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Shearing Strain ($\\theta$)',
        formula: '$\\theta \\approx \\tan\\theta = \\dfrac{\\Delta x}{L}$',
        siUnit: '$\\text{rad}$ (Unitless)',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Volumetric / Hydraulic Strain ($\\varepsilon_V$)',
        formula: '$\\varepsilon_V = \\dfrac{\\Delta V}{V}$',
        siUnit: 'Unitless',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: "Young's Modulus ($Y$)",
        formula: '$Y = \\dfrac{F\\,L}{A\\,\\Delta L} = \\dfrac{MgL}{\\pi r^2 \\Delta L}$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Wire Effective Spring Constant ($k$)',
        formula: '$F = k\\,\\Delta L \\implies k = \\dfrac{Y A}{L}$',
        siUnit: '$\\text{N}\\cdot\\text{m}^{-1}$',
        dimensions: '$[M^1 L^0 T^{-2}]$',
      },
      {
        quantity: 'Bulk Modulus ($B$)',
        formula: '$B = -\\dfrac{p}{\\Delta V / V}$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Compressibility ($k$)',
        formula: '$k = \\dfrac{1}{B} = -\\dfrac{1}{V}\\dfrac{\\Delta V}{p}$',
        siUnit: '$\\text{Pa}^{-1}$ ($\\text{m}^2\\cdot\\text{N}^{-1}$)',
        dimensions: '$[M^{-1} L^1 T^2]$',
      },
      {
        quantity: 'Shear Modulus of Rigidity ($G$)',
        formula: '$G = \\dfrac{F/A}{\\Delta x / L} = \\dfrac{F}{A\\,\\theta}$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: "Poisson's Ratio ($\\sigma$)",
        formula: '$\\sigma = -\\dfrac{\\Delta d / d}{\\Delta L / L} \\qquad (-1 < \\sigma \\le 0.5)$',
        siUnit: 'Unitless',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Elastic Potential Energy ($U$)',
        formula: '$U = \\dfrac{1}{2} F\\,\\Delta L = \\dfrac{Y A (\\Delta L)^2}{2 L} = \\dfrac{F^2 L}{2YA}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Elastic Energy Density ($u$)',
        formula: '$u = \\dfrac{1}{2}\\sigma\\,\\varepsilon = \\dfrac{1}{2}Y\\varepsilon^2 = \\dfrac{\\sigma^2}{2Y}$',
        siUnit: '$\\text{J}\\cdot\\text{m}^{-3}$',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Self-Weight Elongation ($\\Delta L$)',
        formula: '$\\Delta L = \\dfrac{\\rho\\,g\\,L^2}{2Y} = \\dfrac{MgL}{2AY}$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Thermal Stress (Clamped Rod)',
        formula: '$\\sigma_{\\text{th}} = Y\\,\\alpha\\,\\Delta T \\qquad (F_{\\text{th}} = Y A \\alpha \\Delta T)$',
        siUnit: '$\\text{Pa}$',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Beam Bending Sag ($\\delta$)',
        formula: '$\\delta = \\dfrac{W\\,l^3}{4\\,b\\,d^3\\,Y}$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs8-g1',
        title: 'Standard Ductile Metal Stress–Strain Curve (O–A–B–C–D–E)',
        examFrequency: 'Signature CBSE 3-Mark Diagram & Definition Guide',
        keyTakeaway:
          'Hooke’s law holds strictly in linear region $OA$ (slope $= Y$, shaded area $= \\frac{1}{2}\\sigma\\varepsilon$); unloading beyond Yield Point $B$ leaves permanent set $OO′$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Metal tensile stress versus strain curve with proportional limit A, yield point B, permanent set O prime, ultimate strength D, and fracture E">
            <defs>
              <marker id="xi11-fs8-ax1" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Metal Stress–Strain Curve: Hooke Limit, Yield, Permanent Set &amp; Fracture</text>

            <line x1="74" y1="264" x2="546" y2="264" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs8-ax1)" />
            <line x1="82" y1="274" x2="82" y2="52" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs8-ax1)" />
            <text x="554" y="268" fill="#0f172a" font-size="10.8" font-weight="700">Strain ε</text>
            <text x="82" y="44" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Stress σ</text>

            <polygon points="82,264 136,142 136,264" fill="#cffafe" stroke="#06b6d4" stroke-width="1.2" />
            <text x="115" y="238" text-anchor="middle" fill="#155e75" font-size="8.8" font-weight="800">u=½σε</text>

            <line x1="82" y1="264" x2="136" y2="142" stroke="#0891b2" stroke-width="3" stroke-linecap="round" />
            <path d="M 136 142 Q 152 124 168 118 C 202 112, 212 132, 244 126 C 304 110, 356 84, 412 84 C 454 84, 492 108, 514 132" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />

            <!-- Permanent set recovery -->
            <line x1="244" y1="126" x2="180" y2="264" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4" />
            <circle cx="180" cy="264" r="4" fill="#d97706" />
            <text x="180" y="280" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="800" font-family="${FONT_MONO}">O′ (Set)</text>

            <line x1="82" y1="118" x2="168" y2="118" stroke="#94a3b8" stroke-dasharray="3 3" />
            <text x="74" y="122" text-anchor="end" fill="#0369a1" font-size="10" font-weight="800" font-family="${FONT_MONO}">σ_y</text>
            <line x1="82" y1="84" x2="412" y2="84" stroke="#94a3b8" stroke-dasharray="3 3" />
            <text x="74" y="88" text-anchor="end" fill="#9f1239" font-size="10" font-weight="800" font-family="${FONT_MONO}">σ_u</text>

            <circle cx="136" cy="142" r="4.5" fill="#0891b2" stroke="#ffffff" stroke-width="1.3" />
            <text x="124" y="138" text-anchor="end" fill="#0e7490" font-size="9.8" font-weight="800">A</text>
            <circle cx="168" cy="118" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.3" />
            <text x="168" y="106" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="800">B (Yield)</text>
            <circle cx="244" cy="126" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.2" />
            <text x="244" y="142" text-anchor="middle" fill="#b45309" font-size="9.8" font-weight="800">C</text>
            <circle cx="412" cy="84" r="4.8" fill="#e11d48" stroke="#ffffff" stroke-width="1.3" />
            <text x="412" y="71" text-anchor="middle" fill="#9f1239" font-size="9.8" font-weight="800">D (UTS)</text>
            <circle cx="514" cy="132" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.3" />
            <text x="524" y="130" fill="#5b21b6" font-size="9.8" font-weight="800">E (Snap)</text>

            <rect x="262" y="294" width="276" height="28" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="400" y="312" text-anchor="middle" fill="#312e81" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">Slope OA = Y   •   Area OAA′ = ½σε</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs8-g2',
        title: 'Material Comparison Overlay: Ductile vs. Brittle vs. Elastomer',
        examFrequency: 'CBSE Competency Comparison & Steel-vs-Rubber Proof',
        keyTakeaway:
          'Steeper initial slope gives higher $Y$ (Steel $\\gg$ Rubber); Ductile metals stretch far plastically before breaking, Brittle solids snap near yield, and Elastomers stay curved & elastic.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Comparative stress versus strain profiles comparing brittle solid, ductile metal, and elastomer">
            <defs>
              <marker id="xi11-fs8-ax2" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#334155" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Stress–Strain Comparison: Brittle vs. Ductile vs. Elastomer</text>

            <line x1="78" y1="264" x2="544" y2="264" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs8-ax2)" />
            <line x1="86" y1="274" x2="86" y2="54" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-fs8-ax2)" />
            <text x="552" y="268" fill="#0f172a" font-size="10.8" font-weight="700">Strain ε</text>
            <text x="86" y="45" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Stress σ</text>

            <!-- 1. Brittle (Cast Iron / Glass): steep straight line snapping early -->
            <line x1="86" y1="264" x2="140" y2="76" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />
            <polygon points="135,71 145,81 135,81 145,71" stroke="#e11d48" stroke-width="2" />
            <text x="150" y="82" fill="#9f1239" font-size="10.5" font-weight="800">Brittle (Glass / Cast Iron)</text>
            <text x="150" y="96" fill="#be123c" font-size="9.2" font-weight="600">Steep slope, no plastic zone</text>

            <!-- 2. Ductile (Mild Steel / Copper): steep + long plastic plateau -->
            <path d="M 86 264 L 156 122 C 194 114, 240 132, 316 124 C 350 120, 384 134, 398 152" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <circle cx="398" cy="152" r="4.5" fill="#0284c7" />
            <text x="310" y="114" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800">Ductile (Steel / Cu)</text>

            <!-- 3. Elastomer (Vulcanised Rubber): gentle non-linear curve spanning large strain -->
            <path d="M 86 264 C 210 258, 344 242, 496 184" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
            <circle cx="496" cy="184" r="4.5" fill="#059669" />
            <text x="394" y="218" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="800">Elastomer (Rubber)</text>
            <text x="394" y="232" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="600">No linear Hooke region</text>

            <rect x="86" y="290" width="444" height="32" rx="8" fill="#fffbeb" stroke="#f59e0b" />
            <text x="308" y="310" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800" font-family="${FONT_SANS}">Greater slope = Greater Y  ⇒  Steel is ~10⁵× stiffer (more elastic) than Rubber!</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs8-g3',
        title: 'Three Deformation Modes & I-Beam Bending Resistance (δ ∝ 1 / d³)',
        examFrequency: 'CBSE Application Schematic (Crane & Girder Architecture)',
        keyTakeaway:
          'Beam deflection varies inversely as the cube of vertical depth ($\\delta = Wl^3/(4bd^3Y)$), making I-shaped cross-sections maximize stiffness per kg of steel.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Schematic of tensile, shear, hydraulic deformation alongside I-beam cross section resisting bending sag">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Elastic Moduli Trio &amp; I-Shaped Girder Structural Optimization</text>

            <!-- Left Box: Summary Ratios -->
            <rect x="20" y="48" width="286" height="270" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="34" y="60" width="210" height="22" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="139" y="75" text-anchor="middle" fill="#155e75" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">THREE ELASTIC MODULI</text>

            <rect x="34" y="96" width="258" height="60" rx="8" fill="#ffffff" stroke="#bae6fd" />
            <text x="46" y="116" fill="#0369a1" font-size="10.2" font-weight="800">Young's Modulus Y (Solids)</text>
            <text x="46" y="136" fill="#0f172a" font-size="10" font-weight="700" font-family="${FONT_MONO}">Y = (FL)/(AΔL)  •  k = YA/L</text>

            <rect x="34" y="168" width="258" height="60" rx="8" fill="#ffffff" stroke="#c7d2fe" />
            <text x="46" y="188" fill="#3730a3" font-size="10.2" font-weight="800">Bulk Modulus B (All 3 States)</text>
            <text x="46" y="208" fill="#0f172a" font-size="10" font-weight="700" font-family="${FONT_MONO}">B = −p / (ΔV/V)  •  k = 1/B</text>

            <rect x="34" y="240" width="258" height="60" rx="8" fill="#ffffff" stroke="#fda4af" />
            <text x="46" y="260" fill="#be123c" font-size="10.2" font-weight="800">Shear Modulus G (Solids only)</text>
            <text x="46" y="280" fill="#0f172a" font-size="10" font-weight="700" font-family="${FONT_MONO}">G = F/(Aθ)  •  Liquids: G = 0</text>

            <!-- Right Box: I-Beam & Sag Equation -->
            <rect x="320" y="48" width="260" height="270" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="334" y="60" width="212" height="22" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="440" y="75" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="700" font-family="${FONT_SANS}">WHY BRIDGE GIRDERS ARE I-SHAPED</text>

            <path d="M 396 102 L 504 102 L 504 120 L 460 120 L 460 190 L 504 190 L 504 208 L 396 208 L 396 190 L 440 190 L 440 120 L 396 120 Z" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.2" />
            <text x="514" y="114" fill="#be123c" font-size="9" font-weight="800">Comp.</text>
            <text x="514" y="158" fill="#64748b" font-size="9" font-weight="700">Neutral</text>
            <text x="514" y="202" fill="#047857" font-size="9" font-weight="800">Tension</text>
            <text x="382" y="158" text-anchor="end" fill="#312e81" font-size="10.5" font-weight="800">d</text>

            <rect x="334" y="232" width="232" height="68" rx="8" fill="#ffffff" stroke="#818cf8" />
            <text x="450" y="253" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">Sag δ = W l³ / (4 b d³ Y)</text>
            <text x="450" y="272" text-anchor="middle" fill="#4338ca" font-size="9.5" font-weight="600" font-family="${FONT_SANS}">Large depth d cuts sag ∝ 1/d³;</text>
            <text x="450" y="286" text-anchor="middle" fill="#4338ca" font-size="9.5" font-weight="600" font-family="${FONT_SANS}">Hollowed middle saves weight &amp; cost</text>
          </svg>
        `,
      },
    ],
  },

  9: {
    classLevel: 'XI',
    chapterNum: 9,
    chapterTitle: 'Mechanical Properties of Fluids',
    unitLabel: 'Unit VII: Properties of Bulk Matter',
    unitWeightage: 'Unit VII–IX Combined (20 Marks)',
    formulas: [
      {
        quantity: 'Hydrostatic Fluid Pressure ($P$)',
        formula: '$P = P_a + \\rho g h \\qquad (P_{\\text{gauge}} = \\rho g h)$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: "Pascal's Hydraulic Lift",
        formula: '$\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2} \\implies F_2 = F_1\\left(\\dfrac{A_2}{A_1}\\right)$',
        siUnit: '$\\text{N}$ (Pressure in $\\text{Pa}$)',
        dimensions: '$[M^1 L^1 T^{-2}]$ (Force)',
      },
      {
        quantity: 'Equation of Continuity ($Q$)',
        formula: '$A_1 v_1 = A_2 v_2 = Q$',
        siUnit: '$\\text{m}^3\\cdot\\text{s}^{-1}$ (Flux $Q$)',
        dimensions: '$[M^0 L^3 T^{-1}]$',
      },
      {
        quantity: "Bernoulli's Theorem (Energy/Vol)",
        formula: '$P + \\dfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$',
        siUnit: '$\\text{Pa}$ or $\\text{J}\\cdot\\text{m}^{-3}$',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: "Torricelli's Speed of Efflux ($v$)",
        formula: '$v = \\sqrt{2 g h}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Efflux Horizontal Range ($R$)',
        formula: '$R = 2\\sqrt{h(H - h)} \\quad (R_{\\max} = H \\text{ at } h = H/2)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Coefficient of Viscosity ($\\eta$)',
        formula: '$F = -\\eta A\\,\\dfrac{dv}{dx} \\implies \\eta = \\dfrac{F/A}{dv/dx}$',
        siUnit: '$\\text{Pa}\\cdot\\text{s}$ ($1\\text{ Pa s} = 10\\text{ poise}$)',
        dimensions: '$[M^1 L^{-1} T^{-1}]$',
      },
      {
        quantity: "Stokes' Viscous Drag ($F_v$)",
        formula: '$F_v = 6\\pi\\,\\eta\\,a\\,v$',
        siUnit: '$\\text{N}$',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Terminal Velocity ($v_t$)',
        formula: '$v_t = \\dfrac{2\\,a^2\\,(\\rho - \\sigma)\\,g}{9\\,\\eta} \\qquad (v_t \\propto a^2)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Surface Tension & Energy Density ($S$)',
        formula: '$S = \\dfrac{F}{l} = \\dfrac{\\Delta W}{\\Delta A}$',
        siUnit: '$\\text{N}\\cdot\\text{m}^{-1}$ or $\\text{J}\\cdot\\text{m}^{-2}$',
        dimensions: '$[M^1 L^0 T^{-2}]$',
      },
      {
        quantity: 'Excess Pressure: Drop / Air Bubble in Liquid',
        formula: '$\\Delta P = P_i - P_o = \\dfrac{2 S}{R}$ *(1 free surface)*',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Excess Pressure: Soap Bubble in Air',
        formula: '$\\Delta P = P_i - P_o = \\dfrac{4 S}{R}$ *(2 free surfaces)*',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: "Capillary Rise / Fall (Jurin's Law)",
        formula: '$h = \\dfrac{2\\,S\\,\\cos\\theta}{\\rho\\,g\\,a} \\qquad \\left(R_{\\text{men}} = \\dfrac{a}{\\cos\\theta}\\right)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Work Splitting 1 Drop into $N$ Droplets',
        formula: '$W = 4\\pi R^2 S\\,(N^{1/3} - 1)$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs9-g1',
        title: "Stokes' Terminal Velocity Curve (v vs. t) & Force Equilibrium",
        examFrequency: 'CBSE / JEE–NEET Core Graph',
        keyTakeaway:
          'Viscous drag $6\\pi\\eta a v$ rises with speed until $F_v + F_B = mg$, flattening $v(t)$ asymptotically at $v_t \\propto a^2$ (doubling radius quadruples $v_t$!).',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Velocity versus time graph for sphere falling in viscous fluid approaching terminal velocity vt and 4vt alongside vertical force balance">
            <defs>
              <marker id="xi11-fs9-g1-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
              <marker id="xi11-fs9-g1-rose" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
              </marker>
              <marker id="xi11-fs9-g1-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Stokes' Law Terminal Velocity v(t) &amp; Quadratic Scaling v_t ∝ a²</text>

            <!-- Gridlines inside plot x:78..398, y:56..268 -->
            <line x1="78" y1="92" x2="398" y2="92" stroke="#e2e8f0" stroke-dasharray="4 4" />
            <line x1="78" y1="150" x2="398" y2="150" stroke="#e2e8f0" stroke-dasharray="4 4" />
            <line x1="78" y1="210" x2="398" y2="210" stroke="#e2e8f0" stroke-dasharray="4 4" />

            <!-- Axes -->
            <line x1="78" y1="268" x2="78" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs9-g1-ax)" />
            <line x1="78" y1="268" x2="404" y2="268" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs9-g1-ax)" />
            <text x="410" y="272" fill="#0f172a" font-size="11.5" font-weight="700" font-family="${FONT_SANS}">Time t</text>
            <text x="78" y="46" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="${FONT_SANS}">Speed v(t)</text>

            <!-- Asymptotes vt (radius a -> y=224) and 4vt (radius 2a -> y=92) -->
            <line x1="78" y1="224" x2="394" y2="224" stroke="#0891b2" stroke-width="1.5" stroke-dasharray="5 4" />
            <text x="72" y="228" text-anchor="end" fill="#0369a1" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">v_t</text>
            <line x1="78" y1="92" x2="394" y2="92" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="5 4" />
            <text x="72" y="96" text-anchor="end" fill="#3730a3" font-size="10.5" font-weight="800" font-family="${FONT_MONO}">4v_t</text>

            <!-- Exponential curves -->
            <path d="M 78 268 C 118 238, 178 226, 392 224.5" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <rect x="248" y="198" width="126" height="20" rx="6" fill="#ecfeff" stroke="#22d3ee" />
            <text x="311" y="212" text-anchor="middle" fill="#155e75" font-size="9.5" font-weight="700">Radius a → v_t</text>

            <path d="M 78 268 C 142 152, 224 98, 392 93" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />
            <rect x="246" y="66" width="134" height="20" rx="6" fill="#eef2ff" stroke="#818cf8" />
            <text x="313" y="80" text-anchor="middle" fill="#312e81" font-size="9.5" font-weight="700">Radius 2a → 4 v_t</text>

            <!-- Right Panel: Force Balance Diagram at Terminal Speed -->
            <rect x="430" y="58" width="152" height="210" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="506" y="78" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">AT EQUILIBRIUM (a = 0)</text>

            <circle cx="506" cy="166" r="18" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
            <line x1="506" y1="148" x2="506" y2="104" stroke="#0284c7" stroke-width="2.5" marker-end="url(#xi11-fs9-g1-cyan)" />
            <text x="506" y="96" text-anchor="middle" fill="#0369a1" font-size="9.2" font-weight="800">F_v + F_B</text>
            <line x1="506" y1="184" x2="506" y2="232" stroke="#e11d48" stroke-width="2.5" marker-end="url(#xi11-fs9-g1-rose)" />
            <text x="506" y="246" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="800">mg (Weight)</text>

            <rect x="78" y="290" width="490" height="32" rx="8" fill="#ecfdf5" stroke="#10b981" />
            <text x="323" y="310" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800" font-family="${FONT_MONO}">6πηa v_t + (4/3)πa³σg = (4/3)πa³ρg   ⇒   v_t = 2a²(ρ−σ)g / (9η)</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs9-g2',
        title: "Bernoulli Pressure Drop & Torricelli's Symmetric Efflux Range",
        examFrequency: 'CBSE Derivation & JEE High-Yield',
        keyTakeaway:
          'Constriction accelerates flow ($v_2 > v_1$) reducing piezometer pressure ($P_2 < P_1$); open-tank efflux hits maximum range $R_{\\max} = H$ at mid-depth $h = H/2$.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Horizontal tapered pipe with piezometers showing pressure drop at throat alongside Torricelli water tank parabolic jets">
            <defs>
              <marker id="xi11-fs9-g2-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Bernoulli Constriction Piezometers &amp; Torricelli Efflux Range</text>

            <!-- LEFT CARD: Horizontal Constricted Pipe + Piezometers -->
            <rect x="20" y="48" width="276" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="34" y="60" width="212" height="20" rx="7" fill="#ecfeff" stroke="#22d3ee" />
            <text x="140" y="74" text-anchor="middle" fill="#155e75" font-size="9.5" font-weight="800">PRESSURE DROP AT FAST THROAT</text>

            <!-- Standpipes (P1 taller on wide x=78, P2 lower on narrow x=158) -->
            <rect x="74" y="98" width="16" height="86" fill="#ffffff" stroke="#475569" stroke-width="1.5" />
            <rect x="75" y="114" width="14" height="70" fill="#38bdf8" fill-opacity="0.7" />
            <text x="82" y="93" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">P₁ (High)</text>

            <rect x="150" y="128" width="16" height="68" fill="#ffffff" stroke="#475569" stroke-width="1.5" />
            <rect x="151" y="160" width="14" height="36" fill="#f59e0b" fill-opacity="0.7" />
            <text x="158" y="122" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="800">P₂ (Low)</text>

            <!-- Tapered horizontal pipe -->
            <path d="M 38 184 L 112 184 L 138 196 L 178 196 L 204 184 L 278 184 L 278 232 L 204 232 L 178 220 L 138 220 L 112 232 L 38 232 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
            <line x1="48" y1="208" x2="96" y2="208" stroke="#0284c7" stroke-width="2" marker-end="url(#xi11-fs9-g2-cyan)" />
            <line x1="138" y1="208" x2="176" y2="208" stroke="#e11d48" stroke-width="2.4" />
            <text x="72" y="250" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">Slow v₁</text>
            <text x="158" y="250" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="800">Fast v₂</text>
            <text x="242" y="250" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">P₁ &gt; P₂</text>

            <!-- RIGHT CARD: Torricelli Open Tank -->
            <rect x="308" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="322" y="60" width="206" height="20" rx="7" fill="#eef2ff" stroke="#818cf8" />
            <text x="425" y="74" text-anchor="middle" fill="#312e81" font-size="9.5" font-weight="800">TORRICELLI EFFLUX: v = √(2gh)</text>

            <!-- Tank -->
            <rect x="334" y="102" width="56" height="148" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
            <line x1="334" y1="102" x2="390" y2="102" stroke="#0369a1" stroke-width="2.2" />
            <line x1="322" y1="250" x2="564" y2="250" stroke="#334155" stroke-width="2.2" />

            <!-- Max range parabola from h = H/2 (y=176) -->
            <circle cx="390" cy="176" r="3" fill="#059669" />
            <path d="M 390 176 Q 470 178 538 250" fill="none" stroke="#059669" stroke-width="2.6" />
            <!-- Symmetric jets h and H-h meeting at same R_sym -->
            <circle cx="390" cy="140" r="2.8" fill="#4f46e5" />
            <path d="M 390 140 Q 454 146 502 250" fill="none" stroke="#4f46e5" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="390" cy="212" r="2.8" fill="#d97706" />
            <path d="M 390 212 Q 446 216 502 250" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3" />

            <text x="538" y="264" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">R_max=H</text>
            <text x="488" y="264" text-anchor="middle" fill="#4338ca" font-size="8.8" font-weight="700">h &amp; (H−h)</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="313" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800" font-family="${FONT_MONO}">P + ½ρv² + ρgh = const   |   v = √(2gh)   |   R = 2√[h(H−h)]</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs9-g3',
        title: "Capillary Rise Hyperbola (h ∝ 1/a) & Meniscus Contact Angle Geometry",
        examFrequency: 'CBSE / JEE Surface Tension Standard',
        keyTakeaway:
          'Liquid height varies inversely with capillary radius ($h = 2S\\cos\\theta / (\\rho g a)$); acute $\\theta < 90^\\circ$ rises (concave), obtuse $\\theta > 90^\\circ$ depresses (convex).',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Capillary rise hyperbolic curve h versus radius a alongside concave water and convex mercury menisci">
            <defs>
              <marker id="xi11-fs9-g3-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Jurin's Capillary Hyperbola (h ∝ 1/a) &amp; Meniscus Sign Flip</text>

            <!-- LEFT: h vs a Hyperbola Plot (x:70..336, y:62..262) -->
            <rect x="20" y="48" width="332" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <line x1="72" y1="226" x2="328" y2="226" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs9-g3-ax)" />
            <line x1="72" y1="264" x2="72" y2="62" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs9-g3-ax)" />
            <text x="334" y="230" fill="#0f172a" font-size="10.2" font-weight="700">a</text>
            <text x="72" y="57" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">Height h</text>
            <text x="64" y="230" text-anchor="end" fill="#64748b" font-size="9.5" font-weight="700">0</text>

            <!-- Water (θ < 90°, positive +h hyperbola h ∝ 1/a) -->
            <path d="M 86 78 C 102 152, 160 198, 314 214" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <rect x="132" y="88" width="166" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
            <text x="215" y="103" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">Water (θ &lt; 90°, +h ∝ 1/a)</text>

            <!-- Mercury (θ > 90°, negative depression below 0) -->
            <path d="M 88 260 C 120 246, 180 236, 314 231" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="5 3" stroke-linecap="round" />
            <text x="206" y="266" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="800">Mercury (θ = 140°, Depressed −h)</text>

            <!-- RIGHT: Two Menisci Close-ups -->
            <rect x="364" y="48" width="216" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="472" y="72" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">MENISCUS &amp; LAPLACE ΔP</text>

            <!-- Concave Water Box -->
            <rect x="380" y="86" width="184" height="86" rx="8" fill="#ffffff" stroke="#bae6fd" />
            <path d="M 412 104 L 412 156 L 464 156 L 464 104" fill="none" stroke="#334155" stroke-width="2" />
            <path d="M 413 116 Q 438 134 463 116 L 463 155 L 413 155 Z" fill="#38bdf8" fill-opacity="0.6" />
            <text x="514" y="120" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">Concave</text>
            <text x="514" y="135" text-anchor="middle" fill="#0e7490" font-size="9" font-weight="700">θ &lt; 90°</text>
            <text x="514" y="150" text-anchor="middle" fill="#0e7490" font-size="8.8" font-weight="700">R = a/cos θ</text>

            <!-- Convex Mercury Box -->
            <rect x="380" y="182" width="184" height="86" rx="8" fill="#ffffff" stroke="#fda4af" />
            <path d="M 412 198 L 412 254 L 464 254 L 464 198" fill="none" stroke="#334155" stroke-width="2" />
            <path d="M 413 226 Q 438 206 463 226 L 463 253 L 413 253 Z" fill="#94a3b8" fill-opacity="0.8" />
            <text x="514" y="216" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="800">Convex</text>
            <text x="514" y="231" text-anchor="middle" fill="#9f1239" font-size="9" font-weight="700">θ &gt; 90°</text>
            <text x="514" y="246" text-anchor="middle" fill="#9f1239" font-size="8.8" font-weight="700">h &lt; 0</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#fffbeb" stroke="#f59e0b" />
            <text x="300" y="313" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800" font-family="${FONT_MONO}">h = 2S cos θ / (ρ g a)  |  Short Tube (h' &lt; h): No Fountain, R' = hR/h'!</text>
          </svg>
        `,
      },
    ],
  },

  10: {
    classLevel: 'XI',
    chapterNum: 10,
    chapterTitle: 'Thermal Properties of Matter',
    unitLabel: 'Unit VII: Properties of Bulk Matter',
    unitWeightage: 'Unit VII–IX Combined (20 Marks)',
    formulas: [
      {
        quantity: 'Temperature Scale Conversion',
        formula: '$\\dfrac{t_C}{100} = \\dfrac{t_F - 32}{180} = \\dfrac{T - 273.15}{100}$',
        siUnit: '$\\text{K}$ ($^\\circ\\text{C},\\,{}^\\circ\\text{F}$)',
        dimensions: '$[K^1]$',
      },
      {
        quantity: 'Linear Thermal Expansion ($\\alpha_l$)',
        formula: '$\\Delta l = l\\,\\alpha_l\\,\\Delta T \\qquad (l\' = l(1 + \\alpha_l\\Delta T))$',
        siUnit: '$\\text{K}^{-1}$ (or $^\\circ\\text{C}^{-1}$)',
        dimensions: '$[K^{-1}]$',
      },
      {
        quantity: 'Isotropic Solid Expansion Ratio',
        formula: '$\\alpha_l : \\beta : \\gamma = 1 : 2 : 3 \\qquad (\\beta = 2\\alpha_l, \\; \\gamma = 3\\alpha_l)$',
        siUnit: '$\\text{K}^{-1}$',
        dimensions: '$[K^{-1}]$',
      },
      {
        quantity: 'Ideal Gas Volume Expansion (Const $P$)',
        formula: '$\\gamma_{\\text{ideal gas}} = \\dfrac{1}{V}\\left(\\dfrac{\\Delta V}{\\Delta T}\\right)_P = \\dfrac{1}{T}$',
        siUnit: '$\\text{K}^{-1}$',
        dimensions: '$[K^{-1}]$',
      },
      {
        quantity: 'Apparent Liquid Expansion in Vessel',
        formula: '$\\gamma_{\\text{app}} = \\gamma_{\\text{liquid}} - 3\\alpha_{\\text{solid}}$',
        siUnit: '$\\text{K}^{-1}$',
        dimensions: '$[K^{-1}]$',
      },
      {
        quantity: 'Specific Heat Capacity ($s$)',
        formula: '$\\Delta Q = m\\,s\\,\\Delta T \\implies s = \\dfrac{\\Delta Q}{m\\,\\Delta T}$',
        siUnit: '$\\text{J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^0 L^2 T^{-2} K^{-1}]$',
      },
      {
        quantity: 'Molar Specific Heat Capacity ($C$)',
        formula: '$\\Delta Q = \\mu\\,C\\,\\Delta T \\implies C = M_{\\text{mol}}\\,s$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}\\text{mol}^{-1}]$',
      },
      {
        quantity: 'Latent Heat of Phase Change ($L$)',
        formula: '$Q = m\\,L \\qquad (L_f = 333\\text{ kJ/kg}, \\; L_v = 2260\\text{ kJ/kg})$',
        siUnit: '$\\text{J}\\cdot\\text{kg}^{-1}$',
        dimensions: '$[M^0 L^2 T^{-2}]$',
      },
      {
        quantity: 'Principle of Calorimetry',
        formula: '$\\sum Q_{\\text{lost}} = \\sum Q_{\\text{gained}} \\implies m_1 s_1(T_1 - T_f) = m_2 s_2(T_f - T_2)$',
        siUnit: '$\\text{J}$ (Heat)',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Thermal Conduction Heat Current ($H$)',
        formula: '$H = \\dfrac{\\Delta Q}{\\Delta t} = K\\,A\\,\\dfrac{T_1 - T_2}{L}$',
        siUnit: '$\\text{W}$ ($\\text{J}\\cdot\\text{s}^{-1}$)',
        dimensions: '$[M^1 L^2 T^{-3}]$',
      },
      {
        quantity: 'Coefficient of Thermal Conductivity ($K$)',
        formula: '$K = \\dfrac{H\\,L}{A\\,\\Delta T}$',
        siUnit: '$\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^1 T^{-3} K^{-1}]$',
      },
      {
        quantity: 'Thermal Resistance ($R_{\\text{th}}$)',
        formula: '$R_{\\text{th}} = \\dfrac{L}{K\\,A} \\qquad \\left(H = \\dfrac{T_1 - T_2}{R_{\\text{th}}}\\right)$',
        siUnit: '$\\text{K}\\cdot\\text{W}^{-1}$',
        dimensions: '$[M^{-1} L^{-2} T^3 K^1]$',
      },
      {
        quantity: 'Series & Parallel Composite Conductivities',
        formula: '$K_s = \\dfrac{2K_1K_2}{K_1 + K_2}$ *(equal $L$)* $\\;\\;\\; K_p = \\dfrac{K_1 + K_2}{2}$ *(equal $A$)*',
        siUnit: '$\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^1 T^{-3} K^{-1}]$',
      },
      {
        quantity: "Wien's Displacement Law",
        formula: '$\\lambda_m\\,T = b \\qquad (b = 2.9 \\times 10^{-3}\\text{ m}\\cdot\\text{K})$',
        siUnit: '$\\text{m}\\cdot\\text{K}$ (for $b$)',
        dimensions: '$[M^0 L^1 T^0 K^1]$',
      },
      {
        quantity: 'Stefan–Boltzmann Radiation Law',
        formula: '$H = e\\,\\sigma\\,A\\,T^4 \\qquad (\\sigma = 5.67 \\times 10^{-8}\\text{ W m}^{-2}\\text{ K}^{-4})$',
        siUnit: '$\\text{W}$ (for $H$)',
        dimensions: '$[M^1 L^0 T^{-3} K^{-4}]$ (for $\\sigma$)',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs10-g1',
        title: 'Phase-Change Heating Curve of Water (−20°C Ice → 120°C Steam)',
        examFrequency: 'CBSE / JEE–NEET Core Thermometry Curve',
        keyTakeaway:
          'Sensible heat raises temperature along sloped lines (slope ∝ 1/ms), while latent heat melts ice at 0°C (333 kJ/kg) and boils water at 100°C (2260 kJ/kg) at strictly constant T.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Temperature versus heat supplied curve for water from -20 C to 120 C showing flat melting plateau at 0 C and wide boiling plateau at 100 C">
            <defs>
              <marker id="xi11-fs10-g1-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Heating Curve of 1 kg Water: Sensible Heat vs. Latent Heat Plateaus</text>

            <!-- Grid lines for 0 C (y=218) and 100 C (y=110) -->
            <line x1="78" y1="218" x2="560" y2="218" stroke="#cbd5e1" stroke-dasharray="4 4" />
            <line x1="78" y1="110" x2="560" y2="110" stroke="#cbd5e1" stroke-dasharray="4 4" />

            <!-- Axes -->
            <line x1="78" y1="262" x2="566" y2="262" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs10-g1-ax)" />
            <line x1="78" y1="262" x2="78" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs10-g1-ax)" />
            <text x="322" y="282" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700" font-family="${FONT_SANS}">Heat Supplied Q (kJ/kg)</text>
            <text x="68" y="64" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700">T(°C)</text>

            <text x="70" y="246" text-anchor="end" fill="#475569" font-size="9.5" font-weight="700">−20</text>
            <text x="70" y="222" text-anchor="end" fill="#0369a1" font-size="10" font-weight="800">0</text>
            <text x="70" y="114" text-anchor="end" fill="#be123c" font-size="10" font-weight="800">100</text>
            <text x="70" y="78" text-anchor="end" fill="#64748b" font-size="9.5" font-weight="700">120</text>

            <!-- Exact scaled polyline segments:
                 -20C(78,242) -> 0C(96,218) -> melt(146,218) -> 100C(208,110) -> boil(496,110) -> 120C(534,76) -->
            <polyline points="78,242 96,218 146,218 208,110 496,110 534,76" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" />

            <!-- Highlight Phase Plateaus -->
            <line x1="96" y1="218" x2="146" y2="218" stroke="#059669" stroke-width="4.5" />
            <line x1="208" y1="110" x2="496" y2="110" stroke="#e11d48" stroke-width="4.5" />

            <!-- Callouts -->
            <rect x="88" y="226" width="76" height="20" rx="6" fill="#ecfdf5" stroke="#10b981" />
            <text x="126" y="240" text-anchor="middle" fill="#065f46" font-size="8.8" font-weight="800">L_f (333 kJ)</text>

            <text x="158" y="160" text-anchor="end" fill="#0369a1" font-size="9.5" font-weight="800">Liquid Water</text>
            <text x="158" y="173" text-anchor="end" fill="#0369a1" font-size="8.8" font-weight="700">419 kJ</text>

            <rect x="278" y="80" width="154" height="22" rx="6" fill="#fff1f2" stroke="#fda4af" />
            <text x="355" y="95" text-anchor="middle" fill="#9f1239" font-size="9.5" font-weight="800">L_v = 2260 kJ/kg (~6.8× L_f!)</text>

            <text x="536" y="68" text-anchor="end" fill="#b45309" font-size="9.2" font-weight="800">Steam</text>

            <rect x="78" y="294" width="484" height="30" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="320" y="313" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800" font-family="${FONT_MONO}">Slope ΔT/ΔQ = 1/(m s)   |   Melting (0°C) &amp; Boiling (100°C): T = Constant</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs10-g2',
        title: 'Anomalous Expansion of Water (0°C – 10°C): Minimum Volume & Peak Density at 4°C',
        examFrequency: 'CBSE Board / NEET High-Yield Conceptual',
        keyTakeaway:
          'Heating water from 0°C to 4°C breaks open ice-like clusters, making volume minimum and density maximum (1000 kg m⁻³) at 4°C.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Dual chart showing minimum specific volume and maximum density of water occurring at 4 degrees Celsius">
            <defs>
              <marker id="xi11-fs10-g2-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Anomalous Water Expansion (0°C – 10°C) Around 4°C</text>

            <!-- LEFT CARD: Volume vs T -->
            <rect x="20" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="156" y="70" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="800">VOLUME OF 1 kg WATER</text>
            <line x1="60" y1="226" x2="268" y2="226" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs10-g2-ax)" />
            <line x1="60" y1="234" x2="60" y2="90" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs10-g2-ax)" />
            <line x1="138" y1="96" x2="138" y2="226" stroke="#0284c7" stroke-dasharray="4 3" stroke-width="1.4" />
            <path d="M 60 166 Q 100 192 138 192 Q 194 192 252 114" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <circle cx="138" cy="192" r="4.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.3" />
            <text x="138" y="242" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">4°C (V_min)</text>
            <text x="64" y="242" text-anchor="middle" fill="#64748b" font-size="8.8">0°C</text>
            <text x="248" y="242" text-anchor="middle" fill="#64748b" font-size="8.8">10°C</text>

            <!-- RIGHT CARD: Density vs T -->
            <rect x="308" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="444" y="70" text-anchor="middle" fill="#3730a3" font-size="10.2" font-weight="800">DENSITY ρ(T) PEAK AT 4°C</text>
            <line x1="348" y1="226" x2="556" y2="226" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs10-g2-ax)" />
            <line x1="348" y1="234" x2="348" y2="90" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs10-g2-ax)" />
            <line x1="426" y1="96" x2="426" y2="226" stroke="#4f46e5" stroke-dasharray="4 3" stroke-width="1.4" />
            <path d="M 348 148 Q 388 122 426 122 Q 482 122 540 190" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />
            <circle cx="426" cy="122" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.3" />
            <text x="426" y="109" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">1000 kg/m³</text>
            <text x="426" y="242" text-anchor="middle" fill="#3730a3" font-size="9.5" font-weight="800">4°C (ρ_max)</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="313" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800" font-family="${FONT_MONO}">0°C → 4°C: dV/dT &lt; 0 (Contracts)   |   4°C Water Sinks to Lake Floor → Aquatic Life Survives</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs10-g3',
        title: "Blackbody Spectral Curves: Wien's Peak Shift (λ_m T = b) & Stefan's T⁴ Power",
        examFrequency: 'CBSE / JEE–NEET Thermal Radiation Standard',
        keyTakeaway:
          'Raising absolute temperature T drives peak intensity λ_m sharply leftward into shorter UV/blue wavelengths while total emitted area grows steeply as T⁴.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Blackbody spectral intensity curves at T1, T2, T3 showing Wien displacement toward shorter wavelengths">
            <defs>
              <marker id="xi11-fs10-g3-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
              <linearGradient id="xi11-fs10-vis" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.25" />
                <stop offset="30%" stop-color="#2563eb" stop-opacity="0.25" />
                <stop offset="60%" stop-color="#10b981" stop-opacity="0.25" />
                <stop offset="85%" stop-color="#eab308" stop-opacity="0.25" />
                <stop offset="100%" stop-color="#ef4444" stop-opacity="0.25" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Blackbody Radiation: Wien’s Shift &amp; Stefan–Boltzmann Area (∝ T⁴)</text>

            <!-- Visible light spectrum band -->
            <rect x="158" y="64" width="88" height="196" fill="url(#xi11-fs10-vis)" />
            <text x="202" y="78" text-anchor="middle" fill="#312e81" font-size="8.8" font-weight="800">VISIBLE BAND</text>

            <line x1="78" y1="260" x2="546" y2="260" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs10-g3-ax)" />
            <line x1="78" y1="260" x2="78" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs10-g3-ax)" />
            <text x="554" y="264" fill="#0f172a" font-size="10.8" font-weight="700">λ</text>
            <text x="72" y="64" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700">I_λ</text>

            <!-- T3 (High) -->
            <path d="M 88 258 C 122 248, 152 86, 192 86 C 242 86, 306 232, 526 256" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
            <circle cx="192" cy="86" r="4.5" fill="#2563eb" />
            <line x1="192" y1="86" x2="192" y2="260" stroke="#2563eb" stroke-dasharray="4 3" />
            <text x="192" y="274" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="800">λ_m3</text>
            <text x="272" y="96" fill="#1d4ed8" font-size="9.5" font-weight="800">T₃ (Hot Blue-White)</text>

            <!-- T2 (Medium) -->
            <path d="M 102 258 C 148 250, 194 148, 242 148 C 302 148, 376 238, 526 257" fill="none" stroke="#d97706" stroke-width="2.6" stroke-linecap="round" />
            <circle cx="242" cy="148" r="4" fill="#d97706" />
            <line x1="242" y1="148" x2="242" y2="260" stroke="#d97706" stroke-dasharray="4 3" />
            <text x="242" y="274" text-anchor="middle" fill="#b45309" font-size="9" font-weight="800">λ_m2</text>
            <text x="336" y="156" fill="#b45309" font-size="9.5" font-weight="800">T₂ (Sun ~5800 K)</text>

            <!-- T1 (Cool) -->
            <path d="M 122 258 C 194 254, 260 202, 314 202 C 378 202, 444 246, 526 258" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round" />
            <circle cx="314" cy="202" r="4" fill="#e11d48" />
            <line x1="314" y1="202" x2="314" y2="260" stroke="#e11d48" stroke-dasharray="4 3" />
            <text x="314" y="274" text-anchor="middle" fill="#be123c" font-size="9" font-weight="800">λ_m1</text>
            <text x="394" y="210" fill="#be123c" font-size="9.5" font-weight="800">T₁ (Red / IR)</text>

            <rect x="78" y="294" width="468" height="30" rx="8" fill="#fff1f2" stroke="#fda4af" />
            <text x="312" y="313" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800" font-family="${FONT_MONO}">Wien: λ_m T = 2.9×10⁻³ m·K   |   Stefan: H = e σ A T⁴</text>
          </svg>
        `,
      },
    ],
  },

  11: {
    classLevel: 'XI',
    chapterNum: 11,
    chapterTitle: 'Thermodynamics',
    unitLabel: 'Unit VIII: Thermodynamics',
    unitWeightage: 'Unit VII–IX Combined (20 Marks)',
    formulas: [
      {
        quantity: 'First Law of Thermodynamics',
        formula: '$\\Delta Q = \\Delta U + \\Delta W \\qquad (\\text{Physics Convention})$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Mechanical Thermodynamic Work ($W$)',
        formula: '$W = \\displaystyle\\int_{V_1}^{V_2} P\\,dV = \\text{Area under } P\\text{–}V \\text{ curve}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Internal Energy Change (Any Ideal Gas Process)',
        formula: '$\\Delta U = \\mu\\,C_v\\,\\Delta T \\qquad (\\text{State Function})$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: "Mayer's Relation",
        formula: '$C_p - C_v = R \\qquad (R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1})$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}\\text{mol}^{-1}]$',
      },
      {
        quantity: 'Adiabatic Ratio / Index ($\\gamma$)',
        formula: '$\\gamma = \\dfrac{C_p}{C_v} > 1 \\qquad \\left(C_v = \\dfrac{R}{\\gamma - 1}, \\; C_p = \\dfrac{\\gamma R}{\\gamma - 1}\\right)$',
        siUnit: 'Unitless',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Isothermal State & Work ($T = \\text{const}$)',
        formula: '$P V = \\text{const}; \\quad W = \\mu R T\\,\\ln\\dfrac{V_2}{V_1} = 2.303\\,\\mu R T\\log_{10}\\dfrac{P_1}{P_2}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: "Adiabatic Relations (Poisson's Equations)",
        formula: '$P V^\\gamma = \\text{const}, \\quad T V^{\\gamma - 1} = \\text{const}, \\quad T^\\gamma P^{1 - \\gamma} = \\text{const}$',
        siUnit: 'State Law',
        dimensions: 'Invariant along $\\Delta Q = 0$',
      },
      {
        quantity: 'Adiabatic Work Done ($\\Delta Q = 0$)',
        formula: '$W_{\\text{adi}} = \\dfrac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\dfrac{\\mu R(T_1 - T_2)}{\\gamma - 1} = -\\Delta U$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Isobaric Work & Heat ($P = \\text{const}$)',
        formula: '$W = P(V_2 - V_1) = \\mu R\\Delta T; \\qquad \\Delta Q = \\mu C_p\\Delta T$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Isochoric Work & Heat ($V = \\text{const}$)',
        formula: '$W = 0; \\qquad \\Delta Q = \\Delta U = \\mu C_v\\Delta T$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Cyclic Process Net Energy ($A \\to A$)',
        formula: '$\\Delta U_{\\text{cycle}} = 0 \\implies \\Delta Q_{\\text{net}} = W_{\\text{net}} = \\pm\\text{Loop Area}$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Isothermal vs. Adiabatic Slope Ratio',
        formula: '$\\left(\\dfrac{dP}{dV}\\right)_{\\text{adi}} = \\gamma\\left(\\dfrac{dP}{dV}\\right)_{\\text{iso}} = -\\gamma\\dfrac{P}{V}$',
        siUnit: '$\\text{Pa}\\cdot\\text{m}^{-3}$',
        dimensions: '$[M^1 L^{-4} T^{-2}]$',
      },
      {
        quantity: 'Gaseous Elastic Bulk Moduli ($B$)',
        formula: '$B_{\\text{iso}} = P; \\qquad B_{\\text{adi}} = \\gamma P \\quad \\left(\\dfrac{B_{\\text{adi}}}{B_{\\text{iso}}} = \\gamma\\right)$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs11-g1',
        title: 'Master 4-Process P–V Curves From Common Initial State (V₁, P₁)',
        examFrequency: 'CBSE / JEE–NEET Essential Curve',
        keyTakeaway:
          'Starting from (V₁, P₁), expansion shows W_isobaric > W_isothermal > W_adiabatic, whereas compression reverses magnitudes: |W_adiabatic| > |W_isothermal| > |W_isobaric|.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Four thermodynamic P-V curves Isobaric, Isothermal, Adiabatic, and Isochoric branching from one initial point">
            <defs>
              <marker id="xi11-fs11-g1-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Four Thermodynamic Processes on a P–V Indicator Diagram</text>

            <line x1="88" y1="264" x2="516" y2="264" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs11-g1-ax)" />
            <line x1="88" y1="264" x2="88" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs11-g1-ax)" />
            <text x="524" y="268" fill="#0f172a" font-size="10.8" font-weight="700">V</text>
            <text x="80" y="64" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700">P</text>

            <!-- Origin/Common state (V1=190, P1=136) -->
            <!-- 1. Isobaric horizontal line (190,136) -> (426,136) -->
            <line x1="190" y1="136" x2="426" y2="136" stroke="#059669" stroke-width="3" stroke-linecap="round" />
            <text x="436" y="140" fill="#065f46" font-size="9.8" font-weight="800">Isobaric (P = const)</text>

            <!-- 2. Isothermal curve (blue): (190,136) -> (426,204) -->
            <path d="M 190 136 Q 290 178 426 204" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <text x="436" y="207" fill="#0369a1" font-size="9.8" font-weight="800">Isothermal (T = const)</text>

            <!-- 3. Adiabatic steeper curve (rose): (190,136) -> (426,238) -->
            <path d="M 190 136 Q 278 202 426 238" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />
            <text x="436" y="241" fill="#be123c" font-size="9.8" font-weight="800">Adiabatic (ΔQ = 0)</text>

            <!-- 4. Isochoric vertical line: (190,136) -> (190,248) -->
            <line x1="190" y1="136" x2="190" y2="246" stroke="#7c3aed" stroke-width="3" stroke-linecap="round" />
            <text x="182" y="218" text-anchor="end" fill="#5b21b6" font-size="9.6" font-weight="800">Isochoric</text>
            <text x="182" y="232" text-anchor="end" fill="#5b21b6" font-size="9">(W = 0)</text>

            <circle cx="190" cy="136" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="1.5" />
            <text x="178" y="128" text-anchor="end" fill="#0f172a" font-size="10" font-weight="800">(V₁, P₁)</text>

            <rect x="88" y="294" width="444" height="30" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="310" y="313" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800" font-family="${FONT_MONO}">Expansion: W_isobaric &gt; W_isothermal &gt; W_adiabatic &gt; W_isochoric (0)</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs11-g2',
        title: 'Closed Cyclic Loops (Clockwise vs. Anticlockwise) & Path Independence',
        examFrequency: 'CBSE / JEE Indicator Diagram Standard',
        keyTakeaway:
          'Net cyclic work equals enclosed area (+ clockwise, − anticlockwise) while ΔU_cycle = 0; between distinct endpoints A→B, ΔU stays identical along every path.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Side by side schematic comparing clockwise cyclic P-V loop and path independence between two states A and B">
            <defs>
              <marker id="xi11-fs11-g2-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Cyclic Net Work (ΔU = 0) &amp; Two-Path Energy Conservation</text>

            <!-- LEFT: Clockwise Cycle -->
            <rect x="20" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="156" y="70" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">CYCLIC LOOP: ΔQ_net = W_net</text>
            <line x1="60" y1="234" x2="264" y2="234" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs11-g2-ax)" />
            <line x1="60" y1="242" x2="60" y2="90" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs11-g2-ax)" />
            <rect x="96" y="114" width="124" height="84" fill="#d1fae5" stroke="#059669" stroke-width="2.6" />
            <text x="158" y="152" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="800">Clockwise</text>
            <text x="158" y="168" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="800">W = +ΔP·ΔV</text>

            <!-- RIGHT: Path Independence A->B -->
            <rect x="308" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="444" y="70" text-anchor="middle" fill="#3730a3" font-size="10.2" font-weight="800">PATH INDEPENDENCE OF ΔU</text>
            <line x1="348" y1="234" x2="552" y2="234" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs11-g2-ax)" />
            <line x1="348" y1="242" x2="348" y2="90" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs11-g2-ax)" />
            <polyline points="384,202 384,116 520,116" fill="none" stroke="#4f46e5" stroke-width="2.6" />
            <polyline points="384,202 520,202 520,116" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 3" />
            <circle cx="384" cy="202" r="4.5" fill="#0f172a" />
            <circle cx="520" cy="116" r="4.5" fill="#059669" />
            <text x="376" y="212" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">A</text>
            <text x="530" y="116" fill="#065f46" font-size="9.5" font-weight="800">B</text>
            <text x="452" y="106" text-anchor="middle" fill="#3730a3" font-size="9" font-weight="800">Path 1</text>
            <text x="452" y="218" text-anchor="middle" fill="#b45309" font-size="9" font-weight="800">Path 2</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="313" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800" font-family="${FONT_MONO}">Clockwise: W &gt; 0 | Anticlockwise: W &lt; 0   •   ΔU(A→B) = μ C_v (T_B − T_A) Always!</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs11-g3',
        title: 'Isothermal vs. Adiabatic Intersection Tangents (Slope_adi = γ Slope_iso)',
        examFrequency: 'CBSE 3-Mark Slope Derivation',
        keyTakeaway:
          'At every intersection point (V₀, P₀), the adiabatic tangent drops exactly γ = C_p / C_v times steeper than the isothermal tangent.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Intersection point on P-V diagram comparing tangent slopes of isothermal and steeper adiabatic curves">
            <defs>
              <marker id="xi11-fs11-g3-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Slope Comparison at Intersection: (dP/dV)_adi = γ (dP/dV)_iso</text>

            <line x1="90" y1="260" x2="516" y2="260" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs11-g3-ax)" />
            <line x1="90" y1="260" x2="90" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs11-g3-ax)" />
            <text x="524" y="264" fill="#0f172a" font-size="10.8" font-weight="700">V</text>
            <text x="82" y="64" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700">P</text>

            <!-- Curves crossing at (250, 152) -->
            <path d="M 142 94 Q 194 128 250 152 Q 332 184 468 206" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <path d="M 176 74 Q 212 118 250 152 Q 318 204 456 238" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />

            <!-- Tangents at (250, 152) -->
            <line x1="176" y1="120" x2="364" y2="201" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="196" y1="100" x2="338" y2="244" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4 3" />

            <circle cx="250" cy="152" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="1.4" />
            <text x="262" y="142" fill="#0f172a" font-size="10" font-weight="800">(V₀, P₀)</text>

            <text x="458" y="196" text-anchor="end" fill="#0369a1" font-size="9.8" font-weight="800">Isothermal (Slope = −P₀/V₀)</text>
            <text x="458" y="248" text-anchor="end" fill="#be123c" font-size="9.8" font-weight="800">Adiabatic (Slope = −γ P₀/V₀)</text>

            <rect x="90" y="294" width="430" height="30" rx="8" fill="#fff1f2" stroke="#fda4af" />
            <text x="305" y="313" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800" font-family="${FONT_MONO}">γ = C_p / C_v &gt; 1  ⇒  Adiabatic Curve Is Steeper + B_adi = γ P</text>
          </svg>
        `,
      },
    ],
  },

  12: {
    classLevel: 'XI',
    chapterNum: 12,
    chapterTitle: 'Kinetic Theory',
    unitLabel: 'Unit IX: Behaviour of Perfect Gases & KTG',
    unitWeightage: 'Unit VII–IX Combined (20 Marks)',
    formulas: [
      {
        quantity: 'Ideal Gas Equation of State',
        formula: '$PV = \\mu R T = N k_B T = n k_B T V$',
        siUnit: 'State Law ($P$ in $\\text{Pa}$, $V$ in $\\text{m}^3$)',
        dimensions: 'Energy: $[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Universal Gas Constant ($R$)',
        formula: '$R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1} = N_A k_B$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}\\text{mol}^{-1}]$',
      },
      {
        quantity: 'Boltzmann Constant ($k_B$)',
        formula: '$k_B = \\dfrac{R}{N_A} = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$',
        siUnit: '$\\text{J}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}]$',
      },
      {
        quantity: 'Kinetic Pressure of an Ideal Gas',
        formula: '$P = \\dfrac{1}{3} n m \\overline{v^2} = \\dfrac{1}{3} \\rho v_{\\text{rms}}^2$',
        siUnit: '$\\text{Pa}$ ($\\text{N}\\cdot\\text{m}^{-2}$)',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Pressure–Translational Energy Density',
        formula: '$P = \\dfrac{2}{3} \\left(\\dfrac{E_{\\text{trans}}}{V}\\right)$',
        siUnit: '$\\text{Pa} = \\text{J}\\cdot\\text{m}^{-3}$',
        dimensions: '$[M^1 L^{-1} T^{-2}]$',
      },
      {
        quantity: 'Average Translational KE per Molecule',
        formula: '$\\overline{E} = \\dfrac{1}{2} m \\overline{v^2} = \\dfrac{3}{2} k_B T \\qquad (\\text{1 mol: } \\frac{3}{2}RT)$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Root Mean Square (RMS) Speed ($v_{\\text{rms}}$)',
        formula: '$v_{\\text{rms}} = \\sqrt{\\dfrac{3 R T}{M}} = \\sqrt{\\dfrac{3 k_B T}{m}} = \\sqrt{\\dfrac{3 P}{\\rho}}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Molecular Speed Ordering (RMS : Avg : MP)',
        formula: '$v_{\\text{rms}} : v_{\\text{avg}} : v_{\\text{mp}} = \\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2} \\approx 1.73 : 1.60 : 1.41$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$ (Ratio Unitless)',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Equipartition Energy per Degree of Freedom',
        formula: '$E_{\\text{1 DOF}} = \\dfrac{1}{2} k_B T \\qquad (\\text{Active Vibrational Mode: } k_B T)$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Internal Energy & Gas Molar Specific Heats',
        formula: '$U = \\dfrac{f}{2} \\mu R T; \\quad C_v = \\dfrac{f}{2} R, \\quad C_p = \\left(\\dfrac{f}{2} + 1\\right) R$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}\\text{mol}^{-1}]$',
      },
      {
        quantity: 'Adiabatic Ratio / Index ($\\gamma$)',
        formula: '$\\gamma = \\dfrac{C_p}{C_v} = 1 + \\dfrac{2}{f} \\qquad (\\text{Mono } 1.67, \\; \\text{Dia } 1.40, \\; \\text{Poly } 1.33)$',
        siUnit: 'Unitless',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Specific Heat of Solids (Dulong & Petit) & Water',
        formula: '$C_{\\text{solid}} = 3 R \\approx 25\\text{ J mol}^{-1}\\text{K}^{-1}; \\qquad C_{\\text{water}} = 9 R \\approx 75\\text{ J mol}^{-1}\\text{K}^{-1}$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}\\text{mol}^{-1}]$',
      },
      {
        quantity: 'Ideal Gas Mixture Heat Capacity ($C_{v,\\text{mix}}, \\gamma_{\\text{mix}}$)',
        formula: '$C_{v,\\text{mix}} = \\dfrac{\\mu_1 C_{v1} + \\mu_2 C_{v2}}{\\mu_1 + \\mu_2}; \\qquad \\gamma_{\\text{mix}} = \\dfrac{\\mu_1 C_{p1} + \\mu_2 C_{p2}}{\\mu_1 C_{v1} + \\mu_2 C_{v2}}$',
        siUnit: '$\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
        dimensions: '$[M^1 L^2 T^{-2} K^{-1}\\text{mol}^{-1}]$',
      },
      {
        quantity: 'Mean Free Path ($\\ell$)',
        formula: '$\\ell = \\dfrac{1}{\\sqrt{2}\\,n\\,\\pi d^2} = \\dfrac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Collision Frequency ($\\nu_{\\text{coll}}$)',
        formula: '$\\nu_{\\text{coll}} = \\dfrac{\\bar{v}}{\\ell} = \\sqrt{2}\\,n\\,\\pi d^2\\,\\bar{v}$',
        siUnit: '$\\text{s}^{-1}$ ($\\text{Hz}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs12-g1',
        title: 'Real Gas Deviation Curves: PV / (μT) vs. Pressure P at T₁ > T₂ > T₃',
        examFrequency: 'NCERT Essential Real vs. Ideal Plot',
        keyTakeaway:
          'All real gases converge monotonically onto the Ideal Gas horizontal line PV/(μT) = R as pressure P → 0, following the ideal equation most closely at high T and low P.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Plot of PV over mu T versus pressure P for three temperatures T1 above T2 above T3 converging to ideal gas constant R at zero pressure">
            <defs>
              <marker id="xi11-fs12-g1-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Real Gases Approaching Ideal Gas Constant R as P → 0</text>

            <line x1="92" y1="262" x2="516" y2="262" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs12-g1-ax)" />
            <line x1="92" y1="262" x2="92" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs12-g1-ax)" />
            <text x="524" y="266" fill="#0f172a" font-size="10.8" font-weight="700">P</text>
            <text x="82" y="64" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700">PV / μT</text>

            <!-- Ideal gas line at y=166 -->
            <line x1="92" y1="166" x2="494" y2="166" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6 4" />
            <circle cx="92" cy="166" r="5" fill="#0f172a" />
            <text x="80" y="170" text-anchor="end" fill="#0f172a" font-size="10.8" font-weight="800">R</text>
            <rect x="372" y="144" width="114" height="19" rx="5" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="429" y="157" text-anchor="middle" fill="#334155" font-size="9" font-weight="800">Ideal Gas (R)</text>

            <!-- Curves -->
            <path d="M 92 166 Q 238 158 470 112" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <text x="478" y="114" fill="#0369a1" font-size="9.8" font-weight="800">T₁ (Highest)</text>

            <path d="M 92 166 Q 204 188 312 178 T 470 132" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
            <text x="478" y="136" fill="#065f46" font-size="9.8" font-weight="800">T₂</text>

            <path d="M 92 166 Q 196 244 294 224 T 470 178" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />
            <text x="478" y="182" fill="#be123c" font-size="9.8" font-weight="800">T₃ (Lowest)</text>

            <rect x="92" y="294" width="424" height="30" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="304" y="313" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800" font-family="${FONT_MONO}">T₁ &gt; T₂ &gt; T₃   •   Real Gases Follow PV = μRT at Low P &amp; High T</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs12-g2',
        title: 'Molecular Speed Distribution N(v) vs. Speed v (T₁ < T₂)',
        examFrequency: 'JEE / NEET Speed Comparison Standard',
        keyTakeaway:
          'Heating a gas shifts the distribution peak rightward and lowers peak height while preserving total area N; speed order always satisfies v_mp < v_avg < v_rms.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Molecular speed distribution curves at cold T1 and hot T2 temperatures showing rightward shift, curve flattening, and v_mp less than v_avg less than v_rms">
            <defs>
              <marker id="xi11-fs12-g2-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Molecular Speed Distribution: v_mp &lt; v_avg &lt; v_rms</text>

            <line x1="78" y1="256" x2="536" y2="256" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs12-g2-ax)" />
            <line x1="78" y1="256" x2="78" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-fs12-g2-ax)" />
            <text x="544" y="260" fill="#0f172a" font-size="10.8" font-weight="700">Speed v</text>
            <text x="68" y="64" text-anchor="end" fill="#0f172a" font-size="10.2" font-weight="700">N(v)</text>

            <!-- T1 (300 K) tall narrow curve -->
            <path d="M 78 256 C 122 250, 152 84, 198 84 C 248 84, 294 238, 412 255" fill="#e0f2fe" fill-opacity="0.55" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
            <rect x="130" y="54" width="128" height="22" rx="6" fill="#e0f2fe" stroke="#38bdf8" />
            <text x="194" y="69" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">Cool Gas T₁ (300 K)</text>

            <!-- Vertical lines for T1 speeds: v_mp(198), v_avg(224), v_rms(248) -->
            <line x1="198" y1="84" x2="198" y2="256" stroke="#0369a1" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="224" y1="126" x2="224" y2="256" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="248" y1="168" x2="248" y2="256" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3" />
            <text x="194" y="272" text-anchor="middle" fill="#0369a1" font-size="8.8" font-weight="800">v_mp</text>
            <text x="224" y="272" text-anchor="middle" fill="#059669" font-size="8.8" font-weight="800">v_avg</text>
            <text x="254" y="272" text-anchor="middle" fill="#b45309" font-size="8.8" font-weight="800">v_rms</text>

            <!-- T2 (900 K) flattened shifted curve -->
            <path d="M 78 256 C 154 252, 232 146, 308 146 C 388 146, 446 240, 522 254" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />
            <rect x="316" y="114" width="136" height="22" rx="6" fill="#fff1f2" stroke="#fda4af" />
            <text x="384" y="129" text-anchor="middle" fill="#9f1239" font-size="9.5" font-weight="800">Hot Gas T₂ &gt; T₁ (Peak Drops)</text>

            <rect x="78" y="294" width="444" height="30" rx="8" fill="#fef3c7" stroke="#fbbf24" />
            <text x="300" y="313" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800" font-family="${FONT_MONO}">Area Under Curve = Total Molecules N   |   v_rms : v_avg : v_mp = 1.73 : 1.60 : 1.41</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs12-g3',
        title: 'Mean Free Path Collision Cylinder (π d² v̄Δt) & Degrees of Freedom γ Chart',
        examFrequency: 'CBSE & JEE/NEET Equipartition + Mean Free Path',
        keyTakeaway:
          'Increasing molecular geometry f reduces adiabatic ratio γ = 1 + 2/f (1.67 → 1.40 → 1.33 → 1.29), while larger molecular diameter d shrinks mean free path as ℓ ∝ 1/d².',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Dual panel showing collision cylinder for mean free path and adiabatic ratio gamma comparison across Monoatomic, Diatomic, Polyatomic, and Hot Diatomic gases">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Collision Cylinder (ℓ = 1/√2 n π d²) &amp; Adiabatic Ratio γ = 1 + 2/f</text>

            <!-- LEFT: Collision Cylinder + Zig-Zag -->
            <rect x="20" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="156" y="70" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">COLLISION CYLINDER (Area = π d²)</text>
            <rect x="64" y="102" width="166" height="62" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" />
            <ellipse cx="64" cy="133" rx="10" ry="31" fill="#fde68a" stroke="#d97706" stroke-width="1.5" />
            <ellipse cx="230" cy="133" rx="10" ry="31" fill="#fde68a" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2" />
            <circle cx="64" cy="133" r="14" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.6" />
            <text x="148" y="137" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">Length = v̄ Δt</text>
            <polyline points="48,242 104,196 168,236 226,188 266,226" fill="none" stroke="#0284c7" stroke-width="2.4" />
            <circle cx="104" cy="196" r="4" fill="#e11d48" />
            <circle cx="168" cy="236" r="4" fill="#e11d48" />
            <circle cx="226" cy="188" r="4" fill="#e11d48" />
            <text x="156" y="264" text-anchor="middle" fill="#334155" font-size="9" font-weight="800">Zig-Zag Path Average = ℓ ∝ T / (d² P)</text>

            <!-- RIGHT: Bar Chart of Gamma values -->
            <rect x="308" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="444" y="70" text-anchor="middle" fill="#3730a3" font-size="10" font-weight="800">EQUIPARTITION γ = 1 + 2/f</text>

            <!-- Bars -->
            <text x="322" y="108" fill="#0f172a" font-size="9.2" font-weight="800">Mono (f=3)</text>
            <rect x="406" y="95" width="144" height="18" rx="4" fill="#0284c7" />
            <text x="538" y="108" text-anchor="end" fill="#ffffff" font-size="9" font-weight="800">1.67</text>

            <text x="322" y="148" fill="#0f172a" font-size="9.2" font-weight="800">Dia Rigid (f=5)</text>
            <rect x="406" y="135" width="120" height="18" rx="4" fill="#059669" />
            <text x="514" y="148" text-anchor="end" fill="#ffffff" font-size="9" font-weight="800">1.40</text>

            <text x="322" y="188" fill="#0f172a" font-size="9.2" font-weight="800">Poly (f=6)</text>
            <rect x="406" y="175" width="114" height="18" rx="4" fill="#4f46e5" />
            <text x="508" y="188" text-anchor="end" fill="#ffffff" font-size="9" font-weight="800">1.33</text>

            <text x="322" y="228" fill="#0f172a" font-size="9.2" font-weight="800">Dia Hot (f=7)</text>
            <rect x="406" y="215" width="108" height="18" rx="4" fill="#d97706" />
            <text x="502" y="228" text-anchor="end" fill="#ffffff" font-size="9" font-weight="800">1.29</text>

            <text x="444" y="264" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">Solids C = 3R   |   Water C = 9R</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="313" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800" font-family="${FONT_MONO}">Higher Complexity f ⇒ Smaller γ   •   Const V Heating Leaves ℓ Fixed, Raises ν</text>
          </svg>
        `,
      },
    ],
  },

  13: {
    classLevel: 'XI',
    chapterNum: 13,
    chapterTitle: 'Oscillations',
    unitLabel: 'Unit X: Oscillations & Waves',
    unitWeightage: 'Unit X Combined (10 Marks)',
    formulas: [
      {
        quantity: 'Time Period of Oscillation ($T$)',
        formula: '$T = \\dfrac{1}{\\nu} = \\dfrac{2\\pi}{\\omega}$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
      {
        quantity: 'Linear Frequency ($\\nu$)',
        formula: '$\\nu = \\dfrac{1}{T} = \\dfrac{\\omega}{2\\pi}$',
        siUnit: '$\\text{Hz}$ ($\\text{s}^{-1}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'Angular Frequency ($\\omega$)',
        formula: '$\\omega = 2\\pi\\nu = \\dfrac{2\\pi}{T} = \\sqrt{\\dfrac{k}{m}}$',
        siUnit: '$\\text{rad}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'SHM Displacement Equation',
        formula: '$x(t) = A\\cos(\\omega t + \\phi) \\qquad (|x_{\\max}| = A)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'SHM Velocity ($v$)',
        formula: '$v(t) = -\\omega A\\sin(\\omega t + \\phi) = \\pm\\omega\\sqrt{A^2 - x^2}; \\quad v_{\\max} = \\omega A$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'SHM Acceleration ($a$)',
        formula: '$a(t) = -\\omega^2 x = -\\omega^2 A\\cos(\\omega t + \\phi); \\quad a_{\\max} = \\omega^2 A$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-2}$',
        dimensions: '$[M^0 L^1 T^{-2}]$',
      },
      {
        quantity: 'SHM Linear Restoring Force ($F$)',
        formula: '$F = -k\\,x = -m\\omega^2 x$',
        siUnit: '$\\text{N}$',
        dimensions: '$[M^1 L^1 T^{-2}]$',
      },
      {
        quantity: 'Force Constant / Spring Stiffness ($k$)',
        formula: '$k = m\\omega^2 = \\dfrac{|F|}{|x|}$',
        siUnit: '$\\text{N}\\cdot\\text{m}^{-1}$',
        dimensions: '$[M^1 L^0 T^{-2}]$',
      },
      {
        quantity: 'SHM Elastic Potential Energy ($U$)',
        formula: '$U = \\dfrac{1}{2} k x^2 = \\dfrac{1}{2} m \\omega^2 A^2 \\cos^2(\\omega t + \\phi)$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'SHM Kinetic Energy ($K$)',
        formula: '$K = \\dfrac{1}{2} k(A^2 - x^2) = \\dfrac{1}{2} m \\omega^2 A^2 \\sin^2(\\omega t + \\phi)$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Total Mechanical Energy of SHM ($E$)',
        formula: '$E = K + U = \\dfrac{1}{2} k A^2 = \\dfrac{1}{2} m \\omega^2 A^2 \\quad (K = U \\text{ at } x = \\pm\\frac{A}{\\sqrt{2}})$',
        siUnit: '$\\text{J}$',
        dimensions: '$[M^1 L^2 T^{-2}]$',
      },
      {
        quantity: 'Energy Oscillation Frequency ($\\nu_{\\text{energy}}$)',
        formula: '$\\nu_{K} = \\nu_{U} = 2\\,\\nu_{\\text{SHM}} \\qquad \\left(\\langle K \\rangle = \\langle U \\rangle = \\dfrac{E}{2}\\right)$',
        siUnit: '$\\text{Hz}$ ($\\text{s}^{-1}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'Loaded Spring–Block Time Period ($T_{\\text{spring}}$)',
        formula: '$T = 2\\pi\\sqrt{\\dfrac{m}{k}} = 2\\pi\\sqrt{\\dfrac{l_0}{g}} \\qquad \\left(l_0 = \\dfrac{mg}{k}\\right)$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
      {
        quantity: 'Spring Combinations & Cut Segments',
        formula: '$k_p = k_1 + k_2; \\quad k_s = \\dfrac{k_1 k_2}{k_1 + k_2}; \\quad k_{\\text{piece}} = n\\,k$',
        siUnit: '$\\text{N}\\cdot\\text{m}^{-1}$',
        dimensions: '$[M^1 L^0 T^{-2}]$',
      },
      {
        quantity: 'Simple Pendulum Time Period ($g_{\\text{eff}}$)',
        formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g_{\\text{eff}}}} \\qquad (\\text{Seconds Pendulum: } T = 2\\text{ s}, \\; L \\approx 0.993\\text{ m})$',
        siUnit: '$\\text{s}$',
        dimensions: '$[M^0 L^0 T^1]$',
      },
      {
        quantity: 'Very Long Simple Pendulum ($L \\sim R_E$)',
        formula: '$T = 2\\pi\\sqrt{\\dfrac{1}{g\\left(\\frac{1}{L} + \\frac{1}{R_E}\\right)}} \\xrightarrow{L\\to\\infty} 2\\pi\\sqrt{\\dfrac{R_E}{g}} \\approx 84.6\\text{ min}$',
        siUnit: '$\\text{s}$ ($\\text{or min}$)',
        dimensions: '$[M^0 L^0 T^1]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs13-g1',
        title: 'Synchronized x(t), v(t) & a(t) Waveforms Over Full SHM Period T',
        examFrequency: 'CBSE Phase Offset Core Plot',
        keyTakeaway:
          'Velocity leads displacement by π/2 (90°), peaking where x = 0; acceleration leads displacement by π (180°), forming an exact inverted mirror of x(t).',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Three stacked plots showing displacement x(t), velocity v(t) shifted 90 degrees ahead, and acceleration a(t) inverted 180 degrees over one time period T">
            <defs>
              <marker id="xi11-fs13-g1-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Synchronized SHM Waveforms: x(t), v(t) &amp; a(t) Phase Stack</text>

            <!-- Shared vertical T/4, T/2, 3T/4, T guide lines (x: 100..500, span 400px) -->
            <line x1="200" y1="54" x2="200" y2="278" stroke="#e2e8f0" stroke-dasharray="3 3" />
            <line x1="300" y1="54" x2="300" y2="278" stroke="#e2e8f0" stroke-dasharray="3 3" />
            <line x1="400" y1="54" x2="400" y2="278" stroke="#e2e8f0" stroke-dasharray="3 3" />
            <line x1="500" y1="54" x2="500" y2="278" stroke="#cbd5e1" stroke-dasharray="4 3" />

            <!-- Track 1: x(t) = cos centered at y=84 (+/- 24) -->
            <line x1="90" y1="84" x2="526" y2="84" stroke="#64748b" stroke-width="1.4" marker-end="url(#xi11-fs13-g1-ax)" />
            <text x="80" y="88" text-anchor="end" fill="#0369a1" font-size="10.2" font-weight="800">x(t)</text>
            <path d="M 100 60 C 145 60, 162 84, 200 84 C 238 84, 255 108, 300 108 C 345 108, 362 84, 400 84 C 438 84, 455 60, 500 60" fill="none" stroke="#0284c7" stroke-width="2.8" />

            <!-- Track 2: v(t) = -sin centered at y=162 (+/- 24) -->
            <line x1="90" y1="162" x2="526" y2="162" stroke="#64748b" stroke-width="1.4" marker-end="url(#xi11-fs13-g1-ax)" />
            <text x="80" y="166" text-anchor="end" fill="#059669" font-size="10.2" font-weight="800">v(t)</text>
            <path d="M 100 162 C 138 162, 155 186, 200 186 C 245 186, 262 162, 300 162 C 338 162, 355 138, 400 138 C 445 138, 462 162, 500 162" fill="none" stroke="#059669" stroke-width="2.8" />

            <!-- Track 3: a(t) = -cos centered at y=240 (+/- 24) -->
            <line x1="90" y1="240" x2="526" y2="240" stroke="#64748b" stroke-width="1.4" marker-end="url(#xi11-fs13-g1-ax)" />
            <text x="80" y="244" text-anchor="end" fill="#e11d48" font-size="10.2" font-weight="800">a(t)</text>
            <path d="M 100 264 C 145 264, 162 240, 200 240 C 238 240, 255 216, 300 216 C 345 216, 362 240, 400 240 C 438 240, 455 264, 500 264" fill="none" stroke="#e11d48" stroke-width="2.8" />

            <!-- Time ticks -->
            <text x="100" y="284" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">0</text>
            <text x="200" y="284" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">T/4</text>
            <text x="300" y="284" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">T/2</text>
            <text x="400" y="284" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">3T/4</text>
            <text x="500" y="284" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">T</text>

            <rect x="76" y="298" width="448" height="28" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <text x="300" y="316" text-anchor="middle" fill="#155e75" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">v leads x by π/2 (Max at Mean)   |   a leads x by π (a = −ω²x)</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs13-g2',
        title: 'SHM Parabolic Energy Curves U, K vs. x & Double-Frequency 2ν Energy vs. t',
        examFrequency: 'CBSE / JEE–NEET Energy Graph Classic',
        keyTakeaway:
          'Kinetic and Potential energy swap smoothly across parabolic envelopes (crossing strictly at x = ±A/√2 where K = U = E/2) while oscillating in time at DOUBLE the SHM frequency 2ν.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Left panel plots parabolic U(x) and inverted K(x) intersecting at plus minus A over root 2; right panel plots K(t) and U(t) completing two cycles per single SHM period T">
            <defs>
              <marker id="xi11-fs13-g2-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Energy Parabolas E(x) &amp; Double-Frequency Time Oscillation (2ν)</text>

            <!-- LEFT: U, K, E vs x -->
            <rect x="18" y="48" width="274" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="155" y="69" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">ENERGY vs. DISPLACEMENT (x)</text>
            <line x1="42" y1="234" x2="268" y2="234" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs13-g2-ax)" />
            <line x1="155" y1="242" x2="155" y2="86" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g2-ax)" />

            <!-- Total Energy E horizontal line at y=114 -->
            <line x1="72" y1="114" x2="238" y2="114" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3" />
            <text x="242" y="118" fill="#065f46" font-size="9" font-weight="800">E=½kA²</text>

            <!-- Parabola U(x) centered at (155, 234) reaching (75, 114) and (235, 114) -->
            <path d="M 75 114 Q 155 354 235 114" fill="none" stroke="#d97706" stroke-width="2.8" />
            <!-- Inverted K(x) centered at (155, 114) reaching (75, 234) and (235, 234) -->
            <path d="M 75 234 Q 155 -6 235 234" fill="none" stroke="#0284c7" stroke-width="2.8" />

            <!-- Crossing points at y=174 (approx x = 155 +- 56) -->
            <circle cx="99" cy="174" r="4" fill="#0f172a" />
            <circle cx="211" cy="174" r="4" fill="#0f172a" />
            <text x="75" y="250" text-anchor="middle" fill="#334155" font-size="8.8" font-weight="800">−A</text>
            <text x="211" y="250" text-anchor="middle" fill="#b45309" font-size="8.6" font-weight="800">+A/√2</text>
            <text x="235" y="250" text-anchor="middle" fill="#334155" font-size="8.8" font-weight="800">+A</text>
            <text x="155" y="266" text-anchor="middle" fill="#0369a1" font-size="9" font-weight="800">U (amber)   |   K (blue)</text>

            <!-- RIGHT: K(t), U(t) vs t over one period T (2 energy peaks!) -->
            <rect x="308" y="48" width="274" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="445" y="69" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">DOUBLE FREQUENCY IN TIME (2ν)</text>
            <line x1="336" y1="234" x2="560" y2="234" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs13-g2-ax)" />
            <line x1="336" y1="242" x2="336" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs13-g2-ax)" />
            <line x1="336" y1="122" x2="544" y2="122" stroke="#059669" stroke-width="2" stroke-dasharray="5 3" />

            <!-- U(t) = cos^2 (starts high at 336,122 -> low at 388,234 -> high at 440,122 -> low at 492,234 -> high at 544,122) -->
            <path d="M 336 122 Q 362 122 388 234 Q 414 122 440 122 Q 466 234 492 234 Q 518 122 544 122" fill="none" stroke="#d97706" stroke-width="2.6" />
            <!-- K(t) = sin^2 (exact complement) -->
            <path d="M 336 234 Q 362 122 388 122 Q 414 122 440 234 Q 466 122 492 122 Q 518 122 544 234" fill="none" stroke="#0284c7" stroke-width="2.6" />

            <text x="440" y="250" text-anchor="middle" fill="#334155" font-size="8.8" font-weight="800">T/2</text>
            <text x="544" y="250" text-anchor="middle" fill="#334155" font-size="8.8" font-weight="800">T</text>
            <text x="445" y="266" text-anchor="middle" fill="#9f1239" font-size="9" font-weight="800">2 Full Energy Cycles in Period T</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#fef3c7" stroke="#fbbf24" />
            <text x="300" y="313" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">K = U = E/2 at x = ±A/√2   •   ν_K = ν_U = 2ν_SHM   •   ⟨K⟩ = ⟨U⟩ = E/2</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs13-g3',
        title: 'Phase Plots (a–x Line & v–x Ellipse) + Pendulum T² vs. L Linearity',
        examFrequency: 'JEE / NEET Slope & Phase Ellipse Graphs',
        keyTakeaway:
          'Acceleration a = −ω²x is a straight line with slope −ω², speed vs displacement forms an ellipse (axes A and ωA), and simple pendulum T² vs L is linear with slope 4π²/g.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Three panel plot comparing negative slope a-x line, v-x phase ellipse, and T squared versus L straight line for a simple pendulum">
            <defs>
              <marker id="xi11-fs13-g3-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Standard SHM Phase Graphs &amp; Simple Pendulum T²–L Line</text>

            <!-- Panel 1: a-x negative line -->
            <rect x="18" y="48" width="180" height="228" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="108" y="69" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800">a–x LINE (Slope = −ω²)</text>
            <line x1="36" y1="162" x2="180" y2="162" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g3-ax)" />
            <line x1="108" y1="234" x2="108" y2="90" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g3-ax)" />
            <line x1="56" y1="108" x2="160" y2="216" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />
            <text x="168" y="156" fill="#0f172a" font-size="9" font-weight="800">x</text>
            <text x="116" y="96" fill="#0f172a" font-size="9" font-weight="800">a</text>
            <text x="108" y="256" text-anchor="middle" fill="#9f1239" font-size="9" font-weight="800">tan θ = −ω²</text>

            <!-- Panel 2: v-x Ellipse -->
            <rect x="210" y="48" width="180" height="228" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="300" y="69" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">v–x PHASE ELLIPSE</text>
            <line x1="226" y1="162" x2="374" y2="162" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g3-ax)" />
            <line x1="300" y1="234" x2="300" y2="90" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g3-ax)" />
            <ellipse cx="300" cy="162" rx="58" ry="38" fill="#e0f2fe" fill-opacity="0.5" stroke="#0284c7" stroke-width="2.8" />
            <text x="356" y="176" fill="#0369a1" font-size="8.6" font-weight="800">+A</text>
            <text x="308" y="116" fill="#0369a1" font-size="8.6" font-weight="800">+ωA</text>
            <text x="300" y="256" text-anchor="middle" fill="#0369a1" font-size="9" font-weight="800">x²/A² + v²/(ωA)² = 1</text>

            <!-- Panel 3: Pendulum T^2 vs L -->
            <rect x="402" y="48" width="180" height="228" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="492" y="69" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">PENDULUM T² vs. L</text>
            <line x1="428" y1="224" x2="564" y2="224" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g3-ax)" />
            <line x1="428" y1="224" x2="428" y2="92" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-fs13-g3-ax)" />
            <line x1="428" y1="224" x2="554" y2="106" stroke="#059669" stroke-width="3" stroke-linecap="round" />
            <text x="560" y="238" text-anchor="end" fill="#0f172a" font-size="9" font-weight="800">Length L</text>
            <text x="436" y="98" fill="#0f172a" font-size="9" font-weight="800">T²</text>
            <text x="492" y="256" text-anchor="middle" fill="#065f46" font-size="9" font-weight="800">Slope = 4π² / g_eff</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#eef2ff" stroke="#818cf8" />
            <text x="300" y="313" text-anchor="middle" fill="#312e81" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">T–L Graph Is Parabolic, Whereas T²–L Graph Is a Clean Straight Line Through Origin</text>
          </svg>
        `,
      },
    ],
  },

  14: {
    classLevel: 'XI',
    chapterNum: 14,
    chapterTitle: 'Waves',
    unitLabel: 'Unit X: Oscillations & Waves',
    unitWeightage: 'Unit X Combined (10 Marks)',
    formulas: [
      {
        quantity: 'Plane Progressive Harmonic Wave',
        formula: '$y(x,t) = a\\sin(k x \\mp \\omega t + \\phi)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Angular Wave Number ($k$)',
        formula: '$k = \\dfrac{2\\pi}{\\lambda}$',
        siUnit: '$\\text{rad}\\cdot\\text{m}^{-1}$',
        dimensions: '$[M^0 L^{-1} T^0]$',
      },
      {
        quantity: 'Wave Propagation Speed ($v$)',
        formula: '$v = \\dfrac{\\omega}{k} = \\nu\\,\\lambda$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Particle Velocity vs. Wave Slope ($v_p$)',
        formula: '$v_p = \\dfrac{\\partial y}{\\partial t} = -v\\left(\\dfrac{\\partial y}{\\partial x}\\right); \\qquad v_{p,\\max} = \\omega\\,a$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Phase Difference ↔ Path & Time Bridge',
        formula: '$\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x = \\dfrac{2\\pi}{T}\\Delta t$',
        siUnit: 'radian (Unitless)',
        dimensions: '$[M^0 L^0 T^0]$',
      },
      {
        quantity: 'Transverse Wave on Stretched String ($v$)',
        formula: '$v = \\sqrt{\\dfrac{T}{\\mu}} \\qquad \\left(\\mu = \\dfrac{m}{L}\\right)$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$ ($\\mu$ in $\\text{kg}\\cdot\\text{m}^{-1}$)',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Longitudinal Speed in Fluids & Solid Rods',
        formula: '$v_{\\text{fluid}} = \\sqrt{\\dfrac{B}{\\rho}}; \\qquad v_{\\text{solid rod}} = \\sqrt{\\dfrac{Y}{\\rho}}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Laplace Speed of Sound in Ideal Gas',
        formula: '$v = \\sqrt{\\dfrac{\\gamma P}{\\rho}} = \\sqrt{\\dfrac{\\gamma R T}{M}} \\approx 331.3\\text{ m s}^{-1}\\text{ at } 0^\\circ\\text{C}$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Standing (Stationary) Wave Equation',
        formula: '$y(x,t) = [2a\\sin(k x)]\\cos(\\omega t)$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Node ($N$) & Antinode ($A$) Spacing',
        formula: '$\\Delta x_{NN} = \\Delta x_{AA} = \\dfrac{\\lambda}{2}; \\qquad \\Delta x_{NA} = \\dfrac{\\lambda}{4}$',
        siUnit: '$\\text{m}$',
        dimensions: '$[M^0 L^1 T^0]$',
      },
      {
        quantity: 'Stretched String Normal Modes ($N\\text{–}N$)',
        formula: '$\\nu_n = \\dfrac{n}{2L}\\sqrt{\\dfrac{T}{\\mu}} = n\\,\\nu_1 \\qquad (n = 1, 2, 3, \\dots)$',
        siUnit: '$\\text{Hz}$ ($\\text{s}^{-1}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'Open Organ Pipe Harmonics ($A\\text{–}A$)',
        formula: '$\\nu_n = \\dfrac{n\\,v}{2L} \\qquad (\\text{All Harmonics: } 1 : 2 : 3)$',
        siUnit: '$\\text{Hz}$ ($\\text{s}^{-1}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'Closed Organ Pipe Harmonics ($N\\text{–}A$)',
        formula: '$\\nu_n = \\dfrac{(2n - 1)v}{4L} \\qquad (\\text{Odd Only: } 1 : 3 : 5)$',
        siUnit: '$\\text{Hz}$ ($\\text{s}^{-1}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
      {
        quantity: 'Resonance Tube End Correction ($e$)',
        formula: '$v = 2\\nu(L_2 - L_1); \\qquad e = \\dfrac{L_2 - 3L_1}{2} \\approx 0.6 r$',
        siUnit: '$\\text{m}\\cdot\\text{s}^{-1}$ ($v$)',
        dimensions: '$[M^0 L^1 T^{-1}]$',
      },
      {
        quantity: 'Acoustic Beat Frequency & Period',
        formula: '$\\nu_{\\text{beat}} = |\\nu_1 - \\nu_2|; \\qquad T_{\\text{beat}} = \\dfrac{1}{|\\nu_1 - \\nu_2|}$',
        siUnit: '$\\text{Hz}$ ($\\text{s}^{-1}$)',
        dimensions: '$[M^0 L^0 T^{-1}]$',
      },
    ],
    graphs: [
      {
        id: 'xi11-fs14-g1',
        title: 'Standing Wave Harmonics: Stretched String, Open Pipe & Closed Pipe Modes',
        examFrequency: 'CBSE 5-Mark Organ Pipe Mode Sheet',
        keyTakeaway:
          'Strings and open organ pipes sustain every integer harmonic (1:2:3), whereas one-end-closed pipes permit only odd harmonics (1:3:5) with fundamental half that of an equal open pipe.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Harmonic mode chart comparing first 3 modes across String, Open Pipe, and Closed Pipe">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Standing Wave Harmonics: String (1:2:3) vs. Open &amp; Closed Pipes</text>

            <!-- Col 1: String -->
            <rect x="18" y="48" width="180" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="108" y="70" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">STRING (N–N)</text>

            <text x="25" y="113" fill="#334155" font-size="8.5" font-weight="800">ν₁</text>
            <line x1="50" y1="110" x2="182" y2="110" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M50 110 L52.8 109.1 L55.5 108.1 L58.3 107.2 L61 106.2 L63.8 105.3 L66.5 104.5 L69.3 103.6 L72 102.8 L74.8 101.9 L77.5 101.2 L80.3 100.4 L83 99.7 L85.8 99.1 L88.5 98.5 L91.3 97.9 L94 97.4 L96.8 97 L99.5 96.6 L102.3 96.3 L105 96 L107.8 95.8 L110.5 95.6 L113.3 95.5 L116 95.5 L118.8 95.5 L121.5 95.6 L124.3 95.8 L127 96 L129.8 96.3 L132.5 96.6 L135.3 97 L138 97.4 L140.8 97.9 L143.5 98.5 L146.3 99.1 L149 99.7 L151.8 100.4 L154.5 101.2 L157.3 101.9 L160 102.8 L162.8 103.6 L165.5 104.5 L168.3 105.3 L171 106.2 L173.8 107.2 L176.5 108.1 L179.3 109.1 L182 110" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M50 110 L52.8 110.9 L55.5 111.9 L58.3 112.8 L61 113.8 L63.8 114.7 L66.5 115.5 L69.3 116.4 L72 117.3 L74.8 118.1 L77.5 118.8 L80.3 119.6 L83 120.3 L85.8 120.9 L88.5 121.5 L91.3 122.1 L94 122.6 L96.8 123 L99.5 123.4 L102.3 123.7 L105 124 L107.8 124.2 L110.5 124.4 L113.3 124.5 L116 124.5 L118.8 124.5 L121.5 124.4 L124.3 124.2 L127 124 L129.8 123.7 L132.5 123.4 L135.3 123 L138 122.6 L140.8 122.1 L143.5 121.5 L146.3 120.9 L149 120.3 L151.8 119.6 L154.5 118.8 L157.3 118.1 L160 117.3 L162.8 116.4 L165.5 115.5 L168.3 114.7 L171 113.8 L173.8 112.8 L176.5 111.9 L179.3 110.9 L182 110" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="50" cy="110" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="182" cy="110" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />

            <text x="25" y="174" fill="#334155" font-size="8.5" font-weight="800">2ν₁</text>
            <line x1="50" y1="171" x2="182" y2="171" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M50 171 L52.8 169.1 L55.5 167.2 L58.3 165.5 L61 163.8 L63.8 162.2 L66.5 160.7 L69.3 159.5 L72 158.4 L74.8 157.6 L77.5 157 L80.3 156.6 L83 156.5 L85.8 156.6 L88.5 157 L91.3 157.6 L94 158.4 L96.8 159.5 L99.5 160.7 L102.3 162.2 L105 163.8 L107.8 165.5 L110.5 167.2 L113.3 169.1 L116 171 L118.8 172.9 L121.5 174.8 L124.3 176.5 L127 178.3 L129.8 179.8 L132.5 181.3 L135.3 182.5 L138 183.6 L140.8 184.4 L143.5 185 L146.3 185.4 L149 185.5 L151.8 185.4 L154.5 185 L157.3 184.4 L160 183.6 L162.8 182.5 L165.5 181.3 L168.3 179.8 L171 178.3 L173.8 176.5 L176.5 174.8 L179.3 172.9 L182 171" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M50 171 L52.8 172.9 L55.5 174.8 L58.3 176.5 L61 178.3 L63.8 179.8 L66.5 181.3 L69.3 182.5 L72 183.6 L74.8 184.4 L77.5 185 L80.3 185.4 L83 185.5 L85.8 185.4 L88.5 185 L91.3 184.4 L94 183.6 L96.8 182.5 L99.5 181.3 L102.3 179.8 L105 178.3 L107.8 176.5 L110.5 174.8 L113.3 172.9 L116 171 L118.8 169.1 L121.5 167.2 L124.3 165.5 L127 163.8 L129.8 162.2 L132.5 160.7 L135.3 159.5 L138 158.4 L140.8 157.6 L143.5 157 L146.3 156.6 L149 156.5 L151.8 156.6 L154.5 157 L157.3 157.6 L160 158.4 L162.8 159.5 L165.5 160.7 L168.3 162.2 L171 163.8 L173.8 165.5 L176.5 167.2 L179.3 169.1 L182 171" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="50" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="116" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="182" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />

            <text x="25" y="235" fill="#334155" font-size="8.5" font-weight="800">3ν₁</text>
            <line x1="50" y1="232" x2="182" y2="232" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M50 232 L52.8 229.2 L55.5 226.5 L58.3 223.9 L61 221.7 L63.8 219.9 L66.5 218.6 L69.3 217.8 L72 217.5 L74.8 217.8 L77.5 218.6 L80.3 219.9 L83 221.7 L85.8 223.9 L88.5 226.5 L91.3 229.2 L94 232 L96.8 234.8 L99.5 237.5 L102.3 240.1 L105 242.3 L107.8 244.1 L110.5 245.4 L113.3 246.2 L116 246.5 L118.8 246.2 L121.5 245.4 L124.3 244.1 L127 242.3 L129.8 240.1 L132.5 237.5 L135.3 234.8 L138 232 L140.8 229.2 L143.5 226.5 L146.3 223.9 L149 221.7 L151.8 219.9 L154.5 218.6 L157.3 217.8 L160 217.5 L162.8 217.8 L165.5 218.6 L168.3 219.9 L171 221.7 L173.8 223.9 L176.5 226.5 L179.3 229.2 L182 232" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M50 232 L52.8 234.8 L55.5 237.5 L58.3 240.1 L61 242.3 L63.8 244.1 L66.5 245.4 L69.3 246.2 L72 246.5 L74.8 246.2 L77.5 245.4 L80.3 244.1 L83 242.3 L85.8 240.1 L88.5 237.5 L91.3 234.8 L94 232 L96.8 229.2 L99.5 226.5 L102.3 223.9 L105 221.7 L107.8 219.9 L110.5 218.6 L113.3 217.8 L116 217.5 L118.8 217.8 L121.5 218.6 L124.3 219.9 L127 221.7 L129.8 223.9 L132.5 226.5 L135.3 229.2 L138 232 L140.8 234.8 L143.5 237.5 L146.3 240.1 L149 242.3 L151.8 244.1 L154.5 245.4 L157.3 246.2 L160 246.5 L162.8 246.2 L165.5 245.4 L168.3 244.1 L171 242.3 L173.8 240.1 L176.5 237.5 L179.3 234.8 L182 232" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="50" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="94" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="138" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="182" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <text x="108" y="268" text-anchor="middle" fill="#0369a1" font-size="9.2" font-weight="800">ν₁ = v/2L (1:2:3)</text>

            <!-- Col 2: Open Pipe -->
            <rect x="210" y="48" width="180" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="300" y="70" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">OPEN PIPE (A–A)</text>

            <text x="217" y="113" fill="#334155" font-size="8.5" font-weight="800">ν₁</text>
            <line x1="242" y1="93" x2="374" y2="93" stroke="#64748b" stroke-width="1.6" />
            <line x1="242" y1="127" x2="374" y2="127" stroke="#64748b" stroke-width="1.6" />
            <line x1="242" y1="110" x2="374" y2="110" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M242 95.5 L244.8 95.5 L247.5 95.6 L250.3 95.8 L253 96 L255.8 96.3 L258.5 96.6 L261.3 97 L264 97.4 L266.8 97.9 L269.5 98.5 L272.3 99.1 L275 99.7 L277.8 100.4 L280.5 101.2 L283.3 101.9 L286 102.8 L288.8 103.6 L291.5 104.5 L294.3 105.3 L297 106.2 L299.8 107.2 L302.5 108.1 L305.3 109.1 L308 110 L310.8 110.9 L313.5 111.9 L316.3 112.8 L319 113.8 L321.8 114.7 L324.5 115.5 L327.3 116.4 L330 117.3 L332.8 118.1 L335.5 118.8 L338.3 119.6 L341 120.3 L343.8 120.9 L346.5 121.5 L349.3 122.1 L352 122.6 L354.8 123 L357.5 123.4 L360.3 123.7 L363 124 L365.8 124.2 L368.5 124.4 L371.3 124.5 L374 124.5" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M242 124.5 L244.8 124.5 L247.5 124.4 L250.3 124.2 L253 124 L255.8 123.7 L258.5 123.4 L261.3 123 L264 122.6 L266.8 122.1 L269.5 121.5 L272.3 120.9 L275 120.3 L277.8 119.6 L280.5 118.8 L283.3 118.1 L286 117.3 L288.8 116.4 L291.5 115.5 L294.3 114.7 L297 113.8 L299.8 112.8 L302.5 111.9 L305.3 110.9 L308 110 L310.8 109.1 L313.5 108.1 L316.3 107.2 L319 106.2 L321.8 105.3 L324.5 104.5 L327.3 103.6 L330 102.8 L332.8 101.9 L335.5 101.2 L338.3 100.4 L341 99.7 L343.8 99.1 L346.5 98.5 L349.3 97.9 L352 97.4 L354.8 97 L357.5 96.6 L360.3 96.3 L363 96 L365.8 95.8 L368.5 95.6 L371.3 95.5 L374 95.5" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="308" cy="110" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />

            <text x="217" y="174" fill="#334155" font-size="8.5" font-weight="800">2ν₁</text>
            <line x1="242" y1="154" x2="374" y2="154" stroke="#64748b" stroke-width="1.6" />
            <line x1="242" y1="188" x2="374" y2="188" stroke="#64748b" stroke-width="1.6" />
            <line x1="242" y1="171" x2="374" y2="171" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M242 156.5 L244.8 156.6 L247.5 157 L250.3 157.6 L253 158.4 L255.8 159.5 L258.5 160.7 L261.3 162.2 L264 163.8 L266.8 165.5 L269.5 167.2 L272.3 169.1 L275 171 L277.8 172.9 L280.5 174.8 L283.3 176.5 L286 178.3 L288.8 179.8 L291.5 181.3 L294.3 182.5 L297 183.6 L299.8 184.4 L302.5 185 L305.3 185.4 L308 185.5 L310.8 185.4 L313.5 185 L316.3 184.4 L319 183.6 L321.8 182.5 L324.5 181.3 L327.3 179.8 L330 178.3 L332.8 176.5 L335.5 174.8 L338.3 172.9 L341 171 L343.8 169.1 L346.5 167.2 L349.3 165.5 L352 163.8 L354.8 162.2 L357.5 160.7 L360.3 159.5 L363 158.4 L365.8 157.6 L368.5 157 L371.3 156.6 L374 156.5" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M242 185.5 L244.8 185.4 L247.5 185 L250.3 184.4 L253 183.6 L255.8 182.5 L258.5 181.3 L261.3 179.8 L264 178.3 L266.8 176.5 L269.5 174.8 L272.3 172.9 L275 171 L277.8 169.1 L280.5 167.2 L283.3 165.5 L286 163.8 L288.8 162.2 L291.5 160.7 L294.3 159.5 L297 158.4 L299.8 157.6 L302.5 157 L305.3 156.6 L308 156.5 L310.8 156.6 L313.5 157 L316.3 157.6 L319 158.4 L321.8 159.5 L324.5 160.7 L327.3 162.2 L330 163.8 L332.8 165.5 L335.5 167.2 L338.3 169.1 L341 171 L343.8 172.9 L346.5 174.8 L349.3 176.5 L352 178.3 L354.8 179.8 L357.5 181.3 L360.3 182.5 L363 183.6 L365.8 184.4 L368.5 185 L371.3 185.4 L374 185.5" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="275" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="341" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />

            <text x="217" y="235" fill="#334155" font-size="8.5" font-weight="800">3ν₁</text>
            <line x1="242" y1="215" x2="374" y2="215" stroke="#64748b" stroke-width="1.6" />
            <line x1="242" y1="249" x2="374" y2="249" stroke="#64748b" stroke-width="1.6" />
            <line x1="242" y1="232" x2="374" y2="232" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M242 217.5 L244.8 217.8 L247.5 218.6 L250.3 219.9 L253 221.7 L255.8 223.9 L258.5 226.5 L261.3 229.2 L264 232 L266.8 234.8 L269.5 237.5 L272.3 240.1 L275 242.3 L277.8 244.1 L280.5 245.4 L283.3 246.2 L286 246.5 L288.8 246.2 L291.5 245.4 L294.3 244.1 L297 242.3 L299.8 240.1 L302.5 237.5 L305.3 234.8 L308 232 L310.8 229.2 L313.5 226.5 L316.3 223.9 L319 221.7 L321.8 219.9 L324.5 218.6 L327.3 217.8 L330 217.5 L332.8 217.8 L335.5 218.6 L338.3 219.9 L341 221.7 L343.8 223.9 L346.5 226.5 L349.3 229.2 L352 232 L354.8 234.8 L357.5 237.5 L360.3 240.1 L363 242.3 L365.8 244.1 L368.5 245.4 L371.3 246.2 L374 246.5" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M242 246.5 L244.8 246.2 L247.5 245.4 L250.3 244.1 L253 242.3 L255.8 240.1 L258.5 237.5 L261.3 234.8 L264 232 L266.8 229.2 L269.5 226.5 L272.3 223.9 L275 221.7 L277.8 219.9 L280.5 218.6 L283.3 217.8 L286 217.5 L288.8 217.8 L291.5 218.6 L294.3 219.9 L297 221.7 L299.8 223.9 L302.5 226.5 L305.3 229.2 L308 232 L310.8 234.8 L313.5 237.5 L316.3 240.1 L319 242.3 L321.8 244.1 L324.5 245.4 L327.3 246.2 L330 246.5 L332.8 246.2 L335.5 245.4 L338.3 244.1 L341 242.3 L343.8 240.1 L346.5 237.5 L349.3 234.8 L352 232 L354.8 229.2 L357.5 226.5 L360.3 223.9 L363 221.7 L365.8 219.9 L368.5 218.6 L371.3 217.8 L374 217.5" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="264" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="308" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="352" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <text x="300" y="268" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">ν₁ = v/2L (All)</text>

            <!-- Col 3: Closed Pipe -->
            <rect x="402" y="48" width="180" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="492" y="70" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800">CLOSED PIPE (N–A)</text>

            <text x="409" y="113" fill="#334155" font-size="8.5" font-weight="800">ν₁</text>
            <polyline points="566,93 434,93 434,127 566,127" fill="none" stroke="#64748b" stroke-width="1.6" />
            <line x1="434" y1="93" x2="434" y2="127" stroke="#0f172a" stroke-width="2.8" />
            <line x1="434" y1="110" x2="566" y2="110" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M434 110 L436.8 109.5 L439.5 109.1 L442.3 108.6 L445 108.1 L447.8 107.6 L450.5 107.2 L453.3 106.7 L456 106.2 L458.8 105.8 L461.5 105.3 L464.3 104.9 L467 104.5 L469.8 104 L472.5 103.6 L475.3 103.2 L478 102.8 L480.8 102.3 L483.5 101.9 L486.3 101.6 L489 101.2 L491.8 100.8 L494.5 100.4 L497.3 100.1 L500 99.7 L502.8 99.4 L505.5 99.1 L508.3 98.8 L511 98.5 L513.8 98.2 L516.5 97.9 L519.3 97.7 L522 97.4 L524.8 97.2 L527.5 97 L530.3 96.8 L533 96.6 L535.8 96.4 L538.5 96.3 L541.3 96.1 L544 96 L546.8 95.9 L549.5 95.8 L552.3 95.7 L555 95.6 L557.8 95.6 L560.5 95.5 L563.3 95.5 L566 95.5" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M434 110 L436.8 110.5 L439.5 110.9 L442.3 111.4 L445 111.9 L447.8 112.4 L450.5 112.8 L453.3 113.3 L456 113.8 L458.8 114.2 L461.5 114.7 L464.3 115.1 L467 115.5 L469.8 116 L472.5 116.4 L475.3 116.8 L478 117.3 L480.8 117.7 L483.5 118.1 L486.3 118.4 L489 118.8 L491.8 119.2 L494.5 119.6 L497.3 119.9 L500 120.3 L502.8 120.6 L505.5 120.9 L508.3 121.2 L511 121.5 L513.8 121.8 L516.5 122.1 L519.3 122.3 L522 122.6 L524.8 122.8 L527.5 123 L530.3 123.2 L533 123.4 L535.8 123.6 L538.5 123.7 L541.3 123.9 L544 124 L546.8 124.1 L549.5 124.2 L552.3 124.3 L555 124.4 L557.8 124.4 L560.5 124.5 L563.3 124.5 L566 124.5" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="434" cy="110" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />

            <text x="409" y="174" fill="#334155" font-size="8.5" font-weight="800">3ν₁</text>
            <polyline points="566,154 434,154 434,188 566,188" fill="none" stroke="#64748b" stroke-width="1.6" />
            <line x1="434" y1="154" x2="434" y2="188" stroke="#0f172a" stroke-width="2.8" />
            <line x1="434" y1="171" x2="566" y2="171" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M434 171 L436.8 169.6 L439.5 168.2 L442.3 166.8 L445 165.5 L447.8 164.2 L450.5 162.9 L453.3 161.8 L456 160.7 L458.8 159.8 L461.5 158.9 L464.3 158.2 L467 157.6 L469.8 157.1 L472.5 156.8 L475.3 156.6 L478 156.5 L480.8 156.6 L483.5 156.8 L486.3 157.1 L489 157.6 L491.8 158.2 L494.5 158.9 L497.3 159.8 L500 160.7 L502.8 161.8 L505.5 162.9 L508.3 164.2 L511 165.5 L513.8 166.8 L516.5 168.2 L519.3 169.6 L522 171 L524.8 172.4 L527.5 173.8 L530.3 175.2 L533 176.5 L535.8 177.8 L538.5 179.1 L541.3 180.2 L544 181.3 L546.8 182.2 L549.5 183.1 L552.3 183.8 L555 184.4 L557.8 184.9 L560.5 185.2 L563.3 185.4 L566 185.5" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M434 171 L436.8 172.4 L439.5 173.8 L442.3 175.2 L445 176.5 L447.8 177.8 L450.5 179.1 L453.3 180.2 L456 181.3 L458.8 182.2 L461.5 183.1 L464.3 183.8 L467 184.4 L469.8 184.9 L472.5 185.2 L475.3 185.4 L478 185.5 L480.8 185.4 L483.5 185.2 L486.3 184.9 L489 184.4 L491.8 183.8 L494.5 183.1 L497.3 182.2 L500 181.3 L502.8 180.2 L505.5 179.1 L508.3 177.8 L511 176.5 L513.8 175.2 L516.5 173.8 L519.3 172.4 L522 171 L524.8 169.6 L527.5 168.2 L530.3 166.8 L533 165.5 L535.8 164.2 L538.5 162.9 L541.3 161.8 L544 160.7 L546.8 159.8 L549.5 158.9 L552.3 158.2 L555 157.6 L557.8 157.1 L560.5 156.8 L563.3 156.6 L566 156.5" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="434" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="522" cy="171" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />

            <text x="409" y="235" fill="#334155" font-size="8.5" font-weight="800">5ν₁</text>
            <polyline points="566,215 434,215 434,249 566,249" fill="none" stroke="#64748b" stroke-width="1.6" />
            <line x1="434" y1="215" x2="434" y2="249" stroke="#0f172a" stroke-width="2.8" />
            <line x1="434" y1="232" x2="566" y2="232" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
            <path d="M434 232 L436.8 229.6 L439.5 227.3 L442.3 225.2 L445 223.2 L447.8 221.4 L450.5 219.9 L453.3 218.8 L456 218 L458.8 217.6 L461.5 217.5 L464.3 217.9 L467 218.6 L469.8 219.7 L472.5 221.1 L475.3 222.8 L478 224.8 L480.8 226.9 L483.5 229.2 L486.3 231.5 L489 233.9 L491.8 236.2 L494.5 238.4 L497.3 240.4 L500 242.3 L502.8 243.8 L505.5 245 L508.3 245.9 L511 246.4 L513.8 246.5 L516.5 246.2 L519.3 245.6 L522 244.6 L524.8 243.2 L527.5 241.6 L530.3 239.7 L533 237.5 L535.8 235.3 L538.5 232.9 L541.3 230.6 L544 228.2 L546.8 226 L549.5 223.9 L552.3 222.1 L555 220.5 L557.8 219.2 L560.5 218.3 L563.3 217.7 L566 217.5" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M434 232 L436.8 234.4 L439.5 236.7 L442.3 238.8 L445 240.8 L447.8 242.6 L450.5 244.1 L453.3 245.2 L456 246 L458.8 246.4 L461.5 246.5 L464.3 246.1 L467 245.4 L469.8 244.3 L472.5 242.9 L475.3 241.2 L478 239.3 L480.8 237.1 L483.5 234.8 L486.3 232.5 L489 230.1 L491.8 227.8 L494.5 225.6 L497.3 223.6 L500 221.7 L502.8 220.2 L505.5 219 L508.3 218.1 L511 217.6 L513.8 217.5 L516.5 217.8 L519.3 218.4 L522 219.4 L524.8 220.8 L527.5 222.4 L530.3 224.3 L533 226.5 L535.8 228.7 L538.5 231.1 L541.3 233.4 L544 235.8 L546.8 238 L549.5 240.1 L552.3 241.9 L555 243.5 L557.8 244.8 L560.5 245.7 L563.3 246.3 L566 246.5" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="434" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="486.8" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <circle cx="539.6" cy="232" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1" />
            <text x="492" y="268" text-anchor="middle" fill="#be123c" font-size="9.2" font-weight="800">ν₁ = v/4L (1:3:5 Only)</text>

            <rect x="20" y="290" width="560" height="38" rx="8" fill="#ecfeff" stroke="#22d3ee" />
            <circle cx="132" cy="303" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1" />
            <text x="140" y="306" fill="#0f172a" font-size="9" font-weight="700" font-family="${FONT_SANS}">Node (N): Zero Displacement</text>
            <line x1="278" y1="303" x2="296" y2="303" stroke="#475569" stroke-width="1.8" stroke-linecap="round" />
            <text x="301" y="306" fill="#0f172a" font-size="9" font-weight="700" font-family="${FONT_SANS}">t = 0</text>
            <line x1="334" y1="303" x2="352" y2="303" stroke="#475569" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" />
            <text x="357" y="306" fill="#0f172a" font-size="9" font-weight="700" font-family="${FONT_SANS}">t = T/2 Mirror Envelope</text>
            <text x="300" y="321" text-anchor="middle" fill="#155e75" font-size="9.3" font-weight="800" font-family="${FONT_MONO}">Nodes Spacing λ/2   •   Node–Antinode Spacing λ/4   •   Open Fundamental = 2× Closed</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs14-g2',
        title: 'Acoustic Beats Modulated Envelope (Waxing, Waning & T_beat = 1/|ν₁−ν₂|)',
        examFrequency: 'CBSE / JEE–NEET Wave Superposition Plot',
        keyTakeaway:
          'Two close frequencies superpose into a fast carrier wave inside a cosine beat envelope; loudness peaks twice per envelope cycle, giving beat frequency ν_beat = |ν₁ − ν₂|.',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Modulated acoustic beat waveform illustrating waxing maxima, waning nodes, and beat period">
            <defs>
              <marker id="xi11-fs14-g2-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
                <polygon points="0,0 7,2.5 0,5" fill="#475569" />
              </marker>
            </defs>
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Acoustic Beats Waveform: ν_beat = |ν₁ − ν₂|</text>

            <line x1="66" y1="168" x2="546" y2="168" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs14-g2-ax)" />
            <line x1="66" y1="250" x2="66" y2="68" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-fs14-g2-ax)" />
            <text x="554" y="172" fill="#0f172a" font-size="10.2" font-weight="800">t</text>

            <path d="M 80 100 Q 138 100 196 168 Q 254 100 312 100 Q 370 100 428 168 Q 486 100 540 100" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" />
            <path d="M 80 236 Q 138 236 196 168 Q 254 236 312 236 Q 370 236 428 168 Q 486 236 540 236" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" />
            <path d="M 80 102 L 96 228 L 112 110 L 130 220 L 148 124 L 168 202 L 196 168 L 224 134 L 244 212 L 264 116 L 284 224 L 312 102 L 336 228 L 356 112 L 378 218 L 402 128 L 428 168 L 456 130 L 480 214 L 502 114 L 522 224 L 540 104" fill="none" stroke="#0284c7" stroke-width="2.1" stroke-linejoin="round" />

            <line x1="80" y1="74" x2="80" y2="96" stroke="#4f46e5" stroke-width="1.6" />
            <line x1="312" y1="74" x2="312" y2="96" stroke="#4f46e5" stroke-width="1.6" />
            <line x1="80" y1="82" x2="312" y2="82" stroke="#4f46e5" stroke-width="1.8" />
            <rect x="132" y="68" width="128" height="20" rx="5" fill="#eef2ff" stroke="#818cf8" />
            <text x="196" y="82" text-anchor="middle" fill="#312e81" font-size="9.2" font-weight="800">T_beat = 1/|ν₁−ν₂|</text>

            <text x="312" y="256" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">Waxing (Max 2a)</text>
            <text x="428" y="256" text-anchor="middle" fill="#9f1239" font-size="9.5" font-weight="800">Waning (Min 0)</text>

            <rect x="30" y="294" width="540" height="30" rx="8" fill="#fef3c7" stroke="#fbbf24" />
            <text x="300" y="313" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">Waxing Fork Lowers ν (↓)   |   Filing Prongs Raises ν (↑)   |   ν_beat = |ν₁ − ν₂|</text>
          </svg>
        `,
      },
      {
        id: 'xi11-fs14-g3',
        title: 'Boundary Reflections: Rigid Fixed Wall (π Flip) vs. Open Free Ring (0 Shift)',
        examFrequency: 'CBSE Phase-Reversal Diagram',
        keyTakeaway:
          'Fixed ends reverse displacement phase by π radians (forming Nodes), whereas free ends reflect without phase change (forming Antinodes of double amplitude).',
        svgOrTikz: `
          <svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto" role="img" aria-label="Reflection diagram showing rigid fixed wall inversion by pi versus open free ring upright reflection">
            <rect width="600" height="340" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="300" y="28" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800" font-family="${FONT_SANS}">Boundary Reflection: Fixed Wall (Δφ = π) vs. Free Ring (Δφ = 0)</text>

            <!-- LEFT: Fixed Wall -->
            <rect x="18" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="154" y="70" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">RIGID WALL: CREST → TROUGH</text>
            <rect x="252" y="96" width="12" height="140" fill="#334155" rx="2" />
            <line x1="36" y1="138" x2="252" y2="138" stroke="#94a3b8" stroke-width="1.4" />
            <path d="M 46 138 L 96 138 Q 130 96 164 138 L 252 138" fill="none" stroke="#0284c7" stroke-width="2.6" />
            <line x1="36" y1="212" x2="252" y2="212" stroke="#94a3b8" stroke-width="1.4" />
            <path d="M 46 212 L 96 212 Q 130 254 164 212 L 252 212" fill="none" stroke="#e11d48" stroke-width="2.6" />
            <text x="144" y="268" text-anchor="middle" fill="#9f1239" font-size="9.2" font-weight="800">Δφ = π rad  •  Forms Node</text>

            <!-- RIGHT: Free Ring -->
            <rect x="310" y="48" width="272" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="446" y="70" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">FREE RING: CREST → CREST</text>
            <line x1="548" y1="96" x2="548" y2="240" stroke="#475569" stroke-width="3" />
            <line x1="328" y1="138" x2="548" y2="138" stroke="#94a3b8" stroke-width="1.4" />
            <path d="M 338 138 L 388 138 Q 422 96 456 138 L 542 138" fill="none" stroke="#0284c7" stroke-width="2.6" />
            <circle cx="548" cy="138" r="5" fill="#ffffff" stroke="#0284c7" stroke-width="2" />
            <line x1="328" y1="218" x2="548" y2="218" stroke="#94a3b8" stroke-width="1.4" />
            <path d="M 338 218 L 388 218 Q 422 176 456 218 L 542 218" fill="none" stroke="#059669" stroke-width="2.6" />
            <circle cx="548" cy="218" r="5" fill="#ffffff" stroke="#059669" stroke-width="2" />
            <text x="438" y="268" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">Δφ = 0 rad  •  Forms Antinode</text>

            <rect x="20" y="294" width="560" height="30" rx="8" fill="#fff1f2" stroke="#fda4af" />
            <text x="300" y="313" text-anchor="middle" fill="#9f1239" font-size="9.8" font-weight="800" font-family="${FONT_MONO}">Closed Organ Base = Rigid Wall (Node)   |   Open Pipe Mouth = Free End (Antinode)</text>
          </svg>
        `,
      },
    ],
  },
};
