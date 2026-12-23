import React, { useMemo, useState } from 'react';
import type { ChapterMcqItem, McqOptionKey } from '../data/types';

export interface InteractiveMcqDeckProps {
  classLevel: string;
  chapterNum: number;
  chapterTitle: string;
  mcqs: ChapterMcqItem[];
  renderMath: (text: string) => string;
}

const OPTION_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D'];

/**
 * Renders **bold** markdown + KaTeX math safely without ever letting renderMathInText
 * escape `<strong>` tags into literal text.
 */
function renderRichTextWithMath(raw: string, renderMath: (t: string) => string): string {
  const segments = String(raw || '').split(/(\*\*[^*]+\*\*)/g);
  return segments
    .map((seg) => {
      if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
        return `<strong>${renderMath(seg.slice(2, -2))}</strong>`;
      }
      return renderMath(seg);
    })
    .join('');
}

function toPlainCopyText(str: string): string {
  return String(str || '')
    .replace(/\\begin\{aligned\}|\\end\{aligned\}/g, '')
    .replace(/\\\\\[[^\]]*\]/g, '\n')
    .replace(/\\\\/g, '\n')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\varepsilon/g, 'ε')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\mu/g, 'μ')
    .replace(/\^\\circ|\\circ/g, '°')
    .replace(/\\pi/g, 'π')
    .replace(/\\times/g, '×')
    .replace(/\\propto/g, '∝')
    .replace(/\\implies/g, '⇒')
    .replace(/\\approx/g, '≈')
    .replace(/\\neq/g, '≠')
    .replace(/\\le\b/g, '≤')
    .replace(/\\ge\b/g, '≥')
    .replace(/&=/g, '=')
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+\n/g, '\n')
    .trim();
}

const DIFFICULTY_STYLES: Record<ChapterMcqItem['difficulty'], string> = {
  'NCERT Concept':
    'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70',
  'CBSE Standard':
    'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
  HOTS:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  Numerical:
    'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
};

