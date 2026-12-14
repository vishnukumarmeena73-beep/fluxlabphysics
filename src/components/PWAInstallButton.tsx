import React, { useEffect, useRef, useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

/**
 * Compact, non-intrusive top-navbar Install App pill shown only when the app is installable
 * (or on iOS Safari where manual Add-to-Home-Screen guidance applies) and never when already installed.
 */
export const PWAInstallButton: React.FC = () => {
  const { canInstall, isIOS, isStandalone, promptInstall } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [showIOSPopover, setShowIOSPopover] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showIOSPopover) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowIOSPopover(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIOSPopover(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showIOSPopover]);

  if (dismissed || isStandalone || (!canInstall && !isIOS)) {
    return null;
  }

  const handleClick = async () => {
    if (canInstall) {
      const outcome = await promptInstall();
      if (outcome === 'dismissed') {
        setDismissed(true);
      }
      return;
    }
    if (isIOS) {
      setShowIOSPopover((prev) => !prev);
    }
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        id="pwa-install-btn"
        onClick={handleClick}
        aria-expanded={isIOS && !canInstall ? showIOSPopover : undefined}
        title="Install FluxLab App"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-cyan-500/40 bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <svg
          className="w-3.5 h-3.5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
        <span>Install App</span>
      </button>

      {isIOS && !canInstall && showIOSPopover && (
        <div
          role="dialog"
          aria-label="Install FluxLab on iOS"
          className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-2xl z-50 text-left space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              Install FluxLab on iPhone / iPad
            </p>
            <button
              type="button"
              onClick={() => setShowIOSPopover(false)}
              aria-label="Close install instructions"
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-0.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            1. Tap the <strong className="text-slate-900 dark:text-white">Share</strong> button in Safari · 2. Select{' '}
            <strong className="text-slate-900 dark:text-white">&lsquo;Add to Home Screen&rsquo;</strong>
          </p>
          <div className="pt-1 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowIOSPopover(false);
                setDismissed(true);
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
