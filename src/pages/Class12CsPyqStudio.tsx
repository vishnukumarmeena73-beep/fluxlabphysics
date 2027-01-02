import React, { useState, useEffect, useMemo } from 'react';
import type {
  Cs12Manifest,
  PyqQuestion,
  QuestionType,
} from '../types/pyq-cs12';
import { McqCard } from '../components/pyq-cs12/McqCard';
import { PythonDryRunLab } from '../components/pyq-cs12/PythonDryRunLab';
import { SpotErrorDiffLab } from '../components/pyq-cs12/SpotErrorDiffLab';
import { LiveSqlLab } from '../components/pyq-cs12/LiveSqlLab';
import { NetworkCaseStudyLab } from '../components/pyq-cs12/NetworkCaseStudyLab';
import {
  MarkingSchemeDrawer,
  renderInlineMarkdown,
} from '../components/pyq-cs12/MarkingSchemeDrawer';

const DATA_BASE = '/pyq-cs12';
const STORAGE_KEY_ANSWERS = 'fluxlab_cs12_mcq_answers_v1';
const STORAGE_KEY_BOOKMARKS = 'fluxlab_cs12_bookmarks_v1';

const QTYPE_LABELS: Record<QuestionType, string> = {
  mcq: 'MCQ',
  assertion_reason: 'Assertion-Reason',
  find_output: 'Find Output',
  spot_error: 'Spot the Error',
  write_python: 'Write Python',
  file_handling: 'File Handling',
  stack_code: 'Stack Code',
  sql_query: 'SQL Query',
  sql_output: 'SQL Output',
  network_case_study: 'Network Case Study',
};

