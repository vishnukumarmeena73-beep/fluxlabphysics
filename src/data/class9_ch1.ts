/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class IX Physics (NCERT 2026–27 "Exploration" Edition)
 * Chapter 1 (NCERT Ch 4): Describing Motion Around Us
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS9_CH1_DRIVE_LINK =
  'https://drive.google.com/drive/search?q=NCERT+Class+9+Science+Exploration+Chapter+4+Describing+Motion+Around+Us';

/* ==========================================================================
   1. PUBLICATION-GRADE INLINE SVG DIAGRAMS (UNIQUE IDs, ZERO CLIPPING)
   ========================================================================== */
export const CLASS9_CH1_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  IX9_DISTANCE_DISPLACEMENT: {
    caption:
      'Figure: Path Length (Distance ACB along the curved trajectory) vs. Shortest Directed Vector (Displacement AB) from origin O.',
    svg: `<svg viewBox="0 0 600 260" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch1-dd-disp" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <marker id="ix9-ch1-dd-path" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <linearGradient id="ix9-ch1-dd-fill" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2563eb" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <rect width="600" height="260" rx="10" fill="#ffffff"/>
  <g stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3">
    <line x1="60" y1="40" x2="60" y2="215"/>
    <line x1="180" y1="40" x2="180" y2="215"/>
    <line x1="300" y1="40" x2="300" y2="215"/>
    <line x1="420" y1="40" x2="420" y2="215"/>
    <line x1="540" y1="40" x2="540" y2="215"/>
    <line x1="40" y1="90" x2="560" y2="90"/>
    <line x1="40" y1="150" x2="560" y2="150"/>
  </g>
  <line x1="42" y1="196" x2="558" y2="196" stroke="#64748b" stroke-width="1.5"/>
  <text x="546" y="214" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="600" fill="#475569">Reference Axis (m)</text>

  <!-- Curved Distance Path A -> C -> B -->
  <path d="M 110 170 C 170 48, 360 44, 490 130 L 110 170 Z" fill="url(#ix9-ch1-dd-fill)"/>
  <path d="M 110 170 C 170 48, 360 44, 490 130" fill="none" stroke="#2563eb" stroke-width="3" marker-mid="url(#ix9-ch1-dd-path)"/>

  <!-- Shortest Straight-Line Displacement Vector A -> B -->
  <line x1="110" y1="170" x2="482" y2="131" stroke="#059669" stroke-width="3" marker-end="url(#ix9-ch1-dd-disp)"/>

  <!-- Key Points -->
  <circle cx="110" cy="170" r="6" fill="#1e293b" stroke="#ffffff" stroke-width="2"/>
  <circle cx="295" cy="79" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="490" cy="130" r="6" fill="#059669" stroke="#ffffff" stroke-width="2"/>

  <!-- Pill Badges -->
  <rect x="64" y="180" width="94" height="22" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="111" y="195" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Start A (t = 0)</text>

  <rect x="444" y="141" width="92" height="22" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="490" y="156" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Final B (t)</text>

  <rect x="195" y="42" width="206" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="298" y="58" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">Distance (Path ACB): Actual Path</text>

  <rect x="206" y="156" width="218" height="24" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="315" y="172" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#047857">Displacement (AB): Shortest Vector</text>
</svg>`,
  },

  IX9_VT_TRAPEZIUM: {
    caption:
      'Figure: Velocity–Time (v–t) Trapezium OABD under uniform acceleration a — slope equals a and shaded area equals displacement s = ut + ½at².',
    svg: `<svg viewBox="0 0 600 300" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch1-vt-ax" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect width="600" height="300" rx="10" fill="#ffffff"/>
  <g stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3">
    <line x1="170" y1="36" x2="170" y2="245"/>
    <line x1="270" y1="36" x2="270" y2="245"/>
    <line x1="370" y1="36" x2="370" y2="245"/>
    <line x1="470" y1="36" x2="470" y2="245"/>
    <line x1="95" y1="108" x2="530" y2="108"/>
    <line x1="95" y1="175" x2="530" y2="175"/>
  </g>

  <!-- Rectangle Area u*t -->
  <rect x="95" y="175" width="375" height="70" fill="#0284c7" fill-opacity="0.14"/>
  <!-- Triangle Area 1/2 a t^2 -->
  <polygon points="95,175 470,66 470,175" fill="#059669" fill-opacity="0.18"/>

  <!-- Dashed Construction Guides -->
  <line x1="95" y1="175" x2="470" y2="175" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="470" y1="66" x2="470" y2="245" stroke="#475569" stroke-width="1.6" stroke-dasharray="4 4"/>
  <line x1="95" y1="66" x2="470" y2="66" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>

  <!-- Main Velocity-Time Line A -> B -->
  <line x1="95" y1="175" x2="470" y2="66" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>

  <!-- Axes -->
  <line x1="95" y1="245" x2="546" y2="245" stroke="#1e293b" stroke-width="2" marker-end="url(#ix9-ch1-vt-ax)"/>
  <line x1="95" y1="245" x2="95" y2="30" stroke="#1e293b" stroke-width="2" marker-end="url(#ix9-ch1-vt-ax)"/>

  <!-- Vertices & Labels -->
  <circle cx="95" cy="175" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="470" cy="66" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="470" cy="175" r="4" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="470" cy="245" r="4" fill="#1e293b"/>

  <text x="82" y="262" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#334155">O (0,0)</text>
  <text x="84" y="180" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0284c7">A (u)</text>
  <text x="84" y="70" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#2563eb">v</text>
  <text x="470" y="54" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">B (t, v)</text>
  <text x="484" y="180" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#047857">C</text>
  <text x="470" y="264" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">D (t)</text>
  <text x="552" y="250" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">Time t</text>
  <text x="108" y="34" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">Velocity v (m/s)</text>

  <!-- Area & Slope Pill Annotations -->
  <rect x="215" y="198" width="140" height="24" rx="5" fill="#ffffff" fill-opacity="0.94" stroke="#7dd3fc"/>
  <text x="285" y="214" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">Area(OACD) = u · t</text>

  <rect x="275" y="128" width="164" height="24" rx="5" fill="#ffffff" fill-opacity="0.94" stroke="#6ee7b7"/>
  <text x="357" y="144" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#047857">Area(ABC) = ½ · t · (at)</text>

  <rect x="478" y="110" width="96" height="22" rx="5" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="526" y="125" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#047857">BC = v − u = at</text>

  <rect x="148" y="66" width="144" height="24" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="220" y="82" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">Slope(AB) = a = (v−u)/t</text>
</svg>`,
  },

  IX9_UNIFORM_CIRCULAR: {
    caption:
      'Figure: Uniform Circular Motion — constant speed |v| around radius r with continuous tangential velocity direction change and inward centripetal acceleration a_c.',
    svg: `<svg viewBox="0 0 600 290" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch1-ucm-v" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <marker id="ix9-ch1-ucm-a" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect width="600" height="290" rx="10" fill="#ffffff"/>

  <!-- Circular Trajectory -->
  <circle cx="300" cy="145" r="88" fill="#f8fafc" stroke="#334155" stroke-width="2.4" stroke-dasharray="6 4"/>
  <circle cx="300" cy="145" r="4.5" fill="#0f172a"/>
  <text x="309" y="159" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f172a">Centre O</text>

  <!-- Radius r -->
  <line x1="300" y1="145" x2="362" y2="83" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="339" y="114" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#475569">r</text>

  <!-- Top Point: Tangent Left, Centripetal Down -->
  <line x1="300" y1="57" x2="230" y2="57" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ix9-ch1-ucm-v)"/>
  <line x1="300" y1="57" x2="300" y2="96" stroke="#e11d48" stroke-width="2.4" marker-end="url(#ix9-ch1-ucm-a)"/>
  <circle cx="300" cy="57" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <text x="220" y="45" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">v⃗ (tangent)</text>

  <!-- Right Point: Tangent Up, Centripetal Left -->
  <line x1="388" y1="145" x2="388" y2="75" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ix9-ch1-ucm-v)"/>
  <line x1="388" y1="145" x2="349" y2="145" stroke="#e11d48" stroke-width="2.4" marker-end="url(#ix9-ch1-ucm-a)"/>
  <circle cx="388" cy="145" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <text x="398" y="84" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">v⃗ (tangent)</text>

  <!-- Bottom Point: Tangent Right, Centripetal Up -->
  <line x1="300" y1="233" x2="370" y2="233" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ix9-ch1-ucm-v)"/>
  <line x1="300" y1="233" x2="300" y2="194" stroke="#e11d48" stroke-width="2.4" marker-end="url(#ix9-ch1-ucm-a)"/>
  <circle cx="300" cy="233" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <text x="374" y="250" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">v⃗ (tangent)</text>

  <!-- Left Point: Tangent Down, Centripetal Right -->
  <line x1="212" y1="145" x2="212" y2="215" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ix9-ch1-ucm-v)"/>
  <line x1="212" y1="145" x2="251" y2="145" stroke="#e11d48" stroke-width="2.4" marker-end="url(#ix9-ch1-ucm-a)"/>
  <circle cx="212" cy="145" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
  <text x="200" y="218" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">v⃗ (tangent)</text>

  <!-- Legend / Centripetal Callout -->
  <rect x="34" y="24" width="160" height="40" rx="7" fill="#fff1f2" stroke="#fda4af"/>
  <text x="114" y="40" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#be123c">Inward Acceleration a⃗_c</text>
  <text x="114" y="56" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#9f1239">⊥ to v⃗ at every point</text>

  <rect x="412" y="220" width="166" height="40" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="495" y="236" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">v = 2πr / T (Constant |v|)</text>
  <text x="495" y="252" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#1e40af">Accelerated due to direction</text>
</svg>`,
  },
};

