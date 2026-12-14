/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class IX Physics (NCERT 2026–27 "Exploration" Edition)
 * Chapter 2 (NCERT Ch 6): How Forces Affect Motion
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS9_CH2_DRIVE_LINK =
  'https://drive.google.com/drive/search?q=NCERT+Class+9+Science+Exploration+Chapter+6+How+Forces+Affect+Motion';

/* ==========================================================================
   1. PUBLICATION-GRADE INLINE SVG DIAGRAMS (UNIQUE IDs, ZERO CLIPPING)
   ========================================================================== */
export const CLASS9_CH2_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  IX9_CH2_FBD_BLOCK: {
    caption:
      'Figure: Complete Free-Body Diagram (FBD) of a block on a horizontal table showing Weight (W = mg), Normal Force (N), Applied Push (F_app), and Friction (f).',
    svg: `<svg viewBox="0 0 600 280" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch2-fbd-n" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4f46e5"/>
    </marker>
    <marker id="ix9-ch2-fbd-w" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="ix9-ch2-fbd-app" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="ix9-ch2-fbd-fr" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/>
    </marker>
    <linearGradient id="ix9-ch2-block-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
  </defs>
  <rect width="600" height="280" rx="10" fill="#ffffff"/>

  <!-- Horizontal Table Surface -->
  <rect x="44" y="180" width="512" height="16" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="44" y1="180" x2="556" y2="180" stroke="#334155" stroke-width="2.2"/>
  <g stroke="#94a3b8" stroke-width="1.2">
    <line x1="72" y1="196" x2="84" y2="180"/><line x1="122" y1="196" x2="134" y2="180"/>
    <line x1="172" y1="196" x2="184" y2="180"/><line x1="422" y1="196" x2="434" y2="180"/>
    <line x1="472" y1="196" x2="484" y2="180"/><line x1="522" y1="196" x2="534" y2="180"/>
  </g>

  <!-- Central Block -->
  <rect x="242" y="114" width="116" height="66" rx="8" fill="url(#ix9-ch2-block-grad)" stroke="#0284c7" stroke-width="2.2"/>
  <circle cx="300" cy="147" r="4" fill="#0f172a"/>
  <text x="300" y="137" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="800" fill="#0c4a6e">Mass m</text>

  <!-- Upward Normal Force N -->
  <line x1="300" y1="114" x2="300" y2="44" stroke="#4f46e5" stroke-width="3" marker-end="url(#ix9-ch2-fbd-n)"/>
  <rect x="234" y="16" width="132" height="22" rx="6" fill="#eef2ff" stroke="#a5b4fc"/>
  <text x="300" y="31" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3730a3">Normal Force (N ↑)</text>

  <!-- Downward Weight W = mg -->
  <line x1="300" y1="147" x2="300" y2="232" stroke="#e11d48" stroke-width="3" marker-end="url(#ix9-ch2-fbd-w)"/>
  <rect x="232" y="240" width="136" height="24" rx="6" fill="#fff1f2" stroke="#fda4af"/>
  <text x="300" y="256" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#be123c">Weight W = mg (↓)</text>

  <!-- Rightward Applied Force F_app -->
  <line x1="358" y1="147" x2="466" y2="147" stroke="#0284c7" stroke-width="3.2" marker-end="url(#ix9-ch2-fbd-app)"/>
  <rect x="410" y="106" width="154" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="487" y="122" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">Applied Push F_app →</text>

  <!-- Leftward Friction Force f -->
  <line x1="242" y1="171" x2="156" y2="171" stroke="#d97706" stroke-width="3" marker-end="url(#ix9-ch2-fbd-fr)"/>
  <rect x="38" y="132" width="176" height="24" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="126" y="148" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#b45309">← Friction f (Opposes)</text>

  <!-- Balance Conditions Callouts -->
  <rect x="26" y="28" width="184" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="118" y="46" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#0f172a">Vertical Balance Always:</text>
  <text x="118" y="62" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="600" fill="#4f46e5">N = mg (No Vertical Motion)</text>

  <rect x="394" y="28" width="184" height="44" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="486" y="46" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#065f46">Horizontal Net Force:</text>
  <text x="486" y="62" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="600" fill="#047857">F_net = F_app − f = ma</text>
</svg>`,
  },

  IX9_CH2_INERTIA_FRICTION: {
    caption:
      'Figure: Newton’s First Law (Law of Inertia) — Left: Coin-and-card experiment illustrating Inertia of Rest; Right: Smoother surface gives lower friction so constant velocity persists.',
    svg: `<svg viewBox="0 0 600 250" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch2-in-blue" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="ix9-ch2-in-rose" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="ix9-ch2-in-emerald" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
  </defs>
  <rect width="600" height="250" rx="10" fill="#ffffff"/>

  <!-- Left Panel: Coin & Card Experiment -->
  <rect x="18" y="18" width="272" height="214" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="154" y="40" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#0f172a">1. Inertia of Rest (Coin &amp; Card)</text>

  <!-- Beaker / Tumbler -->
  <path d="M 110 120 L 122 204 L 186 204 L 198 120" fill="#e0f2fe" fill-opacity="0.45" stroke="#475569" stroke-width="2.2"/>
  <ellipse cx="154" cy="120" rx="44" ry="8" fill="none" stroke="#475569" stroke-width="2"/>

  <!-- Card being flicked right -->
  <rect x="148" y="103" width="90" height="10" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
  <line x1="100" y1="108" x2="142" y2="108" stroke="#0284c7" stroke-width="2.4" marker-end="url(#ix9-ch2-in-blue)"/>
  <text x="86" y="96" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Quick Flick</text>

  <!-- Coin staying & falling vertically -->
  <ellipse cx="154" cy="91" rx="16" ry="5" fill="#94a3b8" stroke="#334155" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="154" y1="98" x2="154" y2="164" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 3" marker-end="url(#ix9-ch2-in-rose)"/>
  <ellipse cx="154" cy="186" rx="16" ry="5.5" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
  <rect x="192" y="146" width="88" height="36" rx="6" fill="#fff1f2" stroke="#fda4af"/>
  <text x="236" y="161" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="700" fill="#be123c">Coin drops</text>
  <text x="236" y="175" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="600" fill="#9f1239">straight down</text>

  <!-- Right Panel: Frictionless Glide vs Friction -->
  <rect x="310" y="18" width="272" height="214" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="446" y="40" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#0f172a">2. Friction &amp; First Law (F_net = 0)</text>

  <!-- Top Track: Rough (Stops) -->
  <line x1="330" y1="108" x2="562" y2="108" stroke="#d97706" stroke-width="3" stroke-dasharray="4 3"/>
  <rect x="350" y="78" width="38" height="28" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="1.6"/>
  <line x1="392" y1="92" x2="432" y2="92" stroke="#0284c7" stroke-width="2" marker-end="url(#ix9-ch2-in-blue)"/>
  <text x="448" y="88" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="700" fill="#9a3412">Rough Road: f slows v → 0</text>
  <text x="394" y="123" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="600" fill="#b45309">← Opposing Friction f</text>

  <!-- Bottom Track: Smooth Frictionless Ice (Constant v Forever) -->
  <line x1="330" y1="194" x2="562" y2="194" stroke="#06b6d4" stroke-width="3"/>
  <rect x="350" y="164" width="38" height="28" rx="5" fill="#cffafe" stroke="#0891b2" stroke-width="1.6"/>
  <line x1="392" y1="178" x2="470" y2="178" stroke="#059669" stroke-width="2.6" marker-end="url(#ix9-ch2-in-emerald)"/>
  <text x="446" y="154" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#047857">Zero Friction (F_net = 0): Constant v Forever!</text>
  <text x="446" y="216" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="600" fill="#0e7490">No continuous push needed once moving</text>
</svg>`,
  },

  IX9_CH2_THIRD_LAW_PAIRS: {
    caption:
      'Figure: Newton’s Third Law — When lighter Chair A (m₁) pushes heavy Table B (m₂), both experience equal and opposite forces (|F₁₂| = |F₂₁|) on two different objects, causing unequal accelerations (a₁ > a₂).',
    svg: `<svg viewBox="0 0 600 250" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch2-3l-left" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/>
    </marker>
    <marker id="ix9-ch2-3l-right" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="ix9-ch2-3l-acc" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
  </defs>
  <rect width="600" height="250" rx="10" fill="#ffffff"/>

  <!-- Smooth Floor -->
  <line x1="28" y1="190" x2="572" y2="190" stroke="#334155" stroke-width="2.2"/>

  <!-- Lighter Body A (Mass m1 = 50 kg) -->
  <rect x="134" y="114" width="96" height="62" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <circle cx="154" cy="183" r="6.5" fill="#475569"/>
  <circle cx="210" cy="183" r="6.5" fill="#475569"/>
  <text x="182" y="142" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#9f1239">Body A (Light)</text>
  <text x="182" y="160" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#be123c">m₁ = 50 kg</text>

  <!-- Heavier Body B (Mass m2 = 150 kg) -->
  <rect x="336" y="88" width="142" height="88" rx="10" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
  <circle cx="364" cy="183" r="6.5" fill="#475569"/>
  <circle cx="450" cy="183" r="6.5" fill="#475569"/>
  <text x="407" y="128" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#075985">Body B (Heavy)</text>
  <text x="407" y="148" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#0369a1">m₂ = 150 kg</text>

  <!-- Interaction Contact Zone -->
  <line x1="283" y1="84" x2="283" y2="180" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Force F21 acting LEFT on Body A -->
  <line x1="230" y1="145" x2="294" y2="145" stroke="#ffffff" stroke-width="0.1"/>
  <line x1="278" y1="138" x2="234" y2="138" stroke="#e11d48" stroke-width="3.2" marker-end="url(#ix9-ch2-3l-left)"/>
  <!-- Force F12 acting RIGHT on Body B -->
  <line x1="288" y1="152" x2="332" y2="152" stroke="#0284c7" stroke-width="3.2" marker-end="url(#ix9-ch2-3l-right)"/>

  <!-- Force Vector Callouts -->
  <rect x="30" y="54" width="168" height="36" rx="7" fill="#fff1f2" stroke="#fda4af"/>
  <text x="114" y="70" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#be123c">Force F_BA acts on A (←)</text>
  <text x="114" y="84" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#059669">Large recoil a₁ = F/m₁</text>

  <rect x="372" y="28" width="198" height="36" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="471" y="44" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#0369a1">Force F_AB acts on B (→)</text>
  <text x="471" y="58" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#059669">Smaller recoil a₂ = F/m₂</text>

  <!-- Recoil Acceleration Arrows -->
  <line x1="134" y1="145" x2="54" y2="145" stroke="#059669" stroke-width="2.6" marker-end="url(#ix9-ch2-3l-acc)"/>
  <text x="92" y="136" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#047857">a₁ (3×)</text>

  <line x1="478" y1="132" x2="516" y2="132" stroke="#059669" stroke-width="2.6" marker-end="url(#ix9-ch2-3l-acc)"/>
  <text x="498" y="122" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#047857">a₂ (1×)</text>

  <!-- Summary Rule Pill -->
  <rect x="108" y="206" width="384" height="28" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="300" y="224" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">F_AB = −F_BA (Act on DIFFERENT bodies → NEVER cancel!)</text>
</svg>`,
  },
};