const UNIT_BADGES: Record<string, string> = {
  'Unit I':
    'bg-cyan-50 text-cyan-800 border-cyan-300/80 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
  'Unit II':
    'bg-violet-50 text-violet-800 border-violet-300/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
  'Unit III':
    'bg-amber-50 text-amber-900 border-amber-300/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const Class12CsPyqStudio: React.FC = () => {
  const [manifest, setManifest] = useState<Cs12Manifest | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>('ch01-python-revision');
  const [chapterCache, setChapterCache] = useState<Record<string, PyqQuestion[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [marksFilter, setMarksFilter] = useState<number | 'all'>('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Persistent student progress
  const [mcqAnswers, setMcqAnswers] = useState<
    Record<string, { choice: string; correct: boolean }>
  >(() => readStorage(STORAGE_KEY_ANSWERS, {}));
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEY_BOOKMARKS, {})
  );

  // Set page title for Class XII Computer Science PYQ Studio
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Class XII Computer Science PYQ Studio | FluxLab';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Load manifest.json on mount
  useEffect(() => {
    let cancelled = false;
    fetch(`${DATA_BASE}/manifest.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} loading manifest.json`);
        return res.json() as Promise<Cs12Manifest>;
      })
      .then((data) => {
        if (cancelled) return;
        setManifest(data);
        if (data.chapters.length > 0) {
          setActiveChapterId(data.chapters[0].id);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Lazy-load active chapter JSON
  useEffect(() => {
    if (!manifest) return;
    const chMeta = manifest.chapters.find((c) => c.id === activeChapterId);
    if (!chMeta) return;
    if (chapterCache[activeChapterId]) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(`${DATA_BASE}/${chMeta.file}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} loading ${chMeta.file}`);
        return res.json() as Promise<PyqQuestion[]>;
      })
      .then((questions) => {
        if (cancelled) return;
        setChapterCache((prev) => ({ ...prev, [activeChapterId]: questions }));
        setLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [manifest, activeChapterId, chapterCache]);

  const handleMcqSelect = (qid: string, choice: string, correct: boolean) => {
    setMcqAnswers((prev) => {
      const next = { ...prev, [qid]: { choice, correct } };
      try {
        localStorage.setItem(STORAGE_KEY_ANSWERS, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const toggleBookmark = (qid: string) => {
    setBookmarks((prev) => {
      const next = { ...prev, [qid]: !prev[qid] };
      if (!next[qid]) delete next[qid];
      try {
        localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const activeQuestions = chapterCache[activeChapterId] ?? [];
  const activeMeta = manifest?.chapters.find((c) => c.id === activeChapterId);

  const availableTypes = useMemo(() => {
    const set = new Set<QuestionType>();
    activeQuestions.forEach((q) => set.add(q.questionType));
    return Array.from(set);
  }, [activeQuestions]);

  const availableMarks = useMemo(() => {
    const set = new Set<number>();
    activeQuestions.forEach((q) => set.add(q.marks));
    return Array.from(set).sort((a, b) => a - b);
  }, [activeQuestions]);

  const filteredQuestions = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return activeQuestions.filter((q) => {
      if (typeFilter !== 'all' && q.questionType !== typeFilter) return false;
      if (marksFilter !== 'all' && q.marks !== marksFilter) return false;
      if (onlyBookmarked && !bookmarks[q.id]) return false;
      if (needle) {
        const hay = `${q.topic} ${q.questionText} ${q.years.join(' ')} ${q.id}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [activeQuestions, search, typeFilter, marksFilter, onlyBookmarked, bookmarks]);

  const stats = useMemo(() => {
    const answered = Object.values(mcqAnswers);
    const correct = answered.filter((a) => a.correct).length;
    return {
      attempted: answered.length,
      correct,
      bookmarked: Object.keys(bookmarks).length,
    };
  }, [mcqAnswers, bookmarks]);

  return (
    <div className="min-h-screen bg-[var(--study-bg)] text-[var(--study-ink)] transition-colors">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--study-border)] bg-[var(--study-bg)] shadow-sm dark:shadow-md dark:shadow-black/30">
        <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-400">
              <span>FLUXLAB · CBSE 2026–27</span>
              <span>•</span>
              <span>CODE 083</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--study-ink)] mt-0.5">
              Class XII Computer Science Interactive PYQ Studio
            </h1>
          </div>

          {manifest && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-lg border border-[var(--study-border)] bg-[var(--study-surface)] px-3 py-1.5 font-mono text-[var(--study-ink)]">
                {manifest.totalPapersIndexed} Papers · {manifest.totalQuestions} Qs
              </span>
              <span className="rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/35 px-3 py-1.5 font-mono dark:text-emerald-300">
                MCQs: {stats.correct}/{stats.attempted}
              </span>
              <span className="rounded-lg border border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/35 px-3 py-1.5 font-mono dark:text-amber-300">
                ★ {stats.bookmarked} Saved
              </span>
            </div>
          )}
        </div>

        {/* Chapter Tabs */}
        {manifest && (
          <div className="mx-auto max-w-6xl px-4 pb-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {manifest.chapters.map((ch) => {
                const isActive = ch.id === activeChapterId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveChapterId(ch.id);
                      setTypeFilter('all');
                      setMarksFilter('all');
                    }}
                    className={`min-w-0 rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-cyan-600 bg-cyan-50 text-[var(--study-ink)] shadow-sm dark:border-cyan-400 dark:bg-cyan-500/15 dark:shadow-cyan-500/20'
                        : 'border-[var(--study-border)] bg-[var(--study-surface)] text-[var(--study-ink-muted)] hover:border-cyan-600/50 hover:text-[var(--study-ink)] dark:hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase">
                      <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                        Ch {ch.chapterNumber}
                      </span>
                      <span>·</span>
                      <span>{ch.unit}</span>
                      <span>·</span>
                      <span>{ch.questionCount} Qs</span>
                    </div>
                    <div className="text-xs font-semibold mt-0.5 truncate text-[var(--study-ink)]">
                      {ch.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 space-y-5">
        {/* Filter Toolbar */}
        <div className="rounded-2xl border border-[var(--study-border)] bg-[var(--study-surface)] p-3.5 space-y-3 shadow-xs">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topic, Python/SQL keyword, year (e.g. 2026-27 SQP, stack, JOIN)..."
              className="flex-1 rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] px-3.5 py-2 text-sm text-[var(--study-ink)] placeholder:text-[var(--study-ink-muted)] focus:border-cyan-600 dark:focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOnlyBookmarked((b) => !b)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                onlyBookmarked
                  ? 'border-amber-500 bg-amber-100 text-amber-900 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-200'
                  : 'border-[var(--study-border)] bg-[var(--study-bg)] text-[var(--study-ink)] hover:border-amber-500/60'
              }`}
            >
              ★ Bookmarked Only
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[var(--study-ink-muted)] font-medium">Type:</span>
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                typeFilter === 'all'
                  ? 'bg-cyan-700 text-white font-semibold dark:bg-cyan-500 dark:text-slate-950'
                  : 'bg-[var(--study-panel)] text-[var(--study-ink)] border border-[var(--study-border)] hover:border-cyan-600/50'
              }`}
            >
              All ({activeQuestions.length})
            </button>
            {availableTypes.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  typeFilter === t
                    ? 'bg-cyan-700 text-white font-semibold dark:bg-cyan-500 dark:text-slate-950'
                    : 'bg-[var(--study-panel)] text-[var(--study-ink)] border border-[var(--study-border)] hover:border-cyan-600/50'
                }`}
              >
                {QTYPE_LABELS[t]}
              </button>
            ))}

            <span className="text-[var(--study-border)] mx-1">|</span>
            <span className="text-[var(--study-ink-muted)] font-medium">Marks:</span>
            <button
              type="button"
              onClick={() => setMarksFilter('all')}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                marksFilter === 'all'
                  ? 'bg-amber-600 text-white font-semibold dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-[var(--study-panel)] text-[var(--study-ink)] border border-[var(--study-border)] hover:border-amber-500/60'
              }`}
            >
              All
            </button>
            {availableMarks.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMarksFilter(m)}
                className={`rounded-full px-2.5 py-1 font-mono transition-colors cursor-pointer ${
                  marksFilter === m
                    ? 'bg-amber-600 text-white font-semibold dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-[var(--study-panel)] text-[var(--study-ink)] border border-[var(--study-border)] hover:border-amber-500/60'
                }`}
              >
                {m}M
              </button>
            ))}
          </div>
        </div>

        {/* Status States */}
        {error && (
          <div className="rounded-xl border border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/40 p-4 text-sm dark:text-rose-200">
            Could not load PYQ data: {error}. Verify that <code>public/pyq-cs12/manifest.json</code>{' '}
            is present in your project.
          </div>
        )}

        {loading && !error && (
          <div className="rounded-2xl border border-[var(--study-border)] bg-[var(--study-surface)] p-10 text-center text-sm text-[var(--study-ink-muted)]">
            Loading {activeMeta?.title ?? 'chapter'} interactive questions...
          </div>
        )}

        {!loading && !error && filteredQuestions.length === 0 && (
          <div className="rounded-2xl border border-[var(--study-border)] bg-[var(--study-surface)] p-10 text-center text-sm text-[var(--study-ink-muted)]">
            No questions match the current filters. Try clearing your search or type filter.
          </div>
        )}

        {/* Question Cards */}
        {!loading && !error && (
          <div className="space-y-5">
            {filteredQuestions.map((q, idx) => {
              const isBookmarked = Boolean(bookmarks[q.id]);
              const answerState = mcqAnswers[q.id];

              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-[var(--study-border)] bg-[var(--study-surface)] p-4 sm:p-6 shadow-xs"
                >
                  {/* Card Meta Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[var(--study-panel)] border border-[var(--study-border)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--study-ink)]">
                        #{idx + 1}
                      </span>
                      <span
                        className={`rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${
                          UNIT_BADGES[q.unit] ??
                          'border-[var(--study-border)] text-[var(--study-ink-muted)]'
                        }`}
                      >
                        {QTYPE_LABELS[q.questionType]}
                      </span>
                      <span className="rounded-lg bg-amber-50 border border-amber-300 text-amber-900 dark:bg-amber-500/15 dark:border-amber-500/30 px-2 py-0.5 font-mono text-[11px] font-semibold dark:text-amber-300">
                        {q.marks}M
                      </span>
                      <span className="text-xs font-medium text-[var(--study-ink-muted)]">
                        {q.topic}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex flex-wrap gap-1 justify-end">
                        {q.years.map((yr) => (
                          <span
                            key={yr}
                            className="rounded-md bg-[var(--study-panel)] border border-[var(--study-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--study-ink-muted)]"
                          >
                            {yr}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        aria-label="Toggle bookmark"
                        className={`rounded-lg px-2 py-1 text-sm transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30'
                            : 'bg-[var(--study-panel)] text-[var(--study-ink-muted)] border border-[var(--study-border)] hover:text-[var(--study-ink)]'
                        }`}
                      >
                        {isBookmarked ? '★' : '☆'}
                      </button>
                    </div>
                  </div>

                  {/* Question Prompt */}
                  <div className="text-sm sm:text-[15px] leading-relaxed text-[var(--study-ink)] whitespace-pre-line mb-4">
                    {renderInlineMarkdown(q.questionText)}
                  </div>

                  {/* Specialized Interactive Studio Lab per Question Type */}
                  {(q.questionType === 'mcq' || q.questionType === 'assertion_reason') && (
                    <McqCard
                      question={q}
                      selectedOption={answerState?.choice}
                      onSelect={(letter, isCorrect) =>
                        handleMcqSelect(q.id, letter, isCorrect)
                      }
                    />
                  )}

                  {q.questionType === 'spot_error' && q.buggyLines && q.fixedLines && (
                    <SpotErrorDiffLab
                      buggyLines={q.buggyLines}
                      fixedLines={q.fixedLines}
                      expectedStdout={q.expectedStdout}
                    />
                  )}

                  {(q.questionType === 'find_output' ||
                    q.questionType === 'write_python' ||
                    q.questionType === 'file_handling' ||
                    q.questionType === 'stack_code') && (
                    <PythonDryRunLab
                      codeSnippet={q.codeSnippet}
                      expectedStdout={q.expectedStdout}
                      dryRunTrace={q.dryRunTrace}
                      sampleFiles={q.sampleFiles}
                      modeLabel={
                        q.questionType === 'file_handling'
                          ? 'File Handling Lab (Python 3)'
                          : q.questionType === 'stack_code'
                          ? 'Stack (LIFO) Implementation'
                          : 'Python 3 Verified Code'
                      }
                    />
                  )}

                  {(q.questionType === 'sql_query' || q.questionType === 'sql_output') &&
                    q.sqlPayload && <LiveSqlLab sqlPayload={q.sqlPayload} />}

                  {q.questionType === 'network_case_study' && q.networkPayload && (
                    <NetworkCaseStudyLab networkPayload={q.networkPayload} />
                  )}

                  {/* CBSE Solution & Step-Marking Drawer */}
                  <MarkingSchemeDrawer
                    solution={q.solution}
                    markingScheme={q.markingScheme}
                    totalMarks={q.marks}
                  />
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Class12CsPyqStudio;
