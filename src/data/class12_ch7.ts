import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciDot,
  sciGrid,
  sciPanel,
  sciPill,
  sciResistorPath,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH7_DRIVE_LINK =
  'https://drive.google.com/drive/folders/physics-core-xii-ch7-notes';

const sampleCh7Wave = (
  x0: number,
  yBase: number,
  amp: number,
  periodPx: number,
  cycles: number,
  mode: 'sin' | 'cos' | 'neg-cos' | 'sin2'
) => {
  const steps = Math.round(cycles * 56);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * cycles;
    const th = 2 * Math.PI * t;
    const x = x0 + t * periodPx;
    let val = Math.sin(th);
    if (mode === 'cos') val = Math.cos(th);
    else if (mode === 'neg-cos') val = -Math.cos(th);
    else if (mode === 'sin2') val = Math.sin(th) * Math.sin(th);
    const y = yBase - amp * val;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

const sampleLcrCurve = (
  x0: number,
  x1: number,
  yZero: number,
  maxH: number,
  uMin: number,
  uMax: number,
  qFactor: number
) => {
  const steps = 80;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = uMin + (i / steps) * (uMax - uMin);
    const x = x0 + (i / steps) * (x1 - x0);
    const denom = Math.sqrt(1 + Math.pow(qFactor * (u - 1 / u), 2));
    const y = yZero - maxH / denom;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 7 (ALTERNATING CURRENT)
   ========================================================================== */
export const CLASS12_CH7_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  AC_MEAN_RMS_WAVEFORM: {
    caption:
      'Figure 7.1: (a) Sinusoidal alternating current $i(t) = I_m \\sin(\\omega t)$ showing half-cycle mean value $I_{\\text{avg}} = \\frac{2}{\\pi}I_m \\approx 0.637\\,I_m$, and (b) Squared current waveform $i^2(t) = I_m^2 \\sin^2(\\omega t)$ symmetrical about $\\frac{1}{2} I_m^2$, yielding $I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707\\,I_m$',
    svg: sciSvg(
      'c12-ch7-meanrms',
      `
      <!-- ==================== (a) HALF-CYCLE MEAN & RMS ==================== -->
      ${sciPanel(24, 24, 288, 312, '(a) AC Current i(t) = I<tspan baseline-shift="sub" font-size="75%">m</tspan> sin(ωt)', { accent: SCI_PALETTE.roseDark, titleW: 214 })}
      ${sciGrid(70, 88, 288, 258, 4, 4)}

      <!-- Shaded positive half cycle -->
      <path d="${sampleCh7Wave(70, 174, 70, 200, 0.5, 'sin')} L 170 174 Z" fill="#ffe4e6" fill-opacity="0.6" stroke="none"/>

      <!-- Axes -->
      <line x1="64" y1="174" x2="298" y2="174" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch7-meanrms-arr-slate)"/>
      <line x1="70" y1="264" x2="70" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch7-meanrms-arr-slate)"/>
      <text x="298" y="164" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">ωt</text>

      <!-- Full Sine Wave i(t) -->
      <path d="${sampleCh7Wave(70, 174, 70, 200, 1, 'sin')}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.6"/>

      <!-- Peak, RMS, Mean Levels -->
      <line x1="70" y1="104" x2="120" y2="104" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="64" y="108" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">I<tspan baseline-shift="sub" font-size="75%">m</tspan></text>

      <!-- RMS Level (0.707 * 70 = 49.5px above 174 => y = 124.5) -->
      <line x1="70" y1="124.5" x2="270" y2="124.5" stroke="${SCI_PALETTE.blue}" stroke-width="1.7" stroke-dasharray="5,3"/>
      <line x1="224" y1="100" x2="224" y2="124.5" stroke="${SCI_PALETTE.blue}" stroke-width="1.1" stroke-dasharray="2,2"/>
      ${sciPill(224, 90, 'I<tspan baseline-shift="sub" font-size="75%">rms</tspan> = 0.707 I<tspan baseline-shift="sub" font-size="75%">m</tspan>', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 112, h: 22, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Average Level (0.637 * 70 = 44.6px above 174 => y = 129.4) -->
      <line x1="70" y1="129.4" x2="170" y2="129.4" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" stroke-dasharray="3,2"/>
      <line x1="120" y1="129.4" x2="120" y2="210" stroke="${SCI_PALETTE.emerald}" stroke-width="1.1" stroke-dasharray="2,2"/>
      ${sciPill(120, 222, 'I<tspan baseline-shift="sub" font-size="75%">avg</tspan> = 0.637 I<tspan baseline-shift="sub" font-size="75%">m</tspan>', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 112, h: 22, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Half and Full Period Ticks -->
      <text x="170" y="191" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">π (T/2)</text>
      <text x="270" y="191" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">2π (T)</text>

      ${sciPill(168, 302, 'I<tspan baseline-shift="sub" font-size="75%">avg, half</tspan> = (2/π) I<tspan baseline-shift="sub" font-size="75%">m</tspan>', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 162, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) SQUARED WAVEFORM i^2(t) ==================== -->
      ${sciPanel(328, 24, 288, 312, '(b) Squared i²(t) = I<tspan baseline-shift="sub" font-size="75%">m</tspan>² sin²(ωt)', { accent: SCI_PALETTE.blueDark, titleW: 226 })}
      ${sciGrid(376, 88, 590, 244, 4, 4)}

      <!-- Shaded area under sin^2(omega t) -->
      <path d="${sampleCh7Wave(376, 244, 128, 200, 1, 'sin2')} L 576 244 Z" fill="url(#c12-ch7-meanrms-grad-area-blue)" stroke="none"/>

      <!-- Axes -->
      <line x1="370" y1="244" x2="600" y2="244" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch7-meanrms-arr-slate)"/>
      <line x1="376" y1="252" x2="376" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch7-meanrms-arr-slate)"/>
      <text x="600" y="234" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">ωt</text>

      <!-- sin^2 Curve -->
      <path d="${sampleCh7Wave(376, 244, 128, 200, 1, 'sin2')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.6"/>

      <!-- Peak & Mean 1/2 I_m^2 Reference Lines -->
      <line x1="376" y1="116" x2="526" y2="116" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="370" y="120" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">I<tspan baseline-shift="sub" font-size="75%">m</tspan>²</text>

      <line x1="376" y1="180" x2="584" y2="180" stroke="${SCI_PALETTE.rose}" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="370" y="184" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">½I<tspan baseline-shift="sub" font-size="75%">m</tspan>²</text>

      ${sciPill(486, 88, '⟨i²⟩ = ½ I<tspan baseline-shift="sub" font-size="75%">m</tspan>²  ⇒  I<tspan baseline-shift="sub" font-size="75%">rms</tspan> = I<tspan baseline-shift="sub" font-size="75%">m</tspan> / √2', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 186, h: 24, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <text x="476" y="261" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">π (T/2)</text>
      <text x="576" y="261" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">2π (T)</text>

      ${sciPill(472, 302, 'Symmetric about ½ I<tspan baseline-shift="sub" font-size="75%">m</tspan>² over T', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 182, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  AC_PURE_RESISTOR: {
    caption:
      'Figure 7.2: AC Voltage Applied to a Pure Resistor $R$ — (a) Circuit diagram, (b) Phasor diagram showing $\\vec{V}$ and $\\vec{I}$ collinear (in phase, $\\phi = 0^\\circ$), and (c) Waveforms of $v(t)$ and $i(t)$ reaching peaks and zeros simultaneously',
    svg: sciSvg(
      'c12-ch7-purer',
      `
      <!-- ==================== (a) CIRCUIT ==================== -->
      ${sciPanel(24, 24, 186, 312, '(a) Pure Resistor R', { accent: SCI_PALETTE.ink, titleW: 150 })}
      <line x1="56" y1="226" x2="56" y2="118" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      ${sciResistorPath(56, 118, 178, 118, { bodyLen: 72, peaks: 5, amp: 9.5, stroke: SCI_PALETTE.ink, strokeWidth: 2.3 })}
      <line x1="178" y1="118" x2="178" y2="226" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="56" y1="226" x2="178" y2="226" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="117" cy="226" r="18" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 106 226 Q 111.5 215 117 226 T 128 226" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <text x="117" y="92" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">R</text>
      ${sciPill(117, 294, 'v = v<tspan baseline-shift="sub" font-size="75%">m</tspan> sin(ωt)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 126, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) PHASOR DIAGRAM ==================== -->
      ${sciPanel(227, 24, 186, 312, '(b) Phasor (ϕ = 0°)', { accent: SCI_PALETTE.blueDark, titleW: 150 })}
      <line x1="250" y1="216" x2="394" y2="216" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch7-purer-arr-muted)"/>
      <line x1="268" y1="254" x2="268" y2="86" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch7-purer-arr-muted)"/>

      <!-- Collinear Phasors V and I -->
      <line x1="268" y1="216" x2="378" y2="128" stroke="${SCI_PALETTE.blue}" stroke-width="3" marker-end="url(#c12-ch7-purer-arr-blue)"/>
      <line x1="268" y1="216" x2="338" y2="160" stroke="${SCI_PALETTE.rose}" stroke-width="3.2" marker-end="url(#c12-ch7-purer-arr-rose)"/>
      <text x="386" y="118" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V⃗</text>
      <text x="328" y="146" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I⃗</text>
      <path d="M 310 216 A 42 42 0 0 0 301 190" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="324" y="202" font-family="${SCI_FONT_SERIF}" font-size="14" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ωt</text>

      ${sciPill(320, 294, 'V⃗ & I⃗ in Phase (ϕ = 0°)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 152, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (c) WAVEFORMS ==================== -->
      ${sciPanel(430, 24, 186, 312, '(c) Waves in Phase', { accent: SCI_PALETTE.emeraldDark, titleW: 150 })}
      ${sciGrid(458, 92, 594, 246, 3, 4)}
      <line x1="450" y1="168" x2="598" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch7-purer-arr-slate)"/>
      <line x1="458" y1="252" x2="458" y2="82" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch7-purer-arr-slate)"/>

      <path d="${sampleCh7Wave(458, 168, 60, 134, 1, 'sin')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.6"/>
      <path d="${sampleCh7Wave(458, 168, 36, 134, 1, 'sin')}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.3" stroke-dasharray="5,3"/>
      <text x="492" y="98" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v(t)</text>
      <text x="492" y="150" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">i(t)</text>

      ${sciPill(523, 294, 'P = V<tspan baseline-shift="sub" font-size="75%">rms</tspan> I<tspan baseline-shift="sub" font-size="75%">rms</tspan> = I<tspan baseline-shift="sub" font-size="75%">rms</tspan>² R', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 154, h: 25, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  AC_PURE_INDUCTOR: {
    caption:
      'Figure 7.3: AC Voltage Applied to a Pure Inductor $L$ — (a) Inductive circuit with $X_L = \\omega L$, (b) Phasor diagram showing current $\\vec{I}$ lagging voltage $\\vec{V}$ by $\\frac{\\pi}{2}$ ($90^\\circ$), and (c) Waveforms of $v(t) = v_m \\sin(\\omega t)$ and $i(t) = i_m \\sin(\\omega t - \\frac{\\pi}{2})$',
    svg: sciSvg(
      'c12-ch7-purel',
      `
      <!-- ==================== (a) CIRCUIT ==================== -->
      ${sciPanel(24, 24, 186, 312, '(a) Pure Inductor L', { accent: SCI_PALETTE.ink, titleW: 150 })}
      <line x1="56" y1="226" x2="56" y2="122" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="56" y1="122" x2="76" y2="122" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 76 122 A 13.5 18 0 0 1 103 122 A 13.5 18 0 0 1 130 122 A 13.5 18 0 0 1 157 122" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.8"/>
      <line x1="157" y1="122" x2="178" y2="122" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="178" y1="122" x2="178" y2="226" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="56" y1="226" x2="178" y2="226" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="117" cy="226" r="18" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 106 226 Q 111.5 215 117 226 T 128 226" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <text x="117" y="88" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">L  (X<tspan baseline-shift="sub" font-size="75%">L</tspan> = ωL)</text>
      ${sciPill(117, 294, 'ε<tspan baseline-shift="sub" font-size="75%">L</tspan> = −L (di / dt)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 138, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) PHASOR (I LAGS V BY 90°) ==================== -->
      ${sciPanel(227, 24, 186, 312, '(b) I⃗ Lags V⃗ by π/2', { accent: SCI_PALETTE.roseDark, titleW: 150 })}
      <line x1="246" y1="168" x2="394" y2="168" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch7-purel-arr-muted)"/>
      <line x1="286" y1="258" x2="286" y2="82" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch7-purel-arr-muted)"/>

      <!-- V in Q1 (+35 deg), I in Q4 (-55 deg) -->
      <line x1="286" y1="168" x2="368" y2="110" stroke="${SCI_PALETTE.blue}" stroke-width="3" marker-end="url(#c12-ch7-purel-arr-blue)"/>
      <text x="378" y="106" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V⃗</text>

      <line x1="286" y1="168" x2="334" y2="236" stroke="${SCI_PALETTE.rose}" stroke-width="3" marker-end="url(#c12-ch7-purel-arr-rose)"/>
      <text x="346" y="252" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I⃗</text>

      <!-- Exact 90 deg right angle symbol -->
      <polyline points="299,159 308,172 295,181" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="330" y="186" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">90°</text>

      ${sciPill(320, 294, 'I⃗ at (ωt − π/2)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 132, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (c) WAVEFORMS ==================== -->
      ${sciPanel(430, 24, 186, 312, '(c) i = −i<tspan baseline-shift="sub" font-size="75%">m</tspan> cos(ωt)', { accent: SCI_PALETTE.blueDark, titleW: 150 })}
      ${sciGrid(458, 92, 594, 246, 3, 4)}
      <line x1="450" y1="168" x2="598" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch7-purel-arr-slate)"/>
      <line x1="458" y1="252" x2="458" y2="82" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch7-purel-arr-slate)"/>

      <path d="${sampleCh7Wave(458, 168, 58, 134, 1, 'sin')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.6"/>
      <path d="${sampleCh7Wave(458, 168, 42, 134, 1, 'neg-cos')}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.3" stroke-dasharray="5,3"/>
      <text x="492" y="98" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v(t)</text>
      <text x="530" y="118" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">i(t)</text>

      ${sciPill(523, 294, 'Average Power  P<tspan baseline-shift="sub" font-size="75%">L</tspan> = 0', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 148, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  AC_PURE_CAPACITOR: {
    caption:
      'Figure 7.4: AC Voltage Applied to a Pure Capacitor $C$ — (a) Capacitive circuit with $X_C = \\frac{1}{\\omega C}$, (b) Phasor diagram showing current $\\vec{I}$ leading voltage $\\vec{V}$ by $\\frac{\\pi}{2}$ ($90^\\circ$), and (c) Waveforms of $v(t) = v_m \\sin(\\omega t)$ and $i(t) = i_m \\sin(\\omega t + \\frac{\\pi}{2})$',
    svg: sciSvg(
      'c12-ch7-purec',
      `
      <!-- ==================== (a) CIRCUIT ==================== -->
      ${sciPanel(24, 24, 186, 312, '(a) Pure Capacitor C', { accent: SCI_PALETTE.ink, titleW: 150 })}
      <polyline points="56,226 56,120 108,120" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <line x1="108" y1="98" x2="108" y2="142" stroke="${SCI_PALETTE.blue}" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="126" y1="98" x2="126" y2="142" stroke="${SCI_PALETTE.blue}" stroke-width="3.6" stroke-linecap="round"/>
      <polyline points="126,120 178,120 178,226 56,226" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="117" cy="226" r="18" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 106 226 Q 111.5 215 117 226 T 128 226" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <text x="117" y="84" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">C  (X<tspan baseline-shift="sub" font-size="75%">C</tspan> = 1/ωC)</text>
      ${sciPill(117, 294, 'q(t) = C v<tspan baseline-shift="sub" font-size="75%">m</tspan> sin(ωt)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 146, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) PHASOR (I LEADS V BY 90°) ==================== -->
      ${sciPanel(227, 24, 186, 312, '(b) I⃗ Leads V⃗ by π/2', { accent: SCI_PALETTE.roseDark, titleW: 150 })}
      <line x1="246" y1="216" x2="394" y2="216" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch7-purec-arr-muted)"/>
      <line x1="316" y1="252" x2="316" y2="82" stroke="${SCI_PALETTE.muted}" stroke-width="1.6" marker-end="url(#c12-ch7-purec-arr-muted)"/>

      <!-- V in Q1, I leading +90 deg in Q2 -->
      <line x1="316" y1="216" x2="386" y2="167" stroke="${SCI_PALETTE.blue}" stroke-width="3" marker-end="url(#c12-ch7-purec-arr-blue)"/>
      <text x="394" y="160" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V⃗</text>

      <line x1="316" y1="216" x2="269" y2="148" stroke="${SCI_PALETTE.rose}" stroke-width="3" marker-end="url(#c12-ch7-purec-arr-rose)"/>
      <text x="262" y="136" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I⃗</text>

      <!-- Exact 90 deg right angle symbol -->
      <polyline points="329,207 320,194 307,203" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="326" y="182" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">90°</text>

      ${sciPill(320, 294, 'I⃗ at (ωt + π/2)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 132, h: 25, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (c) WAVEFORMS ==================== -->
      ${sciPanel(430, 24, 186, 312, '(c) i = +i<tspan baseline-shift="sub" font-size="75%">m</tspan> cos(ωt)', { accent: SCI_PALETTE.blueDark, titleW: 150 })}
      ${sciGrid(458, 92, 594, 246, 3, 4)}
      <line x1="450" y1="168" x2="598" y2="168" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch7-purec-arr-slate)"/>
      <line x1="458" y1="252" x2="458" y2="82" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-end="url(#c12-ch7-purec-arr-slate)"/>

      <path d="${sampleCh7Wave(458, 168, 58, 134, 1, 'sin')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.6"/>
      <path d="${sampleCh7Wave(458, 168, 42, 134, 1, 'cos')}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.3" stroke-dasharray="5,3"/>
      <text x="498" y="100" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">v(t)</text>
      <text x="472" y="114" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">i(t)</text>

      ${sciPill(523, 294, 'Average Power  P<tspan baseline-shift="sub" font-size="75%">C</tspan> = 0', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 148, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  LCR_SERIES_PHASOR_IMPEDANCE: {
    caption:
      'Figure 7.5: Series LCR AC Circuit — (a) Phasor addition of $\\vec{V}_R$ (along $\\vec{I}$), $\\vec{V}_L$ ($+90^\\circ$), and $\\vec{V}_C$ ($-90^\\circ$) yielding resultant $\\vec{V}$, and (b) Right-angled Impedance Triangle with hypotenuse $Z = \\sqrt{R^2 + (X_C - X_L)^2}$ and phase angle $\\phi$',
    svg: sciSvg(
      'c12-ch7-lcrphasor',
      `
      <!-- ==================== (a) SERIES LCR PHASOR DIAGRAM ==================== -->
      ${sciPanel(24, 24, 310, 312, '(a) Series LCR Voltage Phasor Diagram', { accent: SCI_PALETTE.blueDark, titleW: 238 })}

      <!-- Horizontal axis & V_R, I -->
      <line x1="68" y1="158" x2="312" y2="158" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="68" y1="158" x2="294" y2="158" stroke="${SCI_PALETTE.rose}" stroke-width="2.2" marker-end="url(#c12-ch7-lcrphasor-arr-rose)"/>
      <text x="310" y="162" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I⃗</text>

      <line x1="68" y1="158" x2="220" y2="158" stroke="${SCI_PALETTE.emerald}" stroke-width="3.2" marker-end="url(#c12-ch7-lcrphasor-arr-emerald)"/>
      <text x="148" y="142" font-family="${SCI_FONT_SERIF}" font-size="15" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">V⃗_{R} = I⃗ R</text>

      <!-- Vertical V_L (+90) and V_C (-90, drawn for X_C > X_L) -->
      <line x1="68" y1="158" x2="68" y2="86" stroke="${SCI_PALETTE.ink}" stroke-width="2.4" marker-end="url(#c12-ch7-lcrphasor-arr-slate)"/>
      <text x="116" y="96" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">V⃗_{L} (+90°)</text>

      <line x1="68" y1="158" x2="68" y2="300" stroke="${SCI_PALETTE.blue}" stroke-width="2.2" marker-end="url(#c12-ch7-lcrphasor-arr-blue)"/>
      <text x="118" y="302" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V⃗_{C} (−90°)</text>

      <!-- Net reactive voltage (V_C + V_L) -->
      <line x1="68" y1="158" x2="68" y2="246" stroke="${SCI_PALETTE.rose}" stroke-width="3.2" marker-end="url(#c12-ch7-lcrphasor-arr-rose)"/>
      ${sciPill(114, 214, 'V⃗_{C} + V⃗_{L}', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 72, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Dashed Rectangle Completion & Resultant V -->
      <line x1="220" y1="158" x2="220" y2="246" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="68" y1="246" x2="220" y2="246" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="68" y1="158" x2="220" y2="246" stroke="${SCI_PALETTE.blue}" stroke-width="3.2" marker-end="url(#c12-ch7-lcrphasor-arr-blue)"/>
      ${sciPill(224, 270, 'V⃗  (V = I Z)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 94, h: 24, fontSize: 14, fontFamily: SCI_FONT_SERIF })}

      <!-- Phase angle phi -->
      <path d="M 118 158 A 50 50 0 0 1 112 182" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <text x="130" y="178" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ϕ</text>

      <!-- ==================== (b) IMPEDANCE TRIANGLE ==================== -->
      ${sciPanel(350, 24, 266, 312, '(b) Impedance Triangle', { accent: SCI_PALETTE.emeraldDark, titleW: 174 })}
      <text x="483" y="84" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Z = √[R² + (X<tspan baseline-shift="sub" font-size="75%">C</tspan> − X<tspan baseline-shift="sub" font-size="75%">L</tspan>)²]</text>

      <polygon points="374,126 534,126 534,234" fill="#eff6ff" fill-opacity="0.62" stroke="${SCI_PALETTE.ink}" stroke-width="2.4"/>
      <polyline points="520,126 520,140 534,140" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>

      <text x="454" y="116" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Resistance R</text>
      <text x="542" y="186" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">|X<tspan baseline-shift="sub" font-size="75%">C</tspan> − X<tspan baseline-shift="sub" font-size="75%">L</tspan>|</text>
      ${sciPill(438, 196, 'Impedance Z', { color: SCI_PALETTE.blueDark, bg: '#ffffff', border: '#93c5fd', w: 94, h: 22, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <path d="M 424 126 A 50 50 0 0 1 416 153" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <text x="434" y="148" font-family="${SCI_FONT_SERIF}" font-size="15" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ϕ</text>

      ${sciPill(483, 274, 'tanϕ = (X<tspan baseline-shift="sub" font-size="75%">C</tspan> − X<tspan baseline-shift="sub" font-size="75%">L</tspan>)/R,  cosϕ = R/Z', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 228, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      <text x="483" y="308" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">(X<tspan baseline-shift="sub" font-size="75%">C</tspan>&gt;X<tspan baseline-shift="sub" font-size="75%">L</tspan>: Capacitive | X<tspan baseline-shift="sub" font-size="75%">L</tspan>&gt;X<tspan baseline-shift="sub" font-size="75%">C</tspan>: Inductive)</text>
    `
    ),
  },

  LCR_RESONANCE_CURVE: {
    caption:
      'Figure 7.6: Series LCR Resonance Curves (Current amplitude $i_m$ vs. angular frequency $\\omega$) for $R_1 < R_2$ — peak current occurs at resonant angular frequency $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ where $X_L = X_C$ and $Z_{\\min} = R$',
    svg: sciSvg(
      'c12-ch7-resonance',
      `
      <!-- Plot Grid -->
      ${sciGrid(94, 52, 580, 268, 6, 4)}

      <!-- Axes -->
      <line x1="94" y1="268" x2="594" y2="268" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch7-resonance-arr-slate)"/>
      <text x="588" y="316" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">Angular Frequency ω (rad s⁻¹)</text>

      <line x1="94" y1="268" x2="94" y2="42" stroke="${SCI_PALETTE.ink}" stroke-width="2.2" marker-end="url(#c12-ch7-resonance-arr-slate)"/>
      <text x="84" y="48" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">i<tspan baseline-shift="sub" font-size="75%">m</tspan> (A)</text>

      <!-- Resonant Frequency Vertical Marker (u = 1 => x = 94 + ((1 - 0.35)/(1.75 - 0.35))*(570-94) = 94 + 221 = 315) -->
      <line x1="315" y1="68" x2="315" y2="268" stroke="${SCI_PALETTE.rose}" stroke-width="1.8" stroke-dasharray="5,3"/>
      ${sciDot(315, 68, SCI_PALETTE.rose, 4.8)}
      ${sciDot(315, 184, SCI_PALETTE.blue, 4.8)}

      <!-- Resonance Curves (Exact LCR Response: u in [0.35, 1.75] across x in [94, 570]) -->
      <path d="${sampleLcrCurve(94, 570, 268, 200, 0.35, 1.75, 4.8)}" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="3"/>
      <path d="${sampleLcrCurve(94, 570, 268, 84, 0.35, 1.75, 1.8)}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.4" stroke-dasharray="6,3"/>

      <!-- Left Y-axis Peak Guides -->
      <line x1="94" y1="68" x2="315" y2="68" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <text x="86" y="72" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">i<tspan baseline-shift="sub" font-size="75%">max,1</tspan></text>

      <line x1="94" y1="184" x2="315" y2="184" stroke="${SCI_PALETTE.light}" stroke-width="1.3" stroke-dasharray="4,3"/>
      <text x="86" y="188" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">i<tspan baseline-shift="sub" font-size="75%">max,2</tspan></text>

      <!-- Curve Labels in Clean Pills -->
      ${sciPill(446, 86, 'Small R₁  (Sharp Peak, i<tspan baseline-shift="sub" font-size="75%">max,1</tspan> = v<tspan baseline-shift="sub" font-size="75%">m</tspan>/R₁)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 204, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(472, 162, 'Larger R₂ &gt; R₁  (i<tspan baseline-shift="sub" font-size="75%">max,2</tspan> = v<tspan baseline-shift="sub" font-size="75%">m</tspan>/R₂)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 196, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}

      <!-- Phase Behaviour Region Notes -->
      ${sciPill(188, 130, 'ω &lt; ω₀: Capacitive (X<tspan baseline-shift="sub" font-size="75%">C</tspan> &gt; X<tspan baseline-shift="sub" font-size="75%">L</tspan>)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 158, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(474, 232, 'ω &gt; ω₀: Inductive (X<tspan baseline-shift="sub" font-size="75%">L</tspan> &gt; X<tspan baseline-shift="sub" font-size="75%">C</tspan>)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 158, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Bottom Resonant Angular Frequency Marker -->
      ${sciPill(315, 294, 'ω₀ = 1/√(LC)   (X<tspan baseline-shift="sub" font-size="75%">L</tspan> = X<tspan baseline-shift="sub" font-size="75%">C</tspan>,  Z<tspan baseline-shift="sub" font-size="75%">min</tspan> = R)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 230, h: 25, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  POWER_FACTOR_WATTLESS_CURRENT: {
    caption:
      'Figure 7.7: Average Power & Power Factor ($\\cos\\phi = R/Z$) in an AC Circuit — Resolution of Current Phasor $\\vec{I}_{\\text{rms}}$ into In-Phase Active Component $I_{\\text{rms}} \\cos\\phi$ along $\\vec{V}_{\\text{rms}}$ (delivering average power $P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 R$) and Quadrature Component $I_{\\text{rms}} \\sin\\phi$ perpendicular to $\\vec{V}_{\\text{rms}}$',
    svg: sciSvg(
      'c12-ch7-powerfactor',
      `
      <!-- Voltage Phasor V_rms -->
      <line x1="84" y1="114" x2="366" y2="114" stroke="${SCI_PALETTE.blue}" stroke-width="3.2" marker-end="url(#c12-ch7-powerfactor-arr-blue)"/>
      <text x="382" y="119" font-family="${SCI_FONT_SERIF}" font-size="16" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V⃗_{rms}</text>

      <!-- Active Component I_rms cos(phi) -->
      <line x1="84" y1="114" x2="266" y2="114" stroke="${SCI_PALETTE.emerald}" stroke-width="3.4" marker-end="url(#c12-ch7-powerfactor-arr-emerald)"/>
      ${sciPill(188, 82, 'In-Phase Active:  I<tspan baseline-shift="sub" font-size="75%">rms</tspan> cosϕ', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 186, h: 26, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Dashed Rectangular Projections -->
      <line x1="266" y1="114" x2="266" y2="242" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="84" y1="242" x2="266" y2="242" stroke="${SCI_PALETTE.light}" stroke-width="1.5" stroke-dasharray="4,3"/>

      <!-- Resultant Current Phasor I_rms -->
      <line x1="84" y1="114" x2="266" y2="242" stroke="${SCI_PALETTE.rose}" stroke-width="3.2" marker-end="url(#c12-ch7-powerfactor-arr-rose)"/>
      ${sciPill(208, 178, 'I⃗_{rms}', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 50, h: 24, fontSize: 15, fontFamily: SCI_FONT_SERIF })}

      <!-- Quadrature Component I_rms sin(phi) -->
      <line x1="84" y1="114" x2="84" y2="242" stroke="${SCI_PALETTE.amber}" stroke-width="3" marker-end="url(#c12-ch7-powerfactor-arr-amber)"/>
      <rect x="70" y="264" width="234" height="27" rx="13.5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
      <text x="187" y="282" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Quadrature:  I_{rms} sinϕ  (⊥ V⃗_{rms})</text>

      <!-- Phase angle phi -->
      <path d="M 140 114 A 56 56 0 0 1 130 146" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <text x="150" y="140" font-family="${SCI_FONT_SERIF}" font-size="15.5" font-style="italic" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">ϕ</text>

      <!-- Right Summary Panel -->
      ${sciPanel(406, 56, 208, 240, 'AC Power Summary', { accent: SCI_PALETTE.ink, titleW: 176 })}

      <rect x="422" y="102" width="176" height="48" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="510" y="131" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">P = V<tspan baseline-shift="sub" font-size="75%">rms</tspan> I<tspan baseline-shift="sub" font-size="75%">rms</tspan> cosϕ</text>

      <rect x="422" y="162" width="176" height="48" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="510" y="191" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Power Factor: cosϕ = R / Z</text>

      <rect x="422" y="222" width="176" height="48" rx="8" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
      <text x="510" y="251" font-family="${SCI_FONT_SERIF}" font-size="14.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Active Power: P = I<tspan baseline-shift="sub" font-size="75%">rms</tspan>² R</text>
    `
    ),
  },

  TRANSFORMER_CORE_DIAGRAM: {
    caption:
      'Figure 7.8: Laminated Soft-Iron Core Transformer — Primary coil ($N_p$ turns) and Secondary coil ($N_s$ turns) linked by common magnetic flux $\\vec{\\Phi}_B$, satisfying $\\frac{V_s}{V_p} = \\frac{I_p}{I_s} = \\frac{N_s}{N_p}$',
    svg: sciSvg(
      'c12-ch7-transformer',
      `
      <!-- Laminated Shaded Soft-Iron Core -->
      <rect x="128" y="66" width="218" height="202" rx="8" fill="url(#c12-ch7-transformer-grad-metal)" stroke="${SCI_PALETTE.ink}" stroke-width="2.6"/>
      <!-- Lamination Strip Details along top & bottom yokes -->
      <line x1="138" y1="73" x2="336" y2="73" stroke="${SCI_PALETTE.light}" stroke-width="1"/>
      <line x1="138" y1="261" x2="336" y2="261" stroke="${SCI_PALETTE.light}" stroke-width="1"/>
      <rect x="174" y="112" width="126" height="110" rx="5" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="2.2"/>

      <!-- Mutual Magnetic Flux Loop Phi_B(t) -->
      <rect x="151" y="89" width="172" height="156" rx="5" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2.2" stroke-dasharray="6,4"/>
      <line x1="218" y1="89" x2="262" y2="89" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch7-transformer-arr-emerald)"/>
      <line x1="262" y1="245" x2="218" y2="245" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4" marker-end="url(#c12-ch7-transformer-arr-emerald)"/>

      ${sciPill(237, 46, 'Mutual Flux  Φ<tspan baseline-shift="sub" font-size="75%">B</tspan>(t)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 136, h: 24, fontSize: 13.5, fontFamily: SCI_FONT_SERIF })}
      ${sciPill(237, 298, 'Laminated Soft-Iron Core', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 174, h: 24, fontSize: 12.5, fontFamily: SCI_FONT_SANS })}

      <!-- Primary Windings on Left Limb (N_p) -->
      <g stroke="${SCI_PALETTE.rose}" stroke-width="2.8" fill="none" stroke-linecap="round">
        <line x1="68" y1="122" x2="128" y2="122"/>
        <line x1="128" y1="124" x2="174" y2="136"/>
        <line x1="128" y1="148" x2="174" y2="160"/>
        <line x1="128" y1="172" x2="174" y2="184"/>
        <line x1="128" y1="196" x2="174" y2="208"/>
        <line x1="68" y1="212" x2="128" y2="212"/>
      </g>
      <circle cx="68" cy="167" r="16" fill="#ffffff" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <path d="M 58 167 Q 63 157 68 167 T 78 167" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.2"/>
      <text x="68" y="106" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Primary (N<tspan baseline-shift="sub" font-size="75%">p</tspan>)</text>
      <text x="68" y="236" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">V<tspan baseline-shift="sub" font-size="75%">p</tspan>, I<tspan baseline-shift="sub" font-size="75%">p</tspan></text>

      <!-- Secondary Windings on Right Limb (N_s) -->
      <g stroke="${SCI_PALETTE.blue}" stroke-width="2.6" fill="none" stroke-linecap="round">
        <line x1="346" y1="118" x2="394" y2="118"/>
        <line x1="300" y1="122" x2="346" y2="132"/>
        <line x1="300" y1="138" x2="346" y2="148"/>
        <line x1="300" y1="154" x2="346" y2="164"/>
        <line x1="300" y1="170" x2="346" y2="180"/>
        <line x1="300" y1="186" x2="346" y2="196"/>
        <line x1="300" y1="202" x2="346" y2="212"/>
        <line x1="346" y1="214" x2="394" y2="214"/>
      </g>
      ${sciDot(394, 118, SCI_PALETTE.blue, 4)}
      ${sciDot(394, 214, SCI_PALETTE.blue, 4)}
      <text x="388" y="102" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Secondary (N<tspan baseline-shift="sub" font-size="75%">s</tspan>)</text>
      <text x="388" y="238" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V<tspan baseline-shift="sub" font-size="75%">s</tspan>, I<tspan baseline-shift="sub" font-size="75%">s</tspan></text>

      <!-- Right Equations Panel -->
      ${sciPanel(426, 52, 190, 256, 'Transformer Equations', { accent: SCI_PALETTE.ink, titleW: 168 })}

      <rect x="438" y="96" width="166" height="44" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
      <text x="521" y="123" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">V<tspan baseline-shift="sub" font-size="75%">s</tspan> / V<tspan baseline-shift="sub" font-size="75%">p</tspan> = N<tspan baseline-shift="sub" font-size="75%">s</tspan> / N<tspan baseline-shift="sub" font-size="75%">p</tspan> = k</text>

      <rect x="438" y="148" width="166" height="44" rx="8" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.2"/>
      <text x="521" y="175" font-family="${SCI_FONT_SERIF}" font-size="14" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">p</tspan> / I<tspan baseline-shift="sub" font-size="75%">s</tspan> = N<tspan baseline-shift="sub" font-size="75%">s</tspan> / N<tspan baseline-shift="sub" font-size="75%">p</tspan> (Ideal)</text>

      <text x="521" y="216" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">• Step-Up: N<tspan baseline-shift="sub" font-size="75%">s</tspan> &gt; N<tspan baseline-shift="sub" font-size="75%">p</tspan></text>
      <text x="521" y="242" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">• Step-Down: N<tspan baseline-shift="sub" font-size="75%">s</tspan> &lt; N<tspan baseline-shift="sub" font-size="75%">p</tspan></text>
      <text x="521" y="274" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">Efficiency η = (V<tspan baseline-shift="sub" font-size="75%">s</tspan> I<tspan baseline-shift="sub" font-size="75%">s</tspan>)/(V<tspan baseline-shift="sub" font-size="75%">p</tspan> I<tspan baseline-shift="sub" font-size="75%">p</tspan>)</text>
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 7 ENTRIES (8 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH7_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     1. CORE DERIVATIONS (8 REQUIRED RATIONALIZED CBSE DERIVATIONS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-7-der-1',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.1 Mean (Average) Value of AC Over a Half Cycle & Root Mean Square (RMS) Value of AC Over a Complete Cycle',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
For a sinusoidal alternating current $i(t) = I_m \\sin(\\omega t)$ of peak amplitude $I_m$ and time period $T = \\frac{2\\pi}{\\omega}$:
1. The **average value over a complete cycle** is zero ($I_{\\text{avg, full}} = 0$).
2. The **mean (average) value over a positive half cycle** ($0$ to $T/2$) is:
   $$I_{\\text{avg}} = \\frac{2}{\\pi} I_m \\approx 0.637\\,I_m$$
3. The **Root Mean Square (RMS) or effective value** over a complete cycle is:
   $$I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707\\,I_m, \\qquad V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m$$
[/STATEMENT]

[DIAGRAM:AC_MEAN_RMS_WAVEFORM]

[DERIVATION]
**Part A: Mean (Average) Value of AC Over a Half Cycle ($I_{\\text{avg}} = \\frac{2}{\\pi}I_m$)**
Over a full time period $T$, the positive and negative half cycles are symmetric, so $\\int_0^T I_m\\sin(\\omega t)\\,dt = 0$. Therefore, the mean value of AC is defined as the steady DC current that sends the **same charge** through a circuit in half a time period ($t = 0$ to $t = T/2$, where $\\omega = \\frac{2\\pi}{T} \\implies \\omega T = 2\\pi$):
$$I_{\\text{avg}} = \\frac{1}{T/2} \\int_0^{T/2} i(t)\\,dt = \\frac{2}{T} \\int_0^{T/2} I_m \\sin(\\omega t)\\,dt$$
Evaluating the definite integral:
$$I_{\\text{avg}} = \\frac{2 I_m}{T} \\left[-\\frac{\\cos(\\omega t)}{\\omega}\\right]_0^{T/2} = -\\frac{2 I_m}{\\omega T} \\left(\\cos\\frac{\\omega T}{2} - \\cos 0\\right)$$
Substituting $\\omega T = 2\\pi \\implies \\frac{\\omega T}{2} = \\pi$:
$$I_{\\text{avg}} = -\\frac{2 I_m}{2\\pi}(\\cos\\pi - \\cos 0) = -\\frac{I_m}{\\pi}(-1 - 1) = \\frac{2}{\\pi} I_m \\approx 0.637\\,I_m$$

---

**Part B: Root Mean Square (RMS) Value of AC Over a Complete Cycle ($I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}}$)**
The **RMS (effective or virtual) current** $I_{\\text{rms}}$ is defined as the steady DC current that produces the **same Joule heat** in a given resistor $R$ during one complete cycle $T$ as the alternating current:
1. **Instantaneous and Total Heat Produced in Time $T$:**
   $$dH = i^2 R\\,dt = I_m^2 R \\sin^2(\\omega t)\\,dt$$
   Equating $H = I_{\\text{rms}}^2 R T = \\int_0^T I_m^2 R \\sin^2(\\omega t)\\,dt$:
   $$I_{\\text{rms}}^2 = \\frac{1}{T} \\int_0^T I_m^2 \\sin^2(\\omega t)\\,dt = \\frac{I_m^2}{T} \\int_0^T \\left(\\frac{1 - \\cos(2\\omega t)}{2}\\right)dt$$

2. **Integrating Over a Full Cycle ($0$ to $T$):**
   $$I_{\\text{rms}}^2 = \\frac{I_m^2}{2T} \\left[t - \\frac{\\sin(2\\omega t)}{2\\omega}\\right]_0^T = \\frac{I_m^2}{2T} \\left(T - \\frac{\\sin(4\\pi) - \\sin 0}{2\\omega}\\right) = \\frac{I_m^2}{2}$$
   Taking the positive square root of both sides:
   $$I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707\\,I_m$$
   By an identical integration, the RMS alternating voltage is $V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m$.
[/DERIVATION]

[RESULT]
$$I_{\\text{avg (half)}} = \\frac{2}{\\pi} I_m \\approx 0.637\\,I_m, \\qquad I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707\\,I_m, \\qquad V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m$$
[/RESULT]

[TIP]
**Domestic Supply Peak Voltage:** A household $220\\text{ V}, 50\\text{ Hz}$ AC mains rating always specifies the **RMS voltage** ($V_{\\text{rms}} = 220\\text{ V}$). Its peak voltage is $V_m = \\sqrt{2}\\,V_{\\text{rms}} = 1.414 \\times 220\\text{ V} \\approx 311\\text{ V}$!
[/TIP]`,
  },

  {
    id: 'xii-7-der-2',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title: '7.2 AC Voltage Applied to a Pure Resistor (Phase & Average Power)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
When an alternating voltage $v(t) = v_m \\sin(\\omega t)$ is applied across a pure resistor of resistance $R$, the alternating current $i(t) = i_m \\sin(\\omega t)$ is **in phase** with the applied voltage ($\\phi = 0^\\circ$), where $i_m = \\frac{v_m}{R}$, and the average power dissipated over a complete cycle is $P = V_{\\text{rms}} I_{\\text{rms}} = I_{\\text{rms}}^2 R$.
[/STATEMENT]

[DIAGRAM:AC_PURE_RESISTOR]

[DERIVATION]
Consider a pure resistor of resistance $R$ connected across an AC source of instantaneous voltage:
$$v(t) = v_m \\sin(\\omega t)$$

1. **Instantaneous Current $i(t)$ by Kirchhoff’s Loop Rule / Ohm’s Law:**
   $$v(t) - i(t) R = 0 \\implies i(t) = \\frac{v_m}{R}\\sin(\\omega t) = i_m \\sin(\\omega t)$$
   where the peak current is $i_m = \\frac{v_m}{R}$.

2. **Phase Relationship & Phasor Representation:**
   Comparing $v(t) = v_m \\sin(\\omega t)$ and $i(t) = i_m \\sin(\\omega t)$, both reach their zero and peak values at the exact same instants. Thus, the phase difference between voltage and current is **zero** ($\\phi = 0$), and the rotating phasors $\\vec{V}$ and $\\vec{I}$ point in the **same direction** at every instant (Figure 7.2b).

3. **Instantaneous and Time-Averaged Power Over a Complete Cycle:**
   The instantaneous electrical power dissipated as Joule heat is:
   $$p(t) = v(t)\\,i(t) = (v_m \\sin\\omega t)(i_m \\sin\\omega t) = v_m i_m \\sin^2(\\omega t) = \\frac{1}{2} v_m i_m \\left(1 - \\cos(2\\omega t)\\right)$$
   Taking the time average over one complete cycle $T$ (since $\\langle\\cos(2\\omega t)\\rangle = 0$):
   $$P = \\langle p(t) \\rangle = \\frac{1}{2} v_m i_m = \\left(\\frac{v_m}{\\sqrt{2}}\\right)\\left(\\frac{i_m}{\\sqrt{2}}\\right) = V_{\\text{rms}} I_{\\text{rms}} = I_{\\text{rms}}^2 R = \\frac{V_{\\text{rms}}^2}{R}$$
[/DERIVATION]

[RESULT]
$$i(t) = i_m \\sin(\\omega t), \\qquad i_m = \\frac{v_m}{R}, \\qquad \\phi = 0^\\circ, \\qquad P = V_{\\text{rms}} I_{\\text{rms}} = I_{\\text{rms}}^2 R$$
[/RESULT]`,
  },

  {
    id: 'xii-7-der-3',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.3 AC Voltage Applied to a Pure Inductor (Phase Lag π/2, Inductive Reactance X_L & Zero Average Power)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
When an alternating voltage $v(t) = v_m \\sin(\\omega t)$ is applied across a pure inductor of self-inductance $L$, the alternating current is:
$$i(t) = i_m \\sin\\left(\\omega t - \\frac{\\pi}{2}\\right), \\qquad \\text{where } i_m = \\frac{v_m}{X_L} \\text{ and } X_L = \\omega L = 2\\pi\\nu L$$
Thus, the current **lags behind** the applied voltage by a phase angle of $\\frac{\\pi}{2}$ ($90^\\circ$), and the average power consumed over a complete cycle is **zero** ($P_L = 0$).
[/STATEMENT]

[DIAGRAM:AC_PURE_INDUCTOR]

[DERIVATION]
Consider an ideal, zero-resistance inductor of inductance $L$ connected to an AC source $v(t) = v_m \\sin(\\omega t)$ (Figure 7.3a).

1. **Differential Equation from Kirchhoff’s Loop Rule:**
   The self-induced back EMF in the inductor is $\\varepsilon_L = -L\\frac{di}{dt}$. Since there is no ohmic resistance in the loop:
   $$v(t) - L\\frac{di}{dt} = 0 \\implies \\frac{di}{dt} = \\frac{v_m}{L}\\sin(\\omega t)$$

2. **Integrating with Respect to Time $t$:**
   $$i(t) = \\frac{v_m}{L} \\int \\sin(\\omega t)\\,dt = -\\frac{v_m}{\\omega L}\\cos(\\omega t) + C$$
   For symmetrical steady-state oscillations with zero DC offset, the integration constant is $C = 0$. Using the trigonometric identity $-\\cos(\\omega t) = \\sin\\left(\\omega t - \\frac{\\pi}{2}\\right)$:
   $$i(t) = \\frac{v_m}{\\omega L}\\sin\\left(\\omega t - \\frac{\\pi}{2}\\right) = i_m \\sin\\left(\\omega t - \\frac{\\pi}{2}\\right)$$

3. **Inductive Reactance ($X_L$) and Phase Lag:**
   Comparing $i_m = \\frac{v_m}{\\omega L}$ with Ohm’s law gives the **inductive reactance**:
   $$X_L = \\omega L = 2\\pi\\nu L \\quad (\\text{SI unit: Ohm, } \\Omega)$$
   Also, comparing $v(t) = v_m\\sin(\\omega t)$ and $i(t) = i_m\\sin(\\omega t - \\pi/2)$ shows that **current lags voltage by $\\frac{\\pi}{2}$ ($90^\\circ$)**.

4. **Average Power Over a Complete Cycle ($P_L = 0$):**
   The instantaneous power supplied to the inductor is:
   $$p_L(t) = v(t)\\,i(t) = (v_m \\sin\\omega t)(-i_m \\cos\\omega t) = -\\frac{v_m i_m}{2}\\sin(2\\omega t)$$
   Averaging over one full time period $T$:
   $$P_L = \\langle p_L(t) \\rangle = -\\frac{v_m i_m}{2} \\langle \\sin(2\\omega t) \\rangle = 0$$
   Physically, during one quarter-cycle the inductor absorbs energy from the source to build its magnetic field ($\\frac{1}{2}Li^2$), and during the next quarter-cycle it returns the exact same energy back to the source.
[/DERIVATION]

[RESULT]
$$i(t) = i_m \\sin\\left(\\omega t - \\frac{\\pi}{2}\\right), \\qquad X_L = \\omega L = 2\\pi\\nu L, \\qquad i_m = \\frac{v_m}{X_L}, \\qquad P_L = 0$$
[/RESULT]`,
  },

  {
    id: 'xii-7-der-4',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.4 AC Voltage Applied to a Pure Capacitor (Phase Lead π/2, Capacitive Reactance X_C & Zero Average Power)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
When an alternating voltage $v(t) = v_m \\sin(\\omega t)$ is applied across a pure capacitor of capacitance $C$, the alternating current is:
$$i(t) = i_m \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right), \\qquad \\text{where } i_m = \\frac{v_m}{X_C} \\text{ and } X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C}$$
Thus, the current **leads** the applied voltage by a phase angle of $\\frac{\\pi}{2}$ ($90^\\circ$), and the average power consumed over a complete cycle is **zero** ($P_C = 0$).
[/STATEMENT]

[DIAGRAM:AC_PURE_CAPACITOR]

[DERIVATION]
Consider an ideal capacitor of capacitance $C$ connected across an AC source $v(t) = v_m \\sin(\\omega t)$ (Figure 7.4a).

1. **Instantaneous Charge on the Capacitor Plates:**
   At any instant $t$, the potential difference across the capacitor equals the source voltage:
   $$q(t) = C\\,v(t) = C v_m \\sin(\\omega t)$$

2. **Differentiating to Obtain the Instantaneous Current $i(t)$:**
   $$i(t) = \\frac{dq}{dt} = \\frac{d}{dt}\\left(C v_m \\sin\\omega t\\right) = \\omega C v_m \\cos(\\omega t)$$
   Using $\\cos(\\omega t) = \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right)$ and rewriting $\\omega C v_m = \\frac{v_m}{1/(\\omega C)}$:
   $$i(t) = \\frac{v_m}{1/(\\omega C)}\\sin\\left(\\omega t + \\frac{\\pi}{2}\\right) = i_m \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right)$$

3. **Capacitive Reactance ($X_C$) and Phase Lead:**
   The opposition offered by the capacitor to the flow of AC is the **capacitive reactance**:
   $$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C} \\quad (\\text{SI unit: Ohm, } \\Omega)$$
   where $i_m = \\frac{v_m}{X_C}$. Comparing the phases shows that **current leads voltage by $\\frac{\\pi}{2}$ ($90^\\circ$)**.

4. **Average Power Over a Complete Cycle ($P_C = 0$):**
   The instantaneous power supplied to the capacitor is:
   $$p_C(t) = v(t)\\,i(t) = (v_m \\sin\\omega t)(i_m \\cos\\omega t) = \\frac{v_m i_m}{2}\\sin(2\\omega t)$$
   Averaging over a complete cycle $T$:
   $$P_C = \\langle p_C(t) \\rangle = \\frac{v_m i_m}{2}\\langle \\sin(2\\omega t) \\rangle = 0$$
[/DERIVATION]

[RESULT]
$$i(t) = i_m \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right), \\qquad X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C}, \\qquad i_m = \\frac{v_m}{X_C}, \\qquad P_C = 0$$
[/RESULT]

[TIP]
**DC vs. High-Frequency AC Behaviour of $L$ and $C$:**
- **For DC ($\\nu = 0$):** $X_L = 2\\pi(0)L = 0$ (an inductor acts as a **short circuit** to steady DC), whereas $X_C = \\frac{1}{2\\pi(0)C} = \\infty$ (a capacitor **blocks** steady DC completely).
- **For Very High Frequency AC ($\\nu \\to \\infty$):** $X_L \\to \\infty$ (inductor blocks high-frequency AC), whereas $X_C \\to 0$ (capacitor passes high-frequency AC easily).
[/TIP]`,
  },

  {
    id: 'xii-7-der-5',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.5 Series LCR Circuit Driven by an AC Source (Phasor Solution, Impedance $Z$ & Phase Angle $\\phi$)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
For a resistor $R$, inductor $L$, and capacitor $C$ connected in series across an AC source $v(t) = v_m \\sin(\\omega t)$, the steady-state current is $i(t) = i_m \\sin(\\omega t - \\phi)$ (or $\\omega t + \\phi$), where the peak current $i_m$, **impedance $Z$**, and **phase angle $\\phi$** are:
$$i_m = \\frac{v_m}{Z}, \\qquad Z = \\sqrt{R^2 + (X_C - X_L)^2}, \\qquad \\tan\\phi = \\frac{X_C - X_L}{R}$$
[/STATEMENT]

[DIAGRAM:LCR_SERIES_PHASOR_IMPEDANCE]

[DERIVATION]
Consider a resistor $R$, an inductor $L$, and a capacitor $C$ connected in series to an AC source $v(t) = v_m \\sin(\\omega t)$.

1. **Common Series Current & Individual Voltage Phasors:**
   Since the three elements are in series, the **same instantaneous current** $i(t) = i_m \\sin(\\omega t + \\phi)$ flows through each element. Taking the current phasor $\\vec{I}$ as the reference vector (Figure 7.5a):
   - **Voltage across Resistor ($\\vec{V}_R$):** In phase with $\\vec{I}$, of peak amplitude $v_{Rm} = i_m R$.
   - **Voltage across Inductor ($\\vec{V}_L$):** Leads $\\vec{I}$ by $+90^\\circ$ ($+\\frac{\\pi}{2}$), of peak amplitude $v_{Lm} = i_m X_L$.
   - **Voltage across Capacitor ($\\vec{V}_C$):** Lags $\\vec{I}$ by $-90^\\circ$ ($-\\frac{\\pi}{2}$), of peak amplitude $v_{Cm} = i_m X_C$.

2. **Vector Addition of Voltage Phasors:**
   By Kirchhoff’s loop rule, $\\vec{V} = \\vec{V}_R + \\vec{V}_L + \\vec{V}_C$.
   Because $\\vec{V}_L$ and $\\vec{V}_C$ lie along the same line in **opposite directions** ($180^\\circ$ apart), they combine into a single reactive voltage phasor $(\\vec{V}_C + \\vec{V}_L)$ of magnitude $|v_{Cm} - v_{Lm}|$ perpendicular to $\\vec{V}_R$.
   By the Pythagorean theorem on the right-angled voltage triangle:
   $$v_m^2 = v_{Rm}^2 + (v_{Cm} - v_{Lm})^2 = (i_m R)^2 + (i_m X_C - i_m X_L)^2 = i_m^2\\left[R^2 + (X_C - X_L)^2\\right]$$

3. **Impedance ($Z$) and Peak / RMS Current:**
   Taking the square root yields:
   $$i_m = \\frac{v_m}{\\sqrt{R^2 + (X_C - X_L)^2}} = \\frac{v_m}{Z}, \\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z}$$
   where the total effective opposition of the LCR circuit is the **Impedance ($Z$)**:
   $$Z = \\sqrt{R^2 + (X_C - X_L)^2} = \\sqrt{R^2 + \\left(\\frac{1}{\\omega C} - \\omega L\\right)^2}$$

4. **Phase Angle ($\\phi$) Between $\\vec{V}$ and $\\vec{I}$ (Impedance Triangle, Figure 7.5b):**
   $$\\tan\\phi = \\frac{v_{Cm} - v_{Lm}}{v_{Rm}} = \\frac{X_C - X_L}{R}, \\qquad \\cos\\phi = \\frac{R}{Z}$$
   - **If $X_C > X_L$:** $\\phi > 0$, circuit is predominantly **capacitive**, and current $\\vec{I}$ **leads** voltage $\\vec{V}$.
   - **If $X_L > X_C$:** $\\phi < 0$, circuit is predominantly **inductive**, and current $\\vec{I}$ **lags** voltage $\\vec{V}$.
   - **If $X_L = X_C$:** $\\phi = 0$, circuit is **purely resistive (at resonance)**, and $\\vec{I}$ is **in phase** with $\\vec{V}$.
[/DERIVATION]

[RESULT]
$$Z = \\sqrt{R^2 + (X_C - X_L)^2}, \\qquad \\tan\\phi = \\frac{X_C - X_L}{R}, \\qquad V_{\\text{rms}} = \\sqrt{V_R^2 + (V_C - V_L)^2}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-der-6',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.6 Electrical Resonance in a Series LCR Circuit & Resonant Frequency ($\\omega_0 = 1/\\sqrt{LC}$)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A series LCR circuit driven by an AC source of variable angular frequency $\\omega$ is in **electrical resonance** when the inductive reactance equals the capacitive reactance ($X_L = X_C$), so that the impedance is minimum ($Z_{\\min} = R$) and the current amplitude is maximum ($i_{\\max} = \\frac{v_m}{R}$). The **resonant frequency** is:
$$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}}$$
[/STATEMENT]

[DIAGRAM:LCR_RESONANCE_CURVE]

[DERIVATION]
1. **Condition for Series Resonance ($X_L = X_C$):**
   In a series LCR circuit, the current amplitude is:
   $$i_m = \\frac{v_m}{Z} = \\frac{v_m}{\\sqrt{R^2 + (X_C - X_L)^2}}$$
   As the source angular frequency $\\omega$ is varied, $i_m$ reaches its maximum possible value when the reactive term $(X_C - X_L)$ vanishes at $\\omega = \\omega_0$:
   $$X_L = X_C \\implies \\omega_0 L = \\frac{1}{\\omega_0 C} \\implies \\omega_0^2 = \\frac{1}{LC}$$
   $$\\omega_0 = \\frac{1}{\\sqrt{LC}} \\quad (\\text{rad s}^{-1}), \\qquad \\nu_0 = \\frac{\\omega_0}{2\\pi} = \\frac{1}{2\\pi\\sqrt{LC}} \\quad (\\text{Hz})$$

2. **Properties at Resonance ($\\omega = \\omega_0$):**
   - **Minimum Impedance:** $Z_{\\min} = \\sqrt{R^2 + 0} = R$ (the circuit behaves as a purely resistive load).
   - **Maximum Current Amplitude:** $i_{\\max} = \\frac{v_m}{R}$ (and $I_{\\text{rms, max}} = \\frac{V_{\\text{rms}}}{R}$).
   - **Zero Phase Difference & Unity Power Factor:** $\\tan\\phi = 0 \\implies \\phi = 0^\\circ$ (voltage and current are in phase; power factor $\\cos\\phi = 1$).
   - **Equal and Opposite Reactive Voltages:** $V_L = I_{\\text{rms}} X_L = I_{\\text{rms}} X_C = V_C$, which cancel each other in phasor addition so that the entire source voltage appears across the resistor ($V_R = V_{\\text{rms}}$).

3. **Effect of Resistance $R$ on the Resonance Curve & Application in Radio/TV Tuning:**
   - As shown in Figure 7.6, for a smaller resistance $R_1 < R_2$, the peak current $i_{\\max,1} = \\frac{v_m}{R_1}$ is larger and the resonance curve is narrower and more selective around $\\omega_0$.
   - **Application:** Series LCR resonance is used in the tuning mechanism of radio and television receivers—varying the tuning capacitor $C$ matches $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ to the desired station's carrier frequency.
[/DERIVATION]

[RESULT]
$$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad Z_{\\min} = R, \\qquad i_{\\max} = \\frac{v_m}{R}$$
[/RESULT]

[TIP]
**Why Series Resonance Cannot Occur in an RL or RC Circuit:** Resonance requires the cancellation of two opposite-phase reactances ($+j X_L$ and $-j X_C$). If either $L$ or $C$ is absent, the reactance cannot cancel out at any finite non-zero frequency.
[/TIP]`,
  },

  {
    id: 'xii-7-der-7',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.7 Average Power in an AC Circuit and Power Factor ($\\cos\\phi = R/Z$)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
In a general series LCR circuit driven by $v(t) = v_m \\sin(\\omega t)$ with current $i(t) = i_m \\sin(\\omega t + \\phi)$, the time-averaged power dissipated over a complete cycle is:
$$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 Z \\cos\\phi = I_{\\text{rms}}^2 R$$
where $\\cos\\phi = \\frac{R}{Z}$ is the **Power Factor** of the AC circuit.
[/STATEMENT]

[DIAGRAM:POWER_FACTOR_WATTLESS_CURRENT]

[DERIVATION]
1. **Instantaneous Power $p(t)$ in a General AC Circuit:**
   Let the applied voltage be $v(t) = v_m \\sin(\\omega t)$ and the resulting current be $i(t) = i_m \\sin(\\omega t + \\phi)$. The instantaneous power supplied by the source is:
   $$p(t) = v(t)\\,i(t) = v_m i_m \\sin(\\omega t)\\sin(\\omega t + \\phi)$$
   Using the trigonometric product-to-sum identity $2\\sin A\\sin B = \\cos(A - B) - \\cos(A + B)$:
   $$p(t) = \\frac{v_m i_m}{2}\\left[\\cos\\phi - \\cos(2\\omega t + \\phi)\\right]$$

2. **Time-Averaged Power $P$ Over One Complete Cycle $T$:**
   In the bracketed expression, the first term $\\cos\\phi$ is time-independent, while the second term $\\cos(2\\omega t + \\phi)$ oscillates at twice the supply frequency and averages to zero over a complete period ($\\langle\\cos(2\\omega t + \\phi)\\rangle = 0$):
   $$P = \\langle p(t) \\rangle = \\frac{v_m i_m}{2}\\cos\\phi = \\left(\\frac{v_m}{\\sqrt{2}}\\right)\\left(\\frac{i_m}{\\sqrt{2}}\\right)\\cos\\phi = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$$
   Since $V_{\\text{rms}} = I_{\\text{rms}} Z$ and $\\cos\\phi = \\frac{R}{Z}$ from the impedance triangle:
   $$P = (I_{\\text{rms}} Z) I_{\\text{rms}} \\left(\\frac{R}{Z}\\right) = I_{\\text{rms}}^2 R$$
   proving that **only the resistive element $R$ dissipates real average power**, while ideal inductors $L$ and capacitors $C$ dissipate zero net power over a complete cycle.

3. **Special Cases of Power Factor ($\\cos\\phi = R/Z$):**
   - **Case I — Purely Resistive Circuit ($\\phi = 0^\\circ$):** $\\cos 0^\\circ = 1 \\implies P_{\\max} = V_{\\text{rms}} I_{\\text{rms}}$ (maximum power dissipation).
   - **Case II — Purely Inductive or Purely Capacitive Circuit ($\\phi = \\pm 90^\\circ$):** $\\cos(\\pm 90^\\circ) = 0 \\implies P = 0$ (zero net power absorbed over a full cycle, even though current flows).
   - **Case III — Series LCR Circuit in General:** $\\cos\\phi = \\frac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}$, so power is dissipated solely in the resistor $R$.
   - **Case IV — Series LCR Circuit at Resonance ($X_L = X_C \\implies Z = R$):** $\\phi = 0^\\circ$ and $\\cos\\phi = 1$, giving maximum average power $P_{\\max} = \\frac{V_{\\text{rms}}^2}{R} = I_{\\text{rms, max}}^2 R$.
[/DERIVATION]

[RESULT]
$$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 R, \\qquad \\text{Power Factor } \\cos\\phi = \\frac{R}{Z} = \\frac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-der-8',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'derivations',
    title:
      '7.8 Transformer (Principle, Construction, Step-Up/Step-Down Theory & Energy Losses)',
    sourceBadge: 'CBSE Class XII Core Derivation',
    content: `[STATEMENT]
A **Transformer** is an electrical device based on the principle of **mutual induction** that transforms an alternating voltage from one value to another of the same frequency. For an ideal transformer with $N_p$ primary turns and $N_s$ secondary turns:
$$\\frac{V_s}{V_p} = \\frac{\\varepsilon_s}{\\varepsilon_p} = \\frac{I_p}{I_s} = \\frac{N_s}{N_p} = k$$
[/STATEMENT]

[DIAGRAM:TRANSFORMER_CORE_DIAGRAM]

[DERIVATION]
**1. Principle & Construction (Figure 7.8):**
- **Principle:** Mutual induction between two coils wound on a common **laminated soft-iron core** of high permeability.
- **Construction:** Consists of a primary coil of $N_p$ turns (connected to the AC input $V_p$) and a secondary coil of $N_s$ turns (connected to the load across $V_s$), insulated from each other and wound on a laminated soft-iron core (either *core-type* on opposite limbs or *shell-type* wound coaxially on a central limb).

---

**2. Mathematical Theory of an Ideal Transformer:**
Assume the core has negligible flux leakage so that the **same magnetic flux $\\Phi_B(t)$** threads every single turn of both the primary and secondary windings:
1. **Induced EMF in Primary and Secondary Windings:**
   By Faraday’s law:
   $$\\varepsilon_p = -N_p \\frac{d\\Phi_B}{dt}, \\qquad \\varepsilon_s = -N_s \\frac{d\\Phi_B}{dt}$$
   If the primary winding has negligible resistance, $V_p = \\varepsilon_p$; if the secondary is open-circuit or has negligible internal resistance, $V_s = \\varepsilon_s$. Dividing the two equations gives the **transformation (turns) ratio $k$**:
   $$\\frac{V_s}{V_p} = \\frac{\\varepsilon_s}{\\varepsilon_p} = \\frac{N_s}{N_p} = k$$

2. **Current Ratio for a $100\\%$ Efficient (Ideal) Transformer:**
   For an ideal transformer with no energy losses, instantaneous and average input power equals output power:
   $$P_{\\text{in}} = P_{\\text{out}} \\implies I_p V_p = I_s V_s \\implies \\frac{I_p}{I_s} = \\frac{V_s}{V_p} = \\frac{N_s}{N_p}$$
   - **Step-Up Transformer ($N_s > N_p$, $k > 1$):** Increases voltage ($V_s > V_p$) and decreases current ($I_s < I_p$) using thick primary wire and thin secondary wire.
   - **Step-Down Transformer ($N_s < N_p$, $k < 1$):** Decreases voltage ($V_s < V_p$) and increases current ($I_s > I_p$) using thin primary wire and thick secondary wire.
   - **Practical Efficiency:** $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\% = \\frac{V_s I_s}{V_p I_p} \\times 100\\%$.

---

**3. Four Sources of Energy Loss in Actual Transformers & Their Remedies:**
1. **Flux Leakage:** Not all primary magnetic flux passes through the secondary. *Remedy:* Wind the primary and secondary coils **one over the other** on a shell-type soft-iron core.
2. **Resistance of Windings (Copper / Joule Loss $I^2 R$):** Heat dissipated in the copper wires. *Remedy:* Use **thick, low-resistance copper wire** for the high-current winding.
3. **Eddy Currents (Iron Loss):** Alternating magnetic flux induces circulating eddy currents in the iron core, causing heating. *Remedy:* Use a **laminated core** made of thin insulated iron sheets stacked together.
4. **Hysteresis Loss:** Energy lost as heat during repeated magnetisation and demagnetisation cycles of the core. *Remedy:* Use a core material with a **narrow hysteresis loop (low retentivity and low coercivity)** such as **soft iron** or silicon steel.
[/DERIVATION]

[RESULT]
$$\\frac{V_s}{V_p} = \\frac{I_p}{I_s} = \\frac{N_s}{N_p} = k, \\qquad \\eta = \\frac{V_s I_s}{V_p I_p} \\times 100\\%$$
[/RESULT]

[TIP]
**Why a Transformer Cannot Work on DC:** A steady DC voltage produces a constant current and a time-invariant magnetic flux ($\\frac{d\\Phi_B}{dt} = 0$), so $\\varepsilon_s = -N_s\\frac{d\\Phi_B}{dt} = 0$ (no voltage is induced in the secondary, and the low-resistance primary coil may burn out due to excessive DC current).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     2. SELECTED NCERT EXAMPLES (4 EXAMPLES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-7-ex-1',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'examples',
    title:
      'NCERT Example 7.1 & 7.2: AC Light Bulb Rating & Pure Inductor on 220 V, 50 Hz Mains',
    sourceBadge: 'NCERT Example 7.1 & 7.2',
    content: `[STATEMENT]
**(A) Example 7.1:** A light bulb is rated at $100\\text{ W}$ for a $220\\text{ V}$ supply. Find (a) the resistance of the bulb; (b) the peak voltage of the source; and (c) the rms current through the bulb.
**(B) Example 7.2:** A pure inductor of $25.0\\text{ mH}$ is connected to a source of $220\\text{ V}$. Find the inductive reactance and rms current in the circuit if the frequency of the source is $50\\text{ Hz}$.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Example 7.1 ($P = 100\\text{ W}$, $V_{\\text{rms}} = 220\\text{ V}$):**
1. **(a) Resistance of the Bulb ($R$):**
   $$R = \\frac{V_{\\text{rms}}^2}{P} = \\frac{(220\\text{ V})^2}{100\\text{ W}} = \\frac{48400}{100} = 484\\text{ }\\Omega$$
2. **(b) Peak Voltage of the Source ($v_m$):**
   $$v_m = \\sqrt{2}\\,V_{\\text{rms}} = 1.414 \\times 220\\text{ V} = 311\\text{ V}$$
3. **(c) RMS Current Through the Bulb ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\frac{P}{V_{\\text{rms}}} = \\frac{100\\text{ W}}{220\\text{ V}} = 0.4545\\text{ A} \\approx 0.45\\text{ A}$$

---

**Part (B): NCERT Example 7.2 ($L = 25.0\\text{ mH} = 25.0 \\times 10^{-3}\\text{ H}$, $V_{\\text{rms}} = 220\\text{ V}$, $\\nu = 50\\text{ Hz}$):**
1. **Inductive Reactance ($X_L$):**
   $$X_L = 2\\pi\\nu L = 2 \\times 3.1416 \\times 50\\text{ s}^{-1} \\times (25.0 \\times 10^{-3}\\text{ H}) = 7.85\\text{ }\\Omega$$
2. **RMS Current in the Circuit ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{220\\text{ V}}{7.85\\text{ }\\Omega} \\approx 28.0\\text{ A}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } R = 484\\text{ }\\Omega, \\; v_m = 311\\text{ V}, \\; I_{\\text{rms}} = 0.45\\text{ A}; \\qquad \\text{(B) } X_L = 7.85\\text{ }\\Omega, \\; I_{\\text{rms}} = 28.0\\text{ A}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-ex-2',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'examples',
    title:
      'NCERT Example 7.4: $15.0\\text{ }\\mu\\text{F}$ Capacitor Connected to a 220 V, 50 Hz Source',
    sourceBadge: 'NCERT Example 7.4',
    content: `[STATEMENT]
A $15.0\\text{ }\\mu\\text{F}$ capacitor is connected to a $220\\text{ V}, 50\\text{ Hz}$ source. Find the capacitive reactance and the current (rms and peak) in the circuit. If the frequency is doubled, what happens to the capacitive reactance and the current?
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Capacitance, $C = 15.0\\text{ }\\mu\\text{F} = 15.0 \\times 10^{-6}\\text{ F}$
- RMS voltage, $V_{\\text{rms}} = 220\\text{ V}$
- Frequency, $\\nu = 50\\text{ Hz}$

**Step 1: Capacitive Reactance ($X_C$):**
$$X_C = \\frac{1}{2\\pi\\nu C} = \\frac{1}{2 \\times 3.1416 \\times 50\\text{ s}^{-1} \\times (15.0 \\times 10^{-6}\\text{ F})} = \\frac{1}{4.7124 \\times 10^{-3}} \\approx 212\\text{ }\\Omega$$

**Step 2: RMS Current ($I_{\\text{rms}}$) and Peak Current ($i_m$):**
$$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C} = \\frac{220\\text{ V}}{212\\text{ }\\Omega} \\approx 1.04\\text{ A}$$
$$i_m = \\sqrt{2}\\,I_{\\text{rms}} = 1.414 \\times 1.04\\text{ A} \\approx 1.47\\text{ A}$$

**Step 3: Effect of Doubling the Frequency ($\\nu' = 2\\nu = 100\\text{ Hz}$):**
- Since $X_C \\propto \\frac{1}{\\nu}$, doubling the frequency **halves the capacitive reactance** ($X_C' = \\frac{212}{2} = 106\\text{ }\\Omega$).
- Since $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C}$, halving $X_C$ **doubles the current** ($I_{\\text{rms}}' = 2.08\\text{ A}$).
[/DERIVATION]

[RESULT]
$$X_C = 212\\text{ }\\Omega, \\quad I_{\\text{rms}} = 1.04\\text{ A}, \\quad i_m = 1.47\\text{ A} \\quad (\\text{Doubling } \\nu \\text{ halves } X_C \\text{ and doubles } I)$$
[/RESULT]`,
  },

  {
    id: 'xii-7-ex-3',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'examples',
    title:
      'NCERT Example 7.6: Series RC Circuit & Why Algebraic Sum $V_R + V_C$ Exceeds Source Voltage',
    sourceBadge: 'NCERT Example 7.6',
    content: `[STATEMENT]
A resistor of $200\\text{ }\\Omega$ and a capacitor of $15.0\\text{ }\\mu\\text{F}$ are connected in series to a $220\\text{ V}, 50\\text{ Hz}$ ac source.
(a) Calculate the current in the circuit;
(b) Calculate the voltage (rms) across the resistor and the capacitor. Is the algebraic sum of these voltages more than the source voltage? If yes, resolve the paradox.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Resistance, $R = 200\\text{ }\\Omega$
- Capacitance, $C = 15.0 \\times 10^{-6}\\text{ F}$
- Source voltage, $V_{\\text{rms}} = 220\\text{ V}$ at $\\nu = 50\\text{ Hz}$

**Part (a): Capacitive Reactance ($X_C$), Impedance ($Z$), and RMS Current ($I_{\\text{rms}}$):**
From Example 7.4, at $50\\text{ Hz}$, the capacitive reactance of $C = 15.0\\text{ }\\mu\\text{F}$ is:
$$X_C = \\frac{1}{2\\pi(50)(15.0 \\times 10^{-6})} = 212\\text{ }\\Omega$$
Hence, the impedance of the series RC circuit is:
$$Z = \\sqrt{R^2 + X_C^2} = \\sqrt{(200)^2 + (212)^2} = \\sqrt{40000 + 44944} = \\sqrt{84944} \\approx 291.5\\text{ }\\Omega$$
The RMS current in the circuit is:
$$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{220\\text{ V}}{291.5\\text{ }\\Omega} \\approx 0.755\\text{ A}$$

---

**Part (b): RMS Voltages Across $R$ and $C$ & Resolving the Paradox:**
1. **Individual RMS Voltages:**
   $$V_R = I_{\\text{rms}} R = 0.755\\text{ A} \\times 200\\text{ }\\Omega = 151.0\\text{ V}$$
   $$V_C = I_{\\text{rms}} X_C = 0.755\\text{ A} \\times 212\\text{ }\\Omega = 160.1\\text{ V}$$
2. **Algebraic Sum vs. Phasor Sum:**
   - Algebraic sum: $V_R + V_C = 151.0 + 160.1 = 311.1\\text{ V} > 220\\text{ V}$.
   - **Resolution of the Paradox:** The voltages $v_R(t)$ and $v_C(t)$ are **out of phase by $90^\\circ$** (they do not reach their peak values simultaneously). Therefore, their RMS values cannot be added algebraically; they must be added as orthogonal **phasors**:
     $$V = \\sqrt{V_R^2 + V_C^2} = \\sqrt{(151.0)^2 + (160.1)^2} = \\sqrt{22801 + 25632} = \\sqrt{48433} = 220\\text{ V}$$
[/DERIVATION]

[RESULT]
$$I_{\\text{rms}} = 0.755\\text{ A}, \\quad V_R = 151.0\\text{ V}, \\quad V_C = 160.1\\text{ V}, \\quad \\sqrt{V_R^2 + V_C^2} = 220\\text{ V}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-ex-4',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'examples',
    title:
      'NCERT Example 7.8 & 7.9: Complete Analysis of a Series LCR Circuit ($Z$, $\\phi$, Power, Power Factor & Resonance)',
    sourceBadge: 'NCERT Example 7.8 & 7.9',
    content: `[STATEMENT]
A sinusoidal voltage of peak value $283\\text{ V}$ and frequency $50\\text{ Hz}$ is applied to a series LCR circuit in which $R = 3\\text{ }\\Omega$, $L = 25.48\\text{ mH}$, and $C = 796\\text{ }\\mu\\text{F}$. Find:
(a) the impedance of the circuit;
(b) the phase difference between the voltage across the source and the current;
(c) the power dissipated in the circuit; and
(d) the power factor.
(e) **(Example 7.9):** Suppose the frequency of the source can be varied. What is the frequency of the source at which resonance occurs? Calculate the impedance, the current, and the power dissipated at this resonant condition.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Peak voltage, $v_m = 283\\text{ V} \\implies V_{\\text{rms}} = \\frac{283}{\\sqrt{2}} = 200\\text{ V}$
- Frequency, $\\nu = 50\\text{ Hz}$, $R = 3.0\\text{ }\\Omega$, $L = 25.48 \\times 10^{-3}\\text{ H}$, $C = 796 \\times 10^{-6}\\text{ F}$

**Part (a): Reactances ($X_L, X_C$) and Impedance ($Z$):**
$$X_L = 2\\pi\\nu L = 2 \\times 3.1416 \\times 50 \\times 25.48 \\times 10^{-3} = 8.0\\text{ }\\Omega$$
$$X_C = \\frac{1}{2\\pi\\nu C} = \\frac{1}{2 \\times 3.1416 \\times 50 \\times 796 \\times 10^{-6}} = 4.0\\text{ }\\Omega$$
$$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{3^2 + (8 - 4)^2} = \\sqrt{9 + 16} = 5.0\\text{ }\\Omega$$

**Part (b): Phase Difference ($\\phi$):**
$$\\tan\\phi = \\frac{X_C - X_L}{R} = \\frac{4 - 8}{3} = -\\frac{4}{3} = -1.333 \\implies \\phi = -53.1^\\circ$$
Since $\\phi$ is negative ($X_L > X_C$), the current **lags** the voltage by $53.1^\\circ$.

**Part (c) & (d): Power Factor ($\\cos\\phi$) and Power Dissipated ($P$):**
$$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{200\\text{ V}}{5.0\\text{ }\\Omega} = 40\\text{ A}$$
$$\\text{Power Factor } \\cos\\phi = \\frac{R}{Z} = \\frac{3.0}{5.0} = 0.60$$
$$P = I_{\\text{rms}}^2 R = (40\\text{ A})^2 \\times 3.0\\text{ }\\Omega = 4800\\text{ W} = 4.8\\text{ kW}$$

---

**Part (e): NCERT Example 7.9 (At Resonance):**
1. **Resonant Frequency ($\\nu_0$):**
   $$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{25.48 \\times 10^{-3} \\times 796 \\times 10^{-6}}} = 222.1\\text{ rad s}^{-1}$$
   $$\\nu_0 = \\frac{\\omega_0}{2\\pi} = \\frac{222.1}{2\\pi} \\approx 35.4\\text{ Hz}$$
2. **Impedance, RMS Current, and Power at Resonance:**
   $$Z_{\\min} = R = 3.0\\text{ }\\Omega, \\qquad I_{\\text{rms, max}} = \\frac{200\\text{ V}}{3.0\\text{ }\\Omega} = 66.7\\text{ A}$$
   $$P_{\\max} = I_{\\text{rms, max}}^2 R = (66.7)^2 \\times 3.0 = 13.35\\text{ kW}$$
[/DERIVATION]

[RESULT]
$$Z = 5.0\\text{ }\\Omega, \\; \\phi = -53.1^\\circ, \\; \\cos\\phi = 0.60, \\; P = 4.8\\text{ kW}; \\quad \\text{At Resonance } (\\nu_0 = 35.4\\text{ Hz}):\\; I_{\\text{rms}} = 66.7\\text{ A}, \\; P_{\\max} = 13.35\\text{ kW}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-7-exc-1',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'exercises',
    title:
      'NCERT Exercise 7.3 & 7.4: RMS Current in a 44 mH Inductor and a $60\\text{ }\\mu\\text{F}$ Capacitor',
    sourceBadge: 'NCERT Exercise 7.3 & 7.4',
    content: `[STATEMENT]
**(A) Exercise 7.3:** A $44\\text{ mH}$ inductor is connected to $220\\text{ V}, 50\\text{ Hz}$ ac supply. Determine the rms value of the current in the circuit.
**(B) Exercise 7.4:** A $60\\text{ }\\mu\\text{F}$ capacitor is connected to a $110\\text{ V}, 60\\text{ Hz}$ ac supply. Determine the rms value of the current in the circuit.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 7.3 ($L = 44 \\times 10^{-3}\\text{ H}$, $V_{\\text{rms}} = 220\\text{ V}$, $\\nu = 50\\text{ Hz}$):**
1. **Inductive Reactance ($X_L$):**
   $$X_L = 2\\pi\\nu L = 2 \\times 3.1416 \\times 50 \\times (44 \\times 10^{-3}) = 13.82\\text{ }\\Omega$$
2. **RMS Current ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{220\\text{ V}}{13.82\\text{ }\\Omega} \\approx 15.92\\text{ A}$$

---

**Part (B): NCERT Exercise 7.4 ($C = 60 \\times 10^{-6}\\text{ F}$, $V_{\\text{rms}} = 110\\text{ V}$, $\\nu = 60\\text{ Hz}$):**
1. **Capacitive Reactance ($X_C$):**
   $$X_C = \\frac{1}{2\\pi\\nu C} = \\frac{1}{2 \\times 3.1416 \\times 60 \\times (60 \\times 10^{-6})} = \\frac{1}{2.262 \\times 10^{-2}} \\approx 44.21\\text{ }\\Omega$$
2. **RMS Current ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C} = \\frac{110\\text{ V}}{44.21\\text{ }\\Omega} \\approx 2.49\\text{ A}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } X_L = 13.82\\text{ }\\Omega, \\quad I_{\\text{rms}} = 15.9\\text{ A}; \\qquad \\text{(B) } X_C = 44.2\\text{ }\\Omega, \\quad I_{\\text{rms}} = 2.49\\text{ A}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-exc-2',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'exercises',
    title:
      'NCERT Exercise 7.5: Net Power Absorbed by Pure Inductor and Pure Capacitor Over a Complete Cycle',
    sourceBadge: 'NCERT Exercise 7.5',
    content: `[STATEMENT]
In Exercises 7.3 and 7.4, what is the net power absorbed by each circuit over a complete cycle? Explain your answer physically and mathematically.
[/STATEMENT]

[DERIVATION]
**1. Mathematical Proof via Phase Angle $\\phi = \\pm 90^\\circ$:**
The average power absorbed by any AC circuit over a complete cycle is:
$$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$$
- **In Exercise 7.3 (Pure Inductor $L = 44\\text{ mH}$):** Current lags voltage by $\\phi = -90^\\circ$ ($-\\pi/2\\text{ rad}$). Therefore:
  $$P_L = V_{\\text{rms}} I_{\\text{rms}} \\cos(-90^\\circ) = (220\\text{ V})(15.9\\text{ A})(0) = 0\\text{ W}$$
- **In Exercise 7.4 (Pure Capacitor $C = 60\\text{ }\\mu\\text{F}$):** Current leads voltage by $\\phi = +90^\\circ$ ($+\\pi/2\\text{ rad}$). Therefore:
  $$P_C = V_{\\text{rms}} I_{\\text{rms}} \\cos(+90^\\circ) = (110\\text{ V})(2.49\\text{ A})(0) = 0\\text{ W}$$

---

**2. Physical Energy Exchange Explanation Over Four Quarter-Cycles:**
- **In an Inductor:** During the $1^{\\text{st}}$ and $3^{\\text{rd}}$ quarter-cycles ($0 \\to T/4$ and $T/2 \\to 3T/4$), $|i(t)|$ increases and energy is absorbed from the source to build the magnetic field ($\\frac{1}{2}Li^2$). During the $2^{\\text{nd}}$ and $4^{\\text{th}}$ quarter-cycles, $|i(t)|$ decreases to zero and the stored magnetic energy is returned completely to the AC source.
- **In a Capacitor:** Similarly, during the charging quarter-cycles, electrostatic energy $\\frac{1}{2}Cv^2$ is stored between the plates, and during the discharging quarter-cycles, the exact same energy is returned to the source.
Thus, the **net energy absorbed over a full cycle is zero** in both circuits ($\\cos\\phi = 0$).
[/DERIVATION]

[RESULT]
$$P_L = 0\\text{ W}, \\qquad P_C = 0\\text{ W} \\quad (\\text{since } \\phi = \\pm 90^\\circ \\implies \\cos\\phi = 0)$$
[/RESULT]`,
  },

  {
    id: 'xii-7-exc-3',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'exercises',
    title:
      'NCERT Exercise 7.7 (Rationalised): Series LCR Circuit Impedance, Phase Angle & Power Dissipation Calculation',
    sourceBadge: 'NCERT Exercise 7.7 (Rationalised)',
    content: `[STATEMENT]
A series LCR circuit with inductor $L = 0.50\\text{ H}$, capacitor $C = 80\\text{ }\\mu\\text{F}$, and resistor $R = 40\\text{ }\\Omega$ is connected to a variable-frequency $230\\text{ V}$ AC supply.
(a) Determine the source angular frequency $\\omega_0$ and linear frequency $\\nu_0$ that drive the circuit in resonance, and obtain the impedance $Z$ and amplitude of current at the resonating frequency.
(b) When the circuit is operated at the standard mains angular frequency $\\omega = 200\\text{ rad s}^{-1}$, calculate the impedance $Z$, the phase angle $\\phi$ between current and voltage, the power factor $\\cos\\phi$, and the average power dissipated in the circuit.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Inductance, $L = 0.50\\text{ H}$
- Capacitance, $C = 80\\text{ }\\mu\\text{F} = 80 \\times 10^{-6}\\text{ F}$
- Resistance, $R = 40\\text{ }\\Omega$
- RMS source voltage, $V_{\\text{rms}} = 230\\text{ V}$

**Part (a): At the Resonating Frequency ($\\omega = \\omega_0$):**
1. **Resonant Angular and Linear Frequency ($\\omega_0, \\nu_0$):**
   $$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.50\\text{ H} \\times 80 \\times 10^{-6}\\text{ F}}} = \\frac{1}{\\sqrt{40 \\times 10^{-6}}} = \\frac{1000}{6.3246} \\approx 158.1\\text{ rad s}^{-1}$$
   $$\\nu_0 = \\frac{\\omega_0}{2\\pi} = \\frac{158.1}{2\\pi} \\approx 25.16\\text{ Hz}$$
2. **Impedance, RMS Current, and Peak Current at Resonance:**
   At resonance ($X_L = X_C$), the impedance is purely resistive:
   $$Z_{\\min} = R = 40\\text{ }\\Omega$$
   $$I_{\\text{rms, max}} = \\frac{V_{\\text{rms}}}{R} = \\frac{230\\text{ V}}{40\\text{ }\\Omega} = 5.75\\text{ A}, \\qquad i_{\\max} = \\sqrt{2}\\,I_{\\text{rms, max}} = 1.414 \\times 5.75 \\approx 8.13\\text{ A}$$

---

**Part (b): Off-Resonance Operation at $\\omega = 200\\text{ rad s}^{-1}$:**
1. **Inductive & Capacitive Reactances ($X_L, X_C$) and Impedance ($Z$):**
   $$X_L = \\omega L = (200\\text{ rad s}^{-1})(0.50\\text{ H}) = 100\\text{ }\\Omega$$
   $$X_C = \\frac{1}{\\omega C} = \\frac{1}{200 \\times 80 \\times 10^{-6}} = \\frac{10^6}{16000} = 62.5\\text{ }\\Omega$$
   $$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{(40)^2 + (100 - 62.5)^2} = \\sqrt{1600 + 1406.25} = \\sqrt{3006.25} \\approx 54.83\\text{ }\\Omega$$
2. **Phase Angle ($\\phi$) and Power Factor ($\\cos\\phi$):**
   $$\\tan\\phi = \\frac{X_C - X_L}{R} = \\frac{62.5 - 100}{40} = -\\frac{37.5}{40} = -0.9375 \\implies \\phi = -43.15^\\circ$$
   (Current lags behind the source voltage by $43.15^\\circ$).
   $$\\cos\\phi = \\frac{R}{Z} = \\frac{40}{54.83} \\approx 0.7295$$
3. **RMS Current and Average Power Dissipated ($P$):**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{230\\text{ V}}{54.83\\text{ }\\Omega} \\approx 4.195\\text{ A}$$
   $$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 R = (4.195)^2 \\times 40 \\approx 703.8\\text{ W}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } \\omega_0 = 158.1\\text{ rad s}^{-1}, \\; Z_{\\min} = 40\\text{ }\\Omega, \\; i_{\\max} = 8.13\\text{ A}; \\quad \\text{(b) At } \\omega = 200\\text{ rad s}^{-1}: Z = 54.83\\text{ }\\Omega, \\; \\phi = -43.15^\\circ, \\; \\cos\\phi = 0.73, \\; P = 704\\text{ W}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-exc-4',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'exercises',
    title:
      'NCERT Exercise 7.9 & Step-Down Transformer Numerical: Power at Resonance & Turns Ratio',
    sourceBadge: 'NCERT Exercise 7.9 & Transformer Exercise',
    content: `[STATEMENT]
**(A) Exercise 7.9:** A series LCR circuit with $R = 20\\text{ }\\Omega$, $L = 1.5\\text{ H}$ and $C = 35\\text{ }\\mu\\text{F}$ is connected to a variable-frequency $200\\text{ V}$ ac supply. When the frequency of the supply equals the natural frequency of the circuit, what is the average power transferred to the circuit in one complete cycle?

**(B) Transformer Exercise:** A power transmission line feeds input power at $2300\\text{ V}$ to a step-down transformer with its primary windings having $4000$ turns. What should be the number of turns in the secondary in order to get output power at $230\\text{ V}$? If the output power is $60\\text{ kW}$ at unity power factor, find the primary and secondary currents assuming an ideal transformer.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 7.9 ($R = 20\\text{ }\\Omega$, $L = 1.5\\text{ H}$, $C = 35\\text{ }\\mu\\text{F}$, $V_{\\text{rms}} = 200\\text{ V}$):**
1. **Condition at Natural (Resonant) Frequency:**
   When the supply frequency equals the natural resonant frequency of the LCR circuit ($\\omega = \\omega_0 = \\frac{1}{\\sqrt{LC}}$), inductive and capacitive reactances cancel ($X_L = X_C$).
   - Impedance at resonance: $Z = R = 20\\text{ }\\Omega$
   - Power factor at resonance: $\\cos\\phi = \\frac{R}{Z} = 1$
2. **RMS Current and Average Power Transferred Over One Cycle:**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{R} = \\frac{200\\text{ V}}{20\\text{ }\\Omega} = 10\\text{ A}$$
   $$P = V_{\\text{rms}} I_{\\text{rms}} \\cos 0^\\circ = 200\\text{ V} \\times 10\\text{ A} \\times 1 = 2000\\text{ W} = 2.0\\text{ kW}$$

---

**Part (B): Step-Down Transformer ($V_p = 2300\\text{ V}$, $N_p = 4000$, $V_s = 230\\text{ V}$, $P = 60\\text{ kW}$):**
1. **Number of Secondary Turns ($N_s$):**
   $$\\frac{N_s}{N_p} = \\frac{V_s}{V_p} \\implies N_s = N_p \\left(\\frac{V_s}{V_p}\\right) = 4000 \\times \\left(\\frac{230}{2300}\\right) = 400\\text{ turns}$$
2. **Secondary and Primary Currents ($I_s, I_p$):**
   $$I_s = \\frac{P}{V_s} = \\frac{60000\\text{ W}}{230\\text{ V}} \\approx 260.9\\text{ A}$$
   $$I_p = \\frac{P}{V_p} = \\frac{60000\\text{ W}}{2300\\text{ V}} \\approx 26.09\\text{ A}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } P = 2000\\text{ W} = 2.0\\text{ kW}; \\qquad \\text{(B) } N_s = 400\\text{ turns}, \\quad I_s = 260.9\\text{ A}, \\quad I_p = 26.09\\text{ A}$$
[/RESULT]`,
  },

  /* ------------------------------------------------------------------------
     4. REFERENCE & COMPETITIVE EDGE (2 PROBLEMS: HALLIDAY & SERWAY)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-7-comp-1',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'competitive',
    title:
      'Condition for Unity Power Factor ($\\cos\\phi = 1$) in an AC Circuit with Inductor and Capacitor',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    content: `[STATEMENT]
An inductive coil of resistance $R = 60\\text{ }\\Omega$ and inductance $L = 0.25\\text{ H}$ is connected across an AC supply of $V_{\\text{rms}} = 200\\text{ V}$ and angular frequency $\\omega = 320\\text{ rad s}^{-1}$.
(a) Determine the initial impedance $Z_0$, phase lag $\\phi_0$, and power factor $\\cos\\phi_0$ of the inductive coil alone.
(b) Derive the general condition on the capacitance $C_s$ of a capacitor connected in **series** with the coil so that the circuit achieves **unity power factor ($\\cos\\phi = 1$)** at angular frequency $\\omega$, and compute $C_s$, the new RMS current, and the maximum average power transferred.
(c) Compare the RMS voltages across $L$ and $C_s$ at unity power factor and show that their phasor sum vanishes ($\\vec{V}_L + \\vec{V}_C = \\vec{0}$).
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Resistance of coil, $R = 60\\text{ }\\Omega$, Inductance $L = 0.25\\text{ H}$
- Source RMS voltage $V_{\\text{rms}} = 200\\text{ V}$, Angular frequency $\\omega = 320\\text{ rad s}^{-1}$

**Part (a): Initial Inductive Coil Parameters (Without Capacitor):**
1. **Inductive Reactance ($X_L$) and Initial Impedance ($Z_0$):**
   $$X_L = \\omega L = (320\\text{ rad s}^{-1})(0.25\\text{ H}) = 80\\text{ }\\Omega$$
   $$Z_0 = \\sqrt{R^2 + X_L^2} = \\sqrt{60^2 + 80^2} = 100\\text{ }\\Omega$$
2. **Initial Power Factor ($\\cos\\phi_0$) and Phase Angle ($\\phi_0$):**
   $$\\cos\\phi_0 = \\frac{R}{Z_0} = \\frac{60}{100} = 0.60 \\text{ (lagging)}, \\qquad \\phi_0 = -\\tan^{-1}\\left(\\frac{80}{60}\\right) = -53.1^\\circ$$

---

**Part (b): Series Capacitance ($C_s$) Required for Unity Power Factor ($\\cos\\phi = 1$):**
1. **General Condition for Unity Power Factor ($\\cos\\phi = 1 \\iff \\phi = 0^\\circ$):**
   In a series LCR circuit, $\\cos\\phi = \\frac{R}{\\sqrt{R^2 + (X_L - X_C)^2}} = 1$ holds if and only if the net reactance vanishes:
   $$X_C = X_L \\implies \\frac{1}{\\omega C_s} = \\omega L \\implies C_s = \\frac{1}{\\omega^2 L}$$
2. **Numerical Value of $C_s$:**
   $$C_s = \\frac{1}{(320\\text{ rad s}^{-1})^2 (0.25\\text{ H})} = \\frac{1}{102400 \\times 0.25} = \\frac{1}{25600}\\text{ F} = 39.06\\text{ }\\mu\\text{F}$$
3. **New Impedance, RMS Current, and Average Power at $\\cos\\phi = 1$:**
   $$Z = R = 60\\text{ }\\Omega, \\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{R} = \\frac{200\\text{ V}}{60\\text{ }\\Omega} = 3.33\\text{ A}$$
   $$P_{\\max} = V_{\\text{rms}} I_{\\text{rms}} (1) = 200 \\times \\frac{10}{3} = 666.7\\text{ W}$$

---

**Part (c): Cancellation of Reactive Voltages Across $L$ and $C_s$:**
$$V_L = I_{\\text{rms}} X_L = \\left(\\frac{10}{3}\\text{ A}\\right)(80\\text{ }\\Omega) = 266.7\\text{ V} \\quad (\\text{leading } \\vec{I}_{\\text{rms}} \\text{ by } +90^\\circ)$$
$$V_C = I_{\\text{rms}} X_C = \\left(\\frac{10}{3}\\text{ A}\\right)(80\\text{ }\\Omega) = 266.7\\text{ V} \\quad (\\text{lagging } \\vec{I}_{\\text{rms}} \\text{ by } -90^\\circ)$$
Since $\\vec{V}_L$ and $\\vec{V}_C$ are equal in magnitude and $180^\\circ$ out of phase, $\\vec{V}_L + \\vec{V}_C = \\vec{0}$, and the entire source voltage drops across the resistance ($V_R = I_{\\text{rms}} R = 200\\text{ V}$).
[/DERIVATION]

[RESULT]
$$\\text{Condition for } \\cos\\phi = 1:\\; X_C = X_L \\implies C_s = \\frac{1}{\\omega^2 L} = 39.06\\text{ }\\mu\\text{F}, \\quad I_{\\text{rms}} = 3.33\\text{ A}, \\quad P_{\\max} = 666.7\\text{ W}$$
[/RESULT]`,
  },

  {
    id: 'xii-7-comp-2',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'competitive',
    title:
      'Choke Coil & Power Factor Correction (Unity Power Factor in Series and Parallel Inductive Loads)',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    content: `[STATEMENT]
An industrial inductive coil (or fluorescent lamp **choke coil**) has resistance $R$ and inductance $L$, and operates on an AC supply of RMS voltage $V_{\\text{rms}}$ and angular frequency $\\omega$.
(a) Explain why a choke coil of large $L$ and very small $R$ is preferred over a rheostat to limit AC current, and state its power factor $\\cos\\phi = \\frac{R}{\\sqrt{R^2 + \\omega^2 L^2}}$.
(b) Derive the capacitance $C_s$ required in **series** and the capacitance $C_p$ required in **parallel** with the $(R, L)$ coil so that the overall **power factor becomes unity ($\\cos\\phi = 1$)**, and show why parallel power-factor correction reduces the line current drawn from the grid.
[/STATEMENT]

[DERIVATION]
**Part (a): Choke Coil Principle:**
A choke coil is a high-inductance, low-resistance iron-core inductor connected in series with a fluorescent tube. It limits the current via its impedance $Z = \\sqrt{R^2 + \\omega^2 L^2}$, while dissipating almost zero power because its power factor is nearly zero:
$$\\cos\\phi = \\frac{R}{\\sqrt{R^2 + \\omega^2 L^2}} \\approx 0 \\quad (\\text{since } \\omega L \\gg R), \\qquad P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi \\approx 0$$
In contrast, a pure resistor (rheostat) would waste substantial power $I_{\\text{rms}}^2 R_{\\text{rheo}}$ as heat.

---

**Part (b): Power Factor Correction to Unity ($\\cos\\phi = 1 \\implies \\phi = 0^\\circ$):**
1. **Case I — Capacitor $C_s$ Connected in Series with $(R, L)$:**
   For the series LCR circuit to have unity power factor ($\\phi = 0$), the capacitive reactance must equal the inductive reactance:
   $$X_{Cs} = X_L \\implies \\frac{1}{\\omega C_s} = \\omega L \\implies C_s = \\frac{1}{\\omega^2 L}$$
   *(Note: Series resonance lowers total impedance to $Z = R$ and increases current, so it is used for tuning rather than fixed-voltage industrial loads).*

2. **Case II — Capacitor $C_p$ Connected in Parallel Across $(R, L)$ (Industrial Power Factor Correction):**
   When connected in parallel across fixed supply voltage $V_{\\text{rms}}$:
   - The inductive load draws current $I_L = \\frac{V_{\\text{rms}}}{\\sqrt{R^2 + \\omega^2 L^2}}$ lagging $V_{\\text{rms}}$ by angle $\\phi_L$, where $\\sin\\phi_L = \\frac{\\omega L}{\\sqrt{R^2 + \\omega^2 L^2}}$. Its lagging wattless (reactive) current component is:
     $$I_{L,\\text{wattless}} = I_L \\sin\\phi_L = \\frac{V_{\\text{rms}} \\omega L}{R^2 + \\omega^2 L^2}$$
   - The parallel capacitor $C_p$ draws a purely leading current $I_C = \\omega C_p V_{\\text{rms}}$ ($90^\\circ$ ahead of $V_{\\text{rms}}$).
   - For the total line current $I_{\\text{line}}$ to be in phase with $V_{\\text{rms}}$ ($\\cos\\phi_{\\text{net}} = 1$), the leading capacitor current $I_C$ must cancel the lagging wattless current $I_L\\sin\\phi_L$:
     $$\\omega C_p V_{\\text{rms}} = \\frac{V_{\\text{rms}} \\omega L}{R^2 + \\omega^2 L^2} \\implies C_p = \\frac{L}{R^2 + \\omega^2 L^2}$$
   This reduces the total RMS current drawn from the transmission line from $I_L$ down to $I_{\\text{line}} = I_L\\cos\\phi_L$, minimizing $I_{\\text{line}}^2 R_{\\text{line}}$ transmission losses!
[/DERIVATION]

[RESULT]
$$\\text{Series Unity PF: } C_s = \\frac{1}{\\omega^2 L}; \\qquad \\text{Parallel Unity PF: } C_p = \\frac{L}{R^2 + \\omega^2 L^2}$$
[/RESULT]`,
  },
];
