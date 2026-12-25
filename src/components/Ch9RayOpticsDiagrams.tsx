import React from 'react';

export interface Ch9DiagramEntry {
  caption?: string;
  svg: string;
}

const plateWrap = (svg: string, caption?: string): string => {
  const capHtml = caption
    ? `<figcaption class="ch8-diag-cap">${caption}</figcaption>`
    : '';
  return `<figure class="ch8-diag-plate">${svg}${capHtml}</figure>`;
};

/** Generates crisp diagonal hatch marks along the back of a circular mirror arc centered at (cx, cy). */
function buildMirrorHatch(
  cx: number,
  cy: number,
  r: number,
  degStart: number,
  degEnd: number,
  steps = 11,
  len = 7
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = ((degStart + ((degEnd - degStart) * i) / steps) * Math.PI) / 180;
    const px = cx + r * Math.cos(a);
    const py = cy + r * Math.sin(a);
    const hx = px + len * Math.cos(a - 0.55);
    const hy = py + len * Math.sin(a - 0.55);
    parts.push(`<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#64748b" stroke-width="1.2"/>`);
  }
  return parts.join('');
}

/** Computes exact asymmetric delta(i) curve for prism A = 60 deg, n = 1.50 (Fig 9.9b). */
function buildExactPrismData(x0: number, x1: number, yBot: number, yTop: number) {
  const A = (60 * Math.PI) / 180;
  const n = 1.5;
  const iAxisMin = 25;
  const iAxisMax = 85;
  const dMin = 34;
  const dMax = 56;
  const toX = (iDeg: number) => x0 + ((iDeg - iAxisMin) / (iAxisMax - iAxisMin)) * (x1 - x0);
  const toY = (dDeg: number) => yBot - ((dDeg - dMin) / (dMax - dMin)) * (yBot - yTop);
  const calcDelta = (iDeg: number) => {
    const i = (iDeg * Math.PI) / 180;
    const r1 = Math.asin(Math.sin(i) / n);
    const r2 = A - r1;
    const sinE = n * Math.sin(r2);
    if (sinE > 0.9999) return null;
    const eDeg = (Math.asin(sinE) * 180) / Math.PI;
    return iDeg + eDeg - 60;
  };
  const pts: string[] = [];
  for (let iDeg = 28.0; iDeg <= 84.0; iDeg += 0.6) {
    const d = calcDelta(iDeg);
    if (d === null || d > dMax) continue;
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(iDeg).toFixed(1)} ${toY(d).toFixed(1)}`);
  }
  const i0 = (Math.asin(n * Math.sin(A / 2)) * 180) / Math.PI; // ~48.59 deg
  const Dm = 2 * i0 - 60; // ~37.18 deg
  // Find two exact angles giving delta = 42.0 deg
  const targetD = 42.0;
  let iLeft = 34.5;
  let eRight = 66.0;
  for (let a = 30; a < i0; a += 0.05) {
    const d = calcDelta(a);
    if (d !== null && Math.abs(d - targetD) < 0.12) { iLeft = a; break; }
  }
  for (let a = i0; a < 80; a += 0.05) {
    const d = calcDelta(a);
    if (d !== null && Math.abs(d - targetD) < 0.12) { eRight = a; break; }
  }
  return {
    path: pts.join(' '),
    minX: toX(i0),
    minY: toY(Dm),
    i0,
    Dm,
    lineY: toY(targetD),
    iLeftX: toX(iLeft),
    eRightX: toX(eRight),
    iLeft,
    eRight,
    toX,
    toY,
  };
}

const pData = buildExactPrismData(394, 600, 212, 62);

/**
 * Publication-grade NCERT-style SVG diagrams for Class XII Chapter 9
 * (Ray Optics and Optical Instruments) — Phase 1 (Figures 9.1 – 9.5).
 *
 * Uses .ch8-diag-plate / .d8-ink* theme-aware classes for Light & Dark modes.
 * Zero raw underscores in SVG text (always kebab-case <tspan baseline-shift="sub">).
 */
export const CH9_RAY_OPTICS_DIAGRAMS: Record<string, Ch9DiagramEntry> = {
  fig_9_1_cartesian_sign_convention: {
    caption:
      '<strong>Figure 9.1 (NCERT):</strong> New Cartesian Sign Convention for spherical mirrors. All distances are measured from the pole <em>P</em>: distances along incident light are <strong>positive (+)</strong>, opposite to incident light are <strong>negative (−)</strong>; upward heights are <strong>(+)</strong> and downward heights are <strong>(−)</strong>.',
    svg: `<svg class="w-full max-w-[580px] mx-auto h-auto block" viewBox="0 0 580 264" role="img" aria-label="New Cartesian Sign Convention diagram showing concave mirror at pole P, incident light pointing right, negative distances left, positive distances right, upward heights positive, downward heights negative">
      <defs>
        <marker id="d9a-arr-g" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#059669"/>
        </marker>
        <marker id="d9a-arr-r" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#e11d48"/>
        </marker>
        <marker id="d9a-arr-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
      </defs>

      <text x="290" y="21" text-anchor="middle" font-size="12.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">New Cartesian Sign Convention (Origin at Pole P)</text>

      <!-- Subtle region shading -->
      <rect x="24" y="42" width="266" height="196" rx="10" fill="#e11d48" fill-opacity="0.04"/>
      <rect x="290" y="42" width="266" height="196" rx="10" fill="#059669" fill-opacity="0.04"/>

      <!-- Principal axis -->
      <line x1="28" y1="142" x2="552" y2="142" class="d8-ink-s" stroke-width="1.6"/>
      <line x1="290" y1="46" x2="290" y2="236" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

      <!-- Concave mirror arc centered at (160, 142), r=130 => pole P at (290, 142) -->
      <path d="M 274.8 81.0 A 130 130 0 0 1 274.8 203.0" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      ${buildMirrorHatch(160, 142, 130, -28, 28, 10, 7)}
      <circle cx="290" cy="142" r="4" fill="#0f172a" stroke="#ffffff" stroke-width="1.2"/>
      <text x="299" y="158" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">P</text>
      <text x="276" y="70" text-anchor="middle" font-size="8.2" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Mirror</text>

      <!-- Incident light arrow above -->
      <line x1="94" y1="58" x2="238" y2="58" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9a-arr-b)"/>
      <text x="166" y="51" text-anchor="middle" font-size="8.9" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Direction of Incident Light →</text>

      <!-- Negative horizontal distance arrow (left of P) -->
      <line x1="278" y1="210" x2="90" y2="210" stroke="#e11d48" stroke-width="2.2" marker-end="url(#d9a-arr-r)"/>
      <rect x="92" y="182" width="176" height="22" rx="5" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
      <text x="180" y="196.5" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">Distances opposite light (−)</text>

      <!-- Positive horizontal distance arrow (right of P) -->
      <line x1="302" y1="210" x2="494" y2="210" stroke="#059669" stroke-width="2.2" marker-end="url(#d9a-arr-g)"/>
      <rect x="316" y="182" width="176" height="22" rx="5" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/>
      <text x="404" y="196.5" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#047857">Distances along light (+)</text>

      <!-- Object height upward (+) -->
      <line x1="158" y1="142" x2="158" y2="90" stroke="#059669" stroke-width="2.8" marker-end="url(#d9a-arr-g)"/>
      <text x="148" y="108" text-anchor="end" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#047857">Upward (+)</text>
      <text x="148" y="119" text-anchor="end" font-size="7.8" font-weight="600" font-family="Inter, sans-serif" fill="#047857">height h &gt; 0</text>

      <!-- Image height downward (-) -->
      <line x1="214" y1="142" x2="214" y2="176" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d9a-arr-r)"/>
      <text x="223" y="164" text-anchor="start" font-size="8.2" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">Down (−)</text>
      <text x="223" y="174" text-anchor="start" font-size="7.6" font-weight="600" font-family="Inter, sans-serif" fill="#be123c">h′ &lt; 0</text>

      <!-- Sign summary pills right panel -->
      <rect x="330" y="72" width="194" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
      <text x="427" y="88.5" text-anchor="middle" font-size="8.5" font-weight="700" font-family="Inter, sans-serif" fill="#1d4ed8">Concave Mirror: f &lt; 0,  R &lt; 0</text>
      <rect x="330" y="104" width="194" height="26" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
      <text x="427" y="120.5" text-anchor="middle" font-size="8.5" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Convex Mirror: f &gt; 0,  R &gt; 0</text>

      <text x="290" y="254" text-anchor="middle" font-size="8.3" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Object is normally placed on the left (u &lt; 0) with incident rays travelling left → right</text>
    </svg>`,
  },

  fig_9_2_focal_length_geometry: {
    caption:
      '<strong>Figure 9.2 (NCERT):</strong> Paraxial ray geometry for proving <em>f</em> = <em>R</em> / 2 in a concave mirror. Radial line <em>CM</em> is normal at <em>M</em>, giving ∠<em>MCP</em> = <em>θ</em> and ∠<em>MFP</em> = 2<em>θ</em>. Drop perpendicular <em>MD</em> onto the principal axis.',
    svg: `<svg class="w-full max-w-[540px] mx-auto h-auto block" viewBox="0 0 540 250" role="img" aria-label="Concave mirror geometry showing center C, focus F, pole P, parallel ray striking M, dashed normal CM, reflected ray MF, perpendicular MD, angles theta and 2 theta">
      <defs>
        <marker id="d9b-arr-b" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d9b-arr-e" markerWidth="6.5" markerHeight="5" refX="5.5" refY="2.5" orient="auto">
          <polygon points="0,0 6.5,2.5 0,5" fill="#059669"/>
        </marker>
      </defs>
      <text x="270" y="21" text-anchor="middle" font-size="12.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Paraxial Geometry for f = R / 2 (Concave Mirror)</text>

      <!-- Circle center C=(134, 158), R=300 => P=(434, 158), F=(284, 158) -->
      <!-- M at y = 78 => dx = sqrt(300^2 - 80^2) = 289.1 => x_M = 423.1 -->
      <!-- Principal axis -->
      <line x1="40" y1="158" x2="480" y2="158" class="d8-ink-s" stroke-width="1.6"/>

      <!-- Mirror Arc (-22 deg to +14 deg around C) -->
      <path d="M 412.1 45.6 A 300 300 0 0 1 425.1 230.6" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      ${buildMirrorHatch(134, 158, 300, -21, 13, 12, 7.5)}

      <!-- Incoming parallel ray to M(423.1, 78) -->
      <line x1="68" y1="78" x2="418" y2="78" stroke="#0284c7" stroke-width="2.4" marker-end="url(#d9b-arr-b)"/>
      <text x="150" y="69" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Incident paraxial ray (∥ axis)</text>

      <!-- Normal CM (dashed) from C(134, 158) to M(423.1, 78) -->
      <line x1="134" y1="158" x2="423.1" y2="78" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="260" y="109" text-anchor="middle" font-size="8.2" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Normal (CM = R)</text>

      <!-- Reflected ray M(423.1, 78) through F(284, 158) -->
      <line x1="423.1" y1="78" x2="210" y2="200.6" stroke="#059669" stroke-width="2.3" marker-end="url(#d9b-arr-e)"/>

      <!-- Perpendicular MD dropped to D(423.1, 158) -->
      <line x1="423.1" y1="78" x2="423.1" y2="158" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/>
      <rect x="415.1" y="150" width="8" height="8" fill="none" stroke="#64748b" stroke-width="1.2"/>

      <!-- Angle arcs: theta at C (134,158) and 2 theta at F (284,158) -->
      <path d="M 184 158 A 50 50 0 0 0 182.2 144.7" fill="none" stroke="#d97706" stroke-width="1.6"/>
      <text x="193" y="151" font-size="10.2" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">θ</text>

      <path d="M 326 158 A 42 42 0 0 0 320.5 137.1" fill="none" stroke="#059669" stroke-width="1.6"/>
      <text x="331" y="147" font-size="10.2" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">2θ</text>

      <!-- Key points -->
      <circle cx="134" cy="158" r="3.8" fill="#d97706"/>
      <circle cx="284" cy="158" r="3.8" fill="#059669"/>
      <circle cx="423.1" cy="158" r="2.8" fill="#64748b"/>
      <circle cx="434" cy="158" r="3.8" fill="#0f172a"/>
      <circle cx="423.1" cy="78" r="3.8" fill="#0284c7"/>

      <text x="134" y="176" text-anchor="middle" font-size="10.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">C</text>
      <text x="284" y="176" text-anchor="middle" font-size="10.4" font-weight="800" font-family="Inter, sans-serif" fill="#047857">F</text>
      <text x="421" y="175" text-anchor="middle" font-size="9" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">D</text>
      <text x="442" y="175" text-anchor="start" font-size="10.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">P</text>
      <text x="432" y="75" text-anchor="start" font-size="10.4" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">M</text>

      <!-- f and R dimension brackets -->
      <line x1="284" y1="184" x2="284" y2="206" stroke="#059669" stroke-width="1.1" stroke-dasharray="2 2"/>
      <line x1="434" y1="184" x2="434" y2="206" stroke="#059669" stroke-width="1.1" stroke-dasharray="2 2"/>
      <line x1="286" y1="199" x2="432" y2="199" stroke="#059669" stroke-width="1.5"/>
      <text x="359" y="195" text-anchor="middle" font-size="9.2" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">f</text>

      <line x1="134" y1="184" x2="134" y2="228" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 2"/>
      <line x1="434" y1="206" x2="434" y2="228" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 2"/>
      <line x1="136" y1="221" x2="432" y2="221" stroke="#d97706" stroke-width="1.5"/>
      <text x="284" y="218" text-anchor="middle" font-size="9.2" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">R = 2f</text>

      <text x="270" y="242" text-anchor="middle" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Small aperture: D ≈ P, tan θ ≈ θ, tan 2θ ≈ 2θ  ⇒  f = R / 2</text>
    </svg>`,
  },

  fig_9_3_mirror_equation_ray_diagram: {
    caption:
      '<strong>Figure 9.3 (NCERT):</strong> Three principal rays from erect object <em>AB</em> (beyond <em>C</em>) forming a real, inverted image <em>A′B′</em> between <em>C</em> and <em>F</em>. Horizontal brackets mark signed distances <em>u</em>, <em>v</em>, and <em>f</em> from pole <em>P</em>.',
    svg: `<svg class="w-full max-w-[580px] mx-auto h-auto block" viewBox="0 0 580 278" role="img" aria-label="Concave mirror ray diagram with object AB beyond C, real inverted image A prime B prime between C and F, three principal rays converging cleanly, and brackets for u, v, and f">
      <defs>
        <marker id="d9c-b" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#0284c7"/>
        </marker>
        <marker id="d9c-e" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#059669"/>
        </marker>
        <marker id="d9c-a" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#d97706"/>
        </marker>
        <marker id="d9c-r" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#e11d48"/>
        </marker>
      </defs>
      <text x="290" y="21" text-anchor="middle" font-size="12.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Ray Diagram for Mirror Equation (1/v + 1/u = 1/f)</text>

      <!-- Exact thin-mirror coordinates: P=(488, 134), f=108 => F=(380,134), C=(272,134) -->
      <!-- Object AB at u = -324 => B=(164,134), A=(164,74) (h = 60) -->
      <!-- Image: 1/v = 1/(-108) - 1/(-324) = -2/324 => v = -162 => B'=(326,134), A'=(326,164) (h' = -30) -->
      <!-- Principal axis -->
      <line x1="36" y1="134" x2="532" y2="134" class="d8-ink-s" stroke-width="1.6"/>

      <!-- Concave mirror arc centered at C=(272,134), R=216 => P=(488,134) -->
      <path d="M 468.2 43.7 A 216 216 0 0 1 468.2 224.3" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      ${buildMirrorHatch(272, 134, 216, -24, 24, 13, 7)}

      <!-- Ray 1 (parallel -> M -> F -> A'): M=(488,74) in paraxial thin-mirror approximation -->
      <line x1="164" y1="74" x2="482" y2="74" stroke="#0284c7" stroke-width="2" marker-end="url(#d9c-b)"/>
      <line x1="488" y1="74" x2="328" y2="163" stroke="#0284c7" stroke-width="2" marker-end="url(#d9c-b)"/>
      <line x1="488" y1="74" x2="488" y2="134" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>

      <!-- Ray 2 (A -> P -> A'): exact symmetric reflection at P=(488,134) -->
      <line x1="164" y1="74" x2="484" y2="133.2" stroke="#059669" stroke-width="1.9" marker-end="url(#d9c-e)"/>
      <line x1="488" y1="134" x2="329" y2="163.4" stroke="#059669" stroke-width="1.9" marker-end="url(#d9c-e)"/>

      <!-- Ray 3 (A -> C -> A' -> back along same line) -->
      <line x1="164" y1="74" x2="324" y2="162.9" stroke="#d97706" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#d9c-a)"/>

      <!-- Erect Object AB -->
      <line x1="164" y1="134" x2="164" y2="78" stroke="#0f172a" stroke-width="3" marker-end="url(#d9c-r)"/>
      <line x1="164" y1="134" x2="164" y2="76" stroke="#e11d48" stroke-width="2.6" marker-end="url(#d9c-r)"/>
      <text x="155" y="74" text-anchor="end" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">A</text>
      <text x="155" y="148" text-anchor="end" font-size="9.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">B</text>

      <!-- Real Inverted Image A'B' -->
      <line x1="326" y1="134" x2="326" y2="161" stroke="#059669" stroke-width="2.8" marker-end="url(#d9c-e)"/>
      <text x="318" y="175" text-anchor="end" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" fill="#047857">A′</text>
      <text x="326" y="126" text-anchor="middle" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">B′</text>

      <!-- Points C, F, P, M -->
      <circle cx="272" cy="134" r="3.4" fill="#d97706"/>
      <circle cx="380" cy="134" r="3.4" fill="#0284c7"/>
      <circle cx="488" cy="134" r="3.6" fill="#0f172a"/>
      <circle cx="488" cy="74" r="2.8" fill="#0284c7"/>
      <text x="272" y="125" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">C</text>
      <text x="380" y="125" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">F</text>
      <text x="498" y="147" text-anchor="start" font-size="10" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">P</text>
      <text x="496" y="75" text-anchor="start" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">M</text>

      <!-- Horizontal brackets for f, v, u -->
      <line x1="380" y1="142" x2="380" y2="200" stroke="#0284c7" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="488" y1="152" x2="488" y2="254" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="382" y1="194" x2="486" y2="194" stroke="#0284c7" stroke-width="1.5"/>
      <text x="434" y="191" text-anchor="middle" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">f (−)</text>

      <line x1="326" y1="178" x2="326" y2="226" stroke="#059669" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="328" y1="220" x2="486" y2="220" stroke="#059669" stroke-width="1.5"/>
      <text x="407" y="216" text-anchor="middle" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">v (−)</text>

      <line x1="164" y1="154" x2="164" y2="254" stroke="#e11d48" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="166" y1="246" x2="486" y2="246" stroke="#e11d48" stroke-width="1.5"/>
      <text x="326" y="242" text-anchor="middle" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">u (−)</text>

      <text x="290" y="269" text-anchor="middle" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Similar triangles: △A′B′F ∼ △MPF  and  △A′B′P ∼ △ABP</text>
    </svg>`,
  },

  fig_9_4_glass_slab_and_apparent_depth: {
    caption:
      '<strong>Figure 9.4 (NCERT):</strong> <strong>(a)</strong> Parallel-sided glass slab: emergent ray is strictly parallel to the incident ray (<em>e</em> = <em>i</em>) with perpendicular lateral shift <em>d</em>. <strong>(b)</strong> Near-normal apparent depth: underwater object <em>O</em> at depth <em>h</em><sub>1</sub> appears raised to virtual image <em>I</em> at <em>h</em><sub>2</sub> = <em>h</em><sub>1</sub> / <em>n</em>.',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 284" role="img" aria-label="Two-panel refraction diagram showing parallel glass slab with lateral displacement d and water tank apparent depth h2 equals h1 divided by n">
      <defs>
        <marker id="d9d-b" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#0284c7"/>
        </marker>
        <marker id="d9d-e" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#059669"/>
        </marker>
        <marker id="d9d-r" markerWidth="5.8" markerHeight="4.5" refX="4.8" refY="2.25" orient="auto">
          <polygon points="0,0 5.8,2.25 0,4.5" fill="#e11d48"/>
        </marker>
      </defs>

      <!-- PANEL (a): PARALLEL GLASS SLAB -->
      <rect x="12" y="12" width="302" height="260" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="163" y="32" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Parallel Glass Slab (Lateral Shift d)</text>

      <!-- Glass slab rectangle y=96..182 (thickness t = 86) -->
      <rect x="44" y="96" width="238" height="86" rx="4" fill="#0ea5e9" fill-opacity="0.14" stroke="#0284c7" stroke-width="1.7"/>
      <text x="272" y="114" text-anchor="end" font-size="8.2" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Glass (n)</text>
      <text x="54" y="88" font-size="8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Air</text>
      <text x="54" y="198" font-size="8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Air</text>

      <!-- Thickness bracket t -->
      <line x1="292" y1="98" x2="292" y2="180" stroke="#64748b" stroke-width="1.2"/>
      <line x1="286" y1="96" x2="298" y2="96" stroke="#64748b" stroke-width="1.2"/>
      <line x1="286" y1="182" x2="298" y2="182" stroke="#64748b" stroke-width="1.2"/>
      <text x="303" y="143" text-anchor="middle" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" class="d8-ink-f">t</text>

      <!-- Normals at Q(116,96) and R(148,182) -->
      <line x1="116" y1="62" x2="116" y2="132" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>
      <line x1="148" y1="148" x2="148" y2="216" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>

      <!-- Incident ray P(72,48) -> Q(116,96) -->
      <line x1="72" y1="48" x2="114" y2="94" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9d-b)"/>
      <!-- Original dashed undeviated path continuing slope 48/44 = 1.091 -->
      <line x1="116" y1="96" x2="242" y2="233.5" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <!-- Refracted ray inside glass Q(116,96) -> R(148,182) -->
      <line x1="116" y1="96" x2="147" y2="180" stroke="#059669" stroke-width="2.2" marker-end="url(#d9d-e)"/>
      <!-- Emergent ray strictly parallel to incident: slope 48/44 from R(148,182) -> S(196,234.4) -->
      <line x1="148" y1="182" x2="195" y2="233.3" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9d-b)"/>

      <!-- Angle tags -->
      <text x="108" y="79" text-anchor="end" font-size="8.6" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">i</text>
      <text x="122" y="122" text-anchor="start" font-size="8.6" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">r</text>
      <text x="155" y="206" text-anchor="start" font-size="8.6" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">e = i</text>

      <!-- Lateral shift d perpendicular between emergent & dashed original -->
      <line x1="191" y1="226" x2="215" y2="204" stroke="#e11d48" stroke-width="1.7" marker-end="url(#d9d-r)"/>
      <text x="219" y="202" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">d</text>

      <text x="163" y="258" text-anchor="middle" font-size="8.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">d = t sin(i − r) / cos r  ·  emergent ∥ incident</text>

      <!-- PANEL (b): APPARENT DEPTH -->
      <rect x="326" y="12" width="302" height="260" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="477" y="32" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) Real Depth vs. Apparent Depth</text>

      <!-- Water tank from y=104 to y=236 -->
      <rect x="362" y="104" width="230" height="132" rx="4" fill="#0ea5e9" fill-opacity="0.14" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="362" y1="104" x2="592" y2="104" stroke="#0284c7" stroke-width="2.1"/>
      <text x="582" y="96" text-anchor="end" font-size="8" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Air (n = 1)</text>
      <text x="582" y="120" text-anchor="end" font-size="8" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Water (n)</text>

      <!-- Vertical normal at object column x = 446 -->
      <line x1="446" y1="60" x2="446" y2="236" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>

      <!-- Real Object O at bottom (446, 232) & Virtual Image I at (446, 200 - higher! let's use h1=128 -> h2=96 -> y=104+96=200? Let's make water clearly n=1.5 schematic h2=72 => y=176!) -->
      <!-- Ray from O(446,232) to surface B(498,104), refracted outward to (526, 62) -->
      <line x1="446" y1="232" x2="497" y2="106" stroke="#0284c7" stroke-width="2" marker-end="url(#d9d-b)"/>
      <line x1="498" y1="104" x2="528" y2="58" stroke="#0284c7" stroke-width="2" marker-end="url(#d9d-b)"/>
      <!-- Dashed backward extension intersecting normal x=446 cleanly at I(446, 183) -->
      <!-- Slope of refracted: dx=30, dy=-46 => at x=446 (dx=-52 from 498): y = 104 + 52*(46/30) = 183.7 -->
      <line x1="498" y1="104" x2="446" y2="183.7" stroke="#059669" stroke-width="1.7" stroke-dasharray="4 3"/>

      <!-- Eye symbol at (532, 54) -->
      <path d="M 522 50 Q 535 42 548 50 Q 535 58 522 50 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="535" cy="50" r="2.7" fill="#0f172a"/>

      <!-- Object O & Virtual Image I dots -->
      <circle cx="446" cy="232" r="4.5" fill="#e11d48"/>
      <text x="434" y="232" text-anchor="end" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">O</text>
      <circle cx="446" cy="183.7" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1"/>
      <text x="434" y="186" text-anchor="end" font-size="9" font-weight="800" font-family="Inter, sans-serif" fill="#047857">I</text>

      <!-- Vertical brackets for h1 (real) and h2 (apparent) -->
      <line x1="396" y1="104" x2="396" y2="232" stroke="#e11d48" stroke-width="1.4"/>
      <line x1="390" y1="104" x2="402" y2="104" stroke="#e11d48" stroke-width="1.2"/>
      <line x1="390" y1="232" x2="402" y2="232" stroke="#e11d48" stroke-width="1.2"/>
      <text x="387" y="172" text-anchor="end" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">h<tspan baseline-shift="sub" font-size="6.5" font-style="normal">1</tspan></text>

      <line x1="418" y1="104" x2="418" y2="183.7" stroke="#059669" stroke-width="1.4"/>
      <line x1="412" y1="104" x2="424" y2="104" stroke="#059669" stroke-width="1.2"/>
      <line x1="412" y1="183.7" x2="424" y2="183.7" stroke="#059669" stroke-width="1.2"/>
      <text x="424" y="148" text-anchor="start" font-size="9" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">h<tspan baseline-shift="sub" font-size="6.5" font-style="normal">2</tspan></text>

      <!-- Normal shift arrow delta h -->
      <line x1="454" y1="230" x2="454" y2="186" stroke="#d97706" stroke-width="1.6"/>
      <text x="462" y="212" font-size="8" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">Δh</text>

      <text x="477" y="258" text-anchor="middle" font-size="8.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">h₂ = h₁ / n  ·  Δh = h₁(1 − 1/n)</text>
    </svg>`,
  },

  fig_9_5_tir_prisms_optical_fibre: {
    caption:
      '<strong>Figure 9.5 (NCERT):</strong> <strong>(a)</strong> Progression from partial refraction (<em>i</em> &lt; <em>i</em><sub>c</sub>) to grazing emergence (<em>i</em> = <em>i</em><sub>c</sub>) and Total Internal Reflection (<em>i</em> &gt; <em>i</em><sub>c</sub>). <strong>(b)</strong> 45°–90°–45° TIR glass prisms deviating light by 90° and 180°. <strong>(c)</strong> Silica core–cladding optical fibre guiding light via lossless TIR.',
    svg: `<svg class="w-full max-w-[660px] mx-auto h-auto block" viewBox="0 0 660 250" role="img" aria-label="Three-panel diagram showing progression to total internal reflection at critical angle ic, 45-90-45 totally reflecting prisms bending rays 90 and 180 degrees, and curved optical fibre waveguide">
      <defs>
        <marker id="d9e-b" markerWidth="5.8" markerHeight="4.5" refX="4.8" refY="2.25" orient="auto">
          <polygon points="0,0 5.8,2.25 0,4.5" fill="#0284c7"/>
        </marker>
        <marker id="d9e-a" markerWidth="5.8" markerHeight="4.5" refX="4.8" refY="2.25" orient="auto">
          <polygon points="0,0 5.8,2.25 0,4.5" fill="#d97706"/>
        </marker>
        <marker id="d9e-e" markerWidth="5.8" markerHeight="4.5" refX="4.8" refY="2.25" orient="auto">
          <polygon points="0,0 5.8,2.25 0,4.5" fill="#059669"/>
        </marker>
        <marker id="d9e-r" markerWidth="5.8" markerHeight="4.5" refX="4.8" refY="2.25" orient="auto">
          <polygon points="0,0 5.8,2.25 0,4.5" fill="#e11d48"/>
        </marker>
      </defs>

      <!-- PANEL (a): PROGRESSION TO TIR -->
      <rect x="8" y="10" width="212" height="230" rx="12" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="114" y="29" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Progression to TIR</text>

      <!-- Denser medium bottom -->
      <rect x="16" y="106" width="196" height="104" rx="4" fill="#0ea5e9" fill-opacity="0.14"/>
      <line x1="16" y1="106" x2="212" y2="106" stroke="#0284c7" stroke-width="1.9"/>
      <text x="24" y="99" font-size="7.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Rarer (n<tspan baseline-shift="sub" font-size="5.4">2</tspan>)</text>
      <text x="24" y="198" font-size="7.2" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Denser (n<tspan baseline-shift="sub" font-size="5.4">1</tspan> &gt; n<tspan baseline-shift="sub" font-size="5.4">2</tspan>)</text>

      <!-- Source O at (36, 178) -->
      <circle cx="36" cy="178" r="3.8" fill="#0f172a"/>
      <text x="31" y="191" text-anchor="middle" font-size="7.8" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">O</text>

      <!-- Ray 1: i < ic (refracted out at x=76,106) -->
      <line x1="36" y1="178" x2="75" y2="108" stroke="#0284c7" stroke-width="1.7" marker-end="url(#d9e-b)"/>
      <line x1="76" y1="106" x2="122" y2="54" stroke="#0284c7" stroke-width="1.7" marker-end="url(#d9e-b)"/>
      <text x="90" y="62" font-size="7" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">i &lt; i<tspan baseline-shift="sub" font-size="5.2">c</tspan></text>

      <!-- Ray 2: i = ic (grazing 90 deg at x=120,106) -->
      <line x1="36" y1="178" x2="118" y2="107" stroke="#d97706" stroke-width="1.9" marker-end="url(#d9e-a)"/>
      <line x1="120" y1="106" x2="204" y2="106" stroke="#d97706" stroke-width="2.1" marker-end="url(#d9e-a)"/>
      <text x="166" y="99" text-anchor="middle" font-size="7.2" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">i = i<tspan baseline-shift="sub" font-size="5.2">c</tspan> (90°)</text>

      <!-- Ray 3: i > ic (100% reflected at x=156,106) -->
      <line x1="36" y1="178" x2="154" y2="107" stroke="#e11d48" stroke-width="2" marker-end="url(#d9e-r)"/>
      <line x1="156" y1="106" x2="204" y2="135" stroke="#e11d48" stroke-width="2.1" marker-end="url(#d9e-r)"/>
      <text x="184" y="148" text-anchor="middle" font-size="7.2" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">TIR (i &gt; i<tspan baseline-shift="sub" font-size="5.2">c</tspan>)</text>

      <text x="114" y="227" text-anchor="middle" font-size="7.7" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">sin i<tspan baseline-shift="sub" font-size="5.6">c</tspan> = n<tspan baseline-shift="sub" font-size="5.6">2</tspan> / n<tspan baseline-shift="sub" font-size="5.6">1</tspan> = 1 / n</text>

      <!-- PANEL (b): 45-90-45 TIR PRISMS -->
      <rect x="228" y="10" width="204" height="230" rx="12" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="330" y="29" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) 45°–90°–45° TIR Prisms</text>

      <!-- Left prism: 90° bend -->
      <polygon points="246,72 246,162 326,162" fill="#0ea5e9" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.6"/>
      <line x1="234" y1="112" x2="280" y2="112" stroke="#e11d48" stroke-width="1.9" marker-end="url(#d9e-r)"/>
      <line x1="281.6" y1="112" x2="281.6" y2="177" stroke="#e11d48" stroke-width="1.9" marker-end="url(#d9e-r)"/>
      <text x="286" y="191" text-anchor="middle" font-size="7.5" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">90° Turn</text>
      <text x="286" y="64" text-anchor="middle" font-size="7" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">45° &gt; i<tspan baseline-shift="sub" font-size="5.2">c</tspan></text>

      <!-- Right prism: 180° turnaround (Porro) -->
      <polygon points="348,142 384,72 420,142" fill="#0ea5e9" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.6"/>
      <line x1="364" y1="194" x2="364" y2="113" stroke="#059669" stroke-width="1.9" marker-end="url(#d9e-e)"/>
      <line x1="364" y1="111" x2="404" y2="111" stroke="#059669" stroke-width="1.9" marker-end="url(#d9e-e)"/>
      <line x1="404" y1="111" x2="404" y2="194" stroke="#059669" stroke-width="1.9" marker-end="url(#d9e-e)"/>
      <text x="384" y="208" text-anchor="middle" font-size="7.5" font-weight="800" font-family="Inter, sans-serif" fill="#047857">180° Return</text>

      <text x="330" y="227" text-anchor="middle" font-size="7.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Glass n ≈ 1.5 ⇒ i<tspan baseline-shift="sub" font-size="5.4">c</tspan> ≈ 42° &lt; 45° (100% reflection)</text>

      <!-- PANEL (c): OPTICAL FIBRE -->
      <rect x="440" y="10" width="212" height="230" rx="12" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="546" y="29" text-anchor="middle" font-size="10.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(c) Optical Fibre Waveguide</text>

      <!-- Outer cladding shell (curved S-bend) -->
      <path d="M 456 112 C 510 112, 540 162, 636 162" fill="none" stroke="#64748b" stroke-width="46" stroke-linecap="round" opacity="0.28"/>
      <!-- Inner high-index silica core -->
      <path d="M 456 112 C 510 112, 540 162, 636 162" fill="none" stroke="#0284c7" stroke-width="26" stroke-linecap="round" opacity="0.26"/>

      <!-- Guiding bouncing light ray inside curved core -->
      <polyline points="444,116 472,102 508,128 544,126 576,162 612,154 646,168" fill="none" stroke="#f59e0b" stroke-width="2.3" stroke-linejoin="round" marker-end="url(#d9e-a)"/>

      <text x="488" y="72" text-anchor="middle" font-size="7.4" font-weight="700" font-family="Inter, sans-serif" fill="#475569">Cladding (n<tspan baseline-shift="sub" font-size="5.2">2</tspan>)</text>
      <text x="582" y="198" text-anchor="middle" font-size="7.6" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">Core (n<tspan baseline-shift="sub" font-size="5.4">1</tspan> &gt; n<tspan baseline-shift="sub" font-size="5.4">2</tspan>)</text>
      <text x="546" y="227" text-anchor="middle" font-size="7.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Repeated lossless TIR along curved path</text>
    </svg>`,
  },

  fig_9_6_convex_spherical_refraction: {
    caption:
      '<strong>Figure 9.6 (NCERT):</strong> Paraxial refraction at a convex spherical surface separating rarer medium <em>n</em><sub>1</sub> (left) from denser medium <em>n</em><sub>2</sub> (right). Dashed normal <em>CM</em> passes through centre of curvature <em>C</em>; perpendicular <em>MN</em> drops to the axis near pole <em>P</em>.',
    svg: `<svg class="w-full max-w-[580px] mx-auto h-auto block" viewBox="0 0 580 256" role="img" aria-label="Convex spherical refracting surface separating n1 and n2 showing object O, pole P, perpendicular N, center C, image I, ray O to M to I, dashed normal CM, and distance brackets u, R, v">
      <defs>
        <marker id="d9f-b" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d9f-e" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#059669"/>
        </marker>
      </defs>
      <text x="290" y="21" text-anchor="middle" font-size="12.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Refraction at a Convex Spherical Surface (n<tspan baseline-shift="sub" font-size="8.4">2</tspan> &gt; n<tspan baseline-shift="sub" font-size="8.4">1</tspan>)</text>

      <!-- Shaded denser medium n2 right of convex boundary (center C=(340,136), R=130, P=(210,136)) -->
      <path d="M 244.6 47.4 A 130 130 0 0 0 244.6 224.6 L 552 224.6 L 552 47.4 Z" fill="#0ea5e9" fill-opacity="0.14"/>
      <path d="M 244.6 47.4 A 130 130 0 0 0 244.6 224.6" fill="none" stroke="#0284c7" stroke-width="2.6"/>

      <text x="110" y="64" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">Medium 1 (n<tspan baseline-shift="sub" font-size="6.2">1</tspan>)</text>
      <text x="480" y="64" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">Medium 2 (n<tspan baseline-shift="sub" font-size="6.2">2</tspan> &gt; n<tspan baseline-shift="sub" font-size="6.2">1</tspan>)</text>

      <!-- Principal axis -->
      <line x1="36" y1="136" x2="554" y2="136" class="d8-ink-s" stroke-width="1.6"/>

      <!-- Point M strictly on circle: y = 78 => x = 340 - sqrt(130^2 - 58^2) = 223.7 -->
      <!-- Incident ray O(66,136) -> M(223.7, 78) -->
      <line x1="66" y1="136" x2="219" y2="79.8" stroke="#0284c7" stroke-width="2.3" marker-end="url(#d9f-b)"/>
      <!-- Refracted ray M(223.7, 78) -> I(516, 136) -->
      <line x1="223.7" y1="78" x2="511" y2="135" stroke="#059669" stroke-width="2.3" marker-end="url(#d9f-e)"/>

      <!-- Normal C(340,136) -> M(223.7,78) extended outward past M -->
      <line x1="340" y1="136" x2="174" y2="53.3" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="166" y="48" text-anchor="end" font-size="7.8" font-weight="700" font-family="Inter, sans-serif" fill="#b45309">Normal</text>

      <!-- Perpendicular MN to N(223.7, 136) -->
      <line x1="223.7" y1="78" x2="223.7" y2="136" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
      <rect x="223.7" y="128" width="7.5" height="8" fill="none" stroke="#64748b" stroke-width="1"/>

      <!-- Angles i and r near M -->
      <text x="195" y="79" text-anchor="end" font-size="9.4" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">i</text>
      <text x="257" y="92" text-anchor="start" font-size="9.4" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">r</text>

      <!-- Key dots and labels -->
      <circle cx="66" cy="136" r="3.8" fill="#e11d48"/>
      <circle cx="210" cy="136" r="3.4" fill="#0f172a"/>
      <circle cx="223.7" cy="136" r="2.6" fill="#64748b"/>
      <circle cx="223.7" cy="78" r="3.4" fill="#0284c7"/>
      <circle cx="340" cy="136" r="3.6" fill="#d97706"/>
      <circle cx="516" cy="136" r="3.8" fill="#059669"/>

      <text x="66" y="154" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">O</text>
      <text x="205" y="153" text-anchor="end" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">P</text>
      <text x="226" y="153" text-anchor="start" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">N</text>
      <text x="229" y="70" text-anchor="start" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">M</text>
      <text x="340" y="154" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">C</text>
      <text x="516" y="154" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#047857">I</text>

      <!-- Distance brackets u, R, v -->
      <line x1="66" y1="162" x2="66" y2="210" stroke="#e11d48" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="210" y1="162" x2="210" y2="216" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="340" y1="162" x2="340" y2="188" stroke="#d97706" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="516" y1="162" x2="516" y2="210" stroke="#059669" stroke-width="1" stroke-dasharray="2 2"/>

      <line x1="68" y1="202" x2="208" y2="202" stroke="#e11d48" stroke-width="1.5"/>
      <text x="138" y="198" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">u (−)</text>

      <line x1="212" y1="181" x2="338" y2="181" stroke="#d97706" stroke-width="1.5"/>
      <text x="275" y="177" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">R (+)</text>

      <line x1="212" y1="208" x2="514" y2="208" stroke="#059669" stroke-width="1.5"/>
      <text x="364" y="204" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">v (+)</text>

      <text x="290" y="246" text-anchor="middle" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">n₂/v − n₁/u = (n₂ − n₁) / R</text>
    </svg>`,
  },

  fig_9_7_lens_makers_two_step: {
    caption:
      '<strong>Figure 9.7 (NCERT):</strong> Two-step image formation for the Lens Maker’s Formula. First face <em>ABC</em> refracts the ray toward intermediate image <em>I</em><sub>1</sub> (dashed, distance <em>v</em><sub>1</sub>); second face <em>ADC</em> refracts it again to final real image <em>I</em> (distance <em>v</em>).',
    svg: `<svg class="w-full max-w-[600px] mx-auto h-auto block" viewBox="0 0 600 246" role="img" aria-label="Thin double-convex lens showing two-step refraction from object O via virtual intermediate image I1 at v1 to final real image I at v">
      <defs>
        <marker id="d9g-b" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d9g-e" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#059669"/>
        </marker>
      </defs>
      <text x="300" y="21" text-anchor="middle" font-size="12.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Two-Step Refraction: Lens Maker’s Formula</text>

      <!-- Principal axis -->
      <line x1="34" y1="126" x2="572" y2="126" class="d8-ink-s" stroke-width="1.6"/>

      <!-- Thin Double-Convex Lens centered at x=258 -->
      <path d="M 258 46 Q 282 126 258 206 Q 234 126 258 46 Z" fill="#0ea5e9" fill-opacity="0.18" stroke="#0284c7" stroke-width="2.1"/>
      <text x="258" y="38" text-anchor="middle" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">A (n<tspan baseline-shift="sub" font-size="6">2</tspan>)</text>
      <text x="239" y="120" text-anchor="end" font-size="7.8" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">B</text>
      <text x="277" y="120" text-anchor="start" font-size="7.8" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">D</text>
      <text x="258" y="218" text-anchor="middle" font-size="8.2" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">C</text>

      <!-- Medium tags -->
      <text x="116" y="56" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Medium n<tspan baseline-shift="sub" font-size="6">1</tspan></text>
      <text x="488" y="56" font-size="8.2" font-weight="600" font-family="Inter, sans-serif" fill="#64748b">Medium n<tspan baseline-shift="sub" font-size="6">1</tspan></text>

      <!-- Ray: O(66,126) -> face 1 (249, 76) -> slight bend to face 2 (266, 78) -> real image I(424,126) -->
      <!-- Dashed continuation of stage-1 ray from (249,76) straight to I1(540,126) -->
      <line x1="66" y1="126" x2="245" y2="77.1" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9g-b)"/>
      <line x1="249" y1="76" x2="266" y2="78.9" stroke="#0284c7" stroke-width="2.2"/>
      <line x1="266" y1="78.9" x2="540" y2="126" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="266" y1="78.9" x2="419" y2="124.5" stroke="#059669" stroke-width="2.3" marker-end="url(#d9g-e)"/>

      <!-- Points O, I, I1 -->
      <circle cx="66" cy="126" r="3.8" fill="#e11d48"/>
      <circle cx="424" cy="126" r="3.8" fill="#059669"/>
      <circle cx="540" cy="126" r="3.8" fill="#d97706"/>
      <text x="66" y="144" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">O</text>
      <text x="424" y="144" text-anchor="middle" font-size="9.6" font-weight="800" font-family="Inter, sans-serif" fill="#047857">I</text>
      <text x="540" y="144" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">I<tspan baseline-shift="sub" font-size="6.8">1</tspan></text>

      <!-- Brackets u, v, v1 -->
      <line x1="66" y1="152" x2="66" y2="188" stroke="#e11d48" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="258" y1="152" x2="258" y2="210" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="424" y1="152" x2="424" y2="188" stroke="#059669" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="540" y1="152" x2="540" y2="210" stroke="#d97706" stroke-width="1" stroke-dasharray="2 2"/>

      <line x1="68" y1="180" x2="256" y2="180" stroke="#e11d48" stroke-width="1.5"/>
      <text x="162" y="176" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">u (−)</text>

      <line x1="260" y1="180" x2="422" y2="180" stroke="#059669" stroke-width="1.5"/>
      <text x="341" y="176" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">v (+)</text>

      <line x1="260" y1="202" x2="538" y2="202" stroke="#d97706" stroke-width="1.4"/>
      <text x="414" y="198" text-anchor="middle" font-size="8.6" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">v<tspan baseline-shift="sub" font-size="6.4" font-style="normal">1</tspan> (virtual object for face 2)</text>

      <text x="300" y="236" text-anchor="middle" font-size="8.3" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)  ·  1/v − 1/u = 1/f</text>
    </svg>`,
  },

  fig_9_8_thin_lenses_in_contact: {
    caption:
      '<strong>Figure 9.8 (NCERT):</strong> Two coaxial thin converging lenses <em>A</em> (<em>f</em><sub>1</sub>) and <em>B</em> (<em>f</em><sub>2</sub>) in close contact. Lens <em>A</em> alone aims the ray at intermediate image <em>I</em><sub>1</sub> (dashed); lens <em>B</em> bends it further to final image <em>I</em>.',
    svg: `<svg class="w-full max-w-[580px] mx-auto h-auto block" viewBox="0 0 580 242" role="img" aria-label="Two thin coaxial converging lenses A and B in contact showing ray from point object P converging via dashed intermediate image I1 to final image I">
      <defs>
        <marker id="d9h-b" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#0284c7"/>
        </marker>
        <marker id="d9h-e" markerWidth="6.2" markerHeight="5" refX="5.2" refY="2.5" orient="auto">
          <polygon points="0,0 6.2,2.5 0,5" fill="#059669"/>
        </marker>
      </defs>
      <text x="290" y="21" text-anchor="middle" font-size="12.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Combination of Two Thin Lenses in Contact</text>

      <!-- Principal axis -->
      <line x1="34" y1="122" x2="554" y2="122" class="d8-ink-s" stroke-width="1.6"/>

      <!-- Lens A (f1) & Lens B (f2) touching at O=(252,122) -->
      <path d="M 244 46 Q 260 122 244 198 Q 228 122 244 46 Z" fill="#0284c7" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.9"/>
      <path d="M 260 46 Q 276 122 260 198 Q 244 122 260 46 Z" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.9"/>
      <text x="234" y="40" text-anchor="end" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" fill="#0369a1">A (f<tspan baseline-shift="sub" font-size="6.2">1</tspan>)</text>
      <text x="270" y="40" text-anchor="start" font-size="8.8" font-weight="800" font-family="Inter, sans-serif" fill="#047857">B (f<tspan baseline-shift="sub" font-size="6.2">2</tspan>)</text>

      <!-- Ray from P(66,122) -> A(244,74) -> B(260,77.2) -> final I(396,122) -->
      <line x1="66" y1="122" x2="240" y2="75.1" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9h-b)"/>
      <line x1="244" y1="74" x2="260" y2="77.2" stroke="#0284c7" stroke-width="2.2"/>
      <!-- Dashed extension to I1(512, 122) -->
      <line x1="260" y1="77.2" x2="512" y2="122" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>
      <!-- Second bend to I(396, 122) -->
      <line x1="260" y1="77.2" x2="391" y2="120.4" stroke="#059669" stroke-width="2.3" marker-end="url(#d9h-e)"/>

      <!-- Points P, O, I, I1 -->
      <circle cx="66" cy="122" r="3.8" fill="#e11d48"/>
      <circle cx="252" cy="122" r="3" fill="#0f172a"/>
      <circle cx="396" cy="122" r="3.8" fill="#059669"/>
      <circle cx="512" cy="122" r="3.8" fill="#d97706"/>

      <text x="66" y="140" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">P</text>
      <text x="252" y="140" text-anchor="middle" font-size="9" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">O</text>
      <text x="396" y="140" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" fill="#047857">I</text>
      <text x="512" y="140" text-anchor="middle" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" fill="#b45309">I<tspan baseline-shift="sub" font-size="6.6">1</tspan></text>

      <!-- Brackets u, v, v1 -->
      <line x1="66" y1="148" x2="66" y2="184" stroke="#e11d48" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="252" y1="148" x2="252" y2="206" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="396" y1="148" x2="396" y2="184" stroke="#059669" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="512" y1="148" x2="512" y2="206" stroke="#d97706" stroke-width="1" stroke-dasharray="2 2"/>

      <line x1="68" y1="176" x2="250" y2="176" stroke="#e11d48" stroke-width="1.5"/>
      <text x="159" y="172" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">u</text>

      <line x1="254" y1="176" x2="394" y2="176" stroke="#059669" stroke-width="1.5"/>
      <text x="324" y="172" text-anchor="middle" font-size="8.8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">v</text>

      <line x1="254" y1="198" x2="510" y2="198" stroke="#d97706" stroke-width="1.4"/>
      <text x="382" y="194" text-anchor="middle" font-size="8.6" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">v<tspan baseline-shift="sub" font-size="6.4" font-style="normal">1</tspan></text>

      <text x="290" y="232" text-anchor="middle" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">1/f = 1/f₁ + 1/f₂  ·  P = P₁ + P₂  ·  m = m₁ × m₂</text>
    </svg>`,
  },

  fig_9_9_prism_and_deviation_curve: {
    caption:
      '<strong>Figure 9.9 (NCERT):</strong> <strong>(a)</strong> Refraction through triangular prism <em>ABC</em> showing prism angle <em>A</em>, internal angles <em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>, normals meeting at <em>N</em>, and deviation <em>δ</em> = <em>i</em> + <em>e</em> − <em>A</em>. <strong>(b)</strong> Exact asymmetric <em>δ</em>–<em>i</em> curve (<em>A</em> = 60°, <em>n</em> = 1.50) showing two angles (<em>i</em>, <em>e</em>) sharing the same <em>δ</em> and the unique minimum deviation point (<em>i</em><sub>0</sub>, <em>D</em><sub>m</sub>).',
    svg: `<svg class="w-full max-w-[640px] mx-auto h-auto block" viewBox="0 0 640 282" role="img" aria-label="Two-panel prism diagram showing glass triangle ABC ray geometry with angle of deviation delta and exact asymmetric delta versus i curve with minimum deviation Dm marked">
      <defs>
        <marker id="d9i-b" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#0284c7"/>
        </marker>
        <marker id="d9i-e" markerWidth="6" markerHeight="4.8" refX="5" refY="2.4" orient="auto">
          <polygon points="0,0 6,2.4 0,4.8" fill="#059669"/>
        </marker>
        <pattern id="d9i-grid" width="34.3" height="30" patternUnits="userSpaceOnUse" x="394" y="62">
          <path d="M 34.3 0 L 0 0 0 30" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- PANEL (a): PRISM RAY GEOMETRY -->
      <rect x="12" y="12" width="302" height="258" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="163" y="31" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(a) Prism Ray Geometry (ABC)</text>

      <!-- Triangle ABC: A=(163, 56), B=(64, 214), C=(262, 214) -->
      <polygon points="163,56 64,214 262,214" fill="#0ea5e9" fill-opacity="0.14" stroke="#0284c7" stroke-width="2.1" stroke-linejoin="round"/>
      <text x="163" y="48" text-anchor="middle" font-size="9.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">A</text>
      <text x="56" y="222" text-anchor="end" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">B</text>
      <text x="270" y="222" text-anchor="start" font-size="9.2" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">C</text>

      <!-- Points Q on AB and R on AC at y=148: t=(148-56)/(214-56)=0.5823 => Q=(105.4, 148), R=(220.6, 148) -->
      <!-- Normals at Q and R meeting at N=(163, 184) -->
      <line x1="78" y1="130.7" x2="163" y2="184" stroke="#94a3b8" stroke-width="1.15" stroke-dasharray="3 2"/>
      <line x1="248" y1="130.7" x2="163" y2="184" stroke="#94a3b8" stroke-width="1.15" stroke-dasharray="3 2"/>
      <circle cx="163" cy="184" r="2.6" fill="#64748b"/>
      <text x="163" y="198" text-anchor="middle" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">N</text>

      <!-- Incident ray P(38,184) -> Q(105.4,148) -->
      <line x1="38" y1="184" x2="101.5" y2="150.1" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9i-b)"/>
      <!-- Internal ray Q -> R (horizontal!) -->
      <line x1="105.4" y1="148" x2="216.6" y2="148" stroke="#059669" stroke-width="2.2" marker-end="url(#d9i-e)"/>
      <!-- Emergent ray R(220.6,148) -> S(288,184) -->
      <line x1="220.6" y1="148" x2="284" y2="181.9" stroke="#0284c7" stroke-width="2.2" marker-end="url(#d9i-b)"/>

      <!-- Dashed extensions meeting at M=(163, 117.2) -->
      <line x1="105.4" y1="148" x2="220.6" y2="86.5" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="220.6" y1="148" x2="163" y2="117.2" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
      <circle cx="163" cy="117.2" r="2.6" fill="#e11d48"/>
      <text x="163" y="108" text-anchor="middle" font-size="8.2" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">M</text>

      <!-- Deviation arc delta at M -->
      <path d="M 183 106.5 A 22.6 22.6 0 0 1 183 127.9" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <text x="190" y="121" font-size="9.4" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#be123c">δ</text>

      <!-- Ray & angle tags -->
      <text x="34" y="187" text-anchor="end" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">P</text>
      <text x="98" y="142" text-anchor="end" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">Q</text>
      <text x="228" y="142" text-anchor="start" font-size="8.4" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">R</text>
      <text x="292" y="187" text-anchor="start" font-size="8.4" font-weight="700" font-family="Inter, sans-serif" fill="#0369a1">S</text>

      <text x="72" y="162" text-anchor="end" font-size="8.5" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">i</text>
      <text x="125" y="159" font-size="8.1" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">r<tspan baseline-shift="sub" font-size="5.8" font-style="normal">1</tspan></text>
      <text x="201" y="159" text-anchor="end" font-size="8.1" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#047857">r<tspan baseline-shift="sub" font-size="5.8" font-style="normal">2</tspan></text>
      <text x="255" y="162" font-size="8.5" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#0369a1">e</text>

      <text x="163" y="253" text-anchor="middle" font-size="8.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#64748b">r₁ + r₂ = A  ·  δ = i + e − A</text>

      <!-- PANEL (b): EXACT ASYMMETRIC delta vs i CURVE -->
      <rect x="326" y="12" width="302" height="258" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.22" class="d8-ink"/>
      <text x="477" y="31" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" class="d8-ink-f">(b) Exact δ vs. i (A = 60°, n = 1.50)</text>

      <!-- Grid -->
      <rect x="394" y="62" width="206" height="150" fill="url(#d9i-grid)" class="d8-ink"/>

      <!-- Zero-overhang axes from O=(394, 212) -->
      <line x1="394" y1="212" x2="606" y2="212" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="606,208 614,212 606,216" class="d8-ink-f"/>
      <line x1="394" y1="212" x2="394" y2="56" class="d8-ink-s" stroke-width="1.8"/>
      <polygon points="390,56 394,48 398,56" class="d8-ink-f"/>

      <!-- Y ticks: 34, 40, 48, 56 -->
      <text x="387" y="215" text-anchor="end" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">34°</text>
      <text x="387" y="174" text-anchor="end" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">40°</text>
      <text x="387" y="120" text-anchor="end" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">48°</text>
      <text x="387" y="66" text-anchor="end" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">56°</text>
      <text x="352" y="138" text-anchor="middle" font-size="8.6" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f" transform="rotate(-90 352 138)">Deviation δ (°) ↑</text>

      <!-- X ticks: 30, 50, 70, 85 -->
      <text x="${pData.toX(30).toFixed(1)}" y="226" text-anchor="middle" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">30°</text>
      <text x="${pData.toX(50).toFixed(1)}" y="226" text-anchor="middle" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">50°</text>
      <text x="${pData.toX(70).toFixed(1)}" y="226" text-anchor="middle" font-size="7.8" font-weight="600" font-family="JetBrains Mono, monospace" class="d8-ink-f">70°</text>
      <text x="498" y="241" text-anchor="middle" font-size="8.8" font-weight="700" font-family="Inter, sans-serif" class="d8-ink-f">Angle of Incidence i →</text>

      <!-- Horizontal dashed guide showing two angles i and e sharing delta = 42 deg -->
      <line x1="${pData.iLeftX.toFixed(1)}" y1="${pData.lineY.toFixed(1)}" x2="${pData.eRightX.toFixed(1)}" y2="${pData.lineY.toFixed(1)}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="${pData.iLeftX.toFixed(1)}" cy="${pData.lineY.toFixed(1)}" r="3" fill="#d97706"/>
      <circle cx="${pData.eRightX.toFixed(1)}" cy="${pData.lineY.toFixed(1)}" r="3" fill="#d97706"/>
      <text x="${(pData.iLeftX + 5).toFixed(1)}" y="${(pData.lineY - 6).toFixed(1)}" font-size="8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">i</text>
      <text x="${(pData.eRightX - 5).toFixed(1)}" y="${(pData.lineY - 6).toFixed(1)}" text-anchor="end" font-size="8" font-weight="800" font-style="italic" font-family="Source Serif 4, Georgia, serif" fill="#b45309">e</text>

      <!-- Exact asymmetric curve -->
      <path d="${pData.path}" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Minimum deviation marker (i0, Dm) -->
      <line x1="${pData.minX.toFixed(1)}" y1="${pData.minY.toFixed(1)}" x2="${pData.minX.toFixed(1)}" y2="212" stroke="#e11d48" stroke-width="1.1" stroke-dasharray="3 2"/>
      <line x1="394" y1="${pData.minY.toFixed(1)}" x2="${pData.minX.toFixed(1)}" y2="${pData.minY.toFixed(1)}" stroke="#e11d48" stroke-width="1.1" stroke-dasharray="3 2"/>
      <circle cx="${pData.minX.toFixed(1)}" cy="${pData.minY.toFixed(1)}" r="4.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4"/>
      <rect x="492" y="191" width="102" height="17" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="0.9"/>
      <text x="543" y="202.5" text-anchor="middle" font-size="7.1" font-weight="800" font-family="Inter, sans-serif" fill="#be123c">(i<tspan baseline-shift="sub" font-size="5.2">0</tspan>, D<tspan baseline-shift="sub" font-size="5.2">m</tspan>) ≈ (48.6°, 37.2°)</text>

      <text x="477" y="257" text-anchor="middle" font-size="7.9" font-weight="700" font-family="Inter, sans-serif" fill="#64748b">At D<tspan baseline-shift="sub" font-size="5.6">m</tspan>: i = e, ray QR ∥ base BC</text>
    </svg>`,
  },
};

export function renderCh9DiagramHtml(id: keyof typeof CH9_RAY_OPTICS_DIAGRAMS): string {
  const entry = CH9_RAY_OPTICS_DIAGRAMS[id];
  if (!entry) return '';
  return plateWrap(entry.svg, entry.caption);
}

export const Ch9RayOpticsDiagram: React.FC<{ id: keyof typeof CH9_RAY_OPTICS_DIAGRAMS }> = ({ id }) => {
  const html = renderCh9DiagramHtml(id);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};
