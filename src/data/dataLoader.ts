import type {
  ChapterFormulaSheet,
  ClassLevel,
  ContentCategory,
  PhysicsEntry,
  PrebuiltDiagram,
  SyllabusChapter,
  UnitWeightageGroup,
} from './types';

export type NormalizedClassKey = 'XII' | 'XI' | 'X' | 'IX';

export interface LoadedClassBundle {
  classKey: NormalizedClassKey;
  entries: PhysicsEntry[];
  diagrams: Record<string, PrebuiltDiagram>;
  driveLinks: Record<string, string>;
}

const CLASS12_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Electric Charges and Fields' },
  { num: 2, title: 'Electrostatic Potential and Capacitance' },
  { num: 3, title: 'Current Electricity' },
  { num: 4, title: 'Moving Charges and Magnetism' },
  { num: 5, title: 'Magnetism and Matter' },
  { num: 6, title: 'Electromagnetic Induction' },
  { num: 7, title: 'Alternating Current' },
  { num: 8, title: 'Electromagnetic Waves' },
  { num: 9, title: 'Ray Optics and Optical Instruments' },
  { num: 10, title: 'Wave Optics' },
  { num: 11, title: 'Dual Nature of Radiation and Matter' },
  { num: 12, title: 'Atoms' },
  { num: 13, title: 'Nuclei' },
  { num: 14, title: 'Semiconductor Electronics: Materials, Devices and Simple Circuits' },
];

const CLASS11_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Units and Measurements' },
  { num: 2, title: 'Motion in a Straight Line' },
  { num: 3, title: 'Motion in a Plane' },
  { num: 4, title: 'Laws of Motion' },
  { num: 5, title: 'Work, Energy and Power' },
  { num: 6, title: 'System of Particles and Rotational Motion' },
  { num: 7, title: 'Gravitation' },
  { num: 8, title: 'Mechanical Properties of Solids' },
  { num: 9, title: 'Mechanical Properties of Fluids' },
  { num: 10, title: 'Thermal Properties of Matter' },
  { num: 11, title: 'Thermodynamics' },
  { num: 12, title: 'Kinetic Theory' },
  { num: 13, title: 'Oscillations' },
  { num: 14, title: 'Waves' },
];

const CLASS10_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Light – Reflection and Refraction' },
  { num: 2, title: 'The Human Eye and the Colourful World' },
  { num: 3, title: 'Electricity' },
  { num: 4, title: 'Magnetic Effects of Electric Current' },
];

const CLASS9_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Describing Motion Around Us' },
  { num: 2, title: 'How Forces Affect Motion' },
  { num: 3, title: 'Work, Energy, and Simple Machines' },
  { num: 4, title: 'Sound Waves: Characteristics and Applications' },
];

export const SYLLABUS: Record<ClassLevel, SyllabusChapter[]> = {
  XII: CLASS12_SYLLABUS,
  XI: CLASS11_SYLLABUS,
  X: CLASS10_SYLLABUS,
  IX: CLASS9_SYLLABUS,
  'Class XII': CLASS12_SYLLABUS,
  'Class XI': CLASS11_SYLLABUS,
  'Class X': CLASS10_SYLLABUS,
  'Class IX': CLASS9_SYLLABUS,
};

export const CATEGORY_META: Record<ContentCategory, { label: string }> = {
  derivations: { label: 'Core Derivations' },
  examples: { label: 'Selected NCERT Examples' },
  exercises: { label: 'Selected NCERT Exercises' },
  competitive: { label: '★ Reference & Competitive Edge' },
  'Selected NCERT Exercises': { label: 'Selected NCERT Exercises' },
  'Reference & Competitive Edge': { label: '★ Reference & Competitive Edge' },
  'Core Derivations': { label: 'Core Derivations' },
  'Selected NCERT Examples': { label: 'Selected NCERT Examples' },
};

export const CBSE_CLASS12_UNIT_WEIGHTAGE: UnitWeightageGroup[] = [
  { unitCode: 'Unit I & II', unitTitle: 'Electrostatics & Current Electricity', marksLabel: '16 Marks', chapters: [1, 2, 3] },
  { unitCode: 'Unit III & IV', unitTitle: 'Magnetism, EMI & Alternating Current', marksLabel: '17 Marks', chapters: [4, 5, 6, 7] },
  { unitCode: 'Unit V & VI', unitTitle: 'EM Waves & Optics (Ray + Wave)', marksLabel: '18 Marks', chapters: [8, 9, 10] },
  { unitCode: 'Unit VII & VIII', unitTitle: 'Dual Nature, Atoms & Nuclei', marksLabel: '12 Marks', chapters: [11, 12, 13] },
  { unitCode: 'Unit IX', unitTitle: 'Semiconductor Electronics', marksLabel: '7 Marks', chapters: [14] },
];

