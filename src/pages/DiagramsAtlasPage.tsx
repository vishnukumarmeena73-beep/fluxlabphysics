import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DIAGRAMS_ATLAS_PLATES,
  DiagramPlate,
  DiagramVariant,
  DrawingStep,
} from '../data/diagramsAtlasData';
import { DiagramPlateSvg } from '../components/DiagramPlateSvg';
import type { CurriculumClass } from '../components/ExploreHub';
import { renderMathInText } from '../App';
import { trackEvent } from '../utils/analytics';

interface DiagramsAtlasPageProps {
  initialPlateId?: string | null;
  onNavigateExplore: () => void;
  onNavigateStudy: (
    classLevel: CurriculumClass,
    chapterNum?: number,
    category?: string,
    entryId?: string,
  ) => void;
}

type GradeFilter = 'all' | '12' | '10';
type ChapterGroupFilter =
  | 'all'
  | 'ch2-3'
  | 'ch4-7'
  | 'ch9'
  | 'ch14'
  | 'x-9'
  | 'x-10'
  | 'x-12';

const CLASS_NUM_TO_CURRICULUM: Record<12 | 10, CurriculumClass> = {
  12: 'XII',
  10: 'X',
};

const PLATE_ORDER_INDEX = new Map<string, number>(
  DIAGRAMS_ATLAS_PLATES.map((p, idx) => [p.id, idx]),
);

const SORTED_DIAGRAM_PLATES: DiagramPlate[] = [...DIAGRAMS_ATLAS_PLATES].sort((a, b) => {
  if (a.classLevel !== b.classLevel) return b.classLevel - a.classLevel;
  if (a.chapterNumber !== b.chapterNumber) return a.chapterNumber - b.chapterNumber;
  return (PLATE_ORDER_INDEX.get(a.id) ?? 0) - (PLATE_ORDER_INDEX.get(b.id) ?? 0);
});

const TOTAL_PLATES = SORTED_DIAGRAM_PLATES.length;
const TOTAL_VARIANTS = SORTED_DIAGRAM_PLATES.reduce((sum, p) => sum + p.variants.length, 0);
const COUNT_12 = SORTED_DIAGRAM_PLATES.filter((p) => p.classLevel === 12).length;
const COUNT_10 = SORTED_DIAGRAM_PLATES.filter((p) => p.classLevel === 10).length;

const GRADE_TABS: Array<{ id: GradeFilter; label: string }> = [
  { id: 'all', label: `All (${TOTAL_PLATES})` },
  { id: '12', label: `Class XII (${COUNT_12})` },
  { id: '10', label: `Class X (${COUNT_10})` },
];

const GROUP_MATCHERS: Record<Exclude<ChapterGroupFilter, 'all'>, (p: DiagramPlate) => boolean> = {
  'ch2-3': (p) => p.classLevel === 12 && (p.chapterNumber === 2 || p.chapterNumber === 3),
  'ch4-7': (p) => p.classLevel === 12 && p.chapterNumber >= 4 && p.chapterNumber <= 7,
  ch9: (p) => p.classLevel === 12 && p.chapterNumber === 9,
  ch14: (p) => p.classLevel === 12 && p.chapterNumber === 14,
  'x-9': (p) => p.classLevel === 10 && p.chapterNumber === 1,
  'x-10': (p) => p.classLevel === 10 && p.chapterNumber === 2,
  'x-12': (p) => p.classLevel === 10 && p.chapterNumber === 4,
};

