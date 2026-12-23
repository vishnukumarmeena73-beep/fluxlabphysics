/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class IX Physics (NCERT 2026–27 "Exploration" Edition)
 * Chapter 3 (NCERT Ch 7): Work, Energy, and Simple Machines
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS9_CH3_DRIVE_LINK =
  'https://drive.google.com/drive/search?q=NCERT+Class+9+Science+Exploration+Chapter+7+Work+Energy+Simple+Machines';

/* ==========================================================================
   1. PUBLICATION-GRADE INLINE SVG DIAGRAMS (UNIQUE IDs, ZERO CLIPPING)
   ========================================================================== */
export const CLASS9_CH3_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  IX9_CH3_WORK_CASES: {
    caption:
      'Figure: Three Scientific Cases of Mechanical Work — Positive Work (F along s), Negative Work (f opposes s), and Zero Work (F ⊥ s or displacement s = 0).',
    svg: `<svg viewBox="0 0 600 245" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch3-w-em" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <marker id="ix9-ch3-w-cy" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="ix9-ch3-w-ro" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="ix9-ch3-w-in" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect width="600" height="245" rx="10" fill="#ffffff"/>

  <!-- Panel 1: Positive Work -->
  <rect x="14" y="16" width="182" height="212" rx="12" fill="#ecfdf5" fill-opacity="0.55" stroke="#6ee7b7"/>
  <text x="105" y="38" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#065f46">1. Positive Work (+)</text>
  <line x1="28" y1="146" x2="182" y2="146" stroke="#334155" stroke-width="2"/>
  <rect x="48" y="106" width="44" height="40" rx="6" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
  <line x1="92" y1="126" x2="162" y2="126" stroke="#059669" stroke-width="3" marker-end="url(#ix9-ch3-w-em)"/>
  <text x="128" y="116" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#047857">F →</text>
  <line x1="50" y1="164" x2="156" y2="164" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="4 3" marker-end="url(#ix9-ch3-w-cy)"/>
  <text x="105" y="182" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Displacement s →</text>
  <rect x="34" y="194" width="142" height="24" rx="6" fill="#ffffff" stroke="#a7f3d0"/>
  <text x="105" y="210" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#065f46">W = +F·s (Energy ↑)</text>

  <!-- Panel 2: Negative Work -->
  <rect x="209" y="16" width="182" height="212" rx="12" fill="#fff1f2" fill-opacity="0.55" stroke="#fda4af"/>
  <text x="300" y="38" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#9f1239">2. Negative Work (−)</text>
  <line x1="222" y1="146" x2="378" y2="146" stroke="#334155" stroke-width="2"/>
  <rect x="294" y="106" width="44" height="40" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <line x1="294" y1="126" x2="228" y2="126" stroke="#e11d48" stroke-width="3" marker-end="url(#ix9-ch3-w-ro)"/>
  <text x="260" y="116" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#be123c">← Friction f</text>
  <line x1="242" y1="164" x2="352" y2="164" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="4 3" marker-end="url(#ix9-ch3-w-cy)"/>
  <text x="300" y="182" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Motion s →</text>
  <rect x="229" y="194" width="142" height="24" rx="6" fill="#ffffff" stroke="#fecdd3"/>
  <text x="300" y="210" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#9f1239">W = −f·s (Energy ↓)</text>

  <!-- Panel 3: Zero Work (F perpendicular s) -->
  <rect x="404" y="16" width="182" height="212" rx="12" fill="#eef2ff" fill-opacity="0.6" stroke="#a5b4fc"/>
  <text x="495" y="38" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#3730a3">3. Zero Work (F ⊥ s)</text>
  <line x1="418" y1="146" x2="572" y2="146" stroke="#334155" stroke-width="2"/>
  <rect x="442" y="106" width="44" height="40" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
  <line x1="464" y1="106" x2="464" y2="54" stroke="#4f46e5" stroke-width="3" marker-end="url(#ix9-ch3-w-in)"/>
  <text x="480" y="76" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#3730a3">Lift F (↑)</text>
  <!-- Right angle symbol -->
  <polyline points="464,118 476,118 476,126" fill="none" stroke="#4f46e5" stroke-width="1.3"/>
  <line x1="448" y1="164" x2="554" y2="164" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="4 3" marker-end="url(#ix9-ch3-w-cy)"/>
  <text x="500" y="182" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Walk s → (90°)</text>
  <rect x="424" y="194" width="142" height="24" rx="6" fill="#ffffff" stroke="#c7d2fe"/>
  <text x="495" y="210" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#3730a3">W = 0 (or s = 0)</text>
</svg>`,
  },

  IX9_CH3_SIMPLE_MACHINES: {
    caption:
      'Figure: Three NCERT Simple Machines — Fixed Pulley (changes direction, MA = 1), Inclined Plane (MA = L/h), and Lever (F₁d₁ = F₂d₂, MA = d₁/d₂). Work is conserved ideally.',
    svg: `<svg viewBox="0 0 600 270" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch3-sm-cy" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="ix9-ch3-sm-ro" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="ix9-ch3-sm-em" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
  </defs>
  <rect width="600" height="270" rx="10" fill="#ffffff"/>

  <!-- 1. Fixed Pulley -->
  <rect x="14" y="14" width="176" height="242" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="102" y="36" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#0f172a">1. Fixed Pulley</text>
  <line x1="62" y1="50" x2="142" y2="50" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
  <line x1="102" y1="50" x2="102" y2="82" stroke="#475569" stroke-width="2.5"/>
  <circle cx="102" cy="84" r="22" fill="#e2e8f0" stroke="#475569" stroke-width="2.4"/>
  <circle cx="102" cy="84" r="4" fill="#1e293b"/>
  <!-- Rope Left (Load) & Right (Effort) -->
  <line x1="80" y1="84" x2="80" y2="156" stroke="#334155" stroke-width="2.2"/>
  <rect x="64" y="156" width="32" height="30" rx="4" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/>
  <text x="80" y="175" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="800" fill="#9f1239">mg</text>
  <line x1="124" y1="84" x2="124" y2="146" stroke="#334155" stroke-width="2.2"/>
  <line x1="124" y1="146" x2="124" y2="188" stroke="#0284c7" stroke-width="3" marker-end="url(#ix9-ch3-sm-cy)"/>
  <text x="150" y="168" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Effort ↓</text>
  <rect x="26" y="214" width="152" height="30" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="102" y="233" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">Changes Direction; MA = 1</text>

  <!-- 2. Inclined Plane (Ramp) -->
  <rect x="204" y="14" width="192" height="242" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="300" y="36" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#0f172a">2. Inclined Plane</text>
  <!-- Triangle Ramp -->
  <polygon points="224,186 374,186 374,98" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
  <text x="383" y="146" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#b45309">h</text>
  <text x="320" y="110" transform="rotate(-30 320 110)" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#047857">Length L</text>
  <!-- Crate on ramp (lower-left segment, well clear of Length L) -->
  <g transform="translate(262, 152) rotate(-30)">
    <rect x="-15" y="-12" width="30" height="22" rx="4" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
    <line x1="15" y1="-1" x2="52" y2="-1" stroke="#059669" stroke-width="2.8" marker-end="url(#ix9-ch3-sm-em)"/>
    <text x="36" y="-8" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#047857">F'</text>
  </g>
  <rect x="218" y="214" width="164" height="30" rx="7" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="300" y="233" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">F'·L = mgh  ⇒  MA = L / h</text>

  <!-- 3. Lever -->
  <rect x="410" y="14" width="176" height="242" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="498" y="36" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#0f172a">3. Lever (Seesaw / Bar)</text>
  <!-- Fulcrum Triangle -->
  <polygon points="452,162 464,138 476,162" fill="#475569"/>
  <text x="464" y="176" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="700" fill="#334155">Fulcrum</text>
  <!-- Rigid Lever Beam -->
  <line x1="426" y1="136" x2="570" y2="136" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
  <!-- Heavy Load left (close to fulcrum) -->
  <rect x="424" y="110" width="24" height="24" rx="4" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/>
  <line x1="436" y1="110" x2="436" y2="74" stroke="#e11d48" stroke-width="2.6" marker-end="url(#ix9-ch3-sm-ro)"/>
  <text x="444" y="70" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#be123c">Load F₂ ↑</text>
  <!-- Effort right (long arm) -->
  <line x1="560" y1="136" x2="560" y2="180" stroke="#0284c7" stroke-width="2.8" marker-end="url(#ix9-ch3-sm-cy)"/>
  <text x="556" y="196" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">Effort F₁ ↓</text>
  <!-- Arm labels -->
  <text x="448" y="148" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#9f1239">d₂</text>
  <text x="518" y="128" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Long Arm d₁</text>
  <rect x="420" y="214" width="156" height="30" rx="7" fill="#eef2ff" stroke="#a5b4fc"/>
  <text x="498" y="233" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3730a3">F₁·d₁ = F₂·d₂ ⇒ MA = d₁/d₂</text>
</svg>`,
  },
};

