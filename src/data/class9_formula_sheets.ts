import type { ChapterFormulaSheet } from './types';

const FONT_SANS = "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif";

function sineWavePath(
  x0: number,
  yMid: number,
  width: number,
  cycles: number,
  amp: number,
): string {
  const steps = Math.max(48, Math.round(cycles * 28));
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const x = x0 + frac * width;
    const y = yMid - amp * Math.sin(frac * cycles * Math.PI * 2);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function plotGrid(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stepX = 40,
  stepY = 36,
): string {
  const lines: string[] = [];
  for (let x = x1 + stepX; x < x2; x += stepX) {
    lines.push(
      `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#e2e8f0" stroke-width="0.9" stroke-dasharray="3 3"/>`,
    );
  }
  for (let y = y1 + stepY; y < y2; y += stepY) {
    lines.push(
      `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#e2e8f0" stroke-width="0.9" stroke-dasharray="3 3"/>`,
    );
  }
  return lines.join('\n');
}

function plotAxes(
  ox: number,
  oy: number,
  maxX: number,
  minY: number,
  arrowId: string,
  xLabel: string,
  yLabel: string,
): string {
  return `
    <line x1="${ox - 12}" y1="${oy}" x2="${maxX}" y2="${oy}" stroke="#334155" stroke-width="2.1" marker-end="url(#${arrowId})"/>
    <line x1="${ox}" y1="${oy + 12}" x2="${ox}" y2="${minY}" stroke="#334155" stroke-width="2.1" marker-end="url(#${arrowId})"/>
    <text x="${maxX - 4}" y="${oy + 22}" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#1e293b">${xLabel}</text>
    <text x="${ox + 10}" y="${minY + 12}" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#1e293b">${yLabel}</text>
  `;
}

function plotPill(
  cx: number,
  cy: number,
  w: number,
  h: number,
  text: string,
  bgFill: string,
  strokeColor: string,
  textColor: string,
  fontSize = 11.5,
): string {
  return `
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${bgFill}" stroke="${strokeColor}" stroke-width="1.25"/>
    <text x="${cx}" y="${cy + fontSize * 0.35}" text-anchor="middle" font-family="${FONT_SANS}" font-size="${fontSize}" font-weight="700" fill="${textColor}">${text}</text>
  `;
}

function plotDot(
  cx: number,
  cy: number,
  fill: string,
  radius = 4.5,
): string {
  return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}" stroke="#ffffff" stroke-width="1.8"/>`;
}

