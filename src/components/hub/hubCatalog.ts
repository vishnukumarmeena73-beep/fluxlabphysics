import { SYLLABUS } from '../../data/dataLoader';

export type CurriculumClass = 'XII' | 'XI' | 'X' | 'IX';
export type HubTab = 'home' | 'classes' | 'practice' | 'explore';

export type PhysicsBranchId =
  | 'mechanics'
  | 'fluids-thermal'
  | 'oscillations-waves'
  | 'electromagnetism'
  | 'optics'
  | 'modern-physics';

export interface PhysicsBranchMeta {
  id: PhysicsBranchId;
  label: string;
  shortLabel: string;
  description: string;
  /** Tailwind gradient classes for chapter card headers (always rich & readable). */
  headerGradient: string;
  /** Soft pastel bento surface for light mode & subtle dark slate tint. */
  tileTint: string;
  /** Accent text class for icons / badges. */
  accentText: string;
  /** Border accent class for active state. */
  accentRing: string;
}

export const PHYSICS_BRANCHES: PhysicsBranchMeta[] = [
  {
    id: 'mechanics',
    label: 'Mechanics',
    shortLabel: 'Mechanics',
    description: 'Units, Kinematics, Laws of Motion, Work-Energy, Rotation & Gravitation',
    headerGradient: 'from-[#134e5e] via-[#1b6375] to-[#0f3542]',
    tileTint: 'bg-[#eef4ff] dark:bg-sky-950/35',
    accentText: 'text-sky-700 dark:text-sky-300',
    accentRing: 'ring-sky-500/40',
  },
  {
    id: 'fluids-thermal',
    label: 'Fluids & Thermal',
    shortLabel: 'Fluids & Heat',
    description: 'Solids, Fluids, Thermal Properties, Thermodynamics & Kinetic Theory',
    headerGradient: 'from-[#9a3412] via-[#c2410c] to-[#7c2d12]',
    tileTint: 'bg-[#fef3ec] dark:bg-orange-950/35',
    accentText: 'text-orange-700 dark:text-orange-300',
    accentRing: 'ring-orange-500/40',
  },
  {
    id: 'oscillations-waves',
    label: 'Oscillations & Waves',
    shortLabel: 'Waves & Sound',
    description: 'SHM, Mechanical Waves & Sound Characteristics',
    headerGradient: 'from-[#0f766e] via-[#0d9488] to-[#115e59]',
    tileTint: 'bg-[#eefaf4] dark:bg-teal-950/35',
    accentText: 'text-teal-700 dark:text-teal-300',
    accentRing: 'ring-teal-500/40',
  },
  {
    id: 'electromagnetism',
    label: 'Electricity & Magnetism',
    shortLabel: 'E&M',
    description: 'Electrostatics, Current, Magnetism, EMI, AC & EM Waves',
    headerGradient: 'from-[#312e81] via-[#4338ca] to-[#1e1b4b]',
    tileTint: 'bg-[#eef4ff] dark:bg-indigo-950/35',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    accentRing: 'ring-indigo-500/40',
  },
  {
    id: 'optics',
    label: 'Optics',
    shortLabel: 'Optics',
    description: 'Reflection, Refraction, Ray Optics, Human Eye & Wave Optics',
    headerGradient: 'from-[#0e4f68] via-[#0284c7] to-[#0c3b4e]',
    tileTint: 'bg-[#eef8ff] dark:bg-cyan-950/35',
    accentText: 'text-cyan-700 dark:text-cyan-300',
    accentRing: 'ring-cyan-500/40',
  },
  {
    id: 'modern-physics',
    label: 'Modern Physics',
    shortLabel: 'Modern',
    description: 'Dual Nature, Atoms, Nuclei & Semiconductor Electronics',
    headerGradient: 'from-[#581c87] via-[#7e22ce] to-[#3b0764]',
    tileTint: 'bg-[#f5f0ff] dark:bg-purple-950/35',
    accentText: 'text-purple-700 dark:text-purple-300',
    accentRing: 'ring-purple-500/40',
  },
];

