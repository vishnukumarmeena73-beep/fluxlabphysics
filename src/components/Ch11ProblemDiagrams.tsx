import React from 'react';

export interface Ch11ProblemDiagramEntry {
  caption?: string;
  svg: string;
}

const plateWrap = (svg: string, caption?: string): string => {
  const capHtml = caption
    ? `<figcaption class="ch8-diag-cap">${caption}</figcaption>`
    : '';
  return `<figure class="ch8-diag-plate">${svg}${capHtml}</figure>`;
};

/**
 * Publication-grade NCERT-style dual diagrams (spoiler-free questionDiagram +
 * analytical solutionDiagram) for Class XII Chapter 11:
 * Dual Nature of Radiation and Matter — Examples (3), Exercises (8), CBQs (12).
 *
 * Uses .ch8-diag-plate / .d8-ink* theme-aware classes for Light & Dark modes.
 * Zero raw underscores in SVG text (always kebab-case <tspan baseline-shift="sub">).
 */
export const CH11_PROBLEM_DIAGRAMS: Record<string, Ch11ProblemDiagramEntry> = {
  /* NCERT Example 11.2 — Solution Energy Budget Bar */
  ex112_s: {
    caption:
      '<strong>Energy Budget (Example 11.2):</strong> Each incident photon delivers <em>E</em> = 2.74 eV; 2.14 eV frees the electron from caesium (<em>φ</em><sub>0</sub>) and the remaining 0.60 eV equals <em>eV</em><sub>0</sub> = <em>K</em><sub>max</sub>.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 176" role="img" aria-label="Energy budget stacked bar showing total photon energy 2.74 eV equals work function 2.14 eV plus maximum kinetic energy 0.60 eV">
      <text x="230" y="22" text-anchor="middle" font-size="12" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Caesium Photoelectric Energy Budget</text>

      <!-- Top Total Photon Bar -->
      <rect x="44" y="42" width="372" height="34" rx="8" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="230" y="63" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">Incident Photon: E = hc / λ = 2.74 eV</text>

      <!-- Vertical split connector guides -->
      <line x1="44" y1="76" x2="44" y2="96" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="334.5" y1="76" x2="334.5" y2="96" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="416" y1="76" x2="416" y2="96" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>

      <!-- Bottom Split Bar: 2.14/2.74 * 372 = 290.5px, 0.60/2.74 * 372 = 81.5px -->
      <rect x="44" y="96" width="290.5" height="38" rx="8" fill="#d97706" fill-opacity="0.2" stroke="#d97706" stroke-width="1.8"/>
      <text x="189" y="119" text-anchor="middle" font-size="10.8" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Work Function φ<tspan baseline-shift="sub" font-size="8">0</tspan> = 2.14 eV</text>

      <rect x="334.5" y="96" width="81.5" height="38" rx="8" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="1.8"/>
      <text x="375" y="114" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#047857">eV<tspan baseline-shift="sub" font-size="7.2">0</tspan></text>
      <text x="375" y="126" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#047857">0.60 eV</text>

      <!-- Footer -->
      <text x="230" y="158" text-anchor="middle" font-size="9.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">E = 2.74 eV ⇒ λ = 1242 / 2.74 ≈ 454 nm (blue visible)</text>
    </svg>`,
  },

  /* NCERT Ex. 11.1 — 30 kV X-Ray Tube Schematic (Question Diagram) */
  exc111_q: {
    caption:
      '<strong>Setup (NCERT Ex. 11.1):</strong> Evacuated X-ray tube accelerating electrons from rest across <em>V</em> = 30 kV onto a heavy metal target to emit shortest-wavelength X-rays (<em>λ</em><sub>min</sub>).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 206" role="img" aria-label="Evacuated X-ray tube schematic with heated cathode, 30 kV accelerating potential, heavy metal anode target, and emitted X-ray beam">
      <defs>
        <marker id="d11p-e" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d11p-x" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#e11d48"/>
        </marker>
      </defs>

      <text x="230" y="21" text-anchor="middle" font-size="12" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">30 kV X-Ray Tube (Inverse Photoelectric Limit)</text>

      <!-- Evacuated Glass Bulb -->
      <rect x="74" y="42" width="312" height="96" rx="48" fill="#0ea5e9" fill-opacity="0.06" stroke="#0284c7" stroke-width="1.9"/>

      <!-- Heated Cathode Filament (left) -->
      <path d="M 102 74 L 116 74 Q 124 90 116 106 L 102 106" fill="none" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/>
      <text x="112" y="64" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Cathode (−)</text>

      <!-- Electron Beam -->
      <line x1="130" y1="90" x2="292" y2="90" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#d11p-e)"/>
      <circle cx="176" cy="90" r="3" fill="#0284c7"/>
      <circle cx="222" cy="90" r="3" fill="#0284c7"/>
      <circle cx="268" cy="90" r="3" fill="#0284c7"/>
      <text x="212" y="79" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Fast electrons (K = eV)</text>

      <!-- Angled Heavy Metal Anode Target (right) -->
      <polygon points="318,62 346,62 346,118 294,118" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
      <text x="334" y="54" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Target (+)</text>

      <!-- Emitted X-Ray Beam downward-left -->
      <line x1="306" y1="100" x2="278" y2="156" stroke="#e11d48" stroke-width="2.1" marker-end="url(#d11p-x)"/>
      <line x1="316" y1="105" x2="296" y2="160" stroke="#e11d48" stroke-width="2.1" marker-end="url(#d11p-x)"/>
      <text x="308" y="176" text-anchor="start" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">X-rays (ν<tspan baseline-shift="sub" font-size="7.2">max</tspan>, λ<tspan baseline-shift="sub" font-size="7.2">min</tspan>)</text>

      <!-- High Voltage Supply Bracket -->
      <polyline points="108,110 108,162 178,162" fill="none" class="d8-ink-s" stroke-width="1.6"/>
      <polyline points="346,96 398,96 398,162 246,162" fill="none" class="d8-ink-s" stroke-width="1.6"/>
      <rect x="178" y="149" width="68" height="26" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="212" y="166" text-anchor="middle" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace" fill="#1d4ed8">V = 30 kV</text>

      <text x="230" y="196" text-anchor="middle" font-size="8.6" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Evacuated tube — full electron KE converts to a single photon</text>
    </svg>`,
  },

  /* NCERT Ex. 11.5 — Millikan Slope Graph (Question Diagram) */
  exc115_q: {
    caption:
      '<strong>Plot (NCERT Ex. 11.5):</strong> Experimental cut-off voltage (<em>V</em><sub>0</sub>) versus incident frequency (<em>ν</em>) straight line with measured slope Δ<em>V</em><sub>0</sub> / Δ<em>ν</em> = 4.12 × 10<sup>−15</sup> V s.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="Stopping potential V0 versus frequency nu straight line with slope 4.12 times 10 to the minus 15 volt-seconds">
      <defs>
        <pattern id="d11p-grid-ex5" width="38" height="32" patternUnits="userSpaceOnUse" x="78" y="38">
          <path d="M 38 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <rect x="78" y="38" width="320" height="144" fill="url(#d11p-grid-ex5)" class="d8-ink"/>

      <!-- Zero-overhang axes strictly from O = (78, 182) -->
      <line x1="78" y1="182" x2="410" y2="182" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="410,177.8 419,182 410,186.2" class="d8-ink-f"/>
      <line x1="78" y1="182" x2="78" y2="36" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="73.8,36 78,27 82.2,36" class="d8-ink-f"/>

      <text x="70" y="194" text-anchor="end" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="248" y="208" text-anchor="middle" font-size="10" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Frequency ν →</text>
      <text x="42" y="112" text-anchor="middle" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 42 112)">Cut-off Voltage V<tspan baseline-shift="sub" font-size="7.4">0</tspan> (V) ↑</text>

      <!-- Straight line from threshold (142, 182) to (376, 52) -->
      <line x1="142" y1="182" x2="376" y2="52" stroke="#0284c7" stroke-width="2.9" stroke-linecap="round"/>
      <circle cx="142" cy="182" r="3.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
      <text x="142" y="196" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">ν<tspan baseline-shift="sub" font-size="7.2">0</tspan></text>

      <!-- Slope triangle above line -->
      <line x1="214" y1="142" x2="214" y2="92" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="214" y1="92" x2="304" y2="92" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="206" y="119" text-anchor="end" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#0f766e">ΔV<tspan baseline-shift="sub" font-size="6.8">0</tspan></text>
      <text x="259" y="85" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#0f766e">Δν</text>

      <!-- Measured slope pill -->
      <rect x="96" y="42" width="188" height="24" rx="7" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.2"/>
      <text x="190" y="57.5" text-anchor="middle" font-size="9" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0f766e">Slope = 4.12 × 10⁻¹⁵ V s</text>
    </svg>`,
  },

  /* CBQ 2 (HRW) — Laser Beam Reflecting Normally Off Flat Mirror (Question Diagram) */
  cbq2_q: {
    caption:
      '<strong>Setup (CBQ 2):</strong> A 10 mW monochromatic laser beam (<em>λ</em> = 620 nm) strikes a perfectly reflecting silvered mirror normally and reflects straight back.',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 156" role="img" aria-label="10 mW 620 nm laser beam striking a vertical flat reflecting mirror normally">
      <defs>
        <marker id="d11p-l" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#e11d48"/>
        </marker>
      </defs>

      <!-- Laser source box -->
      <rect x="28" y="54" width="84" height="44" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <text x="70" y="74" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#f8fafc">Laser</text>
      <text x="70" y="88" text-anchor="middle" font-size="8.4" font-weight="600" font-family="JetBrains Mono, monospace" fill="#fda4af">10 mW</text>

      <!-- Incident beam -->
      <line x1="112" y1="68" x2="318" y2="68" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d11p-l)"/>
      <text x="218" y="58" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">Incident beam (λ = 620 nm)</text>

      <!-- Reflected beam -->
      <line x1="318" y1="86" x2="122" y2="86" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#d11p-l)"/>
      <text x="218" y="104" text-anchor="middle" font-size="8.8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Reflected beam (100%)</text>

      <!-- Mirror -->
      <rect x="328" y="26" width="12" height="100" rx="2" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="340" y1="36" x2="352" y2="26" stroke="#64748b" stroke-width="1.2"/>
      <line x1="340" y1="54" x2="352" y2="44" stroke="#64748b" stroke-width="1.2"/>
      <line x1="340" y1="72" x2="352" y2="62" stroke="#64748b" stroke-width="1.2"/>
      <line x1="340" y1="90" x2="352" y2="80" stroke="#64748b" stroke-width="1.2"/>
      <line x1="340" y1="108" x2="352" y2="98" stroke="#64748b" stroke-width="1.2"/>
      <line x1="340" y1="124" x2="352" y2="114" stroke="#64748b" stroke-width="1.2"/>
      <text x="334" y="142" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Silvered Mirror</text>
    </svg>`,
  },

  /* CBQ 2 (HRW) — Momentum Reversal Proof (Solution Diagram) */
  cbq2_s: {
    caption:
      '<strong>Momentum Reversal (CBQ 2 Solution):</strong> Reflection flips photon momentum from +<em>h/λ</em> to −<em>h/λ</em>, transferring impulse |Δ<em>p</em>| = 2<em>h/λ</em> per photon — twice the impulse of total absorption.',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 162" role="img" aria-label="Photon momentum reversal vector diagram showing pi equals +h over lambda, pf equals -h over lambda, and change in momentum equals 2h over lambda">
      <defs>
        <marker id="d11p-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d11p-r" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#dc2626"/>
        </marker>
        <marker id="d11p-g" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#059669"/>
        </marker>
      </defs>

      <text x="220" y="21" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Per-Photon Momentum Transfer on Normal Reflection</text>

      <!-- Initial p_i -->
      <line x1="120" y1="54" x2="262" y2="54" stroke="#0284c7" stroke-width="2.8" marker-end="url(#d11p-b)"/>
      <text x="112" y="58" text-anchor="end" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">p<tspan baseline-shift="sub" font-size="7.2">i</tspan> = +h/λ</text>

      <!-- Final p_f -->
      <line x1="268" y1="84" x2="126" y2="84" stroke="#dc2626" stroke-width="2.8" marker-end="url(#d11p-r)"/>
      <text x="112" y="88" text-anchor="end" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#b91c1c">p<tspan baseline-shift="sub" font-size="7.2">f</tspan> = −h/λ</text>

      <!-- Vertical Mirror Reference -->
      <line x1="278" y1="36" x2="278" y2="104" stroke="#475569" stroke-width="2.5"/>
      <text x="288" y="72" text-anchor="start" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Mirror</text>

      <!-- Double-length Delta p -->
      <line x1="92" y1="120" x2="348" y2="120" stroke="#059669" stroke-width="3" marker-end="url(#d11p-g)"/>
      <text x="220" y="142" text-anchor="middle" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#047857">|Δp| = |p<tspan baseline-shift="sub" font-size="7.2">f</tspan> − p<tspan baseline-shift="sub" font-size="7.2">i</tspan>| = 2h/λ  ⇒  F = 2P/c (2× absorption)</text>
    </svg>`,
  },

  /* CBQ 3 (Serway & Jewett) — Inverse-Square Point Lamp Setup (Question Diagram) */
  cbq3_q: {
    caption:
      '<strong>Setup (CBQ 3):</strong> Moving a point light source (<em>hν</em> &gt; <em>φ</em><sub>0</sub>) from distance <em>d</em> = 1.0 m to <em>d′</em> = 0.5 m directly in front of the same photocell.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 176" role="img" aria-label="Point lamp moved from distance 1.0 meter to 0.5 meter in front of a photocell">
      <!-- Top row: d = 1.0 m -->
      <circle cx="64" cy="54" r="10" fill="#fbbf24" stroke="#d97706" stroke-width="1.8"/>
      <text x="64" y="34" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Lamp</text>
      <polygon points="74,54 342,32 342,76" fill="#fbbf24" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3 3"/>
      <rect x="342" y="34" width="16" height="40" rx="4" fill="#0284c7" fill-opacity="0.2" stroke="#0284c7" stroke-width="1.8"/>
      <text x="370" y="58" text-anchor="start" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Photocell</text>
      <line x1="74" y1="84" x2="342" y2="84" class="d8-ink-s" stroke-width="1.3"/>
      <text x="208" y="96" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">d = 1.0 m  (I<tspan baseline-shift="sub" font-size="6.8">s</tspan> = 18 μA, V<tspan baseline-shift="sub" font-size="6.8">0</tspan> = 1.2 V)</text>

      <!-- Bottom row: d' = 0.5 m -->
      <circle cx="204" cy="134" r="10" fill="#fbbf24" stroke="#d97706" stroke-width="1.8"/>
      <polygon points="214,134 342,112 342,156" fill="#fbbf24" fill-opacity="0.24" stroke="#f59e0b" stroke-width="1.1"/>
      <rect x="342" y="114" width="16" height="40" rx="4" fill="#0284c7" fill-opacity="0.2" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="214" y1="162" x2="342" y2="162" class="d8-ink-s" stroke-width="1.3"/>
      <text x="278" y="173" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#be123c">d′ = 0.5 m  (I<tspan baseline-shift="sub" font-size="6.8">s</tspan>′ = ?, V<tspan baseline-shift="sub" font-size="6.8">0</tspan>′ = ?)</text>
    </svg>`,
  },

  /* CBQ 3 (Serway & Jewett) — Paired I_p-V Curves (Solution Diagram) */
  cbq3_s: {
    caption:
      '<strong>Diagnostic Plot (CBQ 3 Solution):</strong> Halving distance quadruples intensity (<em>I</em> ∝ 1/<em>d</em><sup>2</sup>), raising saturation current from 18 μA to 72 μA while both curves still converge at the exact same stopping potential −1.2 V.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 220" role="img" aria-label="Paired photocurrent versus voltage curves showing saturation current rising from 18 microamperes to 72 microamperes at the exact same stopping potential minus 1.2 volts">
      <defs>
        <pattern id="d11p-grid-c3" width="38" height="32" patternUnits="userSpaceOnUse" x="62" y="34">
          <path d="M 38 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <rect x="62" y="34" width="340" height="140" fill="url(#d11p-grid-c3)" class="d8-ink"/>

      <!-- 2-quadrant axes -->
      <line x1="56" y1="174" x2="412" y2="174" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="56,170 47,174 56,178" class="d8-ink-f"/>
      <polygon points="412,170 421,174 412,178" class="d8-ink-f"/>
      <line x1="226" y1="174" x2="226" y2="30" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="222,30 226,21 230,30" class="d8-ink-f"/>

      <!-- Curves converging strictly at (-1.2 V) -> (126, 174) -->
      <!-- 18 uA -> y = 144 (bottom) -->
      <path d="M 126 174 C 168 172, 206 144, 276 144 L 398 144" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>
      <!-- 72 uA (4x higher!) -> y = 54 (top) -->
      <path d="M 126 174 C 166 164, 206 54, 276 54 L 398 54" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round"/>

      <circle cx="126" cy="174" r="4.2" fill="#e11d48" stroke="#ffffff" stroke-width="1.3"/>
      <text x="126" y="191" text-anchor="middle" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">−1.2 V</text>
      <text x="226" y="191" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="358" y="191" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Potential V →</text>
      <text x="218" y="34" text-anchor="end" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">I<tspan baseline-shift="sub" font-size="7.2">p</tspan></text>

      <!-- Labels -->
      <text x="404" y="58" text-anchor="start" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">72 μA</text>
      <text x="404" y="148" text-anchor="start" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">18 μA</text>
      <text x="328" y="46" text-anchor="middle" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">d′ = 0.5 m (4× I)</text>
      <text x="328" y="136" text-anchor="middle" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">d = 1.0 m (1× I)</text>

      <text x="230" y="211" text-anchor="middle" font-size="8.6" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">Same −V₀ = −1.2 V · Saturation current quadruples (18 → 72 μA)</text>
    </svg>`,
  },

  /* CBQ 10 (CBSE Graph-Based) — STRICTLY SPOILER-FREE Question Diagram */
  cbq10_q: {
    caption:
      '<strong>Diagnostic Graph (CBQ 10):</strong> Stopping potential (<em>V</em><sub>0</sub>) versus frequency (<em>ν</em>) recorded for two unknown metals <em>P</em> and <em>Q</em> on identical scales.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 228" role="img" aria-label="Stopping potential V0 versus frequency nu plot showing two parallel straight lines labelled Metal P crossing at 5.0 and Metal Q crossing at 8.0">
      <defs>
        <pattern id="d11p-grid-c10" width="28" height="30" patternUnits="userSpaceOnUse" x="64" y="34">
          <path d="M 28 0 L 0 0 0 30" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.12"/>
        </pattern>
      </defs>

      <!-- Equal-spacing grid strictly in quadrant I -->
      <rect x="64" y="34" width="364" height="150" fill="url(#d11p-grid-c10)" class="d8-ink"/>

      <!-- Zero-overhang axes strictly from O = (64, 184) -->
      <line x1="64" y1="184" x2="432" y2="184" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="432,179.8 441,184 432,188.2" class="d8-ink-f"/>
      <line x1="64" y1="184" x2="64" y2="30" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="59.8,30 64,21 68.2,30" class="d8-ink-f"/>

      <!-- X-axis ticks: x(nu) = 64 + 28 * nu (nu = 0..13) -->
      <text x="64" y="198" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">0</text>
      <text x="204" y="198" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">5.0</text>
      <text x="288" y="198" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">8.0</text>
      <text x="344" y="198" text-anchor="middle" font-size="8.8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">10</text>
      <text x="252" y="216" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Frequency ν (×10¹⁴ Hz) →</text>
      <text x="30" y="109" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 30 109)">Stopping Potential V<tspan baseline-shift="sub" font-size="7.2">0</tspan> (V) ↑</text>

      <!-- Metal P (5.0 -> 13.0): V0 = 0.4136 * (nu - 5), y = 184 - 30 * V0 -->
      <!-- (204, 184) -> (400, 97.1) for nu=12 (V0=2.895 V) -->
      <line x1="204" y1="184" x2="400" y2="97.1" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="204" cy="184" r="3.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
      <text x="398" y="88" text-anchor="end" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">Metal P</text>

      <!-- Metal Q (8.0 -> 13.0): V0 = 0.4136 * (nu - 8) -->
      <!-- (288, 184) -> (400, 134.4) for nu=12 (V0=1.654 V) -->
      <line x1="288" y1="184" x2="400" y2="134.4" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="288" cy="184" r="3.8" fill="#e11d48" stroke="#ffffff" stroke-width="1.2"/>
      <text x="404" y="150" text-anchor="end" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">Metal Q</text>
    </svg>`,
  },

  /* CBQ 10 — Analytical Solution Diagram with Negative Intercepts & Slope Cue */
  cbq10_s: {
    caption:
      '<strong>Analytical Solution (CBQ 10):</strong> Backward dashed extrapolations meet the negative <em>V</em><sub>0</sub>-axis at −<em>φ</em><sub>0P</sub>/<em>e</em> = −2.07 V and −<em>φ</em><sub>0Q</sub>/<em>e</em> = −3.31 V; equal slopes confirm tan <em>θ</em> = <em>h/e</em> is universal.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 278" role="img" aria-label="Extrapolated Millikan graph for Metal P and Metal Q showing negative intercepts minus 2.07 V and minus 3.31 V and equal slope h over e">
      <defs>
        <pattern id="d11p-grid-c10s" width="28" height="24" patternUnits="userSpaceOnUse" x="104" y="32">
          <path d="M 28 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <rect x="104" y="32" width="328" height="120" fill="url(#d11p-grid-c10s)" class="d8-ink"/>

      <!-- Frequency axis at V0 = 0 (y = 152) -->
      <line x1="104" y1="152" x2="436" y2="152" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="436,148 445,152 436,156" class="d8-ink-f"/>
      <!-- Vertical V0 axis extended downward for intercepts: scale y = 152 - 26 * V0 -->
      <line x1="104" y1="252" x2="104" y2="28" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="100,28 104,19 108,28" class="d8-ink-f"/>

      <!-- x(nu) = 104 + 26 * nu -->
      <!-- Metal P: nu=0 -> y = 152 + 26*2.07 = 205.8; nu=5 -> (234, 152); nu=12 -> (416, 76.7) -->
      <line x1="104" y1="205.8" x2="234" y2="152" stroke="#0284c7" stroke-width="1.9" stroke-dasharray="4 3"/>
      <line x1="234" y1="152" x2="416" y2="76.7" stroke="#0284c7" stroke-width="2.6"/>

      <!-- Metal Q: nu=0 -> y = 152 + 26*3.31 = 238.1; nu=8 -> (312, 152); nu=12 -> (416, 109.0) -->
      <line x1="104" y1="238.1" x2="312" y2="152" stroke="#e11d48" stroke-width="1.9" stroke-dasharray="4 3"/>
      <line x1="312" y1="152" x2="416" y2="109.0" stroke="#e11d48" stroke-width="2.6"/>

      <!-- Markers -->
      <circle cx="104" cy="205.8" r="3.6" fill="#0284c7" stroke="#ffffff" stroke-width="1.1"/>
      <text x="96" y="209" text-anchor="end" font-size="8.7" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">−φ<tspan baseline-shift="sub" font-size="6.4">0P</tspan>/e = −2.07</text>

      <circle cx="104" cy="238.1" r="3.6" fill="#e11d48" stroke="#ffffff" stroke-width="1.1"/>
      <text x="96" y="241" text-anchor="end" font-size="8.7" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">−φ<tspan baseline-shift="sub" font-size="6.4">0Q</tspan>/e = −3.31</text>

      <circle cx="234" cy="152" r="3.6" fill="#0284c7" stroke="#ffffff" stroke-width="1.1"/>
      <text x="234" y="168" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">5.0</text>
      <circle cx="312" cy="152" r="3.6" fill="#e11d48" stroke="#ffffff" stroke-width="1.1"/>
      <text x="312" y="168" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">8.0</text>

      <!-- Slope triangle above Metal P -->
      <line x1="298" y1="125.5" x2="298" y2="95.7" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 2"/>
      <line x1="298" y1="95.7" x2="370" y2="95.7" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 2"/>
      <text x="334" y="88" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#0f766e">tan θ = h / e</text>

      <text x="418" y="73" text-anchor="end" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">Metal P</text>
      <text x="418" y="123" text-anchor="end" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">Metal Q</text>

      <!-- 6.5 marker -->
      <line x1="273" y1="136" x2="273" y2="152" stroke="#059669" stroke-width="1.4" stroke-dasharray="2 2"/>
      <circle cx="273" cy="135.9" r="3" fill="#059669"/>
      <text x="273" y="179" text-anchor="middle" font-size="7.9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#047857">6.5 (only P emits)</text>

      <text x="240" y="268" text-anchor="middle" font-size="8.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">φ₀P = 2.07 eV  ·  φ₀Q = 3.31 eV  ·  Parallel slope = universal h/e</text>
    </svg>`,
  },

  /* CBQ 12 (CBSE Case Study) — STRICTLY SPOILER-FREE Question Diagram */
  cbq12_q: {
    caption:
      '<strong>Case-Study Plot (CBQ 12):</strong> de Broglie wavelength (<em>λ</em>) versus 1/√<em>V</em> for two charged particles labelled <em>A</em> and <em>B</em> accelerated from rest across potential difference <em>V</em>.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="de Broglie wavelength versus 1 over root V graph showing two straight lines from the origin labelled Particle A steeper and Particle B gentler">
      <defs>
        <pattern id="d11p-grid-c12" width="38" height="32" patternUnits="userSpaceOnUse" x="78" y="34">
          <path d="M 38 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.12"/>
        </pattern>
      </defs>

      <rect x="78" y="34" width="320" height="148" fill="url(#d11p-grid-c12)" class="d8-ink"/>

      <!-- Zero-overhang axes strictly from O = (78, 182) -->
      <line x1="78" y1="182" x2="412" y2="182" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="412,177.8 421,182 412,186.2" class="d8-ink-f"/>
      <line x1="78" y1="182" x2="78" y2="30" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="73.8,30 78,21 82.2,30" class="d8-ink-f"/>

      <text x="70" y="194" text-anchor="end" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="248" y="210" text-anchor="middle" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">1 / √V →</text>
      <text x="40" y="108" text-anchor="middle" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 40 108)">Wavelength λ ↑</text>

      <!-- Exact 2*sqrt(2) = 2.828 ratio: A (dy=-136), B (dy=-48.1) -->
      <line x1="78" y1="182" x2="386" y2="46" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="78" y1="182" x2="386" y2="133.9" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="78" cy="182" r="3.6" class="d8-ink-f"/>

      <text x="392" y="50" text-anchor="start" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">Particle A</text>
      <text x="392" y="138" text-anchor="start" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">Particle B</text>
    </svg>`,
  },

  /* CBQ 12 — Analytical Solution Diagram with Slope Annotation */
  cbq12_s: {
    caption:
      '<strong>Slope Analysis (CBQ 12 Solution):</strong> Since <em>λ</em> = [<em>h</em>/√(2<em>mq</em>)] · (1/√<em>V</em>), a steeper slope directly implies a smaller <em>m·q</em> product. For proton (<em>A</em>) vs. alpha (<em>B</em>), slope<sub>A</sub> / slope<sub>B</sub> = 2√2 ≈ 2.83.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 228" role="img" aria-label="Slope comparison diagram for lambda versus 1 over root V showing slope equals h over root 2mq with proton steeper than alpha by 2 root 2">
      <line x1="78" y1="182" x2="412" y2="182" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="412,177.8 421,182 412,186.2" class="d8-ink-f"/>
      <line x1="78" y1="182" x2="78" y2="30" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="73.8,30 78,21 82.2,30" class="d8-ink-f"/>

      <line x1="366" y1="54.8" x2="366" y2="182" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

      <!-- A: dy=-127.2 at dx=288; B: dy=-45 at dx=288 -->
      <line x1="78" y1="182" x2="366" y2="54.8" stroke="#0284c7" stroke-width="2.8"/>
      <line x1="78" y1="182" x2="366" y2="137" stroke="#e11d48" stroke-width="2.8"/>
      <circle cx="366" cy="54.8" r="3.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="366" cy="137" r="3.8" fill="#e11d48" stroke="#ffffff" stroke-width="1.2"/>

      <text x="373" y="54" text-anchor="start" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">A (proton)</text>
      <text x="373" y="65" text-anchor="start" font-size="8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0369a1">smaller m·q</text>

      <text x="373" y="136" text-anchor="start" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">B (alpha)</text>
      <text x="373" y="147" text-anchor="start" font-size="8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#be123c">8× larger m·q</text>

      <rect x="98" y="34" width="194" height="24" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
      <text x="195" y="49.5" text-anchor="middle" font-size="8.9" font-weight="800" font-family="JetBrains Mono, monospace" fill="#1d4ed8">Slope = h / √(2mq)  ⇒  A/B = 2√2</text>

      <text x="248" y="210" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">At fixed 1/√V, vertical height ratio λ<tspan baseline-shift="sub" font-size="6.8">A</tspan> : λ<tspan baseline-shift="sub" font-size="6.8">B</tspan> = 2.83 : 1</text>
    </svg>`,
  },
};

export function renderCh11ProblemDiagramHtml(id: keyof typeof CH11_PROBLEM_DIAGRAMS): string {
  const entry = CH11_PROBLEM_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch11ProblemDiagram: React.FC<{ id: keyof typeof CH11_PROBLEM_DIAGRAMS }> = ({ id }) => {
  const html = renderCh11ProblemDiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
