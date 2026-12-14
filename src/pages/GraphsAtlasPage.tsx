import React, { useEffect, useMemo, useState } from 'react';
import { GraphPlateSvg } from '../components/GraphPlateSvg';
import {
  GraphCaseVariant,
  PHYSICS_GRAPHS_ATLAS,
  PhysicsGraphPlate,
  PolarityOption,
} from '../data/graphsAtlasData';
import type { CurriculumClass } from '../components/ExploreHub';
import { renderMathInText } from '../App';
import { trackEvent } from '../utils/analytics';

interface GraphsAtlasPageProps {
  initialPlateId?: string | null;
  onNavigateExplore: () => void;
  onNavigateStudy: (
    classLevel: CurriculumClass,
    chapterNum?: number,
    category?: string,
    entryId?: string,
  ) => void;
}

type GradeFilter = 'all' | '12' | '11' | '10';

const CLASS_NUM_TO_CURRICULUM: Record<12 | 11 | 10, CurriculumClass> = {
  12: 'XII',
  11: 'XI',
  10: 'X',
};

const ATLAS_ORDER_INDEX = new Map<string, number>(
  PHYSICS_GRAPHS_ATLAS.map((plate, index) => [plate.id, index]),
);

const SORTED_PHYSICS_GRAPHS_ATLAS: PhysicsGraphPlate[] = [...PHYSICS_GRAPHS_ATLAS].sort(
  (a, b) => {
    if (a.classLevel !== b.classLevel) return b.classLevel - a.classLevel;
    if (a.chapterNumber !== b.chapterNumber) return a.chapterNumber - b.chapterNumber;
    return (ATLAS_ORDER_INDEX.get(a.id) ?? 0) - (ATLAS_ORDER_INDEX.get(b.id) ?? 0);
  },
);

const TOTAL_PLATES = SORTED_PHYSICS_GRAPHS_ATLAS.length;
const TOTAL_VIEWS = SORTED_PHYSICS_GRAPHS_ATLAS.reduce(
  (sum, p) => sum + (p.cases ? p.cases.length : 1),
  0,
);
const COUNT_12 = SORTED_PHYSICS_GRAPHS_ATLAS.filter((p) => p.classLevel === 12).length;
const COUNT_11 = SORTED_PHYSICS_GRAPHS_ATLAS.filter((p) => p.classLevel === 11).length;
const COUNT_10 = SORTED_PHYSICS_GRAPHS_ATLAS.filter((p) => p.classLevel === 10).length;

const FILTER_OPTIONS: Array<{ id: GradeFilter; label: string; count: number }> = [
  { id: 'all', label: `All (${TOTAL_PLATES})`, count: TOTAL_PLATES },
  { id: '12', label: `Class XII (${COUNT_12})`, count: COUNT_12 },
  { id: '11', label: `Class XI (${COUNT_11})`, count: COUNT_11 },
  { id: '10', label: `Class X (${COUNT_10})`, count: COUNT_10 },
];

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
};

const normalizeAtlasSearch = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[₀-₉⁰¹²³⁴-⁹]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/[${}\\_^]/g, '');

const toPlainAria = (value: string): string =>
  value
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/[$^{}]/g, '')
    .trim();

const renderRichAtlasHtml = (text: string, forceFullMath = false): string => {
  const html = renderMathInText(text, forceFullMath);
  return html.replace(/\*\*([\s\S]+?)\*\*/g, '<strong class="font-bold">$1</strong>');
};

const MathText: React.FC<{ text: string; className?: string; forceFullMath?: boolean }> = ({
  text,
  className = '',
  forceFullMath = false,
}) => (
  <span
    className={className}
    dangerouslySetInnerHTML={{ __html: renderRichAtlasHtml(text, forceFullMath) }}
  />
);

const getActiveCase = (
  plate: PhysicsGraphPlate,
  selectedCaseByPlate: Record<string, string>,
): GraphCaseVariant | null => {
  if (!plate.cases || plate.cases.length === 0) return null;
  const chosenId = selectedCaseByPlate[plate.id];
  return plate.cases.find((c) => c.id === chosenId) ?? plate.cases[0];
};

const getRevealKey = (plateId: string, activeCase: GraphCaseVariant | null): string =>
  `${plateId}::${activeCase?.id ?? 'default'}`;

