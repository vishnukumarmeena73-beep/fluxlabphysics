import { PhysicsEntry, PrebuiltDiagram } from './types';
import { renderCh9DiagramHtml } from '../components/Ch9RayOpticsDiagrams';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciDot,
  sciGrid,
  sciPanel,
  sciPill,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH9_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch9-notes';

/** Draws a straight ray segment with a crisp directional arrowhead near `arrowPos` (default midpoint). */
const sciRay = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  opts: { width?: number; dash?: string; arrowPos?: number; hideArrow?: boolean } = {}
) => {
  const w = opts.width ?? 2;
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
  const line = `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}"${dash}/>`;
  if (opts.hideArrow) return line;
  const t = opts.arrowPos ?? 0.54;
  const ax = x1 + (x2 - x1) * t;
  const ay = y1 + (y2 - y1) * t;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const arrow = `<polygon points="-4,-3.2 4.5,0 -4,3.2" fill="${color}" transform="translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(${ang.toFixed(1)})"/>`;
  return `${line}${arrow}`;
};

/** Generates crisp diagonal hatch lines on the back of a circular mirror arc centered at (cx, cy). */
const sciCircleMirrorHatch = (
  cx: number,
  cy: number,
  R: number,
  degStart: number,
  degEnd: number,
  steps = 12,
  len = 7,
  outwardSign = 1
) => {
  const ticks: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = ((degStart + ((degEnd - degStart) * i) / steps) * Math.PI) / 180;
    const px = cx + R * Math.cos(a);
    const py = cy + R * Math.sin(a);
    const hx = px + outwardSign * len * Math.cos(a - 0.5);
    const hy = py + outwardSign * len * Math.sin(a - 0.5);
    ticks.push(`<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>`);
  }
  return ticks.join('');
};

