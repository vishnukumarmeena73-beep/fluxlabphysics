import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  FlaskConical,
  LineChart,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { FluxLabLogo } from '../components/FluxLabLogo';
import {
  ChemistryPortalDiagram,
  EconomicsPortalDiagram,
  HeroAtmospherePattern,
  MathematicsPortalDiagram,
  PhysicsPortalDiagram,
} from '../components/RealPhysicsDiagrams';

export interface HomePageProps {
  onOpenSearch: () => void;
  onOpenPyqBank: () => void;
}

type ClassFilterOption = 'ALL' | 'XII' | 'XI' | 'X' | 'IX';

const CLASS_FILTER_OPTIONS: Array<{ id: ClassFilterOption; label: string }> = [
  { id: 'ALL', label: 'All Classes' },
  { id: 'XII', label: 'Class XII' },
  { id: 'XI', label: 'Class XI' },
  { id: 'X', label: 'Class X' },
  { id: 'IX', label: 'Class IX' },
];

const QUICK_ACCESS_CHIPS: Array<{
  id: string;
  label: string;
  dotClass: string;
  kind: 'link' | 'anchor';
  href: string;
}> = [
  // Physics (2)
  {
    id: 'phys-ray-optics',
    label: 'Ray Optics',
    dotClass: 'bg-cyan-400',
    kind: 'link',
    href: '/study/class-12/9',
  },
  {
    id: 'phys-electrostatics',
    label: 'Electrostatics',
    dotClass: 'bg-cyan-400',
    kind: 'link',
    href: '/study/class-12/1',
  },
  // Chemistry (2)
  {
    id: 'chem-orbitals',
    label: '3D Orbitals',
    dotClass: 'bg-teal-400',
    kind: 'anchor',
    href: '/chemistry/',
  },
  {
    id: 'chem-pyqs',
    label: 'Chemistry PYQs',
    dotClass: 'bg-teal-400',
    kind: 'anchor',
    href: '/chemistry/pyq-bank',
  },
  // Mathematics (2)
  {
    id: 'math-class10-pyqs',
    label: 'Class X Math PYQs',
    dotClass: 'bg-violet-400',
    kind: 'anchor',
    href: '/mathematics/pyq-bank',
  },
  {
    id: 'math-labs',
    label: 'Math Labs',
    dotClass: 'bg-violet-400',
    kind: 'anchor',
    href: '/mathematics/',
  },
  // Economics (2)
  {
    id: 'econ-national-income',
    label: 'National Income',
    dotClass: 'bg-amber-400',
    kind: 'anchor',
    href: '/economics/pyq-bank/national-income',
  },
  {
    id: 'econ-curves',
    label: 'Econ Curves',
    dotClass: 'bg-amber-400',
    kind: 'anchor',
    href: '/economics/',
  },
];

