import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH4_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch4-laws-of-motion';

export const CLASS11_CH4_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH4_IMPULSE_FT: {
    caption:
      'Figure 4.1: Impulse as area under Force–Time curve ($J = \\int F\\,dt = \\Delta p$). Extending collision duration $\\Delta t$ dramatically lowers peak impact force $F_{\\max}$ for the exact same momentum change (catching a ball / airbags).',
    svg: `
      <svg viewBox="0 0 660 270" class="w-full h-auto max-w-[660px] mx-auto select-none" role="img" aria-label="Comparison of sharp high-peak force pulse versus cushioned wide force pulse having equal impulse area">
        <defs>
          <marker id="xi11-c4-imp-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
          <linearGradient id="xi11-c4-sharp" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.06" />
          </linearGradient>
          <linearGradient id="xi11-c4-cushion" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.06" />
          </linearGradient>
        </defs>

        <rect width="660" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="330" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Impulse–Momentum Principle: Same Area Δp, Lower Peak Force</text>

        <!-- Axes -->
        <line x1="76" y1="215" x2="600" y2="215" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c4-imp-ax)" />
        <line x1="76" y1="215" x2="76" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c4-imp-ax)" />
        <text x="610" y="219" fill="#0f172a" font-size="11.5" font-weight="700" font-style="italic">t</text>
        <text x="76" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-style="italic">F(t)</text>

        <!-- Sharp High-Force Impact Pulse (Area = J) -->
        <path d="M 118 215 C 142 215, 148 56, 162 56 C 176 56, 182 215, 206 215 Z" fill="url(#xi11-c4-sharp)" stroke="#e11d48" stroke-width="2.8" />
        <line x1="76" y1="56" x2="162" y2="56" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.2" />
        <text x="68" y="60" text-anchor="end" fill="#be123c" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">F_high</text>
        <rect x="94" y="88" width="144" height="36" rx="8" fill="#fff1f2" stroke="#fb7185" />
        <text x="166" y="103" text-anchor="middle" fill="#9f1239" font-size="10.5" font-weight="800">Stiff Catch / Hard Floor</text>
        <text x="166" y="117" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="600">Tiny Δt₁ ⇒ Large F_avg</text>

        <!-- Cushioned Wide-Base Impact Pulse (Same Area = J) -->
        <path d="M 278 215 C 325 215, 345 142, 422 142 C 499 142, 519 215, 566 215 Z" fill="url(#xi11-c4-cushion)" stroke="#0891b2" stroke-width="2.8" />
        <line x1="76" y1="142" x2="422" y2="142" stroke="#0891b2" stroke-dasharray="4 3" stroke-width="1.2" />
        <text x="68" y="146" text-anchor="end" fill="#0e7490" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">F_safe</text>
        <rect x="332" y="160" width="180" height="38" rx="8" fill="#ecfeff" stroke="#22d3ee" />
        <text x="422" y="176" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="800">Drawing Hands Back / Airbag</text>
        <text x="422" y="190" text-anchor="middle" fill="#0e7490" font-size="9.8" font-weight="600">Large Δt₂ ⇒ Small Safe Force</text>

        <!-- Bottom Area Equation Pills -->
        <text x="162" y="234" text-anchor="middle" fill="#be123c" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Δt₁ (short)</text>
        <text x="422" y="234" text-anchor="middle" fill="#0e7490" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Δt₂ (extended)</text>
        <rect x="132" y="242" width="396" height="20" rx="6" fill="#eef2ff" stroke="#818cf8" />
        <text x="330" y="256" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Area₁ = Area₂ = J = Δp   ⇒   F_avg = Δp / Δt</text>
      </svg>
    `,
  },

  XI11_CH4_ATWOOD_FBD: {
    caption:
      'Figure 4.2: Connected Atwood pulley ($m_2 > m_1$) and isolated Free-Body Diagrams — breaking internal tension $T$ cleanly yields $a = \\frac{m_2 - m_1}{m_1 + m_2}g$ and $T = \\frac{2m_1 m_2}{m_1 + m_2}g$.',
    svg: `
      <svg viewBox="0 0 680 280" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Atwood pulley system and isolated free body diagrams for two blocks">
        <defs>
          <marker id="xi11-c4-at-t" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0891b2" />
          </marker>
          <marker id="xi11-c4-at-mg" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
          <marker id="xi11-c4-at-a" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#059669" />
          </marker>
        </defs>

        <rect width="680" height="280" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

        <!-- LEFT: PHYSICAL PULLEY SYSTEM -->
        <rect x="14" y="14" width="236" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="132" y="34" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ATWOOD PULLEY SYSTEM</text>

        <!-- Ceiling Support -->
        <line x1="72" y1="48" x2="192" y2="48" stroke="#334155" stroke-width="4" stroke-linecap="round" />
        <line x1="132" y1="48" x2="132" y2="82" stroke="#475569" stroke-width="2.5" />
        <!-- Pulley Wheel -->
        <circle cx="132" cy="82" r="24" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
        <circle cx="132" cy="82" r="4.5" fill="#1e293b" />
        <text x="164" y="64" fill="#0e7490" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">Hook: 2T</text>

        <!-- Left String + m1 -->
        <line x1="108" y1="82" x2="108" y2="178" stroke="#0891b2" stroke-width="2.2" />
        <rect x="86" y="178" width="44" height="36" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
        <text x="108" y="201" text-anchor="middle" fill="#312e81" font-size="12.5" font-weight="800">m₁</text>
        <line x1="74" y1="205" x2="74" y2="176" stroke="#059669" stroke-width="2.2" marker-end="url(#xi11-c4-at-a)" />
        <text x="64" y="194" text-anchor="end" fill="#065f46" font-size="11" font-weight="700">a↑</text>

        <!-- Right String + m2 -->
        <line x1="156" y1="82" x2="156" y2="194" stroke="#0891b2" stroke-width="2.2" />
        <rect x="131" y="194" width="50" height="44" rx="6" fill="#cffafe" stroke="#0891b2" stroke-width="2" />
        <text x="156" y="221" text-anchor="middle" fill="#155e75" font-size="12.5" font-weight="800">m₂</text>
        <line x1="194" y1="198" x2="194" y2="232" stroke="#059669" stroke-width="2.2" marker-end="url(#xi11-c4-at-a)" />
        <text x="204" y="218" fill="#065f46" font-size="11" font-weight="700">a↓</text>

        <!-- RIGHT: TWO ISOLATED FBDS -->
        <rect x="266" y="14" width="400" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="466" y="34" text-anchor="middle" fill="#155e75" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ISOLATED FREE-BODY DIAGRAMS (m₂ &gt; m₁)</text>

        <!-- FBD 1: m1 -->
        <rect x="284" y="48" width="174" height="156" rx="10" fill="#f8fafc" stroke="#c7d2fe" />
        <line x1="362" y1="112" x2="362" y2="68" stroke="#0891b2" stroke-width="2.6" marker-end="url(#xi11-c4-at-t)" />
        <text x="372" y="79" fill="#0e7490" font-size="11.5" font-weight="800">T</text>
        <rect x="342" y="112" width="40" height="30" rx="5" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8" />
        <text x="362" y="132" text-anchor="middle" fill="#312e81" font-size="12" font-weight="800">m₁</text>
        <line x1="362" y1="142" x2="362" y2="178" stroke="#475569" stroke-width="2.4" marker-end="url(#xi11-c4-at-mg)" />
        <text x="372" y="172" fill="#334155" font-size="11" font-weight="700">m₁g</text>
        <line x1="320" y1="138" x2="320" y2="104" stroke="#059669" stroke-width="2.2" marker-end="url(#xi11-c4-at-a)" />
        <text x="312" y="122" text-anchor="end" fill="#065f46" font-size="10.5" font-weight="700">a↑</text>
        <text x="371" y="196" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">T − m₁g = m₁a</text>

        <!-- FBD 2: m2 -->
        <rect x="474" y="48" width="174" height="156" rx="10" fill="#f8fafc" stroke="#a5f3fc" />
        <line x1="552" y1="108" x2="552" y2="72" stroke="#0891b2" stroke-width="2.6" marker-end="url(#xi11-c4-at-t)" />
        <text x="562" y="83" fill="#0e7490" font-size="11.5" font-weight="800">T</text>
        <rect x="530" y="108" width="44" height="34" rx="5" fill="#cffafe" stroke="#0891b2" stroke-width="1.8" />
        <text x="552" y="130" text-anchor="middle" fill="#155e75" font-size="12" font-weight="800">m₂</text>
        <line x1="552" y1="142" x2="552" y2="184" stroke="#475569" stroke-width="2.6" marker-end="url(#xi11-c4-at-mg)" />
        <text x="562" y="176" fill="#334155" font-size="11" font-weight="700">m₂g</text>
        <line x1="510" y1="106" x2="510" y2="144" stroke="#059669" stroke-width="2.2" marker-end="url(#xi11-c4-at-a)" />
        <text x="502" y="128" text-anchor="end" fill="#065f46" font-size="10.5" font-weight="700">a↓</text>
        <text x="561" y="196" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">m₂g − T = m₂a</text>

        <!-- Result Bar -->
        <rect x="284" y="216" width="364" height="38" rx="8" fill="#ecfdf5" stroke="#10b981" />
        <text x="466" y="239" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">a = (m₂−m₁)g / (m₁+m₂)   •   T = 2m₁m₂g / (m₁+m₂)</text>
      </svg>
    `,
  },

  XI11_CH4_BANKED_FBD: {
    caption:
      'Figure 4.3: Free-Body Diagram of a vehicle negotiating a banked circular turn (angle $\\theta$) at high speed ($v > v_0$). Horizontal inward components $N\\sin\\theta + f_s\\cos\\theta$ supply centripetal force $mv^2/R$.',
    svg: `
      <svg viewBox="0 0 660 320" class="w-full h-auto max-w-[660px] mx-auto select-none" role="img" aria-label="Banked circular road free body diagram showing resolved normal and friction force components">
        <defs>
          <marker id="xi11-c4-bnk-n" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#0891b2" />
          </marker>
          <marker id="xi11-c4-bnk-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#e11d48" />
          </marker>
          <marker id="xi11-c4-bnk-g" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#475569" />
          </marker>
          <marker id="xi11-c4-bnk-c" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#059669" />
          </marker>
        </defs>

        <rect width="660" height="320" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="330" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Banked Circular Curve FBD (Radius R Inward to Left)</text>

        <!-- Road Wedge (angle ~24 deg) -->
        <polygon points="100,260 540,260 540,66" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />
        <path d="M 162 260 A 62 62 0 0 0 156 235" fill="none" stroke="#4f46e5" stroke-width="2" />
        <text x="172" y="251" fill="#312e81" font-size="12" font-weight="800">θ</text>

        <!-- Horizontal Reference Line through Car CM(345, 134) -->
        <line x1="120" y1="134" x2="430" y2="134" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.4" />
        <line x1="345" y1="36" x2="345" y2="275" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.4" />
        <text x="116" y="138" text-anchor="end" fill="#065f46" font-size="11" font-weight="800">To Centre C ←</text>

        <!-- Tilted Car Box at (345, 134) -->
        <g transform="translate(345, 134) rotate(-24)">
          <rect x="-34" y="-14" width="68" height="28" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2" />
          <text x="0" y="4" text-anchor="middle" fill="#312e81" font-size="11" font-weight="800">Car (m)</text>
        </g>

        <!-- Normal Force N (perpendicular to ramp, upper-left direction (-24 deg from vertical)) -->
        <line x1="345" y1="134" x2="305" y2="45" stroke="#0891b2" stroke-width="3" marker-end="url(#xi11-c4-bnk-n)" />
        <text x="295" y="47" text-anchor="end" fill="#0e7490" font-size="13" font-weight="800" font-style="italic">N</text>

        <!-- Resolved N cos θ (vertical up) and N sin θ (inward left) -->
        <line x1="345" y1="134" x2="345" y2="52" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#xi11-c4-bnk-n)" />
        <text x="355" y="64" fill="#0369a1" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">N cosθ</text>
        <line x1="345" y1="134" x2="262" y2="134" stroke="#059669" stroke-width="2.4" marker-end="url(#xi11-c4-bnk-c)" />
        <text x="255" y="124" text-anchor="end" fill="#065f46" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">N sinθ</text>
        <text x="331" y="96" text-anchor="end" fill="#4f46e5" font-size="10.5" font-weight="700">θ</text>

        <!-- Static Friction fs down the incline (for v > v0) -->
        <line x1="345" y1="152" x2="255" y2="192" stroke="#e11d48" stroke-width="2.8" marker-end="url(#xi11-c4-bnk-f)" />
        <text x="248" y="188" text-anchor="end" fill="#be123c" font-size="12" font-weight="800" font-style="italic">f_s</text>
        <!-- f_s horizontal inward component -->
        <line x1="345" y1="152" x2="265" y2="152" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#xi11-c4-bnk-f)" />
        <text x="262" y="166" text-anchor="end" fill="#be123c" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">f_s cosθ</text>

        <!-- Weight mg downward + fs sin θ note -->
        <line x1="345" y1="134" x2="345" y2="232" stroke="#475569" stroke-width="2.8" marker-end="url(#xi11-c4-bnk-g)" />
        <text x="355" y="218" fill="#1e293b" font-size="12" font-weight="800">mg (+ f_s sinθ)</text>

        <!-- Governing Equations Footer Box -->
        <rect x="42" y="274" width="576" height="36" rx="9" fill="#eef2ff" stroke="#818cf8" />
        <text x="330" y="296" text-anchor="middle" fill="#312e81" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">N cosθ = mg + f_s sinθ     |     N sinθ + f_s cosθ = mv² / R</text>
      </svg>
    `,
  },
};

