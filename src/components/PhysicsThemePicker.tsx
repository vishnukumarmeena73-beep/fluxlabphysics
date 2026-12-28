import { Check, Palette, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  HUB_THEMES,
  PHYSICS_THEMES,
  usePhysicsTheme,
} from '../context/PhysicsThemeContext';

interface PhysicsThemePickerProps {
  /** Closes the popover automatically when the route changes. */
  routeKey: string;
}

const FOUR_SUBJECT_CONIC =
  'conic-gradient(from 45deg, #22d3ee 0deg 90deg, #10b981 90deg 180deg, #f59e0b 180deg 270deg, #a78bfa 270deg 360deg)';

export function PhysicsThemePicker({ routeKey }: PhysicsThemePickerProps) {
  const {
    activeScope,
    hubTheme,
    hubThemeMeta,
    setHubTheme,
    hubLiveBg,
    toggleHubLiveBg,
    physicsTheme,
    physicsThemeMeta,
    setPhysicsTheme,
    physicsLiveBg,
    togglePhysicsLiveBg,
  } = usePhysicsTheme();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isHub = activeScope === 'hub';
  const activeMode = isHub ? hubThemeMeta.mode : physicsThemeMeta.mode;
  const activeLiveBg = isHub ? hubLiveBg : physicsLiveBg;
  const handleToggleLiveBg = isHub ? toggleHubLiveBg : togglePhysicsLiveBg;
  const scopeLabel = isHub ? 'Hub Themes' : 'Physics Themes';
  const ariaLabel = isHub ? 'Change Hub Theme' : 'Change Physics Theme';

  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Close popover on route change
  useEffect(() => {
    setOpen(false);
  }, [routeKey]);

  // Close cleanly on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const showSpectrumDot = isHub && hubThemeMeta.isSpectrumDot;
  const triggerDotColor = isHub ? hubThemeMeta.dotColor : physicsThemeMeta.dotColor;

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      {/* Exact same w-9 h-9 rounded-full circular footprint as the original theme button */}
      <button
        id="theme-toggle-btn"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        title={scopeLabel}
        className="relative w-9 h-9 rounded-full inline-flex items-center justify-center border border-slate-200/90 dark:border-white/[0.12] bg-slate-50/90 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.12] hover:border-slate-300 dark:hover:border-cyan-400/40 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
      >
        <Palette className="w-4 h-4 shrink-0" aria-hidden="true" />
        {/* Tiny glowing corner dot reflecting active scope's theme color */}
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-[#070d1b]"
          style={
            showSpectrumDot
              ? {
                  background: FOUR_SUBJECT_CONIC,
                  boxShadow: '0 0 8px rgba(34, 211, 238, 0.75)',
                }
              : {
                  backgroundColor: triggerDotColor,
                  boxShadow: `0 0 8px ${triggerDotColor}`,
                }
          }
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={scopeLabel}
          className="absolute right-0 top-full mt-2.5 z-[70] w-[308px] max-w-[calc(100vw-2rem)] rounded-2xl p-3 shadow-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/95 dark:bg-[#0b1222]/92 text-slate-900 dark:text-slate-100 backdrop-blur-xl"
        >
          <div className="px-2 pb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {scopeLabel}
            </span>
            <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
              {activeMode === 'dark' ? 'Dark' : 'Light'}
            </span>
          </div>

          <div className="space-y-1">
            {isHub
              ? HUB_THEMES.map((opt) => {
                  const isActive = opt.id === hubTheme;
                  const swatchBg = opt.isSpectrumDot
                    ? `radial-gradient(circle at 50% 50%, #050814 0%, #050814 34%, transparent 36%), ${FOUR_SUBJECT_CONIC}`
                    : opt.swatch[3]
                      ? `linear-gradient(135deg, ${opt.swatch[0]} 26%, ${opt.swatch[1]} 54%, ${opt.swatch[2]} 78%, ${opt.swatch[3]} 100%)`
                      : opt.swatch[2]
                        ? `linear-gradient(135deg, ${opt.swatch[0]} 36%, ${opt.swatch[1]} 72%, ${opt.swatch[2]} 100%)`
                        : `linear-gradient(135deg, ${opt.swatch[0]} 50%, ${opt.swatch[1]} 50%)`;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      onClick={() => setHubTheme(opt.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                        isActive
                          ? 'bg-slate-100/90 dark:bg-white/[0.08] border-slate-300 dark:border-white/20 shadow-xs'
                          : 'border-transparent hover:bg-slate-100/70 dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/20 shadow-inner"
                        style={{ background: swatchBg }}
                      />

                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold leading-tight text-slate-900 dark:text-white truncate">
                          {opt.name}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400 truncate">
                          {opt.tag}
                        </div>
                      </div>

                      {isActive && (
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: opt.dotColor }}
                          strokeWidth={2.5}
                        />
                      )}
                    </button>
                  );
                })
              : PHYSICS_THEMES.map((opt) => {
                  const isActive = opt.id === physicsTheme;
                  const grad = opt.swatch[2]
                    ? `linear-gradient(135deg, ${opt.swatch[0]} 36%, ${opt.swatch[1]} 72%, ${opt.swatch[2]} 100%)`
                    : `linear-gradient(135deg, ${opt.swatch[0]} 50%, ${opt.swatch[1]} 50%)`;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      onClick={() => setPhysicsTheme(opt.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                        isActive
                          ? 'bg-slate-100/90 dark:bg-white/[0.08] border-slate-300 dark:border-white/20 shadow-xs'
                          : 'border-transparent hover:bg-slate-100/70 dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/20 shadow-inner"
                        style={{ background: grad }}
                      />

                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold leading-tight text-slate-900 dark:text-white truncate">
                          {opt.name}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400 truncate">
                          {opt.tag}
                        </div>
                      </div>

                      {isActive && (
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: opt.dotColor }}
                          strokeWidth={2.5}
                        />
                      )}
                    </button>
                  );
                })}
          </div>

          {/* Bottom Control Row: Scoped Live Motion Toggle */}
          <div className="border-t border-slate-200/80 dark:border-white/[0.09] pt-2.5 mt-2">
            <button
              type="button"
              role="switch"
              aria-checked={activeLiveBg}
              onClick={handleToggleLiveBg}
              className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left hover:bg-slate-100/70 dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-3.5 h-3.5 shrink-0 text-slate-600 dark:text-slate-300" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold leading-tight text-slate-900 dark:text-white">
                    Live Motion
                  </div>
                  <div className="text-[10px] leading-tight text-slate-500 dark:text-slate-400">
                    {activeLiveBg ? 'On · Animated UHD canvas' : 'Off · Static UHD artwork'}
                  </div>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                  activeLiveBg ? 'bg-cyan-500' : 'bg-slate-300 dark:bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform ${
                    activeLiveBg ? 'translate-x-[18px]' : 'translate-x-[3px]'
                  }`}
                />
              </span>
            </button>

            {activeLiveBg && prefersReduced && (
              <p className="mt-1 px-2.5 text-[10px] text-slate-500 dark:text-slate-400">
                Reduced motion enabled — showing static UHD frame.
              </p>
            )}

            <p className="mt-1.5 px-2.5 text-[11px] opacity-65 text-slate-600 dark:text-slate-400">
              {isHub ? 'Saved separately from Physics themes' : 'Saved separately from Hub themes'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
