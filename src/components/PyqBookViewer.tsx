import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  KeyRound,
  Maximize2,
  Minimize2,
  UploadCloud,
} from 'lucide-react';
import type { PyqBankChapter } from '../data/pyqBankCatalog';

export type BookViewMode = 'book' | 'single';
export type ZoomPreset = 75 | 100 | 125 | 150;

const ZOOM_PRESETS: ZoomPreset[] = [75, 100, 125, 150];

export interface PyqBookViewerProps {
  chapter: PyqBankChapter;
  isActive: boolean;
  isTabInactive: boolean;
  onJumpToQuiz?: () => void;
  onSpreadChange?: (label: string) => void;
}

function getPageSrc(imageFolder: string, pageNo: number): string {
  return `${imageFolder}/page-${String(pageNo).padStart(2, '0')}.webp`;
}

export const PyqBookViewer: React.FC<PyqBookViewerProps> = ({
  chapter,
  isActive,
  isTabInactive,
  onJumpToQuiz,
  onSpreadChange,
}) => {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );
  const [viewMode, setViewMode] = useState<BookViewMode>(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
      ? 'book'
      : 'single',
  );
  const [anchorPage, setAnchorPage] = useState<number>(1);
  const [zoom, setZoom] = useState<ZoomPreset>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | 'none'>('none');
  const [turnTick, setTurnTick] = useState<number>(0);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const [jumpValue, setJumpValue] = useState<string>('1');
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Track viewport breakpoint (< 1024px automatically defaults to single-page mode)
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onDesktopChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      setViewMode(e.matches ? 'book' : 'single');
    };
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    setIsDesktop(mqDesktop.matches);
    setReducedMotion(mqMotion.matches);
    mqDesktop.addEventListener('change', onDesktopChange);
    mqMotion.addEventListener('change', onMotionChange);
    return () => {
      mqDesktop.removeEventListener('change', onDesktopChange);
      mqMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Reset book state cleanly when switching chapters
  useEffect(() => {
    setAnchorPage(1);
    setJumpValue('1');
    setTurnDir('none');
    setTurnTick(0);
    setFailedPages({});
  }, [chapter.slug]);

  // Listen to browser fullscreen exit (e.g. pressing Escape)
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement === stageRef.current));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const effectiveMode: BookViewMode = isDesktop ? viewMode : 'single';
  const totalPages = chapter.pageCount;

  // Compute current spread pages ([left, right] in book mode, [page] in single mode)
  const { leftPage, rightPage, visiblePages, canPrev, canNext, spreadLabel } = useMemo(() => {
    if (effectiveMode === 'single') {
      const p = Math.min(Math.max(1, anchorPage), totalPages);
      return {
        leftPage: p,
        rightPage: null as number | null,
        visiblePages: [p],
        canPrev: p > 1,
        canNext: p < totalPages,
        spreadLabel: `Page ${p} of ${totalPages}`,
      };
    }

    // Book View spread snaps cleanly to odd left-hand pages: [1,2], [3,4], ...
    const clamped = Math.min(Math.max(1, anchorPage), totalPages);
    const l = clamped % 2 === 1 ? clamped : Math.max(1, clamped - 1);
    const r = l + 1 <= totalPages ? l + 1 : null;
    const label = r ? `Pages ${l}–${r} of ${totalPages}` : `Page ${l} of ${totalPages}`;
    return {
      leftPage: l,
      rightPage: r,
      visiblePages: r ? [l, r] : [l],
      canPrev: l > 1,
      canNext: r ? r < totalPages : false,
      spreadLabel: label,
    };
  }, [anchorPage, effectiveMode, totalPages]);

  // Sync quick-jump input and parent spread counter badge
  useEffect(() => {
    setJumpValue(String(leftPage));
    onSpreadChange?.(spreadLabel);
  }, [leftPage, spreadLabel, onSpreadChange]);

  const goToPage = useCallback(
    (targetPage: number, direction: 'next' | 'prev' | 'none' = 'none') => {
      const clamped = Math.min(Math.max(1, targetPage), totalPages);
      const snapped =
        effectiveMode === 'book'
          ? clamped % 2 === 1
            ? clamped
            : Math.max(1, clamped - 1)
          : clamped;
      if (snapped === leftPage) return;
      setTurnDir(direction);
      setTurnTick((t) => t + 1);
      setAnchorPage(snapped);
    },
    [effectiveMode, leftPage, totalPages],
  );

  const handlePrev = useCallback(() => {
    if (!canPrev) return;
    const step = effectiveMode === 'book' ? 2 : 1;
    goToPage(leftPage - step, 'prev');
  }, [canPrev, effectiveMode, goToPage, leftPage]);

  const handleNext = useCallback(() => {
    if (!canNext) return;
    const step = effectiveMode === 'book' ? 2 : 1;
    goToPage(leftPage + step, 'next');
  }, [canNext, effectiveMode, goToPage, leftPage]);

  const handleJumpAnswerKey = useCallback(() => {
    goToPage(totalPages, totalPages > leftPage ? 'next' : 'prev');
  }, [goToPage, leftPage, totalPages]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(jumpValue);
    if (!Number.isFinite(parsed)) {
      setJumpValue(String(leftPage));
      return;
    }
    const dir = parsed > leftPage ? 'next' : parsed < leftPage ? 'prev' : 'none';
    goToPage(Math.round(parsed), dir);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (document.fullscreenElement === stageRef.current) {
        await document.exitFullscreen();
      } else if (stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  };

  // Keyboard shortcuts: ArrowLeft / ArrowRight when viewing pages
  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, handlePrev, handleNext]);

  // Preload next and previous spreads so page turns feel instantaneous
  useEffect(() => {
    const toPreload: number[] = [];
    if (effectiveMode === 'book') {
      const nextStart = leftPage + 2;
      const prevStart = leftPage - 2;
      for (const p of [nextStart, nextStart + 1, prevStart, prevStart + 1]) {
        if (p >= 1 && p <= totalPages) toPreload.push(p);
      }
    } else {
      for (const p of [leftPage + 1, leftPage + 2, leftPage - 1]) {
        if (p >= 1 && p <= totalPages) toPreload.push(p);
      }
    }
    const imgs: HTMLImageElement[] = toPreload.map((p) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getPageSrc(chapter.imageFolder, p);
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, [chapter.imageFolder, effectiveMode, leftPage, totalPages]);

  // Horizontal touch-swipe handlers for mobile / tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const stopDefault = (e: React.SyntheticEvent) => e.preventDefault();

  // Base book width scales smoothly with zoom presets
  const baseWidthPx = effectiveMode === 'book' ? 1120 : 760;
  const scaledMaxWidth = Math.round((baseWidthPx * zoom) / 100);

  const turnAnimClass =
    reducedMotion || turnDir === 'none'
      ? ''
      : turnDir === 'next'
        ? 'pyq-book-turn-next'
        : 'pyq-book-turn-prev';

  const renderPageFace = (pageNo: number, side: 'left' | 'right' | 'single') => {
    const src = getPageSrc(chapter.imageFolder, pageNo);
    const hasFailed = Boolean(failedPages[pageNo]);

    return (
      <div
        key={`page-${pageNo}`}
        className={`relative bg-white overflow-hidden flex items-center justify-center min-h-[320px] sm:min-h-[420px] ${
          side === 'left'
            ? 'rounded-l-[10px]'
            : side === 'right'
              ? 'rounded-r-[10px]'
              : 'rounded-[12px]'
        }`}
        onContextMenu={stopDefault}
        onDragStart={stopDefault}
      >
        {hasFailed ? (
          <div className="px-6 py-16 text-center bg-white dark:bg-[#111827] w-full h-full flex flex-col items-center justify-center gap-2">
            <UploadCloud className="w-6 h-6 text-slate-400" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 max-w-xs">
              This chapter&apos;s read-only pages are being uploaded shortly.
            </p>
            <p className="text-xs text-slate-400 tabular-nums">
              Page {pageNo} of {totalPages}
            </p>
          </div>
        ) : (
          <>
            <img
              src={src}
              alt={`${chapter.title} — PYQ Bank Page ${pageNo} of ${totalPages}`}
              loading="eager"
              decoding="async"
              draggable={false}
              onError={() =>
                setFailedPages((prev) => (prev[pageNo] ? prev : { ...prev, [pageNo]: true }))
              }
              className="block w-full h-auto pointer-events-none select-none"
            />
            {/* Transparent protective overlay + subtle diagonal watermark */}
            <div
              aria-hidden="true"
              className="pyq-watermark-overlay pointer-events-none select-none absolute inset-0"
            />
            {/* Subtle bottom-edge page number folio */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-2 px-2 py-0.5 rounded-full bg-slate-950/60 text-white text-[10px] font-semibold tabular-nums backdrop-blur-xs ${
                side === 'left' ? 'left-3' : 'right-3'
              }`}
            >
              {pageNo}
            </span>
          </>
        )}

        {/* Realistic spine gutter shadow on facing inner binding edges */}
        {side === 'left' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14"
            style={{
              background:
                'linear-gradient(to left, rgba(15, 23, 42, 0.22) 0%, rgba(15, 23, 42, 0.08) 38%, rgba(15, 23, 42, 0) 100%)',
            }}
          />
        )}
        {side === 'right' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14"
            style={{
              background:
                'linear-gradient(to right, rgba(15, 23, 42, 0.22) 0%, rgba(15, 23, 42, 0.08) 38%, rgba(15, 23, 42, 0) 100%)',
            }}
          />
        )}

        {/* Subtle outer-edge paper sheen */}
        {side === 'left' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3"
            style={{
              background: 'linear-gradient(to right, rgba(15, 23, 42, 0.06), transparent)',
            }}
          />
        )}
        {side === 'right' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-3"
            style={{
              background: 'linear-gradient(to left, rgba(15, 23, 42, 0.06), transparent)',
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className={`w-full flex flex-col gap-4 ${
        isFullscreen
          ? 'bg-[#efeae1] dark:bg-[#060b16] p-4 sm:p-6 overflow-y-auto h-screen'
          : ''
      }`}
    >
      {/* Inline scoped CSS for smooth 260ms book page-turn transitions (zero edits to index.css) */}
      <style>{`
        @keyframes pyqTurnNext {
          from { opacity: 0.45; transform: translateX(18px) scale(0.992); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes pyqTurnPrev {
          from { opacity: 0.45; transform: translateX(-18px) scale(0.992); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        .pyq-book-turn-next {
          animation: pyqTurnNext 260ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pyq-book-turn-prev {
          animation: pyqTurnPrev 260ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (prefers-reduced-motion: reduce) {
          .pyq-book-turn-next,
          .pyq-book-turn-prev {
            animation: none !important;
          }
        }
      `}</style>

      {/* Compact Book Control Bar */}
      <div className="max-w-6xl w-full mx-auto rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md px-3 sm:px-4 py-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: View mode toggle (desktop only) + Spread indicator & quick jump */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <div className="hidden lg:inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setViewMode('book')}
              aria-pressed={viewMode === 'book'}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'book'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              aria-pressed={viewMode === 'single'}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'single'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Single Page</span>
            </button>
          </div>

          {/* Prev / Spread Label / Quick Jump / Next */}
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canPrev}
              aria-label="Previous spread"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums px-1 whitespace-nowrap">
              {spreadLabel}
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canNext}
              aria-label="Next spread"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <form onSubmit={handleJumpSubmit} className="hidden sm:inline-flex items-center gap-1 ml-1">
              <label htmlFor={`pyq-jump-${chapter.slug}`} className="sr-only">
                Jump to page
              </label>
              <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">Go</span>
              <input
                id={`pyq-jump-${chapter.slug}`}
                type="number"
                min={1}
                max={totalPages}
                value={jumpValue}
                onChange={(e) => setJumpValue(e.target.value)}
                onBlur={handleJumpSubmit}
                className="w-12 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-center text-slate-800 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-cyan-400"
              />
            </form>
          </div>
        </div>

        {/* Right: Jump to Answer Key + Zoom Presets + Fullscreen */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleJumpAnswerKey}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/45 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 text-[11.5px] font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Jump to Answer Key</span>
          </button>

          {/* Zoom Preset Pills */}
          <div
            className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700"
            role="group"
            aria-label="Page zoom presets"
          >
            {ZOOM_PRESETS.map((preset) => {
              const active = zoom === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setZoom(preset)}
                  aria-pressed={active}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold tabular-nums transition-all cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-950 text-[#0c3b46] dark:text-cyan-300 shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {preset}%
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen reader' : 'Open fullscreen reader'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen book view'}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Realistic Open-Book Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative w-full rounded-[24px] border border-stone-300/70 dark:border-slate-800 bg-[#ece8df] dark:bg-[#080e1d] px-2 sm:px-6 lg:px-10 py-5 sm:py-7 shadow-inner overflow-x-auto transition-[filter] duration-200 ${
          isTabInactive ? 'blur-xl pointer-events-none' : ''
        }`}
      >
        {/* Subtle floating edge arrows on large screens */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canPrev}
          aria-label="Turn to previous page"
          className="hidden md:flex absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md hover:scale-105 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-25 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!canNext}
          aria-label="Turn to next page"
          className="hidden md:flex absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md hover:scale-105 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-25 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Scaled Open-Book Deck */}
        <div
          className="mx-auto relative"
          style={{
            width: '100%',
            maxWidth: `${scaledMaxWidth}px`,
            minWidth: zoom > 100 ? `${scaledMaxWidth}px` : undefined,
          }}
        >
          {/* Realistic multi-layer page-stack deck shadow */}
          <div
            key={`${effectiveMode}-${leftPage}-${turnTick}`}
            className={`relative rounded-[12px] ${turnAnimClass}`}
            style={{
              boxShadow:
                effectiveMode === 'book'
                  ? '-4px 0 0 -1px #e7e5e4, -7px 0 0 -2px #d6d3d1, 4px 0 0 -1px #e7e5e4, 7px 0 0 -2px #d6d3d1, 0 20px 44px -16px rgba(15, 23, 42, 0.36)'
                  : '3px 0 0 -1px #e7e5e4, 6px 0 0 -2px #d6d3d1, 0 18px 36px -14px rgba(15, 23, 42, 0.32)',
            }}
          >
            {effectiveMode === 'book' ? (
              <div className="grid grid-cols-2 relative rounded-[12px] overflow-hidden border border-slate-300/80 dark:border-slate-700/80 bg-white">
                {renderPageFace(leftPage, 'left')}
                {rightPage ? (
                  renderPageFace(rightPage, 'right')
                ) : (
                  /* Clean balanced inner back cover when chapter has an odd final page */
                  <div className="relative bg-[#faf9f6] dark:bg-[#0f172a] rounded-r-[10px] p-8 flex flex-col items-center justify-center text-center gap-4 border-l border-slate-200 dark:border-slate-800">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14"
                      style={{
                        background:
                          'linear-gradient(to right, rgba(15, 23, 42, 0.16) 0%, rgba(15, 23, 42, 0.05) 40%, rgba(15, 23, 42, 0) 100%)',
                      }}
                    />
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-50 dark:bg-cyan-950/50 border border-teal-200/80 dark:border-cyan-800/60 text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-cyan-300">
                      End of Chapter
                    </span>
                    <h3
                      className="text-xl font-bold text-slate-900 dark:text-white max-w-xs leading-snug"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      Ch {chapter.chapterNo}: {chapter.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {chapter.questions} Questions · {chapter.marks} Marks · {totalPages} Pages
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => goToPage(1, 'prev')}
                        className="px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        Back to Page 1
                      </button>
                      {onJumpToQuiz && (
                        <button
                          type="button"
                          onClick={onJumpToQuiz}
                          className="px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
                        >
                          Open MCQ &amp; A–R Quiz ({chapter.quizCount})
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Center spine crease line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-slate-900/20"
                />
              </div>
            ) : (
              <div className="rounded-[12px] overflow-hidden border border-slate-300/80 dark:border-slate-700/80 bg-white">
                {renderPageFace(visiblePages[0], 'single')}
              </div>
            )}

            {/* Outer clickable left/right edge turn zones (transparent overlay) */}
            {canPrev && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Click left edge to turn back"
                title="Previous page"
                className="absolute inset-y-0 left-0 w-[14%] z-10 cursor-w-resize bg-transparent hover:bg-slate-950/[0.04] transition-colors focus:outline-none"
              />
            )}
            {canNext && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Click right edge to turn forward"
                title="Next page"
                className="absolute inset-y-0 right-0 w-[14%] z-10 cursor-e-resize bg-transparent hover:bg-slate-950/[0.04] transition-colors focus:outline-none"
              />
            )}
          </div>
        </div>
      </div>

      {/* Subtle Bottom Helper Hint & Mobile Controls */}
      <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <span className="hidden sm:inline">
          Tip: Click book edges or press <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">←</kbd>{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">→</kbd> to turn pages
        </span>
        <span className="sm:hidden">Swipe left or right to flip pages</span>
        <span className="tabular-nums">
          Read-Only Archive · {spreadLabel}
        </span>
      </div>
    </div>
  );
};