/* ==========================================================================
   2. CLASS IX CHAPTER 1 ENTRIES (6 NOTES + 6 EXAMPLES/EXERCISES + 10 CBQs)
   ========================================================================== */
export const CLASS9_CH1_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     SECTION 1: 6 CHAPTER NOTES (category: 'derivations')
     ------------------------------------------------------------------------ */
  {
    id: 'ix-1-not-1',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'derivations',
    title: 'Note 1.1: Motion in a Straight Line, Position, Distance & Displacement',
    sourceBadge: 'NCERT Exploration Ch 4 • Core Theory',
    pyqTag: 'CBSE Foundation • Core Concept',
    content: `[STATEMENT]
An object is said to be in **motion** if its position changes continuously with respect to a fixed **reference point (origin $O$)** as time passes. Motion and rest are **relative**—a passenger sitting inside a moving bus is at rest relative to fellow passengers, yet in motion relative to trees outside.

1. **Reference Point & Sign Convention in 1D Motion:**
   Along a straight line (number line), choose a convenient origin $O$ ($x = 0$):
   - Positions to the right of $O$ are taken as **positive ($+x$)**.
   - Positions to the left of $O$ are taken as **negative ($-x$)**.
2. **Distance (Path Length):** The total length of the actual path traversed by the body between its initial and final positions.
3. **Displacement ($\\Delta x$):** The shortest straight-line separation directed from the initial position ($x_i$) to the final position ($x_f$):
   $$\\Delta x = x_f - x_i$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_DISTANCE_DISPLACEMENT]

### Distance vs. Displacement — Key Comparison
| Property | Distance (Path Length) | Displacement ($\\Delta x = x_f - x_i$) |
| :--- | :--- | :--- |
| **Definition** | Total length of the actual path covered | Shortest straight-line vector from initial to final point |
| **Quantity Type** | Scalar (magnitude only) | Vector (magnitude + specific direction) |
| **SI Unit** | metre ($\\text{m}$) | metre ($\\text{m}$) |
| **Zero / Negative Values** | Never zero or negative once motion starts ($> 0$) | Can be **positive, negative, or zero** |
| **Round Trip ($x_f = x_i$)** | Non-zero ($= 2 \\times \\text{one-way length}$) | Strictly **zero** ($0\\text{ m}$) |

**Board Tip:** For straight-line motion in **one single fixed direction** (no turning back), magnitude of displacement is exactly equal to distance covered. The instant an object reverses direction (e.g., an athlete completes a lap or a ball returns to the thrower's hand), distance keeps increasing while displacement drops back toward zero!

**Common Mistake:** Students often write that distance and displacement have the same magnitude everywhere, or write displacement without a sign. Always check the inequality:
$$\\text{Distance} \\ge |\\text{Displacement}|$$
[/DERIVATION]

[RESULT]
$$\\Delta x = x_f - x_i \\qquad \\text{and} \\qquad \\text{Distance} \\ge |\\text{Displacement}|$$
[/RESULT]`,
  },

  {
    id: 'ix-1-not-2',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'derivations',
    title: 'Note 1.2: Speed, Velocity & Rate of Change (Including Instantaneous Velocity)',
    sourceBadge: 'NCERT Exploration Ch 4 • Core Theory',
    pyqTag: 'CBSE High-Yield • Conversion & Ratios',
    content: `[STATEMENT]
How fast does position change? Depending on whether direction matters, physics defines **speed** (scalar) and **velocity** (vector):
1. **Uniform Motion:** Equal distances covered in equal intervals of time in the same direction (constant velocity).
2. **Non-Uniform Motion:** Unequal distances covered in equal intervals of time (or changing direction).
3. **Average Speed:** Total path length divided by total time taken:
   $$v_{\\text{avg}} = \\frac{\\text{Total Distance}}{\\text{Total Time}}$$
4. **Average Velocity:** Net displacement divided by total elapsed time:
   $$\\vec{v}_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t} = \\frac{x_f - x_i}{t_f - t_i}$$
[/STATEMENT]

[DERIVATION]
### Unit Conversion Shortcut: $\\text{km h}^{-1} \\leftrightarrow \\text{m s}^{-1}$
Since $1\\text{ km} = 1000\\text{ m}$ and $1\\text{ h} = 3600\\text{ s}$:
$$1\\text{ km h}^{-1} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{5}{18}\\text{ m s}^{-1}$$
- To convert **from $\\text{km h}^{-1}$ to $\\text{m s}^{-1}$**, multiply by **$\\frac{5}{18}$** (e.g., $72\\text{ km h}^{-1} = 72 \\times \\frac{5}{18} = 20\\text{ m s}^{-1}$).
- To convert **from $\\text{m s}^{-1}$ to $\\text{km h}^{-1}$**, multiply by **$\\frac{18}{5}$** (e.g., $15\\text{ m s}^{-1} = 15 \\times \\frac{18}{5} = 54\\text{ km h}^{-1}$).

### Instantaneous Velocity (Velocity at an Instant)
Real vehicles rarely keep constant velocity throughout a trip. A car's **speedometer** shows its **instantaneous speed** at that tiny instant ($\\Delta t \\to 0$). Combining that instantaneous speed with the direction of travel at that exact moment gives **instantaneous velocity**—graphically equal to the slope of the tangent to the position–time ($x\\text{–}t$) curve at that instant.

### Average Speed vs. Average Velocity
| Feature | Average Speed | Average Velocity |
| :--- | :--- | :--- |
| **Formula** | $\\dfrac{\\text{Total Distance}}{\\text{Total Time}}$ | $\\dfrac{\\text{Net Displacement } (x_f - x_i)}{\\text{Total Time}}$ |
| **Type** | Scalar ($\\ge 0$) | Vector (carries $+$ or $-$ sign) |
| **Closed Loop ($x_f = x_i$)** | Positive ($> 0$) | Strictly **Zero** ($0\\text{ m s}^{-1}$) |
| **Equality Condition** | $\\text{Average Speed} \\ge |\\text{Average Velocity}|$; equal only in one-way straight motion |

**Common Mistake:** Never compute average speed for equal **distances** at speeds $v_1$ and $v_2$ using the arithmetic mean $\\frac{v_1+v_2}{2}$. For equal path segments, use the harmonic mean $v_{\\text{avg}} = \\frac{2v_1v_2}{v_1+v_2}$.
[/DERIVATION]

[RESULT]
$$1\\text{ km h}^{-1} = \\frac{5}{18}\\text{ m s}^{-1} \\qquad \\Big| \\qquad v_{\\text{avg (equal dist.)}} = \\frac{2v_1 v_2}{v_1 + v_2}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-not-3',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'derivations',
    title: 'Note 1.3: Acceleration, Retardation & Free Fall ($g = 9.8\\text{ m s}^{-2}$)',
    sourceBadge: 'NCERT Exploration Ch 4 • Core Theory',
    pyqTag: 'CBSE 3M • Sign Traps & Free Fall',
    content: `[STATEMENT]
Whenever velocity changes in **magnitude**, **direction**, or **both**, the motion is **accelerated**. **Acceleration ($a$)** measures how fast velocity changes per unit time:
$$a = \\frac{v - u}{t}$$
where $u$ is initial velocity, $v$ is final velocity, $t$ is time taken, and the SI unit is **$\\text{m s}^{-2}$**.
[/STATEMENT]

[DERIVATION]
### 1. Positive Acceleration vs. Retardation (Deceleration)
- **Positive Acceleration ($a$ along velocity):** When velocity magnitude increases along the chosen positive direction (e.g., pressing the accelerator, $v > u$), $a$ has the **same sign** as velocity.
- **Negative Acceleration / Retardation ($a$ opposite velocity):** When brakes are applied to a forward-moving vehicle ($v < u$), velocity decreases so $a = \\frac{v - u}{t} < 0$. Notice that negative acceleration **opposite** to velocity acts as **retardation** (slowing down).
- **Uniform vs. Non-Uniform Acceleration:** If velocity changes by equal amounts in equal intervals of time (e.g., freely falling stone near Earth's surface), acceleration is **uniform**. If changes vary per second (e.g., city traffic), acceleration is **non-uniform**.

### 2. Free Fall Under Earth's Gravity ($g = 9.8\\text{ m s}^{-2}$)
When an object is dropped or thrown vertically near Earth (ignoring air resistance), it moves solely under gravity with constant downward acceleration:
$$g = 9.8\\text{ m s}^{-2} \\quad (\\text{sometimes approximated as } 10\\text{ m s}^{-2})$$

**Sign Convention:** Always fix ONE positive axis before solving free-fall numericals!
- **Downward Fall from Rest ($+y$ downward):** $u = 0$, $a = +g = +9.8\\text{ m s}^{-2}$ (speed grows by $9.8\\text{ m s}^{-1}$ every second).
- **Vertical Throw Upward ($+y$ upward):** $u > 0$, $a = -g = -9.8\\text{ m s}^{-2}$; at the highest point, **instantaneous velocity $v = 0$**, while **acceleration is still $9.8\\text{ m s}^{-2}$ downward**!

**Common Mistake:** Many students think a super-fast bullet train cruising steadily at $300\\text{ km h}^{-1}$ on a straight track has huge acceleration. False! Because velocity is **constant** ($v = u$), its acceleration is strictly **$a = 0\\text{ m s}^{-2}$**. Conversely, at the top of a vertical toss, velocity is momentarily zero ($v = 0$) yet $a = 9.8\\text{ m s}^{-2} \\ne 0$.
[/DERIVATION]

[RESULT]
$$a = \\frac{v - u}{t} \\quad (\\text{SI Unit: } \\text{m s}^{-2}) \\qquad \\Big| \\qquad \\text{Free Fall: } g = 9.8\\text{ m s}^{-2} \\text{ downward}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-not-4',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'derivations',
    title: 'Note 1.4: Graphical Representation of Motion ($x\\text{–}t$ and $v\\text{–}t$ Graphs) + Interactive Lab',
    sourceBadge: 'NCERT Exploration Ch 4 • Interactive Lab',
    pyqTag: 'CBSE 3M/5M • Mandatory Graph Skill',
    content: `[STATEMENT]
Graphs turn motion data into an instant visual story. Two fundamental kinematics graphs are asked repeatedly in NCERT & competitive exams:
1. **Position–Time ($x\\text{–}t$) Graph:** Slope gives **velocity ($v$)**.
2. **Velocity–Time ($v\\text{–}t$) Graph:** Slope gives **acceleration ($a$)**, and shaded area between the curve and the time axis gives **displacement ($\\Delta x$)**.
[/STATEMENT]

[DERIVATION]
### Complete Decoder Table: Reading $x\\text{–}t$ and $v\\text{–}t$ Graphs
| Graph Shape | On a Position–Time ($x\\text{–}t$) Graph | On a Velocity–Time ($v\\text{–}t$) Graph |
| :--- | :--- | :--- |
| **Horizontal line** (Slope $= 0$) | Object is **at rest** ($v = 0$) | **Uniform velocity** ($a = 0$) |
| **Straight inclined upward** (Slope $> 0$) | **Constant positive velocity** (uniform motion) | **Uniform positive acceleration** ($a > 0$) |
| **Straight inclined downward** (Slope $< 0$) | **Constant negative velocity** (returning toward origin) | **Uniform negative acceleration / retardation** ($a < 0$) |
| **Steeper slope angle $\\theta$** | **Higher speed / velocity** | **Larger magnitude of acceleration** |
| **Curved (upward parabola)** | **Accelerated motion** (increasing speed) | **Non-uniform acceleration** ($a$ changing) |

**Board Tip:** Always check the **Y-axis label FIRST** before reading any kinematics graph! A horizontal line on an $x\\text{–}t$ graph means the object is completely stationary ($v = 0$), whereas a horizontal line on a $v\\text{–}t$ graph means the object is gliding forward steadily with non-zero constant speed ($v = c, a = 0$)!

**Key Takeaway:** On a $v\\text{–}t$ graph, **Distance** is the sum of the **magnitudes** of all shaded areas ($|A_1| + |A_2|$), while **Displacement** takes signed area ($A_{\\text{above}} - A_{\\text{below}}$).
[/DERIVATION]

[RESULT]
$$\\text{Slope of } x\\text{–}t = v \\qquad \\Big| \\qquad \\text{Slope of } v\\text{–}t = a \\qquad \\Big| \\qquad \\text{Area under } v\\text{–}t = \\Delta x$$
[/RESULT]`,
  },

  {
    id: 'ix-1-not-5',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'derivations',
    title: 'Note 1.5: Three Kinematic Equations of Motion (Graphical Derivation)',
    sourceBadge: 'NCERT Exploration Ch 4 • Core Derivation',
    pyqTag: 'CBSE 5M • Graphical Proof Essential',
    content: `[STATEMENT]
For a body moving along a straight line with **strictly constant (uniform) acceleration $a$**, starting with initial velocity $u$ at $t = 0$ and reaching final velocity $v$ at time $t$ after covering displacement $s$, three master equations connect $(u, v, a, t, s)$:
$$v = u + at \\qquad \\Big| \\qquad s = ut + \\frac{1}{2}at^2 \\qquad \\Big| \\qquad v^2 = u^2 + 2as$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_VT_TRAPEZIUM]

### 1. First Equation: Velocity–Time Relation ($v = u + at$)
Consider line $AB$ on the $v\\text{–}t$ graph where $OA = u$, $BD = v$, $CD = OA = u$, and $OD = AC = t$:
$$\\text{Acceleration } a = \\text{Slope of line } AB = \\frac{BC}{AC} = \\frac{BD - CD}{OD} = \\frac{v - u}{t}$$
Cross-multiplying by $t$:
$$v - u = at \\implies v = u + at$$

---

### 2. Second Equation: Position–Time Relation ($s = ut + \\frac{1}{2}at^2$)
Displacement $s$ equals the total area of **trapezium $OABD$** under the velocity–time line $AB$, which splits cleanly into rectangle $OACD$ and right triangle $ABC$:
$$s = \\text{Area}(OACD) + \\text{Area}(\\triangle ABC)$$
$$s = (OA \\times OD) + \\frac{1}{2}(AC \\times BC)$$
Substitute $OA = u$, $OD = AC = t$, and from the 1st equation $BC = v - u = at$:
$$s = (u \\cdot t) + \\frac{1}{2}(t \\cdot at) \\implies s = ut + \\frac{1}{2}at^2$$

---

### 3. Third Equation: Position–Velocity Relation ($v^2 = u^2 + 2as$)
Write the area of the same trapezium $OABD$ directly using the trapezium formula (average parallel sides $\\times$ width):
$$s = \\frac{1}{2}(OA + BD) \\times OD = \\frac{u + v}{2} \\times t$$
From the 1st equation, eliminate time $t = \\frac{v - u}{a}$:
$$s = \\left(\\frac{v + u}{2}\\right)\\left(\\frac{v - u}{a}\\right) = \\frac{v^2 - u^2}{2a}$$
Cross-multiplying by $2a$:
$$v^2 - u^2 = 2as \\implies v^2 = u^2 + 2as$$

**Sign Convention:** These equations ONLY hold when **acceleration $a$ is constant**. Choose $v^2 = u^2 + 2as$ whenever **time $t$ is neither given nor asked**; choose $s = ut + \\frac{1}{2}at^2$ when **final velocity $v$ is absent**.
[/DERIVATION]

[RESULT]
$$\\text{1st: } v = u + at \\qquad \\text{2nd: } s = ut + \\frac{1}{2}at^2 \\qquad \\text{3rd: } v^2 = u^2 + 2as$$
[/RESULT]`,
  },

  {
    id: 'ix-1-not-6',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'derivations',
    title: 'Note 1.6: Motion in a Plane & Uniform Circular Motion',
    sourceBadge: 'NCERT Exploration Ch 4 • Core Theory',
    pyqTag: 'CBSE 3M • Acceleration Trap',
    content: `[STATEMENT]
Motion need not remain along a single line—throwing a ball sideways or steering along a curved bend occurs in a **two-dimensional plane**. When an object travels in a **circular path** of radius $r$ at **constant speed $v$**, its motion is called **Uniform Circular Motion (UCM)**.
$$v = \\frac{\\text{Circumference}}{\\text{Time Period}} = \\frac{2\\pi r}{T}$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_UNIFORM_CIRCULAR]

### Why is Uniform Circular Motion ALWAYS Accelerated Motion?
1. **Speed vs. Velocity:** Speed is a scalar magnitude ($|v|$ stays constant in UCM). Velocity $\\vec{v}$ is a **vector** having both magnitude **and direction**.
2. **Continuous Change of Direction:** Imagine whirling a stone tied to a thread in a circle. At every point, its velocity vector points along the **tangent** to the circle (prove this: release the thread and the stone flies straight along the tangent!).
3. **Inward Centripetal Acceleration:** Moving from a square track ($4$ turns per lap) $\\to$ hexagon ($6$ turns) $\\to$ polygon ($n$ turns) $\\to$ circle ($n \\to \\infty$ turns) means the object changes velocity **direction continuously at every single point**, produced by a continuous **centripetal acceleration ($\\vec{a}_c$)** directed radially inward toward the centre $O$ perpendicular to $\\vec{v}$.

**Common Mistake:** Seeing the word *"Uniform"* in Uniform Circular Motion leads students to claim $a = 0$. Always remember: **uniform speed $\\ne$ uniform velocity** on a curve! Because velocity direction changes constantly, **UCM is non-uniform velocity and accelerated motion ($a \\ne 0$)**.

**Key Takeaway:** After one complete circle ($t = T$), distance $= 2\\pi r$, displacement $= 0$, average speed $= \\frac{2\\pi r}{T}$, and average velocity $= 0$.
[/DERIVATION]

[RESULT]
$$v = \\frac{2\\pi r}{T} \\qquad \\Big| \\qquad \\text{UCM has constant speed, continuously changing } \\vec{v}, \\text{ and inward } \\vec{a}_c \\ne 0$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 2: SELECTED NCERT EXAMPLES (3 WORKED PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-1-ex-1',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'examples',
    title: 'Example 1 (Round-Trip Track & Circular Boundary — Distance vs. Displacement)',
    sourceBadge: 'NCERT Exploration Ch 4 • Example',
    pyqTag: 'NCERT Direct • Foundation',
    content: `[STATEMENT]
A runner jogs along a circular track of diameter $200\\text{ m}$ and completes one full round in $40\\text{ s}$. Calculate the **distance covered** and the **magnitude of displacement** at the end of **$2\\text{ minutes } 20\\text{ s}$**.
[/STATEMENT]

[DERIVATION]
Given: Diameter $D = 200\\text{ m} \\implies \\text{Radius } r = \\frac{200}{2} = 100\\text{ m}$, time for $1$ round $T = 40\\text{ s}$.

### Step 1: Total Elapsed Time & Number of Revolutions
$$t = 2\\text{ min } 20\\text{ s} = 2 \\times 60 + 20 = 140\\text{ s}$$
$$\\text{Number of rounds } n = \\frac{t}{T} = \\frac{140}{40} = 3.5\\text{ rounds}$$

### Step 2: Total Distance Covered
Distance in $1$ round $= 2\\pi r$. For $3.5$ rounds (using $\\pi = \\frac{22}{7}$):
$$\\text{Distance} = 3.5 \\times 2 \\times \\frac{22}{7} \\times 100 = 7 \\times \\frac{22}{7} \\times 100 = 2200\\text{ m}$$

### Step 3: Net Displacement After $3.5$ Rounds
- After $3$ complete rounds, the runner returns to the **exact starting point $A$** ($\\text{displacement} = 0$).
- In the remaining $0.5$ round, the runner ends **diametrically opposite** to $A$!
$$|\\text{Displacement}| = \\text{Diameter } D = 200\\text{ m}$$
[/DERIVATION]

[RESULT]
$$\\text{Distance Covered} = 2200\\text{ m} \\qquad \\Big| \\qquad |\\text{Displacement}| = 200\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-ex-2',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'examples',
    title: 'Example 2 (Average Speed Trap — Equal-Distance Harmonic Mean Problem)',
    sourceBadge: 'NCERT Exploration Ch 4 • Example',
    pyqTag: 'CBSE High-Yield • Conceptual Trap',
    content: `[STATEMENT]
Abdul, while driving to school, computes the average speed for his trip to be $20\\text{ km h}^{-1}$. On his return trip along the exact same route, there is less traffic and his average speed is $30\\text{ km h}^{-1}$. Find the **average speed** and **average velocity** for Abdul's complete round trip.
[/STATEMENT]

[DERIVATION]
Let the one-way distance between home and school be $d\\text{ km}$.

### Step 1: Compute Forward & Return Travel Times
- Time to school: $t_1 = \\dfrac{d}{20}\\text{ h}$
- Time returning home: $t_2 = \\dfrac{d}{30}\\text{ h}$
- Total time:
$$t_{\\text{total}} = t_1 + t_2 = \\frac{d}{20} + \\frac{d}{30} = \\frac{3d + 2d}{60} = \\frac{5d}{60} = \\frac{d}{12}\\text{ h}$$

### Step 2: Average Speed Over Round Trip
Total distance $= d + d = 2d$. Therefore:
$$v_{\\text{avg}} = \\frac{\\text{Total Distance}}{\\text{Total Time}} = \\frac{2d}{d/12} = 24\\text{ km h}^{-1}$$
*(Check harmonic shortcut: $\\frac{2 \\times 20 \\times 30}{20 + 30} = \\frac{1200}{50} = 24\\text{ km h}^{-1}$ — NOT $25\\text{ km h}^{-1}$!)*

### Step 3: Average Velocity Over Round Trip
Since Abdul returns home, net displacement $\\Delta x = 0\\text{ km}$, so average velocity $= 0\\text{ km h}^{-1}$.
[/DERIVATION]

[RESULT]
$$\\text{Average Speed} = 24\\text{ km h}^{-1} \\qquad \\Big| \\qquad \\text{Average Velocity} = 0\\text{ km h}^{-1}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-ex-3',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'examples',
    title: 'Example 3 (Free Fall Under Gravity — Height Fallen & Final Velocity)',
    sourceBadge: 'NCERT Exploration Ch 4 • Example',
    pyqTag: 'NCERT / CBSE 3M • Free Fall',
    content: `[STATEMENT]
A stone is dropped from the top of a tall building from rest under Earth's gravity ($g = 9.8\\text{ m s}^{-2}$). Find:
1. Its velocity after **$3\\text{ s}$** of free fall.
2. The vertical height through which it falls in those $3\\text{ s}$.
3. Compare the distance fallen in the $1\\text{st}$ second vs. total distance fallen in $3\\text{ s}$.
[/STATEMENT]

[DERIVATION]
Taking downward as positive ($+y$): $u = 0\\text{ m s}^{-1}$, $a = +g = +9.8\\text{ m s}^{-2}$, $t = 3\\text{ s}$.

### 1. Velocity After $t = 3\\text{ s}$
$$v = u + gt = 0 + 9.8 \\times 3 = 29.4\\text{ m s}^{-1} \\text{ (downward)}$$

### 2. Height Fallen in $3\\text{ s}$
$$s = ut + \\frac{1}{2}gt^2 = 0 + \\frac{1}{2} \\times 9.8 \\times 3^2 = 4.9 \\times 9 = 44.1\\text{ m}$$

### 3. Distance Comparison ($s_1$ vs. $s_3$)
In $t = 1\\text{ s}$: $s_1 = \\frac{1}{2}(9.8)(1)^2 = 4.9\\text{ m}$. Notice $\\frac{s_3}{s_1} = \\frac{44.1}{4.9} = 9 = 3^2$, proving $s \\propto t^2$ when $u = 0$.
[/DERIVATION]

[RESULT]
$$v = 29.4\\text{ m s}^{-1} \\qquad \\Big| \\qquad s = 44.1\\text{ m} \\qquad \\Big| \\qquad s_3 : s_1 = 9 : 1$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 3: SELECTED NCERT EXERCISES (3 REVISE-REFLECT-REFINE PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-1-exc-1',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'exercises',
    title: 'Exercise 1 (Bus Unit Conversion Acceleration & Emergency Braking Distance)',
    sourceBadge: 'NCERT Exploration Ch 4 • Exercise',
    pyqTag: 'CBSE 3M/5M • Unit Conversion Essential',
    content: `[STATEMENT]
A bus accelerates uniformly from $36\\text{ km h}^{-1}$ to $72\\text{ km h}^{-1}$ in $5\\text{ s}$. Later, the driver spots a barrier and applies brakes producing a uniform retardation of $4\\text{ m s}^{-2}$ to bring the bus from $72\\text{ km h}^{-1}$ to a complete halt. Find:
1. The forward acceleration during the first $5\\text{ s}$.
2. The stopping time and stopping distance after brakes are applied.
[/STATEMENT]

[DERIVATION]
### Step 1: Convert Speeds to SI Units ($\\text{m s}^{-1}$)
$$u_1 = 36 \\times \\frac{5}{18} = 10\\text{ m s}^{-1}, \\qquad v_1 = 72 \\times \\frac{5}{18} = 20\\text{ m s}^{-1}$$

### Step 2: Acceleration Phase ($t = 5\\text{ s}$)
$$a_1 = \\frac{v_1 - u_1}{t} = \\frac{20 - 10}{5} = +2\\text{ m s}^{-2}$$

### Step 3: Emergency Braking Phase ($u_2 = 20\\text{ m s}^{-1}$, $v_2 = 0$, $a_2 = -4\\text{ m s}^{-2}$)
- Stopping time from $v_2 = u_2 + a_2 t_{\\text{stop}}$:
$$0 = 20 - 4t_{\\text{stop}} \\implies t_{\\text{stop}} = 5\\text{ s}$$
- Stopping distance from $v_2^2 = u_2^2 + 2a_2 s_{\\text{stop}}$:
$$0^2 = 20^2 + 2(-4)s_{\\text{stop}} \\implies 8s_{\\text{stop}} = 400 \\implies s_{\\text{stop}} = 50\\text{ m}$$
[/DERIVATION]

[RESULT]
$$a_1 = +2\\text{ m s}^{-2} \\qquad \\Big| \\qquad t_{\\text{stop}} = 5\\text{ s} \\qquad \\Big| \\qquad s_{\\text{stop}} = 50\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-exc-2',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'exercises',
    title: 'Exercise 2 (Reading Acceleration & Total Displacement from a Piecewise v–t Graph)',
    sourceBadge: 'NCERT Exploration Ch 4 • Exercise',
    pyqTag: 'CBSE 5M • Graphical Numerical',
    content: `[STATEMENT]
A metro train starts from rest and accelerates uniformly to $18\\text{ m s}^{-1}$ in $6\\text{ s}$, cruises at constant velocity $18\\text{ m s}^{-1}$ for the next $10\\text{ s}$, and finally comes to rest with uniform retardation in $4\\text{ s}$. From its velocity–time profile:
1. Calculate acceleration in the $1\\text{st}$ segment and retardation in the $3\\text{rd}$ segment.
2. Compute total displacement covered during the full $20\\text{ s}$ trip.
[/STATEMENT]

[DERIVATION]
### 1. Slopes Give Acceleration in Each Interval
- **Segment 1 ($0\\text{ s} \\to 6\\text{ s}$):**
$$a_1 = \\frac{18 - 0}{6} = +3\\text{ m s}^{-2}$$
- **Segment 2 ($6\\text{ s} \\to 16\\text{ s}$):** Horizontal cruise $\\implies a_2 = 0\\text{ m s}^{-2}$.
- **Segment 3 ($16\\text{ s} \\to 20\\text{ s}$):**
$$a_3 = \\frac{0 - 18}{4} = -4.5\\text{ m s}^{-2} \\quad (\\text{Retardation} = 4.5\\text{ m s}^{-2})$$

### 2. Total Area Under $v\\text{–}t$ Graph Equals Displacement
The $v\\text{–}t$ profile forms a single trapezium of height $h = 18\\text{ m s}^{-1}$, parallel top base $b_{\\text{top}} = 10\\text{ s}$, and bottom base $b_{\\text{bot}} = 6 + 10 + 4 = 20\\text{ s}$:
$$s = \\frac{1}{2}(b_{\\text{top}} + b_{\\text{bot}}) \\times h = \\frac{1}{2}(10 + 20) \\times 18 = 15 \\times 18 = 270\\text{ m}$$
[/DERIVATION]

[RESULT]
$$a_1 = +3\\text{ m s}^{-2}, \\quad a_3 = -4.5\\text{ m s}^{-2} \\qquad \\Big| \\qquad \\text{Total Displacement } s = 270\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-exc-3',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'exercises',
    title: 'Exercise 3 (Artificial Satellite Speed in Geostationary Circular Orbit)',
    sourceBadge: 'NCERT Exploration Ch 4 • Exercise',
    pyqTag: 'NCERT Direct • Circular Motion',
    content: `[STATEMENT]
An artificial weather satellite moves in a circular orbit of radius $42{,}250\\text{ km}$. Calculate its uniform orbital speed if it takes exactly $24\\text{ hours}$ to revolve once around the Earth. Express your answer in both $\\text{km h}^{-1}$ and $\\text{km s}^{-1}$.
[/STATEMENT]

[DERIVATION]
Given: Orbital radius $r = 42{,}250\\text{ km}$, Time Period $T = 24\\text{ h}$.

### Step 1: Speed in $\\text{km h}^{-1}$
$$v = \\frac{2\\pi r}{T} = \\frac{2 \\times 3.1416 \\times 42250}{24} \\approx \\frac{265465}{24} \\approx 11{,}061\\text{ km h}^{-1}$$

### Step 2: Convert to $\\text{km s}^{-1}$
Since $1\\text{ h} = 3600\\text{ s}$:
$$v = \\frac{11061}{3600} \\approx 3.07\\text{ km s}^{-1}$$
[/DERIVATION]

[RESULT]
$$v \\approx 11{,}061\\text{ km h}^{-1} \\approx 3.07\\text{ km s}^{-1}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 4: 10 HIGH-YIELD CBQs (CBSE + JEE/NEET FOUNDATION)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-1-cbq-1',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason: Zero Velocity at Peak vs. Gravitational Acceleration)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • Trap',
    content: `[STATEMENT]
**Assertion (A):** A ball thrown vertically upward has zero velocity at the topmost point of its trajectory, yet its acceleration at that instant is non-zero ($9.8\\text{ m s}^{-2}$ downward).

**Reason (R):** Acceleration depends on the rate of change of velocity ($\\frac{\\Delta v}{\\Delta t}$) and Earth's gravitational pull continues acting even at the highest point.

Choose the correct option and expand to verify the reasoning:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) A is false, R is true.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Step-by-Step Solution &amp; Concept Check</summary>

1. Immediately **before** reaching the peak, velocity is $+\\Delta v$ (upward); immediately **after** passing the peak, velocity becomes $-\\Delta v$ (downward).
2. Therefore, the velocity is actively changing through zero at the rate $a = \\frac{(-\\Delta v) - (+\\Delta v)}{\\Delta t} = -9.8\\text{ m s}^{-2} \\ne 0$.
3. Because gravity does not switch off at the highest point, both **A** and **R** are true and **R** correctly explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)} \\quad \\Big| \\quad v_{\\text{top}} = 0\\text{ m s}^{-1}, \\; a_{\\text{top}} = 9.8\\text{ m s}^{-2}\\text{ (downward)}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-2',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 2 (Case-Study: Highway Reaction Time + Braking Distance — Multi-Part)',
    sourceBadge: 'CBSE Class IX • Case-Study (4M)',
    pyqTag: 'Case Study • Stopping Physics',
    content: `[STATEMENT]
A highway cruiser moves at a steady speed of $72\\text{ km h}^{-1}$ when a fallen tree blocks the road ahead. The driver takes **$0.6\\text{ s}$** (human reaction time) before pressing the brakes, after which the car decelerates uniformly at **$5\\text{ m s}^{-2}$** until it stops.
1. Calculate the **reaction distance** covered while the driver reacts (before brakes engage).
2. Calculate the **braking distance** covered once brakes engage.
3. Determine the **total stopping distance** to see if the car avoids hitting a barrier located $50\\text{ m}$ away.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Step-by-Step Case-Study Solution</summary>

First convert $72\\text{ km h}^{-1}$ to SI units: $u = 72 \\times \\frac{5}{18} = 20\\text{ m s}^{-1}$.

1. **Reaction Distance ($s_{\\text{react}}$):** During reaction time ($0.6\\text{ s}$), speed remains steady ($a = 0$):
   $$s_{\\text{react}} = u \\cdot t_{\\text{react}} = 20 \\times 0.6 = 12\\text{ m}$$
2. **Braking Distance ($s_{\\text{brake}}$):** Using $v^2 = u^2 + 2as$ with $v = 0, a = -5\\text{ m s}^{-2}$:
   $$0 = 20^2 + 2(-5)s_{\\text{brake}} \\implies s_{\\text{brake}} = \\frac{400}{10} = 40\\text{ m}$$
3. **Total Stopping Distance:**
   $$s_{\\text{total}} = 12 + 40 = 52\\text{ m}$$
   Since $52\\text{ m} > 50\\text{ m}$, the cruiser will collide with the barrier unless speed was lower or braking stronger!
</details>
[/DERIVATION]

[RESULT]
$$s_{\\text{react}} = 12\\text{ m}, \\quad s_{\\text{brake}} = 40\\text{ m}, \\quad s_{\\text{total}} = 52\\text{ m} \\; (> 50\\text{ m})$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-3',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 3 (Signed Area v–t Graph Trap: Forward vs. Backward Motion)',
    sourceBadge: 'CBSE Class IX • Graph CBQ | JEE/NEET Core',
    pyqTag: 'Graph Interpretation • Signed Area',
    content: `[STATEMENT]
