import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH1_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch1-units-measurements';

export const CLASS11_CH1_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH1_PLANE_SOLID_ANGLE: {
    caption:
      'Figure 1.1: Comparison of the two dimensionless SI supplementary quantities — Plane Angle ($d\\theta = ds/r$ in radian, 2D arc) and Solid Angle ($d\\Omega = dA/r^2$ in steradian, 3D cone).',
    svg: `
      <svg viewBox="0 0 680 310" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Comparison of Plane Angle in radians and Solid Angle in steradians">
        <defs>
          <linearGradient id="xi11-c1-arc-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6366f1" stop-opacity="0.24" />
            <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.08" />
          </linearGradient>
          <linearGradient id="xi11-c1-cone-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#6366f1" stop-opacity="0.34" />
          </linearGradient>
          <radialGradient id="xi11-c1-sphere-grad" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
            <stop offset="65%" stop-color="#e0f2fe" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.45" />
          </radialGradient>
        </defs>

        <!-- Background Panel Frames -->
        <rect x="10" y="10" width="318" height="290" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <rect x="352" y="10" width="318" height="290" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

        <!-- LEFT PANEL: PLANE ANGLE -->
        <rect x="26" y="24" width="160" height="24" rx="12" fill="#e0e7ff" stroke="#818cf8" stroke-width="1" />
        <text x="106" y="40" text-anchor="middle" fill="#3730a3" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">PLANE ANGLE (dθ)</text>
        <text x="312" y="40" text-anchor="end" fill="#475569" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">2D Sector</text>

        <!-- Circle outline + sector -->
        <circle cx="152" cy="148" r="78" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <path d="M 152 148 L 220 110 A 78 78 0 0 1 220 186 Z" fill="url(#xi11-c1-arc-fill)" stroke="#4f46e5" stroke-width="2" />
        <path d="M 220 110 A 78 78 0 0 1 220 186" fill="none" stroke="#06b6d4" stroke-width="4.5" stroke-linecap="round" />

        <!-- Radius & centre -->
        <circle cx="152" cy="148" r="4" fill="#1e293b" />
        <text x="139" y="153" text-anchor="end" fill="#1e293b" font-size="12" font-weight="700" font-family="sans-serif">O</text>
        <text x="186" y="121" text-anchor="middle" fill="#3730a3" font-size="12" font-weight="700" font-style="italic">r</text>
        <text x="186" y="182" text-anchor="middle" fill="#3730a3" font-size="12" font-weight="700" font-style="italic">r</text>

        <!-- Angle arc -->
        <path d="M 181 132 A 33 33 0 0 1 181 164" fill="none" stroke="#4f46e5" stroke-width="2" />
        <text x="196" y="152" text-anchor="middle" fill="#312e81" font-size="12.5" font-weight="700">dθ</text>
        <text x="241" y="151" text-anchor="start" fill="#0e7490" font-size="13" font-weight="700" font-style="italic">ds</text>

        <!-- Formula & Facts Box -->
        <rect x="26" y="238" width="286" height="48" rx="10" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.2" />
        <text x="169" y="257" text-anchor="middle" fill="#1e1b4b" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace">dθ = ds / r   [Unit: radian (rad)]</text>
        <text x="169" y="275" text-anchor="middle" fill="#475569" font-size="10.8" font-weight="600" font-family="sans-serif">Full Circle = 2π rad  •  1 rad ≈ 57.3°</text>

        <!-- RIGHT PANEL: SOLID ANGLE -->
        <rect x="368" y="24" width="160" height="24" rx="12" fill="#cffafe" stroke="#22d3ee" stroke-width="1" />
        <text x="448" y="40" text-anchor="middle" fill="#155e75" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">SOLID ANGLE (dΩ)</text>
        <text x="654" y="40" text-anchor="end" fill="#475569" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">3D Cone</text>

        <!-- Sphere outline + equator -->
        <circle cx="495" cy="148" r="78" fill="url(#xi11-c1-sphere-grad)" stroke="#64748b" stroke-width="1.6" />
        <ellipse cx="495" cy="148" rx="78" ry="22" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />

        <!-- 3D Cone from centre O to spherical cap -->
        <path d="M 495 148 L 550 93 Q 584 128 564 180 Z" fill="url(#xi11-c1-cone-grad)" stroke="#0284c7" stroke-width="1.8" />
        <!-- Highlighted spherical area patch dA -->
        <ellipse cx="557" cy="136" rx="14" ry="27" transform="rotate(-18 557 136)" fill="#06b6d4" fill-opacity="0.32" stroke="#0891b2" stroke-width="2.5" />

        <!-- Centre & Labels -->
        <circle cx="495" cy="148" r="4" fill="#1e293b" />
        <text x="484" y="153" text-anchor="end" fill="#1e293b" font-size="12" font-weight="700" font-family="sans-serif">O</text>
        <text x="524" y="114" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700" font-style="italic">r</text>
        <path d="M 521 124 A 34 34 0 0 1 524 160" fill="none" stroke="#0369a1" stroke-width="2" />
        <text x="536" y="146" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">dΩ</text>
        <text x="582" y="138" text-anchor="start" fill="#0e7490" font-size="12.5" font-weight="700" font-style="italic">dA</text>

        <!-- Formula & Facts Box -->
        <rect x="368" y="238" width="286" height="48" rx="10" fill="#ffffff" stroke="#a5f3fc" stroke-width="1.2" />
        <text x="511" y="257" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace">dΩ = dA / r²   [Unit: steradian (sr)]</text>
        <text x="511" y="275" text-anchor="middle" fill="#475569" font-size="10.8" font-weight="600" font-family="sans-serif">Full Sphere = 4π sr  •  [M⁰ L⁰ T⁰]</text>
      </svg>
    `,
  },
};

