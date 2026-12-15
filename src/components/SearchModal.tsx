import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  SYLLABUS,
  ensureAllClassesLoaded,
  getCachedEntries,
  isClassDataLoaded,
  loadClassData,
  normalizeClassKey,
  subscribeDataCacheChange,
} from '../data/dataLoader';
import { PhysicsEntry, SyllabusChapter } from '../data/types';
import { PHYSICS_GRAPHS_ATLAS, PhysicsGraphPlate } from '../data/graphsAtlasData';
import { WHAT_IF_CARDS, WhatIfCard } from '../data/whatIfData';
import { DIAGRAMS_ATLAS_PLATES, DiagramPlate } from '../data/diagramsAtlasData';
import {
  RAY_OPTICS_HUB_SEARCH_META,
  RAY_OPTICS_QUESTIONS,
  RayOpticsQuestion,
} from '../data/rayOpticsPracticeData';
import { renderMathInText } from '../App';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentClass?: string;
  currentChapter?: number;
  onSelectEntry?: (entry: PhysicsEntry) => void;
  onSelectGraphsAtlas?: (plateId?: string) => void;
  onSelectWhatIfStudio?: (cardId?: string) => void;
  onSelectDiagramsAtlas?: (plateId?: string) => void;
  onSelectRayOpticsPractice?: (questionNumber?: number) => void;
}

