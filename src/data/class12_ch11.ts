import { PhysicsEntry, PrebuiltDiagram } from './types';
import { renderCh11DiagramHtml } from '../components/Ch11DualNatureDiagrams';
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

export const CLASS12_CH11_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1mDualNatureCh11Notes?usp=sharing';

/** Samples a clean transverse sine wave along segment (x1,y1)->(x2,y2) for UV photon rays. */
function samplePhotonWave(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  amp = 3.2,
  cycles = 3.5,
  samples = 36
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const envelope = t > 0.85 ? (1 - t) / 0.15 : 1;
    const w = Math.sin(t * cycles * 2 * Math.PI) * amp * envelope;
    const px = x1 + dx * t + nx * w;
    const py = y1 + dy * t + ny * w;
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(' ');
}

/** Samples a Gaussian-modulated de Broglie matter wave packet along +x. */
function sampleMatterPacket(x0: number, x1: number, y0: number, amp = 32, waves = 6.5, samples = 120): string {
  const span = x1 - x0;
  const xc = x0 + span * 0.5;
  const sigma = span * 0.27;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = x0 + span * t;
    const env = Math.exp(-Math.pow((x - xc) / sigma, 2));
    const y = y0 - amp * env * Math.sin(t * waves * 2 * Math.PI);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

/** Samples a closed radial de Broglie standing wave r(theta) = R + amp*sin(n*theta). */
function sampleOrbitStandingWave(cx: number, cy: number, r: number, amp = 12.5, n = 4, samples = 180): string {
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

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 11 (DUAL NATURE OF RADIATION & MATTER)
   ========================================================================== */
export const CLASS12_CH11_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  PHOTOELECTRIC_FOUR_GRAPHS: {
    caption:
      'Lenard–Millikan photoelectric setup & four experimental laws: (a) Evacuated quartz tube with UV photons striking emitter C, collector A, commutator, potential divider, voltmeter V and microammeter μA; (b) Photocurrent iₚ ∝ Intensity I; (c) Saturation current rises with I at constant −V₀; (d) Stopping potentials −V₀₃, −V₀₂, −V₀₁ grow with frequency ν; (e) Linear V₀–ν plot with slope h/e and threshold ν₀.',
    svg: sciSvg(
      'c12-ch11-photoelectric',
      `
      <!-- ==================== (a) LENARD-MILLIKAN EXPERIMENTAL APPARATUS ==================== -->
      ${sciPanel(18, 16, 400, 184, '(a) Photoelectric Effect Apparatus (Lenard & Millikan)', { accent: SCI_PALETTE.ink })}

      <!-- Evacuated Glass / Quartz Tube & Quartz Window W -->
      <rect x="116" y="60" width="204" height="50" rx="25" fill="url(#c12-ch11-photoelectric-grad-gauss)" stroke="${SCI_PALETTE.blue}" stroke-width="1.8"/>
      <!-- Protruding Quartz Window Opening -->
      <path d="M 184 60 L 176 49 L 200 49 L 194 60" fill="#f0f9ff" stroke="${SCI_PALETTE.violet}" stroke-width="1.6"/>
      <line x1="176" y1="49" x2="200" y2="49" stroke="${SCI_PALETTE.violet}" stroke-width="2.2"/>
      <text x="206" y="56" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.violet}" text-anchor="start">Quartz Window W</text>

      <!-- Incoming UV Wavy Photons (hv) -->
      <path d="${samplePhotonWave(148, 50, 162, 74, 2.5, 2.5)}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-rose)"/>
      <path d="${samplePhotonWave(166, 48, 168, 84, 2.5, 2.5)}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-rose)"/>
      <text x="108" y="56" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">UV (hν)</text>

      <!-- Photosensitive Concave Emitter C (left) & Collector Plate A (right) -->
      <path d="M 152 69 Q 161 85 152 101" fill="none" stroke="${SCI_PALETTE.blueDark}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="286" y1="71" x2="286" y2="99" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="3.2" stroke-linecap="round"/>
      <text x="142" y="81" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">C</text>
      <text x="295" y="81" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="start">A</text>

      <!-- Ejected Photoelectrons -->
      <circle cx="192" cy="84" r="3" fill="${SCI_PALETTE.blue}"/>
      <line x1="197" y1="84" x2="226" y2="84" stroke="${SCI_PALETTE.blue}" stroke-width="1.4" marker-end="url(#c12-ch11-photoelectric-arr-blue)"/>
      <circle cx="242" cy="94" r="3" fill="${SCI_PALETTE.blue}"/>
      <line x1="247" y1="94" x2="274" y2="94" stroke="${SCI_PALETTE.blue}" stroke-width="1.4" marker-end="url(#c12-ch11-photoelectric-arr-blue)"/>
      <text x="234" y="77" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">e⁻</text>

      <!-- Upper Side Wires + Microammeter (uA) + Voltmeter (V) -->
      <polyline points="154,85 48,85 48,144 74,144" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <polyline points="286,85 386,85 386,144 334,144" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>

      <!-- Microammeter uA -->
      <circle cx="352" cy="85" r="11" fill="#ffffff" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.7"/>
      <text x="352" y="89" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">μA</text>

      <!-- Voltmeter V in parallel across C and A -->
      <polyline points="104,85 104,121 196,121" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.3"/>
      <polyline points="222,121 334,121 334,85" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.3"/>
      <circle cx="209" cy="121" r="10.5" fill="#ffffff" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.6"/>
      <text x="209" y="125" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V</text>

      <!-- Reversing Commutator Box & Potential Divider Rheostat + Battery -->
      <rect x="74" y="135" width="46" height="20" rx="4" fill="#fffbeb" stroke="${SCI_PALETTE.amberDark}" stroke-width="1.4"/>
      <line x1="78" y1="139" x2="116" y2="151" stroke="${SCI_PALETTE.amberDark}" stroke-width="1.2" stroke-dasharray="2,2"/>
      <line x1="78" y1="151" x2="116" y2="139" stroke="${SCI_PALETTE.amberDark}" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="97" y="167" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Commutator</text>

      <!-- Potential Divider Rheostat & DC Battery -->
      <line x1="120" y1="144" x2="210" y2="144" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      ${sciResistorPath(210, 144, 334, 144, { bodyLen: 76, peaks: 6, amp: 5.5, stroke: SCI_PALETTE.ink, strokeWidth: 1.7 })}
      <!-- Variable Divider Slider Tap -->
      <line x1="272" y1="121" x2="272" y2="136" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" marker-end="url(#c12-ch11-photoelectric-arr-rose)"/>
      <polyline points="200,144 200,178 232,178" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      ${sciBatteryCell(240, 178, { posOnLeft: true, height: 22, gap: 8 })}
      <polyline points="248,178 344,178 344,144" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="296" y="191" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Potential Divider</text>

      <!-- ==================== (b) PHOTOCURRENT vs INTENSITY ==================== -->
      ${sciPanel(428, 16, 194, 184, '(b) iₚ vs. Intensity I', { accent: SCI_PALETTE.blueDark })}
      ${sciGrid(464, 58, 602, 168, 3, 3)}
      <line x1="464" y1="168" x2="606" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="1.7" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <line x1="464" y1="168" x2="464" y2="54" stroke="${SCI_PALETTE.ink}" stroke-width="1.7" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <line x1="464" y1="168" x2="588" y2="66" stroke="${SCI_PALETTE.blue}" stroke-width="2.5"/>
      ${sciPill(538, 92, 'i<tspan baseline-shift="sub" font-size="75%">p</tspan> ∝ Intensity I', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 92, h: 20, fontSize: 11.5, fontFamily: SCI_FONT_SERIF })}
      <text x="456" y="64" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">i<tspan baseline-shift="sub" font-size="75%">p</tspan></text>
      <text x="534" y="186" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Intensity of Light (I)</text>

      <!-- ==================== (c) EFFECT OF INTENSITY (V) ==================== -->
      ${sciPanel(18, 210, 194, 174, '(c) Intensity: I₃ > I₂ > I₁', { accent: SCI_PALETTE.emeraldDark })}
      ${sciGrid(32, 250, 200, 344, 4, 3)}
      <line x1="28" y1="344" x2="204" y2="344" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <line x1="112" y1="354" x2="112" y2="248" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <path d="M 60 344 C 84 342, 102 316, 134 316 L 194 316" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2"/>
      <path d="M 60 344 C 84 338, 102 294, 136 294 L 194 294" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <path d="M 60 344 C 84 334, 102 272, 138 272 L 194 272" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      ${sciDot(60, 344, SCI_PALETTE.rose, 3)}
      <text x="60" y="361" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−V<tspan baseline-shift="sub" font-size="75%">0</tspan></text>
      <text x="196" y="275" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.roseDark}">I<tspan baseline-shift="sub" font-size="75%">3</tspan></text>
      <text x="196" y="297" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.blueDark}">I<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="196" y="319" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">I<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="158" y="361" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Potential V →</text>

      <!-- ==================== (d) EFFECT OF FREQUENCY (nu) ==================== -->
      ${sciPanel(222, 210, 196, 174, '(d) Frequency: ν₃ > ν₂ > ν₁', { accent: SCI_PALETTE.roseDark })}
      ${sciGrid(236, 250, 406, 344, 4, 3)}
      <line x1="232" y1="344" x2="410" y2="344" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <line x1="336" y1="354" x2="336" y2="248" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <path d="M 248 344 C 274 340, 314 282, 360 282 L 402 282" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <path d="M 276 344 C 296 340, 322 282, 360 282 L 402 282" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <path d="M 304 344 C 318 340, 330 282, 360 282 L 402 282" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2"/>
      <text x="247" y="361" font-family="${SCI_FONT_SERIF}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−V<tspan baseline-shift="sub" font-size="75%">03</tspan></text>
      <text x="276" y="361" font-family="${SCI_FONT_SERIF}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">−V<tspan baseline-shift="sub" font-size="75%">02</tspan></text>
      <text x="306" y="361" font-family="${SCI_FONT_SERIF}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">−V<tspan baseline-shift="sub" font-size="75%">01</tspan></text>
      <text x="266" y="304" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.roseDark}">ν<tspan baseline-shift="sub" font-size="75%">3</tspan></text>
      <text x="292" y="311" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.blueDark}">ν<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="317" y="318" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">ν<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="372" y="272" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Same i<tspan baseline-shift="sub" font-size="75%">sat</tspan></text>

      <!-- ==================== (e) STOPPING POTENTIAL V0 vs nu ==================== -->
      ${sciPanel(428, 210, 194, 174, '(e) Stopping Potential V₀ vs. ν', { accent: SCI_PALETTE.violet })}
      ${sciGrid(454, 250, 608, 340, 3, 3)}
      <line x1="448" y1="340" x2="612" y2="340" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <line x1="464" y1="352" x2="464" y2="248" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch11-photoelectric-arr-slate)"/>
      <line x1="464" y1="358" x2="496" y2="340" stroke="${SCI_PALETTE.blue}" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="496" y1="340" x2="578" y2="262" stroke="${SCI_PALETTE.blue}" stroke-width="2.2"/>
      <line x1="532" y1="340" x2="604" y2="271" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2"/>
      ${sciDot(496, 340, SCI_PALETTE.blue, 2.8)}
      ${sciDot(532, 340, SCI_PALETTE.emerald, 2.8)}
      <text x="496" y="356" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">ν<tspan baseline-shift="sub" font-size="75%">01</tspan></text>
      <text x="532" y="356" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">ν<tspan baseline-shift="sub" font-size="75%">02</tspan></text>
      <text x="588" y="356" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">ν →</text>
      <text x="524" y="274" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Slope = h/e</text>
      <text x="588" y="308" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Metal B</text>
    `,
      640,
      394
    ),
  },

  EINSTEIN_MILLIKAN_SLOPE_GRAPH: {
    caption:
      "Einstein's photoelectric equation: (a) Maximum kinetic energy K_max = hν − φ₀ showing threshold frequency ν₀ and y-intercept −φ₀; (b) Stopping potential V₀ = (h/e)ν − φ₀/e for two metals showing universal parallel slope tanθ = h/e.",
    svg: sciSvg(
      'c12-ch11-einstein',
      `
      <!-- ==================== (a) K_max vs FREQUENCY ==================== -->
      ${sciPanel(22, 22, 290, 316, '(a) K<tspan baseline-shift="sub" font-size="75%">max</tspan> vs. Frequency ν', { accent: SCI_PALETTE.blueDark })}
      ${sciGrid(78, 72, 292, 268, 4, 4)}

      <!-- Axes with y=214 as K_max = 0 -->
      <line x1="62" y1="214" x2="298" y2="214" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch11-einstein-arr-slate)"/>
      <line x1="78" y1="286" x2="78" y2="66" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch11-einstein-arr-slate)"/>
      <text x="296" y="205" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">ν →</text>
      <text x="86" y="76" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">K<tspan baseline-shift="sub" font-size="75%">max</tspan></text>
      <text x="70" y="227" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="end">0</text>

      <!-- Extrapolated line: (-phi_0 at x=78, y=274), threshold (nu_0 at x=150, y=214), top (282, 104) -->
      <line x1="78" y1="274" x2="150" y2="214" stroke="${SCI_PALETTE.blue}" stroke-width="1.8" stroke-dasharray="4,3"/>
      <line x1="150" y1="214" x2="282" y2="104" stroke="${SCI_PALETTE.blue}" stroke-width="2.8"/>
      ${sciDot(78, 274, SCI_PALETTE.rose, 3.8)}
      ${sciDot(150, 214, SCI_PALETTE.blue, 4)}
      <text x="70" y="278" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">−φ<tspan baseline-shift="sub" font-size="75%">0</tspan></text>
      <text x="150" y="232" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">ν<tspan baseline-shift="sub" font-size="75%">0</tspan></text>

      <!-- Slope Triangle -->
      <line x1="192" y1="179" x2="252" y2="179" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="252" y1="179" x2="252" y2="129" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="222" y="194" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Δν</text>
      <text x="260" y="158" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">ΔK<tspan baseline-shift="sub" font-size="75%">max</tspan></text>
      ${sciPill(168, 312, 'K<tspan baseline-shift="sub" font-size="75%">max</tspan> = hν − φ<tspan baseline-shift="sub" font-size="75%">0</tspan>  (Slope = h)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 196, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) STOPPING POTENTIAL V0 vs nu ==================== -->
      ${sciPanel(328, 22, 290, 316, '(b) Stopping Potential V₀ vs. ν', { accent: SCI_PALETTE.emeraldDark })}
      ${sciGrid(384, 72, 598, 268, 4, 4)}

      <line x1="368" y1="208" x2="604" y2="208" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch11-einstein-arr-slate)"/>
      <line x1="384" y1="288" x2="384" y2="66" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch11-einstein-arr-slate)"/>
      <text x="602" y="200" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">ν →</text>
      <text x="392" y="76" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">V<tspan baseline-shift="sub" font-size="75%">0</tspan></text>

      <!-- Metal A (Cs): (384, 264) -> (446, 208) -> (572, 94) -->
      <line x1="384" y1="264" x2="446" y2="208" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" stroke-dasharray="4,3"/>
      <line x1="446" y1="208" x2="572" y2="94" stroke="${SCI_PALETTE.blue}" stroke-width="2.6"/>
      ${sciDot(384, 264, SCI_PALETTE.rose, 3.6)}
      ${sciDot(446, 208, SCI_PALETTE.blue, 3.8)}

      <!-- Metal B (Na): (438, 264) -> (500, 208) -> (600, 118) -->
      <line x1="438" y1="264" x2="500" y2="208" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="500" y1="208" x2="600" y2="118" stroke="${SCI_PALETTE.emerald}" stroke-width="2.5"/>
      ${sciDot(500, 208, SCI_PALETTE.emerald, 3.8)}

      <text x="378" y="268" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">−φ<tspan baseline-shift="sub" font-size="75%">01</tspan>/e</text>
      <text x="446" y="226" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">ν<tspan baseline-shift="sub" font-size="75%">01</tspan></text>
      <text x="500" y="226" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">ν<tspan baseline-shift="sub" font-size="75%">02</tspan></text>

      <text x="492" y="106" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Metal 1 (Cs)</text>
      <text x="566" y="182" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Metal 2 (Na)</text>

      <!-- Parallel slope callout -->
      ${sciPill(474, 312, 'Parallel Slope = tanθ = h / e', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 196, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  DE_BROGLIE_MATTER_WAVE: {
    caption:
      'Wave-particle duality of matter: (a) Electron accelerated through potential difference V acquires momentum p = √(2meV) and de Broglie wavelength λ = h/√(2meV) = 1.227/√V nm; (b) Standing matter wave 2πr = nλ in stationary Bohr orbit (n = 4).',
    svg: sciSvg(
      'c12-ch11-debroglie',
      `
      <!-- ==================== (a) ACCELERATED ELECTRON WAVE PACKET ==================== -->
      ${sciPanel(22, 24, 336, 312, '(a) Accelerated Electron Matter Wave (λ = h / p)', { accent: SCI_PALETTE.blueDark })}

      <!-- Cathode (-) and Slotted Anode (+) Plates -->
      <line x1="60" y1="86" x2="60" y2="212" stroke="${SCI_PALETTE.rose}" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="142" y1="86" x2="142" y2="136" stroke="${SCI_PALETTE.emerald}" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="142" y1="162" x2="142" y2="212" stroke="${SCI_PALETTE.emerald}" stroke-width="3.6" stroke-linecap="round"/>
      <text x="60" y="76" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">− (Cathode)</text>
      <text x="142" y="76" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+ (Anode)</text>

      <!-- Accelerating Potential V -->
      <polyline points="60,212 60,248 94,248" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      ${sciBatteryCell(101, 248, { posOnLeft: false, height: 28, gap: 9 })}
      <polyline points="108,248 142,248 142,212" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <text x="101" y="276" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">K = eV</text>

      <!-- Electron Beam -->
      <circle cx="78" cy="149" r="6.5" fill="${SCI_PALETTE.blue}"/>
      <text x="78" y="152.5" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="#ffffff" text-anchor="middle">e⁻</text>
      <line x1="89" y1="149" x2="134" y2="149" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch11-debroglie-arr-blue)"/>
      <text x="110" y="138" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v⃗</text>

      <!-- Modulated Matter Wave Packet -->
      <line x1="146" y1="149" x2="342" y2="149" stroke="${SCI_PALETTE.grid}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <path d="${sampleMatterPacket(152, 336, 149, 38, 6.2)}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.4"/>
      <line x1="336" y1="149" x2="346" y2="149" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch11-debroglie-arr-blue)"/>

      <!-- Wavelength lambda bracket -->
      <line x1="226" y1="98" x2="256" y2="98" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/>
      <line x1="226" y1="93" x2="226" y2="103" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/>
      <line x1="256" y1="93" x2="256" y2="103" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/>
      <text x="241" y="88" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">λ = h / p</text>

      ${sciPill(242, 266, 'λ = 1.227 / √V  nm', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 138, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      <text x="190" y="314" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">λ = h / √(2m e V)</text>

      <!-- ==================== (b) STANDING MATTER WAVE IN BOHR ORBIT ==================== -->
      ${sciPanel(370, 24, 248, 312, '(b) Standing Wave (2πr = nλ)', { accent: SCI_PALETTE.emeraldDark })}

      <!-- Nucleus + Dashed Orbit Circle (r = 66 around (494, 168)) -->
      <circle cx="494" cy="168" r="6" fill="${SCI_PALETTE.rose}"/>
      <text x="494" y="187" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">+Ze</text>
      <circle cx="494" cy="168" r="66" fill="none" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,4"/>

      <!-- Smooth Exact n = 4 Standing Wave -->
      <path d="${sampleOrbitStandingWave(494, 168, 66, 13, 4)}" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4"/>

      ${sciPill(494, 290, 'n = 4  ⇒  2πr = nλ', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 150, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      <text x="494" y="319" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">L = mvr = n h / (2π)</text>
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 11 ENTRIES (5 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH11_ENTRIES: PhysicsEntry[] = [
  /* ========================================================================
     1. CHAPTER NOTES (Exact Rationalized NCERT 2026–27 Outline — Phase 1/4)
        Strictly excludes the deleted Davisson–Germer Experiment.
     ======================================================================== */
  {
    id: 'xii-11-not-1',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT OVERVIEW',
    title: '11.1 Introduction (Discovery of the Electron)',
    sourceBadge: 'NCERT §11.1',
    pyqTag: 'Role-Model Edition • Phase 1 of 4',
    content: `<div id="ch11-intro" class="scroll-mt-32 c11-notes-lines">
<p>Studies of electric discharge through low-pressure gases revealed cathode rays and led to the discovery of the <strong>electron</strong>—the universal negatively charged constituent of all atoms.</p>
<p><strong>Cathode Rays &amp; J. J. Thomson (1897):</strong> Measured the specific charge ($e/m$) of fast cathode-ray electrons moving at $0.1c$ to $0.2c$, proving $e/m$ is independent of cathode material or gas:</p>

$$e/m = 1.76 \\times 10^{11}\\text{ C kg}^{-1}$$

<p><strong>Millikan's Oil-Drop Experiment (1913):</strong> Proved electric charge is <strong>quantised</strong> in integral multiples of the elementary charge $e = 1.602 \\times 10^{-19}\\text{ C}$, yielding electron mass $m_e = 9.11 \\times 10^{-31}\\text{ kg}$.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Chapter Roadmap &bull; Latest Rationalized NCERT (2026–27)</div>
<p><strong>§11.1–11.4 (Rebuilt):</strong> Electron discovery, work function, photoelectric observations &amp; the four experimental laws. &nbsp;&bull;&nbsp; <strong>§11.5–11.8:</strong> Wave theory failure, Einstein's equation, photon model &amp; de Broglie matter waves (Davisson–Germer excluded).</p>
</div>`,
  },

  {
    id: 'xii-11-not-2',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '11.2 Electron Emission & Work Function',
    sourceBadge: 'NCERT §11.2',
    pyqTag: 'Work Function • eV • NCERT Table 11.1',
    content: `<div id="ch11-emission" class="scroll-mt-32 c11-notes-lines">
<p><strong>Why Free Electrons Stay Trapped:</strong> Conduction electrons move freely inside a metal lattice, but pulling one outside leaves a positive surface charge that attracts it back—creating a <strong>surface energy barrier</strong>.</p>
<p><strong>Work Function ($\\phi_0$):</strong> The <strong>minimum energy</strong> needed by an electron to just escape from a metal surface; depends on the <strong>nature of the metal</strong> and the <strong>condition of its surface</strong>.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.1)">(11.1)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: joule (J) or eV &middot; Dimensions of $\\phi_0$: $[M L^2 T^{-2}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$1\\text{ eV}$</dt><dd class="flux-where-desc">Kinetic energy gained by an electron accelerated through $1\\text{ V}$ <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\phi_0$</dt><dd class="flux-where-desc">Work function of the metal surface, usually quoted in eV <span class="flux-where-unit">(eV or J)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>Work Functions of Selected Metals (NCERT Table 11.1 Excerpt)</h3>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Metal</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Work Function $\\phi_0$ (eV)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key NCERT Note</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Caesium (Cs)</td><td class="px-3 py-2 font-mono">$2.14$</td><td class="px-3 py-2"><strong>Lowest</strong> — ideal for visible-light photocells</td></tr>
<tr><td class="px-3 py-2 font-semibold">Potassium (K)</td><td class="px-3 py-2 font-mono">$2.30$</td><td class="px-3 py-2">Alkali metal — responds to visible light</td></tr>
<tr><td class="px-3 py-2 font-semibold">Sodium (Na)</td><td class="px-3 py-2 font-mono">$2.75$</td><td class="px-3 py-2">Alkali metal — responds to blue/violet &amp; UV</td></tr>
<tr><td class="px-3 py-2 font-semibold">Copper (Cu)</td><td class="px-3 py-2 font-mono">$4.65$</td><td class="px-3 py-2">Requires ultraviolet (UV) radiation</td></tr>
<tr><td class="px-3 py-2 font-semibold">Platinum (Pt)</td><td class="px-3 py-2 font-mono">$5.65$</td><td class="px-3 py-2"><strong>Highest</strong> — needs deep UV radiation</td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<h3>Three Modes of Electron Emission</h3>
<p><strong>Thermionic Emission:</strong> Heating a metal supplies thermal kinetic energy exceeding $\\phi_0$, letting electrons boil out of heated cathode filaments.</p>
<p><strong>Field Emission:</strong> Applying an intense external electric field ($\\sim 10^8\\text{ V m}^{-1}$) pulls electrons out of the surface (e.g., spark plugs).</p>
<p><strong>Photoelectric Emission:</strong> Illuminating a photosensitive surface with light of suitable frequency ($\\nu &gt; \\nu_0$) ejects <strong>photoelectrons</strong>.</p>
</div>`,
  },

  {
    id: 'xii-11-not-3',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT & OBSERVATIONS',
    title: '11.3 Photoelectric Effect (Hertz, Hallwachs & Lenard)',
    sourceBadge: 'NCERT §11.3',
    pyqTag: 'Threshold Frequency • Spectral Sensitivity',
    content: `<div id="ch11-hertz" class="scroll-mt-32 c11-notes-lines">
<p><strong>Heinrich Hertz (1887):</strong> Observed that high-voltage sparks across a detector loop jumped more readily when the emitter plate was illuminated by <strong>ultraviolet (UV) light</strong>.</p>
<p><strong>Hallwachs' Zinc-Plate Experiment (1888):</strong> UV light made a negatively charged zinc plate lose charge rapidly and an uncharged plate become positively charged—proving negative particles were ejected.</p>
<p><strong>Philipp Lenard's Confirmation (1902):</strong> Showed that current flowed only while UV light illuminated the emitter inside an evacuated tube, confirming the ejected particles were <strong>electrons</strong>.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Key Experimental Takeaways &bull; Threshold &amp; Spectral Sensitivity</div>
<p><strong>Threshold Frequency ($\\nu_0$):</strong> Below a characteristic minimum frequency $\\nu_0$ of each metal, <strong>zero photoemission occurs regardless of light intensity</strong>.</p>
<p><strong>Spectral Sensitivity:</strong> Alkali metals (Li, Na, K, Cs, Rb) respond even to <strong>visible light</strong>, whereas metals like Zn, Cd, and Mg respond only to <strong>UV radiation</strong>.</p>
</div>`,
  },

  {
    id: 'xii-11-der-1',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'EXPERIMENTAL ANALYSIS & LAWS',
    title: '11.4 Experimental Study of Photoelectric Effect',
    sourceBadge: 'NCERT §11.4',
    pyqTag: 'CBSE 3M • 4 Core Graphs • Eq. (11.2)',
    content: `<div id="ch11-experiment" class="scroll-mt-32 c11-notes-lines">
<p><strong>Apparatus Overview:</strong> An evacuated quartz tube houses photosensitive emitter <em>C</em> and collector <em>A</em>, illuminated by monochromatic light through quartz window <em>W</em>.</p>
<p>A <strong>commutator</strong> reverses collector polarity, a potential divider tunes voltage $V$, voltmeter $V$ reads potential, and microammeter $\\mu\\text{A}$ measures photocurrent $I_p$.</p>
</div>

${renderCh11DiagramHtml('fig_11_1_photoelectric_setup')}

<div class="c11-notes-lines">
<h3>11.4.1 Effect of Intensity of Light on Photocurrent</h3>
<p>At fixed frequency ($\\nu &gt; \\nu_0$) and fixed accelerating potential ($+V$), photocurrent ($I_p$) increases <strong>strictly linearly</strong> with incident light intensity ($I$).</p>
<p><strong>Physical Meaning:</strong> The number of photoelectrons emitted per second is directly proportional to the intensity of incident light.</p>
</div>

${renderCh11DiagramHtml('fig_11_2_current_vs_intensity')}

<div class="c11-notes-lines">
<h3>11.4.2 Effect of Collector Potential &amp; Stopping Potential ($V_0$)</h3>
<p><strong>Positive Potential ($V &gt; 0$):</strong> Photocurrent rises with $+V$ and levels off at a maximum <strong>saturation current</strong> when every emitted electron reaches collector <em>A</em>.</p>
<p><strong>Retarding Potential ($V &lt; 0$):</strong> Making <em>A</em> negative repels photoelectrons; current falls smoothly to zero at a sharp cut-off voltage <strong>$-V_0$</strong>, the <strong>stopping potential ($V_0$)</strong>.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$K_{\\max} = \\frac{1}{2} m v_{\\max}^2 = e V_0$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.2)">(11.2)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: J or eV &middot; Dimensions of $K_{\\max}$: $[M L^2 T^{-2}]$ &middot; $V_0$: V</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$K_{\\max}$</dt><dd class="flux-where-desc">Maximum kinetic energy of emitted photoelectrons <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m$</dt><dd class="flux-where-desc">Mass of an electron, $9.11 \\times 10^{-31}$ <span class="flux-where-unit">(kg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$v_{\\max}$</dt><dd class="flux-where-desc">Maximum speed of ejected photoelectrons <span class="flux-where-unit">(m s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$e$</dt><dd class="flux-where-desc">Magnitude of electronic charge, $1.602 \\times 10^{-19}$ <span class="flux-where-unit">(C)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$V_0$</dt><dd class="flux-where-desc">Stopping (cut-off) potential <span class="flux-where-unit">(V)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Crucial CBSE Finding (Varying Intensity $I_3 &gt; I_2 &gt; I_1$):</strong> Higher intensity raises saturation current proportionally, yet <strong>all curves meet at the exact same $-V_0$</strong>—proving $K_{\\max}$ is <strong>independent of intensity</strong>.</p>
</div>

${renderCh11DiagramHtml('fig_11_3_current_vs_potential_intensity')}

<div class="c11-notes-lines">
<h3>11.4.3 Effect of Frequency on Stopping Potential</h3>
<p>Increasing incident frequency ($\\nu_3 &gt; \\nu_2 &gt; \\nu_1$) while keeping saturation current fixed makes the stopping potential <strong>more negative</strong> ($|V_{03}| &gt; |V_{02}| &gt; |V_{01}|$).</p>
<p><strong>Physical Meaning:</strong> Higher-frequency photons impart greater maximum kinetic energy ($K_{\\max} = eV_0$), while saturation current remains constant for equal photon flux.</p>
</div>

${renderCh11DiagramHtml('fig_11_4_current_vs_potential_frequency')}

<div class="c11-law-box">
<div class="c11-callout-kicker">11.4.4 Summary &bull; Four Experimental Laws of Photoelectric Emission</div>
<ol class="list-decimal pl-5 space-y-1.5 mt-1.5">
<li>For a given photosensitive material and $\\nu &gt; \\nu_0$, <strong>photocurrent is directly proportional to intensity</strong> of incident light.</li>
<li>There exists a material-specific <strong>threshold frequency $\\nu_0$</strong> below which no photoemission occurs, however intense the light.</li>
<li>Above $\\nu_0$, <strong>stopping potential $V_0$ (and $K_{\\max}$) increases linearly with frequency $\\nu$</strong> and is completely <strong>independent of intensity</strong>.</li>
<li>Photoelectric emission is an <strong>instantaneous process</strong> (time lag $&lt; 10^{-9}\\text{ s}$), even for extremely dim light.</li>
</ol>
</div>`,
  },

  {
    id: 'xii-11-der-2',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    title: '11.5 Photoelectric Effect and Wave Theory of Light',
    sourceBadge: 'CBSE Board / NCERT Core §11.5 (Phase 2)',
    content: `[STATEMENT]
Explain in detail the **three fundamental reasons** why the classical electromagnetic wave theory of light fails to explain the experimental observations of the photoelectric effect (intensity independence of $K_{\\text{max}}$, existence of threshold frequency $\\nu_0$, and instantaneous emission without time lag).
[/STATEMENT]

[DERIVATION]
According to the classical electromagnetic wave picture, light consists of continuous electric and magnetic field waves ($\\vec{E}$ and $\\vec{B}$) that distribute energy smoothly and uniformly over the entire wavefront. When this continuous wave strikes a metal surface, free electrons absorb energy continuously from the oscillating electric field $\\vec{E}$. This classical model leads to **three direct contradictions** with experiment:

---

**1. Contradiction Regarding Maximum Kinetic Energy ($K_{\\text{max}}$) vs. Intensity ($I$):**
- **Classical Wave Prediction:** The intensity of an electromagnetic wave is proportional to the square of its electric field amplitude ($I = \\frac{1}{2} c \\varepsilon_0 E_0^2$). A more intense beam has a larger electric field amplitude $E_0$, exerts a larger force $\\vec{F} = -e\\vec{E}_0$ on the electrons, and transfers more energy per unit time. Therefore, increasing the intensity $I$ **should increase the maximum kinetic energy $K_{\\text{max}}$** (and hence increase the stopping potential $V_0$).
- **Experimental Fact:** Experimentally, $K_{\\text{max}} = eV_0$ is **strictly independent of light intensity** and depends only on the frequency $\\nu$.

---

**2. Contradiction Regarding the Existence of a Threshold Frequency ($\\nu_0$):**
- **Classical Wave Prediction:** In wave theory, energy absorption is governed by wave intensity $I$ rather than frequency $\\nu$. Regardless of what frequency $\\nu$ is used, a sufficiently intense light beam (or a dimmer beam shining for a long enough duration) should supply the required work function $\\phi_0$ to the electrons and eject them. Therefore, **no threshold frequency $\\nu_0$ should exist**.
- **Experimental Fact:** For every metal, there exists a sharp cut-off **threshold frequency $\\nu_0$** below which **no photoelectric emission occurs whatsoever**, even if an extremely intense laser beam illuminates the surface for hours.

---

**3. Contradiction Regarding Time Lag (Instantaneous Emission):**
- **Classical Wave Prediction:** In the wave model, radiant power is spread uniformly across the entire wavefront area $A$. A single atomic electron intercepts only a tiny cross-sectional area of atomic dimensions ($a \\sim 10^{-20}\\text{ m}^2$). Under a weak illumination (e.g., $I \\sim 10^{-5}\\text{ W m}^{-2}$), the rate at which a single target atom absorbs energy is minuscule ($P_{\\text{atom}} = I \\cdot a \\sim 10^{-25}\\text{ W}$). To accumulate a typical work function $\\phi_0 \\sim 2\\text{ eV} \\approx 3.2 \\times 10^{-19}\\text{ J}$, an electron would require a **time delay of several hours** ($\\Delta t = \\frac{\\phi_0}{P_{\\text{atom}}} \\sim 10^6\\text{ s}$)!
- **Experimental Fact:** Photoelectric emission is **completely instantaneous** (time lag $\\le 10^{-9}\\text{ s}$), even when the incident radiation is extremely faint, because energy is concentrated in discrete packets (photons) absorbed in a single all-or-nothing collision.
[/DERIVATION]

[RESULT]
| Experimental Feature | Classical Wave Theory Prediction | Experimental Reality (Quantum Picture) |
| :--- | :--- | :--- |
| **Effect of Intensity $I$ on $K_{\\text{max}}$** | $K_{\\text{max}}$ should increase with $I$. | $K_{\\text{max}} = eV_0$ is **independent** of $I$. |
| **Threshold Frequency $\\nu_0$** | No threshold $\\nu_0$ should exist. | Emission is **impossible** for $\\nu < \\nu_0$. |
| **Time Delay $\\Delta t$** | Hours of delay for weak light. | **Instantaneous** ($< 10^{-9}\\text{ s}$). |
[/RESULT]

[TIP]
**3-Mark Board Exam Structure:** Whenever asked *"Why can wave theory not explain the photoelectric effect?"*, always present the three numbered headings: **(1) Intensity Problem ($K_{\\text{max}}$ independence)**, **(2) Frequency Problem (Existence of $\\nu_0$)**, and **(3) Time-Lag Problem (Instantaneous emission)**.
[/TIP]`,
  },

  {
    id: 'xii-11-der-3',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    title: "11.6 Einstein's Photoelectric Equation",
    sourceBadge: 'CBSE Board / NCERT Core §11.6 (Phase 2)',
    content: `[STATEMENT]
State **Einstein's quantum explanation** of the photoelectric effect (1905) and derive **Einstein's Photoelectric Equation**:
$$K_{\\text{max}} = \\frac{1}{2}m v_{\\text{max}}^2 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$$
Show how Einstein's equation explains all experimental laws of photoelectric emission, and demonstrate how Planck's constant $h$ and the work function $\\phi_0$ are determined from the slope and intercepts of the $V_0\\text{–}\\nu$ graph.
[/STATEMENT]

[DIAGRAM:EINSTEIN_MILLIKAN_SLOPE_GRAPH]

[DERIVATION]
**1. Einstein's Photon Hypothesis & Conservation of Energy:**
In 1905, Albert Einstein extended Planck's quantum hypothesis by proposing that electromagnetic radiation of frequency $\\nu$ (wavelength $\\lambda$) consists of discrete packets or quanta of energy called **photons**, each carrying energy:
$$E = h\\nu = \\frac{hc}{\\lambda}$$
where $h = 6.626 \\times 10^{-34}\\text{ J s}$ is Planck's constant.

In the photoelectric process, a single incident photon interacts with a **single free electron** in a one-to-one elastic/absorption event. The absorbed energy $h\\nu$ is used in two ways:
1. A minimum energy called the **work function ($\\phi_0$)** is required to overcome the surface potential barrier without suffering internal collisions.
2. The remaining energy appears as the **maximum kinetic energy ($K_{\\text{max}}$)** of the ejected photoelectron (for electrons lying right at the top of the Fermi surface that suffer no internal energy loss):
   $$K_{\\text{max}} = \\frac{1}{2} m v_{\\text{max}}^2 = h\\nu - \\phi_0 \\quad \\text{--- (Equation 1: Einstein's Photoelectric Equation)}$$
*(Electrons originating deeper inside the metal lose part of their kinetic energy in internal collisions before escaping, and therefore emerge with kinetic energies $K < K_{\\text{max}}$).*

---

**2. Threshold Frequency ($\\nu_0$) and Threshold Wavelength ($\\lambda_0$):**
At the threshold of emission, the ejected electron just escapes the metal surface with zero kinetic energy ($K_{\\text{max}} = 0$) when $\\nu = \\nu_0$ (or $\\lambda = \\lambda_0$):
$$0 = h\\nu_0 - \\phi_0 \\implies \\phi_0 = h\\nu_0 = \\frac{hc}{\\lambda_0} \\quad \\text{--- (Equation 2)}$$
Substituting Equation (2) into Equation (1) gives the alternative forms of Einstein's Photoelectric Equation:
$$K_{\\text{max}} = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right) \\quad \\text{--- (Equation 3)}$$

---

**3. Deduction of All Laws of Photoelectric Emission:**
1. **Existence of Threshold Frequency ($\\nu_0$):** If $\\nu < \\nu_0$ (or $\\lambda > \\lambda_0$), Equation (3) gives $K_{\\text{max}} < 0$, which is physically impossible. Hence, no photoelectric emission can occur for $\\nu < \\nu_0$, no matter how large the intensity is.
2. **Independence of $K_{\\text{max}}$ from Intensity:** Equation (1) shows that $K_{\\text{max}} = h\\nu - \\phi_0$ depends only on $\\nu$ and $\\phi_0$, and does not contain intensity $I$.
3. **Proportionality of Photocurrent to Intensity:** Greater intensity $I$ means a larger number of photons striking unit area per second, which proportionally ejects more photoelectrons per second ($i_p \\propto I$) for $\\nu > \\nu_0$.
4. **Instantaneous Emission:** Since photoelectric emission results from an elementary one-photon–one-electron collision, energy transfer is immediate with no time lag.

---

**4. Determination of $h$ and $\\phi_0$ from the $V_0\\text{–}\\nu$ Graph (Millikan's Verification):**
Since $K_{\\text{max}} = e V_0$, where $V_0$ is the stopping potential, Equation (1) becomes:
$$e V_0 = h\\nu - \\phi_0 \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e} \\quad \\text{--- (Equation 4)}$$
Comparing Equation (4) with the standard straight-line equation $y = m x + c$:
- **Slope of the $V_0\\text{–}\\nu$ Line:**
  $$m = \\tan\\theta = \\frac{\\Delta V_0}{\\Delta \\nu} = \\frac{h}{e} \\implies h = e \\times (\\text{Slope})$$
  Note that the slope $\\frac{h}{e}$ is a **universal constant independent of the nature of the metal**, so $V_0\\text{–}\\nu$ lines for all metals are parallel!
- **$y$-Intercept (on the $V_0$ axis):**
  $$c = -\\frac{\\phi_0}{e} \\implies \\phi_0 = e \\times |y\\text{-intercept}|$$
- **$x$-Intercept (on the $\\nu$ axis):** Setting $V_0 = 0$ gives the threshold frequency $\\nu_0 = \\frac{\\phi_0}{h}$.
[/DERIVATION]

[RESULT]
$$K_{\\text{max}} = e V_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$$
$$V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e} \\implies \\text{Slope} = \\frac{h}{e}, \\quad y\\text{-intercept} = -\\frac{\\phi_0}{e}, \\quad x\\text{-intercept} = \\nu_0$$
[/RESULT]

[TIP]
**Graph of $K_{\\text{max}}$ vs. $\\nu$ vs. Graph of $V_0$ vs. $\\nu$:**
- In a **$K_{\\text{max}}$ vs. $\\nu$** graph (with $K_{\\text{max}}$ in Joules), the **slope is $h$** and the **$y$-intercept is $-\\phi_0$**.
- In a **$V_0$ vs. $\\nu$** graph (with $V_0$ in Volts), the **slope is $\\frac{h}{e}$** and the **$y$-intercept is $-\\frac{\\phi_0}{e}$**. Always check the vertical axis label carefully in exam questions!
[/TIP]`,
  },

  {
    id: 'xii-11-der-4',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    title: '11.7 Particle Nature of Light: The Photon',
    sourceBadge: 'CBSE Board / NCERT Core §11.7 (Phase 2)',
    content: `[STATEMENT]
Summarize the fundamental quantum properties of a **photon** (rest mass, energy, linear momentum, and neutrality) and derive the expression for the **number of photons emitted per second** ($N = \\frac{P\\lambda}{hc}$) by a monochromatic source of power $P$ and wavelength $\\lambda$.
[/STATEMENT]

[DERIVATION]
**1. Fundamental Properties of a Photon:**
In interaction with matter, radiation behaves as if it is made up of discrete corpuscles or quanta called **photons**:
1. **Energy of a Photon ($E$):** Each photon of frequency $\\nu$ and vacuum wavelength $\\lambda$ carries a definite quantum of energy:
   $$E = h\\nu = \\frac{hc}{\\lambda} \\quad \\text{--- (Equation 1)}$$
   *(Useful numerical shortcut: $hc \\approx 1242\\text{ eV}\\cdot\\text{nm}$, so $E(\\text{in eV}) = \\frac{1242}{\\lambda(\\text{in nm})}$).*
2. **Linear Momentum of a Photon ($p$):** From Einstein's relativistic energy–momentum relation $E^2 = (pc)^2 + (m_0 c^2)^2$, since a photon travels at speed $c$, its **rest mass is identically zero ($m_0 = 0$)**. Hence $E = pc$, and its linear momentum is:
   $$p = \\frac{E}{c} = \\frac{h\\nu}{c} = \\frac{h}{\\lambda} \\quad \\text{--- (Equation 2)}$$
3. **Invariance Under Intensity Change:** All photons of light of a particular frequency $\\nu$ and wavelength $\\lambda$ have the **exact same energy $E = h\\nu$ and momentum $p = \\frac{h}{\\lambda}$**, regardless of the intensity of radiation. Increasing the intensity merely increases the *number of photons* crossing unit area per unit time.
4. **Electrical Neutrality:** Photons are electrically neutral ($q = 0$) and are therefore **not deflected by electric or magnetic fields**.
5. **Photon Number is Not Necessarily Conserved:** In a photon–particle collision (such as the photoelectric effect or Compton scattering), total energy and total linear momentum are strictly conserved, but a photon may be completely absorbed or new photons may be created.

---

**2. Photon Flux & Number of Photons Emitted per Second ($N$):**
Consider a monochromatic source of radiant power $P$ (in Watts, $\\text{J s}^{-1}$) emitting light of wavelength $\\lambda$ (frequency $\\nu$).
- Total energy emitted per second $= P$.
- Energy carried by a single photon $= E = h\\nu = \\frac{hc}{\\lambda}$.
- Therefore, the **number of photons emitted per second ($N$)** is:
  $$N = \\frac{\\text{Total Power } P}{\\text{Energy of 1 Photon } E} = \\frac{P}{h\\nu} = \\frac{P \\lambda}{h c} \\quad \\text{--- (Equation 3)}$$

Similarly, if a parallel beam of intensity $I$ (in $\\text{W m}^{-2}$) falls normally on a surface of area $A$, the incident power is $P = I A$, and the **photon flux** (number of photons striking unit area per second) is:
$$\\Phi_{\\text{photon}} = \\frac{N}{A} = \\frac{I}{h\\nu} = \\frac{I \\lambda}{h c} \\quad (\\text{in photons m}^{-2}\\text{ s}^{-1})$$
[/DERIVATION]

[RESULT]
$$m_0 = 0, \\qquad E = h\\nu = \\frac{hc}{\\lambda}, \\qquad p = \\frac{E}{c} = \\frac{h\\nu}{c} = \\frac{h}{\\lambda}, \\qquad N = \\frac{P}{h\\nu} = \\frac{P\\lambda}{hc}$$
[/RESULT]

[TIP]
**Effective Dynamic Mass of a Photon:** While a photon's **rest mass is strictly zero** ($m_0 = 0$), its equivalent relativistic mass in motion is $m_{\\text{eff}} = \\frac{E}{c^2} = \\frac{h\\nu}{c^2} = \\frac{h}{c\\lambda}$, which allows photons to experience gravitational frequency shifts (gravitational redshift) near massive stars.
[/TIP]`,
  },

  {
    id: 'xii-11-der-5',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    title: '11.8 Wave Nature of Matter (de Broglie Hypothesis)',
    sourceBadge: 'CBSE Board / NCERT Core §11.8 (Phase 2)',
    content: `[STATEMENT]
State **de Broglie's hypothesis** of matter waves and derive the de Broglie wavelength $\\lambda$ of a material particle of mass $m$ in terms of:
1. Linear momentum $p$ and velocity $v$: $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$.
2. Kinetic energy $K$: $\\lambda = \\frac{h}{\\sqrt{2mK}}$.
3. Accelerating potential $V$ for a particle of charge $q$: $\\lambda = \\frac{h}{\\sqrt{2mqV}}$.
Hence show that for an electron accelerated from rest through a potential difference of $V$ volts, $\\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$.
[/STATEMENT]

[DIAGRAM:DE_BROGLIE_MATTER_WAVE]

[DERIVATION]
**1. de Broglie's Hypothesis of Wave–Particle Symmetry (1924):**
Louis de Broglie reasoned that nature is symmetrical and that the two fundamental physical entities—**matter** and **energy (radiation)**—must share dual wave–particle characteristics. If radiation (which is classically a wave) exhibits particle-like momentum $p = \\frac{h}{\\lambda}$, then moving material particles (like electrons, protons, or neutrons) of mass $m$ and velocity $v$ should also have an associated wave, called a **matter wave** or **de Broglie wave**, of wavelength $\\lambda$:
$$\\lambda = \\frac{h}{p} = \\frac{h}{m v} \\quad \\text{--- (Equation 1: de Broglie Relation)}$$
Note that Equation (1) bridges the wave attribute ($\\lambda$) on the left-hand side with the particle attribute ($p = mv$) on the right-hand side through Planck's constant $h$.

---

**2. de Broglie Wavelength in Terms of Kinetic Energy ($K$):**
For a non-relativistic particle of mass $m$ moving with speed $v$, its kinetic energy is:
$$K = \\frac{1}{2} m v^2 = \\frac{p^2}{2m} \\implies p = \\sqrt{2 m K}$$
Substituting $p = \\sqrt{2mK}$ into Equation (1):
$$\\lambda = \\frac{h}{\\sqrt{2 m K}} \\quad \\text{--- (Equation 2)}$$
*(For a gas molecule in thermal equilibrium at absolute temperature $T$, average kinetic energy is $K = \\frac{3}{2} k_B T$, yielding the thermal de Broglie wavelength $\\lambda = \\frac{h}{\\sqrt{3 m k_B T}}$).*

---

**3. de Broglie Wavelength of a Charged Particle Accelerated Through Potential ($V$):**
Suppose a particle of mass $m$ and electric charge $q$ is accelerated from rest through an electrostatic potential difference $V$. By work–energy theorem, the kinetic energy gained is:
$$K = q V$$
Substituting $K = qV$ into Equation (2) gives:
$$\\lambda = \\frac{h}{\\sqrt{2 m q V}} \\quad \\text{--- (Equation 3)}$$

---

**4. Numerical Formula for an Electron ($q = e, m = m_e$):**
For an electron accelerated through $V$ volts, substitute the fundamental constants:
- $h = 6.626 \\times 10^{-34}\\text{ J s}$
- $m_e = 9.11 \\times 10^{-31}\\text{ kg}$
- $e = 1.602 \\times 10^{-19}\\text{ C}$

$$\\lambda_e = \\frac{6.626 \\times 10^{-34}}{\\sqrt{2 \\times (9.11 \\times 10^{-31}) \\times (1.602 \\times 10^{-19}) \\times V}}$$
$$\\lambda_e = \\frac{6.626 \\times 10^{-34}}{5.403 \\times 10^{-25} \\sqrt{V}} = \\frac{1.227 \\times 10^{-9}}{\\sqrt{V}}\\text{ m}$$
Expressing in nanometres ($1\\text{ nm} = 10^{-9}\\text{ m}$) and Angstroms ($1\\,\\text{\\AA} = 10^{-10}\\text{ m}$):
$$\\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA} \\quad \\text{--- (Equation 4)}$$
*(For example, an electron accelerated through $V = 100\\text{ V}$ has $\\lambda_e = \\frac{1.227}{\\sqrt{100}} = 0.1227\\text{ nm} = 1.227\\,\\text{\\AA}$, which is comparable to X-ray wavelengths and interatomic crystal spacing.)*
[/DERIVATION]

[RESULT]
$$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$$
$$\\text{For an electron: } \\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$$
[/RESULT]

[TIP]
**Why Macroscopic Objects Show No Observable Wave Behaviour:** Since $h = 6.63 \\times 10^{-34}\\text{ J s}$ is extraordinarily small, a cricket ball of mass $m = 0.15\\text{ kg}$ moving at $v = 30\\text{ m s}^{-1}$ has $\\lambda = \\frac{h}{mv} \\approx 1.47 \\times 10^{-34}\\text{ m}$, which is $10^{19}$ times smaller than an atomic nucleus and impossible to diffract! For subatomic electrons ($m_e = 9.11 \\times 10^{-31}\\text{ kg}$), however, $\\lambda \\sim 10^{-10}\\text{ m}$ is readily measurable.
[/TIP]`,
  },

  {
    id: 'xii-11-not-fs',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'symbols',
    blockLabel: 'SYMBOLS & PHYSICAL QUANTITIES',
    title: 'Formula Sheet: Complete Ch 11 Symbols, Formulas & SI Units',
    sourceBadge: 'NCERT §11.1–11.8 · Master Reference',
    pyqTag: 'Final Revision Table & Symbol Glossary (Strict Final Item)',
    content: `<p>Quick-revision summary for <strong>Class XII Chapter 11 (Dual Nature of Radiation and Matter)</strong> in exact rationalized NCERT 2026–27 sequence (§11.1–§11.8, excluding Davisson–Germer).</p>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Concept (Eq.)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit &amp; Dimensions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-2 font-semibold">Specific Charge of Electron</td><td class="px-3 py-2">$e/m = 1.76 \\times 10^{11}$</td><td class="px-3 py-2">$\\text{C kg}^{-1}$ &middot; $[M^{-1} T A]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Electron-Volt (11.1)</td><td class="px-3 py-2">$1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$</td><td class="px-3 py-2">$\\text{J}$ &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Stopping Potential &amp; $K_{\\max}$ (11.2)</td><td class="px-3 py-2">$K_{\\max} = \\dfrac{1}{2} m v_{\\max}^2 = e V_0$</td><td class="px-3 py-2">$\\text{J}$ (or eV) &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Einstein's Photoelectric Equation</td><td class="px-3 py-2">$K_{\\max} = h\\nu - \\phi_0 = h(\\nu - \\nu_0)$</td><td class="px-3 py-2">$\\text{J}$ (or eV) &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Work Function &amp; Threshold</td><td class="px-3 py-2">$\\phi_0 = h\\nu_0 = \\dfrac{hc}{\\lambda_0}$</td><td class="px-3 py-2">$\\text{J}$ (or eV) &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Photon Energy &amp; Momentum</td><td class="px-3 py-2">$E = h\\nu = \\dfrac{hc}{\\lambda},\\quad p = \\dfrac{h}{\\lambda}$</td><td class="px-3 py-2">$\\text{J},\\ \\text{kg m s}^{-1}$</td></tr>
<tr><td class="px-3 py-2 font-semibold">de Broglie Wavelength</td><td class="px-3 py-2">$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{\\sqrt{2mK}} = \\dfrac{h}{\\sqrt{2mqV}}$</td><td class="px-3 py-2">$\\text{m}$ &middot; $[L]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Accelerated Electron Wavelength</td><td class="px-3 py-2">$\\lambda_e = \\dfrac{1.227}{\\sqrt{V}}\\text{ nm}$</td><td class="px-3 py-2">$\\text{nm}$ &middot; $[L]$</td></tr>
</tbody>
</table>
</div>`,
  },

  /* ========================================================================
     2. SELECTED NCERT SOLVED EXAMPLES (4 EXAMPLES)
     ======================================================================== */
  {
    id: 'xii-11-ex-1',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'examples',
    title: 'NCERT Example 11.1: Photon Energy & Number of Photons Emitted per Second by a Laser',
    sourceBadge: 'NCERT Solved Example 11.1',
    content: `[STATEMENT]
Monochromatic light of frequency $6.0 \\times 10^{14}\\text{ Hz}$ is produced by a laser. The power emitted is $2.0 \\times 10^{-3}\\text{ W}$.
(a) What is the energy of a photon in the light beam?
(b) How many photons per second, on the average, are emitted by the source?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Frequency of laser light, $\\nu = 6.0 \\times 10^{14}\\text{ Hz}$
- Emitted radiant power, $P = 2.0 \\times 10^{-3}\\text{ W} = 2.0 \\times 10^{-3}\\text{ J s}^{-1}$
- Planck's constant, $h = 6.63 \\times 10^{-34}\\text{ J s}$

---

**Part (a): Energy of Each Photon ($E$)**
$$E = h\\nu = (6.63 \\times 10^{-34}\\text{ J s}) \\times (6.0 \\times 10^{14}\\text{ s}^{-1})$$
$$E = 3.98 \\times 10^{-19}\\text{ J}$$
*(In electron-volts: $E = \\frac{3.98 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 2.49\\text{ eV}$).*

---

**Part (b): Average Number of Photons Emitted per Second ($N$)**
If $N$ is the average number of photons emitted per second, the total energy emitted per second (power $P$) is $P = N E$. Therefore:
$$N = \\frac{P}{E} = \\frac{2.0 \\times 10^{-3}\\text{ J s}^{-1}}{3.98 \\times 10^{-19}\\text{ J}}$$
$$N \\approx 5.0 \\times 10^{15}\\text{ photons per second}$$
[/DERIVATION]

[RESULT]
**(a) Energy of a photon:** $E = 3.98 \\times 10^{-19}\\text{ J} \\approx 2.49\\text{ eV}$
**(b) Number of photons emitted per second:** $N = 5.0 \\times 10^{15}\\text{ photons s}^{-1}$
[/RESULT]

[TIP]
**Unit Consistency Check:** When dividing power $P$ (in Watts $= \\text{J s}^{-1}$) by photon energy $E$, always ensure $E$ is expressed in **Joules ($\\text{J}$)**, not in $\\text{eV}$, so that $\\frac{\\text{J s}^{-1}}{\\text{J}} = \\text{s}^{-1}$.
[/TIP]`,
  },

  {
    id: 'xii-11-ex-2',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'examples',
    title: 'NCERT Example 11.2: Threshold Frequency & Incident Wavelength for Caesium Photoemission',
    sourceBadge: 'NCERT Solved Example 11.2',
    content: `[STATEMENT]
The work function of caesium is $2.14\\text{ eV}$. Find:
(a) the threshold frequency for caesium, and
(b) the wavelength of the incident light if the photocurrent is brought to zero by a stopping potential of $0.60\\text{ V}$.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Work function of caesium, $\\phi_0 = 2.14\\text{ eV} = 2.14 \\times 1.6 \\times 10^{-19}\\text{ J} = 3.424 \\times 10^{-19}\\text{ J}$
- Stopping potential, $V_0 = 0.60\\text{ V}$
- Planck's constant, $h = 6.63 \\times 10^{-34}\\text{ J s}$
- Speed of light, $c = 3 \\times 10^8\\text{ m s}^{-1}$

---

**Part (a): Threshold Frequency ($\\nu_0$) for Caesium**
At the threshold frequency $\\nu_0$, $h\\nu_0 = \\phi_0$:
$$\\nu_0 = \\frac{\\phi_0}{h} = \\frac{3.424 \\times 10^{-19}\\text{ J}}{6.63 \\times 10^{-34}\\text{ J s}} \\approx 5.16 \\times 10^{14}\\text{ Hz}$$

---

**Part (b): Wavelength ($\\lambda$) of the Incident Light**
By Einstein's photoelectric equation:
$$e V_0 = h\\nu - \\phi_0 = \\frac{hc}{\\lambda} - \\phi_0 \\implies \\frac{hc}{\\lambda} = e V_0 + \\phi_0$$
In electron-volts, since $V_0 = 0.60\\text{ V}$, the maximum kinetic energy is $e V_0 = 0.60\\text{ eV}$. Thus, the total photon energy is:
$$E = e V_0 + \\phi_0 = 0.60\\text{ eV} + 2.14\\text{ eV} = 2.74\\text{ eV}$$
Converting $E$ into Joules:
$$E = 2.74 \\times 1.6 \\times 10^{-19}\\text{ J} = 4.384 \\times 10^{-19}\\text{ J}$$
Solving for the wavelength $\\lambda$:
$$\\lambda = \\frac{hc}{E} = \\frac{(6.63 \\times 10^{-34}\\text{ J s}) \\times (3 \\times 10^8\\text{ m s}^{-1})}{4.384 \\times 10^{-19}\\text{ J}} = \\frac{1.989 \\times 10^{-25}}{4.384 \\times 10^{-19}} \\approx 4.54 \\times 10^{-7}\\text{ m} = 454\\text{ nm}$$
[/DERIVATION]

[RESULT]
**(a) Threshold frequency:** $\\nu_0 = 5.16 \\times 10^{14}\\text{ Hz}$
**(b) Wavelength of incident light:** $\\lambda = 454\\text{ nm}$ (blue visible light)
[/RESULT]

[TIP]
**Fast Competitive Verification Using $hc = 1242\\text{ eV}\\cdot\\text{nm}$:**
$$E = eV_0 + \\phi_0 = 0.60 + 2.14 = 2.74\\text{ eV} \\implies \\lambda = \\frac{1242\\text{ eV}\\cdot\\text{nm}}{2.74\\text{ eV}} \\approx 453.3\\text{ nm}$$
This confirms your full SI calculation in 5 seconds!
[/TIP]`,
  },

  {
    id: 'xii-11-ex-3',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'examples',
    title: 'NCERT Example 11.3: Visible Spectrum Photon Energies & Matching Photosensitive Alkali Metals',
    sourceBadge: 'NCERT Solved Example 11.3',
    content: `[STATEMENT]
The wavelength of light in the visible region is about $390\\text{ nm}$ for violet colour and about $760\\text{ nm}$ for red colour.
(a) What are the energies of photons in $(\\text{eV})$ at the (i) violet end and (ii) red end of the visible spectrum?
(b) From which of the photosensitive materials with work functions listed below—Caesium ($2.14\\text{ eV}$), Potassium ($2.30\\text{ eV}$), and Sodium ($2.75\\text{ eV}$)—can a photoelectric device be constructed that operates with visible light?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Violet wavelength, $\\lambda_V = 390\\text{ nm} = 3.90 \\times 10^{-7}\\text{ m}$
- Red wavelength, $\\lambda_R = 760\\text{ nm} = 7.60 \\times 10^{-7}\\text{ m}$
- $h = 6.63 \\times 10^{-34}\\text{ J s}$, $c = 3 \\times 10^8\\text{ m s}^{-1}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$

---

**Part (a): Photon Energies at the Ends of the Visible Spectrum**
1. **At the Violet End ($\\lambda_V = 390\\text{ nm}$):**
   $$E_V = \\frac{hc}{\\lambda_V \\times e} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{(3.90 \\times 10^{-7}) \\times (1.6 \\times 10^{-19})} = \\frac{19.89 \\times 10^{-26}}{6.24 \\times 10^{-26}} \\approx 3.19\\text{ eV}$$
2. **At the Red End ($\\lambda_R = 760\\text{ nm}$):**
   $$E_R = \\frac{hc}{\\lambda_R \\times e} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{(7.60 \\times 10^{-7}) \\times (1.6 \\times 10^{-19})} = \\frac{19.89 \\times 10^{-26}}{12.16 \\times 10^{-26}} \\approx 1.64\\text{ eV}$$
Thus, photons of visible light span an energy range from **$1.64\\text{ eV}$ (red) to $3.19\\text{ eV}$ (violet)**.

---

**Part (b): Operating Photosensitive Alkali Metals Under Visible Light**
For a photoelectric cell to respond to visible light, the incident photon energy $E$ must exceed the work function $\\phi_0$ ($E > \\phi_0$):
- Since the maximum photon energy in visible light is $E_V = 3.19\\text{ eV}$, **all three alkali metals**—Caesium ($\\phi_0 = 2.14\\text{ eV}$), Potassium ($\\phi_0 = 2.30\\text{ eV}$), and Sodium ($\\phi_0 = 2.75\\text{ eV}$)—have $\\phi_0 < 3.19\\text{ eV}$ and **will operate with visible light**:
  - **Sodium ($2.75\\text{ eV}$):** Responds only to blue-violet light ($E > 2.75\\text{ eV}$, $\\lambda < 451\\text{ nm}$), but not to yellow-green or red light.
  - **Potassium ($2.30\\text{ eV}$):** Responds to green, blue, and violet light ($\\lambda < 540\\text{ nm}$).
  - **Caesium ($2.14\\text{ eV}$):** Has the lowest work function and responds over the widest portion of the visible spectrum (yellow-green to violet, $\\lambda < 580\\text{ nm}$).
[/DERIVATION]

[RESULT]
**(a)** $E_{\\text{violet}} = 3.19\\text{ eV}$, $E_{\\text{red}} = 1.64\\text{ eV}$
**(b)** **All three metals (Cs, K, Na)** operate with visible light (with **Caesium** operating over the broadest visible range).
[/RESULT]

[TIP]
**Why Non-Alkali Metals Require Ultraviolet Light:** Most heavy transition metals like Zinc ($\\phi_0 = 4.33\\text{ eV}$), Copper ($\\phi_0 = 4.65\\text{ eV}$), and Platinum ($\\phi_0 = 5.65\\text{ eV}$) have work functions larger than $3.19\\text{ eV}$, so they only exhibit photoelectric emission under **ultraviolet (UV) radiation**.
[/TIP]`,
  },

  {
    id: 'xii-11-ex-4',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'examples',
    title: 'NCERT Example 11.4 / 11.6: de Broglie Wavelength of Subatomic vs. Macroscopic Particles',
    sourceBadge: 'NCERT Solved Example 11.4 & 11.6',
    content: `[STATEMENT]
(a) (**Example 11.4**) What is the de Broglie wavelength associated with (i) an electron moving with a speed of $5.4 \\times 10^6\\text{ m s}^{-1}$, and (ii) a ball of mass $150\\text{ g}$ travelling at $30.0\\text{ m s}^{-1}$?
(b) (**Example 11.6**) A particle is moving three times as fast as an electron. The ratio of the de Broglie wavelength of the particle to that of the electron is $1.813 \\times 10^{-4}$. Calculate the particle's mass and identify the particle.
[/STATEMENT]

[DERIVATION]
**Part (a): de Broglie Wavelength of an Electron vs. a Cricket Ball**
1. **For the Electron ($m_e = 9.11 \\times 10^{-31}\\text{ kg}, v_e = 5.4 \\times 10^6\\text{ m s}^{-1}$):**
   $$p_e = m_e v_e = (9.11 \\times 10^{-31}\\text{ kg}) \\times (5.4 \\times 10^6\\text{ m s}^{-1}) = 4.92 \\times 10^{-24}\\text{ kg m s}^{-1}$$
   $$\\lambda_e = \\frac{h}{p_e} = \\frac{6.63 \\times 10^{-34}\\text{ J s}}{4.92 \\times 10^{-24}\\text{ kg m s}^{-1}} = 1.35 \\times 10^{-10}\\text{ m} = 0.135\\text{ nm}$$
2. **For the Ball ($m_b = 150\\text{ g} = 0.150\\text{ kg}, v_b = 30.0\\text{ m s}^{-1}$):**
   $$p_b = m_b v_b = 0.150 \\times 30.0 = 4.50\\text{ kg m s}^{-1}$$
   $$\\lambda_b = \\frac{h}{p_b} = \\frac{6.63 \\times 10^{-34}\\text{ J s}}{4.50\\text{ kg m s}^{-1}} = 1.47 \\times 10^{-34}\\text{ m}$$

---

**Part (b): Mass & Identification of the Unknown Subatomic Particle**
**Given:**
- Speed ratio, $\\frac{v_p}{v_e} = 3$
- Wavelength ratio, $\\frac{\\lambda_p}{\\lambda_e} = 1.813 \\times 10^{-4}$

From de Broglie's formula $\\lambda = \\frac{h}{mv}$, mass is inversely proportional to $(\\lambda v)$:
$$\\frac{\\lambda_p}{\\lambda_e} = \\frac{m_e v_e}{m_p v_p} \\implies m_p = m_e \\left(\\frac{v_e}{v_p}\\right) \\left(\\frac{\\lambda_e}{\\lambda_p}\\right)$$
Substituting the given ratios and $m_e = 9.11 \\times 10^{-31}\\text{ kg}$:
$$m_p = \\frac{9.11 \\times 10^{-31}\\text{ kg}}{3 \\times (1.813 \\times 10^{-4})} = \\frac{9.11 \\times 10^{-31}}{5.439 \\times 10^{-4}} \\approx 1.675 \\times 10^{-27}\\text{ kg}$$
This mass ($1.675 \\times 10^{-27}\\text{ kg}$) matches the rest mass of a **neutron** or a **proton**!
[/DERIVATION]

[RESULT]
**(a)** $\\lambda_{\\text{electron}} = 0.135\\text{ nm}$, $\\lambda_{\\text{ball}} = 1.47 \\times 10^{-34}\\text{ m}$
**(b)** $m_p = 1.675 \\times 10^{-27}\\text{ kg}$ (**Neutron** or **Proton**)
[/RESULT]

[TIP]
**Mass Ratio to Memorise:** The proton/neutron-to-electron mass ratio is $\\frac{m_p}{m_e} \\approx 1836$. Whenever a problem involves a mass ratio near $1836$ (or its reciprocal $\\frac{1}{1836} \\approx 5.45 \\times 10^{-4}$), the unknown particle is a **proton or neutron**.
[/TIP]`,
  },

  /* ========================================================================
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ======================================================================== */
  {
    id: 'xii-11-exc-1',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.1 / 11.2: 30 kV X-Ray Cut-Off Wavelength & Caesium Photoelectron Speed',
    sourceBadge: 'NCERT Back Exercise 11.1 & 11.2',
    content: `[STATEMENT]
(a) (**Exercise 11.1**) Find the (i) maximum frequency, and (ii) minimum wavelength of X-rays produced by $30\\text{ kV}$ electrons.
(b) (**Exercise 11.2**) The work function of caesium metal is $2.14\\text{ eV}$. When light of frequency $6 \\times 10^{14}\\text{ Hz}$ is incident on the metal surface, photoemission of electrons occurs. What is the:
(i) maximum kinetic energy of the emitted electrons,
(ii) Stopping potential, and
(iii) maximum speed of the emitted photoelectrons?
[/STATEMENT]

[DERIVATION]
**Part (a): Maximum Frequency & Minimum Wavelength of 30 kV X-Rays (Duane–Hunt Law)**
When an electron accelerated through $V = 30\\text{ kV} = 3.0 \\times 10^4\\text{ V}$ converts **all** of its kinetic energy $K = eV$ into a single bremsstrahlung X-ray photon of energy $h\\nu_{\\text{max}} = \\frac{hc}{\\lambda_{\\text{min}}}$:
1. **Maximum Frequency ($\\nu_{\\text{max}}$):**
   $$\\nu_{\\text{max}} = \\frac{e V}{h} = \\frac{(1.6 \\times 10^{-19}\\text{ C}) \\times (3.0 \\times 10^4\\text{ V})}{6.63 \\times 10^{-34}\\text{ J s}} \\approx 7.24 \\times 10^{18}\\text{ Hz}$$
2. **Minimum Wavelength ($\\lambda_{\\text{min}}$):**
   $$\\lambda_{\\text{min}} = \\frac{c}{\\nu_{\\text{max}}} = \\frac{3 \\times 10^8\\text{ m s}^{-1}}{7.24 \\times 10^{18}\\text{ s}^{-1}} \\approx 4.14 \\times 10^{-11}\\text{ m} = 0.0414\\text{ nm}$$

---

**Part (b): Caesium Photoemission Analysis ($\\phi_0 = 2.14\\text{ eV}, \\nu = 6 \\times 10^{14}\\text{ Hz}$)**
1. **Incident Photon Energy ($E = h\\nu$):**
   $$E = \\frac{(6.63 \\times 10^{-34}\\text{ J s}) \\times (6 \\times 10^{14}\\text{ Hz})}{1.6 \\times 10^{-19}\\text{ J/eV}} = \\frac{3.978 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 2.486\\text{ eV}$$
2. **(i) Maximum Kinetic Energy ($K_{\\text{max}}$):**
   $$K_{\\text{max}} = h\\nu - \\phi_0 = 2.486\\text{ eV} - 2.14\\text{ eV} \\approx 0.346\\text{ eV} \\approx 0.34\\text{ eV}$$
   In Joules:
   $$K_{\\text{max}} = 0.346 \\times 1.6 \\times 10^{-19}\\text{ J} \\approx 5.54 \\times 10^{-20}\\text{ J}$$
3. **(ii) Stopping Potential ($V_0$):**
   Since $e V_0 = K_{\\text{max}} = 0.34\\text{ eV}$:
   $$V_0 = 0.34\\text{ V}$$
4. **(iii) Maximum Speed of Emitted Photoelectrons ($v_{\\text{max}}$):**
   $$\\frac{1}{2} m_e v_{\\text{max}}^2 = K_{\\text{max}} \\implies v_{\\text{max}} = \\sqrt{\\frac{2 K_{\\text{max}}}{m_e}}$$
   $$v_{\\text{max}} = \\sqrt{\\frac{2 \\times 5.54 \\times 10^{-20}\\text{ J}}{9.11 \\times 10^{-31}\\text{ kg}}} = \\sqrt{1.216 \\times 10^{11}} \\approx 3.49 \\times 10^5\\text{ m s}^{-1} = 349\\text{ km s}^{-1}$$
[/DERIVATION]

[RESULT]
**(a)** $\\nu_{\\text{max}} = 7.24 \\times 10^{18}\\text{ Hz}$, $\\lambda_{\\text{min}} = 0.0414\\text{ nm}$
**(b)** (i) $K_{\\text{max}} = 0.34\\text{ eV}$, (ii) $V_0 = 0.34\\text{ V}$, (iii) $v_{\\text{max}} \\approx 346\\text{–}349\\text{ km s}^{-1}$
[/RESULT]

[TIP]
**Inverse Photoelectric Effect (X-Ray Production):** Notice that continuous X-ray generation in a Coolidge tube ($eV = h\\nu_{\\text{max}}$) is the exact inverse of the photoelectric effect: kinetic energy of fast electrons is converted into high-energy X-ray photons!
[/TIP]`,
  },

  {
    id: 'xii-11-exc-2',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.5: Solar Photon Flux Incident on the Surface of the Earth',
    sourceBadge: 'NCERT Back Exercise 11.5',
    content: `[STATEMENT]
The energy flux of sunlight reaching the surface of the Earth is $1.388 \\times 10^3\\text{ W m}^{-2}$. How many photons (nearly) per square metre are incident on the Earth per second? Assume that the photons in the sunlight have an average wavelength of $550\\text{ nm}$.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Solar energy flux (Intensity), $I = 1.388 \\times 10^3\\text{ W m}^{-2} = 1.388 \\times 10^3\\text{ J m}^{-2}\\text{ s}^{-1}$
- Average wavelength of sunlight, $\\lambda = 550\\text{ nm} = 5.50 \\times 10^{-7}\\text{ m}$
- Planck's constant, $h = 6.63 \\times 10^{-34}\\text{ J s}$
- Speed of light, $c = 3 \\times 10^8\\text{ m s}^{-1}$

---

**Step 1: Energy of a Single Average Solar Photon ($E$)**
$$E = \\frac{h c}{\\lambda} = \\frac{(6.63 \\times 10^{-34}\\text{ J s}) \\times (3 \\times 10^8\\text{ m s}^{-1})}{5.50 \\times 10^{-7}\\text{ m}}$$
$$E = \\frac{1.989 \\times 10^{-25}}{5.50 \\times 10^{-7}} \\approx 3.616 \\times 10^{-19}\\text{ J}$$

---

**Step 2: Number of Photons Incident per Square Metre per Second ($\\Phi_{\\text{photon}}$)**
Dividing the energy flux $I$ by the energy $E$ of one photon:
$$\\Phi_{\\text{photon}} = \\frac{I}{E} = \\frac{1.388 \\times 10^3\\text{ J m}^{-2}\\text{ s}^{-1}}{3.616 \\times 10^{-19}\\text{ J}}$$
$$\\Phi_{\\text{photon}} \\approx 3.84 \\times 10^{21}\\text{ photons m}^{-2}\\text{ s}^{-1}$$
[/DERIVATION]

[RESULT]
$$\\Phi_{\\text{photon}} \\approx 3.84 \\times 10^{21}\\text{ photons m}^{-2}\\text{ s}^{-1}$$
[/RESULT]

[TIP]
**Why Sunlight Appears Continuous:** Because nearly $4 \\times 10^{21}$ photons strike every square metre every second, the discrete quantum graininess of light is completely imperceptible to macroscopic detectors and the human eye under ordinary illumination.
[/TIP]`,
  },

  {
    id: 'xii-11-exc-3',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'exercises',
    title: "NCERT Exercise 11.6: Determining Planck's Constant from Cut-Off Voltage vs. Frequency Slope",
    sourceBadge: 'NCERT Back Exercise 11.6',
    content: `[STATEMENT]
In an experiment on the photoelectric effect, the slope of the cut-off voltage versus frequency of incident light is found to be $4.12 \\times 10^{-15}\\text{ V s}$. Calculate the value of Planck's constant.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Experimental slope of stopping potential ($V_0$) vs. frequency ($\\nu$) graph:
  $$\\text{Slope} = \\frac{\\Delta V_0}{\\Delta \\nu} = 4.12 \\times 10^{-15}\\text{ V s}$$
- Magnitude of electronic charge, $e = 1.60 \\times 10^{-19}\\text{ C}$

---

**Step-by-Step Calculation:**
From Einstein's photoelectric equation:
$$e V_0 = h\\nu - \\phi_0 \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}$$
Comparing with $y = mx + c$, the slope of the $V_0\\text{–}\\nu$ line is:
$$\\text{Slope} = \\frac{h}{e}$$
Multiplying both sides by the elementary charge $e$:
$$h = e \\times \\text{Slope} = (1.60 \\times 10^{-19}\\text{ C}) \\times (4.12 \\times 10^{-15}\\text{ V s})$$
Since $1\\text{ C}\\cdot\\text{V} = 1\\text{ J}$:
$$h = 6.592 \\times 10^{-34}\\text{ J s}$$
[/DERIVATION]

[RESULT]
$$h = 6.592 \\times 10^{-34}\\text{ J s}$$
[/RESULT]

[TIP]
**Millikan's Nobel Prize (1923):** Robert Millikan spent ten years trying to *disprove* Einstein's linear equation, only to measure the slope $\\frac{h}{e} \\approx 4.12 \\times 10^{-15}\\text{ V s}$ with $0.5\\%$ precision—providing the most direct experimental confirmation of Einstein's photon equation and Planck's constant $h$.
[/TIP]`,
  },

  {
    id: 'xii-11-exc-4',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.9 / 11.11: Threshold Test for Emission & de Broglie Wavelength of Photoelectrons',
    sourceBadge: 'NCERT Back Exercise 11.9 & 11.11',
    content: `[STATEMENT]
(a) (**Exercise 11.9**) The work function of a certain metal is $4.2\\text{ eV}$. Will this metal give photoelectric emission for incident radiation of wavelength $330\\text{ nm}$?
(b) (**Exercise 11.11**) Monoenergetic light of wavelength $488\\text{ nm}$ is produced by an argon laser, which is used in the photoelectric effect. When light from this spectral line is incident on the emitter, the stopping (cut-off) potential of photoelectrons is $0.38\\text{ V}$. Find the work function of the material from which the emitter is made, and also find the **de Broglie wavelength** of the fastest emitted photoelectrons.
[/STATEMENT]

[DERIVATION]
**Part (a): Testing Whether $\\lambda = 330\\text{ nm}$ Causes Photoemission from $\\phi_0 = 4.2\\text{ eV}$**
Let us calculate the energy $E$ (in $\\text{eV}$) of an incident photon of wavelength $\\lambda = 330\\text{ nm} = 3.30 \\times 10^{-7}\\text{ m}$:
$$E = \\frac{h c}{\\lambda \\cdot e} = \\frac{(6.63 \\times 10^{-34}) \\times (3 \\times 10^8)}{(3.30 \\times 10^{-7}) \\times (1.6 \\times 10^{-19})} = \\frac{19.89}{5.28} \\approx 3.767\\text{ eV}$$
Comparing the incident photon energy $E$ with the work function $\\phi_0$:
$$E = 3.77\\text{ eV} < \\phi_0 = 4.2\\text{ eV}$$
Since the incident photon energy is **less than the work function** (equivalently, $\\lambda = 330\\text{ nm} > \\lambda_0 = 295.7\\text{ nm}$), **no photoelectric emission will take place**.

---

**Part (b): Work Function & de Broglie Wavelength for Argon Laser ($\\lambda = 488\\text{ nm}, V_0 = 0.38\\text{ V}$)**
1. **Incident Photon Energy ($E$):**
   $$E = \\frac{hc}{\\lambda \\cdot e} = \\frac{19.89 \\times 10^{-26}}{(4.88 \\times 10^{-7}) \\times (1.6 \\times 10^{-19})} \\approx 2.547\\text{ eV}$$
2. **Work Function ($\\phi_0$):**
   Since $e V_0 = 0.38\\text{ eV}$, Einstein's equation gives:
   $$\\phi_0 = E - e V_0 = 2.547\\text{ eV} - 0.38\\text{ eV} \\approx 2.17\\text{ eV}$$
3. **de Broglie Wavelength ($\\lambda_e$) of the Fastest Photoelectrons:**
   The fastest photoelectrons have kinetic energy $K_{\\text{max}} = e V_0$, where $V_0 = 0.38\\text{ V}$. Using the electron de Broglie formula $\\lambda_e = \\frac{1.227}{\\sqrt{V_0}}\\text{ nm}$:
   $$\\lambda_e = \\frac{1.227}{\\sqrt{0.38}}\\text{ nm} = \\frac{1.227}{0.6164}\\text{ nm} \\approx 1.99\\text{ nm}$$
[/DERIVATION]

[RESULT]
**(a)** **No photoelectric emission** (since $E = 3.77\\text{ eV} < \\phi_0 = 4.2\\text{ eV}$).
**(b)** Work function $\\phi_0 = 2.17\\text{ eV}$; de Broglie wavelength of fastest photoelectrons $\\lambda_e = 1.99\\text{ nm}$.
[/RESULT]

[TIP]
**Hybrid Photoelectric + de Broglie Formula:** Because the maximum kinetic energy of photoelectrons is $K_{\\text{max}} = e V_0 = h\\nu - \\phi_0$, the minimum de Broglie wavelength of the ejected photoelectrons is always:
$$\\lambda_{e,\\text{min}} = \\frac{h}{\\sqrt{2 m_e K_{\\text{max}}}} = \\frac{h}{\\sqrt{2 m_e e V_0}} = \\frac{1.227}{\\sqrt{V_0}}\\text{ nm}$$
[/TIP]`,
  },

  /* ========================================================================
     4. REFERENCE & COMPETITIVE EDGE PROBLEMS (2 PROBLEMS)
     ======================================================================== */
  {
    id: 'xii-11-comp-1',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'competitive',
    title: 'Halliday, Resnick & Walker: Radiation Force, Photon Momentum & Quantum Efficiency in a Photocell',
    sourceBadge: 'Halliday, Resnick & Walker — Ch. 38',
    content: `[STATEMENT]
(*Adapted from Halliday, Resnick & Walker, Fundamentals of Physics*)
A parallel monochromatic beam of light of wavelength $\\lambda = 400\\text{ nm}$ and intensity $I = 300\\text{ W m}^{-2}$ is incident normally on a flat photosensitive cathode of surface area $A = 2.0\\text{ cm}^2$. Assume that $80\\%$ of the incident photons are absorbed by the cathode while the remaining $20\\%$ are reflected back normally, and that the **quantum efficiency** of photoelectric emission is $\\eta = 2.5\\%$ (i.e., $2.5\\%$ of the *absorbed* photons eject one photoelectron each).
(a) Derive and calculate the **total radiation force** $F_{\\text{rad}}$ exerted by the light beam on the cathode.
(b) Calculate the **saturation photoelectric current** $i_{\\text{sat}}$ collected by the anode.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Wavelength, $\\lambda = 400\\text{ nm} = 4.0 \\times 10^{-7}\\text{ m}$
- Incident power on cathode of area $A = 2.0 \\times 10^{-4}\\text{ m}^2$:
  $$P = I A = (300\\text{ W m}^{-2}) \\times (2.0 \\times 10^{-4}\\text{ m}^2) = 0.060\\text{ W}$$
- Absorption fraction $\\alpha = 0.80$, reflection fraction $r = 0.20$
- Quantum efficiency of absorbed photons, $\\eta = 2.5\\% = 0.025$

---

**Part (a): Derivation & Calculation of Radiation Force ($F_{\\text{rad}}$)**
Let $N$ be the total number of photons striking the surface per second, where each photon carries momentum $p = \\frac{h}{\\lambda} = \\frac{E}{c}$:
- For the **absorbed fraction ($\\alpha N$ photons/s)**, momentum changes from $+p$ to $0$, so $\\Delta p_{\\text{abs}} = p$:
  $$F_{\\text{abs}} = (\\alpha N) p = \\alpha \\frac{N E}{c} = \\alpha \\frac{P}{c}$$
- For the **reflected fraction ($r N$ photons/s)**, momentum reverses from $+p$ to $-p$, so the momentum transferred to the plate per photon is $\\Delta p_{\\text{ref}} = 2p$:
  $$F_{\\text{ref}} = (r N)(2p) = 2 r \\frac{P}{c}$$

Adding the two contributions (with $\\alpha + r = 1 \\implies \\alpha + 2r = 1 + r$):
$$F_{\\text{rad}} = (\\alpha + 2r)\\frac{P}{c} = (1 + r)\\frac{I A}{c} \\quad \\text{--- (Equation 1)}$$
Substituting $r = 0.20$, $P = 0.060\\text{ W}$, and $c = 3.0 \\times 10^8\\text{ m s}^{-1}$:
$$F_{\\text{rad}} = (1 + 0.20) \\times \\frac{0.060\\text{ W}}{3.0 \\times 10^8\\text{ m s}^{-1}} = 1.20 \\times 2.0 \\times 10^{-10}\\text{ N} = 2.4 \\times 10^{-10}\\text{ N}$$

---

**Part (b): Saturation Photoelectric Current ($i_{\\text{sat}}$)**
1. **Number of Incident Photons per Second ($N$):**
   $$N = \\frac{P \\lambda}{h c} = \\frac{0.060 \\times 4.0 \\times 10^{-7}}{(6.63 \\times 10^{-34}) \\times (3.0 \\times 10^8)} = \\frac{2.4 \\times 10^{-8}}{1.989 \\times 10^{-25}} \\approx 1.207 \\times 10^{17}\\text{ photons s}^{-1}$$
2. **Number of Photoelectrons Emitted per Second ($n_e$):**
   Since $\\alpha = 0.80$ of photons are absorbed and $\\eta = 0.025$ of absorbed photons eject an electron:
   $$n_e = \\eta (\\alpha N) = 0.025 \\times 0.80 \\times (1.207 \\times 10^{17}) = 0.020 \\times 1.207 \\times 10^{17} = 2.413 \\times 10^{15}\\text{ electrons s}^{-1}$$
3. **Saturation Photocurrent ($i_{\\text{sat}}$):**
   $$i_{\\text{sat}} = n_e e = (2.413 \\times 10^{15}\\text{ s}^{-1}) \\times (1.60 \\times 10^{-19}\\text{ C}) \\approx 3.86 \\times 10^{-4}\\text{ A} = 0.386\\text{ mA}$$
[/DERIVATION]

[RESULT]
$$F_{\\text{rad}} = (1 + r)\\frac{I A}{c} = 2.4 \\times 10^{-10}\\text{ N}, \\qquad i_{\\text{sat}} = \\eta \\alpha \\left(\\frac{P\\lambda}{hc}\\right) e = 0.386\\text{ mA}$$
[/RESULT]

[TIP]
**Radiation Pressure Extremes:**
- **Perfectly Absorbing Black Surface ($r = 0$):** $F = \\frac{P}{c}$ and radiation pressure $P_{\\text{rad}} = \\frac{I}{c}$.
- **Perfectly Reflecting Mirror ($r = 1$):** $F = \\frac{2P}{c}$ and radiation pressure $P_{\\text{rad}} = \\frac{2I}{c}$.
[/TIP]`,
  },

  {
    id: 'xii-11-comp-2',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'competitive',
    title: 'Serway & Jewett: Ratio of de Broglie Wavelengths ($\\lambda_e : \\lambda_p : \\lambda_\\alpha$) Under Three Regimes',
    sourceBadge: 'Serway & Jewett — Ch. 40',
    content: `[STATEMENT]
(*Adapted from Serway & Jewett, Physics for Scientists and Engineers*)
Compare the de Broglie wavelengths $\\lambda_e : \\lambda_p : \\lambda_\\alpha$ of an **electron** (mass $m_e$, charge $-e$), a **proton** (mass $m_p$, charge $+e$), and an **alpha particle** (mass $m_\\alpha = 4 m_p$, charge $q_\\alpha = +2e$) under three distinct experimental conditions:
(a) When all three particles move with the **same speed ($v$)**.
(b) When all three particles have the **same kinetic energy ($K$)**.
(c) When all three particles are accelerated from rest through the **same potential difference ($V$)**.
[/STATEMENT]

[DERIVATION]
Let us summarize the mass and charge ratios of the three particles:
- **Masses:** $m_e : m_p : m_\\alpha = m_e : m_p : 4 m_p$ (where $\\frac{m_p}{m_e} \\approx 1836$)
- **Charge magnitudes:** $|q_e| : |q_p| : |q_\\alpha| = e : e : 2e = 1 : 1 : 2$

---

**Case (a): Moving with the Same Speed ($v = \\text{constant}$)**
Using $\\lambda = \\frac{h}{m v}$, for constant $v$ we have $\\lambda \\propto \\frac{1}{m}$:
$$\\lambda_e : \\lambda_p : \\lambda_\\alpha = \\frac{1}{m_e} : \\frac{1}{m_p} : \\frac{1}{4 m_p}$$
Between proton and alpha particle specifically:
$$\\frac{\\lambda_p}{\\lambda_\\alpha} = \\frac{m_\\alpha}{m_p} = \\frac{4}{1} \\implies \\lambda_e > \\lambda_p > \\lambda_\\alpha \\quad (\\text{with } \\lambda_p : \\lambda_\\alpha = 4 : 1)$$

---

**Case (b): Having the Same Kinetic Energy ($K = \\text{constant}$)**
Using $\\lambda = \\frac{h}{\\sqrt{2 m K}}$, for constant $K$ we have $\\lambda \\propto \\frac{1}{\\sqrt{m}}$:
$$\\lambda_e : \\lambda_p : \\lambda_\\alpha = \\frac{1}{\\sqrt{m_e}} : \\frac{1}{\\sqrt{m_p}} : \\frac{1}{\\sqrt{4 m_p}} = \\sqrt{\\frac{m_p}{m_e}} : 1 : \\frac{1}{2}$$
Between proton and alpha particle specifically:
$$\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha}{m_p}} = \\sqrt{4} = 2 : 1 \\implies \\lambda_e > \\lambda_p > \\lambda_\\alpha \\quad (\\text{with } \\lambda_p : \\lambda_\\alpha = 2 : 1)$$

---

**Case (c): Accelerated Through the Same Potential Difference ($V = \\text{constant}$)**
Using $\\lambda = \\frac{h}{\\sqrt{2 m q V}}$, for constant $V$ we have $\\lambda \\propto \\frac{1}{\\sqrt{m q}}$:
$$\\lambda_e : \\lambda_p : \\lambda_\\alpha = \\frac{1}{\\sqrt{m_e e}} : \\frac{1}{\\sqrt{m_p e}} : \\frac{1}{\\sqrt{(4 m_p)(2e)}} = \\sqrt{\\frac{m_p}{m_e}} : 1 : \\frac{1}{2\\sqrt{2}}$$
Between proton and alpha particle specifically:
$$\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_p q_p}} = \\sqrt{\\frac{(4 m_p)(2e)}{m_p e}} = \\sqrt{8} = 2\\sqrt{2} : 1$$
And the numerical de Broglie wavelength formulas for a proton and an $\\alpha$-particle accelerated through $V$ volts are:
$$\\lambda_p = \\frac{0.0286}{\\sqrt{V}}\\text{ nm} = \\frac{0.286}{\\sqrt{V}}\\,\\text{\\AA}, \\qquad \\lambda_\\alpha = \\frac{0.0101}{\\sqrt{V}}\\text{ nm} = \\frac{0.101}{\\sqrt{V}}\\,\\text{\\AA}$$
[/DERIVATION]

[RESULT]
| Condition Held Constant | Scaling Law | Ratio $\\lambda_p : \\lambda_\\alpha$ | Overall Ordering |
| :--- | :--- | :--- | :--- |
| **(a) Same Speed ($v$)** | $\\lambda \\propto \\frac{1}{m}$ | $4 : 1$ | $\\lambda_e > \\lambda_p > \\lambda_\\alpha$ |
| **(b) Same Kinetic Energy ($K$)** | $\\lambda \\propto \\frac{1}{\\sqrt{m}}$ | $2 : 1$ | $\\lambda_e > \\lambda_p > \\lambda_\\alpha$ |
| **(c) Same Potential ($V$)** | $\\lambda \\propto \\frac{1}{\\sqrt{mq}}$ | $2\\sqrt{2} : 1$ | $\\lambda_e > \\lambda_p > \\lambda_\\alpha$ |
[/RESULT]

[TIP]
**What if a Neutron ($q = 0$) is Accelerated Through Potential $V$?** Trick question frequently asked in competitive exams! Since a neutron is electrically neutral ($q = 0$), an electric potential difference $V$ exerts **zero force** on it, so its speed and de Broglie wavelength $\\lambda_n = \\frac{h}{m_n v}$ remain **completely unchanged**!
[/TIP]`,
  },
];