/* ==========================================================================
   2. CLASS IX CHAPTER 2 ENTRIES (6 NOTES + 6 EXAMPLES/EXERCISES + 10 CBQs)
   ========================================================================== */
export const CLASS9_CH2_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     SECTION 1: 6 CHAPTER NOTES (category: 'derivations')
     ------------------------------------------------------------------------ */
  {
    id: 'ix-2-not-1',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'derivations',
    title: 'Note 2.1: Force, Balanced & Unbalanced Forces, and Net Force',
    sourceBadge: 'NCERT Exploration Ch 6 • Core Theory',
    pyqTag: 'CBSE Foundation • Core Concept',
    content: `[STATEMENT]
A **force** is a push or a pull arising from the interaction between two objects. Every force has both **magnitude** (strength) and **direction**, making force a **vector quantity**.

1. **SI Unit of Force:** The SI unit is the **newton** (written in lowercase when spelled out), denoted by capital symbol **$\\text{N}$**.
2. **Effects a Force Can Produce:**
   - Start motion in a body initially at rest.
   - Stop or slow down a moving object.
   - Change the speed, direction of motion, or shape/size of an object.
3. **Combining Collinear Forces (Net Force $\\vec{F}_{\\text{net}}$):**
   - **Same direction:** Magnitudes add up: $F_{\\text{net}} = F_1 + F_2$ (along their common direction).
   - **Opposite directions:** Larger magnitude minus smaller magnitude: $F_{\\text{net}} = |F_1 - F_2|$ (along the direction of the stronger force).
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH2_FBD_BLOCK]

### Balanced Forces vs. Unbalanced Forces
| Property | Balanced Forces ($F_{\\text{net}} = 0$) | Unbalanced Forces ($F_{\\text{net}} \\ne 0$) |
| :--- | :--- | :--- |
| **Resultant / Net Force** | Vector sum of all forces equals **zero** ($F_{\\text{net}} = 0$) | Non-zero resultant force acts along the stronger push/pull |
| **State of Motion** | Rest stays at rest; steady straight-line speed stays constant ($a = 0$) | Causes velocity to change (speeds up, slows down, or turns: $a \\ne 0$) |
| **Effect on Shape** | Can still stretch, compress, or deform an elastic object | Accelerates the object's centre as a whole |
| **NCERT Examples** | Heavy book resting on table ($N = mg$); two equal teams in a tug-of-war | Apple falling due to gravity; bicycle speeding up under stronger pedal push |

**Board Tip:** When drawing or interpreting a **Free-Body Diagram (FBD)** for a stationary block resting on a horizontal table, two equal vertical forces always act—earth pulls down with **weight $W = mg$**, and the table pushes up with **normal force $N$**. Since $N = W$, their vertical sum is zero and the block stays vertically balanced!
[/DERIVATION]

[RESULT]
$$F_{\\text{net}} = 0 \\implies \\text{Balanced (No Change in Velocity, } a = 0\\text{)} \\qquad \\Big| \\qquad F_{\\text{net}} \\ne 0 \\implies \\text{Unbalanced Acceleration } (a \\ne 0)$$
[/RESULT]`,
  },

  {
    id: 'ix-2-not-2',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'derivations',
    title: "Note 2.2: Friction & Newton's First Law of Motion (Law of Inertia)",
    sourceBadge: 'NCERT Exploration Ch 6 • Core Theory',
    pyqTag: 'CBSE High-Yield • Concept Trap',
    content: `[STATEMENT]
**Friction ($f$)** is a contact force that always acts along the surface of contact and **opposes relative motion or the tendency of motion** between two surfaces.

- As observed in NCERT *Exploration* rubber-band & rolling-marble activities, smoother surfaces produce **smaller friction**, allowing a moving object to continue much farther before slowing down.
- If friction could be reduced to **zero** on an ideal smooth horizontal plane, a moving object would never slow down or stop.

**Newton's First Law of Motion (Law of Inertia):**
Every object continues in its state of **rest** or of **uniform motion in a straight line** unless acted upon by a **non-zero net external force** ($\\vec{F}_{\\text{net}} \\ne 0$).
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH2_INERTIA_FRICTION]

### Inertia and Its Quantitative Measure (Mass)
**Inertia** is the natural tendency of an object to resist any change in its state of rest, uniform speed, or direction of motion:
1. **Inertia of Rest:** Flicking a stiff card sideways makes a coin resting on top drop straight into the tumbler instead of flying away with the card; passengers jerk backward when a stationary bus suddenly starts moving forward.
2. **Inertia of Motion:** When a fast-moving bus brakes abruptly, passengers lean forward because their upper body tends to keep moving at the earlier speed.
3. **Inertia of Direction:** Raindrops fly tangentially off a spinning umbrella rim and passengers tilt outward along a sharp circular turn because their body tends to continue straight.

- **Mass Measures Inertia:** A stone or heavy iron block resists a push far more strongly than an empty cardboard box of the same size—**greater mass $\\implies$ greater inertia**.

**Common Mistake:** Students often believe that a continuous forward force is required simply to *keep* an object moving at constant speed. **False!** In space or on perfectly frictionless ice ($f = 0$), an already-moving puck glides at constant speed forever with **zero net force** ($F_{\\text{net}} = 0$). On a real road, your bicycle pedal force only *cancels* air drag and friction so that $F_{\\text{net}} = F_{\\text{app}} - f = 0$.
[/DERIVATION]

[RESULT]
$$\\vec{F}_{\\text{net}} = 0 \\iff \\vec{a} = 0 \\iff \\vec{v} = \\text{constant (zero if at rest)}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-not-3',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'derivations',
    title: "Note 2.3: Newton's Second Law of Motion ($a = F/m$ and $F = ma$) + Interactive Lab",
    sourceBadge: 'NCERT Exploration Ch 6 • Interactive Lab',
    pyqTag: 'CBSE 3M/5M • Core Equation',
    content: `[STATEMENT]
How quickly does an object's velocity change when an unbalanced force acts on it? Two NCERT cart-and-pulley observations answer this directly:
1. For a **fixed mass $m$**, acceleration is directly proportional to the net unbalanced force:
   $$a \\propto F_{\\text{net}}$$
2. For a **fixed net force $F_{\\text{net}}$**, acceleration is inversely proportional to the object's mass:
   $$a \\propto \\frac{1}{m}$$

Combining both gives **Newton's Second Law of Motion**:
$$a = \\frac{F_{\\text{net}}}{m} \\qquad \\iff \\qquad F_{\\text{net}} = m\\,a$$
[/STATEMENT]

[DERIVATION]
### Unit Definition & Connected Multi-Body Systems
- **Definition of $1\\text{ newton}$ ($1\\text{ N}$):** One newton is that force which produces an acceleration of **$1\\text{ m s}^{-2}$** in an object of mass **$1\\text{ kg}$**:
  $$1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m s}^{-2} = 1\\text{ kg m s}^{-2}$$
