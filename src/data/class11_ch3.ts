import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH3_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch3-motion-in-a-plane';

export const CLASS11_CH3_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH3_VECTOR_LAWS: {
    caption:
      'Figure 3.1: Graphical vector addition and subtraction — Triangle Law (head-to-tail chaining) alongside Parallelogram Law (shared origin $O$ giving diagonal $\\vec{R} = \\vec{A} + \\vec{B}$ and cross-diagonal $\\vec{A} - \\vec{B}$).',
    svg: `
      <svg viewBox="0 0 680 285" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Triangle Law and Parallelogram Law of Vector Addition and Subtraction">
        <defs>
          <marker id="xi11-c3-vl-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#4f46e5" />
          </marker>
          <marker id="xi11-c3-vl-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#0891b2" />
          </marker>
          <marker id="xi11-c3-vl-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#059669" />
          </marker>
          <marker id="xi11-c3-vl-d" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="285" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

        <!-- LEFT PANEL: TRIANGLE LAW -->
        <rect x="14" y="14" width="316" height="257" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.4" />
        <rect x="28" y="26" width="176" height="24" rx="10" fill="#eef2ff" stroke="#818cf8" />
        <text x="116" y="42" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">1. TRIANGLE LAW</text>

        <!-- Origin O, A horizontal, B tilted, R diagonal -->
        <circle cx="54" cy="205" r="3.5" fill="#1e293b" />
        <text x="44" y="218" fill="#475569" font-size="11" font-weight="700">O</text>

        <line x1="54" y1="205" x2="210" y2="205" stroke="#4f46e5" stroke-width="3" marker-end="url(#xi11-c3-vl-a)" />
        <text x="132" y="224" text-anchor="middle" fill="#3730a3" font-size="13" font-weight="800" font-style="italic">A</text>

        <line x1="210" y1="205" x2="278" y2="95" stroke="#0891b2" stroke-width="3" marker-end="url(#xi11-c3-vl-b)" />
        <text x="258" y="156" fill="#0e7490" font-size="13" font-weight="800" font-style="italic">B</text>

        <line x1="54" y1="205" x2="275" y2="97" stroke="#059669" stroke-width="3.2" marker-end="url(#xi11-c3-vl-r)" />
        <text x="150" y="138" text-anchor="middle" fill="#065f46" font-size="13" font-weight="800">R = A + B</text>

        <!-- Exterior Angle theta -->
        <line x1="210" y1="205" x2="276" y2="205" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3" />
        <path d="M 240 205 A 30 30 0 0 0 227 179" fill="none" stroke="#d97706" stroke-width="1.8" />
        <text x="249" y="191" fill="#b45309" font-size="11" font-weight="700">θ</text>
        <text x="172" y="254" text-anchor="middle" fill="#475569" font-size="10.8" font-weight="600">Place tail of B at head of A</text>

        <!-- RIGHT PANEL: PARALLELOGRAM LAW & SUBTRACTION -->
        <rect x="348" y="14" width="318" height="257" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.4" />
        <rect x="362" y="26" width="236" height="24" rx="10" fill="#ecfeff" stroke="#22d3ee" />
        <text x="480" y="42" text-anchor="middle" fill="#155e75" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2. PARALLELOGRAM &amp; A − B</text>

        <!-- Shared origin P(392, 200), A(550, 200), B(458, 96), R(616, 96) -->
        <circle cx="392" cy="200" r="3.5" fill="#1e293b" />
        <text x="382" y="214" fill="#475569" font-size="11" font-weight="700">O</text>

        <!-- Dashed completion edges -->
        <line x1="550" y1="200" x2="616" y2="96" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4" />
        <line x1="458" y1="96" x2="616" y2="96" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4" />

        <!-- Vector A & B from origin -->
        <line x1="392" y1="200" x2="546" y2="200" stroke="#4f46e5" stroke-width="3" marker-end="url(#xi11-c3-vl-a)" />
        <text x="472" y="219" text-anchor="middle" fill="#3730a3" font-size="13" font-weight="800" font-style="italic">A</text>

        <line x1="392" y1="200" x2="456" y2="99" stroke="#0891b2" stroke-width="3" marker-end="url(#xi11-c3-vl-b)" />
        <text x="411" y="142" fill="#0e7490" font-size="13" font-weight="800" font-style="italic">B</text>

        <!-- Main Diagonal R = A + B -->
        <line x1="392" y1="200" x2="613" y2="98" stroke="#059669" stroke-width="3" marker-end="url(#xi11-c3-vl-r)" />
        <text x="536" y="114" fill="#065f46" font-size="12" font-weight="800">R = A + B</text>

        <!-- Cross Diagonal D = A - B (from tip of B to tip of A) -->
        <line x1="458" y1="96" x2="548" y2="197" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#xi11-c3-vl-d)" />
        <text x="514" y="170" fill="#be123c" font-size="11.5" font-weight="800">A − B</text>

        <!-- Angle alpha & theta -->
        <path d="M 426 200 A 34 34 0 0 0 411 171" fill="none" stroke="#d97706" stroke-width="1.7" />
        <text x="430" y="182" fill="#b45309" font-size="10.5" font-weight="700">θ</text>
        <path d="M 442 200 A 50 50 0 0 0 437 180" fill="none" stroke="#059669" stroke-width="1.6" />
        <text x="451" y="193" fill="#065f46" font-size="10.5" font-weight="700">α</text>

        <text x="507" y="254" text-anchor="middle" fill="#475569" font-size="10.8" font-weight="600">Same origin O: main &amp; cross diagonals</text>
      </svg>
    `,
  },

  XI11_CH3_UCM_TRIANGLE: {
    caption:
      'Figure 3.2: Similar-triangle proof of centripetal acceleration — geometric triangle $\\triangle CPP\'$ is similar to the velocity vector triangle ($\\vec{v}, \\vec{v}\', \\Delta\\vec{v}$), proving $a_c = v^2/R$ directed strictly toward centre $C$.',
    svg: `
      <svg viewBox="0 0 680 285" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Uniform Circular Motion orbit and similar velocity vector triangle">
        <defs>
          <marker id="xi11-c3-ucm-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#0891b2" />
          </marker>
          <marker id="xi11-c3-ucm-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
          <marker id="xi11-c3-ucm-dv" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="285" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

        <!-- LEFT: CIRCULAR PATH -->
        <rect x="14" y="14" width="328" height="257" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.4" />
        <rect x="28" y="24" width="188" height="22" rx="9" fill="#eef2ff" stroke="#818cf8" />
        <text x="122" y="39" text-anchor="middle" fill="#312e81" font-size="10.8" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">1. POSITION &amp; TANGENT v</text>

        <!-- Circle centred at C(168, 165), R = 82 -->
        <circle cx="168" cy="165" r="82" fill="none" stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="5 4" />
        <!-- Active arc PP' -->
        <path d="M 226 107 A 82 82 0 0 0 132 91" fill="none" stroke="#4f46e5" stroke-width="2.6" />

        <!-- Radius vectors r (to P at 45 deg top right) and r' (to P' at 116 deg top left) -->
        <line x1="168" y1="165" x2="225" y2="108" stroke="#4f46e5" stroke-width="2" marker-end="url(#xi11-c3-ucm-r)" />
        <line x1="168" y1="165" x2="133" y2="92" stroke="#4f46e5" stroke-width="2" marker-end="url(#xi11-c3-ucm-r)" />
        <!-- Cord Δr -->
        <line x1="226" y1="107" x2="132" y2="91" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3" />

        <!-- Tangent Velocity v at P and v' at P' -->
        <line x1="226" y1="107" x2="180" y2="61" stroke="#0891b2" stroke-width="2.8" marker-end="url(#xi11-c3-ucm-v)" />
        <line x1="132" y1="91" x2="72" y2="119" stroke="#0891b2" stroke-width="2.8" marker-end="url(#xi11-c3-ucm-v)" />

        <!-- Inward a_c arrow at P -->
        <line x1="226" y1="107" x2="195" y2="138" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c3-ucm-dv)" />

        <circle cx="168" cy="165" r="4" fill="#1e293b" />
        <text x="168" y="182" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">C (Centre)</text>
        <text x="208" y="149" fill="#be123c" font-size="11" font-weight="800" font-style="italic">a_c</text>
        <text x="235" y="109" fill="#312e81" font-size="11.5" font-weight="700">P</text>
        <text x="132" y="81" text-anchor="middle" fill="#312e81" font-size="11.5" font-weight="700">P'</text>
        <text x="210" y="75" fill="#0e7490" font-size="12" font-weight="800" font-style="italic">v</text>
        <text x="90" y="101" fill="#0e7490" font-size="12" font-weight="800" font-style="italic">v'</text>
        <path d="M 188 145 A 28 28 0 0 0 156 139" fill="none" stroke="#d97706" stroke-width="1.8" />
        <text x="171" y="128" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">Δθ</text>
        <text x="178" y="256" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">|r| = |r'| = R (v ⊥ r everywhere)</text>

        <!-- RIGHT: SIMILAR VELOCITY TRIANGLE -->
        <rect x="358" y="14" width="308" height="257" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.4" />
        <rect x="372" y="24" width="218" height="22" rx="9" fill="#ffe4e6" stroke="#fb7185" />
        <text x="481" y="39" text-anchor="middle" fill="#9f1239" font-size="10.8" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2. VELOCITY TRIANGLE (v' − v)</text>

        <!-- Apex O_v at (542, 95): v arrow top-leftish, v' arrow lower-leftish, Δv downward inward! -->
        <circle cx="542" cy="95" r="3.5" fill="#1e293b" />
        <line x1="542" y1="95" x2="430" y2="112" stroke="#0891b2" stroke-width="2.8" marker-end="url(#xi11-c3-ucm-v)" />
        <line x1="542" y1="95" x2="462" y2="190" stroke="#0891b2" stroke-width="2.8" marker-end="url(#xi11-c3-ucm-v)" />
        <line x1="430" y1="112" x2="460" y2="187" stroke="#e11d48" stroke-width="3" marker-end="url(#xi11-c3-ucm-dv)" />

        <path d="M 505 101 A 37 37 0 0 0 515 121" fill="none" stroke="#d97706" stroke-width="1.8" />
        <text x="494" y="122" text-anchor="end" fill="#b45309" font-size="11" font-weight="700">Δθ</text>
        <text x="485" y="96" fill="#0e7490" font-size="12.5" font-weight="800" font-style="italic">v</text>
        <text x="515" y="156" fill="#0e7490" font-size="12.5" font-weight="800" font-style="italic">v'</text>
        <text x="412" y="160" text-anchor="middle" fill="#be123c" font-size="12" font-weight="800">Δv</text>

        <rect x="376" y="208" width="272" height="50" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="512" y="227" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">|Δv| / v ≈ |Δr| / R ⇒ a_c = v²/R</text>
        <text x="512" y="246" text-anchor="middle" fill="#be123c" font-size="10.2" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Δv ⊥ chord ⇒ points strictly toward Centre C!</text>
      </svg>
    `,
  },
};

