import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciCrossB,
  sciDot,
  sciDotB,
  sciGrid,
  sciPanel,
  sciPill,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH8_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch8-notes';

const buildEmWave3D = () => {
  const x0 = 104;
  const y0 = 178;
  const period = 272;
  const cycles = 1.5;
  const len = period * cycles; // 408px => x ends at 512
  const ampE = 78;
  const isoB = 46; // projection along z-hat (-1/sqrt2, +1/sqrt2)
  const steps = 72;

  const ePts: string[] = [`M ${x0} ${y0}`];
  const bPts: string[] = [`M ${x0} ${y0}`];
  const eVecs: string[] = [];
  const bVecs: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const u = (i / steps) * cycles;
    const th = 2 * Math.PI * u;
    const s = Math.sin(th);
    const xBase = x0 + u * period;
    const yE = y0 - ampE * s;
    const xB = xBase - isoB * s;
    const yB = y0 + isoB * s;
    if (i > 0) {
      ePts.push(`L ${xBase.toFixed(1)} ${yE.toFixed(1)}`);
      bPts.push(`L ${xB.toFixed(1)} ${yB.toFixed(1)}`);
    }
    if (i % 4 === 2 && Math.abs(s) > 0.25) {
      eVecs.push(
        `<line x1="${xBase.toFixed(1)}" y1="${y0}" x2="${xBase.toFixed(1)}" y2="${yE.toFixed(1)}" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch8-em3d-arr-blue)"/>`
      );
      bVecs.push(
        `<line x1="${xBase.toFixed(1)}" y1="${y0}" x2="${xB.toFixed(1)}" y2="${yB.toFixed(1)}" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch8-em3d-arr-rose)"/>`
      );
    }
  }
  ePts.push(`L ${(x0 + len).toFixed(1)} ${y0} Z`);
  bPts.push(`L ${(x0 + len).toFixed(1)} ${y0} Z`);

  const eStroke = ePts.slice(0, steps + 1).join(' ');
  const bStroke = bPts.slice(0, steps + 1).join(' ');

  return {
    eFill: ePts.join(' '),
    bFill: bPts.join(' '),
    eStroke,
    bStroke,
    eVecs: eVecs.join(''),
    bVecs: bVecs.join(''),
  };
};

const em3d = buildEmWave3D();

