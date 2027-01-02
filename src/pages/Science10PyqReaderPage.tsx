import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  EyeOff,
  HelpCircle,
  Loader2,
  Lock,
  RotateCcw,
  ScrollText,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  SCIENCE10_PYQ_CHAPTERS,
  getScience10ChapterBySlug,
  type Science10Branch,
  type Science10PyqChapter,
} from '../data/science10PyqCatalog';
import type { PyqBankChapter } from '../data/pyqBankCatalog';
import {
  PyqBookViewer,
  readStoredReaderMode,
  writeStoredReaderMode,
  type ReaderMode,
} from '../components/PyqBookViewer';

export interface Science10PyqReaderPageProps {
  slug: string;
  onBackToBank: () => void;
  onOpenChapter: (slug: string, tab?: 'read' | 'quiz') => void;
}

type ReaderTab = 'read' | 'quiz';
type QuizFilter = 'all' | 'mcq' | 'assertion-reason';

interface Science10QuizTable {
  headers: string[];
  rows: string[][];
}

interface Science10QuizQuestion {
  id: string;
  qnum: number;
  topic: string;
  type: 'mcq' | 'assertion-reason';
  question: string;
  assertion?: string;
  reason?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  source: string;
  keyNote: string;
  diagram?: string;
  table?: Science10QuizTable;
  solution?: string;
}