export const CLASS11_CH1_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-1-not-1',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'derivations',
    title: '1.1 Physical Quantities, SI System & Supplementary Units (Plane vs Solid Angle)',
    sourceBadge: 'NCERT Ch 1 §1.1–1.2',
    pyqTag: 'NCERT Ch 1 §1.1–1.2 • SI Foundations',
    content: `
[STATEMENT]
Measurement is the quantitative comparison of any physical quantity with a standard reference called a **unit**. Under the **rationalised NCERT Class XI syllabus**, Chapter 1 focuses strictly on the **International System of Units (SI)**, **Significant Figures**, and **Dimensional Analysis** (the Principle of Homogeneity, deriving physical laws, and unit conversions).

Every physical quantity $Q$ is written as the product of a numerical magnitude $n$ and its unit $u$:
$$Q = n\\,u \\quad \\implies \\quad n_1 u_1 = n_2 u_2$$
[\/STATEMENT]

[DERIVATION]
### 1. Fundamental (Base) vs Derived Quantities
* **Fundamental Quantities:** Independent quantities that do not depend on any other physical quantities for their definition. In the **SI system (Système International d'Unités)**, there are **7 base quantities**.
* **Derived Quantities:** Quantities obtained by multiplying or dividing base quantities (e.g., speed $= \\text{distance}/\\text{time}$, force $= \\text{mass} \\times \\text{acceleration}$).

| S.No. | Base Physical Quantity | SI Base Unit Name | Symbol | Dimension |
| :---: | :--- | :--- | :---: | :---: |
| 1 | Length | metre | $\\text{m}$ | $[L]$ |
| 2 | Mass | kilogram | $\\text{kg}$ | $[M]$ |
| 3 | Time | second | $\\text{s}$ | $[T]$ |
| 4 | Electric Current | ampere | $\\text{A}$ | $[A]$ or $[I]$ |
| 5 | Thermodynamic Temperature | kelvin | $\\text{K}$ | $[K]$ or $[\\Theta]$ |
| 6 | Amount of Substance | mole | $\\text{mol}$ | $[\\text{mol}]$ |
| 7 | Luminous Intensity | candela | $\\text{cd}$ | $[\\text{cd}]$ |

### 2. The Two SI Supplementary Quantities (Unit without Dimensions)
Besides the 7 base units, SI defines **two supplementary dimensionless units** for 2D and 3D geometry:

| Supplementary Quantity | Geometric Definition | SI Unit Name & Symbol | Complete Cycle | Key Conversions |
| :--- | :---: | :---: | :---: | :---: |
| **Plane Angle ($d\\theta$)** | Ratio of arc length $ds$ to radius $r$: $d\\theta = \\dfrac{ds}{r}$ | **radian** ($\\text{rad}$) | $2\\pi\\text{ rad} = 360^\\circ$ | $1\\text{ rad} \\approx 57.296^\\circ$ |
| **Solid Angle ($d\\Omega$)** | Ratio of spherical cap area $dA$ to $r^2$: $d\\Omega = \\dfrac{dA}{r^2}$ | **steradian** ($\\text{sr}$) | $4\\pi\\text{ sr}$ (sphere) | Hemisphere $= 2\\pi\\text{ sr}$ |

[DIAGRAM:XI11_CH1_PLANE_SOLID_ANGLE]

### 3. Essential Metric Prefixes & Practical Astronomical / Atomic Scales
* **Sub-multiples & Large Scales:** $1\\text{ fm} = 10^{-15}\\text{ m}$, $1\\text{ \\AA} = 10^{-10}\\text{ m}$, $1\\text{ nm} = 10^{-9}\\text{ m}$, $1\\text{ }\\mu\\text{m} = 10^{-6}\\text{ m}$.
* **Astronomical Length Units:**
  * **Astronomical Unit ($1\\text{ AU}$):** Average Earth–Sun distance $= 1.496 \\times 10^{11}\\text{ m}$.
  * **Light Year ($1\\text{ ly}$):** Distance travelled by light in vacuum in $1\\text{ year} = 9.46 \\times 10^{15}\\text{ m}$.
  * **Parsec ($1\\text{ pc}$):** Largest standard unit here $= 3.08 \\times 10^{16}\\text{ m} \\approx 3.26\\text{ ly}$.
* **Unified Atomic Mass Unit ($1\\text{ u}$):** $\\frac{1}{12}$ of mass of one $^{12}\\text{C}$ atom $= 1.66 \\times 10^{-27}\\text{ kg}$.
[\/DERIVATION]

[RESULT]
$$Q = n_1 u_1 = n_2 u_2 \\qquad d\\theta = \\frac{ds}{r}\\text{ (rad)} \\qquad d\\Omega = \\frac{dA}{r^2}\\text{ (sr)}$$

**Key Takeaway:** Plane angle ($\\text{rad}$) and solid angle ($\\text{sr}$) are the classic examples of physical quantities that possess **specific SI units** yet are completely **dimensionless** ($[M^0 L^0 T^0]$).

**Common Mistake:** Confusing a **light year ($\\text{ly}$)** with a unit of time — a light year is strictly a unit of **distance** ($9.46 \\times 10^{15}\\text{ m}$), and among astronomical distances, $1\\text{ pc} > 1\\text{ ly} > 1\\text{ AU}$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-not-2',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'derivations',
    title: '1.2 Significant Figures, Counting Rules & Arithmetic Rounding',
    sourceBadge: 'NCERT Ch 1 §1.3–1.4',
    pyqTag: 'NCERT Ch 1 §1.3 • CBSE / NEET High-Yield',
    content: `
[STATEMENT]
In any measurement, the reliable digits plus the **first uncertain digit** are collectively called **significant figures (SF)**. They express the precision of the measuring instrument — changing the unit of measurement must never alter the number of significant figures.
[\/STATEMENT]

[DERIVATION]
### 1. Five Core Rules for Counting Significant Figures
1. **All non-zero digits** are significant (e.g., $238.4$ has $4\\text{ SF}$).
2. **All captive zeros** (zeros trapped between two non-zero digits) are significant regardless of decimal placement (e.g., $1004.05$ has $6\\text{ SF}$).
3. **Leading zeros** (zeros to the left of the first non-zero digit) are **never** significant — they only locate the decimal point (e.g., $0.00405$ has only **$3\\text{ SF}$**: $4, 0, 5$).
4. **Trailing zeros depend on the decimal point:**
   * If the number **has a decimal point**, all trailing zeros at the end are significant ($0.004050 \\to 4\\text{ SF}$; $3.500 \\to 4\\text{ SF}$).
   * In a pure whole number **without a decimal point**, trailing zeros are **not** significant ($4500\\text{ m} \\to 2\\text{ SF}$). If they came from an actual measurement, write $4.500 \\times 10^3\\text{ m}$ ($4\\text{ SF}$).
5. **Exact numbers & powers of $10$:** Pure counting numbers or exact formula factors (like $2$ in $d=2r$, $\\pi$, $60\\text{ s/min}$) have **infinite significant figures**, and powers of $10$ in $a \\times 10^b$ do not contribute to SF count.

### 2. Rounding Off Uncertain Digits (Including the Odd/Even Half-Way Rule)
* **Digit $< 5$:** Drop it; leave the preceding digit unchanged ($3.742 \\to 3.74$).
* **Digit $> 5$ (or $5$ followed by any non-zero digit):** Drop it and raise the preceding digit by $1$ ($3.746 \\to 3.75$; $3.7451 \\to 3.75$).
* **Digit $= 5$ followed by nothing or only zeros:**
  * Preceding digit is **odd** $\\implies$ increase by $1$ ($2.735 \\to 2.74$).
  * Preceding digit is **even** $\\implies$ leave unchanged ($2.745 \\to 2.74$).

### 3. Arithmetic Operations with Significant Figures
| Operation | Controlling Precision Rule | Worked NCERT Illustration |
| :--- | :--- | :--- |
| **Addition & Subtraction** | Final result retains as many **decimal places** as the number with the **fewest decimal places**. | $436.32 + 227.2 + 0.301 = 663.821 \\to \\mathbf{663.8}$ ($1\\text{ decimal place}$) |
| **Multiplication & Division** | Final result retains as many **significant figures** as the factor with the **least significant figures**. | $4.237\\text{ g} / 2.51\\text{ cm}^3 = 1.6880\\dots \\to \\mathbf{1.69\\text{ g cm}^{-3}}$ ($3\\text{ SF}$) |
[\/DERIVATION]

[RESULT]
$$\\text{Unit Invariance Test: } 4.700\\text{ m} = 4.700 \\times 10^2\\text{ cm} = 4.700 \\times 10^{-3}\\text{ km} \\quad (\\text{always } 4\\text{ SF})$$

**Common Mistake:** Confusing the two arithmetic rules — writing $436.32 + 227.2 = 664$ (using 3 SF instead of **1 decimal place**) or keeping trailing zeroes out after a decimal point ($4.500\\text{ kg}$ has **4** SF, not 2!).