const buildInverseRCurve = (xR: number, xEnd: number, yZero: number, peakH: number) => {
  const steps = 40;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = 1 + (i / steps) * 2.2; // r/R from 1.0 to 3.2
    const x = xR + (i / steps) * (xEnd - xR);
    const y = yZero - peakH / t;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 8 (ELECTROMAGNETIC WAVES)
   ========================================================================== */
export const CLASS12_CH8_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  DISPLACEMENT_CURRENT_CAPACITOR: {
    caption:
      'Figure 8.1: Ampere–Maxwell Law & Displacement Current — A charging parallel-plate capacitor with conduction current I_c in the leads and displacement current I_d = ε₀(dΦ_E/dt) between the plates, resolving the paradox between flat surface S₁ and pouch surface S₂ bounded by the same Amperian loop C',
    svg: sciSvg(
      'c12-ch8-dispcurr',
      `
      <!-- Left Lead Wire & Conduction Current I_c -->
      <line x1="50" y1="168" x2="274" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="3.6"/>
      <line x1="68" y1="150" x2="128" y2="150" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch8-dispcurr-arr-rose)"/>
      <text x="98" y="138" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">c</tspan> = dq/dt</text>

      <!-- Flat Amperian Loop Surface S1 -->
      <ellipse cx="174" cy="168" rx="22" ry="70" fill="#dbeafe" fill-opacity="0.52" stroke="${SCI_PALETTE.blue}" stroke-width="2.5"/>
      <line x1="174" y1="98" x2="198" y2="82" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" marker-end="url(#c12-ch8-dispcurr-arr-emerald)"/>
      <text x="210" y="80" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">B⃗</text>
      ${sciPill(134, 62, 'Loop C (Flat S₁)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 118, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Pouch / Tiffin-box Surface S2 passing between Plates -->
      <path d="M 174 98 C 254 90, 344 62, 344 168 C 344 274, 254 246, 174 238" fill="#fef3c7" fill-opacity="0.34" stroke="${SCI_PALETTE.amber}" stroke-width="2.3" stroke-dasharray="6,4"/>
      <rect x="242" y="42" width="194" height="25" rx="12.5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
      <text x="339" y="59" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Pouch Surface S<tspan baseline-shift="sub" font-size="75%">2</tspan> (I<tspan baseline-shift="sub" font-size="75%">c</tspan> = 0, I<tspan baseline-shift="sub" font-size="75%">d</tspan> ≠ 0)</text>

      <!-- Capacitor Plates -->
      <rect x="274" y="96" width="14" height="144" rx="3" fill="url(#c12-ch8-dispcurr-grad-pole-n)" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <text x="274" y="84" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">+q(t)</text>

      <rect x="398" y="96" width="14" height="144" rx="3" fill="url(#c12-ch8-dispcurr-grad-pole-s)" stroke="${SCI_PALETTE.blue}" stroke-width="2.2"/>
      <text x="410" y="84" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−q(t)</text>

      <!-- Electric Field E(t) & Displacement Current I_d Between Plates -->
      <g stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch8-dispcurr-arr-emerald)">
        <line x1="296" y1="116" x2="388" y2="116"/>
        <line x1="296" y1="142" x2="388" y2="142"/>
        <line x1="296" y1="194" x2="388" y2="194"/>
        <line x1="296" y1="220" x2="388" y2="220"/>
      </g>
      ${sciPill(343, 168, 'E⃗(t) ↑', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 58, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF })}
      <rect x="272" y="250" width="142" height="24" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="343" y="267" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">d</tspan> = ε<tspan baseline-shift="sub" font-size="75%">0</tspan> (dΦ<tspan baseline-shift="sub" font-size="75%">E</tspan> / dt)</text>

      <!-- Right Lead Wire & Conduction Current I_c -->
      <line x1="412" y1="168" x2="588" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="3.6"/>
      <line x1="472" y1="150" x2="538" y2="150" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" marker-end="url(#c12-ch8-dispcurr-arr-rose)"/>
      <text x="505" y="136" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">c</tspan></text>

      <!-- Bottom Continuity Equation Pill -->
      <rect x="116" y="294" width="408" height="32" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="320" y="315" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">∮_{C} B⃗·dl⃗ = μ₀ (I_{c} + I_{d}) = μ₀ I_{c} + μ₀ ε₀ (dΦ_{E} / dt)</text>
    `
    ),
  },

  MAXWELL_EQUATIONS_OSCILLATING_CHARGE: {
    caption:
      'Figure 8.2: (a) Mutual regeneration of time-varying Electric (E⃗) and Magnetic (B⃗) fields in free space via Faraday and Ampere–Maxwell laws, and (b) Radiation of EM waves by an oscillating electric dipole',
    svg: sciSvg(
      'c12-ch8-maxwell',
      `
      <!-- ==================== (a) REGENERATION CYCLE ==================== -->
      ${sciPanel(24, 24, 292, 312, '(a) E⃗(t) ⇄ B⃗(t) Regeneration', { accent: SCI_PALETTE.ink, titleW: 210 })}

      <rect x="42" y="102" width="112" height="66" rx="10" fill="#fff1f2" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="98" y="128" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Time-Varying</text>
      <text x="98" y="152" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.rose}" text-anchor="middle">E⃗(r⃗, t)</text>

      <rect x="186" y="102" width="112" height="66" rx="10" fill="#eff6ff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="242" y="128" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Time-Varying</text>
      <text x="242" y="152" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.blue}" text-anchor="middle">B⃗(r⃗, t)</text>

      <!-- Coupling Feedback Loops -->
      <path d="M 142 100 Q 170 74 196 100" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch8-maxwell-arr-rose)"/>
      <text x="170" y="80" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">μ<tspan baseline-shift="sub" font-size="75%">0</tspan>ε<tspan baseline-shift="sub" font-size="75%">0</tspan> dΦ<tspan baseline-shift="sub" font-size="75%">E</tspan>/dt</text>

      <path d="M 196 170 Q 170 196 144 170" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch8-maxwell-arr-blue)"/>
      <text x="170" y="200" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−dΦ<tspan baseline-shift="sub" font-size="75%">B</tspan>/dt</text>

      <!-- Speed Box -->
      <rect x="42" y="226" width="256" height="84" rx="8" fill="#ecfdf5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="170" y="256" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Propagates in Free Space at Speed c:</text>
      <text x="170" y="286" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">c = 1 / √(μ<tspan baseline-shift="sub" font-size="75%">0</tspan> ε<tspan baseline-shift="sub" font-size="75%">0</tspan>) = 3.0 × 10⁸ m s⁻¹</text>

      <!-- ==================== (b) OSCILLATING CHARGE SOURCE ==================== -->
      ${sciPanel(332, 24, 284, 312, '(b) Accelerated / Oscillating Charge', { accent: SCI_PALETTE.roseDark, titleW: 238 })}

      <!-- Oscillating Electric Dipole -->
      <line x1="370" y1="114" x2="370" y2="218" stroke="${SCI_PALETTE.ink}" stroke-width="2.8"/>
      <circle cx="370" cy="114" r="10.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="370" y="118" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">+q</text>
      <circle cx="370" cy="218" r="10.5" fill="#dbeafe" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="370" y="222" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−q</text>
      <text x="372" y="250" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">ν<tspan baseline-shift="sub" font-size="75%">wave</tspan> = ν<tspan baseline-shift="sub" font-size="75%">osc</tspan></text>

      <!-- Detached Closed Radiation Loops -->
      <ellipse cx="436" cy="166" rx="22" ry="54" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <ellipse cx="502" cy="166" rx="24" ry="60" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      ${sciDotB(436, 166, 7.5, SCI_PALETTE.blue)}
      ${sciCrossB(502, 166, 7.5, SCI_PALETTE.blue)}

      <!-- Wave Propagation Vector c -->
      <line x1="534" y1="166" x2="598" y2="166" stroke="${SCI_PALETTE.emerald}" stroke-width="2.8" marker-end="url(#c12-ch8-maxwell-arr-emerald)"/>
      <text x="564" y="146" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">c⃗ (E⃗ × B⃗)</text>

      ${sciPill(474, 300, 'Uniform-v / static charges do NOT radiate', { color: SCI_PALETTE.muted, bg: '#f8fafc', border: '#cbd5e1', w: 238, h: 24, fontSize: 12, fontFamily: SCI_FONT_SANS })}
    `
    ),
  },

  TRANSVERSE_EM_WAVE_3D: {
    caption:
      'Figure 8.3: Transverse Plane Electromagnetic Wave propagating along +x-axis — Electric field E⃗ (along y-axis) and Magnetic field B⃗ (along z-axis) oscillate in phase and perpendicular to each other and to the direction of wave propagation c⃗ (along E⃗ × B⃗)',
    svg: sciSvg(
      'c12-ch8-em3d',
      `
      <!-- 3D Isometric Coordinate Axes at Origin (104, 178) -->
      <line x1="164" y1="118" x2="48" y2="234" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch8-em3d-arr-slate)"/>
      ${sciPill(72, 256, 'z (B⃗)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 54, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <line x1="104" y1="278" x2="104" y2="52" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch8-em3d-arr-slate)"/>
      ${sciPill(70, 56, 'y (E⃗)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 54, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <line x1="104" y1="178" x2="588" y2="178" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch8-em3d-arr-slate)"/>
      ${sciPill(576, 152, 'x (c⃗)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 58, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <!-- Magnetic Field B_z Wave (Horizontal/Isometric Z-plane, Rose Filled + Vectors) -->
      <path d="${em3d.bFill}" fill="#ffe4e6" fill-opacity="0.4" stroke="none"/>
      ${em3d.bVecs}
      <path d="${em3d.bStroke}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.6" stroke-dasharray="5,2"/>

      <!-- Electric Field E_y Wave (Vertical Y-plane, Blue Filled + Vectors) -->
      <path d="${em3d.eFill}" fill="#dbeafe" fill-opacity="0.4" stroke="none"/>
      ${em3d.eVecs}
      <path d="${em3d.eStroke}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>

      <!-- Node Dots along x-axis (104, 240, 376, 512) -->
      ${sciDot(104, 178, SCI_PALETTE.ink, 3.6)}
      ${sciDot(240, 178, SCI_PALETTE.ink, 3.6)}
      ${sciDot(376, 178, SCI_PALETTE.ink, 3.6)}
      ${sciDot(512, 178, SCI_PALETTE.ink, 3.6)}

      <!-- Wavelength lambda Bracket between Peak 1 (x=172) and Peak 2 (x=444) -->
      <line x1="172" y1="98" x2="172" y2="42" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="444" y1="98" x2="444" y2="42" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="258" y1="50" x2="175" y2="50" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch8-em3d-arr-muted)"/>
      <line x1="358" y1="50" x2="441" y2="50" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch8-em3d-arr-muted)"/>
      ${sciPill(308, 50, 'λ = 2π / k', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 94, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      <!-- Wave Equation Labels in Open Pockets -->
      ${sciPill(308, 108, 'E⃗ = E₀ sin(kx − ωt) ĵ', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 158, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(218, 290, 'B⃗ = B₀ sin(kx − ωt) k̂', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 158, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Right Summary Pill -->
      <rect x="382" y="254" width="214" height="62" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="489" y="279" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">c = E<tspan baseline-shift="sub" font-size="75%">0</tspan> / B<tspan baseline-shift="sub" font-size="75%">0</tspan> = ω/k = 1/√(μ<tspan baseline-shift="sub" font-size="75%">0</tspan>ε<tspan baseline-shift="sub" font-size="75%">0</tspan>)</text>
      <text x="489" y="302" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Propagation Direction: E⃗ × B⃗</text>
    `
    ),
  },

  EM_ENERGY_MOMENTUM_PRESSURE: {
    caption:
      'Figure 8.4: Energy Density, Intensity & Radiation Pressure — An EM wave cylinder of cross-section A and length c Δt carries energy U = u_avg (A c Δt) with equal electric and magnetic contributions (u_E = u_B) and delivers momentum p = U/c',
    svg: sciSvg(
      'c12-ch8-energy',
      `
      <!-- Cylinder of EM Radiation (length c Delta t) -->
      <rect x="78" y="96" width="286" height="122" fill="url(#c12-ch8-energy-grad-gauss)" stroke="${SCI_PALETTE.blue}" stroke-width="2" stroke-dasharray="6,3"/>
      <ellipse cx="78" cy="157" rx="18" ry="61" fill="#dbeafe" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>

      <!-- Target Surface Area A -->
      <ellipse cx="364" cy="157" rx="18" ry="61" fill="url(#c12-ch8-energy-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="2.6"/>
      <text x="364" y="84" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Area <tspan font-style="italic">A</tspan></text>

      <!-- Propagation Arrows & Equipartition Relation inside Cylinder -->
      <line x1="112" y1="126" x2="328" y2="126" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch8-energy-arr-emerald)"/>
      <line x1="112" y1="188" x2="328" y2="188" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch8-energy-arr-emerald)"/>
      ${sciPill(220, 157, 'u<tspan baseline-shift="sub" font-size="75%">E</tspan> = ½ε<tspan baseline-shift="sub" font-size="75%">0</tspan>E²  =  u<tspan baseline-shift="sub" font-size="75%">B</tspan> = B²/(2μ<tspan baseline-shift="sub" font-size="75%">0</tspan>)', { color: SCI_PALETTE.emeraldDark, bg: '#ffffff', border: '#a7f3d0', w: 222, h: 26, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Length Dimension c Delta t -->
      <line x1="78" y1="224" x2="78" y2="274" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="364" y1="224" x2="364" y2="274" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="146" y1="264" x2="81" y2="264" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch8-energy-arr-muted)"/>
      <line x1="296" y1="264" x2="361" y2="264" stroke="${SCI_PALETTE.muted}" stroke-width="1.8" marker-end="url(#c12-ch8-energy-arr-muted)"/>
      ${sciPill(221, 264, 'Length = c Δt   (Vol = A c Δt)', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 162, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Radiation Force Arrow on Target -->
      <line x1="386" y1="157" x2="432" y2="157" stroke="${SCI_PALETTE.rose}" stroke-width="2.8" marker-end="url(#c12-ch8-energy-arr-rose)"/>
      <text x="410" y="140" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗_{rad}</text>

      <!-- Right Summary Panel -->
      ${sciPanel(442, 46, 174, 268, 'Energy & Momentum', { accent: SCI_PALETTE.ink, titleW: 158 })}

      <rect x="454" y="92" width="150" height="44" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="529" y="119" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">u<tspan baseline-shift="sub" font-size="75%">avg</tspan> = ½ε<tspan baseline-shift="sub" font-size="75%">0</tspan>E<tspan baseline-shift="sub" font-size="75%">0</tspan>² = ε<tspan baseline-shift="sub" font-size="75%">0</tspan>E<tspan baseline-shift="sub" font-size="75%">rms</tspan>²</text>

      <rect x="454" y="144" width="150" height="36" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="529" y="167" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Intensity  I = u<tspan baseline-shift="sub" font-size="75%">avg</tspan> c</text>

      <rect x="454" y="188" width="150" height="52" rx="8" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.2"/>
      <text x="529" y="210" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">• Absorbing: p = U/c</text>
      <text x="529" y="230" font-family="${SCI_FONT_SERIF}" font-size="12.5" fill="${SCI_PALETTE.ink}" text-anchor="middle">P<tspan baseline-shift="sub" font-size="75%">rad</tspan> = I / c</text>

      <rect x="454" y="248" width="150" height="52" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="529" y="270" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">• Reflecting: p = 2U/c</text>
      <text x="529" y="290" font-family="${SCI_FONT_SERIF}" font-size="12.5" fill="${SCI_PALETTE.ink}" text-anchor="middle">P<tspan baseline-shift="sub" font-size="75%">rad</tspan> = 2I / c</text>
    `
    ),
  },

  ELECTROMAGNETIC_SPECTRUM_CHART: {
    caption:
      'Figure 8.5: Complete Electromagnetic Spectrum ordered by increasing frequency ν (Hz) and decreasing wavelength λ (m), from Radio Waves to Gamma (γ) Rays (c = νλ = 3 × 10⁸ m s⁻¹)',
    svg: sciSvg(
      'c12-ch8-spectrum',
      `
      <!-- Top Frequency Arrow (left to right) -->
      <line x1="48" y1="74" x2="592" y2="74" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch8-spectrum-arr-slate)"/>
      ${sciPill(320, 48, 'Increasing Frequency ν (Hz) & Photon Energy E = hν ⟶', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 368, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- 7 Clean Equal Spectrum Columns spanning x = 48..594 (7 * 78 = 546px) -->
      <rect x="48" y="94" width="76" height="122" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <text x="86" y="122" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Radio</text>
      <text x="86" y="152" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">λ &gt; 0.1 m</text>
      <text x="86" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="${SCI_PALETTE.muted}" text-anchor="middle">10⁴–10⁹ Hz</text>

      <rect x="126" y="94" width="76" height="122" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
      <text x="164" y="122" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="#9a3412" text-anchor="middle">Micro</text>
      <text x="164" y="152" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="#9a3412" text-anchor="middle">0.1m–1mm</text>
      <text x="164" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="#c2410c" text-anchor="middle">10⁹–3×10¹¹</text>

      <rect x="204" y="94" width="76" height="122" rx="6" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.5"/>
      <text x="242" y="122" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle"><tspan>Infrared (IR)</tspan></text>
      <text x="242" y="152" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">1mm–700nm</text>
      <text x="242" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="#991b1b" text-anchor="middle">3×10¹¹–4×10¹⁴</text>

      <rect x="282" y="94" width="76" height="122" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
      <text x="320" y="122" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="#854d0e" text-anchor="middle">Visible</text>
      <text x="320" y="152" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="#854d0e" text-anchor="middle">700–400nm</text>
      <text x="320" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="#a16207" text-anchor="middle">4–7.5×10¹⁴</text>

      <rect x="360" y="94" width="76" height="122" rx="6" fill="#ede9fe" stroke="${SCI_PALETTE.violet}" stroke-width="1.5"/>
      <text x="398" y="122" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="#5b21b6" text-anchor="middle">UV</text>
      <text x="398" y="152" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="#5b21b6" text-anchor="middle">400–1 nm</text>
      <text x="398" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="#6d28d9" text-anchor="middle">10¹⁵–3×10¹⁷</text>

      <rect x="438" y="94" width="76" height="122" rx="6" fill="#dbeafe" stroke="${SCI_PALETTE.blue}" stroke-width="1.5"/>
      <text x="476" y="122" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">X-Rays</text>
      <text x="476" y="152" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">1–10⁻³ nm</text>
      <text x="476" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">3×10¹⁷–3×10²⁰</text>

      <rect x="516" y="94" width="76" height="122" rx="6" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.5"/>
      <text x="554" y="122" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Gamma (γ)</text>
      <text x="554" y="152" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">&lt; 10⁻³ nm</text>
      <text x="554" y="182" font-family="${SCI_FONT_SERIF}" font-size="11.5" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">&gt; 3×10¹⁹ Hz</text>

      <!-- Bottom Wavelength Arrow (right to left) -->
      <line x1="592" y1="238" x2="48" y2="238" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch8-spectrum-arr-slate)"/>
      ${sciPill(320, 266, '⟵ Increasing Wavelength λ (m)   (c = νλ = 3 × 10⁸ m s⁻¹ in vacuum)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 420, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Compact Production Mechanism Footer -->
      <text x="320" y="308" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">Sources: LC Circuits (Radio) • Klystron (Micro) • Warm Bodies (IR) • Electron Transitions (Vis/UV)</text>
      <text x="320" y="324" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">Inner-Shell Deceleration (X-Rays) • Radioactive Nuclear Decay (Gamma γ)</text>
    `
    ),
  },

  CAPACITOR_MAGNETIC_FIELD_PROFILE: {
    caption:
      'Figure 8.6: Magnetic Field B(r) Inside and Outside a Charging Circular Capacitor of Plate Radius R — (a) Concentric Amperian loops for r < R and r ≥ R, and (b) Radial plot showing B(r) ∝ r inside (r < R) and B(r) ∝ 1/r outside (r ≥ R)',
    svg: sciSvg(
      'c12-ch8-capb',
      `
      <!-- ==================== (a) CONCENTRIC LOOPS & PLATE ==================== -->
      ${sciPanel(24, 24, 276, 312, '(a) Plate (Radius R) & Amperian Loops', { accent: SCI_PALETTE.ink, titleW: 248 })}

      <!-- Outer Amperian Loop (r > R) -->
      <circle cx="162" cy="184" r="90" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2" stroke-dasharray="5,3"/>
      ${sciPill(162, 76, 'Outer Loop (r &gt; R)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 122, h: 22, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Capacitor Plate of Radius R -->
      <circle cx="162" cy="184" r="62" fill="#ffe4e6" fill-opacity="0.58" stroke="${SCI_PALETTE.rose}" stroke-width="2.4"/>
      <line x1="162" y1="184" x2="216" y2="153" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="196" y="178" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">R</text>

      <!-- Inner Amperian Loop (r < R) -->
      <circle cx="162" cy="184" r="34" fill="#dbeafe" fill-opacity="0.62" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" stroke-dasharray="4,2"/>
      <line x1="162" y1="184" x2="162" y2="151" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch8-capb-arr-blue)"/>
      <text x="148" y="170" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">r</text>
      ${sciDot(162, 184, SCI_PALETTE.ink, 3.6)}

      ${sciPill(162, 304, 'Inside: B ∝ r   |   Outside: B ∝ 1/r', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 204, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) RADIAL PROFILE B(r) VS r ==================== -->
      ${sciPanel(316, 24, 300, 312, '(b) Magnetic Field Profile B(r) vs. r', { accent: SCI_PALETTE.blueDark, titleW: 238 })}
      ${sciGrid(364, 88, 594, 260, 5, 4)}

      <!-- Axes -->
      <line x1="364" y1="260" x2="598" y2="260" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch8-capb-arr-slate)"/>
      <line x1="364" y1="260" x2="364" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch8-capb-arr-slate)"/>
      <text x="594" y="280" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">r</text>
      <text x="356" y="84" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">B(r)</text>

      <!-- Curves: Linear 0..R (x = 364..448, y = 260..118) + Exact 1/r hyperbola R..3.2R -->
      <line x1="364" y1="260" x2="448" y2="118" stroke="${SCI_PALETTE.blue}" stroke-width="3"/>
      <path d="${buildInverseRCurve(448, 590, 260, 142)}" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="3"/>

      <!-- Peak Boundary r = R -->
      <line x1="448" y1="118" x2="448" y2="260" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="364" y1="118" x2="448" y2="118" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4,3"/>
      ${sciDot(448, 118, SCI_PALETTE.rose, 4.8)}
      <text x="448" y="280" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">r = R</text>

      <!-- Callout Pills -->
      ${sciPill(522, 92, 'B<tspan baseline-shift="sub" font-size="75%">max</tspan> = μ<tspan baseline-shift="sub" font-size="75%">0</tspan> I<tspan baseline-shift="sub" font-size="75%">d</tspan> / (2πR)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 152, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(394, 168, 'B ∝ r', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 54, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(528, 178, 'B ∝ 1/r', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 62, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 8 ENTRIES (5 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH8_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     1. CORE DERIVATIONS (5 REQUIRED RATIONALIZED CBSE DERIVATIONS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-8-der-1',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'derivations',
    title:
      '8.1 Inconsistency of Ampere’s Circuital Law, Displacement Current (I_d) & Ampere–Maxwell Law',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
During the charging or discharging of a capacitor, a time-varying electric flux $\\Phi_E$ between the plates produces a magnetic field just like a conduction current $I_c$. James Clerk Maxwell defined the **Displacement Current ($I_d$)** as:
$$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt} = I_c$$
and generalised Ampere’s Circuital Law to the **Ampere–Maxwell Law**:
$$\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 (I_c + I_d) = \\mu_0 I_c + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$$
[/STATEMENT]

[DIAGRAM:DISPLACEMENT_CURRENT_CAPACITOR]

[DERIVATION]
**1. Inconsistency of Ampere’s Circuital Law During Capacitor Charging:**
Consider a parallel-plate capacitor of plate area $A$ being charged by a time-varying conduction current $I_c(t) = \\frac{dq}{dt}$ in the connecting leads (Figure 8.1). Let $C$ be a circular Amperian loop surrounding the left connecting wire.
- **Applying $\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$ to Flat Disk Surface $S_1$:**
  The conduction wire pierces $S_1$ carrying current $I_c$, so:
  $$\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_c$$
- **Applying $\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$ to Tiffin-Box / Pouch Surface $S_2$:**
  Now stretch the surface bounded by the **exact same perimeter loop $C$** into a pouch $S_2$ that passes through the vacuum gap between the capacitor plates. Since no conduction charge crosses the gap ($I_c = 0$ through $S_2$):
  $$\\oint_C \\vec{B}\\cdot d\\vec{l} = 0$$
This contradiction ($\\mu_0 I_c \\neq 0$ for the same closed path $C$) proves that the original Ampere’s law is incomplete when electric fields vary with time.

---

**2. Derivation of Displacement Current ($I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$) & Equivalence $I_d = I_c$:**
1. **Electric Field and Electric Flux Between the Capacitor Plates:**
   At any instant when the charge on the plates is $q(t)$, the uniform electric field in the gap between the plates is:
   $$E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{q}{\\varepsilon_0 A}$$
   Hence, the electric flux $\\Phi_E$ threading the pouch surface $S_2$ between the plates is:
   $$\\Phi_E = E A = \\left(\\frac{q}{\\varepsilon_0 A}\\right) A = \\frac{q}{\\varepsilon_0} \\implies q = \\varepsilon_0 \\Phi_E$$

2. **Differentiating with Respect to Time $t$:**
   $$\\frac{dq}{dt} = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$$
   Since $\\frac{dq}{dt} = I_c$ is the conduction current entering the plate, Maxwell defined the term on the right as the **Displacement Current ($I_d$)**:
   $$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = \\varepsilon_0 A \\frac{dE}{dt} = C\\frac{dV}{dt}$$

3. **Continuity of Total Current ($I = I_c + I_d$):**
   - **Outside the capacitor plates (through $S_1$):** $I_c \\neq 0$ and $I_d = 0$, so $I_{\\text{total}} = I_c$.
   - **Between the capacitor plates (through $S_2$):** $I_c = 0$ and $I_d = I_c$, so $I_{\\text{total}} = I_d = I_c$.
   Replacing $I_{\\text{enc}}$ by the total current $(I_c + I_d)$ yields the **Ampere–Maxwell Law**:
   $$\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + I_d) = \\mu_0 I_c + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$$
[/DERIVATION]

[RESULT]
$$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = I_c, \\qquad \\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt}\\right)$$
[/RESULT]

[TIP]
**Conduction Current vs. Displacement Current:** While $I_c$ arises from the physical drift of electrons in a conductor and produces $I_c^2 R$ Joule heating, $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$ exists even in a perfect vacuum whenever the electric field changes with time, and produces a **magnetic field** identical to that of $I_c$ without any Ohmic heating.
[/TIP]`,
  },

  {
    id: 'xii-8-der-2',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'derivations',
    title:
      '8.2 Maxwell’s Four Equations of Electromagnetism & Source of Electromagnetic Waves',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
All classical electric, magnetic, and optical phenomena are governed by **Maxwell’s Four Equations**:
1. **Gauss’s Law in Electrostatics:** $\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$
2. **Gauss’s Law in Magnetism:** $\\oint_S \\vec{B}\\cdot d\\vec{A} = 0$
3. **Faraday’s Law of Electromagnetic Induction:** $\\oint_C \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$
4. **Ampere–Maxwell Circuital Law:** $\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_c + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$
[/STATEMENT]

[DIAGRAM:MAXWELL_EQUATIONS_OSCILLATING_CHARGE]

[DERIVATION]
**1. Physical Significance of Each of Maxwell’s Four Equations:**
1. **Gauss’s Law for Electricity ($\\oint \\vec{E}\\cdot d\\vec{A} = q_{\\text{enc}}/\\varepsilon_0$):** Electric charges are the sources and sinks of electrostatic field lines, and the electrostatic force obeys an inverse-square law.
2. **Gauss’s Law for Magnetism ($\\oint \\vec{B}\\cdot d\\vec{A} = 0$):** Isolated magnetic monopoles do not exist in nature; magnetic field lines always form closed continuous loops.
3. **Faraday’s Law ($\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$):** A time-varying magnetic field induces a non-conservative circulating electric field $\\vec{E}$.
4. **Ampere–Maxwell Law ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_c + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$):** Both moving charges (conduction current $I_c$) and time-varying electric fields (displacement current $I_d$) produce a circulating magnetic field $\\vec{B}$.

---

**2. Maxwell’s Equations in Free Space (Vacuum, $q = 0, I_c = 0$) & Self-Sustaining EM Waves:**
In a charge-free, current-free region of vacuum ($q_{\\text{enc}} = 0, I_c = 0$), the third and fourth equations exhibit complete symmetry:
$$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt} \\qquad \\text{and} \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = +\\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$$
- A time-varying electric field $\\vec{E}(t)$ generates a time-varying magnetic field $\\vec{B}(t)$, which in turn generates a time-varying electric field $\\vec{E}(t)$, and so on.
- These coupled, mutually regenerating $\\vec{E}$ and $\\vec{B}$ perturbations propagate through empty space as a **self-sustaining Electromagnetic Wave** at speed $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$.

---

**3. Source of Electromagnetic Waves — Why Only Accelerated Charges Radiate:**
- **Stationary charge ($v = 0$):** Produces only a static electric field $\\vec{E}$ ($\\vec{B} = \\vec{0}$); does not radiate EM waves.
- **Charge moving with uniform velocity ($\\vec{v} = \\text{constant}, \\vec{a} = \\vec{0}$):** Produces steady electric and magnetic fields, but no self-sustaining wave detachments; does not radiate EM waves.
- **Accelerated / Oscillating charge ($\\vec{a} \\neq \\vec{0}$):** A charge oscillating harmonically with frequency $\\nu$ continuously produces time-varying $\\vec{E}(t)$ and $\\vec{B}(t)$ fields that radiate outward as an electromagnetic wave of the **exact same frequency $\\nu$**.
[/DERIVATION]

[RESULT]
$$\\text{In Vacuum } (q=0, I_c=0): \\quad \\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}, \\qquad c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-der-3',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'derivations',
    title:
      '8.3 Transverse Nature, Mathematical Representation & Speed of a Plane Electromagnetic Wave',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
