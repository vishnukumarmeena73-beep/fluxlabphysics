import React from 'react';

export interface Ch10DiagramEntry {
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
 * Publication-grade NCERT-style SVG diagrams for Class XI Chapter 10
 * (Thermal Properties of Matter) — Phase 1 (Figs. 10.1 & 10.2).
 *
 * Uses existing .ch8-diag-plate / .d8-ink* theme-aware classes so both
 * Light and Dark modes render with crisp textbook contrast.
 */
export const CH10_THERMAL_DIAGRAMS: Record<string, Ch10DiagramEntry> = {
  fig_10_1_gas_thermometer: {
    caption:
      '<strong>Figure 10.1 (NCERT):</strong> Pressure versus temperature plots for three low-density gases (Gas A, Gas B, Gas C) in a constant-volume gas thermometer. Solid lines show measured data above 0 °C; dashed linear extrapolations all converge to zero pressure at absolute zero (−273.15 °C = 0 K).',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 288" role="img" aria-label="Constant-volume gas thermometer P vs T graph showing three straight lines converging at minus 273.15 degrees Celsius (0 K)">
      <defs>
        <pattern id="d10-grid-gas" width="38" height="32" patternUnits="userSpaceOnUse" x="56" y="48">
          <path d="M 38 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- Subtle plot grid -->
      <rect x="56" y="48" width="526" height="168" fill="url(#d10-grid-gas)" class="d8-ink"/>

      <!-- Title -->
      <text x="320" y="24" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Constant-Volume Gas Thermometer: P vs. t Extrapolation</text>

      <!-- Temperature axis (horizontal at P = 0, y = 216) -->
      <line x1="56" y1="216" x2="588" y2="216" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="588,211.5 598,216 588,220.5" class="d8-ink-f"/>
      <text x="602" y="220" text-anchor="start" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">t (°C)</text>

      <!-- Pressure axis at t = 0 °C (x = 398), zero overhang below P = 0 -->
      <line x1="398" y1="216" x2="398" y2="46" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="393.5,46 398,36 402.5,46" class="d8-ink-f"/>
      <text x="390" y="44" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Pressure P</text>

      <!-- X-axis ticks: x(t) = 398 + 1.15 * t -->
      <!-- -273.15 -> 83.9 -->
      <line x1="83.9" y1="212" x2="83.9" y2="220" stroke="#dc2626" stroke-width="1.8"/>
      <!-- -200 -> 168 -->
      <line x1="168" y1="212" x2="168" y2="220" class="d8-ink-s" stroke-width="1.2"/>
      <text x="168" y="234" text-anchor="middle" font-size="9.5" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">−200</text>
      <!-- -100 -> 283 -->
      <line x1="283" y1="212" x2="283" y2="220" class="d8-ink-s" stroke-width="1.2"/>
      <text x="283" y="234" text-anchor="middle" font-size="9.5" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">−100</text>
      <!-- 0 -> 398 -->
      <text x="398" y="234" text-anchor="middle" font-size="10" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">0 °C</text>
      <!-- 100 -> 513 -->
      <line x1="513" y1="212" x2="513" y2="220" class="d8-ink-s" stroke-width="1.2"/>
      <text x="513" y="234" text-anchor="middle" font-size="9.5" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">100</text>

      <!-- Extrapolation zone label -->
      <text x="242" y="64" text-anchor="middle" font-size="9.4" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Extrapolated (dashed)</text>
      <text x="478" y="64" text-anchor="middle" font-size="9.4" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Measured (solid)</text>

      <!-- Exact linear convergence at (83.9, 216) for t = -273.15 °C -->
      <!-- Gas A (blue): t=0 -> y=99.3, t=120 (x=536) -> y=48 -->
      <line x1="83.9" y1="216" x2="398" y2="99.3" stroke="#0284c7" stroke-width="2.3" stroke-dasharray="6 4"/>
      <line x1="398" y1="99.3" x2="536" y2="48" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <text x="544" y="52" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Gas A</text>

      <!-- Gas B (emerald): t=0 -> y=131.2, t=120 (x=536) -> y=94 -->
      <line x1="83.9" y1="216" x2="398" y2="131.2" stroke="#059669" stroke-width="2.3" stroke-dasharray="6 4"/>
      <line x1="398" y1="131.2" x2="536" y2="94" stroke="#059669" stroke-width="2.6" stroke-linecap="round"/>
      <text x="544" y="98" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" fill="#059669">Gas B</text>

      <!-- Gas C (amber): t=0 -> y=163.2, t=120 (x=536) -> y=140 -->
      <line x1="83.9" y1="216" x2="398" y2="163.2" stroke="#d97706" stroke-width="2.3" stroke-dasharray="6 4"/>
      <line x1="398" y1="163.2" x2="536" y2="140" stroke="#d97706" stroke-width="2.6" stroke-linecap="round"/>
      <text x="544" y="144" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" fill="#d97706">Gas C</text>

      <!-- Glowing Absolute Zero marker -->
      <circle cx="83.9" cy="216" r="9" fill="#dc2626" opacity="0.18"/>
      <circle cx="83.9" cy="216" r="4.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>

      <!-- Callout pill for Absolute Zero -->
      <line x1="83.9" y1="226" x2="83.9" y2="246" stroke="#dc2626" stroke-width="1.3"/>
      <rect x="18" y="246" width="212" height="26" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.2"/>
      <text x="124" y="263" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#b91c1c">Absolute Zero (−273.15 °C = 0 K)</text>
    </svg>`,
  },

  fig_10_2_anomalous_water: {
    caption:
      '<strong>Figure 10.2 (NCERT):</strong> (a) Density of water peaks sharply at 4 °C (ρ<sub>max</sub> = 1.000 g cm⁻³ = 1000 kg m⁻³), causing anomalous contraction between 0 °C and 4 °C. (b) Thermal stratification in a frozen winter lake: denser 4 °C water sinks beneath the insulating 0 °C ice sheet, allowing aquatic life to survive.',
    svg: `<svg class="w-full max-w-[680px] mx-auto h-auto block" viewBox="0 0 680 282" role="img" aria-label="Two-panel diagram: (a) Water density peaking at 4 degrees Celsius, (b) Frozen winter lake thermal stratification showing 0 degree ice on top and 4 degree water with fish at bottom">
      <defs>
        <linearGradient id="d10-lake-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="35%" stop-color="#38bdf8"/>
          <stop offset="70%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
        <linearGradient id="d10-ice-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f0f9ff"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>

      <!-- PANEL (a): Density vs Temperature -->
      <rect x="12" y="12" width="320" height="258" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="172" y="34" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Density (ρ) vs. Temperature</text>

      <!-- Highlighted anomalous contraction band 0 -> 4 °C -->
      <rect x="68" y="64" width="88" height="150" fill="#fef3c7" opacity="0.5"/>
      <text x="112" y="79" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#92400e">Contracts</text>
      <text x="112" y="90" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" fill="#92400e">(0 → 4 °C)</text>

      <!-- Zero-overhang axes strictly from O(68, 214) -->
      <line x1="68" y1="214" x2="306" y2="214" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="306,210 315,214 306,218" class="d8-ink-f"/>
      <line x1="68" y1="214" x2="68" y2="62" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="64,62 68,53 72,62" class="d8-ink-f"/>

      <text x="61" y="226" text-anchor="end" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">0</text>
      <text x="312" y="232" text-anchor="end" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">t (°C)</text>
      <text x="58" y="61" text-anchor="end" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">ρ</text>

      <!-- Vertical guide at 4 °C (x = 156) -->
      <line x1="156" y1="108" x2="156" y2="214" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="156" y="230" text-anchor="middle" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#059669">4 °C</text>
      <text x="284" y="230" text-anchor="middle" font-size="9.5" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">10</text>

      <!-- Horizontal dashed guide to max rho -->
      <line x1="68" y1="108" x2="156" y2="108" stroke="#059669" stroke-width="1.1" stroke-dasharray="3 3"/>
      <text x="62" y="112" text-anchor="end" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#059669">1.000</text>

      <!-- Smooth Density Curve peaking strictly at (156, 108) -->
      <path d="M 68 138 Q 112 108 156 108 Q 222 108 286 184" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>

      <!-- Peak dot + pill -->
      <circle cx="156" cy="108" r="8" fill="#059669" opacity="0.2"/>
      <circle cx="156" cy="108" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>
      <rect x="172" y="76" width="144" height="24" rx="7" fill="#ecfdf5" stroke="#34d399" stroke-width="1.1"/>
      <text x="244" y="92" text-anchor="middle" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#047857">Max ρ = 1.000 g cm⁻³</text>

      <text x="172" y="254" text-anchor="middle" font-size="9.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Expands normally above 4 °C (ρ decreases)</text>

      <!-- PANEL (b): Frozen Lake Thermal Stratification -->
      <rect x="348" y="12" width="320" height="258" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="508" y="34" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) Frozen Lake Stratification</text>

      <!-- Sub-zero winter air -->
      <rect x="372" y="48" width="272" height="32" rx="6" fill="#e2e8f0" opacity="0.65"/>
      <text x="508" y="68" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#334155">Cold Winter Air (−10 °C)</text>

      <!-- Ice Layer floating at top -->
      <rect x="372" y="80" width="272" height="30" fill="url(#d10-ice-grad)" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="508" y="99" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Ice Layer (0 °C · Insulates water below)</text>

      <!-- Stratified liquid water layers -->
      <rect x="372" y="110" width="272" height="122" fill="url(#d10-lake-grad)"/>
      <line x1="372" y1="140" x2="644" y2="140" stroke="#ffffff" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.55"/>
      <line x1="372" y1="170" x2="644" y2="170" stroke="#ffffff" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.55"/>
      <line x1="372" y1="200" x2="644" y2="200" stroke="#ffffff" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.55"/>

      <!-- Layer labels -->
      <text x="508" y="129" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#0c4a6e">1 °C</text>
      <text x="508" y="159" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#e0f2fe">2 °C</text>
      <text x="508" y="189" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#e0f2fe">3 °C</text>
      <text x="546" y="219" text-anchor="middle" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">4 °C (Densest)</text>

      <!-- Minimal clean fish silhouettes in bottom 4 °C layer -->
      <g fill="#fbbf24">
        <ellipse cx="424" cy="216" rx="12" ry="5.5"/>
        <polygon points="413,216 404,210 404,222"/>
        <circle cx="431" cy="214.5" r="1.2" fill="#0f172a"/>
      </g>
      <g fill="#fb923c">
        <ellipse cx="468" cy="218" rx="9" ry="4.2"/>
        <polygon points="476,218 483,213 483,223"/>
        <circle cx="462.5" cy="217" r="1" fill="#0f172a"/>
      </g>

      <!-- Lake bed -->
      <path d="M 372 232 L 644 232 L 644 244 Q 508 248 372 244 Z" fill="#64748b"/>
      <text x="508" y="259" text-anchor="middle" font-size="9.1" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Aquatic life survives safely in liquid water at 4 °C</text>
    </svg>`,
  },

  fig_10_3_heating_curve: {
    caption:
      '<strong>Figure 10.3 (NCERT):</strong> Heating and phase-change curve for 1 kg of pure water from −20 °C to 120 °C at 1 atm. The boiling plateau (L<sub>v</sub> = 22.6 × 10⁵ J kg⁻¹) is approximately 6.8× wider than the melting plateau (L<sub>f</sub> = 3.33 × 10⁵ J kg⁻¹), and ice warms steeper than liquid water because s<sub>ice</sub> &lt; s<sub>water</sub>.',
    svg: `<svg class="w-full max-w-[660px] mx-auto h-auto block" viewBox="0 0 660 302" role="img" aria-label="Proportional 5-segment heating and phase change curve of water from minus 20 to 120 degrees Celsius with melting and boiling plateaus">
      <!-- Title -->
      <text x="330" y="22" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Heating &amp; Phase-Change Curve of Water (T vs. Heat Q, 1 atm)</text>

      <!-- Horizontal dashed guide lines at 0 °C (y=211) and 100 °C (y=79) -->
      <line x1="68" y1="211" x2="612" y2="211" stroke="#0284c7" stroke-width="1" stroke-dasharray="4 4" opacity="0.32"/>
      <line x1="68" y1="79" x2="612" y2="79" stroke="#e11d48" stroke-width="1" stroke-dasharray="4 4" opacity="0.32"/>

      <!-- Zero-overhang axes strictly from (68, 240) -->
      <line x1="68" y1="240" x2="616" y2="240" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="616,235.5 626,240 616,244.5" class="d8-ink-f"/>
      <line x1="68" y1="240" x2="68" y2="42" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="63.5,42 68,32 72.5,42" class="d8-ink-f"/>

      <!-- Axis Labels -->
      <text x="342" y="286" text-anchor="middle" font-size="11" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Heat Supplied Q (proportional scale →)</text>
      <text x="18" y="142" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 18 142)">Temperature T (°C)</text>