export const CLASS11_CH3_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-3-not-1',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'derivations',
    title: '3.1 Scalars, Vectors & Graphical Vector Operations',
    sourceBadge: 'NCERT Ch 3 §3.1–3.4',
    pyqTag: 'NCERT Ch 3 • Scalars & Vectors',
    content: `
[STATEMENT]
To describe motion in two or three dimensions, physical quantities split into two fundamental classes:
* **Scalars:** Quantities specified completely by a single numerical magnitude and unit (e.g., distance, mass, temperature, work, energy). Scalars obey **ordinary algebra**.
* **Vectors:** Quantities having **both magnitude and direction**, AND critically obeying the **Triangle / Parallelogram Law of Vector Addition** (e.g., displacement $\\vec{r}$, velocity $\\vec{v}$, acceleration $\\vec{a}$, force $\\vec{F}$, momentum $\\vec{p}$).
[\/STATEMENT]

[DERIVATION]
### 1. Why Direction Alone Doesn't Make a Quantity a Vector
Electric current in a wire flows in a definite direction (arrow along circuit loops), yet it is a **scalar**! Why? Because two branch currents $3\\text{ A}$ and $4\\text{ A}$ entering a junction always yield $3 + 4 = 7\\text{ A}$ regardless of the angle between the wires — they obey scalar arithmetic rather than vector addition $\\sqrt{3^2 + 4^2 + 2(3)(4)\\cos\\theta}$.

### 2. Fundamental Vector Types & Scalar Multiplication
| Vector Concept | Mathematical Definition & Physical Property |
| :--- | :--- |
| **Position Vector ($\\vec{r}$)** | Arrow drawn from reference origin $O$ to particle's instantaneous location $P(x, y)$. |
| **Displacement Vector ($\\Delta\\vec{r}$)** | Straight arrow from initial point $P$ to final point $P'$: $\\Delta\\vec{r} = \\vec{r}' - \\vec{r}$ (depends only on endpoints, NOT path!). |
| **Equal Vectors** | Two vectors $\\vec{A} = \\vec{B}$ iff they share identical magnitude AND identical direction (parallel shift keeps a free vector unchanged). |
| **Negative Vector ($-\\vec{A}$)** | Same magnitude as $\\vec{A}$, pointing in exact opposite direction ($180^\\circ$ reversal). |
| **Null / Zero Vector ($\\vec{0}$)** | Vector of zero magnitude and arbitrary direction (e.g., displacement over a closed loop, or $\\vec{A} + (-\\vec{A}) = \\vec{0}$). |
| **Scaling ($\\lambda\\vec{A}$)** | Multiplying $\\vec{A}$ by real scalar $\\lambda$ scales length by $|\\lambda|$; reverses direction if $\\lambda < 0$. |

### 3. Graphical Laws of Addition & Subtraction
[DIAGRAM:XI11_CH3_VECTOR_LAWS]
* **Triangle Law (Head-to-Tail Method):** Place the tail of $\\vec{B}$ at the head of $\\vec{A}$; the closing arrow from the tail of $\\vec{A}$ to the head of $\\vec{B}$ gives $\\vec{R} = \\vec{A} + \\vec{B}$.
* **Parallelogram Law:** Draw $\\vec{A}$ and $\\vec{B}$ from a common origin $O$ as adjacent sides of a parallelogram; the **main diagonal through $O$** equals $\\vec{R} = \\vec{A} + \\vec{B}$.
* **Vector Subtraction:** Defined cleanly as addition with the reversed vector:
  $$\\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})$$
  On the parallelogram diagram, the **cross-diagonal drawn from the head of $\\vec{B}$ to the head of $\\vec{A}$** directly represents $\\vec{A} - \\vec{B}$.
[\/DERIVATION]

[RESULT]
$$\\vec{A} + \\vec{B} = \\vec{B} + \\vec{A} \\; (\\text{Commutative}) \\qquad \\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})$$

**Key Takeaway:** Always identify a vector by **two tests**: (1) magnitude + direction AND (2) vector-law combination ($\\vec{A} + \\vec{B}$). Vector addition is both commutative and associative, whereas subtraction is anti-commutative ($\\vec{B} - \\vec{A} = -(\\vec{A} - \\vec{B})$).
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-not-2',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'derivations',
    title: '3.2 Resolution of Vectors & Analytical Method of Addition',
    sourceBadge: 'NCERT Ch 3 §3.5–3.6',
    pyqTag: 'NCERT Ch 3 • Analytical Addition & Unit Vectors',
    content: `
[STATEMENT]
Graphical triangle drawing suffers from protractor errors. Instead, we resolve every 2D vector cleanly along perpendicular **Cartesian unit vectors** $\\hat{i}$ (along $+x$) and $\\hat{j}$ (along $+y$), where $|\\hat{i}| = |\\hat{j}| = |\\hat{k}| = 1$.

Any vector $\\vec{A}$ in the $x\\text{–}y$ plane making angle $\\theta$ with the $+x$ axis decomposes uniquely as:
$$\\vec{A} = A_x\\hat{i} + A_y\\hat{j}, \\qquad A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta$$
$$|\\vec{A}| = A = \\sqrt{A_x^2 + A_y^2}, \\qquad \\tan\\theta = \\frac{A_y}{A_x}$$
[\/STATEMENT]

[DERIVATION]
### Analytical Derivation: Resultant of Two Vectors at Angle $\\theta$
Consider two vectors $\\vec{A}$ and $\\vec{B}$ drawn from origin $O$ with angle $\\theta$ between them. Drop a perpendicular $SN$ from tip $S$ of the parallelogram onto extended line $OP$ (let length $OP = A$ and side $PS = B$ at exterior angle $\\theta$):
1. Horizontal leg: $PN = B\\cos\\theta \\implies ON = OP + PN = A + B\\cos\\theta$.
2. Vertical leg: $SN = B\\sin\\theta$.
3. Apply Pythagoras theorem in right triangle $\\triangle ONS$ for resultant diagonal $OS = R$:
   $$R^2 = ON^2 + SN^2 = (A + B\\cos\\theta)^2 + (B\\sin\\theta)^2$$
   $$R^2 = A^2 + 2AB\\cos\\theta + B^2(\\cos^2\\theta + \\sin^2\\theta) = A^2 + B^2 + 2AB\\cos\\theta$$
   $$\\implies \\mathbf{R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}}$$
4. Direction angle $\\alpha$ made by resultant $\\vec{R}$ with vector $\\vec{A}$:
   $$\\tan\\alpha = \\frac{SN}{ON} = \\mathbf{\\frac{B\\sin\\theta}{A + B\\cos\\theta}}$$

<details class="flux-derivation-box" id="deriv-ch3-parallelogram-law">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Parallelogram Law: R &amp; tan α)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 500 265" class="flux-deriv-svg" role="img" aria-label="Parallelogram OACB showing vectors A and B at angle theta, resultant R along diagonal OC at angle alpha, and perpendicular CN dropped onto extended OA">
<defs>
<marker id="deriv-ch3-para-arrow-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch3-para-arrow-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-indigo-f" /></marker>
<marker id="deriv-ch3-para-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
</defs>
<rect x="6" y="6" width="488" height="253" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="250" y="27" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Parallelogram Law of Vector Addition (OACB)</text>
<line x1="265" y1="205" x2="335" y2="205" class="ds-grid" stroke-width="1.8" stroke-dasharray="5 4" />
<line x1="335" y1="85" x2="335" y2="205" class="ds-emerald-s" stroke-width="1.8" stroke-dasharray="5 4" />
<polyline points="323,205 323,193 335,193" fill="none" class="ds-axis" stroke-width="1.5" />
<line x1="135" y1="85" x2="335" y2="85" class="ds-axis" stroke-width="1.6" stroke-dasharray="5 4" />
<line x1="265" y1="205" x2="332" y2="90" class="ds-indigo-s" stroke-width="2" marker-end="url(#deriv-ch3-para-arrow-b)" />
<path d="M 103 205 A 38 38 0 0 0 84.1 172.2" fill="none" class="ds-indigo-s" stroke-width="1.7" />
<text x="103" y="182" font-size="11.5" font-weight="700" font-style="italic" class="ds-indigo-f ds-label">θ</text>
<path d="M 127 205 A 62 62 0 0 0 121.7 179.8" fill="none" class="ds-rose-s" stroke-width="1.7" />
<text x="134" y="196" font-size="11.5" font-weight="700" font-style="italic" class="ds-rose-f ds-label">α</text>
<path d="M 297 205 A 32 32 0 0 0 281.1 177.4" fill="none" class="ds-indigo-s" stroke-width="1.7" />
<text x="295" y="193" font-size="11.5" font-weight="700" font-style="italic" class="ds-indigo-f ds-label">θ</text>
<line x1="65" y1="205" x2="260" y2="205" class="ds-sky-s" stroke-width="2.8" marker-end="url(#deriv-ch3-para-arrow-a)" />
<line x1="65" y1="205" x2="132" y2="90" class="ds-indigo-s" stroke-width="2.8" marker-end="url(#deriv-ch3-para-arrow-b)" />
<line x1="65" y1="205" x2="330" y2="87" class="ds-rose-s" stroke-width="3" marker-end="url(#deriv-ch3-para-arrow-r)" />
<circle cx="65" cy="205" r="3.6" class="ds-ink" />
<circle cx="265" cy="205" r="3.6" class="ds-ink" />
<circle cx="135" cy="85" r="3.6" class="ds-ink" />
<circle cx="335" cy="85" r="3.6" class="ds-ink" />
<circle cx="335" cy="205" r="3.2" class="ds-axis-f" />
<text x="52" y="216" text-anchor="end" font-size="12" font-weight="800" class="ds-ink">O</text>
<text x="265" y="224" text-anchor="middle" font-size="12" font-weight="800" class="ds-ink">A</text>
<text x="126" y="79" text-anchor="end" font-size="12" font-weight="800" class="ds-ink">B</text>
<text x="344" y="79" text-anchor="start" font-size="12" font-weight="800" class="ds-ink">C</text>
<text x="338" y="224" text-anchor="start" font-size="12" font-weight="800" class="ds-ink">N</text>
<g class="ds-sky-f"><text x="165" y="226" text-anchor="middle" font-size="13" font-weight="800">A</text><path d="M160 212 h9 m-2.5 -2 l2.5 2 l-2.5 2" fill="none" class="ds-sky-s" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></g>
<g class="ds-indigo-f"><text x="84" y="144" text-anchor="end" font-size="13" font-weight="800">B</text><path d="M74 130 h9 m-2.5 -2 l2.5 2 l-2.5 2" fill="none" class="ds-indigo-s" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></g>
<g class="ds-rose-f"><text x="184" y="121" text-anchor="middle" font-size="13" font-weight="800" class="ds-rose-f ds-label">R = A + B</text></g>
<text x="313" y="146" text-anchor="end" font-size="11.5" font-weight="700" class="ds-indigo-f ds-label">B</text>
<text x="300" y="242" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-muted">AN = B cos θ</text>
<text x="346" y="148" text-anchor="start" font-size="11.5" font-weight="700" class="ds-emerald-f">CN = B sin θ</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Geometry setup:</strong> Draw parallelogram $OACB$ with $OA = A$, $OB = AC = B$, $\\angle AOB = \\theta$, and diagonal $OC = R$ at angle $\\alpha$ with $OA$. Extend $OA$ to $N$ and drop perpendicular $CN \\perp ON$. Since $AC \\parallel OB$, corresponding angle $\\angle CAN = \\theta$.</li>
<li><strong>Resolve diagonal side $AC = B$ inside right $\\triangle ANC$ ($\\angle N = 90^\\circ$):</strong>
$$\\cos\\theta = \\frac{AN}{AC} \\implies AN = B\\cos\\theta, \\qquad \\sin\\theta = \\frac{CN}{AC} \\implies CN = B\\sin\\theta$$</li>
<li><strong>Compute full horizontal base $ON$ of right $\\triangle ONC$:</strong>
$$ON = OA + AN = A + B\\cos\\theta$$</li>
<li><strong>Apply Pythagoras theorem in right $\\triangle ONC$:</strong>
$$OC^2 = ON^2 + CN^2 \\implies R^2 = (A + B\\cos\\theta)^2 + (B\\sin\\theta)^2$$</li>
<li><strong>Expand the binomial square $(A + B\\cos\\theta)^2$:</strong>
$$R^2 = A^2 + 2AB\\cos\\theta + B^2\\cos^2\\theta + B^2\\sin^2\\theta$$</li>
<li><strong>Factor $B^2$ and apply the Pythagorean identity $\\sin^2\\theta + \\cos^2\\theta = 1$:</strong>
$$R^2 = A^2 + 2AB\\cos\\theta + B^2(\\cos^2\\theta + \\sin^2\\theta) = A^2 + B^2 + 2AB\\cos\\theta$$</li>
<li><strong>Take the positive square root to obtain resultant magnitude $R$:</strong>
$$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$$</li>
<li><strong>Find direction angle $\\alpha$ of $\\vec{R}$ relative to $\\vec{A}$ inside right $\\triangle ONC$:</strong>
$$\\tan\\alpha = \\frac{CN}{ON} = \\frac{B\\sin\\theta}{A + B\\cos\\theta} \\implies \\alpha = \\tan^{-1}\\!\\left(\\frac{B\\sin\\theta}{A + B\\cos\\theta}\\right)$$</li>
</ol>
</div>
</details>

