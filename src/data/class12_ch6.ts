import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciBatteryCell,
  sciCrossB,
  sciDot,
  sciGrid,
  sciPanel,
  sciPill,
  sciResistorPath,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH6_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch6-notes';

const sampleCh6Wave = (
  x0: number,
  yMid: number,
  amp: number,
  periodPx: number,
  cycles: number,
  fn: 'sin' | 'cos'
) => {
  const steps = Math.round(cycles * 48);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * cycles;
    const x = x0 + t * periodPx;
    const y = yMid - amp * (fn === 'sin' ? Math.sin(2 * Math.PI * t) : Math.cos(2 * Math.PI * t));
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 6 (ELECTROMAGNETIC INDUCTION)
   ========================================================================== */
export const CLASS12_CH6_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  FARADAY_LENZ_INDUCTION: {
    caption:
      'Figure 6.1: Faraday’s Law & Lenz’s Law — (a) Moving the North pole of a bar magnet with velocity v⃗ towards a closed coil increases inward flux Φ_B and induces an anticlockwise current (North face) that repels the approaching magnet; (b) Magnetic flux Φ_B = B⃗·A⃗ = B A cosθ',
    svg: sciSvg(
      'c12-ch6-faraday',
      `
      <!-- ==================== (a) LENZ'S LAW ==================== -->
      ${sciPanel(24, 24, 356, 312, '(a) Lenz’s Law:  ε = −N (dΦ<tspan baseline-shift="sub" font-size="75%">B</tspan> / dt)', { accent: SCI_PALETTE.roseDark, titleW: 254 })}

      <!-- Perspective Conducting Coil -->
      <ellipse cx="104" cy="166" rx="30" ry="68" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="2" stroke-dasharray="4,3"/>
      <ellipse cx="116" cy="166" rx="30" ry="68" fill="#eff6ff" fill-opacity="0.45" stroke="${SCI_PALETTE.ink}" stroke-width="3.2"/>

      <!-- Induced Anticlockwise Current Arrow & Polarity -->
      <path d="M 136 112 A 30 68 0 0 1 146 184" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch6-faraday-arr-rose)"/>
      <text x="116" y="80" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">ind</tspan> (Anticlockwise)</text>
      ${sciPill(116, 166, 'N (Face)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 68, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Galvanometer G at bottom -->
      <line x1="104" y1="234" x2="104" y2="294" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      <line x1="128" y1="234" x2="128" y2="294" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      <line x1="104" y1="294" x2="128" y2="294" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      <circle cx="116" cy="294" r="16" fill="#ffffff" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.2"/>
      <text x="116" y="299" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">G</text>

      <!-- Approaching Bar Magnet N - S -->
      <rect x="242" y="144" width="60" height="44" rx="3" fill="url(#c12-ch6-faraday-grad-pole-n)" stroke="${SCI_PALETTE.roseDark}" stroke-width="2.1"/>
      <text x="272" y="173" font-family="${SCI_FONT_SERIF}" font-size="20" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>
      <rect x="302" y="144" width="60" height="44" rx="3" fill="url(#c12-ch6-faraday-grad-pole-s)" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.1"/>
      <text x="332" y="173" font-family="${SCI_FONT_SERIF}" font-size="20" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>

      <!-- Magnet Velocity Vector v (Leftwards) -->
      <line x1="336" y1="120" x2="256" y2="120" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch6-faraday-arr-emerald)"/>
      <text x="296" y="104" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">v⃗ (Approaching)</text>

      <!-- Spreading Magnetic Field Lines -->
      <path d="M 242 154 Q 182 138 74 114" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#c12-ch6-faraday-arr-blue)"/>
      <line x1="242" y1="166" x2="68" y2="166" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#c12-ch6-faraday-arr-blue)"/>
      <path d="M 242 178 Q 182 194 74 218" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#c12-ch6-faraday-arr-blue)"/>

      <rect x="158" y="218" width="140" height="24" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="228" y="235" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B⃗ (Φ_{B} Increasing)</text>

      <rect x="180" y="276" width="166" height="26" rx="13" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.2"/>
      <text x="263" y="294" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Repulsive Force F⃗_{mag} →</text>

      <!-- ==================== (b) MAGNETIC FLUX B . A ==================== -->
      ${sciPanel(396, 24, 220, 312, '(b) Flux  Φ<tspan baseline-shift="sub" font-size="75%">B</tspan> = B⃗ · A⃗', { accent: SCI_PALETTE.blueDark, titleW: 160 })}

      <!-- Tilted Surface Area A -->
      <polygon points="424,228 456,118 524,136 492,246" fill="#dbeafe" fill-opacity="0.58" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.1"/>
      <text x="468" y="216" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Area <tspan font-style="italic">A</tspan></text>

      <!-- Normal Vector A / n-hat -->
      <line x1="474" y1="180" x2="582" y2="180" stroke="${SCI_PALETTE.ink}" stroke-width="2.4" marker-end="url(#c12-ch6-faraday-arr-slate)"/>
      <text x="572" y="202" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">A⃗ (n̂)</text>

      <!-- Magnetic Field Vector B at angle theta -->
      <line x1="474" y1="180" x2="574" y2="112" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch6-faraday-arr-emerald)"/>
      <text x="588" y="114" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- Angle theta -->
      <path d="M 522 180 A 48 48 0 0 0 513 153" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <text x="536" y="166" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">θ</text>

      ${sciPill(506, 294, 'Φ<tspan baseline-shift="sub" font-size="75%">B</tspan> = B A cosθ  (Wb)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 176, h: 26, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  MOTIONAL_EMF_RAILS: {
    caption:
      'Figure 6.2: Motional EMF ε = B l v across a conducting rod PQ of length l sliding with velocity v⃗ on frictionless U-shaped rails in a uniform perpendicular magnetic field B⃗ (⊗ into page)',
    svg: sciSvg(
      'c12-ch6-motional',
      `
      <!-- Uniform Magnetic Field B (into page) -->
      <g opacity="0.65">
        ${sciCrossB(176, 108, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(260, 108, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(344, 108, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(488, 108, 7.5, SCI_PALETTE.light)}

        ${sciCrossB(176, 166, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(260, 166, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(344, 166, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(488, 166, 7.5, SCI_PALETTE.light)}

        ${sciCrossB(176, 224, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(260, 224, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(344, 224, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(488, 224, 7.5, SCI_PALETTE.light)}
      </g>

      <rect x="444" y="38" width="144" height="25" rx="12.5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="516" y="55" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Uniform Field B⃗ (⊗)</text>

      <!-- U-shaped Conducting Rails & Left Load Resistor R -->
      <polyline points="536,80 116,80 116,118" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="3"/>
      ${sciResistorPath(116, 118, 116, 214, { bodyLen: 68, peaks: 5, amp: 9.5, stroke: SCI_PALETTE.ink, strokeWidth: 2.6 })}
      <polyline points="116,214 116,252 536,252" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="3"/>

      <text x="86" y="170" font-family="${SCI_FONT_SERIF}" font-size="17" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">R</text>
      <text x="100" y="74" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">S</text>
      <text x="100" y="268" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">R′</text>

      <!-- Sliding Metallic Rod PQ -->
      <rect x="394" y="66" width="16" height="200" rx="4" fill="url(#c12-ch6-motional-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      ${sciPill(402, 48, 'P (+)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 54, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(402, 282, 'Q (−)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 54, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <!-- Induced Current I (Anticlockwise) -->
      <line x1="402" y1="196" x2="402" y2="118" stroke="${SCI_PALETTE.rose}" stroke-width="2.5" marker-end="url(#c12-ch6-motional-arr-rose)"/>
      <text x="380" y="150" font-family="${SCI_FONT_SERIF}" font-size="16" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I</text>
      <line x1="308" y1="80" x2="218" y2="80" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch6-motional-arr-rose)"/>
      <line x1="218" y1="252" x2="308" y2="252" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch6-motional-arr-rose)"/>

      <!-- Velocity Vector v (Rightwards) -->
      <line x1="414" y1="126" x2="508" y2="126" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch6-motional-arr-emerald)"/>
      <text x="466" y="112" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">v⃗</text>

      <!-- External Force & Magnetic Drag Force -->
      <line x1="414" y1="196" x2="514" y2="196" stroke="${SCI_PALETTE.blue}" stroke-width="2.5" marker-end="url(#c12-ch6-motional-arr-blue)"/>
      ${sciPill(472, 224, 'F⃗_{ext} = I l B', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 100, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      <line x1="390" y1="196" x2="290" y2="196" stroke="${SCI_PALETTE.rose}" stroke-width="2.5" marker-end="url(#c12-ch6-motional-arr-rose)"/>
      ${sciPill(326, 224, 'F⃗_{B} = I(l⃗ × B⃗)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 112, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      <!-- Length l Vertical Dimension -->
      <line x1="564" y1="146" x2="564" y2="83" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-motional-arr-muted)"/>
      <line x1="564" y1="186" x2="564" y2="249" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-motional-arr-muted)"/>
      ${sciPill(564, 166, 'l', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 26, h: 22, fontSize: 15.5, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Bottom x(t) Bracket & Induced EMF Badge -->
      <line x1="116" y1="266" x2="116" y2="322" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="402" y1="296" x2="402" y2="322" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="230" y1="312" x2="119" y2="312" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-motional-arr-muted)"/>
      <line x1="288" y1="312" x2="399" y2="312" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-motional-arr-muted)"/>
      ${sciPill(259, 312, 'x(t)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 46, h: 22, fontSize: 14.5, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}
      ${sciPill(516, 312, 'Motional EMF: ε = B l v', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 158, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  ROTATING_ROD_EMF: {
    caption:
      'Figure 6.3: Metallic rod OP of length L rotating with angular velocity ω in a uniform perpendicular magnetic field B⃗ (⊗ into page); an element dr at radius r moves with speed v = ωr, inducing ε = ½ B ω L² between center O and rim P',
    svg: sciSvg(
      'c12-ch6-rotemf',
      `
      <!-- Circular Rim swept by Rod OP -->
      <circle cx="174" cy="180" r="106" fill="#f8fafc" stroke="${SCI_PALETTE.muted}" stroke-width="2" stroke-dasharray="6,4"/>

      <!-- Uniform B Crosses inside Rim -->
      <g opacity="0.65">
        ${sciCrossB(118, 122, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(228, 122, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(118, 236, 7.5, SCI_PALETTE.light)}
        ${sciCrossB(228, 236, 7.5, SCI_PALETTE.light)}
      </g>
      <rect x="64" y="46" width="66" height="24" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="97" y="63" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">B⃗ (⊗)</text>

      <!-- Rotating Metallic Rod OP -->
      <line x1="174" y1="180" x2="280" y2="180" stroke="${SCI_PALETTE.ink}" stroke-width="7" stroke-linecap="round"/>

      <!-- Elemental strip dr at radius r -->
      <rect x="220" y="174" width="20" height="12" rx="2" fill="#fde68a" stroke="${SCI_PALETTE.amberDark}" stroke-width="2"/>
      <text x="230" y="203" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">dr</text>

      <!-- Tangential velocity vector v(r) = omega * r -->
      <line x1="230" y1="172" x2="230" y2="104" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch6-rotemf-arr-emerald)"/>
      ${sciPill(230, 86, 'v⃗(r) = ωr', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 78, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      <!-- Angular speed omega arc -->
      <path d="M 294 156 A 120 120 0 0 0 264 88" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch6-rotemf-arr-rose)"/>
      <text x="304" y="118" font-family="${SCI_FONT_SERIF}" font-size="17" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">ω</text>

      <!-- Center O(+) and Rim P(-) -->
      ${sciDot(174, 180, SCI_PALETTE.rose, 5)}
      <text x="150" y="196" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">O (+)</text>
      ${sciDot(280, 180, SCI_PALETTE.blue, 5)}
      <text x="304" y="185" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">P (−)</text>

      <!-- Radius r and Total Length L dimensions -->
      <line x1="174" y1="226" x2="226" y2="226" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch6-rotemf-arr-blue)"/>
      <text x="202" y="242" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">r</text>

      <line x1="202" y1="264" x2="177" y2="264" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch6-rotemf-arr-muted)"/>
      <line x1="252" y1="264" x2="277" y2="264" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch6-rotemf-arr-muted)"/>
      ${sciPill(227, 264, 'Length L', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 68, h: 20, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Right Derivation Summary Panel -->
      ${sciPanel(344, 42, 268, 274, 'Rotational Motional EMF', { accent: SCI_PALETTE.ink, titleW: 210 })}

      <rect x="360" y="90" width="236" height="46" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="478" y="118" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">• Elemental: dε = B v(r) dr = B ω r dr</text>

      <rect x="360" y="148" width="236" height="48" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="478" y="177" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">• Total EMF: ε = ½ B ω L²</text>

      <rect x="360" y="208" width="236" height="48" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="478" y="237" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">• Frequency ν: ε = B (π L²) ν</text>

      <text x="478" y="290" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">(Same EMF across any number of spokes N)</text>
    `
    ),
  },

  SELF_INDUCTANCE_SOLENOID: {
    caption:
      'Figure 6.4: Self-Inductance of a Long Solenoid of cross-section A, length l, and turn density n = N/l — a time-varying current I(t) produces magnetic flux Φ_B = μ₀ n I A through each turn, yielding L = μ₀ n² A l',
    svg: sciSvg(
      'c12-ch6-selfind',
      `
      <!-- Back EMF Arrow Opposing dI/dt > 0 -->
      <line x1="406" y1="68" x2="234" y2="68" stroke="${SCI_PALETTE.blue}" stroke-width="2.6" marker-end="url(#c12-ch6-selfind-arr-blue)"/>
      ${sciPill(320, 46, 'Back EMF:  ε = −L (dI / dt)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 196, h: 25, fontSize: 14.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Shaded Solenoid Core Cylinder -->
      <rect x="136" y="118" width="356" height="96" fill="url(#c12-ch6-selfind-grad-metal)" stroke="${SCI_PALETTE.muted}" stroke-width="2"/>
      <ellipse cx="136" cy="166" rx="16" ry="48" fill="#e2e8f0" stroke="${SCI_PALETTE.muted}" stroke-width="2"/>
      <ellipse cx="492" cy="166" rx="16" ry="48" fill="#f1f5f9" stroke="${SCI_PALETTE.muted}" stroke-width="2"/>
      ${sciPill(492, 166, 'A', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 26, h: 22, fontSize: 15, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- Uniform Interior Magnetic Field B -->
      <line x1="88" y1="142" x2="546" y2="142" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" stroke-dasharray="6,3" marker-end="url(#c12-ch6-selfind-arr-emerald)"/>
      <line x1="88" y1="166" x2="546" y2="166" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch6-selfind-arr-emerald)"/>
      <line x1="88" y1="190" x2="546" y2="190" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" stroke-dasharray="6,3" marker-end="url(#c12-ch6-selfind-arr-emerald)"/>
      <rect x="498" y="90" width="102" height="25" rx="12.5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="549" y="107" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗ = μ₀ n I î</text>

      <!-- Helical Windings -->
      <path d="M 156 214 C 166 102, 186 102, 196 214 C 206 102, 226 102, 236 214 C 246 102, 266 102, 276 214 C 286 102, 306 102, 316 214 C 326 102, 346 102, 356 214 C 366 102, 386 102, 396 214 C 406 102, 426 102, 436 214 C 446 102, 466 102, 476 214" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Input / Output Current Leads -->
      <polyline points="84,248 156,248 156,214" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      <line x1="88" y1="248" x2="138" y2="248" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch6-selfind-arr-rose)"/>
      <text x="114" y="236" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I(t) ↑</text>

      <polyline points="476,214 476,248 544,248" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      <line x1="488" y1="248" x2="540" y2="248" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch6-selfind-arr-rose)"/>

      <!-- Dimension Bracket Length l -->
      <line x1="136" y1="258" x2="136" y2="294" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="492" y1="258" x2="492" y2="294" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="234" y1="284" x2="139" y2="284" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-selfind-arr-muted)"/>
      <line x1="394" y1="284" x2="489" y2="284" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-selfind-arr-muted)"/>
      ${sciPill(314, 284, 'Length l   (N = n l turns)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 160, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Self Inductance Formula Footer -->
      ${sciPill(314, 318, 'Self-Inductance:   L = μ₀ n² A l = μ₀ N² A / l', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 280, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  INDUCTOR_ENERGY_STORAGE: {
    caption:
      'Figure 6.5: Magnetic Energy Stored in an Inductor — (a) External battery doing work dW = L i di against back EMF ε = −L(di/dt), and (b) Linear i–(Li) graph whose shaded triangular area equals U_B = ½ L I² = (B² / 2μ₀)(A l)',
    svg: sciSvg(
      'c12-ch6-energy',
      `
      <!-- ==================== (a) CIRCUIT WORK AGAINST BACK EMF ==================== -->
      ${sciPanel(24, 24, 296, 312, '(a) Work: dW = |ε| i dt = L i di', { accent: SCI_PALETTE.roseDark, titleW: 230 })}

      <!-- Polarity / Back EMF Label -->
      ${sciPill(172, 96, 'Inductor L   (+  ε = L di/dt  −)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 204, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Coil Symbol -->
      <line x1="64" y1="154" x2="108" y2="154" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      <path d="M 108 154 A 16 22 0 0 1 140 154 A 16 22 0 0 1 172 154 A 16 22 0 0 1 204 154 A 16 22 0 0 1 236 154" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="3.2"/>
      <line x1="236" y1="154" x2="280" y2="154" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>

      <!-- Current arrow i(t) -->
      <line x1="66" y1="138" x2="102" y2="138" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch6-energy-arr-rose)"/>
      <text x="84" y="128" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">i(t) ↑</text>

      <!-- Bottom Loop + DC Source -->
      <line x1="64" y1="154" x2="64" y2="238" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="280" y1="154" x2="280" y2="238" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="64" y1="238" x2="165" y2="238" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciBatteryCell(172, 238, { posOnLeft: true, height: 34, gap: 11 })}
      <line x1="179" y1="238" x2="280" y2="238" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <text x="172" y="268" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">DC Supply Battery</text>

      <!-- Energy Density Pill -->
      ${sciPill(172, 304, 'Energy Density  u<tspan baseline-shift="sub" font-size="75%">B</tspan> = B² / (2μ<tspan baseline-shift="sub" font-size="75%">0</tspan>)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 204, h: 26, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) LINEAR GRAPH AREA = 1/2 L I^2 ==================== -->
      ${sciPanel(336, 24, 280, 312, '(b) Stored Energy U = ½ L I²', { accent: SCI_PALETTE.blueDark, titleW: 210 })}
      ${sciGrid(386, 86, 578, 258, 4, 4)}

      <!-- Shaded Area Under Graph -->
      <polygon points="386,258 524,258 524,122" fill="url(#c12-ch6-energy-grad-area-blue)" stroke="none"/>
      <!-- Elemental work strip L i di -->
      <rect x="456" y="189" width="12" height="69" fill="#93c5fd" fill-opacity="0.55" stroke="${SCI_PALETTE.blue}" stroke-width="1"/>
      <text x="462" y="276" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">di</text>

      <!-- Axes -->
      <line x1="386" y1="258" x2="594" y2="258" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch6-energy-arr-slate)"/>
      <text x="602" y="276" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">Current <tspan font-style="italic">i</tspan></text>
      <line x1="386" y1="258" x2="386" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch6-energy-arr-slate)"/>
      <text x="396" y="88" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">NΦ<tspan baseline-shift="sub" font-size="75%">B</tspan> = L i</text>

      <!-- Graph Line & Boundary -->
      <line x1="386" y1="258" x2="524" y2="122" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>
      <line x1="524" y1="122" x2="524" y2="258" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" stroke-dasharray="4,3"/>
      ${sciDot(524, 122, SCI_PALETTE.blue, 4.5)}
      <text x="524" y="276" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">I</text>

      ${sciPill(490, 224, 'Area = ½ L I²', { color: SCI_PALETTE.blueDark, bg: '#ffffff', border: '#93c5fd', w: 94, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      <text x="476" y="306" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">U<tspan baseline-shift="sub" font-size="75%">B</tspan> = ∫ L i di = ½ L I²</text>
    `
    ),
  },

  MUTUAL_INDUCTANCE_COAXIAL_SOLENOIDS: {
    caption:
      'Figure 6.6: Two Long Coaxial Solenoids S₁ (inner radius r₁, n₁ turns/m) and S₂ (outer radius r₂, n₂ turns/m) of common length l — current I₂ in S₂ produces uniform field B₂ = μ₀ n₂ I₂ inside S₁, yielding M₁₂ = M₂₁ = μ₀ n₁ n₂ (πr₁²) l',
    svg: sciSvg(
      'c12-ch6-mutual',
      `
      <!-- ==================== (a) COAXIAL SOLENOIDS LONGITUDINAL ==================== -->
      ${sciPanel(24, 24, 370, 312, '(a) Coaxial Solenoids S₁ (Inner) & S₂ (Outer)', { accent: SCI_PALETTE.blueDark, titleW: 274 })}

      <!-- Outer Solenoid S2 (radius r2) -->
      <rect x="66" y="98" width="286" height="140" rx="6" fill="#eff6ff" fill-opacity="0.52" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" stroke-dasharray="6,3"/>
      ${sciPill(209, 82, 'Outer S₂  (r₂, N₂ = n₂ l, I₂)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 192, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Inner Solenoid S1 (radius r1) -->
      <rect x="66" y="132" width="286" height="72" rx="4" fill="#fff1f2" fill-opacity="0.72" stroke="${SCI_PALETTE.rose}" stroke-width="2.4"/>
      <text x="209" y="154" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Inner S₁  (r₁, N₁ = n₁ l, I₁)</text>

      <!-- Radius Markers r1 and r2 -->
      <line x1="352" y1="168" x2="352" y2="101" stroke="${SCI_PALETTE.blue}" stroke-width="1.9" marker-end="url(#c12-ch6-mutual-arr-blue)"/>
      <text x="364" y="122" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="start">r₂</text>
      <line x1="66" y1="168" x2="66" y2="135" stroke="${SCI_PALETTE.rose}" stroke-width="1.9" marker-end="url(#c12-ch6-mutual-arr-rose)"/>
      <text x="54" y="152" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">r₁</text>

      <!-- Uniform Magnetic Field B2 Inside -->
      <line x1="48" y1="176" x2="372" y2="176" stroke="${SCI_PALETTE.emerald}" stroke-width="2.6" marker-end="url(#c12-ch6-mutual-arr-emerald)"/>
      <rect x="148" y="188" width="122" height="24" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="209" y="205" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗₂ = μ₀ n₂ I₂ î</text>

      <!-- Common Length Bracket -->
      <line x1="66" y1="242" x2="66" y2="294" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="352" y1="242" x2="352" y2="294" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="146" y1="284" x2="69" y2="284" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-mutual-arr-muted)"/>
      <line x1="272" y1="284" x2="349" y2="284" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch6-mutual-arr-muted)"/>
      ${sciPill(209, 284, 'Common Length l', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 122, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) CROSS-SECTION EFFECTIVE FLUX AREA ==================== -->
      ${sciPanel(410, 24, 206, 312, '(b) Area  A<tspan baseline-shift="sub" font-size="75%">eff</tspan> = πr₁²', { accent: SCI_PALETTE.roseDark, titleW: 158 })}

      <!-- Outer Circle r2 -->
      <circle cx="513" cy="158" r="68" fill="#eff6ff" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" stroke-dasharray="5,3"/>
      <line x1="513" y1="158" x2="567" y2="118" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch6-mutual-arr-blue)"/>
      <text x="556" y="146" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">r₂</text>

      <!-- Inner Circle r1 (Effective Area) -->
      <circle cx="513" cy="158" r="38" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2.4"/>
      <line x1="513" y1="158" x2="513" y2="122" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch6-mutual-arr-rose)"/>
      <text x="500" y="144" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">r₁</text>
      ${sciDot(513, 158, SCI_PALETTE.ink, 3.5)}

      ${sciPill(513, 266, 'M₁₂ = M₂₁ = μ₀ n₁ n₂ (πr₁²) l', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 184, h: 26, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      <text x="513" y="302" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">(Depends on inner radius r₁)</text>
    `
    ),
  },

  AC_GENERATOR_WAVEFORM: {
    caption:
      'Figure 6.7: AC Generator — (a) Armature coil ABCD of N turns and area A rotating with angular speed ω in uniform magnetic field B⃗ between N–S poles with slip rings R₁, R₂ and brushes B₁, B₂; (b) Sinusoidal induced EMF ε(t) = ε₀ sin(ωt)',
    svg: sciSvg(
      'c12-ch6-acgen',
      `
      <!-- ==================== (a) AC GENERATOR SCHEMATIC ==================== -->
      ${sciPanel(24, 24, 296, 312, '(a) AC Generator (Slip Rings & Brushes)', { accent: SCI_PALETTE.roseDark, titleW: 238 })}

      <!-- Shaded Magnetic Poles N and S -->
      <rect x="36" y="92" width="44" height="92" rx="6" fill="url(#c12-ch6-acgen-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="58" y="146" font-family="${SCI_FONT_SERIF}" font-size="22" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">N</text>

      <rect x="264" y="92" width="44" height="92" rx="6" fill="url(#c12-ch6-acgen-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="286" y="146" font-family="${SCI_FONT_SERIF}" font-size="22" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">S</text>

      <!-- Uniform B Field Lines -->
      <line x1="86" y1="114" x2="256" y2="114" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#c12-ch6-acgen-arr-emerald)"/>
      <line x1="86" y1="162" x2="256" y2="162" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#c12-ch6-acgen-arr-emerald)"/>
      <text x="242" y="106" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>

      <!-- 3D Rotating Copper Armature Coil ABCD -->
      <polygon points="122,172 136,88 218,100 204,184" fill="#fef3c7" fill-opacity="0.65" stroke="${SCI_PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <text x="113" y="176" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">A</text>
      <text x="128" y="84" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">B</text>
      <text x="225" y="98" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">C</text>
      <text x="212" y="188" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">D</text>

      <!-- Rotation Axis & Omega Arrow -->
      <line x1="172" y1="68" x2="172" y2="262" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <path d="M 152 72 A 22 8 0 1 1 192 72" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch6-acgen-arr-rose)"/>
      <text x="206" y="76" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">ω</text>

      <!-- Lead Extensions Down to Slip Rings R1 & R2 -->
      <line x1="146" y1="176" x2="146" y2="212" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>
      <line x1="198" y1="184" x2="198" y2="242" stroke="${SCI_PALETTE.ink}" stroke-width="1.8"/>

      <!-- Slip Rings R1, R2 and Carbon Brushes B1, B2 -->
      <ellipse cx="172" cy="212" rx="26" ry="7.5" fill="none" stroke="${SCI_PALETTE.amber}" stroke-width="2.8"/>
      <rect x="134" y="207" width="12" height="10" rx="1.5" fill="${SCI_PALETTE.ink}"/>
      <text x="130" y="201" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">B₁</text>
      <text x="205" y="216" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="start">R₁</text>

      <ellipse cx="172" cy="242" rx="26" ry="7.5" fill="none" stroke="${SCI_PALETTE.amber}" stroke-width="2.8"/>
      <rect x="198" y="237" width="12" height="10" rx="1.5" fill="${SCI_PALETTE.ink}"/>
      <text x="213" y="233" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">B₂</text>
      <text x="138" y="246" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="end">R₂</text>

      <!-- External Circuit & Load Resistor R -->
      <polyline points="134,212 88,212 88,290 128,290" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      ${sciResistorPath(128, 290, 216, 290, { bodyLen: 56, peaks: 5, amp: 7, stroke: SCI_PALETTE.ink, strokeWidth: 2.1 })}
      <polyline points="216,290 256,290 256,242 210,242" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2"/>
      <text x="172" y="318" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Load <tspan font-style="italic">R</tspan></text>

      <!-- ==================== (b) SINUSOIDAL EMF WAVEFORM ==================== -->
      ${sciPanel(336, 24, 280, 312, '(b) ε(t) = N B A ω sin(ωt) = ε₀ sin(ωt)', { accent: SCI_PALETTE.blueDark, titleW: 244 })}
      ${sciGrid(388, 90, 588, 242, 4, 4)}

      <!-- Axes -->
      <line x1="380" y1="166" x2="594" y2="166" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch6-acgen-arr-slate)"/>
      <line x1="388" y1="248" x2="388" y2="78" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch6-acgen-arr-slate)"/>
      <text x="594" y="185" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">ωt</text>

      <!-- Sinusoidal Induced EMF Curve (red) -->
      <path d="${sampleCh6Wave(388, 166, 62, 160, 1.22, 'sin')}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.8"/>

      <!-- Cosine Magnetic Flux Curve (blue dashed) -->
      <path d="${sampleCh6Wave(388, 166, 54, 160, 1.22, 'cos')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2" stroke-dasharray="5,3"/>

      <!-- Peak Level Guides -->
      <line x1="388" y1="104" x2="428" y2="104" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="378" y="109" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">+ε₀</text>
      <text x="378" y="232" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">−ε₀</text>

      <!-- Quarter Period Ticks (T = 160px) -->
      <text x="428" y="184" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">T/4</text>
      <text x="468" y="184" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">T/2</text>
      <text x="508" y="184" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">3T/4</text>
      <text x="548" y="184" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">T</text>

      <!-- Legend Cards -->
      ${sciPill(410, 294, '— ε(t) = ε₀ sin(ωt)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 118, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(540, 294, '-- Φ<tspan baseline-shift="sub" font-size="75%">B</tspan>(t) = Φ₀ cos(ωt)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 126, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 6 ENTRIES (7 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH6_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     1. CORE DERIVATIONS (7 REQUIRED RATIONALIZED CBSE DERIVATIONS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-6-der-1',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.1 Faraday’s Laws of Electromagnetic Induction, Lenz’s Law & Conservation of Energy',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
1. **Faraday’s First Law:** Whenever the magnetic flux $\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$ linked with a closed circuit changes with time, an electromotive force (EMF) is induced in the circuit, which lasts only as long as the change in magnetic flux continues.
2. **Faraday’s Second Law:** The magnitude of the induced EMF is directly proportional to the time rate of change of magnetic flux linked with the circuit: $|\\varepsilon| = N\\left|\\frac{d\\Phi_B}{dt}\\right|$.
3. **Lenz’s Law:** The polarity of the induced EMF is always such that it tends to produce a current that **opposes the change in magnetic flux** that produced it:
$$\\varepsilon = -N\\frac{d\\Phi_B}{dt}$$
[/STATEMENT]

[DIAGRAM:FARADAY_LENZ_INDUCTION]

[DERIVATION]
**1. Magnetic Flux Linked with a Coil:**
For a planar coil of area $\\vec{A} = A\\,\\hat{n}$ placed in a uniform magnetic field $\\vec{B}$ such that the normal $\\hat{n}$ makes an angle $\\theta$ with $\\vec{B}$, the magnetic flux through one turn is:
$$\\Phi_B = \\vec{B}\\cdot\\vec{A} = B A \\cos\\theta \\quad (\\text{SI unit: Weber, } 1\\text{ Wb} = 1\\text{ T m}^2)$$
Thus, $\\Phi_B$ can be changed by varying (i) magnetic field strength $B(t)$, (ii) enclosed area $A(t)$, or (iii) orientation angle $\\theta(t) = \\omega t$.

---

**2. Induced EMF, Induced Current ($I$), and Induced Charge ($\\Delta Q$):**
For a closely wound coil of $N$ turns and total resistance $R$:
- **Induced EMF:**
  $$\\varepsilon = -N\\frac{d\\Phi_B}{dt}$$
- **Instantaneous Induced Current:**
  $$I = \\frac{|\\varepsilon|}{R} = \\frac{N}{R}\\left|\\frac{d\\Phi_B}{dt}\\right|$$
- **Total Induced Charge ($\\Delta Q$) Flowing in Time Interval $\\Delta t$:**
  Since $I = \\frac{dQ}{dt}$, integrating over the time interval $\\Delta t$ during which the flux per turn changes by $\\Delta\\Phi_B$:
  $$\\Delta Q = \\int I\\,dt = \\frac{N}{R}\\int d\\Phi_B = \\frac{N\\,|\\Delta\\Phi_B|}{R} = \\frac{\\text{Total Change in Flux Linkage}}{\\text{Resistance}}$$
  Crucially, the total induced charge $\\Delta Q$ depends **only on the net change in magnetic flux** $\\Delta\\Phi_B$ and is **independent of the time rate** $\\Delta t$ at which the flux changes.

---

**3. Lenz’s Law as a Direct Consequence of Conservation of Energy:**
- When the North pole ($N$) of a bar magnet is pushed towards a closed coil with velocity $\\vec{v}$ (Figure 6.1a), the inward magnetic flux increases. By Lenz’s law, an **anticlockwise current** is induced in the coil face, making it behave as an **induced North pole** that exerts a repulsive force $\\vec{F}_{\\text{mag}}$ on the approaching magnet.
- Similarly, when the North pole is pulled away, a **clockwise current** (induced South pole) attracts the receding magnet.
- In both cases, an external agent must perform **mechanical work** $dW_{\\text{mech}} = \\vec{F}_{\\text{ext}}\\cdot d\\vec{x}$ against the opposing magnetic force. This mechanical work is converted into **electrical energy (Joule heat $I^2 R\\,dt$)** in the coil.
- **Proof by Contradiction:** If the induced current instead aided the motion of the magnet (inducing a South pole on approach), the magnet would accelerate towards the coil without any external work, generating both kinetic energy and electrical heat out of nothing — violating the **Law of Conservation of Energy**.
[/DERIVATION]

[RESULT]
$$\\varepsilon = -N\\frac{d\\Phi_B}{dt}, \\qquad I = \\frac{N}{R}\\left|\\frac{d\\Phi_B}{dt}\\right|, \\qquad \\Delta Q = \\frac{N\\,|\\Delta\\Phi_B|}{R}$$
[/RESULT]`,
  },

  {
    id: 'xii-6-der-2',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.2 Motional EMF Across a Straight Conductor Moving in a Uniform Magnetic Field (Flux Rule & Lorentz Force Proofs)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
When a straight conducting rod $PQ$ of length $l$ moves with constant velocity $\\vec{v}$ perpendicular to both its own length and a uniform magnetic field $\\vec{B}$, a **motional EMF** is induced across its ends given by:
$$\\varepsilon = B l v$$
More generally, for arbitrary orientations of $\\vec{B}$, $\\vec{l}$, and $\\vec{v}$, $\\varepsilon = (\\vec{v} \\times \\vec{B})\\cdot\\vec{l}$.
[/STATEMENT]

[DIAGRAM:MOTIONAL_EMF_RAILS]

[DERIVATION]
Consider a straight conductor $PQ$ of length $l$ free to slide on frictionless rectangular U-shaped conducting rails $PSR'Q$ placed in a uniform perpendicular magnetic field $\\vec{B}$ directed into the page ($\\otimes$), as shown in Figure 6.2.

**Method I: Derivation Using Faraday’s Flux Rule**
1. **Instantaneous Magnetic Flux Linked with Loop $PSR'QP$:**
   At any instant when the rod $PQ$ is at distance $x$ from the fixed end $SR'$, the area enclosed by the rectangular loop is $A = l x$. Since $\\vec{B} \\parallel \\vec{A}$ ($\\theta = 0^\\circ$):
   $$\\Phi_B = B A = B l x$$

2. **Time Rate of Change of Magnetic Flux:**
   As the rod moves with speed $v = \\frac{dx}{dt}$, the induced motional EMF has magnitude:
   $$|\\varepsilon| = \\frac{d\\Phi_B}{dt} = \\frac{d}{dt}(B l x) = B l \\frac{dx}{dt} = B l v$$

---

**Method II: Microscopic Derivation Using Lorentz Force on Free Electrons**
1. **Magnetic Lorentz Force on Mobile Charge Carriers:**
   As the rod $PQ$ moves to the right with velocity $\\vec{v}$, every free charge carrier $q$ inside the rod moves with velocity $\\vec{v}$ perpendicular to $\\vec{B}$ and experiences a magnetic Lorentz force along the rod (from $Q$ to $P$ for positive charge, or pushing free electrons $-e$ towards end $Q$):
   $$F_B = q v B \\sin 90^\\circ = q v B$$

2. **Electrostatic Steady-State Equilibrium:**
   Accumulation of positive charge at end $P$ and negative charge at end $Q$ sets up an internal electrostatic field $\\vec{E}$ directed from $P$ to $Q$. Charge separation ceases when the downward electrostatic force $F_E = q E$ balances the upward magnetic force $F_B = q v B$:
   $$q E = q v B \\implies E = v B$$
   The resulting potential difference (motional EMF) between ends $P$ and $Q$ separated by length $l$ is:
   $$\\varepsilon = V_P - V_Q = E l = B l v$$

---

**3. Mechanical Power Input vs. Joule Thermal Power Dissipation (Energy Conservation):**
If the loop has total resistance $R$, the induced current is $I = \\frac{\\varepsilon}{R} = \\frac{B l v}{R}$.
- **Opposing Magnetic Drag Force on Rod $PQ$:**
  $$F_B = I l B = \\left(\\frac{B l v}{R}\\right) l B = \\frac{B^2 l^2 v}{R} \\quad (\\text{directed opposite to } \\vec{v})$$
- **Mechanical Power Delivered by External Pulling Force ($F_{\\text{ext}} = F_B$):**
  $$P_{\\text{mech}} = F_{\\text{ext}} v = \\left(\\frac{B^2 l^2 v}{R}\\right)v = \\frac{B^2 l^2 v^2}{R}$$
- **Electrical Power Dissipated as Joule Heat in Resistor $R$:**
  $$P_{\\text{Joule}} = I^2 R = \\left(\\frac{B l v}{R}\\right)^2 R = \\frac{B^2 l^2 v^2}{R} = P_{\\text{mech}}$$
Thus, mechanical power input is completely converted into electrical power and thermal dissipation.
[/DERIVATION]

[RESULT]
$$\\varepsilon = B l v, \\qquad I = \\frac{B l v}{R}, \\qquad F_{\\text{ext}} = \\frac{B^2 l^2 v}{R}, \\qquad P_{\\text{mech}} = P_{\\text{Joule}} = \\frac{B^2 l^2 v^2}{R}$$
[/RESULT]`,
  },

  {
    id: 'xii-6-der-3',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.3 Motional EMF Induced in a Conducting Rod Rotating in a Uniform Magnetic Field',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
When a metallic rod $OP$ of length $L$ rotates with constant angular velocity $\\omega$ (or frequency $\\nu$) about one end $O$ in a plane perpendicular to a uniform magnetic field $\\vec{B}$, the motional EMF induced between its pivot $O$ and outer tip $P$ is:
$$\\varepsilon = \\frac{1}{2} B \\omega L^2 = B (\\pi L^2) \\nu$$
[/STATEMENT]

[DIAGRAM:ROTATING_ROD_EMF]

[DERIVATION]
Consider a straight conducting rod $OP$ of length $L$ pivoted at end $O$ and rotating with uniform angular velocity $\\omega$ in a plane perpendicular to a uniform magnetic field $\\vec{B}$ directed into the page ($\\otimes$), as shown in Figure 6.3.

**Method I: Integration Over Infinitesimal Radial Elements $dr$**
1. **Linear Speed of an Element $dr$ at Distance $r$ from Pivot $O$:**
   Because different points along the rotating rod move with different linear speeds, consider an infinitesimal element of length $dr$ located at distance $r$ from the pivot $O$. Its linear velocity is tangential and has magnitude:
   $$v(r) = \\omega r$$

2. **Elemental Motional EMF ($d\\varepsilon$):**
   Since $\\vec{B}$, $\\vec{v}(r)$, and $d\\vec{r}$ are mutually perpendicular, the motional EMF induced across the infinitesimal element $dr$ is:
   $$d\\varepsilon = B\\,v(r)\\,dr = B (\\omega r)\\,dr$$

3. **Integrating from Center $r = 0$ to Rim $r = L$:**
   $$\\varepsilon = \\int_0^L d\\varepsilon = B \\omega \\int_0^L r\\,dr = B \\omega \\left[\\frac{r^2}{2}\\right]_0^L = \\frac{1}{2} B \\omega L^2$$
   Using $\\omega = 2\\pi\\nu$, where $\\nu$ is the rotational frequency in revolutions per second:
   $$\\varepsilon = \\frac{1}{2} B (2\\pi\\nu) L^2 = B (\\pi L^2) \\nu$$

---

**Method II: Verification via Faraday’s Flux-Area Swept Rule**
In one complete time period $T = \\frac{1}{\\nu} = \\frac{2\\pi}{\\omega}$, the rod of length $L$ sweeps out a full circular area $\\Delta A = \\pi L^2$ and cuts a total magnetic flux $\\Delta\\Phi_B = B(\\pi L^2)$:
$$\\varepsilon = \\frac{\\Delta\\Phi_B}{T} = \\frac{B(\\pi L^2)}{2\\pi / \\omega} = \\frac{1}{2} B \\omega L^2 = B (\\pi L^2) \\nu$$
[/DERIVATION]

[RESULT]
$$\\varepsilon = \\frac{1}{2} B \\omega L^2 = B \\pi L^2 \\nu = \\frac{B L v_{\\text{tip}}}{2}$$
[/RESULT]

[TIP]
**Rotating Wheel with $N$ Metallic Spokes:** If a bicycle wheel has $N$ conducting spokes each of length $L$ connecting the central axle $O$ to the metallic rim, all $N$ spokes act as **identical EMF cells ($\\varepsilon = \\frac{1}{2}B\\omega L^2$) connected in parallel** between the axle and the rim. Therefore, the net EMF across the axle and rim remains $\\frac{1}{2}B\\omega L^2$, **independent of the number of spokes $N$**!
[/TIP]`,
  },

  {
    id: 'xii-6-der-4',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.4 Self-Induction, Self-Inductance of a Long Solenoid & Effect of Core Material',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
**Self-Induction** is the phenomenon in which a time-varying electric current $I(t)$ in a coil induces a **back EMF** $\\varepsilon = -L\\frac{dI}{dt}$ in the coil itself that opposes the change in current. For a long closely wound solenoid of length $l$, cross-sectional area $A$, and $N = n l$ turns filled with a medium of relative permeability $\\mu_r$, the **self-inductance $L$** is:
$$L = \\mu_0 \\mu_r n^2 A l = \\frac{\\mu_0 \\mu_r N^2 A}{l}$$
[/STATEMENT]

[DIAGRAM:SELF_INDUCTANCE_SOLENOID]

[DERIVATION]
**1. Definition of Coefficient of Self-Induction ($L$):**
For any isolated rigid coil of $N$ turns carrying current $I$, the magnetic field $B$ at every point is directly proportional to $I$. Hence, the total **magnetic flux linkage** $N\\Phi_B$ through the coil is directly proportional to the current $I$:
$$N\\Phi_B \\propto I \\implies N\\Phi_B = L I$$
where $L = \\frac{N\\Phi_B}{I}$ is the **self-inductance** of the coil (SI unit: **Henry**, $1\\text{ H} = 1\\text{ Wb A}^{-1} = 1\\text{ V s A}^{-1} = 1\\text{ }\\Omega\\text{ s}$).
Differentiating with respect to time $t$ and applying Faraday’s law gives the self-induced **back EMF**:
$$\\varepsilon = -\\frac{d(N\\Phi_B)}{dt} = -L\\frac{dI}{dt}$$

---

**2. Derivation of Self-Inductance of a Long Air-Core Solenoid:**
Consider a long solenoid of length $l$, uniform cross-sectional area $A$ ($l \\gg \\sqrt{A}$), and $n = \\frac{N}{l}$ turns per unit length carrying current $I$ (Figure 6.4).
1. **Uniform Magnetic Field Inside the Solenoid:**
   $$B = \\mu_0 n I$$
2. **Magnetic Flux Through a Single Turn:**
   $$\\Phi_B = B A = (\\mu_0 n I) A$$
3. **Total Flux Linkage ($N\\Phi_B$) for All $N = n l$ Turns:**
   $$N\\Phi_B = (n l)(\\mu_0 n I A) = (\\mu_0 n^2 A l) I$$
4. **Comparing with $N\\Phi_B = L I$:**
   $$L = \\mu_0 n^2 A l = \\mu_0 \\left(\\frac{N}{l}\\right)^2 A l = \\frac{\\mu_0 N^2 A}{l}$$

---

**3. Effect of Inserting a Magnetic Core of Relative Permeability $\\mu_r$:**
If the interior of the solenoid is filled with a soft-iron or ferromagnetic core of relative permeability $\\mu_r = \\frac{\\mu}{\\mu_0}$, the internal magnetic field increases to $B = \\mu_0 \\mu_r n I$, so the self-inductance increases by a factor of $\\mu_r$:
$$L = \\mu_0 \\mu_r n^2 A l = \\frac{\\mu_0 \\mu_r N^2 A}{l}$$
[/DERIVATION]

[RESULT]
$$N\\Phi_B = L I, \\qquad \\varepsilon = -L\\frac{dI}{dt}, \\qquad L = \\mu_0 \\mu_r n^2 A l = \\frac{\\mu_0 \\mu_r N^2 A}{l}$$
[/RESULT]

[TIP]
**Self-Inductance as Electrical Inertia:** Just as mass $m$ in mechanics opposes any change in velocity ($F = -m\\frac{dv}{dt}$), self-inductance $L$ in electromagnetism opposes any change in current ($\\varepsilon = -L\\frac{dI}{dt}$), earning it the name **electromagnetic inertia**.
[/TIP]`,
  },

  {
    id: 'xii-6-der-5',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.5 Magnetic Potential Energy Stored in an Inductor & Magnetic Energy Density (u_B = B² / 2μ₀)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
The magnetic potential energy $U_B$ stored in an inductor of self-inductance $L$ carrying a steady current $I$, and the **magnetic energy density** $u_B$ (energy per unit volume) stored in a magnetic field $\\vec{B}$ in free space, are given by:
$$U_B = \\frac{1}{2} L I^2, \\qquad u_B = \\frac{U_B}{\\text{Volume}} = \\frac{B^2}{2\\mu_0}$$
[/STATEMENT]

[DIAGRAM:INDUCTOR_ENERGY_STORAGE]

[DERIVATION]
**Part A: Magnetic Energy Stored in an Inductor ($U_B = \\frac{1}{2} L I^2$)**
1. **Instantaneous Power and Work Done Against Back EMF:**
   When a current $i(t)$ is being established in an inductor $L$, the growing flux induces a back EMF $\\varepsilon = -L\\frac{di}{dt}$ opposing the current growth. To drive charge $dq = i\\,dt$ against this back EMF, the external source must supply instantaneous power:
   $$P = \\frac{dW}{dt} = |\\varepsilon|\\,i = L i \\frac{di}{dt}$$
   Hence, the infinitesimal work done by the source in time $dt$ is:
   $$dW = L i\\,di$$

2. **Total Work Done in Building Current from $0$ to $I$:**
   Integrating from $i = 0$ to the final steady value $i = I$:
   $$W = \\int_0^I L i\\,di = L \\left[\\frac{i^2}{2}\\right]_0^I = \\frac{1}{2} L I^2$$
   This work is stored as magnetic potential energy $U_B = \\frac{1}{2} L I^2$ in the magnetic field of the inductor.

---

**Part B: Magnetic Energy Density ($u_B = \\frac{B^2}{2\\mu_0}$)**
Consider a long solenoid of length $l$, cross-sectional area $A$ (enclosed volume $V = A l$), and $n$ turns per unit length carrying current $I$.
1. **Expressing $L$ and $I$ in Terms of Magnetic Field $B$:**
   Inside the solenoid, the uniform magnetic field is $B = \\mu_0 n I \\implies I = \\frac{B}{\\mu_0 n}$, and the self-inductance is $L = \\mu_0 n^2 A l$.
2. **Substituting into $U_B = \\frac{1}{2} L I^2$:**
   $$U_B = \\frac{1}{2}(\\mu_0 n^2 A l)\\left(\\frac{B}{\\mu_0 n}\\right)^2 = \\frac{B^2}{2\\mu_0}(A l)$$
3. **Energy Per Unit Volume ($u_B$):**
   Dividing by the volume $V = A l$ of the solenoid gives the magnetic energy density:
   $$u_B = \\frac{U_B}{A l} = \\frac{B^2}{2\\mu_0} \\quad (\\text{SI unit: J m}^{-3})$$
[/DERIVATION]

[RESULT]
$$U_B = \\frac{1}{2} L I^2, \\qquad u_B = \\frac{B^2}{2\\mu_0}$$
[/RESULT]

[TIP]
**Duality Between Electrostatic Capacitor and Magnetic Inductor:**
$$u_E = \\frac{1}{2}\\varepsilon_0 E^2 \\quad \\left(U_E = \\frac{1}{2} C V^2\\right) \\qquad \\longleftrightarrow \\qquad u_B = \\frac{1}{2\\mu_0} B^2 \\quad \\left(U_B = \\frac{1}{2} L I^2\\right)$$
Note how $\\varepsilon_0$ in electrostatics maps to $\\frac{1}{\\mu_0}$ in magnetostatics.
[/TIP]`,
  },

  {
    id: 'xii-6-der-6',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.6 Mutual Induction & Mutual Inductance of Two Long Coaxial Solenoids (Reciprocity Theorem M₁₂ = M₂₁)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
**Mutual Induction** is the phenomenon in which a changing current $I_2(t)$ in one coil induces an EMF $\\varepsilon_1 = -M\\frac{dI_2}{dt}$ in a neighbouring coil. For two long coaxial solenoids $S_1$ (inner radius $r_1$, $N_1 = n_1 l$ turns) and $S_2$ (outer radius $r_2 > r_1$, $N_2 = n_2 l$ turns) of common length $l$, the **mutual inductance** satisfies the reciprocity theorem $M_{12} = M_{21} = M$:
$$M = \\mu_0 n_1 n_2 (\\pi r_1^2) l = \\frac{\\mu_0 N_1 N_2 (\\pi r_1^2)}{l}$$
[/STATEMENT]

[DIAGRAM:MUTUAL_INDUCTANCE_COAXIAL_SOLENOIDS]

[DERIVATION]
Consider two long coaxial solenoids $S_1$ (inner solenoid of radius $r_1$, cross-section $A_1 = \\pi r_1^2$, and $n_1 = N_1/l$ turns per unit length) and $S_2$ (outer solenoid of radius $r_2 > r_1$, cross-section $A_2 = \\pi r_2^2$, and $n_2 = N_2/l$ turns per unit length), each of length $l$, as shown in Figure 6.6.

**Part 1: Calculation of $M_{12}$ (Flux in Inner Solenoid $S_1$ Due to Current $I_2$ in Outer Solenoid $S_2$)**
1. Let a current $I_2$ flow through the outer solenoid $S_2$. It produces a uniform axial magnetic field $B_2$ throughout its interior:
   $$B_2 = \\mu_0 n_2 I_2$$
2. Since $S_1$ lies entirely inside $S_2$, the magnetic flux through one turn of $S_1$ (area $A_1 = \\pi r_1^2$) is $\\Phi_1 = B_2 A_1 = (\\mu_0 n_2 I_2)(\\pi r_1^2)$.
3. The total magnetic flux linkage with all $N_1 = n_1 l$ turns of $S_1$ is:
   $$N_1 \\Phi_1 = (n_1 l)(\\mu_0 n_2 I_2 \\pi r_1^2) = \\left(\\mu_0 n_1 n_2 \\pi r_1^2 l\\right) I_2$$
4. Using the definition $N_1 \\Phi_1 = M_{12} I_2$:
   $$M_{12} = \\mu_0 n_1 n_2 (\\pi r_1^2) l = \\frac{\\mu_0 N_1 N_2 (\\pi r_1^2)}{l}$$

---

**Part 2: Calculation of $M_{21}$ (Flux in Outer Solenoid $S_2$ Due to Current $I_1$ in Inner Solenoid $S_1$)**
1. Now pass a current $I_1$ through the inner solenoid $S_1$. It produces a uniform magnetic field $B_1 = \\mu_0 n_1 I_1$ **only inside its own cross-section** $A_1 = \\pi r_1^2$, while the field outside $S_1$ (in the annular region $r_1 < r < r_2$) is essentially zero.
2. Therefore, the magnetic flux threading each larger turn of $S_2$ is confined to the **inner area $A_1 = \\pi r_1^2$** (and *not* $\\pi r_2^2$):
   $$\\Phi_2 = B_1 A_1 = (\\mu_0 n_1 I_1)(\\pi r_1^2)$$
3. Total flux linkage with all $N_2 = n_2 l$ turns of $S_2$:
   $$N_2 \\Phi_2 = (n_2 l)(\\mu_0 n_1 I_1 \\pi r_1^2) = \\left(\\mu_0 n_1 n_2 \\pi r_1^2 l\\right) I_1$$
4. Using $N_2 \\Phi_2 = M_{21} I_1$:
   $$M_{21} = \\mu_0 n_1 n_2 (\\pi r_1^2) l = M_{12} = M$$
[/DERIVATION]

[RESULT]
$$M_{12} = M_{21} = M = \\mu_0 \\mu_r n_1 n_2 (\\pi r_1^2) l = \\frac{\\mu_0 \\mu_r N_1 N_2 (\\pi r_1^2)}{l}$$
[/RESULT]

[TIP]
**Why We Always Use the Inner Radius $r_1$:** Even when calculating the flux through the outer coil $S_2$ due to current in $S_1$, the magnetic field of $S_1$ exists only within $\\pi r_1^2$. Hence the effective area of flux linkage is always the **smaller cross-sectional area** $A_{\\text{inner}} = \\pi r_1^2$.
[/TIP]`,
  },

  {
    id: 'xii-6-der-7',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'derivations',
    title:
      '6.7 AC Generator (Principle, Construction, Working & Derivation of Sinusoidal EMF)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
An **AC Generator** converts mechanical energy into alternating electrical energy based on the principle of **electromagnetic induction**. When an armature coil of $N$ turns and cross-sectional area $A$ rotates with constant angular velocity $\\omega$ in a uniform magnetic field $\\vec{B}$, the instantaneous induced EMF is sinusoidal:
$$\\varepsilon(t) = N B A \\omega \\sin(\\omega t) = \\varepsilon_0 \\sin(\\omega t)$$
where $\\varepsilon_0 = N B A \\omega = 2\\pi\\nu N B A$ is the peak (maximum) EMF.
[/STATEMENT]

[DIAGRAM:AC_GENERATOR_WAVEFORM]

[DERIVATION]
**1. Principle & Main Components (Figure 6.7a):**
- **Principle:** Electromagnetic induction — rotating a coil in a uniform magnetic field continuously changes the magnetic flux $\\Phi_B(t)$ linked with the coil, inducing an alternating EMF.
- **Construction:**
  1. **Armature Coil ($ABCD$):** Soft-iron core wound with $N$ insulated copper turns of area $A$.
  2. **Field Magnet ($N$–$S$):** Strong permanent magnet or electromagnet providing uniform field $\\vec{B}$.
  3. **Slip Rings ($R_1, R_2$):** Two coaxial hollow metallic rings rotating along with the coil ends.
  4. **Carbon Brushes ($B_1, B_2$):** Stationary flexible graphite contacts sliding against $R_1, R_2$ to feed current to the external load resistor $R$.

---

**2. Mathematical Derivation of Instantaneous EMF $\\varepsilon(t)$ and Current $I(t)$:**
1. **Instantaneous Magnetic Flux Linkage:**
   Let the normal $\\hat{n}$ to the plane of the coil be parallel to $\\vec{B}$ at $t = 0$. After time $t$, the coil has rotated through an angle $\\theta = \\omega t$. The magnetic flux through one turn is $\\Phi_B(t) = \\vec{B}\\cdot\\vec{A} = B A \\cos(\\omega t)$, so the total flux linkage for $N$ turns is:
   $$N\\Phi_B(t) = N B A \\cos(\\omega t)$$

2. **Applying Faraday’s Law of Electromagnetic Induction:**
   Differentiating with respect to time $t$:
   $$\\varepsilon(t) = -\\frac{d(N\\Phi_B)}{dt} = -\\frac{d}{dt}\\left[N B A \\cos(\\omega t)\\right] = N B A \\omega \\sin(\\omega t)$$
   Setting the maximum (peak) value of EMF (when $\\sin(\\omega t) = \\pm 1$, i.e., $\\theta = 90^\\circ$ or $270^\\circ$) as $\\varepsilon_0 = N B A \\omega$:
   $$\\varepsilon(t) = \\varepsilon_0 \\sin(\\omega t) = \\varepsilon_0 \\sin(2\\pi\\nu t)$$

3. **Instantaneous Alternating Current:**
   If the total circuit resistance is $R$, the instantaneous current is:
   $$I(t) = \\frac{\\varepsilon(t)}{R} = \\frac{\\varepsilon_0}{R}\\sin(\\omega t) = I_0 \\sin(\\omega t)$$

---

**3. Phase Analysis Over One Complete Cycle (Figure 6.7b):**
- **At $\\omega t = 0^\\circ$ and $180^\\circ$ ($t = 0, T/2$):** Plane of coil is perpendicular to $\\vec{B}$; flux $|\\Phi_B| = B A$ is **maximum**, but rate of change $\\varepsilon(t) = 0$ is **zero**.
- **At $\\omega t = 90^\\circ$ and $270^\\circ$ ($t = T/4, 3T/4$):** Plane of coil is parallel to $\\vec{B}$; flux $\\Phi_B = 0$ is **zero**, but rate of change $|\\varepsilon(t)| = \\varepsilon_0 = N B A \\omega$ is **maximum**.
[/DERIVATION]

[RESULT]
$$\\Phi_B(t) = B A \\cos(\\omega t), \\qquad \\varepsilon(t) = \\varepsilon_0 \\sin(\\omega t), \\qquad \\varepsilon_0 = N B A \\omega = 2\\pi\\nu N B A$$
[/RESULT]

[TIP]
**Flux vs. Induced EMF Phase Difference:** In an AC generator, the magnetic flux $\\Phi_B(t) = \\Phi_0\\cos(\\omega t)$ and the induced EMF $\\varepsilon(t) = \\varepsilon_0\\sin(\\omega t)$ are **out of phase by $90^\\circ$ ($\\pi/2\\text{ rad}$)** — whenever $|\\Phi_B|$ is maximum, $\\varepsilon$ is zero, and whenever $\\Phi_B$ is zero, $|\\varepsilon|$ is maximum!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     2. SELECTED NCERT EXAMPLES (4 EXAMPLES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-6-ex-1',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'examples',
    title:
      'NCERT Example 6.2: Induced EMF and Current in a Square Loop in a Decaying Magnetic Field',
    sourceBadge: 'NCERT Example 6.2',
    content: `[STATEMENT]
A square loop of side $10\\text{ cm}$ and resistance $0.5\\text{ }\\Omega$ is placed vertically in the east-west plane. A uniform magnetic field of $0.10\\text{ T}$ is set up across the plane in the north-east direction. The magnetic field is decreased to zero in $0.70\\text{ s}$ at a steady rate. Determine the magnitudes of induced EMF and current during this time-interval.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Side of the square loop, $a = 10\\text{ cm} = 0.10\\text{ m}$
- Area of the loop, $A = a^2 = (0.10\\text{ m})^2 = 1.0 \\times 10^{-2}\\text{ m}^2$
- Resistance of the loop, $R = 0.5\\text{ }\\Omega$
- Initial magnetic field, $B_i = 0.10\\text{ T}$; Final magnetic field, $B_f = 0\\text{ T}$
- Time interval, $\\Delta t = 0.70\\text{ s}$

**Step 1: Angle $\\theta$ Between Area Normal $\\hat{n}$ and Magnetic Field $\\vec{B}$:**
Since the loop lies vertically in the East–West plane, its unit normal $\\hat{n}$ points along the **North** direction. The magnetic field $\\vec{B}$ is directed along **North–East**, so the angle between $\\vec{B}$ and $\\hat{n}$ is:
$$\\theta = 45^\\circ$$

**Step 2: Initial and Final Magnetic Flux:**
$$\\Phi_i = B_i A \\cos 45^\\circ = \\frac{0.10 \\times 1.0 \\times 10^{-2}}{\\sqrt{2}} = \\frac{10^{-3}}{1.414} \\approx 7.07 \\times 10^{-4}\\text{ Wb}$$
$$\\Phi_f = 0\\text{ Wb}$$

**Step 3: Magnitude of Induced EMF ($\\varepsilon$) and Current ($I$):**
$$|\\varepsilon| = \\frac{|\\Delta\\Phi_B|}{\\Delta t} = \\frac{7.07 \\times 10^{-4}\\text{ Wb}}{0.70\\text{ s}} \\approx 1.0 \\times 10^{-3}\\text{ V} = 1.0\\text{ mV}$$
$$I = \\frac{|\\varepsilon|}{R} = \\frac{1.0 \\times 10^{-3}\\text{ V}}{0.5\\text{ }\\Omega} = 2.0 \\times 10^{-3}\\text{ A} = 2.0\\text{ mA}$$
[/DERIVATION]

[RESULT]
$$|\\varepsilon| = 1.0\\text{ mV}, \\qquad I = 2.0\\text{ mA}$$
[/RESULT]`,
  },

  {
    id: 'xii-6-ex-2',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'examples',
    title:
      'NCERT Example 6.3: Induced EMF, Current & Charge in a 500-Turn Coil Rotated by 180° in Earth’s Field',
    sourceBadge: 'NCERT Example 6.3',
    content: `[STATEMENT]
A circular coil of radius $10\\text{ cm}$, $500$ turns and resistance $2\\text{ }\\Omega$ is placed with its plane perpendicular to the horizontal component of the Earth’s magnetic field. It is rotated about its vertical diameter through $180^\\circ$ in $0.25\\text{ s}$. Estimate the magnitudes of the EMF and current induced in the coil. Horizontal component of the Earth’s magnetic field at the place is $3.0 \\times 10^{-5}\\text{ T}$. Also calculate the total charge $\\Delta Q$ that flows through the coil.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Radius of circular coil, $r = 10\\text{ cm} = 0.10\\text{ m} \\implies A = \\pi r^2 = \\pi (0.10)^2 = 3.14 \\times 10^{-2}\\text{ m}^2$
- Number of turns, $N = 500$
- Resistance of coil, $R = 2.0\\text{ }\\Omega$
- Earth's horizontal magnetic field, $B_H = 3.0 \\times 10^{-5}\\text{ T}$
- Rotation angle: from $\\theta_1 = 0^\\circ$ to $\\theta_2 = 180^\\circ$ in $\\Delta t = 0.25\\text{ s}$

**Step 1: Initial, Final, and Change in Magnetic Flux per Turn:**
- Initial flux ($\theta_1 = 0^\circ$): $\Phi_i = B_H A \cos 0^\circ = +B_H A$
- Final flux ($\theta_2 = 180^\circ$): $\Phi_f = B_H A \cos 180^\circ = -B_H A$
- Magnitude of change in flux per turn:
  $$|\\Delta\\Phi_B| = |\\Phi_f - \\Phi_i| = 2 B_H A = 2 \\times (3.0 \\times 10^{-5}\\text{ T}) \\times (3.14 \\times 10^{-2}\\text{ m}^2) = 1.884 \\times 10^{-6}\\text{ Wb}$$

**Step 2: Magnitude of Induced EMF ($\varepsilon$):**
$$|\\varepsilon| = N\\frac{|\\Delta\\Phi_B|}{\\Delta t} = 500 \\times \\frac{1.884 \\times 10^{-6}\\text{ Wb}}{0.25\\text{ s}} = 3.77 \\times 10^{-3}\\text{ V} \\approx 3.8\\text{ mV}$$

**Step 3: Magnitude of Induced Current ($I$) and Total Charge ($\Delta Q$):**
$$I = \\frac{|\\varepsilon|}{R} = \\frac{3.77 \\times 10^{-3}\\text{ V}}{2.0\\text{ }\\Omega} \\approx 1.88 \\times 10^{-3}\\text{ A} \\approx 1.9\\text{ mA}$$
$$\\Delta Q = I\\,\\Delta t = \\frac{N\\,|\\Delta\\Phi_B|}{R} = \\frac{500 \\times 1.884 \\times 10^{-6}}{2.0} = 4.71 \\times 10^{-4}\\text{ C}$$
[/DERIVATION]

[RESULT]
$$|\\varepsilon| = 3.8 \\times 10^{-3}\\text{ V}, \\qquad I = 1.9 \\times 10^{-3}\\text{ A}, \\qquad \\Delta Q = 4.71 \\times 10^{-4}\\text{ C}$$
[/RESULT]`,
  },

  {
    id: 'xii-6-ex-3',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'examples',
    title:
      'NCERT Example 6.6: Motional EMF in a 1 m Metallic Rod Rotating at 50 rev/s',
    sourceBadge: 'NCERT Example 6.6',
    content: `[STATEMENT]
A metallic rod of $1\\text{ m}$ length is rotated with a frequency of $50\\text{ rev/s}$, with one end hinged at the centre and the other end at the circumference of a circular metallic ring of radius $1\\text{ m}$, about an axis passing through the centre and perpendicular to the plane of the ring. A constant and uniform magnetic field of $1\\text{ T}$ (or $0.001\\text{ T}$ in variant) parallel to the axis is present everywhere. What is the EMF between the centre and the metallic ring?
*(Solved below for both $B = 1.0\\text{ T}$ and $B = 0.001\\text{ T}$).*
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Length of rotating rod (radius of ring), $L = 1.0\\text{ m}$
- Rotational frequency, $\\nu = 50\\text{ rev s}^{-1} \\implies \\omega = 2\\pi\\nu = 100\\pi\\text{ rad s}^{-1}$
- Uniform magnetic field, $B = 1.0\\text{ T}$ (and variant $B' = 0.001\\text{ T}$)

**Formula & Substitution:**
Using the rotational motional EMF formula derived by integrating $d\\varepsilon = B\\omega r\\,dr$ from $0$ to $L$:
$$\\varepsilon = \\frac{1}{2} B \\omega L^2 = B \\pi \\nu L^2$$

1. **For $B = 1.0\\text{ T}$ (Standard NCERT Value):**
   $$\\varepsilon = \\frac{1}{2} \\times 1.0\\text{ T} \\times (2 \\times 3.1416 \\times 50\\text{ s}^{-1}) \\times (1.0\\text{ m})^2 = 50\\pi\\text{ V} \\approx 157\\text{ V}$$

2. **For $B' = 0.001\\text{ T}$ ($10^{-3}\\text{ T}$ Variant):**
   $$\\varepsilon' = 157 \\times 10^{-3}\\text{ V} = 0.157\\text{ V}$$
[/DERIVATION]

[RESULT]
$$\\varepsilon = 157\\text{ V} \\; (\\text{for } B = 1.0\\text{ T}), \\qquad \\varepsilon' = 0.157\\text{ V} \\; (\\text{for } B = 0.001\\text{ T})$$
[/RESULT]`,
  },

  {
    id: 'xii-6-ex-4',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'examples',
    title:
      'NCERT Example 6.7: Wheel with 10 Metallic Spokes Rotating in Earth’s Magnetic Field',
    sourceBadge: 'NCERT Example 6.7',
    content: `[STATEMENT]
A wheel with $10$ metallic spokes each $0.5\\text{ m}$ long is rotated with a speed of $120\\text{ rev/min}$ in a plane normal to the horizontal component of Earth’s magnetic field $H_E$ at a place. If $H_E = 0.4\\text{ G}$ at the place, what is the induced EMF between the axle and the rim of the wheel? Note that $1\\text{ G} = 10^{-4}\\text{ T}$. Does the number of spokes affect the induced EMF?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Length of each metallic spoke, $L = 0.50\\text{ m}$
- Number of spokes, $N = 10$
- Rotational speed, $\\nu = 120\\text{ rev/min} = \\frac{120}{60}\\text{ rev/s} = 2.0\\text{ rev s}^{-1}$
- Angular velocity, $\\omega = 2\\pi\\nu = 2\\pi(2.0) = 4\\pi\\text{ rad s}^{-1} \\approx 12.57\\text{ rad s}^{-1}$
- Horizontal magnetic field, $B_H = 0.4\\text{ G} = 0.4 \\times 10^{-4}\\text{ T} = 4.0 \\times 10^{-5}\\text{ T}$

**Step 1: Induced EMF Across a Single Spoke:**
$$\\varepsilon = \\frac{1}{2} B_H \\omega L^2 = \\frac{1}{2} \\times (4.0 \\times 10^{-5}\\text{ T}) \\times (4\\pi\\text{ rad s}^{-1}) \\times (0.50\\text{ m})^2$$
$$\\varepsilon = 2.0 \\times 10^{-5} \\times 12.566 \\times 0.25 = 6.28 \\times 10^{-5}\\text{ V}$$

**Step 2: Why the Number of Spokes ($N = 10$) Does Not Change the Net EMF:**
All $10$ metallic spokes are connected at one end to the central axle and at the other end to the outer metallic rim. Thus, the $10$ spokes act as **$10$ identical cells of EMF $\\varepsilon$ connected in parallel**. Since the equivalent EMF of identical cells in parallel equals the EMF of a single cell, the induced EMF between the axle and the rim remains $6.28 \\times 10^{-5}\\text{ V}$.
[/DERIVATION]

[RESULT]
$$\\varepsilon = 6.28 \\times 10^{-5}\\text{ V} \\quad (\\text{independent of the number of spokes } N = 10)$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-6-exc-1',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'exercises',
    title:
      'NCERT Exercise 6.1: Predicting the Direction of Induced Current Using Lenz’s Law',
    sourceBadge: 'NCERT Exercise 6.1',
    content: `[STATEMENT]
Predict the direction of induced current in the situations described by the following geometries using **Lenz’s Law**:
(a) A South pole of a bar magnet is pushed into a coil $PQ$ along its axis.
(b) A bar magnet is pushed between two coaxial coils $PQ$ (left) and $CD$ (right), moving towards $PQ$ (South pole leading) and away from $CD$ (North pole trailing).
(c) A closed circular loop lies coaxial with a second loop in which a key is just closed to establish a clockwise current.
(d) A rheostat slider is moved to decrease resistance (increasing current) in a circuit adjacent to a coaxial loop.
[/STATEMENT]

[DERIVATION]
By **Lenz’s Law**, the induced current always creates a magnetic field that **opposes the change in magnetic flux** through the loop:

1. **Case (a) — South Pole Approaching Coil $PQ$:**
   As the South pole approaches the near face of coil $PQ$, the magnetic flux directed towards the magnet increases. To oppose its approach, the near face of the coil must develop a **South polarity (clockwise current)** when viewed from the magnet side, so the current flows along **$q \\to r \\to p \\to q$**.

2. **Case (b) — Magnet Moving Towards $PQ$ ($S$-pole) and Away from $CD$ ($N$-pole):**
   - For coil $PQ$: The approaching South pole induces a **South pole (clockwise current)** on the right face of $PQ$ (path $p \\to r \\to q$).
   - For coil $CD$: The receding North pole reduces flux, so the left face of $CD$ develops a **South pole (clockwise current)** to attract the receding North pole (path $c \\to d$).

3. **Case (c) — Key Just Closed in Primary Loop:**
   Closing the key increases the clockwise current in the primary loop (increasing magnetic flux into the primary). The secondary coaxial loop opposes this growth by inducing an **anticlockwise current** ($x \\to y \\to z$).

4. **Case (d) — Rheostat Resistance Decreased (Current Increasing):**
   Decreasing the rheostat resistance increases the primary current and its magnetic flux. The secondary coil opposes this increase by inducing a current in the **opposite sense** ($z \\to y \\to x$).
[/DERIVATION]

[RESULT]
Lenz’s Law Rule: **Approach $\\implies$ Like Pole Induced (Repulsion)**; **Recession $\\implies$ Opposite Pole Induced (Attraction)**; **Increasing Primary Current $\\implies$ Opposing Secondary Current**.
[/RESULT]`,
  },

  {
    id: 'xii-6-exc-2',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'exercises',
    title:
      'NCERT Exercise 6.3: Induced EMF in a Small Search Loop Inside a Long Solenoid',
    sourceBadge: 'NCERT Exercise 6.3',
    content: `[STATEMENT]
A long solenoid with $15$ turns per $\\text{cm}$ has a small loop of area $2.0\\text{ cm}^2$ placed inside the solenoid normal to its axis. If the current carried by the solenoid changes steadily from $2.0\\text{ A}$ to $4.0\\text{ A}$ in $0.1\\text{ s}$, what is the induced EMF in the loop while the current is changing?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Turn density of solenoid, $n = 15\\text{ turns cm}^{-1} = 1500\\text{ turns m}^{-1}$
- Area of the small inner loop, $A = 2.0\\text{ cm}^2 = 2.0 \\times 10^{-4}\\text{ m}^2$
- Initial current, $I_1 = 2.0\\text{ A}$; Final current, $I_2 = 4.0\\text{ A} \\implies \\Delta I = 2.0\\text{ A}$
- Time interval, $\\Delta t = 0.1\\text{ s} \\implies \\frac{dI}{dt} = \\frac{2.0\\text{ A}}{0.1\\text{ s}} = 20\\text{ A s}^{-1}$

**Step-by-Step Calculation:**
1. **Magnetic Flux Through the Small Loop:**
   Since the loop is placed normal to the solenoid axis ($\theta = 0^\circ$), the magnetic flux threading the loop of area $A$ is:
   $$\\Phi_B = B A = (\\mu_0 n I) A$$

2. **Magnitude of Induced EMF in the Loop:**
   $$|\\varepsilon| = \\frac{d\\Phi_B}{dt} = \\mu_0 n A \\frac{dI}{dt}$$
   Substituting the numerical values:
   $$|\\varepsilon| = (4\\pi \\times 10^{-7}\\text{ T m A}^{-1}) \\times (1500\\text{ m}^{-1}) \\times (2.0 \\times 10^{-4}\\text{ m}^2) \\times (20\\text{ A s}^{-1})$$
   $$|\\varepsilon| = 4 \\times 3.1416 \\times 10^{-7} \\times 6.0 \\approx 7.54 \\times 10^{-6}\\text{ V} = 7.54\\text{ }\\mu\\text{V}$$
[/DERIVATION]

[RESULT]
$$|\\varepsilon| = 7.54 \\times 10^{-6}\\text{ V} = 7.54\\text{ }\\mu\\text{V}$$
[/RESULT]`,
  },

  {
    id: 'xii-6-exc-3',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'exercises',
    title:
      'NCERT Exercise 6.4: Motional EMF and Duration in a Rectangular Loop Exiting a Magnetic Field',
    sourceBadge: 'NCERT Exercise 6.4',
    content: `[STATEMENT]
A rectangular wire loop of sides $8\\text{ cm}$ and $2\\text{ cm}$ with a small cut is moving out of a region of uniform magnetic field of magnitude $0.3\\text{ T}$ directed normal to the loop. What is the EMF developed across the cut if the velocity of the loop is $1\\text{ cm s}^{-1}$ in a direction normal to the (a) longer side, (b) shorter side of the loop? For how long does the induced voltage last in each case?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Longer side of loop, $l_1 = 8\\text{ cm} = 0.08\\text{ m}$
- Shorter side of loop, $l_2 = 2\\text{ cm} = 0.02\\text{ m}$
- Uniform magnetic field, $B = 0.3\\text{ T}$
- Velocity of loop, $v = 1\\text{ cm s}^{-1} = 0.01\\text{ m s}^{-1}$

**Part (a): Velocity Normal to the Longer Side ($l_1 = 8\text{ cm}$):**
1. Here the active side cutting the magnetic field lines has length $l_1 = 0.08\text{ m}$, while the distance to travel to exit the field is the shorter side $l_2 = 0.02\text{ m}$:
   $$\\varepsilon_a = B l_1 v = 0.3\\text{ T} \\times 0.08\\text{ m} \\times 0.01\\text{ m s}^{-1} = 2.4 \\times 10^{-4}\\text{ V}$$
2. **Duration of Induced Voltage ($t_a$):**
   $$t_a = \\frac{\\text{Distance to exit } (l_2)}{v} = \\frac{2\\text{ cm}}{1\\text{ cm s}^{-1}} = 2.0\\text{ s}$$

---

**Part (b): Velocity Normal to the Shorter Side ($l_2 = 2\text{ cm}$):**
1. Here the active side cutting the field has length $l_2 = 0.02\text{ m}$, while the distance to exit the field is the longer side $l_1 = 0.08\text{ m}$:
   $$\\varepsilon_b = B l_2 v = 0.3\\text{ T} \\times 0.02\\text{ m} \\times 0.01\\text{ m s}^{-1} = 0.6 \\times 10^{-4}\\text{ V} = 6.0 \\times 10^{-5}\\text{ V}$$
2. **Duration of Induced Voltage ($t_b$):**
   $$t_b = \\frac{\\text{Distance to exit } (l_1)}{v} = \\frac{8\\text{ cm}}{1\\text{ cm s}^{-1}} = 8.0\\text{ s}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } \\varepsilon_a = 2.4 \\times 10^{-4}\\text{ V for } t_a = 2\\text{ s}; \\qquad \\text{(b) } \\varepsilon_b = 6.0 \\times 10^{-5}\\text{ V for } t_b = 8\\text{ s}$$
[/RESULT]

[TIP]
Notice that in both cases the product $\\varepsilon \\times t = B l_1 l_2 = B A = \\Delta\\Phi_B = 4.8 \\times 10^{-4}\\text{ Wb}$ is identical, because the total flux cut by the loop on exiting the field is the same regardless of which side exits first!
[/TIP]`,
  },

  {
    id: 'xii-6-exc-4',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'exercises',
    title:
      'NCERT Exercise 6.6 & 6.8: Rotating Coil AC Generator Power & Mutual Inductance of Adjacent Coils',
    sourceBadge: 'NCERT Exercise 6.6 & 6.8',
    content: `[STATEMENT]
**(A) Exercise 6.6:** A circular coil of radius $8.0\\text{ cm}$ and $20$ turns is rotated about its vertical diameter with an angular speed of $50\\text{ rad s}^{-1}$ in a uniform horizontal magnetic field of magnitude $3.0 \\times 10^{-2}\\text{ T}$. Obtain the maximum and average EMF induced in the coil. If the coil forms a closed loop of resistance $10\\text{ }\\Omega$, calculate the maximum value of current in the coil and the average power loss due to Joule heating. Where does this power come from?

**(B) Exercise 6.8:** Current in a circuit falls from $5.0\\text{ A}$ to $0.0\\text{ A}$ in $0.1\\text{ s}$. If an average EMF of $200\\text{ V}$ is induced, give an estimate of the self-inductance of the circuit. Also, for a pair of adjacent coils (Exercise 6.9) where a current change of $20\\text{ A}$ in $0.5\\text{ s}$ changes the flux linkage by $20\\text{ Wb}$ (or $1.5\\text{ H}$ variant), find the mutual inductance $M$.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 6.6 ($r = 0.08\text{ m}$, $N = 20$, $\omega = 50\text{ rad s}^{-1}$, $B = 3.0 \times 10^{-2}\text{ T}$, $R = 10\text{ }\Omega$):**
1. **Maximum (Peak) Induced EMF ($\varepsilon_0$):**
   $$A = \\pi r^2 = 3.1416 \\times (0.08)^2 = 2.011 \\times 10^{-2}\\text{ m}^2$$
   $$\\varepsilon_0 = N B A \\omega = 20 \\times (3.0 \\times 10^{-2}\\text{ T}) \\times (2.011 \\times 10^{-2}\\text{ m}^2) \\times 50\\text{ rad s}^{-1} = 0.603\\text{ V}$$
2. **Average Induced EMF Over a Full Cycle ($\\langle\\varepsilon\\rangle$):**
   Since $\\langle\\sin(\\omega t)\\rangle = 0$ over a complete period $T$:
   $$\\langle\\varepsilon\\rangle_{\\text{full cycle}} = 0\\text{ V}$$
3. **Maximum Current ($I_0$) and Average Joule Power Loss ($\langle P \rangle$):**
   $$I_0 = \\frac{\\varepsilon_0}{R} = \\frac{0.603\\text{ V}}{10\\text{ }\\Omega} = 0.0603\\text{ A}$$
   Since $\\langle\\sin^2(\\omega t)\\rangle = \\frac{1}{2}$ over a full cycle:
   $$\\langle P \\rangle = \\frac{1}{2} \\varepsilon_0 I_0 = \\frac{\\varepsilon_0^2}{2 R} = \\frac{1}{2} \\times 0.603 \\times 0.0603 = 0.0182\\text{ W}$$
   **Source of Power:** This power comes from the **external mechanical rotor** that keeps the coil rotating against the opposing magnetic damping torque.

---

**Part (B): NCERT Exercise 6.8 & 6.9 (Inductance Calculations):**
1. **Self-Inductance ($\\Delta I = 5.0\\text{ A}$, $\\Delta t = 0.1\\text{ s}$, $|\\varepsilon| = 200\\text{ V}$):**
   $$L = \\frac{|\\varepsilon|}{\\Delta I / \\Delta t} = \\frac{200\\text{ V}}{5.0\\text{ A} / 0.1\\text{ s}} = \\frac{200}{50} = 4.0\\text{ H}$$
2. **Mutual Inductance ($\\Delta\\Phi_{\\text{total}} = M\\,\\Delta I$):**
   - If $\\Delta\\Phi_{\\text{total}} = 20\\text{ Wb}$ for $\\Delta I = 20\\text{ A}$: $M = \\frac{\\Delta\\Phi_{\\text{total}}}{\\Delta I} = \\frac{20\\text{ Wb}}{20\\text{ A}} = 1.0\\text{ H}$ (and induced EMF $|\\varepsilon| = \\frac{20\\text{ Wb}}{0.5\\text{ s}} = 40\\text{ V}$).
   - If $M = 1.5\\text{ H}$ for $\\Delta I = 20\\text{ A}$: $\\Delta\\Phi_{\\text{total}} = M\\,\\Delta I = 1.5 \\times 20 = 30\\text{ Wb}$.
[/DERIVATION]

[RESULT]
$$\\text{(A) } \\varepsilon_0 = 0.603\\text{ V}, \\; \\langle\\varepsilon\\rangle = 0, \\; I_0 = 0.0603\\text{ A}, \\; \\langle P \\rangle = 0.018\\text{ W}; \\qquad \\text{(B) } L = 4.0\\text{ H}, \\; M = \\frac{\\Delta\\Phi}{\\Delta I}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     4. REFERENCE & COMPETITIVE EDGE (2 PROBLEMS: HALLIDAY & SERWAY)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-6-comp-1',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'competitive',
    title:
      'Terminal Velocity & Velocity Profile v(t) of a Conducting Bar Falling on Vertical Rails in a Magnetic Field',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    content: `[STATEMENT]
A conducting bar of mass $m$, length $L$, and electrical resistance $R$ slides without friction down two long vertical parallel conducting rails of negligible resistance connected at the top by a conducting wire. A uniform horizontal magnetic field $\\vec{B}$ is directed perpendicular to the plane of the rails.
(a) Set up the differential equation of motion for the falling bar and solve for its instantaneous velocity $v(t)$ assuming it is released from rest at $t = 0$.
(b) Derive the **terminal velocity** $v_T = \\frac{mgR}{B^2 L^2}$ and verify that at terminal velocity, the rate of gravitational potential energy loss $mgv_T$ equals the Joule heating rate $I^2 R$.
[/STATEMENT]

[DERIVATION]
**Part (a): Differential Equation of Motion & Velocity Profile $v(t)$:**
1. **Motional EMF, Induced Current, and Upward Magnetic Braking Force:**
   At any instant $t$ when the bar falls downward with speed $v$, the motional EMF induced across the bar is $\\varepsilon = B L v$, driving an induced current $I = \\frac{B L v}{R}$ around the loop.
   By Lenz’s law, this current experiences an **upward magnetic force** opposing gravity:
   $$F_B = I L B = \\left(\\frac{B L v}{R}\\right) L B = \\frac{B^2 L^2}{R} v$$

2. **Newton’s Second Law Along the Downward Vertical:**
   $$m\\frac{dv}{dt} = m g - F_B = m g - \\frac{B^2 L^2}{R} v$$
   Dividing through by $m$ and defining the characteristic mechanical time constant $\\tau_m = \\frac{m R}{B^2 L^2}$ and terminal speed $v_T = \\frac{m g R}{B^2 L^2} = g\\tau_m$:
   $$\\frac{dv}{dt} + \\frac{v}{\\tau_m} = g \\implies \\frac{dv}{v_T - v} = \\frac{dt}{\\tau_m}$$

3. **Integrating from $v(0) = 0$ at $t = 0$:**
   $$\\int_0^v \\frac{dv'}{v_T - v'} = \\int_0^t \\frac{dt'}{\\tau_m} \\implies -\\ln\\left(1 - \\frac{v}{v_T}\\right) = \\frac{t}{\\tau_m}$$
   $$v(t) = v_T\\left(1 - e^{-t/\\tau_m}\\right) = \\frac{m g R}{B^2 L^2}\\left(1 - e^{-\\frac{B^2 L^2}{m R} t}\\right)$$

---

**Part (b): Terminal Velocity ($v_T$) & Power Conservation:**
1. **Terminal Velocity ($t \\to \\infty$, $\\frac{dv}{dt} = 0$):**
   When $F_B = m g$:
   $$\\frac{B^2 L^2 v_T}{R} = m g \\implies v_T = \\frac{m g R}{B^2 L^2}$$
2. **Gravitational Power vs. Joule Heating Power at $v = v_T$:**
   - Rate of loss of gravitational potential energy: $P_{\\text{grav}} = m g v_T = \\frac{m^2 g^2 R}{B^2 L^2}$.
   - Rate of Joule heat dissipation in resistance $R$:
     $$P_{\\text{Joule}} = I_T^2 R = \\left(\\frac{B L v_T}{R}\\right)^2 R = \\frac{B^2 L^2}{R}\\left(\\frac{m g R}{B^2 L^2}\\right)^2 = \\frac{m^2 g^2 R}{B^2 L^2} = P_{\\text{grav}}$$
[/DERIVATION]

[RESULT]
$$v(t) = v_T\\left(1 - e^{-t/\\tau_m}\\right), \\qquad v_T = \\frac{m g R}{B^2 L^2}, \\qquad \\tau_m = \\frac{m R}{B^2 L^2}$$
[/RESULT]

[TIP]
**If the Top Resistor is Replaced by an Uncharged Capacitor $C$:** If the rails are connected at the top by an ideal capacitor $C$ (with $R = 0$), then $I = \\frac{dq}{dt} = C\\frac{d\\varepsilon}{dt} = C B L \\frac{dv}{dt}$, so Newton's second law becomes $m\\frac{dv}{dt} = mg - I L B = mg - C B^2 L^2 \\frac{dv}{dt}$. In that case, the bar **never reaches a terminal velocity** — instead, it falls with a **constant reduced acceleration** $a = \\frac{m g}{m + C B^2 L^2}$!
[/TIP]`,
  },

  {
    id: 'xii-6-comp-2',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'competitive',
    title:
      'Mutual Inductance Between a Long Straight Wire and a Coplanar Rectangular Loop',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    content: `[STATEMENT]
An infinitely long straight wire carries a time-varying current $I(t)$. A rectangular conducting loop of width $a$ and length $b$ (parallel to the wire) is placed coplanar with the wire such that its nearer side of length $b$ is at a perpendicular distance $d$ from the straight wire.
(a) Using calculus integration over differential strips of width $dr$, derive the **mutual inductance $M$** of the wire-loop system.
(b) Determine the magnitude of the EMF induced in the loop when $I(t) = I_0 \\sin(\\omega t)$.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Mutual Inductance $M$ via Differential Strip Integration:**
1. **Non-Uniform Magnetic Field of the Straight Wire:**
   At any perpendicular distance $r$ from the straight wire carrying current $I$, the magnetic field is perpendicular to the plane of the loop (into the page $\\otimes$) with magnitude:
   $$B(r) = \\frac{\\mu_0 I}{2\\pi r}$$
   Because $B(r)$ varies with distance $r$ across the width of the loop ($d \\le r \\le d + a$), we cannot simply multiply $B$ by the total area $a b$.

2. **Flux Through a Differential Strip of Width $dr$ and Length $b$:**
   Divide the rectangular loop into narrow vertical strips parallel to the straight wire, each of width $dr$, length $b$, and area $dA = b\\,dr$ at distance $r$ from the wire. The infinitesimal magnetic flux $d\\Phi_B$ through one strip is:
   $$d\\Phi_B = B(r)\\,dA = \\left(\\frac{\\mu_0 I}{2\\pi r}\\right)(b\\,dr) = \\frac{\\mu_0 I b}{2\\pi}\\frac{dr}{r}$$

3. **Integrating Across the Loop Width from $r = d$ to $r = d + a$:**
   $$\\Phi_B = \\int_d^{d+a} d\\Phi_B = \\frac{\\mu_0 I b}{2\\pi} \\int_d^{d+a} \\frac{dr}{r} = \\frac{\\mu_0 I b}{2\\pi} \\ln\\left(\\frac{d + a}{d}\\right) = \\left[\\frac{\\mu_0 b}{2\\pi} \\ln\\left(1 + \\frac{a}{d}\\right)\\right] I$$

4. **Extracting the Mutual Inductance $M = \\frac{\\Phi_B}{I}$:**
   $$M = \\frac{\\mu_0 b}{2\\pi} \\ln\\left(\\frac{d + a}{d}\\right)$$

---

**Part (b): Induced EMF When $I(t) = I_0 \\sin(\\omega t)$:**
By Faraday’s law of mutual induction:
$$|\\varepsilon(t)| = M\\left|\\frac{dI}{dt}\\right| = \\left[\\frac{\\mu_0 b}{2\\pi} \\ln\\left(\\frac{d + a}{d}\\right)\\right] I_0 \\omega \\cos(\\omega t)$$
[/DERIVATION]

[RESULT]
$$M = \\frac{\\mu_0 b}{2\\pi} \\ln\\left(\\frac{d + a}{d}\\right), \\qquad \\varepsilon(t) = -\\frac{\\mu_0 b I_0 \\omega}{2\\pi} \\ln\\left(\\frac{d + a}{d}\\right)\\cos(\\omega t)$$
[/RESULT]`,
  },
];
