import type { PhysicsEntry, PrebuiltDiagram } from './types';
import { renderCh10DiagramHtml } from '../components/Ch10ThermalDiagrams';
import { renderCh10ProblemDiagramHtml } from '../components/Ch10ProblemDiagrams';

export const CLASS11_CH10_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch10-thermal-matter';

export const CLASS11_CH10_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH10_ANOMALOUS_WATER: {
    caption:
      'Figure 10.1: Anomalous expansion of water between 0°C and 10°C — (a) Volume of 1 kg water hits a minimum at 4°C, (b) Density peaks at 1000 kg m⁻³ at 4°C, insulating 4°C aquatic life beneath surface ice.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Anomalous expansion of water graphs showing minimum volume and maximum density at 4 degrees Celsius">
        <defs>
          <marker id="xi11-c10-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Anomalous Expansion of Water (0°C – 10°C) &amp; Lake Survival</text>

        <!-- LEFT: Volume vs T (Minimum at 4°C) -->
        <rect x="18" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="50" width="224" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="144" y="65" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">MINIMUM VOLUME AT 4°C</text>

        <line x1="68" y1="218" x2="310" y2="218" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <line x1="68" y1="226" x2="68" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <text x="304" y="234" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">Temp (°C)</text>
        <text x="58" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">V</text>

        <!-- Vertical dashed line at 4°C (x=154) -->
        <line x1="154" y1="98" x2="154" y2="218" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="154" y="232" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">4°C</text>
        <text x="72" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">0</text>
        <text x="278" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">10</text>

        <!-- Curve V(T): falls from 0°C(68,162) to 4°C(154,186) then rises to 10°C(280,122) -->
        <path d="M 68 162 Q 112 186 154 186 Q 214 186 280 116" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
        <circle cx="154" cy="186" r="4.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4" />
        <text x="162" y="168" fill="#be123c" font-size="9" font-weight="800">Contracts (0→4°C)</text>
        <text x="174" y="250" text-anchor="middle" fill="#0369a1" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">V_min at 4°C (1.0000×10⁻³ m³/kg)</text>

        <!-- RIGHT: Density vs T (Maximum at 4°C) -->
        <rect x="348" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="50" width="234" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="479" y="65" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">PEAK DENSITY (1000 kg/m³) AT 4°C</text>

        <line x1="398" y1="218" x2="640" y2="218" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <line x1="398" y1="226" x2="398" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c10-ax)" />
        <text x="634" y="234" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">Temp (°C)</text>
        <text x="388" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">ρ</text>

        <line x1="484" y1="98" x2="484" y2="218" stroke="#4f46e5" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="484" y="232" text-anchor="middle" fill="#3730a3" font-size="9.8" font-weight="800">4°C</text>
        <text x="402" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">0</text>
        <text x="608" y="232" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">10</text>

        <!-- Curve rho(T): peaks at 4°C(484,116) -->
        <path d="M 398 136 Q 442 116 484 116 Q 544 116 610 178" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />
        <circle cx="484" cy="116" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
        <text x="530" y="106" fill="#065f46" font-size="9" font-weight="800">ρ_max = 1000</text>
        <text x="505" y="250" text-anchor="middle" fill="#3730a3" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">Top freezes (0°C) while bottom stays at 4°C</text>
      </svg>
    `,
  },

  XI11_CH10_COMPOSITE_CONDUCTION: {
    caption:
      'Figure 10.2: Steady-state series thermal conduction across two slabs — identical heat current H passes through both layers, with gentle temperature gradient in high-K Copper and steep gradient in low-K Glass.',
    svg: `
      <svg viewBox="0 0 680 272" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Composite thermal conduction slab in series with copper and steel layers showing steady heat current and piecewise temperature gradient">
        <defs>
          <marker id="xi11-c10-hc" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <linearGradient id="xi11-c10-grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fda4af" />
            <stop offset="100%" stop-color="#fed7aa" />
          </linearGradient>
          <linearGradient id="xi11-c10-grad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fed7aa" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
        </defs>

        <rect width="680" height="272" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Steady-State Series Composite Slab Conduction (H = ΔT / R_eq)</text>

        <!-- Slab Visual (Left-top) -->
        <rect x="26" y="46" width="628" height="210" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Hot Wall T1 -->
        <rect x="74" y="68" width="24" height="84" rx="4" fill="#ef4444" />
        <text x="86" y="168" text-anchor="middle" fill="#be123c" font-size="10.2" font-weight="800">T₁ (Hot)</text>

        <!-- Slab 1 (Copper / High K) -->
        <rect x="98" y="68" width="220" height="84" fill="url(#xi11-c10-grad1)" stroke="#334155" stroke-width="1.6" />
        <text x="208" y="92" text-anchor="middle" fill="#7c2d12" font-size="10.5" font-weight="800">Slab 1 (K₁, L₁)</text>
        <text x="208" y="138" text-anchor="middle" fill="#9a3412" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace">R_th1 = L₁/(K₁A)</text>

        <!-- Slab 2 (Lower K) -->
        <rect x="318" y="68" width="240" height="84" fill="url(#xi11-c10-grad2)" stroke="#334155" stroke-width="1.6" />
        <text x="438" y="92" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="800">Slab 2 (K₂, L₂)</text>
        <text x="438" y="138" text-anchor="middle" fill="#0369a1" font-size="9.2" font-weight="700" font-family="JetBrains Mono, monospace">R_th2 = L₂/(K₂A)</text>

        <!-- Interface Junction T_J line -->
        <line x1="318" y1="62" x2="318" y2="174" stroke="#4f46e5" stroke-width="2" stroke-dasharray="4 3" />
        <text x="318" y="188" text-anchor="middle" fill="#3730a3" font-size="10.2" font-weight="800">Junction T_J</text>

        <!-- Cold Wall T2 -->
        <rect x="558" y="68" width="24" height="84" rx="4" fill="#0284c7" />
        <text x="570" y="168" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="800">T₂ (Cold)</text>

        <!-- Heat Current H Arrow -->
        <line x1="138" y1="110" x2="278" y2="110" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-c10-hc)" />
        <text x="208" y="105" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="800">Heat Current H</text>
        <line x1="358" y1="110" x2="498" y2="110" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-c10-hc)" />
        <text x="428" y="105" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="800">Same H</text>

        <!-- Bottom Formula Strip -->
        <rect x="74" y="206" width="508" height="34" rx="8" fill="#eef2ff" stroke="#818cf8" />
        <text x="328" y="227" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">H = K₁A(T₁ − T_J)/L₁ = K₂A(T_J − T₂)/L₂   |   K_series = 2K₁K₂/(K₁ + K₂)</text>
      </svg>
    `,
  },

  XI11_CH10_BLACKBODY_WIEN: {
    caption:
      'Figure 10.3: Blackbody spectral emission curves — increasing absolute temperature T shifts peak emission wavelength λ_m sharply left (Wien’s Law λ_m T = b) while total emitted power rises steeply as T⁴ (Stefan’s Law).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Blackbody radiation spectral intensity versus wavelength curves for three temperatures showing Wien leftward peak shift">
        <defs>
          <marker id="xi11-c10-bax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
          <linearGradient id="xi11-c10-vis" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.28" />
            <stop offset="28%" stop-color="#2563eb" stop-opacity="0.28" />
            <stop offset="55%" stop-color="#10b981" stop-opacity="0.28" />
            <stop offset="80%" stop-color="#eab308" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0.28" />
          </linearGradient>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Blackbody Spectrum: Wien’s Displacement (λ_m T = b) &amp; Stefan’s T⁴ Law</text>

        <!-- Plot area x: 90..610, y: 48..224 -->
        <rect x="24" y="38" width="632" height="226" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <!-- Visible light band (~380-750nm) around x=188..288 -->
        <rect x="188" y="54" width="96" height="168" fill="url(#xi11-c10-vis)" />
        <text x="236" y="68" text-anchor="middle" fill="#312e81" font-size="8.8" font-weight="800">VISIBLE</text>

        <line x1="90" y1="222" x2="612" y2="222" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c10-bax)" />
        <line x1="90" y1="222" x2="90" y2="50" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c10-bax)" />
        <text x="618" y="226" fill="#0f172a" font-size="10.2" font-weight="700">λ (nm)</text>
        <text x="80" y="60" text-anchor="end" fill="#0f172a" font-size="10" font-weight="700">E_λ</text>

        <!-- Hot T3 = 6000K curve (peaking ~480nm blue-green) -->
        <path d="M 104 220 C 145 212, 182 78, 224 78 C 276 78, 344 198, 594 218" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
        <circle cx="224" cy="78" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.3" />
        <line x1="224" y1="78" x2="224" y2="222" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="224" y="236" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="800">λ_m3</text>
        <rect x="292" y="72" width="144" height="20" rx="6" fill="#eff6ff" stroke="#60a5fa" />
        <text x="364" y="86" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="800">T₃ = 6000 K (Solar White)</text>

        <!-- Medium T2 = 4500K curve (peaking ~645nm red-orange) -->
        <path d="M 118 220 C 168 214, 214 134, 272 134 C 334 134, 412 204, 594 219" fill="none" stroke="#d97706" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="272" cy="134" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.3" />
        <line x1="272" y1="134" x2="272" y2="222" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="272" y="236" text-anchor="middle" fill="#b45309" font-size="9" font-weight="800">λ_m2</text>
        <text x="382" y="138" fill="#b45309" font-size="9.4" font-weight="800">T₂ = 4500 K (Orange)</text>

        <!-- Cooler T1 = 3000K curve (peaking ~966nm IR) -->
        <path d="M 140 220 C 218 218, 286 174, 348 174 C 414 174, 488 210, 594 220" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="348" cy="174" r="4" fill="#e11d48" stroke="#ffffff" stroke-width="1.3" />
        <line x1="348" y1="174" x2="348" y2="222" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="348" y="236" text-anchor="middle" fill="#be123c" font-size="9" font-weight="800">λ_m1</text>
        <text x="444" y="176" fill="#be123c" font-size="9.4" font-weight="800">T₁ = 3000 K (Deep Red / IR)</text>

        <text x="340" y="255" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">Total Area Under Curve = E = σT⁴   |   Wien Peak Shift: λ_m3 &lt; λ_m2 &lt; λ_m1</text>
      </svg>
    `,
  },
};