export const CBSE_CLASS11_UNIT_WEIGHTAGE: UnitWeightageGroup[] = [
  { unitCode: 'Unit I–III', unitTitle: 'Kinematics & Laws of Motion', marksLabel: '23 Marks', chapters: [1, 2, 3, 4] },
  { unitCode: 'Unit IV–VI', unitTitle: 'Work, Rotational Motion & Gravitation', marksLabel: '17 Marks', chapters: [5, 6, 7] },
  { unitCode: 'Unit VII–IX', unitTitle: 'Bulk Matter, Thermodynamics & KTG', marksLabel: '20 Marks', chapters: [8, 9, 10, 11, 12] },
  { unitCode: 'Unit X', unitTitle: 'Oscillations & Waves', marksLabel: '10 Marks', chapters: [13, 14] },
];

export const FORMULA_SHEET_CHAPTERS: Record<'IX' | 'XI' | 'XII' | 'X', readonly number[]> = {
  IX: [1, 2, 3, 4],
  XI: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  XII: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  X: [1, 2, 3, 4],
};

export function normalizeClassKey(classId?: string | null): NormalizedClassKey {
  const s = (classId || '').replace(/^Class\s+/i, '').trim().toUpperCase();
  if (s === 'X' || s === '10') return 'X';
  if (s === 'XI' || s === '11') return 'XI';
  if (s === 'IX' || s === '9') return 'IX';
  return 'XII';
}

export function hasFormulaSheetForChapter(classId: string | null | undefined, chapterNum: number): boolean {
  const key = normalizeClassKey(classId);
  if (key === 'IX') return FORMULA_SHEET_CHAPTERS.IX.includes(chapterNum);
  if (key === 'X') return FORMULA_SHEET_CHAPTERS.X.includes(chapterNum);
  if (key === 'XI') return FORMULA_SHEET_CHAPTERS.XI.includes(chapterNum);
  if (key === 'XII') return FORMULA_SHEET_CHAPTERS.XII.includes(chapterNum);
  return false;
}