export const BRANCH_META_MAP: Record<PhysicsBranchId, PhysicsBranchMeta> =
  PHYSICS_BRANCHES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<PhysicsBranchId, PhysicsBranchMeta>,
  );

export interface ChapterCatalogItem {
  classLevel: CurriculumClass;
  num: number;
  title: string;
  branch: PhysicsBranchId;
  tags: string[];
  badge?: string;
}

const BRANCH_LOOKUP: Record<CurriculumClass, Record<number, PhysicsBranchId>> = {
  XII: {
    1: 'electromagnetism',
    2: 'electromagnetism',
    3: 'electromagnetism',
    4: 'electromagnetism',
    5: 'electromagnetism',
    6: 'electromagnetism',
    7: 'electromagnetism',
    8: 'electromagnetism',
    9: 'optics',
    10: 'optics',
    11: 'modern-physics',
    12: 'modern-physics',
    13: 'modern-physics',
    14: 'modern-physics',
  },
  XI: {
    1: 'mechanics',
    2: 'mechanics',
    3: 'mechanics',
    4: 'mechanics',
    5: 'mechanics',
    6: 'mechanics',
    7: 'mechanics',
    8: 'fluids-thermal',
    9: 'fluids-thermal',
    10: 'fluids-thermal',
    11: 'fluids-thermal',
    12: 'fluids-thermal',
    13: 'oscillations-waves',
    14: 'oscillations-waves',
  },
  X: {
    1: 'optics',
    2: 'optics',
    3: 'electromagnetism',
    4: 'electromagnetism',
  },
  IX: {
    1: 'mechanics',
    2: 'mechanics',
    3: 'mechanics',
    4: 'oscillations-waves',
  },
};

export const CLASS_ORDER: CurriculumClass[] = ['XII', 'XI', 'X', 'IX'];

export const CLASS_SECTION_META: Record<
  CurriculumClass,
  {
    label: string;
    shortLabel: string;
    subtitle: string;
    codeBadge: string;
    tint: string;
    accentText: string;
    dotColor: string;
  }
> = {
  XII: {
    label: 'Class XII Physics',
    shortLabel: 'Class XII',
    subtitle: 'Board Mastery · Derivations, Numericals & Ray Optics',
    codeBadge: 'CBSE 042 · Class XII',
    tint: 'bg-[#eef4ff] dark:bg-indigo-950/35 border-indigo-200/70 dark:border-indigo-800/50',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    dotColor: 'bg-indigo-500',
  },
  XI: {
    label: 'Class XI Physics',
    shortLabel: 'Class XI',
    subtitle: 'NCERT 2026–27 · Fluids, Thermal Properties & Mechanics',
    codeBadge: 'CBSE 042 · Class XI',
    tint: 'bg-[#fef3ec] dark:bg-orange-950/35 border-orange-200/70 dark:border-orange-800/50',
    accentText: 'text-orange-700 dark:text-orange-300',
    dotColor: 'bg-orange-500',
  },
  X: {
    label: 'Class X Science',
    shortLabel: 'Class X',
    subtitle: 'Light, Human Eye, Electricity & Magnetic Effects',
    codeBadge: 'CBSE 086 · Class X',
    tint: 'bg-[#eefaf4] dark:bg-teal-950/35 border-teal-200/70 dark:border-teal-800/50',
    accentText: 'text-teal-700 dark:text-teal-300',
    dotColor: 'bg-teal-500',
  },
  IX: {
    label: 'Class IX Science',
    shortLabel: 'Class IX',
    subtitle: 'Motion, Forces, Work-Energy & Sound Waves',
    codeBadge: 'CBSE 086 · Class IX',
    tint: 'bg-[#f5f0ff] dark:bg-purple-950/35 border-purple-200/70 dark:border-purple-800/50',
    accentText: 'text-purple-700 dark:text-purple-300',
    dotColor: 'bg-purple-500',
  },
};

function getChapterTags(cls: CurriculumClass, num: number): string[] {
  if (cls === 'XII' && num === 9) return ['Notes', 'Derivations', 'Practice Set'];
  if (cls === 'XI' && (num === 9 || num === 10)) return ['Notes', 'Derivations', 'CBQ'];
  if (cls === 'XII') return ['Notes', 'Derivations', 'CBQ'];
  if (cls === 'XI') return ['Notes', 'Derivations', 'CBQ'];
  return ['Notes', 'NCERT', 'CBQ'];
}

