export interface JeePhysicsQuestion {
  id: string;
  chapter: string;
  topic: string;
  year: number;
  session: string;
  shift: string;
  question_type: 'MCQ' | 'NUMERICAL';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  syllabus_status: 'IN_SYLLABUS' | 'OUT_OF_SYLLABUS';
  question_text: string;
  options: Record<string, string> | null;
  correct_answer: string;
  solution: string;
  diagram: string | null;
}

export interface JeePhysicsChapterEntry {
  chapter: string;
  file: string;
  count: number;
  in_syllabus: number;
  out_of_syllabus: number;
  diagrams: number;
}

export interface JeePhysicsManifest {
  batch?: string;
  exam?: string;
  subject?: string;
  total_questions: number;
  total_chapters: number;
  total_shifts: number;
  total_diagrams: number;
  question_types?: Record<string, number>;
  syllabus_breakdown?: Record<string, number>;
  difficulty_breakdown?: Record<string, number>;
  years: Record<string, number>;
  sessions: Record<string, number>;
  chapters: JeePhysicsChapterEntry[];
}

export type JeePhysicsClassLevel = 'XI' | 'XII';

export interface JeePhysicsChapterMeta {
  /** Official NCERT chapter number within its class (1..14). */
  ncertNum: number;
  /** Overall display index (1..28). */
  order: number;
  classLevel: JeePhysicsClassLevel;
  /** Exact canonical chapter name as used in public/jee-physics/index.json. */
  chapter: string;
  /** Snake-case filename stem (e.g. "current_electricity"). */
  fileSlug: string;
  /** Kebab-case URL slug (e.g. "current-electricity"). */
  urlSlug: string;
  /** Relative JSON path under /jee-physics/. */
  file: string;
}

export interface JeePhysicsQuestionAttempt {
  status: 'correct' | 'wrong' | 'dropped';
  selectedAnswer: string;
  updatedAt: number;
}

export interface JeePhysicsProgressState {
  /** Question ID -> attempt record */
  attempts: Record<string, JeePhysicsQuestionAttempt>;
  /** Chapter URL slug -> list of question IDs attempted (for fast per-chapter progress bars) */
  chapterSolvedIds: Record<string, string[]>;
  /** Bookmarked question IDs */
  bookmarks: string[];
  /** Bookmarked question ID -> chapter URL slug */
  bookmarkChapterMap: Record<string, string>;
}

export const JEE_PHYSICS_PROGRESS_KEY = 'fluxlab_jee_physics_progress_v1';

export const JEE_PHYSICS_CLASS_XI_CHAPTERS: ReadonlyArray<{
  ncertNum: number;
  chapter: string;
  fileSlug: string;
}> = [
  { ncertNum: 1, chapter: 'Units and Measurements', fileSlug: 'units_and_measurements' },
  { ncertNum: 2, chapter: 'Motion in a Straight Line', fileSlug: 'motion_in_a_straight_line' },
  { ncertNum: 3, chapter: 'Motion in a Plane', fileSlug: 'motion_in_a_plane' },
  { ncertNum: 4, chapter: 'Laws of Motion', fileSlug: 'laws_of_motion' },
  { ncertNum: 5, chapter: 'Work, Energy and Power', fileSlug: 'work_energy_and_power' },
  {
    ncertNum: 6,
    chapter: 'System of Particles and Rotational Motion',
    fileSlug: 'system_of_particles_and_rotational_motion',
  },
  { ncertNum: 7, chapter: 'Gravitation', fileSlug: 'gravitation' },
  {
    ncertNum: 8,
    chapter: 'Mechanical Properties of Solids',
    fileSlug: 'mechanical_properties_of_solids',
  },
  {
    ncertNum: 9,
    chapter: 'Mechanical Properties of Fluids',
    fileSlug: 'mechanical_properties_of_fluids',
  },
  {
    ncertNum: 10,
    chapter: 'Thermal Properties of Matter',
    fileSlug: 'thermal_properties_of_matter',
  },
  { ncertNum: 11, chapter: 'Thermodynamics', fileSlug: 'thermodynamics' },
  { ncertNum: 12, chapter: 'Kinetic Theory', fileSlug: 'kinetic_theory' },
  { ncertNum: 13, chapter: 'Oscillations', fileSlug: 'oscillations' },
  { ncertNum: 14, chapter: 'Waves', fileSlug: 'waves' },
];

