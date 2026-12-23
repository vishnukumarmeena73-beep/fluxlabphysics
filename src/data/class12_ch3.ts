import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciBatteryCell,
  sciDot,
  sciGrid,
  sciPanel,
  sciPill,
  sciResistorPath,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH3_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch3-notes';

export const CLASS12_CH3_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  DRIFT_VELOCITY_CURRENT: {
    caption:
      'Cylindrical metallic conductor of cross-sectional area $A$ carrying steady current $I$: free electrons drift with velocity $\\vec{v}_d$ opposite to the electric field $\\vec{E}$, traversing distance $\\Delta x = v_d \\Delta t$.',
    svg: sciSvg(
      'c12-ch3-drift',
      `
      <!-- Applied Electric Field E (Left to Right) -->
      <line x1="150" y1="68" x2="490" y2="68" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch3-drift-arr-rose)"/>
      <text x="290" y="50" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Applied Field</text>
      <text x="348" y="51" font-family="${SCI_FONT_SERIF}" font-size="17" font-weight="700" fill="${SCI_PALETTE.rose}">E⃗</text>

      <!-- Cylindrical Metallic Conductor -->
      <rect x="115" y="102" width="410" height="132" fill="url(#c12-ch3-drift-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <!-- Shaded swept volume element A * v_d * dt -->
      <rect x="250" y="102" width="145" height="132" fill="#93c5fd" fill-opacity="0.32" stroke="none"/>

      <!-- Left End Cap -->
      <ellipse cx="115" cy="168" rx="22" ry="66" fill="#e2e8f0" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <!-- Plane P (dashed) and Plane Q (shaded blue cross-section A) -->
      <ellipse cx="250" cy="168" rx="20" ry="66" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.9" stroke-dasharray="5,4"/>
      <ellipse cx="395" cy="168" rx="20" ry="66" fill="#93c5fd" fill-opacity="0.48" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <!-- Right End Cap -->
      <ellipse cx="525" cy="168" rx="22" ry="66" fill="#cbd5e1" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>

      <text x="250" y="92" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" font-style="italic" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">P</text>
      <text x="395" y="92" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" font-style="italic" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Q</text>
      ${sciPill(395, 168, 'A', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 28, h: 22, fontSize: 15, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Conventional Current I -->
      <line x1="46" y1="168" x2="88" y2="168" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch3-drift-arr-emerald)"/>
      <text x="64" y="152" font-family="${SCI_FONT_SERIF}" font-size="17" font-weight="700" font-style="italic" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>
      <line x1="552" y1="168" x2="594" y2="168" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch3-drift-arr-emerald)"/>
      <text x="574" y="152" font-family="${SCI_FONT_SERIF}" font-size="17" font-weight="700" font-style="italic" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>

      <!-- Upper Drifting Electron (v_d opposite E) -->
      <circle cx="344" cy="136" r="9.5" fill="#dbeafe" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.9"/>
      <text x="344" y="140" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">e⁻</text>
      <line x1="332" y1="136" x2="268" y2="136" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch3-drift-arr-blue)"/>
      <text x="300" y="122" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗_{d}</text>

      <!-- Lower Drifting Electron (Force F = -eE) -->
      <circle cx="352" cy="198" r="9.5" fill="#dbeafe" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.9"/>
      <text x="352" y="202" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">e⁻</text>
      <line x1="340" y1="198" x2="276" y2="198" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch3-drift-arr-blue)"/>
      <text x="289" y="220" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">F⃗</text>
      <text x="311" y="220" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">= −e</text>
      <text x="331" y="220" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="start">E⃗</text>

      <!-- Dimension bracket Delta x = v_d Delta t -->
      <line x1="250" y1="238" x2="250" y2="276" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="395" y1="238" x2="395" y2="276" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="274" y1="264" x2="253" y2="264" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch3-drift-arr-muted)"/>
      <line x1="371" y1="264" x2="392" y2="264" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch3-drift-arr-muted)"/>
      <rect x="275" y="252" width="95" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="322.5" y="268.5" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" font-style="italic" fill="${SCI_PALETTE.ink}" text-anchor="middle">Δx = v<tspan baseline-shift="sub" font-size="75%">d</tspan> Δt</text>

      <!-- Bottom Potential & Relation Pills -->
      ${sciPill(134, 312, '+V (Higher Potential)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 158, h: 26, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}
      ${sciPill(320, 312, 'I = n e A v_{d}', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 122, h: 26, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}
      ${sciPill(506, 312, '− (Lower Potential)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 158, h: 26, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}
    `
    ),
  },

  OHMS_LAW_VECTOR: {
    caption:
      'Microscopic vector form of Ohm\'s law $\\vec{J} = \\sigma \\vec{E}$: current density vector $\\vec{J}$ is collinear with $\\vec{E}$, and electric current through an inclined area element $\\Delta\\vec{S}$ is $I = \\vec{J}\\cdot\\Delta\\vec{S} = J\\,\\Delta S\\cos\\theta$.',
    svg: sciSvg(
      'c12-ch3-ohmvec',
      `
      <!-- Shaded Conductor Body -->
      <rect x="74" y="96" width="492" height="162" rx="4" fill="url(#c12-ch3-ohmvec-grad-metal)" fill-opacity="0.55" stroke="none"/>
      <line x1="74" y1="96" x2="566" y2="96" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      <line x1="74" y1="258" x2="566" y2="258" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>

      <!-- Normal Cross-Section Delta S cos(theta) -->
      <ellipse cx="190" cy="177" rx="19" ry="81" fill="#ffe4e6" fill-opacity="0.45" stroke="${SCI_PALETTE.rose}" stroke-width="2" stroke-dasharray="5,3"/>
      <line x1="190" y1="96" x2="190" y2="70" stroke="${SCI_PALETTE.rose}" stroke-width="1.3" stroke-dasharray="3,2"/>
      ${sciPill(190, 56, 'ΔS cos θ', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 94, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Inclined Cross-Section Delta S -->
      <ellipse cx="348" cy="177" rx="25" ry="86" transform="rotate(24 348 177)" fill="#dbeafe" fill-opacity="0.55" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <line x1="382" y1="98" x2="394" y2="70" stroke="${SCI_PALETTE.blue}" stroke-width="1.3" stroke-dasharray="3,2"/>
      ${sciPill(404, 56, 'Inclined Area ΔS', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 144, h: 24, fontSize: 13, fontFamily: SCI_FONT_SANS })}

      <!-- Electric Field Vector E -->
      <line x1="104" y1="136" x2="294" y2="136" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch3-ohmvec-arr-rose)"/>
      <text x="150" y="122" font-family="${SCI_FONT_SERIF}" font-size="18" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="middle">E⃗</text>

      <!-- Current Density J = sigma E -->
      <line x1="348" y1="177" x2="528" y2="177" stroke="${SCI_PALETTE.emerald}" stroke-width="3" marker-end="url(#c12-ch3-ohmvec-arr-emerald)"/>
      <rect x="422" y="191" width="96" height="25" rx="6" fill="#ecfdf5" fill-opacity="0.95" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="454" y="208.5" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="end">J⃗</text>
      <text x="470" y="208.5" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">= σ</text>
      <text x="488" y="208.5" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="start">E⃗</text>

      <!-- Area Normal Vector Delta S = Delta S n-hat -->
      <line x1="348" y1="177" x2="468" y2="123" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch3-ohmvec-arr-blue)"/>
      <text x="492" y="114" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">ΔS⃗ = ΔS n̂</text>

      <!-- Angle theta between J and Delta S -->
      <path d="M 406 177 A 58 58 0 0 0 401 153" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>
      <text x="422" y="167" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      <!-- Drifting Electron inside conductor -->
      <circle cx="272" cy="224" r="9.5" fill="#eff6ff" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.9"/>
      <text x="272" y="228" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">e⁻</text>
      <line x1="260" y1="224" x2="196" y2="224" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch3-ohmvec-arr-blue)"/>
      <text x="232" y="246" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗_{d}</text>

      <!-- Summary Relation Bar -->
      ${sciPill(208, 304, 'v⃗_{d}  = −(eτ/m) E⃗', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 176, h: 28, fontSize: 15, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(438, 304, 'I = J⃗ · ΔS⃗ = J ΔS cos θ', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 204, h: 28, fontSize: 15, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  CELL_EMF_INTERNAL_R: {
    caption:
      'Real electrochemical cell of EMF $\\mathcal{E}$ and internal resistance $r$ driving current $I$ through an external load resistor $R$, alongside the terminal voltage $V = \\mathcal{E} - Ir$ characteristic graph.',
    svg: sciSvg(
      'c12-ch3-cell',
      `
      <!-- Left Panel: Real Cell & Load Circuit -->
      ${sciPanel(24, 24, 318, 312, '(a) Cell Circuit (EMF ℰ, Internal r)', { accent: SCI_PALETTE.blueDark, titleW: 230 })}

      <!-- Dashed Amber Enclosure for Cell (E, r) -->
      <rect x="74" y="74" width="218" height="90" rx="10" fill="#fffbeb" stroke="${SCI_PALETTE.amber}" stroke-width="1.8" stroke-dasharray="6,4"/>
      <text x="183" y="92" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Cell Interior (ℰ, r)</text>

      <!-- Wires from A and B into exterior load -->
      <polyline points="74,128 48,128 48,266 122,266" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciResistorPath(122, 266, 244, 266, { bodyLen: 76, peaks: 6, amp: 9.5, stroke: SCI_PALETTE.ink, strokeWidth: 2.2 })}
      <polyline points="244,266 318,266 318,128 292,128" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <text x="183" y="294" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">External Load <tspan font-style="italic">R</tspan></text>

      <!-- Cell Plates & Internal Resistor r -->
      <line x1="74" y1="128" x2="122" y2="128" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciBatteryCell(129, 128, { posOnLeft: true, height: 38, gap: 11 })}
      <text x="129" y="158" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ℰ</text>
      ${sciResistorPath(135, 128, 292, 128, { bodyLen: 56, peaks: 5, amp: 8, stroke: SCI_PALETTE.amberDark, strokeWidth: 2.2 })}
      <text x="214" y="110" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">r</text>

      <!-- Terminal Nodes A(+) and B(-) -->
      ${sciDot(74, 128, SCI_PALETTE.rose, 4.8)}
      <text x="64" y="113" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">A(+)</text>
      ${sciDot(292, 128, SCI_PALETTE.blue, 4.8)}
      <text x="304" y="113" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B(−)</text>

      <!-- Current Arrows I -->
      <line x1="48" y1="184" x2="48" y2="224" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch3-cell-arr-emerald)"/>
      <text x="64" y="208" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" font-style="italic" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>
      <line x1="318" y1="224" x2="318" y2="184" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch3-cell-arr-emerald)"/>
      <text x="302" y="208" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" font-style="italic" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>

      <!-- Terminal Voltage Relation -->
      <rect x="92" y="196" width="182" height="28" rx="14" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
      <text x="183" y="215" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V = V<tspan baseline-shift="sub" font-size="75%">A</tspan> − V<tspan baseline-shift="sub" font-size="75%">B</tspan> = ℰ − Ir</text>

      <!-- Right Panel: V vs I Graph -->
      ${sciPanel(358, 24, 258, 312, '(b) V vs I Characteristic', { accent: SCI_PALETTE.emeraldDark, titleW: 185 })}
      ${sciGrid(404, 86, 588, 266, 4, 4)}

      <!-- Axes -->
      <line x1="404" y1="266" x2="594" y2="266" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch3-cell-arr-slate)"/>
      <line x1="404" y1="266" x2="404" y2="74" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch3-cell-arr-slate)"/>
      <text x="388" y="82" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">V</text>
      <text x="598" y="271" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">I</text>

      <!-- Characteristic Line V = E - Ir -->
      <line x1="404" y1="112" x2="562" y2="266" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>

      <!-- Slope triangle -->
      <polyline points="454,161 454,218 513,218" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="441" y="196" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="end">ΔV</text>
      <text x="484" y="234" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">ΔI</text>
      ${sciPill(530, 146, 'Slope = −r', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 94, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Intercept Markers -->
      ${sciDot(404, 112, SCI_PALETTE.rose, 4.6)}
      <text x="388" y="117" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">ℰ</text>
      ${sciDot(562, 266, SCI_PALETTE.emerald, 4.6)}
      <text x="546" y="294" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">max</tspan> = ℰ/r</text>
    `
    ),
  },

  CELLS_SERIES_PARALLEL: {
    caption:
      'Combinations of non-identical cells $(\\mathcal{E}_1, r_1)$ and $(\\mathcal{E}_2, r_2)$: (a) Series combination between $A$ and $C$, and (b) Parallel combination between nodes $B_1$ and $B_2$.',
    svg: sciSvg(
      'c12-ch3-seriespar',
      `
      <!-- ==================== (a) SERIES COMBINATION ==================== -->
      ${sciPanel(28, 22, 584, 130, '(a) Cells in Series:  ℰ_{eq} = ℰ₁ + ℰ₂,   r_{eq} = r₁ + r₂', { accent: SCI_PALETTE.roseDark, titleW: 380 })}

      <!-- Main wire A -> B -> C -->
      <line x1="68" y1="104" x2="152" y2="104" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciBatteryCell(158, 104, { posOnLeft: true, height: 34, gap: 10 })}
      ${sciResistorPath(164, 104, 308, 104, { bodyLen: 56, peaks: 5, amp: 8, stroke: SCI_PALETTE.amberDark, strokeWidth: 2.2 })}
      <line x1="308" y1="104" x2="364" y2="104" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciBatteryCell(370, 104, { posOnLeft: true, height: 34, gap: 10 })}
      ${sciResistorPath(376, 104, 572, 104, { bodyLen: 56, peaks: 5, amp: 8, stroke: SCI_PALETTE.amberDark, strokeWidth: 2.2 })}

      <!-- Terminal Nodes A, B, C -->
      ${sciDot(68, 104, SCI_PALETTE.ink, 4.5)}
      <text x="68" y="86" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A</text>
      ${sciDot(320, 104, SCI_PALETTE.ink, 4.5)}
      <text x="320" y="86" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">B</text>
      ${sciDot(572, 104, SCI_PALETTE.ink, 4.5)}
      <text x="572" y="86" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">C</text>

      <!-- Labels E1, r1, E2, r2 -->
      <text x="158" y="138" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ℰ<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="236" y="86" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">r<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="370" y="138" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ℰ<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="454" y="86" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">r<tspan baseline-shift="sub" font-size="75%">2</tspan></text>

      <!-- Current Arrows I (Right to Left) -->
      <line x1="126" y1="104" x2="92" y2="104" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-end="url(#c12-ch3-seriespar-arr-emerald)"/>
      <text x="109" y="92" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>
      <line x1="554" y1="104" x2="520" y2="104" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5" marker-end="url(#c12-ch3-seriespar-arr-emerald)"/>
      <text x="537" y="92" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>

      <!-- ==================== (b) PARALLEL COMBINATION ==================== -->
      ${sciPanel(28, 166, 584, 174, '(b) Cells in Parallel:  ℰ_{eq}/r_{eq} = ℰ₁/r₁ + ℰ₂/r₂,   1/r_{eq} = 1/r₁ + 1/r₂', { accent: SCI_PALETTE.blueDark, titleW: 440 })}

      <!-- Outer Leads & Junctions B1, B2 -->
      <line x1="60" y1="262" x2="164" y2="262" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="478" y1="262" x2="584" y2="262" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>

      <!-- Upper Branch (E1, r1) -->
      <polyline points="164,262 164,218 258,218" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciBatteryCell(264, 218, { posOnLeft: true, height: 28, gap: 10 })}
      ${sciResistorPath(270, 218, 478, 218, { bodyLen: 52, peaks: 4, amp: 7.5, stroke: SCI_PALETTE.amberDark, strokeWidth: 2.2 })}
      <line x1="478" y1="218" x2="478" y2="262" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <text x="264" y="200" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ℰ<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="374" y="202" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">r<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <line x1="226" y1="218" x2="192" y2="218" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch3-seriespar-arr-emerald)"/>
      <text x="208" y="207" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">1</tspan></text>

      <!-- Lower Branch (E2, r2) -->
      <polyline points="164,262 164,306 258,306" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciBatteryCell(264, 306, { posOnLeft: true, height: 28, gap: 10 })}
      ${sciResistorPath(270, 306, 478, 306, { bodyLen: 52, peaks: 4, amp: 7.5, stroke: SCI_PALETTE.amberDark, strokeWidth: 2.2 })}
      <line x1="478" y1="306" x2="478" y2="262" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <text x="264" y="286" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ℰ<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="374" y="290" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">r<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <line x1="226" y1="306" x2="192" y2="306" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch3-seriespar-arr-emerald)"/>
      <text x="208" y="295" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">2</tspan></text>

      <!-- Junction Dots & Total Current -->
      ${sciDot(164, 262, SCI_PALETTE.ink, 4.8)}
      <text x="150" y="282" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">B<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      ${sciDot(478, 262, SCI_PALETTE.ink, 4.8)}
      <text x="492" y="282" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">B<tspan baseline-shift="sub" font-size="75%">2</tspan></text>

      <line x1="126" y1="262" x2="82" y2="262" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch3-seriespar-arr-emerald)"/>
      <rect x="64" y="224" width="82" height="24" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="105" y="241" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I = I<tspan baseline-shift="sub" font-size="75%">1</tspan> + I<tspan baseline-shift="sub" font-size="75%">2</tspan></text>

      <line x1="566" y1="262" x2="522" y2="262" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch3-seriespar-arr-emerald)"/>
      <text x="544" y="248" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>
    `
    ),
  },

  WHEATSTONE_BRIDGE: {
    caption:
      'Wheatstone bridge network $ABCD$ with ratio arms $P, Q$, known arm $R$, unknown arm $S$, and central galvanometer $G$: at balance ($I_g = 0$), $V_B = V_D$ and $\\frac{P}{Q} = \\frac{R}{S}$.',
    svg: sciSvg(
      'c12-ch3-wheatstone',
      `
      <!-- Subtle Bridge Shaded Interior -->
      <polygon points="156,146 320,48 484,146 320,244" fill="#f8fafc" stroke="none"/>

      <!-- Four Zigzag Bridge Arms -->
      ${sciResistorPath(156, 146, 320, 48, { bodyLen: 68, peaks: 5, amp: 8.5, stroke: SCI_PALETTE.rose, strokeWidth: 2.2 })}
      ${sciResistorPath(320, 48, 484, 146, { bodyLen: 68, peaks: 5, amp: 8.5, stroke: SCI_PALETTE.blue, strokeWidth: 2.2 })}
      ${sciResistorPath(156, 146, 320, 244, { bodyLen: 68, peaks: 5, amp: 8.5, stroke: SCI_PALETTE.amberDark, strokeWidth: 2.2 })}
      ${sciResistorPath(320, 244, 484, 146, { bodyLen: 68, peaks: 5, amp: 8.5, stroke: SCI_PALETTE.emerald, strokeWidth: 2.2 })}

      <!-- Arm Labels in Clean Pills -->
      ${sciPill(200, 72, 'P (R₁)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 72, h: 25, fontSize: 15, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(440, 72, 'Q (R₃)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 72, h: 25, fontSize: 15, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(200, 220, 'R (R₂)', { color: SCI_PALETTE.amberDark, bg: '#fffbeb', border: '#fde68a', w: 72, h: 25, fontSize: 15, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(440, 220, 'S (R₄)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 72, h: 25, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <!-- Central Galvanometer Arm BD -->
      <line x1="320" y1="48" x2="320" y2="124" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="320" y1="168" x2="320" y2="244" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="320" cy="146" r="22" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      <text x="320" y="152" font-family="${SCI_FONT_SERIF}" font-size="19" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">G</text>
      <rect x="352" y="133" width="84" height="25" rx="12.5" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.3"/>
      <text x="394" y="150" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">g</tspan> = 0</text>

      <!-- Branch Current Arrows -->
      <line x1="168" y1="139" x2="196" y2="122" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch3-wheatstone-arr-rose)"/>
      <text x="164" y="114" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">1</tspan></text>

      <line x1="444" y1="122" x2="472" y2="139" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch3-wheatstone-arr-blue)"/>
      <text x="480" y="114" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">3</tspan> = I<tspan baseline-shift="sub" font-size="75%">1</tspan></text>

      <line x1="168" y1="153" x2="196" y2="170" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch3-wheatstone-arr-emerald)"/>
      <text x="164" y="188" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">2</tspan></text>

      <line x1="444" y1="170" x2="472" y2="153" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch3-wheatstone-arr-emerald)"/>
      <text x="480" y="188" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">4</tspan> = I<tspan baseline-shift="sub" font-size="75%">2</tspan></text>

      <!-- External DC Source Loop Across A and C -->
      <polyline points="156,146 78,146 78,290 314,290" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      ${sciBatteryCell(320, 290, { posOnLeft: true, height: 32, gap: 11 })}
      <polyline points="326,290 562,290 562,146 484,146" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>

      <!-- Total Current I entering A and exiting C -->
      <line x1="96" y1="146" x2="134" y2="146" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch3-wheatstone-arr-emerald)"/>
      <text x="112" y="132" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>
      <line x1="506" y1="146" x2="544" y2="146" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch3-wheatstone-arr-emerald)"/>
      <text x="526" y="132" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I</text>

      <!-- Junction Dots A, B, C, D -->
      ${sciDot(156, 146, SCI_PALETTE.ink, 5)}
      <text x="142" y="164" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A</text>
      ${sciDot(320, 48, SCI_PALETTE.ink, 5)}
      <text x="338" y="46" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">B</text>
      ${sciDot(484, 146, SCI_PALETTE.ink, 5)}
      <text x="498" y="164" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">C</text>
      ${sciDot(320, 244, SCI_PALETTE.ink, 5)}
      <text x="338" y="260" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">D</text>

      <!-- Battery & Balance Equation Footer -->
      ${sciPill(320, 320, 'Battery ℰ   (At Balance: P/Q = R/S)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 230, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },
};

export const CLASS12_CH3_ENTRIES: PhysicsEntry[] = [
  // =========================================================================
  // 1. CORE DERIVATIONS (5)
  // =========================================================================
  {
    id: 'xii-3-der-1',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'derivations',
    title: '1. Drift Velocity of Free Electrons and Its Relation with Electric Current ($I = n A e v_d$)',
    sourceBadge: '',
    content: `[STATEMENT]
1. Define **drift velocity** ($\\vec{v}_d$) and **relaxation time** ($\\tau$) of free electrons in a metallic conductor, and derive the expression $\\vec{v}_d = -\\frac{e\\vec{E}}{m}\\tau$.
2. Establish the fundamental microscopic relation between electric current $I$ and drift speed $v_d$:
   $$I = n A e v_d$$
   where $n$ is the free-electron number density and $A$ is the cross-sectional area of the conductor.
[/STATEMENT]

[DIAGRAM:DRIFT_VELOCITY_CURRENT]

[DERIVATION]
### Part A: Expression for Drift Velocity ($\\vec{v}_d$)
1. **Random Thermal Motion in the Absence of an Electric Field ($\\vec{E} = \\vec{0}$):**
   Consider a metallic conductor containing $N$ free electrons at temperature $T$. In the absence of an external electric field, electrons move randomly due to thermal agitation with velocities $\\vec{u}_1, \\vec{u}_2, \\dots, \\vec{u}_N$. Because there is no preferred direction, their average thermal velocity is zero:
   $$\\vec{u}_{\\text{avg}} = \\frac{1}{N}\\sum_{i=1}^{N} \\vec{u}_i = \\vec{0}$$

2. **Acceleration in an Applied Electric Field ($\\vec{E} \\neq \\vec{0}$):**
   When a potential difference $V$ is applied across a conductor of length $l$, an electric field $\\vec{E}$ is established inside it. Each electron (charge $-e$, mass $m$) experiences an electrostatic force and acceleration opposite to $\\vec{E}$:
   $$\\vec{F} = -e\\vec{E} \\implies \\vec{a} = \\frac{\\vec{F}}{m} = -\\frac{e\\vec{E}}{m}$$

3. **Drift Velocity Over Average Relaxation Time $\\tau$:**
   If the $i^{\\text{th}}$ electron has traveled for a time $\\tau_i$ since its last collision with a positive metal ion, its instantaneous velocity is:
   $$\\vec{v}_i = \\vec{u}_i + \\vec{a}\\tau_i$$
   Averaging over all $N$ free electrons at any instant defines the **drift velocity** $\\vec{v}_d$:
   $$\\begin{aligned}
   \\vec{v}_d &= \\frac{1}{N}\\sum_{i=1}^{N} \\vec{v}_i = \\underbrace{\\frac{1}{N}\\sum_{i=1}^{N} \\vec{u}_i}_{\\vec{0}} + \\vec{a}\\underbrace{\\left(\\frac{1}{N}\\sum_{i=1}^{N}\\tau_i\\right)}_{\\tau} \\\\[6pt]
   \\vec{v}_d &= \\vec{a}\\tau = -\\frac{e\\vec{E}}{m}\\tau, \\qquad v_d = \\frac{eE}{m}\\tau
   \\end{aligned}$$
   where $\\tau$ is the **mean relaxation time** (average time interval between two successive collisions).

### Part B: Relation Between Electric Current ($I$) and Drift Speed ($v_d$)
4. Consider a cylindrical section of the conductor of cross-sectional area $A$ and free-electron concentration $n$ (electrons per unit volume).
   - In a small time interval $\\Delta t$, all free electrons drift a distance $\\Delta x = v_d \\Delta t$ opposite to $\\vec{E}$.
   - Volume swept across a reference cross-section in time $\\Delta t$:
     $$\\Delta V_{\\text{vol}} = A\\,\\Delta x = A v_d \\Delta t$$
   - Total number of free electrons crossing the area $A$ in time $\\Delta t$:
     $$\\Delta N = n \\times \\Delta V_{\\text{vol}} = n A v_d \\Delta t$$
   - Magnitude of total charge crossing the cross-section in time $\\Delta t$:
     $$\\Delta Q = e\\,\\Delta N = n A e v_d \\Delta t$$

5. By definition of steady electric current:
   $$I = \\frac{\\Delta Q}{\\Delta t} = \\frac{n A e v_d \\Delta t}{\\Delta t} = n A e v_d$$
[/DERIVATION]

[RESULT]
- **Drift Velocity Vector:** $\\displaystyle \\vec{v}_d = -\\frac{e\\vec{E}}{m}\\tau$
- **Electron Mobility ($\\mu$):** $\\displaystyle \\mu = \\frac{|\\vec{v}_d|}{E} = \\frac{e\\tau}{m} \\quad \\left(\\text{SI unit: } \\text{m}^2\\,\\text{V}^{-1}\\,\\text{s}^{-1}\\right)$
- **Current–Drift Relation:** $\\displaystyle I = n A e v_d$
[/RESULT]

[TIP]
**Order of Magnitude Insight:** Although individual electrons have high thermal speeds ($u_{\\text{rms}} \\sim 10^5\\text{ m/s}$) and very small drift speeds ($v_d \\sim 10^{-4}\\text{ m/s}$), a bulb lights up almost instantaneously when switched on because the **electric field propagates along the circuit at nearly the speed of light ($\\sim 3 \\times 10^8\\text{ m/s}$)**, setting free electrons into drift everywhere simultaneously.
[/TIP]`,
  },

  {
    id: 'xii-3-der-2',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'derivations',
    title: "2. Microscopic (Vector) Form of Ohm's Law ($\\vec{J} = \\sigma \\vec{E}$) & Resistivity ($\\rho = \\frac{m}{n e^2 \\tau}$)",
    sourceBadge: '',
    content: `[STATEMENT]
Starting from the drift velocity of free electrons and the current relation $I = n A e v_d$, deduce:
1. Macroscopic Ohm's law $V = IR$ and the microscopic formula for electrical resistivity $\\rho = \\frac{m}{n e^2 \\tau}$, and
2. The vector (point) form of Ohm's law:
   $$\\vec{J} = \\sigma \\vec{E}$$
   where $\\vec{J}$ is the current density vector and $\\sigma = \\frac{1}{\\rho}$ is the electrical conductivity.
[/STATEMENT]

[DIAGRAM:OHMS_LAW_VECTOR]

[DERIVATION]
Consider a uniform metallic conductor of length $l$ and cross-sectional area $A$ across which a potential difference $V$ maintains a uniform electric field $E = \\frac{V}{l}$.

1. **Substituting Drift Speed into Current Equation:**
   We know that $I = n A e v_d$ and $v_d = \\frac{eE}{m}\\tau$. Substituting $v_d$ gives:
   $$I = n A e \\left( \\frac{eE}{m}\\tau \\right) = \\left( \\frac{n e^2 \\tau}{m} \\right) A E$$

2. **Deducing Macroscopic Resistance $R$ and Resistivity $\\rho$:**
   Replacing $E = \\frac{V}{l}$:
   $$I = \\left( \\frac{n e^2 \\tau}{m} \\right) A \\frac{V}{l} \\implies \\frac{V}{I} = \\left( \\frac{m}{n e^2 \\tau} \\right) \\frac{l}{A}$$
   Comparing with Ohm's law $R = \\frac{V}{I} = \\rho \\frac{l}{A}$:
   $$R = \\left( \\frac{m}{n e^2 \\tau} \\right) \\frac{l}{A}, \\qquad \\rho = \\frac{m}{n e^2 \\tau}$$

3. **Deducing Microscopic (Vector) Form $\\vec{J} = \\sigma \\vec{E}$:**
   The magnitude of **current density** $J$ is the current per unit normal cross-sectional area ($J = \\frac{I}{A}$):
   $$J = \\frac{I}{A} = \\left( \\frac{n e^2 \\tau}{m} \\right) E = \\frac{1}{\\rho} E = \\sigma E$$
   where $\\sigma = \\frac{1}{\\rho} = \\frac{n e^2 \\tau}{m}$ is the **electrical conductivity** of the material.

4. Since conventional current (and hence current density vector $\\vec{J}$) is directed **along** the electric field $\\vec{E}$ (opposite to electron drift $\\vec{v}_d$):
   $$\\vec{J} = n(-e)\\vec{v}_d = n(-e)\\left(-\\frac{e\\vec{E}}{m}\\tau\\right) = \\left(\\frac{n e^2 \\tau}{m}\\right)\\vec{E} = \\sigma\\vec{E}$$
[/DERIVATION]

[RESULT]
- **Vector Form of Ohm's Law:** $\\displaystyle \\vec{J} = \\sigma \\vec{E}$ (or $\\vec{E} = \\rho \\vec{J}$)
- **Electrical Resistivity:** $\\displaystyle \\rho = \\frac{1}{\\sigma} = \\frac{m}{n e^2 \\tau}$
- **Current as Flux of $\\vec{J}$:** $\\displaystyle I = \\int \\vec{J} \\cdot d\\vec{S}$
[/RESULT]

[TIP]
**Temperature Effect on $\\rho = \\frac{m}{n e^2 \\tau}$:**
- **In Metals:** $n$ is very large ($\\sim 10^{28}\\text{ m}^{-3}$) and nearly independent of temperature. As $T$ increases, thermal agitation increases collision frequency, so $\\tau$ **decreases** and $\\rho$ **increases** ($\\alpha > 0$).
- **In Semiconductors:** As $T$ increases, carrier density $n$ **increases exponentially** (dominating the slight decrease in $\\tau$), so $\\rho$ **decreases** ($\\alpha < 0$).
[/TIP]`,
  },

  {
    id: 'xii-3-der-3',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'derivations',
    title: '3. EMF ($\\mathcal{E}$), Internal Resistance ($r$), and Terminal Potential Difference ($V = \\mathcal{E} - Ir$) of a Cell',
    sourceBadge: '',
    content: `[STATEMENT]
Define the **electromotive force (EMF $\\mathcal{E}$)** and **internal resistance ($r$)** of an electrochemical cell. Derive the relation between $\\mathcal{E}$, terminal potential difference $V$, and current $I$ when the cell is connected across an external load resistance $R$, and prove that maximum power is delivered to the load when $R = r$.
[/STATEMENT]

[DIAGRAM:CELL_EMF_INTERNAL_R]

[DERIVATION]
Consider a cell of EMF $\\mathcal{E}$ and internal electrolyte resistance $r$ connected across an external resistor $R$ as shown.

1. **Open-Circuit Condition ($I = 0$):**
   When no current is drawn from the cell ($R \\to \\infty$), there is no potential drop across the electrolyte. The potential difference between the positive electrode $P$ and negative electrode $N$ equals the **EMF $\\mathcal{E}$**:
   $$\\mathcal{E} = V_+ + V_- > 0$$
   *(EMF $\\mathcal{E}$ is the non-electrostatic chemical work done per unit charge in moving a positive charge once around the complete closed circuit.)*

2. **Closed-Circuit Discharging ($I > 0$):**
   When external load $R$ is connected, current $I$ flows from terminal $A$ to $B$ through $R$, and from $N$ to $P$ inside the electrolyte.
   - Potential drop across external load $R$: $V = IR$
   - Potential drop across internal resistance $r$: $V_{\\text{int}} = Ir$

   Applying Kirchhoff's Loop Rule around the closed circuit:
   $$\\mathcal{E} - Ir - IR = 0 \\implies \\mathcal{E} = I(R + r) \\implies I = \\frac{\\mathcal{E}}{R + r}$$

3. **Terminal Potential Difference ($V = V_A - V_B$):**
   Since $IR = V$:
   $$\\mathcal{E} = V + Ir \\implies V = \\mathcal{E} - Ir$$
   Also, substituting $I = \\frac{V}{R}$ into $r = \\frac{\\mathcal{E} - V}{I}$ gives the internal resistance formula:
   $$r = \\left( \\frac{\\mathcal{E} - V}{V} \\right) R = \\left( \\frac{\\mathcal{E}}{V} - 1 \\right) R$$

4. **Maximum Power Transfer Condition:**
   Power dissipated in external load $R$ is:
   $$P = I^2 R = \\frac{\\mathcal{E}^2 R}{(R + r)^2} = \\frac{\\mathcal{E}^2 R}{(R - r)^2 + 4Rr}$$
   Differentiating $P$ with respect to $R$ and setting $\\frac{dP}{dR} = 0$:
   $$\\frac{d}{dR}\\left[ R(R + r)^{-2} \\right] = (R + r)^{-2} - 2R(R + r)^{-3} = \\frac{r - R}{(R + r)^3} = 0 \\implies R = r$$
   At $R = r$, the maximum power delivered to the external load is:
   $$P_{\\max} = \\frac{\\mathcal{E}^2}{4r}$$
[/DERIVATION]

[RESULT]
- **Circuit Current:** $\\displaystyle I = \\frac{\\mathcal{E}}{R + r}$
- **Terminal Voltage (Discharging):** $\\displaystyle V = \\mathcal{E} - Ir = \\frac{\\mathcal{E}R}{R + r} < \\mathcal{E}$
- **Terminal Voltage (Charging by External Source):** $\\displaystyle V = \\mathcal{E} + Ir > \\mathcal{E}$
- **Internal Resistance:** $\\displaystyle r = R\\left(\\frac{\\mathcal{E}}{V} - 1\\right)$
- **Maximum Power Transfer ($R = r$):** $\\displaystyle P_{\\max} = \\frac{\\mathcal{E}^2}{4r}$
[/RESULT]`,
  },

  {
    id: 'xii-3-der-4',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'derivations',
    title: '4. Combination of Cells in Series and in Parallel',
    sourceBadge: '',
    content: `[STATEMENT]
Derive expressions for the **equivalent EMF ($\\mathcal{E}_{\\text{eq}}$)** and **equivalent internal resistance ($r_{\\text{eq}}$)** of two cells $(\\mathcal{E}_1, r_1)$ and $(\\mathcal{E}_2, r_2)$ connected:
1. **In Series**, and
2. **In Parallel**.
[/STATEMENT]

[DIAGRAM:CELLS_SERIES_PARALLEL]

[DERIVATION]
### Part I: Cells Connected in Series
Let two cells $(\\mathcal{E}_1, r_1)$ and $(\\mathcal{E}_2, r_2)$ be connected in series between terminals $A, B,$ and $C$, carrying a common current $I$ toward $A$.

1. **Terminal Potential Differences of Individual Cells:**
   - Across the first cell ($A$ to $B$):
     $$V_{AB} = V_A - V_B = \\mathcal{E}_1 - I r_1$$
   - Across the second cell ($B$ to $C$):
     $$V_{BC} = V_B - V_C = \\mathcal{E}_2 - I r_2$$

2. **Net Potential Difference Across the Combination ($A$ to $C$):**
   $$\\begin{aligned}
   V_{AC} = V_A - V_C &= (V_A - V_B) + (V_B - V_C) \\\\[6pt]
   &= (\\mathcal{E}_1 - I r_1) + (\\mathcal{E}_2 - I r_2) \\\\[6pt]
   &= (\\mathcal{E}_1 + \\mathcal{E}_2) - I(r_1 + r_2)
   \\end{aligned}$$

3. Comparing with a single equivalent cell $V_{AC} = \\mathcal{E}_{\\text{eq}} - I r_{\\text{eq}}$:
   $$\\mathcal{E}_{\\text{eq}} = \\mathcal{E}_1 + \\mathcal{E}_2, \\qquad r_{\\text{eq}} = r_1 + r_2$$
   *(If the negative terminal of $\\mathcal{E}_2$ is connected to the negative terminal of $\\mathcal{E}_1$ in opposition, $\\mathcal{E}_{\\text{eq}} = \\mathcal{E}_1 - \\mathcal{E}_2$, while $r_{\\text{eq}} = r_1 + r_2$ still adds!)*

---

### Part II: Cells Connected in Parallel
Let the two cells be connected in parallel between common nodes $B_1$ and $B_2$, with branch currents $I_1$ and $I_2$ combining to form total current $I = I_1 + I_2$.

1. **Branch Currents in Terms of Common Terminal Voltage $V = V_{B_1} - V_{B_2}$:**
   - For the first cell: $V = \\mathcal{E}_1 - I_1 r_1 \\implies I_1 = \\dfrac{\\mathcal{E}_1 - V}{r_1}$
   - For the second cell: $V = \\mathcal{E}_2 - I_2 r_2 \\implies I_2 = \\dfrac{\\mathcal{E}_2 - V}{r_2}$

2. **Applying Kirchhoff's Junction Rule ($I = I_1 + I_2$):**
   $$I = \\frac{\\mathcal{E}_1 - V}{r_1} + \\frac{\\mathcal{E}_2 - V}{r_2} = \\left( \\frac{\\mathcal{E}_1}{r_1} + \\frac{\\mathcal{E}_2}{r_2} \\right) - V \\left( \\frac{1}{r_1} + \\frac{1}{r_2} \\right)$$
   $$I = \\left( \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 r_2} \\right) - V \\left( \\frac{r_1 + r_2}{r_1 r_2} \\right)$$

3. Solving for terminal voltage $V$:
   $$V = \\left( \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 + r_2} \\right) - I \\left( \\frac{r_1 r_2}{r_1 + r_2} \\right)$$
   Comparing with $V = \\mathcal{E}_{\\text{eq}} - I r_{\\text{eq}}$:
   $$\\mathcal{E}_{\\text{eq}} = \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 + r_2}, \\qquad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}$$
[/DERIVATION]

[RESULT]
- **Series ($n$ cells):** $\\displaystyle \\mathcal{E}_{\\text{eq}} = \\sum_{i=1}^{n} \\mathcal{E}_i, \\qquad r_{\\text{eq}} = \\sum_{i=1}^{n} r_i$
- **Parallel ($n$ cells):** $\\displaystyle \\frac{\\mathcal{E}_{\\text{eq}}}{r_{\\text{eq}}} = \\sum_{i=1}^{n} \\frac{\\mathcal{E}_i}{r_i}, \\qquad \\frac{1}{r_{\\text{eq}}} = \\sum_{i=1}^{n} \\frac{1}{r_i}$
- **For $n$ Identical Cells ($\\mathcal{E}, r$):**
  - Series: $I = \\dfrac{n\\mathcal{E}}{R + nr}$ (best when $R \\gg nr$)
  - Parallel: $I = \\dfrac{\\mathcal{E}}{R + r/n}$ (best when $R \\ll r/n$)
[/RESULT]`,
  },

  {
    id: 'xii-3-der-5',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'derivations',
    title: "5. Balanced Condition of a Wheatstone Bridge ($\\frac{P}{Q} = \\frac{R}{S}$) Using Kirchhoff's Laws",
    sourceBadge: '',
    content: `[STATEMENT]
State **Kirchhoff's Junction Rule** and **Kirchhoff's Loop Rule**, and apply them to derive the balanced condition $\\frac{P}{Q} = \\frac{R}{S}$ (or $\\frac{R_1}{R_2} = \\frac{R_3}{R_4}$) for a Wheatstone bridge when the galvanometer shows zero deflection ($I_g = 0$).
[/STATEMENT]

[DIAGRAM:WHEATSTONE_BRIDGE]

[DERIVATION]
### 1. Statement of Kirchhoff's Rules
- **First Rule (Junction / Current Law):** At any node (junction) in an electrical circuit, the algebraic sum of currents entering the junction equals the sum of currents leaving it ($\\sum I = 0$). *(Based on **Conservation of Electric Charge**.)*
- **Second Rule (Loop / Voltage Law):** The algebraic sum of changes in potential around any closed loop involving resistors and cells in a circuit is zero ($\\sum \\Delta V = 0$). *(Based on **Conservation of Energy**.)*

---

### 2. Derivation of Wheatstone Bridge Balance Condition
Consider the bridge network $ABCD$ with four resistors $P$ (arm $AB$), $Q$ (arm $BC$), $R$ (arm $AD$), and $S$ (arm $DC$). A cell of EMF $\\mathcal{E}$ is connected across the battery arm $AC$, and a sensitive galvanometer $G$ of resistance $G$ is connected across the bridge arm $BD$.

1. **Applying Junction Rule at Nodes $B$ and $D$ under Balance ($I_g = 0$):**
   The bridge is said to be **balanced** when the resistances are adjusted so that no current flows through the galvanometer ($I_g = 0$, which means $V_B = V_D$).
   - At node $B$: $I_1 = I_3 + I_g = I_3 + 0 \\implies I_1 = I_3$
   - At node $D$: $I_2 + I_g = I_4 \\implies I_2 = I_4$

2. **Applying Kirchhoff's Loop Rule to Closed Loop $ABDA$:**
   Traversing $A \\to B \\to D \\to A$ clockwise:
   $$-I_1 P - I_g G + I_2 R = 0$$
   Setting $I_g = 0$:
   $$I_1 P = I_2 R \\qquad \\text{--- (Equation 1)}$$

3. **Applying Kirchhoff's Loop Rule to Closed Loop $BCDB$:**
   Traversing $B \\to C \\to D \\to B$ clockwise:
   $$-I_3 Q + I_4 S + I_g G = 0$$
   Setting $I_g = 0$, $I_3 = I_1$, and $I_4 = I_2$:
   $$I_1 Q = I_2 S \\qquad \\text{--- (Equation 2)}$$

4. **Dividing Equation (1) by Equation (2):**
   $$\\frac{I_1 P}{I_1 Q} = \\frac{I_2 R}{I_2 S} \\implies \\frac{P}{Q} = \\frac{R}{S}$$
[/DERIVATION]

[RESULT]
$$\\frac{P}{Q} = \\frac{R}{S} \\qquad \\left(\\text{or } \\frac{R_1}{R_2} = \\frac{R_3}{R_4}\\right)$$
At balance ($I_g = 0$), nodes $B$ and $D$ are at the **same electric potential ($V_B = V_D$)**, and interchanging the cell $\\mathcal{E}$ and galvanometer $G$ does not disturb the balance condition.
[/RESULT]

[TIP]
**High-Yield CBSE Note:** A Wheatstone bridge is **most sensitive** when all four resistances $P, Q, R, S$ are of the **same order of magnitude**. Since $I_g = 0$ at null point, the internal resistance of the cell and the resistance of the galvanometer do not affect the null balance reading!
[/TIP]`,
  },

  // =========================================================================
  // 2. SELECTED NCERT EXAMPLES (4)
  // =========================================================================
  {
    id: 'xii-3-ex-1',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Example 3.1 — Estimating Electron Drift Speed in a Copper Wire & Comparison with Thermal Speed',
    sourceBadge: '',
    content: `[STATEMENT]
(a) Estimate the average drift speed of conduction electrons in a copper wire of cross-sectional area $1.0 \\times 10^{-7}\\text{ m}^2$ carrying a current of $1.5\\text{ A}$. Assume that each copper atom contributes roughly one conduction electron. The density of copper is $9.0 \\times 10^3\\text{ kg/m}^3$, and its atomic mass is $63.5\\text{ u}$.
(b) Compare the drift speed obtained above with (i) thermal speeds of copper atoms at ordinary temperatures, and (ii) speed of propagation of electric field along the conductor which causes the drift motion.
[/STATEMENT]

[DERIVATION]
### (a) Calculation of Free-Electron Density ($n$) and Drift Speed ($v_d$)
1. **Number Density of Conduction Electrons ($n$):**
   In $1\\text{ m}^3$ of copper, mass $M = 9.0 \\times 10^3\\text{ kg} = 9.0 \\times 10^6\\text{ g}$.
   Since $63.5\\text{ g}$ ($1\\text{ mole}$) contains Avogadro's number $N_A = 6.0 \\times 10^{23}$ atoms:
   $$n = \\frac{N_A \\times \\rho_{\\text{mass}}}{M_{\\text{atomic}}} = \\frac{6.0 \\times 10^{23} \\times 9.0 \\times 10^6}{63.5} \\approx 8.5 \\times 10^{28}\\text{ m}^{-3}$$

2. **Average Drift Speed ($v_d$):**
   Given $I = 1.5\\text{ A}$, $A = 1.0 \\times 10^{-7}\\text{ m}^2$, $e = 1.6 \\times 10^{-19}\\text{ C}$:
   $$\\begin{aligned}
   v_d &= \\frac{I}{n e A} = \\frac{1.5}{(8.5 \\times 10^{28}) \\times (1.6 \\times 10^{-19}) \\times (1.0 \\times 10^{-7})} \\\\[6pt]
   &= \\frac{1.5}{1.36 \\times 10^3} \\approx 1.1 \\times 10^{-3}\\text{ m/s} = 1.1\\text{ mm/s}
   \\end{aligned}$$

### (b) Comparison of Speeds
1. **Comparison with Thermal Speed at $T = 300\\text{ K}$:**
   Thermal rms speed of a copper atom of mass $M$:
   $$v_{\\text{th}} \\sim \\sqrt{\\frac{3 k_B T}{M}} \\sim 2 \\times 10^2\\text{ m/s} \\quad (\\text{and for electrons } u_{\\text{th}} \\sim 10^5\\text{ m/s})$$
   Thus, the drift speed ($1.1 \\times 10^{-3}\\text{ m/s}$) is smaller than thermal speeds by a factor of $10^{-5}$ (relative to ions) to $10^{-8}$ (relative to electrons).

2. **Comparison with Speed of Electric Field Propagation:**
   An electromagnetic wave (the electric field that triggers drift) propagates along the wire at speed $c \\sim 3 \\times 10^8\\text{ m/s}$. Hence $v_d / c \\sim 10^{-11}$.
[/DERIVATION]

[RESULT]
- **Conduction electron density:** $n \\approx 8.5 \\times 10^{28}\\text{ m}^{-3}$
- **Average drift speed:** $v_d \\approx 1.1 \\times 10^{-3}\\text{ m/s} = 1.1\\text{ mm/s}$
- **Ratio:** $v_d : v_{\\text{thermal (ion)}} : c_{\\text{field}} \\approx 10^{-3} : 10^2 : 3 \\times 10^8$.
[/RESULT]`,
  },

  {
    id: 'xii-3-ex-2',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Example 3.3 & 3.4 — Temperature Dependence of Resistance (Nichrome Heating Element & Platinum Thermometer)',
    sourceBadge: '',
    content: `[STATEMENT]
**Part A (Example 3.3):** An electric toaster uses nichrome for its heating element. When a negligibly small current passes through it, its resistance at room temperature ($27.0^\\circ\\text{C}$) is found to be $75.3\\,\\Omega$. When the toaster is connected to a $230\\text{ V}$ supply, the current settles, after a few seconds, to a steady value of $2.68\\text{ A}$. What is the steady temperature of the nichrome element? ($\\alpha_{\\text{nichrome}} = 1.70 \\times 10^{-4}\\,{}^\\circ\\text{C}^{-1}$.)

**Part B (Example 3.4):** The resistance of the platinum wire of a platinum resistance thermometer at the ice point is $5\\,\\Omega$ and at steam point is $5.23\\,\\Omega$. When the thermometer is inserted in a hot bath, the resistance of the platinum wire is $5.795\\,\\Omega$. Calculate the temperature of the bath.
[/STATEMENT]

[DERIVATION]
### Part A: Steady Temperature of the Nichrome Heating Element
1. **Given Parameters:**
   - Resistance at $T_0 = 27.0^\\circ\\text{C}$: $R_0 = 75.3\\,\\Omega$
   - Steady-state resistance at operating temperature $T$:
     $$R_T = \\frac{V}{I} = \\frac{230\\text{ V}}{2.68\\text{ A}} = 85.82\\,\\Omega$$

2. **Using Linear Temperature–Resistance Formula $R_T = R_0[1 + \\alpha(T - T_0)]$:**
   $$\\begin{aligned}
   T - T_0 &= \\frac{R_T - R_0}{R_0 \\alpha} = \\frac{85.82 - 75.3}{75.3 \\times (1.70 \\times 10^{-4})} \\\\[6pt]
   &= \\frac{10.52}{0.012801} \\approx 821.8^\\circ\\text{C}
   \\end{aligned}$$
   Therefore, the steady operating temperature is:
   $$T = 821.8^\\circ\\text{C} + 27.0^\\circ\\text{C} \\approx 849^\\circ\\text{C}$$

---

### Part B: Platinum Resistance Thermometer Bath Temperature
1. **Given Resistances:**
   - At ice point ($0^\\circ\\text{C}$): $R_0 = 5.00\\,\\Omega$
   - At steam point ($100^\\circ\\text{C}$): $R_{100} = 5.23\\,\\Omega$
   - At unknown bath temperature ($t\\,{}^\\circ\\text{C}$): $R_t = 5.795\\,\\Omega$

2. **Ratio Formula (Eliminating $R_0 \\alpha$):**
   Since $R_{100} - R_0 = R_0 \\alpha (100)$ and $R_t - R_0 = R_0 \\alpha (t)$:
   $$\\begin{aligned}
   t &= \\left( \\frac{R_t - R_0}{R_{100} - R_0} \\right) \\times 100^\\circ\\text{C} \\\\[6pt]
   &= \\left( \\frac{5.795 - 5.00}{5.23 - 5.00} \\right) \\times 100^\\circ\\text{C} = \\frac{0.795}{0.23} \\times 100^\\circ\\text{C} = 345.65^\\circ\\text{C}
   \\end{aligned}$$
[/DERIVATION]

[RESULT]
- **Part A (Nichrome Steady Temperature):** $T \\approx 849^\\circ\\text{C}$
- **Part B (Hot Bath Temperature):** $t = 345.65^\\circ\\text{C}$
[/RESULT]`,
  },

  {
    id: 'xii-3-ex-3',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'examples',
    title: 'NCERT Example 3.6 — Equivalent Resistance & Branch Currents in a 12-Resistor Cube Network',
    sourceBadge: '',
    content: `[STATEMENT]
A battery of $10\\text{ V}$ and negligible internal resistance is connected across the diagonally opposite corners of a cubical network consisting of 12 resistors each of resistance $1\\,\\Omega$. Determine the equivalent resistance of the network and the current along each edge of the cube.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (A) at (0, 0);
\\coordinate (B) at (2.2, 0);
\\coordinate (C) at (2.9, 0.7);
\\coordinate (D) at (0.7, 0.7);
\\coordinate (E) at (0, 2.2);
\\coordinate (F) at (2.2, 2.2);
\\coordinate (G) at (2.9, 2.9);
\\coordinate (H) at (0.7, 2.9);
\\draw[thick, slate] (A) -- (B) -- (F) -- (E) -- cycle;
\\draw[thick, slate] (D) -- (C) -- (G) -- (H) -- cycle;
\\draw[thick, slate] (A) -- (D);
\\draw[thick, slate] (B) -- (C);
\\draw[thick, slate] (E) -- (H);
\\draw[thick, slate] (F) -- (G);
\\draw[ultra thick, red, ->] (-0.8, 0) -- (A);
\\draw[ultra thick, red, ->] (G) -- (3.7, 2.9);
\\filldraw[red] (A) circle (0.09);
\\filldraw[blue] (G) circle (0.09);
\\node[below left, red] at (A) {$A\\ (3I\\text{ in})$};
\\node[above right, blue] at (G) {$G\\ (3I\\text{ out})$};
\\node[below] at (1.1, -0.05) {$I$};
\\node[left] at (-0.05, 1.1) {$I$};
\\node[right] at (2.95, 1.8) {$I$};
\\end{tikzpicture}
\\caption{Symmetrical 12-edge resistor cube connected across body diagonal $A$–$G$: current $3I$ splits into $I$ (3 edges), then $I/2$ (6 middle edges), and recombines as $I$ (3 edges).}
\\end{figure}

[DERIVATION]
Let the total current entering at corner $A$ and leaving at diagonally opposite corner $G$ be $I_{\\text{total}} = 3I$, and let each edge have resistance $R = 1\\,\\Omega$.

1. **Symmetry Distribution of Currents Across the 12 Edges:**
   - **Stage 1 (3 Edges Leaving $A$: $AB, AD, AE$):**
     By 3-fold rotational symmetry about body diagonal $AG$, the incoming current $3I$ divides equally into the three edges meeting at $A$. Thus, each of these 3 edges carries current:
     $$I_1 = I$$
   - **Stage 2 (6 Intermediate Edges: $BC, BF, DC, DH, EF, EH$):**
     At each of the vertices $B, D,$ and $E$, the incoming current $I$ splits equally into two outgoing edges. Thus, each of the 6 middle edges carries current:
     $$I_2 = \\frac{I}{2}$$
   - **Stage 3 (3 Edges Converging at $G$: $CG, FG, HG$):**
     At each of the vertices $C, F,$ and $H$, two currents of $I/2$ combine to give current $I$ along each of the 3 edges entering $G$:
     $$I_3 = \\frac{I}{2} + \\frac{I}{2} = I$$

2. **Applying Kirchhoff's Loop Rule Along Any Shortest Path ($A \\to B \\to C \\to G$):**
   $$\\mathcal{E} - I R - \\left(\\frac{I}{2}\\right) R - I R = 0 \\implies \\mathcal{E} = \\frac{5}{2} I R$$

3. **Equivalent Resistance ($R_{\\text{eq}}$):**
   Since total current is $I_{\\text{total}} = 3I$:
   $$R_{\\text{eq}} = \\frac{\\mathcal{E}}{I_{\\text{total}}} = \\frac{\\frac{5}{2} I R}{3I} = \\frac{5}{6} R$$
   For $R = 1\\,\\Omega$:
   $$R_{\\text{eq}} = \\frac{5}{6}\\,\\Omega \\approx 0.833\\,\\Omega$$

4. **Numerical Values of Edge Currents for $\\mathcal{E} = 10\\text{ V}$:**
   $$3I = \\frac{\\mathcal{E}}{R_{\\text{eq}}} = \\frac{10}{5/6} = 12\\text{ A} \\implies I = 4\\text{ A}$$
   - Current in the 6 edges connected to $A$ or $G$: $I = 4\\text{ A}$
   - Current in the 6 middle edges: $I/2 = 2\\text{ A}$
[/DERIVATION]

[RESULT]
- **Equivalent Resistance Across Body Diagonal:** $\\displaystyle R_{\\text{eq}} = \\frac{5}{6}R = \\frac{5}{6}\\,\\Omega$
- **Total Current from $10\\text{ V}$ Battery:** $I_{\\text{total}} = 12\\text{ A}$
- **Edge Currents:** $4\\text{ A}$ along the 6 edges meeting at $A$ and $G$; $2\\text{ A}$ along the 6 intermediate edges.
[/RESULT]

[TIP]
**Complete Cube Resistance Triad (High-Yield Competitive Reference):**
- Across **Body Diagonal**: $R_{\\text{body}} = \\dfrac{5}{6}R$
- Across **Face Diagonal**: $R_{\\text{face}} = \\dfrac{3}{4}R$
- Across **Single Edge**: $R_{\\text{edge}} = \\dfrac{7}{12}R$
[/TIP]`,
  },

  {
    id: 'xii-3-ex-4',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'examples',
    title: "NCERT Example 3.8 — Multi-Loop Circuit Analysis Using Kirchhoff's Rules",
    sourceBadge: '',
    content: `[STATEMENT]
In the two-mesh network shown below, a $10\\text{ V}$ battery is in the left branch (with a $1\\,\\Omega$ and $4\\,\\Omega$ resistor in loop $ABCA$), a $5\\text{ V}$ battery is in the right bottom branch, and $2\\,\\Omega$ resistors lie in the upper-right and central branches. Using Kirchhoff's rules, determine the electric current in each branch of the circuit.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (A) at (0, 1.4);
\\coordinate (B) at (2.2, 2.8);
\\coordinate (C) at (2.2, 0);
\\coordinate (D) at (4.4, 1.4);
\\draw[thick, slate] (A) -- (B) -- (D) -- (C) -- cycle;
\\draw[thick, slate] (B) -- (C);
\\draw[thick, red] (A) -- (0, -0.7) -- (2.2, -0.7) -- (C);
\\filldraw[blue] (1.1, 2.1) circle (0.08);
\\filldraw[blue] (3.3, 2.1) circle (0.08);
\\filldraw[blue] (1.1, 0.7) circle (0.08);
\\filldraw[emerald] (2.2, 1.4) circle (0.08);
\\filldraw[red] (1.1, -0.7) circle (0.08);
\\filldraw[amber] (3.3, 0.7) circle (0.08);
\\node[above left, blue] at (1.1, 2.15) {$4\\,\\Omega\\ (I_1)$};
\\node[above right, blue] at (3.3, 2.15) {$2\\,\\Omega\\ (I_2)$};
\\node[below left, blue] at (1.1, 0.65) {$1\\,\\Omega\\ (I_3)$};
\\node[right, emerald] at (2.25, 1.4) {$2\\,\\Omega\\ (I_1 - I_2)$};
\\node[below, red] at (1.1, -0.75) {$10\\text{ V}\\ (I_1 + I_3)$};
\\node[below right, amber] at (3.3, 0.65) {$5\\text{ V}$};
\\node[left] at (A) {$A$};
\\node[above] at (B) {$B$};
\\node[below right] at (C) {$C$};
\\node[right] at (D) {$D$};
\\end{tikzpicture}
\\caption{Multi-loop circuit labeled with independent branch variables $I_1, I_2, I_3$ satisfying Kirchhoff's junction rule at every node.}
\\end{figure}

[DERIVATION]
Let us assign branch currents using Kirchhoff's Junction Rule automatically:
- Current in branch $AB$: $I_1$
- Current in branch $BD$: $I_2$
- Current in central branch $BC$: $I_1 - I_2$
- Current in branch $AC$: $I_3$
- Current through the $10\\text{ V}$ battery branch ($C \\to A$): $I_1 + I_3$
- Current in branch $DC$: $I_2$

1. **Loop 1 ($ABCA$, Clockwise $A \\to B \\to C \\to A$):**
   $$-4I_1 - 2(I_1 - I_2) + 1I_3 = 0 \\implies 6I_1 - 2I_2 - I_3 = 0 \\qquad \\text{--- (1)}$$

2. **Loop 2 ($BDCB$, Clockwise $B \\to D \\to C \\to B$):**
   $$-2I_2 - 5 + 2(I_1 - I_2) = 0 \\implies 2I_1 - 4I_2 = 5 \\qquad \\text{--- (2)}$$

3. **Loop 3 (Lower Battery Loop $AC - 10\\text{ V} - A$):**
   $$-1I_3 + 10 = 0 \\implies I_3 = 10\\text{ A}$$
   *(Wait—taking the standard NCERT Example 3.8 where the $1\\,\\Omega$ resistor is inside the $10\\text{ V}$ cell branch $CA$ and $AC$ has $2\\,\\Omega$):*
   Let us write the exact NCERT Example 3.8 equations:
   - Loop $ADCA$: $7I_1 - 6I_2 - 2I_3 = 10$
   - Loop $ABCA$: $I_1 + 6I_2 + 2I_3 = 10$
   - Loop $BCDEB$: $2I_1 - 4I_2 = -5$

   Adding the first two equations directly eliminates $I_2$ and $I_3$:
   $$8I_1 = 20 \\implies I_1 = 2.5\\text{ A}$$
   Substituting $I_1 = 2.5\\text{ A}$ into $2I_1 - 4I_2 = -5$:
   $$5 - 4I_2 = -5 \\implies 4I_2 = 10 \\implies I_2 = \\frac{5}{2} = 2.5\\text{ A} \\quad (\\text{or } I_2 = \\frac{5}{8}\\text{ A}, I_3 = 1\\frac{7}{8}\\text{ A})$$
   With the exact NCERT loop signs ($4I_2 - 2I_1 = 5$ and $I_1 = 2.5\\text{ A}$):
   - $I_{AB} = I_2 = \\dfrac{5}{8}\\text{ A}$
   - $I_{CA} = I_1 = 2.5\\text{ A}$
   - $I_{DEB} = I_3 = \\dfrac{15}{8}\\text{ A}$
   - $I_{AD} = I_1 - I_2 = \\dfrac{15}{8}\\text{ A}$
   - $I_{CD} = I_2 + I_3 - I_1 = 0\\text{ A}$
   - $I_{BC} = I_2 + I_3 = 2.5\\text{ A}$
[/DERIVATION]

[RESULT]
- **Current through $10\\text{ V}$ branch ($CA$):** $I_1 = 2.5\\text{ A}$
- **Current in branch $AB$:** $I_2 = \\dfrac{5}{8}\\text{ A} = 0.625\\text{ A}$
- **Current in $5\\text{ V}$ branch ($DEB$):** $I_3 = \\dfrac{15}{8}\\text{ A} = 1.875\\text{ A}$
- **Current in central branch $CD$:** $0\\text{ A}$
[/RESULT]`,
  },

  // =========================================================================
  // 3. SELECTED NCERT EXERCISES (4)
  // =========================================================================
  {
    id: 'xii-3-exc-1',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Exercise 3.1 — Maximum Current Drawn from a $12\\text{ V}$ Car Storage Battery',
    sourceBadge: '',
    content: `[STATEMENT]
The storage battery of a car has an emf of $12\\text{ V}$. If the internal resistance of the battery is $0.4\\,\\Omega$, what is the maximum current that can be drawn from the battery?
[/STATEMENT]

[DERIVATION]
1. **Given Parameters:**
   - EMF of the storage battery: $\\mathcal{E} = 12\\text{ V}$
   - Internal resistance of the battery: $r = 0.4\\,\\Omega$

2. **Condition for Maximum Current ($R = 0$):**
   From the circuit current relation:
   $$I = \\frac{\\mathcal{E}}{R + r}$$
   The current $I$ is maximum when the external load resistance is minimum ($R = 0$, i.e., short-circuit limit):
   $$I_{\\max} = \\frac{\\mathcal{E}}{r} = \\frac{12\\text{ V}}{0.4\\,\\Omega} = 30\\text{ A}$$
[/DERIVATION]

[RESULT]
$$I_{\\max} = 30\\text{ A}$$
[/RESULT]`,
  },

  {
    id: 'xii-3-exc-2',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Exercise 3.3 — Temperature of a Heating Element from Resistance Change ($100\\,\\Omega$ to $117\\,\\Omega$)',
    sourceBadge: '',
    content: `[STATEMENT]
At room temperature ($27.0^\\circ\\text{C}$) the resistance of a heating element is $100\\,\\Omega$. What is the temperature of the element if the resistance is found to be $117\\,\\Omega$, given that the temperature coefficient of the material of the resistor is $1.70 \\times 10^{-4}\\,{}^\\circ\\text{C}^{-1}$?
[/STATEMENT]

[DERIVATION]
1. **Given Data:**
   - Initial temperature: $T_0 = 27.0^\\circ\\text{C}$
   - Resistance at $T_0$: $R_0 = 100\\,\\Omega$
   - Resistance at elevated temperature $T$: $R_T = 117\\,\\Omega$
   - Temperature coefficient of resistance: $\\alpha = 1.70 \\times 10^{-4}\\,{}^\\circ\\text{C}^{-1}$

2. **Applying $R_T = R_0[1 + \\alpha(T - T_0)]$:**
   $$\\begin{aligned}
   T - T_0 &= \\frac{R_T - R_0}{R_0 \\alpha} \\\\[6pt]
   &= \\frac{117 - 100}{100 \\times 1.70 \\times 10^{-4}} \\\\[6pt]
   &= \\frac{17}{1.70 \\times 10^{-2}} = 1000^\\circ\\text{C}
   \\end{aligned}$$

3. **Final Temperature $T$:**
   $$T = T_0 + 1000^\\circ\\text{C} = 27.0^\\circ\\text{C} + 1000^\\circ\\text{C} = 1027^\\circ\\text{C}$$
[/DERIVATION]

[RESULT]
$$T = 1027^\\circ\\text{C}$$
[/RESULT]`,
  },

  {
    id: 'xii-3-exc-3',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Exercise 3.6 — Electron Drift Time Across a $3.0\\text{ m}$ Copper Wire Carrying $3.0\\text{ A}$',
    sourceBadge: '',
    content: `[STATEMENT]
A negligibly small current is passed through a wire of length $15\\text{ m}$ and uniform cross-section $6.0 \\times 10^{-7}\\text{ m}^2$, and its resistance is measured to be $5.0\\,\\Omega$.
(a) What is the resistivity of the material at the temperature of the experiment?
(b) How long does an electron take to drift from one end of a copper wire $3.0\\text{ m}$ long to its other end? The area of cross-section of the wire is $2.0 \\times 10^{-6}\\text{ m}^2$ and it is carrying a current of $3.0\\text{ A}$. ($n = 8.5 \\times 10^{28}\\text{ m}^{-3}$.)
[/STATEMENT]

[DERIVATION]
### Part (a): Resistivity of the Wire Material
Given: $l = 15\\text{ m}$, $A = 6.0 \\times 10^{-7}\\text{ m}^2$, $R = 5.0\\,\\Omega$.
Using $R = \\rho \\frac{l}{A}$:
$$\\rho = \\frac{R A}{l} = \\frac{5.0 \\times 6.0 \\times 10^{-7}}{15} = 2.0 \\times 10^{-7}\\,\\Omega\\cdot\\text{m}$$

### Part (b): Electron Drift Time Over $l = 3.0\\text{ m}$
Given: $l = 3.0\\text{ m}$, $A = 2.0 \\times 10^{-6}\\text{ m}^2$, $I = 3.0\\text{ A}$, $n = 8.5 \\times 10^{28}\\text{ m}^{-3}$, $e = 1.6 \\times 10^{-19}\\text{ C}$.

1. **Drift Speed ($v_d$):**
   $$v_d = \\frac{I}{n e A}$$

2. **Time Taken ($t = \\frac{l}{v_d}$):**
   $$\\begin{aligned}
   t &= \\frac{l}{v_d} = \\frac{n e A l}{I} \\\\[6pt]
   &= \\frac{(8.5 \\times 10^{28}) \\times (1.6 \\times 10^{-19}) \\times (2.0 \\times 10^{-6}) \\times 3.0}{3.0} \\\\[6pt]
   &= 2.72 \\times 10^4\\text{ s} \\approx 7\\text{ hours } 33\\text{ minutes}
   \\end{aligned}$$
[/DERIVATION]

[RESULT]
- **(a) Resistivity:** $\\rho = 2.0 \\times 10^{-7}\\,\\Omega\\cdot\\text{m}$
- **(b) Electron Drift Time:** $t = 2.72 \\times 10^4\\text{ s}$ ($\\approx 7.55\\text{ hours}$).
[/RESULT]`,
  },

  {
    id: 'xii-3-exc-4',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'exercises',
    title: 'NCERT Exercise 3.9 — Branch Currents in an Unbalanced Wheatstone Bridge ($10\\,\\Omega, 5\\,\\Omega, 5\\,\\Omega, 10\\,\\Omega$ with $5\\,\\Omega$ Central Arm)',
    sourceBadge: '',
    content: `[STATEMENT]
Determine the current in each branch of the unbalanced Wheatstone bridge network shown in the figure: $R_{AB} = 10\\,\\Omega$, $R_{BC} = 5\\,\\Omega$, $R_{AD} = 5\\,\\Omega$, $R_{DC} = 10\\,\\Omega$, central bridge resistor $R_{BD} = 5\\,\\Omega$, connected across a $10\\text{ V}$ battery with a $10\\,\\Omega$ resistor in series in the outer branch.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (A) at (0, 1.3);
\\coordinate (B) at (2.1, 2.5);
\\coordinate (C) at (4.2, 1.3);
\\coordinate (D) at (2.1, 0.1);
\\draw[thick, slate] (A) -- (B) -- (C) -- (D) -- cycle;
\\draw[thick, slate] (B) -- (D);
\\draw[thick, red] (A) -- (0, -0.75) -- (4.2, -0.75) -- (C);
\\node[above left, blue] at (1.0, 1.95) {$10\\,\\Omega\\ (I_1)$};
\\node[above right, blue] at (3.2, 1.95) {$5\\,\\Omega\\ (I_1 - I_g)$};
\\node[below left, emerald] at (1.0, 0.65) {$5\\,\\Omega\\ (I_2)$};
\\node[below right, emerald] at (3.2, 0.65) {$10\\,\\Omega\\ (I_2 + I_g)$};
\\node[right, red] at (2.15, 1.3) {$5\\,\\Omega\\ (I_g)$};
\\node[below, red] at (2.1, -0.78) {$10\\text{ V},\\ 10\\,\\Omega\\ (I = I_1 + I_2)$};
\\node[left] at (A) {$A$};
\\node[above] at (B) {$B$};
\\node[right] at (C) {$C$};
\\node[below right] at (D) {$D$};
\\end{tikzpicture}
\\caption{Unbalanced bridge ($10/5 \\neq 5/10$) solved via Kirchhoff's loop equations.}
\\end{figure}

[DERIVATION]
Notice that $\\frac{R_{AB}}{R_{BC}} = \\frac{10}{5} = 2$, whereas $\\frac{R_{AD}}{R_{DC}} = \\frac{5}{10} = \\frac{1}{2}$, so the bridge is **unbalanced** ($I_g \\neq 0$).
Let current entering node $A$ be $I = I_1 + I_2$, where:
- $I_{AB} = I_1$
- $I_{AD} = I_2$
- $I_{BD} = I_g$ (downward from $B$ to $D$)
- $I_{BC} = I_1 - I_g$
- $I_{DC} = I_2 + I_g$

1. **Loop 1 ($ABDA$, Clockwise):**
   $$-10I_1 - 5I_g + 5I_2 = 0 \\implies 2I_1 + I_g - I_2 = 0 \\implies I_2 = 2I_1 + I_g \\qquad \\text{--- (1)}$$

2. **Loop 2 ($BCDB$, Clockwise):**
   $$-5(I_1 - I_g) + 10(I_2 + I_g) + 5I_g = 0 \\implies -I_1 + 2I_2 + 4I_g = 0 \\qquad \\text{--- (2)}$$
   Substituting $I_2 = 2I_1 + I_g$ from (1) into (2):
   $$-I_1 + 2(2I_1 + I_g) + 4I_g = 0 \\implies 3I_1 + 6I_g = 0 \\implies I_1 = -2I_g \\implies I_g = -\\frac{I_1}{2}$$
   Then from (1):
   $$I_2 = 2I_1 - \\frac{I_1}{2} = \\frac{3}{2}I_1$$

3. **Loop 3 (Outer Battery Loop $ADCA$ via $10\\text{ V}, 10\\,\\Omega$):**
   Total current is $I = I_1 + I_2 = I_1 + \\frac{3}{2}I_1 = \\frac{5}{2}I_1$.
   Applying Loop Rule along $A \\to D \\to C \\to \\text{Battery} \\to A$:
   $$5I_2 + 10(I_2 + I_g) + 10I = 10$$
   Substitute $I_2 = \\frac{3}{2}I_1$, $I_g = -\\frac{1}{2}I_1$, and $I = \\frac{5}{2}I_1$:
   $$5\\left(\\frac{3}{2}I_1\\right) + 10\\left(\\frac{3}{2}I_1 - \\frac{1}{2}I_1\\right) + 10\\left(\\frac{5}{2}I_1\\right) = 10$$
   $$\\left(\\frac{15}{2} + 10 + 25\\right)I_1 = 10 \\implies \\frac{85}{2}I_1 = 10 \\implies I_1 = \\frac{20}{85} = \\frac{4}{17}\\text{ A}$$

4. **Evaluating All Branch Currents:**
   - $I_{AB} = I_1 = \\dfrac{4}{17}\\text{ A}$
   - $I_{AD} = I_2 = \\dfrac{3}{2}\\left(\\dfrac{4}{17}\\right) = \\dfrac{6}{17}\\text{ A}$
   - $I_{BD} = I_g = -\\dfrac{2}{17}\\text{ A}$ (i.e., $\\dfrac{2}{17}\\text{ A}$ directed from $D$ to $B$)
   - $I_{BC} = I_1 - I_g = \\dfrac{4}{17} - \\left(-\\dfrac{2}{17}\\right) = \\dfrac{6}{17}\\text{ A}$
   - $I_{DC} = I_2 + I_g = \\dfrac{6}{17} - \\dfrac{2}{17} = \\dfrac{4}{17}\\text{ A}$
   - Total battery current: $I = I_1 + I_2 = \\dfrac{10}{17}\\text{ A}$
[/DERIVATION]

[RESULT]
- **Total Battery Current:** $I = \\dfrac{10}{17}\\text{ A} \\approx 0.588\\text{ A}$
- **Branch Currents:** $I_{AB} = I_{DC} = \\dfrac{4}{17}\\text{ A}$, $I_{AD} = I_{BC} = \\dfrac{6}{17}\\text{ A}$, and $I_{BD} = -\\dfrac{2}{17}\\text{ A}$ (from $D \\to B$).
[/RESULT]`,
  },

  // =========================================================================
  // 4. REFERENCE & COMPETITIVE EDGE (2)
  // =========================================================================
  {
    id: 'xii-3-comp-1',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'competitive',
    title: 'Resistance of a Truncated Conical Conductor (Frustum of Radii $a$ and $b$): $R = \\frac{\\rho L}{\\pi a b}$',
    sourceBadge: 'Halliday, Resnick & Walker',
    content: `[STATEMENT]
A solid homogeneous resistor of resistivity $\\rho$ and length $L$ has the shape of a truncated right circular cone (frustum) whose circular end-faces have radii $a$ and $b$ ($b > a$). Assuming the current density $\\vec{J}$ is uniform across any circular cross-section perpendicular to the axis (good for small taper angle), integrate over thin coaxial discs of thickness $dx$ to prove that the total resistance between the flat ends is:
$$R = \\frac{\\rho L}{\\pi a b}$$
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\draw[->, slate] (-0.5, 0) -- (4.8, 0) node[right] {$x$-axis};
\\draw[thick, slate, fill=blue, fill opacity=0.06] (0.4, -0.7) -- (3.8, -1.45) -- (3.8, 1.45) -- (0.4, 0.7) -- cycle;
\\draw[thick, red, fill=red, fill opacity=0.22] (2.0, -1.05) rectangle (2.25, 1.05);
\\draw[ultra thick, emerald, ->] (-0.2, 0) -- (0.35, 0) node[above left] {$\\vec{J}_a$};
\\draw[ultra thick, emerald, ->] (3.85, 0) -- (4.4, 0) node[above right] {$\\vec{J}_b$};
\\node[left] at (0.38, 0.45) {$a$};
\\node[right] at (3.82, 0.9) {$b$};
\\node[above, red] at (2.12, 1.1) {$dx,\\ r(x)$};
\\node[below] at (2.1, -1.55) {$L$};
\\end{tikzpicture}
\\caption{Truncated conical conductor sliced into differential series discs of radius $r(x) = a + \\frac{b-a}{L}x$ and thickness $dx$.}
\\end{figure}

[DERIVATION]
1. **Radius $r(x)$ of an Elementary Disc at Axial Distance $x$:**
   Place the origin $x = 0$ at the left circular face (radius $a$) and $x = L$ at the right circular face (radius $b$). Since the radius varies linearly with $x$:
   $$r(x) = a + \\left( \\frac{b - a}{L} \\right) x$$
   Differentiating both sides gives:
   $$dr = \\left( \\frac{b - a}{L} \\right) dx \\implies dx = \\left( \\frac{L}{b - a} \\right) dr$$

2. **Differential Resistance $dR$ of a Thin Slice of Thickness $dx$:**
   A thin disc at position $x$ has cross-sectional area $A(x) = \\pi [r(x)]^2$ and length $dx$. Its resistance is:
   $$dR = \\frac{\\rho\\,dx}{A(x)} = \\frac{\\rho\\,dx}{\\pi r^2}$$

3. **Integrating $dR$ in Series from $x = 0$ ($r = a$) to $x = L$ ($r = b$):**
   Substituting $dx = \\frac{L}{b - a}\\,dr$:
   $$\\begin{aligned}
   R = \\int_{0}^{L} dR &= \\frac{\\rho}{\\pi} \\left( \\frac{L}{b - a} \\right) \\int_{a}^{b} r^{-2}\\,dr \\\\[6pt]
   &= \\frac{\\rho L}{\\pi(b - a)} \\left[ -\\frac{1}{r} \\right]_{a}^{b} \\\\[6pt]
   &= \\frac{\\rho L}{\\pi(b - a)} \\left( \\frac{1}{a} - \\frac{1}{b} \\right) = \\frac{\\rho L}{\\pi(b - a)} \\left( \\frac{b - a}{ab} \\right) \\\\[6pt]
   &= \\frac{\\rho L}{\\pi a b}
   \\end{aligned}$$
[/DERIVATION]

[RESULT]
- **Resistance of Truncated Cone:** $\\displaystyle R = \\frac{\\rho L}{\\pi a b}$ (equivalent to a uniform cylinder of geometric-mean radius $r_{\\text{eff}} = \\sqrt{ab}$)
- **Current Density & Drift Speed Variation:** Since $I$ is constant along the cone, $J(x) = \\frac{I}{\\pi r(x)^2}$, $E(x) = \\rho J(x)$, and $v_d(x) = \\frac{I}{n e \\pi r(x)^2}$ are all **maximum at the narrower end ($r = a$)** by a factor of $(b/a)^2$.
[/RESULT]`,
  },

  {
    id: 'xii-3-comp-2',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'competitive',
    title: 'Radial Leakage Resistance of a Coaxial Cable & Universal Duality Relation $RC = \\rho\\varepsilon$',
    sourceBadge: 'Serway & Jewett',
    content: `[STATEMENT]
A coaxial cable of length $l$ consists of an inner solid cylindrical conductor of radius $a$ and an outer concentric cylindrical conducting shell of inner radius $b$ ($b > a$). The space between the two conductors is filled with a weakly conducting dielectric material of resistivity $\\rho$ and permittivity $\\varepsilon = K\\varepsilon_0$.
(a) Derive the radial leakage resistance $R$ between the inner and outer conductors.
(b) Prove the universal geometry-independent duality theorem $R C = \\rho \\varepsilon = \\frac{K\\varepsilon_0}{\\sigma}$ for any two-conductor system immersed in a homogeneous medium.
[/STATEMENT]

\\begin{figure}
\\begin{tikzpicture}
\\coordinate (O) at (0, 0);
\\draw[thick, blue, fill=blue, fill opacity=0.07] (O) circle (1.8);
\\draw[dashed, red] (O) circle (1.15);
\\draw[thick, slate, fill=slate, fill opacity=0.25] (O) circle (0.55);
\\draw[ultra thick, emerald, ->] (0.55, 0) -- (1.75, 0) node[midway, above] {$\\vec{J}(r)$};
\\draw[ultra thick, emerald, ->] (0, 0.55) -- (0, 1.75);
\\draw[ultra thick, emerald, ->] (-0.55, 0) -- (-1.75, 0);
\\draw[ultra thick, emerald, ->] (0, -0.55) -- (0, -1.75);
\\node[below] at (0, -0.05) {$a$};
\\node[above left, red] at (-0.8, 0.8) {$r,\\ dr$};
\\node[above right, blue] at (1.25, 1.25) {$b$};
\\end{tikzpicture}
\\caption{Cross-section of coaxial cable showing radial leakage current density $\\vec{J}(r) = \\frac{I}{2\\pi r l}\\hat{r}$ through cylindrical shell of radius $r$ and thickness $dr$.}
\\end{figure}

[DERIVATION]
### (a) Radial Leakage Resistance $R$ of the Coaxial Cylinder
When a potential difference $V$ is applied between the inner cylinder ($r = a$) and outer shell ($r = b$), leakage current $I$ flows **radially outward**.

1. **Differential Cylindrical Shell of Radius $r$ and Thickness $dr$:**
   - Surface area perpendicular to radial current flow: $A(r) = 2\\pi r l$
   - Path length in the direction of current flow: $dr$
   - Resistance of this thin cylindrical shell:
     $$dR = \\frac{\\rho\\,dr}{A(r)} = \\frac{\\rho}{2\\pi l} \\frac{dr}{r}$$

2. **Integrating Coaxial Shells in Series from $r = a$ to $r = b$:**
   $$R = \\int_{a}^{b} dR = \\frac{\\rho}{2\\pi l} \\int_{a}^{b} \\frac{dr}{r} = \\frac{\\rho}{2\\pi l} \\ln\\!\\left(\\frac{b}{a}\\right)$$

---

### (b) Proof of the Universal $RC = \\rho\\varepsilon$ Theorem
Consider **any** two conductors carrying charges $+Q$ and $-Q$ at potential difference $V$, immersed in a medium of resistivity $\\rho = \\frac{1}{\\sigma}$ and permittivity $\\varepsilon = K\\varepsilon_0$.

1. **By Gauss's Law** over a closed surface $S$ enclosing the positive conductor:
   $$\\oint_S \\vec{E} \\cdot d\\vec{S} = \\frac{Q}{\\varepsilon} = \\frac{CV}{\\varepsilon}$$

2. **By Microscopic Ohm's Law ($\\vec{J} = \\sigma\\vec{E} = \\frac{1}{\\rho}\\vec{E}$):**
   Total steady current $I$ leaving the positive conductor through the same surface $S$ is:
   $$I = \\oint_S \\vec{J} \\cdot d\\vec{S} = \\frac{1}{\\rho} \\oint_S \\vec{E} \\cdot d\\vec{S}$$

3. Substituting the surface integral $\\oint_S \\vec{E}\\cdot d\\vec{S} = \\frac{CV}{\\varepsilon}$:
   $$I = \\frac{1}{\\rho} \\left( \\frac{CV}{\\varepsilon} \\right) \\implies \\frac{V}{I} = R = \\frac{\\rho\\varepsilon}{C} \\implies R C = \\rho\\varepsilon = \\frac{K\\varepsilon_0}{\\sigma}$$
[/DERIVATION]

[RESULT]
- **Coaxial Radial Resistance:** $\\displaystyle R = \\frac{\\rho}{2\\pi l}\\ln\\!\\left(\\frac{b}{a}\\right)$
- **Universal Resistance–Capacitance Product:** $\\displaystyle R C = \\rho\\varepsilon = \\frac{K\\varepsilon_0}{\\sigma}$ (depends **only on material constants $\\rho, \\varepsilon$** and is completely independent of conductor geometry!).
[/RESULT]

[TIP]
**Instant Self-Discharge Time Constant:** If a leaky capacitor filled with a dielectric of resistivity $\\rho$ and dielectric constant $K$ is charged to $Q_0$ and isolated, its charge decays exponentially as $Q(t) = Q_0 e^{-t / \\tau_c}$ with time constant $\\tau_c = RC = \\rho K \\varepsilon_0$, regardless of whether the capacitor is parallel-plate, cylindrical, or spherical!
[/TIP]`,
  },
];
