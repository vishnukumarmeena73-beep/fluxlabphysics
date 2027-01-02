import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  EyeOff,
  HelpCircle,
  Lock,
  ScrollText,
} from 'lucide-react';
import {
  PYQ_BANK_CHAPTERS,
  getPyqChapterBySlug,
} from '../data/pyqBankCatalog';
import { PyqQuizDeck } from '../components/PyqQuizDeck';
import {
  PyqBookViewer,
  readStoredReaderMode,
  writeStoredReaderMode,
  type ReaderMode,
} from '../components/PyqBookViewer';

export interface PyqReaderPageProps {
  slug: string;
  onBackToBank: () => void;
  onOpenChapter: (slug: string) => void;
}

type ReaderTab = 'read' | 'quiz';

export const PyqReaderPage: React.FC<PyqReaderPageProps> = ({
  slug,
  onBackToBank,
  onOpenChapter,
}) => {
  const chapter = getPyqChapterBySlug(slug);
  const [activeTab, setActiveTab] = useState<ReaderTab>('read');
  const [readerMode, setReaderMode] = useState<ReaderMode>(() => readStoredReaderMode());
  const [spreadLabel, setSpreadLabel] = useState<string>('');
  const [progress, setProgress] = useState<{ page: number; total: number }>({
    page: 1,
    total: chapter?.pageCount ?? 1,
  });
  const [isTabInactive, setIsTabInactive] = useState<boolean>(false);

  const protectedRef = useRef<HTMLDivElement>(null);

  const handleReaderModeChange = useCallback((mode: ReaderMode) => {
    writeStoredReaderMode(mode);
    setReaderMode(mode);
  }, []);

  const handleProgressChange = useCallback((page: number, total: number) => {
    setProgress((prev) =>
      prev.page === page && prev.total === total ? prev : { page, total },
    );
  }, []);

  // Reset viewer tab cleanly whenever switching chapters (preserve readerMode preference)
  useEffect(() => {
    setActiveTab('read');
    setSpreadLabel('');
    setProgress({ page: 1, total: chapter?.pageCount ?? 1 });
  }, [slug, chapter?.pageCount]);

  const { prevChapter, nextChapter } = useMemo(() => {
    if (!chapter) return { prevChapter: null, nextChapter: null };
    const idx = PYQ_BANK_CHAPTERS.findIndex((c) => c.slug === chapter.slug);
    return {
      prevChapter: idx > 0 ? PYQ_BANK_CHAPTERS[idx - 1] : null,
      nextChapter: idx >= 0 && idx < PYQ_BANK_CHAPTERS.length - 1 ? PYQ_BANK_CHAPTERS[idx + 1] : null,
    };
  }, [chapter]);

  // Deterrence: Block Ctrl/Cmd+S, P, C, U and PrintScreen while reader is mounted
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(key)) {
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

  // Deterrence: Block native selectstart events cleanly on the protected container
  useEffect(() => {
    const el = protectedRef.current;
    if (!el) return;
    const block = (e: Event) => e.preventDefault();
    el.addEventListener('selectstart', block);
    return () => el.removeEventListener('selectstart', block);
  }, [activeTab, slug]);

  // Deterrence: Blur pages when tab is hidden or window loses focus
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

  const hasCheckout = Boolean(chapter.checkoutUrl && chapter.checkoutUrl.trim().length > 0);
  const chCode = `Ch ${chapter.chapterNo < 10 ? `0${chapter.chapterNo}` : chapter.chapterNo}`;
  const progressPct =
    progress.total > 0
      ? Math.min(100, Math.round((progress.page / progress.total) * 100))
      : 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Sticky Top Reader Toolbar */}
      <div className="sticky top-16 z-30 border-b border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-col xl:flex-row xl:items-center justify-between gap-2">
          {/* Left: Back + Chapter Title & Stats */}
          <div className="flex items-center gap-2.5 min-w-0">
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
          <div className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 self-start xl:self-auto shrink-0 max-w-full overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('read')}
              aria-pressed={activeTab === 'read'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'read'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Read PYQ Bank</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              aria-pressed={activeTab === 'quiz'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'quiz'
                  ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>MCQ &amp; A–R Quiz ({chapter.quizCount})</span>
            </button>
          </div>

          {/* Right: Dual-Mode Toggle + Live Page/Spread Badge + Printable PDF Coming Soon Button */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
            {activeTab === 'read' && (
              <div
                className="inline-flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700"
                role="group"
                aria-label="Reading layout mode"
              >
                <button
                  type="button"
                  onClick={() => handleReaderModeChange('scroll')}
                  aria-pressed={readerMode === 'scroll'}
                  title="Scroll Mode (continuous vertical reading)"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    readerMode === 'scroll'
                      ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <ScrollText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Scroll Mode</span>
                  <span className="sm:hidden">Scroll</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleReaderModeChange('book')}
                  aria-pressed={readerMode === 'book'}
                  title="Book Mode (page-by-page / two-page spread)"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    readerMode === 'book'
                      ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Book Mode</span>
                  <span className="sm:hidden">Book</span>
                </button>
              </div>
            )}

            {activeTab === 'read' && spreadLabel && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums whitespace-nowrap">
                {spreadLabel}
              </span>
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
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[10.5px] sm:text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap select-none"
              >
                <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Printable PDF — Coming Soon</span>
                <span className="sm:hidden">PDF Soon</span>
              </span>
            )}
          </div>
        </div>

        {/* Live Reading Progress Bar along the bottom edge of sticky toolbar */}
        {activeTab === 'read' && (
          <div
            role="progressbar"
            aria-label="Reading progress"
            aria-valuemin={1}
            aria-valuemax={progress.total}
            aria-valuenow={progress.page}
            className="w-full h-[2.5px] bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#0c3b46] to-teal-500 dark:from-cyan-400 dark:to-emerald-400 transition-[width] duration-200 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full px-3 sm:px-6 py-4 sm:py-6">
        {activeTab === 'quiz' ? (
          <PyqQuizDeck chapter={chapter} />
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

            <PyqBookViewer
              chapter={chapter}
              isActive={activeTab === 'read'}
              isTabInactive={isTabInactive}
              readerMode={readerMode}
              onReaderModeChange={handleReaderModeChange}
              onJumpToQuiz={() => setActiveTab('quiz')}
              onSpreadChange={setSpreadLabel}
              onProgressChange={handleProgressChange}
            />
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
