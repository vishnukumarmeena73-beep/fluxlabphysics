import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, ExternalLink, Search, X } from 'lucide-react';
import { useStudentTrack, type StudentTrackId } from '../context/StudentTrackContext';
import {
  GLOBAL_SEARCH_INDEX,
  JEE_TRILOGY_IDS,
  QUICK_JUMP_IDS,
  type GlobalSearchCategory,
  type GlobalSearchFilterId,
  type GlobalSearchItem,
  type GlobalSearchSubject,
  searchGlobalIndex,
} from '../data/globalSearchIndex';

export interface GlobalCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const RECENT_STORAGE_KEY = 'fluxlab_recent_searches_v1';
const MAX_RECENT_ITEMS = 4;

const FILTER_PILLS: Array<{ id: GlobalSearchFilterId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'Physics', label: 'Physics' },
  { id: 'Chemistry', label: 'Chemistry' },
  { id: 'Mathematics', label: 'Mathematics' },
  { id: 'Economics', label: 'Economics' },
  { id: 'JEE PYQ', label: 'JEE PYQs' },
  { id: 'CBSE PYQ', label: 'CBSE PYQs' },
  { id: 'Lab & Tool', label: 'Labs & Tools' },
];

const SUBJECT_DOT_COLORS: Record<GlobalSearchSubject, string> = {
  Physics: 'bg-cyan-400',
  Chemistry: 'bg-emerald-400',
  Mathematics: 'bg-violet-400',
  Economics: 'bg-amber-400',
};

const CATEGORY_BADGE_CLASSES: Record<GlobalSearchCategory, string> = {
  'JEE PYQ':
    'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/30',
  'CBSE PYQ':
    'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/30',
  Chapter:
    'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25',
  'Lab & Tool':
    'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30',
};

const INDEX_BY_ID = new Map<string, GlobalSearchItem>(
  GLOBAL_SEARCH_INDEX.map((item) => [item.id, item]),
);

function trackToClassFilter(track: StudentTrackId): '9' | '10' | '11' | '12' | null {
  if (track === 'class9') return '9';
  if (track === 'class10') return '10';
  if (track === 'class11') return '11';
  if (track === 'class12-science' || track === 'class12-economics') return '12';
  return null;
}

function loadRecentIds(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === 'string' && INDEX_BY_ID.has(id))
      .slice(0, MAX_RECENT_ITEMS);
  } catch {
    return [];
  }
}

