import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  KeyRound,
  Maximize2,
  Minimize2,
  Minus,
  MoveHorizontal,
  Plus,
  ScrollText,
  UploadCloud,
} from 'lucide-react';
import type { PyqBankChapter } from '../data/pyqBankCatalog';

export type ReaderMode = 'scroll' | 'book';
export type BookViewMode = 'book' | 'single';

export const PYQ_READER_MODE_STORAGE_KEY = 'fluxlab_pyq_reader_mode';

const ZOOM_STEPS = [75, 100, 125, 150, 175, 200] as const;
const MIN_ZOOM = ZOOM_STEPS[0];
const MAX_ZOOM = ZOOM_STEPS[ZOOM_STEPS.length - 1];
const SCROLL_BASE_WIDTH_PX = 820;
const BOOK_SPREAD_BASE_WIDTH_PX = 1120;
const BOOK_SINGLE_BASE_WIDTH_PX = 760;

// Exact A4 portrait aspect ratio of FluxLab WebP PYQ pages (1323 x 1871)
const PAGE_ASPECT_RATIO = '1323 / 1871';

export function readStoredReaderMode(): ReaderMode {
  if (typeof window === 'undefined') return 'scroll';
  try {
    const raw = window.localStorage.getItem(PYQ_READER_MODE_STORAGE_KEY);
    if (raw === 'book' || raw === 'scroll') return raw;
  } catch {
    // Ignore storage access errors (private browsing / restricted iframes)
  }
  return 'scroll';
}

export function writeStoredReaderMode(mode: ReaderMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PYQ_READER_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage write errors
  }
}

export interface PyqBookViewerProps {
  chapter: PyqBankChapter;
  isActive: boolean;
  isTabInactive: boolean;
  readerMode?: ReaderMode;
  onReaderModeChange?: (mode: ReaderMode) => void;
  onJumpToQuiz?: () => void;
  onSpreadChange?: (label: string) => void;
  onProgressChange?: (page: number, total: number) => void;
}

function getPageSrc(imageFolder: string, pageNo: number): string {
  return `${imageFolder}/page-${String(pageNo).padStart(2, '0')}.webp`;
}

