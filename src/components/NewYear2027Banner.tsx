import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

const EXPIRY_TIMESTAMP_MS = new Date('2027-01-07T23:59:59+05:30').getTime();
const DISMISSED_STORAGE_KEY = 'fluxlab_ny2027_dismissed';
const SPARKLE_SEEN_STORAGE_KEY = 'fluxlab_ny2027_sparkle_seen';

const SPARKLE_SPECS: ReadonlyArray<{
  top: string;
  left: string;
  size: number;
  delayMs: number;
  durationMs: number;
}> = [
  { top: '18%', left: '10%', size: 8, delayMs: 80, durationMs: 2100 },
  { top: '72%', left: '18%', size: 6, delayMs: 260, durationMs: 1950 },
  { top: '24%', left: '42%', size: 9, delayMs: 150, durationMs: 2250 },
  { top: '76%', left: '54%', size: 6, delayMs: 420, durationMs: 1900 },
  { top: '20%', left: '72%', size: 8, delayMs: 120, durationMs: 2150 },
  { top: '68%', left: '84%', size: 7, delayMs: 320, durationMs: 2050 },
  { top: '34%', left: '92%', size: 6, delayMs: 500, durationMs: 1850 },
];

function shouldRenderInitially(): boolean {
  if (typeof window === 'undefined') return false;
  if (Date.now() > EXPIRY_TIMESTAMP_MS) return false;
  try {
    return localStorage.getItem(DISMISSED_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export const NewYear2027Banner: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => shouldRenderInitially());
  const [sparkling, setSparkling] = useState(false);

  // Lightweight 2.5s golden starlight sparkle on first view only (respects reduced motion)
  useEffect(() => {
    if (!visible || typeof window === 'undefined') return;
    if (Date.now() > EXPIRY_TIMESTAMP_MS) {
      setVisible(false);
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let alreadySeen = false;
    try {
      alreadySeen = localStorage.getItem(SPARKLE_SEEN_STORAGE_KEY) === '1';
    } catch {
      return;
    }
    if (alreadySeen) return;

    try {
      localStorage.setItem(SPARKLE_SEEN_STORAGE_KEY, '1');
    } catch {
      // Ignore storage quota errors
    }

    setSparkling(true);
    const timer = window.setTimeout(() => setSparkling(false), 2500);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  const handleDismiss = () => {
    try {
      localStorage.setItem(DISMISSED_STORAGE_KEY, '1');
    } catch {
      // Ignore storage quota errors
    }
    setVisible(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2.5 sm:pt-3.5 sm:pb-3">
      <aside
        role="region"
        aria-label="Happy New Year 2027 greeting"
        className="relative overflow-hidden rounded-2xl border border-amber-500/35 dark:border-amber-400/30 bg-gradient-to-r from-[#fffdf7]/95 via-[#fef8e8]/95 to-[#fffaf0]/95 dark:from-[#0f172a]/82 dark:via-[#141926]/82 dark:to-[#17161d]/82 backdrop-blur-xl shadow-[0_10px_28px_-16px_rgba(217,119,6,0.32)] dark:shadow-[0_14px_34px_-18px_rgba(251,191,36,0.22)] px-4 py-3.5 sm:px-6 sm:py-4 transition-colors"
      >
        {/* Subtle ambient radial glow (warm champagne gold) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-10 w-56 h-40 rounded-full bg-amber-300/22 dark:bg-amber-400/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-14 right-8 w-64 h-40 rounded-full bg-yellow-200/24 dark:bg-amber-300/10 blur-3xl"
        />

        {/* First-view-only 2.5s golden starlight sparkle (skipped for prefers-reduced-motion) */}
        {sparkling && (
          <>
            <style>{`
              @keyframes fluxNy2027Sparkle {
                0% { opacity: 0; transform: scale(0.35) rotate(0deg); }
                28% { opacity: 0.95; transform: scale(1.1) rotate(32deg); }
                62% { opacity: 0.65; transform: scale(0.8) rotate(68deg); }
                100% { opacity: 0; transform: scale(0.25) rotate(110deg); }
              }
            `}</style>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {SPARKLE_SPECS.map((s, idx) => (
                <svg
                  key={idx}
                  viewBox="0 0 16 16"
                  style={{
                    position: 'absolute',
                    top: s.top,
                    left: s.left,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    animation: `fluxNy2027Sparkle ${s.durationMs}ms ease-in-out ${s.delayMs}ms 1 both`,
                  }}
                  className="text-amber-500 dark:text-amber-300"
                  fill="currentColor"
                >
                  <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
                </svg>
              ))}
            </div>
          </>
        )}

        {/* Accessible Dismiss Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss New Year greeting"
          title="Dismiss"
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-20 w-7 h-7 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-amber-100/80 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Card Content */}
        <div className="relative z-10 pr-7 sm:pr-8 flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-6">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100/95 border border-amber-400/50 text-[10.5px] font-sans font-extrabold tracking-[0.12em] uppercase text-amber-900 dark:bg-amber-400/15 dark:border-amber-300/35 dark:text-amber-200 whitespace-nowrap">
                <span aria-hidden="true">✦</span> HAPPY NEW YEAR 2027
              </span>
            </div>

            <h2
              className="text-lg sm:text-[1.32rem] font-bold tracking-tight text-slate-900 dark:text-amber-50 leading-snug"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              New Year. Clear Concepts. Confident Exams.
            </h2>

            <p className="text-xs sm:text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
              Wishing every Class IX–XII &amp; JEE student a focused, fearless 2027. Start Day 1 strong with free NCERT notes, CBSE PYQ Banks, and live NTA CBT mocks.
            </p>
          </div>

          <Link
            to="/jee-test"
            className="group inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-amber-700 hover:bg-amber-800 text-white dark:bg-gradient-to-r dark:from-amber-400 dark:to-amber-300 dark:hover:from-amber-300 dark:hover:to-yellow-200 dark:text-slate-950 text-xs sm:text-[13px] font-sans font-extrabold shadow-xs transition-all whitespace-nowrap shrink-0 self-start md:self-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <span>Start First 2027 Mock</span>
            <ArrowRight
              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </aside>
    </div>
  );
};
