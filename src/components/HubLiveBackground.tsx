import React from 'react';
import { usePhysicsTheme } from '../context/PhysicsThemeContext';

/**
 * 100% static flat background layer for the Home Hub (/).
 * Zero canvas loops, zero particles, zero GPU/CPU drain while reading.
 */
export const HubLiveBackground: React.FC = () => {
  const { hubThemeMeta } = usePhysicsTheme();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ backgroundColor: hubThemeMeta.backdrop }}
    />
  );
};
