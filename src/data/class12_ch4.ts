import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciCrossB,
  sciDot,
  sciDotB,
  sciPanel,
  sciPill,
  sciResistorPath,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH4_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch4-notes';

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 4 (MOVING CHARGES & MAGNETISM)
   ========================================================================== */
export const CLASS12_CH4_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  CYCLOTRON_HELICAL_MOTION: {
    caption:
      'Figure 4.1: (a) Circular trajectory of a positively charged particle q moving perpendicular to a uniform magnetic field B⃗ (into the page ⊗), and (b) Helical path when initial velocity v⃗ makes an angle θ with B⃗',
    svg: sciSvg(
      'c12-ch4-helix',
      `
      <!-- ==================== (a) CIRCULAR ORBIT ==================== -->
      ${sciPanel(24, 24, 288, 312, '(a) Circular Orbit (θ = 90°)', { accent: SCI_PALETTE.roseDark, titleW: 196 })}

      <!-- Uniform B-field Crosses (into page) -->
      <g opacity="0.65">
        ${sciCrossB(56, 84, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(278, 84, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(56, 286, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(278, 286, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(126, 152, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(210, 152, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(126, 224, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(210, 224, 7.5, SCI_PALETTE.light)}
      </g>
      <rect x="218" y="64" width="66" height="24" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="251" y="81" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B⃗ ⊗</text>

      <!-- Circular Orbit -->
      <circle cx="168" cy="186" r="74" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" stroke-dasharray="6,4"/>
      ${sciDot(168, 186, SCI_PALETTE.ink, 4)}
      <text x="154" y="182" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">O</text>

      <!-- Radius line & label -->
      <line x1="168" y1="186" x2="115.7" y2="133.7" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" stroke-dasharray="4,3"/>
      ${sciPill(114, 114, 'r = mv / qB', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 92, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Bottom Charge +q -->
      <circle cx="168" cy="260" r="10.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2.1"/>
      <text x="168" y="264" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">+q</text>
      <line x1="180" y1="260" x2="240" y2="260" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch4-helix-arr-blue)"/>
      <text x="252" y="264" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗</text>
      <line x1="168" y1="248" x2="168" y2="203" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch4-helix-arr-rose)"/>
      <text x="192" y="228" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗_{B}</text>

      <!-- Right Side Charge +q -->
      <circle cx="242" cy="186" r="8" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.9"/>
      <line x1="242" y1="176" x2="242" y2="124" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch4-helix-arr-blue)"/>
      <text x="257" y="130" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗</text>
      <line x1="232" y1="186" x2="188" y2="186" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch4-helix-arr-rose)"/>

      <!-- ==================== (b) HELICAL MOTION ==================== -->
      ${sciPanel(328, 24, 288, 312, '(b) Helical Path (0° < θ < 90°)', { accent: SCI_PALETTE.blueDark, titleW: 214 })}

      <!-- Magnetic field axis & guides -->
      <line x1="348" y1="126" x2="588" y2="126" stroke="${SCI_PALETTE.grid}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="348" y1="234" x2="588" y2="234" stroke="${SCI_PALETTE.grid}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="346" y1="180" x2="594" y2="180" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" marker-end="url(#c12-ch4-helix-arr-emerald)"/>
      <text x="588" y="164" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- 3D Depth-layered Helix (Back turns dashed light blue, front turns solid deep blue) -->
      <!-- Back trough segments -->
      <path d="M 416 180 C 428 248, 452 248, 464 180" fill="none" stroke="#93c5fd" stroke-width="2.2" stroke-dasharray="5,3"/>
      <path d="M 512 180 C 524 248, 548 248, 560 180" fill="none" stroke="#93c5fd" stroke-width="2.2" stroke-dasharray="5,3"/>
      <!-- Front crest segments -->
      <path d="M 368 180 C 380 112, 404 112, 416 180" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>
      <path d="M 464 180 C 476 112, 500 112, 512 180" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>
      <path d="M 560 180 C 568 136, 580 120, 592 140" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch4-helix-arr-blue)"/>

      <!-- Velocity Components at Helix Origin -->
      <line x1="368" y1="180" x2="368" y2="112" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="368" y1="112" x2="412" y2="112" stroke="${SCI_PALETTE.muted}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="368" y1="180" x2="412" y2="112" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch4-helix-arr-rose)"/>
      ${sciDot(368, 180, SCI_PALETTE.rose, 5)}
      <text x="416" y="100" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="middle">v⃗</text>
      <text x="352" y="146" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">v<tspan baseline-shift="sub" font-size="75%">⊥</tspan></text>
      <text x="400" y="200" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">v<tspan baseline-shift="sub" font-size="75%">∥</tspan>=v cosθ</text>

      <!-- Angle theta between v and B -->
      <path d="M 398 180 A 30 30 0 0 0 385 155" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="404" y="166" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      <!-- Pitch Dimension Bracket between x=416 and x=512 -->
      <line x1="416" y1="186" x2="416" y2="278" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="512" y1="186" x2="512" y2="278" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="446" y1="268" x2="419" y2="268" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-helix-arr-muted)"/>
      <line x1="482" y1="268" x2="509" y2="268" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-helix-arr-muted)"/>
      ${sciPill(464, 268, 'p', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 26, h: 20, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}
      ${sciPill(472, 304, 'Pitch p = v cosθ · (2πm / qB)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 210, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  FORCE_ON_CONDUCTOR: {
    caption:
      'Figure 4.2: Current-carrying conductor of length l and cross-section A in a uniform magnetic field B⃗; electrons drift with velocity v⃗d opposite to I, experiencing magnetic force F⃗ = I(l⃗ × B⃗)',
    svg: sciSvg(
      'c12-ch4-forcecond',
      `
      <!-- Uniform Inclined B-field lines -->
      <g stroke="${SCI_PALETTE.emerald}" stroke-width="1.8" stroke-dasharray="6,4" marker-end="url(#c12-ch4-forcecond-arr-emerald)">
        <line x1="168" y1="266" x2="278" y2="76"/>
        <line x1="272" y1="266" x2="382" y2="76"/>
        <line x1="375" y1="266" x2="485" y2="76"/>
        <line x1="478" y1="266" x2="588" y2="76"/>
      </g>
      ${sciPill(538, 62, 'Uniform Field', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 98, h: 24, fontSize: 12, fontFamily: SCI_FONT_SANS })}
      <text x="598" y="66" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- Cylindrical Metallic Conductor -->
      <rect x="148" y="138" width="380" height="68" fill="url(#c12-ch4-forcecond-grad-copper)" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="148" cy="172" rx="16" ry="34" fill="#fed7aa" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="528" cy="172" rx="16" ry="34" fill="#ffedd5" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <text x="528" y="177" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A</text>

      <!-- Conventional Current I (vector l) -->
      <line x1="60" y1="172" x2="124" y2="172" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch4-forcecond-arr-rose)"/>
      <text x="77" y="154" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I (</text>
      <text x="93" y="154" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">l⃗</text>
      <text x="103" y="154" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">)</text>

      <!-- Drifting Electrons -->
      <circle cx="256" cy="158" r="8" fill="#dbeafe" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.8"/>
      <text x="256" y="162" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−</text>
      <line x1="246" y1="158" x2="196" y2="158" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch4-forcecond-arr-blue)"/>
      <text x="222" y="148" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗_{d}</text>

      <circle cx="386" cy="186" r="8" fill="#dbeafe" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.8"/>
      <text x="386" y="190" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−</text>
      <line x1="376" y1="186" x2="326" y2="186" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch4-forcecond-arr-blue)"/>
      <text x="352" y="176" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗_{d}</text>

      <!-- Angle theta between axis l and B line through (429, 172) -->
      <line x1="429" y1="172" x2="482" y2="172" stroke="${SCI_PALETTE.muted}" stroke-width="1.4" stroke-dasharray="3,2"/>
      <path d="M 465 172 A 36 36 0 0 0 447 141" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <text x="476" y="156" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      <!-- Resultant Magnetic Force F into page -->
      ${sciCrossB(312, 82, 12, SCI_PALETTE.rose)}
      <rect x="136" y="69" width="152" height="26" rx="13" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.3"/>
      <text x="155" y="87" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗</text>
      <text x="192" y="87" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">= I (</text>
      <text x="214" y="87" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">l⃗</text>
      <text x="234" y="87" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">×</text>
      <text x="254" y="87" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>
      <text x="268" y="87" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">)</text>

      <!-- Length Dimension l -->
      <line x1="148" y1="208" x2="148" y2="258" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="528" y1="208" x2="528" y2="258" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="292" y1="248" x2="151" y2="248" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-forcecond-arr-muted)"/>
      <line x1="384" y1="248" x2="525" y2="248" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-forcecond-arr-muted)"/>
      ${sciPill(338, 248, 'Length l', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 86, h: 24, fontSize: 14.5, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Bottom Magnitude Formula -->
      ${sciPill(338, 306, 'Magnitude:  F = I l B sinθ   (Max at θ = 90°)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 308, h: 26, fontSize: 14, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  BIOT_SAVART_LAW: {
    caption:
      'Figure 4.3: Biot–Savart Law — Infinitesimal magnetic field dB⃗ (into page ⊗) at point P at displacement vector r⃗ from a current element I dl⃗',
    svg: sciSvg(
      'c12-ch4-biotsavart',
      `
      <!-- Curved Current-Carrying Conductor XY -->
      <path d="M 142 308 C 166 232, 198 176, 214 126 C 228 80, 208 48, 186 38" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <text x="124" y="314" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">X</text>
      <text x="170" y="46" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Y</text>

      <!-- Current Arrow I -->
      <line x1="158" y1="264" x2="177" y2="218" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch4-biotsavart-arr-rose)"/>
      <text x="142" y="242" font-family="${SCI_FONT_SERIF}" font-size="17" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>

      <!-- Highlighted Infinitesimal Current Element I dl -->
      <line x1="191" y1="192" x2="206" y2="150" stroke="${SCI_PALETTE.rose}" stroke-width="8" stroke-linecap="round"/>
      <line x1="198" y1="172" x2="228" y2="86" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch4-biotsavart-arr-rose)"/>
      <rect x="116" y="154" width="60" height="26" rx="13" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.3"/>
      <text x="146" y="172" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I dl⃗</text>

      <!-- Displacement Vector r from current element to P -->
      <line x1="198" y1="172" x2="470" y2="203" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#c12-ch4-biotsavart-arr-blue)"/>
      ${sciPill(336, 174, 'r⃗', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 30, h: 24, fontSize: 16, fontFamily: SCI_FONT_SERIF })}

      <!-- Angle theta between dl and r -->
      <path d="M 212.5 130.5 A 44 44 0 0 1 241.7 177" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>
      <text x="242" y="146" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      <!-- Observation Point P and dB into page -->
      ${sciDot(478, 204, SCI_PALETTE.ink, 5.2)}
      <text x="478" y="186" font-family="${SCI_FONT_SERIF}" font-size="17" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">P</text>

      ${sciCrossB(522, 204, 14, SCI_PALETTE.blueDark)}
      <rect x="444" y="230" width="152" height="28" rx="14" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
      <text x="474" y="249" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">dB⃗</text>
      <text x="536" y="249" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="600" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">(into page ⊗)</text>

      <!-- Formula Summary Card -->
      <rect x="308" y="38" width="296" height="86" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="456" y="67" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">dB⃗ = (μ₀ / 4π) · [ I (dl⃗ × r⃗) / r³ ]</text>
      <line x1="326" y1="81" x2="586" y2="81" stroke="#e2e8f0" stroke-width="1"/>
      <text x="456" y="106" font-family="${SCI_FONT_SERIF}" font-size="14.5" fill="${SCI_PALETTE.muted}" text-anchor="middle">Magnitude:  dB = (μ₀ / 4π) · (I dl sinθ / r²)</text>
    `
    ),
  },

  CIRCULAR_LOOP_AXIS: {
    caption:
      'Figure 4.4: Magnetic field on the axis of a circular current loop of radius R — perpendicular components dB cosϕ cancel in pairs while axial components dB sinϕ add along +x̂',
    svg: sciSvg(
      'c12-ch4-loopaxis',
      `
      <!-- Coordinate Axes -->
      <line x1="68" y1="180" x2="590" y2="180" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-loopaxis-arr-muted)"/>
      <text x="598" y="185" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">x</text>
      <line x1="172" y1="308" x2="172" y2="52" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="4,4"/>

      <!-- Circular Current Loop in yz-plane (depth layered) -->
      <ellipse cx="172" cy="180" rx="34" ry="96" fill="#eff6ff" fill-opacity="0.32" stroke="none"/>
      <path d="M 172 84 A 34 96 0 0 0 172 276" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="2.4" stroke-dasharray="5,4"/>
      <path d="M 172 84 A 34 96 0 0 1 172 276" fill="none" stroke="${SCI_PALETTE.amberDark}" stroke-width="3.6"/>

      <!-- Center O & Radius R -->
      ${sciDot(172, 180, SCI_PALETTE.ink, 4)}
      <text x="156" y="198" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">O</text>
      <text x="156" y="136" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">R</text>

      <!-- Current I arrow on front rim -->
      <line x1="206" y1="202" x2="206" y2="150" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch4-loopaxis-arr-rose)"/>
      <text x="220" y="164" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>

      <!-- Top & Bottom Current Elements dl -->
      ${sciDot(172, 84, SCI_PALETTE.rose, 5.5)}
      <rect x="122" y="42" width="100" height="24" rx="12" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.2"/>
      <text x="172" y="59" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I dl⃗ (⊙ out)</text>

      ${sciDot(172, 276, SCI_PALETTE.rose, 5.5)}
      <rect x="122" y="294" width="100" height="24" rx="12" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.2"/>
      <text x="172" y="311" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I dl⃗′ (⊗ in)</text>

      <!-- Rays r from elements to Axial Point P(414, 180) -->
      <line x1="172" y1="84" x2="414" y2="180" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" stroke-dasharray="5,3"/>
      <line x1="172" y1="276" x2="414" y2="180" stroke="${SCI_PALETTE.muted}" stroke-width="1.7" stroke-dasharray="5,3"/>
      ${sciPill(292, 114, 'r = √(x² + R²)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 98, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}
      <text x="292" y="198" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">x</text>

      <!-- Angle phi at P -->
      <path d="M 366 161 A 52 52 0 0 0 362 180" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="350" y="173" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ϕ</text>

      <!-- Orthogonality Projection Guides for dB and dB' -->
      <line x1="451" y1="87" x2="414" y2="87" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="451" y1="87" x2="451" y2="180" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="451" y1="273" x2="414" y2="273" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="451" y1="273" x2="451" y2="180" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>

      <!-- Vertical Cancelling Components dB cos(phi) -->
      <line x1="414" y1="180" x2="414" y2="88" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch4-loopaxis-arr-blue)"/>
      <text x="410" y="66" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">dB cosϕ (cancels)</text>

      <line x1="414" y1="180" x2="414" y2="272" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch4-loopaxis-arr-blue)"/>
      <text x="410" y="294" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">dB′ cosϕ (cancels)</text>

      <!-- Orthogonal Slanted dB and dB' Vectors -->
      <line x1="414" y1="180" x2="451" y2="87" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch4-loopaxis-arr-rose)"/>
      <text x="470" y="92" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="middle">dB⃗</text>

      <line x1="414" y1="180" x2="451" y2="273" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch4-loopaxis-arr-rose)"/>
      <text x="470" y="276" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="middle">dB⃗′</text>

      <!-- Net Axial Field B_x -->
      <line x1="414" y1="180" x2="564" y2="180" stroke="${SCI_PALETTE.emerald}" stroke-width="3.2" marker-end="url(#c12-ch4-loopaxis-arr-emerald)"/>
      <rect x="466" y="138" width="122" height="27" rx="13.5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
      <text x="527" y="157" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗_{x} = ∫ dB sinϕ î</text>

      <!-- Axial Point P Dot -->
      ${sciDot(414, 180, SCI_PALETTE.ink, 5)}
      <text x="401" y="199" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">P</text>
    `
    ),
  },

  AMPERE_WIRE_SOLENOID: {
    caption:
      'Figure 4.5: Applications of Ampere’s Circuital Law (∮ B⃗·dl⃗ = μ₀ I_enc) — (a) Circular Amperian loop of radius r around an infinite straight wire, and (b) Rectangular Amperian loop abcd inside a long closely-wound solenoid',
    svg: sciSvg(
      'c12-ch4-ampere',
      `
      <!-- ==================== (a) INFINITE STRAIGHT WIRE ==================== -->
      ${sciPanel(24, 24, 278, 312, '(a) Straight Wire: B = μ₀I / (2πr)', { accent: SCI_PALETTE.blueDark, titleW: 224 })}

      <!-- Back wire segment below loop -->
      <line x1="162" y1="296" x2="162" y2="194" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>

      <!-- Circular Amperian Loop (Perspective Ellipse) -->
      <ellipse cx="162" cy="194" rx="96" ry="42" fill="#eff6ff" fill-opacity="0.55" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" stroke-dasharray="6,4"/>

      <!-- Front wire segment passing through center -->
      <line x1="162" y1="194" x2="162" y2="74" stroke="${SCI_PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="162" y1="120" x2="162" y2="72" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch4-ampere-arr-rose)"/>
      <text x="142" y="88" font-family="${SCI_FONT_SERIF}" font-size="17" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>

      <!-- Radius r -->
      <line x1="162" y1="194" x2="258" y2="194" stroke="${SCI_PALETTE.muted}" stroke-width="1.8"/>
      <text x="210" y="184" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">r</text>

      <!-- Tangential B and dl vectors -->
      <line x1="258" y1="194" x2="258" y2="132" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch4-ampere-arr-emerald)"/>
      <text x="234" y="122" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗ ∥ dl⃗</text>

      ${sciPill(162, 268, 'Amperian Loop (radius r)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 162, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}

      <!-- ==================== (b) LONG STRAIGHT SOLENOID ==================== -->
      ${sciPanel(318, 24, 298, 312, '(b) Long Solenoid: B = μ₀ n I', { accent: SCI_PALETTE.emeraldDark, titleW: 210 })}

      <!-- Solenoid Shaded Core Interior -->
      <rect x="336" y="128" width="260" height="118" rx="4" fill="#f1f5f9" fill-opacity="0.7" stroke="none"/>

      <!-- Uniform Interior Magnetic Field Lines -->
      <line x1="336" y1="158" x2="594" y2="158" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch4-ampere-arr-emerald)"/>
      <line x1="336" y1="186" x2="594" y2="186" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch4-ampere-arr-emerald)"/>
      <line x1="336" y1="214" x2="594" y2="214" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch4-ampere-arr-emerald)"/>
      <text x="586" y="175" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- Top Row of Turns (Dots: out of page) -->
      ${sciDotB(358, 128, 8.5, SCI_PALETTE.rose)}
      ${sciDotB(400, 128, 8.5, SCI_PALETTE.rose)}
      ${sciDotB(442, 128, 8.5, SCI_PALETTE.rose)}
      ${sciDotB(484, 128, 8.5, SCI_PALETTE.rose)}
      ${sciDotB(526, 128, 8.5, SCI_PALETTE.rose)}
      ${sciDotB(568, 128, 8.5, SCI_PALETTE.rose)}

      <!-- Bottom Row of Turns (Crosses: into page) -->
      ${sciCrossB(358, 246, 8.5, SCI_PALETTE.blue)}
      ${sciCrossB(400, 246, 8.5, SCI_PALETTE.blue)}
      ${sciCrossB(442, 246, 8.5, SCI_PALETTE.blue)}
      ${sciCrossB(484, 246, 8.5, SCI_PALETTE.blue)}
      ${sciCrossB(526, 246, 8.5, SCI_PALETTE.blue)}
      ${sciCrossB(568, 246, 8.5, SCI_PALETTE.blue)}

      <!-- Rectangular Amperian Loop abcd -->
      <rect x="382" y="88" width="160" height="98" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" stroke-dasharray="5,3"/>
      <text x="372" y="190" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">a</text>
      <text x="552" y="190" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">b</text>
      <text x="552" y="86" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">c</text>
      <text x="372" y="86" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">d</text>

      <!-- Path L and Outer Field Notes -->
      ${sciPill(462, 68, 'B⃗_{out} ≈ 0 (cd)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 108, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(462, 286, '∮ B⃗·dl⃗ = B L = μ₀ (n L) I', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 186, h: 26, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  PARALLEL_CURRENTS_FORCE: {
    caption:
      'Figure 4.6: Two parallel conductors carrying steady currents I₁ and I₂ separated by distance d experience mutual attractive forces F⃗₂₁ = −F⃗₁₂ of magnitude μ₀ I₁ I₂ / (2πd) per unit length',
    svg: sciSvg(
      'c12-ch4-parallel',
      `
      <!-- ==================== (a) LIKE CURRENTS ATTRACT ==================== -->
      ${sciPanel(24, 24, 396, 312, '(a) Like Currents Attract', { accent: SCI_PALETTE.emeraldDark, titleW: 180 })}

      <!-- Conductor 1 & 2 -->
      <line x1="138" y1="270" x2="138" y2="74" stroke="${SCI_PALETTE.ink}" stroke-width="5" stroke-linecap="round"/>
      <line x1="138" y1="234" x2="138" y2="108" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch4-parallel-arr-rose)"/>
      <text x="116" y="102" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="138" y="314" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Conductor 1</text>

      <line x1="306" y1="270" x2="306" y2="74" stroke="${SCI_PALETTE.ink}" stroke-width="5" stroke-linecap="round"/>
      <line x1="306" y1="234" x2="306" y2="108" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch4-parallel-arr-rose)"/>
      <text x="328" y="102" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="306" y="314" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Conductor 2</text>

      <!-- Magnetic Fields produced by Wires -->
      ${sciDotB(92, 168, 10.5, SCI_PALETTE.blue)}
      <text x="72" y="196" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B⃗_{2} (⊙)</text>

      ${sciCrossB(352, 168, 10.5, SCI_PALETTE.blue)}
      <text x="372" y="196" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B⃗_{1} (⊗)</text>

      <!-- Mutual Attractive Force Vectors -->
      <line x1="143" y1="168" x2="206" y2="168" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch4-parallel-arr-emerald)"/>
      ${sciPill(175, 138, 'F⃗_{12}', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 46, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <line x1="301" y1="168" x2="238" y2="168" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch4-parallel-arr-emerald)"/>
      ${sciPill(270, 138, 'F⃗_{21} = −F⃗_{12}', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 88, h: 24, fontSize: 14.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Distance d Dimension Bracket -->
      <line x1="204" y1="284" x2="141" y2="284" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-parallel-arr-muted)"/>
      <line x1="240" y1="284" x2="303" y2="284" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-parallel-arr-muted)"/>
      ${sciPill(222, 284, 'd', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 30, h: 22, fontSize: 15, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- ==================== (b) UNLIKE CURRENTS REPEL ==================== -->
      ${sciPanel(436, 24, 180, 312, '(b) Unlike Repel', { accent: SCI_PALETTE.roseDark, titleW: 132 })}

      <!-- Antiparallel Wires -->
      <line x1="494" y1="232" x2="494" y2="88" stroke="${SCI_PALETTE.ink}" stroke-width="4.2" stroke-linecap="round"/>
      <line x1="494" y1="204" x2="494" y2="112" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch4-parallel-arr-rose)"/>
      <text x="494" y="76" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">1</tspan> ↑</text>

      <line x1="558" y1="88" x2="558" y2="232" stroke="${SCI_PALETTE.ink}" stroke-width="4.2" stroke-linecap="round"/>
      <line x1="558" y1="112" x2="558" y2="204" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch4-parallel-arr-blue)"/>
      <text x="558" y="76" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">2</tspan> ↓</text>

      <!-- Outward Repulsive Forces -->
      <line x1="488" y1="160" x2="452" y2="160" stroke="${SCI_PALETTE.rose}" stroke-width="2.5" marker-end="url(#c12-ch4-parallel-arr-rose)"/>
      <text x="468" y="146" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗</text>

      <line x1="564" y1="160" x2="600" y2="160" stroke="${SCI_PALETTE.rose}" stroke-width="2.5" marker-end="url(#c12-ch4-parallel-arr-rose)"/>
      <text x="584" y="146" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗</text>

      <!-- Formula Card inside panel (b) -->
      ${sciPill(526, 294, 'f = μ₀I₁I₂ / (2πd)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 146, h: 28, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  TORQUE_CURRENT_LOOP: {
    caption:
      'Figure 4.7: Top view of rectangular loop side b (arm QR) in a uniform magnetic field B⃗ — equal and opposite forces F⃗ and −F⃗ separated by perpendicular lever arm b sinθ create torque τ⃗ = m⃗ × B⃗',
    svg: sciSvg(
      'c12-ch4-torque',
      `
      <!-- Magnetic Pole Pieces N and S -->
      <rect x="34" y="84" width="56" height="192" rx="8" fill="url(#c12-ch4-torque-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="62" y="188" font-family="${SCI_FONT_SERIF}" font-size="25" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>

      <rect x="550" y="84" width="56" height="192" rx="8" fill="url(#c12-ch4-torque-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="578" y="188" font-family="${SCI_FONT_SERIF}" font-size="25" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>

      <!-- Uniform Magnetic Field Lines -->
      <line x1="102" y1="120" x2="536" y2="120" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#c12-ch4-torque-arr-muted)"/>
      <line x1="102" y1="180" x2="536" y2="180" stroke="${SCI_PALETTE.emerald}" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#c12-ch4-torque-arr-emerald)"/>
      <line x1="102" y1="240" x2="536" y2="240" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#c12-ch4-torque-arr-muted)"/>
      <text x="520" y="166" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- Tilted Rectangular Coil Edge QR of width b -->
      <line x1="226" y1="140" x2="414" y2="220" stroke="${SCI_PALETTE.ink}" stroke-width="5.2" stroke-linecap="round"/>
      ${sciDot(320, 180, SCI_PALETTE.ink, 4.5)}

      <!-- Left Wire Q (current out of page, upward force F1) -->
      <line x1="226" y1="128" x2="226" y2="62" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch4-torque-arr-rose)"/>
      ${sciDotB(226, 140, 10.5, SCI_PALETTE.rose)}
      ${sciPill(164, 92, 'F⃗₁ = I a B', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 88, h: 24, fontSize: 14.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Right Wire R (current into page, downward force F2) -->
      <line x1="414" y1="232" x2="414" y2="296" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch4-torque-arr-rose)"/>
      ${sciCrossB(414, 220, 10.5, SCI_PALETTE.blue)}
      ${sciPill(476, 266, 'F⃗₂ = −F⃗₁', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 84, h: 24, fontSize: 14.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Orthogonal Normal Dipole Moment Vector m = N I A (exact 90 deg to QR) -->
      <line x1="320" y1="180" x2="362.3" y2="80.7" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch4-torque-arr-blue)"/>
      <polyline points="324.7,169 335.7,173.7 331,184.7" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.4"/>
      <rect x="372" y="64" width="124" height="26" rx="13" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
      <text x="434" y="82" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">m⃗ = N I A⃗ (n̂)</text>

      <!-- Angle theta between m and B -->
      <path d="M 366 180 A 46 46 0 0 0 338 137.7" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <text x="362" y="156" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      <!-- Lever Arm b sin(theta) at bottom -->
      <line x1="226" y1="152" x2="226" y2="324" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="414" y1="298" x2="414" y2="324" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="246" y1="314" x2="229" y2="314" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-torque-arr-muted)"/>
      <line x1="394" y1="314" x2="411" y2="314" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch4-torque-arr-muted)"/>
      ${sciPill(320, 314, 'Lever Arm = b sinθ', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 138, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  MOVING_COIL_GALVANOMETER: {
    caption:
      'Figure 4.8: (a) Moving Coil Galvanometer with concave cylindrical pole pieces and soft-iron core producing a radial magnetic field B⃗ (θ = 90°), and (b) Conversion into an Ammeter (parallel shunt S) and Voltmeter (series resistance R)',
    svg: sciSvg(
      'c12-ch4-mcgalv',
      `
      <!-- ==================== (a) RADIAL MAGNETIC FIELD ==================== -->
      ${sciPanel(24, 24, 286, 312, '(a) Radial Field (τ = N I A B = k ϕ)', { accent: SCI_PALETTE.roseDark, titleW: 224 })}

      <!-- Graduated Scale Arc at top -->
      <path d="M 110 108 A 74 74 0 0 1 224 108" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="2"/>
      <line x1="126" y1="98" x2="132" y2="105" stroke="${SCI_PALETTE.muted}" stroke-width="1.4"/>
      <line x1="167" y1="84" x2="167" y2="93" stroke="${SCI_PALETTE.muted}" stroke-width="1.6"/>
      <line x1="208" y1="98" x2="202" y2="105" stroke="${SCI_PALETTE.muted}" stroke-width="1.4"/>
      <text x="167" y="74" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Scale (ϕ ∝ I)</text>

      <!-- Concave Cylindrical Pole Pieces N and S -->
      <path d="M 46 134 L 98 134 A 76 76 0 0 0 98 262 L 46 262 Z" fill="url(#c12-ch4-mcgalv-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="66" y="206" font-family="${SCI_FONT_SERIF}" font-size="22" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>

      <path d="M 288 134 L 236 134 A 76 76 0 0 1 236 262 L 288 262 Z" fill="url(#c12-ch4-mcgalv-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="268" y="206" font-family="${SCI_FONT_SERIF}" font-size="22" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>

      <!-- Radial Magnetic Field Lines (converging through core axis) -->
      <g stroke="${SCI_PALETTE.emerald}" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#c12-ch4-mcgalv-arr-emerald)">
        <line x1="94" y1="154" x2="124" y2="172"/>
        <line x1="84" y1="198" x2="118" y2="198"/>
        <line x1="94" y1="242" x2="124" y2="224"/>
        <line x1="210" y1="172" x2="240" y2="154"/>
        <line x1="214" y1="198" x2="248" y2="198"/>
        <line x1="210" y1="224" x2="240" y2="242"/>
      </g>

      <!-- Soft-Iron Cylindrical Core -->
      <circle cx="167" cy="198" r="44" fill="url(#c12-ch4-mcgalv-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <text x="167" y="194" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Soft-Iron</text>
      <text x="167" y="208" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Core</text>

      <!-- Moving Coil Edge & Pointer Needle -->
      <line x1="117" y1="173" x2="217" y2="223" stroke="${SCI_PALETTE.rose}" stroke-width="3.2" stroke-opacity="0.45"/>
      ${sciDot(117, 173, SCI_PALETTE.rose, 5.2)}
      ${sciDot(217, 223, SCI_PALETTE.rose, 5.2)}
      <line x1="167" y1="198" x2="192" y2="104" stroke="${SCI_PALETTE.ink}" stroke-width="2.4" marker-end="url(#c12-ch4-mcgalv-arr-rose)"/>
      ${sciDot(167, 198, SCI_PALETTE.ink, 3.5)}

      ${sciPill(167, 304, 'B⃗ radial  ⇒  θ = 90° always', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 186, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) AMMETER & VOLTMETER CONVERSION ==================== -->
      ${sciPanel(326, 24, 290, 312, '(b) Ammeter & Voltmeter', { accent: SCI_PALETTE.blueDark, titleW: 188 })}

      <!-- 1. Ammeter Conversion -->
      <text x="471" y="78" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">1. Ammeter: S = I<tspan baseline-shift="sub" font-size="75%">g</tspan> G / (I − I<tspan baseline-shift="sub" font-size="75%">g</tspan>)</text>
      <line x1="346" y1="126" x2="394" y2="126" stroke="${SCI_PALETTE.ink}" stroke-width="2.1"/>
      <line x1="548" y1="126" x2="596" y2="126" stroke="${SCI_PALETTE.ink}" stroke-width="2.1"/>
      <line x1="348" y1="126" x2="378" y2="126" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch4-mcgalv-arr-rose)"/>
      <text x="362" y="114" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>

      <!-- Parallel Branches -->
      <polyline points="394,126 394,102 548,102 548,126" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      <circle cx="471" cy="102" r="15" fill="#ffffff" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <text x="471" y="107" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">G</text>
      <line x1="406" y1="102" x2="438" y2="102" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch4-mcgalv-arr-rose)"/>
      <text x="422" y="94" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">g</tspan></text>

      <line x1="394" y1="126" x2="394" y2="154" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      ${sciResistorPath(394, 154, 548, 154, { bodyLen: 64, peaks: 5, amp: 8, stroke: SCI_PALETTE.emeraldDark, strokeWidth: 2.2 })}
      <line x1="548" y1="154" x2="548" y2="126" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      ${sciDot(394, 126, SCI_PALETTE.ink, 4)}
      ${sciDot(548, 126, SCI_PALETTE.ink, 4)}
      <text x="471" y="177" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Low Shunt S (I − I<tspan baseline-shift="sub" font-size="75%">g</tspan>)</text>

      <!-- Divider -->
      <line x1="344" y1="194" x2="598" y2="194" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4,4"/>

      <!-- 2. Voltmeter Conversion -->
      <text x="471" y="216" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">2. Voltmeter: R = (V / I<tspan baseline-shift="sub" font-size="75%">g</tspan>) − G</text>
      <line x1="354" y1="262" x2="404" y2="262" stroke="${SCI_PALETTE.ink}" stroke-width="2.1"/>
      <line x1="360" y1="262" x2="392" y2="262" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch4-mcgalv-arr-rose)"/>
      <text x="374" y="248" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">g</tspan></text>

      <circle cx="420" cy="262" r="15" fill="#ffffff" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <text x="420" y="267" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">G</text>
      <line x1="435" y1="262" x2="462" y2="262" stroke="${SCI_PALETTE.ink}" stroke-width="2.1"/>
      ${sciResistorPath(462, 262, 588, 262, { bodyLen: 68, peaks: 5, amp: 8, stroke: SCI_PALETTE.roseDark, strokeWidth: 2.2 })}
      ${sciDot(354, 262, SCI_PALETTE.ink, 4)}
      ${sciDot(588, 262, SCI_PALETTE.ink, 4)}
      <text x="514" y="294" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">High Resistance R</text>
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 4 ENTRIES (8 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH4_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     1. CORE DERIVATIONS (8 REQUIRED RATIONALIZED CBSE DERIVATIONS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-4-der-1',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.1 Magnetic Force on a Moving Charge (Lorentz Force) & Circular / Helical Motion in a Uniform Magnetic Field',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A point charge $q$ moving with velocity $\\vec{v}$ in a region containing both an electric field $\\vec{E}$ and a magnetic field $\\vec{B}$ experiences a total **Lorentz force**:
$$\\vec{F} = \\vec{F}_E + \\vec{F}_B = q\\vec{E} + q(\\vec{v} \\times \\vec{B})$$
In a purely magnetic field ($\\vec{E} = \\vec{0}$), the magnetic force $\\vec{F}_B = q(\\vec{v} \\times \\vec{B})$ is always perpendicular to $\\vec{v}$, doing zero work ($W = 0$) and keeping the speed $v$ and kinetic energy $K$ constant.
[/STATEMENT]

[DIAGRAM:CYCLOTRON_HELICAL_MOTION]

[DERIVATION]
**Case I: Velocity Perpendicular to Uniform Magnetic Field ($\\theta = 90^{\\circ}$ — Circular Orbit)**
Consider a particle of mass $m$ and positive charge $q$ entering a uniform magnetic field $\\vec{B}$ with velocity $\\vec{v}$ perpendicular to $\\vec{B}$ ($\\theta = 90^{\\circ}$).

1. **Magnitude of Magnetic Force:**
   $$F_B = q v B \\sin 90^{\\circ} = q v B$$

2. **Radius of Circular Orbit ($r$):**
   Since $\\vec{F}_B \\perp \\vec{v}$ at every instant, the magnetic force acts as a centripetal force forcing the particle into a uniform circular path of radius $r$:
   $$\\frac{m v^2}{r} = q v B \\implies r = \\frac{m v}{q B} = \\frac{p}{q B} = \\frac{\\sqrt{2 m K}}{q B}$$

3. **Time Period ($T$), Cyclotron Frequency ($\\nu$), and Angular Frequency ($\\omega$):**
   The time taken to complete one full revolution is:
   $$T = \\frac{2\\pi r}{v} = \\frac{2\\pi}{v}\\left(\\frac{m v}{q B}\\right) = \\frac{2\\pi m}{q B}$$
   Hence, the cyclotron frequency $\\nu$ and angular frequency $\\omega$ are:
   $$\\nu = \\frac{1}{T} = \\frac{q B}{2\\pi m}, \\qquad \\omega = 2\\pi\\nu = \\frac{q B}{m}$$
   Notice that $T$, $\\nu$, and $\\omega$ are **independent** of the particle's speed $v$ and orbital radius $r$.

**Case II: Velocity at an Arbitrary Angle ($0^{\\circ} < \\theta < 90^{\\circ}$ — Helical Trajectory)**
Resolve the initial velocity $\\vec{v}$ into two rectangular components relative to $\\vec{B}$:
- **Parallel component:** $v_{\\parallel} = v\\cos\\theta$ along $\\vec{B}$. Since $\\vec{v}_{\\parallel} \\parallel \\vec{B}$, the magnetic force due to this component is zero, so the particle drifts along $\\vec{B}$ with constant speed $v\\cos\\theta$.
- **Perpendicular component:** $v_{\\perp} = v\\sin\\theta$ perpendicular to $\\vec{B}$. This produces circular motion of radius:
  $$r = \\frac{m v_{\\perp}}{q B} = \\frac{m v \\sin\\theta}{q B}$$

4. **Pitch of the Helix ($p$):**
   The superposition of uniform linear motion along $\\vec{B}$ and uniform circular motion in the plane perpendicular to $\\vec{B}$ results in a **helical trajectory**. The linear distance travelled along $\\vec{B}$ in one time period $T$ is the **pitch ($p$)**:
   $$p = v_{\\parallel} T = (v\\cos\\theta)\\frac{2\\pi m}{q B} = \\frac{2\\pi m v \\cos\\theta}{q B}$$
[/DERIVATION]

[RESULT]
$$r = \\frac{m v_{\\perp}}{q B}, \\qquad T = \\frac{2\\pi m}{q B}, \\qquad \\nu = \\frac{q B}{2\\pi m}, \\qquad p = v_{\\parallel} T = \\frac{2\\pi m v \\cos\\theta}{q B}$$
[/RESULT]

[TIP]
**Instantaneous Power is Zero:** Because $\\vec{F}_B = q(\\vec{v} \\times \\vec{B})$ is always orthogonal to $\\vec{v}$, the instantaneous power delivered by a static magnetic field is $P = \\vec{F}_B \\cdot \\vec{v} = 0$. By the work-energy theorem, a magnetic field can change the **direction** of a charged particle's momentum $\\vec{p}$, but never its speed $v$ or kinetic energy $K$.
[/TIP]`,
  },

  {
    id: 'xii-4-der-2',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.2 Magnetic Force on a Current-Carrying Conductor in a Uniform Magnetic Field',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A straight conductor of length $l$ carrying a steady electric current $I$ placed in a uniform external magnetic field $\\vec{B}$ experiences a net magnetic force given by:
$$\\vec{F} = I(\\vec{l} \\times \\vec{B}), \\qquad F = I l B \\sin\\theta$$
where $\\vec{l}$ is the length vector of magnitude $l$ directed along the conventional current $I$, and $\\theta$ is the angle between $\\vec{l}$ and $\\vec{B}$.
[/STATEMENT]

[DIAGRAM:FORCE_ON_CONDUCTOR]

[DERIVATION]
Consider a straight cylindrical conductor rod of length $l$, uniform cross-sectional area $A$, and free-electron number density $n$, placed in a uniform magnetic field $\\vec{B}$.

1. **Lorentz Force on a Single Drifting Electron:**
   When a steady current $I$ flows through the conductor, free electrons (charge $q = -e$) drift with average drift velocity $\\vec{v}_d$ opposite to the direction of conventional current $\\vec{l}$. The magnetic Lorentz force on a single electron is:
   $$\\vec{f}_e = -e(\\vec{v}_d \\times \\vec{B})$$

2. **Total Number of Free Electrons in the Rod ($N$):**
   The volume of the conductor segment of length $l$ and cross-section $A$ is $V = A l$. Therefore, the total number of mobile charge carriers inside the segment is:
   $$N = n V = n A l$$

3. **Total Magnetic Force on the Conductor ($\\vec{F}$):**
   The net force transmitted to the lattice of the conductor is the vector sum of forces on all $N$ drifting electrons:
   $$\\vec{F} = N \\vec{f}_e = (n A l)\\left[-e(\\vec{v}_d \\times \\vec{B})\\right] = -(n A e \\vec{v}_d) l \\times \\vec{B}$$

4. **Using the Current-Drift Velocity Relation:**
   Since the current density vector is $\\vec{J} = -n e \\vec{v}_d$, the vector $-n A e \\vec{v}_d l$ has magnitude $(n A e v_d) l = I l$ and points in the direction of conventional current $\\vec{l}$:
   $$-(n A e \\vec{v}_d) l = I\\vec{l}$$
   Substituting this into the force equation gives:
   $$\\vec{F} = I(\\vec{l} \\times \\vec{B})$$
   For a wire of arbitrary curved shape in a magnetic field, we sum over infinitesimal current elements $I\\,d\\vec{l}$:
   $$\\vec{F} = \\int I(d\\vec{l} \\times \\vec{B})$$
[/DERIVATION]

[RESULT]
$$\\vec{F} = I(\\vec{l} \\times \\vec{B}), \\qquad F = I l B \\sin\\theta$$
[/RESULT]

[TIP]
**Closed Current Loop in a Uniform Magnetic Field:** For any closed current loop of arbitrary shape placed in a **uniform** magnetic field $\\vec{B}$, the net magnetic force is identically zero:
$$\\vec{F}_{\\text{net}} = I \\left(\\oint d\\vec{l}\\right) \\times \\vec{B} = \\vec{0}$$
because the vector sum of displacement elements around any closed loop is $\\oint d\\vec{l} = \\vec{0}$.
[/TIP]`,
  },

  {
    id: 'xii-4-der-3',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title: '4.3 Biot–Savart Law in Scalar and Vector Form',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
According to the **Biot–Savart Law**, the magnitude of the infinitesimal magnetic field $d\\vec{B}$ produced at an observation point $P$ by a small current element $I\\,d\\vec{l}$ is:
1. Directly proportional to the current $I$ and the element length $dl$,
2. Directly proportional to $\\sin\\theta$, where $\\theta$ is the angle between $d\\vec{l}$ and the position vector $\\vec{r}$ from the element to point $P$, and
3. Inversely proportional to the square of the distance $r^2$.
[/STATEMENT]

[DIAGRAM:BIOT_SAVART_LAW]

[DERIVATION]
Consider a conductor $XY$ carrying a steady current $I$. Let $P$ be a point at displacement vector $\\vec{r} = r\\,\\hat{r}$ from an infinitesimal current element $I\\,d\\vec{l}$.

1. **Scalar Form:**
   Combining the experimental proportionalities:
   $$dB \\propto \\frac{I\\,dl\\sin\\theta}{r^2} \\implies dB = \\frac{\\mu_0}{4\\pi} \\frac{I\\,dl\\sin\\theta}{r^2}$$
   where $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$ (or $\\text{N A}^{-2}$) is the **magnetic permeability of free space**.

2. **Vector Form:**
   The direction of $d\\vec{B}$ is perpendicular to the plane containing both $d\\vec{l}$ and $\\vec{r}$, governed by the right-hand screw rule (along $d\\vec{l} \\times \\vec{r}$). Since $|d\\vec{l} \\times \\vec{r}| = dl\\,r\\sin\\theta$, we multiply numerator and denominator by $r$:
   $$d\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{I(d\\vec{l} \\times \\hat{r})}{r^2} = \\frac{\\mu_0}{4\\pi} \\frac{I(d\\vec{l} \\times \\vec{r})}{r^3}$$

3. **Relation Between $\\mu_0$, $\\varepsilon_0$, and Speed of Light $c$:**
   Since $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$ and $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\text{ T m A}^{-1}$:
   $$\\mu_0 \\varepsilon_0 = \\frac{4\\pi \\times 10^{-7}}{4\\pi \\times 9 \\times 10^9} = \\frac{1}{(3 \\times 10^8)^2} = \\frac{1}{c^2} \\implies c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$$
[/DERIVATION]

[RESULT]
$$d\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{I(d\\vec{l} \\times \\vec{r})}{r^3}, \\qquad dB = \\frac{\\mu_0}{4\\pi} \\frac{I\\,dl\\sin\\theta}{r^2}$$
[/RESULT]

[TIP]
**Comparison with Coulomb's Law:** Both Electrostatic ($d\\vec{E}$) and Magnetostatic ($d\\vec{B}$) fields obey the inverse-square law ($1/r^2$) and the principle of superposition. However, $d\\vec{E}$ is produced by a scalar source $dq$ and acts **along** $\\vec{r}$, whereas $d\\vec{B}$ is produced by a vector source $I\\,d\\vec{l}$ and acts **perpendicular** to the plane of $d\\vec{l}$ and $\\vec{r}$ ($d\\vec{B} \\propto d\\vec{l} \\times \\vec{r}$), making the magnetic field zero along the axis of the current element ($\\theta = 0^{\\circ}$ or $180^{\\circ}$).
[/TIP]`,
  },

  {
    id: 'xii-4-der-4',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.4 Magnetic Field on the Axis of a Circular Current Loop (Biot–Savart Law Application)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
For a circular coil of radius $R$ carrying a steady current $I$, the magnetic field at a point $P$ on its central axis at distance $x$ from the center $O$ is directed along the axis and has magnitude:
$$B_x = \\frac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}$$
For a closely wound coil of $N$ turns, $B_x = \\frac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}}$.
[/STATEMENT]

[DIAGRAM:CIRCULAR_LOOP_AXIS]

[DERIVATION]
Consider a circular loop of radius $R$ lying in the $yz$-plane with its center at the origin $O(0,0,0)$, carrying steady current $I$ as shown in Figure 4.4. Let $P(x,0,0)$ be an observation point on the $x$-axis at distance $x$ from $O$.

1. **Distance and Angle for an Infinitesimal Current Element $I\\,d\\vec{l}$:**
   Consider a small current element $I\\,d\\vec{l}$ at the top of the loop at $(0,0,R)$. The distance from this element to $P(x,0,0)$ is:
   $$r = \\sqrt{x^2 + R^2}$$
   Because the tangent vector $d\\vec{l}$ (along the $y$-direction) is strictly perpendicular to the displacement vector $\\vec{r}$ lying in the $xz$-plane, the angle between $d\\vec{l}$ and $\\vec{r}$ is $\\theta = 90^{\\circ}$ ($\\sin 90^{\\circ} = 1$).

2. **Magnitude of $d\\vec{B}$ from Biot–Savart Law:**
   $$dB = \\frac{\\mu_0}{4\\pi} \\frac{I\\,dl\\sin 90^{\\circ}}{r^2} = \\frac{\\mu_0 I\\,dl}{4\\pi(x^2 + R^2)}$$

3. **Resolution of $d\\vec{B}$ into Components & Symmetry Cancellation:**
   Let $\\phi$ be the angle between $\\vec{r}$ and the $x$-axis, so that $\\sin\\phi = \\frac{R}{\\sqrt{x^2 + R^2}}$. Since $d\\vec{B} \\perp \\vec{r}$, $d\\vec{B}$ makes an angle $\\phi$ with the vertical ($z$-axis). Resolving $d\\vec{B}$:
   - **Perpendicular component:** $dB\\cos\\phi$ along the radial/transverse plane. For every element $I\\,d\\vec{l}$, the diametrically opposite element $I\\,d\\vec{l}'$ produces an equal and opposite component $dB\\cos\\phi$ which **cancels out in pairs** ($\\int dB\\cos\\phi = 0$).
   - **Axial component:** $dB\\sin\\phi$ along the $+x$-axis, which adds up constructively for all elements around the loop.

4. **Integration Around the Complete Loop:**
   $$B_x = \\oint dB\\sin\\phi = \\oint \\frac{\\mu_0 I\\,dl}{4\\pi(x^2 + R^2)} \\cdot \\frac{R}{(x^2 + R^2)^{1/2}} = \\frac{\\mu_0 I R}{4\\pi(x^2 + R^2)^{3/2}} \\oint dl$$
   Since $\\oint dl = 2\\pi R$ (circumference of the circle):
   $$B_x = \\frac{\\mu_0 I R}{4\\pi(x^2 + R^2)^{3/2}} (2\\pi R) = \\frac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}$$
   In vector form, for a coil of $N$ turns:
   $$\\vec{B} = \\frac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}}\\,\\hat{i}$$

5. **Special Cases:**
   - **At the Center of the Coil ($x = 0$):**
     $$B_{\\text{center}} = \\frac{\\mu_0 N I}{2R}$$
   - **Far Axial Point ($x \\gg R$ — Magnetic Dipole Limit):**
     Neglecting $R^2$ in comparison to $x^2$, and using loop area $A = \\pi R^2$ and magnetic dipole moment $m = N I A$:
     $$B_x \\approx \\frac{\\mu_0 N I R^2}{2 x^3} = \\frac{\\mu_0}{4\\pi} \\frac{2 N I (\\pi R^2)}{x^3} = \\frac{\\mu_0}{4\\pi} \\frac{2m}{x^3}$$
[/DERIVATION]

[RESULT]
$$\\vec{B}_{\\text{axis}} = \\frac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}}\\,\\hat{i}, \\qquad B_{\\text{center}} = \\frac{\\mu_0 N I}{2R}$$
[/RESULT]

[TIP]
**Right-Hand Thumb Rule for Circular Loops:** Curl the fingers of your right hand in the direction of the current $I$ around the circular loop; your extended thumb points in the direction of the axial magnetic field $\\vec{B}$ and the magnetic dipole moment $\\vec{m} = N I \\vec{A}$.
[/TIP]`,
  },

  {
    id: 'xii-4-der-5',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.5 Ampere’s Circuital Law & Magnetic Field due to an Infinite Straight Wire and a Long Solenoid',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
**Ampere’s Circuital Law** states that the line integral of the magnetic field $\\vec{B}$ around any closed curve (Amperian loop) in free space is equal to $\\mu_0$ times the net steady current $I_{\\text{enc}}$ threading through the area bounded by the loop:
$$\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$$
[/STATEMENT]

[DIAGRAM:AMPERE_WIRE_SOLENOID]

[DERIVATION]
**Part A: Magnetic Field Due to a Long Straight Current-Carrying Wire**
Consider an infinitely long straight conductor carrying steady current $I$.

1. **Symmetry & Choice of Amperian Loop:**
   By cylindrical symmetry, the magnetic field lines are concentric circles centered on the wire. Construct a circular Amperian loop of radius $r$ perpendicular to the wire. At every point on the loop, $\\vec{B}$ has constant magnitude $B$ and is tangential ($\\vec{B} \\parallel d\\vec{l} \\implies \\theta = 0^{\\circ}$).

2. **Applying Ampere’s Circuital Law:**
   $$\\oint \\vec{B}\\cdot d\\vec{l} = \\oint B\\,dl\\cos 0^{\\circ} = B \\oint dl = B(2\\pi r)$$
   Since the enclosed current is $I_{\\text{enc}} = I$:
   $$B(2\\pi r) = \\mu_0 I \\implies B = \\frac{\\mu_0 I}{2\\pi r}$$
   *(Note: This simultaneously verifies Ampere's Circuital Law when $B = \\frac{\\mu_0 I}{2\\pi r}$ is known from Biot–Savart integration).*

---

**Part B: Magnetic Field Inside a Long Straight Solenoid**
Consider a very long, closely wound solenoid having $n$ turns per unit length ($n = N/L$) carrying steady current $I$. Inside the solenoid, the field $\\vec{B}$ is uniform and parallel to the axis, while outside the solenoid the field is nearly zero ($\\vec{B}_{\\text{out}} \\approx \\vec{0}$).

1. **Choice of Rectangular Amperian Loop $abcd$:**
   Choose a rectangular loop $abcd$ of length $L$ where side $ab$ lies inside the solenoid parallel to its axis, side $cd$ lies outside the solenoid, and sides $bc$ and $da$ are perpendicular to the axis:
   $$\\oint_{abcd} \\vec{B}\\cdot d\\vec{l} = \\int_a^b \\vec{B}\\cdot d\\vec{l} + \\int_b^c \\vec{B}\\cdot d\\vec{l} + \\int_c^d \\vec{B}\\cdot d\\vec{l} + \\int_d^a \\vec{B}\\cdot d\\vec{l}$$

2. **Evaluating the Four Line Integrals:**
   - Along $ab$ ($\\vec{B} \\parallel d\\vec{l}$, $\\theta = 0^{\\circ}$): $\\int_a^b B\\,dl\\cos 0^{\\circ} = B L$.
   - Along $bc$ and $da$ ($\\vec{B} \\perp d\\vec{l}$, $\\theta = 90^{\\circ}$ inside): $\\int_b^c \\vec{B}\\cdot d\\vec{l} = \\int_d^a \\vec{B}\\cdot d\\vec{l} = 0$.
   - Along $cd$ (outside solenoid, $B_{\\text{out}} = 0$): $\\int_c^d \\vec{B}\\cdot d\\vec{l} = 0$.
   Therefore:
   $$\\oint_{abcd} \\vec{B}\\cdot d\\vec{l} = B L$$

3. **Total Enclosed Current ($I_{\\text{enc}}$):**
   The number of turns threading the rectangular length $L$ is $N = n L$, each carrying current $I$:
   $$I_{\\text{enc}} = (n L) I$$
   Equating $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$:
   $$B L = \\mu_0 n L I \\implies B = \\mu_0 n I$$
[/DERIVATION]

[RESULT]
$$\\text{Infinite Straight Wire: } B = \\frac{\\mu_0 I}{2\\pi r}, \\qquad \\text{Long Straight Solenoid: } B = \\mu_0 n I$$
[/RESULT]

[TIP]
**End-Effect of a Long Solenoid:** At the extreme ends of a long solenoid, the axial magnetic field drops to exactly half its central value:
$$B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$$
[/TIP]`,
  },

  {
    id: 'xii-4-der-6',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.6 Force Between Two Parallel Current-Carrying Conductors & Definition of One Ampere',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
Two long, straight, parallel conductors separated by a distance $d$ in vacuum and carrying steady currents $I_1$ and $I_2$ exert an equal and opposite magnetic force on each other. The force per unit length $f$ on either conductor is:
$$f = \\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$$
**Parallel currents** (same direction) **attract** each other, whereas **antiparallel currents** (opposite directions) **repel** each other.
[/STATEMENT]

[DIAGRAM:PARALLEL_CURRENTS_FORCE]

[DERIVATION]
Consider two infinitely long straight parallel conductors $1$ and $2$ separated by perpendicular distance $d$ in vacuum, carrying currents $I_1$ and $I_2$ in the same direction (along $+y$), as shown in Figure 4.6.

1. **Magnetic Field Produced by Conductor 1 at Conductor 2 ($\\vec{B}_1$):**
   By Ampere’s Circuital Law, conductor $1$ produces a magnetic field of magnitude $B_1$ at every point along conductor $2$ at distance $d$:
   $$B_1 = \\frac{\\mu_0 I_1}{2\\pi d}$$
   By the right-hand thumb rule, $\\vec{B}_1$ is directed perpendicular to the plane of the wires, pointing **into the page ($\\otimes$)**.

2. **Magnetic Force on a Segment $l$ of Conductor 2 ($\\vec{F}_{21}$):**
   A segment of length $l$ of conductor $2$ carrying current $I_2$ lies perpendicular ($\\theta = 90^{\\circ}$) to the field $\\vec{B}_1$. The force exerted on it is:
   $$\\vec{F}_{21} = I_2(\\vec{l} \\times \\vec{B}_1)$$
   In magnitude:
   $$F_{21} = I_2 l B_1 \\sin 90^{\\circ} = I_2 l \\left(\\frac{\\mu_0 I_1}{2\\pi d}\\right) = \\frac{\\mu_0 I_1 I_2 l}{2\\pi d}$$
   By the right-hand rule ($\\vec{l} \\times \\vec{B}_1$), $\\vec{F}_{21}$ is directed **towards conductor 1**.

3. **Force on Conductor 1 Due to Conductor 2 ($\\vec{F}_{12}$):**
   Similarly, conductor $2$ produces a field $B_2 = \\frac{\\mu_0 I_2}{2\\pi d}$ pointing **out of the page ($\\odot$)** at conductor $1$. The force on length $l$ of conductor $1$ is:
   $$F_{12} = I_1 l B_2 = \\frac{\\mu_0 I_1 I_2 l}{2\\pi d}, \\qquad \\vec{F}_{12} = -\\vec{F}_{21}$$
   directed **towards conductor 2**, satisfying Newton's Third Law.

4. **Force Per Unit Length ($f$):**
   $$f = \\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$$
[/DERIVATION]

[RESULT]
$$f = \\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$$
**Definition of One Ampere ($1\\text{ A}$):** Setting $I_1 = I_2 = 1\\text{ A}$ and $d = 1\\text{ m}$ in vacuum gives $f = \\frac{4\\pi \\times 10^{-7}}{2\\pi(1)} = 2 \\times 10^{-7}\\text{ N m}^{-1}$. Thus, **one ampere** is that steady current which, when flowing in each of two infinitely long parallel conductors of negligible cross-section placed $1\\text{ m}$ apart in vacuum, produces between them a force of $2 \\times 10^{-7}\\text{ N}$ per metre of length.
[/RESULT]

[TIP]
**Parallel Currents vs. Moving Like Charges:**
- Two parallel **wires** carrying currents in the same direction **attract** each other.
- Two parallel beams of **like charges** moving in the same direction experience both an electrostatic repulsion $F_E$ and a magnetic attraction $F_B = (v^2/c^2)F_E$; for non-relativistic speeds ($v < c$), $F_E > F_B$, so the net force is still repulsive unless neutralized by positive lattice ions (as in a wire).
[/TIP]`,
  },

  {
    id: 'xii-4-der-7',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.7 Torque on a Rectangular Current Loop in a Uniform Magnetic Field',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A rectangular coil of $N$ turns and area $A$ carrying steady current $I$ in a uniform magnetic field $\\vec{B}$ experiences zero net translational force ($\\vec{F}_{\\text{net}} = \\vec{0}$) but experiences a net deflecting torque:
$$\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\qquad \\tau = N I A B \\sin\\theta$$
where $\\vec{m} = N I \\vec{A}$ is the magnetic dipole moment of the coil and $\\theta$ is the angle between the normal vector $\\hat{n}$ to the plane of the loop and $\\vec{B}$.
[/STATEMENT]

[DIAGRAM:TORQUE_CURRENT_LOOP]

[DERIVATION]
Consider a rectangular loop $PQRS$ of vertical length $PQ = RS = a$ and horizontal breadth $QR = SP = b$ (area $A = a b$) carrying steady current $I$ in a uniform magnetic field $\\vec{B}$. Let the normal unit vector $\\hat{n}$ to the plane of the loop make an angle $\\theta$ with $\\vec{B}$ as shown in Figure 4.7.

1. **Forces on Horizontal Arms $QR$ and $SP$:**
   The forces on the top and bottom arms $QR$ and $SP$ (each of length $b$) are equal in magnitude ($F_{QR} = F_{SP} = I b B \\sin(90^{\\circ} - \\theta) = I b B \\cos\\theta$), opposite in direction (vertically upward and downward along the suspension axis), and **collinear**. Thus, they cancel each other and produce **zero torque**.

2. **Forces on Vertical Arms $PQ$ and $RS$:**
   The vertical arms $PQ$ and $RS$ (each of length $a$) are always perpendicular ($\\alpha = 90^{\\circ}$) to the horizontal magnetic field $\\vec{B}$. Hence, the forces on them are:
   $$F_1 = F_2 = I a B \\sin 90^{\\circ} = I a B$$
   By the right-hand rule, $\\vec{F}_1$ acts perpendicularly outward and $\\vec{F}_2$ acts perpendicularly inward (Figure 4.7). Since $\\vec{F}_1 = -\\vec{F}_2$, the **net force on the loop is zero**:
   $$\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_2 + \\vec{F}_{QR} + \\vec{F}_{SP} = \\vec{0}$$

3. **Couple and Deflecting Torque ($\\tau$):**
   Because $\\vec{F}_1$ and $\\vec{F}_2$ have different lines of action separated by a perpendicular lever arm $d_{\\perp} = b\\sin\\theta$ (from the top view in Figure 4.7), they constitute a **couple** of torque:
   $$\\tau = \\text{Force} \\times \\text{Perpendicular Lever Arm} = (I a B)(b\\sin\\theta) = I(a b)B\\sin\\theta = I A B \\sin\\theta$$

4. **For a Coil of $N$ Turns & Vector Form:**
   For $N$ closely wound turns, the total torque is:
   $$\\tau = N I A B \\sin\\theta = m B \\sin\\theta$$
   Defining the **magnetic dipole moment vector** $\\vec{m} = N I \\vec{A} = N I A\\,\\hat{n}$ (direction given by the right-hand curl rule):
   $$\\vec{\\tau} = \\vec{m} \\times \\vec{B}$$
[/DERIVATION]

[RESULT]
$$\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\qquad \\tau = N I A B \\sin\\theta, \\qquad \\vec{m} = N I \\vec{A}$$
[/RESULT]

[TIP]
**Watch the Angle in Board Numericals!**
- $\\theta$ is the angle between the **normal $\\hat{n}$** (or $\\vec{m}$) and $\\vec{B}$: $\\tau = N I A B \\sin\\theta$.
- If the question gives the angle $\\alpha$ made by the **plane of the coil** with $\\vec{B}$, then $\\theta = 90^{\\circ} - \\alpha$, so $\\tau = N I A B \\cos\\alpha$.
[/TIP]`,
  },

  {
    id: 'xii-4-der-8',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'derivations',
    title:
      '4.8 Moving Coil Galvanometer (Principle, Radial Magnetic Field, Sensitivity & Conversion to Ammeter/Voltmeter)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A **Moving Coil Galvanometer (MCG)** operates on the principle that a current-carrying coil suspended in a uniform **radial magnetic field** experiences a deflecting torque $\\tau_d = N I A B$ directly proportional to the current $I$, balanced by a restoring elastic torque $\\tau_r = k\\phi$ of the suspension spring, yielding a linear deflection scale $\\phi = \\left(\\frac{NAB}{k}\\right)I$.
[/STATEMENT]

[DIAGRAM:MOVING_COIL_GALVANOMETER]

[DERIVATION]
**1. Role of Radial Magnetic Field & Equilibrium Condition:**
Concave cylindrical magnetic pole pieces along with a cylindrical **soft-iron core** make the magnetic field lines strictly radial, ensuring the plane of the coil is always parallel to $\\vec{B}$ (so the normal $\\hat{n}$ is always perpendicular to $\\vec{B}$, i.e., $\\theta = 90^{\\circ}$ and $\\sin\\theta = 1$).
- **Deflecting Torque:** $\\tau_d = N I A B \\sin 90^{\\circ} = N I A B$
- **Restoring Torque of Phosphor-Bronze Strip / Hair Spring:** $\\tau_r = k\\phi$, where $k$ is the torsional constant (restoring torque per unit twist) and $\\phi$ is the angular deflection.
At rotational equilibrium ($\\tau_d = \\tau_r$):
$$N I A B = k\\phi \\implies I = \\left(\\frac{k}{NAB}\\right)\\phi = G_c \\phi \\implies \\phi = \\left(\\frac{NAB}{k}\\right)I$$
Thus, $\\phi \\propto I$, providing a **uniform linear scale**.

---

**2. Current Sensitivity ($I_s$) and Voltage Sensitivity ($V_s$):**
- **Current Sensitivity ($I_s$):** Deflection produced per unit current:
  $$I_s = \\frac{\\phi}{I} = \\frac{N A B}{k} \\quad (\\text{rad A}^{-1})$$
- **Voltage Sensitivity ($V_s$):** Deflection produced per unit potential difference $V = I R_G$ across the coil:
  $$V_s = \\frac{\\phi}{V} = \\frac{\\phi}{I R_G} = \\frac{N A B}{k R_G} = \\frac{I_s}{R_G} \\quad (\\text{rad V}^{-1})$$

---

**3. Conversion of Galvanometer into an Ammeter (Range $0$ to $I$):**
A galvanometer of resistance $G$ and full-scale deflection current $I_g$ is converted into an ammeter by connecting a **small shunt resistance $S$ in parallel** with the coil. Since the potential difference across $G$ and $S$ is identical:
$$I_g G = (I - I_g)S \\implies S = \\frac{I_g G}{I - I_g}$$
The effective resistance of the ammeter is $R_A = \\frac{G S}{G + S} \\approx S$ (for an ideal ammeter, $R_A = 0$).

---

**4. Conversion of Galvanometer into a Voltmeter (Range $0$ to $V$):**
To measure potential differences up to $V$, a **high resistance $R$ is connected in series** with the galvanometer so that only $I_g$ flows at full-scale voltage $V$:
$$V = I_g(G + R) \\implies R = \\frac{V}{I_g} - G$$
The effective resistance of the voltmeter is $R_V = G + R$ (for an ideal voltmeter, $R_V = \\infty$).
[/DERIVATION]

[RESULT]
$$I_s = \\frac{\\phi}{I} = \\frac{NAB}{k}, \\quad V_s = \\frac{\\phi}{V} = \\frac{NAB}{k R_G}, \\quad S = \\frac{I_g G}{I - I_g} \\text{ (parallel)}, \\quad R = \\frac{V}{I_g} - G \\text{ (series)}$$
[/RESULT]

[TIP]
**Why Increasing $I_s$ Does Not Necessarily Increase $V_s$:** If we double the number of turns $N \\to 2N$ using the same wire gauge, the current sensitivity doubles ($I_s' = 2 I_s$), but the length and hence resistance of the coil also double ($R_G' = 2 R_G$). Consequently, the voltage sensitivity remains unchanged:
$$V_s' = \\frac{I_s'}{R_G'} = \\frac{2 I_s}{2 R_G} = V_s$$
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     2. SELECTED NCERT EXAMPLES (4 EXAMPLES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-4-ex-1',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'examples',
    title:
      'NCERT Example 4.1: Magnetic Levitation of a Current-Carrying Wire in Mid-Air',
    sourceBadge: 'NCERT Example 4.1',
    content: `[STATEMENT]
A straight wire of mass $200\\text{ g}$ and length $1.5\\text{ m}$ carries a current of $2\\text{ A}$. It is suspended in mid-air by a uniform horizontal magnetic field $\\vec{B}$. What is the magnitude of the magnetic field? (Take $g = 9.8\\text{ m s}^{-2}$).
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Mass of the wire, $m = 200\\text{ g} = 0.20\\text{ kg}$
- Length of the wire, $l = 1.5\\text{ m}$
- Electric current in the wire, $I = 2.0\\text{ A}$
- Acceleration due to gravity, $g = 9.8\\text{ m s}^{-2}$

**Step-by-Step Solution:**
1. **Condition for Mid-Air Equilibrium:**
   For the horizontal wire to remain suspended stationary in mid-air, the upward magnetic force $\\vec{F}_B = I(\\vec{l} \\times \\vec{B})$ must exactly balance the downward gravitational weight $m\\vec{g}$.
   Since $\\vec{B}$ is horizontal and perpendicular to the wire ($\\theta = 90^{\\circ}$):
   $$F_B = I l B \\sin 90^{\\circ} = I l B$$

2. **Equating Magnetic Force and Weight:**
   $$I l B = m g \\implies B = \\frac{m g}{I l}$$

3. **Numerical Substitution:**
   $$B = \\frac{0.20 \\times 9.8}{2.0 \\times 1.5} = \\frac{1.96}{3.0} \\approx 0.653\\text{ T}$$
[/DERIVATION]

[RESULT]
$$B = 0.65\\text{ T}$$
[/RESULT]

[TIP]
Notice that the mass per unit length $\\lambda = m/l$ directly determines the required field via $B = \\frac{\\lambda g}{I}$, making the calculation independent of the wire's total length if linear mass density $\\lambda$ is specified.
[/TIP]`,
  },

  {
    id: 'xii-4-ex-2',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'examples',
    title:
      'NCERT Example 4.3 — Radius and Frequency of Circular Motion of an Electron in a Uniform Magnetic Field',
    sourceBadge: 'NCERT Example 4.3',
    content: `[STATEMENT]
What is the radius of the path of an electron (mass $9 \\times 10^{-31}\\text{ kg}$ and charge $1.6 \\times 10^{-19}\\text{ C}$) moving at a speed of $3 \\times 10^7\\text{ m s}^{-1}$ in a magnetic field of $6 \\times 10^{-4}\\text{ T}$ perpendicular to it? What is its frequency? Calculate its energy in $\\text{keV}$. ($1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$).
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Mass of electron, $m = 9.0 \\times 10^{-31}\\text{ kg}$
- Magnitude of charge, $e = 1.6 \\times 10^{-19}\\text{ C}$
- Speed of electron, $v = 3.0 \\times 10^7\\text{ m s}^{-1}$
- Magnetic field, $B = 6.0 \\times 10^{-4}\\text{ T}$ ($\\theta = 90^{\\circ}$)

**Step 1: Radius of the Circular Path ($r$):**
$$r = \\frac{m v}{e B} = \\frac{(9.0 \\times 10^{-31}\\text{ kg})(3.0 \\times 10^7\\text{ m s}^{-1})}{(1.6 \\times 10^{-19}\\text{ C})(6.0 \\times 10^{-4}\\text{ T})}$$
$$r = \\frac{27 \\times 10^{-24}}{9.6 \\times 10^{-23}} = 0.28125\\text{ m} \\approx 28.1\\text{ cm}$$

**Step 2: Frequency of Circular Motion ($\\nu$):**
$$\\nu = \\frac{v}{2\\pi r} = \\frac{e B}{2\\pi m} = \\frac{(1.6 \\times 10^{-19})(6.0 \\times 10^{-4})}{2 \\times 3.1416 \\times (9.0 \\times 10^{-31})}$$
$$\\nu = \\frac{9.6 \\times 10^{-23}}{5.655 \\times 10^{-30}} \\approx 1.7 \\times 10^7\\text{ Hz} = 17\\text{ MHz}$$

**Step 3: Kinetic Energy ($K$) in $\\text{keV}$:**
$$K = \\frac{1}{2}m v^2 = \\frac{1}{2}(9.0 \\times 10^{-31}\\text{ kg})(3.0 \\times 10^7\\text{ m s}^{-1})^2 = 4.05 \\times 10^{-16}\\text{ J}$$
Converting Joules to electron-volts:
$$K = \\frac{4.05 \\times 10^{-16}\\text{ J}}{1.6 \\times 10^{-19}\\text{ J eV}^{-1}} = 2531.25\\text{ eV} \\approx 2.53\\text{ keV}$$
[/DERIVATION]

[RESULT]
$$r = 28.1\\text{ cm}, \\qquad \\nu = 17\\text{ MHz}, \\qquad K = 2.53\\text{ keV}$$
[/RESULT]`,
  },

  {
    id: 'xii-4-ex-3',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'examples',
    title:
      'NCERT Example 4.6: Magnetic Field at the Center of a Straight Wire and Semicircular Arc',
    sourceBadge: 'NCERT Example 4.6',
    content: `[STATEMENT]
A straight wire carrying a current of $12\\text{ A}$ is bent into a semicircular arc of radius $2.0\\text{ cm}$ flanked by two long straight collinear segments. Consider the magnetic field $\\vec{B}$ at the center $O$ of the arc.
(a) What is the magnetic field contribution due to the straight segments?
(b) In what way does the contribution to $\\vec{B}$ from the semicircle differ from that of a complete circular loop, and in what way does it resemble it?
(c) Would your answer be different if the wire were bent into a semicircular arc of the same radius but in the opposite way?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Current, $I = 12\\text{ A}$
- Radius of semicircular arc, $R = 2.0\\text{ cm} = 0.02\\text{ m}$

**Part (a): Magnetic Field Due to the Two Straight Segments:**
For every current element $I\\,d\\vec{l}$ along either of the two collinear straight segments, the position vector $\\vec{r}$ to the center $O$ lies along the line of the wire itself ($d\\vec{l} \\parallel \\vec{r}$ or antiparallel, so $\\theta = 0^{\\circ}$ or $180^{\\circ}$).
Therefore, $d\\vec{l} \\times \\vec{r} = \\vec{0}$, and the magnetic field due to both straight segments at $O$ is:
$$\\vec{B}_{\\text{straight}} = \\vec{0}$$

**Part (b): Magnetic Field Due to the Semicircular Arc:**
For each element $I\\,d\\vec{l}$ on the semicircular arc, $d\\vec{l} \\perp \\vec{r}$ ($\\theta = 90^{\\circ}$). Hence its magnitude is exactly **half** that of a full circular loop of radius $R$, while its direction (perpendicular to the plane of the arc) is the **same**:
$$B_{\\text{semi}} = \\frac{1}{2}\\left(\\frac{\\mu_0 I}{2R}\\right) = \\frac{\\mu_0 I}{4R}$$
Substituting the given values:
$$B_{\\text{semi}} = \\frac{(4\\pi \\times 10^{-7}\\text{ T m A}^{-1})(12\\text{ A})}{4 \\times 0.02\\text{ m}} = \\frac{4 \\times 3.1416 \\times 10^{-7} \\times 12}{0.08} \\approx 1.88 \\times 10^{-4}\\text{ T} \\approx 1.9 \\times 10^{-4}\\text{ T}$$
By the right-hand rule, if the arc curves clockwise above $O$, $\\vec{B}$ points **into the page ($\\otimes$)**.

**Part (c): Semicircular Arc Bent in the Opposite Way:**
If the wire is bent into an inverted semicircle of the same radius $R = 2.0\\text{ cm}$, the **magnitude** of $\\vec{B}$ remains unchanged ($1.9 \\times 10^{-4}\\text{ T}$), but the **sense of circulation** around the new center reverses (counterclockwise), so $\\vec{B}$ points **out of the page ($\\odot$)**.
[/DERIVATION]

[RESULT]
$$\\text{(a) } B_{\\text{straight}} = 0, \\quad \\text{(b) } B = 1.9 \\times 10^{-4}\\text{ T (into page } \\otimes\\text{)}, \\quad \\text{(c) } B = 1.9 \\times 10^{-4}\\text{ T (out of page } \\odot\\text{)}$$
[/RESULT]

[TIP]
**General Arc Formula:** A circular arc of radius $R$ subtending an angle $\\alpha$ (in radians) at its center $O$ produces a magnetic field:
$$B_{\\text{arc}} = \\frac{\\mu_0 I}{2R}\\left(\\frac{\\alpha}{2\\pi}\\right) = \\frac{\\mu_0 I \\alpha}{4\\pi R}$$
For a semicircle, $\\alpha = \\pi \\implies B = \\frac{\\mu_0 I}{4R}$.
[/TIP]`,
  },

  {
    id: 'xii-4-ex-4',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'examples',
    title:
      'NCERT Example 4.10: Magnetic Force per Unit Length on a Horizontal Current-Carrying Conductor',
    sourceBadge: 'NCERT Example 4.10',
    content: `[STATEMENT]
A uniform horizontal external magnetic field at a certain place has a magnitude of $3.0 \\times 10^{-5}\\text{ T}$ and is directed from south to north. A very long straight conductor is carrying a steady current of $1\\text{ A}$. What is the force per unit length on it when it is placed on a horizontal table and the direction of the current is (a) East to West; (b) South to North?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Uniform horizontal external magnetic field, $B = 3.0 \\times 10^{-5}\\text{ T}$ (directed South $\\to$ North)
- Current in the long horizontal conductor, $I = 1.0\\text{ A}$

**Formula:**
The magnetic force on a length $l$ of conductor is $\\vec{F} = I(\\vec{l} \\times \\vec{B})$, so the force per unit length is:
$$f = \\frac{F}{l} = I B \\sin\\theta$$
where $\\theta$ is the angle between the current direction $\\vec{l}$ and the South-to-North uniform horizontal external magnetic field $\\vec{B}$.

**Part (a): Current from East to West:**
Here the current $\\vec{l}$ (East $\\to$ West) is perpendicular to $\\vec{B}$ (South $\\to$ North), so $\\theta = 90^{\\circ}$:
$$f = I B \\sin 90^{\\circ} = (1.0\\text{ A})(3.0 \\times 10^{-5}\\text{ T})(1) = 3.0 \\times 10^{-5}\\text{ N m}^{-1}$$
By the right-hand rule ($\\vec{l}_{\\text{West}} \\times \\vec{B}_{\\text{North}}$), the force is directed **vertically downwards** into the table.

**Part (b): Current from South to North:**
Here the current $\\vec{l}$ (South $\\to$ North) is parallel to $\\vec{B}$ (South $\\to$ North), so $\\theta = 0^{\\circ}$:
$$f = I B \\sin 0^{\\circ} = 0\\text{ N m}^{-1}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } f = 3.0 \\times 10^{-5}\\text{ N m}^{-1}\\text{ (vertically downwards)}, \\qquad \\text{(b) } f = 0$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-4-exc-1',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'exercises',
    title:
      'NCERT Exercise 4.4: Magnetic Field Midway Between Two Parallel Overhead Transmission Wires',
    sourceBadge: 'NCERT Exercise 4.4',
    content: `[STATEMENT]
Two long and parallel straight wires A and B carrying currents of $8.0\\text{ A}$ and $5.0\\text{ A}$ in the same direction are separated by a distance of $4.0\\text{ cm}$. Estimate the force on a $10\\text{ cm}$ section of wire A. Also, for two parallel overhead power lines carrying $90\\text{ A}$ in opposite directions (East to West and West to East) separated by $4.0\\text{ m}$, determine the magnitude and direction of $\\vec{B}$ midway between them.
[/STATEMENT]

[DERIVATION]
**Part I: Force on a $10\\text{ cm}$ Section of Wire A ($I_A = 8.0\\text{ A}$, $I_B = 5.0\\text{ A}$, $d = 4.0\\text{ cm} = 0.04\\text{ m}$, $l = 0.10\\text{ m}$):**
$$F = \\frac{\\mu_0 I_A I_B l}{2\\pi d} = \\frac{(4\\pi \\times 10^{-7}) \\times 8.0 \\times 5.0 \\times 0.10}{2\\pi \\times 0.04} = \\frac{2 \\times 10^{-7} \\times 4.0}{0.04} = 2.0 \\times 10^{-5}\\text{ N}$$
Since the currents are in the same direction, the force is **attractive** (normal to wire A, towards wire B).

---

**Part II: Magnetic Field Midway Between Two Antiparallel Overhead Lines ($I_1 = I_2 = 90\\text{ A}$, $2r = 4.0\\text{ m} \\implies r = 2.0\\text{ m}$):**
1. **Individual Field Magnitudes at the Midpoint ($r = 2.0\\text{ m}$ from each wire):**
   $$B_1 = B_2 = \\frac{\\mu_0 I}{2\\pi r} = \\frac{2 \\times 10^{-7} \\times 90}{2.0} = 9.0 \\times 10^{-6}\\text{ T}$$

2. **Superposition of $\\vec{B}_1$ and $\\vec{B}_2$:**
   Because the two parallel wires carry currents in **opposite** directions, at any point in the region **between** the two wires, the right-hand thumb rule gives $\\vec{B}_1$ and $\\vec{B}_2$ in the **same vertical direction** (both downward / southward depending on wire orientation):
   $$B_{\\text{mid}} = B_1 + B_2 = 9.0 \\times 10^{-6} + 9.0 \\times 10^{-6} = 1.8 \\times 10^{-5}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$F_A = 2.0 \\times 10^{-5}\\text{ N (attractive)}, \\qquad B_{\\text{mid}} = 1.8 \\times 10^{-5}\\text{ T}$$
[/RESULT]

[TIP]
**Midpoint Rule for Two Parallel Wires:**
- If currents flow in the **same direction**, their magnetic fields **subtract** between the wires ($B_{\\text{mid}} = |B_1 - B_2|$).
- If currents flow in **opposite directions**, their magnetic fields **add** between the wires ($B_{\\text{mid}} = B_1 + B_2$).
[/TIP]`,
  },

  {
    id: 'xii-4-exc-2',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'exercises',
    title:
      'NCERT Exercise 4.8: Magnetic Field Inside a Multi-Layer Closely Wound Solenoid',
    sourceBadge: 'NCERT Exercise 4.8',
    content: `[STATEMENT]
A closely wound solenoid $80\\text{ cm}$ long has $5$ layers of windings of $400$ turns each. The diameter of the solenoid is $1.8\\text{ cm}$. If the current carried is $8.0\\text{ A}$, estimate the magnitude of $\\vec{B}$ inside the solenoid near its centre.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Length of the solenoid, $L = 80\\text{ cm} = 0.80\\text{ m}$
- Number of layers, $k = 5$
- Number of turns per layer, $N_0 = 400$
- Total number of turns, $N = 5 \\times 400 = 2000\\text{ turns}$
- Diameter of solenoid, $D = 1.8\\text{ cm} = 0.018\\text{ m}$ (since $L \\gg D$, the long-solenoid approximation is valid)
- Current, $I = 8.0\\text{ A}$

**Step 1: Number of Turns per Unit Length ($n$):**
$$n = \\frac{N}{L} = \\frac{2000}{0.80\\text{ m}} = 2500\\text{ turns m}^{-1}$$

**Step 2: Magnetic Field Inside Near the Centre ($B$):**
$$B = \\mu_0 n I = (4\\pi \\times 10^{-7}\\text{ T m A}^{-1})(2500\\text{ m}^{-1})(8.0\\text{ A})$$
$$B = 4 \\times 3.1416 \\times 10^{-7} \\times 20000 = 8\\pi \\times 10^{-3}\\text{ T} \\approx 2.51 \\times 10^{-2}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$B = 2.51 \\times 10^{-2}\\text{ T} \\quad (\\text{along the axis of the solenoid})$$
[/RESULT]`,
  },

  {
    id: 'xii-4-exc-3',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'exercises',
    title:
      'NCERT Exercise 4.9: Deflecting Torque on a Square Current Coil in a Uniform Magnetic Field',
    sourceBadge: 'NCERT Exercise 4.9',
    content: `[STATEMENT]
A square coil of side $10\\text{ cm}$ consists of $20$ turns and carries a current of $12\\text{ A}$. The coil is suspended vertically and the normal to the plane of the coil makes an angle of $30^{\\circ}$ with the direction of a uniform horizontal magnetic field of magnitude $0.80\\text{ T}$. What is the magnitude of torque experienced by the coil?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Side of the square coil, $a = 10\\text{ cm} = 0.10\\text{ m}$
- Area of the coil, $A = a^2 = (0.10\\text{ m})^2 = 1.0 \\times 10^{-2}\\text{ m}^2$
- Number of turns, $N = 20$
- Current in the coil, $I = 12\\text{ A}$
- Uniform magnetic field, $B = 0.80\\text{ T}$
- Angle between normal $\\hat{n}$ and $\\vec{B}$, $\\theta = 30^{\\circ}$

**Step-by-Step Calculation:**
The magnitude of the torque experienced by the current loop is:
$$\\tau = N I A B \\sin\\theta$$
Substituting the given values:
$$\\tau = 20 \\times 12\\text{ A} \\times (1.0 \\times 10^{-2}\\text{ m}^2) \\times 0.80\\text{ T} \\times \\sin 30^{\\circ}$$
$$\\tau = 240 \\times 0.01 \\times 0.80 \\times 0.5 = 0.96\\text{ N m}$$
[/DERIVATION]

[RESULT]
$$\\tau = 0.96\\text{ N m}$$
[/RESULT]`,
  },

  {
    id: 'xii-4-exc-4',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'exercises',
    title:
      'NCERT Exercise 4.12 / 4.13: Circular Coil Counter-Torque & Galvanometer Conversion to Voltmeter and Ammeter',
    sourceBadge: 'NCERT Exercise 4.12 & 4.13',
    content: `[STATEMENT]
**(A) Exercise 4.13:** A circular coil of $30$ turns and radius $8.0\\text{ cm}$ carrying a current of $6.0\\text{ A}$ is suspended vertically in a uniform horizontal magnetic field of magnitude $1.0\\text{ T}$. The field lines make an angle of $60^{\\circ}$ with the normal to the coil.
(a) Calculate the magnitude of the counter-torque that must be applied to prevent the coil from turning.
(b) Would your answer change if the circular coil were replaced by a planar coil of some irregular shape that encloses the same area?

**(B) Galvanometer Conversion Problem:** A galvanometer coil has a resistance $G = 12\\text{ }\\Omega$ and the metre shows full-scale deflection for a current $I_g = 3.0\\text{ mA}$. How will you convert the metre into (i) a voltmeter of range $0$ to $18\\text{ V}$, and (ii) an ammeter of range $0$ to $6.0\\text{ A}$?
[/STATEMENT]

[DERIVATION]
**Part (A): Circular Coil Counter-Torque ($N = 30$, $r = 0.08\\text{ m}$, $I = 6.0\\text{ A}$, $B = 1.0\\text{ T}$, $\\theta = 60^{\\circ}$):**
1. **Area of the Circular Coil ($A$):**
   $$A = \\pi r^2 = 3.1416 \\times (0.08\\text{ m})^2 = 2.011 \\times 10^{-2}\\text{ m}^2$$

2. **Magnitude of Counter-Torque ($\\tau$):**
   $$\\tau = N I A B \\sin\\theta = 30 \\times 6.0 \\times (2.011 \\times 10^{-2}) \\times 1.0 \\times \\sin 60^{\\circ}$$
   $$\\tau = 180 \\times 0.02011 \\times 0.8660 \\approx 3.133\\text{ N m}$$

3. **Effect of Coil Shape:**
   **No**, the answer would **not change** because $\\tau = N I A B \\sin\\theta$ depends only on the enclosed planar area $A$, not on the geometric shape of the loop.

---

**Part (B): Galvanometer Conversion ($G = 12\\text{ }\\Omega$, $I_g = 3.0\\text{ mA} = 3.0 \\times 10^{-3}\\text{ A}$):**
1. **(i) Conversion into a $0\\text{–}18\\text{ V}$ Voltmeter:**
   Connect a high resistance $R$ in **series** with the galvanometer:
   $$R = \\frac{V}{I_g} - G = \\frac{18\\text{ V}}{3.0 \\times 10^{-3}\\text{ A}} - 12\\text{ }\\Omega = 6000\\text{ }\\Omega - 12\\text{ }\\Omega = 5988\\text{ }\\Omega$$

2. **(ii) Conversion into a $0\\text{–}6.0\\text{ A}$ Ammeter:**
   Connect a low shunt resistance $S$ in **parallel** with the galvanometer:
   $$S = \\frac{I_g G}{I - I_g} = \\frac{(3.0 \\times 10^{-3}\\text{ A})(12\\text{ }\\Omega)}{6.0\\text{ A} - 0.003\\text{ A}} = \\frac{0.036}{5.997} \\approx 6.0 \\times 10^{-3}\\text{ }\\Omega = 6.0\\text{ m}\\Omega$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } \\tau = 3.13\\text{ N m (independent of shape)}; \\qquad \\text{(B) } R = 5988\\text{ }\\Omega\\text{ (series)}, \\quad S = 6.0\\text{ m}\\Omega\\text{ (parallel)}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     4. REFERENCE & COMPETITIVE EDGE (2 PROBLEMS: HALLIDAY & SERWAY)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-4-comp-1',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'competitive',
    title:
      'Net Magnetic Force on a Rectangular Current Loop Near a Long Straight Wire',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    content: `[STATEMENT]
A long, straight wire carries a steady current $I_1$. A rectangular loop of width $a$ and vertical length $b$, carrying a clockwise current $I_2$, is placed coplanar with the straight wire such that its nearer vertical side of length $b$ is parallel to the straight wire at a perpendicular distance $d$ (where the current $I_2$ in the nearer arm flows in the **same** direction as $I_1$). Derive an expression for the **net magnetic force** $\\vec{F}_{\\text{net}}$ and **net torque** $\\vec{\\tau}$ acting on the rectangular loop.
[/STATEMENT]

[DERIVATION]
Let the long straight wire lie along the $y$-axis carrying current $I_1$ along $+\\hat{j}$, and let the rectangular loop occupy $x \\in [d, d+a]$ and $y \\in [0, b]$ in the $xy$-plane.

1. **Non-Uniform Magnetic Field of the Straight Wire:**
   At any distance $x$ from the straight wire, the magnetic field due to $I_1$ is directed into the page ($-\\hat{k}$):
   $$\\vec{B}_1(x) = -\\frac{\\mu_0 I_1}{2\\pi x}\\,\\hat{k}$$

2. **Cancellation of Forces on the Top and Bottom Horizontal Sides (Length $a$):**
   - The top horizontal arm ($y = b$, current $+\\hat{i}$) and bottom horizontal arm ($y = 0$, current $-\\hat{i}$) experience equal and opposite vertical magnetic forces at every corresponding coordinate $x$:
     $$F_{\\text{top}} = F_{\\text{bottom}} = \\int_d^{d+a} I_2 \\frac{\\mu_0 I_1}{2\\pi x}\\,dx = \\frac{\\mu_0 I_1 I_2}{2\\pi} \\ln\\left(\\frac{d+a}{d}\\right)$$
   - Since $\\vec{F}_{\\text{top}} = +\\vec{F}_y$ and $\\vec{F}_{\\text{bottom}} = -\\vec{F}_y$ are collinear along the vertical symmetry axis of each dx element, they cancel completely:
     $$\\vec{F}_{\\text{top}} + \\vec{F}_{\\text{bottom}} = \\vec{0}$$

3. **Forces on the Near and Far Vertical Sides (Length $b$):**
   - **Near side at $x = d$:** Carries current $I_2$ parallel to $I_1$, so it is **attracted** towards the straight wire ($-\\hat{i}$):
     $$\\vec{F}_{\\text{near}} = -\\frac{\\mu_0 I_1 I_2 b}{2\\pi d}\\,\\hat{i}$$
   - **Far side at $x = d + a$:** Carries current $I_2$ antiparallel to $I_1$, so it is **repelled** away from the straight wire ($+\\hat{i}$):
     $$\\vec{F}_{\\text{far}} = +\\frac{\\mu_0 I_1 I_2 b}{2\\pi(d + a)}\\,\\hat{i}$$

4. **Net Magnetic Force on the Loop ($\\vec{F}_{\\text{net}}$):**
   Since $d < d + a$, $F_{\\text{near}} > F_{\\text{far}}$, resulting in a net **attractive** force towards the wire:
   $$\\vec{F}_{\\text{net}} = \\vec{F}_{\\text{near}} + \\vec{F}_{\\text{far}} = -\\frac{\\mu_0 I_1 I_2 b}{2\\pi}\\left(\\frac{1}{d} - \\frac{1}{d+a}\\right)\\hat{i} = -\\frac{\\mu_0 I_1 I_2 a b}{2\\pi d(d+a)}\\,\\hat{i}$$
   Since all four forces lie strictly in the $xy$-plane and are symmetric about $y = b/2$, the net torque about the center of mass is $\\vec{\\tau} = \\vec{0}$.
[/DERIVATION]

[RESULT]
$$F_{\\text{net}} = \\frac{\\mu_0 I_1 I_2 b}{2\\pi}\\left(\\frac{1}{d} - \\frac{1}{d+a}\\right) = \\frac{\\mu_0 I_1 I_2 a b}{2\\pi d(d+a)} \\quad (\\text{towards the wire}), \\qquad \\vec{\\tau} = \\vec{0}$$
[/RESULT]

[TIP]
**Non-Uniform vs. Uniform Magnetic Field:** Unlike in a uniform magnetic field where $\\vec{F}_{\\text{net}} = \\vec{0}$, in a **non-uniform** magnetic field $\\vec{B}(x)$, a magnetic dipole or current loop experiences a net translational force $\\vec{F} = \\nabla(\\vec{m}\\cdot\\vec{B})$. Check that in the far-field limit $d \\gg a$, $F_{\\text{net}} \\approx \\frac{\\mu_0 I_1 m}{2\\pi d^2}$ where $m = I_2 a b$.
[/TIP]`,
  },

  {
    id: 'xii-4-comp-2',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'competitive',
    title:
      'Magnetic Field at the Center of a Regular n-Sided Polygon and Square Current Loop',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    content: `[STATEMENT]
A steady current $I$ flows through a wire bent into the shape of (a) a **square loop** of side $a$, and more generally (b) a **regular $n$-sided polygon** inscribed in a circle of radius $R$. Using the Biot–Savart law for a finite straight current segment, derive the magnetic field $B$ at the geometric center $O$ and verify that as $n \\to \\infty$, the expression reduces to that of a circular loop $B = \\frac{\\mu_0 I}{2R}$.
[/STATEMENT]

[DERIVATION]
**Step 1: Magnetic Field Due to a Finite Straight Wire Segment of Length $a$:**
 By integrating the Biot–Savart law $dB = \\frac{\\mu_0 I\\,dl\\sin\\theta}{4\\pi r^2}$ along a finite straight segment at perpendicular distance $d_{\\perp}$ from point $O$, where the ends subtend angles $\\alpha_1$ and $\\alpha_2$ with the perpendicular bisector:
$$B_{\\text{segment}} = \\frac{\\mu_0 I}{4\\pi d_{\\perp}}(\\sin\\alpha_1 + \\sin\\alpha_2)$$

**Step 2: Application to a Square Loop of Side $a$:**
A square of side $a$ consists of $4$ identical straight segments. For each side:
- Perpendicular distance from center $O$ to the side is $d_{\\perp} = \\frac{a}{2}$.
- Both ends subtend angles $\\alpha_1 = \\alpha_2 = 45^{\\circ} = \\frac{\\pi}{4}$ with the perpendicular bisector.
By the right-hand rule, all $4$ sides produce magnetic fields in the **same direction** perpendicular to the square:
$$B_{\\text{square}} = 4 \\times \\frac{\\mu_0 I}{4\\pi(a/2)}\\left(\\sin 45^{\\circ} + \\sin 45^{\\circ}\\right) = \\frac{2\\mu_0 I}{\\pi a}\\left(\\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}\\right) = \\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}$$

**Step 3: Generalization to a Regular $n$-Sided Polygon (Circumradius $R$):**
Each of the $n$ sides subtends a total central angle $\\frac{2\\pi}{n}$ at $O$, so $\\alpha_1 = \\alpha_2 = \\frac{\\pi}{n}$, and the apothem (perpendicular distance from $O$ to each side) is $d_{\\perp} = R\\cos\\left(\\frac{\\pi}{n}\\right)$:
$$B_n = n \\times \\frac{\\mu_0 I}{4\\pi R\\cos(\\pi/n)}\\left(2\\sin\\frac{\\pi}{n}\\right) = \\frac{\\mu_0 n I}{2\\pi R}\\tan\\left(\\frac{\\pi}{n}\\right)$$

**Step 4: Circular Limit ($n \\to \\infty$):**
As $n \\to \\infty$, let $u = \\frac{\\pi}{n} \\to 0$. Using $\\lim_{u \\to 0} \\frac{\\tan u}{u} = 1$:
$$\\lim_{n \\to \\infty} B_n = \\frac{\\mu_0 I}{2R} \\lim_{n \\to \\infty} \\frac{\\tan(\\pi/n)}{\\pi/n} = \\frac{\\mu_0 I}{2R}$$
which is the exact magnetic field at the center of a circular loop of radius $R$.
[/DERIVATION]

[RESULT]
$$B_{\\text{square}} = \\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}, \\qquad B_{n\\text{-gon}} = \\frac{\\mu_0 n I}{2\\pi R}\\tan\\left(\\frac{\\pi}{n}\\right) \\xrightarrow{n \\to \\infty} \\frac{\\mu_0 I}{2R}$$
[/RESULT]

[TIP]
**Equilateral Triangle ($n = 3$) of Side $a$:** For an equilateral triangle of side $a$, $d_{\\perp} = \\frac{a}{2\\sqrt{3}}$ and $\\alpha_1 = \\alpha_2 = 60^{\\circ}$, giving:
$$B_{\\text{triangle}} = 3 \\times \\frac{\\mu_0 I}{4\\pi(a / 2\\sqrt{3})}(2\\sin 60^{\\circ}) = \\frac{9\\mu_0 I}{2\\pi a}$$
[/TIP]`,
  },
];