A robot moves at constant $+6\\text{ m s}^{-1}$ for $4\\text{ s}$ ($0\\text{ s} \\to 4\\text{ s}$), instantaneously reverses direction along the same corridor at $-4\\text{ m s}^{-1}$ for $3\\text{ s}$ ($4\\text{ s} \\to 7\\text{ s}$). Calculate its **total distance** covered and its **net displacement** from $t = 0$ to $t = 7\\text{ s}$.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Signed vs. Unsigned Area Analysis</summary>

1. Area above the time axis ($0 \\to 4\\text{ s}$):
   $$A_1 = (+6) \\times 4 = +24\\text{ m}$$
2. Area below the time axis ($4 \\to 7\\text{ s}$):
   $$A_2 = (-4) \\times 3 = -12\\text{ m}$$
3. **Distance (Sum of Absolute Areas):** $|A_1| + |A_2| = 24 + 12 = 36\\text{ m}$.
4. **Displacement (Algebraic Sum of Signed Areas):** $A_1 + A_2 = 24 - 12 = +12\\text{ m}$.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Distance} = 36\\text{ m} \\qquad \\Big| \\qquad \\text{Displacement} = +12\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-4',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 4 (Braking Distance Scaling Law — Doubling Speed Increases Stopping Distance 4×)',
    sourceBadge: 'CBSE Class IX • CBQ | NEET Foundation',
    pyqTag: 'Scaling Law • $s \\propto u^2$',
    content: `[STATEMENT]
A car moving at $40\\text{ km h}^{-1}$ comes to rest in a minimum braking distance of **$8\\text{ m}$**. If the exact same car is driven on the same road at **$80\\text{ km h}^{-1}$** (assuming identical braking deceleration), what minimum distance will it take to stop?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand $v^2 = u^2 + 2as$ Ratio Proof</summary>

For braking to rest ($v = 0$, constant retardation $|a|$):
$$0 = u^2 - 2|a|s \\implies s = \\frac{u^2}{2|a|} \\implies s \\propto u^2$$
When initial speed doubles ($u_2 = 2u_1$):
$$\\frac{s_2}{s_1} = \\left(\\frac{u_2}{u_1}\\right)^2 = 2^2 = 4 \\implies s_2 = 4 \\times 8 = 32\\text{ m}$$
</details>
[/DERIVATION]

[RESULT]
$$s_2 = 4s_1 = 32\\text{ m} \\quad (s \\propto u^2 \\text{ braking law})$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-5',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 5 (From Rest Under Constant Acceleration — Galileo $1 : 3 : 5$ Odd-Number Law)',
    sourceBadge: 'CBSE Class IX • CBQ | JEE Foundation',
    pyqTag: 'Ratio Law • Galileo 1:3:5',
    content: `[STATEMENT]