export const CLASS11_CH4_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-4-not-1',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'derivations',
    title: "4.1 Aristotle's Fallacy, Galileo's Law of Inertia & Newton's First Law",
    sourceBadge: 'NCERT Ch 4 §4.1–4.4',
    pyqTag: "NCERT Ch 4 • Inertia & Newton's 1st Law",
    content: `
[STATEMENT]
What keeps a body moving? Ancient Greek thinker Aristotle assumed *"an external force is always required to keep a body in uniform motion."* Why did Aristotle arrive at this false conclusion? Because in everyday life on Earth, invisible opposing forces like **friction** and air drag bring sliding objects to rest — hiding the true natural law!
[\/STATEMENT]

[DERIVATION]
### 1. Galileo's Double Inclined-Plane Thought Experiment
Galileo observed that a ball rolling down a smooth inclined plane speeds up, rolling up slows down, and along a horizontal plane it travels farther the smoother the track becomes. On an **idealized frictionless double-incline**, a ball released from height $h$ climbs back to the exact same vertical height $h$ regardless of the upward slope angle.
* Reducing the second slope's angle toward **$0^\\circ$ (flat horizontal)** forces the ball to roll **forever at constant velocity** in a vain attempt to regain height $h$!
* Thus: **No net force is needed to sustain uniform straight-line velocity — force is needed only to change velocity (or overcome friction).**

### 2. Newton's First Law of Motion (Law of Inertia)
> Every body continues to be in its state of rest or of uniform motion in a straight line unless compelled by some external unbalanced force to act otherwise.

* **Dual Meaning of Newton's First Law:**
  1. Gives the **qualitative definition of Force** (the push/pull that alters rest or uniform velocity).
  2. Defines **Inertial Frames of Reference** — frames in which free particles ($\\vec{F}_{\\text{net}} = \\vec{0}$) move with zero acceleration ($\\vec{a} = \\vec{0}$).
* **Mass as Quantitative Measure of Inertia:** Heavier objects resist changes in state far more strongly than lighter ones (e.g., kicking a stone vs kicking a football).

| Type of Inertia | Physical Meaning | Classic Textbook Illustrations |
| :--- | :--- | :--- |
| **Inertia of Rest** | Resistance to starting motion from rest | Passenger jerks backward when bus starts suddenly; dust flies off a beaten carpet. |
| **Inertia of Motion** | Resistance to stopping/changing speed | Passenger pitches forward when train brakes; athlete takes a running jump. |
| **Inertia of Direction** | Resistance to turning away from a straight tangent | Passengers sway outward during a sharp turn; mud tangentially flies off spinning tyres. |
[\/DERIVATION]

[RESULT]
$$\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\iff \\vec{a} = \\vec{0} \\quad (\\text{Uniform velocity in an Inertial Frame})$$

**Key Takeaway:** An object moving at **constant velocity** on Earth (such as a car cruising at $60\\text{ km h}^{-1}$ on a flat straight highway) experiences **zero net force** — engine propulsion merely balances opposing friction and air drag!
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-not-2',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'derivations',
    title: "4.2 Linear Momentum, Newton's Second Law & Impulse",
    sourceBadge: 'NCERT Ch 4 §4.5',
    pyqTag: "NCERT Ch 4 • F = dp/dt & Impulse",
    content: `
[STATEMENT]
Moving a heavy truck requires a far stronger push than moving a bicycle at the same speed, while a fast bullet carries far greater impact than a slow pebble of the same mass. Thus Newton combined mass and velocity into **Linear Momentum**:
$$\\vec{p} = m\\vec{v} \\qquad (\\text{Vector quantity, SI unit: } \\text{kg}\\cdot\\text{m s}^{-1} = \\text{N}\\cdot\\text{s}, \\; [M^1 L^1 T^{-1}])$$

**Newton's Second Law:** The time rate of change of momentum of a body is directly proportional to the applied external net force and takes place in the direction in which the force acts:
$$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = \\frac{d(m\\vec{v})}{dt} = m\\vec{a} \\quad (\\text{when mass } m \\text{ is constant})$$
[\/STATEMENT]

[DERIVATION]
### 1. Local Point-to-Point Character of Newton's 2nd Law
Newton's Second Law is strictly **local in time and space**: acceleration $\\vec{a}(t)$ at instant $t$ depends **solely** on the net external force acting **at that exact instant $t$** — the particle carries zero memory of past forces! (For instance, once a stone leaves a speeding train window, horizontal acceleration immediately drops to zero and gravity governs vertical acceleration $g$ downward.)

### 2. Impulse ($\\vec{J}$) & Force–Time ($F\\text{–}t$) Area Law
When a large force acts for a short collision duration $\\Delta t = t_2 - t_1$ (bat hitting ball, car bumper crash, bullet striking wall):
$$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\,\\Delta t = \\vec{p}_2 - \\vec{p}_1 = \\Delta\\vec{p}$$
* **Impulse ($\\vec{J}$):** Product of average force and time duration = **Total Change in Linear Momentum** = **Area under the $F\\text{–}t$ graph** (SI unit: $\\text{N}\\cdot\\text{s} = \\text{kg m s}^{-1}$).

[DIAGRAM:XI11_CH4_IMPULSE_FT]

### 3. Why Cricketers Draw Hands Backward & Cars Use Airbags
For bringing a ball of mass $m$ from velocity $v$ to $0$, momentum change $\\Delta p = mv$ is fixed. Pulling hands back (or deploying an airbag) stretches collision time $\\Delta t$:
$$F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t} \\implies \\text{Larger } \\Delta t \\implies \\text{Smaller peak force } F_{\\text{avg}} \\; (\\text{preventing injury!})$$
[\/DERIVATION]

[RESULT]
$$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a} \\qquad \\vec{J} = \\int_{t_1}^{t_2}\\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\Delta t = \\Delta\\vec{p}$$