const LIGHT_PYQ_FALLBACK_MAP: Record<string, string> = {
  'xii-1-der-1': 'CBSE 3M • Repeated 4× (2023, 2020, 2018)',
  'xii-1-der-2': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-1-der-3': 'CBSE 5M • Repeated 5× (2024, 2022, 2019)',
  'xii-1-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-1-der-5': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-1-der-6': 'CBSE 5M • Repeated 6× (2024, 2021, 2019)',
  'xii-1-der-7': 'CBSE 5M • Repeated 5× (2023, 2022, 2020)',
  'xii-2-der-1': 'CBSE 3M • Repeated 4× (2023, 2021, 2019)',
  'xii-2-der-2': 'CBSE 5M • Repeated 5× (2024, 2023, 2020)',
  'xii-2-der-3': 'CBSE 3M • High-Yield (2024, 2022, 2020)',
  'xii-2-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2019)',
  'xii-2-der-5': 'CBSE 5M • Repeated 6× (2024, 2022, 2020)',
  'xii-2-der-6': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-2-der-7': 'CBSE 3M • Repeated 4× (2023, 2021, 2018)',
  'xii-3-der-1': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-3-der-2': 'CBSE 3M • High-Yield (2024, 2022, 2019)',
  'xii-3-der-3': 'CBSE 5M • Repeated 5× (2024, 2023, 2020)',
  'xii-3-der-4': 'CBSE 5M • Repeated 6× (2024, 2023, 2022)',
  'xii-4-der-1': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-4-der-2': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-4-der-3': 'CBSE 3M • High-Yield (2023, 2021, 2019)',
  'xii-4-der-4': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-4-der-5': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-4-der-6': 'CBSE 5M • Repeated 5× (2024, 2022, 2020)',
  'xii-5-der-1': 'CBSE 3M • Repeated 4× (2024, 2022, 2019)',
  'xii-5-der-2': 'CBSE 3M • High-Yield (2023, 2021, 2018)',
  'xii-5-der-3': 'CBSE 3M • Repeated 4× (2024, 2023, 2020)',
  'xii-5-der-4': 'CBSE 2M • High-Yield Board Concept',
  'xii-5-der-5': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-6-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-6-der-2': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-6-der-3': 'CBSE 3M • High-Yield (2023, 2021, 2019)',
  'xii-6-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-6-der-5': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-6-der-6': 'CBSE 2M • High-Yield Board Concept',
  'xii-6-der-7': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-7-der-1': 'CBSE 3M • Repeated 4× (2023, 2021, 2018)',
  'xii-7-der-2': 'CBSE 2M • High-Yield Phasor Proof',
  'xii-7-der-3': 'CBSE 3M • Repeated 4× (2024, 2022, 2020)',
  'xii-7-der-4': 'CBSE 3M • Repeated 4× (2024, 2023, 2019)',
  'xii-7-der-5': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-7-der-6': 'CBSE 3M • Repeated 5× (2024, 2022, 2020)',
  'xii-7-der-7': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-7-der-8': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-8-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-8-der-2': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-8-der-3': 'CBSE 2M • Repeated 5× (2024, 2022, 2020)',
  'xii-8-der-4': 'CBSE 2M • High-Yield Wave Energy',
  'xii-8-der-5': 'CBSE 3M • Repeated 7× (2024, 2023, 2022)',
  'xii-9-der-1': 'CBSE 3M • Repeated 4× (2024, 2022, 2019)',
  'xii-9-der-2': 'CBSE 3M • Repeated 5× (2024, 2023, 2021)',
  'xii-9-der-3': 'CBSE 5M • Repeated 6× (2024, 2023, 2020)',
  'xii-9-der-4': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-9-der-5': 'CBSE 3M • Repeated 4× (2023, 2021, 2019)',
  'xii-9-der-6': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-9-der-7': 'CBSE 3M • High-Yield Magnifier',
  'xii-9-der-8': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-9-der-9': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
  'xii-10-der-1': 'CBSE 2M • Repeated 4× (2024, 2022, 2020)',
  'xii-10-der-2': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-10-der-3': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-10-der-4': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-10-der-5': 'CBSE 5M • Repeated 6× (2024, 2023, 2022)',
  'xii-10-der-6': 'CBSE 5M • Repeated 6× (2024, 2023, 2021)',
  'xii-10-der-7': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-11-der-1': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-11-der-2': 'CBSE 2M • Repeated 5× (2024, 2023, 2020)',
  'xii-11-der-3': 'CBSE 3M • Repeated 7× (2024, 2023, 2022)',
  'xii-11-der-4': 'CBSE 2M • High-Yield Photon Concept',
  'xii-11-der-5': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-12-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-12-der-2': 'CBSE 2M • High-Yield Trajectory',
  'xii-12-der-3': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-12-der-4': 'CBSE 5M • Repeated 6× (2024, 2023, 2022)',
  'xii-12-der-5': 'CBSE 3M • Repeated 6× (2024, 2023, 2020)',
  'xii-12-der-6': 'CBSE 2M • Repeated 4× (2024, 2022, 2019)',
  'xii-13-der-1': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-13-der-2': 'CBSE 2M • Repeated 4× (2023, 2021, 2019)',
  'xii-13-der-3': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-13-der-4': 'CBSE 3M • Repeated 7× (2024, 2023, 2022)',
  'xii-13-der-5': 'CBSE 3M • Repeated 5× (2024, 2022, 2020)',
  'xii-14-der-1': 'CBSE 3M • Repeated 5× (2024, 2023, 2020)',
  'xii-14-der-2': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-14-der-3': 'CBSE 3M • Repeated 6× (2024, 2023, 2022)',
  'xii-14-der-4': 'CBSE 3M • Repeated 6× (2024, 2023, 2021)',
  'xii-14-der-5': 'CBSE 3M • Repeated 5× (2024, 2022, 2019)',
  'xii-14-der-6': 'CBSE 5M • Repeated 7× (2024, 2023, 2022)',
};

