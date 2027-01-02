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
          className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[0.86em] text-cyan-300 border border-slate-700/70"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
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
    <div className="mt-4 rounded-xl border border-slate-700/80 bg-slate-900/70 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70 transition-colors"
      >
        <span className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold">
            ✓
          </span>
          <span>
            {open ? 'Hide' : 'Reveal'} Verified Solution &amp; CBSE Marking Scheme ({totalMarks}M)
          </span>
        </span>
        <span className="text-xs text-slate-400">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="border-t border-slate-800 px-4 py-4 space-y-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-400 mb-1.5">
              Textbook Solution
            </div>
            <div className="text-sm leading-relaxed text-slate-200 whitespace-pre-line">
              {renderInlineMarkdown(solution)}
            </div>
          </div>

          {markingScheme.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-wider font-semibold text-amber-400 mb-2">
                CBSE Step-Marking Checkpoints (Self-Grade)
              </div>
              <div className="space-y-1.5">
                {markingScheme.map((mp, idx) => (
                  <label
                    key={idx}
                    className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                      checked[idx]
                        ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-100'
                        : 'border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={!!checked[idx]}
                      onChange={() => toggleCheck(idx)}
                      className="mt-0.5 accent-emerald-500"
                    />
                    <span className="shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono font-semibold text-amber-300">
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