export const JEE_PHYSICS_CLASS_XII_CHAPTERS: ReadonlyArray<{
  ncertNum: number;
  chapter: string;
  fileSlug: string;
}> = [
  {
    ncertNum: 1,
    chapter: 'Electric Charges and Fields',
    fileSlug: 'electric_charges_and_fields',
  },
  {
    ncertNum: 2,
    chapter: 'Electrostatic Potential and Capacitance',
    fileSlug: 'electrostatic_potential_and_capacitance',
  },
  { ncertNum: 3, chapter: 'Current Electricity', fileSlug: 'current_electricity' },
  {
    ncertNum: 4,
    chapter: 'Moving Charges and Magnetism',
    fileSlug: 'moving_charges_and_magnetism',
  },
  { ncertNum: 5, chapter: 'Magnetism and Matter', fileSlug: 'magnetism_and_matter' },
  {
    ncertNum: 6,
    chapter: 'Electromagnetic Induction',
    fileSlug: 'electromagnetic_induction',
  },
  { ncertNum: 7, chapter: 'Alternating Current', fileSlug: 'alternating_current' },
  { ncertNum: 8, chapter: 'Electromagnetic Waves', fileSlug: 'electromagnetic_waves' },
  {
    ncertNum: 9,
    chapter: 'Ray Optics and Optical Instruments',
    fileSlug: 'ray_optics_and_optical_instruments',
  },
  { ncertNum: 10, chapter: 'Wave Optics', fileSlug: 'wave_optics' },
  {
    ncertNum: 11,
    chapter: 'Dual Nature of Radiation and Matter',
    fileSlug: 'dual_nature_of_radiation_and_matter',
  },
  { ncertNum: 12, chapter: 'Atoms', fileSlug: 'atoms' },
  { ncertNum: 13, chapter: 'Nuclei', fileSlug: 'nuclei' },
  {
    ncertNum: 14,
    chapter: 'Semiconductor Electronics',
    fileSlug: 'semiconductor_electronics',
  },
];

