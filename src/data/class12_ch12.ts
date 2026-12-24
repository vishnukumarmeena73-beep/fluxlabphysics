import { PhysicsEntry, PrebuiltDiagram } from './types';
import { renderCh12DiagramHtml } from '../components/Ch12AtomsDiagrams';
import { renderCh12ProblemDiagramHtml } from '../components/Ch12ProblemDiagrams';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciDot,
  sciPanel,
  sciPill,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH12_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1nAtomsCh12Notes?usp=sharing';

/** Samples a closed radial de Broglie standing wave r(theta) = R + amp*sin(n*theta). */
function sampleBohrWave(cx: number, cy: number, r: number, amp = 12, n = 4, samples = 180): string {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const th = (i / samples) * 2 * Math.PI;
    const rr = r + amp * Math.sin(n * th);
    const x = cx + rr * Math.cos(th);
    const y = cy + rr * Math.sin(th);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `${pts.join(' ')} Z`;
}

/** Samples a transverse wavy photon ray from (x1,y1) to (x2,y2). */
function sampleCh12Photon(x1: number, y1: number, x2: number, y2: number, amp = 3.2, cycles = 3): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const steps = 32;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const w = (t > 0.85 ? (1 - t) / 0.15 : 1) * amp * Math.sin(t * cycles * 2 * Math.PI);
    pts.push(`${i === 0 ? 'M' : 'L'} ${(x1 + dx * t + nx * w).toFixed(1)} ${(y1 + dy * t + ny * w).toFixed(1)}`);
  }
  return pts.join(' ');
}

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 12 (ATOMS)
   ========================================================================== */