      <!-- Y-axis Ticks: -20 (238), 0 (211), 50 (145), 100 (79), 120 (52) -->
      <g font-size="9.5" font-weight="600" font-family="JetBrains Mono, monospace" text-anchor="end">
        <line x1="64" y1="238" x2="68" y2="238" class="d8-ink-s" stroke-width="1.2"/>
        <text x="60" y="241" class="d8-ink-f">−20</text>
        <line x1="64" y1="211" x2="68" y2="211" stroke="#0284c7" stroke-width="1.3"/>
        <text x="60" y="214" fill="#0284c7">0</text>
        <line x1="64" y1="145" x2="68" y2="145" class="d8-ink-s" stroke-width="1.2"/>
        <text x="60" y="148" class="d8-ink-f">50</text>
        <line x1="64" y1="79" x2="68" y2="79" stroke="#e11d48" stroke-width="1.3"/>
        <text x="60" y="82" fill="#e11d48">100</text>
        <line x1="64" y1="52" x2="68" y2="52" class="d8-ink-s" stroke-width="1.2"/>
        <text x="60" y="55" class="d8-ink-f">120</text>
      </g>

      <!-- Subtle vertical drop lines marking plateau boundaries -->
      <line x1="80" y1="211" x2="80" y2="240" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
      <line x1="136" y1="211" x2="136" y2="240" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
      <line x1="206" y1="79" x2="206" y2="240" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
      <line x1="586" y1="79" x2="586" y2="240" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>