- **Two or More Connected Objects Moving Together:** If two masses $m_1$ and $m_2$ are tied or pushed together by an external net force $F_{\\text{net}}$, both share the same common acceleration $a$:
  $$F_{\\text{net}} = (m_1 + m_2)\\,a \\qquad \\implies \\qquad a = \\frac{F_{\\text{net}}}{m_1 + m_2}$$

**Board Tip:** Notice that **Newton's First Law is contained inside the Second Law** as a special case: setting $F_{\\text{net}} = 0$ in $a = F_{\\text{net}}/m$ automatically yields $a = 0$, meaning velocity stays constant! Always substitute **net unbalanced force** ($F_{\\text{app}} - f$), never raw applied push alone, into $F = ma$.
[/DERIVATION]

[RESULT]
$$F_{\\text{net}} = m\\,a \\qquad \\Big| \\qquad a = \\frac{F_{\\text{app}} - f}{m} \\qquad \\Big| \\qquad 1\\text{ N} = 1\\text{ kg m s}^{-2}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-not-4',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'derivations',
    title: 'Note 2.4: Momentum & Rate of Change of Momentum (Foundation Bridge)',
    sourceBadge: 'CBSE & JEE/NEET Foundation Bridge',
    pyqTag: 'CBSE 3M • Impulse & Safety',
    content: `[STATEMENT]
Why does a slow-moving heavy truck inflict more damage on impact than a bicycle moving at the same speed, while a tiny light bullet fired at high speed easily pierces wood? Motion impact depends on both **mass ($m$)** and **velocity ($\\vec{v}$)** combined into **linear momentum ($\\vec{p}$)**:
$$\\vec{p} = m\\,\\vec{v}$$

- **Vector Quantity:** Direction of $\\vec{p}$ is identical to the direction of velocity $\\vec{v}$.
- **SI Unit:** **$\\text{kg m s}^{-1}$** (also equivalent to $\\text{N s}$).
[/STATEMENT]

[DERIVATION]
### Connecting Force to Rate of Change of Momentum
Suppose a body of mass $m$ has initial velocity $u$ ($p_i = m u$) and a constant unbalanced force $F$ changes its velocity to $v$ ($p_f = m v$) during time interval $t$ (or $\\Delta t$):
1. Change in momentum:
   $$\\Delta p = p_f - p_i = m v - m u = m(v - u)$$
2. Rate of change of momentum:
   $$\\frac{\\Delta p}{t} = \\frac{m(v - u)}{t}$$
3. Since acceleration $a = \\frac{v - u}{t}$, we recover Newton's Second Law in momentum form:
   $$F_{\\text{net}} = \\frac{\\Delta p}{\\Delta t} = m\\,a$$

### Why Cushioning Time Reduces Impact Force ($F \\propto 1/\\Delta t$)
When stopping an object from initial momentum $m u$ to rest ($0$), total momentum change $\\Delta p = -m u$ is **fixed**. Rearranging $F = \\frac{\\Delta p}{\\Delta t}$ shows that **doubling or tripling the collision duration $\\Delta t$ sharply lowers the impact force $F$**:
- **Cricketer pulling hands backward while catching a fast ball:** Increases $\\Delta t$, reducing sting/force on the palms.
- **Car airbags & seat belts / high-jump foam mats:** Extend stopping time $\\Delta t$ during sudden braking or landing, lowering peak force below injury threshold.

**Board Tip:** Distinguish carefully between a **sudden stop** ($\\Delta t$ tiny $\\implies$ huge impact force) and a **gradual controlled slow-down** ($\\Delta t$ large $\\implies$ small gentle force) even though $\\Delta p = m(0 - u)$ is identical in both!
[/DERIVATION]

[RESULT]
$$p = m\\,v \\qquad \\Big| \\qquad F_{\\text{net}} = \\frac{\\Delta p}{\\Delta t} = \\frac{m(v - u)}{t} = m\\,a$$
[/RESULT]`,
  },

  {
    id: 'ix-2-not-5',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'derivations',
    title: "Note 2.5: Newton's Third Law of Motion (Force Pairs)",
    sourceBadge: 'NCERT Exploration Ch 6 • Core Theory',
    pyqTag: 'CBSE High-Yield • Force Pairs',
    content: `[STATEMENT]
Forces in nature **never occur singly**—every force is one half of a mutual interaction between two objects.

**Newton's Third Law of Motion:**
Whenever object $A$ exerts a force on object $B$ ($\\vec{F}_{AB}$), object $B$ simultaneously exerts a force of **equal magnitude** and **opposite direction** back on object $A$ ($\\vec{F}_{BA}$):
$$\\vec{F}_{BA} = -\\vec{F}_{AB} \\qquad \\implies \\qquad |\\vec{F}_{BA}| = |\\vec{F}_{AB}|$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH2_THIRD_LAW_PAIRS]

**Important Note:** Watch out for the two highest-frequency CBSE & Foundation traps on Newton's Third Law:
1. **Action and reaction NEVER cancel each other:** Even though $\\vec{F}_{AB}$ and $\\vec{F}_{BA}$ are equal in size and opposite in direction, $\\vec{F}_{AB}$ acts **on Body B** while $\\vec{F}_{BA}$ acts **on Body A**. Two forces can cancel ($F_{\\text{net}} = 0$) *only* when both act on the **same single object**!
2. **Equal forces do NOT mean equal accelerations:** By $a = F/m$, when a light wheeled chair ($m_1 = 50\\text{ kg}$) pushes against a heavy loaded table ($m_2 = 150\\text{ kg}$), both experience identical force magnitude $F$, yet the lighter chair recoils with **$3\\times$ larger acceleration**:
   $$\\frac{a_1}{a_2} = \\frac{F / m_1}{F / m_2} = \\frac{m_2}{m_1}$$
[/DERIVATION]

[RESULT]
$$\\vec{F}_{BA} = -\\vec{F}_{AB} \\quad (\\text{Act on DIFFERENT objects!}) \\qquad \\Big| \\qquad \\frac{a_1}{a_2} = \\frac{m_2}{m_1}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-not-6',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'derivations',
    title: "Note 2.6: Everyday Applications of Newton's Laws & System View",
    sourceBadge: 'NCERT Exploration Ch 6 • Real-World Synthesis',
    pyqTag: 'CBSE 3M • Reasoning & Systems',
    content: `[STATEMENT]
Combining **all three laws of motion** clarifies how humans, vehicles, boats, and rockets generate motion through external force pairs and system boundaries.

1. **Walking on Ground:** Your foot pushes backward against the rough ground via static friction ($\\vec{F}_{\\text{foot on ground}}$); the ground simultaneously pushes your foot **forward** with an equal and opposite reaction force ($\\vec{F}_{\\text{ground on foot}}$). On wet ice (zero friction), you cannot push backward, so you slip!
2. **Swimming & Rowing a Canoe:** Oars or hands push water **backward**; water pushes the canoe/swimmer **forward** with equal and opposite reaction force.
3. **Climbing a Tree Trunk:** Gripping hands/feet press and push **downward** against rough bark; upward static friction reaction from the trunk balances weight ($mg$) and lifts the climber.
4. **Rocket Propulsion:** High-speed exhaust gases are ejected **downward** by internal combustion pressure; gases exert an equal **upward thrust** on the rocket body—working even in empty vacuum without air to push against!
[/STATEMENT]

[DERIVATION]
### Internal vs. External Forces in a Combined System
Why can you **never** accelerate a stationary car forward by sitting inside and pushing on its steering wheel or dashboard?
- Choosing the **person + car together** as one single system makes the hand-on-dashboard force and dashboard-on-hand reaction **internal action–reaction pairs**.
- Within the combined boundary, their vector sum adds to zero:
  $$\\vec{F}_{\\text{internal sum}} = \\vec{F}_{AB} + \\vec{F}_{BA} = \\vec{0}$$
- Only an **external force from outside the system** (such as road friction pushing the car tires forward when the engine turns the wheels, or someone standing outside on the road pushing the car) can produce net system acceleration!

**Board Tip:** When asked to draw or explain why an object moves in a 3rd-Law question (horse pulling a cart, swimmer, car tires), always identify **which external body pushes the moving object forward** (e.g., *road pushes cart/tires forward*, *water pushes boat forward*).
[/DERIVATION]

[RESULT]
$$\\text{System Acceleration Requires } \\vec{F}_{\\text{ext}} \\ne \\vec{0} \\qquad \\text{since all internal pairs satisfy } \\vec{F}_{ij} + \\vec{F}_{ji} = \\vec{0}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 2: WORKED NCERT EXAMPLES & EXERCISES (3 Examples + 3 Exercises)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-2-ex-1',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'examples',
    title: 'Example 1 (Collinear Net Force — Same vs. Opposite Push & Acceleration)',
    sourceBadge: 'NCERT Exploration Ch 6 • Direct Example',
    pyqTag: 'CBSE 2M • Net Force Vector',
    content: `[STATEMENT]
Two students push a wooden crate of mass **$4\\text{ kg}$** resting on a frictionless ice sheet using forces **$F_1 = 10\\text{ N}$** and **$F_2 = 6\\text{ N}$**. Find the net force and acceleration when they push:
1. In the **same direction** (both East).
2. In **opposite directions** ($10\\text{ N}$ East, $6\\text{ N}$ West).
[/STATEMENT]

[DERIVATION]
1. **Case 1 — Same Direction (Both East):**
   Forces along the same line and sense add directly:
   $$F_{\\text{net}} = F_1 + F_2 = 10\\text{ N} + 6\\text{ N} = 16\\text{ N} \\text{ (East)}$$
   Acceleration:
   $$a_1 = \\frac{F_{\\text{net}}}{m} = \\frac{16}{4} = 4\\text{ m s}^{-2} \\text{ (East)}$$

2. **Case 2 — Opposite Directions ($10\\text{ N}$ East vs. $6\\text{ N}$ West):**
   Taking East as $+x$ and West as $-x$:
   $$F_{\\text{net}} = (+10\\text{ N}) + (-6\\text{ N}) = +4\\text{ N} \\text{ (East)}$$
   Acceleration:
   $$a_2 = \\frac{F_{\\text{net}}}{m} = \\frac{4}{4} = 1\\text{ m s}^{-2} \\text{ (East)}$$
[/DERIVATION]

[RESULT]
$$\\text{Same Direction: } F_{\\text{net}} = 16\\text{ N},\\ a = 4\\text{ m s}^{-2} \\qquad \\Big| \\qquad \\text{Opposite: } F_{\\text{net}} = 4\\text{ N East},\\ a = 1\\text{ m s}^{-2}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-ex-2',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'examples',
    title: 'Example 2 (Constant-Velocity Box Pushed Against Friction — $F_{\\text{net}} = 0$ Check)',
    sourceBadge: 'NCERT Exploration Ch 6 • Conceptual Core',
    pyqTag: 'CBSE High-Yield • 1st Law Trap',
    content: `[STATEMENT]
A shopkeeper pushes a heavy $20\\text{ kg}$ crate across a rough horizontal floor at a **steady constant velocity of $1.5\\text{ m s}^{-1}$** by applying a horizontal force of **$35\\text{ N}$**.
1. What is the **magnitude and direction of friction** acting on the crate?
2. What is the **net horizontal force** on the crate, and why does it keep moving?
[/STATEMENT]

[DERIVATION]
1. **Identify Acceleration from Steady Velocity:**
   Since the crate moves with **constant velocity** along a straight horizontal line ($\\Delta v = 0$), its acceleration is strictly **$a = 0$**.
2. **Apply Newton's Second Law ($F_{\\text{net}} = ma$):**
   $$F_{\\text{net}} = m\\,a = 20 \\times 0 = 0\\text{ N}$$
3. **Find Friction Force ($f$):**
   Since horizontal forces are applied force $F_{\\text{app}} = +35\\text{ N}$ (forward) and friction $f$ (opposing, backward):
   $$F_{\\text{net}} = F_{\\text{app}} - f = 0 \\implies f = F_{\\text{app}} = 35\\text{ N} \\text{ (opposite to motion)}$$
4. **Why It Keeps Moving:**
   By **Newton's First Law**, no unbalanced force is needed to maintain constant velocity—the $35\\text{ N}$ push only balances friction so that existing velocity ($1.5\\text{ m s}^{-1}$) persists unchanged!
[/DERIVATION]

[RESULT]
$$f = 35\\text{ N (Backward)} \\qquad \\Big| \\qquad F_{\\text{net}} = 0\\text{ N} \\implies \\text{Constant velocity } 1.5\\text{ m s}^{-1} \\text{ continues by Inertia}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-ex-3',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'examples',
    title: 'Example 3 (Car Acceleration From Rest & Emergency Braking Retardation Force)',
    sourceBadge: 'NCERT Exploration Ch 6 • Numerical',
    pyqTag: 'CBSE 3M • F = ma + Kinematics',
    content: `[STATEMENT]
A car of mass **$1000\\text{ kg}$** starts from rest and reaches a velocity of **$20\\text{ m s}^{-1}$** in **$10\\text{ s}$** under a steady net driving force. Immediately afterward, the driver applies brakes and stops the car in **$4\\text{ s}$**. Calculate the **net force** during:
1. The acceleration phase.
2. The braking phase.
[/STATEMENT]

[DERIVATION]
1. **Acceleration Phase ($u = 0,\\ v = 20\\text{ m s}^{-1},\\ t_1 = 10\\text{ s}$):**
   $$a_1 = \\frac{v - u}{t_1} = \\frac{20 - 0}{10} = +2\\text{ m s}^{-2}$$
   Net forward force:
   $$F_1 = m\\,a_1 = 1000 \\times (+2) = +2000\\text{ N}$$

2. **Braking Phase ($u_2 = 20\\text{ m s}^{-1},\\ v_2 = 0,\\ t_2 = 4\\text{ s}$):**
   $$a_2 = \\frac{v_2 - u_2}{t_2} = \\frac{0 - 20}{4} = -5\\text{ m s}^{-2}$$
   Net braking force:
   $$F_2 = m\\,a_2 = 1000 \\times (-5) = -5000\\text{ N}$$
   The negative sign shows the braking force acts **opposite to the direction of motion** with magnitude **$5000\\text{ N}$**.
[/DERIVATION]

[RESULT]
$$F_{\\text{accel}} = +2000\\text{ N (Forward)} \\qquad \\Big| \\qquad F_{\\text{brake}} = -5000\\text{ N (}5000\\text{ N Backward)}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-exc-1',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'exercises',
    title: 'Exercise 1 (Revise, Reflect, Refine — Two Masses Individually & Tied Together)',
    sourceBadge: 'NCERT Ch 6 Exercise • System Mass',
    pyqTag: 'CBSE 3M • Classic Board Problem',
    content: `[STATEMENT]
A constant force **$F$** produces an acceleration of **$6\\text{ m s}^{-2}$** when acting on mass $m_1$, and an acceleration of **$3\\text{ m s}^{-2}$** when acting on mass $m_2$. If $F = 12\\text{ N}$:
1. Find masses $m_1$ and $m_2$.
2. What acceleration will the same force $F = 12\\text{ N}$ produce if both masses are tied together as a single combined block?
[/STATEMENT]

[DERIVATION]
1. **Individual Masses Using $m = \\frac{F}{a}$:**
   $$m_1 = \\frac{12}{6} = 2\\text{ kg}, \\qquad m_2 = \\frac{12}{3} = 4\\text{ kg}$$

2. **Combined System Mass ($M = m_1 + m_2$):**
   $$M = 2\\text{ kg} + 4\\text{ kg} = 6\\text{ kg}$$

3. **Combined Acceleration:**
   $$a_{\\text{combined}} = \\frac{F}{m_1 + m_2} = \\frac{12}{6} = 2\\text{ m s}^{-2}$$
   Notice that tying both masses together increases inertia ($6\\text{ kg}$), making acceleration strictly smaller than either individual case ($2 < 3 < 6\\text{ m s}^{-2}$).
[/DERIVATION]

[RESULT]
$$m_1 = 2\\text{ kg},\\quad m_2 = 4\\text{ kg} \\qquad \\Big| \\qquad a_{\\text{combined}} = 2\\text{ m s}^{-2}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-exc-2',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'exercises',
    title: 'Exercise 2 (Cricket Ball Momentum Change — Quick Stop vs. Cushioned Catch)',
    sourceBadge: 'NCERT Ch 6 Exercise • Impulse & Units',
    pyqTag: 'CBSE 3M • Gram-to-kg Trap',
    content: `[STATEMENT]
A cricket ball of mass **$150\\text{ g}$** moving horizontally at **$20\\text{ m s}^{-1}$** is caught and brought to rest. Compare the average stopping force exerted by the fielder's hands if the ball is stopped in:
1. **$0.1\\text{ s}$** (hands held stiff).
2. **$0.5\\text{ s}$** (hands pulled backward smoothly).
[/STATEMENT]

[DERIVATION]
**Step 1 — Convert Mass to SI Units ($\\text{kg}$):**
$$m = 150\\text{ g} = \\frac{150}{1000}\\text{ kg} = 0.15\\text{ kg}$$
Change in momentum ($u = 20\\text{ m s}^{-1},\\ v = 0$):
$$|\\Delta p| = |m(v - u)| = 0.15 \\times |0 - 20| = 3.0\\text{ kg m s}^{-1}$$

**Step 2 — Force in Rigid Catch ($\\Delta t_1 = 0.1\\text{ s}$):**
$$F_1 = \\frac{|\\Delta p|}{\\Delta t_1} = \\frac{3.0}{0.1} = 30\\text{ N}$$

**Step 3 — Force in Cushioned Catch ($\\Delta t_2 = 0.5\\text{ s}$):**
$$F_2 = \\frac{|\\Delta p|}{\\Delta t_2} = \\frac{3.0}{0.5} = 6\\text{ N}$$

Increasing stopping time by $5\\times$ (from $0.1\\text{ s}$ to $0.5\\text{ s}$) cuts peak stopping force by $5\\times$ (from $30\\text{ N}$ down to $6\\text{ N}$).
[/DERIVATION]

[RESULT]
$$|\\Delta p| = 3.0\\text{ kg m s}^{-1} \\qquad \\Big| \\qquad F_{0.1\\text{ s}} = 30\\text{ N} \\quad \\text{vs.} \\quad F_{0.5\\text{ s}} = 6\\text{ N}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-exc-3',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'exercises',
    title: "Exercise 3 (Newton's Third Law Unequal Recoil — Wheeled Chair Pushing Heavy Table)",
    sourceBadge: 'NCERT Ch 6 Exercise • Force Pairs',
    pyqTag: 'CBSE High-Yield • Ratio a₁/a₂',
    content: `[STATEMENT]
A student sitting on a frictionless rolling chair (combined mass $m_1 = 60\\text{ kg}$) pushes forward on a heavy rolling lab table ($m_2 = 180\\text{ kg}$) with a steady horizontal force of **$90\\text{ N}$**.
1. What force does the table exert back on the student/chair?
2. Find the initial acceleration of **each object** and their acceleration ratio $a_1 : a_2$.
[/STATEMENT]

[DERIVATION]
1. **Reaction Force Using Newton's Third Law:**
   Since the student pushes the table forward with $F_{12} = +90\\text{ N}$, the table simultaneously pushes the student/chair **backward** with equal magnitude:
   $$F_{21} = -90\\text{ N} \\quad (90\\text{ N backward})$$

2. **Individual Accelerations ($a = F/m$):**
   - Student + chair ($m_1 = 60\\text{ kg}$):
     $$a_1 = \\frac{90}{60} = 1.5\\text{ m s}^{-2} \\text{ (backward)}$$
   - Heavy table ($m_2 = 180\\text{ kg}$):
     $$a_2 = \\frac{90}{180} = 0.5\\text{ m s}^{-2} \\text{ (forward)}$$

3. **Acceleration Ratio:**
   $$\\frac{a_1}{a_2} = \\frac{1.5}{0.5} = \\frac{180}{60} = 3 : 1$$
[/DERIVATION]

[RESULT]
$$|F_{21}| = 90\\text{ N (Backward)} \\qquad \\Big| \\qquad a_1 = 1.5\\text{ m s}^{-2},\\quad a_2 = 0.5\\text{ m s}^{-2} \\quad (a_1 : a_2 = 3 : 1)$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 3: 10 HIGH-YIELD CBQs (Assertion-Reason, Case Study, Graph, Found.)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-2-cbq-1',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason: Why Equal & Opposite Action–Reaction Pairs Never Cancel)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • Top Trap',
    content: `[STATEMENT]
**Assertion (A):** Although action and reaction forces are always equal in magnitude and opposite in direction, they never cancel each other to yield zero net acceleration.

**Reason (R):** Action and reaction forces always act simultaneously on two different interacting bodies, whereas only forces acting on the *same* single body can cancel.

Choose the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) A is false, R is true.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Step-by-Step Solution & Concept Check</summary>

1. To compute acceleration of Body $B$, Newton's Second Law ($a_B = \\Sigma F_{\\text{on } B}/m_B$) sums **only forces acting on Body $B$**.
2. Here $\\vec{F}_{A \\to B}$ acts on Body $B$, whereas reaction $\\vec{F}_{B \\to A}$ acts on Body $A$—so Body $B$ feels $\\vec{F}_{A \\to B}$ unopposed by $\\vec{F}_{B \\to A}$!
3. Both **A** and **R** are true, and **R** directly explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-2',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason: Can a Moving Object Have Zero Net Force?)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • 1st Law',
    content: `[STATEMENT]
**Assertion (A):** A deep-space probe drifting at constant speed **$12,000\\text{ m s}^{-1}$** in a straight line requires zero engine thrust ($F_{\\text{net}} = 0$).

**Reason (R):** Net zero force produces zero acceleration ($a = 0$), which means velocity stays constant—not necessarily zero!

Identify the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) Both A and R are false.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Step-by-Step Solution</summary>