### High-Yield Special Cases of Resultant Magnitude $R$
| Angle $\\theta$ | $\\cos\\theta$ | Exact Formula $R = |\\vec{A} + \\vec{B}|$ | Key Exam Application |
| :---: | :---: | :---: | :--- |
| **$0^\\circ$ (Parallel)** | $+1$ | $R_{\\max} = A + B$ | Maximum possible resultant along same direction |
| **$90^\\circ$ (Orthogonal)** | $0$ | $R = \\sqrt{A^2 + B^2}$, $\\;\\tan\\alpha = B/A$ | Independent perpendicular $x, y$ components |
| **$120^\\circ$ with $A = B$** | $-1/2$ | $R = \\sqrt{A^2 + A^2 - A^2} = \\mathbf{A}$ | Equal vectors whose sum equals either magnitude! |
| **$180^\\circ$ (Anti-parallel)** | $-1$ | $R_{\\min} = |A - B|$ | Minimum resultant along larger vector's direction |
[\/DERIVATION]

[RESULT]
$$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta} \\qquad \\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta} \\qquad |\\vec{A} - \\vec{B}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}$$

**Common Mistake:** Using $\\alpha = \\tan^{-1}\\left(\\dfrac{B\\sin\\theta}{A + B\\cos\\theta}\\right)$ blindly when subtracting ($\\vec{A} - \\vec{B}$), or plugging $\\theta$ between tails *with* head-to-tail interior angle ($180^\\circ - \\theta$)! Remember $\\theta$ is ALWAYS the angle between $\\vec{A}$ and $\\vec{B}$ when placed **tail-to-tail**.
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-not-3',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'derivations',
    title: '3.3 Motion in a Plane with Constant Acceleration',
    sourceBadge: 'NCERT Ch 3 §3.7–3.8',
    pyqTag: 'NCERT Ch 3 • 2D Constant Acceleration',
    content: `
[STATEMENT]
For a particle moving in the $x\\text{–}y$ plane, its position, instantaneous velocity, and instantaneous acceleration are 2D vectors resolved cleanly along $\\hat{i}$ and $\\hat{j}$:
$$\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}$$
$$\\vec{v}(t) = \\frac{d\\vec{r}}{dt} = v_x\\hat{i} + v_y\\hat{j}, \\qquad \\vec{a}(t) = \\frac{d\\vec{v}}{dt} = a_x\\hat{i} + a_y\\hat{j}$$
Crucially, as $\\Delta t \\to 0$, the instantaneous velocity vector $\\vec{v}$ points strictly **tangent to the curved trajectory** at every point.
[\/STATEMENT]

[DERIVATION]
### Principle of Independence of Perpendicular Motions
Suppose acceleration $\\vec{a} = a_x\\hat{i} + a_y\\hat{j}$ is **strictly constant** in both magnitude and direction. Integrating $\\dfrac{d\\vec{v}}{dt} = \\vec{a}$ and $\\dfrac{d\\vec{r}}{dt} = \\vec{v}$ yields the vector kinematic laws:
$$\\vec{v} = \\vec{v}_0 + \\vec{a}t \\qquad \\text{and} \\qquad \\vec{r} = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2}\\vec{a}t^2$$

Comparing $\\hat{i}$ and $\\hat{j}$ coefficients splits every 2D problem into **two completely independent 1D rectilinear motions** linked ONLY by a common time parameter $t$:

| Horizontal Motion ($x$-Axis Component) | Vertical Motion ($y$-Axis Component) |
| :--- | :--- |
| $v_x = v_{0x} + a_x t$ | $v_y = v_{0y} + a_y t$ |
| $x - x_0 = v_{0x} t + \\frac{1}{2}a_x t^2$ | $y - y_0 = v_{0y} t + \\frac{1}{2}a_y t^2$ |
| $v_x^2 = v_{0x}^2 + 2a_x(x - x_0)$ | $v_y^2 = v_{0y}^2 + 2a_y(y - y_0)$ |

Any change in $a_y$ (vertical pull) has **zero effect** on horizontal velocity $v_x$ or horizontal displacement $x$ whenever $a_x = 0$.
[\/DERIVATION]

[RESULT]
$$\\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2}\\vec{a}t^2 \\iff \\begin{cases} x(t) = x_0 + v_{0x}t + \\frac{1}{2}a_x t^2 \\\\ y(t) = y_0 + v_{0y}t + \\frac{1}{2}a_y t^2 \\end{cases}$$

**Board Tip:** In 1D straight-line motion, velocity and acceleration can only align at $0^\\circ$ or $180^\\circ$. In **2D or 3D curved motion**, $\\vec{v}$ and $\\vec{a}$ can make **any angle from $0^\\circ$ to $180^\\circ$** — e.g., obtuse on upward projectile ascent, $90^\\circ$ at the peak, and acute during downward descent!
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-not-4',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'derivations',
    title: '3.4 Projectile Motion — Equation of Path, Flight Time, Max Height & Range',
    sourceBadge: 'NCERT Ch 3 §3.9',
    pyqTag: 'NCERT Ch 3 §3.9 • Flagship Projectile Lab',
    content: `
[STATEMENT]
An object launched into air under constant downward gravity $\\vec{g} = -g\\hat{j}$ (neglecting air drag) is a **projectile**. Launching from origin $(0, 0)$ at speed $v_0$ and elevation angle $\\theta_0$ gives independent components:
$$v_{0x} = v_0\\cos\\theta_0, \\quad a_x = 0 \\qquad \\text{and} \\qquad v_{0y} = v_0\\sin\\theta_0, \\quad a_y = -g$$
Therefore, horizontal velocity **$v_x = v_0\\cos\\theta_0$ stays strictly constant**, while vertical velocity varies linearly as $v_y = v_0\\sin\\theta_0 - gt$.
[\/STATEMENT]

[DERIVATION]
### Step-by-Step Board Derivations of Core Projectile Equations

1. **Equation of Path (Proving Trajectory is a Parabola):**
   From 1D components at time $t$:
   $$x = (v_0\\cos\\theta_0)t \\implies t = \\frac{x}{v_0\\cos\\theta_0}$$
   Substitute $t$ into $y = (v_0\\sin\\theta_0)t - \\frac{1}{2}gt^2$:
   $$y = (v_0\\sin\\theta_0)\\left(\\frac{x}{v_0\\cos\\theta_0}\\right) - \\frac{1}{2}g\\left(\\frac{x}{v_0\\cos\\theta_0}\\right)^2$$
   $$\\implies \\mathbf{y = (\\tan\\theta_0)x - \\left(\\frac{g}{2v_0^2\\cos^2\\theta_0}\\right)x^2}$$
   Since this matches $y = bx - cx^2$ ($b, c$ constants), the path of a projectile is strictly a **parabola**.

2. **Time of Flight ($T_f$):**
   Vertical velocity vanishes at peak ($v_y = 0 \\implies t_{\\text{ascent}} = \\frac{v_0\\sin\\theta_0}{g}$). By symmetry returning to $y = 0$:
   $$\\mathbf{T_f = 2\\,t_{\\text{ascent}} = \\frac{2v_0\\sin\\theta_0}{g}}$$

3. **Maximum Height ($H_m$):**
   Plug $t_m = \\frac{v_0\\sin\\theta_0}{g}$ (or $v_y = 0$ into $v_y^2 = v_{0y}^2 - 2gH_m$):
   $$\\mathbf{H_m = \\frac{v_0^2\\sin^2\\theta_0}{2g}}$$