**Board Tip:** Whenever changing units (say $\\text{m}$ to $\\text{cm}$ or $\\text{mm}$), always express the result in **scientific notation** ($a \\times 10^b$) so you never accidentally introduce extra non-significant trailing zeros.
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-not-3',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'derivations',
    title: '1.3 Dimensions, Dimensional Formulae & Classification of Physical Quantities',
    sourceBadge: 'NCERT Ch 1 §1.5–1.6',
    pyqTag: 'NCERT Ch 1 §1.5 • CBSE / JEE Core',
    content: `
[STATEMENT]
The **dimensions** of a physical quantity are the **powers (exponents)** to which the base quantities ($M, L, T, A, K, \\dots$) must be raised to represent that quantity.

For example, since $\\text{Force} = \\text{mass} \\times \\text{acceleration}$:
$$[F] = [M^1 L^1 T^{-2}]$$
Here the dimensions of force are $1$ in mass, $1$ in length, and $-2$ in time, while $[M^1 L^1 T^{-2}]$ itself is the **dimensional formula**.
[\/STATEMENT]

[DERIVATION]
### 1. Four Categories of Quantities in Physics
| Category | Have Dimensions? | Fixed Numerical Value? | Representative Examples |
| :--- | :---: | :---: | :--- |
| **Dimensional Variables** | Yes | No | Velocity ($v$), Force ($F$), Work ($W$), Momentum ($p$) |
| **Dimensional Constants** | Yes | Yes | Gravitational constant ($G$), Planck's constant ($h$), Speed of light ($c$), Gas constant ($R$) |
| **Dimensionless Variables** | No | No | Plane angle ($\\theta$), Solid angle ($\\Omega$), Strain ($\\Delta l/l$), Refractive index ($n$) |
| **Dimensionless Constants** | No | Yes | $\\pi$, Euler's number $e$, pure integers ($1, 2, 1/2$) |

### 2. High-Yield Reference Table of Derived Quantities & Constants
| Physical Quantity | Defining Relation | Dimensional Formula | SI Unit |
| :--- | :--- | :---: | :--- |
| **Velocity / Speed ($v$)** | $\\text{displacement}/\\text{time}$ | $[M^0 L^1 T^{-1}]$ | $\\text{m s}^{-1}$ |
| **Acceleration ($a$)** | $\\Delta v / \\Delta t$ | $[M^0 L^1 T^{-2}]$ | $\\text{m s}^{-2}$ |
| **Linear Momentum ($p$)** | $p = mv$ | $[M^1 L^1 T^{-1}]$ | $\\text{kg m s}^{-1}$ |
| **Force ($F$)** | $F = ma$ | $[M^1 L^1 T^{-2}]$ | $\\text{N}$ ($\\text{kg m s}^{-2}$) |
| **Work / Energy / Torque** | $W = F\\cdot s$, $\\tau = rF\\sin\\theta$ | $[M^1 L^2 T^{-2}]$ | $\\text{J}$ or $\\text{N}\\cdot\\text{m}$ |
| **Power ($P$)** | $P = W/t$ | $[M^1 L^2 T^{-3}]$ | $\\text{W}$ ($\\text{J s}^{-1}$) |
| **Pressure / Stress / Elastic Moduli** | $P = F/A$ | $[M^1 L^{-1} T^{-2}]$ | $\\text{Pa}$ ($\\text{N m}^{-2}$) |
| **Surface Tension ($S$) / Spring Constant ($k$)** | $S = F/l$, $k = F/x$ | $[M^1 L^0 T^{-2}]$ | $\\text{N m}^{-1}$ |
| **Universal Gravitational Constant ($G$)** | $G = F r^2 / (m_1 m_2)$ | $[M^{-1} L^3 T^{-2}]$ | $\\text{N m}^2\\text{ kg}^{-2}$ |
| **Coefficient of Viscosity ($\\eta$)** | $F = 6\\pi\\eta r v$ | $[M^1 L^{-1} T^{-1}]$ | $\\text{Pa}\\cdot\\text{s}$ ($\\text{N s m}^{-2}$) |
| **Planck's Constant ($h$) / Angular Momentum ($L$)** | $h = E/\\nu$, $L = mvr$ | $[M^1 L^2 T^{-1}]$ | $\\text{J}\\cdot\\text{s}$ |
| **Moment of Inertia ($I$)** | $I = \\sum m_i r_i^2$ | $[M^1 L^2 T^0]$ | $\\text{kg m}^2$ |
| **Universal Gas Constant ($R$)** | $PV = nRT$ | $[M^1 L^2 T^{-2} K^{-1}\\text{ mol}^{-1}]$ | $\\text{J mol}^{-1}\\text{ K}^{-1}$ |
[\/DERIVATION]

[RESULT]
**Strategy for Exam Speed:** Never cram dimensions mechanically. Derive any unknown constant in 5 seconds from an iconic equation: e.g., $F = 6\\pi\\eta r v \\implies [\\eta] = \\dfrac{[M^1 L^1 T^{-2}]}{[L^1][L^1 T^{-1}]} = [M^1 L^{-1} T^{-1}]$.

**Key Takeaway:** Always express dimensional formulae with explicit square brackets and exponents (e.g., $[M^1 L^{-1} T^{-2}]$); omit $M^0$ only when clearly unnecessary, or keep all three $[M\\,L\\,T]$ powers explicit for clarity in Class XI board exams.
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-not-4',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'derivations',
    title: '1.4 Principle of Homogeneity of Dimensions & Consistency Checking (Interactive Studio)',
    sourceBadge: 'NCERT Ch 1 §1.7(a)',
    pyqTag: 'NCERT Ch 1 §1.7 • Interactive Studio',
    content: `
[STATEMENT]
**Principle of Homogeneity of Dimensions:** Two or more physical quantities can be **added, subtracted, or equated** if and only if they have the **exact same dimensions** (you cannot add $5\\text{ kg}$ to $3\\text{ m}$).

If a physical equation is $A = B + C - D\\,E$, dimensional consistency requires:
$$[A] = [B] = [C] = [D\\,E]$$
[\/STATEMENT]

[DERIVATION]
### 1. Checking Term-by-Term Consistency
To verify any formula dimensionally, break it into additive terms and inspect each term independently:
* **Example 1 ($s = ut + \\frac{1}{2}at^2$):**
  * $[LHS] = [s] = [L^1]$
  * $[ut] = [L^1 T^{-1}][T^1] = [L^1]$
  * $[\\frac{1}{2}at^2] = 1 \\cdot [L^1 T^{-2}][T^2] = [L^1]$
  * All three terms have $[M^0 L^1 T^0] \\implies$ **Dimensionally Consistent.**
* **Example 2 (Van der Waals Gas Equation: $\\left(P + \\dfrac{a}{V^2}\\right)(V - b) = RT$):**
  * Since $a/V^2$ is added to $P$: $[a] = [P][V^2] = [M^1 L^{-1} T^{-2}][L^6] = [M^1 L^5 T^{-2}]$.
  * Since $b$ is subtracted from $V$: $[b] = [V] = [L^3]$.

### 2. The Transcendental Function Argument Rule (JEE / NEET Trap!)
Functions like $\\sin(\\theta)$, $\\cos(\\theta)$, $\\tan(\\theta)$, $e^x$, $\\log_a(x)$, and $\\ln(x)$ are **pure mathematical ratios**. Therefore:
1. The **output** of the entire function is dimensionless ($[M^0 L^0 T^0]$).
2. The **input argument** inside the bracket must ALSO be completely dimensionless ($[M^0 L^0 T^0]$).

For a progressive wave $y(x, t) = A\\sin(\\omega t - kx + \\phi)$:
$$[\\omega t] = [M^0 L^0 T^0] \\implies [\\omega] = [T^{-1}], \\qquad [kx] = [M^0 L^0 T^0] \\implies [k] = [L^{-1}], \\qquad [y] = [A] = [L^1]$$
[\/DERIVATION]

[RESULT]
$$\\text{Consistency Check: } [\\text{LHS}] = [\\text{Term}_1] = [\\text{Term}_2] \\quad \\text{and} \\quad [\\text{Arg}(\\sin/\\exp/\\ln)] = [M^0 L^0 T^0]$$

**Board Tip:** Dimensional consistency is a **necessary** condition for a physical law to be valid, NOT a **sufficient** condition! For example, $K = mv^2$ and $s = ut + \\frac{1}{3}at^2$ are both *dimensionally consistent* yet *physically wrong* because dimensions cannot verify pure numerical factors like $\\frac{1}{2}$.