/* ==========================================================================
   2. CLASS IX CHAPTER 3 ENTRIES (6 NOTES + 6 EXAMPLES/EXERCISES + 10 CBQs)
   ========================================================================== */
export const CLASS9_CH3_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     SECTION 1: 6 CHAPTER NOTES (category: 'derivations')
     ------------------------------------------------------------------------ */
  {
    id: 'ix-3-not-1',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'derivations',
    title: 'Note 3.1: Scientific Work Done — Positive, Negative & Zero Work',
    sourceBadge: 'NCERT Exploration Ch 7 • Core Theory',
    pyqTag: 'CBSE Foundation • Core Concept',
    content: `[STATEMENT]
In everyday conversation, reading for hours or straining to hold heavy bags stationary feels tiring and is called "hard work." In **physics**, however, **mechanical work ($W$)** is done only when a force produces a **displacement along its line of action**:
$$W = F \\times s$$
where $F$ is the constant force acting along the direction of displacement $s$.

1. **SI Unit of Work:** The **joule** (symbol **$\\text{J}$**):
   $$1\\text{ joule} = 1\\text{ newton} \\times 1\\text{ metre} = 1\\text{ N m} = 1\\text{ kg m}^2\\text{ s}^{-2}$$
2. **Quantity Type & Variable Forces:** Work is a **scalar** quantity (it can be positive, negative, or zero). When force varies with position $x$, **Work Done = Area under the Force–Displacement ($F\\text{–}x$) graph**.
3. **Three Cases of Zero Mechanical Work ($W = 0$):**
   - **Zero Force ($F = 0$):** Object glides on frictionless ice with no applied horizontal force.
   - **Zero Displacement ($s = 0$):** Pushing against a rigid brick wall or a weightlifter holding a barbell steady above their head (biological muscle fatigue occurs, yet mechanical work on the barbell is **zero** because $s = 0$).
   - **Perpendicular Force ($F \\perp s$):** A coolie/student carrying a heavy box overhead while walking steadily on level ground—upward holding force acts at $90^\\circ$ to horizontal motion ($W = 0$).
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH3_WORK_CASES]

### Positive vs. Negative vs. Zero Work — Summary Table
| Category | Orientation of $\\vec{F}$ & $\\vec{s}$ | Sign & Effect on Energy | NCERT *Exploration* Examples |
| :--- | :--- | :--- | :--- |
| **Positive Work** | Force acts **along** displacement | $W = +F\\,s > 0$ (increases energy) | Pushing a wheelchair forward; gravity pulling a falling ball down |
| **Negative Work** | Force **opposes** displacement | $W = -F\\,s < 0$ (removes/reduces energy) | Friction stopping sliding coins; gravity while a ball rises upward |
| **Zero Work** | $F = 0$, $s = 0$, or **$F \\perp s$ ($90^\\circ$)** | $W = 0$ (zero mechanical transfer) | Holding barbell steady; pushing concrete wall; horizontal box carry |
[/DERIVATION]

[RESULT]
$$W = F \\times s \\qquad \\Big| \\qquad 1\\text{ J} = 1\\text{ N m} \\qquad \\Big| \\qquad \\text{Work Done} = \\text{Area under } F\\text{–}x \\text{ graph}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-not-2',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'derivations',
    title: 'Note 3.2: Energy, Forms of Energy & The Work–Energy Theorem',
    sourceBadge: 'NCERT Exploration Ch 7 • Core Theory',
    pyqTag: 'CBSE High-Yield • Energy Transfer',
    content: `[STATEMENT]
**Energy** is the physical **capacity to do work**. Because energy is measured by the amount of work an object or system can perform, it is also a **scalar** with the same SI unit—**joule ($\\text{J}$)**.

1. **Major Forms of Energy & Everyday Transformations:**
   - **Mechanical Energy:** Sum of kinetic energy (motion) and potential energy (configuration/height).
   - **Thermal (Heat), Light (Radiant), Sound, Electrical, Chemical, and Nuclear Energy:**
     - *Electric bulb / LED:* Electrical $\\to$ Light + Thermal energy.
     - *Photosynthesis in leaves:* Light (solar) $\\to$ Chemical energy in glucose.
     - *Car emergency braking:* Kinetic energy $\\to$ Thermal energy (hot brake pads/tires) + Sound energy.
     - *Ringing school bell:* Mechanical work (hammer strike) $\\to$ Kinetic (vibrating bell) $\\to$ Sound + Thermal energy.
2. **The Work–Energy Theorem:**
   When a net force performs mechanical work $W$ on an object, the work done equals the **exact change in the object's energy ($\\Delta E$)**:
   $$W = \\Delta E = E_{\\text{final}} - E_{\\text{initial}}$$
   - **Positive work ($W > 0$)** adds energy to the object ($E_f > E_i$).
   - **Negative work ($W < 0$)** removes energy from the object ($E_f < E_i$).
[/STATEMENT]

[DERIVATION]
**Key Takeaway:** Work ($W = \\Delta E$) is the **mechanical pathway** of energy transfer—and the Work–Energy Theorem remains valid for variable forces and entire multi-body systems too! However, energy can *also* flow across system boundaries via non-mechanical pathways such as **heat conduction**, **light/radiation**, **electrical current in circuits**, and **sound waves**.
[/DERIVATION]

[RESULT]
$$W = \\Delta E \\qquad (\\text{SI Unit of Energy \\& Work: } \\text{joule, } \\text{J})$$
[/RESULT]`,
  },

  {
    id: 'ix-3-not-3',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'derivations',
    title: 'Note 3.3: Kinetic Energy & Potential Energy (Gravitational & Elastic)',
    sourceBadge: 'NCERT Exploration Ch 7 • Derivation Core',
    pyqTag: 'CBSE 3M/5M • K = ½mv² & U = mgh',
    content: `[STATEMENT]
Mechanical energy splits naturally into two distinct buckets depending on **motion** versus **position/shape**:

1. **Kinetic Energy ($K$) — Energy of Motion:**
   Any moving object (flowing water, moving hammer, speeding cricket ball) possesses kinetic energy:
   $$K = \\frac{1}{2} m v^2$$
2. **Potential Energy ($U$) — Stored Energy of Shape or Position:**
   - **Elastic Potential Energy:** Energy stored inside a stretched rubber band, compressed spring, or drawn bow due to deformation.
   - **Gravitational Potential Energy (Earth–Object System):** Energy stored when an object of mass $m$ is raised by vertical height $h$ relative to a chosen ground reference ($U = 0$):
     $$U = m g h$$
[/STATEMENT]

[DERIVATION]
### Derivation of Kinetic Energy ($K = \\frac{1}{2} m v^2$) Using Work–Energy Theorem
Consider an object of mass $m$ initially at rest ($u = 0$) pushed across a frictionless horizontal surface by a constant net force $F$ through displacement $s$ until it attains velocity $v$:
1. From Newton's Second Law: $F = m\\,a$.
2. From the Third Equation of Motion ($u = 0$):
   $$v^2 - 0^2 = 2 a s \\implies a s = \\frac{v^2}{2}$$
3. Substituting into mechanical work done $W = F \\cdot s$:
   $$W = (m a) s = m (a s) = \\frac{1}{2} m v^2$$
4. By the Work–Energy Theorem ($W = \\Delta K$ from zero initial KE):
   $$K = \\frac{1}{2} m v^2$$

### Kinetic Energy vs. Potential Energy — Key Comparison
| Feature | Kinetic Energy ($K = \\frac{1}{2}mv^2$) | Gravitational Potential Energy ($U = mgh$) |
| :--- | :--- | :--- |
| **Physical Source** | Motion of the object ($v \\ne 0$) | Height $h$ in Earth's gravitational field (system property!) |
| **Speed / Height Scaling** | **Quadratic with speed** ($2v \\implies 4K$) | **Linear with vertical height** ($2h \\implies 2U$) |
| **Minimum Value** | Always $\\ge 0$ (never negative!) | Zero at chosen ground level ($h = 0$ reference) |
| **Everyday Examples** | Flowing wind turning turbine; fast moving train | Water held behind a dam; lifted hammer; overhead stone |
[/DERIVATION]

[RESULT]
$$K = \\frac{1}{2} m v^2 \\qquad \\Big| \\qquad U = m g h$$
[/RESULT]`,
  },

  {
    id: 'ix-3-not-4',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'derivations',
    title: 'Note 3.4: Conservation of Mechanical Energy + Interactive Studio',
    sourceBadge: 'NCERT Exploration Ch 7 • Interactive Lab',
    pyqTag: 'CBSE 5M • Total Energy E = K + U',
    content: `[STATEMENT]
When an object moves **under gravity alone** (with zero friction and zero air resistance), energy continuously transforms between potential energy ($U$) and kinetic energy ($K$), while their **sum—total mechanical energy ($E$)—remains strictly constant**:
$$E = K + U = \\frac{1}{2} m v^2 + m g h = \\text{constant}$$

Equivalently: **Loss in Potential Energy = Gain in Kinetic Energy** (as a body falls), and **Loss in Kinetic Energy = Gain in Potential Energy** (as a body rises).
[/STATEMENT]

[DERIVATION]
### Three-Point Free-Fall Verification (Initial Height $H$, Released From Rest $u = 0$)
1. **At the Top ($h = H$, $v = 0$):**
   $$U_{\\text{top}} = m g H, \\qquad K_{\\text{top}} = 0 \\implies E_{\\text{top}} = m g H$$
2. **At the Midpoint ($h = \\frac{H}{2}$, fallen distance $\\frac{H}{2}$):**
   Using $v^2 = 0 + 2 g (H/2) = g H$:
   $$U_{\\text{mid}} = \\frac{1}{2} m g H, \\qquad K_{\\text{mid}} = \\frac{1}{2} m (g H) = \\frac{1}{2} m g H \\implies E_{\\text{mid}} = m g H$$
3. **Just Before Reaching Ground ($h \\to 0$, fallen full $H$):**
   Using $v^2 = 2 g H \\implies v = \\sqrt{2 g H}$:
   $$U_{\\text{bottom}} = 0, \\qquad K_{\\text{bottom}} = \\frac{1}{2} m (2 g H) = m g H \\implies E_{\\text{bottom}} = m g H$$

**Board Tip:** On **frictionless slides** of any curved or straight shape starting at the same vertical height $h$, notice that mass $m$ cancels completely in $m g h = \\frac{1}{2} m v^2$:
$$v = \\sqrt{2 g h}$$
Thus both a heavy adult and a light child sliding down different smooth ramps from identical vertical height $h$ reach the bottom with the **exact same speed $\\sqrt{2gh}$**!
[/DERIVATION]

[RESULT]
$$E = K + U = \\frac{1}{2} m v^2 + m g h = \\text{constant} \\qquad \\implies \\qquad v_{\\text{bottom}} = \\sqrt{2 g h}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-not-5',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'derivations',
    title: 'Note 3.5: Power — Rate of Doing Work',
    sourceBadge: 'NCERT Exploration Ch 7 • Core Theory',
    pyqTag: 'CBSE High-Yield • Work vs Power Trap',
    content: `[STATEMENT]
Two cranes or two students climbing stairs can perform the **same total work** lifting identical weights to a roof—yet the faster one finishes in less time and therefore delivers **higher power**.

**Power ($P$)** is the **rate of doing work** (or rate of energy transfer):
$$P = \\frac{W}{t} = \\frac{\\Delta E}{t}$$

1. **SI Unit of Power:** The **watt** (symbol **$\\text{W}$**), named after James Watt:
   $$1\\text{ watt} = 1\\text{ joule per second} \\quad (1\\text{ W} = 1\\text{ J s}^{-1})$$
   - Larger practical unit: **$1\\text{ kilowatt (kW)} = 1000\\text{ W}$**.
2. **Steady-Speed Power Formula ($P = F \\cdot v$):** When a constant force $F$ moves an object at steady speed $v = s/t$:
   $$P = \\frac{F \\cdot s}{t} = F \\cdot v$$
[/STATEMENT]

[DERIVATION]
**Common Mistake:** Students often say *"hoisting a flag twice as fast requires twice as much work."* **Incorrect!** Raising the same flag (or climbing the same vertical height $h$ cleanly) always requires the **exact same work ($W = m g h$)** whether done in $30\\text{ s}$ or $15\\text{ s}$. What doubles when speed doubles is the **Power ($P = W/t$)** because the same work is completed in half the time!
[/DERIVATION]

[RESULT]
$$P = \\frac{W}{t} = \\frac{\\Delta E}{t} \\qquad \\Big| \\qquad P = F\\,v \\quad (\\text{constant } v) \\qquad \\Big| \\qquad 1\\text{ W} = 1\\text{ J s}^{-1}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-not-6',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'derivations',
    title: 'Note 3.6: Simple Machines — Pulley, Inclined Plane & Lever',
    sourceBadge: 'NCERT Exploration Ch 7 • Mechanical Advantage',
    pyqTag: 'CBSE 3M/5M • Simple Machines',
    content: `[STATEMENT]
A **simple machine** is a mechanical device that makes tasks easier by changing the **magnitude** or the **direction** of the applied effort force.

- **Fundamental Golden Rule of Machines:** Simple machines **NEVER reduce the total work required**! Neglecting friction ($W_{\\text{in}} = W_{\\text{out}}$), lowering the required effort force *always* requires pulling or moving that effort over a **proportionally longer distance**.
- **Mechanical Advantage ($\\text{MA}$):** Ratio of Load overcome to Effort applied:
  $$\\text{MA} = \\frac{\\text{Load}}{\\text{Effort}}$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH3_SIMPLE_MACHINES]