For a monochromatic plane electromagnetic wave propagating along the $+x$-axis in free space, the electric field $\\vec{E}$ (along $\\hat{j}$) and magnetic field $\\vec{B}$ (along $\\hat{k}$) are mutually perpendicular, transverse to the direction of propagation ($\\hat{i} = \\hat{j} \\times \\hat{k}$), and oscillate **in phase**:
$$\\vec{E}(x,t) = E_0 \\sin(kx - \\omega t)\\,\\hat{j}, \\qquad \\vec{B}(x,t) = B_0 \\sin(kx - \\omega t)\\,\\hat{k}$$
with amplitude ratio and wave speed:
$$\\frac{E_0}{B_0} = \\frac{E_{\\text{rms}}}{B_{\\text{rms}}} = \\frac{\\omega}{k} = c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$$
[/STATEMENT]

[DIAGRAM:TRANSVERSE_EM_WAVE_3D]

[DERIVATION]
**1. Transverse Nature of Electromagnetic Waves (From Gauss’s Laws in Free Space):**
Consider a plane wave travelling along the $+x$-axis so that $\\vec{E}$ and $\\vec{B}$ depend only on $x$ and $t$.
- Enclose a rectangular Gaussian box of cross-section $\\Delta y\\,\\Delta z$ and length $\\Delta x$ in charge-free space ($q_{\\text{enc}} = 0$).
- By Gauss’s law $\\oint \\vec{E}\\cdot d\\vec{A} = 0$, the flux through the faces normal to $y$ and $z$ cancels, leaving $[E_x(x + \\Delta x) - E_x(x)]\\Delta y\\,\\Delta z = 0 \\implies \\frac{\\partial E_x}{\\partial x} = 0$. Since a static field is not part of the wave, $E_x = 0$.
- Similarly, Gauss’s law in magnetism $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ yields $B_x = 0$.
Therefore, both $\\vec{E}$ and $\\vec{B}$ have zero components along the propagation axis $x$ — proving that **electromagnetic waves are strictly transverse** ($\\vec{E} \\perp \\vec{c}$ and $\\vec{B} \\perp \\vec{c}$).