export const CLASS12_CH12_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  RUTHERFORD_SCATTERING_TRAJECTORY: {
    caption:
      'Geiger–Marsden α-scattering: (a) Lead-collimated ²¹⁴Bi α-source striking a thin gold foil inside an evacuated chamber with rotatable ZnS detector; (b) Hyperbolic Coulomb trajectories around gold nucleus (+Ze) showing impact parameter b, scattering angle θ, and distance of closest approach r₀.',
    svg: sciSvg(
      'c12-ch12-rutherford',
      `
      <!-- ==================== (a) GEIGER-MARSDEN APPARATUS ==================== -->
      ${sciPanel(22, 22, 248, 316, '(a) Geiger–Marsden Setup', { accent: SCI_PALETTE.amberDark })}

      <!-- Lead Shield & Collimator Bricks housing 214Bi source -->
      <rect x="34" y="150" width="54" height="56" rx="4" fill="#cbd5e1" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <rect x="52" y="171" width="38" height="14" fill="#ffffff" stroke="none"/>
      <line x1="52" y1="171" x2="88" y2="171" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <line x1="52" y1="185" x2="88" y2="185" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="48" cy="178" r="7" fill="${SCI_PALETTE.rose}" stroke="${SCI_PALETTE.roseDark}" stroke-width="1.5"/>
      <text x="61" y="142" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">α Source</text>
      <text x="61" y="219" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Lead Shield</text>

      <!-- Collimated Alpha Beam hitting Gold Foil at (166, 178) -->
      <line x1="56" y1="178" x2="160" y2="178" stroke="${SCI_PALETTE.amber}" stroke-width="2.4" marker-end="url(#c12-ch12-rutherford-arr-amber)"/>

      <!-- Circular Detector Track & Rotatable ZnS Screen -->
      <path d="M 122 114 A 74 74 0 1 1 122 242" fill="none" stroke="${SCI_PALETTE.light}" stroke-width="1.4" stroke-dasharray="4,3"/>
      <!-- Scattered trajectory fan from foil (166, 178) -->
      <line x1="168" y1="178" x2="236" y2="178" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch12-rutherford-arr-emerald)"/>
      <line x1="168" y1="175" x2="226" y2="132" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" marker-end="url(#c12-ch12-rutherford-arr-blue)"/>
      <line x1="168" y1="181" x2="224" y2="226" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" marker-end="url(#c12-ch12-rutherford-arr-blue)"/>
      <line x1="164" y1="174" x2="128" y2="122" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch12-rutherford-arr-rose)"/>

      <!-- Thin Gold Foil Target -->
      <rect x="163.5" y="150" width="5" height="56" rx="2" fill="url(#c12-ch12-rutherford-grad-copper)" stroke="${SCI_PALETTE.amberDark}" stroke-width="1.4"/>
      <text x="166" y="141" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Au Foil</text>

      <!-- Rotatable ZnS Detector Block on upper-right rim -->
      <path d="M 222 121 L 236 140 L 243 135 L 229 116 Z" fill="#1e293b" stroke="${SCI_PALETTE.emerald}" stroke-width="1.4"/>
      <text x="234" y="108" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ZnS</text>
      <text x="218" y="254" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Detector Ring</text>

      ${sciPill(146, 310, 'Most α pass undeflected (>99%)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 204, h: 24, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- ==================== (b) COULOMB HYPERBOLIC TRAJECTORIES ==================== -->
      ${sciPanel(282, 22, 336, 316, '(b) Scattering Trajectories & Closest Approach r₀', { accent: SCI_PALETTE.blueDark })}

      <!-- Central b = 0 Axis -->
      <line x1="296" y1="192" x2="602" y2="192" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="5,4"/>

      <!-- Heavy Gold Nucleus (+Ze) at (544, 192) -->
      <circle cx="544" cy="192" r="18" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <circle cx="544" cy="192" r="10.5" fill="${SCI_PALETTE.rose}"/>
      <text x="544" y="195.5" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="#ffffff" text-anchor="middle">+Ze</text>
      <text x="568" y="224" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Gold Nucleus</text>

      <!-- 1. Large Impact Parameter (small deflection) -->
      <path d="M 302 88 L 486 88 Q 546 88 602 68" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch12-rutherford-arr-emerald)"/>
      <text x="312" y="79" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">Large b (Small θ ≈ 0°)</text>

      <!-- 2. Intermediate Impact Parameter (hyperbolic curve + asymptote + theta) -->
      <line x1="302" y1="136" x2="554" y2="136" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <path d="M 302 136 L 402 136 Q 488 136 534 74" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" marker-end="url(#c12-ch12-rutherford-arr-blue)"/>
      <line x1="452" y1="176" x2="534" y2="74" stroke="${SCI_PALETTE.blue}" stroke-width="1.2" stroke-dasharray="3,3"/>
      <path d="M 508 136 A 26 26 0 0 0 500 116" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.5"/>
      <text x="518" y="124" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}">θ</text>

      <!-- Impact Parameter b Vertical Arrow -->
      <line x1="354" y1="160" x2="354" y2="139" stroke="${SCI_PALETTE.ink}" stroke-width="1.4" marker-end="url(#c12-ch12-rutherford-arr-slate)"/>
      <line x1="354" y1="170" x2="354" y2="189" stroke="${SCI_PALETTE.ink}" stroke-width="1.4" marker-end="url(#c12-ch12-rutherford-arr-slate)"/>
      ${sciPill(354, 165, 'b', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 20, h: 18, fontSize: 13, fontFamily: SCI_FONT_SERIF, fontStyle: 'italic' })}

      <!-- 3. Head-On Collision (b = 0, theta = 180 deg) turning at x = 472 -->
      <line x1="302" y1="187" x2="468" y2="187" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch12-rutherford-arr-rose)"/>
      <path d="M 468 187 A 5 5 0 0 1 468 197" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <line x1="468" y1="197" x2="344" y2="197" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch12-rutherford-arr-rose)"/>
      <text x="386" y="216" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Head-on (θ = 180°)</text>

      <!-- Closest Approach r_0 Bracket -->
      <line x1="473" y1="198" x2="473" y2="256" stroke="${SCI_PALETTE.rose}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="544" y1="210" x2="544" y2="256" stroke="${SCI_PALETTE.rose}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="498" y1="248" x2="476" y2="248" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch12-rutherford-arr-rose)"/>
      <line x1="520" y1="248" x2="541" y2="248" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch12-rutherford-arr-rose)"/>
      <text x="508.5" y="252" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">r₀</text>
      <text x="508" y="274" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Closest Approach</text>

      ${sciPill(450, 310, 'b = Ze² cot(θ/2) / (4πε₀K),   r₀ = 2Ze² / (4πε₀K)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 306, h: 24, fontSize: 12, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  BOHR_ORBITS_QUANTISATION: {
    caption:
      "Bohr's quantised stationary orbits (n = 1, 2, 3 with rₙ = n²a₀/Z) and de Broglie's standing matter-wave condition (2πrₙ = nλ): centripetal acceleration is provided by Coulomb attraction F⃗ₑ while radiation hν = Eᵢ − Ef is emitted only during quantum jumps.",
    svg: sciSvg(
      'c12-ch12-bohr',
      `
      <!-- ==================== (a) BOHR STATIONARY ORBITS ==================== -->
      ${sciPanel(22, 24, 326, 312, '(a) Stationary Orbits & Photon Emission', { accent: SCI_PALETTE.blueDark })}

      <!-- Nucleus (+Ze) centered at (186, 174) -->
      <circle cx="186" cy="174" r="11" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.8"/>
      <circle cx="186" cy="174" r="6" fill="${SCI_PALETTE.rose}"/>
      <text x="186" y="196" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">+Ze</text>

      <!-- Concentric Orbits n = 1, 2, 3 -->
      <circle cx="186" cy="174" r="34" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <circle cx="186" cy="174" r="66" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.1"/>
      <circle cx="186" cy="174" r="100" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.5" stroke-dasharray="5,4"/>

      <!-- Pill-backed Orbit Labels along bottom arc -->
      ${sciPill(186, 208, 'n = 1', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 36, h: 16, fontSize: 10.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(186, 240, 'n = 2', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#93c5fd', w: 36, h: 16, fontSize: 10.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(186, 274, 'n = 3', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 36, h: 16, fontSize: 10.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Electron on n = 2 at (252, 174), Force F_e inward, Velocity v_n upward -->
      <circle cx="252" cy="174" r="6" fill="${SCI_PALETTE.blue}"/>
      <text x="268" y="178" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}">e⁻</text>
      <line x1="252" y1="166" x2="252" y2="118" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch12-bohr-arr-blue)"/>
      <text x="262" y="128" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">v⃗_{n}</text>
      <line x1="245" y1="174" x2="202" y2="174" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch12-bohr-arr-rose)"/>
      <text x="224" y="166" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">F⃗_{e}</text>

      <!-- Quantum Transition n = 3 -> n = 2 & Emitted Wavy Photon -->
      ${sciDot(100, 122, SCI_PALETTE.emerald, 4)}
      <line x1="104" y1="125" x2="128" y2="140" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch12-bohr-arr-emerald)"/>
      <path d="${sampleCh12Photon(114, 130, 52, 98, 3.2, 3)}" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" marker-end="url(#c12-ch12-bohr-arr-emerald)"/>
      ${sciPill(86, 80, 'hν = Eᵢ − E<tspan baseline-shift="sub" font-size="75%">f</tspan>', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 94, h: 22, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      ${sciPill(185, 312, 'Stationary States: Zero Radiation', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 204, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- ==================== (b) DE BROGLIE STANDING WAVE ==================== -->
      ${sciPanel(360, 24, 258, 312, '(b) Quantisation (2πrₙ = nλ)', { accent: SCI_PALETTE.emeraldDark })}

      <circle cx="489" cy="166" r="6" fill="${SCI_PALETTE.rose}"/>
      <text x="489" y="185" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">+Ze</text>
      <circle cx="489" cy="166" r="64" fill="none" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,4"/>

      <!-- Exact Sampled n = 4 Standing Wave -->
      <path d="${sampleBohrWave(489, 166, 64, 12.5, 4)}" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4"/>

      ${sciPill(489, 286, '2πrₙ = n(h / mvₙ) ⇒ L = nh/2π', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 222, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
      <text x="489" y="317" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">Constructive matter wave (n = 4)</text>
    `
    ),
  },

  HYDROGEN_ENERGY_LEVELS_SERIES: {
    caption:
      'Energy level diagram of Hydrogen (Eₙ = −13.6/n² eV) and all five spectral series: Lyman (nf = 1, UV), Balmer (nf = 2, Visible), Paschen (nf = 3, IR), Brackett (nf = 4, IR), and Pfund (nf = 5, IR).',
    svg: sciSvg(
      'c12-ch12-hlevels',
      `
      <!-- Main Frame Title -->
      <text x="292" y="20" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Hydrogen Atom Energy Levels (Eₙ = −13.6 / n² eV) &amp; Spectral Series</text>

      <!-- Horizontal Energy Levels (x = 76 to x = 498) -->
      <!-- n = infinity (0 eV) at y = 38 -->
      <line x1="76" y1="38" x2="498" y2="38" stroke="${SCI_PALETTE.ink}" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="68" y="42" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">n = ∞</text>
      <text x="506" y="42" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}"><tspan>0.00 eV</tspan> (Ionised)</text>

      <!-- n = 5 (-0.54 eV) at y = 70 -->
      <line x1="76" y1="70" x2="498" y2="70" stroke="${SCI_PALETTE.muted}" stroke-width="1.6"/>
      <text x="68" y="74" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">n = 5</text>
      <text x="506" y="74" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}">−0.54 eV</text>

      <!-- n = 4 (-0.85 eV) at y = 108 -->
      <line x1="76" y1="108" x2="498" y2="108" stroke="${SCI_PALETTE.muted}" stroke-width="1.7"/>
      <text x="68" y="112" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">n = 4</text>
      <text x="506" y="112" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}">−0.85 eV</text>

      <!-- n = 3 (-1.51 eV) at y = 152 -->
      <line x1="76" y1="152" x2="498" y2="152" stroke="${SCI_PALETTE.ink}" stroke-width="1.9"/>
      <text x="68" y="156" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">n = 3</text>
      <text x="506" y="156" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}">−1.51 eV</text>

      <!-- n = 2 (-3.40 eV) at y = 216 -->
      <line x1="76" y1="216" x2="498" y2="216" stroke="${SCI_PALETTE.ink}" stroke-width="2.1"/>
      <text x="68" y="220" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">n = 2</text>
      <text x="506" y="220" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">−3.40 eV (1st Exc.)</text>

      <!-- n = 1 (-13.6 eV) at y = 300 -->
      <line x1="76" y1="300" x2="498" y2="300" stroke="${SCI_PALETTE.ink}" stroke-width="2.6"/>
      <text x="68" y="304" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">n = 1</text>
      <text x="506" y="304" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}">−13.6 eV (Ground)</text>

      <!-- 1. Lyman Series (nf = 1, Ultraviolet) -->
      <line x1="102" y1="216" x2="102" y2="297" stroke="${SCI_PALETTE.violet}" stroke-width="1.9" marker-end="url(#c12-ch12-hlevels-arr-violet)"/>
      <line x1="122" y1="152" x2="122" y2="297" stroke="${SCI_PALETTE.violet}" stroke-width="1.9" marker-end="url(#c12-ch12-hlevels-arr-violet)"/>
      <line x1="142" y1="108" x2="142" y2="297" stroke="${SCI_PALETTE.violet}" stroke-width="1.9" marker-end="url(#c12-ch12-hlevels-arr-violet)"/>
      <line x1="162" y1="38" x2="162" y2="297" stroke="${SCI_PALETTE.violet}" stroke-width="1.7" stroke-dasharray="3,2" marker-end="url(#c12-ch12-hlevels-arr-violet)"/>
      ${sciPill(132, 330, '<tspan>Lyman (UV)</tspan>', { color: SCI_PALETTE.violet, bg: '#f5f3ff', border: '#ddd6fe', w: 90, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- 2. Balmer Series (nf = 2, Visible) -->
      <line x1="202" y1="152" x2="202" y2="213" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-blue)"/>
      <line x1="222" y1="108" x2="222" y2="213" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-blue)"/>
      <line x1="242" y1="70" x2="242" y2="213" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-blue)"/>
      <line x1="262" y1="38" x2="262" y2="213" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" stroke-dasharray="3,2" marker-end="url(#c12-ch12-hlevels-arr-blue)"/>
      <text x="195" y="188" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">Hα</text>
      ${sciPill(232, 258, '<tspan>Balmer (Visible)</tspan>', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 108, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- 3. Paschen Series (nf = 3, Infrared) -->
      <line x1="296" y1="108" x2="296" y2="149" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-rose)"/>
      <line x1="316" y1="70" x2="316" y2="149" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-rose)"/>
      <line x1="336" y1="38" x2="336" y2="149" stroke="${SCI_PALETTE.rose}" stroke-width="1.7" stroke-dasharray="3,2" marker-end="url(#c12-ch12-hlevels-arr-rose)"/>
      ${sciPill(316, 184, '<tspan>Paschen (IR)</tspan>', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 92, h: 21, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- 4. Brackett Series (nf = 4, Infrared) -->
      <line x1="376" y1="70" x2="376" y2="105" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-emerald)"/>
      <line x1="396" y1="38" x2="396" y2="105" stroke="${SCI_PALETTE.emerald}" stroke-width="1.7" stroke-dasharray="3,2" marker-end="url(#c12-ch12-hlevels-arr-emerald)"/>
      ${sciPill(386, 130, '<tspan>Brackett (IR)</tspan>', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 88, h: 20, fontSize: 10.5, fontFamily: SCI_FONT_SANS })}

      <!-- 5. Pfund Series (nf = 5, Infrared) -->
      <line x1="464" y1="38" x2="464" y2="67" stroke="${SCI_PALETTE.amber}" stroke-width="2" marker-end="url(#c12-ch12-hlevels-arr-amber)"/>
      ${sciPill(462, 89, '<tspan>Pfund (IR)</tspan>', { color: SCI_PALETTE.amberDark, bg: '#fffbeb', border: '#fde68a', w: 72, h: 20, fontSize: 10.5, fontFamily: SCI_FONT_SANS })}
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 12 ENTRIES (Phase 1/4: Exact Rationalized NCERT 2026–27 Outline)
   Outline: 12.1 → 12.2 → 12.3 → 12.4 → 12.5 → 12.6 → Formula Sheet (LAST)
   ========================================================================== */
export const CLASS12_CH12_ENTRIES: PhysicsEntry[] = [
  /* ========================================================================
     1. CHAPTER NOTES (7 ENTRIES — Phase 1 rebuilds 12.1–12.3 + Formula Sheet)
     ======================================================================== */
  {
    id: 'xii-12-not-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT OVERVIEW',
    title: "12.1 Introduction (Thomson's Model & Atomic Neutrality)",
    sourceBadge: 'NCERT §12.1',
    pyqTag: 'Role-Model Edition • Phase 1 of 4',
    content: `<div id="ch12-intro" class="scroll-mt-32 c11-notes-lines">
<p>Atoms are electrically <strong>neutral</strong>, and the discovery of the negatively charged electron proved they must also contain an equal amount of positive charge.</p>

<h3>J. J. Thomson's Plum-Pudding Model (1898)</h3>
<p><strong>Uniform Positive Sphere:</strong> Thomson pictured the atom as a diffuse sphere of positive charge (radius $\\sim 10^{-10}\\text{ m}$) holding electrons embedded uniformly like seeds in a watermelon.</p>
<p><strong>Stability Picture:</strong> Neutrality was balanced automatically, and vibrating electrons were expected to emit electromagnetic radiation at natural frequencies.</p>

<h3>Why Thomson's Model Failed</h3>
<p><strong>No Large-Angle Scattering:</strong> A spread-out positive charge creates only weak electric fields, so fast $\\alpha$-particles could suffer only tiny deflections—never backward rebounds near $180^\\circ$.</p>
<p><strong>No Discrete Line Spectra:</strong> Continuous electron oscillations could not explain the sharp, characteristic line spectra observed from glowing atomic gases.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Chapter Roadmap &bull; Latest Rationalized NCERT (2026–27)</div>
<p><strong>§12.1–12.3 (Rebuilt):</strong> Thomson's model, Geiger–Marsden $\\alpha$-scattering &amp; Rutherford's nuclear model, and emission/absorption line spectra (deleted §12.3.1 empirical series formulas excluded). &nbsp;&bull;&nbsp; <strong>§12.4–12.6:</strong> Bohr model, qualitative H-line spectra &amp; de Broglie's explanation.</p>
</div>`,
  },

  {
    id: 'xii-12-der-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'EXPERIMENT & DERIVATIONS',
    title: "12.2 Alpha-Particle Scattering & Rutherford's Nuclear Model",
    sourceBadge: 'NCERT §12.2',
    pyqTag: 'CBSE 5M • Eq. (12.1)–(12.6) • Figs. 12.1–12.2',
    content: `<div id="ch12-rutherford" class="scroll-mt-32 c11-notes-lines">
<h3>12.2.1 Geiger–Marsden Experiment (1911)</h3>
<p>On Ernest Rutherford's suggestion, H. Geiger and E. Marsden fired a collimated beam of $5.5\\text{ MeV}$ $\\alpha$-particles ($^{4}_{2}\\text{He}^{2+}$ from $^{214}_{83}\\text{Bi}$) at an ultra-thin <strong>gold foil</strong> ($2.1 \\times 10^{-7}\\text{ m}$ thick).</p>
<p>Scattered particles produced flashes (scintillations) on a rotatable <strong>zinc sulphide (ZnS)</strong> screen, counted through a microscope as a function of scattering angle $\\theta$.</p>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Observation</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Fraction of $\\alpha$-Particles</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Rutherford's Inference</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Pass straight ($\\theta &lt; 1^\\circ$)</td><td class="px-3 py-2 font-mono">$&gt; 99.86\\%$</td><td class="px-3 py-2">Most of the interior of an atom is <strong>empty space</strong>.</td></tr>
<tr><td class="px-3 py-2 font-semibold">Deflected ($\\theta &gt; 1^\\circ$)</td><td class="px-3 py-2 font-mono">$\\sim 0.14\\%$ ($1$ in $8000$ at $&gt; 90^\\circ$)</td><td class="px-3 py-2">Concentrated positive charge $+Ze$ exerts intense Coulomb repulsion.</td></tr>
<tr><td class="px-3 py-2 font-semibold">Rebound ($\\theta \\approx 180^\\circ$)</td><td class="px-3 py-2 font-mono">Very rare</td><td class="px-3 py-2">Nearly all mass lies in a tiny central <strong>nucleus</strong> ($R \\sim 10^{-15}\\text{ m}$).</td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<p><strong>Why Electrons Do Not Deflect $\\alpha$-Particles:</strong> An $\\alpha$-particle is about $7300$ times heavier than an electron, so collisions with atomic electrons cause negligible deflection.</p>
<p><strong>Why Gold Foil Was Chosen:</strong> Gold is highly malleable (thin foil ensures single scattering) and heavy ($Z = 79$, $A = 197$), so the nucleus stays practically stationary.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{r^2}, \\qquad N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.1)">(12.1)</span>
</div>
<div class="flux-key-eq-meta">Coulomb Repulsion &amp; Rutherford Scattering Law &middot; SI Unit of $F$: N &middot; Dimensions: $[M L T^{-2}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$2e,\\ Ze$</dt><dd class="flux-where-desc">Charges on the $\\alpha$-particle and target nucleus <span class="flux-where-unit">(C)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$r$</dt><dd class="flux-where-desc">Centre-to-centre separation <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$N(\\theta)$</dt><dd class="flux-where-desc">Number of $\\alpha$-particles scattered at angle $\\theta$ <span class="flux-where-unit">(count)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon_0$</dt><dd class="flux-where-desc">Permittivity of free space, $8.854 \\times 10^{-12}$ <span class="flux-where-unit">(C² N⁻¹ m⁻²)</span></dd></div>
</dl>
</div>
</div>

${renderCh12DiagramHtml('fig_12_1_geiger_marsden_setup_curve')}

<div class="c11-notes-lines">
<h3>12.2.2 Impact Parameter ($b$) &amp; Alpha-Particle Trajectory</h3>
<p><strong>Impact Parameter ($b$):</strong> The perpendicular distance of the initial velocity vector of an $\\alpha$-particle from the nucleus centre when far away.</p>
<p><strong>Large $b$:</strong> The particle passes far outside the nuclear field, $\\cot(\\theta/2)$ is large, and deflection is negligible ($\\theta \\approx 0^\\circ$).</p>
<p><strong>Small $b$:</strong> Strong inverse-square repulsion bends the path into a steep hyperbola, producing a large scattering angle ($\\theta$).</p>
<p><strong>Head-On Collision ($b = 0$):</strong> Here $\\cot(\\theta/2) = 0$, giving $\\theta = 180^\\circ$—the $\\alpha$-particle slows to zero speed and rebounds along its incoming line.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$b = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Z e^2 \\cot(\\theta/2)}{E_k}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.2)">(12.2)</span>
</div>
<div class="flux-key-eq-meta">Impact Parameter &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$b$</dt><dd class="flux-where-desc">Impact parameter (perpendicular offset) <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$E_k$</dt><dd class="flux-where-desc">Initial kinetic energy of $\\alpha$-particle, $mv^2/2$ <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\theta$</dt><dd class="flux-where-desc">Scattering angle relative to incident beam <span class="flux-where-unit">(rad or deg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$Z$</dt><dd class="flux-where-desc">Atomic number of target nucleus ($Z = 79$ for Au) <span class="flux-where-unit">(dimensionless)</span></dd></div>
</dl>
</div>
</div>

${renderCh12DiagramHtml('fig_12_2_impact_parameter_hyperbolas')}

<div class="c11-notes-lines">
<h3>12.2.3 Distance of Closest Approach ($r_0$)</h3>
<p>In a head-on encounter ($b = 0$), the $\\alpha$-particle stops momentarily at minimum distance $r_0$ before turning back, setting an <strong>upper bound</strong> on the nuclear radius ($R &lt; r_0$).</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch12-closest-approach">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Distance of Closest Approach ($r_0$)</span>
</div>
<p>Far from the nucleus ($r \\to \\infty$), the $\\alpha$-particle has initial kinetic energy $E_k = mv^2/2$ and zero electrostatic potential energy ($U_i = 0$).</p>
<p>At the turning point $r = r_0$, it comes momentarily to rest ($K_f = 0$) and all energy resides as electrostatic potential energy $U_f$. By conservation of mechanical energy:</p>

$$\\begin{aligned}
K_i + U_i &= K_f + U_f \\\\[6pt]
E_k + 0 &= 0 + \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{r_0} \\\\[6pt]
r_0 &= \\frac{1}{4\\pi\\varepsilon_0}\\frac{2 Z e^2}{E_k} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4 Z e^2}{m v^2}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2 Z e^2}{E_k}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.3)">(12.3)</span>
</div>
<div class="flux-key-eq-meta">Distance of Closest Approach &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$r_0$</dt><dd class="flux-where-desc">Minimum distance to nuclear centre ($R_{\\text{nuc}} &lt; r_0$) <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$E_k$</dt><dd class="flux-where-desc">Incident kinetic energy in joules ($1\\text{ MeV} = 1.602 \\times 10^{-13}\\text{ J}$) <span class="flux-where-unit">(J)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Quick Benchmark &bull; 5.5 MeV α-Particle on Gold ($Z = 79$)</div>
<p>Substituting $E_k = 5.5\\text{ MeV}$ and $1/(4\\pi\\varepsilon_0) = 8.99 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$ gives $r_0 \\approx 4.13 \\times 10^{-14}\\text{ m}$ ($41.3\\text{ fm}$), proving the gold nucleus ($R \\approx 7\\text{ fm}$) lies safely inside $r_0$.</p>
</div>

<div class="c11-notes-lines">
<h3>12.2.4 Electron Orbits in Rutherford's Model</h3>
<p>In Rutherford's planetary hydrogen atom ($Z = 1$), the electrostatic attraction between nucleus ($+e$) and electron ($-e$) supplies the centripetal force $mv^2/r$ for a circular orbit of radius $r$.</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch12-rutherford-energy">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Orbital Radius, Kinetic, Potential &amp; Total Energy</span>
</div>
<p>Equating centripetal force to Coulomb attraction links orbital radius $r$ directly to speed $v$:</p>

$$\\begin{aligned}
\\frac{m v^2}{r} &= \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{r^2} \\\\[6pt]
r &= \\frac{e^2}{4\\pi\\varepsilon_0 m v^2}
\\end{aligned}$$

<p>Halving $mv^2 = e^2/(4\\pi\\varepsilon_0 r)$ gives kinetic energy $K$, and adding electrostatic potential energy $U = -e^2/(4\\pi\\varepsilon_0 r)$ yields total energy $E$:</p>

$$\\begin{aligned}
K &= \\frac{1}{2}m v^2 = \\frac{e^2}{8\\pi\\varepsilon_0 r} \\\\[6pt]
E &= K + U = \\frac{e^2}{8\\pi\\varepsilon_0 r} - \\frac{e^2}{4\\pi\\varepsilon_0 r} = -\\frac{e^2}{8\\pi\\varepsilon_0 r}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$r = \\frac{e^2}{4\\pi\\varepsilon_0 m v^2}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.4)">(12.4)</span>
</div>
<div class="flux-key-eq-meta">Classical Orbit Radius (Hydrogen, $Z = 1$) &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$m,\\ v$</dt><dd class="flux-where-desc">Electron mass and orbital speed <span class="flux-where-unit">(kg, m s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$r$</dt><dd class="flux-where-desc">Radius of the circular electron orbit <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.5)">(12.5)</span>
</div>
<div class="flux-key-eq-meta">Total Mechanical Energy &middot; SI Unit: J (or eV) &middot; Dimensions: $[M L^2 T^{-2}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$E$</dt><dd class="flux-where-desc">Total orbital energy; negative sign means <strong>bound</strong> state <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$|E|$</dt><dd class="flux-where-desc">Minimum energy needed to free the electron from orbit <span class="flux-where-unit">(J or eV)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$K = -E, \\qquad U = 2E = -2K$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.6)">(12.6)</span>
</div>
<div class="flux-key-eq-meta">Inverse-Square Coulomb Virial Relations &middot; Valid for any bound circular orbit</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$K$</dt><dd class="flux-where-desc">Orbital kinetic energy ($K &gt; 0$) <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$U$</dt><dd class="flux-where-desc">Electrostatic potential energy ($U &lt; 0$, zero at $\\infty$) <span class="flux-where-unit">(J or eV)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>Two Classical Drawbacks of Rutherford's Model</h3>
<p><strong>Atomic Instability:</strong> An orbiting electron undergoes centripetal acceleration ($v^2/r$), so Maxwell's theory predicts continuous radiation loss—making it spiral into the nucleus in $\\sim 10^{-8}\\text{ s}$.</p>
<p><strong>Continuous Spectrum Contradiction:</strong> As $r$ shrinks continuously, orbital frequency changes smoothly, predicting a continuous rainbow—contradicting sharp, discrete atomic line spectra.</p>
</div>`,
  },

  {
    id: 'xii-12-not-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT & SPECTROSCOPY',
    title: '12.3 Atomic Spectra (Emission & Absorption Lines)',
    sourceBadge: 'NCERT §12.3',
    pyqTag: 'Rationalized 2026–27 • Fig. 12.3 • No Deleted Formulas',
    content: `<div id="ch12-spectra" class="scroll-mt-32 c11-notes-lines">
<p>When a low-pressure gas is excited by an electric discharge, it emits light containing only specific discrete wavelengths rather than a smooth unbroken rainbow.</p>

<p><strong>Continuous Spectrum:</strong> Produced by glowing solids, liquids, or dense gases (e.g., an incandescent bulb filament), displaying all wavelengths smoothly merged together.</p>
<p><strong>Line Emission Spectrum:</strong> Produced by excited low-pressure atomic gases, appearing as sharp <strong>bright lines</strong> against a dark background—each element shows its own unique pattern.</p>
<p><strong>Line Absorption Spectrum:</strong> Produced when white light passes through a cooler atomic gas, leaving sharp <strong>dark lines</strong> against a continuous rainbow at the exact wavelengths the gas emits.</p>
</div>

${renderCh12DiagramHtml('fig_12_3_hydrogen_emission_absorption')}

<div class="c11-law-box">
<div class="c11-callout-kicker">Bridge to §12.4 &bull; Why Line Spectra Demanded Quantum Theory</div>
<p>Because each atom acts as a unique spectroscopic fingerprint—emitting and absorbing only fixed discrete wavelengths—classical orbits failed completely, paving the way directly for <strong>Niels Bohr's quantised atomic model (§12.4)</strong>.</p>
</div>`,
  },

  {
    id: 'xii-12-der-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'POSTULATES & DERIVATIONS',
    title: '12.4 Bohr Model of the Hydrogen Atom',
    sourceBadge: 'NCERT §12.4',
    pyqTag: 'CBSE 5M • Eq. (12.7)–(12.12) • Fig. 12.4',
    content: `<div id="ch12-bohr" class="scroll-mt-32 c11-notes-lines">
<h3>12.4.1 Failure of Rutherford's Classical Model</h3>
<p><strong>Radiative Instability:</strong> By Maxwell's classical theory, an accelerating orbiting electron must continuously radiate EM waves and spiral into the nucleus in $\\sim 10^{-8}\\text{ s}$—yet real atoms remain completely stable.</p>
<p><strong>Continuous vs. Discrete Spectrum:</strong> As the classical electron spirals inward with rising revolution frequency, it should emit a <strong>continuous spectrum</strong>, contradicting sharp observed <strong>discrete line spectra</strong>.</p>

<h3>12.4.2 Bohr's Three Postulates (1913)</h3>
<p><strong>First Postulate (Stationary Orbits):</strong> An electron can revolve in certain stable circular orbits without radiating energy, despite experiencing continuous centripetal acceleration.</p>
<p><strong>Second Postulate (Quantisation of Angular Momentum):</strong> The electron occupies only those orbits whose orbital angular momentum $L$ is an integral multiple of $h/(2\\pi)$:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$L = m v_n r_n = \\frac{n h}{2\\pi} \\qquad (n = 1, 2, 3, \\dots)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.7)">(12.7)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: J s (or kg m² s⁻¹) &middot; Dimensions: $[M L^2 T^{-1}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Orbital angular momentum <span class="flux-where-unit">(J s or kg m² s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$n$</dt><dd class="flux-where-desc">Principal quantum number ($1, 2, 3, \\dots$) <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$h$</dt><dd class="flux-where-desc">Planck's constant, $6.626 \\times 10^{-34}$ <span class="flux-where-unit">(J s)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$r_n,\\ v_n$</dt><dd class="flux-where-desc">Radius and speed in $n$-th stationary state <span class="flux-where-unit">(m, m s⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Third Postulate (Frequency Condition for Transitions):</strong> An electron emits or absorbs a photon only when jumping from one stationary orbit ($E_i$) to another ($E_f$):</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$h\\nu = E_i - E_f \\qquad (E_i &gt; E_f)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.8)">(12.8)</span>
</div>
<div class="flux-key-eq-meta">Bohr Frequency Condition &middot; SI Unit of $h\\nu$: J (or eV) &middot; $\\nu$: Hz</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\nu$</dt><dd class="flux-where-desc">Frequency of the emitted photon <span class="flux-where-unit">(Hz)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$E_i,\\ E_f$</dt><dd class="flux-where-desc">Initial higher and final lower state energies <span class="flux-where-unit">(J or eV)</span></dd></div>
</dl>
</div>
</div>

${renderCh12DiagramHtml('fig_12_4_classical_spiral_vs_bohr')}

<div class="c11-notes-lines">
<h3>12.4.3 Expression for Radius ($r_n$) and Speed ($v_n$) of the $n$-th Orbit</h3>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch12-bohr-radius-speed">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Quantised Orbit Radius ($r_n$) &amp; Speed ($v_n$)</span>
</div>
<p>For hydrogen ($Z = 1$), Coulomb attraction supplies the centripetal force, while Bohr's second postulate quantises angular momentum:</p>

$$\\begin{aligned}
\\frac{m v_n^2}{r_n} &= \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{r_n^2} \\implies m v_n^2 r_n = \\frac{e^2}{4\\pi\\varepsilon_0} \\qquad \\text{(i)} \\\\[6pt]
m v_n r_n &= \\frac{n h}{2\\pi} \\implies v_n = \\frac{n h}{2\\pi m r_n} \\qquad \\text{(ii)}
\\end{aligned}$$

<p>Substituting $v_n$ from (ii) into (i) isolates the quantised orbit radius $r_n$:</p>

$$\\begin{aligned}
m \\left(\\frac{n^2 h^2}{4\\pi^2 m^2 r_n^2}\\right) r_n &= \\frac{e^2}{4\\pi\\varepsilon_0} \\\\[6pt]
\\frac{n^2 h^2}{4\\pi^2 m r_n} &= \\frac{e^2}{4\\pi\\varepsilon_0} \\\\[6pt]
r_n &= \\frac{\\varepsilon_0 h^2}{\\pi m e^2}\\,n^2 = n^2 a_0
\\end{aligned}$$

<p>Substituting $r_n$ back into (ii) yields the quantised orbital speed $v_n$:</p>

$$\\begin{aligned}
v_n &= \\frac{n h}{2\\pi m}\\left(\\frac{\\pi m e^2}{\\varepsilon_0 h^2 n^2}\\right) \\\\[6pt]
    &= \\frac{e^2}{2\\varepsilon_0 h}\\,\\frac{1}{n}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$r_n = \\frac{\\varepsilon_0 h^2}{\\pi m e^2}\\,n^2 = n^2 a_0, \\qquad a_0 = 5.29 \\times 10^{-11}\\text{ m} = 0.529\\text{ Å}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.9)">(12.9)</span>
</div>
<div class="flux-key-eq-meta">Radius of $n$-th Orbit &amp; Bohr Radius &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$a_0$</dt><dd class="flux-where-desc">Bohr radius ($n = 1$ ground-state orbit of H) <span class="flux-where-unit">(0.529 Å)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon_0$</dt><dd class="flux-where-desc">Free-space permittivity, $8.854 \\times 10^{-12}$ <span class="flux-where-unit">(C² N⁻¹ m⁻²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m$</dt><dd class="flux-where-desc">Electron mass, $9.11 \\times 10^{-31}$ <span class="flux-where-unit">(kg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$e$</dt><dd class="flux-where-desc">Elementary charge, $1.602 \\times 10^{-19}$ <span class="flux-where-unit">(C)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$v_n = \\frac{e^2}{2\\varepsilon_0 h}\\,\\frac{1}{n} = \\frac{2.19 \\times 10^6}{n}\\text{ m s}^{-1} \\approx \\frac{c}{137\\,n}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.10)">(12.10)</span>
</div>
<div class="flux-key-eq-meta">Orbital Speed in $n$-th Orbit &middot; SI Unit: m s⁻¹ &middot; Dimensions: $[L T^{-1}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\alpha = v_1 / c$</dt><dd class="flux-where-desc">Fine-structure constant, $e^2/(2\\varepsilon_0 h c) \\approx 1/137$ <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$v_1 \\ll c$</dt><dd class="flux-where-desc">Confirms non-relativistic mechanics is valid for hydrogen <span class="flux-where-unit">(≈ 0.73% of c)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>12.4.4 Expression for Total Energy ($E_n$) of the $n$-th Orbit</h3>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch12-bohr-energy">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Total Mechanical Energy ($E_n$)</span>
</div>
<p>From Section 12.2.4, the total energy of a bound electron in circular orbit $r_n$ is $E_n = K_n + U_n = -e^2/(8\\pi\\varepsilon_0 r_n)$. Substituting $r_n = \\varepsilon_0 h^2 n^2 / (\\pi m e^2)$:</p>

$$\\begin{aligned}
E_n &= -\\frac{e^2}{8\\pi\\varepsilon_0}\\left(\\frac{\\pi m e^2}{\\varepsilon_0 h^2 n^2}\\right) \\\\[6pt]
    &= -\\frac{m e^4}{8\\varepsilon_0^2 h^2}\\,\\frac{1}{n^2}
\\end{aligned}$$

<p>Inserting SI constants ($m, e, \\varepsilon_0, h$) gives $E_1 = -2.18 \\times 10^{-18}\\text{ J}$. Dividing by $1.602 \\times 10^{-19}\\text{ J eV}^{-1}$ converts directly to electron-volts:</p>

$$E_n = -\\frac{13.6}{n^2}\\text{ eV}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$E_n = -\\frac{m e^4}{8\\varepsilon_0^2 h^2}\\,\\frac{1}{n^2} = -\\frac{13.6}{n^2}\\text{ eV}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.11)">(12.11)</span>
</div>
<div class="flux-key-eq-meta">Total Energy in $n$-th State (Hydrogen) &middot; SI Unit: J (or eV) &middot; Dimensions: $[M L^2 T^{-2}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$E_n$</dt><dd class="flux-where-desc">Total binding energy; negative sign means a <strong>bound system</strong> <span class="flux-where-unit">(eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$E_\\infty = 0$</dt><dd class="flux-where-desc">Free electron at rest far from the proton ($r \\to \\infty$) <span class="flux-where-unit">(eV)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$r_n \\propto n^2, \\qquad v_n \\propto \\frac{1}{n}, \\qquad E_n \\propto \\frac{1}{n^2}, \\qquad K_n = -E_n, \\qquad U_n = 2E_n$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.12)">(12.12)</span>
</div>
<div class="flux-key-eq-meta">High-Yield Scaling &amp; Energy Ratios &middot; CBSE Exam Reference</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">H-like ion ($Z$)</dt><dd class="flux-where-desc">$r_n = a_0 n^2 / Z$, $v_n = v_1 Z / n$, $E_n = -13.6\\,Z^2 / n^2$ <span class="flux-where-unit">(eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$K_n,\\ U_n$</dt><dd class="flux-where-desc">Orbital kinetic energy ($&gt;0$) and potential energy ($&lt;0$) <span class="flux-where-unit">(eV)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>12.4.5 Energy Levels, Excitation &amp; Ionisation of Hydrogen</h3>
<p>Successive energy levels crowd closer together as $n$ rises, converging toward the free-electron continuum at $E_\\infty = 0\\text{ eV}$.</p>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Level ($n$)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">State Name</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Energy $E_n$ (eV)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key Note</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-mono">$n = 1$</td><td class="px-3 py-2 font-semibold">Ground State</td><td class="px-3 py-2 font-mono">$-13.60$</td><td class="px-3 py-2">Lowest, most stable state ($r_1 = a_0$)</td></tr>
<tr><td class="px-3 py-2 font-mono">$n = 2$</td><td class="px-3 py-2 font-semibold">1st Excited State</td><td class="px-3 py-2 font-mono">$-3.40$</td><td class="px-3 py-2">$10.2\\text{ eV}$ above ground</td></tr>
<tr><td class="px-3 py-2 font-mono">$n = 3$</td><td class="px-3 py-2 font-semibold">2nd Excited State</td><td class="px-3 py-2 font-mono">$-1.51$</td><td class="px-3 py-2">$12.09\\text{ eV}$ above ground</td></tr>
<tr><td class="px-3 py-2 font-mono">$n = 4$</td><td class="px-3 py-2 font-semibold">3rd Excited State</td><td class="px-3 py-2 font-mono">$-0.85$</td><td class="px-3 py-2">$12.75\\text{ eV}$ above ground</td></tr>
<tr><td class="px-3 py-2 font-mono">$n = 5$</td><td class="px-3 py-2 font-semibold">4th Excited State</td><td class="px-3 py-2 font-mono">$-0.54$</td><td class="px-3 py-2">$13.06\\text{ eV}$ above ground</td></tr>
<tr><td class="px-3 py-2 font-mono">$n = \\infty$</td><td class="px-3 py-2 font-semibold">Ionised State</td><td class="px-3 py-2 font-mono">$0.00$</td><td class="px-3 py-2">Electron completely freed</td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<p><strong>Excitation Energy &amp; Potential:</strong> Minimum energy needed to lift a ground-state ($n = 1$) electron to a higher bound orbit—<strong>first excitation energy</strong> ($1 \\to 2$) is <strong>$10.2\\text{ eV}$</strong> ($10.2\\text{ V}$); <strong>second</strong> ($1 \\to 3$) is <strong>$12.09\\text{ eV}$</strong>.</p>
<p><strong>Ionisation Energy &amp; Potential:</strong> Minimum energy to completely remove the ground-state electron to $n = \\infty$ ($E_\\infty = 0$)—equal to <strong>$13.6\\text{ eV}$</strong> (ionisation potential $= 13.6\\text{ V}$).</p>
</div>`,
  },

  {
    id: 'xii-12-der-5',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'QUALITATIVE ANALYSIS',
    title: '12.5 The Line Spectra of the Hydrogen Atom (Qualitative)',
    sourceBadge: 'NCERT §12.5 (Qualitative)',
    pyqTag: 'Rationalized CBSE (042) • Eq. (12.13) • Fig. 12.5',
    content: `<div id="ch12-line-spectra" class="scroll-mt-32 c11-notes-lines">
<p>Per the rationalized CBSE (042) syllabus, hydrogen's spectral series are treated <strong>qualitatively</strong> using Bohr's third postulate—explaining discrete emission and absorption lines without empirical Rydberg derivations.</p>

<p><strong>Origin of Discrete Emission Lines:</strong> At room temperature, almost all hydrogen atoms occupy the ground state ($n = 1$). When excited by discharge or heat, electrons jump to higher levels ($n_i$) and emit discrete photons upon dropping to lower levels ($n_f$):</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\Delta E = E_{n_i} - E_{n_f} = h\\nu = \\frac{hc}{\\lambda}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.13)">(12.13)</span>
</div>
<div class="flux-key-eq-meta">Transition Photon Energy &amp; Wavelength &middot; SI Unit of $\\Delta E$: J (or eV) &middot; $\\lambda$: m</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta E$</dt><dd class="flux-where-desc">Energy gap between upper state $n_i$ and lower state $n_f$ <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\lambda$</dt><dd class="flux-where-desc">Emitted or absorbed spectral line wavelength <span class="flux-where-unit">(m or nm)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Origin of Absorption Lines:</strong> When white light passes through cool hydrogen gas, atoms absorb <em>only</em> those exact photon energies ($h\\nu = E_{n_i} - E_1$) matching upward jumps—leaving dark lines at the exact emission wavelengths.</p>
<h3>Qualitative Overview of Hydrogen Spectral Series</h3>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Series</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Lower Level ($n_f$)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Upper Levels ($n_i$)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">EM Region</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Lyman</td><td class="px-3 py-2 font-mono">$n_f = 1$</td><td class="px-3 py-2 font-mono">$2, 3, 4, \\dots$</td><td class="px-3 py-2"><strong>Ultraviolet (UV)</strong> — largest energy gaps</td></tr>
<tr><td class="px-3 py-2 font-semibold">Balmer</td><td class="px-3 py-2 font-mono">$n_f = 2$</td><td class="px-3 py-2 font-mono">$3, 4, 5, \\dots$</td><td class="px-3 py-2"><strong>Visible</strong> ($H_\\alpha$ red $3 \\to 2$, $H_\\beta$ cyan $4 \\to 2$, $H_\\gamma$ blue $5 \\to 2$, $H_\\delta$ violet $6 \\to 2$)</td></tr>
<tr><td class="px-3 py-2 font-semibold">Paschen</td><td class="px-3 py-2 font-mono">$n_f = 3$</td><td class="px-3 py-2 font-mono">$4, 5, 6, \\dots$</td><td class="px-3 py-2"><strong>Infrared (IR)</strong></td></tr>
<tr><td class="px-3 py-2 font-semibold">Brackett</td><td class="px-3 py-2 font-mono">$n_f = 4$</td><td class="px-3 py-2 font-mono">$5, 6, 7, \\dots$</td><td class="px-3 py-2"><strong>Infrared (IR)</strong></td></tr>
<tr><td class="px-3 py-2 font-semibold">Pfund</td><td class="px-3 py-2 font-mono">$n_f = 5$</td><td class="px-3 py-2 font-mono">$6, 7, 8, \\dots$</td><td class="px-3 py-2"><strong>Far-Infrared (IR)</strong></td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<p><strong>Maximum Possible Emission Lines:</strong> If a large sample of hydrogen atoms is excited to level $n$, de-excitation back to $n = 1$ can emit up to <strong>$n(n - 1)/2$</strong> distinct spectral lines.</p>
</div>

${renderCh12DiagramHtml('fig_12_5_hydrogen_energy_levels')}`,
  },

  {
    id: 'xii-12-der-6',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'WAVE MECHANICS & LIMITATIONS',
    title: "12.6 de Broglie's Explanation of Bohr's Second Postulate",
    sourceBadge: 'NCERT §12.6',
    pyqTag: 'CBSE 3M • Eq. (12.14) • Fig. 12.6',
    content: `<div id="ch12-de-broglie" class="scroll-mt-32 c11-notes-lines">
<p><strong>Physical Mystery Solved (1924):</strong> Bohr had simply <em>postulated</em> $L = nh/(2\\pi)$ without explaining why only discrete orbits exist. Louis de Broglie showed an orbiting electron acts as a <strong>circular matter wave</strong> of wavelength $\\lambda = h/(mv_n)$.</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch12-de-broglie">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Standing-Wave Resonance Condition</span>
</div>
<p>Like standing waves on a plucked string, an electron wave on a circular orbit of radius $r_n$ survives without destructive self-interference only when its circumference holds an <strong>exact integer</strong> number of wavelengths:</p>

$$\\begin{aligned}
2\\pi r_n &= n\\lambda \\qquad (n = 1, 2, 3, \\dots) \\\\[6pt]
\\text{Substituting } \\lambda &= \\frac{h}{m v_n}: \\\\[6pt]
2\\pi r_n &= \\frac{n h}{m v_n} \\\\[6pt]
m v_n r_n &= \\frac{n h}{2\\pi} \\implies L = \\frac{n h}{2\\pi}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$2\\pi r_n = n\\lambda \\iff L = m v_n r_n = \\frac{n h}{2\\pi}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (12.14)">(12.14)</span>
</div>
<div class="flux-key-eq-meta">de Broglie Quantisation Condition &middot; Connects Matter Waves to Bohr Orbits</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$2\\pi r_n$</dt><dd class="flux-where-desc">Circumference of the $n$-th stationary orbit <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$n$</dt><dd class="flux-where-desc">Exact integer count of de Broglie wavelengths on the orbit <span class="flux-where-unit">(1, 2, 3, …)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\lambda = h/(m v_n)$</dt><dd class="flux-where-desc">Electron de Broglie wavelength <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

${renderCh12DiagramHtml('fig_12_6_de_broglie_standing_waves')}

<div class="c11-notes-lines">
<h3>Limitations of Bohr's Model</h3>
<p><strong>Only Hydrogenic (Single-Electron) Atoms:</strong> Works strictly for $\\text{H}, \\text{He}^+, \\text{Li}^{2+}$; fails for helium and multi-electron atoms because it neglects electron–electron electrostatic repulsion.</p>
<p><strong>Relative Line Intensities Unexplained:</strong> Predicts spectral line frequencies accurately, but cannot explain why certain transitions shine far brighter than others.</p>
<p><strong>Fine Structure &amp; Field Splitting:</strong> Cannot explain closely spaced doublet fine structure or splitting of lines in magnetic (<strong>Zeeman effect</strong>) and electric (<strong>Stark effect</strong>) fields.</p>
</div>`,
  },

  {
    id: 'xii-12-not-fs',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    blockType: 'formula',
    blockLabel: 'MASTER FORMULA SHEET',
    title: 'Formula Sheet: Complete Ch 12 Symbols, Formulas & Constants',
    sourceBadge: 'Master Sheet (Final)',
    pyqTag: 'All Equations (12.1)–(12.14) • Strictly Last',
    content: `<div id="ch12-formula-sheet" class="scroll-mt-32 c11-notes-lines">
<p>Complete exam-ready formula and constants sheet for <strong>Class XII Chapter 12 (Atoms)</strong> aligned strictly with the rationalized NCERT (2026–27) / CBSE (042) syllabus.</p>
<h3>1. Master Chapter 12 Formula Table (§12.2 → §12.6)</h3>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Concept (Eq.)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit &amp; Key Value</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Rutherford Scattering (12.1)</td><td class="px-3 py-2">$F = 2Ze^2/(4\\pi\\varepsilon_0 r^2),\\ N(\\theta) \\propto 1/\\sin^4(\\theta/2)$</td><td class="px-3 py-2">N; count at angle $\\theta$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Impact Parameter (12.2)</td><td class="px-3 py-2">$b = Ze^2\\cot(\\theta/2)/(4\\pi\\varepsilon_0 E_k)$</td><td class="px-3 py-2">m ($b = 0 \\Rightarrow \\theta = 180^\\circ$)</td></tr>
<tr><td class="px-3 py-2 font-semibold">Closest Approach (12.3)</td><td class="px-3 py-2">$r_0 = 2Ze^2/(4\\pi\\varepsilon_0 E_k)$</td><td class="px-3 py-2">m ($R_{\\text{nuc}} &lt; r_0$)</td></tr>
<tr><td class="px-3 py-2 font-semibold">Classical Orbit Radius (12.4)</td><td class="px-3 py-2">$r = e^2/(4\\pi\\varepsilon_0 m v^2)$</td><td class="px-3 py-2">m (hydrogen, $Z = 1$)</td></tr>
<tr><td class="px-3 py-2 font-semibold">Classical Bound Energy (12.5)</td><td class="px-3 py-2">$E = -e^2/(8\\pi\\varepsilon_0 r)$</td><td class="px-3 py-2">J or eV (bound state)</td></tr>
<tr><td class="px-3 py-2 font-semibold">Bound Energy Ratios (12.6)</td><td class="px-3 py-2">$K = -E,\\ U = 2E = -2K$</td><td class="px-3 py-2">Inverse-square orbit</td></tr>
<tr><td class="px-3 py-2 font-semibold">Bohr Angular Momentum (12.7)</td><td class="px-3 py-2">$L = m v_n r_n = nh/(2\\pi)$</td><td class="px-3 py-2">J s; $[M L^2 T^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Bohr Frequency Condition (12.8)</td><td class="px-3 py-2">$h\\nu = E_i - E_f$</td><td class="px-3 py-2">J or eV; $\\nu$ in Hz</td></tr>
<tr><td class="px-3 py-2 font-semibold">Quantised Orbit Radius (12.9)</td><td class="px-3 py-2">$r_n = \\varepsilon_0 h^2 n^2 / (\\pi m e^2) = n^2 a_0$</td><td class="px-3 py-2">$a_0 = 0.529\\text{ Å} = 5.29 \\times 10^{-11}\\text{ m}$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Quantised Orbital Speed (12.10)</td><td class="px-3 py-2">$v_n = e^2 / (2\\varepsilon_0 h n) \\approx c/(137n)$</td><td class="px-3 py-2">$v_1 = 2.19 \\times 10^6\\text{ m s}^{-1}$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Total State Energy (12.11)</td><td class="px-3 py-2">$E_n = -me^4/(8\\varepsilon_0^2 h^2 n^2) = -13.6/n^2\\text{ eV}$</td><td class="px-3 py-2">eV ($E_1 = -13.6\\text{ eV}$)</td></tr>
<tr><td class="px-3 py-2 font-semibold">Scaling &amp; H-like Ions (12.12)</td><td class="px-3 py-2">$r_n \\propto n^2/Z,\\ v_n \\propto Z/n,\\ E_n \\propto Z^2/n^2$</td><td class="px-3 py-2">$K_n = -E_n,\\ U_n = 2E_n$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Transition Photon (12.13)</td><td class="px-3 py-2">$\\Delta E = E_{n_i} - E_{n_f} = h\\nu = hc/\\lambda$</td><td class="px-3 py-2">Lines from $n$: $n(n-1)/2$</td></tr>
<tr><td class="px-3 py-2 font-semibold">de Broglie Quantisation (12.14)</td><td class="px-3 py-2">$2\\pi r_n = n\\lambda \\iff m v_n r_n = nh/(2\\pi)$</td><td class="px-3 py-2">$\\lambda = h/(mv_n)$ (m)</td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<h3>2. Essential Atomic Constants &amp; Symbols Glossary</h3>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Symbol / Constant</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Meaning &amp; Value</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-mono">$a_0$</td><td class="px-3 py-2">Bohr radius ($5.29 \\times 10^{-11}\\text{ m} = 0.529\\text{ Å}$)</td><td class="px-3 py-2">m</td></tr>
<tr><td class="px-3 py-2 font-mono">$v_1$</td><td class="px-3 py-2">Ground-state H speed ($2.19 \\times 10^6\\text{ m s}^{-1} \\approx c/137$)</td><td class="px-3 py-2">m s⁻¹</td></tr>
<tr><td class="px-3 py-2 font-mono">$E_1, E_2, E_3, E_4$</td><td class="px-3 py-2">H levels: $-13.6,\\ -3.40,\\ -1.51,\\ -0.85$</td><td class="px-3 py-2">eV</td></tr>
<tr><td class="px-3 py-2 font-mono">$1/(4\\pi\\varepsilon_0)$</td><td class="px-3 py-2">Coulomb constant ($9.0 \\times 10^9$)</td><td class="px-3 py-2">N m² C⁻²</td></tr>
<tr><td class="px-3 py-2 font-mono">$h$</td><td class="px-3 py-2">Planck's constant ($6.626 \\times 10^{-34}$)</td><td class="px-3 py-2">J s</td></tr>
<tr><td class="px-3 py-2 font-mono">$hc$</td><td class="px-3 py-2">Photon energy-wavelength product ($\\approx 1240\\text{ eV nm}$)</td><td class="px-3 py-2">eV nm</td></tr>
<tr><td class="px-3 py-2 font-mono">$e$</td><td class="px-3 py-2">Elementary charge ($1.602 \\times 10^{-19}$)</td><td class="px-3 py-2">C</td></tr>
<tr><td class="px-3 py-2 font-mono">$m_e$</td><td class="px-3 py-2">Electron rest mass ($9.11 \\times 10^{-31}$)</td><td class="px-3 py-2">kg</td></tr>
<tr><td class="px-3 py-2 font-mono">$b,\\ r_0$</td><td class="px-3 py-2">Impact parameter &amp; distance of closest approach</td><td class="px-3 py-2">m</td></tr>
<tr><td class="px-3 py-2 font-mono">$Z,\\ n$</td><td class="px-3 py-2">Atomic number &amp; principal quantum number ($1, 2, 3, \\dots$)</td><td class="px-3 py-2">dimensionless</td></tr>
<tr><td class="px-3 py-2 font-mono">$L,\\ r_n,\\ v_n,\\ E_n$</td><td class="px-3 py-2">Angular momentum, orbit radius, speed &amp; total energy of state $n$</td><td class="px-3 py-2">J s, m, m s⁻¹, eV</td></tr>
</tbody>
</table>
</div>`,
  },

  /* ========================================================================
     2. SELECTED NCERT EXAMPLES (5 — All Official Rationalized NCERT Examples)
     ======================================================================== */
  {
    id: 'xii-12-ex-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'Empty Space: Nuclear Atom vs. Solar System',
    sourceBadge: 'NCERT Example 12.1',
    pyqTag: 'Atomic Scale • Empty Space Analogy',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>In Rutherford's nuclear model, the nucleus ($r \\approx 10^{-15}\\text{ m}$) is analogous to the Sun ($R_\\odot \\approx 7 \\times 10^8\\text{ m}$), and the electron orbit ($r \\approx 10^{-10}\\text{ m}$) is analogous to Earth's orbit ($1.5 \\times 10^{11}\\text{ m}$).</p>
<p>If the Solar System had the same scale ratio as an atom, would Earth be closer to or farther from the Sun than it actually is?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 12.1 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r_{\\text{nuc}} \\approx 10^{-15}\\text{ m},\\ r_{\\text{atom}} \\approx 10^{-10}\\text{ m}$</div>
<div class="flux-sol-given-item">$R_\\odot \\approx 7 \\times 10^8\\text{ m}$</div>
<div class="flux-sol-given-item">$R_{\\text{Earth, actual}} = 1.5 \\times 10^{11}\\text{ m}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Geometric scale similarity: $R'_{\\text{Earth}} / R_\\odot = r_{\\text{atom}} / r_{\\text{nuc}}$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{r_{\\text{atom}}}{r_{\\text{nuc}}} &= \\frac{10^{-10}\\text{ m}}{10^{-15}\\text{ m}} = 10^5 \\\\[6pt]
R'_{\\text{Earth}} &= 10^5 \\times (7 \\times 10^8\\text{ m}) = 7 \\times 10^{13}\\text{ m} \\\\[6pt]
\\frac{R'_{\\text{Earth}}}{R_{\\text{Earth, actual}}} &= \\frac{7 \\times 10^{13}}{1.5 \\times 10^{11}} \\approx 467
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>Earth would be <strong>farther away</strong> at $\\mathbf{7 \\times 10^{13}\\text{ m}}$—over <strong>$460\\times$ farther</strong> than its actual orbit. &nbsp;&bull;&nbsp; <em>Insight:</em> An atom holds a vastly greater fraction of empty space than the Solar System.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-ex-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'Distance of Closest Approach of a 7.7 MeV α-Particle',
    sourceBadge: 'NCERT Example 12.2',
    pyqTag: 'Geiger–Marsden • Nuclear Size Bound',
    questionDiagram: renderCh12ProblemDiagramHtml('ex122_q'),
    solutionDiagram: renderCh12ProblemDiagramHtml('ex122_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>In a Geiger–Marsden experiment, find the distance of closest approach ($d$) of a $7.7\\text{ MeV}$ $\\alpha$-particle to a stationary gold nucleus ($Z = 79$) before it comes momentarily to rest and reverses direction.</p>
<p>(Take $1/(4\\pi\\varepsilon_0) = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$, $e = 1.6 \\times 10^{-19}\\text{ C}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 12.2 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$K = 7.7\\text{ MeV} = 1.232 \\times 10^{-12}\\text{ J}$</div>
<div class="flux-sol-given-item">$Z = 79,\\ q_1 = 2e,\\ q_2 = Ze$</div>
<div class="flux-sol-given-item">$1/(4\\pi\\varepsilon_0) = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$</div>
<div class="flux-sol-given-item">$e = 1.6 \\times 10^{-19}\\text{ C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Energy conservation at turning point ($v = 0$): $K = 2Ze^2 / (4\\pi\\varepsilon_0 d)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
K &= 7.7 \\times 10^6 \\times 1.6 \\times 10^{-19}\\text{ J} = 1.232 \\times 10^{-12}\\text{ J} \\\\[6pt]
d &= \\frac{1}{4\\pi\\varepsilon_0}\\frac{2 Z e^2}{K} \\\\[6pt]
  &= \\frac{9.0 \\times 10^9 \\times 2(79)(1.6 \\times 10^{-19})^2}{1.232 \\times 10^{-12}} \\\\[6pt]
  &= \\frac{3.64 \\times 10^{-26}}{1.232 \\times 10^{-12}} \\approx 3.0 \\times 10^{-14}\\text{ m} = 30\\text{ fm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$d = \\mathbf{3.0 \\times 10^{-14}\\text{ m}}$ (<strong>$30\\text{ fm}$</strong>). &nbsp;&bull;&nbsp; <em>Insight:</em> Since actual gold radius $R_{\\text{Au}} \\approx 6\\text{ fm} &lt; 30\\text{ fm}$, scattering remains purely Coulombic.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-ex-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'Ground-State Hydrogen Orbit Radius & Electron Speed',
    sourceBadge: 'NCERT Example 12.3',
    pyqTag: 'Bound Orbit • Radius & Speed',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Experimentally, $13.6\\text{ eV}$ of energy is required to separate a hydrogen atom into a proton and an electron. Compute the orbital radius ($r$) and orbital velocity ($v$) of the electron in the hydrogen atom.</p>
<p>(Take $m_e = 9.11 \\times 10^{-31}\\text{ kg}$, $e = 1.6 \\times 10^{-19}\\text{ C}$, $1/(4\\pi\\varepsilon_0) = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 12.3 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$E = -13.6\\text{ eV} = -2.18 \\times 10^{-18}\\text{ J}$</div>
<div class="flux-sol-given-item">$m_e = 9.11 \\times 10^{-31}\\text{ kg}$</div>
<div class="flux-sol-given-item">$e = 1.6 \\times 10^{-19}\\text{ C}$</div>
<div class="flux-sol-given-item">$1/(4\\pi\\varepsilon_0) = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Total energy $E = -e^2 / (8\\pi\\varepsilon_0 r)$ and centripetal balance $m_e v^2 / r = e^2 / (4\\pi\\varepsilon_0 r^2)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
r &= -\\frac{e^2}{8\\pi\\varepsilon_0 E} = -\\frac{(9.0 \\times 10^9)(1.6 \\times 10^{-19})^2}{2(-2.18 \\times 10^{-18})} \\\\[6pt]
  &= \\frac{2.304 \\times 10^{-28}}{4.36 \\times 10^{-18}} \\approx 5.3 \\times 10^{-11}\\text{ m} \\\\[6pt]
v &= \\frac{e}{\\sqrt{4\\pi\\varepsilon_0 m_e r}} = (1.6 \\times 10^{-19})\\sqrt{\\frac{9.0 \\times 10^9}{(9.11 \\times 10^{-31})(5.3 \\times 10^{-11})}} \\\\[6pt]
  &\\approx 2.2 \\times 10^6\\text{ m s}^{-1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$r = \\mathbf{5.3 \\times 10^{-11}\\text{ m}}$ ($0.53\\text{ Å}$) &nbsp;&bull;&nbsp; $v = \\mathbf{2.2 \\times 10^6\\text{ m s}^{-1}}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Matches Bohr's ground-state predictions $a_0$ and $v_1$ directly.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-ex-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'Classical Electromagnetic Radiation Frequency of Orbiting Electron',
    sourceBadge: 'NCERT Example 12.4',
    pyqTag: 'Classical Orbit Frequency',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>According to classical electromagnetic theory, calculate the initial frequency of the light emitted by the electron revolving around a proton in a hydrogen atom ($r = 5.3 \\times 10^{-11}\\text{ m}$, $v = 2.2 \\times 10^6\\text{ m s}^{-1}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 12.4 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r = 5.3 \\times 10^{-11}\\text{ m}$</div>
<div class="flux-sol-given-item">$v = 2.2 \\times 10^6\\text{ m s}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Classically, emitted wave frequency equals orbital revolution frequency: $\\nu = v / (2\\pi r)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\nu &= \\frac{v}{2\\pi r} = \\frac{2.2 \\times 10^6}{2\\pi(5.3 \\times 10^{-11})} \\\\[6pt]
    &= \\frac{2.2 \\times 10^6}{3.33 \\times 10^{-10}} \\approx 6.6 \\times 10^{15}\\text{ Hz}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\nu = \\mathbf{6.6 \\times 10^{15}\\text{ Hz}}$ (extreme UV region). &nbsp;&bull;&nbsp; <em>Insight:</em> Classical theory predicts this frequency would climb continuously as the electron spirals inward.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-ex-5',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'Bohr Quantum Number for an Earth-Orbiting Satellite',
    sourceBadge: 'NCERT Example 12.5',
    pyqTag: 'Correspondence Principle • Angular Momentum',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A $10\\text{ kg}$ satellite circles Earth once every $2\\text{ h}$ in an orbit of radius $8000\\text{ km}$. Assuming Bohr's angular momentum quantisation applies to satellites just as to electrons, find the quantum number ($n$) of the satellite's orbit.</p>
<p>(Take $h = 6.626 \\times 10^{-34}\\text{ J s}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 12.5 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m = 10\\text{ kg}$</div>
<div class="flux-sol-given-item">$r = 8000\\text{ km} = 8.0 \\times 10^6\\text{ m}$</div>
<div class="flux-sol-given-item">$T = 2\\text{ h} = 7200\\text{ s}$</div>
<div class="flux-sol-given-item">$h = 6.626 \\times 10^{-34}\\text{ J s}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Bohr quantisation with $v = 2\\pi r / T$: $m v r = n h / (2\\pi)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
m\\left(\\frac{2\\pi r}{T}\\right)r &= \\frac{n h}{2\\pi} \\\\[6pt]
n &= \\frac{4\\pi^2 m r^2}{T h} \\\\[6pt]
  &= \\frac{4\\pi^2 (10)(8.0 \\times 10^6)^2}{(7200)(6.626 \\times 10^{-34})} \\\\[6pt]
  &= \\frac{2.527 \\times 10^{16}}{4.771 \\times 10^{-30}} \\approx 5.3 \\times 10^{45}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$n = \\mathbf{5.3 \\times 10^{45}}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Because $n$ is astronomically large, adjacent levels merge smoothly—illustrating Bohr's correspondence limit.</div>
</div>
</div>
</details>
</div>`,
  },

  /* ========================================================================
     3. SELECTED NCERT EXERCISES (8 — Rationalized 2026–27 NCERT 12.1–12.8)
     ======================================================================== */
  {
    id: 'xii-12-exc-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: "Thomson's Model vs. Rutherford's Model (5-Part Comparison)",
    sourceBadge: 'NCERT Ex. 12.1',
    pyqTag: 'Atomic Models • Conceptual Comparison',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Choose the correct alternative from the bracketed words in each statement comparing Thomson's and Rutherford's models:</p>
<p><strong>(a)</strong> The sizes of atoms in Thomson's model are (much greater than / no different from / much less than) those in Rutherford's model.</p>
<p><strong>(b)</strong> In the ground state of (Thomson's / Rutherford's) model, electrons are in stable equilibrium, whereas in (Thomson's / Rutherford's) model they always experience a net force.</p>
<p><strong>(c)</strong> A classical atom based on (Thomson's / Rutherford's) model is doomed to collapse.</p>
<p><strong>(d)</strong> An atom has a nearly continuous mass distribution in (Thomson's / Rutherford's) model, but a highly non-uniform mass distribution in (Thomson's / Rutherford's) model.</p>
<p><strong>(e)</strong> The positively charged part of the atom possesses most of the mass in (Rutherford's / both the) models.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.1 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
<div class="c11-notes-lines">
<p><strong>(a) no different from:</strong> Both models describe an atom of radius $\\sim 10^{-10}\\text{ m}$.</p>
<p><strong>(b) Thomson's; Rutherford's:</strong> Static electrons balance inside Thomson's positive sphere; orbiting electrons in Rutherford's model always feel centripetal attraction.</p>
<p><strong>(c) Rutherford's:</strong> Accelerating orbiting electrons radiate EM waves classically and spiral inward in $\\sim 10^{-8}\\text{ s}$.</p>
<p><strong>(d) Thomson's; Rutherford's:</strong> Uniform positive sphere vs. dense central nucleus containing virtually all mass.</p>
<p><strong>(e) both the:</strong> Electrons carry negligible mass ($m_e \\ll m_{\\text{nucleus}}$) in every atomic model.</p>
</div>
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> no different from &bull; <strong>(b)</strong> Thomson's, Rutherford's &bull; <strong>(c)</strong> Rutherford's &bull; <strong>(d)</strong> Thomson's, Rutherford's &bull; <strong>(e)</strong> both the models.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'Gold Foil Replaced by Solid Hydrogen Sheet',
    sourceBadge: 'NCERT Ex. 12.2',
    pyqTag: 'Elastic Collision • Mass Ratio',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Suppose the $\\alpha$-particle scattering experiment is repeated using a thin sheet of solid hydrogen in place of gold foil. What scattering result would you expect?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.2 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Elastic collision kinematics: a heavier projectile ($m_1 &gt; m_2$) hitting a lighter stationary target cannot rebound backward.</div>
</div>
<div class="flux-sol-steps">
<div class="c11-notes-lines">
<p>A hydrogen nucleus (proton) is roughly <strong>$4$ times lighter</strong> than an incoming $\\alpha$-particle ($m_p \\approx m_\\alpha / 4$).</p>
<p>During a collision, the heavy $\\alpha$-particle simply knocks the light proton forward and continues moving forward with reduced speed.</p>
</div>
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>No large-angle scattering or backward rebound ($\\theta \\ge 90^\\circ$) would occur.</strong> &nbsp;&bull;&nbsp; <em>Insight:</em> Heavy target nuclei (like gold, $A = 197$) are essential to reveal nuclear back-scattering.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'Radiation Frequency from a 2.3 eV Energy-Level Transition',
    sourceBadge: 'NCERT Ex. 12.3',
    pyqTag: 'Bohr Frequency Condition',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A difference of $2.3\\text{ eV}$ separates two energy levels in an atom. Find the frequency of radiation emitted when the atom transitions from the upper level to the lower level.</p>
<p>(Take $h = 6.626 \\times 10^{-34}\\text{ J s}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.3 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$\\Delta E = 2.3\\text{ eV} = 3.68 \\times 10^{-19}\\text{ J}$</div>
<div class="flux-sol-given-item">$h = 6.626 \\times 10^{-34}\\text{ J s}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Bohr's third postulate: $h\\nu = \\Delta E$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta E &= 2.3 \\times 1.6 \\times 10^{-19}\\text{ J} = 3.68 \\times 10^{-19}\\text{ J} \\\\[6pt]
\\nu &= \\frac{\\Delta E}{h} = \\frac{3.68 \\times 10^{-19}}{6.626 \\times 10^{-34}} \\approx 5.55 \\times 10^{14}\\text{ Hz}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\nu = \\mathbf{5.55 \\times 10^{14}\\text{ Hz}}$ ($\\approx 5.6 \\times 10^{14}\\text{ Hz}$). &nbsp;&bull;&nbsp; <em>Insight:</em> Falls in the visible green–yellow region ($\\lambda \\approx 540\\text{ nm}$).</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'Kinetic & Potential Energy of Ground-State Hydrogen Electron',
    sourceBadge: 'NCERT Ex. 12.4',
    pyqTag: 'Bound Orbit Energies',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The ground-state energy of a hydrogen atom is $-13.6\\text{ eV}$. What are the kinetic and potential energies of the electron in this state?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.4 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Total energy, $E = -13.6\\text{ eV}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Coulomb virial relations for any circular bound orbit: $K = -E$ and $U = 2E$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
K &= -E = -(-13.6\\text{ eV}) = +13.6\\text{ eV} \\\\[6pt]
U &= 2E = 2(-13.6\\text{ eV}) = -27.2\\text{ eV} \\\\[6pt]
\\text{Check: } K + U &= +13.6 - 27.2 = -13.6\\text{ eV}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$K = \\mathbf{+13.6\\text{ eV}}$ &nbsp;&bull;&nbsp; $U = \\mathbf{-27.2\\text{ eV}}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Kinetic energy is always positive; potential energy is negative and twice as large in magnitude.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-5',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'Ground-State Hydrogen Excited to n = 4 Level',
    sourceBadge: 'NCERT Ex. 12.5',
    pyqTag: 'Photon Absorption • UV Transition',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A hydrogen atom initially in the ground level absorbs a photon that excites it to the $n = 4$ level. Determine the wavelength and frequency of the absorbed photon.</p>
<p>(Take $E_1 = -13.6\\text{ eV}$, $h = 6.626 \\times 10^{-34}\\text{ J s}$, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.5 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$n_i = 1,\\ n_f = 4,\\ E_1 = -13.6\\text{ eV}$</div>
<div class="flux-sol-given-item">$h = 6.626 \\times 10^{-34}\\text{ J s}$</div>
<div class="flux-sol-given-item">$c = 3.0 \\times 10^8\\text{ m s}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$E_n = E_1 / n^2$ and $\\Delta E = E_4 - E_1 = h\\nu = hc / \\lambda$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
E_4 &= \\frac{-13.6}{4^2} = -0.85\\text{ eV} \\\\[6pt]
\\Delta E &= E_4 - E_1 = -0.85 - (-13.6) = 12.75\\text{ eV} = 2.04 \\times 10^{-18}\\text{ J} \\\\[6pt]
\\nu &= \\frac{\\Delta E}{h} = \\frac{2.04 \\times 10^{-18}}{6.626 \\times 10^{-34}} \\approx 3.08 \\times 10^{15}\\text{ Hz} \\\\[6pt]
\\lambda &= \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8}{3.08 \\times 10^{15}} = 9.74 \\times 10^{-8}\\text{ m} = 97.4\\text{ nm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\lambda = \\mathbf{97.4\\text{ nm}}$ &nbsp;&bull;&nbsp; $\\nu = \\mathbf{3.08 \\times 10^{15}\\text{ Hz}}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Lies in the ultraviolet Lyman region.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-6',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'Bohr Electron Speeds & Orbital Periods (n = 1, 2, 3)',
    sourceBadge: 'NCERT Ex. 12.6',
    pyqTag: 'Bohr Orbit Scaling • Speed & Period',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Calculate <strong>(a)</strong> the orbital speed of the electron in a hydrogen atom in the $n = 1$, $n = 2$, and $n = 3$ levels, and <strong>(b)</strong> its orbital period in each of these levels.</p>
<p>(Take $r_1 = 5.29 \\times 10^{-11}\\text{ m}$, $v_1 = 2.19 \\times 10^6\\text{ m s}^{-1}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.6 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r_1 = 5.29 \\times 10^{-11}\\text{ m}$</div>
<div class="flux-sol-given-item">$v_1 = 2.19 \\times 10^6\\text{ m s}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Bohr scaling: $v_n = v_1 / n$, $r_n = n^2 r_1$, and $T_n = 2\\pi r_n / v_n = n^3 T_1$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
v_1 &= 2.19 \\times 10^6\\text{ m s}^{-1}, \\qquad v_2 = \\frac{v_1}{2} = 1.09 \\times 10^6\\text{ m s}^{-1}, \\qquad v_3 = \\frac{v_1}{3} = 7.29 \\times 10^5\\text{ m s}^{-1} \\\\[6pt]
T_1 &= \\frac{2\\pi r_1}{v_1} = \\frac{2\\pi(5.29 \\times 10^{-11})}{2.187 \\times 10^6} = 1.52 \\times 10^{-16}\\text{ s} \\\\[6pt]
T_2 &= 2^3 T_1 = 8(1.52 \\times 10^{-16}) = 1.22 \\times 10^{-15}\\text{ s} \\\\[6pt]
T_3 &= 3^3 T_1 = 27(1.52 \\times 10^{-16}) = 4.10 \\times 10^{-15}\\text{ s}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $2.19 \\times 10^6,\\ 1.09 \\times 10^6,\\ 7.29 \\times 10^5\\text{ m s}^{-1}$ &nbsp;&bull;&nbsp; <strong>(b)</strong> $1.52 \\times 10^{-16},\\ 1.22 \\times 10^{-15},\\ 4.10 \\times 10^{-15}\\text{ s}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-7',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'Radii of n = 2 and n = 3 Hydrogen Orbits',
    sourceBadge: 'NCERT Ex. 12.7',
    pyqTag: 'Bohr Orbit Radius Scaling',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The radius of the innermost electron orbit of a hydrogen atom is $5.3 \\times 10^{-11}\\text{ m}$. What are the radii of the $n = 2$ and $n = 3$ orbits?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.7 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r_1 = 5.3 \\times 10^{-11}\\text{ m}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Quantised Bohr orbit radius: $r_n = n^2 r_1$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
r_2 &= 2^2 r_1 = 4(5.3 \\times 10^{-11}\\text{ m}) = 2.12 \\times 10^{-10}\\text{ m} = 2.12\\text{ Å} \\\\[6pt]
r_3 &= 3^2 r_1 = 9(5.3 \\times 10^{-11}\\text{ m}) = 4.77 \\times 10^{-10}\\text{ m} = 4.77\\text{ Å}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$r_2 = \\mathbf{2.12 \\times 10^{-10}\\text{ m}}$ ($2.12\\text{ Å}$) &nbsp;&bull;&nbsp; $r_3 = \\mathbf{4.77 \\times 10^{-10}\\text{ m}}$ ($4.77\\text{ Å}$).</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-exc-8',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: '12.5 eV Electron Beam Bombarding Hydrogen Gas',
    sourceBadge: 'NCERT Ex. 12.8',
    pyqTag: 'Collisional Excitation • Emission Spectrum',
    solutionDiagram: renderCh12ProblemDiagramHtml('exc128_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A $12.5\\text{ eV}$ electron beam is used to bombard gaseous hydrogen at room temperature. What spectral series and wavelengths will be emitted?</p>
<p>(Take $E_1 = -13.6\\text{ eV}$, $hc = 1240\\text{ eV nm}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 12.8 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Beam energy $= 12.5\\text{ eV}$</div>
<div class="flux-sol-given-item">$E_1 = -13.6\\text{ eV},\\ hc = 1240\\text{ eV nm}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Compare beam energy with excitation gaps $E_n - E_1$; then apply $\\lambda = hc / \\Delta E$ to each downward transition.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
E_3 - E_1 &= -1.51 - (-13.6) = 12.09\\text{ eV} &lt; 12.5\\text{ eV} \\\\[6pt]
E_4 - E_1 &= -0.85 - (-13.6) = 12.75\\text{ eV} &gt; 12.5\\text{ eV} \\\\[6pt]
\\lambda_{3\\to 1} &= \\frac{1240}{12.09} \\approx 102.6\\text{ nm} \\quad (\\text{Lyman-}\\beta\\text{, UV}) \\\\[6pt]
\\lambda_{2\\to 1} &= \\frac{1240}{10.20} \\approx 121.6\\text{ nm} \\quad (\\text{Lyman-}\\alpha\\text{, UV}) \\\\[6pt]
\\lambda_{3\\to 2} &= \\frac{1240}{1.89} \\approx 656\\text{ nm} \\quad (\\text{Balmer H}_\\alpha\\text{, red})
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>Atoms excite up to <strong>$n = 3$</strong>, emitting <strong>Lyman series</strong> ($\\mathbf{102.6\\text{ nm}}$ and $\\mathbf{121.6\\text{ nm}}$) and <strong>Balmer series</strong> ($\\mathbf{656\\text{ nm}}$, red $H_\\alpha$).</div>
</div>
</div>
</details>
</div>`,
  },

  /* ========================================================================
     4. ★ CBQ (12 — HRW, Serway & Jewett, NEET, JEE Main & CBSE Formats)
     ======================================================================== */
  {
    id: 'xii-12-cbq-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Proton vs. α-Particle Closest Approach Trap',
    sourceBadge: 'Halliday–Resnick–Walker',
    pyqTag: 'Head-On Scattering • Ratio Trap',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A proton ($m_p, +e$) and an $\\alpha$-particle ($4m_p, +2e$) are directed head-on toward identical stationary gold nuclei ($+Ze$).</p>
<p>Find the ratio of their distances of closest approach ($r_{0,\\alpha} : r_{0,p}$) when both start with <strong>(a)</strong> the same initial kinetic energy, and <strong>(b)</strong> the same initial speed.</p>
</div>
<details class="flux-sol-drawer">
<summary>HRW &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>For a head-on projectile of charge $q$ and mass $m$: $r_0 = qZe / (4\\pi\\varepsilon_0 E_k)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\text{(a) Same } E_k: \\quad \\frac{r_{0,\\alpha}}{r_{0,p}} &= \\frac{q_\\alpha}{q_p} = \\frac{2e}{e} = \\frac{2}{1} \\\\[6pt]
\\text{(b) Same } v: \\quad \\frac{E_{k,\\alpha}}{E_{k,p}} &= \\frac{m_\\alpha}{m_p} = 4 \\\\[6pt]
\\frac{r_{0,\\alpha}}{r_{0,p}} &= \\frac{q_\\alpha / q_p}{m_\\alpha / m_p} = \\frac{2}{4} = \\frac{1}{2}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> Same kinetic energy: $\\mathbf{2 : 1}$ &nbsp;&bull;&nbsp; <strong>(b)</strong> Same speed: $\\mathbf{1 : 2}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Equal speed gives the $\\alpha$-particle $4\\times$ more kinetic energy, outweighing its $2\\times$ larger charge.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Hydrogen Cascade from n = 4 — Total Lines & Extreme Wavelengths',
    sourceBadge: 'Halliday–Resnick–Walker',
    pyqTag: 'Spectral Cascade • Extreme Wavelengths',
    solutionDiagram: renderCh12ProblemDiagramHtml('cbq122_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A large ensemble of hydrogen atoms is excited to the $n = 4$ state ($E_1 = -13.6\\text{ eV}$, $hc = 1240\\text{ eV nm}$).</p>
<p>Find <strong>(a)</strong> the total distinct spectral lines emitted during de-excitation, and <strong>(b)</strong> the shortest and longest emitted wavelengths.</p>
</div>
<details class="flux-sol-drawer">
<summary>HRW &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Distinct downward lines $= n(n-1)/2$; shortest $\\lambda$ comes from largest $\\Delta E$ and longest $\\lambda$ from smallest $\\Delta E$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
N &= \\frac{4(4 - 1)}{2} = 6 \\text{ lines} \\\\[6pt]
\\Delta E_{\\max}\\ (4 \\to 1) &= -0.85 - (-13.60) = 12.75\\text{ eV} \\\\[6pt]
\\lambda_{\\min} &= \\frac{1240}{12.75} \\approx 97.3\\text{ nm} \\quad (\\text{UV}) \\\\[6pt]
\\Delta E_{\\min}\\ (4 \\to 3) &= -0.85 - (-1.51) = 0.66\\text{ eV} \\\\[6pt]
\\lambda_{\\max} &= \\frac{1240}{0.66} \\approx 1879\\text{ nm} \\quad (\\text{IR})
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $\\mathbf{6}$ distinct lines &nbsp;&bull;&nbsp; <strong>(b)</strong> $\\lambda_{\\min} = \\mathbf{97.3\\text{ nm}}$ (UV, $4 \\to 1$) &nbsp;&bull;&nbsp; $\\lambda_{\\max} = \\mathbf{1879\\text{ nm}}$ (IR, $4 \\to 3$).</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Equivalent Orbital Current & Bohr Magneton of Hydrogen',
    sourceBadge: 'Serway & Jewett',
    pyqTag: 'Orbital Current • Magnetic Dipole Moment',
    questionDiagram: renderCh12ProblemDiagramHtml('cbq123_q'),
    solutionDiagram: renderCh12ProblemDiagramHtml('cbq123_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>An electron revolves in the first Bohr orbit of hydrogen ($r_1 = 5.29 \\times 10^{-11}\\text{ m}$, $v_1 = 2.19 \\times 10^6\\text{ m s}^{-1}$, $e = 1.60 \\times 10^{-19}\\text{ C}$).</p>
<p>Calculate <strong>(a)</strong> the equivalent circular electric current, and <strong>(b)</strong> the orbital magnetic dipole moment.</p>
</div>
<details class="flux-sol-drawer">
<summary>Serway &amp; Jewett &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r_1 = 5.29 \\times 10^{-11}\\text{ m}$</div>
<div class="flux-sol-given-item">$v_1 = 2.19 \\times 10^6\\text{ m s}^{-1}$</div>
<div class="flux-sol-given-item">$e = 1.60 \\times 10^{-19}\\text{ C}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Equivalent loop current $I = e / T = e v_1 / (2\\pi r_1)$ and dipole moment $\\mu_1 = I(\\pi r_1^2) = e v_1 r_1 / 2$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
T &= \\frac{2\\pi r_1}{v_1} = \\frac{2\\pi(5.29 \\times 10^{-11})}{2.19 \\times 10^6} = 1.52 \\times 10^{-16}\\text{ s} \\\\[6pt]
I &= \\frac{e}{T} = \\frac{1.60 \\times 10^{-19}}{1.52 \\times 10^{-16}} = 1.05 \\times 10^{-3}\\text{ A} = 1.05\\text{ mA} \\\\[6pt]
\\mu_1 &= \\frac{e v_1 r_1}{2} = \\frac{(1.60 \\times 10^{-19})(2.19 \\times 10^6)(5.29 \\times 10^{-11})}{2} \\\\[6pt]
      &\\approx 9.27 \\times 10^{-24}\\text{ A m}^2
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $I = \\mathbf{1.05\\text{ mA}}$ (clockwise) &nbsp;&bull;&nbsp; <strong>(b)</strong> $\\mu_1 = \\mathbf{9.27 \\times 10^{-24}\\text{ A m}^2}$ (downward, one Bohr magneton $\\mu_B$).</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Singly Ionised Helium (He⁺) Ionisation & 4 → 2 Transition',
    sourceBadge: 'Serway & Jewett',
    pyqTag: 'Hydrogen-Like Ions • Z-Scaling',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>For a singly ionised helium ion ($\\text{He}^+$, $Z = 2$), find <strong>(a)</strong> its ground-state ionisation energy, and <strong>(b)</strong> the wavelength emitted during the $n = 4 \\to n = 2$ transition.</p>
<p>(Take $E_{1,\\text{H}} = -13.6\\text{ eV}$, $hc = 1240\\text{ eV nm}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>Serway &amp; Jewett &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>For single-electron hydrogen-like ions: $E_n = -13.6\\,Z^2 / n^2\\text{ eV}$ and $\\lambda = hc / \\Delta E$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
E_1(\\text{He}^+) &= -13.6 \\times 2^2 = -54.4\\text{ eV} \\implies E_{\\text{ion}} = +54.4\\text{ eV} \\\\[6pt]
\\Delta E(4 \\to 2) &= 54.4\\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = 54.4 \\times \\frac{3}{16} = 10.2\\text{ eV} \\\\[6pt]
\\lambda &= \\frac{1240}{10.2} \\approx 121.6\\text{ nm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $E_{\\text{ion}} = \\mathbf{54.4\\text{ eV}}$ &nbsp;&bull;&nbsp; <strong>(b)</strong> $\\lambda = \\mathbf{121.6\\text{ nm}}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Exact match with the hydrogen Lyman-$\\alpha$ line ($2 \\to 1$)!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-5',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Changes in K, U, and L During n = 2 → n = 1 De-Excitation',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Energy Sign Trap • Angular Momentum',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>When the electron in a hydrogen atom drops from $n = 2$ to $n = 1$ ($E_1 = -13.6\\text{ eV}$, $h = 6.626 \\times 10^{-34}\\text{ J s}$), determine the exact change (with sign) in its <strong>(a)</strong> kinetic energy, <strong>(b)</strong> potential energy, and <strong>(c)</strong> orbital angular momentum.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$K_n = -E_n$, $U_n = 2E_n$, and $L_n = nh / (2\\pi)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta K &= K_1 - K_2 = 13.60 - 3.40 = +10.2\\text{ eV} \\\\[6pt]
\\Delta U &= U_1 - U_2 = (-27.20) - (-6.80) = -20.4\\text{ eV} \\\\[6pt]
\\Delta L &= \\frac{(1 - 2)h}{2\\pi} = -\\frac{6.626 \\times 10^{-34}}{2\\pi} \\approx -1.05 \\times 10^{-34}\\text{ J s}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $\\Delta K = \\mathbf{+10.2\\text{ eV}}$ (increases!) &bull; <strong>(b)</strong> $\\Delta U = \\mathbf{-20.4\\text{ eV}}$ (decreases!) &bull; <strong>(c)</strong> $\\Delta L = \\mathbf{-1.05 \\times 10^{-34}\\text{ J s}}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-6',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'de Broglie Wavelength Ratio in Bohr Orbits',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Matter Waves • Orbit Scaling',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>What is the ratio of the de Broglie wavelength of an electron in the <strong>third Bohr orbit</strong> to that in the <strong>first Bohr orbit</strong> of a hydrogen atom?</p>
<p>Establish the ratio using two independent arguments: circular standing waves and orbital speed scaling.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Standing wave condition $2\\pi r_n = n\\lambda_n$ (with $r_n = n^2 a_0$) and matter-wave relation $\\lambda_n = h / (mv_n)$ (with $v_n \\propto 1/n$).</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\text{Method 1: } \\lambda_n &= \\frac{2\\pi r_n}{n} = \\frac{2\\pi(n^2 a_0)}{n} = 2\\pi a_0\\,n \\implies \\frac{\\lambda_3}{\\lambda_1} = \\frac{3}{1} \\\\[6pt]
\\text{Method 2: } \\lambda_n &= \\frac{h}{m v_n} \\propto \\frac{1}{v_n} \\propto n \\implies \\frac{\\lambda_3}{\\lambda_1} = \\frac{3}{1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\lambda_3 : \\lambda_1 = \\mathbf{3 : 1}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Higher orbits hold slower electrons with longer de Broglie wavelengths.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-7',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'Minimum Excitation Energy to Observe the Visible Hα Line',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Ground-State Excitation Trap',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Cold hydrogen gas at room temperature is bombarded by an electron beam. What is the <strong>minimum kinetic energy</strong> the bombarding electrons must possess so that the visible red $H_\\alpha$ line ($n = 3 \\to n = 2$) appears in the emission spectrum? ($E_1 = -13.6\\text{ eV}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Room-temperature atoms start at $n = 1$, so producing $3 \\to 2$ requires first lifting atoms from $n = 1$ to $n = 3$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
E_3 &= \\frac{-13.6}{3^2} = -1.51\\text{ eV} \\\\[6pt]
E_{\\min} &= E_3 - E_1 = -1.51 - (-13.60) = 12.09\\text{ eV}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$E_{\\min} = \\mathbf{12.09\\text{ eV}}$. &nbsp;&bull;&nbsp; <em>Insight:</em> Common exam trap—$1.89\\text{ eV}$ is the emitted photon energy, NOT the required beam energy!</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-8',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Recoil Speed of a Free Hydrogen Atom After Photon Emission',
    sourceBadge: 'JEE Main',
    pyqTag: 'Linear Momentum • Photon Recoil',
    questionDiagram: renderCh12ProblemDiagramHtml('cbq128_q'),
    solutionDiagram: renderCh12ProblemDiagramHtml('cbq128_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A stationary free hydrogen atom ($m_{\\text{H}} = 1.67 \\times 10^{-27}\\text{ kg}$) emits a photon while transitioning from $n = 2$ to $n = 1$ ($E_1 = -13.6\\text{ eV}$, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$).</p>
<p>Find the recoil speed of the hydrogen atom.</p>
</div>
<details class="flux-sol-drawer">
<summary>JEE Main &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m_{\\text{H}} = 1.67 \\times 10^{-27}\\text{ kg}$</div>
<div class="flux-sol-given-item">$\\Delta E = 10.2\\text{ eV} = 1.634 \\times 10^{-18}\\text{ J}$</div>
<div class="flux-sol-given-item">$c = 3.0 \\times 10^8\\text{ m s}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Momentum conservation: $m_{\\text{H}} v = p_{\\text{ph}} = \\Delta E / c$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
p_{\\text{ph}} &= \\frac{1.634 \\times 10^{-18}}{3.0 \\times 10^8} = 5.45 \\times 10^{-27}\\text{ kg m s}^{-1} \\\\[6pt]
v &= \\frac{p_{\\text{ph}}}{m_{\\text{H}}} = \\frac{5.45 \\times 10^{-27}}{1.67 \\times 10^{-27}} \\approx 3.26\\text{ m s}^{-1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$v = \\mathbf{3.26\\text{ m s}^{-1}}$ opposite to the photon direction. &nbsp;&bull;&nbsp; <em>Insight:</em> Recoil KE is negligible ($\\sim 10^{-8}$ of $\\Delta E$).</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-9',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'Cross-Chapter Mastery: Hydrogen Lyman-α Triggering Photoemission',
    sourceBadge: 'JEE Main',
    pyqTag: 'Atoms + Dual Nature Integration',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Radiation emitted when hydrogen atoms transition from $n = 2$ to $n = 1$ falls on a clean metal surface of work function $\\phi_0 = 4.2\\text{ eV}$.</p>
<p>Calculate <strong>(a)</strong> the stopping potential, and <strong>(b)</strong> the shortest de Broglie wavelength of the ejected photoelectrons.</p>
<p>(Take $E_1 = -13.6\\text{ eV}$, $h = 6.626 \\times 10^{-34}\\text{ J s}$, $m_e = 9.11 \\times 10^{-31}\\text{ kg}$, $e = 1.602 \\times 10^{-19}\\text{ C}$)</p>
</div>
<details class="flux-sol-drawer">
<summary>JEE Main &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Einstein equation $eV_0 = K_{\\max} = E_{\\text{ph}} - \\phi_0$ and matter-wave wavelength $\\lambda_{\\min} = h / \\sqrt{2 m_e K_{\\max}}$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
E_{\\text{ph}} &= E_2 - E_1 = -3.4 - (-13.6) = 10.2\\text{ eV} \\\\[6pt]
K_{\\max} &= 10.2 - 4.2 = 6.0\\text{ eV} \\implies V_0 = 6.0\\text{ V} \\\\[6pt]
\\lambda_{\\min} &= \\frac{6.626 \\times 10^{-34}}{\\sqrt{2(9.11 \\times 10^{-31})(6.0 \\times 1.602 \\times 10^{-19})}} \\\\[6pt]
                 &= \\frac{6.626 \\times 10^{-34}}{1.323 \\times 10^{-24}} \\approx 5.01 \\times 10^{-10}\\text{ m} = 0.501\\text{ nm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $V_0 = \\mathbf{6.0\\text{ V}}$ &nbsp;&bull;&nbsp; <strong>(b)</strong> $\\lambda_{\\min} = \\mathbf{0.501\\text{ nm}}$.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-10',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'Energy-Level Transition Diagnostic (A, B, C, D)',
    sourceBadge: 'CBSE Graph-Based CBQ',
    pyqTag: 'Spectral Diagnostics • Graph Reading',
    questionDiagram: renderCh12ProblemDiagramHtml('cbq1210_q'),
    solutionDiagram: renderCh12ProblemDiagramHtml('cbq1210_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The diagram shows four transitions (<strong>A</strong>, <strong>B</strong>, <strong>C</strong>, and <strong>D</strong>) between allowed energy levels of a hypothetical atom ($0, -2.0, -4.5, -10.0\\text{ eV}$).</p>
<p><strong>(i)</strong> Which arrow represents photon absorption? &nbsp;<strong>(ii)</strong> Which emission produces the shortest wavelength? &nbsp;<strong>(iii)</strong> Which emission produces the longest wavelength? &nbsp;<strong>(iv)</strong> Calculate the wavelength of transition <strong>A</strong> ($hc = 1240\\text{ eV nm}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE CBQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
\\text{A (down): } \\Delta E_A &= (-2.0) - (-4.5) = 2.5\\text{ eV} \\\\[6pt]
\\text{B (down): } \\Delta E_B &= (-2.0) - (-10.0) = 8.0\\text{ eV} \\\\[6pt]
\\text{C (down): } \\Delta E_C &= (-4.5) - (-10.0) = 5.5\\text{ eV} \\\\[6pt]
\\text{D (up): } \\Delta E_D &= +8.0\\text{ eV (absorbed)} \\\\[6pt]
\\lambda_A &= \\frac{hc}{\\Delta E_A} = \\frac{1240}{2.5} = 496\\text{ nm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(i)</strong> $\\mathbf{D}$ &bull; <strong>(ii)</strong> $\\mathbf{B}$ (largest gap, $8.0\\text{ eV}$) &bull; <strong>(iii)</strong> $\\mathbf{A}$ (smallest gap, $2.5\\text{ eV}$) &bull; <strong>(iv)</strong> $\\lambda_A = \\mathbf{496\\text{ nm}}$ (blue-green visible).</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-11',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'ar-case',
    title: 'Negative Total Energy of Bound Stationary Orbits',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'Bound System • Virial Theorem',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p><strong>Assertion (A):</strong> The total mechanical energy of an electron revolving in any stationary Bohr orbit of hydrogen is always negative.</p>
<p><strong>Reason (R):</strong> The magnitude of the electron's negative electrostatic potential energy is always twice its positive kinetic energy, keeping the electron bound to the nucleus.</p>
<p>Choose the correct option: <strong>(a)</strong> Both A and R are true, and R is the correct explanation of A; <strong>(b)</strong> Both A and R are true, but R is not the correct explanation of A; <strong>(c)</strong> A is true, R is false; <strong>(d)</strong> A is false, R is true.</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE A–R &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
K_n &= +\\frac{e^2}{8\\pi\\varepsilon_0 r_n}, \\qquad U_n = -\\frac{e^2}{4\\pi\\varepsilon_0 r_n} = -2 K_n \\\\[6pt]
E_n &= K_n + U_n = K_n - 2K_n = -K_n &lt; 0
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a) Both A and R are true, and R is the correct explanation of A.</strong> &nbsp;&bull;&nbsp; <em>Insight:</em> Since $|U_n| = 2K_n$, total energy $E_n$ stays strictly negative for every bound orbit.</div>
</div>
</div>
</details>
</div>`,
  },

  {
    id: 'xii-12-cbq-12',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    cbqGroup: 'ar-case',
    title: 'Geiger–Marsden α-Scattering & Nuclear Bounds',
    sourceBadge: 'CBSE Case-Study CBQ',
    pyqTag: 'Impact Parameter • Experimental Design',
    questionDiagram: renderCh12ProblemDiagramHtml('cbq1212_q'),
    solutionDiagram: renderCh12ProblemDiagramHtml('cbq1212_s'),
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Three parallel incoming $\\alpha$-rays (<strong>Ray 1</strong>, <strong>Ray 2</strong>, and <strong>Ray 3</strong>) travel toward a stationary gold nucleus ($+79e$) as shown.</p>
<p><strong>(i)</strong> Identify which ray passes nearly undeflected, which deflects by $&gt; 90^\\circ$, and which rebounds straight back at $180^\\circ$.</p>
<p><strong>(ii)</strong> Why did Geiger and Marsden use an ultra-thin gold foil rather than a thick sheet or a light element?</p>
<p><strong>(iii)</strong> If the initial kinetic energy of <strong>Ray 3</strong> is halved, what happens to its distance of closest approach?</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE Case Study &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
<div class="c11-notes-lines">
<p><strong>(i) Deflection Mapping:</strong> <strong>Ray 1</strong> (large $b$) passes nearly straight ($\\theta \\approx 0^\\circ$); <strong>Ray 2</strong> (small $b$) deflects sharply ($\\theta &gt; 90^\\circ$); <strong>Ray 3</strong> ($b = 0$, head-on) rebounds straight back ($\\theta = 180^\\circ$).</p>
<p><strong>(ii) Choice of Thin Gold Foil:</strong> High malleability lets gold be beaten ultra-thin so each $\\alpha$-particle suffers only a <em>single</em> scattering encounter; large nuclear mass and charge ($Z = 79, A = 197$) give strong Coulomb repulsion while keeping the gold nucleus practically stationary.</p>
<p><strong>(iii) Kinetic Energy Scaling:</strong> Since $r_0 \\propto 1 / E_k$, halving $E_k$ makes the turning-point separation <strong>$2\\times$ larger</strong>:</p>
</div>
$$r_0' = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{E_k / 2} = 2 r_0$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(i)</strong> Ray 1 ($\\approx 0^\\circ$), Ray 2 ($&gt; 90^\\circ$), Ray 3 ($180^\\circ$) &bull; <strong>(ii)</strong> Single scattering + heavy stationary nucleus ($Z = 79$) &bull; <strong>(iii)</strong> Distance of closest approach <strong>doubles</strong>.</div>
</div>
</div>
</details>
</div>`,
  },
];