export function getEntryPyqTagFallback(entry: Partial<PhysicsEntry>): string {
  if (entry.pyqTag && entry.pyqTag.trim().length > 0) {
    return entry.pyqTag.trim();
  }
  if (entry.id && LIGHT_PYQ_FALLBACK_MAP[entry.id]) {
    return LIGHT_PYQ_FALLBACK_MAP[entry.id];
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
  if (entry.category === 'examples') return 'CBSE 3M • NCERT Solved Numerical (Board Select)';
  if (entry.category === 'exercises') return 'CBSE 3M • NCERT Exercise (Repeated in Boards)';
  if (entry.category === 'competitive') return 'CBSE Case-Study / JEE & NEET Edge';
  return 'CBSE Board / NCERT Select';
}

let customPyqTagResolver: ((entry: Partial<PhysicsEntry>) => string) | null = null;
let sanitizeEntryTitleAndCaption: ((raw: string, isCaption: boolean) => string) | null = null;
let healEntryContentLatex: ((raw: string) => string) | null = null;

export function registerDataNormalizers(opts: {
  sanitizeText?: (raw: string, isCaption: boolean) => string;
  healLatex?: (raw: string) => string;
}) {
  if (opts.sanitizeText) sanitizeEntryTitleAndCaption = opts.sanitizeText;
  if (opts.healLatex) healEntryContentLatex = opts.healLatex;
}

export function resolveEntryPyqTag(entry: Partial<PhysicsEntry>): string {
  if (customPyqTagResolver) return customPyqTagResolver(entry);
  return getEntryPyqTagFallback(entry);
}

const classCache = new Map<NormalizedClassKey, LoadedClassBundle>();
const inFlightClass = new Map<NormalizedClassKey, Promise<LoadedClassBundle>>();
const formulaCache = new Map<NormalizedClassKey, Record<number, ChapterFormulaSheet>>();
const inFlightFormula = new Map<
  NormalizedClassKey,
  Promise<Record<number, ChapterFormulaSheet>>
>();

const cachedDiagrams: Record<string, PrebuiltDiagram> = {};
const cachedDriveLinks: Record<string, string> = {};
const cachedEntryMap = new Map<string, PhysicsEntry>();
let cachedEntries: PhysicsEntry[] = [];

const cacheListeners = new Set<() => void>();
export function subscribeDataCacheChange(listener: () => void): () => void {
  cacheListeners.add(listener);
  return () => {
    cacheListeners.delete(listener);
  };
}

function notifyCacheListeners() {
  cacheListeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore subscriber errors
    }
  });
}

function normalizeAndIngestBundle(bundle: LoadedClassBundle): LoadedClassBundle {
  for (const [key, diag] of Object.entries(bundle.diagrams)) {
    if (diag) {
      if (sanitizeEntryTitleAndCaption && typeof diag.caption === 'string') {
        diag.caption = sanitizeEntryTitleAndCaption(diag.caption, true);
      }
      cachedDiagrams[key] = diag;
    }
  }
  for (const [k, url] of Object.entries(bundle.driveLinks)) {
    cachedDriveLinks[k] = url;
  }
  const normalizedEntries: PhysicsEntry[] = [];
  for (const rawEntry of bundle.entries) {
    if (!rawEntry) continue;
    const entry: PhysicsEntry = { ...rawEntry };
    if ((entry.category as string) === 'Reference & Competitive Edge') {
      entry.category = 'competitive';
    }
    if (sanitizeEntryTitleAndCaption && typeof entry.title === 'string') {
      entry.title = sanitizeEntryTitleAndCaption(entry.title, false);
    }
    if (healEntryContentLatex && typeof entry.content === 'string') {
      entry.content = healEntryContentLatex(entry.content);
    }
    cachedEntryMap.set(entry.id, entry);
    normalizedEntries.push(entry);
  }
  cachedEntries = Array.from(cachedEntryMap.values());
  const normalizedBundle: LoadedClassBundle = {
    classKey: bundle.classKey,
    entries: normalizedEntries,
    diagrams: bundle.diagrams,
    driveLinks: bundle.driveLinks,
  };
  classCache.set(bundle.classKey, normalizedBundle);
  notifyCacheListeners();
  return normalizedBundle;
}

export function isClassDataLoaded(classId?: string | null): boolean {
  return classCache.has(normalizeClassKey(classId));
}

export function isFormulaSheetsLoaded(classId?: string | null): boolean {
  const key = normalizeClassKey(classId);
  if (key !== 'IX' && key !== 'X' && key !== 'XI' && key !== 'XII') return true;
  return formulaCache.has(key);
}

export function getCachedEntries(): PhysicsEntry[] {
  return cachedEntries;
}

export function getCachedEntryById(id: string): PhysicsEntry | undefined {
  return cachedEntryMap.get(id);
}

