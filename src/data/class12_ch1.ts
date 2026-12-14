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

export const CLASS12_CH1_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch1-notes';

export const CLASS12_CH1_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  COULOMB_VECTOR: {
    caption:
      'Coulomb interaction in vector form between like charges $q_1$ and $q_2$ showing position vectors $\\vec{r}_1, \\vec{r}_2$ and action–reaction pair $\\vec{F}_{12}, \\vec{F}_{21}$.',
    svg: sciSvg(
      'c12-ch1-cv',
      `
      ${sciGrid(76, 48, 576, 304, 5, 4)}
      <line x1="76" y1="304" x2="76" y2="44" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch1-cv-arr-slate)"/>
      <line x1="76" y1="304" x2="580" y2="304" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch1-cv-arr-slate)"/>
      <circle cx="76" cy="304" r="3.5" fill="${SCI_PALETTE.ink}"/>
      <text x="62" y="320" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>
      <text x="64" y="54" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">y</text>
      <text x="580" y="322" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">x</text>

      <!-- Position vectors from O -->
      <line x1="76" y1="304" x2="218" y2="207" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch1-cv-arr-slate)"/>
      <line x1="76" y1="304" x2="418" y2="136" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch1-cv-arr-slate)"/>
      ${sciPill(126, 232, 'r⃗_{1}', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.ink, w: 34, h: 24 })}
      ${sciPill(274, 232, 'r⃗_{2}', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.ink, w: 34, h: 24 })}

      <!-- Relative position vector r21 = r2 - r1 -->
      <line x1="246" y1="193" x2="418" y2="133" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#c12-ch1-cv-arr-emerald)"/>
      ${sciPill(322, 134, 'r⃗_{21} = r⃗_{2} − r⃗_{1}', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 112, h: 26 })}

      <!-- Repulsive Coulomb force pair F12 & F21 -->
      <line x1="216" y1="204" x2="122" y2="237" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch1-cv-arr-rose)"/>
      <line x1="448" y1="122" x2="546" y2="88" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch1-cv-arr-blue)"/>
      ${sciPill(134, 190, 'F⃗_{12}', { fontFamily: SCI_FONT_SERIF, fontSize: 16, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 46, h: 26 })}
      ${sciPill(514, 68, 'F⃗_{21}', { fontFamily: SCI_FONT_SERIF, fontSize: 16, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 46, h: 26 })}

      ${sciPill(102, 66, "Newton's 3rd Law: F⃗_{12} = −F⃗_{21}", { anchor: 'start', fontSize: 12, color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 204, h: 26 })}

      <!-- Charges q1 & q2 -->
      ${sciCharge(232, 198, '+')}
      ${sciPill(252, 226, 'q<tspan baseline-shift="sub" font-size="75%">1</tspan> (+)', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, w: 52, h: 24 })}
      ${sciCharge(432, 128, '+')}
      ${sciPill(452, 158, 'q<tspan baseline-shift="sub" font-size="75%">2</tspan> (+)', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, w: 52, h: 24 })}
      `
    ),
  },

  DIPOLE_AXIAL: {
    caption:
      'Electric field at an axial point $P$ due to an electric dipole of length $2a$ and dipole moment $\\vec{p} = q(2a)\\hat{p}$.',
    svg: sciSvg(
      'c12-ch1-da',
      `
      <line x1="56" y1="166" x2="584" y2="166" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="6 4"/>
      <line x1="128" y1="166" x2="272" y2="166" stroke="${SCI_PALETTE.ink}" stroke-width="3.2"/>
      <circle cx="200" cy="166" r="4" fill="${SCI_PALETTE.ink}"/>
      <text x="200" y="190" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>

      <!-- Dipole charges -->
      ${sciCharge(128, 166, '−')}
      ${sciPill(128, 200, '−q', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.blueDark, w: 38, h: 24 })}
      ${sciCharge(272, 166, '+')}
      ${sciPill(272, 200, '+q', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.roseDark, w: 38, h: 24 })}

      <!-- Dipole moment p -->
      <line x1="146" y1="108" x2="254" y2="108" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-end="url(#c12-ch1-da-arr-emerald)"/>
      ${sciPill(200, 78, 'p⃗ = q(2a) p̂', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 102, h: 26 })}

      <!-- Half-length brackets a, a -->
      <line x1="128" y1="224" x2="128" y2="236" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <line x1="200" y1="224" x2="200" y2="236" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <line x1="272" y1="224" x2="272" y2="236" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <line x1="128" y1="230" x2="272" y2="230" stroke="${SCI_PALETTE.muted}" stroke-width="1.3"/>
      <text x="164" y="248" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" fill="${SCI_PALETTE.muted}">a</text>
      <text x="236" y="248" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" fill="${SCI_PALETTE.muted}">a</text>

      <!-- Distance r from O to P -->
      <line x1="200" y1="244" x2="200" y2="294" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="432" y1="176" x2="432" y2="294" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="204" y1="286" x2="428" y2="286" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-start="url(#c12-ch1-da-arr-slate)" marker-end="url(#c12-ch1-da-arr-slate)"/>
      ${sciPill(316, 286, 'r', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 16, color: SCI_PALETTE.ink, w: 28, h: 22 })}

      <!-- Point P and opposite E vectors -->
      ${sciDot(432, 166, SCI_PALETTE.ink, 4.5)}
      ${sciPill(432, 198, 'P', { fontFamily: SCI_FONT_SERIF, fontSize: 16, fontWeight: 700, w: 28, h: 24 })}

      <line x1="424" y1="166" x2="344" y2="166" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch1-da-arr-blue)"/>
      ${sciPill(380, 132, 'E⃗_{-q}', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 50, h: 26 })}

      <line x1="440" y1="166" x2="574" y2="166" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch1-da-arr-rose)"/>
      ${sciPill(516, 132, 'E⃗_{+q}', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 50, h: 26 })}

      <!-- Resultant E_net arrow -->
      <line x1="432" y1="232" x2="516" y2="232" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch1-da-arr-emerald)"/>
      ${sciPill(516, 258, 'E⃗_{net} (∥ p⃗, E_{+q} &gt; E_{-q})', { fontSize: 11.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 156, h: 24 })}
      `
    ),
  },

  DIPOLE_EQUATORIAL: {
    caption:
      'Cancellation of vertical field components and vector addition along $-\\hat{p}$ on the equatorial plane of an electric dipole.',
    svg: sciSvg(
      'c12-ch1-de',
      `
      <line x1="246" y1="36" x2="246" y2="300" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="246" y1="122" x2="516" y2="122" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="4 3"/>

      <!-- Geometry triangle -->
      <line x1="126" y1="280" x2="366" y2="280" stroke="${SCI_PALETTE.ink}" stroke-width="2.8"/>
      <line x1="126" y1="280" x2="246" y2="122" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" stroke-dasharray="5 4"/>
      <line x1="366" y1="280" x2="246" y2="122" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" stroke-dasharray="5 4"/>

      <!-- Projection rectangle at P for components -->
      <line x1="299" y1="52" x2="299" y2="192" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="246" y1="52" x2="299" y2="52" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="246" y1="192" x2="299" y2="192" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>

      <!-- Angle arcs theta -->
      <path d="M 156 280 A 30 30 0 0 0 144 256" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="162" y="268" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="600" fill="${SCI_PALETTE.ink}">θ</text>
      <path d="M 336 280 A 30 30 0 0 1 348 256" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="322" y="268" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="600" fill="${SCI_PALETTE.ink}">θ</text>
      <path d="M 282 122 A 36 36 0 0 0 268 93" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="275" y="108" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="600" fill="${SCI_PALETTE.ink}">θ</text>
      <path d="M 282 122 A 36 36 0 0 1 268 151" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="275" y="144" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="600" fill="${SCI_PALETTE.ink}">θ</text>

      <!-- Cancelling vertical sin theta components -->
      <line x1="246" y1="122" x2="246" y2="56" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#c12-ch1-de-arr-rose)"/>
      <line x1="246" y1="122" x2="246" y2="188" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#c12-ch1-de-arr-blue)"/>

      <!-- Electric field vectors at P -->
      <line x1="246" y1="122" x2="299" y2="52" stroke="${SCI_PALETTE.rose}" stroke-width="2.5" marker-end="url(#c12-ch1-de-arr-rose)"/>
      <line x1="246" y1="122" x2="299" y2="192" stroke="${SCI_PALETTE.blue}" stroke-width="2.5" marker-end="url(#c12-ch1-de-arr-blue)"/>
      <line x1="246" y1="122" x2="352" y2="122" stroke="${SCI_PALETTE.emerald}" stroke-width="3" marker-end="url(#c12-ch1-de-arr-emerald)"/>

      ${sciDot(246, 122, SCI_PALETTE.ink, 4.2)}
      ${sciPill(228, 122, 'P', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontSize: 16, fontWeight: 700, w: 26, h: 24 })}

      ${sciPill(314, 48, 'E⃗_{+q}', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 48, h: 24 })}
      ${sciPill(314, 196, 'E⃗_{-q}', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 48, h: 24 })}
      ${sciPill(368, 122, 'E⃗_{net} = 2E cosθ (−p̂)', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 154, h: 26 })}
      ${sciPill(392, 76, 'Vertical E sinθ terms cancel', { anchor: 'start', fontSize: 11, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 170, h: 22 })}

      <!-- Charges and base labels -->
      ${sciCharge(126, 280, '+')}
      <text x="126" y="308" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.roseDark}">+q</text>
      ${sciCharge(366, 280, '−')}
      <text x="366" y="308" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}">−q</text>
      <circle cx="246" cy="280" r="3.5" fill="${SCI_PALETTE.ink}"/>
      <text x="246" y="298" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>
      <text x="188" y="272" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" fill="${SCI_PALETTE.muted}">a</text>
      <text x="304" y="272" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" fill="${SCI_PALETTE.muted}">a</text>
      ${sciPill(246, 224, 'r', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, w: 26, h: 22 })}
      ${sciPill(162, 184, '√(r² + a²)', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14, color: SCI_PALETTE.muted, w: 78, h: 24 })}

      <!-- Dipole moment p pointing left (-q to +q) -->
      <line x1="294" y1="324" x2="198" y2="324" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch1-de-arr-emerald)"/>
      ${sciPill(308, 324, 'p⃗ (from −q to +q)', { anchor: 'start', fontSize: 11.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 126, h: 24 })}
      `
    ),
  },

  DIPOLE_TORQUE: {
    caption:
      'Electric dipole oriented at angle $\\theta$ in a uniform external electric field $\\vec{E}$ experiencing a restoring torque $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$.',
    svg: sciSvg(
      'c12-ch1-dt',
      `
      <!-- Uniform electric field background lines -->
      <g stroke="#cbd5e1" stroke-width="1.6" marker-end="url(#c12-ch1-dt-arr-muted)">
        <line x1="60" y1="68" x2="574" y2="68"/>
        <line x1="60" y1="120" x2="574" y2="120"/>
        <line x1="60" y1="172" x2="574" y2="172"/>
        <line x1="60" y1="224" x2="574" y2="224"/>
        <line x1="60" y1="276" x2="574" y2="276"/>
      </g>
      ${sciPill(574, 46, 'Uniform Field E⃗', { anchor: 'end', fontSize: 12, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 120, h: 24 })}

      <!-- Right-triangle lever geometry -->
      <line x1="198" y1="238" x2="412" y2="238" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="402" y1="102" x2="402" y2="238" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>
      <rect x="392" y="228" width="10" height="10" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>

      <!-- Lever arm dimension 2a sin(theta) -->
      <line x1="422" y1="106" x2="422" y2="234" stroke="${SCI_PALETTE.ink}" stroke-width="1.5" marker-start="url(#c12-ch1-dt-arr-slate)" marker-end="url(#c12-ch1-dt-arr-slate)"/>
      ${sciPill(434, 172, 'Lever arm = 2a sinθ', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14, color: SCI_PALETTE.ink, w: 132, h: 24 })}

      <!-- Dipole rod with metallic highlight -->
      <line x1="198" y1="238" x2="402" y2="102" stroke="${SCI_PALETTE.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="198" y1="238" x2="402" y2="102" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>

      <!-- Angle theta at -q -->
      <path d="M 248 238 A 50 50 0 0 0 240 210" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.8"/>
      ${sciPill(260, 224, 'θ', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.emeraldDark, w: 26, h: 22 })}

      <!-- Dipole moment p vector -->
      <line x1="238" y1="211" x2="352" y2="135" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-end="url(#c12-ch1-dt-arr-emerald)"/>
      ${sciPill(274, 146, 'p⃗ (2a)', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 60, h: 24 })}

      <!-- Restoring torque curved hint -->
      <path d="M 380 76 A 38 38 0 0 1 428 96" fill="none" stroke="${SCI_PALETTE.violet}" stroke-width="1.8" marker-end="url(#c12-ch1-dt-arr-violet)"/>
      ${sciPill(360, 62, 'τ⃗ = p⃗ × E⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.violet, bg: '#f5f3ff', border: '#c4b5fd', w: 82, h: 24 })}

      <!-- Forces on +q and -q -->
      <line x1="402" y1="102" x2="522" y2="102" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch1-dt-arr-rose)"/>
      ${sciPill(486, 80, 'F⃗_{+} = +qE⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 86, h: 25 })}

      <line x1="198" y1="238" x2="78" y2="238" stroke="${SCI_PALETTE.blue}" stroke-width="2.8" marker-end="url(#c12-ch1-dt-arr-blue)"/>
      ${sciPill(114, 212, 'F⃗_{-} = −qE⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 86, h: 25 })}

      ${sciCharge(198, 238, '−')}
      ${sciPill(198, 270, '−q', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.blueDark, w: 36, h: 22 })}
      ${sciCharge(402, 102, '+')}
      ${sciPill(402, 134, '+q', { fontFamily: SCI_FONT_SERIF, fontSize: 15, color: SCI_PALETTE.roseDark, w: 36, h: 22 })}
      `
    ),
  },

  GAUSS_PROOF: {
    caption:
      'Spherical Gaussian surface of radius $r$ concentric with point charge $+q$; $\\vec{E}$ and area vector $d\\vec{S}$ are radially collinear.',
    svg: sciSvg(
      'c12-ch1-gp',
      `
      <!-- Shaded 3D Spherical Gaussian Surface -->
      <circle cx="270" cy="180" r="112" fill="url(#c12-ch1-gp-grad-gauss)" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" stroke-dasharray="7 4"/>
      <ellipse cx="270" cy="180" rx="112" ry="30" fill="none" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="4 4"/>

      <!-- Subtle radial E field lines -->
      <g stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-opacity="0.55" marker-end="url(#c12-ch1-gp-arr-rose)">
        <line x1="252" y1="180" x2="128" y2="180"/>
        <line x1="270" y1="198" x2="270" y2="316"/>
        <line x1="257" y1="167" x2="174" y2="84"/>
      </g>

      <!-- Charge +q at center -->
      ${sciCharge(270, 180, '+')}
      ${sciPill(270, 212, '+q', { fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.roseDark, w: 36, h: 24 })}

      <!-- Radius line to patch dS -->
      <line x1="270" y1="180" x2="356" y2="108" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>
      ${sciPill(306, 134, 'r', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, color: SCI_PALETTE.ink, w: 24, h: 22 })}

      <!-- Highlighted Surface Element dS -->
      <ellipse cx="356" cy="108" rx="17" ry="9" transform="rotate(40 356 108)" fill="#bfdbfe" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.8"/>

      <!-- Outward Collinear E and dS vectors -->
      <line x1="354" y1="106" x2="438" y2="38" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch1-gp-arr-rose)"/>
      <line x1="362" y1="114" x2="416" y2="70" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch1-gp-arr-blue)"/>
      ${sciPill(452, 42, 'E⃗', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 16, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 36, h: 25 })}
      ${sciPill(430, 82, 'dS⃗ = dS r̂  (θ = 0°)', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 128, h: 26 })}

      ${sciPill(60, 316, 'Gaussian Sphere S (Radius r)', { anchor: 'start', fontSize: 12, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 184, h: 26 })}
      ${sciPill(580, 316, 'Φ_{E} = ∮ E⃗·dS⃗ = q / ε₀', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontSize: 14.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 176, h: 26 })}
      `
    ),
  },

  GAUSS_WIRE: {
    caption:
      'Coaxial cylindrical Gaussian surface of radius $r$ and length $l$ enclosing a uniformly charged wire of linear charge density $\\lambda$.',
    svg: sciSvg(
      'c12-ch1-gw',
      `
      <!-- 3D Gaussian Cylinder centered at x=242 -->
      <rect x="154" y="86" width="176" height="188" fill="url(#c12-ch1-gw-grad-gauss)"/>
      <ellipse cx="242" cy="86" rx="88" ry="22" fill="#dbeafe" fill-opacity="0.6" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" stroke-dasharray="5 3"/>
      <path d="M 154 274 A 88 22 0 0 1 330 274" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.3" stroke-dasharray="4 4"/>
      <path d="M 154 274 A 88 22 0 0 0 330 274" fill="#eff6ff" fill-opacity="0.45" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <line x1="154" y1="86" x2="154" y2="274" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <line x1="330" y1="86" x2="330" y2="274" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>

      <!-- Infinite Line Charge along x=242 -->
      <line x1="242" y1="28" x2="242" y2="332" stroke="${SCI_PALETTE.rose}" stroke-width="3.4" stroke-linecap="round"/>
      <g fill="${SCI_PALETTE.roseDark}" font-family="${SCI_FONT_SANS}" font-size="13" font-weight="800">
        <text x="228" y="48" text-anchor="middle">+</text>
        <text x="228" y="108" text-anchor="middle">+</text>
        <text x="228" y="164" text-anchor="middle">+</text>
        <text x="228" y="220" text-anchor="middle">+</text>
        <text x="228" y="316" text-anchor="middle">+</text>
      </g>
      ${sciPill(256, 46, 'Line Charge (+λ)', { anchor: 'start', fontSize: 12, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 122, h: 24 })}

      <!-- Length l dimension bracket on left -->
      <line x1="112" y1="86" x2="150" y2="86" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="112" y1="274" x2="150" y2="274" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="122" y1="90" x2="122" y2="270" stroke="${SCI_PALETTE.ink}" stroke-width="1.5" marker-start="url(#c12-ch1-gw-arr-slate)" marker-end="url(#c12-ch1-gw-arr-slate)"/>
      ${sciPill(98, 180, 'l', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 16, w: 28, h: 24 })}

      <!-- Radius r -->
      <line x1="242" y1="274" x2="326" y2="274" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch1-gw-arr-slate)"/>
      ${sciPill(284, 254, 'r', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 15, w: 26, h: 22 })}

      <!-- Curved wall E and dS -->
      <ellipse cx="330" cy="180" rx="7" ry="14" fill="#bfdbfe" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.4"/>
      <line x1="330" y1="173" x2="416" y2="173" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch1-gw-arr-rose)"/>
      <line x1="330" y1="187" x2="394" y2="187" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch1-gw-arr-blue)"/>
      ${sciPill(426, 174, 'Curved wall: E⃗ ∥ dS⃗ (θ = 0°)', { anchor: 'start', fontSize: 12, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 170, h: 26 })}

      <!-- Top & bottom caps zero flux -->
      <line x1="286" y1="80" x2="286" y2="42" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch1-gw-arr-blue)"/>
      <line x1="286" y1="80" x2="342" y2="80" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch1-gw-arr-rose)"/>
      ${sciPill(360, 74, 'Top cap: E⃗ ⊥ dS⃗ (Φ = 0)', { anchor: 'start', fontSize: 11.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 162, h: 24 })}

      <line x1="286" y1="284" x2="286" y2="322" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch1-gw-arr-blue)"/>
      ${sciPill(360, 310, 'Bottom cap: E⃗ ⊥ dS⃗ (Φ = 0)', { anchor: 'start', fontSize: 11.5, color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 178, h: 24 })}
      `
    ),
  },

  GAUSS_SHEET: {
    caption:
      'Cylindrical Gaussian pillbox piercing a uniformly charged infinite plane sheet of surface charge density $\\sigma$.',
    svg: sciSvg(
      'c12-ch1-gs',
      `
      <!-- Left half of Pillbox behind sheet -->
      <rect x="150" y="132" width="170" height="96" fill="url(#c12-ch1-gs-grad-gauss)"/>
      <ellipse cx="150" cy="180" rx="18" ry="48" fill="#dbeafe" fill-opacity="0.82" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <line x1="150" y1="132" x2="320" y2="132" stroke="${SCI_PALETTE.blue}" stroke-width="1.8"/>
      <line x1="150" y1="228" x2="320" y2="228" stroke="${SCI_PALETTE.blue}" stroke-width="1.8"/>

      <!-- Infinite Plane Sheet -->
      <polygon points="274,64 366,34 366,274 274,304" fill="url(#c12-ch1-gs-grad-sheet)" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <g fill="${SCI_PALETTE.roseDark}" font-family="${SCI_FONT_SANS}" font-size="13" font-weight="800">
        <text x="302" y="88">+</text><text x="336" y="76">+</text>
        <text x="292" y="122">+</text><text x="342" y="110">+</text>
        <text x="292" y="256">+</text><text x="342" y="244">+</text>
        <text x="298" y="286">+</text><text x="338" y="274">+</text>
      </g>

      <!-- Right half of Pillbox in front of sheet -->
      <rect x="320" y="132" width="170" height="96" fill="url(#c12-ch1-gs-grad-gauss)"/>
      <ellipse cx="320" cy="180" rx="16" ry="48" fill="#fda4af" fill-opacity="0.45" stroke="${SCI_PALETTE.roseDark}" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="320" y1="132" x2="490" y2="132" stroke="${SCI_PALETTE.blue}" stroke-width="1.8"/>
      <line x1="320" y1="228" x2="490" y2="228" stroke="${SCI_PALETTE.blue}" stroke-width="1.8"/>
      <ellipse cx="490" cy="180" rx="18" ry="48" fill="#dbeafe" fill-opacity="0.82" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      ${sciPill(320, 180, 'Area A', { fontSize: 11.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 54, h: 22 })}

      <!-- Zero flux curved wall indicator -->
      <line x1="230" y1="132" x2="230" y2="86" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch1-gs-arr-blue)"/>
      ${sciPill(148, 76, 'Curved wall: E⃗ ⊥ dS⃗ (Φ = 0)', { fontSize: 11.5, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 174, h: 24 })}

      <!-- Left Cap outward E and dS -->
      <line x1="150" y1="170" x2="62" y2="170" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch1-gs-arr-rose)"/>
      <line x1="150" y1="190" x2="86" y2="190" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch1-gs-arr-blue)"/>
      ${sciPill(62, 144, 'E⃗', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 34, h: 24 })}
      ${sciPill(62, 218, 'dS⃗ (Area A)', { anchor: 'start', fontFamily: SCI_FONT_SERIF, fontSize: 14, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 88, h: 24 })}

      <!-- Right Cap outward E and dS -->
      <line x1="490" y1="170" x2="578" y2="170" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch1-gs-arr-rose)"/>
      <line x1="490" y1="190" x2="554" y2="190" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch1-gs-arr-blue)"/>
      ${sciPill(578, 144, 'E⃗', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontSize: 15.5, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 34, h: 24 })}
      ${sciPill(578, 218, 'dS⃗ (Area A)', { anchor: 'end', fontFamily: SCI_FONT_SERIF, fontSize: 14, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 88, h: 24 })}

      ${sciPill(320, 326, 'Infinite Sheet (Density σ)', { fontSize: 12, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 162, h: 24 })}
      `
    ),
  },

  GAUSS_SHELL: {
    caption:
      'Concentric spherical Gaussian surfaces for a uniformly charged thin spherical shell of radius $R$: (a) external $r > R$ and (b) internal $r < R$.',
    svg: sciSvg(
      'c12-ch1-gsh',
      `
      ${sciPanel(20, 20, 290, 318, '(a) Gaussian Spheres (r &gt; R &amp; r &lt; R)', { accent: SCI_PALETTE.blueDark })}
      ${sciPanel(328, 20, 292, 318, '(b) Field E(r) vs Distance r', { accent: SCI_PALETTE.roseDark })}

      <!-- Left Panel Geometry centered at (165, 192) -->
      <circle cx="165" cy="192" r="102" fill="url(#c12-ch1-gsh-grad-gauss)" stroke="${SCI_PALETTE.blue}" stroke-width="1.9" stroke-dasharray="6 4"/>
      <circle cx="165" cy="192" r="66" fill="#fff1f2" fill-opacity="0.45" stroke="${SCI_PALETTE.rose}" stroke-width="2.8"/>
      <circle cx="165" cy="192" r="36" fill="#ecfdf5" fill-opacity="0.5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.8" stroke-dasharray="5 3"/>
      <circle cx="165" cy="192" r="3.5" fill="${SCI_PALETTE.ink}"/>
      <text x="155" y="206" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">O</text>

      <!-- Shell charges -->
      <g fill="${SCI_PALETTE.roseDark}" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="800" text-anchor="middle">
        <text x="165" y="138">+</text><text x="165" y="252">+</text>
        <text x="108" y="196">+</text><text x="222" y="196">+</text>
        <text x="124" y="154">+</text><text x="206" y="236">+</text>
      </g>

      <!-- Radii lines -->
      <line x1="165" y1="192" x2="222" y2="159" stroke="${SCI_PALETTE.roseDark}" stroke-width="1.5"/>
      <text x="196" y="168" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}">R</text>
      <line x1="165" y1="192" x2="253" y2="243" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.5"/>
      ${sciPill(218, 250, 'r &gt; R', { fontSize: 11, color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 46, h: 20 })}
      <line x1="165" y1="192" x2="134" y2="174" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.5"/>
      ${sciPill(112, 174, 'r &lt; R', { fontSize: 11, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 46, h: 20 })}

      <!-- Outward E & dS -->
      <line x1="237" y1="120" x2="275" y2="82" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch1-gsh-arr-rose)"/>
      ${sciPill(264, 72, 'E⃗, dS⃗', { fontFamily: SCI_FONT_SERIF, fontSize: 14, color: SCI_PALETTE.roseDark, w: 50, h: 22 })}
      ${sciPill(165, 314, 'q_{enc} = 0 for r &lt; R', { fontSize: 11.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 124, h: 22 })}

      <!-- Right Panel Plot -->
      ${sciGrid(382, 84, 594, 282, 4, 4)}
      <path d="M 456 108 C 482 182, 522 238, 586 262 L 586 282 L 456 282 Z" fill="url(#c12-ch1-gsh-grad-area-blue)"/>
      <line x1="382" y1="108" x2="456" y2="108" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="456" y1="108" x2="456" y2="282" stroke="${SCI_PALETTE.muted}" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="382" y1="282" x2="456" y2="282" stroke="${SCI_PALETTE.emerald}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M 456 108 C 482 182, 522 238, 586 262" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="456" cy="282" r="4" fill="#ffffff" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2"/>
      ${sciDot(456, 108, SCI_PALETTE.rose)}

      <line x1="382" y1="282" x2="598" y2="282" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch1-gsh-arr-slate)"/>
      <line x1="382" y1="282" x2="382" y2="78" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch1-gsh-arr-slate)"/>
      <text x="382" y="68" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}">E(r)</text>
      <text x="456" y="302" text-anchor="middle" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}">R</text>
      <text x="490" y="320" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="600" fill="${SCI_PALETTE.ink}">Distance r</text>
      <text x="374" y="112" text-anchor="end" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}">E<tspan baseline-shift="sub" font-size="75%">max</tspan></text>
      ${sciPill(418, 250, 'E = 0', { fontSize: 11.5, color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#6ee7b7', w: 48, h: 22 })}
      ${sciPill(526, 154, 'E ∝ 1/r²', { fontFamily: SCI_FONT_SERIF, fontStyle: 'italic', fontSize: 14, color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fda4af', w: 68, h: 24 })}
      `
    ),
  },
};

