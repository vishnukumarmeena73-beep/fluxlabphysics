/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class IX Physics (NCERT 2026–27 "Exploration" Edition)
 * Chapter 4 (NCERT Ch 10): Sound Waves: Characteristics and Applications
 */

import { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS9_CH4_DRIVE_LINK =
  'https://drive.google.com/drive/search?q=NCERT+Class+9+Science+Exploration+Chapter+10+Sound+Waves';

/* ==========================================================================
   1. PUBLICATION-GRADE INLINE SVG DIAGRAMS (UNIQUE IDs, ZERO CLIPPING)
   ========================================================================== */
export const CLASS9_CH4_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  IX9_CH4_BELL_JAR: {
    caption:
      'Figure: Vacuum Bell Jar Experiment — Sound travels freely when air fills the jar (left), but fades completely in vacuum (right) even though the electric hammer still strikes the gong visibly.',
    svg: `<svg viewBox="0 0 600 265" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch4-bj-arrow" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <linearGradient id="ix9-ch4-bj-air" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="600" height="265" rx="10" fill="#ffffff"/>

  <!-- Panel 1: Air Inside Jar (Sound Heard) -->
  <rect x="16" y="16" width="276" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="154" y="38" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#065f46">1. Air Inside Jar (Sound Heard)</text>

  <!-- Cork & Glass Bell Jar -->
  <path d="M 88 182 L 88 106 A 66 56 0 0 1 220 106 L 220 182 Z" fill="url(#ix9-ch4-bj-air)" stroke="#475569" stroke-width="2.4"/>
  <rect x="74" y="182" width="160" height="12" rx="3" fill="#334155"/>
  <rect x="138" y="46" width="32" height="10" rx="2" fill="#92400e"/>
  <line x1="154" y1="56" x2="154" y2="96" stroke="#1e293b" stroke-width="2"/>
  <!-- Electric Bell Gong -->
  <circle cx="154" cy="116" r="18" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
  <line x1="172" y1="100" x2="172" y2="132" stroke="#1e293b" stroke-width="2"/>
  <circle cx="174" cy="116" r="4" fill="#e11d48"/>
  <!-- Travelling Acoustic Ripples -->
  <path d="M 128 96 A 32 32 0 0 0 128 136" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="3 2"/>
  <path d="M 118 86 A 46 46 0 0 0 118 146" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="3 2"/>
  <path d="M 184 96 A 32 32 0 0 1 184 136" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="3 2"/>
  <path d="M 194 86 A 46 46 0 0 1 194 146" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="3 2"/>
  <rect x="52" y="206" width="204" height="28" rx="7" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="154" y="224" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#065f46">Air Molecules Vibrate → Sound Audible</text>

  <!-- Panel 2: Vacuum Pump Evacuated (Silent) -->
  <rect x="308" y="16" width="276" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="446" y="38" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="800" fill="#9f1239">2. Air Pumped Out (Vacuum = Silent)</text>

  <!-- Glass Bell Jar (Empty Vacuum) -->
  <path d="M 380 182 L 380 106 A 66 56 0 0 1 512 106 L 512 182 Z" fill="#ffffff" stroke="#475569" stroke-width="2.4"/>
  <rect x="366" y="182" width="160" height="12" rx="3" fill="#334155"/>
  <rect x="430" y="46" width="32" height="10" rx="2" fill="#92400e"/>
  <line x1="446" y1="56" x2="446" y2="96" stroke="#1e293b" stroke-width="2"/>
  <circle cx="446" cy="116" r="18" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
  <circle cx="466" cy="116" r="4" fill="#e11d48"/>
  <text x="446" y="162" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#be123c">Hammer Strikes Visibly!</text>
  <!-- Vacuum Suction Pipe -->
  <line x1="446" y1="194" x2="446" y2="208" stroke="#0284c7" stroke-width="2.8" marker-end="url(#ix9-ch4-bj-arrow)"/>
  <text x="498" y="203" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0369a1">To Vacuum Pump</text>
  <rect x="334" y="210" width="224" height="28" rx="7" fill="#fff1f2" stroke="#fda4af"/>
  <text x="446" y="228" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" fill="#9f1239">No Material Medium ⇒ No Sound Heard</text>
</svg>`,
  },

  IX9_CH4_LONGITUDINAL_WAVE: {
    caption:
      'Figure: Longitudinal Sound Wave — Dense Compression (C) and sparse Rarefaction (R) particle zones aligned directly above the sinusoidal Density–Distance graph (showing λ, Average Density ρ₀, and Amplitude A).',
    svg: `<svg viewBox="0 0 600 280" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch4-lw-ax" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155"/>
    </marker>
    <marker id="ix9-ch4-lw-lam" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect width="600" height="280" rx="10" fill="#ffffff"/>

  <!-- Upper Particle Compression/Rarefaction Tube -->
  <rect x="64" y="34" width="486" height="58" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
  <text x="58" y="66" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#334155">Air</text>

  <!-- Vertical Bands highlighting C (x=140, 340, 540) and R (x=240, 440) -->
  <rect x="112" y="35" width="56" height="56" fill="#0284c7" fill-opacity="0.16"/>
  <rect x="312" y="35" width="56" height="56" fill="#0284c7" fill-opacity="0.16"/>
  <rect x="498" y="35" width="50" height="56" fill="#0284c7" fill-opacity="0.16"/>

  <!-- Dense vertical particle lines inside Compressions C & sparse inside R -->
  <g stroke="#0369a1" stroke-width="1.8" stroke-linecap="round">
    <!-- C1 centered ~140 -->
    <line x1="122" y1="42" x2="122" y2="84"/><line x1="129" y1="42" x2="129" y2="84"/><line x1="135" y1="42" x2="135" y2="84"/>
    <line x1="141" y1="42" x2="141" y2="84"/><line x1="147" y1="42" x2="147" y2="84"/><line x1="154" y1="42" x2="154" y2="84"/>
    <!-- R1 centered ~240 -->
    <line x1="196" y1="44" x2="196" y2="82" opacity="0.5"/><line x1="226" y1="44" x2="226" y2="82" opacity="0.4"/><line x1="256" y1="44" x2="256" y2="82" opacity="0.4"/><line x1="286" y1="44" x2="286" y2="82" opacity="0.5"/>
    <!-- C2 centered ~340 -->
    <line x1="322" y1="42" x2="322" y2="84"/><line x1="329" y1="42" x2="329" y2="84"/><line x1="335" y1="42" x2="335" y2="84"/>
    <line x1="341" y1="42" x2="341" y2="84"/><line x1="347" y1="42" x2="347" y2="84"/><line x1="354" y1="42" x2="354" y2="84"/>
    <!-- R2 centered ~440 -->
    <line x1="396" y1="44" x2="396" y2="82" opacity="0.5"/><line x1="426" y1="44" x2="426" y2="82" opacity="0.4"/><line x1="456" y1="44" x2="456" y2="82" opacity="0.4"/><line x1="486" y1="44" x2="486" y2="82" opacity="0.5"/>
    <!-- C3 start ~526 -->
    <line x1="516" y1="42" x2="516" y2="84"/><line x1="523" y1="42" x2="523" y2="84"/><line x1="530" y1="42" x2="530" y2="84"/><line x1="537" y1="42" x2="537" y2="84"/>
  </g>

  <text x="140" y="24" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">C</text>
  <text x="240" y="24" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#be123c">R</text>
  <text x="340" y="24" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">C</text>
  <text x="440" y="24" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#be123c">R</text>
  <text x="526" y="24" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">C</text>

  <!-- Vertical Alignment Guides from C peaks down to wave crests -->
  <line x1="140" y1="92" x2="140" y2="144" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="340" y1="92" x2="340" y2="144" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>

  <!-- Lower Density vs Distance Graph (Mean line at y=188) -->
  <line x1="64" y1="188" x2="558" y2="188" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ix9-ch4-lw-ax)"/>
  <line x1="64" y1="246" x2="64" y2="118" stroke="#334155" stroke-width="2" marker-end="url(#ix9-ch4-lw-ax)"/>
  <text x="56" y="132" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1e293b">Density</text>
  <text x="58" y="192" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="700" fill="#64748b">ρ₀</text>
  <text x="556" y="206" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#334155">Distance x →</text>

  <!-- Smooth Cosine Density Wave: Crests at x=140, 340, 526 (y=144); Troughs at x=240, 440 (y=232) -->
  <path d="M 88 188 C 106 144, 124 144, 140 144 S 174 188, 190 188 S 224 232, 240 232 S 274 188, 290 188 S 324 144, 340 144 S 374 188, 390 188 S 424 232, 440 232 S 474 188, 490 188 S 514 144, 526 144" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>

  <!-- Wavelength Bracket between Crest C1 (140) and Crest C2 (340) -->
  <line x1="140" y1="126" x2="340" y2="126" stroke="#4f46e5" stroke-width="2" marker-start="url(#ix9-ch4-lw-lam)" marker-end="url(#ix9-ch4-lw-lam)"/>
  <rect x="200" y="113" width="80" height="22" rx="6" fill="#eef2ff" stroke="#a5b4fc"/>
  <text x="240" y="128" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#3730a3">Wavelength λ</text>

  <!-- Amplitude Arrow at x=340 from mean y=188 up to crest y=144 -->
  <line x1="340" y1="188" x2="340" y2="148" stroke="#059669" stroke-width="2.4" marker-end="url(#ix9-ch4-lw-ax)"/>
  <text x="348" y="172" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#047857">Amplitude A</text>

  <text x="240" y="254" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#be123c">Trough (Rarefaction R: Low Density)</text>
</svg>`,
  },

  IX9_CH4_SONAR: {
    caption:
      'Figure: SONAR (Sound Navigation and Ranging) — Ultrasonic transmitter emits downward pulse (depth d) which reflects off the seabed back to the receiver (total path = 2d = v × t).',
    svg: `<svg viewBox="0 0 600 260" class="w-full max-w-xl mx-auto rounded-xl bg-white p-2 border border-slate-200 shadow-xs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ix9-ch4-sn-tx" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7"/>
    </marker>
    <marker id="ix9-ch4-sn-rx" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <linearGradient id="ix9-ch4-sn-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
  </defs>
  <rect width="600" height="260" rx="10" fill="#ffffff"/>

  <!-- Ocean Water Body -->
  <rect x="20" y="72" width="560" height="148" rx="8" fill="url(#ix9-ch4-sn-sea)"/>
  <line x1="20" y1="72" x2="580" y2="72" stroke="#0284c7" stroke-width="2.2"/>
  <path d="M 20 220 Q 150 206 300 220 T 580 220 L 580 248 L 20 248 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
  <text x="480" y="238" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Seabed / Sunken Wreck</text>

  <!-- Research Ship Hull -->
  <polygon points="194,54 406,54 384,82 216,82" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
  <rect x="262" y="28" width="76" height="26" rx="4" fill="#334155"/>
  <text x="300" y="45" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="800" fill="#ffffff">SONAR Ship</text>
  <!-- Transmitter (T) & Receiver/Detector (D) -->
  <circle cx="246" cy="82" r="6" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="354" cy="82" r="6" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>
  <text x="230" y="96" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Transmitter</text>
  <text x="370" y="96" text-anchor="start" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#047857">Detector</text>

  <!-- Downward Transmitted Pulse -> Reflected Echo -->
  <line x1="248" y1="88" x2="296" y2="212" stroke="#0284c7" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#ix9-ch4-sn-tx)"/>
  <line x1="304" y1="212" x2="352" y2="92" stroke="#059669" stroke-width="3" marker-end="url(#ix9-ch4-sn-rx)"/>

  <!-- Depth Vertical Marker d -->
  <line x1="126" y1="74" x2="126" y2="214" stroke="#334155" stroke-width="1.6" stroke-dasharray="4 3"/>
  <rect x="86" y="132" width="80" height="24" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="126" y="148" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Depth d</text>

  <!-- Echo Formula Pill -->
  <rect x="404" y="122" width="166" height="52" rx="10" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5"/>
  <text x="487" y="143" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#065f46">Round Trip = 2d</text>
  <text x="487" y="162" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">d = (v × t) / 2</text>
</svg>`,
  },
};

