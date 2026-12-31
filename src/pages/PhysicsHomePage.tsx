import React, { Suspense, lazy, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Atom,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Gauge,
  Home,
  LayoutGrid,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { FluxLabLogo } from '../components/FluxLabLogo';
import type { QuickLabId } from '../components/QuickLabModal';
import {
  ALL_CHAPTERS,
  BRANCH_META_MAP,
  CLASS_ORDER,
  CLASS_SECTION_META,
  PHYSICS_BRANCHES,
  formatChapterCode,
  getChaptersForClass,
  type CurriculumClass,
  type HubTab,
  type PhysicsBranchId,
} from '../components/hub/hubCatalog';
import {
  ElectricDipoleDiagram,
  HeatingPhaseCurveDiagram,
  HeroAtmospherePattern,
  PlanckBlackbodyDiagram,
  SHMEnergyDiagram,
  SnellPrismDiagram,
  VenturiBernoulliDiagram,
} from '../components/RealPhysicsDiagrams';
import { ChapterCard } from '../components/hub/ChapterCard';
import { CLASS_HEADER_ACCENTS } from '../components/hub/branchThemes';
import { trackEvent } from '../utils/analytics';

export type { CurriculumClass, HubTab };

const LazyQuickLabModal = lazy(() =>
  import('../components/QuickLabModal').then((m) => ({ default: m.QuickLabModal })),
);

const HubModalFallback: React.FC = () => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
    role="status"
    aria-label="Loading interactive module"
  >
    <div className="rounded-2xl border border-slate-200/20 dark:border-slate-800 bg-white dark:bg-[#111827] px-6 py-4 shadow-xl flex items-center gap-3">
      <div className="w-5 h-5 rounded-full border-2 border-teal-500/30 border-t-teal-500 animate-spin" />
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
        Loading interactive module…
      </span>
    </div>
  </div>
);

export interface PhysicsHomePageProps {
  theme: 'light' | 'dark';
  activeTab: HubTab;
  onTabChange: (tab: HubTab) => void;
  onOpenSearch: () => void;
  onNavigateStudy: (
    classLevel: CurriculumClass,
    chapterNum?: number,
    category?: string,
    entryId?: string,
  ) => void;
  onOpenChapterDerivation: (
    classLevel: CurriculumClass,
    chapterNum: number,
    derivId: string,
  ) => void;
  onOpenFormulaSheet: () => void;
  onOpenTop25: () => void;
  onOpenGraphsAtlas: () => void;
  onOpenRayOpticsPractice: () => void;
  onOpenPyqBank: () => void;
}

type ClassesFilter = 'ALL' | CurriculumClass;
type PracticeFilter = 'highlights' | 'practice' | 'atlases' | 'formulas';

function BranchIcon({ branch, className = 'w-5 h-5' }: { branch: PhysicsBranchId; className?: string }) {
  switch (branch) {
    case 'mechanics':
      return <Gauge className={className} aria-hidden="true" />;
    case 'fluids-thermal':
      return <Activity className={className} aria-hidden="true" />;
    case 'oscillations-waves':
      return <Waves className={className} aria-hidden="true" />;
    case 'electromagnetism':
      return <Zap className={className} aria-hidden="true" />;
    case 'optics':
      return <Sun className={className} aria-hidden="true" />;
    case 'modern-physics':
      return <Atom className={className} aria-hidden="true" />;
  }
}

const FEATURED_EXHIBITS = [
  {
    id: 'thermal',
    classLevel: 'XI' as CurriculumClass,
    chapterNum: 10,
    derivId: 'deriv-ch10-expansion-ratio',
    eyebrow: 'Featured Exhibit · Newly Refined',
    chapterTag: 'Class XI · Chapter 10',
    title: 'Thermal Properties of Matter',
    summary:
      'Refined NCERT 2026–27 notes covering thermal expansion, calorimetry, conduction, Newton’s law of cooling, Stefan–Boltzmann radiation, and Wien’s displacement law.',
    highlights: ['Refined Notes', 'Derivations', 'Selected NCERT & CBQ'],
    artwork: <PlanckBlackbodyDiagram />,
  },
  {
    id: 'fluids',
    classLevel: 'XI' as CurriculumClass,
    chapterNum: 9,
    derivId: 'deriv-bernoullis-principle',
    eyebrow: 'Featured Exhibit · Newly Refined',
    chapterTag: 'Class XI · Chapter 9',
    title: 'Mechanical Properties of Fluids',
    summary:
      'Complete gallery-grade walkthrough of Pascal’s law, streamlines, Bernoulli’s principle, Torricelli’s law, Stokes’ viscous drag, surface tension, and capillary rise.',
    highlights: ['Refined Notes', 'Derivations', 'Selected NCERT & CBQ'],
    artwork: <VenturiBernoulliDiagram />,
  },
];

