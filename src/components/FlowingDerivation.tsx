import React from 'react';
import type { NoteBlockType } from '../data/types';
import { NOTE_BLOCK_LABELS } from '../utils/noteBlocks';

export interface SymbolLegendItem {
  /** Symbol rendered verbatim (e.g. "Y", "σ", "ε"). */
  symbol: string;
  /** Physical quantity description. */
  description: string;
  /** SI unit or "dimensionless". */
  unit?: string;
}

export interface FlowingDerivationProps {
  /** Optional eyebrow label (defaults to "DERIVATION"). */
  label?: string;
  /** Optional derivation subtitle. */
  title?: string;
  /** Continuous textbook prose alternating paragraphs and display equations (no numbered circles). */
  children: React.ReactNode;
  /** Optional highlighted final equation node. */
  finalEquation?: React.ReactNode;
  /** Mandatory symbol key strip defining symbols, physical meaning, and SI units. */
  symbols?: SymbolLegendItem[];
  className?: string;
}

export const SemanticBlockHeader: React.FC<{
  type: NoteBlockType;
  label?: string;
  className?: string;
}> = ({ type, label, className = '' }) => {
  const accentMap: Record<NoteBlockType, string> = {
    definition: 'text-indigo-700 dark:text-indigo-300 border-indigo-500/40 bg-indigo-50/70 dark:bg-indigo-950/50',
    concept: 'text-teal-800 dark:text-teal-300 border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/50',
    derivation: 'text-blue-700 dark:text-sky-300 border-blue-500/40 bg-blue-50/70 dark:bg-blue-950/50',
    table: 'text-slate-700 dark:text-slate-200 border-slate-400/50 bg-slate-100/80 dark:bg-slate-800/70',
    comparison: 'text-slate-700 dark:text-slate-200 border-slate-400/50 bg-slate-100/80 dark:bg-slate-800/70',
    application: 'text-amber-800 dark:text-amber-300 border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/45',
    applications: 'text-amber-800 dark:text-amber-300 border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/45',
    symbols: 'text-violet-800 dark:text-violet-300 border-violet-500/40 bg-violet-50/70 dark:bg-violet-950/45',
    formula: 'text-violet-800 dark:text-violet-300 border-violet-500/40 bg-violet-50/70 dark:bg-violet-950/45',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[10px] font-bold tracking-[0.09em] uppercase font-sans select-text ${accentMap[type]} ${className}`}
    >
      {label || NOTE_BLOCK_LABELS[type]}
    </span>
  );
};

export const FinalEquationBox: React.FC<{
  children: React.ReactNode;
  caption?: string;
}> = ({ children, caption }) => (
  <div className="flux-final-eq-box select-text">
    {caption && (
      <div className="text-[10px] font-bold uppercase tracking-[0.09em] text-blue-700 dark:text-sky-300 font-sans mb-1.5">
        {caption}
      </div>
    )}
    <div className="flux-final-eq-math">{children}</div>
  </div>
);

export const WhereSymbolLegend: React.FC<{
  items: SymbolLegendItem[];
  heading?: string;
}> = ({ items, heading = 'Where:' }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="flux-where-legend select-text" role="note" aria-label="Symbol legend">
      <div className="flux-where-title">{heading}</div>
      <dl className="flux-where-grid">
        {items.map((item) => (
          <div key={`${item.symbol}-${item.description}`} className="flux-where-item">
            <dt className="flux-where-sym">{item.symbol}</dt>
            <dd className="flux-where-desc">
              <span>{item.description}</span>
              {item.unit && <span className="flux-where-unit"> ({item.unit})</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

/**
 * Gold-Standard Textbook Flowing Derivation:
 * Continuous Source Serif 4 prose alternating with centered KaTeX display equations
 * — zero bullets, zero numbered-circle badges.
 */
export const FlowingDerivation: React.FC<FlowingDerivationProps> = ({
  label = 'DERIVATION',
  title,
  children,
  finalEquation,
  symbols,
  className = '',
}) => (
  <section className={`flux-flowing-deriv select-text ${className}`}>
    <div className="flux-flowing-deriv-head">
      <span className="flux-flowing-deriv-kicker">{label}</span>
      {title && <h4 className="flux-flowing-deriv-title">{title}</h4>}
    </div>
    <div className="flux-flowing-deriv-body">{children}</div>
    {finalEquation && <FinalEquationBox>{finalEquation}</FinalEquationBox>}
    {symbols && symbols.length > 0 && <WhereSymbolLegend items={symbols} />}
  </section>
);