### Comparison of the Three NCERT Simple Machines
| Simple Machine | Force–Distance / Balancing Principle | Ideal Mechanical Advantage ($\\text{MA}$) | Why It Helps in Daily Life |
| :--- | :--- | :--- | :--- |
| **Fixed Pulley** | Reverses upward pull into convenient downward pull ($s_{\\text{effort}} = h$) | $\\text{MA} = 1$ (Effort = Load ideally) | Uses body weight pulling downward to lift buckets/flags |
| **Inclined Plane (Ramp)** | $F' \\times L = m g h$ (longer gentle slope $L$ cuts force $F'$) | $\\text{MA} = \\frac{mg}{F'} = \\frac{L}{h} > 1$ | Pushes heavy barrels/wheelchairs up stairs with small push |
| **Lever (Beam + Fulcrum)** | Torque / turning balance: $F_1 \\times d_1 = F_2 \\times d_2$ | $\\text{MA} = \\frac{F_2}{F_1} = \\frac{d_1}{d_2}$ | Longer effort arm $d_1$ lifts heavy rocks ($F_2$) easily |

**Board Tip:** Watch how $F' \\cdot L = m g h$ directly proves work conservation on a frictionless ramp: pushing up along distance $L$ takes smaller effort $F' = mg(h/L)$, so $F' \\times L$ equals $mgh$—identical to direct vertical lifting! Real machines require slightly more input work due to friction ($W_{\\text{in}} > W_{\\text{out}}$).
[/DERIVATION]

[RESULT]
$$\\text{MA} = \\frac{\\text{Load}}{\\text{Effort}} \\qquad \\Big| \\qquad \\text{Ramp: } \\text{MA} = \\frac{L}{h} \\qquad \\Big| \\qquad \\text{Lever: } F_1 d_1 = F_2 d_2,\\ \\text{MA} = \\frac{d_1}{d_2}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 2: WORKED NCERT EXAMPLES & EXERCISES (3 Examples + 3 Exercises)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-3-ex-1',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'examples',
    title: 'Example 1 (Weightlifter Holding vs. Lifting Barbell — Fatigue vs. Mechanical Work)',
    sourceBadge: 'NCERT Exploration Ch 7 • Direct Concept',
    pyqTag: 'CBSE 2M • Zero Work Distinction',
    content: `[STATEMENT]
A weightlifter lifts a **$120\\text{ kg}$** barbell smoothly upward through a vertical height of **$2.0\\text{ m}$**, and then holds it completely motionless overhead for **$5.0\\text{ s}$** (take $g = 10\\text{ m s}^{-2}$). Calculate the **mechanical work done** on the barbell during:
1. The **$2.0\\text{ m}$ vertical lift**.
2. The **$5.0\\text{ s}$ stationary overhead hold**.
[/STATEMENT]

[DERIVATION]
1. **Force Required to Support/Lift Weight Steadily:**
   $$F = m g = 120 \\times 10 = 1200\\text{ N (upward)}$$
2. **Part 1 — Lifting by $s = 2.0\\text{ m}$ (Upward Force Along Upward Displacement):**
   $$W_1 = F \\times s = 1200 \\times 2.0 = +2400\\text{ J} = 2.4\\text{ kJ}$$
3. **Part 2 — Stationary Hold for $5.0\\text{ s}$ ($s = 0$):**
   Even though muscles tremble and burn chemical ATP inside body cells, displacement of the barbell is strictly **$s = 0$**:
   $$W_2 = 1200 \\times 0 = 0\\text{ J}$$
[/DERIVATION]

[RESULT]
$$W_{\\text{lift}} = 2400\\text{ J} \\qquad \\Big| \\qquad W_{\\text{hold}} = 0\\text{ J} \\text{ (since } s = 0\\text{)}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-ex-2',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'examples',
    title: 'Example 2 (Braking Car Work–Energy Theorem — Negative Work & Thermal Conversion)',
    sourceBadge: 'NCERT Exploration Ch 7 • Work–Energy Numerical',
    pyqTag: 'CBSE 3M • Kinetic Energy Loss',
    content: `[STATEMENT]
A car of mass **$1000\\text{ kg}$** is cruising along a level highway at **$35\\text{ m s}^{-1}$** when the driver applies brakes to bring the car safely to a complete stop ($v_f = 0$).
1. Calculate the car's **initial kinetic energy**.
2. Using the **Work–Energy Theorem**, find the **work done by the braking force**, and name the energy forms it transforms into.
[/STATEMENT]

[DERIVATION]
1. **Initial Kinetic Energy ($K_i$):**
   $$K_i = \\frac{1}{2} m u^2 = \\frac{1}{2} \\times 1000 \\times (35)^2 = 500 \\times 1225 = 612,500\\text{ J} = 612.5\\text{ kJ}$$
2. **Work Done by Brakes ($W = \\Delta K = K_f - K_i$):**
   Since the car stops ($K_f = 0$):
   $$W = 0 - 612,500 = -612,500\\text{ J} = -612.5\\text{ kJ}$$
   The negative sign shows the friction braking force acted **opposite to the car's forward displacement**.
3. **Energy Transformation:** Kinetic energy ($612.5\\text{ kJ}$) converts primarily into **thermal energy (heat)** in the brake pads/rotors and tires, plus minor **sound energy**.
[/DERIVATION]

[RESULT]
$$K_i = 612.5\\text{ kJ} \\qquad \\Big| \\qquad W_{\\text{brakes}} = -612.5\\text{ kJ} \\to \\text{Thermal + Sound Energy}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-ex-3',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'examples',
    title: 'Example 3 (Upward-Thrown Ball Under Gravity & Non-Conservative Air Drag)',
    sourceBadge: 'NCERT Exploration Ch 7 • Energy Balance',
    pyqTag: 'CBSE High-Yield • Air Resistance Work',
    content: `[STATEMENT]
A **$2\\text{ kg}$** ball is thrown vertically upward with initial speed **$20\\text{ m s}^{-1}$** ($g = 10\\text{ m s}^{-2}$). Due to air drag, it reaches a maximum height of **$19.4\\text{ m}$** instead of the ideal height.
1. Identify the sign of work done by gravity while the ball rises and while it falls.
2. Calculate the **exact work done by air resistance** during the upward climb.
[/STATEMENT]

[DERIVATION]
1. **Sign of Gravity's Work:**
   - *Going Up:* Gravity pulls downward while displacement is upward $\\implies$ **Negative work** ($W_g = -mgh$).
   - *Falling Down:* Gravity pulls downward along downward displacement $\\implies$ **Positive work** ($W_g = +mgh$).
2. **Initial Total Mechanical Energy at Ground ($h = 0$):**
   $$E_i = K_i + 0 = \\frac{1}{2} (2) (20)^2 = 400\\text{ J}$$
   *(Ideally without air drag, $2\\cdot 10 \\cdot H_{\\text{ideal}} = 400 \\implies H_{\\text{ideal}} = 20\\text{ m}$.)*
3. **Mechanical Energy at Peak Height ($h = 19.4\\text{ m}$, $v = 0$):**
   $$E_f = 0 + m g h = 2 \\times 10 \\times 19.4 = 388\\text{ J}$$
4. **Work Done by Air Resistance ($W_{\\text{air}} = E_f - E_i$):**
   $$W_{\\text{air}} = 388\\text{ J} - 400\\text{ J} = -12\\text{ J}$$
[/DERIVATION]

[RESULT]
$$\\text{Up: } W_g < 0,\\ \\text{Down: } W_g > 0 \\qquad \\Big| \\qquad W_{\\text{air drag}} = -12\\text{ J}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-exc-1',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'exercises',
    title: 'Exercise 1 (Smooth Slides Comparison — Path-Independence & Vertical Height)',
    sourceBadge: 'NCERT Ch 7 Exercise • Energy Conservation',
    pyqTag: 'CBSE 3M • Slide Shape Trap',
    content: `[STATEMENT]
In a water park with frictionless slides ($g = 10\\text{ m s}^{-2}$), Aditi (mass $40\\text{ kg}$) starts from rest down a **straight steep ramp** of vertical height **$5.0\\text{ m}$**, while Rohan (mass $60\\text{ kg}$) starts from rest down a **long curved spiral slide** of the **same vertical height $5.0\\text{ m}$**. A third slide drops **$7.2\\text{ m}$** vertically.
1. Compare Aditi's and Rohan's speeds at the bottom.
2. Find the speed at the bottom of the **$7.2\\text{ m}$** slide.
[/STATEMENT]

[DERIVATION]
1. **Why Mass and Curve Shape Cancel ($m g h = \\frac{1}{2} m v^2$):**
   Since friction is zero, no thermal energy is lost along either track:
   $$v = \\sqrt{2 g h}$$
   - Aditi ($h = 5.0\\text{ m}$): $v_A = \\sqrt{2 \\times 10 \\times 5.0} = \\sqrt{100} = 10\\text{ m s}^{-1}$.
   - Rohan ($h = 5.0\\text{ m}$): $v_R = \\sqrt{2 \\times 10 \\times 5.0} = 10\\text{ m s}^{-1}$.
   Both arrive at the **exact same speed ($10\\text{ m s}^{-1}$)** despite different masses and curved path length!
2. **Slide of Vertical Height $h_3 = 7.2\\text{ m}$:**
   $$v_3 = \\sqrt{2 \\times 10 \\times 7.2} = \\sqrt{144} = 12\\text{ m s}^{-1}$$
[/DERIVATION]

[RESULT]
$$v_{\\text{Aditi}} = v_{\\text{Rohan}} = 10\\text{ m s}^{-1} \\qquad \\Big| \\qquad v_{7.2\\text{ m slide}} = 12\\text{ m s}^{-1}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-exc-2',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'exercises',
    title: 'Exercise 2 (Flagpole Pulley Hoisting — Doubling Speed vs. Work & Power)',
    sourceBadge: 'NCERT Ch 7 Exercise • Power Calculation',
    pyqTag: 'CBSE 3M • Work vs Power Comparison',
    content: `[STATEMENT]
Using a fixed flagpole pulley ($g = 10\\text{ m s}^{-2}$), a student hoists a **$15\\text{ kg}$** ceremonial banner steadily through a vertical height of **$12\\text{ m}$** in **$30\\text{ s}$**. Later, a second student hoists the identical banner up the same $12\\text{ m}$ pole at **twice the speed** (in $15\\text{ s}$). Calculate and compare:
1. Mechanical **work done** in both trials.
2. Average **power developed** in both trials.
[/STATEMENT]

[DERIVATION]
1. **Work Done Lifting $15\\text{ kg}$ by $h = 12\\text{ m}$:**
   $$W = m g h = 15 \\times 10 \\times 12 = 1800\\text{ J}$$
   Because both mass and vertical height stay identical, **Trial 1 and Trial 2 require the exact same work ($1800\\text{ J}$)**.
2. **Power Developed ($P = W/t$):**
   - *Trial 1 ($t_1 = 30\\text{ s}$):*
     $$P_1 = \\frac{1800}{30} = 60\\text{ W}$$
   - *Trial 2 ($t_2 = 15\\text{ s}$, doubled speed):*
     $$P_2 = \\frac{1800}{15} = 120\\text{ W}$$
   Doubling hoisting speed cuts time in half and **doubles power ($120\\text{ W} = 2 P_1$)**.
[/DERIVATION]

[RESULT]
$$W_1 = W_2 = 1800\\text{ J} \\qquad \\Big| \\qquad P_1 = 60\\text{ W},\\quad P_2 = 120\\text{ W}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-exc-3',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'exercises',
    title: 'Exercise 3 (Seesaw Lever Balance & Inclined Ramp Mechanical Advantage)',
    sourceBadge: 'NCERT Ch 7 Exercise • Simple Machines',
    pyqTag: 'CBSE High-Yield • Lever & Ramp',
    content: `[STATEMENT]
Solve both NCERT machine applications ($g = 10\\text{ m s}^{-2}$):
1. **Seesaw Lever:** An adult of mass **$2m$** sits **$1.5\\text{ m}$** from the central pivot. How far from the pivot must a child of mass **$m$** sit on the opposite side to balance the seesaw?
2. **Inclined Ramp:** A smooth **$4.0\\text{ m}$** long wooden plank leads up onto a truck bed **$1.0\\text{ m}$** high. Find the **Mechanical Advantage (MA)** and steady push effort $F'$ needed to slide an **$80\\text{ kg}$** box up the ramp.
[/STATEMENT]

[DERIVATION]
1. **Seesaw Balance ($F_1 d_1 = F_2 d_2$):**
   With forces proportional to weights ($m g$ and $2 m g$):
   $$(m g)\\,d_{\\text{child}} = (2 m g)(1.5\\text{ m}) \\implies d_{\\text{child}} = 2 \\times 1.5 = 3.0\\text{ m}$$
   Notice half the weight needs **twice the lever arm** ($d_{\\text{child}} = 2\\,d_{\\text{adult}}$)!
2. **Inclined Ramp ($L = 4.0\\text{ m},\\ h = 1.0\\text{ m},\\ mg = 800\\text{ N}$):**
   $$\\text{MA} = \\frac{L}{h} = \\frac{4.0}{1.0} = 4$$
   Required push effort along ramp:
   $$F' = \\frac{\\text{Load}}{\\text{MA}} = \\frac{800\\text{ N}}{4} = 200\\text{ N}$$
   *(Check total work: $W_{\\text{ramp}} = 200 \\times 4 = 800\\text{ J} = m g h$, same as direct lift!)*
[/DERIVATION]

[RESULT]
$$d_{\\text{child}} = 3.0\\text{ m} \\qquad \\Big| \\qquad \\text{Ramp MA} = 4,\\quad F' = 200\\text{ N}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 3: 10 HIGH-YIELD CBQs (Assertion-Reason, Case Study, Graph, Found.)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-3-cbq-1',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason: Simple Machines Reduce Effort, Never Total Work)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • Work Conservation',
    content: `[STATEMENT]
**Assertion (A):** A long gentle inclined ramp reduces the force needed to raise a heavy crate onto a platform, but it does **not** reduce the minimum work required.

**Reason (R):** For an ideal frictionless machine, input effort multiplied by distance along the ramp equals the load weight multiplied by vertical height ($F'\\,L = m g h$).

Choose the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) A is false, R is true.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Step-by-Step Machine Verification</summary>

1. Making a ramp $4\\times$ longer than its vertical height ($L = 4h$) drops effort force to $\\frac{1}{4}mg$, making pushing vastly easier on human muscles.
2. Yet you push over distance $4h$, so total work stays $W = (\\frac{1}{4}mg)(4h) = mgh$ (and even slightly more if friction acts!).
3. Thus **A** and **R** are both true, and **R** correctly explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-2',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason: Carrying Luggage Overhead on a Level Platform)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • F ⊥ s Zero Work',
    content: `[STATEMENT]