/* ==========================================================================
   2. CLASS IX CHAPTER 4 ENTRIES (6 NOTES + 6 EXAMPLES/EXERCISES + 10 CBQs)
   ========================================================================== */
export const CLASS9_CH4_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     SECTION 1: 6 CHAPTER NOTES (category: 'derivations')
     ------------------------------------------------------------------------ */
  {
    id: 'ix-4-not-1',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'derivations',
    title: 'Note 4.1: Production & Propagation of Sound (Mechanical Waves)',
    sourceBadge: 'NCERT Exploration Ch 10 • Core Theory',
    pyqTag: 'CBSE Foundation • Core Concept',
    content: `[STATEMENT]
Every sound originates from **vibration**—the rapid periodic to-and-fro oscillation of a physical object about its mean position:
- Struck steel prongs of a tuning fork, plucked guitar or sitar strings, fluttering vocal cords inside the human larynx, and a buzzing loudspeaker cone all push adjacent particles into vibration.

1. **Need for a Material Medium:** Sound is a **mechanical wave**. It propagates through **solids, liquids, and gases** via successive particle-to-particle collisions and **cannot travel through a vacuum**.
2. **Energy Transfer Without Net Matter Flow:** During sound propagation, the wave carries **energy forward**, while each individual air or water particle simply vibrates back and forth around its own equilibrium spot.
   - *Microphone:* Vibrating diaphragm converts sound energy $\\to$ electrical signals.
   - *Loudspeaker:* Electrically driven cone converts electrical signals $\\to$ mechanical sound vibrations in air.
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH4_BELL_JAR]

**Board Tip:** Why must astronauts floating outside a spacecraft use **radio transmitters (electromagnetic waves)** instead of shouting to one another? Because outer space is a **near-vacuum** lacking air molecules—without a material medium, mechanical sound waves cannot propagate, whereas radio waves travel effortlessly across empty space!
[/DERIVATION]

[RESULT]
$$\\text{Source: Vibrating Body} \\quad \\xrightarrow{\\text{Material Medium Needed}} \\quad \\text{Energy Propagates (Medium Particles Vibrate Locally)}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-not-2',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'derivations',
    title: 'Note 4.2: Longitudinal vs. Transverse Waves (Compressions & Rarefactions)',
    sourceBadge: 'NCERT Exploration Ch 10 • Core Theory',
    pyqTag: 'CBSE High-Yield • Wave Types',
    content: `[STATEMENT]
Imagine pushing and pulling one end of a stretched **slinky coil** back and forth along its length: coils bunch up and spread apart repeatedly, creating alternating high- and low-density pulses that travel along the slinky. Sound moves through air in the exact same way:

- **Compression ($C$):** Region where medium particles crowd close together, creating **higher density and higher pressure** than normal.
- **Rarefaction ($R$):** Region where particles spread farther apart, creating **lower density and lower pressure** than normal.
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH4_LONGITUDINAL_WAVE]