export const CLASS12_CH1_ENTRIES: PhysicsEntry[] = [
  // --- CORE DERIVATIONS (8) ---
  {
    id: 'xii-1-der-1',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: "1. Coulomb's Law in Vector Form & Newton's Third Law (Central Force)",
    sourceBadge: '',
    content: `[STATEMENT]
The electrostatic force between two stationary point charges $q_1$ and $q_2$ separated by a distance $r$ in vacuum is directly proportional to the product of the magnitudes of the charges, inversely proportional to the square of the distance between them, and acts strictly along the line joining the two charges.
[/STATEMENT]

[DIAGRAM:COULOMB_VECTOR]

[DERIVATION]
Let two point charges $q_1$ and $q_2$ be located at position vectors $\\vec{r}_1$ and $\\vec{r}_2$ relative to an origin $O$.

1. **Displacement Vectors:**
   The vector pointing from $q_1$ to $q_2$ is:
   $$\\vec{r}_{21} = \\vec{r}_2 - \\vec{r}_1, \\qquad \\hat{r}_{21} = \\frac{\\vec{r}_{21}}{|\\vec{r}_{21}|} = \\frac{\\vec{r}_2 - \\vec{r}_1}{r}$$
   Similarly, the vector pointing from $q_2$ to $q_1$ is $\\vec{r}_{12} = \\vec{r}_1 - \\vec{r}_2 = -\\vec{r}_{21}$, so $\\hat{r}_{12} = -\\hat{r}_{21}$.

2. **Force on $q_2$ due to $q_1$ ($\\vec{F}_{21}$):**
   $$\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{21}^2} \\hat{r}_{21} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3} (\\vec{r}_2 - \\vec{r}_1)$$

3. **Force on $q_1$ due to $q_2$ ($\\vec{F}_{12}$):**
   $$\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{12}^2} \\hat{r}_{12} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_{21}^2} (-\\hat{r}_{21}) = -\\vec{F}_{21}$$
[/DERIVATION]

[RESULT]
$$\\vec{F}_{21} = -\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r^2} \\hat{r}_{21}$$
Thus, Coulomb's force obeys **Newton's Third Law of Motion** and is a **central force** (acts along the line joining the centres of the two charges).
[/RESULT]

[TIP]
**Sign Convention Check:** Keep the algebraic signs of $q_1$ and $q_2$ in the vector formula. If $q_1 q_2 > 0$ (like charges), $\\vec{F}_{21}$ is along $+\\hat{r}_{21}$ (repulsive). If $q_1 q_2 < 0$ (unlike charges), $\\vec{F}_{21}$ is along $-\\hat{r}_{21}$ (attractive).
[/TIP]`,
  },
  {
    id: 'xii-1-der-2',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: '2. Electric Field on the Axial Line of an Electric Dipole',
    sourceBadge: '',
    content: `[STATEMENT]
Consider an electric dipole consisting of charges $-q$ and $+q$ separated by a small distance $2a$, with dipole moment $\\vec{p} = q(2a)\\hat{p}$ directed from $-q$ to $+q$. Derive an expression for the net electric field at an axial point $P$ at distance $r$ from the centre $O$ ($r > a$).
[/STATEMENT]

[DIAGRAM:DIPOLE_AXIAL]

[DERIVATION]
Let point $P$ lie on the dipole axis on the side of $+q$ at distance $r$ from the midpoint $O$.

1. **Electric field at $P$ due to $+q$ (distance $r - a$):**
   $$\\vec{E}_{+q} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{(r - a)^2} \\hat{p}$$

2. **Electric field at $P$ due to $-q$ (distance $r + a$):**
   $$\\vec{E}_{-q} = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{(r + a)^2} \\hat{p}$$

3. **Principle of Superposition (Net Field $\\vec{E}_{\\text{axial}}$):**
   $$\\begin{aligned}
   \\vec{E}_{\\text{axial}} &= \\vec{E}_{+q} + \\vec{E}_{-q} = \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{1}{(r - a)^2} - \\frac{1}{(r + a)^2} \\right] \\hat{p} \\\\[6pt]
   &= \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{(r + a)^2 - (r - a)^2}{(r^2 - a^2)^2} \\right] \\hat{p} \\\\[6pt]
   &= \\frac{q}{4\\pi\\varepsilon_0} \\frac{4ar}{(r^2 - a^2)^2} \\hat{p}
   \\end{aligned}$$

4. Substituting $p = q(2a)$:
   $$\\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2pr}{(r^2 - a^2)^2} \\hat{p}$$

5. **Short Dipole Approximation ($r \\gg a$):** Neglecting $a^2$ compared to $r^2$:
   $$\\vec{E}_{\\text{axial}} \\approx \\frac{1}{4\\pi\\varepsilon_0} \\frac{2\\vec{p}}{r^3}$$
[/DERIVATION]

[RESULT]
- **General expression:** $\\displaystyle \\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2\\vec{p}\\,r}{(r^2 - a^2)^2}$
- **For a short dipole ($r \\gg a$):** $\\displaystyle \\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2\\vec{p}}{r^3}$ (directed **parallel** to $\\vec{p}$).
[/RESULT]`,
  },
  {
    id: 'xii-1-der-3',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: '3. Electric Field on the Equatorial Plane of an Electric Dipole',
    sourceBadge: '',
    content: `[STATEMENT]
Derive the electric field intensity at a point $P$ on the perpendicular bisector (equatorial plane) of an electric dipole of dipole moment $\\vec{p} = q(2a)\\hat{p}$, at a distance $r$ from the centre $O$.
[/STATEMENT]

[DIAGRAM:DIPOLE_EQUATORIAL]

[DERIVATION]
The distance of point $P$ from both $+q$ and $-q$ is $\\sqrt{r^2 + a^2}$.

1. **Magnitudes of fields due to $+q$ and $-q$:**
   $$E_{+q} = E_{-q} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2 + a^2}$$

2. **Resolution into Components:**
   Let $\\theta$ be the angle between the dipole axis and the line joining either charge to $P$.
   - The vertical components $E_{+q}\\sin\\theta$ and $E_{-q}\\sin\\theta$ are equal in magnitude and opposite in direction along the equatorial line, so they **cancel out**.
   - The horizontal components $E_{+q}\\cos\\theta$ and $E_{-q}\\cos\\theta$ add up in the direction **opposite to $\\vec{p}$** (i.e., along $-\\hat{p}$).

3. **Resultant Electric Field:**
   $$\\begin{aligned}
   \\vec{E}_{\\text{eq}} &= -(E_{+q}\\cos\\theta + E_{-q}\\cos\\theta)\\hat{p} \\\\[6pt]
   &= -2 \\left( \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2 + a^2} \\right) \\cos\\theta\\, \\hat{p}
   \\end{aligned}$$
   From geometry, $\\cos\\theta = \\frac{a}{\\sqrt{r^2 + a^2}}$. Substituting this gives:
   $$\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{q(2a)}{(r^2 + a^2)^{3/2}} \\hat{p} = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}}{(r^2 + a^2)^{3/2}}$$

4. **Short Dipole Approximation ($r \\gg a$):**
   $$\\vec{E}_{\\text{eq}} \\approx -\\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}}{r^3}$$
[/DERIVATION]

[RESULT]
- **General expression:** $\\displaystyle \\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}}{(r^2 + a^2)^{3/2}}$
- **For $r \\gg a$:** $\\displaystyle \\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{\\vec{p}}{r^3}$ (directed **antiparallel** to $\\vec{p}$).
[/RESULT]

[TIP]
**High-Yield CBSE Ratio:** For the same distance $r \\gg a$, $\\left|\\vec{E}_{\\text{axial}}\\right| = 2\\left|\\vec{E}_{\\text{eq}}\\right|$, and the angle between $\\vec{E}_{\\text{axial}}$ and $\\vec{E}_{\\text{eq}}$ is $180^\\circ$.
[/TIP]`,
  },
  {
    id: 'xii-1-der-4',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: '4. Torque & Potential Energy of a Dipole in a Uniform External Electric Field',
    sourceBadge: '',
    content: `[STATEMENT]
Obtain expressions for (i) the torque acting on an electric dipole of dipole moment $\\vec{p}$ placed at an angle $\\theta$ in a uniform electric field $\\vec{E}$, and (ii) the electrostatic potential energy stored in the dipole.
[/STATEMENT]

[DIAGRAM:DIPOLE_TORQUE]

[DERIVATION]
### Part (i): Net Force and Torque
In a uniform electric field $\\vec{E}$, the charge $+q$ experiences force $\\vec{F}_+ = +q\\vec{E}$ and $-q$ experiences $\\vec{F}_- = -q\\vec{E}$.

1. **Net Force:** $\\vec{F}_{\\text{net}} = +q\\vec{E} + (-q\\vec{E}) = \\vec{0}$. Hence, there is no translational acceleration.
2. **Torque (Couple):** Since the two equal and opposite forces act along different lines of action separated by a perpendicular distance $2a\\sin\\theta$, they form a couple:
   $$\\tau = \\text{Magnitude of either force} \\times \\text{Perpendicular arm} = (qE)(2a\\sin\\theta) = pE\\sin\\theta$$
   In vector form, using the right-hand rule:
   $$\\vec{\\tau} = \\vec{p} \\times \\vec{E}$$
   This torque tends to align $\\vec{p}$ parallel to $\\vec{E}$.

### Part (ii): Potential Energy $U(\\theta)$
The external work done in slowly rotating the dipole from an initial angle $\\theta_0$ to $\\theta$ against the electric torque is:
$$W = \\int_{\\theta_0}^{\\theta} \\tau_{\\text{ext}}\\, d\\theta = \\int_{\\theta_0}^{\\theta} pE\\sin\\theta\\, d\\theta = pE\\left[-\\cos\\theta\\right]_{\\theta_0}^{\\theta} = pE(\\cos\\theta_0 - \\cos\\theta)$$

Choosing the standard reference angle of zero potential energy at $\\theta_0 = 90^\\circ$ (where $\\cos 90^\\circ = 0$):
$$U(\\theta) = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$$
[/DERIVATION]

[RESULT]
- **Torque:** $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$, with magnitude $\\tau = pE\\sin\\theta$.
- **Potential Energy:** $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$.
[/RESULT]

[TIP]
**Equilibrium States:**
- $\\theta = 0^\\circ$: $\\tau = 0$, $U = -pE$ (minimum) $\\rightarrow$ **Stable Equilibrium**.
- $\\theta = 180^\\circ$: $\\tau = 0$, $U = +pE$ (maximum) $\\rightarrow$ **Unstable Equilibrium**.
- In a **non-uniform** field, both net force $\\vec{F}_{\\text{net}} \\neq \\vec{0}$ and torque $\\vec{\\tau}$ can act simultaneously.
[/TIP]`,
  },
  {
    id: 'xii-1-der-5',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: "5. Statement & Proof of Gauss's Law",
    sourceBadge: '',
    content: `[STATEMENT]
**Gauss's Law:** The total electric flux $\\Phi_E$ through any closed surface (Gaussian surface) in vacuum is equal to $\\frac{1}{\\varepsilon_0}$ times the total net charge $q_{\\text{enc}}$ enclosed inside the surface:
$$\\Phi_E = \\oint_S \\vec{E} \\cdot d\\vec{S} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$$
[/STATEMENT]

[DIAGRAM:GAUSS_PROOF]

[DERIVATION]
Consider an isolated point charge $+q$ placed at the centre $O$ of an imaginary spherical Gaussian surface $S$ of radius $r$.

1. **Electric Field on the Surface:**
   At any point on the spherical surface, the magnitude of the electric field is uniform and radially outward:
   $$\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2} \\hat{r}$$

2. **Differential Area Vector:**
   Consider an infinitesimal surface element of area $dS$ on the sphere. Its outward normal is also along $\\hat{r}$, so:
   $$d\\vec{S} = dS\\,\\hat{r}$$

3. **Flux through Element $dS$:**
   Since $\\vec{E} \\parallel d\\vec{S}$ ($\\theta = 0^\\circ$):
   $$d\\Phi_E = \\vec{E} \\cdot d\\vec{S} = E\\,dS\\cos 0^\\circ = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2} dS$$

4. **Total Electric Flux over Closed Sphere $S$:**
   Since $r$ is constant across the sphere, $E$ comes outside the surface integral:
   $$\\Phi_E = \\oint_S \\vec{E} \\cdot d\\vec{S} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2} \\oint_S dS = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2} (4\\pi r^2) = \\frac{q}{\\varepsilon_0}$$

By the **superposition principle**, if multiple charges $q_1, q_2, \\dots, q_n$ lie inside an arbitrary closed surface, the net flux equals $\\frac{1}{\\varepsilon_0}\\sum q_i = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$. Charges outside the closed surface contribute zero net flux because every field line entering the surface also exits it.
[/DERIVATION]

[RESULT]
$$\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{S} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$$
[/RESULT]`,
  },
  {
    id: 'xii-1-der-6',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: '6. Electric Field due to an Infinitely Long Straight Uniformly Charged Wire',
    sourceBadge: '',
    content: `[STATEMENT]
Using Gauss's Law, derive an expression for the electric field intensity at a perpendicular distance $r$ from an infinitely long, thin straight wire carrying a uniform linear charge density $\\lambda$ (C/m).
[/STATEMENT]

[DIAGRAM:GAUSS_WIRE]

[DERIVATION]
1. **Symmetry Analysis:**
   By cylindrical symmetry, the electric field $\\vec{E}$ at any point at perpendicular distance $r$ from the wire is purely **radial** (perpendicular to the wire) and depends only on $r$.

2. **Choice of Gaussian Surface:**
   Construct a coaxial closed right-circular cylinder of radius $r$ and length $l$ around the wire. It consists of three parts: top flat cap ($S_1$), bottom flat cap ($S_2$), and curved cylindrical surface ($S_3$).

3. **Charge Enclosed:**
   $$q_{\\text{enc}} = \\lambda l$$

4. **Flux Calculation:**
   - **Flat end-caps ($S_1, S_2$):** The area vector $d\\vec{S}$ is parallel to the wire, whereas $\\vec{E}$ is radial ($\\theta = 90^\\circ$). Hence:
     $$\\Phi_1 = \\int_{S_1} E\\,dS\\cos 90^\\circ = 0, \\qquad \\Phi_2 = \\int_{S_2} E\\,dS\\cos 90^\\circ = 0$$
   - **Curved surface ($S_3$):** Everywhere on $S_3$, $\\vec{E} \\parallel d\\vec{S}$ ($\\theta = 0^\\circ$) and $E$ is constant in magnitude:
     $$\\Phi_3 = \\int_{S_3} E\\,dS\\cos 0^\\circ = E \\int_{S_3} dS = E(2\\pi r l)$$

5. **Applying Gauss's Law:**
   $$\\Phi_{\\text{net}} = \\Phi_1 + \\Phi_2 + \\Phi_3 = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$$
   $$E(2\\pi r l) = \\frac{\\lambda l}{\\varepsilon_0} \\implies E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$$
[/DERIVATION]

[RESULT]
$$\\vec{E} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} \\hat{n} = \\frac{2k\\lambda}{r} \\hat{n}$$
where $\\hat{n}$ is the radial unit vector perpendicular to the wire (outward if $\\lambda > 0$, inward if $\\lambda < 0$). Notice $E \\propto \\frac{1}{r}$.
[/RESULT]`,
  },
  {
    id: 'xii-1-der-7',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: '7. Electric Field due to a Uniformly Charged Infinite Plane Sheet',
    sourceBadge: '',
    content: `[STATEMENT]
Use Gauss's Law to find the electric field due to a uniformly charged infinite plane thin sheet with uniform surface charge density $\\sigma$ (C/m$^2$).
[/STATEMENT]

[DIAGRAM:GAUSS_SHEET]

[DERIVATION]
1. **Symmetry:**
   By planar symmetry, $\\vec{E}$ must be directed perpendicular to the sheet everywhere (outward on both sides if $\\sigma > 0$) and has the same magnitude at equal perpendicular distances on either side.

2. **Gaussian Surface (Pillbox):**
   Choose a cylindrical Gaussian pillbox of cross-sectional area $A$ piercing the sheet perpendicularly, with its two flat end-caps equidistant from the sheet.

3. **Charge Enclosed:**
   $$q_{\\text{enc}} = \\sigma A$$

4. **Flux Calculation:**
   - **Curved surface:** $\\vec{E}$ is parallel to the axis while $d\\vec{S}$ on the curved wall is perpendicular to the axis ($\\theta = 90^\\circ$), so $\\Phi_{\\text{curved}} = 0$.
   - **Two flat end-caps:** On both left and right caps of area $A$, $\\vec{E}$ and $d\\vec{S}$ point in the same outward direction ($\\theta = 0^\\circ$):
     $$\\Phi_{\\text{net}} = EA + EA = 2EA$$

5. **Applying Gauss's Law:**
   $$2EA = \\frac{\\sigma A}{\\varepsilon_0} \\implies E = \\frac{\\sigma}{2\\varepsilon_0}$$
[/DERIVATION]

[RESULT]
$$\\vec{E} = \\frac{\\sigma}{2\\varepsilon_0} \\hat{n}$$
The electric field is **uniform** and **independent of distance** from the infinite plane sheet.
[/RESULT]

[TIP]
**Two Parallel Sheets:** For two oppositely charged infinite sheets ($+\\sigma$ and $-\\sigma$, like a parallel-plate capacitor), fields cancel outside ($E_{\\text{out}} = 0$) and add inside: $E_{\\text{in}} = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}$.
[/TIP]`,
  },
  {
    id: 'xii-1-der-8',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'derivations',
    title: '8. Electric Field due to a Uniformly Charged Thin Spherical Shell ($r > R$, $r = R$, $r < R$)',
    sourceBadge: '',
    content: `[STATEMENT]
Using Gauss's Law, determine the electric field of a uniformly charged thin spherical shell of radius $R$ carrying total charge $q$ (surface charge density $\\sigma = \\frac{q}{4\\pi R^2}$) at points (i) outside ($r > R$), (ii) on the surface ($r = R$), and (iii) inside ($r < R$) the shell.
[/STATEMENT]

[DIAGRAM:GAUSS_SHELL]

[DERIVATION]
By spherical symmetry, $\\vec{E}$ is radial everywhere and depends only on the radial distance $r$ from the centre $O$.

### Case I: Point Outside the Shell ($r > R$)
Construct a concentric spherical Gaussian surface of radius $r > R$.
- Enclosed charge: $q_{\\text{enc}} = q = 4\\pi R^2 \\sigma$.
- Total flux: $\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{S} = E(4\\pi r^2)$.
- By Gauss's Law:
  $$E(4\\pi r^2) = \\frac{q}{\\varepsilon_0} \\implies E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2}$$
  *(The shell behaves as if its entire charge $q$ were concentrated at the centre $O$.)*

### Case II: Point on the Surface ($r = R$)
Setting $r = R$ in the external formula:
$$E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{R^2} = \\frac{4\\pi R^2 \\sigma}{4\\pi\\varepsilon_0 R^2} = \\frac{\\sigma}{\\varepsilon_0}$$

### Case III: Point Inside the Shell ($r < R$)
Construct a concentric spherical Gaussian surface of radius $r < R$.
- Since all charge resides on the outer surface of radius $R$, the enclosed charge inside radius $r < R$ is **zero**: $q_{\\text{enc}} = 0$.
- By Gauss's Law:
  $$E(4\\pi r^2) = \\frac{0}{\\varepsilon_0} = 0 \\implies E = 0$$
[/DERIVATION]

[RESULT]
$$E(r) = \\begin{cases} 0 & \\text{for } r < R \\\\[6pt] \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{R^2} & \\text{for } r = R \\\\[8pt] \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2} & \\text{for } r > R \\end{cases}$$
[/RESULT]

[TIP]
**Electrostatic Shielding:** Because $E = 0$ inside a charged conducting shell regardless of external charges on the shell, sensitive instruments are enclosed in hollow metallic cavities to shield them from external electrostatic fields.
[/TIP]`,
  },

  // --- SELECTED NCERT EXAMPLES (3) ---
  {
    id: 'xii-1-ex-1',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 1.4 — Force on a Charge at the Centroid of an Equilateral Triangle',
    sourceBadge: '',
    content: `[STATEMENT]
Consider three charges $q_1, q_2, q_3$ each equal to $q$ at the vertices of an equilateral triangle of side $l$. What is the force on a charge $Q$ (with the same sign as $q$) placed at the centroid of the triangle?
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (A) at (0, 3.2);
\\coordinate (B) at (-2.2, 0);
\\coordinate (C) at (2.2, 0);
\\coordinate (O) at (0, 1.07);
\\draw[thick, slate] (B) -- (C) -- (A) -- cycle;
\\draw[dashed, gray] (A) -- (O);
\\draw[dashed, gray] (B) -- (O);
\\draw[dashed, gray] (C) -- (O);
\\draw[ultra thick, red, ->] (O) -- (0, 0.15) node[below] {$\\vec{F}_1$};
\\draw[ultra thick, blue, ->] (O) -- (1.05, 1.58) node[above right] {$\\vec{F}_2$};
\\draw[ultra thick, emerald, ->] (O) -- (-1.05, 1.58) node[above left] {$\\vec{F}_3$};
\\filldraw[red] (A) circle (0.11);
\\filldraw[blue] (B) circle (0.11);
\\filldraw[emerald] (C) circle (0.11);
\\filldraw[black] (O) circle (0.11);
\\node[above] at (A) {$A (+q)$};
\\node[below left] at (B) {$B (+q)$};
\\node[below right] at (C) {$C (+q)$};
\\node[right] at (0.15, 0.95) {$O (Q)$};
\\end{tikzpicture}
\\caption{Symmetrical force vectors $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ acting on charge $Q$ at the centroid $O$.}
\\end{figure}

[DERIVATION]
1. **Distance from Each Vertex to Centroid $O$:**
   In an equilateral triangle of side $l$, the altitude is $AD = l\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}l$.
   Since the centroid $O$ divides the median in the ratio $2:1$:
   $$r = AO = BO = CO = \\frac{2}{3} \\left(\\frac{\\sqrt{3}}{2}l\\right) = \\frac{l}{\\sqrt{3}}$$

2. **Magnitudes of Individual Forces:**
   $$F_1 = F_2 = F_3 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{qQ}{r^2} = \\frac{3qQ}{4\\pi\\varepsilon_0 l^2}$$

3. **Vector Addition by Symmetry:**
   - $\\vec{F}_1$ (due to $A$) acts downward along $\\vec{AO}$.
   - $\\vec{F}_2$ (due to $B$) and $\\vec{F}_3$ (due to $C$) have equal magnitudes $F$ and an angle of $120^\\circ$ between them.
   - Magnitude of resultant $\\vec{F}_{23} = \\vec{F}_2 + \\vec{F}_3$:
     $$F_{23} = \\sqrt{F^2 + F^2 + 2F^2\\cos 120^\\circ} = \\sqrt{2F^2 + 2F^2(-0.5)} = F$$
     By symmetry, $\\vec{F}_{23}$ points vertically **upward** (along $\\vec{OA}$), exactly opposite to $\\vec{F}_1$.

4. **Net Force:**
   $$\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_{23} = \\vec{0}$$
[/DERIVATION]

[RESULT]
$$\\vec{F}_{\\text{net}} = \\vec{0}$$
The net electrostatic force on $Q$ at the centroid is **zero** by rotational symmetry.
[/RESULT]`,
  },
  {
    id: 'xii-1-ex-2',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 1.8 — Electron vs. Proton Fall Time in a Uniform Electric Field',
    sourceBadge: '',
    content: `[STATEMENT]
An electron falls through a distance of $1.5\\text{ cm}$ in a uniform electric field of magnitude $2.0 \\times 10^4\\text{ N/C}$. The direction of the field is reversed keeping its magnitude unchanged and a proton falls through the same distance. Compute the time of fall in each case and contrast the situation with that of 'free fall under gravity'.
[/STATEMENT]

[DERIVATION]
Given: $h = 1.5\\text{ cm} = 1.5 \\times 10^{-2}\\text{ m}$, $E = 2.0 \\times 10^4\\text{ N/C}$, $e = 1.6 \\times 10^{-19}\\text{ C}$.
- Mass of electron: $m_e = 9.11 \\times 10^{-31}\\text{ kg}$
- Mass of proton: $m_p = 1.67 \\times 10^{-27}\\text{ kg}$

1. **General Time-of-Fall Formula:**
   Starting from rest ($u = 0$), acceleration is $a = \\frac{eE}{m}$. Using $h = \\frac{1}{2}at^2$:
   $$t = \\sqrt{\\frac{2h}{a}} = \\sqrt{\\frac{2hm}{eE}}$$

2. **Time of Fall for the Electron ($t_e$):**
   $$\\begin{aligned}
   t_e &= \\sqrt{\\frac{2 \\times (1.5 \\times 10^{-2}) \\times (9.11 \\times 10^{-31})}{(1.6 \\times 10^{-19}) \\times (2.0 \\times 10^4)}} \\\\[6pt]
   &= \\sqrt{\\frac{2.733 \\times 10^{-32}}{3.2 \\times 10^{-15}}} = \\sqrt{8.54 \\times 10^{-18}} \\approx 2.92 \\times 10^{-9}\\text{ s}
   \\end{aligned}$$

3. **Time of Fall for the Proton ($t_p$):**
   $$\\begin{aligned}
   t_p &= \\sqrt{\\frac{2 \\times (1.5 \\times 10^{-2}) \\times (1.67 \\times 10^{-27})}{3.2 \\times 10^{-15}}} \\\\[6pt]
   &= \\sqrt{1.5656 \\times 10^{-14}} \\approx 1.25 \\times 10^{-7}\\text{ s}
   \\end{aligned}$$

4. **Comparison with Free Fall Under Gravity:**
   - Acceleration of proton: $a_p = \\frac{eE}{m_p} = \\frac{3.2 \\times 10^{-15}}{1.67 \\times 10^{-27}} \\approx 1.9 \\times 10^{12}\\text{ m/s}^2 \\gg g\\ (9.8\\text{ m/s}^2)$.
   - Under gravity, all objects fall with the same acceleration $g$ independent of mass. In an electric field, the **lighter particle (electron)** has a far greater acceleration ($a \\propto 1/m$) and falls much faster ($t \\propto \\sqrt{m}$).
[/DERIVATION]

[RESULT]
- **Electron fall time:** $t_e \\approx 2.9 \\times 10^{-9}\\text{ s}$
- **Proton fall time:** $t_p \\approx 1.25 \\times 10^{-7}\\text{ s}$
- Gravitational acceleration ($9.8\\text{ m/s}^2$) is completely negligible compared to $a_p \\sim 10^{12}\\text{ m/s}^2$ and $a_e \\sim 10^{15}\\text{ m/s}^2$.
[/RESULT]`,
  },
  {
    id: 'xii-1-ex-3',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'examples',
    title: 'NCERT Example 1.11 — Non-Uniform Field Cube Flux ($E_x = \\alpha x^{1/2}$)',
    sourceBadge: '',
    content: `[STATEMENT]
The electric field components in a region are $E_x = \\alpha x^{1/2}$, $E_y = E_z = 0$, in which $\\alpha = 800\\text{ N/(C}\\cdot\\text{m}^{1/2})$. A cube of side $a = 0.1\\text{ m}$ is placed with its left face at $x = a$ and right face at $x = 2a$. Calculate (a) the net electric flux through the cube, and (b) the charge enclosed within the cube.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[->, slate] (-0.4, 0) -- (4.6, 0) node[right] {$x$};
\\draw[->, slate] (0, -0.3) -- (0, 2.8) node[above] {$y$};
\\draw[thick, blue, fill=blue, fill opacity=0.08] (1.3, 0.4) rectangle (2.7, 1.8);
\\draw[thick, blue] (1.75, 0.85) rectangle (3.15, 2.25);
\\draw[thick, blue] (1.3, 0.4) -- (1.75, 0.85);
\\draw[thick, blue] (2.7, 0.4) -- (3.15, 0.85);
\\draw[thick, blue] (1.3, 1.8) -- (1.75, 2.25);
\\draw[thick, blue] (2.7, 1.8) -- (3.15, 2.25);
\\draw[ultra thick, red, ->] (1.3, 1.1) -- (0.5, 1.1) node[above] {$\\hat{n}_L, \\vec{E}_L$};
\\draw[ultra thick, emerald, ->] (3.15, 1.55) -- (4.15, 1.55) node[above] {$\\hat{n}_R, \\vec{E}_R$};
\\node[below] at (1.3, 0.35) {$x=a$};
\\node[below] at (2.7, 0.35) {$x=2a$};
\\end{tikzpicture}
\\caption{Cube of side $a$ positioned between $x = a$ and $x = 2a$ in a spatially varying field $\\vec{E} = \\alpha x^{1/2}\\hat{i}$.}
\\end{figure}

[DERIVATION]
Since $\\vec{E} = E_x\\hat{i}$ is purely along the $+x$-axis, the outward normals of the top, bottom, front, and back faces are perpendicular to $\\vec{E}$ ($\cos 90^\\circ = 0$). Thus, **only the left and right faces** contribute to flux.

1. **Flux through the Left Face ($x = a$):**
   Outward normal $\\hat{n}_L = -\\hat{i}$, area $S = a^2$, field $E_L = \\alpha a^{1/2}$:
   $$\\Phi_L = \\vec{E}_L \\cdot (a^2\\hat{n}_L) = -E_L a^2 = -\\alpha a^{1/2} a^2 = -\\alpha a^{5/2}$$

2. **Flux through the Right Face ($x = 2a$):**
   Outward normal $\\hat{n}_R = +\\hat{i}$, field $E_R = \\alpha (2a)^{1/2} = \\sqrt{2}\\,\\alpha a^{1/2}$:
   $$\\Phi_R = \\vec{E}_R \\cdot (a^2\\hat{n}_R) = +E_R a^2 = \\sqrt{2}\\,\\alpha a^{5/2}$$

3. **(a) Net Electric Flux:**
   $$\\begin{aligned}
   \\Phi_{\\text{net}} &= \\Phi_L + \\Phi_R = \\alpha a^{5/2}(\\sqrt{2} - 1) \\\\[6pt]
   &= 800 \\times (0.1)^{5/2} \\times (1.4142 - 1) \\\\[6pt]
   &= 800 \\times 0.0031623 \\times 0.4142 \\approx 1.048\\text{ N}\\cdot\\text{m}^2/\\text{C}
   \\end{aligned}$$

4. **(b) Charge Enclosed ($q_{\\text{enc}}$):**
   By Gauss's Law, $q_{\\text{enc}} = \\varepsilon_0 \\Phi_{\\text{net}}$:
   $$q_{\\text{enc}} = (8.854 \\times 10^{-12}) \\times 1.048 \\approx 9.27 \\times 10^{-12}\\text{ C}$$
[/DERIVATION]

[RESULT]
- **(a) Net Flux:** $\\Phi_{\\text{net}} \\approx 1.05\\text{ N}\\cdot\\text{m}^2/\\text{C}$
- **(b) Enclosed Charge:** $q_{\\text{enc}} \\approx 9.27 \\times 10^{-12}\\text{ C}$
[/RESULT]`,
  },

  // --- SELECTED NCERT EXERCISES (3) ---
  {
    id: 'xii-1-exc-1',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Exercise 1.8 — Electric Field at the Midpoint of Two Point Charges',
    sourceBadge: '',
    content: `[STATEMENT]
Two point charges $q_A = 3\\,\\mu\\text{C}$ and $q_B = -3\\,\\mu\\text{C}$ are located $20\\text{ cm}$ apart in vacuum.
(a) What is the electric field at the midpoint $O$ of the line $AB$ joining the two charges?
(b) If a negative test charge of magnitude $1.5 \\times 10^{-9}\\text{ C}$ is placed at this point, what is the force experienced by the test charge?
[/STATEMENT]

[DERIVATION]
Given: $q_A = +3 \\times 10^{-6}\\text{ C}$, $q_B = -3 \\times 10^{-6}\\text{ C}$, separation $AB = 20\\text{ cm} = 0.20\\text{ m}$.
Distance of midpoint $O$ from each charge: $r = 10\\text{ cm} = 0.10\\text{ m}$.

### (a) Electric Field at Midpoint $O$
1. **Field due to $q_A (+3\\,\\mu\\text{C})$:**
   Directed **away from $A$**, i.e., along $\\vec{OB}$:
   $$E_A = \\frac{1}{4\\pi\\varepsilon_0} \\frac{|q_A|}{r^2} = \\frac{9 \\times 10^9 \\times 3 \\times 10^{-6}}{(0.10)^2} = 2.7 \\times 10^6\\text{ N/C} \\quad (\\text{along } \\vec{OB})$$

2. **Field due to $q_B (-3\\,\\mu\\text{C})$:**
   Directed **toward $B$**, which is also along $\\vec{OB}$:
   $$E_B = \\frac{1}{4\\pi\\varepsilon_0} \\frac{|q_B|}{r^2} = \\frac{9 \\times 10^9 \\times 3 \\times 10^{-6}}{(0.10)^2} = 2.7 \\times 10^6\\text{ N/C} \\quad (\\text{along } \\vec{OB})$$

3. **Resultant Field at $O$:**
   Since $\\vec{E}_A$ and $\\vec{E}_B$ point in the **same direction** ($A \\to B$):
   $$E_O = E_A + E_B = 2.7 \\times 10^6 + 2.7 \\times 10^6 = 5.4 \\times 10^6\\text{ N/C} \\quad (\\text{along } \\vec{OB})$$

### (b) Force on Negative Test Charge
Test charge $q_0 = -1.5 \\times 10^{-9}\\text{ C}$:
$$F = |q_0| E_O = (1.5 \\times 10^{-9}) \\times (5.4 \\times 10^6) = 8.1 \\times 10^{-3}\\text{ N}$$
Because $q_0$ is negative, $\\vec{F} = q_0 \\vec{E}_O$ acts **opposite to $\\vec{E}_O$**, i.e., along $\\vec{OA}$ (toward $q_A$).
[/DERIVATION]

[RESULT]
- **(a)** $E_O = 5.4 \\times 10^6\\text{ N/C}$ directed along $\\vec{OB}$ (from $+3\\,\\mu\\text{C}$ toward $-3\\,\\mu\\text{C}$).
- **(b)** $F = 8.1 \\times 10^{-3}\\text{ N}$ directed along $\\vec{OA}$ (toward $+3\\,\\mu\\text{C}$).
[/RESULT]`,
  },
  {
    id: 'xii-1-exc-2',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Exercise 1.14 — Charge-to-Mass Ratio ($q/m$) from Parabolic Plate Deflection',
    sourceBadge: '',
    content: `[STATEMENT]
Three charged particles enter a uniform electrostatic field between two horizontal oppositely charged plates with equal initial horizontal velocities $v_x$. Particles 1 and 2 deflect upward toward the positive plate, while particle 3 deflects downward toward the negative plate, exhibiting the largest vertical deflection at the exit. Identify the signs of the three charges and determine which particle has the highest charge-to-mass ratio ($q/m$).
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[ultra thick, red] (0, 2.2) -- (4.2, 2.2);
\\draw[ultra thick, blue] (0, 0) -- (4.2, 0);
\\node[left, red] at (0, 2.2) {$+$};
\\node[left, blue] at (0, 0) {$-$};
\\draw[dashed, slate] (-0.4, 1.1) -- (4.4, 1.1);
\\draw[thick, blue, ->] (0, 1.1) -- (4.1, 1.6) node[right] {$1$};
\\draw[thick, blue, ->] (0, 1.1) -- (4.1, 1.9) node[right] {$2$};
\\draw[thick, red, ->] (0, 1.1) -- (4.1, 0.15) node[right] {$3$};
\\node[above] at (2.1, 2.25) {Top Plate ($+$)};
\\node[below] at (2.1, -0.05) {Bottom Plate ($-$)};
\\end{tikzpicture}
\\caption{Parabolic trajectories of three charged particles entering a vertical uniform electric field with equal horizontal speeds.}
\\end{figure}

[DERIVATION]
1. **Determining Signs of Charges:**
   - The uniform electric field $\\vec{E}$ inside the plates points vertically **downward** (from the upper $+$ plate to the lower $-$ plate).
   - **Particles 1 and 2** deflect upward toward the positive plate, so they experience a force opposite to $\\vec{E}$; therefore, **1 and 2 are negatively charged**.
   - **Particle 3** deflects downward toward the negative plate (in the direction of $\\vec{E}$); therefore, **3 is positively charged**.

2. **Determining Highest Charge-to-Mass Ratio ($q/m$):**
   Let the plate length be $L$ and common horizontal speed be $v_x$.
   - Time spent inside the field: $t = \\frac{L}{v_x}$ (same for all three particles).
   - Vertical acceleration: $a_y = \\frac{|q|E}{m}$.
   - Vertical deflection at exit ($u_y = 0$):
     $$y = \\frac{1}{2} a_y t^2 = \\frac{1}{2} \\left(\\frac{|q|E}{m}\\right) \\left(\\frac{L}{v_x}\\right)^2 = \\left(\\frac{E L^2}{2 v_x^2}\\right) \\frac{|q|}{m}$$
   Since $E, L,$ and $v_x$ are identical for all three particles:
   $$|y| \\propto \\frac{|q|}{m}$$
   Particle 3 undergoes the greatest vertical displacement $|y|$ while traversing the plates, so it possesses the largest $q/m$ ratio.
[/DERIVATION]

[RESULT]
- **Signs:** Particles 1 & 2 are **negative**; Particle 3 is **positive**.
- **Highest $q/m$:** **Particle 3** has the highest charge-to-mass ratio because $y \\propto q/m$ for equal entry speeds.
[/RESULT]`,
  },
  {
    id: 'xii-1-exc-3',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'exercises',
    title: 'NCERT Exercise 1.18 — Flux Through a $10\\text{ cm}$ Square Face Below a Point Charge',
    sourceBadge: '',
    content: `[STATEMENT]
A point charge $+10\\,\\mu\\text{C}$ is at a distance $5\\text{ cm}$ directly above the centre of a square of side $10\\text{ cm}$. What is the magnitude of the electric flux through the square? *(Hint: Think of the square as one face of a cube with edge $10\\text{ cm}$.)*
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[thick, blue, fill=blue, fill opacity=0.07] (0, 0) rectangle (2.2, 2.2);
\\draw[dashed, slate] (0.6, 0.6) rectangle (2.8, 2.8);
\\draw[dashed, slate] (0, 0) -- (0.6, 0.6);
\\draw[dashed, slate] (2.2, 0) -- (2.8, 0.6);
\\draw[dashed, slate] (0, 2.2) -- (0.6, 2.8);
\\draw[dashed, slate] (2.2, 2.2) -- (2.8, 2.8);
\\filldraw[red] (1.4, 1.4) circle (0.1);
\\node[above right, red] at (1.4, 1.4) {$+10\\mu\\text{C}$};
\\node[below] at (1.1, -0.05) {Square face ($10\\text{ cm} \\times 10\\text{ cm}$)};
\\end{tikzpicture}
\\caption{Imaginary Gaussian cube of side $10\\text{ cm}$ enclosing the $+10\\,\\mu\\text{C}$ charge symmetrically at its geometric centre.}
\\end{figure}

[DERIVATION]
1. **Constructing a Symmetric Gaussian Cube:**
   Since the charge $q = +10\\,\\mu\\text{C} = 10 \\times 10^{-6}\\text{ C}$ lies at $d = 5\\text{ cm} = \\frac{10\\text{ cm}}{2}$ directly above the centre of the $10\\text{ cm} \\times 10\\text{ cm}$ square, we can enclose $q$ at the **exact centre** of an imaginary cube of edge length $a = 10\\text{ cm}$, with the given square forming one of its 6 identical faces.

2. **Total Flux Through the Cube (Gauss's Law):**
   $$\\Phi_{\\text{cube}} = \\frac{q}{\\varepsilon_0}$$

3. **Flux Through One Square Face:**
   By symmetry, the electric flux is shared equally among all 6 faces of the cube:
   $$\\begin{aligned}
   \\Phi_{\\text{square}} &= \\frac{1}{6} \\Phi_{\\text{cube}} = \\frac{q}{6\\varepsilon_0} \\\\[6pt]
   &= \\frac{10 \\times 10^{-6}}{6 \\times 8.854 \\times 10^{-12}} \\\\[6pt]
   &= \\frac{10^{-5}}{5.3124 \\times 10^{-11}} \\approx 1.88 \\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}
   \\end{aligned}$$
[/DERIVATION]

[RESULT]
$$\\Phi_{\\text{square}} = \\frac{q}{6\\varepsilon_0} \\approx 1.88 \\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$$
[/RESULT]`,
  },

  // --- REFERENCE & COMPETITIVE EDGE (2) ---
  {
    id: 'xii-1-comp-1',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'competitive',
    title: 'Electric Field on the Axis of a Uniformly Charged Ring & Extremum Analysis',
    sourceBadge: 'Halliday, Resnick & Walker',
    content: `[STATEMENT]
A thin, non-conducting plastic ring of radius $R$ carries a uniformly distributed positive charge $q$.
(a) Derive the electric field $\\vec{E}(x)$ at a point $P$ on the central axis at distance $x$ from the centre of the ring.
(b) Show that for $x \\gg R$, the ring reduces to a point charge.
(c) Find the axial distance $x_{\\max}$ where the electric field magnitude is maximum, and evaluate $E_{\\max}$.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[->, slate] (-0.5, 0) -- (4.5, 0) node[right] {$x$-axis};
\\draw[ultra thick, red] (0.5, -1.3) -- (0.5, 1.3);
\\draw[dashed, gray] (0.5, 1.3) -- (3.1, 0);
\\draw[dashed, gray] (0.5, -1.3) -- (3.1, 0);
\\filldraw[red] (0.5, 1.3) circle (0.09);
\\node[above] at (0.5, 1.35) {$dq$};
\\node[left] at (0.45, 0.65) {$R$};
\\node[below] at (1.8, -0.05) {$x$};
\\node[above] at (1.9, 0.72) {$r = \\sqrt{x^2+R^2}$};
\\draw[ultra thick, blue, ->] (3.1, 0) -- (4.1, 0.48) node[above right] {$d\\vec{E}$};
\\draw[ultra thick, emerald, ->] (3.1, 0) -- (4.2, 0) node[below] {$\\vec{E}_{\\text{net}}$};
\\node[below] at (3.1, -0.08) {$P$};
\\end{tikzpicture}
\\caption{Ring element $dq$ producing $d\\vec{E}$ at axial point $P$; perpendicular components cancel by axial symmetry.}
\\end{figure}

[DERIVATION]
### (a) Axial Electric Field $E(x)$
Consider an infinitesimal arc element $ds$ carrying charge $dq = \\lambda\\,ds$ at distance $r = \\sqrt{x^2 + R^2}$ from $P$.
- Magnitude of element field: $dE = \\frac{1}{4\\pi\\varepsilon_0} \\frac{dq}{x^2 + R^2}$.
- By circular symmetry around the axis, perpendicular components $dE\\sin\\theta$ due to diametrically opposite elements cancel out.
- Only axial components $dE\\cos\\theta$ survive, where $\\cos\\theta = \\frac{x}{\\sqrt{x^2 + R^2}}$:
  $$E(x) = \\int dE\\cos\\theta = \\frac{1}{4\\pi\\varepsilon_0} \\frac{x}{(x^2 + R^2)^{3/2}} \\int dq = \\frac{1}{4\\pi\\varepsilon_0} \\frac{qx}{(x^2 + R^2)^{3/2}}$$

### (b) Far-Field Limit ($x \\gg R$)
When $x \\gg R$, $(x^2 + R^2)^{3/2} \\approx x^3$, giving:
$$E(x) \\approx \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{x^2}$$
From far away, any finite charged object behaves like a point charge.

### (c) Condition for Maximum Field
Differentiate $E(x)$ with respect to $x$ and set $\\frac{dE}{dx} = 0$:
$$\\frac{d}{dx} \\left[ x(x^2 + R^2)^{-3/2} \\right] = (x^2 + R^2)^{-3/2} - \\frac{3}{2}x(2x)(x^2 + R^2)^{-5/2} = 0$$
Multiply through by $(x^2 + R^2)^{5/2}$:
$$(x^2 + R^2) - 3x^2 = 0 \\implies R^2 = 2x^2 \\implies x_{\\max} = \\pm\\frac{R}{\\sqrt{2}}$$
Substituting $x_{\\max} = \\frac{R}{\\sqrt{2}}$ back into $E(x)$:
$$E_{\\max} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q(R/\\sqrt{2})}{\\left(\\frac{3}{2}R^2\\right)^{3/2}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2q}{3\\sqrt{3}\\,R^2}$$
[/DERIVATION]

[RESULT]
- **Axial Field:** $\\displaystyle \\vec{E}(x) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{qx}{(x^2 + R^2)^{3/2}}\\hat{i}$
- **Maximum Field Position:** $\\displaystyle x = \\pm\\frac{R}{\\sqrt{2}}$, with $\\displaystyle E_{\\max} = \\frac{2q}{12\\sqrt{3}\\,\\pi\\varepsilon_0 R^2}$
[/RESULT]

[TIP]
**CBSE Competency / JEE Link:** If a small negative charge $-q_0$ is displaced slightly ($x \\ll R$) from the centre of the ring, $E(x) \\approx \\frac{q}{4\\pi\\varepsilon_0 R^3}x$, so restoring force $F = -kx$ produces **Simple Harmonic Motion** with $\\omega = \\sqrt{\\frac{qq_0}{4\\pi\\varepsilon_0 m R^3}}$.
[/TIP]`,
  },
  {
    id: 'xii-1-comp-2',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'competitive',
    title: 'Electrostatic Force Balance on Two Identical Suspended Charged Spheres',
    sourceBadge: 'Serway & Jewett',
    content: `[STATEMENT]
Two identical small pith spheres, each of mass $m$, are suspended from a common pivot by light insulating threads of length $L$. When each sphere is given an identical charge $q$, they repel and settle in equilibrium with each thread making a small angle $\\theta$ with the vertical. Show that the equilibrium separation $x$ between the spheres is:
$$x \\approx \\left( \\frac{q^2 L}{2\\pi\\varepsilon_0 m g} \\right)^{1/3}$$
Also determine how $x$ changes if the entire setup is immersed in a liquid of density $\\rho_l$ and dielectric constant $K$ (sphere density $\\rho_s$).
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (P) at (0, 2.8);
\\coordinate (A) at (-1.1, 0.3);
\\coordinate (B) at (1.1, 0.3);
\\draw[dashed, gray] (P) -- (0, 0.1);
\\draw[thick, slate] (P) -- (A);
\\draw[thick, slate] (P) -- (B);
\\draw[thick, blue, ->] (A) -- (-2.1, 0.3) node[left] {$\\vec{F}_e$};
\\draw[thick, blue, ->] (B) -- (2.1, 0.3) node[right] {$\\vec{F}_e$};
\\draw[thick, emerald, ->] (B) -- (1.1, -0.5) node[below] {$m\\vec{g}$};
\\draw[thick, red, ->] (B) -- (0.7, 1.2) node[right] {$\\vec{T}$};
\\filldraw[amber] (A) circle (0.11);
\\filldraw[amber] (B) circle (0.11);
\\node[above] at (P) {Pivot};
\\node[below] at (0, 0.25) {$x$};
\\node[right] at (0.12, 2.0) {$\\theta$};
\\end{tikzpicture}
\\caption{Free-body force equilibrium ($\\vec{T}, m\\vec{g}, \\vec{F}_e$) for two identical charged spheres suspended from a common pivot.}
\\end{figure}

[DERIVATION]
1. **Free-Body Equilibrium of the Right Sphere:**
   Let $T$ be the tension in the thread and $F_e = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q^2}{x^2}$ be the mutual electrostatic repulsion.
   - Horizontal balance: $T\\sin\\theta = F_e$
   - Vertical balance: $T\\cos\\theta = mg$

   Dividing the two equations:
   $$\\tan\\theta = \\frac{F_e}{mg} = \\frac{q^2}{4\\pi\\varepsilon_0 m g x^2}$$

2. **Small-Angle Approximation ($\sin\\theta \\approx \\tan\\theta$):**
   From geometry, $\\sin\\theta = \\frac{x/2}{L} = \\frac{x}{2L}$. For small $\\theta$ ($\\theta < 10^\\circ$), $\\tan\\theta \\approx \\sin\\theta = \\frac{x}{2L}$:
   $$\\frac{x}{2L} = \\frac{q^2}{4\\pi\\varepsilon_0 m g x^2} \\implies x^3 = \\frac{q^2 L}{2\\pi\\varepsilon_0 m g}$$
   $$x = \\left( \\frac{q^2 L}{2\\pi\\varepsilon_0 m g} \\right)^{1/3}$$

3. **Immersion in a Dielectric Liquid (Buoyancy + Permittivity):**
   In a liquid of density $\\rho_l$ and dielectric constant $K$:
   - Effective downward weight: $mg_{\\text{eff}} = mg\\left(1 - \\frac{\\rho_l}{\\rho_s}\\right)$
   - Electrostatic force reduces by factor $K$: $F_e' = \\frac{F_e}{K}$
   If the equilibrium angle $\\theta$ remains unchanged:
   $$\\tan\\theta = \\frac{F_e}{mg} = \\frac{F_e / K}{mg\\left(1 - \\frac{\\rho_l}{\\rho_s}\\right)} \\implies K = \\frac{1}{1 - \\frac{\\rho_l}{\\rho_s}} = \\frac{\\rho_s}{\\rho_s - \\rho_l}$$
[/DERIVATION]

[RESULT]
- **In air/vacuum (small $\\theta$):** $\\displaystyle x = \\left( \\frac{q^2 L}{2\\pi\\varepsilon_0 m g} \\right)^{1/3}$
- **Invariant-angle dielectric condition:** $\\displaystyle K = \\frac{\\rho_s}{\\rho_s - \\rho_l}$
[/RESULT]`,
  },
];
