import React, { useEffect, useMemo, useState } from 'react';
import {
  QuantityChangeType,
  WHAT_IF_CARDS,
  WhatIfCard,
  WhatIfCase,
} from '../data/whatIfData';
import { WhatIfSvg } from '../components/WhatIfSvg';
import type { CurriculumClass } from '../components/ExploreHub';
import { renderMathInText } from '../App';
import { trackEvent } from '../utils/analytics';

interface WhatIfStudioPageProps {
  initialCardId?: string | null;
  onNavigateExplore: () => void;
  onNavigateStudy: (
    classLevel: CurriculumClass,
    chapterNum?: number,
    category?: string,
    entryId?: string,
  ) => void;
}

type GradeFilter = 'all' | '12' | '10';
type UnitFilter =
  | 'all'
  | 'ch1-2'
  | 'ch3'
  | 'ch4-5'
  | 'ch6-7'
  | 'ch9-10'
  | 'ch11-14'
  | 'x-9'
  | 'x-10'
  | 'x-11'
  | 'x-12';

const CLASS_NUM_TO_CURRICULUM: Record<12 | 10, CurriculumClass> = {
  12: 'XII',
  10: 'X',
};

const ORDER_INDEX = new Map<string, number>(
  WHAT_IF_CARDS.map((card, index) => [card.id, index]),
);

const SORTED_WHAT_IF_CARDS: WhatIfCard[] = [...WHAT_IF_CARDS].sort((a, b) => {
  if (a.classLevel !== b.classLevel) return b.classLevel - a.classLevel;
  if (a.chapterNumber !== b.chapterNumber) return a.chapterNumber - b.chapterNumber;
  return (ORDER_INDEX.get(a.id) ?? 0) - (ORDER_INDEX.get(b.id) ?? 0);
});

const TOTAL_CARDS = SORTED_WHAT_IF_CARDS.length;
const TOTAL_TWISTS = SORTED_WHAT_IF_CARDS.reduce((sum, c) => sum + c.cases.length, 0);
const COUNT_12 = SORTED_WHAT_IF_CARDS.filter((c) => c.classLevel === 12).length;
const COUNT_10 = SORTED_WHAT_IF_CARDS.filter((c) => c.classLevel === 10).length;

const GRADE_TABS: Array<{ id: GradeFilter; label: string }> = [
  { id: 'all', label: `All (${TOTAL_CARDS})` },
  { id: '12', label: `Class XII (${COUNT_12})` },
  { id: '10', label: `Class X (${COUNT_10})` },
];

const UNIT_MATCHERS: Record<Exclude<UnitFilter, 'all'>, (card: WhatIfCard) => boolean> = {
  'ch1-2': (c) => c.classLevel === 12 && c.chapterNumber <= 2,
  ch3: (c) => c.classLevel === 12 && c.chapterNumber === 3,
  'ch4-5': (c) => c.classLevel === 12 && (c.chapterNumber === 4 || c.chapterNumber === 5),
  'ch6-7': (c) => c.classLevel === 12 && (c.chapterNumber === 6 || c.chapterNumber === 7),
  'ch9-10': (c) => c.classLevel === 12 && (c.chapterNumber === 9 || c.chapterNumber === 10),
  'ch11-14': (c) => c.classLevel === 12 && c.chapterNumber >= 11,
  'x-9': (c) => c.classLevel === 10 && c.chapterNumber === 1,
  'x-10': (c) => c.classLevel === 10 && c.chapterNumber === 2,
  'x-11': (c) => c.classLevel === 10 && c.chapterNumber === 3,
  'x-12': (c) => c.classLevel === 10 && c.chapterNumber === 4,
};

function getChapterTabsForGrade(grade: GradeFilter): Array<{ id: UnitFilter; label: string }> {
  const pool =
    grade === 'all'
      ? SORTED_WHAT_IF_CARDS
      : SORTED_WHAT_IF_CARDS.filter((c) => String(c.classLevel) === grade);
  const countOf = (id: Exclude<UnitFilter, 'all'>) =>
    pool.filter(UNIT_MATCHERS[id]).length;

  if (grade === '10') {
    return [
      { id: 'all', label: `All Class X (${pool.length})` },
      { id: 'x-9', label: `Ch 9 Light (${countOf('x-9')})` },
      { id: 'x-10', label: `Ch 10 Human Eye (${countOf('x-10')})` },
      { id: 'x-11', label: `Ch 11 Electricity (${countOf('x-11')})` },
      { id: 'x-12', label: `Ch 12 Magnetic (${countOf('x-12')})` },
    ];
  }

  const tabs12: Array<{ id: UnitFilter; label: string }> = [
    { id: 'all', label: grade === '12' ? `All Class XII (${pool.length})` : `All Chapters (${pool.length})` },
    { id: 'ch1-2', label: `Ch 1–2 Electrostatics (${countOf('ch1-2')})` },
    { id: 'ch3', label: `Ch 3 Circuits (${countOf('ch3')})` },
    { id: 'ch4-5', label: `Ch 4–5 Magnetism (${countOf('ch4-5')})` },
    { id: 'ch6-7', label: `Ch 6–7 EMI & AC (${countOf('ch6-7')})` },
    { id: 'ch9-10', label: `Ch 9–10 Optics (${countOf('ch9-10')})` },
    { id: 'ch11-14', label: `Ch 11–14 Modern & Semi (${countOf('ch11-14')})` },
  ];

  return tabs12;
}