### Longitudinal Waves vs. Transverse Waves
| Feature | Longitudinal Wave (Sound in Air) | Transverse Wave (String / Water Surface) |
| :--- | :--- | :--- |
| **Particle Oscillation Direction** | **Parallel ($\\parallel$)** to the direction of wave propagation | **Perpendicular ($\\perp$)** to the direction of wave propagation |
| **Alternating Structure** | Series of **Compressions ($C$)** and **Rarefactions ($R$)** | Series of **Crests (Peaks)** and **Troughs (Valleys)** |
| **Medium Requirement** | Solids, liquids, and gases | Solids and liquid surfaces (plus EM light waves in vacuum) |
| **NCERT Examples** | Sound waves in air, primary (P) seismic waves | Plucked guitar string, water pond ripples |
[/DERIVATION]

[RESULT]
$$\\text{Sound in Air} = \\text{Longitudinal Mechanical Wave} \\quad (\\text{Particles oscillate } \\parallel \\text{ to wave travel})$$
[/RESULT]`,
  },

  {
    id: 'ix-4-not-3',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'derivations',
    title: 'Note 4.3: Wave Characteristics & The Wave Equation ($v = \\lambda \\nu$) + Interactive Studio',
    sourceBadge: 'NCERT Exploration Ch 10 • Interactive Lab',
    pyqTag: 'CBSE 3M/5M • v = λν & Medium Speed',
    content: `[STATEMENT]
Five physical quantities completely specify a travelling sound wave:

1. **Wavelength ($\\lambda$):** Distance between two consecutive compressions ($C$) or two consecutive rarefactions ($R$). **SI unit:** **metre ($\\text{m}$)**.
2. **Frequency ($\\nu$):** Number of complete oscillations passing a fixed point per second. **SI unit:** **hertz ($\\text{Hz} = \\text{s}^{-1}$)**.
3. **Time Period ($T$):** Time taken for one complete oscillation (from one compression to the next). **SI unit:** **second ($\\text{s}$)**:
   $$\\nu = \\frac{1}{T} \\qquad \\iff \\qquad T = \\frac{1}{\\nu}$$
4. **Amplitude ($A$):** Magnitude of the **maximum disturbance** (maximum change in density or pressure from the average unperturbed value $\\rho_0$).
5. **Wave Speed ($v$):** Distance travelled by a compression per second ($\\lambda$ in time $T$):
   $$v = \\frac{\\lambda}{T} = \\lambda\\,\\nu$$
[/STATEMENT]

[DERIVATION]
### Speed of Sound Across Media & Temperature Effect
Because stiffer particles transfer pushes much faster:
$$v_{\\text{solids}} > v_{\\text{liquids}} > v_{\\text{gases}}$$
- **Air:** $\\approx 331\\text{ m s}^{-1}$ at $0^\\circ\\text{C}$ and **$\\approx 344\\text{ m s}^{-1}$** at $22^\\circ\\text{C}$ (increases as temperature rises).
- **Seawater / Fresh Water:** $\\approx 1500\\text{–}1530\\text{ m s}^{-1}$.
- **Steel / Iron Rail:** $\\approx 5000\\text{ m s}^{-1}$.

**Common Mistake:** Students often think singing a higher-pitched note (doubling frequency $\\nu$) makes sound reach a listener across the room faster! **False!** Speed $v$ depends purely on the **medium and its temperature** ($344\\text{ m s}^{-1}$ in $22^\\circ\\text{C}$ air). Doubling frequency inside the same room simply cuts wavelength in half ($\\lambda = v/\\nu$), and changing amplitude ($A$) affects **loudness/energy only**—never speed or pitch!
[/DERIVATION]

[RESULT]
$$\\nu = \\frac{1}{T} \\qquad \\Big| \\qquad v = \\lambda\\,\\nu = \\frac{\\lambda}{T} \\qquad (\\text{Fixed Medium} \\implies v = \\text{constant})$$
[/RESULT]`,
  },

  {
    id: 'ix-4-not-4',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'derivations',
    title: 'Note 4.4: Human Perception of Sound — Pitch, Loudness, Intensity & Hearing Ranges',
    sourceBadge: 'NCERT Exploration Ch 10 • Characteristics',
    pyqTag: 'CBSE 3M • Pitch vs Loudness vs Intensity',
    content: `[STATEMENT]