4. **Horizontal Range ($R$) & Complementary Launch Symmetry:**
   Total horizontal distance covered in flight time $T_f$:
   $$R = (v_0\\cos\\theta_0)T_f = \\frac{v_0^2(2\\sin\\theta_0\\cos\\theta_0)}{g} = \\mathbf{\\frac{v_0^2\\sin 2\\theta_0}{g}}$$
   * **Maximum Range ($R_{\\max}$):** Occurs when $\\sin 2\\theta_0 = 1 \\implies 2\\theta_0 = 90^\\circ \\implies \\mathbf{\\theta_0 = 45^\\circ}$, giving **$R_{\\max} = \\dfrac{v_0^2}{g}$**.
   * **Complementary Angles Law:** Since $\\sin[2(90^\\circ - \\theta_0)] = \\sin(180^\\circ - 2\\theta_0) = \\sin 2\\theta_0$, launching at **$\\theta_0$** and **$90^\\circ - \\theta_0$** at equal speeds yields **identical horizontal range $R$**! (Verify live above using **Compare $90^\\circ - \\theta$**.)

<details class="flux-derivation-box" id="deriv-ch3-oblique-projectile">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Oblique Projectile: Path, T, H &amp; R)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 520 276" class="flux-deriv-svg" role="img" aria-label="Parabolic trajectory of oblique projectile from O at speed u and angle theta showing components ux uy, point P(x,y), apex velocity vx with vy=0, height H, and horizontal range R">
<defs>
<marker id="deriv-ch3-proj-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch3-proj-arrow-u" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch3-proj-arrow-vx" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch3-proj-arrow-vy" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-indigo-f" /></marker>
</defs>
<rect x="6" y="6" width="508" height="264" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="268" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Oblique Projectile Trajectory &amp; Vector Decomposition</text>
<line x1="80" y1="220" x2="494" y2="220" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch3-proj-arrow-axis)" />
<line x1="80" y1="220" x2="80" y2="34" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch3-proj-arrow-axis)" />
<line x1="206" y1="85.3" x2="206" y2="220" class="ds-grid" stroke-width="1.4" stroke-dasharray="4 4" />
<line x1="80" y1="85.3" x2="206" y2="85.3" class="ds-grid" stroke-width="1.4" stroke-dasharray="4 4" />
<line x1="260" y1="72" x2="260" y2="220" class="ds-amber-s" stroke-width="1.6" stroke-dasharray="5 4" />
<line x1="256" y1="72" x2="264" y2="72" class="ds-amber-s" stroke-width="1.5" />
<line x1="256" y1="220" x2="264" y2="220" class="ds-amber-s" stroke-width="1.5" />
<path d="M80 220 L89 205.6 L98 191.9 L107 178.9 L116 166.7 L125 155.3 L134 144.5 L143 134.5 L152 125.3 L161 116.8 L170 109 L179 102 L188 95.7 L197 90.1 L206 85.3 L215 81.3 L224 77.9 L233 75.3 L242 73.5 L251 72.4 L260 72 L269 72.4 L278 73.5 L287 75.3 L296 77.9 L305 81.3 L314 85.3 L323 90.1 L332 95.7 L341 102 L350 109 L359 116.8 L368 125.3 L377 134.5 L386 144.5 L395 155.3 L404 166.7 L413 178.9 L422 191.9 L431 205.6 L440 220" fill="none" class="ds-sky-s" stroke-width="2.6" stroke-linecap="round" />
<line x1="80" y1="220" x2="134" y2="220" class="ds-emerald-s" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#deriv-ch3-proj-arrow-vx)" />
<line x1="80" y1="220" x2="80" y2="128" class="ds-indigo-s" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#deriv-ch3-proj-arrow-vy)" />
<line x1="80" y1="220" x2="135" y2="128.5" class="ds-rose-s" stroke-width="2.8" marker-end="url(#deriv-ch3-proj-arrow-u)" />
<path d="M 112 220 A 32 32 0 0 0 96.6 192.7" fill="none" class="ds-rose-s" stroke-width="1.6" />
<text x="114" y="207" font-size="11.5" font-weight="700" font-style="italic" class="ds-rose-f ds-label">θ</text>
<line x1="260" y1="72" x2="322" y2="72" class="ds-emerald-s" stroke-width="2.4" marker-end="url(#deriv-ch3-proj-arrow-vx)" />
<circle cx="80" cy="220" r="3.6" class="ds-ink" />
<circle cx="206" cy="85.3" r="4" class="ds-sky-f" />
<circle cx="260" cy="72" r="4" class="ds-amber-f" />
<circle cx="440" cy="220" r="3.8" class="ds-sky-f" />
<path d="M 80 241 L 80 249 L 440 249 L 440 241" fill="none" class="ds-sky-s" stroke-width="1.6" />
<text x="260" y="264" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-sky-f">Range R = (u² sin 2θ) / g</text>
<text x="72" y="234" text-anchor="end" font-size="10.5" font-weight="700" class="ds-muted">O (0,0)</text>
<text x="502" y="224" font-size="11" font-weight="700" class="ds-muted">x</text>
<text x="75" y="30" text-anchor="end" font-size="11" font-weight="700" class="ds-muted">y</text>
<text x="206" y="234" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-muted">x</text>
<text x="73" y="89" text-anchor="end" font-size="10.5" font-weight="700" class="ds-muted">y</text>
<text x="200" y="75" text-anchor="end" font-size="11" font-weight="800" class="ds-sky-f ds-label">P(x, y)</text>
<text x="140" y="121" font-size="12" font-weight="800" class="ds-rose-f ds-label">u</text>
<text x="73" y="156" text-anchor="end" font-size="10.5" font-weight="700" class="ds-indigo-f">u<tspan dy="2.5" font-size="8">y</tspan><tspan dy="-2.5"> = u sin θ</tspan></text>
<text x="118" y="235" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-emerald-f ds-label">u<tspan dy="2.5" font-size="8">x</tspan><tspan dy="-2.5"> = u cos θ</tspan></text>
<text x="315" y="57" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-emerald-f ds-label">Apex: v<tspan dy="2.5" font-size="8">x</tspan><tspan dy="-2.5"> = u cos θ, v</tspan><tspan dy="2.5" font-size="8">y</tspan><tspan dy="-2.5"> = 0</tspan></text>
<text x="268" y="156" font-size="12" font-weight="800" class="ds-amber-f ds-label">H</text>
</svg>
</div>
<p>Resolve initial launch velocity $u$ at angle $\\theta$ along perpendicular axes: $u_x = u\\cos\\theta$ ($a_x = 0$) and $u_y = u\\sin\\theta$ ($a_y = -g$).</p>
<ol class="flux-deriv-steps">
<li><strong>Write parametric $x(t)$ and $y(t)$ equations:</strong>
$$x(t) = u_x\\,t = (u\\cos\\theta)\\,t, \\qquad y(t) = u_y\\,t + \\frac{1}{2}a_y t^2 = (u\\sin\\theta)\\,t - \\frac{1}{2}g\\,t^2$$</li>
<li><strong>Isolate time $t$ from horizontal motion:</strong>
$$t = \\frac{x}{u\\cos\\theta}$$</li>
<li><strong>Equation of Trajectory — substitute $t = \\dfrac{x}{u\\cos\\theta}$ into $y(t)$:</strong>
$$y = (u\\sin\\theta)\\left(\\frac{x}{u\\cos\\theta}\\right) - \\frac{1}{2}g\\left(\\frac{x}{u\\cos\\theta}\\right)^2$$</li>
<li><strong>Simplify trigonometric ratio $\\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$ and square the second term:</strong>
$$y = x\\tan\\theta - \\frac{g\\,x^2}{2u^2\\cos^2\\theta} \\qquad \\text{(equation of a parabola } y = bx - cx^2\\text{)}$$</li>
<li><strong>Time of Flight ($T$):</strong> At landing back on the horizontal ground plane, $y = 0$ at $t = T$:
$$0 = (u\\sin\\theta)T - \\frac{1}{2}gT^2 \\implies T\\left(u\\sin\\theta - \\frac{1}{2}gT\\right) = 0$$
<span class="flux-deriv-note">(factoring $T$; $T = 0$ marks launch, so landing requires $u\\sin\\theta - \\tfrac{1}{2}gT = 0$):</span>
$$\\frac{1}{2}gT = u\\sin\\theta \\implies T = \\frac{2u\\sin\\theta}{g}$$</li>
<li><strong>Maximum Height ($H$):</strong> At the highest point, vertical velocity vanishes ($v_y = 0$) at $y = H$. Apply $v_y^2 - u_y^2 = 2a_y y$:
$$0^2 - (u\\sin\\theta)^2 = 2(-g)H \\implies -u^2\\sin^2\\theta = -2gH \\implies H = \\frac{u^2\\sin^2\\theta}{2g}$$</li>
<li><strong>Horizontal Range ($R$):</strong> Since $a_x = 0$, horizontal speed stays $u\\cos\\theta$ throughout flight time $T$:
$$R = u_x\\,T = (u\\cos\\theta)\\left(\\frac{2u\\sin\\theta}{g}\\right) = \\frac{u^2(2\\sin\\theta\\cos\\theta)}{g} = \\frac{u^2\\sin 2\\theta}{g}$$
<span class="flux-deriv-note">(using double-angle identity $2\\sin\\theta\\cos\\theta = \\sin 2\\theta$).</span></li>
<li><strong>Maximum Range &amp; Complementary Angles:</strong> Maximum range occurs when $\\sin 2\\theta = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$, giving $R_{\\max} = \\dfrac{u^2}{g}$. Replacing $\\theta$ with $(90^\\circ - \\theta)$ yields:
$$R' = \\frac{u^2\\sin[2(90^\\circ - \\theta)]}{g} = \\frac{u^2\\sin(180^\\circ - 2\\theta)}{g} = \\frac{u^2\\sin 2\\theta}{g} = R$$
<span class="flux-deriv-note">(using $\\sin(180^\\circ - 2\\theta) = \\sin 2\\theta$, proving identical ranges for $\\theta$ and $90^\\circ - \\theta$).</span></li>
</ol>
</div>
</details>
[\/DERIVATION]

[RESULT]
$$y = x\\tan\\theta_0 - \\frac{gx^2}{2v_0^2\\cos^2\\theta_0} \\qquad T_f = \\frac{2v_0\\sin\\theta_0}{g} \\qquad H_m = \\frac{v_0^2\\sin^2\\theta_0}{2g} \\qquad R = \\frac{v_0^2\\sin 2\\theta_0}{g}$$