      <!-- 5-Segment Proportional Heating Curve -->
      <!-- 1. Ice warming: (68,238) -> (80,211) [dx=12, steep slope] -->
      <line x1="68" y1="238" x2="80" y2="211" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
      <!-- 2. Melting plateau: (80,211) -> (136,211) [dx=56] -->
      <line x1="80" y1="211" x2="136" y2="211" stroke="#0d9488" stroke-width="3.6" stroke-linecap="round"/>
      <!-- 3. Liquid warming: (136,211) -> (206,79) [dx=70, gentler than ice] -->
      <line x1="136" y1="211" x2="206" y2="79" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      <!-- 4. Boiling plateau: (206,79) -> (586,79) [dx=380 ≈ 6.79 × 56!] -->
      <line x1="206" y1="79" x2="586" y2="79" stroke="#d97706" stroke-width="3.6" stroke-linecap="round"/>
      <!-- 5. Steam warming: (586,79) -> (600,52) [dx=14] -->
      <line x1="586" y1="79" x2="600" y2="52" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Glowing transition vertex markers -->
      <circle cx="80" cy="211" r="4" fill="#0d9488" stroke="#ffffff" stroke-width="1.3"/>
      <circle cx="136" cy="211" r="4" fill="#0d9488" stroke="#ffffff" stroke-width="1.3"/>
      <circle cx="206" cy="79" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.3"/>
      <circle cx="586" cy="79" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.3"/>

      <!-- Clean Non-Overlapping Labels with Proper SVG Subscripts -->
      <text x="88" y="232" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Ice</text>

      <!-- Melting plateau label cleanly below -->
      <text x="108" y="257" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" fill="#0d9488">Q = mL<tspan baselineShift="sub" fontSize="7.4">f</tspan></text>
      <text x="108" y="198" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#0d9488">Ice + Water (0 °C)</text>

      <!-- Liquid warming label rotated neatly beside segment -->
      <text x="163" y="146" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7" transform="rotate(-62 163 146)">Liquid Water</text>

      <!-- Boiling plateau label cleanly above + width comparison bracket below -->
      <text x="396" y="66" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#d97706">Water + Steam (100 °C): Q = mL<tspan baselineShift="sub" fontSize="8">v</tspan></text>
      <line x1="210" y1="252" x2="582" y2="252" stroke="#d97706" stroke-width="1.4"/>
      <line x1="210" y1="247" x2="210" y2="257" stroke="#d97706" stroke-width="1.4"/>
      <line x1="582" y1="247" x2="582" y2="257" stroke="#d97706" stroke-width="1.4"/>
      <text x="396" y="266" text-anchor="middle" font-size="9.3" font-weight="700" font-family="Inter, sans-serif" fill="#d97706">Boiling plateau (~6.8× wider than melting)</text>