1. In vacuum, friction/drag is zero, so zero engine thrust gives $F_{\\text{net}} = 0$.
2. By Newton's First & Second Laws, $a = F_{\\text{net}}/m = 0$, keeping velocity fixed at $12,000\\text{ m s}^{-1}$ straight ahead.
3. Hence both **A** and **R** are true and **R** correctly explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-3',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 3 (Case Study: Car Collision Physics, Seat Belts & Airbag Deployment)',
    sourceBadge: 'CBSE Class IX • Case-Study (4M)',
    pyqTag: 'Case Study • Impulse & Inertia',
    content: `[STATEMENT]
During a crash-test evaluation, a test dummy of mass **$70\\text{ kg}$** inside a car moving at **$20\\text{ m s}^{-1}$** comes to a complete halt during impact.

1. Why does the unstrapped dummy shoot toward the windshield when the bumper stops suddenly?
2. With only a rigid dashboard impact, stopping occurs in **$0.04\\text{ s}$**. When the airbag deploys alongside the seat belt, stopping time extends to **$0.20\\text{ s}$**. Compare the average impact force on the dummy in both cases.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Full Case-Study Calculations</summary>

1. **Inertia of Motion:** When the car structure stops abruptly, the dummy tends to retain its forward velocity of $20\\text{ m s}^{-1}$ due to inertia of motion unless restrained by an opposing seat-belt/airbag force.
2. **Momentum Change:**
   $$|\\Delta p| = m\\,|0 - 20| = 70 \\times 20 = 1400\\text{ kg m s}^{-1}$$
3. **Rigid Impact ($\\Delta t_1 = 0.04\\text{ s}$):**
   $$F_{\\text{rigid}} = \\frac{1400}{0.04} = 35,000\\text{ N}$$
4. **Airbag + Seat Belt ($\\Delta t_2 = 0.20\\text{ s}$):**
   $$F_{\\text{airbag}} = \\frac{1400}{0.20} = 7,000\\text{ N}$$
   Extending stopping duration $5\\times$ reduces dangerous impact force by **$80\\%$**!
</details>
[/DERIVATION]

[RESULT]
$$\\text{Inertia of Motion} \\qquad \\Big| \\qquad F_{\\text{rigid}} = 35,000\\text{ N} \\quad \\text{vs.} \\quad F_{\\text{airbag}} = 7,000\\text{ N}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-4',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 4 (Graph CBQ: Reading Mass from Force–Acceleration & $a\\text{–}F$ Slopes)',
    sourceBadge: 'CBSE Class IX • Graph CBQ | JEE Foundation',
    pyqTag: 'Graph Interpretation • Slope Analysis',
    content: `[STATEMENT]