const IMPACT_STYLE: Record<
  QuantityChangeType,
  { symbol: string; classes: string }
> = {
  increase: {
    symbol: '↑',
    classes:
      'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-200/90 dark:border-emerald-800/70',
  },
  decrease: {
    symbol: '↓',
    classes:
      'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-200/90 dark:border-rose-800/70',
  },
  unchanged: {
    symbol: '=',
    classes:
      'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
  },
  zero: {
    symbol: '0',
    classes:
      'bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border-amber-200/90 dark:border-amber-800/70',
  },
  impossible: {
    symbol: '✕',
    classes:
      'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border-rose-300/90 dark:border-rose-700',
  },
  special: {
    symbol: '◆',
    classes:
      'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200 border-indigo-200/90 dark:border-indigo-800/70',
  },
};

const renderRichHtml = (text: string): string =>
  renderMathInText(text).replace(
    /\*\*([\s\S]+?)\*\*/g,
    '<strong class="font-bold">$1</strong>',
  );

const MathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => (
  <span
    className={className}
    dangerouslySetInnerHTML={{ __html: renderRichHtml(text) }}
  />
);

const normalizeSearch = (value: string): string =>
  value
    .toLowerCase()
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/[${}\\_^]/g, '');

const getActiveCase = (
  card: WhatIfCard,
  selectedByCard: Record<string, string>,
): WhatIfCase => {
  const chosenId = selectedByCard[card.id];
  return card.cases.find((c) => c.caseId === chosenId) ?? card.cases[0];
};

const getRevealKey = (cardId: string, caseId: string): string => `${cardId}::${caseId}`;

