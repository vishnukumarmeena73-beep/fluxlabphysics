/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Class 10 Physics (Science) Quick Formula & Mandatory CBSE Board Graph Sheets
 * Strictly aligned with the rationalised CBSE 2026–27 syllabus (NCERT Chapters 9, 10, 11, 12).
 * Excludes all deleted topics (sunrise/sunset color, electric motor, EMI, electric generator).
 */

import { ChapterFormulaSheet } from './types';

/* ==========================================================================
   LOCAL PUBLICATION-GRADE SVG GRAPH BUILDERS (VIEWBOX 600x340, ZERO CLIPPING)
   ========================================================================== */
const FONT_SANS = 'Inter, system-ui, sans-serif';

function wrapPlotSvg(uid: string, body: string): string {
  const mk = (suffix: string, color: string) =>
    `<marker id="${uid}-${suffix}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${color}"/></marker>`;
  const grad = (suffix: string, color: string) =>
    `<linearGradient id="${uid}-grad-${suffix}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.14"/><stop offset="100%" stop-color="${color}" stop-opacity="0.01"/></linearGradient>`;

  return `<svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto block select-none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${mk('axis', '#1e293b')}
    ${mk('blue', '#2563eb')}
    ${mk('emerald', '#059669')}
    ${mk('rose', '#e11d48')}
    ${mk('amber', '#d97706')}
    ${mk('violet', '#7c3aed')}
    ${grad('blue', '#2563eb')}
    ${grad('emerald', '#059669')}
    ${grad('rose', '#e11d48')}
    ${grad('amber', '#d97706')}
    ${grad('violet', '#7c3aed')}
    <linearGradient id="${uid}-spectrum" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.28"/>
      <stop offset="30%" stop-color="#2563eb" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="#10b981" stop-opacity="0.22"/>
      <stop offset="78%" stop-color="#eab308" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#e11d48" stop-opacity="0.28"/>
    </linearGradient>
  </defs>
  <rect width="600" height="340" rx="12" fill="#ffffff"/>
  ${body}
</svg>`;
}

function plotGrid(x0: number, yTop: number, x1: number, yBot: number, cols = 6, rows = 5): string {
  const lines: string[] = [];
  for (let i = 1; i <= cols; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / (cols + 1));
    lines.push(`<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>`);
  }
  for (let j = 1; j <= rows; j++) {
    const y = Math.round(yTop + ((yBot - yTop) * j) / (rows + 1));
    lines.push(`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>`);
  }
  return lines.join('');
}

function plotAxes(
  uid: string,
  x0: number,
  yTop: number,
  x1: number,
  yBot: number,
  xLabel: string,
  yLabel: string,
  originLabel = 'O'
): string {
  const midX = Math.round((x0 + x1) / 2);
  return `
    <line x1="${x0}" y1="${yBot}" x2="${x1}" y2="${yBot}" stroke="#1e293b" stroke-width="2" marker-end="url(#${uid}-axis)"/>
    <line x1="${x0}" y1="${yBot}" x2="${x0}" y2="${yTop}" stroke="#1e293b" stroke-width="2" marker-end="url(#${uid}-axis)"/>
    ${originLabel ? `<circle cx="${x0}" cy="${yBot}" r="3.2" fill="#1e293b"/><text x="${x0 - 12}" y="${yBot + 15}" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#475569">${originLabel}</text>` : ''}
    <text x="${midX}" y="${Math.min(316, yBot + 40)}" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">${xLabel}</text>
    <text x="${x0}" y="${Math.max(36, yTop - 12)}" text-anchor="start" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">${yLabel}</text>
  `;
}

function plotPill(
  x: number,
  y: number,
  label: string,
  opts: {
    color?: string;
    bg?: string;
    border?: string;
    anchor?: 'start' | 'middle' | 'end';
    fontSize?: number;
    w?: number;
    h?: number;
  } = {}
): string {
  const color = opts.color || '#1e293b';
  const bg = opts.bg || '#ffffff';
  const border = opts.border || '#cbd5e1';
  const anchor = opts.anchor || 'middle';
  const fs = opts.fontSize || 11.5;
  const plainLen = label.replace(/<[^>]+>/g, '').length;
  const w = opts.w || Math.round(plainLen * (fs * 0.56) + 18);
  const h = opts.h || 22;
  const rx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const tx = anchor === 'middle' ? x : anchor === 'end' ? x - 9 : x + 9;
  const ry = y - h / 2;
  return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${w}" height="${h}" rx="5" fill="${bg}" fill-opacity="0.96" stroke="${border}" stroke-width="1"/><text x="${tx.toFixed(1)}" y="${(y + fs * 0.35).toFixed(1)}" text-anchor="${anchor}" font-family="${FONT_SANS}" font-size="${fs}" font-weight="600" fill="${color}">${label}</text>`;
}

function plotDot(x: number, y: number, color: string, r = 4.5): string {
  return `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="${color}" fill-opacity="0.18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.5"/>`;
}

