import { PhysicsEntry, PrebuiltDiagram } from './types';
import { renderCh12DiagramHtml } from '../components/Ch12AtomsDiagrams';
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
     2. SELECTED NCERT SOLVED EXAMPLES (4 EXAMPLES)
     ======================================================================== */
  {
    id: 'xii-12-ex-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'NCERT Example 12.1 / 12.2: Atomic-to-Solar Scale Analogy & Closest Approach ($r_0$) in Gold',
    sourceBadge: 'NCERT Solved Example 12.1 & 12.2',
    content: `[STATEMENT]
(a) (**Example 12.1**) In Rutherford's nuclear model of the atom, the nucleus (radius about $10^{-15}\\text{ m}$) is analogous to the Sun about which the electron moves in orbit (radius $\\approx 10^{-10}\\text{ m}$) like the Earth orbits around the Sun. If the dimensions of the solar system had the same proportions as those of the atom, would the Earth be closer to or farther away from the Sun than it actually is? The radius of the Earth's orbit is about $1.5 \\times 10^{11}\\text{ m}$ and the radius of the Sun is taken as $7 \\times 10^8\\text{ m}$.
(b) (**Example 12.2**) In a Geiger–Marsden experiment, what is the distance of closest approach to the nucleus of a $7.7\\text{ MeV}$ $\\alpha$-particle before it comes momentarily to rest and reverses its direction? (Target is gold, $Z = 79$; also compute for $K = 2.5\\text{ MeV}$).
[/STATEMENT]

[DERIVATION]
**Part (a): Solar System vs. Atomic Proportions**
- Ratio of orbital radius to nuclear radius in an atom:
  $$\\frac{R_{\\text{atom}}}{R_{\\text{nuc}}} = \\frac{10^{-10}\\text{ m}}{10^{-15}\\text{ m}} = 10^5$$
- If the Solar System had the same $10^5$ scaling factor relative to the Sun's radius ($R_{\\text{Sun}} = 7 \\times 10^8\\text{ m}$), the hypothetical orbital radius of the Earth would be:
  $$R_{\\text{Earth}}' = 10^5 \\times R_{\\text{Sun}} = 10^5 \\times (7 \\times 10^8\\text{ m}) = 7 \\times 10^{13}\\text{ m}$$
- Since the actual Earth–Sun distance is only $1.5 \\times 10^{11}\\text{ m}$, the Earth would be **much farther away** from the Sun (by a factor of $\\approx 467$). This highlights that an atom contains a vastly greater proportion of empty space than even the Solar System!

---

**Part (b): Distance of Closest Approach ($r_0$) for Gold ($Z = 79$)**
Using the closest-approach formula:
$$r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K}$$
1. **For $K = 7.7\\text{ MeV} = 7.7 \\times 10^6 \\times 1.6 \\times 10^{-19}\\text{ J} = 1.232 \\times 10^{-12}\\text{ J}$:**
   $$r_0 = \\frac{(9.0 \\times 10^9) \\times 2 \\times 79 \\times (1.6 \\times 10^{-19})^2}{1.232 \\times 10^{-12}}$$
   $$r_0 = \\frac{3.64 \\times 10^{-26}}{1.232 \\times 10^{-12}} \\approx 2.95 \\times 10^{-14}\\text{ m} = 29.5\\text{ fm} \\approx 30\\text{ fm}$$
2. **For $K = 2.5\\text{ MeV}$:**
   Since $r_0 \\propto \\frac{1}{K}$:
   $$r_0(2.5\\text{ MeV}) = 29.5\\text{ fm} \\times \\frac{7.7}{2.5} \\approx 91\\text{ fm} = 9.1 \\times 10^{-14}\\text{ m}$$
[/DERIVATION]

[RESULT]
**(a)** The Earth would be **much farther away** ($7 \\times 10^{13}\\text{ m}$ vs. actual $1.5 \\times 10^{11}\\text{ m}$).
**(b)** $r_0 = 3.0 \\times 10^{-14}\\text{ m} = 30\\text{ fm}$ (for $7.7\\text{ MeV}$); $r_0 = 9.1 \\times 10^{-14}\\text{ m} = 91\\text{ fm}$ (for $2.5\\text{ MeV}$).
[/RESULT]

[TIP]
**Fermi (Femto-metre) Unit:** Nuclear dimensions are always expressed in **fermi ($\\text{fm}$)**, where $1\\text{ fm} = 10^{-15}\\text{ m}$. Notice that the actual gold nuclear radius is $R \\approx 6\\text{ fm}$, which is well inside $r_0 = 30\\text{ fm}$, confirming that the $\\alpha$-particle reverses purely by electrostatic Coulomb repulsion without nuclear contact.
[/TIP]`,
  },

  {
    id: 'xii-12-ex-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'NCERT Example 12.3: Orbital Radius & Velocity of the Electron in a Hydrogen Atom from Ionisation Energy',
    sourceBadge: 'NCERT Solved Example 12.3',
    content: `[STATEMENT]
It is found experimentally that $13.6\\text{ eV}$ energy is required to separate a hydrogen atom into a proton and an electron. Compute the **orbital radius** and the **velocity** of the electron in a hydrogen atom.
[/STATEMENT]

[DERIVATION]
**Given Data:**
-Since $13.6\\text{ eV}$ energy is required to ionise the hydrogen atom, the total energy of the electron in the ground orbit is:
  $$E = -13.6\\text{ eV} = -13.6 \\times 1.6 \\times 10^{-19}\\text{ J} = -2.176 \\times 10^{-18}\\text{ J}$$
- Mass of electron, $m = 9.11 \\times 10^{-31}\\text{ kg}$
- $\\frac{1}{4\\pi\\varepsilon_0} = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$, $e = 1.6 \\times 10^{-19}\\text{ C}$

---

**Step 1: Calculation of Orbital Radius ($r$)**
From the total energy expression for a circular Coulomb orbit:
$$E = -\\frac{e^2}{8\\pi\\varepsilon_0 r} = -\\frac{1}{2}\\left(\\frac{1}{4\\pi\\varepsilon_0}\\right)\\frac{e^2}{r}$$
Solving for $r$:
$$r = -\\frac{1}{2}\\left(\\frac{1}{4\\pi\\varepsilon_0}\\right)\\frac{e^2}{E} = \\frac{0.5 \\times (9.0 \\times 10^9) \\times (1.6 \\times 10^{-19})^2}{2.176 \\times 10^{-18}}$$
$$r = \\frac{1.152 \\times 10^{-28}}{2.176 \\times 10^{-18}} \\approx 5.29 \\times 10^{-11}\\text{ m} = 0.53\\,\\text{\\AA}$$

---

**Step 2: Calculation of Orbital Velocity ($v$)**
Since kinetic energy is $K = \\frac{1}{2} m v^2 = -E = +2.176 \\times 10^{-18}\\text{ J}$:
$$v = \\sqrt{\\frac{2 K}{m}} = \\sqrt{\\frac{2 \\times 2.176 \\times 10^{-18}\\text{ J}}{9.11 \\times 10^{-31}\\text{ kg}}}$$
$$v = \\sqrt{4.777 \\times 10^{12}} \\approx 2.19 \\times 10^6\\text{ m s}^{-1} \\approx 2.2 \\times 10^6\\text{ m s}^{-1}$$
[/DERIVATION]

[RESULT]
**Orbital radius:** $r = 5.3 \\times 10^{-11}\\text{ m} = 0.53\\,\\text{\\AA}$
**Orbital velocity:** $v = 2.2 \\times 10^6\\text{ m s}^{-1}$
[/RESULT]

[TIP]
**Energy-to-Speed Shortcut:** Instead of plugging $r$ back into $\\frac{mv^2}{r} = \\frac{ke^2}{r^2}$ to find $v$, always use the virial relation $K = \\frac{1}{2}mv^2 = -E$ directly! It saves time and eliminates rounding errors.
[/TIP]`,
  },

  {
    id: 'xii-12-ex-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'NCERT Example 12.4: Classical Revolution Frequency of the Electron in a Hydrogen Atom',
    sourceBadge: 'NCERT Solved Example 12.4',
    content: `[STATEMENT]
According to the classical electromagnetic theory, calculate the initial frequency of the light emitted by the electron revolving around a proton in a hydrogen atom. (Given from Example 12.3: orbital radius $r = 5.3 \\times 10^{-11}\\text{ m}$ and orbital speed $v = 2.2 \\times 10^6\\text{ m s}^{-1}$).
[/STATEMENT]

[DERIVATION]
**1. Principle of Classical Radiation Frequency:**
In classical electrodynamics, the frequency $\\nu$ of electromagnetic waves radiated by a charge revolving in a circular orbit is equal to its **orbital frequency of revolution ($f_{\\text{rev}}$)** around the nucleus.

---

**2. Calculation of Orbital Frequency ($\\nu$):**
With orbital speed $v = 2.2 \\times 10^6\\text{ m s}^{-1}$ and circumference $2\\pi r = 2\\pi (5.3 \\times 10^{-11}\\text{ m})$:
$$\\nu = \\frac{v}{2\\pi r} = \\frac{2.2 \\times 10^6\\text{ m s}^{-1}}{2 \\times 3.1416 \\times (5.3 \\times 10^{-11}\\text{ m})}$$
$$\\nu = \\frac{2.2 \\times 10^6}{3.33 \\times 10^{-10}} \\approx 6.6 \\times 10^{15}\\text{ Hz}$$
[/DERIVATION]

[RESULT]
$$\\nu = 6.6 \\times 10^{15}\\text{ Hz} \\quad (\\text{in the far ultraviolet region})$$
[/RESULT]

[TIP]
**Scaling of Orbital Period ($T_n$) and Frequency ($\\nu_n$) with $n$ and $Z$:**
Since $r_n \\propto \\frac{n^2}{Z}$ and $v_n \\propto \\frac{Z}{n}$, the orbital time period $T_n = \\frac{2\\pi r_n}{v_n}$ and frequency $\\nu_n = \\frac{1}{T_n}$ scale as:
$$T_n \\propto \\frac{n^3}{Z^2} \\qquad \\text{and} \\qquad \\nu_n \\propto \\frac{Z^2}{n^3}$$
[/TIP]`,
  },

  {
    id: 'xii-12-ex-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'examples',
    title: 'NCERT Example 12.5: Wavelengths of the First Four Spectral Lines in the Balmer & Lyman Series',
    sourceBadge: 'NCERT Solved Example 12.5',
    content: `[STATEMENT]
Using the Rydberg formula, calculate the wavelengths of the **first four spectral lines** in the **Balmer series** ($H_\\alpha, H_\\beta, H_\\gamma, H_\\delta$) and in the **Lyman series** of the hydrogen spectrum. (Take $R = 1.097 \\times 10^7\\text{ m}^{-1}$ or $\\frac{1}{R} = 91.16\\text{ nm}$).
[/STATEMENT]

[DERIVATION]
**1. Rydberg Formula for Hydrogen ($Z = 1$):**
$$\\frac{1}{\\lambda} = R \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) \\implies \\lambda = \\frac{1}{R} \\left(\\frac{n_i^2 n_f^2}{n_i^2 - n_f^2}\\right)$$
where $\\frac{1}{R} = \\frac{1}{1.097 \\times 10^7\\text{ m}^{-1}} = 9.116 \\times 10^{-8}\\text{ m} = 91.16\\text{ nm}$.

---

**2. Part (A): First Four Lines of the Balmer Series ($n_f = 2$, $n_i = 3, 4, 5, 6$):**
For $n_f = 2$, $\\frac{4}{R} = 4 \\times 91.16\\text{ nm} = 364.6\\text{ nm}$, so $\\lambda_{n_i} = (364.6\\text{ nm}) \\frac{n_i^2}{n_i^2 - 4}$:
1. **First Line ($H_\\alpha, n_i = 3 \\to 2$):**
   $$\\lambda_\\alpha = 364.6 \\times \\frac{9}{9 - 4} = 364.6 \\times \\frac{9}{5} = 656.3\\text{ nm} \\quad (\\text{Red})$$
2. **Second Line ($H_\\beta, n_i = 4 \\to 2$):**
   $$\\lambda_\\beta = 364.6 \\times \\frac{16}{16 - 4} = 364.6 \\times \\frac{4}{3} = 486.1\\text{ nm} \\quad (\\text{Blue-green / Cyan})$$
3. **Third Line ($H_\\gamma, n_i = 5 \\to 2$):**
   $$\\lambda_\\gamma = 364.6 \\times \\frac{25}{25 - 4} = 364.6 \\times \\frac{25}{21} = 434.1\\text{ nm} \\quad (\\text{Blue-violet})$$
4. **Fourth Line ($H_\\delta, n_i = 6 \\to 2$):**
   $$\\lambda_\\delta = 364.6 \\times \\frac{36}{36 - 4} = 364.6 \\times \\frac{9}{8} = 410.2\\text{ nm} \\quad (\\text{Violet})$$

---

**3. Part (B): First Four Lines of the Lyman Series ($n_f = 1$, $n_i = 2, 3, 4, 5$):**
For $n_f = 1$, $\\lambda_{n_i} = (91.16\\text{ nm}) \\frac{n_i^2}{n_i^2 - 1}$:
1. **First Line ($L_\\alpha, n_i = 2 \\to 1$):** $\\lambda_{21} = 91.16 \\times \\frac{4}{3} = 121.5\\text{ nm} = 1215\\,\\text{\\AA}$
2. **Second Line ($L_\\beta, n_i = 3 \\to 1$):** $\\lambda_{31} = 91.16 \\times \\frac{9}{8} = 102.6\\text{ nm} = 1026\\,\\text{\\AA}$
3. **Third Line ($L_\\gamma, n_i = 4 \\to 1$):** $\\lambda_{41} = 91.16 \\times \\frac{16}{15} = 97.2\\text{ nm} = 972\\,\\text{\\AA}$
4. **Fourth Line ($L_\\delta, n_i = 5 \\to 1$):** $\\lambda_{51} = 91.16 \\times \\frac{25}{24} = 95.0\\text{ nm} = 950\\,\\text{\\AA}$
[/DERIVATION]

[RESULT]
**Balmer Series ($n_f = 2$):** $H_\\alpha = 656.3\\text{ nm}$, $H_\\beta = 486.1\\text{ nm}$, $H_\\gamma = 434.1\\text{ nm}$, $H_\\delta = 410.2\\text{ nm}$
**Lyman Series ($n_f = 1$):** $L_\\alpha = 121.5\\text{ nm}$, $L_\\beta = 102.6\\text{ nm}$, $L_\\gamma = 97.2\\text{ nm}$, $L_\\delta = 95.0\\text{ nm}$
[/RESULT]

[TIP]
**Time-Saving Identity ($\\frac{1}{R} = 91.16\\text{ nm}$):** Never divide by $1.097 \\times 10^7$ repeatedly in an exam! Just memorise $\\frac{1}{R} = 91.16\\text{ nm}$ ($= 911.6\\,\\text{\\AA}$). Every hydrogen wavelength is then a simple rational multiple of $91.16\\text{ nm}$.
[/TIP]`,
  },

  /* ========================================================================
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ======================================================================== */
  {
    id: 'xii-12-exc-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.3 / 12.4: Shortest Wavelength in Paschen Series & Transition Frequency',
    sourceBadge: 'NCERT Back Exercise 12.3 & 12.4',
    content: `[STATEMENT]
(a) (**Exercise 12.3**) What is the shortest wavelength present in the Paschen series of spectral lines?
(b) (**Exercise 12.4**) A difference of $2.3\\text{ eV}$ separates two energy levels in an atom. What is the frequency of radiation emitted when the atom makes a transition from the upper level to the lower level?
[/STATEMENT]

[DERIVATION]
**Part (a): Shortest Wavelength ($\\lambda_{\\text{min}}$) in the Paschen Series**
For the Paschen series, the final state is $n_f = 3$.
The **shortest wavelength** (series limit) corresponds to the maximum energy transition, which occurs when the electron jumps from **$n_i = \\infty$ to $n_f = 3$**:
$$\\frac{1}{\\lambda_{\\text{min}}} = R \\left(\\frac{1}{3^2} - \\frac{1}{\\infty^2}\\right) = \\frac{R}{9}$$
Therefore:
$$\\lambda_{\\text{min}} = \\frac{9}{R} = \\frac{9}{1.097 \\times 10^7\\text{ m}^{-1}} = 8.204 \\times 10^{-7}\\text{ m} = 820.4\\text{ nm}$$

---

**Part (b): Frequency of Emitted Radiation for $\\Delta E = 2.3\\text{ eV}$**
**Given:**
$$\\Delta E = E_i - E_f = 2.3\\text{ eV} = 2.3 \\times 1.6 \\times 10^{-19}\\text{ J} = 3.68 \\times 10^{-19}\\text{ J}$$
By Bohr's frequency condition $h\\nu = \\Delta E$:
$$\\nu = \\frac{\\Delta E}{h} = \\frac{3.68 \\times 10^{-19}\\text{ J}}{6.63 \\times 10^{-34}\\text{ J s}} \\approx 5.55 \\times 10^{14}\\text{ Hz} \\approx 5.6 \\times 10^{14}\\text{ Hz}$$
[/DERIVATION]

[RESULT]
**(a) Shortest wavelength in Paschen series:** $\\lambda_{\\text{min}} = 820.4\\text{ nm}$ (Near Infrared)
**(b) Emitted radiation frequency:** $\\nu = 5.6 \\times 10^{14}\\text{ Hz}$
[/RESULT]

[TIP]
**Ratio of Shortest to Longest Wavelength in Any Series ($n_f$):**
- Shortest wavelength ($n_i = \\infty$): $\\lambda_{\\text{min}} = \\frac{n_f^2}{R}$
- Longest wavelength ($n_i = n_f + 1$): $\\lambda_{\\text{max}} = \\frac{n_f^2 (n_f + 1)^2}{(2n_f + 1)R}$
- Ratio: $\\frac{\\lambda_{\\text{min}}}{\\lambda_{\\text{max}}} = \\frac{2n_f + 1}{(n_f + 1)^2}$ (which is $\\frac{3}{4}$ for Lyman, $\\frac{5}{9}$ for Balmer, and $\\frac{7}{16}$ for Paschen).
[/TIP]`,
  },

  {
    id: 'xii-12-exc-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.5: Kinetic and Potential Energies of the Electron in the Ground State of Hydrogen',
    sourceBadge: 'NCERT Back Exercise 12.5',
    content: `[STATEMENT]
The ground state energy of a hydrogen atom is $-13.6\\text{ eV}$. What are the **kinetic** and **potential** energies of the electron in this state?
[/STATEMENT]

[DERIVATION]
**Given:**
Total mechanical energy of the electron in the ground state ($n = 1$) of hydrogen:
$$E_1 = -13.6\\text{ eV}$$

---

**Step 1: Kinetic Energy ($K_1$) in the Ground State**
For any circular orbit bound by an inverse-square Coulomb force, the kinetic energy $K$ and total energy $E$ are related by:
$$K_1 = -E_1$$
Substituting $E_1 = -13.6\\text{ eV}$:
$$K_1 = -(-13.6\\text{ eV}) = +13.6\\text{ eV}$$

---

**Step 2: Electrostatic Potential Energy ($U_1$) in the Ground State**
Since total energy is $E_1 = K_1 + U_1$ (and $U_1 = 2 E_1 = -2 K_1$):
$$U_1 = 2 E_1 = 2 \\times (-13.6\\text{ eV}) = -27.2\\text{ eV}$$
*(Check: $K_1 + U_1 = +13.6\\text{ eV} + (-27.2\\text{ eV}) = -13.6\\text{ eV} = E_1$).*
[/DERIVATION]

[RESULT]
**Kinetic Energy:** $K_1 = +13.6\\text{ eV}$
**Potential Energy:** $U_1 = -27.2\\text{ eV}$
[/RESULT]

[TIP]
**What if the Zero of Potential Energy is Shifted?** In competitive exams, if a problem redefines the **potential energy in the ground state to be zero** ($U_1' = 0$), we must add $+27.2\\text{ eV}$ to all potential and total energies ($E_1' = +13.6\\text{ eV}, E_\\infty' = +27.2\\text{ eV}$), while the **kinetic energy $K_n$ and all energy differences $\\Delta E$ remain completely unchanged**!
[/TIP]`,
  },

  {
    id: 'xii-12-exc-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.6: Photon Wavelength & Frequency for Ground-to-$n=4$ Excitation in Hydrogen',
    sourceBadge: 'NCERT Back Exercise 12.6',
    content: `[STATEMENT]
A hydrogen atom initially in the ground level absorbs a photon, which excites it to the $n = 4$ level. Determine the **wavelength** and **frequency** of the photon.
[/STATEMENT]

[DERIVATION]
**Step 1: Energies of the Ground Level ($n_1 = 1$) and $n_2 = 4$ Level**
Using $E_n = -\\frac{13.6}{n^2}\\text{ eV}$:
- For the ground state ($n_1 = 1$):
  $$E_1 = -13.60\\text{ eV}$$
- For the $n_2 = 4$ state:
  $$E_4 = -\\frac{13.60}{4^2} = -\\frac{13.60}{16} = -0.85\\text{ eV}$$

---

**Step 2: Energy Absorbed From the Photon ($\\Delta E$)**
$$\\Delta E = E_4 - E_1 = -0.85\\text{ eV} - (-13.60\\text{ eV}) = 12.75\\text{ eV}$$
Converting $\\Delta E$ into Joules:
$$\\Delta E = 12.75 \\times 1.6 \\times 10^{-19}\\text{ J} = 2.04 \\times 10^{-18}\\text{ J}$$

---

**Step 3: Frequency ($\\nu$) and Wavelength ($\\lambda$) of the Absorbed Photon**
1. **Frequency ($\\nu$):**
   $$\\nu = \\frac{\\Delta E}{h} = \\frac{2.04 \\times 10^{-18}\\text{ J}}{6.63 \\times 10^{-34}\\text{ J s}} \\approx 3.08 \\times 10^{15}\\text{ Hz}$$
2. **Wavelength ($\\lambda$):**
   $$\\lambda = \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{3.08 \\times 10^{15}\\text{ s}^{-1}} \\approx 9.74 \\times 10^{-8}\\text{ m} = 97.4\\text{ nm} = 974\\,\\text{\\AA}$$
[/DERIVATION]

[RESULT]
**Photon frequency:** $\\nu = 3.08 \\times 10^{15}\\text{ Hz}$
**Photon wavelength:** $\\lambda = 9.74 \\times 10^{-8}\\text{ m} = 97.4\\text{ nm}$ (Lyman-$\\gamma$ UV line)
[/RESULT]

[TIP]
**How Many Emission Lines Can Follow This $n = 1 \\to 4$ Excitation?** Once an ensemble of hydrogen atoms is excited to $n = 4$, de-excitation back to the ground state can produce up to $N = \\frac{n(n-1)}{2} = \\frac{4 \\times 3}{2} = 6$ distinct spectral lines ($3$ in Lyman, $2$ in Balmer, and $1$ in Paschen).
[/TIP]`,
  },

  {
    id: 'xii-12-exc-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'exercises',
    title: 'NCERT Exercise 12.7 / 12.9: Orbital Speeds, Time Periods & 12.5 eV Electron-Beam Excitation of Hydrogen',
    sourceBadge: 'NCERT Back Exercise 12.7 & 12.9',
    content: `[STATEMENT]
(a) (**Exercise 12.7**) Using the Bohr's model, calculate the speed of the electron in a hydrogen atom in the $n = 1, 2,$ and $3$ levels, and calculate the orbital period in each of these levels.
(b) (**Exercise 12.9**) A $12.5\\text{ eV}$ electron beam is used to bombard gaseous hydrogen at room temperature. What series of wavelengths will be emitted?
[/STATEMENT]

[DERIVATION]
**Part (a): Orbital Speeds ($v_n$) and Orbital Periods ($T_n$) for $n = 1, 2, 3$**
1. **Orbital Speeds ($v_n = \\frac{v_1}{n}$):**
   - For $n = 1$: $v_1 = \\frac{e^2}{2\\varepsilon_0 h} = 2.19 \\times 10^6\\text{ m s}^{-1}$
   - For $n = 2$: $v_2 = \\frac{v_1}{2} = \\frac{2.19 \\times 10^6}{2} = 1.095 \\times 10^6\\text{ m s}^{-1} \\approx 1.10 \\times 10^6\\text{ m s}^{-1}$
   - For $n = 3$: $v_3 = \\frac{v_1}{3} = \\frac{2.19 \\times 10^6}{3} = 7.30 \\times 10^5\\text{ m s}^{-1}$

2. **Orbital Time Periods ($T_n = \\frac{2\\pi r_n}{v_n} = n^3 T_1$):**
   - For $n = 1$ (with $r_1 = 5.29 \\times 10^{-11}\\text{ m}$):
     $$T_1 = \\frac{2\\pi r_1}{v_1} = \\frac{2\\pi (5.29 \\times 10^{-11}\\text{ m})}{2.19 \\times 10^6\\text{ m s}^{-1}} = 1.52 \\times 10^{-16}\\text{ s}$$
   - For $n = 2$:
     $$T_2 = 2^3 T_1 = 8 \\times (1.52 \\times 10^{-16}\\text{ s}) = 1.22 \\times 10^{-15}\\text{ s}$$
   - For $n = 3$:
     $$T_3 = 3^3 T_1 = 27 \\times (1.52 \\times 10^{-16}\\text{ s}) = 4.10 \\times 10^{-15}\\text{ s}$$

---

**Part (b): Excitation of Gaseous Hydrogen by a $12.5\\text{ eV}$ Electron Beam**
At room temperature, hydrogen atoms are in their ground state ($E_1 = -13.6\\text{ eV}$).
- Theexcitation energies required to reach higher levels from $n = 1$ are:
  - To $n = 2$: $\\Delta E_{1\\to 2} = -3.40 - (-13.60) = 10.20\\text{ eV}$
  - To $n = 3$: $\\Delta E_{1\\to 3} = -1.51 - (-13.60) = 12.09\\text{ eV}$
  - To $n = 4$: $\\Delta E_{1\\to 4} = -0.85 - (-13.60) = 12.75\\text{ eV}$

Since the bombarding electrons have kinetic energy $K = 12.5\\text{ eV}$ (and an electron can transfer *part* of its kinetic energy in an inelastic collision), $12.09\\text{ eV} < 12.5\\text{ eV} < 12.75\\text{ eV}$, so the hydrogen atoms can be excited up to a **maximum quantum state of $n = 3$**.

From $n = 3$, the atoms de-excite via $N = \\frac{3(3-1)}{2} = 3$ transitions:
1. **Lyman-$\\alpha$ ($n = 2 \\to 1$):** $\\lambda_1 = 121.5\\text{ nm}$
2. **Lyman-$\\beta$ ($n = 3 \\to 1$):** $\\lambda_2 = 102.6\\text{ nm}$
3. **Balmer-$\\alpha$ ($n = 3 \\to 2$):** $\\lambda_3 = 656.3\\text{ nm}$
[/DERIVATION]

[RESULT]
**(a)** $v_1 = 2.19 \\times 10^6\\text{ m/s}, v_2 = 1.10 \\times 10^6\\text{ m/s}, v_3 = 7.30 \\times 10^5\\text{ m/s}$; $T_1 = 1.52 \\times 10^{-16}\\text{ s}, T_2 = 1.22 \\times 10^{-15}\\text{ s}, T_3 = 4.10 \\times 10^{-15}\\text{ s}$.
**(b)** Excited up to $n = 3$; emits **2 Lyman lines** ($121.5\\text{ nm}, 102.6\\text{ nm}$) and **1 Balmer line** ($656.3\\text{ nm}$).
[/RESULT]

[TIP]
**Crucial Distinction: $12.5\\text{ eV}$ Electron Beam vs. $12.5\\text{ eV}$ Photon Beam:**
- An **electron** of $12.5\\text{ eV}$ can transfer $10.2\\text{ eV}$ or $12.09\\text{ eV}$ and bounce off with the remaining kinetic energy ($2.3\\text{ eV}$ or $0.41\\text{ eV}$).
- A **photon** of $12.5\\text{ eV}$ is an all-or-nothing quantum: since $12.5\\text{ eV}$ does not match any exact energy level difference $\\Delta E$, a $12.5\\text{ eV}$ photon **cannot be absorbed at all** by a ground-state hydrogen atom!
[/TIP]`,
  },

  /* ========================================================================
     4. REFERENCE & COMPETITIVE EDGE PROBLEMS (2 PROBLEMS)
     ======================================================================== */
  {
    id: 'xii-12-comp-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    title: 'Halliday, Resnick & Walker: Equivalent Current ($I_n$), Magnetic Moment ($\\mu_n$) & Magnetic Field at the Nucleus ($B_n$)',
    sourceBadge: 'Halliday, Resnick & Walker — Ch. 39',
    content: `[STATEMENT]
(*Adapted from Halliday, Resnick & Walker, Fundamentals of Physics*)
An electron of mass $m$ and charge $-e$ revolves in the $n^{\\text{th}}$ circular Bohr orbit of a hydrogen-like ion of atomic number $Z$.
(a) Derive how the **equivalent orbital electric current ($I_n$)**, the **magnetic field at the nucleus ($B_n$)**, and the **orbital magnetic dipole moment ($\\mu_n$)** scale with principal quantum number $n$ and atomic number $Z$.
(b) Calculate the numerical values of $I_1$ and $B_1$ at the proton in the ground state ($n = 1$) of a hydrogen atom ($r_1 = 0.529\\,\\text{\\AA}$, $v_1 = 2.19 \\times 10^6\\text{ m s}^{-1}$).
[/STATEMENT]

[DERIVATION]
**Part (a): Scaling Laws for $I_n$, $B_n$, and $\\mu_n$**
Recall the Bohr scaling relations for the $n^{\\text{th}}$ stationary orbit:
$$r_n = a_0 \\frac{n^2}{Z} \\propto \\frac{n^2}{Z}, \\qquad v_n = v_1 \\frac{Z}{n} \\propto \\frac{Z}{n}, \\qquad T_n = \\frac{2\\pi r_n}{v_n} \\propto \\frac{n^3}{Z^2}$$

1. **Equivalent Orbital Current ($I_n$):**
   A charge $e$ passing any point on the circular orbit once every time period $T_n$ constitutes a steady circular current loop:
   $$I_n = \\frac{e}{T_n} = \\frac{e v_n}{2\\pi r_n} \\propto \\frac{Z/n}{n^2/Z} \\implies I_n \\propto \\frac{Z^2}{n^3} \\quad \\text{--- (Equation 1)}$$

2. **Magnetic Field Produced at the Center (Nucleus) ($B_n$):**
   By the Biot–Savart law for a circular current loop of radius $r_n$:
   $$B_n = \\frac{\\mu_0 I_n}{2 r_n} = \\frac{\\mu_0 e v_n}{4\\pi r_n^2} \\propto \\frac{Z^2 / n^3}{n^2 / Z} \\implies B_n \\propto \\frac{Z^3}{n^5} \\quad \\text{--- (Equation 2)}$$

3. **Orbital Magnetic Dipole Moment ($\\mu_n$):**
   The magnetic moment of a current loop of area $A_n = \\pi r_n^2$ is:
   $$\\mu_n = I_n A_n = \\left(\\frac{e v_n}{2\\pi r_n}\\right) (\\pi r_n^2) = \\frac{1}{2} e v_n r_n$$
   Using the gyromagnetic relation $\\frac{\\mu_n}{L} = \\frac{e}{2m}$ and Bohr's quantisation $L = m v_n r_n = \\frac{n h}{2\\pi}$:
   $$\\mu_n = \\frac{e}{2m} L = n \\left(\\frac{e h}{4\\pi m}\\right) = n \\mu_B \\propto n \\quad \\text{(independent of } Z\\text{!)} \\quad \\text{--- (Equation 3)}$$
   where $\\mu_B = \\frac{e h}{4\\pi m} = 9.274 \\times 10^{-24}\\text{ J T}^{-1}$ is the **Bohr magneton**.

---

**Part (b): Numerical Evaluation for Ground State of Hydrogen ($Z = 1, n = 1$)**
1. **Equivalent Current ($I_1$):**
   $$I_1 = \\frac{e v_1}{2\\pi r_1} = \\frac{(1.60 \\times 10^{-19}\\text{ C}) \\times (2.19 \\times 10^6\\text{ m s}^{-1})}{2\\pi \\times (5.29 \\times 10^{-11}\\text{ m})} \\approx 1.05 \\times 10^{-3}\\text{ A} = 1.05\\text{ mA}$$
2. **Magnetic Field at the Proton ($B_1$):**
   $$B_1 = \\frac{\\mu_0 I_1}{2 r_1} = \\frac{(4\\pi \\times 10^{-7}\\text{ T m A}^{-1}) \\times (1.05 \\times 10^{-3}\\text{ A})}{2 \\times (5.29 \\times 10^{-11}\\text{ m})} \\approx 12.5\\text{ T}$$
   *(Note that $12.5\\text{ Tesla}$ is a remarkably strong internal magnetic field—stronger than most laboratory superconducting magnets!)*
[/DERIVATION]

[RESULT]
$$I_n \\propto \\frac{Z^2}{n^3} \\; (I_1 = 1.05\\text{ mA}), \\qquad B_n \\propto \\frac{Z^3}{n^5} \\; (B_1 = 12.5\\text{ T}), \\qquad \\mu_n = n \\mu_B \\propto n$$
[/RESULT]

[TIP]
**Complete Bohr Orbit Scaling Master-Table (High-Yield for JEE / NEET / CUET):**
- Radius: $r_n \\propto \\frac{n^2}{Z}$
- Velocity: $v_n \\propto \\frac{Z}{n}$
- Time Period: $T_n \\propto \\frac{n^3}{Z^2}$
- Current: $I_n \\propto \\frac{Z^2}{n^3}$
- Magnetic Moment: $\\mu_n \\propto n Z^0$
- Magnetic Field at Nucleus: $B_n \\propto \\frac{Z^3}{n^5}$
[/TIP]`,
  },

  {
    id: 'xii-12-comp-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'competitive',
    title: 'Serway & Jewett: Atomic Recoil Speed & Recoil Kinetic Energy During Photon Emission in Hydrogen',
    sourceBadge: 'Serway & Jewett — Ch. 42',
    content: `[STATEMENT]
(*Adapted from Serway & Jewett, Physics for Scientists and Engineers*)
A stationary hydrogen atom of total mass $M$ is initially in an excited state $n_i$ and makes a downward transition to its ground state ($n_f = 1$), emitting a photon of energy $h\\nu$. Because the emitted photon carries linear momentum $p_{\\text{photon}} = \\frac{h\\nu}{c}$, the atom recoils in the opposite direction with speed $v_R$.
(a) Using conservation of linear momentum and conservation of energy, prove that the **recoil speed** of the hydrogen atom is $v_R \\approx \\frac{\\Delta E}{M c}$ and the **fraction of transition energy $\\Delta E$ carried away as atomic recoil kinetic energy** is:
$$\\frac{K_R}{\\Delta E} \\approx \\frac{\\Delta E}{2 M c^2}$$
(b) Calculate the recoil speed $v_R$ when a hydrogen atom ($M = 1.67 \\times 10^{-27}\\text{ kg}$) de-excites from $n = 4$ to $n = 1$ ($\\Delta E = 12.75\\text{ eV}$).
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Recoil Speed ($v_R$) and Recoil Energy Fraction ($\\frac{K_R}{\\Delta E}$)**
Let $\\Delta E = E_i - E_1$ be the excitation energy released during the transition $n_i \\to 1$.
1. **Conservation of Linear Momentum:**
   Since the atom is initially at rest ($\\vec{p}_{\\text{initial}} = 0$), the magnitude of the recoil momentum $M v_R$ of the atom must equal the momentum $p_{\\text{photon}} = \\frac{h\\nu}{c}$ of the emitted photon:
   $$M v_R = \\frac{h\\nu}{c} = \\frac{h}{\\lambda} \\quad \\text{--- (Equation 1)}$$

2. **Conservation of Energy:**
   The total transition energy $\\Delta E$ is shared between the emitted photon energy $h\\nu$ and the recoil kinetic energy $K_R = \\frac{1}{2} M v_R^2$ of the atom:
   $$\\Delta E = h\\nu + K_R = h\\nu + \\frac{p_{\\text{photon}}^2}{2M} = h\\nu + \\frac{(h\\nu)^2}{2 M c^2}$$

Since the rest-mass energy of a hydrogen atom is $M c^2 \\approx 938.8\\text{ MeV} = 9.39 \\times 10^8\\text{ eV}$, whereas $\\Delta E \\sim 10\\text{ eV}$, we have $\\Delta E \\ll M c^2$, so $h\\nu \\approx \\Delta E$ to an accuracy of $1$ part in $10^8$. Substituting $h\\nu \\approx \\Delta E$ into Equation (1) gives the **atomic recoil speed**:
$$v_R = \\frac{\\Delta E}{M c} = \\frac{h R}{M}\\left(1 - \\frac{1}{n_i^2}\\right) \\quad \\text{--- (Equation 2)}$$

And the **recoil kinetic energy** $K_R$ as a fraction of $\\Delta E$ is:
$$K_R = \\frac{1}{2} M v_R^2 = \\frac{1}{2} M \\left(\\frac{\\Delta E}{M c}\\right)^2 = \\frac{(\\Delta E)^2}{2 M c^2} \\implies \\frac{K_R}{\\Delta E} = \\frac{\\Delta E}{2 M c^2} \\quad \\text{--- (Equation 3)}$$

---

**Part (b): Numerical Evaluation of Recoil Speed for $n = 4 \\to 1$ ($\\Delta E = 12.75\\text{ eV}$)**
**Given:**
- $\\Delta E = E_4 - E_1 = 12.75\\text{ eV} = 12.75 \\times 1.60 \\times 10^{-19}\\text{ J} = 2.04 \\times 10^{-18}\\text{ J}$
- Mass of hydrogen atom, $M = 1.67 \\times 10^{-27}\\text{ kg}$
- Speed of light, $c = 3.00 \\times 10^8\\text{ m s}^{-1}$

Substituting into Equation (2):
$$v_R = \\frac{\\Delta E}{M c} = \\frac{2.04 \\times 10^{-18}\\text{ J}}{(1.67 \\times 10^{-27}\\text{ kg}) \\times (3.00 \\times 10^8\\text{ m s}^{-1})}$$
$$v_R = \\frac{2.04 \\times 10^{-18}}{5.01 \\times 10^{-19}} \\approx 4.07\\text{ m s}^{-1}$$
And the fractional recoil energy loss is:
$$\\frac{K_R}{\\Delta E} = \\frac{12.75\\text{ eV}}{2 \\times 938.8 \\times 10^6\\text{ eV}} \\approx 6.8 \\times 10^{-9}$$
[/DERIVATION]

[RESULT]
$$v_R = \\frac{\\Delta E}{M c} = \\frac{h R}{M}\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\qquad \\frac{K_R}{\\Delta E} = \\frac{\\Delta E}{2 M c^2}$$
**For $n = 4 \\to 1$ in Hydrogen:** $v_R = 4.07\\text{ m s}^{-1}$
[/RESULT]

[TIP]
**Universal Recoil Constant $\\frac{hR}{M}$ for Hydrogen:** Notice that for any transition $n_i \\to n_f$ in a hydrogen atom, the recoil speed is simply:
$$v_R = v_0 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) \\quad \\text{where } v_0 = \\frac{13.6\\text{ eV}}{M c} \\approx 4.34\\text{ m s}^{-1}$$
So for $n = 4 \\to 1$, $v_R = 4.34 \\times \\left(1 - \\frac{1}{16}\\right) = 4.34 \\times \\frac{15}{16} = 4.07\\text{ m s}^{-1}$!
[/TIP]`,
  },
];
