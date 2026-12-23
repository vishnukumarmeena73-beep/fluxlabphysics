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