**Key Takeaway:** Use the Interactive Dimensional Studio above to build dimensional formulae from scratch with $a, b, c$ sliders, check $[M][L][T]$ alignment meters, and audit equation homogeneity across 5 famous equations.
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-not-5',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'derivations',
    title: '1.5 Deducing Physical Relations & Inter-System Unit Conversion',
    sourceBadge: 'NCERT Ch 1 §1.7(b)',
    pyqTag: 'NCERT Ch 1 §1.7 • Board 3-Mark Favourite',
    content: `
[STATEMENT]
Whenever a physical quantity $Q$ depends as a single power product on three known base factors ($X, Y, Z$), dimensional analysis lets us **(a) deduce the formula** up to a dimensionless constant and **(b) convert values seamlessly between unit systems** ($n_1 u_1 = n_2 u_2$).
[\/STATEMENT]

[DERIVATION]
### Application A: Converting One System of Units into Another
Let quantity $Q$ have dimensional formula $[M^a L^b T^c]$. In system 1 (base units $M_1, L_1, T_1$) its measure is $n_1$, and in system 2 (base units $M_2, L_2, T_2$) its measure is $n_2$:
$$n_1 [M_1^a L_1^b T_1^c] = n_2 [M_2^a L_2^b T_2^c] \\implies n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c$$

* **Standard Board Proof — Convert $1\\text{ N}$ (SI) into $\\text{dyne}$ (CGS):**
  Force has $[M^1 L^1 T^{-2}]$ ($a=1, b=1, c=-2$):
  $$n_2 = 1 \\left[\\frac{1\\text{ kg}}{1\\text{ g}}\\right]^1 \\left[\\frac{1\\text{ m}}{1\\text{ cm}}\\right]^1 \\left[\\frac{1\\text{ s}}{1\\text{ s}}\\right]^{-2} = 1 \\times (10^3) \\times (10^2) \\times 1 = 10^5 \\implies \\mathbf{1\\text{ N} = 10^5\\text{ dyne}}$$
* **Standard Board Proof — Convert $1\\text{ J}$ (SI) into $\\text{erg}$ (CGS):**
  Work/Energy has $[M^1 L^2 T^{-2}]$ ($a=1, b=2, c=-2$):
  $$n_2 = 1 \\left[\\frac{10^3\\text{ g}}{1\\text{ g}}\\right]^1 \\left[\\frac{10^2\\text{ cm}}{1\\text{ cm}}\\right]^2 (1)^{-2} = 10^3 \\times 10^4 = 10^7 \\implies \\mathbf{1\\text{ J} = 10^7\\text{ erg}}$$

### Application B: Deducing Relations Among Physical Quantities
Follow this exact 4-step template in CBSE 3-mark derivations:
1. Write $Q = k \\, X^a Y^b Z^c$ (where $k$ is a dimensionless constant).
2. Substitute the dimensional formula of every quantity on LHS and RHS.
3. Combine RHS powers of $M, L, T$ and apply the Principle of Homogeneity to equate exponents.
4. Solve the simultaneous linear equations for $a, b, c$ and substitute back.

**Worked Illustration — Centripetal Force ($F$) in Circular Motion:**
Assume $F$ depends on mass $m$, speed $v$, and radius $r$: $F = k\\, m^a v^b r^c$.
$$[M^1 L^1 T^{-2}] = [M]^a [L T^{-1}]^b [L]^c = [M^a L^{b+c} T^{-b}]$$
Equating exponents: $a = 1$, $-b = -2 \\implies b = 2$, and $b + c = 1 \\implies c = -1$.
$$F = k \\, m^1 v^2 r^{-1} = k\\frac{mv^2}{r} \\quad (\\text{experimentally } k = 1 \\implies F = \\frac{mv^2}{r})$$

<details class="flux-derivation-box" id="deriv-ch1-dimensional-deduction">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof</span><span>Show Complete Step-by-Step Derivation (Dimensional Analysis)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<h4 class="flux-deriv-subhead">Part A: Time Period of a Simple Pendulum ($T = k\\sqrt{l/g}$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Express dependence as a power product:</strong> Assume time period $T$ depends on bob mass $m$, string length $l$, and gravitational acceleration $g$:
$$T \\propto m^a\\,l^b\\,g^c \\implies T = k\\,m^a\\,l^b\\,g^c$$
<span class="flux-deriv-note">(where $k$ is a dimensionless proportionality constant).</span></li>
<li><strong>Substitute dimensional formulae on both sides:</strong> Using $[T] = [M^0 L^0 T^1]$, $[m] = [M^1]$, $[l] = [L^1]$, and $[g] = [L^1 T^{-2}]$:
$$[M^0 L^0 T^1] = [M]^a [L]^b [L T^{-2}]^c$$</li>
<li><strong>Combine RHS exponents:</strong> Apply index laws $(x^p)^q = x^{pq}$ and $x^p \\cdot x^q = x^{p+q}$:
$$[M^0 L^0 T^1] = [M^a L^{b+c} T^{-2c}]$$</li>
<li><strong>Equate powers using the Principle of Homogeneity:</strong> Match exponents of $M$, $L$, and $T$ independently:
$$a = 0, \\qquad b + c = 0, \\qquad -2c = 1$$</li>
<li><strong>Solve the simultaneous linear equations step-by-step:</strong>
$$-2c = 1 \\implies c = -\\frac{1}{2}$$
$$b + c = 0 \\implies b = -c = -\\left(-\\frac{1}{2}\\right) = +\\frac{1}{2}, \\qquad a = 0$$</li>
<li><strong>Substitute $(a, b, c) = (0, \\tfrac{1}{2}, -\\tfrac{1}{2})$ back into $T = k\\,m^a l^b g^c$:</strong>
$$T = k\\,m^0\\,l^{1/2}\\,g^{-1/2} = k\\frac{l^{1/2}}{g^{1/2}} = k\\sqrt{\\frac{l}{g}}$$
<span class="flux-deriv-note">(Experiment gives $k = 2\\pi \\implies T = 2\\pi\\sqrt{l/g}$, independent of bob mass $m$.)</span></li>
</ol>
<h4 class="flux-deriv-subhead">Part B: Centripetal Force ($F = k\\,\\dfrac{mv^2}{r}$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Set up the power-law relation:</strong> Assume $F \\propto m^a v^b r^c \\implies F = k\\,m^a v^b r^c$ <span class="flux-deriv-note">(dimensionless $k$).</span></li>
<li><strong>Substitute $[F] = [M^1 L^1 T^{-2}]$, $[m] = [M]$, $[v] = [L T^{-1}]$, $[r] = [L]$ and simplify:</strong>
$$[M^1 L^1 T^{-2}] = [M]^a [L T^{-1}]^b [L]^c = [M^a L^{b+c} T^{-b}]$$</li>
<li><strong>Equate exponents of $M$, $L$, and $T$ (Dimensional Homogeneity):</strong>
$$a = 1, \\qquad b + c = 1, \\qquad -b = -2$$</li>
<li><strong>Solve for $a, b, c$:</strong> From $-b = -2 \\implies b = 2$; substituting $b = 2$ into $b + c = 1 \\implies 2 + c = 1 \\implies c = -1$; and $a = 1$.</li>
<li><strong>Substitute $(a, b, c) = (1, 2, -1)$ back into $F = k\\,m^a v^b r^c$:</strong>
$$F = k\\,m^1\\,v^2\\,r^{-1} = k\\frac{mv^2}{r} \\qquad (\\text{experimentally } k = 1)$$</li>
</ol>
</div>
</details>
[\/DERIVATION]

[RESULT]
$$n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c \\qquad \\mathbf{1\\text{ N} = 10^5\\text{ dyne}}, \\qquad \\mathbf{1\\text{ J} = 10^7\\text{ erg}}$$

**Common Mistake:** Swapping the ratio inside brackets to $[M_2/M_1]^a$ instead of $[M_1/M_2]^a$ when computing $n_2$. Quick sanity check: if the target unit ($u_2$, like $\\text{erg}$ or $\\text{dyne}$) is *smaller*, the new numerical count $n_2$ must be *larger*!
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-not-6',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'derivations',
    title: '1.6 Limitations of Dimensional Analysis & Identical-Dimension Pairs',
    sourceBadge: 'NCERT Ch 1 §1.7 (Critical Note)',
    pyqTag: 'NCERT / JEE Main High-Yield',
    content: `
[STATEMENT]
Dimensional analysis is a powerful first-pass filter in physics, yet it suffers from **five fundamental limitations**. Understanding these limits — along with high-frequency **identical-dimension pairs** — prevents classic CBSE Assertion-Reasoning and JEE/NEET MCQ mistakes.
[\/STATEMENT]

[DERIVATION]
### 1. Five Limitations of Dimensional Analysis
1. **Cannot find dimensionless constants:** The pure numbers like $\\frac{1}{2}$ in $K = \\frac{1}{2}mv^2$ or $2\\pi$ in $T = 2\\pi\\sqrt{l/g}$ cannot be deduced by dimensions alone; experiment or calculus is needed.
2. **Fails for additive/multi-term expressions:** Cannot derive formulas made of two or more terms, such as $s = ut + \\frac{1}{2}at^2$ or $v = u + at$.
3. **Breaks when variables exceed available base equations:** In mechanics there are only 3 independent equations ($M, L, T$). If $Q$ depends on **4 or more** mechanical variables (or if two independent factors have the same/proportional dimensions), the exponents cannot be solved uniquely.
4. **Inapplicable to transcendental functions:** Cannot derive equations involving $\\sin\\theta$, $\\cos\\theta$, $e^{kx}$, or $\\ln(x)$.
5. **Cannot distinguish between different physical quantities sharing identical dimensions:** Nor can it distinguish between scalar vs vector quantities (e.g., Work vs Torque).