**Assertion (A):** A railway porter carrying a $25\\text{ kg}$ suitcase on their head while walking $50\\text{ m}$ along a flat level platform feels tired, yet does **zero gravitational work** on the suitcase.

**Reason (R):** Gravity acts vertically downward while the displacement of the suitcase is strictly horizontal ($F_g \\perp s$), so the component of gravity along displacement is zero.

Choose the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) Both A and R are false.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Vector Direction Check</summary>

1. Gravity pulls strictly downward ($-y$) and steady holding force points upward ($+y$), while displacement along the level platform is horizontal ($+x$).
2. Neither vertical force accelerates or shifts the suitcase vertically ($\\Delta h = 0 \\implies W = 0$), even though body muscles expend internal chemical energy maintaining posture!
3. Both **A** and **R** are true, and **R** is the exact reason for **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-3',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 3 (Case Study: Roller-Coaster Track Barriers & Energy Bar Reading)',
    sourceBadge: 'CBSE Class IX • Case-Study (4M)',
    pyqTag: 'Case Study • Accessible Peak U ≤ E',
    content: `[STATEMENT]
A **$2\\text{ kg}$** frictionless roller-coaster cart is released from rest at the top of Hill A at height **$30\\text{ m}$** ($g = 10\\text{ m s}^{-2}$). Downstream lie Valley B at **$h_B = 10\\text{ m}$** and Peak C at **$h_C = 36\\text{ m}$**.

1. What is the cart's **total mechanical energy ($E_{\\text{total}}$)**?
2. Find the cart's **kinetic energy and speed** while passing through Valley B ($h_B = 10\\text{ m}$).
3. Can the cart climb over Peak C ($h_C = 36\\text{ m}$)? Justify using energy comparison ($U_C$ vs. $E_{\\text{total}}$).
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Roller-Coaster Energy Analysis</summary>

1. **Total Mechanical Energy at Launch Hill A ($v_A = 0,\\ h_A = 30\\text{ m}$):**
   $$E_{\\text{total}} = m g h_A = 2 \\times 10 \\times 30 = 600\\text{ J}$$
2. **At Valley B ($h_B = 10\\text{ m}$):**
   $$U_B = m g h_B = 2 \\times 10 \\times 10 = 200\\text{ J}$$
   $$K_B = E_{\\text{total}} - U_B = 600 - 200 = 400\\text{ J}$$
   $$\\frac{1}{2}(2)v_B^2 = 400 \\implies v_B = \\sqrt{400} = 20\\text{ m s}^{-1}$$
3. **Can It Reach Peak C ($h_C = 36\\text{ m}$)?**
   Required gravitational PE at Peak C:
   $$U_C = 2 \\times 10 \\times 36 = 720\\text{ J} > E_{\\text{total}} (600\\text{ J})$$
   Since kinetic energy cannot be negative ($K_C = 600 - 720 = -120\\text{ J}$ impossible!), the cart stops at $h = 30\\text{ m}$ and rolls back—Peak C is **inaccessible** without extra work!
</details>
[/DERIVATION]

[RESULT]
$$E_{\\text{total}} = 600\\text{ J},\\quad v_B = 20\\text{ m s}^{-1} \\qquad \\Big| \\qquad \\text{Cannot reach Peak C (} U_C = 720\\text{ J} > 600\\text{ J)}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-4',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 4 (Graph CBQ: Variable Force Work From Force–Displacement $F\\text{–}x$ Area)',
    sourceBadge: 'CBSE Class IX • Graph CBQ | JEE Foundation',
    pyqTag: 'Graph Area • Work = ∫F dx',
    content: `[STATEMENT]
