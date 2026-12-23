import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciBatteryCell,
  sciGrid,
  sciPanel,
  sciPill,
  sciResistorPath,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH14_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1qSemiconductorsCh14Notes?usp=sharing';

/** Helper for crisp IEEE p-n junction diode symbol centered horizontally at (cx, y). */
function sciDiodeSymbol(cx: number, y: number, color: string = SCI_PALETTE.blueDark, size = 10): string {
  const x1 = cx - size;
  const x2 = cx + size;
  return `<polygon points="${x1},${y - size} ${x1},${y + size} ${x2},${y}" fill="#dbeafe" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/><line x1="${x2}" y1="${y - size}" x2="${x2}" y2="${y + size}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
}

/** Samples exact sine wave or rectified half/full-wave arches over nCycles. */
function sampleRectifierWave(
  x0: number,
  yBase: number,
  amp: number,
  period: number,
  cycles: number,
  mode: 'ac' | 'half' | 'full',
  samples = 140
): string {
  const totalW = period * cycles;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = x0 + totalW * t;
    const s = Math.sin(t * cycles * 2 * Math.PI);
    const val = mode === 'ac' ? s : mode === 'half' ? Math.max(0, s) : Math.abs(s);
    const y = yBase - amp * val;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 14 (SEMICONDUCTOR ELECTRONICS)
   ========================================================================== */
export const CLASS12_CH14_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  ENERGY_BANDS_SOLIDS: {
    caption:
      'Energy band diagrams in solids: (a) Metal/Conductor (overlapping VB & CB, Eg ≈ 0), (b) Insulator (Eg > 3 eV, e.g. Diamond 5.4 eV), (c) Intrinsic Semiconductor (Eg < 3 eV: Si 1.1 eV, Ge 0.72 eV), (d) n-type Semiconductor with Donor level ED just below EC, and (e) p-type Semiconductor with Acceptor level EA just above EV.',
    svg: sciSvg(
      'c12-ch14-bands',
      `
      <!-- Vertical Energy Axis -->
      <line x1="34" y1="268" x2="34" y2="28" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch14-bands-arr-slate)"/>
      <text x="17" y="148" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle" transform="rotate(-90, 17, 148)">Electron Energy (E) →</text>

      <!-- (a) Conductor / Metal (x = 48..152) -->
      <rect x="48" y="48" width="104" height="86" rx="5" fill="#dbeafe" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <rect x="48" y="108" width="104" height="146" rx="5" fill="#10b981" fill-opacity="0.22" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="100" y="76" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Conduction</text>
      <text x="100" y="89" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Band (CB)</text>
      ${sciPill(100, 121, 'Overlap (E<tspan baseline-shift="sub" font-size="75%">g</tspan> ≈ 0)', { color: SCI_PALETTE.roseDark, bg: '#ffffff', border: '#fecdd3', w: 92, h: 19, fontSize: 10, fontFamily: SCI_FONT_SANS })}
      <text x="100" y="196" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Valence</text>
      <text x="100" y="209" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Band (VB)</text>
      ${sciPill(100, 286, '(a) Metal', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 96, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- (b) Insulator (x = 164..268) -->
      <rect x="164" y="40" width="104" height="58" rx="5" fill="#eff6ff" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <text x="216" y="72" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Empty CB</text>
      <text x="216" y="112" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">E<tspan baseline-shift="sub" font-size="75%">C</tspan></text>
      <line x1="176" y1="102" x2="176" y2="198" stroke="${SCI_PALETTE.rose}" stroke-width="1.3" marker-start="url(#c12-ch14-bands-arr-rose)" marker-end="url(#c12-ch14-bands-arr-rose)"/>
      <text x="220" y="148" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">E<tspan baseline-shift="sub" font-size="75%">g</tspan> &gt; 3 eV</text>
      <text x="220" y="164" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">(Diamond: 5.4 eV)</text>
      <text x="216" y="194" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">E<tspan baseline-shift="sub" font-size="75%">V</tspan></text>
      <rect x="164" y="202" width="104" height="58" rx="5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="216" y="235" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Filled VB</text>
      ${sciPill(216, 286, '(b) Insulator', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 98, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- (c) Intrinsic Semiconductor (x = 280..384) -->
      <rect x="280" y="66" width="104" height="56" rx="5" fill="#eff6ff" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <text x="332" y="98" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">CB (E<tspan baseline-shift="sub" font-size="75%">C</tspan>)</text>
      <text x="332" y="148" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">E<tspan baseline-shift="sub" font-size="75%">g</tspan> &lt; 3 eV</text>
      <text x="332" y="164" font-family="${SCI_FONT_SANS}" font-size="8.8" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">(Si: 1.1, Ge: 0.72)</text>
      <rect x="280" y="182" width="104" height="56" rx="5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="332" y="214" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">VB (E<tspan baseline-shift="sub" font-size="75%">V</tspan>)</text>
      ${sciPill(332, 286, '(c) Intrinsic SC', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 102, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- (d) n-type Semiconductor (x = 396..500) -->
      <rect x="396" y="66" width="104" height="56" rx="5" fill="#dbeafe" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <circle cx="418" cy="112" r="2.8" fill="${SCI_PALETTE.blueDark}"/>
      <circle cx="438" cy="112" r="2.8" fill="${SCI_PALETTE.blueDark}"/>
      <circle cx="458" cy="112" r="2.8" fill="${SCI_PALETTE.blueDark}"/>
      <circle cx="478" cy="112" r="2.8" fill="${SCI_PALETTE.blueDark}"/>
      <text x="448" y="92" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">CB (n<tspan baseline-shift="sub" font-size="75%">e</tspan> ≫ n<tspan baseline-shift="sub" font-size="75%">h</tspan>)</text>
      <line x1="402" y1="136" x2="494" y2="136" stroke="${SCI_PALETTE.rose}" stroke-width="1.9" stroke-dasharray="5,3"/>
      <text x="448" y="154" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Donor E<tspan baseline-shift="sub" font-size="75%">D</tspan></text>
      <text x="448" y="168" font-family="${SCI_FONT_SANS}" font-size="8.3" font-weight="600" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">(Just below E<tspan baseline-shift="sub" font-size="75%">C</tspan>)</text>
      <rect x="396" y="182" width="104" height="56" rx="5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <text x="448" y="214" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">VB (E<tspan baseline-shift="sub" font-size="75%">V</tspan>)</text>
      ${sciPill(448, 286, '(d) n-type SC', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 98, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      <!-- (e) p-type Semiconductor (x = 512..616) -->
      <rect x="512" y="66" width="104" height="56" rx="5" fill="#eff6ff" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <text x="564" y="98" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">CB (E<tspan baseline-shift="sub" font-size="75%">C</tspan>)</text>
      <text x="564" y="142" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Acceptor E<tspan baseline-shift="sub" font-size="75%">A</tspan></text>
      <text x="564" y="156" font-family="${SCI_FONT_SANS}" font-size="8.3" font-weight="600" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">(Just above E<tspan baseline-shift="sub" font-size="75%">V</tspan>)</text>
      <line x1="518" y1="168" x2="610" y2="168" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" stroke-dasharray="5,3"/>
      <rect x="512" y="182" width="104" height="56" rx="5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/>
      <circle cx="534" cy="193" r="3" fill="#ffffff" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.5"/>
      <circle cx="554" cy="193" r="3" fill="#ffffff" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.5"/>
      <circle cx="574" cy="193" r="3" fill="#ffffff" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.5"/>
      <circle cx="594" cy="193" r="3" fill="#ffffff" stroke="${SCI_PALETTE.emeraldDark}" stroke-width="1.5"/>
      <text x="564" y="220" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">VB (n<tspan baseline-shift="sub" font-size="75%">h</tspan> ≫ n<tspan baseline-shift="sub" font-size="75%">e</tspan>)</text>
      ${sciPill(564, 286, '(e) p-type SC', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 98, h: 22, fontSize: 11, fontFamily: SCI_FONT_SANS })}

      ${sciPill(332, 330, 'Forbidden Energy Gap:  E<tspan baseline-shift="sub" font-size="75%">g</tspan> = E<tspan baseline-shift="sub" font-size="75%">C</tspan> − E<tspan baseline-shift="sub" font-size="75%">V</tspan>   (Dopant ionisation ΔE ≈ 0.01–0.05 eV)', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 468, h: 24, fontSize: 12, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  PN_JUNCTION_DEPLETION_BARRIER: {
    caption:
      'Formation of a p–n junction: mobile holes (○) in p-side and electrons (●) in n-side diffuse across the junction leaving immobile negative acceptor ions (−) and positive donor ions (+) in Depletion Region W, generating internal electric field E⃗ᵢ (n → p) and electrostatic potential barrier V₀.',
    svg: sciSvg(
      'c12-ch14-pn',
      `
      <!-- ==================== CRYSTAL & DEPLETION REGION ==================== -->
      <rect x="48" y="44" width="204" height="114" rx="5" fill="#eff6ff" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.8"/>
      <rect x="252" y="44" width="136" height="114" fill="#fef3c7" stroke="${SCI_PALETTE.amber}" stroke-width="1.8"/>
      <rect x="388" y="44" width="204" height="114" rx="5" fill="#ecfdf5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.8"/>
      <line x1="320" y1="36" x2="320" y2="165" stroke="${SCI_PALETTE.ink}" stroke-width="2" stroke-dasharray="5,3"/>

      <!-- Headers -->
      <text x="150" y="28" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">p-side (Mobile Holes ○)</text>
      <text x="320" y="28" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">Depletion Region (W)</text>
      <text x="490" y="28" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">n-side (Mobile e⁻ ●)</text>

      <!-- Mobile Holes in p-region -->
      <circle cx="92" cy="76" r="6" fill="#ffffff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <circle cx="146" cy="76" r="6" fill="#ffffff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <circle cx="200" cy="76" r="6" fill="#ffffff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <circle cx="92" cy="116" r="6" fill="#ffffff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <circle cx="146" cy="116" r="6" fill="#ffffff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <circle cx="200" cy="116" r="6" fill="#ffffff" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="146" y="146" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Majority Carriers: Holes</text>

      <!-- Immobile Acceptor Ions (-) on p-side of Depletion Layer -->
      <circle cx="272" cy="68" r="8.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/><text x="272" y="72" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−</text>
      <circle cx="300" cy="68" r="8.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/><text x="300" y="72" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−</text>
      <circle cx="272" cy="100" r="8.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/><text x="272" y="104" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−</text>
      <circle cx="300" cy="100" r="8.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/><text x="300" y="104" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−</text>
      <circle cx="272" cy="132" r="8.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/><text x="272" y="136" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−</text>
      <circle cx="300" cy="132" r="8.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="1.6"/><text x="300" y="136" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−</text>

      <!-- Immobile Donor Ions (+) on n-side of Depletion Layer -->
      <circle cx="340" cy="68" r="8.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/><text x="340" y="72" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+</text>
      <circle cx="368" cy="68" r="8.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/><text x="368" y="72" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+</text>
      <circle cx="340" cy="100" r="8.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/><text x="340" y="104" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+</text>
      <circle cx="368" cy="100" r="8.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/><text x="368" y="104" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+</text>
      <circle cx="340" cy="132" r="8.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/><text x="340" y="136" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+</text>
      <circle cx="368" cy="132" r="8.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="1.6"/><text x="368" y="136" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">+</text>

      <!-- Mobile Electrons in n-region -->
      <circle cx="440" cy="76" r="5.5" fill="${SCI_PALETTE.ink}"/>
      <circle cx="494" cy="76" r="5.5" fill="${SCI_PALETTE.ink}"/>
      <circle cx="548" cy="76" r="5.5" fill="${SCI_PALETTE.ink}"/>
      <circle cx="440" cy="116" r="5.5" fill="${SCI_PALETTE.ink}"/>
      <circle cx="494" cy="116" r="5.5" fill="${SCI_PALETTE.ink}"/>
      <circle cx="548" cy="116" r="5.5" fill="${SCI_PALETTE.ink}"/>
      <text x="494" y="146" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">Majority Carriers: Electrons</text>

      <!-- ==================== ELECTRIC FIELD & EQUILIBRIUM CURRENTS ==================== -->
      <line x1="92" y1="180" x2="196" y2="180" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch14-pn-arr-blue)"/>
      <text x="144" y="200" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">diffusion</tspan> (p → n)</text>

      <line x1="378" y1="180" x2="262" y2="180" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" marker-end="url(#c12-ch14-pn-arr-rose)"/>
      ${sciPill(320, 202, 'Barrier Field E⃗_{i} (n → p)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 146, h: 20, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}

      <line x1="548" y1="180" x2="444" y2="180" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch14-pn-arr-emerald)"/>
      <text x="496" y="200" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">drift</tspan> (n → p)</text>

      <!-- ==================== POTENTIAL BARRIER PROFILE V(x) ==================== -->
      <line x1="252" y1="158" x2="252" y2="328" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="388" y1="158" x2="388" y2="328" stroke="${SCI_PALETTE.light}" stroke-width="1.2" stroke-dasharray="4,3"/>

      <path d="M 76 322 L 252 322 C 296 322 344 252 388 252 L 564 252" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.8"/>

      <!-- Barrier Potential Height V0 Bracket -->
      <line x1="252" y1="322" x2="424" y2="322" stroke="${SCI_PALETTE.muted}" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="414" y1="319" x2="414" y2="255" stroke="${SCI_PALETTE.ink}" stroke-width="1.6" marker-start="url(#c12-ch14-pn-arr-slate)" marker-end="url(#c12-ch14-pn-arr-slate)"/>
      ${sciPill(502, 286, 'Potential Barrier V<tspan baseline-shift="sub" font-size="75%">0</tspan>', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 142, h: 22, fontSize: 13, fontFamily: SCI_FONT_SERIF })}
      <text x="502" y="311" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">(Si ≈ 0.7 V, Ge ≈ 0.3 V)</text>
      <text x="164" y="308" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Potential Barrier Profile V(x)</text>
    `
    ),
  },

  DIODE_IV_CHARACTERISTICS: {
    caption:
      'p–n junction diode biasing circuits and V–I characteristics: (a) Forward bias (p→+, n→−, mA scale); (b) Reverse bias (p→−, n→+, μA scale); (c) Complete V–I curves showing knee voltages Vk (Ge 0.2 V, Si 0.7 V), dynamic resistance rd, and breakdown voltage −Vbr.',
    svg: sciSvg(
      'c12-ch14-diodeiv',
      `
      <!-- ==================== (a) FORWARD BIAS CIRCUIT ==================== -->
      ${sciPanel(18, 18, 234, 156, '(a) Forward Bias (p → +, n → −)', { accent: SCI_PALETTE.blueDark })}
      <polyline points="48,74 172,74" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <polyline points="194,74 226,74 226,138 140,138" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <polyline points="124,138 48,138 48,74" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      ${sciDiodeSymbol(114, 74, SCI_PALETTE.blueDark, 10)}
      <text x="98" y="62" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">p</text>
      <text x="130" y="62" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="start">n</text>

      <!-- Milliammeter (mA) & Parallel Voltmeter (V) -->
      <circle cx="183" cy="74" r="11" fill="#ffffff" stroke="${SCI_PALETTE.blueDark}" stroke-width="1.7"/>
      <text x="183" y="78" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">mA</text>
      <polyline points="72,74 72,106 122,106" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <polyline points="144,106 156,106 156,74" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <circle cx="133" cy="106" r="9.5" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="133" y="109.5" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">V</text>

      <!-- Battery (+ on left toward p) -->
      ${sciBatteryCell(132, 138, { posOnLeft: true, height: 22, gap: 8 })}
      <text x="115" y="132" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">+</text>
      <text x="148" y="132" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="start">−</text>
      <text x="135" y="164" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">Depletion width W ↓  (mA)</text>

      <!-- ==================== (b) REVERSE BIAS CIRCUIT ==================== -->
      ${sciPanel(18, 184, 234, 158, '(b) Reverse Bias (p → −, n → +)', { accent: SCI_PALETTE.roseDark })}
      <polyline points="48,242 172,242" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <polyline points="194,242 226,242 226,306 140,306" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <polyline points="124,306 48,306 48,242" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      ${sciDiodeSymbol(114, 242, SCI_PALETTE.roseDark, 10)}
      <text x="98" y="230" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">p</text>
      <text x="130" y="230" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="start">n</text>

      <!-- Microammeter (uA) & Parallel Voltmeter (V) -->
      <circle cx="183" cy="242" r="11" fill="#ffffff" stroke="${SCI_PALETTE.roseDark}" stroke-width="1.7"/>
      <text x="183" y="246" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">μA</text>
      <polyline points="72,242 72,274 122,274" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <polyline points="144,274 156,274 156,242" fill="none" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <circle cx="133" cy="274" r="9.5" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="133" y="277.5" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">V</text>

      <!-- Reversed Battery (- on left toward p, + on right toward n) -->
      ${sciBatteryCell(132, 306, { posOnLeft: false, height: 22, gap: 8 })}
      <text x="115" y="300" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">−</text>
      <text x="148" y="300" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">+</text>
      <text x="135" y="332" font-family="${SCI_FONT_SANS}" font-size="9" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Depletion width W ↑  (μA)</text>

      <!-- ==================== (c) COMPLETE V-I CHARACTERISTICS ==================== -->
      ${sciPanel(264, 18, 358, 324, '(c) Diode V–I Characteristics (mA vs. μA)', { accent: SCI_PALETTE.ink })}
      ${sciGrid(286, 64, 602, 316, 4, 4)}

      <!-- Centered 4-way Axes at (444, 210) -->
      <line x1="280" y1="210" x2="608" y2="210" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-start="url(#c12-ch14-diodeiv-arr-slate)" marker-end="url(#c12-ch14-diodeiv-arr-slate)"/>
      <line x1="444" y1="324" x2="444" y2="62" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-start="url(#c12-ch14-diodeiv-arr-slate)" marker-end="url(#c12-ch14-diodeiv-arr-slate)"/>

      <!-- Axis Labels -->
      <text x="606" y="230" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">V<tspan baseline-shift="sub" font-size="75%">F</tspan> (V) →</text>
      <text x="382" y="198" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">← V<tspan baseline-shift="sub" font-size="75%">R</tspan> (V)</text>
      <text x="452" y="76" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="start">I<tspan baseline-shift="sub" font-size="75%">F</tspan> (mA)</text>
      <text x="452" y="324" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="start">I<tspan baseline-shift="sub" font-size="75%">R</tspan> (μA)</text>

      <!-- Threshold Voltage Ticks -->
      <line x1="472" y1="206" x2="472" y2="214" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <line x1="532" y1="206" x2="532" y2="214" stroke="${SCI_PALETTE.ink}" stroke-width="1.4"/>
      <text x="472" y="229" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">0.2 V</text>
      <text x="532" y="229" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">0.7 V</text>

      <!-- Ge Curve (knee at x = 472) -->
      <path d="M 444 210 C 458 210 466 206 474 190 C 484 162 494 114 504 72" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="2.3" stroke-dasharray="5,3"/>
      <text x="506" y="84" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">Ge</text>

      <!-- Si Curve (knee at x = 532) -->
      <path d="M 444 210 C 492 210 518 206 534 192 C 550 172 562 122 574 72" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.7"/>
      <text x="576" y="86" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">Si</text>

      <!-- Dynamic Resistance Triangle on Si -->
      <line x1="554" y1="152" x2="567" y2="152" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="567" y1="152" x2="567" y2="108" stroke="${SCI_PALETTE.rose}" stroke-width="1.5" stroke-dasharray="3,2"/>
      ${sciPill(572, 174, 'r<tspan baseline-shift="sub" font-size="75%">d</tspan> = ΔV<tspan baseline-shift="sub" font-size="75%">F</tspan>/ΔI<tspan baseline-shift="sub" font-size="75%">F</tspan>', { color: SCI_PALETTE.ink, bg: '#ffffff', border: '#cbd5e1', w: 80, h: 20, fontSize: 11.5, fontFamily: SCI_FONT_SERIF })}

      <!-- Reverse Characteristic (Quadrant III: uA) -->
      <path d="M 444 210 C 434 226 412 228 318 230 C 306 232 302 246 300 314" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="2.5"/>
      <line x1="300" y1="210" x2="300" y2="314" stroke="${SCI_PALETTE.rose}" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="302" y="198" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">−V<tspan baseline-shift="sub" font-size="75%">br</tspan></text>
      <text x="372" y="252" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">I<tspan baseline-shift="sub" font-size="75%">0</tspan> (~μA)</text>
    `
    ),
  },

  HALF_AND_FULL_WAVE_RECTIFIERS: {
    caption:
      'Rectifier circuits & time-aligned waveforms: (a) Half-Wave Rectifier with single diode D conducting during positive half-cycles (fout = fin); (b) Center-Tapped Full-Wave Rectifier with D₁ & D₂ conducting on alternate half-cycles to drive unidirectional current through RL (fout = 2fin).',
    svg: sciSvg(
      'c12-ch14-rectifiers',
      `
      <!-- ==================== (a) HALF-WAVE RECTIFIER ==================== -->
      ${sciPanel(18, 16, 294, 364, '(a) Half-Wave Rectifier (f<tspan baseline-shift="sub" font-size="75%">out</tspan> = f<tspan baseline-shift="sub" font-size="75%">in</tspan>)', { accent: SCI_PALETTE.blueDark })}

      <!-- Transformer + Single Diode D + Load RL -->
      <circle cx="44" cy="114" r="12" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <path d="M 37 114 Q 40.5 107 44 114 T 51 114" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <polyline points="44,102 44,78 74,78" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <polyline points="44,126 44,150 74,150" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <path d="M 74 78 C 82 83 82 93 74 96 C 82 101 82 111 74 114 C 82 119 82 129 74 132 C 82 137 82 147 74 150" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <line x1="87" y1="76" x2="87" y2="152" stroke="${SCI_PALETTE.muted}" stroke-width="1.6"/>
      <line x1="92" y1="76" x2="92" y2="152" stroke="${SCI_PALETTE.muted}" stroke-width="1.6"/>
      <path d="M 105 78 C 97 83 97 93 105 96 C 97 101 97 111 105 114 C 97 119 97 129 105 132 C 97 137 97 147 105 150" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>

      <line x1="105" y1="78" x2="160" y2="78" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      ${sciDiodeSymbol(170, 78, SCI_PALETTE.blueDark, 9)}
      <text x="170" y="64" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">D</text>
      <line x1="180" y1="78" x2="248" y2="78" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      ${sciResistorPath(248, 78, 248, 150, { bodyLen: 42, peaks: 5, amp: 5.5, stroke: SCI_PALETTE.roseDark, strokeWidth: 1.8 })}
      <line x1="105" y1="150" x2="248" y2="150" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <text x="260" y="118" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}">R<tspan baseline-shift="sub" font-size="75%">L</tspan></text>

      <!-- Vertically Aligned Input AC & Half-Wave Output (x = 46..266; T = 110px) -->
      <line x1="101" y1="180" x2="101" y2="324" stroke="${SCI_PALETTE.grid}" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="156" y1="180" x2="156" y2="324" stroke="${SCI_PALETTE.grid}" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="211" y1="180" x2="211" y2="324" stroke="${SCI_PALETTE.grid}" stroke-width="1.1" stroke-dasharray="3,3"/>

      <line x1="40" y1="208" x2="274" y2="208" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <path d="${sampleRectifierWave(46, 208, 22, 110, 2, 'ac')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="298" y="211" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">V<tspan baseline-shift="sub" font-size="75%">in</tspan></text>

      <line x1="40" y1="300" x2="274" y2="300" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <path d="${sampleRectifierWave(46, 300, 34, 110, 2, 'half')}" fill="#ffe4e6" fill-opacity="0.5" stroke="${SCI_PALETTE.rose}" stroke-width="2.4"/>
      <text x="73.5" y="288" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">D</text>
      <text x="183.5" y="288" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">D</text>
      <text x="128.5" y="292" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">OFF</text>
      <text x="238.5" y="292" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">OFF</text>
      <text x="298" y="299" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">V<tspan baseline-shift="sub" font-size="75%">out</tspan></text>

      ${sciPill(165, 354, 'I<tspan baseline-shift="sub" font-size="75%">dc</tspan> = I<tspan baseline-shift="sub" font-size="75%">m</tspan>/π,   I<tspan baseline-shift="sub" font-size="75%">rms</tspan> = I<tspan baseline-shift="sub" font-size="75%">m</tspan>/2,   f<tspan baseline-shift="sub" font-size="75%">out</tspan> = f<tspan baseline-shift="sub" font-size="75%">in</tspan>', { color: SCI_PALETTE.ink, bg: '#f8fafc', border: '#cbd5e1', w: 238, h: 24, fontSize: 12, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) FULL-WAVE CENTER-TAP RECTIFIER ==================== -->
      ${sciPanel(328, 16, 294, 364, '(b) Full-Wave Rectifier (f<tspan baseline-shift="sub" font-size="75%">out</tspan> = 2f<tspan baseline-shift="sub" font-size="75%">in</tspan>)', { accent: SCI_PALETTE.emeraldDark })}

      <!-- Center-Tap Transformer + D1, D2 + RL between X & CT -->
      <circle cx="352" cy="115" r="12" fill="#ffffff" stroke="${SCI_PALETTE.ink}" stroke-width="1.6"/>
      <path d="M 345 115 Q 348.5 108 352 115 T 359 115" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="1.6"/>
      <polyline points="352,103 352,76 378,76" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <polyline points="352,127 352,154 378,154" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <path d="M 378 76 C 386 82 386 92 378 96 C 386 102 386 112 378 115 C 386 120 386 130 378 134 C 386 140 386 150 378 154" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>
      <line x1="391" y1="74" x2="391" y2="156" stroke="${SCI_PALETTE.muted}" stroke-width="1.6"/>
      <line x1="396" y1="74" x2="396" y2="156" stroke="${SCI_PALETTE.muted}" stroke-width="1.6"/>
      <path d="M 409 76 C 401 82 401 92 409 96 C 401 102 401 112 409 115 C 401 120 401 130 409 134 C 401 140 401 150 409 154" fill="none" stroke="${SCI_PALETTE.ink}" stroke-width="1.7"/>

      <!-- Diode D1 (Top, S1) & Diode D2 (Bottom, S2) -->
      <line x1="409" y1="76" x2="454" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      ${sciDiodeSymbol(464, 76, SCI_PALETTE.blueDark, 9)}
      <text x="464" y="63" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">D<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <line x1="474" y1="76" x2="528" y2="76" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>

      <line x1="409" y1="154" x2="454" y2="154" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      ${sciDiodeSymbol(464, 154, SCI_PALETTE.emeraldDark, 9)}
      <text x="464" y="170" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">D<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <line x1="474" y1="154" x2="528" y2="154" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>

      <!-- Common Cathode Bus -> External Load RL cleanly on right returning to Center Tap CT -->
      <line x1="528" y1="76" x2="528" y2="154" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="415" y="110" font-family="${SCI_FONT_SANS}" font-size="8.5" font-weight="700" fill="${SCI_PALETTE.ink}">CT</text>
      <line x1="409" y1="115" x2="442" y2="115" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      ${sciResistorPath(442, 115, 528, 115, { bodyLen: 52, peaks: 5, amp: 5, stroke: SCI_PALETTE.roseDark, strokeWidth: 1.8 })}
      <text x="484" y="133" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">R<tspan baseline-shift="sub" font-size="75%">L</tspan> (Out)</text>
      <text x="536" y="118" font-family="${SCI_FONT_SERIF}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}">X</text>

      <!-- Vertically Aligned Input AC & Full-Wave Pulsating DC Output (x = 356..576; T = 110px) -->
      <line x1="411" y1="180" x2="411" y2="324" stroke="${SCI_PALETTE.grid}" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="466" y1="180" x2="466" y2="324" stroke="${SCI_PALETTE.grid}" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="521" y1="180" x2="521" y2="324" stroke="${SCI_PALETTE.grid}" stroke-width="1.1" stroke-dasharray="3,3"/>

      <line x1="350" y1="208" x2="584" y2="208" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <path d="${sampleRectifierWave(356, 208, 22, 110, 2, 'ac')}" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2"/>
      <text x="608" y="211" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">V<tspan baseline-shift="sub" font-size="75%">in</tspan></text>

      <line x1="350" y1="300" x2="584" y2="300" stroke="${SCI_PALETTE.muted}" stroke-width="1.2"/>
      <path d="${sampleRectifierWave(356, 300, 34, 110, 2, 'full')}" fill="#d1fae5" fill-opacity="0.52" stroke="${SCI_PALETTE.emerald}" stroke-width="2.4"/>
      <text x="383.5" y="288" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">D<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="438.5" y="288" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">D<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="493.5" y="288" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">D<tspan baseline-shift="sub" font-size="75%">1</tspan></text>
      <text x="548.5" y="288" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">D<tspan baseline-shift="sub" font-size="75%">2</tspan></text>
      <text x="608" y="299" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="end">V<tspan baseline-shift="sub" font-size="75%">out</tspan></text>

      ${sciPill(475, 354, 'I<tspan baseline-shift="sub" font-size="75%">dc</tspan> = 2I<tspan baseline-shift="sub" font-size="75%">m</tspan>/π,   I<tspan baseline-shift="sub" font-size="75%">rms</tspan> = I<tspan baseline-shift="sub" font-size="75%">m</tspan>/√2,   f<tspan baseline-shift="sub" font-size="75%">out</tspan> = 2f<tspan baseline-shift="sub" font-size="75%">in</tspan>', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 242, h: 24, fontSize: 12, fontFamily: SCI_FONT_SERIF })}
    `,
      640,
      396
    ),
  },
};

/* ==========================================================================
   CHAPTER 14 ENTRIES (6 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH14_ENTRIES: PhysicsEntry[] = [
  /* ========================================================================
     1. CORE DERIVATIONS, DIAGRAMS & CIRCUITS (6 RATIONALIZED SYLLABUS ITEMS)
     ======================================================================== */
  {
    id: 'xii-14-der-1',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'derivations',
    title: '14.1 Energy Band Theory of Solids — Conductors, Insulators & Semiconductors',
    sourceBadge: 'CBSE Board / NCERT Core §14.2',
    content: `[STATEMENT]
Explain how discrete atomic energy levels split into continuous **energy bands** when atoms are brought together to form a crystalline solid. Define **Valence Band ($E_V$)**, **Conduction Band ($E_C$)**, and **Forbidden Energy Gap ($E_g$)**, and distinguish between **conductors (metals)**, **insulators**, and **semiconductors** on the basis of energy band diagrams.
[/STATEMENT]

[DIAGRAM:ENERGY_BANDS_SOLIDS]

[DERIVATION]
**1. Origin of Energy Bands in a Crystal Lattice:**
In an isolated atom (such as Silicon, $Z = 14$, configuration $1s^2 2s^2 2p^6 3s^2 3p^2$), electrons occupy sharply defined, discrete energy levels.
- When $N$ atoms ($\sim 10^{23}\\text{ atoms cm}^{-3}$) come close together to form a periodic crystal lattice of interatomic spacing $a \\approx 2\text{–}3\\,\\text{\\AA}$, the outer valence electron wavefunctions of neighbouring atoms overlap strongly.
- By **Pauli's Exclusion Principle**, no two electrons in the entire interacting crystal system can have the exact same set of quantum states. Consequently, each outer atomic level splits into $2N$ (or $4N$ for hybridised $sp^3$ states) closely spaced levels separated by $\\Delta E \\sim 10^{-23}\\text{ eV}$, forming a quasi-continuous **energy band**:
  1. **Valence Band (VB, Top Edge $E_V$):** The lower energy band formed by the bonding $sp^3$ states containing the valence electrons. At absolute zero ($T = 0\\text{ K}$), the valence band is **completely filled**.
  2. **Conduction Band (CB, Bottom Edge $E_C$):** The next higher permitted energy band formed by the anti-bonding states. At $T = 0\\text{ K}$ in an insulator or semiconductor, the conduction band is **completely empty**. Electrons promoted to the conduction band are free to move throughout the crystal and contribute to electric current.
  3. **Forbidden Energy Gap / Band Gap ($E_g = E_C - E_V$):** The minimum energy separation between the top of the valence band ($E_V$) and the bottom of the conduction band ($E_C$) in which **no allowed electron energy states exist** in a pure crystal.

---

**2. Classification of Solids Based on Energy Band Diagrams:**

| Property | 1. Conductors (Metals) | 2. Insulators | 3. Semiconductors |
| :--- | :--- | :--- | :--- |
| **Energy Band Structure** | Either the conduction band is **partially filled** (e.g., $\\text{Na, Cu}$), OR the valence and conduction bands **overlap** ($E_C < E_V$, e.g., $\\text{Zn, Mg}$). | A **completely filled** valence band is separated from an **empty** conduction band by a **very large forbidden gap**. | A filled valence band (at $0\\text{ K}$) is separated from an empty conduction band by a **small forbidden energy gap**. |
| **Band Gap ($E_g = E_C - E_V$)** | **$E_g = 0\\text{ eV}$** (No forbidden gap) | **$E_g > 3\\text{ eV}$** (e.g., Diamond $= 5.4\\text{ eV}$) | **$E_g < 3\\text{ eV}$** ($\\text{Si} = 1.1\\text{ eV}, \\text{Ge} = 0.72\\text{ eV}$) |
| **Free Carrier Density at $300\\text{ K}$** | Very large ($n \\sim 10^{28}\text{–}10^{29}\\text{ m}^{-3}$) | Negligible ($n \\approx 0$) | Moderate ($n_i \\sim 10^{16}\text{–}10^{19}\\text{ m}^{-3}$), controllable by doping |
| **Resistivity ($\\rho$)** | $10^{-8}\text{–}10^{-2}\\,\\Omega\\text{ m}$ | $10^{11}\text{–}10^{19}\\,\\Omega\\text{ m}$ | $10^{-5}\text{–}10^{6}\\,\\Omega\\text{ m}$ |
| **Temperature Effect on $\\rho$** | $\\rho$ **increases** with $T$ ($\\alpha > 0$) | $\\rho$ is extremely high | $\\rho$ **decreases** exponentially with $T$ ($\\alpha < 0$) |
[/DERIVATION]

[RESULT]
$$E_g = E_C - E_V: \\qquad \\text{Metals: } E_g \\approx 0; \\qquad \\text{Semiconductors: } E_g < 3\\text{ eV } (\\text{Si: } 1.1\\text{ eV}, \\text{Ge: } 0.72\\text{ eV}); \\qquad \\text{Insulators: } E_g > 3\\text{ eV}$$
[/RESULT]

[TIP]
**Crucial Board Question — Behaviour of a Semiconductor at Absolute Zero ($T = 0\\text{ K}$):** At $T = 0\\text{ K}$, thermal energy $k_B T = 0$, so all valence electrons remain locked in covalent bonds in the completely filled valence band and the conduction band is completely empty. Therefore, **at $T = 0\\text{ K}$, an intrinsic semiconductor behaves as a perfect insulator**!
[/TIP]`,
  },

  {
    id: 'xii-14-der-2',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'derivations',
    title: '14.2 Intrinsic vs. Extrinsic Semiconductors ($n$-type and $p$-type), Donor/Acceptor Energy Levels & Mass-Action Law',
    sourceBadge: 'CBSE Board / NCERT Core §14.3–14.4',
    content: `[STATEMENT]
Distinguish between **intrinsic** and **extrinsic ($n$-type and $p$-type)** semiconductors. Explain the formation of **donor energy levels ($E_D$)** in pentavalent-doped $n$-type semiconductors and **acceptor energy levels ($E_A$)** in trivalent-doped $p$-type semiconductors. State the **law of mass action** ($n_e n_h = n_i^2$) and derive the expression for total current $I = I_e + I_h$ and electrical conductivity $\\sigma = e(n_e \\mu_e + n_h \\mu_h)$.
[/STATEMENT]

[DERIVATION]
**1. Intrinsic Semiconductors:**
A chemically pure semiconductor crystal (such as pure Group-14 **Silicon ($\\text{Si}$)** or **Germanium ($\\text{Ge}$)**), free from any impurity atoms, is called an **intrinsic semiconductor**.
- Each $\\text{Si}$ or $\\text{Ge}$ atom has $4$ valence electrons and forms $4$ covalent bonds with its four nearest tetrahedral neighbours.
- At room temperature ($T \\approx 300\\text{ K}$), thermal agitation breaks a few covalent bonds. Each broken bond sets free one **conduction electron** (charge $-e$) in the conduction band and leaves behind an empty covalent bond site called a **hole** (effective positive charge $+e$) in the valence band.
- Because electrons and holes are generated strictly in pairs:
  $$n_e = n_h = n_i \\quad \\text{--- (Equation 1)}$$
  where $n_i$ is the **intrinsic carrier concentration**.

---

**2. Extrinsic Semiconductors & Doping:**
The deliberate, controlled addition of a small quantity (typically $1\\text{ part per million, ppm}$) of a suitable pentavalent or trivalent impurity into a pure semiconductor to drastically increase its conductivity is called **doping**, and the doped crystal is called an **extrinsic semiconductor**.

**(A) $n$-Type Semiconductor (Doped with Pentavalent Group-15 Impurity: $\\text{P, As, Sb}$):**
- When a pentavalent atom (having $5$ valence electrons) substitutes a $\\text{Si}$ atom, four of its electrons form covalent bonds with four neighbouring $\\text{Si}$ atoms, while the **fifth electron** is very weakly bound to the parent impurity core ($+e$).
- The ionisation energy required to detach this fifth electron into the conduction band is only **$\\Delta E_D \\approx 0.01\\text{ eV}$ in $\\text{Ge}$ and $0.05\\text{ eV}$ in $\\text{Si}$**.
- In the energy band diagram, these pentavalent **donor impurities** introduce a discrete **Donor Energy Level ($E_D$)** just **$0.01\text{–}0.05\\text{ eV}$ below the conduction band edge $E_C$**.
- At room temperature, almost all donor atoms are thermally ionised ($n_e \\approx N_D$), so **electrons are the majority carriers** and **holes are the minority carriers**:
  $$n_e \\gg n_h \\quad (\\text{in } n\\text{-type semiconductor})$$

**(B) $p$-Type Semiconductor (Doped with Trivalent Group-13 Impurity: $\\text{B, Al, In, Ga}$):**
- When a trivalent atom (having $3$ valence electrons) substitutes a $\\text{Si}$ atom, it forms three covalent bonds while the fourth bond has an electron deficiency—a **hole**.
- An electron from a neighbouring $\\text{Si–Si}$ covalent bond in the valence band needs only **$0.01\text{–}0.05\\text{ eV}$** to jump into this vacancy, leaving a mobile hole in the valence band.
- In the energy band diagram, these trivalent **acceptor impurities** introduce a discrete **Acceptor Energy Level ($E_A$)** just **$0.01\text{–}0.05\\text{ eV}$ above the valence band edge $E_V$**.
- Here, **holes are the majority carriers** ($n_h \\approx N_A$) and **electrons are the minority carriers**:
  $$n_h \\gg n_e \\quad (\\text{in } p\\text{-type semiconductor})$$

---

**3. Law of Mass Action in Thermal Equilibrium:**
In thermal equilibrium, the rate of thermal generation of electron–hole pairs equals the rate of recombination ($\propto n_e n_h$). Consequently, for both intrinsic and extrinsic semiconductors at a given temperature $T$:
$$n_e \\cdot n_h = n_i^2 \\quad \\text{--- (Equation 2: Mass-Action Law)}$$

---

**4. Total Electric Current ($I$) and Electrical Conductivity ($\\sigma$):**
When an external electric field $\\vec{E}$ is applied across a semiconductor block of length $l$ and cross-sectional area $A$:
- Conduction electrons drift opposite to $\\vec{E}$ with drift speed $v_e = \\mu_e E$, producing electron current $I_e = n_e e A v_e$.
- Valence holes drift in the direction of $\\vec{E}$ with drift speed $v_h = \\mu_h E$, producing hole current $I_h = n_h e A v_h$.
- Since electrons and holes carry opposite charges moving in opposite directions, their conventional currents **add in the same direction**:
  $$I = I_e + I_h = e A (n_e v_e + n_h v_h) \\quad \\text{--- (Equation 3)}$$
Dividing by $A$ gives the current density $J = \\frac{I}{A} = \\sigma E$:
$$\\sigma = \\frac{1}{\\rho} = e \\left(n_e \\mu_e + n_h \\mu_h\\right) \\quad \\text{--- (Equation 4)}$$
[/DERIVATION]

[RESULT]
$$n_e n_h = n_i^2, \\qquad I = I_e + I_h = e A (n_e v_e + n_h v_h), \\qquad \\sigma = \\frac{1}{\\rho} = e (n_e \\mu_e + n_h \\mu_h)$$
[/RESULT]

[TIP]
**Overall Electrical Neutrality of $n$-Type and $p$-Type Crystals:**
A common misconception is that an $n$-type semiconductor is negatively charged and a $p$-type semiconductor is positively charged. **Both $n$-type and $p$-type semiconductors are strictly electrically neutral as a whole**, because every mobile electron or hole is contributed by an electrically neutral dopant atom!
[/TIP]`,
  },

  {
    id: 'xii-14-der-3',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'derivations',
    title: '14.3 $p$-$n$ Junction Formation — Diffusion Current, Drift Current, Depletion Region & Potential Barrier ($V_0$)',
    sourceBadge: 'CBSE Board / NCERT Core §14.5',
    content: `[STATEMENT]
Explain the two fundamental processes—**diffusion** and **drift**—that occur during the formation of a **$p$-$n$ junction**. Describe how the **depletion region** (space-charge region) and the **potential barrier ($V_0$)** are established across the junction, and state the condition for dynamic equilibrium in an unbiased $p$-$n$ junction.
[/STATEMENT]

[DIAGRAM:PN_JUNCTION_DEPLETION_BARRIER]

[DERIVATION]
**1. Formation of a $p$-$n$ Junction & Process I: Diffusion of Majority Carriers**
When a single silicon or germanium crystal wafer is doped so that one half is $p$-type ($n_h \\gg n_e$) and the other half is $n$-type ($n_e \\gg n_h$), a sharp **metallurgical $p$-$n$ junction** is formed between them.
- Because of the huge **concentration gradient** across the junction (high hole density in $p$-side, high electron density in $n$-side):
  - **Holes diffuse from the $p$-side to the $n$-side** ($p \\to n$).
  - **Electrons diffuse from the $n$-side to the $p$-side** ($n \\to p$).
- This motion of majority charge carriers across the junction due to concentration gradient constitutes the **diffusion current ($I_{\\text{diffusion}}$)** directed from $p$-side to $n$-side.

---

**2. Formation of the Depletion Region (Space-Charge Region):**
- When an electron diffuses from the $n$-side across the junction, it leaves behind an **immobile, positively charged ionised donor core ($+N_D$)** on the $n$-side of the junction, and recombines with a hole on the $p$-side.
- Similarly, when a hole diffuses from the $p$-side to the $n$-side, it uncovers an **immobile, negatively charged ionised acceptor core ($-N_A$)** on the $p$-side of the junction.
- Consequently, a thin layer ($\sim 0.5\\,\\mu\\text{m}$) on either side of the junction becomes **completely depleted of mobile charge carriers** and contains only fixed, uncompensated ionised dopant cores. This region is called the **depletion region** or **space-charge region**.

---

**3. Barrier Electric Field ($\\vec{E}_B$) & Process II: Drift of Minority Carriers**
- The layer of positive donor ions on the $n$-side and negative acceptor ions on the $p$-side sets up an **internal barrier electric field $\\vec{E}_B$ directed from the $n$-side to the $p$-side**.
- If a thermally generated **minority carrier** (an electron in the $p$-side or a hole in the $n$-side) wanders into the depletion region, this internal field $\\vec{E}_B$ sweeps it across the junction (electrons from $p \\to n$, holes from $n \\to p$).
- This motion of minority carriers driven by the internal electric field $\\vec{E}_B$ constitutes the **drift current ($I_{\\text{drift}}$)** directed from $n$-side to $p$-side (opposite to $I_{\\text{diffusion}}$).

---

**4. Dynamic Equilibrium & Potential Barrier ($V_0$):**
- Initially, $I_{\\text{diffusion}} > I_{\\text{drift}}$. As more majority carriers diffuse, the depletion region widens and the opposing electric field $\\vec{E}_B$ grows stronger, retarding further diffusion until **dynamic equilibrium** is reached where:
  $$I_{\\text{diffusion}} = I_{\\text{drift}} \\implies I_{\\text{net}} = 0 \\quad \\text{(in an unbiased } p\\text{-}n \\text{ junction)}$$
- In equilibrium, the $n$-side is at a higher electrostatic potential than the $p$-side by a potential difference $V_0 = E_B W$, called the **potential barrier** or **built-in voltage**:
  - For Germanium ($\text{Ge}$): $V_0 \\approx 0.2\text{–}0.3\\text{ V}$
  - For Silicon ($\text{Si}$): $V_0 \\approx 0.6\text{–}0.7\\text{ V}$
[/DERIVATION]

[RESULT]
- **Diffusion Current ($p \\to n$):** Due to **majority carriers** driven by concentration gradient.
- **Drift Current ($n \\to p$):** Due to **minority carriers** driven by internal barrier field $\\vec{E}_B$.
- **Unbiased Equilibrium:** $I_{\\text{diffusion}} = I_{\\text{drift}} \\implies I_{\\text{net}} = 0$, with barrier potential $V_0 \\approx 0.7\\text{ V (Si)}$ or $0.2\\text{ V (Ge)}$.
[/RESULT]

[TIP]
**Why Can't a Voltmeter Connected Across an Unbiased $p$-$n$ Junction Measure $V_0 = 0.7\\text{ V}$?** Because in thermal equilibrium, the contact potentials formed at the metal–semiconductor leads at the two ends exactly cancel the internal junction barrier potential $V_0$ (otherwise it would drive a perpetual current in a passive loop, violating the Second Law of Thermodynamics!).
[/TIP]`,
  },

  {
    id: 'xii-14-der-4',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'derivations',
    title: '14.4 $p$-$n$ Junction Diode Under Forward Bias and Reverse Bias & $I$-$V$ Characteristic Curves',
    sourceBadge: 'CBSE Board / NCERT Core §14.6',
    content: `[STATEMENT]
Explain the behaviour of a **$p$-$n$ junction diode** under:
1. **Forward Bias** ($p$-side connected to positive terminal and $n$-side to negative terminal of an external battery).
2. **Reverse Bias** ($p$-side connected to negative terminal and $n$-side to positive terminal of an external battery).
Sketch the experimental circuit and complete **$V\text{–}I$ characteristic curves** in both quadrants, defining **threshold (cut-in) voltage ($V_k$)**, **reverse saturation current ($I_0$)**, **breakdown voltage ($V_{br}$)**, and **dynamic resistance ($r_d = \\frac{\\Delta V}{\\Delta I}$)**.
[/STATEMENT]

[DIAGRAM:DIODE_IV_CHARACTERISTICS]

[DERIVATION]
**1. $p$-$n$ Junction Diode Under Forward Bias:**
- **Connection:** The $p$-side is connected to the **positive ($+$)** terminal and the $n$-side is connected to the **negative ($-$)** terminal of a variable DC voltage source $V$.
- **Effect on Depletion Width & Barrier Height:** The applied electric field $\\vec{E}_{\\text{ext}}$ (from $p \\to n$) **opposes** the internal barrier field $\\vec{E}_B$ (from $n \\to p$). Consequently:
  1. The **width $W$ of the depletion region decreases**.
  2. The **effective potential barrier decreases** from $V_0$ to $(V_0 - V)$.
- **Forward Current ($I_F$ in $\\text{mA}$) & Cut-in / Knee Voltage ($V_k$):**
  - For $V < V_k$, the remaining barrier $(V_0 - V)$ still restricts most majority carriers, so current is very small.
  - Once $V$ crosses the **threshold / cut-in / knee voltage ($V_k \\approx 0.2\\text{ V}$ for $\\text{Ge}$ and $0.7\\text{ V}$ for $\\text{Si}$)**, the barrier is virtually eliminated. Majority carriers (holes from $p \\to n$, electrons from $n \\to p$) flood across the junction (**minority carrier injection**), and the forward current rises **exponentially** in **milliamperes ($\\text{mA}$)** according to Shockley's diode equation:
    $$I = I_0 \\left(e^{eV / (\\eta k_B T)} - 1\\right)$$

---

**2. $p$-$n$ Junction Diode Under Reverse Bias:**
- **Connection:** The $p$-side is connected to the **negative ($-$)** terminal and the $n$-side is connected to the **positive ($+$)** terminal of the external battery $V$.
- **Effect on Depletion Width & Barrier Height:** The applied electric field $\\vec{E}_{\\text{ext}}$ (from $n \\to p$) **aids and reinforces** the internal barrier field $\\vec{E}_B$. Consequently:
  1. Mobile majority carriers are pulled away from the junction, so the **width $W$ of the depletion region increases**.
  2. The **effective potential barrier increases** from $V_0$ to $(V_0 + V)$, completely suppressing majority carrier diffusion ($I_{\\text{diffusion}} \\approx 0$).
- **Reverse Saturation Current ($I_0$ in $\\mu\\text{A}$) & Breakdown Voltage ($V_{br}$):**
  - The high barrier field sweeps thermally generated **minority carriers** across the junction, producing a tiny **reverse saturation current ($I_0$)** of the order of **microamperes ($\\mu\\text{A}$) in $\\text{Ge}$ or nanoamperes ($\\text{nA}$) in $\\text{Si}$**.
  - Because $I_0$ is limited by the thermal generation rate of minority carriers (temperature $T$) rather than the barrier height, **$I_0$ is practically independent of the reverse bias voltage** up to a critical **breakdown voltage ($V_{br}$)**, where reverse current rises sharply due to Zener/avalanche multiplication.

---

**3. Dynamic (AC) Resistance of a Diode ($r_d$):**
Because the $V\text{–}I$ curve of a diode is non-linear (non-ohmic), we define its **dynamic resistance ($r_d$)** at an operating point as the ratio of a small change in voltage $\\Delta V$ to the resulting small change in current $\\Delta I$:
$$r_d = \\frac{\\Delta V}{\\Delta I} \\quad \\text{--- (Equation 1)}$$
- In **forward bias** (above $V_k$), $r_d$ is very small (**$\\sim 10\text{–}100\\,\\Omega$**).
- In **reverse bias**, $r_d$ is extremely high (**$\\sim 10^6\\,\\Omega = 1\\text{ M}\\Omega$**).
This huge ratio of reverse-to-forward resistance makes the $p$-$n$ junction diode an **unidirectional valve (rectifier)**.
[/DERIVATION]

[RESULT]
| Parameter | Forward Bias ($p \\to +,\\; n \\to -$) | Reverse Bias ($p \\to -,\\; n \\to +$) |
| :--- | :--- | :--- |
| **Effective Barrier Potential** | **Decreases** to $(V_0 - V)$ | **Increases** to $(V_0 + V)$ |
| **Depletion Region Width ($W$)** | **Decreases** (Narrows) | **Increases** (Widens) |
| **Dominant Charge Carriers** | **Majority carriers** (Diffusion, $\\text{mA}$) | **Minority carriers** (Drift, $\\mu\\text{A}$) |
| **Dynamic Resistance ($r_d = \\frac{\\Delta V}{\\Delta I}$)** | Very low ($10\text{–}100\\,\\Omega$) | Extremely high ($\sim 10^6\\,\\Omega$) |
[/RESULT]

[TIP]
**Notice the Different Current Scales in Quadrant I vs. Quadrant III!** When drawing the $V\text{–}I$ characteristic graph in board exams, always explicitly label the positive vertical axis in **milliamperes ($\\text{mA}$)** and the negative vertical axis in **microamperes ($\\mu\\text{A}$)**—examiners award a dedicated half-mark for correct axis units!
[/TIP]`,
  },

  {
    id: 'xii-14-der-5',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'derivations',
    title: '14.5 $p$-$n$ Junction Diode as a Half-Wave Rectifier',
    sourceBadge: 'CBSE Board / NCERT Core §14.7',
    content: `[STATEMENT]
What is **rectification**? With the help of a labeled circuit diagram and input/output voltage waveforms, explain the working of a **$p$-$n$ junction diode as a half-wave rectifier**. State the relationship between its output ripple frequency $f_{\\text{out}}$ and input AC frequency $f_{\\text{in}}$, along with the expressions for average DC current ($I_{\\text{dc}}$) and RMS current ($I_{\\text{rms}}$).
[/STATEMENT]

[DIAGRAM:HALF_AND_FULL_WAVE_RECTIFIERS]

[DERIVATION]
**1. Principle of Rectification:**
The process of converting alternating current/voltage (AC) into unidirectional pulsating direct current/voltage (DC) is called **rectification**, and the circuit used is called a **rectifier**.
- **Principle:** An ideal $p$-$n$ junction diode offers **zero resistance** (acts as a closed switch) when **forward biased**, and **infinite resistance** (acts as an open switch) when **reverse biased**. Thus, it conducts current in only one direction.

---

**2. Circuit Arrangement of a Half-Wave Rectifier:**
- The AC mains supply to be rectified is fed to the primary coil $P_1 P_2$ of a **step-down transformer**.
- The secondary coil $S_1 S_2$ of the transformer is connected in series with a single $p$-$n$ junction diode $D$ and a load resistor $R_L$, across which the rectified output voltage $V_{\\text{out}} = I_L R_L$ is taken.

---

**3. Working Over One Complete AC Cycle:**
Let the alternating voltage across the secondary coil $S_1 S_2$ be $v_s = V_m \\sin(\\omega t)$ of frequency $f_{\\text{in}} = \\frac{\\omega}{2\\pi}$:
1. **During the Positive Half-Cycle ($0 < t < \\frac{T}{2}$):**
   - Terminal $S_1$ is positive ($+$) and terminal $S_2$ is negative ($-$).
   - The diode $D$ is **forward biased**, offers negligible resistance, and **conducts current** through the load resistor $R_L$.
   - Consequently, an output voltage pulse $v_{\\text{out}} = v_s$ appears across $R_L$ during the positive half-cycle.
2. **During the Negative Half-Cycle ($\\frac{T}{2} < t < T$):**
   - Terminal $S_1$ becomes negative ($-$) and terminal $S_2$ becomes positive ($+$).
   - The diode $D$ is **reverse biased**, offers extremely high resistance, and **does not conduct** ($i_L \\approx 0$).
   - Consequently, **no output voltage appears across $R_L$** ($v_{\\text{out}} = 0$) during the negative half-cycle.

---

**4. Output Characteristics of a Half-Wave Rectifier:**
Because only one half of each input AC wave appears in the output:
1. **Output Ripple Frequency ($f_{\\text{out}}$):** One output pulse is produced for every complete input cycle ($T_{\\text{out}} = T_{\\text{in}}$):
   $$f_{\\text{out}} = f_{\\text{in}} \\quad (\\text{e.g., } 50\\text{ Hz input} \\implies 50\\text{ Hz output})$$
2. **Average (DC) Output Current ($I_{\\text{dc}}$) and Voltage ($V_{\\text{dc}}$):**
   $$I_{\\text{dc}} = \\frac{1}{2\\pi}\\int_0^\\pi I_m \\sin(\\omega t)\\,d(\\omega t) = \\frac{I_m}{\\pi} \\approx 0.318 I_m, \\qquad V_{\\text{dc}} = \\frac{V_m}{\\pi}$$
3. **RMS Output Current ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\sqrt{\\frac{1}{2\\pi}\\int_0^\\pi I_m^2 \\sin^2(\\omega t)\\,d(\\omega t)} = \\frac{I_m}{2} = 0.5 I_m$$
4. **Maximum Rectification Efficiency ($\\eta_{\\text{max}}$):**
   $$\\eta = \\frac{P_{\\text{dc}}}{P_{\\text{ac}}} = \\frac{I_{\\text{dc}}^2 R_L}{I_{\\text{rms}}^2 (r_f + R_L)} \\le \\frac{(I_m/\\pi)^2}{(I_m/2)^2} = \\frac{4}{\\pi^2} \\approx 40.6\\%$$
[/DERIVATION]

[RESULT]
$$f_{\\text{out}} = f_{\\text{in}}, \\qquad I_{\\text{dc}} = \\frac{I_m}{\\pi}, \\qquad I_{\\text{rms}} = \\frac{I_m}{2}, \\qquad \\eta_{\\text{max}} = 40.6\\%, \\qquad \\text{PIV} = V_m$$
[/RESULT]

[TIP]
**Peak Inverse Voltage (PIV):** During the non-conducting negative half-cycle, the entire peak secondary voltage $V_m$ appears as reverse bias across the diode. To prevent damage, the **reverse breakdown voltage $V_{br}$ of the diode must be greater than the Peak Inverse Voltage ($V_{br} > V_m$)**.
[/TIP]`,
  },

  {
    id: 'xii-14-der-6',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'derivations',
    title: '14.6 Center-Tap Full-Wave Rectifier (Circuit, Working & Input/Output Waveforms)',
    sourceBadge: 'CBSE Board / NCERT Core §14.7',
    content: `[STATEMENT]
With the help of a labeled circuit diagram and input/output waveforms, explain the working of a **center-tapped full-wave rectifier** using two $p$-$n$ junction diodes $D_1$ and $D_2$. Explain why its output ripple frequency is $f_{\\text{out}} = 2 f_{\\text{in}}$ and state the expressions for its average DC current ($I_{\\text{dc}}$), RMS current ($I_{\\text{rms}}$), and rectification efficiency ($\\eta_{\\text{max}}$).
[/STATEMENT]

[DIAGRAM:HALF_AND_FULL_WAVE_RECTIFIERS]

[DERIVATION]
**1. Circuit Arrangement of a Center-Tap Full-Wave Rectifier:**
- The secondary winding $S_1 S_2$ of a step-down transformer is provided with a grounded midpoint connection called the **Center Tap ($CT$)**, which serves as the zero-potential reference.
- The $p$-sides (anodes) of two identical diodes $D_1$ and $D_2$ are connected to the outer ends $S_1$ and $S_2$ of the secondary coil, respectively.
- Their $n$-sides (cathodes) are joined together at a common node $X$, and the **load resistor $R_L$** is connected between node $X$ and the center tap $CT$.

---

**2. Working Over Both Half-Cycles of AC Input:**
1. **During the Positive Half-Cycle ($0 < t < \\frac{T}{2}$):**
   - End $S_1$ is positive ($+$) and end $S_2$ is negative ($-$) with respect to the center tap $CT$.
   - Diode **$D_1$ is forward biased and conducts**, while diode **$D_2$ is reverse biased and remains cut off (OFF)**.
   - Current flows along the path $S_1 \\to D_1 \\to X \\to R_L \\to CT$ (from $X$ to $CT$ through the load resistor $R_L$), producing an output voltage pulse across $R_L$.
2. **During the Negative Half-Cycle ($\\frac{T}{2} < t < T$):**
   - Polarity reverses: end $S_1$ becomes negative ($-$) and end $S_2$ becomes positive ($+$) with respect to $CT$.
   - Now diode **$D_1$ is reverse biased (OFF)**, while diode **$D_2$ is forward biased and conducts**.
   - Current flows along the path $S_2 \\to D_2 \\to X \\to R_L \\to CT$—**in the exact same direction through the load resistor $R_L$**!

Thus, unidirectional current flows through $R_L$ during **both** halves of the input AC cycle, giving a continuous series of positive half-sine voltage pulses across $R_L$.

---

**3. Input/Output Waveforms & Output Characteristics:**
1. **Input/Output Waveforms:** While the voltages at $S_1$ and $S_2$ with respect to $CT$ are $180^\\circ$ out of phase, $D_1$ rectifies the positive half-cycles and $D_2$ rectifies the negative half-cycles, combining across $R_L$ into a full-wave rectified unidirectional waveform.
2. **Output Ripple Frequency ($f_{\\text{out}}$):** Because the negative half-cycle is inverted into a second positive pulse within the same period $T_{\\text{in}}$, the output waveform repeats every $\\frac{T_{\\text{in}}}{2}$. Hence, the **output ripple frequency is twice the input AC frequency**:
   $$f_{\\text{out}} = 2 f_{\\text{in}} \\quad (\\text{e.g., } 50\\text{ Hz input} \\implies 100\\text{ Hz output})$$
3. **Average (DC) Current & RMS Current:**
   $$I_{\\text{dc}} = \\frac{2 I_m}{\\pi} \\approx 0.637 I_m, \\qquad I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707 I_m$$
4. **Maximum Rectification Efficiency ($\\eta_{\\text{max}}$):**
   $$\\eta_{\\text{max}} = \\frac{(2I_m/\\pi)^2}{(I_m/\\sqrt{2})^2} = \\frac{8}{\\pi^2} \\approx 81.2\\% \\quad (\\text{twice that of a half-wave rectifier})$$
[/DERIVATION]

[RESULT]
$$f_{\\text{out}} = 2 f_{\\text{in}}, \\qquad I_{\\text{dc}} = \\frac{2 I_m}{\\pi}, \\qquad V_{\\text{dc}} = \\frac{2 V_m}{\\pi}, \\qquad I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}}, \\qquad \\eta_{\\text{max}} = 81.2\\%$$
[/RESULT]

[TIP]
**Comparison Table (Half-Wave vs. Full-Wave Rectifier):**
- **Number of Diodes:** $1$ (Half-Wave) vs. $2$ (Center-Tap Full-Wave).
- **Output Frequency (for $50\\text{ Hz}$ input):** $50\\text{ Hz}$ vs. $100\\text{ Hz}$.
- **Average DC Current:** $\\frac{I_m}{\\pi}$ vs. $\\frac{2I_m}{\\pi}$.
- **Maximum Efficiency:** $40.6\\%$ vs. $81.2\\%$.
[/TIP]`,
  },

  /* ========================================================================
     2. SELECTED NCERT SOLVED EXAMPLES (4 EXAMPLES)
     ======================================================================== */
  {
    id: 'xii-14-ex-1',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'examples',
    title: 'NCERT Example 14.1: Why Carbon (Diamond) is an Insulator While Silicon and Germanium are Semiconductors',
    sourceBadge: 'NCERT Solved Example 14.1',
    content: `[STATEMENT]
$\\text{C}$, $\\text{Si}$, and $\\text{Ge}$ have the same lattice structure (Group-14 tetrahedral diamond lattice with $4$ valence electrons). Why is $\\text{C}$ (diamond) an insulator while $\\text{Si}$ and $\\text{Ge}$ are intrinsic semiconductors?
[/STATEMENT]

[DERIVATION]
**1. Electronic Configuration & Principal Quantum Number ($n$) of Valence Electrons:**
All three elements belong to Group 14 of the periodic table and have $4$ valence electrons forming covalent $sp^3$ bonds, but their valence electrons lie in shells of progressively higher principal quantum number $n$:
- **Carbon ($Z = 6$):** $1s^2 \\, \\mathbf{2s^2 2p^2}$ (Valence electrons in the **$2^{\\text{nd}}$ orbit**, $n = 2$, very close to the nucleus).
- **Silicon ($Z = 14$):** $1s^2 2s^2 2p^6 \\, \\mathbf{3s^2 3p^2}$ (Valence electrons in the **$3^{\\text{rd}}$ orbit**, $n = 3$).
- **Germanium ($Z = 32$):** $[\\text{Ar}] 3d^{10} \\, \\mathbf{4s^2 4p^2}$ (Valence electrons in the **$4^{\\text{th}}$ orbit**, $n = 4$, farthest from the nucleus).

---

**2. Effect on Bond Strength & Forbidden Energy Gap ($E_g$):**
- As the principal quantum number $n$ increases from $\\text{C} \\to \\text{Si} \\to \\text{Ge}$, the valence electrons are located at a larger distance from the nucleus and are more strongly shielded by inner core shells.
- Consequently, the energy required to break a covalent bond and promote a valence electron into the conduction band—the **forbidden energy gap ($E_g$)**—decreases markedly down the group:
  - **Carbon (Diamond):** $E_g = 5.4\\text{ eV}$
  - **Silicon ($\\text{Si}$):** $E_g = 1.1\\text{ eV}$
  - **Germanium ($\\text{Ge}$):** $E_g = 0.72\\text{ eV}$

---

**3. Thermal Excitation at Room Temperature ($T = 300\\text{ K}$):**
- In **Carbon (diamond)**, the band gap ($5.4\\text{ eV}$) is so large compared to thermal energy at room temperature ($k_B T \\approx 0.026\\text{ eV}$) that virtually no electrons can be thermally excited into the conduction band. With zero free carriers, diamond is an **insulator**.
- In **Silicon ($1.1\\text{ eV}$)** and **Germanium ($0.72\\text{ eV}$)**, the energy gap is small enough that room-temperature thermal agitation excites a significant number of electrons into the conduction band (generating holes in the valence band), making them **intrinsic semiconductors** (with $n_i(\\text{Ge}) > n_i(\\text{Si})$ because $E_g(\\text{Ge}) < E_g(\\text{Si})$).
[/DERIVATION]

[RESULT]
$$E_g(\\text{C}) = 5.4\\text{ eV (Insulator)} \\; > \\; E_g(\\text{Si}) = 1.1\\text{ eV (Semiconductor)} \\; > \\; E_g(\\text{Ge}) = 0.72\\text{ eV (Semiconductor)}$$
[/RESULT]

[TIP]
**What About Tin ($\\text{Sn}$, $n = 5$) Next in Group 14?** Continuing down Group 14 to Tin ($\\text{Sn}$, valence electrons in the $5^{\\text{th}}$ shell), the band gap shrinks all the way to **$E_g \\approx 0\\text{ eV}$ ($0.08\\text{ eV}$ in grey tin)**, so Tin is a **metal/conductor**! Thus, Group 14 exhibits the complete transition: $\\text{C (Insulator)} \\to \\text{Si, Ge (Semiconductors)} \\to \\text{Sn, Pb (Metals)}$.
[/TIP]`,
  },

  {
    id: 'xii-14-ex-2',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'examples',
    title: 'NCERT Example 14.2: Electron and Hole Concentrations in 1 ppm Arsenic-Doped Silicon',
    sourceBadge: 'NCERT Solved Example 14.2',
    content: `[STATEMENT]
Suppose a pure $\\text{Si}$ crystal has $5 \\times 10^{28}\\text{ atoms m}^{-3}$. It is doped by $1\\text{ ppm}$ concentration of pentavalent $\\text{As}$ (Arsenic). Calculate the number of electrons and holes per $\\text{m}^3$. Given that $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Atomic density of pure $\\text{Si}$ crystal, $N_{\\text{Si}} = 5 \\times 10^{28}\\text{ atoms m}^{-3}$
- Doping concentration of pentavalent Arsenic ($\\text{As}$) $= 1\\text{ ppm}$ ($1\\text{ part per } 10^6\\text{ Si atoms}$)
- Intrinsic carrier concentration, $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$

---

**Step 1: Concentration of Donor Impurity Atoms ($N_D$) & Majority Electrons ($n_e$)**
A doping level of $1\\text{ ppm}$ means $1$ Arsenic atom is added for every $10^6$ Silicon atoms. Therefore, the number of donor $\\text{As}$ atoms per $\\text{m}^3$ is:
$$N_D = \\frac{5 \\times 10^{28}\\text{ m}^{-3}}{10^6} = 5 \\times 10^{22}\\text{ m}^{-3}$$
At room temperature, practically every pentavalent $\\text{As}$ atom donates one free electron to the conduction band, and $N_D \\gg n_i$ ($5 \\times 10^{22} \\gg 1.5 \\times 10^{16}$). Hence, the **electron concentration ($n_e$)** is:
$$n_e \\approx N_D = 5.0 \\times 10^{22}\\text{ m}^{-3}$$

---

**Step 2: Minority Hole Concentration ($n_h$) Using the Law of Mass Action**
By the mass-action law in thermal equilibrium:
$$n_e n_h = n_i^2 \\implies n_h = \\frac{n_i^2}{n_e}$$
Substituting $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$ and $n_e = 5.0 \\times 10^{22}\\text{ m}^{-3}$:
$$n_h = \\frac{(1.5 \\times 10^{16})^2}{5.0 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{5.0 \\times 10^{22}} = 0.45 \\times 10^{10}\\text{ m}^{-3} = 4.5 \\times 10^9\\text{ m}^{-3}$$
[/DERIVATION]

[RESULT]
**Electron concentration ($n_e$):** $5.0 \\times 10^{22}\\text{ m}^{-3}$
**Hole concentration ($n_h$):** $4.5 \\times 10^9\\text{ m}^{-3}$
[/RESULT]

[TIP]
**Physical Insight on Recombination Suppression:** Notice that doping with just $1\\text{ ppm}$ of Arsenic not only boosted the electron concentration by a factor of $3.3 \\times 10^6$, it also **depressed the hole concentration from $1.5 \\times 10^{16}\\text{ m}^{-3}$ down to $4.5 \\times 10^9\\text{ m}^{-3}$** because the abundant free electrons rapidly recombine with thermally generated holes!
[/TIP]`,
  },

  {
    id: 'xii-14-ex-3',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'examples',
    title: 'NCERT Example 14.3: Why a $p$-$n$ Junction Cannot Be Formed by Physically Pressing Two Slabs Together',
    sourceBadge: 'NCERT Solved Example 14.3',
    content: `[STATEMENT]
Can we take one slab of $p$-type semiconductor and physically join (press) it to another $n$-type semiconductor to get a $p$-$n$ junction? Explain with quantitative reasoning.
[/STATEMENT]

[DERIVATION]
**Answer: No!** A working $p$-$n$ junction **cannot** be fabricated simply by placing or pressing a separate $p$-type slab in physical contact with an $n$-type slab.

---

**Quantitative Physical Reasoning:**
1. **Atomic Lattice Spacing vs. Surface Roughness:**
   - The interatomic crystal lattice spacing in Silicon or Germanium is only **$a \\approx 2\text{–}3\\,\\text{\\AA}$** ($2\text{–}3 \\times 10^{-10}\\text{ m}$).
   - No matter how finely we polish two separate semiconductor slabs, their surfaces still have microscopic hills, valleys, and air/oxide gaps of roughness **$\\sim 1000\\,\\text{\\AA}$** ($0.1\\,\\mu\\text{m}$) at the atomic scale—which is **hundreds of times larger than the interatomic bond length**!
2. **Discontinuity of Energy Bands & Charge Flow:**
   - Because of this microscopic gap and broken surface bonds (dangling bonds), there is **no continuous crystal lattice** across the boundary.
   - Flowing electrons and holes cannot diffuse smoothly from one slab to the other; instead, the contact acts as a **discontinuity (an insulating air gap / high-resistance boundary)** rather than a semiconductor junction.

---

**How a True $p$-$n$ Junction is Fabricated:**
To achieve atomic-scale lattice continuity across the metallurgical junction, a $p$-$n$ junction must be formed inside a **single continuous monolithic crystal**—for example, by diffusing or ion-implanting trivalent ($p$-type) impurities into one side of a single-crystal $n$-type Silicon wafer.
[/DERIVATION]

[RESULT]
**No.** Surface roughness ($\sim 1000\\,\\text{\\AA}$) is vastly larger than interatomic crystal spacing ($2\text{–}3\\,\\text{\\AA}$), preventing continuous covalent bonding and carrier diffusion across two pressed slabs.
[/RESULT]

[TIP]
**1-Line Key Phrase for CBSE Board Exams:** Always include the phrase: *"The microscopic roughness of any polished surface is much larger than the interatomic crystal spacing ($2\text{–}3\\,\\text{\\AA}$), so continuous atomic contact and energy band continuity cannot be achieved by pressing two slabs together."*
[/TIP]`,
  },

  {
    id: 'xii-14-ex-4',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'examples',
    title: 'NCERT Example 14.4: Calculating Forward Dynamic Resistance and Reverse Resistance from Diode $V$-$I$ Curve',
    sourceBadge: 'NCERT Solved Example 14.4',
    content: `[STATEMENT]
From the experimental $V\text{–}I$ characteristic curve of a silicon diode:
- In forward bias: $V_D = 0.7\\text{ V}$ at $I_D = 10\\text{ mA}$, and $V_D = 0.8\\text{ V}$ at $I_D = 20\\text{ mA}$.
- In reverse bias: at $V_D = -10\\text{ V}$, the reverse leakage current is $I_D = -1.0\\,\\mu\\text{A}$.
Calculate the resistance of the diode at: (a) $I_D = 15\\text{ mA}$, and (b) $V_D = -10\\text{ V}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Forward Dynamic Resistance ($r_d$) at $I_D = 15\\text{ mA}$**
Considering the straight-line portion of the forward characteristic between $I_1 = 10\\text{ mA}$ (where $V_1 = 0.7\\text{ V}$) and $I_2 = 20\\text{ mA}$ (where $V_2 = 0.8\\text{ V}$), which brackets $I_D = 15\\text{ mA}$:
- Change in forward voltage:
  $$\\Delta V = V_2 - V_1 = 0.8\\text{ V} - 0.7\\text{ V} = 0.1\\text{ V}$$
- Change in forward current:
  $$\\Delta I = I_2 - I_1 = 20\\text{ mA} - 10\\text{ mA} = 10\\text{ mA} = 10 \\times 10^{-3}\\text{ A}$$
- Therefore, the forward dynamic resistance $r_d$ is:
  $$r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{0.1\\text{ V}}{10 \\times 10^{-3}\\text{ A}} = 10\\,\\Omega$$

---

**Part (b): Reverse Resistance ($R_r$) at $V_D = -10\\text{ V}$**
In the reverse-bias region, at $V = -10\\text{ V}$, the reverse current is $I = -1.0\\,\\mu\\text{A} = -1.0 \\times 10^{-6}\\text{ A}$:
$$R_r = \\frac{V}{I} = \\frac{10\\text{ V}}{1.0 \\times 10^{-6}\\text{ A}} = 1.0 \\times 10^7\\,\\Omega = 10\\text{ M}\\Omega$$
[/DERIVATION]

[RESULT]
**(a) Forward dynamic resistance (at $15\\text{ mA}$):** $r_d = 10\\,\\Omega$
**(b) Reverse resistance (at $-10\\text{ V}$):** $R_r = 1.0 \\times 10^7\\,\\Omega = 10\\text{ M}\\Omega$
[/RESULT]

[TIP]
**Rectifying Ratio ($R_r / r_d$):** Notice that the ratio of reverse resistance to forward resistance for this silicon diode is $\\frac{10^7\\,\\Omega}{10\\,\\Omega} = 10^6 : 1$! This one-million-to-one resistance ratio is why we can treat a silicon diode as a closed switch when forward-biased and an open switch when reverse-biased.
[/TIP]`,
  },

  /* ========================================================================
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ======================================================================== */
  {
    id: 'xii-14-exc-1',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.1 / 14.2: Majority/Minority Carriers & Dopant Valency in $n$-Type and $p$-Type Semiconductors',
    sourceBadge: 'NCERT Back Exercise 14.1 & 14.2',
    content: `[STATEMENT]
(a) (**Exercise 14.1**) In an $n$-type silicon, which of the following statements is true:
(i) Electrons are majority carriers and trivalent atoms are the dopants.
(ii) Electrons are minority carriers and pentavalent atoms are the dopants.
(iii) Holes are minority carriers and pentavalent atoms are the dopants.
(iv) Holes are majority carriers and trivalent atoms are the dopants.
(b) (**Exercise 14.2**) Which of the statements given in Exercise 14.1 is true for $p$-type semiconductors? Also state the relationship between $n_e, n_h,$ and $n_i$ in both cases.
[/STATEMENT]

[DERIVATION]
**Analysis for Part (a): $n$-Type Silicon**
1. An $n$-type semiconductor is obtained by doping pure tetravalent Silicon (Group 14) with **pentavalent impurity atoms** (Group 15 donor atoms such as $\\text{P, As, Sb}$).
2. Each pentavalent dopant atom donates one extra conduction electron, making **electrons the majority carriers** ($n_e \\gg n_i$) and **holes the minority carriers** ($n_h = \\frac{n_i^2}{n_e} \\ll n_i$):
   $$n_e \\gg n_h \\qquad \\text{and} \\qquad n_e n_h = n_i^2$$
3. Therefore, statement **(iii) "Holes are minority carriers and pentavalent atoms are the dopants"** is **TRUE**.

---

**Analysis for Part (b): $p$-Type Semiconductors**
1. A $p$-type semiconductor is obtained by doping pure Silicon or Germanium with **trivalent impurity atoms** (Group 13 acceptor atoms such as $\\text{B, Al, In, Ga}$).
2. Each trivalent dopant atom creates one valence-band vacancy (hole), making **holes the majority carriers** ($n_h \\gg n_i$) and **electrons the minority carriers** ($n_e = \\frac{n_i^2}{n_h} \\ll n_i$):
   $$n_h \\gg n_e \\qquad \\text{and} \\qquad n_e n_h = n_i^2$$
3. Therefore, statement **(iv) "Holes are majority carriers and trivalent atoms are the dopants"** is **TRUE** for $p$-type semiconductors.
[/DERIVATION]

[RESULT]
**(a) For $n$-type Silicon:** Statement **(iii)** is true (Holes are minority carriers; pentavalent atoms are dopants; $n_e \\gg n_h$).
**(b) For $p$-type Semiconductors:** Statement **(iv)** is true (Holes are majority carriers; trivalent atoms are dopants; $n_h \\gg n_e$).
[/RESULT]

[TIP]
**Charge-Neutrality Equation inside Doped Semiconductors:**
If $N_D^+$ is the concentration of positively ionised donor atoms and $N_A^-$ is the concentration of negatively ionised acceptor atoms, exact bulk electrical neutrality requires total positive charge density to equal total negative charge density:
$$n_h + N_D^+ = n_e + N_A^-$$
[/TIP]`,
  },

  {
    id: 'xii-14-exc-2',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.4: Hole Diffusion in an Unbiased $p$-$n$ Junction & Effect of Biasing on Potential Barrier',
    sourceBadge: 'NCERT Back Exercise 14.4',
    content: `[STATEMENT]
(a) In an unbiased $p$-$n$ junction, holes diffuse from the $p$-region to $n$-region because:
(i) free electrons in the $n$-region attract them.
(ii) they move across the junction by the potential difference.
(iii) hole concentration in $p$-region is more as compared to $n$-region.
(iv) All the above.
(b) When a forward bias is applied to a $p$-$n$ junction, it:
(i) raises the potential barrier.
(ii) reduces the majority carrier current to zero.
(iii) lowers the potential barrier.
(iv) None of the above.
Explain the physical reason for both answers.
[/STATEMENT]

[DERIVATION]
**Part (a): Cause of Hole Diffusion in an Unbiased $p$-$n$ Junction**
- In an unbiased $p$-$n$ junction, both the $p$-region and the $n$-region are initially electrically neutral, so there is no initial electrostatic attraction pulling holes across, and the internal potential barrier $V_0$ that forms actually *opposes* hole movement from $p \\to n$.
- Instead, holes diffuse from the $p$-region to the $n$-region purely due to **thermal random motion driven by the steep concentration gradient**—because the **hole concentration in the $p$-region ($n_{hp}$) is vastly greater than the hole concentration in the $n$-region ($n_{hn}$)**.
- Therefore, option **(iii)** is **correct**.

---

**Part (b): Effect of Forward Bias on a $p$-$n$ Junction**
- When forward bias $V$ is applied ($p$-side positive, $n$-side negative), the external electric field $\\vec{E}_{\\text{ext}}$ is directed from $p \\to n$, which is **opposite** to the internal built-in barrier electric field $\\vec{E}_B$ (directed from $n \\to p$).
- Consequently, the net barrier height is reduced from $V_0$ to $(V_0 - V)$, the depletion layer narrows, and majority carriers easily cross the junction.
- Therefore, forward bias **(iii) lowers the potential barrier**.
[/DERIVATION]

[RESULT]
**(a) Correct option:** **(iii)** Hole concentration in $p$-region is more as compared to $n$-region (concentration gradient).
**(b) Correct option:** **(iii)** Forward bias **lowers the potential barrier** from $V_0$ to $(V_0 - V)$.
[/RESULT]

[TIP]
**Quick Summary of Barrier & Depletion Width Changes:**
- **Forward Bias:** Potential barrier **decreases** ($V_0 - V$), depletion width **decreases**.
- **Reverse Bias:** Potential barrier **increases** ($V_0 + V$), depletion width **increases**.
- **Increasing Doping Concentration ($N_A, N_D$):** Depletion width $W \\propto \\frac{1}{\\sqrt{N}}$ **decreases** (thinner depletion layer)!
[/TIP]`,
  },

  {
    id: 'xii-14-exc-3',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.5: Output Ripple Frequencies of Half-Wave and Full-Wave Rectifiers',
    sourceBadge: 'NCERT Back Exercise 14.5',
    content: `[STATEMENT]
In a half-wave rectifier, what is the output frequency if the input frequency is $50\\text{ Hz}$? What is the output frequency of a full-wave rectifier for the same input frequency? Explain with reference to the time period of the output waveforms.
[/STATEMENT]

[DERIVATION]
**Given:**
Frequency of input AC voltage, $f_{\\text{in}} = 50\\text{ Hz}$ (so input time period is $T_{\\text{in}} = \\frac{1}{f_{\\text{in}}} = \\frac{1}{50}\\text{ s} = 20\\text{ ms}$).

---

**1. Output Frequency of a Half-Wave Rectifier:**
- A half-wave rectifier conducts only during the positive half-cycle ($0 \\to \\frac{T_{\\text{in}}}{2}$) and blocks the negative half-cycle ($\\frac{T_{\\text{in}}}{2} \\to T_{\\text{in}}$).
- Therefore, the output waveform repeats itself once every full input period:
  $$T_{\\text{out (HW)}} = T_{\\text{in}} = 20\\text{ ms}$$
- Hence, the fundamental output ripple frequency of a half-wave rectifier is **equal to the input frequency**:
  $$f_{\\text{out (HW)}} = f_{\\text{in}} = 50\\text{ Hz}$$

---

**2. Output Frequency of a Full-Wave Rectifier:**
- A full-wave rectifier conducts during **both** the positive and negative half-cycles, inverting every negative half-cycle into an identical positive half-wave pulse.
- Consequently, two identical positive pulses are produced in each input period $T_{\\text{in}}$, so the output waveform repeats every **half period**:
  $$T_{\\text{out (FW)}} = \\frac{T_{\\text{in}}}{2} = 10\\text{ ms}$$
- Hence, the fundamental output ripple frequency of a full-wave rectifier is **twice the input frequency**:
  $$f_{\\text{out (FW)}} = \\frac{1}{T_{\\text{out (FW)}}} = 2 f_{\\text{in}} = 2 \\times 50\\text{ Hz} = 100\\text{ Hz}$$
[/DERIVATION]

[RESULT]
- **Half-Wave Rectifier Output Frequency:** $f_{\\text{out}} = f_{\\text{in}} = 50\\text{ Hz}$
- **Full-Wave Rectifier Output Frequency:** $f_{\\text{out}} = 2 f_{\\text{in}} = 100\\text{ Hz}$
[/RESULT]

[TIP]
**Why Higher Ripple Frequency ($100\\text{ Hz}$) is an Advantage for Filtering:** Since capacitive reactance is $X_C = \\frac{1}{2\\pi f_{\\text{out}} C}$, doubling the ripple frequency from $50\\text{ Hz}$ to $100\\text{ Hz}$ cuts $X_C$ in half, making the capacitor filter twice as effective at smoothing out ripples!
[/TIP]`,
  },

  {
    id: 'xii-14-exc-4',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.6: Photon Absorption Across the Energy Band Gap ($E_g = 2.8\\text{ eV}$) of a Semiconductor Crystal',
    sourceBadge: 'NCERT Back Exercise 14.6',
    content: `[STATEMENT]
A $p$-$n$ junction crystal is fabricated from a semiconductor material with a forbidden energy band gap of $E_g = 2.8\\text{ eV}$. Can it absorb a photon of wavelength $6000\\text{ nm}$ to generate an electron–hole pair across the band gap? Justify your answer by calculating the incident photon energy in $\\text{eV}$.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Forbidden energy band gap of the semiconductor crystal, $E_g = 2.8\\text{ eV}$
- Wavelength of incident infrared radiation, $\\lambda = 6000\\text{ nm} = 6.0 \\times 10^{-6}\\text{ m}$
- Planck's constant $h = 6.626 \\times 10^{-34}\\text{ J s}$, speed of light $c = 3.0 \\times 10^8\\text{ m s}^{-1}$

---

**Step 1: Condition for Photon Absorption Across the Semiconductor Energy Band Gap**
For an incident photon of energy $E = h\\nu = \\frac{hc}{\\lambda}$ to be absorbed by the semiconductor crystal and excite an electron from the valence band across the forbidden gap into the conduction band (generating an electron–hole pair), the photon energy must be at least equal to the band gap:
$$E = \\frac{h c}{\\lambda} \\ge E_g \\quad \\text{--- (Band-to-Band Absorption Condition)}$$

---

**Step 2: Calculate the Energy ($E$) of a $6000\\text{ nm}$ Photon**
$$E = \\frac{h c}{\\lambda \\cdot e} = \\frac{(6.626 \\times 10^{-34}\\text{ J s}) \\times (3.0 \\times 10^8\\text{ m s}^{-1})}{(6.0 \\times 10^{-6}\\text{ m}) \\times (1.602 \\times 10^{-19}\\text{ J/eV})}$$
$$E = \\frac{1242\\text{ eV}\\cdot\\text{nm}}{6000\\text{ nm}} = 0.207\\text{ eV}$$

---

**Step 3: Comparison with Band Gap ($E_g = 2.8\\text{ eV}$)**
Since:
$$E = 0.207\\text{ eV} \\ll E_g = 2.8\\text{ eV}$$
the incident photon does not possess enough energy to lift a valence electron across the $2.8\\text{ eV}$ forbidden energy gap. Therefore, **the semiconductor crystal CANNOT absorb radiation of wavelength $6000\\text{ nm}$** (it is completely transparent to this wavelength!).
*(The maximum wavelength that can be absorbed across $E_g = 2.8\\text{ eV}$ is $\\lambda_{\\text{max}} = \\frac{hc}{E_g} = \\frac{1242\\text{ eV}\\cdot\\text{nm}}{2.8\\text{ eV}} \\approx 443.6\\text{ nm}$).*
[/DERIVATION]

[RESULT]
**No.** Incident photon energy $E = 0.207\\text{ eV} < E_g = 2.8\\text{ eV}$, so no electron–hole pairs can be excited across the band gap (threshold wavelength is $\\lambda_{\\text{max}} = 443.6\\text{ nm}$).
[/RESULT]

[TIP]
**Why Silicon is Transparent to Far-Infrared Light:** A pure Silicon crystal ($E_g = 1.1\\text{ eV} \\implies \\lambda_{\\text{max}} = \\frac{1242}{1.1} = 1129\\text{ nm}$) absorbs visible light ($\\lambda = 400\\text{–}700\\text{ nm}$, appearing opaque grey-metallic), but is **completely transparent to infrared wavelengths $\\lambda > 1130\\text{ nm}$** because those infrared photons have $h\\nu < 1.1\\text{ eV}$!
[/TIP]`,
  },

  /* ========================================================================
     4. REFERENCE & COMPETITIVE EDGE PROBLEMS (2 PROBLEMS)
     ======================================================================== */
  {
    id: 'xii-14-comp-1',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'competitive',
    title: 'Halliday, Resnick & Walker: Depletion Layer Width ($W$) & Built-In Electric Field ($E_{\\text{max}}$) in a $p$-$n$ Junction',
    sourceBadge: 'Halliday, Resnick & Walker — Ch. 41',
    content: `[STATEMENT]
(*Adapted from Halliday, Resnick & Walker, Fundamentals of Physics*)
Consider a symmetrically doped Silicon $p$-$n$ junction ($N_A = N_D = N = 1.0 \\times 10^{22}\\text{ m}^{-3}$) of dielectric constant $\\kappa = 12$ and built-in barrier potential $V_0 = 0.70\\text{ V}$.
(a) Using **charge neutrality** ($N_A x_p = N_D x_n$) and **Gauss's Law / Poisson's equation** across the space-charge region, prove that the maximum electric field at the metallurgical junction is $E_{\\text{max}} = \\frac{2 V_0}{W}$ and the total width of the depletion layer is:
$$W = \\sqrt{\\frac{4 \\kappa \\varepsilon_0 V_0}{e N}}$$
(b) Calculate the numerical values of the depletion width $W$ (in $\\mu\\text{m}$) and maximum barrier electric field $E_{\\text{max}}$ (in $\\text{V m}^{-1}$) for this junction.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of $E_{\\text{max}}$ and Depletion Layer Width ($W$)**
Let the metallurgical junction be at $x = 0$, with the $p$-side depletion region extending from $x = -x_p$ to $0$ (charge density $\\rho = -e N_A$) and the $n$-side depletion region extending from $x = 0$ to $+x_n$ (charge density $\\rho = +e N_D$).
1. **Overall Space-Charge Neutrality:**
   $$e N_A A x_p = e N_D A x_n \\implies N_A x_p = N_D x_n$$
   For symmetric doping ($N_A = N_D = N$), $x_p = x_n = \\frac{W}{2}$, where $W = x_p + x_n$ is the total depletion width.

2. **Barrier Electric Field $E(x)$ from Gauss's Law:**
   Applying $\\frac{dE}{dx} = \\frac{\\rho}{\\kappa \\varepsilon_0}$ on the $n$-side ($0 \\le x \\le x_n$) with $E(x_n) = 0$:
   $$E_{\\text{max}} = \\frac{e N x_n}{\\kappa \\varepsilon_0} = \\frac{e N W}{2 \\kappa \\varepsilon_0} \\quad \\text{--- (Equation 1)}$$

3. **Potential Barrier $V_0$ from Area Under the Triangular $E(x)$ Profile:**
   Since $V_0 = \\int_{-x_p}^{x_n} |E(x)|\\,dx$ is the area of a triangle of base $W$ and height $E_{\\text{max}}$:
   $$V_0 = \\frac{1}{2} E_{\\text{max}} W \\implies E_{\\text{max}} = \\frac{2 V_0}{W} \\quad \\text{--- (Equation 2)}$$

4. **Solving for Depletion Width $W$:**
   Substituting Equation (1) into Equation (2):
   $$V_0 = \\frac{1}{2} \\left(\\frac{e N W}{2 \\kappa \\varepsilon_0}\\right) W = \\frac{e N W^2}{4 \\kappa \\varepsilon_0} \\implies W = \\sqrt{\\frac{4 \\kappa \\varepsilon_0 V_0}{e N}} \\quad \\text{--- (Equation 3)}$$

---

**Part (b): Numerical Evaluation for $\\kappa = 12, V_0 = 0.70\\text{ V}, N = 1.0 \\times 10^{22}\\text{ m}^{-3}$**
1. **Depletion Layer Width ($W$):**
   $$W = \\sqrt{\\frac{4 \\times 12 \\times (8.854 \\times 10^{-12}\\text{ F m}^{-1}) \\times (0.70\\text{ V})}{(1.60 \\times 10^{-19}\\text{ C}) \\times (1.0 \\times 10^{22}\\text{ m}^{-3})}}$$
   $$W = \\sqrt{\\frac{2.975 \\times 10^{-10}}{1.60 \\times 10^3}} = \\sqrt{1.859 \\times 10^{-13}} \\approx 4.31 \\times 10^{-7}\\text{ m} = 0.43\\,\\mu\\text{m}$$

2. **Maximum Built-In Electric Field ($E_{\\text{max}}$):**
   $$E_{\\text{max}} = \\frac{2 V_0}{W} = \\frac{2 \\times 0.70\\text{ V}}{4.31 \\times 10^{-7}\\text{ m}} \\approx 3.25 \\times 10^6\\text{ V m}^{-1}$$
[/DERIVATION]

[RESULT]
$$E_{\\text{max}} = \\frac{2 V_0}{W} = 3.25 \\times 10^6\\text{ V m}^{-1}, \\qquad W = \\sqrt{\\frac{4 \\kappa \\varepsilon_0 V_0}{e N}} = 0.43\\,\\mu\\text{m}$$
[/RESULT]

[TIP]
**Asymmetric Doping Rule ($N_A x_p = N_D x_n$):** In a $p^+$-$n$ junction where the $p$-side is much more heavily doped than the $n$-side ($N_A \\gg N_D$), $x_p \\ll x_n$—meaning the **depletion layer penetrates almost entirely into the lightly doped side**!
[/TIP]`,
  },

  {
    id: 'xii-14-comp-2',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'competitive',
    title: 'Serway & Jewett: Non-Ideal Silicon & Germanium Diode Circuit Analysis (Piecewise-Linear Barrier Model)',
    sourceBadge: 'Serway & Jewett — Ch. 43',
    content: `[STATEMENT]
(*Adapted from Serway & Jewett, Physics for Scientists and Engineers*)
A DC battery of EMF $V_B = 12.0\\text{ V}$ is connected to a series current-limiting resistor $R = 2.0\\text{ k}\\Omega$ and a parallel combination of two diodes:
- **Diode $D_1$:** A **Silicon ($\\text{Si}$)** diode connected in **forward bias** (knee voltage $V_{\\text{Si}} = 0.7\\text{ V}$).
- **Diode $D_2$:** A **Germanium ($\\text{Ge}$)** diode also connected in **forward bias** in parallel with $D_1$ (knee voltage $V_{\\text{Ge}} = 0.3\\text{ V}$).
(a) Determine which diode conducts, the output voltage $V_0$ across the parallel diode pair, and the current through each diode ($I_{\\text{Si}}$ and $I_{\\text{Ge}}$).
(b) If the Germanium diode $D_2$ is now **reversed in polarity** (connected in reverse bias while $D_1$ remains forward biased), recalculate the output voltage $V_0'$ and the currents $I_{\\text{Si}}'$ and $I_{\\text{Ge}}'$.
[/STATEMENT]

[DERIVATION]
**Part (a): Both Silicon ($0.7\\text{ V}$) and Germanium ($0.3\\text{ V}$) Diodes Forward Biased in Parallel**
1. **Competition Between Parallel Forward-Biased Diodes of Different Knee Voltages:**
   - As the terminal voltage across the parallel pair rises from $0\\text{ V}$, it reaches the lower threshold voltage of the **Germanium diode ($V_{\\text{Ge}} = 0.3\\text{ V}$)** first!
   - Once the voltage reaches $0.3\\text{ V}$, the Germanium diode $D_2$ turns **ON** and clamps the voltage across the parallel combination at:
     $$V_0 = V_{\\text{Ge}} = 0.3\\text{ V}$$
   - Because the voltage across the Silicon diode $D_1$ is now locked at $0.3\\text{ V} < 0.7\\text{ V}$, the Silicon diode **never reaches its cut-in voltage of $0.7\\text{ V}$ and remains completely OFF ($I_{\\text{Si}} = 0$)**!

2. **Current Through the Germanium Diode ($I_{\\text{Ge}}$) and Resistor $R$:**
   Applying Kirchhoff's Voltage Law around the conducting loop ($V_B - I R - V_{\\text{Ge}} = 0$):
   $$I_{\\text{Ge}} = I = \\frac{V_B - V_{\\text{Ge}}}{R} = \\frac{12.0\\text{ V} - 0.3\\text{ V}}{2.0 \\times 10^3\\,\\Omega} = \\frac{11.7\\text{ V}}{2.0\\text{ k}\\Omega} = 5.85\\text{ mA}$$

---

**Part (b): Germanium Diode $D_2$ Reversed (Reverse Biased), Silicon Diode $D_1$ Forward Biased**
1. **State of the Two Diodes:**
   - The reversed Germanium diode $D_2$ is now **reverse biased**, so it acts as an **open circuit** ($I_{\\text{Ge}}' = 0$).
   - The voltage across the parallel pair now rises until the forward-biased **Silicon diode $D_1$ turns ON** at its knee voltage $V_{\\text{Si}} = 0.7\\text{ V}$, clamping the output voltage at:
     $$V_0' = V_{\\text{Si}} = 0.7\\text{ V}$$

2. **Current Through the Silicon Diode ($I_{\\text{Si}}'$):**
   $$I_{\\text{Si}}' = \\frac{V_B - V_{\\text{Si}}}{R} = \\frac{12.0\\text{ V} - 0.7\\text{ V}}{2.0\\text{ k}\\Omega} = \\frac{11.3\\text{ V}}{2.0\\text{ k}\\Omega} = 5.65\\text{ mA}$$
[/DERIVATION]

[RESULT]
**(a) Both Forward Biased in Parallel:** $V_0 = 0.3\\text{ V}$, $I_{\\text{Ge}} = 5.85\\text{ mA}$, $I_{\\text{Si}} = 0\\text{ mA}$ ($\\text{Si}$ diode remains OFF)
**(b) $\\text{Ge}$ Diode Reversed:** $V_0' = 0.7\\text{ V}$, $I_{\\text{Si}}' = 5.65\\text{ mA}$, $I_{\\text{Ge}}' = 0\\text{ mA}$
[/RESULT]

[TIP]
**Golden Rule for Parallel Forward-Biased Diodes ($\text{Ge} \\parallel \text{Si}$):** Whenever a Germanium diode ($0.3\\text{ V}$) and a Silicon diode ($0.7\\text{ V}$) are connected directly in parallel in forward bias with zero internal series resistance, the **Germanium diode always turns ON first and clamps the voltage at $0.3\\text{ V}$**, starving the Silicon diode so that $I_{\\text{Si}} = 0$!
[/TIP]`,
  },
];
