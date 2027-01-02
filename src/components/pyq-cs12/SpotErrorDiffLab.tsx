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
      ? 'underline decoration-rose-400 decoration-wavy underline-offset-4 bg-rose-500/20 text-rose-200 rounded px-0.5'
      : 'underline decoration-emerald-400 decoration-2 underline-offset-4 bg-emerald-500/20 text-emerald-200 rounded px-0.5 font-semibold';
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
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2.5 text-xs">
        <span className="text-slate-300">
          Click buggy lines to spot errors:{' '}
          <strong className="text-amber-300">
            {foundBugs} / {totalBugs} bugs spotted
          </strong>
        </span>
        <button
          type="button"
          onClick={() => setRevealFix((r) => !r)}
          className="rounded-md bg-emerald-500/20 px-3 py-1 font-semibold text-emerald-300 hover:bg-emerald-500/30 transition-colors"
        >
          {revealFix ? 'Hide Fixed Code' : 'Reveal Underlined Corrections'}
        </button>
      </div>

      <div className={`grid gap-3 ${revealFix ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Buggy Code */}
        <div className="rounded-xl border border-rose-500/30 bg-slate-950/95 overflow-hidden">
          <div className="border-b border-slate-800 bg-rose-950/30 px-3.5 py-2 font-mono text-xs text-rose-300">
            Original Code (Click lines with errors)
          </div>
          <div className="divide-y divide-slate-900 font-mono text-xs sm:text-sm">
            {buggyLines.map((line) => {
              const guessed = Boolean(guessedLines[line.lineNo]);
              const showBugState = revealFix || guessed;
              let rowCls = 'hover:bg-slate-900/80';
              if (showBugState && line.hasError) rowCls = 'bg-rose-950/40';
              else if (guessed && !line.hasError) rowCls = 'bg-slate-900/90 opacity-80';

              return (
                <button
                  key={line.lineNo}
                  type="button"
                  onClick={() => toggleLineGuess(line.lineNo)}
                  className={`w-full text-left px-3 py-1.5 transition-colors ${rowCls}`}
                >
                  <div className="flex gap-3 items-start">
                    <span className="w-5 shrink-0 text-right text-slate-600 select-none">
                      {line.lineNo}
                    </span>
                    <span className="whitespace-pre-wrap text-slate-100 flex-1">
                      {showBugState && line.hasError
                        ? renderWithUnderlines(line.code, line.underlinedTokens, 'bug')
                        : line.code}
                    </span>
                    {guessed && (
                      <span
                        className={`shrink-0 text-[10px] font-sans font-semibold px-1.5 py-0.5 rounded ${
                          line.hasError
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {line.hasError ? 'Bug!' : 'OK'}
                      </span>
                    )}
                  </div>
                  {showBugState && line.hasError && line.reason && (
                    <div className="mt-1 ml-8 font-sans text-[11px] text-rose-300/90">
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
          <div className="rounded-xl border border-emerald-500/30 bg-slate-950/95 overflow-hidden">
            <div className="border-b border-slate-800 bg-emerald-950/30 px-3.5 py-2 font-mono text-xs text-emerald-300">
              CBSE Corrected Code (Underlined Corrections)
            </div>
            <div className="divide-y divide-slate-900 font-mono text-xs sm:text-sm">
              {fixedLines.map((line) => (
                <div
                  key={line.lineNo}
                  className={`px-3 py-1.5 flex gap-3 items-start ${
                    line.hasError ? 'bg-emerald-950/35' : ''
                  }`}
                >
                  <span className="w-5 shrink-0 text-right text-slate-600 select-none">
                    {line.lineNo}
                  </span>
                  <span className="whitespace-pre-wrap text-slate-100 flex-1">
                    {line.hasError
                      ? renderWithUnderlines(line.code, line.underlinedTokens, 'fix')
                      : line.code}
                  </span>
                </div>
              ))}
            </div>
            {expectedStdout && (
              <div className="border-t border-slate-800 bg-emerald-950/20 px-3.5 py-2 font-mono text-xs text-emerald-300">
                <span className="text-slate-400 mr-2">Verified Output:</span>
                {expectedStdout}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
