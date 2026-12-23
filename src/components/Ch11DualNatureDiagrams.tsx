import React from 'react';

export interface Ch11DiagramEntry {
  caption?: string;
  svg: string;
}

const plateWrap = (svg: string, caption?: string): string => {
  const capHtml = caption
    ? `<figcaption class="ch8-diag-cap">${caption}</figcaption>`
    : '';
  return `<figure class="ch8-diag-plate">${svg}${capHtml}</figure>`;
};

/** Samples a clean transverse sine wave along segment (x1,y1)->(x2,y2) for UV / monochromatic rays. */
function photonWavePath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  amp = 3.0,
  cycles = 3.5,
  samples = 42
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const taper = t > 0.86 ? (1 - t) / 0.14 : 1;
    const w = Math.sin(t * cycles * 2 * Math.PI) * amp * taper;
    const px = x1 + dx * t + nx * w;
    const py = y1 + dy * t + ny * w;
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * Publication-grade NCERT-style SVG diagrams for Class XII Chapter 11
 * (Dual Nature of Radiation and Matter) — Phase 1 (Figs. 11.1 – 11.4).
 *
 * Uses existing .ch8-diag-plate / .d8-ink* theme-aware classes so both
 * Light and Dark modes render with crisp textbook contrast.
 * All SVG subscripts use kebab-case <tspan baseline-shift="sub"> so they
 * render accurately inside raw innerHTML and React alike (zero raw underscores).
 */
