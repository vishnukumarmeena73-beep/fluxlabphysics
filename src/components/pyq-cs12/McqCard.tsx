import React, { useState } from 'react';
import type { PyqQuestion } from '../../types/pyq-cs12';
import { renderInlineMarkdown } from './MarkingSchemeDrawer';

interface McqCardProps {
  question: PyqQuestion;
  selectedOption?: string;
  onSelect: (letter: string, isCorrect: boolean) => void;
}

function extractLetter(optionText: string, index: number): string {
  const m = optionText.trim().match(/^\(([A-D])\)/i);
  if (m) return m[1].toUpperCase();
  return String.fromCharCode(65 + index);
}

export const McqCard: React.FC<McqCardProps> = ({
  question,
  selectedOption,
  onSelect,
}) => {
  const [showVerifiedOutput, setShowVerifiedOutput] = useState(false);
  const options = question.options ?? [];
  const correct = (question.correctOption ?? '').trim().toUpperCase();
  const isAnswered = Boolean(selectedOption);

  return (
    <div className="space-y-3">
      {question.codeSnippet && (
        <div className="rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--study-border)] bg-[var(--study-panel)] px-3.5 py-2 text-xs text-[var(--study-ink-muted)]">
            <span className="font-mono font-semibold text-cyan-700 dark:text-cyan-300">
              python3 snippet
            </span>
            {question.expectedStdout !== undefined && (
              <button
                type="button"
                onClick={() => setShowVerifiedOutput((s) => !s)}
                className="rounded-md border border-cyan-300 bg-cyan-50 text-cyan-800 hover:bg-cyan-100 dark:border-cyan-500/30 dark:bg-cyan-500/15 px-2.5 py-1 font-medium dark:text-cyan-300 dark:hover:bg-cyan-500/25 transition-colors cursor-pointer"
              >
                {showVerifiedOutput ? 'Hide Verified Output' : '▶ Verify Output'}
              </button>
            )}
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs sm:text-sm text-[var(--study-ink)] leading-relaxed">
            {question.codeSnippet}
          </pre>
          {showVerifiedOutput && question.expectedStdout !== undefined && (
            <div className="border-t border-[var(--study-border)] bg-emerald-50 text-emerald-900 dark:bg-emerald-950/35 px-3.5 py-2.5 font-mono text-xs dark:text-emerald-300">
              <span className="text-[var(--study-ink-muted)] mr-2">stdout:</span>
              {question.expectedStdout}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-2">
        {options.map((opt, idx) => {
          const letter = extractLetter(opt, idx);
          const isSelected = selectedOption === letter;
          const isRight = letter === correct;

          let stateClass =
            'border-[var(--study-border)] bg-[var(--study-panel)] text-[var(--study-ink)] hover:border-cyan-600/70 dark:hover:border-cyan-400/70 hover:bg-[var(--study-surface)]';
          if (isAnswered) {
            if (isRight) {
              stateClass =
                'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100';
            } else if (isSelected && !isRight) {
              stateClass =
                'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100';
            } else {
              stateClass =
                'border-[var(--study-border)] bg-[var(--study-bg)] text-[var(--study-ink-muted)] opacity-80';
            }
          }

          return (
            <button
              key={letter}
              type="button"
              onClick={() => onSelect(letter, isRight)}
              className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-sm transition-all flex items-start justify-between gap-3 cursor-pointer ${stateClass}`}
            >
              <span className="leading-relaxed">{renderInlineMarkdown(opt)}</span>
              {isAnswered && isRight && (
                <span className="shrink-0 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 dark:bg-emerald-500/20 dark:border-emerald-500/30 px-2 py-0.5 text-[11px] font-semibold dark:text-emerald-300">
                  Correct
                </span>
              )}
              {isAnswered && isSelected && !isRight && (
                <span className="shrink-0 rounded-full bg-rose-100 border border-rose-300 text-rose-800 dark:bg-rose-500/20 dark:border-rose-500/30 px-2 py-0.5 text-[11px] font-semibold dark:text-rose-300">
                  Try Again
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
