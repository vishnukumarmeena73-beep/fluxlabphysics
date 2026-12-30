import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import {
  JEE_PHYSICS_YEAR_OPTIONS,
  clearJeeQuestionAttempt,
  getAdjacentJeeChapters,
  getJeeChapterBySlug,
  readJeePhysicsProgress,
  recordJeeQuestionAttempt,
  toggleJeeBookmark,
  type JeePhysicsProgressState,
  type JeePhysicsQuestion,
} from '../data/jeePhysicsChapters';
import {
  formatPhysicsSolution,
  renderJeeSolutionLineHtml,
} from '../utils/formatJeeSolution';
import {
  checkNumericalAnswer,
  formatJeeShiftBadge,
  parseJeeOptionValue,
  parseOfficialMcqKeys,
  renderJeePhysicsMath,
} from '../utils/jeePhysicsMath';

export interface JeePhysicsChapterPageProps {
  slug: string;
}

type TypeFilter = 'ALL' | 'MCQ' | 'NUMERICAL';
type DifficultyFilter = 'ALL' | 'EASY' | 'MEDIUM' | 'HARD';
type StatusFilter = 'ALL' | 'UNSOLVED' | 'SOLVED' | 'BOOKMARKED';

const PAGE_SIZE = 20;

const DIFFICULTY_BADGE_CLASSES: Record<string, string> = {
  EASY: 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200/80 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-200',
  MEDIUM: 'bg-amber-50 dark:bg-amber-500/15 border-amber-200/80 dark:border-amber-400/30 text-amber-800 dark:text-amber-200',
  HARD: 'bg-rose-50 dark:bg-rose-500/15 border-rose-200/80 dark:border-rose-400/30 text-rose-800 dark:text-rose-200',
};

interface QuestionCardProps {
  question: JeePhysicsQuestion;
  indexNumber: number;
  isBookmarked: boolean;
  attempt: JeePhysicsProgressState['attempts'][string] | undefined;
  katexReadyTick: number;
  onSelectMcq: (q: JeePhysicsQuestion, optionKey: string) => void;
  onSubmitNumerical: (q: JeePhysicsQuestion, rawValue: string) => void;
  onResetAttempt: (q: JeePhysicsQuestion) => void;
  onToggleBookmark: (q: JeePhysicsQuestion) => void;
  onZoomImage: (src: string, alt: string) => void;
}

