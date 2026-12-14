import React, { useEffect } from 'react';
import { loadFormulaSheets, type LoadedClassBundle } from '../data/dataLoader';
import type { ChapterFormulaSheet } from '../data/types';
import { trackEvent } from '../utils/analytics';

declare global {
  interface Window {
    __renderFormulaSheetWithLoadedData__?: (
      chapterNum: number,
      overrideClass: string | null | undefined,
      loadedClassKey: 'IX' | 'X' | 'XI' | 'XII',
      sheetsMap: Record<number, ChapterFormulaSheet>,
    ) => void;
    __mergeLoadedClassBundle__?: (bundle: LoadedClassBundle) => void;
  }
}

export interface FormulaSheetModalProps {
  request: { chapterNum: number; classId: string | null } | null;
  onClose: () => void;
}

/**
 * Lazy-loaded controller for the Formula & Graph Compendium modal.
 * Fetches ONLY the active class's formula sheets via loadFormulaSheets()
 * and hydrates the existing 3-col (Class X) / 4-col (Class XII) modal DOM.
 */
export const FormulaSheetModal: React.FC<FormulaSheetModalProps> = ({
  request,
  onClose,
}) => {
  useEffect(() => {
    if (!request) return;
    let cancelled = false;
    const rawCls = request.classId || window.__getPortalState__?.()?.activeClass || 'XII';
    const isClass10 = rawCls === 'X' || rawCls === 'Class X';
    const isClass11 = rawCls === 'XI' || rawCls === 'Class XI';
    const isClass9 = rawCls === 'IX' || rawCls === 'Class IX';
    const targetKey: 'IX' | 'X' | 'XI' | 'XII' = isClass9
      ? 'IX'
      : isClass10
      ? 'X'
      : isClass11
      ? 'XI'
      : 'XII';
    const classDisplay = isClass9
      ? 'Class IX'
      : isClass10
      ? 'Class X'
      : isClass11
      ? 'Class XI'
      : 'Class XII';

    trackEvent('formula_sheet_open', {
      class_level: targetKey,
      chapter: request.chapterNum,
    });

    const modalEl = document.getElementById('formula-sheet-modal');
    const bodyEl = document.getElementById('formula-sheet-body');
    const titleEl = document.getElementById('fs-modal-title');

    if (modalEl && bodyEl) {
      modalEl.classList.remove('hidden');
      if (titleEl) {
        titleEl.textContent = `Loading ${classDisplay} Formula & Graph Sheet…`;
      }
      bodyEl.innerHTML = `
        <div class="py-16 flex flex-col items-center justify-center gap-3 text-center">
          <div class="w-8 h-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-600 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin"></div>
          <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">Loading ${classDisplay} Formula &amp; Graph Compendium…</p>
          <p class="text-xs text-slate-400 dark:text-slate-500">Fetching formulas, SI units, and CBSE board graphs on demand</p>
        </div>
      `;
    }

    loadFormulaSheets(targetKey)
      .then((sheetsMap) => {
        if (cancelled) return;
        window.__renderFormulaSheetWithLoadedData__?.(
          request.chapterNum,
          request.classId,
          targetKey,
          sheetsMap,
        );
      })
      .catch(() => {
        if (cancelled || !bodyEl) return;
        bodyEl.innerHTML = `
          <div class="py-12 text-center">
            <p class="text-sm font-semibold text-rose-600 dark:text-rose-400">Could not load Formula &amp; Graph Sheet. Please try again.</p>
          </div>
        `;
      });

    return () => {
      cancelled = true;
    };
  }, [request]);

  useEffect(() => {
    if (!request) return;
    const closeBtn = document.getElementById('close-formula-sheet-btn');
    const modalEl = document.getElementById('formula-sheet-modal');
    const handleBackdrop = (e: MouseEvent) => {
      if (e.target === modalEl) onClose();
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    closeBtn?.addEventListener('click', onClose);
    modalEl?.addEventListener('click', handleBackdrop);
    window.addEventListener('keydown', handleEsc);
    return () => {
      closeBtn?.removeEventListener('click', onClose);
      modalEl?.removeEventListener('click', handleBackdrop);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [request, onClose]);

  return null;
};

export default FormulaSheetModal;