function saveRecentId(id: string): string[] {
  const next = [id, ...loadRecentIds().filter((x) => x !== id)].slice(0, MAX_RECENT_ITEMS);
  try {
    window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export const GlobalCommandPalette: React.FC<GlobalCommandPaletteProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const { track } = useStudentTrack();
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<GlobalSearchFilterId>('all');
  const [classFilter, setClassFilter] = useState<'9' | '10' | '11' | '12' | null>(() =>
    trackToClassFilter(track),
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  // Reset transient palette state cleanly whenever opened
  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveFilter('all');
    setClassFilter(trackToClassFilter(track));
    setSelectedIndex(0);
    setRecentIds(loadRecentIds());

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, track]);

  const recentItems = useMemo(
    () =>
      recentIds
        .map((id) => INDEX_BY_ID.get(id))
        .filter((item): item is GlobalSearchItem => Boolean(item)),
    [recentIds],
  );

  const trilogyItems = useMemo(
    () =>
      JEE_TRILOGY_IDS.map((id) => INDEX_BY_ID.get(id)).filter(
        (item): item is GlobalSearchItem => Boolean(item),
      ),
    [],
  );

  const quickJumpItems = useMemo(
    () =>
      QUICK_JUMP_IDS.map((id) => INDEX_BY_ID.get(id)).filter(
        (item): item is GlobalSearchItem => Boolean(item),
      ),
    [],
  );

  const isEmptyState =
    query.trim().length === 0 && activeFilter === 'all' && classFilter === null;

  const searchResults = useMemo(() => {
    if (isEmptyState) return [];
    return searchGlobalIndex(query, {
      filter: activeFilter,
      classFilter,
      limit: 36,
    });
  }, [isEmptyState, query, activeFilter, classFilter]);

  // If classFilter hides matches for the current query, surface count so user can clear in one click
  const unfilteredCount = useMemo(() => {
    if (!classFilter || query.trim().length === 0) return 0;
    return searchGlobalIndex(query, {
      filter: activeFilter,
      classFilter: null,
      limit: 36,
    }).length;
  }, [classFilter, query, activeFilter]);

  // Flat list of items navigable via Up / Down / Enter
  const keyboardItems = useMemo<GlobalSearchItem[]>(() => {
    if (!isEmptyState) return searchResults;
    return [...recentItems, ...trilogyItems, ...quickJumpItems];
  }, [isEmptyState, searchResults, recentItems, trilogyItems, quickJumpItems]);

  // Keep selected index within bounds
  useEffect(() => {
    if (keyboardItems.length === 0) {
      setSelectedIndex(0);
    } else if (selectedIndex >= keyboardItems.length) {
      setSelectedIndex(0);
    }
  }, [keyboardItems.length, selectedIndex]);

  // Scroll highlighted row into view
  useEffect(() => {
    const el = itemRefs.current[selectedIndex];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const openItem = useCallback(
    (item: GlobalSearchItem) => {
      setRecentIds(saveRecentId(item.id));
      onClose();
      if (item.external) {
        window.location.assign(item.href);
      } else {
        navigate(item.href);
      }
    },
    [navigate, onClose],
  );

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (keyboardItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % keyboardItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + keyboardItems.length) % keyboardItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = keyboardItems[selectedIndex];
      if (target) {
        openItem(target);
      }
    }
  };

  if (!isOpen || typeof document === 'undefined') return null;

  // Reset refs array before rendering list
  itemRefs.current = [];
  let cursor = 0;

  const renderResultRow = (item: GlobalSearchItem, compact = false) => {
    const idx = cursor++;
    const isSelected = idx === selectedIndex;
    return (
      <a
        key={`${compact ? 'emp' : 'res'}-${item.id}`}
        ref={(el) => {
          itemRefs.current[idx] = el;
        }}
        href={item.href}
        onMouseMove={() => {
          if (selectedIndex !== idx) setSelectedIndex(idx);
        }}
        onClick={(e) => {
          // Allow Cmd/Ctrl/Shift/middle-click to open naturally in a new tab
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
            saveRecentId(item.id);
            return;
          }
          e.preventDefault();
          openItem(item);
        }}
        role="option"
        aria-selected={isSelected}
        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 transition-colors cursor-pointer ${
          compact ? 'py-2.5' : 'py-2.5 sm:py-3'
        }`}
        style={{
          backgroundColor: isSelected
            ? 'var(--study-panel, #F3EFE7)'
            : 'var(--study-surface, #FFFFFF)',
          borderColor: isSelected
            ? 'var(--study-accent, #0F766E)'
            : 'var(--study-border, #E5E0D5)',
        }}
      >
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <span
            className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${SUBJECT_DOT_COLORS[item.subject]}`}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="text-sm font-semibold font-sans leading-snug truncate max-w-full"
                style={{ color: 'var(--study-ink, #1E293B)' }}
              >
                {item.title}
              </span>
              {item.classLevel && (
                <span
                  className="inline-flex items-center px-1.5 py-0.5 rounded text-[9.5px] font-sans font-semibold tabular-nums border leading-none shrink-0"
                  style={{
                    backgroundColor: 'var(--study-panel, #F3EFE7)',
                    borderColor: 'var(--study-border, #E5E0D5)',
                    color: 'var(--study-ink-muted, #475569)',
                  }}
                >
                  {item.classLevel === 'JEE' ? 'JEE' : `Class ${item.classLevel}`}
                </span>
              )}
            </div>
            <p
              className="text-xs font-sans truncate mt-0.5"
              style={{ color: 'var(--study-ink-muted, #475569)' }}
            >
              {item.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!compact && (
            <span
              className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-semibold border whitespace-nowrap ${CATEGORY_BADGE_CLASSES[item.category]}`}
            >
              {item.category}
            </span>
          )}
          <span
            className="inline-flex items-center justify-center w-6 h-6 rounded-full"
            style={{ color: isSelected ? 'var(--study-accent, #0F766E)' : 'var(--study-ink-muted, #475569)' }}
            aria-hidden="true"
          >
            {item.external ? (
              <ExternalLink className="w-3.5 h-3.5" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
          </span>
        </div>
      </a>
    );
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-8 sm:pt-14 px-3 sm:px-6 pb-6 bg-slate-950/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <h2 id={titleId} className="sr-only">
        FluxLab Global Search Command Palette
      </h2>

      <div
        className="w-full max-w-[760px] max-h-[84vh] rounded-2xl border flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--study-surface, #FFFFFF)',
          borderColor: 'var(--study-border, #E5E0D5)',
          color: 'var(--study-ink, #1E293B)',
        }}
      >
        {/* Search Input Header */}
        <div
          className="px-4 py-3.5 border-b flex items-center gap-3 shrink-0"
          style={{
            backgroundColor: 'var(--study-panel, #F3EFE7)',
            borderColor: 'var(--study-border, #E5E0D5)',
          }}
        >
          <Search
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--study-ink-muted, #475569)' }}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="fluxlab-global-command-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search Physics, Chemistry, Math, Economics, JEE & CBSE PYQs..."
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-[15px] font-sans focus:outline-none"
            style={{ color: 'var(--study-ink, #1E293B)' }}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="p-1 rounded-md border cursor-pointer hover:opacity-80"
              style={{
                backgroundColor: 'var(--study-surface, #FFFFFF)',
                borderColor: 'var(--study-border, #E5E0D5)',
                color: 'var(--study-ink-muted, #475569)',
              }}
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border text-[10.5px] font-sans font-semibold tabular-nums cursor-pointer hover:opacity-80"
            style={{
              backgroundColor: 'var(--study-surface, #FFFFFF)',
              borderColor: 'var(--study-border, #E5E0D5)',
              color: 'var(--study-ink-muted, #475569)',
            }}
          >
            Esc
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="sm:hidden p-1.5 rounded-full border cursor-pointer"
            style={{
              backgroundColor: 'var(--study-surface, #FFFFFF)',
              borderColor: 'var(--study-border, #E5E0D5)',
              color: 'var(--study-ink-muted, #475569)',
            }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Pills Row */}
        <div
          className="px-4 py-2.5 border-b flex flex-wrap items-center gap-1.5 shrink-0"
          style={{
            backgroundColor: 'var(--study-surface, #FFFFFF)',
            borderColor: 'var(--study-border, #E5E0D5)',
          }}
          role="tablist"
          aria-label="Filter search results by subject or category"
        >
          {FILTER_PILLS.map((pill) => {
            const active = activeFilter === pill.id;
            const dotColor =
              pill.id === 'Physics' ||
              pill.id === 'Chemistry' ||
              pill.id === 'Mathematics' ||
              pill.id === 'Economics'
                ? SUBJECT_DOT_COLORS[pill.id]
                : null;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(pill.id);
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active
                    ? 'var(--study-accent, #0F766E)'
                    : 'var(--study-panel, #F3EFE7)',
                  borderColor: active
                    ? 'var(--study-accent, #0F766E)'
                    : 'var(--study-border, #E5E0D5)',
                }}
              >
                {dotColor && !active && (
                  <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
                )}
                <span
                  className={active ? 'text-white dark:text-slate-950' : ''}
                  style={active ? undefined : { color: 'var(--study-ink, #1E293B)' }}
                >
                  {pill.label}
                </span>
              </button>
            );
          })}

          {classFilter && (
            <button
              type="button"
              id="command-palette-clear-class"
              onClick={() => {
                setClassFilter(null);
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85"
              style={{
                backgroundColor: 'var(--study-surface, #FFFFFF)',
                borderColor: 'var(--study-accent, #0F766E)',
                color: 'var(--study-accent, #0F766E)',
              }}
            >
              <span>Class {classFilter}</span>
              <X className="w-3 h-3" aria-hidden="true" />
              <span>Clear filter</span>
            </button>
          )}
        </div>

        {/* Scrollable Results / Empty State Body */}
        <div
          className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4"
          role="listbox"
          aria-label="Search results"
        >
          {isEmptyState ? (
            <>
              {recentItems.length > 0 && (
                <section aria-label="Recent Searches">
                  <div className="flex items-center gap-1.5 mb-2 px-0.5">
                    <Clock
                      className="w-3.5 h-3.5"
                      style={{ color: 'var(--study-ink-muted, #475569)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-[11px] font-sans font-bold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--study-ink-muted, #475569)' }}
                    >
                      Recent Visits
                    </h3>
                  </div>
                  <div className="space-y-1.5">
                    {recentItems.map((item) => renderResultRow(item, true))}
                  </div>
                </section>
              )}

              <section aria-label="JEE Main PCM Trilogy">
                <h3
                  className="text-[11px] font-sans font-bold uppercase tracking-[0.12em] mb-2 px-0.5"
                  style={{ color: 'var(--study-ink-muted, #475569)' }}
                >
                  JEE Main 2017–2026 PCM Trilogy
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {trilogyItems.map((item) => {
                    const idx = cursor++;
                    const isSelected = idx === selectedIndex;
                    return (
                      <a
                        key={`tri-${item.id}`}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        href={item.href}
                        onMouseMove={() => {
          if (selectedIndex !== idx) setSelectedIndex(idx);
        }}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
                            saveRecentId(item.id);
                            return;
                          }
                          e.preventDefault();
                          openItem(item);
                        }}
                        role="option"
                        aria-selected={isSelected}
                        className="rounded-xl border p-3 transition-colors cursor-pointer block"
                        style={{
                          backgroundColor: isSelected
                            ? 'var(--study-panel, #F3EFE7)'
                            : 'var(--study-surface, #FFFFFF)',
                          borderColor: isSelected
                            ? 'var(--study-accent, #0F766E)'
                            : 'var(--study-border, #E5E0D5)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-1">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold" style={{ color: 'var(--study-ink, #1E293B)' }}>
                            <span className={`w-2 h-2 rounded-full ${SUBJECT_DOT_COLORS[item.subject]}`} aria-hidden="true" />
                            {item.subject}
                          </span>
                          {item.external ? (
                            <ExternalLink className="w-3 h-3" style={{ color: 'var(--study-ink-muted, #475569)' }} aria-hidden="true" />
                          ) : (
                            <ArrowRight className="w-3 h-3" style={{ color: 'var(--study-ink-muted, #475569)' }} aria-hidden="true" />
                          )}
                        </div>
                        <p className="text-[11px] font-sans leading-snug" style={{ color: 'var(--study-ink-muted, #475569)' }}>
                          {item.subtitle.split('·')[0].trim()}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </section>

              <section aria-label="Quick Jump">
                <h3
                  className="text-[11px] font-sans font-bold uppercase tracking-[0.12em] mb-2 px-0.5"
                  style={{ color: 'var(--study-ink-muted, #475569)' }}
                >
                  Quick Jump · All 4 Subjects
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {quickJumpItems.map((item) => renderResultRow(item, true))}
                </div>
              </section>
            </>
          ) : searchResults.length > 0 ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 px-0.5 pb-1">
                <span
                  className="text-[11px] font-sans font-semibold uppercase tracking-[0.12em]"
                  style={{ color: 'var(--study-ink-muted, #475569)' }}
                >
                  {activeFilter === 'all' ? 'Balanced Results' : `${activeFilter} Results`}
                  {classFilter ? ` · Class ${classFilter}` : ''}
                </span>
                <span
                  className="text-[11px] font-sans tabular-nums"
                  style={{ color: 'var(--study-ink-muted, #475569)' }}
                >
                  {searchResults.length} shown
                </span>
              </div>
              {searchResults.map((item) => renderResultRow(item, false))}
              {classFilter && unfilteredCount > searchResults.length && (
                <button
                  type="button"
                  onClick={() => {
                    setClassFilter(null);
                    setSelectedIndex(0);
                    inputRef.current?.focus();
                  }}
                  className="w-full mt-2 rounded-xl border border-dashed px-3.5 py-2.5 text-xs font-sans font-semibold cursor-pointer hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--study-panel, #F3EFE7)',
                    borderColor: 'var(--study-border, #E5E0D5)',
                    color: 'var(--study-accent, #0F766E)',
                  }}
                >
                  Show all {unfilteredCount} results across all classes &amp; JEE →
                </button>
              )}
            </div>
          ) : (
            <div
              className="rounded-xl border border-dashed px-5 py-8 text-center space-y-2.5"
              style={{
                backgroundColor: 'var(--study-panel, #F3EFE7)',
                borderColor: 'var(--study-border, #E5E0D5)',
              }}
            >
              <p className="text-sm font-semibold font-sans" style={{ color: 'var(--study-ink, #1E293B)' }}>
                No matching topics found{query.trim() ? ` for “${query.trim()}”` : ''}.
              </p>
              <p className="text-xs font-sans" style={{ color: 'var(--study-ink-muted, #475569)' }}>
                Try shorthand like <span className="font-semibold">thermodynamics</span>, <span className="font-semibold">pyq</span>, <span className="font-semibold">jee</span>, <span className="font-semibold">goc</span>, <span className="font-semibold">calculus</span>, or <span className="font-semibold">national income</span>.
              </p>
              {(activeFilter !== 'all' || classFilter) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setClassFilter(null);
                    setSelectedIndex(0);
                    inputRef.current?.focus();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-sans font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--study-surface, #FFFFFF)',
                    borderColor: 'var(--study-accent, #0F766E)',
                    color: 'var(--study-accent, #0F766E)',
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div
          className="px-4 py-2 border-t flex items-center justify-between gap-2 text-[11px] font-sans shrink-0"
          style={{
            backgroundColor: 'var(--study-panel, #F3EFE7)',
            borderColor: 'var(--study-border, #E5E0D5)',
            color: 'var(--study-ink-muted, #475569)',
          }}
        >
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
          <span className="hidden sm:inline">
            Physics · Chemistry · Mathematics · Economics
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
};