export function getCachedDiagram(key: string): PrebuiltDiagram | undefined {
  return cachedDiagrams[key];
}

export function getCachedFormulaSheets(
  classId?: string | null,
): Record<number, ChapterFormulaSheet> | undefined {
  const key = normalizeClassKey(classId);
  if (key === 'IX' || key === 'X' || key === 'XI' || key === 'XII') return formulaCache.get(key);
  return undefined;
}

/**
 * Dynamically imports ONLY the requested class's chapter modules and diagrams,
 * caching the normalized result in memory for instant subsequent access.
 */
export async function loadClassData(classId: string): Promise<LoadedClassBundle> {
  const key = normalizeClassKey(classId);
  const existing = classCache.get(key);
  if (existing) return existing;

  const inflight = inFlightClass.get(key);
  if (inflight) return inflight;

  const promise = (async (): Promise<LoadedClassBundle> => {
    if (key === 'X') {
      const [ch1, ch2, ch3, ch4] = await Promise.all([
        import('./class10_ch1'),
        import('./class10_ch2'),
        import('./class10_ch3'),
        import('./class10_ch4'),
      ]);
      return normalizeAndIngestBundle({
        classKey: 'X',
        entries: [
          ...ch1.CLASS10_CH1_ENTRIES,
          ...ch2.CLASS10_CH2_ENTRIES,
          ...ch3.CLASS10_CH3_ENTRIES,
          ...ch4.CLASS10_CH4_ENTRIES,
        ],
        diagrams: {
          ...ch1.CLASS10_CH1_DIAGRAMS,
          ...ch2.CLASS10_CH2_DIAGRAMS,
          ...ch3.CLASS10_CH3_DIAGRAMS,
          ...ch4.CLASS10_CH4_DIAGRAMS,
        },
        driveLinks: {
          'X-1': ch1.CLASS10_CH1_DRIVE_LINK,
          'Class X-1': ch1.CLASS10_CH1_DRIVE_LINK,
          'X-2': ch2.CLASS10_CH2_DRIVE_LINK,
          'Class X-2': ch2.CLASS10_CH2_DRIVE_LINK,
          'X-3': ch3.CLASS10_CH3_DRIVE_LINK,
          'Class X-3': ch3.CLASS10_CH3_DRIVE_LINK,
          'X-4': ch4.CLASS10_CH4_DRIVE_LINK,
          'Class X-4': ch4.CLASS10_CH4_DRIVE_LINK,
        },
      });
    }

    if (key === 'XII') {
      const [
        ch1,
        ch2,
        ch3,
        ch4,
        ch5,
        ch6,
        ch7,
        ch8,
        ch9,
        ch10,
        ch11,
        ch12,
        ch13,
        ch14,
        ex1,
        ex2,
        ex3,
        cmp1,
        cmp2,
      ] = await Promise.all([
        import('./class12_ch1'),
        import('./class12_ch2'),
        import('./class12_ch3'),
        import('./class12_ch4'),
        import('./class12_ch5'),
        import('./class12_ch6'),
        import('./class12_ch7'),
        import('./class12_ch8'),
        import('./class12_ch9'),
        import('./class12_ch10'),
        import('./class12_ch11'),
        import('./class12_ch12'),
        import('./class12_ch13'),
        import('./class12_ch14'),
        import('./extraNcertExercises1'),
        import('./extraNcertExercises2'),
        import('./extraNcertExercises3'),
        import('./extraCompetitivepart1'),
        import('./extraCompetitivepart2'),
      ]);

      return normalizeAndIngestBundle({
        classKey: 'XII',
        entries: [
          ...ch1.CLASS12_CH1_ENTRIES,
          ...ch2.CLASS12_CH2_ENTRIES,
          ...ch3.CLASS12_CH3_ENTRIES,
          ...ch4.CLASS12_CH4_ENTRIES,
          ...ch5.CLASS12_CH5_ENTRIES,
          ...ch6.CLASS12_CH6_ENTRIES,
          ...ch7.CLASS12_CH7_ENTRIES,
          ...ch8.CLASS12_CH8_ENTRIES,
          ...ch9.CLASS12_CH9_ENTRIES,
          ...ch10.CLASS12_CH10_ENTRIES,
          ...ch11.CLASS12_CH11_ENTRIES,
          ...ch12.CLASS12_CH12_ENTRIES,
          ...ch13.CLASS12_CH13_ENTRIES,
          ...ch14.CLASS12_CH14_ENTRIES,
          ...ex1.EXTRA_NCERT_EXERCISES_PART1_ENTRIES.map((e) => ({
            ...e,
            category: 'exercises' as ContentCategory,
          })),
          ...ex2.EXTRA_NCERT_EXERCISES_PART2_ENTRIES.map((e) => ({
            ...e,
            category: 'exercises' as ContentCategory,
          })),
          ...ex3.EXTRA_NCERT_EXERCISES_PART3_ENTRIES.filter((e) => e.chapterNum !== 11 && e.chapterNum !== 12).map((e) => ({
            ...e,
            category: 'exercises' as ContentCategory,
          })),
          ...cmp1.EXTRA_COMPETITIVE_PART1_ENTRIES.map((e) => ({
            ...e,
            category: 'competitive' as ContentCategory,
          })),
          ...cmp2.EXTRA_COMPETITIVE_PART2_ENTRIES.filter((e) => e.chapterNum !== 11 && e.chapterNum !== 12).map((e) => ({
            ...e,
            category: 'competitive' as ContentCategory,
          })),
        ],
        diagrams: {
          ...ch1.CLASS12_CH1_DIAGRAMS,
          ...ch2.CLASS12_CH2_DIAGRAMS,
          ...ch3.CLASS12_CH3_DIAGRAMS,
          ...ch4.CLASS12_CH4_DIAGRAMS,
          ...ch5.CLASS12_CH5_DIAGRAMS,
          ...ch6.CLASS12_CH6_DIAGRAMS,
          ...ch7.CLASS12_CH7_DIAGRAMS,
          ...ch8.CLASS12_CH8_DIAGRAMS,
          ...ch9.CLASS12_CH9_DIAGRAMS,
          ...ch10.CLASS12_CH10_DIAGRAMS,
          ...ch11.CLASS12_CH11_DIAGRAMS,
          ...ch12.CLASS12_CH12_DIAGRAMS,
          ...ch13.CLASS12_CH13_DIAGRAMS,
          ...ch14.CLASS12_CH14_DIAGRAMS,
        },
        driveLinks: {
          'XII-1': ch1.CLASS12_CH1_DRIVE_LINK,
          'XII-2': ch2.CLASS12_CH2_DRIVE_LINK,
          'XII-3': ch3.CLASS12_CH3_DRIVE_LINK,
          'XII-4': ch4.CLASS12_CH4_DRIVE_LINK,
          'XII-5': ch5.CLASS12_CH5_DRIVE_LINK,
          'XII-6': ch6.CLASS12_CH6_DRIVE_LINK,
          'XII-7': ch7.CLASS12_CH7_DRIVE_LINK,
          'XII-8': ch8.CLASS12_CH8_DRIVE_LINK,
          'XII-9': ch9.CLASS12_CH9_DRIVE_LINK,
          'XII-10': ch10.CLASS12_CH10_DRIVE_LINK,
          'XII-11': ch11.CLASS12_CH11_DRIVE_LINK,
          'XII-12': ch12.CLASS12_CH12_DRIVE_LINK,
          'XII-13': ch13.CLASS12_CH13_DRIVE_LINK,
          'XII-14': ch14.CLASS12_CH14_DRIVE_LINK,
        },
      });
    }

    if (key === 'IX') {
      const [ch1, ch2, ch3, ch4] = await Promise.all([
        import('./class9_ch1'),
        import('./class9_ch2'),
        import('./class9_ch3'),
        import('./class9_ch4'),
      ]);
      return normalizeAndIngestBundle({
        classKey: 'IX',
        entries: [
          ...ch1.CLASS9_CH1_ENTRIES,
          ...ch2.CLASS9_CH2_ENTRIES,
          ...ch3.CLASS9_CH3_ENTRIES,
          ...ch4.CLASS9_CH4_ENTRIES,
        ],
        diagrams: {
          ...ch1.CLASS9_CH1_DIAGRAMS,
          ...ch2.CLASS9_CH2_DIAGRAMS,
          ...ch3.CLASS9_CH3_DIAGRAMS,
          ...ch4.CLASS9_CH4_DIAGRAMS,
        },
        driveLinks: {
          'IX-1': ch1.CLASS9_CH1_DRIVE_LINK,
          'Class IX-1': ch1.CLASS9_CH1_DRIVE_LINK,
          'IX-2': ch2.CLASS9_CH2_DRIVE_LINK,
          'Class IX-2': ch2.CLASS9_CH2_DRIVE_LINK,
          'IX-3': ch3.CLASS9_CH3_DRIVE_LINK,
          'Class IX-3': ch3.CLASS9_CH3_DRIVE_LINK,
          'IX-4': ch4.CLASS9_CH4_DRIVE_LINK,
          'Class IX-4': ch4.CLASS9_CH4_DRIVE_LINK,
        },
      });
    }

    if (key === 'XI') {
      const [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11, ch12, ch13, ch14] = await Promise.all([
        import('./class11_ch1'),
        import('./class11_ch2'),
        import('./class11_ch3'),
        import('./class11_ch4'),
        import('./class11_ch5'),
        import('./class11_ch6'),
        import('./class11_ch7'),
        import('./class11_ch8'),
        import('./class11_ch9'),
        import('./class11_ch10'),
        import('./class11_ch11'),
        import('./class11_ch12'),
        import('./class11_ch13'),
        import('./class11_ch14'),
      ]);
      return normalizeAndIngestBundle({
        classKey: 'XI',
        entries: [
          ...ch1.CLASS11_CH1_ENTRIES,
          ...ch2.CLASS11_CH2_ENTRIES,
          ...ch3.CLASS11_CH3_ENTRIES,
          ...ch4.CLASS11_CH4_ENTRIES,
          ...ch5.CLASS11_CH5_ENTRIES,
          ...ch6.CLASS11_CH6_ENTRIES,
          ...ch7.CLASS11_CH7_ENTRIES,
          ...ch8.CLASS11_CH8_ENTRIES,
          ...ch9.CLASS11_CH9_ENTRIES,
          ...ch10.CLASS11_CH10_ENTRIES,
          ...ch11.CLASS11_CH11_ENTRIES,
          ...ch12.CLASS11_CH12_ENTRIES,
          ...ch13.CLASS11_CH13_ENTRIES,
          ...ch14.CLASS11_CH14_ENTRIES,
        ],
        diagrams: {
          ...ch1.CLASS11_CH1_DIAGRAMS,
          ...ch2.CLASS11_CH2_DIAGRAMS,
          ...ch3.CLASS11_CH3_DIAGRAMS,
          ...ch4.CLASS11_CH4_DIAGRAMS,
          ...ch5.CLASS11_CH5_DIAGRAMS,
          ...ch6.CLASS11_CH6_DIAGRAMS,
          ...ch7.CLASS11_CH7_DIAGRAMS,
          ...ch8.CLASS11_CH8_DIAGRAMS,
          ...ch9.CLASS11_CH9_DIAGRAMS,
          ...ch10.CLASS11_CH10_DIAGRAMS,
          ...ch11.CLASS11_CH11_DIAGRAMS,
          ...ch12.CLASS11_CH12_DIAGRAMS,
          ...ch13.CLASS11_CH13_DIAGRAMS,
          ...ch14.CLASS11_CH14_DIAGRAMS,
        },
        driveLinks: {
          'XI-1': ch1.CLASS11_CH1_DRIVE_LINK,
          'Class XI-1': ch1.CLASS11_CH1_DRIVE_LINK,
          'XI-2': ch2.CLASS11_CH2_DRIVE_LINK,
          'Class XI-2': ch2.CLASS11_CH2_DRIVE_LINK,
          'XI-3': ch3.CLASS11_CH3_DRIVE_LINK,
          'Class XI-3': ch3.CLASS11_CH3_DRIVE_LINK,
          'XI-4': ch4.CLASS11_CH4_DRIVE_LINK,
          'Class XI-4': ch4.CLASS11_CH4_DRIVE_LINK,
          'XI-5': ch5.CLASS11_CH5_DRIVE_LINK,
          'Class XI-5': ch5.CLASS11_CH5_DRIVE_LINK,
          'XI-6': ch6.CLASS11_CH6_DRIVE_LINK,
          'Class XI-6': ch6.CLASS11_CH6_DRIVE_LINK,
          'XI-7': ch7.CLASS11_CH7_DRIVE_LINK,
          'Class XI-7': ch7.CLASS11_CH7_DRIVE_LINK,
          'XI-8': ch8.CLASS11_CH8_DRIVE_LINK,
          'Class XI-8': ch8.CLASS11_CH8_DRIVE_LINK,
          'XI-9': ch9.CLASS11_CH9_DRIVE_LINK,
          'Class XI-9': ch9.CLASS11_CH9_DRIVE_LINK,
          'XI-10': ch10.CLASS11_CH10_DRIVE_LINK,
          'Class XI-10': ch10.CLASS11_CH10_DRIVE_LINK,
          'XI-11': ch11.CLASS11_CH11_DRIVE_LINK,
          'Class XI-11': ch11.CLASS11_CH11_DRIVE_LINK,
          'XI-12': ch12.CLASS11_CH12_DRIVE_LINK,
          'Class XI-12': ch12.CLASS11_CH12_DRIVE_LINK,
          'XI-13': ch13.CLASS11_CH13_DRIVE_LINK,
          'Class XI-13': ch13.CLASS11_CH13_DRIVE_LINK,
          'XI-14': ch14.CLASS11_CH14_DRIVE_LINK,
          'Class XI-14': ch14.CLASS11_CH14_DRIVE_LINK,
        },
      });
    }

    return normalizeAndIngestBundle({
      classKey: key,
      entries: [],
      diagrams: {},
      driveLinks: {},
    });
  })();

  inFlightClass.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightClass.delete(key);
  }
}

