import React, { useState } from 'react';
import type { MarkingPoint } from '../../types/pyq-cs12';

interface MarkingSchemeDrawerProps {
  solution: string;
  markingScheme: MarkingPoint[];
  totalMarks: number;
  defaultOpen?: boolean;
}

/** Lightweight inline formatter for backticks and **bold** spans without external deps. */
export function renderInlineMarkdown(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-[var(--study-panel)] px-1.5 py-0.5 font-mono text-[0.86em] text-cyan-800 dark:text-cyan-300 border border-[var(--study-border)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--study-ink)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MarkingSchemeDrawer: React.FC<MarkingSchemeDrawerProps> = ({
  solution,
  markingScheme,
  totalMarks,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) =>
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="mt-4 rounded-xl border border-[var(--study-border)] bg-[var(--study-panel)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-[var(--study-ink)] hover:bg-[var(--study-surface)] transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 text-xs font-bold">
            ✓
          </span>
          <span>
            {open ? 'Hide' : 'Reveal'} Verified Solution &amp; CBSE Marking Scheme ({totalMarks}M)
          </span>
        </span>
        <span className="text-xs text-[var(--study-ink-muted)]">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="border-t border-[var(--study-border)] bg-[var(--study-surface)] px-4 py-4 space-y-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">
              Textbook Solution
            </div>
            <div className="text-sm leading-relaxed text-[var(--study-ink)] whitespace-pre-line">
              {renderInlineMarkdown(solution)}
            </div>
          </div>

          {markingScheme.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 mb-2">
                CBSE Step-Marking Checkpoints (Self-Grade)
              </div>
              <div className="space-y-1.5">
                {markingScheme.map((mp, idx) => (
                  <label
                    key={idx}
                    className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                      checked[idx]
                        ? 'border-emerald-500/60 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100'
                        : 'border-[var(--study-border)] bg-[var(--study-bg)] text-[var(--study-ink)] hover:border-emerald-500/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={!!checked[idx]}
                      onChange={() => toggleCheck(idx)}
                      className="mt-0.5 accent-emerald-600"
                    />
                    <span className="shrink-0 rounded bg-amber-100 border border-amber-300 text-amber-900 dark:bg-amber-500/20 dark:border-amber-500/30 px-1.5 py-0.5 font-mono font-semibold dark:text-amber-300">
                      {mp.mark}
                    </span>
                    <span className="leading-relaxed">{renderInlineMarkdown(mp.point)}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