A train starts from rest ($u = 0$) and moves with uniform acceleration $a$. Find the ratio of distances covered in the **$1\\text{st}$ second**, **$2\\text{nd}$ second**, and **$3\\text{rd}$ second** of its motion.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand $s = \\frac{1}{2}at^2$ Derivation</summary>

With $u = 0$, total distance in $t$ seconds is $S(t) = \\frac{1}{2}at^2$:
- In $1\\text{st}$ second ($t: 0 \\to 1$): $s_1 = \\frac{1}{2}a(1)^2 - 0 = 1 \\cdot \\left(\\frac{a}{2}\\right)$
- In $2\\text{nd}$ second ($t: 1 \\to 2$): $s_2 = S(2) - S(1) = \\frac{1}{2}a(4 - 1) = 3 \\cdot \\left(\\frac{a}{2}\\right)$
- In $3\\text{rd}$ second ($t: 2 \\to 3$): $s_3 = S(3) - S(2) = \\frac{1}{2}a(9 - 4) = 5 \\cdot \\left(\\frac{a}{2}\\right)$

Hence $s_1 : s_2 : s_3 = 1 : 3 : 5$ (successive odd numbers!).
</details>
[/DERIVATION]

[RESULT]
$$s_{1\\text{st}} : s_{2\\text{nd}} : s_{3\\text{rd}} = 1 : 3 : 5$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-6',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 6 (Uniform Circular Motion Velocity Difference Across Quarter & Half Turn)',
    sourceBadge: 'CBSE Class IX • CBQ | JEE/NEET Core',
    pyqTag: 'Circular Vector • Concept Trap',
    content: `[STATEMENT]
A cyclist pedals at constant speed **$10\\text{ m s}^{-1}$** around a circular velodrome. Compare the change in speed vs. the magnitude of change in velocity ($|\\Delta\\vec{v}|$) between:
1. Two diametrically opposite points $A$ and $B$ (half turn).
2. Two points $A$ and $C$ separated by $90^\\circ$ (quarter turn).
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Vector Direction Analysis</summary>

Since speed is constant ($10\\text{ m s}^{-1}$), **change in speed $\\Delta |v| = 0$** everywhere. However, velocity direction rotates!
1. **Half Turn ($180^\\circ$, opposite directions $+10$ and $-10$):**
   $$|\\Delta\\vec{v}| = |(-10) - (+10)| = 20\\text{ m s}^{-1}$$
2. **Quarter Turn ($90^\\circ$, perpendicular vectors):**
   $$|\\Delta\\vec{v}| = \\sqrt{10^2 + 10^2} = 10\\sqrt{2} \\approx 14.14\\text{ m s}^{-1}$$
</details>
[/DERIVATION]

[RESULT]
$$\\Delta |v| = 0 \\qquad \\Big| \\qquad |\\Delta\\vec{v}|_{180^\\circ} = 20\\text{ m s}^{-1}, \\quad |\\Delta\\vec{v}|_{90^\\circ} = 10\\sqrt{2}\\text{ m s}^{-1}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-7',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 7 (Two Cars on x–t Graph: Intersecting Lines & Steeper Slope Trap)',
    sourceBadge: 'CBSE Class IX • Graph CBQ',
    pyqTag: 'Graph Interpretation • Slope vs Position',
    content: `[STATEMENT]
