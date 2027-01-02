import React, { useState, useEffect } from 'react';
import type { ErrorDiffLine } from '../../types/pyq-cs12';

interface SpotErrorDiffLabProps {
  buggyLines: ErrorDiffLine[];
  fixedLines: ErrorDiffLine[];
  expectedStdout?: string;
}

function renderWithUnderlines(
  code: string,
  tokens: string[] | undefined,
  accent: 'bug' | 'fix'
): React.ReactNode {
  if (!tokens || tokens.length === 0) return code;
  const escaped = tokens
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return code;
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = code.split(regex);
  const cls =
    accent === 'bug'
      ? 'underline decoration-rose-500 decoration-wavy underline-offset-4 bg-rose-100 text-rose-900 dark:decoration-rose-400 dark:bg-rose-500/20 dark:text-rose-200 rounded px-0.5'
      : 'underline decoration-emerald-600 decoration-2 underline-offset-4 bg-emerald-100 text-emerald-900 dark:decoration-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-200 rounded px-0.5 font-semibold';
  return parts.map((p, idx) =>
    tokens.includes(p) ? (
      <span key={idx} className={cls}>
        {p}
      </span>
    ) : (
      <React.Fragment key={idx}>{p}</React.Fragment>
    )
  );
}

export const SpotErrorDiffLab: React.FC<SpotErrorDiffLabProps> = ({
  buggyLines,
  fixedLines,
  expectedStdout,
}) => {
  const [revealFix, setRevealFix] = useState(false);
  const [guessedLines, setGuessedLines] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRevealFix(false);
    setGuessedLines({});
  }, [buggyLines]);

  const totalBugs = buggyLines.filter((l) => l.hasError).length;
  const foundBugs = buggyLines.filter((l) => l.hasError && guessedLines[l.lineNo]).length;

  const toggleLineGuess = (lineNo: number) => {
    setGuessedLines((prev) => ({ ...prev, [lineNo]: !prev[lineNo] }));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--study-border)] bg-[var(--study-panel)] px-3.5 py-2.5 text-xs">
        <span className="text-[var(--study-ink)]">
          Click buggy lines to spot errors:{' '}
          <strong className="text-amber-800 dark:text-amber-300">
            {foundBugs} / {totalBugs} bugs spotted
          </strong>
        </span>
        <button
          type="button"
          onClick={() => setRevealFix((r) => !r)}
          className="rounded-md border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/20 px-3 py-1 font-semibold dark:text-emerald-300 dark:hover:bg-emerald-500/30 transition-colors cursor-pointer"
        >
          {revealFix ? 'Hide Fixed Code' : 'Reveal Underlined Corrections'}
        </button>
      </div>

      <div className={`grid gap-3 ${revealFix ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Buggy Code */}
        <div className="rounded-xl border border-rose-300 dark:border-rose-500/30 bg-[var(--study-bg)] overflow-hidden">
          <div className="border-b border-[var(--study-border)] bg-rose-50 text-rose-800 dark:bg-rose-950/35 px-3.5 py-2 font-mono text-xs font-semibold dark:text-rose-300">
            Original Code (Click lines with errors)
          </div>
          <div className="divide-y divide-[var(--study-border)] font-mono text-xs sm:text-sm">
            {buggyLines.map((line) => {
              const guessed = Boolean(guessedLines[line.lineNo]);
              const showBugState = revealFix || guessed;
              let rowCls = 'hover:bg-[var(--study-panel)]';
              if (showBugState && line.hasError) rowCls = 'bg-rose-50/80 dark:bg-rose-950/40';
              else if (guessed && !line.hasError) rowCls = 'bg-[var(--study-panel)] opacity-85';

              return (
                <button
                  key={line.lineNo}
                  type="button"
                  onClick={() => toggleLineGuess(line.lineNo)}
                  className={`w-full text-left px-3 py-1.5 transition-colors cursor-pointer ${rowCls}`}
                >
                  <div className="flex gap-3 items-start">
                    <span className="w-5 shrink-0 text-right text-[var(--study-ink-muted)] opacity-70 select-none">
                      {line.lineNo}
                    </span>
                    <span className="whitespace-pre-wrap text-[var(--study-ink)] flex-1">
                      {showBugState && line.hasError
                        ? renderWithUnderlines(line.code, line.underlinedTokens, 'bug')
                        : line.code}
                    </span>
                    {guessed && (
                      <span
                        className={`shrink-0 text-[10px] font-sans font-semibold px-1.5 py-0.5 rounded ${
                          line.hasError
                            ? 'bg-rose-100 text-rose-800 border border-rose-300 dark:bg-rose-500/20 dark:border-rose-500/30 dark:text-rose-300'
                            : 'bg-[var(--study-surface)] text-[var(--study-ink-muted)] border border-[var(--study-border)]'
                        }`}
                      >
                        {line.hasError ? 'Bug!' : 'OK'}
                      </span>
                    )}
                  </div>
                  {showBugState && line.hasError && line.reason && (
                    <div className="mt-1 ml-8 font-sans text-[11px] text-rose-800 dark:text-rose-300">
                      ↳ {line.reason}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixed Code */}
        {revealFix && (
          <div className="rounded-xl border border-emerald-300 dark:border-emerald-500/30 bg-[var(--study-bg)] overflow-hidden">
            <div className="border-b border-[var(--study-border)] bg-emerald-50 text-emerald-800 dark:bg-emerald-950/35 px-3.5 py-2 font-mono text-xs font-semibold dark:text-emerald-300">
              CBSE Corrected Code (Underlined Corrections)
            </div>
            <div className="divide-y divide-[var(--study-border)] font-mono text-xs sm:text-sm">
              {fixedLines.map((line) => (
                <div
                  key={line.lineNo}
                  className={`px-3 py-1.5 flex gap-3 items-start ${
                    line.hasError ? 'bg-emerald-50/75 dark:bg-emerald-950/35' : ''
                  }`}
                >
                  <span className="w-5 shrink-0 text-right text-[var(--study-ink-muted)] opacity-70 select-none">
                    {line.lineNo}
                  </span>
                  <span className="whitespace-pre-wrap text-[var(--study-ink)] flex-1">
                    {line.hasError
                      ? renderWithUnderlines(line.code, line.underlinedTokens, 'fix')
                      : line.code}
                  </span>
                </div>
              ))}
            </div>
            {expectedStdout && (
              <div className="border-t border-[var(--study-border)] bg-emerald-50 text-emerald-900 dark:bg-emerald-950/25 px-3.5 py-2 font-mono text-xs dark:text-emerald-300">
                <span className="text-[var(--study-ink-muted)] mr-2">Verified Output:</span>
                {expectedStdout}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