In a lab experiment, two carts $P$ and $Q$ are pulled on an air track, and linear $F_{\\text{net}}$ (on vertical $y$-axis) vs. acceleration $a$ (on horizontal $x$-axis) graphs are plotted:
- Line for Cart $P$ passes through $(0, 0)$ and $(4\\text{ m s}^{-2}, 10\\text{ N})$.
- Line for Cart $Q$ passes through $(0, 0)$ and $(5\\text{ m s}^{-2}, 25\\text{ N})$.

Find the mass of each cart and determine which cart has **greater inertia**.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand $F\\text{–}a$ Graph Slope Derivation</summary>

Since $F = m\\,a$, plotting $F$ on the $y$-axis and $a$ on the $x$-axis gives a straight line through the origin whose **slope $= \\frac{\\Delta F}{\\Delta a} = m$**!
1. **Mass of Cart $P$:**
   $$m_P = \\frac{10\\text{ N}}{4\\text{ m s}^{-2}} = 2.5\\text{ kg}$$
2. **Mass of Cart $Q$:**
   $$m_Q = \\frac{25\\text{ N}}{5\\text{ m s}^{-2}} = 5.0\\text{ kg}$$
3. **Greater Inertia:** Because $m_Q = 5.0\\text{ kg} > m_P = 2.5\\text{ kg}$ (steeper slope on $F\\text{–}a$), **Cart $Q$ has twice as much inertia**. *(Watch out: if $a$ is plotted on the vertical axis and $F$ on the horizontal axis, then $\\text{slope} = 1/m$, so the **gentler** line is heavier!)*
</details>
[/DERIVATION]

