import React from 'react';
import { usePhysicsTheme } from '../context/PhysicsThemeContext';

interface PhysicsLiveBackgroundProps {
  /** Retained for prop compatibility across routes; all surfaces are now calm & static. */
  isStudyRoute?: boolean;
}

/**
 * 100% static flat background layer for Physics, PYQ Bank, and JEE routes.
 * Zero canvas loops, zero particles, zero peripheral motion while reading equations.
 */
export const PhysicsLiveBackground: React.FC<PhysicsLiveBackgroundProps> = () => {
  const { physicsThemeMeta } = usePhysicsTheme();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ backgroundColor: physicsThemeMeta.backdrop }}
    />
  );
};
