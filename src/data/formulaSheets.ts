import { ChapterFormulaSheet, PhysicsEntry, UnitWeightageGroup } from './types';

/* ==========================================================================
   1. OFFICIAL CBSE CLASS XII 70-MARK THEORY UNIT WEIGHTAGE
   ========================================================================== */
export const CBSE_CLASS12_UNIT_WEIGHTAGE: UnitWeightageGroup[] = [
  {
    unitCode: 'Unit I & II',
    unitTitle: 'Electrostatics & Current Electricity',
    marksLabel: '16 Marks',
    chapters: [1, 2, 3],
  },
  {
    unitCode: 'Unit III & IV',
    unitTitle: 'Magnetism, EMI & Alternating Current',
    marksLabel: '17 Marks',
    chapters: [4, 5, 6, 7],
  },
  {
    unitCode: 'Unit V & VI',
    unitTitle: 'EM Waves & Optics (Ray + Wave)',
    marksLabel: '18 Marks',
    chapters: [8, 9, 10],
  },
  {
    unitCode: 'Unit VII & VIII',
    unitTitle: 'Dual Nature, Atoms & Nuclei',
    marksLabel: '12 Marks',
    chapters: [11, 12, 13],
  },
  {
    unitCode: 'Unit IX',
    unitTitle: 'Semiconductor Electronics',
    marksLabel: '7 Marks',
    chapters: [14],
  },
];

export const CBSE_CLASS11_UNIT_WEIGHTAGE: UnitWeightageGroup[] = [
  {
    unitCode: 'Unit I–III',
    unitTitle: 'Kinematics & Laws of Motion',
    marksLabel: '23 Marks',
    chapters: [1, 2, 3, 4],
  },
  {
    unitCode: 'Unit IV–VI',
    unitTitle: 'Work, Rotational Motion & Gravitation',
    marksLabel: '17 Marks',
    chapters: [5, 6, 7],
  },
  {
    unitCode: 'Unit VII–IX',
    unitTitle: 'Bulk Matter, Thermodynamics & KTG',
    marksLabel: '20 Marks',
    chapters: [8, 9, 10, 11, 12],
  },
  {
    unitCode: 'Unit X',
    unitTitle: 'Oscillations & Waves',
    marksLabel: '10 Marks',
    chapters: [13, 14],
  },
];

/* ==========================================================================
   2. HIGH-YIELD CBSE PYQ FREQUENCY & MARKS TAG REGISTRY
   ========================================================================== */
export const CBSE_PYQ_TAG_MAP: Record<string, string> = {
  // Chapter 1
  'xii-1-der-1': 'CBSE 3M • Repeated 4× (2023, 2020, 2018)',
  'xii-1-der-2': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-1-der-3': 'CBSE 5M • Repeated 5× (2024, 2022, 2019)',
  'xii-1-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-1-der-5': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-1-der-6': 'CBSE 5M • Repeated 6× (2024, 2021, 2019)',
  'xii-1-der-7': 'CBSE 5M • Repeated 5× (2023, 2022, 2020)',
  // Chapter 2
  'xii-2-der-1': 'CBSE 3M • Repeated 4× (2023, 2021, 2019)',
  'xii-2-der-2': 'CBSE 5M • Repeated 5× (2024, 2023, 2020)',
  'xii-2-der-3': 'CBSE 3M • High-Yield (2024, 2022, 2020)',
  'xii-2-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2019)',
  'xii-2-der-5': 'CBSE 5M • Repeated 6× (2024, 2022, 2020)',
  'xii-2-der-6': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-2-der-7': 'CBSE 3M • Repeated 4× (2023, 2021, 2018)',
  // Chapter 3
  'xii-3-der-1': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-3-der-2': 'CBSE 3M • High-Yield (2024, 2022, 2019)',
  'xii-3-der-3': 'CBSE 5M • Repeated 5× (2024, 2023, 2020)',
  'xii-3-der-4': 'CBSE 5M • Repeated 6× (2024, 2023, 2022)',
  // Chapter 4
  'xii-4-der-1': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-4-der-2': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-4-der-3': 'CBSE 3M • High-Yield (2023, 2021, 2019)',
  'xii-4-der-4': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-4-der-5': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-4-der-6': 'CBSE 5M • Repeated 5× (2024, 2022, 2020)',
  // Chapter 5
  'xii-5-der-1': 'CBSE 3M • Repeated 4× (2024, 2022, 2019)',
  'xii-5-der-2': 'CBSE 3M • High-Yield (2023, 2021, 2018)',
  'xii-5-der-3': 'CBSE 3M • Repeated 4× (2024, 2023, 2020)',
  'xii-5-der-4': 'CBSE 2M • High-Yield Board Concept',
  'xii-5-der-5': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  // Chapter 6
  'xii-6-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-6-der-2': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-6-der-3': 'CBSE 3M • High-Yield (2023, 2021, 2019)',
  'xii-6-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-6-der-5': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-6-der-6': 'CBSE 2M • High-Yield Board Concept',
  'xii-6-der-7': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  // Chapter 7
  'xii-7-der-1': 'CBSE 3M • Repeated 4× (2023, 2021, 2018)',
  'xii-7-der-2': 'CBSE 2M • High-Yield Phasor Proof',
  'xii-7-der-3': 'CBSE 3M • Repeated 4× (2024, 2022, 2020)',
  'xii-7-der-4': 'CBSE 3M • Repeated 4× (2024, 2023, 2019)',
  'xii-7-der-5': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-7-der-6': 'CBSE 3M • Repeated 5× (2024, 2022, 2020)',
  'xii-7-der-7': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-7-der-8': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  // Chapter 8
  'xii-8-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-8-der-2': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-8-der-3': 'CBSE 2M • Repeated 5× (2024, 2022, 2020)',
  'xii-8-der-4': 'CBSE 2M • High-Yield Wave Energy',
  'xii-8-der-5': 'CBSE 3M • Repeated 7× (2024, 2023, 2022)',
  // Chapter 9
  'xii-9-der-1': 'CBSE 3M • Repeated 4× (2024, 2022, 2019)',
  'xii-9-der-2': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-9-der-3': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-9-der-4': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-9-der-5': 'CBSE 3M • Repeated 4× (2023, 2021, 2019)',
  'xii-9-der-6': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-9-der-7': 'CBSE 3M • High-Yield Magnifier',
  'xii-9-der-8': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-9-der-9': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  // Chapter 10
  'xii-10-der-1': 'CBSE 2M • Repeated 4× (2024, 2022, 2020)',
  'xii-10-der-2': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-10-der-3': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-10-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-10-der-5': 'CBSE 5M • Repeated 6× (2024, 2023, 2022)',
  'xii-10-der-6': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-10-der-7': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  // Chapter 11
  'xii-11-der-1': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-11-der-2': 'CBSE 2M • Repeated 5× (2024, 2023, 2020)',
  'xii-11-der-3': 'CBSE 3M • Repeated 7× (2024, 2023, 2022)',
  'xii-11-der-4': 'CBSE 2M • High-Yield Photon Concept',
  'xii-11-der-5': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  // Chapter 12
  'xii-12-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-12-der-2': 'CBSE 2M • High-Yield Trajectory',
  'xii-12-der-3': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-12-der-4': 'CBSE 5M • Repeated 6× (2024, 2023, 2022)',
  'xii-12-der-5': 'CBSE 3M • Repeated 6× (2024, 2023, 2020)',
  'xii-12-der-6': 'CBSE 2M • Repeated 4× (2024, 2022, 2019)',
  // Chapter 13
  'xii-13-der-1': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-13-der-2': 'CBSE 2M • Repeated 4× (2023, 2021, 2019)',
  'xii-13-der-3': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-13-der-4': 'CBSE 3M • Repeated 7× (2024, 2023, 2022)',
  'xii-13-der-5': 'CBSE 3M • Repeated 5× (2024, 2022, 2020)',
  // Chapter 14
  'xii-14-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-14-der-2': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-14-der-3': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-14-der-4': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-14-der-5': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-14-der-6': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
};

export function getEntryPyqTag(entry: Partial<PhysicsEntry>): string {
  if (entry.pyqTag && entry.pyqTag.trim().length > 0) {
    return entry.pyqTag.trim();
  }
  if (entry.id && CBSE_PYQ_TAG_MAP[entry.id]) {
    return CBSE_PYQ_TAG_MAP[entry.id];
  }
  const title = (entry.title || '').toLowerCase();
  if (entry.category === 'derivations') {
    if (
      title.includes('gauss') ||
      title.includes('dipole') ||
      title.includes('capacitor') ||
      title.includes('kirchhoff') ||
      title.includes('wheatstone') ||
      title.includes('biot') ||
      title.includes('galvanometer') ||
      title.includes('parallel') ||
      title.includes('generator') ||
      title.includes('lcr') ||
      title.includes('transformer') ||
      title.includes('lens maker') ||
      title.includes('microscope') ||
      title.includes('telescope') ||
      title.includes('prism') ||
      title.includes('ydse') ||
      title.includes('diffraction') ||
      title.includes('huygens') ||
      title.includes('bohr') ||
      title.includes('binding energy') ||
      title.includes('rectifier')
    ) {
      return 'CBSE 5M • Repeated 5× (2024, 2023, 2020)';
    }
    return 'CBSE 3M • High-Yield (2024, 2023, 2021)';
  }
  if (entry.category === 'examples') {
    return 'CBSE 3M • NCERT Solved Numerical (Board Select)';
  }
  if (entry.category === 'exercises') {
    return 'CBSE 3M • NCERT Exercise (Repeated in Boards)';
  }
  if (entry.category === 'competitive') {
    return 'CBSE Case-Study / JEE & NEET Edge';
  }
  return 'CBSE Board / NCERT Select';
}

/* ==========================================================================
   LOCAL PUBLICATION-GRADE SVG GRAPH BUILDERS (VIEWBOX 600x340, ZERO CLIPPING)
   ========================================================================== */
const FONT_SANS = 'Inter, system-ui, sans-serif';

function wrapPlotSvg(uid: string, body: string): string {
  const mk = (suffix: string, color: string) =>
    `<marker id="${uid}-${suffix}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${color}"/></marker>`;
  const grad = (suffix: string, color: string) =>
    `<linearGradient id="${uid}-grad-${suffix}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.14"/><stop offset="100%" stop-color="${color}" stop-opacity="0.01"/></linearGradient>`;

  return `<svg viewBox="0 0 600 340" class="w-full h-auto max-w-[600px] mx-auto block select-none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${mk('axis', '#1e293b')}
    ${mk('blue', '#2563eb')}
    ${mk('emerald', '#059669')}
    ${mk('rose', '#e11d48')}
    ${mk('amber', '#d97706')}
    ${mk('violet', '#7c3aed')}
    ${mk('cyan', '#0891b2')}
    ${grad('blue', '#2563eb')}
    ${grad('emerald', '#059669')}
    ${grad('rose', '#e11d48')}
    ${grad('amber', '#d97706')}
    ${grad('violet', '#7c3aed')}
    ${grad('cyan', '#0891b2')}
  </defs>
  <rect width="600" height="340" rx="12" fill="#ffffff"/>
  ${body}
</svg>`;
}

function plotGrid(x0: number, yTop: number, x1: number, yBot: number, cols = 6, rows = 5): string {
  const lines: string[] = [];
  for (let i = 1; i <= cols; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / (cols + 1));
    lines.push(`<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>`);
  }
  for (let j = 1; j <= rows; j++) {
    const y = Math.round(yTop + ((yBot - yTop) * j) / (rows + 1));
    lines.push(`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>`);
  }
  return lines.join('');
}

function plotAxes(
  uid: string,
  x0: number,
  yTop: number,
  x1: number,
  yBot: number,
  xLabel: string,
  yLabel: string,
  originLabel = 'O'
): string {
  const midX = Math.round((x0 + x1) / 2);
  return `
    <line x1="${x0}" y1="${yBot}" x2="${x1}" y2="${yBot}" stroke="#1e293b" stroke-width="2" marker-end="url(#${uid}-axis)"/>
    <line x1="${x0}" y1="${yBot}" x2="${x0}" y2="${yTop}" stroke="#1e293b" stroke-width="2" marker-end="url(#${uid}-axis)"/>
    ${originLabel ? `<circle cx="${x0}" cy="${yBot}" r="3.2" fill="#1e293b"/><text x="${x0 - 12}" y="${yBot + 15}" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#475569">${originLabel}</text>` : ''}
    <text x="${midX}" y="${Math.min(316, yBot + 40)}" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">${xLabel}</text>
    <text x="${x0}" y="${Math.max(36, yTop - 12)}" text-anchor="start" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">${yLabel}</text>
  `;
}

function plotPill(
  x: number,
  y: number,
  label: string,
  opts: {
    color?: string;
    bg?: string;
    border?: string;
    anchor?: 'start' | 'middle' | 'end';
    fontSize?: number;
    w?: number;
    h?: number;
  } = {}
): string {
  const color = opts.color || '#1e293b';
  const bg = opts.bg || '#ffffff';
  const border = opts.border || '#cbd5e1';
  const anchor = opts.anchor || 'middle';
  const fs = opts.fontSize || 11.5;
  const plainLen = label.replace(/<[^>]+>/g, '').length;
  const w = opts.w || Math.round(plainLen * (fs * 0.56) + 18);
  const h = opts.h || 22;
  const rx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const tx = anchor === 'middle' ? x : anchor === 'end' ? x - 9 : x + 9;
  const ry = y - h / 2;
  return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${w}" height="${h}" rx="5" fill="${bg}" fill-opacity="0.96" stroke="${border}" stroke-width="1"/><text x="${tx.toFixed(1)}" y="${(y + fs * 0.35).toFixed(1)}" text-anchor="${anchor}" font-family="${FONT_SANS}" font-size="${fs}" font-weight="600" fill="${color}">${label}</text>`;
}

function plotDot(x: number, y: number, color: string, r = 4.5): string {
  return `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="${color}" fill-opacity="0.18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.5"/>`;
}

/* ==========================================================================
   3. COMPLETE 14-CHAPTER QUICK FORMULA & MANDATORY BOARD GRAPH SHEETS
   ========================================================================== */