How our brain interprets an incoming sound wave depends on frequency, amplitude, and human ear sensitivity:

1. **Pitch (Shrillness vs. Deepness):** Determined by **frequency ($\\nu$)**. Rapid vibrations produce high-pitched shrill sounds (whistle, bird chirp); slow vibrations produce deep low-pitched sounds (bass drum, lion roar).
2. **Loudness vs. Sound Intensity:**
   - **Loudness:** Subjective sensation perceived by the human ear; rises strongly with larger **amplitude ($A$)** (often expressed on the decibel scale, $\\text{dB}$).
   - **Intensity ($I$):** Objective physical sound energy passing per second per unit cross-sectional area perpendicular to travel ($\\text{W m}^{-2}$). Two sounds of equal intensity at $100\\text{ Hz}$ vs. $1000\\text{ Hz}$ can still feel unequally loud to human ears!
[/STATEMENT]

[DERIVATION]
### Pitch vs. Loudness vs. Intensity — Comparison
| Characteristic | Governing Wave Parameter | Physical vs. Perceptual | Everyday Contrast |
| :--- | :--- | :--- | :--- |
| **Pitch** | **Frequency ($\\nu$)** | Perception of frequency | Flute (high $\\nu$) vs. Bass Drum (low $\\nu$) |
| **Loudness** | **Amplitude ($A$)** + ear sensitivity | Subjective sensation ($\\text{dB}$) | Whisper vs. Shout at same voice note |
| **Intensity ($I$)** | Energy / (Area $\\times$ Time) | Objective physical quantity ($\\text{W m}^{-2}$) | Measured directly with sound-energy meter |

### Hearing Frequency Ranges Across Nature
- **Human Audible Range:** **$20\\text{ Hz}$ to $20{,}000\\text{ Hz}$ ($20\\text{ kHz}$)**.
- **Infrasonic Sound ($\\nu < 20\\text{ Hz}$):** Too low for human ears—used by **elephants and rhinoceroses** ($\\sim 5\\text{ Hz}$) and emitted ahead of earthquakes/volcanoes.
- **Ultrasonic Sound (Ultrasound, $\\nu > 20\\text{ kHz}$):** Too high for human ears—heard by **dogs ($\\le 25\\text{ kHz}$)** and generated for navigation by **bats and dolphins**.
[/DERIVATION]

[RESULT]
$$\\text{Pitch} \\leftrightarrow \\nu \\text{ (Frequency)} \\qquad \\Big| \\qquad \\text{Loudness} \\leftrightarrow A \\text{ (Amplitude)} \\qquad \\Big| \\qquad \\text{Audible: } 20\\text{ Hz} - 20\\text{ kHz}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-not-5',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'derivations',
    title: 'Note 4.5: Reflection of Sound — Echo, Reverberation & Acoustic Design',
    sourceBadge: 'NCERT Exploration Ch 10 • Acoustic Laws',
    pyqTag: 'CBSE High-Yield • Echo 17.2 m Proof',
    content: `[STATEMENT]
Like light, sound bounces off solid or liquid surfaces following the **laws of reflection**: angle of reflection equals angle of incidence, and both rays plus the normal lie in the same plane. Smooth, hard walls reflect sound strongly, whereas soft, porous materials absorb it.

- **Directed Sound Applications:** *Megaphones, musical horns, doctor stethoscopes* (multiple internal reflections along a rubber tube), and *curved auditorium ceiling soundboards* reflect sound toward the audience evenly.
[/STATEMENT]

[DERIVATION]
### Derivation of Minimum Distance for a Distinct Echo ($d_{\\min} \\approx 17.2\\text{ m}$)
Our human brain retains the sensation of any heard sound for approximately **$0.1\\text{ s}$** (persistence of hearing). To hear an echo separately from the original shout, the reflected sound must arrive **$t \\ge 0.1\\text{ s}$** later after making a full round trip ($2d$):
$$2 d_{\\min} = v \\times t = 344\\text{ m s}^{-1} \\times 0.1\\text{ s} = 34.4\\text{ m}$$
$$d_{\\min} = \\frac{34.4}{2} = 17.2\\text{ m} \\approx 17\\text{ m} \\quad (\\text{in air at } 22^\\circ\\text{C})$$

### Echo vs. Reverberation Comparison
| Feature | Echo | Reverberation |
| :--- | :--- | :--- |
| **What Happens** | Distinct, clear repetition heard after original sound stops | Continuous persistence/blurring caused by rapid overlapping reflections |
| **Arrival Delay** | Reflected wave arrives $\\ge 0.1\\text{ s}$ later ($d \\ge 17.2\\text{ m}$) | Reflections arrive closely ($< 0.1\\text{ s}$ apart) off nearby walls/roof |
| **Control Method** | Avoid wide parallel bare walls at large distances | Cover auditorium walls/ceilings with **acoustic fibreboard, heavy curtains, rough plaster & cushioned seats** |
[/DERIVATION]

[RESULT]
$$2 d = v \\times t \\implies d = \\frac{v\\,t}{2} \\qquad \\Big| \\qquad d_{\\min \\text{ echo}} = \\frac{344 \\times 0.1}{2} = 17.2\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-not-6',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'derivations',
    title: 'Note 4.6: Applications of Ultrasound, Echolocation & SONAR',
    sourceBadge: 'NCERT Exploration Ch 10 • Applied Physics',
    pyqTag: 'CBSE 3M • SONAR & Medical Uses',
    content: `[STATEMENT]
Why does industry, medicine, and marine navigation rely specifically on **ultrasound ($\\nu > 20{,}000\\text{ Hz}$)** instead of ordinary audible sound?
Because speed $v$ is fixed, very high frequency creates an **extremely short wavelength ($\\lambda = v/\\nu$)**—allowing narrow ultrasonic beams to travel straight and reflect cleanly off tiny flaws, organs, or prey without bending/diffracting around them!

1. **Industrial Uses:** Detecting invisible internal **cracks or flaws** inside heavy bridge girders/metal blocks (flaw echoes back early instead of travelling cleanly to the far face), and **ultrasonic cleaning** of spiral tubes & delicate watch/electronic components.
2. **Medical Imaging:** **Ultrasonography** (fetal scanning, locating kidney/gallbladder stones) and **echocardiography** (reflecting ultrasound off moving heart walls).
3. **Biological Echolocation:** **Bats** and **dolphins** emit crisp ultrasonic chirps and decode echo timing and direction to hunt insects or swim past obstacles in total darkness.
4. **SONAR (Sound Navigation and Ranging):** Mounted underneath ships with an ultrasonic **Transmitter** and **Detector** to map seabed depth, sunken wrecks, icebergs, and submarines:
   $$d = \\frac{v \\times t}{2}$$
