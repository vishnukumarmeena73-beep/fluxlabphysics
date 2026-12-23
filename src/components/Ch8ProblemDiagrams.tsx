import React from 'react';

export interface Ch8DiagramEntry {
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
 * Publication-grade NCERT-style SVG diagrams for Class XI Chapter 8
 * (Mechanical Properties of Solids) — Examples (5), Exercises (7), and CBQs (12).
 *
 * Palette:
 * - Slate structural ink: .d8-ink (#1e293b light / #e2e8f0 dark)
 * - Royal Blue (steel / primary curve): #0284c7
 * - Copper / Amber (copper / brass / shear highlight): #d97706 / #b45309
 * - Crimson (forces / tension / Material Y / sheared wall): #dc2626
 * - Emerald (dimensions / extensions / acceleration): #059669
 */
export const CH8_PROBLEM_DIAGRAMS: Record<string, Ch8DiagramEntry> = {
  /* =========================================================================
     1. STRESS–STRAIN DIAGNOSTICS (Spoiler-Free Question + Companion Solution)
     ========================================================================= */
  cbq10_q: {
    caption: 'Both curves plotted to identical stress and strain scales.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="Stress-strain graph showing Material X (steep linear slope, higher peak) and Material Y (gentler slope, longer plastic curve) with identical square grid scales">
      <defs>
        <pattern id="d8-grid-c10q" width="28" height="28" patternUnits="userSpaceOnUse" x="66" y="34">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.12"/>
        </pattern>
      </defs>
      <!-- Equal-interval square grid proving identical scales -->
      <rect x="66" y="34" width="336" height="140" fill="url(#d8-grid-c10q)" class="d8-ink"/>
      <!-- Origin-exact axes (zero overhang) -->
      <line x1="66" y1="174" x2="416" y2="174" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="416,169.5 426,174 416,178.5" class="d8-ink-f"/>
      <line x1="66" y1="174" x2="66" y2="24" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="61.5,24 66,14 70.5,24" class="d8-ink-f"/>
      <text x="58" y="187" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">O</text>
      <text x="418" y="196" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">Strain (ε)</text>
      <text x="56" y="22" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">Stress (σ)</text>
      <!-- Material X (strictly spoiler-free label) -->
      <path d="M 66 174 L 118 54 Q 130 40 148 48" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <g stroke="#0284c7" stroke-width="2" stroke-linecap="round">
        <line x1="144" y1="44" x2="152" y2="52"/><line x1="152" y1="44" x2="144" y2="52"/>
      </g>
      <text x="160" y="51" font-size="11.5" font-weight="700" fill="#0284c7">Material X</text>
      <!-- Material Y (strictly spoiler-free label) -->
      <path d="M 66 174 L 178 110 C 218 92 272 86 322 92 C 344 95 360 106 374 118" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>
      <g stroke="#dc2626" stroke-width="2" stroke-linecap="round">
        <line x1="370" y1="114" x2="378" y2="122"/><line x1="378" y1="114" x2="370" y2="122"/>
      </g>
      <text x="322" y="79" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">Material Y</text>
    </svg>`,
  },

  cbq10_s: {
    caption: 'Iso-stress comparison in the elastic region: equal σ₀ produces larger strain ε_Y > ε_X, so shaded area u_Y > u_X.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 222" role="img" aria-label="Iso-stress elastic energy density comparison showing larger red triangle u_Y than blue triangle u_X at equal stress σ0">
      <defs>
        <pattern id="d8-grid-c10s" width="28" height="28" patternUnits="userSpaceOnUse" x="66" y="34">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.1"/>
        </pattern>
      </defs>
      <rect x="66" y="34" width="336" height="140" fill="url(#d8-grid-c10s)" class="d8-ink"/>
      <!-- Shaded elastic energy triangles up to σ₀ (y = 110) -->
      <polygon points="66,174 178,110 178,174" fill="#dc2626" opacity="0.16"/>
      <polygon points="66,174 94,110 94,174" fill="#0284c7" opacity="0.26"/>
      <!-- Axes -->
      <line x1="66" y1="174" x2="416" y2="174" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="416,169.5 426,174 416,178.5" class="d8-ink-f"/>
      <line x1="66" y1="174" x2="66" y2="24" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="61.5,24 66,14 70.5,24" class="d8-ink-f"/>
      <text x="58" y="187" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">O</text>
      <text x="418" y="198" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">Strain (ε)</text>
      <text x="56" y="22" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">Stress (σ)</text>
      <!-- Curves -->
      <path d="M 66 174 L 118 54 Q 130 40 148 48" fill="none" stroke="#0284c7" stroke-width="2.3"/>
      <path d="M 66 174 L 178 110 C 218 92 272 86 322 92 C 344 95 360 106 374 118" fill="none" stroke="#dc2626" stroke-width="2.3"/>
      <!-- Iso-stress dashed line σ₀ -->
      <line x1="66" y1="110" x2="210" y2="110" stroke="#059669" stroke-width="1.5" stroke-dasharray="5,4"/>
      <text x="58" y="114" text-anchor="end" font-size="11" font-weight="700" fill="#059669">σ<tspan dy="3" font-size="8">0</tspan></text>
      <!-- Vertical projections ε_X and ε_Y -->
      <line x1="94" y1="110" x2="94" y2="174" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4,3"/>
      <line x1="178" y1="110" x2="178" y2="174" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
      <circle cx="94" cy="110" r="3.6" fill="#0284c7"/>
      <circle cx="178" cy="110" r="3.6" fill="#dc2626"/>
      <text x="94" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">ε<tspan dy="2.5" font-size="7.5">X</tspan></text>
      <text x="178" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ε<tspan dy="2.5" font-size="7.5">Y</tspan></text>
      <!-- Area labels & callout -->
      <text x="148" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">u<tspan dy="2" font-size="7.5">Y</tspan></text>
      <text x="85" y="166" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">u<tspan dy="2" font-size="7">X</tspan></text>
      <rect x="234" y="124" width="160" height="38" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.1"/>
      <text x="314" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">u = ½σ<tspan dy="2" font-size="7">0</tspan><tspan dy="-2">ε = σ</tspan><tspan dy="-3" font-size="7">2</tspan><tspan dy="5" font-size="7">0</tspan><tspan dy="-2"> / (2Y)</tspan></text>
      <text x="314" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">ε<tspan dy="2" font-size="7">Y</tspan><tspan dy="-2"> &gt; ε</tspan><tspan dy="2" font-size="7">X</tspan><tspan dy="-2"> ⇒ u</tspan><tspan dy="2" font-size="7">Y</tspan><tspan dy="-2"> &gt; u</tspan><tspan dy="2" font-size="7">X</tspan></text>
    </svg>`,
  },

  ex83_q: {
    caption: 'Both curves plotted to identical stress and strain scales.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 220" role="img" aria-label="Stress-strain comparison of Material A and Material B plotted to identical scales">
      <defs>
        <pattern id="d8-grid-e83q" width="28" height="28" patternUnits="userSpaceOnUse" x="66" y="32">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.12"/>
        </pattern>
      </defs>
      <rect x="66" y="32" width="336" height="140" fill="url(#d8-grid-e83q)" class="d8-ink"/>
      <line x1="66" y1="172" x2="416" y2="172" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="416,167.5 426,172 416,176.5" class="d8-ink-f"/>
      <line x1="66" y1="172" x2="66" y2="22" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="61.5,22 66,12 70.5,22" class="d8-ink-f"/>
      <text x="58" y="185" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">O</text>
      <text x="418" y="196" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">Strain (ε)</text>
      <text x="56" y="20" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">Stress (σ)</text>
      <!-- Material A -->
      <path d="M 66 172 L 136 60 Q 166 40 218 48" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="218" cy="48" r="4" fill="#0284c7"/>
      <text x="228" y="52" font-size="11.5" font-weight="700" fill="#0284c7">Material A</text>
      <!-- Material B -->
      <path d="M 66 172 L 206 108 Q 258 94 318 106" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="318" cy="106" r="4" fill="#dc2626"/>
      <text x="328" y="110" font-size="11.5" font-weight="700" fill="#dc2626">Material B</text>
    </svg>`,
  },

  ex83_s: {
    caption: '(a) Steeper slope θ_A > θ_B gives Y_A > Y_B and higher peak σ_u,A > σ_u,B. (b) Pulling a helical coil twists the wire cross-section (torsion, shear modulus G).',
    svg: `<svg class="w-full max-w-[470px] mx-auto h-auto block" viewBox="0 0 470 214" role="img" aria-label="Two-panel solution diagram: (a) Slope angles and peak stress markers for Materials A and B, (b) Helical spring under downward load F with magnified torsional wire cross-section">
      <!-- Divider -->
      <line x1="252" y1="14" x2="252" y2="200" class="d8-ink-s" stroke-width="1" stroke-dasharray="4,4" opacity="0.35"/>
      <!-- Panel (a): Slope & UTS -->
      <text x="126" y="18" text-anchor="middle" font-size="10.2" font-weight="700" class="d8-ink-f">(a) Slope (Y = tan θ) &amp; Strength (σ<tspan dy="2.5" font-size="7.5">u</tspan><tspan dy="-2.5">)</tspan></text>
      <line x1="46" y1="176" x2="230" y2="176" class="d8-ink-s" stroke-width="1.6"/>
      <polygon points="230,172 238,176 230,180" class="d8-ink-f"/>
      <line x1="46" y1="176" x2="46" y2="38" class="d8-ink-s" stroke-width="1.6"/>
      <polygon points="42,38 46,30 50,38" class="d8-ink-f"/>
      <text x="40" y="188" text-anchor="end" font-size="9.5" font-weight="700" class="d8-ink-f">O</text>
      <text x="234" y="191" text-anchor="end" font-size="9.5" font-weight="700" class="d8-ink-f">ε</text>
      <text x="38" y="34" text-anchor="end" font-size="9.5" font-weight="700" class="d8-ink-f">σ</text>
      <!-- Curves -->
      <path d="M 46 176 L 106 66 Q 130 48 168 54" fill="none" stroke="#0284c7" stroke-width="2.3"/>
      <path d="M 46 176 L 160 116 Q 192 104 218 112" fill="none" stroke="#dc2626" stroke-width="2.3"/>
      <!-- Peak σ_u lines -->
      <line x1="46" y1="51" x2="146" y2="51" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="40" y="55" text-anchor="end" font-size="8.8" font-weight="700" fill="#0284c7">σ<tspan dy="2" font-size="6.8">u,A</tspan></text>
      <line x1="46" y1="108" x2="188" y2="108" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="40" y="112" text-anchor="end" font-size="8.8" font-weight="700" fill="#dc2626">σ<tspan dy="2" font-size="6.8">u,B</tspan></text>
      <!-- Angle arcs θ_A and θ_B -->
      <path d="M 76 176 A 30 30 0 0 0 60 150" fill="none" stroke="#0284c7" stroke-width="1.4"/>
      <text x="74" y="148" font-size="8.8" font-weight="700" fill="#0284c7">θ<tspan dy="2" font-size="6.5">A</tspan></text>
      <path d="M 98 176 A 52 52 0 0 0 92 152" fill="none" stroke="#dc2626" stroke-width="1.4"/>
      <text x="103" y="166" font-size="8.8" font-weight="700" fill="#dc2626">θ<tspan dy="2" font-size="6.5">B</tspan></text>
      <text x="148" y="198" text-anchor="middle" font-size="8.5" font-weight="700" fill="#059669">θ<tspan dy="2" font-size="6.5">A</tspan><tspan dy="-2"> &gt; θ</tspan><tspan dy="2" font-size="6.5">B</tspan><tspan dy="-2"> ⇒ Y</tspan><tspan dy="2" font-size="6.5">A</tspan><tspan dy="-2"> &gt; Y</tspan><tspan dy="2" font-size="6.5">B</tspan></text>

      <!-- Panel (b): Helical Coil Torsion -->
      <text x="362" y="18" text-anchor="middle" font-size="10.2" font-weight="700" class="d8-ink-f">(b) Helical Coil (Torsion → G)</text>
      <!-- Support hatch -->
      <line x1="278" y1="36" x2="346" y2="36" class="d8-ink-s" stroke-width="2"/>
      <path d="M284 36 l6 -8 M298 36 l6 -8 M312 36 l6 -8 M326 36 l6 -8 M340 36 l6 -8" class="d8-ink-s" stroke-width="1.2"/>
      <!-- Helical spring -->
      <path d="M312 36 L312 46 C334 46 334 58 312 58 C290 58 290 70 312 70 C334 70 334 82 312 82 C290 82 290 94 312 94 C334 94 334 106 312 106 C290 106 290 118 312 118 C334 118 334 130 312 130 L312 142" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Downward Force F -->
      <line x1="312" y1="142" x2="312" y2="176" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="307,176 312,187 317,176" fill="#dc2626"/>
      <text x="322" y="170" font-size="11" font-weight="700" fill="#dc2626">F</text>
      <!-- Callout line to magnified wire cross-section -->
      <line x1="330" y1="88" x2="386" y2="88" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,3"/>
      <circle cx="412" cy="88" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <!-- Curved torsion arrows τ -->
      <path d="M 398 76 A 18 18 0 0 1 426 76" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <polygon points="423,72 431,79 421,80" fill="#dc2626"/>
      <path d="M 426 100 A 18 18 0 0 1 398 100" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <polygon points="401,104 393,97 403,96" fill="#dc2626"/>
      <text x="412" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">τ</text>
      <text x="412" y="132" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b45309">Wire twists</text>
      <text x="412" y="144" text-anchor="middle" font-size="8.5" font-weight="600" class="d8-ink-f">(Shear Mod. G)</text>
    </svg>`,
  },

  /* =========================================================================
     2. SELECTED NCERT EXAMPLES (5)
     ========================================================================= */
  ex82_q: {
    caption: 'Series composite wire: both segments share equal diameter d = 3.0 mm and carry the exact same tension W.',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 242" role="img" aria-label="Rigid ceiling holding Copper wire L_c = 2.2 m spliced to Steel wire L_s = 1.6 m with load W at bottom">
      <!-- Hatched rigid ceiling -->
      <line x1="150" y1="22" x2="290" y2="22" class="d8-ink-s" stroke-width="2.2"/>
      <path d="M158 22 l8 -10 M176 22 l8 -10 M194 22 l8 -10 M212 22 l8 -10 M230 22 l8 -10 M248 22 l8 -10 M266 22 l8 -10" class="d8-ink-s" stroke-width="1.2"/>
      <!-- Copper segment (L_c = 2.2 m) -->
      <rect x="215" y="22" width="10" height="90" fill="#d97706" rx="1"/>
      <!-- Splice collar -->
      <circle cx="220" cy="112" r="5" class="d8-ink-f"/>
      <!-- Steel segment (L_s = 1.6 m) -->
      <rect x="215" y="112" width="10" height="66" fill="#0284c7" rx="1"/>
      <!-- Load W -->
      <rect x="198" y="178" width="44" height="26" rx="5" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/>
      <text x="220" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">W</text>
      <!-- Downward force arrow -->
      <line x1="220" y1="204" x2="220" y2="226" stroke="#dc2626" stroke-width="2.3"/>
      <polygon points="215,226 220,236 225,226" fill="#dc2626"/>
      <text x="234" y="228" font-size="10.5" font-weight="700" fill="#dc2626">T = W</text>
      <!-- Left dimension brackets -->
      <line x1="184" y1="24" x2="184" y2="110" stroke="#059669" stroke-width="1.4"/>
      <line x1="178" y1="24" x2="190" y2="24" stroke="#059669" stroke-width="1.4"/>
      <line x1="178" y1="110" x2="190" y2="110" stroke="#059669" stroke-width="1.4"/>
      <text x="172" y="71" text-anchor="end" font-size="10.5" font-weight="700" fill="#059669">L<tspan dy="2.5" font-size="7.5">c</tspan><tspan dy="-2.5"> = 2.2 m</tspan></text>
      <line x1="184" y1="114" x2="184" y2="176" stroke="#059669" stroke-width="1.4"/>
      <line x1="178" y1="176" x2="190" y2="176" stroke="#059669" stroke-width="1.4"/>
      <text x="172" y="149" text-anchor="end" font-size="10.5" font-weight="700" fill="#059669">L<tspan dy="2.5" font-size="7.5">s</tspan><tspan dy="-2.5"> = 1.6 m</tspan></text>
      <!-- Right material & common diameter labels -->
      <text x="242" y="64" font-size="10.5" font-weight="700" fill="#b45309">Copper</text>
      <text x="242" y="78" font-size="9" font-weight="600" class="d8-ink-f">Y<tspan dy="2" font-size="6.8">c</tspan><tspan dy="-2"> = 1.1 × 10</tspan><tspan dy="-3.5" font-size="6.8">11</tspan><tspan dy="3.5"> Pa</tspan></text>
      <text x="242" y="116" font-size="8.6" font-weight="600" class="d8-ink-f">splice (equal W)</text>
      <text x="242" y="142" font-size="10.5" font-weight="700" fill="#0284c7">Steel</text>
      <text x="242" y="156" font-size="9" font-weight="600" class="d8-ink-f">Y<tspan dy="2" font-size="6.8">s</tspan><tspan dy="-2"> = 2.0 × 10</tspan><tspan dy="-3.5" font-size="6.8">11</tspan><tspan dy="3.5"> Pa</tspan></text>
      <text x="242" y="195" font-size="9.2" font-weight="600" class="d8-ink-f">d = 3.0 mm (both)</text>
    </svg>`,
  },

  ex84_q: {
    caption: 'Square lead slab (50 cm × 50 cm × 10 cm) riveted along its bottom narrow edge with tangential force F on the top narrow face.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 226" role="img" aria-label="Isometric square lead slab bolted at bottom narrow face with tangential shear force F and displacement Δx at top narrow edge">
      <!-- Hatched floor -->
      <line x1="78" y1="186" x2="366" y2="186" class="d8-ink-s" stroke-width="2.2"/>
      <path d="M90 186 l-10 12 M116 186 l-10 12 M142 186 l-10 12 M168 186 l-10 12 M194 186 l-10 12 M220 186 l-10 12 M246 186 l-10 12 M272 186 l-10 12 M298 186 l-10 12 M324 186 l-10 12 M350 186 l-10 12" class="d8-ink-s" stroke-width="1.2"/>
      <!-- Undeformed isometric slab (front broad face 50x50, side narrow thickness 10) -->
      <polygon points="122,186 242,186 242,76 122,76" fill="#cbd5e1" opacity="0.45" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="4,3"/>
      <!-- Shifted sheared slab -->
      <polygon points="122,186 242,186 274,76 154,76" fill="#94a3b8" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.8"/>
      <!-- Narrow right side face (depth offset +38, -22) -->
      <polygon points="242,186 280,164 312,54 274,76" fill="#64748b" fill-opacity="0.4" stroke="#0284c7" stroke-width="1.8"/>
      <!-- Narrow top face -->
      <polygon points="154,76 274,76 312,54 192,54" fill="#cbd5e1" stroke="#0284c7" stroke-width="1.8"/>
      <!-- Rivets on bolted base -->
      <circle cx="144" cy="186" r="3" fill="#1e293b"/><circle cx="182" cy="186" r="3" fill="#1e293b"/><circle cx="220" cy="186" r="3" fill="#1e293b"/>
      <!-- Tangential shear force F along top narrow face -->
      <line x1="286" y1="65" x2="364" y2="65" stroke="#dc2626" stroke-width="2.6"/>
      <polygon points="364,60 376,65 364,70" fill="#dc2626"/>
      <text x="380" y="61" font-size="10.5" font-weight="700" fill="#dc2626">F = 9.0×10<tspan dy="-4" font-size="7.5">4</tspan><tspan dy="4"> N</tspan></text>
      <!-- Δx dimension arrow -->
      <line x1="122" y1="62" x2="122" y2="74" stroke="#059669" stroke-width="1.2"/>
      <line x1="154" y1="62" x2="154" y2="74" stroke="#059669" stroke-width="1.2"/>
      <line x1="124" y1="65" x2="152" y2="65" stroke="#059669" stroke-width="1.8"/>
      <polygon points="152,61.5 157,65 152,68.5" fill="#059669"/>
      <text x="138" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">Δx</text>
      <!-- Dimension labels -->
      <line x1="100" y1="78" x2="100" y2="184" stroke="#059669" stroke-width="1.4"/>
      <line x1="94" y1="78" x2="106" y2="78" stroke="#059669" stroke-width="1.4"/>
      <line x1="94" y1="184" x2="106" y2="184" stroke="#059669" stroke-width="1.4"/>
      <text x="88" y="135" text-anchor="end" font-size="10" font-weight="700" fill="#059669">L = 50 cm</text>
      <text x="242" y="39" text-anchor="middle" font-size="9.6" font-weight="700" fill="#b45309">Narrow top face: 50 cm × 10 cm</text>
      <text x="278" y="177" font-size="9" font-weight="600" class="d8-ink-f">t = 10 cm</text>
    </svg>`,
  },

  ex84_s: {
    caption: 'Area Trap Highlight: tangential force acts across the narrow top face (0.050 m²), NOT the broad square face (0.25 m²).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 218" role="img" aria-label="Highlighted narrow sheared top face area 50 cm by 10 cm equals 0.05 m squared versus broad side face 50 cm by 50 cm">
      <!-- Broad side face (dimmed) -->
      <polygon points="96,184 226,184 226,74 96,74" fill="#e2e8f0" opacity="0.45" stroke="#64748b" stroke-width="1.5"/>
      <polygon points="226,184 268,158 268,48 226,74" fill="#cbd5e1" opacity="0.4" stroke="#64748b" stroke-width="1.5"/>
      <!-- Highlighted narrow top face in bright amber -->
      <polygon points="96,74 226,74 268,48 138,48" fill="#f59e0b" fill-opacity="0.42" stroke="#b45309" stroke-width="2.4"/>
      <text x="161" y="128" text-anchor="middle" font-size="9.8" font-weight="600" fill="#64748b">Broad Face (50 × 50 cm)</text>
      <text x="161" y="143" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">NOT sheared!</text>
      <!-- Force arrow -->
      <line x1="254" y1="61" x2="320" y2="61" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="320,56.5 330,61 320,65.5" fill="#dc2626"/>
      <text x="336" y="65" font-size="10.2" font-weight="700" fill="#dc2626">F (parallel)</text>
      <!-- Callout badge -->
      <line x1="184" y1="54" x2="294" y2="112" stroke="#b45309" stroke-width="1.3" stroke-dasharray="4,3"/>
      <rect x="284" y="96" width="164" height="50" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
      <text x="366" y="114" text-anchor="middle" font-size="9.8" font-weight="800" fill="#b45309">Sheared Area A</text>
      <text x="366" y="129" text-anchor="middle" font-size="9.4" font-weight="700" fill="#78350f">0.50 m × 0.10 m</text>
      <text x="366" y="142" text-anchor="middle" font-size="9.6" font-weight="800" fill="#059669">= 0.050 m²</text>
      <text x="161" y="204" text-anchor="middle" font-size="9" font-weight="600" class="d8-ink-f">Floor rivets hold bottom face fixed</text>
    </svg>`,
  },

  /* =========================================================================
     3. SELECTED NCERT EXERCISES (7)
     ========================================================================= */
  exc85_q: {
    caption: 'NCERT Fig. 8.12: Composite vertical hanging system — steel wire (1.5 m) above 4.0 kg and brass wire (1.0 m) above 6.0 kg.',
    svg: `<svg class="w-full max-w-[420px] mx-auto h-auto block" viewBox="0 0 420 248" role="img" aria-label="Steel wire 1.5 m holding 4.0 kg block, Brass wire 1.0 m holding 6.0 kg block below">
      <!-- Rigid support -->
      <line x1="145" y1="22" x2="275" y2="22" class="d8-ink-s" stroke-width="2.2"/>
      <path d="M153 22 l8 -10 M171 22 l8 -10 M189 22 l8 -10 M207 22 l8 -10 M225 22 l8 -10 M243 22 l8 -10 M261 22 l8 -10" class="d8-ink-s" stroke-width="1.2"/>
      <!-- Steel wire -->
      <rect x="206" y="22" width="8" height="78" fill="#0284c7" rx="1"/>
      <!-- 4.0 kg block -->
      <rect x="180" y="100" width="60" height="32" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
      <text x="210" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">4.0 kg</text>
      <!-- Brass wire -->
      <rect x="206" y="132" width="8" height="58" fill="#d97706" rx="1"/>
      <!-- 6.0 kg block -->
      <rect x="180" y="190" width="60" height="32" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
      <text x="210" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">6.0 kg</text>
      <!-- Left dimension brackets -->
      <line x1="158" y1="24" x2="158" y2="98" stroke="#059669" stroke-width="1.4"/>
      <line x1="152" y1="24" x2="164" y2="24" stroke="#059669" stroke-width="1.4"/>
      <line x1="152" y1="98" x2="164" y2="98" stroke="#059669" stroke-width="1.4"/>
      <text x="148" y="65" text-anchor="end" font-size="10.2" font-weight="700" fill="#059669">1.5 m</text>
      <line x1="158" y1="134" x2="158" y2="188" stroke="#059669" stroke-width="1.4"/>
      <line x1="152" y1="134" x2="164" y2="134" stroke="#059669" stroke-width="1.4"/>
      <line x1="152" y1="188" x2="164" y2="188" stroke="#059669" stroke-width="1.4"/>
      <text x="148" y="165" text-anchor="end" font-size="10.2" font-weight="700" fill="#059669">1.0 m</text>
      <!-- Right labels -->
      <text x="234" y="58" font-size="11" font-weight="700" fill="#0284c7">Steel</text>
      <text x="234" y="72" font-size="8.8" font-weight="600" class="d8-ink-f">d = 0.25 cm</text>
      <text x="234" y="158" font-size="11" font-weight="700" fill="#b45309">Brass</text>
      <text x="234" y="172" font-size="8.8" font-weight="600" class="d8-ink-f">d = 0.25 cm</text>
      <text x="210" y="240" text-anchor="middle" font-size="8.8" font-weight="600" class="d8-ink-f">Uniform diameter across both wires</text>
    </svg>`,
  },

  exc85_s: {
    caption: 'Free-body cuts: (a) Brass supports 6.0 kg only; (b) Steel supports BOTH 4.0 kg + 6.0 kg = 10.0 kg.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 222" role="img" aria-label="Two-panel free-body cut diagram comparing Brass wire tension 58.8 N and Steel wire tension 98.0 N">
      <line x1="230" y1="14" x2="230" y2="208" class="d8-ink-s" stroke-width="1" stroke-dasharray="4,4" opacity="0.35"/>
      <!-- Panel (a): Brass cut -->
      <text x="115" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">(a) Cut Through Brass</text>
      <line x1="65" y1="42" x2="165" y2="42" stroke="#b45309" stroke-width="1.3" stroke-dasharray="4,3"/>
      <text x="115" y="37" text-anchor="middle" font-size="8.2" font-weight="600" fill="#b45309">cut plane</text>
      <rect x="112" y="42" width="6" height="58" fill="#d97706"/>
      <line x1="115" y1="78" x2="115" y2="48" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="110.5,48 115,38 119.5,48" fill="#dc2626"/>
      <text x="128" y="66" font-size="10" font-weight="700" fill="#dc2626">T<tspan dy="2" font-size="7">brass</tspan></text>
      <rect x="85" y="100" width="60" height="32" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
      <text x="115" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">6.0 kg</text>
      <line x1="115" y1="132" x2="115" y2="166" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="110.5,166 115,176 119.5,166" fill="#dc2626"/>
      <text x="127" y="158" font-size="10" font-weight="700" fill="#dc2626">6g</text>
      <rect x="38" y="182" width="154" height="28" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/>
      <text x="115" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">T<tspan dy="2" font-size="7">brass</tspan><tspan dy="-2"> = 6g = 58.8 N</tspan></text>

      <!-- Panel (b): Steel cut -->
      <text x="345" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">(b) Cut Through Steel</text>
      <line x1="295" y1="42" x2="395" y2="42" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4,3"/>
      <text x="345" y="37" text-anchor="middle" font-size="8.2" font-weight="600" fill="#0284c7">cut plane</text>
      <rect x="342" y="42" width="6" height="40" fill="#0284c7"/>
      <line x1="345" y1="68" x2="345" y2="44" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="340.5,44 345,35 349.5,44" fill="#dc2626"/>
      <text x="357" y="60" font-size="10" font-weight="700" fill="#dc2626">T<tspan dy="2" font-size="7">steel</tspan></text>
      <rect x="315" y="82" width="60" height="26" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>
      <text x="345" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">4.0 kg</text>
      <rect x="342" y="108" width="6" height="14" fill="#d97706"/>
      <rect x="315" y="122" width="60" height="26" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
      <text x="345" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">6.0 kg</text>
      <line x1="345" y1="148" x2="345" y2="168" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="340.5,168 345,177 349.5,168" fill="#dc2626"/>
      <text x="357" y="164" font-size="10" font-weight="700" fill="#dc2626">10g</text>
      <rect x="268" y="182" width="154" height="28" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="1.2"/>
      <text x="345" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">T<tspan dy="2" font-size="7">steel</tspan><tspan dy="-2"> = 10g = 98.0 N</tspan></text>
    </svg>`,
  },

  exc86_q: {
    caption: 'Aluminium cube (10 cm edge) bolted along left vertical face; 100 kg mass produces vertical shear deflection Δx.',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 228" role="img" aria-label="Vertical hatched wall holding 10 cm aluminium cube with 100 kg mass hanging on right face causing shear tilt θ and deflection Δx">
      <!-- Vertical hatched wall on left -->
      <line x1="112" y1="24" x2="112" y2="188" class="d8-ink-s" stroke-width="2.4"/>
      <path d="M112 32 l-12 10 M112 52 l-12 10 M112 72 l-12 10 M112 92 l-12 10 M112 112 l-12 10 M112 132 l-12 10 M112 152 l-12 10 M112 172 l-12 10" class="d8-ink-s" stroke-width="1.2"/>
      <!-- Undeformed cube outline -->
      <rect x="112" y="54" width="104" height="104" fill="#cbd5e1" fill-opacity="0.35" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="4,3"/>
      <!-- Sheared tilted parallelogram -->
      <polygon points="112,54 216,78 216,182 112,158" fill="#0284c7" fill-opacity="0.18" stroke="#0284c7" stroke-width="2"/>
      <!-- Bolts along left face -->
      <circle cx="112" cy="76" r="3" fill="#1e293b"/><circle cx="112" cy="106" r="3" fill="#1e293b"/><circle cx="112" cy="136" r="3" fill="#1e293b"/>
      <!-- Shear angle arc θ -->
      <path d="M 148 54 A 36 36 0 0 1 147 62" fill="none" stroke="#b45309" stroke-width="1.6"/>
      <text x="155" y="61" font-size="10.5" font-weight="700" fill="#b45309">θ</text>
      <!-- Label inside cube -->
      <text x="164" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Al Cube</text>
      <text x="164" y="128" text-anchor="middle" font-size="9" font-weight="600" class="d8-ink-f">10 cm × 10 cm</text>
      <!-- Δx arrow on right face -->
      <line x1="224" y1="54" x2="236" y2="54" stroke="#059669" stroke-width="1.2"/>
      <line x1="224" y1="78" x2="236" y2="78" stroke="#059669" stroke-width="1.2"/>
      <line x1="230" y1="56" x2="230" y2="74" stroke="#059669" stroke-width="1.8"/>
      <polygon points="226.5,74 230,80 233.5,74" fill="#059669"/>
      <text x="242" y="70" font-size="10.5" font-weight="700" fill="#059669">Δx</text>
      <!-- Attached cable & 100 kg mass -->
      <line x1="216" y1="130" x2="262" y2="130" class="d8-ink-s" stroke-width="1.8"/>
      <line x1="262" y1="130" x2="262" y2="148" class="d8-ink-s" stroke-width="1.8"/>
      <rect x="234" y="148" width="56" height="30" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
      <text x="262" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">100 kg</text>
      <!-- Downward force F = mg -->
      <line x1="262" y1="178" x2="262" y2="206" stroke="#dc2626" stroke-width="2.3"/>
      <polygon points="257,206 262,216 267,206" fill="#dc2626"/>
      <text x="274" y="206" font-size="10" font-weight="700" fill="#dc2626">F = mg = 980 N</text>
      <!-- Bottom length bracket -->
      <line x1="114" y1="196" x2="214" y2="196" stroke="#059669" stroke-width="1.4"/>
      <text x="164" y="211" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">L = 10 cm</text>
    </svg>`,
  },

  exc810_q: {
    caption: 'Symmetrical three-wire suspension: equal length L = 2.0 m, equal tension T = mg/3, and equal elongation ΔL.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 220" role="img" aria-label="Three symmetric vertical wires Copper, Iron, Copper supporting a rigid horizontal 15 kg bar">
      <!-- Hatched rigid ceiling -->
      <line x1="78" y1="26" x2="382" y2="26" class="d8-ink-s" stroke-width="2.2"/>
      <path d="M88 26 l8 -10 M112 26 l8 -10 M136 26 l8 -10 M160 26 l8 -10 M184 26 l8 -10 M208 26 l8 -10 M232 26 l8 -10 M256 26 l8 -10 M280 26 l8 -10 M304 26 l8 -10 M328 26 l8 -10 M352 26 l8 -10" class="d8-ink-s" stroke-width="1.2"/>
      <!-- 3 vertical wires: Copper (130), Iron (230), Copper (330) -->
      <rect x="126.5" y="26" width="7" height="108" fill="#d97706"/>
      <rect x="226.5" y="26" width="7" height="108" fill="#0284c7"/>
      <rect x="326.5" y="26" width="7" height="108" fill="#d97706"/>
      <!-- Tension arrows T = mg/3 -->
      <line x1="130" y1="92" x2="130" y2="62" stroke="#dc2626" stroke-width="1.8"/>
      <polygon points="126,62 130,54 134,62" fill="#dc2626"/>
      <line x1="230" y1="92" x2="230" y2="62" stroke="#dc2626" stroke-width="1.8"/>
      <polygon points="226,62 230,54 234,62" fill="#dc2626"/>
      <line x1="330" y1="92" x2="330" y2="62" stroke="#dc2626" stroke-width="1.8"/>
      <polygon points="326,62 330,54 334,62" fill="#dc2626"/>
      <!-- Rigid horizontal 15 kg bar -->
      <rect x="102" y="134" width="256" height="28" rx="5" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
      <text x="230" y="153" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Rigid Bar (15 kg) — stays horizontal</text>
      <!-- Downward mg vector -->
      <line x1="230" y1="162" x2="230" y2="192" stroke="#dc2626" stroke-width="2.3"/>
      <polygon points="225,192 230,202 235,192" fill="#dc2626"/>
      <text x="244" y="188" font-size="10.2" font-weight="700" fill="#dc2626">mg</text>
      <!-- Wire labels -->
      <text x="116" y="78" text-anchor="end" font-size="9.8" font-weight="700" fill="#b45309">Copper</text>
      <text x="116" y="92" text-anchor="end" font-size="8.6" font-weight="600" fill="#dc2626">T = mg/3</text>
      <text x="242" y="78" font-size="9.8" font-weight="700" fill="#0284c7">Iron</text>
      <text x="242" y="92" font-size="8.6" font-weight="600" fill="#dc2626">T = mg/3</text>
      <text x="344" y="78" font-size="9.8" font-weight="700" fill="#b45309">Copper</text>
      <text x="344" y="92" font-size="8.6" font-weight="600" fill="#dc2626">T = mg/3</text>
      <!-- Equal ΔL note -->
      <text x="230" y="214" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Equal L = 2.0 m  •  Equal ΔL  •  d<tspan dy="2" font-size="6.8">Cu</tspan><tspan dy="-2"> / d</tspan><tspan dy="2" font-size="6.8">Fe</tspan><tspan dy="-2"> = √(Y</tspan><tspan dy="2" font-size="6.8">Fe</tspan><tspan dy="-2"> / Y</tspan><tspan dy="2" font-size="6.8">Cu</tspan><tspan dy="-2">)</tspan></text>
    </svg>`,
  },

  exc811_q: {
    caption: 'Vertical circular motion of radius L = 1.0 m; wire tension peaks at the lowest point.',
    svg: `<svg class="w-full max-w-[420px] mx-auto h-auto block" viewBox="0 0 420 226" role="img" aria-label="Dashed vertical circular path of radius L = 1.0 m with pivot O, rotation arrow f = 2 rev/s, and 14.5 kg mass at lowest point">
      <!-- Vertical dashed circular path -->
      <circle cx="200" cy="108" r="76" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="5,4"/>
      <!-- Curved rotation arrow -->
      <path d="M 262 60 A 78 78 0 0 1 278 104" fill="none" stroke="#059669" stroke-width="2"/>
      <polygon points="273,104 278,113 283,104" fill="#059669"/>
      <text x="288" y="84" font-size="9.8" font-weight="700" fill="#059669">f = 2 rev s<tspan dy="-3.5" font-size="7.2">−1</tspan></text>
      <!-- Center pivot O -->
      <circle cx="200" cy="108" r="4.5" class="d8-ink-f"/>
      <text x="188" y="106" text-anchor="end" font-size="11" font-weight="700" class="d8-ink-f">O</text>
      <!-- Steel wire straight down to lowest point -->
      <line x1="200" y1="108" x2="200" y2="184" stroke="#0284c7" stroke-width="2.6"/>
      <text x="190" y="150" text-anchor="end" font-size="10" font-weight="700" fill="#0284c7">L = 1.0 m</text>
      <!-- 14.5 kg mass at lowest point -->
      <circle cx="200" cy="184" r="14" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
      <text x="200" y="188" text-anchor="middle" font-size="8.6" font-weight="800" fill="#78350f">14.5</text>
      <text x="224" y="188" font-size="10" font-weight="700" class="d8-ink-f">m = 14.5 kg (lowest point)</text>
      <text x="200" y="216" text-anchor="middle" font-size="9" font-weight="600" class="d8-ink-f">Steel wire cross-section A = 0.065 cm²</text>
    </svg>`,
  },

  exc811_s: {
    caption: 'Magnified lowest-point FBD: net upward centripetal force gives T − mg = mω²L.',
    svg: `<svg class="w-full max-w-[420px] mx-auto h-auto block" viewBox="0 0 420 210" role="img" aria-label="Lowest-point free-body diagram with upward tension T, downward weight mg, and upward centripetal acceleration arrow">
      <!-- Mass circle -->
      <circle cx="170" cy="112" r="22" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
      <text x="170" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">14.5 kg</text>
      <!-- Upward Tension T -->
      <line x1="170" y1="90" x2="170" y2="30" stroke="#dc2626" stroke-width="2.8"/>
      <polygon points="164.5,30 170,18 175.5,30" fill="#dc2626"/>
      <text x="184" y="42" font-size="11.5" font-weight="700" fill="#dc2626">T (wire tension)</text>
      <!-- Downward weight mg -->
      <line x1="170" y1="134" x2="170" y2="176" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="165,176 170,186 175,176" fill="#dc2626"/>
      <text x="184" y="170" font-size="11" font-weight="700" fill="#dc2626">mg = 142.1 N</text>
      <!-- Upward centripetal acceleration inset -->
      <line x1="112" y1="142" x2="112" y2="82" stroke="#059669" stroke-width="2.4"/>
      <polygon points="107,82 112,72 117,82" fill="#059669"/>
      <text x="100" y="116" text-anchor="end" font-size="10" font-weight="700" fill="#059669">a<tspan dy="2" font-size="7.2">c</tspan><tspan dy="-2"> = ω</tspan><tspan dy="-3.5" font-size="7.2">2</tspan><tspan dy="3.5">L</tspan></text>
      <!-- Summary equation card -->
      <rect x="252" y="74" width="152" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
      <text x="328" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Net Centripetal Force</text>
      <text x="328" y="115" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">T − mg = mω<tspan dy="-3.5" font-size="7.5">2</tspan><tspan dy="3.5">L</tspan></text>
      <text x="328" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">⇒ T = 2431.8 N</text>
    </svg>`,
  },

  /* =========================================================================
     4. ★ CBQ DIAGRAMS (HRW, Serway–Jewett, JEE Main)
     ========================================================================= */
  cbq2_q: {
    caption: 'Cylindrical steel punch (d = 2.0 cm) pressing downward through steel sheet (t = 5.0 mm).',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 220" role="img" aria-label="Isometric steel sheet of thickness t = 5.0 mm with cylindrical punch d = 2.0 cm pushing downward under force F">
      <!-- Steel sheet isometric -->
      <polygon points="84,142 316,142 356,112 124,112" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="84,142 316,142 316,162 84,162" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="316,142 356,112 356,132 316,162" fill="#64748b" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Hole outline on top surface -->
      <ellipse cx="220" cy="127" rx="34" ry="11" fill="#1e293b" opacity="0.25" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="4,3"/>
      <!-- Cylindrical punch -->
      <rect x="186" y="54" width="68" height="73" fill="#0284c7" fill-opacity="0.32" stroke="#0284c7" stroke-width="1.8"/>
      <ellipse cx="220" cy="54" rx="34" ry="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <ellipse cx="220" cy="127" rx="34" ry="10" fill="#0284c7" fill-opacity="0.45" stroke="#0284c7" stroke-width="1.8"/>
      <!-- Downward force F -->
      <line x1="220" y1="14" x2="220" y2="44" stroke="#dc2626" stroke-width="2.6"/>
      <polygon points="214.5,44 220,54 225.5,44" fill="#dc2626"/>
      <text x="234" y="31" font-size="11.5" font-weight="700" fill="#dc2626">F</text>
      <!-- Dimensions d & t -->
      <line x1="186" y1="88" x2="254" y2="88" stroke="#059669" stroke-width="1.6"/>
      <text x="220" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">d = 2.0 cm</text>
      <line x1="366" y1="112" x2="366" y2="132" stroke="#b45309" stroke-width="1.6"/>
      <text x="376" y="126" font-size="10" font-weight="700" fill="#b45309">t = 5.0 mm</text>
      <text x="220" y="194" text-anchor="middle" font-size="9.5" font-weight="600" class="d8-ink-f">Steel sheet (σ<tspan dy="2" font-size="7">s,max</tspan><tspan dy="-2"> = 3.5 × 10</tspan><tspan dy="-3.5" font-size="7">8</tspan><tspan dy="3.5"> Pa)</tspan></text>
    </svg>`,
  },

  cbq2_s: {
    caption: 'Cutaway cross-section: the metal shears along the coral cylindrical lateral wall (A = π d t), NOT the flat circular face.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 212" role="img" aria-label="Cross-section cutaway highlighting the sheared cylindrical wall area π d t in coral red">
      <!-- Steel plate cutaway left & right -->
      <rect x="44" y="102" width="102" height="44" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="234" y="102" width="102" height="44" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Punched cylindrical slug pushed down -->
      <rect x="146" y="122" width="88" height="44" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <!-- Highlighted coral sheared lateral walls -->
      <rect x="143" y="102" width="6" height="44" fill="#dc2626"/>
      <rect x="231" y="102" width="6" height="44" fill="#dc2626"/>
      <!-- Punch above slug -->
      <rect x="146" y="48" width="88" height="74" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.6"/>
      <line x1="190" y1="16" x2="190" y2="40" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="185,40 190,48 195,40" fill="#dc2626"/>
      <text x="202" y="34" font-size="11" font-weight="700" fill="#dc2626">F</text>
      <text x="190" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">punched slug</text>
      <text x="190" y="182" text-anchor="middle" font-size="8.8" font-weight="700" fill="#64748b">Flat disc πd²/4 (NOT sheared)</text>
      <!-- Callout box pointing to coral wall -->
      <line x1="237" y1="118" x2="310" y2="76" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
      <rect x="296" y="34" width="152" height="60" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="372" y="53" text-anchor="middle" font-size="9.8" font-weight="800" fill="#b91c1c">Sheared Area</text>
      <text x="372" y="69" text-anchor="middle" font-size="10.2" font-weight="800" fill="#dc2626">A = π d t</text>
      <text x="372" y="84" text-anchor="middle" font-size="8.2" font-weight="600" fill="#7f1d1d">(perimeter × thickness)</text>
    </svg>`,
  },

  cbq3_s: {
    caption: 'Elevator FBD under upward acceleration: net upward force T − mg = ma gives T = m(g + a).',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 228" role="img" aria-label="Elevator car 1200 kg with steel cable L = 20 m, upward tension T, downward mg, and upward emerald acceleration a = 2.0 m/s²">
      <!-- Ceiling & cable -->
      <line x1="146" y1="18" x2="234" y2="18" class="d8-ink-s" stroke-width="2"/>
      <rect x="187" y="18" width="6" height="82" fill="#0284c7"/>
      <text x="176" y="54" text-anchor="end" font-size="9.5" font-weight="700" fill="#0284c7">L = 20 m</text>
      <text x="176" y="67" text-anchor="end" font-size="9" font-weight="600" class="d8-ink-f">r = 1.0 cm</text>
      <!-- Upward Tension T -->
      <line x1="190" y1="100" x2="190" y2="62" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="184.5,62 190,52 195.5,62" fill="#dc2626"/>
      <text x="204" y="68" font-size="11" font-weight="700" fill="#dc2626">T</text>
      <!-- Elevator car -->
      <rect x="148" y="100" width="84" height="62" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <text x="190" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Elevator</text>
      <text x="190" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">m = 1200 kg</text>
      <!-- Downward weight mg -->
      <line x1="190" y1="162" x2="190" y2="198" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="184.5,198 190,208 195.5,198" fill="#dc2626"/>
      <text x="204" y="196" font-size="10.5" font-weight="700" fill="#dc2626">mg</text>
      <!-- Bold emerald upward acceleration -->
      <line x1="108" y1="158" x2="108" y2="102" stroke="#059669" stroke-width="3"/>
      <polygon points="101.5,102 108,88 114.5,102" fill="#059669"/>
      <text x="96" y="126" text-anchor="end" font-size="10.5" font-weight="800" fill="#059669">a = 2.0</text>
      <text x="96" y="140" text-anchor="end" font-size="9.5" font-weight="700" fill="#059669">m s<tspan dy="-3" font-size="7">−2</tspan></text>
      <!-- Equation box -->
      <rect x="262" y="96" width="156" height="66" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
      <text x="340" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Newton's 2nd Law</text>
      <text x="340" y="136" text-anchor="middle" font-size="10.8" font-weight="800" fill="#047857">T = m(g + a)</text>
      <text x="340" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">= 1.44 × 10<tspan dy="-3" font-size="7">4</tspan><tspan dy="3"> N</tspan></text>
    </svg>`,
  },

  cbq8_q: {
    caption: 'Series combination: equal length L, equal area A, identical tension F, and additive extension ΔL_total = ΔL₁ + ΔL₂.',
    svg: `<svg class="w-full max-w-[440px] mx-auto h-auto block" viewBox="0 0 440 236" role="img" aria-label="Two wires in series Y1 and Y2 of equal length L and area A carrying load F with total extension ΔL1 + ΔL2">
      <!-- Ceiling -->
      <line x1="150" y1="20" x2="290" y2="20" class="d8-ink-s" stroke-width="2.2"/>
      <path d="M158 20 l8 -10 M176 20 l8 -10 M194 20 l8 -10 M212 20 l8 -10 M230 20 l8 -10 M248 20 l8 -10 M266 20 l8 -10" class="d8-ink-s" stroke-width="1.2"/>
      <!-- Wire 1 -->
      <rect x="215" y="20" width="10" height="74" fill="#0284c7" rx="1"/>
      <circle cx="220" cy="94" r="5" class="d8-ink-f"/>
      <!-- Wire 2 -->
      <rect x="215" y="94" width="10" height="74" fill="#d97706" rx="1"/>
      <!-- Downward tension F -->
      <line x1="220" y1="168" x2="220" y2="204" stroke="#dc2626" stroke-width="2.5"/>
      <polygon points="214.5,204 220,214 225.5,204" fill="#dc2626"/>
      <text x="234" y="200" font-size="11.5" font-weight="700" fill="#dc2626">F</text>
      <!-- Left bracket showing ΔL_total = ΔL₁ + ΔL₂ -->
      <line x1="184" y1="22" x2="184" y2="166" stroke="#059669" stroke-width="1.4"/>
      <line x1="178" y1="22" x2="190" y2="22" stroke="#059669" stroke-width="1.4"/>
      <line x1="178" y1="166" x2="190" y2="166" stroke="#059669" stroke-width="1.4"/>
      <text x="172" y="90" text-anchor="end" font-size="10" font-weight="700" fill="#059669">2L total</text>
      <text x="172" y="106" text-anchor="end" font-size="9.2" font-weight="700" fill="#059669">ΔL = ΔL<tspan dy="2" font-size="6.8">1</tspan><tspan dy="-2"> + ΔL</tspan><tspan dy="2" font-size="6.8">2</tspan></text>
      <!-- Right labels -->
      <text x="242" y="54" font-size="10.5" font-weight="700" fill="#0284c7">Wire 1 (Y<tspan dy="2" font-size="7.2">1</tspan><tspan dy="-2">, L, A)</tspan></text>
      <text x="242" y="69" font-size="9" font-weight="600" fill="#059669">stretches by ΔL<tspan dy="2" font-size="6.8">1</tspan></text>
      <text x="242" y="128" font-size="10.5" font-weight="700" fill="#b45309">Wire 2 (Y<tspan dy="2" font-size="7.2">2</tspan><tspan dy="-2">, L, A)</tspan></text>
      <text x="242" y="143" font-size="9" font-weight="600" fill="#059669">stretches by ΔL<tspan dy="2" font-size="6.8">2</tspan></text>
    </svg>`,
  },

  cbq9_s: {
    caption: 'Heavy hanging wire: slice dx at height x supports weight ρAxg; tensile stress increases linearly from 0 (bottom) to ρgL (top).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 228" role="img" aria-label="Hanging copper wire with elemental slice dx at height x paired with linear triangular stress profile rising from zero at bottom to ρgL at top">
      <!-- Left: Hanging copper wire -->
      <line x1="88" y1="26" x2="172" y2="26" class="d8-ink-s" stroke-width="2.2"/>
      <path d="M96 26 l8 -10 M114 26 l8 -10 M132 26 l8 -10 M150 26 l8 -10" class="d8-ink-s" stroke-width="1.2"/>
      <rect x="121" y="26" width="18" height="154" fill="#d97706" fill-opacity="0.35" stroke="#b45309" stroke-width="1.8"/>
      <!-- Shaded slice dx -->
      <rect x="121" y="96" width="18" height="10" fill="#dc2626" opacity="0.7"/>
      <text x="148" y="105" font-size="10" font-weight="700" fill="#dc2626">slice dx</text>
      <!-- Height x from free bottom end -->
      <line x1="100" y1="101" x2="100" y2="178" stroke="#059669" stroke-width="1.6"/>
      <line x1="94" y1="101" x2="106" y2="101" stroke="#059669" stroke-width="1.5"/>
      <line x1="94" y1="178" x2="106" y2="178" stroke="#059669" stroke-width="1.5"/>
      <text x="88" y="144" text-anchor="end" font-size="10.5" font-weight="700" fill="#059669">x</text>
      <!-- Weight hanging below slice -->
      <line x1="130" y1="134" x2="130" y2="174" stroke="#dc2626" stroke-width="2"/>
      <polygon points="125.5,174 130,183 134.5,174" fill="#dc2626"/>
      <text x="148" y="156" font-size="9.2" font-weight="700" fill="#dc2626">F(x) = ρAxg</text>
      <text x="130" y="206" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Copper (L = 10 m)</text>

      <!-- Right: Triangular Stress vs Height Profile -->
      <text x="342" y="22" text-anchor="middle" font-size="10.2" font-weight="700" class="d8-ink-f">Stress Profile σ(x) = ρgx</text>
      <!-- Axes -->
      <line x1="278" y1="180" x2="412" y2="180" class="d8-ink-s" stroke-width="1.5"/>
      <line x1="278" y1="180" x2="278" y2="34" class="d8-ink-s" stroke-width="1.5"/>
      <!-- Shaded linear stress triangle (0 at bottom -> σ_max at top) -->
      <polygon points="278,180 278,36 392,36" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="2"/>
      <circle cx="392" cy="36" r="3.6" fill="#dc2626"/>
      <text x="392" y="54" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">σ<tspan dy="2" font-size="7">max</tspan><tspan dy="-2"> = ρgL (top)</tspan></text>
      <circle cx="278" cy="180" r="3.6" fill="#059669"/>
      <text x="290" y="172" font-size="9.5" font-weight="700" fill="#059669">σ = 0 (bottom)</text>
      <text x="344" y="200" text-anchor="middle" font-size="9.5" font-weight="700" class="d8-ink-f">Tensile Stress σ →</text>
      <text x="268" y="108" text-anchor="end" font-size="9.2" font-weight="700" class="d8-ink-f">x ↑</text>
    </svg>`,
  },
};

export function renderCh8DiagramHtml(key: keyof typeof CH8_PROBLEM_DIAGRAMS | string): string {
  const entry = CH8_PROBLEM_DIAGRAMS[key];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export interface Ch8ProblemDiagramProps {
  name: keyof typeof CH8_PROBLEM_DIAGRAMS;
  className?: string;
}

export const Ch8ProblemDiagram: React.FC<Ch8ProblemDiagramProps> = ({ name, className = '' }) => {
  const entry = CH8_PROBLEM_DIAGRAMS[name];
  if (!entry) return null;
  return (
    <figure className={`ch8-diag-plate ${className}`}>
      <div dangerouslySetInnerHTML={{ __html: entry.svg }} />
      {entry.caption && <figcaption className="ch8-diag-cap">{entry.caption}</figcaption>}
    </figure>
  );
};
