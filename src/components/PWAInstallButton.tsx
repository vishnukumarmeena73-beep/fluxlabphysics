import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

/**
 * Compact, non-intrusive top-navbar Install App pill shown ONLY when the browser
 * has fired a real `beforeinstallprompt` event and the app is not already installed.
 */
export const PWAInstallButton: React.FC = () => {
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
    <div className="relative flex items-center">
      <button
        type="button"
        id="pwa-install-btn"
        onClick={handleClick}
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
    </div>
  );
};