---

**2. Wave Equations & Key Wave Parameters:**
Choosing the plane of polarization of $\\vec{E}$ along the $y$-axis, $\\vec{B}$ must lie along the $z$-axis so that $\\vec{E} \\times \\vec{B}$ points along the $+x$ propagation direction:
$$\\vec{E}(x,t) = E_y\\,\\hat{j} = E_0 \\sin(kx - \\omega t)\\,\\hat{j}$$
$$\\vec{B}(x,t) = B_z\\,\\hat{k} = B_0 \\sin(kx - \\omega t)\\,\\hat{k}$$
- **Propagation Constant (Wave Number):** $k = \\frac{2\\pi}{\\lambda}$ ($\\text{rad m}^{-1}$)
- **Angular Frequency:** $\\omega = 2\\pi\\nu = \\frac{2\\pi}{T}$ ($\\text{rad s}^{-1}$)
- **Phase Speed & Field Ratio from Faraday / Maxwell Equations:**
  Applying Faraday’s law $\\frac{\\partial E_y}{\\partial x} = -\\frac{\\partial B_z}{\\partial t}$ gives $k E_0 = \\omega B_0$, and Ampere–Maxwell law $-\\frac{\\partial B_z}{\\partial x} = \\mu_0 \\varepsilon_0 \\frac{\\partial E_y}{\\partial t}$ gives $k B_0 = \\mu_0 \\varepsilon_0 \\omega E_0$. Combining these two equations yields:
  $$\\frac{E_0}{B_0} = \\frac{\\omega}{k} = \\nu\\lambda = c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3.0 \\times 10^8\\text{ m s}^{-1}$$

---

**3. Speed of Electromagnetic Waves in a Material Medium:**
In a dielectric/magnetic medium of absolute permittivity $\\varepsilon = \\varepsilon_0 \\varepsilon_r$ and permeability $\\mu = \\mu_0 \\mu_r$, the speed of light is:
$$v = \\frac{1}{\\sqrt{\\mu \\varepsilon}} = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}\\sqrt{\\mu_r \\varepsilon_r}} = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}} = \\frac{c}{n}$$
where $n = \\sqrt{\\mu_r \\varepsilon_r}$ is the **refractive index** of the medium, and inside the medium $\\frac{E_0}{B_0} = v$.
[/DERIVATION]

[RESULT]
$$\\vec{E} \\perp \\vec{B} \\perp \\vec{c}, \\qquad \\hat{c} = \\frac{\\vec{E} \\times \\vec{B}}{|\\vec{E} \\times \\vec{B}|}, \\qquad c = \\frac{E_0}{B_0} = \\frac{\\omega}{k} = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}, \\qquad n = \\frac{c}{v} = \\sqrt{\\mu_r \\varepsilon_r}$$
[/RESULT]

