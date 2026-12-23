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
    blockType: 'comparison',
    blockLabel: 'CLASSIFICATION & COMPARISON',
    title: '11.5 Photoelectric Effect and Wave Theory of Light',
    sourceBadge: 'NCERT §11.5',
    pyqTag: 'CBSE 2–3M • Three Failures of Classical Wave Theory',
    content: `<div id="ch11-wave-failure" class="scroll-mt-32 c11-notes-lines">
<p>In classical electromagnetic wave theory, radiant energy spreads continuously over the entire wavefront and is absorbed steadily by free electrons from the oscillating electric field $\\vec{E}$.</p>
<p>This wave picture suffers <strong>three decisive failures</strong> when tested against photoelectric experiments:</p>
<p><strong>1. Intensity–Kinetic Energy Contradiction:</strong> Wave theory predicts larger intensity means larger electric-field amplitude $E_0$, transferring more energy so $K_{\\max}$ should rise with intensity; experimentally, $K_{\\max}$ is <strong>completely independent of intensity</strong>.</p>
<p><strong>2. Threshold Frequency Contradiction:</strong> Wave theory predicts that light of <em>any</em> frequency—if sufficiently intense—should eventually eject electrons; experimentally, <strong>zero emission occurs below $\\nu_0$</strong> regardless of intensity.</p>
<p><strong>3. Time-Lag Contradiction:</strong> Energy spread continuously over a wavefront would take hours for a single tiny atomic cross-section to accumulate $\\phi_0$; experimentally, emission is <strong>instantaneous ($&lt; 10^{-9}\\text{ s}$)</strong>.</p>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Observable Feature</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Wave Theory Prediction</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Experimental Observation</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Effect of Intensity $I$ on $K_{\\max}$</td>
<td class="px-3 py-2">$K_{\\max}$ should increase with $I$</td>
<td class="px-3 py-2"><strong>Independent of $I$</strong> (depends only on $\\nu$)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Threshold Frequency $\\nu_0$</td>
<td class="px-3 py-2">No threshold frequency should exist</td>
<td class="px-3 py-2"><strong>Zero emission for $\\nu &lt; \\nu_0$</strong> at any intensity</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Emission Time Lag $\\Delta t$</td>
<td class="px-3 py-2">Hours of delay for weak illumination</td>
<td class="px-3 py-2"><strong>Instantaneous</strong> ($&lt; 10^{-9}\\text{ s}$)</td>
</tr>
</tbody>
</table>
</div>`,
  },

  {
    id: 'xii-11-der-3',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: "11.6 Einstein's Photoelectric Equation",
    sourceBadge: 'NCERT §11.6',
    pyqTag: 'CBSE 3M • Eqs. (11.3)–(11.4) • Millikan Plot',
    content: `<div id="ch11-einstein" class="scroll-mt-32 c11-notes-lines">
<p><strong>Einstein's Quantum Postulate (1905):</strong> Radiant energy is emitted, propagated, and absorbed in discrete quanta called <strong>photons</strong>, each carrying energy $E = h\\nu$.</p>
<p>In photoelectric emission, a single free electron absorbs <strong>one entire photon</strong> in an elementary one-to-one collision.</p>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch11-einstein-eq">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Einstein's Photoelectric Equation, Threshold &amp; Stopping Potential</span>
</div>
<p>When an electron absorbs energy $h\\nu$, a minimum energy equal to the work function $\\phi_0$ frees it from the surface barrier, and the remainder becomes its maximum kinetic energy $K_{\\max}$:</p>

$$K_{\\max} = h\\nu - \\phi_0$$

<p>At the threshold frequency $\\nu = \\nu_0$ (threshold wavelength $\\lambda_0 = c/\\nu_0$), electrons just escape with zero kinetic energy ($K_{\\max} = 0$):</p>

$$\\begin{aligned}
0 &= h\\nu_0 - \\phi_0 \\\\[6pt]
\\implies \\phi_0 &= h\\nu_0 = \\frac{hc}{\\lambda_0}
\\end{aligned}$$

<p>Substituting $\\phi_0 = h\\nu_0$ and $K_{\\max} = e V_0$ yields Millikan's linear stopping-potential relation:</p>

$$\\begin{aligned}
e V_0 &= h\\nu - \\phi_0 = h(\\nu - \\nu_0) \\\\[6pt]
V_0 &= \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$K_{\\max} = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.3)">(11.3)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: J or eV &middot; Dimensions of $K_{\\max}$: $[M L^2 T^{-2}]$ &middot; $h$: $[M L^2 T^{-1}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$K_{\\max}$</dt><dd class="flux-where-desc">Maximum kinetic energy of photoelectrons <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$h$</dt><dd class="flux-where-desc">Planck's constant, $6.626 \\times 10^{-34}$ <span class="flux-where-unit">(J s)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\nu,\\ \\lambda$</dt><dd class="flux-where-desc">Incident frequency and wavelength <span class="flux-where-unit">(Hz, m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\phi_0$</dt><dd class="flux-where-desc">Work function of the emitter metal <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\nu_0,\\ \\lambda_0$</dt><dd class="flux-where-desc">Threshold frequency and wavelength <span class="flux-where-unit">(Hz, m)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.4)">(11.4)</span>
</div>
<div class="flux-key-eq-meta">Millikan's Linear Form &middot; $y = mx + c$ &middot; Universal Slope $h/e = 4.136 \\times 10^{-15}$ V s</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$h/e$</dt><dd class="flux-where-desc">Universal slope, independent of emitter metal <span class="flux-where-unit">(V s)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$-\\phi_0/e$</dt><dd class="flux-where-desc">Vertical ($V_0$-axis) intercept <span class="flux-where-unit">(V)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\nu_0$</dt><dd class="flux-where-desc">Horizontal ($\\nu$-axis) intercept <span class="flux-where-unit">(Hz)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Range of Electron Energies ($0 \\le K \\le K_{\\max}$):</strong> Electrons bound deeper below the surface lose extra energy in internal lattice collisions before escaping, emerging with kinetic energy less than $K_{\\max}$.</p>
<h3>How Einstein's Equation Explains All Four Laws</h3>
<p><strong>Linear $K_{\\max}$ vs. $\\nu$:</strong> $K_{\\max} = h\\nu - \\phi_0$ rises strictly linearly with $\\nu$ and has zero dependence on intensity.</p>
<p><strong>Sharp Threshold $\\nu_0$:</strong> Since $K_{\\max} \\ge 0$, emission requires $h\\nu \\ge \\phi_0$, i.e. $\\nu \\ge \\nu_0$, regardless of intensity.</p>
<p><strong>Photocurrent $\\propto$ Intensity:</strong> Higher intensity at fixed $\\nu$ delivers more photons per second—producing proportionally more one-to-one electron ejections.</p>
<p><strong>Instantaneous Emission:</strong> Absorption of one photon by one electron occurs in a single elementary collision without waiting for energy accumulation.</p>
</div>

${renderCh11DiagramHtml('fig_11_5_millikan_v0_vs_nu')}`,
  },

  {
    id: 'xii-11-der-4',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '11.7 Particle Nature of Light: The Photon',
    sourceBadge: 'NCERT §11.7',
    pyqTag: 'CBSE 2M • Six Photon Properties • Eqs. (11.5)–(11.6)',
    content: `<div id="ch11-photon" class="scroll-mt-32 c11-notes-lines">
<p>In interacting with matter, electromagnetic radiation behaves as discrete particle-like packets of energy called <strong>photons</strong>, summarized by six essential NCERT properties:</p>
<p><strong>1. Interaction &amp; Speed:</strong> Each photon travels through vacuum at $c = 3.0 \\times 10^8\\text{ m s}^{-1}$, independent of the motion of the light source.</p>
<p><strong>2. Energy &amp; Momentum:</strong> Each photon of frequency $\\nu$ and wavelength $\\lambda$ carries a definite quantum of energy $E$ and linear momentum $p$:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$E = h\\nu = \\frac{hc}{\\lambda}, \\qquad p = \\frac{h\\nu}{c} = \\frac{h}{\\lambda} = \\frac{E}{c}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.5)">(11.5)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: $E$ in J (or eV), $p$ in kg m s⁻¹ &middot; Dimensions: $[M L^2 T^{-2}]$, $[M L T^{-1}]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$E$</dt><dd class="flux-where-desc">Energy carried by a single photon <span class="flux-where-unit">(J or eV)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$p$</dt><dd class="flux-where-desc">Linear momentum of the photon <span class="flux-where-unit">(kg m s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$c$</dt><dd class="flux-where-desc">Speed of light in vacuum, $3.0 \\times 10^8$ <span class="flux-where-unit">(m s⁻¹)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>3. Intensity Dependence:</strong> All photons of a given frequency $\\nu$ carry identical energy $h\\nu$ and momentum $h/\\lambda$ independent of intensity; higher intensity raises only the <strong>photon flux</strong> (photons crossing unit area per second).</p>
<p><strong>4. Electrical Neutrality:</strong> Photons carry zero electric charge ($q = 0$) and are <strong>not deflected by electric or magnetic fields</strong>.</p>
<p><strong>5. Rest Mass:</strong> Photons have <strong>zero rest mass</strong> ($m_0 = 0$) and cannot exist at rest.</p>
<p><strong>6. Conservation in Collisions:</strong> In photon–particle collisions (e.g., Compton scattering), <strong>total energy and total momentum are conserved</strong>, whereas <strong>photon number need not be conserved</strong> (photons may be absorbed or newly created).</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$E\\text{ (in eV)} \\approx \\frac{1240}{\\lambda\\text{ (in nm)}} = \\frac{12400}{\\lambda\\text{ (in Å)}}, \\qquad N = \\frac{P}{E} = \\frac{P\\lambda}{hc}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.6)">(11.6)</span>
</div>
<div class="flux-key-eq-meta">CBSE Numerical Shortcuts &middot; $hc \\approx 1240\\text{ eV nm}$ &middot; $N$ in photons s⁻¹</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$P$</dt><dd class="flux-where-desc">Monochromatic source radiant power <span class="flux-where-unit">(W)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$N$</dt><dd class="flux-where-desc">Number of photons emitted per second <span class="flux-where-unit">(s⁻¹)</span></dd></div>
</dl>
</div>
</div>`,
  },

  {
    id: 'xii-11-der-5',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '11.8 Wave Nature of Matter (de Broglie Hypothesis)',
    sourceBadge: 'NCERT §11.8',
    pyqTag: 'CBSE 3M • Eqs. (11.7)–(11.10) • Matter Waves',
    content: `<div id="ch11-debroglie" class="scroll-mt-32 c11-notes-lines">
<p><strong>de Broglie Hypothesis (1924):</strong> Guided by nature's symmetry—since radiation shows both wave and particle character—Louis de Broglie proposed that every moving material particle carries an associated <strong>matter wave</strong> of wavelength $\\lambda$.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.7)">(11.7)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: m &middot; Dimensions of $\\lambda$: $[L]$ &middot; $h = 6.626 \\times 10^{-34}\\text{ J s}$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\lambda$</dt><dd class="flux-where-desc">de Broglie matter-wave wavelength <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$h$</dt><dd class="flux-where-desc">Planck's constant, $6.626 \\times 10^{-34}$ <span class="flux-where-unit">(J s)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$p$</dt><dd class="flux-where-desc">Linear momentum of the particle <span class="flux-where-unit">(kg m s⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$m,\\ v$</dt><dd class="flux-where-desc">Particle mass and non-relativistic speed <span class="flux-where-unit">(kg, m s⁻¹)</span></dd></div>
</dl>
</div>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch11-debroglie-v">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Wavelength in Terms of Kinetic Energy ($K$) &amp; Potential ($V$)</span>
</div>
<p>Consider a particle of mass $m$ and charge $q$ accelerated from rest through a potential difference $V$. Its kinetic energy $K = qV$ relates to linear momentum $p$ via $K = p^2 / (2m)$:</p>

$$\\begin{aligned}
K &= \\frac{p^2}{2m} = qV \\\\[6pt]
\\implies p &= \\sqrt{2mK} = \\sqrt{2mqV} \\\\[6pt]
\\lambda &= \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.8)">(11.8)</span>
</div>
<div class="flux-key-eq-meta">General Charged Particle &middot; SI Unit: m &middot; Dimensions: $[L]$</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$K$</dt><dd class="flux-where-desc">Kinetic energy of the particle <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$q$</dt><dd class="flux-where-desc">Magnitude of particle electric charge <span class="flux-where-unit">(C)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$V$</dt><dd class="flux-where-desc">Accelerating potential difference <span class="flux-where-unit">(V)</span></dd></div>
</dl>
</div>
</div>

<section class="flux-flowing-deriv mt-3" id="deriv-ch11-electron-shortcut">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Substitution &bull; Exact Accelerated-Electron Wavelength Formula</span>
</div>
<p>Substituting $h = 6.626 \\times 10^{-34}\\text{ J s}$, $m_e = 9.11 \\times 10^{-31}\\text{ kg}$, and $e = 1.602 \\times 10^{-19}\\text{ C}$ into Eq. (11.8):</p>

$$\\begin{aligned}
\\lambda_e &= \\frac{6.626 \\times 10^{-34}}{\\sqrt{2(9.11 \\times 10^{-31})(1.602 \\times 10^{-19})V}} \\\\[6pt]
          &= \\frac{1.227 \\times 10^{-9}}{\\sqrt{V}}\\text{ m} = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ Å}
\\end{aligned}$$
</section>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ Å}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.9)">(11.9)</span>
</div>
<div class="flux-key-eq-meta">Accelerated Electron Shortcut &middot; At $V = 100\\text{ V}$, $\\lambda_e = 0.123\\text{ nm}$ ($1.23\\text{ Å}$)</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$V$</dt><dd class="flux-where-desc">Accelerating potential applied to the electron <span class="flux-where-unit">(V)</span></dd></div>
</dl>
</div>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\lambda_{\\text{th}} = \\frac{h}{\\sqrt{3 m k_B T}}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (11.10)">(11.10)</span>
</div>
<div class="flux-key-eq-meta">Thermal Neutrons / Gas Molecules (CBSE &amp; NEET Reference) &middot; SI Unit: m</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$k_B$</dt><dd class="flux-where-desc">Boltzmann constant, $1.38 \\times 10^{-23}$ <span class="flux-where-unit">(J K⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$T$</dt><dd class="flux-where-desc">Absolute temperature in equilibrium <span class="flux-where-unit">(K)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>Why Macroscopic Objects Show No Observable Wave Nature</h3>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Moving Object</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Parameters</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">de Broglie Wavelength $\\lambda$</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Observability</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Bullet / Ball</td>
<td class="px-3 py-2">$m = 0.12\\text{ kg},\\ v = 20\\text{ m s}^{-1}$</td>
<td class="px-3 py-2 font-mono">$2.76 \\times 10^{-34}\\text{ m}$</td>
<td class="px-3 py-2">Vastly smaller than a nucleus ($\\sim 10^{-15}\\text{ m}$) — <strong>undetectable</strong></td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Accelerated Electron</td>
<td class="px-3 py-2">$V = 100\\text{ V}$</td>
<td class="px-3 py-2 font-mono">$0.123\\text{ nm}$ ($1.23\\text{ Å}$)</td>
<td class="px-3 py-2">Matches crystal atomic spacing ($\\sim 0.1\\text{ nm}$) — <strong>clear wave diffraction</strong></td>
</tr>
</tbody>
</table>
</div>

${renderCh11DiagramHtml('fig_11_6_debroglie_vs_inv_sqrt_v')}`,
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
    pyqTag: 'Final Revision Table & Constants Glossary (Strict Final Item)',
    content: `<p>Complete quick-revision reference for <strong>Class XII Chapter 11 (Dual Nature of Radiation and Matter)</strong> in exact rationalized NCERT 2026–27 sequence (§11.1–§11.8, strictly omitting Davisson–Germer).</p>

<div class="c11-notes-lines">
<h3>1. Master Chapter 11 Formula Table (Equations 11.1–11.10)</h3>
</div>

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
<tr><td class="px-3 py-2 font-semibold">Electron-Volt Conversion (11.1)</td><td class="px-3 py-2">$1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$</td><td class="px-3 py-2">$\\text{J}$ &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Stopping Potential &amp; $K_{\\max}$ (11.2)</td><td class="px-3 py-2">$K_{\\max} = \\dfrac{1}{2} m v_{\\max}^2 = e V_0$</td><td class="px-3 py-2">$\\text{J}$ (or eV) &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Einstein's Photoelectric Equation (11.3)</td><td class="px-3 py-2">$K_{\\max} = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\dfrac{1}{\\lambda} - \\dfrac{1}{\\lambda_0}\\right)$</td><td class="px-3 py-2">$\\text{J}$ (or eV) &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Millikan's $V_0$ vs. $\\nu$ Form (11.4)</td><td class="px-3 py-2">$V_0 = \\left(\\dfrac{h}{e}\\right)\\nu - \\dfrac{\\phi_0}{e}$ &nbsp;(slope $h/e$, intercept $-\\phi_0/e$)</td><td class="px-3 py-2">$\\text{V}$ &middot; $[M L^2 T^{-3} A^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Photon Energy &amp; Momentum (11.5)</td><td class="px-3 py-2">$E = h\\nu = \\dfrac{hc}{\\lambda},\\quad p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}$</td><td class="px-3 py-2">$\\text{J},\\ \\text{kg m s}^{-1}$ &middot; $[M L T^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">1240 Shortcut &amp; Photon Rate (11.6)</td><td class="px-3 py-2">$E\\text{ (eV)} \\approx \\dfrac{1240}{\\lambda\\text{ (nm)}},\\quad N = \\dfrac{P\\lambda}{hc}$</td><td class="px-3 py-2">$\\text{eV},\\ \\text{s}^{-1}$ &middot; $[T^{-1}]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">de Broglie Wavelength (11.7)</td><td class="px-3 py-2">$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$</td><td class="px-3 py-2">$\\text{m}$ &middot; $[L]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Charged Particle Wavelength (11.8)</td><td class="px-3 py-2">$\\lambda = \\dfrac{h}{\\sqrt{2mK}} = \\dfrac{h}{\\sqrt{2mqV}}$</td><td class="px-3 py-2">$\\text{m}$ &middot; $[L]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Electron Shortcut (11.9)</td><td class="px-3 py-2">$\\lambda_e = \\dfrac{1.227}{\\sqrt{V}}\\text{ nm} = \\dfrac{12.27}{\\sqrt{V}}\\text{ Å}$</td><td class="px-3 py-2">$\\text{nm}$ &middot; $[L]$</td></tr>
<tr><td class="px-3 py-2 font-semibold">Thermal de Broglie Wavelength (11.10)</td><td class="px-3 py-2">$\\lambda_{\\text{th}} = \\dfrac{h}{\\sqrt{3 m k_B T}}$</td><td class="px-3 py-2">$\\text{m}$ &middot; $[L]$</td></tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<h3>2. Essential Physical Constants &amp; Symbols Glossary (§11.1–11.8)</h3>
</div>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Symbol</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Quantity / Constant</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Value / Unit &amp; Dimensions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr><td class="px-3 py-1.5 font-mono">$h$</td><td class="px-3 py-1.5">Planck's constant</td><td class="px-3 py-1.5">$6.626 \\times 10^{-34}\\text{ J s}$ &middot; $[M L^2 T^{-1}]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$c$</td><td class="px-3 py-1.5">Speed of light in vacuum</td><td class="px-3 py-1.5">$3.0 \\times 10^8\\text{ m s}^{-1}$ &middot; $[L T^{-1}]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$e$</td><td class="px-3 py-1.5">Elementary charge</td><td class="px-3 py-1.5">$1.602 \\times 10^{-19}\\text{ C}$ &middot; $[A T]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$1\\text{ eV}$</td><td class="px-3 py-1.5">Electron-volt energy unit</td><td class="px-3 py-1.5">$1.602 \\times 10^{-19}\\text{ J}$ &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$m_e$</td><td class="px-3 py-1.5">Rest mass of electron</td><td class="px-3 py-1.5">$9.11 \\times 10^{-31}\\text{ kg}$ &middot; $[M]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$m_p$</td><td class="px-3 py-1.5">Rest mass of proton</td><td class="px-3 py-1.5">$1.67 \\times 10^{-27}\\text{ kg}$ &middot; $[M]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$hc$</td><td class="px-3 py-1.5">Photon energy–wavelength product</td><td class="px-3 py-1.5">$\\approx 1240\\text{ eV nm}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$h/e$</td><td class="px-3 py-1.5">Universal $V_0$–$\\nu$ slope</td><td class="px-3 py-1.5">$4.136 \\times 10^{-15}\\text{ V s}$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$\\phi_0$</td><td class="px-3 py-1.5">Work function of metal surface</td><td class="px-3 py-1.5">J or eV &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$\\nu_0,\\ \\lambda_0$</td><td class="px-3 py-1.5">Threshold frequency &amp; wavelength</td><td class="px-3 py-1.5">Hz ($[T^{-1}]$), m ($[L]$)</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$V_0$</td><td class="px-3 py-1.5">Stopping (cut-off) potential</td><td class="px-3 py-1.5">V ($[M L^2 T^{-3} A^{-1}]$)</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$K_{\\max}$</td><td class="px-3 py-1.5">Maximum photoelectron kinetic energy</td><td class="px-3 py-1.5">J or eV &middot; $[M L^2 T^{-2}]$</td></tr>
<tr><td class="px-3 py-1.5 font-mono">$\\lambda$</td><td class="px-3 py-1.5">de Broglie matter-wave wavelength</td><td class="px-3 py-1.5">m ($[L]$)</td></tr>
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