/**
 * Dynamically imports ONLY the requested class's Formula & Graph Sheets on demand.
 */
export async function loadFormulaSheets(
  classId: string,
): Promise<Record<number, ChapterFormulaSheet>> {
  const key = normalizeClassKey(classId);
  if (key !== 'IX' && key !== 'X' && key !== 'XI' && key !== 'XII') return {};

  const existing = formulaCache.get(key);
  if (existing) return existing;

  const inflight = inFlightFormula.get(key);
  if (inflight) return inflight;

  const promise = (async () => {
    if (key === 'IX') {
      const mod = await import('./class9_formula_sheets');
      formulaCache.set('IX', mod.CLASS9_FORMULA_SHEETS);
      notifyCacheListeners();
      return mod.CLASS9_FORMULA_SHEETS;
    }
    if (key === 'X') {
      const mod = await import('./class10_formula_sheets');
      formulaCache.set('X', mod.CLASS10_FORMULA_SHEETS);
      notifyCacheListeners();
      return mod.CLASS10_FORMULA_SHEETS;
    }
    if (key === 'XI') {
      const mod = await import('./class11_formula_sheets');
      formulaCache.set('XI', mod.CLASS11_FORMULA_SHEETS);
      notifyCacheListeners();
      return mod.CLASS11_FORMULA_SHEETS;
    }
    const mod = await import('./formulaSheets');
    Object.assign(LIGHT_PYQ_FALLBACK_MAP, mod.CBSE_PYQ_TAG_MAP);
    customPyqTagResolver = mod.getEntryPyqTag;
    formulaCache.set('XII', mod.CLASS12_FORMULA_SHEETS);
    notifyCacheListeners();
    return mod.CLASS12_FORMULA_SHEETS;
  })();

  inFlightFormula.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightFormula.delete(key);
  }
}