export const CLASS12_FORMULA_SHEETS: Record<number, ChapterFormulaSheet> = {
  1: {
    classLevel: 'XII',
    chapterNum: 1,
    chapterTitle: 'Electric Charges and Fields',
    unitLabel: 'Unit I: Electrostatics (Ch 1–2)',
    unitWeightage: '16 Marks (with Ch 2 & 3)',
    formulas: [
      {
        quantity: 'Quantisation of Charge',
        formula: '$q = \\pm ne \\quad (e = 1.6 \\times 10^{-19}\\text{ C})$',
        siUnit: '$\\text{C}$ (Coulomb)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^1\\text{A}^1]$',
      },
      {
        quantity: "Coulomb's Law (Electrostatic Force)",
        formula: '$\\vec{F} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{r}$',
        siUnit: '$\\text{N}$ (Newton)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Permittivity of Free Space ($\\varepsilon_0$)',
        formula: '$\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
        siUnit: '$\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$',
        dimensions: '$[\\text{M}^{-1}\\text{L}^{-3}\\text{T}^4\\text{A}^2]$',
      },
      {
        quantity: 'Electric Field Intensity ($\\vec{E}$)',
        formula: '$\\vec{E} = \\frac{\\vec{F}}{q_0} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\hat{r}$',
        siUnit: '$\\text{N C}^{-1}$ or $\\text{V m}^{-1}$',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Electric Dipole Moment ($\\vec{p}$) & Short-Dipole Fields',
        formula: '$\\vec{p} = q(2\\vec{a}); \\quad E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}, \\quad E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}$',
        siUnit: '$\\text{C m}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^1\\text{A}^1]$',
      },
      {
        quantity: 'Torque on Dipole in Uniform Field',
        formula: '$\\vec{\\tau} = \\vec{p} \\times \\vec{E} \\implies \\tau = pE\\sin\\theta$',
        siUnit: '$\\text{N m}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: "Electric Flux ($\\Phi_E$) & Gauss's Law",
        formula: '$\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{S} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0}$',
        siUnit: '$\\text{N m}^2\\text{C}^{-1}$ or $\\text{V m}$',
        dimensions: '$[\\text{M}^1\\text{L}^3\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Field of Infinite Line, Sheet & Spherical Shell',
        formula: '$E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}; \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}; \\quad E_{\\text{shell}}(r<R)=0$',
        siUnit: '$\\text{N C}^{-1}$',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-3}\\text{A}^{-1}]$',
      },
    ],
    graphs: [
      {
        id: 'ch1-g1',
        title: 'Electric Field E vs Distance r for a Uniformly Charged Spherical Shell',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2020, 2018',
        keyTakeaway: 'Inside the shell (r < R), E = 0 because no charge is enclosed by the Gaussian surface. At the surface (r = R), E is maximum: E_max = σ/ε₀ = q/(4πε₀R²). Outside (r > R), E falls off as 1/r².',
        svgOrTikz: wrapPlotSvg(
          'ch1-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 224 78 C 254 146, 298 196, 356 218 S 446 239, 508 245 L 508 264 L 224 264 Z" fill="url(#ch1-g1-grad-blue)"/>
          <line x1="92" y1="78" x2="224" y2="78" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="224" y1="78" x2="224" y2="264" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/>
          <line x1="92" y1="218" x2="356" y2="218" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="356" y1="218" x2="356" y2="264" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="264" x2="224" y2="264" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>
          <path d="M 224 78 C 254 146, 298 196, 356 218 S 446 239, 508 245" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <circle cx="224" cy="264" r="4.2" fill="#ffffff" stroke="#e11d48" stroke-width="2.2"/>
          ${plotDot(224, 78, '#2563eb')}
          ${plotDot(356, 218, '#2563eb', 3.8)}
          ${plotPill(158, 224, 'E = 0  (r &lt; R, q<tspan baseline-shift="sub" font-size="8.5">enc</tspan> = 0)', { anchor: 'middle', color: '#be123c', border: '#fda4af', w: 122 })}
          ${plotPill(240, 76, 'E<tspan baseline-shift="sub" font-size="9">max</tspan> = σ/ε₀ = kq/R<tspan baseline-shift="super" font-size="9">2</tspan>', { anchor: 'start', color: '#1d4ed8', border: '#93c5fd', w: 152 })}
          ${plotPill(368, 168, 'E ∝ 1/r<tspan baseline-shift="super" font-size="9">2</tspan>  (r &gt; R)', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 120 })}
          <text x="84" y="82" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">E<tspan baseline-shift="sub" font-size="8.5">max</tspan></text>
          <text x="84" y="222" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">E<tspan baseline-shift="sub" font-size="8.5">max</tspan>/4</text>
          <text x="224" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">R</text>
          <text x="356" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">2R</text>
          <text x="488" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">3R</text>
          ${plotAxes('ch1-g1', 92, 54, 528, 264, 'Distance r from Center', 'Electric Field E(r)', 'O')}
          `
        ),
      },
      {
        id: 'ch1-g2',
        title: 'Comparison of E vs r for Point Charge (1/r²) vs Electric Dipole (1/r³)',
        examFrequency: 'CBSE 1M/2M • Asked in 2023, 2021',
        keyTakeaway: 'The electric field of a dipole (E ∝ 1/r³) decays much steeper with distance r than the field of an isolated point charge (E ∝ 1/r²).',
        svgOrTikz: wrapPlotSvg(
          'ch1-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 124 72 C 164 134, 240 198, 508 242 L 508 264 L 124 264 Z" fill="url(#ch1-g2-grad-blue)"/>
          <path d="M 124 72 C 164 134, 240 198, 508 242" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <path d="M 114 68 C 142 164, 198 232, 508 258" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="7 4" stroke-linecap="round"/>
          ${plotDot(246, 174, '#2563eb')}
          ${plotDot(208, 212, '#e11d48')}
          ${plotPill(264, 142, 'Point Charge: E ∝ 1/r<tspan baseline-shift="super" font-size="9">2</tspan> (Monopole)', { anchor: 'start', color: '#1d4ed8', border: '#93c5fd', w: 204 })}
          ${plotPill(224, 226, 'Electric Dipole: E ∝ 1/r<tspan baseline-shift="super" font-size="9">3</tspan> (Steeper decay)', { anchor: 'start', color: '#be123c', border: '#fda4af', w: 224 })}
          ${plotPill(518, 72, 'r ≫ 2a: Dipole falls much faster', { anchor: 'end', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 202 })}
          ${plotAxes('ch1-g2', 92, 54, 528, 264, 'Distance r', 'Electric Field E', 'O')}
          `
        ),
      },
    ],
  },

  2: {
    classLevel: 'XII',
    chapterNum: 2,
    chapterTitle: 'Electrostatic Potential and Capacitance',
    unitLabel: 'Unit I: Electrostatics (Ch 1–2)',
    unitWeightage: '16 Marks (with Ch 1 & 3)',
    formulas: [
      {
        quantity: 'Electrostatic Potential ($V$)',
        formula: '$V = \\frac{W_{\\text{ext}}}{q_0} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$',
        siUnit: '$\\text{V}$ (Volt = $\\text{J C}^{-1}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Potential due to an Electric Dipole',
        formula: '$V(r,\\theta) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}\\cdot\\hat{r}}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$',
        siUnit: '$\\text{V}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Potential Gradient & Electric Field Relation',
        formula: '$E_r = -\\frac{dV}{dr} \\implies \\vec{E} = -\\nabla V$',
        siUnit: '$\\text{V m}^{-1}$',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Electrostatic Potential Energy of System & Dipole',
        formula: '$U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}}; \\quad U_{\\text{dipole}} = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$',
        siUnit: '$\\text{J}$ (Joule) or $\\text{eV}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Capacitance ($C$) & Parallel Plate Capacitor',
        formula: '$C = \\frac{Q}{V}; \\quad C_0 = \\frac{\\varepsilon_0 A}{d}; \\quad C_K = \\frac{K\\varepsilon_0 A}{d} = KC_0$',
        siUnit: '$\\text{F}$ (Farad = $\\text{C V}^{-1}$)',
        dimensions: '$[\\text{M}^{-1}\\text{L}^{-2}\\text{T}^4\\text{A}^2]$',
      },
      {
        quantity: 'Partially Filled Dielectric Slab ($t < d$)',
        formula: '$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}$',
        siUnit: '$\\text{F}$',
        dimensions: '$[\\text{M}^{-1}\\text{L}^{-2}\\text{T}^4\\text{A}^2]$',
      },
      {
        quantity: 'Series & Parallel Combination of Capacitors',
        formula: '$\\frac{1}{C_s} = \\sum \\frac{1}{C_i}; \\quad C_p = \\sum C_i$',
        siUnit: '$\\text{F}$',
        dimensions: '$[\\text{M}^{-1}\\text{L}^{-2}\\text{T}^4\\text{A}^2]$',
      },
      {
        quantity: 'Energy Stored ($U$) & Energy Density ($u_E$)',
        formula: '$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV; \\quad u_E = \\frac{1}{2}\\varepsilon_0 E^2$',
        siUnit: '$U:\\text{ J}; \\quad u_E:\\text{ J m}^{-3}$',
        dimensions: '$u_E: [\\text{M}^1\\text{L}^{-1}\\text{T}^{-2}\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch2-g1',
        title: 'Potential V(r) vs Distance r for a Uniformly Charged Spherical Shell',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2021',
        keyTakeaway: 'Because E = -dV/dr = 0 inside the shell (r ≤ R), the potential V remains constant throughout the interior and equals the surface value V₀ = q/(4πε₀R). Outside (r > R), V ∝ 1/r.',
        svgOrTikz: wrapPlotSvg(
          'ch2-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 92 88 L 224 88 C 266 132, 316 160, 356 176 S 446 198, 508 208 L 508 264 L 92 264 Z" fill="url(#ch2-g1-grad-blue)"/>
          <line x1="224" y1="88" x2="224" y2="264" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/>
          <line x1="92" y1="176" x2="356" y2="176" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="356" y1="176" x2="356" y2="264" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="88" x2="224" y2="88" stroke="#059669" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M 224 88 C 266 132, 316 160, 356 176 S 446 198, 508 208" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(224, 88, '#059669')}
          ${plotDot(356, 176, '#2563eb', 3.8)}
          ${plotPill(158, 66, 'V = V<tspan baseline-shift="sub" font-size="9">0</tspan> = const  (E = 0)', { anchor: 'middle', color: '#047857', border: '#6ee7b7', w: 146 })}
          ${plotPill(242, 86, 'Continuous at r = R', { anchor: 'start', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 124 })}
          ${plotPill(370, 146, 'V ∝ 1/r  (r &gt; R)', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 112 })}
          <text x="84" y="92" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">V<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="180" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">V<tspan baseline-shift="sub" font-size="8.5">0</tspan>/2</text>
          <text x="224" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">R</text>
          <text x="356" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">2R</text>
          <text x="488" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">3R</text>
          ${plotAxes('ch2-g1', 92, 54, 528, 264, 'Distance r from Center', 'Electric Potential V(r)', 'O')}
          `
        ),
      },
      {
        id: 'ch2-g2',
        title: 'Energy Stored U and Charge Q vs Dielectric Insertion (Battery Disconnected vs Connected)',
        examFrequency: 'CBSE 2M/3M • Asked in 2024, 2022, 2019',
        keyTakeaway: 'When a dielectric (K) is inserted: (i) Battery Disconnected → Q stays constant, V drops by 1/K, U drops to U₀/K; (ii) Battery Connected → V stays constant, Q increases to KQ₀, U increases to KU₀.',
        svgOrTikz: wrapPlotSvg(
          'ch2-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <line x1="132" y1="66" x2="132" y2="264" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="198" x2="132" y2="198" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="132" x2="296" y2="132" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="296" y1="132" x2="296" y2="264" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="66" x2="460" y2="66" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="460" y1="66" x2="460" y2="264" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="132" y1="198" x2="460" y2="66" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 132 198 C 194 218, 250 227, 296 231 S 392 239, 460 242" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(132, 198, '#1e293b')}
          ${plotDot(296, 132, '#2563eb', 3.8)}
          ${plotDot(460, 66, '#2563eb')}
          ${plotDot(460, 242, '#e11d48')}
          ${plotPill(148, 86, 'V const (Battery Connected): U = K·U<tspan baseline-shift="sub" font-size="9">0</tspan>', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 224 })}
          ${plotPill(306, 206, 'Q const (Disconnected): U = U<tspan baseline-shift="sub" font-size="9">0</tspan>/K', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 204 })}
          <text x="84" y="202" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">U<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="136" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">2U<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="84" y="70" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">3U<tspan baseline-shift="sub" font-size="8.5">0</tspan></text>
          <text x="132" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">K = 1</text>
          <text x="296" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">K = 2</text>
          <text x="460" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">K = 3</text>
          ${plotAxes('ch2-g2', 92, 54, 528, 264, 'Dielectric Constant K (≥ 1)', 'Stored Energy U', 'O')}
          `
        ),
      },
    ],
  },

  3: {
    classLevel: 'XII',
    chapterNum: 3,
    chapterTitle: 'Current Electricity',
    unitLabel: 'Unit II: Current Electricity (Ch 3)',
    unitWeightage: '16 Marks (with Ch 1 & 2)',
    formulas: [
      {
        quantity: 'Electric Current ($I$) & Current Density ($\\vec{J}$)',
        formula: '$I = \\frac{q}{t} = neAv_d; \\quad \\vec{J} = \\frac{I}{A}\\hat{n} = \\sigma\\vec{E}$',
        siUnit: '$I:\\text{ A}; \\quad J:\\text{ A m}^{-2}$',
        dimensions: '$J: [\\text{M}^0\\text{L}^{-2}\\text{T}^0\\text{A}^1]$',
      },
      {
        quantity: 'Drift Velocity ($\\vec{v}_d$) & Mobility ($\\mu$)',
        formula: '$\\vec{v}_d = -\\frac{e\\vec{E}}{m}\\tau; \\quad \\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$',
        siUnit: '$v_d:\\text{ m s}^{-1}; \\quad \\mu:\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$',
        dimensions: '$\\mu: [\\text{M}^{-1}\\text{L}^0\\text{T}^2\\text{A}^1]$',
      },
      {
        quantity: 'Electrical Resistance ($R$) & Resistivity ($\\rho$)',
        formula: '$R = \\rho\\frac{l}{A}; \\quad \\rho = \\frac{m}{ne^2\\tau} = \\frac{1}{\\sigma}$',
        siUnit: '$R:\\,\\Omega; \\quad \\rho:\\,\\Omega\\text{ m}$',
        dimensions: '$R: [\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Temperature Dependence of Resistivity',
        formula: '$\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]$',
        siUnit: '$\\alpha:\\text{ K}^{-1}$ or $^\\circ\\text{C}^{-1}$',
        dimensions: '$\\alpha: [\\text{M}^0\\text{L}^0\\text{T}^0\\text{K}^{-1}]$',
      },
      {
        quantity: 'Terminal Voltage, EMF ($\\varepsilon$) & Internal Resistance ($r$)',
        formula: '$V = \\varepsilon - Ir \\text{ (discharging)}; \\quad V = \\varepsilon + Ir \\text{ (charging)}$',
        siUnit: '$\\text{V}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Cells in Series & Parallel Combination',
        formula: '$\\varepsilon_{\\text{eq}} = \\varepsilon_1 + \\varepsilon_2, \\; r_{\\text{eq}} = r_1 + r_2 \\text{ (series)}; \\quad \\frac{\\varepsilon_{\\text{eq}}}{r_{\\text{eq}}} = \\frac{\\varepsilon_1}{r_1} + \\frac{\\varepsilon_2}{r_2} \\text{ (parallel)}$',
        siUnit: '$\\text{V},\\,\\Omega$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: "Kirchhoff's Rules & Balanced Wheatstone Bridge",
        formula: '$\\sum I = 0 \\text{ (KCL)}; \\quad \\sum \\Delta V = 0 \\text{ (KVL)}; \\quad \\frac{P}{Q} = \\frac{R}{S} \\text{ (at } I_g = 0\\text{)}$',
        siUnit: 'Dimensionless ratio',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Electric Power ($P$) & Joule Heating ($H$)',
        formula: '$P = VI = I^2R = \\frac{V^2}{R}; \\quad H = I^2Rt$',
        siUnit: '$P:\\text{ W}; \\quad H:\\text{ J}$',
        dimensions: '$P: [\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch3-g1',
        title: 'Resistivity ρ vs Temperature T for Copper (Metal), Nichrome (Alloy) & Semiconductor',
        examFrequency: 'CBSE 2M/3M • Asked in 2024, 2023, 2022, 2020',
        keyTakeaway: 'Copper (metal) shows non-linear upward rise (τ decreases with T); Nichrome (alloy) has large residual resistivity ρ₀ and weak linear rise; Semiconductors show exponential drop in ρ as carrier density n(T) increases rapidly.',
        svgOrTikz: wrapPlotSvg(
          'ch3-g1',
          `
          ${plotPill(122, 24, '(a) Copper (Metal)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 126 })}
          ${plotPill(306, 24, '(b) Nichrome (Alloy)', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 136 })}
          ${plotPill(490, 24, '(c) Semiconductor', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 130 })}
          <line x1="212" y1="22" x2="212" y2="314" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5 5"/>
          <line x1="396" y1="22" x2="396" y2="314" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5 5"/>

          ${plotGrid(52, 68, 192, 258, 3, 4)}
          <path d="M 52 254 C 92 251, 134 218, 178 90 L 178 258 L 52 258 Z" fill="url(#ch3-g1-grad-blue)"/>
          <path d="M 52 254 C 92 251, 134 218, 178 90" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          ${plotPill(114, 108, 'α > 0 (τ ↓)', { anchor: 'middle', color: '#1d4ed8', border: '#93c5fd', w: 86, fontSize: 10.5 })}
          <line x1="52" y1="258" x2="192" y2="258" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch3-g1-axis)"/>
          <line x1="52" y1="258" x2="52" y2="68" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch3-g1-axis)"/>
          <circle cx="52" cy="258" r="2.8" fill="#1e293b"/>
          <text x="52" y="56" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">ρ</text>
          <text x="122" y="290" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">T (K)</text>

          ${plotGrid(236, 68, 376, 258, 3, 4)}
          <line x1="236" y1="168" x2="366" y2="112" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(236, 168, '#059669', 4)}
          <text x="228" y="172" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#047857">ρ<tspan baseline-shift="sub" font-size="8">0</tspan></text>
          ${plotPill(306, 206, 'High ρ<tspan baseline-shift="sub" font-size="8.5">0</tspan>, weak slope', { anchor: 'middle', color: '#047857', border: '#6ee7b7', w: 124, fontSize: 10.5 })}
          <line x1="236" y1="258" x2="376" y2="258" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch3-g1-axis)"/>
          <line x1="236" y1="258" x2="236" y2="68" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch3-g1-axis)"/>
          <circle cx="236" cy="258" r="2.8" fill="#1e293b"/>
          <text x="236" y="56" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">ρ</text>
          <text x="306" y="290" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">T (K)</text>

          ${plotGrid(420, 68, 560, 258, 3, 4)}
          <path d="M 432 82 C 446 154, 476 218, 550 246 L 550 258 L 432 258 Z" fill="url(#ch3-g1-grad-rose)"/>
          <path d="M 432 82 C 446 154, 476 218, 550 246" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
          ${plotPill(506, 128, 'α < 0 (n ↑ fast)', { anchor: 'middle', color: '#be123c', border: '#fda4af', w: 102, fontSize: 10.5 })}
          <line x1="420" y1="258" x2="560" y2="258" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch3-g1-axis)"/>
          <line x1="420" y1="258" x2="420" y2="68" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch3-g1-axis)"/>
          <circle cx="420" cy="258" r="2.8" fill="#1e293b"/>
          <text x="420" y="56" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">ρ</text>
          <text x="490" y="290" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">T (K)</text>
          `
        ),
      },
      {
        id: 'ch3-g2',
        title: 'Terminal Potential Difference V vs Current I for a Cell (V = ε - Ir)',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2019',
        keyTakeaway: 'Y-intercept (at I = 0) gives EMF ε of the cell; X-intercept (at V = 0) gives maximum short-circuit current I_max = ε/r; negative of the slope (-ΔV/ΔI) equals internal resistance r.',
        svgOrTikz: wrapPlotSvg(
          'ch3-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 92 82 L 420 264 L 92 264 Z" fill="url(#ch3-g2-grad-blue)"/>
          <line x1="180" y1="131" x2="180" y2="197" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="180" y1="197" x2="300" y2="197" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="172" y="168" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">−ΔV</text>
          <text x="240" y="213" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">ΔI</text>
          <line x1="92" y1="82" x2="420" y2="264" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          ${plotDot(92, 82, '#e11d48')}
          ${plotDot(420, 264, '#059669')}
          ${plotPill(112, 74, 'I = 0 ⇒ V = ε (EMF)', { anchor: 'start', color: '#be123c', border: '#fda4af', w: 132 })}
          ${plotPill(288, 128, 'Slope = −r  (Internal Resistance)', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 204 })}
          ${plotPill(518, 72, 'V = ε − I·r', { anchor: 'end', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 96 })}
          <text x="84" y="86" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#be123c">ε</text>
          <text x="420" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">I<tspan baseline-shift="sub" font-size="8.5">max</tspan> = ε/r</text>
          ${plotAxes('ch3-g2', 92, 54, 528, 264, 'Current I (A)', 'Terminal Voltage V (V)', 'O')}
          `
        ),
      },
    ],
  },

  4: {
    classLevel: 'XII',
    chapterNum: 4,
    chapterTitle: 'Moving Charges and Magnetism',
    unitLabel: 'Unit III: Magnetic Effects of Current & Magnetism (Ch 4–5)',
    unitWeightage: '17 Marks (with Ch 5, 6 & 7)',
    formulas: [
      {
        quantity: 'Magnetic Lorentz Force on Moving Charge',
        formula: '$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B}); \\quad F_B = qvB\\sin\\theta$',
        siUnit: '$\\text{N}$ (Newton)',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Radius ($r$) & Time Period ($T$) in Uniform $\\vec{B}$ ($\\theta=90^\\circ$)',
        formula: '$r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}; \\quad T = \\frac{2\\pi m}{qB} \\text{ (independent of } v, r\\text{)}$',
        siUnit: '$r:\\text{ m}; \\quad T:\\text{ s}$',
        dimensions: '$B: [\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Biot-Savart Law ($d\\vec{B}$) & Permeability $\\mu_0$',
        formula: '$d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\hat{r})}{r^2}; \\quad \\mu_0 = 4\\pi\\times 10^{-7}\\text{ T m A}^{-1}$',
        siUnit: '$B:\\text{ T}$ (Tesla)',
        dimensions: '$\\mu_0: [\\text{M}^1\\text{L}^1\\text{T}^{-2}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Magnetic Field on Axis & Center of Circular Loop',
        formula: '$B_{\\text{axis}} = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}; \\quad B_{\\text{center}} = \\frac{\\mu_0 N I}{2R}$',
        siUnit: '$\\text{T}$ (Tesla)',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$',
      },
      {
        quantity: "Ampere's Circuital Law, Straight Wire & Solenoid",
        formula: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}; \\quad B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r}; \\quad B_{\\text{solenoid}} = \\mu_0 n I$',
        siUnit: '$\\text{T}$',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Force Between Parallel Current-Carrying Wires',
        formula: '$f = \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$',
        siUnit: '$\\text{N m}^{-1}$',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Torque on Rectangular Current Loop in Uniform $\\vec{B}$',
        formula: '$\\vec{\\tau} = \\vec{m} \\times \\vec{B} \\implies \\tau = NIAB\\sin\\theta \\quad (\\vec{m} = NIA\\hat{n})$',
        siUnit: '$\\text{N m}$',
        dimensions: '$m: [\\text{M}^0\\text{L}^2\\text{T}^0\\text{A}^1]$',
      },
      {
        quantity: 'Moving Coil Galvanometer (Ammeter & Voltmeter Conversion)',
        formula: '$I_s = \\frac{\\phi}{I} = \\frac{NAB}{k}; \\quad S = \\frac{I_g G}{I - I_g} \\text{ (Shunt)}; \\quad R = \\frac{V}{I_g} - G \\text{ (Series)}$',
        siUnit: '$S, R:\\,\\Omega$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
      },
    ],
    graphs: [
      {
        id: 'ch4-g1',
        title: 'Magnetic Field B vs Distance r for a Thick Cylindrical Wire of Radius a',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2020',
        keyTakeaway: 'Inside the wire (r < a), B increases linearly with r: B = (μ₀Ir)/(2πa²). At the surface (r = a), B is maximum: B_max = μ₀I/(2πa). Outside (r > a), B falls hyperbolically as 1/r.',
        svgOrTikz: wrapPlotSvg(
          'ch4-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 92 264 L 248 78 L 248 264 Z" fill="url(#ch4-g1-grad-emerald)"/>
          <path d="M 248 78 C 288 124, 344 154, 404 171 S 472 186, 508 192 L 508 264 L 248 264 Z" fill="url(#ch4-g1-grad-blue)"/>
          <line x1="92" y1="78" x2="248" y2="78" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="248" y1="78" x2="248" y2="264" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/>
          <line x1="92" y1="171" x2="404" y2="171" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="404" y1="171" x2="404" y2="264" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="264" x2="248" y2="78" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 248 78 C 288 124, 344 154, 404 171 S 472 186, 508 192" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          ${plotDot(248, 78, '#1e293b')}
          ${plotDot(404, 171, '#2563eb', 3.8)}
          ${plotPill(102, 98, 'B ∝ r  (r &lt; a)', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 102 })}
          ${plotPill(264, 74, 'B<tspan baseline-shift="sub" font-size="9">max</tspan> = μ<tspan baseline-shift="sub" font-size="9">0</tspan>I / (2πa)', { anchor: 'start', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 146 })}
          ${plotPill(382, 134, 'B ∝ 1/r  (r &gt; a)', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 116 })}
          <text x="84" y="82" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">B<tspan baseline-shift="sub" font-size="8.5">max</tspan></text>
          <text x="84" y="175" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">B<tspan baseline-shift="sub" font-size="8.5">max</tspan>/2</text>
          <text x="248" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">r = a</text>
          <text x="404" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">2a</text>
          ${plotAxes('ch4-g1', 92, 54, 528, 264, 'Radial Distance r', 'Magnetic Field B(r)', 'O')}
          `
        ),
      },
      {
        id: 'ch4-g2',
        title: 'Magnetic Field B(x) Along the Axis of a Circular Current Loop',
        examFrequency: 'CBSE 2M • Asked in 2024, 2022, 2019',
        keyTakeaway: 'Symmetric bell-shaped curve peaking at the center x = 0 with B₀ = μ₀NI/(2R), and points of inflection at x = ±R/2.',
        svgOrTikz: wrapPlotSvg(
          'ch4-g2',
          `
          ${plotGrid(80, 54, 540, 264, 7, 4)}
          <path d="M 108 254 C 156 244, 198 228, 226 198 C 246 176, 258 148, 268 131 C 282 104, 294 78, 310 78 C 326 78, 338 104, 352 131 C 362 148, 374 176, 394 198 C 422 228, 464 244, 512 254 L 512 264 L 108 264 Z" fill="url(#ch4-g2-grad-blue)"/>
          <line x1="268" y1="131" x2="268" y2="264" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="352" y1="131" x2="352" y2="264" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="80" y1="264" x2="540" y2="264" stroke="#1e293b" stroke-width="2" marker-start="url(#ch4-g2-axis)" marker-end="url(#ch4-g2-axis)"/>
          <line x1="310" y1="268" x2="310" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#ch4-g2-axis)"/>
          <path d="M 108 254 C 156 244, 198 228, 226 198 C 246 176, 258 148, 268 131 C 282 104, 294 78, 310 78 C 326 78, 338 104, 352 131 C 362 148, 374 176, 394 198 C 422 228, 464 244, 512 254" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          ${plotDot(310, 78, '#e11d48')}
          ${plotDot(268, 131, '#059669', 3.8)}
          ${plotDot(352, 131, '#059669', 3.8)}
          ${plotPill(326, 74, 'B<tspan baseline-shift="sub" font-size="9">0</tspan> = μ<tspan baseline-shift="sub" font-size="9">0</tspan>NI / (2R)', { anchor: 'start', color: '#be123c', border: '#fda4af', w: 132 })}
          ${plotPill(372, 128, 'Inflection: x = ±R/2', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 134 })}
          ${plotPill(246, 128, 'Symmetric bell curve', { anchor: 'end', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 142 })}
          <text x="142" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">−2R</text>
          <text x="226" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">−R</text>
          <text x="268" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#047857">−R/2</text>
          <text x="310" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">0</text>
          <text x="352" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#047857">+R/2</text>
          <text x="394" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">+R</text>
          <text x="478" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">+2R</text>
          <text x="310" y="42" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">B(x)</text>
          <text x="310" y="308" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Axial Distance x from Center</text>
          `
        ),
      },
    ],
  },

  5: {
    classLevel: 'XII',
    chapterNum: 5,
    chapterTitle: 'Magnetism and Matter',
    unitLabel: 'Unit III: Magnetic Effects of Current & Magnetism (Ch 4–5)',
    unitWeightage: '17 Marks (with Ch 4, 6 & 7)',
    formulas: [
      {
        quantity: 'Magnetic Dipole Moment of Bar Magnet / Solenoid',
        formula: '$m = q_m(2l) = NIA; \\quad B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}; \\quad B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{m}{r^3}$',
        siUnit: '$m:\\text{ A m}^2$ or $\\text{J T}^{-1}$',
        dimensions: '$m: [\\text{M}^0\\text{L}^2\\text{T}^0\\text{A}^1]$',
      },
      {
        quantity: 'Torque ($\\vec{\\tau}$) & Potential Energy ($U$) of Magnetic Dipole',
        formula: '$\\vec{\\tau} = \\vec{m}\\times\\vec{B} = mB\\sin\\theta\\,\\hat{n}; \\quad U = -\\vec{m}\\cdot\\vec{B} = -mB\\cos\\theta$',
        siUnit: '$\\text{N m}$ or $\\text{J}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: "Gauss's Law in Magnetism",
        formula: '$\\Phi_B = \\oint \\vec{B}\\cdot d\\vec{S} = 0 \\quad (\\text{no magnetic monopoles})$',
        siUnit: '$\\text{Wb}$ (Weber = $\\text{T m}^2$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Magnetisation ($\\vec{M}$) & Magnetic Intensity ($\\vec{H}$)',
        formula: '$\\vec{M} = \\frac{\\vec{m}_{\\text{net}}}{V}; \\quad \\vec{H} = \\frac{\\vec{B}}{\\mu_0} - \\vec{M}$',
        siUnit: '$\\text{A m}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^1]$',
      },
      {
        quantity: 'Magnetic Susceptibility ($\\chi$) & Relative Permeability ($\\mu_r$)',
        formula: '$\\vec{M} = \\chi\\vec{H}; \\quad \\mu_r = 1 + \\chi = \\frac{\\mu}{\\mu_0}; \\quad B = \\mu_0(1+\\chi)H = \\mu H$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Classification of Magnetic Materials',
        formula: 'Dia: $-1\\le\\chi<0,\\; 0\\le\\mu_r<1$; Para: $\\chi>0\\text{ (small)}$; Ferro: $\\chi\\gg 1,\\; \\mu_r\\gg 1$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch5-g1',
        title: 'Magnetic Susceptibility χ vs Temperature T (Diamagnetic, Paramagnetic & Ferromagnetic)',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2021',
        keyTakeaway: 'For diamagnets, χ < 0 and is independent of temperature T. For paramagnets (Curie Law), χ ∝ 1/T. For ferromagnets above Curie temperature T_C, χ ∝ 1/(T − T_C).',
        svgOrTikz: wrapPlotSvg(
          'ch5-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <line x1="276" y1="54" x2="276" y2="202" stroke="#059669" stroke-width="1.4" stroke-dasharray="5 4"/>
          <line x1="92" y1="202" x2="528" y2="202" stroke="#1e293b" stroke-width="2" marker-end="url(#ch5-g1-axis)"/>
          <line x1="92" y1="264" x2="92" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#ch5-g1-axis)"/>
          <path d="M 110 74 C 138 134, 188 172, 276 184 S 410 194, 508 196" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <path d="M 294 68 C 318 124, 368 162, 508 182" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
          <line x1="92" y1="238" x2="508" y2="238" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(154, 134, '#2563eb')}
          ${plotDot(344, 138, '#059669')}
          ${plotDot(300, 238, '#e11d48')}
          ${plotPill(172, 92, 'Paramagnetic: χ = C/T &gt; 0', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 172 })}
          ${plotPill(360, 102, 'Ferro (T &gt; T<tspan baseline-shift="sub" font-size="9">C</tspan>): χ = C/(T−T<tspan baseline-shift="sub" font-size="9">C</tspan>)', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 174 })}
          ${plotPill(510, 254, 'Diamagnetic: χ &lt; 0 (independent of T)', { anchor: 'end', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 248 })}
          <text x="82" y="206" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">0</text>
          <text x="276" y="220" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">T<tspan baseline-shift="sub" font-size="8.5">C</tspan></text>
          <text x="92" y="42" text-anchor="start" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Susceptibility χ</text>
          <text x="310" y="308" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Temperature T (K)</text>
          `
        ),
      },
      {
        id: 'ch5-g2',
        title: 'Magnetic Field Lines Modification Through Diamagnetic (μ_r < 1), Paramagnetic (μ_r > 1) & Ferromagnetic (μ_r ≫ 1) Specimens',
        examFrequency: 'CBSE 2M • Asked in 2024, 2022, 2020',
        keyTakeaway: 'Diamagnetic specimens (μ_r < 1) expel magnetic field lines (Meissner effect in superconductors has χ = −1, μ_r = 0); Paramagnetic specimens (μ_r > 1, small χ > 0) weakly concentrate field lines; Ferromagnetic specimens (μ_r ≫ 1, χ ≫ 1) strongly crowd magnetic field lines inside.',
        svgOrTikz: wrapPlotSvg(
          'ch5-g2',
          `
          <rect x="24" y="48" width="168" height="222" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
          <rect x="216" y="48" width="168" height="222" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
          <rect x="408" y="48" width="168" height="222" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
          ${plotPill(108, 28, '(a) Diamagnetic', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 122 })}
          ${plotPill(300, 28, '(b) Paramagnetic', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 132 })}
          ${plotPill(492, 28, '(c) Ferromagnetic', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 136 })}

          <circle cx="108" cy="154" r="34" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.2"/>
          <path d="M 36 124 C 72 96, 144 96, 180 124" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#ch5-g2-blue)"/>
          <path d="M 36 100 C 78 82, 138 82, 180 100" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#ch5-g2-blue)"/>
          <path d="M 36 184 C 72 212, 144 212, 180 184" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#ch5-g2-blue)"/>
          <path d="M 36 208 C 78 226, 138 226, 180 208" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#ch5-g2-blue)"/>
          <text x="108" y="158" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#9f1239">Dia</text>
          ${plotPill(108, 250, 'μ<tspan baseline-shift="sub" font-size="8.5">r</tspan> &lt; 1 (χ &lt; 0)', { color: '#be123c', border: '#fda4af', w: 112, fontSize: 10.5 })}

          <circle cx="300" cy="154" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
          <path d="M 228 112 C 266 130, 334 130, 372 112" fill="none" stroke="#2563eb" stroke-width="1.9" marker-end="url(#ch5-g2-blue)"/>
          <path d="M 228 134 C 266 142, 334 142, 372 134" fill="none" stroke="#2563eb" stroke-width="1.9" marker-end="url(#ch5-g2-blue)"/>
          <line x1="228" y1="154" x2="372" y2="154" stroke="#2563eb" stroke-width="2" marker-end="url(#ch5-g2-blue)"/>
          <path d="M 228 174 C 266 166, 334 166, 372 174" fill="none" stroke="#2563eb" stroke-width="1.9" marker-end="url(#ch5-g2-blue)"/>
          <path d="M 228 196 C 266 178, 334 178, 372 196" fill="none" stroke="#2563eb" stroke-width="1.9" marker-end="url(#ch5-g2-blue)"/>
          ${plotPill(300, 250, 'μ<tspan baseline-shift="sub" font-size="8.5">r</tspan> &gt; 1 (χ &gt; 0)', { color: '#1d4ed8', border: '#93c5fd', w: 112, fontSize: 10.5 })}

          <circle cx="492" cy="154" r="34" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
          <path d="M 420 96 C 458 134, 526 134, 564 96" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#ch5-g2-emerald)"/>
          <path d="M 420 120 C 458 142, 526 142, 564 120" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#ch5-g2-emerald)"/>
          <path d="M 420 140 C 458 148, 526 148, 564 140" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#ch5-g2-emerald)"/>
          <line x1="420" y1="154" x2="564" y2="154" stroke="#059669" stroke-width="2.2" marker-end="url(#ch5-g2-emerald)"/>
          <path d="M 420 168 C 458 160, 526 160, 564 168" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#ch5-g2-emerald)"/>
          <path d="M 420 188 C 458 166, 526 166, 564 188" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#ch5-g2-emerald)"/>
          <path d="M 420 212 C 458 174, 526 174, 564 212" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#ch5-g2-emerald)"/>
          ${plotPill(492, 250, 'μ<tspan baseline-shift="sub" font-size="8.5">r</tspan> ≫ 1 (χ ≫ 1)', { color: '#047857', border: '#6ee7b7', w: 112, fontSize: 10.5 })}

          <text x="108" y="302" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#475569">Expels field lines</text>
          <text x="300" y="302" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#475569">Weakly concentrates</text>
          <text x="492" y="302" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#475569">Strongly crowds inside</text>
          `
        ),
      },
    ],
  },

  6: {
    classLevel: 'XII',
    chapterNum: 6,
    chapterTitle: 'Electromagnetic Induction',
    unitLabel: 'Unit IV: Electromagnetic Induction & AC (Ch 6–7)',
    unitWeightage: '17 Marks (with Ch 4, 5 & 7)',
    formulas: [
      {
        quantity: 'Magnetic Flux ($\\Phi_B$)',
        formula: '$\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A} = BA\\cos\\theta$',
        siUnit: '$\\text{Wb}$ (Weber = $\\text{T m}^2$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-1}]$',
      },
      {
        quantity: "Faraday's Law & Lenz's Law (Induced EMF & Charge)",
        formula: '$\\varepsilon = -N\\frac{d\\Phi_B}{dt}; \\quad I = \\frac{|\\varepsilon|}{R}; \\quad \\Delta Q = \\frac{N\\Delta\\Phi_B}{R} \\text{ (independent of } \\Delta t\\text{)}$',
        siUnit: '$\\varepsilon:\\text{ V}; \\quad \\Delta Q:\\text{ C}$',
        dimensions: '$\\varepsilon: [\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Motional EMF (Translating & Rotating Rod)',
        formula: '$\\varepsilon_{\\text{trans}} = Blv; \\quad \\varepsilon_{\\text{rot}} = \\frac{1}{2}B\\omega l^2 = B\\pi l^2 f$',
        siUnit: '$\\text{V}$ (Volt)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Mechanical Power & Force in Motional EMF',
        formula: '$F_{\\text{mag}} = \\frac{B^2 l^2 v}{R}; \\quad P_{\\text{mech}} = P_{\\text{Joule}} = \\frac{B^2 l^2 v^2}{R}$',
        siUnit: '$F:\\text{ N}; \\quad P:\\text{ W}$',
        dimensions: '$P: [\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^0]$',
      },
      {
        quantity: 'Self-Inductance ($L$) & Long Solenoid',
        formula: '$N\\Phi_B = LI; \\quad \\varepsilon = -L\\frac{dI}{dt}; \\quad L_{\\text{solenoid}} = \\mu_0\\mu_r n^2 A l = \\frac{\\mu_0\\mu_r N^2 A}{l}$',
        siUnit: '$\\text{H}$ (Henry = $\\text{Wb A}^{-1}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Mutual Inductance ($M$) of Coaxial Solenoids',
        formula: '$N_2\\Phi_2 = MI_1; \\quad \\varepsilon_2 = -M\\frac{dI_1}{dt}; \\quad M_{12} = M_{21} = \\mu_0 n_1 n_2 (\\pi r_1^2) l$',
        siUnit: '$\\text{H}$ (Henry)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Magnetic Energy Stored in Inductor ($U_B$) & Density ($u_B$)',
        formula: '$U_B = \\frac{1}{2}LI^2; \\quad u_B = \\frac{B^2}{2\\mu_0}$',
        siUnit: '$U_B:\\text{ J}; \\quad u_B:\\text{ J m}^{-3}$',
        dimensions: '$u_B: [\\text{M}^1\\text{L}^{-1}\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'AC Generator Induced EMF',
        formula: '$\\varepsilon(t) = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(2\\pi\\nu t)$',
        siUnit: '$\\text{V}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
    ],
    graphs: [
      {
        id: 'ch6-g1',
        title: 'Magnetic Flux Φ_B(t) and Induced EMF ε(t) vs Time t in an AC Generator',
        examFrequency: 'CBSE 2M/3M • Asked in 2024, 2023, 2021',
        keyTakeaway: 'When magnetic flux Φ_B = NBA cos(ωt) is maximum (coil plane ⊥ B at ωt = 0, π, 2π), induced EMF ε = NBAω sin(ωt) is zero. When Φ_B = 0 (coil plane ∥ B at ωt = π/2, 3π/2), induced EMF is maximum (±ε₀).',
        svgOrTikz: wrapPlotSvg(
          'ch6-g1',
          `
          ${plotPill(188, 28, 'ε(t) = ε<tspan baseline-shift="sub" font-size="9">0</tspan> sin(ωt) [Solid]', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 162 })}
          ${plotPill(394, 28, 'Φ<tspan baseline-shift="sub" font-size="9">B</tspan>(t) = Φ<tspan baseline-shift="sub" font-size="9">0</tspan> cos(ωt) [Dashed]', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 186 })}
          ${plotGrid(88, 58, 528, 264, 7, 4)}
          <line x1="138" y1="78" x2="138" y2="264" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="188" y1="58" x2="188" y2="264" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
          <line x1="288" y1="58" x2="288" y2="264" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
          <line x1="388" y1="58" x2="388" y2="264" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
          <line x1="488" y1="58" x2="488" y2="264" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
          <line x1="88" y1="164" x2="528" y2="164" stroke="#1e293b" stroke-width="2" marker-end="url(#ch6-g1-axis)"/>
          <line x1="88" y1="264" x2="88" y2="58" stroke="#1e293b" stroke-width="2" marker-end="url(#ch6-g1-axis)"/>
          <path d="M 88 78 C 106.5 78, 119.5 114, 138 164 C 156.5 214, 169.5 250, 188 250 C 206.5 250, 219.5 214, 238 164 C 256.5 114, 269.5 78, 288 78 C 306.5 78, 319.5 114, 338 164 C 356.5 214, 369.5 250, 388 250 C 406.5 250, 419.5 214, 438 164 C 456.5 114, 469.5 78, 488 78" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="7 4" stroke-linecap="round"/>
          <path d="M 88 164 C 106.5 114, 119.5 78, 138 78 C 156.5 78, 169.5 114, 188 164 C 206.5 214, 219.5 250, 238 250 C 256.5 250, 269.5 214, 288 164 C 306.5 114, 319.5 78, 338 78 C 356.5 78, 369.5 114, 388 164 C 406.5 214, 419.5 250, 438 250 C 456.5 250, 469.5 214, 488 164" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(138, 78, '#e11d48')}
          ${plotDot(138, 164, '#2563eb', 4)}
          ${plotDot(288, 78, '#2563eb', 4)}
          <text x="80" y="82" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">+Max</text>
          <text x="80" y="168" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">0</text>
          <text x="80" y="254" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">−Max</text>
          <text x="80" y="46" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Φ<tspan baseline-shift="sub" font-size="8.5">B</tspan>, ε</text>
          <text x="138" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">T/4</text>
          <text x="188" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">T/2</text>
          <text x="288" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">T</text>
          <text x="388" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">3T/2</text>
          <text x="488" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">2T</text>
          <text x="308" y="308" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Time t (Quadrature: 90° phase shift)</text>
          `
        ),
      },
      {
        id: 'ch6-g2',
        title: 'Rectangular Loop Entering & Leaving a Uniform Magnetic Field Region (Φ_B, ε, F vs x)',
        examFrequency: 'CBSE 3M • Asked in 2024, 2022, 2019',
        keyTakeaway: 'Flux increases linearly while entering, stays constant while completely inside (so ε = 0 and F = 0 inside), and decreases linearly while exiting (inducing opposite EMF).',
        svgOrTikz: wrapPlotSvg(
          'ch6-g2',
          `
          ${plotGrid(92, 54, 532, 264, 5, 4)}
          <rect x="160" y="64" width="290" height="196" fill="#2563eb" fill-opacity="0.04"/>
          <line x1="160" y1="64" x2="160" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="250" y1="64" x2="250" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="360" y1="64" x2="360" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="450" y1="64" x2="450" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="92" y1="170" x2="532" y2="170" stroke="#1e293b" stroke-width="2" marker-end="url(#ch6-g2-axis)"/>
          <line x1="92" y1="264" x2="92" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#ch6-g2-axis)"/>
          <polygon points="160,170 250,78 360,78 450,170" fill="url(#ch6-g2-grad-blue)"/>
          <polyline points="92,170 160,170 250,78 360,78 450,170 512,170" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
          <polyline points="160,170 160,226 250,226 250,170 360,170 360,114 450,114 450,170" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="6 3" stroke-linejoin="round"/>
          ${plotDot(250, 78, '#2563eb', 4)}
          ${plotDot(360, 78, '#2563eb', 4)}
          ${plotPill(305, 58, 'Flux Φ<tspan baseline-shift="sub" font-size="9">B</tspan> = B·l·b (Inside: ε = 0)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 194 })}
          ${plotPill(205, 250, 'Entering: ε = −B l v', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 132 })}
          ${plotPill(458, 96, 'Exiting: ε = +B l v', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 124 })}
          <text x="84" y="174" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1e293b">0</text>
          <text x="92" y="42" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Flux Φ<tspan baseline-shift="sub" font-size="8.5">B</tspan> &amp; EMF ε</text>
          <text x="160" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">x₁</text>
          <text x="250" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">x₁+b</text>
          <text x="360" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">x₂</text>
          <text x="450" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">x₂+b</text>
          <text x="312" y="308" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Loop Position x</text>
          `
        ),
      },
    ],
  },

  7: {
    classLevel: 'XII',
    chapterNum: 7,
    chapterTitle: 'Alternating Current',
    unitLabel: 'Unit IV: Electromagnetic Induction & AC (Ch 6–7)',
    unitWeightage: '17 Marks (with Ch 4, 5 & 6)',
    formulas: [
      {
        quantity: 'Half-Cycle Average & Full-Cycle RMS Current/Voltage',
        formula: '$I_{\\text{avg (half)}} = \\frac{2}{\\pi}I_m \\approx 0.637I_m; \\quad I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707I_m$',
        siUnit: '$\\text{A}$ or $\\text{V}$',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^1]$',
      },
      {
        quantity: 'Inductive Reactance ($X_L$) & Capacitive Reactance ($X_C$)',
        formula: '$X_L = \\omega L = 2\\pi\\nu L \\; (I\\text{ lags }V\\text{ by }\\frac{\\pi}{2}); \\quad X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C} \\; (I\\text{ leads }V\\text{ by }\\frac{\\pi}{2})$',
        siUnit: '$\\Omega$ (Ohm)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Series LCR Impedance ($Z$) & Phase Angle ($\\phi$)',
        formula: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}; \\quad \\tan\\phi = \\frac{X_L - X_C}{R}; \\quad \\cos\\phi = \\frac{R}{Z}$',
        siUnit: '$Z:\\,\\Omega; \\quad \\phi:\\text{ rad}$',
        dimensions: '$Z: [\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Resonant Angular Frequency ($\\omega_0$) & Frequency ($\\nu_0$)',
        formula: '$X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}; \\quad \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}} \\quad (Z_{\\min} = R,\\; I_{\\max} = \\frac{V}{R})$',
        siUnit: '$\\omega_0:\\text{ rad s}^{-1}; \\quad \\nu_0:\\text{ Hz}$',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^{-1}\\text{A}^0]$',
      },
      {
        quantity: 'Average Power in AC Circuit & Power Factor ($\\cos\\phi$)',
        formula: '$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 R; \\quad \\cos\\phi = \\frac{R}{Z}$',
        siUnit: '$P:\\text{ W}; \\quad \\cos\\phi:\\text{ dimensionless}$',
        dimensions: '$P: [\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^0]$',
      },
      {
        quantity: 'Transformer Turns Ratio & Efficiency ($\\eta$)',
        formula: '$\\frac{V_s}{V_p} = \\frac{\\varepsilon_s}{\\varepsilon_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k; \\quad \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}}\\times 100\\%$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch7-g1',
        title: 'Variation of X_L, X_C, and Impedance Z with Frequency ν',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2022, 2020',
        keyTakeaway: 'X_L = 2πνL increases linearly from origin; X_C = 1/(2πνC) decreases hyperbolically (X_C = ∞ at DC ν = 0). At ν = ν₀, X_L = X_C and impedance Z reaches its minimum value Z_min = R.',
        svgOrTikz: wrapPlotSvg(
          'ch7-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <line x1="256" y1="192" x2="256" y2="264" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="222" x2="256" y2="222" stroke="#059669" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="264" x2="502" y2="84" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <path d="M 152 67 C 172 118, 208 168, 256 192 C 312 214, 386 226, 502 235" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="7 4" stroke-linecap="round"/>
          <path d="M 158 88 C 194 166, 224 222, 256 222 C 294 222, 366 178, 502 107" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
          ${plotDot(256, 192, '#1e293b')}
          ${plotDot(256, 222, '#059669')}
          ${plotPill(178, 76, 'X<tspan baseline-shift="sub" font-size="9">C</tspan> = 1/(2πνC)', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 122 })}
          ${plotPill(492, 74, 'X<tspan baseline-shift="sub" font-size="9">L</tspan> = 2πνL  (∝ ν)', { anchor: 'end', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 128 })}
          ${plotPill(406, 184, 'Impedance Z(ν)', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 118 })}
          ${plotPill(274, 246, 'Z<tspan baseline-shift="sub" font-size="8.5">min</tspan> = R  (X<tspan baseline-shift="sub" font-size="8.5">L</tspan> = X<tspan baseline-shift="sub" font-size="8.5">C</tspan>)', { anchor: 'start', color: '#047857', border: '#6ee7b7', w: 138, fontSize: 10.5 })}
          <text x="84" y="226" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">R</text>
          <text x="256" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">ν<tspan baseline-shift="sub" font-size="8.5">0</tspan> (Resonance)</text>
          ${plotAxes('ch7-g1', 92, 54, 528, 264, 'AC Frequency ν (Hz)', 'Reactance &amp; Impedance (Ω)', 'O')}
          `
        ),
      },
      {
        id: 'ch7-g2',
        title: 'Series LCR Resonance Curve (I_m vs ω for Low R and High R)',
        examFrequency: 'CBSE 3M • Asked in 2024, 2023, 2021',
        keyTakeaway: 'At resonant angular frequency ω = ω₀ = 1/√(LC), inductive and capacitive reactances cancel (X_L = X_C), impedance is minimum (Z_min = R), and current amplitude is maximum I_max = V_m/R (higher peak for smaller resistance R₁ < R₂).',
        svgOrTikz: wrapPlotSvg(
          'ch7-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <path d="M 92 260 C 176 254, 232 238, 256 176 C 272 132, 282 74, 296 74 C 310 74, 320 132, 336 176 C 360 238, 416 254, 508 260 L 508 264 L 92 264 Z" fill="url(#ch7-g2-grad-blue)"/>
          <line x1="296" y1="64" x2="296" y2="264" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="74" x2="296" y2="74" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="92" y1="152" x2="296" y2="152" stroke="#e11d48" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="270" y1="130" x2="322" y2="130" stroke="#059669" stroke-width="1.6" stroke-dasharray="3 2"/>
          <path d="M 92 260 C 176 254, 232 238, 256 176 C 272 132, 282 74, 296 74 C 310 74, 320 132, 336 176 C 360 238, 416 254, 508 260" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 92 258 C 178 248, 224 222, 256 184 C 274 162, 284 152, 296 152 C 308 152, 318 162, 336 184 C 368 222, 414 248, 508 258" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="7 4" stroke-linecap="round"/>
          ${plotDot(296, 74, '#2563eb')}
          ${plotDot(296, 152, '#e11d48')}
          ${plotPill(330, 78, 'Small R<tspan baseline-shift="sub" font-size="9">1</tspan>: Sharp High Peak (High Q)', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 196 })}
          ${plotPill(358, 154, 'Large R<tspan baseline-shift="sub" font-size="9">2</tspan> &gt; R<tspan baseline-shift="sub" font-size="9">1</tspan>: Broad Peak', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 168 })}
          ${plotPill(252, 130, 'Bandwidth Δω (at I<tspan baseline-shift="sub" font-size="8.5">max</tspan>/√2)', { anchor: 'end', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 148, fontSize: 10.5 })}
          <text x="84" y="78" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">V<tspan baseline-shift="sub" font-size="8">m</tspan>/R<tspan baseline-shift="sub" font-size="8">1</tspan></text>
          <text x="84" y="156" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#be123c">V<tspan baseline-shift="sub" font-size="8">m</tspan>/R<tspan baseline-shift="sub" font-size="8">2</tspan></text>
          <text x="296" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">ω<tspan baseline-shift="sub" font-size="8.5">0</tspan> = 1/√(LC)</text>
          ${plotAxes('ch7-g2', 92, 54, 528, 264, 'Angular Frequency ω (rad/s)', 'Current Amplitude I_m (A)', 'O')}
          `
        ),
      },
    ],
  },

  8: {
    classLevel: 'XII',
    chapterNum: 8,
    chapterTitle: 'Electromagnetic Waves',
    unitLabel: 'Unit V: Electromagnetic Waves (Ch 8)',
    unitWeightage: '18 Marks (with Ch 9 & 10)',
    formulas: [
      {
        quantity: 'Displacement Current ($I_d$)',
        formula: '$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt} = I_c$',
        siUnit: '$\\text{A}$ (Ampere)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^1]$',
      },
      {
        quantity: 'Ampere-Maxwell Circuital Law',
        formula: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)$',
        siUnit: '$\\text{T m}$',
        dimensions: '$[\\text{M}^1\\text{L}^1\\text{T}^{-2}\\text{A}^{-1}]$',
      },
      {
        quantity: 'Speed of EM Wave in Vacuum ($c$) & Medium ($v$)',
        formula: '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0} = \\frac{\\omega}{k} = 3\\times 10^8\\text{ m s}^{-1}; \\quad v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{c}{n}$',
        siUnit: '$\\text{m s}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}\\text{A}^0]$',
      },
      {
        quantity: 'Transverse Sinusoidal Wave Equations ($\\vec{E}\\times\\vec{B} \\parallel \\vec{k}$)',
        formula: '$E_x = E_0\\sin(kz - \\omega t); \\quad B_y = B_0\\sin(kz - \\omega t)$',
        siUnit: '$E:\\text{ V m}^{-1}; \\; B:\\text{ T}$',
        dimensions: '$k: [\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Equal Electric & Magnetic Energy Densities',
        formula: '$u_E = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2 = u_B = \\frac{B_{\\text{rms}}^2}{2\\mu_0}; \\quad u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$',
        siUnit: '$\\text{J m}^{-3}$',
        dimensions: '$[\\text{M}^1\\text{L}^{-1}\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Wave Intensity ($I$) & Radiation Momentum ($p$)',
        formula: '$I = u_{\\text{avg}} c = \\frac{1}{2}c\\varepsilon_0 E_0^2; \\quad p = \\frac{U}{c} \\text{ (absorbed)}, \\; \\frac{2U}{c} \\text{ (reflected)}$',
        siUnit: '$I:\\text{ W m}^{-2}; \\quad p:\\text{ N s}$',
        dimensions: '$I: [\\text{M}^1\\text{L}^0\\text{T}^{-3}\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch8-g1',
        title: 'Transverse Propagation of In-Phase Electric (E) and Magnetic (B) Fields Along +x / +z Axis',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2022, 2019',
        keyTakeaway: 'E and B oscillate perpendicular to each other and perpendicular to the direction of wave propagation (E × B gives direction of propagation), reaching maxima and zeros simultaneously in the same phase.',
        svgOrTikz: wrapPlotSvg(
          'ch8-g1',
          `
          <line x1="126" y1="170" x2="546" y2="170" stroke="#1e293b" stroke-width="2" marker-end="url(#ch8-g1-axis)"/>
          <line x1="126" y1="274" x2="126" y2="52" stroke="#1e293b" stroke-width="2" marker-end="url(#ch8-g1-axis)"/>
          <line x1="126" y1="170" x2="52" y2="244" stroke="#1e293b" stroke-width="2" marker-end="url(#ch8-g1-axis)"/>

          <path d="M 126 170 C 156 66, 216 66, 246 170 C 276 274, 336 274, 366 170 C 396 66, 456 66, 486 170 Z" fill="url(#ch8-g1-grad-blue)"/>
          <path d="M 126 170 C 156 66, 216 66, 246 170 C 276 274, 336 274, 366 170 C 396 66, 456 66, 486 170" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>

          <path d="M 126 170 C 103 223, 163 223, 246 170 C 329 117, 389 117, 366 170 C 343 223, 403 223, 486 170" fill="none" stroke="#e11d48" stroke-width="2.7" stroke-dasharray="6 3" stroke-linecap="round"/>

          <line x1="156" y1="170" x2="156" y2="118" stroke="#2563eb" stroke-width="1.6" marker-end="url(#ch8-g1-blue)"/>
          <line x1="186" y1="170" x2="186" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#ch8-g1-blue)"/>
          <line x1="216" y1="170" x2="216" y2="118" stroke="#2563eb" stroke-width="1.6" marker-end="url(#ch8-g1-blue)"/>
          <line x1="306" y1="170" x2="306" y2="245" stroke="#2563eb" stroke-width="2" marker-end="url(#ch8-g1-blue)"/>
          <line x1="426" y1="170" x2="426" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#ch8-g1-blue)"/>

          <line x1="186" y1="170" x2="149" y2="207" stroke="#e11d48" stroke-width="2" marker-end="url(#ch8-g1-rose)"/>
          <line x1="306" y1="170" x2="343" y2="133" stroke="#e11d48" stroke-width="2" marker-end="url(#ch8-g1-rose)"/>
          <line x1="426" y1="170" x2="389" y2="207" stroke="#e11d48" stroke-width="2" marker-end="url(#ch8-g1-rose)"/>

          <line x1="186" y1="78" x2="186" y2="56" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
          <line x1="426" y1="78" x2="426" y2="56" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
          <line x1="188" y1="62" x2="424" y2="62" stroke="#475569" stroke-width="1.5" marker-start="url(#ch8-g1-axis)" marker-end="url(#ch8-g1-axis)"/>
          ${plotPill(306, 62, 'Wavelength λ', { color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 98, h: 20, fontSize: 11 })}

          <text x="126" y="40" text-anchor="start" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1d4ed8">Electric Field E<tspan baseline-shift="sub" font-size="9">y</tspan> (+y)</text>
          <text x="48" y="264" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#be123c">B<tspan baseline-shift="sub" font-size="8.5">z</tspan> (+z)</text>
          <text x="544" y="190" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Propagation +x (c)</text>

          ${plotPill(126, 304, 'E ⊥ B ⊥ c  (In Phase: E × B along +x)', { anchor: 'start', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 222 })}
          ${plotPill(546, 304, 'c = E<tspan baseline-shift="sub" font-size="8.5">0</tspan>/B<tspan baseline-shift="sub" font-size="8.5">0</tspan> = 1/√(μ<tspan baseline-shift="sub" font-size="8.5">0</tspan>ε<tspan baseline-shift="sub" font-size="8.5">0</tspan>)', { anchor: 'end', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 162 })}
          `
        ),
      },
    ],
  },

  9: {
    classLevel: 'XII',
    chapterNum: 9,
    chapterTitle: 'Ray Optics and Optical Instruments',
    unitLabel: 'Unit VI: Optics (Ch 9–10)',
    unitWeightage: '18 Marks (with Ch 8 & 10)',
    formulas: [
      {
        quantity: 'Spherical Mirror Formula & Magnification',
        formula: '$f = \\frac{R}{2}; \\quad \\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}; \\quad m = \\frac{h\'}{h} = -\\frac{v}{u}$',
        siUnit: '$f, u, v:\\text{ m}; \\quad m:\\text{ dimensionless}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: "Snell's Law, Apparent Depth & Total Internal Reflection (TIR)",
        formula: '$n_1\\sin i = n_2\\sin r; \\quad d_{\\text{app}} = \\frac{d_{\\text{real}}}{n}; \\quad \\sin i_c = \\frac{1}{n_{21}}$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Refraction at Single Spherical Surface',
        formula: '$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$',
        siUnit: '$\\text{m}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: "Lens Maker's Formula & Thin Lens Formula",
        formula: '$\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right); \\quad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}; \\quad m = \\frac{v}{u}$',
        siUnit: '$f:\\text{ m}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Power of a Lens ($P$) & Lenses in Contact',
        formula: '$P = \\frac{1}{f(\\text{in m})}; \\quad P_{\\text{eq}} = P_1 + P_2; \\quad \\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2}$',
        siUnit: '$\\text{D}$ (Dioptre = $\\text{m}^{-1}$)',
        dimensions: '$[\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Refraction Through a Prism (Prism Formula)',
        formula: '$r_1 + r_2 = A; \\quad i + e = A + \\delta; \\quad n_{21} = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$',
        siUnit: 'Angles in degrees/rad',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Compound Microscope Magnifying Power ($M$)',
        formula: '$M = m_o \\times m_e = \\frac{v_o}{|u_o|}\\left(1 + \\frac{D}{f_e}\\right) \\text{ (at } D\\text{)}; \\quad M_\\infty = \\frac{L}{f_o}\\frac{D}{f_e} \\text{ (normal)}$',
        siUnit: 'Dimensionless ($D = 25\\text{ cm}$)',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Astronomical Telescope Magnifying Power & Tube Length',
        formula: '$M_\\infty = \\frac{f_o}{f_e}, \\; L = f_o + f_e \\text{ (normal)}; \\quad M_D = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch9-g1',
        title: 'Angle of Deviation δ vs Angle of Incidence i for a Triangular Prism',
        examFrequency: 'CBSE 2M/3M • Asked in 2024, 2023, 2022, 2020',
        keyTakeaway: 'At minimum deviation δ = δ_m, there is a unique angle of incidence i = e (so r₁ = r₂ = A/2), and the refracted ray inside the prism travels parallel to the prism base.',
        svgOrTikz: wrapPlotSvg(
          'ch9-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <line x1="92" y1="188" x2="250" y2="188" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="5 4"/>
          <line x1="250" y1="188" x2="250" y2="264" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="5 4"/>
          <line x1="92" y1="132" x2="404" y2="132" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="168" y1="132" x2="168" y2="264" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="404" y1="132" x2="404" y2="264" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>
          <path d="M 134 74 C 154 114, 160 124, 168 132 C 188 158, 214 188, 250 188 C 298 188, 356 158, 404 132 C 428 118, 452 104, 478 86" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          ${plotDot(250, 188, '#e11d48')}
          ${plotDot(168, 132, '#059669', 3.8)}
          ${plotDot(404, 132, '#059669', 3.8)}
          ${plotPill(286, 114, 'Same δ for pair (i<tspan baseline-shift="sub" font-size="8.5">1</tspan>, e<tspan baseline-shift="sub" font-size="8.5">1</tspan>)', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 168 })}
          ${plotPill(270, 224, 'Min Deviation: i = e, r<tspan baseline-shift="sub" font-size="8.5">1</tspan> = r<tspan baseline-shift="sub" font-size="8.5">2</tspan> = A/2', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 204 })}
          ${plotPill(518, 70, 'Prism: δ = i + e − A', { anchor: 'end', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 138 })}
          <text x="84" y="192" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#be123c">δ<tspan baseline-shift="sub" font-size="8.5">m</tspan></text>
          <text x="84" y="136" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">δ</text>
          <text x="168" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">i<tspan baseline-shift="sub" font-size="8.5">1</tspan></text>
          <text x="250" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">i = e</text>
          <text x="404" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">e<tspan baseline-shift="sub" font-size="8.5">1</tspan></text>
          ${plotAxes('ch9-g1', 92, 54, 528, 264, 'Angle of Incidence i (deg)', 'Angle of Deviation δ (deg)', 'O')}
          `
        ),
      },
    ],
  },

  10: {
    classLevel: 'XII',
    chapterNum: 10,
    chapterTitle: 'Wave Optics',
    unitLabel: 'Unit VI: Optics (Ch 9–10)',
    unitWeightage: '18 Marks (with Ch 8 & 9)',
    formulas: [
      {
        quantity: 'Refractive Index & Wavelength in Medium',
        formula: '$n = \\frac{c}{v} = \\frac{\\lambda_{\\text{air}}}{\\lambda_{\\text{med}}} \\quad (\\text{frequency }\\nu\\text{ remains unchanged})$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Superposition Resultant Amplitude & Intensity',
        formula: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi; \\quad \\text{for } I_1=I_2=I_0: \\; I = 4I_0\\cos^2\\left(\\frac{\\phi}{2}\\right)$',
        siUnit: '$\\text{W m}^{-2}$',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^{-3}\\text{A}^0]$',
      },
      {
        quantity: 'Intensity Ratio ($I_{\\max}/I_{\\min}$) from Slit Widths ($w_1, w_2$)',
        formula: '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1+a_2}{a_1-a_2}\\right)^2; \\quad \\frac{I_1}{I_2} = \\frac{w_1}{w_2} = \\frac{a_1^2}{a_2^2}$',
        siUnit: 'Dimensionless',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Constructive & Destructive Interference Path Difference',
        formula: '$\\Delta x = n\\lambda \\; (\\phi = 2n\\pi,\\text{ Bright}); \\quad \\Delta x = \\left(n+\\frac{1}{2}\\right)\\lambda \\; (\\text{Dark})$',
        siUnit: '$\\text{m}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'YDSE Fringe Positions & Fringe Width ($\\beta$)',
        formula: '$y_n = \\frac{n\\lambda D}{d}; \\quad \\beta = \\frac{\\lambda D}{d}; \\quad \\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}; \\quad \\beta_{\\text{med}} = \\frac{\\beta_{\\text{air}}}{n}$',
        siUnit: '$\\beta, y_n:\\text{ m}; \\quad \\theta:\\text{ rad}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Single-Slit Diffraction Minima & Central Maximum Width',
        formula: '$a\\sin\\theta_n = n\\lambda \\text{ (Minima)}; \\quad 2\\theta_1 = \\frac{2\\lambda}{a}; \\quad W_{\\text{central}} = \\frac{2\\lambda D}{a}$',
        siUnit: '$W:\\text{ m}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch10-g1',
        title: 'YDSE Double-Slit Interference vs Single-Slit Diffraction Intensity Distribution',
        examFrequency: 'CBSE 3M • Asked in 2024, 2023, 2022, 2021',
        keyTakeaway: 'In YDSE interference, all bright fringes have equal peak intensity 4I₀ and equal width β = λD/d. In single-slit diffraction, the central maximum at θ = 0 has twice the width (2λD/a) and carries ~95% of light intensity (I₀, 4I₀/9π², 4I₀/25π², ...).',
        svgOrTikz: wrapPlotSvg(
          'ch10-g1',
          `
          ${plotPill(158, 26, '(a) YDSE: Equal Peaks (4I<tspan baseline-shift="sub" font-size="9">0</tspan>)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 196 })}
          ${plotPill(442, 26, '(b) Diffraction: Central Width 2λ/a', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 224 })}
          <line x1="300" y1="22" x2="300" y2="314" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5 5"/>

          ${plotGrid(46, 72, 270, 248, 5, 4)}
          <line x1="72" y1="100" x2="244" y2="100" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="4 3"/>
          <path d="M 72 248 C 78 248, 84 100, 90 100 C 96 100, 102 248, 108 248 C 114 248, 120 100, 126 100 C 132 100, 138 248, 144 248 C 150 248, 156 100, 162 100 C 168 100, 174 248, 180 248 C 186 248, 192 100, 198 100 C 204 100, 210 248, 216 248 C 222 248, 228 100, 234 100 C 240 100, 246 248, 252 248 Z" fill="url(#ch10-g1-grad-blue)"/>
          <path d="M 72 248 C 78 248, 84 100, 90 100 C 96 100, 102 248, 108 248 C 114 248, 120 100, 126 100 C 132 100, 138 248, 144 248 C 150 248, 156 100, 162 100 C 168 100, 174 248, 180 248 C 186 248, 192 100, 198 100 C 204 100, 210 248, 216 248 C 222 248, 228 100, 234 100 C 240 100, 246 248, 252 248" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="46" y1="248" x2="274" y2="248" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch10-g1-axis)"/>
          <line x1="162" y1="252" x2="162" y2="70" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch10-g1-axis)"/>
          <line x1="198" y1="90" x2="234" y2="90" stroke="#1d4ed8" stroke-width="1.4" marker-start="url(#ch10-g1-blue)" marker-end="url(#ch10-g1-blue)"/>
          <text x="216" y="82" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1d4ed8">β</text>
          <text x="50" y="104" text-anchor="start" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#1d4ed8">4I<tspan baseline-shift="sub" font-size="8">0</tspan></text>
          <text x="162" y="58" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">Intensity I</text>
          <text x="126" y="268" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">−β</text>
          <text x="162" y="268" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#1e293b">0</text>
          <text x="198" y="268" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">+β</text>
          <text x="162" y="298" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Screen Position y</text>

          ${plotGrid(326, 72, 558, 248, 5, 4)}
          <path d="M 338 248 C 344 248, 348 232, 353 232 C 358 232, 362 248, 368 248 C 374 248, 378 208, 384 208 C 390 208, 394 248, 400 248 C 414 248, 424 88, 440 88 C 456 88, 466 248, 480 248 C 486 248, 490 208, 496 208 C 502 208, 506 248, 512 248 C 518 248, 522 232, 527 232 C 532 232, 536 248, 542 248 Z" fill="url(#ch10-g1-grad-rose)"/>
          <path d="M 338 248 C 344 248, 348 232, 353 232 C 358 232, 362 248, 368 248 C 374 248, 378 208, 384 208 C 390 208, 394 248, 400 248 C 414 248, 424 88, 440 88 C 456 88, 466 248, 480 248 C 486 248, 490 208, 496 208 C 502 208, 506 248, 512 248 C 518 248, 522 232, 527 232 C 532 232, 536 248, 542 248" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="326" y1="248" x2="558" y2="248" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch10-g1-axis)"/>
          <line x1="440" y1="252" x2="440" y2="70" stroke="#1e293b" stroke-width="1.9" marker-end="url(#ch10-g1-axis)"/>
          ${plotPill(576, 114, '2× central width', { anchor: 'end', color: '#be123c', border: '#fda4af', w: 102, fontSize: 10 })}
          ${plotPill(576, 186, 'Secondary ≈ 4.5%', { anchor: 'end', color: '#475569', border: '#cbd5e1', w: 108, fontSize: 10 })}
          <text x="440" y="58" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">Intensity I</text>
          <text x="400" y="268" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#be123c">−λ/a</text>
          <text x="440" y="268" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#1e293b">0</text>
          <text x="480" y="268" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#be123c">+λ/a</text>
          <text x="440" y="298" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Diffraction Angle θ (sin θ)</text>
          `
        ),
      },
    ],
  },

  11: {
    classLevel: 'XII',
    chapterNum: 11,
    chapterTitle: 'Dual Nature of Radiation and Matter',
    unitLabel: 'Unit VII: Dual Nature of Radiation & Matter (Ch 11)',
    unitWeightage: '12 Marks (with Ch 12 & 13)',
    formulas: [
      {
        quantity: 'Photon Energy ($E$) & Momentum ($p$)',
        formula: '$E = h\\nu = \\frac{hc}{\\lambda} = \\frac{1242\\text{ eV}\\cdot\\text{nm}}{\\lambda(\\text{nm})}; \\quad p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c}$',
        siUnit: '$E:\\text{ J}$ or $\\text{eV}; \\quad p:\\text{ N s}$',
        dimensions: '$h: [\\text{M}^1\\text{L}^2\\text{T}^{-1}\\text{A}^0]$',
      },
      {
        quantity: 'Work Function ($\\phi_0$) & Threshold Frequency ($\\nu_0$)',
        formula: '$\\phi_0 = h\\nu_0 = \\frac{hc}{\\lambda_0}$',
        siUnit: '$\\text{eV}$ ($1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: "Einstein's Photoelectric Equation",
        formula: '$K_{\\max} = \\frac{1}{2}mv_{\\max}^2 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$',
        siUnit: '$\\text{J}$ or $\\text{eV}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Stopping Potential ($V_0$) vs Frequency ($\\nu$) Relation',
        formula: '$eV_0 = K_{\\max} \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e} \\quad \\left(\\text{Slope} = \\frac{h}{e}\\right)$',
        siUnit: '$\\text{V}$ (Volt)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-1}]$',
      },
      {
        quantity: 'de Broglie Wavelength of Matter Waves',
        formula: '$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$',
        siUnit: '$\\text{m}$ or $\\text{nm}$ / $\\text{\\AA}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'de Broglie Wavelength of an Accelerated Electron',
        formula: '$\\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$',
        siUnit: '$\\text{nm}$ or $\\text{\\AA}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch11-g1',
        title: 'Stopping Potential V₀ vs Incident Frequency ν for Two Metals A and B',
        examFrequency: 'CBSE 3M • Asked in 2024, 2023, 2022, 2020',
        keyTakeaway: 'Parallel straight lines with universal slope h/e (independent of metal nature). X-intercept gives threshold frequency ν₀; Y-intercept gives −φ₀/e.',
        svgOrTikz: wrapPlotSvg(
          'ch11-g1',
          `
          ${plotGrid(88, 54, 528, 280, 5, 4)}
          <line x1="88" y1="204" x2="528" y2="204" stroke="#1e293b" stroke-width="2" marker-end="url(#ch11-g1-axis)"/>
          <line x1="88" y1="284" x2="88" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#ch11-g1-axis)"/>

          <line x1="88" y1="242" x2="188" y2="204" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="188" y1="204" x2="516" y2="79" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>

          <line x1="88" y1="272" x2="268" y2="204" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="268" y1="204" x2="516" y2="110" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>

          <line x1="288" y1="166" x2="288" y2="128" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="288" y1="128" x2="388" y2="128" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="280" y="150" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">ΔV<tspan baseline-shift="sub" font-size="8">0</tspan></text>
          <text x="338" y="120" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">Δν</text>

          ${plotDot(188, 204, '#2563eb')}
          ${plotDot(268, 204, '#e11d48')}
          ${plotDot(88, 242, '#2563eb', 3.8)}
          ${plotDot(88, 272, '#e11d48', 3.8)}

          ${plotPill(438, 70, 'Metal A (Slope = h/e)', { anchor: 'end', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 146 })}
          ${plotPill(522, 166, 'Metal B (Parallel, φ<tspan baseline-shift="sub" font-size="9">B</tspan> &gt; φ<tspan baseline-shift="sub" font-size="9">A</tspan>)', { anchor: 'end', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 176 })}
          ${plotPill(322, 256, 'V<tspan baseline-shift="sub" font-size="9">0</tspan> = (h/e)ν − φ<tspan baseline-shift="sub" font-size="9">0</tspan>/e', { anchor: 'start', color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 158 })}

          <text x="188" y="222" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1d4ed8">ν<tspan baseline-shift="sub" font-size="8.5">0A</tspan></text>
          <text x="268" y="222" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">ν<tspan baseline-shift="sub" font-size="8.5">0B</tspan></text>
          <text x="80" y="245" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">−φ<tspan baseline-shift="sub" font-size="8">0A</tspan>/e</text>
          <text x="80" y="275" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#be123c">−φ<tspan baseline-shift="sub" font-size="8">0B</tspan>/e</text>
          <text x="88" y="42" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Stopping Potential V<tspan baseline-shift="sub" font-size="8.5">0</tspan> (V)</text>
          <text x="308" y="312" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Incident Frequency ν (Hz)</text>
          `
        ),
      },
      {
        id: 'ch11-g2',
        title: 'Photoelectric Current vs Collector Plate Potential V (Varying Frequency at Fixed Intensity)',
        examFrequency: 'CBSE 2M/3M • Asked in 2024, 2023, 2021',
        keyTakeaway: 'For frequencies ν₃ > ν₂ > ν₁ at the same intensity, saturation current is identical, but stopping potential becomes more negative: |V₀₃| > |V₀₂| > |V₀₁|.',
        svgOrTikz: wrapPlotSvg(
          'ch11-g2',
          `
          ${plotGrid(76, 54, 536, 264, 6, 4)}
          <line x1="76" y1="264" x2="536" y2="264" stroke="#1e293b" stroke-width="2" marker-start="url(#ch11-g2-axis)" marker-end="url(#ch11-g2-axis)"/>
          <line x1="340" y1="268" x2="340" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#ch11-g2-axis)"/>

          <path d="M 116 264 C 170 256, 260 116, 370 104 L 518 104" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
          <path d="M 186 264 C 228 256, 296 126, 382 104 L 518 104" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
          <path d="M 256 264 C 284 254, 326 136, 394 104 L 518 104" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>

          ${plotDot(116, 264, '#e11d48')}
          ${plotDot(186, 264, '#059669')}
          ${plotDot(256, 264, '#2563eb')}

          <g>
            <rect x="86" y="60" width="184" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
            <circle cx="102" cy="78" r="4" fill="#e11d48"/>
            <text x="112" y="82" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#be123c">ν<tspan baseline-shift="sub" font-size="8.5">3</tspan> (Highest: max |V<tspan baseline-shift="sub" font-size="8.5">03</tspan>|)</text>
            <circle cx="102" cy="99" r="4" fill="#059669"/>
            <text x="112" y="103" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">ν<tspan baseline-shift="sub" font-size="8.5">2</tspan> (Medium |V<tspan baseline-shift="sub" font-size="8.5">02</tspan>|)</text>
            <circle cx="102" cy="120" r="4" fill="#2563eb"/>
            <text x="112" y="124" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">ν<tspan baseline-shift="sub" font-size="8.5">1</tspan> (Lowest |V<tspan baseline-shift="sub" font-size="8.5">01</tspan>|)</text>
          </g>

          ${plotPill(356, 80, 'Same Saturation Current (Fixed I)', { anchor: 'start', color: '#1e293b', bg: '#eff6ff', border: '#93c5fd', w: 204 })}
          <text x="116" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">−V<tspan baseline-shift="sub" font-size="8.5">03</tspan></text>
          <text x="186" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">−V<tspan baseline-shift="sub" font-size="8.5">02</tspan></text>
          <text x="256" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1d4ed8">−V<tspan baseline-shift="sub" font-size="8.5">01</tspan></text>
          <text x="340" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">0</text>
          <text x="340" y="42" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">I<tspan baseline-shift="sub" font-size="8.5">photo</tspan> (A)</text>
          <text x="308" y="308" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Collector Plate Potential V (V)</text>
          `
        ),
      },
    ],
  },

  12: {
    classLevel: 'XII',
    chapterNum: 12,
    chapterTitle: 'Atoms',
    unitLabel: 'Unit VIII: Atoms & Nuclei (Ch 12–13)',
    unitWeightage: '12 Marks (with Ch 11 & 13)',
    formulas: [
      {
        quantity: 'Distance of Closest Approach ($r_0$) & Impact Parameter ($b$)',
        formula: '$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}; \\quad b = \\frac{Ze^2\\cot(\\theta/2)}{4\\pi\\varepsilon_0 K}$',
        siUnit: '$\\text{m}$ or $\\text{fm}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: "Bohr's Quantisation of Angular Momentum",
        formula: '$L = mvr_n = \\frac{nh}{2\\pi} \\quad (n = 1, 2, 3, \\dots); \\quad 2\\pi r_n = n\\lambda$',
        siUnit: '$\\text{J s}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-1}\\text{A}^0]$',
      },
      {
        quantity: 'Radius of $n^{\\text{th}}$ Bohr Orbit ($r_n \\propto n^2/Z$)',
        formula: '$r_n = \\frac{\\varepsilon_0 h^2 n^2}{\\pi m e^2 Z} = 0.529\\,\\frac{n^2}{Z}\\,\\text{\\AA} \\quad (r_1 : r_2 : r_3 = 1 : 4 : 9)$',
        siUnit: '$\\text{\\AA}$ ($10^{-10}\\text{ m}$)',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Orbital Speed in $n^{\\text{th}}$ Bohr Orbit ($v_n \\propto Z/n$)',
        formula: '$v_n = \\frac{e^2 Z}{2\\varepsilon_0 h n} = \\frac{c}{137}\\frac{Z}{n} \\approx 2.18\\times 10^6\\,\\frac{Z}{n}\\text{ m s}^{-1}$',
        siUnit: '$\\text{m s}^{-1}$',
        dimensions: '$[\\text{M}^0\\text{L}^1\\text{T}^{-1}\\text{A}^0]$',
      },
      {
        quantity: 'Kinetic ($K_n$), Potential ($U_n$) & Total Energy ($E_n$)',
        formula: '$K_n = -E_n; \\quad U_n = 2E_n = -2K_n; \\quad E_n = -\\frac{13.6\\,Z^2}{n^2}\\text{ eV}$',
        siUnit: '$\\text{eV}$ or $\\text{J}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Rydberg Spectral Formula for Hydrogen Transitions',
        formula: '$\\frac{1}{\\lambda} = R\\,Z^2\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) \\quad (R = 1.097\\times 10^7\\text{ m}^{-1})$',
        siUnit: '$\\text{m}^{-1}$',
        dimensions: '$R: [\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch12-g1',
        title: 'Hydrogen Atom Energy Level Diagram & Spectral Series (Lyman, Balmer, Paschen)',
        examFrequency: 'CBSE 3M • Asked in 2024, 2023, 2022, 2020',
        keyTakeaway: 'Ground state is E₁ = −13.6 eV; first excited state is E₂ = −3.40 eV; E₃ = −1.51 eV; E₄ = −0.85 eV; ionization at n = ∞ (0 eV). Lyman transitions end at n=1 (UV), Balmer at n=2 (Visible), Paschen at n=3 (IR).',
        svgOrTikz: wrapPlotSvg(
          'ch12-g1',
          `
          <rect x="68" y="22" width="356" height="26" rx="4" fill="#f1f5f9"/>
          <text x="246" y="39" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">Continuum / Ionized State (E &gt; 0)</text>

          <line x1="68" y1="48" x2="424" y2="48" stroke="#1e293b" stroke-width="2" stroke-dasharray="6 3"/>
          <line x1="68" y1="68" x2="424" y2="68" stroke="#64748b" stroke-width="1.4"/>
          <line x1="68" y1="90" x2="424" y2="90" stroke="#475569" stroke-width="1.6"/>
          <line x1="68" y1="118" x2="424" y2="118" stroke="#059669" stroke-width="2"/>
          <line x1="68" y1="170" x2="424" y2="170" stroke="#2563eb" stroke-width="2.2"/>
          <line x1="68" y1="280" x2="424" y2="280" stroke="#e11d48" stroke-width="2.6"/>

          <text x="434" y="52" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1e293b">n = ∞  (0.00 eV)</text>
          <text x="434" y="72" font-family="${FONT_SANS}" font-size="10.5" font-weight="500" fill="#64748b">n = 5  (−0.54 eV)</text>
          <text x="434" y="94" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#475569">n = 4  (−0.85 eV)</text>
          <text x="434" y="122" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#047857">n = 3  (−1.51 eV)</text>
          <text x="434" y="174" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1d4ed8">n = 2  (−3.40 eV)</text>
          <text x="434" y="284" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#be123c">n = 1  (−13.6 eV)</text>

          <line x1="102" y1="170" x2="102" y2="276" stroke="#e11d48" stroke-width="2" marker-end="url(#ch12-g1-rose)"/>
          <line x1="122" y1="118" x2="122" y2="276" stroke="#e11d48" stroke-width="2" marker-end="url(#ch12-g1-rose)"/>
          <line x1="142" y1="90" x2="142" y2="276" stroke="#e11d48" stroke-width="2" marker-end="url(#ch12-g1-rose)"/>
          <line x1="162" y1="48" x2="162" y2="276" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ch12-g1-rose)"/>

          <line x1="234" y1="118" x2="234" y2="166" stroke="#2563eb" stroke-width="2" marker-end="url(#ch12-g1-blue)"/>
          <line x1="254" y1="90" x2="254" y2="166" stroke="#2563eb" stroke-width="2" marker-end="url(#ch12-g1-blue)"/>
          <line x1="274" y1="68" x2="274" y2="166" stroke="#2563eb" stroke-width="2" marker-end="url(#ch12-g1-blue)"/>
          <line x1="294" y1="48" x2="294" y2="166" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ch12-g1-blue)"/>

          <line x1="354" y1="90" x2="354" y2="114" stroke="#059669" stroke-width="2" marker-end="url(#ch12-g1-emerald)"/>
          <line x1="374" y1="68" x2="374" y2="114" stroke="#059669" stroke-width="2" marker-end="url(#ch12-g1-emerald)"/>
          <line x1="394" y1="48" x2="394" y2="114" stroke="#059669" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ch12-g1-emerald)"/>

          ${plotPill(132, 308, 'Lyman Series (UV)', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 124 })}
          ${plotPill(264, 202, 'Balmer Series (Visible)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 142 })}
          ${plotPill(374, 144, 'Paschen Series (Infrared)', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 156 })}
          `
        ),
      },
    ],
  },

  13: {
    classLevel: 'XII',
    chapterNum: 13,
    chapterTitle: 'Nuclei',
    unitLabel: 'Unit VIII: Atoms & Nuclei (Ch 12–13)',
    unitWeightage: '12 Marks (with Ch 11 & 12)',
    formulas: [
      {
        quantity: 'Nuclear Radius ($R$) & Constant Nuclear Density ($\\rho$)',
        formula: '$R = R_0 A^{1/3} \\; (R_0 = 1.2\\text{ fm}); \\quad \\rho = \\frac{3m}{4\\pi R_0^3} \\approx 2.3\\times 10^{17}\\text{ kg m}^{-3}$',
        siUnit: '$R:\\text{ m}; \\quad \\rho:\\text{ kg m}^{-3}$',
        dimensions: '$\\rho: [\\text{M}^1\\text{L}^{-3}\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Atomic Mass Unit ($1\\text{ u}$) Energy Equivalent',
        formula: '$1\\text{ u} = 1.6605\\times 10^{-27}\\text{ kg}; \\quad E = \\Delta m\\cdot c^2 = 931.5\\text{ MeV/u}$',
        siUnit: '$\\text{MeV}$ or $\\text{J}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Mass Defect ($\\Delta M$)',
        formula: '$\\Delta M = [Z m_p + (A - Z)m_n] - M_{\\text{nucleus}}$',
        siUnit: '$\\text{u}$ or $\\text{kg}$',
        dimensions: '$[\\text{M}^1\\text{L}^0\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Binding Energy ($E_b$) & Binding Energy per Nucleon ($E_{bn}$)',
        formula: '$E_b = \\Delta M\\times 931.5\\text{ MeV}; \\quad E_{bn} = \\frac{E_b}{A}$',
        siUnit: '$\\text{MeV/nucleon}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Nuclear Reaction $Q$-Value',
        formula: '$Q = (M_{\\text{reactants}} - M_{\\text{products}})\\times 931.5\\text{ MeV}$',
        siUnit: '$\\text{MeV}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch13-g1',
        title: 'Binding Energy per Nucleon (E_bn) vs Mass Number A',
        examFrequency: 'CBSE 3M • Asked in 2024, 2023, 2022, 2021',
        keyTakeaway: 'Broad stability plateau (~8.0–8.8 MeV) for 30 < A < 170 peaking at ⁵⁶Fe (8.75 MeV), proving short-range saturation of nuclear force. Light nuclei (A < 20) release energy via Fusion; heavy nuclei (A > 200) release energy via Fission.',
        svgOrTikz: wrapPlotSvg(
          'ch13-g1',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <rect x="92" y="58" width="38" height="206" fill="#059669" fill-opacity="0.06"/>
          <rect x="432" y="58" width="70" height="206" fill="#d97706" fill-opacity="0.06"/>
          <path d="M 95 242 L 99 123 L 103 157 L 114 110 L 122 104 C 142 94, 164 89, 187 89 C 236 89, 316 96, 405 104 L 497 113 L 497 264 L 95 264 Z" fill="url(#ch13-g1-grad-blue)"/>
          <line x1="187" y1="89" x2="187" y2="264" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>
          <path d="M 95 242 L 99 123 L 103 157 L 114 110 L 122 104 C 142 94, 164 89, 187 89 C 236 89, 316 96, 405 104 L 497 113" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
          <line x1="103" y1="126" x2="136" y2="162" stroke="#7c3aed" stroke-width="1.3"/>
          ${plotDot(99, 123, '#7c3aed', 4)}
          ${plotDot(187, 89, '#e11d48')}
          ${plotDot(497, 113, '#d97706', 4)}
          ${plotPill(134, 170, '⁴He spike (7.07 MeV)', { anchor: 'start', color: '#6d28d9', border: '#c4b5fd', w: 136, fontSize: 10.5 })}
          ${plotPill(210, 66, '⁵⁶Fe Peak (8.75 MeV)', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 152 })}
          ${plotPill(348, 146, 'Plateau ~8.0–8.8 MeV (Nuclear Saturation)', { color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 236, fontSize: 10.5 })}
          ${plotPill(134, 224, 'Fusion (A &lt; 20)', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 120 })}
          ${plotPill(498, 224, 'Fission (A &gt; 200)', { anchor: 'end', color: '#b45309', bg: '#fffbeb', border: '#fcd34d', w: 128 })}
          <text x="84" y="228" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">2</text>
          <text x="84" y="188" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">4</text>
          <text x="84" y="148" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">6</text>
          <text x="84" y="108" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">8</text>
          <text x="84" y="68" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">10</text>
          <text x="187" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">56</text>
          <text x="296" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">120</text>
          <text x="398" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">180</text>
          <text x="500" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#64748b">240</text>
          ${plotAxes('ch13-g1', 92, 54, 528, 264, 'Mass Number A (0 to 240)', 'Binding Energy per Nucleon E_bn (MeV)', 'O')}
          `
        ),
      },
      {
        id: 'ch13-g2',
        title: 'Nuclear Potential Energy U(r) vs Inter-Nucleon Separation r',
        examFrequency: 'CBSE 2M • Asked in 2024, 2023, 2020',
        keyTakeaway: 'Potential energy is minimum (~ −100 MeV) at r₀ ≈ 0.8 fm. For r < 0.8 fm, the nuclear force is strongly repulsive (preventing nuclear collapse); for 0.8 fm < r < 3 fm, the force is strongly attractive.',
        svgOrTikz: wrapPlotSvg(
          'ch13-g2',
          `
          ${plotGrid(92, 54, 528, 264, 5, 4)}
          <rect x="92" y="54" width="100" height="210" fill="#e11d48" fill-opacity="0.04"/>
          <line x1="92" y1="148" x2="528" y2="148" stroke="#1e293b" stroke-width="2" marker-end="url(#ch13-g2-axis)"/>
          <line x1="92" y1="264" x2="92" y2="54" stroke="#1e293b" stroke-width="2" marker-end="url(#ch13-g2-axis)"/>
          <line x1="192" y1="148" x2="192" y2="246" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="92" y1="246" x2="192" y2="246" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="M 132 66 C 140 108, 146 130, 154 148 C 168 184, 178 246, 192 246 C 212 246, 232 212, 260 186 C 300 158, 360 151, 508 149" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          ${plotDot(192, 246, '#2563eb')}
          ${plotPill(182, 84, 'r &lt; r₀: Strongly Repulsive (Hard Core)', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 234 })}
          ${plotPill(310, 194, 'r &gt; r₀: Strongly Attractive (to ~3 fm)', { anchor: 'start', color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 214 })}
          ${plotPill(212, 248, 'Minimum at r₀ ≈ 0.8 fm', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 158 })}
          <text x="84" y="152" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">0</text>
          <text x="84" y="250" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#1d4ed8">−100 MeV</text>
          <text x="192" y="136" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#1d4ed8">r₀ ≈ 0.8 fm</text>
          <text x="440" y="166" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="#64748b">~3 fm</text>
          <text x="92" y="42" text-anchor="start" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#1e293b">Nuclear Potential Energy U(r) (MeV)</text>
          <text x="310" y="304" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Inter-Nucleon Separation r (fm)</text>
          `
        ),
      },
    ],
  },

  14: {
    classLevel: 'XII',
    chapterNum: 14,
    chapterTitle: 'Semiconductor Electronics: Materials, Devices and Simple Circuits',
    unitLabel: 'Unit IX: Electronic Devices (Ch 14)',
    unitWeightage: '7 Marks',
    formulas: [
      {
        quantity: 'Forbidden Energy Band Gap ($E_g = E_C - E_V$)',
        formula: '$E_g(\\text{Si}) = 1.1\\text{ eV}; \\quad E_g(\\text{Ge}) = 0.72\\text{ eV}; \\quad E_g(\\text{Diamond}) = 5.4\\text{ eV}$',
        siUnit: '$\\text{eV}$',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^0]$',
      },
      {
        quantity: 'Thermodynamic Mass-Action Law (Intrinsic & Extrinsic)',
        formula: '$n_e \\cdot n_h = n_i^2 \\quad (n\\text{-type: } n_e \\approx N_d \\gg n_h; \\; p\\text{-type: } n_h \\approx N_a \\gg n_e)$',
        siUnit: '$\\text{m}^{-6}$',
        dimensions: '$n_i: [\\text{M}^0\\text{L}^{-3}\\text{T}^0\\text{A}^0]$',
      },
      {
        quantity: 'Total Current & Electrical Conductivity ($\\sigma$) of Semiconductor',
        formula: '$I = I_e + I_h; \\quad \\sigma = \\frac{1}{\\rho} = e(n_e\\mu_e + n_h\\mu_h)$',
        siUnit: '$\\sigma:\\,\\Omega^{-1}\\text{m}^{-1}$ or $\\text{S m}^{-1}$',
        dimensions: '$\\sigma: [\\text{M}^{-1}\\text{L}^{-3}\\text{T}^3\\text{A}^2]$',
      },
      {
        quantity: 'Dynamic Resistance ($r_d$) of a $p$-$n$ Junction Diode',
        formula: '$r_d = \\frac{\\Delta V}{\\Delta I}; \\quad V_{\\text{barrier}}(\\text{Si}) \\approx 0.7\\text{ V}, \\; V_{\\text{barrier}}(\\text{Ge}) \\approx 0.3\\text{ V}$',
        siUnit: '$\\Omega$ (Ohm)',
        dimensions: '$[\\text{M}^1\\text{L}^2\\text{T}^{-3}\\text{A}^{-2}]$',
      },
      {
        quantity: 'Half-Wave Rectifier Output & Ripple Frequency',
        formula: '$I_{\\text{dc}} = \\frac{I_m}{\\pi}; \\quad I_{\\text{rms}} = \\frac{I_m}{2}; \\quad f_{\\text{out}} = f_{\\text{in}}; \\quad \\eta_{\\max} = 40.6\\%$',
        siUnit: '$f:\\text{ Hz}$',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^{-1}\\text{A}^0]$',
      },
      {
        quantity: 'Center-Tap Full-Wave Rectifier Output & Ripple Frequency',
        formula: '$I_{\\text{dc}} = \\frac{2I_m}{\\pi}; \\quad I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}}; \\quad f_{\\text{out}} = 2f_{\\text{in}}; \\quad \\eta_{\\max} = 81.2\\%$',
        siUnit: '$f:\\text{ Hz}$',
        dimensions: '$[\\text{M}^0\\text{L}^0\\text{T}^{-1}\\text{A}^0]$',
      },
    ],
    graphs: [
      {
        id: 'ch14-g1',
        title: 'V-I Characteristic Curve of a p-n Junction Diode (Forward Bias in mA, Reverse Bias in μA)',
        examFrequency: 'CBSE 3M • Asked in 2024, 2023, 2022, 2020',
        keyTakeaway: 'In forward bias (Quadrant I), current rises exponentially in mA above the knee/threshold voltage (0.7 V for Si, 0.3 V for Ge). In reverse bias (Quadrant III), a tiny minority drift current I_s (in μA) flows until sharp breakdown at V_br.',
        svgOrTikz: wrapPlotSvg(
          'ch14-g1',
          `
          ${plotGrid(76, 54, 534, 280, 6, 4)}
          <line x1="76" y1="166" x2="534" y2="166" stroke="#1e293b" stroke-width="2" marker-start="url(#ch14-g1-axis)" marker-end="url(#ch14-g1-axis)"/>
          <line x1="296" y1="284" x2="296" y2="54" stroke="#1e293b" stroke-width="2" marker-start="url(#ch14-g1-axis)" marker-end="url(#ch14-g1-axis)"/>

          <line x1="140" y1="166" x2="140" y2="182" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="M 296 166 L 352 164 C 372 162, 382 152, 392 126 C 402 100, 410 78, 418 62" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 296 166 L 274 176 L 148 180 C 142 180, 140 184, 138 196 L 132 268" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>

          ${plotDot(378, 152, '#2563eb')}
          ${plotDot(140, 182, '#e11d48')}

          ${plotPill(432, 90, 'Forward Bias (mA)', { anchor: 'start', color: '#1d4ed8', bg: '#eff6ff', border: '#93c5fd', w: 126 })}
          ${plotPill(378, 198, 'Knee V<tspan baseline-shift="sub" font-size="8.5">th</tspan> (0.7 V Si, 0.3 V Ge)', { anchor: 'start', color: '#1d4ed8', border: '#93c5fd', w: 174 })}
          ${plotPill(214, 218, 'Reverse Saturation I<tspan baseline-shift="sub" font-size="8.5">s</tspan> (μA)', { color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 146, fontSize: 10.5 })}
          ${plotPill(154, 260, 'Breakdown Region', { anchor: 'start', color: '#be123c', bg: '#fff1f2', border: '#fda4af', w: 124 })}

          <text x="140" y="152" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="#be123c">−V<tspan baseline-shift="sub" font-size="8.5">br</tspan></text>
          <text x="296" y="42" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#1d4ed8">+I<tspan baseline-shift="sub" font-size="8.5">F</tspan> (mA)</text>
          <text x="296" y="304" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="#be123c">−I<tspan baseline-shift="sub" font-size="8.5">R</tspan> (μA)</text>
          <text x="76" y="152" text-anchor="start" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">−V<tspan baseline-shift="sub" font-size="8.5">R</tspan> (V)</text>
          <text x="534" y="152" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">+V<tspan baseline-shift="sub" font-size="8.5">F</tspan> (V)</text>
          `
        ),
      },
      {
        id: 'ch14-g2',
        title: 'Center-Tap Full-Wave Rectifier Input AC & Unidirectional Output Waveforms (f_out = 2f_in)',
        examFrequency: 'CBSE 3M/5M • Asked in 2024, 2023, 2022, 2021',
        keyTakeaway: 'Diode D₁ conducts during positive half-cycles and diode D₂ conducts during negative half-cycles in the same direction through load R_L, producing a continuous full-wave rectified output with ripple frequency f_out = 2f_in (100 Hz for 50 Hz AC).',
        svgOrTikz: wrapPlotSvg(
          'ch14-g2',
          `
          ${plotGrid(92, 56, 512, 264, 7, 4)}
          <line x1="192" y1="56" x2="192" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="292" y1="56" x2="292" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="392" y1="56" x2="392" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="492" y1="56" x2="492" y2="264" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

          <line x1="92" y1="98" x2="514" y2="98" stroke="#1e293b" stroke-width="1.8" marker-end="url(#ch14-g2-axis)"/>
          <line x1="92" y1="138" x2="92" y2="54" stroke="#1e293b" stroke-width="1.8" marker-end="url(#ch14-g2-axis)"/>
          <path d="M 92 98 C 110 78, 124 64, 142 64 C 160 64, 174 78, 192 98 C 210 118, 224 132, 242 132 C 260 132, 274 118, 292 98 C 310 78, 324 64, 342 64 C 360 64, 374 78, 392 98 C 410 118, 424 132, 442 132 C 460 132, 474 118, 492 98" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>

          <path d="M 92 264 C 110 214, 124 178, 142 178 C 160 178, 174 214, 192 264 C 210 214, 224 178, 242 178 C 260 178, 274 214, 292 264 C 310 214, 324 178, 342 178 C 360 178, 374 214, 392 264 C 410 214, 424 178, 442 178 C 460 178, 474 214, 492 264 Z" fill="url(#ch14-g2-grad-emerald)"/>
          <line x1="92" y1="209" x2="508" y2="209" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/>
          <path d="M 92 264 C 110 214, 124 178, 142 178 C 160 178, 174 214, 192 264 C 210 214, 224 178, 242 178 C 260 178, 274 214, 292 264 C 310 214, 324 178, 342 178 C 360 178, 374 214, 392 264 C 410 214, 424 178, 442 178 C 460 178, 474 214, 492 264" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
          <line x1="92" y1="264" x2="514" y2="264" stroke="#1e293b" stroke-width="1.8" marker-end="url(#ch14-g2-axis)"/>
          <line x1="92" y1="266" x2="92" y2="174" stroke="#1e293b" stroke-width="1.8" marker-end="url(#ch14-g2-axis)"/>

          ${plotPill(142, 154, 'D₁ ON', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 54, h: 19, fontSize: 10 })}
          ${plotPill(242, 154, 'D₂ ON', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 54, h: 19, fontSize: 10 })}
          ${plotPill(342, 154, 'D₁ ON', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 54, h: 19, fontSize: 10 })}
          ${plotPill(442, 154, 'D₂ ON', { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7', w: 54, h: 19, fontSize: 10 })}
          ${plotPill(392, 34, 'Input AC (f<tspan baseline-shift="sub" font-size="8.5">in</tspan>) → Output DC across R<tspan baseline-shift="sub" font-size="8.5">L</tspan> (f<tspan baseline-shift="sub" font-size="8.5">out</tspan> = 2f<tspan baseline-shift="sub" font-size="8.5">in</tspan>)', { color: '#1e293b', bg: '#f8fafc', border: '#cbd5e1', w: 288 })}

          <text x="84" y="102" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1d4ed8">V<tspan baseline-shift="sub" font-size="8.5">in</tspan></text>
          <text x="84" y="182" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#047857">V<tspan baseline-shift="sub" font-size="8.5">m</tspan></text>
          <text x="84" y="213" text-anchor="end" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#1d4ed8">V<tspan baseline-shift="sub" font-size="8.5">dc</tspan></text>
          <text x="84" y="268" text-anchor="end" font-family="${FONT_SANS}" font-size="11.5" font-weight="600" fill="#1e293b">0</text>
          <text x="514" y="213" text-anchor="start" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="#1d4ed8">2V<tspan baseline-shift="sub" font-size="8">m</tspan>/π</text>
          <text x="192" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">T/2</text>
          <text x="292" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">T</text>
          <text x="392" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">3T/2</text>
          <text x="492" y="283" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="600" fill="#475569">2T</text>
          <text x="302" y="308" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#1e293b">Time t  (100 Hz ripple for 50 Hz mains AC)</text>
          `
        ),
      },
    ],
  },
};

export default CLASS12_FORMULA_SHEETS;