**Board Tip:** In vector form, $\\vec{F} = \\frac{d\\vec{p}}{dt}$ splits cleanly along three Cartesian axes ($F_x = ma_x, F_y = ma_y, F_z = ma_z$) AND holds identically even for **curved 2D/3D paths**! Note that **$1\\text{ N} = 1\\text{ kg}\\cdot\\text{m s}^{-2}$** comes directly from Newton's 2nd Law.
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-not-3',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'derivations',
    title: "4.3 Newton's Third Law & Conservation of Linear Momentum",
    sourceBadge: 'NCERT Ch 4 §4.6–4.7',
    pyqTag: "NCERT Ch 4 • Third Law & Momentum Conservation",
    content: `
[STATEMENT]
**Newton's Third Law of Motion:** To every action, there is always an equal and opposite reaction:
$$\\vec{F}_{AB} = -\\vec{F}_{BA}$$
Crucially, action $\\vec{F}_{AB}$ (force on $A$ by $B$) and reaction $\\vec{F}_{BA}$ (force on $B$ by $A$) arise **simultaneously** (neither is cause nor delayed effect) and act on **two DIFFERENT bodies** — therefore they **NEVER cancel each other** in the Free-Body Diagram of a single body!
[\/STATEMENT]

[DERIVATION]
### 1. Deriving Conservation of Linear Momentum (2nd + 3rd Laws)
Consider two isolated colliding bodies $A$ and $B$ experiencing zero net external force ($\\vec{F}_{\\text{ext}} = \\vec{0}$) during mutual interaction time $\\Delta t$:
* Impulse on body $A$ by body $B$: $\\vec{F}_{AB}\\,\\Delta t = \\vec{p}_A' - \\vec{p}_A$
* Impulse on body $B$ by body $A$: $\\vec{F}_{BA}\\,\\Delta t = \\vec{p}_B' - \\vec{p}_B$
* By Newton's Third Law, $\\vec{F}_{AB} = -\\vec{F}_{BA} \\implies \\vec{F}_{AB}\\Delta t + \\vec{F}_{BA}\\Delta t = \\vec{0}$:
  $$(\\vec{p}_A' - \\vec{p}_A) + (\\vec{p}_B' - \\vec{p}_B) = \\vec{0} \\implies \\mathbf{\\vec{p}_A' + \\vec{p}_B' = \\vec{p}_A + \\vec{p}_B}$$

**Law of Conservation of Linear Momentum:** When net external force on an isolated system is zero ($\\vec{F}_{\\text{ext}} = \\vec{0}$), total linear momentum of the system remains conserved in **both magnitude and direction**.

<details class="flux-derivation-box" id="deriv-ch4-momentum-conservation">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Conservation of Linear Momentum)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 198" class="flux-deriv-svg" role="img" aria-label="Three-stage horizontal collision diagram showing momenta p1 and p2 before collision, equal and opposite forces F12 and F21 during contact delta t, and p1 prime p2 prime after collision">
<defs>
<marker id="deriv-ch4-mom-arrow-p" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch4-mom-arrow-f1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch4-mom-arrow-f2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-amber-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="186" rx="12" class="ds-bg" stroke-width="1.4" />
<rect x="16" y="16" width="160" height="142" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="190" y="16" width="160" height="142" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="364" y="16" width="160" height="142" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="96" y="34" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">1. BEFORE COLLISION</text>
<text x="270" y="34" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-rose-f">2. DURING CONTACT (Δt)</text>
<text x="444" y="34" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-emerald-f">3. AFTER COLLISION</text>
<circle cx="52" cy="96" r="18" class="ds-block" stroke-width="2" />
<text x="52" y="100" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="3" font-size="8.5">1</tspan></text>
<line x1="72" y1="96" x2="104" y2="96" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch4-mom-arrow-p)" />
<text x="87" y="84" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f">p<tspan dy="3" font-size="8.5">1</tspan></text>
<circle cx="132" cy="96" r="15" class="ds-block" stroke-width="2" />
<text x="132" y="100" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="3" font-size="8.5">2</tspan></text>
<line x1="149" y1="96" x2="169" y2="96" class="ds-sky-s" stroke-width="2.2" marker-end="url(#deriv-ch4-mom-arrow-p)" />
<text x="159" y="84" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f">p<tspan dy="3" font-size="8.5">2</tspan></text>
<circle cx="253" cy="96" r="18" class="ds-block" stroke-width="2" />
<text x="253" y="100" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="3" font-size="8.5">1</tspan></text>
<circle cx="286" cy="96" r="15" class="ds-block" stroke-width="2" />
<text x="286" y="100" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="3" font-size="8.5">2</tspan></text>
<line x1="252" y1="68" x2="206" y2="68" class="ds-rose-s" stroke-width="2.5" marker-end="url(#deriv-ch4-mom-arrow-f1)" />
<text x="228" y="59" text-anchor="middle" font-size="11" font-weight="800" class="ds-rose-f">F<tspan dy="3" font-size="8">12</tspan></text>
<line x1="288" y1="68" x2="334" y2="68" class="ds-amber-s" stroke-width="2.5" marker-end="url(#deriv-ch4-mom-arrow-f2)" />
<text x="312" y="59" text-anchor="middle" font-size="11" font-weight="800" class="ds-amber-f">F<tspan dy="3" font-size="8">21</tspan></text>
<text x="270" y="138" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-rose-f">F<tspan dy="2.5" font-size="8">12</tspan><tspan dy="-2.5"> = −F</tspan><tspan dy="2.5" font-size="8">21</tspan></text>
<circle cx="398" cy="96" r="18" class="ds-block" stroke-width="2" />
<text x="398" y="100" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="3" font-size="8.5">1</tspan></text>
<line x1="418" y1="96" x2="442" y2="96" class="ds-sky-s" stroke-width="2.2" marker-end="url(#deriv-ch4-mom-arrow-p)" />
<text x="430" y="84" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f">p<tspan dy="3" font-size="8.5">1</tspan><tspan dy="-3">′</tspan></text>
<circle cx="472" cy="96" r="15" class="ds-block" stroke-width="2" />
<text x="472" y="100" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">m<tspan dy="3" font-size="8.5">2</tspan></text>
<line x1="489" y1="96" x2="517" y2="96" class="ds-sky-s" stroke-width="2.5" marker-end="url(#deriv-ch4-mom-arrow-p)" />
<text x="502" y="84" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f">p<tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3">′</tspan></text>
<text x="270" y="179" text-anchor="middle" font-size="11" font-weight="800" class="ds-emerald-f">Isolated System (F<tspan dy="2.5" font-size="8">ext</tspan><tspan dy="-2.5"> = 0)  ⇒  p</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5">′ + p</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5">′ = p</tspan><tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> + p</tspan><tspan dy="2.5" font-size="8">2</tspan></text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>System setup:</strong> Consider two isolated interacting bodies $m_1$ and $m_2$ colliding for a short contact time $\\Delta t$ with zero net external force ($\\vec{F}_{\\text{ext}} = \\vec{0}$). Let initial momenta be $\\vec{p}_1, \\vec{p}_2$ and post-collision momenta be $\\vec{p}_1', \\vec{p}_2'$.</li>
<li><strong>Apply Newton's 2nd Law (Impulse–Momentum Theorem) to each body:</strong>
$$\\text{On } m_1: \\quad \\vec{F}_{12}\\Delta t = \\vec{p}_1' - \\vec{p}_1 \\qquad\\qquad \\text{On } m_2: \\quad \\vec{F}_{21}\\Delta t = \\vec{p}_2' - \\vec{p}_2$$
<span class="flux-deriv-note">(where $\\vec{F}_{12}$ is force on $m_1$ by $m_2$, and $\\vec{F}_{21}$ is force on $m_2$ by $m_1$).</span></li>
<li><strong>Apply Newton's 3rd Law during collision contact:</strong> Mutual internal forces are equal and opposite:
$$\\vec{F}_{12} = -\\vec{F}_{21}$$</li>
<li><strong>Multiply both sides by equal interaction duration $\\Delta t$:</strong>
$$\\vec{F}_{12}\\Delta t = -\\vec{F}_{21}\\Delta t$$</li>
<li><strong>Substitute the impulse expressions from Step 2:</strong>
$$\\vec{p}_1' - \\vec{p}_1 = -(\\vec{p}_2' - \\vec{p}_2)$$</li>
<li><strong>Distribute the minus sign across the right bracket:</strong>
$$\\vec{p}_1' - \\vec{p}_1 = -\\vec{p}_2' + \\vec{p}_2$$</li>
<li><strong>Rearrange final momenta to LHS and initial momenta to RHS:</strong>
$$\\vec{p}_1' + \\vec{p}_2' = \\vec{p}_1 + \\vec{p}_2 \\implies \\vec{P}_{\\text{final}} = \\vec{P}_{\\text{initial}}$$</li>
</ol>
</div>
</details>

### 2. Core Applications: Recoil of a Gun & Exploding Shell
* **Gun Recoil:** Initially gun ($M_g$) + bullet ($m_b$) sit at rest ($\\vec{p}_{\\text{initial}} = \\vec{0}$). Firing shoots the bullet forward at $\\vec{v}_b$:
  $$M_g\\vec{v}_g + m_b\\vec{v}_b = \\vec{0} \\implies \\mathbf{\\vec{v}_g = -\\frac{m_b}{M_g}\\vec{v}_b}$$
  (Minus sign proves backward recoil; heavier rifle keeps recoil speed $v_g$ comfortably small.)
* **Exploding Bomb / Shell:** Internal chemical explosion forces cancel in internal pairs $\\implies \\sum \\vec{p}_{\\text{fragments}} = \\vec{p}_{\\text{shell}}$ immediately after detonation!
[\/DERIVATION]

[RESULT]
$$\\vec{F}_{AB} = -\\vec{F}_{BA} \\qquad \\vec{F}_{\\text{ext}} = \\vec{0} \\implies \\vec{P}_{\\text{total}} = \\sum \\vec{p}_i = \\text{constant}$$

**Common Mistake:** Thinking *"Since action equals reaction, the cart and horse cancel forces and nothing can accelerate."* Remember: only forces **acting ON the cart** determine the cart's acceleration — the pull on the horse by the cart acts on the *horse*, NOT on the cart!
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-not-4',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'derivations',
    title: '4.4 Equilibrium of a Particle, Common Forces & Free-Body Diagrams',
    sourceBadge: 'NCERT Ch 4 §4.8–4.9',
    pyqTag: 'NCERT Ch 4 • FBDs, Equilibrium & Lift Apparent Weight',
    content: `