[/STATEMENT]

[DERIVATION]
[DIAGRAM:IX9_CH4_SONAR]

**Important Note:** Always watch whether a problem gives **one-way time** (such as lightning-to-thunder delay $d = v \\times t$) versus a **round-trip echo / SONAR / echolocation delay** ($d = \\frac{v \\times t}{2}$). Forgetting the factor of $\\frac{1}{2}$ doubles the true ocean depth!
[/DERIVATION]

[RESULT]
$$\\text{Echo / SONAR Depth: } d = \\frac{v \\times t}{2} \\qquad \\Big| \\qquad \\text{High } \\nu \\implies \\text{Tiny } \\lambda \\implies \\text{Sharp Reflections}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 2: WORKED NCERT EXAMPLES & EXERCISES (3 Examples + 3 Exercises)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-4-ex-1',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'examples',
    title: 'Example 1 (Concert Tuning Fork / Musical Note — Finding Wavelength & Time Period)',
    sourceBadge: 'NCERT Exploration Ch 10 • Direct Example',
    pyqTag: 'CBSE 2M • Wave Equation v = λν',
    content: `[STATEMENT]
An orchestra tuning fork vibrates at standard concert pitch **$\\nu = 440\\text{ Hz}$**, emitting sound into $22^\\circ\\text{C}$ concert-hall air where speed of sound is **$v = 344\\text{ m s}^{-1}$**. Calculate:
1. The **wavelength ($\\lambda$)** of the sound wave in air.
2. Its **time period ($T$)** in seconds and milliseconds.
[/STATEMENT]

[DERIVATION]
1. **Wavelength Using $v = \\lambda \\nu$:**
   $$\\lambda = \\frac{v}{\\nu} = \\frac{344}{440} \\approx 0.782\\text{ m} \\ (78.2\\text{ cm})$$
2. **Time Period Using $T = \\frac{1}{\\nu}$:**
   $$T = \\frac{1}{440\\text{ Hz}} \\approx 0.00227\\text{ s} = 2.27\\text{ ms}$$
[/DERIVATION]

[RESULT]
$$\\lambda \\approx 0.782\\text{ m} \\qquad \\Big| \\qquad T \\approx 2.27 \\times 10^{-3}\\text{ s} = 2.27\\text{ ms}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-ex-2',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'examples',
    title: 'Example 2 (Lightning Flash & Thunderclap Delay — Why Light Leads Sound)',
    sourceBadge: 'NCERT Exploration Ch 10 • Conceptual Numerical',
    pyqTag: 'CBSE High-Yield • One-Way Distance',
    content: `[STATEMENT]
A student watches a bright lightning bolt strike a distant radio tower and hears the thunderclap **$4.0\\text{ s}$ later**. Taking speed of sound in air as **$340\\text{ m s}^{-1}$** and speed of light as **$3 \\times 10^8\\text{ m s}^{-1}$**:
1. Calculate the distance between the tower and the student.
2. Explain why the flash is seen practically at the exact instant of the strike.
[/STATEMENT]

[DERIVATION]
1. **Time Light Needs Over ~1.4 km:**
   $$t_{\\text{light}} \\approx \\frac{1360}{3 \\times 10^8} \\approx 4.5 \\times 10^{-6}\\text{ s}$$
   That microsecond delay is invisible to human reaction, so **$4.0\\text{ s}$ is purely the one-way sound travel time**!
2. **Distance Using Uniform Sound Speed ($d = v \\times t$, NO $\\frac{1}{2}$ factor here!):**
   $$d = 340\\text{ m s}^{-1} \\times 4.0\\text{ s} = 1360\\text{ m} = 1.36\\text{ km}$$
[/DERIVATION]

[RESULT]
$$d = 1360\\text{ m} = 1.36\\text{ km} \\qquad (\\text{Light arrives in } \\sim 4.5\\text{ }\\mu\\text{s})$$
[/RESULT]`,
  },

  {
    id: 'ix-4-ex-3',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'examples',
    title: 'Example 3 (Human Audible Wavelength Range in Air at 22°C)',
    sourceBadge: 'NCERT Exploration Ch 10 • Range Limits',
    pyqTag: 'CBSE 3M • Audible Spectrum',
    content: `[STATEMENT]
The human ear hears frequencies from **$20\\text{ Hz}$** up to **$20{,}000\\text{ Hz}$ ($20\\text{ kHz}$)**. Given speed of sound in air $v = 344\\text{ m s}^{-1}$, determine the **maximum and minimum audible wavelengths** in air.
[/STATEMENT]

[DERIVATION]
From $\\lambda = \\frac{v}{\\nu}$, lowest frequency gives longest wavelength and highest frequency gives shortest wavelength:
1. **Longest Audible Wavelength ($\\nu_{\\min} = 20\\text{ Hz}$):**
   $$\\lambda_{\\max} = \\frac{344}{20} = 17.2\\text{ m}$$
2. **Shortest Audible Wavelength ($\\nu_{\\max} = 20{,}000\\text{ Hz}$):**
   $$\\lambda_{\\min} = \\frac{344}{20{,}000} = 0.0172\\text{ m} = 1.72\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$\\lambda_{\\text{audible}} \\text{ spans } 1.72\\text{ cm} \\ (0.0172\\text{ m}) \\text{ to } 17.2\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-exc-1',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'exercises',
    title: 'Exercise 1 (Mountain Cliff Echo — Round-Trip Factor d = vt/2)',
    sourceBadge: 'NCERT Ch 10 Exercise • Echo Distance',
    pyqTag: 'CBSE 3M • Echo Numerical',
    content: `[STATEMENT]
A hiker standing in front of a steep vertical cliff claps loudly and hears the echo **$2.5\\text{ s}$ later**. If the speed of sound on that warm afternoon is **$346\\text{ m s}^{-1}$**, how far is the cliff from the hiker?
[/STATEMENT]

[DERIVATION]
1. Notice sound travels **to the cliff** (distance $d$) AND **back to the hiker** (another $d$), making total acoustic path length **$2d$**.
2. Substitute $v = 346\\text{ m s}^{-1}$ and $t = 2.5\\text{ s}$:
   $$d = \\frac{v \\times t}{2} = \\frac{346 \\times 2.5}{2} = 173 \\times 2.5 = 432.5\\text{ m}$$
[/DERIVATION]

[RESULT]
$$d = 432.5\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-exc-2',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'exercises',
    title: 'Exercise 2 (NCERT Exploration SONAR Depth — Sunken Ship Detection)',
    sourceBadge: 'NCERT Exploration Ch 10 Direct Numerical',
    pyqTag: 'CBSE Direct 3M • SONAR Calculation',
    content: `[STATEMENT]