interface PlateCaseControlsProps {
  plate: PhysicsGraphPlate;
  activeCase: GraphCaseVariant | null;
  polarity: PolarityOption;
  onSelectCase: (plateId: string, caseId: string) => void;
  onSelectPolarity: (plateId: string, polarity: PolarityOption) => void;
}

const PlateCaseControls: React.FC<PlateCaseControlsProps> = ({
  plate,
  activeCase,
  polarity,
  onSelectCase,
  onSelectPolarity,
}) => {
  const hasCases = Boolean(plate.cases && plate.cases.length > 1);
  const hasSignToggle = Boolean(plate.signToggle?.enabled);
  if (!hasCases && !hasSignToggle) return null;

  return (
    <div className="space-y-2">
      {hasCases && plate.cases && (
        <div
          role="group"
          aria-label={`Select graph variation for ${toPlainAria(plate.title)}`}
          className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#090D16] p-1 flex flex-wrap gap-1"
        >
          {plate.cases.map((c) => {
            const isActive = activeCase?.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                data-case-btn={c.id}
                aria-pressed={isActive}
                onClick={() => onSelectCase(plate.id, c.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-semibold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-800/60'
                }`}
              >
                <MathText text={c.label} />
              </button>
            );
          })}
        </div>
      )}

      {hasSignToggle && plate.signToggle && (
        <div
          role="group"
          aria-label={`Select charge polarity for ${toPlainAria(plate.title)}`}
          className="flex flex-wrap items-center gap-1.5"
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-0.5">
            Polarity:
          </span>
          {(
            [
              {
                id: 'both' as PolarityOption,
                label: plate.signToggle.bothLabel || 'Both (±)',
              },
              {
                id: 'positive' as PolarityOption,
                label: plate.signToggle.positiveLabel || 'Positive (+)',
              },
              {
                id: 'negative' as PolarityOption,
                label: plate.signToggle.negativeLabel || 'Negative (−)',
              },
            ] as const
          ).map((opt) => {
            const active = polarity === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                data-polarity-btn={`${plate.id}::${opt.id}`}
                aria-pressed={active}
                onClick={() => onSelectPolarity(plate.id, opt.id)}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200 border-indigo-300 dark:border-indigo-700 font-semibold'
                    : 'bg-white dark:bg-[#090D16] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const GraphsAtlasPage: React.FC<GraphsAtlasPageProps> = ({
  initialPlateId = null,
  onNavigateExplore,
  onNavigateStudy,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [query, setQuery] = useState('');
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [selectedCaseByPlate, setSelectedCaseByPlate] = useState<Record<string, string>>({});
  const [polarityByPlate, setPolarityByPlate] = useState<Record<string, PolarityOption>>({});
  const [zoomedPlateId, setZoomedPlateId] = useState<string | null>(initialPlateId || null);

  useEffect(() => {
    if (initialPlateId) {
      const exists = PHYSICS_GRAPHS_ATLAS.some((p) => p.id === initialPlateId);
      if (exists) {
        setGradeFilter('all');
        setQuery('');
        setZoomedPlateId(initialPlateId);
      }
    }
  }, [initialPlateId]);

  const filteredPlates = useMemo(() => {
    const trimmed = normalizeAtlasSearch(query.trim());
    return SORTED_PHYSICS_GRAPHS_ATLAS.filter((plate) => {
      if (gradeFilter !== 'all' && String(plate.classLevel) !== gradeFilter) {
        return false;
      }
      if (!trimmed) return true;
      const tokens = trimmed.split(/\s+/).filter(Boolean);
      const caseStrings = plate.cases
        ? plate.cases.flatMap((c) => [
            c.label,
            c.axesLabel,
            c.governingFormula,
            c.slope,
            c.area,
            c.keyFeature,
            c.examinerTrap,
            ...(c.keywords || []),
          ])
        : [];
      const haystack = normalizeAtlasSearch(
        [
          plate.title,
          plate.axesLabel,
          plate.chapterTitle,
          `class ${plate.classLevel}`,
          `ch ${plate.chapterNumber}`,
          plate.chapterLabel || '',
          plate.governingFormula,
          plate.slope,
          plate.area,
          plate.keyFeature,
          plate.examinerTrap,
          ...plate.keywords,
          ...caseStrings,
        ].join(' '),
      );
      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [gradeFilter, query]);

  const zoomedIndex = useMemo(() => {
    if (!zoomedPlateId) return -1;
    return filteredPlates.findIndex((p) => p.id === zoomedPlateId);
  }, [zoomedPlateId, filteredPlates]);

  const activeZoomList = zoomedIndex !== -1 ? filteredPlates : SORTED_PHYSICS_GRAPHS_ATLAS;
  const resolvedZoomIdx =
    zoomedPlateId !== null
      ? activeZoomList.findIndex((p) => p.id === zoomedPlateId)
      : -1;
  const zoomedPlate: PhysicsGraphPlate | null =
    resolvedZoomIdx >= 0 ? activeZoomList[resolvedZoomIdx] : null;

  useEffect(() => {
    if (!zoomedPlate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setZoomedPlateId(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx =
          (resolvedZoomIdx - 1 + activeZoomList.length) % activeZoomList.length;
        const target = activeZoomList[prevIdx];
        if (target) {
          setZoomedPlateId(target.id);
          trackEvent('graphs_atlas_zoom_plate', { plate_id: target.id });
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (resolvedZoomIdx + 1) % activeZoomList.length;
        const target = activeZoomList[nextIdx];
        if (target) {
          setZoomedPlateId(target.id);
          trackEvent('graphs_atlas_zoom_plate', { plate_id: target.id });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomedPlate, resolvedZoomIdx, activeZoomList]);

  const handleFilterChange = (level: GradeFilter) => {
    setGradeFilter(level);
    trackEvent('graphs_atlas_filter', { class_level: level });
  };

  const handleSelectCase = (plateId: string, caseId: string) => {
    setSelectedCaseByPlate((prev) => ({ ...prev, [plateId]: caseId }));
    trackEvent('graphs_atlas_case_switch', { plate_id: plateId, case_id: caseId });
  };

  const handleSelectPolarity = (plateId: string, polarity: PolarityOption) => {
    setPolarityByPlate((prev) => ({ ...prev, [plateId]: polarity }));
  };

  const handleToggleSelfTest = () => {
    setSelfTestMode((prev) => {
      const next = !prev;
      setRevealedIds(new Set());
      trackEvent('graphs_atlas_self_test_toggle', { enabled: next });
      return next;
    });
  };

  const toggleRevealCard = (revealKey: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(revealKey)) next.delete(revealKey);
      else next.add(revealKey);
      return next;
    });
  };

  const allFilteredRevealed =
    filteredPlates.length > 0 &&
    filteredPlates.every((p) => revealedIds.has(getRevealKey(p.id, getActiveCase(p, selectedCaseByPlate))));

  const handleToggleRevealAll = () => {
    if (allFilteredRevealed) {
      setRevealedIds(new Set());
    } else {
      setRevealedIds(
        new Set(filteredPlates.map((p) => getRevealKey(p.id, getActiveCase(p, selectedCaseByPlate)))),
      );
    }
  };

  const openZoomModal = (plate: PhysicsGraphPlate) => {
    setZoomedPlateId(plate.id);
    trackEvent('graphs_atlas_zoom_plate', { plate_id: plate.id });
  };

  const navigateToPlateChapter = (plate: PhysicsGraphPlate) => {
    setZoomedPlateId(null);
    onNavigateStudy(CLASS_NUM_TO_CURRICULUM[plate.classLevel], plate.chapterNumber, 'derivations');
  };

  const zoomedActiveCase = zoomedPlate ? getActiveCase(zoomedPlate, selectedCaseByPlate) : null;
  const zoomedPolarity: PolarityOption = zoomedPlate ? polarityByPlate[zoomedPlate.id] || 'both' : 'both';
  const zoomedView = zoomedPlate
    ? {
        axesLabel: zoomedActiveCase?.axesLabel ?? zoomedPlate.axesLabel,
        governingFormula: zoomedActiveCase?.governingFormula ?? zoomedPlate.governingFormula,
        slope: zoomedActiveCase?.slope ?? zoomedPlate.slope,
        area: zoomedActiveCase?.area ?? zoomedPlate.area,
        keyFeature: zoomedActiveCase?.keyFeature ?? zoomedPlate.keyFeature,
        examinerTrap: zoomedActiveCase?.examinerTrap ?? zoomedPlate.examinerTrap,
      }
    : null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10 space-y-8">
        {/* Editorial Hero Header */}
        <header className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              id="graphs-atlas-back-explore-btn"
              onClick={onNavigateExplore}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
            >
              <span aria-hidden="true">←</span>
              <span>Explore Hub</span>
            </button>

            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-500 dark:text-cyan-400">
              CBSE RATIONALISED VISUAL REFERENCE • X, XI &amp; XII
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-slate-900 dark:text-white">
                Physics Graphs Atlas
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {TOTAL_PLATES} interactive studio plates ({TOTAL_VIEWS} CBSE syllabus-locked graphs) curated with governing equations, slope and area meanings, multi-case axis switchers, and examiner traps.
              </p>
            </div>

            {/* Self-Test Mode Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                id="graphs-atlas-self-test-btn"
                aria-pressed={selfTestMode}
                onClick={handleToggleSelfTest}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selfTestMode
                    ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700 shadow-xs'
                    : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    selfTestMode ? 'bg-amber-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
                <span>Self-Test Mode: {selfTestMode ? 'ON' : 'OFF'}</span>
              </button>

              {selfTestMode && (
                <button
                  type="button"
                  id="graphs-atlas-reveal-all-btn"
                  onClick={handleToggleRevealAll}
                  className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  {allFilteredRevealed ? 'Hide All Insights' : 'Reveal All'}
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills + Live Search Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div
              role="tablist"
              aria-label="Filter graphs by CBSE class"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = gradeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-atlas-filter={opt.id}
                    onClick={() => handleFilterChange(opt.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 border-cyan-600 dark:border-cyan-400 shadow-xs'
                        : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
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
                id="graphs-atlas-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Coulomb, V₀, LCR, Wien, Ohm..."
                aria-label="Search Physics Graphs Atlas"
                className="w-full pl-10 pr-9 py-2 rounded-xl text-sm bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-400 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  id="graphs-atlas-clear-search"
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
        </header>

        {/* Exhibit Grid */}
        {filteredPlates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-6 py-14 text-center">
            <h2 className="font-editorial text-2xl text-slate-900 dark:text-white">
              No matching graphs found
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Try searching by curve name (e.g. Coulomb, resonance, photoelectric, Ohm) or switch back to All ({TOTAL_PLATES}).
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setGradeFilter('all');
              }}
              className="mt-5 inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-[#FAFAFA] dark:bg-[#090D16] text-slate-800 dark:text-slate-100 hover:border-slate-300 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            id="graphs-atlas-grid"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filteredPlates.map((plate) => {
              const activeCase = getActiveCase(plate, selectedCaseByPlate);
              const polarity: PolarityOption = polarityByPlate[plate.id] || 'both';
              const revealKey = getRevealKey(plate.id, activeCase);
              const isHiddenForQuiz = selfTestMode && !revealedIds.has(revealKey);
              const romanClass = CLASS_NUM_TO_CURRICULUM[plate.classLevel];
              const badgeText = plate.chapterLabel
                ? `Class ${romanClass} • ${plate.chapterLabel}`
                : `Class ${romanClass} • Ch ${plate.chapterNumber}`;

              const view = {
                axesLabel: activeCase?.axesLabel ?? plate.axesLabel,
                governingFormula: activeCase?.governingFormula ?? plate.governingFormula,
                slope: activeCase?.slope ?? plate.slope,
                area: activeCase?.area ?? plate.area,
                keyFeature: activeCase?.keyFeature ?? plate.keyFeature,
                examinerTrap: activeCase?.examinerTrap ?? plate.examinerTrap,
              };
              const plainTitle = toPlainAria(plate.title);

              return (
                <article
                  key={plate.id}
                  data-graph-plate-id={plate.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md hover:shadow-slate-900/5 dark:hover:shadow-black/30"
                >
                  <div className="p-5 space-y-4">
                    {/* Top Pill Bar */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAFAFA] dark:bg-[#090D16] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                          {badgeText}
                        </span>
                        {plate.cases && plate.cases.length > 1 && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 border border-cyan-200/80 dark:border-cyan-800/70">
                            {plate.cases.length} Cases
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        data-atlas-zoom-btn={plate.id}
                        onClick={() => openZoomModal(plate)}
                        aria-label={`Zoom graph: ${plainTitle}`}
                        title="Zoom graph plate"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#090D16] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer shrink-0"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                        <span>Zoom</span>
                      </button>
                    </div>

                    {/* Full-Bleed Single Hairline Vector Canvas */}
                    <button
                      type="button"
                      onClick={() => openZoomModal(plate)}
                      aria-label={`Inspect ${plainTitle}`}
                      className="block w-full rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B111E] hover:border-cyan-500/60 dark:hover:border-cyan-400/60 transition-colors cursor-zoom-in text-left overflow-hidden"
                    >
                      <GraphPlateSvg
                        plateId={plate.id}
                        caseId={activeCase?.id}
                        polarity={polarity}
                        title={plainTitle}
                        variant="card"
                      />
                    </button>

                    {/* Multi-Case & Polarity Controls */}
                    <PlateCaseControls
                      plate={plate}
                      activeCase={activeCase}
                      polarity={polarity}
                      onSelectCase={handleSelectCase}
                      onSelectPolarity={handleSelectPolarity}
                    />

                    {/* Title + Governing Equation */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-editorial text-xl font-medium leading-snug text-slate-900 dark:text-white">
                          <MathText text={plate.title} />
                        </h2>
                        <span
                          data-plate-axes-badge={plate.id}
                          className="shrink-0 text-xs font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                        >
                          <MathText text={view.axesLabel} />
                        </span>
                      </div>

                      <div className="px-3 py-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#090D16] text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 overflow-x-auto no-scrollbar">
                        <MathText text={view.governingFormula} />
                      </div>
                    </div>

                    {/* Insights OR Self-Test Mask */}
                    {isHiddenForQuiz ? (
                      <div
                        data-self-test-masked="true"
                        className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-[#FAFAFA] dark:bg-[#090D16] p-4 text-center space-y-2.5"
                      >
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                          Recall Slope, Area, Intercept &amp; Examiner&apos;s Trap from this graph first.
                        </p>
                        <button
                          type="button"
                          data-reveal-plate={plate.id}
                          onClick={() => toggleRevealCard(revealKey)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          Reveal Insights
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <dl className="rounded-xl border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-200/80 dark:divide-slate-800 text-xs">
                          <div className="px-3 py-2 flex items-start justify-between gap-3">
                            <dt className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 pt-0.5 shrink-0">
                              Slope
                            </dt>
                            <dd className="min-w-0 break-words text-right text-slate-800 dark:text-slate-200 leading-snug">
                              <MathText text={view.slope} />
                            </dd>
                          </div>
                          <div className="px-3 py-2 flex items-start justify-between gap-3">
                            <dt className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 pt-0.5 shrink-0">
                              Area
                            </dt>
                            <dd className="min-w-0 break-words text-right text-slate-800 dark:text-slate-200 leading-snug">
                              <MathText text={view.area} />
                            </dd>
                          </div>
                          <div className="px-3 py-2 flex items-start justify-between gap-3">
                            <dt className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 pt-0.5 shrink-0">
                              Key Feature
                            </dt>
                            <dd className="min-w-0 break-words text-right text-slate-800 dark:text-slate-200 leading-snug">
                              <MathText text={view.keyFeature} />
                            </dd>
                          </div>
                        </dl>

                        <div className="rounded-xl border border-amber-200/90 dark:border-amber-800/60 bg-amber-50/75 dark:bg-amber-950/30 px-3 py-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                          <span className="font-bold text-amber-800 dark:text-amber-300 mr-1.5">
                            Examiner&apos;s Trap:
                          </span>
                          <MathText text={view.examinerTrap} />
                        </div>

                        {selfTestMode && (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => toggleRevealCard(revealKey)}
                              className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                            >
                              Hide Insights
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-3 border-t border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA]/80 dark:bg-[#090D16]/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {plate.chapterTitle}
                    </span>
                    <button
                      type="button"
                      data-atlas-revise-btn={plate.id}
                      onClick={() => navigateToPlateChapter(plate)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-900 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Revise {plate.chapterLabel || `Ch ${plate.chapterNumber}`} Notes</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Museum Lightbox / Smartboard Zoom Modal */}
      {zoomedPlate && zoomedView && (
        <div
          id="graphs-atlas-zoom-modal"
          className="fixed inset-0 z-50 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="graphs-atlas-zoom-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedPlateId(null);
          }}
        >
          <div className="relative w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] shadow-2xl overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-cyan-400">
                  Class {CLASS_NUM_TO_CURRICULUM[zoomedPlate.classLevel]} • {zoomedPlate.chapterLabel || `Ch ${zoomedPlate.chapterNumber}`} • {zoomedPlate.chapterTitle}
                </p>
                <h2
                  id="graphs-atlas-zoom-title"
                  className="font-editorial text-xl sm:text-2xl font-medium text-slate-900 dark:text-white mt-0.5 truncate"
                >
                  <MathText text={zoomedPlate.title} />
                </h2>
              </div>

              <button
                type="button"
                id="graphs-atlas-zoom-close"
                onClick={() => setZoomedPlateId(null)}
                aria-label="Close Zoom View"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B111E] overflow-hidden">
                  <GraphPlateSvg
                    plateId={zoomedPlate.id}
                    caseId={zoomedActiveCase?.id}
                    polarity={zoomedPolarity}
                    title={toPlainAria(zoomedPlate.title)}
                    variant="zoom"
                  />
                </div>

                <PlateCaseControls
                  plate={zoomedPlate}
                  activeCase={zoomedActiveCase}
                  polarity={zoomedPolarity}
                  onSelectCase={handleSelectCase}
                  onSelectPolarity={handleSelectPolarity}
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] text-sm text-slate-900 dark:text-slate-100">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Governing Equation
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                      <MathText text={zoomedView.axesLabel} />
                    </span>
                  </div>
                  <MathText text={zoomedView.governingFormula} />
                </div>

                <dl className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
                  <div className="px-3.5 py-2.5 space-y-0.5">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Slope
                    </dt>
                    <dd className="text-slate-800 dark:text-slate-200">
                      <MathText text={zoomedView.slope} />
                    </dd>
                  </div>
                  <div className="px-3.5 py-2.5 space-y-0.5">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Area Under Curve
                    </dt>
                    <dd className="text-slate-800 dark:text-slate-200">
                      <MathText text={zoomedView.area} />
                    </dd>
                  </div>
                  <div className="px-3.5 py-2.5 space-y-0.5">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Point / Intercept
                    </dt>
                    <dd className="text-slate-800 dark:text-slate-200">
                      <MathText text={zoomedView.keyFeature} />
                    </dd>
                  </div>
                </dl>

                <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/35 px-3.5 py-3 text-xs sm:text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                  <span className="font-bold text-amber-800 dark:text-amber-300 mr-1.5">
                    Examiner&apos;s Trap:
                  </span>
                  <MathText text={zoomedView.examinerTrap} />
                </div>
              </div>
            </div>

            {/* Modal Footer Stepping Controls */}
            <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="graphs-atlas-zoom-prev"
                  onClick={() => {
                    const prevIdx =
                      (resolvedZoomIdx - 1 + activeZoomList.length) % activeZoomList.length;
                    const target = activeZoomList[prevIdx];
                    if (target) {
                      setZoomedPlateId(target.id);
                      trackEvent('graphs_atlas_zoom_plate', { plate_id: target.id });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#090D16] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">←</span>
                  <span>Previous</span>
                </button>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums px-1">
                  {resolvedZoomIdx + 1} / {activeZoomList.length}
                </span>
                <button
                  type="button"
                  id="graphs-atlas-zoom-next"
                  onClick={() => {
                    const nextIdx = (resolvedZoomIdx + 1) % activeZoomList.length;
                    const target = activeZoomList[nextIdx];
                    if (target) {
                      setZoomedPlateId(target.id);
                      trackEvent('graphs_atlas_zoom_plate', { plate_id: target.id });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#090D16] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              <button
                type="button"
                id="graphs-atlas-zoom-revise"
                onClick={() => navigateToPlateChapter(zoomedPlate)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                <span>Revise {zoomedPlate.chapterLabel || `Ch ${zoomedPlate.chapterNumber}`} Notes</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
