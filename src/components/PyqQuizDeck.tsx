import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { PyqBankChapter } from '../data/pyqBankCatalog';

export interface PyqQuizQuestion {
  id: string;
  type: 'mcq' | 'assertion-reason';
  topic: string;
  source: string;
  question?: string;
  assertion?: string;
  reason?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  keyNote: string;
  diagrams?: string[];
  solution?: string;
}

export interface PyqQuizPayload {
  chapterNo: number;
  totalQuestions: number;
  mcqCount: number;
  arCount: number;
  questions: PyqQuizQuestion[];
}

type QuizFilter = 'all' | 'mcq' | 'assertion-reason';
type QuizMode = 'practice' | 'test';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

/* Module-level in-memory cache so revisiting chapters/tabs is instant */
const QUIZ_CACHE = new Map<string, PyqQuizPayload>();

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
 * Safely renders text containing $$...$$ / $...$ KaTeX math.
 * Extracts math tokens BEFORE HTML-escaping < / >, decodes any accidental HTML entities,
 * applies the spacing-superscript safeguard, and never throws on a parse error.
 */
function renderQuizMath(raw: string | undefined): string {
  if (!raw) return '';
  const katex = getKatexApi();
  const mathTokens: Array<{ expr: string; displayMode: boolean }> = [];

  // Step 1: Extract math BEFORE HTML-escaping plain text
  const tokenized = raw.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, displayExpr, inlineExpr) => {
    const idx = mathTokens.length;
    mathTokens.push({
      expr: (displayExpr ?? inlineExpr ?? '') as string,
      displayMode: displayExpr !== undefined,
    });
    return `\uE000MATH_${idx}\uE001`;
  });

  // Step 2: Escape plain text safely (convert newlines to <br />)
  let html = escapeHtml(tokenized).replace(/\n/g, '<br />');

  // Step 3: Render each math token defensively with KaTeX
  html = html.replace(/\uE000MATH_(\d+)\uE001/g, (_, idxStr: string) => {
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

export interface PyqQuizDeckProps {
  chapter: PyqBankChapter;
}

export const PyqQuizDeck: React.FC<PyqQuizDeckProps> = ({ chapter }) => {
  const [payload, setPayload] = useState<PyqQuizPayload | null>(
    () => QUIZ_CACHE.get(chapter.quizJsonUrl) ?? null,
  );
  const [loading, setLoading] = useState<boolean>(!QUIZ_CACHE.has(chapter.quizJsonUrl));
  const [error, setError] = useState<string | null>(null);
  const [retrySeq, setRetrySeq] = useState<number>(0);

  const [filter, setFilter] = useState<QuizFilter>('all');
  const [mode, setMode] = useState<QuizMode>('practice');
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [verified, setVerified] = useState<Record<string, boolean>>({});
  const [collapsedSolutions, setCollapsedSolutions] = useState<Record<string, boolean>>({});
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);

  // Reset quiz progress when switching chapters
  useEffect(() => {
    setFilter('all');
    setSelections({});
    setVerified({});
    setCollapsedSolutions({});
    setTestSubmitted(false);
    setError(null);

    const cached = QUIZ_CACHE.get(chapter.quizJsonUrl);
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
        return res.json() as Promise<PyqQuizPayload>;
      })
      .then((data) => {
        if (cancelled) return;
        QUIZ_CACHE.set(chapter.quizJsonUrl, data);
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

  const filteredQuestions = useMemo(() => {
    if (filter === 'all') return allQuestions;
    return allQuestions.filter((q) => q.type === filter);
  }, [allQuestions, filter]);

  const mcqCount = payload?.mcqCount ?? allQuestions.filter((q) => q.type === 'mcq').length;
  const arCount =
    payload?.arCount ?? allQuestions.filter((q) => q.type === 'assertion-reason').length;

  const isQuestionRevealed = (id: string) =>
    mode === 'test' ? testSubmitted : Boolean(verified[id]);

  // Live telemetry scoped across the active filtered view
  const stats = useMemo(() => {
    let attempted = 0;
    let graded = 0;
    let correct = 0;
    for (const q of filteredQuestions) {
      const sel = selections[q.id];
      if (sel !== undefined) attempted++;
      const revealed = mode === 'test' ? testSubmitted : Boolean(verified[q.id]);
      if (revealed && sel !== undefined) {
        graded++;
        if (sel === q.correctIndex) correct++;
      }
    }
    const accuracy = graded > 0 ? Math.round((correct / graded) * 100) : 0;
    return { total: filteredQuestions.length, attempted, graded, correct, accuracy };
  }, [filteredQuestions, selections, verified, mode, testSubmitted]);

  const totalSelectedCount = useMemo(
    () => allQuestions.filter((q) => selections[q.id] !== undefined).length,
    [allQuestions, selections],
  );

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (mode === 'practice' && verified[qId]) return;
    if (mode === 'test' && testSubmitted) return;
    setSelections((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleVerifyOne = (qId: string) => {
    if (selections[qId] === undefined) return;
    setVerified((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSubmitTest = () => {
    const nextVerified: Record<string, boolean> = {};
    for (const q of allQuestions) {
      if (selections[q.id] !== undefined) nextVerified[q.id] = true;
    }
    setVerified(nextVerified);
    setTestSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchMode = (nextMode: QuizMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    if (nextMode === 'test') {
      setTestSubmitted(false);
    }
  };

  const handleReset = () => {
    setSelections({});
    setVerified({});
    setCollapsedSolutions({});
    setTestSubmitted(false);
  };

  const handleToggleSolution = (qId: string) => {
    setCollapsedSolutions((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  if (loading) {
    return (
      <div
        className="max-w-3xl mx-auto rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center shadow-xs space-y-3"
        role="status"
        aria-label="Loading PYQ quiz questions"
      >
        <Loader2
          className="w-6 h-6 text-teal-600 dark:text-cyan-400 animate-spin mx-auto"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Loading {chapter.quizCount} interactive CBSE PYQs for Ch {chapter.chapterNo}…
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
    <div className="max-w-[820px] mx-auto space-y-6">
      {/* Top Control & Telemetry Bar */}
      <section className="rounded-[24px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-4">
        {/* Row 1: Filter Pills + Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Filter Pills */}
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

          {/* Practice vs Test Mode Toggle */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              aria-pressed={mode === 'practice'}
              className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                mode === 'practice'
                  ? 'bg-white dark:bg-slate-950 text-[#0c3b46] dark:text-cyan-300 shadow-2xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Practice Mode
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('test')}
              aria-pressed={mode === 'test'}
              className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                mode === 'test'
                  ? 'bg-white dark:bg-slate-950 text-[#0c3b46] dark:text-cyan-300 shadow-2xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Test Mode
            </button>
          </div>
        </div>

        {/* Row 2: Live Score & Progress Strip + Reset / Submit */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            <span>
              Attempted {stats.attempted} / {stats.total}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span className="text-emerald-700 dark:text-emerald-400">
              Correct {stats.correct}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>Accuracy {stats.accuracy}%</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {mode === 'test' && !testSubmitted && (
              <button
                type="button"
                onClick={handleSubmitTest}
                disabled={totalSelectedCount === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs font-bold shadow-xs transition-colors disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
              >
                <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Submit &amp; Score ({totalSelectedCount})</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Quiz</span>
            </button>
          </div>
        </div>

        {/* Thin Accuracy / Completion Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0c3b46] to-teal-500 dark:from-cyan-400 dark:to-emerald-400 transition-all duration-300"
            style={{
              width: `${stats.total > 0 ? Math.round((stats.attempted / stats.total) * 100) : 0}%`,
            }}
          />
        </div>
      </section>

      {/* Test Mode Submitted Banner */}
      {mode === 'test' && testSubmitted && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/80 dark:bg-emerald-950/35 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-bold text-emerald-900 dark:text-emerald-200">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>
              Test Graded — {stats.correct} / {stats.total} Correct ({stats.accuracy}% Accuracy)
            </span>
          </div>
          <span className="text-xs font-medium text-emerald-800/80 dark:text-emerald-300/90">
            Official CBSE answer keys revealed below each card.
          </span>
        </div>
      )}

      {/* Question Cards */}
      <div className="space-y-5">
        {filteredQuestions.map((q, idx) => {
          const selectedIdx = selections[q.id];
          const revealed = isQuestionRevealed(q.id);
          const isCorrect = revealed && selectedIdx === q.correctIndex;
          const isWrong = revealed && selectedIdx !== undefined && selectedIdx !== q.correctIndex;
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

          return (
            <article
              key={q.id}
              className="rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4"
            >
              {/* Header Row: Q Number + Type Badge + Official CBSE Source */}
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

              {/* Topic Context */}
              {q.topic && (
                <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                  {q.topic}
                </p>
              )}

              {/* Question Stem (MCQ) OR Assertion & Reason Blocks */}
              {isAR ? (
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-[#f8f7f4] dark:bg-slate-900/70 px-4 py-3 text-[15.5px] leading-relaxed text-slate-900 dark:text-slate-100">
                    <span className="font-sans text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mr-1.5">
                      Assertion (A):
                    </span>
                    <span
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      dangerouslySetInnerHTML={{ __html: renderQuizMath(q.assertion) }}
                    />
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-[#f8f7f4] dark:bg-slate-900/70 px-4 py-3 text-[15.5px] leading-relaxed text-slate-900 dark:text-slate-100">
                    <span className="font-sans text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300 mr-1.5">
                      Reason (R):
                    </span>
                    <span
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      dangerouslySetInnerHTML={{ __html: renderQuizMath(q.reason) }}
                    />
                  </div>
                </div>
              ) : (
                <div
                  className="text-[16px] leading-[1.72] text-slate-900 dark:text-slate-100 overflow-x-auto"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  dangerouslySetInnerHTML={{ __html: renderQuizMath(q.question) }}
                />
              )}

              {/* Diagrams (Always Crisp White Frame for Dark-Ink Readability) */}
              {Array.isArray(q.diagrams) && q.diagrams.length > 0 && (
                <div className="flex flex-col items-center gap-3 py-1">
                  {q.diagrams.map((src, dIdx) => (
                    <div
                      key={`${q.id}-diag-${dIdx}`}
                      className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs max-w-full sm:max-w-[460px]"
                    >
                      <img
                        src={src}
                        alt={`Diagram ${dIdx + 1} for ${q.source}`}
                        loading="lazy"
                        className="block max-w-full h-auto max-h-[280px] mx-auto"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* 4 Clickable Options (A)–(D) */}
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {q.options.map((optText, optIdx) => {
                  const isSelected = selectedIdx === optIdx;
                  const isRightOpt = optIdx === q.correctIndex;

                  let cardClasses =
                    'border-slate-200 dark:border-slate-700/90 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-600 text-slate-800 dark:text-slate-200';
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
                  } else if (isSelected) {
                    cardClasses =
                      'border-[#0c3b46] dark:border-cyan-400 bg-[#eef8f9] dark:bg-cyan-950/40 text-slate-950 dark:text-white ring-1 ring-[#0c3b46]/20 dark:ring-cyan-400/30';
                    letterClasses =
                      'bg-[#0c3b46] dark:bg-cyan-400 border-[#0c3b46] dark:border-cyan-400 text-white dark:text-slate-950';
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
                        dangerouslySetInnerHTML={{ __html: renderQuizMath(optText) }}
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

              {/* Practice Mode: Verify Answer CTA */}
              {mode === 'practice' && !revealed && selectedIdx !== undefined && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleVerifyOne(q.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs font-bold shadow-2xs transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verify Answer</span>
                  </button>
                </div>
              )}

              {/* Verified Feedback Strip (Official CBSE Answer Key) */}
              {revealed && (
                <div
                  className={`rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs ${
                    isCorrect
                      ? 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                      : isWrong
                        ? 'bg-rose-50/75 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-200'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span className="font-bold">
                    {isCorrect
                      ? 'Correct!'
                      : isWrong
                        ? `Incorrect — Correct Option: (${OPTION_LETTERS[q.correctIndex]})`
                        : `Not Attempted — Correct Option: (${OPTION_LETTERS[q.correctIndex]})`}
                  </span>
                  <span className="font-semibold opacity-90">
                    Official CBSE Key:{' '}
                    <span
                      className="font-mono"
                      dangerouslySetInnerHTML={{ __html: renderQuizMath(q.keyNote) }}
                    />
                  </span>
                </div>
              )}

              {/* Textbook-Style Solution Block (shown only after answer reveal) */}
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
                            dangerouslySetInnerHTML={{ __html: renderQuizMath(line) }}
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

      {/* Bottom Submit Bar in Test Mode */}
      {mode === 'test' && !testSubmitted && filteredQuestions.length > 0 && (
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            Answered {totalSelectedCount} of {allQuestions.length} total questions
          </span>
          <button
            type="button"
            onClick={handleSubmitTest}
            disabled={totalSelectedCount === 0}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-xs transition-colors disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            <span>Submit &amp; Score Test</span>
          </button>
        </div>
      )}
    </div>
  );
};