A **$4\\text{ kg}$** block initially at rest is pushed along a smooth horizontal rail by a varying forward force $F(x)$:
- From $x = 0$ to $x = 6\\text{ m}$, $F$ stays constant at **$10\\text{ N}$**.
- From $x = 6\\text{ m}$ to $x = 10\\text{ m}$, $F$ increases linearly from **$10\\text{ N}$** up to **$20\\text{ N}$**.

Calculate total **work done** over the $10\\text{ m}$ displacement and find the block's **final speed** at $x = 10\\text{ m}$.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand F–x Area Calculation</summary>

Total work equals the sum of geometric areas under the $F\\text{–}x$ graph:
1. **Rectangle ($x = 0 \\to 6\\text{ m}$):**
   $$W_1 = \\text{base} \\times \\text{height} = 6 \\times 10 = 60\\text{ J}$$
2. **Trapezium ($x = 6 \\to 10\\text{ m}$, parallel sides $10\\text{ N}$ & $20\\text{ N}$, width $4\\text{ m}$):**
   $$W_2 = \\frac{1}{2}(10 + 20) \\times 4 = 15 \\times 4 = 60\\text{ J}$$
3. **Total Work & Final Speed ($W_{\\text{total}} = K_f$):**
   $$W_{\\text{total}} = 60 + 60 = 120\\text{ J}$$
   $$\\frac{1}{2}(4)v^2 = 120 \\implies 2v^2 = 120 \\implies v = \\sqrt{60} \\approx 7.75\\text{ m s}^{-1}$$