type UnifiedSearchItem =
  | { kind: 'atlas-home' }
  | { kind: 'atlas-plate'; plate: PhysicsGraphPlate }
  | { kind: 'what-if-home' }
  | { kind: 'what-if-card'; card: WhatIfCard }
  | { kind: 'diagrams-atlas-home' }
  | { kind: 'diagram-plate'; plate: DiagramPlate }
  | { kind: 'practice-home' }
  | { kind: 'practice-question'; question: RayOpticsQuestion }
  | { kind: 'entry'; entry: PhysicsEntry };

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  currentClass = 'XII',
  currentChapter = 1,
  onSelectEntry,
  onSelectGraphsAtlas,
  onSelectWhatIfStudio,
  onSelectDiagramsAtlas,
  onSelectRayOpticsPractice,
}) => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'current' | 'all'>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [cacheVersion, setCacheVersion] = useState(0);
  const [isIndexing, setIsIndexing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return subscribeDataCacheChange(() => {
      setCacheVersion((v) => v + 1);
    });
  }, []);

  // Load required curriculum chunks on demand whenever Search opens or scope changes
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const targetKey = normalizeClassKey(currentClass);
    const needsAll =
      scope === 'all' &&
      (!isClassDataLoaded('XII') ||
        !isClassDataLoaded('XI') ||
        !isClassDataLoaded('X') ||
        !isClassDataLoaded('IX'));
    const needsCurrent = scope === 'current' && !isClassDataLoaded(targetKey);

    if (!needsAll && !needsCurrent) {
      setIsIndexing(false);
      return;
    }

    setIsIndexing(true);
    const task =
      scope === 'all'
        ? Promise.all([
            loadClassData('XII'),
            loadClassData('XI'),
            loadClassData('X'),
            loadClassData('IX'),
          ]).then(([b12, b11, b10, b9]) => {
            window.__mergeLoadedClassBundle__?.(b12);
            window.__mergeLoadedClassBundle__?.(b11);
            window.__mergeLoadedClassBundle__?.(b10);
            window.__mergeLoadedClassBundle__?.(b9);
          })
        : loadClassData(targetKey).then((b) => {
            window.__mergeLoadedClassBundle__?.(b);
          });

    task
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setIsIndexing(false);
          setCacheVersion((v) => v + 1);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, scope, currentClass]);

  // Also ensure full all-classes loader utility stays referenced for instant All-Classes toggle
  useEffect(() => {
    if (
      isOpen &&
      scope === 'all' &&
      (!isClassDataLoaded('XII') ||
        !isClassDataLoaded('XI') ||
        !isClassDataLoaded('X') ||
        !isClassDataLoaded('IX'))
    ) {
      ensureAllClassesLoaded().catch(() => {});
    }
  }, [isOpen, scope]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Global keyboard shortcuts (Ctrl+K, Cmd+K, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or trigger
        }
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Syllabus lookup cache: (class, chapterNum) -> chapter title
  const chapterTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    const syllabusObj = SYLLABUS as Record<string, SyllabusChapter[]>;
    for (const [cls, chapters] of Object.entries(syllabusObj)) {
      if (Array.isArray(chapters)) {
        for (const ch of chapters) {
          map.set(`${cls}-${ch.num}`, ch.title);
          const cleanClass = cls.replace('Class ', '');
          map.set(`${cleanClass}-${ch.num}`, ch.title);
        }
      }
    }
    return map;
  }, []);

  // Filtered Results (Curriculum Entries + Graphs Atlas)
  const results = useMemo<UnifiedSearchItem[]>(() => {
    const trimmed = query.toLowerCase().trim();
    const activeClassClean = currentClass.replace('Class ', '');

    let pool = getCachedEntries();
    if (scope === 'current') {
      pool = pool.filter(
        (entry) =>
          entry.classLevel === currentClass ||
          entry.classLevel === activeClassClean ||
          `Class ${entry.classLevel}` === currentClass
      );
    }

    if (!trimmed) {
      const defaults: UnifiedSearchItem[] = [];
      if (onSelectGraphsAtlas) {
        defaults.push({ kind: 'atlas-home' });
      }
      if (onSelectWhatIfStudio) {
        defaults.push({ kind: 'what-if-home' });
      }
      if (onSelectDiagramsAtlas) {
        defaults.push({ kind: 'diagrams-atlas-home' });
      }
      if (onSelectRayOpticsPractice) {
        defaults.push({ kind: 'practice-home' });
      }
      for (const entry of pool.slice(0, 8)) {
        defaults.push({ kind: 'entry', entry });
      }
      return defaults;
    }

    const scored: { item: UnifiedSearchItem; score: number }[] = [];

    if (onSelectGraphsAtlas) {
      const atlasHaystack = `cbse physics graphs atlas visual revision x xi xii slope area intercept trap ${PHYSICS_GRAPHS_ATLAS.length} plates`;
      if (
        'graphs atlas'.includes(trimmed) ||
        trimmed === 'graph' ||
        trimmed === 'graphs' ||
        trimmed === 'atlas' ||
        atlasHaystack.includes(trimmed)
      ) {
        scored.push({
          item: { kind: 'atlas-home' },
          score: trimmed.includes('atlas') || trimmed.includes('graph') ? 120 : 45,
        });
      }

      const activeClassNum =
        activeClassClean === 'XII'
          ? 12
          : activeClassClean === 'XI'
          ? 11
          : activeClassClean === 'X'
          ? 10
          : null;

      for (const plate of PHYSICS_GRAPHS_ATLAS) {
        if (scope === 'current' && activeClassNum !== plate.classLevel) continue;
        const caseTexts = plate.cases
          ? plate.cases
              .map((c) => `${c.label} ${c.axesLabel} ${c.keyFeature} ${c.examinerTrap} ${(c.keywords || []).join(' ')}`)
              .join(' ')
          : '';
        const cleanSearch = (v: string) =>
          v
            .toLowerCase()
            .replace(/\\text\{([^}]*)\}/g, '$1')
            .replace(/[${}\\_^]/g, '');
        const pTitle = cleanSearch(plate.title);
        const pAxes = cleanSearch(plate.axesLabel);
        const pCh = plate.chapterTitle.toLowerCase();
        const pKeys = `${plate.keywords.join(' ')} ${cleanSearch(caseTexts)}`.toLowerCase();
        const normTrimmed = cleanSearch(trimmed);
        let pScore = 0;

        if (pTitle === normTrimmed || pAxes === normTrimmed) pScore += 110;
        else if (pTitle.includes(normTrimmed) || pAxes.includes(normTrimmed)) pScore += 65;
        else if (pKeys.includes(normTrimmed)) pScore += 55;
        else if (pCh.includes(normTrimmed)) pScore += 32;
        else if (cleanSearch(plate.examinerTrap).includes(normTrimmed)) pScore += 18;

        const terms = normTrimmed.split(/\s+/).filter(Boolean);
        if (terms.length > 1) {
          const combined = `${pTitle} ${pAxes} ${pCh} ${pKeys} graph`;
          if (terms.every((t) => combined.includes(t))) {
            pScore += 50;
          }
        }
        if (pScore > 0) {
          scored.push({ item: { kind: 'atlas-plate', plate }, score: pScore });
        }
      }
    }

    if (onSelectWhatIfStudio) {
      const wiHaystack = 'what happens if studio conceptual twist perturbation predict dielectric gauss dipole wheatstone transformer';
      if (
        'what happens if'.includes(trimmed) ||
        trimmed === 'what if' ||
        trimmed === 'twists' ||
        wiHaystack.includes(trimmed)
      ) {
        scored.push({
          item: { kind: 'what-if-home' },
          score: trimmed.includes('what') || trimmed.includes('twist') ? 118 : 42,
        });
      }

      const activeClassNum =
        activeClassClean === 'XII'
          ? 12
          : activeClassClean === 'X'
          ? 10
          : null;

      for (const card of WHAT_IF_CARDS) {
        if (scope === 'current' && activeClassNum !== card.classLevel) continue;
        const cleanWi = (v: string) =>
          v
            .toLowerCase()
            .replace(/\\text\{([^}]*)\}/g, '$1')
            .replace(/[${}\\_^]/g, '');
        const cTitle = cleanWi(card.title);
        const cCh = card.chapterTitle.toLowerCase();
        const cCaseBlob = cleanWi(
          card.cases
            .map((cs) => `${cs.buttonLabel} ${cs.question} ${cs.verdict} ${cs.examinerTrap}`)
            .join(' '),
        );
        const cKeys = `${card.keywords.join(' ')} ${cCaseBlob}`;
        const normTrimmed = cleanWi(trimmed);
        let cScore = 0;

        if (cTitle.includes(normTrimmed)) cScore += 70;
        else if (cKeys.includes(normTrimmed)) cScore += 55;
        else if (cCh.includes(normTrimmed)) cScore += 30;

        const terms = normTrimmed.split(/\s+/).filter(Boolean);
        if (terms.length > 1) {
          const combined = `${cTitle} ${cCh} ${cKeys}`;
          if (terms.every((t) => combined.includes(t))) cScore += 52;
        }
        if (cScore > 0) {
          scored.push({ item: { kind: 'what-if-card', card }, score: cScore });
        }
      }
    }

    if (onSelectDiagramsAtlas) {
      const diagHaystack = 'step by step diagrams atlas blueprints ray diagram circuit equipotential wheatstone galvanometer generator transformer prism microscope telescope rectifier hide labels';
      if (
        'diagrams atlas'.includes(trimmed) ||
        'step-by-step diagrams'.includes(trimmed) ||
        trimmed === 'diagram' ||
        trimmed === 'diagrams' ||
        diagHaystack.includes(trimmed)
      ) {
        scored.push({
          item: { kind: 'diagrams-atlas-home' },
          score: trimmed.includes('diagram') ? 120 : 44,
        });
      }

      const activeClassNum =
        activeClassClean === 'XII' ? 12 : activeClassClean === 'X' ? 10 : null;

      for (const plate of DIAGRAMS_ATLAS_PLATES) {
        if (scope === 'current' && activeClassNum !== plate.classLevel) continue;
        const cleanDiag = (v: string) =>
          v
            .toLowerCase()
            .replace(/\\text\{([^}]*)\}/g, '$1')
            .replace(/[${}\\_^]/g, '');
        const dTitle = cleanDiag(plate.title);
        const dCh = plate.chapterTitle.toLowerCase();
        const dVarBlob = cleanDiag(
          plate.variants
            .map((v) => `${v.buttonLabel} ${v.examinerTrap} ${v.steps.map((s) => `${s.shortLabel} ${s.instruction}`).join(' ')}`)
            .join(' '),
        );
        const dKeys = `${plate.keywords.join(' ')} ${dVarBlob}`;
        const normTrimmed = cleanDiag(trimmed);
        let dScore = 0;

        if (dTitle === normTrimmed) dScore += 110;
        else if (dTitle.includes(normTrimmed)) dScore += 68;
        else if (dKeys.includes(normTrimmed)) dScore += 56;
        else if (dCh.includes(normTrimmed)) dScore += 32;

        const terms = normTrimmed.split(/\s+/).filter(Boolean);
        if (terms.length > 1) {
          const combined = `${dTitle} ${dCh} ${dKeys} diagram`;
          if (terms.every((t) => combined.includes(t))) dScore += 50;
        }
        if (dScore > 0) {
          scored.push({ item: { kind: 'diagram-plate', plate }, score: dScore });
        }
      }
    }

    if (onSelectRayOpticsPractice) {
      const stripHtml = (v: string) =>
        v
          .replace(/<[^>]*>/g, ' ')
          .replace(/&nbsp;|&amp;|&lt;|&gt;/g, ' ')
          .replace(/\s+/g, ' ')
          .toLowerCase();

      if (scope !== 'current' || activeClassClean === 'XII') {
        const practiceHubHaystack = `${RAY_OPTICS_HUB_SEARCH_META.title} ${RAY_OPTICS_HUB_SEARCH_META.subtitle} ${RAY_OPTICS_HUB_SEARCH_META.keywords.join(' ')}`.toLowerCase();
        const terms = trimmed.split(/\s+/).filter(Boolean);
        if (
          practiceHubHaystack.includes(trimmed) ||
          (terms.length > 1 && terms.every((t) => practiceHubHaystack.includes(t)))
        ) {
          scored.push({
            item: { kind: 'practice-home' },
            score:
              trimmed.includes('practice') ||
              trimmed.includes('ray optics') ||
              trimmed.includes('numerical')
                ? 116
                : 46,
          });
        }

        for (const qItem of RAY_OPTICS_QUESTIONS) {
          const qTitle = qItem.title.toLowerCase();
          const qShort = qItem.shortTab.toLowerCase();
          const qTopic = qItem.topic.toLowerCase();
          const qKeys = qItem.keywords.join(' ').toLowerCase();
          const qBody = stripHtml(qItem.bodyHtml);
          let pScore = 0;

          if (qTitle === trimmed || qKeys.includes(trimmed)) pScore += 92;
          else if (qTitle.includes(trimmed) || qShort.includes(trimmed)) pScore += 74;
          else if (qTopic.includes(trimmed)) pScore += 52;
          else if (qBody.includes(trimmed)) pScore += 36;

          if (terms.length > 1) {
            const combined = `${qTitle} ${qShort} ${qTopic} ${qKeys} ${qBody} ray optics practice`;
            if (terms.every((t) => combined.includes(t))) {
              pScore += 62;
            }
          }

          if (pScore > 0) {
            scored.push({
              item: { kind: 'practice-question', question: qItem },
              score: pScore,
            });
          }
        }
      }
    }

    for (const entry of pool) {
      const chTitle =
        chapterTitleMap.get(`${entry.classLevel}-${entry.chapterNum}`) ||
        `Chapter ${entry.chapterNum}`;
      const titleLower = entry.title.toLowerCase();
      const contentLower = entry.content.toLowerCase();
      const chTitleLower = chTitle.toLowerCase();
      const pyqLower = (entry.pyqTag || '').toLowerCase();
      const badgeLower = (entry.sourceBadge || '').toLowerCase();

      let score = 0;

      // Exact title match gets highest priority
      if (titleLower === trimmed) score += 100;
      else if (titleLower.includes(trimmed)) score += 50;
      else if (chTitleLower.includes(trimmed)) score += 30;
      else if (pyqLower.includes(trimmed)) score += 25;
      else if (badgeLower.includes(trimmed)) score += 20;
      else if (contentLower.includes(trimmed)) score += 10;

      // Multi-word search
      const terms = trimmed.split(/\s+/).filter(Boolean);
      if (terms.length > 1) {
        let allMatched = true;
        for (const t of terms) {
          if (
            !titleLower.includes(t) &&
            !contentLower.includes(t) &&
            !chTitleLower.includes(t)
          ) {
            allMatched = false;
            break;
          }
        }
        if (allMatched) score += 40;
      }

      if (score > 0) {
        scored.push({ item: { kind: 'entry', entry }, score });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 12).map((m) => m.item);
  }, [query, scope, currentClass, chapterTitleMap, cacheVersion, onSelectGraphsAtlas, onSelectWhatIfStudio, onSelectDiagramsAtlas, onSelectRayOpticsPractice]);

  // Keep selectedIndex in bounds
  useEffect(() => {
    setSelectedIndex((prev) => Math.min(prev, Math.max(0, results.length - 1)));
  }, [results.length]);

  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const selectedEl = listRef.current.querySelector(
        `[data-search-idx="${selectedIndex}"]`
      ) as HTMLElement | null;
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  // Handle item selection
  const handleSelect = (item: UnifiedSearchItem) => {
    onClose();
    if (item.kind === 'atlas-home') {
      onSelectGraphsAtlas?.();
      return;
    }
    if (item.kind === 'atlas-plate') {
      onSelectGraphsAtlas?.(item.plate.id);
      return;
    }
    if (item.kind === 'what-if-home') {
      onSelectWhatIfStudio?.();
      return;
    }
    if (item.kind === 'what-if-card') {
      onSelectWhatIfStudio?.(item.card.id);
      return;
    }
    if (item.kind === 'diagrams-atlas-home') {
      onSelectDiagramsAtlas?.();
      return;
    }
    if (item.kind === 'diagram-plate') {
      onSelectDiagramsAtlas?.(item.plate.id);
      return;
    }
    if (item.kind === 'practice-home') {
      onSelectRayOpticsPractice?.();
      return;
    }
    if (item.kind === 'practice-question') {
      onSelectRayOpticsPractice?.(item.question.questionNumber);
      return;
    }
    const { entry } = item;
    if (onSelectEntry) {
      onSelectEntry(entry);
    } else if (typeof (window as any).__setPortalChapter__ === 'function') {
      (window as any).__setPortalChapter__(
        entry.classLevel,
        entry.chapterNum,
        entry.category,
        entry.id
      );
    }
  };

  // Keyboard navigation within list
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(results.length - 1, prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        handleSelect(results[selectedIndex]);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-xs flex items-start justify-center pt-12 sm:pt-20 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="p-3.5 sm:p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/70 dark:bg-slate-900/90">
          <svg
            className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search notes, derivations, formulas, NCERT problems..."
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 rounded-md shadow-2xs">
            Esc
          </kbd>
        </div>

        {/* Scope Filter Pill Bar */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/40 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 dark:text-slate-500 font-medium">Scope:</span>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                scope === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              All Classes
            </button>
            <button
              type="button"
              onClick={() => setScope('current')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                scope === 'current'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Current: Class {currentClass.replace('Class ', '')}
            </button>
          </div>
          <div className="flex items-center gap-2.5">
            {isIndexing && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 dark:text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-indigo-500 dark:bg-cyan-400 animate-ping" aria-hidden="true" />
                Indexing all chapters…
              </span>
            )}
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              {results.length} result{results.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        {/* Results List */}
        <div ref={listRef} className="max-h-96 overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                {isIndexing
                  ? 'Indexing all chapters…'
                  : 'No matching topics or formulas found.'}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                {isIndexing
                  ? 'Loading Class IX, Class X, Class XI & Class XII topics into instant search.'
                  : 'Try searching by law name (e.g. “Ohm”, “Snell”, “Dimensions”) or topic.'}
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === selectedIndex;

              if (item.kind === 'atlas-home') {
                return (
                  <div
                    key="graphs-atlas-home"
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60">
                          Graphs Atlas
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Classes X, XI &amp; XII &bull; {PHYSICS_GRAPHS_ATLAS.length} Studio Plates
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        CBSE Physics Graphs Atlas (Slope, Area, Intercepts &amp; Self-Test)
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'atlas-plate') {
                const { plate } = item;
                return (
                  <div
                    key={`atlas-${plate.id}`}
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-cyan-50/80 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          Class {plate.classLevel === 12 ? 'XII' : plate.classLevel === 11 ? 'XI' : 'X'}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {plate.chapterLabel || `Ch ${plate.chapterNumber}`}: {plate.chapterTitle}
                        </span>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 border border-cyan-200/70 dark:border-cyan-800/60">
                          <span>Graph Plate &bull;&nbsp;</span>
                          <span dangerouslySetInnerHTML={{ __html: renderMathInText(plate.axesLabel) }} />
                        </span>
                      </div>
                      <h4
                        className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate"
                        dangerouslySetInnerHTML={{ __html: renderMathInText(plate.title) }}
                      />
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'what-if-home') {
                return (
                  <div
                    key="what-if-home"
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-violet-50/90 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800/70'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-violet-100 dark:bg-violet-950/70 text-violet-800 dark:text-violet-300 border border-violet-200/80 dark:border-violet-800/60">
                          Twist Studio
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Classes X &amp; XII &bull; {WHAT_IF_CARDS.length} Studios
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        &ldquo;What Happens If...&rdquo; Conceptual Twist Studio (Predict-First &amp; ↑/↓ Badges)
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'what-if-card') {
                const { card } = item;
                return (
                  <div
                    key={`what-if-${card.id}`}
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-violet-50/80 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          Class {card.classLevel === 12 ? 'XII' : 'X'}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {card.chapterLabel || `Ch ${card.chapterNumber}`}: {card.chapterTitle}
                        </span>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 border border-violet-200/70 dark:border-violet-800/60">
                          What-If Studio &bull; {card.cases.length} Twists
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        {card.title}
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'diagrams-atlas-home') {
                return (
                  <div
                    key="diagrams-atlas-home"
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                          Diagrams Atlas
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Classes X &amp; XII &bull; {DIAGRAMS_ATLAS_PLATES.length} Exam Blueprints
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        Step-by-Step Must-Draw Diagrams Atlas (4-Step Drawing &amp; Label-Recall)
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'diagram-plate') {
                const { plate } = item;
                return (
                  <div
                    key={`diag-${plate.id}`}
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          Class {plate.classLevel === 12 ? 'XII' : 'X'}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {plate.chapterLabel || `Ch ${plate.chapterNumber}`}: {plate.chapterTitle}
                        </span>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                          {plate.variants.length > 1
                            ? `Diagram Blueprint • ${plate.variants.length} Variants`
                            : 'Diagram Blueprint'}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        {plate.title}
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'practice-home') {
                return (
                  <div
                    key="ray-optics-practice-home"
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-blue-50/90 dark:bg-cyan-950/40 border border-blue-200 dark:border-cyan-800/70'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-cyan-950/70 text-blue-800 dark:text-cyan-300 border border-blue-200/80 dark:border-cyan-800/60">
                          Practice
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Class XII &bull; Ch 9: Ray Optics &bull; {RAY_OPTICS_QUESTIONS.length} Live Simulators
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        {RAY_OPTICS_HUB_SEARCH_META.title}
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              if (item.kind === 'practice-question') {
                const { question } = item;
                return (
                  <div
                    key={`practice-q-${question.questionNumber}`}
                    data-search-idx={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-blue-50/85 dark:bg-cyan-950/40 border border-blue-200 dark:border-cyan-800/70'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-cyan-950/70 text-blue-800 dark:text-cyan-300 border border-blue-200/80 dark:border-cyan-800/60">
                          Practice
                        </span>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          Class XII
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {question.shortTab} &bull; {question.topic}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        {question.title}
                      </h4>
                    </div>
                    <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              }

              const { entry } = item;
              const chTitle =
                chapterTitleMap.get(`${entry.classLevel}-${entry.chapterNum}`) ||
                `Chapter ${entry.chapterNum}`;
              const isJunior =
                entry.classLevel === 'X' ||
                entry.classLevel === 'Class X' ||
                entry.classLevel === 'XI' ||
                entry.classLevel === 'Class XI' ||
                entry.classLevel === 'IX' ||
                entry.classLevel === 'Class IX';
              const catLabel =
                entry.category === 'derivations'
                  ? (isJunior ? 'Chapter Notes' : 'Derivation')
                  : entry.category === 'competitive'
                  ? (isJunior ? 'CBQ' : 'Competitive')
                  : entry.category === 'examples'
                  ? 'NCERT Example'
                  : 'NCERT Exercise';

              return (
                <div
                  key={entry.id}
                  data-search-idx={idx}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`p-3 rounded-xl cursor-pointer transition-colors flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800'
                      : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        Class {entry.classLevel.replace('Class ', '')}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Ch {entry.chapterNum}: {chTitle}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
                        {catLabel}
                      </span>
                      {entry.pyqTag && (
                        <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
                          {entry.pyqTag}
                        </span>
                      )}
                    </div>
                    <h4
                      className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate"
                      dangerouslySetInnerHTML={{
                        __html: renderMathInText(entry.title),
                      }}
                    />
                  </div>
                  <div className="shrink-0 pt-1 text-slate-400 dark:text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer Keyboard Guide */}
        <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[10px] text-slate-600 dark:text-slate-400">
                &uarr;
              </kbd>{' '}
              <kbd className="px-1 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[10px] text-slate-600 dark:text-slate-400">
                &darr;
              </kbd>{' '}
              to navigate
            </span>
            <span>
              <kbd className="px-1 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[10px] text-slate-600 dark:text-slate-400">
                &crarr;
              </kbd>{' '}
              to jump
            </span>
          </div>
          <span>Instant Search across 100+ Topics</span>
        </div>
      </div>
    </div>
  );
};
