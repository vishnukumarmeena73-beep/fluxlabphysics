import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

/**
 * Compact, non-intrusive top-navbar Install App pill shown ONLY when the browser
 * has fired a real `beforeinstallprompt` event and the app is not already installed.
 */
export interface PWAInstallButtonProps {
  hideBelowXl?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  hideBelowXl = false,
}) => {
  const { canInstall, isStandalone, promptInstall } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || isStandalone || !canInstall) {
    return null;
  }

  const handleClick = async () => {
    const outcome = await promptInstall();
    if (outcome === 'dismissed') {
      setDismissed(true);
    }
  };

  return (
    <div className={`relative items-center ${hideBelowXl ? 'hidden xl:flex' : 'flex'}`}>
      <button
        type="button"
        id="pwa-install-btn"
        onClick={handleClick}
        title="Install FluxLab App"
        className="inline-flex items-center justify-center gap-1.5 h-9 w-9 xl:w-auto xl:px-3 rounded-full text-xs font-medium border border-slate-200/90 dark:border-white/[0.12] bg-slate-50/90 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:border-teal-500/40 dark:hover:border-cyan-400/40 hover:bg-slate-100 dark:hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
        <span className="hidden xl:inline">Install App</span>
      </button>
    </div>
  );
};