function getChapterBadge(cls: CurriculumClass, num: number): string | undefined {
  if (cls === 'XI' && (num === 9 || num === 10)) return 'Refined';
  if (cls === 'XII' && num === 9) return '10 Qs Set';
  return undefined;
}

export function getChaptersForClass(cls: CurriculumClass): ChapterCatalogItem[] {
  const list = SYLLABUS[cls] || [];
  return list.map((ch) => ({
    classLevel: cls,
    num: ch.num,
    title: ch.title,
    branch: BRANCH_LOOKUP[cls][ch.num] || 'mechanics',
    tags: getChapterTags(cls, ch.num),
    badge: getChapterBadge(cls, ch.num),
  }));
}

export const ALL_CHAPTERS: ChapterCatalogItem[] = CLASS_ORDER.flatMap((cls) =>
  getChaptersForClass(cls),
);

export const RECENT_CHAPTERS_STORAGE_KEY = 'fluxlabRecentChapters';
const LAST_STUDY_STORAGE_KEY = 'fluxlabLastStudyState';

export interface RecentChapterRecord {
  classLevel: CurriculumClass;
  chapterNum: number;
  timestamp: number;
}

function isCurriculumClass(val: unknown): val is CurriculumClass {
  return val === 'XII' || val === 'XI' || val === 'X' || val === 'IX';
}

export function readRecentChapters(): RecentChapterRecord[] {
  const results: RecentChapterRecord[] = [];
  try {
    const raw = localStorage.getItem(RECENT_CHAPTERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && isCurriculumClass(item.classLevel) && Number.isFinite(Number(item.chapterNum))) {
            results.push({
              classLevel: item.classLevel,
              chapterNum: Math.max(1, Math.floor(Number(item.chapterNum))),
              timestamp: Number(item.timestamp || 0),
            });
          }
        }
      }
    }
    if (results.length === 0) {
      const fallbackRaw = localStorage.getItem(LAST_STUDY_STORAGE_KEY);
      if (fallbackRaw) {
        const parsed = JSON.parse(fallbackRaw);
        if (parsed && isCurriculumClass(parsed.classLevel) && Number.isFinite(Number(parsed.chapterNum))) {
          results.push({
            classLevel: parsed.classLevel,
            chapterNum: Math.max(1, Math.floor(Number(parsed.chapterNum))),
            timestamp: Date.now(),
          });
        }
      }
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return results.slice(0, 6);
}

export function formatChapterCode(num: number): string {
  return `Ch ${num < 10 ? `0${num}` : num}`;
}

export interface ChemLabLinkItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  tint: string;
  accent: string;
}

export const CHEMATELIER_LAB_LINKS: ChemLabLinkItem[] = [
  {
    id: 'orbitals',
    title: '3D Orbitals',
    subtitle: 'Interactive s, p, d & f probability clouds with nodal planes.',
    badge: '3D Lab',
    href: '/chemistry/labs/orbitals',
    tint: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'rutherford',
    title: 'Rutherford Scattering',
    subtitle: 'Alpha-particle trajectories, impact parameter & nuclear deflection.',
    badge: 'Simulation',
    href: '/chemistry/labs/rutherford',
    tint: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/60',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'kinetics',
    title: 'Chemical Kinetics Graphs',
    subtitle: 'Zero, first & second-order plots, half-life & Arrhenius slope.',
    badge: 'Graph Lab',
    href: '/chemistry/labs/kinetics',
    tint: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800/60',
    accent: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'she-emf',
    title: 'SHE Half-Cell EMF',
    subtitle: 'Standard Hydrogen Electrode pairing, voltmeter readout & E° values.',
    badge: 'Electrochem',
    href: '/chemistry/labs/she-emf',
    tint: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200/80 dark:border-violet-800/60',
    accent: 'from-violet-500 to-fuchsia-600',
  },
];