On a Position–Time ($x\\text{–}t$) graph, Car $A$ is represented by a straight line starting at $(0, 0)$ passing through $(4\\text{ s}, 40\\text{ m})$, and Car $B$ starts at $(0, 20\\text{ m})$ passing through $(4\\text{ s}, 40\\text{ m})$. Which car is moving **faster**, and what physical event occurs at **$t = 4\\text{ s}$**?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand $x\\text{–}t$ Slope Calculation</summary>

1. Velocity of Car $A$:
   $$v_A = \\text{Slope of } A = \\frac{40 - 0}{4 - 0} = 10\\text{ m s}^{-1}$$
2. Velocity of Car $B$:
   $$v_B = \\text{Slope of } B = \\frac{40 - 20}{4 - 0} = 5\\text{ m s}^{-1}$$
3. Even though Car $B$ started $20\\text{ m}$ ahead, **Car $A$ is faster** ($10 > 5\\text{ m s}^{-1}$). At **$t = 4\\text{ s}$** where the lines intersect at $x = 40\\text{ m}$, **Car $A$ overtakes Car $B$**. *(Note: Intersection on $x\\text{–}t$ means equal position, NOT equal velocity!)*
</details>
[/DERIVATION]

[RESULT]
$$v_A = 10\\text{ m s}^{-1} > v_B = 5\\text{ m s}^{-1} \\qquad \\Big| \\qquad t = 4\\text{ s}: \\text{Car } A \\text{ overtakes Car } B \\text{ at } x = 40\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-8',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 8 (Assertion–Reason: Can Displacement Be Negative While Distance Increases?)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • Sign Logic',
    content: `[STATEMENT]
**Assertion (A):** A car moving continuously along a straight road can have a **negative** displacement even while its odometer reading (distance) increases monotonically.

**Reason (R):** Displacement carries directional sign relative to the chosen positive axis, whereas distance always adds positive path segments regardless of travel direction.

Identify the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) Both A and R are false.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Answer Verification</summary>

1. Suppose $+x$ points East. If a car starts at the origin ($x_i = 0$) and drives $50\\text{ km}$ West, then $x_f = -50\\text{ km}$.
2. Displacement $\\Delta x = -50\\text{ km}$ (negative, meaning Westward), while distance travelled increases steadily to $+50\\text{ km}$.
3. Thus both **A** and **R** are true and **R** cleanly explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-9',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 9 (Thunder-to-Lightning Echo Sound Delay Distance Estimation)',
    sourceBadge: 'CBSE Class IX • Exploration Numerical',
    pyqTag: 'CBSE High-Yield • Speed Formula',
    content: `[STATEMENT]