export const CLASS11_CH10_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (Exact Rationalized NCERT 2026–27 Outline — Phase 1/5)
     ========================================================================== */
  {
    id: 'xi-10-not-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT OVERVIEW',
    title: '10.1 Introduction',
    sourceBadge: 'NCERT §10.1',
    pyqTag: 'Role-Model Edition • Phase 1 of 5',
    content: `<div id="ch10-intro" class="scroll-mt-32 c11-notes-lines">
<p>Thermal properties govern how matter responds to heating and cooling—from fitting iron rims tightly onto wooden cart wheels to driving sea breezes and coastal climates.</p>
<p>In this chapter we quantify <strong>temperature and heat</strong>, <strong>thermal expansion and stress</strong>, <strong>specific and latent heat</strong>, <strong>heat transfer</strong>, and <strong>Newton's law of cooling</strong>.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Chapter Roadmap &bull; Latest Rationalized NCERT (2026–27)</div>
<p><strong>§10.1–10.5 (Rebuilt):</strong> Temperature, scales, absolute zero, expansion ratios, anomalous water, and thermal stress. &nbsp;&bull;&nbsp; <strong>§10.6–10.10:</strong> Specific heat, calorimetry, phase change, heat transfer, and Newton's law of cooling.</p>
</div>`,
  },

  {
    id: 'xi-10-not-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '10.2 Temperature and Heat',
    sourceBadge: 'NCERT §10.2',
    pyqTag: 'SI Units • Dimensions • Heat vs. Temperature',
    content: `<div id="ch10-temp-heat" class="scroll-mt-32 c11-notes-lines">
<p><strong>Temperature ($T$):</strong> Relative measure of the degree of hotness or coldness of a body; determines the <strong>direction of spontaneous heat flow</strong> (from higher $T$ to lower $T$ until thermal equilibrium is reached). SI unit: kelvin ($\\text{K}$).</p>
<p><strong>Heat ($Q$):</strong> Form of energy <strong>in transit</strong> between a system and its surroundings solely due to a temperature difference. SI unit: joule ($\\text{J}$); Dimensions: $[M L^2 T^{-2}]$ ($1\\text{ cal} = 4.186\\text{ J}$).</p>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Property</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Heat ($Q$)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Temperature ($T$)</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Physical Nature</td>
<td class="px-3 py-2">Energy transferred due to $\\Delta T$ (energy in transit)</td>
<td class="px-3 py-2">Thermal state measuring degree of hotness</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Cause &amp; Effect</td>
<td class="px-3 py-2"><strong>Cause</strong> that changes a body's temperature or phase</td>
<td class="px-3 py-2"><strong>Determines direction</strong> of net heat flow</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">SI Unit</td>
<td class="px-3 py-2">joule ($\\text{J}$) &nbsp;<span class="text-slate-500">($1\\text{ cal} = 4.186\\text{ J}$)</span></td>
<td class="px-3 py-2">kelvin ($\\text{K}$) &nbsp;<span class="text-slate-500">(also °C, °F)</span></td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Dimensions</td>
<td class="px-3 py-2 font-mono">$[M L^2 T^{-2}]$</td>
<td class="px-3 py-2 font-mono">$[K]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Instrument</td>
<td class="px-3 py-2">Calorimeter</td>
<td class="px-3 py-2">Thermometer</td>
</tr>
</tbody>
</table>
</div>`,
  },

  {
    id: 'xi-10-not-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '10.3 Measurement of Temperature & Temperature Scales',
    sourceBadge: 'NCERT §10.3',
    pyqTag: 'Fixed Points • Linear Scale Conversion • Eq. (10.1)',
    content: `<div id="ch10-scales" class="scroll-mt-32 c11-notes-lines">
<p><strong>Thermometric Property:</strong> A physical property that varies reproducibly with temperature—such as the linear volume expansion of mercury or alcohol inside a liquid-in-glass thermometer.</p>
<p><strong>Two Fixed Reference Points (at 1 atm):</strong> The <strong>ice point</strong> ($0^\\circ\\text{C} = 32^\\circ\\text{F} = 273.15\\text{ K}$) and the <strong>steam point</strong> ($100^\\circ\\text{C} = 212^\\circ\\text{F} = 373.15\\text{ K}$).</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch10-scale-conversion">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Linear Conversion Between Celsius ($t_C$) and Fahrenheit ($t_F$)</span>
</div>
<p>Both scales divide the exact same ice-to-steam interval into equal steps—$100$ divisions on Celsius and $180$ divisions on Fahrenheit—so their fractional readings above the ice point must match:</p>

$$\\begin{aligned}
\\frac{t_F - 32}{212 - 32} &= \\frac{t_C - 0}{100 - 0} \\\\[6pt]
\\frac{t_F - 32}{180} &= \\frac{t_C}{100} \\\\[6pt]
t_F &= \\frac{9}{5}\\,t_C + 32 && \\text{(multiply by } 180 \\text{ and add } 32\\text{)}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$t_F = \\frac{9}{5}\\,t_C + 32, \\qquad T = t_C + 273.15$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.1)">(10.1)</span>
</div>
<div class="flux-key-eq-meta">Scale Conversions &middot; Ice Point: 0 °C = 32 °F = 273.15 K</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$t_C$</dt><dd class="flux-where-desc">Celsius temperature <span class="flux-where-unit">(°C)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$t_F$</dt><dd class="flux-where-desc">Fahrenheit temperature <span class="flux-where-unit">(°F)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$T$</dt><dd class="flux-where-desc">Absolute Kelvin temperature <span class="flux-where-unit">(K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Temperature Intervals &amp; Coincidence Point</div>
<p>For a <em>change</em> in temperature, offsets cancel: $\\Delta T\\text{ (in K)} = \\Delta t_C\\text{ (in }^\\circ\\text{C)}$ and $\\Delta t_F = (9/5)\\,\\Delta t_C$. The two scales coincide identically at <strong>$-40^\\circ\\text{C} = -40^\\circ\\text{F}$</strong>.</p>
</div>`,
  },

  {
    id: 'xi-10-not-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '10.4 Ideal-Gas Equation & Absolute Temperature',
    sourceBadge: 'NCERT §10.4',
    pyqTag: 'NCERT Fig. 10.1 • Absolute Zero • Triple Point of Water',
    content: `<div id="ch10-ideal-gas" class="scroll-mt-32 c11-notes-lines">
<p><strong>Boyle's Law (fixed $T$):</strong> Gas pressure varies inversely with volume, so $PV = \\text{constant}$.</p>
<p><strong>Charles' Law (fixed $P$):</strong> Gas volume varies directly with absolute temperature, so $V / T = \\text{constant}$. Combining both laws gives the <strong>ideal-gas equation</strong>:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$PV = \\mu R T$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.2)">(10.2)</span>
</div>
<div class="flux-key-eq-meta">Ideal-Gas Equation &middot; R = 8.31 J mol⁻¹ K⁻¹</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$P$</dt><dd class="flux-where-desc">Gas pressure <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$V$</dt><dd class="flux-where-desc">Gas volume <span class="flux-where-unit">(m³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\mu$</dt><dd class="flux-where-desc">Amount of gas (number of moles) <span class="flux-where-unit">(mol)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$R$</dt><dd class="flux-where-desc">Universal gas constant <span class="flux-where-unit">(8.31 J mol⁻¹ K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$T$</dt><dd class="flux-where-desc">Absolute temperature <span class="flux-where-unit">(K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Absolute Zero ($-273.15^\\circ\\text{C} = 0\\text{ K}$):</strong> At constant volume, low-density gases obey linear $P \\propto T$ curves that all extrapolate backward to zero pressure at the exact same universal temperature.</p>
<p><strong>Triple Point of Water ($273.16\\text{ K}$ at $611\\text{ Pa}$):</strong> Unique, pressure-independent equilibrium state where ice, liquid water, and water vapour coexist simultaneously—used to calibrate Kelvin thermometers:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$T = 273.16\\left(\\frac{P}{P_{\\text{tr}}}\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.3)">(10.3)</span>
</div>
<div class="flux-key-eq-meta">Constant-Volume Gas Thermometer &middot; SI Unit: K</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$P$</dt><dd class="flux-where-desc">Gas pressure at unknown temperature $T$ <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$P_{\\text{tr}}$</dt><dd class="flux-where-desc">Gas pressure at triple point of water <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>
</div>

${renderCh10DiagramHtml('fig_10_1_gas_thermometer')}`,
  },

  {
    id: 'xi-10-not-5',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '10.5 Thermal Expansion & Thermal Stress',
    sourceBadge: 'NCERT §10.5',
    pyqTag: 'NCERT Fig. 10.2 • Eqs. (10.4)–(10.9) • Anomalous Water',
    content: `<div id="ch10-thermal-expansion" class="scroll-mt-32 c11-notes-lines">
<h3>10.5.1 Linear, Area (Superficial) &amp; Volume (Cubical) Expansion</h3>
<p><strong>Microscopic Origin:</strong> Heating excites asymmetric anharmonic atomic vibrations, increasing the average interatomic separation so solids, liquids, and gases generally expand.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{\\Delta l}{l} = \\alpha_l\\,\\Delta T \\implies l' = l(1 + \\alpha_l\\,\\Delta T)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.4)">(10.4)</span>
</div>
<div class="flux-key-eq-meta">Linear Expansion &middot; SI Unit of αₗ: K⁻¹ (or °C⁻¹) &middot; Dimensions: [K⁻¹]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\alpha_l$</dt><dd class="flux-where-desc">Coefficient of linear expansion <span class="flux-where-unit">(K⁻¹ or °C⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$l,\\ \\Delta l$</dt><dd class="flux-where-desc">Original length &amp; change in length <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta T$</dt><dd class="flux-where-desc">Temperature change <span class="flux-where-unit">(K or °C)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{\\Delta A}{A} = \\alpha_a\\,\\Delta T, \\qquad \\frac{\\Delta V}{V} = \\alpha_V\\,\\Delta T$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.5)">(10.5)</span>
</div>
<div class="flux-key-eq-meta">Area &amp; Volume Expansion &middot; SI Unit: K⁻¹ &middot; Dimensions: [K⁻¹]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\alpha_a$</dt><dd class="flux-where-desc">Coefficient of area (superficial) expansion <span class="flux-where-unit">(K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\alpha_V$</dt><dd class="flux-where-desc">Coefficient of volume (cubical) expansion <span class="flux-where-unit">(K⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">NCERT Rule &bull; Expansion of a Cavity or Hole</div>
<p>A circular hole or cavity inside a heated solid plate expands at the <strong>exact same rate</strong> as if it were filled with solid material ($\\Delta d = d\\,\\alpha_l\\,\\Delta T$)—just like a photographic enlargement.</p>
</div>

<div class="c11-notes-lines">
<h3>10.5.2 Relation Between $\\alpha_l$, $\\alpha_a$, and $\\alpha_V$</h3>
</div>

<section class="flux-flowing-deriv" id="deriv-ch10-alpha-ratios">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation A &bull; Isotropic Solid Ratio $\\alpha_l : \\alpha_a : \\alpha_V = 1 : 2 : 3$</span>
</div>
<p>Consider an isotropic cube of side $l$ (face area $A = l^2$, volume $V = l^3$) heated by $\\Delta T$ so each edge expands to $l' = l(1 + \\alpha_l\\,\\Delta T)$.</p>
<p>Squaring the expanded edge length gives the new face area $A'$:</p>

$$\\begin{aligned}
A' &= (l')^2 = l^2(1 + \\alpha_l\\,\\Delta T)^2 \\\\[6pt]
   &= A\\left(1 + 2\\alpha_l\\,\\Delta T + \\alpha_l^2(\\Delta T)^2\\right) \\\\[6pt]
   &\\approx A(1 + 2\\alpha_l\\,\\Delta T) && \\text{(neglecting tiny } \\alpha_l^2(\\Delta T)^2 \\text{ term)} \\\\[6pt]
\\implies \\frac{\\Delta A}{A} &= 2\\alpha_l\\,\\Delta T \\implies \\alpha_a = 2\\alpha_l
\\end{aligned}$$

<p>Similarly, cubing the expanded edge length gives the new volume $V'$:</p>

$$\\begin{aligned}
V' &= (l')^3 = l^3(1 + \\alpha_l\\,\\Delta T)^3 \\\\[6pt]
   &= V\\left(1 + 3\\alpha_l\\,\\Delta T + 3\\alpha_l^2(\\Delta T)^2 + \\alpha_l^3(\\Delta T)^3\\right) \\\\[6pt]
   &\\approx V(1 + 3\\alpha_l\\,\\Delta T) && \\text{(neglecting higher-order terms in } \\alpha_l\\,\\Delta T\\text{)} \\\\[6pt]
\\implies \\frac{\\Delta V}{V} &= 3\\alpha_l\\,\\Delta T \\implies \\alpha_V = 3\\alpha_l
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\alpha_l : \\alpha_a : \\alpha_V = 1 : 2 : 3 \\qquad (\\alpha_a = 2\\alpha_l,\\; \\alpha_V = 3\\alpha_l)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.6)">(10.6)</span>
</div>
<div class="flux-key-eq-meta">Valid for Isotropic Solids &middot; αₗ ∼ 10⁻⁵ K⁻¹ for Metals</div>
</div>

<div class="c11-notes-lines">
<h3>10.5.3 Volume Expansion of an Ideal Gas &amp; Density Variation</h3>
</div>

<section class="flux-flowing-deriv" id="deriv-ch10-gas-density">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation B &bull; Ideal-Gas Coefficient ($\\alpha_V = 1/T$) &amp; Fractional Density Change</span>
</div>
<p>For an ideal gas obeying $PV = \\mu RT$ at fixed pressure $P$, raising temperature by $\\Delta T$ produces $P\\,\\Delta V = \\mu R\\,\\Delta T$. Dividing by $PV = \\mu RT$ yields:</p>

$$\\begin{aligned}
\\frac{P\\,\\Delta V}{PV} &= \\frac{\\mu R\\,\\Delta T}{\\mu RT} \\\\[6pt]
\\frac{\\Delta V}{V} &= \\frac{\\Delta T}{T} \\\\[6pt]
\\implies \\alpha_V &= \\frac{\\Delta V}{V\\,\\Delta T} = \\frac{1}{T}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\alpha_V = \\frac{1}{T}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.7)">(10.7)</span>
</div>
<div class="flux-key-eq-meta">Ideal Gas at Constant Pressure &middot; At 0 °C (273.15 K): αᵥ ≈ 3.66 × 10⁻³ K⁻¹ (≫ metals)</div>
</div>

<div class="c11-notes-lines">
<p><strong>Density Drop on Heating:</strong> Since total mass $m = \\rho V$ remains conserved, expanding volume lowers density to $\\rho' = m / [V(1 + \\alpha_V\\,\\Delta T)] \\approx \\rho(1 - \\alpha_V\\,\\Delta T)$:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{\\Delta\\rho}{\\rho} = -\\alpha_V\\,\\Delta T$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.8)">(10.8)</span>
</div>
<div class="flux-key-eq-meta">Fractional Density Change &middot; SI Unit of ρ: kg m⁻³</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\rho,\\ \\Delta\\rho$</dt><dd class="flux-where-desc">Original density &amp; change in density <span class="flux-where-unit">(kg m⁻³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\alpha_V$</dt><dd class="flux-where-desc">Coefficient of volume expansion <span class="flux-where-unit">(K⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>10.5.4 Anomalous Expansion of Water ($0^\\circ\\text{C} \\to 4^\\circ\\text{C}$)</h3>
<p>Unlike most liquids, water <strong>contracts</strong> when heated from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$—reaching <strong>minimum volume and maximum density ($\\rho_{\\max} = 1000\\text{ kg m}^{-3}$) at $4^\\circ\\text{C}$</strong>—before expanding normally above $4^\\circ\\text{C}$.</p>
<p><strong>Ecological Significance:</strong> In freezing winters, denser $4^\\circ\\text{C}$ water sinks to the lake bed while colder $0^\\circ\\text{C}$ water rises and freezes into an insulating surface ice cap, keeping aquatic life safe below.</p>
</div>

${renderCh10DiagramHtml('fig_10_2_anomalous_water')}

<div class="c11-notes-lines">
<h3>10.5.5 Thermal Stress &amp; Thermal Strain</h3>
</div>

<section class="flux-flowing-deriv" id="deriv-ch10-thermal-stress">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation C &bull; Clamped Rod Under Temperature Change $\\Delta T$</span>
</div>
<p>When a rod of length $l$, cross-sectional area $A$, Young's modulus $Y$, and linear expansion coefficient $\\alpha_l$ is clamped rigidly between fixed walls, its free expansion $\\Delta l = l\\,\\alpha_l\\,\\Delta T$ is prevented.</p>
<p>The rigid supports exert an opposing force generating compressive strain $\\varepsilon = \\Delta l / l$ and proportional thermal stress $\\sigma = Y\\varepsilon$:</p>

$$\\begin{aligned}
\\text{Thermal strain } \\varepsilon &= \\frac{\\Delta l}{l} = \\alpha_l\\,\\Delta T \\\\[6pt]
\\text{Thermal stress } \\sigma &= Y \\times \\text{Thermal strain} = Y\\,\\alpha_l\\,\\Delta T \\\\[6pt]
\\text{Thermal force } F &= \\sigma\\,A = Y\\,A\\,\\alpha_l\\,\\Delta T && \\text{(independent of rod length } l\\text{)}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma_{\\text{thermal}} = Y\\,\\alpha_l\\,\\Delta T, \\qquad F_{\\text{thermal}} = Y\\,A\\,\\alpha_l\\,\\Delta T$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.9)">(10.9)</span>
</div>
<div class="flux-key-eq-meta">σ_thermal: Pa, [M L⁻¹ T⁻²] &middot; F_thermal: N, [M L T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma_{\\text{thermal}}$</dt><dd class="flux-where-desc">Thermal stress in clamped rod <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$Y$</dt><dd class="flux-where-desc">Young's modulus of the rod material <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A$</dt><dd class="flux-where-desc">Cross-sectional area <span class="flux-where-unit">(m²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\alpha_l,\\ \\Delta T$</dt><dd class="flux-where-desc">Linear coefficient <span class="flux-where-unit">(K⁻¹)</span> &amp; temperature change <span class="flux-where-unit">(K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Practical Applications &bull; Designing for Expansion</div>
<p><strong>Expansion Gaps:</strong> Small gaps left between steel railway tracks and bridge deck joints allow safe summer expansion without buckling. &nbsp;&bull;&nbsp; <strong>Bimetallic Strips:</strong> Bonded strips of unequal $\\alpha_l$ (brass + steel) bend smoothly when heated, acting as thermostat switches.</p>
</div>`,
  },

  /* ==========================================================================
     PLACEHOLDER SECTIONS (Phase 2: §10.6–10.8 · Phase 3: §10.9–10.10 & FS)
     Preserves existing Chapter 10 notes cleanly in exact NCERT sequence.
     ========================================================================== */
  {
    id: 'xi-10-not-6',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '10.6 Specific Heat Capacity (Interactive Studio)',
    sourceBadge: 'NCERT §10.6',
    pyqTag: 'NCERT Table 10.3 • Eqs. (10.10)–(10.12) • Cp > Cv',
    content: `<div id="ch10-specific-heat" class="scroll-mt-32 c11-notes-lines">
<h3>10.6.1 Heat Capacity ($S$) vs. Specific Heat Capacity ($s$)</h3>
<p><strong>Heat Capacity ($S$):</strong> Total heat required to raise the temperature of a <strong>given body</strong> by $1\\text{ K}$ (or $1^\\circ\\text{C}$); depends on both mass and nature of the substance.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$S = \\frac{\\Delta Q}{\\Delta T}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.10)">(10.10)</span>
</div>
<div class="flux-key-eq-meta">Heat Capacity &middot; SI Unit: J K⁻¹ &middot; Dimensions: [M L² T⁻² K⁻¹]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$S$</dt><dd class="flux-where-desc">Heat capacity of the body <span class="flux-where-unit">(J K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta Q$</dt><dd class="flux-where-desc">Heat absorbed or rejected <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta T$</dt><dd class="flux-where-desc">Corresponding temperature change <span class="flux-where-unit">(K or °C)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Specific Heat Capacity ($s$):</strong> Heat required to raise the temperature of <strong>unit mass ($1\\text{ kg}$)</strong> of a substance by $1\\text{ K}$—an intrinsic material property independent of mass.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$s = \\frac{S}{m} = \\frac{1}{m}\\frac{\\Delta Q}{\\Delta T} \\implies \\Delta Q = m\\,s\\,\\Delta T$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.11)">(10.11)</span>
</div>
<div class="flux-key-eq-meta">Specific Heat Capacity &middot; SI Unit: J kg⁻¹ K⁻¹ &middot; Dimensions: [L² T⁻² K⁻¹]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$s$</dt><dd class="flux-where-desc">Specific heat capacity <span class="flux-where-unit">(J kg⁻¹ K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m$</dt><dd class="flux-where-desc">Mass of the substance <span class="flux-where-unit">(kg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta Q$</dt><dd class="flux-where-desc">Sensible heat transferred <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta T$</dt><dd class="flux-where-desc">Temperature rise or fall <span class="flux-where-unit">(K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Standard Definition &bull; One Calorie</div>
<p><strong>1 calorie</strong> is the amount of heat required to raise the temperature of $1\\text{ g}$ of pure water from $14.5^\\circ\\text{C}$ to $15.5^\\circ\\text{C}$ at $1\\text{ atm}$ ($1\\text{ cal} = 4.186\\text{ J}$).</p>
</div>

<div class="c11-notes-lines">
<h3>10.6.2 Molar Specific Heat Capacity ($C$, $C_p$, and $C_v$)</h3>
<p><strong>Molar Specific Heat Capacity ($C$):</strong> Heat needed to raise the temperature of <strong>one mole ($\\mu = 1\\text{ mol}$)</strong> of a substance by $1\\text{ K}$ ($C = M s$, where $M$ is molar mass).</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$C = \\frac{1}{\\mu}\\frac{\\Delta Q}{\\Delta T}, \\qquad C_p - C_v = R \\quad (\\text{ideal gas})$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.12)">(10.12)</span>
</div>
<div class="flux-key-eq-meta">Molar Specific Heat &middot; SI Unit: J mol⁻¹ K⁻¹ &middot; R = 8.31 J mol⁻¹ K⁻¹</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$C$</dt><dd class="flux-where-desc">Molar specific heat capacity <span class="flux-where-unit">(J mol⁻¹ K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\mu$</dt><dd class="flux-where-desc">Number of moles <span class="flux-where-unit">(mol)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$C_p,\\ C_v$</dt><dd class="flux-where-desc">Molar specific heats at constant $P$ and constant $V$ <span class="flux-where-unit">(J mol⁻¹ K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$R$</dt><dd class="flux-where-desc">Universal gas constant <span class="flux-where-unit">(8.31 J mol⁻¹ K⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Why $C_p > C_v$ for Gases:</strong> At constant volume, all supplied heat raises internal energy; at constant pressure, extra heat performs expansion work $P\\,\\Delta V$, so $C_p > C_v$.</p>

<h3>10.6.3 NCERT Material Values &amp; Water's High Specific Heat</h3>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Substance (NCERT Table 10.3)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Specific Heat $s$ (J kg⁻¹ K⁻¹)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key Comparison</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Water</td><td class="px-3 py-2 font-mono">$4186$</td><td class="px-3 py-2">Highest among common liquids</td></tr>
<tr><td class="px-3 py-2 font-semibold">Ice</td><td class="px-3 py-2 font-mono">$2100$</td><td class="px-3 py-2">About half that of liquid water</td></tr>
<tr><td class="px-3 py-2 font-semibold">Aluminium</td><td class="px-3 py-2 font-mono">$900$</td><td class="px-3 py-2">High for a light metal</td></tr>
<tr><td class="px-3 py-2 font-semibold">Iron</td><td class="px-3 py-2 font-mono">$450$</td><td class="px-3 py-2">Common structural metal</td></tr>
<tr><td class="px-3 py-2 font-semibold">Copper</td><td class="px-3 py-2 font-mono">$386.4$</td><td class="px-3 py-2">Ideal for calorimeter vessels</td></tr>
<tr><td class="px-3 py-2 font-semibold">Mercury</td><td class="px-3 py-2 font-mono">$140$</td><td class="px-3 py-2">Fast thermal response in thermometers</td></tr>
<tr><td class="px-3 py-2 font-semibold">Lead</td><td class="px-3 py-2 font-mono">$127.7$</td><td class="px-3 py-2">Very low heat capacity</td></tr>
</tbody>
</table>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">CBSE Conceptual Highlight &bull; Applications of Water's High Specific Heat</div>
<p><strong>Automobile Radiators &amp; Hot-Water Bags:</strong> Water absorbs or releases large quantities of heat with only a small temperature change. &nbsp;&bull;&nbsp; <strong>Moderate Coastal Climates:</strong> Land heats and cools much faster than seawater ($s_{\\text{land}} \\ll s_{\\text{water}}$), keeping coastal cities milder than inland deserts.</p>
</div>`,
  },

  {
    id: 'xi-10-not-7',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '10.7 Calorimetry',
    sourceBadge: 'NCERT §10.7',
    pyqTag: 'Conservation of Energy • Eqs. (10.13)–(10.14)',
    content: `<div id="ch10-calorimetry" class="scroll-mt-32 c11-notes-lines">
<p><strong>Calorimetry:</strong> Experimental measurement of heat exchange in an isolated system using a calibrated vessel called a <strong>calorimeter</strong>.</p>
<p><strong>Copper Calorimeter Construction:</strong> A thin copper vessel (low heat capacity, rapid thermal equilibration) fitted with a stirrer rests on insulating wool inside an outer jacket to block conduction, convection, and radiation losses.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Principle of Calorimetry &bull; Conservation of Energy</div>
<p>In an isolated system with no phase change or external heat loss, <strong>heat lost by the hotter body equals heat gained by the colder body</strong>:</p>
$$\\Delta Q_{\\text{lost}} = \\Delta Q_{\\text{gained}}$$
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch10-mixing-tf">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation A &bull; Equilibrium Temperature ($T_f$) of Two Mixed Bodies</span>
</div>
<p>Mix a hotter body ($m_1, s_1, T_1$) with a colder body ($m_2, s_2, T_2$, where $T_1 > T_f > T_2$). Equating heat lost by body $1$ to heat gained by body $2$:</p>

$$\\begin{aligned}
\\Delta Q_{\\text{lost}} &= \\Delta Q_{\\text{gained}} \\\\[6pt]
m_1 s_1 (T_1 - T_f) &= m_2 s_2 (T_f - T_2) \\\\[6pt]
m_1 s_1 T_1 - m_1 s_1 T_f &= m_2 s_2 T_f - m_2 s_2 T_2 \\\\[6pt]
m_1 s_1 T_1 + m_2 s_2 T_2 &= (m_1 s_1 + m_2 s_2)\\,T_f \\\\[6pt]
T_f &= \\frac{m_1 s_1 T_1 + m_2 s_2 T_2}{m_1 s_1 + m_2 s_2}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$T_f = \\frac{m_1 s_1 T_1 + m_2 s_2 T_2}{m_1 s_1 + m_2 s_2}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.13)">(10.13)</span>
</div>
<div class="flux-key-eq-meta">Equilibrium Mixture Temperature &middot; No Phase Change &middot; SI Unit: K (or °C)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$T_f$</dt><dd class="flux-where-desc">Common final equilibrium temperature <span class="flux-where-unit">(K or °C)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m_1,\\ m_2$</dt><dd class="flux-where-desc">Masses of hot &amp; cold bodies <span class="flux-where-unit">(kg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$s_1,\\ s_2$</dt><dd class="flux-where-desc">Specific heat capacities <span class="flux-where-unit">(J kg⁻¹ K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$T_1,\\ T_2$</dt><dd class="flux-where-desc">Initial temperatures ($T_1 > T_2$) <span class="flux-where-unit">(K or °C)</span></dd></div>
</dl>
</div>
</div>

<section class="flux-flowing-deriv mt-4" id="deriv-ch10-unknown-s1">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation B &bull; Measuring Unknown Specific Heat ($s_1$) Using a Copper Calorimeter</span>
</div>
<p>Drop a hot solid ($m_1, s_1, T_1$) into water ($m_w, s_w$) inside a copper calorimeter ($m_c, s_c$) initially at temperature $T_2$. Equating heat lost to heat gained at equilibrium $T_f$:</p>

$$\\begin{aligned}
m_1 s_1 (T_1 - T_f) &= (m_w s_w + m_c s_c)(T_f - T_2) \\\\[6pt]
s_1 &= \\frac{(m_w s_w + m_c s_c)(T_f - T_2)}{m_1 (T_1 - T_f)}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$s_1 = \\frac{(m_w s_w + m_c s_c)(T_f - T_2)}{m_1 (T_1 - T_f)}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.14)">(10.14)</span>
</div>
<div class="flux-key-eq-meta">Calorimeter Method &middot; Water Equivalent: W = m<sub>c</sub>s<sub>c</sub> / s<sub>w</sub> (kg)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$m_c,\\ s_c$</dt><dd class="flux-where-desc">Mass <span class="flux-where-unit">(kg)</span> &amp; specific heat <span class="flux-where-unit">(J kg⁻¹ K⁻¹)</span> of calorimeter</dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m_w,\\ s_w$</dt><dd class="flux-where-desc">Mass <span class="flux-where-unit">(kg)</span> &amp; specific heat <span class="flux-where-unit">(J kg⁻¹ K⁻¹)</span> of water</dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Water Equivalent ($W$):</strong> Defined as $W = m_c s_c / s_w$—the mass of water that absorbs the same heat as the calorimeter for the same temperature rise, letting you replace $(m_w s_w + m_c s_c)$ with $(m_w + W)\\,s_w$.</p>
</div>`,
  },

  {
    id: 'xi-10-not-8',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT & CURVE ANALYSIS',
    title: '10.8 Change of State & Latent Heat',
    sourceBadge: 'NCERT §10.8',
    pyqTag: 'NCERT Figs. 10.3–10.4 • Eq. (10.15) • Regelation',
    content: `<div id="ch10-change-of-state" class="scroll-mt-32 c11-notes-lines">
<h3>10.8.1 Phase Transitions &amp; Constant-Temperature Plateaus</h3>
<p><strong>Melting (Fusion):</strong> Solid $\\to$ liquid at the <strong>melting point</strong> (ice at $1\\text{ atm}$: $0^\\circ\\text{C}$); solid and liquid coexist in equilibrium at constant $T$.</p>
<p><strong>Vaporisation (Boiling):</strong> Liquid $\\to$ vapour throughout the bulk at the <strong>boiling point</strong> (water at $1\\text{ atm}$: $100^\\circ\\text{C}$).</p>
<p><strong>Sublimation:</strong> Direct solid $\\to$ vapour transition skipping the liquid phase (dry ice $\\text{CO}_2$, iodine, camphor, $\\text{NH}_4\\text{Cl}$).</p>
<p><strong>Why Temperature Stays Constant:</strong> Supplied heat goes entirely into <strong>increasing intermolecular potential energy</strong> (breaking rigid bonds), NOT into average molecular kinetic energy.</p>

<h3>10.8.2 Effect of Pressure: Regelation &amp; Cooking</h3>
<p><strong>Regelation (Weighted Wire Activity):</strong> Increased pressure beneath a weighted wire <strong>lowers ice's melting point below $0^\\circ\\text{C}$</strong>; ice melts beneath the wire and refreezes above at $1\\text{ atm}$, letting the wire pass through cleanly (also aids ice skating).</p>
<p><strong>Boiling Point vs. Pressure:</strong> Raising pressure raises the boiling point; lowering pressure lowers it—<strong>mountains</strong> boil below $100^\\circ\\text{C}$ (slow cooking), while a <strong>pressure cooker</strong> boils near $\\sim 120^\\circ\\text{C}$ (fast cooking).</p>
<p><strong>Triple Point of Water:</strong> Unique equilibrium ($T_{\\text{tr}} = 273.16\\text{ K} = 0.01^\\circ\\text{C}$, $P_{\\text{tr}} = 611\\text{ Pa} \\approx 0.006\\text{ atm}$) where solid ice, liquid water, and vapour coexist simultaneously.</p>

<h3>10.8.3 Latent Heat ($L$, $L_f$, and $L_v$)</h3>
<p><strong>Definition:</strong> Heat energy absorbed or released per unit mass during an isothermal change of state at constant pressure.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$Q = mL \\implies L = \\frac{Q}{m}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.15)">(10.15)</span>
</div>
<div class="flux-key-eq-meta">Specific Latent Heat &middot; SI Unit: J kg⁻¹ &middot; Dimensions: [L² T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$Q$</dt><dd class="flux-where-desc">Latent heat absorbed or released <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m$</dt><dd class="flux-where-desc">Mass undergoing phase change <span class="flux-where-unit">(kg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Specific latent heat ($L_f$ fusion, $L_v$ vaporisation) <span class="flux-where-unit">(J kg⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Latent Heat of Fusion ($L_f$, at $0^\\circ\\text{C}$, $1\\text{ atm}$):</strong> $L_f = 3.33 \\times 10^5\\text{ J kg}^{-1}$ ($80\\text{ cal g}^{-1}$) for ice $\\leftrightarrow$ water (NCERT Table 10.5).</p>
<p><strong>Latent Heat of Vaporisation ($L_v$, at $100^\\circ\\text{C}$, $1\\text{ atm}$):</strong> $L_v = 2.26 \\times 10^6\\text{ J kg}^{-1}$ ($22.6 \\times 10^5\\text{ J kg}^{-1} \\approx 540\\text{ cal g}^{-1}$) for water $\\leftrightarrow$ steam.</p>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">CBSE Conceptual Classic &bull; Steam Burns vs. Boiling-Water Burns</div>
<p>Each kilogram of steam at $100^\\circ\\text{C}$ condensing on skin releases an extra <strong>$2.26 \\times 10^6\\text{ J}$ ($540\\text{ cal g}^{-1}$)</strong> of latent heat of vaporisation <em>before</em> cooling below $100^\\circ\\text{C}$—causing far severer burns than boiling water at $100^\\circ\\text{C}$.</p>
</div>

<div class="c11-notes-lines">
<h3>10.8.4 Textbook Visual Plates (Heating Curve &amp; Phase Diagram)</h3>
</div>

${renderCh10DiagramHtml('fig_10_3_heating_curve')}

${renderCh10DiagramHtml('fig_10_4_phase_diagram')}`,
  },

  {
    id: 'xi-10-not-9',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '10.9 Heat Transfer (Conduction, Convection & Radiation)',
    sourceBadge: 'NCERT §10.9',
    pyqTag: 'NCERT Figs. 10.5–10.6 • Eqs. (10.16)–(10.22)',
    content: `<div id="ch10-heat-transfer" class="scroll-mt-32 c11-notes-lines">
<h3>10.9.1 Conduction, Thermal Conductivity ($K$) &amp; Composite Slabs</h3>
<p><strong>Mechanism:</strong> Heat transfers between adjacent parts of a solid due to a temperature difference without bulk motion of matter (lattice vibrations in insulators; free electrons plus lattice vibrations in metals).</p>
<p><strong>Steady State:</strong> Every cross-section stays at constant temperature in time, so the heat current $H = dQ/dt$ is identical across every cross-section.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$H = \\frac{dQ}{dt} = K A\\,\\frac{T_1 - T_2}{L}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.16)">(10.16)</span>
</div>
<div class="flux-key-eq-meta">Fourier's Law &middot; K: W m⁻¹ K⁻¹ &middot; Dimensions of K: [M L T⁻³ K⁻¹]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$H$</dt><dd class="flux-where-desc">Steady-state heat current <span class="flux-where-unit">(W or J s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$K$</dt><dd class="flux-where-desc">Coefficient of thermal conductivity <span class="flux-where-unit">(W m⁻¹ K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A,\\ L$</dt><dd class="flux-where-desc">Cross-sectional area <span class="flux-where-unit">(m²)</span> &amp; slab thickness <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$(T_1 - T_2)/L$</dt><dd class="flux-where-desc">Temperature gradient <span class="flux-where-unit">(K m⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$R_{\\text{th}} = \\frac{L}{K A} \\implies H = \\frac{T_1 - T_2}{R_{\\text{th}}}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.17)">(10.17)</span>
</div>
<div class="flux-key-eq-meta">Thermal Resistance &middot; SI Unit: K W⁻¹ &middot; Dimensions: [M⁻¹ L⁻² T³ K]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$R_{\\text{th}}$</dt><dd class="flux-where-desc">Thermal resistance (analogous to Ohm's law $I = \\Delta V / R$) <span class="flux-where-unit">(K W⁻¹)</span></dd></div>
</dl>
</div>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch10-series-slabs">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation A &bull; Two Slabs in Series: Interface Temperature ($T$) &amp; Equivalent Conductivity ($K_{\\text{eq}}$)</span>
</div>
<p>Join two slabs of equal area $A$, thicknesses $L_1, L_2$, and conductivities $K_1, K_2$ in series between fixed temperatures $T_1$ and $T_2$ ($T_1 > T > T_2$). In steady state, $H_1 = H_2 = H$:</p>

$$\\begin{aligned}
\\frac{K_1 A (T_1 - T)}{L_1} &= \\frac{K_2 A (T - T_2)}{L_2} \\\\[6pt]
\\frac{K_1}{L_1} T_1 - \\frac{K_1}{L_1} T &= \\frac{K_2}{L_2} T - \\frac{K_2}{L_2} T_2 \\\\[6pt]
\\left(\\frac{K_1}{L_1} + \\frac{K_2}{L_2}\\right) T &= \\frac{K_1}{L_1} T_1 + \\frac{K_2}{L_2} T_2 \\\\[6pt]
T &= \\frac{K_1 L_2 T_1 + K_2 L_1 T_2}{K_1 L_2 + K_2 L_1}
\\end{aligned}$$

<p>Since total temperature drop adds across series resistances ($R_{\\text{eq}} = R_1 + R_2$), setting $R_{\\text{eq}} = (L_1 + L_2)/(K_{\\text{eq}} A)$ gives:</p>

$$\\begin{aligned}
\\frac{L_1 + L_2}{K_{\\text{eq}} A} &= \\frac{L_1}{K_1 A} + \\frac{L_2}{K_2 A} \\\\[6pt]
K_{\\text{eq}} &= \\frac{L_1 + L_2}{(L_1/K_1) + (L_2/K_2)}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$R_{\\text{eq}} = R_1 + R_2, \\qquad K_{\\text{eq}} = \\frac{L_1 + L_2}{(L_1/K_1) + (L_2/K_2)} \\quad \\xrightarrow{L_1 = L_2} \\quad K_{\\text{eq}} = \\frac{2 K_1 K_2}{K_1 + K_2}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.18)">(10.18)</span>
</div>
<div class="flux-key-eq-meta">Series Composite Slab &middot; Equal-thickness limit is the harmonic mean</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}, \\qquad K_{\\text{eq}} = \\frac{K_1 A_1 + K_2 A_2}{A_1 + A_2} \\quad \\xrightarrow{A_1 = A_2} \\quad K_{\\text{eq}} = \\frac{K_1 + K_2}{2}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.19)">(10.19)</span>
</div>
<div class="flux-key-eq-meta">Parallel Composite Slab (Same L, Same ΔT) &middot; Equal-area limit is the arithmetic mean</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Practical NCERT Applications &bull; Conduction</div>
<p><strong>Copper-Bottom Pans:</strong> High $K_{\\text{Cu}}$ spreads stove heat evenly across stainless-steel cookware. &nbsp;&bull;&nbsp; <strong>Insulated Buildings &amp; Windows:</strong> Double-glazed glass and roof foam trap pockets of air, which has ultra-low $K$.</p>
</div>

${renderCh10DiagramHtml('fig_10_5_composite_slab')}

<div class="c11-notes-lines">
<h3>10.9.2 Convection</h3>
<p><strong>Mechanism:</strong> Heat transfer in fluids (liquids and gases) accompanied by actual bulk transport of heated matter.</p>
<p><strong>Natural (Free) Convection:</strong> Driven by gravity and buoyancy as warmer, less-dense fluid rises and cooler, denser fluid sinks—requires gravity to operate.</p>
<p><strong>Sea Breeze (Day):</strong> Land warms faster than sea ($s_{\\text{land}} \\ll s_{\\text{water}}$); warm air rises over land and cool sea air flows inland.</p>
<p><strong>Land Breeze (Night):</strong> Land cools faster than sea; warm air rises over sea and cool air drifts from land toward the sea.</p>
<p><strong>Trade Winds:</strong> Equatorial air rises and spreads poleward while cooler polar surface air returns equatorward, deflected westward by Earth's rotation.</p>
<p><strong>Forced Convection:</strong> Fluid circulation driven mechanically by a pump or fan (human blood circulation driven by the heart; automobile radiator water pump).</p>

<h3>10.9.3 Radiation, Blackbody Laws &amp; Thermos Flask</h3>
<p><strong>Thermal Radiation:</strong> Heat transfer via electromagnetic waves travelling at $c = 3 \\times 10^8\\text{ m s}^{-1}$; requires <strong>no material medium</strong> (how sunlight crosses space to Earth).</p>
<p><strong>Ideal Blackbody:</strong> Absorbs $100\\%$ of incident radiation of all wavelengths ($e = 1$) and serves as the best possible thermal emitter at any temperature $T$.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\lambda_m T = b$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.20)">(10.20)</span>
</div>
<div class="flux-key-eq-meta">Wien's Displacement Law &middot; b = 2.9 × 10⁻³ m K &middot; Dimensions of b: [L K]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\lambda_m$</dt><dd class="flux-where-desc">Wavelength of peak spectral intensity <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$T$</dt><dd class="flux-where-desc">Absolute surface temperature <span class="flux-where-unit">(K)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$b$</dt><dd class="flux-where-desc">Wien's displacement constant <span class="flux-where-unit">(2.9 × 10⁻³ m K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Colour Shift Insight:</strong> As $T$ rises, $\\lambda_m$ shifts shorter—so heated iron glows dull red $\\to$ orange $\\to$ white, and hot stars appear blue-white while cooler stars appear red.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$H = e\\sigma A T^4$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.21)">(10.21)</span>
</div>
<div class="flux-key-eq-meta">Stefan–Boltzmann Law &middot; σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴ &middot; Dimensions of σ: [M T⁻³ K⁻⁴]</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$H_{\\text{net}} = e\\sigma A\\left(T^4 - T_s^4\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.22)">(10.22)</span>
</div>
<div class="flux-key-eq-meta">Net Radiative Heat Loss &middot; SI Unit: W &middot; Always use T and T<sub>s</sub> in kelvin</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$H,\\ H_{\\text{net}}$</dt><dd class="flux-where-desc">Emitted &amp; net radiative power <span class="flux-where-unit">(W)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$e$</dt><dd class="flux-where-desc">Emissivity ($0 \\le e \\le 1$; $e = 1$ blackbody) <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Stefan–Boltzmann constant <span class="flux-where-unit">(5.67 × 10⁻⁸ W m⁻² K⁻⁴)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A,\\ T,\\ T_s$</dt><dd class="flux-where-desc">Area <span class="flux-where-unit">(m²)</span>, body &amp; ambient temps <span class="flux-where-unit">(K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">NCERT Application &bull; Dewar (Thermos) Flask</div>
<p><strong>Evacuated Double Glass Walls:</strong> Block conduction and convection. &nbsp;&bull;&nbsp; <strong>Silvered Inner Surfaces:</strong> Reflect thermal waves to minimize radiation. &nbsp;&bull;&nbsp; <strong>Insulating Stopper &amp; Rubber Pads:</strong> Cut conductive leakage at neck and base.</p>
</div>

${renderCh10DiagramHtml('fig_10_6_blackbody_planck')}`,
  },

  {
    id: 'xi-10-not-10',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: "10.10 Newton's Law of Cooling",
    sourceBadge: 'NCERT §10.10',
    pyqTag: 'NCERT Fig. 10.7 • Eqs. (10.23)–(10.24) • Exact Log Derivation',
    content: `<div id="ch10-newtons-cooling" class="scroll-mt-32 c11-law-box">
<div class="c11-callout-kicker">Definition &amp; Physical Law &bull; Newton's Law of Cooling</div>
<p>When the temperature difference between a hot body and its surroundings is small, the <strong>rate of loss of heat is directly proportional to the excess temperature</strong> $(T - T_s)$ above the surroundings.</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch10-newtons-cooling">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Exact Exponential Cooling &amp; Linearized Log Form</span>
</div>
<p>For a body of mass $m$ and specific heat $s$ at temperature $T$ in surroundings at constant temperature $T_s$, Newton's law states:</p>

$$-\\frac{dQ}{dt} = k(T - T_s)$$

<p>Substituting the infinitesimal heat lost $dQ = m s\\,dT$ in time $dt$ yields the differential equation for cooling:</p>

$$\\begin{aligned}
-m s\\,\\frac{dT}{dt} &= k(T - T_s) \\\\[6pt]
\\frac{dT}{dt} &= -\\frac{k}{m s}(T - T_s) \\\\[6pt]
\\frac{dT}{dt} &= -K(T - T_s) && \\left(\\text{setting } K = \\frac{k}{ms}\\right)
\\end{aligned}$$

<p>Separating variables and integrating from initial temperature $T_0$ at $t = 0$ to temperature $T$ at time $t$:</p>

$$\\begin{aligned}
\\frac{dT}{T - T_s} &= -K\\,dt \\\\[6pt]
\\int_{T_0}^{T} \\frac{dT}{T - T_s} &= -K \\int_{0}^{t} dt \\\\[6pt]
\\Big[\\ln(T - T_s)\\Big]_{T_0}^{T} &= -K t \\\\[6pt]
\\ln(T - T_s) - \\ln(T_0 - T_s) &= -K t \\\\[6pt]
\\ln\\left(\\frac{T - T_s}{T_0 - T_s}\\right) &= -K t \\\\[6pt]
T(t) &= T_s + (T_0 - T_s)\\,e^{-Kt}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\ln(T - T_s) = -Kt + \\ln(T_0 - T_s) \\iff T(t) = T_s + (T_0 - T_s)\\,e^{-Kt}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.23)">(10.23)</span>
</div>
<div class="flux-key-eq-meta">Exact Cooling Law &middot; K = k / (ms) &middot; SI Unit of K: s⁻¹</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$T(t),\\ T_0$</dt><dd class="flux-where-desc">Temperature at time $t$ &amp; initial temperature <span class="flux-where-unit">(°C or K)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$T_s$</dt><dd class="flux-where-desc">Constant ambient temperature <span class="flux-where-unit">(°C or K)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$K$</dt><dd class="flux-where-desc">Cooling constant (depends on area, $e$, $m$, $s$) <span class="flux-where-unit">(s⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_s\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (10.24)">(10.24)</span>
</div>
<div class="flux-key-eq-meta">NCERT Average-Temperature Form &middot; For short time interval t (s)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$T_1,\\ T_2$</dt><dd class="flux-where-desc">Start &amp; end temperatures across interval $t$ <span class="flux-where-unit">(°C or K)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$(T_1 + T_2)/2$</dt><dd class="flux-where-desc">Average temperature during cooling <span class="flux-where-unit">(°C or K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Link to Stefan–Boltzmann Law:</strong> Writing $T = T_s + \\Delta T$ with $\\Delta T \\ll T_s$, binomial expansion yields $T^4 - T_s^4 \\approx 4 T_s^3\\,\\Delta T$—proving Newton's law is the small-$\\Delta T$ limit of radiative and convective cooling.</p>
</div>

${renderCh10DiagramHtml('fig_10_7_newtons_cooling')}`,
  },

  {
    id: 'xi-10-not-fs',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'derivations',
    blockType: 'symbols',
    blockLabel: 'SYMBOLS & PHYSICAL QUANTITIES',
    title: 'Formula Sheet: Complete Ch 10 Symbols, Formulas & SI Units',
    sourceBadge: 'NCERT §10.1–10.10 · Master Reference',
    pyqTag: 'Final Revision Table & Symbol Glossary (Strict Final Item)',
    content: `<p>Complete quick-revision reference for <strong>Class XI Chapter 10 (Thermal Properties of Matter)</strong> in exact rationalized NCERT sequence (§10.1–§10.10), followed by a 30-second symbol glossary.</p>

<div class="c11-notes-lines">
<h3>1. Master Chapter 10 Formula Table (Equations 10.1–10.24)</h3>
</div>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Concept (Eq.)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit &amp; Dimensions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Temperature Scales (10.1)</td><td class="px-3 py-2">$t_F = \\dfrac{9}{5}t_C + 32,\\quad T = t_C + 273.15$</td><td class="px-3 py-2">°C, °F, K &middot; $[K]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Ideal-Gas Equation (10.2)</td><td class="px-3 py-2">$PV = \\mu R T$</td><td class="px-3 py-2">$\\text{J}$ &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Gas Thermometer (10.3)</td><td class="px-3 py-2">$T = 273.16\\left(\\dfrac{P}{P_{\\text{tr}}}\\right)$</td><td class="px-3 py-2">$\\text{K}$ &middot; $[K]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Linear / Area / Volume Expansion (10.4–10.5)</td><td class="px-3 py-2">$\\dfrac{\\Delta l}{l} = \\alpha_l\\Delta T,\\ \\dfrac{\\Delta A}{A} = \\alpha_a\\Delta T,\\ \\dfrac{\\Delta V}{V} = \\alpha_V\\Delta T$</td><td class="px-3 py-2">$\\alpha:\\ \\text{K}^{-1}$ &middot; $[K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Isotropic Expansion Ratio (10.6)</td><td class="px-3 py-2">$\\alpha_l : \\alpha_a : \\alpha_V = 1 : 2 : 3$</td><td class="px-3 py-2">Unitless &middot; $[M^0 L^0 T^0]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Ideal-Gas Volume Coeff. (10.7)</td><td class="px-3 py-2">$\\alpha_V = \\dfrac{1}{T}$</td><td class="px-3 py-2">$\\text{K}^{-1}$ &middot; $[K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Density Variation (10.8)</td><td class="px-3 py-2">$\\dfrac{\\Delta\\rho}{\\rho} = -\\alpha_V\\Delta T$</td><td class="px-3 py-2">$\\rho:\\ \\text{kg m}^{-3}$ &middot; $[M L^{-3}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Thermal Stress &amp; Force (10.9)</td><td class="px-3 py-2">$\\sigma = Y\\alpha_l\\Delta T,\\quad F = YA\\alpha_l\\Delta T$</td><td class="px-3 py-2">$\\text{Pa},\\ \\text{N}$ &middot; $[M L^{-1} T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Heat &amp; Specific Heat Capacity (10.10–10.11)</td><td class="px-3 py-2">$S = \\dfrac{\\Delta Q}{\\Delta T},\\quad s = \\dfrac{\\Delta Q}{m\\,\\Delta T}$</td><td class="px-3 py-2">$\\text{J K}^{-1},\\ \\text{J kg}^{-1}\\text{ K}^{-1}$ &middot; $[L^2 T^{-2} K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Molar Heat &amp; Mayer's Relation (10.12)</td><td class="px-3 py-2">$C = \\dfrac{\\Delta Q}{\\mu\\,\\Delta T},\\quad C_p - C_v = R$</td><td class="px-3 py-2">$\\text{J mol}^{-1}\\text{ K}^{-1}$ &middot; $[M L^2 T^{-2} K^{-1} \\text{mol}^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Calorimetry Equilibrium (10.13)</td><td class="px-3 py-2">$T_f = \\dfrac{m_1 s_1 T_1 + m_2 s_2 T_2}{m_1 s_1 + m_2 s_2}$</td><td class="px-3 py-2">$\\text{K}$ (or °C) &middot; $[K]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Unknown Specific Heat (10.14)</td><td class="px-3 py-2">$s_1 = \\dfrac{(m_w s_w + m_c s_c)(T_f - T_2)}{m_1(T_1 - T_f)}$</td><td class="px-3 py-2">$\\text{J kg}^{-1}\\text{ K}^{-1}$ &middot; $[L^2 T^{-2} K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Specific Latent Heat (10.15)</td><td class="px-3 py-2">$Q = mL \\implies L = \\dfrac{Q}{m}$</td><td class="px-3 py-2">$\\text{J kg}^{-1}$ &middot; $[L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Fourier's Conduction Law (10.16)</td><td class="px-3 py-2">$H = \\dfrac{dQ}{dt} = KA\\dfrac{T_1 - T_2}{L}$</td><td class="px-3 py-2">$K:\\ \\text{W m}^{-1}\\text{ K}^{-1}$ &middot; $[M L T^{-3} K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Thermal Resistance (10.17)</td><td class="px-3 py-2">$R_{\\text{th}} = \\dfrac{L}{KA},\\quad H = \\dfrac{T_1 - T_2}{R_{\\text{th}}}$</td><td class="px-3 py-2">$\\text{K W}^{-1}$ &middot; $[M^{-1} L^{-2} T^3 K]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Series Composite Slabs (10.18)</td><td class="px-3 py-2">$R_{\\text{eq}} = R_1 + R_2,\\ K_{\\text{eq}} = \\dfrac{2K_1 K_2}{K_1 + K_2}\\;(L_1=L_2)$</td><td class="px-3 py-2">$\\text{W m}^{-1}\\text{ K}^{-1}$ &middot; $[M L T^{-3} K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Parallel Composite Slabs (10.19)</td><td class="px-3 py-2">$\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2},\\ K_{\\text{eq}} = \\dfrac{K_1 + K_2}{2}\\;(A_1=A_2)$</td><td class="px-3 py-2">$\\text{W m}^{-1}\\text{ K}^{-1}$ &middot; $[M L T^{-3} K^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Wien's Displacement Law (10.20)</td><td class="px-3 py-2">$\\lambda_m T = b$</td><td class="px-3 py-2">$b:\\ \\text{m K}$ &middot; $[L K]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Stefan–Boltzmann Law (10.21–10.22)</td><td class="px-3 py-2">$H = e\\sigma A T^4,\\quad H_{\\text{net}} = e\\sigma A(T^4 - T_s^4)$</td><td class="px-3 py-2">$\\text{W}$ &middot; $[M L^2 T^{-3}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Newton's Cooling — Exact (10.23)</td><td class="px-3 py-2">$T(t) = T_s + (T_0 - T_s)\\,e^{-Kt}$</td><td class="px-3 py-2">$K:\\ \\text{s}^{-1}$ &middot; $[T^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Newton's Cooling — Average (10.24)</td><td class="px-3 py-2">$\\dfrac{T_1 - T_2}{t} = K\\left(\\dfrac{T_1 + T_2}{2} - T_s\\right)$</td><td class="px-3 py-2">$K:\\ \\text{s}^{-1}$ &middot; $[T^{-1}]$</td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<h3>2. Quick Symbol &amp; Constant Glossary (§10.1–10.10)</h3>
</div>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Symbol</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Quantity</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit / Standard Value</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-1.5 font-mono">$t_C,\\ t_F,\\ T$</td><td class="px-3 py-1.5">Celsius, Fahrenheit &amp; Kelvin temperature</td><td class="px-3 py-1.5">°C, °F, K</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$P,\\ V,\\ \\mu$</td><td class="px-3 py-1.5">Gas pressure, volume &amp; number of moles</td><td class="px-3 py-1.5">Pa, m³, mol</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$R$</td><td class="px-3 py-1.5">Universal gas constant</td><td class="px-3 py-1.5">$8.31\\text{ J mol}^{-1}\\text{ K}^{-1}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$\\alpha_l,\\ \\alpha_a,\\ \\alpha_V$</td><td class="px-3 py-1.5">Linear, area &amp; volume expansion coefficients</td><td class="px-3 py-1.5">$\\text{K}^{-1}$ (or °C⁻¹)</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$Y$</td><td class="px-3 py-1.5">Young's modulus (in thermal stress)</td><td class="px-3 py-1.5">Pa ($\\text{N m}^{-2}$)</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$S,\\ s$</td><td class="px-3 py-1.5">Heat capacity &amp; specific heat capacity</td><td class="px-3 py-1.5">$\\text{J K}^{-1},\\ \\text{J kg}^{-1}\\text{ K}^{-1}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$C_p,\\ C_v$</td><td class="px-3 py-1.5">Molar specific heats (const. $P$, const. $V$)</td><td class="px-3 py-1.5">$\\text{J mol}^{-1}\\text{ K}^{-1}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$L_f,\\ L_v$</td><td class="px-3 py-1.5">Latent heat of fusion &amp; vaporisation (water)</td><td class="px-3 py-1.5">$3.33 \\times 10^5,\\ 2.26 \\times 10^6\\text{ J kg}^{-1}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$H,\\ K$</td><td class="px-3 py-1.5">Heat current &amp; thermal conductivity</td><td class="px-3 py-1.5">$\\text{W},\\ \\text{W m}^{-1}\\text{ K}^{-1}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$R_{\\text{th}}$</td><td class="px-3 py-1.5">Thermal resistance ($L / KA$)</td><td class="px-3 py-1.5">$\\text{K W}^{-1}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$\\lambda_m,\\ b$</td><td class="px-3 py-1.5">Peak wavelength &amp; Wien's constant</td><td class="px-3 py-1.5">m; $2.9 \\times 10^{-3}\\text{ m K}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$e,\\ \\sigma$</td><td class="px-3 py-1.5">Emissivity &amp; Stefan–Boltzmann constant</td><td class="px-3 py-1.5">unitless; $5.67 \\times 10^{-8}\\text{ W m}^{-2}\\text{ K}^{-4}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$T_s$</td><td class="px-3 py-1.5">Constant surrounding (ambient) temperature</td><td class="px-3 py-1.5">K (or °C)</td></tr>
</tbody>
</table>
</div>`,
  },

  /* ==========================================================================
     2. SELECTED NCERT EXAMPLES (6 — Phase 4 Role-Model Blueprint)
     ========================================================================== */
  {
    id: 'xi-10-ex-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.2: Blacksmith Fitting an Iron Ring on a Wooden Rim',
    sourceBadge: 'NCERT Example 10.2',
    pyqTag: 'Linear Thermal Expansion • Shrink Fitting',
    questionDiagram: renderCh10ProblemDiagramHtml('ex102_q'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>At $27^\\circ\\text{C}$, the diameters of a wooden cart wheel rim and an iron ring are $d_2 = 5.243\\text{ m}$ and $d_1 = 5.231\\text{ m}$ respectively.</p>
<p>To what temperature must the iron ring be heated so as to fit snugly onto the rim? (Given $\\alpha_l = 1.20 \\times 10^{-5}\\text{ K}^{-1}$.) </p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 10.2 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$d_1 = 5.231\\text{ m}$ (iron ring at $T_1 = 27^\\circ\\text{C}$)</div>
<div class="flux-sol-given-item">$d_2 = 5.243\\text{ m}$ (wooden rim)</div>
<div class="flux-sol-given-item">$\\Delta d = d_2 - d_1 = 0.012\\text{ m}$</div>
<div class="flux-sol-given-item">$\\alpha_l = 1.20 \\times 10^{-5}\\text{ K}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Linear expansion applies equally to circumference and diameter: $\\Delta d = d_1\\,\\alpha_l\\,\\Delta T$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta T &= \\frac{\\Delta d}{d_1\\,\\alpha_l} \\\\[6pt]
         &= \\frac{0.012\\text{ m}}{(5.231\\text{ m})(1.20 \\times 10^{-5}\\text{ K}^{-1})} \\\\[6pt]
         &= \\frac{0.012}{6.2772 \\times 10^{-5}} = 191.2^\\circ\\text{C} \\\\[6pt]
T_2      &= T_1 + \\Delta T = 27^\\circ\\text{C} + 191.2^\\circ\\text{C} = 218.2^\\circ\\text{C}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Required Temperature:</strong> $T_2 = \\mathbf{218^\\circ\\text{C}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Temperature interval $\\Delta T$ is identical in $^\\circ\\text{C}$ and $\\text{K}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-ex-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.3: Aluminium Sphere in a Copper Calorimeter',
    sourceBadge: 'NCERT Example 10.3',
    pyqTag: 'Calorimetry • Unknown Specific Heat',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A $0.047\\text{ kg}$ aluminium sphere at $100^\\circ\\text{C}$ is transferred into a $0.14\\text{ kg}$ copper calorimeter containing $0.25\\text{ kg}$ of water at $20^\\circ\\text{C}$.</p>
<p>The steady equilibrium temperature is $23^\\circ\\text{C}$. Find the specific heat capacity $s_{\\text{Al}}$ of aluminium ($s_w = 4.18 \\times 10^3\\text{ J kg}^{-1}\\text{ K}^{-1}$, $s_{\\text{Cu}} = 386\\text{ J kg}^{-1}\\text{ K}^{-1}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 10.3 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m_{\\text{Al}} = 0.047\\text{ kg},\\ T_1 = 100^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$m_w = 0.25\\text{ kg},\\ s_w = 4180\\text{ J kg}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$m_c = 0.14\\text{ kg},\\ s_c = 386\\text{ J kg}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$T_2 = 20^\\circ\\text{C},\\ T_f = 23^\\circ\\text{C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Principle of calorimetry: $m_{\\text{Al}} s_{\\text{Al}} (T_1 - T_f) = (m_w s_w + m_c s_c)(T_f - T_2)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
Q_{\\text{gained}} &= (m_w s_w + m_c s_c)(T_f - T_2) \\\\[6pt]
                  &= (0.25 \\times 4180 + 0.14 \\times 386)(23 - 20) \\\\[6pt]
                  &= (1045 + 54.04) \\times 3 = 3297.12\\text{ J} \\\\[6pt]
Q_{\\text{lost}}   &= 0.047 \\times s_{\\text{Al}} \\times (100 - 23) = 3.619\\,s_{\\text{Al}} \\\\[6pt]
s_{\\text{Al}}     &= \\frac{3297.12\\text{ J}}{3.619\\text{ kg K}} = 911.1\\text{ J kg}^{-1}\\text{ K}^{-1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$s_{\\text{Al}} = \\mathbf{911\\text{ J kg}^{-1}\\text{ K}^{-1}}$ ($0.911\\text{ kJ kg}^{-1}\\text{ K}^{-1}$) &nbsp;&bull;&nbsp; <em>Insight:</em> Never omit the copper calorimeter's heat gain ($162.1\\text{ J}$)!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-ex-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.4: Mixing Ice & Warm Water (Latent Heat of Fusion)',
    sourceBadge: 'NCERT Example 10.4',
    pyqTag: 'Latent Heat of Fusion • Calorimetry',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>When $0.15\\text{ kg}$ of ice at $0^\\circ\\text{C}$ is mixed with $0.30\\text{ kg}$ of water at $50^\\circ\\text{C}$ in an insulated container, the final equilibrium temperature is $6.7^\\circ\\text{C}$.</p>
<p>Compute the latent heat of fusion $L_f$ of ice ($s_w = 4186\\text{ J kg}^{-1}\\text{ K}^{-1}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 10.4 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m_{\\text{ice}} = 0.15\\text{ kg}$ at $0^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$m_w = 0.30\\text{ kg}$ at $50^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$T_f = 6.7^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$s_w = 4186\\text{ J kg}^{-1}\\text{ K}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$Q_{\\text{lost (warm water)}} = m_{\\text{ice}} L_f + m_{\\text{ice}} s_w (T_f - 0^\\circ\\text{C})$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
Q_{\\text{lost}}   &= 0.30 \\times 4186 \\times (50 - 6.7) = 54376.1\\text{ J} \\\\[6pt]
Q_{\\text{warm}}   &= 0.15 \\times 4186 \\times (6.7 - 0) = 4206.9\\text{ J} \\\\[6pt]
0.15\\,L_f        &= 54376.1 - 4206.9 = 50169.2\\text{ J} \\\\[6pt]
L_f               &= \\frac{50169.2\\text{ J}}{0.15\\text{ kg}} = 3.345 \\times 10^5\\text{ J kg}^{-1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$L_f = \\mathbf{3.34 \\times 10^5\\text{ J kg}^{-1}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Include the sensible heat needed to warm the melted ice from $0^\\circ\\text{C}$ to $6.7^\\circ\\text{C}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-ex-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.5: Multi-Stage Heating (3 kg Ice to Steam)',
    sourceBadge: 'NCERT Example 10.5',
    pyqTag: '4-Stage Heating • Sensible + Latent Heat',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Calculate the total heat required to convert $3.0\\text{ kg}$ of ice at $-12^\\circ\\text{C}$ into steam at $100^\\circ\\text{C}$ at $1\\text{ atm}$.</p>
<p>Given $s_{\\text{ice}} = 2100\\text{ J kg}^{-1}\\text{ K}^{-1}$, $s_w = 4186\\text{ J kg}^{-1}\\text{ K}^{-1}$, $L_f = 3.35 \\times 10^5\\text{ J kg}^{-1}$, and $L_v = 2.256 \\times 10^6\\text{ J kg}^{-1}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 10.5 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m = 3.0\\text{ kg}$</div>
<div class="flux-sol-given-item">$T_i = -12^\\circ\\text{C},\\ T_f = 100^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$L_f = 3.35 \\times 10^5\\text{ J kg}^{-1}$</div>
<div class="flux-sol-given-item">$L_v = 2.256 \\times 10^6\\text{ J kg}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Sum the four sequential stages: $Q_{\\text{total}} = Q_1 + Q_2 + Q_3 + Q_4$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
Q_1 &= m s_{\\text{ice}} \\Delta T_1 = 3.0 \\times 2100 \\times 12 = 75.6\\text{ kJ} && \\text{(ice: } -12^\\circ\\text{C} \\to 0^\\circ\\text{C) } \\\\[6pt]
Q_2 &= m L_f = 3.0 \\times 3.35 \\times 10^5 = 1005.0\\text{ kJ} && \\text{(melting at } 0^\\circ\\text{C) } \\\\[6pt]
Q_3 &= m s_w \\Delta T_2 = 3.0 \\times 4186 \\times 100 = 1255.8\\text{ kJ} && \\text{(water: } 0^\\circ\\text{C} \\to 100^\\circ\\text{C) } \\\\[6pt]
Q_4 &= m L_v = 3.0 \\times 2.256 \\times 10^6 = 6768.0\\text{ kJ} && \\text{(boiling at } 100^\\circ\\text{C) } \\\\[6pt]
Q_{\\text{total}} &= 75.6 + 1005.0 + 1255.8 + 6768.0 = 9104.4\\text{ kJ}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$Q_{\\text{total}} = \\mathbf{9.1 \\times 10^6\\text{ J}}$ ($9104\\text{ kJ}$) &nbsp;&bull;&nbsp; <em>Insight:</em> Vaporisation ($Q_4$) alone consumes <strong>$74\\%$</strong> of the total energy!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-ex-5',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.6: Steady-State Steel–Copper Junction',
    sourceBadge: 'NCERT Example 10.6',
    pyqTag: 'Composite Rod Conduction • Junction T',
    questionDiagram: renderCh10ProblemDiagramHtml('ex106_q'),
    solutionDiagram: renderCh10ProblemDiagramHtml('ex106_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A steel rod ($L_1 = 15.0\\text{ cm}$, $K_1 = 50.2\\text{ W m}^{-1}\\text{ K}^{-1}$) and a copper rod ($L_2 = 10.0\\text{ cm}$, $K_2 = 385\\text{ W m}^{-1}\\text{ K}^{-1}$) are joined end-to-end inside an insulating sleeve between a $300^\\circ\\text{C}$ furnace and a $0^\\circ\\text{C}$ ice box.</p>
<p>If the steel rod has twice the cross-sectional area of the copper rod ($A_1 = 2A_2$), find the steady-state junction temperature $T$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 10.6 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$L_1 = 0.15\\text{ m},\\ K_1 = 50.2\\text{ W m}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$L_2 = 0.10\\text{ m},\\ K_2 = 385\\text{ W m}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$A_1 = 2A,\\ A_2 = A$</div>
<div class="flux-sol-given-item">$T_1 = 300^\\circ\\text{C},\\ T_2 = 0^\\circ\\text{C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>In steady state with insulated sides, heat current is identical through both rods: $H_1 = H_2$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{K_1 A_1 (300 - T)}{L_1} &= \\frac{K_2 A_2 (T - 0)}{L_2} \\\\[6pt]
\\frac{50.2(2A)(300 - T)}{0.15} &= \\frac{385(A)\\,T}{0.10} \\\\[6pt]
669.33(300 - T) &= 3850\\,T \\\\[6pt]
200800 &= 4519.33\\,T \\\\[6pt]
T &= \\frac{200800}{4519.33} = 44.43^\\circ\\text{C}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Junction Temperature:</strong> $T = \\mathbf{44.4^\\circ\\text{C}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Steel has much higher thermal resistance, so $85\\%$ of the drop occurs across steel.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-ex-6',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'examples',
    title: "NCERT Example 10.8: Newton's Law of Cooling (Hot Pan)",
    sourceBadge: 'NCERT Example 10.8',
    pyqTag: "Newton's Law of Cooling • Average Form",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A pan filled with hot food cools from $94^\\circ\\text{C}$ to $86^\\circ\\text{C}$ in $2\\text{ min}$ when the room temperature is $20^\\circ\\text{C}$.</p>
<p>How long will it take to cool from $71^\\circ\\text{C}$ to $69^\\circ\\text{C}$ under identical conditions?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 10.8 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Stage 1: $94^\\circ\\text{C} \\to 86^\\circ\\text{C}$ in $2\\text{ min}$</div>
<div class="flux-sol-given-item">Stage 2: $71^\\circ\\text{C} \\to 69^\\circ\\text{C}$ in $t$</div>
<div class="flux-sol-given-item">$T_s = 20^\\circ\\text{C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Average-temperature form: $(T_1 - T_2)/t = K\\,[(T_1 + T_2)/2 - T_s]$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{94 - 86}{2} &= K\\left(\\frac{94 + 86}{2} - 20\\right) \\implies 4 = 70\\,K \\implies K = \\frac{2}{35}\\text{ min}^{-1} \\\\[6pt]
\\frac{71 - 69}{t} &= \\left(\\frac{2}{35}\\right)\\left(\\frac{71 + 69}{2} - 20\\right) = \\left(\\frac{2}{35}\\right)(50) = \\frac{20}{7} \\\\[6pt]
t &= \\frac{2 \\times 7}{20} = 0.7\\text{ min} = 0.7 \\times 60\\text{ s} = 42\\text{ s}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$t = \\mathbf{42\\text{ s}}$ ($0.7\\text{ min}$) &nbsp;&bull;&nbsp; <em>Insight:</em> Cooling rate scales with excess temperature above the room, so convert $0.7\\text{ min}$ cleanly to seconds.</div>
</div>
</div>
</details>
</div>`,
  },

  /* ==========================================================================
     3. SELECTED NCERT EXERCISES (8 — Highest-Yield Latest NCERT Ch 10)
     ========================================================================== */
  {
    id: 'xi-10-exc-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.5: Steel Tape Calibration Trap on a Hot Day',
    sourceBadge: 'NCERT Ex. 10.5',
    pyqTag: 'Linear Expansion • Measurement Trap',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A steel tape $1\\text{ m}$ long is correctly calibrated at $27.0^\\circ\\text{C}$. The length of a steel rod measured by this tape is found to be $63.0\\text{ cm}$ on a hot day at $45.0^\\circ\\text{C}$ ($\\alpha_{\\text{steel}} = 1.20 \\times 10^{-5}\\text{ K}^{-1}$).</p>
<p>Find <strong>(a)</strong> the actual length of the steel rod on that hot day, and <strong>(b)</strong> the length of the same steel rod at $27.0^\\circ\\text{C}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.5 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$l_0 = 63.0\\text{ cm}$ (measured reading)</div>
<div class="flux-sol-given-item">$\\Delta T = 45.0 - 27.0 = 18.0^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$\\alpha_{\\text{steel}} = 1.20 \\times 10^{-5}\\text{ K}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>On a hot day, each $1\\text{ cm}$ mark on the expanded tape actually spans $(1 + \\alpha\\,\\Delta T)\\text{ cm}$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
l_{\\text{actual}}(45^\\circ\\text{C}) &= l_0\\,(1 + \\alpha\\,\\Delta T) \\\\[6pt]
&= 63.0\\,[1 + (1.20 \\times 10^{-5})(18.0)] \\\\[6pt]
&= 63.0 \\times 1.000216 = 63.0136\\text{ cm} \\approx 63.014\\text{ cm} \\\\[6pt]
l_{\\text{rod}}(27^\\circ\\text{C}) &= \\frac{l_{\\text{actual}}(45^\\circ\\text{C})}{1 + \\alpha\\,\\Delta T} = 63.0\\text{ cm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $\\mathbf{63.014\\text{ cm}}$ &nbsp;|&nbsp; <strong>(b)</strong> $\\mathbf{63.0\\text{ cm}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Because rod and tape are both steel, they expand and contract identically!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.6: Cooling a Steel Shaft with Dry Ice (Shrink Fitting)',
    sourceBadge: 'NCERT Ex. 10.6',
    pyqTag: 'Thermal Contraction • Dry Ice',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A large steel wheel is to be fitted onto a shaft of the same material. At $27^\\circ\\text{C}$, the outer diameter of the shaft is $8.70\\text{ cm}$ and the diameter of the central hole in the wheel is $8.69\\text{ cm}$.</p>
<p>The shaft is cooled using dry ice. At what temperature will the shaft just slip into the wheel? ($\\alpha_{\\text{steel}} = 1.20 \\times 10^{-5}\\text{ K}^{-1}$.) </p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.6 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$d_1 = 8.70\\text{ cm},\\ d_2 = 8.69\\text{ cm}$</div>
<div class="flux-sol-given-item">$\\Delta d = -0.01\\text{ cm}$</div>
<div class="flux-sol-given-item">$T_1 = 27^\\circ\\text{C},\\ \\alpha = 1.20 \\times 10^{-5}\\text{ K}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Thermal contraction obeys $\\Delta d = d_1\\,\\alpha\\,\\Delta T$ with $\\Delta d < 0$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta T &= \\frac{\\Delta d}{d_1\\,\\alpha} = \\frac{-0.01\\text{ cm}}{(8.70\\text{ cm})(1.20 \\times 10^{-5}\\text{ K}^{-1})} \\\\[6pt]
         &= \\frac{-0.01}{1.044 \\times 10^{-4}} = -95.79^\\circ\\text{C} \\\\[6pt]
T_2      &= 27^\\circ\\text{C} - 95.8^\\circ\\text{C} = -68.8^\\circ\\text{C}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$T_2 = \\mathbf{-68.8^\\circ\\text{C}}$ ($\\approx -69^\\circ\\text{C}$) &nbsp;&bull;&nbsp; <em>Insight:</em> Dry ice sublimes at $-78.5^\\circ\\text{C}$, easily cold enough for this fit!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.7: Hole Drilled in a Copper Sheet (Cavity Expansion)',
    sourceBadge: 'NCERT Ex. 10.7',
    pyqTag: 'Cavity Expansion Rule • Board Classic',
    questionDiagram: renderCh10ProblemDiagramHtml('exc107_q'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A hole is drilled in a copper sheet. The diameter of the hole is $d = 4.24\\text{ cm}$ at $27.0^\\circ\\text{C}$.</p>
<p>What is the change in the diameter of the hole when the sheet is heated to $227^\\circ\\text{C}$? ($\\alpha_{\\text{Cu}} = 1.70 \\times 10^{-5}\\text{ K}^{-1}$.) </p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.7 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$d = 4.24\\text{ cm}$</div>
<div class="flux-sol-given-item">$\\Delta T = 227 - 27.0 = 200^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$\\alpha_{\\text{Cu}} = 1.70 \\times 10^{-5}\\text{ K}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>A cavity in a solid expands like a solid disc of the same material: $\\Delta d = d\\,\\alpha_{\\text{Cu}}\\,\\Delta T$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta d &= d\\,\\alpha_{\\text{Cu}}\\,\\Delta T \\\\[6pt]
         &= (4.24\\text{ cm})(1.70 \\times 10^{-5}\\text{ K}^{-1})(200\\text{ K}) \\\\[6pt]
         &= 0.01442\\text{ cm} = 1.44 \\times 10^{-2}\\text{ cm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Increase in Diameter:</strong> $\\Delta d = \\mathbf{1.44 \\times 10^{-2}\\text{ cm}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> A heated hole <strong>always expands</strong>—never shrinks!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.8: Clamped Brass Wire Cooled to −39 °C',
    sourceBadge: 'NCERT Ex. 10.8',
    pyqTag: 'Thermal Stress & Tension • Length-Independent',
    questionDiagram: renderCh10ProblemDiagramHtml('exc108_q'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A brass wire $1.8\\text{ m}$ long at $27^\\circ\\text{C}$ is held taut with little tension between two rigid supports.</p>
<p>If the wire is cooled to $-39^\\circ\\text{C}$, what is the tension developed in it if its diameter is $2.0\\text{ mm}$? ($\\alpha_{\\text{brass}} = 2.0 \\times 10^{-5}\\text{ K}^{-1}$, $Y_{\\text{brass}} = 0.91 \\times 10^{11}\\text{ Pa}$.) </p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.8 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r = d/2 = 1.0 \\times 10^{-3}\\text{ m}$</div>
<div class="flux-sol-given-item">$|\\Delta T| = 27 - (-39) = 66\\text{ K}$</div>
<div class="flux-sol-given-item">$\\alpha = 2.0 \\times 10^{-5}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$Y = 0.91 \\times 10^{11}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Thermal tension $F = Y A \\alpha |\\Delta T|$, completely independent of wire length $L$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
A &= \\pi r^2 = \\pi(1.0 \\times 10^{-3}\\text{ m})^2 = 3.142 \\times 10^{-6}\\text{ m}^2 \\\\[6pt]
F &= Y A \\alpha |\\Delta T| \\\\[6pt]
  &= (0.91 \\times 10^{11}\\text{ Pa})(3.142 \\times 10^{-6}\\text{ m}^2)(2.0 \\times 10^{-5}\\text{ K}^{-1})(66\\text{ K}) \\\\[6pt]
  &= 377.4\\text{ N}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Thermal Tension:</strong> $F = \\mathbf{377\\text{ N}}$ ($\\approx 3.8 \\times 10^2\\text{ N}$) &nbsp;&bull;&nbsp; <em>Insight:</em> Wire length $1.8\\text{ m}$ cancels out completely!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-5',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.12: 10 kW Drilling Machine Heating an Aluminium Block',
    sourceBadge: 'NCERT Ex. 10.12',
    pyqTag: 'Mechanical Work to Heat • Specific Heat',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A $10\\text{ kW}$ drilling machine is used to drill a bore in a small aluminium block of mass $8.0\\text{ kg}$.</p>
<p>How much is the rise in temperature of the block in $2.5\\text{ min}$, assuming $50\\%$ of power is used up in heating the machine itself or lost to surroundings? ($s_{\\text{Al}} = 910\\text{ J kg}^{-1}\\text{ K}^{-1}$.) </p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.12 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$P = 10\\text{ kW} = 1.0 \\times 10^4\\text{ W}$</div>
<div class="flux-sol-given-item">$t = 2.5\\text{ min} = 150\\text{ s}$</div>
<div class="flux-sol-given-item">$m = 8.0\\text{ kg},\\ s_{\\text{Al}} = 910\\text{ J kg}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">Efficiency to block $= 50\\%$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Effective heat $Q = 0.50\\,P t = m s_{\\text{Al}}\\,\\Delta T$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
Q &= 0.50 \\times (1.0 \\times 10^4\\text{ W})(150\\text{ s}) = 7.5 \\times 10^5\\text{ J} \\\\[6pt]
\\Delta T &= \\frac{Q}{m s_{\\text{Al}}} = \\frac{7.5 \\times 10^5\\text{ J}}{(8.0\\text{ kg})(910\\text{ J kg}^{-1}\\text{ K}^{-1})} = 103.0^\\circ\\text{C}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\Delta T = \\mathbf{103^\\circ\\text{C}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Always convert drilling time from minutes to seconds before multiplying by watts.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-6',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.13: Red-Hot Copper Block Melting a Large Ice Block',
    sourceBadge: 'NCERT Ex. 10.13',
    pyqTag: 'Calorimetry • Latent Heat of Fusion',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A copper block of mass $2.5\\text{ kg}$ is heated in a furnace to $500^\\circ\\text{C}$ and then placed on a large ice block at $0^\\circ\\text{C}$.</p>
<p>What is the maximum amount of ice that can melt? ($s_{\\text{Cu}} = 390\\text{ J kg}^{-1}\\text{ K}^{-1}$, $L_f = 3.35 \\times 10^5\\text{ J kg}^{-1}$.) </p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.13 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m_{\\text{Cu}} = 2.5\\text{ kg},\\ \\Delta T = 500^\\circ\\text{C}$</div>
<div class="flux-sol-given-item">$s_{\\text{Cu}} = 390\\text{ J kg}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$L_f = 3.35 \\times 10^5\\text{ J kg}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Maximum ice melts when copper cools completely to $0^\\circ\\text{C}$: $m_{\\text{ice}} L_f = m_{\\text{Cu}} s_{\\text{Cu}} \\Delta T$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
Q_{\\text{lost}} &= (2.5\\text{ kg})(390\\text{ J kg}^{-1}\\text{ K}^{-1})(500\\text{ K}) = 4.875 \\times 10^5\\text{ J} \\\\[6pt]
m_{\\text{ice}} &= \\frac{Q_{\\text{lost}}}{L_f} = \\frac{4.875 \\times 10^5\\text{ J}}{3.35 \\times 10^5\\text{ J kg}^{-1}} = 1.455\\text{ kg}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$m_{\\text{ice}} = \\mathbf{1.46\\text{ kg}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> A "large" ice block stays locked at $0^\\circ\\text{C}$ throughout melting.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-7',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Ex. 10.18: Brass Boiler on a Gas Stove (Conduction + Boiling)',
    sourceBadge: 'NCERT Ex. 10.18',
    pyqTag: 'Fourier Conduction • Vaporisation Rate',
    questionDiagram: renderCh10ProblemDiagramHtml('exc1018_q'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A brass boiler has a base area of $0.15\\text{ m}^2$ and thickness $1.0\\text{ cm}$. It boils water at the rate of $6.0\\text{ kg min}^{-1}$ when placed on a gas stove.</p>
<p>Estimate the temperature $T_1$ of the part of the flame in contact with the boiler ($K_{\\text{brass}} = 109\\text{ W m}^{-1}\\text{ K}^{-1}$, $L_v = 2.256 \\times 10^6\\text{ J kg}^{-1}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.18 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$A = 0.15\\text{ m}^2,\\ L = 1.0 \\times 10^{-2}\\text{ m}$</div>
<div class="flux-sol-given-item">$dm/dt = 6.0 / 60 = 0.10\\text{ kg s}^{-1}$</div>
<div class="flux-sol-given-item">$K = 109\\text{ W m}^{-1}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$L_v = 2.256 \\times 10^6\\text{ J kg}^{-1},\\ T_2 = 100^\\circ\\text{C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Conducted heat current powers boiling: $H = (dm/dt) L_v = K A (T_1 - T_2) / L$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
H &= (0.10\\text{ kg s}^{-1})(2.256 \\times 10^6\\text{ J kg}^{-1}) = 2.256 \\times 10^5\\text{ W} \\\\[6pt]
T_1 - 100 &= \\frac{H L}{K A} = \\frac{(2.256 \\times 10^5\\text{ W})(0.01\\text{ m})}{(109\\text{ W m}^{-1}\\text{ K}^{-1})(0.15\\text{ m}^2)} = 138.0^\\circ\\text{C} \\\\[6pt]
T_1 &= 100^\\circ\\text{C} + 138.0^\\circ\\text{C} = 238^\\circ\\text{C}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Flame Contact Temperature:</strong> $T_1 = \\mathbf{238^\\circ\\text{C}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Convert boiling rate to $\\text{kg s}^{-1}$ so $H$ is directly in watts!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-exc-8',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'exercises',
    title: "NCERT Ex. 10.20: Body Cooling Under Newton's Law",
    sourceBadge: 'NCERT Ex. 10.20',
    pyqTag: "Newton's Law of Cooling • Two-Stage",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A body cools from $80^\\circ\\text{C}$ to $50^\\circ\\text{C}$ in $5\\text{ min}$ when the surrounding temperature is $20^\\circ\\text{C}$.</p>
<p>Calculate the time it takes to cool from $60^\\circ\\text{C}$ to $30^\\circ\\text{C}$ under the same conditions.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 10.20 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Stage 1: $80^\\circ\\text{C} \\to 50^\\circ\\text{C}$ in $5\\text{ min}$</div>
<div class="flux-sol-given-item">Stage 2: $60^\\circ\\text{C} \\to 30^\\circ\\text{C}$ in $t$</div>
<div class="flux-sol-given-item">$T_s = 20^\\circ\\text{C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Average-temperature form: $(T_1 - T_2)/t = K\\,[(T_1 + T_2)/2 - T_s]$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{80 - 50}{5} &= K\\left(\\frac{80 + 50}{2} - 20\\right) \\implies 6 = 45\\,K \\implies K = \\frac{2}{15}\\text{ min}^{-1} \\\\[6pt]
\\frac{60 - 30}{t} &= \\left(\\frac{2}{15}\\right)\\left(\\frac{60 + 30}{2} - 20\\right) = \\left(\\frac{2}{15}\\right)(25) = \\frac{10}{3} \\\\[6pt]
t &= \\frac{30 \\times 3}{10} = 9\\text{ min}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$t = \\mathbf{9\\text{ min}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Same $30^\\circ\\text{C}$ drop takes longer near room temperature because average excess drops from $45^\\circ\\text{C}$ to $25^\\circ\\text{C}$.</div>
</div>
</div>
</details>
</div>`,
  },

  /* ==========================================================================
     4. ★ CBQ (12 — HRW, Serway–Jewett, NEET, JEE Main & CBSE Formats)
     ========================================================================== */
  {
    id: 'xi-10-cbq-1',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 1: Pendulum Clock Thermal Drift in Summer',
    sourceBadge: 'Halliday–Resnick–Walker',
    pyqTag: 'Linear Expansion • Time Error',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A brass pendulum clock keeps accurate time at $20^\\circ\\text{C}$. If room temperature rises to $40^\\circ\\text{C}$ ($\\alpha = 2.0 \\times 10^{-5}\\text{ K}^{-1}$), prove that the clock runs <strong>slow</strong> and calculate the time lost per day ($86400\\text{ s}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>HRW &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$\\Delta T = 40 - 20 = 20\\text{ K}$</div>
<div class="flux-sol-given-item">$\\alpha = 2.0 \\times 10^{-5}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$t_{\\text{day}} = 86400\\text{ s}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Since $T = 2\\pi\\sqrt{L/g} \\propto L^{1/2}$, binomial approximation gives $\\Delta T / T = \\frac{1}{2}(\\Delta L / L) = \\frac{1}{2}\\alpha\\,\\Delta T$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{\\Delta T_{\\text{period}}}{T_{\\text{period}}} &= \\frac{1}{2}\\,\\alpha\\,\\Delta T = \\frac{1}{2}(2.0 \\times 10^{-5})(20) = 2.0 \\times 10^{-4} \\\\[6pt]
\\Delta t &= 2.0 \\times 10^{-4} \\times 86400\\text{ s} = 17.28\\text{ s day}^{-1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>Longer $L$ increases period $T$, so the clock runs <strong>slow</strong> and loses $\\mathbf{17.28\\text{ s per day}}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-2',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 2: Partial Melting Trap (100 g Ice + 100 g Warm Water)',
    sourceBadge: 'Halliday–Resnick–Walker',
    pyqTag: 'Phase-Budget Trap • Equilibrium T',
    solutionDiagram: renderCh10ProblemDiagramHtml('cbq2_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>$100\\text{ g}$ of ice at $0^\\circ\\text{C}$ is mixed with $100\\text{ g}$ of water at $40^\\circ\\text{C}$ in an insulated vessel ($s_w = 1\\text{ cal g}^{-1}\\text{ K}^{-1}$, $L_f = 80\\text{ cal g}^{-1}$).</p>
<p>Find the final equilibrium temperature and the exact masses of ice and liquid water present.</p>
</div>
<details class="flux-sol-drawer">
<summary>HRW &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Always compare max heat available from water cooling to $0^\\circ\\text{C}$ against heat needed to melt all ice!</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
Q_{\\text{avail}} &= m_w s_w \\Delta T = 100 \\times 1 \\times 40 = 4000\\text{ cal} \\\\[6pt]
Q_{\\text{melt,all}} &= m_{\\text{ice}} L_f = 100 \\times 80 = 8000\\text{ cal} \\\\[6pt]
m_{\\text{melted}} &= \\frac{Q_{\\text{avail}}}{L_f} = \\frac{4000\\text{ cal}}{80\\text{ cal g}^{-1}} = 50\\text{ g}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>Since $Q_{\\text{avail}} < Q_{\\text{melt,all}}$, equilibrium locks at $\\mathbf{0^\\circ\\text{C}}$ with <strong>$50\\text{ g}$ ice + $150\\text{ g}$ liquid water</strong>.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-3',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 3: Concrete Highway Expansion Joint & Thermal Stress',
    sourceBadge: 'Serway & Jewett',
    pyqTag: 'Expansion Gap • Compressive Stress',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Concrete highway slabs ($L = 25\\text{ m}$, $\\alpha = 1.2 \\times 10^{-5}\\text{ K}^{-1}$, $Y = 2.0 \\times 10^{10}\\text{ Pa}$) are laid end-to-end at $15^\\circ\\text{C}$ and experience summer temperatures up to $55^\\circ\\text{C}$.</p>
<p>Calculate <strong>(a)</strong> the minimum expansion gap needed between slabs, and <strong>(b)</strong> the compressive stress if no gap is left.</p>
</div>
<details class="flux-sol-drawer">
<summary>Serway &amp; Jewett &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$L = 25\\text{ m},\\ \\Delta T = 55 - 15 = 40\\text{ K}$</div>
<div class="flux-sol-given-item">$\\alpha = 1.2 \\times 10^{-5}\\text{ K}^{-1}$</div>
<div class="flux-sol-given-item">$Y = 2.0 \\times 10^{10}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta L &= L\\,\\alpha\\,\\Delta T = (25\\text{ m})(1.2 \\times 10^{-5}\\text{ K}^{-1})(40\\text{ K}) = 0.012\\text{ m} = 1.2\\text{ cm} \\\\[6pt]
\\sigma &= Y\\,\\alpha\\,\\Delta T = (2.0 \\times 10^{10}\\text{ Pa})(1.2 \\times 10^{-5}\\text{ K}^{-1})(40\\text{ K}) = 9.6 \\times 10^6\\text{ Pa}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> Minimum Gap: $\\mathbf{1.2\\text{ cm}}$ &nbsp;|&nbsp; <strong>(b)</strong> Compressive Stress: $\\mathbf{9.6\\text{ MPa}}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-4',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 4: Stellar Peak Wavelength & Luminosity Comparison',
    sourceBadge: 'Serway & Jewett',
    pyqTag: "Wien's Law • Stefan–Boltzmann Ratio",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Two blackbody stars $A$ ($T_A = 6000\\text{ K}$, radius $R_A$) and $B$ ($T_B = 3000\\text{ K}$, radius $R_B = 4R_A$) radiate into space.</p>
<p>Find <strong>(i)</strong> the peak wavelength ratio $\\lambda_{m,A} : \\lambda_{m,B}$, and <strong>(ii)</strong> the total radiated power (luminosity) ratio $P_A : P_B$.</p>
</div>
<details class="flux-sol-drawer">
<summary>Serway &amp; Jewett &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Wien's law: $\\lambda_m \\propto 1/T$. Stefan–Boltzmann power: $P = 4\\pi R^2 \\sigma T^4 \\propto R^2 T^4$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{\\lambda_{m,A}}{\\lambda_{m,B}} &= \\frac{T_B}{T_A} = \\frac{3000}{6000} = \\frac{1}{2} \\\\[6pt]
\\frac{P_A}{P_B} &= \\left(\\frac{R_A}{R_B}\\right)^2 \\left(\\frac{T_A}{T_B}\\right)^4 = \\left(\\frac{1}{4}\\right)^2 (2)^4 = \\frac{1}{16} \\times 16 = 1
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(i)</strong> $\\lambda_{m,A} : \\lambda_{m,B} = \\mathbf{1 : 2}$ &nbsp;|&nbsp; <strong>(ii)</strong> $P_A : P_B = \\mathbf{1 : 1}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Huge cool red giants can match a hotter compact star's luminosity!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-5',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 5: Constant Length Difference at All Temperatures',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Linear Expansion • Classic Algebra',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A brass rod ($\\alpha_1 = 2.0 \\times 10^{-5}\\text{ K}^{-1}$) and a steel rod ($\\alpha_2 = 1.2 \\times 10^{-5}\\text{ K}^{-1}$) maintain a constant length difference of $10\\text{ cm}$ at every temperature. Find their lengths.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>For $(L_2 - L_1)$ to stay constant for every $\\Delta T$, we require $\\Delta L_1 = \\Delta L_2 \\implies L_1\\alpha_1 = L_2\\alpha_2$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
L_1(2.0 \\times 10^{-5}) &= L_2(1.2 \\times 10^{-5}) \\implies \\frac{L_2}{L_1} = \\frac{2.0}{1.2} = \\frac{5}{3} \\\\[6pt]
L_2 - L_1 &= 10\\text{ cm} \\implies \\frac{5}{3}L_1 - L_1 = 10\\text{ cm} \\\\[6pt]
\\frac{2}{3}L_1 &= 10\\text{ cm} \\implies L_1 = 15\\text{ cm},\\qquad L_2 = 25\\text{ cm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$L_{\\text{brass}} = \\mathbf{15\\text{ cm}}$, &nbsp; $L_{\\text{steel}} = \\mathbf{25\\text{ cm}}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-6',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 6: Series vs. Parallel Heat Current Ratio',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Composite Rods • Thermal Resistance',
    questionDiagram: renderCh10ProblemDiagramHtml('cbq6_q'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Two identical rods (each length $L$, area $A$) of thermal conductivities $K$ and $3K$ are connected first in <strong>series</strong> and then in <strong>parallel</strong> across the same temperature difference $\\Delta T$. Find $H_{\\text{series}} : H_{\\text{parallel}}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
R_1 &= \\frac{L}{KA},\\qquad R_2 = \\frac{L}{3KA} = \\frac{R_1}{3} \\\\[6pt]
R_{\\text{series}} &= R_1 + \\frac{R_1}{3} = \\frac{4R_1}{3} \\implies H_{\\text{series}} = \\frac{3\\,\\Delta T}{4R_1} \\\\[6pt]
\\frac{1}{R_{\\text{parallel}}} &= \\frac{1}{R_1} + \\frac{3}{R_1} = \\frac{4}{R_1} \\implies H_{\\text{parallel}} = \\frac{4\\,\\Delta T}{R_1} \\\\[6pt]
\\frac{H_{\\text{series}}}{H_{\\text{parallel}}} &= \\frac{3/4}{4} = \\frac{3}{16}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$H_{\\text{series}} : H_{\\text{parallel}} = \\mathbf{3 : 16}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Parallel paths multiply heat current dramatically over series.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-7',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: "CBQ 7: Wien's Law & Radiative Flux of a Blue Star",
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Blackbody Spectrum • Power Scaling',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The Sun ($T_{\\text{Sun}} = 5800\\text{ K}$) emits maximum spectral intensity at $\\lambda_m = 500\\text{ nm}$. A blue-white star peaks at $250\\text{ nm}$. Find <strong>(a)</strong> the star's surface temperature, and <strong>(b)</strong> its surface flux ratio $E_{\\text{star}} / E_{\\text{Sun}}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
T_{\\text{star}} &= T_{\\text{Sun}} \\left(\\frac{\\lambda_{m,\\text{Sun}}}{\\lambda_{m,\\text{star}}}\\right) = 5800 \\times \\frac{500}{250} = 11600\\text{ K} \\\\[6pt]
\\frac{E_{\\text{star}}}{E_{\\text{Sun}}} &= \\left(\\frac{T_{\\text{star}}}{T_{\\text{Sun}}}\\right)^4 = 2^4 = 16
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $T_{\\text{star}} = \\mathbf{11600\\text{ K}}$ &nbsp;|&nbsp; <strong>(b)</strong> $E_{\\text{star}}/E_{\\text{Sun}} = \\mathbf{16}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-8',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 8: Three-Rod Thermal Y-Junction (Steady-State Node)',
    sourceBadge: 'JEE Main',
    pyqTag: 'Steady-State Node • Current Conservation',
    questionDiagram: renderCh10ProblemDiagramHtml('cbq8_q'),
    solutionDiagram: renderCh10ProblemDiagramHtml('cbq8_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Three identical rods (each length $L$, area $A$, conductivity $K$) meet at an insulated central junction $O$. Their outer ends are maintained at $90^\\circ\\text{C}$, $90^\\circ\\text{C}$, and $0^\\circ\\text{C}$. Find the steady-state temperature $T_O$ of junction $O$.</p>
</div>
<details class="flux-sol-drawer">
<summary>JEE Main &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Apply steady-state heat-current conservation (Kirchhoff's nodal law): $H_1 + H_2 = H_3$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{KA(90 - T_O)}{L} + \\frac{KA(90 - T_O)}{L} &= \\frac{KA(T_O - 0)}{L} \\\\[6pt]
(90 - T_O) + (90 - T_O) &= T_O \\\\[6pt]
180 &= 3\\,T_O \\implies T_O = 60^\\circ\\text{C}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Junction Temperature:</strong> $T_O = \\mathbf{60^\\circ\\text{C}}$ &nbsp;&bull;&nbsp; <em>Insight:</em> Identical rods make $T_O$ the simple arithmetic mean of the three end temperatures!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-9',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'CBQ 9: Solid vs. Hollow Copper Spheres Cooling',
    sourceBadge: 'JEE Main',
    pyqTag: 'Radiation Loss vs. Cooling Rate',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A solid copper sphere and a hollow copper sphere of identical outer radius $R$ are heated to the same temperature $T_0$ and placed in identical surroundings at $T_s$.</p>
<p>Compare <strong>(i)</strong> their initial rate of heat loss ($dQ/dt$), and <strong>(ii)</strong> their initial rate of cooling ($|dT/dt|$).</p>
</div>
<details class="flux-sol-drawer">
<summary>JEE Main &bull; Conceptual Proof</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
\\left|\\frac{dQ}{dt}\\right| &= e\\sigma A(T_0^4 - T_s^4) = 4\\pi R^2 e\\sigma(T_0^4 - T_s^4) && \\text{(identical } R, e, T_0, T_s\\text{)} \\\\[6pt]
\\left|\\frac{dT}{dt}\\right| &= \\frac{1}{ms}\\left|\\frac{dQ}{dt}\\right| \\propto \\frac{1}{m} && \\text{(since } m_{\\text{hollow}} < m_{\\text{solid}}\\text{)}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(i)</strong> Initial rate of heat loss is <strong>identical ($1 : 1$)</strong>. &nbsp;|&nbsp; <strong>(ii)</strong> The <strong>hollow sphere cools faster</strong> because of its smaller mass and heat capacity.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-10',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'CBQ 10: Two-Substance Heating Curve Diagnostic (P vs. Q)',
    sourceBadge: 'CBSE Graph-Based CBQ',
    pyqTag: 'Heating Curve • Slope & Plateau Analysis',
    questionDiagram: renderCh10ProblemDiagramHtml('cbq10_q'),
    solutionDiagram: renderCh10ProblemDiagramHtml('cbq10_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Equal masses ($1\\text{ kg}$) of <strong>Substance P</strong> and <strong>Substance Q</strong> are heated from the solid state to the liquid state at identical scales. From the graph, identify:</p>
<p><strong>(i)</strong> higher solid specific heat, <strong>(ii)</strong> higher melting point, <strong>(iii)</strong> greater latent heat of fusion, and <strong>(iv)</strong> why temperature remains constant along the horizontal segments.</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE Graph CBQ &bull; Complete Diagnostic</summary>
<div class="flux-sol-body">
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>
<p><strong>(i) Higher solid specific heat:</strong> <strong>Q</strong> (gentler solid slope; since slope $= 1/(ms)$, smaller slope means larger $s$).</p>
<p><strong>(ii) Higher melting point:</strong> <strong>Q</strong> (its horizontal plateau lies at a higher temperature $T$).</p>
<p><strong>(iii) Greater latent heat of fusion:</strong> <strong>Q</strong> (its horizontal plateau is visibly wider: $Q_Q > Q_P \\implies L_{f,Q} > L_{f,P}$).</p>
<p><strong>(iv) Constant plateau temperature:</strong> Supplied heat breaks intermolecular bonds, increasing <strong>potential energy</strong> rather than average molecular kinetic energy.</p>
</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-11',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'ar-case',
    title: 'CBQ 11: Assertion–Reason — Frozen Lake & Aquatic Life',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'Anomalous Water • Board Classic',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p><strong>Assertion (A):</strong> In freezing winter climates, water at the bottom of a deep frozen lake stays liquid at $4^\\circ\\text{C}$ even when surface ice is below $0^\\circ\\text{C}$.</p>
<p><strong>Reason (R):</strong> Water has maximum density at $4^\\circ\\text{C}$ and ice is a poor thermal conductor.</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE Assertion–Reason &bull; Verified Answer</summary>
<div class="flux-sol-body">
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Both A and R are true, and R is the correct explanation of A.</strong> Denser $4^\\circ\\text{C}$ water sinks to the lake bed while colder water rises to freeze into an insulating surface ice cap that prevents deeper freezing.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xi-10-cbq-12',
    classLevel: 'XI',
    chapterNum: 10,
    category: 'competitive',
    cbqGroup: 'ar-case',
    title: 'CBQ 12: Case-Study — Dewar Flask, Altitude Cooking & Kettle',
    sourceBadge: 'CBSE Case Study',
    pyqTag: 'Radiation • Boiling Point • Heating Time',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p><strong>(i)</strong> Explain how evacuated glass walls, silvered inner surfaces, and cork/plastic supports suppress heat loss in a Dewar (thermos) flask.</p>
<p><strong>(ii)</strong> Why does water boil below $100^\\circ\\text{C}$ on high mountains, and how does a pressure cooker overcome this?</p>
<p><strong>(iii)</strong> A $2.0\\text{ kW}$ immersion heater ($84\\%$ efficient) heats $1.0\\text{ kg}$ of water from $20^\\circ\\text{C}$ to $100^\\circ\\text{C}$ ($s_w = 4200\\text{ J kg}^{-1}\\text{ K}^{-1}$). Calculate the time required.</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE Case Study &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
Q &= m s_w \\Delta T = (1.0\\text{ kg})(4200\\text{ J kg}^{-1}\\text{ K}^{-1})(80\\text{ K}) = 3.36 \\times 10^5\\text{ J} \\\\[6pt]
P_{\\text{eff}} &= 0.84 \\times 2000\\text{ W} = 1680\\text{ W} \\\\[6pt]
t &= \\frac{Q}{P_{\\text{eff}}} = \\frac{3.36 \\times 10^5\\text{ J}}{1680\\text{ W}} = 200\\text{ s}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>
<p><strong>(i)</strong> Vacuum blocks <strong>conduction &amp; convection</strong>; silvered faces minimize <strong>radiation</strong>; cork/plastic supports cut neck/base conduction.</p>
<p><strong>(ii)</strong> Lower mountain pressure lowers the boiling point below $100^\\circ\\text{C}$; a pressure cooker traps steam above $1\\text{ atm}$, raising boiling point to $\\sim 120^\\circ\\text{C}$.</p>
<p><strong>(iii)</strong> Time Required: $t = \\mathbf{200\\text{ s}}$ ($3\\text{ min } 20\\text{ s}$).</p>
</div>
</div>
</div>
</details>
</div>`,
  },
];
