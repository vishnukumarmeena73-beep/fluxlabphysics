import type { CurriculumClass } from './hubCatalog';

export type BranchThemeKey = 'E&M' | 'OPTICS' | 'MODERN' | 'MECHANICS' | 'THERMAL' | 'WAVES';

export interface BranchThemeTokens {
  key: BranchThemeKey;
  /** Expanded uppercase eyebrow label shown inside card body. */
  eyebrow: string;
  /** Primary luminous accent hex (used in dark mode highlights, dots, top beam, hover fills). */
  primary: string;
  /** Secondary luminous accent hex (paired gradient stop). */
  secondary: string;
  /** Subtle RGBA radial spotlight color caught by the glass card on pointer hover. */
  spotlightDark: string;
  spotlightLight: string;
  /** Ambient outer glow shadow applied on hover. */
  hoverShadowDark: string;
  hoverShadowLight: string;
  /** Stage radial spotlight gradients (behind the white/luminous physics SVGs). */
  stageBgDark: string;
  stageBgLight: string;
  /** Accessible eyebrow text color classes (WCAG AA on both obsidian glass & white porcelain). */
  eyebrowTextClass: string;
  /** Formula pill text & border tint. */
  formulaTextColor: string;
  formulaBorderColor: string;
  /** Live Lab pill tint classes. */
  labBadgeBg: string;
  labBadgeBorder: string;
  labBadgeText: string;
  /** Dark/light hover title tint. */
  titleHoverClass: string;
  /** Hover text color when circular arrow button fills with branch primary. */
  arrowHoverTextClass: string;
}