During a monsoon storm, a student sees a lightning flash almost instantaneously (speed of light $c \\approx 3 \\times 10^8\\text{ m s}^{-1}$) and hears the thunderclap **$4.5\\text{ s}$ later**. Taking the speed of sound in air as $340\\text{ m s}^{-1}$, estimate how far away the lightning bolt struck.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Distance Calculation</summary>

Light travels practically instantaneously over atmospheric distances, so the full $4.5\\text{ s}$ delay corresponds to sound travelling from the strike at uniform speed $v = 340\\text{ m s}^{-1}$:
$$d = v \\times t = 340 \\times 4.5 = 1530\\text{ m} = 1.53\\text{ km}$$
</details>
[/DERIVATION]

[RESULT]
$$d = 1530\\text{ m} \\; (1.53\\text{ km})$$
[/RESULT]`,
  },

  {
    id: 'ix-1-cbq-10',
    classLevel: 'IX',
    chapterNum: 1,
    category: 'competitive',
    title: 'CBQ 10 (Foundation Challenge: Same Speed, Different Accelerations & Graph Curvature)',
    sourceBadge: 'CBSE Class IX • JEE/NEET Bridge Challenge',
    pyqTag: 'Foundation Challenge • Variable Acceleration',
    content: `[STATEMENT]