function getSubjectCopy(
  subject: 'physics' | 'chemistry' | 'mathematics' | 'economics',
  cls: ClassFilterOption,
): {
  range: string;
  description: string;
  classJumpLabel?: string;
  classJumpTo?: string;
  secondaryJumpLabel?: string;
  secondaryJumpTo?: string;
} {
  if (subject === 'physics') {
    if (cls === 'XII') {
      return {
        range: 'Class XII · Code 042',
        description: 'NCERT notes, Top 25 derivations, Ray Optics practice & verified board PYQs.',
        classJumpLabel: 'Ch 1: Electrostatics',
        classJumpTo: '/study/class-12/1',
      };
    }
    if (cls === 'XI') {
      return {
        range: 'Class XI · Code 042',
        description: 'Refined Fluids, Thermal Properties, Mechanics, waves & interactive simulators.',
        classJumpLabel: 'Ch 1: Units & Measurements',
        classJumpTo: '/study/class-11/1',
      };
    }
    if (cls === 'X') {
      return {
        range: 'Class X · Science 086',
        description: 'Light, Human Eye, Electricity & Magnetic Effects notes plus Science PYQs.',
        classJumpLabel: 'Ch 1: Light',
        classJumpTo: '/study/class-10/1',
        secondaryJumpLabel: 'Science X PYQs & Quiz',
        secondaryJumpTo: '/pyq-bank/class-10-science',
      };
    }
    if (cls === 'IX') {
      return {
        range: 'Class IX · Science 086',
        description: 'Motion, Laws of Force, Work–Energy & Sound visual NCERT chapters.',
        classJumpLabel: 'Ch 1: Motion',
        classJumpTo: '/study/class-9/1',
      };
    }
    return {
      range: 'Classes IX–XII',
      description: 'NCERT notes, derivations, Graphs Atlas, simulators & board PYQ archives.',
    };
  }

  if (subject === 'chemistry') {
    if (cls === 'XII') {
      return {
        range: 'Class XII · Code 043',
        description: 'Physical, Inorganic & Organic Chemistry notes, SHE EMF labs & PYQ quizzes.',
      };
    }
    if (cls === 'XI') {
      return {
        range: 'Class XI · Code 043',
        description: '3D Orbitals, VSEPR geometry, Thermodynamics, equilibrium & visual labs.',
      };
    }
    if (cls === 'X') {
      return {
        range: 'Class X · Science 086',
        description: 'Reactions, Acids & Bases, Metals & Carbon Compounds interactive prep.',
      };
    }
    if (cls === 'IX') {
      return {
        range: 'Class IX · Science 086',
        description: 'Matter, Atoms & Molecules, Rutherford scattering & atomic structure.',
      };
    }
    return {
      range: 'Classes IX–XII',
      description: '3D Orbitals, Rutherford, SHE EMF, Kinetics labs & board PYQ banks.',
    };
  }

  if (subject === 'mathematics') {
    if (cls === 'XII') {
      return {
        range: 'Class XII · Code 041',
        description: 'Calculus, Matrices, Vectors, 3D Geometry & interactive visualizers.',
      };
    }
    if (cls === 'XI') {
      return {
        range: 'Class XI · Code 041',
        description: 'Trigonometry, Unit Circle, Conic Sections, Limits & visual explorations.',
      };
    }
    if (cls === 'X') {
      return {
        range: 'Class X · 041 & 241',
        description: 'Standard (041) & Basic (241) PYQs, KaTeX quizzes & geometry visualizers.',
      };
    }
    if (cls === 'IX') {
      return {
        range: 'Class IX · Mathematics',
        description: 'Number systems, Coordinate Geometry, Triangles & interactive concept labs.',
      };
    }
    return {
      range: 'Classes IX–XII',
      description: 'Calculus, Vectors, Matrices, visualizers & Class X Standard/Basic PYQs.',
    };
  }

  // Economics
  if (cls === 'XII') {
    return {
      range: 'Class XII · Code 030',
      description: 'Macroeconomics, Indian Economic Development, AD–AS curves & 990 verified PYQs.',
    };
  }
  if (cls === 'XI') {
    return {
      range: 'Class XI · Code 030',
      description: 'Statistics for Economics, Microeconomics curve labs & elasticity visualizers.',
    };
  }
  if (cls === 'X' || cls === 'IX') {
    return {
      range: 'Classes XI–XII Only',
      description: 'Introductory Macroeconomics, Microeconomics & Indian Economic Development.',
    };
  }
  return {
    range: 'Classes XI–XII',
    description: 'Macroeconomics, Statistics, curve labs & verified CBSE Class XII PYQs.',
  };
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenSearch,
  onOpenPyqBank,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [selectedClass, setSelectedClass] = useState<ClassFilterOption>('ALL');

  const isEconDimmed = selectedClass === 'X' || selectedClass === 'IX';

  const physCopy = getSubjectCopy('physics', selectedClass);
  const chemCopy = getSubjectCopy('chemistry', selectedClass);
  const mathCopy = getSubjectCopy('mathematics', selectedClass);
  const econCopy = getSubjectCopy('economics', selectedClass);

  return (
    <div className="relative min-h-screen w-full bg-transparent text-slate-900 dark:text-slate-100 transition-colors duration-200 pb-16">
      <div className="relative z-10">
        {/* ==================== SECTION A: NEUTRAL HERO & CROSS-SUBJECT SEARCH ==================== */}
        <section
          aria-label="FluxLab Multi-Subject Learning Hub Hero"
          className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#172540] to-[#0f2936] dark:from-[#060b18]/44 dark:via-[#0a1224]/38 dark:to-[#060e1f]/44 dark:backdrop-blur-md dark:border-b dark:border-white/[0.08] text-white rounded-b-[28px] sm:rounded-b-[36px] shadow-[0_18px_48px_-24px_rgba(15,23,42,0.72)] pt-8 pb-9 md:pt-10 md:pb-11"
        >
          <HeroAtmospherePattern />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/5 w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/5 w-80 h-80 rounded-full bg-violet-400/10 blur-3xl"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/18 backdrop-blur-md text-[11px] font-sans font-semibold tracking-wide text-slate-100 mb-3.5">
              <FluxLabLogo size={18} showWordmark={false} />
              <span>CBSE Classes IX–XII · Physics, Chemistry, Mathematics &amp; Economics</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-[2.85rem] font-bold tracking-tight text-white max-w-3xl leading-[1.12]"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              FluxLab Learning Hub
            </h1>

            <p className="mt-2.5 text-sm sm:text-[15.5px] text-slate-200/90 max-w-2xl leading-relaxed">
              A unified multi-subject gallery of NCERT study notes, interactive STEM &amp; Economics labs, and verified CBSE board PYQ banks.
            </p>

            {/* Cross-Subject Search Bar */}
            <div className="w-full max-w-2xl mt-5">
              <button
                type="button"
                id="hero-global-search-pill"
                onClick={onOpenSearch}
                aria-label="Search chapters, labs, formulas, or PYQs across all 4 subjects (Ctrl+K)"
                className="group w-full flex items-center justify-between gap-3 rounded-full bg-white/14 hover:bg-white/20 focus-visible:bg-white/22 border border-white/25 hover:border-white/40 backdrop-blur-xl px-5 py-3 text-left shadow-lg shadow-slate-950/25 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Search className="w-4 h-4 text-slate-200 shrink-0 group-hover:scale-105 transition-transform" aria-hidden="true" />
                  <span className="text-sm text-white/92 truncate">
                    Search chapters, labs, formulas, or PYQs across all 4 subjects...
                  </span>
                </span>
                <kbd className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-sans font-semibold tabular-nums text-slate-100 shrink-0">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* 8 Balanced Quick-Access Chips (Strictly 2 per Subject) */}
            <div
              aria-label="Quick-access topics across all four subjects"
              className="mt-4 w-full max-w-4xl flex flex-wrap items-center justify-center gap-2"
            >
              {QUICK_ACCESS_CHIPS.map((chip) => {
                const chipClass =
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/18 text-[12px] font-sans font-semibold text-slate-100 hover:text-white whitespace-nowrap shrink-0 backdrop-blur-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';
                if (chip.kind === 'link') {
                  return (
                    <Link key={chip.id} to={chip.href} className={chipClass}>
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${chip.dotClass}`} aria-hidden="true" />
                      <span>{chip.label}</span>
                    </Link>
                  );
                }
                return (
                  <a key={chip.id} href={chip.href} className={chipClass}>
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${chip.dotClass}`} aria-hidden="true" />
                    <span>{chip.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== MAIN MULTI-SUBJECT SECTIONS ==================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14 mt-8 md:mt-10">
          {/* ==================== SECTION B: CLASS FILTER + 4 EQUAL SUBJECT PORTAL CARDS ==================== */}
          <section aria-labelledby={`${uid}-subjects-heading`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Multi-Subject Portals
                </p>
                <h2
                  id={`${uid}-subjects-heading`}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Explore Subjects
                </h2>
              </div>

              {/* Class Filter Pill Bar */}
              <div
                role="group"
                aria-label="Filter subjects by class"
                className="flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-white/90 dark:bg-[#0b1222]/80 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] shadow-2xs self-start md:self-auto"
              >
                {CLASS_FILTER_OPTIONS.map((opt) => {
                  const active = selectedClass === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedClass(opt.id)}
                      aria-pressed={active}
                      className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-sans font-bold whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Symmetrical Frosted-Glass Portal Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 1. Physics */}
              <article className="group rounded-[24px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-cyan-500/60 dark:hover:border-cyan-400/50 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(34,211,238,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(34,211,238,0.28)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
                <div className="relative h-32 w-full overflow-hidden bg-[#0f172a] shrink-0">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <PhysicsPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-cyan-300/40 backdrop-blur-md text-[10.5px] font-sans font-bold text-cyan-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
                      Live Portal
                    </span>
                    <span className="w-7 h-7 rounded-full bg-slate-950/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-cyan-200">
                      <Atom className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Physics
                      </h3>
                      <span className="text-[11px] font-sans font-semibold text-cyan-700 dark:text-cyan-300 whitespace-nowrap">
                        FluxLab Physics
                      </span>
                    </div>
                    <p className="text-[11.5px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                      {physCopy.range}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {physCopy.description}
                    </p>
                    {(physCopy.classJumpTo && physCopy.classJumpLabel) ||
                    (physCopy.secondaryJumpTo && physCopy.secondaryJumpLabel) ? (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5">
                        {physCopy.classJumpTo && physCopy.classJumpLabel && (
                          <Link
                            to={physCopy.classJumpTo}
                            className="inline-flex items-center gap-1 text-[11.5px] font-sans font-semibold text-cyan-700 dark:text-cyan-300 hover:underline"
                          >
                            Start {physCopy.classJumpLabel} →
                          </Link>
                        )}
                        {physCopy.secondaryJumpTo && physCopy.secondaryJumpLabel && (
                          <Link
                            to={physCopy.secondaryJumpTo}
                            className="inline-flex items-center gap-1 text-[11.5px] font-sans font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
                          >
                            {physCopy.secondaryJumpLabel} →
                          </Link>
                        )}
                      </div>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Link
                      id="subject-portal-physics"
                      to="/physics"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs font-sans font-bold shadow-xs transition-colors"
                    >
                      <span>Enter Physics</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to="/pyq-bank"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-cyan-50 dark:bg-white/[0.06] dark:hover:bg-cyan-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-800 dark:hover:text-cyan-200 transition-colors whitespace-nowrap"
                      >
                        PYQ Bank
                      </Link>
                      <Link
                        to="/graphs"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-cyan-50 dark:bg-white/[0.06] dark:hover:bg-cyan-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-800 dark:hover:text-cyan-200 transition-colors whitespace-nowrap"
                      >
                        Graphs Atlas
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              {/* 2. Chemistry (ChemAtelier) — NATIVE <a> */}
              <article className="group rounded-[24px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-teal-500/60 dark:hover:border-teal-400/50 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(45,212,191,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(45,212,191,0.28)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
                <div className="relative h-32 w-full overflow-hidden bg-[#064e3b] shrink-0">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <ChemistryPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-teal-300/40 backdrop-blur-md text-[10.5px] font-sans font-bold text-teal-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-300" aria-hidden="true" />
                      Live Portal
                    </span>
                    <span className="w-7 h-7 rounded-full bg-slate-950/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-teal-200">
                      <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Chemistry
                      </h3>
                      <span className="text-[11px] font-sans font-semibold text-teal-700 dark:text-teal-300 whitespace-nowrap">
                        ChemAtelier
                      </span>
                    </div>
                    <p className="text-[11.5px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                      {chemCopy.range}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {chemCopy.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <a
                      id="subject-portal-chemistry"
                      href="/chemistry/"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-teal-700 hover:bg-teal-800 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-slate-950 text-xs font-sans font-bold shadow-xs transition-colors"
                    >
                      <span>Enter Chemistry ↗</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="/chemistry/pyq-bank"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-teal-50 dark:bg-white/[0.06] dark:hover:bg-teal-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-800 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
                      >
                        PYQ Bank ↗
                      </a>
                      <a
                        href="/chemistry/"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-teal-50 dark:bg-white/[0.06] dark:hover:bg-teal-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-800 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
                      >
                        3D Labs ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {/* 3. Mathematics (MathAtelier) — NATIVE <a> */}
              <article className="group rounded-[24px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-violet-500/60 dark:hover:border-violet-400/50 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(167,139,250,0.3)] hover:shadow-[0_18px_36px_-16px_rgba(167,139,250,0.3)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
                <div className="relative h-32 w-full overflow-hidden bg-[#1e1b4b] shrink-0">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <MathematicsPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-violet-300/40 backdrop-blur-md text-[10.5px] font-sans font-bold text-violet-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-300" aria-hidden="true" />
                      Live Portal
                    </span>
                    <span className="w-7 h-7 rounded-full bg-slate-950/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-violet-200 text-xs font-serif italic font-bold">
                      fx
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Mathematics
                      </h3>
                      <span className="text-[11px] font-sans font-semibold text-violet-700 dark:text-violet-300 whitespace-nowrap">
                        MathAtelier
                      </span>
                    </div>
                    <p className="text-[11.5px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                      {mathCopy.range}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {mathCopy.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <a
                      id="subject-portal-mathematics"
                      href="/mathematics/"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-violet-700 hover:bg-violet-800 dark:bg-violet-400 dark:hover:bg-violet-300 text-white dark:text-slate-950 text-xs font-sans font-bold shadow-xs transition-colors"
                    >
                      <span>Enter Mathematics ↗</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="/mathematics/pyq-bank"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-violet-50 dark:bg-white/[0.06] dark:hover:bg-violet-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-violet-800 dark:hover:text-violet-200 transition-colors whitespace-nowrap"
                      >
                        Class X PYQs ↗
                      </a>
                      <a
                        href="/mathematics/"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-violet-50 dark:bg-white/[0.06] dark:hover:bg-violet-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-violet-800 dark:hover:text-violet-200 transition-colors whitespace-nowrap"
                      >
                        Visualizers ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {/* 4. Economics (EconAtelier) — NATIVE <a> */}
              <article
                className={`group rounded-[24px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-amber-500/60 dark:hover:border-amber-400/50 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(251,191,36,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(251,191,36,0.28)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col ${
                  isEconDimmed ? 'opacity-50 hover:opacity-85' : ''
                }`}
              >
                <div className="relative h-32 w-full overflow-hidden bg-[#7c2d12] shrink-0">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <EconomicsPortalDiagram />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-amber-300/40 backdrop-blur-md text-[10.5px] font-sans font-bold text-amber-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                      Live Portal
                    </span>
                    <span className="w-7 h-7 rounded-full bg-slate-950/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-amber-200">
                      <LineChart className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Economics
                      </h3>
                      <span className="text-[11px] font-sans font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap">
                        EconAtelier
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {isEconDimmed ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 border border-amber-300/70 dark:border-amber-400/30 text-[10.5px] font-sans font-bold text-amber-900 dark:text-amber-200">
                          Classes XI–XII Only
                        </span>
                      ) : (
                        <p className="text-[11.5px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                          {econCopy.range}
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {econCopy.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <a
                      id="subject-portal-economics"
                      href="/economics/"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-sans font-bold shadow-xs transition-colors"
                    >
                      <span>Enter Economics ↗</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="/economics/pyq-bank"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-amber-50 dark:bg-white/[0.06] dark:hover:bg-amber-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-amber-900 dark:hover:text-amber-200 transition-colors whitespace-nowrap"
                      >
                        PYQ Bank ↗
                      </a>
                      <a
                        href="/economics/"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 hover:bg-amber-50 dark:bg-white/[0.06] dark:hover:bg-amber-400/15 border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 hover:text-amber-900 dark:hover:text-amber-200 transition-colors whitespace-nowrap"
                      >
                        Curve Labs ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Quiet Coming-Soon Teaser Strip (Biology Class XII · Code 044) */}
            <div className="mt-3.5 rounded-xl px-4 py-2.5 border border-dashed border-rose-300/60 dark:border-rose-400/25 bg-rose-50/55 dark:bg-rose-950/20 backdrop-blur-md flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-snug">
                <strong className="font-bold text-slate-900 dark:text-white">
                  Biology (CBSE Class XII · Code 044)
                </strong>{' '}
                <span className="text-slate-500 dark:text-slate-400">
                  — NCERT Diagrams, Genetics &amp; Board PYQ Archive
                </span>
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-white/5 border border-rose-300/60 dark:border-rose-300/25 text-[10.5px] font-sans font-semibold text-rose-700 dark:text-rose-200 whitespace-nowrap select-none">
                ✦ Coming Soon
              </span>
            </div>
          </section>

          {/* ==================== SECTION C: FEATURED INTERACTIVE LABS SHOWCASE (4-Column Parity) ==================== */}
          <section aria-labelledby={`${uid}-labs-heading`}>
            <div className="mb-5">
              <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                Hands-On Visual Learning
              </p>
              <h2
                id={`${uid}-labs-heading`}
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Interactive Labs Across All Subjects
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 1. Physics */}
              <Link
                to="/physics"
                className="group rounded-[22px] p-5 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-cyan-500/60 dark:hover:border-cyan-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200/80 dark:border-cyan-400/30 text-[10.5px] font-sans font-bold text-cyan-800 dark:text-cyan-200">
                      Physics
                    </span>
                    <Atom className="w-4 h-4 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-cyan-800 dark:group-hover:text-cyan-300 transition-colors">
                    Ray Optics &amp; Wave Simulators
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Interactive mirror/lens ray-tracing, projectile vectors &amp; Graphs Atlas.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-sans font-bold text-cyan-700 dark:text-cyan-300">
                  Explore Labs <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>

              {/* 2. Chemistry — NATIVE <a> */}
              <a
                href="/chemistry/"
                className="group rounded-[22px] p-5 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-teal-500/60 dark:hover:border-teal-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-500/15 border border-teal-200/80 dark:border-teal-400/30 text-[10.5px] font-sans font-bold text-teal-800 dark:text-teal-200">
                      Chemistry
                    </span>
                    <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors">
                    3D Orbitals, VSEPR &amp; SHE Labs
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Interactive molecular geometry, Rutherford scattering, EMF half-cells &amp; kinetics.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-sans font-bold text-teal-700 dark:text-teal-300">
                  Open ChemAtelier ↗
                </span>
              </a>

              {/* 3. Mathematics — NATIVE <a> */}
              <a
                href="/mathematics/"
                className="group rounded-[22px] p-5 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-violet-500/60 dark:hover:border-violet-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-violet-50 dark:bg-violet-500/15 border border-violet-200/80 dark:border-violet-400/30 text-[10.5px] font-sans font-bold text-violet-800 dark:text-violet-200">
                      Mathematics
                    </span>
                    <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-violet-800 dark:group-hover:text-violet-300 transition-colors">
                    Unit Circle &amp; Function Visualizers
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Dynamic trigonometry, calculus curves, matrices &amp; 3D vector geometry.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-sans font-bold text-violet-700 dark:text-violet-300">
                  Open MathAtelier ↗
                </span>
              </a>

              {/* 4. Economics — NATIVE <a> */}
              <a
                href="/economics/"
                className="group rounded-[22px] p-5 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-amber-500/60 dark:hover:border-amber-400/50 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-400/30 text-[10.5px] font-sans font-bold text-amber-900 dark:text-amber-200">
                      Economics
                    </span>
                    <TrendingUp className="w-4 h-4 text-amber-600 dark:text-amber-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-amber-800 dark:group-hover:text-amber-300 transition-colors">
                    Macro &amp; Market Curve Studio
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Live AD–AS equilibrium, Keynesian Cross, price controls &amp; elasticity curves.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-sans font-bold text-amber-700 dark:text-amber-300">
                  Open EconAtelier ↗
                </span>
              </a>
            </div>
          </section>

          {/* ==================== SECTION D: UNIFIED CBSE PYQ BANK & QUIZ HUB ==================== */}
          <section aria-labelledby={`${uid}-pyq-hub-heading`}>
            <div className="mb-5">
              <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                CBSE Board Archives · 2022–26
              </p>
              <h2
                id={`${uid}-pyq-hub-heading`}
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Unified PYQ Bank &amp; Quiz Hub
              </h2>
            </div>

            <div className="space-y-3.5">
              {/* 0. JEE Main Physics PYQ Bank (Interactive) */}
              <Link
                to="/jee-physics"
                className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-sky-500/30 dark:border-cyan-400/30 bg-gradient-to-r from-white/95 via-cyan-50/45 to-white/95 dark:from-[#0b1529]/85 dark:via-[#0d1f38]/80 dark:to-[#0b1222]/85 backdrop-blur-xl hover:border-cyan-500/60 dark:hover:border-cyan-300/65 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(34,211,238,0.32)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50/95 dark:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-400/35 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200 whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" aria-hidden="true" />
                      <span>LIVE · Interactive</span>
                    </span>
                    <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                      28 Chapters · 2,126 PYQs · 76 Shifts · 422 Diagrams
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-cyan-800 dark:group-hover:text-cyan-300 transition-colors">
                    JEE Main Physics (2017–2026 • 2,126 PYQs)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Complete NCERT chapter-wise JEE Main Physics archive with instant MCQ &amp; numerical checking, active-syllabus filter, crisp diagrams, bookmarks, and step-by-step KaTeX solutions.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#0c3b46] group-hover:bg-[#114f5c] dark:bg-cyan-400 dark:group-hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                  <span>Open JEE Main Physics</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>

              {/* 1. Class XII Physics PYQ Bank */}
              <button
                type="button"
                onClick={onOpenPyqBank}
                className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-cyan-500/25 dark:border-cyan-400/25 bg-white/92 dark:bg-[#0b1222]/78 backdrop-blur-xl hover:border-cyan-600/50 dark:hover:border-cyan-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(34,211,238,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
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
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-cyan-800 dark:group-hover:text-cyan-300 transition-colors">
                    CBSE Class XII Physics PYQ Bank (2022–26)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    30 official CBSE Set-1 papers organized topic-wise by NCERT sections, strictly aligned to the rationalised 2026–27 syllabus.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#0c3b46] group-hover:bg-[#114f5c] dark:bg-cyan-400 dark:group-hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                  <span>Open Physics PYQ Bank</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </button>

              {/* 2. Class XII Chemistry PYQ Bank — NATIVE <a> */}
              <a
                href="/chemistry/pyq-bank"
                className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-teal-500/25 dark:border-teal-400/25 bg-white/92 dark:bg-[#0b1222]/78 backdrop-blur-xl hover:border-teal-600/50 dark:hover:border-teal-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(20,184,166,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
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
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors">
                    CBSE Class XII Chemistry PYQ Bank (2022–26)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Chapter-wise board PYQs, Assertion–Reason sets, and interactive objective quizzes across Physical, Inorganic &amp; Organic Chemistry — hosted natively inside ChemAtelier.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-teal-700 group-hover:bg-teal-800 dark:bg-teal-400 dark:group-hover:bg-teal-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                  Open in ChemAtelier ↗
                </span>
              </a>

              {/* 3. Class XII Economics PYQ Bank — NATIVE <a> */}
              <a
                href="/economics/pyq-bank"
                className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-amber-500/30 dark:border-amber-400/25 bg-white/92 dark:bg-[#0b1222]/78 backdrop-blur-xl hover:border-amber-600/50 dark:hover:border-amber-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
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
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-800 dark:group-hover:text-amber-300 transition-colors">
                    CBSE Class XII Economics PYQ Bank (2022–26)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Topic-wise board archives and interactive quizzes spanning Introductory Macroeconomics &amp; Indian Economic Development — hosted natively inside EconAtelier.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                  Open in EconAtelier ↗
                </span>
              </a>

              {/* 4. Class X Science PYQ Bank */}
              <div className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-emerald-500/25 dark:border-emerald-400/25 bg-white/92 dark:bg-[#0b1222]/78 backdrop-blur-xl hover:border-emerald-600/50 dark:hover:border-emerald-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(34,197,94,0.28)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Link
                  to="/pyq-bank/class-10-science"
                  className="space-y-1.5 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50/90 dark:bg-emerald-500/15 border border-emerald-300/70 dark:border-emerald-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200">
                      New · Free Read-Only Archive + Quiz
                    </span>
                    <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                      13 Chapters · 1,671 Qs · 354 Pages · 726 Quiz Qs
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors">
                    CBSE Class X Science PYQ Bank (2022–26)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    All-zone CBSE Main, Compartment &amp; SQP papers across Chemistry, Biology &amp; Physics, organized topic-wise for the rationalised 2026–27 syllabus.
                  </p>
                </Link>
                <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                  <Link
                    to="/pyq-bank/class-10-science/ch01?tab=quiz"
                    className="inline-flex items-center justify-center px-3.5 py-2 rounded-full border border-emerald-300/80 dark:border-emerald-400/35 bg-emerald-50/90 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-xs font-sans font-semibold whitespace-nowrap transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    726 Quiz Qs
                  </Link>
                  <Link
                    to="/pyq-bank/class-10-science"
                    className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <span>Open Science PYQ Bank</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* 5. Class X Mathematics PYQ Bank — NATIVE <a> */}
              <a
                href="/mathematics/pyq-bank"
                className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-violet-500/30 dark:border-violet-400/25 bg-white/92 dark:bg-[#0b1222]/78 backdrop-blur-xl hover:border-violet-600/50 dark:hover:border-violet-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(167,139,250,0.3)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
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
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-violet-800 dark:group-hover:text-violet-200 transition-colors">
                    CBSE Class X Mathematics PYQ Bank (Standard &amp; Basic)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Separate all-zone CBSE Standard (041) and Basic (241) PYQ archives with interactive KaTeX quizzes, diagrams, and official CBSE keys — hosted natively inside MathAtelier.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-violet-600 group-hover:bg-violet-700 dark:bg-violet-400 dark:group-hover:bg-violet-300 text-white dark:text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                  Open in MathAtelier ↗
                </span>
              </a>

              {/* 6. Class X Social Science PYQ Bank & Quiz Studio — NATIVE <a> (served by fluxlab-economics worker) */}
              <a
                href="/economics/pyq-bank/class-10-social-science"
                className="group w-full rounded-2xl px-5 sm:px-6 py-5 border border-amber-500/30 dark:border-amber-400/25 bg-white/92 dark:bg-[#0b1222]/78 backdrop-blur-xl hover:border-amber-600/55 dark:hover:border-amber-300/60 shadow-2xs hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.3)] hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50/95 dark:bg-amber-500/15 border border-amber-300/80 dark:border-amber-400/30 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-amber-900 dark:text-amber-200">
                      CBSE Class X · Social Science (Code 087) · 2022–2027
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50/95 dark:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-400/35 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200 whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" aria-hidden="true" />
                      <span>LIVE</span>
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-800 dark:group-hover:text-amber-300 transition-colors">
                    Class X Social Science PYQ Bank &amp; Quiz Studio
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    All 4 CBSE 2026–27 rationalized books — History, Geography, Political Science &amp; Economics — in a read-only board paper viewer with cropped cartoons, maps, data tables, and instant quizzes.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                      4 Books · 19 Chapters
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                      178 Pages
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                      1,080 Board PYQs
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                      509 Interactive Quiz Qs
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-amber-500 group-hover:bg-amber-400 dark:bg-amber-400 dark:group-hover:bg-amber-300 text-slate-950 text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                  Open SST PYQ Bank &amp; Quizzes →
                </span>
              </a>
            </div>

            {/* 2-Column Coming Soon Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-3.5">
              <div className="rounded-2xl px-5 sm:px-6 py-5 border border-dashed border-indigo-400/35 dark:border-indigo-400/20 bg-indigo-50/65 dark:bg-indigo-950/25 backdrop-blur-xl transition-all hover:border-indigo-400/55 dark:hover:border-indigo-400/35 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-100/80 dark:bg-indigo-500/15 border border-indigo-300/60 dark:border-indigo-400/25 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-indigo-800 dark:text-indigo-200">
                      MathAtelier · Code 041
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/5 border border-indigo-300/50 dark:border-indigo-300/20 text-[10.5px] font-sans font-semibold text-indigo-700 dark:text-indigo-200 whitespace-nowrap select-none">
                      ✦ Coming Soon
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                    CBSE Class XII Mathematics PYQ Bank
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/90 leading-relaxed">
                    13 rationalised NCERT chapters covering Relations, Matrices, Calculus, Vectors, 3D Geometry &amp; Probability with step-by-step PYQ solutions and KaTeX quizzes.
                  </p>
                </div>
                <div className="pt-3 border-t border-indigo-200/70 dark:border-indigo-400/15 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/70 dark:bg-white/5 border border-indigo-200/70 dark:border-white/10 text-[11px] font-sans font-medium tabular-nums text-slate-600 dark:text-slate-400 select-none">
                    In Production · 2026–27
                  </span>
                  <a
                    href="/mathematics/"
                    className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200 transition-colors whitespace-nowrap"
                  >
                    Explore MathAtelier Labs ↗
                  </a>
                </div>
              </div>

              <div className="rounded-2xl px-5 sm:px-6 py-5 border border-dashed border-rose-400/35 dark:border-rose-400/20 bg-rose-50/65 dark:bg-rose-950/25 backdrop-blur-xl transition-all hover:border-rose-400/55 dark:hover:border-rose-400/35 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-100/80 dark:bg-rose-500/15 border border-rose-300/60 dark:border-rose-400/25 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-rose-800 dark:text-rose-200">
                      Biology · Code 044
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/5 border border-rose-300/50 dark:border-rose-300/20 text-[10.5px] font-sans font-semibold text-rose-700 dark:text-rose-200 whitespace-nowrap select-none">
                      ✦ Coming Soon
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                    CBSE Class XII Biology PYQ Bank
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/90 leading-relaxed">
                    13 rationalised NCERT chapters across Reproduction, Genetics &amp; Evolution, Biotechnology, and Ecology with diagram-based board PYQs and NCERT quizzes.
                  </p>
                </div>
                <div className="pt-3 border-t border-rose-200/70 dark:border-rose-400/15 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/70 dark:bg-white/5 border border-rose-200/70 dark:border-white/10 text-[11px] font-sans font-medium tabular-nums text-slate-600 dark:text-slate-400 select-none">
                    In Production · 2026–27
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== SECTION E: NEUTRAL MULTI-SUBJECT FOOTER ==================== */}
          <footer className="mt-16 pt-8 border-t border-slate-200/90 dark:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <FluxLabLogo size={28} showWordmark={true} />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                FluxLab Learning Hub — Equal-peer CBSE Classes IX–XII portals across Physics, Chemistry, Mathematics &amp; Economics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans font-semibold">
              <Link to="/physics" className="text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
                Physics
              </Link>
              <a href="/chemistry/" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
                Chemistry
              </a>
              <a href="/mathematics/" className="text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
                Mathematics
              </a>
              <a href="/economics/" className="text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors">
                Economics
              </a>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
              <Link to="/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
                Physics PYQs
              </Link>
              <Link to="/pyq-bank/class-10-science" className="text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                Science X PYQs
              </Link>
              <a href="/chemistry/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
                Chemistry PYQs ↗
              </a>
              <a href="/mathematics/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
                Math X PYQs ↗
              </a>
              <a href="/economics/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors">
                Economics PYQs ↗
              </a>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold tabular-nums bg-white/90 dark:bg-slate-950/65 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
                NCERT Rationalised 2026–27
              </span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