function getChapterTabsForGrade(grade: GradeFilter): Array<{ id: ChapterGroupFilter; label: string }> {
  const pool =
    grade === 'all'
      ? SORTED_DIAGRAM_PLATES
      : SORTED_DIAGRAM_PLATES.filter((p) => String(p.classLevel) === grade);
  const countOf = (id: Exclude<ChapterGroupFilter, 'all'>) =>
    pool.filter(GROUP_MATCHERS[id]).length;

  if (grade === '10') {
    return [
      { id: 'all', label: `All Class X (${pool.length})` },
      { id: 'x-9', label: `Ch 9 Light (${countOf('x-9')})` },
      { id: 'x-10', label: `Ch 10 Human Eye (${countOf('x-10')})` },
      { id: 'x-12', label: `Ch 12 Magnetism (${countOf('x-12')})` },
    ];
  }

  if (grade === '12') {
    return [
      { id: 'all', label: `All Class XII (${pool.length})` },
      { id: 'ch2-3', label: `Ch 2–3 (${countOf('ch2-3')})` },
      { id: 'ch4-7', label: `Ch 4–7 (${countOf('ch4-7')})` },
      { id: 'ch9', label: `Ch 9 Optics (${countOf('ch9')})` },
      { id: 'ch14', label: `Ch 14 Electronics (${countOf('ch14')})` },
    ];
  }

  return [
    { id: 'all', label: `All Chapters (${pool.length})` },
    { id: 'ch2-3', label: `XII Ch 2–3 (${countOf('ch2-3')})` },
    { id: 'ch4-7', label: `XII Ch 4–7 (${countOf('ch4-7')})` },
    { id: 'ch9', label: `XII Ch 9 Optics (${countOf('ch9')})` },
    { id: 'ch14', label: `XII Ch 14 Semi (${countOf('ch14')})` },
    { id: 'x-9', label: `X Ch 9 Light (${countOf('x-9')})` },
    { id: 'x-10', label: `X Ch 10 Eye (${countOf('x-10')})` },
    { id: 'x-12', label: `X Ch 12 Mag (${countOf('x-12')})` },
  ];
}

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

const toPlainAria = (value: string): string =>
  value
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/[$^{}]/g, '')
    .trim();

const normalizeSearch = (value: string): string =>
  value
    .toLowerCase()
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/[${}\\_^]/g, '');

const getActiveVariant = (
  plate: DiagramPlate,
  selectedByPlate: Record<string, string>,
): DiagramVariant => {
  const chosenId = selectedByPlate[plate.id];
  return plate.variants.find((v) => v.variantId === chosenId) ?? plate.variants[0];
};

const getActiveStepObj = (variant: DiagramVariant, stepNum: 1 | 2 | 3 | 4): DrawingStep =>
  variant.steps.find((s) => s.stepNumber === stepNum) ?? variant.steps[variant.steps.length - 1];