</details>
[/DERIVATION]

[RESULT]
$$W_{\\text{total}} = 120\\text{ J} \\qquad \\Big| \\qquad v_f = \\sqrt{60} \\approx 7.75\\text{ m s}^{-1}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-5',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 5 (Graph CBQ: Extracting Mass From a Linear $K$ vs. $v^2$ Plot)',
    sourceBadge: 'CBSE Class IX • Graph Interpretation',
    pyqTag: 'Graph Slope • K vs v²',
    content: `[STATEMENT]
A student plots **Kinetic Energy ($K$)** on the vertical axis against **square of speed ($v^2$)** on the horizontal axis for a moving lab glider, obtaining a straight line passing through $(0, 0)$ and $(16\\text{ m}^2\\text{ s}^{-2},\\ 24\\text{ J})$. What is the **mass ($m$)** of the glider?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Graph Slope Derivation</summary>

1. Rewrite $K = \\left(\\frac{1}{2}m\\right) v^2$ in straight-line form $y = (\\text{slope})\\,x$:
   $$\\text{Slope of } K\\text{–}v^2 \\text{ graph} = \\frac{1}{2}m$$
2. Compute slope from origin $(0,0)$ to $(16, 24)$:
   $$\\text{Slope} = \\frac{24\\text{ J}}{16\\text{ m}^2\\text{ s}^{-2}} = 1.5\\text{ kg}$$
3. Solve for mass:
   $$\\frac{1}{2}m = 1.5\\text{ kg} \\implies m = 3.0\\text{ kg}$$
</details>
[/DERIVATION]

[RESULT]
$$m = 2 \\times \\text{Slope} = 2 \\times 1.5 = 3.0\\text{ kg}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-6',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 6 (Foundation Trap: Momentum–Kinetic Energy Relation & Recoil Gun vs. Bullet)',
    sourceBadge: 'JEE/NEET Foundation • K = p² / 2m',
    pyqTag: 'Foundation Ratio • KE vs Momentum',
    content: `[STATEMENT]