export const BRANCH_THEMES: Record<BranchThemeKey, BranchThemeTokens> = {
  'E&M': {
    key: 'E&M',
    eyebrow: 'ELECTROMAGNETISM',
    primary: '#38bdf8',
    secondary: '#6366f1',
    spotlightDark: 'rgba(56, 189, 248, 0.16)',
    spotlightLight: 'rgba(99, 102, 241, 0.08)',
    hoverShadowDark: '0 22px 48px -18px rgba(56, 189, 248, 0.34), 0 0 0 1px rgba(56, 189, 248, 0.28)',
    hoverShadowLight: '0 18px 36px -14px rgba(56, 189, 248, 0.24), 0 0 0 1px rgba(99, 102, 241, 0.22)',
    stageBgDark:
      'radial-gradient(ellipse 85% 90% at 50% 42%, rgba(99, 102, 241, 0.42) 0%, rgba(14, 165, 233, 0.18) 44%, rgba(8, 13, 26, 0.96) 88%)',
    stageBgLight:
      'radial-gradient(ellipse 88% 92% at 50% 42%, rgba(79, 70, 229, 0.88) 0%, rgba(30, 41, 105, 0.95) 56%, rgba(15, 23, 42, 0.98) 100%)',
    eyebrowTextClass: 'text-indigo-700 dark:text-sky-300',
    formulaTextColor: '#bae6fd',
    formulaBorderColor: 'rgba(56, 189, 248, 0.32)',
    labBadgeBg: 'rgba(14, 165, 233, 0.20)',
    labBadgeBorder: 'rgba(125, 211, 252, 0.42)',
    labBadgeText: '#e0f2fe',
    titleHoverClass: 'group-hover:text-indigo-700 dark:group-hover:text-sky-200',
    arrowHoverTextClass: 'group-hover:text-slate-950',
  },
  OPTICS: {
    key: 'OPTICS',
    eyebrow: 'OPTICS',
    primary: '#2dd4bf',
    secondary: '#06b6d4',
    spotlightDark: 'rgba(45, 212, 191, 0.16)',
    spotlightLight: 'rgba(6, 182, 212, 0.08)',
    hoverShadowDark: '0 22px 48px -18px rgba(45, 212, 191, 0.32), 0 0 0 1px rgba(45, 212, 191, 0.28)',
    hoverShadowLight: '0 18px 36px -14px rgba(6, 182, 212, 0.24), 0 0 0 1px rgba(20, 184, 166, 0.24)',
    stageBgDark:
      'radial-gradient(ellipse 85% 90% at 50% 42%, rgba(6, 182, 212, 0.36) 0%, rgba(13, 148, 136, 0.20) 44%, rgba(8, 15, 26, 0.96) 88%)',
    stageBgLight:
      'radial-gradient(ellipse 88% 92% at 50% 42%, rgba(13, 118, 138, 0.90) 0%, rgba(11, 74, 96, 0.96) 56%, rgba(8, 36, 52, 0.98) 100%)',
    eyebrowTextClass: 'text-teal-700 dark:text-teal-300',
    formulaTextColor: '#99f6e4',
    formulaBorderColor: 'rgba(45, 212, 191, 0.34)',
    labBadgeBg: 'rgba(20, 184, 166, 0.22)',
    labBadgeBorder: 'rgba(94, 234, 212, 0.44)',
    labBadgeText: '#ccfbf1',
    titleHoverClass: 'group-hover:text-teal-700 dark:group-hover:text-teal-200',
    arrowHoverTextClass: 'group-hover:text-slate-950',
  },
  MODERN: {
    key: 'MODERN',
    eyebrow: 'MODERN PHYSICS',
    primary: '#a855f7',
    secondary: '#ec4899',
    spotlightDark: 'rgba(168, 85, 247, 0.17)',
    spotlightLight: 'rgba(168, 85, 247, 0.08)',
    hoverShadowDark: '0 22px 48px -18px rgba(168, 85, 247, 0.36), 0 0 0 1px rgba(168, 85, 247, 0.30)',
    hoverShadowLight: '0 18px 36px -14px rgba(168, 85, 247, 0.24), 0 0 0 1px rgba(168, 85, 247, 0.22)',
    stageBgDark:
      'radial-gradient(ellipse 85% 90% at 50% 42%, rgba(168, 85, 247, 0.36) 0%, rgba(236, 72, 153, 0.16) 44%, rgba(14, 10, 28, 0.96) 88%)',
    stageBgLight:
      'radial-gradient(ellipse 88% 92% at 50% 42%, rgba(107, 33, 168, 0.90) 0%, rgba(67, 22, 112, 0.96) 56%, rgba(28, 12, 48, 0.98) 100%)',
    eyebrowTextClass: 'text-purple-700 dark:text-purple-300',
    formulaTextColor: '#e9d5ff',
    formulaBorderColor: 'rgba(168, 85, 247, 0.36)',
    labBadgeBg: 'rgba(168, 85, 247, 0.24)',
    labBadgeBorder: 'rgba(216, 180, 254, 0.44)',
    labBadgeText: '#f3e8ff',
    titleHoverClass: 'group-hover:text-purple-700 dark:group-hover:text-purple-200',
    arrowHoverTextClass: 'group-hover:text-white',
  },
  MECHANICS: {
    key: 'MECHANICS',
    eyebrow: 'MECHANICS',
    primary: '#60a5fa',
    secondary: '#818cf8',
    spotlightDark: 'rgba(96, 165, 250, 0.16)',
    spotlightLight: 'rgba(96, 165, 250, 0.08)',
    hoverShadowDark: '0 22px 48px -18px rgba(96, 165, 250, 0.34), 0 0 0 1px rgba(96, 165, 250, 0.28)',
    hoverShadowLight: '0 18px 36px -14px rgba(59, 130, 246, 0.22), 0 0 0 1px rgba(96, 165, 250, 0.24)',
    stageBgDark:
      'radial-gradient(ellipse 85% 90% at 50% 42%, rgba(59, 130, 246, 0.34) 0%, rgba(129, 140, 248, 0.18) 44%, rgba(9, 15, 28, 0.96) 88%)',
    stageBgLight:
      'radial-gradient(ellipse 88% 92% at 50% 42%, rgba(28, 78, 128, 0.92) 0%, rgba(17, 46, 82, 0.96) 56%, rgba(11, 24, 44, 0.98) 100%)',
    eyebrowTextClass: 'text-sky-700 dark:text-blue-300',
    formulaTextColor: '#bfdbfe',
    formulaBorderColor: 'rgba(96, 165, 250, 0.34)',
    labBadgeBg: 'rgba(59, 130, 246, 0.22)',
    labBadgeBorder: 'rgba(147, 197, 253, 0.42)',
    labBadgeText: '#dbeafe',
    titleHoverClass: 'group-hover:text-sky-700 dark:group-hover:text-blue-200',
    arrowHoverTextClass: 'group-hover:text-slate-950',
  },
  THERMAL: {
    key: 'THERMAL',
    eyebrow: 'THERMAL PHYSICS',
    primary: '#fb923c',
    secondary: '#f43f5e',
    spotlightDark: 'rgba(251, 146, 60, 0.16)',
    spotlightLight: 'rgba(249, 115, 22, 0.08)',
    hoverShadowDark: '0 22px 48px -18px rgba(251, 146, 60, 0.34), 0 0 0 1px rgba(251, 146, 60, 0.28)',
    hoverShadowLight: '0 18px 36px -14px rgba(249, 115, 22, 0.22), 0 0 0 1px rgba(251, 146, 60, 0.24)',
    stageBgDark:
      'radial-gradient(ellipse 85% 90% at 50% 42%, rgba(234, 88, 12, 0.38) 0%, rgba(244, 63, 94, 0.17) 44%, rgba(16, 12, 22, 0.96) 88%)',
    stageBgLight:
      'radial-gradient(ellipse 88% 92% at 50% 42%, rgba(154, 52, 18, 0.92) 0%, rgba(92, 32, 16, 0.96) 56%, rgba(30, 16, 20, 0.98) 100%)',
    eyebrowTextClass: 'text-orange-700 dark:text-orange-300',
    formulaTextColor: '#fed7aa',
    formulaBorderColor: 'rgba(251, 146, 60, 0.34)',
    labBadgeBg: 'rgba(251, 146, 60, 0.22)',
    labBadgeBorder: 'rgba(253, 186, 116, 0.44)',
    labBadgeText: '#ffedd5',
    titleHoverClass: 'group-hover:text-orange-700 dark:group-hover:text-orange-200',
    arrowHoverTextClass: 'group-hover:text-slate-950',
  },
  WAVES: {
    key: 'WAVES',
    eyebrow: 'WAVES & OSCILLATIONS',
    primary: '#34d399',
    secondary: '#22d3ee',
    spotlightDark: 'rgba(52, 211, 153, 0.16)',
    spotlightLight: 'rgba(16, 185, 129, 0.08)',
    hoverShadowDark: '0 22px 48px -18px rgba(52, 211, 153, 0.32), 0 0 0 1px rgba(52, 211, 153, 0.28)',
    hoverShadowLight: '0 18px 36px -14px rgba(16, 185, 129, 0.22), 0 0 0 1px rgba(52, 211, 153, 0.24)',
    stageBgDark:
      'radial-gradient(ellipse 85% 90% at 50% 42%, rgba(16, 185, 129, 0.34) 0%, rgba(34, 211, 238, 0.16) 44%, rgba(7, 17, 22, 0.96) 88%)',
    stageBgLight:
      'radial-gradient(ellipse 88% 92% at 50% 42%, rgba(6, 95, 70, 0.92) 0%, rgba(11, 68, 70, 0.96) 56%, rgba(8, 30, 32, 0.98) 100%)',
    eyebrowTextClass: 'text-emerald-700 dark:text-emerald-300',
    formulaTextColor: '#a7f3d0',
    formulaBorderColor: 'rgba(52, 211, 153, 0.34)',
    labBadgeBg: 'rgba(16, 185, 129, 0.22)',
    labBadgeBorder: 'rgba(110, 231, 183, 0.44)',
    labBadgeText: '#d1fae5',
    titleHoverClass: 'group-hover:text-emerald-700 dark:group-hover:text-emerald-200',
    arrowHoverTextClass: 'group-hover:text-slate-950',
  },
};