export const DiagramsAtlasPage: React.FC<DiagramsAtlasPageProps> = ({
  initialPlateId = null,
  onNavigateExplore,
  onNavigateStudy,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [groupFilter, setGroupFilter] = useState<ChapterGroupFilter>('all');
  const [query, setQuery] = useState('');
  const [hideLabels, setHideLabels] = useState(false);
  const [selectedVariantByPlate, setSelectedVariantByPlate] = useState<Record<string, string>>({});
  const [stepByPlate, setStepByPlate] = useState<Record<string, 1 | 2 | 3 | 4>>({});
  const [playingPlateId, setPlayingPlateId] = useState<string | null>(null);
  const [zoomedPlateId, setZoomedPlateId] = useState<string | null>(initialPlateId || null);

  const playTimerRef = useRef<number | null>(null);

  const stopAutoPlay = () => {
    if (playTimerRef.current !== null) {
      window.clearInterval(playTimerRef.current);
      playTimerRef.current = null;
    }
    setPlayingPlateId(null);
  };

  useEffect(() => {
    return () => {
      if (playTimerRef.current !== null) {
        window.clearInterval(playTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (initialPlateId) {
      const exists = SORTED_DIAGRAM_PLATES.some((p) => p.id === initialPlateId);
      if (exists) {
        setGradeFilter('all');
        setGroupFilter('all');
        setQuery('');
        setZoomedPlateId(initialPlateId);
      }
    }
  }, [initialPlateId]);

  const chapterTabs = useMemo(() => getChapterTabsForGrade(gradeFilter), [gradeFilter]);

  const filteredPlates = useMemo(() => {
    const trimmed = normalizeSearch(query.trim());
    return SORTED_DIAGRAM_PLATES.filter((plate) => {
      if (gradeFilter !== 'all' && String(plate.classLevel) !== gradeFilter) {
        return false;
      }
      if (groupFilter !== 'all' && !GROUP_MATCHERS[groupFilter](plate)) {
        return false;
      }
      if (!trimmed) return true;
      const tokens = trimmed.split(/\s+/).filter(Boolean);
      const haystack = normalizeSearch(
        [
          plate.title,
          plate.chapterTitle,
          `class ${plate.classLevel}`,
          `ch ${plate.chapterNumber}`,
          plate.chapterLabel || '',
          ...plate.keywords,
          ...plate.variants.flatMap((v) => [
            v.buttonLabel,
            v.formula,
            v.examinerTrap,
            ...(v.keywords || []),
            ...v.steps.map((s) => `${s.shortLabel} ${s.instruction}`),
          ]),
        ].join(' '),
      );
      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [gradeFilter, groupFilter, query]);

  const handleToggleHideLabels = () => {
    setHideLabels((prev) => {
      const next = !prev;
      trackEvent('diagrams_atlas_hide_labels', { enabled: next });
      return next;
    });
  };

  const handleSelectVariant = (plateId: string, variantId: string) => {
    if (playingPlateId === plateId) stopAutoPlay();
    setSelectedVariantByPlate((prev) => ({ ...prev, [plateId]: variantId }));
  };

  const handleSelectStep = (
    plate: DiagramPlate,
    variant: DiagramVariant,
    step: 1 | 2 | 3 | 4,
  ) => {
    if (playingPlateId === plate.id) stopAutoPlay();
    setStepByPlate((prev) => ({ ...prev, [plate.id]: step }));
    trackEvent('diagrams_atlas_step', {
      plate_id: plate.id,
      variant_id: variant.variantId,
      step,
    });
  };

  const handleStartDrawAnimation = (plate: DiagramPlate, variant: DiagramVariant) => {
    if (playingPlateId === plate.id) {
      stopAutoPlay();
      return;
    }
    stopAutoPlay();
    setPlayingPlateId(plate.id);
    setStepByPlate((prev) => ({ ...prev, [plate.id]: 1 }));
    trackEvent('diagrams_atlas_step', {
      plate_id: plate.id,
      variant_id: variant.variantId,
      step: 1,
    });

    let current: 1 | 2 | 3 | 4 = 1;
    playTimerRef.current = window.setInterval(() => {
      if (current >= 4) {
        stopAutoPlay();
        return;
      }
      current = (current + 1) as 1 | 2 | 3 | 4;
      setStepByPlate((prev) => ({ ...prev, [plate.id]: current }));
      trackEvent('diagrams_atlas_step', {
        plate_id: plate.id,
        variant_id: variant.variantId,
        step: current,
      });
      if (current >= 4) {
        if (playTimerRef.current !== null) {
          window.clearInterval(playTimerRef.current);
          playTimerRef.current = null;
        }
        setPlayingPlateId(null);
      }
    }, 1100);
  };

  const openZoomModal = (plate: DiagramPlate) => {
    const activeVariant = getActiveVariant(plate, selectedVariantByPlate);
    setZoomedPlateId(plate.id);
    trackEvent('diagrams_atlas_zoom', {
      plate_id: plate.id,
      variant_id: activeVariant.variantId,
    });
  };

  const navigateToPlateChapter = (plate: DiagramPlate) => {
    stopAutoPlay();
    setZoomedPlateId(null);
    onNavigateStudy(CLASS_NUM_TO_CURRICULUM[plate.classLevel], plate.chapterNumber, 'derivations');
  };

  const zoomedIndexInFiltered = useMemo(() => {
    if (!zoomedPlateId) return -1;
    return filteredPlates.findIndex((p) => p.id === zoomedPlateId);
  }, [zoomedPlateId, filteredPlates]);

  const activeZoomList =
    zoomedIndexInFiltered !== -1 ? filteredPlates : SORTED_DIAGRAM_PLATES;
  const resolvedZoomIdx =
    zoomedPlateId !== null
      ? activeZoomList.findIndex((p) => p.id === zoomedPlateId)
      : -1;
  const zoomedPlate: DiagramPlate | null =
    resolvedZoomIdx >= 0 ? activeZoomList[resolvedZoomIdx] : null;
  const zoomedVariant = zoomedPlate
    ? getActiveVariant(zoomedPlate, selectedVariantByPlate)
    : null;
  const zoomedStep: 1 | 2 | 3 | 4 = zoomedPlate ? stepByPlate[zoomedPlate.id] ?? 4 : 4;
  const zoomedStepObj = zoomedVariant ? getActiveStepObj(zoomedVariant, zoomedStep) : null;

  useEffect(() => {
    if (!zoomedPlate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        stopAutoPlay();
        setZoomedPlateId(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stopAutoPlay();
        const prevIdx =
          (resolvedZoomIdx - 1 + activeZoomList.length) % activeZoomList.length;
        const target = activeZoomList[prevIdx];
        if (target) {
          setZoomedPlateId(target.id);
          trackEvent('diagrams_atlas_zoom', {
            plate_id: target.id,
            variant_id: getActiveVariant(target, selectedVariantByPlate).variantId,
          });
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stopAutoPlay();
        const nextIdx = (resolvedZoomIdx + 1) % activeZoomList.length;
        const target = activeZoomList[nextIdx];
        if (target) {
          setZoomedPlateId(target.id);
          trackEvent('diagrams_atlas_zoom', {
            plate_id: target.id,
            variant_id: getActiveVariant(target, selectedVariantByPlate).variantId,
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomedPlate, resolvedZoomIdx, activeZoomList, selectedVariantByPlate]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10 space-y-8">
        {/* Editorial Hero Header */}
        <header className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              id="diagrams-atlas-back-explore-btn"
              onClick={() => {
                stopAutoPlay();
                onNavigateExplore();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
            >
              <span aria-hidden="true">←</span>
              <span>Explore Hub</span>
            </button>

            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-700 dark:text-emerald-400">
              CBSE MUST-DRAW EXAM BLUEPRINTS • CLASS X &amp; XII
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-slate-900 dark:text-white">
                Step-by-Step Diagrams Atlas
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {TOTAL_PLATES} board blueprint plates ({TOTAL_VARIANTS} diagrams) across Classes XII &amp; X with interactive 4-step pencil construction order, key formulas, Examiner&apos;s Traps, and label-recall practice.
              </p>
            </div>

            {/* Hide Labels Recall Toggle */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                id="diagrams-hide-labels-toggle"
                aria-pressed={hideLabels}
                onClick={handleToggleHideLabels}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  hideLabels
                    ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-400 shadow-xs'
                    : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    hideLabels ? 'bg-white dark:bg-slate-950' : 'bg-slate-400 dark:bg-slate-500'
                  }`}
                />
                <span>Hide Labels: {hideLabels ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          {/* Top-Level Grade Pills & Live Search */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filter diagrams by CBSE Class"
                className="flex flex-wrap items-center gap-2"
              >
                {GRADE_TABS.map((tab) => {
                  const isActive = gradeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      data-diagrams-grade={tab.id}
                      aria-pressed={isActive}
                      onClick={() => {
                        stopAutoPlay();
                        setGradeFilter(tab.id);
                        setGroupFilter('all');
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-400 shadow-2xs'
                          : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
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
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  id="diagrams-atlas-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search mirror, prism, myopia..."
                  aria-label="Search CBSE Physics diagrams"
                  className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            {/* Secondary Unit / Chapter Filter Pills */}
            <div
              role="group"
              aria-label="Filter diagrams by CBSE chapter group"
              className="flex flex-wrap items-center gap-2"
            >
              {chapterTabs.map((tab) => {
                const isActive = groupFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-diagrams-filter={tab.id}
                    aria-pressed={isActive}
                    onClick={() => {
                      stopAutoPlay();
                      setGroupFilter(tab.id);
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-400 dark:border-emerald-600'
                        : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Exhibit Cards Grid */}
        {filteredPlates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-6 py-14 text-center">
            <h2 className="font-editorial text-2xl text-slate-900 dark:text-white">
              No matching blueprints found
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Try searching a diagram like microscope, concave mirror, myopia, solenoid, or rectifier.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setGradeFilter('all');
                setGroupFilter('all');
              }}
              className="mt-5 inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-[#FAFAFA] dark:bg-[#090D16] text-slate-800 dark:text-slate-100 hover:border-slate-300 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div id="diagrams-atlas-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPlates.map((plate) => {
              const activeVariant = getActiveVariant(plate, selectedVariantByPlate);
              const currentStep = stepByPlate[plate.id] ?? 4;
              const activeStepObj = getActiveStepObj(activeVariant, currentStep);
              const isPlaying = playingPlateId === plate.id;
              const romanClass = CLASS_NUM_TO_CURRICULUM[plate.classLevel];
              const badgeText = plate.chapterLabel
                ? `Class ${romanClass} • ${plate.chapterLabel}`
                : `Class ${romanClass} • Ch ${plate.chapterNumber}`;
              const plainTitle = toPlainAria(plate.title);

              return (
                <article
                  key={plate.id}
                  data-diagram-plate-id={plate.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md hover:shadow-slate-900/5 dark:hover:shadow-black/30"
                >
                  <div className="p-5 sm:p-6 space-y-3.5">
                    {/* Top Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAFAFA] dark:bg-[#090D16] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                          {badgeText}
                        </span>
                        {plate.variants.length > 1 && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                            {plate.variants.length} Variants
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        data-diagram-zoom-btn={plate.id}
                        onClick={() => openZoomModal(plate)}
                        aria-label={`Zoom blueprint: ${plainTitle}`}
                        title="Open Full-Screen Blueprint View"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#090D16] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer shrink-0"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                        <span>Zoom</span>
                      </button>
                    </div>

                    <h2 className="font-editorial text-xl sm:text-2xl font-medium text-slate-900 dark:text-white leading-snug">
                      {plate.title}
                    </h2>

                    {/* Single Hairline Vector Blueprint Canvas */}
                    <button
                      type="button"
                      onClick={() => openZoomModal(plate)}
                      aria-label={`Inspect ${plainTitle} fullscreen`}
                      className="block w-full rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B111E] hover:border-emerald-500/60 dark:hover:border-emerald-400/60 transition-colors cursor-zoom-in text-left overflow-hidden"
                    >
                      <DiagramPlateSvg
                        variantId={activeVariant.variantId}
                        currentStep={currentStep}
                        hideLabels={hideLabels}
                        title={plainTitle}
                      />
                    </button>

                    {/* Variant Switcher Pills */}
                    {plate.variants.length > 1 && (
                      <div
                        role="group"
                        aria-label={`Select blueprint variant for ${plainTitle}`}
                        className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#090D16] p-1 flex flex-wrap gap-1"
                      >
                        {plate.variants.map((v) => {
                          const isActive = v.variantId === activeVariant.variantId;
                          return (
                            <button
                              key={v.variantId}
                              type="button"
                              data-variant-btn={v.variantId}
                              aria-pressed={isActive}
                              onClick={() => handleSelectVariant(plate.id, v.variantId)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 font-semibold shadow-2xs'
                                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-800/60'
                              }`}
                            >
                              <MathText text={v.buttonLabel} />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* 4-Step Progressive Construction Controls */}
                    <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#090D16] p-3 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                          role="group"
                          aria-label={`Construction steps for ${plainTitle}`}
                          className="flex flex-wrap items-center gap-1"
                        >
                          {activeVariant.steps.map((s) => {
                            const isActive = s.stepNumber === currentStep;
                            return (
                              <button
                                key={s.stepNumber}
                                type="button"
                                data-step-btn={`${plate.id}-s${s.stepNumber}`}
                                aria-pressed={isActive}
                                onClick={() => handleSelectStep(plate, activeVariant, s.stepNumber)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                                  isActive
                                    ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-2xs'
                                    : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                              >
                                Step {s.stepNumber}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          data-draw-anim-btn={plate.id}
                          onClick={() => handleStartDrawAnimation(plate, activeVariant)}
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                            isPlaying
                              ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                              : 'bg-white dark:bg-[#111827] text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                          }`}
                        >
                          <span>{isPlaying ? '■ Stop' : '▶ Draw'}</span>
                        </button>
                      </div>

                      <div
                        data-step-banner={plate.id}
                        className="rounded-lg bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                      >
                        <span className="font-bold text-emerald-700 dark:text-emerald-400 mr-1.5">
                          <MathText text={activeStepObj.shortLabel} />:
                        </span>
                        <MathText text={activeStepObj.instruction} />
                      </div>
                    </div>

                    {/* Key Governing Formula */}
                    <div className="px-3.5 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#090D16] text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 overflow-x-auto no-scrollbar">
                      <MathText text={activeVariant.formula} />
                    </div>

                    {/* Examiner's Trap */}
                    <div className="rounded-xl border border-amber-200/90 dark:border-amber-800/60 bg-amber-50/75 dark:bg-amber-950/30 px-3 py-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                      <span className="font-bold text-amber-800 dark:text-amber-300 mr-1.5">
                        Examiner&apos;s Trap:
                      </span>
                      <MathText text={activeVariant.examinerTrap} />
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 sm:px-6 py-3 border-t border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA]/80 dark:bg-[#090D16]/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {plate.chapterTitle}
                    </span>
                    <button
                      type="button"
                      data-diagram-revise-btn={plate.id}
                      onClick={() => navigateToPlateChapter(plate)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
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

      {/* Full-Screen Zoom Lightbox */}
      {zoomedPlate && zoomedVariant && zoomedStepObj && (
        <div
          id="diagrams-atlas-zoom-modal"
          className="fixed inset-0 z-50 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="diagrams-atlas-zoom-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              stopAutoPlay();
              setZoomedPlateId(null);
            }
          }}
        >
          <div className="relative w-full max-w-5xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] shadow-2xl overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
                  Class {CLASS_NUM_TO_CURRICULUM[zoomedPlate.classLevel]} • {zoomedPlate.chapterLabel || `Ch ${zoomedPlate.chapterNumber}`}
                </p>
                <h2
                  id="diagrams-atlas-zoom-title"
                  className="font-editorial text-xl sm:text-2xl font-medium text-slate-900 dark:text-white mt-0.5 truncate"
                >
                  {zoomedPlate.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  id="diagrams-zoom-hide-labels-btn"
                  aria-pressed={hideLabels}
                  onClick={handleToggleHideLabels}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    hideLabels
                      ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-400'
                      : 'bg-white dark:bg-[#090D16] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  Hide Labels: {hideLabels ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  id="diagrams-atlas-zoom-close"
                  onClick={() => {
                    stopAutoPlay();
                    setZoomedPlateId(null);
                  }}
                  aria-label="Close Zoom View"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B111E] overflow-hidden">
                  <DiagramPlateSvg
                    variantId={zoomedVariant.variantId}
                    currentStep={zoomedStep}
                    hideLabels={hideLabels}
                    title={toPlainAria(zoomedPlate.title)}
                  />
                </div>

                {/* Variant Switcher inside Lightbox */}
                {zoomedPlate.variants.length > 1 && (
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100/70 dark:bg-[#111827] p-1 flex flex-wrap gap-1">
                    {zoomedPlate.variants.map((v) => {
                      const isActive = v.variantId === zoomedVariant.variantId;
                      return (
                        <button
                          key={v.variantId}
                          type="button"
                          onClick={() => handleSelectVariant(zoomedPlate.id, v.variantId)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                            isActive
                              ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 font-semibold shadow-2xs'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          <MathText text={v.buttonLabel} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Step 1-4 Controls inside Lightbox */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {zoomedVariant.steps.map((s) => {
                        const isActive = s.stepNumber === zoomedStep;
                        return (
                          <button
                            key={s.stepNumber}
                            type="button"
                            data-zoom-step-btn={s.stepNumber}
                            aria-pressed={isActive}
                            onClick={() => handleSelectStep(zoomedPlate, zoomedVariant, s.stepNumber)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                              isActive
                                ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-2xs'
                                : 'bg-white dark:bg-[#090D16] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            Step {s.stepNumber}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      id="diagrams-zoom-draw-btn"
                      onClick={() => handleStartDrawAnimation(zoomedPlate, zoomedVariant)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border bg-white dark:bg-[#090D16] text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
                    >
                      <span>{playingPlateId === zoomedPlate.id ? '■ Stop' : '▶ Draw Steps'}</span>
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 mr-1.5">
                      <MathText text={zoomedStepObj.shortLabel} />:
                    </span>
                    <MathText text={zoomedStepObj.instruction} />
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3.5">
                <div className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] text-sm text-slate-900 dark:text-slate-100 overflow-x-auto no-scrollbar">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Governing Relation
                  </span>
                  <MathText text={zoomedVariant.formula} />
                </div>

                <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/35 px-3.5 py-3 text-xs sm:text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                  <span className="font-bold text-amber-800 dark:text-amber-300 mr-1.5">
                    Examiner&apos;s Trap:
                  </span>
                  <MathText text={zoomedVariant.examinerTrap} />
                </div>
              </div>
            </div>

            {/* Modal Footer Stepping Controls */}
            <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="diagrams-atlas-zoom-prev"
                  onClick={() => {
                    stopAutoPlay();
                    const prevIdx =
                      (resolvedZoomIdx - 1 + activeZoomList.length) % activeZoomList.length;
                    const target = activeZoomList[prevIdx];
                    if (target) {
                      setZoomedPlateId(target.id);
                      trackEvent('diagrams_atlas_zoom', {
                        plate_id: target.id,
                        variant_id: getActiveVariant(target, selectedVariantByPlate).variantId,
                      });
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
                  id="diagrams-atlas-zoom-next"
                  onClick={() => {
                    stopAutoPlay();
                    const nextIdx = (resolvedZoomIdx + 1) % activeZoomList.length;
                    const target = activeZoomList[nextIdx];
                    if (target) {
                      setZoomedPlateId(target.id);
                      trackEvent('diagrams_atlas_zoom', {
                        plate_id: target.id,
                        variant_id: getActiveVariant(target, selectedVariantByPlate).variantId,
                      });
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
                id="diagrams-atlas-zoom-revise"
                onClick={() => navigateToPlateChapter(zoomedPlate)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-colors cursor-pointer"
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
