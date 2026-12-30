import React from 'react';

export interface ObservatoryNightBackdropProps {
  /** Retained for API compatibility; renders a static flat dark surface only. */
  isDark: boolean;
  /** Ignored — all backgrounds are intentionally 100% static. */
  animate?: boolean;
}

/**
 * Replaced with a 100% static flat surface (no canvas, no animation loop,
 * no stars/moon/laser/radio pulses).
 */
export const ObservatoryNightBackdrop: React.FC<ObservatoryNightBackdropProps> = ({
  isDark,
}) => {
  if (!isDark) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0"
      style={{ backgroundColor: 'var(--study-bg, #14181F)' }}
    />
  );
};
