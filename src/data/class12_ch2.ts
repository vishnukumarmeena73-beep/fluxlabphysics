import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciCharge,
  sciDot,
  sciGrid,
  sciPanel,
  sciPill,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH2_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch2-notes';

export const CLASS12_CH2_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  POTENTIAL_POINT_CHARGE: {
    caption:
      'Bringing a unit positive test charge from $\\infty$ to point $P$ at distance $r$ against the radial electrostatic field $\\vec{E}$ of source charge $+Q$, alongside $V(r) \\propto 1/r$ vs $E(r) \\propto 1/r^2$.',
    svg: sciSvg(
      'c12-ch2-ppc',
      `
      ${sciPanel(20, 20, 354, 318, '(a) Work Moving q₀ = +1 C from ∞ to P(r)', { accent: SCI_PALETTE.ink })}
      ${sciPanel(390, 20, 230, 318, '(b) V ∝ 1/r vs E ∝ 1/r²', { accent: SCI_PALETTE.blueDark })}

      <!-- Left Panel: Equipotential concentric arcs centered at O(68, 166) -->
      <path d="M 152 104 A 104 104 0 0 1 152 228" fill="none" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4 4"/>
      <path d="M 186 80 A 144 144 0 0 1 186 252" fill="none" stroke="#bfdbfe" stroke-width="1.3" stroke-dasharray="4 4"/>
      ${sciPill(126, 76, 'Equipotentials (V = const)', { anchor: 'start', fontSize: 10.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 148, h: 22 })}

      <!-- Radial line from +Q to Infinity -->
      <line x1="68" y1="166" x2="360" y2="166" stroke="${SCI_PALETTE.light}" stroke-width="1.6" stroke-dasharray="5 4"/>
      <text x="358" y="150" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" fill="${SCI_PALETTE.muted}">to ∞</text>

      <!-- Source Charge +Q -->
      ${sciCharge(68, 166, '+')}
      <text x="68" y="196" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}">+Q (O)</text>

      <!-- Point P(r), B(x+dx), A(x) -->
      ${sciDot(172, 166, SCI_PALETTE.ink, 4.2)}
      ${sciPill(172, 140, 'P', { fontFamily: SCI_FONT_SERIF, fontSize: 15, fontWeight: 700, w: 26, h: 22 })}

      ${sciDot(224, 166, SCI_PALETTE.emerald, 3.8)}
      <text x="224" y="188" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">B</text>

      ${sciDot(282, 166, SCI_PALETTE.blue, 4.2)}
      <text x="282" y="190" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">A (q₀ = +1)</text>

      <!-- Step dx inward and Field E outward -->
      <line x1="280" y1="136" x2="228" y2="136" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch2-ppc-arr-emerald)"/>
      ${sciPill(254, 114, 'dx⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 36, h: 22 })}

      <line x1="286" y1="166" x2="350" y2="166" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch2-ppc-arr-rose)"/>
      ${sciPill(324, 190, 'E⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 32, h: 22 })}

      <!-- Radial dimension brackets r and x -->
      <line x1="68" y1="204" x2="68" y2="306" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="172" y1="174" x2="172" y2="254" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="282" y1="196" x2="282" y2="306" stroke="#cbd5e1" stroke-width="1.2"/>

      <line x1="72" y1="244" x2="168" y2="244" stroke="${SCI_PALETTE.ink}" stroke-width="1.5" marker-start="url(#c12-ch2-ppc-arr-slate)" marker-end="url(#c12-ch2-ppc-arr-slate)"/>
      ${sciPill(120, 244, 'r', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14.5, w: 26, h: 20 })}

      <line x1="72" y1="296" x2="278" y2="296" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" marker-start="url(#c12-ch2-ppc-arr-muted)" marker-end="url(#c12-ch2-ppc-arr-muted)"/>
      ${sciPill(175, 296, 'x', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14.5, color: SCI_PALETTE.muted, w: 26, h: 20 })}

      <!-- Right Panel: V(r) vs E(r) Plot -->
      ${sciGrid(434, 82, 598, 282, 4, 4)}
      <path d="M 444 102 C 464 166, 512 222, 594 246 L 594 282 L 444 282 Z" fill="url(#c12-ch2-ppc-grad-area-blue)"/>
      <path d="M 444 102 C 464 166, 512 222, 594 246" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 448 84 C 460 156, 496 248, 594 270" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" stroke-dasharray="6 3" stroke-linecap="round"/>
      <line x1="464" y1="152" x2="464" y2="282" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>
      ${sciDot(464, 152, SCI_PALETTE.ink, 3.8)}

      <line x1="434" y1="282" x2="602" y2="282" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch2-ppc-arr-slate)"/>
      <line x1="434" y1="282" x2="434" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch2-ppc-arr-slate)"/>
      <text x="424" y="82" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}">V, E</text>
      <text x="464" y="298" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="600" fill="${SCI_PALETTE.muted}">r = 1</text>
      <text x="540" y="318" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="600" fill="${SCI_PALETTE.ink}">Distance r</text>
      ${sciPill(544, 146, 'V ∝ 1/r', { fontFamily: SCI_FONT_SERIF, fontSize: 13.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 66, h: 22 })}
      ${sciPill(544, 198, 'E ∝ 1/r²', { fontFamily: SCI_FONT_SERIF, fontSize: 13.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 66, h: 22 })}
      `
    ),
  },

  POTENTIAL_DIPOLE: {
    caption:
      'Geometry for calculating electrostatic potential $V(r,\\theta)$ due to an electric dipole $\\vec{p} = q(2a)\\hat{p}$ at a general point $P$, axial line ($\\theta = 0^\\circ, 180^\\circ$), and equatorial plane ($\\theta = 90^\\circ, V = 0$).',
    svg: sciSvg(
      'c12-ch2-pd',
      `
      <!-- Equatorial and Axial Dashed Reference Axes -->
      <line x1="56" y1="248" x2="582" y2="248" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="6 4"/>
      <line x1="222" y1="54" x2="222" y2="292" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="6 4"/>
      ${sciPill(222, 42, 'Equatorial Plane (θ = 90°, V = 0)', { fontSize: 11.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 214, h: 24 })}
      ${sciPill(580, 272, 'Axial Line (θ = 0°)', { anchor: 'end', fontSize: 11.5, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 128, h: 24 })}

      <!-- Dipole rod connecting A(-q) and B(+q) -->
      <line x1="132" y1="248" x2="312" y2="248" stroke="${SCI_PALETTE.ink}" stroke-width="3.2"/>
      <circle cx="222" cy="248" r="3.8" fill="${SCI_PALETTE.ink}"/>
      <text x="222" y="270" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>

      <!-- Distance rays r2, r1 and r vector to General Point P(462, 86) -->
      <line x1="132" y1="248" x2="462" y2="86" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" stroke-dasharray="5 3"/>
      <line x1="312" y1="248" x2="462" y2="86" stroke="${SCI_PALETTE.rose}" stroke-width="1.7" stroke-dasharray="5 3"/>
      <line x1="222" y1="248" x2="454" y2="91" stroke="${SCI_PALETTE.ink}" stroke-width="2.4" marker-end="url(#c12-ch2-pd-arr-slate)"/>

      ${sciPill(292, 152, 'r<tspan baseline-shift="sub" font-size="75%">2</tspan>', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 30, h: 22 })}
      ${sciPill(346, 174, 'r⃗ = r r̂', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.ink, w: 58, h: 24 })}
      ${sciPill(402, 174, 'r<tspan baseline-shift="sub" font-size="75%">1</tspan>', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 30, h: 22 })}

      <!-- Angle theta arc at O -->
      <path d="M 270 248 A 48 48 0 0 0 262 221" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2"/>
      ${sciPill(282, 232, 'θ', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.emeraldDark, w: 26, h: 22 })}

      <!-- Dipole Moment Vector p below -->
      <line x1="160" y1="308" x2="282" y2="308" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch2-pd-arr-emerald)"/>
      ${sciPill(296, 308, 'p⃗ = q(2a) p̂', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 102, h: 24 })}

      <!-- Half-lengths a, a -->
      <text x="177" y="240" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" fill="${SCI_PALETTE.muted}">a</text>
      <text x="267" y="240" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" fill="${SCI_PALETTE.muted}">a</text>

      <!-- Charges -q and +q -->
      ${sciCharge(132, 248, '−')}
      <text x="132" y="278" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">A (−q)</text>
      ${sciCharge(312, 248, '+')}
      <text x="312" y="278" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}">B (+q)</text>

      <!-- Point P -->
      ${sciDot(462, 86, SCI_PALETTE.ink, 4.5)}
      ${sciPill(478, 86, 'P (r, θ)', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 15.5, fontWeight: 700, w: 66, h: 26 })}
      `
    ),
  },

  POTENTIAL_ENERGY_SYSTEM: {
    caption:
      'Electrostatic assembly of three point charges $q_1, q_2, q_3$ at position vectors $\\vec{r}_1, \\vec{r}_2, \\vec{r}_3$ with mutual separations $r_{12}, r_{23}, r_{13}$.',
    svg: sciSvg(
      'c12-ch2-pes',
      `
      ${sciGrid(76, 48, 574, 306, 5, 4)}
      <polygon points="216,214 468,224 336,84" fill="#f8fafc" fill-opacity="0.78"/>

      <line x1="76" y1="306" x2="76" y2="44" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch2-pes-arr-slate)"/>
      <line x1="76" y1="306" x2="578" y2="306" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch2-pes-arr-slate)"/>
      <circle cx="76" cy="306" r="3.5" fill="${SCI_PALETTE.ink}"/>
      <text x="62" y="322" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>
      <text x="64" y="54" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">y</text>
      <text x="578" y="324" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">x</text>

      <!-- Position vectors from Origin O -->
      <line x1="76" y1="306" x2="202" y2="223" stroke="${SCI_PALETTE.ink}" stroke-width="1.9" marker-end="url(#c12-ch2-pes-arr-slate)"/>
      <line x1="76" y1="306" x2="452" y2="227" stroke="${SCI_PALETTE.ink}" stroke-width="1.9" marker-end="url(#c12-ch2-pes-arr-slate)"/>
      <line x1="76" y1="306" x2="324" y2="95" stroke="${SCI_PALETTE.ink}" stroke-width="1.9" marker-end="url(#c12-ch2-pes-arr-slate)"/>

      ${sciPill(126, 246, 'r⃗_{1}', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.ink, w: 34, h: 22 })}
      ${sciPill(322, 276, 'r⃗_{2}', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.ink, w: 34, h: 22 })}
      ${sciPill(180, 150, 'r⃗_{3}', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.ink, w: 34, h: 22 })}

      <!-- Mutual separation edges -->
      <line x1="216" y1="214" x2="468" y2="224" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" stroke-dasharray="6 3"/>
      <line x1="468" y1="224" x2="336" y2="84" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" stroke-dasharray="6 3"/>
      <line x1="216" y1="214" x2="336" y2="84" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" stroke-dasharray="6 3"/>

      ${sciPill(344, 219, 'r<tspan baseline-shift="sub" font-size="75%">12</tspan>', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 34, h: 22 })}
      ${sciPill(414, 150, 'r<tspan baseline-shift="sub" font-size="75%">23</tspan>', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 34, h: 22 })}
      ${sciPill(274, 146, 'r<tspan baseline-shift="sub" font-size="75%">13</tspan>', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 34, h: 22 })}

      <!-- Three Charges -->
      ${sciCharge(216, 214, '+')}
      ${sciPill(216, 184, 'q<tspan baseline-shift="sub" font-size="75%">1</tspan>', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, w: 34, h: 22 })}

      ${sciCharge(468, 224, '+')}
      ${sciPill(498, 224, 'q<tspan baseline-shift="sub" font-size="75%">2</tspan>', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, w: 34, h: 22 })}

      ${sciCharge(336, 84, '+')}
      ${sciPill(336, 54, 'q<tspan baseline-shift="sub" font-size="75%">3</tspan>', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.emeraldDark, w: 34, h: 22 })}

      ${sciPill(576, 62, 'Total U = U<tspan baseline-shift="sub" font-size="75%">12</tspan> + U<tspan baseline-shift="sub" font-size="75%">23</tspan> + U<tspan baseline-shift="sub" font-size="75%">13</tspan>', { anchor: 'end', fontSize: 12, color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 176, h: 26 })}
      `
    ),
  },

  DIPOLE_POTENTIAL_ENERGY: {
    caption:
      'Work done in rotating an electric dipole $\\vec{p}$ from reference orientation $\\theta_0 = 90^\\circ$ to angle $\\theta$ in a uniform external electric field $\\vec{E}$, giving $U(\\theta) = -\\vec{p}\\cdot\\vec{E}$.',
    svg: sciSvg(
      'c12-ch2-dpe',
      `
      <!-- Uniform External Electric Field -->
      <g stroke="#cbd5e1" stroke-width="1.6" marker-end="url(#c12-ch2-dpe-arr-muted)">
        <line x1="60" y1="68" x2="574" y2="68"/>
        <line x1="60" y1="124" x2="574" y2="124"/>
        <line x1="60" y1="180" x2="574" y2="180"/>
        <line x1="60" y1="236" x2="574" y2="236"/>
        <line x1="60" y1="292" x2="574" y2="292"/>
      </g>
      ${sciPill(574, 46, 'Uniform Field E⃗', { anchor: 'end', fontSize: 12, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 120, h: 24 })}

      <!-- Vertical Reference Line theta_0 = 90 deg -->
      <line x1="300" y1="54" x2="300" y2="304" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
      ${sciPill(300, 44, 'Reference θ₀ = 90° (U = 0)', { fontSize: 11.5, color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 184, h: 24 })}

      <!-- Projections showing a cos(theta) along E -->
      <line x1="394" y1="118" x2="394" y2="180" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="3 3"/>
      <line x1="206" y1="242" x2="206" y2="180" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="3 3"/>
      ${sciPill(350, 198, 'a cosθ', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14, color: SCI_PALETTE.muted, w: 54, h: 22 })}

      <!-- Rotation arc from theta_0 = 90 to theta -->
      <path d="M 300 96 A 84 84 0 0 1 369 134" fill="none" stroke="${SCI_PALETTE.violet}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#c12-ch2-dpe-arr-violet)"/>

      <!-- Dipole rod -->
      <line x1="206" y1="242" x2="394" y2="118" stroke="${SCI_PALETTE.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="206" y1="242" x2="394" y2="118" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="300" cy="180" r="4" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>
      <text x="284" y="176" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>

      <!-- Angle theta at center -->
      <path d="M 346 180 A 46 46 0 0 0 338 155" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9"/>
      ${sciPill(356, 166, 'θ', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.emeraldDark, w: 26, h: 22 })}

      <!-- Dipole vector p -->
      <line x1="238" y1="221" x2="354" y2="144" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-end="url(#c12-ch2-dpe-arr-emerald)"/>
      ${sciPill(252, 134, 'p⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 32, h: 24 })}

      <!-- Forces on +q and -q -->
      <line x1="394" y1="118" x2="512" y2="118" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch2-dpe-arr-rose)"/>
      ${sciPill(476, 94, 'F⃗_{+} = +qE⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 86, h: 25 })}

      <line x1="206" y1="242" x2="88" y2="242" stroke="${SCI_PALETTE.blue}" stroke-width="2.8" marker-end="url(#c12-ch2-dpe-arr-blue)"/>
      ${sciPill(124, 214, 'F⃗_{-} = −qE⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 86, h: 25 })}

      ${sciCharge(206, 242, '−')}
      ${sciPill(206, 274, '−q', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, w: 36, h: 22 })}
      ${sciCharge(394, 118, '+')}
      ${sciPill(394, 150, '+q', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, w: 36, h: 22 })}

      ${sciPill(574, 314, 'U(θ) = −p⃗·E⃗ = −pE cosθ', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontSize: 14, color: SCI_PALETTE.violet, bg: '#f5f3ff', border: '#c4b5fd', w: 186, h: 26 })}
      `
    ),
  },

  PARALLEL_PLATE_CAPACITOR: {
    caption:
      'Parallel-plate capacitor with conducting plates of area $A$ and separation $d$, carrying surface charge densities $+\\sigma$ and $-\\sigma$ with uniform interior field $\\vec{E} = (\\sigma/\\varepsilon_0)\\hat{n}$.',
    svg: sciSvg(
      'c12-ch2-ppc2',
      `
      <!-- Conducting Plates -->
      <rect x="200" y="72" width="22" height="196" rx="4" fill="url(#c12-ch2-ppc2-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      ${sciPill(192, 46, 'Plate 1 (+Q, +σ)', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 122, h: 24 })}
      <g font-family="${SCI_FONT_SANS}" font-size="13" font-weight="800" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">
        <text x="211" y="96">+</text><text x="211" y="128">+</text><text x="211" y="160">+</text>
        <text x="211" y="192">+</text><text x="211" y="224">+</text><text x="211" y="256">+</text>
      </g>

      <rect x="418" y="72" width="22" height="196" rx="4" fill="url(#c12-ch2-ppc2-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2.2"/>
      ${sciPill(448, 46, 'Plate 2 (−Q, −σ)', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 122, h: 24 })}
      <g font-family="${SCI_FONT_SANS}" font-size="14" font-weight="800" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">
        <text x="429" y="96">−</text><text x="429" y="128">−</text><text x="429" y="160">−</text>
        <text x="429" y="192">−</text><text x="429" y="224">−</text><text x="429" y="256">−</text>
      </g>

      <!-- Edge Fringing Field Arcs (top & bottom) -->
      <path d="M 222 76 C 280 56, 360 56, 412 74" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity="0.7" marker-end="url(#c12-ch2-ppc2-arr-rose)"/>
      <path d="M 222 264 C 280 284, 360 284, 412 266" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity="0.7" marker-end="url(#c12-ch2-ppc2-arr-rose)"/>

      <!-- Uniform Interior Field Lines -->
      <g stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch2-ppc2-arr-rose)">
        <line x1="230" y1="96" x2="408" y2="96"/>
        <line x1="230" y1="133" x2="408" y2="133"/>
        <line x1="230" y1="170" x2="408" y2="170"/>
        <line x1="230" y1="207" x2="408" y2="207"/>
        <line x1="230" y1="244" x2="408" y2="244"/>
      </g>
      ${sciPill(320, 170, 'E⃗ = (σ / ε₀) n̂', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.roseDark, bg: '#ffffff', border: '#fda4af', w: 118, h: 28 })}

      <!-- Outer Zero Field Regions -->
      ${sciPill(114, 170, 'Region I: E⃗ = 0', { fontSize: 12, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 116, h: 26 })}
      ${sciPill(528, 170, 'Region III: E⃗ = 0', { fontSize: 12, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 122, h: 26 })}
      ${sciPill(134, 248, 'Plate Area A', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 13.5, color: SCI_PALETTE.ink, w: 94, h: 24 })}

      <!-- Separation d Dimension Arrow -->
      <line x1="222" y1="274" x2="222" y2="320" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="418" y1="274" x2="418" y2="320" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="226" y1="312" x2="414" y2="312" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-start="url(#c12-ch2-ppc2-arr-slate)" marker-end="url(#c12-ch2-ppc2-arr-slate)"/>
      ${sciPill(320, 312, 'd', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15.5, color: SCI_PALETTE.ink, w: 28, h: 22 })}
      `
    ),
  },

  CAPACITOR_DIELECTRIC_SLAB: {
    caption:
      'Parallel-plate capacitor of separation $d$ partially filled with a dielectric slab of thickness $t < d$ and dielectric constant $K$, showing free field $\\vec{E}_0$ in air and reduced field $\\vec{E} = \\vec{E}_0 / K$ inside the polarized dielectric.',
    svg: sciSvg(
      'c12-ch2-cds',
      `
      <!-- Conducting Plates -->
      <rect x="96" y="70" width="22" height="190" rx="4" fill="url(#c12-ch2-cds-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      ${sciPill(107, 46, '+Q (+σ)', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 80, h: 24 })}
      <g font-family="${SCI_FONT_SANS}" font-size="13" font-weight="800" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">
        <text x="107" y="96">+</text><text x="107" y="130">+</text><text x="107" y="164">+</text>
        <text x="107" y="198">+</text><text x="107" y="232">+</text><text x="107" y="254">+</text>
      </g>

      <rect x="522" y="70" width="22" height="190" rx="4" fill="url(#c12-ch2-cds-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2.2"/>
      ${sciPill(533, 46, '−Q (−σ)', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 80, h: 24 })}
      <g font-family="${SCI_FONT_SANS}" font-size="14" font-weight="800" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">
        <text x="533" y="96">−</text><text x="533" y="130">−</text><text x="533" y="164">−</text>
        <text x="533" y="198">−</text><text x="533" y="232">−</text><text x="533" y="254">−</text>
      </g>

      <!-- Polarized Dielectric Slab -->
      <rect x="230" y="72" width="180" height="186" rx="6" fill="url(#c12-ch2-cds-grad-dielectric)" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2"/>
      ${sciPill(320, 46, 'Dielectric Slab (Constant K)', { fontSize: 12, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 184, h: 24 })}

      <!-- Bound Surface Charges -->
      <g font-family="${SCI_FONT_SANS}" font-size="12" font-weight="800" fill="${SCI_PALETTE.blueDark}">
        <text x="236" y="96">−σ<tspan baseline-shift="sub" font-size="75%">p</tspan></text>
        <text x="242" y="140">−</text><text x="242" y="182">−</text><text x="242" y="236">−</text>
      </g>
      <g font-family="${SCI_FONT_SANS}" font-size="12" font-weight="800" fill="${SCI_PALETTE.roseDark}" text-anchor="end">
        <text x="404" y="96">+σ<tspan baseline-shift="sub" font-size="75%">p</tspan></text>
        <text x="398" y="140">+</text><text x="398" y="182">+</text><text x="398" y="236">+</text>
      </g>

      <!-- Air Gap Field E0 Left & Right -->
      <line x1="126" y1="138" x2="220" y2="138" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch2-cds-arr-rose)"/>
      <line x1="126" y1="210" x2="220" y2="210" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch2-cds-arr-rose)"/>
      ${sciPill(174, 108, 'E⃗_{0} (Air)', { fontSize: 11.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 68, h: 22 })}

      <line x1="420" y1="138" x2="512" y2="138" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch2-cds-arr-rose)"/>
      <line x1="420" y1="210" x2="512" y2="210" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch2-cds-arr-rose)"/>
      ${sciPill(466, 108, 'E⃗_{0} (Air)', { fontSize: 11.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 68, h: 22 })}

      <!-- Induced opposing field Ep and Net Reduced Field E = E0/K -->
      <line x1="378" y1="136" x2="262" y2="136" stroke="${SCI_PALETTE.blue}" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#c12-ch2-cds-arr-blue)"/>
      ${sciPill(320, 112, 'E⃗_{p} (Induced)', { fontSize: 11.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 94, h: 22 })}

      <line x1="258" y1="208" x2="380" y2="208" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch2-cds-arr-emerald)"/>
      ${sciPill(320, 178, 'E⃗ = E⃗_{0} / K', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.emeraldDark, bg: '#ffffff', border: '#6ee7b7', w: 92, h: 24 })}

      <!-- Dimension brackets t and d -->
      <line x1="230" y1="262" x2="230" y2="296" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="410" y1="262" x2="410" y2="296" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="234" y1="288" x2="406" y2="288" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.6" marker-start="url(#c12-ch2-cds-arr-emerald)" marker-end="url(#c12-ch2-cds-arr-emerald)"/>
      ${sciPill(320, 288, 't', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14.5, color: SCI_PALETTE.emeraldDark, w: 24, h: 20 })}

      <line x1="118" y1="264" x2="118" y2="334" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="522" y1="264" x2="522" y2="334" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="122" y1="326" x2="518" y2="326" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-start="url(#c12-ch2-cds-arr-slate)" marker-end="url(#c12-ch2-cds-arr-slate)"/>
      ${sciPill(320, 326, 'Plate Separation d', { fontSize: 11.5, color: SCI_PALETTE.ink, w: 122, h: 22 })}
      `
    ),
  },

  CAPACITOR_ENERGY_STORAGE: {
    caption:
      'Incremental work $dW = V\'\\,dq\' = (q\'/C)\\,dq\'$ done in transferring charge $dq\'$ between capacitor plates and the shaded area under the $V\'$ vs $q\'$ graph representing stored energy $U = \\frac{1}{2}QV$.',
    svg: sciSvg(
      'c12-ch2-ces',
      `
      ${sciPanel(20, 20, 290, 318, '(a) Incremental Charge Transfer dq′', { accent: SCI_PALETTE.ink })}
      ${sciPanel(328, 20, 292, 318, '(b) V′ vs q′ Graph (Area = ½ QV)', { accent: SCI_PALETTE.blueDark })}

      <!-- Left Panel: Plates and dq' Packet -->
      <rect x="64" y="88" width="18" height="176" rx="4" fill="url(#c12-ch2-ces-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="73" y="76" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}">+q′</text>

      <rect x="248" y="88" width="18" height="176" rx="4" fill="url(#c12-ch2-ces-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="257" y="76" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}">−q′</text>

      <!-- Instantaneous E' vectors -->
      <line x1="90" y1="112" x2="240" y2="112" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch2-ces-arr-rose)"/>
      <line x1="90" y1="242" x2="240" y2="242" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch2-ces-arr-rose)"/>
      ${sciPill(165, 92, 'Field E⃗′', { fontFamily: SCI_FONT_SERIF, fontSize: 14, color: SCI_PALETTE.roseDark, w: 66, h: 22 })}

      <!-- Moving packet dq' against E' -->
      <line x1="238" y1="176" x2="94" y2="176" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#c12-ch2-ces-arr-emerald)"/>
      <circle cx="176" cy="176" r="10" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="2"/>
      <text x="176" y="180" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="800" fill="${SCI_PALETTE.emeraldDark}">+</text>
      ${sciPill(165, 146, 'dq′ (moved against E⃗′)', { fontSize: 11, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 142, h: 22 })}
      ${sciPill(165, 304, 'dW = V′ dq′ = (q′ / C) dq′', { fontFamily: SCI_FONT_SERIF, fontSize: 14, color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 184, h: 24 })}

      <!-- Right Panel: V' vs q' Area Graph -->
      ${sciGrid(380, 84, 594, 276, 4, 4)}
      <polygon points="380,276 576,276 576,102" fill="url(#c12-ch2-ces-grad-area-blue)"/>
      <rect x="478" y="189" width="18" height="87" fill="#a7f3d0" fill-opacity="0.82" stroke="${SCI_PALETTE.emerald}" stroke-width="1.5"/>

      <line x1="380" y1="276" x2="576" y2="102" stroke="${SCI_PALETTE.blue}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="576" y1="102" x2="576" y2="276" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="380" y1="102" x2="576" y2="102" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4 3"/>
      ${sciDot(576, 102, SCI_PALETTE.blue, 4)}

      <line x1="380" y1="276" x2="598" y2="276" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch2-ces-arr-slate)"/>
      <line x1="380" y1="276" x2="380" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch2-ces-arr-slate)"/>

      <text x="366" y="78" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">V′</text>
      <text x="372" y="106" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">V</text>
      <text x="487" y="295" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">dq′</text>
      <text x="576" y="295" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">Q</text>
      <text x="598" y="294" text-anchor="start" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">q′</text>
      <text x="490" y="320" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="600" fill="${SCI_PALETTE.muted}">Stored Energy = Shaded Area</text>
      ${sciPill(436, 134, 'U = ½ Q V', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 94, h: 24 })}
      `
    ),
  },
};

