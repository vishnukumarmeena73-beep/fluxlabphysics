import { PhysicsEntry, PrebuiltDiagram } from './types';
import {
  SCI_FONT_SANS,
  SCI_FONT_SERIF,
  SCI_PALETTE,
  sciDot,
  sciGrid,
  sciPanel,
  sciPill,
  sciSvg,
} from './class12DiagramHelpers';

export const CLASS12_CH13_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1pNucleiCh13Notes?usp=sharing';

/* ==========================================================================
   PREBUILT SVG DIAGRAMS FOR CLASS XII CHAPTER 13 (NUCLEI)
   ========================================================================== */
export const CLASS12_CH13_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  BINDING_ENERGY_PER_NUCLEON_CURVE: {
    caption:
      'Binding energy per nucleon (BE/A) vs. mass number A: peaks at ⁴He, ¹²C, ¹⁶O, global maximum at ⁵⁶Fe (8.75 MeV), broad saturation plateau (~8 MeV for 30 < A < 170), and energy-releasing Nuclear Fusion (light nuclei) & Nuclear Fission (heavy nuclei → ²³⁸U).',
    svg: sciSvg(
      'c12-ch13-be',
      `
      <!-- Subtle Fusion & Fission Region Shading -->
      <rect x="76" y="34" width="65" height="260" fill="#10b981" fill-opacity="0.06"/>
      <rect x="446" y="34" width="152" height="260" fill="#e11d48" fill-opacity="0.05"/>

      ${sciGrid(76, 34, 598, 294, 4, 4)}

      <!-- Axes (A=0..240 -> 76..598; BE/A=0..10 MeV -> 294..34) -->
      <line x1="76" y1="294" x2="612" y2="294" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch13-be-arr-slate)"/>
      <line x1="76" y1="294" x2="76" y2="24" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch13-be-arr-slate)"/>

      <!-- Y-axis Ticks (0, 2, 4, 6, 8, 10 MeV -> 26 px/MeV) -->
      <text x="66" y="298" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">0</text>
      <text x="66" y="246" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="end">2</text>
      <text x="66" y="194" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="end">4</text>
      <text x="66" y="142" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="end">6</text>
      <text x="66" y="90" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="end">8</text>
      <text x="66" y="38" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="end">10</text>
      <text x="24" y="164" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle" transform="rotate(-90, 24, 164)">Binding Energy / Nucleon (MeV)</text>

      <!-- X-axis Ticks (50, 100, 150, 200, 240) -->
      <text x="185" y="313" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">50</text>
      <text x="294" y="313" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">100</text>
      <text x="402" y="313" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">150</text>
      <text x="511" y="313" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">200</text>
      <text x="598" y="313" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.muted}" text-anchor="middle">240</text>
      <text x="342" y="336" font-family="${SCI_FONT_SANS}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">Mass Number (A) →</text>

      <!-- Binding Energy Curve -->
      <path d="M 78 294 L 80.4 265 L 82.5 227 L 84.7 110.2 L 89.1 155.4 L 102.1 94.3 L 106.5 99.5 L 110.8 86.5 Q 146 69 197.8 66.5 C 272 66.5 414 78 593.7 97.2" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="2.7" stroke-linejoin="round"/>

      <!-- Key Nuclide Peaks & Leader Lines -->
      ${sciDot(80.4, 265, SCI_PALETTE.emerald, 3.2)}
      <text x="90" y="269" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">²H (1.1 MeV)</text>

      ${sciDot(84.7, 110.2, SCI_PALETTE.emerald, 3.5)}
      <line x1="87.5" y1="110.2" x2="112" y2="115" stroke="${SCI_PALETTE.emerald}" stroke-width="1.1"/>
      <text x="115" y="119" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.emeraldDark}">⁴He (7.1)</text>

      ${sciDot(89.1, 155.4, SCI_PALETTE.rose, 3.2)}
      <line x1="92" y1="155.4" x2="112" y2="158" stroke="${SCI_PALETTE.rose}" stroke-width="1.1"/>
      <text x="115" y="162" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}">⁶Li</text>

      ${sciDot(102.1, 94.3, SCI_PALETTE.blue, 3.3)}
      <line x1="102.1" y1="90.5" x2="96" y2="62" stroke="${SCI_PALETTE.blue}" stroke-width="1.1"/>
      <text x="94" y="57" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">¹²C</text>

      ${sciDot(110.8, 86.5, SCI_PALETTE.blue, 3.5)}
      <line x1="113" y1="84" x2="132" y2="75" stroke="${SCI_PALETTE.blue}" stroke-width="1.1"/>
      <text x="135" y="79" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.blueDark}">¹⁶O (8.0)</text>

      <!-- Global Peak 56Fe -->
      ${sciDot(197.8, 66.5, SCI_PALETTE.rose, 4.4)}
      <line x1="197.8" y1="60" x2="212" y2="44" stroke="${SCI_PALETTE.rose}" stroke-width="1.2"/>
      ${sciPill(224, 34, '<tspan>⁵⁶Fe</tspan> (Max: 8.75 MeV)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 144, h: 22, fontSize: 11.5, fontFamily: SCI_FONT_SANS })}

      <!-- Heavy Nucleus 238U -->
      ${sciDot(593.7, 97.2, SCI_PALETTE.rose, 4)}
      <text x="590" y="119" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">²³⁸U (7.6 MeV)</text>

      <!-- Fusion Callout -->
      <path d="M 142 216 Q 134 176 138 142" fill="none" stroke="${SCI_PALETTE.emerald}" stroke-width="1.9" marker-end="url(#c12-ch13-be-arr-emerald)"/>
      ${sciPill(226, 224, 'Nuclear Fusion (Light → Higher BE/A)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 204, h: 24, fontSize: 10.5, fontFamily: SCI_FONT_SANS })}

      <!-- Plateau Callout -->
      ${sciPill(336, 134, 'Saturation Plateau (~8 MeV for 30 < A < 170)', { color: SCI_PALETTE.blueDark, bg: '#eff6ff', border: '#bfdbfe', w: 246, h: 24, fontSize: 10.5, fontFamily: SCI_FONT_SANS })}

      <!-- Fission Callout -->
      <path d="M 564 89 Q 486 68 416 74" fill="none" stroke="${SCI_PALETTE.rose}" stroke-width="1.9" marker-end="url(#c12-ch13-be-arr-rose)"/>
      ${sciPill(492, 52, 'Nuclear Fission (Heavy → Middle A)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 206, h: 22, fontSize: 10.5, fontFamily: SCI_FONT_SANS })}
    `
    ),
  },

  NUCLEAR_FORCE_POTENTIAL_CURVE: {
    caption:
      'Potential energy V(r) / U(r) of a pair of nucleons vs. separation r: equilibrium minimum at r₀ ≈ 0.8 fm (F = 0); strongly repulsive for r < r₀ and strongly attractive for r > r₀ (vanishing beyond 3–4 fm).',
    svg: sciSvg(
      'c12-ch13-nucforce',
      `
      <!-- Shaded Repulsive vs Attractive Regions -->
      <rect x="98" y="30" width="93" height="248" fill="#e11d48" fill-opacity="0.06"/>
      <rect x="191" y="30" width="392" height="248" fill="#059669" fill-opacity="0.05"/>
      ${sciGrid(98, 30, 583, 278, 4, 4)}

      <!-- Axes (Origin (98, 152); 1 fm = 116 px) -->
      <line x1="98" y1="152" x2="606" y2="152" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch13-nucforce-arr-slate)"/>
      <line x1="98" y1="282" x2="98" y2="24" stroke="${SCI_PALETTE.ink}" stroke-width="2" marker-end="url(#c12-ch13-nucforce-arr-slate)"/>

      <!-- Y-axis Ticks -->
      <text x="88" y="76" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="end">+100</text>
      <text x="88" y="156" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">0</text>
      <text x="88" y="248" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="end">−100</text>
      <text x="26" y="154" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle" transform="rotate(-90, 26, 154)">Potential Energy V(r) / U(r) (MeV)</text>

      <!-- X-axis Ticks (1, 2, 3, 4 fm) -->
      <line x1="214" y1="148" x2="214" y2="156" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <line x1="330" y1="148" x2="330" y2="156" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <line x1="446" y1="148" x2="446" y2="156" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <line x1="562" y1="148" x2="562" y2="156" stroke="${SCI_PALETTE.ink}" stroke-width="1.5"/>
      <text x="214" y="172" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">1</text>
      <text x="330" y="172" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">2</text>
      <text x="446" y="172" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">3</text>
      <text x="562" y="172" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="middle">4</text>
      <text x="598" y="140" font-family="${SCI_FONT_SANS}" font-size="11" font-weight="700" fill="${SCI_PALETTE.ink}" text-anchor="end">r (fm) →</text>

      <!-- Equilibrium Marker at r0 = 0.8 fm (x = 191) -->
      <line x1="191" y1="34" x2="191" y2="288" stroke="${SCI_PALETTE.rose}" stroke-width="1.6" stroke-dasharray="5,4"/>
      <path d="M 136 32 C 149 148 166 244 191 244 C 222 244 272 170 352 157 C 418 153 492 152 586 152" fill="none" stroke="${SCI_PALETTE.blue}" stroke-width="3"/>
      ${sciDot(191, 244, SCI_PALETTE.rose, 4.5)}

      <!-- Callouts -->
      <text x="144" y="58" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Strongly</text>
      <text x="144" y="72" font-family="${SCI_FONT_SANS}" font-size="10.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">Repulsive</text>
      <text x="144" y="87" font-family="${SCI_FONT_SERIF}" font-size="11.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">(r &lt; r₀)</text>

      ${sciPill(358, 76, 'Strongly Attractive Region (r > r₀)', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 214, h: 24, fontSize: 11, fontFamily: SCI_FONT_SANS })}
      <text x="358" y="106" font-family="${SCI_FONT_SERIF}" font-size="13.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">F = −dV/dr &lt; 0  (Binds Nucleons)</text>
      <text x="488" y="196" font-family="${SCI_FONT_SANS}" font-size="10" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">Force vanishes for r &gt; 3–4 fm</text>

      ${sciPill(224, 314, 'Equilibrium:  r₀ ≈ 0.8 fm  (V<tspan baseline-shift="sub" font-size="75%">min</tspan>, F = 0)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 234, h: 26, fontSize: 12.5, fontFamily: SCI_FONT_SERIF })}
    `
    ),
  },

  FISSION_AND_FUSION_REACTIONS: {
    caption:
      'Comparison of nuclear energy processes: (a) thermal-neutron-induced fission of ²³⁵₉₂U via compound nucleus ²³⁶₉₂U* into ¹⁴⁴₅₆Ba + ⁸⁹₃₆Kr + 3¹₀n releasing ~200 MeV, and (b) D–T / stellar thermonuclear fusion releasing 17.6 MeV / 26.7 MeV.',
    svg: sciSvg(
      'c12-ch13-fissfus',
      `
      <!-- ==================== (a) NUCLEAR FISSION OF U-235 ==================== -->
      ${sciPanel(20, 24, 326, 312, '(a) Thermal Neutron Fission of ²³⁵₉₂U (~200 MeV)', { accent: SCI_PALETTE.roseDark })}

      <!-- Incident Neutron -->
      <circle cx="44" cy="176" r="6" fill="${SCI_PALETTE.blue}"/>
      <text x="44" y="158" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">¹₀n</text>
      <line x1="52" y1="176" x2="78" y2="176" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch13-fissfus-arr-blue)"/>

      <!-- Target Nucleus U-235 -->
      <circle cx="106" cy="176" r="22" fill="#dbeafe" stroke="${SCI_PALETTE.blueDark}" stroke-width="2.1"/>
      <text x="106" y="180" font-family="${SCI_FONT_SERIF}" font-size="13" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">²³⁵₉₂U</text>
      <line x1="131" y1="176" x2="152" y2="176" stroke="${SCI_PALETTE.ink}" stroke-width="1.8" marker-end="url(#c12-ch13-fissfus-arr-slate)"/>

      <!-- Compound Deformed Nucleus U-236* -->
      <path d="M 164 162 C 176 148 188 166 200 162 C 212 158 214 194 200 190 C 188 186 176 204 164 190 C 154 180 154 172 164 162 Z" fill="#fef3c7" stroke="${SCI_PALETTE.amberDark}" stroke-width="2"/>
      <text x="182" y="142" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.amberDark}" text-anchor="middle">²³⁶₉₂U*</text>

      <!-- Daughter Nuclei Ba-144 and Kr-89 -->
      <line x1="210" y1="164" x2="246" y2="118" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch13-fissfus-arr-rose)"/>
      <line x1="210" y1="188" x2="246" y2="232" stroke="${SCI_PALETTE.rose}" stroke-width="2" marker-end="url(#c12-ch13-fissfus-arr-rose)"/>
      <circle cx="268" cy="102" r="18" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="268" y="106" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">¹⁴⁴₅₆Ba</text>
      <circle cx="268" cy="248" r="15.5" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="268" y="252" font-family="${SCI_FONT_SERIF}" font-size="12" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">⁸⁹₃₆Kr</text>

      <!-- 3 Prompt Neutrons -->
      <line x1="216" y1="171" x2="306" y2="152" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch13-fissfus-arr-blue)"/>
      <line x1="216" y1="176" x2="310" y2="176" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch13-fissfus-arr-blue)"/>
      <line x1="216" y1="181" x2="306" y2="200" stroke="${SCI_PALETTE.blue}" stroke-width="1.6" marker-end="url(#c12-ch13-fissfus-arr-blue)"/>
      <circle cx="320" cy="150" r="4.5" fill="${SCI_PALETTE.blue}"/>
      <circle cx="324" cy="176" r="4.5" fill="${SCI_PALETTE.blue}"/>
      <circle cx="320" cy="202" r="4.5" fill="${SCI_PALETTE.blue}"/>
      <text x="320" y="224" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}" text-anchor="middle">3¹₀n</text>

      ${sciPill(183, 306, 'Q ≈ 200 MeV  (0.85 MeV/nucleon)', { color: SCI_PALETTE.roseDark, bg: '#fff1f2', border: '#fecdd3', w: 218, h: 24, fontSize: 12, fontFamily: SCI_FONT_SERIF })}

      <!-- ==================== (b) THERMONUCLEAR FUSION ==================== -->
      ${sciPanel(358, 24, 260, 312, '(b) Thermonuclear Fusion (10⁷–10⁸ K)', { accent: SCI_PALETTE.emeraldDark })}

      <!-- Colliding Light Nuclei 2H & 3H -->
      <circle cx="398" cy="126" r="14" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="2"/>
      <text x="398" y="130" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">²₁H</text>
      <circle cx="398" cy="212" r="15.5" fill="#d1fae5" stroke="${SCI_PALETTE.emerald}" stroke-width="2"/>
      <text x="398" y="216" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.emeraldDark}" text-anchor="middle">³₁H</text>

      <line x1="414" y1="134" x2="462" y2="161" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch13-fissfus-arr-emerald)"/>
      <line x1="414" y1="204" x2="462" y2="177" stroke="${SCI_PALETTE.emerald}" stroke-width="2" marker-end="url(#c12-ch13-fissfus-arr-emerald)"/>

      <!-- Fusion Core Flash -->
      <circle cx="478" cy="169" r="11" fill="#fef08a" stroke="${SCI_PALETTE.amber}" stroke-width="2"/>

      <!-- Outgoing 4He + Neutron -->
      <line x1="490" y1="161" x2="544" y2="122" stroke="${SCI_PALETTE.rose}" stroke-width="2.1" marker-end="url(#c12-ch13-fissfus-arr-rose)"/>
      <line x1="490" y1="177" x2="548" y2="214" stroke="${SCI_PALETTE.blue}" stroke-width="2" marker-end="url(#c12-ch13-fissfus-arr-blue)"/>
      <circle cx="566" cy="110" r="17" fill="#ffe4e6" stroke="${SCI_PALETTE.rose}" stroke-width="2"/>
      <text x="566" y="114" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.roseDark}" text-anchor="middle">⁴₂He</text>
      <circle cx="562" cy="222" r="6.5" fill="${SCI_PALETTE.blue}"/>
      <text x="580" y="226" font-family="${SCI_FONT_SERIF}" font-size="12.5" font-weight="700" fill="${SCI_PALETTE.blueDark}">¹₀n</text>

      ${sciPill(488, 286, '4¹₁H → ⁴₂He + 2e⁺ + 26.7 MeV', { color: SCI_PALETTE.emeraldDark, bg: '#ecfdf5', border: '#a7f3d0', w: 224, h: 24, fontSize: 12, fontFamily: SCI_FONT_SERIF })}
      <text x="488" y="317" font-family="${SCI_FONT_SANS}" font-size="9.5" font-weight="600" fill="${SCI_PALETTE.muted}" text-anchor="middle">~6.7 MeV/nucleon (7× higher/kg!)</text>
    `
    ),
  },
};