A light bullet ($m = 20\\text{ g}$) and a heavy rifle ($M = 4\\text{ kg}$) fly apart after firing with **equal momentum magnitudes ($p_b = p_r$)**. Compare:
1. By what factor does a car's **kinetic energy** change if its **momentum** is doubled?
2. Which carries greater kinetic energy after firing—the bullet or the rifle—and in what ratio $K_b : K_r$?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Momentum–KE Formula Proof</summary>

Since $p = m v$, multiply top and bottom of $K = \\frac{1}{2}mv^2$ by $m$:
$$K = \\frac{m^2 v^2}{2m} = \\frac{p^2}{2m}$$
1. For fixed mass $m$, doubling momentum ($p \\to 2p$) increases KE by **$2^2 = 4\\times$**!
2. At **equal momentum ($p_b = p_r$)**, $K \\propto \\frac{1}{m}$, so the **much lighter bullet carries vastly more kinetic energy**:
   $$\\frac{K_b}{K_r} = \\frac{M}{m} = \\frac{4\\text{ kg}}{0.02\\text{ kg}} = 200 : 1$$
</details>
[/DERIVATION]

[RESULT]
$$2p \\implies 4K \\qquad \\Big| \\qquad K_{\\text{bullet}} : K_{\\text{rifle}} = 200 : 1$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-7',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 7 (Friction Loss on a Rough Playground Slide — Work Done by Friction)',
    sourceBadge: 'CBSE Class IX • Numerical Energy Loss',
    pyqTag: 'CBSE High-Yield • Real vs Ideal Energy',
    content: `[STATEMENT]
A child of mass **$30\\text{ kg}$** starts from rest at the top of a rough playground slide of vertical height **$4.5\\text{ m}$** ($g = 10\\text{ m s}^{-2}$) and reaches the bottom at **$6.0\\text{ m s}^{-1}$**. How much **mechanical energy was converted into heat** by friction along the slide?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Energy Loss Calculation</summary>

1. **Initial Mechanical Energy at Top ($v_i = 0$):**
   $$E_i = U_i = m g h = 30 \\times 10 \\times 4.5 = 1350\\text{ J}$$
2. **Final Mechanical Energy at Bottom ($h_f = 0$):**
   $$E_f = K_f = \\frac{1}{2} (30) (6.0)^2 = 15 \\times 36 = 540\\text{ J}$$
3. **Energy Lost to Friction Heating ($\\Delta E_{\\text{heat}} = E_i - E_f$):**
   $$E_{\\text{heat}} = 1350 - 540 = 810\\text{ J} \\quad (W_{\\text{friction}} = -810\\text{ J})$$
</details>
[/DERIVATION]

[RESULT]
$$\\text{Thermal Loss} = 810\\text{ J} \\quad (W_{\\text{friction}} = -810\\text{ J})$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-8',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 8 (Crowbar Lever — Effort-Arm Mechanical Advantage & Travel Distance Trade-Off)',
    sourceBadge: 'CBSE Class IX • Simple Machines Numerical',
    pyqTag: 'Simple Machines • MA & Distance',
    content: `[STATEMENT]