[TIP]
**Quick Sign & Direction Check in EM Wave Equations:**
- A wave of the form $\\sin(kx - \\omega t)$ propagates along the **positive $+x$-direction**, whereas $\\sin(kx + \\omega t)$ propagates along the **negative $-x$-direction**.
- Always use the cross-product rule $\\hat{E} \\times \\hat{B} = \\hat{c}$ to find the unit vector of $\\vec{E}$ or $\\vec{B}$.
[/TIP]`,
  },

  {
    id: 'xii-8-der-4',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'derivations',
    title:
      '8.4 Energy Density (u_E = u_B), Intensity (I = u_avg c), Momentum (p = U/c) & Radiation Pressure of EM Waves',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
In a plane electromagnetic wave in free space, the energy is shared **equally** between the electric and magnetic fields ($u_E = u_B$). The total average energy density $u_{\\text{avg}}$, wave intensity $I$, and momentum $p$ carried by total energy $U$ are:
$$u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_0^2}{2\\mu_0} = \\frac{B_{\\text{rms}}^2}{\\mu_0}, \\qquad I = u_{\\text{avg}}\\,c = \\frac{1}{2}c\\varepsilon_0 E_0^2, \\qquad p = \\frac{U}{c}$$
[/STATEMENT]

[DIAGRAM:EM_ENERGY_MOMENTUM_PRESSURE]

[DERIVATION]
**1. Proof that Electric Energy Density Equals Magnetic Energy Density ($u_E = u_B$):**
At any point in an electromagnetic wave, the instantaneous electric energy density is $u_E = \\frac{1}{2}\\varepsilon_0 E^2$ and the instantaneous magnetic energy density is $u_B = \\frac{B^2}{2\\mu_0}$.
Using the relations $B = \\frac{E}{c}$ and $c^2 = \\frac{1}{\\mu_0 \\varepsilon_0}$:
$$u_B = \\frac{B^2}{2\\mu_0} = \\frac{(E/c)^2}{2\\mu_0} = \\frac{E^2}{2\\mu_0 \\left(\\frac{1}{\\mu_0 \\varepsilon_0}\\right)} = \\frac{1}{2}\\varepsilon_0 E^2 = u_E$$
Thus, at every instant and on average, **half of the wave’s energy resides in the electric field and half in the magnetic field**.

---

**2. Total Average Energy Density ($u_{\\text{avg}}$):**
For $E(x,t) = E_0\\sin(kx - \\omega t)$ and $B(x,t) = B_0\\sin(kx - \\omega t)$, since $\\langle\\sin^2(kx - \\omega t)\\rangle = \\frac{1}{2}$:
$$\\langle u_E \\rangle = \\frac{1}{2}\\varepsilon_0 \\langle E^2 \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2, \\qquad \\langle u_B \\rangle = \\frac{1}{4\\mu_0} B_0^2 = \\frac{1}{2\\mu_0} B_{\\text{rms}}^2$$
Adding both equal halves gives the **total average energy density**:
$$u_{\\text{avg}} = \\langle u_E \\rangle + \\langle u_B \\rangle = 2\\langle u_E \\rangle = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_0^2}{2\\mu_0} = \\frac{B_{\\text{rms}}^2}{\\mu_0}$$

---

**3. Intensity ($I$) of an Electromagnetic Wave:**
Consider a cylindrical volume of cross-sectional area $A$ perpendicular to the direction of propagation (Figure 8.4). In time $\\Delta t$, all the wave energy contained within length $L = c\\,\\Delta t$ (volume $V = A c\\,\\Delta t$) crosses area $A$:
$$\\Delta U = u_{\\text{avg}} V = u_{\\text{avg}} (A c\\,\\Delta t)$$
By definition, **Intensity ($I$)** is the energy crossing per unit normal area per unit time:
$$I = \\frac{\\Delta U}{A\\,\\Delta t} = u_{\\text{avg}}\\,c = \\frac{1}{2} c \\varepsilon_0 E_0^2 = c \\varepsilon_0 E_{\\text{rms}}^2 \\quad (\\text{SI unit: W m}^{-2})$$

---

**4. Momentum ($p$) and Radiation Pressure ($P_{\\text{rad}}$):**
An electromagnetic wave carrying total energy $U$ also carries linear momentum $p = \\frac{U}{c}$.
- **Completely Absorbing Surface:** $\\Delta p = \\frac{U}{c} \\implies F_{\\text{rad}} = \\frac{1}{c}\\frac{dU}{dt} = \\frac{I A}{c} \\implies P_{\\text{rad}} = \\frac{F_{\\text{rad}}}{A} = \\frac{I}{c} = u_{\\text{avg}}$.
- **Completely Reflecting Surface (Normal Incidence):** Momentum reverses from $+p$ to $-p$, so $\\Delta p = \\frac{2U}{c} \\implies F_{\\text{rad}} = \\frac{2 I A}{c} \\implies P_{\\text{rad}} = \\frac{2I}{c} = 2 u_{\\text{avg}}$.
[/DERIVATION]

[RESULT]
$$u_E = u_B, \\qquad u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\varepsilon_0 E_{\\text{rms}}^2, \\qquad I = u_{\\text{avg}}\\,c, \\qquad P_{\\text{rad}} = \\begin{cases} I/c & \\text{(absorbing)} \\\\ 2I/c & \\text{(reflecting)} \\end{cases}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-der-5',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'derivations',
    title:
      '8.5 The Electromagnetic Spectrum (Classification, Wavelength/Frequency Ranges, Production, Detection & Uses)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
The **Electromagnetic Spectrum** is the continuous, orderly classification of electromagnetic waves according to their wavelength $\\lambda$ or frequency $\\nu$ (related in vacuum by $c = \\nu\\lambda = 3.0 \\times 10^8\\text{ m s}^{-1}$), spanning from long-wavelength **Radio Waves** to ultra-short-wavelength **Gamma ($\\gamma$) Rays**.
[/STATEMENT]

[DIAGRAM:ELECTROMAGNETIC_SPECTRUM_CHART]

[DERIVATION]
**Complete CBSE Board Reference Table of the 7 Electromagnetic Spectrum Bands:**

1. **Radio Waves ($\\lambda > 0.1\\text{ m}$, $\\nu \\sim 500\\text{ kHz}$ to $1000\\text{ MHz}$):**
   - **Production:** Rapid acceleration and deceleration of electrons in conducting aerials / LC oscillator circuits.
   - **Detection:** Receiver aerials tuned with LC circuits.
   - **Uses:** AM band ($530\\text{–}1710\\text{ kHz}$), Shortwave band (up to $54\\text{ MHz}$), TV waves ($54\\text{–}890\\text{ MHz}$), FM radio ($88\\text{–}108\\text{ MHz}$), and UHF cellular mobile communication.

2. **Microwaves ($\\lambda: 0.1\\text{ m}$ to $1\\text{ mm}$, $\\nu \\sim 10^9\\text{ Hz}$ to $3 \\times 10^{11}\\text{ Hz}$):**
   - **Production:** Special vacuum tubes (**Klystrons, Magnetrons, and Gunn diodes**).
   - **Detection:** Point-contact diodes.
   - **Uses:** **Radar systems** for aircraft navigation and speed guns (short $\\lambda$ allows narrow directional beams), and **Microwave ovens** (frequency tuned to the resonant frequency of water molecules $\\sim 2.45\\text{ GHz}$).

3. **Infrared (IR) Waves / Heat Waves ($\\lambda: 1\\text{ mm}$ to $700\\text{ nm}$, $\\nu \\sim 3 \\times 10^{11}\\text{ Hz}$ to $4 \\times 10^{14}\\text{ Hz}$):**
   - **Production:** Vibration and rotation of atoms and molecules in hot bodies.
   - **Detection:** Thermopiles, bolometers, infrared photographic film, and IR photodiodes.
   - **Uses:** Maintaining Earth's warmth via the **Greenhouse Effect**, thermal night-vision imaging, muscular physical therapy, satellite earth-resource photography, and TV remote LEDs.

4. **Visible Light ($\\lambda: 700\\text{ nm}$ [Red] to $400\\text{ nm}$ [Violet], $\\nu \\sim 4 \\times 10^{14}\\text{ Hz}$ to $7.5 \\times 10^{14}\\text{ Hz}$):**
   - **Production:** Outer-shell atomic electron transitions from higher to lower energy levels.
   - **Detection:** Human eye, photocells, photographic emulsions.

5. **Ultraviolet (UV) Rays ($\\lambda: 400\\text{ nm}$ to $1\\text{ nm}$, $\\nu \\sim 7.5 \\times 10^{14}\\text{ Hz}$ to $3 \\times 10^{17}\\text{ Hz}$):**
   - **Production:** Inner-shell atomic transitions, very hot bodies (the Sun, welding arcs, mercury vapour lamps).
   - **Detection:** Photocells, photographic film (blocked by ordinary glass; transmitted by **quartz**).
   - **Uses:** **LASIK eye surgery**, UV water purifiers (killing bacteria/germs), forensic fingerprint detection; absorbed by the stratospheric **ozone layer** ($15\\text{–}50\\text{ km}$).

6. **X-Rays ($\\lambda: 1\\text{ nm}$ to $10^{-3}\\text{ nm}$, $\\nu \\sim 3 \\times 10^{17}\\text{ Hz}$ to $3 \\times 10^{20}\\text{ Hz}$):**
   - **Production:** Bombarding a heavy metal target (e.g., tungsten/molybdenum) with high-energy electrons (Bremsstrahlung and inner-shell transitions).
   - **Detection:** Photographic film, Geiger tubes, ionisation chambers.
   - **Uses:** Medical radiography (bone fractures), CT scans, radiotherapy for cancer, and crystal structure analysis (Bragg diffraction).

7. **Gamma ($\\gamma$) Rays ($\\lambda < 10^{-3}\\text{ nm} = 10^{-12}\\text{ m}$, $\\nu > 3 \\times 10^{19}\\text{ Hz}$):**
   - **Production:** Radioactive nuclear decay and nuclear reactions.
   - **Detection:** Geiger–Müller counters, scintillation detectors, ionisation chambers.
   - **Uses:** Cancer radiotherapy (destroying malignant tumours) and food preservation.
[/DERIVATION]

[RESULT]
$$\\lambda_{\\text{Radio}} > \\lambda_{\\text{Micro}} > \\lambda_{\\text{IR}} > \\lambda_{\\text{Visible}} > \\lambda_{\\text{UV}} > \\lambda_{\\text{X-ray}} > \\lambda_{\\gamma}, \\qquad c = \\nu\\lambda = 3.0 \\times 10^8\\text{ m s}^{-1}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     2. SELECTED NCERT EXAMPLES (4 EXAMPLES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-8-ex-1',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'examples',
    title:
      'NCERT Example 8.1: Magnetic Field Inside a Parallel-Plate Capacitor Due to Displacement Current',
    sourceBadge: 'NCERT Example 8.1',
    content: `[STATEMENT]
A parallel plate capacitor with circular plates of radius $1\\text{ m}$ has a capacitance of $1\\text{ nF}$. At $t = 0$, it is connected for charging in series with a resistor $R = 1\\text{ M}\\Omega$ across a $2\\text{ V}$ battery. Calculate the magnetic field at a point $P$, halfway between the centre and the periphery of the plates, after $t = 10^{-3}\\text{ s}$. (The charge on the capacitor at time $t$ is $q(t) = C V [1 - \\exp(-t/\\tau)]$, where the time constant $\\tau = C R$ is equal to $10^{-3}\\text{ s}$).
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Radius of circular capacitor plates, $R_{\\text{plate}} = 1.0\\text{ m}$
- Capacitance, $C = 1\\text{ nF} = 1.0 \\times 10^{-9}\\text{ F}$; Resistance, $R = 1\\text{ M}\\Omega = 1.0 \\times 10^6\\text{ }\\Omega$
- Time constant, $\\tau = C R = (10^{-9}\\text{ F})(10^6\\text{ }\\Omega) = 1.0 \\times 10^{-3}\\text{ s}$
- Battery voltage, $V = 2.0\\text{ V}$; Observation point radius, $r = 0.5\\text{ m}$ at $t = 10^{-3}\\text{ s}$

**Step 1: Total Displacement Current $I_d(t)$ Between the Plates at $t = 10^{-3}\\text{ s}$:**
Since $q(t) = C V (1 - e^{-t/\\tau})$, the charging conduction current (and hence the total displacement current $I_d$) at time $t = \\tau = 10^{-3}\\text{ s}$ is:
$$I_d = I_c = \\frac{dq}{dt} = \\frac{C V}{\\tau} e^{-t/\\tau} = \\frac{V}{R} e^{-1} = \\frac{2.0\\text{ V}}{10^6\\text{ }\\Omega} \\times \\frac{1}{2.718} \\approx 0.736 \\times 10^{-6}\\text{ A}$$

**Step 2: Fraction of Displacement Current Enclosed by Loop of Radius $r = 0.5\\text{ m}$:**
Construct a circular Amperian loop of radius $r = 0.5\\text{ m}$ parallel to the plates. Since the electric flux is uniformly distributed over the plate area $\\pi R_{\\text{plate}}^2$, the displacement current enclosed by the loop of area $\\pi r^2$ is:
$$I_{d,\\text{enc}} = I_d \\left(\\frac{\\pi r^2}{\\pi R_{\\text{plate}}^2}\\right) = I_d \\left(\\frac{0.5}{1.0}\\right)^2 = \\frac{I_d}{4}$$