A salvage vessel searching for a sunken ship sends an ultrasonic **SONAR** pulse straight downward into seawater and detects the reflected echo **$5.0\\text{ s}$** after emission. Taking the speed of sound in seawater as **$1525\\text{ m s}^{-1}$**, find the depth of the sunken ship below the hull.
[/STATEMENT]

[DERIVATION]
1. Total path travelled by the ultrasonic pulse down to the wreck and back up to the detector is **$2d = v \\times t$**.
2. Solve for seabed depth $d$:
   $$d = \\frac{v \\times t}{2} = \\frac{1525 \\times 5.0}{2} = \\frac{7625}{2} = 3812.5\\text{ m} \\ (\\approx 3.81\\text{ km})$$
[/DERIVATION]

[RESULT]
$$d = 3812.5\\text{ m} \\ (3.8125\\text{ km})$$
[/RESULT]`,
  },

  {
    id: 'ix-4-exc-3',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'exercises',
    title: 'Exercise 3 (Reading Wave Graphs — Amplitude, Wavelength, Frequency & Speed)',
    sourceBadge: 'NCERT Ch 10 Exercise • Graph Analysis',
    pyqTag: 'CBSE High-Yield • Paired Waveform Skill',
    content: `[STATEMENT]
From two synchronized oscilloscope traces of a sound wave in air:
- **Graph A (Density vs. Distance):** Peaks repeat at $x = 0.2\\text{ m},\\ 1.0\\text{ m},\\ 1.8\\text{ m}$, rising $0.04$ units above the equilibrium density line.
- **Graph B (Density vs. Time at a fixed mic):** Peaks repeat at $t = 0.0\\text{ s},\\ 0.0025\\text{ s},\\ 0.0050\\text{ s}$.

Read **Amplitude**, **Wavelength ($\\lambda$)**, **Time Period ($T$)**, **Frequency ($\\nu$)**, and compute **Wave Speed ($v$)**.
[/STATEMENT]

[DERIVATION]
1. **Amplitude:** Maximum rise above average density line $= 0.04$ density units.
2. **Wavelength ($\\lambda$, crest-to-crest in Graph A):**
   $$\\lambda = 1.0\\text{ m} - 0.2\\text{ m} = 0.8\\text{ m}$$
3. **Time Period ($T$, crest-to-crest in Graph B) & Frequency ($\\nu$):**
   $$T = 0.0025\\text{ s} \\implies \\nu = \\frac{1}{0.0025} = 400\\text{ Hz}$$
4. **Wave Speed ($v = \\lambda \\nu$):**
   $$v = 0.8\\text{ m} \\times 400\\text{ Hz} = 320\\text{ m s}^{-1}$$
[/DERIVATION]

[RESULT]
$$\\lambda = 0.8\\text{ m},\\quad T = 2.5\\text{ ms},\\quad \\nu = 400\\text{ Hz},\\quad v = 320\\text{ m s}^{-1}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     SECTION 3: 10 HIGH-YIELD CBQs (Assertion-Reason, Case Study, Graph, Found.)
     ------------------------------------------------------------------------ */
  {
    id: 'ix-4-cbq-1',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason: Does Shouting Louder or Singing Higher Make Sound Faster?)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • Speed Independence',
    content: `[STATEMENT]
**Assertion (A):** Inside a classroom at uniform temperature, a loud high-pitched whistle ($2000\\text{ Hz}$) and a soft deep drum beat ($100\\text{ Hz}$) reach the back row at the **exact same speed**.

**Reason (R):** Speed of a mechanical sound wave is fixed by the elastic properties and temperature of the medium, independent of the wave's frequency or amplitude.

Choose the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) A is false, R is true.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Speed Independence Check</summary>

1. In $22^\\circ\\text{C}$ classroom air, both waves travel at $v \\approx 344\\text{ m s}^{-1}$.
2. Higher frequency simply shortens $\\lambda = v/\\nu$ ($0.172\\text{ m}$ vs $3.44\\text{ m}$), and higher loudness merely enlarges amplitude $A$ without altering speed!
3. Both **A** and **R** are true, and **R** cleanly explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-2',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason: Why Two Astronauts on the Moon Cannot Hear Direct Shouts)',
    sourceBadge: 'CBSE Class IX • CBQ | Assertion–Reason',
    pyqTag: 'Assertion–Reason • Vacuum Medium',
    content: `[STATEMENT]
**Assertion (A):** Two astronauts standing two metres apart on the lunar surface can clearly see each other flash headlamps, yet cannot hear each other shout without radio headsets.

**Reason (R):** Light is a transverse electromagnetic wave needing no medium, whereas sound is a mechanical compression wave requiring a material medium (absent on the airless Moon).

Identify the correct option:
- (A) Both A and R are true, and R is the correct explanation of A.
- (B) Both A and R are true, but R is NOT the correct explanation of A.
- (C) A is true, R is false.
- (D) Both A and R are false.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Medium Comparison</summary>

The Moon has virtually no atmosphere (vacuum). Electromagnetic light & radio signals propagate across empty space, whereas sound compressions and rarefactions cannot form without air molecules! Thus both **A** and **R** are true and **R** explains **A**.
</details>
[/DERIVATION]

