import React from 'react';

export interface Ch12DiagramEntry {
  caption?: string;
  svg: string;
}

const plateWrap = (svg: string, caption?: string): string => {
  const capHtml = caption
    ? `<figcaption class="ch8-diag-cap">${caption}</figcaption>`
    : '';
  return `<figure class="ch8-diag-plate">${svg}${capHtml}</figure>`;
};

/** Generates exact log10(1 / sin^4(theta/2)) Rutherford curve path & data points for Fig 12.1(b). */
function buildRutherfordLogCurve(x0: number, x1: number, yTop: number, yBot: number): {
  path: string;
  dots: Array<{ x: number; y: number }>;
} {
  const thMin = 15;
  const thMax = 180;
  const maxLog = 3.55; // log10(1/sin^4(7.5 deg)) ≈ 3.53
  const toX = (th: number) => x0 + ((th - thMin) / (thMax - thMin)) * (x1 - x0);
  const toY = (th: number) => {
    const s = Math.sin(((th / 2) * Math.PI) / 180);
    const val = Math.log10(1 / Math.pow(s, 4));
    const clamped = Math.max(0, Math.min(maxLog, val));
    return yBot - (clamped / maxLog) * (yBot - yTop);
  };

  const pts: string[] = [];
  for (let th = thMin; th <= thMax; th += 2.5) {
    pts.push(`${th === thMin ? 'M' : 'L'} ${toX(th).toFixed(1)} ${toY(th).toFixed(1)}`);
  }
  const sampleAngles = [20, 32, 46, 64, 86, 112, 140, 168];
  const dots = sampleAngles.map((th) => ({ x: toX(th), y: toY(th) }));
  return { path: pts.join(' '), dots };
}

const rCurve = buildRutherfordLogCurve(388, 594, 58, 210);

/** Converts hydrogen Balmer visible wavelength (400–700 nm) to exact SVG x coordinate. */
const specX = (nm: number): number => 58 + ((nm - 400) / 300) * 520;

/**
 * Publication-grade NCERT-style SVG diagrams for Class XII Chapter 12 (Atoms) —
 * Phase 1 (Figures 12.1 – 12.3).
 *
 * Uses .ch8-diag-plate / .d8-ink* theme-aware classes for Light & Dark modes.
 * Zero raw underscores in SVG text (always kebab-case <tspan baseline-shift="sub">).
 */
