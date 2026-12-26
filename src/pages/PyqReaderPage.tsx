import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  EyeOff,
  HelpCircle,
  Lock,
  Minus,
  Plus,
  UploadCloud,
} from 'lucide-react';
import {
  PYQ_BANK_CHAPTERS,
  getPyqChapterBySlug,
} from '../data/pyqBankCatalog';

export interface PyqReaderPageProps {
  slug: string;
  onBackToBank: () => void;
  onOpenChapter: (slug: string) => void;
}

type ReaderTab = 'read' | 'quiz';

const MIN_ZOOM = 60;
const MAX_ZOOM = 180;
const ZOOM_STEP = 15;

export const PyqReaderPage: React.FC<PyqReaderPageProps> = ({
  slug,
  onBackToBank,
  onOpenChapter,
}) => {
  const chapter = getPyqChapterBySlug(slug);
  const [activeTab, setActiveTab] = useState<ReaderTab>('read');
  const [zoom, setZoom] = useState<number>(100);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isTabInactive, setIsTabInactive] = useState<boolean>(false);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const [loadedPages, setLoadedPages] = useState<Record<number, boolean>>({});

  const protectedRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Reset viewer state cleanly whenever switching chapters
  useEffect(() => {
    setActiveTab('read');
    setCurrentPage(1);
    setFailedPages({});
    setLoadedPages({});
    pageRefs.current = [];
  }, [slug]);

  const { prevChapter, nextChapter } = useMemo(() => {
    if (!chapter) return { prevChapter: null, nextChapter: null };
    const idx = PYQ_BANK_CHAPTERS.findIndex((c) => c.slug === chapter.slug);
    return {
      prevChapter: idx > 0 ? PYQ_BANK_CHAPTERS[idx - 1] : null,
      nextChapter: idx >= 0 && idx < PYQ_BANK_CHAPTERS.length - 1 ? PYQ_BANK_CHAPTERS[idx + 1] : null,
    };
  }, [chapter]);

  // Deterrence 2: Block Ctrl/Cmd+S, P, C, U and PrintScreen while reader is mounted
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(key)) {
        // Allow copying only if user explicitly focuses an input outside the viewer
        const target = e.target as HTMLElement | null;
        if (key === 'c' && target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
          return;
        }
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, []);

  // Deterrence 1b: Block native selectstart events cleanly on the protected container
  useEffect(() => {
    const el = protectedRef.current;
    if (!el) return;
    const block = (e: Event) => e.preventDefault();
    el.addEventListener('selectstart', block);
    return () => el.removeEventListener('selectstart', block);
  }, [activeTab, slug]);

  // Deterrence 3: Blur pages when tab is hidden or window loses focus
  useEffect(() => {
    const onVisibility = () => {
      setIsTabInactive(document.visibilityState === 'hidden');
    };
    const onBlur = () => setIsTabInactive(true);
    const onFocus = () => setIsTabInactive(document.visibilityState === 'hidden');

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  // Track visible page number smoothly using IntersectionObserver
  useEffect(() => {
    if (!chapter || activeTab !== 'read') return;
    const els = pageRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestPage = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const p = Number(entry.target.getAttribute('data-pyq-page'));
            if (Number.isFinite(p) && p >= 1) {
              bestPage = p;
              bestRatio = entry.intersectionRatio;
            }
          }
        }
        if (bestPage >= 1) setCurrentPage(bestPage);
      },
      { threshold: [0.15, 0.35, 0.6], rootMargin: '-120px 0px -25% 0px' },
    );

    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [chapter, activeTab, failedPages]);

  const stopDefault = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  if (!chapter) {
    return (
      <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-[24px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center space-y-4 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Chapter not found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            This PYQ Bank chapter link is invalid or unavailable.
          </p>
          <button
            type="button"
            onClick={onBackToBank}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to PYQ Bank</span>
          </button>
        </div>
      </div>
    );
  }

  const pageNumbers = Array.from({ length: chapter.pageCount }, (_, idx) => idx + 1);
  const firstPageFailed = Boolean(failedPages[1]);
  const anyPageLoaded = Object.values(loadedPages).some(Boolean);
  const showChapterEmptyState =
    chapter.status !== 'ready' && (!anyPageLoaded || firstPageFailed);
  const allAttemptedFailed =
    pageNumbers.length > 0 && pageNumbers.every((n) => failedPages[n]);

  const hasCheckout = Boolean(chapter.checkoutUrl && chapter.checkoutUrl.trim().length > 0);
  const chCode = `Ch ${chapter.chapterNo < 10 ? `0${chapter.chapterNo}` : chapter.chapterNo}`;

  // Zoomed max container width (base ~820px comfortable reading measure)
  const viewerMaxWidthPx = Math.round((820 * zoom) / 100);

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Sticky Reader Toolbar */}
      <div className="sticky top-16 z-20 border-b border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          {/* Left: Back + Chapter Title & Stats */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToBank}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shrink-0 transition-colors cursor-pointer"
              aria-label="Back to PYQ Bank"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">PYQ Bank</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-300 shrink-0">
                  {chCode}
                </span>
                <h1 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white truncate">
                  {chapter.title}
                </h1>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums truncate">
                {chapter.questions} Qs · {chapter.marks} Marks · {chapter.pageCount} Pages
              </p>
            </div>
          </div>

          {/* Center: Clean 2-Tab Toggle */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('read')}
              aria-pressed={activeTab === 'read'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'read'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Read PYQ Bank</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              aria-pressed={activeTab === 'quiz'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'quiz'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>MCQ &amp; A–R Quiz</span>
            </button>
          </div>

          {/* Right: Zoom Controls + Page Counter + Printable PDF pill */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeTab === 'read' && (
              <>
                <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(100)}
                    title="Reset zoom to 100%"
                    className="px-2 py-1 text-[11.5px] font-bold text-slate-700 dark:text-slate-200 tabular-nums cursor-pointer min-w-[3.1rem] text-center"
                  >
                    {zoom}%
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <span className="inline-flex items-center px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-[11.5px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums whitespace-nowrap">
                  Page {currentPage} / {chapter.pageCount}
                </span>
              </>
            )}

            {hasCheckout ? (
              <a
                href={chapter.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950 text-[11.5px] font-bold shadow-xs transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Printable PDF — ₹{chapter.priceInr}</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap select-none"
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>Printable PDF — Coming Soon</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full px-3 sm:px-6 py-6 sm:py-8">
        {activeTab === 'quiz' ? (
          <section className="max-w-2xl mx-auto rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 sm:p-12 text-center shadow-xs space-y-4 mt-4">
            <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-[#eef4ff] dark:bg-cyan-950/50 border border-indigo-200/70 dark:border-cyan-800/60 text-indigo-700 dark:text-cyan-300">
              <HelpCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              Interactive MCQ &amp; Assertion–Reason Quiz — Coming Soon
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg mx-auto">
              Phase 2 will turn the official objective MCQs and Assertion–Reason items from{' '}
              <strong className="text-slate-800 dark:text-slate-200">{chapter.title}</strong> into
              an interactive verifier quiz backed by Official CBSE Answer Keys.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('read')}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Read-Only Pages</span>
            </button>
          </section>
        ) : (
          <div
            ref={protectedRef}
            onContextMenu={stopDefault}
            onCopy={stopDefault}
            onCut={stopDefault}
            onDragStart={stopDefault}
            className="pyq-readonly-protected relative w-full select-none"
          >
            {/* Tab-blur / window-focus loss privacy veil */}
            {isTabInactive && (
              <div
                aria-live="polite"
                className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/55 backdrop-blur-md p-6 pointer-events-auto"
              >
                <div className="rounded-2xl border border-white/15 bg-slate-900/95 px-6 py-5 text-center shadow-2xl space-y-2 max-w-sm">
                  <EyeOff className="w-6 h-6 text-cyan-300 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-bold text-white">
                    Reading paused — return to tab to continue
                  </p>
                  <p className="text-xs text-slate-400">
                    Read-only mode protects this archive when switching tabs or windows.
                  </p>
                </div>
              </div>
            )}

            <div
              className={`mx-auto transition-[filter] duration-200 ${
                isTabInactive ? 'blur-xl pointer-events-none' : ''
              }`}
              style={{ maxWidth: `${viewerMaxWidthPx}px` }}
            >
              {showChapterEmptyState || allAttemptedFailed ? (
                <div className="rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 sm:p-14 text-center shadow-xs space-y-4">
                  <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-[#fef3ec] dark:bg-amber-950/40 border border-orange-200/80 dark:border-amber-800/60 text-orange-700 dark:text-amber-300">
                    <UploadCloud className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    This chapter&apos;s read-only pages are being uploaded shortly.
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                    {chCode}: {chapter.title} ({chapter.questions} Qs · {chapter.marks} Marks ·{' '}
                    {chapter.pageCount} Pages) is indexed and ready for 300 DPI WebP upload into{' '}
                    <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
                      {chapter.imageFolder}/
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={onBackToBank}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Browse All 14 Chapters</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {pageNumbers.map((pageNo) => {
                    const pad = String(pageNo).padStart(2, '0');
                    const src = `${chapter.imageFolder}/page-${pad}.webp`;
                    const hasFailed = Boolean(failedPages[pageNo]);

                    return (
                      <div
                        key={pageNo}
                        ref={(el) => {
                          pageRefs.current[pageNo - 1] = el;
                        }}
                        data-pyq-page={pageNo}
                        className="relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-700/80 bg-white shadow-sm"
                        onContextMenu={stopDefault}
                        onDragStart={stopDefault}
                      >
                        {hasFailed ? (
                          <div className="px-6 py-14 text-center bg-white dark:bg-[#111827] space-y-2">
                            <UploadCloud className="w-6 h-6 text-slate-400 mx-auto" aria-hidden="true" />
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                              This chapter&apos;s read-only pages are being uploaded shortly.
                            </p>
                            <p className="text-xs text-slate-400 tabular-nums">
                              Page {pageNo} of {chapter.pageCount}
                            </p>
                          </div>
                        ) : (
                          <>
                            <img
                              src={src}
                              alt={`${chapter.title} — PYQ Bank Page ${pageNo} of ${chapter.pageCount}`}
                              loading={pageNo <= 2 ? 'eager' : 'lazy'}
                              decoding="async"
                              draggable={false}
                              onLoad={() =>
                                setLoadedPages((prev) =>
                                  prev[pageNo] ? prev : { ...prev, [pageNo]: true },
                                )
                              }
                              onError={() =>
                                setFailedPages((prev) =>
                                  prev[pageNo] ? prev : { ...prev, [pageNo]: true },
                                )
                              }
                              className="block w-full h-auto pointer-events-none select-none"
                            />
                            {/* Non-blocking diagonal CSS watermark overlay */}
                            <div
                              aria-hidden="true"
                              className="pyq-watermark-overlay pointer-events-none select-none absolute inset-0 overflow-hidden"
                            />
                            {/* Subtle corner page indicator */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-slate-950/60 text-white text-[10px] font-semibold tabular-nums backdrop-blur-xs"
                            >
                              {pageNo} / {chapter.pageCount}
                            </span>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Chapter Navigation Bar */}
      <footer className="border-t border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onOpenChapter(prevChapter.slug)}
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors cursor-pointer"
            >
              <ArrowLeft
                className="w-4 h-4 text-slate-400 group-hover:-translate-x-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Previous Chapter · Ch {prevChapter.chapterNo}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {prevChapter.title}
                </p>
              </div>
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onOpenChapter(nextChapter.slug)}
              className="group inline-flex items-center justify-end gap-3 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-right transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Next Chapter · Ch {nextChapter.chapterNo}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {nextChapter.title}
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}
        </div>
      </footer>
    </div>
  );
};