[RESULT]
$$\\text{Correct Answer: } \\mathbf{(A)}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-3',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 3 (Case Study: Auditorium Acoustics — Echo vs. Reverberation Control)',
    sourceBadge: 'CBSE Class IX • Case-Study (4M)',
    pyqTag: 'Case Study • Acoustics & Hall Size',
    content: `[STATEMENT]
A newly built rectangular school auditorium ($30\\text{ m}$ long, bare concrete walls and empty wooden benches) suffers from muddled speech during assemblies, plus distinct echoes from the rear wall ($v_{\\text{air}} = 340\\text{ m s}^{-1}$).

1. Calculate the **arrival delay** of the rear-wall echo heard by the principal standing near the front stage ($30\\text{ m}$ from rear wall), and state why it registers as a distinct echo rather than seamless direct speech.
2. Contrast **reverberation** from **echo**, and list three practical acoustic modifications to fix the hall.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Acoustics Calculation & Fixes</summary>

1. **Rear-Wall Echo Time ($2d = 2 \\times 30 = 60\\text{ m}$):**
   $$t = \\frac{2d}{v} = \\frac{60}{340} \\approx 0.176\\text{ s} > 0.1\\text{ s}$$
   Because $0.176\\text{ s}$ exceeds the $0.1\\text{ s}$ persistence of hearing (since $30\\text{ m} > d_{\\min} = 17.0\\text{ m}$), it returns as a distinct confusing echo!
2. **Echo vs. Reverberation:** Side walls/ceiling closer than $17\\text{ m}$ bounce sounds back rapidly ($< 0.1\\text{ s}$), creating continuous blurring persistence (**reverberation**).
3. **Three Fixes:** Line walls/ceilings with **compressed fibreboard acoustic panels**, hang **heavy pleated stage curtains**, and install **thick cushioned fabric seats & carpeting**.
</details>
[/DERIVATION]

[RESULT]
$$t_{\\text{rear echo}} \\approx 0.176\\text{ s} > 0.1\\text{ s} \\qquad \\Big| \\qquad \\text{Fix: Porous acoustic panels, heavy drapes \\& cushioned seats}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-4',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 4 (Graph CBQ: Identifying Higher Pitch vs. Louder Sound From Waveforms)',
    sourceBadge: 'CBSE Class IX • Waveform Comparison',
    pyqTag: 'Graph Skill • Pitch vs Amplitude',
    content: `[STATEMENT]
Over an identical **$0.01\\text{ s}$** oscilloscope window:
- **Trace X:** Shows **4 complete waves** with peak height **$2\\text{ units}$**.
- **Trace Y:** Shows **8 complete waves** with peak height **$1\\text{ unit}$**.
- **Trace Z:** Shows **4 complete waves** with peak height **$5\\text{ units}$**.

Identify which trace is: (a) **highest-pitched (shrillest)**, (b) **loudest**, and (c) find the **frequency** of Trace Y.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Trace Comparison</summary>

1. **Frequencies ($\\nu = \\text{cycles} / 0.01\\text{ s}$):**
   - $\\nu_X = 4 / 0.01 = 400\\text{ Hz}$
   - $\\nu_Y = 8 / 0.01 = 800\\text{ Hz}$ (**Highest Pitch!**)
   - $\\nu_Z = 4 / 0.01 = 400\\text{ Hz}$
2. **Amplitudes:** $A_Z = 5 > A_X = 2 > A_Y = 1 \\implies$ **Trace Z is loudest** ($5\\text{ units}$)!
</details>
[/DERIVATION]

[RESULT]
$$\\text{Highest Pitch: } \\mathbf{Y}\\ (800\\text{ Hz}) \\qquad \\Big| \\qquad \\text{Loudest: } \\mathbf{Z}\\ (A = 5)$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-5',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 5 (Sound Refraction Into Water — Fixed Frequency vs. 4.5× Longer Wavelength)',
    sourceBadge: 'JEE/NEET Foundation • Medium Boundary',
    pyqTag: 'Foundation Concept • Air → Water',
    content: `[STATEMENT]
A foghorn emits a **$500\\text{ Hz}$** sound wave that passes downward from air ($v_{\\text{air}} = 340\\text{ m s}^{-1}$) directly into lake water ($v_{\\text{water}} = 1530\\text{ m s}^{-1}$). What happens to its **frequency ($\\nu$)** and **wavelength ($\\lambda$)** underwater?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Boundary Refraction Proof</summary>

1. **Frequency Never Changes Across a Boundary:** Water molecules at the surface are forced to oscillate at the exact rate the air pushes them:
   $$\\nu_{\\text{water}} = \\nu_{\\text{air}} = 500\\text{ Hz}$$
2. **Wavelength Jumps Proportionally with Speed ($\\lambda = v/\\nu$):**
   $$\\lambda_{\\text{air}} = \\frac{340}{500} = 0.68\\text{ m}, \\qquad \\lambda_{\\text{water}} = \\frac{1530}{500} = 3.06\\text{ m} \\ (4.5\\times \\text{ longer!})$$
</details>
[/DERIVATION]

[RESULT]
$$\\nu = 500\\text{ Hz (Unchanged)} \\qquad \\Big| \\qquad \\lambda_{\\text{air}} = 0.68\\text{ m} \\to \\lambda_{\\text{water}} = 3.06\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-6',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 6 (Echoes Between Two Parallel Valley Cliffs — Calculating Total Valley Width)',
    sourceBadge: 'JEE/NEET Foundation • Double Echo',
    pyqTag: 'Foundation Multi-Step • Double Cliff Echo',
    content: `[STATEMENT]
A student stands inside a steep canyon between two parallel rock cliffs and fires a starter pistol ($v = 340\\text{ m s}^{-1}$). The first distinct echo from the nearer cliff arrives after **$2.0\\text{ s}$**, and the echo from the farther cliff arrives after **$3.0\\text{ s}$**. Calculate:
1. Total distance separating the two cliffs.
2. When will the student hear the **third** echo (after bouncing off both cliffs)?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Double-Cliff Solution</summary>

1. **Distance to Each Cliff:**
   $$d_1 = \\frac{340 \\times 2.0}{2} = 340\\text{ m}, \\qquad d_2 = \\frac{340 \\times 3.0}{2} = 510\\text{ m}$$
2. **Total Canyon Width:**
   $$D = d_1 + d_2 = 340 + 510 = 850\\text{ m}$$
3. **Third Echo:** Sound goes from student to Cliff 1 ($d_1$), reflects across full canyon to Cliff 2 ($D$), and returns to student ($d_2$)—total path $d_1 + (d_1+d_2) + d_2 = 2(d_1+d_2) = 1700\\text{ m}$:
   $$t_3 = t_1 + t_2 = 2.0 + 3.0 = 5.0\\text{ s}$$
</details>
[/DERIVATION]