      <!-- Steam label cleanly left of top-right rise -->
      <text x="582" y="51" text-anchor="end" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">Steam</text>
    </svg>`,
  },

  fig_10_4_phase_diagram: {
    caption:
      '<strong>Figure 10.4 (NCERT):</strong> Schematic P–T phase diagram of water (not to linear pressure scale). Notice that the fusion curve slopes slightly leftward (negative slope), showing that higher pressure lowers the melting point of ice (regelation). All three curves meet at the unique Triple Point (0.01 °C, 0.006 atm).',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 302" role="img" aria-label="Phase diagram of water plotting pressure vs temperature with solid, liquid, vapour regions, negative-slope fusion curve, vaporization curve, sublimation curve, and triple point">
      <!-- Title -->
      <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Phase Diagram of Water (Pressure P vs. Temperature T)</text>

      <!-- Shaded Phase Regions (strictly bounded inside axes x:74..588, y:44..248) -->
      <!-- SOLID (Ice) region -->
      <path d="M 74 44 L 218 44 Q 236 118 258 198 Q 168 224 84 248 L 74 248 Z" fill="#bae6fd" opacity="0.32"/>
      <!-- LIQUID (Water) region -->
      <path d="M 218 44 L 560 44 Q 512 88 468 118 Q 372 172 258 198 Q 236 118 218 44 Z" fill="#38bdf8" opacity="0.22"/>
      <!-- VAPOUR (Steam) region -->
      <path d="M 84 248 Q 168 224 258 198 Q 372 172 468 118 Q 512 88 560 44 L 588 44 L 588 248 Z" fill="#fed7aa" opacity="0.28"/>

      <!-- Zero-overhang axes strictly from O(74, 248) -->
      <line x1="74" y1="248" x2="594" y2="248" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="594,243.5 604,248 594,252.5" class="d8-ink-f"/>
      <line x1="74" y1="248" x2="74" y2="42" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="69.5,42 74,32 78.5,42" class="d8-ink-f"/>

      <!-- Axis Titles -->
      <text x="336" y="288" text-anchor="middle" font-size="11" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Temperature T (°C) →</text>
      <text x="20" y="148" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 20 148)">Pressure P (atm)</text>

      <!-- Horizontal 1 atm reference line (y = 118) -->
      <line x1="74" y1="118" x2="578" y2="118" stroke="#475569" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.65"/>
      <text x="68" y="122" text-anchor="end" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">1.0</text>
      <text x="68" y="201" text-anchor="end" font-size="8.6" font-weight="700" font-family="JetBrains Mono, monospace" fill="#dc2626">0.006</text>

      <!-- Vertical drops for Normal M.P. (0 °C at x=236) and Normal B.P. (100 °C at x=468) -->
      <line x1="236" y1="118" x2="236" y2="248" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.55"/>
      <line x1="468" y1="118" x2="468" y2="248" stroke="#ea580c" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.55"/>
      <line x1="258" y1="198" x2="258" y2="248" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.55"/>
      <line x1="74" y1="198" x2="258" y2="198" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/>

      <!-- X-axis Temperature Ticks -->
      <text x="233" y="263" text-anchor="end" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0284c7">0 °C</text>
      <text x="266" y="263" text-anchor="start" font-size="8.6" font-weight="700" font-family="JetBrains Mono, monospace" fill="#dc2626">0.01 °C</text>
      <text x="468" y="263" text-anchor="middle" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#ea580c">100 °C</text>

      <!-- Three Equilibrium Phase Boundary Curves -->
      <!-- Sublimation curve -->
      <path d="M 84 248 Q 168 224 258 198" fill="none" stroke="#6366f1" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Fusion curve (NEGATIVE slope — tilts leftward!) -->
      <path d="M 258 198 Q 236 118 218 44" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Vaporisation curve -->
      <path d="M 258 198 Q 372 172 468 118 Q 512 88 560 44" fill="none" stroke="#ea580c" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Region Labels -->
      <text x="148" y="138" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1" opacity="0.9">SOLID</text>
      <text x="148" y="153" text-anchor="middle" font-size="10" font-weight="600" font-family="Inter, sans-serif" fill="#0369a1">(Ice)</text>

      <text x="352" y="96" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7" opacity="0.9">LIQUID</text>
      <text x="352" y="111" text-anchor="middle" font-size="10" font-weight="600" font-family="Inter, sans-serif" fill="#0284c7">(Water)</text>

      <text x="488" y="210" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" fill="#c2410c" opacity="0.9">VAPOUR</text>
      <text x="488" y="225" text-anchor="middle" font-size="10" font-weight="600" font-family="Inter, sans-serif" fill="#c2410c">(Steam)</text>

      <!-- Curve Name Labels -->
      <text x="150" y="222" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#4f46e5" transform="rotate(-16 150 222)">Sublimation curve</text>
      <text x="404" y="162" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#c2410c" transform="rotate(-25 404 162)">Vaporisation curve</text>

      <!-- Normal M.P. & B.P. Markers at 1 atm -->
      <circle cx="236" cy="118" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>
      <text x="246" y="112" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Normal M.P.</text>

      <circle cx="468" cy="118" r="4.2" fill="#ea580c" stroke="#ffffff" stroke-width="1.3"/>
      <text x="478" y="112" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#c2410c">Normal B.P.</text>

      <!-- Glowing Triple Point Marker -->
      <circle cx="258" cy="198" r="8.5" fill="#dc2626" opacity="0.2"/>
      <circle cx="258" cy="198" r="4.6" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
      <rect x="272" y="190" width="122" height="22" rx="6" fill="#fef2f2" stroke="#f87171" stroke-width="1"/>
      <text x="333" y="204" text-anchor="middle" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" fill="#b91c1c">Triple Point (0.01 °C)</text>

      <!-- Negative-slope Regelation Callout pointing to Fusion Curve -->
      <line x1="210" y1="68" x2="223" y2="75" stroke="#0284c7" stroke-width="1.2"/>
      <rect x="84" y="49" width="126" height="36" rx="7" fill="#eff6ff" stroke="#60a5fa" stroke-width="1"/>
      <text x="147" y="64" text-anchor="middle" font-size="8.3" font-weight="800" font-family="Inter, sans-serif" fill="#1d4ed8">Negative slope →</text>
      <text x="147" y="76" text-anchor="middle" font-size="8" font-weight="600" font-family="Inter, sans-serif" fill="#1e40af">↑P lowers M.P. (Regelation)</text>
    </svg>`,
  },

  fig_10_5_composite_slab: {
    caption:
      '<strong>Figure 10.5 (NCERT):</strong> Steady-state heat conduction across two slabs in series (K<sub>1</sub> &gt; K<sub>2</sub>). Equal heat current H passes through both slabs, producing a gentler temperature drop across the better conductor (K<sub>1</sub>) and a steeper drop across the poorer conductor (K<sub>2</sub>).',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 318" role="img" aria-label="Two slabs in series conducting heat current H from T1 to T2 with interface T and aligned piecewise-linear T vs x graph showing gentler slope in K1 and steeper slope in K2">
      <defs>
        <marker id="d10-f5-arr" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0,0 7,2.5 0,5" fill="#dc2626"/>
        </marker>
        <linearGradient id="d10-f5-s1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fda4af" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#fcd34d" stop-opacity="0.72"/>
        </linearGradient>
        <linearGradient id="d10-f5-s2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fcd34d" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.85"/>
        </linearGradient>
      </defs>

      <!-- Title -->
      <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Composite Slab Conduction in Series &amp; T(x) Profile</text>

      <!-- TOP PANEL: Joined Slabs (x:96..544, interface at x=316) -->
      <rect x="76" y="48" width="20" height="78" rx="4" fill="#ef4444"/>
      <text x="68" y="92" text-anchor="end" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">T<tspan baselineShift="sub" fontSize="8">1</tspan></text>

      <rect x="96" y="48" width="220" height="78" fill="url(#d10-f5-s1)" stroke="#475569" stroke-width="1.5"/>
      <text x="206" y="70" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Inter, sans-serif" fill="#7c2d12">Slab 1 (K<tspan baselineShift="sub" fontSize="8">1</tspan>, L<tspan baselineShift="sub" fontSize="8">1</tspan>) — Better Conductor</text>

      <rect x="316" y="48" width="228" height="78" fill="url(#d10-f5-s2)" stroke="#475569" stroke-width="1.5"/>
      <text x="430" y="70" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Inter, sans-serif" fill="#0c4a6e">Slab 2 (K<tspan baselineShift="sub" fontSize="8">2</tspan>, L<tspan baselineShift="sub" fontSize="8">2</tspan>) — Poorer Conductor</text>

      <rect x="544" y="48" width="20" height="78" rx="4" fill="#0284c7"/>
      <text x="572" y="92" text-anchor="start" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">T<tspan baselineShift="sub" fontSize="8">2</tspan></text>

      <!-- Heat current arrows H -->
      <line x1="138" y1="98" x2="274" y2="98" stroke="#dc2626" stroke-width="2.5" marker-end="url(#d10-f5-arr)"/>
      <text x="206" y="92" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#991b1b">Heat Current H</text>
      <line x1="362" y1="98" x2="498" y2="98" stroke="#dc2626" stroke-width="2.5" marker-end="url(#d10-f5-arr)"/>
      <text x="430" y="92" text-anchor="middle" font-size="9.5" font-weight="800" font-family="Inter, sans-serif" fill="#991b1b">Same H</text>

      <!-- Interface dashed vertical line down through graph -->
      <line x1="316" y1="40" x2="316" y2="282" stroke="#4f46e5" stroke-width="1.6" stroke-dasharray="5 4"/>
      <text x="316" y="142" text-anchor="middle" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" fill="#4f46e5">Interface Temp T</text>

      <!-- BOTTOM PANEL: Aligned Piecewise-Linear Temperature Profile T(x) -->
      <!-- Zero-overhang axes strictly from (96, 282) -->
      <line x1="96" y1="282" x2="562" y2="282" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="562,278 571,282 562,286" class="d8-ink-f"/>
      <line x1="96" y1="282" x2="96" y2="156" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="92,156 96,147 100,156" class="d8-ink-f"/>

      <text x="86" y="158" text-anchor="end" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">T(x)</text>
      <text x="576" y="286" text-anchor="start" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">x</text>

      <!-- Piecewise T(x): (96, 172) -> (316, 202) [gentle] -> (544, 272) [steep] -->
      <line x1="96" y1="172" x2="316" y2="202" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="316" y1="202" x2="544" y2="272" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Guide ticks for T1, T, T2 -->
      <line x1="96" y1="202" x2="316" y2="202" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>
      <text x="88" y="176" text-anchor="end" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#dc2626">T<tspan baselineShift="sub" fontSize="7.4">1</tspan></text>
      <text x="88" y="206" text-anchor="end" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#4f46e5">T</text>
      <text x="88" y="276" text-anchor="end" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">T<tspan baselineShift="sub" fontSize="7.4">2</tspan></text>

      <!-- Vertex dots -->
      <circle cx="96" cy="172" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>
      <circle cx="316" cy="202" r="4.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="544" cy="272" r="4" fill="#0284c7" stroke="#ffffff" stroke-width="1.3"/>

      <!-- Slope annotations -->
      <text x="206" y="176" text-anchor="middle" font-size="8.9" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Gentle slope (high K<tspan baselineShift="sub" fontSize="7">1</tspan>)</text>
      <text x="444" y="226" text-anchor="middle" font-size="8.9" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Steeper slope (low K<tspan baselineShift="sub" fontSize="7">2</tspan>)</text>

      <!-- Bottom dimension caption -->
      <text x="206" y="298" text-anchor="middle" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">← L<tspan baselineShift="sub" fontSize="7.2">1</tspan> →</text>
      <text x="430" y="298" text-anchor="middle" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace" class="d8-ink-f">← L<tspan baselineShift="sub" fontSize="7.2">2</tspan> →</text>
    </svg>`,
  },

  fig_10_6_blackbody_planck: {
    caption:
      '<strong>Figure 10.6 (NCERT):</strong> Exact Planck blackbody spectral intensity curves for 6000 K, 5000 K, and 4000 K (strictly non-crossing). As temperature increases, peak intensity rises steeply and λ<sub>m</sub> shifts leftward along the dashed Wien locus (λ<sub>m</sub>T = b).',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 286" role="img" aria-label="Exact non-crossing Planck blackbody radiation spectra for 6000 K, 5000 K, and 4000 K with visible band and dashed Wien displacement locus">
      <defs>
        <linearGradient id="d10-f6-vis" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.24"/>
          <stop offset="28%" stop-color="#3b82f6" stop-opacity="0.24"/>
          <stop offset="56%" stop-color="#10b981" stop-opacity="0.24"/>
          <stop offset="80%" stop-color="#eab308" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0.24"/>
        </linearGradient>
      </defs>

      <!-- Title -->
      <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Blackbody Radiation Spectra &amp; Wien's Displacement Locus</text>

      <!-- Visible VIBGYOR Band (400–700 nm -> x: 142.5..227.2) -->
      <rect x="142.5" y="44" width="84.7" height="190" fill="url(#d10-f6-vis)"/>
      <text x="184.8" y="57" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">VIS</text>

      <!-- Zero-overhang axes strictly from (72, 234) -->
      <line x1="72" y1="234" x2="602" y2="234" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="602,229.5 612,234 602,238.5" class="d8-ink-f"/>
      <line x1="72" y1="234" x2="72" y2="42" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="67.5,42 72,32 76.5,42" class="d8-ink-f"/>

      <!-- Axis Labels -->
      <text x="342" y="272" text-anchor="middle" font-size="10.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Wavelength λ (nm) →</text>
      <text x="20" y="140" text-anchor="middle" font-size="10.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 20 140)">Spectral Intensity E<tspan baselineShift="sub" fontSize="7.6">λ</tspan></text>

      <!-- X-axis ticks: 400 (142.5), 700 (227.2), 1000 (311.8), 1500 (452.9), 2000 (594) -->
      <g font-size="9.2" font-weight="600" font-family="JetBrains Mono, monospace" text-anchor="middle" class="d8-ink-f">
        <line x1="142.5" y1="234" x2="142.5" y2="239" class="d8-ink-s" stroke-width="1.2"/>
        <text x="142.5" y="251">400</text>
        <line x1="227.2" y1="234" x2="227.2" y2="239" class="d8-ink-s" stroke-width="1.2"/>
        <text x="227.2" y="251">700</text>
        <line x1="311.8" y1="234" x2="311.8" y2="239" class="d8-ink-s" stroke-width="1.2"/>
        <text x="311.8" y="251">1000</text>
        <line x1="452.9" y1="234" x2="452.9" y2="239" class="d8-ink-s" stroke-width="1.2"/>
        <text x="452.9" y="251">1500</text>
        <line x1="594" y1="234" x2="594" y2="239" class="d8-ink-s" stroke-width="1.2"/>
        <text x="594" y="251">2000</text>
      </g>

      <!-- Exact Planck Curves (strictly non-crossing!) -->
      <!-- 6000 K (royal blue) -->
      <path d="M 72.0,233.0 L 79.1,229.6 L 86.1,221.6 L 93.2,207.9 L 100.2,189.3 L 107.3,167.6 L 114.3,145.1 L 121.4,123.8 L 128.4,105.0 L 135.5,89.7 L 142.5,78.0 L 149.6,69.9 L 156.6,65.1 L 163.7,63.1 L 170.8,63.5 L 177.8,65.8 L 184.9,69.5 L 191.9,74.4 L 199.0,80.0 L 206.0,86.2 L 213.1,92.7 L 220.1,99.4 L 227.2,106.1 L 234.2,112.7 L 241.3,119.2 L 248.4,125.4 L 255.4,131.5 L 262.5,137.2 L 269.5,142.8 L 276.6,148.0 L 283.6,152.9 L 290.7,157.6 L 297.7,162.0 L 304.8,166.2 L 311.8,170.1 L 318.9,173.7 L 325.9,177.1 L 333.0,180.4 L 340.1,183.4 L 347.1,186.2 L 354.2,188.9 L 361.2,191.4 L 368.3,193.7 L 375.3,195.9 L 382.4,197.9 L 389.4,199.9 L 396.5,201.7 L 403.5,203.4 L 410.6,204.9 L 417.6,206.4 L 424.7,207.8 L 431.8,209.2 L 438.8,210.4 L 445.9,211.6 L 452.9,212.7 L 460.0,213.7 L 467.0,214.7 L 474.1,215.6 L 481.1,216.5 L 488.2,217.3 L 495.2,218.0 L 502.3,218.8 L 509.4,219.5 L 516.4,220.1 L 523.5,220.7 L 530.5,221.3 L 537.6,221.9 L 544.6,222.4 L 551.7,222.9 L 558.7,223.4 L 565.8,223.8 L 572.8,224.2 L 579.9,224.6 L 586.9,225.0 L 594.0,225.4" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>

      <!-- 5000 K (amber) -->
      <path d="M 72.0,234.0 L 79.1,233.7 L 86.1,232.9 L 93.2,230.9 L 100.2,227.4 L 107.3,222.4 L 114.3,216.0 L 121.4,208.8 L 128.4,201.3 L 135.5,193.9 L 142.5,187.1 L 149.6,181.0 L 156.6,176.0 L 163.7,172.0 L 170.8,169.0 L 177.8,166.9 L 184.9,165.7 L 191.9,165.3 L 199.0,165.5 L 206.0,166.2 L 213.1,167.3 L 220.1,168.8 L 227.2,170.6 L 234.2,172.5 L 241.3,174.6 L 248.4,176.8 L 255.4,179.0 L 262.5,181.2 L 269.5,183.5 L 276.6,185.7 L 283.6,187.8 L 290.7,190.0 L 297.7,192.0 L 304.8,194.0 L 311.8,195.9 L 318.9,197.7 L 325.9,199.4 L 333.0,201.1 L 340.1,202.7 L 347.1,204.2 L 354.2,205.6 L 361.2,207.0 L 368.3,208.3 L 375.3,209.5 L 382.4,210.7 L 389.4,211.8 L 396.5,212.9 L 403.5,213.9 L 410.6,214.8 L 417.6,215.7 L 424.7,216.5 L 431.8,217.3 L 438.8,218.1 L 445.9,218.8 L 452.9,219.5 L 460.0,220.2 L 467.0,220.8 L 474.1,221.3 L 481.1,221.9 L 488.2,222.4 L 495.2,222.9 L 502.3,223.4 L 509.4,223.8 L 516.4,224.3 L 523.5,224.7 L 530.5,225.1 L 537.6,225.4 L 544.6,225.8 L 551.7,226.1 L 558.7,226.4 L 565.8,226.7 L 572.8,227.0 L 579.9,227.3 L 586.9,227.5 L 594.0,227.8" fill="none" stroke="#d97706" stroke-width="2.6" stroke-linecap="round"/>

      <!-- 4000 K (crimson) -->
      <path d="M 72.0,234.0 L 79.1,234.0 L 86.1,234.0 L 93.2,233.9 L 100.2,233.6 L 107.3,233.2 L 114.3,232.4 L 121.4,231.2 L 128.4,229.8 L 135.5,228.1 L 142.5,226.2 L 149.6,224.3 L 156.6,222.3 L 163.7,220.4 L 170.8,218.6 L 177.8,217.0 L 184.9,215.6 L 191.9,214.4 L 199.0,213.5 L 206.0,212.7 L 213.1,212.1 L 220.1,211.8 L 227.2,211.5 L 234.2,211.5 L 241.3,211.5 L 248.4,211.7 L 255.4,212.0 L 262.5,212.3 L 269.5,212.8 L 276.6,213.2 L 283.6,213.7 L 290.7,214.3 L 297.7,214.8 L 304.8,215.4 L 311.8,216.0 L 318.9,216.6 L 325.9,217.2 L 333.0,217.7 L 340.1,218.3 L 347.1,218.9 L 354.2,219.4 L 361.2,220.0 L 368.3,220.5 L 375.3,221.0 L 382.4,221.5 L 389.4,222.0 L 396.5,222.4 L 403.5,222.9 L 410.6,223.3 L 417.6,223.7 L 424.7,224.1 L 431.8,224.5 L 438.8,224.9 L 445.9,225.2 L 452.9,225.6 L 460.0,225.9 L 467.0,226.2 L 474.1,226.5 L 481.1,226.8 L 488.2,227.1 L 495.2,227.3 L 502.3,227.6 L 509.4,227.8 L 516.4,228.1 L 523.5,228.3 L 530.5,228.5 L 537.6,228.7 L 544.6,228.9 L 551.7,229.1 L 558.7,229.3 L 565.8,229.4 L 572.8,229.6 L 579.9,229.7 L 586.9,229.9 L 594.0,230.0" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Dashed Wien Displacement Locus connecting exact true peaks -->
      <path d="M 165.9,63.0 L 168.3,76.8 L 170.6,89.7 L 173.1,101.7 L 175.7,112.9 L 178.3,123.3 L 181.1,133.0 L 183.9,142.0 L 186.9,150.4 L 190.0,158.1 L 193.2,165.3 L 196.5,171.9 L 200.0,178.0 L 203.6,183.6 L 207.4,188.7 L 211.4,193.4 L 215.5,197.7 L 219.8,201.7 L 224.4,205.3 L 229.1,208.5 L 234.1,211.5 L 239.3,214.2 L 244.8,216.6" fill="none" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="4 3"/>

      <!-- Glowing True Peak Dots -->
      <circle cx="165.9" cy="63.0" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="193.2" cy="165.3" r="4.3" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="234.1" cy="211.5" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>

      <!-- Clean Non-Overlapping Labels -->
      <text x="242" y="64" font-size="10" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">6000 K (λ<tspan baselineShift="sub" fontSize="7.6">m</tspan> = 483 nm)</text>
      <text x="268" y="138" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">5000 K (λ<tspan baselineShift="sub" fontSize="7.4">m</tspan> = 580 nm)</text>
      <text x="342" y="196" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">4000 K (λ<tspan baselineShift="sub" fontSize="7.4">m</tspan> = 724 nm)</text>

      <!-- Wien Locus annotation card -->
      <rect x="392" y="54" width="184" height="36" rx="8" fill="#eef2ff" stroke="#818cf8" stroke-width="1"/>
      <text x="484" y="69" text-anchor="middle" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#3730a3">Wien's Locus: λ<tspan baselineShift="sub" fontSize="7.2">m</tspan>T = b</text>
      <text x="484" y="82" text-anchor="middle" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#4338ca">Higher T → shorter λ<tspan baselineShift="sub" fontSize="6.6">m</tspan> &amp; taller peak</text>
    </svg>`,
  },

  fig_10_7_newtons_cooling: {
    caption:
      '<strong>Figure 10.7 (NCERT):</strong> Newton’s law of cooling — (a) Exponential temperature decay approaching the ambient asymptote T<sub>s</sub>; (b) Linearized plot of ln(T − T<sub>s</sub>) vs. time t yielding a straight line of negative slope −K.',
    svg: `<svg class="w-full max-w-[680px] mx-auto h-auto block" viewBox="0 0 680 284" role="img" aria-label="Two-panel Newton law of cooling diagram: (a) decaying exponential T vs t approaching Ts, (b) straight line ln(T minus Ts) vs t with slope minus K">
      <!-- PANEL (a): Cooling Curve T vs t -->
      <rect x="12" y="12" width="320" height="260" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="172" y="34" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Cooling Curve: T vs. Time t</text>

      <!-- Zero-overhang axes strictly from (62, 224) -->
      <line x1="62" y1="224" x2="306" y2="224" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="306,220 315,224 306,228" class="d8-ink-f"/>
      <line x1="62" y1="224" x2="62" y2="56" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="58,56 62,47 66,56" class="d8-ink-f"/>

      <text x="54" y="60" text-anchor="end" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">T</text>
      <text x="308" y="242" text-anchor="end" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Time t →</text>

      <!-- Ambient temperature asymptote Ts (y = 186) -->
      <line x1="62" y1="186" x2="300" y2="186" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="5 4"/>
      <text x="55" y="190" text-anchor="end" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">T<tspan baselineShift="sub" fontSize="7.2">s</tspan></text>
      <text x="296" y="178" text-anchor="end" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Asymptote T = T<tspan baselineShift="sub" fontSize="6.8">s</tspan></text>

      <!-- Exponential decay curve T(t) = 186 - 118 * exp(-t / 68) for t in 0..236 -->
      <path d="M 62,68 C 90,126 140,164 202,176 C 242,182 272,184 300,185" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
      <circle cx="62" cy="68" r="4.2" fill="#ea580c" stroke="#ffffff" stroke-width="1.3"/>
      <text x="55" y="72" text-anchor="end" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace" fill="#ea580c">T<tspan baselineShift="sub" fontSize="7.2">0</tspan></text>

      <text x="190" y="114" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#c2410c">Steep drop initially,</text>
      <text x="190" y="126" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#c2410c">slows as T → T<tspan baselineShift="sub" fontSize="7">s</tspan></text>
      <text x="172" y="258" text-anchor="middle" font-size="8.9" font-weight="600" font-family="JetBrains Mono, monospace" fill="#64748b">T(t) = T<tspan baselineShift="sub" fontSize="7">s</tspan> + (T<tspan baselineShift="sub" fontSize="7">0</tspan> − T<tspan baselineShift="sub" fontSize="7">s</tspan>) e⁻ᴷᵗ</text>

      <!-- PANEL (b): Verification Straight Line ln(T - Ts) vs t -->
      <rect x="348" y="12" width="320" height="260" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="508" y="34" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) Linearized Plot: ln(T − T<tspan baselineShift="sub" fontSize="8">s</tspan>) vs. t</text>

      <!-- Zero-overhang axes strictly from (408, 224) -->
      <line x1="408" y1="224" x2="642" y2="224" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="642,220 651,224 642,228" class="d8-ink-f"/>
      <line x1="408" y1="224" x2="408" y2="56" class="d8-ink-s" stroke-width="1.7"/>
      <polygon points="404,56 408,47 412,56" class="d8-ink-f"/>

      <text x="401" y="61" text-anchor="end" font-size="9" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">ln(T−T<tspan baselineShift="sub" fontSize="6.8">s</tspan>)</text>
      <text x="644" y="242" text-anchor="end" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Time t →</text>

      <!-- Straight line y = 78 + 0.56 * (x - 408) -->
      <line x1="408" y1="78" x2="634" y2="204.5" stroke="#4f46e5" stroke-width="3" stroke-linecap="round"/>
      <circle cx="408" cy="78" r="4.2" fill="#4f46e5" stroke="#ffffff" stroke-width="1.3"/>

      <!-- Y-intercept label -->
      <text x="418" y="75" font-size="8.6" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4f46e5">Intercept = ln(T<tspan baselineShift="sub" fontSize="6.6">0</tspan> − T<tspan baselineShift="sub" fontSize="6.6">s</tspan>)</text>

      <!-- Slope triangle (490, 123.9) -> (570, 123.9) -> (570, 168.7) -->
      <line x1="490" y1="123.9" x2="570" y2="123.9" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="3 3"/>
      <line x1="570" y1="123.9" x2="570" y2="168.7" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="530" y="117" text-anchor="middle" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#0d9488">Δt</text>
      <text x="577" y="149" text-anchor="start" font-size="8.6" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0d9488">Slope = −K</text>

      <text x="508" y="258" text-anchor="middle" font-size="8.9" font-weight="600" font-family="JetBrains Mono, monospace" fill="#64748b">ln(T − T<tspan baselineShift="sub" fontSize="7">s</tspan>) = −Kt + ln(T<tspan baselineShift="sub" fontSize="7">0</tspan> − T<tspan baselineShift="sub" fontSize="7">s</tspan>)</text>
    </svg>`,
  },
};

export function renderCh10DiagramHtml(id: keyof typeof CH10_THERMAL_DIAGRAMS): string {
  const entry = CH10_THERMAL_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch10ThermalDiagram: React.FC<{ id: keyof typeof CH10_THERMAL_DIAGRAMS }> = ({ id }) => {
  const html = renderCh10DiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