/**
 * Background-loads all populated curriculum datasets (XII, XI, X & IX) into cache
 * for global Ctrl+K Search or Authoring Studio indexing.
 */
export async function ensureAllClassesLoaded(): Promise<PhysicsEntry[]> {
  await Promise.all([
    loadClassData('XII'),
    loadClassData('XI'),
    loadClassData('X'),
    loadClassData('IX'),
  ]);
  return cachedEntries;
}

export function getMinimalBootDatabase() {
  return {
    SYLLABUS,
    CATEGORY_META,
    PREBUILT_DIAGRAMS: cachedDiagrams,
    DEFAULT_ENTRIES: cachedEntries,
    DEFAULT_DRIVE_LINKS: cachedDriveLinks,
    CLASS12_FORMULA_SHEETS: formulaCache.get('XII') || {},
    CLASS11_FORMULA_SHEETS: formulaCache.get('XI') || {},
    CLASS10_FORMULA_SHEETS: formulaCache.get('X') || {},
    CLASS9_FORMULA_SHEETS: formulaCache.get('IX') || {},
    CBSE_CLASS12_UNIT_WEIGHTAGE,
    CBSE_CLASS11_UNIT_WEIGHTAGE,
    FORMULA_SHEET_CHAPTERS,
    getEntryPyqTag: resolveEntryPyqTag,
  };
}