interface Science10QuizPayload {
  chapterNum: number;
  slug: string;
  title: string;
  branch: Science10Branch;
  yearRange: string;
  totalQuestions: number;
  totalMarks: number;
  quizCount: number;
  mcqCount: number;
  arCount: number;
  diagramCount: number;
  questions: Science10QuizQuestion[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

/* Module-level in-memory cache so revisiting chapters/tabs is instant */
const SCIENCE10_QUIZ_CACHE = new Map<string, Science10QuizPayload>();

const BRANCH_BADGE_STYLES: Record<Science10Branch, string> = {
  Chemistry:
    'bg-teal-50 dark:bg-cyan-950/50 border-teal-200/80 dark:border-cyan-800/60 text-teal-800 dark:text-cyan-300',
  Biology:
    'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/80 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300',
  Physics:
    'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200/80 dark:border-indigo-800/60 text-indigo-800 dark:text-indigo-300',
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getKatexApi(): {
  renderToString: (expr: string, opts: Record<string, unknown>) => string;
} | null {
  if (typeof window === 'undefined') return null;
  const k = (window as unknown as { katex?: { renderToString?: unknown } }).katex;
  if (k && typeof k.renderToString === 'function') {
    return k as { renderToString: (expr: string, opts: Record<string, unknown>) => string };
  }
  return null;
}

/**
 * KaTeX-safe renderer:
 * 1. Extract $$...$$ and $...$ math tokens BEFORE HTML-escaping plain text.
 * 2. Defensively decode &lt; / &gt; / &amp; before katex.renderToString.
 * 3. Always pass { throwOnError: false, strict: 'ignore' }.
 */
function renderScienceMath(raw: string | undefined): string {
  if (!raw) return '';
  const katex = getKatexApi();
  const mathTokens: Array<{ expr: string; displayMode: boolean }> = [];

  const tokenized = raw.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, displayExpr, inlineExpr) => {
    const idx = mathTokens.length;
    mathTokens.push({
      expr: (displayExpr ?? inlineExpr ?? '') as string,
      displayMode: displayExpr !== undefined,
    });
    return `\uE000S10MATH_${idx}\uE001`;
  });

  let html = escapeHtml(tokenized).replace(/\n/g, '<br />');

  html = html.replace(/\uE000S10MATH_(\d+)\uE001/g, (_, idxStr: string) => {
    const token = mathTokens[Number(idxStr)];
    if (!token) return '';
    const cleaned = token.expr
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/(\\[,;:! ])\s*\^/g, '$1{}^');

    if (!katex) {
      return `<code>${escapeHtml(cleaned)}</code>`;
    }
    try {
      return katex.renderToString(cleaned, {
        displayMode: token.displayMode,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return `<code>${escapeHtml(cleaned)}</code>`;
    }
  });

  return html;
}

function toViewerAdapter(chapter: Science10PyqChapter): PyqBankChapter {
  return {
    chapterNo: chapter.chapterNo,
    slug: chapter.slug,
    title: chapter.title,
    questions: chapter.pyqCount,
    marks: chapter.totalMarks,
    pageCount: chapter.pageCount,
    imageFolder: chapter.imageFolder,
    status: 'ready',
    quizStatus: 'ready',
    quizJsonUrl: chapter.quizJsonUrl,
    quizCount: chapter.quizCount,
    priceInr: 10,
    checkoutUrl: '',
  };
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed || 1;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const Science10QuizDeck: React.FC<{ chapter: Science10PyqChapter }> = ({ chapter }) => {
  const [payload, setPayload] = useState<Science10QuizPayload | null>(
    () => SCIENCE10_QUIZ_CACHE.get(chapter.quizJsonUrl) ?? null,
  );
  const [loading, setLoading] = useState<boolean>(!SCIENCE10_QUIZ_CACHE.has(chapter.quizJsonUrl));
  const [error, setError] = useState<string | null>(null);
  const [retrySeq, setRetrySeq] = useState<number>(0);

  const [filter, setFilter] = useState<QuizFilter>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [shuffleEnabled, setShuffleEnabled] = useState<boolean>(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Date.now() & 0xffff);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [collapsedSolutions, setCollapsedSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFilter('all');
    setSelectedTopic('all');
    setShuffleEnabled(false);
    setAnswers({});
    setCollapsedSolutions({});
    setError(null);

    const cached = SCIENCE10_QUIZ_CACHE.get(chapter.quizJsonUrl);
    if (cached) {
      setPayload(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setPayload(null);
    setLoading(true);

    fetch(chapter.quizJsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Science10QuizPayload>;
      })
      .then((data) => {
        if (cancelled) return;
        SCIENCE10_QUIZ_CACHE.set(chapter.quizJsonUrl, data);
        setPayload(data);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unable to load quiz data.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [chapter.quizJsonUrl, retrySeq]);

  const allQuestions = payload?.questions ?? [];

  const topics = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const q of allQuestions) {
      if (q.topic && !seen.has(q.topic)) {
        seen.add(q.topic);
        list.push(q.topic);
      }
    }
    return list;
  }, [allQuestions]);

  const mcqCount = payload?.mcqCount ?? allQuestions.filter((q) => q.type === 'mcq').length;
  const arCount =
    payload?.arCount ?? allQuestions.filter((q) => q.type === 'assertion-reason').length;

  const displayedQuestions = useMemo(() => {
    const filtered = allQuestions.filter((q) => {
      if (filter !== 'all' && q.type !== filter) return false;
      if (selectedTopic !== 'all' && q.topic !== selectedTopic) return false;
      return true;
    });
    return shuffleEnabled ? shuffleWithSeed(filtered, shuffleSeed) : filtered;
  }, [allQuestions, filter, selectedTopic, shuffleEnabled, shuffleSeed]);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of displayedQuestions) {
      const sel = answers[q.id];
      if (sel !== undefined) {
        answered++;
        if (sel === q.correctIndex) correct++;
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { total: displayedQuestions.length, answered, correct, accuracy };
  }, [displayedQuestions, answers]);

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleToggleShuffle = () => {
    if (!shuffleEnabled) {
      setShuffleSeed((Date.now() ^ Math.floor(Math.random() * 100000)) & 0xffffff);
      setShuffleEnabled(true);
    } else {
      setShuffleEnabled(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCollapsedSolutions({});
  };

  const handleToggleSolution = (qId: string) => {
    setCollapsedSolutions((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  if (loading) {
    return (
      <div
        className="max-w-3xl mx-auto rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center shadow-xs space-y-3"
        role="status"
        aria-label="Loading Class X Science quiz questions"
      >
        <Loader2
          className="w-6 h-6 text-teal-600 dark:text-cyan-400 animate-spin mx-auto"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Loading {chapter.quizCount} interactive CBSE Science PYQs for Ch {chapter.chapterNo}…
        </p>
      </div>
    );
  }

  if (error || !payload) {
    return (
      <div className="max-w-xl mx-auto rounded-[26px] border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#111827] p-8 text-center shadow-xs space-y-3">
        <AlertCircle className="w-6 h-6 text-rose-500 mx-auto" aria-hidden="true" />
        <p className="text-sm font-bold text-slate-900 dark:text-white">
          Could not load quiz questions
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {error || 'Please check your connection and try again.'}
        </p>
        <button
          type="button"
          onClick={() => setRetrySeq((s) => s + 1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[860px] mx-auto space-y-6">
      {/* Control & Telemetry Bar */}
      <section className="rounded-[24px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-4">
        {/* Row 1: Type Filter Pills + Topic Dropdown + Shuffle Toggle */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `All (${allQuestions.length})` },
                  { id: 'mcq', label: `MCQ (${mcqCount})` },
                  { id: 'assertion-reason', label: `Assertion–Reason (${arCount})` },
                ] as Array<{ id: QuizFilter; label: string }>
              ).map((pill) => {
                const active = filter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setFilter(pill.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleShuffle}
              aria-pressed={shuffleEnabled}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                shuffleEnabled
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200'
                  : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{shuffleEnabled ? 'Shuffled' : 'Shuffle'}</span>
            </button>
          </div>

          {topics.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label
                htmlFor={`s10-topic-filter-${chapter.slug}`}
                className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0"
              >
                Topic
              </label>
              <select
                id={`s10-topic-filter-${chapter.slug}`}
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full sm:max-w-lg rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-cyan-400"
              >
                <option value="all">All Topics ({topics.length})</option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Row 2: Live Score & Accuracy Bar + Reset */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            <span>
              Answered {stats.answered} / {stats.total}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-emerald-700 dark:text-emerald-400">
              Correct {stats.correct}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>Accuracy {stats.accuracy}%</span>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0c3b46] to-teal-500 dark:from-cyan-400 dark:to-emerald-400 transition-all duration-300"
            style={{
              width: `${stats.total > 0 ? Math.round((stats.answered / stats.total) * 100) : 0}%`,
            }}
          />
        </div>
      </section>

      {/* Question Cards */}
      {displayedQuestions.length === 0 ? (
        <div className="rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center text-sm text-slate-600 dark:text-slate-400">
          No questions match the selected filter and topic.
        </div>
      ) : (
        <div className="space-y-5">
          {displayedQuestions.map((q, idx) => {
            const selectedIdx = answers[q.id];
            const revealed = selectedIdx !== undefined;
            const isCorrect = revealed && selectedIdx === q.correctIndex;
            const qNumLabel = `Q ${idx + 1 < 10 ? `0${idx + 1}` : idx + 1}`;
            const isAR = q.type === 'assertion-reason';
            const solutionLines = q.solution
              ? q.solution
                  .split('\n')
                  .map((line) => line.trim())
                  .filter((line) => line.length > 0)
              : [];
            const hasSolution = solutionLines.length > 0;
            const isSolutionExpanded = !collapsedSolutions[q.id];
            const diagramSrc = q.diagram
              ? q.diagram.startsWith('/')
                ? q.diagram
                : `/${q.diagram}`
              : null;

            return (
              <article
                key={q.id}
                className="rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                      {qNumLabel}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold uppercase tracking-wider whitespace-nowrap ${
                        isAR
                          ? 'bg-purple-50 dark:bg-purple-950/45 border-purple-200/80 dark:border-purple-800/60 text-purple-700 dark:text-purple-300'
                          : 'bg-[#eef4ff] dark:bg-cyan-950/45 border-indigo-200/80 dark:border-cyan-800/60 text-indigo-700 dark:text-cyan-300'
                      }`}
                    >
                      {isAR ? 'Assertion–Reason' : 'MCQ'}
                    </span>
                  </div>

                  <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    {q.source}
                  </span>
                </div>

                {/* Topic Label */}
                {q.topic && (
                  <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                    {q.topic}
                  </p>
                )}

                {/* Question Stem or Assertion–Reason Callouts */}
                {isAR ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-[#f8f7f4] dark:bg-slate-900/70 px-4 py-3 text-[15.5px] leading-relaxed text-slate-900 dark:text-slate-100">
                      <span className="font-sans text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mr-1.5">
                        Assertion (A):
                      </span>
                      <span
                        style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                        dangerouslySetInnerHTML={{
                          __html: renderScienceMath(q.assertion || q.question),
                        }}
                      />
                    </div>
                    {q.reason && (
                      <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-[#f8f7f4] dark:bg-slate-900/70 px-4 py-3 text-[15.5px] leading-relaxed text-slate-900 dark:text-slate-100">
                        <span className="font-sans text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300 mr-1.5">
                          Reason (R):
                        </span>
                        <span
                          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                          dangerouslySetInnerHTML={{ __html: renderScienceMath(q.reason) }}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    className="text-[16px] leading-[1.72] text-slate-900 dark:text-slate-100 overflow-x-auto"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    dangerouslySetInnerHTML={{ __html: renderScienceMath(q.question) }}
                  />
                )}

                {/* Bordered KaTeX Table when q.table exists */}
                {q.table && Array.isArray(q.table.headers) && Array.isArray(q.table.rows) && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700">
                          {q.table.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              className="px-3.5 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-100 border-r last:border-r-0 border-slate-200 dark:border-slate-700"
                              dangerouslySetInnerHTML={{ __html: renderScienceMath(header) }}
                            />
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {q.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-b last:border-b-0 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f172a]"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-3.5 py-2 text-[13.5px] text-slate-700 dark:text-slate-200 border-r last:border-r-0 border-slate-200 dark:border-slate-700"
                                dangerouslySetInnerHTML={{ __html: renderScienceMath(cell) }}
                              />
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Diagram Image inside White-Padded Card for Dark-Ink Clarity */}
                {diagramSrc && (
                  <div className="flex justify-center py-1">
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs max-w-full sm:max-w-[480px]">
                      <img
                        src={diagramSrc}
                        alt={`Diagram for ${q.source}`}
                        loading="lazy"
                        className="block max-w-full h-auto max-h-[300px] mx-auto"
                      />
                    </div>
                  </div>
                )}

                {/* 4 Clickable Options (A)–(D) */}
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {q.options.map((optText, optIdx) => {
                    const isSelected = selectedIdx === optIdx;
                    const isRightOpt = optIdx === q.correctIndex;

                    let cardClasses =
                      'border-slate-200 dark:border-slate-700/90 bg-slate-50/70 dark:bg-slate-900/50 hover:border-[#0c3b46]/45 dark:hover:border-cyan-500/50 text-slate-800 dark:text-slate-200';
                    let letterClasses =
                      'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200';

                    if (revealed) {
                      if (isRightOpt) {
                        cardClasses =
                          'border-emerald-400 dark:border-emerald-500/70 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                        letterClasses =
                          'bg-emerald-600 dark:bg-emerald-500 border-emerald-600 dark:border-emerald-500 text-white';
                      } else if (isSelected && !isRightOpt) {
                        cardClasses =
                          'border-rose-400 dark:border-rose-500/70 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                        letterClasses =
                          'bg-rose-600 dark:bg-rose-500 border-rose-600 dark:border-rose-500 text-white';
                      } else {
                        cardClasses =
                          'border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 text-slate-500 dark:text-slate-400 opacity-80';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        disabled={revealed}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left flex items-start gap-3 transition-all ${cardClasses} ${
                          revealed ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${letterClasses}`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span
                          className="text-[14.5px] leading-relaxed flex-1 min-w-0 overflow-x-auto"
                          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                          dangerouslySetInnerHTML={{ __html: renderScienceMath(optText) }}
                        />
                        {revealed && isRightOpt && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1"
                            aria-label="Correct option"
                          />
                        )}
                        {revealed && isSelected && !isRightOpt && (
                          <XCircle
                            className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1"
                            aria-label="Incorrect option"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Official CBSE Key Note + Source Tag after answering */}
                {revealed && (
                  <div
                    className={`rounded-xl border px-4 py-3 space-y-1.5 text-xs ${
                      isCorrect
                        ? 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
                        : 'bg-rose-50/75 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-950 dark:text-rose-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold">
                        {isCorrect
                          ? `Correct! Option (${OPTION_LETTERS[q.correctIndex]})`
                          : `Incorrect — Correct Option: (${OPTION_LETTERS[q.correctIndex]})`}
                      </span>
                      <span className="text-[10.5px] font-semibold opacity-80">
                        Source: {q.source}
                      </span>
                    </div>
                    <p className="leading-relaxed opacity-95">
                      <strong className="font-bold">Official CBSE Key Note: </strong>
                      <span dangerouslySetInnerHTML={{ __html: renderScienceMath(q.keyNote) }} />
                    </p>
                  </div>
                )}

                {/* Textbook-Style Solution Block (shown only after answer selection) */}
                {revealed && hasSolution && (
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-[#f8f7f4] dark:bg-slate-900/70 px-4 py-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Solution
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleSolution(q.id)}
                        aria-expanded={isSolutionExpanded}
                        aria-controls={`solution-${q.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
                      >
                        <span>{isSolutionExpanded ? 'Hide Solution' : 'Show Solution'}</span>
                        {isSolutionExpanded ? (
                          <ChevronUp className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3 h-3" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {isSolutionExpanded && (
                      <div
                        id={`solution-${q.id}`}
                        className="space-y-1.5 text-[14.5px] leading-relaxed text-slate-800 dark:text-slate-200 overflow-x-auto pt-2 border-t border-slate-200/70 dark:border-slate-800"
                        style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      >
                        {solutionLines.map((line, lIdx) => {
                          const isFinalLine = lIdx === solutionLines.length - 1;
                          return (
                            <p
                              key={`${q.id}-sol-${lIdx}`}
                              className={
                                isFinalLine
                                  ? 'font-medium text-slate-950 dark:text-slate-50 pt-0.5'
                                  : ''
                              }
                              dangerouslySetInnerHTML={{ __html: renderScienceMath(line) }}
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const Science10PyqReaderPage: React.FC<Science10PyqReaderPageProps> = ({
  slug,
  onBackToBank,
  onOpenChapter,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const chapter = getScience10ChapterBySlug(slug);
  const viewerChapter = useMemo(() => (chapter ? toViewerAdapter(chapter) : null), [chapter]);

  const activeTab: ReaderTab = searchParams.get('tab') === 'quiz' ? 'quiz' : 'read';
  const [readerMode, setReaderMode] = useState<ReaderMode>(() => readStoredReaderMode());
  const [spreadLabel, setSpreadLabel] = useState<string>('');
  const [progress, setProgress] = useState<{ page: number; total: number }>({
    page: 1,
    total: chapter?.pageCount ?? 1,
  });
  const [isTabInactive, setIsTabInactive] = useState<boolean>(false);
  const protectedRef = useRef<HTMLDivElement>(null);

  const handleReaderModeChange = useCallback((mode: ReaderMode) => {
    writeStoredReaderMode(mode);
    setReaderMode(mode);
  }, []);

  const handleProgressChange = useCallback((page: number, total: number) => {
    setProgress((prev) =>
      prev.page === page && prev.total === total ? prev : { page, total },
    );
  }, []);

  const setActiveTab = (next: ReaderTab) => {
    const nextParams = new URLSearchParams(searchParams);
    if (next === 'quiz') {
      nextParams.set('tab', 'quiz');
    } else {
      nextParams.delete('tab');
    }
    setSearchParams(nextParams, { replace: true });
  };

  useEffect(() => {
    setSpreadLabel('');
    setProgress({ page: 1, total: chapter?.pageCount ?? 1 });
  }, [slug, chapter?.pageCount]);

  const { prevChapter, nextChapter } = useMemo(() => {
    if (!chapter) return { prevChapter: null, nextChapter: null };
    const idx = SCIENCE10_PYQ_CHAPTERS.findIndex((c) => c.slug === chapter.slug);
    return {
      prevChapter: idx > 0 ? SCIENCE10_PYQ_CHAPTERS[idx - 1] : null,
      nextChapter:
        idx >= 0 && idx < SCIENCE10_PYQ_CHAPTERS.length - 1
          ? SCIENCE10_PYQ_CHAPTERS[idx + 1]
          : null,
    };
  }, [chapter]);

  // Deterrence: Block Ctrl/Cmd+S, P, C, U and PrintScreen while reader is mounted
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(key)) {
        const target = e.target as HTMLElement | null;
        if (key === 'c' && target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
          return;
        }
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, []);

  // Deterrence: Block native selectstart events on protected container
  useEffect(() => {
    const el = protectedRef.current;
    if (!el) return;
    const block = (e: Event) => e.preventDefault();
    el.addEventListener('selectstart', block);
    return () => el.removeEventListener('selectstart', block);
  }, [activeTab, slug]);

  // Deterrence: Blur pages when tab is hidden or window loses focus
  useEffect(() => {
    const onVisibility = () => setIsTabInactive(document.visibilityState === 'hidden');
    const onBlur = () => setIsTabInactive(true);
    const onFocus = () => setIsTabInactive(document.visibilityState === 'hidden');

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  const stopDefault = (e: React.SyntheticEvent) => e.preventDefault();

  if (!chapter || !viewerChapter) {
    return (
      <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-[24px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center space-y-4 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Chapter not found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            This Class X Science PYQ Bank chapter link is invalid or unavailable.
          </p>
          <button
            type="button"
            onClick={onBackToBank}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to PYQ Bank</span>
          </button>
        </div>
      </div>
    );
  }

  const chCode = `Ch ${chapter.chapterNo < 10 ? `0${chapter.chapterNo}` : chapter.chapterNo}`;
  const progressPct =
    progress.total > 0
      ? Math.min(100, Math.round((progress.page / progress.total) * 100))
      : 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Extra scoped @media print safeguard for Class X Science read-only view */}
      <style>{`
        @media print {
          .science10-readonly-protected {
            display: none !important;
          }
        }
      `}</style>

      {/* Sticky Top Reader Toolbar */}
      <div className="sticky top-16 z-30 border-b border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-col xl:flex-row xl:items-center justify-between gap-2">
          {/* Left: Back + Chapter Title & Branch/Year Badges */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToBank}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shrink-0 transition-colors cursor-pointer"
              aria-label="Back to PYQ Bank"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">PYQ Bank</span>
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-300 shrink-0">
                  {chCode}
                </span>
                <h1 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white truncate">
                  {chapter.title}
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10.5px] font-semibold">
                <span
                  className={`inline-flex items-center px-2 py-0.2 rounded-full border ${BRANCH_BADGE_STYLES[chapter.branch]}`}
                >
                  {chapter.branch}
                </span>
                <span className="inline-flex items-center px-2 py-0.2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 tabular-nums">
                  {chapter.yearRange}
                </span>
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                  Class X · {chapter.pyqCount} PYQs · {chapter.pageCount} Pages
                </span>
              </div>
            </div>
          </div>

          {/* Center: 2-Tab Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 self-start xl:self-auto shrink-0 max-w-full overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('read')}
              aria-pressed={activeTab === 'read'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'read'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Read-Only PYQ Bank</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              aria-pressed={activeTab === 'quiz'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'quiz'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive Quiz ({chapter.quizCount} Qs)</span>
            </button>
          </div>

          {/* Right: Dual-Mode Toggle + Live Page/Spread Badge + Quiet Disabled Printable PDF Coming Soon Pill */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
            {activeTab === 'read' && (
              <div
                className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700"
                role="group"
                aria-label="Reading layout mode"
              >
                <button
                  type="button"
                  onClick={() => handleReaderModeChange('scroll')}
                  aria-pressed={readerMode === 'scroll'}
                  title="Scroll Mode (continuous vertical reading)"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    readerMode === 'scroll'
                      ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <ScrollText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Scroll Mode</span>
                  <span className="sm:hidden">Scroll</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleReaderModeChange('book')}
                  aria-pressed={readerMode === 'book'}
                  title="Book Mode (page-by-page / two-page spread)"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    readerMode === 'book'
                      ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Book Mode</span>
                  <span className="sm:hidden">Book</span>
                </button>
              </div>
            )}
            {activeTab === 'read' && spreadLabel && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums whitespace-nowrap">
                {spreadLabel}
              </span>
            )}
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[10.5px] sm:text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap select-none"
            >
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Printable PDF Coming Soon</span>
              <span className="sm:hidden">PDF Soon</span>
            </span>
          </div>
        </div>

        {/* Live Reading Progress Bar along the bottom edge of sticky toolbar */}
        {activeTab === 'read' && (
          <div
            role="progressbar"
            aria-label="Reading progress"
            aria-valuemin={1}
            aria-valuemax={progress.total}
            aria-valuenow={progress.page}
            className="w-full h-[2.5px] bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#0c3b46] to-teal-500 dark:from-cyan-400 dark:to-emerald-400 transition-[width] duration-200 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full px-3 sm:px-6 py-4 sm:py-6">
        {activeTab === 'quiz' ? (
          <Science10QuizDeck chapter={chapter} />
        ) : (
          <div
            ref={protectedRef}
            onContextMenu={stopDefault}
            onCopy={stopDefault}
            onCut={stopDefault}
            onDragStart={stopDefault}
            className="pyq-readonly-protected science10-readonly-protected relative w-full select-none"
          >
            {isTabInactive && (
              <div
                aria-live="polite"
                className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/55 backdrop-blur-md p-6 pointer-events-auto"
              >
                <div className="rounded-2xl border border-white/15 bg-slate-900/95 px-6 py-5 text-center shadow-2xl space-y-2 max-w-sm">
                  <EyeOff className="w-6 h-6 text-cyan-300 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-bold text-white">
                    Reading paused — return to tab to continue
                  </p>
                  <p className="text-xs text-slate-400">
                    Read-only mode protects this archive when switching tabs or windows.
                  </p>
                </div>
              </div>
            )}

            <PyqBookViewer
              chapter={viewerChapter}
              isActive={activeTab === 'read'}
              isTabInactive={isTabInactive}
              readerMode={readerMode}
              onReaderModeChange={handleReaderModeChange}
              onJumpToQuiz={() => setActiveTab('quiz')}
              onSpreadChange={setSpreadLabel}
              onProgressChange={handleProgressChange}
            />
          </div>
        )}
      </main>

      {/* Bottom Chapter Navigation Bar */}
      <footer className="border-t border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onOpenChapter(prevChapter.slug, activeTab)}
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors cursor-pointer"
            >
              <ArrowLeft
                className="w-4 h-4 text-slate-400 group-hover:-translate-x-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Previous · Ch {prevChapter.chapterNo} ({prevChapter.branch})
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {prevChapter.title}
                </p>
              </div>
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onOpenChapter(nextChapter.slug, activeTab)}
              className="group inline-flex items-center justify-end gap-3 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-right transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Next · Ch {nextChapter.chapterNo} ({nextChapter.branch})
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {nextChapter.title}
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}
        </div>
      </footer>
    </div>
  );
};