const JeeQuestionCard: React.FC<QuestionCardProps> = ({
  question,
  indexNumber,
  isBookmarked,
  attempt,
  katexReadyTick,
  onSelectMcq,
  onSubmitNumerical,
  onResetAttempt,
  onToggleBookmark,
  onZoomImage,
}) => {
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [numInput, setNumInput] = useState(() =>
    question.question_type === 'NUMERICAL' ? (attempt?.selectedAnswer ?? '') : '',
  );

  useEffect(() => {
    if (question.question_type === 'NUMERICAL') {
      setNumInput(attempt?.selectedAnswer ?? '');
    }
  }, [attempt?.selectedAnswer, question.question_type]);

  const stemHtml = useMemo(
    () => renderJeePhysicsMath(question.question_text),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.question_text, katexReadyTick],
  );

  const solutionLines = useMemo(() => {
    const { lines } = formatPhysicsSolution(question.solution);
    return lines.map((line) => ({
      ...line,
      html: renderJeeSolutionLineHtml(line.text),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.solution, katexReadyTick]);

  const isDropped = String(question.correct_answer ?? '').trim().toUpperCase() === 'DROPPED';
  const officialMcqKeys = useMemo(
    () => (question.question_type === 'MCQ' ? parseOfficialMcqKeys(question.correct_answer) : []),
    [question.correct_answer, question.question_type],
  );

  const optionEntries = useMemo(() => {
    if (!question.options) return [];
    const order = ['A', 'B', 'C', 'D', 'E'];
    return Object.entries(question.options).sort(([a], [b]) => {
      const ia = order.indexOf(a.toUpperCase());
      const ib = order.indexOf(b.toUpperCase());
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [question.options]);

  const isOutOfSyllabus = question.syllabus_status === 'OUT_OF_SYLLABUS';

  const handleNumSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!numInput.trim()) return;
    onSubmitNumerical(question, numInput.trim());
  };

  return (
    <article
      id={`q-${question.id}`}
      className="rounded-[24px] border border-slate-200/90 dark:border-white/[0.1] bg-white/94 dark:bg-[#0b1222]/84 backdrop-blur-xl shadow-xs p-5 sm:p-6 space-y-5 transition-colors"
    >
      {/* Card Header (strictly NO topic/method spoiler here) */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-900 text-white dark:bg-cyan-400/20 dark:text-cyan-200 dark:border dark:border-cyan-400/40 text-xs font-sans font-bold tabular-nums normal-case">
            Q{indexNumber}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100/95 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold tabular-nums text-slate-700 dark:text-slate-200 normal-case">
            {formatJeeShiftBadge(question.year, question.session, question.shift)}
          </span>
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] font-sans font-bold normal-case ${
              DIFFICULTY_BADGE_CLASSES[question.difficulty] ?? DIFFICULTY_BADGE_CLASSES.MEDIUM
            }`}
          >
            {question.difficulty}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/80 dark:border-indigo-400/30 text-[11px] font-sans font-bold text-indigo-800 dark:text-indigo-200 normal-case">
            {question.question_type}
          </span>
          {isOutOfSyllabus && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100/90 dark:bg-amber-500/20 border border-amber-300/80 dark:border-amber-400/40 text-[11px] font-sans font-bold text-amber-900 dark:text-amber-200 normal-case">
              <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
              Out of Syllabus (Rationalised)
            </span>
          )}
          {isDropped && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20 border border-purple-300 dark:border-purple-400/40 text-[11px] font-sans font-bold text-purple-900 dark:text-purple-200 normal-case">
              Dropped by NTA (Bonus)
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {attempt && (
            <button
              type="button"
              onClick={() => onResetAttempt(question)}
              title="Reset attempt"
              aria-label="Reset attempt"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center border border-slate-200/80 dark:border-white/[0.12] bg-slate-50 dark:bg-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.1] text-slate-500 dark:text-slate-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleBookmark(question)}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-amber-400/20 border-amber-400/60 text-amber-600 dark:text-amber-300'
                : 'bg-slate-50 dark:bg-white/[0.05] border-slate-200/80 dark:border-white/[0.12] text-slate-400 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-300 hover:border-amber-300'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Question Stem */}
      <div
        className="text-[15px] sm:text-[15.5px] leading-[1.75] text-slate-800 dark:text-slate-100 font-sans normal-case break-words"
        dangerouslySetInnerHTML={{ __html: stemHtml }}
      />

      {/* Diagram Container (always crisp white frame so dark-ink diagrams pop in every theme) */}
      {question.diagram && (
        <div className="bg-white p-3 rounded-xl border border-slate-200 max-w-md mx-auto relative group">
          <button
            type="button"
            onClick={() =>
              onZoomImage(`/jee-physics/${question.diagram}`, `Diagram for ${question.id}`)
            }
            className="w-full block cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg"
            title="Click to enlarge diagram"
          >
            <img
              src={`/jee-physics/${question.diagram}`}
              loading="lazy"
              alt="Question diagram"
              className="w-full h-auto max-h-80 object-contain mx-auto rounded"
            />
            <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-slate-900/75 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      )}

      {/* MCQ Options */}
      {question.question_type === 'MCQ' && optionEntries.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {optionEntries.map(([key, rawVal]) => {
            const optKey = key.toUpperCase();
            const parsed = parseJeeOptionValue(rawVal);
            const isSelected = attempt?.selectedAnswer.toUpperCase() === optKey;
            const isOfficialRight = officialMcqKeys.includes(optKey);
            const answered = Boolean(attempt);

            let cardClasses =
              'border-slate-200/90 dark:border-white/[0.12] bg-slate-50/75 dark:bg-white/[0.04] hover:border-cyan-400/70 dark:hover:border-cyan-400/50 hover:bg-cyan-50/40 dark:hover:bg-cyan-500/10 text-slate-800 dark:text-slate-100';
            let badgeClasses =
              'bg-white dark:bg-white/[0.08] border-slate-200 dark:border-white/[0.15] text-slate-700 dark:text-slate-200';

            if (answered) {
              if (isDropped) {
                cardClasses = isSelected
                  ? 'border-purple-400 bg-purple-50/80 dark:bg-purple-500/15 text-purple-950 dark:text-purple-100'
                  : 'border-slate-200/70 dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.02] text-slate-600 dark:text-slate-300';
                badgeClasses = isSelected
                  ? 'bg-purple-600 border-purple-600 text-white'
                  : badgeClasses;
              } else if (isOfficialRight) {
                cardClasses =
                  'border-emerald-500 dark:border-emerald-400 bg-emerald-50/90 dark:bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 shadow-xs';
                badgeClasses = 'bg-emerald-600 border-emerald-600 text-white';
              } else if (isSelected && !isOfficialRight) {
                cardClasses =
                  'border-rose-500 dark:border-rose-400 bg-rose-50/90 dark:bg-rose-500/15 text-rose-950 dark:text-rose-100 shadow-xs';
                badgeClasses = 'bg-rose-600 border-rose-600 text-white';
              } else {
                cardClasses =
                  'border-slate-200/70 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02] text-slate-500 dark:text-slate-400';
              }
            }

            return (
              <button
                key={optKey}
                type="button"
                onClick={() => onSelectMcq(question, optKey)}
                className={`group rounded-2xl border px-3.5 py-3 text-left flex items-start gap-3 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${cardClasses}`}
              >
                <span
                  className={`w-7 h-7 rounded-full border text-xs font-sans font-bold inline-flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeClasses}`}
                >
                  {optKey}
                </span>

                <div className="min-w-0 flex-1 space-y-2 normal-case">
                  {parsed.text && (
                    <div
                      className="text-sm leading-relaxed break-words"
                      dangerouslySetInnerHTML={{
                        __html: renderJeePhysicsMath(parsed.text),
                      }}
                    />
                  )}
                  {parsed.imagePath && (
                    <div className="bg-white p-2 rounded-lg border border-slate-200 max-w-xs">
                      <img
                        src={`/jee-physics/${parsed.imagePath}`}
                        loading="lazy"
                        alt={`Option ${optKey}`}
                        className="w-full h-auto max-h-40 object-contain mx-auto"
                      />
                    </div>
                  )}
                </div>

                {answered && !isDropped && isOfficialRight && (
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1"
                    aria-label="Correct option"
                  />
                )}
                {answered && !isDropped && isSelected && !isOfficialRight && (
                  <XCircle
                    className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1"
                    aria-label="Incorrect option"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* MCQ Feedback Line */}
      {question.question_type === 'MCQ' && attempt && (
        <div
          className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-sans font-semibold flex flex-wrap items-center justify-between gap-2 border normal-case ${
            isDropped
              ? 'bg-purple-50 dark:bg-purple-500/15 border-purple-200 dark:border-purple-400/30 text-purple-900 dark:text-purple-200'
              : attempt.status === 'correct'
                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-400/30 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-400/30 text-rose-900 dark:text-rose-200'
          }`}
        >
          <span>
            {isDropped
              ? 'This question was officially dropped by NTA (Bonus marks awarded to all).'
              : attempt.status === 'correct'
                ? `Correct! Official NTA key: ${question.correct_answer}`
                : `Incorrect (you chose ${attempt.selectedAnswer}). Official NTA key: ${question.correct_answer}`}
          </span>
          {officialMcqKeys.length > 1 && !isDropped && (
            <span className="text-[11px] font-medium opacity-90">
              Multi-key accepted: {officialMcqKeys.join(' or ')}
            </span>
          )}
        </div>
      )}

      {/* Numerical Input */}
      {question.question_type === 'NUMERICAL' && (
        <div className="space-y-3">
          <form onSubmit={handleNumSubmit} className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              inputMode="decimal"
              value={numInput}
              onChange={(e) => setNumInput(e.target.value)}
              placeholder="Enter numeric value…"
              aria-label={`Numerical answer for question ${indexNumber}`}
              className="w-full sm:w-56 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.15] bg-white dark:bg-white/[0.05] text-sm font-mono tabular-nums text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-sans font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              Check Answer
            </button>
          </form>

          {attempt && (
            <div
              className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-sans font-semibold flex items-center gap-2 border normal-case ${
                attempt.status === 'correct'
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-400/30 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-400/30 text-rose-900 dark:text-rose-200'
              }`}
            >
              {attempt.status === 'correct' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="tabular-nums">
                {attempt.status === 'correct'
                  ? `Correct! Official answer: ${question.correct_answer}`
                  : `Not quite (entered: ${attempt.selectedAnswer}). Official answer: ${question.correct_answer}`}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Solution Drawer Toggle */}
      <div className="pt-2 border-t border-slate-100 dark:border-white/[0.08]">
        <button
          type="button"
          onClick={() => setSolutionOpen((prev) => !prev)}
          aria-expanded={solutionOpen}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200/90 dark:border-white/[0.12] bg-slate-50/90 dark:bg-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.1] text-xs font-sans font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
        >
          <span>{solutionOpen ? 'Hide Solution' : 'Show Solution'}</span>
          {solutionOpen ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>

        {solutionOpen && (
          <div className="mt-3 rounded-2xl border border-cyan-200/70 dark:border-cyan-400/25 bg-cyan-50/45 dark:bg-cyan-950/20 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans normal-case">
              {question.topic && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.12] text-slate-700 dark:text-slate-200 font-semibold">
                  Topic: {question.topic}
                </span>
              )}
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-200 font-bold tabular-nums">
                Official Answer: {question.correct_answer}
              </span>
            </div>
            <div className="space-y-2.5 mt-3 text-[15px] leading-7 text-slate-800 dark:text-slate-100 font-sans normal-case break-words">
              {solutionLines.map((line, lineIdx) => (
                <div
                  key={lineIdx}
                  className={
                    line.isConclusion
                      ? 'border-l-2 border-emerald-500 bg-emerald-500/8 pl-3 pr-2 py-1.5 rounded-r-md font-medium text-emerald-950 dark:text-emerald-100 overflow-x-auto overflow-y-hidden'
                      : line.isEquationHeavy
                        ? 'pl-3 py-0.5 border-l-2 border-slate-500/30 overflow-x-auto overflow-y-hidden'
                        : undefined
                  }
                  dangerouslySetInnerHTML={{ __html: line.html }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export const JeePhysicsChapterPage: React.FC<JeePhysicsChapterPageProps> = ({ slug }) => {
  const [searchParams] = useSearchParams();
  const chapterMeta = getJeeChapterBySlug(slug);
  const { prev: prevChapter, next: nextChapter } = getAdjacentJeeChapters(slug);

  const [questions, setQuestions] = useState<JeePhysicsQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeSyllabusOnly, setActiveSyllabusOnly] = useState(true);
  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(() =>
    searchParams.get('status') === 'bookmarked' ? 'BOOKMARKED' : 'ALL',
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [progress, setProgress] = useState<JeePhysicsProgressState>(() =>
    readJeePhysicsProgress(),
  );
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);
  const [katexReadyTick, setKatexReadyTick] = useState(0);

  // Sync status filter if user clicks into a chapter with ?status=bookmarked
  useEffect(() => {
    if (searchParams.get('status') === 'bookmarked') {
      setStatusFilter('BOOKMARKED');
    } else {
      setStatusFilter('ALL');
    }
  }, [slug, searchParams]);

  // Ensure equations re-render once CDN KaTeX finishes initializing (if initially deferred)
  useEffect(() => {
    if (typeof window === 'undefined' || window.katex) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (window.katex) {
        setKatexReadyTick((t) => t + 1);
        window.clearInterval(timer);
      } else if (attempts >= 30) {
        window.clearInterval(timer);
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, []);

  // Close lightbox on Escape
  useEffect(() => {
    if (!zoomedImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedImage]);

  // Fetch only this chapter's JSON on mount / slug change
  const loadChapter = () => {
    if (!chapterMeta) {
      setLoading(false);
      setError(`Chapter "${slug}" was not found in the JEE Main Physics archive.`);
      return;
    }
    setLoading(true);
    setError(null);
    setVisibleCount(PAGE_SIZE);

    fetch(`/jee-physics/${chapterMeta.file}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load chapter data (HTTP ${res.status})`);
        return res.json() as Promise<JeePhysicsQuestion[]>;
      })
      .then((data) => {
        setQuestions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unable to load chapter questions.');
        setLoading(false);
      });
  };

  useEffect(() => {
    setProgress(readJeePhysicsProgress());
    loadChapter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // Reset pagination whenever filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeSyllabusOnly, yearFilter, typeFilter, difficultyFilter, statusFilter]);

  const availableYears = useMemo(() => {
    const present = new Set(questions.map((q) => q.year));
    const ordered = JEE_PHYSICS_YEAR_OPTIONS.filter((y) => present.has(y));
    // Include any unexpected year sorted newest first
    const extras = [...present]
      .filter((y) => !JEE_PHYSICS_YEAR_OPTIONS.includes(y))
      .sort((a, b) => b - a);
    return [...extras, ...ordered];
  }, [questions]);

  const outOfSyllabusCount = useMemo(
    () => questions.filter((q) => q.syllabus_status === 'OUT_OF_SYLLABUS').length,
    [questions],
  );

  const chapterSolvedCount = useMemo(
    () => questions.filter((q) => Boolean(progress.attempts[q.id])).length,
    [questions, progress.attempts],
  );

  const chapterBookmarkCount = useMemo(
    () => questions.filter((q) => progress.bookmarks.includes(q.id)).length,
    [questions, progress.bookmarks],
  );

  const bookmarkSet = useMemo(() => new Set(progress.bookmarks), [progress.bookmarks]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (activeSyllabusOnly && q.syllabus_status === 'OUT_OF_SYLLABUS') return false;
      if (yearFilter !== 'ALL' && String(q.year) !== yearFilter) return false;
      if (typeFilter !== 'ALL' && q.question_type !== typeFilter) return false;
      if (difficultyFilter !== 'ALL' && q.difficulty !== difficultyFilter) return false;

      if (statusFilter === 'SOLVED' && !progress.attempts[q.id]) return false;
      if (statusFilter === 'UNSOLVED' && progress.attempts[q.id]) return false;
      if (statusFilter === 'BOOKMARKED' && !bookmarkSet.has(q.id)) return false;

      return true;
    });
  }, [
    questions,
    activeSyllabusOnly,
    yearFilter,
    typeFilter,
    difficultyFilter,
    statusFilter,
    progress.attempts,
    bookmarkSet,
  ]);

  const visibleQuestions = useMemo(
    () => filteredQuestions.slice(0, visibleCount),
    [filteredQuestions, visibleCount],
  );

  const hasNonDefaultFilters =
    !activeSyllabusOnly ||
    yearFilter !== 'ALL' ||
    typeFilter !== 'ALL' ||
    difficultyFilter !== 'ALL' ||
    statusFilter !== 'ALL';

  const resetFilters = () => {
    setActiveSyllabusOnly(true);
    setYearFilter('ALL');
    setTypeFilter('ALL');
    setDifficultyFilter('ALL');
    setStatusFilter('ALL');
  };

  const handleSelectMcq = (q: JeePhysicsQuestion, optionKey: string) => {
    const isDropped = String(q.correct_answer ?? '').trim().toUpperCase() === 'DROPPED';
    const keys = parseOfficialMcqKeys(q.correct_answer);
    const status = isDropped
      ? 'dropped'
      : keys.includes(optionKey.toUpperCase())
        ? 'correct'
        : 'wrong';
    const next = recordJeeQuestionAttempt(progress, slug, q.id, {
      status,
      selectedAnswer: optionKey.toUpperCase(),
      updatedAt: Date.now(),
    });
    setProgress(next);
  };

  const handleSubmitNumerical = (q: JeePhysicsQuestion, rawValue: string) => {
    const isCorrect = checkNumericalAnswer(rawValue, q.correct_answer);
    const next = recordJeeQuestionAttempt(progress, slug, q.id, {
      status: isCorrect ? 'correct' : 'wrong',
      selectedAnswer: rawValue.trim(),
      updatedAt: Date.now(),
    });
    setProgress(next);
  };

  const handleResetAttempt = (q: JeePhysicsQuestion) => {
    setProgress(clearJeeQuestionAttempt(progress, slug, q.id));
  };

  const handleToggleBookmark = (q: JeePhysicsQuestion) => {
    setProgress(toggleJeeBookmark(progress, slug, q.id));
  };

  const activeSyllabusTotal = questions.length - outOfSyllabusCount;
  const pctDenom = activeSyllabusTotal || questions.length || 1;
  const solvedPct = Math.min(100, Math.round((chapterSolvedCount / pctDenom) * 100));

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full bg-transparent text-slate-900 dark:text-slate-100 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/jee-physics"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to JEE Main Physics Bank</span>
          </Link>
          {chapterMeta && (
            <span className="text-xs font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              Chapter {chapterMeta.order} of 28
            </span>
          )}
        </div>

        {/* Chapter Header */}
        <header className="rounded-[24px] border border-slate-200/90 dark:border-white/[0.12] bg-white/94 dark:bg-[#0b1222]/84 backdrop-blur-xl p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2 min-w-0">
              {chapterMeta && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200/80 dark:border-cyan-400/30 text-[11px] font-sans font-bold tabular-nums text-cyan-800 dark:text-cyan-200 normal-case">
                    Class {chapterMeta.classLevel} · NCERT Ch {String(chapterMeta.ncertNum).padStart(2, '0')}
                  </span>
                  {outOfSyllabusCount > 0 && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-400/30 text-[11px] font-sans font-semibold tabular-nums text-amber-800 dark:text-amber-200 normal-case">
                      {outOfSyllabusCount} Rationalised / Out of Syllabus
                    </span>
                  )}
                </div>
              )}
              <h1
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                {chapterMeta ? chapterMeta.chapter : 'JEE Main Physics Chapter'}
              </h1>
            </div>

            {!loading && !error && (
              <div className="shrink-0 sm:min-w-[200px] space-y-1.5 text-xs font-sans tabular-nums">
                <div className="flex items-center justify-between gap-2 text-slate-600 dark:text-slate-300 font-semibold">
                  <span>
                    Solved: <strong className="text-slate-900 dark:text-white">{chapterSolvedCount}</strong>
                  </span>
                  <span>
                    Bookmarks: <strong className="text-amber-600 dark:text-amber-300">{chapterBookmarkCount}</strong>
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/[0.1] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300"
                    style={{ width: `${solvedPct}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Sticky Filter Bar */}
        {!error && (
          <nav
            aria-label="Question filters"
            className="sticky top-14 lg:top-16 z-20 rounded-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/92 dark:bg-[#091020]/90 backdrop-blur-xl shadow-sm p-3 sm:p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Active Syllabus Only Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={activeSyllabusOnly}
                onClick={() => setActiveSyllabusOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-sans font-bold transition-all cursor-pointer normal-case ${
                  activeSyllabusOnly
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300/80 dark:border-emerald-400/40 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-500/15 border-amber-300/80 dark:border-amber-400/40 text-amber-900 dark:text-amber-200'
                }`}
              >
                <span
                  className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                    activeSyllabusOnly ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-amber-500/70'
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                      activeSyllabusOnly ? 'translate-x-3.5' : 'translate-x-0.5'
                    }`}
                  />
                </span>
                <span>
                  Active Syllabus Only {activeSyllabusOnly ? '(ON)' : '(Showing All)'}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {/* Year Dropdown */}
                <label className="sr-only" htmlFor="jee-year-filter">
                  Filter by year
                </label>
                <select
                  id="jee-year-filter"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-full border border-slate-200/90 dark:border-white/[0.14] bg-slate-50 dark:bg-[#0f172a] text-xs font-sans font-bold tabular-nums text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
                >
                  <option value="ALL">All Years</option>
                  {availableYears.map((y) => (
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  ))}
                </select>

                <span className="text-xs font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                  {filteredQuestions.length} matching
                </span>

                {hasNonDefaultFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-sans font-bold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-500/15 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Filter Pill Rows */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-slate-100 dark:border-white/[0.08]">
              {/* Type Pills */}
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Question type">
                <span className="text-[11px] font-sans font-semibold text-slate-400 mr-1">Type:</span>
                {(['ALL', 'MCQ', 'NUMERICAL'] as TypeFilter[]).map((t) => {
                  const active = typeFilter === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTypeFilter(t)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-sans font-bold transition-colors cursor-pointer normal-case ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                          : 'bg-slate-100/90 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/[0.1]'
                      }`}
                    >
                      {t === 'ALL' ? 'All' : t === 'MCQ' ? 'MCQ' : 'Numerical'}
                    </button>
                  );
                })}
              </div>

              {/* Difficulty Pills */}
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Difficulty">
                <span className="text-[11px] font-sans font-semibold text-slate-400 mr-1">Difficulty:</span>
                {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as DifficultyFilter[]).map((d) => {
                  const active = difficultyFilter === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficultyFilter(d)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-sans font-bold transition-colors cursor-pointer normal-case ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                          : 'bg-slate-100/90 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/[0.1]'
                      }`}
                    >
                      {d === 'ALL' ? 'All' : d}
                    </button>
                  );
                })}
              </div>

              {/* Status Pills */}
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Question status">
                <span className="text-[11px] font-sans font-semibold text-slate-400 mr-1">Status:</span>
                {(
                  [
                    { id: 'ALL', label: 'All' },
                    { id: 'UNSOLVED', label: 'Unsolved' },
                    { id: 'SOLVED', label: 'Solved' },
                    { id: 'BOOKMARKED', label: 'Bookmarked' },
                  ] as Array<{ id: StatusFilter; label: string }>
                ).map((s) => {
                  const active = statusFilter === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStatusFilter(s.id)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-sans font-bold transition-colors cursor-pointer normal-case ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                          : 'bg-slate-100/90 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/[0.1]'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>
        )}

        {/* Loading / Error / Questions Feed */}
        {loading ? (
          <div className="space-y-4" aria-busy="true">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-[24px] border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-[#0b1222]/60 p-6 animate-pulse space-y-4"
              >
                <div className="flex gap-2">
                  <div className="h-6 w-12 rounded-full bg-slate-200 dark:bg-white/10" />
                  <div className="h-6 w-32 rounded-full bg-slate-200 dark:bg-white/10" />
                  <div className="h-6 w-16 rounded-full bg-slate-200 dark:bg-white/10" />
                </div>
                <div className="h-4 w-full rounded bg-slate-200 dark:bg-white/10" />
                <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-white/10" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <div className="h-12 rounded-2xl bg-slate-200 dark:bg-white/10" />
                  <div className="h-12 rounded-2xl bg-slate-200 dark:bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-[24px] border border-rose-300/70 dark:border-rose-500/40 bg-rose-50/92 dark:bg-rose-950/40 backdrop-blur-md p-8 text-center space-y-3">
            <p className="text-base font-bold text-rose-900 dark:text-rose-200">
              Unable to load chapter questions
            </p>
            <p className="text-xs sm:text-sm text-rose-700 dark:text-rose-300">{error}</p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {chapterMeta && (
                <button
                  type="button"
                  onClick={loadChapter}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Retry
                </button>
              )}
              <Link
                to="/jee-physics"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rose-300 dark:border-rose-500/40 bg-white dark:bg-white/[0.06] text-rose-900 dark:text-rose-100 text-xs font-bold"
              >
                All Chapters
              </Link>
            </div>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="rounded-[24px] border border-slate-200/90 dark:border-white/[0.1] bg-white/94 dark:bg-[#0b1222]/84 backdrop-blur-xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-slate-900 dark:text-white">
              No questions match your selected filters
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {activeSyllabusOnly && outOfSyllabusCount > 0
                ? 'Try toggling off "Active Syllabus Only" or resetting the filters above.'
                : 'Reset filters to view all questions in this chapter.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleQuestions.map((q, idx) => (
              <JeeQuestionCard
                key={q.id}
                question={q}
                indexNumber={idx + 1}
                isBookmarked={bookmarkSet.has(q.id)}
                attempt={progress.attempts[q.id]}
                katexReadyTick={katexReadyTick}
                onSelectMcq={handleSelectMcq}
                onSubmitNumerical={handleSubmitNumerical}
                onResetAttempt={handleResetAttempt}
                onToggleBookmark={handleToggleBookmark}
                onZoomImage={(src, alt) => setZoomedImage({ src, alt })}
              />
            ))}

            {/* Pagination / Load More */}
            <div className="pt-2 flex flex-col items-center gap-3">
              <p className="text-xs font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                Showing {visibleQuestions.length} of {filteredQuestions.length} questions
              </p>
              {visibleCount < filteredQuestions.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-sans font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    Load More ({Math.min(PAGE_SIZE, filteredQuestions.length - visibleCount)} more)
                  </span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Bottom Prev / Next Chapter Navigation */}
        {(prevChapter || nextChapter) && (
          <nav
            aria-label="Adjacent chapters"
            className="pt-6 border-t border-slate-200/80 dark:border-white/[0.1] grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {prevChapter ? (
              <Link
                to={`/jee-physics/${prevChapter.urlSlug}`}
                className="group rounded-2xl border border-slate-200/90 dark:border-white/[0.1] bg-white/92 dark:bg-[#0b1222]/80 backdrop-blur-xl p-4 hover:border-cyan-400/60 transition-all flex items-center gap-3"
              >
                <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] font-sans font-bold text-slate-400">
                    Previous · Class {prevChapter.classLevel} Ch {prevChapter.ncertNum}
                  </span>
                  <span className="block text-sm font-bold text-slate-900 dark:text-white truncate">
                    {prevChapter.chapter}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextChapter && (
              <Link
                to={`/jee-physics/${nextChapter.urlSlug}`}
                className="group rounded-2xl border border-slate-200/90 dark:border-white/[0.1] bg-white/92 dark:bg-[#0b1222]/80 backdrop-blur-xl p-4 hover:border-cyan-400/60 transition-all flex items-center justify-end gap-3 text-right"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-sans font-bold text-slate-400">
                    Next · Class {nextChapter.classLevel} Ch {nextChapter.ncertNum}
                  </span>
                  <span className="block text-sm font-bold text-slate-900 dark:text-white truncate">
                    {nextChapter.chapter}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}
      </div>

      {/* Diagram Zoom Lightbox */}
      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged question diagram"
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-2xl p-4 sm:p-6 shadow-2xl border border-slate-200"
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Close diagram preview"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              className="w-full h-auto max-h-[78vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};