function wrapPlotSvg(idPrefix: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340" role="img" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto;">
  <defs>
    <marker id="${idPrefix}-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1 L 9 5 L 1 9 z" fill="#334155"/>
    </marker>
    <marker id="${idPrefix}-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/>
    </marker>
    <marker id="${idPrefix}-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1 L 9 5 L 1 9 z" fill="#4f46e5"/>
    </marker>
    <marker id="${idPrefix}-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1 L 9 5 L 1 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="600" height="340" rx="16" fill="#ffffff"/>
  ${body}
</svg>`;
}

export const CLASS9_FORMULA_SHEETS: Record<number, ChapterFormulaSheet> = {
  1: {
    classLevel: 'IX',
    chapterNum: 1,
    chapterTitle: 'Describing Motion Around Us',
    unitLabel: 'Class IX — Exploration (Unit: Motion & Force)',
    unitWeightage: 'NCERT Ch 4 • 3-Column Sheet',
    formulas: [
      {
        quantity: 'Average Speed ($v_{\\text{avg}}$)',
        formula: '$v_{\\text{avg}} = \\frac{\\text{Total Distance Travelled } (s)}{\\text{Total Time Taken } (t)}$',
        siUnit: '$\\text{m/s}$ ($\\text{m s}^{-1}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: 'Scalar quantity; always positive for a moving object ($\\text{km/h} \\times \\frac{5}{18} = \\text{m/s}$).',
      },
      {
        quantity: 'Speed Unit Conversion ($\\text{km/h} \\leftrightarrow \\text{m/s}$)',
        formula: '$1\\text{ km/h} = \\frac{5}{18}\\text{ m/s}; \\quad 1\\text{ m/s} = \\frac{18}{5}\\text{ km/h} = 3.6\\text{ km/h}$',
        siUnit: 'Conversion Factor',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: 'Derived from $\\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{5}{18}\\text{ m/s}$.',
      },
      {
        quantity: 'Average Velocity (General & Uniform Acceleration)',
        formula: '$\\vec{v}_{\\text{avg}} = \\frac{\\text{Net Displacement } (\\vec{s})}{\\text{Total Time } (t)}; \\quad v_{\\text{avg}} = \\frac{u + v}{2}$ (const. $a$)',
        siUnit: '$\\text{m/s}$ ($\\text{m s}^{-1}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: 'Vector quantity; $\\frac{u+v}{2}$ applies ONLY when acceleration $a$ is uniform.',
      },
      {
        quantity: 'Uniform Acceleration ($a$)',
        formula: '$a = \\frac{v - u}{t} = \\text{Slope of } v\\text{–}t \\text{ graph}$',
        siUnit: '$\\text{m/s}^2$ ($\\text{m s}^{-2}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-2}]$',
        note: '$a > 0$: velocity increases; $a < 0$: retardation (deceleration).',
      },
      {
        quantity: '1st Equation of Motion (Velocity–Time)',
        formula: '$v = u + at$',
        siUnit: '$\\text{m/s}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: 'Connects initial velocity $u$, final velocity $v$, uniform acceleration $a$, and time $t$.',
      },
      {
        quantity: '2nd Equation of Motion (Position–Time)',
        formula: '$s = ut + \\frac{1}{2}at^2$',
        siUnit: '$\\text{m}$ (metre)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0]$',
        note: 'Equal to the total area enclosed under the $v\\text{–}t$ trapezium from $0$ to $t$.',
      },
      {
        quantity: '3rd Equation of Motion (Position–Velocity)',
        formula: '$v^2 - u^2 = 2as$',
        siUnit: '$\\text{m}^2\\text{/s}^2$',
        dimensions: '$[\\text{M}^0\\text{L}^2\\text{T}^{-2}]$',
        note: 'Time-independent relation; very useful for braking distance $s = \\frac{u^2}{2|a|}$.',
      },
      {
        quantity: 'Equations of Free Fall ($a = +g$ down, $-g$ up)',
        formula: '$v = u \\pm gt; \\quad h = ut \\pm \\frac{1}{2}gt^2; \\quad v^2 = u^2 \\pm 2gh$',
        siUnit: '$g \\approx 9.8\\text{ m/s}^2$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-2}]$',
        note: 'Dropped from rest: $u = 0 \\implies t = \\sqrt{\\frac{2h}{g}}$. Thrown up: $H_{\\max} = \\frac{u^2}{2g}$.',
      },
      {
        quantity: 'Uniform Circular Motion Speed ($v$)',
        formula: '$v = \\frac{2\\pi r}{T}$',
        siUnit: '$\\text{m/s}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: 'Speed is constant, but direction of velocity changes continuously — hence it is accelerated motion.',
      },
    ],
    graphs: [
      {
        id: 'ix9-fs-1-g1',
        title: 'Distance–Time (x–t) Graph Comparison: Rest vs Uniform vs Accelerated',
        examFrequency: 'CBSE Foundation 3M • Slope Reading & Motion Identification',
        keyTakeaway:
          'Slope of the x–t graph equals instantaneous speed/velocity. A horizontal line means zero slope (object at rest); a straight inclined line represents constant speed; an upward curve indicates increasing slope (acceleration).',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs1-g1',
          `
            <rect x="78" y="42" width="474" height="236" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            ${plotGrid(78, 42, 552, 278, 56, 46)}
            ${plotAxes(78, 278, 560, 32, 'ix9-fs1-g1-axis', 'Time t (s)', 'Distance x (m)')}

            <!-- Tick labels on axes -->
            <text x="72" y="294" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">0</text>
            <text x="190" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">t₁</text>
            <text x="358" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">t₂</text>

            <!-- Object at Rest: horizontal line at y=224 -->
            <line x1="78" y1="224" x2="532" y2="224" stroke="#0891b2" stroke-width="2.75" stroke-dasharray="7 4"/>
            ${plotPill(448, 204, 152, 24, 'At Rest (Slope = 0)', '#ecfeff', '#06b6d4', '#0e7490', 11)}

            <!-- Uniform Motion: straight green line from (78, 278) to (524, 96) -->
            <line x1="78" y1="278" x2="524" y2="96" stroke="#059669" stroke-width="3"/>
            <!-- Slope triangle on uniform line: (190, 232) to (358, 164) -->
            <line x1="190" y1="232" x2="358" y2="232" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
            <line x1="358" y1="232" x2="358" y2="164" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
            ${plotDot(190, 232, '#059669', 4)}
            ${plotDot(358, 164, '#059669', 4)}
            <text x="274" y="246" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#047857">Δt = t₂ − t₁</text>
            <text x="366" y="201" text-anchor="start" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#047857">Δx</text>
            ${plotPill(452, 134, 162, 24, 'Uniform Speed (Slope = v)', '#ecfdf5', '#10b981', '#065f46', 11)}

            <!-- Non-uniform accelerated motion: concave-up curve -->
            <path d="M 78 278 Q 220 264 334 52" fill="none" stroke="#4f46e5" stroke-width="3.2"/>
            ${plotDot(334, 52, '#4f46e5', 4.5)}
            ${plotPill(222, 70, 176, 26, 'Accelerated (Increasing Slope)', '#eef2ff', '#6366f1', '#3730a3', 11)}
          `,
        ),
      },
      {
        id: 'ix9-fs-1-g2',
        title: 'Velocity–Time (v–t) Graph: Slope & Trapezium Area Derivation',
        examFrequency: 'High-Yield NCERT Ch 4 Derivation • s = ut + ½at²',
        keyTakeaway:
          'Under uniform acceleration a, the v–t plot is a straight line AB from initial velocity u to final velocity v. Its slope gives acceleration a = (v − u)/t, while total shaded area OABE gives displacement s = ut + ½at².',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs1-g2',
          `
            <rect x="82" y="38" width="466" height="236" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            ${plotGrid(82, 38, 548, 274, 58, 44)}

            <!-- Shaded Rectangle OADE (Area = u * t) -->
            <polygon points="82,190 426,190 426,274 82,274" fill="#06b6d4" fill-opacity="0.16"/>
            <!-- Shaded Triangle ADB (Area = 1/2 (v - u) t) -->
            <polygon points="82,190 426,74 426,190" fill="#f59e0b" fill-opacity="0.20"/>

            ${plotAxes(82, 274, 558, 28, 'ix9-fs1-g2-axis', 'Time t (s)', 'Velocity v (m/s)')}

            <!-- Dashed construction lines AD, BD, BE -->
            <line x1="82" y1="190" x2="426" y2="190" stroke="#0891b2" stroke-width="1.8" stroke-dasharray="5 4"/>
            <line x1="426" y1="74" x2="426" y2="274" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 4"/>
            <line x1="82" y1="74" x2="426" y2="74" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 4"/>

            <!-- Main velocity line AB -->
            <line x1="82" y1="190" x2="426" y2="74" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#ix9-fs1-g2-indigo)"/>

            <!-- Key points -->
            ${plotDot(82, 274, '#334155', 4.5)}
            ${plotDot(82, 190, '#4f46e5', 5)}
            ${plotDot(426, 74, '#4f46e5', 5)}
            ${plotDot(426, 190, '#0891b2', 4.2)}
            ${plotDot(426, 274, '#334155', 4.5)}

            <!-- Axis & Vertex Labels -->
            <text x="72" y="288" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#1e293b">O</text>
            <text x="72" y="194" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#4f46e5">A (u)</text>
            <text x="72" y="78" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#1e293b">v</text>
            <text x="434" y="70" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#4f46e5">B (t, v)</text>
            <text x="436" y="194" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#0e7490">D</text>
            <text x="426" y="290" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#1e293b">E (t)</text>

            <!-- Rise annotation (v - u = at) -->
            <line x1="444" y1="190" x2="444" y2="74" stroke="#d97706" stroke-width="1.6"/>
            <text x="454" y="136" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#b45309">BD = v − u = at</text>

            <!-- Area and Slope Pills -->
            ${plotPill(224, 114, 152, 24, 'Slope = (v − u)/t = a', '#eef2ff', '#6366f1', '#3730a3', 11)}
            ${plotPill(310, 156, 156, 24, 'Area(ΔADB) = ½at²', '#fffbeb', '#f59e0b', '#92400e', 11)}
            ${plotPill(254, 232, 148, 24, 'Area(OADE) = u·t', '#ecfeff', '#06b6d4', '#0e7490', 11)}

            <!-- Clean formula banner at bottom -->
            ${plotPill(300, 318, 376, 26, 'Displacement s = Area(OABE) = ut + ½at²', '#f1f5f9', '#cbd5e1', '#0f172a', 11.5)}
          `,
        ),
      },
      {
        id: 'ix9-fs-1-g3',
        title: 'Uniform Circular Motion: Constant Speed, Changing Velocity',
        examFrequency: 'CBSE Conceptual & Reasoning Favorite • 2M / 3M',
        keyTakeaway:
          'Along a circular path of radius r, speed v = 2πr/T stays constant in magnitude, but velocity direction is tangent to the circle and turns at every instant due to an inward centripetal acceleration directed toward centre O.',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs1-g3',
          `
            <!-- Soft orbit arena backdrop -->
            <circle cx="195" cy="170" r="102" fill="#f8fafc" stroke="#334155" stroke-width="2.4" stroke-dasharray="6 4"/>
            <circle cx="195" cy="170" r="4.5" fill="#1e293b"/>
            <text x="184" y="186" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#1e293b">O</text>

            <!-- Radii to P1 (top) and P2 (right) -->
            <line x1="195" y1="170" x2="195" y2="68" stroke="#64748b" stroke-width="1.7"/>
            <line x1="195" y1="170" x2="297" y2="170" stroke="#64748b" stroke-width="1.7"/>
            <text x="246" y="162" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#475569">r</text>

            <!-- Perpendicular right-angle symbol at P1 & P2 -->
            <polyline points="195,80 207,80 207,68" fill="none" stroke="#64748b" stroke-width="1.3"/>
            <polyline points="285,170 285,182 297,182" fill="none" stroke="#64748b" stroke-width="1.3"/>

            <!-- Tangent velocity vectors -->
            <line x1="195" y1="68" x2="275" y2="68" stroke="#059669" stroke-width="3" marker-end="url(#ix9-fs1-g3-emerald)"/>
            <line x1="297" y1="170" x2="297" y2="250" stroke="#059669" stroke-width="3" marker-end="url(#ix9-fs1-g3-emerald)"/>
            <line x1="123" y1="242" x2="66" y2="185" stroke="#059669" stroke-width="3" marker-end="url(#ix9-fs1-g3-emerald)"/>

            <!-- Inward centripetal acceleration vectors -->
            <line x1="195" y1="74" x2="195" y2="122" stroke="#e11d48" stroke-width="2.5" marker-end="url(#ix9-fs1-g3-rose)"/>
            <line x1="291" y1="170" x2="243" y2="170" stroke="#e11d48" stroke-width="2.5" marker-end="url(#ix9-fs1-g3-rose)"/>

            <!-- Dots at P1, P2, P3 -->
            ${plotDot(195, 68, '#4f46e5', 5.5)}
            ${plotDot(297, 170, '#4f46e5', 5.5)}
            ${plotDot(123, 242, '#4f46e5', 5.5)}

            <!-- Vector Labels -->
            <text x="195" y="54" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#3730a3">P₁</text>
            <text x="282" y="72" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#047857">v₁ (Tangent)</text>
            <text x="206" y="114" text-anchor="start" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">a<tspan dy="3" font-size="8.5">c</tspan><tspan dy="-3"> (Inward)</tspan></text>
            <text x="310" y="166" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#3730a3">P₂</text>
            <text x="308" y="236" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#047857">v₂</text>
            <text x="58" y="176" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#047857">v₃</text>

            <!-- Summary Concept Card on Right -->
            <rect x="374" y="44" width="206" height="248" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="477" y="72" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="800" fill="#0f172a">Key NCERT Facts</text>
            <line x1="394" y1="84" x2="560" y2="84" stroke="#cbd5e1" stroke-width="1"/>

            ${plotPill(477, 114, 174, 28, 'Speed = 2πr / T (Constant)', '#ecfdf5', '#10b981', '#065f46', 11)}
            <text x="477" y="152" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#334155">Velocity Direction:</text>
            <text x="477" y="170" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">Tangent to path; turns</text>
            <text x="477" y="185" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">at every point → v₁ ≠ v₂</text>

            ${plotPill(477, 222, 174, 28, 'Accelerated Motion', '#fff1f2', '#f43f5e', '#9f1239', 11)}
            <text x="477" y="260" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">1 Full Revolution:</text>
            <text x="477" y="276" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#0f172a">Distance = 2πr, Disp. = 0</text>
          `,
        ),
      },
    ],
  },
  2: {
    classLevel: 'IX',
    chapterNum: 2,
    chapterTitle: 'How Forces Affect Motion',
    unitLabel: 'Class IX — Exploration (Unit: Motion & Force)',
    unitWeightage: 'NCERT Ch 6 • 3-Column Sheet',
    formulas: [
      {
        quantity: 'Collinear Net Force ($\\vec{F}_{\\text{net}}$)',
        formula: '$F_{\\text{net}} = F_1 + F_2 \\text{ (same)}; \\quad F_{\\text{net}} = |F_1 - F_2| \\text{ (opposite)}$',
        siUnit: '$\\text{N}$ (newton)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Balanced if $F_{\\text{net}} = 0$ ($a = 0$); unbalanced if $F_{\\text{net}} \\ne 0$.',
      },
      {
        quantity: 'Gravitational Weight ($W$) & Flat-Surface Normal ($N$)',
        formula: '$W = m\\,g; \\quad N = m\\,g \\text{ (vertical balance)}$',
        siUnit: '$\\text{N}$ ($g \\approx 9.8\\text{ m s}^{-2}$)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Normal force acts vertically upward, balancing downward weight on a level table.',
      },
      {
        quantity: "Newton's Second Law of Motion",
        formula: '$F_{\\text{net}} = m\\,a \\qquad \\iff \\qquad a = \\frac{F_{\\text{net}}}{m} = \\frac{F_{\\text{app}} - f}{m}$',
        siUnit: '$\\text{N}$ ($\\text{kg m s}^{-2}$)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: '$a \\propto F_{\\text{net}}$ for fixed mass $m$; $a \\propto \\frac{1}{m}$ for fixed net force.',
      },
      {
        quantity: 'Definition of $1\\text{ newton}$ ($1\\text{ N}$)',
        formula: '$1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m s}^{-2}$',
        siUnit: '$1\\text{ N} = 1\\text{ kg m s}^{-2}$',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Unit name written in lowercase (newton); symbol is capital $\\text{N}$.',
      },
      {
        quantity: 'Linear Momentum ($\\vec{p}$)',
        formula: '$\\vec{p} = m\\,\\vec{v}$',
        siUnit: '$\\text{kg m s}^{-1}$ (or $\\text{N s}$)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-1}]$',
        note: 'Vector quantity directed strictly along instantaneous velocity $\\vec{v}$.',
      },
      {
        quantity: 'Force–Momentum / Cushioning Relation',
        formula: '$F_{\\text{net}} = \\frac{\\Delta p}{\\Delta t} = \\frac{m(v - u)}{t}$',
        siUnit: '$\\text{N}$ (newton)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Increasing stopping duration $\\Delta t$ (airbags, catching hands) lowers impact force $F$.',
      },
      {
        quantity: 'Connected Multi-Body System Acceleration',
        formula: '$F_{\\text{net}} = (m_1 + m_2)\\,a \\implies a = \\frac{F_{\\text{net}}}{m_1 + m_2}$',
        siUnit: '$\\text{m s}^{-2}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-2}]$',
        note: 'Combined bodies share one common acceleration; internal contact pairs cancel overall.',
      },
      {
        quantity: "Newton's Third Law (Action–Reaction Pair)",
        formula: '$\\vec{F}_{BA} = -\\vec{F}_{AB} \\quad (|\\vec{F}_{BA}| = |\\vec{F}_{AB}|)$',
        siUnit: '$\\text{N}$ (newton)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Forces NEVER cancel because $\\vec{F}_{AB}$ acts on $B$ and $\\vec{F}_{BA}$ acts on $A$.',
      },
      {
        quantity: 'Third Law Recoil Acceleration Ratio',
        formula: '$\\frac{a_1}{a_2} = \\frac{m_2}{m_1}$ (when $m_1\\,a_1 = m_2\\,a_2 = F$)',
        siUnit: 'Dimensionless Ratio',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: 'Equal force causes larger acceleration on the lighter mass.',
      },
    ],
    graphs: [
      {
        id: 'ix9-fs-2-g1',
        title: 'Complete Free-Body Diagram (FBD) of a Block on a Surface',
        examFrequency: 'CBSE Foundation 3M • Balanced vs. Unbalanced Forces',
        keyTakeaway:
          'Always separate vertical forces (N = mg, vertically balanced) from horizontal forces (F_app − f = F_net). Only unbalanced net horizontal force F_net causes horizontal acceleration a = F_net / m.',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs2-g1',
          `
            <!-- Level table surface -->
            <rect x="44" y="218" width="512" height="16" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
            <line x1="44" y1="218" x2="556" y2="218" stroke="#334155" stroke-width="2.4"/>
            <g stroke="#94a3b8" stroke-width="1.2">
              <line x1="76" y1="234" x2="88" y2="218"/><line x1="136" y1="234" x2="148" y2="218"/>
              <line x1="456" y1="234" x2="468" y2="218"/><line x1="516" y1="234" x2="528" y2="218"/>
            </g>

            <!-- Central Block -->
            <rect x="234" y="140" width="132" height="78" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
            <circle cx="300" cy="179" r="4.5" fill="#0f172a"/>
            <text x="300" y="166" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="800" fill="#0c4a6e">Block Mass m</text>

            <!-- Normal Force N Upward -->
            <line x1="300" y1="140" x2="300" y2="66" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#ix9-fs2-g1-indigo)"/>
            ${plotPill(300, 44, 146, 26, 'Normal Force N (↑)', '#eef2ff', '#6366f1', '#3730a3', 11.5)}

            <!-- Weight W = mg Downward -->
            <line x1="300" y1="179" x2="300" y2="274" stroke="#e11d48" stroke-width="3.2" marker-end="url(#ix9-fs2-g1-rose)"/>
            ${plotPill(300, 294, 148, 26, 'Weight W = mg (↓)', '#fff1f2', '#f43f5e', '#9f1239', 11.5)}

            <!-- Applied Force F_app Rightward -->
            <line x1="366" y1="179" x2="480" y2="179" stroke="#059669" stroke-width="3.4" marker-end="url(#ix9-fs2-g1-emerald)"/>
            ${plotPill(486, 146, 152, 26, 'Applied Push F_app →', '#ecfdf5', '#10b981', '#065f46', 11)}

            <!-- Opposing Friction f Leftward -->
            <line x1="234" y1="204" x2="128" y2="204" stroke="#e11d48" stroke-width="3" marker-end="url(#ix9-fs2-g1-rose)"/>
            ${plotPill(116, 168, 150, 26, '← Friction f (Opposes)', '#fffbeb', '#f59e0b', '#92400e', 11)}

            <!-- Net Force Summary Badges -->
            ${plotPill(112, 68, 174, 30, 'Vertical: N = mg (Balanced)', '#f8fafc', '#cbd5e1', '#1e293b', 11)}
            ${plotPill(482, 68, 186, 30, 'Net: F_net = F_app − f = ma', '#eff6ff', '#3b82f6', '#1d4ed8', 11)}
          `,
        ),
      },
      {
        id: 'ix9-fs-2-g2',
        title: 'Acceleration vs. Force (a–F) Graph for Two Masses (m₁ < m₂)',
        examFrequency: 'CBSE High-Yield 2M/3M • Slope = 1/m Comparison',
        keyTakeaway:
          'At fixed mass, acceleration a is directly proportional to net force F (straight line through origin with slope 1/m). At the same force F₀, the lighter mass m₁ acquires strictly larger acceleration (a₁ > a₂).',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs2-g2',
          `
            <rect x="80" y="40" width="466" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            ${plotGrid(80, 40, 546, 280, 58, 48)}
            ${plotAxes(80, 280, 558, 28, 'ix9-fs2-g2-axis', 'Net Force F (N)', 'Acceleration a (m/s²)')}

            <!-- Steeper line for lighter mass m1 (e.g. m1 = 2 kg) -->
            <line x1="80" y1="280" x2="368" y2="54" stroke="#059669" stroke-width="3.2" marker-end="url(#ix9-fs2-g2-emerald)"/>
            <!-- Gentler line for heavier mass m2 (e.g. m2 = 4 kg) -->
            <line x1="80" y1="280" x2="528" y2="148" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#ix9-fs2-g2-indigo)"/>

            <!-- Vertical comparison slice at F0 = 312 -->
            <line x1="312" y1="98" x2="312" y2="280" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/>
            <line x1="80" y1="98" x2="312" y2="98" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4 4"/>
            <line x1="80" y1="212" x2="312" y2="212" stroke="#6366f1" stroke-width="1.3" stroke-dasharray="4 4"/>

            ${plotDot(312, 98, '#059669', 5)}
            ${plotDot(312, 212, '#4f46e5', 5)}

            <!-- Axis Tick Labels -->
            <text x="72" y="294" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#334155">0</text>
            <text x="312" y="296" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#1e293b">F₀</text>
            <text x="72" y="102" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#047857">a₁</text>
            <text x="72" y="216" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#3730a3">a₂</text>

            <!-- Line & Concept Pills -->
            ${plotPill(448, 70, 178, 26, 'Lighter m₁ (Slope = 1/m₁)', '#ecfdf5', '#10b981', '#065f46', 11)}
            ${plotPill(452, 198, 178, 26, 'Heavier m₂ (Slope = 1/m₂)', '#eef2ff', '#6366f1', '#3730a3', 11)}
            ${plotPill(292, 318, 294, 24, 'At equal force F₀: m₁ < m₂ ⇒ a₁ > a₂', '#f1f5f9', '#cbd5e1', '#0f172a', 11)}
          `,
        ),
      },
      {
        id: 'ix9-fs-2-g3',
        title: 'Acceleration vs. Mass (a–m) Hyperbola at Constant Force F',
        examFrequency: 'NCERT Activity Curve • Inverse Proportionality a ∝ 1/m',
        keyTakeaway:
          'When constant unbalanced force F pushes different masses m, acceleration decays hyperbolically as a = F/m. Doubling mass cuts acceleration to half (a₁m₁ = a₂m₂ = F).',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs2-g3',
          `
            <rect x="82" y="40" width="464" height="238" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            ${plotGrid(82, 40, 546, 278, 56, 46)}
            ${plotAxes(82, 278, 558, 28, 'ix9-fs2-g3-axis', 'Mass m (kg)', 'Acceleration a (m/s²)')}

            <!-- Hyperbola a = 24 / m plotted on m in [1.2 .. 9.6], x = 82 + m*46, y = 278 - a*10 -->
            <path d="M 137 78 C 165 152, 210 198, 266 218 S 410 245, 524 253" fill="none" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>

            <!-- Highlight lattice points: m=2 (a=12) => (174, 158); m=4 (a=6) => (266, 218); m=8 (a=3) => (450, 248) -->
            <line x1="174" y1="158" x2="174" y2="278" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="82" y1="158" x2="174" y2="158" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>

            <line x1="266" y1="218" x2="266" y2="278" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="82" y1="218" x2="266" y2="218" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>

            <line x1="450" y1="248" x2="450" y2="278" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="82" y1="248" x2="450" y2="248" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>

            ${plotDot(174, 158, '#e11d48', 5)}
            ${plotDot(266, 218, '#e11d48', 5)}
            ${plotDot(450, 248, '#e11d48', 5)}

            <!-- Axis Numeric Ticks -->
            <text x="174" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#475569">2 kg</text>
            <text x="266" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#475569">4 kg</text>
            <text x="450" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#475569">8 kg</text>

            <text x="72" y="162" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">12</text>
            <text x="72" y="222" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">6</text>
            <text x="72" y="252" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">3</text>

            <!-- Point labels & Concept Box -->
            <text x="184" y="150" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#9f1239">(2 kg, 12 m/s²)</text>
            <text x="276" y="210" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#9f1239">(4 kg, 6 m/s²)</text>
            <text x="450" y="236" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#9f1239">(8 kg, 3 m/s²)</text>

            <rect x="292" y="58" width="234" height="66" rx="12" fill="#fff1f2" stroke="#fda4af" stroke-width="1.3"/>
            <text x="409" y="81" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="800" fill="#9f1239">Inverse Relation: a = F / m</text>
            <text x="409" y="100" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">F = 24 N → m · a = 24 (const.)</text>
            <text x="409" y="115" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#475569">2× Mass ⇒ ½ Acceleration</text>
          `,
        ),
      },
    ],
  },
  3: {
    classLevel: 'IX',
    chapterNum: 3,
    chapterTitle: 'Work, Energy, and Simple Machines',
    unitLabel: 'Class IX — Exploration (Unit: Energy & Machines)',
    unitWeightage: 'NCERT Ch 7 • 3-Column Sheet',
    formulas: [
      {
        quantity: 'Scientific Work Done ($W$)',
        formula: '$W = F \\times s \\quad (\\text{along } F) = \\text{Area under } F\\text{–}x \\text{ graph}$',
        siUnit: '$\\text{J}$ (joule $= \\text{N m}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: 'Zero work if $F = 0$, $s = 0$, or $F \\perp s$ ($90^\\circ$); scalar quantity.',
      },
      {
        quantity: 'Work–Energy Theorem',
        formula: '$W = \\Delta E = E_{\\text{final}} - E_{\\text{initial}}$',
        siUnit: '$\\text{J}$ (joule)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: 'Positive work adds energy; negative work (e.g. friction) removes energy.',
      },
      {
        quantity: 'Kinetic Energy ($K$)',
        formula: '$K = \\frac{1}{2} m v^2 = \\frac{p^2}{2m}$',
        siUnit: '$\\text{J}$ (joule)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: 'Always $\\ge 0$; doubling speed $v$ increases KE by $4\\times$.',
      },
      {
        quantity: 'Gravitational Potential Energy ($U$)',
        formula: '$U = m g h$',
        siUnit: '$\\text{J}$ (joule)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: 'Property of Earth–object system relative to chosen ground reference $h = 0$.',
      },
      {
        quantity: 'Conservation of Mechanical Energy',
        formula: '$E = K + U = \\frac{1}{2} m v^2 + m g h = \\text{constant}$',
        siUnit: '$\\text{J}$ (joule)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}]$',
        note: 'Holds under gravity alone when friction and air drag are absent.',
      },
      {
        quantity: 'Bottom Speed (Free Fall / Smooth Slide)',
        formula: '$v = \\sqrt{2 g h}$',
        siUnit: '$\\text{m s}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: 'Depends strictly on vertical drop height $h$—independent of mass $m$ or ramp shape!',
      },
      {
        quantity: 'Mechanical Power ($P$)',
        formula: '$P = \\frac{W}{t} = \\frac{\\Delta E}{t} = F\\,v \\text{ (const. } v\\text{)}$',
        siUnit: '$\\text{W}$ (watt $= \\text{J s}^{-1}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}]$',
        note: '$1\\text{ kW} = 1000\\text{ W}$; lifting twice as fast keeps $W$ same and doubles $P$.',
      },
      {
        quantity: 'Mechanical Advantage ($\\text{MA}$)',
        formula: '$\\text{MA} = \\frac{\\text{Load}}{\\text{Effort}}$',
        siUnit: 'Dimensionless Ratio',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: 'Fixed pulley changes force direction with ideal $\\text{MA} = 1$.',
      },
      {
        quantity: 'Inclined Plane (Ramp Force & MA)',
        formula: '$F\' \\times L = m g h \\implies \\text{MA} = \\frac{mg}{F\'} = \\frac{L}{h}$',
        siUnit: 'MA: Ratio; $F\'$: $\\text{N}$',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0]$',
        note: 'Machines cut effort force by increasing push distance $L$; ideal work $mgh$ is unchanged.',
      },
      {
        quantity: 'Lever Law (Torque Balance)',
        formula: '$F_1 \\times d_1 = F_2 \\times d_2 \\implies \\text{MA} = \\frac{F_2}{F_1} = \\frac{d_1}{d_2}$',
        siUnit: 'MA: Ratio; $F$: $\\text{N}$',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}]$',
        note: 'Effort arm $d_1 > d_2$ lowers effort force ($F_1 < F_2$).',
      },
    ],
    graphs: [
      {
        id: 'ix9-fs-3-g1',
        title: 'Work Done as Area Under Force–Displacement (F–x) Graph',
        examFrequency: 'CBSE Foundation 3M • Constant & Variable Force Area',
        keyTakeaway:
          'Geometric area enclosed between the Force curve F(x) and the displacement axis equals total mechanical work W. Rectangular area F₀s gives constant-force work, while trapezoidal/sloped areas handle varying forces.',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs3-g1',
          `
            <rect x="78" y="40" width="470" height="236" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            ${plotGrid(78, 40, 548, 276, 58, 46)}

            <!-- Shaded Rectangle Area 1 (Constant Force F0 from 0 to x1=236) -->
            <rect x="78" y="138" width="158" height="138" fill="#059669" fill-opacity="0.18"/>
            <!-- Shaded Trapezoid Area 2 (Variable Force rising from x1=236 to x2=394) -->
            <polygon points="236,138 394,78 394,276 236,276" fill="#4f46e5" fill-opacity="0.16"/>

            ${plotAxes(78, 276, 560, 28, 'ix9-fs3-g1-axis', 'Displacement x (m)', 'Force F (N)')}

            <!-- Force Profile Line -->
            <line x1="78" y1="138" x2="236" y2="138" stroke="#059669" stroke-width="3.2"/>
            <line x1="236" y1="138" x2="394" y2="78" stroke="#4f46e5" stroke-width="3.2"/>
            <line x1="236" y1="138" x2="236" y2="276" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
            <line x1="394" y1="78" x2="394" y2="276" stroke="#475569" stroke-width="1.6" stroke-dasharray="5 4"/>

            ${plotDot(78, 138, '#059669', 4.5)}
            ${plotDot(236, 138, '#4f46e5', 4.8)}
            ${plotDot(394, 78, '#4f46e5', 4.8)}

            <!-- Axis Ticks (well left of Displacement label) -->
            <text x="72" y="290" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#334155">0</text>
            <text x="236" y="292" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">x₁ = s</text>
            <text x="394" y="292" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#3730a3">x₂</text>
            <text x="72" y="142" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#047857">F₀</text>
            <text x="72" y="82" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#3730a3">F₂</text>

            <!-- Labels & Pills -->
            ${plotPill(157, 206, 138, 26, 'W₁ = F₀ · s (Const.)', '#ecfdf5', '#10b981', '#065f46', 10.5)}
            ${plotPill(315, 198, 144, 26, 'W₂ = Trapezium Area', '#eef2ff', '#6366f1', '#3730a3', 10.5)}
            ${plotPill(300, 318, 336, 24, 'Total Mechanical Work W = Shaded Area Under F–x', '#f1f5f9', '#cbd5e1', '#0f172a', 11)}
          `,
        ),
      },
      {
        id: 'ix9-fs-3-g2',
        title: 'Mechanical Energy vs. Height (E–h) Conservation Graph',
        examFrequency: 'CBSE 3M / 5M Board Classic • U = mgh, K = mg(H−h)',
        keyTakeaway:
          'Under gravity alone, Potential Energy U grows linearly with height h from 0 to mgH while Kinetic Energy K falls linearly from mgH to 0. They intersect at midpoint h = H/2 (K = U = ½mgH), and Total Energy E = mgH stays flat.',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs3-g2',
          `
            <rect x="80" y="42" width="464" height="236" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
            ${plotGrid(80, 42, 544, 278, 60, 48)}
            ${plotAxes(80, 278, 558, 28, 'ix9-fs3-g2-axis', 'Height h (m)', 'Energy E (J)')}

            <!-- Total Mechanical Energy E = mgH (constant horizontal line at y = 84) -->
            <line x1="80" y1="84" x2="436" y2="84" stroke="#059669" stroke-width="3.2" stroke-dasharray="8 4"/>
            <!-- Potential Energy U = mgh rising linearly from (80, 278) to (436, 84) -->
            <line x1="80" y1="278" x2="436" y2="84" stroke="#d97706" stroke-width="3.2"/>
            <!-- Kinetic Energy K = mg(H - h) falling linearly from (80, 84) to (436, 278) -->
            <line x1="80" y1="84" x2="436" y2="278" stroke="#4f46e5" stroke-width="3.2"/>

            <!-- Midpoint Intersection drop lines at (258, 181) -->
            <line x1="258" y1="181" x2="258" y2="278" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
            <line x1="80" y1="181" x2="258" y2="181" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
            <line x1="436" y1="84" x2="436" y2="278" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 4"/>

            ${plotDot(258, 181, '#0f172a', 5.2)}
            ${plotDot(80, 84, '#4f46e5', 4.5)}
            ${plotDot(436, 84, '#d97706', 4.5)}

            <!-- Axis Labels -->
            <text x="72" y="292" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#334155">0</text>
            <text x="258" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">H / 2</text>
            <text x="436" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">H</text>
            <text x="72" y="88" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">mgH</text>
            <text x="72" y="185" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#334155">½mgH</text>

            <!-- Pills -->
            ${plotPill(260, 62, 198, 24, 'Total Energy E = K + U = mgH', '#ecfdf5', '#10b981', '#065f46', 11)}
            ${plotPill(154, 148, 128, 24, 'Kinetic K = mg(H−h)', '#eef2ff', '#6366f1', '#3730a3', 10.5)}
            ${plotPill(374, 148, 122, 24, 'Potential U = mgh', '#fffbeb', '#f59e0b', '#92400e', 10.5)}
            ${plotPill(300, 318, 280, 24, 'Equal Energy Point at h = H/2: K = U = ½mgH', '#f1f5f9', '#cbd5e1', '#0f172a', 11)}
          `,
        ),
      },
      {
        id: 'ix9-fs-3-g3',
        title: 'Simple Machines Force–Distance Trade-Off: Inclined Plane & Lever',
        examFrequency: 'NCERT Ch 7 Core Concept • MA = Load/Effort & Work Conservation',
        keyTakeaway:
          'Simple machines lower the required effort force by multiplying the distance over which effort acts. Under ideal conditions, input work (Effort × Effort Distance) equals output work (Load × Load Displacement).',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs3-g3',
          `
            <!-- Left Card: Inclined Plane -->
            <rect x="20" y="20" width="272" height="296" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="156" y="46" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="800" fill="#0f172a">Inclined Plane (Ramp)</text>
            <polygon points="44,210 246,210 246,96" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
            <text x="256" y="156" font-family="${FONT_SANS}" font-size="12" font-weight="800" fill="#b45309">h</text>
            <text x="192" y="106" transform="rotate(-29 192 106)" font-family="${FONT_SANS}" font-size="11" font-weight="800" fill="#047857">Length L</text>
            <g transform="translate(106, 174) rotate(-29)">
              <rect x="-18" y="-22" width="36" height="22" rx="4" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
              <line x1="18" y1="-11" x2="58" y2="-11" stroke="#059669" stroke-width="2.8" marker-end="url(#ix9-fs3-g3-emerald)"/>
              <text x="40" y="-18" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="800" fill="#047857">F'</text>
            </g>
            ${plotPill(156, 250, 210, 26, 'MA = L / h   &   F\' = mg(h / L)', '#ecfdf5', '#10b981', '#065f46', 11)}
            <text x="156" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#334155">Work: F\' × L = mgh (Unchanged)</text>

            <!-- Right Card: Lever -->
            <rect x="308" y="20" width="272" height="296" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
            <text x="444" y="46" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="800" fill="#0f172a">Lever (Torque Balance)</text>
            <polygon points="376,198 390,166 404,198" fill="#475569"/>
            <text x="390" y="214" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#334155">Fulcrum</text>
            <line x1="334" y1="164" x2="554" y2="164" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>

            <!-- Load side left -->
            <rect x="330" y="132" width="32" height="30" rx="5" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
            <text x="346" y="151" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="800" fill="#9f1239">F₂</text>
            <line x1="346" y1="130" x2="346" y2="88" stroke="#e11d48" stroke-width="2.8" marker-end="url(#ix9-fs3-g3-rose)"/>
            <text x="352" y="80" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">Load ↑</text>

            <!-- Effort side right -->
            <line x1="544" y1="112" x2="544" y2="158" stroke="#4f46e5" stroke-width="3" marker-end="url(#ix9-fs3-g3-indigo)"/>
            <text x="530" y="102" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#3730a3">Effort F₁ ↓</text>

            <text x="366" y="179" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#be123c">d₂</text>
            <text x="468" y="156" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#3730a3">Effort Arm d₁</text>

            ${plotPill(444, 250, 210, 26, 'MA = d₁ / d₂   &   F₁·d₁ = F₂·d₂', '#eef2ff', '#6366f1', '#3730a3', 11)}
            <text x="444" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#334155">Work: F₁ × s_effort = F₂ × s_load</text>
          `,
        ),
      },
    ],
  },
  4: {
    classLevel: 'IX',
    chapterNum: 4,
    chapterTitle: 'Sound Waves: Characteristics and Applications',
    unitLabel: 'Class IX — Exploration (Unit: Sound & Waves)',
    unitWeightage: 'NCERT Ch 10 • 3-Column Sheet',
    formulas: [
      {
        quantity: 'Frequency ($\\nu$) & Time Period ($T$)',
        formula: '$\\nu = \\frac{1}{T} \\qquad \\iff \\qquad T = \\frac{1}{\\nu}$',
        siUnit: '$\\nu$: $\\text{Hz}$ ($\\text{s}^{-1}$); $T$: $\\text{s}$',
        dimensions: '$\\nu: [\\text{T}^{-1}]$',
        note: 'Pitch (shrillness) increases directly with higher oscillation frequency $\\nu$.',
      },
      {
        quantity: 'Wave Speed Equation',
        formula: '$v = \\frac{\\lambda}{T} = \\lambda\\,\\nu$',
        siUnit: '$\\text{m s}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: 'Fixed by medium & temperature; changing $\\nu$ changes $\\lambda = v/\\nu$, not $v$.',
      },
      {
        quantity: 'Speed of Sound in Standard Air',
        formula: '$v_{\\text{air}}(0^\\circ\\text{C}) \\approx 331\\text{ m s}^{-1}; \\quad v_{\\text{air}}(22^\\circ\\text{C}) \\approx 344\\text{ m s}^{-1}$',
        siUnit: '$\\text{m s}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}]$',
        note: '$v_{\\text{solids}} > v_{\\text{liquids}} > v_{\\text{gases}}$ (e.g. steel $\\approx 5000$, water $\\approx 1500\\text{ m s}^{-1}$).',
      },
      {
        quantity: 'Echo & SONAR Distance',
        formula: '$2 d = v \\times t \\implies d = \\frac{v \\times t}{2}$',
        siUnit: '$\\text{m}$ (metre)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0]$',
        note: 'Factor $\\frac{1}{2}$ accounts for round-trip travel to reflector and back.',
      },
      {
        quantity: 'Minimum Distance for Distinct Echo ($22^\\circ\\text{C}$ Air)',
        formula: '$d_{\\min} = \\frac{v \\times 0.1\\text{ s}}{2} = \\frac{344 \\times 0.1}{2} = 17.2\\text{ m}$',
        siUnit: '$\\text{m}$ ($\\approx 17\\text{ m}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0]$',
        note: 'Human brain persistence of hearing lasts $\\sim 0.1\\text{ s}$.',
      },
      {
        quantity: 'Human Audible Frequency Range',
        formula: '$20\\text{ Hz} \\le \\nu \\le 20{,}000\\text{ Hz} \\ (20\\text{ kHz})$',
        siUnit: '$\\text{Hz}$ / $\\text{kHz}$',
        dimensions: '$[\\text{T}^{-1}]$',
        note: 'Corresponds to air wavelengths $1.72\\text{ cm}$ to $17.2\\text{ m}$ at $22^\\circ\\text{C}$.',
      },
      {
        quantity: 'Infrasonic Sound',
        formula: '$\\nu < 20\\text{ Hz}$',
        siUnit: '$\\text{Hz}$',
        dimensions: '$[\\text{T}^{-1}]$',
        note: 'Produced ahead of earthquakes and used by elephants, whales & rhinoceroses.',
      },
      {
        quantity: 'Ultrasonic Sound (Ultrasound)',
        formula: '$\\nu > 20{,}000\\text{ Hz} \\ (> 20\\text{ kHz})$',
        siUnit: '$\\text{Hz}$ / $\\text{kHz}$',
        dimensions: '$[\\text{T}^{-1}]$',
        note: 'Used in SONAR, medical scans, flaw detection, bats & dolphins.',
      },
      {
        quantity: 'Sound Intensity ($I$)',
        formula: '$I = \\frac{E}{A \\cdot t}$',
        siUnit: '$\\text{W m}^{-2}$ ($\\text{J s}^{-1}\\text{ m}^{-2}$)',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-3}]$',
        note: 'Objective sound energy flow per area per second (distinct from ear loudness in dB).',
      },
    ],
    graphs: [
      {
        id: 'ix9-fs-4-g1',
        title: 'Compressions/Rarefactions Mapped to Density–Distance Wave Graph',
        examFrequency: 'CBSE High-Yield 3M • Reading λ, C, R & Amplitude A',
        keyTakeaway:
          'Longitudinal sound waves consist of crowded high-density Compressions (C) matching graph peaks and sparse low-density Rarefactions (R) matching graph troughs. Crest-to-crest distance equals wavelength λ.',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs4-g1',
          `
            <!-- Upper particle compression tube -->
            <rect x="74" y="28" width="474" height="58" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="122" y="29" width="52" height="56" fill="#0284c7" fill-opacity="0.16"/>
            <rect x="302" y="29" width="52" height="56" fill="#0284c7" fill-opacity="0.16"/>
            <rect x="478" y="29" width="52" height="56" fill="#0284c7" fill-opacity="0.16"/>
            <g stroke="#0369a1" stroke-width="1.8" stroke-linecap="round">
              <line x1="130" y1="36" x2="130" y2="78"/><line x1="137" y1="36" x2="137" y2="78"/><line x1="144" y1="36" x2="144" y2="78"/><line x1="151" y1="36" x2="151" y2="78"/><line x1="158" y1="36" x2="158" y2="78"/><line x1="165" y1="36" x2="165" y2="78"/>
              <line x1="202" y1="38" x2="202" y2="76" opacity="0.45"/><line x1="234" y1="38" x2="234" y2="76" opacity="0.4"/><line x1="266" y1="38" x2="266" y2="76" opacity="0.45"/>
              <line x1="310" y1="36" x2="310" y2="78"/><line x1="317" y1="36" x2="317" y2="78"/><line x1="324" y1="36" x2="324" y2="78"/><line x1="331" y1="36" x2="331" y2="78"/><line x1="338" y1="36" x2="338" y2="78"/><line x1="345" y1="36" x2="345" y2="78"/>
              <line x1="386" y1="38" x2="386" y2="76" opacity="0.45"/><line x1="418" y1="38" x2="418" y2="76" opacity="0.4"/><line x1="450" y1="38" x2="450" y2="76" opacity="0.45"/>
              <line x1="486" y1="36" x2="486" y2="78"/><line x1="493" y1="36" x2="493" y2="78"/><line x1="500" y1="36" x2="500" y2="78"/><line x1="507" y1="36" x2="507" y2="78"/><line x1="514" y1="36" x2="514" y2="78"/><line x1="521" y1="36" x2="521" y2="78"/>
            </g>
            <text x="148" y="20" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#0369a1">C</text>
            <text x="236" y="20" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#be123c">R</text>
            <text x="328" y="20" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#0369a1">C</text>
            <text x="418" y="20" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#be123c">R</text>
            <text x="504" y="20" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#0369a1">C</text>

            <!-- Lower Density-Distance Wave Graph (mean y=214) -->
            <line x1="74" y1="214" x2="556" y2="214" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ix9-fs4-g1-axis)"/>
            <line x1="74" y1="286" x2="74" y2="122" stroke="#334155" stroke-width="2" marker-end="url(#ix9-fs4-g1-axis)"/>
            <text x="64" y="136" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">Density</text>
            <text x="66" y="218" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#64748b">ρ₀</text>
            <text x="556" y="234" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">Distance x →</text>

            <!-- Sine curve: starts at 103 (rising), crest at 148, zero at 193, trough at 238, zero at 283, crest at 328, trough at 418, crest at 508 -->
            <path d="${sineWavePath(103, 214, 428, 2.38, 56)}" fill="none" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round"/>

            <!-- Vertical guide lines C1 & C2 -->
            <line x1="148" y1="86" x2="148" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
            <line x1="328" y1="86" x2="328" y2="158" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>

            <!-- Wavelength λ bracket -->
            <line x1="148" y1="136" x2="328" y2="136" stroke="#059669" stroke-width="2" marker-start="url(#ix9-fs4-g1-emerald)" marker-end="url(#ix9-fs4-g1-emerald)"/>
            ${plotPill(238, 126, 102, 22, 'Wavelength λ', '#ecfdf5', '#10b981', '#065f46', 10.5)}

            <!-- Amplitude A arrow at x=328 -->
            <line x1="328" y1="214" x2="328" y2="162" stroke="#e11d48" stroke-width="2.4" marker-end="url(#ix9-fs4-g1-rose)"/>
            <text x="336" y="192" font-family="${FONT_SANS}" font-size="11" font-weight="800" fill="#be123c">Amplitude A</text>

            ${plotPill(300, 316, 336, 24, 'C = Peak High Density  |  R = Trough Low Density', '#f1f5f9', '#cbd5e1', '#0f172a', 11)}
          `,
        ),
      },
      {
        id: 'ix9-fs-4-g2',
        title: 'Pitch vs. Loudness Waveform Comparison (2×2 Trace Matrix)',
        examFrequency: 'CBSE Direct 2M / 3M • Comparing Frequency & Amplitude',
        keyTakeaway:
          'Higher pitch packs more wave cycles into the same time window (higher frequency ν), whereas greater loudness stretches the wave taller vertically from the centreline (larger amplitude A).',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs4-g2',
          `
            <!-- Top-Left: Low Pitch + Soft -->
            <rect x="20" y="18" width="272" height="142" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
            ${plotPill(156, 38, 198, 22, 'Low Pitch (Low ν) • Soft (Small A)', '#eff6ff', '#3b82f6', '#1d4ed8', 10.5)}
            <line x1="38" y1="104" x2="274" y2="104" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="${sineWavePath(44, 104, 224, 2, 18)}" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>

            <!-- Top-Right: High Pitch + Soft -->
            <rect x="308" y="18" width="272" height="142" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
            ${plotPill(444, 38, 204, 22, 'High Pitch (High ν) • Soft (Small A)', '#eef2ff', '#6366f1', '#3730a3', 10.5)}
            <line x1="326" y1="104" x2="562" y2="104" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="${sineWavePath(332, 104, 224, 5, 18)}" fill="none" stroke="#4f46e5" stroke-width="2.6" stroke-linecap="round"/>

            <!-- Bottom-Left: Low Pitch + Loud -->
            <rect x="20" y="176" width="272" height="146" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
            ${plotPill(156, 196, 202, 22, 'Low Pitch (Low ν) • Loud (Large A)', '#ecfdf5', '#10b981', '#065f46', 10.5)}
            <line x1="38" y1="262" x2="274" y2="262" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="${sineWavePath(44, 262, 224, 2, 42)}" fill="none" stroke="#059669" stroke-width="2.8" stroke-linecap="round"/>

            <!-- Bottom-Right: High Pitch + Loud -->
            <rect x="308" y="176" width="272" height="146" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
            ${plotPill(444, 196, 208, 22, 'High Pitch (High ν) • Loud (Large A)', '#fff1f2', '#f43f5e', '#9f1239', 10.5)}
            <line x1="326" y1="262" x2="562" y2="262" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="${sineWavePath(332, 262, 224, 5, 42)}" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
          `,
        ),
      },
      {
        id: 'ix9-fs-4-g3',
        title: 'SONAR & Echo Reflection Geometry (Total Path 2d = v × t)',
        examFrequency: 'NCERT Ch 10 Board Favorite • 3M Depth Formula',
        keyTakeaway:
          'An echo or ultrasonic SONAR pulse travels twice the distance between source and reflector (down depth d and back up depth d). Always divide total path v × t by 2 to get d = vt/2.',
        svgOrTikz: wrapPlotSvg(
          'ix9-fs4-g3',
          `
            <!-- Sea & Seabed -->
            <rect x="28" y="88" width="544" height="178" rx="10" fill="#e0f2fe" fill-opacity="0.55"/>
            <line x1="28" y1="88" x2="572" y2="88" stroke="#0284c7" stroke-width="2.2"/>
            <path d="M 28 266 Q 160 250 300 266 T 572 266 L 572 312 L 28 312 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
            <text x="300" y="294" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="800" fill="#1e293b">Hard Seabed / Reflector Surface</text>

            <!-- Ship Hull -->
            <polygon points="186,62 414,62 390,94 210,94" fill="#1e293b"/>
            <rect x="260" y="34" width="80" height="28" rx="5" fill="#334155"/>
            <text x="300" y="52" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#ffffff">SONAR Ship</text>

            <!-- Transmitter & Detector -->
            <circle cx="242" cy="94" r="6" fill="#4f46e5" stroke="#ffffff" stroke-width="1.6"/>
            <circle cx="358" cy="94" r="6" fill="#059669" stroke="#ffffff" stroke-width="1.6"/>
            ${plotPill(182, 118, 102, 22, 'Transmitter (T)', '#eef2ff', '#6366f1', '#3730a3', 10.5)}
            ${plotPill(418, 118, 96, 22, 'Detector (D)', '#ecfdf5', '#10b981', '#065f46', 10.5)}

            <!-- Incident & Reflected Rays -->
            <line x1="244" y1="100" x2="296" y2="256" stroke="#4f46e5" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#ix9-fs4-g3-indigo)"/>
            <line x1="304" y1="256" x2="356" y2="102" stroke="#059669" stroke-width="3.2" marker-end="url(#ix9-fs4-g3-emerald)"/>

            <!-- Depth Vertical Marker -->
            <line x1="92" y1="90" x2="92" y2="262" stroke="#334155" stroke-width="1.7" stroke-dasharray="4 3"/>
            ${plotPill(92, 176, 84, 24, 'Depth d', '#ffffff', '#94a3b8', '#0f172a', 11)}

            <!-- Equation Summary Box -->
            <rect x="404" y="156" width="152" height="72" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="1.5"/>
            <text x="480" y="180" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="800" fill="#065f46">Round Trip = 2d</text>
            <text x="480" y="200" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#3730a3">2d = v × t</text>
            <text x="480" y="218" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="800" fill="#0f172a">d = (v × t) / 2</text>
          `,
        ),
      },
    ],
  },
};