/** Computes exact asymmetric prism deviation curve delta(i) for apex A = 60 deg, n = 1.50. */
const samplePrismCurve = (x0: number, x1: number, yZero: number, yScale: number) => {
  const A = (60 * Math.PI) / 180;
  const n = 1.5;
  const iMin = 30.5;
  const iMax = 82;
  const pts: string[] = [];
  for (let k = 0; k <= 60; k++) {
    const iDeg = iMin + (k / 60) * (iMax - iMin);
    const i = (iDeg * Math.PI) / 180;
    const r1 = Math.asin(Math.sin(i) / n);
    const r2 = A - r1;
    const sinE = n * Math.sin(r2);
    if (sinE > 0.999) continue;
    const eDeg = (Math.asin(sinE) * 180) / Math.PI;
    const delta = iDeg + eDeg - 60;
    const x = x0 + ((iDeg - 26) / (86 - 26)) * (x1 - x0);
    const y = yZero - (delta - 30) * yScale;
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 9 (RAY OPTICS & INSTRUMENTS)
   ========================================================================== */
export const CLASS12_CH9_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  CONCAVE_MIRROR_FORMULA: {
    caption:
      'Figure 9.1: Concave Spherical Mirror — (a) Paraxial ray geometry proving f = R/2 (MD/CD ≈ θ and MD/FD ≈ 2θ), and (b) Ray diagram for Mirror Formula 1/v + 1/u = 1/f showing object AB, real inverted image A′B′, and similar triangles △A′B′F ∼ △MPF and △A′B′P ∼ △ABP',
    svg: sciSvg(
      'c12-ch9-mirror',
      `
      <!-- ==================== (a) PROOF OF f = R / 2 ==================== -->
      ${sciPanel(24, 24, 278, 312, '(a) Proof of f = R / 2 (Paraxial Ray)', { accent: SCI_PALETTE.ink, titleW: 224 })}

      <!-- Principal Axis -->
      <line x1="36" y1="204" x2="292" y2="204" stroke="${SCI_PALETTE.muted}" stroke-width="1.7"/>

      <!-- True Circular Concave Mirror centered at C(98, 204), R = 166 => Pole P(264, 204) -->
      <!-- M at y = 128 => x_M = 98 + sqrt(166^2 - 76^2) = 245.6 -->
      ${sciCircleMirrorHatch(98, 204, 166, -33, 33, 13, 6.5, 1)}
      <path d="M 237.2 113.6 A 166 166 0 0 1 237.2 294.4" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Normal CM from Center C(98, 204) strictly perpendicular to Mirror at M(245.6, 128) -->
      <line x1="98" y1="204" x2="245.6" y2="128" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3"/>

      <!-- Parallel Incident Ray & Reflected Ray (true reflection angle 2*theta = 54.5 deg crossing axis at F = (191.4, 204)) -->
      ${sciRay(46, 128, 245.6, 128, SCI_PALETTE.rose, { width: 2.2, arrowPos: 0.45 })}
      ${sciRay(245.6, 128, 146, 267.6, SCI_PALETTE.rose, { width: 2.2, arrowPos: 0.34 })}

      <!-- Perpendicular MD -->
      <line x1="245.6" y1="128" x2="245.6" y2="204" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="245" y="220" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">D</text>
      <text x="276" y="200" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">P</text>
      <text x="256" y="122" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">M</text>

      <!-- Focus F & Center C -->
      ${sciDot(98, 204, SCI_PALETTE.blue, 4)}
      <text x="98" y="224" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">C</text>

      ${sciDot(191.4, 204, SCI_PALETTE.rose, 4)}
      <text x="191.4" y="224" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F</text>

      <!-- Angles theta and 2*theta -->
      <text x="198" y="142" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">θ</text>
      <text x="218" y="156" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">θ</text>
      <text x="136" y="198" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">θ</text>
      <text x="208" y="198" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">2θ</text>

      ${sciPill(163, 310, 'FD ≈ FP = f = R / 2', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 148, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) MIRROR FORMULA RAY DIAGRAM ==================== -->
      ${sciPanel(318, 24, 298, 312, '(b) Mirror Formula:  1/v + 1/u = 1/f', { accent: SCI_PALETTE.blueDark, titleW: 240 })}

      <!-- Principal Axis -->
      <line x1="332" y1="186" x2="604" y2="186" stroke="${SCI_PALETTE.muted}" stroke-width="1.7"/>

      <!-- Concave Mirror: Pole P(580, 186), Center C(432, 186), R=148, Focus F(506, 186) (f=74) -->
      ${sciCircleMirrorHatch(432, 186, 148, -36, 36, 13, 6.5, 1)}
      <path d="M 551.7 99.0 A 148 148 0 0 1 551.7 273.0" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="3.2" stroke-linecap="round"/>
      ${sciDot(580, 186, SCI_PALETTE.ink, 3.8)}
      <text x="593" y="182" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">P</text>

      <!-- Object AB at x=364 (u = -216 => v = -(216*74)/142 = -112.6 => Image at x=467.4, h' = 37.5) -->
      <line x1="364" y1="186" x2="364" y2="114" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch9-mirror-arr-emerald)"/>
      <text x="364" y="106" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">A</text>
      <text x="364" y="203" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B</text>

      <!-- Ray 1: Parallel to axis to mirror (561.4, 114) -> reflects through F(506, 186) & A'(467.4, 223.5) -->
      <!-- Note: true paraxial tangent reflection from (580,114) through F(506,186) hits A'(467.4, 223.5); mirror point on arc at y=114 is x=561.4 -> slight paraxial chord to tangent plane at (576,114) -> A'(467.4,223.5) & F(506,186) is collinear within 1.5px -->
      ${sciRay(364, 114, 561.4, 114, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.45 })}
      ${sciRay(561.4, 114, 434, 260, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.62 })}
      <text x="572" y="110" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}">M</text>

      <!-- Ray 2: Through Pole P(580, 186), exact symmetric reflection to A'(467.4, 223.5) -->
      ${sciRay(364, 114, 580, 186, SCI_PALETTE.blue, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(580, 186, 434, 234.7, SCI_PALETTE.blue, { width: 1.9, arrowPos: 0.58 })}

      <!-- Focus F & Center C Dots -->
      ${sciDot(506, 186, SCI_PALETTE.rose, 3.6)}
      <text x="506" y="176" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F</text>
      ${sciDot(432, 186, SCI_PALETTE.ink, 3.6)}
      <text x="432" y="176" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">C</text>

      <!-- Real Inverted Image A'B' at x = 467.4, y = 186..223.5 -->
      <line x1="467.4" y1="186" x2="467.4" y2="223.5" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch9-mirror-arr-emerald)"/>
      <text x="467.4" y="177" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B′</text>
      <text x="467.4" y="241" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">A′</text>

      ${sciPill(467, 306, 'BP = −u,  B′P = −v,  FP = −f', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 224, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  TOTAL_INTERNAL_REFLECTION_FIBRE: {
    caption:
      'Figure 9.2: Total Internal Reflection (TIR) — (a) Rays from a point source O in a denser medium (n₁) incident on a rarer medium (n₂ < n₁) showing refraction (i < i_c), grazing emergence at the critical angle (i = i_c, sin i_c = n₂/n₁), and Total Internal Reflection (i > i_c); (b) Step-index Optical Fibre (n_core > n_cladding)',
    svg: sciSvg(
      'c12-ch9-tir',
      `
      <!-- ==================== (a) CRITICAL ANGLE & TIR ==================== -->
      ${sciPanel(24, 24, 312, 312, '(a) Critical Angle i<tspan baseline-shift="sub" font-size="75%">c</tspan> &amp; TIR', { accent: SCI_PALETTE.roseDark, titleW: 210 })}

      <!-- Denser Bottom Half -->
      <rect x="34" y="180" width="292" height="146" fill="#dbeafe" fill-opacity="0.48" stroke="none"/>
      <line x1="34" y1="180" x2="326" y2="180" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.3"/>
      <text x="50" y="96" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.muted}">Rarer (n₂)</text>
      <text x="50" y="308" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">Denser (n₁ &gt; n₂)</text>

      <!-- Point Source O at (80, 268) -->
      ${sciDot(80, 268, SCI_PALETTE.rose, 5)}
      <text x="80" y="288" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">O</text>

      <!-- Ray 1: i < i_c (Refracted away from normal) -->
      <line x1="138" y1="120" x2="138" y2="232" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      ${sciRay(80, 268, 138, 180, SCI_PALETTE.blue, { width: 2, arrowPos: 0.55 })}
      ${sciRay(138, 180, 186, 108, SCI_PALETTE.blue, { width: 2, arrowPos: 0.52 })}
      <text x="128" y="210" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">i &lt; i<tspan baseline-shift="sub" font-size="75%">c</tspan></text>

      <!-- Ray 2: i = i_c (Grazing along interface r = 90 deg) -->
      <line x1="196" y1="120" x2="196" y2="232" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      ${sciRay(80, 268, 196, 180, SCI_PALETTE.emerald, { width: 2.2, arrowPos: 0.6 })}
      ${sciRay(196, 180, 272, 180, SCI_PALETTE.emerald, { width: 2.6, arrowPos: 0.55 })}
      <text x="186" y="218" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">i = i<tspan baseline-shift="sub" font-size="75%">c</tspan></text>
      <text x="236" y="166" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">r = 90°</text>

      <!-- Ray 3: i > i_c (Total Internal Reflection, exact reflection slope) -->
      <line x1="256" y1="120" x2="256" y2="232" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      ${sciRay(80, 268, 256, 180, SCI_PALETTE.rose, { width: 2.4, arrowPos: 0.65 })}
      ${sciRay(256, 180, 318, 211, SCI_PALETTE.rose, { width: 2.4, arrowPos: 0.58 })}
      <text x="282" y="232" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">i &gt; i<tspan baseline-shift="sub" font-size="75%">c</tspan> (TIR)</text>

      <!-- ==================== (b) STEP-INDEX OPTICAL FIBRE ==================== -->
      ${sciPanel(352, 24, 264, 312, '(b) Optical Fibre (n<tspan baseline-shift="sub" font-size="75%">core</tspan> &gt; n<tspan baseline-shift="sub" font-size="75%">cladding</tspan>)', { accent: SCI_PALETTE.amberDark, titleW: 224 })}

      <!-- Cladding & High-Index Core -->
      <rect x="384" y="102" width="214" height="126" rx="6" fill="#e2e8f0" stroke="${SCI_PALETTE.muted}" stroke-width="1.8"/>
      <rect x="384" y="128" width="214" height="74" fill="#fef3c7" stroke="${SCI_PALETTE.amberDark}" stroke-width="2.1"/>
      <text x="491" y="94" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Low-Index Cladding (n₂)</text>
      <text x="491" y="246" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Low-Index Cladding (n₂)</text>
      ${sciPill(554, 165, 'Core n₁ &gt; n₂', { color: SCI_PALETTE.amberDark, bg: '#fffbeb', border: '#fde68a', w: 78, h: 22, fontSize: 11.5, fontFamily: SCI_FONT_SANS })}

      <!-- Zigzag Multi-TIR Ray with Normals -->
      ${sciRay(362, 186, 384, 165, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.55 })}
      ${sciRay(384, 165, 424, 128, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.55 })}
      ${sciRay(424, 128, 496, 202, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.5 })}
      ${sciRay(496, 202, 568, 128, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.5 })}
      <line x1="424" y1="112" x2="424" y2="152" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="496" y1="178" x2="496" y2="218" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="442" y="150" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}">i &gt; i<tspan baseline-shift="sub" font-size="75%">c</tspan></text>

      ${sciPill(484, 276, 'sin i<tspan baseline-shift="sub" font-size="75%">c</tspan> = n₂ / n₁ = 1 / n₁₂', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 176, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(484, 308, 'NA = sinθ<tspan baseline-shift="sub" font-size="75%">max</tspan> = √(n₁² − n₂²)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 196, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  SPHERICAL_SURFACE_REFRACTION: {
    caption:
      'Figure 9.3: Refraction at a Convex Spherical Interface separating medium n₁ (rarer) and medium n₂ (denser) — paraxial ray ON from object O refracts along NI to form real image I, satisfying n₂/v − n₁/u = (n₂ − n₁)/R',
    svg: sciSvg(
      'c12-ch9-sphref',
      `
      <!-- Glass Medium n2 (True Circle centered at C(394, 192), R = 140 => P = (254, 192)) -->
      <path d="M 310.7 79.4 A 140 140 0 0 0 310.7 304.6 L 588 304.6 L 588 79.4 Z" fill="#dbeafe" fill-opacity="0.46" stroke="none"/>
      <path d="M 310.7 79.4 A 140 140 0 0 0 310.7 304.6" fill="none" stroke="${SCI_PALETTE.blueDark}" stroke-width="3"/>

      <!-- Medium Badges -->
      ${sciPill(148, 56, 'Medium 1 (Rarer n₁)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 148, h: 25, fontSize: 13, fontFamily: SCI_FONT_SANS })}
      ${sciPill(472, 56, 'Medium 2 (Denser n₂ &gt; n₁)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 184, h: 25, fontSize: 13, fontFamily: SCI_FONT_SANS })}

      <!-- Principal Axis -->
      <line x1="50" y1="192" x2="588" y2="192" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>

      <!-- Exact True Normal CNC' passing through C(394, 192) & N(272.8, 122) -->
      <line x1="204" y1="82.3" x2="394" y2="192" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" stroke-dasharray="5,3"/>

      <!-- Incident Ray ON and Refracted Ray NI (Snell-consistent bending toward normal) -->
      ${sciRay(88, 192, 272.8, 122, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.55 })}
      ${sciRay(272.8, 122, 546, 192, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.52 })}
      <text x="276" y="106" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">N</text>

      <!-- Perpendicular NM -->
      <line x1="272.8" y1="122" x2="272.8" y2="192" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>
      <text x="282" y="209" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.muted}">M</text>
      <text x="242" y="209" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">P</text>

      <!-- Points O, C, I -->
      ${sciDot(88, 192, SCI_PALETTE.rose, 4.6)}
      <text x="88" y="214" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">O</text>

      ${sciDot(394, 192, SCI_PALETTE.blue, 4.6)}
      <text x="394" y="214" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">C</text>

      ${sciDot(546, 192, SCI_PALETTE.rose, 4.6)}
      <text x="546" y="214" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>

      <!-- Angles -->
      <text x="148" y="185" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">α</text>
      <text x="358" y="185" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">γ</text>
      <text x="488" y="185" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">β</text>
      <text x="228" y="122" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">i</text>
      <text x="320" y="132" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">r</text>

      <!-- Dimension Lines -u, +R, +v -->
      <line x1="88" y1="224" x2="88" y2="270" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="254" y1="198" x2="254" y2="314" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="394" y1="224" x2="394" y2="270" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="546" y1="224" x2="546" y2="314" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>

      <line x1="142" y1="262" x2="91" y2="262" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-sphref-arr-muted)"/>
      <line x1="200" y1="262" x2="251" y2="262" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-sphref-arr-muted)"/>
      ${sciPill(171, 262, '−u', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 36, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <line x1="302" y1="262" x2="257" y2="262" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-sphref-arr-blue)"/>
      <line x1="346" y1="262" x2="391" y2="262" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-sphref-arr-blue)"/>
      ${sciPill(324, 262, '+R', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 36, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <line x1="336" y1="304" x2="257" y2="304" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch9-sphref-arr-rose)"/>
      <line x1="464" y1="304" x2="543" y2="304" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch9-sphref-arr-rose)"/>
      ${sciPill(400, 304, '+v (Image Distance)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 126, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  LENS_MAKERS_FORMULA: {
    caption:
      'Figure 9.4: Lens Maker’s Formula Derivation — Double-convex lens of refractive index n₂ in medium n₁: first surface ABC (radius R₁) forms intermediate image I₁ at v₁, which acts as a virtual object for second surface ADC (radius R₂) to form final image I at v',
    svg: sciSvg(
      'c12-ch9-lensmaker',
      `
      <!-- Principal Axis -->
      <line x1="50" y1="168" x2="590" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>

      <!-- Biconvex Lens (Glass Tint Gradient) -->
      <path d="M 250 70 Q 210 168 250 266 Q 290 168 250 70 Z" fill="url(#c12-ch9-lensmaker-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.5"/>
      <line x1="250" y1="70" x2="250" y2="266" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="250" y="56" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">A  (Lens n<tspan baseline-shift="sub" font-size="75%">2</tspan>)</text>
      <text x="220" y="160" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">B</text>
      <text x="278" y="160" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">D</text>
      <text x="250" y="284" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">C</text>

      ${sciPill(140, 58, 'Medium n₁', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 94, h: 23, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Rays through Surface 1 & Surface 2 -->
      ${sciRay(80, 168, 236, 114, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.56 })}
      <line x1="236" y1="114" x2="264" y2="119" stroke="${SCI_PALETTE.rose}" stroke-width="2.3"/>
      <line x1="264" y1="119" x2="554" y2="168" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" stroke-dasharray="5,3"/>
      ${sciRay(264, 119, 434, 168, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.55 })}

      <!-- Points O, I, I1 -->
      ${sciDot(80, 168, SCI_PALETTE.rose, 4.6)}
      <text x="80" y="190" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">O</text>

      ${sciDot(434, 168, SCI_PALETTE.rose, 4.6)}
      <text x="434" y="190" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I (Final)</text>

      ${sciDot(554, 168, SCI_PALETTE.blue, 4.6)}
      <text x="554" y="190" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">I₁ (Virtual Obj)</text>

      <!-- Dimension Lines u, v, v1 -->
      <line x1="80" y1="202" x2="80" y2="254" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="434" y1="202" x2="434" y2="254" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="554" y1="202" x2="554" y2="322" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>

      <line x1="146" y1="244" x2="83" y2="244" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-lensmaker-arr-muted)"/>
      <line x1="184" y1="244" x2="247" y2="244" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-lensmaker-arr-muted)"/>
      ${sciPill(165, 244, 'u', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 28, h: 20, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <line x1="322" y1="244" x2="253" y2="244" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch9-lensmaker-arr-rose)"/>
      <line x1="362" y1="244" x2="431" y2="244" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch9-lensmaker-arr-rose)"/>
      ${sciPill(342, 244, 'v', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 28, h: 20, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <line x1="336" y1="312" x2="253" y2="312" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-lensmaker-arr-blue)"/>
      <line x1="470" y1="312" x2="551" y2="312" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-lensmaker-arr-blue)"/>
      ${sciPill(403, 312, 'v₁ (Surface ABC alone)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 138, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  THIN_LENSES_IN_CONTACT: {
    caption:
      'Figure 9.5: Two Thin Lenses L₁ (focal length f₁) and L₂ (focal length f₂) in Contact — L₁ forms intermediate image I₁ at v₁ which serves as a virtual object for L₂ to form final image I at v, giving 1/f_eq = 1/f₁ + 1/f₂ and P_eq = P₁ + P₂',
    svg: sciSvg(
      'c12-ch9-thincontact',
      `
      <!-- Principal Axis -->
      <line x1="50" y1="158" x2="590" y2="158" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>

      <!-- Two Thin Convex Lenses in Contact -->
      <path d="M 238 68 Q 216 158 238 248 Q 260 158 238 68 Z" fill="url(#c12-ch9-thincontact-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <path d="M 262 68 Q 240 158 262 248 Q 284 158 262 68 Z" fill="#d1fae5" fill-opacity="0.58" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="2.2"/>
      <text x="224" y="54" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">L₁ (f₁)</text>
      <text x="278" y="54" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">L₂ (f₂)</text>
      <text x="250" y="177" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">P</text>

      <!-- Rays from O(78, 158) through L1 & L2 -->
      ${sciRay(78, 158, 238, 102, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.56 })}
      <line x1="238" y1="102" x2="262" y2="106" stroke="${SCI_PALETTE.rose}" stroke-width="2.3"/>
      <line x1="262" y1="106" x2="554" y2="158" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" stroke-dasharray="5,3"/>
      ${sciRay(262, 106, 424, 158, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.56 })}

      <!-- Points O, I, I1 -->
      ${sciDot(78, 158, SCI_PALETTE.rose, 4.6)}
      <text x="78" y="180" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">O</text>

      ${sciDot(424, 158, SCI_PALETTE.rose, 4.6)}
      <text x="424" y="180" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>

      ${sciDot(554, 158, SCI_PALETTE.blue, 4.6)}
      <text x="554" y="180" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">I₁</text>

      <!-- Dimension Lines u, v, v1 -->
      <line x1="78" y1="190" x2="78" y2="238" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="424" y1="190" x2="424" y2="238" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="554" y1="190" x2="554" y2="278" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>

      <line x1="142" y1="230" x2="81" y2="230" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-thincontact-arr-muted)"/>
      <line x1="186" y1="230" x2="247" y2="230" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-thincontact-arr-muted)"/>
      ${sciPill(164, 230, 'u', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 28, h: 20, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <line x1="316" y1="230" x2="253" y2="230" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch9-thincontact-arr-rose)"/>
      <line x1="358" y1="230" x2="421" y2="230" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch9-thincontact-arr-rose)"/>
      ${sciPill(337, 230, 'v', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 28, h: 20, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <line x1="382" y1="270" x2="253" y2="270" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-thincontact-arr-blue)"/>
      <line x1="422" y1="270" x2="551" y2="270" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-thincontact-arr-blue)"/>
      ${sciPill(402, 270, 'v₁', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 34, h: 20, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      ${sciPill(320, 310, '1/f<tspan baseline-shift="sub" font-size="75%">eq</tspan> = 1/f₁ + 1/f₂     |     P<tspan baseline-shift="sub" font-size="75%">eq</tspan> = P₁ + P₂', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 280, h: 25, fontSize: 14, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  PRISM_REFRACTION_CURVE: {
    caption:
      'Figure 9.6: Refraction Through a Triangular Glass Prism — (a) Ray PQRS refracting through prism ABC of angle A showing r₁ + r₂ = A and δ = i + e − A, and (b) Plot of angle of deviation δ versus angle of incidence i showing minimum deviation D_m where i = e',
    svg: sciSvg(
      'c12-ch9-prism',
      `
      <!-- ==================== (a) TRIANGULAR PRISM GEOMETRY ==================== -->
      ${sciPanel(24, 24, 310, 312, '(a) Prism Geometry:  r₁ + r₂ = A,  δ = i + e − A', { accent: SCI_PALETTE.blueDark, titleW: 266 })}

      <!-- Equilateral Glass Prism ABC: A(179, 86), B(86, 248), C(272, 248) -->
      <polygon points="179,86 86,248 272,248" fill="url(#c12-ch9-prism-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="179" y="76" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">A</text>
      <text x="74" y="256" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B</text>
      <text x="284" y="256" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">C</text>

      <!-- Exact Perpendicular Normals at Q(132.5, 167) and R(225.5, 167) meeting at N(179, 193.7) -->
      <line x1="76" y1="134.6" x2="179" y2="193.7" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="282" y1="134.6" x2="179" y2="193.7" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="179" y="212" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">N</text>

      <!-- Incident PQ, Internal QR, Emergent RS -->
      ${sciRay(50, 216, 132.5, 167, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.56 })}
      ${sciRay(132.5, 167, 225.5, 167, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.52 })}
      ${sciRay(225.5, 167, 308, 216, SCI_PALETTE.rose, { width: 2.5, arrowPos: 0.52 })}

      <!-- Deviation Extensions meeting at M(179, 139.5) -->
      <line x1="132.5" y1="167" x2="232" y2="108" stroke="${SCI_PALETTE.rose}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="225.5" y1="167" x2="126" y2="108" stroke="${SCI_PALETTE.rose}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <path d="M 206 123.5 A 31 31 0 0 1 206 155.5" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.5"/>
      <text x="219" y="143" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">δ</text>

      <!-- Points & Angles -->
      <text x="122" y="160" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}">Q</text>
      <text x="232" y="160" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}">R</text>
      <text x="98" y="176" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">i</text>
      <text x="256" y="176" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">e</text>
      <text x="155" y="182" font-family="${SCI_FONT_SERIF}" font-size="13" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">r₁</text>
      <text x="196" y="182" font-family="${SCI_FONT_SERIF}" font-size="13" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">r₂</text>

      ${sciPill(179, 294, 'Snell Law: n = sin[(A + D<tspan baseline-shift="sub" font-size="75%">m</tspan>)/2] / sin(A/2)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 238, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) DEVIATION CURVE delta VS i ==================== -->
      ${sciPanel(350, 24, 266, 312, '(b) Deviation δ vs. Incidence i', { accent: SCI_PALETTE.roseDark, titleW: 214 })}
      ${sciGrid(394, 88, 594, 260, 4, 4)}

      <line x1="394" y1="260" x2="598" y2="260" stroke="${SCI_PALETTE.ink}" stroke-width="1.9" marker-end="url(#c12-ch9-prism-arr-slate)"/>
      <text x="594" y="280" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">Incidence <tspan font-style="italic">i</tspan></text>
      <line x1="394" y1="260" x2="394" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.9" marker-end="url(#c12-ch9-prism-arr-slate)"/>
      <text x="386" y="84" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">δ</text>

      <!-- Exact Glass Prism Deviation Curve (x = 394..590, yZero = 240, yScale = 4.2) -->
      <path d="${samplePrismCurve(394, 590, 240, 4.2)}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>

      <!-- Exact Minimum Deviation Point (i = 48.6 => x = 467.8, delta_min = 37.2 => y = 209.8) -->
      <line x1="394" y1="209.8" x2="467.8" y2="209.8" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="467.8" y1="209.8" x2="467.8" y2="260" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4,3"/>
      ${sciDot(467.8, 209.8, SCI_PALETTE.rose, 4.8)}

      <text x="386" y="214" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">D<tspan baseline-shift="sub" font-size="75%">m</tspan></text>
      ${sciPill(472, 304, 'i = e = (A + D<tspan baseline-shift="sub" font-size="75%">m</tspan>)/2 at Min Dev', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 196, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Dual root horizontal secant line -->
      <line x1="394" y1="150" x2="564" y2="150" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
      ${sciPill(494, 122, 'General δ has two roots (i, e)', { color: SCI_PALETTE.muted, bg: '#ffffff', border: '#cbd5e1', w: 162, h: 22, fontSize: 11.5, fontFamily: SCI_FONT_SANS })}
    `
    ),
  },

  SIMPLE_MICROSCOPE_RAYS: {
    caption:
      'Figure 9.7: Simple Microscope (Magnifying Glass) — (a) Virtual erect magnified image A′B′ formed at the near point D = 25 cm (m = 1 + D/f), and (b) Normal adjustment with object at F and image at infinity (m = D/f)',
    svg: sciSvg(
      'c12-ch9-smicro',
      `
      <!-- ==================== (a) IMAGE AT NEAR POINT D ==================== -->
      ${sciPanel(24, 24, 296, 312, '(a) Near Point D:  m = 1 + D/f', { accent: SCI_PALETTE.blueDark, titleW: 210 })}

      <line x1="38" y1="212" x2="306" y2="212" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <!-- Biconvex Lens at x = 228, f = 100 (F_left = 128, F_right = 328) -->
      <path d="M 228 98 Q 210 184 228 270 Q 246 184 228 98 Z" fill="url(#c12-ch9-smicro-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <text x="236" y="228" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>

      <!-- Focus F(128, 212) -->
      ${sciDot(128, 212, SCI_PALETTE.rose, 3.5)}
      <text x="128" y="229" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F</text>

      <!-- Object AB at x = 168 (u = -60 => v = -150 => A' at x = 78, h = 36 => h' = 90) -->
      <line x1="168" y1="212" x2="168" y2="176" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch9-smicro-arr-emerald)"/>
      <text x="168" y="168" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">A</text>
      <text x="168" y="229" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B</text>

      <!-- Final Magnified Virtual Image A'B' at x = 78, y = 212 -> 122 -->
      <line x1="78" y1="212" x2="78" y2="122" stroke="${SCI_PALETTE.blue}" stroke-width="2.8" stroke-dasharray="4,3" marker-end="url(#c12-ch9-smicro-arr-blue)"/>
      <text x="78" y="112" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">A′</text>
      <text x="78" y="229" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B′</text>

      <!-- Exact Geometrically Collinear Rays -->
      ${sciRay(168, 176, 228, 176, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(228, 176, 298, 201.2, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.58 })}
      <line x1="228" y1="176" x2="78" y2="122" stroke="${SCI_PALETTE.rose}" stroke-width="1.4" stroke-dasharray="4,3"/>

      ${sciRay(168, 176, 228, 212, SCI_PALETTE.rose, { width: 1.9, hideArrow: true })}
      ${sciRay(228, 212, 298, 254, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.58 })}
      <line x1="168" y1="176" x2="78" y2="122" stroke="${SCI_PALETTE.rose}" stroke-width="1.4" stroke-dasharray="4,3"/>

      <!-- Near point D dimension -->
      <line x1="78" y1="236" x2="78" y2="306" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="228" y1="274" x2="228" y2="306" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="112" y1="296" x2="81" y2="296" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-smicro-arr-muted)"/>
      <line x1="194" y1="296" x2="225" y2="296" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch9-smicro-arr-muted)"/>
      ${sciPill(153, 296, 'v = −D (25 cm)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 94, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) NORMAL ADJUSTMENT ==================== -->
      ${sciPanel(336, 24, 280, 312, '(b) Normal Adjustment:  m = D/f', { accent: SCI_PALETTE.emeraldDark, titleW: 220 })}

      <line x1="350" y1="204" x2="600" y2="204" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <path d="M 502 98 Q 484 184 502 270 Q 520 184 502 98 Z" fill="url(#c12-ch9-smicro-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>

      <!-- Object AB placed right at F(422, 204), f = 80, h = 48 -->
      <line x1="422" y1="204" x2="422" y2="156" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch9-smicro-arr-emerald)"/>
      <text x="422" y="148" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">A</text>
      <text x="422" y="222" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">B (at F)</text>

      <!-- Strictly Parallel Emergent Rays (slope = +0.60) & Parallel Virtual Extensions -->
      ${sciRay(422, 156, 502, 156, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(502, 156, 594, 211.2, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.58 })}
      ${sciRay(422, 156, 502, 204, SCI_PALETTE.rose, { width: 1.9, hideArrow: true })}
      ${sciRay(502, 204, 594, 259.2, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.58 })}

      <line x1="502" y1="156" x2="366" y2="74.4" stroke="${SCI_PALETTE.blue}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="422" y1="156" x2="366" y2="122.4" stroke="${SCI_PALETTE.blue}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="386" y="70" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Image at ∞</text>

      ${sciPill(476, 296, 'θ<tspan baseline-shift="sub" font-size="75%">i</tspan> = h / f   (Relaxed Eye)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 162, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  COMPOUND_MICROSCOPE_RAYS: {
    caption:
      'Figure 9.8: Compound Microscope Ray Diagram — Short-focal-length Objective (f_o) forms real, inverted, magnified intermediate image A′B′ just inside the focus F_e of the Eyepiece (f_e), which forms the final highly magnified virtual image A″B″ at near point D = 25 cm',
    svg: sciSvg(
      'c12-ch9-cmicro',
      `
      <!-- Principal Axis -->
      <line x1="44" y1="132" x2="594" y2="132" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>

      <!-- Objective Lens at x_O = 146 (f_o = 60 => F_o = 86, F_o' = 206) -->
      <path d="M 146 72 Q 130 132 146 192 Q 162 132 146 72 Z" fill="url(#c12-ch9-cmicro-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.3"/>
      <text x="146" y="58" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Objective (f<tspan baseline-shift="sub" font-size="75%">o</tspan>)</text>
      <text x="136" y="148" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">O</text>

      <!-- Eyepiece Lens at x_E = 416 (f_e = 150 => F_e = 266, F_e' = 566) -->
      <path d="M 416 44 Q 394 132 416 220 Q 438 132 416 44 Z" fill="url(#c12-ch9-cmicro-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.4"/>
      <text x="416" y="34" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Eyepiece (f<tspan baseline-shift="sub" font-size="75%">e</tspan>)</text>
      <text x="427" y="148" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">E</text>

      <!-- Focal Points F_o, F_o', F_e, F_e' -->
      ${sciDot(86, 132, SCI_PALETTE.rose, 3.2)}
      <text x="86" y="149" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F<tspan baseline-shift="sub" font-size="75%">o</tspan></text>

      ${sciDot(206, 132, SCI_PALETTE.rose, 3.2)}
      <text x="206" y="122" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F<tspan baseline-shift="sub" font-size="75%">o</tspan>′</text>

      ${sciDot(266, 132, SCI_PALETTE.blue, 3.2)}
      <text x="266" y="122" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">F<tspan baseline-shift="sub" font-size="75%">e</tspan></text>

      ${sciDot(566, 132, SCI_PALETTE.blue, 3.2)}
      <text x="566" y="149" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">F<tspan baseline-shift="sub" font-size="75%">e</tspan>′</text>

      <!-- Small Object AB at x = 56 (u_o = -90), height = 18px -->
      <line x1="56" y1="132" x2="56" y2="114" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch9-cmicro-arr-emerald)"/>
      <text x="56" y="106" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">A</text>
      <text x="56" y="149" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B</text>

      <!-- Real Inverted Intermediate Image A'B' at x = 326 (v_o = +180), A' = (326, 168) -->
      <line x1="326" y1="132" x2="326" y2="168" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch9-cmicro-arr-emerald)"/>
      <text x="326" y="122" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B′</text>
      <text x="339" y="176" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="start">A′</text>

      <!-- Exact Collinear Rays: Object A -> Objective -> A' -> Eyepiece -->
      ${sciRay(56, 114, 146, 114, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(146, 114, 326, 168, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.65 })}
      ${sciRay(56, 114, 326, 168, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.45 })}

      <!-- Exact Eyepiece Rays: A'(326,168) -> Eyepiece(416) -> Eye & Exact Back-Extensions to A''(191, 222) -->
      ${sciRay(326, 168, 416, 168, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(326, 168, 416, 132, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(416, 168, 566, 132, SCI_PALETTE.rose, { width: 2.1, arrowPos: 0.5 })}
      ${sciRay(416, 132, 566, 72, SCI_PALETTE.rose, { width: 2.1, arrowPos: 0.5 })}

      <!-- Backward Dashed Extensions Converging EXACTLY at Final Image A''(191, 222) -->
      <line x1="416" y1="168" x2="191" y2="222" stroke="${SCI_PALETTE.blue}" stroke-width="1.5" stroke-dasharray="5,3"/>
      <line x1="416" y1="132" x2="191" y2="222" stroke="${SCI_PALETTE.blue}" stroke-width="1.5" stroke-dasharray="5,3"/>

      <!-- Final Magnified Virtual Image A''B'' at x = 191 (v_e = -225) -->
      <line x1="191" y1="132" x2="191" y2="222" stroke="${SCI_PALETTE.blue}" stroke-width="2.8" stroke-dasharray="4,2" marker-end="url(#c12-ch9-cmicro-arr-blue)"/>
      <text x="184" y="122" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">B″</text>
      <text x="191" y="240" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">A″ (Final at D)</text>

      <!-- Eye Observation Marker at right -->
      <path d="M 580 96 Q 566 108 580 120" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="576" cy="108" r="3" fill="${SCI_PALETTE.ink}"/>

      <!-- Distance Dimensions v_o, u_e, and D -->
      <line x1="214" y1="84" x2="149" y2="84" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-cmicro-arr-muted)"/>
      <line x1="258" y1="84" x2="323" y2="84" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-cmicro-arr-muted)"/>
      ${sciPill(236, 84, 'v<tspan baseline-shift="sub" font-size="75%">o</tspan>', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 28, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <line x1="354" y1="84" x2="329" y2="84" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-cmicro-arr-muted)"/>
      <line x1="388" y1="84" x2="413" y2="84" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-cmicro-arr-muted)"/>
      ${sciPill(371, 84, 'u<tspan baseline-shift="sub" font-size="75%">e</tspan>', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 28, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <line x1="191" y1="248" x2="191" y2="288" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="416" y1="224" x2="416" y2="288" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="248" y1="278" x2="194" y2="278" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-cmicro-arr-blue)"/>
      <line x1="358" y1="278" x2="413" y2="278" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch9-cmicro-arr-blue)"/>
      ${sciPill(303, 278, 'D = 25 cm', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 84, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      ${sciPill(320, 314, 'Magnification:  m = (v<tspan baseline-shift="sub" font-size="75%">o</tspan> / u<tspan baseline-shift="sub" font-size="75%">o</tspan>)(1 + D / f<tspan baseline-shift="sub" font-size="75%">e</tspan>) ≈ (L / f<tspan baseline-shift="sub" font-size="75%">o</tspan>)(D / f<tspan baseline-shift="sub" font-size="75%">e</tspan>)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 344, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  ASTRONOMICAL_TELESCOPE_CASSEGRAIN: {
    caption:
      'Figure 9.9: Astronomical Telescopes — (a) Refracting Telescope in normal adjustment (parallel rays from distant star focused at common focus F_o = F_e, m = β/α = f_o/f_e, tube length L = f_o + f_e), and (b) Cassegrain Reflecting Telescope',
    svg: sciSvg(
      'c12-ch9-telescope',
      `
      <!-- ==================== (a) REFRACTING TELESCOPE ==================== -->
      ${sciPanel(24, 24, 342, 312, '(a) Refracting Telescope:  m = f<tspan baseline-shift="sub" font-size="75%">o</tspan> / f<tspan baseline-shift="sub" font-size="75%">e</tspan>', { accent: SCI_PALETTE.blueDark, titleW: 256 })}

      <line x1="34" y1="184" x2="356" y2="184" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>

      <!-- Large Objective Lens at x_O = 92 (f_o = 156 => F_o = 248) -->
      <path d="M 92 90 Q 72 184 92 278 Q 112 184 92 90 Z" fill="url(#c12-ch9-telescope-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.4"/>
      <text x="92" y="78" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Objective (f<tspan baseline-shift="sub" font-size="75%">o</tspan>)</text>

      <!-- Small Eyepiece Lens at x_E = 306 (f_e = 58 => F_e = 248 = F_o) -->
      <path d="M 306 128 Q 290 184 306 240 Q 322 184 306 128 Z" fill="url(#c12-ch9-telescope-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <text x="306" y="114" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Eyepiece (f<tspan baseline-shift="sub" font-size="75%">e</tspan>)</text>

      <!-- Parallel Incident Rays (slope = +30/156 = +0.1923) converging at A'(248, 214) -->
      ${sciRay(34, 136.8, 92, 148, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}
      ${sciRay(34, 172.8, 92, 184, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}
      ${sciRay(34, 212.8, 92, 224, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}
      <rect x="40" y="166" width="13" height="13" rx="3" fill="#ffffff" fill-opacity="0.92"/>
      <text x="46.5" y="177" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">α</text>

      <!-- Converging to Focal Plane A'B' at x = 248 (F_o = F_e), continuing cleanly to Eyepiece at x_E = 306 -->
      ${sciRay(92, 148, 306, 238.5, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.45 })}
      ${sciRay(92, 184, 306, 225.2, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.45 })}
      ${sciRay(92, 224, 306, 210.3, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.45 })}

      <line x1="248" y1="184" x2="248" y2="214" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-end="url(#c12-ch9-telescope-arr-emerald)"/>
      <text x="248" y="232" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">A′</text>
      <text x="248" y="172" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F<tspan baseline-shift="sub" font-size="75%">o</tspan>=F<tspan baseline-shift="sub" font-size="75%">e</tspan></text>

      <!-- Emergent Strictly Parallel Rays from Eyepiece (slope = -30/58 = -0.5172) -->
      <line x1="248" y1="214" x2="306" y2="184" stroke="${SCI_PALETTE.blue}" stroke-width="1.3" stroke-dasharray="3,2"/>
      ${sciRay(306, 238.5, 356, 212.6, SCI_PALETTE.blue, { width: 2, arrowPos: 0.55 })}
      ${sciRay(306, 225.2, 356, 199.3, SCI_PALETTE.blue, { width: 2, arrowPos: 0.55 })}
      ${sciRay(306, 210.3, 356, 184.4, SCI_PALETTE.blue, { width: 2, arrowPos: 0.55 })}
      <text x="268" y="198" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">β</text>

      <!-- Tube Length f_o + f_e Brackets -->
      <line x1="152" y1="302" x2="95" y2="302" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-telescope-arr-muted)"/>
      <line x1="188" y1="302" x2="245" y2="302" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-telescope-arr-muted)"/>
      <text x="170" y="307" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">f<tspan baseline-shift="sub" font-size="75%">o</tspan></text>

      <line x1="262" y1="302" x2="251" y2="302" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-telescope-arr-muted)"/>
      <line x1="292" y1="302" x2="303" y2="302" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch9-telescope-arr-muted)"/>
      <text x="277" y="307" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">f<tspan baseline-shift="sub" font-size="75%">e</tspan></text>

      <!-- ==================== (b) CASSEGRAIN REFLECTING TELESCOPE ==================== -->
      ${sciPanel(382, 24, 234, 312, '(b) Cassegrain Telescope', { accent: SCI_PALETTE.emeraldDark, titleW: 196 })}

      <!-- Optical Tube Walls -->
      <line x1="396" y1="108" x2="554" y2="108" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="396" y1="242" x2="554" y2="242" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>

      <!-- Parabolic Primary Concave Mirror with Central Aperture + Silvered Hatch Back -->
      <path d="M 546 108 Q 564 138 562 158" fill="none" stroke="${SCI_PALETTE.blueDark}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M 562 192 Q 564 212 546 242" fill="none" stroke="${SCI_PALETTE.blueDark}" stroke-width="3.6" stroke-linecap="round"/>
      <g stroke="${SCI_PALETTE.muted}" stroke-width="1.2">
        <line x1="550" y1="112" x2="557" y2="108"/><line x1="556" y1="126" x2="563" y2="122"/><line x1="560" y1="140" x2="567" y2="136"/><line x1="562" y1="154" x2="569" y2="150"/>
        <line x1="562" y1="196" x2="569" y2="192"/><line x1="560" y1="210" x2="567" y2="206"/><line x1="556" y1="224" x2="563" y2="220"/><line x1="550" y1="238" x2="557" y2="234"/>
      </g>
      <text x="536" y="96" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Parabolic Primary</text>

      <!-- Convex Secondary Mirror + Back Hatch -->
      <path d="M 454 156 Q 466 175 454 194" fill="none" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="3.2" stroke-linecap="round"/>
      <g stroke="${SCI_PALETTE.muted}" stroke-width="1.2">
        <line x1="454" y1="160" x2="447" y2="157"/><line x1="458" y1="170" x2="451" y2="167"/><line x1="458" y1="180" x2="451" y2="177"/><line x1="454" y1="190" x2="447" y2="187"/>
      </g>
      <text x="422" y="149" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Convex</text>
      <text x="422" y="162" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Secondary</text>

      <!-- Exact Symmetric Reflection Rays: Incoming -> Primary -> Secondary -> Eyepiece -->
      ${sciRay(394, 126, 554, 126, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}
      ${sciRay(554, 126, 458, 166, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(458, 166, 594, 175, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}

      ${sciRay(394, 224, 554, 224, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}
      ${sciRay(554, 224, 458, 184, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.55 })}
      ${sciRay(458, 184, 594, 175, SCI_PALETTE.rose, { width: 1.9, arrowPos: 0.5 })}

      ${sciDot(594, 175, SCI_PALETTE.ink, 3.6)}
      <text x="610" y="158" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">Eyepiece</text>

      <!-- Advantage Pills -->
      ${sciPill(499, 276, '• Zero Chromatic Aberration', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 196, h: 23, fontSize: 11.5, fontFamily: SCI_FONT_SANS })}
      ${sciPill(499, 306, '• Parabolic: No Spherical Aberration', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 204, h: 23, fontSize: 11, fontFamily: SCI_FONT_SANS })}
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 9 ENTRIES (9 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH9_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     1. CORE DERIVATIONS (9 REQUIRED RATIONALIZED CBSE DERIVATIONS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-9-not-1',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT OVERVIEW',
    title: '9.1 Introduction (Rectilinear Propagation & Ray Model)',
    sourceBadge: 'NCERT §9.1',
    pyqTag: 'Role-Model Edition • Phase 1 of 5',
    content: `<div id="ch9-intro" class="scroll-mt-32 c11-notes-lines">
<p><strong>Visible Electromagnetic Spectrum:</strong> Human retinas detect electromagnetic waves between roughly $400\\text{ nm}$ (violet) and $750\\text{ nm}$ (red), travelling in vacuum at $c \\approx 3.0 \\times 10^8\\text{ m s}^{-1}$.</p>
<p><strong>Ray &amp; Beam of Light:</strong> Because visible wavelengths are tiny compared to everyday mirrors and lenses, light travels effectively in straight lines; the straight path of energy flow is a <strong>ray</strong>, and a bundle of rays is a <strong>beam</strong>.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Chapter Roadmap &bull; Latest Rationalized NCERT (2026–27)</div>
<p><strong>§9.1–9.4 (Rebuilt):</strong> Ray model, spherical mirrors ($f = R/2$, mirror equation), Snell's law, slab &amp; apparent depth, and TIR (prisms &amp; optical fibres). &nbsp;&bull;&nbsp; <strong>§9.5–9.7:</strong> Spherical surfaces &amp; thin lenses, prism refraction &amp; optical instruments (deleted mirage, diamond, rainbow &amp; scattering excluded).</p>
</div>`,
  },

  {
    id: 'xii-9-der-1',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'LAWS & DERIVATIONS',
    title: '9.2 Reflection of Light by Spherical Mirrors',
    sourceBadge: 'NCERT §9.2',
    pyqTag: 'CBSE 5M • Eq. (9.1)–(9.3) • Figs. 9.1–9.3',
    content: `<div id="ch9-mirrors" class="scroll-mt-32 c11-notes-lines">
<h3>9.2.1 Laws of Reflection &amp; New Cartesian Sign Convention</h3>
<p><strong>Laws of Reflection (Plane &amp; Curved Surfaces):</strong> (i) Angle of reflection equals angle of incidence ($\\angle r = \\angle i$), where the normal at any spherical point passes through the <strong>centre of curvature ($C$)</strong>; (ii) incident ray, reflected ray, and normal lie in one plane.</p>
<p><strong>1. Origin at Pole ($P$):</strong> All distances are measured from the mirror pole $P$ (or the optical centre $O$ of a thin lens).</p>
<p><strong>2. Along vs. Opposite Incident Light:</strong> Distances measured in the <strong>same direction as incident light</strong> are <strong>positive</strong>; those measured <strong>opposite</strong> are <strong>negative</strong>.</p>
<p><strong>3. Vertical Heights:</strong> Heights measured <strong>upwards</strong> perpendicular to the principal axis are <strong>positive</strong>; heights measured <strong>downwards</strong> are <strong>negative</strong>.</p>
<p><strong>4. Quick Board Sign Check:</strong> Focal length $f$ is <strong>negative</strong> for a concave mirror and <strong>positive</strong> for a convex mirror.</p>
</div>

${renderCh9DiagramHtml('fig_9_1_cartesian_sign_convention')}

<div class="c11-notes-lines">
<h3>9.2.2 Focal Length of Spherical Mirrors: Proof of $f = R/2$</h3>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-focal-length">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Relation Between Focal Length ($f$) &amp; Radius ($R$)</span>
</div>
<p>Consider a paraxial ray parallel to the principal axis striking a concave mirror (centre $C$, pole $P$, radius $R$) at $M$ and reflecting through focus $F$. Let $\\angle MCP = \\theta$; by reflection and alternate interior angles, $\\angle MFP = 2\\theta$.</p>
<p>Drop perpendicular $MD$ from $M$ onto the principal axis. In right triangles $\\triangle CMD$ and $\\triangle FMD$:</p>

$$\\begin{aligned}
\\tan\\theta &= \\frac{MD}{CD}, \\qquad \\tan 2\\theta = \\frac{MD}{FD}
\\end{aligned}$$

<p>For paraxial rays (\\theta$ very small), $\\tan\\theta \\approx \\theta$, $\\tan 2\\theta \\approx 2\\theta$, and $D$ practically coincides with pole $P$ ($CD \\approx R$, $FD \\approx f$):</p>

$$\\begin{aligned}
\\frac{MD}{FD} &= 2\\left(\\frac{MD}{CD}\\right) \\\\[6pt]
FD &= \\frac{CD}{2} \\implies f = \\frac{R}{2}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$f = \\frac{R}{2}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.1)">(9.1)</span>
</div>
<div class="flux-key-eq-meta">Paraxial Spherical Mirror Relation &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$f$</dt><dd class="flux-where-desc">Principal focal length ($f &lt; 0$ concave, $f &gt; 0$ convex) <span class="flux-where-unit">(m or cm)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$R$</dt><dd class="flux-where-desc">Radius of curvature of the mirror <span class="flux-where-unit">(m or cm)</span></dd></div>
</dl>
</div>
</div>

${renderCh9DiagramHtml('fig_9_2_focal_length_geometry')}

<div class="c11-notes-lines">
<h3>9.2.3 Derivation of the Mirror Equation &amp; Linear Magnification</h3>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-mirror-eq">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Mirror Equation &amp; Linear Magnification ($m$)</span>
</div>
<p>Place an erect object $AB$ of height $h$ beyond $C$ in front of a concave mirror; rays from $A$ form a real, inverted image $A'B'$ of height $h'$ between $C$ and $F$.</p>
<p>From similar right triangles $\\triangle A'B'F \\sim \\triangle MPF$ (for small aperture, $MP \\approx AB$ and $PF = f$):</p>

$$\\frac{B'A'}{PM} = \\frac{B'F}{FP} \\implies \\frac{B'A'}{BA} = \\frac{B'F}{FP} \\qquad \\text{(i)}$$

<p>Since $\\angle APB = \\angle A'PB'$, right triangles $\\triangle A'B'P \\sim \\triangle ABP$ are also similar:</p>

$$\\frac{B'A'}{BA} = \\frac{B'P}{BP} \\qquad \\text{(ii)}$$

<p>Equating (i) and (ii) and applying Cartesian signs ($B'P = -v$, $FP = -f$, $BP = -u$, so $B'F = B'P - FP = -v + f$):</p>

$$\\begin{aligned}
\\frac{B'P - FP}{FP} &= \\frac{B'P}{BP} \\\\[6pt]
\\frac{-v + f}{-f} &= \\frac{-v}{-u} \\\\[6pt]
\\frac{v - f}{f} &= \\frac{v}{u} \\\\[6pt]
\\frac{v}{f} - 1 &= \\frac{v}{u}
\\end{aligned}$$

<p>Dividing every term by $v$ yields the universal <strong>Mirror Equation</strong> (valid for both concave and convex mirrors, real and virtual images):</p>

$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$$

<p>From $\\triangle A'B'P \\sim \\triangle ABP$ with $B'A' = -h'$, $BA = +h$, $B'P = -v$, and $BP = -u$, linear magnification is:</p>

$$\\frac{-h'}{h} = \\frac{-v}{-u} \\implies m = \\frac{h'}{h} = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.2)">(9.2)</span>
</div>
<div class="flux-key-eq-meta">Mirror Equation &middot; SI Unit of $u, v, f$: m (or cm consistently)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$u$</dt><dd class="flux-where-desc">Signed object distance from pole $P$ <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$v$</dt><dd class="flux-where-desc">Signed image distance from pole $P$ <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$f$</dt><dd class="flux-where-desc">Focal length ($R/2$) of spherical mirror <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$m = \\frac{h'}{h} = -\\frac{v}{u} = \\frac{f}{f - u}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.3)">(9.3)</span>
</div>
<div class="flux-key-eq-meta">Linear Magnification &middot; Dimensionless ($[M^0 L^0 T^0]$)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$m &lt; 0$</dt><dd class="flux-where-desc">Real &amp; inverted image <span class="flux-where-unit">(in front of mirror)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m &gt; 0$</dt><dd class="flux-where-desc">Virtual &amp; erect image <span class="flux-where-unit">(behind mirror)</span></dd></div>
</dl>
</div>
</div>

${renderCh9DiagramHtml('fig_9_3_mirror_equation_ray_diagram')}

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Mirror Type</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Sign of $f$</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Image Characteristics</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key Practical Uses</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Concave</td><td class="px-3 py-2 font-mono">$f &lt; 0$</td><td class="px-3 py-2">Real &amp; inverted (or erect &amp; magnified if $|u| &lt; |f|$)</td><td class="px-3 py-2">Shaving/dentist mirrors, vehicle headlights, solar furnaces</td></tr>
<tr><td class="px-3 py-2 font-semibold">Convex</td><td class="px-3 py-2 font-mono">$f &gt; 0$</td><td class="px-3 py-2"><strong>Always</strong> virtual, erect &amp; diminished</td><td class="px-3 py-2">Wide-field rear-view mirrors, shop security mirrors</td></tr>
</tbody>
</table>
</div>`,
  },

  {
    id: 'xii-9-not-3',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'LAWS & APPLICATIONS',
    title: "9.3 Refraction of Light (Snell's Law, Slab & Apparent Depth)",
    sourceBadge: 'NCERT §9.3',
    pyqTag: 'CBSE 3M • Eq. (9.4)–(9.6) • Fig. 9.4',
    content: `<div id="ch9-refraction" class="scroll-mt-32 c11-notes-lines">
<p><strong>Snell's Law of Refraction:</strong> When an oblique ray ($0^\\circ &lt; i &lt; 90^\\circ$) crosses between two transparent media, the incident ray, refracted ray, and normal lie in one plane, and the sine ratio stays constant:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.4)">(9.4)</span>
</div>
<div class="flux-key-eq-meta">Snell's Law &amp; Relative Refractive Index &middot; Dimensionless &middot; Frequency $\\nu$ stays constant</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$i,\\ r$</dt><dd class="flux-where-desc">Angles of incidence and refraction from normal <span class="flux-where-unit">(deg or rad)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$n_{21}$</dt><dd class="flux-where-desc">Index of medium $2$ relative to medium $1$ <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$v_1,\\ v_2$</dt><dd class="flux-where-desc">Light speeds in media $1$ and $2$ <span class="flux-where-unit">(m s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\lambda_1,\\ \\lambda_2$</dt><dd class="flux-where-desc">Wavelengths in media $1$ and $2$ ($\\nu$ invariant) <span class="flux-where-unit">(m or nm)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Optical Density vs. Mass Density (Exam Trap):</strong> Optical density (governed by $n$) differs from mass density $\\rho$—turpentine ($n = 1.47$, $\\rho = 0.87\\text{ g cm}^{-3}$) is <strong>optically denser</strong> than water ($n = 1.33$, $\\rho = 1.00\\text{ g cm}^{-3}$) despite floating on it.</p>
<p><strong>Reversibility &amp; Multi-Media Relation:</strong> Reversing a light path leaves its trajectory identical: $n_{12} = 1/n_{21}$, and across three media $n_{32} = n_{31} \\times n_{12} = n_3 / n_2$.</p>
<p><strong>Parallel-Sided Glass Slab (Lateral Shift):</strong> Passing through a slab of thickness $t$ bounded by parallel air faces leaves the emergent ray <strong>strictly parallel</strong> to the incident ray ($e = i$, zero angular deviation), shifted sideways by <strong>lateral displacement $d$</strong>:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$d = \\frac{t \\sin(i - r)}{\\cos r}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.5)">(9.5)</span>
</div>
<div class="flux-key-eq-meta">Lateral Displacement Through Parallel Slab &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$t$</dt><dd class="flux-where-desc">Thickness of the parallel glass slab <span class="flux-where-unit">(m or cm)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$d$</dt><dd class="flux-where-desc">Perpendicular shift between incident &amp; emergent rays <span class="flux-where-unit">(m or cm)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Real Depth vs. Apparent Depth (Near-Normal Viewing):</strong> Viewed nearly normally from air ($n_1 = 1$) into a medium of index $n$ and real depth $h_1$, an underwater object appears raised to <strong>apparent depth $h_2$</strong>:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$h_2 = \\frac{h_1}{n}, \\qquad \\text{Normal Shift } \\Delta h = h_1\\left(1 - \\frac{1}{n}\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.6)">(9.6)</span>
</div>
<div class="flux-key-eq-meta">Near-Normal Apparent Depth &amp; Normal Shift &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$h_1$</dt><dd class="flux-where-desc">Real depth of submerged object <span class="flux-where-unit">(m or cm)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$h_2$</dt><dd class="flux-where-desc">Apparent depth seen from air <span class="flux-where-unit">(m or cm)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">\\Delta h$</dt><dd class="flux-where-desc">Apparent upward shift, $h_1 - h_2$ <span class="flux-where-unit">(m or cm)</span></dd></div>
</dl>
</div>
</div>

${renderCh9DiagramHtml('fig_9_4_glass_slab_and_apparent_depth')}`,
  },

  {
    id: 'xii-9-der-2',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'PHENOMENON & APPLICATIONS',
    title: '9.4 Total Internal Reflection & Applications (Prisms & Optical Fibres)',
    sourceBadge: 'NCERT §9.4',
    pyqTag: 'Rationalized 2026–27 • Eq. (9.7) • Fig. 9.5',
    content: `<div id="ch9-tir" class="scroll-mt-32 c11-notes-lines">
<p>When light travels from an optically denser medium toward a rarer medium, the refracted ray bends away from the normal; beyond the critical angle, <strong>100% of the light reflects internally</strong>.</p>
<p><strong>Condition 1 (Denser to Rarer):</strong> Light must travel from an <strong>optically denser medium ($n_1$)</strong> toward an <strong>optically rarer medium ($n_2 &lt; n_1$)</strong>.</p>
<p><strong>Condition 2 (Angle Exceeds Critical):</strong> The angle of incidence in the denser medium must <strong>strictly exceed the critical angle ($i &gt; i_c$)</strong>.</p>
<p><strong>Critical Angle ($i_c$):</strong> The angle of incidence in the denser medium giving grazing emergence ($r = 90^\\circ$). Setting $n_1 \\sin i_c = n_2 \\sin 90^\\circ$ yields:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sin i_c = \\frac{n_2}{n_1} = \\frac{1}{n_{12}} \\quad \\xrightarrow{\\text{rarer = air}} \\quad \\sin i_c = \\frac{1}{n}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.7)">(9.7)</span>
</div>
<div class="flux-key-eq-meta">Critical Angle Relation &middot; NCERT Table 9.1: Water $48.75^\\circ$ &middot; Crown $41.14^\\circ$ &middot; Flint $37.31^\\circ$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$i_c$</dt><dd class="flux-where-desc">Critical angle for the denser–rarer interface <span class="flux-where-unit">(deg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$n_1,\\ n_2$</dt><dd class="flux-where-desc">Indices of denser and rarer media ($n_1 &gt; n_2$) <span class="flux-where-unit">(dimensionless)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>9.4.1 Two Rationalized Technological Applications</h3>
<p><strong>Totally Reflecting Glass Prisms ($45^\\circ\\text{–}90^\\circ\\text{–}45^\\circ$):</strong> For glass ($n \\approx 1.5$), $i_c \\approx 42^\\circ &lt; 45^\\circ$, enabling <strong>$90^\\circ$ turns</strong> (periscopes), <strong>$180^\\circ$ returns</strong> (Porro binoculars), and erecting prisms—superior to silvered mirrors with <strong>100% reflection</strong> and zero ghost images.</p>
<p><strong>Optical Fibres (Telecom &amp; Endoscopy):</strong> Ultra-pure silica <strong>core</strong> ($n_{\\text{core}}$) surrounded by a lower-index <strong>cladding</strong> ($n_{\\text{clad}} &lt; n_{\\text{core}}$) guides light via repeated lossless TIR along curved paths over kilometres with minimal attenuation.</p>
</div>

${renderCh9DiagramHtml('fig_9_5_tir_prisms_optical_fibre')}`,
  },

  {
    id: 'xii-9-der-4',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'SPHERICAL SURFACES & LENSES',
    title: '9.5 Refraction at Spherical Surfaces & by Lenses',
    sourceBadge: 'NCERT §9.5',
    pyqTag: 'CBSE 5M • Eq. (9.8)–(9.13) • Figs. 9.6–9.8',
    content: `<div id="ch9-lenses" class="scroll-mt-32 c11-notes-lines">
<h3>9.5.1 Refraction at a Spherical Surface</h3>
<p>Consider a convex spherical refracting surface separating medium $1$ (index $n_1$) from denser medium $2$ ($n_2 &gt; n_1$), with pole $P$ and centre of curvature $C$ (radius $R$).</p>
<p>A paraxial ray from point object $O$ strikes the surface at $M$, refracts through angle $r$, and meets the principal axis at real image $I$. Drop perpendicular $MN$ onto the axis ($N \\approx P$).</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-spherical-refraction">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Refraction at a Convex Spherical Surface</span>
</div>
<p>For small paraxial angles (\\tan\\theta \\approx \\theta$), right triangles $\\triangle NOM$, $\\triangle NCM$, and $\\triangle NIM$ give:</p>

$$\\tan\\angle NOM = \\frac{MN}{OM}, \\qquad \\tan\\angle NCM = \\frac{MN}{MC}, \\qquad \\tan\\angle NIM = \\frac{MN}{MI}$$

<p>By the exterior-angle theorem in $\\triangle MOC$ and $\\triangle MIC$:</p>

$$\\begin{aligned}
i &= \\angle NOM + \\angle NCM = \\frac{MN}{OM} + \\frac{MN}{MC} \\\\[6pt]
\\angle NCM &= r + \\angle NIM \\implies r = \\frac{MN}{MC} - \\frac{MN}{MI}
\\end{aligned}$$

<p>Applying Snell's law for small angles ($n_1 \\sin i = n_2 \\sin r \\implies n_1 i \\approx n_2 r$) and cancelling $MN$:</p>

$$\\begin{aligned}
n_1\\left(\\frac{1}{OM} + \\frac{1}{MC}\\right) &= n_2\\left(\\frac{1}{MC} - \\frac{1}{MI}\\right) \\\\[6pt]
\\frac{n_1}{OM} + \\frac{n_2}{MI} &= \\frac{n_2 - n_1}{MC}
\\end{aligned}$$

<p>Substituting New Cartesian signs ($OM = -u$, $MI = +v$, $MC = +R$) yields the universal formula (valid for convex or concave surfaces, real or virtual images):</p>

$$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.8)">(9.8)</span>
</div>
<div class="flux-key-eq-meta">Refraction at a Spherical Surface &middot; SI Unit of $u, v, R$: m (or cm consistently)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$n_1$</dt><dd class="flux-where-desc">Index of medium containing the incident ray <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$n_2$</dt><dd class="flux-where-desc">Index of medium containing the refracted ray <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$u,\\ v$</dt><dd class="flux-where-desc">Signed object and image distances from pole $P$ <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$R$</dt><dd class="flux-where-desc">Signed radius of curvature of spherical surface <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

${renderCh9DiagramHtml('fig_9_6_convex_spherical_refraction')}

<div class="c11-notes-lines">
<h3>9.5.2 Lens Maker's Formula &amp; Thin Lens Equation</h3>
<p>Consider a thin double-convex lens (index $n_2$) in a surrounding medium ($n_1$), bounded by spherical faces $ABC$ (radius $R_1$) and $ADC$ (radius $R_2$).</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-lens-makers">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Explicit Two-Step Lens Maker's Proof</span>
</div>
<p><strong>First surface $ABC$ ($n_1 \\to n_2$):</strong> Without face $ADC$, point object $O$ at distance $u$ forms an intermediate image $I_1$ at distance $v_1$:</p>

$$\\frac{n_2}{v_1} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R_1} \\qquad \\text{(i)}$$

<p><strong>Second surface $ADC$ ($n_2 \\to n_1$):</strong> Image $I_1$ acts as a <strong>virtual object</strong> to form final real image $I$ at distance $v$. Because the lens is thin, $DI_1 \\approx BI_1 = v_1$:</p>

$$\\frac{n_1}{v} - \\frac{n_2}{v_1} = \\frac{n_1 - n_2}{R_2} = -\\frac{n_2 - n_1}{R_2} \\qquad \\text{(ii)}$$

<p>Adding equations (i) and (ii) eliminates $v_1$:</p>

$$\\begin{aligned}
\\frac{n_1}{v} - \\frac{n_1}{u} &= (n_2 - n_1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) \\\\[6pt]
\\frac{1}{v} - \\frac{1}{u} &= \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)
\\end{aligned}$$

<p>Setting $u \\to \\infty$ ($v = f$) and writing relative refractive index $n_{21} = n_2 / n_1$ yields the <strong>Lens Maker's Formula</strong> and <strong>Thin Lens Equation</strong>:</p>

$$\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.9)">(9.9)</span>
</div>
<div class="flux-key-eq-meta">Lens Maker's Formula &middot; Equiconvex ($R_1 = +R,\ R_2 = -R$): $1/f = 2(n_{21}-1)/R$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$n_{21} = n_2 / n_1$</dt><dd class="flux-where-desc">Lens index relative to surrounding medium <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$R_1,\\ R_2$</dt><dd class="flux-where-desc">Radii of curvature of first &amp; second surfaces <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.10)">(9.10)</span>
</div>
<div class="flux-key-eq-meta">Thin Lens Equation &middot; Converging lens: $f &gt; 0$ &middot; Diverging lens: $f &lt; 0$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$u,\\ v$</dt><dd class="flux-where-desc">Signed object &amp; image distances from optical centre <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$f$</dt><dd class="flux-where-desc">Focal length of the thin lens <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$m = \\frac{h'}{h} = \\frac{v}{u} = \\frac{f}{f + u} = \\frac{f - v}{f}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.11)">(9.11)</span>
</div>
<div class="flux-key-eq-meta">Thin Lens Linear Magnification &middot; Opposite sign to mirrors ($+v/u$)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$m &lt; 0$</dt><dd class="flux-where-desc">Real &amp; inverted image <span class="flux-where-unit">(opposite side)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m &gt; 0$</dt><dd class="flux-where-desc">Virtual &amp; erect image <span class="flux-where-unit">(same side)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">High-Yield Board Insight &bull; Glass Lens Immersed in a Liquid ($n_1$)</div>
<p><strong>If $n_1 &lt; n_2$ (e.g., water $1.33$):</strong> $(n_{21} - 1)$ decreases, so focal length <strong>increases</strong> (~$4\\times$ larger for glass in water). &nbsp;&bull;&nbsp; <strong>If $n_1 = n_2$:</strong> $f = \\infty$ (lens becomes <strong>invisible</strong>, acting as a plane sheet). &nbsp;&bull;&nbsp; <strong>If $n_1 &gt; n_2$ (e.g., CS$_2$ $1.63$):</strong> $(n_{21} - 1) &lt; 0$, so a <strong>convex lens acts as diverging</strong> (and vice versa).</p>
</div>

${renderCh9DiagramHtml('fig_9_7_lens_makers_two_step')}

<div class="c11-notes-lines">
<h3>9.5.3 Power of a Lens ($P$)</h3>
<p><strong>Physical Meaning:</strong> Measures how strongly a lens converges or diverges light—defined as the tangent of deviation angle $\\delta$ of a parallel ray hitting at unit distance ($h = 1\\text{ m}$) from the optical centre (\\tan\\delta = h/f \\implies \\delta \\approx 1/f$).</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$P = \\frac{1}{f\\text{ (in m)}} = \\frac{100}{f\\text{ (in cm)}}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.12)">(9.12)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: dioptre (D = m⁻¹) &middot; Dimensions: $[L^{-1}]$ &middot; Convex $P &gt; 0$ &middot; Concave $P &lt; 0$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$P$</dt><dd class="flux-where-desc">Optical power of the lens <span class="flux-where-unit">(dioptre, D)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$f$</dt><dd class="flux-where-desc">Signed focal length of the lens <span class="flux-where-unit">(m or cm)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>9.5.4 Combination of Thin Lenses in Contact</h3>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-lens-combo">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Equivalent Focal Length &amp; Power of Lenses in Contact</span>
</div>
<p>Place two thin lenses $A$ ($f_1$) and $B$ ($f_2$) coaxially in close contact. Lens $A$ maps object $O$ ($u$) to intermediate image $I_1$ ($v_1$), which serves as a virtual object for lens $B$ forming final image $I$ ($v$):</p>

$$\\begin{aligned}
\\text{For lens } A: \\qquad \\frac{1}{v_1} - \\frac{1}{u} &= \\frac{1}{f_1} \\\\[6pt]
\\text{For lens } B: \\qquad \\frac{1}{v} - \\frac{1}{v_1} &= \\frac{1}{f_2}
\\end{aligned}$$

<p>Adding both equations eliminates $v_1$ and gives the equivalent single-lens focal length $f$:</p>

$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f_1} + \\frac{1}{f_2} \\implies \\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2} + \\dots, \\qquad P = P_1 + P_2 + \\dots, \\qquad m = m_1 \\times m_2 \\times \\dots$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.13)">(9.13)</span>
</div>
<div class="flux-key-eq-meta">Thin Lenses in Contact &middot; Powers add algebraically with signs &middot; Magnifications multiply</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$P_1,\\ P_2$</dt><dd class="flux-where-desc">Signed optical powers of lenses in contact <span class="flux-where-unit">(D)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m_1,\\ m_2$</dt><dd class="flux-where-desc">Individual linear magnifications (used to reduce aberrations) <span class="flux-where-unit">(dimensionless)</span></dd></div>
</dl>
</div>
</div>

${renderCh9DiagramHtml('fig_9_8_thin_lenses_in_contact')}`,
  },

  {
    id: 'xii-9-der-6',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'PRISM FORMULA & DEVIATION',
    title: '9.6 Refraction Through a Prism',
    sourceBadge: 'NCERT §9.6',
    pyqTag: 'CBSE 5M • Eq. (9.14)–(9.16) • Fig. 9.9',
    content: `<div id="ch9-prism" class="scroll-mt-32 c11-notes-lines">
<p>A monochromatic ray $PQ$ enters face $AB$ of triangular glass prism $ABC$ (apex angle $A$, index $n_{21}$) at angle $i$, refracts along $QR$ ($r_1, r_2$), and emerges along $RS$ at angle $e$.</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-prism-deviation">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Geometry &amp; Angle of Deviation ($\\delta$)</span>
</div>
<p>In cyclic quadrilateral $AQNR$, normals make $\\angle AQN = \\angle ARN = 90^\\circ$, so opposite angles sum to $180^\\circ$:</p>

$$\\angle A + \\angle QNR = 180^\\circ \\qquad \\text{(i)}$$

<p>In triangle $\\triangle QNR$, the three interior angles also sum to $180^\\circ$:</p>

$$r_1 + r_2 + \\angle QNR = 180^\\circ \\qquad \\text{(ii)}$$

<p>Comparing (i) and (ii) gives $r_1 + r_2 = A$, while the exterior angle of $\\triangle MQR$ gives total <strong>angle of deviation ($\\delta$)</strong>:</p>

$$\\begin{aligned}
r_1 + r_2 &= A \\\\[6pt]
\\delta &= (i - r_1) + (e - r_2) = i + e - (r_1 + r_2) \\\\[6pt]
\\delta &= i + e - A
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$r_1 + r_2 = A, \\qquad \\delta = i + e - A$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.14)">(9.14)</span>
</div>
<div class="flux-key-eq-meta">General Prism Relations &middot; Valid for any monochromatic ray &amp; prism angle</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$A$</dt><dd class="flux-where-desc">Refracting (apex) angle of the prism <span class="flux-where-unit">(deg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$i,\\ e$</dt><dd class="flux-where-desc">Angles of incidence and emergence <span class="flux-where-unit">(deg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$r_1,\\ r_2$</dt><dd class="flux-where-desc">Internal refraction &amp; incidence angles <span class="flux-where-unit">(deg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\delta$</dt><dd class="flux-where-desc">Total angular deviation between $PQ$ and $RS$ <span class="flux-where-unit">(deg)</span></dd></div>
</dl>
</div>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch9-prism-formula">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Minimum Deviation ($D_m$) &amp; Exact Prism Formula</span>
</div>
<p>Plotting $\\delta$ versus $i$ produces an asymmetric U-curve: for any $\\delta &gt; D_m$, two complementary angles ($i$ and $e$) yield the exact same deviation by reversibility of light.</p>
<p>At the unique <strong>minimum deviation ($\\delta = D_m$)</strong>, symmetry gives $i = e$ and $r_1 = r_2 = r$, so internal ray $QR$ travels <strong>strictly parallel to base $BC$</strong>:</p>

$$\\begin{aligned}
2r &= A \\implies r = \\frac{A}{2} \\\\[6pt]
D_m &= 2i - A \\implies i = \\frac{A + D_m}{2}
\\end{aligned}$$

<p>Substituting $i$ and $r$ into Snell's law ($n_{21} = \\sin i / \\sin r$) yields the exact <strong>Prism Formula</strong>:</p>

$$n_{21} = \\frac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$n_{21} = \\frac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.15)">(9.15)</span>
</div>
<div class="flux-key-eq-meta">Exact Prism Refractive Index Formula &middot; Standard lab method to measure $n$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$D_m$</dt><dd class="flux-where-desc">Angle of minimum deviation (where $i = e$) <span class="flux-where-unit">(deg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$n_{21}$</dt><dd class="flux-where-desc">Prism index relative to surrounding medium <span class="flux-where-unit">(dimensionless)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Thin (Small-Angle) Prism Approximation ($A \\le 10^\\circ$):</strong> For small apex angles, $D_m$ is also small so $\\sin\\theta \\approx \\theta$:</p>

$$n_{21} \\approx \\frac{(A + D_m)/2}{A/2} = 1 + \\frac{D_m}{A} \\implies D_m = (n_{21} - 1)A$$
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$D_m = (n_{21} - 1)A$$</div>
<span class="flux-key-eq-num" aria-label="Equation (9.16)">(9.16)</span>
</div>
<div class="flux-key-eq-meta">Thin Prism Deviation &middot; Nearly constant, independent of incidence angle $i$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$A \\le 10^\\circ$</dt><dd class="flux-where-desc">Small apex angle condition in radians/degrees <span class="flux-where-unit">(same unit as $D_m$)</span></dd></div>
</dl>
</div>
</div>

${renderCh9DiagramHtml('fig_9_9_prism_and_deviation_curve')}`,
  },

  {
    id: 'xii-9-der-8',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    title:
      '9.7 Optical Instruments (Microscopes & Telescopes — Phase 3)',
    sourceBadge: 'NCERT §9.7 (Phase 3)',
    content: `[STATEMENT]
A **Compound Microscope** uses two coaxial converging lenses: an **objective** of very short focal length $f_o$ and small aperture, and an **eyepiece** of moderate focal length $f_e$ ($f_e > f_o$) and larger aperture. Its total magnifying power is $m = m_o \\times m_e$:
1. **Final Image at Near Point ($v_e = -D$):**
   $$m = \\frac{v_o}{|u_o|}\\left(1 + \\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right) \\quad \\left(\\text{Tube length } d = v_o + |u_e|\\right)$$
2. **Final Image at Infinity (Normal Adjustment, $|u_e| = f_e$):**
   $$m = \\frac{v_o}{|u_o|}\\left(\\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(\\frac{D}{f_e}\\right) \\quad \\left(\\text{Tube length } d = v_o + f_e\\right)$$
[/STATEMENT]

[DIAGRAM:COMPOUND_MICROSCOPE_RAYS]

[DERIVATION]
**1. Working & Two-Stage Image Formation (Figure 9.8):**
- **Objective Lens ($O$):** The tiny object $AB$ (height $h$) is placed just outside the principal focus $F_o$ of the objective ($|u_o| \\gtrsim f_o$). The objective forms a **real, inverted, and magnified intermediate image $A'B'$** (height $h'$) at distance $v_o$ on the other side.
- **Eyepiece Lens ($E$):** The separation between the lenses is adjusted so that $A'B'$ falls inside the focal point $F_e$ of the eyepiece ($|u_e| \\le f_e$). The eyepiece acts as a simple magnifier and produces a **final virtual, enlarged, inverted image $A''B''$** at the near point $D$ (or at infinity).

---

**2. Derivation of Total Magnifying Power ($m = m_o \\times m_e$):**
1. **Linear Magnification of the Objective ($m_o$):**
   $$m_o = \\frac{h'}{h} = \\frac{v_o}{|u_o|}$$
   *(In the standard textbook approximation where $AB$ is very close to $F_o$ so $|u_o| \\approx f_o$, and $A'B'$ is formed close to the eyepiece so $v_o \\approx L$, the mechanical tube length between the second focal point of the objective and the first focal point of the eyepiece, we write $m_o \\approx \\frac{L}{f_o}$).*

2. **Angular Magnification of the Eyepiece ($m_e$):**
   Since the eyepiece functions as a simple microscope viewing $A'B'$:
   - **Case I — Final Image at Near Point ($v_e = -D = -25\\text{ cm}$):**
     $$m_e = 1 + \\frac{D}{f_e} \\implies m = m_o \\times m_e = \\frac{v_o}{|u_o|}\\left(1 + \\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$$
     and the separation between objective and eyepiece is $d = v_o + |u_e|$ where $|u_e| = \\frac{D f_e}{D + f_e}$.
   - **Case II — Final Image at Infinity ($v_e = \\infty$, Normal Adjustment):**
     $$m_e = \\frac{D}{f_e} \\implies m = \\frac{v_o}{|u_o|}\\left(\\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(\\frac{D}{f_e}\\right)$$
     and the separation between the lenses is $d = v_o + f_e$.
[/DERIVATION]

[RESULT]
$$m_{D} = \\frac{v_o}{|u_o|}\\left(1 + \\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right), \\qquad m_{\\infty} = \\frac{v_o}{|u_o|}\\left(\\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(\\frac{D}{f_e}\\right)$$
[/RESULT]

[TIP]
**Why Both $f_o$ and $f_e$ Must Be Small in a Compound Microscope:** Since $m \\approx \\frac{L D}{f_o f_e}$ is inversely proportional to the product $f_o f_e$, achieving high angular magnification ($m \\sim 100\\text{–}1000$) requires **both** the objective and the eyepiece to have short focal lengths (with $f_o < f_e$).
[/TIP]`,
  },

  {
    id: 'xii-9-not-fs',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'derivations',
    blockType: 'formula',
    blockLabel: 'FORMULA SHEET',
    title: 'Formula Sheet: Complete Ch 9 Symbols, Formulas & Sign Conventions',
    sourceBadge: 'Master Sheet (Phase 1)',
    pyqTag: 'Equations (9.1)–(9.7) • Expanded in Phases 2–3',
    content: `<div id="ch9-formula-sheet" class="scroll-mt-32 c11-notes-lines">
<p>Quick revision sheet for Class XII Chapter 9 (<em>Ray Optics and Optical Instruments</em>) covering all <strong>Phase 1 equations (9.1)–(9.7)</strong> and sign conventions. Thin lenses, prism &amp; optical instruments join in Phases 2–3.</p>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Eq.</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Concept / Law</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key Note / Sign</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-mono">(9.1)</td><td class="px-3 py-2 font-semibold">Focal Length</td><td class="px-3 py-2">$f = R/2$</td><td class="px-3 py-2">Concave $f &lt; 0$; Convex $f &gt; 0$</td></tr>
<tr><td class="px-3 py-2 font-mono">(9.2)</td><td class="px-3 py-2 font-semibold">Mirror Equation</td><td class="px-3 py-2">$1/v + 1/u = 1/f$</td><td class="px-3 py-2">Distances measured from pole $P$</td></tr>
<tr><td class="px-3 py-2 font-mono">(9.3)</td><td class="px-3 py-2 font-semibold">Mirror Magnification</td><td class="px-3 py-2">$m = h'/h = -v/u = f/(f-u)$</td><td class="px-3 py-2">$m &lt; 0$ real; $m &gt; 0$ virtual</td></tr>
<tr><td class="px-3 py-2 font-mono">(9.4)</td><td class="px-3 py-2 font-semibold">Snell's Law</td><td class="px-3 py-2">$\\sin i / \\sin r = n_{21} = n_2/n_1 = v_1/v_2$</td><td class="px-3 py-2">Frequency $\\nu$ stays constant</td></tr>
<tr><td class="px-3 py-2 font-mono">(9.5)</td><td class="px-3 py-2 font-semibold">Slab Lateral Shift</td><td class="px-3 py-2">$d = t\\sin(i-r)/\\cos r$</td><td class="px-3 py-2">Emergent ray parallel ($e = i$)</td></tr>
<tr><td class="px-3 py-2 font-mono">(9.6)</td><td class="px-3 py-2 font-semibold">Apparent Depth</td><td class="px-3 py-2">$h_2 = h_1/n,\\ \\Delta h = h_1(1-1/n)$</td><td class="px-3 py-2">Near-normal viewing from air</td></tr>
<tr><td class="px-3 py-2 font-mono">(9.7)</td><td class="px-3 py-2 font-semibold">Critical Angle (TIR)</td><td class="px-3 py-2">$\\sin i_c = n_2/n_1 = 1/n$</td><td class="px-3 py-2">Requires $n_1 &gt; n_2$ and $i &gt; i_c$</td></tr>
</tbody>
</table>
</div>`,
  },

  /* ------------------------------------------------------------------------
     2. SELECTED NCERT EXAMPLES (4 EXAMPLES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-9-ex-1',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'examples',
    title:
      'NCERT Example 9.2 & 9.4: Longitudinal Distortion in a Concave Mirror & Image Formation at u = −10 cm and −5 cm',
    sourceBadge: 'NCERT Example 9.2 & 9.4',
    content: `[STATEMENT]
**(A) Example 9.2:** A mobile phone lies along the principal axis of a concave mirror. Explain why the magnification is not uniform and why the image of the phone is distorted.
**(B) Example 9.4:** Suppose while sitting in a parked car, you notice a jogger approaching towards you in the side view mirror of $R = 2\\text{ m}$ (or for a concave mirror of radius of curvature $R = 15\\text{ cm}$, find the image position, nature, and magnification when an object is placed at (i) $10\\text{ cm}$ and (ii) $5\\text{ cm}$ in front of it).
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Example 9.2 (Non-Uniform Longitudinal Magnification):**
The linear magnification of a spherical mirror is $m = \\frac{f}{f - u}$, which depends on the **object distance $u$** from the pole.
- Because the mobile phone lies extended along the principal axis, different parts of the phone are at different distances $u$ from the mirror.
- The end located at the center of curvature $C$ ($u = -R = -2f$) is imaged at $C$ with $|m| = 1$, whereas the end closer to the focus $F$ has a smaller denominator $|f - u|$ and undergoes much larger magnification ($|m| > 1$), producing a distorted image.

---

**Part (B): Concave Mirror Numerical ($R = -15\\text{ cm} \\implies f = \\frac{R}{2} = -7.5\\text{ cm}$):**
1. **Case (i): Object at $u = -10\\text{ cm}$ (Between $F$ and $C$):**
   $$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{-7.5} - \\frac{1}{-10} = -\\frac{2}{15} + \\frac{1}{10} = \\frac{-4 + 3}{30} = -\\frac{1}{30} \\implies v = -30\\text{ cm}$$
   $$m = -\\frac{v}{u} = -\\left(\\frac{-30}{-10}\\right) = -3$$
   The image is **real, inverted, and magnified 3 times**, formed $30\\text{ cm}$ in front of the mirror.

2. **Case (ii): Object at $u = -5\\text{ cm}$ (Between $P$ and $F$):**
   $$\\frac{1}{v} = \\frac{1}{-7.5} - \\frac{1}{-5} = -\\frac{2}{15} + \\frac{1}{5} = \\frac{-2 + 3}{15} = +\\frac{1}{15} \\implies v = +15\\text{ cm}$$
   $$m = -\\frac{v}{u} = -\\left(\\frac{+15}{-5}\\right) = +3$$
   The image is **virtual, erect, and magnified 3 times**, formed $15\\text{ cm}$ behind the mirror.
[/DERIVATION]

[RESULT]
$$\\text{(i) At } u = -10\\text{ cm}:\\; v = -30\\text{ cm}, \\; m = -3 \\text{ (Real)}; \\qquad \\text{(ii) At } u = -5\\text{ cm}:\\; v = +15\\text{ cm}, \\; m = +3 \\text{ (Virtual)}$$
[/RESULT]`,
  },

  {
    id: 'xii-9-ex-2',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'examples',
    title:
      'NCERT Example 9.6: Refraction at a Convex Spherical Glass Surface (n = 1.5, R = 20 cm)',
    sourceBadge: 'NCERT Example 9.6',
    content: `[STATEMENT]
Light from a point source in air falls on a spherical glass surface ($n = 1.5$ and radius of curvature $= 20\\text{ cm}$). The distance of the light source from the glass surface is $100\\text{ cm}$. At what position the image is formed?
[/STATEMENT]

[DERIVATION]
**Given Data (With New Cartesian Sign Convention):**
- Refractive index of first medium (air), $n_1 = 1.0$
- Refractive index of second medium (glass), $n_2 = 1.5$
- Object distance (in front of convex surface), $u = -100\\text{ cm}$
- Radius of curvature of convex spherical surface, $R = +20\\text{ cm}$

**Step-by-Step Solution:**
1. **Spherical Surface Refraction Formula:**
   $$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$$
2. **Substituting the Given Values:**
   $$\\frac{1.5}{v} - \\frac{1.0}{-100} = \\frac{1.5 - 1.0}{+20}$$
   $$\\frac{1.5}{v} + \\frac{1}{100} = \\frac{0.5}{20} = \\frac{1}{40}$$
3. **Solving for Image Distance $v$:**
   $$\\frac{1.5}{v} = \\frac{1}{40} - \\frac{1}{100} = \\frac{5 - 2}{200} = \\frac{3}{200}$$
   $$v = \\frac{1.5 \\times 200}{3} = +100\\text{ cm}$$
Since $v = +100\\text{ cm} > 0$, a **real image** is formed inside the glass medium at a distance of $100\\text{ cm}$ from the vertex in the direction of incident light.
[/DERIVATION]

[RESULT]
$$v = +100\\text{ cm} \\quad (\\text{inside the glass medium in the direction of incident light})$$
[/RESULT]`,
  },

  {
    id: 'xii-9-ex-3',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'examples',
    title:
      'NCERT Example 9.7: Magician’s Disappearing Glass Lens (n = 1.47) in a Liquid Trough',
    sourceBadge: 'NCERT Example 9.7',
    content: `[STATEMENT]
A magician during a show makes a glass lens with $n = 1.47$ disappear in a trough of liquid. What is the refractive index of the liquid? Could the liquid be water?
[/STATEMENT]

[DERIVATION]
**1. Condition for a Lens to Become Invisible in a Surrounding Liquid:**
By the Lens Maker’s Formula for a lens of refractive index $n_2 = n_g = 1.47$ immersed in a liquid of refractive index $n_1 = n_L$:
$$\\frac{1}{f} = \\left(\\frac{n_g}{n_L} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
For the glass lens to disappear (i.e., cause zero refraction/deviation of light rays passing through it, acting like a plane sheet of liquid with $P = 0$ and $f = \\infty$):
$$\\frac{1}{f} = 0 \\implies \\frac{n_g}{n_L} - 1 = 0 \\implies n_L = n_g = 1.47$$

**2. Identification of the Liquid:**
- Can the liquid be water? **No**, because the refractive index of water is $n_{\\text{water}} = 1.33 \\neq 1.47$.
- The liquid is **glycerine** (or turpentine oil), which has a refractive index $n_L = 1.47$ matching crown glass.
[/DERIVATION]

[RESULT]
$$n_{\\text{liquid}} = 1.47 \\quad (\\text{No, it cannot be water; the liquid is glycerine, } f = \\infty)$$
[/RESULT]`,
  },

  {
    id: 'xii-9-ex-4',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'examples',
    title:
      'NCERT Example 9.9: Image Formation by a System of Three Spaced Lenses (f₁ = +10 cm, f₂ = −10 cm, f₃ = +30 cm)',
    sourceBadge: 'NCERT Example 9.9',
    content: `[STATEMENT]
Find the position of the image formed by the lens combination given by three coaxial thin lenses of focal lengths $f_1 = +10\\text{ cm}$, $f_2 = -10\\text{ cm}$, and $f_3 = +30\\text{ cm}$, separated by distances $d_{12} = 5\\text{ cm}$ (between $L_1$ and $L_2$) and $d_{23} = 10\\text{ cm}$ (between $L_2$ and $L_3$), when an object is placed $30\\text{ cm}$ in front of the first convex lens $L_1$. Also find the position if all three lenses are placed in direct contact.
[/STATEMENT]

[DERIVATION]
**Case A: Spaced Lens Combination ($d_{12} = 5\\text{ cm}$, $d_{23} = 10\\text{ cm}$, $u_1 = -30\\text{ cm}$):**
1. **Refraction at First Lens $L_1$ ($f_1 = +10\\text{ cm}, u_1 = -30\\text{ cm}$):**
   $$\\frac{1}{v_1} - \\frac{1}{-30} = \\frac{1}{10} \\implies \\frac{1}{v_1} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30} = \\frac{1}{15} \\implies v_1 = +15\\text{ cm}$$
   Thus, $L_1$ forms a real image $I_1$ at $15\\text{ cm}$ to its right.

2. **Refraction at Second Lens $L_2$ ($f_2 = -10\\text{ cm}$, located $5\\text{ cm}$ to the right of $L_1$):**
   The image $I_1$ lies $15 - 5 = 10\\text{ cm}$ to the right of $L_2$, acting as a virtual object at $u_2 = +10\\text{ cm}$:
   $$\\frac{1}{v_2} - \\frac{1}{+10} = \\frac{1}{-10} \\implies \\frac{1}{v_2} = -\\frac{1}{10} + \\frac{1}{10} = 0 \\implies v_2 = \\infty$$
   Thus, the rays emerge **parallel to the principal axis** from the concave lens $L_2$.

3. **Refraction at Third Lens $L_3$ ($f_3 = +30\\text{ cm}$, $u_3 = \\infty$):**
   Parallel rays incident on $L_3$ ($u_3 = \\infty$) converge at its second principal focus:
   $$\\frac{1}{v_3} - \\frac{1}{\\infty} = \\frac{1}{+30} \\implies v_3 = +30\\text{ cm} \\quad (\\text{to the right of } L_3)$$

---

**Case B: If All Three Lenses Are Placed in Contact:**
$$\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} + \\frac{1}{f_3} = \\frac{1}{10} + \\frac{1}{-10} + \\frac{1}{30} = \\frac{1}{30} \\implies f_{\\text{eq}} = +30\\text{ cm}$$
For $u = -30\\text{ cm}$ (object at the focus of the equivalent lens), $\\frac{1}{v} = \\frac{1}{30} + \\frac{1}{-30} = 0 \\implies v = \\infty$.
[/DERIVATION]

[RESULT]
$$\\text{Spaced Lenses: } v_3 = +30\\text{ cm to the right of } L_3; \\qquad \\text{In Contact: } f_{\\text{eq}} = +30\\text{ cm}, \\; v = \\infty$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-9-exc-1',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'exercises',
    title:
      'NCERT Exercise 9.3 & 9.5: Apparent Depth of a Tank & Circle of Illuminance of an Underwater Bulb',
    sourceBadge: 'NCERT Exercise 9.3 & 9.5',
    content: `[STATEMENT]
**(A) Exercise 9.3:** A tank is filled with water to a height of $12.5\\text{ cm}$. The apparent depth of a needle lying at the bottom of the tank is measured by a microscope to be $9.4\\text{ cm}$. What is the refractive index of water? If water is replaced by a liquid of refractive index $1.63$ up to the same height, by what distance would the microscope have to be moved to focus on the needle again?

**(B) Exercise 9.5:** A small bulb is placed at the bottom of a tank containing water to a depth of $80\\text{ cm}$. What is the area of the surface of water through which light from the bulb can emerge out? Refractive index of water is $1.33$. (Consider the bulb to be a point source).
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 9.3 ($h_{\\text{real}} = 12.5\\text{ cm}$, $h_{\\text{app, 1}} = 9.4\\text{ cm}$, $n_2 = 1.63$):**
1. **Refractive Index of Water ($n_w$):**
   $$n_w = \\frac{\\text{Real depth}}{\\text{Apparent depth}} = \\frac{12.5\\text{ cm}}{9.4\\text{ cm}} \\approx 1.33$$
2. **New Apparent Depth When Replaced by Liquid of $n_2 = 1.63$:**
   $$h_{\\text{app, 2}} = \\frac{12.5\\text{ cm}}{1.63} \\approx 7.67\\text{ cm}$$
3. **Distance Through Which Microscope Must Be Moved:**
   $$\\Delta y = 9.4\\text{ cm} - 7.67\\text{ cm} = 1.73\\text{ cm} \\quad (\\text{downwards})$$

---

**Part (B): NCERT Exercise 9.5 ($h = 80\\text{ cm} = 0.80\\text{ m}$, $n = 1.33 = \\frac{4}{3}$):**
1. **Critical Angle ($i_c$) for Water–Air Interface:**
   Light emerges into air only inside a cone of semi-vertical angle equal to the critical angle $i_c$, where $\\sin i_c = \\frac{1}{n}$. Beyond $i_c$, light undergoes Total Internal Reflection.
   $$\\tan i_c = \\frac{\\sin i_c}{\\sqrt{1 - \\sin^2 i_c}} = \\frac{1/n}{\\sqrt{1 - 1/n^2}} = \\frac{1}{\\sqrt{n^2 - 1}}$$
2. **Radius ($R$) and Area ($A$) of the Circular Patch (Snell’s Window):**
   $$R = h\\tan i_c = \\frac{h}{\\sqrt{n^2 - 1}} = \\frac{0.80\\text{ m}}{\\sqrt{(1.33)^2 - 1}} = \\frac{0.80}{\\sqrt{0.7689}} \\approx 0.912\\text{ m}$$
   $$A = \\pi R^2 = \\frac{\\pi h^2}{n^2 - 1} = 3.1416 \\times (0.912)^2 \\approx 2.61\\text{ m}^2$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } n_w = 1.33, \\quad \\Delta y = 1.73\\text{ cm}; \\qquad \\text{(B) } R = 0.912\\text{ m}, \\quad \\text{Area } A = 2.61\\text{ m}^2$$
[/RESULT]`,
  },

  {
    id: 'xii-9-exc-2',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'exercises',
    title:
      'NCERT Exercise 9.6 & 9.7: Prism Immersed in Water & Radius of Curvature of a Equiconvex Lens',
    sourceBadge: 'NCERT Exercise 9.6 & 9.7',
    content: `[STATEMENT]
**(A) Exercise 9.6:** A prism is made of glass of unknown refractive index. A parallel beam of light is incident on a face of the prism. The angle of minimum deviation is measured to be $40^\\circ$. What is the refractive index of the material of the prism? The refracting angle of the prism is $60^\\circ$. If the prism is placed in water (refractive index $1.33$), predict the new angle of minimum deviation of a parallel beam of light.

**(B) Exercise 9.7:** Double-convex lenses are to be manufactured from a glass of refractive index $1.55$, with both faces of the same radius of curvature. What is the radius of curvature required if the focal length is to be $20\\text{ cm}$?
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 9.6 ($A = 60^\\circ$, $D_m = 40^\\circ$, $n_w = 1.33$):**
1. **Refractive Index of the Prism Glass ($n_g$):**
   $$n_g = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} = \\frac{\\sin\\left(\\frac{60^\\circ + 40^\\circ}{2}\\right)}{\\sin\\left(\\frac{60^\\circ}{2}\\right)} = \\frac{\\sin 50^\\circ}{\\sin 30^\\circ} = \\frac{0.7660}{0.5000} = 1.532$$
2. **New Angle of Minimum Deviation ($D_m'$) When Immersed in Water ($n_w = 1.33$):**
   Relative refractive index of glass with respect to water is $n_{gw} = \\frac{n_g}{n_w} = \\frac{1.532}{1.33} = 1.152$.
   $$\\frac{n_g}{n_w} = \\frac{\\sin\\left(\\frac{A + D_m'}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} \\implies \\sin\\left(\\frac{60^\\circ + D_m'}{2}\\right) = 1.152 \\times \\sin 30^\\circ = 0.5759$$
   $$\\frac{60^\\circ + D_m'}{2} = \\sin^{-1}(0.5759) = 35.16^\\circ \\implies 60^\\circ + D_m' = 70.32^\\circ \\implies D_m' = 10.3^\\circ \\; (10^\\circ 20')$$

---

**Part (B): NCERT Exercise 9.7 ($n = 1.55$, $f = +20\\text{ cm}$, Equiconvex: $R_1 = +R, R_2 = -R$):**
Using the Lens Maker’s Formula:
$$\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = (1.55 - 1)\\left(\\frac{1}{R} - \\frac{1}{-R}\\right) = 0.55 \\times \\frac{2}{R} = \\frac{1.10}{R}$$
$$R = 1.10 \\times f = 1.10 \\times 20\\text{ cm} = 22.0\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } n_g = 1.532, \\quad D_m' (\\text{in water}) = 10.3^\\circ; \\qquad \\text{(B) } R = 22.0\\text{ cm}$$
[/RESULT]`,
  },

  {
    id: 'xii-9-exc-3',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'exercises',
    title:
      'NCERT Exercise 9.11: Complete Compound Microscope Calculation (f_o = 2.0 cm, f_e = 6.25 cm, d = 15 cm)',
    sourceBadge: 'NCERT Exercise 9.11',
    content: `[STATEMENT]
A compound microscope consists of an objective lens of focal length $2.0\\text{ cm}$ and an eyepiece of focal length $6.25\\text{ cm}$ separated by a distance of $15\\text{ cm}$. How far from the objective should an object be placed in order to obtain the final image (a) at the least distance of distinct vision ($25\\text{ cm}$), and (b) at Infinity? What is the magnifying power of the microscope in each case?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Focal length of objective, $f_o = +2.0\\text{ cm}$
- Focal length of eyepiece, $f_e = +6.25\\text{ cm}$
- Separation between objective and eyepiece, $d = v_o + |u_e| = 15\\text{ cm}$

---

**Part (a): Final Image at Least Distance of Distinct Vision ($v_e = -D = -25\\text{ cm}$):**
1. **Object Distance for Eyepiece ($u_e$):**
   $$\\frac{1}{v_e} - \\frac{1}{u_e} = \\frac{1}{f_e} \\implies \\frac{1}{u_e} = \\frac{1}{-25} - \\frac{1}{6.25} = \\frac{-1 - 4}{25} = -\\frac{5}{25} = -\\frac{1}{5} \\implies u_e = -5.0\\text{ cm}$$
2. **Image Distance ($v_o$) and Object Distance ($u_o$) for Objective:**
   Since $d = v_o + |u_e| = 15\\text{ cm}$:
   $$v_o = 15\\text{ cm} - 5.0\\text{ cm} = +10.0\\text{ cm}$$
   Applying the lens equation to the objective:
   $$\\frac{1}{u_o} = \\frac{1}{v_o} - \\frac{1}{f_o} = \\frac{1}{10} - \\frac{1}{2.0} = \\frac{1 - 5}{10} = -\\frac{4}{10} \\implies u_o = -2.5\\text{ cm}$$
3. **Magnifying Power ($m_a$):**
   $$m_a = \\frac{v_o}{|u_o|}\\left(1 + \\frac{D}{f_e}\\right) = \\left(\\frac{10.0}{2.5}\\right)\\left(1 + \\frac{25}{6.25}\\right) = 4 \\times (1 + 4) = 20$$

---

**Part (b): Final Image at Infinity ($v_e = \\infty \\implies |u_e| = f_e = 6.25\\text{ cm}$):**
1. **Image Distance ($v_o$) and Object Distance ($u_o$) for Objective:**
   $$v_o = d - f_e = 15\\text{ cm} - 6.25\\text{ cm} = +8.75\\text{ cm}$$
   $$\\frac{1}{u_o} = \\frac{1}{v_o} - \\frac{1}{f_o} = \\frac{1}{8.75} - \\frac{1}{2.0} = \\frac{2.0 - 8.75}{17.5} = -\\frac{6.75}{17.5} \\implies u_o = -2.59\\text{ cm}$$
2. **Magnifying Power ($m_b$):**
   $$m_b = \\frac{v_o}{|u_o|}\\left(\\frac{D}{f_e}\\right) = \\left(\\frac{8.75}{2.59}\\right)\\left(\\frac{25}{6.25}\\right) = 3.375 \\times 4 = 13.5$$
[/DERIVATION]

[RESULT]
$$\\text{(a) At } D = 25\\text{ cm}:\\; |u_o| = 2.5\\text{ cm}, \\; m = 20; \\qquad \\text{(b) At } \\infty:\\; |u_o| = 2.59\\text{ cm}, \\; m = 13.5$$
[/RESULT]`,
  },

  {
    id: 'xii-9-exc-4',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'exercises',
    title:
      'NCERT Exercise 9.13 & 9.14: Astronomical Telescope Magnification & Diameter of the Lunar Image',
    sourceBadge: 'NCERT Exercise 9.13 & 9.14',
    content: `[STATEMENT]
**(A) Exercise 9.13:** A small telescope has an objective lens of focal length $144\\text{ cm}$ and an eyepiece of focal length $6.0\\text{ cm}$. What is the magnifying power of the telescope? What is the separation between the objective and the eyepiece?

**(B) Exercise 9.14:** (a) A giant refracting telescope at an observatory has an objective lens of focal length $15\\text{ m}$. If an eyepiece of focal length $1.0\\text{ cm}$ is used, what is the angular magnification of the telescope? (b) If this telescope is used to view the moon, what is the diameter of the image of the moon formed by the objective lens? The diameter of the moon is $3.48 \\times 10^6\\text{ m}$, and the radius of lunar orbit is $3.8 \\times 10^8\\text{ m}$.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 9.13 ($f_o = 144\\text{ cm}$, $f_e = 6.0\\text{ cm}$):**
Assuming normal adjustment (final image at infinity):
1. **Magnifying Power ($m$):**
   $$m = \\frac{f_o}{f_e} = \\frac{144\\text{ cm}}{6.0\\text{ cm}} = 24$$
2. **Separation Between Objective and Eyepiece (Tube Length $L$):**
   $$L = f_o + f_e = 144\\text{ cm} + 6.0\\text{ cm} = 150\\text{ cm} = 1.50\\text{ m}$$

---

**Part (B): NCERT Exercise 9.14 ($f_o = 15\\text{ m} = 1500\\text{ cm}$, $f_e = 1.0\\text{ cm} = 0.01\\text{ m}$):**
1. **(a) Angular Magnification ($m$):**
   $$m = \\frac{f_o}{f_e} = \\frac{1500\\text{ cm}}{1.0\\text{ cm}} = 1500$$
2. **(b) Diameter ($d_{\\text{image}}$) of the Moon’s Image Formed by the Objective Lens:**
   Let the Moon (diameter $D_M = 3.48 \\times 10^6\\text{ m}$ at distance $r_M = 3.8 \\times 10^8\\text{ m}$) subtend angle $\\alpha$ at the objective lens. The real image formed at the focal plane ($v_o = f_o = 15\\text{ m}$) subtends the same angle $\\alpha$:
   $$\\alpha = \\frac{D_M}{r_M} = \\frac{d_{\\text{image}}}{f_o} \\implies d_{\\text{image}} = f_o \\left(\\frac{D_M}{r_M}\\right)$$
   $$d_{\\text{image}} = 15\\text{ m} \\times \\left(\\frac{3.48 \\times 10^6\\text{ m}}{3.8 \\times 10^8\\text{ m}}\\right) = 0.1374\\text{ m} \\approx 13.7\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } m = 24, \\; L = 150\\text{ cm}; \\qquad \\text{(B) } m = 1500, \\; d_{\\text{image}} = 13.7\\text{ cm}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     4. REFERENCE & COMPETITIVE EDGE (2 PROBLEMS: HALLIDAY & SERWAY)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-9-comp-1',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'competitive',
    title:
      'Numerical Aperture (NA = √(n₁² − n₂²)) & Maximum Acceptance Angle of a Step-Index Optical Fibre',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    content: `[STATEMENT]
A cylindrical step-index optical fibre consists of a glass core of refractive index $n_1$ surrounded by a cladding of lower refractive index $n_2 < n_1$. A light ray is launched into the flat entry face of the fibre from an external medium of refractive index $n_0$ (for air, $n_0 = 1$) at an angle of incidence $\\theta_a$ with the fibre axis.
(a) Derive the **maximum acceptance angle $\\theta_{\\max}$** for which the refracted ray inside the core undergoes **Total Internal Reflection** at the core–cladding interface.
(b) Define the **Numerical Aperture ($\\text{NA} = n_0\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}$)** and compute $\\text{NA}$ and $\\theta_{\\max}$ in air when $n_1 = 1.50$ and $n_2 = 1.44$.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Maximum Acceptance Angle $\\theta_{\\max}$ and Numerical Aperture:**
1. **Critical Angle at the Core–Cladding Boundary:**
   Let the ray enter the flat end-face at angle $\\theta_a$, refracting into the core at angle $\\theta_r$ with the central axis, and then striking the cylindrical core–cladding wall at angle of incidence $i = 90^\\circ - \\theta_r$.
   For Total Internal Reflection at the core–cladding wall, $i$ must be at least the critical angle $i_c$:
   $$i \\ge i_c \\implies \\sin i \\ge \\sin i_c = \\frac{n_2}{n_1}$$
   Since $i = 90^\\circ - \\theta_r$, we have $\\sin i = \\cos\\theta_r$:
   $$\\cos\\theta_r \\ge \\frac{n_2}{n_1} \\implies \\sin\\theta_r = \\sqrt{1 - \\cos^2\\theta_r} \\le \\sqrt{1 - \\left(\\frac{n_2}{n_1}\\right)^2} = \\frac{\\sqrt{n_1^2 - n_2^2}}{n_1}$$

2. **Applying Snell’s Law at the Entry Face ($n_0 \\to n_1$):**
   $$n_0 \\sin\\theta_a = n_1 \\sin\\theta_r \\le n_1 \\left(\\frac{\\sqrt{n_1^2 - n_2^2}}{n_1}\\right) = \\sqrt{n_1^2 - n_2^2}$$
   Hence, the maximum launch angle $\\theta_{\\max}$ (half-angle of the acceptance cone) satisfies:
   $$\\text{Numerical Aperture (NA)} = n_0 \\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}$$
   For air ($n_0 = 1$):
   $$\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2} \\implies \\theta_{\\max} = \\sin^{-1}\\left(\\sqrt{n_1^2 - n_2^2}\\right)$$

---

**Part (b): Numerical Evaluation for $n_1 = 1.50$ and $n_2 = 1.44$ in Air ($n_0 = 1$):**
$$\\text{NA} = \\sin\\theta_{\\max} = \\sqrt{(1.50)^2 - (1.44)^2} = \\sqrt{2.2500 - 2.0736} = \\sqrt{0.1764} = 0.420$$
$$\\theta_{\\max} = \\sin^{-1}(0.420) \\approx 24.8^\\circ$$
[/DERIVATION]

[RESULT]
$$\\text{NA} = n_0\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}; \\qquad \\text{For } n_1 = 1.50, n_2 = 1.44:\\; \\text{NA} = 0.42, \\; \\theta_{\\max} = 24.8^\\circ$$
[/RESULT]`,
  },

  {
    id: 'xii-9-comp-2',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'competitive',
    title:
      'Displacement Method (Bessel’s Method) for a Convex Lens: Proof of f = (D² − d²)/(4D) & h_o = √(h₁h₂)',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    content: `[STATEMENT]
An illuminated object of height $h_o$ and a screen are held fixed at a distance $D$ apart ($D > 4f$). A converging lens of focal length $f$ is moved between the object and the screen, and sharp real images of heights $h_1$ and $h_2$ are obtained on the screen for **two conjugate positions** of the lens separated by a distance $d$.
(a) Prove that a real image can be formed on the screen only if $D \\ge 4f$, and derive the **Displacement Formula**:
$$f = \\frac{D^2 - d^2}{4D}$$
(b) Prove that the true height of the object is the geometric mean of the two image heights: $h_o = \\sqrt{h_1 h_2}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Conjugate Positions, Condition $D \\ge 4f$, and Derivation of $f = \\frac{D^2 - d^2}{4D}$:**
Let the object distance be $|u| = x$, so the image distance to the screen is $v = D - x$.
1. **Applying the Thin Lens Equation ($u = -x, v = +(D - x)$):**
   $$\\frac{1}{D - x} - \\frac{1}{-x} = \\frac{1}{f} \\implies \\frac{x + (D - x)}{x(D - x)} = \\frac{1}{f} \\implies x^2 - D x + D f = 0$$
2. **Condition for Real Roots ($D \\ge 4f$):**
   For real positions $x$ of the lens to exist, the discriminant of the quadratic equation must be non-negative:
   $$\\Delta = D^2 - 4 D f \\ge 0 \\implies D \\ge 4f$$
   Thus, the **minimum distance between an object and its real image formed by a convex lens is $4f$**.
3. **Two Conjugate Lens Positions ($x_1$ and $x_2$) and Lens Shift $d = x_2 - x_1$:**
   The two roots of $x^2 - D x + D f = 0$ are:
   $$x_1 = \\frac{D - \\sqrt{D^2 - 4Df}}{2}, \\qquad x_2 = \\frac{D + \\sqrt{D^2 - 4Df}}{2}$$
   Notice that $x_1 + x_2 = D$ (interchanging $u$ and $v$), and the distance $d$ through which the lens is displaced between the two sharp focus positions is:
   $$d = x_2 - x_1 = \\sqrt{D^2 - 4Df} \\implies d^2 = D^2 - 4Df \\implies f = \\frac{D^2 - d^2}{4D}$$

---

**Part (b): Proof of $h_o = \\sqrt{h_1 h_2}$:**
- In Position 1 ($|u_1| = x_1, v_1 = x_2$): Magnification $|m_1| = \\frac{h_1}{h_o} = \\frac{x_2}{x_1}$.
- In Position 2 ($|u_2| = x_2, v_2 = x_1$): Magnification $|m_2| = \\frac{h_2}{h_o} = \\frac{x_1}{x_2}$.
Multiplying the two magnifications:
$$|m_1|\\,|m_2| = \\left(\\frac{h_1}{h_o}\\right)\\left(\\frac{h_2}{h_o}\\right) = \\left(\\frac{x_2}{x_1}\\right)\\left(\\frac{x_1}{x_2}\\right) = 1 \\implies h_o^2 = h_1 h_2 \\implies h_o = \\sqrt{h_1 h_2}$$
[/DERIVATION]

[RESULT]
$$D_{\\min} = 4f, \\qquad f = \\frac{D^2 - d^2}{4D}, \\qquad m_1 m_2 = 1 \\implies h_o = \\sqrt{h_1 h_2}$$
[/RESULT]`,
  },
];
