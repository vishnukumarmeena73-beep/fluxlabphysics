import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciDot,
  sciPanel,
  sciPill,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH5_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch5-notes';

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 5 (MAGNETISM AND MATTER)
   ========================================================================== */
export const CLASS12_CH5_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  SOLENOID_AS_BAR_MAGNET: {
    caption:
      'Figure 5.1: A finite closely-wound solenoid of radius a, length 2l, and n turns per unit length modeled as a continuous stack of circular current elements of thickness dx containing (n dx) turns',
    svg: sciSvg(
      'c12-ch5-solenoid',
      `
      <!-- Coordinate Axes -->
      <line x1="50" y1="172" x2="592" y2="172" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch5-solenoid-arr-muted)"/>
      <text x="600" y="177" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">x</text>
      <line x1="198" y1="260" x2="198" y2="86" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="4,4"/>
      <text x="184" y="190" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">O</text>

      <!-- Finite Solenoid Cylinder (from x = -l to x = +l) -->
      <rect x="88" y="110" width="220" height="124" fill="url(#c12-ch5-solenoid-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="88" cy="172" rx="16" ry="62" fill="#e2e8f0" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="308" cy="172" rx="16" ry="62" fill="#f1f5f9" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>

      <!-- Solenoid windings -->
      <g stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,3" fill="none">
        <ellipse cx="122" cy="172" rx="12" ry="62"/>
        <ellipse cx="158" cy="172" rx="12" ry="62"/>
        <ellipse cx="272" cy="172" rx="12" ry="62"/>
      </g>

      <!-- Highlighted Elemental Strip of thickness dx at x -->
      <path d="M 232 110 L 250 110 A 12 62 0 0 1 250 234 L 232 234 A 12 62 0 0 0 232 110 Z" fill="#ffe4e6" fill-opacity="0.85" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <ellipse cx="232" cy="172" rx="12" ry="62" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.9"/>
      ${sciPill(241, 90, 'dx (n dx turns)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 108, h: 22, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Radius a -->
      <line x1="308" y1="172" x2="308" y2="112" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch5-solenoid-arr-blue)"/>
      <text x="319" y="146" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="start">a</text>

      <!-- Position x from O to strip dx -->
      <line x1="198" y1="146" x2="241" y2="146" stroke="${SCI_PALETTE.rose}" stroke-width="1.9" marker-end="url(#c12-ch5-solenoid-arr-rose)"/>
      <text x="219" y="138" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">x</text>

      <!-- S and N pole indicators inside solenoid -->
      <text x="108" y="132" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>
      <text x="288" y="132" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>

      <!-- Magnetic Dipole Moment m -->
      <line x1="126" y1="204" x2="268" y2="204" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch5-solenoid-arr-blue)"/>
      ${sciPill(198, 224, 'm⃗ = n(2l) I (πa²) î', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 142, h: 23, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Axial Observation Point P at distance r -->
      ${sciDot(478, 172, SCI_PALETTE.ink, 5)}
      <text x="478" y="196" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">P (r ≫ a, l)</text>
      <line x1="478" y1="172" x2="574" y2="172" stroke="${SCI_PALETTE.emerald}" stroke-width="3.2" marker-end="url(#c12-ch5-solenoid-arr-emerald)"/>
      <rect x="438" y="122" width="166" height="27" rx="13.5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="521" y="141" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗_{axial} = (μ₀/4π)(2m⃗/r³)</text>

      <!-- Top Bracket (r - x) -->
      <line x1="241" y1="78" x2="241" y2="48" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="478" y1="164" x2="478" y2="48" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="330" y1="56" x2="244" y2="56" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch5-solenoid-arr-muted)"/>
      <line x1="390" y1="56" x2="475" y2="56" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch5-solenoid-arr-muted)"/>
      ${sciPill(360, 56, 'r − x', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 56, h: 22, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Bottom Dimensions: x = -l, x = +l, 2l, and r -->
      <text x="88" y="252" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">x = −l</text>
      <text x="308" y="252" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">x = +l</text>

      <line x1="88" y1="258" x2="88" y2="284" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="308" y1="258" x2="308" y2="284" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="152" y1="274" x2="91" y2="274" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch5-solenoid-arr-muted)"/>
      <line x1="244" y1="274" x2="305" y2="274" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch5-solenoid-arr-muted)"/>
      ${sciPill(198, 274, 'Length = 2l', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 88, h: 22, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <line x1="198" y1="292" x2="198" y2="320" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="478" y1="204" x2="478" y2="320" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="262" y1="310" x2="201" y2="310" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" marker-end="url(#c12-ch5-solenoid-arr-blue)"/>
      <line x1="414" y1="310" x2="475" y2="310" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" marker-end="url(#c12-ch5-solenoid-arr-blue)"/>
      ${sciPill(338, 310, 'Axial Distance r from O', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 152, h: 23, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  BAR_MAGNET_AXIAL_EQUATORIAL: {
    caption:
      'Figure 5.2: Magnetic field of a short bar magnet (magnetic dipole moment m⃗ from S to N) at an Axial Point P (B⃗_axial parallel to m⃗) and an Equatorial Point Q (B⃗_eq antiparallel to m⃗)',
    svg: sciSvg(
      'c12-ch5-barmagnet',
      `
      <!-- Axial & Equatorial Reference Axes centered at O(224, 240) -->
      <line x1="56" y1="240" x2="594" y2="240" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="5,4"/>
      <line x1="224" y1="316" x2="224" y2="48" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- Shaded Bar Magnet S - N -->
      <rect x="136" y="216" width="88" height="48" rx="4" fill="url(#c12-ch5-barmagnet-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2.2"/>
      <text x="172" y="246" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S (−q<tspan baseline-shift="sub" font-size="75%">m</tspan>)</text>

      <rect x="224" y="216" width="88" height="48" rx="4" fill="url(#c12-ch5-barmagnet-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <text x="276" y="246" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N (+q<tspan baseline-shift="sub" font-size="75%">m</tspan>)</text>

      <!-- Center O & Magnetic Dipole Moment m (S -> N) -->
      ${sciDot(224, 240, SCI_PALETTE.ink, 4)}
      <text x="224" y="276" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">O</text>

      <line x1="178" y1="202" x2="270" y2="202" stroke="${SCI_PALETTE.ink}" stroke-width="2.6" marker-end="url(#c12-ch5-barmagnet-arr-slate)"/>
      <text x="224" y="186" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">m⃗</text>

      <!-- Length 2l Bracket -->
      <line x1="136" y1="268" x2="136" y2="310" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="312" y1="268" x2="312" y2="310" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="184" y1="300" x2="139" y2="300" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch5-barmagnet-arr-muted)"/>
      <line x1="264" y1="300" x2="309" y2="300" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" marker-end="url(#c12-ch5-barmagnet-arr-muted)"/>
      ${sciPill(224, 300, '2l (l + l)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 78, h: 22, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Axial Point P & Net B_axial -->
      ${sciDot(444, 240, SCI_PALETTE.ink, 5)}
      <text x="444" y="264" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">P (Axial Point)</text>
      <line x1="444" y1="240" x2="572" y2="240" stroke="${SCI_PALETTE.emerald}" stroke-width="3.2" marker-end="url(#c12-ch5-barmagnet-arr-emerald)"/>
      <rect x="422" y="190" width="166" height="27" rx="13.5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="505" y="209" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗_{axial} = (μ₀/4π)(2m⃗/r³)</text>

      <!-- Equatorial Point Q & Distance Lines -->
      <line x1="146" y1="216" x2="224" y2="96" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="302" y1="216" x2="224" y2="96" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="296" y="152" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="start">√(r² + l²)</text>

      ${sciDot(224, 96, SCI_PALETTE.ink, 5)}
      <text x="242" y="90" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">Q (Equatorial Point)</text>

      <!-- Component Vectors B_N & B_S with Parallelogram Completion -->
      <line x1="190" y1="44" x2="156" y2="96" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="190" y1="148" x2="156" y2="96" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>

      <line x1="224" y1="96" x2="190" y2="44" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch5-barmagnet-arr-rose)"/>
      <text x="210" y="48" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">B⃗_{N}</text>

      <line x1="224" y1="96" x2="190" y2="148" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch5-barmagnet-arr-blue)"/>
      <text x="206" y="148" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="start">B⃗_{S}</text>

      <!-- Net Equatorial Field B_eq (pointing left, antiparallel to m) -->
      <line x1="224" y1="96" x2="120" y2="96" stroke="${SCI_PALETTE.emerald}" stroke-width="3.2" marker-end="url(#c12-ch5-barmagnet-arr-emerald)"/>
      <rect x="44" y="44" width="150" height="27" rx="13.5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="119" y="63" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗_{eq} = −(μ₀/4π)(m⃗/r³)</text>
    `
    ),
  },

  DIPOLE_TORQUE_ENERGY: {
    caption:
      'Figure 5.3: A bar magnet (magnetic dipole moment m⃗) inclined at angle θ to a uniform magnetic field B⃗ experiences a restoring torque τ⃗ = m⃗ × B⃗ and stores magnetic potential energy U = −m⃗·B⃗ = −m B cosθ',
    svg: sciSvg(
      'c12-ch5-torque',
      `
      <!-- Uniform Horizontal B-field Lines -->
      <g stroke="${SCI_PALETTE.emerald}" stroke-width="1.7" stroke-dasharray="7,4" marker-end="url(#c12-ch5-torque-arr-emerald)">
        <line x1="48" y1="70" x2="386" y2="70"/>
        <line x1="48" y1="134" x2="386" y2="134"/>
        <line x1="48" y1="198" x2="386" y2="198"/>
        <line x1="48" y1="262" x2="386" y2="262"/>
      </g>
      ${sciPill(322, 48, 'Uniform Field', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 96, h: 22, fontSize: 12, fontFamily: SCI_FONT_SANS })}
      <text x="380" y="52" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- Perpendicular Lever Arm Geometry -->
      <line x1="132" y1="232" x2="292" y2="232" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="288" y1="146" x2="288" y2="104" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch5-torque-arr-muted)"/>
      <line x1="288" y1="186" x2="288" y2="228" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch5-torque-arr-muted)"/>
      ${sciPill(330, 166, '2l sinθ', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 62, h: 22, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Shaded Bar Magnet rotated at angle theta (-40.2 deg about (210, 166)) -->
      <g transform="translate(210, 166) rotate(-40.2)">
        <rect x="-102" y="-12" width="102" height="24" rx="3" fill="url(#c12-ch5-torque-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
        <rect x="0" y="-12" width="102" height="24" rx="3" fill="url(#c12-ch5-torque-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
        <text x="-80" y="5" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>
        <text x="80" y="5" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>
        <line x1="-54" y1="0" x2="54" y2="0" stroke="${SCI_PALETTE.ink}" stroke-width="2.4" marker-end="url(#c12-ch5-torque-arr-slate)"/>
      </g>
      ${sciDot(210, 166, SCI_PALETTE.ink, 4)}
      <text x="200" y="138" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">m⃗</text>

      <!-- Angle theta between m and B -->
      <line x1="210" y1="166" x2="300" y2="166" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>
      <path d="M 256 166 A 46 46 0 0 0 245 136" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <text x="266" y="156" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      <!-- North & South Pole Force Couple Vectors -->
      <line x1="292" y1="100" x2="380" y2="100" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch5-torque-arr-rose)"/>
      <text x="342" y="88" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗_{N} = +q_{m} B⃗</text>

      <line x1="128" y1="232" x2="48" y2="232" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch5-torque-arr-blue)"/>
      <text x="88" y="218" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">F⃗_{S} = −q_{m} B⃗</text>

      <!-- Torque summary pill -->
      ${sciPill(218, 308, 'Restoring Torque:   τ⃗ = m⃗ × B⃗   (τ = m B sinθ)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 300, h: 28, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      <!-- Right Panel: Potential Energy & Equilibrium States -->
      ${sciPanel(406, 36, 210, 286, 'Potential Energy  U = −m⃗·B⃗', { accent: SCI_PALETTE.ink, titleW: 190 })}

      <!-- State 1: Stable Equilibrium -->
      <rect x="420" y="82" width="182" height="68" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="432" y="106" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">• θ = 0° (m⃗ ⇈ B⃗): Stable</text>
      <text x="442" y="132" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">U<tspan baseline-shift="sub" font-size="75%">min</tspan> = −mB,   τ = 0</text>

      <!-- State 2: Zero Energy / Max Torque -->
      <rect x="420" y="160" width="182" height="68" rx="8" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
      <text x="432" y="184" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.amberDark}">• θ = 90° (m⃗ ⊥ B⃗): Max τ</text>
      <text x="442" y="210" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">U = 0,   τ<tspan baseline-shift="sub" font-size="75%">max</tspan> = mB</text>

      <!-- State 3: Unstable Equilibrium -->
      <rect x="420" y="238" width="182" height="68" rx="8" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.3"/>
      <text x="432" y="262" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}">• θ = 180° (m⃗ ⇅ B⃗): Unstable</text>
      <text x="442" y="288" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}">U<tspan baseline-shift="sub" font-size="75%">max</tspan> = +mB,   τ = 0</text>
    `
    ),
  },

  GAUSS_LAW_MAGNETISM: {
    caption:
      'Figure 5.4: Gauss’s Law in Magnetism (∮ B⃗·dS⃗ = 0) — Magnetic field lines always form continuous closed loops, so the inward magnetic flux entering any closed Gaussian surface S₁ or S₂ equals the outward flux leaving it',
    svg: sciSvg(
      'c12-ch5-gaussm',
      `
      <!-- Continuous Closed Magnetic Field Loops (Outside N->S right-to-left, Inside S->N left-to-right) -->
      <!-- Upper Outer & Inner Loops -->
      <path d="M 424 176 C 530 132, 505 56, 320 56" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>
      <path d="M 320 56 C 135 56, 110 132, 216 176" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3"/>

      <path d="M 412 180 C 482 146, 456 96, 320 96" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>
      <path d="M 320 96 C 184 96, 158 146, 228 180" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>

      <!-- Lower Outer & Inner Loops -->
      <path d="M 412 196 C 482 230, 456 280, 320 280" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>
      <path d="M 320 280 C 184 280, 158 230, 228 196" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>

      <path d="M 424 200 C 530 244, 505 320, 320 320" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>
      <path d="M 320 320 C 135 320, 110 244, 216 200" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3"/>

      <!-- Axial Line -->
      <line x1="68" y1="188" x2="574" y2="188" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>

      <!-- Bar Magnet S - N -->
      <rect x="206" y="162" width="114" height="52" rx="4" fill="url(#c12-ch5-gaussm-grad-pole-s)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <text x="263" y="196" font-family="${SCI_FONT_SERIF}" font-size="22" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>
      <rect x="320" y="162" width="114" height="52" rx="4" fill="url(#c12-ch5-gaussm-grad-pole-n)" stroke="${SCI_PALETTE.roseDark}" stroke-width="2.2"/>
      <text x="377" y="196" font-family="${SCI_FONT_SERIF}" font-size="22" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>

      <!-- Internal Magnetic Field Lines S -> N -->
      <line x1="220" y1="176" x2="418" y2="176" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>
      <line x1="220" y1="200" x2="418" y2="200" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#c12-ch5-gaussm-arr-blue)"/>

      <!-- Gaussian Surface S1 enclosing North Pole -->
      <ellipse cx="404" cy="188" rx="68" ry="68" fill="#fff1f2" fill-opacity="0.32" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" stroke-dasharray="6,4"/>
      ${sciPill(404, 106, 'Gaussian Surface S₁', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 142, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      <rect x="316" y="290" width="176" height="27" rx="13.5" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.3"/>
      <text x="404" y="309" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Surface S₁:  ∮ B⃗·dS⃗ = 0</text>

      <!-- Normal dS vector on S1 -->
      <line x1="469" y1="168" x2="516" y2="148" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch5-gaussm-arr-rose)"/>
      ${sciPill(538, 144, 'dS⃗', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 36, h: 22, fontSize: 14.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Gaussian Surface S2 in external region -->
      <ellipse cx="144" cy="112" rx="48" ry="34" fill="#ecfdf5" fill-opacity="0.48" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" stroke-dasharray="5,3"/>
      <rect x="52" y="42" width="184" height="26" rx="13" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="144" y="60" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">S<tspan baseline-shift="sub" font-size="75%">2</tspan>: Φ<tspan baseline-shift="sub" font-size="75%">in</tspan> = Φ<tspan baseline-shift="sub" font-size="75%">out</tspan> ⇒ Φ<tspan baseline-shift="sub" font-size="75%">B</tspan> = 0</text>
    `
    ),
  },

  MAGNETIC_MATERIALS_DIA_PARA_FERRO: {
    caption:
      'Figure 5.5: (a) Material core inside a magnetising solenoid with field B⃗ = μ₀(H⃗ + M⃗), (b) Expulsion of magnetic field lines by a Diamagnetic substance (χ < 0, μ_r < 1), and (c) Concentration of magnetic field lines in Paramagnetic/Ferromagnetic substances (χ > 0, μ_r > 1)',
    svg: sciSvg(
      'c12-ch5-materials',
      `
      <!-- ==================== (a) CORE INSIDE SOLENOID ==================== -->
      ${sciPanel(24, 24, 186, 312, '(a) Core Inside Solenoid', { accent: SCI_PALETTE.ink, titleW: 158 })}

      <rect x="38" y="96" width="158" height="106" rx="8" fill="url(#c12-ch5-materials-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="1.9"/>
      <line x1="50" y1="132" x2="180" y2="132" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch5-materials-arr-blue)"/>
      <text x="117" y="120" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">H⃗ = n I î (Free)</text>

      <line x1="50" y1="176" x2="180" y2="176" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch5-materials-arr-rose)"/>
      <text x="117" y="164" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">M⃗ = χ H⃗ (Bound)</text>

      ${sciPill(117, 242, 'B⃗ = μ₀(H⃗ + M⃗)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 146, h: 27, fontSize: 14, fontFamily: SCI_FONT_SERIF })}
      <rect x="44" y="274" width="146" height="27" rx="13.5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="117" y="292" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">μ<tspan baseline-shift="sub" font-size="75%">r</tspan> = 1 + χ = μ / μ<tspan baseline-shift="sub" font-size="75%">0</tspan></text>

      <!-- ==================== (b) DIAMAGNETIC (EXPULSION) ==================== -->
      ${sciPanel(227, 24, 186, 312, '(b) Diamagnetic (χ < 0)', { accent: SCI_PALETTE.blueDark, titleW: 158 })}

      <rect x="272" y="138" width="96" height="44" rx="5" fill="#dbeafe" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.1"/>
      <text x="320" y="165" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Bi, Cu, Si</text>

      <!-- Field lines curving smoothly away from block -->
      <path d="M 239 102 Q 320 62 401 102" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" marker-end="url(#c12-ch5-materials-arr-blue)"/>
      <path d="M 239 134 Q 320 90 401 134" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch5-materials-arr-blue)"/>
      <path d="M 239 186 Q 320 230 401 186" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch5-materials-arr-blue)"/>
      <path d="M 239 218 Q 320 258 401 218" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" marker-end="url(#c12-ch5-materials-arr-blue)"/>

      <rect x="242" y="254" width="156" height="26" rx="13" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="320" y="272" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−1 ≤ χ &lt; 0,  0 ≤ μ<tspan baseline-shift="sub" font-size="75%">r</tspan> &lt; 1</text>
      <text x="320" y="302" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Expels B⃗ lines (χ = −1 ideal)</text>

      <!-- ==================== (c) PARA / FERROMAGNETIC (CONCENTRATION) ==================== -->
      ${sciPanel(430, 24, 186, 312, '(c) Para / Ferro (χ > 0)', { accent: SCI_PALETTE.emeraldDark, titleW: 158 })}

      <rect x="475" y="138" width="96" height="44" rx="5" fill="#ffe4e6" stroke="${SCI_PALETTE.roseDark}" stroke-width="2.1"/>
      <text x="523" y="165" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Al / Fe, Ni, Co</text>

      <!-- Field lines concentrating through block -->
      <path d="M 442 96 Q 478 144 523 144 Q 568 144 604 96" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.8" marker-end="url(#c12-ch5-materials-arr-emerald)"/>
      <path d="M 442 126 Q 478 152 523 152 Q 568 152 604 126" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" marker-end="url(#c12-ch5-materials-arr-emerald)"/>
      <line x1="442" y1="160" x2="604" y2="160" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" marker-end="url(#c12-ch5-materials-arr-emerald)"/>
      <path d="M 442 194 Q 478 168 523 168 Q 568 168 604 194" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" marker-end="url(#c12-ch5-materials-arr-emerald)"/>
      <path d="M 442 224 Q 478 176 523 176 Q 568 176 604 224" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.8" marker-end="url(#c12-ch5-materials-arr-emerald)"/>

      ${sciPill(523, 267, 'Para: χ > 0  |  Ferro: χ ≫ 1', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 162, h: 26, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
      <text x="523" y="302" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Concentrates B⃗ lines (μ<tspan baseline-shift="sub" font-size="75%">r</tspan> &gt; 1)</text>
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 5 ENTRIES (5 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH5_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     1. CORE DERIVATIONS (5 REQUIRED RATIONALIZED CBSE DERIVATIONS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-5-der-1',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'derivations',
    title:
      '5.1 Bar Magnet as an Equivalent Solenoid (Derivation of Far-Field Axial Magnetic Field)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A current-carrying finite solenoid of radius $a$, length $2l$, and $n$ turns per unit length carrying steady current $I$ produces at a far axial point ($r \\gg a, l$) the exact same magnetic field as a bar magnet of magnetic dipole moment $m = N I A = (n \\cdot 2l) I (\\pi a^2)$:
$$B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2m}{r^3}$$
confirming Ampere's hypothesis that all magnetic phenomena arise from circulating electric currents.
[/STATEMENT]

[DIAGRAM:SOLENOID_AS_BAR_MAGNET]

[DERIVATION]
Consider a cylindrical solenoid of cross-sectional radius $a$, total length $2l$ (extending from $x = -l$ to $x = +l$ with its center at origin $O$), and $n$ turns per unit length carrying steady current $I$, as shown in Figure 5.1. Let $P$ be an observation point on the axis of the solenoid at distance $r$ from the center $O$.

1. **Elemental Circular Slice of Thickness $dx$:**
   Slice the solenoid into thin circular current loops. Consider an elemental circular strip of thickness $dx$ located at distance $x$ from the center $O$.
   - Number of turns in the strip $dx$: $dN = n\\,dx$.
   - Axial distance from the center of this circular strip to point $P$: $(r - x)$.

2. **Magnetic Field $dB$ Due to the Elemental Circular Strip:**
   Using the formula for the axial magnetic field of a circular current loop of radius $a$ having $dN = n\\,dx$ turns at distance $(r - x)$:
   $$dB = \\frac{\\mu_0 (n\\,dx) I a^2}{2\\left[(r - x)^2 + a^2\\right]^{3/2}}$$

3. **Far-Field Approximation ($r \\gg a$ and $r \\gg l$):**
   For a distant axial point $P$ where $r \\gg a$ and $r \\gg l$ (since $-l \\le x \\le +l$, we have $|x| \\ll r$):
   $$\\left[(r - x)^2 + a^2\\right]^{3/2} \\approx r^3$$
   Substituting this into the expression for $dB$:
   $$dB \\approx \\frac{\\mu_0 n I a^2}{2 r^3}\\,dx$$

4. **Integration Over the Entire Length of the Solenoid ($x = -l$ to $x = +l$):**
   $$B_{\\text{axial}} = \\int_{-l}^{+l} dB = \\frac{\\mu_0 n I a^2}{2 r^3} \\int_{-l}^{+l} dx = \\frac{\\mu_0 n I a^2}{2 r^3} (2l)$$

5. **Expressing in Terms of Magnetic Dipole Moment ($m$):**
   The total number of turns in the solenoid is $N = n(2l)$ and the cross-sectional area is $A = \\pi a^2$. Thus, the total magnetic dipole moment of the solenoid is:
   $$m = N I A = n(2l) I (\\pi a^2)$$
   Multiplying and dividing our expression for $B_{\\text{axial}}$ by $2\\pi$:
   $$B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2\\left[n(2l) I (\\pi a^2)\\right]}{r^3} = \\frac{\\mu_0}{4\\pi} \\frac{2m}{r^3}$$
   This is identical to the far-field axial magnetic field of a bar magnet of magnetic moment $m$.
[/DERIVATION]

[RESULT]
$$\\vec{B}_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3}, \\qquad \\text{where } m = n(2l) I (\\pi a^2) = N I A$$
[/RESULT]

[TIP]
**Polarity of a Current-Carrying Solenoid:** Viewing an end of the solenoid face-on, if the current flows **anticlockwise**, that face acts as a **North Pole ($N$)**; if the current flows **clockwise**, that face acts as a **South Pole ($S$)**.
[/TIP]`,
  },

  {
    id: 'xii-5-der-2',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'derivations',
    title:
      '5.2 Magnetic Field on the Axial and Equatorial Lines of a Short Bar Magnet (Magnetic Dipole)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
For a short bar magnet (magnetic dipole) of magnetic moment $\\vec{m}$ (directed from South pole $S$ to North pole $N$), the magnetic fields at a large distance $r \\gg l$ on its **axial line** (end-on position) and **equatorial line** (broadside-on position) are:
$$\\vec{B}_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3} \\quad (\\text{parallel to } \\vec{m}), \\qquad \\vec{B}_{\\text{eq}} = -\\frac{\\mu_0}{4\\pi} \\frac{\\vec{m}}{r^3} \\quad (\\text{antiparallel to } \\vec{m})$$
[/STATEMENT]

[DIAGRAM:BAR_MAGNET_AXIAL_EQUATORIAL]

[DERIVATION]
Consider a bar magnet of geometric/magnetic length $2l$ centered at $O$, having pole strength $q_m$ ($+q_m$ at the North pole $N$ and $-q_m$ at the South pole $S$), so that its magnetic dipole moment is $\\vec{m} = q_m(2\\vec{l})$ directed from $S$ to $N$.

**Case I: Magnetic Field at an Axial Point $P$ (End-On Position)**
Let $P$ be a point on the axis at distance $r$ from the center $O$ on the side of the North pole $N$.
1. **Field due to North Pole $+q_m$ (at distance $r - l$):**
   $$\\vec{B}_N = \\frac{\\mu_0}{4\\pi} \\frac{q_m}{(r - l)^2}\\,\\hat{m} \\quad (\\text{away from } N)$$
2. **Field due to South Pole $-q_m$ (at distance $r + l$):**
   $$\\vec{B}_S = -\\frac{\\mu_0}{4\\pi} \\frac{q_m}{(r + l)^2}\\,\\hat{m} \\quad (\\text{towards } S)$$
3. **Resultant Axial Field ($\\vec{B}_{\\text{axial}} = \\vec{B}_N + \\vec{B}_S$):**
   $$B_{\\text{axial}} = \\frac{\\mu_0 q_m}{4\\pi}\\left[\\frac{1}{(r - l)^2} - \\frac{1}{(r + l)^2}\\right] = \\frac{\\mu_0 q_m}{4\\pi} \\frac{4 r l}{(r^2 - l^2)^2}$$
   Using $m = q_m(2l)$:
   $$B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2 m r}{(r^2 - l^2)^2}$$
   For a **short bar magnet** ($r \\gg l$, so $r^2 - l^2 \\approx r^2$):
   $$\\vec{B}_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3}$$

---

**Case II: Magnetic Field at an Equatorial Point $Q$ (Broadside-On Position)**
Let $Q$ lie on the perpendicular bisector of the magnet at distance $r$ from $O$. The distance from each pole ($N$ and $S$) to $Q$ is $\\sqrt{r^2 + l^2}$.
1. **Magnitudes of $\\vec{B}_N$ and $\\vec{B}_S$:**
   $$B_N = B_S = \\frac{\\mu_0}{4\\pi} \\frac{q_m}{r^2 + l^2}$$
2. **Component Resolution:**
   Let $\\theta$ be the angle made by $NQ$ and $SQ$ with the dipole axis, so $\\cos\\theta = \\frac{l}{\\sqrt{r^2 + l^2}}$.
   - The vertical components $B_N\\sin\\theta$ and $B_S\\sin\\theta$ are equal and opposite, so they **cancel out**.
   - The horizontal components $B_N\\cos\\theta$ and $B_S\\cos\\theta$ both point **opposite** to $\\vec{m}$ (from $N$ towards $S$) and add up:
   $$B_{\\text{eq}} = 2 B_N \\cos\\theta = 2\\left(\\frac{\\mu_0}{4\\pi} \\frac{q_m}{r^2 + l^2}\\right)\\frac{l}{\\sqrt{r^2 + l^2}} = \\frac{\\mu_0}{4\\pi} \\frac{m}{(r^2 + l^2)^{3/2}}$$
   For a **short bar magnet** ($r \\gg l$):
   $$\\vec{B}_{\\text{eq}} = -\\frac{\\mu_0}{4\\pi} \\frac{\\vec{m}}{r^3}$$
[/DERIVATION]

[RESULT]
$$\\vec{B}_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{m}}{r^3}, \\qquad \\vec{B}_{\\text{eq}} = -\\frac{\\mu_0}{4\\pi} \\frac{\\vec{m}}{r^3}, \\qquad \\left|\\vec{B}_{\\text{axial}}\\right| = 2\\left|\\vec{B}_{\\text{eq}}\\right|$$
[/RESULT]

[TIP]
**Electrostatic vs. Magnetic Dipole Analogy:** Every formula for a magnetic dipole in $\\vec{B}$ is obtained from the corresponding electrostatic dipole formula in $\\vec{E}$ via the replacements:
$$\\vec{E} \\longrightarrow \\vec{B}, \\qquad \\vec{p} \\longrightarrow \\vec{m}, \\qquad \\frac{1}{4\\pi\\varepsilon_0} \\longrightarrow \\frac{\\mu_0}{4\\pi}$$
[/TIP]`,
  },

  {
    id: 'xii-5-der-3',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'derivations',
    title:
      '5.3 Torque and Magnetic Potential Energy of a Magnetic Dipole (Bar Magnet) in a Uniform Magnetic Field',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A bar magnet (magnetic dipole moment $\\vec{m}$) placed at an angle $\\theta$ in a uniform magnetic field $\\vec{B}$ experiences a restoring torque $\\vec{\\tau} = \\vec{m} \\times \\vec{B}$ ($\\tau = m B \\sin\\theta$) and possesses magnetic potential energy:
$$U(\\theta) = -\\vec{m}\\cdot\\vec{B} = -m B \\cos\\theta$$
[/STATEMENT]

[DIAGRAM:DIPOLE_TORQUE_ENERGY]

[DERIVATION]
**Part A: Torque on a Bar Magnet in a Uniform Field $\\vec{B}$**
Consider a bar magnet of length $2l$ and pole strength $q_m$ (dipole moment $m = q_m(2l)$) placed with its axis at angle $\\theta$ to a uniform magnetic field $\\vec{B}$, as shown in Figure 5.3.
1. **Forces on the Poles:**
   - Force on North pole ($+q_m$): $\\vec{F}_N = +q_m\\vec{B}$ (along $\\vec{B}$).
   - Force on South pole ($-q_m$): $\\vec{F}_S = -q_m\\vec{B}$ (opposite to $\\vec{B}$).
   The net translational force on the bar magnet in a uniform field is zero: $\\vec{F}_{\\text{net}} = \\vec{F}_N + \\vec{F}_S = \\vec{0}$.

2. **Restoring Torque ($\\tau$) and Period of Oscillation ($T$):**
   The two equal and opposite forces form a couple with perpendicular lever arm $2l\\sin\\theta$:
   $$\\tau = (q_m B)(2l\\sin\\theta) = (q_m \\cdot 2l) B \\sin\\theta = m B \\sin\\theta, \\qquad \\vec{\\tau} = \\vec{m} \\times \\vec{B}$$
   If a magnet of moment of inertia $I_{\\text{rot}}$ is displaced by a small angle $\\theta$ ($\sin\theta \approx \theta$), the restoring torque is $I_{\\text{rot}}\\frac{d^2\\theta}{dt^2} = -m B \\theta$, giving simple harmonic oscillations of time period:
   $$T = 2\\pi\\sqrt{\\frac{I_{\\text{rot}}}{m B}}$$

---

**Part B: Work Done and Magnetic Potential Energy $U(\\theta)$**
1. **Work Done by an External Agent in Rotating the Dipole from $\\theta_1$ to $\\theta_2$:**
   To rotate the dipole quasi-statically without angular acceleration against the magnetic torque, an external torque $\\tau_{\\text{ext}} = m B \\sin\\theta$ must be applied:
   $$W_{\\theta_1 \\to \\theta_2} = \\int_{\\theta_1}^{\\theta_2} \\tau_{\\text{ext}}\\,d\\theta = \\int_{\\theta_1}^{\\theta_2} m B \\sin\\theta\\,d\\theta = m B \\left[-\\cos\\theta\\right]_{\\theta_1}^{\\theta_2} = -m B (\\cos\\theta_2 - \\cos\\theta_1)$$

2. **Potential Energy $U(\\theta)$ with Zero Reference at $\\theta_1 = 90^\\circ$:**
   Choosing the reference of zero potential energy when $\\vec{m} \\perp \\vec{B}$ ($\\theta_1 = 90^\\circ, \\cos 90^\\circ = 0$) and setting $\\theta_2 = \\theta$:
   $$U(\\theta) = -m B \\cos\\theta = -\\vec{m}\\cdot\\vec{B}$$

3. **Equilibrium Orientations:**
   - **Stable Equilibrium ($\\theta = 0^\\circ$, $\\vec{m}$ parallel to $\\vec{B}$):** $\\tau = 0$ and potential energy is minimum, $U_{\\min} = -m B$.
   - **Unstable Equilibrium ($\\theta = 180^\\circ$, $\\vec{m}$ antiparallel to $\\vec{B}$):** $\\tau = 0$ and potential energy is maximum, $U_{\\max} = +m B$.
   - **Work to Flip from Stable ($0^\\circ$) to Unstable ($180^\\circ$):** $W = U(180^\\circ) - U(0^\\circ) = (+mB) - (-mB) = +2mB$.
[/DERIVATION]

[RESULT]
$$\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\qquad U(\\theta) = -\\vec{m}\\cdot\\vec{B} = -m B \\cos\\theta, \\qquad W_{\\theta_1 \\to \\theta_2} = -m B (\\cos\\theta_2 - \\cos\\theta_1)$$
[/RESULT]`,
  },

  {
    id: 'xii-5-der-4',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'derivations',
    title: '5.4 Gauss’s Law in Magnetism & Physical Significance',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
**Gauss’s Law in Magnetism** states that the net magnetic flux $\\Phi_B$ through any closed surface $S$ (Gaussian surface) is always identically **zero**:
$$\\Phi_B = \\oint_S \\vec{B} \\cdot d\\vec{S} = 0$$
[/STATEMENT]

[DIAGRAM:GAUSS_LAW_MAGNETISM]

[DERIVATION]
Consider any arbitrary closed surface $S$ placed in a magnetic field $\\vec{B}$ (such as surface $S_1$ enclosing the North pole of a bar magnet, or $S_2$ in free space in Figure 5.4).

1. **Definition of Net Magnetic Flux:**
   Divide the closed surface $S$ into infinitesimal area elements $d\\vec{S} = dS\\,\\hat{n}$, where $\\hat{n}$ is the outward-drawn unit normal. The total magnetic flux through $S$ is:
   $$\\Phi_B = \\oint_S \\vec{B} \\cdot d\\vec{S}$$

2. **Why $\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$ Always Holds:**
   Unlike electrostatic field lines which originate on positive charges ($+q$) and terminate on negative charges ($-q$), **magnetic field lines always form continuous closed loops** without beginning or end (running from $N \\to S$ outside the magnet and from $S \\to N$ inside the magnet).
   - Consequently, every magnetic field line that enters any closed Gaussian surface $S$ (contributing negative inward flux) must also exit that surface somewhere else (contributing an equal positive outward flux):
     $$|\\Phi_{\\text{in}}| = |\\Phi_{\\text{out}}| \\implies \\Phi_B = \\Phi_{\\text{out}} + \\Phi_{\\text{in}} = 0$$

3. **Comparison with Gauss’s Law in Electrostatics:**
   - **Electrostatics:** $\\oint_S \\vec{E}\\cdot d\\vec{S} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$ (isolated electric charges / monopoles exist).
   - **Magnetism:** $\\oint_S \\vec{B}\\cdot d\\vec{S} = 0$ (**isolated magnetic monopoles do not exist**; the simplest magnetic source is a magnetic dipole or current loop).
[/DERIVATION]

[RESULT]
$$\\Phi_B = \\oint_S \\vec{B} \\cdot d\\vec{S} = 0 \\quad \\Longleftrightarrow \\quad \\nabla \\cdot \\vec{B} = 0 \\quad (\\text{No Magnetic Monopoles})$$
[/RESULT]

[TIP]
**If Magnetic Monopoles Existed:** If an isolated magnetic pole (monopole) of magnetic charge $q_m$ existed inside a closed surface $S$, Gauss’s law in magnetism would be modified to $\\oint_S \\vec{B}\\cdot d\\vec{S} = \\mu_0 q_m$.
[/TIP]`,
  },

  {
    id: 'xii-5-der-5',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'derivations',
    title:
      '5.5 Magnetisation (M⃗), Magnetic Intensity (H⃗), Susceptibility (χ), Relative Permeability (μ_r) & Classification of Magnetic Materials',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
When a magnetic material is placed inside a magnetising field of **magnetic intensity $\\vec{H}$**, it acquires a net **magnetisation $\\vec{M} = \\frac{\\vec{m}_{\\text{net}}}{V} = \\chi \\vec{H}$** (magnetic moment per unit volume). The total magnetic field $\\vec{B}$ inside the material is given by:
$$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_0(1 + \\chi)\\vec{H} = \\mu_0 \\mu_r \\vec{H} = \\mu \\vec{H}$$
where $\\chi$ is the dimensionless **magnetic susceptibility** and $\\mu_r = 1 + \\chi = \\frac{\\mu}{\\mu_0}$ is the **relative magnetic permeability**.
[/STATEMENT]

[DIAGRAM:MAGNETIC_MATERIALS_DIA_PARA_FERRO]

[DERIVATION]
**1. Derivation of $\\mu = \\mu_0(1 + \\chi)$ and $\\mu_r = 1 + \\chi$:**
Consider a long solenoid with $n$ turns per unit length carrying free current $I_f$.
- **In Vacuum:** The magnetic field inside the empty solenoid is:
  $$\\vec{B}_0 = \\mu_0 n I_f\\,\\hat{i}$$
  We define the **Magnetic Intensity** $\\vec{H}$ (which depends solely on free external currents) as:
  $$\\vec{H} = \\frac{\\vec{B}_0}{\\mu_0} = n I_f\\,\\hat{i} \\quad (\\text{SI unit: A m}^{-1})$$
- **With a Material Core:** When the interior of the solenoid is filled with a material of **magnetisation** $\\vec{M} = \\frac{\\vec{m}_{\\text{net}}}{V}$ (also in $\\text{A m}^{-1}$), the bound atomic surface currents contribute an additional internal field $\\vec{B}_m = \\mu_0 \\vec{M}$:
  $$\\vec{B} = \\vec{B}_0 + \\vec{B}_m = \\mu_0 \\vec{H} + \\mu_0 \\vec{M} = \\mu_0(\\vec{H} + \\vec{M})$$
- **Susceptibility $\\chi$ and Permeability $\\mu$:** For linear isotropic media, $\\vec{M}$ is proportional to $\\vec{H}$:
  $$\\vec{M} = \\chi \\vec{H}$$
  Substituting $\\vec{M} = \\chi \\vec{H}$ into the total field expression:
  $$\\vec{B} = \\mu_0(\\vec{H} + \\chi\\vec{H}) = \\mu_0(1 + \\chi)\\vec{H} = \\mu \\vec{H}$$
  Comparing $\\mu = \\mu_0 \\mu_r$ with $\\mu = \\mu_0(1 + \\chi)$ yields the fundamental relation:
  $$\\mu_r = 1 + \\chi, \\qquad \\mu = \\mu_0(1 + \\chi)$$

---

**2. Comparative Properties of Diamagnetic, Paramagnetic, and Ferromagnetic Materials:**
1. **Diamagnetic Substances (e.g., $\\text{Bi}, \\text{Cu}, \\text{Au}, \\text{Si}, \\text{H}_2\\text{O}, \\text{NaCl}$):**
   - Induced dipole moment opposes $\\vec{H}$ ($\\vec{M}$ is weak and antiparallel to $\\vec{H}$).
   - **Parameters:** $-1 \\le \\chi < 0$ (small, negative, independent of temperature $T$), $0 \\le \\mu_r < 1$, and $\\mu < \\mu_0$.
   - **Superconductors:** Exhibit perfect diamagnetism ($\\chi = -1, \\mu_r = 0, \\vec{B}_{\\text{in}} = \\vec{0}$), known as the **Meissner Effect**.
2. **Paramagnetic Substances (e.g., $\\text{Al}, \\text{Na}, \\text{Ca}, \\text{O}_2, \\text{CuCl}_2$):**
   - Atoms possess permanent magnetic moments that weakly align with $\\vec{H}$.
   - **Parameters:** $\\chi > 0$ (small and positive, $\\chi \\propto \\frac{1}{T}$ by Curie's Law), $\\mu_r > 1$ (slightly greater than $1$), and $\\mu > \\mu_0$.
3. **Ferromagnetic Substances (e.g., $\\text{Fe}, \\text{Co}, \\text{Ni}, \\text{Gd}, \\text{Alnico}$):**
   - Spontaneous alignment of atomic moments within microscopic **domains** causes strong magnetisation along $\\vec{H}$.
   - **Parameters:** $\\chi \\gg 1$ (very large and positive), $\\mu_r \\gg 1$ ($10^2$ to $10^5$), and $\\mu \\gg \\mu_0$. Above the Curie temperature $T_C$, a ferromagnet transitions into a paramagnet.
[/DERIVATION]

[RESULT]
$$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}), \\qquad \\vec{M} = \\chi\\vec{H}, \\qquad \\mu_r = 1 + \\chi = \\frac{\\mu}{\\mu_0}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     2. SELECTED NCERT EXAMPLES (4 EXAMPLES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-5-ex-1',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'examples',
    title:
      'NCERT Example 5.2: Magnetic Moment and Work Done on a Bar Magnet in an External Field',
    sourceBadge: 'NCERT Example 5.2',
    content: `[STATEMENT]
A short bar magnet placed with its axis at $30^\\circ$ with an external field of $800\\text{ G}$ experiences a torque of $0.016\\text{ N m}$.
(a) What is the magnetic moment of the magnet?
(b) What is the work done in moving it from its most stable to most unstable position?
(c) The bar magnet is replaced by a solenoid of cross-sectional area $2 \\times 10^{-4}\\text{ m}^2$ and $1000$ turns, but of the same magnetic moment. Determine the current flowing through the solenoid.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Angle with external magnetic field, $\\theta = 30^\\circ$
- External magnetic field, $B = 800\\text{ G} = 800 \\times 10^{-4}\\text{ T} = 0.08\\text{ T}$
- Torque experienced, $\\tau = 0.016\\text{ N m}$

**Part (a): Magnetic Moment ($m$) of the Bar Magnet:**
Using $\\tau = m B \\sin\\theta$:
$$m = \\frac{\\tau}{B \\sin\\theta} = \\frac{0.016\\text{ N m}}{0.08\\text{ T} \\times \\sin 30^\\circ} = \\frac{0.016}{0.08 \\times 0.5} = \\frac{0.016}{0.04} = 0.40\\text{ A m}^2 \\text{ (or J T}^{-1}\\text{)}$$

**Part (b): Work Done from Most Stable ($\\theta_1 = 0^\\circ$) to Most Unstable ($\\theta_2 = 180^\\circ$) Position:**
- Most stable position: $\\theta_1 = 0^\\circ \\implies U(0^\\circ) = -m B \\cos 0^\\circ = -m B$.
- Most unstable position: $\\theta_2 = 180^\\circ \\implies U(180^\\circ) = -m B \\cos 180^\\circ = +m B$.
$$W = U(180^\\circ) - U(0^\\circ) = 2 m B = 2 \\times 0.40 \\times 0.08 = 0.064\\text{ J}$$

**Part (c): Equivalent Current in the Solenoid ($N = 1000$, $A = 2 \\times 10^{-4}\\text{ m}^2$):**
Since $m_{\\text{solenoid}} = N I A = m$:
$$I = \\frac{m}{N A} = \\frac{0.40}{1000 \\times 2 \\times 10^{-4}} = \\frac{0.40}{0.20} = 2.0\\text{ A}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } m = 0.40\\text{ A m}^2, \\qquad \\text{(b) } W = 0.064\\text{ J}, \\qquad \\text{(c) } I = 2.0\\text{ A}$$
[/RESULT]`,
  },

  {
    id: 'xii-5-ex-2',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'examples',
    title:
      'NCERT Example 5.3: Effect of Cutting a Bar Magnet Transverse to and Along Its Length',
    sourceBadge: 'NCERT Example 5.3',
    content: `[STATEMENT]
What happens if a bar magnet of magnetic dipole moment $\\vec{m}$ (pole strength $q_m$ and length $2l$) is cut into two equal pieces:
(i) transverse to its length (perpendicular to the magnetic axis), and
(ii) along its length (parallel to the magnetic axis)?
[/STATEMENT]

[DERIVATION]
Let the original bar magnet have pole strength $q_m$, geometric length $L = 2l$, and initial magnetic moment:
$$m = q_m (2l)$$
(Equivalently, in the Microscopic Solenoid Model, the bar magnet is a solenoid of cross-sectional area $A$, length $L = 2l$, and $n$ turns per unit length carrying current $I$, so $m = (n L) I A$).

**Case (i): Cut Transverse to Its Length into Two Equal Halves:**
- **Pole Model:** Each half retains the full cross-section, so its pole strength remains unchanged ($q_m' = q_m$), while its length is halved ($2l' = l$):
  $$m' = q_m' (2l') = q_m l = \\frac{1}{2}q_m(2l) = \\frac{m}{2}$$
- **Solenoid Model:** Cross-sectional area $A' = A$ is unchanged, while the number of turns is halved ($N' = N/2$), giving $m' = (N/2) I A = \\frac{m}{2}$.
- **Physical Conclusion:** Neither piece is an isolated monopole; each half is a complete dipole (with both $N$ and $S$ poles) of **half the original magnetic moment ($m/2$)**.

---

**Case (ii): Cut Along Its Length (Longitudinally) into Two Equal Halves:**
- **Pole Model:** The length of each piece remains unchanged ($2l' = 2l$), while the cross-sectional area and hence pole strength are halved ($q_m' = q_m/2$):
  $$m' = \\left(\\frac{q_m}{2}\\right)(2l) = \\frac{m}{2}$$
- **Solenoid Model:** The number of turns $N' = N$ is unchanged, while the cross-sectional area of each sub-loop is halved ($A' = A/2$), giving $m' = N I (A/2) = \\frac{m}{2}$.
[/DERIVATION]

[RESULT]
In **both cases** (transverse cut or longitudinal cut into two equal halves), each piece is a complete magnet with magnetic dipole moment:
$$m' = \\frac{m}{2}$$
[/RESULT]

[TIP]
**Moment of Inertia & Time Period After Transverse vs. Longitudinal Cut:**
- Original time period: $T = 2\\pi\\sqrt{\\frac{I_{\\text{rot}}}{m B}}$ where $I_{\\text{rot}} = \\frac{M L^2}{12}$.
- **Transverse cut:** $M' = M/2$, $L' = L/2 \\implies I_{\\text{rot}}' = \\frac{(M/2)(L/2)^2}{12} = \\frac{I_{\\text{rot}}}{8}$ and $m' = m/2$, so $T' = 2\\pi\\sqrt{\\frac{I_{\\text{rot}}/8}{(m/2)B}} = \\frac{T}{2}$.
- **Longitudinal cut:** $M' = M/2$, $L' = L \\implies I_{\\text{rot}}' = \\frac{I_{\\text{rot}}}{2}$ and $m' = m/2$, so $T' = T$ (unchanged!).
[/TIP]`,
  },

  {
    id: 'xii-5-ex-3',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'examples',
    title:
      'NCERT Example 5.4: magnetized Needle in a Uniform Magnetic Field — Period & Potential Energy',
    sourceBadge: 'NCERT Example 5.4',
    content: `[STATEMENT]
A magnetised needle of magnetic moment $4.8 \\times 10^{-2}\\text{ J T}^{-1}$ is placed at $30^\\circ$ with the direction of a uniform magnetic field of magnitude $3.0 \\times 10^{-2}\\text{ T}$. Calculate:
(a) the torque acting on the needle,
(b) the net force acting on the needle, and
(c) the potential energy of the needle in this orientation.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Magnetic moment of the needle, $m = 4.8 \\times 10^{-2}\\text{ J T}^{-1}$
- Uniform magnetic field, $B = 3.0 \\times 10^{-2}\\text{ T}$
- Angle between $\\vec{m}$ and $\\vec{B}$, $\\theta = 30^\\circ$

**Part (a): Magnitude of Torque ($\\tau$):**
$$\\tau = m B \\sin\\theta = (4.8 \\times 10^{-2}\\text{ J T}^{-1})(3.0 \\times 10^{-2}\\text{ T})\\sin 30^\\circ$$
$$\\tau = 14.4 \\times 10^{-4} \\times 0.5 = 7.2 \\times 10^{-4}\\text{ N m}$$
The torque tends to align $\\vec{m}$ along $\\vec{B}$.

**Part (b): Net Translational Force ($\\vec{F}_{\\text{net}}$):**
Since the magnetic field $\\vec{B}$ is **uniform**, the forces on the North and South poles ($+q_m\\vec{B}$ and $-q_m\\vec{B}$) are equal and opposite:
$$\\vec{F}_{\\text{net}} = \\vec{0}$$

**Part (c): Magnetic Potential Energy ($U$):**
$$U(\\theta) = -m B \\cos\\theta = -(4.8 \\times 10^{-2})(3.0 \\times 10^{-2})\\cos 30^\\circ$$
$$U = -14.4 \\times 10^{-4} \\times 0.8660 \\approx -1.25 \\times 10^{-3}\\text{ J}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } \\tau = 7.2 \\times 10^{-4}\\text{ N m}, \\qquad \\text{(b) } F_{\\text{net}} = 0, \\qquad \\text{(c) } U = -1.25 \\times 10^{-3}\\text{ J}$$
[/RESULT]`,
  },

  {
    id: 'xii-5-ex-4',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'examples',
    title:
      'NCERT Example 5.10: Solenoid with a Ferromagnetic Iron Core (H, M, B, and Magnetising Current I_m)',
    sourceBadge: 'NCERT Example 5.10',
    content: `[STATEMENT]
A solenoid has a core of a material with relative permeability $\\mu_r = 400$ (or $\\mu_r = 1000$ in standard variant). The windings of the solenoid are insulated from the core and carry a current of $2.0\\text{ A}$. If the number of turns is $1000$ per metre, calculate:
(a) the magnetic intensity $H$,
(b) the magnetisation $M$,
(c) the total magnetic field $B$ inside the core, and
(d) the magnetising current $I_m$ (the additional current that would be needed in the windings in the absence of the core to produce the same field $B$).
*(Solved below for both $\\mu_r = 1000$ and $\\mu_r = 400$).*
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Number of turns per unit length, $n = 1000\\text{ m}^{-1}$
- Free current in solenoid windings, $I = 2.0\\text{ A}$
- Relative permeability of iron core, $\\mu_r = 1000$ (so susceptibility $\\chi = \\mu_r - 1 = 999$)

**Part (a): Magnetic Intensity ($H$):**
Magnetic intensity $H$ depends only on the free current $I$ and turn density $n$:
$$H = n I = (1000\\text{ m}^{-1})(2.0\\text{ A}) = 2.0 \\times 10^3\\text{ A m}^{-1}$$

**Part (b): Magnetisation ($M$):**
$$M = \\chi H = (\\mu_r - 1) H = (1000 - 1)(2.0 \\times 10^3\\text{ A m}^{-1}) \\approx 2.0 \\times 10^6\\text{ A m}^{-1}$$
*(For $\\mu_r = 400$: $M = 399 \\times 2.0 \\times 10^3 \\approx 8.0 \\times 10^5\\text{ A m}^{-1}$).*

**Part (c): Total Magnetic Field ($B$) Inside the Core:**
$$B = \\mu_r \\mu_0 H = 1000 \\times (4\\pi \\times 10^{-7}\\text{ T m A}^{-1}) \\times (2.0 \\times 10^3\\text{ A m}^{-1}) = 0.8\\pi\\text{ T} \\approx 2.51\\text{ T}$$
*(For $\\mu_r = 400$: $B = 400 \\times 4\\pi \\times 10^{-7} \\times 2.0 \\times 10^3 \\approx 1.0\\text{ T}$).*

**Part (d): Equivalent Magnetising Current ($I_m$):**
The bound surface magnetisation $M$ produces the same field $\\mu_0 M$ as an additional current $I_m$ flowing through the $n$ turns per metre:
$$n I_m = M = (\\mu_r - 1) n I \\implies I_m = (\\mu_r - 1) I = 999 \\times 2.0\\text{ A} = 1998\\text{ A} \\approx 2000\\text{ A}$$
*(For $\\mu_r = 400$: $I_m = 399 \\times 2.0\\text{ A} = 798\\text{ A}$).*
[/DERIVATION]

[RESULT]
$$\\text{For } \\mu_r = 1000:\\; H = 2.0 \\times 10^3\\text{ A m}^{-1}, \\; M = 2.0 \\times 10^6\\text{ A m}^{-1}, \\; B = 2.51\\text{ T}, \\; I_m = 1998\\text{ A}$$
$$\\text{For } \\mu_r = 400:\\; H = 2.0 \\times 10^3\\text{ A m}^{-1}, \\; M = 8.0 \\times 10^5\\text{ A m}^{-1}, \\; B = 1.0\\text{ T}, \\; I_m = 798\\text{ A}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-5-exc-1',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'exercises',
    title:
      'NCERT Exercise 5.1 & 5.2: Magnetic Moment & Equilibrium Energies of a Short Bar Magnet',
    sourceBadge: 'NCERT Exercise 5.1 & 5.2',
    content: `[STATEMENT]
**(A) Exercise 5.1:** A short bar magnet placed with its axis at $30^\\circ$ with a uniform external magnetic field of $0.25\\text{ T}$ experiences a torque of magnitude equal to $4.5 \\times 10^{-2}\\text{ J}$. What is the magnitude of magnetic moment of the magnet?

**(B) Exercise 5.2:** A short bar magnet of magnetic moment $m = 0.32\\text{ J T}^{-1}$ is placed in a uniform magnetic field of $0.15\\text{ T}$. If the bar is free to rotate in the plane of the field, which orientation would correspond to its (a) stable, and (b) unstable equilibrium? What is the potential energy of the magnet in each case?
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 5.1 ($\\theta = 30^\\circ$, $B = 0.25\\text{ T}$, $\\tau = 4.5 \\times 10^{-2}\\text{ J}$):**
Using the torque formula $\\tau = m B \\sin\\theta$:
$$m = \\frac{\\tau}{B \\sin\\theta} = \\frac{4.5 \\times 10^{-2}\\text{ J}}{0.25\\text{ T} \\times \\sin 30^\\circ} = \\frac{4.5 \\times 10^{-2}}{0.25 \\times 0.5} = \\frac{0.045}{0.125} = 0.36\\text{ J T}^{-1}$$

---

**Part (B): NCERT Exercise 5.2 ($m = 0.32\\text{ J T}^{-1}$, $B = 0.15\\text{ T}$):**
1. **(a) Stable Equilibrium ($\\theta = 0^\\circ$, $\\vec{m}$ parallel to $\\vec{B}$):**
   The potential energy is minimum:
   $$U_{\\text{stable}} = -m B \\cos 0^\\circ = -(0.32\\text{ J T}^{-1})(0.15\\text{ T})(1) = -4.8 \\times 10^{-2}\\text{ J}$$

2. **(b) Unstable Equilibrium ($\\theta = 180^\\circ$, $\\vec{m}$ antiparallel to $\\vec{B}$):**
   The potential energy is maximum:
   $$U_{\\text{unstable}} = -m B \\cos 180^\\circ = -(0.32\\text{ J T}^{-1})(0.15\\text{ T})(-1) = +4.8 \\times 10^{-2}\\text{ J}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } m = 0.36\\text{ J T}^{-1}; \\qquad \\text{(B) } U_{\\text{stable}} (\\theta=0^\\circ) = -4.8 \\times 10^{-2}\\text{ J}, \\quad U_{\\text{unstable}} (\\theta=180^\\circ) = +4.8 \\times 10^{-2}\\text{ J}$$
[/RESULT]`,
  },

  {
    id: 'xii-5-exc-2',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'exercises',
    title:
      'NCERT Exercise 5.3 & 5.4: Magnetic Moment and Torque on a Current-Carrying Solenoid',
    sourceBadge: 'NCERT Exercise 5.3 & 5.4',
    content: `[STATEMENT]
**(a) Exercise 5.3:** A closely wound solenoid of $800$ turns and area of cross-section $2.5 \\times 10^{-4}\\text{ m}^2$ carries a current of $3.0\\text{ A}$. Explain the sense in which the solenoid acts like a bar magnet. What is its associated magnetic moment?
**(b) Exercise 5.4:** If the solenoid in (a) is free to turn about the vertical direction and a uniform horizontal magnetic field of $0.25\\text{ T}$ is applied, what is the magnitude of torque on the solenoid when its axis makes an angle of $30^\\circ$ with the direction of the applied field?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Number of turns, $N = 800$
- Cross-sectional area, $A = 2.5 \\times 10^{-4}\\text{ m}^2$
- Current, $I = 3.0\\text{ A}$
- External magnetic field, $B = 0.25\\text{ T}$ at angle $\\theta = 30^\\circ$

**Part (a): Magnetic Moment ($m$) of the Solenoid:**
A current-carrying solenoid produces a magnetic field pattern identical to that of a bar magnet, with one end acting as a North pole (anticlockwise current view) and the other as a South pole (clockwise current view). Its magnetic dipole moment is:
$$m = N I A = 800 \\times 3.0\\text{ A} \\times (2.5 \\times 10^{-4}\\text{ m}^2) = 2400 \\times 2.5 \\times 10^{-4} = 0.60\\text{ J T}^{-1} \\text{ (or A m}^2\\text{)}$$
directed along the axis of the solenoid from its South pole to its North pole.

**Part (b): Torque on the Solenoid at $\\theta = 30^\\circ$:**
$$\\tau = m B \\sin\\theta = (0.60\\text{ J T}^{-1})(0.25\\text{ T})\\sin 30^\\circ$$
$$\\tau = 0.15 \\times 0.5 = 7.5 \\times 10^{-2}\\text{ N m}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } m = 0.60\\text{ J T}^{-1}, \\qquad \\text{(b) } \\tau = 7.5 \\times 10^{-2}\\text{ N m}$$
[/RESULT]`,
  },

  {
    id: 'xii-5-exc-3',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'exercises',
    title:
      'NCERT Exercise 5.5: Force and Torque on a Suspended 2000-Turn Solenoid',
    sourceBadge: 'NCERT Exercise 5.5',
    content: `[STATEMENT]
A closely wound solenoid of $2000$ turns and area of cross-section $1.6 \\times 10^{-4}\\text{ m}^2$, carrying a current of $4.0\\text{ A}$, is suspended through its centre allowing it to turn in a horizontal plane.
(a) What is the magnetic moment associated with the solenoid?
(b) What is the force and torque on the solenoid if a uniform horizontal magnetic field of $7.5 \\times 10^{-2}\\text{ T}$ is set up at an angle of $30^\\circ$ with the axis of the solenoid?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Number of turns, $N = 2000$
- Cross-sectional area, $A = 1.6 \\times 10^{-4}\\text{ m}^2$
- Current, $I = 4.0\\text{ A}$
- Uniform magnetic field, $B = 7.5 \\times 10^{-2}\\text{ T}$
- Angle between solenoid axis and $\\vec{B}$, $\\theta = 30^\\circ$

**Part (a): Magnetic Moment ($m$) of the Solenoid:**
$$m = N I A = 2000 \\times (1.6 \\times 10^{-4}\\text{ m}^2) \\times 4.0\\text{ A} = 1.28\\text{ A m}^2 \\text{ (or J T}^{-1}\\text{)}$$

**Part (b): Net Force and Torque on the Solenoid:**
1. **Net Translational Force ($F_{\\text{net}}$):**
   Because the external magnetic field $\\vec{B}$ is **uniform**, the net magnetic force on the magnetic dipole is strictly zero:
   $$F_{\\text{net}} = 0\\text{ N}$$
2. **Deflecting Torque ($\\tau$):**
   $$\\tau = m B \\sin\\theta = (1.28\\text{ J T}^{-1})(7.5 \\times 10^{-2}\\text{ T})\\sin 30^\\circ$$
   $$\\tau = 1.28 \\times 0.075 \\times 0.5 = 0.048\\text{ N m} = 4.8 \\times 10^{-2}\\text{ N m}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } m = 1.28\\text{ A m}^2, \\qquad \\text{(b) } F_{\\text{net}} = 0, \\quad \\tau = 4.8 \\times 10^{-2}\\text{ N m}$$
[/RESULT]`,
  },

  {
    id: 'xii-5-exc-4',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'exercises',
    title:
      'NCERT Exercise 5.7: External Work and Torque to Rotate an Aligned Bar Magnet to 90° and 180°',
    sourceBadge: 'NCERT Exercise 5.7',
    content: `[STATEMENT]
A bar magnet of magnetic moment $1.5\\text{ J T}^{-1}$ lies aligned with the direction of a uniform magnetic field of $0.22\\text{ T}$.
(a) What is the amount of work required by an external torque to turn the magnet so as to align its magnetic moment: (i) normal to the field direction, (ii) opposite to the field direction?
(b) What is the torque on the magnet in cases (i) and (ii)?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Magnetic dipole moment, $m = 1.5\\text{ J T}^{-1}$
- Uniform magnetic field, $B = 0.22\\text{ T}$
- Initial aligned angle, $\\theta_1 = 0^\\circ$ (so $m B = 1.5 \\times 0.22 = 0.33\\text{ J}$)

**Part (a): Work Required by External Torque ($W = -m B(\\cos\\theta_2 - \\cos\\theta_1)$):**
1. **(i) Normal to the Field Direction ($\\theta_2 = 90^\\circ$):**
   $$W_{0^\\circ \\to 90^\\circ} = -m B (\\cos 90^\\circ - \\cos 0^\\circ) = -0.33(0 - 1) = +0.33\\text{ J}$$
2. **(ii) Opposite to the Field Direction ($\\theta_2 = 180^\\circ$):**
   $$W_{0^\\circ \\to 180^\\circ} = -m B (\\cos 180^\\circ - \\cos 0^\\circ) = -0.33(-1 - 1) = +0.66\\text{ J}$$

---

**Part (b): Torque on the Magnet ($\\tau = m B \\sin\\theta_2$) in Each Final Orientation:**
1. **In Case (i) ($\\theta_2 = 90^\\circ$):**
   $$\\tau_1 = m B \\sin 90^\\circ = 0.33 \\times 1 = 0.33\\text{ N m}$$
   tending to restore the magnet back towards $\\vec{B}$.
2. **In Case (ii) ($\\theta_2 = 180^\\circ$):**
   $$\\tau_2 = m B \\sin 180^\\circ = 0.33 \\times 0 = 0\\text{ N m}$$
[/DERIVATION]

[RESULT]
$$\\text{(a)(i) } W_{90^\\circ} = 0.33\\text{ J}, \\quad \\text{(a)(ii) } W_{180^\\circ} = 0.66\\text{ J}; \\qquad \\text{(b)(i) } \\tau_{90^\\circ} = 0.33\\text{ N m}, \\quad \\text{(b)(ii) } \\tau_{180^\\circ} = 0$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     4. REFERENCE & COMPETITIVE EDGE (2 PROBLEMS: HALLIDAY & SERWAY)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-5-comp-1',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'competitive',
    title:
      'Resultant Magnetic Field of Two Orthogonal Short Bar Magnets (Tan A & Tan B Configuration)',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    content: `[STATEMENT]
Two short bar magnets of magnetic moments $m_1 = m$ and $m_2 = \\sqrt{3}\\,m$ (and in the symmetric case $m_1 = m_2 = m$) are placed with their centers separated by a distance $2d$ such that the magnetic axis of the first magnet lies along the line joining their centers ($+x$-axis, **end-on / Tan-A** position for the midpoint $P$) while the magnetic axis of the second magnet is perpendicular to the line joining their centers ($+y$-axis, **broadside-on / Tan-B** position for the midpoint $P$). Derive the magnitude and direction of the resultant magnetic field $\\vec{B}_{\\text{net}}$ at the midpoint $P$.
[/STATEMENT]

[DERIVATION]
Let the first dipole $\\vec{m}_1 = m_1\\,\\hat{i}$ be at $(-d, 0)$, the second dipole $\\vec{m}_2 = m_2\\,\\hat{j}$ be at $(+d, 0)$, and the midpoint $P$ be at the origin $(0,0)$ at distance $d$ from each magnet ($d \\gg l$).

1. **Magnetic Field at Midpoint $P$ Due to First Magnet ($\\vec{m}_1 = m_1\\,\\hat{i}$):**
   Since $P$ lies on the **axial line** of magnet $1$ at distance $d$, its magnetic field $\\vec{B}_1$ is directed along $+\\hat{i}$ (parallel to $\\vec{m}_1$):
   $$\\vec{B}_1 = \\frac{\\mu_0}{4\\pi} \\frac{2 m_1}{d^3}\\,\\hat{i}$$

2. **Magnetic Field at Midpoint $P$ Due to Second Magnet ($\\vec{m}_2 = m_2\\,\\hat{j}$):**
   Since $P$ lies on the **equatorial line** (perpendicular bisector) of magnet $2$ at distance $d$, its magnetic field $\\vec{B}_2$ is directed along $-\\hat{j}$ (antiparallel to $\\vec{m}_2$):
   $$\\vec{B}_2 = -\\frac{\\mu_0}{4\\pi} \\frac{m_2}{d^3}\\,\\hat{j}$$

3. **Resultant Magnetic Field ($\\vec{B}_{\\text{net}} = \\vec{B}_1 + \\vec{B}_2$):**
   Since $\\vec{B}_1 \\perp \\vec{B}_2$:
   $$B_{\\text{net}} = \\sqrt{B_1^2 + B_2^2} = \\frac{\\mu_0}{4\\pi d^3}\\sqrt{4 m_1^2 + m_2^2}$$
   and the angle $\\alpha$ made by $\\vec{B}_{\\text{net}}$ below the $+x$-axis is given by:
   $$\\tan\\alpha = \\frac{B_2}{B_1} = \\frac{m_2}{2 m_1}$$

4. **Special Cases:**
   - **Identical Magnets ($m_1 = m_2 = m$):**
     $$B_{\\text{net}} = \\frac{\\sqrt{5}\\,\\mu_0 m}{4\\pi d^3}, \\qquad \\alpha = \\tan^{-1}\\left(\\frac{1}{2}\\right) \\approx 26.6^\\circ$$
   - **When $m_1 = m$ and $m_2 = \\sqrt{3}\\,m$:**
     $$B_{\\text{net}} = \\frac{\\sqrt{7}\\,\\mu_0 m}{4\\pi d^3}, \\qquad \\alpha = \\tan^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right)$$
[/DERIVATION]

[RESULT]
$$B_{\\text{net}} = \\frac{\\mu_0}{4\\pi d^3}\\sqrt{4m_1^2 + m_2^2} \\quad \\left(\\text{for } m_1 = m_2 = m:\\; B_{\\text{net}} = \\frac{\\sqrt{5}\\,\\mu_0 m}{4\\pi d^3}, \\; \\tan\\alpha = \\frac{1}{2}\\right)$$
[/RESULT]

[TIP]
**Crucial Coaxial vs. Co-Midpoint Geometry Check:** Always check whether the second perpendicular magnet has the observation point $P$ on its **equatorial line** ($B_2 = \\frac{\\mu_0 m_2}{4\\pi d^3}$) or whether the two magnets are crossed at the same origin (in which case any point on the $x$-axis is axial for $\\vec{m}_1$ and equatorial for $\\vec{m}_2$).
[/TIP]`,
  },

  {
    id: 'xii-5-comp-2',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'competitive',
    title:
      'Gyromagnetic Ratio of an Orbiting Electron & Derivation of the Bohr Magneton (μ_B)',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    content: `[STATEMENT]
An electron of mass $m_e$ and charge $-e$ revolves in a circular orbit of radius $r$ with speed $v$ around a hydrogen nucleus.
(a) Derive its orbital magnetic dipole moment $\\vec{\\mu}_L$ and prove that the **gyromagnetic ratio** $\\frac{\\mu_L}{L} = \\frac{e}{2m_e}$ is independent of orbital radius $r$ and speed $v$.
(b) Using Bohr's quantization condition $L = n\\hbar = \\frac{nh}{2\\pi}$, derive the **Bohr Magneton** $\\mu_B = \\frac{e h}{4\\pi m_e}$ and evaluate its numerical value.
[/STATEMENT]

[DERIVATION]
**Part (a): Orbital Magnetic Moment ($\\vec{\\mu}_L$) and Gyromagnetic Ratio ($\\gamma$):**
1. **Equivalent Current of the Revolving Electron:**
   The electron completes one revolution in time period $T = \\frac{2\\pi r}{v}$. This constitutes a steady circular current loop of magnitude:
   $$I = \\frac{e}{T} = \\frac{e v}{2\\pi r}$$
2. **Orbital Magnetic Dipole Moment ($\\mu_L$):**
   Multiplying the current $I$ by the enclosed circular area $A = \\pi r^2$:
   $$\\mu_L = I A = \\left(\\frac{e v}{2\\pi r}\\right)(\\pi r^2) = \\frac{1}{2} e v r$$
3. **Relation to Orbital Angular Momentum ($\\vec{L}$):**
   The magnitude of the electron's orbital angular momentum is $L = m_e v r \\implies v r = \\frac{L}{m_e}$. Substituting this into $\\mu_L$:
   $$\\mu_L = \\frac{e}{2 m_e} L \\implies \\frac{\\mu_L}{L} = \\frac{e}{2 m_e}$$
   Because the electron carries a **negative** charge ($-e$), the conventional current flows opposite to $\\vec{v}$, so $\\vec{\\mu}_L$ is strictly **antiparallel** to $\\vec{L}$:
   $$\\vec{\\mu}_L = -\\left(\\frac{e}{2 m_e}\\right)\\vec{L}$$
   The constant ratio $\\gamma = \\frac{\\mu_L}{L} = \\frac{e}{2 m_e} = 8.80 \\times 10^{10}\\text{ C kg}^{-1}$ is the **gyromagnetic ratio** of the electron.

---

**Part (b): Bohr Quantization & the Bohr Magneton ($\\mu_B$):**
According to Bohr's second postulate, the orbital angular momentum is quantized in integral multiples of $\\hbar = \\frac{h}{2\\pi}$:
$$L = \\frac{n h}{2\\pi} \\quad (n = 1, 2, 3, \\dots)$$
Substituting $L$ into $\\mu_L$:
$$\\mu_L = n\\left(\\frac{e h}{4\\pi m_e}\\right) = n\\,\\mu_B$$
For the ground state ($n = 1$), the minimum intrinsic quantum of orbital magnetic moment is the **Bohr Magneton ($\\mu_B$)**:
$$\\mu_B = \\frac{e h}{4\\pi m_e} = \\frac{(1.602 \\times 10^{-19}\\text{ C})(6.626 \\times 10^{-34}\\text{ J s})}{4\\pi (9.109 \\times 10^{-31}\\text{ kg})} = 9.274 \\times 10^{-24}\\text{ A m}^2 \\text{ (or J T}^{-1}\\text{)}$$
[/DERIVATION]

[RESULT]
$$\\vec{\\mu}_L = -\\frac{e}{2 m_e}\\vec{L}, \\qquad \\frac{\\mu_L}{L} = \\frac{e}{2 m_e}, \\qquad \\mu_B = \\frac{e h}{4\\pi m_e} = 9.27 \\times 10^{-24}\\text{ J T}^{-1}$$
[/RESULT]

[TIP]
**Scaling with Principal Quantum Number $n$ in a Bohr Atom:** Since $L \\propto n$, the orbital magnetic moment of a hydrogen-like atom scales directly as $\\mu_L = n\\,\\mu_B \\propto n$, whereas the equivalent current $I \\propto \\frac{Z^2}{n^3}$ and magnetic field at the nucleus $B_{\\text{nucleus}} \\propto \\frac{Z^3}{n^5}$.
[/TIP]`,
  },
];
