import React from 'react';

export interface Ch10ProblemDiagramEntry {
  caption?: string;
  svg: string;
}

const plateWrap = (svg: string, caption?: string): string => {
  const capHtml = caption ? `<figcaption class="ch8-diag-cap">${caption}</figcaption>` : '';
  return `<figure class="ch8-diag-plate">${svg}${capHtml}</figure>`;
};

/**
 * Publication-grade NCERT-style SVG diagrams for Class XI Chapter 10
 * (Thermal Properties of Matter) — Examples (6), Exercises (8), and CBQs (12).
 *
 * Strictly spoiler-free questionDiagrams + analytical solutionDiagrams.
 * Uses existing .ch8-diag-plate / .d8-ink* theme-aware classes for Light & Dark modes.
 */
export const CH10_PROBLEM_DIAGRAMS: Record<string, Ch10ProblemDiagramEntry> = {
  ex102_q: {
    caption: 'Comparison of wooden wheel rim and iron ring diameters at 27 °C (not to scale).',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 198" role="img" aria-label="Wooden cart wheel rim of diameter 5.243 m beside slightly smaller iron ring of diameter 5.231 m at 27 degrees Celsius">
      <!-- Wooden Rim -->
      <circle cx="122" cy="96" r="64" fill="#fef3c7" fill-opacity="0.35" stroke="#b45309" stroke-width="8"/>
      <circle cx="122" cy="96" r="56" fill="none" stroke="#92400e" stroke-width="1.2" opacity="0.6"/>
      <line x1="62" y1="96" x2="182" y2="96" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="122" y="90" text-anchor="middle" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#b45309">d<tspan baselineShift="sub" fontSize="7.4">2</tspan> = 5.243 m</text>
      <text x="122" y="182" text-anchor="middle" font-size="10" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Wooden Wheel Rim (27 °C)</text>

      <!-- Iron Ring (slightly smaller) -->
      <circle cx="338" cy="96" r="56" fill="none" stroke="#475569" stroke-width="6.5"/>
      <line x1="285" y1="96" x2="391" y2="96" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="338" y="90" text-anchor="middle" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">d<tspan baselineShift="sub" fontSize="7.4">1</tspan> = 5.231 m</text>
      <text x="338" y="182" text-anchor="middle" font-size="10" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Iron Ring at 27 °C (Heat to T<tspan baselineShift="sub" fontSize="7.4">2</tspan>)</text>

      <!-- Arrow indicating fit -->
      <path d="M 272 96 L 204 96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
      <polygon points="206,91.5 196,96 206,100.5" fill="#dc2626"/>
      <text x="236" y="84" text-anchor="middle" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">Δd = 0.012 m</text>
    </svg>`,
  },

  ex106_q: {
    caption: 'Official NCERT Fig. 10.15 setup: insulated steel–copper composite rod between 300 °C furnace and 0 °C ice box.',
    svg: `<svg class="w-full max-w-[470px] mx-auto h-auto block" viewBox="0 0 470 190" role="img" aria-label="Composite steel rod of length 15 cm and area 2A welded to copper rod of length 10 cm and area A between a 300 degree Celsius furnace and 0 degree Celsius ice box">
      <!-- Insulated outer sleeve -->
      <rect x="102" y="42" width="266" height="96" rx="8" fill="#cbd5e1" fill-opacity="0.22" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 3"/>
      <text x="235" y="34" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Insulating Sleeve (no radial heat loss)</text>

      <!-- Furnace (left) -->
      <rect x="26" y="46" width="76" height="88" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="64" y="86" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#b91c1c">Furnace</text>
      <text x="64" y="102" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#dc2626">300 °C</text>

      <!-- Steel rod (wider: 2A, L1 = 15 cm) -->
      <rect x="102" y="56" width="152" height="68" fill="#94a3b8" fill-opacity="0.45" stroke="#334155" stroke-width="1.8"/>
      <text x="178" y="85" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Steel (K<tspan baselineShift="sub" fontSize="7.4">1</tspan> = 50.2)</text>
      <text x="178" y="102" text-anchor="middle" font-size="9.4" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">Area = 2A</text>

      <!-- Copper rod (narrower: A, L2 = 10 cm) -->
      <rect x="254" y="73" width="114" height="34" fill="#fbbf24" fill-opacity="0.48" stroke="#b45309" stroke-width="1.8"/>
      <text x="311" y="94" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#78350f">Cu (K<tspan baselineShift="sub" fontSize="7">2</tspan>=385, A)</text>

      <!-- Ice box (right) -->
      <rect x="368" y="46" width="76" height="88" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="406" y="86" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Ice Box</text>
      <text x="406" y="102" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">0 °C</text>

      <!-- Junction marker -->
      <line x1="254" y1="50" x2="254" y2="148" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="254" y="162" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#4f46e5">Junction T = ?</text>

      <!-- Dimension brackets -->
      <text x="178" y="178" text-anchor="middle" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">← L<tspan baselineShift="sub" fontSize="7">1</tspan> = 15.0 cm →</text>
      <text x="311" y="178" text-anchor="middle" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">← L<tspan baselineShift="sub" fontSize="7">2</tspan> = 10.0 cm →</text>
    </svg>`,
  },

  ex106_s: {
    caption: 'Series thermal-resistance circuit aligned above the exact steady-state temperature profile T(x).',
    svg: `<svg class="w-full max-w-[470px] mx-auto h-auto block" viewBox="0 0 470 236" role="img" aria-label="Series thermal resistor circuit R1 and R2 above piecewise temperature graph dropping steeply from 300 to 44.4 degrees Celsius in steel and gently to 0 degrees Celsius in copper">
      <!-- Top Series Thermal Circuit -->
      <circle cx="64" cy="40" r="5" fill="#dc2626"/>
      <text x="64" y="26" text-anchor="middle" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#dc2626">300 °C</text>
      <line x1="69" y1="40" x2="112" y2="40" stroke="#475569" stroke-width="2"/>
      <rect x="112" y="28" width="96" height="24" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
      <text x="160" y="44" text-anchor="middle" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0f172a">R<tspan baselineShift="sub" fontSize="7">1</tspan> (Steel)</text>
      <line x1="208" y1="40" x2="262" y2="40" stroke="#475569" stroke-width="2"/>
      <circle cx="235" cy="40" r="5" fill="#4f46e5"/>
      <text x="235" y="25" text-anchor="middle" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#4f46e5">T = 44.4 °C</text>
      <rect x="262" y="28" width="96" height="24" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
      <text x="310" y="44" text-anchor="middle" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace" fill="#78350f">R<tspan baselineShift="sub" fontSize="7">2</tspan> (Cu)</text>
      <line x1="358" y1="40" x2="401" y2="40" stroke="#475569" stroke-width="2"/>
      <circle cx="406" cy="40" r="5" fill="#0284c7"/>
      <text x="406" y="26" text-anchor="middle" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">0 °C</text>

      <!-- Zero-overhang T(x) axes from (64, 204) -->
      <line x1="64" y1="204" x2="424" y2="204" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="424,200 434,204 424,208" class="d8-ink-f"/>
      <line x1="64" y1="204" x2="64" y2="74" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="60,74 64,65 68,74" class="d8-ink-f"/>
      <text x="56" y="76" text-anchor="end" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">T (°C)</text>
      <text x="436" y="208" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">x</text>

      <!-- Junction guide -->
      <line x1="268" y1="186" x2="268" y2="204" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="64" y1="186" x2="268" y2="186" stroke="#4f46e5" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>

      <!-- Piecewise T(x): 300 C (64, 84) -> 44.4 C (268, 186) -> 0 C (404, 204) -->
      <line x1="64" y1="84" x2="268" y2="186" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
      <line x1="268" y1="186" x2="404" y2="204" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>

      <circle cx="64" cy="84" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="268" cy="186" r="4.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.3"/>
      <circle cx="404" cy="204" r="4" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>

      <text x="58" y="88" text-anchor="end" font-size="8.8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#dc2626">300</text>
      <text x="58" y="190" text-anchor="end" font-size="8.8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4f46e5">44.4</text>
      <text x="58" y="208" text-anchor="end" font-size="8.8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0284c7">0</text>

      <text x="196" y="122" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#dc2626">Sharp drop in Steel</text>
      <text x="196" y="134" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#b91c1c">(ΔT = 255.6 °C)</text>
      <text x="342" y="176" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Gentle in Cu</text>
      <text x="342" y="188" text-anchor="middle" font-size="8" font-weight="600" font-family="Inter, sans-serif" fill="#92400e">(ΔT = 44.4 °C)</text>
      <text x="235" y="226" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Larger resistance R<tspan baselineShift="sub" fontSize="6.8">1</tspan> &gt; R<tspan baselineShift="sub" fontSize="6.8">2</tspan> takes 85% of the total temperature drop</text>
    </svg>`,
  },

  exc107_q: {
    caption: 'Cavity expansion rule: a drilled hole in a copper sheet expands uniformly outward like solid copper.',
    svg: `<svg class="w-full max-w-[400px] mx-auto h-auto block" viewBox="0 0 400 206" role="img" aria-label="Copper plate with circular hole of diameter 4.24 cm at 27 degrees Celsius showing uniform outward radial expansion arrows when heated to 227 degrees Celsius">
      <defs>
        <marker id="d10-c7-arr" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
          <polygon points="0,0 6,2.5 0,5" fill="#059669"/>
        </marker>
      </defs>
      <!-- Heated copper plate -->
      <rect x="90" y="22" width="220" height="150" rx="10" fill="#fbbf24" fill-opacity="0.32" stroke="#b45309" stroke-width="2.2"/>
      <!-- Expanded dashed hole -->
      <circle cx="200" cy="97" r="44" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Original hole -->
      <circle cx="200" cy="97" r="34" fill="#0f172a" fill-opacity="0.06" stroke="#b45309" stroke-width="2"/>
      <!-- 4 outward radial expansion arrows -->
      <line x1="200" y1="63" x2="200" y2="45" stroke="#059669" stroke-width="2" marker-end="url(#d10-c7-arr)"/>
      <line x1="200" y1="131" x2="200" y2="149" stroke="#059669" stroke-width="2" marker-end="url(#d10-c7-arr)"/>
      <line x1="166" y1="97" x2="148" y2="97" stroke="#059669" stroke-width="2" marker-end="url(#d10-c7-arr)"/>
      <line x1="234" y1="97" x2="252" y2="97" stroke="#059669" stroke-width="2" marker-end="url(#d10-c7-arr)"/>
      <!-- Diameter label -->
      <text x="200" y="95" text-anchor="middle" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace" class="d8-ink-f">d = 4.24 cm</text>
      <text x="200" y="109" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">(27 °C)</text>
      <text x="200" y="192" text-anchor="middle" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" fill="#059669">Heated to 227 °C → Hole Expands Outward (Δd &gt; 0)</text>
    </svg>`,
  },

  exc108_q: {
    caption: 'Rigidly clamped brass wire cooled from 27 °C to −39 °C develops inward thermal tension F.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 154" role="img" aria-label="Horizontal 1.8 m brass wire of diameter 2.0 mm clamped between two hatched rigid walls showing inward tensile force vectors F">
      <defs>
        <pattern id="d10-hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.6"/>
        </pattern>
        <marker id="d10-f-red" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
          <polygon points="0,0 6,2.5 0,5" fill="#dc2626"/>
        </marker>
      </defs>
      <!-- Left & Right Hatched Rigid Walls -->
      <rect x="28" y="28" width="22" height="90" fill="url(#d10-hatch)" stroke="#475569" stroke-width="1.8"/>
      <rect x="410" y="28" width="22" height="90" fill="url(#d10-hatch)" stroke="#475569" stroke-width="1.8"/>
      <!-- Brass Wire -->
      <rect x="50" y="68" width="360" height="10" fill="#d97706" stroke="#92400e" stroke-width="1.3"/>
      <!-- Inward tension vectors F -->
      <line x1="56" y1="52" x2="108" y2="52" stroke="#dc2626" stroke-width="2.2" marker-end="url(#d10-f-red)"/>
      <text x="82" y="45" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">F</text>
      <line x1="404" y1="52" x2="352" y2="52" stroke="#dc2626" stroke-width="2.2" marker-end="url(#d10-f-red)"/>
      <text x="378" y="45" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">F</text>
      <!-- Wire dimensions -->
      <text x="230" y="54" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Brass Wire (d = 2.0 mm, ΔT = −66 K)</text>
      <line x1="54" y1="100" x2="406" y2="100" stroke="#059669" stroke-width="1.3"/>
      <text x="230" y="114" text-anchor="middle" font-size="9.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#059669">L = 1.8 m (F is independent of L)</text>
      <text x="230" y="138" text-anchor="middle" font-size="9" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Cooled from 27 °C → −39 °C while held taut between rigid supports</text>
    </svg>`,
  },

  exc1018_q: {
    caption: 'Brass boiler base conducting heat from stove flame (T₁) into boiling water (100 °C).',
    svg: `<svg class="w-full max-w-[420px] mx-auto h-auto block" viewBox="0 0 420 220" role="img" aria-label="Brass boiler with base area 0.15 m squared and thickness 1.0 cm over a stove flame conducting heat upward into boiling water at 100 degrees Celsius">
      <defs>
        <marker id="d10-up-red" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
          <polygon points="0,0 6,2.5 0,5" fill="#dc2626"/>
        </marker>
      </defs>
      <!-- Boiler walls & boiling water -->
      <rect x="112" y="42" width="196" height="84" fill="#bae6fd" fill-opacity="0.48" stroke="#334155" stroke-width="2"/>
      <text x="210" y="78" text-anchor="middle" font-size="10.4" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Boiling Water (100 °C)</text>
      <text x="210" y="94" text-anchor="middle" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0c4a6e">Steam: 6.0 kg min⁻¹</text>

      <!-- Rising steam wisps -->
      <g stroke="#94a3b8" stroke-width="1.6" fill="none" stroke-linecap="round">
        <path d="M 164 36 Q 158 26 164 16"/>
        <path d="M 210 36 Q 216 25 210 14"/>
        <path d="M 256 36 Q 250 26 256 16"/>
      </g>

      <!-- Brass base (thickness L = 1.0 cm) -->
      <rect x="112" y="126" width="196" height="22" fill="#f59e0b" fill-opacity="0.65" stroke="#b45309" stroke-width="1.8"/>
      <text x="210" y="141" text-anchor="middle" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#78350f">Brass Base (A = 0.15 m², L = 1.0 cm)</text>

      <!-- Upward heat current arrows -->
      <line x1="146" y1="168" x2="146" y2="112" stroke="#dc2626" stroke-width="2" marker-end="url(#d10-up-red)"/>
      <line x1="274" y1="168" x2="274" y2="112" stroke="#dc2626" stroke-width="2" marker-end="url(#d10-up-red)"/>

      <!-- Stove flame zone -->
      <ellipse cx="210" cy="176" rx="76" ry="12" fill="#f97316" fill-opacity="0.35" stroke="#ea580c" stroke-width="1.4"/>
      <text x="210" y="180" text-anchor="middle" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace" fill="#c2410c">Gas Flame: T<tspan baselineShift="sub" fontSize="7.2">1</tspan> = ?</text>
      <text x="210" y="206" text-anchor="middle" font-size="9" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">K<tspan baselineShift="sub" fontSize="6.8">brass</tspan> = 109 W m⁻¹ K⁻¹ &middot; L<tspan baselineShift="sub" fontSize="6.8">v</tspan> = 2.256 × 10⁶ J kg⁻¹</text>
    </svg>`,
  },

  cbq2_s: {
    caption: 'Energy-budget check: warm water can supply only half the energy needed to melt all 100 g of ice.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 156" role="img" aria-label="Horizontal energy budget bars showing available heat from water 4000 cal vs full ice melt requirement 8000 cal leaving 50 g unmelted ice at 0 degrees Celsius">
      <text x="230" y="22" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Phase-Change Energy Budget Check (0 °C Equilibrium)</text>

      <!-- Bar 1: Available Heat from Water (4000 cal) -->
      <text x="24" y="54" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Max Heat Available (100 g water: 40 °C → 0 °C)</text>
      <rect x="24" y="61" width="196" height="24" rx="5" fill="#0284c7"/>
      <text x="122" y="77" text-anchor="middle" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#ffffff">4000 cal (50%)</text>

      <!-- Bar 2: Full Melt Requirement (8000 cal) -->
      <text x="24" y="106" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Heat Needed to Melt ALL Ice (100 g × 80 cal g⁻¹)</text>
      <rect x="24" y="113" width="392" height="24" rx="5" fill="#f59e0b" fill-opacity="0.28" stroke="#d97706" stroke-width="1.6"/>
      <rect x="24" y="113" width="196" height="24" rx="5" fill="#0d9488"/>
      <text x="122" y="129" text-anchor="middle" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#ffffff">50 g melted</text>
      <text x="318" y="129" text-anchor="middle" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace" fill="#b45309">50 g unmelted (8000 cal total)</text>
    </svg>`,
  },

  cbq6_q: {
    caption: 'Identical rods (K and 3K, each of length L and area A) arranged in Series vs. Parallel across ΔT.',
    svg: `<svg class="w-full max-w-[470px] mx-auto h-auto block" viewBox="0 0 470 190" role="img" aria-label="Side-by-side comparison of series rods (K then 3K) and parallel rods (K beside 3K) between temperatures T1 and T2">
      <!-- PANEL 1: SERIES -->
      <rect x="12" y="12" width="216" height="166" rx="10" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.22" class="d8-ink"/>
      <text x="120" y="32" text-anchor="middle" font-size="10.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Series Arrangement</text>
      <rect x="26" y="74" width="12" height="46" rx="3" fill="#dc2626"/>
      <rect x="38" y="78" width="76" height="38" fill="#38bdf8" fill-opacity="0.4" stroke="#0284c7" stroke-width="1.6"/>
      <text x="76" y="101" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0369a1">K</text>
      <rect x="114" y="78" width="76" height="38" fill="#fbbf24" fill-opacity="0.45" stroke="#b45309" stroke-width="1.6"/>
      <text x="152" y="101" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#78350f">3K</text>
      <rect x="190" y="74" width="12" height="46" rx="3" fill="#0284c7"/>
      <text x="32" y="66" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#dc2626">T<tspan baselineShift="sub" fontSize="6.8">1</tspan></text>
      <text x="196" y="66" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0284c7">T<tspan baselineShift="sub" fontSize="6.8">2</tspan></text>
      <text x="120" y="146" text-anchor="middle" font-size="9.2" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">Total length 2L &middot; Area A</text>

      <!-- PANEL 2: PARALLEL -->
      <rect x="242" y="12" width="216" height="166" rx="10" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.22" class="d8-ink"/>
      <text x="350" y="32" text-anchor="middle" font-size="10.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) Parallel Arrangement</text>
      <rect x="282" y="58" width="12" height="78" rx="3" fill="#dc2626"/>
      <rect x="294" y="60" width="112" height="34" fill="#38bdf8" fill-opacity="0.4" stroke="#0284c7" stroke-width="1.6"/>
      <text x="350" y="81" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0369a1">K (L, A)</text>
      <rect x="294" y="100" width="112" height="34" fill="#fbbf24" fill-opacity="0.45" stroke="#b45309" stroke-width="1.6"/>
      <text x="350" y="121" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#78350f">3K (L, A)</text>
      <rect x="406" y="58" width="12" height="78" rx="3" fill="#0284c7"/>
      <text x="288" y="51" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#dc2626">T<tspan baselineShift="sub" fontSize="6.8">1</tspan></text>
      <text x="412" y="51" text-anchor="middle" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0284c7">T<tspan baselineShift="sub" fontSize="6.8">2</tspan></text>
      <text x="350" y="154" text-anchor="middle" font-size="9.2" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">Length L &middot; Total Area 2A</text>
    </svg>`,
  },

  cbq8_q: {
    caption: 'Three identical rods (L, A, K) meeting at central insulated junction O.',
    svg: `<svg class="w-full max-w-[380px] mx-auto h-auto block" viewBox="0 0 380 198" role="img" aria-label="Y-shaped thermal junction O connecting three identical rods with outer ends at 90 degrees Celsius, 90 degrees Celsius, and 0 degrees Celsius">
      <!-- Three identical rods -->
      <line x1="86" y1="42" x2="190" y2="104" stroke="#64748b" stroke-width="14" stroke-linecap="round"/>
      <line x1="86" y1="166" x2="190" y2="104" stroke="#64748b" stroke-width="14" stroke-linecap="round"/>
      <line x1="190" y1="104" x2="310" y2="104" stroke="#64748b" stroke-width="14" stroke-linecap="round"/>
      <!-- End temperature badges -->
      <circle cx="80" cy="40" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="80" y="44" text-anchor="middle" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace" fill="#b91c1c">90 °C</text>
      <circle cx="80" cy="168" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="80" y="172" text-anchor="middle" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace" fill="#b91c1c">90 °C</text>
      <circle cx="316" cy="104" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="316" y="108" text-anchor="middle" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0369a1">0 °C</text>
      <!-- Central node O -->
      <circle cx="190" cy="104" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
      <text x="190" y="108" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Inter, sans-serif" fill="#92400e">O</text>
      <text x="190" y="76" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" fill="#4f46e5">T<tspan baselineShift="sub" fontSize="7.2">O</tspan> = ?</text>
    </svg>`,
  },

  cbq8_s: {
    caption: 'Steady-state nodal balance: H₁ + H₂ = H₃ yields junction temperature T<sub>O</sub> = 60 °C.',
    svg: `<svg class="w-full max-w-[380px] mx-auto h-auto block" viewBox="0 0 380 198" role="img" aria-label="Y-junction heat current flow arrows showing H1 and H2 flowing into node O at 60 degrees Celsius and combining into H3 toward 0 degrees Celsius">
      <defs>
        <marker id="d10-c8-arr" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
          <polygon points="0,0 6,2.5 0,5" fill="#dc2626"/>
        </marker>
      </defs>
      <line x1="86" y1="42" x2="190" y2="104" stroke="#fca5a5" stroke-width="14" stroke-linecap="round"/>
      <line x1="86" y1="166" x2="190" y2="104" stroke="#fca5a5" stroke-width="14" stroke-linecap="round"/>
      <line x1="190" y1="104" x2="310" y2="104" stroke="#7dd3fc" stroke-width="14" stroke-linecap="round"/>
      <!-- Directional heat current arrows -->
      <line x1="108" y1="55" x2="162" y2="87" stroke="#dc2626" stroke-width="2.4" marker-end="url(#d10-c8-arr)"/>
      <text x="148" y="59" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#991b1b">H<tspan baselineShift="sub" fontSize="7">1</tspan></text>
      <line x1="108" y1="153" x2="162" y2="121" stroke="#dc2626" stroke-width="2.4" marker-end="url(#d10-c8-arr)"/>
      <text x="148" y="154" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#991b1b">H<tspan baselineShift="sub" fontSize="7">2</tspan></text>
      <line x1="214" y1="104" x2="282" y2="104" stroke="#dc2626" stroke-width="2.6" marker-end="url(#d10-c8-arr)"/>
      <text x="248" y="90" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#991b1b">H<tspan baselineShift="sub" fontSize="7">3</tspan> = H<tspan baselineShift="sub" fontSize="7">1</tspan> + H<tspan baselineShift="sub" fontSize="7">2</tspan></text>
      <!-- Nodes -->
      <circle cx="80" cy="40" r="19" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="80" y="44" text-anchor="middle" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#b91c1c">90 °C</text>
      <circle cx="80" cy="168" r="19" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="80" y="172" text-anchor="middle" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#b91c1c">90 °C</text>
      <circle cx="316" cy="104" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="316" y="108" text-anchor="middle" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0369a1">0 °C</text>
      <circle cx="190" cy="104" r="21" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
      <text x="190" y="108" text-anchor="middle" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace" fill="#047857">60 °C</text>
    </svg>`,
  },

  cbq10_q: {
    caption: 'Equal masses (1 kg) of Substance P and Substance Q heated at identical scales.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 228" role="img" aria-label="Heating curves for equal masses of Substance P and Substance Q plotted to identical scales without spoilers">
      <defs>
        <pattern id="d10-grid-c10q" width="32" height="28" patternUnits="userSpaceOnUse" x="62" y="34">
          <path d="M 32 0 L 0 0 0 28" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.12"/>
        </pattern>
      </defs>
      <!-- Equal-spacing grid proving identical scales -->
      <rect x="62" y="34" width="352" height="140" fill="url(#d10-grid-c10q)" class="d8-ink"/>
      <!-- Zero-overhang axes strictly from O(62, 174) -->
      <line x1="62" y1="174" x2="418" y2="174" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="418,169.5 428,174 418,178.5" class="d8-ink-f"/>
      <line x1="62" y1="174" x2="62" y2="28" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="57.5,28 62,18 66.5,28" class="d8-ink-f"/>
      <text x="54" y="187" text-anchor="end" font-size="10.5" font-weight="700" class="d8-ink-f">O</text>
      <text x="424" y="196" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Heat Supplied Q</text>
      <text x="54" y="26" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">T (°C)</text>

      <!-- Substance P (teal): steeper solid slope, lower melting temp, shorter plateau -->
      <polyline points="62,174 126,118 202,118 266,54" fill="none" stroke="#0d9488" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="274" y="57" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0d9488">Substance P</text>

      <!-- Substance Q (crimson): gentler solid slope, higher melting temp, wider plateau -->
      <polyline points="62,174 202,78 358,78 398,42" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="336" y="69" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">Substance Q</text>
    </svg>`,
  },

  cbq10_s: {
    caption: 'Diagnostic annotation: gentler solid slope means higher specific heat s; wider plateau means larger L<sub>f</sub>.',
    svg: `<svg class="w-full max-w-[460px] mx-auto h-auto block" viewBox="0 0 460 232" role="img" aria-label="Annotated heating curves comparing angles theta P and theta Q and plateau widths Q P and Q Q">
      <line x1="62" y1="178" x2="418" y2="178" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="418,173.5 428,178 418,182.5" class="d8-ink-f"/>
      <line x1="62" y1="178" x2="62" y2="28" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="57.5,28 62,18 66.5,28" class="d8-ink-f"/>
      <text x="54" y="191" text-anchor="end" font-size="10" font-weight="700" class="d8-ink-f">O</text>
      <text x="424" y="200" text-anchor="end" font-size="10.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Heat Q</text>
      <text x="54" y="26" text-anchor="end" font-size="10.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">T (°C)</text>

      <!-- Curves -->
      <polyline points="62,178 126,122 202,122 266,58" fill="none" stroke="#0d9488" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="62,178 202,82 358,82 398,46" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Angle arcs indicating θ_P > θ_Q -->
      <path d="M 96 178 A 34 34 0 0 0 88 155" fill="none" stroke="#0d9488" stroke-width="1.5"/>
      <text x="98" y="152" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#0d9488">θ<tspan baselineShift="sub" fontSize="6.6">P</tspan> &gt; θ<tspan baselineShift="sub" fontSize="6.6">Q</tspan></text>
      <text x="150" y="166" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#dc2626">tan θ = 1/(ms) ⇒ s<tspan baselineShift="sub" fontSize="6.4">Q</tspan> &gt; s<tspan baselineShift="sub" fontSize="6.4">P</tspan></text>

      <!-- Plateau width brackets -->
      <line x1="126" y1="134" x2="202" y2="134" stroke="#0d9488" stroke-width="1.4"/>
      <text x="164" y="146" text-anchor="middle" font-size="8.3" font-weight="800" font-family="Inter, sans-serif" fill="#0d9488">Q<tspan baselineShift="sub" fontSize="6.4">P</tspan></text>

      <line x1="202" y1="68" x2="358" y2="68" stroke="#dc2626" stroke-width="1.4"/>
      <text x="280" y="61" text-anchor="middle" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">Q<tspan baselineShift="sub" fontSize="6.6">Q</tspan> &gt; Q<tspan baselineShift="sub" fontSize="6.6">P</tspan> ⇒ L<tspan baselineShift="sub" fontSize="6.6">f,Q</tspan> &gt; L<tspan baselineShift="sub" fontSize="6.6">f,P</tspan></text>

      <!-- Melting temp comparison -->
      <text x="58" y="86" text-anchor="end" font-size="8.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#dc2626">T<tspan baselineShift="sub" fontSize="6.4">m,Q</tspan></text>
      <text x="58" y="126" text-anchor="end" font-size="8.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0d9488">T<tspan baselineShift="sub" fontSize="6.4">m,P</tspan></text>
      <line x1="62" y1="82" x2="202" y2="82" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.5"/>
      <line x1="62" y1="122" x2="126" y2="122" stroke="#0d9488" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.5"/>

      <text x="235" y="218" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Horizontal plateaus: Q goes into intermolecular PE (ΔT = 0)</text>
    </svg>`,
  },
};

export function renderCh10ProblemDiagramHtml(id: keyof typeof CH10_PROBLEM_DIAGRAMS): string {
  const entry = CH10_PROBLEM_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch10ProblemDiagram: React.FC<{ id: keyof typeof CH10_PROBLEM_DIAGRAMS }> = ({ id }) => {
  const html = renderCh10ProblemDiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
