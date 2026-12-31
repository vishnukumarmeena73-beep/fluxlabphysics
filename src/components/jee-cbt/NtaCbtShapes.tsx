import React from 'react';
import type { NtaQuestionStatus } from './cbtTypes';

interface NtaStatusBadgeProps {
  status: NtaQuestionStatus;
  label: string | number;
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', { box: string; text: string; badge: string }> = {
  sm: { box: 'w-8 h-8', text: 'text-xs', badge: 'w-3 h-3 -bottom-0.5 -right-0.5' },
  md: { box: 'w-10 h-10', text: 'text-sm', badge: 'w-3.5 h-3.5 -bottom-0.5 -right-0.5' },
  lg: { box: 'w-11 h-11', text: 'text-sm', badge: 'w-4 h-4 -bottom-0.5 -right-0.5' },
};

/**
 * Authentic NTA JEE Main Computer-Based Test palette & legend shapes:
 * 1. attempted: green upward-notched shield
 * 2. not_attempted: orange-red downward-notched shield
 * 3. marked: purple circle
 * 4. not_viewed: grey rounded square
 * 5. answered_marked: purple circle with small green check badge
 */
export const NtaStatusShape: React.FC<NtaStatusBadgeProps> = ({
  status,
  label,
  size = 'md',
  isActive = false,
}) => {
  const s = SIZE_CLASSES[size];
  const ring = isActive ? 'ring-2 ring-blue-600 ring-offset-1 ring-offset-white' : '';

  if (status === 'attempted') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 select-none ${s.box} ${ring} rounded-sm`}
      >
        <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]" aria-hidden="true">
          <path
            d="M4 12 L20 2 L36 12 L36 37 Q36 39 34 39 L6 39 Q4 39 4 37 Z"
            fill="#16a34a"
            stroke="#15803d"
            strokeWidth="1"
          />
        </svg>
        <span className={`relative z-10 font-bold text-white leading-none tabular-nums pt-1 ${s.text}`}>
          {label}
        </span>
      </span>
    );
  }

  if (status === 'not_attempted') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 select-none ${s.box} ${ring} rounded-sm`}
      >
        <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]" aria-hidden="true">
          <path
            d="M4 3 Q4 1 6 1 L34 1 Q36 1 36 3 L36 28 L20 38 L4 28 Z"
            fill="#ea580c"
            stroke="#c2410c"
            strokeWidth="1"
          />
        </svg>
        <span className={`relative z-10 font-bold text-white leading-none tabular-nums pb-1 ${s.text}`}>
          {label}
        </span>
      </span>
    );
  }

  if (status === 'marked') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 rounded-full bg-[#6d28d9] border border-[#5b21b6] text-white font-bold tabular-nums shadow-[0_1px_1px_rgba(0,0,0,0.12)] select-none ${s.box} ${s.text} ${ring}`}
      >
        {label}
      </span>
    );
  }

  if (status === 'answered_marked') {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 rounded-full bg-[#6d28d9] border border-[#5b21b6] text-white font-bold tabular-nums shadow-[0_1px_1px_rgba(0,0,0,0.12)] select-none ${s.box} ${s.text} ${ring}`}
      >
        {label}
        <span
          className={`absolute ${s.badge} rounded-full bg-[#16a34a] border-2 border-white flex items-center justify-center`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.2 6.2 L4.8 8.8 L9.8 3.2" />
          </svg>
        </span>
      </span>
    );
  }

  // not_viewed: grey rounded square
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 rounded-md bg-slate-200 border border-slate-300 text-slate-800 font-bold tabular-nums select-none ${s.box} ${s.text} ${ring}`}
    >
      {label}
    </span>
  );
};