A rocket-sled travels in a straight track during two $4\\text{ s}$ test runs from rest ($u = 0$):
- **Run 1:** Uniform acceleration $a_1 = 6\\text{ m s}^{-2}$ for the full $4\\text{ s}$.
- **Run 2:** Uniform acceleration $a_2 = 3\\text{ m s}^{-2}$ for the first $2\\text{ s}$, followed by $a_3 = 9\\text{ m s}^{-2}$ for the final $2\\text{ s}$.

Do both runs achieve the **same final velocity** at $t = 4\\text{ s}$? Do both runs cover the **same total displacement**? Justify quantitatively.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Quantitative Verification</summary>

1. **Run 1 ($a_1 = 6\\text{ m s}^{-2}$ for $4\\text{ s}$):**
   - Final velocity: $v_1 = 0 + 6(4) = 24\\text{ m s}^{-1}$
   - Total displacement: $s_1 = \\frac{1}{2}(6)(4^2) = 48\\text{ m}$
2. **Run 2 (Two piecewise stages):**
   - At $t = 2\\text{ s}$: $v_{\\text{mid}} = 0 + 3(2) = 6\\text{ m s}^{-1}$, and $s_{2a} = \\frac{1}{2}(3)(2^2) = 6\\text{ m}$
   - Next $2\\text{ s}$ ($a_3 = 9\\text{ m s}^{-2}$):
     - Final velocity: $v_2 = 6 + 9(2) = 24\\text{ m s}^{-1}$ (**Equal final velocity!**)
     - Second-stage displacement: $s_{2b} = 6(2) + \\frac{1}{2}(9)(2^2) = 12 + 18 = 30\\text{ m}$
     - Total displacement: $s_2 = 6 + 30 = 36\\text{ m} \\ne 48\\text{ m}$!
3. **Why?** Because Run 2 spent the earlier time at a smaller speed ($6 < 12\\text{ m s}^{-1}$ at $t = 2\\text{ s}$), its $v\\text{–}t$ graph sags below Run 1's straight line, capturing smaller area ($36 < 48\\text{ m}$)!
</details>
[/DERIVATION]

[RESULT]
$$\\text{Final Velocities Match: } v_1 = v_2 = 24\\text{ m s}^{-1} \\qquad \\Big| \\qquad \\text{Displacements Differ: } s_1 = 48\\text{ m} > s_2 = 36\\text{ m}$$
[/RESULT]`,
  },
];
