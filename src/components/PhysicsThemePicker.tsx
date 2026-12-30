import { Check, Palette } from 'lucide-react';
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

export function PhysicsThemePicker({ routeKey }: PhysicsThemePickerProps) {
  const {
    activeScope,
    hubTheme,
    hubThemeMeta,
    setHubTheme,
    physicsTheme,
    physicsThemeMeta,
    setPhysicsTheme,
  } = usePhysicsTheme();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isHub = activeScope === 'hub';
  const activeMeta = isHub ? hubThemeMeta : physicsThemeMeta;
  const activeThemeId = isHub ? hubTheme : physicsTheme;
  const options = isHub ? HUB_THEMES : PHYSICS_THEMES;
  const handleSelect = isHub ? setHubTheme : setPhysicsTheme;
  const scopeLabel = isHub ? 'Study Theme' : 'Study Theme';
  const ariaLabel = isHub ? 'Change Hub Theme' : 'Change Physics Theme';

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

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      {/* Compact circular trigger matching navbar footprint, flat & glow-free */}
      <button
        id="theme-toggle-btn"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        title={`${activeMeta.name} (${activeMeta.mode === 'dark' ? 'Dark' : 'Light'})`}
        className="relative w-9 h-9 rounded-full inline-flex items-center justify-center border transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2"
        style={{
          backgroundColor: 'var(--study-surface)',
          borderColor: 'var(--study-border)',
          color: 'var(--study-ink)',
        }}
      >
        <Palette className="w-4 h-4 shrink-0" aria-hidden="true" />
        {/* Calm flat accent dot indicating active theme */}
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full"
          style={{
            backgroundColor: activeMeta.accent,
            boxShadow: '0 0 0 2px var(--study-nav-bg)',
          }}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={scopeLabel}
          className="absolute right-0 top-full mt-2.5 z-[70] w-[292px] max-w-[calc(100vw-2rem)] rounded-2xl p-2.5 border shadow-sm"
          style={{
            backgroundColor: 'var(--study-surface)',
            borderColor: 'var(--study-border)',
            color: 'var(--study-ink)',
          }}
        >
          <div className="px-2 pb-2 pt-0.5 flex items-center justify-between">
            <span
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--study-ink-muted)' }}
            >
              {scopeLabel}
            </span>
            <span
              className="text-[10.5px] font-medium"
              style={{ color: 'var(--study-ink-muted)' }}
            >
              {activeMeta.mode === 'dark' ? 'Dark' : 'Light'}
            </span>
          </div>

          <div className="space-y-1">
            {options.map((opt) => {
              const isActive = opt.id === activeThemeId;

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isActive}
                  onClick={() => handleSelect(opt.id)}
                  className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2"
                  style={{
                    backgroundColor: isActive ? 'var(--study-panel)' : 'transparent',
                    borderColor: isActive ? opt.accent : 'transparent',
                  }}
                >
                  {/* Calm flat swatch: page bg / card surface / accent */}
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full shrink-0 border flex items-center justify-center overflow-hidden"
                    style={{
                      backgroundColor: opt.backdrop,
                      borderColor: opt.border,
                    }}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{
                        backgroundColor: opt.accent,
                        boxShadow: `0 0 0 2px ${opt.surface}`,
                      }}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div
                      className="text-xs font-semibold leading-tight truncate"
                      style={{ color: 'var(--study-ink)' }}
                    >
                      {opt.name}
                    </div>
                    <div
                      className="mt-0.5 text-[11px] leading-tight truncate"
                      style={{ color: 'var(--study-ink-muted)' }}
                    >
                      {opt.tag}
                    </div>
                  </div>

                  {isActive && (
                    <Check
                      className="w-4 h-4 shrink-0"
                      style={{ color: opt.accent }}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="border-t pt-2 mt-2 px-2"
            style={{ borderColor: 'var(--study-border)' }}
          >
            <p
              className="text-[11px] leading-snug"
              style={{ color: 'var(--study-ink-muted)' }}
            >
              Static, low-glare reading palette ·{' '}
              {isHub ? 'Saved for Home' : 'Saved for Physics'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
