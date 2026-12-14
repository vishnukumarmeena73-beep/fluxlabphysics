import React, { useId } from 'react';

export interface FluxLabLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Reusable FluxLab brand identity mark: rounded dark-slate/indigo badge with a
 * translucent cyan flux-surface diamond pierced by 3 glowing vector flux lines.
 */
export const FluxLabLogo: React.FC<FluxLabLogoProps> = ({
  size = 34,
  showWordmark = true,
  className = '',
}) => {
  const rawId = useId();
  const uid = `fl-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-xs"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id={`${uid}-border`} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id={`${uid}-flux`} x1="5" y1="27" x2="31" y2="9" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <marker
            id={`${uid}-arr`}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="4.2"
            markerHeight="4.2"
            orient="auto"
          >
            <path d="M 0 1 L 7 4 L 0 7 Z" fill="#818cf8" />
          </marker>
        </defs>

        {/* Rounded dark-slate/indigo badge with cyan-indigo border glow */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          fill={`url(#${uid}-bg)`}
          stroke={`url(#${uid}-border)`}
          strokeWidth="1.4"
        />

        {/* Back halves of curved flux lines before diamond surface */}
        <path
          d="M 6.5 23.5 Q 11 19.5 14.5 17"
          stroke="#38bdf8"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        <path
          d="M 9.5 27.5 Q 14 23.5 17.5 21"
          stroke="#38bdf8"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />

        {/* Sleek tilted geometric flux-surface diamond */}
        <polygon
          points="18,7.2 26.8,18 18,28.8 9.2,18"
          transform="rotate(-14 18 18)"
          fill="#38bdf8"
          fillOpacity="0.16"
          stroke="#38bdf8"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />

        {/* Three smooth parallel curved flux lines piercing diagonally with crisp arrowheads */}
        <path
          d="M 6.5 17.5 Q 16.5 9.5 28.2 9.5"
          stroke={`url(#${uid}-flux)`}
          strokeWidth="1.55"
          strokeLinecap="round"
          markerEnd={`url(#${uid}-arr)`}
        />
        <path
          d="M 7.5 22.5 Q 18 15 29.5 14.5"
          stroke={`url(#${uid}-flux)`}
          strokeWidth="1.7"
          strokeLinecap="round"
          markerEnd={`url(#${uid}-arr)`}
        />
        <path
          d="M 9.5 27.2 Q 19.5 20.5 29.2 19.8"
          stroke={`url(#${uid}-flux)`}
          strokeWidth="1.55"
          strokeLinecap="round"
          markerEnd={`url(#${uid}-arr)`}
        />
      </svg>

      {showWordmark && (
        <span
          className="font-extrabold tracking-tight text-lg leading-none whitespace-nowrap"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
        >
          <span className="text-slate-900 dark:text-white">Flux</span>
          <span className="text-cyan-600 dark:text-cyan-400">Lab</span>
        </span>
      )}
    </span>
  );
};

export default FluxLabLogo;