[RESULT]
$$m_P = 2.5\\text{ kg},\\quad m_Q = 5.0\\text{ kg} \\qquad \\Big| \\qquad \\text{Cart } Q \\text{ has greater inertia (}2\\times\\text{)}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-5',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 5 (Graph CBQ: Determining Net Force From a Multi-Segment $v\\text{–}t$ Graph)',
    sourceBadge: 'CBSE Class IX • Graph CBQ',
    pyqTag: 'CBSE High-Yield • v-t → F = ma',
    content: `[STATEMENT]
A **$2\\text{ kg}$** laboratory trolley moves along a straight rail with the following Velocity–Time ($v\\text{–}t$) profile:
- **$t = 0$ to $4\\text{ s}$:** velocity increases linearly from $0$ to $12\\text{ m s}^{-1}$.
- **$t = 4\\text{ s}$ to $9\\text{ s}$:** velocity remains constant at $12\\text{ m s}^{-1}$.
- **$t = 9\\text{ s}$ to $11\\text{ s}$:** velocity drops linearly from $12\\text{ m s}^{-1}$ to $0$.

Calculate the **net force** acting on the trolley during each of the three intervals.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Interval-by-Interval Force Calculation</summary>

Remember $a = \\text{Slope of } v\\text{–}t$ and $F_{\\text{net}} = m\\,a$:
1. **Interval $0\\text{–}4\\text{ s}$:**
   $$a_1 = \\frac{12 - 0}{4 - 0} = +3\\text{ m s}^{-2} \\implies F_1 = 2 \\times 3 = +6\\text{ N}$$
2. **Interval $4\\text{–}9\\text{ s}$ (Flat Horizontal $v\\text{–}t$):**
   $$a_2 = 0\\text{ m s}^{-2} \\implies F_2 = 0\\text{ N}$$
3. **Interval $9\\text{–}11\\text{ s}$:**
   $$a_3 = \\frac{0 - 12}{11 - 9} = -6\\text{ m s}^{-2} \\implies F_3 = 2 \\times (-6) = -12\\text{ N}$$
</details>
[/DERIVATION]

[RESULT]
$$F_{0\\text{–}4\\text{ s}} = +6\\text{ N}, \\qquad F_{4\\text{–}9\\text{ s}} = 0\\text{ N}, \\qquad F_{9\\text{–}11\\text{ s}} = -12\\text{ N}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-6',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 6 (Friction Threshold: Resting Below Limit vs. Accelerating Above Limit)',
    sourceBadge: 'CBSE Class IX • CBQ | Foundation Friction',
    pyqTag: 'Conceptual Numerical • Friction Limit',
    content: `[STATEMENT]