**Common Mistake:** Stating *"At the highest point of a projectile, velocity is zero."* False! Only the **vertical component $v_y = 0$** vanishes at the apex; horizontal velocity **$v_x = v_0\\cos\\theta_0$ persists uninterrupted**! Therefore, speed at peak is $v_0\\cos\\theta_0$, kinetic energy is $K_0\\cos^2\\theta_0 \\neq 0$, and **$\\vec{v} \\perp \\vec{g}$** at the peak!
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-not-5',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'derivations',
    title: '3.5 Horizontal Projection from a Height & High-Yield Trajectory Identities',
    sourceBadge: 'NCERT Ch 3 / JEE-NEET Identities',
    pyqTag: 'NCERT Ch 3 • Cliff Launch & Competitive Identities',
    content: `
[STATEMENT]
When an object is projected **strictly horizontally** ($\\theta_0 = 0^\\circ$, speed $u$) from height $h$ above level ground, initial components are $v_{0x} = u$ and $v_{0y} = 0$, while downward acceleration remains $g$. Every cliff-launch quantity falls directly out of independent $x$ and $y$ equations.
[\/STATEMENT]

[DERIVATION]
### 1. Horizontal Launch From Tower / Cliff of Height $h$
Taking launch point as origin with downward vertical displacement $y$:
* **Horizontal & Vertical Position:** $x = u\\,t$ and $y = \\frac{1}{2}g\\,t^2$.
* **Equation of Trajectory:** Eliminate $t = x/u$ to verify a downward parabola:
  $$y = \\left(\\frac{g}{2u^2}\\right)x^2$$
* **Time of Flight ($T$):** Set vertical drop $y = h$:
  $$T = \\sqrt{\\frac{2h}{g}} \\quad (\\text{Completely independent of launch speed } u!)$$
* **Horizontal Range ($R$):** $R = u\\,T = u\\sqrt{\\dfrac{2h}{g}}$.
* **Impact Velocity ($v$ & strike angle $\\beta$ below horizontal):**
  At landing, $v_x = u$ and $v_y = gT = \\sqrt{2gh}$, giving speed **$v = \\sqrt{u^2 + 2gh}$** at $\\tan\\beta = \\dfrac{\\sqrt{2gh}}{u}$.

### 2. High-Yield JEE / NEET Identities (Oblique Ground-to-Ground Launch)
1. **Factorised Range Form of Trajectory:** Useful when $v_0$ and $g$ are unknown:
   $$y = x\\tan\\theta_0\\left(1 - \\frac{x}{R}\\right)$$
2. **Range–Height Connection:**
   $$\\frac{H_m}{R} = \\frac{v_0^2\\sin^2\\theta_0 / (2g)}{v_0^2(2\\sin\\theta_0\\cos\\theta_0)/g} = \\frac{\\tan\\theta_0}{4} \\implies \\mathbf{R\\tan\\theta_0 = 4\\,H_m}$$
   * Special Case ($R = H_m$): $\\tan\\theta_0 = 4 \\implies \\theta_0 \\approx 75.96^\\circ \\approx 76^\\circ$.
   * Maximum height when $R = R_{\\max}$ ($\\theta_0 = 45^\\circ$): $H_m = \\frac{R_{\\max}}{4} = \\frac{v_0^2}{4g}$.
3. **Complementary Launch Heights ($\\theta_0$ and $90^\\circ - \\theta_0$ at equal $v_0$):**
   $$\\frac{H_1}{H_2} = \\tan^2\\theta_0, \\qquad \\frac{T_1}{T_2} = \\tan\\theta_0, \\qquad H_1 + H_2 = \\frac{v_0^2}{2g}, \\qquad R = 4\\sqrt{H_1 H_2}$$
[\/DERIVATION]

[RESULT]
$$T_{\\text{cliff}} = \\sqrt{\\frac{2h}{g}} \\qquad y = x\\tan\\theta_0\\left(1 - \\frac{x}{R}\\right) \\qquad R\\tan\\theta_0 = 4H_m$$

**Key Takeaway:** Because vertical flight time $T = \\sqrt{2h/g}$ does NOT depend on horizontal speed $u$, a ball **dropped straight down** from rest and a ball **fired horizontally** from the same rooftop height reach flat ground at the **exact same instant**!
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-not-6',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'derivations',
    title: '3.6 Uniform Circular Motion (UCM) & Centripetal Acceleration',
    sourceBadge: 'NCERT Ch 3 §3.10',
    pyqTag: 'NCERT Ch 3 §3.10 • Uniform Circular Motion',
    content: `
[STATEMENT]
When a particle travels along a circular path of constant radius $R$ at **constant speed $v$**, the motion is called **Uniform Circular Motion (UCM)**. Even though $|\\vec{v}|$ never changes, the **direction of velocity rotates continuously** around the circle — therefore UCM is strictly an **accelerated motion** with constant magnitude acceleration pointing toward the centre!
[\/STATEMENT]

[DERIVATION]
### 1. Angular Kinematics & Linear–Angular Relations
* **Angular Speed ($\\omega$):** Rate of sweep of radius angle $\\Delta\\theta$ (in radians):
  $$\\omega = \\frac{\\Delta\\theta}{\\Delta t} = \\frac{2\\pi}{T} = 2\\pi\\nu \\quad (\\text{SI unit: } \\text{rad s}^{-1}, \\; [M^0 L^0 T^{-1}])$$
  where $T$ is Time Period and $\\nu = 1/T$ is frequency (revolutions per second).
* **Linear Speed ($v = \\omega R$):** Over small $\\Delta t$, arc $\\Delta s = R\\Delta\\theta \\implies v = \\dfrac{\\Delta s}{\\Delta t} = R\\dfrac{\\Delta\\theta}{\\Delta t} = \\omega R$.

### 2. Similar-Triangle Vector Proof of Centripetal Acceleration ($a_c$)
[DIAGRAM:XI11_CH3_UCM_TRIANGLE]
Let a particle travel from $P(\\vec{r})$ to $P'(\\vec{r}')$ in infinitesimal time $\\Delta t$ while turning through tiny angle $\\Delta\\theta$:
1. Since velocity $\\vec{v}$ is tangent at $P$ ($\\vec{v} \\perp \\vec{r}$) and $\\vec{v}'$ is tangent at $P'$ ($\\vec{v}' \\perp \\vec{r}'$), the angle between $\\vec{v}$ and $\\vec{v}'$ ALSO equals $\\Delta\\theta$.
2. Moreover, $|\\vec{r}| = |\\vec{r}'| = R$ and $|\\vec{v}| = |\\vec{v}'| = v$. Thus position triangle $\\triangle CPP'$ and velocity vector triangle ($\\vec{v}, \\vec{v}', \\Delta\\vec{v}$) are **isosceles and geometrically similar**:
   $$\\frac{|\\Delta\\vec{v}|}{v} = \\frac{|\\Delta\\vec{r}|}{R} \\implies |\\Delta\\vec{v}| = \\frac{v}{R}|\\Delta\\vec{r}|$$
3. Divide by $\\Delta t$ and take $\\Delta t \\to 0$ (as $\\Delta t \\to 0$, chord $|\\Delta\\vec{r}|/\\Delta t \\to v$):
   $$a_c = \\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v}{R}\\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{r}|}{\\Delta t} = \\mathbf{\\frac{v^2}{R} = \\omega^2 R = 4\\pi^2 \\nu^2 R}$$
4. **Direction Proof:** As $\\Delta\\theta \\to 0$, the base $\\Delta\\vec{v}$ becomes perpendicular to $\\vec{v}$, and since $\\vec{v}$ lies tangent to the circle, $\\Delta\\vec{v}$ (hence **$\\vec{a}_c$**) points strictly **radially inward toward the centre $C$**!