[STATEMENT]
A particle is in **translational equilibrium** when the vector sum of all external forces acting on it vanishes:
$$\\sum \\vec{F} = \\vec{0} \\iff \\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum F_z = 0$$
For **three concurrent coplanar forces** $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0}$, they form a closed vector triangle (expressed neatly by **Lami's Theorem**: $\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$).
[\/STATEMENT]

[DERIVATION]
### 1. Four Everyday Mechanical Forces in Free-Body Diagrams
| Contact / Field Force | Direction & Action Rule | Mathematical Law |
| :--- | :--- | :---: |
| **Gravitational Weight ($\\vec{W}$)** | Vertically downward toward Earth's centre. | $W = m\\,g$ |
| **Normal Reaction ($\\vec{N}$)** | Perpendicular **away** from contact surface into the body. | Solved from $\\sum F_\\perp = m a_\\perp$ |
| **String Tension ($\\vec{T}$)** | Always **pulls along** the string away from the body (uniform in a massless string over a frictionless pulley). | $T$ equal on both sides of ideal pulley |
| **Ideal Spring Force ($\\vec{F}_s$)** | Restoring force opposite to extension/compression $x$. | $F_s = -k\\,x$ |

### 2. Apparent Weight of a Passenger Inside a Moving Lift
Let a person of mass $m$ stand on a weighing scale reading normal force $N$:
| Elevator State of Motion | Equation of Motion ($+y$ Upward) | Apparent Weight $N$ | Scale Feel |
| :--- | :---: | :---: | :--- |
| Rest OR Constant Velocity ($a = 0$) | $N - mg = 0$ | $N = mg$ | Normal weight |
| Accelerating **Upward** ($+a$) | $N - mg = ma$ | **$N = m(g + a)$** | Feels heavier |
| Accelerating **Downward** ($a < g$) | $mg - N = ma$ | **$N = m(g - a)$** | Feels lighter |
| **Free Fall** ($a = g$ cable snapped) | $mg - N = mg$ | **$N = 0$** | Complete weightlessness! |

### 3. Connected Atwood Pulley Machine (Isolated FBDs)
[DIAGRAM:XI11_CH4_ATWOOD_FBD]
Adding the two isolated FBD equations ($T - m_1 g = m_1 a$ and $m_2 g - T = m_2 a$) eliminates internal tension $T$ instantaneously:
$$\\mathbf{a = \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)g} \\qquad \\mathbf{T = \\left(\\frac{2m_1 m_2}{m_1 + m_2}\\right)g} \\qquad \\text{Hook Load } = 2T$$
[\/DERIVATION]

[RESULT]
$$\\sum F_x = 0, \\; \\sum F_y = 0 \\qquad N_{\\text{lift}} = m(g \\pm a) \\qquad a_{\\text{Atwood}} = \\frac{m_2 - m_1}{m_1 + m_2}g$$

**Board Tip:** When drawing an **FBD**, draw **ONLY external forces acting ON that chosen body** (never include forces the body exerts on others, and never draw $ma$ as a separate force vector—$ma$ is the *result* $\\sum F$, not a push/pull!).
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-not-5',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'derivations',
    title: '4.5 Friction — Static, Limiting, Kinetic, Rolling & Angles of Friction / Repose',
    sourceBadge: 'NCERT Ch 4 §4.9 (Friction)',
    pyqTag: 'NCERT Ch 4 • Interactive Friction & FBD Lab',
    content: `
[STATEMENT]
**Friction** is the tangential contact force parallel to the surface that opposes **impending or actual relative sliding motion** between two surfaces in contact (note: friction does *not* oppose all motion — static friction is actually what pushes your shoe forward while walking and drives car tyres!).
[\/STATEMENT]

[DERIVATION]
### 1. Three Friction Regimes & Empirical Laws
1. **Static Friction ($f_s$):** Exists when surfaces are at relative rest under an applied push $F_{\\text{app}}$. Static friction is a **self-adjusting force** — it grows strictly equal to $F_{\\text{app}}$ up to a maximum **Limiting Friction** threshold:
   $$\\mathbf{f_s \\le f_{s,\\max} = \\mu_s\\,N}$$
2. **Kinetic Friction ($f_k$):** Once sliding starts ($F_{\\text{app}} > f_{s,\\max}$), friction drops slightly and remains nearly constant (independent of contact area and moderate speed):
   $$\\mathbf{f_k = \\mu_k\\,N} \\qquad (\\text{where } \\mu_k < \\mu_s \\text{ typically})$$
3. **Rolling Friction ($\\mu_r \\ll \\mu_k$):** When a wheel rolls smoothly without skidding, microscopic deformation creates negligible resistance compared with sliding — explaining why ball bearings and wheels revolutionized transport.

### 2. Angle of Friction ($\\lambda$) vs Angle of Repose ($\\theta_r$)
* **Angle of Friction ($\\lambda$):** Angle between resultant contact force $\\vec{R} = \\vec{N} + \\vec{f}_{s,\\max}$ and Normal $N$:
  $$\\tan\\lambda = \\frac{f_{s,\\max}}{N} = \\frac{\\mu_s N}{N} = \\mathbf{\\mu_s}$$
* **Angle of Repose ($\\theta_r$):** Maximum tilt angle of a rough incline before a resting block just starts sliding downward ($mg\\sin\\theta_r = f_{s,\\max}$ while $N = mg\\cos\\theta_r$):
  $$mg\\sin\\theta_r = \\mu_s(mg\\cos\\theta_r) \\implies \\mathbf{\\tan\\theta_r = \\mu_s} \\implies \\mathbf{\\theta_r = \\lambda}$$

<details class="flux-derivation-box" id="deriv-ch4-angle-of-repose">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Angle of Repose α = Angle of Friction λ)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 500 272" class="flux-deriv-svg" role="img" aria-label="Free body diagram of a block on a rough inclined plane at angle alpha showing weight mg, dashed components mg cos alpha and mg sin alpha, normal N, and limiting static friction f_s,max">
<defs>
<marker id="deriv-ch4-repose-arrow-mg" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch4-repose-arrow-n" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch4-repose-arrow-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch4-repose-arrow-comp" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-amber-f" /></marker>
</defs>
<rect x="6" y="6" width="488" height="260" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="250" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Block at Verge of Sliding Down Rough Incline (Angle α)</text>
<polygon points="76.7,245 415,245 415,65.1" class="ds-wedge" stroke-width="1.8" />
<line x1="50" y1="245" x2="450" y2="245" class="ds-axis" stroke-width="1.8" />
<path d="M 118.7 245 A 42 42 0 0 0 113.8 225.3" fill="none" class="ds-ink-s" stroke-width="1.6" />
<text x="128" y="238" font-size="12" font-weight="800" font-style="italic" class="ds-ink">α</text>
<g transform="rotate(-28 235 145)">
<rect x="208" y="131" width="54" height="28" rx="5" class="ds-block" stroke-width="2" />
</g>
<polyline points="248.6,153.6 244.9,146.5 237.8,150.3" fill="none" class="ds-axis" stroke-width="1.3" />
<line x1="235" y1="145" x2="268.2" y2="207.5" class="ds-amber-s" stroke-width="2.1" stroke-dasharray="4 3" marker-end="url(#deriv-ch4-repose-arrow-comp)" />
<line x1="235" y1="145" x2="203.2" y2="162" class="ds-amber-s" stroke-width="2.1" stroke-dasharray="4 3" marker-end="url(#deriv-ch4-repose-arrow-comp)" />
<line x1="235" y1="231" x2="270.6" y2="212" class="ds-grid" stroke-width="1.2" stroke-dasharray="3 3" />
<line x1="235" y1="231" x2="199.4" y2="164" class="ds-grid" stroke-width="1.2" stroke-dasharray="3 3" />
<path d="M 235 189 A 44 44 0 0 0 255.7 183.8" fill="none" class="ds-rose-s" stroke-width="1.6" />
<text x="246" y="199" text-anchor="middle" font-size="11.5" font-weight="800" font-style="italic" class="ds-rose-f ds-label">α</text>
<line x1="235" y1="145" x2="235" y2="225" class="ds-rose-s" stroke-width="2.8" marker-end="url(#deriv-ch4-repose-arrow-mg)" />
<line x1="235" y1="145" x2="202" y2="83" class="ds-sky-s" stroke-width="2.8" marker-end="url(#deriv-ch4-repose-arrow-n)" />
<line x1="235" y1="145" x2="288" y2="117" class="ds-emerald-s" stroke-width="2.8" marker-end="url(#deriv-ch4-repose-arrow-f)" />
<circle cx="235" cy="145" r="3.6" class="ds-ink" />
<text x="195" y="75" text-anchor="end" font-size="12" font-weight="800" class="ds-sky-f ds-label">N (Normal)</text>
<text x="282" y="100" text-anchor="start" font-size="11.5" font-weight="800" class="ds-emerald-f ds-label">f<tspan dy="2.5" font-size="8.5">s,max</tspan><tspan dy="-2.5"> = μ</tspan><tspan dy="2.5" font-size="8.5">s</tspan><tspan dy="-2.5"> N</tspan></text>
<text x="235" y="242" text-anchor="middle" font-size="12" font-weight="800" class="ds-rose-f ds-label">mg</text>
<text x="278" y="218" text-anchor="start" font-size="11" font-weight="800" class="ds-amber-f ds-label">mg cos α</text>
<text x="193" y="170" text-anchor="end" font-size="11" font-weight="800" class="ds-amber-f ds-label">mg sin α</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Define Angle of Repose ($\\alpha$):</strong> Slowly tilt a rough incline until a resting block of mass $m$ is just on the verge of sliding downward. This critical tilt angle is the angle of repose $\\alpha$ <span class="flux-deriv-note">(also written $\\theta_r$).</span></li>
<li><strong>Resolve weight $mg$ relative to the incline plane:</strong> Because normal $N$ is perpendicular to the plane and $mg$ is perpendicular to the horizontal base, the angle between $mg$ and the inward normal equals $\\alpha$:
$$W_\\perp = mg\\cos\\alpha \\; (\\perp \\text{ into plane}), \\qquad W_\\parallel = mg\\sin\\alpha \\; (\\parallel \\text{ down plane})$$</li>
<li><strong>Equate forces perpendicular to the incline ($\\sum F_\\perp = 0$):</strong>
$$N - mg\\cos\\alpha = 0 \\implies N = mg\\cos\\alpha$$</li>
<li><strong>Equate forces parallel to the incline at the verge of sliding ($\\sum F_\\parallel = 0$):</strong>
$$f_{s,\\max} - mg\\sin\\alpha = 0 \\implies f_{s,\\max} = mg\\sin\\alpha$$</li>
<li><strong>Substitute limiting static friction law $f_{s,\\max} = \\mu_s N$ together with $N = mg\\cos\\alpha$:</strong>
$$\\mu_s(mg\\cos\\alpha) = mg\\sin\\alpha$$</li>
<li><strong>Cancel $mg$ from both sides and divide by $\\cos\\alpha$:</strong>
$$\\mu_s = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha$$</li>
<li><strong>Equate with the Angle of Friction ($\\lambda$):</strong> Since $\\lambda$ is the angle between resultant contact reaction $\\vec{R} = \\vec{N} + \\vec{f}_{s,\\max}$ and normal $\\vec{N}$, $\\tan\\lambda = \\dfrac{f_{s,\\max}}{N} = \\dfrac{\\mu_s N}{N} = \\mu_s$. Comparing both gives:
$$\\tan\\alpha = \\tan\\lambda = \\mu_s \\implies \\alpha = \\lambda$$</li>
</ol>
</div>
</details>

### 3. Why Pulling a Lawn Roller Is Easier Than Pushing It
Applying force $F$ at angle $\\theta$ to the horizontal changes the Normal reaction $N$:
* **Pushing downward at $\\theta$:** Vertical force presses roller into turf $\\implies N_{\\text{push}} = mg + F\\sin\\theta$ (larger $N \\implies$ larger friction!).
* **Pulling upward at $\\theta$:** Vertical force lifts roller slightly $\\implies N_{\\text{pull}} = mg - F\\sin\\theta$ (smaller $N \\implies$ smaller friction!).
[\/DERIVATION]

[RESULT]
$$f_s \\le \\mu_s N \\qquad f_k = \\mu_k N \\; (\\mu_k < \\mu_s) \\qquad \\tan\\theta_r = \\tan\\lambda = \\mu_s \\qquad N_{\\text{pull}} < N_{\\text{push}}$$

**Common Mistake:** Setting **$f_s = \\mu_s N$ automatically** on every stationary block! False! $\\mu_s N$ is only the *maximum breaking ceiling*; if the driving pull (or $mg\\sin\\theta$) is smaller than $\\mu_s N$, actual static friction strictly equals the driving force ($f_s = F_{\\text{drive}}$). Test this live in Tab 1 above by tilting $\\theta$ past $\\theta_r$!
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-not-6',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'derivations',
    title: '4.6 Circular Motion Dynamics — Level Road & Banked Road',
    sourceBadge: 'NCERT Ch 4 §4.10',
    pyqTag: 'NCERT Ch 4 §4.10 • Banked Curve Derivation (5-Mark)',
    content: `
