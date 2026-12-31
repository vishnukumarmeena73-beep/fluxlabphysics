import { parseJeeOptionValue, renderJeePhysicsMath } from './jeePhysicsMath';

export type JeeCbtSubjectId = 'physics' | 'chemistry' | 'mathematics';
export type JeeCbtMode = 'full' | 'subject' | 'topic';
export type JeeCbtSection = 'A' | 'B';
export type JeeCbtYearFilter = 'all' | 'recent' | string;

export interface JeeCbtSubjectConfig {
  id: JeeCbtSubjectId;
  label: string;
  shortLabel: string;
  basePath: string;
  accentHex: string;
  pillBg: string;
  pillText: string;
}

export const JEE_CBT_SUBJECTS: Record<JeeCbtSubjectId, JeeCbtSubjectConfig> = {
  physics: {
    id: 'physics',
    label: 'Physics',
    shortLabel: 'PHY',
    basePath: '/jee-physics/',
    accentHex: '#0284c7',
    pillBg: 'bg-sky-50 dark:bg-sky-500/15 border-sky-200 dark:border-sky-400/30',
    pillText: 'text-sky-800 dark:text-sky-200',
  },
  chemistry: {
    id: 'chemistry',
    label: 'Chemistry',
    shortLabel: 'CHEM',
    basePath: '/chemistry/jee-chemistry/',
    accentHex: '#0d9488',
    pillBg: 'bg-teal-50 dark:bg-teal-500/15 border-teal-200 dark:border-teal-400/30',
    pillText: 'text-teal-800 dark:text-teal-200',
  },
  mathematics: {
    id: 'mathematics',
    label: 'Mathematics',
    shortLabel: 'MATH',
    basePath: '/mathematics/jee-mathematics/',
    accentHex: '#4f46e5',
    pillBg: 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-400/30',
    pillText: 'text-indigo-800 dark:text-indigo-200',
  },
};

export const JEE_CBT_SUBJECT_ORDER: JeeCbtSubjectId[] = [
  'physics',
  'chemistry',
  'mathematics',
];

export interface JeeCbtChapterEntry {
  chapter: string;
  file: string;
  count: number;
  in_syllabus: number;
  out_of_syllabus: number;
  diagrams: number;
}

export interface JeeCbtManifest {
  subject: JeeCbtSubjectId;
  label: string;
  total_questions: number;
  total_chapters: number;
  total_shifts: number;
  total_diagrams: number;
  years: Record<string, number>;
  chapters: JeeCbtChapterEntry[];
}

export interface JeeCbtQuestion {
  /** Composite unique key across all subjects (e.g. "physics:jm26_apr02_s1_p01") */
  uid: string;
  id: string;
  subject: JeeCbtSubjectId;
  subjectBasePath: string;
  chapter: string;
  chapterFile: string;
  topic: string;
  year: number;
  session: string;
  shift: string;
  question_type: 'MCQ' | 'NUMERICAL';
  difficulty: string;
  syllabus_status: 'IN_SYLLABUS' | 'OUT_OF_SYLLABUS';
  question_text: string;
  options: Record<string, string> | null;
  correct_answer: string;
  solution: string;
  /** Resolved root-relative diagram URL, or null */
  diagramUrl: string | null;
  /** Original relative diagram path */
  diagram: string | null;
  /** Assigned section in an active test paper */
  section: JeeCbtSection;
  /** 1-based question number displayed within its subject tab */
  displayNumber: number;
}

interface RawChapterJsonQuestion {
  id?: string;
  chapter?: string;
  topic?: string;
  year?: number | string;
  session?: string;
  shift?: string;
  question_type?: string;
  difficulty?: string;
  syllabus_status?: string;
  syllabusStatus?: string;
  question_text?: string;
  options?: Record<string, string> | null;
  correct_answer?: string | number;
  solution?: string;
  diagram?: string | null;
}

interface RawManifestChapter {
  chapter?: string;
  file?: string;
  count?: number;
  in_syllabus?: number;
  out_of_syllabus?: number;
  diagrams?: number;
}