/* ==========================================================================
   CHAPTER 13 ENTRIES (5 DERIVATIONS, 4 EXAMPLES, 4 EXERCISES, 2 COMPETITIVE)
   ========================================================================== */
export const CLASS12_CH13_ENTRIES: PhysicsEntry[] = [
  /* ========================================================================
     1. CORE DERIVATIONS & GRAPHS (5 RATIONALIZED NCERT SYLLABUS ITEMS)
     ======================================================================== */
  {
    id: 'xii-13-der-1',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'derivations',
    title: '13.1 Nuclear Size ($R = R_0 A^{1/3}$) & Proof that Nuclear Matter Density is Independent of Mass Number $A$',
    sourceBadge: 'CBSE Board / NCERT Core §13.2',
    content: `[STATEMENT]
State the empirical relationship between the radius $R$ of an atomic nucleus and its mass number $A$. Using this relation, prove mathematically that the **density of nuclear matter ($\rho_{\\text{nuc}}$) is independent of the mass number $A$** (i.e., constant for all nuclei) and evaluate its numerical magnitude ($\approx 2.3 \\times 10^{17}\\text{ kg m}^{-3}$).
[/STATEMENT]

[DERIVATION]
**1. Empirical Law for Nuclear Size (Volume & Radius):**
High-energy electron-scattering experiments (by Hofstadter and others) reveal that an atomic nucleus of mass number $A$ (total number of nucleons $=$ protons $Z$ $+$ neutrons $N$) has a volume $V$ that is **directly proportional to its mass number $A$**:
$$V \\propto A$$
Assuming the nucleus to be a sphere of effective radius $R$, its volume is $V = \\frac{4}{3}\\pi R^3$. Therefore:
$$\\frac{4}{3}\\pi R^3 \\propto A \\implies R^3 \\propto A \\implies R \\propto A^{1/3}$$
Introducing the proportionality constant $R_0$:
$$R = R_0 A^{1/3} \\quad \\text{--- (Equation 1)}$$
where the empirical constant is:
$$R_0 = 1.2 \\times 10^{-15}\\text{ m} = 1.2\\text{ fm} \\quad (1\\text{ fm} = 10^{-15}\\text{ m})$$

---

**2. Proof that Nuclear Matter Density ($\\rho_{\\text{nuc}}$) is Independent of $A$:**
Let $m \\approx 1.66 \\times 10^{-27}\\text{ kg}$ ($\\approx 1\\text{ u}$) be the average mass of a single nucleon (proton or neutron).
1. **Total Mass of the Nucleus ($M_{\\text{nuc}}$)** containing $A$ nucleons:
   $$M_{\\text{nuc}} = m A \\quad \\text{--- (Equation 2)}$$
2. **Volume of the Spherical Nucleus ($V_{\\text{nuc}}$):**
   Substituting $R = R_0 A^{1/3}$ from Equation (1):
   $$V_{\\text{nuc}} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi \\left(R_0 A^{1/3}\\right)^3 = \\frac{4}{3}\\pi R_0^3 A \\quad \\text{--- (Equation 3)}$$

3. **Density of Nuclear Matter ($\\rho_{\\text{nuc}}$):**
   Dividing Equation (2) by Equation (3):
   $$\\rho_{\\text{nuc}} = \\frac{M_{\\text{nuc}}}{V_{\\text{nuc}}} = \\frac{m A}{\\frac{4}{3}\\pi R_0^3 A}$$
   Cancelling the mass number $A$ from numerator and denominator yields:
   $$\\rho_{\\text{nuc}} = \\frac{3 m}{4\\pi R_0^3} \\quad \\text{--- (Equation 4)}$$
   Since the right-hand side of Equation (4) contains only universal constants ($m$ and $R_0$) and **does not contain $A$**, the **density of nuclear matter is constant for all nuclei, regardless of their mass number $A$**!

---

**3. Numerical Magnitude of Nuclear Density:**
Substituting $m = 1.66 \\times 10^{-27}\\text{ kg}$ and $R_0 = 1.2 \\times 10^{-15}\\text{ m}$ into Equation (4):
$$\\rho_{\\text{nuc}} = \\frac{3 \\times (1.66 \\times 10^{-27}\\text{ kg})}{4 \\times 3.1416 \\times (1.2 \\times 10^{-15}\\text{ m})^3}$$
$$\\rho_{\\text{nuc}} = \\frac{4.98 \\times 10^{-27}}{2.171 \\times 10^{-44}} \\approx 2.29 \\times 10^{17}\\text{ kg m}^{-3} \\approx 2.3 \\times 10^{17}\\text{ kg m}^{-3}$$
This is about **$2.3 \\times 10^{14}$ times the density of water** ($10^3\\text{ kg m}^{-3}$) because almost the entire mass of an atom is squeezed into a nuclear volume that is $10^{-15}$ of the atomic volume; comparable densities exist macroscopically only inside **neutron stars**.
[/DERIVATION]

[RESULT]
$$R = R_0 A^{1/3} \\; (R_0 = 1.2\\text{ fm}), \\qquad \\rho_{\\text{nuc}} = \\frac{3m}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\text{ kg m}^{-3} \\; (\\text{independent of } A)$$
[/RESULT]

[TIP]
**High-Frequency Board Exam Ratios:**
If two nuclei have mass numbers $A_1$ and $A_2$ (e.g., $A_1 = 27$ and $A_2 = 125$):
1. **Ratio of Nuclear Radii:** $\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3} = \\left(\\frac{27}{125}\\right)^{1/3} = \\frac{3}{5}$.
2. **Ratio of Nuclear Surface Areas:** $\\frac{S_1}{S_2} = \\left(\\frac{R_1}{R_2}\\right)^2 = \\left(\\frac{A_1}{A_2}\\right)^{2/3} = \\frac{9}{25}$.
3. **Ratio of Nuclear Volumes:** $\\frac{V_1}{V_2} = \\frac{A_1}{A_2} = \\frac{27}{125}$.
4. **Ratio of Nuclear Densities:** $\\frac{\\rho_1}{\\rho_2} = 1 : 1$ (**Always $1:1$, regardless of $A_1$ and $A_2$!**).
[/TIP]`,
  },

  {
    id: 'xii-13-der-2',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'derivations',
    title: "13.2 Einstein's Mass-Energy Equivalence, Atomic Mass Unit ($1\\text{ u} = 931.5\\text{ MeV}/c^2$), Mass Defect ($\\Delta M$) & Nuclear Binding Energy ($E_b$)",
    sourceBadge: 'CBSE Board / NCERT Core §13.3–13.4',
    content: `[STATEMENT]
State **Einstein's mass–energy equivalence relation** ($E = mc^2$). Define the **unified atomic mass unit ($1\\text{ u}$)** and prove that the energy equivalent of $1\\text{ u}$ is $931.5\\text{ MeV}$. Define **mass defect ($\\Delta M$)**, **nuclear binding energy ($E_b$)**, and **binding energy per nucleon ($E_{bn}$)** for a nucleus $^{A}_{Z}X$.
[/STATEMENT]

[DERIVATION]
**1. Einstein's Mass–Energy Equivalence ($E = mc^2$):**
In his Special Theory of Relativity (1905), Albert Einstein showed that mass is a concentrated form of energy, and a mass $m$ is equivalent to rest energy $E$:
$$E = m c^2 \\quad \\text{--- (Equation 1)}$$
where $c = 2.9979 \\times 10^8\\text{ m s}^{-1} \\approx 3 \\times 10^8\\text{ m s}^{-1}$ is the speed of light in vacuum. In nuclear physics, total mass-energy $\\sum (m_i c^2 + K_i)$ is strictly conserved.

---

**2. Atomic Mass Unit ($1\\text{ u}$) & Proof that $1\\text{ u} \\cdot c^2 = 931.5\\text{ MeV}$:**
The **atomic mass unit ($\\text{u}$)** is defined as exactly $\\frac{1}{12}$ of the mass of one neutral $^{12}_{6}\\text{C}$ atom:
$$1\\text{ u} = \\frac{\\text{Mass of } 1\\text{ mole of } ^{12}\\text{C}}{12 \\times N_A} = \\frac{12 \\times 10^{-3}\\text{ kg}}{12 \\times 6.02214 \\times 10^{23}} = 1.660539 \\times 10^{-27}\\text{ kg}$$
Using Einstein's relation $E = (1\\text{ u}) c^2$:
$$E = (1.660539 \\times 10^{-27}\\text{ kg}) \\times (2.997925 \\times 10^8\\text{ m s}^{-1})^2 = 1.4924 \\times 10^{-10}\\text{ J}$$
Converting Joules into Mega-electron-volts ($1\\text{ MeV} = 1.60218 \\times 10^{-13}\\text{ J}$):
$$E = \\frac{1.4924 \\times 10^{-10}\\text{ J}}{1.60218 \\times 10^{-13}\\text{ J/MeV}} \\approx 931.5\\text{ MeV}$$
Hence:
$$1\\text{ u} = 931.5\\text{ MeV}/c^2 \\quad \\text{--- (Equation 2)}$$

---

**3. Mass Defect ($\\Delta M$):**
High-precision mass spectrometry shows that the measured rest mass $M$ of any stable nucleus $^{A}_{Z}X$ is **always less** than the sum of the rest masses of its constituent $Z$ free protons and $N = (A - Z)$ free neutrons. This difference in mass is called the **mass defect ($\\Delta M$)**:
$$\\Delta M = \\left[Z m_p + (A - Z) m_n\\right] - M_{\\text{nuc}} \\quad \\text{--- (Equation 3a)}$$
If atomic masses are given instead of bare nuclear masses (where $m(^{1}_{1}\\text{H}) = m_p + m_e$ and $M_{\\text{atom}}(^{A}_{Z}X) = M_{\\text{nuc}} + Z m_e$), the $Z m_e$ electron masses cancel out automatically:
$$\\Delta M = \\left[Z m(^{1}_{1}\\text{H}) + (A - Z) m_n\\right] - M_{\\text{atom}}(^{A}_{Z}X) \\quad \\text{--- (Equation 3b)}$$

---

**4. Nuclear Binding Energy ($E_b$) & Binding Energy per Nucleon ($E_{bn}$):**
When $Z$ protons and $(A - Z)$ neutrons come together from infinity to form a nucleus $^{A}_{Z}X$, the disappearing mass $\\Delta M$ is radiated away as energy $E_b = \\Delta M c^2$. Conversely, **Nuclear Binding Energy ($E_b$)** is defined as the minimum external energy required to break up a nucleus completely into its constituent free protons and neutrons at rest at infinite separation:
$$E_b = \\Delta M c^2 \\text{ (in Joules)} = \\Delta M(\\text{in u}) \\times 931.5\\text{ MeV} \\quad \\text{--- (Equation 4)}$$

The **Binding Energy per Nucleon ($E_{bn}$)** is the average energy required to extract one nucleon from the nucleus, and is the direct measure of **nuclear stability**:
$$E_{bn} = \\frac{\\text{Total Binding Energy } E_b}{\\text{Mass Number } A} = \\frac{\\Delta M \\times 931.5\\text{ MeV}}{A} \\quad \\text{--- (Equation 5)}$$
[/DERIVATION]

[RESULT]
$$1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV}/c^2$$
$$\\Delta M = \\left[Z m_p + (A - Z) m_n\\right] - M, \\qquad E_b = \\Delta M \\times 931.5\\text{ MeV}, \\qquad E_{bn} = \\frac{E_b}{A}$$
[/RESULT]

[TIP]
**Physical Meaning of Mass Defect:** Why can't a stable nucleus spontaneously fly apart into free protons and neutrons? Because its rest mass $M$ is *smaller* than the sum of its parts by $\\Delta M$! To separate the nucleons, an energy equal to $E_b = \\Delta M c^2$ must be supplied from outside to recreate the missing rest mass $\\Delta M$.
[/TIP]`,
  },

  {
    id: 'xii-13-der-3',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'derivations',
    title: '13.3 Binding Energy per Nucleon ($E_{bn}$) vs. Mass Number ($A$) Curve & Physical Conclusions',
    sourceBadge: 'CBSE Board / NCERT Core §13.4.1',
    content: `[STATEMENT]
Draw the graph showing the variation of **binding energy per nucleon ($E_{bn}$)** with **mass number ($A$)**. State the four key empirical features of this curve and explain how it accounts for:
1. The **saturation and short-range nature** of the strong nuclear force.
2. The release of energy in **nuclear fission** of heavy nuclei ($A > 200$).
3. The release of energy in **thermonuclear fusion** of very light nuclei ($A < 20$).
[/STATEMENT]

[DIAGRAM:BINDING_ENERGY_PER_NUCLEON_CURVE]

[DERIVATION]
**1. Four Main Salient Features of the $E_{bn}$ vs. $A$ Curve:**
1. **Broad Flat Plateau for Intermediate Nuclei ($30 < A < 170$):**
   - The binding energy per nucleon $E_{bn}$ is practically constant ($\approx 8.0\\text{ MeV}$) for middle-weight nuclei in the range $30 < A < 170$.
   - The curve reaches its absolute maximum of **$E_{bn} = 8.75\\text{ MeV}$ for $^{56}_{26}\\text{Fe}$** (iron-56) and $^{62}_{28}\\text{Ni}$, making them the most stable nuclei in nature.
2. **Low $E_{bn}$ for Light Nuclei ($A < 30$) with Even–Even Peaks:**
   - For very light nuclei, $E_{bn}$ is small ($1.11\\text{ MeV}$ for deuteron $^{2}_{1}\\text{H}$) and rises sharply with $A$.
   - Distinct local peaks occur for even–even nuclei whose proton and neutron numbers are multiples of $2$: **$^{4}_{2}\\text{He}$ ($7.07\\text{ MeV}$)**, **$^{12}_{6}\\text{C}$ ($7.68\\text{ MeV}$)**, and **$^{16}_{8}\\text{O}$ ($7.97\\text{ MeV}$)**, indicating exceptional stability compared to their immediate neighbours ($^{6}_{3}\\text{Li}, ^{10}_{5}\\text{B}, ^{14}_{7}\\text{N}$).
3. **Gradual Drop for Heavy Nuclei ($A > 170$):**
   - Beyond $A = 170$, $E_{bn}$ decreases gradually due to increasing long-range **Coulomb electrostatic repulsion** among the large number of protons, dropping to **$E_{bn} \\approx 7.6\\text{ MeV}$ for $^{238}_{92}\\text{U}$**.

---

**2. Theoretical Conclusions from the $E_{bn}$ Curve:**

**Conclusion I — Short Range & Saturation of the Nuclear Force:**
Consider a large nucleus containing $A$ nucleons.
- If every nucleon attracted *all* the other $(A - 1)$ nucleons (like long-range gravity or Coulomb force), the total binding energy would be proportional to the number of pairs $\\frac{A(A-1)}{2} \\approx \\frac{A^2}{2}$, so $E_{bn} = \\frac{E_b}{A}$ would increase linearly with $A$ ($E_{bn} \\propto A$).
- Instead, the experimental fact that **$E_{bn} \\approx 8\\text{ MeV} = \\text{constant}$** for $30 < A < 170$ proves that a nucleon inside the interior of a nucleus interacts **only with its immediate nearest neighbours** lying within the short range ($r \\sim 2\text{–}3\\text{ fm}$) of the nuclear force! Adding more nucleons outside this range has zero effect on the interior nucleon's binding energy (**saturation property**).

---

**Conclusion II — Origin of Energy Release in Nuclear Fission:**
- A very heavy nucleus (such as $^{235}_{92}\\text{U}$ or $^{238}_{92}\\text{U}$, with $A \\approx 240$) lies on the drooping right tail of the curve with a lower binding energy per nucleon ($E_{bn} \\approx 7.6\\text{ MeV}$).
- If it splits (**fissions**) into two intermediate-mass fragments ($A \\approx 120$, such as $\\text{Ba}$ and $\\text{Kr}$) which lie on the higher plateau ($E_{bn} \\approx 8.5\\text{ MeV}$), the nucleons become **more tightly bound** by:
  $$\\Delta E_{bn} \\approx 8.5\\text{ MeV} - 7.6\\text{ MeV} = 0.9\\text{ MeV per nucleon}$$
- Hence, a total energy of $\\Delta E \\approx 240 \\times 0.85\\text{ MeV} \\approx 200\\text{ MeV}$ is released per fission event!

---

**Conclusion III — Origin of Energy Release in Nuclear Fusion:**
- Very light nuclei ($A \\le 10$, such as $^{1}_{1}\\text{H}$ or $^{2}_{1}\\text{H}$ with $E_{bn} \\approx 1.1\\text{ MeV}$) lie on the steep left slope with very low binding energy per nucleon.
- When two or more such light nuclei combine (**fuse**) to form a heavier nucleus like $^{4}_{2}\\text{He}$ ($E_{bn} = 7.07\\text{ MeV}$), the final product has a much **greater binding energy per nucleon** than the initial reactants, releasing enormous energy ($\approx 6\text{–}7\\text{ MeV}$ per nucleon).
[/DERIVATION]

[RESULT]
- **Maximum Stability:** $^{56}_{26}\\text{Fe}$ ($E_{bn} = 8.75\\text{ MeV}$)
- **Plateau ($30 < A < 170$):** $E_{bn} \\approx 8.0\\text{ MeV}$ $\\implies$ **Short-range saturation of nuclear force**
- **Both Fission and Fusion** proceed from **lower $E_{bn}$ reactants to higher $E_{bn}$ products**, releasing $\\Delta E = E_{b,\\text{products}} - E_{b,\\text{reactants}} > 0$.
[/RESULT]

[TIP]
**Crucial Formula for Reaction Energy ($Q$-Value) from Binding Energies:**
- When using **rest masses**: $Q = \\left(\\sum M_{\\text{reactants}} - \\sum M_{\\text{products}}\\right) c^2$ (Initial minus Final).
- When using **binding energies**: $Q = \\sum (E_b)_{\\text{products}} - \\sum (E_b)_{\\text{reactants}}$ (**Final minus Initial**—because higher binding energy means *lower* rest mass!).
[/TIP]`,
  },

  {
    id: 'xii-13-der-4',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'derivations',
    title: '13.4 Nuclear Force — Characteristics & Potential Energy Curve ($U$ vs. $r$) of a Pair of Nucleons',
    sourceBadge: 'CBSE Board / NCERT Core §13.5',
    content: `[STATEMENT]
Draw the graph showing the variation of **potential energy $U(r)$** of a pair of nucleons as a function of their separation distance $r$, marking the equilibrium separation $r_0 \\approx 0.8\\text{ fm}$ and the attractive and repulsive regions. State the **five fundamental properties** of the strong nuclear force.
[/STATEMENT]

[DIAGRAM:NUCLEAR_FORCE_POTENTIAL_CURVE]

[DERIVATION]
**1. Interpretation of the Nucleon–Nucleon Potential Energy Curve $U(r)$:**
The force between two nucleons is related to their mutual potential energy $U(r)$ by $F(r) = -\\frac{dU}{dr}$:
1. **Equilibrium Distance ($r = r_0 \\approx 0.8\\text{ fm}$):**
   - The potential energy $U(r)$ reaches a deep negative minimum of about $-100\\text{ MeV}$ at a separation $r_0 \\approx 0.8\\text{ fm}$.
   - At $r = r_0$, the slope $\\frac{dU}{dr} = 0$, so the net nuclear force is **zero** (stable equilibrium separation).
2. **Attractive Region ($0.8\\text{ fm} < r < 3\text{–}4\\text{ fm}$):**
   - For separations greater than $0.8\\text{ fm}$, the curve rises towards zero with a positive slope ($\\frac{dU}{dr} > 0$).
   - Consequently, the nuclear force is **strongly attractive** ($F = -\\frac{dU}{dr} < 0$), holding the protons and neutrons tightly bound inside the nucleus against Coulomb repulsion.
3. **Strongly Repulsive Hard Core ($r < 0.8\\text{ fm}$):**
   - For separations smaller than $0.8\\text{ fm}$, the potential energy $U(r)$ shoots up steeply to positive values with a large negative slope ($\\frac{dU}{dr} < 0$).
   - Consequently, the nuclear force becomes **strongly repulsive** ($F > 0$). This short-range repulsive core **prevents the nucleus from collapsing to a point** and keeps nucleons at an average spacing $\\sim R_0$, explaining why nuclear volume scales as $V \\propto A$!
4. **Vanishing Beyond Nuclear Range ($r > 3\text{–}4\\text{ fm}$):**
   - For distances larger than a few femtometres ($r > 3\text{–}4\\text{ fm}$), $U(r) \\to 0$ rapidly and the nuclear force becomes **completely negligible**.

---

**2. Five Fundamental Properties of the Strong Nuclear Force:**
1. **Strongest Fundamental Force in Nature:** Within its range ($\sim 1\text{–}2\\text{ fm}$), the strong nuclear force is vastly stronger than both the electromagnetic Coulomb repulsion and gravitation:
   $$F_{\\text{grav}} : F_{\\text{Coulomb}} : F_{\\text{nuclear}} \\approx 1 : 10^{36} : 10^{38}$$
2. **Short-Range Force with Saturation:** It operates only over nuclear dimensions ($r \\le 3\\text{ fm}$) and falls to zero rapidly beyond that. Because of this short range, each nucleon interacts only with its immediate neighbours (**saturation**).
3. **Charge Independence:** The strong nuclear force does not depend on electric charge. The nuclear attraction between two neutrons ($n\text{–}n$), two protons ($p\text{–}p$), and a proton and a neutron ($p\text{–}n$) is nearly identical:
   $$F_{nn} \\approx F_{pp} \\approx F_{np}$$
4. **Spin-Dependent & Non-Central (Tensor) Character:** Nucleons having **parallel spins** experience a stronger nuclear attraction than nucleons having antiparallel spins (for example, the deuteron $^{2}_{1}\\text{H}$ is bound only in the parallel-spin triplet state $S = 1$, and has no bound singlet state $S = 0$).
5. **No Simple Analytical Power Law:** Unlike Newton's law of gravitation or Coulomb's inverse-square law ($F \\propto \\frac{1}{r^2}$), the nuclear force does not obey a simple inverse-square law (it is mediated by the exchange of $\\pi$-mesons / pions as proposed by Hideki Yukawa, with potential $U(r) \\propto -\\frac{e^{-r/r_0}}{r}$).
[/DERIVATION]

[RESULT]
- **$r < 0.8\\text{ fm}$:** Strongly **repulsive** (prevents collapse; maintains constant nuclear density)
- **$r = 0.8\\text{ fm}$:** $U = U_{\\text{min}}, F = 0$
- **$0.8\\text{ fm} < r < 3\\text{ fm}$:** Strongly **attractive** (binds nucleus against proton–proton Coulomb repulsion)
- **Relative Strengths:** $F_g : F_e : F_N = 1 : 10^{36} : 10^{38}$
[/RESULT]

[TIP]
**Why Does the Repulsive Core ($r < 0.8\\text{ fm}$) Matter?** If the nuclear force were purely attractive at all distances down to $r = 0$, all $A$ nucleons would crush into one another into a single point of radius $\\sim 1\\text{ fm}$, and nuclear radius would be independent of $A$! Thus, the **repulsive core for $r < 0.8\\text{ fm}$ is the direct physical reason why $V \\propto A$ and $\\rho_{\\text{nuc}} = \\text{constant}$**.
[/TIP]`,
  },

  {
    id: 'xii-13-der-5',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'derivations',
    title: '13.5 Nuclear Energy — Nuclear Fission, $Q$-Value of Nuclear Reactions & Thermonuclear Fusion in Stars',
    sourceBadge: 'CBSE Board / NCERT Core §13.7',
    content: `[STATEMENT]
Explain the processes of **nuclear fission** and **nuclear fusion** with balanced nuclear equations and energy ($Q$-value) calculations:
1. Thermal-neutron-induced fission of $^{235}_{92}\\text{U}$ ($\approx 200\\text{ MeV}$ per fission).
2. Thermonuclear fusion and the **proton–proton ($p\text{–}p$) cycle** in the Sun ($26.7\\text{ MeV}$ per $^{4}_{2}\\text{He}$ nucleus formed).
Compare nuclear fission and nuclear fusion, and explain why fusion is called a **thermonuclear reaction**.
[/STATEMENT]

[DIAGRAM:FISSION_AND_FUSION_REACTIONS]

[DERIVATION]
**1. $Q$-Value of a Nuclear Reaction:**
In any nuclear reaction $A + B \\to C + D$, the **$Q$-value** (disintegration or reaction energy) is defined as the difference between the total initial rest-mass energy and total final rest-mass energy:
$$Q = \\left[(M_A + M_B) - (M_C + M_D)\\right] c^2 = K_{\\text{products}} - K_{\\text{reactants}}$$
- If **$Q > 0$** ($M_{\\text{initial}} > M_{\\text{final}}$): The reaction is **exothermic (exoergic)**; mass is converted into kinetic energy of the products.
- If **$Q < 0$** ($M_{\\text{initial}} < M_{\\text{final}}$): The reaction is **endothermic (endoergic)**; a minimum threshold kinetic energy must be supplied to the reactants.

---

**2. Nuclear Fission of $^{235}_{92}\\text{U}$ (Hahn & Strassmann, 1939):**
When a heavy $^{235}_{92}\\text{U}$ nucleus captures a slow **thermal neutron** (kinetic energy $\\approx 0.025\\text{ eV}$ at $300\\text{ K}$), it forms a highly excited unstable compound nucleus $^{236}_{92}\\text{U}^*$, which immediately splits into two intermediate-mass fragments plus $2$ or $3$ fast secondary neutrons (average $2.5$ neutrons per fission):
$$^{235}_{92}\\text{U} + ^{1}_{0}n \\longrightarrow ^{236}_{92}\\text{U}^* \\longrightarrow ^{144}_{56}\\text{Ba} + ^{89}_{36}\\text{Kr} + 3\\,{}^{1}_{0}n + Q$$
*(Another common branch produces $^{140}_{54}\\text{Xe} + ^{94}_{38}\\text{Sr} + 2\\,{}^{1}_{0}n$).*
- **Energy Released ($Q$-value):**
  - Initial mass: $M(^{235}\\text{U}) + m_n = 235.0439\\text{ u} + 1.0087\\text{ u} = 236.0526\\text{ u}$
  - Final mass of fragments + neutrons $\\approx 235.8376\\text{ u}$
  - Mass defect per fission: $\\Delta M \\approx 0.215\\text{ u}$
  - Energy released per fission:
    $$Q = 0.215 \\times 931.5\\text{ MeV} \\approx 200\\text{ MeV} \\quad (\\approx 0.85\\text{ MeV per nucleon})$$
  About $165\text{–}170\\text{ MeV}$ appears as kinetic energy of the fission fragments, and the rest as $\\gamma$-rays, neutron kinetic energy, and subsequent $\\beta$-decay energy.

---

**3. Nuclear Fusion & the Proton–Proton Cycle in the Sun:**
**Nuclear fusion** is the process in which two very light nuclei combine to form a single heavier, more tightly bound nucleus with the release of enormous energy. Examples of laboratory/astrophysical D–D and D–T reactions:
- $^{2}_{1}\\text{H} + ^{2}_{1}\\text{H} \\longrightarrow ^{3}_{2}\\text{He} + n + 3.27\\text{ MeV}$
- $^{2}_{1}\\text{H} + ^{2}_{1}\\text{H} \\longrightarrow ^{3}_{1}\\text{H} + ^{1}_{1}\\text{H} + 4.03\\text{ MeV}$
- $^{2}_{1}\\text{H} + ^{3}_{1}\\text{H} \\longrightarrow ^{4}_{2}\\text{He} + n + 17.59\\text{ MeV}$

**Why Fusion is Called a Thermonuclear Reaction:**
Because both fusing nuclei are positively charged, they experience intense **Coulomb electrostatic repulsion** ($\sim 400\\text{ keV}$ barrier) when brought close together. For the nuclei to overcome this Coulomb barrier and come within the $\\sim 2\\text{ fm}$ range of the attractive strong nuclear force, the fuel must be heated to an extreme **temperature of $T \\sim 10^7\text{–}10^8\\text{ K}$** (where matter exists as a fully ionised **plasma** and average thermal kinetic energy $\\frac{3}{2} k_B T$ is high enough for quantum-assisted barrier penetration).

**The Proton–Proton ($p\text{–}p$) Cycle in the Core of the Sun ($T \\approx 1.5 \\times 10^7\\text{ K}$):**
$$\\begin{aligned}
^{1}_{1}\\text{H} + ^{1}_{1}\\text{H} &\\longrightarrow ^{2}_{1}\\text{H} + e^+ + \\nu + 0.42\\text{ MeV} \\qquad (\\times 2) \\\\
e^+ + e^- &\\longrightarrow \\gamma + \\gamma + 1.02\\text{ MeV} \\qquad (\\times 2) \\\\
^{2}_{1}\\text{H} + ^{1}_{1}\\text{H} &\\longrightarrow ^{3}_{2}\\text{He} + \\gamma + 5.49\\text{ MeV} \\qquad (\\times 2) \\\\
^{3}_{2}\\text{He} + ^{3}_{2}\\text{He} &\\longrightarrow ^{4}_{2}\\text{He} + ^{1}_{1}\\text{H} + ^{1}_{1}\\text{H} + 12.86\\text{ MeV}
\\end{aligned}$$
**Net Overall Reaction of the $p\text{–}p$ Cycle:**
$$4\\,{}^{1}_{1}\\text{H} + 2e^- \\longrightarrow ^{4}_{2}\\text{He} + 2\\nu + 6\\gamma + 26.7\\text{ MeV} \\quad (\\approx 6.67\\text{ MeV per nucleon})$$
[/DERIVATION]

[RESULT]
- **Fission of $^{235}_{92}\\text{U}$:** $Q \\approx 200\\text{ MeV}$ per nucleus ($\approx 0.85\\text{ MeV/nucleon}$)
- **Solar $p\text{–}p$ Fusion:** $4\\,{}^{1}_{1}\\text{H} + 2e^- \\to ^{4}_{2}\\text{He} + 2\\nu + 6\\gamma + 26.7\\text{ MeV}$ ($\approx 6.67\\text{ MeV/nucleon}$)
[/RESULT]

[TIP]
**Per-Nucleon vs. Per-Reaction Comparison:** Although a single $^{235}\\text{U}$ fission releases more energy ($200\\text{ MeV}$) than a single D–T or $p\text{–}p$ fusion event ($17.6\text{–}26.7\\text{ MeV}$), **per unit mass of fuel (per nucleon)**, fusion releases **$6.67\\text{ MeV/nucleon}$ vs. $0.85\\text{ MeV/nucleon}$ for fission—nearly $8$ times more energy per kilogram of fuel!**
[/TIP]`,
  },

  /* ========================================================================
     2. SELECTED NCERT SOLVED EXAMPLES (4 EXAMPLES)
     ======================================================================== */
  {
    id: 'xii-13-ex-1',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.1: Calculating the Nuclear Matter Density of an Iron ($^{56}_{26}\\text{Fe}$) Nucleus',
    sourceBadge: 'NCERT Solved Example 13.1',
    content: `[STATEMENT]
Given the mass of iron nucleus as $55.85\\text{ u}$ and $A = 56$, find the nuclear density of $^{56}_{26}\\text{Fe}$. (Take $1\\text{ u} = 1.66 \\times 10^{-27}\\text{ kg}$ and $R_0 = 1.2 \\times 10^{-15}\\text{ m}$).
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Mass of $^{56}_{26}\\text{Fe}$ nucleus:
  $$M = 55.85\\text{ u} = 55.85 \\times 1.66 \\times 10^{-27}\\text{ kg} = 9.271 \\times 10^{-26}\\text{ kg}$$
- Mass number, $A = 56$
- Empirical nuclear radius constant, $R_0 = 1.2 \\times 10^{-15}\\text{ m}$

---

**Step 1: Nuclear Volume ($V$) of $^{56}_{26}\\text{Fe}$**
Since $R = R_0 A^{1/3}$, the spherical volume of the nucleus is:
$$V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3 A$$
$$V = \\frac{4}{3} \\times 3.1416 \\times (1.2 \\times 10^{-15}\\text{ m})^3 \\times 56 = 4.048 \\times 10^{-43}\\text{ m}^3$$

---

**Step 2: Nuclear Matter Density ($\\rho_{\\text{nuc}}$)**
$$\\rho_{\\text{nuc}} = \\frac{M}{V} = \\frac{9.271 \\times 10^{-26}\\text{ kg}}{4.048 \\times 10^{-43}\\text{ m}^3} \\approx 2.29 \\times 10^{17}\\text{ kg m}^{-3}$$
[/DERIVATION]

[RESULT]
$$\\rho_{\\text{nuc}}(^{56}_{26}\\text{Fe}) = 2.29 \\times 10^{17}\\text{ kg m}^{-3}$$
[/RESULT]

[TIP]
**Comparison with Ordinary Metallic Iron:** Ordinary solid iron has a bulk density of $\\rho_{\\text{solid}} = 7.86 \\times 10^3\\text{ kg m}^{-3}$. The ratio $\\frac{\\rho_{\\text{nuc}}}{\\rho_{\\text{solid}}} \\approx 2.9 \\times 10^{13}$ directly reflects the fact that the volume of an iron atom is $\\sim 10^{14}$ times larger than the volume of its nucleus.
[/TIP]`,
  },

  {
    id: 'xii-13-ex-2',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.2: Energy Equivalent of 1 Gram of Matter & 1 Atomic Mass Unit',
    sourceBadge: 'NCERT Solved Example 13.2',
    content: `[STATEMENT]
(a) Calculate the energy equivalent of $1\\text{ g}$ of substance in Joules and $\\text{MeV}$.
(b) Express the energy equivalent of $1\\text{ atomic mass unit}$ ($1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg}$) in Joules and $\\text{MeV}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Energy Equivalent of $m = 1\\text{ g} = 10^{-3}\\text{ kg}$ of Matter**
Using Einstein's mass–energy relation $E = m c^2$ with $c = 3.0 \\times 10^8\\text{ m s}^{-1}$:
$$E = (10^{-3}\\text{ kg}) \\times (3.0 \\times 10^8\\text{ m s}^{-1})^2 = 9.0 \\times 10^{13}\\text{ J}$$
In Mega-electron-volts ($1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$):
$$E = \\frac{9.0 \\times 10^{13}\\text{ J}}{1.6 \\times 10^{-13}\\text{ J/MeV}} = 5.625 \\times 10^{26}\\text{ MeV}$$
*(Note: If $1\\text{ g}$ of matter is completely annihilated into energy, it releases $9 \\times 10^{13}\\text{ J} = 25\\text{ million kWh}$ of energy!)*

---

**Part (b): Energy Equivalent of $1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg}$**
Using $c = 2.9979 \\times 10^8\\text{ m s}^{-1}$:
$$E = (1.6605 \\times 10^{-27}\\text{ kg}) \\times (2.9979 \\times 10^8\\text{ m s}^{-1})^2 = 1.4924 \\times 10^{-10}\\text{ J}$$
Converting into $\\text{MeV}$ ($1\\text{ MeV} = 1.6022 \\times 10^{-13}\\text{ J}$):
$$E = \\frac{1.4924 \\times 10^{-10}\\text{ J}}{1.6022 \\times 10^{-13}\\text{ J/MeV}} = 931.5\\text{ MeV}$$
[/DERIVATION]

[RESULT]
**(a) For $1\\text{ g}$ of substance:** $E = 9.0 \\times 10^{13}\\text{ J} = 5.625 \\times 10^{26}\\text{ MeV}$
**(b) For $1\\text{ u}$:** $E = 1.4924 \\times 10^{-10}\\text{ J} = 931.5\\text{ MeV}$
[/RESULT]

[TIP]
**Important Conversion Rule:** Never use rounded $c = 3 \\times 10^8\\text{ m/s}$ and $e = 1.6 \\times 10^{-19}\\text{ C}$ to recompute $1\\text{ u} \\cdot c^2$ during a binding energy problem (as that gives $934\\text{ MeV}$ instead of $931.5\\text{ MeV}$). Always multiply $\\Delta M(\\text{in u})$ directly by the standard conversion factor **$931.5\\text{ MeV/u}$**!
[/TIP]`,
  },

  {
    id: 'xii-13-ex-3',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.3: Mass Defect & Binding Energy per Nucleon of $^{16}_{8}\\text{O}$ Nucleus',
    sourceBadge: 'NCERT Solved Example 13.3',
    content: `[STATEMENT]
Find the energy equivalent of the mass defect of the oxygen nucleus $^{16}_{8}\\text{O}$ in $\\text{MeV}$ and its binding energy per nucleon.
Given:
- Mass of proton, $m_p = 1.00727\\text{ u}$
- Mass of neutron, $m_n = 1.00866\\text{ u}$
- Mass of electron, $m_e = 0.00055\\text{ u}$
- Atomic mass of $^{16}_{8}\\text{O}$ atom $= 15.99493\\text{ u}$ (or bare $^{16}_{8}\\text{O}$ nuclear mass $M_{\\text{nuc}} = 15.99053\\text{ u}$).
[/STATEMENT]

[DERIVATION]
**Step 1: Composition of the $^{16}_{8}\\text{O}$ Nucleus**
An $^{16}_{8}\\text{O}$ nucleus contains:
- Number of protons, $Z = 8$
- Number of neutrons, $N = A - Z = 16 - 8 = 8$

*(Note: Subtracting the mass of $8$ electrons from the neutral $^{16}_{8}\\text{O}$ atomic mass gives the bare nuclear mass: $M_{\\text{nuc}} = 15.99493\\text{ u} - 8(0.00055\\text{ u}) = 15.99053\\text{ u}$).*

---

**Step 2: Total Mass of Free Nucleons & Mass Defect ($\\Delta M$)**
- Mass of $8$ protons $= 8 \\times 1.00727\\text{ u} = 8.05816\\text{ u}$
- Mass of $8$ neutrons $= 8 \\times 1.00866\\text{ u} = 8.06928\\text{ u}$
- Total rest mass of $16$ separated nucleons:
  $$M_{\\text{constituents}} = 8.05816\\text{ u} + 8.06928\\text{ u} = 16.12744\\text{ u}$$

Subtracting the actual nuclear mass $M_{\\text{nuc}} = 15.99053\\text{ u}$ yields the **mass defect ($\\Delta M$)**:
$$\\Delta M = 16.12744\\text{ u} - 15.99053\\text{ u} = 0.13691\\text{ u}$$

---

**Step 3: Total Binding Energy ($E_b$) & Binding Energy per Nucleon ($E_{bn}$)**
1. **Total Binding Energy ($E_b$):**
   $$E_b = \\Delta M \\times 931.5\\text{ MeV/u} = 0.13691 \\times 931.5\\text{ MeV} = 127.53\\text{ MeV} \\approx 127.5\\text{ MeV}$$
2. **Binding Energy per Nucleon ($E_{bn}$):**
   $$E_{bn} = \\frac{E_b}{A} = \\frac{127.53\\text{ MeV}}{16} = 7.97\\text{ MeV/nucleon}$$
[/DERIVATION]

[RESULT]
**Mass defect:** $\\Delta M = 0.13691\\text{ u}$
**Total binding energy:** $E_b = 127.5\\text{ MeV}$
**Binding energy per nucleon:** $E_{bn} = 7.97\\text{ MeV}$
[/RESULT]

[TIP]
**Atomic Mass vs. Nuclear Mass Shortcut:** If the problem gives the mass of the $^{1}_{1}\\text{H}$ atom ($m_{\\text{H}} = m_p + m_e = 1.007825\\text{ u}$) and the atomic mass of $^{16}_{8}\\text{O}$ ($15.99493\\text{ u}$), you never need to subtract $8 m_e$! Both terms already include $8$ electrons:
$$\\Delta M = \\left[8(1.007825) + 8(1.00866)\\right] - 15.99493 = 16.13188 - 15.99493 = 0.13695\\text{ u}$$
[/TIP]`,
  },

  {
    id: 'xii-13-ex-4',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.4: Energy Released in Fission of 1 kg of $^{235}\\text{U}$ vs. Burning 1 kg of Coal',
    sourceBadge: 'NCERT Solved Example 13.4',
    content: `[STATEMENT]
How much energy is released in the complete nuclear fission of **$1\\text{ kg}$ of $^{235}_{92}\\text{U}$**, assuming that $200\\text{ MeV}$ of energy is released in each individual fission event? Compare this with the energy released by the chemical combustion of **$1\\text{ kg}$ of coal** ($\approx 3 \\times 10^7\\text{ J}$).
[/STATEMENT]

[DERIVATION]
**Step 1: Number of $^{235}_{92}\\text{U}$ Nuclei in $m = 1\\text{ kg} = 1000\\text{ g}$**
One mole ($235\\text{ g}$) of $^{235}\\text{U}$ contains Avogadro's number $N_A = 6.023 \\times 10^{23}$ atoms.
Therefore, the number of nuclei $N$ in $1000\\text{ g}$ of $^{235}\\text{U}$ is:
$$N = \\frac{1000\\text{ g}}{235\\text{ g/mol}} \\times (6.023 \\times 10^{23}\\text{ mol}^{-1}) = 2.563 \\times 10^{24}\\text{ nuclei}$$

---

**Step 2: Total Energy Released ($E_{\\text{total}}$) in $\\text{MeV}$ and Joules**
Each nucleus releases $Q = 200\\text{ MeV}$ upon fission:
$$E_{\\text{total}} = N \\times Q = (2.563 \\times 10^{24}) \\times (200\\text{ MeV}) = 5.126 \\times 10^{26}\\text{ MeV}$$
Converting into Joules ($1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$):
$$E_{\\text{total}} = (5.126 \\times 10^{26}\\text{ MeV}) \\times (1.6 \\times 10^{-13}\\text{ J/MeV}) = 8.20 \\times 10^{13}\\text{ J}$$

---

**Step 3: Comparison with Chemical Combustion of $1\\text{ kg}$ of Coal**
- Chemical combustion of $1\\text{ kg}$ of coal releases $E_{\\text{coal}} \\approx 3 \\times 10^7\\text{ J}$ (since chemical bond rearrangements involve electron-volt $\\sim \\text{eV}$ energies per atom).
- Ratio of fission energy to coal energy per kilogram:
  $$\\frac{E_{\\text{fission}}}{E_{\\text{coal}}} = \\frac{8.20 \\times 10^{13}\\text{ J}}{3.0 \\times 10^7\\text{ J}} \\approx 2.73 \\times 10^6 \\quad (\\text{nearly } 3\\text{ million times greater!})$$
Thus, $1\\text{ kg}$ of $^{235}\\text{U}$ generates as much energy as burning nearly **$3000\\text{ tonnes}$ ($3 \\times 10^6\\text{ kg}$) of coal**!
[/DERIVATION]

[RESULT]
**Energy from $1\\text{ kg}$ of $^{235}\\text{U}$:** $E = 5.13 \\times 10^{26}\\text{ MeV} = 8.20 \\times 10^{13}\\text{ J}$ ($\approx 2.7 \\times 10^6$ times that of $1\\text{ kg}$ of coal)
[/RESULT]

[TIP]
**Why Nuclear Reactions Release $10^6$ Times More Energy than Chemical Reactions:** Chemical reactions rearrange outer valence electrons bound by electrostatic forces ($\sim \\text{few eV}$ per atom), whereas nuclear reactions rearrange nucleons bound by the strong nuclear force ($\sim \\text{few MeV}$ per nucleon, $1\\text{ MeV} = 10^6\\text{ eV}$).
[/TIP]`,
  },

  /* ========================================================================
     3. SELECTED NCERT EXERCISES (4 EXERCISES)
     ======================================================================== */
  {
    id: 'xii-13-exc-1',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.1 / 13.2: Isotopic Atomic Mass of Chlorine & Binding Energies of $^{56}_{26}\\text{Fe}$ and $^{209}_{83}\\text{Bi}$',
    sourceBadge: 'NCERT Back Exercise 13.1 & 13.2',
    content: `[STATEMENT]
(a) (**Exercise 13.1**) Chlorine has two isotopes of masses $34.98\\text{ u}$ and $36.98\\text{ u}$, which have relative abundances of $75.4\\%$ and $24.6\\%$, respectively. Calculate the average atomic mass of chlorine.
(b) (**Exercise 13.2**) Obtain the binding energy (in $\\text{MeV}$) and binding energy per nucleon of the nuclei $^{56}_{26}\\text{Fe}$ and $^{209}_{83}\\text{Bi}$.
Given: $m(^{1}_{1}\\text{H}) = 1.007825\\text{ u}$, $m_n = 1.008665\\text{ u}$, $m(^{56}_{26}\\text{Fe}) = 55.934939\\text{ u}$, $m(^{209}_{83}\\text{Bi}) = 208.980388\\text{ u}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Weighted Average Atomic Mass of Natural Chlorine**
$$M_{\\text{avg}} = \\frac{p_1 M_1 + p_2 M_2}{100} = \\frac{75.4 \\times 34.98 + 24.6 \\times 36.98}{100}$$
$$M_{\\text{avg}} = \\frac{2637.492 + 909.708}{100} = \\frac{3547.20}{100} = 35.47\\text{ u}$$

---

**Part (b)(i): Binding Energy of $^{56}_{26}\\text{Fe}$ ($Z = 26, N = 56 - 26 = 30$)**
1. **Mass Defect ($\\Delta M_1$):**
   $$\\Delta M_1 = \\left[26 \\times 1.007825 + 30 \\times 1.008665\\right] - 55.934939$$
   $$\\Delta M_1 = (26.20345 + 30.25995) - 55.934939 = 56.46340 - 55.934939 = 0.528461\\text{ u}$$
2. **Total Binding Energy ($E_b$) & $E_{bn}$:**
   $$E_b(^{56}\\text{Fe}) = 0.528461 \\times 931.5\\text{ MeV} = 492.26\\text{ MeV}$$
   $$E_{bn}(^{56}\\text{Fe}) = \\frac{492.26\\text{ MeV}}{56} = 8.79\\text{ MeV/nucleon}$$

---

**Part (b)(ii): Binding Energy of $^{209}_{83}\\text{Bi}$ ($Z = 83, N = 209 - 83 = 126$)**
1. **Mass Defect ($\\Delta M_2$):**
   $$\\Delta M_2 = \\left[83 \\times 1.007825 + 126 \\times 1.008665\\right] - 208.980388$$
   $$\\Delta M_2 = (83.649475 + 127.091790) - 208.980388 = 210.741265 - 208.980388 = 1.760877\\text{ u}$$
2. **Total Binding Energy ($E_b$) & $E_{bn}$:**
   $$E_b(^{209}\\text{Bi}) = 1.760877 \\times 931.5\\text{ MeV} = 1640.26\\text{ MeV}$$
   $$E_{bn}(^{209}\\text{Bi}) = \\frac{1640.26\\text{ MeV}}{209} = 7.85\\text{ MeV/nucleon}$$
[/DERIVATION]

[RESULT]
**(a)** Average atomic mass of Chlorine $= 35.47\\text{ u}$
**(b)** $^{56}_{26}\\text{Fe}$: $E_b = 492.26\\text{ MeV}, E_{bn} = 8.79\\text{ MeV}$; $^{209}_{83}\\text{Bi}$: $E_b = 1640.26\\text{ MeV}, E_{bn} = 7.85\\text{ MeV}$
[/RESULT]

[TIP]
**Stability Comparison:** Even though $^{209}_{83}\\text{Bi}$ has a larger *total* binding energy ($1640\\text{ MeV}$) than $^{56}_{26}\\text{Fe}$ ($492\\text{ MeV}$), **$^{56}_{26}\\text{Fe}$ is much more stable** because stability is governed by **binding energy per nucleon** ($8.79\\text{ MeV} > 7.85\\text{ MeV}$), not total $E_b$!
[/TIP]`,
  },

  {
    id: 'xii-13-exc-2',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.3: Nuclear Energy Required to Disassemble a 3.0 g Copper ($^{63}_{29}\\text{Cu}$) Coin',
    sourceBadge: 'NCERT Back Exercise 13.3',
    content: `[STATEMENT]
A given coin has a mass of $3.0\\text{ g}$. Calculate the nuclear energy that would be required to separate all the neutrons and protons from each other. For simplicity assume that the coin is entirely made of $^{63}_{29}\\text{Cu}$ atoms (of mass $62.92960\\text{ u}$). Given $m(^{1}_{1}\\text{H}) = 1.007825\\text{ u}$ and $m_n = 1.008665\\text{ u}$.
[/STATEMENT]

[DERIVATION]
**Step 1: Mass Defect & Binding Energy of a Single $^{63}_{29}\\text{Cu}$ Nucleus**
In one $^{63}_{29}\\text{Cu}$ nucleus, there are $Z = 29$ protons and $N = 63 - 29 = 34$ neutrons:
$$\\Delta M = \\left[29 \\times 1.007825 + 34 \\times 1.008665\\right] - 62.92960$$
$$\\Delta M = (29.226925 + 34.294610) - 62.92960 = 63.521535 - 62.92960 = 0.591935\\text{ u}$$

Therefore, the binding energy required to disassemble **one** $^{63}_{29}\\text{Cu}$ nucleus is:
$$E_b(\\text{1 nucleus}) = 0.591935 \\times 931.5\\text{ MeV} = 551.39\\text{ MeV}$$

---

**Step 2: Number of $^{63}_{29}\\text{Cu}$ Atoms ($N$) in a $3.0\\text{ g}$ Coin**
Since $63\\text{ g}$ ($1\\text{ mole}$) of $^{63}\\text{Cu}$ contains $N_A = 6.023 \\times 10^{23}$ atoms, the number of atoms in $m = 3.0\\text{ g}$ is:
$$N = \\frac{3.0\\text{ g}}{63\\text{ g/mol}} \\times (6.023 \\times 10^{23}\\text{ mol}^{-1}) = 2.868 \\times 10^{22}\\text{ atoms}$$

---

**Step 3: Total Energy Required to Disassemble the Entire Coin**
$$E_{\\text{total}} = N \\times E_b(\\text{1 nucleus}) = (2.868 \\times 10^{22}) \\times (551.39\\text{ MeV})$$
$$E_{\\text{total}} = 1.581 \\times 10^{25}\\text{ MeV}$$
Converting into Joules ($1\\text{ MeV} = 1.602 \\times 10^{-13}\\text{ J}$):
$$E_{\\text{total}} = (1.581 \\times 10^{25}) \\times (1.602 \\times 10^{-13}\\text{ J}) \\approx 2.53 \\times 10^{12}\\text{ J}$$
[/DERIVATION]

[RESULT]
$$E_{\\text{total}} = 1.58 \\times 10^{25}\\text{ MeV} = 2.53 \\times 10^{12}\\text{ J}$$
[/RESULT]

[TIP]
**Macroscopic Scale of Nuclear Binding Energy:** $2.53 \\times 10^{12}\\text{ J}$ is equivalent to about $700\\text{ MWh}$ of electrical energy—enough to power an entire town for a week, all locked inside the nuclear binding energy of a single $3\\text{ g}$ copper coin!
[/TIP]`,
  },

  {
    id: 'xii-13-exc-3',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.5: Ratio of Nuclear Radii of Gold ($^{197}_{79}\\text{Au}$) and Silver ($^{107}_{47}\\text{Ag}$)',
    sourceBadge: 'NCERT Back Exercise 13.5',
    content: `[STATEMENT]
Obtain approximately the ratio of the nuclear radii of the gold isotope $^{197}_{79}\\text{Au}$ and the silver isotope $^{107}_{47}\\text{Ag}$. Also state the ratio of their nuclear mass densities.
[/STATEMENT]

[DERIVATION]
**Given Data:**
- Mass number of Gold isotope ($^{197}_{79}\\text{Au}$), $A_1 = 197$
- Mass number of Silver isotope ($^{107}_{47}\\text{Ag}$), $A_2 = 107$
*(Note: The atomic numbers $Z_1 = 79$ and $Z_2 = 47$ are not needed because nuclear radius depends solely on the total nucleon number $A$).*

---

**Step 1: Ratio of Nuclear Radii ($\\frac{R_1}{R_2}$)**
From the empirical nuclear radius law $R = R_0 A^{1/3}$:
$$\\frac{R(^{197}\\text{Au})}{R(^{107}\\text{Ag})} = \\frac{R_0 A_1^{1/3}}{R_0 A_2^{1/3}} = \\left(\\frac{A_1}{A_2}\\right)^{1/3}$$
Substituting $A_1 = 197$ and $A_2 = 107$:
$$\\frac{R_1}{R_2} = \\left(\\frac{197}{107}\\right)^{1/3} = (1.841)^{1/3} \\approx 1.226 \\approx 1.23 : 1$$

---

**Step 2: Ratio of Nuclear Mass Densities ($\\frac{\\rho_1}{\\rho_2}$)**
Since nuclear matter density $\\rho_{\\text{nuc}} = \\frac{3m}{4\\pi R_0^3}$ is independent of mass number $A$:
$$\\frac{\\rho(^{197}\\text{Au})}{\\rho(^{107}\\text{Ag})} = 1 : 1$$
[/DERIVATION]

[RESULT]
**Ratio of nuclear radii:** $\\frac{R_1}{R_2} = \\left(\\frac{197}{107}\\right)^{1/3} \\approx 1.23 : 1$
**Ratio of nuclear densities:** $\\frac{\\rho_1}{\\rho_2} = 1 : 1$
[/RESULT]

[TIP]
**Cube-Root Estimation Without a Calculator:** Notice that $\\frac{197}{107} \\approx 1.841$. Since $1.2^3 = 1.728$ and $1.25^3 = 1.953$, $(1.841)^{1/3}$ lies almost exactly halfway between $1.20$ and $1.25$, giving $1.23$ immediately!
[/TIP]`,
  },

  {
    id: 'xii-13-exc-4',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.6 / 13.9: Deuterium Fusion $Q$-Value & Duration to Power a 100 W Lamp',
    sourceBadge: 'NCERT Back Exercise 13.6 & 13.9',
    content: `[STATEMENT]
Consider the deuteron–deuteron fusion reaction:
$$^{2}_{1}\\text{H} + ^{2}_{1}\\text{H} \\longrightarrow ^{3}_{2}\\text{He} + n$$
(a) Calculate the energy released ($Q$-value) in this reaction in $\\text{MeV}$, given $m(^{2}_{1}\\text{H}) = 2.014102\\text{ u}$, $m(^{3}_{2}\\text{He}) = 3.016049\\text{ u}$, and $m_n = 1.008665\\text{ u}$.
(b) (**Exercise 13.9**) How long can an electric lamp of $100\\text{ W}$ be kept glowing by fusion of $2.0\\text{ kg}$ of deuterium?
[/STATEMENT]

[DERIVATION]
**Part (a): Calculation of the Fusion $Q$-Value**
1. **Total Initial Mass of Two Deuterons:**
   $$M_i = 2 \\times m(^{2}_{1}\\text{H}) = 2 \\times 2.014102\\text{ u} = 4.028204\\text{ u}$$
2. **Total Final Mass of $^{3}_{2}\\text{He}$ + Neutron:**
   $$M_f = 3.016049\\text{ u} + 1.008665\\text{ u} = 4.024714\\text{ u}$$
3. **Mass Decrease ($\\Delta M$) & Energy Released ($Q$):**
   $$\\Delta M = M_i - M_f = 4.028204\\text{ u} - 4.024714\\text{ u} = 0.003490\\text{ u}$$
   $$Q = \\Delta M \\times 931.5\\text{ MeV/u} = 0.003490 \\times 931.5\\text{ MeV} \\approx 3.25\\text{–}3.27\\text{ MeV}$$
   Therefore, **two** deuterium nuclei fuse to release $3.27\\text{ MeV}$, which means the energy released **per deuterium atom** is:
   $$E_{\\text{per atom}} = \\frac{3.27\\text{ MeV}}{2} = 1.635\\text{ MeV}$$

---

**Part (b): Duration ($t$) to Keep a $100\\text{ W}$ Lamp Glowing Using $2.0\\text{ kg}$ of Deuterium**
1. **Number of Deuterium Atoms ($N$) in $m = 2.0\\text{ kg} = 2000\\text{ g}$:**
   Since $1\\text{ mole}$ of deuterium ($^{2}_{1}\\text{H}$) has mass $2.0\\text{ g}$:
   $$N = \\frac{2000\\text{ g}}{2.0\\text{ g/mol}} \\times (6.023 \\times 10^{23}\\text{ mol}^{-1}) = 6.023 \\times 10^{26}\\text{ atoms}$$
2. **Total Fusion Energy Released ($E_{\\text{total}}$):**
   Since every pair of $^{2}_{1}\\text{H}$ atoms releases $3.27\\text{ MeV}$:
   $$E_{\\text{total}} = \\left(\\frac{6.023 \\times 10^{26}}{2}\\right) \\times 3.27\\text{ MeV} = 9.848 \\times 10^{26}\\text{ MeV}$$
   Converting into Joules ($1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$):
   $$E_{\\text{total}} = (9.848 \\times 10^{26}) \\times (1.6 \\times 10^{-13}\\text{ J}) = 1.576 \\times 10^{14}\\text{ J}$$
3. **Time Duration ($t$) for a $P = 100\\text{ W} = 100\\text{ J s}^{-1}$ Lamp:**
   $$t = \\frac{E_{\\text{total}}}{P} = \\frac{1.576 \\times 10^{14}\\text{ J}}{100\\text{ J s}^{-1}} = 1.576 \\times 10^{12}\\text{ s}$$
   Converting seconds into years ($1\\text{ year} = 365.25 \\times 86400\\text{ s} \\approx 3.156 \\times 10^7\\text{ s}$):
   $$t = \\frac{1.576 \\times 10^{12}\\text{ s}}{3.156 \\times 10^7\\text{ s/year}} \\approx 4.99 \\times 10^4\\text{ years} \\approx 50,000\\text{ years}$$
[/DERIVATION]

[RESULT]
**(a)** $Q = 3.27\\text{ MeV}$ per D–D reaction ($1.635\\text{ MeV}$ per deuteron)
**(b)** Time duration $t \\approx 5.0 \\times 10^4\\text{ years}$ ($\approx 50,000\\text{ years}$)
[/RESULT]

[TIP]
**Don't Forget the Factor of $\\frac{1}{2}$ in D–D Fusion!** Each reaction $^{2}_{1}\\text{H} + ^{2}_{1}\\text{H} \\to ^{3}_{2}\\text{He} + n$ consumes **two** deuterium nuclei to release $3.27\\text{ MeV}$. Thus, $N$ deuterium nuclei undergo $\\frac{N}{2}$ reactions, not $N$ reactions!
[/TIP]`,
  },

  /* ========================================================================
     4. REFERENCE & COMPETITIVE EDGE PROBLEMS (2 PROBLEMS)
     ======================================================================== */
  {
    id: 'xii-13-comp-1',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'competitive',
    title: 'Halliday, Resnick & Walker: Coulomb Barrier Height & Required Thermonuclear Temperature for D–D Fusion',
    sourceBadge: 'Halliday, Resnick & Walker — Ch. 43',
    content: `[STATEMENT]
(*Adapted from Halliday, Resnick & Walker, Fundamentals of Physics*)
Two deuterons ($^{2}_{1}\\text{H}$, each of charge $+e$ and effective nuclear radius $R_d = 2.0\\text{ fm}$) are fired head-on towards each other with equal kinetic energy $K$ from a large distance so that their surfaces just touch ($r = 2 R_d$) where the strong nuclear force takes over and fuses them.
(a) Derive and calculate the **Coulomb potential barrier height ($U_C$)** in $\\text{keV}$ that the two deuterons must overcome.
(b) Estimate the **absolute temperature ($T$)** of a deuterium plasma required for the average thermal kinetic energy $\\frac{3}{2} k_B T$ of each deuteron to equal $K = \\frac{1}{2} U_C$ (take Boltzmann's constant $k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$). Explain how fusion occurs in stars at temperatures $T \\sim 1.5 \\times 10^7\\text{ K}$ much lower than this classical threshold.
[/STATEMENT]

[DERIVATION]
**Part (a): Calculation of the Coulomb Potential Barrier ($U_C$)**
When the two spherical deuteron nuclei (each of radius $R_d = 2.0\\text{ fm} = 2.0 \\times 10^{-15}\\text{ m}$ and charge $+e = 1.60 \\times 10^{-19}\\text{ C}$) just touch each other, the distance between their centers is:
$$d = 2 R_d = 4.0\\text{ fm} = 4.0 \\times 10^{-15}\\text{ m}$$
At this instant of contact, both deuterons come momentarily to rest ($K_f = 0$) and their initial kinetic energy $2K$ is completely converted into electrostatic potential energy $U_C$ (the **Coulomb barrier**):
$$U_C = \\frac{1}{4\\pi\\varepsilon_0} \\frac{e^2}{2 R_d} \\quad \\text{--- (Equation 1)}$$
Substituting $\\frac{1}{4\\pi\\varepsilon_0} = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$, $e = 1.60 \\times 10^{-19}\\text{ C}$, and $2R_d = 4.0 \\times 10^{-15}\\text{ m}$:
$$U_C = \\frac{(9.0 \\times 10^9) \\times (1.60 \\times 10^{-19})^2}{4.0 \\times 10^{-15}} = 5.76 \\times 10^{-14}\\text{ J}$$
Converting into kilo-electron-volts ($1\\text{ keV} = 1.60 \\times 10^{-16}\\text{ J}$):
$$U_C = \\frac{5.76 \\times 10^{-14}\\text{ J}}{1.60 \\times 10^{-16}\\text{ J/keV}} = 360\\text{ keV} = 0.36\\text{ MeV}$$
Since the two identical deuterons approach each other with equal kinetic energy $K$ in the center-of-mass frame, $2K = U_C$, so **each deuteron requires kinetic energy**:
$$K = \\frac{U_C}{2} = 180\\text{ keV} = 2.88 \\times 10^{-14}\\text{ J}$$

---

**Part (b): Classical Ignition Temperature ($T$) vs. Quantum Tunneling**
Equating the average translational thermal kinetic energy $\\frac{3}{2} k_B T$ of a deuteron to $K = 2.88 \\times 10^{-14}\\text{ J}$:
$$\\frac{3}{2} k_B T = K \\implies T = \\frac{2 K}{3 k_B}$$
$$T = \\frac{2 \\times (2.88 \\times 10^{-14}\\text{ J})}{3 \\times (1.38 \\times 10^{-23}\\text{ J K}^{-1})} \\approx 1.39 \\times 10^9\\text{ K} \\approx 1.4 \\times 10^9\\text{ K}$$

**Why Fusion Occurs in the Sun at Only $T \\approx 1.5 \\times 10^7\\text{ K}$:**
1. **Maxwell–Boltzmann High-Energy Tail:** A small fraction of nuclei in the high-energy tail of the Maxwell–Boltzmann distribution have kinetic energies much larger than the mean $\\frac{3}{2} k_B T$.
2. **Quantum-Mechanical Barrier Penetration (Gamow Tunneling):** Because of their de Broglie wave nature, protons and deuterons do not need to climb all the way over the top of the $360\\text{ keV}$ Coulomb barrier—they can **quantum-mechanically tunnel through the barrier** at much lower energies!
[/DERIVATION]

[RESULT]
$$U_C = \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{2R_d} = 360\\text{ keV} \\; (K = 180\\text{ keV per deuteron}), \\qquad T = \\frac{2K}{3k_B} \\approx 1.4 \\times 10^9\\text{ K}$$
[/RESULT]

[TIP]
**Why Heavy Nuclei Cannot Undergo Thermonuclear Fusion:** For two nuclei of atomic numbers $Z_1$ and $Z_2$, the Coulomb barrier scales as $U_C \\propto \\frac{Z_1 Z_2}{A_1^{1/3} + A_2^{1/3}}$. Thus, only the lightest elements with $Z = 1, 2$ (Hydrogen and Helium isotopes) have a sufficiently low Coulomb barrier for thermonuclear fusion!
[/TIP]`,
  },

  {
    id: 'xii-13-comp-2',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'competitive',
    title: 'Serway & Jewett: Nuclear Reactor Output Power, Efficiency & Daily $^{235}_{92}\\text{U}$ Fuel Consumption Rate',
    sourceBadge: 'Serway & Jewett — Ch. 45',
    content: `[STATEMENT]
(*Adapted from Serway & Jewett, Physics for Scientists and Engineers*)
A nuclear power reactor generates an electrical power output of $P_{\\text{elec}} = 300\\text{ MW}$ with an overall thermal-to-electrical conversion efficiency of $\\eta = 25\\%$. Each fission of a $^{235}_{92}\\text{U}$ nucleus releases an average usable energy of $Q = 200\\text{ MeV}$.
(a) Derive the general formula for the **number of fissions per second ($R_f$)** and the **mass of $^{235}_{92}\\text{U}$ consumed per day ($\\Delta m_{\\text{day}}$)** in terms of $P_{\\text{elec}}, \\eta, Q,$ molar mass $M_0 = 0.235\\text{ kg mol}^{-1}$, and Avogadro's number $N_A$.
(b) Calculate the numerical value of the daily $^{235}_{92}\\text{U}$ fuel consumption (in $\\text{kg/day}$) for this reactor.
[/STATEMENT]

[DERIVATION]
**Part (a): General Formula for Fission Rate ($R_f$) & Mass Consumption Rate**
1. **Required Thermal Power of the Reactor Core ($P_{\\text{th}}$):**
   Since the electrical efficiency is $\\eta = \\frac{P_{\\text{elec}}}{P_{\\text{th}}}$, the thermal power generated by nuclear fission in the core must be:
   $$P_{\\text{th}} = \\frac{P_{\\text{elec}}}{\\eta} \\quad \\text{--- (Equation 1)}$$

2. **Number of Fissions per Second ($R_f = \\frac{dN}{dt}$):**
   If each fission releases energy $Q$ (in Joules), the number of nuclei fissioning per second is:
   $$R_f = \\frac{P_{\\text{th}}}{Q} = \\frac{P_{\\text{elec}}}{\\eta Q} \\quad \\text{--- (Equation 2)}$$

3. **Mass of $^{235}_{92}\\text{U}$ Consumed in Time $t$ ($\\Delta m$):**
   In time $t$ ($= 86400\\text{ s}$ for $1\\text{ day}$), the total number of nuclei consumed is $N_{\\text{total}} = R_f t$. Since $1\\text{ mole}$ ($N_A$ nuclei) has molar mass $M_0 = 0.235\\text{ kg mol}^{-1}$:
   $$\\Delta m = \\left(\\frac{N_{\\text{total}}}{N_A}\\right) M_0 = \\frac{P_{\\text{elec}} \\cdot t \\cdot M_0}{\\eta \\cdot Q \\cdot N_A} \\quad \\text{--- (Equation 3)}$$

---

**Part (b): Numerical Evaluation for $P_{\\text{elec}} = 300\\text{ MW}$ at $\\eta = 0.25$**
1. **Thermal Power ($P_{\\text{th}}$):**
   $$P_{\\text{th}} = \\frac{300 \\times 10^6\\text{ W}}{0.25} = 1.20 \\times 10^9\\text{ W} = 1200\\text{ MW (thermal)}$$
2. **Energy per Fission in Joules ($Q$):**
   $$Q = 200\\text{ MeV} = 200 \\times 1.60 \\times 10^{-13}\\text{ J} = 3.20 \\times 10^{-11}\\text{ J}$$
3. **Fission Rate ($R_f$):**
   $$R_f = \\frac{1.20 \\times 10^9\\text{ J s}^{-1}}{3.20 \\times 10^{-11}\\text{ J}} = 3.75 \\times 10^{19}\\text{ fissions s}^{-1}$$
4. **Total Thermal Energy Generated in $1\\text{ Day}$ ($t = 86400\\text{ s}$):**
   $$E_{\\text{day}} = P_{\\text{th}} \\times t = (1.20 \\times 10^9\\text{ W}) \\times (86400\\text{ s}) = 1.0368 \\times 10^{14}\\text{ J}$$
5. **Mass of $^{235}_{92}\\text{U}$ Consumed per Day ($\\Delta m_{\\text{day}}$):**
   Since we proved in Example 13.4 that $1\\text{ kg}$ of $^{235}\\text{U}$ releases $8.20 \\times 10^{13}\\text{ J}$:
   $$\\Delta m_{\\text{day}} = \\frac{1.0368 \\times 10^{14}\\text{ J}}{8.20 \\times 10^{13}\\text{ J/kg}} \\approx 1.264\\text{ kg/day}$$
[/DERIVATION]

[RESULT]
$$R_f = \\frac{P_{\\text{elec}}}{\\eta Q} = 3.75 \\times 10^{19}\\text{ fissions s}^{-1}, \\qquad \\Delta m_{\\text{day}} = \\frac{P_{\\text{elec}} t M_0}{\\eta Q N_A} = 1.26\\text{ kg/day}$$
[/RESULT]

[TIP]
**Universal Reactor Benchmark to Memorise:** A thermal fission power of **$1000\\text{ MW}$ ($1\\text{ GW}$ thermal)** consumes almost **exactly $1.05\\text{ kg}$ of $^{235}\\text{U}$ per day**! Thus, for any reactor, simply find $P_{\\text{th}}(\\text{in GW}) = \\frac{P_{\\text{elec}}(\\text{in GW})}{\\eta}$ and multiply by $1.05\\text{ kg/day}$ ($1.20 \\times 1.054 = 1.264\\text{ kg/day}$).
[/TIP]`,
  },
];