A worker uses a rigid steel crowbar as a lever to lift a heavy garden boulder weighing **$900\\text{ N}$** placed **$0.25\\text{ m}$** from the fulcrum rock. If the worker presses downward at the opposite end **$1.50\\text{ m}$** from the fulcrum:
1. Find the **Mechanical Advantage (MA)** and minimum downward **effort force ($F_1$)**.
2. If the boulder lifts vertically by **$0.10\\text{ m}$**, how far downward must the worker's hands push the effort end?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Lever MA & Distance Trade-Off</summary>

1. **Mechanical Advantage & Effort Force:**
   $$\\text{MA} = \\frac{d_1}{d_2} = \\frac{1.50}{0.25} = 6$$
   $$F_1 = \\frac{\\text{Load}}{\\text{MA}} = \\frac{900}{6} = 150\\text{ N}$$
2. **Distance Trade-Off (Similar Triangles / Work Conservation $W_{\\text{in}} = W_{\\text{out}}$):**
   $$F_1 \\, s_{\\text{effort}} = F_2 \\, s_{\\text{load}} \\implies 150 \\cdot s_{\\text{effort}} = 900 \\times 0.10 \\implies s_{\\text{effort}} = 0.60\\text{ m}$$
   Notice $\\frac{1}{6}$ the force requires **$6\\times$ the push distance**!
</details>
[/DERIVATION]

[RESULT]
$$\\text{MA} = 6,\\quad F_1 = 150\\text{ N} \\qquad \\Big| \\qquad s_{\\text{effort}} = 0.60\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-9',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 9 (Variable Ramp Length Comparison — Comparing MA, Effort Force & Work)',
    sourceBadge: 'CBSE Class IX • Analytical Ramp CBQ',
    pyqTag: 'Inclined Plane • Design Comparison',
    content: `[STATEMENT]
Two smooth wooden ramps raise a **$60\\text{ kg}$** wheelchair ($g = 10\\text{ m s}^{-2}$) up a **$1.5\\text{ m}$** doorway step:
- **Ramp A (Short Steep Ramp):** Length $L_A = 3.0\\text{ m}$.
- **Ramp B (Gentle Wheelchair Ramp):** Length $L_B = 6.0\\text{ m}$.

Compare their **Mechanical Advantages**, required **effort forces**, and **minimum work done**.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Ramp Comparison</summary>

Load weight $= 60 \\times 10 = 600\\text{ N}$; vertical rise $= 1.5\\text{ m}$:
1. **Ramp A ($L_A = 3.0\\text{ m}$):**
   $$\\text{MA}_A = \\frac{3.0}{1.5} = 2 \\implies F'_A = \\frac{600}{2} = 300\\text{ N}, \\qquad W_A = 300 \\times 3.0 = 900\\text{ J}$$
2. **Ramp B ($L_B = 6.0\\text{ m}$):**
   $$\\text{MA}_B = \\frac{6.0}{1.5} = 4 \\implies F'_B = \\frac{600}{4} = 150\\text{ N}, \\qquad W_B = 150 \\times 6.0 = 900\\text{ J}$$
   Doubling ramp length **doubles MA** and **halves pushing effort** ($300\\text{ N} \\to 150\\text{ N}$), while work stays **$900\\text{ J}$**!
</details>
[/DERIVATION]

[RESULT]
$$\\text{Ramp A: } \\text{MA}=2,\\ F'=300\\text{ N} \\qquad \\Big| \\qquad \\text{Ramp B: } \\text{MA}=4,\\ F'=150\\text{ N} \\quad (W=900\\text{ J both})$$
[/RESULT]`,
  },

  {
    id: 'ix-3-cbq-10',
    classLevel: 'IX',
    chapterNum: 3,
    category: 'competitive',
    title: 'CBQ 10 (Water Pump Motor Power Rating — Lifting Tank Supply Per Minute)',
    sourceBadge: 'CBSE Class IX • Multi-Step Applied Power',
    pyqTag: 'Foundation Applied • Watt & Kilowatt',
    content: `[STATEMENT]
An electric pump on a building ground floor lifts **$1200\\text{ kg}$** of water every **minute ($60\\text{ s}$)** into a rooftop tank **$15\\text{ m}$** higher ($g = 10\\text{ m s}^{-2}$). Calculate:
1. Useful mechanical **work done per minute**.
2. Useful **output power** of the motor in **watts ($\\text{W}$)** and **kilowatts ($\\text{kW}$)**.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Motor Power Derivation</summary>

1. **Gravitational Potential Gain (Work Done Per $60\\text{ s}$):**
   $$W = m g h = 1200 \\times 10 \\times 15 = 180,000\\text{ J} = 180\\text{ kJ}$$
2. **Motor Power ($t = 1\\text{ min} = 60\\text{ s}$ — always convert minutes to seconds!):**
   $$P = \\frac{W}{t} = \\frac{180,000\\text{ J}}{60\\text{ s}} = 3000\\text{ W} = 3.0\\text{ kW}$$
</details>
[/DERIVATION]

[RESULT]
$$W_{\\text{1 min}} = 180\\text{ kJ} \\qquad \\Big| \\qquad P = 3000\\text{ W} = 3.0\\text{ kW}$$
[/RESULT]`,
  },
];
