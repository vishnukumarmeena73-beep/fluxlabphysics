import { PhysicsEntry, PrebuiltDiagram } from './types';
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

export const CLASS12_CH10_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1kWaveOpticsCh10Notes?usp=sharing';

/** Draws a straight ray segment with a crisp mid-ray arrowhead. */
const sciRay10 = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  opts: { width?: number; dash?: string; arrowPos?: number } = {}
) => {
  const w = opts.width ?? 2;
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
  const t = opts.arrowPos ?? 0.55;
  const ax = x1 + (x2 - x1) * t;
  const ay = y1 + (y2 - y1) * t;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}"${dash}/><polygon points="-4,-3.2 4.5,0 -4,3.2" fill="${color}" transform="translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(${ang.toFixed(1)})"/>`;
};

const sampleYdseCos2 = (xBase: number, yCenter: number, yHalf: number, beta: number, peakAmp: number) => {
  const steps = 110;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const y = yCenter - yHalf + (2 * yHalf * i) / steps;
    const phiHalf = (Math.PI * (y - yCenter)) / beta;
    const val = Math.pow(Math.cos(phiHalf), 2);
    const x = xBase + peakAmp * val;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

const sampleSinc2 = (xCenter: number, halfW: number, yBase: number, maxH: number, maxPiUnits = 2.65) => {
  const steps = 120;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const s = -1 + (2 * i) / steps;
    const u = s * maxPiUnits * Math.PI;
    const val = Math.abs(u) < 1e-4 ? 1 : Math.pow(Math.sin(u) / u, 2);
    const x = xCenter + s * halfW;
    const y = yBase - maxH * val;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

const buildSphericalWavelets = () => {
  const sx = 66;
  const sy = 180;
  const r1 = 88;
  const vt = 62;
  const angles = [-38, -19, 0, 19, 38];
  const wavelets: string[] = [];
  const dots: string[] = [];
  angles.forEach((deg) => {
    const rad = (deg * Math.PI) / 180;
    const cx = sx + r1 * Math.cos(rad);
    const cy = sy + r1 * Math.sin(rad);
    dots.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.4" fill="${SCI_PALETTE.emerald}"/>`);
    const ax0 = cx;
    const ay0 = cy - vt;
    const ax1 = cx;
    const ay1 = cy + vt;
    wavelets.push(
      `<path d="M ${ax0.toFixed(1)} ${ay0.toFixed(1)} A ${vt} ${vt} 0 0 1 ${ax1.toFixed(1)} ${ay1.toFixed(1)}" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.3" stroke-dasharray="4,3"/>`
    );
  });
  return `${wavelets.join('')}${dots.join('')}`;
};

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 10 (WAVE OPTICS)
   ========================================================================== */
export const CLASS12_CH10_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  HUYGENS_WAVEFRONTS_CONSTRUCTION: {
    caption:
      "Huygens' geometrical construction: (a) spherical wavefront F₁F₂ diverging from a point source S with secondary wavelets of radius vτ forming the new forward envelope F₁'F₂' at t = τ, and (b) plane wavefront AB advancing to A'B' along normal rays k⃗.",
    svg: sciSvg(
      'c12-ch10-huygens',
      `
      <!-- ==================== (a) SPHERICAL WAVEFRONT ==================== -->
      ${sciPanel(24, 24, 316, 312, '(a) Spherical Wavefront & Wavelets', { accent: SCI_PALETTE.blueDark, titleW: 238 })}

      <!-- Point Source S at (66, 180) -->
      ${sciDot(66, 180, SCI_PALETTE.rose, 5)}
      <text x="50" y="185" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">S</text>

      <!-- Radial Propagation Rays (Perpendicular to Both Wavefronts) -->
      ${sciRay10(66, 180, 266, 76, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.9 })}
      ${sciRay10(66, 180, 286, 180, SCI_PALETTE.blue, { width: 2, arrowPos: 0.92 })}
      ${sciRay10(66, 180, 266, 284, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.9 })}

      <!-- Primary Wavefront F1 F2 (t = 0, centered S, R1 = 88) -->
      <path d="M 122.6 111.5 A 88 88 0 0 1 122.6 248.5" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.8" stroke-linecap="round"/>
      <text x="116" y="101" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">F₁</text>
      <text x="116" y="264" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">F₂</text>

      <!-- Exact Secondary Wavelet Semicircles of Radius v*tau = 62 -->
      ${buildSphericalWavelets()}

      <!-- Forward Tangent Envelope F1' F2' (t = tau, centered S, R2 = 150) -->
      <path d="M 162.4 65.1 A 150 150 0 0 1 162.4 294.9" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="3" stroke-linecap="round"/>
      <text x="179" y="76" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}">F₁′</text>
      <text x="179" y="294" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}">F₂′</text>

      <!-- Wavelet Distance & Labels -->
      ${sciPill(185, 162, 'vτ', { color: SCI_PALETTE.emeraldDark, bg: '#ffffff', border: '#a7f3d0', w: 30, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      <text x="294" y="168" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Ray ⊥ WF</text>

      ${sciPill(102, 312, 'Primary (t = 0)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 112, h: 22, fontSize: 11.5, fontFamily: SCI_FONT_SANS })}
      ${sciPill(242, 312, 'Envelope (t = τ)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 118, h: 22, fontSize: 11.5, fontFamily: SCI_FONT_SANS })}

      <!-- ==================== (b) PLANE WAVEFRONT ==================== -->
      ${sciPanel(356, 24, 260, 312, '(b) Plane Wavefront (r → ∞)', { accent: SCI_PALETTE.ink, titleW: 206 })}

      <!-- Parallel Rays -->
      ${sciRay10(380, 122, 588, 122, SCI_PALETTE.blue, { width: 1.9, arrowPos: 0.92 })}
      ${sciRay10(380, 182, 588, 182, SCI_PALETTE.blue, { width: 2, arrowPos: 0.92 })}
      ${sciRay10(380, 242, 588, 242, SCI_PALETTE.blue, { width: 1.9, arrowPos: 0.92 })}
      <text x="596" y="187" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="start">k⃗</text>

      <!-- Plane Wavefront AB (t = 0) at x = 424 -->
      <line x1="424" y1="92" x2="424" y2="272" stroke="${SCI_PALETTE.ink}" stroke-width="3"/>
      <text x="424" y="82" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A</text>
      <text x="424" y="290" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">B</text>

      <!-- Semicircular Secondary Wavelets (radius v*tau = 88) -->
      <path d="M 424 52 A 70 70 0 0 1 424 192" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <path d="M 424 112 A 70 70 0 0 1 424 252" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <path d="M 424 172 A 70 70 0 0 1 424 312" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <circle cx="424" cy="122" r="3.4" fill="${SCI_PALETTE.emerald}"/>
      <circle cx="424" cy="182" r="3.4" fill="${SCI_PALETTE.emerald}"/>
      <circle cx="424" cy="242" r="3.4" fill="${SCI_PALETTE.emerald}"/>

      <!-- Tangent Forward Plane Wavefront A'B' at x = 494 -->
      <line x1="494" y1="92" x2="494" y2="272" stroke="${SCI_PALETTE.rose}" stroke-width="3"/>
      <text x="494" y="82" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">A′</text>
      <text x="494" y="290" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">B′</text>

      <!-- Right-Angle Markers -->
      <polyline points="424,112 434,112 434,122" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <polyline points="494,112 504,112 504,122" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>

      ${sciPill(459, 160, 'vτ', { color: SCI_PALETTE.emeraldDark, bg: '#ffffff', border: '#a7f3d0', w: 30, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  HUYGENS_REFRACTION_SNELL: {
    caption:
      "Huygens' principle applied to refraction at interface PP' separating Medium 1 (speed v₁, refractive index n₁) and Medium 2 (speed v₂ < v₁, refractive index n₂ > n₁): incident wavefront AB forms refracted wavefront CE of tangent to secondary wavelet of radius AE = v₂τ.",
    svg: sciSvg(
      'c12-ch10-refrac',
      `
      <!-- Medium 2 Denser Half Shaded -->
      <rect x="46" y="186" width="548" height="142" rx="6" fill="#dbeafe" fill-opacity="0.45" stroke="none"/>
      <line x1="46" y1="186" x2="594" y2="186" stroke="${SCI_PALETTE.ink}" stroke-width="2.5"/>
      <text x="58" y="176" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}">P</text>
      <text x="578" y="176" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}">P′</text>

      <!-- Equation & Medium Labels -->
      ${sciPill(162, 54, 'sin i / sin r = BC / AE = v₁ / v₂', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 206, h: 26, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(492, 54, 'Medium 1 (Rarer: n₁, Speed v₁)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 196, h: 25, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}
      ${sciPill(482, 308, 'Medium 2 (Denser: n₂ &gt; n₁, v₂ &lt; v₁)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 208, h: 25, fontSize: 12, fontFamily: SCI_FONT_SANS })}

      <!-- Normals at A(176, 186) and C(396, 186) -->
      <line x1="176" y1="68" x2="176" y2="302" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5,4"/>
      <text x="184" y="80" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.muted}">N₁</text>
      <line x1="396" y1="68" x2="396" y2="302" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5,4"/>
      <text x="404" y="80" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.muted}">N₂</text>

      <!-- Incident Parallel Rays (i = 42 deg, AC = 220, B = (297.5, 76.6)) -->
      ${sciRay10(92, 92.7, 176, 186, SCI_PALETTE.blue, { width: 2.3, arrowPos: 0.56 })}
      ${sciRay10(260, 35, 396, 186, SCI_PALETTE.blue, { width: 2.3, arrowPos: 0.56 })}

      <!-- Incident Plane Wavefront AB (Perpendicular to BC!) -->
      <line x1="176" y1="186" x2="297.5" y2="76.6" stroke="${SCI_PALETTE.rose}" stroke-width="3.2" stroke-linecap="round"/>
      ${sciDot(176, 186, SCI_PALETTE.ink, 4.2)}
      ${sciDot(297.5, 76.6, SCI_PALETTE.rose, 4.2)}
      ${sciDot(396, 186, SCI_PALETTE.ink, 4.2)}
      <text x="158" y="204" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A</text>
      <text x="304" y="70" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">B</text>
      <text x="408" y="176" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">C</text>

      <!-- Distance BC = v1 * tau -->
      <text x="358" y="122" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}">BC = v₁τ</text>

      <!-- Secondary Wavelet centered A(176, 186), exact radius AE = 89.2, tangent point E(212.2, 267.5) -->
      <path d="M 265.2 186 A 89.2 89.2 0 0 1 176 275.2" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.7" stroke-dasharray="5,4"/>
      <line x1="176" y1="186" x2="212.2" y2="267.5" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4"/>
      <line x1="212.2" y1="267.5" x2="396" y2="186" stroke="${SCI_PALETTE.emerald}" stroke-width="3.2" stroke-linecap="round"/>
      ${sciDot(212.2, 267.5, SCI_PALETTE.emerald, 4.4)}
      <text x="198" y="286" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">E</text>

      <!-- Refracted Rays strictly parallel to AE -->
      ${sciRay10(176, 186, 232, 312.2, SCI_PALETTE.emerald, { width: 2.2, arrowPos: 0.72 })}
      ${sciRay10(396, 186, 452, 312.2, SCI_PALETTE.emerald, { width: 2.2, arrowPos: 0.56 })}

      <text x="142" y="246" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">AE = v₂τ</text>

      <!-- Angle Arcs i and r -->
      <path d="M 176 146 A 40 40 0 0 0 149 156" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <text x="154" y="138" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">i</text>

      <path d="M 212 186 A 36 36 0 0 0 202.8 162" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/>
      <text x="219" y="175" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">i</text>

      <path d="M 176 226 A 40 40 0 0 0 192.2 222.5" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="184" y="240" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">r</text>

      <path d="M 358 186 A 38 38 0 0 0 361.4 201.4" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="342" y="202" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">r</text>
    `
    ),
  },

  HUYGENS_REFLECTION_LAW: {
    caption:
      "Huygens' principle applied to reflection at mirror surface MN: incident plane wavefront AB advances to reflected wavefront EC in time τ (AE = BC = vτ), making right triangles △EAC and △BAC congruent and proving i = r.",
    svg: sciSvg(
      'c12-ch10-refl',
      `
      <!-- Reflecting Plane Mirror Surface MN with Diagonal Silver Hatching -->
      <rect x="64" y="266" width="512" height="12" fill="#e2e8f0" stroke="none"/>
      <line x1="64" y1="266" x2="576" y2="266" stroke="${SCI_PALETTE.ink}" stroke-width="2.6"/>
      <text x="50" y="272" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">M</text>
      <text x="590" y="272" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">N</text>

      <!-- Congruence Box -->
      <rect x="46" y="42" width="218" height="58" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="155" y="65" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Right Triangles △EAC ≅ △BAC</text>
      <text x="155" y="88" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">AE = BC = vτ   ⇒   ∠i = ∠r</text>

      <!-- Normals at A(176, 266) and C(412, 266) -->
      <line x1="176" y1="92" x2="176" y2="266" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5,4"/>
      <line x1="412" y1="92" x2="412" y2="266" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5,4"/>

      <!-- Incident Parallel Rays (Exact AC=236, i=38 deg => B=(322.5, 151.5), E=(265.5, 151.5)) -->
      ${sciRay10(84, 148.2, 176, 266, SCI_PALETTE.blue, { width: 2.3, arrowPos: 0.54 })}
      ${sciRay10(256, 66.4, 412, 266, SCI_PALETTE.blue, { width: 2.3, arrowPos: 0.56 })}

      <!-- Incident Plane Wavefront AB -->
      <line x1="176" y1="266" x2="322.5" y2="151.5" stroke="${SCI_PALETTE.blue}" stroke-width="3.2" stroke-linecap="round"/>
      ${sciDot(322.5, 151.5, SCI_PALETTE.blue, 4.4)}
      <text x="331" y="144" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">B</text>
      <text x="380" y="198" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}">BC = vτ</text>

      <!-- Secondary Wavelet from A (radius AE = 145.3) & Reflected Wavefront EC -->
      <path d="M 176 120.7 A 145.3 145.3 0 0 1 306 202" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" stroke-dasharray="5,4"/>
      <line x1="265.5" y1="151.5" x2="412" y2="266" stroke="${SCI_PALETTE.rose}" stroke-width="3.2" stroke-linecap="round"/>
      ${sciDot(265.5, 151.5, SCI_PALETTE.rose, 4.4)}
      <text x="247" y="144" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}">E</text>
      <text x="190" y="198" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}">AE = vτ</text>

      <!-- Reflected Parallel Rays from A and C -->
      ${sciRay10(176, 266, 314, 89.4, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.65 })}
      ${sciRay10(412, 266, 550, 89.4, SCI_PALETTE.rose, { width: 2.3, arrowPos: 0.6 })}

      <!-- Mirror Points A & C and Angles i & r -->
      ${sciDot(176, 266, SCI_PALETTE.ink, 4.4)}
      <text x="176" y="298" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A</text>
      ${sciDot(412, 266, SCI_PALETTE.ink, 4.4)}
      <text x="412" y="298" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">C</text>

      <path d="M 216 266 A 40 40 0 0 0 207.5 241.3" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <text x="223" y="254" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">i</text>

      <path d="M 372 266 A 40 40 0 0 1 380.5 241.3" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/>
      <text x="360" y="254" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">r</text>
    `
    ),
  },

  YDSE_INTERFERENCE_GEOMETRY: {
    caption:
      "Young's Double-Slit Experiment (YDSE): coherent slits S₁ and S₂ separated by d illuminate screen XY at distance D ≫ d; path difference Δx = S₂P − S₁P ≈ yd/D produces equally spaced bright and dark interference fringes of uniform width β = λD/d.",
    svg: sciSvg(
      'c12-ch10-ydse',
      `
      <!-- Primary Source S & Diverging Wavefronts -->
      ${sciDot(46, 178, SCI_PALETTE.rose, 5)}
      <text x="36" y="162" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">S</text>
      <path d="M 64 136 A 48 48 0 0 1 64 220" fill="none" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,3"/>
      <path d="M 84 118 A 72 72 0 0 1 84 238" fill="none" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,3"/>

      <!-- Double Slit Barrier at x = 114 -->
      <line x1="114" y1="48" x2="114" y2="119" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="114" y1="133" x2="114" y2="223" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="114" y1="237" x2="114" y2="294" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>

      ${sciDot(114, 126, SCI_PALETTE.blue, 3.8)}
      ${sciDot(114, 230, SCI_PALETTE.blue, 3.8)}
      <text x="102" y="128" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">S₁</text>
      <text x="102" y="234" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">S₂</text>

      <!-- Slit Separation d -->
      <line x1="94" y1="162" x2="94" y2="129" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch10-ydse-arr-muted)"/>
      <line x1="94" y1="194" x2="94" y2="227" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-end="url(#c12-ch10-ydse-arr-muted)"/>
      <text x="84" y="182" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">d</text>

      <!-- Central Symmetry Axis M to O(426, 178) -->
      <line x1="114" y1="178" x2="426" y2="178" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="6,4"/>
      <text x="418" y="196" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">O (Central Max)</text>

      <!-- Screen Vertical Line at x = 426 -->
      <line x1="426" y1="48" x2="426" y2="300" stroke="${SCI_PALETTE.ink}" stroke-width="3"/>
      <text x="426" y="38" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Screen XY</text>

      <!-- Point P(426, 82) & Interfering Rays S1P, S2P -->
      ${sciRay10(114, 126, 426, 82, SCI_PALETTE.blue, { width: 2, arrowPos: 0.56 })}
      ${sciRay10(114, 230, 426, 82, SCI_PALETTE.blue, { width: 2, arrowPos: 0.56 })}
      ${sciDot(426, 82, SCI_PALETTE.rose, 4.8)}
      <text x="438" y="86" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">P (y<tspan baseline-shift="sub" font-size="75%">n</tspan>)</text>

      <!-- Exact Perpendicular S1N onto S2P: N = (153.6, 211.2) -->
      <line x1="114" y1="126" x2="153.6" y2="211.2" stroke="${SCI_PALETTE.rose}" stroke-width="1.8" stroke-dasharray="4,3"/>
      <line x1="114" y1="230" x2="153.6" y2="211.2" stroke="${SCI_PALETTE.rose}" stroke-width="3.6"/>
      ${sciDot(153.6, 211.2, SCI_PALETTE.rose, 3.2)}
      <text x="163" y="226" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}">N</text>
      ${sciPill(208, 256, 'Δx = d sinθ ≈ yd / D', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 136, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Angle theta at M to P -->
      <line x1="114" y1="178" x2="426" y2="82" stroke="${SCI_PALETTE.emerald}" stroke-width="1.4" stroke-dasharray="4,4"/>
      <path d="M 168 178 A 54 54 0 0 0 165.5 162" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="178" y="170" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">θ</text>

      <!-- Vertical coordinate y along screen -->
      <line x1="406" y1="118" x2="406" y2="85" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch10-ydse-arr-rose)"/>
      <line x1="406" y1="142" x2="406" y2="175" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch10-ydse-arr-rose)"/>
      <text x="394" y="135" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">y</text>

      <!-- Distance D Bracket -->
      <line x1="114" y1="296" x2="114" y2="322" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="426" y1="302" x2="426" y2="322" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="226" y1="312" x2="117" y2="312" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch10-ydse-arr-muted)"/>
      <line x1="314" y1="312" x2="423" y2="312" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch10-ydse-arr-muted)"/>
      ${sciPill(270, 312, 'D  (D ≫ d)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 84, h: 22, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== RIGHT: INTERFERENCE INTENSITY & FRINGE STRIP ==================== -->
      ${sciPill(538, 42, 'I = 4I₀ cos²(φ/2)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 122, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Fringe Strip synced to peaks (y = 82, 130, 178, 226, 274; beta = 48px) -->
      <rect x="478" y="64" width="14" height="228" rx="3" fill="#0f172a"/>
      <rect x="478" y="72" width="14" height="20" rx="2" fill="#10b981" fill-opacity="0.92"/>
      <rect x="478" y="120" width="14" height="20" rx="2" fill="#10b981" fill-opacity="0.92"/>
      <rect x="478" y="168" width="14" height="20" rx="2" fill="#10b981" fill-opacity="0.92"/>
      <rect x="478" y="216" width="14" height="20" rx="2" fill="#10b981" fill-opacity="0.92"/>
      <rect x="478" y="264" width="14" height="20" rx="2" fill="#10b981" fill-opacity="0.92"/>

      <!-- Exact Sampled cos^2(phi/2) Intensity Curve -->
      <line x1="504" y1="60" x2="504" y2="296" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <line x1="504" y1="178" x2="596" y2="178" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" marker-end="url(#c12-ch10-ydse-arr-muted)"/>
      <path d="${sampleYdseCos2(504, 178, 114, 48, 76)}" fill="#a7f3d0" fill-opacity="0.45" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6"/>

      <line x1="580" y1="64" x2="580" y2="292" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <text x="580" y="308" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">4I<tspan baseline-shift="sub" font-size="75%">0</tspan></text>
      ${sciPill(556, 326, 'Fringe Width β = λD/d', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 146, h: 22, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  SINGLE_SLIT_DIFFRACTION_CURVE: {
    caption:
      "Fraunhofer diffraction at a single slit of width a: secondary minima occur at a sinθₙ = ±nλ (n = 1, 2, 3, …), producing a dominant central maximum of angular width 2θ₁ = 2λ/a and linear width Wc = 2λD/a with rapidly decaying secondary maxima.",
    svg: sciSvg(
      'c12-ch10-diff',
      `
      <!-- ==================== (a) SINGLE-SLIT FRAUNHOFER GEOMETRY ==================== -->
      ${sciPanel(24, 24, 296, 312, '(a) Single-Slit Diffraction & Lens', { accent: SCI_PALETTE.blueDark, titleW: 230 })}

      <!-- Incident Plane Wavefront -->
      <line x1="48" y1="112" x2="48" y2="256" stroke="${SCI_PALETTE.blue}" stroke-width="2.2"/>
      ${sciRay10(34, 134, 78, 134, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.85 })}
      ${sciRay10(34, 184, 78, 184, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.85 })}
      ${sciRay10(34, 234, 78, 234, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.85 })}

      <!-- Single Slit Aperture AB at x = 84 (A=134, M=184, B=234, width a=100) -->
      <line x1="84" y1="68" x2="84" y2="134" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="84" y1="234" x2="84" y2="292" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      ${sciDot(84, 134, SCI_PALETTE.rose, 3.6)}
      ${sciDot(84, 184, SCI_PALETTE.emerald, 3.2)}
      ${sciDot(84, 234, SCI_PALETTE.rose, 3.6)}
      <text x="74" y="134" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">A</text>
      <text x="76" y="175" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="end">M</text>
      <text x="74" y="242" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">B</text>

      <!-- Slit width a -->
      <line x1="98" y1="168" x2="98" y2="138" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch10-diff-arr-rose)"/>
      <line x1="98" y1="200" x2="98" y2="230" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch10-diff-arr-rose)"/>

      <!-- Central Axis & Converging Lens at x = 204 -->
      <line x1="84" y1="184" x2="294" y2="184" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="5,4"/>
      <rect x="92" y="176" width="12" height="15" rx="3" fill="#ffffff" fill-opacity="0.94"/>
      <text x="98" y="188" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">a</text>
      <path d="M 204 70 Q 190 184 204 268 Q 218 184 204 70 Z" fill="url(#c12-ch10-diff-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2"/>

      <!-- Strictly Parallel Diffracted Rays (slope = -0.45) Converging Through Lens to Screen P(294, 143.5) -->
      ${sciRay10(84, 134, 204, 80, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.56 })}
      ${sciRay10(84, 184, 204, 130, SCI_PALETTE.emerald, { width: 1.8, arrowPos: 0.56 })}
      ${sciRay10(84, 234, 204, 180, SCI_PALETTE.blue, { width: 1.8, arrowPos: 0.56 })}

      ${sciRay10(204, 80, 294, 143.5, SCI_PALETTE.blue, { width: 1.9, arrowPos: 0.56 })}
      ${sciRay10(204, 130, 294, 143.5, SCI_PALETTE.emerald, { width: 1.9, arrowPos: 0.56 })}
      ${sciRay10(204, 180, 294, 143.5, SCI_PALETTE.blue, { width: 1.9, arrowPos: 0.56 })}

      <!-- Path Difference AN perpendicular to B-ray: BN = a sin(theta) -->
      <line x1="84" y1="134" x2="121.4" y2="217.2" stroke="${SCI_PALETTE.rose}" stroke-width="1.7" stroke-dasharray="4,3"/>
      <line x1="84" y1="234" x2="121.4" y2="217.2" stroke="${SCI_PALETTE.rose}" stroke-width="3.4"/>
      ${sciPill(148, 256, 'BN = a sinθ', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 88, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Screen at x = 294 -->
      <line x1="294" y1="74" x2="294" y2="292" stroke="${SCI_PALETTE.ink}" stroke-width="3"/>
      ${sciDot(294, 143.5, SCI_PALETTE.rose, 4.4)}
      <text x="302" y="147" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}">P</text>
      <text x="302" y="188" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>

      <!-- ==================== (b) DIFFRACTION INTENSITY sinc^2(alpha) ==================== -->
      ${sciPanel(336, 24, 280, 312, '(b) Intensity I(θ) = I₀ [sinα / α]²', { accent: SCI_PALETTE.roseDark, titleW: 228 })}
      ${sciGrid(360, 88, 592, 246, 5, 4)}

      <!-- Axes & Exact Sampled sinc^2 Curve (center x = 476, pi unit = 44px => first minima at 432, 520) -->
      <line x1="354" y1="246" x2="598" y2="246" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      <line x1="476" y1="76" x2="476" y2="254" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <text x="484" y="88" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}">I<tspan baseline-shift="sub" font-size="75%">0</tspan></text>

      <path d="${sampleSinc2(476, 114, 246, 152, 2.59)}" fill="#ffe4e6" fill-opacity="0.58" stroke="${SCI_PALETTE.rose}" stroke-width="2.6"/>

      <!-- Minima Axis Labels -->
      <text x="388" y="264" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">−2λ/a</text>
      <text x="432" y="264" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−λ/a</text>
      <text x="476" y="264" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">0</text>
      <text x="520" y="264" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">+λ/a</text>
      <text x="564" y="264" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">+2λ/a</text>

      <!-- Central Maximum Width 2*lambda*D/a -->
      <line x1="432" y1="272" x2="432" y2="294" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="520" y1="272" x2="520" y2="294" stroke="${SCI_PALETTE.light}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="454" y1="282" x2="435" y2="282" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch10-diff-arr-rose)"/>
      <line x1="498" y1="282" x2="517" y2="282" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch10-diff-arr-rose)"/>
      ${sciPill(476, 308, 'Central Width  W<tspan baseline-shift="sub" font-size="75%">c</tspan> = 2λD / a', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 168, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  POLARISATION_MALUS_LAW: {
    caption:
      "Polarisation by Polaroids & Malus's Law: unpolarised light of intensity I₀ passing through polariser P₁ becomes linearly polarised with intensity I₁ = I₀/2; after passing through analyser P₂ rotated by angle θ, the transmitted amplitude is E₀ cosθ and intensity is I = (I₀/2) cos²θ.",
    svg: sciSvg(
      'c12-ch10-malus',
      `
      <!-- Propagation Ray Axis -->
      <line x1="46" y1="168" x2="586" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch10-malus-arr-slate)"/>
      <text x="586" y="190" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">Propagation</text>

      <!-- 1. Unpolarised Incident Light (x = 84) -->
      <line x1="84" y1="118" x2="84" y2="218" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-start="url(#c12-ch10-malus-arr-rose)" marker-end="url(#c12-ch10-malus-arr-rose)"/>
      <line x1="50" y1="134" x2="118" y2="202" stroke="${SCI_PALETTE.rose}" stroke-width="1.9" marker-start="url(#c12-ch10-malus-arr-rose)" marker-end="url(#c12-ch10-malus-arr-rose)"/>
      <line x1="50" y1="202" x2="118" y2="134" stroke="${SCI_PALETTE.rose}" stroke-width="1.9" marker-start="url(#c12-ch10-malus-arr-rose)" marker-end="url(#c12-ch10-malus-arr-rose)"/>
      ${sciDot(84, 168, SCI_PALETTE.ink, 4)}
      ${sciPill(84, 78, 'Unpolarised', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 88, h: 24, fontSize: 12, fontFamily: SCI_FONT_SANS })}
      <text x="84" y="254" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">0</tspan></text>

      <!-- 2. Polariser P1 (x = 188) -->
      <ellipse cx="188" cy="168" rx="30" ry="74" fill="url(#c12-ch10-malus-grad-gauss)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.3"/>
      <line x1="188" y1="100" x2="188" y2="236" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2" stroke-dasharray="5,3"/>
      <line x1="174" y1="112" x2="174" y2="224" stroke="#93c5fd" stroke-width="1.1"/>
      <line x1="202" y1="112" x2="202" y2="224" stroke="#93c5fd" stroke-width="1.1"/>
      ${sciPill(188, 66, 'Polariser P₁', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 94, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}
      <text x="188" y="264" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="600" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">(Vertical Pass Axis)</text>

      <!-- 3. Linearly Plane-Polarised Light (x = 272, 314) -->
      <line x1="272" y1="120" x2="272" y2="216" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-start="url(#c12-ch10-malus-arr-blue)" marker-end="url(#c12-ch10-malus-arr-blue)"/>
      <line x1="314" y1="120" x2="314" y2="216" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-start="url(#c12-ch10-malus-arr-blue)" marker-end="url(#c12-ch10-malus-arr-blue)"/>
      ${sciPill(293, 78, 'Plane Polarised (E₀)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 128, h: 24, fontSize: 12, fontFamily: SCI_FONT_SANS })}
      <text x="293" y="254" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">I₁ = I<tspan baseline-shift="sub" font-size="75%">0</tspan> / 2</text>

      <!-- 4. Analyser P2 (x = 408) rotated by theta -->
      <ellipse cx="408" cy="168" rx="30" ry="74" fill="#d1fae5" fill-opacity="0.45" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="2.3"/>
      <line x1="408" y1="98" x2="408" y2="238" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <line x1="382" y1="104" x2="434" y2="232" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 408 124 A 44 44 0 0 0 392 128" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.8"/>
      <text x="394" y="114" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">θ</text>
      ${sciPill(408, 66, 'Analyser P₂', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 94, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}
      <text x="408" y="264" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="600" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">(Rotated by θ)</text>

      <!-- 5. Transmitted Light after P2 (x = 516) -->
      <line x1="498" y1="124" x2="534" y2="212" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-start="url(#c12-ch10-malus-arr-emerald)" marker-end="url(#c12-ch10-malus-arr-emerald)"/>
      ${sciPill(522, 78, 'E = E<tspan baseline-shift="sub" font-size="75%">0</tspan> cosθ', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 102, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      <text x="522" y="254" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I = I₁ cos²θ</text>

      <!-- Malus's Law Summary Banner -->
      ${sciPill(320, 312, 'Malus’s Law:   I = I₁ cos²θ = (I<tspan baseline-shift="sub" font-size="75%">0</tspan> / 2) cos²θ', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 288, h: 26, fontSize: 14, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 10 ENTRIES (7 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH10_ENTRIES: PhysicsEntry[] = [
  /* ========================================================================
     1. CORE DERIVATIONS (7 RATIONALIZED NCERT SYLLABUS DERIVATIONS)
     ======================================================================== */
  {
    id: 'xii-10-der-1',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: "10.1 Wavefronts & Huygens' Principle (Spherical, Cylindrical & Plane Wavefronts)",
    sourceBadge: 'CBSE Board / NCERT Core §10.2',
    content: `[STATEMENT]
Define a **wavefront** and classify spherical, cylindrical, and plane wavefronts based on source geometry. State **Huygens' Principle** of secondary wavelets and explain the geometrical construction for locating the new wavefront at a later time $t = \\tau$, demonstrating why the direction of wave propagation (a ray) is always perpendicular to the wavefront.
[/STATEMENT]

[DIAGRAM:HUYGENS_WAVEFRONTS_CONSTRUCTION]

[DERIVATION]
**1. Definition of a Wavefront:**
A **wavefront** is defined as the continuous locus of all points of a medium which vibrate in the **same phase** (constant phase $\\phi = \\vec{k}\\cdot\\vec{r} - \\omega t = \\text{constant}$) at a given instant of time.
- The speed with which the wavefront moves outwards from the source is the **speed of the wave** ($v$) in that medium.
- The energy of the wave travels in a direction **perpendicular (normal)** to the wavefront. An arrow drawn perpendicular to a wavefront in the direction of propagation of wave energy is called a **ray**.

---

**2. Types of Wavefronts Based on Source Geometry:**
1. **Spherical Wavefront:** When light diverges isotropically in all directions from a **point source** $S$ in a homogeneous isotropic medium, all points at distance $r = vt$ from $S$ oscillate in the same phase. The locus of these points is a concentric sphere of radius $r$. Its amplitude decreases as $A \\propto \\frac{1}{r}$ and intensity decreases as $I \\propto \\frac{1}{r^2}$.
2. **Cylindrical Wavefront:** When the source of light is **linear** (such as a narrow illuminated slit or a straight filament), all points equidistant from the linear axis lie on the surface of a coaxial cylinder. Here, $A \\propto \\frac{1}{\\sqrt{r}}$ and $I \\propto \\frac{1}{r}$.
3. **Plane Wavefront:** At a very large distance ($r \\to \\infty$) from a point or linear source (or when light from a point source at the focus emerges out of a converging lens), a small portion of a spherical or cylindrical wavefront has negligible curvature and appears as a **plane surface**. Its amplitude $A$ and intensity $I$ remain constant along propagation.

---

**3. Statement of Huygens' Principle (1678):**
Huygens' principle provides a geometrical method to determine how a wavefront propagates in space from instant $t = 0$ to $t = \\tau$:
1. **Primary Wavefront as Source of Secondary Wavelets:** Every point on a given primary wavefront ($F_1 F_2$) acts as a fresh source of new disturbance, called **secondary wavelets**, which spread out in all directions with the speed of light ($v$) in that medium.
2. **Forward Envelope as New Wavefront:** A surface touching these secondary spherical wavelets tangentially in the **forward direction** at any instant $t = \\tau$ gives the position and shape of the **new wavefront** ($F_1' F_2'$) at that instant.

---

**4. Geometrical Construction at Time $t = \\tau$:**
- Let $F_1 F_2$ be the position of a spherical (or plane) wavefront at $t = 0$ moving through a medium of wave speed $v$.
- To find the wavefront after a time interval $\\tau$, choose arbitrary points $P_1, P_2, P_3, \\dots$ on $F_1 F_2$.
- Taking each point $P_i$ as a center, draw spheres (circles in 2D cross-section) of radius:
  $$R = v \\tau$$
  representing the secondary wavelets at $t = \\tau$.
- Draw the common tangent envelope $F_1' F_2'$ touching all these spheres in the forward direction. This forward envelope $F_1' F_2'$ is the new wavefront at $t = \\tau$.
- Since the radius $P_i P_i' = v\\tau$ of each sphere is perpendicular to its tangent surface $F_1' F_2'$ at the point of contact, the ray $\\vec{k}$ connecting $P_i \\to P_i'$ is always strictly **perpendicular to both the primary and secondary wavefronts**.
[/DERIVATION]

[RESULT]
$$R_{\\text{wavelet}} = v \\tau, \\qquad \\vec{k} \\perp \\text{Wavefront}, \\qquad \\Delta \\phi_{\\text{on wavefront}} = 0$$
[/RESULT]

[TIP]
**Absence of Backward Wavefront (Kirchhoff's Obliquity Factor):** Huygens originally assumed ad-hoc that the amplitude of secondary wavelets is maximum in the forward direction ($\\theta = 0$) and zero in the backward direction ($\\theta = \\pi$). Later, Voigt and Kirchhoff proved rigorously from wave theory that the wavelet amplitude scales with the **obliquity factor** $K(\\theta) \\propto (1 + \\cos\\theta)$, which equals $2$ for $\\theta = 0$ (forward) and identically $0$ for $\\theta = \\pi$ (backward).
[/TIP]`,
  },

  {
    id: 'xii-10-der-2',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: "10.2 Proof of Snell's Law of Refraction Using Huygens' Principle",
    sourceBadge: 'CBSE Board / NCERT Core §10.3.1',
    content: `[STATEMENT]
Using Huygens' principle of secondary wavelets, trace the refraction of a plane wavefront incident obliquely at an interface separating two media of wave speeds $v_1$ and $v_2$. Hence prove **Snell's Law of Refraction**:
$$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} = n_{21}$$
and show that when light travels from a rarer to a denser medium, its frequency $\\nu$ remains invariant while its wavelength decreases to $\\lambda_2 = \\frac{\\lambda_1}{n_{21}}$.
[/STATEMENT]

[DIAGRAM:HUYGENS_REFRACTION_SNELL]

[DERIVATION]
**1. Wavefront Geometry at the Refracting Interface:**
Let $PP'$ represent the plane boundary separating **Medium 1** (optically rarer, wave speed $v_1$, refractive index $n_1$) and **Medium 2** (optically denser, wave speed $v_2 < v_1$, refractive index $n_2 > n_1$).

Let a plane wavefront $AB$ be incident obliquely on the interface $PP'$ at an angle of incidence $i$ (the angle between the incident wavefront $AB$ and interface $PP'$, which equals the angle between the incident ray and the normal $N_1$).
- At instant $t = 0$, the lower end $A$ of the wavefront just touches the interface $PP'$, while the upper end $B$ is still in Medium 1.
- Let $\\tau$ be the time taken by the disturbance at point $B$ to travel distance $BC$ in Medium 1 and strike the interface at point $C$:
  $$BC = v_1 \\tau \\quad \\text{--- (Equation 1)}$$

---

**2. Construction of the Refracted Wavefront:**
During the same time interval $\\tau$, point $A$ acts as a source of secondary wavelets propagating into Medium 2 with speed $v_2$. By the time $B$ reaches $C$, the secondary spherical wavelet originating from $A$ has spread out to a hemisphere of radius:
$$AE = v_2 \\tau \\quad \\text{--- (Equation 2)}$$
in Medium 2.
- To obtain the new refracted wavefront at $t = \\tau$, draw a tangent plane $CE$ from point $C$ onto this secondary hemisphere of radius $AE$.
- Since $AE$ is the radius to the point of tangency $E$, $\\angle AEC = 90^\\circ$, and $CE$ represents the **refracted plane wavefront** inclined at the angle of refraction $r$ to the interface $PP'$.

---

**3. Proof of Snell's Law:**
Consider the two right-angled triangles $\\triangle ABC$ (right-angled at $B$, since incident ray $BC \\perp AB$) and $\\triangle AEC$ (right-angled at $E$, since refracted ray $AE \\perp CE$), which share the common hypotenuse $AC$:
- In right-angled $\\triangle ABC$:
  $$\\sin i = \\frac{BC}{AC} = \\frac{v_1 \\tau}{AC} \\quad \\text{--- (Equation 3)}$$
- In right-angled $\\triangle AEC$:
  $$\\sin r = \\frac{AE}{AC} = \\frac{v_2 \\tau}{AC} \\quad \\text{--- (Equation 4)}$$

Dividing Equation (3) by Equation (4):
$$\\frac{\\sin i}{\\sin r} = \\frac{v_1 \\tau / AC}{v_2 \\tau / AC} = \\frac{v_1}{v_2} \\quad \\text{--- (Equation 5)}$$

---

**4. Relation with Absolute Refractive Indices & Wavelength:**
By definition, the absolute refractive index of a medium is $n = \\frac{c}{v}$, where $c$ is the speed of light in vacuum. Therefore:
$$n_1 = \\frac{c}{v_1} \\quad \\text{and} \\quad n_2 = \\frac{c}{v_2} \\implies \\frac{v_1}{v_2} = \\frac{n_2}{n_1} = n_{21}$$
Substituting into Equation (5) gives **Snell's Law of Refraction**:
$$\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1} \\implies n_1 \\sin i = n_2 \\sin r$$

Furthermore, because the number of wave crests striking the boundary per second must equal the number of crests transmitted into the second medium per second, the **frequency $\\nu$ is strictly a source property and remains invariant**:
$$\\nu = \\frac{v_1}{\\lambda_1} = \\frac{v_2}{\\lambda_2} \\implies \\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = n_{21} \\implies \\lambda_2 = \\frac{\\lambda_1}{n_{21}}$$
Since $v_2 < v_1$ in a denser medium, $\\sin r < \\sin i \\implies r < i$, proving that the refracted ray bends **towards the normal**.
[/DERIVATION]

[RESULT]
$$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1} = n_{21}, \\qquad n_1 \\sin i = n_2 \\sin r$$
[/RESULT]

[TIP]
**Historical Decisive Test (Foucault, 1850):** Newton's corpuscular theory predicted that light travels *faster* in denser media ($v_2 > v_1$), whereas Huygens' wave theory predicted $v_2 < v_1$. Foucault's rotating-mirror experiment in 1850 measured the speed of light in water and confirmed $v_{\\text{water}} < v_{\\text{air}}$, decisively establishing the wave theory of light.
[/TIP]`,
  },

  {
    id: 'xii-10-der-3',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: "10.3 Proof of the Law of Reflection ($i = r$) Using Huygens' Principle",
    sourceBadge: 'CBSE Board / NCERT Core §10.3.3',
    content: `[STATEMENT]
Using Huygens' principle of secondary wavelets, trace the reflection of a plane wavefront incident obliquely at an angle $i$ on a plane reflecting mirror surface $MN$, and prove that the angle of incidence equals the angle of reflection ($\\angle i = \\angle r$).
[/STATEMENT]

[DIAGRAM:HUYGENS_REFLECTION_LAW]

[DERIVATION]
**1. Wavefront Geometry at the Reflecting Mirror:**
Consider a plane reflecting surface $MN$ and a plane wavefront $AB$ incident obliquely at an angle of incidence $i$ with the surface $MN$ (which equals the angle between the incident ray and the normal). Let $v$ be the speed of light in the medium above $MN$.
- At $t = 0$, point $A$ of the wavefront touches the mirror surface $MN$, while point $B$ is still advancing towards point $C$ on the mirror.
- Let $\\tau$ be the time taken by the disturbance at $B$ to reach $C$:
  $$BC = v \\tau \\quad \\text{--- (Equation 1)}$$

---

**2. Construction of the Reflected Wavefront:**
During the same time interval $\\tau$, point $A$ on the reflecting surface acts as a source of secondary spherical wavelets reflected back into the same medium with the same speed $v$.
- At $t = \\tau$, the secondary wavelet from $A$ forms a hemisphere of radius:
  $$AE = v \\tau \\quad \\text{--- (Equation 2)}$$
- Draw a tangent plane $EC$ from point $C$ to this secondary hemisphere touching it at $E$. Since the radius $AE$ is perpendicular to the tangent $EC$, $\\angle AEC = 90^\\circ$, and $EC$ is the **reflected plane wavefront** inclined at the angle of reflection $r$ to the surface $MN$.

---

**3. Congruence of Triangles and Proof of $i = r$:**
Compare the two right-angled triangles $\\triangle ABC$ and $\\triangle AEC$:
1. $\\angle ABC = \\angle AEC = 90^\\circ$ (since rays are perpendicular to their respective wavefronts: $BC \\perp AB$ and $AE \\perp EC$).
2. $AE = BC = v \\tau$ (from Equations 1 and 2, since both travel in the same medium for time $\\tau$).
3. $AC = AC$ (common hypotenuse along the mirror surface $MN$).

Therefore, by the **Right-angle–Hypotenuse–Side (RHS) congruence criterion**:
$$\\triangle EAC \\cong \\triangle BAC$$
By corresponding parts of congruent triangles (CPCT):
$$\\angle BAC = \\angle ECA \\implies \\angle i = \\angle r$$
Furthermore, since the incident wavefront $AB$, the reflected wavefront $EC$, and the reflecting surface $MN$ are all perpendicular to the plane of the diagram, the incident ray, the normal, and the reflected ray all lie in the same plane. This completes the proof of the laws of reflection.
[/DERIVATION]

[RESULT]
$$AE = BC = v \\tau \\implies \\triangle EAC \\cong \\triangle BAC \\implies \\angle i = \\angle r$$
[/RESULT]

[TIP]
**Invariance of Wavelength and Speed in Reflection:** Unlike refraction, reflection occurs entirely within the **same medium**. Consequently, speed $v$, frequency $\\nu$, and wavelength $\\lambda$ all remain completely unchanged upon reflection (only the phase shifts by $\\pi$ radians when reflected from a denser boundary).
[/TIP]`,
  },

  {
    id: 'xii-10-der-4',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: '10.4 Coherent vs. Incoherent Addition of Waves & Conditions for Constructive and Destructive Interference',
    sourceBadge: 'CBSE Board / NCERT Core §10.4',
    content: `[STATEMENT]
Using the principle of superposition of waves, derive the resultant displacement amplitude $A$ and resultant intensity $I$ at a point where two monochromatic light waves of constant phase difference $\\phi$ superpose:
1. For unequal amplitudes $a_1, a_2$ (intensities $I_1, I_2$): $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$.
2. For equal amplitudes $a_1 = a_2 = a$ ($I_1 = I_2 = I_0$): $I = 4 I_0 \\cos^2\\left(\\frac{\\phi}{2}\\right)$.
State the phase difference $\\phi$ and path difference $\\Delta x$ conditions for **constructive** and **destructive** interference, and explain why two independent light sources cannot produce a sustained interference pattern.
[/STATEMENT]

[DERIVATION]
**1. Superposition of Two Waves of Equal Amplitude ($a$):**
Consider two coherent monochromatic sources $S_1$ and $S_2$ emitting light waves of the same angular frequency $\\omega$ and equal amplitude $a$. Let the waves arrive at an observation point $P$ with a constant phase difference $\\phi$:
$$y_1 = a \\cos(\\omega t), \\qquad y_2 = a \\cos(\\omega t + \\phi)$$
By the **principle of superposition**, the resultant displacement $y$ at point $P$ is:
$$y = y_1 + y_2 = a \\left[\\cos(\\omega t) + \\cos(\\omega t + \\phi)\\right]$$
Using the trigonometric identity $\\cos C + \\cos D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\cos\\left(\\frac{C-D}{2}\\right)$:
$$y = 2a \\cos\\left(\\frac{\\phi}{2}\\right) \\cos\\left(\\omega t + \\frac{\\phi}{2}\\right) = A \\cos\\left(\\omega t + \\frac{\\phi}{2}\\right)$$
Thus, the resultant wave is a simple harmonic wave of amplitude:
$$A = 2a \\cos\\left(\\frac{\\phi}{2}\\right) \\quad \\text{--- (Equation 1)}$$

Since wave intensity is directly proportional to the square of its amplitude ($I = k a^2$, so each individual wave has intensity $I_0 = k a^2$), the resultant intensity $I = k A^2$ is:
$$I = 4 k a^2 \\cos^2\\left(\\frac{\\phi}{2}\\right) = 4 I_0 \\cos^2\\left(\\frac{\\phi}{2}\\right) \\quad \\text{--- (Equation 2)}$$

---

**2. General Case of Unequal Amplitudes ($a_1 \\neq a_2$):**
If $y_1 = a_1\\cos(\\omega t)$ and $y_2 = a_2\\cos(\\omega t + \\phi)$, phasor addition yields the resultant amplitude $A$:
$$A^2 = a_1^2 + a_2^2 + 2 a_1 a_2 \\cos\\phi$$
Multiplying through by the proportionality constant $k$ (where $I_1 = k a_1^2$ and $I_2 = k a_2^2$):
$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi \\quad \\text{--- (Equation 3)}$$
Here, the term $2\\sqrt{I_1 I_2}\\cos\\phi$ is called the **interference term**.

---

**3. Conditions for Constructive Interference (Bright Fringes / Maxima):**
Intensity $I$ is maximum when $\\cos\\phi = +1$ (or $\\cos\\left(\\frac{\\phi}{2}\\right) = \\pm 1$):
- **Phase Difference Condition:**
  $$\\phi = 2n\\pi \\qquad (n = 0, 1, 2, 3, \\dots)$$
- **Path Difference Condition** (since $\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$):
  $$\\Delta x = \\frac{\\lambda}{2\\pi}(2n\\pi) = n\\lambda \\qquad (n = 0, 1, 2, 3, \\dots)$$
- **Maximum Amplitude & Intensity:**
  $$A_{\\text{max}} = a_1 + a_2, \\qquad I_{\\text{max}} = \\left(\\sqrt{I_1} + \\sqrt{I_2}\\right)^2 = 4 I_0 \\text{ (when } I_1 = I_2 = I_0\\text{)}$$

---

**4. Conditions for Destructive Interference (Dark Fringes / Minima):**
Intensity $I$ is minimum when $\\cos\\phi = -1$ (or $\\cos\\left(\\frac{\\phi}{2}\\right) = 0$):
- **Phase Difference Condition:**
  $$\\phi = (2n + 1)\\pi \\qquad (n = 0, 1, 2, 3, \\dots)$$
- **Path Difference Condition:**
  $$\\Delta x = \\left(n + \\frac{1}{2}\\right)\\lambda = (2n + 1)\\frac{\\lambda}{2} \\qquad (n = 0, 1, 2, 3, \\dots)$$
- **Minimum Amplitude & Intensity:**
  $$A_{\\text{min}} = |a_1 - a_2|, \\qquad I_{\\text{min}} = \\left(\\sqrt{I_1} - \\sqrt{I_2}\\right)^2 = 0 \\text{ (when } I_1 = I_2 = I_0\\text{)}$$

---

**5. Incoherent Addition (Why Independent Sources Cannot Interfere):**
In two independent light sources (e.g., two sodium lamps), light is emitted by billions of independent atoms undergoing spontaneous transitions in $\\sim 10^{-8}\\text{ s}$. Thus, the phase difference $\\phi(t)$ fluctuates randomly and rapidly over time. The human eye or detector records only the time-averaged intensity over $\\tau \\gg 10^{-8}\\text{ s}$. Since the time average of $\\cos\\phi(t)$ over random fluctuations is zero ($\\langle \\cos\\phi(t) \\rangle = 0$):
$$I_{\\text{incoherent}} = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\langle\\cos\\phi\\rangle = I_1 + I_2 = 2I_0$$
Thus, intensities simply add up uniformly without forming bright and dark fringes.
[/DERIVATION]

[RESULT]
$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi = 4 I_0 \\cos^2\\left(\\frac{\\phi}{2}\\right)$$
$$\\text{Maxima: } \\Delta x = n\\lambda \\implies I_{\\text{max}} = 4I_0; \\qquad \\text{Minima: } \\Delta x = \\left(n + \\frac{1}{2}\\right)\\lambda \\implies I_{\\text{min}} = 0$$
[/RESULT]

[TIP]
**Conservation of Energy in Interference:** Interference does **not** create or destroy energy; it merely redistributes light energy from dark minima ($I_{\\text{min}} = 0$) to bright maxima ($I_{\\text{max}} = 4I_0$). The average intensity across the entire screen is:
$$I_{\\text{avg}} = \\frac{I_{\\text{max}} + I_{\\text{min}}}{2} = \\frac{4I_0 + 0}{2} = 2I_0 = I_1 + I_2$$
which equals the sum of the individual intensities.
[/TIP]`,
  },

  {
    id: 'xii-10-der-5',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: "10.5 Young's Double-Slit Experiment (YDSE) — Path Difference, Fringe Positions & Fringe Width",
    sourceBadge: 'CBSE Board / NCERT Core §10.5',
    content: `[STATEMENT]
Describe Young's Double-Slit Experiment (YDSE) with two narrow coherent slits $S_1$ and $S_2$ separated by a small distance $d$ and a screen placed at distance $D \\gg d$. Derive expressions for:
1. The path difference $\\Delta x = S_2 P - S_1 P = \\frac{y d}{D}$ at a point $P$ at distance $y$ from the central maximum $O$.
2. The positions of the $n^{\\text{th}}$ bright fringe ($y_n$) and $n^{\\text{th}}$ dark fringe ($y_n'$).
3. The linear fringe width $\\beta = \\frac{\\lambda D}{d}$ and angular fringe width $\\theta_0 = \\frac{\\lambda}{d}$.
[/STATEMENT]

[DIAGRAM:YDSE_INTERFERENCE_GEOMETRY]

[DERIVATION]
**1. Experimental Geometry & Exact Path Difference:**
Let a monochromatic source $S$ of wavelength $\\lambda$ illuminate two narrow, parallel pinholes or slits $S_1$ and $S_2$ equidistant from $S$, so that $S_1$ and $S_2$ act as **coherent sources** in phase.
- Let $d$ be the separation between $S_1$ and $S_2$, and $D$ ($D \\gg d$) be the perpendicular distance to the observation screen.
- Let $O$ be the midpoint on the screen along the perpendicular bisector of $S_1 S_2$ (where $S_1 O = S_2 O \\implies \\Delta x = 0$, forming the **central bright maximum**).
- Consider an arbitrary point $P$ on the screen at distance $y$ above $O$. The distances from the slits to $P$ are:
  $$S_1 P^2 = D^2 + \\left(y - \\frac{d}{2}\\right)^2, \\qquad S_2 P^2 = D^2 + \\left(y + \\frac{d}{2}\\right)^2$$

Subtracting the two equations:
$$(S_2 P)^2 - (S_1 P)^2 = \\left[D^2 + \\left(y + \\frac{d}{2}\\right)^2\\right] - \\left[D^2 + \\left(y - \\frac{d}{2}\\right)^2\\right]$$
$$(S_2 P - S_1 P)(S_2 P + S_1 P) = 2 y d \\quad \\text{--- (Equation 1)}$$

---

**2. Paraxial Approximation ($D \\gg d$ and $D \\gg y$):**
In practice, $d \\sim 1\\text{ mm}$ and $D \\sim 1\\text{ m}$, so $S_1 P \\approx S_2 P \\approx D$, which means $S_2 P + S_1 P \\approx 2D$. Substituting this into Equation (1) gives the **path difference** $\\Delta x$:
$$\\Delta x = S_2 P - S_1 P = \\frac{2 y d}{2D} = \\frac{y d}{D} \\quad \\text{--- (Equation 2)}$$
*(Equivalently, dropping perpendicular $S_1 N$ onto $S_2 P$ gives $\\Delta x = S_2 N = d\\sin\\theta \\approx d\\tan\\theta = \\frac{y d}{D}$).*

---

**3. Positions of Bright Fringes (Constructive Interference):**
For constructive interference (bright fringes), the path difference is an integral multiple of $\\lambda$:
$$\\Delta x = \\frac{y_n d}{D} = n\\lambda \\implies y_n = \\frac{n \\lambda D}{d} \\qquad (n = 0, \\pm 1, \\pm 2, \\dots)$$
- For $n = 0$: $y_0 = 0$ (Central bright fringe at $O$).
- For $n = 1$: $y_1 = \\frac{\\lambda D}{d}$ (First bright fringe), etc.

---

**4. Positions of Dark Fringes (Destructive Interference):**
For destructive interference (dark fringes), the path difference is an odd half-integral multiple of $\\lambda$:
$$\\Delta x = \\frac{y_n' d}{D} = \\left(n - \\frac{1}{2}\\right)\\lambda \\implies y_n' = \\left(n - \\frac{1}{2}\\right)\\frac{\\lambda D}{d} \\qquad (n = 1, 2, 3, \\dots)$$
- For $n = 1$: $y_1' = \\frac{\\lambda D}{2d}$ (First dark fringe on either side of $O$).
- For $n = 2$: $y_2' = \\frac{3\\lambda D}{2d}$ (Second dark fringe), etc.

---

**5. Linear Fringe Width ($\\beta$) & Angular Fringe Width ($\\theta_0$):**
The distance between any two successive bright fringes (or any two successive dark fringes) is the **fringe width** $\\beta$:
$$\\beta = y_{n+1} - y_n = \\frac{(n+1)\\lambda D}{d} - \\frac{n\\lambda D}{d} = \\frac{\\lambda D}{d} \\quad \\text{--- (Equation 3)}$$
Since $\\beta$ is independent of the order $n$, **all bright and dark interference fringes in YDSE are of equal width**.

The **angular fringe width** $\\theta_0$ (angular separation between consecutive fringes subtended at the slits) is:
$$\\theta_0 = \\frac{\\beta}{D} = \\frac{\\lambda}{d} \\quad (\\text{independent of screen distance } D)$$
[/DERIVATION]

[RESULT]
$$\\Delta x = \\frac{y d}{D}, \\qquad y_n^{\\text{(bright)}} = \\frac{n\\lambda D}{d}, \\qquad y_n^{\\text{(dark)}} = \\left(n - \\frac{1}{2}\\right)\\frac{\\lambda D}{d}$$
$$\\beta = \\frac{\\lambda D}{d}, \\qquad \\theta_0 = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$$
[/RESULT]

[TIP]
**CBSE Rationalised Syllabus Note & Key Exam Pointers:**
- **CBSE Syllabus Focus:** Per the latest rationalised CBSE syllabus, students must thoroughly master the **path difference conditions for constructive ($\\Delta x = n\\lambda$) and destructive ($\\Delta x = (n - \\frac{1}{2})\\lambda$) interference** and the **final fringe width formula $\\beta = \\frac{\\lambda D}{d}$** (and angular fringe width $\\theta_0 = \\frac{\\lambda}{d}$) for board numericals and conceptual questions.
- **Shape of YDSE Fringes:** On a planar screen perpendicular to the central axis, the locus $\Delta x = S_2 P - S_1 P = \text{constant}$ is a **hyperbola**, which appears as practically **straight parallel lines** near the center because $D \gg d$.
- **White Light Source:** If monochromatic light is replaced by white light, the central fringe ($n = 0$) is **pure white** (since $\\Delta x = 0$ for all wavelengths), flanked by a few coloured fringes with **violet closest to the center** ($\\beta_{\\text{violet}} < \\beta_{\\text{red}}$ since $\\lambda_V < \\lambda_R$).
[/TIP]`,
  },

  {
    id: 'xii-10-der-6',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: '10.6 Diffraction of Light at a Single Slit & Width of the Central Maximum',
    sourceBadge: 'CBSE Board / NCERT Core §10.6',
    content: `[STATEMENT]
Explain the phenomenon of **Fraunhofer diffraction** of monochromatic light of wavelength $\\lambda$ at a single narrow slit of width $a$. By dividing the slit into half-period zones, derive the angular conditions for:
1. Secondary minima: $a\\sin\\theta_n = n\\lambda$.
2. Secondary maxima: $a\\sin\\theta_n = \\left(n + \\frac{1}{2}\\right)\\lambda$.
3. Angular width ($2\\theta_1 = \\frac{2\\lambda}{a}$) and linear width ($W_c = \\frac{2\\lambda D}{a}$) of the central maximum. Compare interference and diffraction patterns.
[/STATEMENT]

[DIAGRAM:SINGLE_SLIT_DIFFRACTION_CURVE]

[DERIVATION]
**1. Geometry of Single-Slit Diffraction:**
Consider a parallel beam (plane wavefront) of monochromatic light of wavelength $\\lambda$ incident normally on a single narrow slit $AB$ of width $a$ (with midpoint $M$). By Huygens' principle, every point on the exposed wavefront within the aperture $AB$ acts as a source of coherent secondary wavelets in phase.
- For rays diffracted at an angle $\\theta$ towards point $P$ on a screen at distance $D$, drop perpendicular $AN$ from the top edge $A$ onto the ray from the bottom edge $B$.
- The **total path difference** between the extreme wavelets from $A$ and $B$ is:
  $$\\Delta x = BN = a \\sin\\theta \\quad \\text{--- (Equation 1)}$$

---

**2. Central Maximum (at $\\theta = 0$, Point $O$):**
For rays travelling straight along $\\theta = 0$ to the center $O$ of the screen, wavelets from equidistant pairs of points above and below midpoint $M$ travel equal distances ($\\Delta x = 0$). All secondary wavelets arrive in phase and interfere constructively to form the ** brightest central maximum** at $O$.

---

**3. Condition for Secondary Minima (Dark Fringes):**
Let $\\theta_1$ be the angle for which the total path difference across the slit is $\\Delta x = a\\sin\\theta_1 = \\lambda$.
- Mentally divide the slit $AB$ into **two equal halves** $AM$ and $MB$, each of width $\\frac{a}{2}$.
- For every point in the upper half $AM$, there is a corresponding point in the lower half $MB$ separated by distance $\\frac{a}{2}$. The path difference between their wavelets is:
  $$\\Delta x_{\\text{pair}} = \\frac{a}{2}\\sin\\theta_1 = \\frac{\\lambda}{2} \\quad (\\text{phase difference } \\pi)$$
- Thus, wavelets from the two halves cancel each other pairwise by destructive interference, giving zero intensity (**first secondary minimum**) at $a\\sin\\theta_1 = \\lambda$.
- Generalising, if $\\Delta x = a\\sin\\theta_n = n\\lambda$, the slit can be divided into **$2n$ equal zones** of width $\\frac{a}{2n}$ that cancel pairwise. Hence, the condition for the **$n^{\\text{th}}$ secondary minimum** is:
  $$a \\sin\\theta_n = n\\lambda \\quad \\stackrel{\\text{small } \\theta}{\\Longrightarrow} \\quad \\theta_n \\approx \\frac{n\\lambda}{a} \\qquad (n = 1, 2, 3, \\dots) \\quad \\text{--- (Equation 2)}$$

---

**4. Condition for Secondary Maxima (Subsidiary Bright Fringes):**
If the angle $\\theta_n'$ is such that:
$$a \\sin\\theta_n' = \\left(n + \\frac{1}{2}\\right)\\lambda = (2n + 1)\\frac{\\lambda}{2} \\qquad (n = 1, 2, 3, \\dots)$$
we can divide the slit into **$(2n + 1)$ equal zones**, each contributing a path difference of $\\frac{\\lambda}{2}$.
- The first $2n$ zones cancel each other in pairs, leaving **only one uncancelled $\\frac{1}{2n+1}$ zone** of the slit to produce light at $P$.
- Because only $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\dots$ of the slit contributes to the $1^{\\text{st}}, 2^{\\text{nd}}, 3^{\\text{rd}}, \\dots$ secondary maxima, their intensities decrease rapidly:
  $$I_0 : I_1 : I_2 : I_3 \\approx 1 : \\frac{1}{22} : \\frac{1}{61} : \\frac{1}{121}$$

---

**5. Angular & Linear Width of the Central Maximum:**
The central maximum extends between the **first minima on either side** of $O$ (from $\\theta = -\\theta_1$ to $\\theta = +\\theta_1$, where $\\theta_1 = \\frac{\\lambda}{a}$):
- **Angular Width of Central Maximum:**
  $$\\Delta \\theta_c = 2\\theta_1 = \\frac{2\\lambda}{a} \\quad \\text{--- (Equation 3)}$$
- **Linear Width of Central Maximum ($W_c$)** on a screen at distance $D$:
  $$W_c = 2 y_1 = D (2\\theta_1) = \\frac{2\\lambda D}{a} = 2\\beta_0 \\quad \\text{--- (Equation 4)}$$
  Notice that the central diffraction maximum is **twice as wide** as any secondary maximum ($\\beta_0 = \\frac{\\lambda D}{a}$).

---

**6. Comparison Between Interference and Diffraction:**
| Feature | Double-Slit Interference (YDSE) | Single-Slit Diffraction |
| :--- | :--- | :--- |
| **Origin** | Superposition of two distinct coherent wavefronts from $S_1, S_2$. | Superposition of secondary wavelets from different parts of the *same* wavefront. |
| **Fringe Width** | All bright and dark fringes have equal width $\\beta = \\frac{\\lambda D}{d}$. | Central maximum ($\\frac{2\\lambda D}{a}$) is **twice** as wide as secondary fringes ($\\frac{\\lambda D}{a}$). |
| **Maxima Intensity** | All bright fringes have equal peak intensity $I_{\\text{max}} = 4I_0$. | Central maximum is brightest ($I_0$); secondary maxima decay rapidly ($\\approx \\frac{I_0}{22}, \\frac{I_0}{61}$). |
| **Minima Condition** | $\\Delta x = d\\sin\\theta = \\left(n + \\frac{1}{2}\\right)\\lambda$ | $\\Delta x = a\\sin\\theta = n\\lambda \\quad (n \\neq 0)$ |
[/DERIVATION]

[RESULT]
$$\\text{Minima: } a\\sin\\theta_n = n\\lambda; \\qquad \\text{Secondary Maxima: } a\\sin\\theta_n' = \\left(n + \\frac{1}{2}\\right)\\lambda$$
$$2\\theta_1 = \\frac{2\\lambda}{a}, \\qquad W_c = \\frac{2\\lambda D}{a}$$
[/RESULT]

[TIP]
**Inverse Dependence on Slit Width ($a$):** As the slit is made **narrower** ($a$ decreases), the central diffraction maximum **spreads out wider** ($W_c \\propto \\frac{1}{a}$). Conversely, if $a \\gg \\lambda$, $\\theta_1 = \\frac{\\lambda}{a} \\to 0$, and light appears to travel in a straight line (rectilinear propagation / ray optics limit).
[/TIP]`,
  },

  {
    id: 'xii-10-der-7',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'derivations',
    title: "10.7 Polarisation of Light by Polaroids & Malus's Law ($I = I_0\\cos^2\\theta$)",
    sourceBadge: 'CBSE Board / NCERT Core §10.7',
    content: `[STATEMENT]
Explain how polarisation establishes the **transverse nature** of light waves. Distinguishing between unpolarised and linearly (plane) polarised light, show why passing unpolarised light of intensity $I_0$ through an ideal polariser $P_1$ reduces its intensity to $\\frac{I_0}{2}$. State and prove **Malus's Law** ($I = I_1 \\cos^2\\theta$) when the emerging beam passes through a second polaroid (analyser $P_2$) rotated at angle $\\theta$.
[/STATEMENT]

[DIAGRAM:POLARISATION_MALUS_LAW]

[DERIVATION]
**1. Transverse Nature of Light & Unpolarised vs. Plane-Polarised Light:**
- Longitudinal waves (like sound in air) oscillate parallel to the direction of wave propagation and are symmetric around the propagation axis; hence they **cannot be polarised**.
- Light is a **transverse electromagnetic wave** in which the electric field vector $\\vec{E}$ oscillates perpendicular to the direction of wave propagation $\\vec{k}$.
- **Unpolarised Light:** In ordinary light from the Sun or an incandescent bulb, $\\vec{E}$ vectors vibrate randomly in all possible directions in the plane perpendicular to the ray.
- **Linearly (Plane) Polarised Light:** When the oscillations of $\\vec{E}$ are restricted to a single fixed line perpendicular to the propagation direction, the light is said to be linearly or plane polarised.

---

**2. Action of the First Polaroid (Polariser $P_1$) & the $I_1 = \\frac{I_0}{2}$ Rule:**
A **Polaroid** consists of long chains of aligned molecules (such as herapathite or iodine-doped polyvinyl alcohol stretched in one direction). Electrons are free to oscillate along the aligned chain axis and **absorb** the $\\vec{E}$ component parallel to the chains, while transmitting the $\\vec{E}$ component along the perpendicular **pass-axis**.
- If an unpolarised wave has electric field amplitude $E_0$ at a random instantaneous angle $\\alpha$ to the pass-axis of $P_1$, only the component $E_0 \\cos\\alpha$ is transmitted.
- The transmitted intensity averaged over all random angles $\\alpha \\in [0, 2\\pi]$ is:
  $$I_1 = I_0 \\langle \\cos^2\\alpha \\rangle = I_0 \\left(\\frac{1}{2\\pi}\\int_0^{2\\pi} \\cos^2\\alpha \\, d\\alpha\\right) = \\frac{I_0}{2} \\quad \\text{--- (Equation 1)}$$
Thus, an ideal first polaroid always transmits **exactly half the incident unpolarised intensity** ($I_1 = \\frac{I_0}{2}$), regardless of how $P_1$ is rotated.

---

**3. Proof of Malus's Law (Transmission Through Analyser $P_2$):**
Let the plane-polarised light emerging from polariser $P_1$ have electric field amplitude $E_0$ and intensity $I_1 \\propto E_0^2$. Let this beam fall on a second polaroid (the **analyser** $P_2$) whose pass-axis is inclined at an angle $\\theta$ to the pass-axis of $P_1$.

Resolve the incident electric field vector $\\vec{E}_0$ into two rectangular components relative to the pass-axis of $P_2$:
1. $E_{\\parallel} = E_0 \\cos\\theta$ **parallel** to the pass-axis of $P_2$ (completely **transmitted**).
2. $E_{\\perp} = E_0 \\sin\\theta$ **perpendicular** to the pass-axis of $P_2$ (completely **absorbed**).

Since intensity is directly proportional to the square of the transmitted electric field amplitude ($I \\propto E_{\\parallel}^2$):
$$I = k E_{\\parallel}^2 = k (E_0 \\cos\\theta)^2 = (k E_0^2)\\cos^2\\theta$$
Substituting $I_1 = k E_0^2$ yields **Malus's Law (1809)**:
$$I = I_1 \\cos^2\\theta = \\frac{I_0}{2}\\cos^2\\theta \\quad \\text{--- (Equation 2)}$$

---

**4. Special Cases of Malus's Law:**
- **Parallel Polaroids ($\\theta = 0^\\circ$ or $180^\\circ$):** $\\cos^2\\theta = 1 \\implies I_{\\text{max}} = I_1 = \\frac{I_0}{2}$.
- **Crossed Polaroids ($\\theta = 90^\\circ$ or $270^\\circ$):** $\\cos^2 90^\\circ = 0 \\implies I_{\\text{min}} = 0$ (complete extinction of light).
[/DERIVATION]

[RESULT]
$$I_1 = \\frac{I_0}{2} \\text{ (after Polariser } P_1\\text{)}, \\qquad I = I_1 \\cos^2\\theta = \\frac{I_0}{2}\\cos^2\\theta \\text{ (Malus's Law)}$$
[/RESULT]

[TIP]
**Practical Uses of Polaroids & Three-Polaroid System:**
- **Uses of Polaroids:** Used in sunglasses and camera filters to eliminate horizontal glare, in automobile windshields/headlights, in 3D motion picture glasses, and in Liquid Crystal Displays (LCDs).
- **Inserting a Middle Polaroid $P_3$ Between Crossed Polaroids ($P_1 \\perp P_2$):** If a third polaroid $P_3$ is inserted at angle $\\theta$ to $P_1$ (and $90^\\circ - \\theta$ to $P_2$), the emergent intensity becomes $I_{\\text{out}} = \\left(\\frac{I_0}{2}\\cos^2\\theta\\right)\\cos^2(90^\\circ - \\theta) = \\frac{I_0}{8}\\sin^2(2\\theta)$, which is maximum ($\\frac{I_0}{8}$) at $\\theta = 45^\\circ$.
[/TIP]`,
  },

  /* ========================================================================
     2. SELECTED NCERT SOLVED EXAMPLES (4 EXAMPLES)
     ======================================================================== */
  {
    id: 'xii-10-ex-1',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.1: Wavelength, Frequency & Speed of Reflected and Refracted Light',
    sourceBadge: 'NCERT Solved Example 10.1',
    content: `[STATEMENT]
Monochromatic light of wavelength $589\\text{ nm}$ is incident from air onto a water surface. What are the wavelength, frequency, and speed of:
(a) reflected, and
(b) refracted light?
Refractive index of water is $1.33$. Take $c = 3 \\times 10^8\\text{ m s}^{-1}$.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Wavelength of incident light in air, $\\lambda = 589\\text{ nm} = 5.89 \\times 10^{-7}\\text{ m}$
- Speed of light in air/vacuum, $c = 3 \\times 10^8\\text{ m s}^{-1}$
- Refractive index of water, $n = 1.33$

---

**Part (a): Wavelength, Frequency, and Speed of Reflected Light**
Reflected light travels back into the **same medium (air)** from which it came. Therefore, its speed, frequency, and wavelength remain identical to those of the incident light:
1. **Speed ($v_{\\text{ref}}$):**
   $$v_{\\text{ref}} = c = 3 \\times 10^8\\text{ m s}^{-1}$$
2. **Wavelength ($\\lambda_{\\text{ref}}$):**
   $$\\lambda_{\\text{ref}} = \\lambda = 589\\text{ nm} = 5.89 \\times 10^{-7}\\text{ m}$$
3. **Frequency ($\\nu$):**
   $$\\nu = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8}{5.89 \\times 10^{-7}} \\approx 5.09 \\times 10^{14}\\text{ Hz}$$

---

**Part (b): Wavelength, Frequency, and Speed of Refracted Light (in Water)**
1. **Frequency ($\\nu_{\\text{water}}$):**
   Frequency depends solely on the source and is an **invariant** across media boundaries:
   $$\\nu_{\\text{water}} = \\nu = 5.09 \\times 10^{14}\\text{ Hz}$$
2. **Speed in Water ($v_{\\text{water}}$):**
   $$v_{\\text{water}} = \\frac{c}{n} = \\frac{3 \\times 10^8}{1.33} \\approx 2.26 \\times 10^8\\text{ m s}^{-1}$$
3. **Wavelength in Water ($\\lambda_{\\text{water}}$):**
   $$\\lambda_{\\text{water}} = \\frac{\\lambda}{n} = \\frac{589\\text{ nm}}{1.33} \\approx 443\\text{ nm} = 4.43 \\times 10^{-7}\\text{ m}$$
[/DERIVATION]

[RESULT]
**(a) Reflected Light (in Air):** $\\lambda = 589\\text{ nm}$, $\\nu = 5.09 \\times 10^{14}\\text{ Hz}$, $v = 3 \\times 10^8\\text{ m s}^{-1}$
**(b) Refracted Light (in Water):** $\\lambda' = 443\\text{ nm}$, $\\nu = 5.09 \\times 10^{14}\\text{ Hz}$, $v' = 2.26 \\times 10^8\\text{ m s}^{-1}$
[/RESULT]

[TIP]
**Colour of Light Underwater:** A diver underwater sees the same yellow sodium colour ($589\\text{ nm}$ in air) even though its wavelength in water is $443\\text{ nm}$, because the colour sensation in the human eye is governed by photon energy $E = h\\nu$, i.e., **frequency $\\nu$**, not wavelength!
[/TIP]`,
  },

  {
    id: 'xii-10-ex-2',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.2: Shape of Wavefronts in Optical Systems',
    sourceBadge: 'NCERT Solved Example 10.2',
    content: `[STATEMENT]
What is the shape of the wavefront in each of the following cases?
(a) Light diverging from a point source.
(b) Light emerging out of a convex lens when a point source is placed at its focus.
(c) The portion of the wavefront of light from a distant star intercepted by the Earth.
[/STATEMENT]

[DERIVATION]
**Analysis Using Huygens' Principle and Ray-Wavefront Orthogonality ($\\vec{k} \\perp \\text{Wavefront}$):**

**Case (a): Light Diverging from a Point Source**
- From a point source in a homogeneous isotropic medium, light waves travel outwards with equal speed $v$ in all directions.
- At any time $t$, all points at radial distance $r = vt$ have the same phase.
- Therefore, the locus of points of constant phase is a **spherical wavefront** diverging radially outwards.

---

**Case (b): Light Emerging from a Convex Lens with a Point Source at its Principal Focus ($F$)**
- Diverging spherical wavefronts from the point source at $F$ strike the convex lens. Since the central part of the lens is thicker (glass of refractive index $n > 1$, speed $v < c$), the central portion of the wavefront is retarded more than the peripheral edges.
- Consequently, the emerging rays become **parallel to the principal axis**.
- Since a wavefront is always perpendicular to the rays, the surface perpendicular to a parallel beam of rays is a **plane wavefront**.

---

**Case (c): Portion of Wavefront from a Distant Star Intercepted by the Earth**
- A distant star acts like a point source emitting spherical wavefronts of enormous radius ($R \\to \\infty$).
- Because the Earth intercepts only a tiny fraction of this gigantic sphere, the curvature $\\frac{1}{R} \\approx 0$ is imperceptible, so the intercepted portion is a **plane wavefront**.
[/DERIVATION]

[RESULT]
**(a)** Diverging **spherical wavefront**
**(b)** **Plane wavefront**
**(c)** **Plane wavefront**
[/RESULT]

[TIP]
**Wavefront Transformation by Optical Elements:**
- **Convex lens / Concave mirror on a plane wavefront:** Converts an incident plane wavefront into a **converging spherical wavefront** centered at the focus $F$.
- **Prism on a plane wavefront:** Tilts the plane wavefront by the angle of deviation $\\delta$ because the base is thicker than the apex.
[/TIP]`,
  },

  {
    id: 'xii-10-ex-3',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.3: Fringe Separation in YDSE & Effect of Slit Width on Interference',
    sourceBadge: 'NCERT Solved Example 10.3',
    content: `[STATEMENT]
(a) Two slits are made $1\\text{ mm}$ apart and the screen is placed $1\\text{ m}$ away. What is the fringe separation when blue-green light of wavelength $500\\text{ nm}$ is used?
(b) What happens to the interference pattern if the two slits are gradually made wider?
[/STATEMENT]

[DERIVATION]
**Part (a): Calculation of Fringe Separation ($\\beta$)**
**Given Data:**
- Slit separation, $d = 1\\text{ mm} = 1 \\times 10^{-3}\\text{ m}$
- Screen distance, $D = 1\\text{ m}$
- Wavelength of light, $\\lambda = 500\\text{ nm} = 5 \\times 10^{-7}\\text{ m}$

Using the YDSE fringe width formula:
$$\\beta = \\frac{\\lambda D}{d}$$
$$\\beta = \\frac{(5 \\times 10^{-7}\\text{ m}) \\times (1\\text{ m})}{1 \\times 10^{-3}\\text{ m}} = 5 \\times 10^{-4}\\text{ m} = 0.5\\text{ mm}$$

---

**Part (b): Effect of Making the Individual Slits Wider**
- A single broad slit can be regarded as a collection of a large number of very narrow, parallel adjacent sub-slits.
- Different pairs of sub-slits produce their own individual interference systems at slightly displaced positions on the screen.
- As the slit width $a$ increases, these displaced fringe systems overlap, causing the contrast between maxima and minima to deteriorate until the fringes merge into **uniform illumination** (when $\\frac{\\lambda}{a} < \\frac{\\lambda}{d}$).
[/DERIVATION]

[RESULT]
**(a) Fringe separation:** $\\beta = 0.5\\text{ mm}$
**(b) Effect of wider slits:** The sharp interference fringes blur out and eventually disappear into **uniform illumination**.
[/RESULT]

[TIP]
**Condition for Distinct Interference Fringes:** For clear, sharp interference fringes to be visible inside the central diffraction envelope, the angular width of the diffraction envelope ($\\frac{\\lambda}{a}$) must be much larger than the angular width of an interference fringe ($\\frac{\\lambda}{d}$), which requires $a \\ll d$ (slit width much smaller than slit separation).
[/TIP]`,
  },

  {
    id: 'xii-10-ex-4',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'examples',
    title: 'NCERT Example 10.4: Rotation of a Polaroid Sheet Between Two Crossed Polaroids',
    sourceBadge: 'NCERT Solved Example 10.4',
    content: `[STATEMENT]
Unpolarised light of intensity $I_0$ is incident on a system of two crossed polaroids $P_1$ and $P_3$ (whose pass-axes are mutually perpendicular, $P_1 \\perp P_3$). Discuss the intensity of transmitted light when a third polaroid sheet $P_2$ is placed between them and rotated so that its pass-axis makes an angle $\\theta$ with the pass-axis of $P_1$. Find the value of $\\theta$ for which the transmitted intensity is maximum.
[/STATEMENT]

[DERIVATION]
**Step 1: Transmission Through the First Polaroid ($P_1$)**
When unpolarised light of intensity $I_0$ passes through the first polaroid $P_1$, it becomes linearly polarised along the pass-axis of $P_1$ with intensity:
$$I_1 = \\frac{I_0}{2}$$

---

**Step 2: Transmission Through the Middle Polaroid ($P_2$)**
The pass-axis of the middle polaroid $P_2$ makes an angle $\\theta$ with the pass-axis of $P_1$. By **Malus's Law**, the intensity $I_2$ emerging from $P_2$ (now polarised along $P_2$'s pass-axis) is:
$$I_2 = I_1 \\cos^2\\theta = \\frac{I_0}{2}\\cos^2\\theta$$

---

**Step 3: Transmission Through the Third Crossed Polaroid ($P_3$)**
Since $P_1$ and $P_3$ are crossed ($90^\\circ$ apart) and $P_2$ is at angle $\\theta$ to $P_1$, the angle between the pass-axes of $P_2$ and $P_3$ is $(90^\\circ - \\theta)$.
Applying Malus's Law again at $P_3$:
$$I_3 = I_2 \\cos^2(90^\\circ - \\theta) = \\left(\\frac{I_0}{2}\\cos^2\\theta\\right) \\sin^2\\theta$$
Using the trigonometric identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta) \\implies \\sin^2\\theta\\cos^2\\theta = \\frac{1}{4}\\sin^2(2\\theta)$:
$$I_3 = \\frac{I_0}{8}\\sin^2(2\\theta)$$

---

**Step 4: Condition for Maxima and Minima During Rotation**
1. **Zero Transmission (Minima):** $I_3 = 0$ when $\\sin(2\\theta) = 0 \\implies \\theta = 0^\\circ, 90^\\circ, 180^\\circ, \\dots$ (when $P_2$ is aligned with either $P_1$ or $P_3$).
2. **Maximum Transmission:** $I_3$ is maximum when $\\sin^2(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$:
   $$I_{3,\\text{max}} = \\frac{I_0}{8} \\quad \\text{(at } \\theta = 45^\\circ\\text{)}$$
[/DERIVATION]

[RESULT]
$$I_3(\\theta) = \\frac{I_0}{8}\\sin^2(2\\theta), \\qquad I_{3,\\text{max}} = \\frac{I_0}{8} \\text{ at } \\theta = 45^\\circ$$
[/RESULT]

[TIP]
**Number of Maxima in One Complete Revolution ($360^\\circ$) of $P_2$:** Because $I_3 \\propto \\sin^2(2\\theta)$, as $P_2$ is rotated through $360^\\circ$, $\\theta$ passes through **four** maxima ($\\theta = 45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$) and **four** dark minima ($\\theta = 0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ$).
[/TIP]`,
  },

  /* ========================================================================
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ======================================================================== */
  {
    id: 'xii-10-exc-1',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Exercise 10.4: Determining Wavelength from Fourth Bright Fringe Position in YDSE',
    sourceBadge: 'NCERT Back Exercise 10.4',
    content: `[STATEMENT]
In a Young's double-slit experiment, the slits are separated by $0.28\\text{ mm}$ and the screen is placed $1.4\\text{ m}$ away. The distance between the central bright fringe and the fourth bright fringe is measured to be $1.2\\text{ cm}$. Determine the wavelength of light used in the experiment.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Slit separation, $d = 0.28\\text{ mm} = 2.8 \\times 10^{-4}\\text{ m}$
- Screen distance, $D = 1.4\\text{ m}$
- Order of bright fringe, $n = 4$
- Distance of the $4^{\\text{th}}$ bright fringe from the central maximum, $y_4 = 1.2\\text{ cm} = 1.2 \\times 10^{-2}\\text{ m}$

---

**Step-by-Step Calculation:**
The position of the $n^{\\text{th}}$ bright fringe from the central maximum in YDSE is given by:
$$y_n = \\frac{n \\lambda D}{d}$$
For $n = 4$, rearranging for the wavelength $\\lambda$:
$$\\lambda = \\frac{y_4 \\cdot d}{4 D}$$
Substituting the numerical values:
$$\\lambda = \\frac{(1.2 \\times 10^{-2}\\text{ m}) \\times (2.8 \\times 10^{-4}\\text{ m})}{4 \\times 1.4\\text{ m}}$$
$$\\lambda = \\frac{3.36 \\times 10^{-6}}{5.6} = 6.0 \\times 10^{-7}\\text{ m} = 600\\text{ nm}$$
[/DERIVATION]

[RESULT]
$$\\lambda = 6.0 \\times 10^{-7}\\text{ m} = 600\\text{ nm} \\quad (\\text{Orange-yellow visible light})$$
[/RESULT]

[TIP]
**What if the Question Asked for the $4^{\\text{th}}$ Dark Fringe Instead?** If the distance to the $4^{\\text{th}}$ **dark** fringe were $1.2\\text{ cm}$, we would use $y_4' = \\left(4 - \\frac{1}{2}\\right)\\frac{\\lambda D}{d} = 3.5\\frac{\\lambda D}{d}$ instead of $4\\frac{\\lambda D}{d}$. Always verify whether the problem specifies a bright or dark fringe!
[/TIP]`,
  },

  {
    id: 'xii-10-exc-2',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Exercise 10.5: Resultant Intensity at Path Difference $\\lambda/3$ in YDSE',
    sourceBadge: 'NCERT Back Exercise 10.5',
    content: `[STATEMENT]
In Young's double-slit experiment using monochromatic light of wavelength $\\lambda$, the intensity of light at a point on the screen where path difference is $\\lambda$ is $K$ units. What is the intensity of light at a point where path difference is $\\frac{\\lambda}{3}$?
[/STATEMENT]

[DERIVATION]
**Step 1: Relate Phase Difference ($\\phi$) to Path Difference ($\\Delta x$)**
The phase difference $\\phi$ corresponding to a path difference $\\Delta x$ is:
$$\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$$
And the resultant intensity at any point in a symmetric YDSE ($I_1 = I_2 = I_0$) is:
$$I(\\phi) = 4 I_0 \\cos^2\\left(\\frac{\\phi}{2}\\right)$$

---

**Step 2: Evaluate at First Point ($\\Delta x_1 = \\lambda$)**
- Phase difference:
  $$\\phi_1 = \\frac{2\\pi}{\\lambda}(\\lambda) = 2\\pi\\text{ rad}$$
- Resultant intensity:
  $$I_1 = 4 I_0 \\cos^2\\left(\\frac{2\\pi}{2}\\right) = 4 I_0 \\cos^2(\\pi) = 4 I_0 (-1)^2 = 4 I_0$$
Since the problem states $I_1 = K$ units:
$$4 I_0 = K \\quad \\text{--- (Equation 1)}$$

---

**Step 3: Evaluate at Second Point ($\\Delta x_2 = \\frac{\\lambda}{3}$)**
- Phase difference:
  $$\\phi_2 = \\frac{2\\pi}{\\lambda}\\left(\\frac{\\lambda}{3}\\right) = \\frac{2\\pi}{3}\\text{ rad} = 120^\\circ$$
- Half-phase angle:
  $$\\frac{\\phi_2}{2} = \\frac{\\pi}{3}\\text{ rad} = 60^\\circ$$
- Resultant intensity $I_2$:
  $$I_2 = 4 I_0 \\cos^2\\left(\\frac{\\pi}{3}\\right) = K \\left(\\frac{1}{2}\\right)^2 = \\frac{K}{4}\\text{ units}$$
[/DERIVATION]

[RESULT]
$$I\\left(\\Delta x = \\frac{\\lambda}{3}\\right) = \\frac{K}{4}\\text{ units}$$
[/RESULT]

[TIP]
**Quick Memorisation Table for Board Exams ($I_{\\text{max}} = K = 4I_0$):**
- $\\Delta x = \\frac{\\lambda}{2} \\implies \\phi = \\pi \\implies I = 0$
- $\\Delta x = \\frac{\\lambda}{3} \\implies \\phi = \\frac{2\\pi}{3} \\implies I = \\frac{K}{4}$
- $\\Delta x = \\frac{\\lambda}{4} \\implies \\phi = \\frac{\\pi}{2} \\implies I = \\frac{K}{2}$
- $\\Delta x = \\frac{\\lambda}{6} \\implies \\phi = \\frac{\\pi}{3} \\implies I = \\frac{3K}{4}$
[/TIP]`,
  },

  {
    id: 'xii-10-exc-3',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Exercise 10.6: Bichromatic Beam Interference & Coinciding Bright Fringes in YDSE',
    sourceBadge: 'NCERT Back Exercise 10.6',
    content: `[STATEMENT]
A beam of light consisting of two wavelengths, $650\\text{ nm}$ and $520\\text{ nm}$, is used to obtain interference fringes in a Young's double-slit experiment ($d = 2\\text{ mm}$, $D = 1.2\\text{ m}$).
(a) Find the distance of the third bright fringe on the screen from the central maximum for wavelength $650\\text{ nm}$.
(b) What is the least distance from the central maximum where the bright fringes due to both the wavelengths coincide?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Wavelength 1, $\\lambda_1 = 650\\text{ nm} = 6.5 \\times 10^{-7}\\text{ m}$
- Wavelength 2, $\\lambda_2 = 520\\text{ nm} = 5.2 \\times 10^{-7}\\text{ m}$
- Slit separation, $d = 2\\text{ mm} = 2 \\times 10^{-3}\\text{ m}$
- Screen distance, $D = 1.2\\text{ m}$

---

**Part (a): Distance of the $3^{\\text{rd}}$ Bright Fringe for $\\lambda_1 = 650\\text{ nm}$**
Using $y_n = \\frac{n \\lambda_1 D}{d}$ for $n = 3$:
$$y_3 = \\frac{3 \\times (6.5 \\times 10^{-7}\\text{ m}) \\times (1.2\\text{ m})}{2 \\times 10^{-3}\\text{ m}} = 1.17 \\times 10^{-3}\\text{ m} = 1.17\\text{ mm}$$

---

**Part (b): Least Distance Where Bright Fringes of Both Wavelengths Coincide**
Let the $n_1^{\\text{th}}$ bright fringe of $\\lambda_1$ coincide with the $n_2^{\\text{th}}$ bright fringe of $\\lambda_2$ at the least non-zero distance $y_{\\text{min}}$ from the central maximum:
$$y_{\\text{min}} = \\frac{n_1 \\lambda_1 D}{d} = \\frac{n_2 \\lambda_2 D}{d} \\implies n_1 \\lambda_1 = n_2 \\lambda_2$$
Therefore, the ratio of the smallest positive integers $n_1$ and $n_2$ is:
$$\\frac{n_1}{n_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{520\\text{ nm}}{650\\text{ nm}} = \\frac{4}{5}$$
Hence, the **least non-zero integral values** are $n_1 = 4$ and $n_2 = 5$ (the $4^{\\text{th}}$ bright fringe of $650\\text{ nm}$ coincides with the $5^{\\text{th}}$ bright fringe of $520\\text{ nm}$).

Calculating the corresponding minimum distance $y_{\\text{min}}$:
$$y_{\\text{min}} = \\frac{n_1 \\lambda_1 D}{d} = \\frac{4 \\times (6.5 \\times 10^{-7}\\text{ m}) \\times (1.2\\text{ m})}{2 \\times 10^{-3}\\text{ m}} = 1.56 \\times 10^{-3}\\text{ m} = 1.56\\text{ mm}$$
[/DERIVATION]

[RESULT]
**(a)** $y_3(650\\text{ nm}) = 1.17\\text{ mm}$
**(b)** Least coinciding distance $y_{\\text{min}} = 1.56\\text{ mm}$ ($4^{\\text{th}}$ bright fringe of $650\\text{ nm}$ coincides with $5^{\\text{th}}$ bright fringe of $520\\text{ nm}$)
[/RESULT]

[TIP]
**LCM Shortcut for Coinciding Fringes:** Since $\\beta_1 = \\frac{\\lambda_1 D}{d} = 0.39\\text{ mm}$ and $\\beta_2 = \\frac{\\lambda_2 D}{d} = 0.312\\text{ mm}$, the coinciding distance is simply $\\text{LCM}(\\beta_1, \\beta_2) = 4 \\times 0.39\\text{ mm} = 5 \\times 0.312\\text{ mm} = 1.56\\text{ mm}$.
[/TIP]`,
  },

  {
    id: 'xii-10-exc-4',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'exercises',
    title: 'NCERT Exercise 10.7 / 10.9: YDSE Immersed in Water & Single-Slit Diffraction Width',
    sourceBadge: 'NCERT Back Exercise 10.7 & 10.9',
    content: `[STATEMENT]
(a) (**Exercise 10.7**) In a double-slit experiment, the angular width of a fringe is found to be $0.2^\\circ$ on a screen placed $1\\text{ m}$ away. The wavelength of light used is $600\\text{ nm}$. What will be the angular width of the fringe if the entire experimental apparatus is immersed in water? Take refractive index of water to be $\\frac{4}{3}$.
(b) (**Exercise 10.9**) A parallel beam of light of wavelength $500\\text{ nm}$ falls on a narrow slit and the resulting diffraction pattern is observed on a screen $1\\text{ m}$ away. It is observed that the first minimum is at a distance of $2.5\\text{ mm}$ from the centre of the screen. Find the width of the slit.
[/STATEMENT]

[DERIVATION]
**Part (a): Angular Fringe Width When YDSE Apparatus is Immersed in Water**
**Given Data:**
- Angular fringe width in air, $\\theta_{\\text{air}} = 0.2^\\circ$
- Refractive index of water, $n = \\frac{4}{3}$

In air, the angular fringe width is:
$$\\theta_{\\text{air}} = \\frac{\\lambda_{\\text{air}}}{d}$$
When the entire apparatus is immersed in water of refractive index $n$, the wavelength of light shrinks to $\\lambda_{\\text{water}} = \\frac{\\lambda_{\\text{air}}}{n}$, while the geometric slit separation $d$ remains unchanged. Therefore, the new angular fringe width $\\theta_{\\text{water}}$ is:
$$\\theta_{\\text{water}} = \\frac{\\lambda_{\\text{water}}}{d} = \\frac{\\lambda_{\\text{air}}}{n d} = \\frac{\\theta_{\\text{air}}}{n}$$
Substituting $\\theta_{\\text{air}} = 0.2^\\circ$ and $n = \\frac{4}{3}$:
$$\\theta_{\\text{water}} = \\frac{0.2^\\circ}{4/3} = \\frac{0.6^\\circ}{4} = 0.15^\\circ$$
*(Note: Neither $\\lambda = 600\\text{ nm}$ nor $D = 1\\text{ m}$ is even needed because $\\theta' = \\frac{\\theta}{n}$ directly!)*

---

**Part (b): Single-Slit Width ($a$) from First Diffraction Minimum**
**Given Data:**
- Wavelength, $\\lambda = 500\\text{ nm} = 5 \\times 10^{-7}\\text{ m}$
- Screen distance, $D = 1\\text{ m}$
- Position of first minimum ($n = 1$), $y_1 = 2.5\\text{ mm} = 2.5 \\times 10^{-3}\\text{ m}$

For the first diffraction minimum ($n = 1$):
$$a \\sin\\theta_1 = 1 \\cdot \\lambda \\implies a \\left(\\frac{y_1}{D}\\right) = \\lambda$$
Solving for the slit width $a$:
$$a = \\frac{\\lambda D}{y_1} = \\frac{(5 \\times 10^{-7}\\text{ m}) \\times (1\\text{ m})}{2.5 \\times 10^{-3}\\text{ m}} = 2 \\times 10^{-4}\\text{ m} = 0.2\\text{ mm}$$
[/DERIVATION]

[RESULT]
**(a) Angular fringe width in water:** $\\theta_{\\text{water}} = 0.15^\\circ$
**(b) Width of the single slit:** $a = 0.2\\text{ mm}$
[/RESULT]

[TIP]
**Universal Scaling Rule in a Dielectric Liquid ($n$):** Whenever a YDSE or single-slit diffraction setup is completely immersed in a transparent liquid of refractive index $n$, **both linear fringe width ($\\beta' = \\frac{\\beta}{n}$) and angular fringe width ($\\theta' = \\frac{\\theta}{n}$) shrink by a factor of $n$**.
[/TIP]`,
  },

  /* ========================================================================
     4. REFERENCE & COMPETITIVE EDGE PROBLEMS (2 PROBLEMS)
     ======================================================================== */
  {
    id: 'xii-10-comp-1',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'competitive',
    title: 'Halliday, Resnick & Walker: Optical Path Length & Fringe Shift by a Thin Transparent Sheet in YDSE',
    sourceBadge: 'Halliday, Resnick & Walker — Ch. 35',
    content: `[STATEMENT]
(*Adapted from Halliday, Resnick & Walker, Fundamentals of Physics*)
In a Young's double-slit experiment with slit separation $d$ and screen distance $D$, a thin transparent mica/glass plate of thickness $t$ and refractive index $\\mu$ is introduced in the path of the beam emerging from the upper slit $S_1$.
(a) Prove that the introduction of the plate increases the **optical path length** of ray $S_1 P$ by $\\Delta x_{\\text{opt}} = (\\mu - 1)t$.
(b) Derive the expression for the lateral shift $\\Delta y$ of the entire interference fringe pattern and the number of fringes $N$ that cross the center $O$.
(c) If a mica sheet ($\\mu = 1.5$) of thickness $t = 2.4\\,\\mu\\text{m}$ shifts the central maximum to the position previously occupied by the $3^{\\text{rd}}$ bright fringe, find the wavelength $\\lambda$ of the monochromatic light used.
[/STATEMENT]

[DERIVATION]
**Part (a): Optical Path Length Difference $\\Delta x_{\\text{opt}} = (\\mu - 1)t$**
When light travels through a plate of thickness $t$ and refractive index $\\mu$, its speed decreases from $c$ to $v = \\frac{c}{\\mu}$.
- The time taken by light to traverse thickness $t$ in the medium is:
  $$\\Delta t = \\frac{t}{v} = \\frac{\\mu t}{c}$$
- In this same time $\\Delta t$, light in vacuum/air would have travelled an equivalent **optical path length** of $c \\Delta t = \\mu t$.
- Since the plate replaces an air column of geometrical thickness $t$, the **net increase in optical path length** along $S_1 P$ is:
  $$\\Delta x_{\\text{opt}} = \\mu t - t = (\\mu - 1)t \\quad \\text{--- (Equation 1)}$$

---

**Part (b): Lateral Fringe Shift ($\\Delta y$) & Number of Fringes Shifted ($N$)**
For any point $P$ at height $y$ above the geometric center $O$ on the screen, the geometrical path $S_2 P$ is longer than $S_1 P$ by $\\frac{y d}{D}$. With the sheet placed in front of the upper slit $S_1$, the net optical path difference at $P$ becomes:
$$\\Delta x_{\\text{net}} = (S_2 P)_{\\text{opt}} - (S_1 P)_{\\text{opt}} = \\frac{y d}{D} - (\\mu - 1)t$$
The new **central bright maximum** ($0^{\\text{th}}$ order fringe) forms at the point $y_0'$ where $\\Delta x_{\\text{net}} = 0$:
$$\\frac{y_0' d}{D} - (\\mu - 1)t = 0 \\implies \\Delta y = y_0' = \\frac{(\\mu - 1)t D}{d} \\quad (\\text{upwards, towards } S_1)$$

Since the fringe width is $\\beta = \\frac{\\lambda D}{d} \\implies \\frac{D}{d} = \\frac{\\beta}{\\lambda}$, we can write the fringe shift in terms of $\\beta$:
$$\\Delta y = \\frac{(\\mu - 1)t}{\\lambda}\\beta$$
And the **number of fringes ($N$) shifted** across the center is:
$$N = \\frac{\\Delta y}{\\beta} = \\frac{(\\mu - 1)t}{\\lambda} \\quad \\text{--- (Equation 2)}$$

---

**Part (c): Numerical Evaluation of Wavelength ($\\lambda$)**
Given $\\mu = 1.5$, $t = 2.4\\,\\mu\\text{m} = 2.4 \\times 10^{-6}\\text{ m}$, and the central maximum shifts to the position of the $3^{\\text{rd}}$ bright fringe ($N = 3$):
$$N = \\frac{(\\mu - 1)t}{\\lambda} \\implies \\lambda = \\frac{(\\mu - 1)t}{N}$$
$$\\lambda = \\frac{(1.5 - 1) \\times 2.4 \\times 10^{-6}\\text{ m}}{3} = \\frac{1.2 \\times 10^{-6}}{3} = 4.0 \\times 10^{-7}\\text{ m} = 400\\text{ nm}$$
[/DERIVATION]

[RESULT]
$$\\Delta x_{\\text{opt}} = (\\mu - 1)t, \\qquad \\Delta y = \\frac{(\\mu - 1)t D}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\beta, \\qquad N = \\frac{(\\mu - 1)t}{\\lambda}$$
**For Part (c):** $\\lambda = 400\\text{ nm}$
[/RESULT]

[TIP]
**Direction of Shift & Fringe Width Invariance:**
1. The entire fringe pattern always shifts **towards the slit in front of which the transparent plate is introduced** (because that ray is delayed, so the point of equal travel time moves closer to that slit).
2. The **fringe width $\\beta = \\frac{\\lambda D}{d}$ remains completely unchanged** upon inserting the thin sheet.
[/TIP]`,
  },

  {
    id: 'xii-10-comp-2',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'competitive',
    title: 'Serway & Jewett: Ratio of Maximum to Minimum Intensity in Terms of Slit Widths & Amplitudes',
    sourceBadge: 'Serway & Jewett — Ch. 37',
    content: `[STATEMENT]
(*Adapted from Serway & Jewett, Physics for Scientists and Engineers*)
In a Young's double-slit experiment, the two slits $S_1$ and $S_2$ have unequal widths $w_1$ and $w_2$, so that the light intensities emerging from them are directly proportional to their widths ($I_1 \\propto w_1$ and $I_2 \\propto w_2$).
(a) Prove that the ratio of maximum intensity to minimum intensity in the interference pattern is given by:
$$\\frac{I_{\\text{max}}}{I_{\\text{min}}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\left(\\frac{\\sqrt{w_1} + \\sqrt{w_2}}{\\sqrt{w_1} - \\sqrt{w_2}}\\right)^2$$
(b) If the width of one slit is **four times** the width of the other ($w_1 = 4 w_2$), calculate the ratio $\\frac{I_{\\text{max}}}{I_{\\text{min}}}$ and the **fringe visibility** $V = \\frac{I_{\\text{max}} - I_{\\text{min}}}{I_{\\text{max}} + I_{\\text{min}}}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of the Intensity Ratio Formula**
Let $a_1$ and $a_2$ be the electric field amplitudes of the waves arriving from slits $S_1$ and $S_2$ of widths $w_1$ and $w_2$.
Since the radiant power (and hence intensity $I$) passing through a narrow slit is directly proportional to the slit width $w$, while wave intensity is proportional to the square of amplitude ($I \\propto a^2$):
$$\\frac{I_1}{I_2} = \\frac{w_1}{w_2} = \\frac{a_1^2}{a_2^2} \\implies \\frac{a_1}{a_2} = \\sqrt{\\frac{I_1}{I_2}} = \\sqrt{\\frac{w_1}{w_2}} \\quad \\text{--- (Equation 1)}$$

- At **constructive interference maxima** ($\phi = 2n\\pi$), the amplitudes add in phase:
  $$A_{\\text{max}} = a_1 + a_2 \\implies I_{\\text{max}} = k(a_1 + a_2)^2 = \\left(\\sqrt{I_1} + \\sqrt{I_2}\\right)^2$$
- At **destructive interference minima** ($\phi = (2n+1)\\pi$), the amplitudes oppose in phase:
  $$A_{\\text{min}} = |a_1 - a_2| \\implies I_{\\text{min}} = k(a_1 - a_2)^2 = \\left(\\sqrt{I_1} - \\sqrt{I_2}\\right)^2$$

Taking the ratio of $I_{\\text{max}}$ to $I_{\\text{min}}$:
$$\\frac{I_{\\text{max}}}{I_{\\text{min}}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\left(\\frac{\\frac{a_1}{a_2} + 1}{\\frac{a_1}{a_2} - 1}\\right)^2 = \\left(\\frac{\\sqrt{w_1} + \\sqrt{w_2}}{\\sqrt{w_1} - \\sqrt{w_2}}\\right)^2 \\quad \\text{--- (Equation 2)}$$

---

**Part (b): Numerical Evaluation for $w_1 = 4 w_2$**
1. **Amplitude Ratio ($r = \\frac{a_1}{a_2}$):**
   $$\\frac{w_1}{w_2} = 4 \\implies \\frac{a_1}{a_2} = \\sqrt{\\frac{w_1}{w_2}} = \\sqrt{4} = 2$$
2. **Ratio of Maximum to Minimum Intensity:**
   $$\\frac{I_{\\text{max}}}{I_{\\text{min}}} = \\left(\\frac{2 + 1}{2 - 1}\\right)^2 = \\left(\\frac{3}{1}\\right)^2 = \\frac{9}{1} = 9 : 1$$
3. **Fringe Visibility (Contrast $V$):**
   $$V = \\frac{I_{\\text{max}} - I_{\\text{min}}}{I_{\\text{max}} + I_{\\text{min}}} = \\frac{9 - 1}{9 + 1} = \\frac{8}{10} = 0.8 \\text{ (or } 80\\%\\text{)}$$
   *(Equivalently, $V = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2} = \\frac{2 a_1 a_2}{a_1^2 + a_2^2} = \\frac{2(2)(1)}{2^2 + 1^2} = \\frac{4}{5} = 0.8$).*
[/DERIVATION]

[RESULT]
$$\\frac{I_1}{I_2} = \\frac{w_1}{w_2} = \\frac{a_1^2}{a_2^2}, \\qquad \\frac{I_{\\text{max}}}{I_{\\text{min}}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = 9 : 1, \\qquad V = 0.8$$
[/RESULT]

[TIP]
**Componendo-Dividendo Shortcut for Inverse Problems:** If you are given $\\frac{I_{\\text{max}}}{I_{\\text{min}}} = \\frac{9}{1}$, take the square root first:
$$\\frac{a_1 + a_2}{a_1 - a_2} = \\sqrt{\\frac{9}{1}} = \\frac{3}{1} \\quad \\stackrel{\\text{C\\&D}}{\\Longrightarrow} \\quad \\frac{a_1}{a_2} = \\frac{3 + 1}{3 - 1} = 2 \\implies \\frac{I_1}{I_2} = \\frac{w_1}{w_2} = 2^2 = 4 : 1$$
[/TIP]`,
  },
];