export const CH12_ATOMS_DIAGRAMS: Record<string, Ch12DiagramEntry> = {
  fig_12_1_geiger_marsden_setup_curve: {
    caption:
      '<strong>Figure 12.1 (NCERT):</strong> <strong>(a)</strong> Geiger–Marsden α-scattering apparatus with lead-collimated <sup>214</sup>Bi source, ultra-thin gold foil, and rotatable ZnS fluorescent screen + microscope; <strong>(b)</strong> Exact Rutherford scattering curve showing <em>N</em>(<em>θ</em>) ∝ 1/sin<sup>4</sup>(<em>θ</em>/2) plunging steeply on a logarithmic vertical scale.',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 286" role="img" aria-label="Two-panel diagram showing Geiger-Marsden gold foil experimental setup and Rutherford scattering curve N(theta) versus scattering angle">
      <defs>
        <marker id="d12-arr-a" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#d97706"/>
        </marker>
        <marker id="d12-arr-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d12-arr-e" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#059669"/>
        </marker>
        <pattern id="d12-grid-r" width="34.3" height="30.4" patternUnits="userSpaceOnUse" x="388" y="58">
          <path d="M 34.3 0 L 0 0 0 30.4" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- PANEL (a): EXPERIMENTAL SETUP -->
      <rect x="12" y="12" width="302" height="262" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="163" y="32" text-anchor="middle" font-size="11.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Geiger–Marsden Setup (1911)</text>

      <!-- Lead Shield Box & 214Bi Source -->
      <rect x="26" y="126" width="52" height="50" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
      <rect x="44" y="145" width="35" height="12" fill="#f8fafc"/>
      <circle cx="42" cy="151" r="7" fill="#e11d48" stroke="#be123c" stroke-width="1.4"/>
      <text x="52" y="118" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">²¹⁴Bi α-source</text>
      <text x="52" y="191" text-anchor="middle" font-size="8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Lead shield</text>

      <!-- Lead Collimator Bricks -->
      <rect x="98" y="118" width="16" height="26" rx="2" fill="#64748b" stroke="#334155" stroke-width="1"/>
      <rect x="98" y="158" width="16" height="26" rx="2" fill="#64748b" stroke="#334155" stroke-width="1"/>
      <text x="106" y="109" text-anchor="middle" font-size="7.8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Collimator</text>

      <!-- Incoming Collimated Alpha Beam -->
      <line x1="50" y1="151" x2="180" y2="151" stroke="#d97706" stroke-width="2.5" marker-end="url(#d12-arr-a)"/>

      <!-- Rotatable Detector Track Arc centered at (186, 151), r = 74 -->
      <path d="M 140 93 A 74 74 0 1 1 140 209" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>

      <!-- Thin Gold Foil Target -->
      <rect x="184" y="121" width="4.5" height="60" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.3"/>
      <text x="186" y="112" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Gold Foil</text>
      <text x="186" y="194" text-anchor="middle" font-size="7.6" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">2.1 × 10⁻⁷ m</text>

      <!-- Scattered Alpha Rays -->
      <line x1="189" y1="151" x2="256" y2="151" stroke="#059669" stroke-width="1.9" stroke-dasharray="3 2" marker-end="url(#d12-arr-e)"/>
      <line x1="189" y1="149" x2="241" y2="108" stroke="#0284c7" stroke-width="2.1" marker-end="url(#d12-arr-b)"/>
      <line x1="189" y1="153" x2="236" y2="195" stroke="#0284c7" stroke-width="1.5" opacity="0.6" marker-end="url(#d12-arr-b)"/>

      <!-- Scattering angle theta arc -->
      <path d="M 218 151 A 32 32 0 0 0 211 131" fill="none" stroke="#0284c7" stroke-width="1.4"/>
      <text x="225" y="142" font-size="10.2" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">θ</text>

      <!-- Rotatable ZnS Screen + Microscope Block at ~38 deg -->
      <g transform="translate(244, 105) rotate(-38)">
        <rect x="0" y="-11" width="9" height="22" rx="2" fill="#059669" stroke="#047857" stroke-width="1.2"/>
        <rect x="9" y="-6" width="22" height="12" rx="2" fill="#1e293b" stroke="#475569" stroke-width="1.1"/>
      </g>
      <text x="256" y="75" text-anchor="middle" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#047857">ZnS Screen +</text>
      <text x="256" y="85" text-anchor="middle" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#047857">Microscope</text>

      <!-- Bottom caption pill -->
      <rect x="34" y="238" width="258" height="24" rx="7" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.1"/>
      <text x="163" y="253.5" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#047857">&gt;99.86% pass straight (θ &lt; 1°) · ~1 in 8000 &gt; 90°</text>

      <!-- PANEL (b): RUTHERFORD SCATTERING CURVE -->
      <rect x="326" y="12" width="302" height="262" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="477" y="32" text-anchor="middle" font-size="11.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) Scattering Distribution N(θ) vs. θ</text>

      <!-- Grid -->
      <rect x="388" y="58" width="206" height="152" fill="url(#d12-grid-r)" class="d8-ink"/>

      <!-- Zero-overhang axes strictly from O = (388, 210) -->
      <line x1="388" y1="210" x2="604" y2="210" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="604,206 612,210 604,214" class="d8-ink-f"/>
      <line x1="388" y1="210" x2="388" y2="52" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="384,52 388,44 392,52" class="d8-ink-f"/>

      <!-- Y-axis log ticks -->
      <text x="382" y="213" text-anchor="end" font-size="8.2" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">10²</text>
      <text x="382" y="162" text-anchor="end" font-size="8.2" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">10⁴</text>
      <text x="382" y="112" text-anchor="end" font-size="8.2" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">10⁶</text>
      <text x="382" y="63" text-anchor="end" font-size="8.2" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">10⁸</text>
      <text x="348" y="135" text-anchor="middle" font-size="8.9" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 348 135)">N(θ) (log scale) ↑</text>

      <!-- X-axis ticks (mapped 15..180 -> 388..594) -->
      <text x="388" y="224" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">0°</text>
      <text x="444" y="224" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">60°</text>
      <text x="519" y="224" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">120°</text>
      <text x="594" y="224" text-anchor="middle" font-size="8.4" font-weight="600" font-family="Inter, sans-serif" class="d8-ink-f">180°</text>
      <text x="492" y="241" text-anchor="middle" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Scattering Angle θ →</text>

      <!-- Exact Rutherford Curve + Data Dots -->
      <path d="${rCurve.path}" fill="none" stroke="#0284c7" stroke-width="2.7" stroke-linecap="round"/>
      ${rCurve.dots
        .map(
          (d) =>
            `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="3.4" fill="#e11d48" stroke="#ffffff" stroke-width="1.1"/>`
        )
        .join('\n      ')}

      <!-- Law Pill -->
      <rect x="440" y="64" width="144" height="24" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
      <text x="512" y="79.5" text-anchor="middle" font-size="9" font-weight="800" font-family="JetBrains Mono, monospace" fill="#1d4ed8">N(θ) ∝ 1 / sin⁴(θ/2)</text>

      <text x="477" y="259" text-anchor="middle" font-size="8.1" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Dots: experiment · Curve: Coulomb theory</text>
    </svg>`,
  },

  fig_12_2_impact_parameter_hyperbolas: {
    caption:
      '<strong>Figure 12.2 (NCERT):</strong> Hyperbolic α-particle trajectories around a stationary gold nucleus (+<em>Ze</em>). Large impact parameter <em>b</em> gives minimal deflection; decreasing <em>b</em> increases scattering angle <em>θ</em>; head-on impact (<em>b</em> = 0) turns back at the distance of closest approach <em>r</em><sub>0</sub>.',
    svg: `<svg class="w-full max-w-[600px] mx-auto h-auto block" viewBox="0 0 600 288" role="img" aria-label="Symmetric hyperbolic trajectories of alpha particles approaching a central +Ze nucleus showing impact parameter b and head-on closest approach r0">
      <defs>
        <marker id="d12h-g" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#059669"/>
        </marker>
        <marker id="d12h-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d12h-r" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#e11d48"/>
        </marker>
        <marker id="d12h-k" markerWidth="5.5" markerHeight="4.5" refX="4.5" refY="2.25" orient="auto">
          <polygon points="0,0 5.5,2.25 0,4.5" fill="#334155"/>
        </marker>
      </defs>

      <text x="300" y="22" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Hyperbolic α-Trajectories &amp; Impact Parameter (b)</text>

      <!-- Horizontal central axis (b = 0) -->
      <line x1="38" y1="146" x2="564" y2="146" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/>

      <!-- Large b rays (symmetric, weak deflection) -->
      <path d="M 48 56 L 340 56 Q 448 56 548 36" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#d12h-g)"/>
      <path d="M 48 236 L 340 236 Q 448 236 548 256" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#d12h-g)"/>
      <text x="58" y="47" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#047857">Large b (θ ≈ 0°)</text>

      <!-- Medium b rays (symmetric hyperbolic deflection) -->
      <path d="M 48 102 L 268 102 Q 392 102 452 38" fill="none" stroke="#0284c7" stroke-width="2.5" marker-end="url(#d12h-b)"/>
      <path d="M 48 190 L 268 190 Q 392 190 452 254" fill="none" stroke="#0284c7" stroke-width="2.5" marker-end="url(#d12h-b)"/>
      <text x="58" y="93" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Small b (large θ)</text>

      <!-- Impact Parameter b Vertical Bracket (cleanly between y=102 and y=146 at x=196) -->
      <line x1="196" y1="118" x2="196" y2="105" stroke="#334155" stroke-width="1.3" marker-end="url(#d12h-k)"/>
      <line x1="196" y1="130" x2="196" y2="143" stroke="#334155" stroke-width="1.3" marker-end="url(#d12h-k)"/>
      <rect x="184" y="116" width="24" height="16" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <text x="196" y="128" text-anchor="middle" font-size="10.2" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0f172a">b</text>

      <!-- Head-on ray (b = 0, rebounds at x = 356, theta = 180 deg) -->
      <line x1="48" y1="142" x2="352" y2="142" stroke="#e11d48" stroke-width="2.3" marker-end="url(#d12h-r)"/>
      <path d="M 352 142 A 4 4 0 0 1 352 150" fill="none" stroke="#e11d48" stroke-width="2.2"/>
      <line x1="352" y1="150" x2="226" y2="150" stroke="#e11d48" stroke-width="2.3" marker-end="url(#d12h-r)"/>
      <text x="108" y="164" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">b = 0 (θ = 180°)</text>

      <!-- Central Nucleus (+Ze) at (454, 146) -->
      <circle cx="454" cy="146" r="20" fill="#e11d48" opacity="0.16"/>
      <circle cx="454" cy="146" r="11.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.6"/>
      <text x="454" y="149.5" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#ffffff">+Ze</text>
      <text x="498" y="150" text-anchor="start" font-size="9.2" font-weight="700" font-family="Inter, sans-serif" fill="#be123c">Nucleus</text>

      <!-- Closest approach r0 bracket between x = 356 and x = 454 -->
      <line x1="356" y1="154" x2="356" y2="210" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="454" y1="168" x2="454" y2="210" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="392" y1="202" x2="360" y2="202" stroke="#e11d48" stroke-width="1.4" marker-end="url(#d12h-r)"/>
      <line x1="418" y1="202" x2="450" y2="202" stroke="#e11d48" stroke-width="1.4" marker-end="url(#d12h-r)"/>
      <text x="405" y="206" text-anchor="middle" font-size="11" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">r<tspan baseline-shift="sub" font-size="7.8" font-style="normal">0</tspan></text>

      <text x="300" y="274" text-anchor="middle" font-size="8.9" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">b = Ze² cot(θ/2) / (4πε₀Eₖ)  ·  r₀ = 2Ze² / (4πε₀Eₖ) (upper bound on R)</text>
    </svg>`,
  },

  fig_12_3_hydrogen_emission_absorption: {
    caption:
      '<strong>Figure 12.3 (NCERT):</strong> Visible line spectra of atomic hydrogen calibrated from 400 nm to 700 nm. Top: bright <strong>emission</strong> lines against a dark background (H<sub>δ</sub>, H<sub>γ</sub>, H<sub>β</sub>, H<sub>α</sub>). Bottom: dark <strong>absorption</strong> lines on a continuous spectrum at the exact same four wavelengths.',
    svg: `<svg class="w-full max-w-[620px] mx-auto h-auto block" viewBox="0 0 620 250" role="img" aria-label="Hydrogen visible emission spectrum on black background aligned pixel-for-pixel above hydrogen visible absorption spectrum on rainbow background at 410, 434, 486, and 656 nm">
      <defs>
        <linearGradient id="d12-rainbow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4c1d95"/>
          <stop offset="8%" stop-color="#6d28d9"/>
          <stop offset="18%" stop-color="#2563eb"/>
          <stop offset="29%" stop-color="#06b6d4"/>
          <stop offset="42%" stop-color="#10b981"/>
          <stop offset="56%" stop-color="#a3e635"/>
          <stop offset="65%" stop-color="#facc15"/>
          <stop offset="76%" stop-color="#f97316"/>
          <stop offset="88%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>
      </defs>

      <!-- Title -->
      <text x="318" y="20" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Atomic Hydrogen: Visible Emission vs. Absorption Line Spectra</text>

      <!-- Line Labels above Emission Strip (carefully staggered so Hδ & Hγ have zero overlap!) -->
      <text x="${(specX(410) - 2).toFixed(1)}" y="40" text-anchor="end" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#7c3aed">H<tspan baseline-shift="sub" font-size="6.4">δ</tspan> 410</text>
      <text x="${(specX(434) + 2).toFixed(1)}" y="40" text-anchor="start" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#4338ca">H<tspan baseline-shift="sub" font-size="6.4">γ</tspan> 434</text>
      <text x="${specX(486).toFixed(1)}" y="40" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#0891b2">H<tspan baseline-shift="sub" font-size="6.4">β</tspan> 486 nm</text>
      <text x="${specX(656).toFixed(1)}" y="40" text-anchor="middle" font-size="8.6" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">H<tspan baseline-shift="sub" font-size="6.4">α</tspan> 656 nm</text>

      <!-- Vertical Alignment Guides connecting Emission <-> Absorption -->
      <line x1="${specX(410).toFixed(1)}" y1="46" x2="${specX(410).toFixed(1)}" y2="194" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.55"/>
      <line x1="${specX(434).toFixed(1)}" y1="46" x2="${specX(434).toFixed(1)}" y2="194" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.55"/>
      <line x1="${specX(486).toFixed(1)}" y1="46" x2="${specX(486).toFixed(1)}" y2="194" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.55"/>
      <line x1="${specX(656).toFixed(1)}" y1="46" x2="${specX(656).toFixed(1)}" y2="194" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.55"/>

      <!-- TOP STRIP: EMISSION SPECTRUM (black background, bright sharp lines) -->
      <text x="50" y="70" text-anchor="end" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Emission</text>
      <text x="50" y="81" text-anchor="end" font-size="7.6" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">(bright)</text>
      <rect x="58" y="48" width="520" height="48" rx="6" fill="#090d16" stroke="#334155" stroke-width="1.4"/>
      <line x1="${specX(410).toFixed(1)}" y1="49" x2="${specX(410).toFixed(1)}" y2="95" stroke="#a78bfa" stroke-width="2.6"/>
      <line x1="${specX(434).toFixed(1)}" y1="49" x2="${specX(434).toFixed(1)}" y2="95" stroke="#818cf8" stroke-width="2.8"/>
      <line x1="${specX(486).toFixed(1)}" y1="49" x2="${specX(486).toFixed(1)}" y2="95" stroke="#22d3ee" stroke-width="3.0"/>
      <line x1="${specX(656).toFixed(1)}" y1="49" x2="${specX(656).toFixed(1)}" y2="95" stroke="#f87171" stroke-width="3.4"/>

      <!-- Center explanatory tag -->
      <text x="318" y="121" text-anchor="middle" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">↕ Exact same characteristic wavelengths — unique atomic fingerprint</text>

      <!-- BOTTOM STRIP: ABSORPTION SPECTRUM (rainbow background, sharp dark lines) -->
      <text x="50" y="160" text-anchor="end" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Absorption</text>
      <text x="50" y="171" text-anchor="end" font-size="7.6" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">(dark)</text>
      <rect x="58" y="138" width="520" height="48" rx="6" fill="url(#d12-rainbow)" stroke="#334155" stroke-width="1.4"/>
      <line x1="${specX(410).toFixed(1)}" y1="139" x2="${specX(410).toFixed(1)}" y2="185" stroke="#090d16" stroke-width="2.6"/>
      <line x1="${specX(434).toFixed(1)}" y1="139" x2="${specX(434).toFixed(1)}" y2="185" stroke="#090d16" stroke-width="2.8"/>
      <line x1="${specX(486).toFixed(1)}" y1="139" x2="${specX(486).toFixed(1)}" y2="185" stroke="#090d16" stroke-width="3.0"/>
      <line x1="${specX(656).toFixed(1)}" y1="139" x2="${specX(656).toFixed(1)}" y2="185" stroke="#090d16" stroke-width="3.4"/>

      <!-- Calibrated Wavelength Axis (400 -> 700 nm) -->
      <line x1="58" y1="204" x2="578" y2="204" class="d8-ink-s" stroke-width="1.4"/>
      ${[400, 450, 500, 550, 600, 650, 700]
        .map((nm) => {
          const x = specX(nm).toFixed(1);
          return `<line x1="${x}" y1="200" x2="${x}" y2="208" class="d8-ink-s" stroke-width="1.3"/><text x="${x}" y="221" text-anchor="middle" font-size="8.6" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">${nm}</text>`;
        })
        .join('\n      ')}
      <text x="318" y="239" text-anchor="middle" font-size="9.4" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Wavelength λ (nm)</text>
    </svg>`,
  },
};

export function renderCh12DiagramHtml(id: keyof typeof CH12_ATOMS_DIAGRAMS): string {
  const entry = CH12_ATOMS_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch12AtomsDiagram: React.FC<{ id: keyof typeof CH12_ATOMS_DIAGRAMS }> = ({ id }) => {
  const html = renderCh12DiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