**Step 3: Applying the Ampere–Maxwell Law ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{d,\\text{enc}}$):**
$$B(2\\pi r) = \\mu_0 \\left(\\frac{I_d}{4}\\right) \\implies B = \\frac{\\mu_0 I_d}{8\\pi r} = \\frac{(4\\pi \\times 10^{-7}) \\times (0.736 \\times 10^{-6})}{8\\pi \\times 0.5} = 0.736 \\times 10^{-13}\\text{ T} = 7.4 \\times 10^{-14}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$I_d = 0.736\\text{ }\\mu\\text{A}, \\qquad B(r = 0.5\\text{ m}) = 7.4 \\times 10^{-14}\\text{ T}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-ex-2',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'examples',
    title:
      'NCERT Example 8.2: Magnetic Field Vector B⃗ from Electric Field Vector E⃗ in a Plane EM Wave',
    sourceBadge: 'NCERT Example 8.2',
    content: `[STATEMENT]
A plane electromagnetic wave of frequency $25\\text{ MHz}$ travels in free space along the $x$-direction. At a particular point in space and time, $\\vec{E} = 6.3\\,\\hat{j}\\text{ V m}^{-1}$. What is $\\vec{B}$ at this point?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Frequency of EM wave, $\\nu = 25\\text{ MHz} = 2.5 \\times 10^7\\text{ Hz}$
- Direction of wave propagation: $+x$-axis ($\\hat{c} = \\hat{i}$)
- Instantaneous electric field vector, $\\vec{E} = 6.3\\,\\hat{j}\\text{ V m}^{-1}$ (directed along $+y$-axis)
- Speed of light in free space, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$

**Step 1: Magnitude of the Magnetic Field ($B$):**
Using the fundamental amplitude/instantaneous field relation $E = c B$ in free space:
$$B = \\frac{E}{c} = \\frac{6.3\\text{ V m}^{-1}}{3.0 \\times 10^8\\text{ m s}^{-1}} = 2.1 \\times 10^{-8}\\text{ T}$$

**Step 2: Direction of the Magnetic Field Vector ($\hat{B}$):**
Since the wave propagates in the direction of $\\vec{E} \\times \\vec{B}$:
$$\\hat{E} \\times \\hat{B} = \\hat{c} \\implies \\hat{j} \\times \\hat{B} = \\hat{i}$$
Since $\\hat{j} \\times \\hat{k} = \\hat{i}$, the magnetic field $\\vec{B}$ is directed along the **$+z$-axis ($\\hat{k}$)**:
$$\\vec{B} = 2.1 \\times 10^{-8}\\,\\hat{k}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$\\vec{B} = 2.1 \\times 10^{-8}\\,\\hat{k}\\text{ T}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-ex-3',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'examples',
    title:
      'NCERT Example 8.3: Extracting Wavelength, Frequency & Electric Field Equation from B_y(x,t)',
    sourceBadge: 'NCERT Example 8.3',
    content: `[STATEMENT]
The magnetic field in a plane electromagnetic wave is given by:
$$B_y = (2 \\times 10^{-7}\\text{ T})\\sin\\left(0.5 \\times 10^3 x + 1.5 \\times 10^{11} t\\right)$$
(a) What is the wavelength and frequency of the wave?
(b) Write an expression for the electric field.
[/STATEMENT]

[DERIVATION]
**Comparing with the Standard Travelling Wave Form:**
Comparing $B_y = B_0 \\sin(kx + \\omega t)$ with the given equation:
- Peak magnetic field amplitude: $B_0 = 2.0 \\times 10^{-7}\\text{ T}$
- Wave number: $k = 0.5 \\times 10^3\\text{ rad m}^{-1}$
- Angular frequency: $\\omega = 1.5 \\times 10^{11}\\text{ rad s}^{-1}$
- Direction of propagation: Because the argument is $(kx + \\omega t)$, the wave is travelling along the **negative $x$-direction ($-\\hat{i}$)**.

---

**Part (a): Wavelength ($\\lambda$) and Frequency ($\\nu$):**
1. **Wavelength ($\\lambda$):**
   $$\\lambda = \\frac{2\\pi}{k} = \\frac{2 \\times 3.1416}{0.5 \\times 10^3\\text{ m}^{-1}} = 1.257 \\times 10^{-2}\\text{ m} = 1.26\\text{ cm}$$
2. **Frequency ($\\nu$):**
   $$\\nu = \\frac{\\omega}{2\\pi} = \\frac{1.5 \\times 10^{11}\\text{ rad s}^{-1}}{2 \\times 3.1416} \\approx 2.39 \\times 10^{10}\\text{ Hz} = 23.9\\text{ GHz}$$
   *(Check: $\\nu\\lambda = (2.387 \\times 10^{10})(1.257 \\times 10^{-2}) = 3.0 \\times 10^8\\text{ m s}^{-1} = c$).*

---

**Part (b): Complete Expression for the Electric Field Vector $\\vec{E}(x,t)$:**
1. **Electric Field Amplitude ($E_0$):**
   $$E_0 = c B_0 = (3.0 \\times 10^8\\text{ m s}^{-1})(2.0 \\times 10^{-7}\\text{ T}) = 60\\text{ V m}^{-1}$$
2. **Polarization Direction of $\\vec{E}$:**
   Since $\\vec{B}$ is along $+\\hat{j}$ and propagation is along $-\\hat{i}$, the cross product $\\hat{E} \\times \\hat{B} = \\hat{c}$ requires:
   $$\\hat{E} \\times \\hat{j} = -\\hat{i} \\implies \\hat{E} = +\\hat{k} \\quad (\\text{along the } +z\\text{-axis})$$
   Therefore:
   $$E_z(x,t) = (60\\text{ V m}^{-1})\\sin\\left(0.5 \\times 10^3 x + 1.5 \\times 10^{11} t\\right)$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } \\lambda = 1.26\\text{ cm}, \\quad \\nu = 23.9\\text{ GHz}; \\qquad \\text{(b) } E_z = (60\\text{ V m}^{-1})\\sin(0.5 \\times 10^3 x + 1.5 \\times 10^{11} t)$$
[/RESULT]`,
  },

  {
    id: 'xii-8-ex-4',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'examples',
    title:
      'NCERT Example 8.4 & 8.5: Radiation Momentum/Force on an Absorbing Surface & E_rms, B_rms from a 100 W Bulb',
    sourceBadge: 'NCERT Example 8.4 & 8.5',
    content: `[STATEMENT]
**(A) Example 8.4:** Light with an energy flux of $18\\text{ W cm}^{-2}$ falls on a non-reflecting surface at normal incidence. If the surface has an area of $20\\text{ cm}^2$, find the average force exerted on the surface during a $30\\text{ minute}$ time span.
**(B) Example 8.5:** Calculate the electric and magnetic fields produced by the radiation coming from a $100\\text{ W}$ bulb at a distance of $3\\text{ m}$. Assume that the efficiency of the bulb is $2.5\\%$ and it is a point source.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Example 8.4 ($I = 18\\text{ W cm}^{-2}$, $A = 20\\text{ cm}^2$, $t = 30\\text{ min} = 1800\\text{ s}$):**
1. **Total Energy ($U$) Falling on the Surface in $30\\text{ minutes}$:**
   $$U = I A t = (18\\text{ W cm}^{-2})(20\\text{ cm}^2)(1800\\text{ s}) = 6.48 \\times 10^5\\text{ J}$$
2. **Total Momentum ($p$) Delivered (Complete Absorption):**
   $$p = \\frac{U}{c} = \\frac{6.48 \\times 10^5\\text{ J}}{3.0 \\times 10^8\\text{ m s}^{-1}} = 2.16 \\times 10^{-3}\\text{ kg m s}^{-1}$$
3. **Average Radiation Force ($F_{\\text{avg}}$) Exerted on the Surface:**
   $$F_{\\text{avg}} = \\frac{p}{t} = \\frac{I A}{c} = \\frac{2.16 \\times 10^{-3}\\text{ N s}}{1800\\text{ s}} = 1.2 \\times 10^{-6}\\text{ N}$$

---

**Part (B): NCERT Example 8.5 ($P_{\\text{bulb}} = 100\\text{ W}$, $\\eta = 2.5\\%$, $r = 3.0\\text{ m}$):**
1. **Visible Radiation Power & Intensity at $r = 3.0\\text{ m}$:**
   $$P_{\\text{rad}} = 2.5\\% \\text{ of } 100\\text{ W} = 2.5\\text{ W}$$
   Since a point source radiates isotropically over a sphere of area $4\\pi r^2$:
   $$I = \\frac{P_{\\text{rad}}}{4\\pi r^2} = \\frac{2.5\\text{ W}}{4 \\times 3.1416 \\times (3.0\\text{ m})^2} = \\frac{2.5}{113.1} \\approx 0.0221\\text{ W m}^{-2}$$
2. **RMS and Peak Electric Field ($E_{\\text{rms}}, E_0$):**
   Using $I = c \\varepsilon_0 E_{\\text{rms}}^2$:
   $$E_{\\text{rms}} = \\sqrt{\\frac{I}{c \\varepsilon_0}} = \\sqrt{\\frac{0.0221}{(3.0 \\times 10^8)(8.854 \\times 10^{-12})}} = \\sqrt{8.32} \\approx 2.88\\text{ V m}^{-1}$$
   $$E_0 = \\sqrt{2}\\,E_{\\text{rms}} = 1.414 \\times 2.88 \\approx 4.07\\text{ V m}^{-1}$$
