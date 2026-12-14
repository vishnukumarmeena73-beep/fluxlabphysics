import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CLASS11_CHAPTER_TITLES,
  CLASS11_DERIVATIONS_INDEX,
  Class11DerivationEntry,
} from '../data/class11DerivationsIndex';

interface Class11DerivationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentChapter: number;
  onSelectDerivation: (entry: Class11DerivationEntry) => void;
}

const CHAPTER_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;

export const Class11DerivationsDrawer: React.FC<Class11DerivationsDrawerProps> = ({
  isOpen,
  onClose,
  currentChapter,
  onSelectDerivation,
}) => {
  const [query, setQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>('all');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Body scroll lock & Escape key handler while drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const filteredEntries = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return CLASS11_DERIVATIONS_INDEX.filter((entry) => {
      if (selectedChapter !== 'all' && entry.chapter !== selectedChapter) {
        return false;
      }
      if (!trimmed) return true;
      const tokens = trimmed.split(/\s+/).filter(Boolean);
      const haystack = [
        entry.title,
        entry.chapterTitle,
        `ch ${entry.chapter}`,
        `chapter ${entry.chapter}`,
        ...entry.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [query, selectedChapter]);

  const groupedChapters = useMemo(() => {
    const map = new Map<number, Class11DerivationEntry[]>();
    for (const entry of filteredEntries) {
      const bucket = map.get(entry.chapter);
      if (bucket) {
        bucket.push(entry);
      } else {
        map.set(entry.chapter, [entry]);
      }
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filteredEntries]);

  if (!isOpen) return null;

  const isFiltered = query.trim().length > 0 || selectedChapter !== 'all';

  return (
    <div
      id="class11-derivations-drawer"
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="class11-derivations-drawer-title"
    >
      {/* Subtle museum backdrop */}
      <div
        id="class11-derivations-backdrop"
        className="fixed inset-0 bg-slate-950/50 dark:bg-slate-950/75 backdrop-blur-xs transition-opacity cursor-pointer"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right-hand slide-over gallery panel */}
      <aside className="relative z-10 w-full max-w-md h-full bg-white dark:bg-[#090D16] text-slate-900 dark:text-slate-100 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Class XI · Ch 1–14 Index
              </p>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h2
                  id="class11-derivations-drawer-title"
                  className="font-editorial text-2xl font-normal tracking-tight text-slate-900 dark:text-slate-50"
                >
                  Derivations Index
                </h2>
                <span
                  id="class11-derivations-count-badge"
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium tabular-nums bg-white dark:bg-[#090D16] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                >
                  {isFiltered
                    ? `${filteredEntries.length} / ${CLASS11_DERIVATIONS_INDEX.length} proofs`
                    : `${CLASS11_DERIVATIONS_INDEX.length} proofs`}
                </span>
              </div>
            </div>

            <button
              type="button"
              id="class11-derivations-close-btn"
              onClick={onClose}
              aria-label="Close Derivations Index"
              className="p-2 -mr-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative mt-3.5">
            <svg
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
            </svg>
            <input
              ref={searchInputRef}
              id="class11-derivations-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bernoulli, projectile, SHM, Mayer..."
              aria-label="Search Class XI derivations"
              className="w-full pl-9 pr-8 py-2 rounded-xl text-sm bg-white dark:bg-[#090D16] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 dark:focus:border-sky-400 transition-colors"
            />
            {query && (
              <button
                type="button"
                id="class11-derivations-clear-search"
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Chapter Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter derivations by chapter"
            className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            <button
              type="button"
              data-deriv-filter="all"
              onClick={() => setSelectedChapter('all')}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedChapter === 'all'
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                  : 'bg-white dark:bg-[#090D16] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              All ({CLASS11_DERIVATIONS_INDEX.length})
            </button>
            {CHAPTER_NUMBERS.map((ch) => {
              const active = selectedChapter === ch;
              const isCurr = ch === currentChapter;
              return (
                <button
                  key={ch}
                  type="button"
                  data-deriv-filter={ch}
                  title={`Ch ${ch}: ${CLASS11_CHAPTER_TITLES[ch]}`}
                  onClick={() => setSelectedChapter(ch)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                      : isCurr
                      ? 'bg-indigo-50/70 dark:bg-sky-950/50 text-indigo-800 dark:text-sky-300 border-indigo-200 dark:border-sky-800 hover:border-indigo-300 dark:hover:border-sky-700'
                      : 'bg-white dark:bg-[#090D16] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span>Ch {ch}</span>
                  {isCurr && !active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-sky-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Proofs List */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {groupedChapters.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] px-5 py-10 text-center">
              <p className="font-editorial text-lg text-slate-900 dark:text-slate-100">
                No matching proofs
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Try another theorem keyword or clear the chapter filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedChapter('all');
                }}
                className="mt-4 inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#090D16] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
              >
                Show all {CLASS11_DERIVATIONS_INDEX.length} proofs
              </button>
            </div>
          ) : (
            groupedChapters.map(([chapterNum, proofs]) => {
              const isCurrentCh = chapterNum === currentChapter;
              return (
                <section
                  key={chapterNum}
                  data-deriv-group-chapter={chapterNum}
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    isCurrentCh
                      ? 'border-indigo-200 dark:border-sky-800/80 bg-[#FAFAFA] dark:bg-[#111827]'
                      : 'border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827]'
                  }`}
                >
                  <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-white/80 dark:bg-[#090D16]/70">
                    <div className="min-w-0 flex items-center gap-2">
                      <span className="text-[11px] font-mono font-semibold text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                        {String(chapterNum).padStart(2, '0')}
                      </span>
                      <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {CLASS11_CHAPTER_TITLES[chapterNum]}
                      </h3>
                    </div>
                    {isCurrentCh && (
                      <span
                        data-current-chapter-badge="true"
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-indigo-50 dark:bg-sky-950/70 text-indigo-700 dark:text-sky-300 border border-indigo-200 dark:border-sky-800 shrink-0"
                      >
                        Current
                      </span>
                    )}
                  </div>

                  <div className="divide-y divide-slate-200/80 dark:divide-slate-800/90">
                    {proofs.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        data-deriv-jump-id={entry.id}
                        onClick={() => onSelectDerivation(entry)}
                        className="w-full text-left px-3.5 py-3 bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#111827] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 dark:focus-visible:ring-sky-400 transition-colors flex items-start justify-between gap-3 group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium leading-snug text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-sky-300 transition-colors">
                            {entry.title}
                          </p>
                          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {entry.keywords.slice(0, 3).join(' · ')}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0 text-xs font-medium"
                        >
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