export const InteractiveMcqDeck: React.FC<InteractiveMcqDeckProps> = ({
  classLevel,
  chapterNum,
  chapterTitle,
  mcqs,
  renderMath,
}) => {
  const [mode, setMode] = useState<'verifier' | 'instant'>('verifier');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'conceptual' | 'numerical'>('all');
  const [selected, setSelected] = useState<Record<string, McqOptionKey>>({});
  const [verified, setVerified] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [retryIds, setRetryIds] = useState<Set<string> | null>(null);

  const conceptualCount = useMemo(
    () => mcqs.filter((m) => m.category === 'conceptual').length,
    [mcqs]
  );
  const numericalCount = useMemo(
    () => mcqs.filter((m) => m.category === 'numerical').length,
    [mcqs]
  );
  const hasCategoryFilter = conceptualCount > 0 && numericalCount > 0 && !retryIds;

  const activeMcqs = useMemo(() => {
    if (retryIds) return mcqs.filter((m) => retryIds.has(m.id));
    if (categoryFilter === 'all') return mcqs;
    return mcqs.filter((m) => m.category === categoryFilter);
  }, [mcqs, retryIds, categoryFilter]);

  const totalCount = activeMcqs.length;
  const verifiedCount = activeMcqs.filter((m) => verified[m.id]).length;
  const correctCount = activeMcqs.filter(
    (m) => verified[m.id] && selected[m.id] === m.correctAnswer
  ).length;
  const accuracyPct = verifiedCount > 0 ? Math.round((correctCount / verifiedCount) * 100) : 0;
  const allVerified = totalCount > 0 && verifiedCount === totalCount;
  const selectedUnverifiedCount = activeMcqs.filter(
    (m) => selected[m.id] && !verified[m.id]
  ).length;

  const missedTopics = useMemo(() => {
    const tags = new Set<string>();
    activeMcqs.forEach((m) => {
      if (verified[m.id] && selected[m.id] !== m.correctAnswer) {
        tags.add(m.topicTag);
      }
    });
    return Array.from(tags);
  }, [activeMcqs, verified, selected]);

  const handleSelectOption = (mcq: ChapterMcqItem, key: McqOptionKey) => {
    if (verified[mcq.id]) return;
    setSelected((prev) => ({ ...prev, [mcq.id]: key }));
    if (mode === 'instant') {
      setVerified((prev) => ({ ...prev, [mcq.id]: true }));
    }
  };

  const handleVerifyOne = (id: string) => {
    if (!selected[id]) return;
    setVerified((prev) => ({ ...prev, [id]: true }));
  };

  const handleVerifyAllSelected = () => {
    setVerified((prev) => {
      const next = { ...prev };
      activeMcqs.forEach((m) => {
        if (selected[m.id]) next[m.id] = true;
      });
      return next;
    });
  };

  const handleResetAll = () => {
    setRetryIds(null);
    setCategoryFilter('all');
    setSelected({});
    setVerified({});
    setCopiedId(null);
  };

  const handleRetryMissed = () => {
    const missed = activeMcqs
      .filter((m) => verified[m.id] && selected[m.id] !== m.correctAnswer)
      .map((m) => m.id);
    if (missed.length === 0) {
      handleResetAll();
      return;
    }
    setRetryIds(new Set(missed));
    setSelected({});
    setVerified({});
    setCopiedId(null);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleCopyMcq = async (mcq: ChapterMcqItem) => {
    const lines = [
      `Q${mcq.questionNum} [${mcq.topicTag} · ${mcq.difficulty}]`,
      toPlainCopyText(mcq.stem),
      ...OPTION_KEYS.map((k) => `(${k}) ${toPlainCopyText(mcq.options[k])}`),
    ];
    if (verified[mcq.id]) {
      lines.push(`Answer: (${mcq.correctAnswer})`);
      lines.push(`Explanation: ${toPlainCopyText(mcq.explanation)}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(mcq.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === mcq.id ? null : cur)), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      className="max-w-[780px] mx-auto space-y-5 pb-12"
      aria-label={`Interactive MCQ Quiz for Class ${classLevel} Chapter ${chapterNum}`}
    >
      {/* Telemetry & Mode Control Bar */}
      <div className="sticky top-[7.5rem] z-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 sm:p-4 shadow-sm font-sans">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm tabular-nums">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 font-bold text-slate-800 dark:text-slate-100">
              Verified: {verifiedCount} / {totalCount}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 font-bold text-emerald-700 dark:text-emerald-300">
              Score: {correctCount} / {totalCount}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/70 font-bold text-indigo-700 dark:text-indigo-300">
              Accuracy: {accuracyPct}%
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-full bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700"
              role="group"
              aria-label="Verification mode"
            >
              <button
                type="button"
                onClick={() => setMode('verifier')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  mode === 'verifier'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Check Each (Verifier)
              </button>
              <button
                type="button"
                onClick={() => setMode('instant')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  mode === 'instant'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Instant Verify
              </button>
            </div>
            <button
              type="button"
              onClick={handleResetAll}
              className="px-2.5 py-1 rounded-full text-[11px] font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Reset Quiz
            </button>
          </div>
        </div>

        {/* Live Progress / Accuracy Bar */}
        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 transition-all duration-300"
            style={{ width: `${totalCount > 0 ? Math.round((verifiedCount / totalCount) * 100) : 0}%` }}
          />
        </div>
        {hasCategoryFilter && (
          <div
            className="mt-2.5 flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter MCQs by category"
          >
            {(
              [
                { key: 'all', label: `All (${mcqs.length})` },
                { key: 'conceptual', label: `Conceptual (${conceptualCount})` },
                { key: 'numerical', label: `Numerical (${numericalCount})` },
              ] as const
            ).map((pill) => {
              const active = categoryFilter === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setCategoryFilter(pill.key)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        )}
        {retryIds && (
          <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl px-3 py-1.5">
            <span className="font-semibold">
              Retry mode: Reviewing {totalCount} previously missed question{totalCount === 1 ? '' : 's'}
            </span>
            <button
              type="button"
              onClick={handleResetAll}
              className="underline font-bold cursor-pointer"
            >
              Show All ({mcqs.length})
            </button>
          </div>
        )}
      </div>

      {/* Question Cards */}
      {activeMcqs.map((mcq) => {
        const chosen = selected[mcq.id];
        const isLocked = Boolean(verified[mcq.id]);
        const isCorrect = isLocked && chosen === mcq.correctAnswer;

        return (
          <article
            key={mcq.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-5 sm:p-6 shadow-xs transition-colors"
          >
            {/* Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100 dark:border-slate-800 font-sans">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 tabular-nums">
                  Q {String(mcq.questionNum).padStart(2, '0')}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {mcq.topicTag}
                </span>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border ${DIFFICULTY_STYLES[mcq.difficulty]}`}
                >
                  {mcq.difficulty}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleCopyMcq(mcq)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                {copiedId === mcq.id ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            {/* Question Stem (Source Serif 4 + KaTeX) */}
            <div
              className="font-serif text-[1.05rem] sm:text-[1.09rem] leading-[1.72] text-slate-900 dark:text-slate-100 mb-5 select-text [&_strong]:font-semibold"
              dangerouslySetInnerHTML={{
                __html: renderRichTextWithMath(mcq.stem, renderMath),
              }}
            />

            {/* 2×2 Clickable Option Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label={`Options for Question ${mcq.questionNum}`}>
              {OPTION_KEYS.map((key) => {
                const isThisSelected = chosen === key;
                const isThisCorrect = key === mcq.correctAnswer;

                let btnClasses =
                  'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/25 text-slate-800 dark:text-slate-100';
                let badgeClasses =
                  'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600';
                let statusTag: React.ReactNode = null;

                if (!isLocked && isThisSelected) {
                  btnClasses =
                    'border-indigo-500 bg-indigo-50/75 dark:bg-indigo-950/45 text-slate-900 dark:text-white ring-1 ring-indigo-500/40';
                  badgeClasses = 'bg-indigo-600 text-white border-indigo-600';
                } else if (isLocked) {
                  if (isThisCorrect) {
                    btnClasses =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                    badgeClasses = 'bg-emerald-600 text-white border-emerald-600';
                    statusTag = (
                      <span className="ml-auto shrink-0 font-sans text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        {isThisSelected ? '✓ Correct' : '✓ Correct Answer'}
                      </span>
                    );
                  } else if (isThisSelected && !isThisCorrect) {
                    btnClasses =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                    badgeClasses = 'bg-rose-600 text-white border-rose-600';
                    statusTag = (
                      <span className="ml-auto shrink-0 font-sans text-[11px] font-bold text-rose-700 dark:text-rose-300">
                        ✗ Incorrect
                      </span>
                    );
                  } else {
                    btnClasses =
                      'border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 opacity-75';
                  }
                }

                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={isThisSelected}
                    disabled={isLocked}
                    onClick={() => handleSelectOption(mcq, key)}
                    className={`w-full text-left flex items-start gap-3 rounded-xl border px-3.5 py-3 transition-all ${btnClasses} ${
                      isLocked ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-7 h-7 rounded-full border text-xs font-sans font-bold flex items-center justify-center shrink-0 transition-colors ${badgeClasses}`}
                    >
                      {key}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span
                        className="font-serif text-[0.98rem] leading-snug block"
                        dangerouslySetInnerHTML={{ __html: renderMath(mcq.options[key]) }}
                      />
                      {statusTag && <div className="mt-1">{statusTag}</div>}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Verifier Action Row (Check Each mode before locked) */}
            {!isLocked && mode === 'verifier' && (
              <div className="mt-4 flex items-center justify-between gap-3 font-sans">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {chosen ? `Option ${chosen} selected — tap to verify` : 'Select an option to enable verification'}
                </span>
                <button
                  type="button"
                  disabled={!chosen}
                  onClick={() => handleVerifyOne(mcq.id)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    chosen
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs cursor-pointer'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Verify Answer
                </button>
              </div>
            )}

            {/* Explanation Drawer (Revealed automatically after verification) */}
            {isLocked && (
              <div
                className={`mt-4 rounded-xl border p-4 select-text ${
                  isCorrect
                    ? 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-rose-200 dark:border-rose-800/60 bg-rose-50/60 dark:bg-rose-950/25'
                }`}
              >
                <div
                  className={`font-sans text-[11px] font-extrabold uppercase tracking-wider mb-1.5 ${
                    isCorrect
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {isCorrect
                    ? `Correct! Explanation (${mcq.correctAnswer})`
                    : `Review — Correct Answer is (${mcq.correctAnswer})`}
                </div>
                <div
                  className="font-serif text-[0.98rem] leading-[1.72] text-slate-800 dark:text-slate-200 overflow-x-auto [&_.katex-display]:my-2.5 [&_strong]:font-semibold"
                  dangerouslySetInnerHTML={{
                    __html: renderRichTextWithMath(mcq.explanation, renderMath),
                  }}
                />
              </div>
            )}
          </article>
        );
      })}

      {/* Bottom Bulk Action Row */}
      {!allVerified && selectedUnverifiedCount > 0 && (
        <div className="flex justify-center pt-1 font-sans">
          <button
            type="button"
            onClick={handleVerifyAllSelected}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            Verify All Selected ({selectedUnverifiedCount})
          </button>
        </div>
      )}

      {/* End-of-Quiz Summary Banner */}
      {allVerified && (
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 dark:from-indigo-950/50 dark:via-slate-900 dark:to-emerald-950/35 p-6 text-center shadow-sm font-sans">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-indigo-700 dark:text-indigo-300 mb-1">
            Quiz Complete &middot; Class {classLevel} Ch {chapterNum}: {chapterTitle}
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {correctCount} / {totalCount} &middot; {accuracyPct}%
          </div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            {missedTopics.length === 0
              ? 'Flawless score! You mastered every concept tested across this chapter.'
              : `Revise: ${missedTopics.join(' • ')}`}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {missedTopics.length > 0 && (
              <button
                type="button"
                onClick={handleRetryMissed}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Retry Missed Questions ({totalCount - correctCount})
              </button>
            )}
            <button
              type="button"
              onClick={handleResetAll}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Retake Full Quiz
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
