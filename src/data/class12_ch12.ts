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
   CHAPTER 12 ENTRIES (6 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH12_ENTRIES: PhysicsEntry[] = [
  /* ========================================================================
     1. CORE DERIVATIONS (6 RATIONALIZED NCERT SYLLABUS DERIVATIONS)
     ======================================================================== */
  {
    id: 'xii-12-der-1',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    title: '12.1 Alpha-Particle Scattering Experiment (Geiger–Marsden Setup), Impact Parameter ($b$) & Distance of Closest Approach ($r_0$)',
    sourceBadge: 'CBSE Board / NCERT Core §12.2',
    content: `[STATEMENT]
Describe the **Geiger–Marsden alpha-particle scattering experiment** and its key observations and conclusions. Define **impact parameter ($b$)** and state its relation with the scattering angle $\\theta$. Using the law of conservation of mechanical energy for a head-on collision ($b = 0, \\theta = 180^\\circ$), derive the expression for the **distance of closest approach ($r_0$)**:
$$r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{4 Z e^2}{m v^2}$$
and explain how it provides an upper bound on the size of the atomic nucleus.
[/STATEMENT]

[DIAGRAM:RUTHERFORD_SCATTERING_TRAJECTORY]

[DERIVATION]
**1. Geiger–Marsden Experimental Arrangement (1911):**
At Ernest Rutherford's suggestion, H. Geiger and E. Marsden directed a collimated beam of high-energy $\\alpha$-particles ($5.5\\text{ MeV}$ $^{4}_{2}\\text{He}^{2+}$ nuclei emitted from $^{214}_{83}\\text{Bi}$) through lead bricks onto an extremely thin **gold foil** (thickness $\\sim 2.1 \\times 10^{-7}\\text{ m}$). The scattered $\\alpha$-particles were detected at various scattering angles $\\theta$ using a rotatable **zinc sulphide ($\\text{ZnS}$) screen** and microscope.

**Key Observations & Conclusions:**
1. **Most $\\alpha$-particles ($> 99.86\\%$) pass straight through** the gold foil undeviated ($\\theta \\approx 0^\\circ$) $\\implies$ **Most of the space inside an atom is empty.**
2. **About $0.14\\%$ of $\\alpha$-particles scatter by more than $1^\\circ$**, and **about $1$ in $8000$ deflects by $\\theta > 90^\\circ$** (with a few rebounding directly backward at $\\theta \\approx 180^\\circ$).
3. **Rutherford's Conclusion:** Such an enormous repulsive Coulomb force can arise only if all the positive charge $+Ze$ and almost the entire mass of the atom are concentrated in a tiny central core called the **nucleus** of radius $\\sim 10^{-15}\\text{ m}$ ($10^{-5}$ times the atomic radius $\\sim 10^{-10}\\text{ m}$). The number of particles scattered at angle $\\theta$ obeys:
   $$N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta / 2)}$$

---

**2. Impact Parameter ($b$) & Trajectory Dependence:**
The **impact parameter ($b$)** is defined as the perpendicular distance of the initial velocity vector $\\vec{v}$ of the $\\alpha$-particle from the center of the target nucleus when it is far away. Rutherford derived from Coulomb mechanics:
$$b = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2 \\cot(\\theta / 2)}{K} = \\frac{Z e^2 \\cot(\\theta / 2)}{4\\pi\\varepsilon_0 \\left(\\frac{1}{2} m v^2\\right)} \\quad \\text{--- (Equation 1)}$$
- **Large $b$:** $\\cot(\\theta/2)$ is large $\\implies \\theta \\approx 0^\\circ$ (the $\\alpha$-particle passes far from the nucleus and goes nearly undeviated).
- **Zero Impact Parameter ($b = 0$, Head-On Collision):** $\\cot(\\theta/2) = 0 \\implies \\frac{\\theta}{2} = 90^\\circ \\implies \\theta = 180^\\circ$ (the $\\alpha$-particle rebounds back along its incident path).

---

**3. Derivation of Distance of Closest Approach ($r_0$):**
Consider an $\\alpha$-particle of mass $m$, charge $q_1 = +2e$, and initial kinetic energy $K = \\frac{1}{2} m v^2$ (when far from the nucleus, where electrostatic potential energy $U_i = 0$) moving **head-on ($b = 0$)** towards a heavy stationary target nucleus of atomic number $Z$ and charge $q_2 = +Ze$.
- As the $\\alpha$-particle approaches the nucleus, strong Coulomb repulsion slows it down, converting its kinetic energy into electrostatic potential energy.
- At a minimum distance $r_0$, called the **distance of closest approach**, the $\\alpha$-particle comes momentarily to rest ($v_f = 0, K_f = 0$) before reversing its direction by $180^\\circ$.
- At distance $r_0$, the electrostatic potential energy of the $(\\alpha,\\text{nucleus})$ system is:
  $$U_f = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r_0} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{(2e)(Ze)}{r_0} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{r_0}$$

By the **law of conservation of mechanical energy** ($K_i + U_i = K_f + U_f$):
$$K + 0 = 0 + \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{r_0}$$
Solving for $r_0$:
$$r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{4 Z e^2}{m v^2} \\quad \\text{--- (Equation 2)}$$
Because the $\\alpha$-particle turns back due to pure Coulomb repulsion without touching the nuclear surface, the actual nuclear radius $R_{\\text{nuc}}$ must be smaller than $r_0$ ($R_{\\text{nuc}} < r_0 \\sim 3 \\times 10^{-14}\\text{ m}$ for $5.5\\text{ MeV}$ $\\alpha$-particles on gold).
[/DERIVATION]

[RESULT]
$$b = \\frac{Z e^2 \\cot(\\theta/2)}{4\\pi\\varepsilon_0 K}, \\qquad r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{4 Z e^2}{m v^2}$$
[/RESULT]

[TIP]
**Why Gold ($Z = 79$) Was Chosen for the Foil:**
1. Gold is **highly malleable** and can be beaten into an ultra-thin foil ($\sim 10^{-7}\\text{ m}$, only a few hundred atoms thick) so that $\\alpha$-particles suffer only a **single scattering encounter**.
2. Gold has a **high atomic number ($Z = 79$)** and large nuclear mass ($A = 197$), producing a strong Coulomb field while remaining practically stationary during the collision.
[/TIP]`,
  },

  {
    id: 'xii-12-der-2',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    title: "12.2 Rutherford's Nuclear Model of Atom — Electron Orbits, Total Energy & Classical Instability Drawbacks",
    sourceBadge: 'CBSE Board / NCERT Core §12.2.2',
    content: `[STATEMENT]
Using Rutherford's planetary model of the hydrogen atom (an electron of charge $-e$ and mass $m$ revolving in a circular orbit of radius $r$ around a proton of charge $+e$), derive the expressions for:
1. Orbital kinetic energy $K = \\frac{e^2}{8\\pi\\varepsilon_0 r}$.
2. Electrostatic potential energy $U = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$.
3. Total mechanical energy $E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}$, proving that $K = -E$ and $U = 2E$.
Also explain the **two fundamental limitations** of Rutherford's model based on classical electromagnetic theory.
[/STATEMENT]

[DERIVATION]
**1. Dynamical Equilibrium of Circular Electron Orbit:**
In Rutherford's planetary model of the hydrogen atom ($Z = 1$), a negatively charged electron (mass $m$, charge $-e$) revolves with speed $v$ in a circular orbit of radius $r$ around a positively charged nucleus (charge $+e$).
The necessary centripetal force $\\frac{mv^2}{r}$ is provided by the electrostatic Coulomb attraction $F_e$:
$$\\frac{m v^2}{r} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{e^2}{r^2} \\implies m v^2 = \\frac{e^2}{4\\pi\\varepsilon_0 r} \\quad \\text{--- (Equation 1)}$$
Hence, the orbital radius $r$ is related to the electron's velocity $v$ by:
$$r = \\frac{e^2}{4\\pi\\varepsilon_0 m v^2}$$

---

**2. Kinetic, Potential, and Total Energy of the Revolving Electron:**
1. **Kinetic Energy ($K$):** Multiplying Equation (1) by $\\frac{1}{2}$:
   $$K = \\frac{1}{2} m v^2 = \\frac{e^2}{8\\pi\\varepsilon_0 r} \\quad \\text{--- (Equation 2)}$$
2. **Electrostatic Potential Energy ($U$):** Taking zero potential at infinity ($r \\to \\infty$), the potential energy of charges $+e$ and $-e$ separated by distance $r$ is:
   $$U = \\frac{1}{4\\pi\\varepsilon_0} \\frac{(+e)(-e)}{r} = -\\frac{e^2}{4\\pi\\varepsilon_0 r} \\quad \\text{--- (Equation 3)}$$
3. **Total Mechanical Energy ($E$):** Adding Equations (2) and (3):
   $$E = K + U = \\frac{e^2}{8\\pi\\varepsilon_0 r} - \\frac{e^2}{4\\pi\\varepsilon_0 r} = -\\frac{e^2}{8\\pi\\varepsilon_0 r} \\quad \\text{--- (Equation 4)}$$

Comparing Equations (2), (3), and (4) yields the universal virial relations for an inverse-square Coulomb orbit:
$$K = -E \\qquad \\text{and} \\qquad U = 2E = -2K$$
The **negative sign of the total energy $E$** signifies that the electron is **bound** to the nucleus inside an attractive potential well; external energy equal to $|E|$ must be supplied to ionise the atom.

---

**3. Two Fundamental Limitations (Drawbacks) of Rutherford's Model:**
1. **Failure to Explain Atomic Stability:** According to Maxwell's classical electromagnetic theory, any accelerated charged particle continuously radiates energy as electromagnetic waves. Since an electron in a circular orbit experiences continuous centripetal acceleration ($a_c = \\frac{v^2}{r}$), it must continuously lose energy. As $E$ becomes more negative, its orbital radius $r$ must shrink continuously, causing the electron to **spiral into the nucleus within $\\sim 10^{-8}\\text{ s}$**! Thus, Rutherford's atom is classically unstable.
2. **Failure to Explain Discrete Line Spectra:** As the electron spirals inward, its orbital angular frequency $\\omega = \\frac{v}{r}$ changes continuously. Therefore, the emitted radiation should have a **continuous spectrum** of all frequencies, contradicting the experimentally observed **sharp, discrete line spectra** of atoms.
[/DERIVATION]

[RESULT]
$$K = \\frac{e^2}{8\\pi\\varepsilon_0 r}, \\qquad U = -\\frac{e^2}{4\\pi\\varepsilon_0 r}, \\qquad E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}, \\qquad K = -E = -\\frac{U}{2}$$
[/RESULT]

[TIP]
**Common Conceptual Trap:** When an electron jumps to a **larger orbit** ($r$ increases), how do $K, U,$ and $v$ change?
- As $r$ increases, **speed $v$ decreases** and **kinetic energy $K = \\frac{e^2}{8\\pi\\varepsilon_0 r}$ decreases**, while **potential energy $U = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$ and total energy $E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}$ increase** (become *less negative* towards zero)!
[/TIP]`,
  },

  {
    id: 'xii-12-der-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    title: "12.3 Bohr's Three Postulates & Derivation of Bohr Radius ($r_n$) and Orbital Velocity ($v_n$) for Hydrogen-like Atoms",
    sourceBadge: 'CBSE Board / NCERT Core §12.4',
    content: `[STATEMENT]
State **Niels Bohr's three postulates** (1913) for the hydrogen atom. Combining Coulomb's law with Bohr's angular momentum quantisation condition, derive the expressions for:
1. The orbital velocity $v_n$ of an electron in the $n^{\\text{th}}$ stationary orbit:
   $$v_n = \\frac{Z e^2}{2\\varepsilon_0 n h} = \\left(\\frac{c}{137}\\right)\\frac{Z}{n} \\propto \\frac{Z}{n}$$
2. The radius $r_n$ of the $n^{\\text{th}}$ stationary orbit:
   $$r_n = \\frac{\\varepsilon_0 n^2 h^2}{\\pi m Z e^2} = a_0 \\frac{n^2}{Z} \\propto \\frac{n^2}{Z}$$
where $a_0 = 0.529\\,\\text{\\AA}$ is the **Bohr radius**.
[/STATEMENT]

[DIAGRAM:BOHR_ORBITS_QUANTISATION]

[DERIVATION]
**1. Bohr's Three Postulates (1913):**
To resolve the classical instability of Rutherford's model, Niels Bohr combined classical mechanics with Planck–Einstein quantum ideas in three postulates:
1. **Postulate I (Stationary Orbits):** An electron in an atom can revolve in certain stable, discrete circular orbits—called **stationary orbits**—without radiating electromagnetic energy, contrary to classical electromagnetic theory.
2. **Postulate II (Quantisation of Angular Momentum):** The electron revolves around the nucleus only in those orbits for which the magnitude of its orbital angular momentum $L$ is an integral multiple of $\\frac{h}{2\\pi}$ ($= \\hbar$):
   $$L = m v_n r_n = \\frac{n h}{2\\pi} \\qquad (n = 1, 2, 3, \\dots) \\quad \\text{--- (Equation 1)}$$
   where $n$ is called the **principal quantum number**.
3. **Postulate III (Frequency Condition for Radiative Transitions):** An electron emits or absorbs radiation only when it makes a transition (quantum jump) from one stationary orbit of initial energy $E_i$ to another stationary orbit of lower energy $E_f$ ($E_i > E_f$). The frequency $\\nu$ of the emitted photon is given by:
   $$h\\nu = E_i - E_f \\quad \\text{--- (Equation 2)}$$

---

**2. Derivation of Orbital Velocity ($v_n$):**
Consider a hydrogen-like single-electron ion (atomic number $Z$, nuclear charge $+Ze$, e.g., $\\text{H}$ has $Z=1$, $\\text{He}^+$ has $Z=2$, $\\text{Li}^{2+}$ has $Z=3$). For an electron in the $n^{\\text{th}}$ circular orbit of radius $r_n$ and speed $v_n$, the centripetal force is provided by Coulomb attraction:
$$\\frac{m v_n^2}{r_n} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2}{r_n^2} \\implies m v_n^2 r_n = \\frac{Z e^2}{4\\pi\\varepsilon_0} \\quad \\text{--- (Equation 3)}$$

Dividing Equation (3) by Bohr's quantisation condition $m v_n r_n = \\frac{n h}{2\\pi}$ (Equation 1) eliminates $m$ and $r_n$ in a single step:
$$\\frac{m v_n^2 r_n}{m v_n r_n} = \\frac{Z e^2 / (4\\pi\\varepsilon_0)}{n h / (2\\pi)}$$
$$v_n = \\frac{Z e^2}{2 \\varepsilon_0 n h} \\quad \\text{--- (Equation 4)}$$
For the ground state ($n = 1$) of hydrogen ($Z = 1$), substituting $e, \\varepsilon_0, h$ gives:
$$v_1 = \\frac{e^2}{2\\varepsilon_0 h} \\approx 2.188 \\times 10^6\\text{ m s}^{-1} \\approx \\frac{c}{137}$$
Hence, in general:
$$v_n = v_1 \\frac{Z}{n} = \\left(2.19 \\times 10^6\\text{ m s}^{-1}\\right)\\frac{Z}{n} \\implies v_n \\propto \\frac{Z}{n}$$

---

**3. Derivation of Bohr Orbit Radius ($r_n$):**
From Equation (1), $r_n = \\frac{n h}{2\\pi m v_n}$. Substituting $v_n$ from Equation (4):
$$r_n = \\frac{n h}{2\\pi m} \\left(\\frac{2 \\varepsilon_0 n h}{Z e^2}\\right) = \\frac{\\varepsilon_0 n^2 h^2}{\\pi m Z e^2} \\quad \\text{--- (Equation 5)}$$
For the innermost orbit ($n = 1$) of hydrogen ($Z = 1$), the radius is called the **Bohr radius ($a_0$)**:
$$a_0 = r_1 = \\frac{\\varepsilon_0 h^2}{\\pi m e^2} = 5.29 \\times 10^{-11}\\text{ m} = 0.529\\,\\text{\\AA}$$
Therefore, the radius of the $n^{\\text{th}}$ stationary orbit is:
$$r_n = a_0 \\frac{n^2}{Z} = \\left(0.529\\,\\text{\\AA}\\right)\\frac{n^2}{Z} \\implies r_n \\propto \\frac{n^2}{Z}$$
For hydrogen ($Z = 1$), the orbit radii are in the ratio $r_1 : r_2 : r_3 : r_4 = 1 : 4 : 9 : 16$.
[/DERIVATION]

[RESULT]
$$v_n = \\frac{Z e^2}{2\\varepsilon_0 n h} = \\left(2.19 \\times 10^6\\text{ m s}^{-1}\\right)\\frac{Z}{n}, \\qquad r_n = \\frac{\\varepsilon_0 n^2 h^2}{\\pi m Z e^2} = (0.529\\,\\text{\\AA})\\frac{n^2}{Z}$$
[/RESULT]

[TIP]
**Fine-Structure Constant ($\\alpha = \\frac{1}{137}$):** Notice that the ratio of the electron's speed in the first Bohr orbit of hydrogen to the speed of light in vacuum is a fundamental dimensionless constant of nature:
$$\\alpha = \\frac{v_1}{c} = \\frac{e^2}{2\\varepsilon_0 h c} \\approx \\frac{1}{137}$$
Because $v_1 \\approx 0.0073 c \\ll c$, the non-relativistic treatment of the hydrogen electron is highly accurate!
[/TIP]`,
  },

  {
    id: 'xii-12-der-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    title: '12.4 Total Energy of an Electron in the $n^{\\text{th}}$ Stationary Orbit ($E_n$) & Energy Level Diagram of Hydrogen',
    sourceBadge: 'CBSE Board / NCERT Core §12.4.1',
    content: `[STATEMENT]
Derive the expression for the **total energy ($E_n$)** of an electron in the $n^{\\text{th}}$ stationary orbit of a hydrogen-like atom:
$$E_n = -\\frac{m Z^2 e^4}{8 \\varepsilon_0^2 n^2 h^2} = -\\frac{13.6 Z^2}{n^2}\\text{ eV}$$
Compute the energies of the ground state ($n = 1$) and the first three excited states ($n = 2, 3, 4$) of hydrogen, and define **excitation energy**, **excitation potential**, **ionisation energy**, and **ionisation potential**.
[/STATEMENT]

[DIAGRAM:HYDROGEN_ENERGY_LEVELS_SERIES]

[DERIVATION]
**1. Derivation of Total Energy ($E_n$) in the $n^{\\text{th}}$ Orbit:**
For an electron revolving in a circular orbit of radius $r_n$ around a nucleus of charge $+Ze$, we established from Coulomb's law and virial theorem that:
- **Kinetic Energy ($K_n$):**
  $$K_n = \\frac{1}{2} m v_n^2 = \\frac{Z e^2}{8\\pi\\varepsilon_0 r_n}$$
- **Electrostatic Potential Energy ($U_n$):**
  $$U_n = -\\frac{Z e^2}{4\\pi\\varepsilon_0 r_n}$$
- **Total Mechanical Energy ($E_n = K_n + U_n$):**
  $$E_n = -\\frac{Z e^2}{8\\pi\\varepsilon_0 r_n} \\quad \\text{--- (Equation 1)}$$

Now substitute the Bohr radius expression $r_n = \\frac{\\varepsilon_0 n^2 h^2}{\\pi m Z e^2}$ into Equation (1):
$$E_n = -\\frac{Z e^2}{8\\pi\\varepsilon_0} \\left(\\frac{\\pi m Z e^2}{\\varepsilon_0 n^2 h^2}\\right)$$
$$E_n = -\\frac{m Z^2 e^4}{8 \\varepsilon_0^2 n^2 h^2} \\quad \\text{--- (Equation 2)}$$

---

**2. Numerical Evaluation in Joules and Electron-Volts ($\\text{eV}$):**
Substituting the SI constants ($m = 9.11 \\times 10^{-31}\\text{ kg}$, $e = 1.602 \\times 10^{-19}\\text{ C}$, $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$, $h = 6.626 \\times 10^{-34}\\text{ J s}$):
$$E_n = -\\frac{2.18 \\times 10^{-18} Z^2}{n^2}\\text{ J}$$
Dividing by $1.602 \\times 10^{-19}\\text{ J/eV}$:
$$E_n = -\\frac{13.6 Z^2}{n^2}\\text{ eV} \\quad \\text{--- (Equation 3)}$$

---

**3. Energy Levels of the Hydrogen Atom ($Z = 1$):**
For hydrogen ($Z = 1$), $E_n = -\\frac{13.6}{n^2}\\text{ eV}$:
- **Ground State ($n = 1$):** $E_1 = -\\frac{13.6}{1^2} = -13.60\\text{ eV}$ (lowest, most stable state).
- **First Excited State ($n = 2$):** $E_2 = -\\frac{13.6}{2^2} = -3.40\\text{ eV}$
- **Second Excited State ($n = 3$):** $E_3 = -\\frac{13.6}{3^2} = -1.51\\text{ eV}$
- **Third Excited State ($n = 4$):** $E_4 = -\\frac{13.6}{4^2} = -0.85\\text{ eV}$
- **Ionised State ($n \\to \\infty$):** $E_\\infty = 0.00\\text{ eV}$ (electron is free and at rest at infinity).

As $n$ increases, successive energy levels get **closer and closer together**, merging into a continuum as $n \\to \\infty$.

---

**4. Excitation Energy & Ionisation Energy:**
1. **Excitation Energy ($\\Delta E_{\\text{exc}}$):** The minimum energy required to jump an electron from its ground state ($n = 1$) to a higher excited state ($n > 1$):
   - **First Excitation Energy ($n = 1 \\to 2$):** $\\Delta E_{1\\to 2} = E_2 - E_1 = -3.40 - (-13.60) = +10.20\\text{ eV}$ (First excitation potential $= 10.20\\text{ V}$).
   - **Second Excitation Energy ($n = 1 \\to 3$):** $\\Delta E_{1\\to 3} = E_3 - E_1 = -1.51 - (-13.60) = +12.09\\text{ eV}$ (Second excitation potential $= 12.09\\text{ V}$).
2. **Ionisation Energy ($E_{\\text{ion}}$):** The minimum energy required to knock the electron completely out of the atom from its ground state ($n = 1$) to $n = \\infty$ ($E_\\infty = 0$):
   $$E_{\\text{ion}} = E_\\infty - E_1 = 0 - (-13.60\\text{ eV}) = +13.60\\text{ eV} \\quad (\\text{Ionisation potential } V_{\\text{ion}} = 13.60\\text{ V})$$
[/DERIVATION]

[RESULT]
$$E_n = -\\frac{m Z^2 e^4}{8 \\varepsilon_0^2 n^2 h^2} = -\\frac{2.18 \\times 10^{-18} Z^2}{n^2}\\text{ J} = -\\frac{13.6 Z^2}{n^2}\\text{ eV}$$
$$K_n = -E_n = +\\frac{13.6 Z^2}{n^2}\\text{ eV}, \\qquad U_n = 2 E_n = -\\frac{27.2 Z^2}{n^2}\\text{ eV}$$
[/RESULT]

[TIP]
**Caution on "Nth Excited State" Terminology:**
- **First excited state** means $n = 2$ (NOT $n = 1$!).
- **Second excited state** means $n = 3$.
- In general, the **$k^{\\text{th}}$ excited state** corresponds to principal quantum number **$n = k + 1$**.
[/TIP]`,
  },

  {
    id: 'xii-12-der-5',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    title: '12.5 Origin of Spectral Series of Hydrogen Atom & Rydberg Formula',
    sourceBadge: 'CBSE Board / NCERT Core §12.5',
    content: `[STATEMENT]
Using Bohr's third postulate ($h\\nu = E_i - E_f$) and the quantised energy expression $E_n = -\\frac{m Z^2 e^4}{8\\varepsilon_0^2 n^2 h^2}$, derive the **Rydberg formula** for the wave number $\\bar{\\nu} = \\frac{1}{\\lambda}$ of emitted spectral lines:
$$\\bar{\\nu} = \\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\qquad R = \\frac{m e^4}{8\\varepsilon_0^2 c h^3} = 1.097 \\times 10^7\\text{ m}^{-1}$$
Tabulate the five spectral series of the hydrogen atom (**Lyman, Balmer, Paschen, Brackett, and Pfund**) along with their electromagnetic regions, longest wavelength ($\\lambda_{\\text{max}}$), and shortest wavelength ($\\lambda_{\\text{min}}$, series limit).
[/STATEMENT]

[DERIVATION]
**1. Derivation of the Rydberg Formula & Rydberg Constant ($R$):**
Suppose an electron in a hydrogen-like atom makes a downward radiative transition from a higher initial energy state $n_i$ to a lower final energy state $n_f$ ($n_i > n_f$). By Bohr's frequency condition:
$$h\\nu = \\frac{hc}{\\lambda} = E_{n_i} - E_{n_f}$$
Substituting $E_n = -\\frac{m Z^2 e^4}{8\\varepsilon_0^2 n^2 h^2}$:
$$\\frac{hc}{\\lambda} = -\\frac{m Z^2 e^4}{8\\varepsilon_0^2 n_i^2 h^2} - \\left(-\\frac{m Z^2 e^4}{8\\varepsilon_0^2 n_f^2 h^2}\\right) = \\frac{m Z^2 e^4}{8\\varepsilon_0^2 h^2}\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$$

Dividing both sides by $hc$ yields the **wave number** $\\bar{\\nu} = \\frac{1}{\\lambda}$ (number of waves per unit length):
$$\\bar{\\nu} = \\frac{1}{\\lambda} = \\left(\\frac{m e^4}{8 \\varepsilon_0^2 c h^3}\\right) Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) = R Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) \\quad \\text{--- (Equation 1)}$$
where $R$ is the theoretical **Rydberg constant**:
$$R = \\frac{m e^4}{8 \\varepsilon_0^2 c h^3} = 1.097 \\times 10^7\\text{ m}^{-1} \\quad \\left(\\text{with } \\frac{1}{R} \\approx 91.16\\text{ nm} = 911.6\\,\\text{\\AA}\\right)$$
*(This remarkable agreement between Bohr's theoretical value of $R$ from fundamental constants $m, e, \\varepsilon_0, c, h$ and Balmer's empirical spectroscopic value was the crowning triumph of Bohr's model).*

---

**2. The Five Spectral Series of Hydrogen ($Z = 1$):**
Each spectral series corresponds to transitions from higher states $n_i = n_f + 1, n_f + 2, \\dots, \\infty$ terminating on a specific lower state $n_f$:
- **Longest Wavelength ($\\lambda_{\\text{max}}$, First Line / $\\alpha$-line):** Minimum energy jump, which occurs from the immediately adjacent level **$n_i = n_f + 1 \\to n_f$**.
- **Shortest Wavelength ($\\lambda_{\\text{min}}$, Series Limit):** Maximum energy jump, which occurs from **$n_i = \\infty \\to n_f$**, giving $\\lambda_{\\text{min}} = \\frac{n_f^2}{R}$.

| Spectral Series | Final State ($n_f$) | Initial States ($n_i$) | EM Spectrum Region | First Line ($\\lambda_{\\text{max}}, n_i = n_f+1$) | Series Limit ($\\lambda_{\\text{min}}, n_i = \\infty$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Lyman Series** | $n_f = 1$ | $2, 3, 4, \\dots$ | **Ultraviolet (UV)** | $\\frac{4}{3R} = 121.5\\text{ nm}$ | $\\frac{1}{R} = 91.2\\text{ nm}$ |
| **2. Balmer Series** | $n_f = 2$ | $3, 4, 5, \\dots$ | **Visible ( & near UV)** | $\\frac{36}{5R} = 656.3\\text{ nm}$ ($H_\\alpha$) | $\\frac{4}{R} = 364.6\\text{ nm}$ |
| **3. Paschen Series** | $n_f = 3$ | $4, 5, 6, \\dots$ | **Near Infrared (IR)** | $\\frac{144}{7R} = 1875\\text{ nm}$ | $\\frac{9}{R} = 820.4\\text{ nm}$ |
| **4. Brackett Series** | $n_f = 4$ | $5, 6, 7, \\dots$ | **Middle Infrared (IR)** | $\\frac{400}{9R} = 4051\\text{ nm}$ | $\\frac{16}{R} = 1458\\text{ nm}$ |
| **5. Pfund Series** | $n_f = 5$ | $6, 7, 8, \\dots$ | **Far Infrared (IR)** | $\\frac{900}{11R} = 7458\\text{ nm}$ | $\\frac{25}{R} = 2279\\text{ nm}$ |
[/DERIVATION]

[RESULT]
$$\\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\qquad R = \\frac{m e^4}{8\\varepsilon_0^2 c h^3} = 1.097 \\times 10^7\\text{ m}^{-1}$$
$$\\text{Total Emission Lines from State } n: \\quad N_{\\text{lines}} = \\frac{n(n - 1)}{2}$$
[/RESULT]

[TIP]
**Absorption Spectrum vs. Emission Spectrum at Room Temperature:**
At room temperature ($T \\approx 300\\text{ K}$, thermal energy $k_B T \\approx 0.026\\text{ eV} \\ll 10.2\\text{ eV}$), virtually all hydrogen atoms reside in the **ground state ($n = 1$)**. Therefore, while an *emission* spectrum shows all five series ($n_i \\to n_f$), the **absorption spectrum of hydrogen gas at room temperature contains ONLY the Lyman series** ($n = 1 \\to n_i$)!
[/TIP]`,
  },

  {
    id: 'xii-12-der-6',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'derivations',
    title: "12.6 de Broglie's Explanation of Bohr's Second Postulate of Quantisation",
    sourceBadge: 'CBSE Board / NCERT Core §12.6',
    content: `[STATEMENT]
Explain how **Louis de Broglie's hypothesis of matter waves** (1924) provides a natural physical justification for **Bohr's second postulate** of angular momentum quantisation ($L = m v_n r_n = \\frac{n h}{2\\pi}$). Also summarize the key limitations of Bohr's model.
[/STATEMENT]

[DERIVATION]
**1. Why Did Bohr's Second Postulate Need Explanation?**
When Niels Bohr proposed in 1913 that the angular momentum of an orbiting electron can take only discrete integral multiples of $\\frac{h}{2\\pi}$ ($L = m v_n r_n = \\frac{nh}{2\\pi}$), the rule appeared completely arbitrary without an underlying physical cause.

---

**2. de Broglie's Standing Matter-Wave Condition (1924):**
In 1924, Louis de Broglie proposed that a revolving electron in a circular orbit of radius $r_n$ must be viewed not merely as a point particle, but as a **standing (stationary) matter wave** wrapped around the circular circumference of the orbit, analogous to standing waves on a plucked circular string:
- For a stationary wave to persist around a closed circular path of radius $r_n$ without cancelling itself out by destructive interference on successive turns, the **total circumference $2\\pi r_n$ of the allowed orbit must contain an integral number ($n$) of de Broglie wavelengths ($\\lambda$)**:
  $$2\\pi r_n = n \\lambda \\qquad (n = 1, 2, 3, \\dots) \\quad \\text{--- (Equation 1)}$$
  *(If $2\\pi r \\neq n\\lambda$, the wave interferes destructively with itself after multiple revolutions and its amplitude rapidly dies out to zero).*

---

**3. Recovery of Bohr's Quantisation Law:**
According to de Broglie's formula, the wavelength $\\lambda$ of an electron of mass $m$ moving with orbital speed $v_n$ is:
$$\\lambda = \\frac{h}{p_n} = \\frac{h}{m v_n} \\quad \\text{--- (Equation 2)}$$
Substituting Equation (2) into the standing-wave condition (Equation 1):
$$2\\pi r_n = n \\left(\\frac{h}{m v_n}\\right)$$
Rearranging the terms gives:
$$L = m v_n r_n = \\frac{n h}{2\\pi} \\qquad (n = 1, 2, 3, \\dots) \\quad \\text{--- (Equation 3)}$$
which is **precisely Bohr's second postulate of quantisation of angular momentum**! Thus, discrete electron orbits and quantised energy states are direct consequences of the **wave nature of the electron**.

---

**4. Limitations of Bohr's Model of the Atom:**
1. **Applicable Only to One-Electron Systems:** Bohr's model works only for hydrogenic (single-electron) atoms/ions ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}$). It fails for neutral helium ($Z = 2$) or any multi-electron atom because it neglects **electron–electron Coulomb repulsion**.
2. **Unable to Explain Relative Intensities of Spectral Lines:** While Bohr's formula predicts the frequencies of spectral lines, it cannot predict why certain transitions are bright (high probability) and others are faint or forbidden.
3. **Unable to Explain Fine Structure & Zeeman/Stark Splitting:** High-resolution spectroscopy reveals that individual Balmer lines are actually closely spaced doublets (**fine structure**), and split further in magnetic fields (**Zeeman effect**) or electric fields (**Stark effect**), which requires full quantum mechanics (Schrödinger equation + electron spin).
[/DERIVATION]

[RESULT]
$$2\\pi r_n = n \\lambda \\quad \\text{and} \\quad \\lambda = \\frac{h}{m v_n} \\implies L = m v_n r_n = \\frac{n h}{2\\pi}$$
[/RESULT]

[TIP]
**Number of Nodal Points in a Standing Bohr Orbit:** A standing wave of quantum number $n$ ($2\\pi r_n = n\\lambda$) has **$n$ full wavelengths** (and therefore $2n$ nodes and $2n$ antinodes) around the circumference of the $n^{\\text{th}}$ Bohr orbit.
[/TIP]`,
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
