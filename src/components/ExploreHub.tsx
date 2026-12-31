import React, { Suspense, lazy, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
  FlaskConical,
  Gauge,
  Home,
  LayoutGrid,
  LineChart,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { FluxLabLogo } from './FluxLabLogo';
import type { QuickLabId } from './QuickLabModal';
import {
  ALL_CHAPTERS,
  BRANCH_META_MAP,
  CHEMATELIER_LAB_LINKS,
  CLASS_ORDER,
  CLASS_SECTION_META,
  PHYSICS_BRANCHES,
  formatChapterCode,
  getChaptersForClass,
  readRecentChapters,
  type ChapterCatalogItem,
  type CurriculumClass,
  type HubTab,
  type PhysicsBranchId,
} from './hub/hubCatalog';
import {
  ChemistryPortalDiagram,
  EconomicsPortalDiagram,
  ElectricDipoleDiagram,
  HeatingPhaseCurveDiagram,
  HeroAtmospherePattern,
  MathematicsPortalDiagram,
  PhysicsPortalDiagram,
  PlanckBlackbodyDiagram,
  SHMEnergyDiagram,
  SnellPrismDiagram,
  VenturiBernoulliDiagram,
} from './RealPhysicsDiagrams';
import { ChapterCard } from './hub/ChapterCard';
import { CLASS_HEADER_ACCENTS } from './hub/branchThemes';
import { trackEvent } from '../utils/analytics';

export type { CurriculumClass, HubTab };

const LazyQuickLabModal = lazy(() =>
  import('./QuickLabModal').then((m) => ({ default: m.QuickLabModal })),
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

export interface ExploreHubProps {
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
  { id: 'ncert-pyqs', label: 'NCERT PYQs' },
] as const;

export const ExploreHub: React.FC<ExploreHubProps> = ({
  theme,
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
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const carouselRef = useRef<HTMLDivElement>(null);
  const contentTopRef = useRef<HTMLDivElement>(null);

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [classesFilter, setClassesFilter] = useState<ClassesFilter>('ALL');
  const [chapterQuery, setChapterQuery] = useState('');
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>('highlights');
  const [selectedTopic, setSelectedTopic] = useState<PhysicsBranchId | null>(null);
  const [showRecentDrawer, setShowRecentDrawer] = useState(false);
  const [activeLabId, setActiveLabId] = useState<QuickLabId | null>(null);

  const recentChapters = useMemo(() => {
    const records = readRecentChapters();
    if (records.length > 0) {
      return records
        .map((rec) =>
          ALL_CHAPTERS.find(
            (ch) => ch.classLevel === rec.classLevel && ch.num === rec.chapterNum,
          ),
        )
        .filter((item): item is ChapterCatalogItem => Boolean(item));
    }
    return [];
  }, [activeTab, showRecentDrawer]);

  const starterChapters = useMemo(
    () =>
      [
        ALL_CHAPTERS.find((c) => c.classLevel === 'XI' && c.num === 10),
        ALL_CHAPTERS.find((c) => c.classLevel === 'XI' && c.num === 9),
        ALL_CHAPTERS.find((c) => c.classLevel === 'XII' && c.num === 9),
      ].filter((item): item is ChapterCatalogItem => Boolean(item)),
    [],
  );

  // Switch tabs and smoothly reveal content top when invoked from cards
  const switchTab = (next: HubTab, opts?: { classFilter?: ClassesFilter; scrollToContent?: boolean }) => {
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
    if (activeTab !== 'explore') {
      setShowRecentDrawer(false);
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
        onOpenTop25();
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
    { id: 'home', label: 'Home', icon: <Home className="w-[18px] h-[18px]" aria-hidden="true" /> },
    { id: 'classes', label: 'Classes', icon: <LayoutGrid className="w-[18px] h-[18px]" aria-hidden="true" /> },
    { id: 'practice', label: 'Practice', icon: <Play className="w-[18px] h-[18px]" aria-hidden="true" /> },
    { id: 'explore', label: 'Explore', icon: <Compass className="w-[18px] h-[18px]" aria-hidden="true" /> },
  ];

  return (
    <div className="relative min-h-screen w-full bg-transparent text-slate-900 dark:text-slate-100 transition-colors duration-200 pb-24 md:pb-14">

      <div className="relative z-10">
      {/* ==================== ATMOSPHERIC DEEP TEAL HERO HEADER ==================== */}
      <section
        aria-label="FluxLab Learning Hub Hero"
        className={`relative overflow-hidden bg-gradient-to-br from-[#0c3b46] via-[#114f5c] to-[#0b2a36] dark:from-[#04101f]/38 dark:via-[#06182c]/34 dark:to-[#040d1d]/38 dark:backdrop-blur-sm dark:border-b dark:border-white/10 text-white rounded-b-[28px] sm:rounded-b-[36px] shadow-[0_16px_44px_-24px_rgba(11,42,54,0.65)] ${
          activeTab === 'home' ? 'pt-6 pb-7 md:pt-7 md:pb-8' : 'pt-5 pb-6 md:pt-6 md:pb-7'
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
          {/* Eyebrow + Emblem */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wide text-teal-100 mb-2.5">
            <FluxLabLogo size={18} showWordmark={false} />
            <span>CBSE Classes IX–XII · Physics, Chemistry, Mathematics &amp; Economics</span>
          </div>

          <h1
            className={`font-extrabold tracking-tight text-white max-w-3xl leading-tight ${
              activeTab === 'home'
                ? 'text-3xl md:text-[2.5rem]'
                : 'text-2xl sm:text-3xl'
            }`}
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
          >
            {activeTab === 'home' && 'FluxLab Learning Hub'}
            {activeTab === 'classes' && 'Classes & NCERT Chapters'}
            {activeTab === 'practice' && 'Practice & Interactive Tools'}
            {activeTab === 'explore' && 'Explore Topics & Portals'}
          </h1>

          {activeTab === 'home' && (
            <p className="mt-1.5 text-sm text-teal-100/90 max-w-3xl leading-snug">
              A curated multi-subject gallery for NCERT derivations, board-level practice sets, visual atlases, and interactive STEM &amp; Economics labs.
            </p>
          )}

          {/* Centered Rounded-Full Frosted Search Pill (triggers Ctrl+K modal) */}
          <div className={`w-full max-w-2xl ${activeTab === 'home' ? 'mt-4' : 'mt-3.5'}`}>
            <button
              type="button"
              id="hero-global-search-pill"
              onClick={onOpenSearch}
              aria-label="Search chapters, derivations, formulas, or practice sets (Ctrl+K)"
              className="group w-full flex items-center justify-between gap-3 rounded-full bg-white/14 hover:bg-white/20 focus-visible:bg-white/22 border border-white/25 hover:border-white/40 backdrop-blur-xl px-5 py-2.5 text-left shadow-lg shadow-slate-950/20 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Search className="w-4 h-4 text-teal-100 shrink-0 group-hover:scale-105 transition-transform" aria-hidden="true" />
                <span className="text-sm text-white/90 truncate">
                  Search chapters, derivations, formulas, or practice sets...
                </span>
              </span>
              <kbd className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold text-teal-50 shrink-0">
                Ctrl+K
              </kbd>
            </button>
          </div>

          {/* Horizontal Quick-Jump Topic Chips */}
          <div
            aria-label="Quick-jump topics"
            className="mt-3 md:mt-3.5 w-full max-w-5xl flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-0.5 px-1"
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

      {/* ==================== MAIN GALLERY CONTENT ==================== */}
      <div ref={contentTopRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        {/* =================================================================
            VIEW 1: HOME (Subject Portals + Featured Exhibit + Carousel + Strip)
            ================================================================= */}
        {activeTab === 'home' && (
          <div className="space-y-10 sm:space-y-12 mt-5 md:mt-6">
            {/* Primary "Explore Subjects" Portal Row (Always Visible on Home) */}
            <section aria-labelledby={`${uid}-subjects-heading`}>
              <div className="flex flex-wrap items-end justify-between gap-2 mb-3.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
                    Multi-Subject Hub
                  </p>
                  <h2
                    id={`${uid}-subjects-heading`}
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                  >
                    Explore Subjects
                  </h2>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Choose your standalone learning portal
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                {/* 1. Physics (in-app tab switch to Classes) */}
                <button
                  type="button"
                  id="subject-portal-physics"
                  onClick={() => switchTab('classes', { classFilter: 'ALL', scrollToContent: true })}
                  className="group relative min-h-[192px] lg:h-[185px] rounded-[24px] overflow-hidden bg-white dark:bg-[#0b1222]/85 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-cyan-400/60 dark:hover:border-cyan-400/50 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_36px_-18px_rgba(34,211,238,0.3)] hover:shadow-[0_18px_38px_-14px_rgba(34,211,238,0.32)] hover:-translate-y-1 transition-all duration-300 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7f4] dark:focus-visible:ring-offset-[#0b1120]"
                >
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]">
                    <PhysicsPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-slate-950/15" />
                  <div className="relative h-full p-5 lg:py-4 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/55 border border-cyan-300/40 backdrop-blur-md text-[10px] font-bold text-cyan-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" aria-hidden="true" />
                        Active Portal
                      </span>
                      <span className="w-7 h-7 rounded-full bg-slate-950/45 border border-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <Atom className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-white tracking-tight leading-tight">Physics</h3>
                      <p className="text-xs text-slate-200/95 leading-snug mt-1 line-clamp-2">
                        Classes IX–XII · NCERT Notes, Derivations, Graphs Atlas &amp; Ray Optics Set
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-950 text-[11px] font-bold group-hover:bg-cyan-200 transition-colors">
                        Explore Physics
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>

                {/* 2. Chemistry (ChemAtelier) — NATIVE <a> */}
                <a
                  id="subject-portal-chemistry"
                  href="/chemistry/"
                  className="group relative min-h-[192px] lg:h-[185px] rounded-[24px] overflow-hidden bg-white dark:bg-[#0b1222]/85 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-emerald-400/60 dark:hover:border-emerald-400/50 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_36px_-18px_rgba(52,211,153,0.3)] hover:shadow-[0_18px_38px_-14px_rgba(52,211,153,0.32)] hover:-translate-y-1 transition-all duration-300 text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7f4] dark:focus-visible:ring-offset-[#0b1120]"
                >
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]">
                    <ChemistryPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-slate-950/15" />
                  <div className="relative h-full p-5 lg:py-4 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/55 border border-emerald-300/40 backdrop-blur-md text-[10px] font-bold text-emerald-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" aria-hidden="true" />
                        Live Portal
                      </span>
                      <span className="w-7 h-7 rounded-full bg-slate-950/45 border border-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <h3 className="text-xl font-extrabold text-white tracking-tight leading-tight">Chemistry</h3>
                        <span className="text-[11px] font-semibold text-emerald-200/95">ChemAtelier</span>
                      </div>
                      <p className="text-xs text-slate-200/95 leading-snug mt-1 line-clamp-2">
                        Classes IX–XII · 3D Orbitals, Rutherford, SHE EMF &amp; Kinetics Labs
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-950 text-[11px] font-bold group-hover:bg-emerald-200 transition-colors">
                        Open ChemAtelier
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* 3. Mathematics — NATIVE <a> */}
                <a
                  id="subject-portal-mathematics"
                  href="/mathematics/"
                  className="group relative min-h-[192px] lg:h-[185px] rounded-[24px] overflow-hidden bg-white dark:bg-[#0b1222]/85 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-violet-400/60 dark:hover:border-violet-400/50 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_36px_-18px_rgba(167,139,250,0.3)] hover:shadow-[0_18px_38px_-14px_rgba(167,139,250,0.34)] hover:-translate-y-1 transition-all duration-300 text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7f4] dark:focus-visible:ring-offset-[#0b1120]"
                >
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]">
                    <MathematicsPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-slate-950/15" />
                  <div className="relative h-full p-5 lg:py-4 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/55 border border-violet-300/40 backdrop-blur-md text-[10px] font-bold text-violet-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-300 shadow-[0_0_8px_#c4b5fd]" aria-hidden="true" />
                        Live Portal
                      </span>
                      <span className="w-7 h-7 rounded-full bg-slate-950/45 border border-white/20 backdrop-blur-md flex items-center justify-center text-white text-xs font-serif italic font-bold">
                        fx
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-white tracking-tight leading-tight">Mathematics</h3>
                      <p className="text-xs text-slate-200/95 leading-snug mt-1 line-clamp-2">
                        Classes IX–XII · Calculus, Vectors, Matrices &amp; Interactive Visualizers
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-950 text-[11px] font-bold group-hover:bg-violet-200 transition-colors">
                        Open Mathematics
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* 4. Economics — NATIVE <a> */}
                <a
                  id="subject-portal-economics"
                  href="/economics/"
                  className="group relative min-h-[192px] lg:h-[185px] rounded-[24px] overflow-hidden bg-white dark:bg-[#0b1222]/85 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-amber-400/60 dark:hover:border-amber-400/50 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_36px_-18px_rgba(251,191,36,0.28)] hover:shadow-[0_18px_38px_-14px_rgba(251,191,36,0.32)] hover:-translate-y-1 transition-all duration-300 text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7f4] dark:focus-visible:ring-offset-[#0b1120]"
                >
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]">
                    <EconomicsPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-slate-950/15" />
                  <div className="relative h-full p-5 lg:py-4 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/55 border border-amber-300/40 backdrop-blur-md text-[10px] font-bold text-amber-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]" aria-hidden="true" />
                        Live Portal
                      </span>
                      <span className="w-7 h-7 rounded-full bg-slate-950/45 border border-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <LineChart className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-white tracking-tight leading-tight">Economics</h3>
                      <p className="text-xs text-slate-200/95 leading-snug mt-1 line-clamp-2">
                        Classes XI–XII · Macroeconomics, Statistics &amp; Indian Economic Development
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-950 text-[11px] font-bold group-hover:bg-amber-200 transition-colors">
                        Open Economics
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </section>

            {/* Featured Spotlight Card (Inspired by "On This Day" / "Travel Inspiration" Split Card) */}
            <section aria-labelledby={`${uid}-featured-heading`}>
              <div className="rounded-[28px] overflow-hidden bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12">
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
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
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
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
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

            {/* Featured PYQ Bank Banners (Class XII + Class X Live + Class XII Coming Soon) */}
            <section aria-label="CBSE PYQ Banks">
              <div className="space-y-3.5">
                {/* 1. CBSE Class XII Physics PYQ Bank (2022–26) — Local Route */}
                <button
                  type="button"
                  onClick={onOpenPyqBank}
                  className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-cyan-500/25 dark:border-cyan-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-cyan-600/50 dark:hover:border-cyan-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(34,211,238,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-cyan-50/90 dark:bg-cyan-500/15 border border-cyan-300/70 dark:border-cyan-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-cyan-800 dark:text-cyan-200">
                        New · Free Read-Only Archive
                      </span>
                      <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                        14 Chapters · 1,121 Qs · 217 Pages
                      </span>
                    </div>
                    <h2
                      id={`${uid}-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-cyan-800 dark:group-hover:text-cyan-300 transition-colors"
                    >
                      CBSE Class XII Physics PYQ Bank (2022–26)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      30 official CBSE Set-1 papers organized topic-wise by NCERT sections, strictly aligned to the rationalised 2026–27 syllabus.
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#0c3b46] group-hover:bg-[#114f5c] dark:bg-cyan-400 dark:group-hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                    <span>Open Physics PYQ Bank</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </button>

                {/* 2. CBSE Class XII Chemistry PYQ Bank (2022–26) — Cross-Portal ChemAtelier */}
                <a
                  href="/chemistry/pyq-bank"
                  aria-labelledby={`${uid}-chem12-pyq-bank-card`}
                  className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-teal-500/25 dark:border-teal-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-teal-600/50 dark:hover:border-teal-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(20,184,166,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-50/90 dark:bg-teal-500/15 border border-teal-300/70 dark:border-teal-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-teal-800 dark:text-teal-200">
                        ChemAtelier · Code 043 + Quiz
                      </span>
                      <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                        10 Chapters · 2022–26 &amp; SQPs · Read-Only + Quiz
                      </span>
                    </div>
                    <h2
                      id={`${uid}-chem12-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors"
                    >
                      CBSE Class XII Chemistry PYQ Bank (2022–26)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      Chapter-wise board PYQs, Assertion–Reason sets, and interactive objective quizzes across Physical, Inorganic &amp; Organic Chemistry — hosted natively inside ChemAtelier.
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-teal-700 group-hover:bg-teal-800 dark:bg-teal-400 dark:group-hover:bg-teal-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                    Open in ChemAtelier ↗
                  </span>
                </a>

                {/* 3. CBSE Class XII Economics PYQ Bank (2022–26) — Cross-Portal EconAtelier */}
                <a
                  href="/economics/pyq-bank"
                  aria-labelledby={`${uid}-econ12-pyq-bank-card`}
                  className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-amber-500/30 dark:border-amber-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-amber-600/50 dark:hover:border-amber-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50/90 dark:bg-amber-500/15 border border-amber-300/80 dark:border-amber-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-amber-900 dark:text-amber-200">
                        EconAtelier · Code 030 + Quiz
                      </span>
                      <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                        8 Units · 990 Verified Qs · 233 Pages · Read-Only + Quiz
                      </span>
                    </div>
                    <h2
                      id={`${uid}-econ12-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-800 dark:group-hover:text-amber-300 transition-colors"
                    >
                      CBSE Class XII Economics PYQ Bank (2022–26)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      Topic-wise board archives and interactive quizzes spanning Introductory Macroeconomics &amp; Indian Economic Development — hosted natively inside EconAtelier.
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                    Open in EconAtelier ↗
                  </span>
                </a>

                {/* 3a. CBSE Class XII Accountancy PYQ Bank (Code 055) — Cross-Portal EconAtelier */}
                <div
                  aria-labelledby={`${uid}-acc12-pyq-bank-card`}
                  className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-emerald-500/30 dark:border-emerald-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-emerald-600/50 dark:hover:border-emerald-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <a
                    href="/economics/pyq-bank/class-12-accountancy"
                    className="space-y-1.5 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50/90 dark:bg-emerald-500/15 border border-emerald-300/70 dark:border-emerald-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200">
                        EconAtelier · Code 055 + Quiz
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50/95 dark:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-400/35 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200 whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" aria-hidden="true" />
                        <span>LIVE</span>
                      </span>
                    </div>
                    <h2
                      id={`${uid}-acc12-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors"
                    >
                      Class XII Accountancy (Code 055) — 2026–27 PYQ Bank
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      Read-only chapter-wise PYQ viewer and interactive quizzes spanning Partnership Firms, Company Accounts &amp; Financial Statement Analysis — hosted natively inside EconAtelier.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {[
                        '11 Chapters',
                        '1,600 PYQs',
                        '4,196 Marks',
                        '371 Pages',
                        '790 Interactive Quiz Qs (760 MCQ + 30 A–R)',
                      ].map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </a>
                  <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                    <a
                      href="/economics/pyq-bank/class-12-accountancy/partnership-fundamentals?tab=quiz"
                      className="inline-flex items-center justify-center px-3.5 py-2 rounded-full border border-emerald-300/80 dark:border-emerald-400/35 bg-emerald-50/90 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-xs font-sans font-semibold whitespace-nowrap transition-colors"
                    >
                      Start Quiz
                    </a>
                    <a
                      href="/economics/pyq-bank/class-12-accountancy"
                      className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-emerald-700 group-hover:bg-emerald-800 dark:bg-emerald-400 dark:group-hover:bg-emerald-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap"
                    >
                      Open PYQ Bank →
                    </a>
                  </div>
                </div>

                {/* 3b. CBSE Class XII Mathematics PYQ Bank (Code 041) — Cross-Portal MathAtelier */}
                <div
                  aria-labelledby={`${uid}-math12-pyq-bank-card`}
                  className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-indigo-500/30 dark:border-indigo-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-indigo-600/50 dark:hover:border-indigo-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(99,102,241,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <a
                    href="/mathematics/pyq-bank/class-12-math"
                    className="space-y-1.5 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50/90 dark:bg-indigo-500/15 border border-indigo-300/70 dark:border-indigo-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-indigo-800 dark:text-indigo-200">
                        MathAtelier · Code 041 + Quiz
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50/95 dark:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-400/35 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200 whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" aria-hidden="true" />
                        <span>LIVE</span>
                      </span>
                    </div>
                    <h2
                      id={`${uid}-math12-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-800 dark:group-hover:text-indigo-300 transition-colors"
                    >
                      Class XII Mathematics (Code 041)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      CBSE 2026–27 Rationalized Syllabus · Read-Only Book Viewer + Interactive Quizzes with Worked Solutions.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {['13 Chapters', '1,591 PYQs', '713 Quiz Qs', '202 Pages'].map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </a>
                  <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                    <a
                      href="/mathematics/pyq-bank/class-12-math/ch01?tab=quiz"
                      className="inline-flex items-center justify-center px-3.5 py-2 rounded-full border border-indigo-300/80 dark:border-indigo-400/35 bg-indigo-50/90 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 text-indigo-800 dark:text-indigo-200 text-xs font-sans font-semibold whitespace-nowrap transition-colors"
                    >
                      Start Quiz
                    </a>
                    <a
                      href="/mathematics/pyq-bank/class-12-math"
                      className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-indigo-600 group-hover:bg-indigo-700 dark:bg-indigo-400 dark:group-hover:bg-indigo-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap"
                    >
                      Open PYQ Bank →
                    </a>
                  </div>
                </div>

                {/* 4. CBSE Class X Science PYQ Bank (2022–26) — Local Route */}
                <div className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-emerald-500/25 dark:border-emerald-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-emerald-600/50 dark:hover:border-emerald-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(34,197,94,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Link
                    to="/pyq-bank#class-10-science"
                    aria-labelledby={`${uid}-science10-pyq-bank-card`}
                    className="space-y-1.5 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50/90 dark:bg-emerald-500/15 border border-emerald-300/70 dark:border-emerald-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200">
                        New · Free Read-Only Archive + Quiz
                      </span>
                      <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                        13 Chapters · 1,671 Qs · 354 Pages · 726 Quiz Qs
                      </span>
                    </div>
                    <h2
                      id={`${uid}-science10-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors"
                    >
                      CBSE Class X Science PYQ Bank (2022–26)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      All-zone CBSE Main, Compartment &amp; SQP papers across Chemistry, Biology &amp; Physics, organized topic-wise for the rationalised 2026–27 syllabus.
                    </p>
                  </Link>
                  <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                    <Link
                      to="/pyq-bank/class-10-science-diagrams"
                      className="inline-flex items-center justify-center px-3.5 py-2 rounded-full border border-emerald-300/80 dark:border-emerald-400/35 bg-emerald-50/90 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-xs font-sans font-semibold whitespace-nowrap transition-colors"
                    >
                      Diagram PYQs + Quiz
                    </Link>
                    <Link
                      to="/pyq-bank#class-10-science"
                      className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap"
                    >
                      <span>Open Science PYQ Bank</span>
                      <ArrowRight className="w-4 h-4 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* 5. CBSE Class X Mathematics PYQ Bank (Standard & Basic) — Cross-Portal MathAtelier */}
                <a
                  href="/mathematics/pyq-bank"
                  aria-labelledby={`${uid}-math10-pyq-bank-card`}
                  className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-violet-500/30 dark:border-violet-400/25 bg-white/85 dark:bg-slate-950/65 backdrop-blur-xl hover:border-violet-600/50 dark:hover:border-violet-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(167,139,250,0.3)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-violet-50/90 dark:bg-violet-500/15 border border-violet-300/70 dark:border-violet-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-violet-800 dark:text-violet-200">
                        MathAtelier · Standard (041) &amp; Basic (241) + Quiz
                      </span>
                      <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                        14 Chapters Each · 422 Pages · 1,315 Quiz Qs
                      </span>
                    </div>
                    <h2
                      id={`${uid}-math10-pyq-bank-card`}
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-violet-800 dark:group-hover:text-violet-200 transition-colors"
                    >
                      CBSE Class X Mathematics PYQ Bank (Standard &amp; Basic)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      Separate all-zone CBSE Standard (041) and Basic (241) PYQ archives with interactive KaTeX quizzes, diagrams, and official CBSE keys — hosted natively inside MathAtelier.
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-violet-600 group-hover:bg-violet-700 dark:bg-violet-400 dark:group-hover:bg-violet-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                    Open in MathAtelier ↗
                  </span>
                </a>
              </div>

              {/* Coming Soon Row (Class XII Biology) */}
              <div className="grid grid-cols-1 gap-3.5 mt-3.5">
                {/* Class XII Biology (Code 044) */}
                <div
                  aria-labelledby={`${uid}-bio12-coming-soon-card`}
                  className="rounded-2xl px-5 sm:px-6 py-5 border border-dashed border-rose-400/35 dark:border-rose-400/20 bg-rose-50/60 dark:bg-rose-950/20 backdrop-blur-xl transition-all hover:border-rose-400/55 dark:hover:border-rose-400/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-100/80 dark:bg-rose-500/15 border border-rose-300/60 dark:border-rose-400/25 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-rose-800 dark:text-rose-200">
                        Biology · Code 044
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/75 dark:bg-white/5 border border-rose-300/50 dark:border-rose-300/20 text-[10.5px] font-semibold text-rose-700 dark:text-rose-200 whitespace-nowrap select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 dark:bg-rose-300 animate-pulse" aria-hidden="true" />
                        <span>✦ Coming Soon</span>
                      </span>
                    </div>
                    <h3
                      id={`${uid}-bio12-coming-soon-card`}
                      className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100"
                    >
                      CBSE Class XII Biology PYQ Bank
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/90 leading-relaxed">
                      13 rationalised NCERT chapters across Reproduction, Genetics &amp; Evolution, Biotechnology, and Ecology with diagram-based board PYQs and NCERT quizzes.
                    </p>
                  </div>
                  <div className="shrink-0 self-start sm:self-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/65 dark:bg-white/5 border border-rose-200/70 dark:border-white/10 text-[11px] font-medium text-slate-600 dark:text-slate-400 select-none whitespace-nowrap">
                      In Production · 2026–27
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* "What's New in Physics" Horizontal Portrait Carousel */}
            <section aria-labelledby={`${uid}-whats-new-heading`}>
              <div className="flex items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-cyan-400">
                    Curated Highlights
                  </p>
                  <h2
                    id={`${uid}-whats-new-heading`}
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-0.5"
                  >
                    What&apos;s New in Physics
                  </h2>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarousel(-1)}
                    aria-label="Scroll highlights left"
                    className="w-10 h-10 rounded-full bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-900/80 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarousel(1)}
                    aria-label="Scroll highlights right"
                    className="w-10 h-10 rounded-full bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-900/80 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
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
                      className="group snap-start shrink-0 w-[262px] sm:w-[278px] rounded-[24px] overflow-hidden bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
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
                          <p className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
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
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#f8f7f4] dark:from-[#02040d]/55 via-[#f8f7f4]/75 dark:via-[#02040d]/25 to-transparent"
                />
              </div>
            </section>

            {/* Class Quick-Access Strip */}
            <section aria-labelledby={`${uid}-quick-classes-heading`}>
              <div className="flex items-end justify-between gap-3 mb-4">
                <h2
                  id={`${uid}-quick-classes-heading`}
                  className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  Jump by Class
                </h2>
                <button
                  type="button"
                  onClick={() => switchTab('classes', { classFilter: 'ALL', scrollToContent: true })}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  View all {ALL_CHAPTERS.length} chapters
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CLASS_ORDER.map((cls) => {
                  const meta = CLASS_SECTION_META[cls];
                  const count = getChaptersForClass(cls).length;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => switchTab('classes', { classFilter: cls, scrollToContent: true })}
                      className={`group rounded-[22px] border p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${meta.tint} dark:bg-slate-950/60 dark:backdrop-blur-md dark:border-white/10`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                          <span className={`w-2 h-2 rounded-full ${meta.dotColor}`} aria-hidden="true" />
                          {meta.codeBadge}
                        </span>
                        <span className={`text-xs font-bold ${meta.accentText}`}>
                          {count} chapters
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-2.5">
                        {meta.label}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                        {meta.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            VIEW 2: CLASSES (Grouped Carousels inspired by "Cities")
            ================================================================= */}
        {activeTab === 'classes' && (
          <div className="space-y-9 pt-8 sm:pt-10">
            {/* Pill Filter Bar + Inline Search Input */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 rounded-[24px] p-3 sm:p-4 shadow-2xs">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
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
              <div className="rounded-[24px] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950/60 dark:backdrop-blur-md p-10 text-center">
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
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.07] dark:backdrop-blur-md border border-slate-200/80 dark:border-white/12 text-[11px] font-semibold text-slate-600 dark:text-slate-200 tabular-nums">
                              {items.length} {items.length === 1 ? 'Chapter' : 'Chapters'}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {classMeta.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full border backdrop-blur-md text-[11px] font-bold tracking-wide shadow-2xs ${headerAccent.badgeClasses}`}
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

        {/* =================================================================
            VIEW 3: PRACTICE & TOOLS (Inspired by Google Arts & Culture "Play")
            ================================================================= */}
        {activeTab === 'practice' && (
          <div className="space-y-9 pt-8 sm:pt-10">
            {/* Sub-filter Pills */}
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
                        : 'bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900/80'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Featured Playable Hero Card */}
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
                        className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-4 leading-tight"
                      >
                        Class XII Ray Optics 10-Question Practice Set
                      </h2>
                      <p className="mt-3 text-sm sm:text-[15px] text-sky-100/90 leading-relaxed max-w-xl">
                        Master Lens Maker&apos;s formula, liquid-lens combinations, separated lenses, and prism minimum deviation with live interactive ray tracing and instant checks.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-semibold">
                          10 Board-Level Qs
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-semibold">
                          Ray Diagrams
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-semibold">
                          Stepwise Solutions
                        </span>
                      </div>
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

            {/* Curated Tools List (Thumbnail + Title + Subtitle + Launch Pill rows) */}
            <section aria-labelledby={`${uid}-tools-list`} className="space-y-4">
              <h2
                id={`${uid}-tools-list`}
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white px-1"
              >
                Curated Learning Tools
              </h2>

              <div className="grid grid-cols-1 gap-3.5">
                {(practiceFilter === 'highlights' || practiceFilter === 'atlases') && (
                  <div className="rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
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
                      Launch Atlas
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {(practiceFilter === 'highlights' || practiceFilter === 'formulas') && (
                  <>
                    <div className="rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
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
                        Open Sheets
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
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
                        Open Checklist
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}

                {(practiceFilter === 'highlights' || practiceFilter === 'atlases' || practiceFilter === 'practice') && (
                  <div className="rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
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
                        Open Sims
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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

            {/* Cross-Portal Labs Bridge (ChemAtelier native <a> jump cards) */}
            <section aria-labelledby={`${uid}-chem-bridge`} className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3 px-1">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
                    Cross-Portal Labs Bridge
                  </p>
                  <h2
                    id={`${uid}-chem-bridge`}
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-0.5"
                  >
                    ChemAtelier Interactive Labs
                  </h2>
                </div>
                <a
                  href="/chemistry/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  Open ChemAtelier Portal
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CHEMATELIER_LAB_LINKS.map((lab) => (
                  <a
                    key={lab.id}
                    href={lab.href}
                    className="group rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${lab.tint}`}>
                          {lab.badge}
                        </span>
                        <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${lab.accent} text-white flex items-center justify-center`}>
                          <FlaskConical className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-cyan-300 transition-colors">
                        {lab.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1.5">
                        {lab.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-cyan-400">
                      Launch in ChemAtelier
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            VIEW 4: EXPLORE (Study Space + Topics Grid + 2×2 Pastel Bento)
            ================================================================= */}
        {activeTab === 'explore' && (
          <div className="space-y-10 pt-8 sm:pt-10">
            {/* Your Study Space (Compact 2-pill bar) */}
            <section aria-labelledby={`${uid}-study-space`} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id={`${uid}-study-space`}
                  className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  Your Study Space
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowRecentDrawer((prev) => !prev)}
                    aria-expanded={showRecentDrawer}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      showRecentDrawer
                        ? 'bg-[#0c3b46] text-white border-[#0c3b46] dark:bg-cyan-400 dark:text-slate-950 dark:border-cyan-400'
                        : 'bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900/80'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Recently Viewed Chapters</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-900/80 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  >
                    <Search className="w-4 h-4 text-teal-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>Quick Search (Ctrl+K)</span>
                  </button>
                </div>
              </div>

              {showRecentDrawer && (
                <div className="rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 shadow-2xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    {recentChapters.length > 0 ? 'Continue where you left off' : 'Recommended starting chapters'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(recentChapters.length > 0 ? recentChapters : starterChapters).map((ch) => {
                      const branchMeta = BRANCH_META_MAP[ch.branch];
                      return (
                        <button
                          key={`recent-${ch.classLevel}-${ch.num}`}
                          type="button"
                          onClick={() => onNavigateStudy(ch.classLevel, ch.num)}
                          className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#f8f7f4] dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-800 p-3.5 text-left flex items-center justify-between gap-3 transition-all cursor-pointer"
                        >
                          <div className="min-w-0">
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${branchMeta.accentText}`}>
                              Class {ch.classLevel} · {formatChapterCode(ch.num)}
                            </span>
                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5">
                              {ch.title}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* Physics Topics Icon Grid (3 cols mobile, 6 cols desktop) */}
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
                      className={`group rounded-2xl p-4 sm:p-5 bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border transition-all flex flex-col items-center text-center gap-2.5 cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                        active
                          ? `border-teal-500 dark:border-cyan-400 ring-2 ${branch.accentRing} shadow-sm`
                          : 'border-slate-200/80 dark:border-white/10'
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
                <div className="rounded-[24px] bg-white dark:bg-slate-950/60 dark:backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-2xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {BRANCH_META_MAP[selectedTopic].label}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {BRANCH_META_MAP[selectedTopic].description}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#f8f7f4] dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300">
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
                          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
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

            {/* More Ways to Explore (2×2 Soft Pastel Bento Grid) */}
            <section aria-labelledby={`${uid}-more-explore`} className="space-y-4">
              <h2
                id={`${uid}-more-explore`}
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                More Ways to Explore
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Card 1: Class XII Board Prep */}
                <button
                  type="button"
                  onClick={() => switchTab('classes', { classFilter: 'XII', scrollToContent: true })}
                  className="group rounded-[26px] bg-[#eef4ff] dark:bg-indigo-950/35 border border-indigo-200/70 dark:border-indigo-800/50 p-6 sm:p-7 text-left flex flex-col justify-between gap-5 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-200 text-[11px] font-bold">
                      Board Exam Track · Code 042
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                      Class XII Board Prep
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                      High-yield chapters, Ray Optics 10-question practice set, Top 25 derivations, and printable checklists.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    Browse Class XII Chapters
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>

                {/* Card 2: Class XI Foundation */}
                <button
                  type="button"
                  onClick={() => switchTab('classes', { classFilter: 'XI', scrollToContent: true })}
                  className="group rounded-[26px] bg-[#fef3ec] dark:bg-orange-950/35 border border-orange-200/70 dark:border-orange-800/50 p-6 sm:p-7 text-left flex flex-col justify-between gap-5 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 dark:bg-orange-900/60 text-orange-800 dark:text-orange-200 text-[11px] font-bold">
                      NCERT 2026–27 Notes
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                      Class XI Foundation
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                      Newly refined Mechanical Properties of Fluids (Ch 9), Thermal Properties of Matter (Ch 10), and complete Mechanics.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-800 dark:text-orange-300">
                    Browse Class XI Chapters
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>

                {/* Card 3: ChemAtelier Portal — NATIVE <a> */}
                <a
                  href="/chemistry/"
                  className="group rounded-[26px] bg-[#eefaf4] dark:bg-emerald-950/35 border border-emerald-200/70 dark:border-emerald-800/50 p-6 sm:p-7 text-left flex flex-col justify-between gap-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-[11px] font-bold">
                      Standalone Subject App
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                      ChemAtelier Portal
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                      Interactive Chemistry labs and notes covering 3D Orbitals, Rutherford scattering, kinetics graphs, and SHE EMF.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    Open ChemAtelier
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>

                {/* Card 4: Maths & Economics Portals — NATIVE <a> */}
                <div className="rounded-[26px] bg-[#f5f0ff] dark:bg-purple-950/35 border border-purple-200/70 dark:border-purple-800/50 p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200 text-[11px] font-bold">
                      Sibling Portals
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                      Maths &amp; Economics Portals
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                      Jump directly to standalone visual hubs for Calculus, Vectors &amp; Matrices or Macroeconomics &amp; Statistics.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href="/mathematics/"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-700 text-purple-800 dark:text-purple-200 text-xs sm:text-sm font-bold hover:bg-purple-100/70 dark:hover:bg-purple-900/60 transition-colors"
                    >
                      Open Mathematics
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="/economics/"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-700 text-purple-800 dark:text-purple-200 text-xs sm:text-sm font-bold hover:bg-purple-100/70 dark:hover:bg-purple-900/60 transition-colors"
                    >
                      Open Economics
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== MINIMAL EDITORIAL FOOTER ==================== */}
            {/* Minimal Editorial Footer divider */}
        <footer className="mt-16 pt-8 border-t border-slate-200/90 dark:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <FluxLabLogo size={28} showWordmark={true} />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              FluxLab Learning Hub — Visual CBSE Classes IX–XII learning across Physics, Chemistry, Mathematics &amp; Economics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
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
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <a href="/chemistry/" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors">
              Chemistry
            </a>
            <a href="/mathematics/" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors">
              Mathematics
            </a>
            <a href="/economics/" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors">
              Economics
            </a>
            <button
              type="button"
              onClick={onOpenGraphsAtlas}
              className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Graphs Atlas
            </button>
            <button
              type="button"
              onClick={onOpenRayOpticsPractice}
              className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Ray Optics Practice
            </button>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-950/65 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
              NCERT Rationalised Aligned
            </span>
          </div>
        </footer>
      </div>
      </div>

      {/* ==================== MOBILE BOTTOM NAVIGATION DOCK (md:hidden) ==================== */}
      <nav
        aria-label="Mobile hub navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
      >
        <div className="pointer-events-auto mx-auto max-w-md rounded-full bg-white/92 dark:bg-slate-950/75 backdrop-blur-xl border border-slate-200/90 dark:border-white/12 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.45)] px-1.5 py-1.5 grid grid-cols-4 gap-1">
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

      {/* Instant-Play Interactive Simulator Modal (preserved from QuickLabModal) */}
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