A **$5\\text{ kg}$** wooden box rests on a rough floor whose maximum friction opposition is **$18\\text{ N}$**. Find the **actual friction force** and **acceleration** of the box if a student pushes horizontally with:
1. **$F_{\\text{app}} = 12\\text{ N}$**
2. **$F_{\\text{app}} = 33\\text{ N}$** (assuming sliding friction remains $18\\text{ N}$).
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Threshold Analysis</summary>

1. **Case 1 ($F_{\\text{app}} = 12\\text{ N} < 18\\text{ N}$):**
   Friction is self-adjusting up to $18\\text{ N}$! It never pushes back *more* than the applied push to make the box slide backward. Thus static friction adjusts to **$f = 12\\text{ N}$**, giving $F_{\\text{net}} = 12 - 12 = 0\\text{ N}$ and **$a = 0\\text{ m s}^{-2}$**.
2. **Case 2 ($F_{\\text{app}} = 33\\text{ N} > 18\\text{ N}$):**
   Applied push overcomes friction ($f = 18\\text{ N}$):
   $$F_{\\text{net}} = 33 - 18 = 15\\text{ N} \\implies a = \\frac{15}{5} = 3\\text{ m s}^{-2}$$
</details>
[/DERIVATION]

[RESULT]
$$12\\text{ N Push: } f = 12\\text{ N},\\ a = 0 \\qquad \\Big| \\qquad 33\\text{ N Push: } f = 18\\text{ N},\\ a = 3\\text{ m s}^{-2}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-7',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 7 (Two-Block Contact System — System Acceleration & Internal Contact Force)',
    sourceBadge: 'JEE/NEET Foundation • Connected Bodies',
    pyqTag: 'Foundation 2-Step • System + FBD',
    content: `[STATEMENT]
Two blocks of masses **$m_1 = 2\\text{ kg}$** and **$m_2 = 3\\text{ kg}$** rest in contact on a frictionless horizontal table. A horizontal force **$F = 25\\text{ N}$** pushes Block $m_1$ rightward against Block $m_2$. Calculate:
1. The **common acceleration ($a$)** of both blocks.
2. The **internal contact force ($N_{12}$)** pushing Block $m_2$ forward.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand System & Free-Body Derivation</summary>

1. **System Acceleration ($m_1 + m_2$ Together):**
   Internal contact forces between $m_1$ and $m_2$ cancel inside the whole system:
   $$a = \\frac{F}{m_1 + m_2} = \\frac{25}{2 + 3} = \\frac{25}{5} = 5\\text{ m s}^{-2}$$
2. **Isolate Block $m_2$ Alone ($F_{\\text{on } m_2} = N_{12}$):**
   Only the push from Block $m_1$ moves Block $m_2$ at $a = 5\\text{ m s}^{-2}$:
   $$N_{12} = m_2\\,a = 3 \\times 5 = 15\\text{ N}$$
   *(Check on $m_1$: $F - N_{21} = 25 - 15 = 10\\text{ N} = 2 \\times 5$, verified!)*
</details>
[/DERIVATION]

[RESULT]
$$a = 5\\text{ m s}^{-2} \\qquad \\Big| \\qquad \\text{Contact Force } N_{12} = 15\\text{ N}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-8',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 8 (Momentum & Equal Braking Force Trap — Truck vs. Car Stopping Time)',
    sourceBadge: 'CBSE Class IX • Foundation Comparison',
    pyqTag: 'Conceptual Comparison • F = Δp/t',
    content: `[STATEMENT]