<details class="flux-derivation-box" id="deriv-ch3-centripetal-accel">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Centripetal Acceleration $a_c = v^2/r = \\omega^2 r$)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 265" class="flux-deriv-svg" role="img" aria-label="Dual vector diagram comparing position triangle O P1 P2 with similar velocity triangle v1 v2 delta v pointing toward center O">
<defs>
<marker id="deriv-ch3-ucm-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch3-ucm-arrow-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-indigo-f" /></marker>
<marker id="deriv-ch3-ucm-arrow-dr" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch3-ucm-arrow-dv" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="253" rx="12" class="ds-bg" stroke-width="1.4" />
<rect x="14" y="14" width="250" height="237" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="276" y="14" width="250" height="237" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="139" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Position Space (Circular Arc)</text>
<text x="401" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Velocity Vector Triangle (Δv)</text>
<path d="M 134.6 75.4 A 110 110 0 0 1 234.6 194.6" fill="none" class="ds-grid" stroke-width="1.8" stroke-dasharray="5 4" />
<polyline points="212.5,134.5 208,126.7 215.8,122.2" fill="none" class="ds-axis" stroke-width="1.3" />
<polyline points="175.5,97.5 167.7,93 172.2,85.2" fill="none" class="ds-axis" stroke-width="1.3" />
<line x1="125" y1="185" x2="216" y2="132.5" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch3-ucm-arrow-r)" />
<line x1="125" y1="185" x2="177.5" y2="94" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch3-ucm-arrow-r)" />
<line x1="220.3" y1="130" x2="183.5" y2="93.2" class="ds-emerald-s" stroke-width="2.2" marker-end="url(#deriv-ch3-ucm-arrow-dr)" />
<line x1="220.3" y1="130" x2="184" y2="67" class="ds-indigo-s" stroke-width="2.4" marker-end="url(#deriv-ch3-ucm-arrow-v)" />
<line x1="180" y1="89.7" x2="117" y2="53.4" class="ds-indigo-s" stroke-width="2.4" marker-end="url(#deriv-ch3-ucm-arrow-v)" />
<path d="M 157.9 166 A 38 38 0 0 0 144 152.1" fill="none" class="ds-amber-s" stroke-width="1.7" />
<text x="163" y="156" font-size="11" font-weight="800" class="ds-amber-f ds-label">Δθ</text>
<circle cx="125" cy="185" r="3.8" class="ds-ink" />
<circle cx="220.3" cy="130" r="3.6" class="ds-sky-f" />
<circle cx="180" cy="89.7" r="3.6" class="ds-sky-f" />
<text x="115" y="196" text-anchor="end" font-size="12" font-weight="800" class="ds-ink">O</text>
<text x="229" y="135" font-size="11.5" font-weight="800" class="ds-ink">P<tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="190" y="84" font-size="11.5" font-weight="800" class="ds-ink ds-label">P<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="174" y="170" font-size="11.5" font-weight="800" class="ds-sky-f">r<tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="142" y="132" text-anchor="end" font-size="11.5" font-weight="800" class="ds-sky-f">r<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="209" y="106" font-size="11" font-weight="800" class="ds-emerald-f ds-label">Δr</text>
<text x="192" y="57" font-size="11.5" font-weight="800" class="ds-indigo-f">v<tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="106" y="54" text-anchor="end" font-size="11.5" font-weight="800" class="ds-indigo-f">v<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="139" y="232" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-muted">|r<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">| = |r</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">| = r,   v</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> ⊥ r</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2">,   v</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> ⊥ r</tspan><tspan dy="2" font-size="8">2</tspan></text>
<line x1="445" y1="180" x2="400" y2="102" class="ds-indigo-s" stroke-width="2.5" marker-end="url(#deriv-ch3-ucm-arrow-v)" />
<line x1="445" y1="180" x2="367" y2="135" class="ds-indigo-s" stroke-width="2.5" marker-end="url(#deriv-ch3-ucm-arrow-v)" />
<line x1="397.5" y1="97.7" x2="366.2" y2="129" class="ds-rose-s" stroke-width="2.8" marker-end="url(#deriv-ch3-ucm-arrow-dv)" />
<line x1="362.7" y1="132.5" x2="325" y2="170.2" class="ds-rose-s" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#deriv-ch3-ucm-arrow-dv)" />
<path d="M 427 148.8 A 36 36 0 0 0 413.8 162" fill="none" class="ds-amber-s" stroke-width="1.7" />
<text x="415" y="148" text-anchor="end" font-size="11" font-weight="800" class="ds-amber-f ds-label">Δθ</text>
<circle cx="445" cy="180" r="3.6" class="ds-ink" />
<text x="454" y="191" font-size="11.5" font-weight="800" class="ds-ink">O′</text>
<text x="428" y="135" font-size="12" font-weight="800" class="ds-indigo-f">v<tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="392" y="172" font-size="12" font-weight="800" class="ds-indigo-f">v<tspan dy="2.5" font-size="8.5">2</tspan></text>
<text x="372" y="102" text-anchor="end" font-size="12" font-weight="800" class="ds-rose-f ds-label">Δv = v<tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5"> − v</tspan><tspan dy="2.5" font-size="8.5">1</tspan></text>
<text x="342" y="194" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-rose-f">Points toward centre O</text>
<text x="401" y="232" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-muted">|v<tspan dy="2" font-size="8">1</tspan><tspan dy="-2">| = |v</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">| = v,   Δθ same by ⊥ rotation</tspan></text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Position triangle ($\\triangle OP_1 P_2$):</strong> In time $\\Delta t$, radius vector rotates from $\\vec{r}_1$ to $\\vec{r}_2$ through angle $\\Delta\\theta$, giving displacement chord $\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1$ with equal radial arms $|\\vec{r}_1| = |\\vec{r}_2| = r$.</li>
<li><strong>Velocity vector triangle:</strong> Because speed is uniform, $|\\vec{v}_1| = |\\vec{v}_2| = v$. Since $\\vec{v}_1 \\perp \\vec{r}_1$ and $\\vec{v}_2 \\perp \\vec{r}_2$, rotating $\\vec{r}$ by $\\Delta\\theta$ rotates tangent $\\vec{v}$ by the exact same angle $\\Delta\\theta$, forming an isosceles velocity triangle with closing vector $\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1$.</li>
<li><strong>Prove similarity (SAS criterion):</strong> Both isosceles triangles have equal apex angle $\\Delta\\theta$ and equal side ratios $\\dfrac{|\\vec{v}_2|}{|\\vec{v}_1|} = \\dfrac{|\\vec{r}_2|}{|\\vec{r}_1|} = 1$, hence they are geometrically similar:
$$\\frac{|\\Delta\\vec{v}|}{v} = \\frac{|\\Delta\\vec{r}|}{r} \\implies |\\Delta\\vec{v}| = \\frac{v}{r}|\\Delta\\vec{r}|$$</li>
<li><strong>Divide both sides by time interval $\\Delta t$:</strong>
$$\\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v}{r}\\cdot\\frac{|\\Delta\\vec{r}|}{\\Delta t}$$</li>
<li><strong>Take the limit $\\Delta t \\to 0$:</strong> As $\\Delta t \\to 0$ (and $\\Delta\\theta \\to 0$), chord length $|\\Delta\\vec{r}|$ converges to arc length $\\Delta s$, so $\\lim_{\\Delta t\\to 0}\\frac{|\\Delta\\vec{r}|}{\\Delta t} = v$:
$$a_c = \\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v}{r}\\left(\\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{r}|}{\\Delta t}\\right) = \\frac{v}{r}\\cdot v = \\frac{v^2}{r}$$</li>
<li><strong>Substitute $v = \\omega r$ to express in terms of angular speed $\\omega$:</strong>
$$a_c = \\frac{(\\omega r)^2}{r} = \\frac{\\omega^2 r^2}{r} = \\omega^2 r$$</li>
<li><strong>Direction of $\\vec{a}_c$:</strong> In the velocity isosceles triangle, base angles equal $\\frac{180^\\circ - \\Delta\\theta}{2} \\to 90^\\circ$ as $\\Delta\\theta \\to 0$, proving $\\Delta\\vec{v} \\perp \\vec{v}$ and $\\vec{a}_c$ is directed <strong>radially inward toward centre $O$</strong>.</li>
</ol>
</div>
</details>
[\/DERIVATION]

[RESULT]
$$v = \\omega R \\qquad \\omega = \\frac{2\\pi}{T} = 2\\pi\\nu \\qquad a_c = \\frac{v^2}{R} = \\omega^2 R = 4\\pi^2\\nu^2 R \\quad (\\text{always inward})$$

**Key Takeaway:** In Uniform Circular Motion, **magnitude** $|\\vec{a}_c| = v^2/R$ is constant, yet the **centripetal acceleration vector $\\vec{a}_c$ is NOT a constant vector** because its direction continuously turns to always point radially inward toward the centre $C$!
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. SELECTED NCERT EXAMPLES & EXERCISES (6 Rationalised Problems)
     ========================================================================== */
  {
    id: 'xi-3-ex-1',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'examples',
    title: 'Analytical Vector Addition: Resultant of Two Forces 30 N & 40 N at 60°',
    sourceBadge: 'NCERT Ch 3 Vector Application',
    pyqTag: 'NCERT Solved Numerical • Parallelogram Law',
    content: `
[STATEMENT]
Two concurrent forces of magnitudes **$A = 30\\text{ N}$** and **$B = 40\\text{ N}$** act on a block at an angle **$\\theta = 60^\\circ$** between their lines of action. Find the **magnitude** of their resultant force $\\vec{R}$ and the **angle $\\alpha$** it makes with the $30\\text{ N}$ force.
[\/STATEMENT]

[DERIVATION]
1. **Compute resultant magnitude via Law of Cosines:**
   $$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta} = \\sqrt{30^2 + 40^2 + 2(30)(40)\\cos 60^\\circ}$$
   Using $\\cos 60^\\circ = \\frac{1}{2}$:
   $$R = \\sqrt{900 + 1600 + 2400(0.5)} = \\sqrt{2500 + 1200} = \\sqrt{3700} \\approx \\mathbf{60.83\\text{ N}}$$

2. **Compute angle $\\alpha$ made with $A = 30\\text{ N}$:**
   $$\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta} = \\frac{40\\sin 60^\\circ}{30 + 40\\cos 60^\\circ} = \\frac{40(\\frac{\\sqrt{3}}{2})}{30 + 20} = \\frac{20\\sqrt{3}}{50} = \\frac{2\\sqrt{3}}{5} \\approx 0.6928$$
   $$\\alpha = \\tan^{-1}(0.6928) \\approx \\mathbf{34.7^\\circ}$$
[\/DERIVATION]

[RESULT]
* **Resultant Force:** $R = \\sqrt{3700}\\text{ N} \\approx \\mathbf{60.83\\text{ N}}$
* **Direction:** $\\alpha \\approx \\mathbf{34.7^\\circ}$ with the $30\\text{ N}$ force.
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-ex-2',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Example 3.4: 2D Position Vector Calculus r(t) = 3.0t î + 2.0t² ĵ + 5.0 k̂',
    sourceBadge: 'NCERT Example 3.4',
    pyqTag: 'NCERT Solved Example • 2D Vector Calculus',
    content: `
[STATEMENT]
The position of a particle is given by $\\vec{r}(t) = 3.0t\\,\\hat{i} + 2.0t^2\\,\\hat{j} + 5.0\\,\\hat{k}\\text{ m}$, where $t$ is in seconds and the coefficients carry appropriate SI units.
1. Find velocity $\\vec{v}(t)$ and acceleration $\\vec{a}(t)$ of the particle.
2. Find the **magnitude** and **direction** of $\\vec{v}(t)$ at **$t = 1.0\\text{ s}$**.
[\/STATEMENT]

[DERIVATION]
1. **Differentiate $\\vec{r}(t)$ component-by-component:**
   $$\\vec{v}(t) = \\frac{d\\vec{r}}{dt} = \\frac{d}{dt}(3.0t)\\hat{i} + \\frac{d}{dt}(2.0t^2)\\hat{j} + \\frac{d}{dt}(5.0)\\hat{k} = \\mathbf{3.0\\,\\hat{i} + 4.0t\\,\\hat{j}\\text{ m s}^{-1}}$$
   $$\\vec{a}(t) = \\frac{d\\vec{v}}{dt} = \\frac{d}{dt}(3.0)\\hat{i} + \\frac{d}{dt}(4.0t)\\hat{j} = \\mathbf{4.0\\,\\hat{j}\\text{ m s}^{-2}}$$

2. **Evaluate velocity at $t = 1.0\\text{ s}$:**
   $$\\vec{v}(1.0\\text{ s}) = 3.0\\hat{i} + 4.0(1.0)\\hat{j} = 3.0\\hat{i} + 4.0\\hat{j}\\text{ m s}^{-1}$$
   * **Magnitude:** $|\\vec{v}| = \\sqrt{3.0^2 + 4.0^2} = \\sqrt{9 + 16} = \\mathbf{5.0\\text{ m s}^{-1}}$.
   * **Direction with $+x$ axis:** $\\tan\\theta = \\dfrac{v_y}{v_x} = \\dfrac{4.0}{3.0} \\implies \\theta = \\tan^{-1}(1.333) \\approx \\mathbf{53.1^\\circ}$.
[\/DERIVATION]

[RESULT]
* $\\vec{v}(t) = (3.0\\hat{i} + 4.0t\\hat{j})\\text{ m s}^{-1}$, $\\;\\vec{a}(t) = 4.0\\hat{j}\\text{ m s}^{-2}$
* At $t = 1.0\\text{ s}$: Speed $= \\mathbf{5.0\\text{ m s}^{-1}}$ directed at $\\mathbf{53.1^\\circ}$ with $+x$-axis.
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-ex-3',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Example 3.8: Cricket Ball Projectile (Max Height, Flight Time & Range)',
    sourceBadge: 'NCERT Example 3.8',
    pyqTag: 'NCERT Solved Example • Oblique Projectile',
    content: `
[STATEMENT]
A cricket ball is thrown at a speed of **$v_0 = 28\\text{ m s}^{-1}$** in a direction **$\\theta_0 = 30^\\circ$ above the horizontal**. Calculate (take $g = 9.8\\text{ m s}^{-2}$):
1. Maximum height ($H_m$) reached by the ball.
2. Total time taken ($T_f$) to return to the same level.
3. Horizontal distance ($R$) from the thrower to the point where the ball lands.
[\/STATEMENT]

[DERIVATION]
1. **Maximum Height ($H_m$):**
   $$H_m = \\frac{v_0^2\\sin^2\\theta_0}{2g} = \\frac{(28)^2 \\sin^2 30^\\circ}{2 \\times 9.8} = \\frac{784 \\times (0.5)^2}{19.6} = \\frac{196}{19.6} = \\mathbf{10.0\\text{ m}}$$

2. **Time of Flight ($T_f$):**
   $$T_f = \\frac{2v_0\\sin\\theta_0}{g} = \\frac{2 \\times 28 \\times \\sin 30^\\circ}{9.8} = \\frac{56 \\times 0.5}{9.8} = \\frac{28}{9.8} \\approx \\mathbf{2.86\\text{ s}} \\; (\\approx 2.9\\text{ s})$$

3. **Horizontal Range ($R$):**
   $$R = \\frac{v_0^2\\sin 2\\theta_0}{g} = \\frac{(28)^2 \\sin 60^\\circ}{9.8} = \\frac{784 \\times 0.866}{9.8} = 80 \\times 0.866 \\approx \\mathbf{69.3\\text{ m}}$$
[\/DERIVATION]

[RESULT]
* **(a) Max Height:** $\\mathbf{10.0\\text{ m}}$
* **(b) Time of Flight:** $\\mathbf{2.86\\text{ s}}$ ($\\approx 2.9\\text{ s}$)
* **(c) Horizontal Range:** $\\mathbf{69.3\\text{ m}}$ ($\\approx 69\\text{ m}$)
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-exc-1',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Exercise 3.13: Maximum Range Inside a 25 m High Ceiling Hall',
    sourceBadge: 'NCERT Ex 3.13',
    pyqTag: 'NCERT Exercise • Ceiling-Constrained Projectile',
    content: `
[STATEMENT]
The ceiling of a long indoor sports hall is **$25\\text{ m}$ high**. What is the **maximum horizontal distance ($R$)** that a ball thrown with initial speed **$v_0 = 40\\text{ m s}^{-1}$** can cover without hitting the ceiling of the hall (take $g = 9.8\\text{ m s}^{-2}$)?
[\/STATEMENT]

[DERIVATION]
Why can't we just use $\\theta = 45^\\circ$? At $45^\\circ$, $H_m = \\frac{1600 \\times 0.5}{19.6} = 40.8\\text{ m} > 25\\text{ m}$, so the ball would strike the roof! Therefore we must choose the largest safe launch angle $\\theta$ whose peak barely grazes $H_m = 25\\text{ m}$:
1. **Find maximum safe angle $\\theta$:**
   $$H_m = \\frac{v_0^2\\sin^2\\theta}{2g} = 25 \\implies \\sin^2\\theta = \\frac{2 \\times 9.8 \\times 25}{40^2} = \\frac{490}{1600} = 0.30625$$
   $$\\sin\\theta = \\sqrt{0.30625} \\approx 0.5534 \\implies \\theta \\approx \\mathbf{33.6^\\circ}$$
   Then $\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - 0.30625} = \\sqrt{0.69375} \\approx 0.8329$.