[STATEMENT]
To keep a body of mass $m$ moving along a circular arc of radius $R$ at speed $v$, Newton's Second Law demands an inward radial centripetal force:
$$F_c = \\frac{mv^2}{R}$$
Notice that **$F_c$ is NOT a new fundamental force** — it is simply the inward radial component provided by Tension (whirled stone), Gravity (satellite orbit), or Static Friction + Normal Reaction (a turning car!).
[\/STATEMENT]

[DERIVATION]
### Case 1: Vehicle Turning on a Flat Level Circular Road
On a level road ($\\theta = 0$), Normal $N = mg$ balances vertical weight completely. Only **static friction $f_s$** points radially inward toward the curve centre:
$$\\frac{mv^2}{R} = f_s \\le \\mu_s N = \\mu_s mg \\implies \\mathbf{v_{\\max} = \\sqrt{\\mu_s R g}}$$
Notice **$v_{\\max}$ is completely independent of car mass $m$** (cars and trucks share the same skidding speed limit!).

### Case 2: Vehicle Negotiating a Banked Circular Road (Tilt Angle $\\theta$)
Raising the outer edge of the curve by angle $\\theta$ recruits a horizontal component of Normal Reaction $N\\sin\\theta$ to steer the car inward even with zero friction!

[DIAGRAM:XI11_CH4_BANKED_FBD]

For maximum speed $v_{\\max}$, static friction $f_{s,\\max} = \\mu_s N$ points **down along the incline** to prevent outward skidding:
1. **Vertical Equilibrium ($\\sum F_y = 0$):**
   $$N\\cos\\theta = mg + f_s\\sin\\theta = mg + \\mu_s N\\sin\\theta \\implies N(\\cos\\theta - \\mu_s\\sin\\theta) = mg$$
2. **Inward Centripetal Force ($\\sum F_r = mv^2/R$):**
   $$N\\sin\\theta + f_s\\cos\\theta = N(\\sin\\theta + \\mu_s\\cos\\theta) = \\frac{mv_{\\max}^2}{R}$$
3. **Divide Equation (2) by Equation (1)** (and divide numerator/denominator by $\\cos\\theta$):
   $$\\frac{v_{\\max}^2}{R g} = \\frac{\\sin\\theta + \\mu_s\\cos\\theta}{\\cos\\theta - \\mu_s\\sin\\theta} = \\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta} \\implies \\mathbf{v_{\\max} = \\sqrt{R g \\left(\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}}$$

* **Optimum Speed ($v_0$, Zero Friction / Zero Tyre Wear):** Set $\\mu_s = 0$ (or $f_s = 0$):
  $$\\mathbf{v_0 = \\sqrt{R\\,g\\tan\\theta}}$$
* **Minimum Safe Speed ($v_{\\min}$, when $\\tan\\theta > \\mu_s$):** Below $v_0$, friction flips **up the incline** to stop inward slipping:
  $$v_{\\min} = \\sqrt{R g \\left(\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}\\right)}$$