export const WhatIfStudioPage: React.FC<WhatIfStudioPageProps> = ({
  initialCardId = null,
  onNavigateExplore,
  onNavigateStudy,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('all');
  const [query, setQuery] = useState('');
  const [predictFirst, setPredictFirst] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Set<string>>(() => new Set());
  const [selectedCaseByCard, setSelectedCaseByCard] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!initialCardId) return;
    const matchCard = SORTED_WHAT_IF_CARDS.find((c) => c.id === initialCardId);
    if (matchCard) {
      setGradeFilter('all');
      setUnitFilter('all');
      setQuery('');
      const el = document.querySelector(`[data-what-if-card-id="${initialCardId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [initialCardId]);

  const chapterTabs = useMemo(() => getChapterTabsForGrade(gradeFilter), [gradeFilter]);

  const filteredCards = useMemo(() => {
    const trimmed = normalizeSearch(query.trim());
    return SORTED_WHAT_IF_CARDS.filter((card) => {
      if (gradeFilter !== 'all' && String(card.classLevel) !== gradeFilter) {
        return false;
      }
      if (unitFilter !== 'all' && !UNIT_MATCHERS[unitFilter](card)) {
        return false;
      }
      if (!trimmed) return true;
      const tokens = trimmed.split(/\s+/).filter(Boolean);
      const haystack = normalizeSearch(
        [
          card.title,
          card.chapterTitle,
          `class ${card.classLevel}`,
          `ch ${card.chapterNumber}`,
          card.chapterLabel || '',
          ...card.keywords,
          ...card.cases.flatMap((c) => [
            c.buttonLabel,
            c.question,
            c.verdict,
            c.boardExplanation,
            c.examinerTrap,
            ...c.impacts.map((imp) => `${imp.label} ${imp.detail}`),
          ]),
        ].join(' '),
      );
      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [gradeFilter, unitFilter, query]);

  const handleGradeChange = (nextGrade: GradeFilter) => {
    setGradeFilter(nextGrade);
    setUnitFilter('all');
  };

  const handleSelectCase = (cardId: string, caseId: string) => {
    setSelectedCaseByCard((prev) => ({ ...prev, [cardId]: caseId }));
    trackEvent('what_if_select_case', { card_id: cardId, case_id: caseId });
  };

  const handleTogglePredictFirst = () => {
    setPredictFirst((prev) => {
      const next = !prev;
      setRevealedKeys(new Set());
      trackEvent('what_if_predict_toggle', { enabled: next });
      return next;
    });
  };

  const toggleRevealKey = (key: string) => {
    setRevealedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const allVisibleRevealed =
    filteredCards.length > 0 &&
    filteredCards.every((card) => {
      const active = getActiveCase(card, selectedCaseByCard);
      return revealedKeys.has(getRevealKey(card.id, active.caseId));
    });

  const handleToggleRevealAll = () => {
    if (allVisibleRevealed) {
      setRevealedKeys(new Set());
    } else {
      setRevealedKeys(
        new Set(
          filteredCards.map((card) =>
            getRevealKey(card.id, getActiveCase(card, selectedCaseByCard).caseId),
          ),
        ),
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10 space-y-8">
        {/* Editorial Museum Header */}
        <header className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              id="what-if-back-explore-btn"
              onClick={onNavigateExplore}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
            >
              <span aria-hidden="true">←</span>
              <span>Explore Hub</span>
            </button>

            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-500 dark:text-violet-400">
              CBSE CONCEPTUAL TWIST STUDIO • CLASS X &amp; XII
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-slate-900 dark:text-white">
                &ldquo;What Happens If...&rdquo; Studio
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {TOTAL_CARDS} conceptual studios ({TOTAL_TWISTS} CBSE Classes X &amp; XII perturbation twists) with live schematics, impact quantity badges, board scoring answers, and Predict-First self-testing.
              </p>
            </div>

            {/* Predict First Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                id="what-if-predict-toggle-btn"
                aria-pressed={predictFirst}
                onClick={handleTogglePredictFirst}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  predictFirst
                    ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700 shadow-xs'
                    : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    predictFirst ? 'bg-amber-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
                <span>Predict First: {predictFirst ? 'ON' : 'OFF'}</span>
              </button>

              {predictFirst && (
                <button
                  type="button"
                  id="what-if-reveal-all-btn"
                  onClick={handleToggleRevealAll}
                  className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  {allVisibleRevealed ? 'Hide All Outcomes' : 'Reveal All'}
                </button>
              )}
            </div>
          </div>

          {/* Grade Filter Pills + Chapter Filter Tabs + Live Search */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter What-If studios by CBSE class"
                className="flex flex-wrap items-center gap-2"
              >
                {GRADE_TABS.map((tab) => {
                  const active = gradeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-what-if-grade-filter={tab.id}
                      onClick={() => handleGradeChange(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 border-cyan-600 dark:border-cyan-400 shadow-xs'
                          : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-80">
                <svg
                  className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
                <input
                  id="what-if-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search lens, YDSE, Bohr, diode, myopia, fuse..."
                  aria-label="Search Conceptual Twist Studio"
                  className="w-full pl-10 pr-9 py-2 rounded-xl text-sm bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-400 transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    id="what-if-clear-search"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Filter What-If studios by unit"
              className="flex flex-wrap items-center gap-1.5"
            >
              {chapterTabs.map((tab) => {
                const active = unitFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-what-if-filter={tab.id}
                    onClick={() => setUnitFilter(tab.id)}
                    className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-200 border-violet-300 dark:border-violet-700'
                        : 'bg-white/80 dark:bg-[#111827]/80 text-slate-600 dark:text-slate-400 border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Interactive Studio Grid */}
        {filteredCards.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-6 py-14 text-center">
            <h2 className="font-editorial text-2xl text-slate-900 dark:text-white">
              No matching twists found
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Try searching a keyword like dielectric, lens, YDSE, Bohr, diode, myopia, or fuse.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setGradeFilter('all');
                setUnitFilter('all');
              }}
              className="mt-5 inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-[#FAFAFA] dark:bg-[#090D16] text-slate-800 dark:text-slate-100 hover:border-slate-300 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div id="what-if-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCards.map((card) => {
              const activeCase = getActiveCase(card, selectedCaseByCard);
              const revealKey = getRevealKey(card.id, activeCase.caseId);
              const isHiddenForPredict = predictFirst && !revealedKeys.has(revealKey);
              const romanClass = CLASS_NUM_TO_CURRICULUM[card.classLevel];
              const badgeText = card.chapterLabel
                ? `Class ${romanClass} • ${card.chapterLabel}`
                : `Class ${romanClass} • Ch ${card.chapterNumber}`;

              return (
                <article
                  key={card.id}
                  data-what-if-card-id={card.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md hover:shadow-slate-900/5 dark:hover:shadow-black/30"
                >
                  <div className="p-5 sm:p-6 space-y-4">
                    {/* Top Metadata Pill Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAFAFA] dark:bg-[#090D16] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                          {badgeText}
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 border border-violet-200/80 dark:border-violet-800/70">
                          {card.cases.length} Twists
                        </span>
                      </div>

                      <h2 className="font-editorial text-lg sm:text-xl font-medium text-slate-900 dark:text-white">
                        {card.title}
                      </h2>
                    </div>

                    {/* Single Hairline Vector Schematic Canvas */}
                    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B111E] overflow-hidden">
                      <WhatIfSvg caseId={activeCase.caseId} title={activeCase.buttonLabel} />
                    </div>

                    {/* Segmented Twist Switcher Pills */}
                    <div
                      role="group"
                      aria-label={`Select twist scenario for ${card.title}`}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#090D16] p-1 flex flex-wrap gap-1"
                    >
                      {card.cases.map((c) => {
                        const isActive = c.caseId === activeCase.caseId;
                        return (
                          <button
                            key={c.caseId}
                            type="button"
                            data-what-if-case-btn={c.caseId}
                            aria-pressed={isActive}
                            onClick={() => handleSelectCase(card.id, c.caseId)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                              isActive
                                ? 'bg-violet-600 dark:bg-violet-500 text-white dark:text-slate-950 font-semibold shadow-2xs'
                                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <MathText text={c.buttonLabel} />
                          </button>
                        );
                      })}
                    </div>

                    {/* CBSE Question Prompt */}
                    <div className="px-3.5 py-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#090D16]">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400 mb-1">
                        CBSE Conceptual Prompt
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                        <MathText text={activeCase.question} />
                      </p>
                    </div>

                    {/* Verdict, Impacts, Explanation & Examiner Trap OR Predict-First Mask */}
                    {isHiddenForPredict ? (
                      <div
                        data-what-if-masked="true"
                        className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-[#FAFAFA] dark:bg-[#090D16] p-5 text-center space-y-2.5"
                      >
                        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                          Predict which quantities rise (↑), fall (↓), stay unchanged (=), or drop to zero first.
                        </p>
                        <button
                          type="button"
                          data-reveal-what-if={card.id}
                          onClick={() => toggleRevealKey(revealKey)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          Reveal Outcome
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3" data-what-if-outcome="revealed">
                        {/* Verdict Headline */}
                        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
                          <span className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white">
                            <MathText text={activeCase.verdict} />
                          </span>
                        </div>

                        {/* Scannable Quantity Impact Chips */}
                        <div className="flex flex-wrap gap-1.5">
                          {activeCase.impacts.map((imp, idx) => {
                            const cfg = IMPACT_STYLE[imp.change];
                            return (
                              <span
                                key={`${activeCase.caseId}-imp-${idx}`}
                                data-impact-chip={imp.change}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border ${cfg.classes}`}
                              >
                                <span className="font-bold">{cfg.symbol}</span>
                                <span className="font-semibold">
                                  <MathText text={imp.label} />:
                                </span>
                                <span>
                                  <MathText text={imp.detail} />
                                </span>
                              </span>
                            );
                          })}
                        </div>

                        {/* 2-3 Line CBSE Board Answer */}
                        <div className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                          <span className="font-bold text-slate-900 dark:text-white mr-1.5">
                            Board Answer:
                          </span>
                          <MathText text={activeCase.boardExplanation} />
                        </div>

                        {/* Examiner Trap Callout */}
                        <div className="rounded-xl border border-amber-200/90 dark:border-amber-800/60 bg-amber-50/75 dark:bg-amber-950/30 px-3 py-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                          <span className="font-bold text-amber-800 dark:text-amber-300 mr-1.5">
                            Examiner&apos;s Trap:
                          </span>
                          <MathText text={activeCase.examinerTrap} />
                        </div>

                        {predictFirst && (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => toggleRevealKey(revealKey)}
                              className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                            >
                              Hide Outcome
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 sm:px-6 py-3 border-t border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA]/80 dark:bg-[#090D16]/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {card.chapterTitle}
                    </span>
                    <button
                      type="button"
                      data-what-if-revise-btn={card.id}
                      onClick={() =>
                        onNavigateStudy(
                          CLASS_NUM_TO_CURRICULUM[card.classLevel],
                          card.chapterNumber,
                          'derivations',
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Revise {card.chapterLabel || `Ch ${card.chapterNumber}`} Notes</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
