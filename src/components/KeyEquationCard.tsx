import React from 'react';
import { WhereSymbolLegend, type SymbolLegendItem } from './FlowingDerivation';

export interface KeyEquationCardProps {
  /** Equation content (KaTeX or React node). */
  children: React.ReactNode;
  /** Optional right-aligned textbook equation number, e.g. "(8.1)". */
  equationNumber?: string;
  /** Optional attached Where: symbol definitions strip. */
  symbols?: SymbolLegendItem[];
  /** Optional compact SI Unit & Dimensions footer badge. */
  unitMeta?: string;
  className?: string;
}

/**
 * Publication-grade Key Equation Card (replaces ugly `\boxed{...}` wireframes):
 * soft cool-tinted surface, subtle 1px border, crisp 3px indigo left accent bar,
 * optional right-aligned monospace equation number, Where: legend & SI footer.
 */
export const KeyEquationCard: React.FC<KeyEquationCardProps> = ({
  children,
  equationNumber,
  symbols,
  unitMeta,
  className = '',
}) => (
  <div className={`flux-key-eq-wrap select-text ${className}`}>
    <div className="flux-key-eq-card">
      <div className="flux-key-eq-math">{children}</div>
      {equationNumber && (
        <span className="flux-key-eq-num" aria-label={`Equation ${equationNumber}`}>
          {equationNumber}
        </span>
      )}
    </div>
    {unitMeta && <div className="flux-key-eq-meta">{unitMeta}</div>}
    {symbols && symbols.length > 0 && <WhereSymbolLegend items={symbols} />}
  </div>
);