<details class="flux-derivation-box" id="deriv-ch4-banked-road">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Banked Road Maximum Speed $v_{\\max}$)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 288" class="flux-deriv-svg" role="img" aria-label="Free body diagram of a car negotiating a banked circular road at angle theta with friction f_s pointing down the slope, normal N, weight mg, and resolved horizontal and vertical components">
<defs>
<marker id="deriv-ch4-banked-arrow-cyan" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch4-banked-arrow-rose" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch4-banked-arrow-amber" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-amber-f" /></marker>
<marker id="deriv-ch4-banked-arrow-axis" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-axis-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="276" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="270" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Banked Curve FBD (Maximum Speed v<tspan dy="2.5" font-size="8.5">max</tspan><tspan dy="-2.5">, Friction Down Incline)</tspan></text>
<polygon points="102.2,248 450,248 450,85.8" class="ds-wedge" stroke-width="1.8" />
<line x1="22" y1="248" x2="495" y2="248" class="ds-axis" stroke-width="1.8" />
<path d="M 144.2 248 A 42 42 0 0 0 140.3 230.3" fill="none" class="ds-ink-s" stroke-width="1.6" />
<text x="155" y="241" font-size="12" font-weight="800" font-style="italic" class="ds-ink">θ</text>
<line x1="125" y1="145" x2="40" y2="145" class="ds-emerald-s" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#deriv-ch4-banked-arrow-axis)" />
<text x="72" y="132" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-emerald-f">← To Centre O</text>
<text x="72" y="160" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-muted">(F<tspan dy="2" font-size="8">c</tspan><tspan dy="-2"> = mv</tspan><tspan dy="-3" font-size="8">2</tspan><tspan dy="3">/R)</tspan></text>
<g transform="rotate(-25 290 145)">
<rect x="258" y="131" width="64" height="28" rx="6" class="ds-block" stroke-width="2" />
</g>
<line x1="290" y1="42" x2="290" y2="242" class="ds-grid" stroke-width="1.2" stroke-dasharray="3 4" />
<line x1="168" y1="145" x2="420" y2="145" class="ds-grid" stroke-width="1.2" stroke-dasharray="3 4" />
<line x1="290" y1="145" x2="290" y2="65" class="ds-sky-s" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#deriv-ch4-banked-arrow-cyan)" />
<line x1="290" y1="145" x2="256" y2="145" class="ds-sky-s" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#deriv-ch4-banked-arrow-cyan)" />
<line x1="250.3" y1="59.8" x2="290" y2="59.8" class="ds-grid" stroke-width="1.1" stroke-dasharray="2 3" />
<line x1="250.3" y1="59.8" x2="250.3" y2="145" class="ds-grid" stroke-width="1.1" stroke-dasharray="2 3" />
<line x1="290" y1="152" x2="236" y2="152" class="ds-amber-s" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#deriv-ch4-banked-arrow-amber)" />
<line x1="298" y1="145" x2="298" y2="176" class="ds-amber-s" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#deriv-ch4-banked-arrow-amber)" />
<line x1="290" y1="145" x2="252.8" y2="65.2" class="ds-sky-s" stroke-width="2.9" marker-end="url(#deriv-ch4-banked-arrow-cyan)" />
<line x1="290" y1="145" x2="290" y2="221" class="ds-rose-s" stroke-width="2.9" marker-end="url(#deriv-ch4-banked-arrow-rose)" />
<line x1="290" y1="145" x2="235.6" y2="170.4" class="ds-amber-s" stroke-width="2.9" marker-end="url(#deriv-ch4-banked-arrow-amber)" />
<path d="M 290 103 A 42 42 0 0 0 272.3 106.9" fill="none" class="ds-sky-s" stroke-width="1.5" />
<text x="278" y="96" text-anchor="middle" font-size="11" font-weight="800" font-style="italic" class="ds-sky-f ds-label">θ</text>
<path d="M 256 145 A 34 34 0 0 0 259.2 159.4" fill="none" class="ds-amber-s" stroke-width="1.5" />
<text x="249" y="162" text-anchor="end" font-size="10.5" font-weight="800" font-style="italic" class="ds-amber-f ds-label">θ</text>
<circle cx="290" cy="145" r="3.6" class="ds-ink" />
<text x="244" y="54" text-anchor="end" font-size="12.5" font-weight="800" class="ds-sky-f ds-label">N</text>
<text x="300" y="64" text-anchor="start" font-size="11" font-weight="800" class="ds-sky-f ds-label">N cos θ</text>
<text x="234" y="138" text-anchor="end" font-size="10.5" font-weight="800" class="ds-sky-f ds-label">N sin θ</text>
<text x="214" y="156" text-anchor="end" font-size="10.5" font-weight="800" class="ds-amber-f ds-label">f<tspan dy="2" font-size="8">s</tspan><tspan dy="-2"> cos θ</tspan></text>
<text x="224" y="182" text-anchor="end" font-size="12" font-weight="800" class="ds-amber-f ds-label">f<tspan dy="2.5" font-size="8.5">s</tspan></text>
<text x="307" y="177" text-anchor="start" font-size="10.5" font-weight="800" class="ds-amber-f ds-label">f<tspan dy="2" font-size="8">s</tspan><tspan dy="-2"> sin θ</tspan></text>
<text x="290" y="239" text-anchor="middle" font-size="12" font-weight="800" class="ds-rose-f ds-label">mg</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Identify forces at maximum speed $v_{\\max}$:</strong> As the car tends to skid outward/up the bank, limiting static friction $f_s = \\mu_s N$ acts <strong>down along the incline</strong>. Weight $mg$ acts straight downward, and Normal $N$ acts perpendicular to the slope.</li>
<li><strong>Resolve $N$ and $f_s$ along horizontal (radial inward) and vertical axes:</strong>
$$\\text{Vertical}: \\; N\\cos\\theta \\text{ (upward)}, \\quad mg + f_s\\sin\\theta \\text{ (downward)}$$
$$\\text{Horizontal (toward centre } O\\text{)}: \\; N\\sin\\theta + f_s\\cos\\theta$$</li>
<li><strong>Vertical equilibrium ($\\sum F_y = 0$, no vertical motion):</strong> Substitute $f_s = \\mu_s N$:
$$N\\cos\\theta = mg + f_s\\sin\\theta = mg + \\mu_s N\\sin\\theta$$
$$N\\cos\\theta - \\mu_s N\\sin\\theta = mg \\implies N(\\cos\\theta - \\mu_s\\sin\\theta) = mg \\qquad \\text{--- Eq. (1)}$$</li>
<li><strong>Horizontal circular balance ($\\sum F_r = \\frac{mv_{\\max}^2}{R}$):</strong> Substitute $f_s = \\mu_s N$:
$$N\\sin\\theta + f_s\\cos\\theta = \\frac{mv_{\\max}^2}{R} \\implies N(\\sin\\theta + \\mu_s\\cos\\theta) = \\frac{mv_{\\max}^2}{R} \\qquad \\text{--- Eq. (2)}$$</li>
<li><strong>Divide Equation (2) by Equation (1), cancelling common factors $N$ and $m$:</strong>
$$\\frac{\\cancel{N}(\\sin\\theta + \\mu_s\\cos\\theta)}{\\cancel{N}(\\cos\\theta - \\mu_s\\sin\\theta)} = \\frac{\\cancel{m}v_{\\max}^2 / R}{\\cancel{m}g} \\implies \\frac{\\sin\\theta + \\mu_s\\cos\\theta}{\\cos\\theta - \\mu_s\\sin\\theta} = \\frac{v_{\\max}^2}{R\\,g}$$</li>
<li><strong>Divide both numerator and denominator of the LHS by $\\cos\\theta$:</strong>
$$\\frac{\\dfrac{\\sin\\theta}{\\cos\\theta} + \\mu_s\\dfrac{\\cos\\theta}{\\cos\\theta}}{\\dfrac{\\cos\\theta}{\\cos\\theta} - \\mu_s\\dfrac{\\sin\\theta}{\\cos\\theta}} = \\frac{v_{\\max}^2}{R\\,g}$$</li>
<li><strong>Substitute $\\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$ and $\\dfrac{\\cos\\theta}{\\cos\\theta} = 1$:</strong>
$$\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta} = \\frac{v_{\\max}^2}{R\\,g}$$</li>
<li><strong>Solve for $v_{\\max}$ (assuming $\\mu_s\\tan\\theta < 1$):</strong>
$$v_{\\max} = \\sqrt{R\\,g\\left(\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}$$</li>
<li><strong>Verify both Special Cases directly:</strong>
<br>• <em>Frictionless Banked Road ($\\mu_s = 0$):</em> $v_0 = \\sqrt{Rg\\left(\\dfrac{0 + \\tan\\theta}{1 - 0}\\right)} = \\sqrt{R\\,g\\tan\\theta}$ <span class="flux-deriv-note">(optimum speed with zero tyre wear).</span>
<br>• <em>Flat Level Road ($\\theta = 0 \\implies \\tan 0 = 0$):</em> $v_{\\max} = \\sqrt{Rg\\left(\\dfrac{\\mu_s + 0}{1 - 0}\\right)} = \\sqrt{\\mu_s R\\,g}$.</li>
</ol>
</div>
</details>
[\/DERIVATION]

[RESULT]
$$v_{\\text{level},\\max} = \\sqrt{\\mu_s R g} \\qquad v_0 = \\sqrt{R g \\tan\\theta} \\qquad v_{\\max} = \\sqrt{R g \\left(\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}$$

**Key Takeaway:** Driving at exactly **$v_0 = \\sqrt{Rg\\tan\\theta}$** requires **$f_s = 0$** (zero lateral tyre friction wear!), whereas driving faster causes friction to point *down the bank* and driving slower causes friction to point *up the bank*!
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. SELECTED NCERT EXAMPLES & EXERCISES (6 Worked Problems)
     ========================================================================== */
  {
    id: 'xi-4-ex-1',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'examples',
    title: 'NCERT Example 4.4: Oblique Billiard Ball Collision & Impulse Ratio',
    sourceBadge: 'NCERT Example 4.4',
    pyqTag: 'NCERT Solved Example • Vector Impulse',
    content: `
[STATEMENT]
Two identical billiard balls strike a rigid vertical wall with the **same speed $u$**, one **normally ($0^\\circ$)** and the other at an **angle of $30^\\circ$ to the wall normal**, and rebound elastically without losing speed.
1. Determine the **direction** of the force exerted by the wall on each ball.
2. Find the **ratio of the magnitudes of impulses** imparted to the two balls by the wall.
[\/STATEMENT]

[DERIVATION]
Take $+x$ along the wall's outward normal (direction of rebound toward the room) and $+y$ parallel along the wall upward:

* **Case (a): Normal Collision ($0^\\circ$):**
  * Initial momentum: $p_{ix} = -m u$, $p_{iy} = 0$.
  * Final rebound momentum: $p_{fx} = +m u$, $p_{fy} = 0$.
  * Impulse on ball:
    $$J_{ax} = p_{fx} - p_{ix} = +mu - (-mu) = \\mathbf{2mu}, \\qquad J_{ay} = 0 \\implies |\\vec{J}_a| = 2mu$$

* **Case (b): Oblique Collision ($30^\\circ$ to normal):**
  * Initial momentum components: $p_{ix} = -m u\\cos 30^\\circ$, $p_{iy} = -m u\\sin 30^\\circ$.
  * Reflection flips normal component while parallel component is untouched: $p_{fx} = +m u\\cos 30^\\circ$, $p_{fy} = -m u\\sin 30^\\circ$.
  * Impulse components on ball:
    $$J_{bx} = +mu\\cos 30^\\circ - (-mu\\cos 30^\\circ) = 2mu\\cos 30^\\circ = \\sqrt{3}\\,mu, \\qquad J_{by} = 0$$
    $$|\\vec{J}_b| = \\sqrt{3}\\,mu$$

* **Ratio & Force Direction:**
  $$\\frac{|\\vec{J}_a|}{|\\vec{J}_b|} = \\frac{2mu}{\\sqrt{3}\\,mu} = \\mathbf{\\frac{2}{\\sqrt{3}} \\approx 1.15}$$
[\/DERIVATION]

[RESULT]
* **(1) Force Direction on Each Ball:** Strictly **perpendicular to the wall** (along $+x$ normal away from wall; reaction on wall is strictly inward along $-x$).
* **(2) Impulse Magnitude Ratio:** $\\mathbf{2 : \\sqrt{3}}$ ($\\approx 1.15$).
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-ex-2',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'examples',
    title: 'NCERT Example 4.6: Equilibrium of a Suspended 6 kg Mass Pulled by 50 N Horizontal Force',
    sourceBadge: 'NCERT Example 4.6',
    pyqTag: 'NCERT Solved Example • Particle Equilibrium',
    content: `
[STATEMENT]
A mass of **$m = 6\\text{ kg}$** is suspended by a rope of length $2\\text{ m}$ from a ceiling. A horizontal force **$F = 50\\text{ N}$** is applied at the midpoint $P$ of the rope. What is the **angle $\\theta$** the upper half of the rope makes with the vertical in equilibrium (take $g = 10\\text{ m s}^{-2}$; neglect rope mass)?
[\/STATEMENT]

[DERIVATION]
1. **Lower rope equilibrium (attached directly to $6\\text{ kg}$ mass):**
   Tension in the lower vertical segment balances weight completely:
   $$T_2 = m\\,g = 6 \\times 10 = 60\\text{ N}$$

2. **Point $P$ equilibrium (three concurrent forces: $T_1$ at angle $\\theta$, $F = 50\\text{ N}$ horizontal, $T_2 = 60\\text{ N}$ downward):**
   Resolve upper-segment tension $T_1$ vertically and horizontally:
   * Vertical balance: $T_1\\cos\\theta = T_2 = 60\\text{ N}$
   * Horizontal balance: $T_1\\sin\\theta = F = 50\\text{ N}$

3. **Divide horizontal by vertical equation:**
   $$\\tan\\theta = \\frac{50}{60} = \\frac{5}{6} \\approx 0.8333 \\implies \\theta = \\tan^{-1}(0.8333) \\approx \\mathbf{39.8^\\circ \\; (\\approx 40^\\circ)}$$
   Upper tension magnitude: $T_1 = \\sqrt{50^2 + 60^2} = \\sqrt{6100} \\approx \\mathbf{78.1\\text{ N}}$.
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\theta = \\tan^{-1}\\!\\left(\\frac{5}{6}\\right) \\approx 40^\\circ} \\qquad \\mathbf{T_1 \\approx 78.1\\text{ N}}, \\quad \\mathbf{T_2 = 60\\text{ N}}$$
Notice the $2\\text{ m}$ rope length is superfluous information — equilibrium angle depends strictly on forces ($F$ and $mg$)!
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-ex-3',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'examples',
    title: 'NCERT Exercise 4.13: Weighing-Scale Apparent Weight Readings in a Lift',
    sourceBadge: 'NCERT Ex 4.13',
    pyqTag: 'NCERT Exercise • Apparent Weight in Lift',
    content: `
[STATEMENT]
A man of mass **$70\\text{ kg}$** stands on a weighing scale inside a lift (take $g = 10\\text{ m s}^{-2}$). What is the **reading on the scale** (in $\\text{N}$ and $\\text{kg}$) if the lift moves:
* **(a)** Upward with a **uniform speed** of $10\\text{ m s}^{-1}$,
* **(b)** Downward with a uniform acceleration of **$5\\text{ m s}^{-2}$**,
* **(c)** Upward with a uniform acceleration of **$5\\text{ m s}^{-2}$**,
* **(d)** In **free fall** after the lift mechanism fails completely?
[\/STATEMENT]

[DERIVATION]
A weighing scale measures Normal reaction force $N$ exerted on the feet (reporting mass equivalent $N/g$):
* **(a) Uniform upward speed ($a = 0$):**
  $$N = m\\,g = 70 \\times 10 = 700\\text{ N} \\implies \\text{Scale reads } \\mathbf{70\\text{ kg}}$$
* **(b) Downward acceleration ($a = 5\\text{ m s}^{-2}$ down):**
  $$N = m(g - a) = 70(10 - 5) = 350\\text{ N} \\implies \\text{Scale reads } \\frac{350}{10} = \\mathbf{35\\text{ kg}}$$
* **(c) Upward acceleration ($a = 5\\text{ m s}^{-2}$ up):**
  $$N = m(g + a) = 70(10 + 5) = 1050\\text{ N} \\implies \\text{Scale reads } \\frac{1050}{10} = \\mathbf{105\\text{ kg}}$$
* **(d) Free fall ($a = g = 10\\text{ m s}^{-2}$ down):**
  $$N = m(g - g) = \\mathbf{0\\text{ N}} \\implies \\text{Scale reads } \\mathbf{0\\text{ kg}} \\; (\\text{weightlessness})$$
[\/DERIVATION]

[RESULT]
* **(a)** $700\\text{ N}$ ($\\mathbf{70\\text{ kg}}$) | **(b)** $350\\text{ N}$ ($\\mathbf{35\\text{ kg}}$) | **(c)** $1050\\text{ N}$ ($\\mathbf{105\\text{ kg}}$) | **(d)** $\\mathbf{0\\text{ kg}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-exc-1',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Example 4.9: Trolley–Pulley Two-Body System with Kinetic Friction',
    sourceBadge: 'NCERT Example 4.9',
    pyqTag: 'NCERT Solved Example • Connected FBDs + Friction',
    content: `
[STATEMENT]
A trolley of mass **$m_1 = 20\\text{ kg}$** rests on a horizontal table ($\\mu_k = 0.04$) and is connected by a light inextensible string passing over a frictionless pulley to a hanging block of mass **$m_2 = 3\\text{ kg}$**. Calculate the **acceleration ($a$)** of the system and **string tension ($T$)** during motion (take $g = 10\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Compute kinetic friction on the $20\\text{ kg}$ trolley:**
   Vertical equilibrium on table gives $N = m_1 g = 20 \\times 10 = 200\\text{ N}$:
   $$f_k = \\mu_k N = 0.04 \\times 200 = 8\\text{ N}$$

2. **Write Newton's 2nd Law for each isolated FBD:**
   * Hanging $3\\text{ kg}$ block (accelerating downward): $m_2 g - T = m_2 a \\implies 30 - T = 3a$
   * Table $20\\text{ kg}$ trolley (accelerating rightward): $T - f_k = m_1 a \\implies T - 8 = 20a$

3. **Add equations to eliminate $T$:**
   $$30 - 8 = (20 + 3)a \\implies 22 = 23a \\implies a = \\frac{22}{23} \\approx \\mathbf{0.96\\text{ m s}^{-2}}$$

4. **Solve for tension $T$:**
   $$T = 30 - 3\\left(\\frac{22}{23}\\right) = 30 - 2.87 = \\mathbf{27.1\\text{ N}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{a \\approx 0.96\\text{ m s}^{-2}} \\qquad \\mathbf{T \\approx 27.1\\text{ N}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-exc-2',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Examples 4.7 & 4.8: Max Train Floor Acceleration & Angle of Repose',
    sourceBadge: 'NCERT Ex 4.7 & 4.8',
    pyqTag: 'NCERT Solved Numerical • Limiting Friction',
    content: `
[STATEMENT]
1. Determine the **maximum acceleration ($a_{\\max}$)** of a train in which a box lying on its floor remains stationary, given the coefficient of static friction between box and floor is **$0.15$** ($g = 10\\text{ m s}^{-2}$).
2. A wooden mass $m = 4\\text{ kg}$ rests on a rough horizontal plank. The plank is tilted slowly until at angle **$\\theta_r = 15^\\circ$** the block just begins to slide. What is the coefficient of static friction **$\\mu_s$** between block and plank?
[\/STATEMENT]

[DERIVATION]
1. **Box on accelerating train floor:**
   Only static friction $f_s$ accelerates the box along with the train ($f_s = m a \\le f_{s,\\max} = \\mu_s mg$):
   $$m\\,a \\le \\mu_s\\,m\\,g \\implies a_{\\max} = \\mu_s\\,g = 0.15 \\times 10 = \\mathbf{1.5\\text{ m s}^{-2}}$$

2. **Angle of Repose ($\\theta_r = 15^\\circ$):**
   At impending slip down the plank, $mg\\sin\\theta_r = f_{s,\\max} = \\mu_s(mg\\cos\\theta_r)$:
   $$\\mu_s = \\tan\\theta_r = \\tan 15^\\circ \\approx \\mathbf{0.27}$$
   (Note how $m = 4\\text{ kg}$ cancels completely from the threshold equation!)
[\/DERIVATION]

[RESULT]
* **(1) Max Train Acceleration:** $\\mathbf{1.5\\text{ m s}^{-2}}$ | **(2) Coefficient $\\mu_s$:** $\\tan 15^\\circ \\approx \\mathbf{0.27}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-4-exc-3',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'exercises',
    title: 'NCERT Example 4.11: Circular Banked Race Track (Optimum & Maximum Safe Speed)',
    sourceBadge: 'NCERT Example 4.11',
    pyqTag: 'NCERT Solved Example • Banked Curve',
    content: `
[STATEMENT]
A circular racetrack of radius **$R = 300\\text{ m}$** is banked at an angle of **$\\theta = 15^\\circ$**. If the coefficient of static friction between the wheels of a race-car and the road is **$\\mu_s = 0.20$**, calculate (take $g = 9.8\\text{ m s}^{-2}$, $\\tan 15^\\circ \\approx 0.268$):
1. The **optimum speed ($v_0$)** of the race-car to avoid wear and tear on its tyres.
2. The **maximum permissible speed ($v_{\\max}$)** to avoid slipping outward.
[\/STATEMENT]

[DERIVATION]
1. **Optimum Speed ($v_0$, where lateral friction $f_s = 0$):**
   $$v_0 = \\sqrt{R\\,g\\tan\\theta} = \\sqrt{300 \\times 9.8 \\times 0.268} = \\sqrt{787.92} \\approx \\mathbf{28.1\\text{ m s}^{-1}}$$

2. **Maximum Permissible Safe Speed ($v_{\\max}$):**
   $$v_{\\max} = \\sqrt{R\\,g\\left(\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}$$
   Substitute $\\mu_s = 0.20$ and $\\tan 15^\\circ = 0.268$:
   $$v_{\\max} = \\sqrt{300 \\times 9.8 \\times \\left(\\frac{0.20 + 0.268}{1 - (0.20)(0.268)}\\right)} = \\sqrt{2940 \\times \\frac{0.468}{0.9464}} = \\sqrt{1453.8} \\approx \\mathbf{38.1\\text{ m s}^{-1}}$$
[\/DERIVATION]

[RESULT]
* **Optimum Speed ($v_0$):** $\\mathbf{28.1\\text{ m s}^{-1}}$ ($\\approx 101\\text{ km h}^{-1}$)
* **Max Safe Speed ($v_{\\max}$):** $\\mathbf{38.1\\text{ m s}^{-1}}$ ($\\approx 137\\text{ km h}^{-1}$)
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. CBQ / JEE / NEET FOUNDATION QUESTIONS (10 Competency-Based Questions)
     ========================================================================== */
  {
    id: 'xi-4-cbq-1',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 1: Assertion–Reasoning on Self-Adjusting Static Friction & Action–Reaction Pairs',
    sourceBadge: 'CBSE Assertion–Reasoning',
    pyqTag: 'CBQ • Static Friction & Third Law',
    content: `
**Assertion (A):** A heavy crate resting on a rough floor under a horizontal push $F < \\mu_s N$ experiences a static friction force strictly equal to $F$, not $\\mu_s N$.  
**Reason (R):** Action and reaction forces cannot cancel each other because they always act simultaneously on two different bodies.

Choose the correct option:
* **(a)** Both A and R are true, and R explains A.
* **(b)** Both A and R are true, but R does not explain A.
* **(c)** A is true, R is false.
* **(d)** A is false, R is true.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Assertion (A) is TRUE:</strong> Static friction is self-adjusting up to the limiting ceiling $f_{s,\\max} = \\mu_s N$, so when $F < \\mu_s N$ equilibrium requires $f_s = F$.</li>
      <li><strong>Reason (R) is TRUE:</strong> Newton's 3rd law pairs $\\vec{F}_{AB}$ and $-\\vec{F}_{BA}$ act on different objects, though that fact is unrelated to static friction self-adjustment.</li>
    </ul>
    <p><strong>Correct Option: (b) Both A and R are true, but R does not explain A.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-2',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 2: Assertion–Reasoning on Pulling vs Pushing a Lawn Roller',
    sourceBadge: 'CBSE Conceptual Diagnostic',
    pyqTag: 'CBQ • Normal Reaction & Friction',
    content: `
**Assertion (A):** It is easier to pull a heavy lawn roller across grass than to push it at the same angle $\\theta$ with the horizontal.  
**Reason (R):** While pulling upward at angle $\\theta$, the vertical force component reduces the normal reaction ($N_{\\text{pull}} = mg - F\\sin\\theta$), thereby lowering opposing friction relative to pushing ($N_{\\text{push}} = mg + F\\sin\\theta$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Both A and R are true, and R is the exact physical explanation of A!</strong> Because $f_k = \\mu_k N$, smaller normal reaction $N_{\\text{pull}} = mg - F\\sin\\theta$ during pulling reduces resisting friction directly.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-3',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 3: Express Highway Banked Curve Engineering Case Study',
    sourceBadge: 'CBSE Case Study (4-Mark)',
    pyqTag: 'CBQ • Circular Curve Engineering',
    content: `
An expressway circular exit curve of radius $R = 120\\text{ m}$ is banked at angle $\\theta$ such that $\\tan\\theta = 0.30$ ($g = 10\\text{ m s}^{-2}$).
1. Compute the **optimum speed ($v_0$)** requiring zero lateral tyre friction.
2. If rain cuts static tyre friction $\\mu_s$ from $0.50$ down to $0.15$, explain what happens to $v_{\\max}$ and why heavy trucks and small hatchbacks share the same posted speed limit.
3. In which direction does static friction point on the banked slope if a car takes the curve at **$10\\text{ m s}^{-1}$** (well below $v_0$)?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Optimum Speed:</strong> $v_0 = \\sqrt{Rg\\tan\\theta} = \\sqrt{120 \\times 10 \\times 0.30} = \\sqrt{360} \\approx \\mathbf{19.0\\text{ m s}^{-1}}$ ($\\approx 68\\text{ km h}^{-1}$).</li>
      <li><strong>Mass Independence & Wet Road:</strong> Vehicle mass $m$ cancels cleanly out of $v_{\\max} = \\sqrt{Rg\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}$, so trucks and small cars share the exact same safe speed threshold! Lower wet $\\mu_s$ lowers the numerator and sharply reduces $v_{\\max}$ (even $v_{\\min}$ shifts upward).</li>
      <li><strong>Direction at $v = 10\\text{ m s}^{-1} < v_0$:</strong> Since $N\\sin\\theta$ exceeds required $mv^2/R$, static friction reverses and points **up the inclined slope** to prevent the car from sliding inward!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-4',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 4: Final Speed from Trapezoidal Force–Time (F–t) Impulse Graph',
    sourceBadge: 'NEET / CBSE Graphical Impulse',
    pyqTag: 'CBQ • F–t Graph Area',
    content: `
A **$2.0\\text{ kg}$** block initially moving along $+x$ at **$v_0 = 2.0\\text{ m s}^{-1}$** experiences a forward force whose $F\\text{–}t$ graph over $t \\in [0, 6\\text{ s}]$ forms a symmetric **trapezium**: rising linearly from $0$ to $10\\text{ N}$ over $[0, 2\\text{ s}]$, staying flat at $10\\text{ N}$ over $[2, 4\\text{ s}]$, and dropping linearly back to $0$ over $[4, 6\\text{ s}]$. Find the block's **final speed at $t = 6\\text{ s}$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Total Impulse = Area of trapezium (parallel sides $6\\text{ s}$ base and $2\\text{ s}$ flat top, height $10\\text{ N}$):</p>
    $$J = \\frac{1}{2}(6 + 2) \\times 10 = 40\\text{ N}\\cdot\\text{s}$$
    <p>Apply $J = m(v_f - v_0)$:</p>
    $$40 = 2.0(v_f - 2.0) \\implies v_f - 2.0 = 20 \\implies \\mathbf{v_f = 22.0\\text{ m s}^{-1}}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-5',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 5: Reading μ_s and μ_k Directly from Friction vs Applied Force Curve',
    sourceBadge: 'CBSE Graph Analysis',
    pyqTag: 'CBQ • Friction Curve Interpretation',
    content: `
A **$5.0\\text{ kg}$** metal block rests on a horizontal lab bench ($g = 10\\text{ m s}^{-2}$). As horizontal pull $F_{\\text{app}}$ increases, the friction–force plot peaks sharply at **$f = 20\\text{ N}$** right before slip begins, and then levels off at a steady **$f = 15\\text{ N}$** while sliding. Determine **$\\mu_s$**, **$\\mu_k$**, and the friction force when $F_{\\text{app}} = 12\\text{ N}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li>Normal reaction: $N = mg = 5.0 \\times 10 = 50\\text{ N}$.</li>
      <li>Limiting static peak: $\\mu_s = \\dfrac{f_{s,\\max}}{N} = \\dfrac{20}{50} = \\mathbf{0.40}$.</li>
      <li>Kinetic plateau: $\\mu_k = \\dfrac{f_k}{N} = \\dfrac{15}{50} = \\mathbf{0.30}$.</li>
      <li>When $F_{\\text{app}} = 12\\text{ N} < 20\\text{ N}$: block stays stationary and self-adjusting static friction equals **$\\mathbf{12\\text{ N}}$**!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-6',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 6: Minimum Horizontal Force to Hold a Block Against a Rough Vertical Wall',
    sourceBadge: 'JEE Main / NEET Classic',
    pyqTag: 'CBQ • Vertical Wall Friction FBD',
    content: `
A **$2.0\\text{ kg}$** book is pressed horizontally against a rough vertical wall ($\\mu_s = 0.40$, $g = 10\\text{ m s}^{-2}$). Find the **minimum horizontal pushing force ($F_{\\min}$)** needed so the book does not slide down.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li>Horizontal equilibrium against wall: wall Normal reaction $N = F$.</li>
      <li>Vertical friction must support weight $mg$ upward: $f_{s,\\max} = \\mu_s N = \\mu_s F \\ge mg$.</li>
      <li>Minimum push: $F_{\\min} = \\dfrac{mg}{\\mu_s} = \\dfrac{2.0 \\times 10}{0.40} = \\mathbf{50\\text{ N}}$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-7',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 7: Three Connected Blocks Pushed Horizontally — Internal Contact Force',
    sourceBadge: 'JEE Main / CBSE Multi-Body FBD',
    pyqTag: 'CBQ • Multi-Block Contact Force',
    content: `
Three blocks of masses **$m_1 = 2\\text{ kg}$**, **$m_2 = 3\\text{ kg}$**, and **$m_3 = 5\\text{ kg}$** sit touching each other in order on a **smooth frictionless floor**. A horizontal push of **$F = 30\\text{ N}$** is applied to $m_1$. Compute:
1. The common acceleration ($a$) of the blocks.
2. The normal contact force ($N_{23}$) acting between $m_2$ and $m_3$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>System FBD ($m_{\\text{tot}} = 2 + 3 + 5 = 10\\text{ kg}$): $a = \\dfrac{F}{m_{\\text{tot}}} = \\dfrac{30}{10} = \\mathbf{3\\text{ m s}^{-2}}$.</li>
      <li>Isolate $m_3$ alone (only contact push $N_{23}$ drives $m_3$ horizontally): $N_{23} = m_3\\,a = 5 \\times 3 = \\mathbf{15\\text{ N}}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-8',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 8: Atwood Machine Acceleration, String Tension & Ceiling Hook Load',
    sourceBadge: 'NEET / JEE Foundation',
    pyqTag: 'CBQ • Atwood Pulley Load',
    content: `
Masses **$m_1 = 4\\text{ kg}$** and **$m_2 = 6\\text{ kg}$** hang over a light frictionless pulley suspended by a hook from a rigid ceiling ($g = 10\\text{ m s}^{-2}$). Calculate:
1. Acceleration ($a$) and String Tension ($T$).
2. Total upward tension load supported by the **pulley ceiling hook** during motion (explain why it is slightly less than $(4+6)g = 100\\text{ N}$!).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li>$a = \\dfrac{m_2 - m_1}{m_1 + m_2}g = \\dfrac{6 - 4}{10}(10) = \\mathbf{2.0\\text{ m s}^{-2}}$, and $T = \\dfrac{2 m_1 m_2}{m_1 + m_2}g = \\dfrac{2(4)(6)}{10}(10) = \\mathbf{48\\text{ N}}$.</li>
      <li>Two vertical string strands pull down on the pulley $\\implies$ Hook load $= 2T = \\mathbf{96\\text{ N}}$ ($< 100\\text{ N}$ because the system's centre of mass accelerates downward!).</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-9',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 9: Exploding Shell in 2D — Conservation of Linear Momentum',
    sourceBadge: 'NEET 2020 / JEE Main Style',
    pyqTag: 'CBQ • 2D Explosion Momentum',
    content: `
A shell of total mass **$5m$** at rest explodes suddenly into **three fragments** of masses **$m, m,$ and $3m$**. The two smaller fragments ($m$ each) fly off along perpendicular directions ($+x$ and $+y$) with equal speed $v$. Find the **speed** and **direction** of the remaining $3m$ fragment.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Initial momentum is $\\vec{0} \\implies \\vec{p}_1 + \\vec{p}_2 + \\vec{p}_3 = \\vec{0}$:</p>
    $$m v\\hat{i} + m v\\hat{j} + 3m\\vec{v}_3 = \\vec{0} \\implies \\vec{v}_3 = -\\frac{v}{3}(\\hat{i} + \\hat{j})$$
    <p>Magnitude: $|\\vec{v}_3| = \\sqrt{\\left(\\frac{v}{3}\\right)^2 + \\left(\\frac{v}{3}\\right)^2} = \\mathbf{\\dfrac{\\sqrt{2}}{3}v}$ directed at **$135^\\circ$** away from both lighter fragments (opposite the $45^\\circ$ bisector).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-4-cbq-10',
    classLevel: 'XI',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 10: Rough 30° Incline Trap — Static Friction Actual Value vs μ_s N',
    sourceBadge: 'JEE / NEET Diagnostic Trap',
    pyqTag: 'CBQ • Static Incline Threshold Check',
    content: `
A **$4.0\\text{ kg}$** wooden crate is placed gently on a rough **$30^\\circ$ inclined ramp** having **$\\mu_s = 0.70$** and $\\mu_k = 0.50$ ($g = 10\\text{ m s}^{-2}$). Calculate the **actual force of friction** acting on the crate and its acceleration.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Step 1 (Driving weight component down ramp):</strong> $F_{\\text{drive}} = mg\\sin 30^\\circ = 40(0.5) = \\mathbf{20.0\\text{ N}}$.</li>
      <li><strong>Step 2 (Limiting static ceiling):</strong> $N = mg\\cos 30^\\circ = 40(0.866) = 34.64\\text{ N} \\implies f_{s,\\max} = 0.70 \\times 34.64 = \\mathbf{24.25\\text{ N}}$.</li>
      <li><strong>Step 3 (Threshold check!):</strong> Because $F_{\\text{drive}} = 20.0\\text{ N} < 24.25\\text{ N}$, the crate **does NOT slide ($a = 0$)**! Therefore actual static friction adjusts strictly to balance gravity: **$f_s = 20.0\\text{ N}$ up the incline** (NOT $24.25\\text{ N}$!).</li>
    </ul>
  </div>
</details>
    `,
  },
];