const QUICK_CHIPS = [
  { id: 'ray-optics', label: 'Ray Optics' },
  { id: 'thermal', label: 'Thermal Properties' },
  { id: 'fluids', label: 'Mechanical Properties of Fluids' },
  { id: 'electrostatics', label: 'Electrostatics' },
  { id: 'motion-laws', label: 'Motion & Laws' },
  { id: 'graphs-atlas', label: 'Graphs Atlas' },
  { id: 'ncert-pyqs', label: 'Class 12 CBSE PYQs' },
  { id: 'jee-physics', label: 'JEE Main Physics PYQs' },
] as const;

export const PhysicsHomePage: React.FC<PhysicsHomePageProps> = ({
  activeTab,
  onTabChange,
  onOpenSearch,
  onNavigateStudy,
  onOpenChapterDerivation,
  onOpenFormulaSheet,
  onOpenTop25,
  onOpenGraphsAtlas,
  onOpenRayOpticsPractice,
  onOpenPyqBank,
}) => {
  const navigate = useNavigate();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const carouselRef = useRef<HTMLDivElement>(null);
  const contentTopRef = useRef<HTMLDivElement>(null);

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [classesFilter, setClassesFilter] = useState<ClassesFilter>('ALL');
  const [chapterQuery, setChapterQuery] = useState('');
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>('highlights');
  const [selectedTopic, setSelectedTopic] = useState<PhysicsBranchId | null>(null);
  const [activeLabId, setActiveLabId] = useState<QuickLabId | null>(null);

  const switchTab = (
    next: HubTab,
    opts?: { classFilter?: ClassesFilter; scrollToContent?: boolean },
  ) => {
    if (opts?.classFilter) {
      setClassesFilter(opts.classFilter);
    }
    onTabChange(next);
    if (opts?.scrollToContent) {
      requestAnimationFrame(() => {
        contentTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (activeTab === 'classes') {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    }
  }, [activeTab]);

  const handleQuickChip = (chipId: (typeof QUICK_CHIPS)[number]['id']) => {
    trackEvent('hub_quick_chip', { chip_id: chipId });
    switch (chipId) {
      case 'ray-optics':
        onOpenRayOpticsPractice();
        break;
      case 'thermal':
        onNavigateStudy('XI', 10);
        break;
      case 'fluids':
        onNavigateStudy('XI', 9);
        break;
      case 'electrostatics':
        onNavigateStudy('XII', 1);
        break;
      case 'motion-laws':
        onNavigateStudy('XI', 4);
        break;
      case 'graphs-atlas':
        onOpenGraphsAtlas();
        break;
      case 'ncert-pyqs':
        onOpenPyqBank();
        break;
      case 'jee-physics':
        navigate('/jee-physics');
        break;
    }
  };

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const filteredClassGroups = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    const targetClasses = classesFilter === 'ALL' ? CLASS_ORDER : [classesFilter];
    return targetClasses
      .map((cls) => {
        const items = getChaptersForClass(cls).filter((ch) => {
          if (!q) return true;
          const branchLabel = BRANCH_META_MAP[ch.branch].label.toLowerCase();
          return (
            ch.title.toLowerCase().includes(q) ||
            formatChapterCode(ch.num).toLowerCase().includes(q) ||
            `chapter ${ch.num}`.includes(q) ||
            branchLabel.includes(q) ||
            ch.tags.some((t) => t.toLowerCase().includes(q))
          );
        });
        return { classLevel: cls, items };
      })
      .filter((group) => group.items.length > 0);
  }, [classesFilter, chapterQuery]);

  const topicChapters = useMemo(() => {
    if (!selectedTopic) return [];
    return ALL_CHAPTERS.filter((ch) => ch.branch === selectedTopic);
  }, [selectedTopic]);

  const activeExhibit = FEATURED_EXHIBITS[featuredIndex] ?? FEATURED_EXHIBITS[0];

  const whatsNewCards = [
    {
      id: 'ray-optics-set',
      category: 'Practice Set',
      meta: 'Class XII · 10 Live Qs',
      title: 'Ray Optics Practice Set',
      subtitle: 'Snell’s law prism dispersion, Lens Maker & TIR numericals.',
      artwork: <SnellPrismDiagram />,
      stageBg: 'bg-[#0f172a]',
      onClick: onOpenRayOpticsPractice,
    },
    {
      id: 'fluids-ch9',
      category: 'Chapter Notes',
      meta: 'Class XI · Ch 09',
      title: 'Mechanical Properties of Fluids',
      subtitle: 'Venturi pressure drop, Bernoulli, viscosity & surface tension.',
      artwork: <VenturiBernoulliDiagram compact />,
      stageBg: 'bg-[#082f49]',
      onClick: () => onNavigateStudy('XI', 9),
    },
    {
      id: 'thermal-ch10',
      category: 'Chapter Notes',
      meta: 'Class XI · Ch 10',
      title: 'Thermal Properties of Matter',
      subtitle: 'Water heating curve, latent heat plateaus (Lᶠ, Lᵛ) & expansion.',
      artwork: <HeatingPhaseCurveDiagram />,
      stageBg: 'bg-[#1e1b4b]',
      onClick: () => onNavigateStudy('XI', 10),
    },
    {
      id: 'graphs-atlas',
      category: 'Interactive Atlas',
      meta: 'Classes X–XII · 25+ Plots',
      title: 'Physics Graphs Atlas',
      subtitle: 'SHM energy curves, slopes, intercepts, traps & self-test mode.',
      artwork: <SHMEnergyDiagram />,
      stageBg: 'bg-[#0f172a]',
      onClick: onOpenGraphsAtlas,
    },
    {
      id: 'electrostatics-ch1',
      category: 'Board Revision',
      meta: 'Class XII · Ch 01',
      title: "Electrostatics & Gauss's Law",
      subtitle: 'Dipole field lines, equipotentials, flux proofs & board PYQs.',
      artwork: <ElectricDipoleDiagram />,
      stageBg: 'bg-[#1e1b4b]',
      onClick: () => onNavigateStudy('XII', 1),
    },
  ];

  const mobileNavItems: Array<{ id: HubTab; label: string; icon: React.ReactNode }> = [
    { id: 'home', label: 'Physics', icon: <Home className="w-[18px] h-[18px]" aria-hidden="true" /> },
    { id: 'classes', label: 'Classes', icon: <LayoutGrid className="w-[18px] h-[18px]" aria-hidden="true" /> },
    { id: 'practice', label: 'Practice', icon: <Play className="w-[18px] h-[18px]" aria-hidden="true" /> },
    { id: 'explore', label: 'Topics', icon: <Compass className="w-[18px] h-[18px]" aria-hidden="true" /> },
  ];

  return (
    <div className="relative min-h-screen w-full bg-transparent text-slate-900 dark:text-slate-100 transition-colors duration-200 pb-24 md:pb-14">
      <div className="relative z-10">
        {/* ==================== DEDICATED PHYSICS HERO ==================== */}
        <section
          aria-label="FluxLab Physics Portal Hero"
          className={`relative overflow-hidden bg-gradient-to-br from-[#0c3b46] via-[#114f5c] to-[#0b2a36] dark:from-[#04101f]/42 dark:via-[#06182c]/36 dark:to-[#040d1d]/42 dark:backdrop-blur-md dark:border-b dark:border-white/10 text-white rounded-b-[28px] sm:rounded-b-[36px] shadow-[0_16px_44px_-24px_rgba(11,42,54,0.65)] ${
            activeTab === 'home' ? 'pt-6 pb-7 md:pt-8 md:pb-9' : 'pt-5 pb-6 md:pt-6 md:pb-7'
          }`}
        >
          <HeroAtmospherePattern />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-cyan-300/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/6 w-80 h-80 rounded-full bg-teal-300/10 blur-3xl"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wide text-cyan-100 mb-3">
              <FluxLabLogo size={18} showWordmark={false} />
              <span>CBSE Classes IX–XII · Physics</span>
            </div>

            <h1
              className={`font-bold tracking-tight text-white max-w-3xl leading-tight ${
                activeTab === 'home'
                  ? 'text-3xl sm:text-4xl md:text-[2.75rem]'
                  : 'text-2xl sm:text-3xl'
              }`}
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              {activeTab === 'home' && 'FluxLab Physics Studio'}
              {activeTab === 'classes' && 'Classes & NCERT Chapters'}
              {activeTab === 'practice' && 'Practice, Atlases & Simulators'}
              {activeTab === 'explore' && 'Explore Physics Topics'}
            </h1>

            {activeTab === 'home' && (
              <p className="mt-2 text-sm sm:text-[15px] text-teal-100/90 max-w-2xl leading-relaxed">
                Visual NCERT chapter notes, Top 25 board derivations, syllabus-locked Physics Graphs Atlas, and interactive simulations for Classes IX–XII.
              </p>
            )}

            <div className={`w-full max-w-2xl ${activeTab === 'home' ? 'mt-5' : 'mt-3.5'}`}>
              <button
                type="button"
                id="physics-hero-search-pill"
                onClick={onOpenSearch}
                aria-label="Search chapters, derivations, formulas, or practice sets (Ctrl+K)"
                className="group w-full flex items-center justify-between gap-3 rounded-full bg-white/14 hover:bg-white/20 focus-visible:bg-white/22 border border-white/25 hover:border-white/40 backdrop-blur-xl px-5 py-2.5 text-left shadow-lg shadow-slate-950/20 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Search className="w-4 h-4 text-teal-100 shrink-0 group-hover:scale-105 transition-transform" aria-hidden="true" />
                  <span className="text-sm text-white/90 truncate">
                    Search Physics chapters, derivations, formulas, or graphs...
                  </span>
                </span>
                <kbd className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-sans font-semibold tabular-nums text-teal-50 shrink-0">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* 7 Physics Quick-Access Chips */}
            <div
              aria-label="Physics quick-access topics"
              className="mt-4 w-full max-w-5xl flex flex-wrap items-center justify-center gap-2 px-1"
            >
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => handleQuickChip(chip.id)}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 hover:bg-white/22 border border-white/18 text-[12px] font-semibold text-teal-50 hover:text-white whitespace-nowrap shrink-0 backdrop-blur-md transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== MAIN PHYSICS CONTENT ==================== */}
        <div ref={contentTopRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          {activeTab === 'home' && (
            <div className="space-y-11 sm:space-y-14 mt-7 md:mt-8">
              {/* Featured Exhibit Split Card */}
              <section aria-labelledby={`${uid}-featured-heading`}>
                <div className="rounded-[28px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/[0.1] shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[280px] bg-[#1e1b4b] overflow-hidden flex items-center justify-center">
                    <div className="w-full h-full flex items-center justify-center">{activeExhibit.artwork}</div>
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-slate-950/55 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/65 to-transparent" />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/55 border border-white/20 backdrop-blur-md text-[11px] font-bold text-white">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                        {activeExhibit.eyebrow}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white/95 bg-slate-950/40 backdrop-blur-sm px-3 py-1 rounded-full">
                        {activeExhibit.chapterTag}
                      </span>
                      <div className="inline-flex items-center gap-1.5 bg-slate-950/45 backdrop-blur-md p-1 rounded-full border border-white/15">
                        {FEATURED_EXHIBITS.map((ex, idx) => (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => setFeaturedIndex(idx)}
                            aria-label={`Show featured exhibit: ${ex.title}`}
                            aria-pressed={featuredIndex === idx}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold font-sans tabular-nums transition-colors cursor-pointer ${
                              featuredIndex === idx
                                ? 'bg-white text-slate-950'
                                : 'text-white/80 hover:text-white'
                            }`}
                          >
                            Ch {ex.chapterNum}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {activeExhibit.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#fef3ec] dark:bg-orange-950/50 text-orange-800 dark:text-orange-200 border border-orange-200/70 dark:border-orange-800/50 text-[11px] font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2
                        id={`${uid}-featured-heading`}
                        className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                        style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      >
                        {activeExhibit.title}
                      </h2>
                      <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        {activeExhibit.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigateStudy(activeExhibit.classLevel, activeExhibit.chapterNum)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-sm font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Open Chapter Notes</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenChapterDerivation(
                            activeExhibit.classLevel,
                            activeExhibit.chapterNum,
                            activeExhibit.derivId,
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-[#f8f7f4] dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                        <span>View Derivations</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Curated Highlights Carousel */}
              <section aria-labelledby={`${uid}-whats-new-heading`}>
                <div className="flex items-end justify-between gap-4 mb-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-400">
                      Curated Highlights
                    </p>
                    <h2
                      id={`${uid}-whats-new-heading`}
                      className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-0.5"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      What&apos;s New in Physics
                    </h2>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollCarousel(-1)}
                      aria-label="Scroll highlights left"
                      className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-950/65 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-900/80 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCarousel(1)}
                      aria-label="Scroll highlights right"
                      className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-950/65 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-900/80 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div
                    ref={carouselRef}
                    className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 pr-12 -mx-1 px-1"
                  >
                    {whatsNewCards.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={card.onClick}
                        className="group snap-start shrink-0 w-[262px] sm:w-[278px] rounded-[24px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/[0.1] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        <div className={`relative h-[168px] w-full ${card.stageBg} overflow-hidden flex items-center justify-center shrink-0`}>
                          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                            {card.artwork}
                          </div>
                          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-white/20 backdrop-blur-md text-[10px] font-bold text-white">
                            {card.category}
                          </span>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between gap-1.5">
                          <div>
                            <p className="text-[10px] font-bold font-sans tabular-nums uppercase tracking-wider text-teal-700 dark:text-cyan-400">
                              {card.meta}
                            </p>
                            <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug mt-0.5 group-hover:text-teal-700 dark:group-hover:text-cyan-300 transition-colors">
                              {card.title}
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1 line-clamp-2">
                              {card.subtitle}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Top 25 Board Derivations + Physics Simulators, CBSE & JEE Main PYQ Bank Shortcuts */}
              <section aria-label="Physics Exam & Simulator Shortcuts">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    type="button"
                    onClick={onOpenTop25}
                    className="group rounded-[24px] p-6 border border-indigo-200/80 dark:border-indigo-400/25 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl hover:border-indigo-400 dark:hover:border-indigo-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/80 dark:border-indigo-400/30 font-sans text-[10.5px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-200">
                        Class XII Board Track
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                        Top 25 Board Derivations
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        Most-repeated 3M and 5M CBSE proofs across Chapters 1–14 with LaTeX steps &amp; progress checklist.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      Open Checklist <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="rounded-[24px] p-6 border border-cyan-200/80 dark:border-cyan-400/25 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl hover:border-cyan-400 dark:hover:border-cyan-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200/80 dark:border-cyan-400/30 font-sans text-[10.5px] font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-200">
                        Interactive Labs
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        Physics Simulators &amp; Graphs
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        Ray-tracing mirrors &amp; lenses, projectile vectors, quick Lens Maker lab, and 25+ board graph plates.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveLabId('class12-lensmaker')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan-50 hover:bg-cyan-100 dark:bg-cyan-500/15 dark:hover:bg-cyan-500/25 border border-cyan-200/80 dark:border-cyan-400/30 text-xs font-bold text-cyan-800 dark:text-cyan-200 transition-colors cursor-pointer"
                      >
                        Lens Lab
                      </button>
                      <Link
                        to="/graphs"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-xs font-bold text-white dark:text-slate-950 transition-colors"
                      >
                        Graphs Atlas <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                      <a
                        href="/simulations/"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        Sims <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="group rounded-[24px] p-6 border border-emerald-200/80 dark:border-emerald-400/25 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl hover:border-emerald-400 dark:hover:border-emerald-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-400/30 font-sans text-[10.5px] font-bold uppercase tracking-wider tabular-nums text-emerald-800 dark:text-emerald-200">
                        14 Chapters · 1,121 Qs
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                        Physics PYQ Bank (2022–26)
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        30 official CBSE Set-1 papers organized topic-wise across NCERT Class XII Physics &amp; Class X Science.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={onOpenPyqBank}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                      >
                        Open PYQ Bank <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <Link
                        to="/pyq-bank/class-10-science"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 border border-emerald-200/80 dark:border-emerald-400/30 text-[11px] font-bold text-emerald-800 dark:text-emerald-200 transition-colors whitespace-nowrap"
                      >
                        Science X (086) →
                      </Link>
                      <Link
                        to="/pyq-bank/class-10-science-diagrams"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-50 hover:bg-teal-100 dark:bg-teal-500/15 dark:hover:bg-teal-500/25 border border-teal-200/80 dark:border-teal-400/30 text-[11px] font-bold text-teal-800 dark:text-teal-200 transition-colors whitespace-nowrap"
                      >
                        Diagram PYQs + Quiz
                      </Link>
                    </div>
                  </div>

                  <Link
                    to="/jee-physics"
                    className="group rounded-[24px] p-6 border border-sky-200/85 dark:border-cyan-400/30 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl hover:border-sky-400 dark:hover:border-cyan-300/60 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-cyan-500/15 border border-sky-200/80 dark:border-cyan-400/30 font-sans text-[10.5px] font-bold uppercase tracking-wider tabular-nums text-sky-800 dark:text-cyan-200">
                        28 Chapters · 2,126 Qs
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                        JEE Main PYQs (2017–26)
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        Interactive MCQ &amp; numerical practice across 76 shifts with syllabus filter, 422 diagrams &amp; KaTeX solutions.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300">
                      Start Practicing <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </section>

              {/* Class IX–XII Physics Chapter Cards (with quick class filter) */}
              <section aria-labelledby={`${uid}-chapters-heading`} className="space-y-7">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-400">
                      Complete NCERT Curriculum
                    </p>
                    <h2
                      id={`${uid}-chapters-heading`}
                      className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-0.5"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      Class IX–XII Physics Chapters
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-white/85 dark:bg-[#0b1222]/75 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/[0.1]">
                    {(
                      [
                        { id: 'ALL', label: 'All Classes' },
                        { id: 'XII', label: 'Class XII' },
                        { id: 'XI', label: 'Class XI' },
                        { id: 'X', label: 'Class X' },
                        { id: 'IX', label: 'Class IX' },
                      ] as Array<{ id: ClassesFilter; label: string }>
                    ).map((pill) => {
                      const active = classesFilter === pill.id;
                      return (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => setClassesFilter(pill.id)}
                          aria-pressed={active}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.08]'
                          }`}
                        >
                          {pill.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {filteredClassGroups.map(({ classLevel, items }) => {
                  const classMeta = CLASS_SECTION_META[classLevel];
                  const headerAccent = CLASS_HEADER_ACCENTS[classLevel];
                  return (
                    <div key={`home-${classLevel}`} className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                        <div className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-1 h-7 rounded-full bg-gradient-to-b shrink-0 ${headerAccent.barGradient}`}
                            style={{ boxShadow: headerAccent.barGlow }}
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                                {classMeta.label}
                              </h3>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/12 text-[11px] font-sans font-semibold text-slate-600 dark:text-slate-200 tabular-nums">
                                {items.length} {items.length === 1 ? 'Chapter' : 'Chapters'}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                              {classMeta.subtitle}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border backdrop-blur-md text-[11px] font-sans font-bold tracking-wide tabular-nums shadow-2xs ${headerAccent.badgeClasses}`}
                        >
                          {classMeta.codeBadge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {items.map((ch) => (
                          <ChapterCard
                            key={`home-${ch.classLevel}-${ch.num}`}
                            chapter={ch}
                            onSelect={() => onNavigateStudy(ch.classLevel, ch.num)}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>
          )}

          {activeTab === 'classes' && (
            <div className="space-y-9 pt-8 sm:pt-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/[0.1] rounded-[24px] p-3 sm:p-4 shadow-2xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'ALL', label: 'All Classes' },
                      { id: 'XII', label: 'Class XII' },
                      { id: 'XI', label: 'Class XI' },
                      { id: 'X', label: 'Class X' },
                      { id: 'IX', label: 'Class IX' },
                    ] as Array<{ id: ClassesFilter; label: string }>
                  ).map((pill) => {
                    const active = classesFilter === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setClassesFilter(pill.id)}
                        aria-pressed={active}
                        className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                            : 'bg-[#f8f7f4] dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                        }`}
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-72 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    type="text"
                    value={chapterQuery}
                    onChange={(e) => setChapterQuery(e.target.value)}
                    placeholder="Filter chapters or branches…"
                    aria-label="Filter chapters or physics branches"
                    className="w-full pl-10 pr-9 py-2 rounded-full bg-[#f8f7f4] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  {chapterQuery && (
                    <button
                      type="button"
                      onClick={() => setChapterQuery('')}
                      aria-label="Clear chapter filter"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {filteredClassGroups.length === 0 ? (
                <div className="rounded-[24px] border border-slate-200 dark:border-white/10 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl p-10 text-center">
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    No chapters match &ldquo;{chapterQuery}&rdquo;
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Try clearing the filter or pressing Ctrl+K to search inside chapter notes and derivations.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setChapterQuery('');
                      setClassesFilter('ALL');
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredClassGroups.map(({ classLevel, items }) => {
                  const classMeta = CLASS_SECTION_META[classLevel];
                  const headerAccent = CLASS_HEADER_ACCENTS[classLevel];
                  return (
                    <section key={classLevel} aria-labelledby={`${uid}-cls-${classLevel}`} className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                        <div className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-1 h-7 rounded-full bg-gradient-to-b shrink-0 ${headerAccent.barGradient}`}
                            style={{ boxShadow: headerAccent.barGlow }}
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h2
                                id={`${uid}-cls-${classLevel}`}
                                className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
                              >
                                {classMeta.label}
                              </h2>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.07] dark:backdrop-blur-md border border-slate-200/80 dark:border-white/12 text-[11px] font-sans font-semibold text-slate-600 dark:text-slate-200 tabular-nums">
                                {items.length} {items.length === 1 ? 'Chapter' : 'Chapters'}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                              {classMeta.subtitle}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border backdrop-blur-md text-[11px] font-sans font-bold tracking-wide tabular-nums shadow-2xs ${headerAccent.badgeClasses}`}
                        >
                          {classMeta.codeBadge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {items.map((ch) => (
                          <ChapterCard
                            key={`${ch.classLevel}-${ch.num}`}
                            chapter={ch}
                            onSelect={() => onNavigateStudy(ch.classLevel, ch.num)}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="space-y-9 pt-8 sm:pt-10">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {(
                  [
                    { id: 'highlights', label: 'Highlights' },
                    { id: 'practice', label: 'Practice Sets' },
                    { id: 'atlases', label: 'Visual Atlases' },
                    { id: 'formulas', label: 'Formula & Derivations' },
                  ] as Array<{ id: PracticeFilter; label: string }>
                ).map((pill) => {
                  const active = practiceFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setPracticeFilter(pill.id)}
                      aria-pressed={active}
                      className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                          : 'bg-white/90 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900/80'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              {(practiceFilter === 'highlights' || practiceFilter === 'practice') && (
                <section aria-labelledby={`${uid}-featured-practice`}>
                  <div className="rounded-[28px] overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0e7490] text-white border border-slate-700/40 shadow-lg grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/14 border border-white/25 backdrop-blur-md text-[11px] font-bold text-cyan-100">
                          <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                          Featured Interactive Practice
                        </span>
                        <h2
                          id={`${uid}-featured-practice`}
                          className="text-2xl sm:text-4xl font-bold tracking-tight mt-4 leading-tight"
                          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                        >
                          Class XII Ray Optics 10-Question Practice Set
                        </h2>
                        <p className="mt-3 text-sm sm:text-[15px] text-sky-100/90 leading-relaxed max-w-xl">
                          Master Lens Maker&apos;s formula, liquid-lens combinations, separated lenses, and prism minimum deviation with live interactive ray tracing and instant checks.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={onOpenRayOpticsPractice}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-slate-950 text-sm font-extrabold shadow-md transition-colors cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                          <span>Start Practice</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigateStudy('XII', 9)}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Read Ch 9 Notes
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#0f172a] overflow-hidden flex items-center justify-center">
                      <SnellPrismDiagram />
                    </div>
                  </div>
                </section>
              )}

              <section aria-labelledby={`${uid}-tools-list`} className="space-y-4">
                <h2
                  id={`${uid}-tools-list`}
                  className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white px-1"
                >
                  Physics Learning Tools
                </h2>

                <div className="grid grid-cols-1 gap-3.5">
                  {(practiceFilter === 'highlights' || practiceFilter === 'atlases') && (
                    <div className="rounded-[24px] bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 bg-[#0f172a] border border-slate-200 dark:border-white/10">
                          <SHMEnergyDiagram />
                        </div>
                        <div className="min-w-0">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#eef4ff] dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                            Interactive Atlas · X, XI &amp; XII
                          </span>
                          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                            Physics Graphs Atlas
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            25+ syllabus-locked board graphs with Slope, Area, Intercepts, Examiner Traps, and Self-Test mode.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenGraphsAtlas}
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Launch Atlas <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {(practiceFilter === 'highlights' || practiceFilter === 'formulas') && (
                    <>
                      <div className="rounded-[24px] bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0">
                            <FileText className="w-7 h-7" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#fef3ec] dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-[10px] font-bold uppercase tracking-wider">
                              Quick Revision
                            </span>
                            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                              Formula Sheets &amp; Quick Revision
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              Chapter-wise SI units, sign conventions, graphs, and crisp exam formulas across Classes IX–XII.
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenFormulaSheet}
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Open Sheets <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="rounded-[24px] bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white flex items-center justify-center shrink-0">
                            <BookOpen className="w-7 h-7" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#eef4ff] dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                              Class XII Board Track
                            </span>
                            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                              Top 25 Class XII Board Derivations
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              High-yield 3-mark and 5-mark proofs with step-by-step LaTeX derivations and revision checkboxes.
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenTop25}
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Open Checklist <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  )}

                  {(practiceFilter === 'highlights' || practiceFilter === 'atlases' || practiceFilter === 'practice') && (
                    <div className="rounded-[24px] bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 text-white flex items-center justify-center shrink-0">
                          <Atom className="w-7 h-7" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#eefaf4] dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px] font-bold uppercase tracking-wider">
                            Interactive Labs
                          </span>
                          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                            Physics Simulations Portal
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Explore interactive visual experiments for Optics, Mechanics, Electromagnetism, Fluids &amp; Thermodynamics.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveLabId('class12-lensmaker')}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold whitespace-nowrap cursor-pointer"
                        >
                          Quick Lens Lab
                        </button>
                        <a
                          href="/simulations/"
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold whitespace-nowrap"
                        >
                          Open Sims <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  {(practiceFilter === 'highlights' || practiceFilter === 'formulas') && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      <a
                        href="/downloads/fluxlab-class12-top25-checklist.pdf"
                        download="FluxLab-Class12-Top25-Board-Checklist.pdf"
                        onClick={() => trackEvent('pdf_checklist_download', { class_level: 'class-12', action: 'download' })}
                        className="rounded-[22px] bg-[#eef4ff] dark:bg-indigo-950/35 border border-indigo-200/70 dark:border-indigo-800/50 p-5 flex items-center justify-between gap-4 hover:shadow-md transition-all"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                            Free 1-Page A4 PDF · Class XII
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                            Top 25 Board Derivations Checklist
                          </h3>
                        </div>
                        <span className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                          <Download className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </a>
                      <a
                        href="/downloads/fluxlab-class10-board-checklist.pdf"
                        download="FluxLab-Class10-Board-Physics-Checklist.pdf"
                        onClick={() => trackEvent('pdf_checklist_download', { class_level: 'class-10', action: 'download' })}
                        className="rounded-[22px] bg-[#eefaf4] dark:bg-teal-950/35 border border-teal-200/70 dark:border-teal-800/50 p-5 flex items-center justify-between gap-4 hover:shadow-md transition-all"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                            Free 1-Page A4 PDF · Class X
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                            Board Physics Diagrams &amp; Formulae Checklist
                          </h3>
                        </div>
                        <span className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                          <Download className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'explore' && (
            <div className="space-y-9 pt-8 sm:pt-10">
              <section aria-labelledby={`${uid}-topics-heading`} className="space-y-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h2
                      id={`${uid}-topics-heading`}
                      className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                    >
                      Physics Topics
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      Pick a branch to filter matching NCERT chapters across Classes IX–XII
                    </p>
                  </div>
                  {selectedTopic && (
                    <button
                      type="button"
                      onClick={() => setSelectedTopic(null)}
                      className="text-xs font-bold text-teal-700 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      Clear selection
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
                  {PHYSICS_BRANCHES.map((branch) => {
                    const active = selectedTopic === branch.id;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => setSelectedTopic((prev) => (prev === branch.id ? null : branch.id))}
                        aria-pressed={active}
                        className={`group rounded-2xl p-4 sm:p-5 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border transition-all flex flex-col items-center text-center gap-2.5 cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                          active
                            ? `border-teal-500 dark:border-cyan-400 ring-2 ${branch.accentRing} shadow-sm`
                            : 'border-slate-200/85 dark:border-white/10'
                        }`}
                      >
                        <span className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${branch.tileTint} ${branch.accentText}`}>
                          <BranchIcon branch={branch.id} className="w-5 h-5" />
                        </span>
                        <span className="text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-100 leading-tight">
                          {branch.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedTopic && (
                  <div className="rounded-[24px] bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/85 dark:border-white/10 p-5 sm:p-6 shadow-2xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {BRANCH_META_MAP[selectedTopic].label}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {BRANCH_META_MAP[selectedTopic].description}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#f8f7f4] dark:bg-slate-800 text-xs font-sans font-bold tabular-nums text-slate-600 dark:text-slate-300">
                        {topicChapters.length} chapters
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {topicChapters.map((ch) => (
                        <button
                          key={`topic-${ch.classLevel}-${ch.num}`}
                          type="button"
                          onClick={() => onNavigateStudy(ch.classLevel, ch.num)}
                          className="group rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#f8f7f4] dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 p-4 text-left flex items-center justify-between gap-3 transition-all cursor-pointer"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] font-sans font-bold tabular-nums uppercase tracking-wider text-teal-700 dark:text-cyan-400">
                              Class {ch.classLevel} · {formatChapterCode(ch.num)}
                            </span>
                            <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
                              {ch.title}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>
          )}

          {/* Physics Portal Footer */}
          <footer className="mt-16 pt-8 border-t border-slate-200/90 dark:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <FluxLabLogo size={28} showWordmark={true} />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                FluxLab Physics Studio — CBSE Classes IX–XII NCERT notes, derivations, Graphs Atlas &amp; PYQ Bank.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
              <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors">
                All Subjects Hub
              </Link>
              {CLASS_ORDER.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => onNavigateStudy(cls, 1)}
                  className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  Class {cls}
                </button>
              ))}
              <Link to="/graphs" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors">
                Graphs Atlas
              </Link>
              <Link to="/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors">
                PYQ Bank
              </Link>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold bg-white/90 dark:bg-slate-950/65 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
                NCERT Rationalised 2026–27
              </span>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Bottom Navigation Dock (Physics Portal) */}
      <nav
        aria-label="Mobile Physics navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
      >
        <div className="pointer-events-auto mx-auto max-w-md rounded-full bg-white/92 dark:bg-slate-950/80 backdrop-blur-xl border border-slate-200/90 dark:border-white/12 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.45)] px-1.5 py-1.5 grid grid-cols-4 gap-1">
          {mobileNavItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`mobile-dock-${item.id}`}
                onClick={() => switchTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-2 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-bold leading-none mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {activeLabId !== null && (
        <Suspense fallback={<HubModalFallback />}>
          <LazyQuickLabModal
            activeLabId={activeLabId}
            onClose={() => setActiveLabId(null)}
            onOpenChapter={(cls, chapterNum, category, entryId) =>
              onNavigateStudy(cls, chapterNum, category, entryId)
            }
          />
        </Suspense>
      )}
    </div>
  );
};