3. **RMS and Peak Magnetic Field ($B_{\\text{rms}}, B_0$):**
   $$B_{\\text{rms}} = \\frac{E_{\\text{rms}}}{c} = \\frac{2.88}{3.0 \\times 10^8} = 9.6 \\times 10^{-9}\\text{ T}, \\qquad B_0 = \\frac{E_0}{c} = 1.36 \\times 10^{-8}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } p = 2.16 \\times 10^{-3}\\text{ N s}, \\; F_{\\text{avg}} = 1.2 \\times 10^{-6}\\text{ N}; \\qquad \\text{(B) } E_{\\text{rms}} = 2.9\\text{ V m}^{-1}, \\; B_{\\text{rms}} = 9.6 \\times 10^{-9}\\text{ T}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-8-exc-1',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'exercises',
    title:
      'NCERT Exercise 8.1 & 8.2: Charging Parallel-Plate Capacitor & Displacement Current in AC Capacitor',
    sourceBadge: 'NCERT Exercise 8.1 & 8.2',
    content: `[STATEMENT]
**(A) Exercise 8.1:** Figure shows a capacitor made of two circular plates each of radius $12\\text{ cm}$, and separated by $5.0\\text{ cm}$. The capacitor is being charged by an external source. The charging current is constant and equal to $0.15\\text{ A}$.
(a) Calculate the capacitance and the rate of change of potential difference between the plates.
(b) Obtain the displacement current across the plates.
(c) Is Kirchhoff’s first rule (junction rule) valid at each plate of the capacitor? Explain.

**(B) Exercise 8.2:** A parallel plate capacitor made of circular plates each of radius $R = 6.0\\text{ cm}$ has a capacitance $C = 100\\text{ pF}$. The capacitor is connected to a $230\\text{ V}$ ac supply with an (angular) frequency of $300\\text{ rad s}^{-1}$. What is the rms value of the conduction current? Is the conduction current equal to the displacement current? Determine the amplitude of $\\vec{B}$ at a point $3.0\\text{ cm}$ from the axis between the plates.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 8.1 ($r = 0.12\\text{ m}$, $d = 0.05\\text{ m}$ [or $5.0\\text{ mm}$], $I_c = 0.15\\text{ A}$):**
1. **(a) Capacitance ($C$) and $\\frac{dV}{dt}$:**
   $$C = \\frac{\\varepsilon_0 \\pi r^2}{d} = \\frac{(8.854 \\times 10^{-12}) \\times 3.1416 \\times (0.12)^2}{0.05} = 8.01 \\times 10^{-12}\\text{ F} = 8.01\\text{ pF}$$
   *(Note: If separation is $d = 5.0\\text{ mm} = 5.0 \\times 10^{-3}\\text{ m}$, $C = 80.1\\text{ pF}$).*
   Since $I_c = C\\frac{dV}{dt}$:
   $$\\frac{dV}{dt} = \\frac{I_c}{C} = \\frac{0.15\\text{ A}}{8.01 \\times 10^{-12}\\text{ F}} = 1.87 \\times 10^{10}\\text{ V s}^{-1} \\quad (\\text{or } 1.87 \\times 10^9\\text{ V s}^{-1} \\text{ for } d = 5\\text{ mm})$$
2. **(b) & (c) Displacement Current ($I_d$) and Kirchhoff’s First Rule:**
   $$I_d = I_c = 0.15\\text{ A}$$
   **Yes**, Kirchhoff’s junction rule is valid at each plate provided we define total current as the **sum of conduction and displacement currents ($I = I_c + I_d$)** — conduction current $I_c = 0.15\\text{ A}$ enters the plate and an equal displacement current $I_d = 0.15\\text{ A}$ leaves it across the gap.

---

**Part (B): NCERT Exercise 8.2 ($R = 0.06\\text{ m}$, $C = 100\\text{ pF} = 10^{-10}\\text{ F}$, $V_{\\text{rms}} = 230\\text{ V}$, $\\omega = 300\\text{ rad s}^{-1}$, $r = 0.03\\text{ m}$):**
1. **RMS Conduction & Displacement Current:**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C} = \\omega C V_{\\text{rms}} = 300 \\times 10^{-10} \\times 230 = 6.9 \\times 10^{-6}\\text{ A} = 6.9\\text{ }\\mu\\text{A}$$
   Yes, $i_d(t) = i_c(t)$ at every instant. Peak current is $I_0 = \\sqrt{2}\\,I_{\\text{rms}} = 1.414 \\times 6.9\\text{ }\\mu\\text{A} = 9.76 \\times 10^{-6}\\text{ A}$.
2. **Amplitude of $\\vec{B}$ at $r = 3.0\\text{ cm} = 0.03\\text{ m}$ Inside the Plates ($r < R$):**
   $$B_0 = \\frac{\\mu_0 I_0 r}{2\\pi R^2} = \\frac{(4\\pi \\times 10^{-7}) \\times (9.76 \\times 10^{-6}) \\times 0.03}{2\\pi \\times (0.06)^2} = 1.63 \\times 10^{-11}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } C = 8.01\\text{ pF}, \\; \\frac{dV}{dt} = 1.87 \\times 10^{10}\\text{ V s}^{-1}, \\; I_d = 0.15\\text{ A}; \\qquad \\text{(B) } I_{\\text{rms}} = 6.9\\text{ }\\mu\\text{A}, \\; B_0 = 1.63 \\times 10^{-11}\\text{ T}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-exc-2',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'exercises',
    title:
      'NCERT Exercise 8.5 & 8.6: Radio Wavelength Band (7.5–12 MHz) & Spectrum Identification',
    sourceBadge: 'NCERT Exercise 8.5 & 8.6',
    content: `[STATEMENT]
**(a) Exercise 8.5:** A radio can tune in to any station in the $7.5\\text{ MHz}$ to $12\\text{ MHz}$ band. What is the corresponding wavelength band?
**(b) Exercise 8.6:** A charged particle oscillates about its mean equilibrium position with a frequency of $10^9\\text{ Hz}$. What is the frequency of the electromagnetic waves produced by the oscillator? Which region of the electromagnetic spectrum does it belong to?
[/STATEMENT]

[DERIVATION]
**Part (a): NCERT Exercise 8.5 ($\nu_1 = 7.5\text{ MHz} = 7.5 \times 10^6\text{ Hz}$, $\nu_2 = 12\text{ MHz} = 1.2 \times 10^7\text{ Hz}$):**
Using $c = \\nu\\lambda = 3.0 \\times 10^8\\text{ m s}^{-1}$:
1. **Longest Wavelength (corresponding to $\\nu_1 = 7.5\\text{ MHz}$):**
   $$\\lambda_1 = \\frac{c}{\\nu_1} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{7.5 \\times 10^6\\text{ s}^{-1}} = 40\\text{ m}$$
2. **Shortest Wavelength (corresponding to $\\nu_2 = 12\\text{ MHz}$):**
   $$\\lambda_2 = \\frac{c}{\\nu_2} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{12 \\times 10^6\\text{ s}^{-1}} = 25\\text{ m}$$
Thus, the corresponding wavelength band is **$25\\text{ m}$ to $40\\text{ m}$** (shortwave radio band).

---

**Part (b): NCERT Exercise 8.6 ($\\nu_{\\text{osc}} = 10^9\\text{ Hz}$):**
By Maxwell’s electromagnetic theory, the frequency of the radiated electromagnetic wave is **equal to the frequency of the oscillating charge**:
$$\\nu_{\\text{wave}} = \\nu_{\\text{osc}} = 10^9\\text{ Hz} = 1\\text{ GHz}$$
Its wavelength is $\\lambda = \\frac{3.0 \\times 10^8}{10^9} = 0.30\\text{ m}$, which lies in the **UHF Radio / Microwave boundary region** of the electromagnetic spectrum.
[/DERIVATION]

[RESULT]
$$\\text{(a) Wavelength band: } 25\\text{ m to } 40\\text{ m}; \\qquad \\text{(b) } \\nu = 10^9\\text{ Hz (Radio / Microwave region)}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-exc-3',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'exercises',
    title:
      'NCERT Exercise 8.7 & 8.8: Field Amplitudes, Wave Number & Vector Equations of a Harmonic EM Wave',
    sourceBadge: 'NCERT Exercise 8.7 & 8.8',
    content: `[STATEMENT]
**(A) Exercise 8.7:** The amplitude of the magnetic field part of a harmonic electromagnetic wave in vacuum is $B_0 = 510\\text{ nT}$. What is the amplitude of the electric field part of the wave?
**(B) Exercise 8.8:** Suppose that the electric field amplitude of an electromagnetic wave is $E_0 = 120\\text{ N C}^{-1}$ and that its frequency is $\\nu = 50.0\\text{ MHz}$.
(a) Determine $B_0, \\omega, k,$ and $\\lambda$.
(b) Find expressions for $\\vec{E}$ and $\\vec{B}$.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 8.7 ($B_0 = 510\\text{ nT} = 5.10 \\times 10^{-7}\\text{ T}$):**
$$E_0 = c B_0 = (3.0 \\times 10^8\\text{ m s}^{-1})(5.10 \\times 10^{-7}\\text{ T}) = 153\\text{ V m}^{-1} \\text{ (or N C}^{-1}\\text{)}$$

---

**Part (B): NCERT Exercise 8.8 ($E_0 = 120\\text{ N C}^{-1}$, $\\nu = 50.0\\text{ MHz} = 5.0 \\times 10^7\\text{ Hz}$):**
1. **(a) Calculation of $B_0, \\omega, k,$ and $\\lambda$:**
   - **Magnetic Field Amplitude ($B_0$):**
     $$B_0 = \\frac{E_0}{c} = \\frac{120\\text{ N C}^{-1}}{3.0 \\times 10^8\\text{ m s}^{-1}} = 4.0 \\times 10^{-7}\\text{ T} = 400\\text{ nT}$$
   - **Angular Frequency ($\omega$):**
     $$\\omega = 2\\pi\\nu = 2 \\times 3.1416 \\times (5.0 \\times 10^7\\text{ s}^{-1}) = 3.14 \\times 10^8\\text{ rad s}^{-1}$$
   - **Wave Number ($k$):**
     $$k = \\frac{\\omega}{c} = \\frac{3.14 \\times 10^8\\text{ rad s}^{-1}}{3.0 \\times 10^8\\text{ m s}^{-1}} = 1.05\\text{ rad m}^{-1}$$
   - **Wavelength ($\lambda$):**
     $$\\lambda = \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{5.0 \\times 10^7\\text{ s}^{-1}} = 6.00\\text{ m}$$

2. **(b) Vector Expressions for $\\vec{E}$ and $\\vec{B}$:**
   Assuming the wave propagates along the $+x$-axis ($\\hat{i}$) with $\\vec{E}$ along $+\\hat{j}$ and $\\vec{B}$ along $+\\hat{k}$:
   $$\\vec{E}(x,t) = (120\\text{ N C}^{-1})\\sin\\left[(1.05\\text{ rad m}^{-1})x - (3.14 \\times 10^8\\text{ rad s}^{-1})t\\right]\\,\\hat{j}$$
   $$\\vec{B}(x,t) = (4.0 \\times 10^{-7}\\text{ T})\\sin\\left[(1.05\\text{ rad m}^{-1})x - (3.14 \\times 10^8\\text{ rad s}^{-1})t\\right]\\,\\hat{k}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } E_0 = 153\\text{ N C}^{-1}; \\qquad \\text{(B) } B_0 = 400\\text{ nT}, \\; \\omega = 3.14 \\times 10^8\\text{ rad s}^{-1}, \\; k = 1.05\\text{ m}^{-1}, \\; \\lambda = 6.00\\text{ m}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-exc-4',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'exercises',
    title:
      'NCERT Exercise 8.10: Wavelength, Magnetic Field Amplitude & Equality of Average Energy Densities',
    sourceBadge: 'NCERT Exercise 8.10',
    content: `[STATEMENT]