export interface ResolvedChapterTheme {
  theme: BranchThemeTokens;
  eyebrow: string;
}

export function resolveChapterTheme(branchTag: string | undefined): ResolvedChapterTheme {
  switch (branchTag) {
    case 'E&M':
      return { theme: BRANCH_THEMES['E&M'], eyebrow: BRANCH_THEMES['E&M'].eyebrow };
    case 'OPTICS':
      return { theme: BRANCH_THEMES.OPTICS, eyebrow: BRANCH_THEMES.OPTICS.eyebrow };
    case 'MODERN':
      return { theme: BRANCH_THEMES.MODERN, eyebrow: BRANCH_THEMES.MODERN.eyebrow };
    case 'THERMAL':
      return { theme: BRANCH_THEMES.THERMAL, eyebrow: BRANCH_THEMES.THERMAL.eyebrow };
    case 'WAVES':
      return { theme: BRANCH_THEMES.WAVES, eyebrow: BRANCH_THEMES.WAVES.eyebrow };
    case 'SOLIDS':
      return { theme: BRANCH_THEMES.MECHANICS, eyebrow: 'SOLIDS & ELASTICITY' };
    case 'FLUIDS':
      return { theme: BRANCH_THEMES.OPTICS, eyebrow: 'FLUID MECHANICS' };
    case 'MECHANICS':
    default:
      return { theme: BRANCH_THEMES.MECHANICS, eyebrow: BRANCH_THEMES.MECHANICS.eyebrow };
  }
}