export const CH11_DUAL_NATURE_DIAGRAMS: Record<string, Ch11DiagramEntry> = {
  fig_11_1_photoelectric_setup: {
    caption:
      '<strong>Figure 11.1 (NCERT):</strong> Experimental arrangement for studying the photoelectric effect. Monochromatic light enters the evacuated quartz tube through window <em>W</em> and strikes the photosensitive emitter <em>C</em>; ejected photoelectrons travel to collector <em>A</em>, whose polarity is reversed via the commutator and tuned by the potential divider. Photocurrent is read on the microammeter (μA) and potential on the voltmeter (V).',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 318" role="img" aria-label="NCERT experimental setup for photoelectric effect showing evacuated quartz tube, window W, emitter C, collector A, microammeter, voltmeter, commutator, potential divider, and battery">
      <defs>
        <marker id="d11-arr-rose" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0,0 7,2.5 0,5" fill="#e11d48"/>
        </marker>
        <marker id="d11-arr-blue" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0,0 7,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d11-arr-amber" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#d97706"/>
        </marker>
        <linearGradient id="d11-tube-tint" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.16"/>
          <stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#0284c7" stop-opacity="0.14"/>
        </linearGradient>
      </defs>

      <!-- Title -->
      <text x="320" y="21" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Experimental Setup for Photoelectric Effect</text>

      <!-- Evacuated Quartz / Glass Tube -->
      <rect x="200" y="72" width="248" height="72" rx="36" fill="url(#d11-tube-tint)" stroke="#0284c7" stroke-width="2"/>
      <!-- Subtle tube glass sheen -->
      <path d="M 232 81 L 416 81" stroke="#38bdf8" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>

      <!-- Quartz Window W protruding at top-left-center -->
      <path d="M 294 72 L 284 52 L 326 52 L 316 72" fill="#ede9fe" fill-opacity="0.55" stroke="#7c3aed" stroke-width="1.8"/>
      <line x1="284" y1="52" x2="326" y2="52" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/>
      <text x="334" y="61" text-anchor="start" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" fill="#7c3aed">Quartz window W</text>

      <!-- Incoming Monochromatic / UV Photon Waves -->
      <path d="${photonWavePath(264, 34, 244, 96, 2.8, 3.2)}" fill="none" stroke="#e11d48" stroke-width="1.8" marker-end="url(#d11-arr-rose)"/>
      <path d="${photonWavePath(286, 32, 248, 114, 2.8, 3.6)}" fill="none" stroke="#e11d48" stroke-width="1.8" marker-end="url(#d11-arr-rose)"/>
      <text x="256" y="42" text-anchor="end" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" fill="#e11d48">Monochromatic</text>
      <text x="256" y="54" text-anchor="end" font-size="9.5" font-weight="600" font-family="Inter, sans-serif" fill="#e11d48">light (hν)</text>

      <!-- Concave Photosensitive Emitter Plate C (left) -->
      <path d="M 234 88 Q 250 108 234 128" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
      <text x="224" y="96" text-anchor="end" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">C</text>
      <text x="242" y="159" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Emitter</text>

      <!-- Collector Plate A (right) -->
      <line x1="414" y1="88" x2="414" y2="128" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
      <text x="424" y="96" text-anchor="start" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" fill="#059669">A</text>
      <text x="406" y="159" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#059669">Collector</text>

      <!-- Ejected Photoelectrons -->
      <circle cx="282" cy="100" r="3.2" fill="#0284c7"/>
      <line x1="288" y1="100" x2="330" y2="100" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#d11-arr-blue)"/>
      <circle cx="342" cy="116" r="3.2" fill="#0284c7"/>
      <line x1="348" y1="116" x2="394" y2="116" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#d11-arr-blue)"/>
      <text x="336" y="91" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Photoelectrons (e⁻)</text>
      <text x="324" y="138" text-anchor="middle" font-size="8.1" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Evacuated quartz tube</text>

      <!-- Main Circuit Outer Wires -->
      <polyline points="241,108 106,108 106,222 134,222" fill="none" class="d8-ink-s" stroke-width="1.9"/>
      <polyline points="414,108 548,108 548,222 454,222" fill="none" class="d8-ink-s" stroke-width="1.9"/>

      <!-- Microammeter (uA) on right branch -->
      <circle cx="496" cy="108" r="15" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="496" y="112" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Inter, sans-serif" fill="#047857">μA</text>
      <text x="496" y="85" text-anchor="middle" font-size="8.5" font-weight="700" font-family="Inter, sans-serif" fill="#059669">Microammeter</text>

      <!-- Voltmeter (V) in parallel across C and A -->
      <circle cx="152" cy="108" r="2.8" class="d8-ink-f"/>
      <circle cx="462" cy="108" r="2.8" class="d8-ink-f"/>
      <polyline points="152,108 152,174 302,174" fill="none" stroke="#64748b" stroke-width="1.5"/>
      <polyline points="334,174 462,174 462,108" fill="none" stroke="#64748b" stroke-width="1.5"/>
      <circle cx="318" cy="174" r="14.5" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="318" y="178.5" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">V</text>
      <text x="318" y="198" text-anchor="middle" font-size="8.3" font-weight="700" font-family="Inter, sans-serif" fill="#0284c7">Voltmeter</text>

      <!-- Commutator (Polarity Reversing Switch) -->
      <rect x="134" y="205" width="60" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <circle cx="144" cy="215" r="2.4" fill="#b45309"/>
      <circle cx="144" cy="229" r="2.4" fill="#b45309"/>
      <circle cx="184" cy="215" r="2.4" fill="#b45309"/>
      <circle cx="184" cy="229" r="2.4" fill="#b45309"/>
      <line x1="146" y1="215" x2="182" y2="215" stroke="#b45309" stroke-width="1.5"/>
      <line x1="146" y1="229" x2="182" y2="229" stroke="#b45309" stroke-width="1.5"/>
      <line x1="146" y1="216" x2="182" y2="228" stroke="#b45309" stroke-width="1.1" stroke-dasharray="3 2"/>
      <line x1="146" y1="228" x2="182" y2="216" stroke="#b45309" stroke-width="1.1" stroke-dasharray="3 2"/>
      <text x="164" y="254" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Commutator</text>
      <text x="164" y="265" text-anchor="middle" font-size="7.9" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">(reverses polarity)</text>

      <!-- Wire from Commutator to Rheostat Slider -->
      <polyline points="194,222 252,222" fill="none" class="d8-ink-s" stroke-width="1.9"/>

      <!-- Potential Divider (Rheostat Zig-Zag Resistor) -->
      <path d="M 252 222 L 266 222 L 274 214 L 288 230 L 302 214 L 316 230 L 330 214 L 344 230 L 358 214 L 372 230 L 386 214 L 400 230 L 414 214 L 428 230 L 436 222 L 454 222" fill="none" class="d8-ink-s" stroke-width="2" stroke-linejoin="round"/>
      <!-- Sliding tap from top onto rheostat -->
      <polyline points="358,174 358,205" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#d11-arr-amber)"/>
      <circle cx="358" cy="174" r="2.6" fill="#d97706"/>
      <text x="358" y="246" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Potential Divider (Rheostat)</text>

      <!-- DC Battery across Rheostat ends -->
      <polyline points="252,222 252,282 340,282" fill="none" class="d8-ink-s" stroke-width="1.8"/>
      <polyline points="358,282 454,282 454,222" fill="none" class="d8-ink-s" stroke-width="1.8"/>
      <!-- Battery long (+) and short (-) plates -->
      <line x1="340" y1="268" x2="340" y2="296" class="d8-ink-s" stroke-width="2.4"/>
      <line x1="358" y1="274" x2="358" y2="290" class="d8-ink-s" stroke-width="3.6"/>
      <text x="328" y="274" text-anchor="end" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">+</text>
      <text x="369" y="274" text-anchor="start" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">−</text>
      <text x="349" y="308" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Variable DC Battery</text>
    </svg>`,
  },

  fig_11_2_current_vs_intensity: {
    caption:
      '<strong>Figure 11.2 (NCERT):</strong> Variation of photoelectric current (<em>I</em><sub>p</sub>) with intensity of incident light (<em>I</em>) at fixed frequency (<em>ν</em> &gt; <em>ν</em><sub>0</sub>) and fixed accelerating potential (+<em>V</em>). The straight line through the origin confirms <em>I</em><sub>p</sub> ∝ <em>I</em>.',
    svg: `<svg class="w-full max-w-[540px] mx-auto h-auto block" viewBox="0 0 540 272" role="img" aria-label="Graph of photoelectric current versus intensity of light showing a straight line passing cleanly through the origin">
      <defs>
        <pattern id="d11-grid-int" width="44" height="36" patternUnits="userSpaceOnUse" x="108" y="54">
          <path d="M 44 0 L 0 0 0 36" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- Title -->
      <text x="270" y="22" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Effect of Light Intensity on Photocurrent</text>

      <!-- Plot grid strictly inside quadrant I -->
      <rect x="108" y="54" width="352" height="162" fill="url(#d11-grid-int)" class="d8-ink"/>

      <!-- Zero-overhang axes strictly from O = (108, 216) -->
      <line x1="108" y1="216" x2="478" y2="216" class="d8-ink-s" stroke-width="1.9"/>
      <polygon points="478,211.5 488,216 478,220.5" class="d8-ink-f"/>
      <line x1="108" y1="216" x2="108" y2="48" class="d8-ink-s" stroke-width="1.9"/>
      <polygon points="103.5,48 108,38 112.5,48" class="d8-ink-f"/>

      <!-- Origin & Axis Labels -->
      <text x="98" y="228" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="292" y="246" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Intensity of light (I) →</text>
      <text x="96" y="54" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">I<tspan baseline-shift="sub" font-size="8">p</tspan></text>
      <text x="56" y="136" text-anchor="middle" font-size="10" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 56 136)">Photoelectric current (I<tspan baseline-shift="sub" font-size="7.6">p</tspan>) ↑</text>

      <!-- Fixed Condition Pill -->
      <rect x="314" y="42" width="152" height="22" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
      <text x="390" y="56.5" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#1d4ed8">Fixed ν &gt; ν<tspan baseline-shift="sub" font-size="7">0</tspan>, fixed +V</text>

      <!-- Exact straight line passing through O(108, 216) -->
      <line x1="108" y1="216" x2="438" y2="72" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Representative data points strictly on the line y = 216 - (144/330)*(x-108) -->
      <circle cx="108" cy="216" r="4" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="196" cy="177.6" r="3.6" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="284" cy="139.2" r="3.6" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="372" cy="100.8" r="3.6" fill="#0284c7" stroke="#ffffff" stroke-width="1.2"/>

      <!-- Proportionality pill -->
      <rect x="190" y="92" width="110" height="26" rx="8" fill="#ecfdf5" stroke="#34d399" stroke-width="1.2"/>
      <text x="245" y="109" text-anchor="middle" font-size="11.2" font-weight="800" font-family="Inter, sans-serif" fill="#047857">I<tspan baseline-shift="sub" font-size="8">p</tspan> ∝ I</text>

      <!-- Subtle dashed pointer to line -->
      <line x1="286" y1="118" x2="298" y2="132" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
    </svg>`,
  },

  fig_11_3_current_vs_potential_intensity: {
    caption:
      '<strong>Figure 11.3 (NCERT):</strong> Photocurrent (<em>I</em><sub>p</sub>) versus collector plate potential (<em>V</em>) for three light intensities (<em>I</em><sub>3</sub> &gt; <em>I</em><sub>2</sub> &gt; <em>I</em><sub>1</sub>) at fixed frequency <em>ν</em> &gt; <em>ν</em><sub>0</sub>. Saturation current rises proportionally with intensity, while all three curves converge at the exact same stopping potential −<em>V</em><sub>0</sub>.',
    svg: `<svg class="w-full max-w-[600px] mx-auto h-auto block" viewBox="0 0 600 292" role="img" aria-label="Photocurrent versus collector potential graph for three intensities I1, I2, I3 converging at the same stopping potential minus V0">
      <defs>
        <pattern id="d11-grid-pot-i" width="44" height="34" patternUnits="userSpaceOnUse" x="64" y="54">
          <path d="M 44 0 L 0 0 0 34" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- Title -->
      <text x="300" y="21" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Photocurrent vs. Collector Potential (Varying Intensity)</text>

      <!-- Plot grid strictly above Ip = 0 -->
      <rect x="64" y="54" width="462" height="170" fill="url(#d11-grid-pot-i)" class="d8-ink"/>

      <!-- 2-quadrant horizontal axis V (retarding left, accelerating right) -->
      <line x1="56" y1="224" x2="538" y2="224" class="d8-ink-s" stroke-width="1.9"/>
      <polygon points="56,219.5 46,224 56,228.5" class="d8-ink-f"/>
      <polygon points="538,219.5 548,224 538,228.5" class="d8-ink-f"/>

      <!-- Vertical Ip axis strictly from V = 0, Ip = 0 upward (zero overhang below axis) -->
      <line x1="296" y1="224" x2="296" y2="48" class="d8-ink-s" stroke-width="1.9"/>
      <polygon points="291.5,48 296,38 300.5,48" class="d8-ink-f"/>

      <!-- Axis labels -->
      <text x="296" y="241" text-anchor="middle" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="286" y="50" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">I<tspan baseline-shift="sub" font-size="8">p</tspan></text>
      <text x="150" y="264" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">← Retarding potential (−V)</text>
      <text x="438" y="264" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Accelerating potential (+V) →</text>

      <!-- Condition pill -->
      <rect x="74" y="42" width="144" height="22" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.1"/>
      <text x="146" y="56.5" text-anchor="middle" font-size="9.1" font-weight="700" font-family="Inter, sans-serif" fill="#b91c1c">I<tspan baseline-shift="sub" font-size="6.8">3</tspan> &gt; I<tspan baseline-shift="sub" font-size="6.8">2</tspan> &gt; I<tspan baseline-shift="sub" font-size="6.8">1</tspan> &middot; Fixed ν</text>

      <!-- Saturation current guide label -->
      <text x="442" y="73" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Saturation current</text>

      <!-- Three curves converging at single exact point (-V0) = (158, 224) -->
      <!-- I1 (emerald, lowest) -->
      <path d="M 158 224 C 216 222, 266 170, 366 170 L 520 170" fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round"/>
      <!-- I2 (blue, middle) -->
      <path d="M 158 224 C 214 218, 264 128, 370 128 L 520 128" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <!-- I3 (crimson, highest) -->
      <path d="M 158 224 C 208 212, 262 86, 376 86 L 520 86" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Common stopping potential marker at (158, 224) -->
      <circle cx="158" cy="224" r="9" fill="#e11d48" opacity="0.16"/>
      <circle cx="158" cy="224" r="4.6" fill="#e11d48" stroke="#ffffff" stroke-width="1.5"/>
      <text x="158" y="242" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">−V<tspan baseline-shift="sub" font-size="8">0</tspan></text>

      <!-- Curve right-side labels -->
      <text x="528" y="90" text-anchor="start" font-size="10.8" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">I<tspan baseline-shift="sub" font-size="8">3</tspan></text>
      <text x="528" y="132" text-anchor="start" font-size="10.8" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">I<tspan baseline-shift="sub" font-size="8">2</tspan></text>
      <text x="528" y="174" text-anchor="start" font-size="10.8" font-weight="800" font-family="Inter, sans-serif" fill="#059669">I<tspan baseline-shift="sub" font-size="8">1</tspan></text>

      <!-- Bottom takeaway pill -->
      <text x="300" y="283" text-anchor="middle" font-size="8.8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">Same stopping potential −V₀ ⇒ Kₘₐₓ is independent of intensity I</text>
    </svg>`,
  },

  fig_11_4_current_vs_potential_frequency: {
    caption:
      '<strong>Figure 11.4 (NCERT):</strong> Photocurrent (<em>I</em><sub>p</sub>) versus collector plate potential (<em>V</em>) for three frequencies (<em>ν</em><sub>3</sub> &gt; <em>ν</em><sub>2</sub> &gt; <em>ν</em><sub>1</sub>) at constant saturation current. Higher frequency produces a more negative stopping potential (|<em>V</em><sub>03</sub>| &gt; |<em>V</em><sub>02</sub>| &gt; |<em>V</em><sub>01</sub>|), proving <em>K</em><sub>max</sub> increases with <em>ν</em>.',
    svg: `<svg class="w-full max-w-[600px] mx-auto h-auto block" viewBox="0 0 600 292" role="img" aria-label="Photocurrent versus collector potential graph for three frequencies nu1, nu2, nu3 with distinct stopping potentials and the same saturation current plateau">
      <defs>
        <pattern id="d11-grid-pot-f" width="44" height="34" patternUnits="userSpaceOnUse" x="64" y="54">
          <path d="M 44 0 L 0 0 0 34" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- Title -->
      <text x="300" y="21" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Photocurrent vs. Collector Potential (Varying Frequency)</text>

      <!-- Plot grid strictly above Ip = 0 -->
      <rect x="64" y="54" width="462" height="170" fill="url(#d11-grid-pot-f)" class="d8-ink"/>

      <!-- 2-quadrant horizontal axis V -->
      <line x1="56" y1="224" x2="538" y2="224" class="d8-ink-s" stroke-width="1.9"/>
      <polygon points="56,219.5 46,224 56,228.5" class="d8-ink-f"/>
      <polygon points="538,219.5 548,224 538,228.5" class="d8-ink-f"/>

      <!-- Vertical Ip axis strictly from V = 0, Ip = 0 upward -->
      <line x1="340" y1="224" x2="340" y2="48" class="d8-ink-s" stroke-width="1.9"/>
      <polygon points="335.5,48 340,38 344.5,48" class="d8-ink-f"/>

      <!-- Axis labels -->
      <text x="340" y="241" text-anchor="middle" font-size="9.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="330" y="50" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">I<tspan baseline-shift="sub" font-size="8">p</tspan></text>
      <text x="176" y="264" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">← Retarding potential (−V)</text>
      <text x="454" y="264" text-anchor="middle" font-size="9.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Accelerating potential (+V) →</text>

      <!-- Condition pill -->
      <rect x="74" y="42" width="152" height="22" rx="7" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.1"/>
      <text x="150" y="56.5" text-anchor="middle" font-size="9.1" font-weight="700" font-family="Inter, sans-serif" fill="#6d28d9">ν<tspan baseline-shift="sub" font-size="6.8">3</tspan> &gt; ν<tspan baseline-shift="sub" font-size="6.8">2</tspan> &gt; ν<tspan baseline-shift="sub" font-size="6.8">1</tspan> &middot; Fixed I<tspan baseline-shift="sub" font-size="6.8">sat</tspan></text>

      <!-- Three curves with distinct stopping potentials merging into same plateau y = 102 -->
      <!-- nu3 (crimson, most negative -V03 = 104) -->
      <path d="M 104 224 C 174 214, 248 102, 392 102 L 522 102" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
      <!-- nu2 (blue, middle -V02 = 178) -->
      <path d="M 178 224 C 228 214, 286 102, 392 102 L 522 102" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <!-- nu1 (emerald, least negative -V01 = 252) -->
      <path d="M 252 224 C 282 214, 316 102, 392 102 L 522 102" fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Shared Saturation label -->
      <text x="456" y="90" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Same saturation current</text>

      <!-- Distinct Stopping Potential Markers (well-spaced 74px apart) -->
      <circle cx="104" cy="224" r="4.3" fill="#e11d48" stroke="#ffffff" stroke-width="1.4"/>
      <text x="104" y="242" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">−V<tspan baseline-shift="sub" font-size="7.6">03</tspan></text>

      <circle cx="178" cy="224" r="4.3" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>
      <text x="178" y="242" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">−V<tspan baseline-shift="sub" font-size="7.6">02</tspan></text>

      <circle cx="252" cy="224" r="4.3" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>
      <text x="252" y="242" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#047857">−V<tspan baseline-shift="sub" font-size="7.6">01</tspan></text>

      <!-- Clean frequency tags on rising shoulders -->
      <text x="180" y="148" text-anchor="end" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#e11d48">ν<tspan baseline-shift="sub" font-size="8">3</tspan></text>
      <text x="234" y="160" text-anchor="end" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#0284c7">ν<tspan baseline-shift="sub" font-size="8">2</tspan></text>
      <text x="292" y="172" text-anchor="end" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#059669">ν<tspan baseline-shift="sub" font-size="8">1</tspan></text>

      <!-- Bottom takeaway -->
      <text x="300" y="283" text-anchor="middle" font-size="8.8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">Higher frequency ν ⇒ more negative stopping potential (−V₀₃ &lt; −V₀₂ &lt; −V₀₁)</text>
    </svg>`,
  },
};

export function renderCh11DiagramHtml(id: keyof typeof CH11_DUAL_NATURE_DIAGRAMS): string {
  const entry = CH11_DUAL_NATURE_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch11DualNatureDiagram: React.FC<{ id: keyof typeof CH11_DUAL_NATURE_DIAGRAMS }> = ({ id }) => {
  const html = renderCh11DiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