export const CLASS10_FORMULA_SHEETS: Record<number, ChapterFormulaSheet> = {
  // ==========================================================================
  // CHAPTER 1: LIGHT – REFLECTION AND REFRACTION
  // ==========================================================================
  1: {
    classLevel: 'Class X',
    chapterNum: 1,
    chapterTitle: 'Light – Reflection and Refraction',
    unitLabel: 'Theme: Natural Phenomena (Ch 1 & 2)',
    unitWeightage: '12 Marks (Physics Section)',
    formulas: [
      {
        quantity: 'Radius of Curvature & Focal Length',
        formula: '$R = 2f \\iff f = \\frac{R}{2}$',
        siUnit: '$\\text{m}$ (or $\\text{cm}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0]$',
        note: 'Concave mirror: $f < 0$; Convex mirror: $f > 0$',
      },
      {
        quantity: 'Mirror Formula',
        formula: '$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$',
        siUnit: '$\\text{m}^{-1}$ (or $\\text{cm}^{-1}$)',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Substitute signs of knowns ONLY ($u$ is always negative)',
      },
      {
        quantity: 'Linear Magnification (Spherical Mirrors)',
        formula: '$m = \\frac{h\'}{h} = -\\frac{v}{u} = \\frac{f}{f - u}$',
        siUnit: 'Dimensionless (Unitless)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: '$m < 0 \\implies$ Real & Inverted; $m > 0 \\implies$ Virtual & Erect',
      },
      {
        quantity: "Snell's Law of Refraction",
        formula: '$\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1} = \\frac{v_1}{v_2}$',
        siUnit: 'Dimensionless (Ratio)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: '$n_{21}$ is refractive index of medium 2 with respect to medium 1',
      },
      {
        quantity: 'Absolute Refractive Index',
        formula: '$n = \\frac{c}{v} \\quad (c = 3 \\times 10^8\\text{ m/s})$',
        siUnit: 'Dimensionless ($n \\ge 1$ always)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: '$n_{\\text{water}} = 1.33 = \\frac{4}{3}; \\quad n_{\\text{glass}} = 1.50 = \\frac{3}{2}; \\quad n_{\\text{diamond}} = 2.42$',
      },
      {
        quantity: 'Thin Lens Formula',
        formula: '$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$',
        siUnit: '$\\text{m}^{-1}$ (or $\\text{cm}^{-1}$)',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Convex lens: $f > 0$; Concave lens: $f < 0$',
      },
      {
        quantity: 'Linear Magnification (Spherical Lenses)',
        formula: '$m = \\frac{h\'}{h} = +\\frac{v}{u} = \\frac{f}{f + u}$',
        siUnit: 'Dimensionless (Ratio)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: 'Notice the positive sign: $m = +\\frac{v}{u}$ (unlike mirror)',
      },
      {
        quantity: 'Power of a Lens',
        formula: '$P = \\frac{1}{f(\\text{m})} = \\frac{100}{f(\\text{cm})}$',
        siUnit: '$\\text{D}$ (Dioptre $= \\text{m}^{-1}$)',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Convex: $P > 0$ (Converging); Concave: $P < 0$ (Diverging)',
      },
      {
        quantity: 'Net Power & Net Focal Length (Lenses in Contact)',
        formula: '$P_{\\text{net}} = P_1 + P_2 + \\dots; \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} + \\dots$',
        siUnit: '$\\text{D}$ (Dioptre)',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Magnification multiplies: $m = m_1 \\times m_2 \\times \\dots$',
      },
    ],
    graphs: [
      {
        id: 'ch10-1-g1',
        title: 'New Cartesian Sign Convention Reference Frame',
        examFrequency: 'CBSE 3M / 5M Foundation • Tested in 100% of Numerical Problems',
        keyTakeaway: 'All distances are measured from the Optical Centre (O) or Pole (P). Distances in the direction of incident light (+x, right) are positive; opposite to incident light (-x, left) are negative. Heights above principal axis (+y) are positive; below (-y) are negative. Object distance u is always negative.',
        svgOrTikz: wrapPlotSvg(
          'ch10-1-g1',
          `
            <!-- Subtle quadrant tinting inside safe bounds -->
            <rect x="64" y="64" width="236" height="111" rx="6" fill="#fef2f2" fill-opacity="0.38"/>
            <rect x="300" y="64" width="236" height="111" rx="6" fill="#ecfdf5" fill-opacity="0.38"/>
            <rect x="64" y="175" width="236" height="90" rx="6" fill="#fef2f2" fill-opacity="0.28"/>
            <rect x="300" y="175" width="236" height="90" rx="6" fill="#f0fdf4" fill-opacity="0.28"/>

            <!-- Vertical optical reference line & stylized optical element (Mirror/Lens) at Origin -->
            <line x1="300" y1="44" x2="300" y2="274" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
            <path d="M 300 94 Q 314 175 300 256 Q 286 175 300 94 Z" fill="#e0f2fe" fill-opacity="0.8" stroke="#0284c7" stroke-width="2"/>
            <path d="M 310 100 A 135 135 0 0 1 310 250" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/>

            <!-- Principal Axis with double arrowheads -->
            <line x1="64" y1="175" x2="536" y2="175" stroke="#1e293b" stroke-width="2" marker-start="url(#ch10-1-g1-axis)" marker-end="url(#ch10-1-g1-axis)"/>
            ${plotDot(300, 175, '#1e293b', 4.5)}
            ${plotPill(300, 195, 'Origin (P / O)', { color: '#0f172a', bg: '#ffffff', border: '#94a3b8', fontSize: 11, w: 88, h: 20 })}
            ${plotPill(480, 160, 'Principal Axis', { color: '#475569', bg: '#ffffff', border: '#e2e8f0', fontSize: 10.5, w: 86, h: 19 })}

            <!-- Incident Light Arrow (Top-Left) -->
            ${plotPill(138, 46, 'Direction of Incident Light', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', fontSize: 11, w: 152, h: 20 })}
            <line x1="68" y1="64" x2="206" y2="64" stroke="#2563eb" stroke-width="2.5" marker-end="url(#ch10-1-g1-blue)"/>

            <!-- Upright Object Arrow on Left Side (u < 0, h > 0) -->
            <line x1="252" y1="175" x2="252" y2="112" stroke="#2563eb" stroke-width="2.8" marker-end="url(#ch10-1-g1-blue)"/>
            ${plotPill(252, 95, 'Object (h &gt; 0)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', fontSize: 10.5, w: 84, h: 19 })}

            <!-- Four Color-Coded Quadrant Badges -->
            <rect x="66" y="84" width="142" height="44" rx="7" fill="#ffffff" fill-opacity="0.96" stroke="#fca5a5" stroke-width="1.2"/>
            <text x="137" y="102" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">Left (−x) &amp; Above (+y)</text>
            <text x="137" y="119" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#e11d48">u = −, h = +</text>

            <rect x="392" y="84" width="142" height="44" rx="7" fill="#ffffff" fill-opacity="0.96" stroke="#6ee7b7" stroke-width="1.2"/>
            <text x="463" y="102" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">Right (+x) &amp; Above (+y)</text>
            <text x="463" y="119" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#059669">v = +, h&#x27; = +</text>

            <rect x="66" y="200" width="142" height="44" rx="7" fill="#ffffff" fill-opacity="0.96" stroke="#fca5a5" stroke-width="1.2"/>
            <text x="137" y="218" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">Left (−x) &amp; Below (−y)</text>
            <text x="137" y="235" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#e11d48">v = −, h&#x27; = −</text>

            <rect x="392" y="200" width="142" height="44" rx="7" fill="#ffffff" fill-opacity="0.96" stroke="#86efac" stroke-width="1.2"/>
            <text x="463" y="218" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">Right (+x) &amp; Below (−y)</text>
            <text x="463" y="235" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#059669">v = +, h&#x27; = −</text>

            <!-- Bottom Horizontal Distance Sign Arrows -->
            <line x1="286" y1="274" x2="72" y2="274" stroke="#e11d48" stroke-width="2.2" marker-end="url(#ch10-1-g1-rose)"/>
            ${plotPill(179, 297, 'Against light: Negative (−)', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', fontSize: 11, w: 168, h: 21 })}

            <line x1="314" y1="274" x2="528" y2="274" stroke="#059669" stroke-width="2.2" marker-end="url(#ch10-1-g1-emerald)"/>
            ${plotPill(421, 297, 'Along light: Positive (+)', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', fontSize: 11, w: 156, h: 21 })}
          `
        ),
      },
      {
        id: 'ch10-1-g2',
        title: "Snell's Law: sin i vs. sin r Linear Characteristic",
        examFrequency: 'CBSE 2M • Practical Skills & Board Direct Question',
        keyTakeaway: 'The ratio sin i / sin r is a constant equal to the refractive index n₂₁ of the second medium relative to the first. The straight line passes through the origin; a steeper slope represents a higher refractive index (optically denser second medium).',
        svgOrTikz: wrapPlotSvg(
          'ch10-1-g2',
          `
            ${plotGrid(92, 54, 528, 268, 5, 4)}
            ${plotAxes('ch10-1-g2', 92, 54, 528, 268, 'sin r (Angle of Refraction)', 'sin i (Angle of Incidence)')}

            <!-- Slope triangle on Glass curve -->
            <polygon points="184,189 276,189 276,110" fill="#2563eb" fill-opacity="0.1"/>
            <line x1="184" y1="189" x2="276" y2="189" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="276" y1="189" x2="276" y2="110" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>

            <!-- Curves: Glass (n=1.50, steeper) & Water (n=1.33) -->
            <line x1="92" y1="268" x2="342" y2="54" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
            <line x1="92" y1="268" x2="482" y2="76" stroke="#059669" stroke-width="2.6" stroke-dasharray="6 4" stroke-linecap="round"/>

            ${plotDot(276, 110, '#2563eb')}
            ${plotDot(384, 124, '#059669')}

            ${plotPill(346, 62, 'Glass (n = 1.50, Steeper)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', anchor: 'start', w: 158 })}
            ${plotPill(516, 102, 'Water (n = 1.33)', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', anchor: 'end', w: 118 })}
            ${plotPill(388, 212, 'Slope = Δ(sin i)/Δ(sin r) = n<tspan baseline-shift="sub" font-size="8.5">21</tspan>', { color: '#1e293b', bg: '#ffffff', border: '#94a3b8', anchor: 'middle', w: 192 })}
          `
        ),
      },
      {
        id: 'ch10-1-g3',
        title: 'Lens Power P vs. Focal Length f (Inverse Hyperbolic Law)',
        examFrequency: 'CBSE 2M • Concept & Numerical Application',
        keyTakeaway: 'Lens power P is inversely proportional to focal length f (P = 1/f). A shorter focal length produces stronger bending and thus higher optical power. Convex lenses occupy the positive quadrant (P > 0, f > 0) while concave lenses occupy the negative quadrant (P < 0, f < 0).',
        svgOrTikz: wrapPlotSvg(
          'ch10-1-g3',
          `
            ${plotGrid(80, 52, 520, 282, 6, 4)}
            <!-- Four-Quadrant Centered Axes -->
            <line x1="74" y1="167" x2="528" y2="167" stroke="#1e293b" stroke-width="2" marker-start="url(#ch10-1-g3-axis)" marker-end="url(#ch10-1-g3-axis)"/>
            <line x1="300" y1="286" x2="300" y2="48" stroke="#1e293b" stroke-width="2" marker-start="url(#ch10-1-g3-axis)" marker-end="url(#ch10-1-g3-axis)"/>
            <circle cx="300" cy="167" r="3.2" fill="#1e293b"/>
            <text x="290" y="182" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">O</text>

            <!-- Asymptote labels -->
            <text x="532" y="156" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">+f (m)</text>
            <text x="68" y="156" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">−f (m)</text>
            <text x="308" y="46" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">+P (Dioptre, D)</text>
            <text x="308" y="294" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">−P (D)</text>

            <!-- Q1 Convex Hyperbola (+f, +P) -->
            <path d="M 322 62 C 332 108, 368 144, 512 156 L 512 167 L 322 167 Z" fill="url(#ch10-1-g3-grad-emerald)"/>
            <path d="M 322 62 C 332 108, 368 144, 512 156" fill="none" stroke="#059669" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="354" y1="120" x2="354" y2="167" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
            <line x1="300" y1="120" x2="354" y2="120" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
            ${plotDot(354, 120, '#059669')}
            ${plotPill(446, 98, 'Convex Lens (P &gt; 0, f &gt; 0)', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 162 })}

            <!-- Q3 Concave Hyperbola (-f, -P) -->
            <path d="M 278 272 C 268 226, 232 190, 88 178 L 88 167 L 278 167 Z" fill="url(#ch10-1-g3-grad-rose)"/>
            <path d="M 278 272 C 268 226, 232 190, 88 178" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="246" y1="214" x2="246" y2="167" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
            <line x1="300" y1="214" x2="246" y2="214" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
            ${plotDot(246, 214, '#e11d48')}
            ${plotPill(154, 236, 'Concave Lens (P &lt; 0, f &lt; 0)', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 168 })}

            <!-- Equation Pill in Q2 -->
            ${plotPill(180, 96, 'P = 1/f (Rectangular Hyperbola)', { color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 186 })}
          `
        ),
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 2: THE HUMAN EYE AND THE COLOURFUL WORLD
  // ==========================================================================
  2: {
    classLevel: 'Class X',
    chapterNum: 2,
    chapterTitle: 'The Human Eye and the Colourful World',
    unitLabel: 'Theme: Natural Phenomena (Ch 1 & 2)',
    unitWeightage: '12 Marks (Physics Section)',
    formulas: [
      {
        quantity: 'Normal Human Eye Vision Limits',
        formula: '$\\text{Near Point } D = 25\\text{ cm}; \\quad \\text{Far Point } = \\infty$',
        siUnit: '$\\text{m}$ (or $\\text{cm}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0]$',
        note: 'Range of clear vision for a healthy young adult is $25\\text{ cm}$ to infinity',
      },
      {
        quantity: 'Power of Accommodation of Normal Eye',
        formula: '$P_{\\text{near}} - P_{\\text{far}} = \\frac{1}{0.25\\text{ m}} - \\frac{1}{\\infty} = 4.0\\text{ D}$',
        siUnit: '$\\text{D}$ (Dioptre)',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Eye lens focal length adjusts from $\\approx 2.5\\text{ cm}$ (relaxed) to $\\approx 2.27\\text{ cm}$ (strained)',
      },
      {
        quantity: 'Myopia (Short-Sightedness) Correction',
        formula: '$u = -\\infty, \\; v = -x \\implies f = -x, \\quad P = -\\frac{1}{x(\\text{m})}$',
        siUnit: '$f:\\text{ m}; \\quad P:\\text{ D}$',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Corrected by Concave Lens of focal length equal to person\'s far point $x$',
      },
      {
        quantity: 'Hypermetropia (Far-Sightedness) Correction',
        formula: '$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{-d} - \\frac{1}{-0.25} = 4 - \\frac{1}{d}$',
        siUnit: '$f:\\text{ m}; \\quad P:\\text{ D}$',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0]$',
        note: 'Corrected by Convex Lens; $d$ is defective near point ($d > 25\\text{ cm}$)',
      },
      {
        quantity: 'Prism Deviation Relation',
        formula: '$\\angle A + \\angle D = \\angle i + \\angle e$',
        siUnit: 'Degree ($^{\\circ}$) or Radian',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: '$A$ = Angle of Prism, $D$ = Angle of Deviation, $i$ = Incidence, $e$ = Emergence',
      },
      {
        quantity: 'Rayleigh Scattering Law',
        formula: '$I_{\\text{scattered}} \\propto \\frac{1}{\\lambda^4}$',
        siUnit: '$\\text{W m}^{-2}$',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-3}]$',
        note: 'Blue light ($\\lambda \\approx 400\\text{ nm}$) scatters $(700/400)^4 \\approx 10\\times$ more than Red light ($\\lambda \\approx 700\\text{ nm}$)',
      },
    ],
    graphs: [
      {
        id: 'ch10-2-g1',
        title: 'Dispersion of Light: Refractive Index n vs. Wavelength λ',
        examFrequency: 'CBSE 3M • Core Optical Principle of Prism Dispersion',
        keyTakeaway: 'The refractive index of glass decreases with increasing wavelength (n_violet > n_red). Because violet has the shortest wavelength, it suffers the highest refractive index and bends the most (maximum deviation), whereas red has the longest wavelength and bends the least.',
        svgOrTikz: wrapPlotSvg(
          'ch10-2-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <rect x="136" y="250" width="350" height="14" rx="2" fill="url(#ch10-2-g1-spectrum)"/>
          <line x1="92" y1="84" x2="136" y2="84" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="136" y1="84" x2="136" y2="264" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="228" x2="486" y2="228" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="486" y1="228" x2="486" y2="264" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <path d="M 118 68 C 160 112, 235 168, 311 185 S 428 219, 508 232 L 508 264 L 118 264 Z" fill="url(#ch10-2-g1-grad-violet)"/>
          <path d="M 118 68 C 160 112, 235 168, 311 185 S 428 219, 508 232" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(136, 84, '#7c3aed')}
          ${plotDot(486, 228, '#e11d48')}
          ${plotPill(154, 80, 'Violet (400 nm): n<tspan baseline-shift="sub" font-size="9">max</tspan>, max δ', { anchor: 'start', color: '#6d28d9', border: '#c4b5fd', w: 196 })}
          ${plotPill(474, 194, 'Red (700 nm): n<tspan baseline-shift="sub" font-size="9">min</tspan>, min δ', { anchor: 'end', color: '#be123c', border: '#fda4af', w: 188 })}
          ${plotPill(518, 72, "Cauchy's Law: n(λ) = A + B/λ<tspan baseline-shift=\"super\" font-size=\"9\">2</tspan>", { anchor: 'end', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 196 })}
          <text x="84" y="88" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#6d28d9">n<tspan baseline-shift="sub" font-size="8.5">V</tspan></text>
          <text x="84" y="232" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">n<tspan baseline-shift="sub" font-size="8.5">R</tspan></text>
          <text x="136" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#6d28d9">400</text>
          <text x="311" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">550</text>
          <text x="486" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">700</text>
          ${plotAxes('ch10-2-g1', 92, 54, 528, 264, 'Wavelength λ (nm)', 'Refractive Index n', 'O')}
          `
        ),
      },
      {
        id: 'ch10-2-g2',
        title: 'Rayleigh Scattering: Intensity I vs. Wavelength λ (1/λ⁴ Law)',
        examFrequency: 'CBSE 2M / 3M • Scientific Explanation of Blue Sky & Danger Lights',
        keyTakeaway: 'Scattering intensity is inversely proportional to the fourth power of wavelength (I ∝ 1/λ⁴). Fine air molecules scatter short-wavelength blue light ~10 times more effectively than red light, making the clear sky appear blue. Conversely, red light scatters least and penetrates smoke/fog farthest, making it ideal for danger signals.',
        svgOrTikz: wrapPlotSvg(
          'ch10-2-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <rect x="136" y="250" width="350" height="14" rx="2" fill="url(#ch10-2-g2-spectrum)"/>
          <line x1="92" y1="112" x2="156" y2="112" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="156" y1="112" x2="156" y2="264" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="244" x2="486" y2="244" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="486" y1="244" x2="486" y2="264" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <path d="M 122 66 C 142 92, 168 134, 212 169 C 266 206, 344 228, 510 247 L 510 264 L 122 264 Z" fill="url(#ch10-2-g2-grad-blue)"/>
          <path d="M 122 66 C 142 92, 168 134, 212 169 C 266 206, 344 228, 510 247" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(156, 112, '#2563eb')}
          ${plotDot(486, 244, '#e11d48')}
          ${plotPill(174, 112, 'Blue Light: High I ⇒ Blue Sky', { anchor: 'start', color: '#1d4ed8', border: '#93c5fd', w: 190 })}
          ${plotPill(486, 208, 'Red Light: Low I ⇒ Danger Signals', { anchor: 'end', color: '#be123c', border: '#fda4af', w: 222 })}
          ${plotPill(518, 72, 'I ∝ 1/λ<tspan baseline-shift="super" font-size="9">4</tspan> (a ≪ λ, Rayleigh Law)', { anchor: 'end', color: '#1e293b', bg: '#eff6ff', border: '#93c5fd', w: 210 })}
          <text x="84" y="116" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">~10 I<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="248" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">I<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="156" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">~450</text>
          <text x="318" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">550</text>
          <text x="486" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">700</text>
          ${plotAxes('ch10-2-g2', 92, 54, 528, 264, 'Wavelength λ (nm)', 'Scattering Intensity I', 'O')}
          `
        ),
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 3: ELECTRICITY
  // ==========================================================================
  3: {
    classLevel: 'Class X',
    chapterNum: 3,
    chapterTitle: 'Electricity',
    unitLabel: 'Theme: How Things Work / Effects of Current (Ch 3 & 4)',
    unitWeightage: '13 Marks (Physics Section)',
    formulas: [
      {
        quantity: 'Electric Charge Quantisation',
        formula: '$Q = ne \\quad (e = 1.6 \\times 10^{-19}\\text{ C}, \\; 1\\text{ C} = 6.25 \\times 10^{18}\\text{ electrons})$',
        siUnit: '$\\text{C}$ (Coulomb)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^1\\text{A}^1]$',
        note: '$n$ is always an integer ($1, 2, 3, \\dots$)',
      },
      {
        quantity: 'Electric Current',
        formula: '$I = \\frac{Q}{t} = \\frac{ne}{t}$',
        siUnit: '$\\text{A}$ (Ampere $= \\text{C/s}$)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^1]$',
        note: 'Measured by an Ammeter connected in series (low resistance)',
      },
      {
        quantity: 'Electric Potential Difference',
        formula: '$V = \\frac{W}{Q} \\iff W = VQ = VIt$',
        siUnit: '$\\text{V}$ (Volt $= \\text{J/C}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
        note: 'Measured by a Voltmeter connected in parallel (high resistance)',
      },
      {
        quantity: "Ohm's Law",
        formula: '$V = IR \\iff I = \\frac{V}{R} \\iff R = \\frac{V}{I}$',
        siUnit: '$\\Omega$ (Ohm $= \\text{V/A}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
        note: 'Valid at constant physical conditions and temperature for ohmic conductors',
      },
      {
        quantity: 'Electrical Resistance & Resistivity',
        formula: '$R = \\rho \\frac{l}{A} \\iff \\rho = \\frac{RA}{l}$',
        siUnit: '$R:\\,\\Omega; \\quad \\rho:\\,\\Omega\\cdot\\text{m}$',
        dimensions: '$\\rho: [\\text{M}^1\\text{L}^3\\text{T}^{-3}\\text{A}^{-2}]$',
        note: 'Resistivity $\\rho$ depends ONLY on nature of material and temperature (not on length or area)',
      },
      {
        quantity: 'Constant-Volume Wire Stretching / Recasting',
        formula: '$l\' = n\\cdot l \\implies A\' = \\frac{A}{n} \\implies R\' = n^2 R$',
        siUnit: '$\\Omega$ (Ohm)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
        note: 'If wire is stretched to double its length ($n=2$), resistance becomes $2^2 R = 4R$',
      },
      {
        quantity: 'Series Resistor Combination',
        formula: '$R_s = R_1 + R_2 + R_3 + \\dots; \\quad I = \\text{constant}, \\; V = V_1 + V_2 + V_3$',
        siUnit: '$\\Omega$ (Ohm)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
        note: 'Equivalent resistance is greater than the largest individual resistance',
      },
      {
        quantity: 'Parallel Resistor Combination',
        formula: '$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} + \\dots; \\quad V = \\text{constant}, \\; I = I_1 + I_2 + I_3$',
        siUnit: '$\\Omega$ (Ohm)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
        note: 'For two resistors: $R_p = \\frac{R_1 R_2}{R_1 + R_2}$. Equivalent is smaller than the smallest',
      },
      {
        quantity: "Joule's Law of Heating",
        formula: '$H = VIt = I^2 R t = \\frac{V^2}{R}t$',
        siUnit: '$\\text{J}$ (Joule)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: '$H \\propto I^2$ (current squared), $H \\propto R$, and $H \\propto t$',
      },
      {
        quantity: 'Electric Power',
        formula: '$P = \\frac{W}{t} = VI = I^2 R = \\frac{V^2}{R}$',
        siUnit: '$\\text{W}$ (Watt $= \\text{J/s} = \\text{V}\\cdot\\text{A}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}]$',
        note: '$1\\text{ kW} = 1000\\text{ W}; \\quad 1\\text{ MW} = 10^6\\text{ W}$',
      },
      {
        quantity: 'Rated Appliance Resistance',
        formula: '$R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$',
        siUnit: '$\\Omega$ (Ohm)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
        note: 'A $100\\text{ W}, 220\\text{ V}$ bulb has $R = \\frac{220^2}{100} = 484\\,\\Omega$',
      },
      {
        quantity: 'Commercial Unit of Electrical Energy (Board Utility)',
        formula: '$1\\text{ Board of Trade Unit (kWh)} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J}$',
        siUnit: '$\\text{kWh}$ (Kilowatt-hour) or $\\text{J}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: '$\\text{Units (kWh)} = \\frac{\\text{Power (W)} \\times \\text{Time (hours)}}{1000}$',
      },
    ],
    graphs: [
      {
        id: 'ch10-3-g1',
        title: 'Ohmic V–I Characteristic (Slope = R) vs. I–V Trap (Slope = 1/R)',
        examFrequency: 'CBSE 3M • High-Yield Graph & Frequent Board Trap Question',
        keyTakeaway: 'In a V–I graph (V on Y-axis, I on X-axis), Slope = ΔV/ΔI = R; hence a steeper line has HIGHER resistance (Series Rs is steeper than Parallel Rp). In an I–V graph (I on Y-axis, V on X-axis), Slope = ΔI/ΔV = 1/R; hence the steeper line has LOWER resistance!',
        svgOrTikz: wrapPlotSvg(
          'ch10-3-g1',
          `
          ${plotPill(164, 24, 'A. V–I Graph (Slope = R)', { color: '#1e293b', bg: '#f1f5f9', border: '#cbd5e1', w: 176, h: 22 })}
          ${plotPill(452, 24, 'B. I–V Graph (Slope = 1/R)', { color: '#1e293b', bg: '#f1f5f9', border: '#cbd5e1', w: 184, h: 22 })}
          <line x1="300" y1="20" x2="300" y2="318" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 5"/>

          ${plotGrid(56, 74, 272, 264, 4, 4)}
          <line x1="118" y1="193" x2="178" y2="193" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="178" y1="193" x2="178" y2="125" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="148" y="207" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">ΔI</text>
          <text x="184" y="162" text-anchor="start" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">ΔV</text>
          <line x1="56" y1="264" x2="214" y2="84" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <line x1="56" y1="264" x2="256" y2="174" stroke="#059669" stroke-width="2.6" stroke-dasharray="6 4"/>
          ${plotDot(196, 104, '#2563eb')}
          ${plotDot(228, 187, '#059669')}
          ${plotPill(182, 102, 'R<tspan baseline-shift="sub" font-size="9">s</tspan> (Series, Steeper)', { anchor: 'end', color: '#1d4ed8', border: '#93c5fd', w: 118 })}
          ${plotPill(264, 218, 'R<tspan baseline-shift="sub" font-size="9">p</tspan> (Parallel)', { anchor: 'end', color: '#047857', border: '#6ee7b7', w: 96 })}
          ${plotAxes('ch10-3-g1', 56, 74, 272, 264, 'Current I (A)', 'Voltage V (V)', 'O')}

          ${plotGrid(344, 74, 560, 264, 4, 4)}
          <line x1="406" y1="193" x2="466" y2="193" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="466" y1="193" x2="466" y2="125" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="436" y="207" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#047857">ΔV</text>
          <text x="472" y="162" text-anchor="start" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#047857">ΔI</text>
          <line x1="344" y1="264" x2="502" y2="84" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
          <line x1="344" y1="264" x2="544" y2="174" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="6 4"/>
          ${plotDot(484, 104, '#059669')}
          ${plotDot(516, 187, '#2563eb')}
          ${plotPill(470, 102, 'R<tspan baseline-shift="sub" font-size="9">p</tspan> (Steeper!)', { anchor: 'end', color: '#047857', border: '#6ee7b7', w: 100 })}
          ${plotPill(552, 218, 'R<tspan baseline-shift="sub" font-size="9">s</tspan> (Flatter)', { anchor: 'end', color: '#1d4ed8', border: '#93c5fd', w: 94 })}
          <line x1="344" y1="264" x2="560" y2="264" stroke="#1e293b" stroke-width="2" marker-end="url(#ch10-3-g1-axis)"/>
          <line x1="344" y1="264" x2="344" y2="74" stroke="#1e293b" stroke-width="2" marker-end="url(#ch10-3-g1-axis)"/>
          <circle cx="344" cy="264" r="3.2" fill="#1e293b"/>
          <text x="332" y="279" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#475569">O</text>
          <text x="452" y="304" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Voltage V (V)</text>
          <text x="344" y="62" text-anchor="start" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Current I (A)</text>
          `
        ),
      },
      {
        id: 'ch10-3-g2',
        title: 'Electric Power P vs. Current I (Parabolic Characteristic)',
        examFrequency: 'CBSE 2M • Heating Effect & Appliance Power Scaling',
        keyTakeaway: 'At constant resistance R, electrical power dissipation P = I²R is a parabola opening upwards with respect to current I. Doubling the current through a given conductor quadruples the rate of heat production.',
        svgOrTikz: wrapPlotSvg(
          'ch10-3-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 92 264 Q 283.5 264 475 56 L 475 264 Z" fill="url(#ch10-3-g2-grad-amber)"/>
          <line x1="92" y1="219" x2="270" y2="219" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="270" y1="219" x2="270" y2="264" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="84" x2="448" y2="84" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="448" y1="84" x2="448" y2="264" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="M 92 264 Q 283.5 264 475 56" fill="none" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/>
          ${plotDot(270, 219, '#d97706')}
          ${plotDot(448, 84, '#e11d48')}
          ${plotPill(112, 74, 'P = I<tspan baseline-shift="super" font-size="9">2</tspan>R  (R constant)', { anchor: 'start', color: '#1e293b', bg: '#fffbeb', border: '#fcd34d', w: 150 })}
          ${plotPill(270, 178, '(I<tspan baseline-shift="sub" font-size="9">0</tspan>, P<tspan baseline-shift="sub" font-size="9">0</tspan>)', { anchor: 'middle', color: '#b45309', border: '#fcd34d', w: 72 })}
          ${plotPill(330, 128, '2× Current ⇒ 4× Power', { anchor: 'end', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 168 })}
          ${plotPill(432, 84, '(2I<tspan baseline-shift="sub" font-size="9">0</tspan>, 4P<tspan baseline-shift="sub" font-size="9">0</tspan>)', { anchor: 'end', color: '#be123c', border: '#fda4af', w: 82 })}
          <text x="84" y="223" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#b45309">P<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="88" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">4P<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="270" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#b45309">I<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="448" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">2I<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          ${plotAxes('ch10-3-g2', 92, 54, 528, 264, 'Current I (A)', 'Power P (W)', 'O')}
          `
        ),
      },
    ],
  },

  // ==========================================================================
  // CHAPTER 4: MAGNETIC EFFECTS OF ELECTRIC CURRENT
  // ==========================================================================
  4: {
    classLevel: 'Class X',
    chapterNum: 4,
    chapterTitle: 'Magnetic Effects of Electric Current',
    unitLabel: 'Theme: How Things Work / Effects of Current (Ch 3 & 4)',
    unitWeightage: '13 Marks (Physics Section)',
    formulas: [
      {
        quantity: 'Magnetic Field of a Straight Conductor',
        formula: '$B \\propto I \\quad \\text{and} \\quad B \\propto \\frac{1}{r} \\implies B \\propto \\frac{I}{r}$',
        siUnit: '$\\text{T}$ (Tesla) or $\\mu\\text{T}$',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$',
        note: 'Direction given by Right-Hand Thumb Rule (concentric circles)',
      },
      {
        quantity: 'Magnetic Field at Center of a Circular Coil',
        formula: '$B \\propto \\frac{N\\cdot I}{R}$',
        siUnit: '$\\text{T}$ (Tesla)',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$',
        note: 'Coil with $N$ turns produces $N$ times larger field than a single loop; Clock-Face Rule gives polarity',
      },
      {
        quantity: 'Uniform Magnetic Field inside a Long Solenoid',
        formula: '$B \\propto \\mu \\cdot n \\cdot I = \\mu \\cdot \\left(\\frac{N}{L}\\right) \\cdot I$',
        siUnit: '$\\text{T}$ (Tesla)',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$',
        note: 'Inside field is strictly uniform, parallel, and independent of position. Soft iron core multiplies field ($2.5\\times\\text{–}1000\\times$)',
      },
      {
        quantity: 'Magnetic Force on a Current-Carrying Conductor',
        formula: '$F \\propto B I L \\sin\\theta \\iff F = B I L \\sin\\theta$',
        siUnit: '$\\text{N}$ (Newton)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Max force at $\\theta = 90^{\\circ}$ (perpendicular); Zero force at $\\theta = 0^{\\circ}$ or $180^{\\circ}$ (parallel/anti-parallel). Direction given by Fleming\'s Left-Hand Rule',
      },
      {
        quantity: 'Indian Domestic AC Electric Supply Specifications',
        formula: '$V = 220\\text{ V}; \\quad f = 50\\text{ Hz}; \\quad T = \\frac{1}{50}\\text{ s} = 0.02\\text{ s}; \\quad 100\\text{ reversals/s}$',
        siUnit: '$V:\\,\\text{V}; \\quad f:\\,\\text{Hz}; \\quad T:\\,\\text{s}$',
        dimensions: '$f: [\\text{T}^{-1}]$',
        note: 'Direction changes every $\\frac{1}{100}\\text{ s}$; Live wire: Red/Brown; Neutral wire: Black/Blue; Earth wire: Green/Yellow',
      },
      {
        quantity: 'Electric Fuse Safe Current Rating Limit',
        formula: '$I_{\\text{limit}} = \\frac{P_{\\text{total}}}{V}$',
        siUnit: '$\\text{A}$ (Ampere)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^1]$',
        note: 'Standard domestic ratings: $5\\text{ A}$ (lighting/fans) and $15\\text{ A}$ (geysers/heaters/ACs)',
      },
    ],
    graphs: [
      {
        id: 'ch10-4-g1',
        title: 'Magnetic Field B vs. Current I for Solenoid (Core Permeability Boost)',
        examFrequency: 'CBSE 3M • Electromagnet Principle & Core Material Comparison',
        keyTakeaway: 'The magnetic field B is directly proportional to current I. When a soft-iron core is placed inside the solenoid, the slope of the B-I characteristic increases dramatically due to high magnetic permeability (electromagnet action). When current is switched OFF (I = 0), soft iron loses its magnetism immediately.',
        svgOrTikz: wrapPlotSvg(
          'ch10-4-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <line x1="248" y1="108" x2="248" y2="264" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="264" x2="288" y2="68" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="92" y1="264" x2="486" y2="174" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="7 4"/>
          ${plotDot(248, 108, '#059669')}
          ${plotDot(248, 228, '#2563eb')}
          ${plotPill(298, 74, 'Soft Iron Core (Electromagnet, High μ<tspan baseline-shift="sub" font-size="9">r</tspan>)', { anchor: 'start', color: '#047857', border: '#6ee7b7', w: 228 })}
          ${plotPill(486, 150, 'Air Core (Standard Solenoid)', { anchor: 'end', color: '#1d4ed8', border: '#93c5fd', w: 186 })}
          ${plotPill(262, 166, 'Same I<tspan baseline-shift="sub" font-size="9">0</tspan>: B<tspan baseline-shift="sub" font-size="9">iron</tspan> ≫ B<tspan baseline-shift="sub" font-size="9">air</tspan>', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 148 })}
          ${plotPill(518, 238, 'B = μ<tspan baseline-shift="sub" font-size="9">0</tspan> μ<tspan baseline-shift="sub" font-size="9">r</tspan> n I  (Slope ∝ μ · n)', { anchor: 'end', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 186 })}
          <text x="248" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">I<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          ${plotAxes('ch10-4-g1', 92, 54, 528, 264, 'Current I (A)', 'Magnetic Field B (T)', 'O')}
          `
        ),
      },
      {
        id: 'ch10-4-g2',
        title: 'Magnetic Field B vs. Distance r from a Straight Wire (1/r Decay)',
        examFrequency: 'CBSE 2M / 3M • Fundamental Field Distribution Law',
        keyTakeaway: 'The concentric circular magnetic field lines around a straight current-carrying wire become larger and more widely spaced as the distance r increases, demonstrating B ∝ 1/r (inverse distance law). Close to the wire, the field lines are crowded and the magnetic field is strongest.',
        svgOrTikz: wrapPlotSvg(
          'ch10-4-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 134 84 L 144 120 L 165 161 L 196 192 L 248 216 L 300 228 L 404 240 L 508 246 L 508 264 L 134 264 Z" fill="url(#ch10-4-g2-grad-blue)"/>
          <line x1="92" y1="120" x2="144" y2="120" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="144" y1="120" x2="144" y2="264" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="192" x2="196" y2="192" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="196" y1="192" x2="196" y2="264" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="228" x2="300" y2="228" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="300" y1="228" x2="300" y2="264" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <path d="M 134 84 C 148 130, 168 172, 196 192 C 232 216, 276 226, 300 228 C 362 238, 436 243, 508 246" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(144, 120, '#e11d48')}
          ${plotDot(196, 192, '#2563eb')}
          ${plotDot(300, 228, '#059669')}
          ${plotPill(160, 114, 'Near wire: Crowded field (2B<tspan baseline-shift="sub" font-size="9">0</tspan>)', { anchor: 'start', color: '#be123c', border: '#fda4af', w: 196 })}
          ${plotPill(212, 170, 'r<tspan baseline-shift="sub" font-size="9">0</tspan> → 2r<tspan baseline-shift="sub" font-size="9">0</tspan> ⇒ B<tspan baseline-shift="sub" font-size="9">0</tspan> → B<tspan baseline-shift="sub" font-size="9">0</tspan>/2', { anchor: 'start', color: '#047857', border: '#6ee7b7', w: 162 })}
          ${plotPill(518, 72, 'B = μ<tspan baseline-shift="sub" font-size="9">0</tspan>I / (2πr) ∝ 1/r', { anchor: 'end', color: '#1e293b', bg: '#eff6ff', border: '#93c5fd', w: 164 })}
          <g>
            <rect x="404" y="96" width="114" height="94" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <circle cx="461" cy="138" r="34" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 3"/>
            <circle cx="461" cy="138" r="22" fill="none" stroke="#3b82f6" stroke-width="1.3"/>
            <circle cx="461" cy="138" r="12" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
            <circle cx="461" cy="138" r="3.5" fill="#1e293b"/>
            <text x="461" y="183" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.5" font-weight="600" fill="#475569">Spacing widens ∝ r</text>
          </g>
          <text x="84" y="124" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">2B<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="196" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">B<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="232" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#047857">B<tspan baseline-shift="sub" font-size="8.5">0</tspan>/2</text>
          <text x="196" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">r<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="300" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">2r<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="404" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">3r<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          ${plotAxes('ch10-4-g2', 92, 54, 528, 264, 'Distance r from Wire (m)', 'Magnetic Field B (T)', 'O')}
          `
        ),
      },
    ],
  },
};

export default CLASS10_FORMULA_SHEETS;