export const PyqBookViewer: React.FC<PyqBookViewerProps> = ({
  chapter,
  isActive,
  isTabInactive,
  readerMode: controlledReaderMode,
  onReaderModeChange,
  onJumpToQuiz,
  onSpreadChange,
  onProgressChange,
}) => {
  const [internalReaderMode, setInternalReaderMode] = useState<ReaderMode>(() =>
    readStoredReaderMode(),
  );
  const readerMode = controlledReaderMode ?? internalReaderMode;

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );
  const [viewMode, setViewMode] = useState<BookViewMode>(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
      ? 'book'
      : 'single',
  );
  const [anchorPage, setAnchorPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(100);
  const [isFitWidth, setIsFitWidth] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | 'none'>('none');
  const [turnTick, setTurnTick] = useState<number>(0);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const [loadedPages, setLoadedPages] = useState<Record<number, boolean>>({});
  const [jumpValue, setJumpValue] = useState<string>('1');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const scrollStageRef = useRef<HTMLDivElement>(null);
  const isFullscreenRef = useRef<boolean>(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const prevReaderModeRef = useRef<ReaderMode>(readerMode);
  const pendingScrollPageRef = useRef<number | null>(null);
  const ignoreObserverUntilRef = useRef<number>(0);

  useEffect(() => {
    isFullscreenRef.current = isFullscreen;
  }, [isFullscreen]);

  const totalPages = chapter.pageCount;

  const allPageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages],
  );

  const setMode = useCallback(
    (nextMode: ReaderMode) => {
      if (nextMode === readerMode) return;
      writeStoredReaderMode(nextMode);
      if (onReaderModeChange) {
        onReaderModeChange(nextMode);
      } else {
        setInternalReaderMode(nextMode);
      }
    },
    [onReaderModeChange, readerMode],
  );

  // Register page DOM ref for Scroll Mode IntersectionObserver & programmatic jumps
  const setPageRef = useCallback(
    (pageNo: number) => (node: HTMLDivElement | null) => {
      if (node) {
        pageRefs.current.set(pageNo, node);
      } else {
        pageRefs.current.delete(pageNo);
      }
    },
    [],
  );

  // Helper to scroll to a specific page ref cleanly inside window or fullscreen container
  const scrollToPageRef = useCallback(
    (pageNo: number, behavior: ScrollBehavior = 'smooth') => {
      const clamped = Math.min(Math.max(1, pageNo), totalPages);
      const targetEl = pageRefs.current.get(clamped);
      if (!targetEl) return;

      ignoreObserverUntilRef.current = Date.now() + (behavior === 'smooth' ? 850 : 250);
      setAnchorPage(clamped);
      setJumpValue(String(clamped));

      const finalBehavior: ScrollBehavior = reducedMotion ? 'auto' : behavior;
      targetEl.scrollIntoView({ behavior: finalBehavior, block: 'start' });
    },
    [reducedMotion, totalPages],
  );

  // Detect seamless mode switches and preserve exact reading page
  useEffect(() => {
    const prevMode = prevReaderModeRef.current;
    prevReaderModeRef.current = readerMode;

    if (prevMode === 'book' && readerMode === 'scroll') {
      pendingScrollPageRef.current = anchorPage;
    } else if (prevMode === 'scroll' && readerMode === 'book') {
      // Keep the exact page being read; scroll gently to top of reader stage when switching to Book Mode
      setTurnDir('none');
      if (isFullscreen && stageRef.current) {
        stageRef.current.scrollTo({ top: 0, behavior: 'auto' });
      } else if (stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        if (rect.top < 0) {
          stageRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }
    }
  }, [anchorPage, isFullscreen, readerMode]);

  // Execute pending scroll jump once Scroll Mode page DOM refs are mounted
  useEffect(() => {
    if (readerMode !== 'scroll') return;
    const targetPage = pendingScrollPageRef.current;
    if (targetPage === null) return;
    pendingScrollPageRef.current = null;

    if (targetPage <= 1) return;

    const rafId = window.requestAnimationFrame(() => {
      // Second frame guarantees aspect-ratio boxes are laid out before jumping
      window.requestAnimationFrame(() => {
        scrollToPageRef(targetPage, 'auto');
      });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [readerMode, scrollToPageRef]);

  // Track viewport breakpoint (< 1024px automatically defaults Book Mode to single-page spread)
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

  // Reset viewer state cleanly when switching chapters
  useEffect(() => {
    setAnchorPage(1);
    setJumpValue('1');
    setTurnDir('none');
    setTurnTick(0);
    setFailedPages({});
    setLoadedPages({});
    setShowBackToTop(false);
    pendingScrollPageRef.current = null;
    ignoreObserverUntilRef.current = 0;

    if (isFullscreenRef.current && stageRef.current) {
      stageRef.current.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [chapter.slug]);

  // Listen to browser fullscreen exit (e.g. pressing Escape)
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement === stageRef.current));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Live Page Sync in Scroll Mode using IntersectionObserver
  useEffect(() => {
    if (readerMode !== 'scroll' || !isActive || totalPages === 0) {
      setShowBackToTop(false);
      return;
    }

    const rootEl = isFullscreen ? stageRef.current : null;
    const visibilityMap = new Map<number, number>();

    const pickActivePage = () => {
      if (Date.now() < ignoreObserverUntilRef.current) return;

      const rootRect = rootEl
        ? rootEl.getBoundingClientRect()
        : { top: 0, bottom: window.innerHeight, height: window.innerHeight };
      // Reading anchor line biased slightly above vertical center (38% down)
      const readingLineY = rootRect.top + rootRect.height * 0.38;

      let bestPage: number | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      pageRefs.current.forEach((el, pageNo) => {
        const rect = el.getBoundingClientRect();
        // Skip sheets completely outside the viewport
        if (rect.bottom < rootRect.top || rect.top > rootRect.bottom) return;

        // If reading line falls inside this sheet, it wins immediately
        if (rect.top <= readingLineY && rect.bottom >= readingLineY) {
          bestPage = pageNo;
          bestDistance = -1;
          return;
        }

        if (bestDistance === -1) return;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - readingLineY);
        const ratio = visibilityMap.get(pageNo) ?? 0;
        if (ratio > 0 && dist < bestDistance) {
          bestDistance = dist;
          bestPage = pageNo;
        } else if (bestPage === null && dist < bestDistance) {
          bestDistance = dist;
          bestPage = pageNo;
        }
      });

      if (bestPage !== null) {
        const nextPage: number = bestPage;
        setAnchorPage((prev) => (prev === nextPage ? prev : nextPage));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const raw = (entry.target as HTMLElement).dataset.pageNo;
          const pageNo = Number(raw);
          if (!Number.isFinite(pageNo)) continue;
          if (entry.isIntersecting) {
            visibilityMap.set(pageNo, entry.intersectionRatio);
          } else {
            visibilityMap.delete(pageNo);
          }
        }
        pickActivePage();
      },
      {
        root: rootEl,
        rootMargin: '-12% 0px -18% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    pageRefs.current.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      pickActivePage();
      // Back-to-top button visibility based on whether user scrolled past page 2
      const page2El = pageRefs.current.get(Math.min(2, totalPages));
      if (totalPages <= 2 || !page2El) {
        const scrollTop = rootEl ? rootEl.scrollTop : window.scrollY;
        setShowBackToTop(scrollTop > 500);
      } else {
        const rect = page2El.getBoundingClientRect();
        const topEdge = rootEl ? rootEl.getBoundingClientRect().top : 0;
        setShowBackToTop(rect.bottom < topEdge + 220);
      }
    };

    const scrollTarget: HTMLElement | Window = rootEl ?? window;
    scrollTarget.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      scrollTarget.removeEventListener('scroll', handleScroll);
    };
  }, [chapter.slug, isActive, isFullscreen, readerMode, totalPages]);

  const effectiveMode: BookViewMode = isDesktop ? viewMode : 'single';

  // Compute current spread / page metadata for both modes
  const { leftPage, rightPage, visiblePages, canPrev, canNext, spreadLabel, currentDisplayPage } =
    useMemo(() => {
      const clamped = Math.min(Math.max(1, anchorPage), totalPages);

      if (readerMode === 'scroll') {
        return {
          leftPage: clamped,
          rightPage: null as number | null,
          visiblePages: [clamped],
          canPrev: clamped > 1,
          canNext: clamped < totalPages,
          spreadLabel: `Page ${clamped} / ${totalPages}`,
          currentDisplayPage: clamped,
        };
      }

      if (effectiveMode === 'single') {
        return {
          leftPage: clamped,
          rightPage: null as number | null,
          visiblePages: [clamped],
          canPrev: clamped > 1,
          canNext: clamped < totalPages,
          spreadLabel: `Page ${clamped} of ${totalPages}`,
          currentDisplayPage: clamped,
        };
      }

      // Book View spread snaps cleanly to odd left-hand pages: [1,2], [3,4], ...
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
        currentDisplayPage: r ?? l,
      };
    }, [anchorPage, effectiveMode, readerMode, totalPages]);

  // Sync quick-jump input, parent spread badge, and top reading progress bar
  useEffect(() => {
    setJumpValue(String(leftPage));
    onSpreadChange?.(spreadLabel);
    onProgressChange?.(currentDisplayPage, totalPages);
  }, [currentDisplayPage, leftPage, onProgressChange, onSpreadChange, spreadLabel, totalPages]);

  const goToPage = useCallback(
    (targetPage: number, direction: 'next' | 'prev' | 'none' = 'none') => {
      const clamped = Math.min(Math.max(1, targetPage), totalPages);
      if (readerMode === 'scroll') {
        scrollToPageRef(clamped, 'smooth');
        return;
      }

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
    [effectiveMode, leftPage, readerMode, scrollToPageRef, totalPages],
  );

  const handlePrev = useCallback(() => {
    if (!canPrev) return;
    if (readerMode === 'scroll') {
      scrollToPageRef(leftPage - 1, 'smooth');
      return;
    }
    const step = effectiveMode === 'book' ? 2 : 1;
    goToPage(leftPage - step, 'prev');
  }, [canPrev, effectiveMode, goToPage, leftPage, readerMode, scrollToPageRef]);

  const handleNext = useCallback(() => {
    if (!canNext) return;
    if (readerMode === 'scroll') {
      scrollToPageRef(leftPage + 1, 'smooth');
      return;
    }
    const step = effectiveMode === 'book' ? 2 : 1;
    goToPage(leftPage + step, 'next');
  }, [canNext, effectiveMode, goToPage, leftPage, readerMode, scrollToPageRef]);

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
    const target = Math.min(Math.max(1, Math.round(parsed)), totalPages);
    const dir = target > leftPage ? 'next' : target < leftPage ? 'prev' : 'none';
    goToPage(target, dir);
  };

  const handleBackToTop = () => {
    if (isFullscreen && stageRef.current) {
      stageRef.current.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    } else if (stageRef.current) {
      const top = stageRef.current.getBoundingClientRect().top + window.scrollY - 128;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleZoomOut = () => {
    setIsFitWidth(false);
    setZoom((curr) => {
      const lower = [...ZOOM_STEPS].reverse().find((step) => step < curr);
      return lower ?? MIN_ZOOM;
    });
  };

  const handleZoomIn = () => {
    setIsFitWidth(false);
    setZoom((curr) => {
      const higher = ZOOM_STEPS.find((step) => step > curr);
      return higher ?? MAX_ZOOM;
    });
  };

  const handleZoomReset = () => {
    setIsFitWidth(false);
    setZoom(100);
  };

  const handleToggleFitWidth = () => {
    setIsFitWidth((prev) => !prev);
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

  // Keyboard shortcuts: ArrowLeft / ArrowRight in Book Mode only (never hijacks scrolling)
  useEffect(() => {
    if (!isActive || readerMode !== 'book') return;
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
  }, [isActive, readerMode, handlePrev, handleNext]);

  // Preload next and previous spreads in Book Mode so page turns feel instantaneous
  useEffect(() => {
    if (readerMode !== 'book') return;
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
  }, [chapter.imageFolder, effectiveMode, leftPage, readerMode, totalPages]);

  // Horizontal touch-swipe handlers for mobile / tablet in Book Mode
  const handleTouchStart = (e: React.TouchEvent) => {
    if (readerMode !== 'book' || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (readerMode !== 'book') return;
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

  const markPageLoaded = useCallback((pageNo: number) => {
    setLoadedPages((prev) => (prev[pageNo] ? prev : { ...prev, [pageNo]: true }));
  }, []);

  const markPageFailed = useCallback((pageNo: number) => {
    setFailedPages((prev) => (prev[pageNo] ? prev : { ...prev, [pageNo]: true }));
  }, []);

  // Compute responsive page width styles for both modes without horizontal clipping
  const bookBaseWidthPx =
    effectiveMode === 'book' ? BOOK_SPREAD_BASE_WIDTH_PX : BOOK_SINGLE_BASE_WIDTH_PX;
  const bookScaledWidth = Math.round((bookBaseWidthPx * zoom) / 100);
  const scrollScaledWidth = Math.round((SCROLL_BASE_WIDTH_PX * zoom) / 100);

  const bookDeckStyle: React.CSSProperties = isFitWidth
    ? { width: '100%', maxWidth: '100%' }
    : zoom > 100
      ? { width: `${bookScaledWidth}px`, minWidth: `${bookScaledWidth}px`, maxWidth: 'none' }
      : { width: '100%', maxWidth: `${bookScaledWidth}px` };

  const scrollSheetStyle: React.CSSProperties = isFitWidth
    ? { width: '100%', maxWidth: '100%' }
    : zoom > 100
      ? { width: `${scrollScaledWidth}px`, minWidth: `${scrollScaledWidth}px`, maxWidth: 'none' }
      : { width: '100%', maxWidth: `${scrollScaledWidth}px` };

  const turnAnimClass =
    reducedMotion || turnDir === 'none'
      ? ''
      : turnDir === 'next'
        ? 'pyq-book-turn-next'
        : 'pyq-book-turn-prev';

  const progressPct = totalPages > 0 ? Math.min(100, Math.round((currentDisplayPage / totalPages) * 100)) : 0;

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
              onError={() => markPageFailed(pageNo)}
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
          ? 'bg-[#efeae1] dark:bg-[#060b16] p-3 sm:p-6 overflow-y-auto h-screen'
          : ''
      }`}
    >
      {/* Inline scoped CSS for smooth 260ms book page-turn transitions & skeleton pulse (zero edits to index.css) */}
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

      {/* Shared Reader Control Bar (sticky inside fullscreen so controls stay reachable) */}
      <div
        className={`max-w-6xl w-full mx-auto rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md px-2.5 sm:px-4 py-2 shadow-2xs flex flex-wrap items-center justify-between gap-2 ${
          isFullscreen ? 'sticky top-0 z-30' : 'relative'
        }`}
      >
        {/* Reading progress hairline inside fullscreen control bar */}
        {isFullscreen && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#0c3b46] to-teal-500 dark:from-cyan-400 dark:to-emerald-400 transition-[width] duration-200 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}

        {/* Left: Mode toggle (in fullscreen or uncontrolled) + Spread sub-toggle + Page nav / jump */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(isFullscreen || !controlledReaderMode) && (
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700"
              role="group"
              aria-label="Reading layout mode"
            >
              <button
                type="button"
                onClick={() => setMode('scroll')}
                aria-pressed={readerMode === 'scroll'}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  readerMode === 'scroll'
                    ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ScrollText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scroll</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('book')}
                aria-pressed={readerMode === 'book'}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  readerMode === 'book'
                    ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book</span>
              </button>
            </div>
          )}

          {/* Book-mode desktop spread sub-toggle (2-page spread vs single page) */}
          {readerMode === 'book' && (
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
                <span>Two-Page</span>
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
          )}

          {/* Prev / Page Indicator / Next + Shared Jump-to-Page Input */}
          <div className="inline-flex items-center gap-1">
            {readerMode === 'book' && (
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canPrev}
                aria-label="Previous spread"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums px-1 whitespace-nowrap">
              {spreadLabel}
            </span>

            {readerMode === 'book' && (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canNext}
                aria-label="Next spread"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <form
              onSubmit={handleJumpSubmit}
              className="inline-flex items-center gap-1 ml-1"
            >
              <label htmlFor={`pyq-jump-${chapter.slug}`} className="sr-only">
                Jump to page
              </label>
              <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                Go
              </span>
              <input
                id={`pyq-jump-${chapter.slug}`}
                type="number"
                inputMode="numeric"
                min={1}
                max={totalPages}
                value={jumpValue}
                onChange={(e) => setJumpValue(e.target.value)}
                onBlur={handleJumpSubmit}
                aria-label={`Jump to page (1 to ${totalPages})`}
                className="w-11 sm:w-12 px-1 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-center text-slate-800 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-cyan-400"
              />
            </form>
          </div>
        </div>

        {/* Right: Jump to Answer Key + Zoom (-, 100%, +, Fit Width) + Fullscreen */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleJumpAnswerKey}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/45 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 text-[11px] sm:text-[11.5px] font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Jump to Answer Key</span>
            <span className="sm:hidden">Answer Key</span>
          </button>

          {/* Shared Zoom Controls (-, 100%, +, Fit Width) */}
          <div
            className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700"
            role="group"
            aria-label="Page zoom controls"
          >
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={!isFitWidth && zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              title="Zoom out"
              className="p-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleZoomReset}
              title="Reset zoom to 100%"
              aria-label={`Current zoom ${isFitWidth ? 'Fit Width' : `${zoom}%`}. Click to reset to 100%.`}
              className={`px-1.5 sm:px-2 py-1 rounded-lg text-[11px] font-bold tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                !isFitWidth && zoom === 100
                  ? 'bg-white dark:bg-slate-950 text-[#0c3b46] dark:text-cyan-300 shadow-2xs'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              {zoom}%
            </button>

            <button
              type="button"
              onClick={handleZoomIn}
              disabled={!isFitWidth && zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              title="Zoom in"
              className="p-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <span
              aria-hidden="true"
              className="w-px h-4 bg-slate-300/80 dark:bg-slate-700 mx-0.5"
            />

            <button
              type="button"
              onClick={handleToggleFitWidth}
              aria-pressed={isFitWidth}
              title="Fit page width to stage"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                isFitWidth
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <MoveHorizontal className="w-3 h-3" aria-hidden="true" />
              <span className="hidden md:inline">Fit Width</span>
              <span className="md:hidden">Fit</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen reader' : 'Open fullscreen reader'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen reader'}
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

      {/* Scroll Mode: Continuous Vertical Page Reader */}
      {readerMode === 'scroll' ? (
        <div
          ref={scrollStageRef}
          className={`relative w-full rounded-[24px] border border-stone-300/70 dark:border-slate-800 bg-[#ece8df] dark:bg-[#080e1d] px-2 sm:px-6 lg:px-8 shadow-inner overflow-x-auto transition-[filter] duration-200 ${
            isTabInactive ? 'blur-xl pointer-events-none' : ''
          }`}
        >
          <div className="flex flex-col items-center gap-4 sm:gap-6 py-6 w-fit min-w-full">
            {allPageNumbers.map((pageNo) => {
              const src = getPageSrc(chapter.imageFolder, pageNo);
              const isEager = pageNo <= 2;
              const hasFailed = Boolean(failedPages[pageNo]);
              const isLoaded = Boolean(loadedPages[pageNo]);

              return (
                <section
                  key={`scroll-page-${chapter.slug}-${pageNo}`}
                  ref={setPageRef(pageNo)}
                  data-page-no={pageNo}
                  aria-label={`Page ${pageNo} of ${totalPages}`}
                  style={scrollSheetStyle}
                  className={`mx-auto flex flex-col items-center gap-2 ${
                    isFullscreen ? 'scroll-mt-16' : 'scroll-mt-44 sm:scroll-mt-36'
                  }`}
                >
                  {/* Minimal Page Sheet Pill Badge */}
                  <div className="w-full flex items-center justify-between px-1">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 tabular-nums shadow-2xs">
                      Page {pageNo} of {totalPages}
                    </span>
                    {pageNo === totalPages && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/55 border border-amber-300/70 dark:border-amber-700/60 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                        Final Page
                      </span>
                    )}
                  </div>

                  {/* Crisp Framed Page Sheet with Reserved A4 Aspect Ratio */}
                  <div
                    onContextMenu={stopDefault}
                    onDragStart={stopDefault}
                    style={{ aspectRatio: PAGE_ASPECT_RATIO }}
                    className="relative w-full rounded-[12px] overflow-hidden border border-slate-300/85 dark:border-slate-700/85 bg-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.28)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.58)]"
                  >
                    {hasFailed ? (
                      <div className="absolute inset-0 px-6 text-center bg-white dark:bg-[#111827] flex flex-col items-center justify-center gap-2">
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
                        {/* Skeleton placeholder visible until WebP decodes (prevents layout jump & white flash) */}
                        {!isLoaded && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 animate-pulse flex items-center justify-center"
                          >
                            <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                              Loading Page {pageNo}…
                            </span>
                          </div>
                        )}

                        <img
                          src={src}
                          alt={`${chapter.title} — PYQ Bank Page ${pageNo} of ${totalPages}`}
                          width={1323}
                          height={1871}
                          loading={isEager ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={pageNo === 1 ? 'high' : 'auto'}
                          draggable={false}
                          onLoad={() => markPageLoaded(pageNo)}
                          onError={() => markPageFailed(pageNo)}
                          className={`block w-full h-full object-contain pointer-events-none select-none transition-opacity duration-200 ${
                            isLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                        />

                        {/* Transparent protective overlay + subtle diagonal watermark */}
                        <div
                          aria-hidden="true"
                          className="pyq-watermark-overlay pointer-events-none select-none absolute inset-0"
                        />

                        {/* Subtle bottom-right folio pill */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-2 right-3 px-2 py-0.5 rounded-full bg-slate-950/60 text-white text-[10px] font-semibold tabular-nums backdrop-blur-xs"
                        >
                          {pageNo}
                        </span>
                      </>
                    )}
                  </div>
                </section>
              );
            })}

            {/* Clean End-of-Chapter Summary Card */}
            <div className="w-full max-w-[820px] mx-auto mt-2 rounded-[20px] border border-slate-300/75 dark:border-slate-700/80 bg-white dark:bg-[#111827] px-6 py-8 text-center space-y-3 shadow-sm">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-50 dark:bg-cyan-950/50 border border-teal-200/80 dark:border-cyan-800/60 text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-cyan-300">
                End of Chapter
              </span>
              <h3
                className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug"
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
                  onClick={handleBackToTop}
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
          </div>
        </div>
      ) : (
        /* Book Mode: Realistic Open-Book Stage (100% preserved behavior) */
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
          <div className="mx-auto relative" style={bookDeckStyle}>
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
      )}

      {/* Subtle Bottom Helper Hint */}
      <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        {readerMode === 'scroll' ? (
          <span>Scroll continuously through all pages · Switch to Book Mode anytime</span>
        ) : (
          <>
            <span className="hidden sm:inline">
              Tip: Click book edges or press{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                ←
              </kbd>{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                →
              </kbd>{' '}
              to turn pages
            </span>
            <span className="sm:hidden">Swipe left or right to flip pages</span>
          </>
        )}
        <span className="tabular-nums">Read-Only Archive · {spreadLabel}</span>
      </div>

      {/* Floating Back-to-Top Button (Scroll Mode, visible once scrolled past Page 2) */}
      {readerMode === 'scroll' && showBackToTop && !isTabInactive && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0c3b46]/95 hover:bg-[#0c3b46] dark:bg-cyan-400/95 dark:hover:bg-cyan-300 text-white dark:text-slate-950 border border-white/15 dark:border-slate-900/15 shadow-lg text-xs font-bold transition-all cursor-pointer backdrop-blur-xs"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Top</span>
        </button>
      )}
    </div>
  );
};