2. **Compute corresponding horizontal range $R$:**
   $$R = \\frac{v_0^2(2\\sin\\theta\\cos\\theta)}{g} = \\frac{1600 \\times 2(0.5534)(0.8329)}{9.8} \\approx \\mathbf{150.5\\text{ m}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\theta_{\\max} \\approx 33.6^\\circ} \\qquad \\mathbf{R_{\\max\\text{ safe}} \\approx 150.5\\text{ m}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-exc-2',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'exercises',
    title: 'Horizontal Cliff Projection: 15 m/s Stone Thrown from a 490 m High Cliff',
    sourceBadge: 'NCERT Ch 3 Classic Cliff',
    pyqTag: 'NCERT Exercise • Horizontal Projection',
    content: `
[STATEMENT]
A stone is thrown horizontally with speed **$u = 15\\text{ m s}^{-1}$** from the edge of a cliff **$h = 490\\text{ m}$** high (take $g = 9.8\\text{ m s}^{-2}$, neglect air resistance):
1. How long does it take to reach the ground?
2. How far from the base of the cliff does it strike the ground?
3. With what **speed** and at what **angle below the horizontal** does it hit?
[\/STATEMENT]

[DERIVATION]
1. **Time to reach ground ($v_{0y} = 0$, vertical drop $h = 490\\text{ m}$):**
   $$h = \\frac{1}{2}gT^2 \\implies T = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 490}{9.8}} = \\sqrt{100} = \\mathbf{10\\text{ s}}$$

2. **Horizontal distance from cliff base:**
   $$R = u\\,T = 15 \\times 10 = \\mathbf{150\\text{ m}}$$

3. **Landing speed & impact angle:**
   * Horizontal component remains $v_x = u = 15\\text{ m s}^{-1}$.
   * Downward vertical component: $v_y = gT = 9.8 \\times 10 = 98\\text{ m s}^{-1}$.
   * Net impact speed:
     $$v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{15^2 + 98^2} = \\sqrt{225 + 9604} = \\sqrt{9829} \\approx \\mathbf{99.1\\text{ m s}^{-1}}$$
   * Impact angle $\\beta$ below horizontal:
     $$\\tan\\beta = \\frac{v_y}{v_x} = \\frac{98}{15} \\approx 6.533 \\implies \\beta \\approx \\mathbf{81.3^\\circ}$$
[\/DERIVATION]

[RESULT]
* **(1) Flight Time:** $\\mathbf{10\\text{ s}}$ | **(2) Range:** $\\mathbf{150\\text{ m}}$
* **(3) Impact Velocity:** $\\mathbf{99.1\\text{ m s}^{-1}}$ directed at $\\mathbf{81.3^\\circ}$ below the horizontal.
[\/RESULT]
    `,
  },
  {
    id: 'xi-3-exc-3',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Exercise 3.16: Insect Moving in a Circular Groove (UCM Analysis)',
    sourceBadge: 'NCERT Ex 3.16 (3.19)',
    pyqTag: 'NCERT Exercise • Uniform Circular Motion',
    content: `
[STATEMENT]
An insect trapped in a circular groove of radius **$R = 12\\text{ cm}$** moves along the groove steadily and completes **$7$ revolutions in $100\\text{ s}$**:
1. Calculate the **angular speed ($\\omega$)** and **linear speed ($v$)** of the insect.
2. Is the acceleration vector a constant vector? What is its **magnitude ($a_c$)**?
[\/STATEMENT]

[DERIVATION]
1. **Frequency & Angular Speed ($\\omega$):**
   $$\\nu = \\frac{7\\text{ rev}}{100\\text{ s}} = 0.07\\text{ s}^{-1} \\quad \\left(T = \\frac{100}{7}\\text{ s}\\right)$$
   $$\\omega = 2\\pi\\nu = 2 \\times \\frac{22}{7} \\times \\frac{7}{100} = 0.44\\text{ rad s}^{-1}$$

2. **Linear Speed ($v = \\omega R$ with $R = 0.12\\text{ m}$):**
   $$v = 0.44 \\times 0.12 = \\mathbf{0.0528\\text{ m s}^{-1}} \\; (\\mathbf{5.28\\text{ cm s}^{-1}})$$

3. **Acceleration Vector Nature & Magnitude ($a_c$):**
   * **Is $\\vec{a}_c$ a constant vector? NO.** Although its magnitude remains steady, its direction rotates continuously around the circle to stay pointing strictly toward the centre!
   * **Magnitude:**
     $$a_c = \\omega^2 R = (0.44)^2 \\times 0.12 = 0.1936 \\times 0.12 \\approx \\mathbf{0.0232\\text{ m s}^{-2}} \\; (\\mathbf{2.32\\text{ cm s}^{-2}})$$
[\/DERIVATION]

[RESULT]
* **Angular Speed:** $\\omega = \\mathbf{0.44\\text{ rad s}^{-1}}$ | **Linear Speed:** $v = \\mathbf{5.28\\text{ cm s}^{-1}}$
* **Centripetal Acceleration:** Magnitude $= \\mathbf{2.32\\text{ cm s}^{-2}}$ ($0.0232\\text{ m s}^{-2}$); **NOT a constant vector** because its inward radial direction changes continuously.
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. CBQ / JEE / NEET FOUNDATION QUESTIONS (10 Competency-Based Questions)
     ========================================================================== */
  {
    id: 'xi-3-cbq-1',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 1: Assertion–Reasoning on Projectile Apex Vectors & Circular Acceleration',
    sourceBadge: 'CBSE Assertion–Reasoning',
    pyqTag: 'CBQ • Projectile Peak & UCM Concepts',
    content: `
**Assertion (A):** At the highest point of an oblique projectile's path, the velocity vector is perpendicular to the acceleration vector and its kinetic energy is non-zero ($K = K_0\\cos^2\\theta_0$).  
**Reason (R):** In uniform circular motion, centripetal acceleration is a constant vector because speed remains constant.

Choose the correct option:
* **(a)** Both A and R are true, and R explains A.
* **(b)** Both A and R are true, but R does not explain A.
* **(c)** A is true, R is false.
* **(d)** Both A and R are false.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Assertion (A) is TRUE:</strong> At the peak, $v_y = 0$, leaving purely horizontal velocity $\\vec{v} = v_0\\cos\\theta_0\\hat{i}$ while gravity acts vertically downward $\\vec{a} = -g\\hat{j}$, so $\\vec{v} \\perp \\vec{a}$ and $K_{\\text{peak}} = \\frac{1}{2}m(v_0\\cos\\theta_0)^2 = K_0\\cos^2\\theta_0 \\neq 0$.</li>
      <li><strong>Reason (R) is FALSE:</strong> In UCM, the <em>magnitude</em> $|\\vec{a}_c| = v^2/R$ is constant, yet the <em>vector</em> $\\vec{a}_c$ changes direction at every point on the circle!</li>
    </ul>
    <p><strong>Correct Option: (c) A is true, R is false.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-2',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 2: Sports Case Study — Comparing Complementary 30°, 45° & 60° Javelin Launches',
    sourceBadge: 'CBSE Case Study (4-Mark)',
    pyqTag: 'CBQ • Complementary Launch Symmetry',
    content: `
An athlete throws javelins from ground level with identical speed $v_0$ at three elevation angles: **$30^\\circ$, $45^\\circ$, and $60^\\circ$**.
1. Which pair of throws lands at the **exact same horizontal distance ($R$)**?
2. Compute the ratio of their **Times of Flight** ($T_{30^\\circ} : T_{60^\\circ}$).
3. Compute the ratio of their **Maximum Heights** ($H_{30^\\circ} : H_{60^\\circ}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Identical Range Pair:</strong> Since $30^\\circ + 60^\\circ = 90^\\circ$ (complementary) and $\\sin(60^\\circ) = \\sin(120^\\circ)$, throws at **$30^\\circ$ and $60^\\circ$** achieve the exact same range ($R = \\frac{\\sqrt{3}v_0^2}{2g}$), while $45^\\circ$ gives maximum range $R_{\\max} = v_0^2/g$.</li>
      <li><strong>Flight-Time Ratio:</strong> $\\dfrac{T_{30^\\circ}}{T_{60^\\circ}} = \\dfrac{\\sin 30^\\circ}{\\sin 60^\\circ} = \\dfrac{1/2}{\\sqrt{3}/2} = \\mathbf{\\dfrac{1}{\\sqrt{3}}} \\; (= \\tan 30^\\circ)$.</li>
      <li><strong>Maximum-Height Ratio:</strong> $\\dfrac{H_{30^\\circ}}{H_{60^\\circ}} = \\dfrac{\\sin^2 30^\\circ}{\\sin^2 60^\\circ} = \\mathbf{\\dfrac{1}{3}} \\; (= \\tan^2 30^\\circ)$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-3',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 3: Extracting Angle, Speed, Range & Peak from y = √3 x − ½ g x²',
    sourceBadge: 'JEE Main / NEET Classic',
    pyqTag: 'CBQ • Trajectory Equation Reverse-Engineering',
    content: `
The trajectory of a small sphere projected from the origin in Earth's gravity is given by:
$$y = \\sqrt{3}\\,x - \\frac{g}{2}\\,x^2$$
where $x$ and $y$ are in metres. Determine (in terms of $g$ where applicable):
1. The **launch angle $\\theta_0$** above the horizontal.
2. The **launch speed $v_0$**.
3. Horizontal Range ($R$) and Maximum Height ($H_m$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Match term-by-term with standard trajectory $y = (\\tan\\theta_0)x - \\left(\\dfrac{g}{2v_0^2\\cos^2\\theta_0}\\right)x^2$:</p>
    <ul>
      <li><strong>Launch Angle:</strong> $\\tan\\theta_0 = \\sqrt{3} \\implies \\mathbf{\\theta_0 = 60^\\circ}$.</li>
      <li><strong>Launch Speed:</strong> Coefficient of $x^2$ gives $\\dfrac{g}{2v_0^2\\cos^2 60^\\circ} = \\dfrac{g}{2} \\implies v_0^2\\left(\\frac{1}{4}\\right) = 1 \\implies v_0^2 = 4 \\implies \\mathbf{v_0 = 2\\text{ m s}^{-1}}$.</li>
      <li><strong>Range ($y = 0$ trick!):</strong> Factor $x(\\sqrt{3} - \\frac{g}{2}x) = 0 \\implies \\mathbf{R = \\dfrac{2\\sqrt{3}}{g}\\text{ m}}$.</li>
      <li><strong>Max Height ($R\\tan\\theta_0 = 4H_m$):</strong> $H_m = \\dfrac{R\\tan 60^\\circ}{4} = \\dfrac{(2\\sqrt{3}/g)(\\sqrt{3})}{4} = \\mathbf{\\dfrac{3}{2g}\\text{ m}}$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-4',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 4: Condition for Horizontal Range Equals Maximum Height (R = H_m)',
    sourceBadge: 'NEET / CBSE Conceptual Classic',
    pyqTag: 'CBQ • R = H_m Launch Angle',
    content: `
At what elevation angle $\\theta_0$ does a projectile launched from flat ground achieve a **horizontal range equal to its maximum height** ($R = H_m$)? Also find this common distance in terms of $v_0$ and $g$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Use the golden Range–Height relation $R\\tan\\theta_0 = 4H_m$:</p>
    $$R = H_m \\implies \\tan\\theta_0 = 4 \\implies \\mathbf{\\theta_0 = \\tan^{-1}(4) \\approx 75.96^\\circ \\; (\\approx 76^\\circ)}$$
    <p>To find $R$ cleanly, notice $\\tan\\theta_0 = 4$ gives a $(1, 4, \\sqrt{17})$ triangle so $\\sin\\theta_0 = 4/\\sqrt{17}, \\cos\\theta_0 = 1/\\sqrt{17}$:</p>
    $$R = H_m = \\frac{v_0^2(2\\sin\\theta_0\\cos\\theta_0)}{g} = \\mathbf{\\frac{8v_0^2}{17g}}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-5',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 5: Relating Max Horizontal Throw (100 m) to Max Vertical Height',
    sourceBadge: 'NCERT Ex 3.12 / NEET',
    pyqTag: 'CBQ • Maximum Range vs Vertical Throw',
    content: `
A cricketer can throw a ball to a **maximum horizontal distance of $R_{\\max} = 100\\text{ m}$**. How high above the ground can the same cricketer throw the ball **straight vertically upward** with the same effort (same speed $v_0$)?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li>Horizontal range is maximized at $\\theta_0 = 45^\\circ$: $R_{\\max} = \\dfrac{v_0^2}{g} = 100\\text{ m}$.</li>
      <li>For straight vertical throw ($\\theta_0 = 90^\\circ$): $H_{\\text{vert}} = \\dfrac{v_0^2}{2g} = \\dfrac{R_{\\max}}{2} = \\dfrac{100}{2} = \\mathbf{50\\text{ m}}$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-6',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 6: Simultaneous Dropped Ball vs Horizontally Projected Ball from a Tower',
    sourceBadge: 'CBSE Conceptual Inquiry',
    pyqTag: 'CBQ • Independence of Perpendicular Axes',
    content: `
Ball $A$ is dropped gently from rest from a roof height $h$, while Ball $B$ is simultaneously launched horizontally from the same roof at $u = 35\\text{ m s}^{-1}$. Neglecting air drag, which ball hits the horizontal ground first, and how do their **impact speeds** compare?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Which lands first? BOTH hit the ground at the EXACT same instant!</strong> Vertical equations are identical for both ($v_{0y} = 0$, $a_y = g$, drop height $h \\implies T = \\sqrt{2h/g}$), totally independent of $B$'s horizontal speed $u$.</li>
      <li><strong>Impact speed comparison:</strong> Both share downward velocity $v_y = \\sqrt{2gh}$, while Ball $B$ also retains $v_x = u$, so $v_A = \\sqrt{2gh}$ while $v_B = \\sqrt{u^2 + 2gh} > v_A$!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-7',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 7: Equal Vectors Whose Resultant Equals Their Own Magnitude (θ = 120°)',
    sourceBadge: 'JEE Main / NEET Vector Staple',
    pyqTag: 'CBQ • Special-Angle Vector Algebra',
    content: `
Two vectors $\\vec{A}$ and $\\vec{B}$ of **equal magnitude ($A = B$)** combine such that the magnitude of their sum ALSO equals $A$: $|\\vec{A} + \\vec{B}| = A$. Find:
1. The angle **$\\theta$** between $\\vec{A}$ and $\\vec{B}$.
2. The magnitude of their **difference vector $|\\vec{A} - \\vec{B}|$** in terms of $A$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>Substitute $R = A, B = A$ into Law of Cosines:
        $$A^2 = A^2 + A^2 + 2A^2\\cos\\theta \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\mathbf{\\theta = 120^\\circ}$$</li>
      <li>Evaluate $|\\vec{A} - \\vec{B}|$ at $\\theta = 120^\\circ$ ($\\cos 120^\\circ = -1/2$):
        $$|\\vec{A} - \\vec{B}| = \\sqrt{A^2 + A^2 - 2A^2(-1/2)} = \\sqrt{3A^2} = \\mathbf{\\sqrt{3}\\,A}$$</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-8',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 8: Horizontal Range When Speed at Peak Equals √3/2 of Launch Speed',
    sourceBadge: 'JEE Main 2022 / NEET Style',
    pyqTag: 'CBQ • Apex Speed & Range',
    content: `
A projectile's speed when it reaches its maximum height is observed to be **$\\dfrac{\\sqrt{3}}{2}$ times** its initial launch speed $v_0$. Find its launch angle $\\theta_0$ and horizontal range $R$ in terms of $v_0$ and $g$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>At maximum height, speed equals horizontal component $v_{\\text{peak}} = v_0\\cos\\theta_0$:</p>
    $$v_0\\cos\\theta_0 = \\frac{\\sqrt{3}}{2}v_0 \\implies \\cos\\theta_0 = \\frac{\\sqrt{3}}{2} \\implies \\mathbf{\\theta_0 = 30^\\circ}$$
    <p>Therefore horizontal range:</p>
    $$R = \\frac{v_0^2\\sin(2 \\times 30^\\circ)}{g} = \\frac{v_0^2\\sin 60^\\circ}{g} = \\mathbf{\\frac{\\sqrt{3}\\,v_0^2}{2g}}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-9',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 9: Finding Unit Vector Along Resultant A + B in Cartesian (î, ĵ) Form',
    sourceBadge: 'CBSE Component Vector Competency',
    pyqTag: 'CBQ • Unit Vector Resolution',
    content: `
Given $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ and $\\vec{B} = \\hat{i} - \\hat{j}$, find the **magnitude**, **angle with $+x$-axis**, and **unit vector $\\hat{r}$** along the resultant $\\vec{R} = \\vec{A} + \\vec{B}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Resultant Vector:</strong> $\\vec{R} = (3 + 1)\\hat{i} + (4 - 1)\\hat{j} = \\mathbf{4\\hat{i} + 3\\hat{j}}$.</li>
      <li><strong>Magnitude & Angle:</strong> $|\\vec{R}| = \\sqrt{4^2 + 3^2} = \\mathbf{5}$, angle $\\theta = \\tan^{-1}\\left(\\frac{3}{4}\\right) \\approx \\mathbf{36.9^\\circ}$ with $+x$.</li>
      <li><strong>Unit Vector:</strong> $\\hat{r} = \\dfrac{\\vec{R}}{|\\vec{R}|} = \\mathbf{\\dfrac{4}{5}\\hat{i} + \\dfrac{3}{5}\\hat{j}} = 0.8\\hat{i} + 0.6\\hat{j}$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-3-cbq-10',
    classLevel: 'XI',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 10: Centripetal Acceleration Scaling When Speed Doubles & Radius Halves',
    sourceBadge: 'NEET / JEE MCQ Diagnostic',
    pyqTag: 'CBQ • UCM Proportionality',
    content: `
A stone whirled in a horizontal circle at uniform speed $v$ and radius $R$ experiences centripetal acceleration $a_c$. If the string is shortened to **half its radius ($R' = R/2$)** while the speed is **doubled ($v' = 2v$)**, by what factor does centripetal acceleration increase?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Using $a_c = \\dfrac{v^2}{R}$:</p>
    $$a_c' = \\frac{(v')^2}{R'} = \\frac{(2v)^2}{R/2} = \\frac{4v^2}{R/2} = 8\\left(\\frac{v^2}{R}\\right) = \\mathbf{8\\,a_c}$$
    <p><strong>Answer:</strong> Centripetal acceleration increases by a factor of **$8\\times$**!</p>
  </div>
</details>
    `,
  },
];
