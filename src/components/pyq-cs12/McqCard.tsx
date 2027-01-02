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
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/90 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2 text-xs text-slate-400">
            <span className="font-mono text-cyan-300">python3 snippet</span>
            {question.expectedStdout !== undefined && (
              <button
                type="button"
                onClick={() => setShowVerifiedOutput((s) => !s)}
                className="rounded-md bg-cyan-500/15 px-2.5 py-1 font-medium text-cyan-300 hover:bg-cyan-500/25 transition-colors"
              >
                {showVerifiedOutput ? 'Hide Verified Output' : '▶ Verify Output'}
              </button>
            )}
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs sm:text-sm text-slate-100 leading-relaxed">
            {question.codeSnippet}
          </pre>
          {showVerifiedOutput && question.expectedStdout !== undefined && (
            <div className="border-t border-slate-800 bg-emerald-950/30 px-3.5 py-2.5 font-mono text-xs text-emerald-300">
              <span className="text-slate-400 mr-2">stdout:</span>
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
            'border-slate-700/80 bg-slate-900/60 text-slate-200 hover:border-cyan-500/60 hover:bg-slate-800/70';
          if (isAnswered) {
            if (isRight) {
              stateClass = 'border-emerald-500 bg-emerald-950/50 text-emerald-100';
            } else if (isSelected && !isRight) {
              stateClass = 'border-rose-500 bg-rose-950/50 text-rose-100';
            } else {
              stateClass = 'border-slate-800 bg-slate-950/40 text-slate-400 opacity-75';
            }
          }

          return (
            <button
              key={letter}
              type="button"
              onClick={() => onSelect(letter, isRight)}
              className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-sm transition-all flex items-start justify-between gap-3 ${stateClass}`}
            >
              <span className="leading-relaxed">{renderInlineMarkdown(opt)}</span>
              {isAnswered && isRight && (
                <span className="shrink-0 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  Correct
                </span>
              )}
              {isAnswered && isSelected && !isRight && (
                <span className="shrink-0 rounded-full bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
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
