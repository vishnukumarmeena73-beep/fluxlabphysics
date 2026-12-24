import React from 'react';

export interface Ch12ProblemDiagramEntry {
  caption?: string;
  svg: string;
}

const plateWrap = (svg: string, caption?: string): string => {
  const capHtml = caption
    ? `<figcaption class="ch8-diag-cap">${caption}</figcaption>`
    : '';
  return `<figure class="ch8-diag-plate">${svg}${capHtml}</figure>`;
};

/** Generates a small wavy photon arrow from (x1,y1) to (x2,y2). */
function samplePhoton(x1: number, y1: number, x2: number, y2: number, amp = 3.2, cycles = 3.2, steps = 36): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const env = t > 0.82 ? (1 - t) / 0.18 : 1;
    const w = amp * env * Math.sin(t * cycles * 2 * Math.PI);
    pts.push(`${i === 0 ? 'M' : 'L'} ${(x1 + dx * t + nx * w).toFixed(1)} ${(y1 + dy * t + ny * w).toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * Publication-grade NCERT-style dual SVG diagrams (strictly spoiler-free
 * questionDiagram + analytical solutionDiagram) for Class XII Chapter 12:
 * Atoms — Examples (5), Exercises (8), CBQs (12).
 *
 * Uses .ch8-diag-plate / .d8-ink* theme-aware classes for Light & Dark modes.
 * Zero raw underscores in SVG text (always kebab-case <tspan baseline-shift="sub">).
 */
export const CH12_PROBLEM_DIAGRAMS: Record<string, Ch12ProblemDiagramEntry> = {
  /* NCERT Example 12.2 — Head-on alpha setup (Spoiler-free Question Diagram) */
  ex122_q: {
    caption:
      '<strong>Setup (Example 12.2):</strong> A 7.7 MeV α-particle (+2<em>e</em>) approaches a stationary gold nucleus (+79<em>e</em>) head-on along the central axis.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 166" role="img" aria-label="Alpha particle +2e with 7.7 MeV kinetic energy approaching stationary gold nucleus +79e head-on along central axis">
      <defs>
        <marker id="d12p-ex2q-a" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#d97706"/>
        </marker>
      </defs>
      <text x="230" y="21" text-anchor="middle" font-size="11.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Head-On α–Gold Encounter (Initial State)</text>
      <line x1="36" y1="92" x2="424" y2="92" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/>

      <!-- Alpha particle -->
      <circle cx="96" cy="92" r="14" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
      <text x="96" y="96" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">+2e</text>
      <text x="96" y="68" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">α-particle</text>
      <text x="96" y="122" text-anchor="middle" font-size="8.7" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">K = 7.7 MeV</text>

      <!-- Velocity Arrow -->
      <line x1="116" y1="92" x2="218" y2="92" stroke="#d97706" stroke-width="2.5" marker-end="url(#d12p-ex2q-a)"/>
      <text x="167" y="82" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Head-on (b = 0)</text>

      <!-- Stationary Gold Nucleus -->
      <circle cx="366" cy="92" r="22" fill="#e11d48" fill-opacity="0.16"/>
      <circle cx="366" cy="92" r="13.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.5"/>
      <text x="366" y="95.5" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">+79e</text>
      <text x="366" y="60" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">Gold Nucleus</text>
      <text x="366" y="128" text-anchor="middle" font-size="8.5" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">(stationary, Z = 79)</text>

      <text x="230" y="152" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Find minimum centre-to-centre separation d before rebound</text>
    </svg>`,
  },

  /* NCERT Example 12.2 — Turning point schematic (Solution Diagram) */
  ex122_s: {
    caption:
      '<strong>Turning Point (Example 12.2):</strong> At <em>d</em> = 30 fm, the α-particle stops momentarily (<em>v</em> = 0) with all kinetic energy stored as Coulomb potential energy <em>U</em>(<em>d</em>)—well outside the true gold nucleus (<em>R</em><sub>Au</sub> ≈ 6 fm).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 198" role="img" aria-label="Alpha particle momentarily at rest at turning point d = 30 fm compared with gold nuclear radius 6 fm">
      <defs>
        <marker id="d12p-ex2s-r" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#e11d48"/>
        </marker>
        <marker id="d12p-ex2s-e" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#059669"/>
        </marker>
      </defs>
      <text x="230" y="21" text-anchor="middle" font-size="11.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Momentary Rest at Closest Approach (d = 30 fm)</text>
      <line x1="36" y1="92" x2="424" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>

      <!-- Rebound path -->
      <line x1="48" y1="87" x2="188" y2="87" stroke="#d97706" stroke-width="2"/>
      <path d="M 188 87 A 5 5 0 0 1 188 97" fill="none" stroke="#e11d48" stroke-width="2"/>
      <line x1="188" y1="97" x2="62" y2="97" stroke="#e11d48" stroke-width="2" marker-end="url(#d12p-ex2s-r)"/>

      <!-- Turning point marker -->
      <circle cx="193" cy="92" r="11" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="1.8"/>
      <text x="193" y="95.2" text-anchor="middle" font-size="8.2" font-weight="800" font-family="Inter, sans-serif" fill="#047857">+2e</text>
      <rect x="130" y="42" width="126" height="24" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.1"/>
      <text x="193" y="57.5" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#047857">v = 0 · U(d) = 7.7 MeV</text>

      <!-- Gold Nucleus & true radius R_Au -->
      <circle cx="366" cy="92" r="16" fill="#e11d48" stroke="#ffffff" stroke-width="1.6"/>
      <text x="366" y="95.5" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">+79e</text>
      <line x1="366" y1="108" x2="366" y2="128" stroke="#be123c" stroke-width="1.1" stroke-dasharray="2 2"/>
      <text x="366" y="138" text-anchor="middle" font-size="8.2" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">R<tspan baseline-shift="sub" font-size="6.1">Au</tspan> ≈ 6 fm</text>

      <!-- Closest approach bracket d = 30 fm -->
      <line x1="193" y1="106" x2="193" y2="162" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="366" y1="112" x2="366" y2="162" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="250" y1="154" x2="197" y2="154" stroke="#059669" stroke-width="1.6" marker-end="url(#d12p-ex2s-e)"/>
      <line x1="310" y1="154" x2="362" y2="154" stroke="#059669" stroke-width="1.6" marker-end="url(#d12p-ex2s-e)"/>
      <text x="280" y="158" text-anchor="middle" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#047857">d ≈ 30 fm</text>

      <text x="230" y="186" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">d = 30 fm &gt; R<tspan baseline-shift="sub" font-size="6">Au</tspan> ≈ 6 fm ⇒ pure Coulomb scattering (no nuclear contact)</text>
    </svg>`,
  },

  /* NCERT Ex. 12.8 — 12.5 eV beam energy ceiling & 3 emission lines (Solution Diagram) */
  exc128_s: {
    caption:
      '<strong>Emission Cascade (NCERT Ex. 12.8):</strong> A 12.5 eV electron beam reaches −1.1 eV (below <em>n</em> = 4 at −0.85 eV), so hydrogen excites only up to <em>n</em> = 3 and emits 3 lines: two Lyman (UV) and one Balmer H<sub>α</sub> (visible red).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="Hydrogen 3-level energy diagram showing 12.5 eV beam ceiling at -1.1 eV below n=4 and three allowed emission lines: 3 to 1, 2 to 1, and 3 to 2">
      <defs>
        <marker id="d12p-ex8-ly" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#7c3aed"/>
        </marker>
        <marker id="d12p-ex8-r" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#ef4444"/>
        </marker>
      </defs>
      <text x="230" y="20" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">12.5 eV Beam Ceiling &amp; Allowed Emissions</text>

      <!-- n = 4 (unreachable, faint) y = 42 -->
      <line x1="78" y1="42" x2="366" y2="42" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
      <text x="70" y="45" text-anchor="end" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" fill="#94a3b8">n = 4</text>
      <text x="374" y="45" text-anchor="start" font-size="8.2" font-weight="600" font-family="JetBrains Mono, monospace" fill="#94a3b8">−0.85 eV</text>

      <!-- 12.5 eV ceiling at y = 58 (-1.1 eV) -->
      <line x1="78" y1="58" x2="366" y2="58" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 3"/>
      <rect x="150" y="47" width="142" height="18" rx="4" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
      <text x="221" y="59" text-anchor="middle" font-size="7.8" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Beam ceiling: −1.10 eV (12.5 eV)</text>

      <!-- n = 3 y = 86 -->
      <line x1="78" y1="86" x2="366" y2="86" class="d8-ink-s" stroke-width="1.8"/>
      <text x="70" y="90" text-anchor="end" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 3</text>
      <text x="374" y="90" text-anchor="start" font-size="8.4" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">−1.51 eV</text>

      <!-- n = 2 y = 132 -->
      <line x1="78" y1="132" x2="366" y2="132" class="d8-ink-s" stroke-width="1.8"/>
      <text x="70" y="136" text-anchor="end" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 2</text>
      <text x="374" y="136" text-anchor="start" font-size="8.4" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">−3.40 eV</text>

      <!-- n = 1 y = 196 -->
      <line x1="78" y1="196" x2="366" y2="196" class="d8-ink-s" stroke-width="2.2"/>
      <text x="70" y="200" text-anchor="end" font-size="9" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 1</text>
      <text x="374" y="200" text-anchor="start" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace" class="d8-ink-f">−13.6 eV</text>

      <!-- Downward emission arrows -->
      <line x1="142" y1="86" x2="142" y2="191" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#d12p-ex8-ly)"/>
      <text x="142" y="213" text-anchor="middle" font-size="7.8" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">Lyman-β · 102.6 nm</text>

      <line x1="226" y1="132" x2="226" y2="191" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#d12p-ex8-ly)"/>
      <text x="234" y="213" text-anchor="middle" font-size="7.8" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">Lyman-α · 121.6 nm</text>

      <line x1="308" y1="86" x2="308" y2="127" stroke="#ef4444" stroke-width="2.4" marker-end="url(#d12p-ex8-r)"/>
      <text x="316" y="150" text-anchor="middle" font-size="8.1" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">Balmer H<tspan baseline-shift="sub" font-size="5.8">α</tspan> · 656 nm</text>
    </svg>`,
  },

  /* CBQ 2 — 4-level cascade showing all 6 downward lines (Solution Diagram) */
  cbq122_s: {
    caption:
      '<strong>Complete <em>n</em> = 4 Cascade (CBQ 2):</strong> Six distinct transitions emerge—3 Lyman (UV), 2 Balmer (Visible), and 1 Paschen (IR). Shortest wavelength is 4 → 1 (12.75 eV); longest is 4 → 3 (0.66 eV).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 228" role="img" aria-label="Hydrogen 4-level cascade displaying all 6 downward emission lines with largest jump 12.75 eV and smallest jump 0.66 eV highlighted">
      <defs>
        <marker id="d12p-c2-ly" markerWidth="5.8" markerHeight="4.6" refX="4.8" refY="2.3" orient="auto">
          <polygon points="0,0 5.8,2.3 0,4.6" fill="#7c3aed"/>
        </marker>
        <marker id="d12p-c2-ba" markerWidth="5.8" markerHeight="4.6" refX="4.8" refY="2.3" orient="auto">
          <polygon points="0,0 5.8,2.3 0,4.6" fill="#0284c7"/>
        </marker>
        <marker id="d12p-c2-pa" markerWidth="5.8" markerHeight="4.6" refX="4.8" refY="2.3" orient="auto">
          <polygon points="0,0 5.8,2.3 0,4.6" fill="#ea580c"/>
        </marker>
      </defs>
      <text x="230" y="20" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">All 6 Emission Lines from n = 4</text>

      <!-- Levels -->
      <line x1="68" y1="46" x2="386" y2="46" class="d8-ink-s" stroke-width="1.6"/>
      <text x="60" y="50" text-anchor="end" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 4</text>
      <text x="394" y="50" text-anchor="start" font-size="8.1" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">−0.85 eV</text>

      <line x1="68" y1="84" x2="386" y2="84" class="d8-ink-s" stroke-width="1.6"/>
      <text x="60" y="88" text-anchor="end" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 3</text>
      <text x="394" y="88" text-anchor="start" font-size="8.1" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">−1.51 eV</text>

      <line x1="68" y1="130" x2="386" y2="130" class="d8-ink-s" stroke-width="1.6"/>
      <text x="60" y="134" text-anchor="end" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 2</text>
      <text x="394" y="134" text-anchor="start" font-size="8.1" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">−3.40 eV</text>

      <line x1="68" y1="192" x2="386" y2="192" class="d8-ink-s" stroke-width="2.1"/>
      <text x="60" y="196" text-anchor="end" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">n = 1</text>
      <text x="394" y="196" text-anchor="start" font-size="8.2" font-weight="800" font-family="JetBrains Mono, monospace" class="d8-ink-f">−13.6 eV</text>

      <!-- 3 Lyman (UV) -->
      <line x1="106" y1="46" x2="106" y2="187" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#d12p-c2-ly)"/>
      <line x1="138" y1="84" x2="138" y2="187" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#d12p-c2-ly)"/>
      <line x1="170" y1="130" x2="170" y2="187" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#d12p-c2-ly)"/>
      <text x="138" y="210" text-anchor="middle" font-size="8" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">Lyman (3 UV)</text>
      <text x="106" y="38" text-anchor="middle" font-size="7.1" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">12.75 eV (λ<tspan baseline-shift="sub" font-size="5.2">min</tspan>)</text>

      <!-- 2 Balmer (Visible) -->
      <line x1="234" y1="46" x2="234" y2="125" stroke="#0284c7" stroke-width="2" marker-end="url(#d12p-c2-ba)"/>
      <line x1="268" y1="84" x2="268" y2="125" stroke="#ef4444" stroke-width="2" marker-end="url(#d12p-c2-ba)"/>
      <text x="251" y="148" text-anchor="middle" font-size="8" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Balmer (2 Visible)</text>

      <!-- 1 Paschen (IR) -->
      <line x1="336" y1="46" x2="336" y2="79" stroke="#ea580c" stroke-width="2.4" marker-end="url(#d12p-c2-pa)"/>
      <text x="336" y="102" text-anchor="middle" font-size="8" font-weight="800" font-family="Inter, sans-serif" fill="#c2410c">Paschen (1 IR)</text>
      <text x="336" y="38" text-anchor="middle" font-size="7.1" font-weight="800" font-family="Inter, sans-serif" fill="#c2410c">0.66 eV (λ<tspan baseline-shift="sub" font-size="5.2">max</tspan>)</text>

      <text x="230" y="222" text-anchor="middle" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Total lines = 3 + 2 + 1 = 6 · Shortest 97.3 nm · Longest 1879 nm</text>
    </svg>`,
  },

  /* CBQ 3 — Electron orbiting anticlockwise (Spoiler-free Question Diagram) */
  cbq123_q: {
    caption:
      '<strong>Setup (CBQ 3):</strong> Electron in the first Bohr orbit (<em>r</em><sub>1</sub> = 5.29 × 10<sup>−11</sup> m) revolving anticlockwise at <em>v</em><sub>1</sub> = 2.19 × 10<sup>6</sup> m s<sup>−1</sup> around a proton (+<em>e</em>).',
    svg: `<svg class="w-full max-w-[400px] mx-auto h-auto block" viewBox="0 0 400 186" role="img" aria-label="Circular first Bohr orbit of radius r1 around proton +e with electron moving anticlockwise at speed v1">
      <defs>
        <marker id="d12p-c3q-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
      </defs>
      <text x="200" y="20" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">First Bohr Orbit of Hydrogen (n = 1)</text>
      <circle cx="200" cy="100" r="56" fill="none" stroke="#0284c7" stroke-width="1.9" stroke-dasharray="5 3"/>

      <!-- Proton -->
      <circle cx="200" cy="100" r="10.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4"/>
      <text x="200" y="103.5" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">+e</text>

      <!-- Radius r1 -->
      <line x1="200" y1="100" x2="148" y2="119" class="d8-ink-s" stroke-width="1.4"/>
      <text x="169" y="102" text-anchor="middle" font-size="9.5" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" class="d8-ink-f">r<tspan baseline-shift="sub" font-size="6.8" font-style="normal">1</tspan></text>

      <!-- Electron at top moving left (anticlockwise) -->
      <circle cx="200" cy="44" r="5.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>
      <line x1="194" y1="44" x2="146" y2="44" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d12p-c3q-b)"/>
      <text x="142" y="38" text-anchor="end" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">v<tspan baseline-shift="sub" font-size="6.8">1</tspan> (anticlockwise)</text>
      <text x="214" y="42" text-anchor="start" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">e⁻</text>

      <text x="200" y="176" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Determine equivalent current I and magnetic dipole moment μ<tspan baseline-shift="sub" font-size="6.2">1</tspan></text>
    </svg>`,
  },

  /* CBQ 3 — Clockwise conventional current & downward dipole moment (Solution Diagram) */
  cbq123_s: {
    caption:
      '<strong>Conventional Current &amp; Dipole Moment (CBQ 3):</strong> Because the electron is negatively charged, its anticlockwise motion forms a <strong>clockwise</strong> current loop <em>I</em> = 1.05 mA, generating a downward magnetic moment <em>μ</em><sub>1</sub> = 9.27 × 10<sup>−24</sup> A m<sup>2</sup>.',
    svg: `<svg class="w-full max-w-[400px] mx-auto h-auto block" viewBox="0 0 400 198" role="img" aria-label="Clockwise conventional current loop I = 1.05 mA producing downward orbital magnetic dipole moment mu1 by right-hand rule">
      <defs>
        <marker id="d12p-c3s-e" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#059669"/>
        </marker>
        <marker id="d12p-c3s-r" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#e11d48"/>
        </marker>
      </defs>
      <text x="200" y="20" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Clockwise Current Loop &amp; Right-Hand Rule</text>

      <!-- Current loop ellipse for crisp 3D orientation -->
      <ellipse cx="200" cy="96" rx="92" ry="30" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="2.2"/>
      <!-- Clockwise current arrows (front edge goes right-to-left, back edge left-to-right) -->
      <line x1="184" y1="66" x2="218" y2="66" stroke="#059669" stroke-width="2.2" marker-end="url(#d12p-c3s-e)"/>
      <line x1="218" y1="126" x2="184" y2="126" stroke="#059669" stroke-width="2.2" marker-end="url(#d12p-c3s-e)"/>
      <text x="304" y="99" text-anchor="start" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" fill="#047857">I = 1.05 mA</text>
      <text x="304" y="111" text-anchor="start" font-size="7.6" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">(clockwise)</text>

      <!-- Proton -->
      <circle cx="200" cy="96" r="8" fill="#e11d48" stroke="#ffffff" stroke-width="1.3"/>

      <!-- Downward magnetic dipole moment vector mu1 -->
      <line x1="200" y1="104" x2="200" y2="162" stroke="#e11d48" stroke-width="2.8" marker-end="url(#d12p-c3s-r)"/>
      <rect x="116" y="166" width="168" height="22" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
      <text x="200" y="180.5" text-anchor="middle" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#be123c">μ₁ = 9.27 × 10⁻²⁴ A m² (↓)</text>
    </svg>`,
  },

  /* CBQ 8 — Stationary atom before emission (Spoiler-free Question Diagram) */
  cbq128_q: {
    caption:
      '<strong>Initial State (CBQ 8):</strong> Free hydrogen atom (<em>m</em><sub>H</sub> = 1.67 × 10<sup>−27</sup> kg) initially at rest in the <em>n</em> = 2 excited state prior to emitting a Lyman-α photon.',
    svg: `<svg class="w-full max-w-[400px] mx-auto h-auto block" viewBox="0 0 400 132" role="img" aria-label="Stationary free hydrogen atom at rest in excited state n=2 before photon emission">
      <text x="200" y="22" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Before Emission (Initial Momentum = 0)</text>
      <circle cx="200" cy="74" r="24" fill="#0284c7" fill-opacity="0.14" stroke="#0284c7" stroke-width="2"/>
      <text x="200" y="77.5" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">H* (n = 2)</text>
      <text x="200" y="116" text-anchor="middle" font-size="8.7" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">v<tspan baseline-shift="sub" font-size="6.4">i</tspan> = 0  ·  p<tspan baseline-shift="sub" font-size="6.4">i</tspan> = 0</text>
    </svg>`,
  },

  /* CBQ 8 — Momentum conservation recoil (Solution Diagram) */
  cbq128_s: {
    caption:
      '<strong>Recoil Conservation (CBQ 8):</strong> Emitted photon carries rightward momentum <em>p</em><sub>ph</sub> = Δ<em>E</em>/<em>c</em>; the hydrogen atom recoils leftward with equal magnitude <em>m</em><sub>H</sub><em>v</em> at 3.26 m s<sup>−1</sup>.',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 152" role="img" aria-label="Conservation of momentum diagram showing photon travelling right with momentum delta E over c and hydrogen atom recoiling left at 3.26 m/s">
      <defs>
        <marker id="d12p-c8s-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d12p-c8s-a" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#d97706"/>
        </marker>
      </defs>
      <text x="220" y="21" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">After Emission (p<tspan baseline-shift="sub" font-size="7.8">net</tspan> = 0)</text>

      <!-- Recoiling H atom -->
      <circle cx="176" cy="76" r="20" fill="#0284c7" fill-opacity="0.18" stroke="#0284c7" stroke-width="2"/>
      <text x="176" y="80" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">H (n=1)</text>
      <line x1="152" y1="76" x2="66" y2="76" stroke="#0284c7" stroke-width="2.5" marker-end="url(#d12p-c8s-b)"/>
      <text x="108" y="64" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Recoil v = 3.26 m s⁻¹</text>
      <text x="108" y="96" text-anchor="middle" font-size="8" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">p<tspan baseline-shift="sub" font-size="6">H</tspan> = −m<tspan baseline-shift="sub" font-size="6">H</tspan>v</text>

      <!-- Emitted photon wavy arrow right -->
      <path d="${samplePhoton(218, 76, 368, 76, 4.2, 3.8)}" fill="none" stroke="#d97706" stroke-width="2.3" marker-end="url(#d12p-c8s-a)"/>
      <text x="294" y="60" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Photon (10.2 eV)</text>
      <text x="294" y="96" text-anchor="middle" font-size="8" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">p<tspan baseline-shift="sub" font-size="6">ph</tspan> = ΔE / c</text>

      <text x="220" y="136" text-anchor="middle" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">m<tspan baseline-shift="sub" font-size="6">H</tspan>v = ΔE / c = 5.45 × 10⁻²⁷ kg m s⁻¹</text>
    </svg>`,
  },

  /* CBQ 10 — Hypothetical Atom Transitions A, B, C, D (STRICTLY SPOILER-FREE Question Diagram!) */
  cbq1210_q: {
    caption:
      '<strong>Diagnostic Diagram (CBQ 10):</strong> Four transitions labelled <strong>A</strong>, <strong>B</strong>, <strong>C</strong>, and <strong>D</strong> between allowed energy levels of a hypothetical atom.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="Energy levels at 0, -2.0, -4.5, and -10.0 eV with four vertical arrows labelled A, B, C pointing down and D pointing up">
      <defs>
        <marker id="d12p-c10-k" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d12p-c10-u" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#d97706"/>
        </marker>
      </defs>
      <text x="230" y="20" text-anchor="middle" font-size="11.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Hypothetical Atom Energy Levels</text>

      <!-- 4 Levels -->
      <line x1="88" y1="42" x2="394" y2="42" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
      <text x="80" y="46" text-anchor="end" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">0 eV</text>

      <line x1="88" y1="78" x2="394" y2="78" class="d8-ink-s" stroke-width="1.7"/>
      <text x="80" y="82" text-anchor="end" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">−2.0 eV</text>

      <line x1="88" y1="122" x2="394" y2="122" class="d8-ink-s" stroke-width="1.7"/>
      <text x="80" y="126" text-anchor="end" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">−4.5 eV</text>

      <line x1="88" y1="196" x2="394" y2="196" class="d8-ink-s" stroke-width="2.1"/>
      <text x="80" y="200" text-anchor="end" font-size="9" font-weight="800" font-family="JetBrains Mono, monospace" class="d8-ink-f">−10.0 eV</text>

      <!-- Arrow A: -2.0 -> -4.5 (down) -->
      <line x1="142" y1="78" x2="142" y2="117" stroke="#0284c7" stroke-width="2.3" marker-end="url(#d12p-c10-k)"/>
      <text x="142" y="68" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">A</text>

      <!-- Arrow B: -2.0 -> -10.0 (down) -->
      <line x1="212" y1="78" x2="212" y2="191" stroke="#0284c7" stroke-width="2.3" marker-end="url(#d12p-c10-k)"/>
      <text x="212" y="68" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">B</text>

      <!-- Arrow C: -4.5 -> -10.0 (down) -->
      <line x1="282" y1="122" x2="282" y2="191" stroke="#0284c7" stroke-width="2.3" marker-end="url(#d12p-c10-k)"/>
      <text x="282" y="112" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">C</text>

      <!-- Arrow D: -10.0 -> -2.0 (up) -->
      <line x1="352" y1="196" x2="352" y2="83" stroke="#d97706" stroke-width="2.3" marker-end="url(#d12p-c10-u)"/>
      <text x="352" y="68" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">D</text>

      <text x="230" y="216" text-anchor="middle" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Identify absorption, shortest λ, longest λ, and compute λ for A</text>
    </svg>`,
  },

  /* CBQ 10 — Annotated Energy Gaps (Solution Diagram) */
  cbq1210_s: {
    caption:
      '<strong>Annotated Gaps (CBQ 10):</strong> <strong>D</strong> is upward (absorption, +8.0 eV); among downward emissions, <strong>B</strong> has the largest gap (8.0 eV → shortest <em>λ</em>) and <strong>A</strong> has the smallest (2.5 eV → longest <em>λ</em> = 496 nm).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="Annotated energy level diagram showing A = 2.5 eV longest wavelength, B = 8.0 eV shortest wavelength, C = 5.5 eV, and D = +8.0 eV absorption">
      <defs>
        <marker id="d12p-c10s-e" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#059669"/>
        </marker>
        <marker id="d12p-c10s-v" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#7c3aed"/>
        </marker>
        <marker id="d12p-c10s-b" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#0284c7"/>
        </marker>
        <marker id="d12p-c10s-u" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#d97706"/>
        </marker>
      </defs>
      <text x="230" y="20" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Exact Energy Gaps (Annotated Solution)</text>

      <line x1="88" y1="42" x2="394" y2="42" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
      <text x="80" y="46" text-anchor="end" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">0 eV</text>

      <line x1="88" y1="78" x2="394" y2="78" class="d8-ink-s" stroke-width="1.7"/>
      <text x="80" y="82" text-anchor="end" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">−2.0 eV</text>

      <line x1="88" y1="122" x2="394" y2="122" class="d8-ink-s" stroke-width="1.7"/>
      <text x="80" y="126" text-anchor="end" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">−4.5 eV</text>

      <line x1="88" y1="196" x2="394" y2="196" class="d8-ink-s" stroke-width="2.1"/>
      <text x="80" y="200" text-anchor="end" font-size="9" font-weight="800" font-family="JetBrains Mono, monospace" class="d8-ink-f">−10.0 eV</text>

      <!-- A: 2.5 eV longest lambda -->
      <line x1="138" y1="78" x2="138" y2="117" stroke="#059669" stroke-width="2.4" marker-end="url(#d12p-c10s-e)"/>
      <text x="138" y="68" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#047857">A: 2.5 eV</text>
      <text x="138" y="140" text-anchor="middle" font-size="7.4" font-weight="700" font-family="Inter, sans-serif" fill="#047857">Longest λ</text>
      <text x="138" y="150" text-anchor="middle" font-size="7.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#047857">(496 nm)</text>

      <!-- B: 8.0 eV shortest lambda -->
      <line x1="210" y1="78" x2="210" y2="191" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#d12p-c10s-v)"/>
      <text x="210" y="68" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">B: 8.0 eV</text>
      <text x="210" y="212" text-anchor="middle" font-size="7.4" font-weight="800" font-family="Inter, sans-serif" fill="#6d28d9">Shortest λ</text>

      <!-- C: 5.5 eV -->
      <line x1="282" y1="122" x2="282" y2="191" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d12p-c10s-b)"/>
      <text x="282" y="112" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">C: 5.5 eV</text>

      <!-- D: +8.0 eV absorbed -->
      <line x1="354" y1="196" x2="354" y2="83" stroke="#d97706" stroke-width="2.4" marker-end="url(#d12p-c10s-u)"/>
      <text x="354" y="68" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">D: +8.0 eV</text>
      <text x="354" y="212" text-anchor="middle" font-size="7.4" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Absorption</text>
    </svg>`,
  },

  /* CBQ 12 — Three incoming parallel rays ONLY (STRICTLY SPOILER-FREE Question Diagram!) */
  cbq1212_q: {
    caption:
      '<strong>Case Study Setup (CBQ 12):</strong> Three parallel incoming α-rays (<strong>Ray 1</strong>, <strong>Ray 2</strong>, <strong>Ray 3</strong>) aimed toward a stationary gold nucleus (+79<em>e</em>) at different impact parameters.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 198" role="img" aria-label="Three incoming parallel alpha rays labelled Ray 1 top, Ray 2 middle, and Ray 3 central axis approaching a gold nucleus +79e with no deflected paths shown">
      <defs>
        <marker id="d12p-c12q-a" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#d97706"/>
        </marker>
      </defs>
      <text x="230" y="21" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Incoming Parallel α-Rays (Predict Deflections)</text>

      <!-- Central axis dashed -->
      <line x1="36" y1="148" x2="418" y2="148" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>

      <!-- Ray 1 (large b) -->
      <line x1="48" y1="54" x2="220" y2="54" stroke="#d97706" stroke-width="2.3" marker-end="url(#d12p-c12q-a)"/>
      <text x="52" y="45" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Ray 1 (large b)</text>

      <!-- Ray 2 (small b) -->
      <line x1="48" y1="108" x2="220" y2="108" stroke="#d97706" stroke-width="2.3" marker-end="url(#d12p-c12q-a)"/>
      <text x="52" y="99" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Ray 2 (small b)</text>

      <!-- Ray 3 (b = 0) -->
      <line x1="48" y1="148" x2="220" y2="148" stroke="#d97706" stroke-width="2.3" marker-end="url(#d12p-c12q-a)"/>
      <text x="52" y="165" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Ray 3 (b = 0)</text>

      <!-- Gold Nucleus (+79e) -->
      <circle cx="352" cy="148" r="20" fill="#e11d48" fill-opacity="0.16"/>
      <circle cx="352" cy="148" r="12.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.5"/>
      <text x="352" y="151.5" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">+79e</text>
      <text x="352" y="182" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">Gold Nucleus</text>
    </svg>`,
  },

  /* CBQ 12 — Completed Hyperbolic Deflections (Solution Diagram) */
  cbq1212_s: {
    caption:
      '<strong>Completed Trajectories (CBQ 12):</strong> <strong>Ray 1</strong> passes nearly undeflected (<em>θ</em> ≈ 0°); <strong>Ray 2</strong> suffers sharp repulsion (<em>θ</em> &gt; 90°); <strong>Ray 3</strong> rebounds directly backward (<em>θ</em> = 180°) at closest approach <em>r</em><sub>0</sub>.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 208" role="img" aria-label="Completed hyperbolic trajectories showing Ray 1 straight through, Ray 2 deflected greater than 90 degrees, and Ray 3 rebounding 180 degrees at r0">
      <defs>
        <marker id="d12p-c12s-g" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#059669"/>
        </marker>
        <marker id="d12p-c12s-b" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#0284c7"/>
        </marker>
        <marker id="d12p-c12s-r" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#e11d48"/>
        </marker>
      </defs>
      <text x="230" y="21" text-anchor="middle" font-size="11.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Deflected Trajectories (Annotated Solution)</text>

      <line x1="36" y1="150" x2="424" y2="150" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>

      <!-- Ray 1: almost straight -->
      <path d="M 48 54 L 300 54 Q 368 54 422 44" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#d12p-c12s-g)"/>
      <text x="52" y="45" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#047857">Ray 1 (θ ≈ 0°)</text>

      <!-- Ray 2: sharp > 90 deg deflection -->
      <path d="M 48 112 L 244 112 Q 334 112 292 38" fill="none" stroke="#0284c7" stroke-width="2.3" marker-end="url(#d12p-c12s-b)"/>
      <text x="52" y="103" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Ray 2 (θ &gt; 90°)</text>

      <!-- Ray 3: 180 deg rebound at x = 266 -->
      <line x1="48" y1="146" x2="264" y2="146" stroke="#e11d48" stroke-width="2.2"/>
      <path d="M 264 146 A 4 4 0 0 1 264 154" fill="none" stroke="#e11d48" stroke-width="2"/>
      <line x1="264" y1="154" x2="128" y2="154" stroke="#e11d48" stroke-width="2.2" marker-end="url(#d12p-c12s-r)"/>
      <text x="52" y="169" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">Ray 3 (180° rebound)</text>

      <!-- Nucleus -->
      <circle cx="352" cy="150" r="12.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.5"/>
      <text x="352" y="153.5" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">+79e</text>

      <!-- r0 bracket -->
      <line x1="268" y1="156" x2="268" y2="190" stroke="#e11d48" stroke-width="1.1" stroke-dasharray="2 2"/>
      <line x1="352" y1="164" x2="352" y2="190" stroke="#e11d48" stroke-width="1.1" stroke-dasharray="2 2"/>
      <line x1="270" y1="184" x2="350" y2="184" stroke="#e11d48" stroke-width="1.4"/>
      <text x="310" y="197" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">r<tspan baseline-shift="sub" font-size="6.4" font-style="normal">0</tspan> (doubles if E<tspan baseline-shift="sub" font-size="6.2" font-style="normal">k</tspan> halved)</text>
    </svg>`,
  },
};

export function renderCh12ProblemDiagramHtml(id: keyof typeof CH12_PROBLEM_DIAGRAMS): string {
  const entry = CH12_PROBLEM_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch12ProblemDiagram: React.FC<{ id: keyof typeof CH12_PROBLEM_DIAGRAMS }> = ({ id }) => {
  const html = renderCh12ProblemDiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