export function fileSlugToUrlSlug(fileSlug: string): string {
  return fileSlug
    .replace(/^chapters\//i, '')
    .replace(/\.json$/i, '')
    .trim()
    .toLowerCase()
    .replace(/_/g, '-');
}

export function filePathToFileSlug(filePath: string): string {
  return filePath
    .replace(/^chapters\//i, '')
    .replace(/\.json$/i, '')
    .trim()
    .toLowerCase();
}

export const JEE_PHYSICS_CHAPTERS_ORDERED: JeePhysicsChapterMeta[] = [
  ...JEE_PHYSICS_CLASS_XI_CHAPTERS.map((item, idx) => ({
    ncertNum: item.ncertNum,
    order: idx + 1,
    classLevel: 'XI' as JeePhysicsClassLevel,
    chapter: item.chapter,
    fileSlug: item.fileSlug,
    urlSlug: fileSlugToUrlSlug(item.fileSlug),
    file: `chapters/${item.fileSlug}.json`,
  })),
  ...JEE_PHYSICS_CLASS_XII_CHAPTERS.map((item, idx) => ({
    ncertNum: item.ncertNum,
    order: 14 + idx + 1,
    classLevel: 'XII' as JeePhysicsClassLevel,
    chapter: item.chapter,
    fileSlug: item.fileSlug,
    urlSlug: fileSlugToUrlSlug(item.fileSlug),
    file: `chapters/${item.fileSlug}.json`,
  })),
];

const BY_URL_SLUG = new Map<string, JeePhysicsChapterMeta>(
  JEE_PHYSICS_CHAPTERS_ORDERED.map((meta) => [meta.urlSlug, meta]),
);

const BY_CHAPTER_NAME = new Map<string, JeePhysicsChapterMeta>(
  JEE_PHYSICS_CHAPTERS_ORDERED.map((meta) => [meta.chapter.toLowerCase(), meta]),
);

export function getJeeChapterBySlug(slug: string): JeePhysicsChapterMeta | undefined {
  return BY_URL_SLUG.get(slug.trim().toLowerCase());
}

export function getJeeChapterByName(name: string): JeePhysicsChapterMeta | undefined {
  return BY_CHAPTER_NAME.get(name.trim().toLowerCase());
}

export function getAdjacentJeeChapters(slug: string): {
  prev: JeePhysicsChapterMeta | null;
  next: JeePhysicsChapterMeta | null;
} {
  const normalized = slug.trim().toLowerCase();
  const idx = JEE_PHYSICS_CHAPTERS_ORDERED.findIndex((c) => c.urlSlug === normalized);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? JEE_PHYSICS_CHAPTERS_ORDERED[idx - 1] : null,
    next: idx < JEE_PHYSICS_CHAPTERS_ORDERED.length - 1 ? JEE_PHYSICS_CHAPTERS_ORDERED[idx + 1] : null,
  };
}

export const JEE_PHYSICS_YEAR_OPTIONS: number[] = [
  2026, 2025, 2024, 2023, 2022, 2019, 2018, 2017,
];

function createEmptyProgress(): JeePhysicsProgressState {
  return {
    attempts: {},
    chapterSolvedIds: {},
    bookmarks: [],
    bookmarkChapterMap: {},
  };
}

export function readJeePhysicsProgress(): JeePhysicsProgressState {
  try {
    const raw = localStorage.getItem(JEE_PHYSICS_PROGRESS_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<JeePhysicsProgressState>;
    return {
      attempts: parsed && typeof parsed.attempts === 'object' && parsed.attempts ? parsed.attempts : {},
      chapterSolvedIds:
        parsed && typeof parsed.chapterSolvedIds === 'object' && parsed.chapterSolvedIds
          ? parsed.chapterSolvedIds
          : {},
      bookmarks: Array.isArray(parsed?.bookmarks) ? parsed.bookmarks : [],
      bookmarkChapterMap:
        parsed && typeof parsed.bookmarkChapterMap === 'object' && parsed.bookmarkChapterMap
          ? parsed.bookmarkChapterMap
          : {},
    };
  } catch {
    return createEmptyProgress();
  }
}

export function writeJeePhysicsProgress(state: JeePhysicsProgressState): void {
  try {
    localStorage.setItem(JEE_PHYSICS_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota / privacy mode storage errors
  }
}

export function recordJeeQuestionAttempt(
  state: JeePhysicsProgressState,
  chapterSlug: string,
  questionId: string,
  attempt: JeePhysicsQuestionAttempt,
): JeePhysicsProgressState {
  const existingIds = state.chapterSolvedIds[chapterSlug] ?? [];
  const nextChapterIds = existingIds.includes(questionId)
    ? existingIds
    : [...existingIds, questionId];

  const next: JeePhysicsProgressState = {
    ...state,
    attempts: {
      ...state.attempts,
      [questionId]: attempt,
    },
    chapterSolvedIds: {
      ...state.chapterSolvedIds,
      [chapterSlug]: nextChapterIds,
    },
  };
  writeJeePhysicsProgress(next);
  return next;
}

export function clearJeeQuestionAttempt(
  state: JeePhysicsProgressState,
  chapterSlug: string,
  questionId: string,
): JeePhysicsProgressState {
  const nextAttempts = { ...state.attempts };
  delete nextAttempts[questionId];
  const existingIds = state.chapterSolvedIds[chapterSlug] ?? [];
  const next: JeePhysicsProgressState = {
    ...state,
    attempts: nextAttempts,
    chapterSolvedIds: {
      ...state.chapterSolvedIds,
      [chapterSlug]: existingIds.filter((id) => id !== questionId),
    },
  };
  writeJeePhysicsProgress(next);
  return next;
}

export function toggleJeeBookmark(
  state: JeePhysicsProgressState,
  chapterSlug: string,
  questionId: string,
): JeePhysicsProgressState {
  const has = state.bookmarks.includes(questionId);
  const nextBookmarks = has
    ? state.bookmarks.filter((id) => id !== questionId)
    : [...state.bookmarks, questionId];
  const nextMap = { ...state.bookmarkChapterMap };
  if (has) {
    delete nextMap[questionId];
  } else {
    nextMap[questionId] = chapterSlug;
  }
  const next: JeePhysicsProgressState = {
    ...state,
    bookmarks: nextBookmarks,
    bookmarkChapterMap: nextMap,
  };
  writeJeePhysicsProgress(next);
  return next;
}