export const CLASS12_CH2_ENTRIES: PhysicsEntry[] = [
  // =========================================================================
  // 1. CORE DERIVATIONS (7)
  // =========================================================================
  {
    id: 'xii-2-der-1',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '1. Electrostatic Potential due to a Point Charge',
    sourceBadge: '',
    content: `[STATEMENT]
The **electrostatic potential** $V(r)$ at a point $P$ in an electric field is defined as the external work done per unit positive test charge in bringing it slowly (without acceleration) from infinity ($V(\\infty) = 0$) to that point against the electrostatic force:
$$V(r) = \\frac{W_{\\infty \\to P}}{q_0} = -\\int_{\\infty}^{r} \\vec{E} \\cdot d\\vec{r}$$
Derive an expression for the electrostatic potential at a distance $r$ from an isolated point source charge $+Q$.
[/STATEMENT]

[DIAGRAM:POTENTIAL_POINT_CHARGE]

[DERIVATION]
Consider a point charge $+Q$ fixed at the origin $O$. We wish to determine the electrostatic potential $V$ at point $P$ located at radial distance $r$ from $O$.

1. **Electric Field at an Intermediate Point $A$:**
   Let a unit positive test charge ($q_0 = +1\\text{ C}$) be at an intermediate point $A$ on the radial line at distance $x$ from $O$. The outward electrostatic field (and force per unit charge) at $A$ is:
   $$\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{x^2} \\hat{r}$$

2. **Infinitesimal Work Done ($dW$) Over Displacement $d\\vec{x}$:**
   When the unit positive test charge is displaced by an infinitesimal distance $d\\vec{x}$ from $A(x)$ toward $B(x + dx)$ against $\\vec{E}$, the external work done is:
   $$dW = -\\vec{E} \\cdot d\\vec{x} = -E\\,dx\\cos 0^\\circ = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{x^2}\\,dx$$
   *(Here $dx < 0$ as the charge moves inward from $\\infty$ to $r$, making $dW > 0$ for $Q > 0$.)*

3. **Total Work Done in Moving from $x = \\infty$ to $x = r$:**
   Integrating $dW$ between limits $x = \\infty$ and $x = r$:
   $$\\begin{aligned}
   V(r) = W_{\\infty \\to P} &= \\int_{\\infty}^{r} -\\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{x^2}\\,dx \\\\[6pt]
   &= -\\frac{Q}{4\\pi\\varepsilon_0} \\int_{\\infty}^{r} x^{-2}\\,dx \\\\[6pt]
   &= -\\frac{Q}{4\\pi\\varepsilon_0} \\left[ -\\frac{1}{x} \\right]_{\\infty}^{r} = \\frac{Q}{4\\pi\\varepsilon_0} \\left( \\frac{1}{r} - \\frac{1}{\\infty} \\right) \\\\[6pt]
   &= \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{r}
   \\end{aligned}$$
[/DERIVATION]

[RESULT]
$$V(r) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{r}$$
- Electrostatic potential is a **scalar quantity** with SI unit **Volt ($\\text{V} = \\text{J/C}$)**.
- For $Q > 0$, $V(r) > 0$; for $Q < 0$, $V(r) < 0$.
- Spherically concentric surfaces centered at $Q$ are **equipotential surfaces** ($V = \\text{constant}$).
[/RESULT]

[TIP]
**CBSE Graph Comparison ($V$ vs $E$):** Potential falls off as $V \\propto 1/r$, whereas electric field falls off more steeply as $E \\propto 1/r^2$. The two curves intersect at $r = 1\\text{ m}$ where $|V|$ and $|E|$ have the same numerical value $\\frac{|Q|}{4\\pi\\varepsilon_0}$.
[/TIP]`,
  },

  {
    id: 'xii-2-der-2',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '2. Electrostatic Potential on the Axial Line, Equatorial Line, and General Point of an Electric Dipole',
    sourceBadge: '',
    content: `[STATEMENT]
Consider an electric dipole consisting of charges $-q$ at $A$ and $+q$ at $B$ separated by distance $2a$, with dipole moment $\\vec{p} = q(2a)\\hat{p}$ directed from $-q$ to $+q$. Derive the electrostatic potential $V$ at:
1. An **axial point** at distance $r$ from the centre $O$,
2. An **equatorial point** at distance $r$ from $O$, and
3. A **general point** $P(r, \\theta)$ for a short dipole ($r \\gg a$).
[/STATEMENT]

[DIAGRAM:POTENTIAL_DIPOLE]

[DERIVATION]
By the **principle of superposition of scalar potentials**, the net potential at any point $P$ is the algebraic sum of the potentials due to $+q$ and $-q$:
$$V = V_{+q} + V_{-q} = \\frac{1}{4\\pi\\varepsilon_0} \\left( \\frac{q}{r_1} - \\frac{q}{r_2} \\right)$$
where $r_1 = BP$ is the distance of $P$ from $+q$ and $r_2 = AP$ is the distance of $P$ from $-q$.

### Case I: Potential on the Axial Line ($\\theta = 0^\\circ$ or $180^\\circ$)
Let point $P$ lie on the dipole axis at distance $r$ from the centre $O$ on the side of $+q$ ($\\theta = 0^\\circ$).
- Distance from $+q$: $r_1 = r - a$
- Distance from $-q$: $r_2 = r + a$
$$\\begin{aligned}
V_{\\text{axial}} &= \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{1}{r - a} - \\frac{1}{r + a} \\right] = \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{(r + a) - (r - a)}{r^2 - a^2} \\right] \\\\[6pt]
&= \\frac{1}{4\\pi\\varepsilon_0} \\frac{q(2a)}{r^2 - a^2} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^2 - a^2}
\\end{aligned}$$
For a **short dipole** ($r \\gg a$, so $r^2 - a^2 \\approx r^2$):
$$V_{\\text{axial}} = \\pm\\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^2} \\quad (\\text{$+$ on $+q$ side, $-$ on $-q$ side})$$

### Case II: Potential on the Equatorial Line ($\\theta = 90^\\circ$)
Any point $P$ on the perpendicular bisector (equatorial plane) is equidistant from $+q$ and $-q$:
$$r_1 = r_2 = \\sqrt{r^2 + a^2}$$
Therefore:
$$V_{\\text{eq}} = \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{1}{\\sqrt{r^2 + a^2}} - \\frac{1}{\\sqrt{r^2 + a^2}} \\right] = 0$$
The entire equatorial plane of an electric dipole is a **zero-potential equipotential surface** ($V_{\\text{eq}} = 0$), even though the electric field on it is non-zero ($\\vec{E}_{\\text{eq}} \\neq \\vec{0}$).

### Case III: General Point $P(r, \\theta)$ for a Short Dipole ($r \\gg a$)
By geometry (dropping perpendiculars from $A$ and $B$ onto $OP$ for $r \\gg a$):
$$r_1 \\approx r - a\\cos\\theta, \\qquad r_2 \\approx r + a\\cos\\theta$$
Substituting into the superposition expression:
$$\\begin{aligned}
V(r, \\theta) &= \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{1}{r - a\\cos\\theta} - \\frac{1}{r + a\\cos\\theta} \\right] \\\\[6pt]
&= \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{2a\\cos\\theta}{r^2 - a^2\\cos^2\\theta} \\right] \\approx \\frac{1}{4\\pi\\varepsilon_0} \\frac{p\\cos\\theta}{r^2} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}\\cdot\\hat{r}}{r^2}
\\end{aligned}$$
[/DERIVATION]

[RESULT]
- **General Point ($r \\gg a$):** $\\displaystyle V(r, \\theta) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p\\cos\\theta}{r^2} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}\\cdot\\hat{r}}{r^2}$
- **Axial Line ($\\theta = 0^\\circ, 180^\\circ$):** $\\displaystyle V_{\\text{axial}} = \\pm\\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^2 - a^2} \\approx \\pm\\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^2}$
- **Equatorial Plane ($\\theta = 90^\\circ$):** $\\displaystyle V_{\\text{eq}} = 0$ everywhere.
[/RESULT]

[TIP]
**Distinctive Features of Dipole Potential:** Unlike a single point charge ($V \\propto 1/r$, spherically symmetric), the dipole potential falls off faster as $V \\propto 1/r^2$ and is **axially symmetric** (depends on polar angle $\\theta$).
[/TIP]`,
  },

  {
    id: 'xii-2-der-3',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '3. Electrostatic Potential Energy of a System of Two and Three Point Charges',
    sourceBadge: '',
    content: `[STATEMENT]
The **electrostatic potential energy** $U$ of a system of point charges is defined as the total external work required to bring the charges from infinity to their respective locations to assemble the configuration. Derive expressions for the potential energy of (i) a system of two point charges $q_1, q_2$ and (ii) a system of three point charges $q_1, q_2, q_3$.
[/STATEMENT]

[DIAGRAM:POTENTIAL_ENERGY_SYSTEM]

[DERIVATION]
Suppose initially all charges $q_1, q_2, q_3$ are at infinite separation from one another where all potentials are zero.

### Part (i): System of Two Point Charges ($q_1, q_2$)
1. **Bringing First Charge $q_1$ to Position $\\vec{r}_1$:**
   Since no other charge or electric field is present initially in space, no work is required:
   $$W_1 = 0$$
   Once at $\\vec{r}_1$, charge $q_1$ sets up an electrostatic potential at any point $\\vec{r}_2$ given by:
   $$V_1(\\vec{r}_2) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1}{r_{12}}, \\qquad \\text{where } r_{12} = |\\vec{r}_1 - \\vec{r}_2|$$

2. **Bringing Second Charge $q_2$ from $\\infty$ to Position $\\vec{r}_2$:**
   Work done against the electrostatic field of $q_1$ is:
   $$W_2 = q_2 V_1(\\vec{r}_2) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{12}}$$

3. **Potential Energy of the Two-Charge System:**
   $$U_{\\text{2-charges}} = W_1 + W_2 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{12}}$$

### Part (ii): Extending to a System of Three Point Charges ($q_1, q_2, q_3$)
4. **Combined Potential of $q_1$ and $q_2$ at $\\vec{r}_3$:**
   $$V_{1,2}(\\vec{r}_3) = V_1(\\vec{r}_3) + V_2(\\vec{r}_3) = \\frac{1}{4\\pi\\varepsilon_0} \\left( \\frac{q_1}{r_{13}} + \\frac{q_2}{r_{23}} \\right)$$

5. **Bringing Third Charge $q_3$ from $\\infty$ to Position $\\vec{r}_3$:**
   $$W_3 = q_3 V_{1,2}(\\vec{r}_3) = \\frac{1}{4\\pi\\varepsilon_0} \\left( \\frac{q_1 q_3}{r_{13}} + \\frac{q_2 q_3}{r_{23}} \\right)$$

6. **Total Potential Energy of the Three-Charge System:**
   Adding the work done in all three steps ($U = W_1 + W_2 + W_3$):
   $$U = \\frac{1}{4\\pi\\varepsilon_0} \\left( \\frac{q_1 q_2}{r_{12}} + \\frac{q_2 q_3}{r_{23}} + \\frac{q_1 q_3}{r_{13}} \\right)$$
[/DERIVATION]

[RESULT]
- **Two Point Charges:** $\\displaystyle U = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{12}}$
- **Three Point Charges:** $\\displaystyle U = \\frac{1}{4\\pi\\varepsilon_0} \\left( \\frac{q_1 q_2}{r_{12}} + \\frac{q_2 q_3}{r_{23}} + \\frac{q_1 q_3}{r_{13}} \\right)$
- **General $N$-Charge System:** $\\displaystyle U = \\frac{1}{2} \\sum_{i=1}^{N} \\sum_{\\substack{j=1 \\\\ j \\neq i}}^{N} \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_i q_j}{r_{ij}}$ (total of $\\frac{N(N-1)}{2}$ distinct pairs).
[/RESULT]

[TIP]
**Conservative Field Property:** Electrostatic force is conservative, so the total potential energy $U$ is **independent of the path or sequence** in which the charges are brought together. If $U > 0$, net external work was done against mutual repulsion; if $U < 0$, the system is electrostatically bound by attraction.
[/TIP]`,
  },

  {
    id: 'xii-2-der-4',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '4. Electrostatic Potential Energy of an Electric Dipole in a Uniform External Electric Field',
    sourceBadge: '',
    content: `[STATEMENT]
Derive an expression for the electrostatic potential energy $U(\\theta)$ of an electric dipole of dipole moment $\\vec{p}$ placed at an angle $\\theta$ in a uniform external electric field $\\vec{E}$, and identify the orientations of stable and unstable equilibrium.
[/STATEMENT]

[DIAGRAM:DIPOLE_POTENTIAL_ENERGY]

[DERIVATION]
Consider an electric dipole of charges $-q$ and $+q$ separated by distance $2a$ (dipole moment $\\vec{p} = 2aq\\,\\hat{p}$) placed in a uniform external electric field $\\vec{E}$.

1. **Force and Restoring Torque on the Dipole:**
   - Net translational force: $\\vec{F}_{\\text{net}} = +q\\vec{E} + (-q\\vec{E}) = \\vec{0}$.
   - Electric torque tending to align $\\vec{p}$ with $\\vec{E}$:
     $$\\vec{\\tau} = \\vec{p} \\times \\vec{E}, \\qquad \\tau = pE\\sin\\theta$$

2. **Work Done in Rotating the Dipole from $\\theta_0$ to $\\theta$:**
   To rotate the dipole quasi-statically without angular acceleration against the electric torque, an external torque $\\tau_{\\text{ext}} = pE\\sin\\theta$ must be applied. The external work done in rotating from initial angle $\\theta_0$ to final angle $\\theta$ is:
   $$\\begin{aligned}
   W_{\\theta_0 \\to \\theta} &= \\int_{\\theta_0}^{\\theta} \\tau_{\\text{ext}}\\,d\\theta = \\int_{\\theta_0}^{\\theta} pE\\sin\\theta\\,d\\theta \\\\[6pt]
   &= pE \\left[ -\\cos\\theta \\right]_{\\theta_0}^{\\theta} = pE(\\cos\\theta_0 - \\cos\\theta)
   \\end{aligned}$$
   This work is stored as the change in potential energy: $\\Delta U = U(\\theta) - U(\\theta_0) = pE(\\cos\\theta_0 - \\cos\\theta)$.

3. **Standard Zero-Energy Reference ($\\theta_0 = \\frac{\\pi}{2} = 90^\\circ$):**
   When the dipole is brought from $\\infty$ into the field keeping $\\vec{p} \\perp \\vec{E}$ ($\\theta_0 = 90^\\circ$), the work done on $+q$ and $-q$ is equal and opposite, so $U(90^\\circ) = 0$. Substituting $\\theta_0 = 90^\\circ$ ($\\cos 90^\\circ = 0$):
   $$U(\\theta) = -pE\\cos\\theta = -\\vec{p} \\cdot \\vec{E}$$
[/DERIVATION]

[RESULT]
- **Work Done in Rotating from $\\theta_1$ to $\\theta_2$:** $\\displaystyle W = pE(\\cos\\theta_1 - \\cos\\theta_2)$
- **Potential Energy at Angle $\\theta$:** $\\displaystyle U(\\theta) = -pE\\cos\\theta = -\\vec{p} \\cdot \\vec{E}$
  1. **Stable Equilibrium ($\\theta = 0^\\circ, \\vec{p} \\parallel \\vec{E}$):** $U_{\\min} = -pE$, $\\tau = 0$.
  2. **Zero Potential Energy ($\\theta = 90^\\circ, \\vec{p} \\perp \\vec{E}$):** $U = 0$, $\\tau_{\\max} = pE$.
  3. **Unstable Equilibrium ($\\theta = 180^\\circ, \\vec{p} \\text{ antiparallel to } \\vec{E}$):** $U_{\\max} = +pE$, $\\tau = 0$.
[/RESULT]

[TIP]
**Why $\\theta_0 = 90^\\circ$ is chosen as $U = 0$:** From the two-charge potential formula $U = qV(\\vec{r}_+) - qV(\\vec{r}_-)$, along the equatorial line perpendicular to $\\vec{E}$ ($\\theta_0 = 90^\\circ$), both $+q$ and $-q$ lie on the same equipotential plane ($V(\\vec{r}_+) = V(\\vec{r}_-)$), so $U(90^\\circ) = 0$ naturally.
[/TIP]`,
  },

  {
    id: 'xii-2-der-5',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '5. Capacitance of a Parallel Plate Capacitor',
    sourceBadge: '',
    content: `[STATEMENT]
A **parallel-plate capacitor** consists of two large, flat parallel conducting plates of area $A$ separated by a small distance $d$ ($d^2 \\ll A$). Derive an expression for its capacitance $C_0$ when the space between the plates is vacuum (or air), and state how it modifies when completely filled with a dielectric of dielectric constant $K$.
[/STATEMENT]

[DIAGRAM:PARALLEL_PLATE_CAPACITOR]

[DERIVATION]
Let Plate 1 carry charge $+Q$ and Plate 2 carry charge $-Q$. Since the plate separation $d$ is very small compared to the linear dimensions of the plates, we can neglect edge fringing and treat the plates as infinite plane sheets of uniform surface charge density:
$$\\sigma = \\frac{Q}{A}$$

1. **Electric Field in Outer Regions I and III:**
   Outside the plates, the electric fields of the two oppositely charged sheets have equal magnitudes $\\frac{\\sigma}{2\\varepsilon_0}$ and opposite directions:
   $$E_{\\text{I}} = E_{\\text{III}} = \\frac{\\sigma}{2\\varepsilon_0} - \\frac{\\sigma}{2\\varepsilon_0} = 0$$

2. **Uniform Electric Field in the Interior Region II:**
   Between the two plates, the electric fields due to both $+\\sigma$ and $-\\sigma$ point from Plate 1 ($+$) toward Plate 2 ($-$) along unit normal $\\hat{n}$:
   $$\\vec{E} = \\left( \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} \\right) \\hat{n} = \\frac{\\sigma}{\\varepsilon_0}\\,\\hat{n} = \\frac{Q}{\\varepsilon_0 A}\\,\\hat{n}$$

3. **Potential Difference $V$ Between the Plates:**
   Since the interior field $E$ is uniform over distance $d$:
   $$V = E\\,d = \\left( \\frac{Q}{\\varepsilon_0 A} \\right) d = \\frac{Qd}{\\varepsilon_0 A}$$

4. **Capacitance $C_0$ of the Parallel Plate Capacitor:**
   By definition of capacitance $C = \\frac{Q}{V}$:
   $$C_0 = \\frac{Q}{Qd / (\\varepsilon_0 A)} = \\frac{\\varepsilon_0 A}{d}$$
[/DERIVATION]

[RESULT]
- **In Vacuum / Air:** $\\displaystyle C_0 = \\frac{\\varepsilon_0 A}{d}$
- **Completely Filled with Dielectric ($K = \\varepsilon / \\varepsilon_0$):** $\\displaystyle C = \\frac{K\\varepsilon_0 A}{d} = K C_0$
- Capacitance depends **purely on geometry ($A, d$)** and the **permittivity of the medium ($\\varepsilon = K\\varepsilon_0$)**, and is independent of $Q$ or $V$.
[/RESULT]`,
  },

  {
    id: 'xii-2-der-6',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '6. Capacitance of a Parallel Plate Capacitor with a Partially Filled Dielectric Slab',
    sourceBadge: '',
    content: `[STATEMENT]
Consider a parallel-plate capacitor of plate area $A$ and plate separation $d$. A dielectric slab of thickness $t$ ($t < d$) and dielectric constant $K$ is inserted parallel to the plates. Derive the expression for the new capacitance $C$ of the capacitor.
[/STATEMENT]

[DIAGRAM:CAPACITOR_DIELECTRIC_SLAB]

[DERIVATION]
Let the capacitor plates carry free charges $+Q$ and $-Q$ (free surface charge density $\\sigma = \\frac{Q}{A}$).

1. **Electric Field in the Free Air Gap (Total Thickness $d - t$):**
   In the air/vacuum region of combined thickness $(d - t)$, the electric field is:
   $$E_0 = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}$$

2. **Polarization and Reduced Field Inside the Dielectric Slab (Thickness $t$):**
   When placed in $\\vec{E}_0$, the dielectric slab polarizes, inducing surface charge densities $-\\sigma_p$ and $+\\sigma_p$ that set up an opposing internal field $\\vec{E}_p$. The net electric field inside the dielectric of constant $K$ is reduced by factor $K$:
   $$E = E_0 - E_p = \\frac{E_0}{K} = \\frac{Q}{K\\varepsilon_0 A}$$

3. **Total Potential Difference $V$ Across the Plates:**
   The potential difference across the capacitor is the sum of the potential drop across the air gap $(d - t)$ and the potential drop across the dielectric slab $(t)$:
   $$\\begin{aligned}
   V &= E_0(d - t) + E\\,t \\\\[6pt]
   &= E_0(d - t) + \\left(\\frac{E_0}{K}\\right) t \\\\[6pt]
   &= E_0 \\left( d - t + \\frac{t}{K} \\right) = \\frac{Q}{\\varepsilon_0 A} \\left[ d - t\\left(1 - \\frac{1}{K}\\right) \\right]
   \\end{aligned}$$

4. **Capacitance $C$ of the Partially Filled Capacitor:**
   $$C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}} = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\dfrac{1}{K}\\right)}$$
[/DERIVATION]

[RESULT]
$$C = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\dfrac{1}{K}\\right)}$$
- **Special Case 1 (Full Dielectric $t = d$):** $\\displaystyle C = \\frac{K\\varepsilon_0 A}{d} = K C_0$.
- **Special Case 2 (Conducting Metal Slab $K \\to \\infty$):** $\\displaystyle C = \\frac{\\varepsilon_0 A}{d - t}$.
- **Multiple Slabs ($t_1, t_2, \\dots$ with $K_1, K_2, \\dots$):** $\\displaystyle C = \\frac{\\varepsilon_0 A}{\\left(d - \\sum t_i\\right) + \\sum \\dfrac{t_i}{K_i}}$.
[/RESULT]

[TIP]
**Position Independence:** Notice that the position of the slab between the plates does not appear in the formula—whether the slab touches one plate or floats in the middle, the total air thickness remains $(d - t)$, so $C$ is unchanged.
[/TIP]`,
  },

  {
    id: 'xii-2-der-7',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'derivations',
    title: '7. Electrostatic Energy Stored in a Capacitor & Energy Density of Electric Field',
    sourceBadge: '',
    content: `[STATEMENT]
Derive an expression for the electrostatic potential energy $U$ stored in a capacitor of capacitance $C$ charged to charge $Q$ and potential difference $V$. Hence show that the electrostatic energy density (energy stored per unit volume of the electric field) is $u_E = \\frac{1}{2}\\varepsilon_0 E^2$.
[/STATEMENT]

[DIAGRAM:CAPACITOR_ENERGY_STORAGE]

[DERIVATION]
### Part (i): Electrostatic Potential Energy Stored in a Capacitor
Imagine charging an initially uncharged capacitor of capacitance $C$ by transferring infinitesimal positive charge elements $dq'$ bit by bit from Plate 2 to Plate 1.

1. **Instantaneous Potential Difference $V'$:**
   At an intermediate stage when Plate 1 carries charge $+q'$ and Plate 2 carries $-q'$, the potential difference between the plates is:
   $$V' = \\frac{q'}{C}$$

2. **Infinitesimal Work Done ($dW$) to Transfer Next Charge $dq'$:**
   External work required to move an additional charge $dq'$ against potential difference $V'$ is:
   $$dW = V'\\,dq' = \\frac{q'}{C}\\,dq'$$

3. **Total Work Done in Charging from $q' = 0$ to $q' = Q$:**
   Integrating from $0$ to $Q$:
   $$U = W = \\int_{0}^{Q} \\frac{q'}{C}\\,dq' = \\frac{1}{C} \\left[ \\frac{(q')^2}{2} \\right]_{0}^{Q} = \\frac{Q^2}{2C}$$
   Using $Q = CV$, we obtain the three equivalent forms:
   $$U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2 = \\frac{1}{2}QV$$

### Part (ii): Energy Density of the Electric Field ($u_E$)
4. For a parallel-plate capacitor with plate area $A$ and separation $d$:
   $$C = \\frac{\\varepsilon_0 A}{d}, \\qquad V = E\\,d$$
   Substituting into $U = \\frac{1}{2}CV^2$:
   $$U = \\frac{1}{2} \\left( \\frac{\\varepsilon_0 A}{d} \\right) (Ed)^2 = \\frac{1}{2}\\varepsilon_0 E^2 (Ad)$$
   Since $Ad$ is the volume of the region between the plates where the uniform field $\\vec{E}$ exists, the **energy stored per unit volume (energy density $u_E$)** is:
   $$u_E = \\frac{U}{\\text{Volume}} = \\frac{U}{Ad} = \\frac{1}{2}\\varepsilon_0 E^2$$
[/DERIVATION]

[RESULT]
- **Energy Stored in a Capacitor:** $\\displaystyle U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2 = \\frac{1}{2}QV$
- **Electrostatic Energy Density (in Vacuum):** $\\displaystyle u_E = \\frac{1}{2}\\varepsilon_0 E^2 \\quad (\\text{J/m}^3)$
- **In a Dielectric Medium of Constant $K$:** $\\displaystyle u_E = \\frac{1}{2}K\\varepsilon_0 E^2 = \\frac{1}{2}\\varepsilon E^2$
[/RESULT]

[TIP]
**Battery Work vs. Stored Energy:** When an uncharged capacitor $C$ is connected across a constant-voltage battery $V$, the battery supplies charge $Q = CV$ and performs work $W_{\\text{battery}} = QV = CV^2$, while only $U = \\frac{1}{2}CV^2$ (exactly **$50\\%$**) is stored in the capacitor; the remaining $\\frac{1}{2}CV^2$ is dissipated as Joule heat and radiation during charging.
[/TIP]`,
  },

  // =========================================================================
  // 2. SELECTED NCERT EXAMPLES (4)
  // =========================================================================
  {
    id: 'xii-2-ex-1',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Example 2.2 — Points of Zero Potential Between Two Charges ($3\\times 10^{-8}\\text{ C}$ and $-2\\times 10^{-8}\\text{ C}$)',
    sourceBadge: '',
    content: `[STATEMENT]
Two charges $3 \\times 10^{-8}\\text{ C}$ and $-2 \\times 10^{-8}\\text{ C}$ are located $15\\text{ cm}$ apart. At what point(s) on the line joining the two charges is the electric potential zero? Take the potential at infinity to be zero.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[->, slate] (-0.5, 0) -- (5.2, 0) node[right] {$x\\text{ (cm)}$};
\\filldraw[red] (0, 0) circle (0.11);
\\filldraw[blue] (3.0, 0) circle (0.11);
\\filldraw[emerald] (1.8, 0) circle (0.08);
\\filldraw[emerald] (4.5, 0) circle (0.08);
\\node[above, red] at (0, 0.12) {$O\\ (q_1 = +3\\times 10^{-8}\\text{ C})$};
\\node[above, blue] at (3.0, 0.12) {$A\\ (q_2 = -2\\times 10^{-8}\\text{ C})$};
\\node[below, emerald] at (1.8, -0.08) {$P_1\\ (9\\text{ cm})$};
\\node[below, emerald] at (4.5, -0.08) {$P_2\\ (45\\text{ cm})$};
\\end{tikzpicture}
\\caption{Two zero-potential locations $P_1$ (internal at $x = 9\\text{ cm}$) and $P_2$ (external at $x = 45\\text{ cm}$) closer to the smaller magnitude charge $q_2$.}
\\end{figure}

[DERIVATION]
Let the positive charge $q_1 = +3 \\times 10^{-8}\\text{ C}$ be at the origin $O(x = 0)$ and the negative charge $q_2 = -2 \\times 10^{-8}\\text{ C}$ be at $A(x = 15\\text{ cm})$.

### Case I: Internal Point $P_1$ Between $O$ and $A$ ($0 < x < 15\\text{ cm}$)
Let $P_1$ be at distance $x\\text{ cm}$ from $q_1$, so its distance from $q_2$ is $(15 - x)\\text{ cm}$.
Setting total potential $V = V_1 + V_2 = 0$:
$$\\frac{1}{4\\pi\\varepsilon_0} \\left[ \\frac{3 \\times 10^{-8}}{x \\times 10^{-2}} - \\frac{2 \\times 10^{-8}}{(15 - x) \\times 10^{-2}} \\right] = 0$$
$$\\frac{3}{x} = \\frac{2}{15 - x} \\implies 3(15 - x) = 2x \\implies 45 = 5x \\implies x = 9\\text{ cm}$$

### Case II: External Point $P_2$ Beyond $A$ ($x > 15\\text{ cm}$, Closer to Smaller $|q_2|$)
Let $P_2$ lie on the extended line to the right of $q_2$ at distance $x\\text{ cm}$ from $O$ and $(x - 15)\\text{ cm}$ from $q_2$:
$$\\frac{1}{4\\pi\\varepsilon_0} \\left[ \\frac{3 \\times 10^{-8}}{x \\times 10^{-2}} - \\frac{2 \\times 10^{-8}}{(x - 15) \\times 10^{-2}} \\right] = 0$$
$$\\frac{3}{x} = \\frac{2}{x - 15} \\implies 3(x - 15) = 2x \\implies x = 45\\text{ cm}$$
*(No zero-potential point exists to the left of $q_1$ because $|q_1| > |q_2|$.)*
[/DERIVATION]

[RESULT]
The electrostatic potential is zero at **two points** on the line joining the charges:
1. **$9\\text{ cm}$** from $+3 \\times 10^{-8}\\text{ C}$ between the two charges, and
2. **$45\\text{ cm}$** from $+3 \\times 10^{-8}\\text{ C}$ on the side of $-2 \\times 10^{-8}\\text{ C}$.
[/RESULT]`,
  },

  {
    id: 'xii-2-ex-2',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Example 2.4 — Work Done in Assembling Four Charges ($+q, -q, +q, -q$) on a Square of Side $d$',
    sourceBadge: '',
    content: `[STATEMENT]
Four charges $+q, -q, +q, -q$ are arranged at the corners $A, B, C, D$ of a square of side $d$.
(a) Find the work required to put together this arrangement.
(b) A charge $q_0$ is brought to the centre $E$ of the square, the four charges being held fixed at its corners. How much extra work is needed to do this?
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (A) at (0, 2.4);
\\coordinate (B) at (2.4, 2.4);
\\coordinate (C) at (2.4, 0);
\\coordinate (D) at (0, 0);
\\coordinate (E) at (1.2, 1.2);
\\draw[thick, slate] (D) -- (C) -- (B) -- (A) -- cycle;
\\draw[dashed, gray] (A) -- (C);
\\draw[dashed, gray] (B) -- (D);
\\filldraw[red] (A) circle (0.11);
\\filldraw[blue] (B) circle (0.11);
\\filldraw[red] (C) circle (0.11);
\\filldraw[blue] (D) circle (0.11);
\\filldraw[emerald] (E) circle (0.09);
\\node[above left, red] at (A) {$A\\ (+q)$};
\\node[above right, blue] at (B) {$B\\ (-q)$};
\\node[below right, red] at (C) {$C\\ (+q)$};
\\node[below left, blue] at (D) {$D\\ (-q)$};
\\node[right, emerald] at (1.3, 1.2) {$E\\ (q_0)$};
\\node[below] at (1.2, -0.05) {$d$};
\\end{tikzpicture}
\\caption{Alternating charges $+q, -q, +q, -q$ at the vertices of a square of side $d$ and diagonal $\\sqrt{2}d$.}
\\end{figure}

[DERIVATION]
### (a) Work Required to Assemble the Four-Charge Square Configuration
In a square of side $d$, there are $\\binom{4}{2} = 6$ interacting charge pairs:
- **4 side pairs** ($AB, BC, CD, DA$), each of length $d$ with opposite charges $(+q)(-q) = -q^2$.
- **2 diagonal pairs** ($AC$ and $BD$), each of length $\\sqrt{2}\\,d$ with like charges $(+q)(+q) = +q^2$ and $(-q)(-q) = +q^2$.

Summing over all 6 pairs:
$$\\begin{aligned}
W = U &= \\frac{1}{4\\pi\\varepsilon_0} \\left[ 4 \\times \\left(\\frac{-q^2}{d}\\right) + 2 \\times \\left(\\frac{+q^2}{\\sqrt{2}\\,d}\\right) \\right] \\\\[6pt]
&= \\frac{q^2}{4\\pi\\varepsilon_0 d} \\left( -4 + \\sqrt{2} \\right) = -\\frac{q^2}{4\\pi\\varepsilon_0 d}(4 - \\sqrt{2})
\\end{aligned}$$

### (b) Extra Work to Bring Charge $q_0$ to the Centre $E$
The centre $E$ is at an equal distance $r = \\frac{d}{\\sqrt{2}}$ from all four vertices $A, B, C, D$.
The net electrostatic potential at $E$ due to the four corner charges is:
$$V_E = \\frac{1}{4\\pi\\varepsilon_0} \\left( \\frac{+q}{r} + \\frac{-q}{r} + \\frac{+q}{r} + \\frac{-q}{r} \\right) = 0$$
Therefore, the extra work required to bring $q_0$ from infinity to $E$ is:
$$W_{\\text{extra}} = q_0 V_E = q_0 \\times 0 = 0$$
[/DERIVATION]

[RESULT]
- **(a) Assembly Work:** $\\displaystyle W = -\\frac{q^2}{4\\pi\\varepsilon_0 d}(4 - \\sqrt{2})$
- **(b) Extra Work to Bring $q_0$ to Centre $E$:** $W_{\\text{extra}} = 0$ (since $V_E = 0$).
[/RESULT]`,
  },

  {
    id: 'xii-2-ex-3',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Example 2.8 — Dielectric Slab of Thickness $t = \\frac{3}{4}d$ Inserted in a Parallel Plate Capacitor',
    sourceBadge: '',
    content: `[STATEMENT]
A slab of material of dielectric constant $K$ has the same area as the plates of a parallel-plate capacitor but has a thickness $\\frac{3}{4}d$, where $d$ is the separation of the plates. How is the capacitance changed when the slab is inserted between the plates?
[/STATEMENT]

[DERIVATION]
Let the original capacitance with air between the plates be:
$$C_0 = \\frac{\\varepsilon_0 A}{d}, \\qquad \\text{and original field } E_0 = \\frac{V_0}{d}$$

1. **Potential Difference After Inserting the Slab ($t = \\frac{3}{4}d$):**
   - Thickness of remaining air gap: $d - t = d - \\frac{3}{4}d = \\frac{1}{4}d$, where field is $E_0$.
   - Thickness of dielectric slab: $t = \\frac{3}{4}d$, where field is reduced to $E = \\frac{E_0}{K}$.

   The new potential difference $V$ for the same plate charge $Q_0$ is:
   $$\\begin{aligned}
   V &= E_0\\left(\\frac{1}{4}d\\right) + \\frac{E_0}{K}\\left(\\frac{3}{4}d\\right) \\\\[6pt]
   &= E_0 d \\left( \\frac{1}{4} + \\frac{3}{4K} \\right) = V_0 \\left( \\frac{K + 3}{4K} \\right)
   \\end{aligned}$$

2. **New Capacitance $C$:**
   $$C = \\frac{Q_0}{V} = \\frac{Q_0}{V_0 \\left(\\dfrac{K + 3}{4K}\\right)} = \\left( \\frac{4K}{K + 3} \\right) \\frac{Q_0}{V_0} = \\frac{4K}{K + 3}\\,C_0$$
[/DERIVATION]

[RESULT]
$$C = \\left(\\frac{4K}{K + 3}\\right) C_0$$
Since $K > 1$, $\\frac{4K}{K + 3} > 1$, so the capacitance increases by a factor of $\\dfrac{4K}{K + 3}$.
[/RESULT]`,
  },

  {
    id: 'xii-2-ex-4',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Example 2.9 — Network of Four $10\\,\\mu\\text{F}$ Capacitors Across a $500\\text{ V}$ Supply',
    sourceBadge: '',
    content: `[STATEMENT]
A network of four $10\\,\\mu\\text{F}$ capacitors $C_1, C_2, C_3$ and $C_4$ is connected to a $500\\text{ V}$ supply as shown in the figure (where $C_1, C_2, C_3$ are connected in series along the three sides of the loop and $C_4$ is connected directly in parallel across the $500\\text{ V}$ terminals $AB$). Determine (a) the equivalent capacitance of the network and (b) the charge on each capacitor.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (A) at (0, 0);
\\coordinate (B) at (3.6, 0);
\\coordinate (C) at (3.6, 2.2);
\\coordinate (D) at (0, 2.2);
\\draw[thick, slate] (A) -- (D) -- (C) -- (B);
\\draw[thick, slate] (A) -- (B);
\\filldraw[blue] (0, 1.1) circle (0.1);
\\filldraw[blue] (1.8, 2.2) circle (0.1);
\\filldraw[blue] (3.6, 1.1) circle (0.1);
\\filldraw[emerald] (1.8, 0) circle (0.1);
\\node[left, blue] at (-0.05, 1.1) {$C_1\\ (10\\mu\\text{F})$};
\\node[above, blue] at (1.8, 2.25) {$C_2\\ (10\\mu\\text{F})$};
\\node[right, blue] at (3.65, 1.1) {$C_3\\ (10\\mu\\text{F})$};
\\node[above, emerald] at (1.8, 0.08) {$C_4\\ (10\\mu\\text{F})$};
\\draw[thick, red] (A) -- (0, -0.8) -- (3.6, -0.8) -- (B);
\\node[below, red] at (1.8, -0.82) {$500\\text{ V Supply across } A-B$};
\\end{tikzpicture}
\\caption{Capacitor network with $C_1, C_2, C_3$ in series along the upper branch in parallel with $C_4$ across $500\\text{ V}$.}
\\end{figure}

[DERIVATION]
Given: $C_1 = C_2 = C_3 = C_4 = 10\\,\\mu\\text{F}$ and supply voltage $V = 500\\text{ V}$.

### (a) Equivalent Capacitance of the Network ($C_{\\text{eq}}$)
1. **Series Branch ($C_1, C_2, C_3$):**
   Capacitors $C_1, C_2,$ and $C_3$ form a single series branch across terminals $A$ and $B$. Their combined capacitance $C'$ is:
   $$\\frac{1}{C'} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3} = \\frac{1}{10} + \\frac{1}{10} + \\frac{1}{10} = \\frac{3}{10}\\,\\mu\\text{F}^{-1} \\implies C' = \\frac{10}{3}\\,\\mu\\text{F}$$

2. **Parallel Combination with $C_4$:**
   Branch $C'$ is in parallel with $C_4$ across $A$ and $B$:
   $$C_{\\text{eq}} = C' + C_4 = \\frac{10}{3} + 10 = \\frac{40}{3}\\,\\mu\\text{F} \\approx 13.3\\,\\mu\\text{F}$$

### (b) Charge on Each Capacitor
1. **Charge on $C_4$:**
   Since $C_4$ is connected directly across $V = 500\\text{ V}$:
   $$Q_4 = C_4 V = (10 \\times 10^{-6}\\text{ F}) \\times 500\\text{ V} = 5.0 \\times 10^{-3}\\text{ C}$$

2. **Charges on $C_1, C_2, C_3$:**
   All three capacitors in the series branch carry the same charge $Q'$:
   $$Q_1 = Q_2 = Q_3 = Q' = C' V = \\left(\\frac{10}{3} \\times 10^{-6}\\text{ F}\\right) \\times 500\\text{ V} = \\frac{5}{3} \\times 10^{-3}\\text{ C} \\approx 1.7 \\times 10^{-3}\\text{ C}$$
[/DERIVATION]

[RESULT]
- **(a) Equivalent Capacitance:** $C_{\\text{eq}} = \\dfrac{40}{3}\\,\\mu\\text{F} \\approx 13.3\\,\\mu\\text{F}$
- **(b) Charges:** $Q_1 = Q_2 = Q_3 \\approx 1.7 \\times 10^{-3}\\text{ C}$, and $Q_4 = 5.0 \\times 10^{-3}\\text{ C}$.
[/RESULT]`,
  },

  // =========================================================================
  // 3. SELECTED NCERT EXERCISES (4)
  // =========================================================================
  {
    id: 'xii-2-exc-1',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Exercise 2.2 — Electrostatic Potential at the Centre of a Regular Hexagon of Side $10\\text{ cm}$',
    sourceBadge: '',
    content: `[STATEMENT]
A regular hexagon of side $10\\text{ cm}$ has a charge $5\\,\\mu\\text{C}$ at each of its vertices. Calculate the electric potential at the centre of the hexagon.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (O) at (0, 0);
\\coordinate (V1) at (2, 0);
\\coordinate (V2) at (1, 1.732);
\\coordinate (V3) at (-1, 1.732);
\\coordinate (V4) at (-2, 0);
\\coordinate (V5) at (-1, -1.732);
\\coordinate (V6) at (1, -1.732);
\\draw[thick, slate] (V1) -- (V2) -- (V3) -- (V4) -- (V5) -- (V6) -- cycle;
\\draw[dashed, gray] (V1) -- (V4);
\\draw[dashed, gray] (V2) -- (V5);
\\draw[dashed, gray] (V3) -- (V6);
\\filldraw[red] (V1) circle (0.1);
\\filldraw[red] (V2) circle (0.1);
\\filldraw[red] (V3) circle (0.1);
\\filldraw[red] (V4) circle (0.1);
\\filldraw[red] (V5) circle (0.1);
\\filldraw[red] (V6) circle (0.1);
\\filldraw[black] (O) circle (0.08);
\\node[right, red] at (V1) {$+5\\mu\\text{C}$};
\\node[above right, red] at (V2) {$+5\\mu\\text{C}$};
\\node[above left, red] at (V3) {$+5\\mu\\text{C}$};
\\node[left, red] at (V4) {$+5\\mu\\text{C}$};
\\node[below left, red] at (V5) {$+5\\mu\\text{C}$};
\\node[below right, red] at (V6) {$+5\\mu\\text{C}$};
\\node[above] at (0.35, 0.05) {$O$};
\\node[below] at (1.0, -0.05) {$r = 10\\text{ cm}$};
\\end{tikzpicture}
\\caption{Regular hexagon split into 6 equilateral triangles of side $r = 10\\text{ cm}$ meeting at centre $O$.}
\\end{figure}

[DERIVATION]
1. **Distance from Each Vertex to Centre $O$:**
   A regular hexagon of side $a = 10\\text{ cm} = 0.10\\text{ m}$ is composed of 6 congruent equilateral triangles meeting at the centre $O$. Therefore, the distance $r$ of each of the 6 vertices from the centre $O$ equals the side length:
   $$r = a = 10\\text{ cm} = 0.10\\text{ m}$$

2. **Superposition of Scalar Potentials at $O$:**
   Each vertex carries charge $q = 5\\,\\mu\\text{C} = 5 \\times 10^{-6}\\text{ C}$. Since potential is a scalar, the potentials add algebraically:
   $$\\begin{aligned}
   V_O &= 6 \\times \\left( \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r} \\right) \\\\[6pt]
   &= \\frac{6 \\times (9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2) \\times (5 \\times 10^{-6}\\text{ C})}{0.10\\text{ m}} \\\\[6pt]
   &= \\frac{2.7 \\times 10^5}{0.10} = 2.7 \\times 10^6\\text{ V}
   \\end{aligned}$$
[/DERIVATION]

[RESULT]
$$V_O = 2.7 \\times 10^6\\text{ V}$$
*(Note: By rotational symmetry, the net electric field at the centre $O$ is $\\vec{E}_O = \\vec{0}$, whereas the scalar potential is $2.7 \\times 10^6\\text{ V}$.)*
[/RESULT]`,
  },

  {
    id: 'xii-2-exc-2',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Exercise 2.4 — Electric Field & Potential of a Charged Spherical Conductor ($R = 12\\text{ cm}$)',
    sourceBadge: '',
    content: `[STATEMENT]
A spherical conductor of radius $12\\text{ cm}$ has a charge of $1.6 \\times 10^{-7}\\text{ C}$ distributed uniformly on its surface. What is the electric field and electrostatic potential:
(a) inside the sphere,
(b) just outside the sphere, and
(c) at a point $18\\text{ cm}$ from the centre of the sphere?
[/STATEMENT]

[DERIVATION]
Given: Radius $R = 12\\text{ cm} = 0.12\\text{ m}$, total charge $q = 1.6 \\times 10^{-7}\\text{ C}$.

### (a) Inside the Spherical Conductor ($r < 12\\text{ cm}$)
- **Electric Field:** Since all excess charge resides on the outer surface of a conductor, $q_{\\text{enc}} = 0$ for any Gaussian sphere of radius $r < R$:
  $$E_{\\text{inside}} = 0$$
- **Electrostatic Potential:** Because $E = -\\frac{dV}{dr} = 0$ inside the sphere, the potential inside is **constant** and equal to the potential on the surface:
  $$V_{\\text{inside}} = V_{\\text{surface}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{R} = \\frac{9 \\times 10^9 \\times 1.6 \\times 10^{-7}}{0.12} = 1.2 \\times 10^4\\text{ V}$$

### (b) Just Outside the Sphere ($r \\approx R = 0.12\\text{ m}$)
For external points, the charge behaves as if concentrated at the centre:
$$E_{\\text{surface}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{R^2} = \\frac{9 \\times 10^9 \\times 1.6 \\times 10^{-7}}{(0.12)^2} = \\frac{1440}{0.0144} = 1.0 \\times 10^5\\text{ N/C}$$
$$V_{\\text{surface}} = 1.2 \\times 10^4\\text{ V}$$

### (c) At Distance $r = 18\\text{ cm} = 0.18\\text{ m}$ from the Centre
$$E(18\\text{ cm}) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2} = \\frac{9 \\times 10^9 \\times 1.6 \\times 10^{-7}}{(0.18)^2} = \\frac{1440}{0.0324} \\approx 4.44 \\times 10^4\\text{ N/C}$$
$$V(18\\text{ cm}) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r} = \\frac{9 \\times 10^9 \\times 1.6 \\times 10^{-7}}{0.18} = 8.0 \\times 10^3\\text{ V}$$
[/DERIVATION]

[RESULT]
- **(a) Inside ($r < 12\\text{ cm}$):** $E = 0$, $V = 1.2 \\times 10^4\\text{ V}$ (constant throughout interior).
- **(b) Just outside ($r = 12\\text{ cm}$):** $E = 1.0 \\times 10^5\\text{ N/C}$, $V = 1.2 \\times 10^4\\text{ V}$.
- **(c) At $r = 18\\text{ cm}$:** $E = 4.44 \\times 10^4\\text{ N/C}$, $V = 8.0 \\times 10^3\\text{ V}$.
[/RESULT]`,
  },

  {
    id: 'xii-2-exc-3',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Exercise 2.8 & 2.9 — Parallel Plate Capacitor With Mica Dielectric ($K = 6$): Battery Connected vs. Disconnected',
    sourceBadge: '',
    content: `[STATEMENT]
In a parallel-plate capacitor with air between the plates, each plate has an area of $6 \\times 10^{-3}\\text{ m}^2$ and the distance between the plates is $3\\text{ mm}$.
1. Calculate the capacitance of the capacitor and the charge on each plate if connected to a $100\\text{ V}$ supply.
2. Explain what would happen if in the capacitor a $3\\text{ mm}$ thick mica sheet (of dielectric constant $K = 6$) were inserted between the plates:
   - **(a) while the voltage supply remains connected**, and
   - **(b) after the supply was disconnected**.
[/STATEMENT]

[DERIVATION]
Given: $A = 6 \\times 10^{-3}\\text{ m}^2$, $d = 3\\text{ mm} = 3 \\times 10^{-3}\\text{ m}$, $V_0 = 100\\text{ V}$, $K = 6$.

### Part 1: Air Capacitor Parameters
$$C_0 = \\frac{\\varepsilon_0 A}{d} = \\frac{8.854 \\times 10^{-12} \\times 6 \\times 10^{-3}}{3 \\times 10^{-3}} = 17.71 \\times 10^{-12}\\text{ F} \\approx 18\\text{ pF}$$
Initial charge on plates:
$$Q_0 = C_0 V_0 = (1.771 \\times 10^{-11}\\text{ F}) \\times 100\\text{ V} \\approx 1.77 \\times 10^{-9}\\text{ C} = 1.8\\text{ nC}$$

### Part 2(a): Mica Sheet ($K = 6$) Inserted While $100\\text{ V}$ Supply Remains Connected
- **Potential Difference:** Remains locked at $V = V_0 = 100\\text{ V}$ by the battery.
- **Capacitance:** Increases $K$-fold:
  $$C = K C_0 = 6 \\times 18\\text{ pF} = 108\\text{ pF} \\quad (1.06 \\times 10^{-10}\\text{ F})$$
- **Charge on Plates:** Additional charge flows from the battery:
  $$Q = C V_0 = K Q_0 = 6 \\times 1.77 \\times 10^{-9}\\text{ C} = 1.06 \\times 10^{-8}\\text{ C}$$
- **Stored Energy:** Increases $K$-fold: $U = \\frac{1}{2}CV_0^2 = K U_0$.

### Part 2(b): Mica Sheet ($K = 6$) Inserted After Disconnecting the Supply
- **Charge on Plates:** Remains conserved on isolated plates:
  $$Q = Q_0 = 1.77 \\times 10^{-9}\\text{ C}$$
- **Capacitance:** Still increases $K$-fold: $C = K C_0 = 108\\text{ pF}$.
- **Potential Difference:** Drops by factor $K$:
  $$V = \\frac{Q_0}{C} = \\frac{Q_0}{K C_0} = \\frac{V_0}{K} = \\frac{100\\text{ V}}{6} \\approx 16.7\\text{ V}$$
- **Stored Energy:** Decreases by factor $K$: $U = \\frac{Q_0^2}{2C} = \\frac{U_0}{K}$.
[/DERIVATION]

[RESULT]
| Quantity | Air Capacitor ($K=1$) | **(a) Supply Connected ($K=6$)** | **(b) Supply Disconnected ($K=6$)** |
| :--- | :--- | :--- | :--- |
| **Capacitance ($C$)** | $18\\text{ pF}$ | $KC_0 = 108\\text{ pF}$ | $KC_0 = 108\\text{ pF}$ |
| **Voltage ($V$)** | $100\\text{ V}$ | $V_0 = 100\\text{ V}$ (unchanged) | $V_0 / K = 16.7\\text{ V}$ |
| **Charge ($Q$)** | $1.77\\text{ nC}$ | $KQ_0 = 10.6\\text{ nC}$ | $Q_0 = 1.77\\text{ nC}$ (conserved) |
| **Electric Field ($E$)** | $E_0$ | $E_0$ (unchanged) | $E_0 / K$ |
| **Energy ($U$)** | $U_0$ | $K U_0$ | $U_0 / K$ |
[/RESULT]`,
  },

  {
    id: 'xii-2-exc-4',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Exercise 2.11 — Electrostatic Energy Loss on Connecting a Charged $600\\text{ pF}$ Capacitor to an Uncharged $600\\text{ pF}$ Capacitor',
    sourceBadge: '',
    content: `[STATEMENT]
A $600\\text{ pF}$ capacitor is charged by a $200\\text{ V}$ supply. It is then disconnected from the supply and is connected to another uncharged $600\\text{ pF}$ capacitor. How much electrostatic energy is lost in the process?
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[thick, slate] (0, 0.3) rectangle (1.6, 1.9);
\\draw[thick, slate] (3.0, 0.3) rectangle (4.6, 1.9);
\\draw[thick, blue] (0.8, 1.9) -- (0.8, 2.3) -- (3.8, 2.3) -- (3.8, 1.9);
\\draw[thick, blue] (0.8, 0.3) -- (0.8, -0.1) -- (3.8, -0.1) -- (3.8, 0.3);
\\node[above] at (0.8, 0.95) {$C_1 = 600\\text{ pF}$};
\\node[below] at (0.8, 0.85) {$V_1 = 200\\text{ V}$};
\\node[above] at (3.8, 0.95) {$C_2 = 600\\text{ pF}$};
\\node[below] at (3.8, 0.85) {$V_2 = 0\\text{ V}$};
\\node[above, blue] at (2.3, 2.32) {$V_{\\text{common}} = 100\\text{ V}$};
\\end{tikzpicture}
\\caption{Charge redistribution between $C_1$ ($200\\text{ V}$) and $C_2$ ($0\\text{ V}$) until common potential $V_c = 100\\text{ V}$ is reached.}
\\end{figure}

[DERIVATION]
Given: $C_1 = 600\\text{ pF} = 600 \\times 10^{-12}\\text{ F}$, $V_1 = 200\\text{ V}$, and $C_2 = 600\\text{ pF}$, $V_2 = 0\\text{ V}$.

1. **Initial Electrostatic Energy ($U_i$):**
   $$U_i = \\frac{1}{2} C_1 V_1^2 = \\frac{1}{2} \\times (600 \\times 10^{-12}) \\times (200)^2 = 1.2 \\times 10^{-5}\\text{ J} = 12\\,\\mu\\text{J}$$

2. **Common Potential After Connection ($V_c$):**
   By conservation of total charge ($Q_{\\text{total}} = C_1 V_1 + C_2 V_2$):
   $$V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \\frac{600 \\times 200 + 0}{600 + 600} = 100\\text{ V}$$

3. **Final Electrostatic Energy ($U_f$):**
   $$U_f = \\frac{1}{2}(C_1 + C_2) V_c^2 = \\frac{1}{2}(1200 \\times 10^{-12}) \\times (100)^2 = 6.0 \\times 10^{-6}\\text{ J} = 6\\,\\mu\\text{J}$$

4. **Loss of Electrostatic Energy ($\\Delta U_{\\text{lost}}$):**
   $$\\Delta U_{\\text{lost}} = U_i - U_f = 1.2 \\times 10^{-5} - 0.6 \\times 10^{-5} = 6.0 \\times 10^{-6}\\text{ J}$$
   *(General formula check: $\\Delta U = \\frac{C_1 C_2}{2(C_1 + C_2)}(V_1 - V_2)^2 = \\frac{1}{4}CV_1^2 = 6.0 \\times 10^{-6}\\text{ J}$.)*
[/DERIVATION]

[RESULT]
$$\\Delta U_{\\text{lost}} = 6.0 \\times 10^{-6}\\text{ J} = 6.0\\,\\mu\\text{J}$$
Exactly **$50\\%$** of the initial stored energy is dissipated as heat in the connecting wires and electromagnetic radiation during charge redistribution.
[/RESULT]`,
  },

  // =========================================================================
  // 4. REFERENCE & COMPETITIVE EDGE (2)
  // =========================================================================
  {
    id: 'xii-2-comp-1',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'competitive',
    title: 'Electrostatic Potential $V(z)$ & Axial Electric Field $\\vec{E}(z) = -\\nabla V$ of a Uniformly Charged Disc',
    sourceBadge: 'Halliday, Resnick & Walker',
    content: `[STATEMENT]
A thin, non-conducting circular plastic disc of radius $R$ carries a uniform surface charge density $\\sigma$ (C/m$^2$).
(a) By dividing the disc into concentric elementary rings of radius $r$ and width $dr$, integrate to find the electrostatic potential $V(z)$ at a point $P$ on the central axis at distance $z > 0$ from the disc centre.
(b) Using the gradient relation $E_z = -\\frac{\\partial V}{\\partial z}$, deduce the axial electric field vector $\\vec{E}(z)$ and examine the limits $R \\to \\infty$ (infinite sheet) and $z \\gg R$ (point charge).
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[->, slate] (-0.5, 0) -- (4.5, 0) node[right] {$z$-axis};
\\draw[thick, red, fill=red, fill opacity=0.12] (0.5, -1.5) rectangle (0.65, 1.5);
\\draw[ultra thick, blue] (0.5, 0.85) -- (0.65, 1.05);
\\draw[ultra thick, blue] (0.5, -0.85) -- (0.65, -1.05);
\\draw[dashed, gray] (0.58, 0.95) -- (3.1, 0);
\\node[above, blue] at (0.58, 1.55) {Disc ($R, \\sigma$)};
\\node[left, blue] at (0.45, 0.95) {$dq = 2\\pi\\sigma r\\,dr$};
\\node[below] at (1.85, -0.05) {$z$};
\\node[above] at (2.0, 0.65) {$\\sqrt{z^2 + r^2}$};
\\draw[ultra thick, emerald, ->] (3.1, 0) -- (4.2, 0) node[above] {$\\vec{E}_z = -\\frac{\\partial V}{\\partial z}\\hat{k}$};
\\filldraw[black] (3.1, 0) circle (0.08);
\\node[below] at (3.1, -0.1) {$P(0,0,z)$};
\\end{tikzpicture}
\\caption{Elementary concentric ring of radius $r$, width $dr$, and charge $dq = \\sigma(2\\pi r\\,dr)$ contributing scalar potential $dV$ at axial point $P$.}
\\end{figure}

[DERIVATION]
### (a) Axial Electrostatic Potential $V(z)$
Consider an infinitesimal concentric ring of radius $r$ and radial width $dr$ on the disc.
1. **Area and Charge of the Elementary Ring:**
   $$dA = 2\\pi r\\,dr \\implies dq = \\sigma\\,dA = 2\\pi\\sigma r\\,dr$$

2. **Potential $dV$ at Axial Point $P$:**
   Since every point on this ring is at the same distance $\\sqrt{z^2 + r^2}$ from $P$:
   $$dV = \\frac{1}{4\\pi\\varepsilon_0} \\frac{dq}{\\sqrt{z^2 + r^2}} = \\frac{\\sigma}{2\\varepsilon_0} \\frac{r\\,dr}{\\sqrt{z^2 + r^2}}$$

3. **Integrating Over the Disc from $r = 0$ to $r = R$:**
   $$\\begin{aligned}
   V(z) &= \\frac{\\sigma}{2\\varepsilon_0} \\int_{0}^{R} \\frac{r\\,dr}{\\sqrt{z^2 + r^2}} \\\\[6pt]
   &= \\frac{\\sigma}{2\\varepsilon_0} \\left[ \\sqrt{z^2 + r^2} \\right]_{r=0}^{r=R} = \\frac{\\sigma}{2\\varepsilon_0} \\left( \\sqrt{z^2 + R^2} - z \\right)
   \\end{aligned}$$

### (b) Axial Electric Field via $E_z = -\\frac{\\partial V}{\\partial z}$
Differentiating $V(z)$ with respect to $z$ ($z > 0$):
$$\\begin{aligned}
E_z &= -\\frac{\\partial V}{\\partial z} = -\\frac{\\sigma}{2\\varepsilon_0} \\frac{d}{dz}\\left( (z^2 + R^2)^{1/2} - z \\right) \\\\[6pt]
&= -\\frac{\\sigma}{2\\varepsilon_0} \\left( \\frac{z}{\\sqrt{z^2 + R^2}} - 1 \\right) = \\frac{\\sigma}{2\\varepsilon_0} \\left( 1 - \\frac{z}{\\sqrt{z^2 + R^2}} \\right)
\\end{aligned}$$

- **Infinite Sheet Limit ($R \\to \\infty$ or $z \\ll R$):** $\\frac{z}{\\sqrt{z^2 + R^2}} \\to 0 \\implies E_z = \\frac{\\sigma}{2\\varepsilon_0}$, matching Gauss's law for an infinite plane sheet.
- **Far-Field Limit ($z \\gg R$):** Using binomial expansion $(1 + R^2/z^2)^{1/2} \\approx 1 + \\frac{R^2}{2z^2}$:
  $$V(z) \\approx \\frac{\\sigma}{2\\varepsilon_0} z \\left( 1 + \\frac{R^2}{2z^2} - 1 \\right) = \\frac{\\sigma(\\pi R^2)}{4\\pi\\varepsilon_0 z} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{z}$$
[/DERIVATION]

[RESULT]
- **Axial Potential:** $\\displaystyle V(z) = \\frac{\\sigma}{2\\varepsilon_0} \\left( \\sqrt{z^2 + R^2} - |z| \\right)$
- **Axial Electric Field:** $\\displaystyle \\vec{E}(z) = \\frac{\\sigma}{2\\varepsilon_0} \\left( 1 - \\frac{z}{\\sqrt{z^2 + R^2}} \\right) \\hat{k}$
[/RESULT]

[TIP]
**Power of Scalar Integration:** Computing $\\vec{E}(z)$ by first integrating scalar potential $V(z)$ and then taking $-\\partial V / \\partial z$ avoids resolving vector components and trigonometric integrals altogether!
[/TIP]`,
  },

  {
    id: 'xii-2-comp-2',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'competitive',
    title: 'Composite Series–Parallel Dielectric Capacitor ($K_1, K_2, K_3$) & Force on a Dielectric Slab',
    sourceBadge: 'Serway & Jewett',
    content: `[STATEMENT]
(a) A parallel-plate capacitor of plate area $A$ and separation $d$ is filled with three dielectric blocks as shown: the left half (area $A/2$) is filled throughout thickness $d$ with dielectric $K_1$, while the right half (area $A/2$) is split into two layers of thickness $d/2$ each with dielectrics $K_2$ and $K_3$. Derive the equivalent capacitance $C_{\\text{eq}}$.
(b) A parallel-plate capacitor with square plates of side $L$ and separation $d$ is connected to a battery of constant EMF $V$. A dielectric slab of constant $K$ is partially inserted a distance $x$ into the gap. Derive the electrostatic force $\\vec{F}$ pulling the slab inward.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[ultra thick, slate] (0, 2.2) -- (4.0, 2.2);
\\draw[ultra thick, slate] (0, 0) -- (4.0, 0);
\\draw[thick, blue, fill=blue, fill opacity=0.10] (0, 0) rectangle (2.0, 2.2);
\\draw[thick, emerald, fill=emerald, fill opacity=0.12] (2.0, 1.1) rectangle (4.0, 2.2);
\\draw[thick, amber, fill=amber, fill opacity=0.14] (2.0, 0) rectangle (4.0, 1.1);
\\node[blue] at (1.0, 1.1) {$K_1\\ (A/2, d)$};
\\node[emerald] at (3.0, 1.65) {$K_2\\ (A/2, d/2)$};
\\node[amber] at (3.0, 0.55) {$K_3\\ (A/2, d/2)$};
\\draw[ultra thick, red, ->] (4.3, 1.1) -- (5.2, 1.1) node[above] {$\\vec{F}_{\\text{slab}}$};
\\end{tikzpicture}
\\caption{Composite capacitor partitioned into parallel branch $C_1(K_1)$ and series branch $C_2(K_2)$–$C_3(K_3)$.}
\\end{figure}

[DERIVATION]
### (a) Equivalent Capacitance of the Three-Dielectric Composite
We partition the capacitor into two parallel sections of area $A/2$ each:

1. **Left Section ($C_1$, Area $A/2$, Thickness $d$, Dielectric $K_1$):**
   $$C_1 = \\frac{K_1 \\varepsilon_0 (A/2)}{d} = \\frac{K_1 \\varepsilon_0 A}{2d}$$

2. **Right Section ($C_2$ and $C_3$ in Series, Area $A/2$, Thickness $d/2$ each):**
   $$C_2 = \\frac{K_2 \\varepsilon_0 (A/2)}{d/2} = \\frac{K_2 \\varepsilon_0 A}{d}, \\qquad C_3 = \\frac{K_3 \\varepsilon_0 (A/2)}{d/2} = \\frac{K_3 \\varepsilon_0 A}{d}$$
   Since $C_2$ and $C_3$ are in series:
   $$C_{23} = \\frac{C_2 C_3}{C_2 + C_3} = \\frac{\\varepsilon_0 A}{d} \\left( \\frac{K_2 K_3}{K_2 + K_3} \\right)$$

3. **Total Equivalent Capacitance ($C_1 \\parallel C_{23}$):**
   $$C_{\\text{eq}} = C_1 + C_{23} = \\frac{\\varepsilon_0 A}{d} \\left[ \\frac{K_1}{2} + \\frac{K_2 K_3}{K_2 + K_3} \\right]$$

### (b) Electrostatic Force Pulling a Dielectric Slab Into a Capacitor
When the slab is inserted a distance $x$ (out of total length $L$), the capacitor consists of a dielectric-filled portion of area $L x$ in parallel with an air-filled portion of area $L(L - x)$:
$$C(x) = \\frac{K\\varepsilon_0 L x}{d} + \\frac{\\varepsilon_0 L(L - x)}{d} = \\frac{\\varepsilon_0 L}{d} \\left[ L + (K - 1)x \\right]$$

At constant battery voltage $V$, the electrostatic force pulling the slab into the capacitor is:
$$F_x = +\\left(\\frac{\\partial U}{\\partial x}\\right)_V = \\frac{1}{2} V^2 \\frac{dC(x)}{dx} = \\frac{\\varepsilon_0 L (K - 1) V^2}{2d}$$
[/DERIVATION]

[RESULT]
- **(a) Composite Capacitance:** $\\displaystyle C_{\\text{eq}} = \\frac{\\varepsilon_0 A}{d} \\left( \\frac{K_1}{2} + \\frac{K_2 K_3}{K_2 + K_3} \\right)$
- **(b) Inward Force on Dielectric Slab:** $\\displaystyle \\vec{F} = \\frac{\\varepsilon_0 L(K - 1)V^2}{2d}\\,\\hat{i}$ (independent of insertion depth $x$, directed inward due to fringing fields at the plate edges).
[/RESULT]`,
  },
];