export interface ChapterTelemetry {
  notes: number;
  cbqs: number;
  mcqs: number;
  hasLiveLab: boolean;
  hasPracticeSet?: boolean;
}

/**
 * Lightweight, verified per-chapter telemetry snapshot so ExploreHub renders
 * live Notes / CBQs / MCQs / Live Lab indicators without bundling chapter data modules.
 * Live lab flags mirror the exact embedded simulators wired in App.tsx.
 * MCQ counts mirror CHAPTER_MCQ_LOADERS in App.tsx.
 */
export const CHAPTER_TELEMETRY: Record<string, ChapterTelemetry> = {
  // Class XII (14 chapters)
  'XII-1': { notes: 8, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-2': { notes: 7, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-3': { notes: 5, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-4': { notes: 8, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-5': { notes: 5, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-6': { notes: 7, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-7': { notes: 8, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-8': { notes: 5, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-9': { notes: 8, cbqs: 4, mcqs: 0, hasLiveLab: true, hasPracticeSet: true },
  'XII-10': { notes: 7, cbqs: 4, mcqs: 0, hasLiveLab: true },
  'XII-11': { notes: 9, cbqs: 12, mcqs: 20, hasLiveLab: true },
  'XII-12': { notes: 7, cbqs: 12, mcqs: 0, hasLiveLab: false },
  'XII-13': { notes: 5, cbqs: 4, mcqs: 0, hasLiveLab: false },
  'XII-14': { notes: 6, cbqs: 4, mcqs: 0, hasLiveLab: false },

  // Class XI (14 chapters)
  'XI-1': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-2': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-3': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-4': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-5': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-6': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-7': { notes: 6, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-8': { notes: 11, cbqs: 12, mcqs: 20, hasLiveLab: true },
  'XI-9': { notes: 19, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-10': { notes: 11, cbqs: 12, mcqs: 20, hasLiveLab: true },
  'XI-11': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-12': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-13': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'XI-14': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },

  // Class X (4 chapters)
  'X-1': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'X-2': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: false },
  'X-3': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'X-4': { notes: 5, cbqs: 10, mcqs: 0, hasLiveLab: true },

  // Class IX (4 chapters)
  'IX-1': { notes: 7, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'IX-2': { notes: 7, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'IX-3': { notes: 7, cbqs: 10, mcqs: 0, hasLiveLab: true },
  'IX-4': { notes: 7, cbqs: 10, mcqs: 0, hasLiveLab: true },
};

export function getChapterTelemetry(
  classLevel: CurriculumClass,
  chapterNum: number,
): ChapterTelemetry | null {
  return CHAPTER_TELEMETRY[`${classLevel}-${chapterNum}`] ?? null;
}

export const CLASS_HEADER_ACCENTS: Record<
  CurriculumClass,
  {
    barGradient: string;
    barGlow: string;
    badgeClasses: string;
  }
> = {
  XII: {
    barGradient: 'from-sky-400 via-indigo-400 to-indigo-500',
    barGlow: '0 0 14px rgba(99, 102, 241, 0.55)',
    badgeClasses:
      'bg-indigo-500/10 dark:bg-indigo-400/12 border-indigo-300/70 dark:border-indigo-400/30 text-indigo-700 dark:text-indigo-200',
  },
  XI: {
    barGradient: 'from-amber-400 via-orange-400 to-rose-400',
    barGlow: '0 0 14px rgba(251, 146, 60, 0.55)',
    badgeClasses:
      'bg-orange-500/10 dark:bg-orange-400/12 border-orange-300/70 dark:border-orange-400/30 text-orange-700 dark:text-orange-200',
  },
  X: {
    barGradient: 'from-teal-300 via-cyan-400 to-emerald-400',
    barGlow: '0 0 14px rgba(45, 212, 191, 0.55)',
    badgeClasses:
      'bg-teal-500/10 dark:bg-teal-400/12 border-teal-300/70 dark:border-teal-400/30 text-teal-700 dark:text-teal-200',
  },
  IX: {
    barGradient: 'from-purple-400 via-violet-400 to-fuchsia-400',
    barGlow: '0 0 14px rgba(168, 85, 247, 0.55)',
    badgeClasses:
      'bg-purple-500/10 dark:bg-purple-400/12 border-purple-300/70 dark:border-purple-400/30 text-purple-700 dark:text-purple-200',
  },
};