An empty car ($m = 900\\text{ kg}$) moving at **$20\\text{ m s}^{-1}$** and a loaded truck ($M = 2700\\text{ kg}$) moving at **$10\\text{ m s}^{-1}$** are brought to rest by the **exact same constant braking force $F$**. Find the ratio of:
1. Their initial momenta ($p_{\\text{truck}} : p_{\\text{car}}$).
2. Their stopping times ($t_{\\text{truck}} : t_{\\text{car}}$).
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Momentum Ratio Derivation</summary>

1. **Initial Momenta ($p = mv$):**
   $$p_{\\text{truck}} = 2700 \\times 10 = 27,000\\text{ kg m s}^{-1}, \\qquad p_{\\text{car}} = 900 \\times 20 = 18,000\\text{ kg m s}^{-1}$$
   $$\\frac{p_{\\text{truck}}}{p_{\\text{car}}} = \\frac{27,000}{18,000} = \\frac{3}{2} = 3 : 2$$
2. **Stopping Times Under Equal Braking Force $F$:**
   From $F = \\frac{\\Delta p}{t} \\implies t = \\frac{p_i}{F} \\propto p_i$:
   $$\\frac{t_{\\text{truck}}}{t_{\\text{car}}} = \\frac{p_{\\text{truck}}}{p_{\\text{car}}} = 3 : 2$$
</details>
[/DERIVATION]

[RESULT]
$$p_{\\text{truck}} : p_{\\text{car}} = 3 : 2 \\qquad \\Big| \\qquad t_{\\text{truck}} : t_{\\text{car}} = 3 : 2$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-9',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: "CBQ 9 (Newton's Third Law Classic Paradox: Why Does a Horse-Drawn Cart Move?)",
    sourceBadge: 'CBSE Class IX • Classic Reasoning',
    pyqTag: '3rd Law Reasoning • External Push',
    content: `[STATEMENT]
A student argues: *"Since the cart pulls backward on the horse with a force $T$ equal and opposite to the forward force $T$ with which the horse pulls the cart, how can the cart ever accelerate forward?"* Explain the flaw in the student's reasoning by identifying **which forces act on the cart alone** and **on the horse alone**.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Free-Body Analysis of Cart vs. Horse</summary>

1. **Forces acting on the Cart alone:** Forward harness pull $T$ (by the horse) minus small backward wheel friction $f_{\\text{cart}}$. The cart does **NOT** feel the backward force $T$ that acts on the horse! Whenever $T > f_{\\text{cart}}$, the **cart accelerates forward**.
2. **Forces acting on the Horse alone:** Forward static friction $f_{\\text{ground}}$ (ground pushing horse's hooves forward because hooves push ground backward) minus backward harness pull $T$.
3. Thus the **entire horse + cart system** accelerates forward because **ground push on hooves exceeds cart wheel friction**:
   $$F_{\\text{net (system)}} = f_{\\text{ground on horse}} - f_{\\text{road on cart}} > 0$$
</details>
[/DERIVATION]

[RESULT]
$$\\text{Cart feels forward } T - f_{\\text{cart}} > 0; \\quad \\text{External ground reaction on hooves drives the system forward}$$
[/RESULT]`,
  },

  {
    id: 'ix-2-cbq-10',
    classLevel: 'IX',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 10 (Two Ice Skaters Push Off — Equal Mutual Impulse & Recoil Speed Ratio)',
    sourceBadge: 'CBSE Class IX • Foundation Multi-Step',
    pyqTag: '3rd Law + Kinematics • Ice Skaters',
    content: `[STATEMENT]
Two skaters, Rhea ($m_1 = 40\\text{ kg}$) and Kabir ($m_2 = 60\\text{ kg}$), stand facing each other at rest on frictionless ice. They push off each other with a constant mutual force of **$120\\text{ N}$** lasting **$0.5\\text{ s}$**. Calculate:
1. Each skater's **acceleration** during the push.
2. Each skater's **separation speed** right after letting go ($t = 0.5\\text{ s}$), and notice whose momentum magnitude is larger.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Skaters Push-Off Derivation</summary>

1. **Accelerations During the $0.5\\text{ s}$ Push ($|F| = 120\\text{ N}$ on Both):**
   $$a_1 = \\frac{120}{40} = 3.0\\text{ m s}^{-2}, \\qquad a_2 = \\frac{120}{60} = 2.0\\text{ m s}^{-2}$$
2. **Final Speeds ($v = u + at$ with $u = 0,\\ t = 0.5\\text{ s}$):**
   $$v_1 = 3.0 \\times 0.5 = 1.5\\text{ m s}^{-1}, \\qquad v_2 = 2.0 \\times 0.5 = 1.0\\text{ m s}^{-1}$$
3. **Momentum Check:**
   $$p_1 = 40 \\times 1.5 = 60\\text{ kg m s}^{-1} \\text{ (left)}, \\qquad p_2 = 60 \\times 1.0 = 60\\text{ kg m s}^{-1} \\text{ (right)}$$
   Notice both gain **identical magnitude of momentum ($60\\text{ kg m s}^{-1}$)** in opposite directions, while the lighter skater gains higher speed!
</details>
[/DERIVATION]

[RESULT]
$$a_1 = 3\\text{ m s}^{-2},\\ v_1 = 1.5\\text{ m s}^{-1} \\qquad \\Big| \\qquad a_2 = 2\\text{ m s}^{-2},\\ v_2 = 1.0\\text{ m s}^{-1} \\quad (|p_1| = |p_2| = 60\\text{ kg m s}^{-1})$$
[/RESULT]`,
  },
];