### 2. Master JEE / NEET Table: Pairs Having Identical Dimensions
| Dimensional Formula | Physical Quantities Sharing This Dimension | Key Insight |
| :---: | :--- | :--- |
| **$[M^1 L^2 T^{-2}]$** | **Work, Kinetic/Potential Energy, Heat, Torque ($\\vec{\\tau}$)** | Torque is an axial vector ($\\text{N}\\cdot\\text{m}$); Energy is a scalar ($\\text{J}$). |
| **$[M^1 L^{-1} T^{-2}]$** | **Pressure, Stress, Young's/Bulk/Shear Modulus, Energy Density ($u = E/V$)** | $\\text{J m}^{-3} = \\text{N}\\cdot\\text{m}/\\text{m}^3 = \\text{N m}^{-2} = \\text{Pa}$. |
| **$[M^1 L^2 T^{-1}]$** | **Planck's Constant ($h$), Angular Momentum ($L$)** | $[h] = [E/\\nu]$ and $[L] = [mvr]$ both equal $[M^1 L^2 T^{-1}]$. |
| **$[M^0 L^0 T^{-1}]$** | **Frequency ($\\nu$), Angular Velocity ($\\omega$), Velocity Gradient ($dv/dx$), Decay Constant ($\\lambda$)** | All carry dimension $T^{-1}$ despite different meanings ($\\text{Hz}$ vs $\\text{rad s}^{-1}$). |
| **$[M^1 L^0 T^{-2}]$** | **Surface Tension ($S = F/l$), Spring Constant ($k = F/x$), Surface Energy per unit area** | All represent force per unit length ($\\text{N m}^{-1}$). |
| **$[M^1 L^1 T^{-1}]$** | **Linear Momentum ($p$), Impulse ($J = F\\Delta t$)** | Impulse-Momentum theorem: $\\vec{J} = \\Delta\\vec{p}$. |
| **$[M^0 L^1 T^{-2}]$** | **Acceleration ($a$), Gravitational Field Intensity ($E_g = F/m = g$)** | $1\\text{ N kg}^{-1} = 1\\text{ m s}^{-2}$. |
| **$[M^0 L^0 T^0]$** | **Strain, Refractive Index, Relative Density, Plane Angle, Solid Angle, Poisson's Ratio** | Dimensionless (note: angles still carry $\\text{rad}$, $\\text{sr}$ units!). |
[\/DERIVATION]

[RESULT]
**Key Takeaway:** Four families dominate Class XI & JEE/NEET matching questions: **(1) Work / Torque / Energy**, **(2) Pressure / Stress / Modulus / Energy Density**, **(3) Planck's Constant $h$ / Angular Momentum $L$**, and **(4) Frequency / Angular Velocity / Velocity Gradient**.