In a plane electromagnetic wave, the electric field oscillates sinusoidally at a frequency of $2.0 \\times 10^{10}\\text{ Hz}$ and amplitude $48\\text{ V m}^{-1}$.
(a) What is the wavelength of the wave?
(b) What is the amplitude of the oscillating magnetic field?
(c) Show that the average energy density of the $\\vec{E}$ field equals the average energy density of the $\\vec{B}$ field. [$c = 3 \\times 10^8\\text{ m s}^{-1}$].
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Frequency of the wave, $\\nu = 2.0 \\times 10^{10}\\text{ Hz}$
- Electric field amplitude, $E_0 = 48\\text{ V m}^{-1}$
- Speed of light in vacuum, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$

**Part (a): Wavelength of the Wave ($\\lambda$):**
$$\\lambda = \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{2.0 \\times 10^{10}\\text{ s}^{-1}} = 1.5 \\times 10^{-2}\\text{ m} = 1.5\\text{ cm}$$

**Part (b): Amplitude of the Oscillating Magnetic Field ($B_0$):**
$$B_0 = \\frac{E_0}{c} = \\frac{48\\text{ V m}^{-1}}{3.0 \\times 10^8\\text{ m s}^{-1}} = 1.6 \\times 10^{-7}\\text{ T}$$

**Part (c): Proof & Numerical Evaluation of $\\langle u_E \\rangle = \\langle u_B \\rangle$:**
1. **Analytical Proof:**
   Using $E_0 = c B_0$ and $c^2 = \\frac{1}{\\mu_0 \\varepsilon_0}$:
   $$\\langle u_E \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\frac{1}{4}\\varepsilon_0 (c B_0)^2 = \\frac{1}{4}\\varepsilon_0 \\left(\\frac{1}{\\mu_0 \\varepsilon_0}\\right) B_0^2 = \\frac{1}{4\\mu_0} B_0^2 = \\langle u_B \\rangle$$
2. **Numerical Verification:**
   $$\\langle u_E \\rangle = \\langle u_B \\rangle = \\frac{1}{4}(8.854 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2})(48\\text{ V m}^{-1})^2 = 5.10 \\times 10^{-9}\\text{ J m}^{-3}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } \\lambda = 1.5\\text{ cm}, \\qquad \\text{(b) } B_0 = 1.6 \\times 10^{-7}\\text{ T}, \\qquad \\text{(c) } \\langle u_E \\rangle = \\langle u_B \\rangle = 5.1 \\times 10^{-9}\\text{ J m}^{-3}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     4. REFERENCE & COMPETITIVE EDGE (2 PROBLEMS: HALLIDAY & SERWAY)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-8-comp-1',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'competitive',
    title:
      'Induced Magnetic Field Profile B(r) Inside and Outside a Charging Circular Parallel-Plate Capacitor',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    content: `[STATEMENT]
A parallel-plate capacitor with circular plates of radius $R$ is being charged so that the uniform electric field between the plates increases at a steady rate $\\frac{dE}{dt}$ (corresponding to a total displacement current $I_d = \\varepsilon_0 \\pi R^2 \\frac{dE}{dt} = I_c$).
(a) Using the Ampere–Maxwell law, derive the magnitude of the induced magnetic field $B(r)$ as a function of radial distance $r$ from the central symmetry axis both **inside ($r < R$)** and **outside ($r \\ge R$)** the capacitor plates.
(b) Find the radial distance $r$ at which $B(r)$ is maximum and write $B_{\\max}$.
[/STATEMENT]

[DIAGRAM:CAPACITOR_MAGNETIC_FIELD_PROFILE]

[DERIVATION]
By cylindrical symmetry, the induced magnetic field lines are concentric circles around the central axis of the circular plates (Figure 8.6a).

**Case I: Point Inside the Capacitor Plates ($r < R$)**
1. Construct a circular Amperian loop of radius $r < R$ concentric with the plates.
2. The electric flux threading this loop of area $A(r) = \\pi r^2$ is $\\Phi_E(r) = (\\pi r^2) E$.
3. Applying the Ampere–Maxwell law $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E(r)}{dt}$ (since $I_c = 0$ in the gap):
   $$B(2\\pi r) = \\mu_0 \\varepsilon_0 (\\pi r^2)\\frac{dE}{dt} \\implies B(r) = \\frac{1}{2}\\mu_0 \\varepsilon_0 r \\frac{dE}{dt}$$
   Since the total displacement current is $I_d = \\varepsilon_0 (\\pi R^2)\\frac{dE}{dt} \\implies \\varepsilon_0 \\frac{dE}{dt} = \\frac{I_d}{\\pi R^2}$:
   $$B(r) = \\frac{\\mu_0 I_d}{2\\pi R^2}\\,r \\propto r \\qquad (r < R)$$

---

**Case II: Point Outside the Capacitor Plates ($r \\ge R$)**
1. For a circular Amperian loop of radius $r \\ge R$, the loop encloses the **entire** electric flux between the plates of area $\\pi R^2$:
   $$\\Phi_{E,\\text{enc}} = (\\pi R^2) E \\implies \\varepsilon_0 \\frac{d\\Phi_{E,\\text{enc}}}{dt} = I_d = I_c$$
2. Applying the Ampere–Maxwell law:
   $$B(2\\pi r) = \\mu_0 I_d \\implies B(r) = \\frac{\\mu_0 I_d}{2\\pi r} \\propto \\frac{1}{r} \\qquad (r \\ge R)$$
   which is identical to the magnetic field outside a long straight wire carrying current $I_c = I_d$.

---

**Part (b): Maximum Magnetic Field ($B_{\\max}$ at the Plate Rim $r = R$):**
From Figure 8.6b, $B(r)$ increases linearly from $0$ at the axis ($r = 0$) to a peak at the rim ($r = R$), and then decays as $1/r$ for $r > R$:
$$B_{\\max} = B(R) = \\frac{\\mu_0 I_d}{2\\pi R} = \\frac{1}{2}\\mu_0 \\varepsilon_0 R \\frac{dE}{dt}$$
[/DERIVATION]

[RESULT]
$$B(r) = \\begin{cases} \\dfrac{\\mu_0 I_d r}{2\\pi R^2} = \\dfrac{1}{2}\\mu_0\\varepsilon_0 r\\dfrac{dE}{dt} & (r < R) \\\\[10pt] \\dfrac{\\mu_0 I_d}{2\\pi r} & (r \\ge R) \\end{cases}, \\qquad B_{\\max} = B(R) = \\frac{\\mu_0 I_d}{2\\pi R}$$
[/RESULT]`,
  },

  {
    id: 'xii-8-comp-2',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'competitive',
    title:
      'Solar Sail & Radiation Pressure Levitation: Critical Dust Grain Radius Against Solar Gravity',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    content: `[STATEMENT]
The Sun has mass $M_S$ and radiates electromagnetic energy isotropically with total luminosity (power) $L_S$. Consider a spherical interplanetary dust grain of radius $a$ and material density $\\rho$ located at distance $r$ from the center of the Sun, assuming it completely absorbs all solar radiation incident upon its cross-section $\\pi a^2$.
(a) Show that the ratio of the outward **solar radiation force** $F_{\\text{rad}}$ to the inward **gravitational attraction** $F_{\\text{grav}}$ is **independent of the distance $r$** from the Sun.
(b) Derive the **critical grain radius $a_c$** below which solar radiation pressure blows the dust grain outward out of the Solar System.
[/STATEMENT]

[DERIVATION]
**Part (a): Outward Radiation Force vs. Inward Gravitational Force at Distance $r$:**
1. **Solar Intensity at Distance $r$ from the Sun:**
   $$I(r) = \\frac{L_S}{4\\pi r^2}$$
2. **Outward Radiation Force ($F_{\\text{rad}}$) on a Spherical Grain of Effective Projected Area $A_{\\perp} = \\pi a^2$:**
   Since the grain intercepts a circular cross-section $\\pi a^2$ of the solar beam and absorbs it completely:
   $$F_{\\text{rad}} = P_{\\text{rad}}\\,A_{\\perp} = \\frac{I(r)}{c}(\\pi a^2) = \\frac{L_S a^2}{4 c r^2}$$
   *(Notice that $F_{\\text{rad}} \\propto 1/r^2$, obeying the exact same inverse-square dependence on $r$ as gravity!)*

3. **Inward Gravitational Force ($F_{\\text{grav}}$) on the Spherical Grain of Mass $m = \\frac{4}{3}\\pi a^3 \\rho$:**
   $$F_{\\text{grav}} = \\frac{G M_S m}{r^2} = \\frac{4\\pi G M_S \\rho a^3}{3 r^2}$$

4. **Ratio $\\frac{F_{\\text{rad}}}{F_{\\text{grav}}}$ (Independent of $r$):**
   $$\\frac{F_{\\text{rad}}}{F_{\\text{grav}}} = \\frac{L_S a^2 / (4 c r^2)}{4\\pi G M_S \\rho a^3 / (3 r^2)} = \\frac{3 L_S}{16\\pi c G M_S \\rho a}$$
   Since $r^2$ cancels out completely, a grain or solar sail that is in force balance at one distance $r$ from the Sun is in equilibrium at **every** distance $r$!

---

**Part (b): Critical Radius ($a_c$) for Radiation Levitation ($F_{\\text{rad}} = F_{\\text{grav}}$):**
Setting $\\frac{F_{\\text{rad}}}{F_{\\text{grav}}} = 1$:
$$a_c = \\frac{3 L_S}{16\\pi c G M_S \\rho}$$
Because $F_{\\text{rad}} \\propto a^2$ (surface area) while $F_{\\text{grav}} \\propto a^3$ (volume), smaller particles ($a < a_c$) experience a larger radiation force than gravitational pull and are swept outward (forming the anti-solar **radiation tail** of comets).
[/DERIVATION]

[RESULT]
$$\\frac{F_{\\text{rad}}}{F_{\\text{grav}}} = \\frac{3 L_S}{16\\pi c G M_S \\rho a} \\; (\\text{independent of } r), \\qquad a_c = \\frac{3 L_S}{16\\pi c G M_S \\rho}$$
[/RESULT]`,
  },
];