[RESULT]
$$D = 850\\text{ m} \\qquad \\Big| \\qquad \\text{3rd Echo at } t_3 = 5.0\\text{ s}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-7',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 7 (Bat Echolocation — Ultrasonic Wavelength & Moth Target Distance)',
    sourceBadge: 'CBSE Class IX • Applied Ultrasound',
    pyqTag: 'Echolocation • Ultrasound λ Check',
    content: `[STATEMENT]
A foraging bat emits an **$80\\text{ kHz}$** ultrasonic chirp in cool night air ($v = 344\\text{ m s}^{-1}$) and hears an echo returning off a flying moth after **$0.05\\text{ s}$**.
1. Calculate the **wavelength ($\\lambda$)** of the bat's chirp in millimetres.
2. How far away is the moth?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Bat Echolocation Math</summary>

1. **Ultrasonic Wavelength ($\\nu = 80\\text{ kHz} = 80{,}000\\text{ Hz}$):**
   $$\\lambda = \\frac{344}{80{,}000} = 0.0043\\text{ m} = 4.3\\text{ mm}$$
   Notice $\\lambda = 4.3\\text{ mm}$ is **smaller than a moth wing**, allowing crisp sharp reflections instead of bending around it!
2. **Moth Distance ($t = 0.05\\text{ s}$ round trip):**
   $$d = \\frac{344 \\times 0.05}{2} = \\frac{17.2}{2} = 8.6\\text{ m}$$
</details>
[/DERIVATION]

[RESULT]
$$\\lambda = 4.3\\text{ mm} \\qquad \\Big| \\qquad d_{\\text{moth}} = 8.6\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-8',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 8 (Kinematics + Sound Bridge: Stone Dropped Into Deep Well Splash Delay)',
    sourceBadge: 'JEE/NEET Foundation • Ch 1 + Ch 4 Combo',
    pyqTag: 'Foundation 2-Stage • Free Fall + Sound',
    content: `[STATEMENT]
A stone is dropped from rest ($u = 0$) at the top edge of a deep well whose water surface lies **$80\\text{ m}$** below ($g = 10\\text{ m s}^{-2}$, $v_{\\text{sound}} = 320\\text{ m s}^{-1}$). How many seconds after releasing the stone will the person hear the **water splash**?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Two-Stage Time Solution</summary>

Total delay combines downward free-fall time plus upward sound travel time:
1. **Stage 1 — Stone Fall ($h = \\frac{1}{2}g t_1^2$):**
   $$80 = \\frac{1}{2}(10) t_1^2 \\implies t_1^2 = 16 \\implies t_1 = 4.0\\text{ s}$$
2. **Stage 2 — Sound Rising Up ($t_2 = h / v_{\\text{sound}}$):**
   $$t_2 = \\frac{80}{320} = 0.25\\text{ s}$$
3. **Total Splash Delay:**
   $$t_{\\text{total}} = 4.0 + 0.25 = 4.25\\text{ s}$$
</details>
[/DERIVATION]

[RESULT]
$$t_{\\text{total}} = t_{\\text{fall}} + t_{\\text{sound}} = 4.0 + 0.25 = 4.25\\text{ s}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-9',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 9 (Why Audible Sound Bends Around Doorways While Ultrasound Maps Tiny Flaws)',
    sourceBadge: 'CBSE Class IX • Wavelength–Obstacle Trap',
    pyqTag: 'Conceptual Reasoning • λ vs Target Size',
    content: `[STATEMENT]
A person outside an open doorway clearly hears a bass drum ($172\\text{ Hz}$) playing around the corner, yet a technician inspecting a steel axle uses **$2\\text{ MHz}$ ultrasound** ($2 \\times 10^6\\text{ Hz}$, $v_{\\text{steel}} = 5000\\text{ m s}^{-1}$) to spot a $5\\text{ mm}$ crack. Compare both wavelengths to explain this difference.
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Wavelength Comparison</summary>

1. **Bass Drum in Air ($\\nu = 172\\text{ Hz},\\ v = 344\\text{ m s}^{-1}$):**
   $$\\lambda_{\\text{drum}} = \\frac{344}{172} = 2.0\\text{ m}$$
   Since $\\lambda = 2.0\\text{ m}$ is comparable to a classroom doorway (~$1\\text{ m}$), the sound bends/diffracts strongly around corners!
2. **2 MHz Ultrasound Inside Steel ($v = 5000\\text{ m s}^{-1}$):**
   $$\\lambda_{\\text{steel}} = \\frac{5000}{2 \\times 10^6} = 0.0025\\text{ m} = 2.5\\text{ mm}$$
   Because $2.5\\text{ mm} < 5\\text{ mm}$ crack width, the beam **cannot bend around the crack** and reflects directly back to the detector!
</details>
[/DERIVATION]

[RESULT]
$$\\lambda_{\\text{drum}} = 2.0\\text{ m (bends around doorway)} \\qquad \\Big| \\qquad \\lambda_{\\text{ultrasound}} = 2.5\\text{ mm (reflects off } 5\\text{ mm flaw)}$$
[/RESULT]`,
  },

  {
    id: 'ix-4-cbq-10',
    classLevel: 'IX',
    chapterNum: 4,
    category: 'competitive',
    title: 'CBQ 10 (Ultrasonic Flaw Detector Time-Gate Check — Finding Hidden Air Pocket Depth)',
    sourceBadge: 'CBSE Class IX • Applied Industrial Ultrasound',
    pyqTag: 'Ultrasound Testing • Time-Delay Logic',
    content: `[STATEMENT]
During non-destructive inspection of a **$2.5\\text{ m}$** thick solid steel block ($v_{\\text{steel}} = 5000\\text{ m s}^{-1}$), an ultrasonic detector normally records a clean back-wall echo at **$1.0\\text{ ms}$**. At one spot, an unexpected early echo flashes on the screen at **$0.36\\text{ ms}$**. How deep inside the steel block lies the hidden internal crack?
[/STATEMENT]

[DERIVATION]
<details class="mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
<summary class="cursor-pointer text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-300 select-none">Expand Flaw Depth Calculation</summary>

1. Note first: normal full-thickness check confirms $d_{\\text{back}} = \\frac{5000 \\times 1.0 \\times 10^{-3}}{2} = 2.5\\text{ m}$.
2. For the early flaw echo returning at $t_{\\text{flaw}} = 0.36\\text{ ms} = 0.36 \\times 10^{-3}\\text{ s}$:
   $$d_{\\text{crack}} = \\frac{v \\times t_{\\text{flaw}}}{2} = \\frac{5000 \\times 0.36 \\times 10^{-3}}{2} = 2.5 \\times 0.36 = 0.90\\text{ m}$$
</details>
[/DERIVATION]

[RESULT]
$$d_{\\text{crack}} = 0.90\\text{ m} \\text{ inside the steel surface}$$
[/RESULT]`,
  },
];