**Board Tip:** In CBSE exams, if asked *"A dimensionally correct equation need not be physically correct"*, immediately support it with a counterexample like $K = \\frac{1}{5}mv^2$ (dimensions $[ML^2T^{-2}]$ match LHS & RHS, yet the factor $\\frac{1}{5}$ is wrong).
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. SELECTED NCERT EXAMPLES (3 Rationalised Solved Examples)
     ========================================================================== */
  {
    id: 'xi-1-ex-1',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 1.1: Checking Dimensional Consistency of K.E. vs P.E. Relation',
    sourceBadge: 'NCERT Example 1.1',
    pyqTag: 'NCERT Solved Example • Homogeneity',
    content: `
[STATEMENT]
Let us consider the equation:
$$\\frac{1}{2}mv^2 = mgh$$
where $m$ is the mass of the body, $v$ its velocity, $g$ is the acceleration due to gravity, and $h$ is the height. Check whether this equation is **dimensionally correct**.
[\/STATEMENT]

[DERIVATION]
1. **Evaluate dimensions of Left-Hand Side (LHS):**
   Ignoring the pure dimensionless fraction $\\frac{1}{2}$:
   $$\\text{LHS} = [m][v]^2 = [M^1] \\cdot [L^1 T^{-1}]^2 = [M^1 L^2 T^{-2}]$$

2. **Evaluate dimensions of Right-Hand Side (RHS):**
   $$\\text{RHS} = [m][g][h] = [M^1] \\cdot [L^1 T^{-2}] \\cdot [L^1] = [M^1 L^2 T^{-2}]$$

3. **Compare LHS and RHS:**
   $$[\\text{LHS}] = [\\text{RHS}] = [M^1 L^2 T^{-2}]$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\text{Since } [\\text{LHS}] = [\\text{RHS}] = [M^1 L^2 T^{-2}], \\text{ the equation is dimensionally correct.}}$$

**Exam Insight:** While $\\frac{1}{2}mv^2 = mgh$ is dimensionally valid, it applies physically only when all potential energy is converted completely into kinetic energy (no friction/drag).
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-ex-2',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 1.2: Deducing Expression for Time Period of a Simple Pendulum',
    sourceBadge: 'NCERT Example 1.2',
    pyqTag: 'NCERT Solved Example • Deducing Relations',
    content: `
[STATEMENT]
Consider a simple pendulum having a bob attached to a string that oscillates under the action of gravity. Suppose that the **period of oscillation $T$** of the simple pendulum depends on its **length ($l$)**, **mass of the bob ($m$)**, and **acceleration due to gravity ($g$)**. Derive the expression for its time period using the method of dimensions.
[\/STATEMENT]

[DERIVATION]
1. **Set up power-law dependence with a dimensionless constant $k$:**
   $$T = k \\, l^x g^y m^z$$

2. **Substitute dimensions on both sides:**
   $$[M^0 L^0 T^1] = [L]^x [L^1 T^{-2}]^y [M]^z$$
   $$[M^0 L^0 T^1] = [M^z \\, L^{x+y} \\, T^{-2y}]$$

3. **Equate exponents of $M, L, T$:**
   * Exponent of $M$: $z = 0$
   * Exponent of $T$: $-2y = 1 \\implies y = -\\dfrac{1}{2}$
   * Exponent of $L$: $x + y = 0 \\implies x = -y = +\\dfrac{1}{2}$

4. **Substitute back into original expression:**
   $$T = k \\, l^{1/2} g^{-1/2} m^0 = k\\sqrt{\\frac{l}{g}}$$
   (Experiments/SHM analysis fix $k = 2\\pi$.)
[\/DERIVATION]

[RESULT]
$$\\mathbf{T = 2\\pi\\sqrt{\\frac{l}{g}}}$$
Notice how dimensional analysis automatically proved **$z = 0$**, confirming that the pendulum's time period is independent of the bob's mass $m$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-ex-3',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 1.3: Density Calculation & Significant-Figure Rounding Rule',
    sourceBadge: 'NCERT Example (Sig Figs)',
    pyqTag: 'NCERT Solved Example • Significant Figures',
    content: `
[STATEMENT]
$5.74\\text{ g}$ of a substance occupies a volume of $1.2\\text{ cm}^3$. Express its **density** by keeping the significant figures in view (both in $\\text{g cm}^{-3}$ and in SI units $\\text{kg m}^{-3}$).
[\/STATEMENT]

[DERIVATION]
1. **Identify significant figures in the given measurements:**
   * Mass $m = 5.74\\text{ g} \\implies \\mathbf{3\\text{ significant figures}}$
   * Volume $V = 1.2\\text{ cm}^3 \\implies \\mathbf{2\\text{ significant figures}}$

2. **Compute raw quotient:**
   $$\\rho = \\frac{m}{V} = \\frac{5.74\\text{ g}}{1.2\\text{ cm}^3} = 4.78333\\dots\\text{ g cm}^{-3}$$

3. **Apply division rounding rule:**
   In multiplication or division, the result should retain as many significant figures as the original number with the **least significant figures** (here, $2\\text{ SF}$ from $1.2\\text{ cm}^3$).
   Rounding $4.7833\\dots$ to $2\\text{ SF}$ ($8 > 5$, so round up):
   $$\\rho = 4.8\\text{ g cm}^{-3}$$

4. **Convert to SI units preserving $2\\text{ SF}$:**
   $$1\\text{ g cm}^{-3} = 10^3\\text{ kg m}^{-3} \\implies \\rho = 4.8 \\times 10^3\\text{ kg m}^{-3}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\rho = 4.8\\text{ g cm}^{-3} = 4.8 \\times 10^3\\text{ kg m}^{-3} \\quad (2\\text{ significant figures})}$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. SELECTED NCERT EXERCISES (3 Rationalised NCERT Exercises)
     ========================================================================== */
  {
    id: 'xi-1-exc-1',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Exercise 1.1 & 1.2: SI Conversions for Volume, Area, Speed & Relative Density',
    sourceBadge: 'NCERT Ex 1.1 & 1.2',
    pyqTag: 'NCERT Exercise • Unit Conversions',
    content: `
[STATEMENT]
Fill in the blanks by suitable conversion of units:
1. **(a)** The volume of a cube of side $1\\text{ cm}$ is equal to $\\underline{\\quad\\quad}\\text{ m}^3$.
2. **(b)** The surface area of a solid cylinder of radius $2.0\\text{ cm}$ and height $10.0\\text{ cm}$ is equal to $\\underline{\\quad\\quad}\\text{ (mm)}^2$.
3. **(c)** A vehicle moving with a speed of $18\\text{ km h}^{-1}$ covers $\\underline{\\quad\\quad}\\text{ m}$ in $1\\text{ s}$.
4. **(d)** The relative density of lead is $11.3$. Its density is $\\underline{\\quad\\quad}\\text{ g cm}^{-3}$ or $\\underline{\\quad\\quad}\\text{ kg m}^{-3}$.
[\/STATEMENT]

[DERIVATION]
* **(a) Volume of $1\\text{ cm}$ cube:**
  $$\\text{Side } a = 1\\text{ cm} = 10^{-2}\\text{ m} \\implies V = a^3 = (10^{-2}\\text{ m})^3 = \\mathbf{10^{-6}\\text{ m}^3}$$

* **(b) Total surface area of solid cylinder ($r = 2.0\\text{ cm} = 20\\text{ mm}$, $h = 10.0\\text{ cm} = 100\\text{ mm}$):**
  $$A = 2\\pi r(r + h) = 2 \\times 3.1416 \\times 20\\text{ mm} \\times (20 + 100)\\text{ mm}$$
  $$A = 125.66 \\times 120 = 15079.6\\text{ mm}^2 \\approx \\mathbf{1.5 \\times 10^4\\text{ mm}^2} \\quad (2\\text{ SF})$$

* **(c) Speed $18\\text{ km h}^{-1}$ in $\\text{m s}^{-1}$:**
  $$v = 18\\text{ km h}^{-1} = 18 \\times \\frac{1000\\text{ m}}{3600\\text{ s}} = 18 \\times \\frac{5}{18}\\text{ m s}^{-1} = 5\\text{ m s}^{-1}$$
  Distance covered in $t = 1\\text{ s}$: $d = v\\,t = 5\\text{ m s}^{-1} \\times 1\\text{ s} = \\mathbf{5\\text{ m}}$.

* **(d) Relative density of lead ($11.3$):**
  $$\\rho = (\\text{Relative Density}) \\times \\rho_{\\text{water}} = 11.3 \\times 1\\text{ g cm}^{-3} = \\mathbf{11.3\\text{ g cm}^{-3}}$$
  $$\\rho = 11.3 \\times 10^3\\text{ kg m}^{-3} = \\mathbf{1.13 \\times 10^4\\text{ kg m}^{-3}}$$
[\/DERIVATION]

[RESULT]
* **(a)** $10^{-6}\\text{ m}^3$
* **(b)** $1.5 \\times 10^4\\text{ mm}^2$
* **(c)** $5\\text{ m}$
* **(d)** $11.3\\text{ g cm}^{-3}$ or $1.13 \\times 10^4\\text{ kg m}^{-3}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-exc-2',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Exercise 1.10 & 1.11: Counting Significant Figures & Plate Area / Volume',
    sourceBadge: 'NCERT Ex 1.10 & 1.11',
    pyqTag: 'NCERT Exercise • Precision & Sig Figs',
    content: `
[STATEMENT]
1. **State the number of significant figures** in: (a) $0.007\\text{ m}^2$, (b) $2.64 \\times 10^{24}\\text{ kg}$, (c) $0.2370\\text{ g cm}^{-3}$, (d) $6.320\\text{ J}$, (e) $6.032\\text{ N m}^{-2}$, (f) $0.0006032\\text{ m}^2$.
2. **Compute the area and volume** of a rectangular metal sheet of length $4.234\\text{ m}$, breadth $1.005\\text{ m}$, and thickness $2.01\\text{ cm}$ to correct significant figures.
[\/STATEMENT]

[DERIVATION]
### Part 1: Counting Significant Figures
* **(a) $0.007\\text{ m}^2$:** Leading zeros before $7$ are not significant $\\implies \\mathbf{1\\text{ SF}}$.
* **(b) $2.64 \\times 10^{24}\\text{ kg}$:** Only coefficient $2.64$ counts $\\implies \\mathbf{3\\text{ SF}}$.
* **(c) $0.2370\\text{ g cm}^{-3}$:** Leading zero excluded, trailing zero after decimal included $\\implies \\mathbf{4\\text{ SF}}$ ($2, 3, 7, 0$).
* **(d) $6.320\\text{ J}$:** Trailing zero after decimal is significant $\\implies \\mathbf{4\\text{ SF}}$.
* **(e) $6.032\\text{ N m}^{-2}$:** Captive zero between $6$ and $3$ is significant $\\implies \\mathbf{4\\text{ SF}}$.
* **(f) $0.0006032\\text{ m}^2$:** Leading zeros excluded, captive zero between $6$ and $3$ included $\\implies \\mathbf{4\\text{ SF}}$ ($6, 0, 3, 2$).

### Part 2: Total Surface Area and Volume of Rectangular Sheet
Given: $l = 4.234\\text{ m}$ ($4\\text{ SF}$), $b = 1.005\\text{ m}$ ($4\\text{ SF}$), $t = 2.01\\text{ cm} = 0.0201\\text{ m}$ ($3\\text{ SF}$).
Notice the **least significant figures among the measurements is $3$** (from thickness $t$).

* **Total Surface Area ($A = 2(lb + bt + tl)$):**
  $$A = 2[(4.234)(1.005) + (1.005)(0.0201) + (0.0201)(4.234)]$$
  $$A = 2[4.25517 + 0.0202005 + 0.0851034] = 2(4.3604739) = 8.7209478\\text{ m}^2$$
  Rounding to $3\\text{ SF}$: **$A = 8.72\\text{ m}^2$**.

* **Volume ($V = l \\times b \\times t$):**
  $$V = 4.234 \\times 1.005 \\times 0.0201 = 0.085528917\\text{ m}^3$$
  Rounding to $3\\text{ SF}$: **$V = 0.0855\\text{ m}^3$** (or $8.55 \\times 10^{-2}\\text{ m}^3$).
[\/DERIVATION]

[RESULT]
* **Part 1 Counts:** (a) $1$, (b) $3$, (c) $4$, (d) $4$, (e) $4$, (f) $4$.
* **Part 2 Results (3 SF):** $\\mathbf{A = 8.72\\text{ m}^2}$, $\\mathbf{V = 0.0855\\text{ m}^3}$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-1-exc-3',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Exercise 1.14: Screening Wave Equations via Dimensional Homogeneity',
    sourceBadge: 'NCERT Ex 1.14',
    pyqTag: 'NCERT Exercise • Transcendental Argument Check',
    content: `
[STATEMENT]
The displacement $y$ of a particle undergoing periodic motion is proposed by four student formulas (where $a$ is maximum displacement, $v$ is speed of particle, $T$ is time period, and $t$ is time):
* **(a)** $y = a\\sin\\left(\\dfrac{2\\pi t}{T}\\right)$
* **(b)** $y = a\\sin(vt)$
* **(c)** $y = \\left(\\dfrac{a}{T}\\right)\\sin\\left(\\dfrac{t}{a}\\right)$
* **(d)** $y = (a\\sqrt{2})\\left[\\sin\\left(\\dfrac{2\\pi t}{T}\\right) + \\cos\\left(\\dfrac{2\\pi t}{T}\\right)\\right]$

Rule out the **wrong** formulas on dimensional grounds.
[\/STATEMENT]

[DERIVATION]
Two simultaneous dimensional conditions must hold for any sine/cosine formula:
1. The argument inside $\\sin(\\dots)$ or $\\cos(\\dots)$ must be **dimensionless** ($[M^0 L^0 T^0]$).
2. The multiplying amplitude outside must share $[L^1]$ with LHS $[y]$.

* **Check (a): $y = a\\sin(2\\pi t / T)$:**
  * Argument: $[2\\pi t / T] = [T]/[T] = [M^0 L^0 T^0]$ (dimensionless — PASS).
  * Amplitude: $[a] = [L^1] = [y]$ (PASS).
  * $\\implies$ **Dimensionally Correct.**

* **Check (b): $y = a\\sin(vt)$:**
  * Argument: $[vt] = [L^1 T^{-1}][T^1] = [L^1] \\neq [M^0 L^0 T^0]$ (FAIL!).
  * $\\implies$ **Dimensionally Wrong** (angle cannot have length dimensions!).

* **Check (c): $y = (a/T)\\sin(t/a)$:**
  * Argument: $[t/a] = [T^1 L^{-1}] \\neq [M^0 L^0 T^0]$ (FAIL!).
  * Amplitude: $[a/T] = [L^1 T^{-1}] \\neq [L^1]$ (FAIL!).
  * $\\implies$ **Dimensionally Wrong.**

* **Check (d): $y = (a\\sqrt{2})[\\sin(2\\pi t/T) + \\cos(2\\pi t/T)]$:**
  * Argument: $[2\\pi t/T] = [M^0 L^0 T^0]$ (PASS).
  * Bracket sum: dimensionless $+$ dimensionless $=$ dimensionless (PASS).
  * Amplitude: $[a\\sqrt{2}] = [L^1] = [y]$ (PASS).
  * $\\implies$ **Dimensionally Correct.**
[\/DERIVATION]

[RESULT]
* **Correct Formulas (Dimensionally):** **(a)** and **(d)**.
* **Ruled Out (Wrong):** **(b)** and **(c)** violate the dimensionless-argument law (and amplitude dimensions in **(c)**).
[\/RESULT]
    `,
  },

  /* ==========================================================================
     4. CBQ / JEE / NEET FOUNDATION QUESTIONS (10 Competency-Based Questions)
     ========================================================================== */
  {
    id: 'xi-1-cbq-1',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 1: Dimensions of Van der Waals Constants a, b & Ratio a/b² (JEE / NEET Classic)',
    sourceBadge: 'JEE Main / NEET Pattern',
    pyqTag: 'CBQ • Van der Waals Homogeneity',
    content: `
In the real-gas Van der Waals equation for $1\\text{ mole}$ of gas,
$$\\left(P + \\frac{a}{V^2}\\right)(V - b) = RT$$
where $P$ is pressure, $V$ is molar volume, and $T$ is absolute temperature:
1. Determine the dimensional formulae and SI units of $a$ and $b$.
2. Which common physical quantity shares the exact dimensions of the ratio $\\dfrac{a}{b^2}$?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Step 1 (Apply Principle of Homogeneity):</strong></p>
    <ul>
      <li>Since $a/V^2$ is added to pressure $P$: $[a] = [P][V^2] = [M^1 L^{-1} T^{-2}][L^3]^2 = [M^1 L^5 T^{-2}]$.<br/>SI unit of $a$: $\\text{Pa}\\cdot\\text{m}^6 = \\text{N}\\cdot\\text{m}^4 = \\text{kg m}^5\\text{ s}^{-2}$.</li>
      <li>Since $b$ is subtracted from volume $V$: $[b] = [V] = [M^0 L^3 T^0]$.<br/>SI unit of $b$: $\\text{m}^3$.</li>
    </ul>
    <p><strong>Step 2 (Evaluate $[a/b^2]$):</strong></p>
    $$\\left[\\frac{a}{b^2}\\right] = \\frac{[M^1 L^5 T^{-2}]}{[L^3]^2} = \\frac{[M^1 L^5 T^{-2}]}{[L^6]} = [M^1 L^{-1} T^{-2}]$$
    <p><strong>Answer:</strong> $[a] = [M^1 L^5 T^{-2}]$, $[b] = [M^0 L^3 T^0]$, and $[a/b^2] = [M^1 L^{-1} T^{-2}]$, which matches <strong>Pressure / Stress / Energy Density / Elastic Modulus</strong>!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-2',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 2: Non-Standard Fundamental System Using Force (F), Velocity (V) & Time (T)',
    sourceBadge: 'JEE Main 2021 Style',
    pyqTag: 'CBQ • Alternative Base Units',
    content: `
If **Force ($F$)**, **Velocity ($V$)**, and **Time ($T$)** are taken as the three fundamental physical quantities instead of Mass, Length, and Time:
1. Express the dimensional formula of **Mass ($M$)** in terms of $F, V,$ and $T$.
2. Express the dimensional formula of **Energy ($E$)** and **Density ($\\rho$)** in this $F$-$V$-$T$ system.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Quick Algebraic Method (faster than solving 3×3 linear matrices):</strong></p>
    <ul>
      <li>From $F = m\\,\\dfrac{\\Delta v}{\\Delta t}$, rearrange directly: $M \\sim \\dfrac{F\\,T}{V} \\implies \\mathbf{[M] = [F^1 V^{-1} T^1]}$.</li>
      <li>Since Length $L \\sim V \\cdot T$, Energy is $W = F \\cdot L \\sim F(V T) \\implies \\mathbf{[E] = [F^1 V^1 T^1]}$.</li>
      <li>Density is $\\rho = \\dfrac{M}{L^3} \\sim \\dfrac{F T V^{-1}}{(VT)^3} = \\dfrac{F T V^{-1}}{V^3 T^3} = \\mathbf{[F^1 V^{-4} T^{-2}]}$.</li>
    </ul>
    <p><strong>Answer:</strong> $[M] = [F^1 V^{-1} T^1]$, $[E] = [F^1 V^1 T^1]$, and $[\\rho] = [F^1 V^{-4} T^{-2}]$.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-3',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 3: Exponential Decay Law with Pressure, Distance & Boltzmann Constant',
    sourceBadge: 'JEE Advanced / NEET',
    pyqTag: 'CBQ • Transcendental Function',
    content: `
Pressure $P$ depends on distance $z$ according to the relation:
$$P = \\frac{\\alpha}{\\beta}\\,\\exp\\!\\left(-\\frac{\\alpha z}{k_B\\theta}\\right)$$
where $\\alpha, \\beta$ are constants, $z$ is distance, $k_B$ is Boltzmann's constant ($[k_B\\theta] = [\\text{Energy}] = [M^1 L^2 T^{-2}]$), and $\\theta$ is absolute temperature. Find the dimensional formula of **$\\beta$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Step 1 (Force exponential argument to be dimensionless):</strong></p>
    $$\\left[\\frac{\\alpha z}{k_B \\theta}\\right] = [M^0 L^0 T^0] \\implies [\\alpha] = \\frac{[k_B \\theta]}{[z]} = \\frac{[M^1 L^2 T^{-2}]}{[L^1]} = [M^1 L^1 T^{-2}] \\; (\\text{Newton!})$$
    <p><strong>Step 2 (Equate pre-factor $\\alpha/\\beta$ to Pressure $P$):</strong></p>
    Since $\\exp(\\dots)$ is dimensionless:
    $$[P] = \\frac{[\\alpha]}{[\\beta]} \\implies [\\beta] = \\frac{[\\alpha]}{[P]} = \\frac{[M^1 L^1 T^{-2}]}{[M^1 L^{-1} T^{-2}]} = [M^0 L^2 T^0]$$
    <p><strong>Answer:</strong> $[\\beta] = [M^0 L^2 T^0]$ (has the dimensions of <strong>Area</strong>!).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-4',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 4: Deducing Viscous Drag Force (Stokes Law) Dimensionally',
    sourceBadge: 'CBSE Competency Question',
    pyqTag: 'CBQ • Power-Law Deduction',
    content: `
A tiny metal sphere of radius $r$ falls slowly at terminal speed $v$ through a fluid of coefficient of viscosity $\\eta$ ($[\\eta] = [M^1 L^{-1} T^{-1}]$). Using dimensional analysis, deduce the expression for the viscous drag force $F$ acting on the sphere (take proportionality constant $k = 6\\pi$ from fluid mechanics).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Let $F = k\\, \\eta^a r^b v^c$.</p>
    $$[M^1 L^1 T^{-2}] = [M^1 L^{-1} T^{-1}]^a [L^1]^b [L^1 T^{-1}]^c = [M^a \\, L^{-a+b+c} \\, T^{-a-c}]$$
    <ul>
      <li>From $M$: $a = 1$.</li>
      <li>From $T$: $-a - c = -2 \\implies -1 - c = -2 \\implies c = 1$.</li>
      <li>From $L$: $-a + b + c = 1 \\implies -1 + b + 1 = 1 \\implies b = 1$.</li>
    </ul>
    <p><strong>Answer:</strong> $F = k\\,\\eta r v = \\mathbf{6\\pi\\eta r v}$ (Stokes' Law).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-5',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 5: Converting 1 Joule of Energy into a Custom Mega-Unit System',
    sourceBadge: 'CBSE / JEE Main',
    pyqTag: 'CBQ • Unit System Conversion',
    content: `
A new system of units is defined such that the unit of mass is $10\\text{ kg}$, the unit of length is $1\\text{ km}$ ($10^3\\text{ m}$), and the unit of time is $1\\text{ min}$ ($60\\text{ s}$). Calculate the numerical value of $1\\text{ Joule}$ of energy in this new system.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Energy has dimensions $[M^1 L^2 T^{-2}]$ ($a=1, b=2, c=-2$):</p>
    $$n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^2 \\left[\\frac{T_1}{T_2}\\right]^{-2}$$
    $$n_2 = 1 \\left[\\frac{1\\text{ kg}}{10\\text{ kg}}\\right]^1 \\left[\\frac{1\\text{ m}}{10^3\\text{ m}}\\right]^2 \\left[\\frac{1\\text{ s}}{60\\text{ s}}\\right]^{-2} = \\frac{1}{10} \\times 10^{-6} \\times 60^2$$
    $$n_2 = 3600 \\times 10^{-7} = 3.6 \\times 10^{-4}$$
    <p><strong>Answer:</strong> $1\\text{ J} = \\mathbf{3.6 \\times 10^{-4}\\text{ new energy units}}$.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-6',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 6: Subtraction Precision Trap — Least Decimal Places Rule',
    sourceBadge: 'NEET / CBSE MCQs',
    pyqTag: 'CBQ • Significant Figures Trap',
    content: `
Evaluate the difference $9.99\\text{ m} - 0.0099\\text{ m}$ respecting significant-figure arithmetic rules. Why does the student answer $9.9801\\text{ m}$ lose marks?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Exact mathematical subtraction gives: $9.99 - 0.0099 = 9.9801\\text{ m}$.</p>
    <p>In <strong>addition or subtraction</strong>, we match the number with the <strong>fewest decimal places</strong> (NOT the fewest total significant figures):</p>
    <ul>
      <li>$9.99\\text{ m}$ has <strong>2 decimal places</strong> (least precise!).</li>
      <li>$0.0099\\text{ m}$ has 4 decimal places.</li>
    </ul>
    <p>Therefore, round $9.9801\\text{ m}$ to 2 decimal places: $0 < 5$, so keep $9.98$.</p>
    <p><strong>Answer:</strong> $\\mathbf{9.98\\text{ m}}$. Writing $9.9801\\text{ m}$ falsely claims $\\pm 0.0001\\text{ m}$ accuracy even though the first measurement $9.99\\text{ m}$ is uncertain at the hundredths place.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-7',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 7: Rounding-Off Halfway Case (Odd vs Even Preceding Digit)',
    sourceBadge: 'CBSE Diagnostic Case',
    pyqTag: 'CBQ • Rounding Rules',
    content: `
Round each of the following four numbers strictly to **$3$ significant figures** using NCERT rounding rules:
* **(i)** $2.745$
* **(ii)** $2.735$
* **(iii)** $1.4550$
* **(iv)** $1.4450$

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>When the first digit dropped is exactly $5$ (with no non-zero digits after it), <strong>round to even</strong>:</p>
    <ul>
      <li><strong>(i) $2.745$:</strong> 3rd digit is $4$ (even) $\\implies$ keep unchanged $\\to \\mathbf{2.74}$.</li>
      <li><strong>(ii) $2.735$:</strong> 3rd digit is $3$ (odd) $\\implies$ increment by $1$ $\\to \\mathbf{2.74}$.</li>
      <li><strong>(iii) $1.4550$:</strong> 3rd digit is $5$ (odd) $\\implies$ increment by $1$ $\\to \\mathbf{1.46}$.</li>
      <li><strong>(iv) $1.4450$:</strong> 3rd digit is $4$ (even) $\\implies$ keep unchanged $\\to \\mathbf{1.44}$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-8',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 8: Solid Angle Subtended by a Detector Aperture in 3D Space',
    sourceBadge: 'CBSE Case Study (2-Mark)',
    pyqTag: 'CBQ • Solid Angle (sr)',
    content: `
A small circular photodiode sensor of face area $dA = 2.0\\text{ cm}^2$ faces a point LED bulb directly along its normal at a radial distance of $r = 50\\text{ cm}$.
1. Calculate the **solid angle ($d\\Omega$)** subtended by the sensor at the LED in steradians.
2. What fraction of the LED's total spherical radiation ($4\\pi\\text{ sr}$) enters the detector?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Step 1:</strong> Convert to SI units ($dA = 2.0 \\times 10^{-4}\\text{ m}^2$, $r = 0.50\\text{ m} \\implies r^2 = 0.25\\text{ m}^2$):</p>
    $$d\\Omega = \\frac{dA}{r^2} = \\frac{2.0 \\times 10^{-4}}{0.25} = \\mathbf{8.0 \\times 10^{-4}\\text{ sr}}$$
    <p><strong>Step 2:</strong> Fraction captured $= \\dfrac{d\\Omega}{4\\pi} = \\dfrac{8.0 \\times 10^{-4}}{12.57} \\approx \\mathbf{6.4 \\times 10^{-5}}$ ($\\approx 0.0064\\%$).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-9',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 9: Constructing the Planck Length from Fundamental Constants (h, G, c)',
    sourceBadge: 'JEE Main 2022 / NCERT Exemplar',
    pyqTag: 'CBQ • Fundamental Constants',
    content: `
A unique combination of **Planck's constant ($h$)**, **Newton's gravitational constant ($G$)**, and the **speed of light ($c$)** produces a fundamental quantity having dimensions of **Length ($l_P$)** — known as the *Planck length*. Express $l_P$ in terms of $h, G,$ and $c$ using dimensional analysis.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Substitute $[h] = [M^1 L^2 T^{-1}]$, $[G] = [M^{-1} L^3 T^{-2}]$, and $[c] = [L^1 T^{-1}]$ into $l_P = h^x G^y c^z$:</p>
    $$[M^0 L^1 T^0] = [M^1 L^2 T^{-1}]^x [M^{-1} L^3 T^{-2}]^y [L^1 T^{-1}]^z = [M^{x-y} \\, L^{2x+3y+z} \\, T^{-x-2y-z}]$$
    <ul>
      <li>From $M$: $x - y = 0 \\implies y = x$.</li>
      <li>Add $L$ and $T$ exponents: $(2x + 3y + z) + (-x - 2y - z) = 1 + 0 \\implies x + y = 1$. Since $y=x$, $2x = 1 \\implies x = y = \\dfrac{1}{2}$.</li>
      <li>Now from $L$: $2(\\frac{1}{2}) + 3(\\frac{1}{2}) + z = 1 \\implies \\frac{5}{2} + z = 1 \\implies z = -\\dfrac{3}{2}$.</li>
    </ul>
    <p><strong>Answer:</strong> $\\mathbf{l_P \\propto \\sqrt{\\dfrac{hG}{c^3}}}$ (i.e., $h^{1/2} G^{1/2} c^{-3/2}$).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-1-cbq-10',
    classLevel: 'XI',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 10: CBSE Assertion–Reasoning on Dimensional Sufficiency & Identical Pairs',
    sourceBadge: 'CBSE Assertion–Reasoning',
    pyqTag: 'CBQ • Assertion–Reasoning',
    content: `
**Assertion (A):** Every dimensionally consistent equation is always physically correct.  
**Reason (R):** Two quantities such as **Work** and **Torque** have identical dimensional formulae $[M^1 L^2 T^{-2}]$ even though one is scalar and the other is a vector.

Choose the correct option and justify concisely:
* **(a)** Both A and R are true, and R explains A.
* **(b)** Both A and R are true, but R does not explain A.
* **(c)** A is true, R is false.
* **(d)** A is false, R is true.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Evaluate Assertion (A): FALSE.</strong> A dimensionally consistent equation like $K = 3mv^2$ or $s = ut + at^2$ can still be physically false because dimensions cannot determine pure dimensionless constants. (Only a physically correct equation is <em>necessarily</em> dimensionally consistent; the converse is false.)</li>
      <li><strong>Evaluate Reason (R): TRUE.</strong> Both Work ($W = F s$) and Torque ($\\tau = r F \\sin\\theta$) equal $[M^1 L^2 T^{-2}]$, proving that dimensions alone do not even uniquely identify the physical quantity or its vector/scalar nature.</li>
    </ul>
    <p><strong>Correct Option: (d) A is false, R is true.</strong></p>
  </div>
</details>
    `,
  },
];