interface RawManifest {
  total_questions?: number;
  total_chapters?: number;
  total_shifts?: number;
  total_diagrams?: number;
  years?: Record<string, number>;
  chapters?: RawManifestChapter[];
}

// In-memory session caches so switching modes or retrying tests is instant
const manifestCache = new Map<JeeCbtSubjectId, JeeCbtManifest>();
const chapterCache = new Map<string, JeeCbtQuestion[]>();

export function resolveSubjectAssetUrl(
  basePath: string,
  relativePath: string | null | undefined,
): string | null {
  if (!relativePath) return null;
  const trimmed = String(relativePath).trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')) {
    return trimmed;
  }
  const cleanBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${cleanBase}${trimmed.replace(/^\/+/, '')}`;
}

export function resolveCbtOptionValue(
  rawValue: string,
  subjectBasePath: string,
): { text: string; imageUrl: string | null } {
  const parsed = parseJeeOptionValue(rawValue);
  return {
    text: parsed.text,
    imageUrl: parsed.imagePath
      ? resolveSubjectAssetUrl(subjectBasePath, parsed.imagePath)
      : null,
  };
}

function normalizeQuestion(
  raw: RawChapterJsonQuestion,
  subject: JeeCbtSubjectId,
  chapterName: string,
  chapterFile: string,
): JeeCbtQuestion | null {
  const id = String(raw.id ?? '').trim();
  if (!id) return null;

  const cfg = JEE_CBT_SUBJECTS[subject];
  const rawType = String(raw.question_type ?? 'MCQ').trim().toUpperCase();
  const qType: 'MCQ' | 'NUMERICAL' =
    rawType === 'NUMERICAL' || rawType === 'INTEGER' || !raw.options
      ? 'NUMERICAL'
      : 'MCQ';

  const rawStatus = String(raw.syllabus_status ?? raw.syllabusStatus ?? 'IN_SYLLABUS')
    .trim()
    .toUpperCase();
  const syllabusStatus: 'IN_SYLLABUS' | 'OUT_OF_SYLLABUS' =
    rawStatus === 'OUT_OF_SYLLABUS' ? 'OUT_OF_SYLLABUS' : 'IN_SYLLABUS';

  const diagramRaw = raw.diagram ? String(raw.diagram).trim() : null;
  const yearNum = Number(raw.year);

  return {
    uid: `${subject}:${id}`,
    id,
    subject,
    subjectBasePath: cfg.basePath,
    chapter: String(raw.chapter ?? chapterName).trim(),
    chapterFile,
    topic: String(raw.topic ?? '').trim(),
    year: Number.isFinite(yearNum) && yearNum > 0 ? yearNum : 0,
    session: String(raw.session ?? '').trim(),
    shift: String(raw.shift ?? '').trim(),
    question_type: qType,
    difficulty: String(raw.difficulty ?? 'MEDIUM').trim().toUpperCase(),
    syllabus_status: syllabusStatus,
    question_text: String(raw.question_text ?? '').trim(),
    options: raw.options && typeof raw.options === 'object' ? raw.options : null,
    correct_answer: String(raw.correct_answer ?? '').trim(),
    solution: String(raw.solution ?? '').trim(),
    diagram: diagramRaw,
    diagramUrl: resolveSubjectAssetUrl(cfg.basePath, diagramRaw),
    section: qType === 'NUMERICAL' ? 'B' : 'A',
    displayNumber: 1,
  };
}

export async function fetchJeeCbtManifest(
  subject: JeeCbtSubjectId,
  forceRefresh = false,
): Promise<JeeCbtManifest> {
  if (!forceRefresh && manifestCache.has(subject)) {
    return manifestCache.get(subject)!;
  }
  const cfg = JEE_CBT_SUBJECTS[subject];
  const url = `${cfg.basePath}index.json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Could not load ${cfg.label} index (HTTP ${res.status})`);
  }
  const raw = (await res.json()) as RawManifest;
  const chapters: JeeCbtChapterEntry[] = Array.isArray(raw.chapters)
    ? raw.chapters
        .filter((c) => Boolean(c.chapter && c.file))
        .map((c) => {
          const count = Number(c.count ?? 0);
          return {
            chapter: String(c.chapter).trim(),
            file: String(c.file).trim().replace(/^\/+/, ''),
            count,
            in_syllabus: typeof c.in_syllabus === 'number' ? c.in_syllabus : count,
            out_of_syllabus: typeof c.out_of_syllabus === 'number' ? c.out_of_syllabus : 0,
            diagrams: typeof c.diagrams === 'number' ? c.diagrams : 0,
          };
        })
        .sort((a, b) => a.chapter.localeCompare(b.chapter))
    : [];

  const totalQuestions =
    typeof raw.total_questions === 'number'
      ? raw.total_questions
      : chapters.reduce((acc, c) => acc + c.count, 0);

  const manifest: JeeCbtManifest = {
    subject,
    label: cfg.label,
    total_questions: totalQuestions,
    total_chapters: typeof raw.total_chapters === 'number' ? raw.total_chapters : chapters.length,
    total_shifts: typeof raw.total_shifts === 'number' ? raw.total_shifts : 0,
    total_diagrams:
      typeof raw.total_diagrams === 'number'
        ? raw.total_diagrams
        : chapters.reduce((acc, c) => acc + c.diagrams, 0),
    years: raw.years && typeof raw.years === 'object' ? raw.years : {},
    chapters,
  };

  manifestCache.set(subject, manifest);
  return manifest;
}

export async function fetchJeeCbtChapter(
  subject: JeeCbtSubjectId,
  chapterFile: string,
  chapterName: string,
): Promise<JeeCbtQuestion[]> {
  const cleanFile = chapterFile.replace(/^\/+/, '');
  const cacheKey = `${subject}:${cleanFile}`;
  if (chapterCache.has(cacheKey)) {
    return chapterCache.get(cacheKey)!;
  }

  const cfg = JEE_CBT_SUBJECTS[subject];
  const url = `${cfg.basePath}${cleanFile}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Could not load ${cfg.label} chapter "${chapterName}" (HTTP ${res.status})`);
  }
  const rawList = (await res.json()) as RawChapterJsonQuestion[];
  const normalized: JeeCbtQuestion[] = [];
  const seen = new Set<string>();
  if (Array.isArray(rawList)) {
    for (const item of rawList) {
      const q = normalizeQuestion(item, subject, chapterName, cleanFile);
      if (q && !seen.has(q.uid)) {
        seen.add(q.uid);
        normalized.push(q);
      }
    }
  }
  chapterCache.set(cacheKey, normalized);
  return normalized;
}

async function fetchChaptersWithConcurrency(
  subject: JeeCbtSubjectId,
  chapters: JeeCbtChapterEntry[],
  concurrency = 6,
  onProgress?: (done: number, total: number) => void,
): Promise<{ questions: JeeCbtQuestion[]; failedChapters: string[] }> {
  const results: JeeCbtQuestion[] = [];
  const failedChapters: string[] = [];
  let index = 0;
  let completed = 0;

  async function worker() {
    while (index < chapters.length) {
      const currentIdx = index;
      index += 1;
      const ch = chapters[currentIdx];
      try {
        const list = await fetchJeeCbtChapter(subject, ch.file, ch.chapter);
        results.push(...list);
      } catch {
        failedChapters.push(ch.chapter);
      } finally {
        completed += 1;
        onProgress?.(completed, chapters.length);
      }
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, Math.max(1, chapters.length)) },
    () => worker(),
  );
  await Promise.all(workers);

  // Deduplicate defensively across chapters
  const uniqueMap = new Map<string, JeeCbtQuestion>();
  for (const q of results) {
    if (!uniqueMap.has(q.uid)) {
      uniqueMap.set(q.uid, q);
    }
  }
  return { questions: Array.from(uniqueMap.values()), failedChapters };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Picks `targetCount` questions using round-robin across shuffled chapters
 * so mocks cover the syllabus broadly with zero duplicate IDs.
 */
function pickBalancedByChapter(
  pool: JeeCbtQuestion[],
  targetCount: number,
  excludeUids: Set<string>,
): JeeCbtQuestion[] {
  if (targetCount <= 0 || pool.length === 0) return [];
  const byChapter = new Map<string, JeeCbtQuestion[]>();
  for (const q of pool) {
    if (excludeUids.has(q.uid)) continue;
    const key = q.chapter || '__general__';
    const list = byChapter.get(key) ?? [];
    list.push(q);
    byChapter.set(key, list);
  }

  const buckets = shuffle(
    Array.from(byChapter.values()).map((items) => shuffle(items)),
  );
  const picked: JeeCbtQuestion[] = [];
  let round = 0;

  while (picked.length < targetCount) {
    let addedInRound = false;
    for (const bucket of buckets) {
      if (picked.length >= targetCount) break;
      if (round < bucket.length) {
        const candidate = bucket[round];
        if (!excludeUids.has(candidate.uid)) {
          excludeUids.add(candidate.uid);
          picked.push(candidate);
          addedInRound = true;
        }
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return picked;
}

function matchesFilters(
  q: JeeCbtQuestion,
  activeSyllabusOnly: boolean,
  yearFilter: JeeCbtYearFilter,
): boolean {
  if (activeSyllabusOnly && q.syllabus_status !== 'IN_SYLLABUS') {
    return false;
  }
  // Exclude dropped questions so mock tests always have cleanly gradable items
  if (q.correct_answer.trim().toUpperCase() === 'DROPPED') {
    return false;
  }
  if (yearFilter === 'recent') {
    if (q.year < 2024 || q.year > 2026) return false;
  } else if (yearFilter !== 'all') {
    const targetYear = Number(yearFilter);
    if (Number.isFinite(targetYear) && q.year !== targetYear) return false;
  }
  return true;
}

function buildSubjectPaperFromPool(
  rawPool: JeeCbtQuestion[],
  desiredMcq: number,
  desiredNum: number,
  activeSyllabusOnly: boolean,
  yearFilter: JeeCbtYearFilter,
  allowYearRelaxation = true,
): { questions: JeeCbtQuestion[]; warning?: string } {
  const targetTotal = desiredMcq + desiredNum;
  let filtered = rawPool.filter((q) => matchesFilters(q, activeSyllabusOnly, yearFilter));
  let warning: string | undefined;

  if (filtered.length < targetTotal && allowYearRelaxation && yearFilter !== 'all') {
    const relaxed = rawPool.filter((q) => matchesFilters(q, activeSyllabusOnly, 'all'));
    if (relaxed.length > filtered.length) {
      // Keep matching-year questions first, fill shortfall from other years
      const preferredUids = new Set(filtered.map((q) => q.uid));
      const extras = relaxed.filter((q) => !preferredUids.has(q.uid));
      const mcqPoolPref = filtered.filter((q) => q.question_type === 'MCQ' && q.options);
      const numPoolPref = filtered.filter((q) => q.question_type === 'NUMERICAL');
      const mcqPoolExtra = extras.filter((q) => q.question_type === 'MCQ' && q.options);
      const numPoolExtra = extras.filter((q) => q.question_type === 'NUMERICAL');

      const used = new Set<string>();
      const mcqs = pickBalancedByChapter(mcqPoolPref, desiredMcq, used);
      if (mcqs.length < desiredMcq) {
        mcqs.push(...pickBalancedByChapter(mcqPoolExtra, desiredMcq - mcqs.length, used));
      }
      const nums = pickBalancedByChapter(numPoolPref, desiredNum, used);
      if (nums.length < desiredNum) {
        nums.push(...pickBalancedByChapter(numPoolExtra, desiredNum - nums.length, used));
      }
      const shortfall = targetTotal - (mcqs.length + nums.length);
      if (shortfall > 0) {
        mcqs.push(...pickBalancedByChapter(mcqPoolPref, shortfall, used));
        const rem = targetTotal - (mcqs.length + nums.length);
        if (rem > 0) mcqs.push(...pickBalancedByChapter(mcqPoolExtra, rem, used));
      }

      const combined = [
        ...mcqs.map((q) => ({ ...q, section: 'A' as JeeCbtSection })),
        ...nums.map((q) => ({ ...q, section: 'B' as JeeCbtSection })),
      ].map((q, idx) => ({ ...q, displayNumber: idx + 1 }));

      return {
        questions: combined,
        warning: `Expanded beyond selected year filter to fill all ${combined.length} questions.`,
      };
    }
  }

  const mcqPool = filtered.filter((q) => q.question_type === 'MCQ' && q.options);
  const numPool = filtered.filter((q) => q.question_type === 'NUMERICAL');
  const used = new Set<string>();

  const pickedMcqs = pickBalancedByChapter(mcqPool, desiredMcq, used);
  const pickedNums = pickBalancedByChapter(numPool, desiredNum, used);

  // Graceful fallback if fewer numericals exist -> top up with MCQs (and vice versa)
  if (pickedNums.length < desiredNum) {
    const extraMcqs = pickBalancedByChapter(mcqPool, desiredNum - pickedNums.length, used);
    pickedMcqs.push(...extraMcqs);
    if (extraMcqs.length > 0) {
      warning = `Selected pool had fewer numericals (${pickedNums.length}); filled remaining slots with MCQs.`;
    }
  }
  if (pickedMcqs.length < desiredMcq) {
    const extraNums = pickBalancedByChapter(numPool, desiredMcq - pickedMcqs.length, used);
    pickedNums.push(...extraNums);
    if (extraNums.length > 0) {
      warning = `Selected pool had fewer MCQs; filled remaining slots with numericals.`;
    }
  }

  const finalQuestions: JeeCbtQuestion[] = [
    ...pickedMcqs.map((q) => ({ ...q, section: 'A' as JeeCbtSection })),
    ...pickedNums.map((q) => ({ ...q, section: 'B' as JeeCbtSection })),
  ].map((q, idx) => ({ ...q, displayNumber: idx + 1 }));

  return { questions: finalQuestions, warning };
}

export interface GenerateCbtPaperOptions {
  mode: JeeCbtMode;
  subject: JeeCbtSubjectId;
  selectedChapterFiles: string[];
  topicQuestionCount: 10 | 15 | 20 | 25;
  activeSyllabusOnly: boolean;
  yearFilter: JeeCbtYearFilter;
  onProgress?: (label: string, pct: number) => void;
}

export interface GeneratedCbtPaper {
  mode: JeeCbtMode;
  title: string;
  subjects: JeeCbtSubjectId[];
  questionsBySubject: Partial<Record<JeeCbtSubjectId, JeeCbtQuestion[]>>;
  durationSeconds: number;
  totalMarks: number;
  totalQuestions: number;
  warnings: string[];
  activeSyllabusOnly: boolean;
  yearFilter: JeeCbtYearFilter;
  selectedChaptersLabel?: string;
}

export async function generateJeeCbtPaper(
  opts: GenerateCbtPaperOptions,
): Promise<GeneratedCbtPaper> {
  const warnings: string[] = [];

  if (opts.mode === 'full') {
    const subjects = JEE_CBT_SUBJECT_ORDER;
    const questionsBySubject: Partial<Record<JeeCbtSubjectId, JeeCbtQuestion[]>> = {};

    for (let sIdx = 0; sIdx < subjects.length; sIdx += 1) {
      const sid = subjects[sIdx];
      const cfg = JEE_CBT_SUBJECTS[sid];
      opts.onProgress?.(`Loading ${cfg.label} chapters…`, Math.round((sIdx / subjects.length) * 100));

      try {
        const manifest = await fetchJeeCbtManifest(sid);
        const { questions: pool, failedChapters } = await fetchChaptersWithConcurrency(
          sid,
          manifest.chapters,
          6,
          (done, total) => {
            const subPct = done / Math.max(1, total);
            const overall = Math.round(((sIdx + subPct) / subjects.length) * 100);
            opts.onProgress?.(`Loading ${cfg.label} (${done}/${total})…`, overall);
          },
        );
        if (failedChapters.length > 0) {
          warnings.push(`${cfg.label}: skipped ${failedChapters.length} unreachable chapter(s).`);
        }
        const built = buildSubjectPaperFromPool(
          pool,
          20,
          5,
          opts.activeSyllabusOnly,
          opts.yearFilter,
          true,
        );
        if (built.warning) warnings.push(`${cfg.label}: ${built.warning}`);
        if (built.questions.length === 0) {
          warnings.push(`${cfg.label}: no questions matched the selected filters.`);
        } else {
          questionsBySubject[sid] = built.questions;
        }
      } catch (err) {
        warnings.push(
          `${cfg.label}: ${err instanceof Error ? err.message : 'temporarily unreachable.'}`,
        );
      }
    }

    const loadedSubjects = subjects.filter(
      (sid) => (questionsBySubject[sid]?.length ?? 0) > 0,
    );
    if (loadedSubjects.length === 0) {
      throw new Error(
        'Unable to load questions from any subject archive right now. Please check your connection and try again.',
      );
    }

    const totalQuestions = loadedSubjects.reduce(
      (sum, sid) => sum + (questionsBySubject[sid]?.length ?? 0),
      0,
    );
    const isFull75 = loadedSubjects.length === 3 && totalQuestions === 75;

    return {
      mode: 'full',
      title: isFull75
        ? 'JEE Main Paper 1 — Full PCM Mock'
        : `JEE Main Mock (${loadedSubjects.map((s) => JEE_CBT_SUBJECTS[s].label).join(' + ')})`,
      subjects: loadedSubjects,
      questionsBySubject,
      durationSeconds: isFull75 ? 180 * 60 : Math.round(totalQuestions * 2.4 * 60),
      totalMarks: totalQuestions * 4,
      totalQuestions,
      warnings,
      activeSyllabusOnly: opts.activeSyllabusOnly,
      yearFilter: opts.yearFilter,
    };
  }

  if (opts.mode === 'subject') {
    const sid = opts.subject;
    const cfg = JEE_CBT_SUBJECTS[sid];
    opts.onProgress?.(`Loading ${cfg.label} manifest…`, 10);
    const manifest = await fetchJeeCbtManifest(sid);
    const { questions: pool, failedChapters } = await fetchChaptersWithConcurrency(
      sid,
      manifest.chapters,
      6,
      (done, total) => {
        opts.onProgress?.(
          `Loading ${cfg.label} (${done}/${total})…`,
          10 + Math.round((done / Math.max(1, total)) * 85),
        );
      },
    );
    if (failedChapters.length > 0) {
      warnings.push(`Skipped ${failedChapters.length} unreachable chapter(s).`);
    }
    const built = buildSubjectPaperFromPool(
      pool,
      20,
      5,
      opts.activeSyllabusOnly,
      opts.yearFilter,
      true,
    );
    if (built.warning) warnings.push(built.warning);
    if (built.questions.length === 0) {
      throw new Error(`No ${cfg.label} questions matched the selected filters.`);
    }

    return {
      mode: 'subject',
      title: `JEE Main ${cfg.label} — Full Subject Mock`,
      subjects: [sid],
      questionsBySubject: { [sid]: built.questions },
      durationSeconds: 60 * 60,
      totalMarks: built.questions.length * 4,
      totalQuestions: built.questions.length,
      warnings,
      activeSyllabusOnly: opts.activeSyllabusOnly,
      yearFilter: opts.yearFilter,
    };
  }

  // Topic / Chapter-Wise Quiz
  const sid = opts.subject;
  const cfg = JEE_CBT_SUBJECTS[sid];
  opts.onProgress?.(`Loading selected ${cfg.label} chapters…`, 15);
  const manifest = await fetchJeeCbtManifest(sid);
  const selectedEntries = manifest.chapters.filter((ch) =>
    opts.selectedChapterFiles.includes(ch.file),
  );
  if (selectedEntries.length === 0) {
    throw new Error('Please select at least one chapter to start a quiz.');
  }

  const { questions: pool, failedChapters } = await fetchChaptersWithConcurrency(
    sid,
    selectedEntries,
    5,
    (done, total) => {
      opts.onProgress?.(
        `Loading chapters (${done}/${total})…`,
        15 + Math.round((done / Math.max(1, total)) * 80),
      );
    },
  );
  if (failedChapters.length > 0) {
    warnings.push(`Could not load: ${failedChapters.join(', ')}.`);
  }

  const desiredTotal = opts.topicQuestionCount;
  const desiredNum = Math.round(desiredTotal * 0.2); // 10->2, 15->3, 20->4, 25->5
  const desiredMcq = desiredTotal - desiredNum;

  const built = buildSubjectPaperFromPool(
    pool,
    desiredMcq,
    desiredNum,
    opts.activeSyllabusOnly,
    opts.yearFilter,
    false,
  );
  if (built.warning) warnings.push(built.warning);
  if (built.questions.length === 0) {
    throw new Error(
      'No questions match the selected chapter and filter combination. Try turning off Active Syllabus Only or widening the Year Range.',
    );
  }
  if (built.questions.length < desiredTotal) {
    warnings.push(
      `Selected chapters only had ${built.questions.length} matching question(s) (requested ${desiredTotal}).`,
    );
  }

  const chaptersLabel =
    selectedEntries.length === 1
      ? selectedEntries[0].chapter
      : `${selectedEntries.length} chapters (${cfg.label})`;

  return {
    mode: 'topic',
    title: `${cfg.label} Topic Quiz — ${chaptersLabel}`,
    subjects: [sid],
    questionsBySubject: { [sid]: built.questions },
    // Exact 2.4 min/question NTA pace (10->24m, 15->36m, 20->48m, 25->60m)
    durationSeconds: Math.round(built.questions.length * 2.4 * 60),
    totalMarks: built.questions.length * 4,
    totalQuestions: built.questions.length,
    warnings,
    activeSyllabusOnly: opts.activeSyllabusOnly,
    yearFilter: opts.yearFilter,
    selectedChaptersLabel: chaptersLabel,
  };
}

/**
 * Renders JEE question text containing mixed prose, KaTeX ($...$, $$...$$),
 * and optional Markdown tables (used heavily in NTA Match-the-List questions).
 */
export function renderCbtQuestionHtml(input: string | null | undefined): string {
  if (!input) return '';
  const normalized = String(input).replace(/\r\n/g, '\n');

  if (!normalized.includes('|')) {
    return renderJeePhysicsMath(normalized);
  }

  const lines = normalized.split('\n');
  const htmlParts: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    const nextLine = i + 1 < lines.length ? lines[i + 1].trim() : '';

    // Detect Markdown table header + separator row
    const isTableStart =
      line.startsWith('|') &&
      line.endsWith('|') &&
      nextLine.startsWith('|') &&
      /^\|\s*[:\-]+\s*(\|\s*[:\-]+\s*)+\|?$/.test(nextLine);

    if (isTableStart) {
      const parseRow = (rowStr: string): string[] =>
        rowStr
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        rows.push(parseRow(lines[i].trim()));
        i += 1;
      }

      const thead = `<thead><tr class="bg-slate-100 text-slate-900">${headers
        .map(
          (h) =>
            `<th class="border border-slate-300 px-3 py-2 text-left text-xs sm:text-sm font-bold">${renderJeePhysicsMath(h)}</th>`,
        )
        .join('')}</tr></thead>`;

      const tbody = `<tbody>${rows
        .map(
          (cells, rIdx) =>
            `<tr class="${rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}">${cells
              .map(
                (c) =>
                  `<td class="border border-slate-300 px-3 py-2 text-xs sm:text-sm align-top">${renderJeePhysicsMath(c)}</td>`,
              )
              .join('')}</tr>`,
        )
        .join('')}</tbody>`;

      htmlParts.push(
        `<div class="my-3 overflow-x-auto"><table class="w-full border-collapse border border-slate-300 text-slate-800">${thead}${tbody}</table></div>`,
      );
      continue;
    }

    // Group non-table lines together
    const textChunk: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      const nxt = i + 1 < lines.length ? lines[i + 1].trim() : '';
      if (
        cur.startsWith('|') &&
        cur.endsWith('|') &&
        nxt.startsWith('|') &&
        /^\|\s*[:\-]+\s*(\|\s*[:\-]+\s*)+\|?$/.test(nxt)
      ) {
        break;
      }
      textChunk.push(lines[i]);
      i += 1;
    }
    const chunkText = textChunk.join('\n').trim();
    if (chunkText) {
      htmlParts.push(renderJeePhysicsMath(chunkText));
    }
  }

  return htmlParts.join('<div class="h-2"></div>');
}
